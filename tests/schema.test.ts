import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { PLANS, TRIAL } from "@/lib/plans";

// Minimal stand-ins for the parts of Supabase the migration depends on.
const STUB = `
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema storage;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}', email_confirmed_at timestamptz default now());
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit int);
create table storage.objects (id serial, bucket_id text, name text);
create function storage.foldername(n text) returns text[] language sql as $$ select string_to_array(n, '/') $$;
grant usage on schema auth to authenticated, anon;
`;

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
let db: PGlite;
let orgA: string;

async function as<T>(uid: string | null, fn: () => Promise<T>) {
  await db.exec(`select set_config('request.uid', '${uid ?? ""}', false); set role ${uid ? "authenticated" : "anon"}`);
  try { return await fn(); } finally { await db.exec("reset role"); }
}
const rows = async (sql: string) => (await db.query<Record<string, unknown>>(sql)).rows;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(STUB);
  await db.exec(readFileSync("supabase/migrations/0001_init.sql", "utf8"));
  await db.exec(`insert into auth.users (id, email, raw_user_meta_data) values ('${A}', 'a@example.test', '{"company":"Alpha"}'), ('${B}', 'b@example.test', '{}')`);
  orgA = (await rows(`select current_org from public.profiles where id='${A}'`))[0].current_org as string;
});

describe("schema and row level security", () => {
  it("creates a workspace for each new user", async () => {
    expect(await rows("select * from public.memberships where role='owner'")).toHaveLength(2);
  });
  it("hides one workspace's documents from another", async () => {
    await as(A, () => db.exec(`insert into public.documents (org_id, kind, title) values ('${orgA}', 'job_post', 'Engineer')`));
    expect(await as(A, () => rows("select * from public.documents"))).toHaveLength(1);
    expect(await as(B, () => rows("select * from public.documents"))).toHaveLength(0);
    await expect(as(B, () => db.exec(`insert into public.documents (org_id, kind) values ('${orgA}', 'job_post')`))).rejects.toThrow();
  });
  it("blocks users from granting themselves a plan, credits or a longer trial", async () => {
    await expect(as(A, () => db.exec(`insert into public.subscriptions (org_id, plan, status, current_period_end) values ('${orgA}','pro','active', now()+interval '1 year')`))).rejects.toThrow(/permission denied/);
    await expect(as(A, () => db.exec(`update public.organizations set trial_ends_at = now()+interval '1 year' where id='${orgA}'`))).rejects.toThrow(/permission denied/);
    await expect(as(A, () => db.exec("delete from public.usage_events"))).rejects.toThrow(/permission denied/);
  });
  it("blocks joining or switching into a foreign workspace", async () => {
    await expect(as(B, () => db.exec(`insert into public.memberships (org_id, user_id) values ('${orgA}','${B}')`))).rejects.toThrow(/permission denied/);
    await expect(as(B, () => db.exec(`update public.profiles set current_org='${orgA}' where id='${B}'`))).rejects.toThrow();
    await expect(as(B, () => rows(`select * from public.entitlement('${orgA}')`))).rejects.toThrow(/not_a_member/);
  });
  it("enforces the trial credit limit", async () => {
    for (let i = 0; i < TRIAL.credits; i++) await as(A, () => rows(`select public.consume_credit('${orgA}','draft')`));
    await expect(as(A, () => rows(`select public.consume_credit('${orgA}','draft')`))).rejects.toThrow(/limit_reached/);
  });
  it("matches the plan limits shown on the pricing page", async () => {
    for (const p of PLANS) {
      await db.exec(`insert into public.subscriptions (org_id, plan, status, current_period_end) values ('${orgA}','${p.id}','active', now()+interval '30 days') on conflict (org_id) do update set plan=excluded.plan`);
      const [e] = await as(A, () => rows(`select * from public.entitlement('${orgA}')`));
      expect([e.credit_limit, e.seats]).toEqual([p.credits, p.seats]);
    }
  });
  it("only lets the invited, confirmed address accept an invitation", async () => {
    const [i] = await as(A, () => rows(`insert into public.invitations (org_id, email) values ('${orgA}','b@example.test') returning token`));
    await expect(as(A, () => rows(`select public.accept_invitation('${i.token}')`))).rejects.toThrow(/invalid_invitation/);
    await as(B, () => rows(`select public.accept_invitation('${i.token}')`));
    expect(await as(B, () => rows("select * from public.documents"))).toHaveLength(1);
  });
  it("keeps feedback private to its author", async () => {
    await as(B, () => db.exec(`insert into public.documents (org_id, kind, title) values ('${orgA}','feedback','Private')`));
    expect(await as(A, () => rows("select * from public.documents where kind='feedback'"))).toHaveLength(0);
  });
  it("lets visitors submit leads but never read them", async () => {
    await as(null, () => db.exec("insert into public.leads (kind, email) values ('demo','v@example.test')"));
    await expect(as(null, () => rows("select * from public.leads"))).rejects.toThrow(/permission denied/);
  });
});

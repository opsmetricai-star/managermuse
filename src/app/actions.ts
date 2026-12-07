"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { analyze, type BrandRule, type DocKind } from "@/lib/analysis";
import { AIError, draftSchema, generate, guideSchema, summarySchema, type Guide } from "@/lib/ai";
import { session } from "@/lib/session";
import { admin, db } from "@/lib/supabase/server";
import { configured, UNAVAILABLE } from "@/lib/supabase/env";
import { safeNext } from "@/lib/safe";
import { siteUrl } from "@/lib/site";

export type State = { error?: string; ok?: string };
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const id = z.uuid();
const fail = (m?: string): State => ({ error: m || "Something went wrong. Please try again." });

/* ---------- auth ---------- */
export async function authenticate(_: State, f: FormData): Promise<State> {
  if (!configured) return fail(UNAVAILABLE);
  const mode = str(f, "mode"), email = str(f, "email"), password = String(f.get("password") ?? "");
  const sb = await db();
  const next = safeNext(str(f, "next"));
  if (mode === "forgot") {
    await sb.auth.resetPasswordForEmail(email, { redirectTo: `${await siteUrl()}/auth/callback?next=/reset-password` });
    return { ok: "If that address has an account, a reset link is on its way." };
  }
  if (password.length < 8) return fail("Use a password of at least 8 characters.");
  if (mode === "reset") {
    const { error } = await sb.auth.updateUser({ password });
    if (error) return fail(error.message);
    redirect("/app");
  }
  if (mode === "signup") {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: str(f, "full_name"), company: str(f, "company") }, emailRedirectTo: `${await siteUrl()}/auth/callback?next=${encodeURIComponent(next)}` } });
    if (error) return fail(error.message);
    if (!data.session) return { ok: "Check your email and follow the confirmation link to finish creating your account." };
    redirect(next);
  }
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return fail(error.message);
  redirect(next);
}

export async function signOut() {
  await (await db()).auth.signOut();
  redirect("/login");
}

/* ---------- documents ---------- */
const kindSchema = z.enum(["job_post", "feedback", "email"]);
const pathFor = (k: DocKind) => (k === "feedback" ? "/app/feedback" : "/app/job-posts");

async function rules(): Promise<BrandRule[]> {
  const { sb, orgId } = await session();
  const { data } = await sb.from("brand_rules").select("phrase,replacement,note").eq("org_id", orgId);
  return data || [];
}

export async function createDocument(f: FormData) {
  const { sb, orgId } = await session();
  const kind = kindSchema.parse(str(f, "kind"));
  const person = str(f, "person_id");
  const { data, error } = await sb.from("documents").insert({
    org_id: orgId, kind, title: str(f, "title").slice(0, 200) || "Untitled",
    person_id: person ? id.parse(person) : null,
    details: kind === "feedback" ? { direction: str(f, "direction") || "manager" } : {},
  }).select("id").single();
  if (error) throw new Error(error.message);
  redirect(`${pathFor(kind)}/${data.id}`);
}

export async function saveDocument(input: { id: string; title: string; body: string; status: string; details: Record<string, string> }): Promise<State> {
  const { sb, orgId } = await session();
  const p = z.object({ id, title: z.string().max(200), body: z.string().max(40000), status: z.enum(["draft", "ready", "shared"]), details: z.record(z.string(), z.string().max(4000)) }).safeParse(input);
  if (!p.success) return fail("The document is too long or has invalid fields.");
  const { data: doc } = await sb.from("documents").select("kind").eq("id", p.data.id).eq("org_id", orgId).single();
  if (!doc) return fail("Document not found.");
  // The score is always recalculated on the server.
  const a = analyze(p.data.body, doc.kind as DocKind, await rules());
  const { error } = await sb.from("documents").update({ title: p.data.title || "Untitled", body: p.data.body, status: p.data.status, details: p.data.details, score: a.score, issues: a.issues.filter((i) => i.category !== "positive").length }).eq("id", p.data.id);
  if (error) return fail();
  revalidatePath("/app", "layout");
  return { ok: "Saved" };
}

export async function deleteRow(f: FormData) {
  const { sb } = await session();
  const table = z.enum(["documents", "people", "brand_rules", "interview_roles", "candidates", "invitations", "notifications"]).parse(str(f, "table"));
  const { error } = await sb.from(table).delete().eq("id", id.parse(str(f, "id")));
  if (error) throw new Error(error.message);
  revalidatePath("/app", "layout");
  const to = str(f, "redirect");
  if (to) redirect(safeNext(to));
}

/* ---------- AI with metering ---------- */
async function metered<T>(action: string, run: () => Promise<T>): Promise<{ data?: T; error?: string }> {
  const { sb, orgId } = await session();
  if (!process.env.GEMINI_API_KEY) return { error: "AI actions are temporarily unavailable. Language checks continue to work." };
  const { data: eventId, error } = await sb.rpc("consume_credit", { o: orgId, what: action });
  if (error) return { error: error.message.includes("limit_reached") ? "You have used all AI actions for this period. Upgrade on the Billing page." : "Could not record usage." };
  try { return { data: await run() }; }
  catch (e) {
    await admin()?.from("usage_events").delete().eq("id", eventId); // refund failed calls
    if (!(e instanceof AIError)) console.error(e);
    return { error: e instanceof AIError ? e.message : "The AI request failed." };
  } finally { revalidatePath("/app", "layout"); }
}

export async function aiDraft(input: { kind: DocKind; notes: string; current: string; mode: "draft" | "rewrite" | "warmer" | "direct"; context: string }) {
  const p = z.object({ kind: kindSchema, notes: z.string().max(6000), current: z.string().max(20000), mode: z.enum(["draft", "rewrite", "warmer", "direct"]), context: z.string().max(1000) }).safeParse(input);
  if (!p.success) return { error: "The input is too long." };
  const { kind, notes, current, mode, context } = p.data;
  if ((notes + current).trim().length < 15) return { error: "Add a few more details first." };
  const brand = (await rules()).map((r) => `Avoid "${r.phrase}"${r.replacement ? `, prefer "${r.replacement}"` : ""}.`).join(" ");
  const what = { job_post: "job post with a short intro, responsibilities and requirements as '- ' lists, and how the person can grow", feedback: "piece of workplace feedback that cites the supplied examples, explains their effect and proposes a next step", email: "short, warm recruiting outreach email ending with a question" }[kind];
  const task = { draft: `Write a ${what}.`, rewrite: `Rewrite the current text as a clearer ${what}. Fix loaded or vague phrasing.`, warmer: "Rewrite the current text with a warmer, empathetic tone without losing any point.", direct: "Rewrite the current text to be more direct and concise without losing any point." }[mode];
  return metered(`ai_${mode}`, () => generate(`${task} Plain text only, no markdown headings. ${brand} Return a short title and the body. Where a needed fact is missing, use a [bracketed placeholder].`, `Context: ${context}\nNotes: ${notes}\nCurrent text: ${current}`, draftSchema));
}

/* ---------- interviews ---------- */
export async function createRole(_: State, f: FormData): Promise<State> {
  const { sb, orgId } = await session();
  const title = str(f, "title"), description = str(f, "description");
  if (!title || title.length > 160) return fail("Give the role a title of up to 160 characters.");
  const { data, error } = await sb.from("interview_roles").insert({ org_id: orgId, title, description: description.slice(0, 20000) }).select("id").single();
  if (error) return fail();
  redirect(`/app/interviews/${data.id}`);
}

export async function createGuide(_: State, f: FormData): Promise<State> {
  const { sb } = await session();
  const roleId = id.parse(str(f, "role_id"));
  const { data: role } = await sb.from("interview_roles").select("title,description").eq("id", roleId).single();
  if (!role) return fail("Role not found.");
  if (role.description.length < 40) return fail("Add a fuller job description first.");
  const r = await metered("ai_guide", () => generate("Create a structured interview guide with 4 to 6 job-related competencies. For each give one behavioral question, 2 follow-ups and what a strong answer includes.", `${role.title}\n${role.description}`, guideSchema));
  if (!r.data) return fail(r.error);
  const { error } = await sb.from("interview_roles").update({ guide: r.data }).eq("id", roleId);
  revalidatePath(`/app/interviews/${roleId}`);
  return error ? fail() : { ok: "Guide created." };
}

export async function updateRole(_: State, f: FormData): Promise<State> {
  const { sb } = await session();
  const roleId = id.parse(str(f, "role_id"));
  const { error } = await sb.from("interview_roles").update({ description: str(f, "description").slice(0, 20000) }).eq("id", roleId);
  revalidatePath(`/app/interviews/${roleId}`);
  return error ? fail() : { ok: "Saved." };
}

export async function addCandidate(_: State, f: FormData): Promise<State> {
  const { sb, orgId } = await session();
  const roleId = id.parse(str(f, "role_id")), name = str(f, "name");
  if (!name) return fail("Enter the candidate’s name.");
  const { data, error } = await sb.from("candidates").insert({ org_id: orgId, role_id: roleId, name: name.slice(0, 120) }).select("id").single();
  if (error) return fail();
  redirect(`/app/interviews/${roleId}/${data.id}`);
}

export async function saveCandidate(_: State, f: FormData): Promise<State> {
  const { sb, orgId } = await session();
  const cid = id.parse(str(f, "candidate_id"));
  const ratings: Record<string, number> = {};
  for (const [k, v] of f.entries()) if (k.startsWith("rating:") && Number(v) >= 1 && Number(v) <= 5) ratings[k.slice(7)] = Number(v);
  const decision = z.enum(["undecided", "definitely_not", "no", "yes", "strong_yes"]).parse(str(f, "decision") || "undecided");
  const update: Record<string, unknown> = { notes: str(f, "notes").slice(0, 40000), ratings, decision, decision_reason: str(f, "decision_reason").slice(0, 4000) };
  let transcript = str(f, "transcript");
  const file = f.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > 1024 * 1024 || !/\.(txt|md|vtt|srt)$/i.test(file.name)) return fail("Upload a .txt, .md, .vtt or .srt file under 1 MB.");
    transcript = (await file.text()).replaceAll("\u0000", "");
    const path = `${orgId}/${cid}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    const up = await sb.storage.from("transcripts").upload(path, file, { contentType: "text/plain" });
    if (up.error) return fail(`Upload failed: ${up.error.message}`);
    update.transcript_path = path;
  }
  update.transcript = transcript.slice(0, 200000);
  const { error } = await sb.from("candidates").update(update).eq("id", cid);
  revalidatePath("/app/interviews", "layout");
  return error ? fail() : { ok: "Saved." };
}

export async function summarizeCandidate(_: State, f: FormData): Promise<State> {
  const { sb } = await session();
  const cid = id.parse(str(f, "candidate_id"));
  const { data: c } = await sb.from("candidates").select("notes,transcript,role_id").eq("id", cid).single();
  if (!c) return fail("Candidate not found.");
  if ((c.notes + c.transcript).trim().length < 80) return fail("Save more notes or a transcript before summarizing.");
  const { data: role } = await sb.from("interview_roles").select("title,guide").eq("id", c.role_id).single();
  const comps = (role?.guide as Guide | null)?.competencies.map((x) => x.name).join(", ") || "general role skills";
  const r = await metered("ai_summary", () => generate(`Summarize this interview for the role of ${role?.title}. Organize evidence by these competencies: ${comps}. Say "No evidence in the material" where none exists. Do not score or recommend a decision.`, `Interviewer notes:\n${c.notes}\n\nTranscript:\n${c.transcript.slice(0, 60000)}`, summarySchema));
  if (!r.data) return fail(r.error);
  const { error } = await sb.from("candidates").update({ summary: r.data }).eq("id", cid);
  revalidatePath("/app/interviews", "layout");
  return error ? fail() : { ok: "Summary created." };
}

/* ---------- workspace ---------- */
export async function addPerson(_: State, f: FormData): Promise<State> {
  const { sb, orgId } = await session();
  if (!str(f, "first_name")) return fail("First name is required.");
  const { error } = await sb.from("people").insert({ org_id: orgId, first_name: str(f, "first_name").slice(0, 80), last_name: str(f, "last_name").slice(0, 80), pronouns: str(f, "pronouns").slice(0, 30) || "they/them", job_title: str(f, "job_title").slice(0, 120) });
  revalidatePath("/app", "layout");
  return error ? fail() : { ok: "Person added." };
}

export async function addRule(_: State, f: FormData): Promise<State> {
  const { sb, orgId } = await session();
  const phrase = str(f, "phrase");
  if (phrase.length < 2 || phrase.length > 80) return fail("The phrase needs 2 to 80 characters.");
  const { error } = await sb.from("brand_rules").insert({ org_id: orgId, phrase, replacement: str(f, "replacement").slice(0, 120), note: str(f, "note").slice(0, 300) });
  revalidatePath("/app", "layout");
  return error ? fail() : { ok: "Rule added." };
}

export async function invite(_: State, f: FormData): Promise<State> {
  const { sb, orgId, isAdmin } = await session();
  if (!isAdmin) return fail("Only admins can invite people.");
  const email = z.email().safeParse(str(f, "email"));
  if (!email.success) return fail("Enter a valid email.");
  const { error } = await sb.from("invitations").insert({ org_id: orgId, email: email.data.toLowerCase(), role: str(f, "role") === "admin" ? "admin" : "member" });
  revalidatePath("/app/team");
  return error ? fail() : { ok: "Invitation created. Copy its link below and send it to your teammate." };
}

export async function acceptInvite(_: State, f: FormData): Promise<State> {
  const { sb } = await session();
  const { error } = await sb.rpc("accept_invitation", { invite: id.parse(str(f, "token")) });
  if (error) return fail(error.message.includes("seat_limit") ? "That workspace has no free seats." : error.message.includes("confirmed") ? "Confirm your email address first." : "This invitation is invalid, expired or for a different email.");
  revalidatePath("/app", "layout");
  redirect("/app");
}

export async function manageMember(f: FormData) {
  const { sb, orgId } = await session();
  const user = id.parse(str(f, "user_id"));
  const q = str(f, "op") === "remove" ? sb.from("memberships").delete() : sb.from("memberships").update({ role: str(f, "role") === "admin" ? "admin" : "member" });
  const { error } = await q.eq("org_id", orgId).eq("user_id", user);
  if (error) throw new Error(error.message);
  revalidatePath("/app/team");
}

export async function saveSettings(_: State, f: FormData): Promise<State> {
  const { sb, user, orgId, isAdmin } = await session();
  const a = await sb.from("profiles").update({ full_name: str(f, "full_name").slice(0, 120), job_title: str(f, "job_title").slice(0, 120) }).eq("id", user.id);
  const name = str(f, "org_name").slice(0, 120);
  const b = isAdmin && name ? await sb.from("organizations").update({ name }).eq("id", orgId) : { error: null };
  revalidatePath("/app", "layout");
  return a.error || b.error ? fail() : { ok: "Settings saved." };
}

export async function switchWorkspace(f: FormData) {
  const { sb, user } = await session();
  await sb.from("profiles").update({ current_org: id.parse(str(f, "org_id")) }).eq("id", user.id);
  revalidatePath("/app", "layout");
  redirect("/app");
}

export async function markRead() {
  const { sb, user } = await session();
  await sb.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", user.id).is("read_at", null);
  revalidatePath("/app", "layout");
}

-- ManagerMuse schema. Run once in the Supabase SQL editor (or `supabase db push`).

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  owner_id uuid not null references auth.users(id) on delete cascade,
  trial_ends_at timestamptz not null default now() + interval '14 days',
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  job_title text not null default '',
  current_org uuid references public.organizations(id) on delete set null
);

create table public.memberships (
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  email text not null,
  role text not null default 'member' check (role in ('admin','member')),
  token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now(),
  accepted_at timestamptz
);

create table public.people (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  first_name text not null check (char_length(first_name) between 1 and 80),
  last_name text not null default '',
  pronouns text not null default 'they/them',
  job_title text not null default '',
  created_at timestamptz not null default now(),
  unique (org_id, id)
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('job_post','feedback','email')),
  title text not null default 'Untitled' check (char_length(title) <= 200),
  body text not null default '' check (char_length(body) <= 40000),
  details jsonb not null default '{}',
  person_id uuid,
  score int not null default 0 check (score between 0 and 100),
  issues int not null default 0,
  status text not null default 'draft' check (status in ('draft','ready','shared')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (org_id, person_id) references public.people(org_id, id) on delete set null (person_id)
);
create index on public.documents (org_id, updated_at desc);

create table public.brand_rules (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  phrase text not null check (char_length(phrase) between 2 and 80),
  replacement text not null default '',
  note text not null default '',
  created_at timestamptz not null default now()
);

create table public.interview_roles (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  description text not null default '' check (char_length(description) <= 20000),
  guide jsonb,
  created_at timestamptz not null default now(),
  unique (org_id, id)
);

create table public.candidates (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  role_id uuid not null,
  name text not null check (char_length(name) between 1 and 120),
  notes text not null default '' check (char_length(notes) <= 40000),
  transcript text not null default '' check (char_length(transcript) <= 200000),
  transcript_path text,
  summary jsonb,
  ratings jsonb not null default '{}',
  decision text not null default 'undecided' check (decision in ('undecided','definitely_not','no','yes','strong_yes')),
  decision_reason text not null default '',
  created_at timestamptz not null default now(),
  foreign key (org_id, role_id) references public.interview_roles(org_id, id) on delete cascade
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null default '',
  href text not null default '/app',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.usage_events (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  created_at timestamptz not null default now()
);
create index on public.usage_events (org_id, created_at);

-- Written only by the Stripe webhook (service role) or a database administrator.
create table public.subscriptions (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  plan text not null check (plan in ('starter','plus','pro')),
  status text not null check (status in ('active','past_due','canceled')),
  stripe_customer_id text,
  stripe_subscription_id text unique,
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz not null,
  updated_at timestamptz not null default now()
);

create table public.payment_events (
  id text primary key,
  type text not null,
  org_id uuid references public.organizations(id) on delete set null,
  amount_cents int,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('demo','contact')),
  email text not null check (char_length(email) <= 200),
  name text not null default '' check (char_length(name) <= 160),
  company text not null default '' check (char_length(company) <= 160),
  message text not null default '' check (char_length(message) <= 4000),
  created_at timestamptz not null default now()
);

-- Helpers (security definer avoids recursive policies)
create or replace function public.is_member(o uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.memberships where org_id = o and user_id = auth.uid()) $$;

create or replace function public.is_admin(o uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.memberships where org_id = o and user_id = auth.uid() and role in ('owner','admin')) $$;

-- Current allowance for a workspace. Limits must match src/lib/plans.ts (checked by tests).
create or replace function public.entitlement(o uuid)
returns table (plan text, credit_limit int, used int, seats int, period_end timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare s public.subscriptions; org public.organizations; since timestamptz;
begin
  if not public.is_member(o) then raise exception 'not_a_member'; end if;
  select * into org from public.organizations where id = o;
  select * into s from public.subscriptions where org_id = o;
  if s.org_id is not null and s.status = 'active' and s.current_period_end > now() then
    plan := s.plan;
    credit_limit := case s.plan when 'starter' then 100 when 'plus' then 250 else 1000 end;
    seats := case s.plan when 'starter' then 3 when 'plus' then 10 else 30 end;
    since := s.current_period_start; period_end := s.current_period_end;
  elsif org.trial_ends_at > now() then
    plan := 'trial'; credit_limit := 20; seats := 3; since := org.created_at; period_end := org.trial_ends_at;
  else
    plan := 'expired'; credit_limit := 0; seats := 1; since := org.created_at; period_end := org.trial_ends_at;
  end if;
  select count(*)::int into used from public.usage_events where org_id = o and created_at >= since;
  return next;
end $$;

create or replace function public.consume_credit(o uuid, what text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare e record; new_id uuid;
begin
  -- Lock the workspace so concurrent requests cannot overspend.
  perform 1 from public.organizations where id = o for update;
  select * into e from public.entitlement(o);
  if e.used >= e.credit_limit then raise exception 'limit_reached'; end if;
  insert into public.usage_events (org_id, user_id, action) values (o, auth.uid(), left(what, 40)) returning id into new_id;
  return new_id;
end $$;

create or replace function public.accept_invitation(invite uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare i public.invitations; mine text; seat_limit int; taken int; s public.subscriptions; org public.organizations;
begin
  select email into mine from auth.users where id = auth.uid() and email_confirmed_at is not null;
  if mine is null then raise exception 'email_not_confirmed'; end if;
  select * into i from public.invitations where token = invite and accepted_at is null and created_at > now() - interval '14 days' for update;
  if i.id is null or lower(i.email) <> lower(mine) then raise exception 'invalid_invitation'; end if;
  select * into org from public.organizations where id = i.org_id for update;
  select * into s from public.subscriptions where org_id = i.org_id;
  seat_limit := case when s.status = 'active' and s.current_period_end > now() then (case s.plan when 'starter' then 3 when 'plus' then 10 else 30 end)
                     when org.trial_ends_at > now() then 3 else 1 end;
  select count(*) into taken from public.memberships where org_id = i.org_id;
  if taken >= seat_limit then raise exception 'seat_limit'; end if;
  insert into public.memberships (org_id, user_id, role) values (i.org_id, auth.uid(), i.role) on conflict do nothing;
  update public.invitations set accepted_at = now() where id = i.id;
  update public.profiles set current_org = i.org_id where id = auth.uid();
  insert into public.notifications (user_id, title, body, href)
    select user_id, 'New teammate', mine || ' joined your workspace.', '/app/team' from public.memberships where org_id = i.org_id and role = 'owner';
  return i.org_id;
end $$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare org_id uuid; nm text := coalesce(new.raw_user_meta_data->>'full_name', '');
begin
  insert into public.organizations (name, owner_id)
    values (left(coalesce(nullif(new.raw_user_meta_data->>'company', ''), 'My workspace'), 120), new.id) returning id into org_id;
  insert into public.profiles (id, email, full_name, current_org) values (new.id, new.email, left(nm, 120), org_id);
  insert into public.memberships (org_id, user_id, role) values (org_id, new.id, 'owner');
  insert into public.notifications (user_id, title, body, href)
    values (new.id, 'Welcome to ManagerMuse', 'Your 14-day trial includes 20 AI actions. Start with a job post.', '/app/job-posts');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as
$$ begin new.updated_at := now(); return new; end $$;
create trigger documents_touch before update on public.documents for each row execute function public.touch_updated_at();

-- Row level security
alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.invitations enable row level security;
alter table public.people enable row level security;
alter table public.documents enable row level security;
alter table public.brand_rules enable row level security;
alter table public.interview_roles enable row level security;
alter table public.candidates enable row level security;
alter table public.notifications enable row level security;
alter table public.usage_events enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;
alter table public.leads enable row level security;

grant usage on schema public to anon, authenticated, service_role;
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;
grant select on public.organizations, public.profiles, public.memberships, public.usage_events, public.subscriptions to authenticated;
grant update (name) on public.organizations to authenticated;
grant update (full_name, job_title, current_org) on public.profiles to authenticated;
grant update (role), delete on public.memberships to authenticated;
grant select, insert, delete on public.invitations, public.brand_rules to authenticated;
grant select, insert, delete on public.people, public.documents, public.interview_roles, public.candidates to authenticated;
grant update (first_name, last_name, pronouns, job_title) on public.people to authenticated;
grant update (title, body, details, person_id, score, issues, status) on public.documents to authenticated;
grant update (title, description, guide) on public.interview_roles to authenticated;
grant update (name, notes, transcript, transcript_path, summary, ratings, decision, decision_reason) on public.candidates to authenticated;
grant select, delete on public.notifications to authenticated;
grant update (read_at) on public.notifications to authenticated;
grant insert on public.leads to anon, authenticated;

create policy org_read on public.organizations for select to authenticated using (public.is_member(id));
create policy org_update on public.organizations for update to authenticated using (public.is_admin(id));
create policy profile_read on public.profiles for select to authenticated using (
  id = auth.uid() or exists (select 1 from public.memberships m where m.user_id = profiles.id and public.is_member(m.org_id)));
create policy profile_update on public.profiles for update to authenticated using (id = auth.uid())
  with check (id = auth.uid() and (current_org is null or public.is_member(current_org)));
create policy member_read on public.memberships for select to authenticated using (public.is_member(org_id));
create policy member_role on public.memberships for update to authenticated
  using (role <> 'owner' and exists (select 1 from public.organizations o where o.id = org_id and o.owner_id = auth.uid()))
  with check (role in ('admin','member'));
create policy member_remove on public.memberships for delete to authenticated using (role <> 'owner' and (public.is_admin(org_id) or user_id = auth.uid()));
create policy invite_all on public.invitations for all to authenticated using (public.is_admin(org_id)) with check (public.is_admin(org_id));
-- People records and feedback are private to their author and workspace admins.
create policy people_rw on public.people for all to authenticated
  using (public.is_member(org_id) and (created_by = auth.uid() or public.is_admin(org_id)))
  with check (public.is_member(org_id) and (created_by = auth.uid() or public.is_admin(org_id)));
create policy doc_read on public.documents for select to authenticated using (public.is_member(org_id) and (kind <> 'feedback' or created_by = auth.uid()));
create policy doc_insert on public.documents for insert to authenticated with check (public.is_member(org_id) and created_by = auth.uid());
create policy doc_update on public.documents for update to authenticated using (public.is_member(org_id) and (kind <> 'feedback' or created_by = auth.uid()));
create policy doc_delete on public.documents for delete to authenticated using (public.is_member(org_id) and (created_by = auth.uid() or (kind <> 'feedback' and public.is_admin(org_id))));
create policy rules_read on public.brand_rules for select to authenticated using (public.is_member(org_id));
create policy rules_insert on public.brand_rules for insert to authenticated with check (public.is_member(org_id));
create policy rules_delete on public.brand_rules for delete to authenticated using (public.is_member(org_id));
create policy roles_rw on public.interview_roles for all to authenticated using (public.is_member(org_id)) with check (public.is_member(org_id));
create policy cand_rw on public.candidates for all to authenticated using (public.is_member(org_id)) with check (public.is_member(org_id));
create policy note_rw on public.notifications for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy usage_read on public.usage_events for select to authenticated using (public.is_member(org_id));
create policy sub_read on public.subscriptions for select to authenticated using (public.is_member(org_id));
create policy lead_insert on public.leads for insert to anon, authenticated with check (true);

revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_member(uuid), public.is_admin(uuid), public.entitlement(uuid), public.consume_credit(uuid, text), public.accept_invitation(uuid) to authenticated;

-- Private storage for interview transcripts: <org_id>/<candidate_id>/<file>
insert into storage.buckets (id, name, public, file_size_limit) values ('transcripts', 'transcripts', false, 1048576) on conflict (id) do nothing;
create policy transcript_read on storage.objects for select to authenticated using (bucket_id = 'transcripts' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy transcript_write on storage.objects for insert to authenticated with check (bucket_id = 'transcripts' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy transcript_delete on storage.objects for delete to authenticated using (bucket_id = 'transcripts' and public.is_member(((storage.foldername(name))[1])::uuid));

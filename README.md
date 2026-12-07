# ManagerMuse

Recruiting, interview and performance-feedback writing tools. Next.js (App Router), React, TypeScript, Tailwind, Supabase, Gemini and Stripe.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The public site works without any keys. Sign-up, the app and AI need Supabase (and Gemini) configured; until then they show a "temporarily unavailable" message.

```bash
npm run typecheck
npm test
npm run build
```

## Supabase

1. Create a project.
2. Run `supabase/migrations/0001_init.sql` once in the SQL editor (or `supabase db push`). It creates tables, row level security, functions, triggers and the private `transcripts` storage bucket.
3. Authentication > URL configuration: set the Site URL to your domain and add `<domain>/auth/callback` (and `http://localhost:3000/auth/callback`) to redirect URLs.
4. Keep email confirmation on. Accepting a workspace invitation requires a confirmed email. Configure custom SMTP before real users sign up.
5. Copy the URL, anon key and service role key into the environment.

## Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Base URL for auth redirects and invite links |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (protected by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | server secret | Stripe webhook writes and credit refunds |
| `GEMINI_API_KEY` | server secret | AI features |
| `GEMINI_MODEL` | server | Defaults to `gemini-flash-latest` |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_PLUS` / `_PRO` | public | Override the built-in test payment links |
| `STRIPE_SECRET_KEY` | server secret | Webhook handling |
| `STRIPE_WEBHOOK_SECRET` | server secret | Webhook signature verification |

## Payments

Plans: Starter $47, Plus $57, Pro $97 per month. The default links are Stripe **test mode** links.

Add a webhook endpoint `<domain>/api/stripe/webhook` with these events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.

A plan activates only from a signature-verified event with a paid USD amount matching a plan and a workspace id in `client_reference_id` (the Billing page adds it). A redirect back to the site never activates anything. For live mode, create live links with the same prices and set the three link variables and live Stripe keys.

Manual activation by a database administrator, after confirming payment in Stripe:

```sql
insert into public.subscriptions (org_id, plan, status, current_period_start, current_period_end)
values ('<organization id>', 'plus', 'active', now(), now() + interval '31 days')
on conflict (org_id) do update set plan = excluded.plan, status = excluded.status,
  current_period_start = excluded.current_period_start, current_period_end = excluded.current_period_end;
```

Trial: 14 days, 20 AI actions, 3 seats. Language checks are rule-based and unlimited.

## Live checks

`LIVE=1 npx vitest run tests/live.test.ts` checks Supabase, the tables and Gemini using `.env.local`.

## Deploy to Vercel

1. Import the repository. The framework preset is Next.js; no build settings need changing.
2. Add the environment variables above.
3. Deploy, then update `NEXT_PUBLIC_SITE_URL`, the Supabase redirect URLs and the Stripe webhook to the final domain. Redeploy after changing `NEXT_PUBLIC_*` values.

## Status and limitations

| Area | State |
|---|---|
| Public pages (desktop, tablet, mobile) | Built; rendered locally at 1366, 768 and 390 px with no horizontal overflow or broken internal links |
| Language scoring, payment event rules, redirect safety | Covered by unit tests |
| Database schema and row level security | Tested against PGlite with stubbed `auth`/`storage`, not a real Supabase project |
| Sign-up, login, recovery, app screens, storage uploads | Implemented; tested locally against a Supabase project, except real email delivery |
| Gemini features | Implemented; draft, interview guide and summary tested with a real key |
| Stripe webhook | Implemented; **not tested against Stripe** |
| Native HR/ATS integrations, audio recording or transcription | Not implemented |
| Contact channel | None on the site yet. Supply a support email before launch |
| Invitations | A link to copy; no email is sent |
| Legal and security pages | Not reviewed by a lawyer. Review before launch |
| Language checks | English word lists; heuristics, not a fairness or compliance guarantee |

The site carries no customer logos or testimonials. Add them only with permission. The design follows a reference site's layout; see `docs/AUDIT.md`, and have it reviewed for legal risk before launch.

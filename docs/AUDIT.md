# Reference audit and implementation checklist (textio.com, audited 2026-12-03)

Method: headless Edge crawl at 1366px and 390px, full-page screenshots plus DOM outline.

## Design system
- Text #3f3f3f, primary magenta #b30bdb, footer #272526, link #0092cc
- Headings: Iskra (licensed) -> substitute Alegreya Sans 500/700. Body: "Ally Web" -> substitute Public Sans
- H1 48/53, H2 38/42, lead 18/25; buttons 6px radius, 2px border
- Motifs: oval section backgrounds, wavy ribbons, floating product mockups, per-product accent colour
- Accents: Recruiting orange>pink; Feedback cyan>teal; AI blue>violet; Talent mgmt teal; Talent acquisition crimson; Interview cyan

## Page inventory (reference -> ManagerMuse)
| Reference | Route | Sections in order |
|---|---|---|
| / | / | announcement, hero+logos, modular intro, 3 product rows, AI stats 2x2, talent transformation, managers, testimonials, CTA, buying guides |
| /products/recruiting | same | hero+mock, logos, 3 benefits, gradient 3+1 cards, AI checklist+video, 6 features, integrations, testimonials, CTA |
| /products/feedback | same | hero+mock, logos, 3 benefits, gradient 5 cards, AI checklist, 6 tools, integrations, time saved, ROI stats, video, CTA |
| (lavalier.ai) | /products/interviews | built on the product page pattern |
| /ai | /ai | subnav, hero, 4 pillars, practice, awards, series video, vision, research x3, findings, chart, 3 accordions |
| /ai/building-responsibly | same | subnav, hero, 3 tiles, purpose, training data, classification, generative, monitoring, team |
| /ai/data-privacy | same | subnav, hero, 4 blocks, CTA |
| /solutions/* (3) | same | hero+mock, logos, 3 benefits, 3 alternating rows, band, integrations, stories, FAQ, CTA |
| /products/*/buyers-guide (2) | same | tabs, hero, timeline, 4 traits, 3 phases, 3 cards, 6 support grid, ROI, quote |
| /resources + webinars, research, case-studies, tutorials | same | featured 4, rails, categories, academy CTA; listing grids; article pages |
| /about | /about | hero, story, team, backers, 6 values, how we don't work, join us |
| /newsroom, /blog, /events | same | press list; featured+topic columns+search; events empty state |
| /request-demo, /try-textio | /request-demo, /try-free | form + proof; trial page with carousel |
| help center | /support | search, 6 topic groups, contact form |
| /terms-of-service, /privacy, /security | same | long-form legal |
| /app sign in | /login, /signup, /forgot-password, /reset-password | |
| (none) | /pricing | added per brief: Starter $47, Plus $57, Pro $97 per month |
| 404 | not-found | |

## Application modules (reference app is behind login and was NOT inspected; inferred from public mockups)
Dashboard, job post writer (score, age appeal, gender meter, highlights, AI draft), feedback writer
(person profiles, prompts, highlights, AI rewrite, tone), interview intelligence (structured questions,
notes/transcript upload, AI summary, ratings, candidate comparison), document library, brand guidance rules,
people, reports, team, notifications, settings, billing and usage.

## Deliberate departures (honesty)
No reference logos, photos, customer names, quotes, awards, investors or statistics are reused or invented as fact.
Logo strips use fictional wordmarks; quotes and case studies are labelled illustrative; stats describe the product itself.

## Changes after the owner checklist
Removed: demo request and events pages, webinars, case studies, customer logo walls, testimonials, integration lists, placeholder leadership profiles and careers. Public buttons are Sign up / Create account / Sign in only. The section order in the inventory above is therefore no longer exact.

## Open
- [x] Migration run; confirmation link, login, logout, app screens, uploads and AI actions tested locally against the live Supabase project
- [ ] Public sign-up form with a real inbox; custom SMTP
- [ ] Deploy, set the Supabase Site URL and redirect URLs, test emailed links
- [ ] Stripe webhook secret and end-to-end payment test
- [ ] Approved logo, support email, legal review

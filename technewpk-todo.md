# TechNewPk - Remaining Work (from technewpk-plan.md vs codebase)

This list is based on a scan of `technewpk-plan.md` and the current code under `technewpk/`.

## Core product gaps
- [ ] Add site-wide search (create a `/search` or `/archive` search flow) and wire the header search input to it using `searchOpportunitiesQuery`.
- [ ] Add Archive search + category filter UI and wire it to queries; mark expired items in the list.
- [ ] Show deadline countdown and location on opportunity cards (use `DeadlineCountdown` and `locationType`/`city`).
- [ ] Add “Browse by Category” cards on the homepage with live counts (use `categoryCounts`).
- [ ] Opportunity detail: render event date(s) (use `formatEventDate`) and prizes/benefits; current sidebar does not show these.
- [ ] Replace placeholder share buttons with real share links (X, LinkedIn, Facebook, copy link).
- [ ] Add optional list/grid toggle on category pages if you want the planned compact view.

## Email + newsletter
- [ ] Create real email templates in `emails/templates` (welcome + weekly digest) and use them in API routes.
- [ ] Persist subscribers (Sanity `subscriber` schema or a DB) and store preferences + frequency.
- [ ] Add unsubscribe flow (route + UI + API) and update email links.
- [ ] Implement optional verification/double opt-in email if required.
- [ ] Align newsletter endpoint path with the plan (`/api/newsletter/send`) or update cron accordingly.
- [ ] Add `vercel.json` cron config for the weekly digest.

## SEO + analytics
- [ ] Add JSON-LD structured data on opportunity detail pages.
- [ ] Add canonical tags for filtered category pages.
- [ ] Add `robots.txt` and `sitemap.xml` routes.
- [ ] Add `app/not-found.tsx` for proper 404 handling.
- [ ] Expand OpenGraph/Twitter metadata coverage across pages.
- [ ] Add analytics (Plausible or Umami) to `src/app/layout.tsx`.

## Content + QA + launch
- [ ] Replace seed/dummy data with real opportunities (20-30+) and verify deadlines.
- [ ] Run QA on all flows (subscribe, filters, detail pages, archive) and add any missing empty/loading states.
- [ ] Cross-browser and performance checks; tune Core Web Vitals.
- [ ] Configure Vercel project, env vars, domain, Resend domain verification, and Sanity webhook.
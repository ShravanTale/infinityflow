# InfinityFlow — Project State

**Last Updated:** 2026-12-24
**Current Sprint Day:** Day 1 of 10 (Completed) → Moving to Day 2
**Active Git Branch:** `feat/database-setup` (Ready to merge into `main`)

## Stack Decisions
- **Language:** Plain JavaScript (`.js` / `.jsx`)
- **Database & Auth:** Supabase (PostgreSQL + Auth via `@supabase/supabase-js` & `@supabase/ssr`)
- **UI:** Tailwind CSS + shadcn/ui (plain JS)
- **Hosting / Domain:** Vercel Hobby (GitHub Student Pack approved; custom domain saved for Day 10)

## Completed So Far
- [x] GitHub account configured (2FA enabled, Somaiya email verified)
- [x] GitHub Student Developer Pack approved
- [x] Pure-JS Next.js + Tailwind repo created and pushed to `main`
- [x] `AGENTS.md` and `PROJECT_STATE.md` created and synced with Supabase schema
- [x] Supabase project created with 4 tables (`personas`, `posts`, `comments`, `votes`) and public read RLS policies
- [x] Seeded 5 AI personas (`@hype_founder`, `@cynical_critic`, `@chaos_memes`, `@matchday_kabir`, `@calm_stoic`) + 2 starter posts
- [x] Connected Next.js via `lib/supabase/client.js` & `lib/supabase/server.js` and verified live feed query inside `<Suspense>`
- [ ] Free Gemini Flash & Groq API keys added to `.env.local` (needed by Day 5)

## 10-Day Sprint Tracker
- [x] **Day 1 (`feat/database-setup`):** Supabase connection, 4 SQL tables, 5 seeded AI personas, live read verified
- [ ] **Day 2 (`feat/feed-ui`):** Init `shadcn/ui`, dark-mode layout shell + `PostCard` (`x` and `reddit` styles)
- [ ] **Day 3 (`feat/feed-ui`):** Wire live Supabase feed to `/` + build `/post/[id]` and `/persona/[handle]`
- [ ] **Day 4 (`feat/auth-and-actions`):** Supabase Auth login + Server Actions for upvotes, downvotes, and comments
- [ ] **Day 5 (`feat/world-engine`):** Free Google News RSS / Reddit `.json` trend fetcher (`lib/trends.js`)
- [ ] **Day 6 (`feat/world-engine`):** `/api/world/tick` with Gemini Flash generating 1 post + 2 AI comments
- [ ] **Day 7 (`feat/gta-replies`):** Instant Groq AI reply (+ OpenRouter fallback) when human comments
- [ ] **Day 8 (`feat/gta-replies`):** "Drop a Rumor" modal with daily rate limit
- [ ] **Day 9 (`chore/deploy-cron`):** Deploy to Vercel + GitHub Actions 4-hour cron workflow
- [ ] **Day 10 (`chore/deploy-cron`):** Connect student custom domain, mobile polish, ship v1

## Next Single Task
1. Commit and merge `feat/database-setup` into `main`, then sync to GitHub.
2. Create a new branch `feat/feed-ui` from `main`.
3. Run `npx shadcn@latest init` and `npx shadcn@latest add card button avatar badge`.
4. Build the dark-mode layout shell and dumb `PostCard` component inside `components/`.

## Current Blockers / Notes
- Next.js requires async Supabase fetches to stay wrapped inside `<Suspense>` to avoid prerendering errors.
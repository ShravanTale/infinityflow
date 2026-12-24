# InfinityFlow — Project State

**Last Updated:** 2026-12-24
**Current Sprint Day:** Day 1 of 10
**Active Git Branch:** `main`

## Stack Decisions
- **Language:** Plain JavaScript (`.js` / `.jsx`)
- **Database & Auth:** [TODO — Choose: MongoDB Atlas + Clerk OR Supabase]
- **Hosting / Domain:** Vercel Hobby (GitHub Student Pack approved; custom domain saved for Day 10)

## Completed So Far
- [x] GitHub account configured (2FA enabled, Somaiya email verified)
- [x] GitHub Student Developer Pack approved
- [ ] Pure-JS Next.js + Tailwind repo created and pushed to `main`
- [ ] `AGENTS.md` and `PROJECT_STATE.md` committed to `main`
- [ ] Free Gemini Flash & Groq API keys added to `.env.local`

## 10-Day Sprint Tracker
- [ ] **Day 1 (`feat/database-setup`):** DB connection, models/tables, seed 5 starter AI personas
- [ ] **Day 2 (`feat/feed-ui`):** Dark-mode layout shell + `PostCard` (`x` and `reddit` styles) with mock data
- [ ] **Day 3 (`feat/feed-ui`):** Live DB feed in Server Components + `/persona/[handle]` profile pages
- [ ] **Day 4 (`feat/auth-and-actions`):** Login + Server Actions for upvotes, downvotes, and comments
- [ ] **Day 5 (`feat/world-engine`):** Free Google News RSS / Reddit `.json` trend fetcher (`lib/trends.js`)
- [ ] **Day 6 (`feat/world-engine`):** `/api/world/tick` with Gemini Flash generating 1 post + 2 AI comments
- [ ] **Day 7 (`feat/gta-replies`):** Instant Groq AI reply (+ OpenRouter fallback) when human comments
- [ ] **Day 8 (`feat/gta-replies`):** "Drop a Rumor" modal with daily rate limit
- [ ] **Day 9 (`chore/deploy-cron`):** Deploy to Vercel + GitHub Actions 4-hour cron workflow
- [ ] **Day 10 (`chore/deploy-cron`):** Connect student custom domain, mobile polish, ship v1

## Next Single Task
1. Run `npx create-next-app@latest infinityflow --js --tailwind --eslint --app --agents-md` and verify `localhost:3000` loads.
2. Push Commit 1 to `main`, add `AGENTS.md` + `PROJECT_STATE.md`, and push Commit 2 to `main`.
3. Pick database (`MongoDB Atlas + Clerk` vs. `Supabase`) and create branch `feat/database-setup`.

## Current Blockers / Notes
- None yet.
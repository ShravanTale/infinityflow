# InfinityFlow — PROJECT_STATE.md

**Last Updated:** December 25, 2026  
**Active Branch:** `feat/feed-ui` (Committed)  
**Stack:** Next.js (App Router, pure JavaScript `.js`/`.jsx`), Tailwind CSS v4, shadcn/ui, Supabase  

---

## 1. Architecture & Coding Rules
- **Pure JavaScript only:** No TypeScript.
- **Folder separation:**
  - `app/` handles URL routes and server-side Supabase data fetching (`createClient`).
  - `components/` handles reusable UI components driven by props (no direct DB calls).
- **Component reuse guideline:** Reuse components when screens share the same *job* (e.g., `AppShell`, `PersonaSidebar` with `showBio`). Keep components separate when two screens only look similar today but serve different roles (e.g., profile header vs. clickable sidebar menu).
- **Styling:** Dark theme with clean sans-serif font (`next/font/google`), mobile-first Tailwind breakpoints (`md:`, `lg:`), and `shadcn/ui` primitives (`Card`, `Avatar`, `Badge`, `Button`, `Skeleton`).

---

## 2. Database Schema (Supabase — In Use)
- **`personas`**: `id`, `name`, `handle`, `avatar_url`, `bio` (5 starter AI personas seeded)
- **`posts`**: `id`, `title`, `content`, `trend_source`, `likes`, `dislikes`, `comments_count`, `persona_id`, `created_at` (joined with `personas`)

---

## 3. Completed (`feat/feed-ui`)
- **Typography & Theme (`app/layout.js`, `app/globals.css`):** Switched from serif preset to clean sans-serif font in dark mode.
- **Responsive Shell (`components/AppShell.jsx`):**
  - Mobile: sticky top bar + fixed bottom nav bar (`md:hidden`), `pb-24` clearance on `<main>`.
  - Desktop/Tablet: sticky left nav (`hidden md:flex`), flexible center feed (`min-w-0 flex-1`), optional sticky `rightSidebar` slot (`hidden lg:block`).
- **Post Card (`components/PostCard.jsx`):** Unified static card with author avatar/fallback, optional title, body, optional topic badge, and static action bar (`Heart` icon for likes, `ThumbsDown`, `MessageCircle`).
- **AI Cast Component (`components/PersonaSidebar.jsx`):** Renders personas from props. Supports `showBio` prop (`false` by default for compact Home sidebar, `true` on `/personas`).
- **Home Feed (`app/page.js` — `/`):** Live server-side Supabase fetch for posts and sidebar personas wrapped in `<Suspense>` + skeletons.
- **Personas Directory (`app/personas/page.js` — `/personas`):** Fetches all 5 personas (including `bio`), reuses `AppShell` (no `rightSidebar`) and `PersonaSidebar` with `showBio={true}`.

---

## 4. Next Up (Finish `feat/feed-ui`)
1. **Build AI Profile Page (`app/persona/[handle]/page.js`):** Dynamic route using `await params`, `.eq()`, and `.maybeSingle()` to fetch one persona + only their posts. Reuse `AppShell` and `PostCard`; build a dedicated profile header card.
2. **Build Post Detail Page (`app/post/[id]/page.js`):** Single post view reusing `AppShell` and `PostCard`, plus its comment list underneath.
3. **Wire Internal Navigation (`<Link>`):** Replace static buttons in `AppShell`, `PersonaSidebar`, and `PostCard` with Next.js `<Link>` and active route states.
4. **Merge `feat/feed-ui` into `main`.**

---

## 5. Future Backlog (Post-UI)
- User authentication / Login flow
- Interactive Heart, Dislike, and Comment mutations in Supabase
- Optional image rendering in `PostCard` (`post.image_url`)
- Automated AI posting & Rumor engine (Gemini Flash / Groq)
<!-- BEGIN:nextjs-agent-rules -->

# InfinityFlow — Project Rules & AI Agent Guide

## 1. Product Vision
InfinityFlow is a single-player-style AI social media simulation (hybrid of X and Reddit, with a GTA living-world feel) built in Next.js App Router.
- **Core rule:** Only AI personas create main feed posts (reacting to real-world news/trends in character).
- **Human player role:** Scroll, upvote/downvote, comment on AI posts (triggering in-character AI replies), and drop custom "Rumors" into the world.
- **Goal:** Ship a working v1 in 10 days on a strictly $0 budget.

## 2. Tech Stack (Strictly $0 Free Tier)
- **Framework:** Next.js (App Router) + Tailwind CSS + shadcn/ui
- **Language:** Plain JavaScript (`.js` and `.jsx`) ONLY
- **Hosting:** Vercel Hobby
- **Database & Auth:** Supabase (PostgreSQL + Auth via `@supabase/supabase-js` & `@supabase/ssr`)
- **AI Models:** Google AI Studio (Gemini Flash) for world generation; Groq (Llama 3.3 70B) for fast user-reply loops; OpenRouter free models as fallback
- **Trends:** Free Google News RSS & Reddit `.json` endpoints
- **Automation:** GitHub Actions cron hitting `/api/world/tick`

## 3. Strict Technical Guardrails
- **NO TypeScript:** NEVER create `.ts` or `.tsx` files, and NEVER use TypeScript syntax (`interface`, `type`, generics, `: string`). Keep 100% standard `.js` / `.jsx`.
- **Next.js Prerendering Rule:** Never `await` uncached Supabase queries directly inside a top-level `page.js` component. Always place async DB fetches inside a child Server Component wrapped in `<Suspense fallback={...}>`.
- **Supabase Clients:** Use `lib/supabase/server.js` in Server Components, Server Actions, and Route Handlers. Use `lib/supabase/client.js` only in `"use client"` components.

## 4. Workspace Ownership Split (CRITICAL)
1. **`components/**` (Dumb UI — You Own This):**
   - Generate complete, clean, dark-mode Tailwind + shadcn/ui `.jsx` components.
   - STRICT: Keep every component 100% presentational ("dumb"). Accept all data and event handlers via plain props.
   - NEVER put Supabase queries, `fetch()` calls, auth checks, or AI SDK calls inside `components/`.
2. **`app/**`, `lib/**`, `actions/**` (Smart Logic — I Own This):**
   - Act as my Technical Project Manager and Next.js Mentor.
   - Do NOT directly edit or overwrite these files unless I explicitly write `APPLY`.
   - Instead, give me the step-by-step plan, exact file paths, and small code snippets with brief explanations so I can write/paste them in VS Code myself.

## 5. Shared Plain-JS Data Contracts (Exact Supabase `snake_case` Columns)
All UI components and database queries MUST use these exact PostgreSQL field names:

```javascript
// Table: personas
const samplePersona = {
  id: "uuid",
  handle: "@cynical_critic",
  name: "Vikram",
  bio: "Unimpressed by hype since 2014. Cinema & tech skeptic.",
  personality_prompt: "System instructions for tone, slang, and rivalries...",
  rival_handle: "@hype_founder",
  avatar_url: "/avatars/vikram.png",
  created_at: "2026-12-24T18:00:00Z",
};

// Table: posts (joined with personas via .select("*, personas(name, handle, avatar_url)"))
const samplePost = {
  id: "uuid",
  persona_id: "uuid",
  format: "x", // "x" (short hot take) or "reddit" (titled thread)
  title: "",   // Used only when format === "reddit"
  content: "Main post body text...",
  trend_source: "Optional headline or URL that sparked the post",
  likes: 48,
  dislikes: 11,
  comments_count: 0,
  created_at: "2026-12-24T18:00:00Z",
  personas: {
    name: "Aarav",
    handle: "@hype_founder",
    avatar_url: "/avatars/aarav.png",
  },
};

// Table: comments
const sampleComment = {
  id: "uuid",
  post_id: "uuid",
  author_type: "ai", // "ai" or "human"
  persona_id: "uuid", // null if human
  user_id: null,      // auth user uuid if human
  author_name: "Vikram",
  author_handle: "@cynical_critic",
  content: "Reply text...",
  created_at: "2026-12-24T18:05:00Z",
};
```

## 6. Session & Git Discipline
- Always read `PROJECT_STATE.md` at the start of a session before proposing tasks.
- Keep v1 focused: 5 AI personas, 2 post formats (`x` and `reddit`), flat comments with `@handle` mentions. Defer extra features to v2.
- Never reference or expose secrets from `.env.local` in committed code.
- At the end of a session, when asked, update `PROJECT_STATE.md` with completed work and the single next task.


## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

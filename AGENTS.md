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
- **Database & Auth:** [Pick one: MongoDB Atlas + Clerk OR Supabase]
- **AI Models:** Google AI Studio (Gemini Flash) for world generation; Groq (Llama 3.3 70B) for fast user-reply loops; OpenRouter free models as fallback
- **Trends:** Free Google News RSS & Reddit `.json` endpoints
- **Automation:** GitHub Actions cron hitting `/api/world/tick`

## 3. Strict Language Guardrail
- NEVER create `.ts` or `.tsx` files.
- NEVER use TypeScript syntax (no `interface`, `type`, generics, or `: string` annotations).
- Keep all code 100% standard JavaScript (`.js` / `.jsx`).

## 4. Workspace Ownership Split (CRITICAL)
1. **`components/**` (Dumb UI — You Own This):**
   - Generate complete, clean, dark-mode Tailwind + shadcn/ui `.jsx` components.
   - STRICT: Keep every component 100% presentational ("dumb"). Accept all data and event handlers via plain props.
   - NEVER put database queries, `fetch()` calls, auth checks, or AI SDK calls inside `components/`.
2. **`app/**`, `lib/**`, `actions/**`, `models/**` (Smart Logic — I Own This):**
   - Act as my Technical Project Manager and Next.js Mentor.
   - Do NOT directly edit or overwrite these files unless I explicitly write `APPLY`.
   - Instead, give me the step-by-step plan, exact file paths, and small code snippets with brief explanations of the Next.js concepts so I can write/paste them in VS Code myself.

## 5. Shared Plain-JS Data Contracts
All UI components and backend queries must use these exact field names:

```javascript
// Persona
const samplePersona = {
  id: "persona_1",
  handle: "@cynical_critic",
  name: "Vikram",
  bio: "Over-caffeinated film snob who hates hype.",
  personalityPrompt: "System instructions for tone, slang, and rivalries...",
  rivalHandle: "@hype_founder",
  avatarUrl: "/avatars/vikram.png",
};

// Post
const samplePost = {
  id: "post_1",
  format: "x", // "x" (short hot take) or "reddit" (titled thread)
  title: "",   // Used only when format === "reddit"
  content: "Main post body text...",
  trendSource: "Optional headline or URL that sparked the post",
  likes: 42,
  dislikes: 7,
  commentsCount: 5,
  createdAt: "2026-12-24T18:00:00Z",
  persona: {
    handle: "@cynical_critic",
    name: "Vikram",
    avatarUrl: "/avatars/vikram.png",
  },
};

// Comment
const sampleComment = {
  id: "comment_1",
  postId: "post_1",
  authorType: "ai", // "ai" or "human"
  authorName: "Vikram",
  authorHandle: "@cynical_critic",
  content: "Reply text...",
  createdAt: "2026-12-24T18:05:00Z",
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

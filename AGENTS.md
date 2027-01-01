# Mechowarts

Student portal for the Department of Mechatronics Engineering, RUET.

## Stack

- **Language / Runtime**: TypeScript 5, React 19.2 (server components)
- **Framework**: Next.js 16.2 App Router (Turbopack, `proxy.ts` convention)
- **Key dependencies**: Clerk (`@clerk/nextjs`), Tailwind CSS v4 + shadcn/ui (Radix), lucide-react, TanStack Query, zod, zustand, Drizzle ORM on Neon Postgres
- **Package manager**: pnpm

## Build approach

Tracer Bullet (build one thin path through data, access, and pages before expanding).

## Commands

```bash
pnpm install        # Install
pnpm dev            # Dev server, http://localhost:3000
pnpm build          # Production build
pnpm lint           # ESLint 9 via eslint-config-next
pnpm test           # Run the Vitest suite
pnpm test:watch     # Re-run the Vitest suite on change
pnpm format         # Prettier (tailwind class sorting)
```

Vitest is the test runner, configured by `vitest.config.mts`. Husky runs `pnpm exec lint-staged` on commit, which formats staged files with Prettier.

## Specs

Stored in `docs/specs/`. Format: `docs/specs/NNNN-title.md`. Specs: `docs/specs/0001-schedule/`.

## Rules

- App Router only. Default to server components; add `"use client"` only for state, effects, or event handlers.
- Protect routes in server components with `requireStudent()` from `lib/student-session.ts`. The proxy only runs `clerkMiddleware()`; it holds no route logic.
- Use `proxy.ts`, not `middleware.ts` (Next 16 renamed the convention).
- Import through the `@/*` alias. Global styles are `styles/index.css`; design tokens live in `styles/theme.css`; compose classes with `cn()` from `lib/utils`.
- UI primitives are shadcn components in `components/ui/`; add new ones with the shadcn CLI rather than hand-rolling.
- `components/dashboard/figma/**` is an unwired prototype: no route imports it and it fails `next build` type checking. Do not extend it; port pieces deliberately.
- Domain data is in Postgres: tables in `db/schema.ts`, migrations in `drizzle/` (`pnpm db:migrate` before the code that needs them goes live). `data/` holds what ships with the app: the curriculum, faculty and staff, and the lessons.
- `vercel.json` runs the app in Singapore, beside the database. Move both or neither: each query crosses that distance. What the app sends or asks by itself is a route in `app/api`, never a server action, because actions run one at a time and a press would wait.
- Never commit `.env.local`; document every new variable in `.env.example`.
- Lessons: each is one file in `data/lessons/<course>/`, with its voice in `public/lessons`. Follow `docs/specs/0006-lessons/writing.md`, and run `scripts/lessons/check.mjs`. After changing a `say` or the question of a `stop`, record it again with `scripts/lessons/voice.py`, or the tests fail. Never write a past question into one.
- Alumni map: `public/map/world.json` and `data/places.json` are made by `scripts/map/build.mjs`. Never edit them by hand. Only the series itself may see its `memories`, and the administrator while admin editing is on: ask `canSeeAlbum` in `lib/memories/data.ts` with `getDashboardAccess()`. Never put a photo of students in `public/`.
- Photos and other files are in a private Cloudflare R2 bucket, only through `lib/storage.ts`. The database keeps facts about them, never the file. Whoever has a `fileLink` can open the file, so check who asks before you make one. Delete the files with their row. `scripts/storage.mjs` checks the bucket, and Vercel runs it before each live build.
- Photos of students: `docs/specs/0013-people`. A student sees only photos of their own gender. The server decides that in `studentDirectory(viewer)`, so take photos from nowhere else, and pass the roll of whoever is looking. Without it there are no photos.
- The Wall: `docs/specs/0015-family-wall`. Every signed in student sees its posts and their photos, whatever their gender, but the pictures of people still come from `studentDirectory(viewer)`. The rules of a blood request are in `lib/wall/rules.ts`, for the page and the server. The number of a donor goes only into the chat message, so never store or log it. Before posts are deleted, `callOff` tells the donors. The free storage and its price are in `storage_settings`, never in the code.
- Donations: `docs/specs/0011-donations`. `app/api/bkash` believes whoever has the secret, so never log or show it. Never store or log a bKash message, and never put the bKash number in the code: the repository is public. Prices are in `lib/donations/upgrades.ts`.
- Course access: `docs/specs/0014-course-access`. Lessons and questions are open to series 24, others get a sample until they buy the course. Whatever reads questions adds `visibleQuestion(access)`, whatever opens a lesson or its voice asks `canStudy`, both in `lib/course-access/`. Never link a recording except through `app/api/lessons`. A payment for a course, a semester or storage is a row in `donations` with a `course`, a `semester` or a `storage_mb`: leave those out of everything about donations, with `isDonation`. Prices, discounts and the size of the free sample are in the database, never in the code. The administrator changes them, and sees every payment, on `/dashboard/course-access/manage`.
- Deleting an account (`removeAccount` in `lib/roll-actions.ts`) ends the Google and the roll login and erases what belongs to the roll. A new column with a roll or a user id goes into one of the lists in `lib/account-erase.ts`, or a test fails. What others need stays under a random stand-in for the roll, so show it with `rollName`.
- `loadSemesterData` keeps the courses, teachers, classes, tests and exams of a semester until its `version` goes up. Whatever changes them must call `bumpSemesterVersion`, or students keep seeing the old ones.
- Changes to the calendar, timetable, class tests and exams are planned in the browser and saved together. A new kind of change is a handler in `lib/schedule/edits.ts`, called with `useScheduleEdit`. `SaveBar` sends them all to `saveScheduleAction`, which runs the same handlers again. Never give one its own server action.
- Submissions: `docs/specs/0012-submissions`. They are saved on the page of a course, not with `SaveBar`, because of their PDFs. Their deadlines are part of `SemesterData`, so a change must raise the version of the semester. Read them with `submissionsOf` in `lib/submissions/list.ts`, which adds the lab reports that come from the timetable. Whatever deletes a course must delete its PDFs too, with `submissionKeys`.
- What a page asks for by itself goes through `useBeat` in `lib/use-beat.ts`, which stops when nobody uses the tab. Use `cold` links in long lists.
- "Go to" searches what `goToIndex` in `lib/go-to/data.ts` lists, with an address for each. A new kind of thing that students look for every day goes there. Names of students and notes in it follow the same rules as Chat and the pages of the courses.
- **Every feature follows the design.** `design.md` is the art direction: a workbench, with white sheets on a light table, one dark bench for what the page is about, and a part in its own hue for every course. Before you build or change any UI, read its "Every new feature" list, and check your work against it before you say it is done. This also holds for a small feature, for admin pages, and when the request does not mention design. If a request goes against a rule there, say so and ask, or change the rule in `design.md` in the same change.
- Build pages from the shared parts in `components/shared/`: `PageHeader` with `facts`, `Bench`, `Block`, `FoldSection`, `CoursePart`, `CourseTag`, `Tag`, with the classes `page-width`, `stack` and `rail`. Use tokens, never a hex value or a colour of Tailwind. `pnpm lint` and `styles/design.test.ts` check this.
- A new page is a line in `components/dashboard/places.ts`. What students use goes into one of the five places, and what runs the app goes into `managePlace`. A new course needs its part and hue in `lib/courses/look.ts`.
- Look at a new or changed page in light and dark, on a phone of 320px and on a wide screen, before you call it done.

## Agent skills

- [clerk-nextjs-patterns](.agents/skills/clerk-nextjs-patterns/): `clerk/skills`, Clerk middleware, provider, protected routes, server-side auth.
- [clerk-custom-ui](.agents/skills/clerk-custom-ui/): `clerk/skills`, custom sign-in/sign-up flows and appearance theming.
- [shadcn](.agents/skills/shadcn/): `shadcn-ui/ui`, adding, searching, and composing shadcn components and registries.
- [tailwind-v4-shadcn](.agents/skills/tailwind-v4-shadcn/): `secondsky/claude-skills`, Tailwind v4 CSS-first config wired to shadcn tokens.
- [react-hook-form](.agents/skills/react-hook-form/): `pproenca/dot-skills`, form fields, validation, and submission.
- [zod](.agents/skills/zod/): `pproenca/dot-skills`, schema validation, type inference, and error handling.
- [tanstack-query](.agents/skills/tanstack-query/): `tanstack-skills/tanstack-skills`, server data fetching, caching, and mutations.
- [zustand](.agents/skills/zustand/): `pproenca/dot-skills`, client state, stores, and selectors.
- [web-rules](.agents/skills/web-rules/): `pproenca/dot-skills`, navigation, accessibility, and interaction patterns for Next.js and Tailwind.
- [next-dev-loop](.agents/skills/next-dev-loop/): `vercel/next.js`, verify runtime behavior through `/_next/mcp` plus a browser.
- [next-performance](.agents/skills/next-performance/): `vercel/next.js`, diagnose slow routes and client bundles in the App Router.
- [vercel-react-best-practices](.agents/skills/vercel-react-best-practices/): `vercel-labs/agent-skills`, React and Next.js performance guidance.
- [vercel-composition-patterns](.agents/skills/vercel-composition-patterns/): `vercel-labs/agent-skills`, compound components, render props, and React 19 component APIs.
- [web-design-guidelines](.agents/skills/web-design-guidelines/): `vercel-labs/agent-skills`, review UI code against the Web Interface Guidelines.
- [deploy-to-vercel](.agents/skills/deploy-to-vercel/): `vercel-labs/agent-skills`, deploy and preview-deployment workflow.
- [neon-drizzle](.agents/skills/neon-drizzle/): `neondatabase/ai-rules`, create and operate the Neon database setup with Drizzle.
- [drizzle-orm](.agents/skills/drizzle-orm/): `mindrally/skills`, Drizzle ORM development guidelines for schema, queries, and migrations.
- [drizzle-orm-patterns](.agents/skills/drizzle-orm-patterns/): `giuseppe-trisciuoglio/developer-kit`, Drizzle ORM patterns for schema, CRUD, relations, transactions, and migrations.

MCP servers: next-devtools-mcp (recommended)

## Context files

- [app/(auth)/AGENTS.md](<app/(auth)/AGENTS.md>): sign-in/sign-up flow, Clerk path routing, and the RUET student email gate.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._

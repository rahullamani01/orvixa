# ORVIXA — local build log

## Phase 0 · foundation

- Inspected the existing portfolio (clean `main`), npm 11.20.0 and Node 26.12.1.
  Created the sibling `orvixa-web` repository with no remote. Preserved the supplied brief here.
- Added React/TS/Vite entry, strict app config, npm lockfile, design tokens, favicon,
  local fonts, hash routing and Motion. Kept the portfolio's Instrument Sans and
  JetBrains Mono, with ORVIXA's violet replacing the portfolio's amber.
- Corrected a missing subset CSS entry by using Fontsource's packaged `wght.css`.
  Production scaffold build passed; six imported planner tests passed.
- Suggested commit: `chore: scaffold independent ORVIXA studio`.

## Phase 1 · responsive homepage

- `src/App.tsx`, `src/style.css`, `src/Orbit.tsx`: asymmetrical headline, original projected
  torus, offscreen/tab-hidden pause, reduced motion, sticky navigation and a native mobile
  dialog. Sections cover work, services, lab, process, studio and project CTA.
- No approved client work or contact details supplied. Work links to a functioning
  A* experiment instead. `src/Lab.tsx` computes real route metrics with the local
  planner. Service links preselect a local sketch form with a plain-text download.
- `npm run lint`, `npm run typecheck`, `npm run test:run` (6/6), `npm run build` passed.
  Initial application JS about 123 kB gzip. Local dev preview bound to loopback.
- Chromium checked at 360, 390, 430, 768, 1280, 1440 and 1920 px: no horizontal
  overflow. Verified mobile menu Escape/focus return, work-to-Labs navigation,
  search metrics, business preselection and sketch download. No browser exceptions
  during smoke checks. Desktop and mobile views inspected; captures in `review/`.
- Suggested commit: `feat: build ORVIXA editorial homepage and lab spotlight`.

## Next approval point

Review the homepage before developing full work/case-study pages, the editable
Lab grid, structured intake wizard or backend. The sketch is a local preview only.
No deployment or live collection authorised. WebKit, screen reader, Lighthouse,
physical device and backend acceptance testing outstanding.

## Design revision · Pixel Loom

The team requested an original artwork instead of the founder's A* example.
The homepage and Labs route now share a three-strand canvas weave, and the Studio
section links to it. This supersedes the planned editable planner grid. Lint,
TypeScript and production build passed. Chromium pixel comparisons verified
idle motion, pointer and keyboard interaction, pause/resume and reduced motion.

## Immersive Labs exhibition

**Baseline.** ORVIXA was an uncommitted standalone npm project; `git diff` and
`git diff --stat` were empty because the files were untracked. No `.github`
workflow was present. HashRouter, relative Vite base, Motion for React, Vitest,
local fonts and the homepage `Lab.tsx` canvas were already installed. Baseline
lint/typecheck/build and six tests passed. Initial JS: 372.80 kB, 124.13 kB gzip.
The separate pasted Kage HTML was not found. No reference code, scene binaries,
audio, client images, remote assets or dependencies were added.

**Changes.** `src/App.tsx` connects the exhibition to `/labs` and keeps the
homepage study links working. `src/labs/Exhibition.tsx`, `concepts.ts`,
`Chapters.tsx`, `Business.tsx`, `Professional.tsx`, `Creative.tsx` and
`exhibition.css` implement the gallery, native modal, clipped portal reveal,
preview-local navigation and the three fictional sites. CSS architecture
plates, the career print and the six-second SVG landscape sequence are original
art made for these previews. Custom briefs reuse `/start?kind=other`.
`src/labs/concepts.test.ts` and `scripts/labs-smoke.mjs` cover query and browser
interactions. No auth, storage, deployment or package changes.

**Checks.** `npm run lint`, `npm run typecheck`, `npm test` (9/9) and
`npm run build` passed. Final entry JS: 384.06 kB / 127.95 kB gzip (+3.82 kB gzip).
Per-concept JS: 1.04–1.62 kB gzip plus shared chapters (1.16 kB). Main CSS:
8.83 kB gzip vs 6.73 baseline. Production assets tested from `/orvixa-web/`
under an ordinary static server. Used the existing sibling Playwright install:

```sh
PLAYWRIGHT_MODULE="$HOME/Documents/portfolio/node_modules/playwright/index.mjs" \
LABS_URL=http://127.0.0.1:5183/orvixa-web/ node scripts/labs-smoke.mjs
```

Chromium exercised all three previews, custom preselection, chapter controls,
download-free fictional enquiry, playback/scrubbing/grading, direct links,
reload, Back/Forward, Escape, focus restoration and width checks at 320, 390,
768, 1024 and 1440 px. Normal smoke run had no page exceptions, HTTP errors or
third-party requests. Additional checks forced a slow and failed preview chunk,
escaped during loading, recovered by reload, resized while opening/closing,
checked restored scroll, and revisited homepage, Work, Studio, Contact, intake
and the old loom link. Desktop gallery, creative and mobile business screenshots
inspected under `docs/review/labs-*.png`. Physical devices, WebKit, assistive
technology and hardware FPS not tested. No WebGL involved.

**Status.** No commit or push. Final `git status --short`: `?? .gitignore`,
`?? README.md`, `?? docs/`, `?? index.html`, `?? package-lock.json`,
`?? package.json`, `?? public/`, `?? scripts/`, `?? src/`, `?? tsconfig.app.json`,
`?? tsconfig.json`, `?? tsconfig.node.json`, `?? vite.config.ts`.
`git diff --stat` still empty (untracked baseline); use the changed-file list
above for the scope of this patch. Suggested commit:
`feat(labs): add immersive interactive concept previews`.

## Dotted globe study

**Decision.** React Bits Pro `Globe` is a paid starter-tier registry item: the
`globe-tw` request returns `401 Unauthorized` without a license key. The team
therefore chose an original, locally drawn dotted globe instead of adding the
license-gated component. No React Bits code, Tailwind scaffold or Three.js
dependency was added.

**Implementation.** `src/globe.ts` renders a dotted earth into the existing
560×300 canvas. The land mask is a 1.67° bitmap generated from Natural Earth
1:110m land (public domain), embedded as a compact base64 string. A 2.5°
latitude/longitude dot grid keeps continents legible while staying sparse; the
dots are ink squares with a few burgundy `hot` points and a subtle depth fade
for the far side. Three slowly turning burgundy orbital rings and a soft paper
halo keep the study consistent with the print/pixel language. The globe inherits
the original canvas size, pointer tilt and arrow-key tilt, and animates on its
own via the shared `Lab.tsx` loop. `src/sphere.ts` was removed; `Lab` now takes a
`globe` prop, and the homepage/Labs copy, labels and links use "Dotted globe"
while `/labs?study=sphere` still resolves to the same study.

**Checks.** `npm run lint`, `npm run typecheck`, `npm test` (9/9) and
`npm run build` passed. Final entry JS: 408.21 kB / 136.65 kB gzip; main CSS
8.87 kB gzip. Chromium confirmed autonomous canvas motion, arrow-key tilt,
reduced-motion stillness (identical canvas after 600 ms), no page errors, and no
horizontal overflow at 320, 390, 768, 1024, 1440 and 1780 px. The globe remains
inside the original 424 px desktop artifact and the mobile composition. No
WebGL, network requests or new dependencies were involved.

**Status.** No commit or push. Deployment is still pending approval.

## TechText hero effect

**Source.** The supplied React Bits `TechText-JS-CSS` snippet was added through
the official registry (`TechText-TS-CSS`) and adapted to the project's plain-CSS
TypeScript setup as `src/TechText.tsx` + `src/TechText.css`. No shadcn scaffold,
Tailwind or new dependency was introduced; React and the self-hosted Instrument
Sans variable font are used as-is.

**Integration.** Both hero lines, `BUILT TO` and `BE SEEN.`, are rendered by
TechText over
an invisible text placeholder. The canvas is absolutely positioned so the
original composition, line spacing, indent and sphere size are unchanged. The
technical treatment (dashed letter paths, selection frame, specks and metrics
labels) appears only on pointer hover or tap; ambient sweep is off so the
headline stays solid and legible at rest. Instrument Sans, ink fill and the
`#8e4053` burgundy accent match the site tokens. The canvas exposes
`role="img"` with `aria-label="BE SEEN."`; the placeholder is `aria-hidden`.

**Checks.** `npm run lint`, `npm run typecheck`, `npm test` (9/9) and
`npm run build` passed. Final entry JS: 402.02 kB / 134.83 kB gzip
(+17.96 kB raw, +6.88 kB gzip); main CSS 8.87 kB gzip (+0.04 kB). Chromium
verified the effect at 320, 360, 390, 768, 1024 and 1440 px with no horizontal
overflow, reduced motion (static, hover still available), hover/tap selection,
and clean loads of home, Labs, Contact and Start. The 320 px closing headline
was reduced from 55 px to 48 px to remove a pre-existing 16 px overflow.

## Capabilities and client conversion — 2026-12-09

**Scope.** `src/App.tsx` now links both menus and Work to one numbered homepage section. The hero retains TechText, the globe and its layout. The Studio link leads to Contact. HashRouter replaces `/labs/*`, old study/concept queries, `/skills/*` and `/capabilities` with the homepage Capabilities anchor. No sitemap, separate Skills component or footer Labs link existed. The former exhibition and preview assets remain in `src/labs`; they are outside the public route/import graph. `index.html` describes the broader studio. No verified, permission-cleared client work was present, so Work retains its empty state. The six categories are enquiry directions with a scope/feasibility review, not evidence of shipped work. Confirm team scope before publishing.

**Visuals and attribution.** `src/capabilities/Capabilities.tsx` and `capabilities.css` provide six explicitly selected rows, one 8:5 plate and the contextual intake link. None of the candidate images or approved product screenshots were in the project. The six original, local SVG color plates under `public/images/capabilities/` use arches, a portrait silhouette, a sphere, blocks, diagonal shadows and ribbons. They are decorative studies, not client imagery. No new packages or runtime asset hosts. The TS/CSS renderer in `src/capabilities/HalftoneReveal.*` starts from the supplied appendices. Appendix A matched the trimmed upstream TS-CSS file at [React Bits revision c58b18c](https://github.com/DavidHDev/react-bits/tree/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/ts-default/Animations/HalftoneReveal). The repository's MIT + Commons Clause notice is included in `public/licenses/react-bits.md` and copied to the runtime build.

**Renderer.** The ping-pong mask, local pointer brush, matte detection and source color sampling remain. Changed the two undefined descending smoothsteps to the equivalent defined ascending form. No wandering, burst or intro; a 260ms transition exposes the first successful textured draw. Source changes reuse the mounted canvas; explicit cleanup covers failed allocations, incomplete targets, image upload, observers, RAF and detached contexts. Context loss leaves a static plate for that selection; there is no repeated restore attempt. The wrapper lazy-loads on approach only for fine hovering pointers without reduced motion. Coarse pointers and failure states retain readable details and project links.

**Intake.** Existing `kind=business`, `portfolio` and `other` links map to Website, Portfolio and Something else. In-memory draft values take precedence when returning to a brief; no local storage or backend schema changes. The supplied repository contains the Web3Forms frontend, not a database, auth, admin, uploads or consent backend. No live key was available; no lead was sent. An isolated fixture build with intercepted POSTs verified failure, retry and confirmed success; normal build verified its missing-key message and local download.

**Checks.** Baseline and final `npm run lint`, `npm run typecheck`, `npm test` (9 tests) and `npm run build` passed. `git diff --check` passed (repository is untracked). `scripts/labs-smoke.mjs` now checks the legacy redirect and its replacement public flow. Ran against a static production subpath with sibling Playwright and software WebGL2: 1440/1024 desktop, 390/320 touch, DPR 2, keyboard, rapid selection, runtime reduced motion, resize, offscreen sleep/remount, return navigation, draft and category preservation. Additional Chromium checks: unchanged plate pixels after pointer decay, suspended draws under simulated document visibility, and zero remaining tracked shader/program/VAO/buffer/texture/framebuffer allocations after navigation cleanup. Forced WebGL unavailability, program/buffer/texture allocation failure, incomplete framebuffer, upload exception, image failure and context loss: static fallback, usable content. No external requests in normal smoke run. Desktop/mobile before and after screenshots in `docs/review/capabilities-{before,after}-{1440,390}.png`.

**Comparison.** Same machine, headless Chromium, 1440×900, cold browser contexts, three runs per build on the local static server. Median homepage load event: 21.7 ms before / 20.4 ms after (local timing, not a field benchmark). Initial resource transfer: 509,249 / 496,160 bytes. Main JS gzip: 137.21 / 134.44 kB; main CSS: 9.24 / 7.54 kB. The optional shader chunk is 7.77 kB gzip plus 0.13 kB CSS. Physical GPU/device performance and live delivery have not been verified. No commit, push or deployment.

## Private project inbox — 2026-12-11

**Scope.** The existing project sketch can now save to a private Supabase Postgres inbox, and approved staff can triage it at `/#/admin`. The public site remains a static GitHub Pages build. No service-role key, database password or server secret is present in the browser bundle. `@supabase/supabase-js` 2.120.0 is the only runtime addition; `@electric-sql/pglite` 0.6.3 is a test-only dependency.

**Public intake.** `src/App.tsx` posts only to `public.submit_project(uuid, jsonb)` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. The function validates the same required fields as the form, rejects unknown fields and overlong values, and returns a request UUID that is shown as a receipt. A retry reuses the same `submission_key` and returns the existing receipt, so a lost response does not create a duplicate. A changed brief gets a new key. Five requests per lowercased email per hour are allowed; the sixth is rejected. Direct anonymous table reads and writes are denied. If the two public variables are absent, the page marks the form “Preview mode — the inbox isn’t connected yet”, disables sending, keeps “Download a copy” working, and sends nothing.

**Schema and access.** `supabase/migrations/202612110001_inbox.sql` creates `inbox_staff`, `project_requests` and `request_notes`, enables row-level security on all three and revokes default `public`/`anon`/`authenticated` grants. The only public write path is the security-definer RPC with an empty `search_path`. Staff membership is one row per `auth.users` UUID in `inbox_staff`; membership is the complete access grant. Authenticated non-members read nothing. Members can read requests, update only `status` (`New`, `Reviewing`, `Contacted`, `Closed`) and append notes; briefs are immutable through the API. Notes carry the author’s `auth.uid()` and have no update or delete grant. Removing the membership row revokes access immediately.

**Staff inbox.** `src/inbox/Inbox.tsx` is lazy-loaded so public visitors do not download the Supabase client until they open `/#/admin`. Sign-in uses an emailed six-digit OTP (`signInWithOtp` with `shouldCreateUser: false`, then `verifyOtp`) and keeps the session in `sessionStorage`; closing the tab ends it. The list shows date, status, name and project type, with 21-row pagination. Selecting a request renders the full brief, a status selector and append-only internal notes. Status changes use the previous status as an optimistic concurrency check. Notes use a client-generated id so a retry after a lost response is idempotent. The session email and sign-out action are always visible.

**Configuration.** `README.md` documents the one-time SQL migration, disabling public signups, creating staff users, the Magic Link template token (`{{ .Token }}`), staff membership SQL, SMTP, and repository variables. GitHub Actions passes `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from repository variables. The publishable key is public by design and is constrained by the RLS/grants above; the secret/service-role key must never be added to Vite or Pages.

**Checks.** `npm run lint`, `npm run typecheck`, `npm test` (10 tests across 3 files) and `npm run build` passed. The migration, RPC, rate limit, dedupe, RLS and staff/note paths run against embedded PGlite with Supabase’s managed roles and `auth.uid()` emulated. Additional assertions cover invalid project type/email, anonymous and authenticated direct inserts, non-member denial, membership visibility and revocation. The production build is 404.34 kB / 135.06 kB gzip for the entry, with a 225.46 kB / 58.92 kB gzip lazy inbox chunk. A mocked Chromium flow verified submit → visible receipt → emailed-code sign-in → request read → status change → private note → sign-out, with no page errors. A client failure test confirmed that a retry reuses the same submission key, a 429 shows the rate-limit message, and a changed brief gets a new key. An unconfigured production build showed preview mode, a disabled send button, a working download and the disconnected admin message, with no Supabase requests. Screenshots at 1440 and 390 px are in `docs/review/inbox-fixture-{1440,390}.png`; the 390 px inbox has no horizontal overflow. The flow also exposed and fixed a label/select association that gave the status control an option-text accessible name.

**Limitations and remaining setup.** No Supabase project or credentials were available in this environment, so hosted database migration, Auth email delivery, real OTP verification, browser-to-PostgREST behavior and end-to-end production submission are not verified. PGlite reproduces the SQL and policy model, not Supabase’s gateway, SMTP or key format. The GitHub repository variables were not set at the time of writing; without them the Pages build deploys in the explicit disconnected state (download only). The migration must be applied once by the studio, staff users and memberships must be created manually, and production SMTP plus the `{{ .Token }}` template must be configured. The rate limit is per email address, not a global spam or abuse control. There are no attachments, email notifications, audit log, export or delete actions. All members can read every brief and note; grant membership only to staff who should have that access. The browser cannot prove that a request reached Supabase until a staging project is configured and tested.

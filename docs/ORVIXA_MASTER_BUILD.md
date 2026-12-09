# ORVIXA — Studio Website & Project Intake

> Master implementation brief for OpenCode. Version 1.0. Build a real, production-oriented website, not a static mockup.

## 0. Operating instructions for OpenCode

Act as a senior creative developer, UI designer and application engineer. Inspect the current repository, package manager, runtime and git status before editing. Preserve existing useful work. If starting from an empty directory, scaffold the project. Implement in the phases below, run checks after each phase, and maintain `docs/BUILD_LOG.md` with decisions, commands, results and unresolved issues. Do not stop at describing the implementation. Do not fabricate test results, client work, testimonials, metrics, or deployed URLs. Do not overwrite unrelated files or push changes without the operator's approval. Never commit secrets. Use the attached design references as direction, not as assets to copy. If unavailable in the local repo, follow the written visual specification.

## 1. Product definition

**Brand:** ORVIXA (display wordmark: `ORVIXA.`). **Descriptor:** Independent digital studio. **Founders:** Rahul and Yash — development; Prince — client acquisition. Obtain approval before publishing founder biographies or contact details.

Two service lines under one brand:
- **Studio:** bespoke business websites, landing pages, digital experiences and web applications.
- **Labs:** personalized portfolios for students, engineers, researchers and creatives, including project demonstrations, working notes and interactive visualizations.

Primary conversion: submit a structured project request. Secondary conversion: explore work and interactive lab examples. The first release is a human-led studio with a polished intake workflow, not an automated website generator or subscription SaaS.

Brand voice: direct, understated, curious, technically literate. No inflated agency claims, fake awards, growth counters, lorem ipsum or AI-generated marketing filler.

## 2. Visual direction — reference synthesis

Reference 1: charcoal grain, elegant high-contrast display typography, editorial asymmetry, large text as composition, thin horizontal rules and a restrained colored orb. Reference 2: oversized tightly tracked sans-serif headline on near-black, vertical grid lines, offset second line, small navigation, subtle blue-violet glow and an orbital accent. Use the second image as the structural foundation, and the first for editorial character and occasional serif accents. Do not reproduce their logos, copy, exact layouts or branded illustrations.

### Design tokens

| Token | Value |
|---|---|
| Canvas | `#121212` |
| Surface | `#19191B` |
| Primary text | `#F1EFE8` |
| Secondary text | `#B1B0B7` |
| Muted text | `#96949E` |
| Rule | `#303036` |
| Accent | `#B9A5FF` |
| Accent dark | `#252035` |
| Success | `#B9DB9F` |
| Error | `#FFAAA5` |

Use CSS custom properties. Body and headings: a strong open-license grotesk such as Space Grotesk or Manrope, with system fallback. Editorial accent: an open-license serif such as Bodoni Moda, used sparingly. Utility labels: IBM Plex Mono or system monospace. Check license and self-host WOFF2 if available; do not download proprietary fonts from reference sites. Ensure contrast meets WCAG AA for normal text; adjust muted colors where needed.

Layout: desktop 12-column grid, tablet 8, mobile 4. Outer gutters `clamp(20px, 4vw, 72px)`; content maximum 1600px. Section padding `clamp(64px, 8vw, 132px)`. Hero headline `clamp(64px, 14vw, 220px)`, line-height .83–.94, negative tracking around -.065em (tune by font). Mobile headline scales to fit without horizontal scrolling. Body 16–19px, line-height 1.55. Labels 11–13px, uppercase with .10–.15em tracking. Use flat editorial composition and fine rules rather than grids of generic rounded cards. Buttons may be understated pills or simple underlined text. No excessive glass, neon, shadows, gradients, emoji, stock illustrations or huge empty interstitial sections.

Background: faint fixed or section-scoped grain using a tiny local texture or SVG filter; opacity ~.025–.045, pointer-events none. Subtle violet radial light near hero right, no bright full-screen wash. Grid rules barely visible. Accent orb is a lightweight CSS/SVG orbital object, not a required WebGL canvas.

## 3. Site map and content

Public routes:
- `/` — studio homepage
- `/work` — selected projects
- `/work/:slug` — case study, with problem, approach, technical details, outcomes and credits
- `/labs` — live interactive portfolio examples
- `/studio` — team and principles
- `/start` — project intake wizard
- `/privacy` — accurate privacy notice
- `/404.html` or appropriate not-found handling

Keep nav compact: ORVIXA. | Work | Labs | Studio | Start a project ↗. Services and process live on the homepage. Mobile menu keyboard accessible, with focus return, Escape and scroll locking. Sticky header becomes a solid dark surface after scrolling; avoid obstructing anchors.

### Homepage section-by-section

1. **Hero** (roughly 85–95svh desktop; content-led height on mobile). Top eyebrow `INDEPENDENT DIGITAL STUDIO / EST. 2026`. Proposed headline:

   ```text
   BUILT TO
      BE SEEN.
   ```

   Oversized asymmetric typography; thin grid behind; small animated orbit between or beside lines without covering letters. Bottom copy: `We design and engineer digital spaces for people who build, create and think differently.` Primary CTA `Start a project ↗`; secondary `Explore our work ↓`. Small label `DESIGN / DEVELOPMENT / DIGITAL LABS`. No fake availability status.

2. **Selected work** — title `Work, not promises.` Use editorial rows with large imagery and metadata. Initially showcase Rahul's portfolio as a founder project only with permission; optionally link to approved founder projects. Label concept work as concept, not client work. If no approved assets, render honest empty state and link to labs. Do not use invented client names.
3. **Services** — two numbered blocks: `01 / Websites for businesses` and `02 / Living portfolios`. Each includes concise scope, what the client receives, CTA to preselect appropriate wizard path. Do not promise SEO rankings, guaranteed leads or complex automation as standard.
4. **Labs spotlight** — headline `Don't just show the result. Show how it works.` Embed a small functioning A* demonstration with an explicit simulation label. Link to full Labs page. Explain that interactive demos are custom to each project.
5. **Process** — four horizontal editorial steps on desktop and stacked mobile: Brief → Design → Build → Launch. Explain quotation, approval and handover. No fabricated delivery promises.
6. **Studio** — three-person team, short story about building together, founder roles only where approved. Suggested copy: `Three people. One shared curiosity for what the web can become.`
7. **Final CTA** — large `LET'S MAKE / SOMETHING.` with Start a project link. Footer with approved email/social links, privacy, copyright, and wordmark. No invented domain or email; keep unpublished contact configuration explicit.

## 4. Motion direction — precise and restrained

Use Motion for React for component choreography and native CSS for simple states. Prefer browser-native scrolling; do not add a second scroll engine or GSAP unless a demonstrated requirement warrants it. Motion must support reduced-motion preferences and never delay access to content.

| Interaction | Implementation |
|---|---|
| Hero entry | opacity + translateY(24px→0); text line mask with overflow hidden, 650–850ms; stagger 80ms; no loading screen |
| Navigation | opacity 150ms; underline transform 180ms; menu 220ms |
| Section reveal | IntersectionObserver or Motion in-view; once; opacity + y 16px; 450–600ms; threshold ~0.15 |
| Work preview | image scale 1→1.025 on pointer hover; 350ms; arrow moves 4px |
| Orb | slow transform-only rotation, 16–24s; pause offscreen; static for reduced motion |
| Buttons | 150–220ms color/transform, subtle 1–2px lift; clear focus outline |
| Wizard | 180–240ms opacity and x 8–12px; direction-aware; focus heading on step change |
| Accordion | 200–260ms height/opacity with accessible expanded state |

Use easing `cubic-bezier(.22,1,.36,1)` for entrance and standard ease-out for hover. No scroll hijacking, cursor replacement, mandatory intro, animation on every paragraph, flashing, heavy parallax or gratuitous text scrambling. Never hide essential content if JS animation fails. Avoid layout shifts: reserve media dimensions and animate transform/opacity rather than layout properties where possible. Stop continuous decorative work when offscreen or tab hidden. Respect `prefers-reduced-motion` by removing movement and nonessential looping. Test on touch devices, keyboard, low-power mode and throttled CPU.

## 5. Client configurator — `/start`

Custom multi-step flow, not Google Forms. Visual language: same editorial grid and typography, compact step labels, thin progress bar, one main question group at a time. Desktop two columns: fields plus sticky live brief preview. Mobile: single column; preview collapsible. Back/Continue preserve data. All inputs labelled; inline error messages; clear optional fields; no dead ends. Let customers save a non-sensitive local draft by explicit opt-in (exclude files, contact details and private URLs); clear after successful submission. Do not force signup for public submission.

### Step 0: Choose path
- Personal portfolio / Business website / Other custom project.
- Preselect from service CTAs using a validated query parameter.

### Portfolio flow
1. **Identity**: full name, professional title, contact email, optional phone, short bio, education/experience, skills, GitHub and LinkedIn URLs. Separate public display consent per contact field. Optional resume/profile picture upload if secure upload is configured.
2. **Aesthetics**: six selectable visual preview tiles (Terminal, Editorial, Cinematic, Brutalist, Monochrome, Scientific), light/dark/system preference, accent color preset or validated hex, typography preference, motion intensity (none/subtle/expressive), references URLs, free-text direction. Each tile uses actual miniature HTML layout rather than generic color swatches. Allow `Custom / surprise me`. Preview updates locally; selection is a brief, not a final design guarantee.
3. **Projects**: repeatable project cards with add/edit/remove/reorder (buttons for keyboard accessibility). Fields: title, summary, status, role, stack, repository URL, demo URL, problem/approach, outcomes, and optional supporting assets. Minimum one project or explicit `No projects yet`. Never ask for passwords, private access tokens or credentials. Optional GitHub public repository import may be added after core workflow; manual fallback always available.
4. **Laboratory**: choose none or one/more: algorithm demo, neural network diagram, model metrics, simulation, architecture map, data visualization, working experiment, custom. Per project, capture intended behavior, inputs/outputs and evidence. Distinguish real browser execution, illustrative simulation and static visualization. No automatic promises of live model inference or private code execution.
5. **Features**: working notes, timeline, resume link, blog, GitHub integration, contact form, custom domain, editable content/dashboard, accessibility needs. Optional budget band (under ₹2k / ₹2–5k / ₹5–10k / ₹10k+ / unsure), target launch date (optional), and preferred communication.
6. **Review**: editable summary, uploaded file list, acknowledgement that this is a request not a confirmed order or quote, privacy consent with policy link. Submit once; confirmation shows actual request ID if persisted. Offer copy/download sanitized brief. No automatic public publication.

### Business website flow
1. Contact person, business name, email, optional phone, industry, location if relevant, existing website.
2. Business goals: enquiries, bookings, catalogue, online sales, credibility, other. Target customers and preferred contact channels.
3. Required pages: home, about, services, contact, gallery, products, FAQ, blog, custom. Feature flags for forms, WhatsApp, map, booking, payments, multilingual, CMS/admin, SEO, lead integration. Mark complex features as requiring separate quotation.
4. Aesthetic previews, brand colors, references, existing brand assets and content readiness.
5. Budget range (under ₹10k / ₹10–20k / ₹20–35k / ₹35k+ / unsure), deadline, maintenance preference, additional requirements.
6. Review and submit with consent.

Other project path: contact, description, links, desired outcome, budget, timeline, review. Avoid collecting unnecessary personal information.

## 6. Functional Labs MVP

Build a browser-native A* demo inspired by the founder portfolio. 16×10 grid, start, goal, walls, erase; run search, reset, deterministic new layout. Use 8-connected neighbors with orthogonal cost 1, diagonal sqrt(2), octile heuristic and no diagonal corner cutting. Display path cost, expanded nodes, waypoint count, and no-path status. Use pure TypeScript planner independent of UI, deterministic priority tie breaking, no network calls. Accessible cell controls (roving tabindex/arrow navigation or equivalent alternative), keyboard controls, high-contrast legend and textual summary. Use SVG or semantic CSS grid; do not depend on WebGL. Explicit copy: `Browser simulation. Not a physical robot controller.`

Tests: start=goal, blocked/no path, simple orthogonal, diagonal, corner blocking, wall avoidance, deterministic results, invalid endpoints. Compare cost against Dijkstra on fixtures. Do not claim it runs ATLAS Python code. Add a case study explaining algorithm vs controller distinction. Future labs may include neural-net visualizers, CAD previews or API demos only when project evidence and implementation are available.

## 7. Architecture and deployment decision

GitHub Pages only serves static files; it cannot host a private database, server-side secrets or a Node backend. To meet the requested GitHub deployment while supporting real intake, use:
- React + TypeScript + Vite, npm lockfile, strict TS.
- React Router with hash routes for GitHub Pages reliability (URLs like `/#/start`). Use clean routes only if deploying to a host configured with SPA rewrites. The public route names above are logical paths.
- Motion for React, CSS Modules or plain CSS with tokens (choose one consistent strategy); no large generic UI library.
- Zod for runtime validation; Vitest and Testing Library; Playwright for end-to-end tests.
- Supabase Postgres, Auth, Storage and Edge Functions for optional production backend. Browser receives only public URL and publishable/anon key, never service-role credentials. Use current compatible package versions, consult official docs before implementation, record pinned versions in lockfile.

If backend credentials are unavailable, ship explicit demo mode with local draft and downloadable brief; label it `Preview mode — requests are not sent` and disable real submit. Never show success for unsaved data. Do not store personal submissions in public GitHub issues, repository JSON, public spreadsheets or client-side logs.

### Suggested structure

```text
src/
  app/                 router, providers, layouts
  pages/               Home, Work, CaseStudy, Labs, Studio, Start, Privacy, Admin
  components/          Nav, Footer, Buttons, SectionHeading, Orbit, MotionReveal
  features/
    intake/            steps, schema, reducer, preview, submit adapter
    labs/astar/        planner, grid, metrics, tests
    admin/             auth gate, enquiry list, detail, status controls
  content/             approved project metadata, site copy
  styles/              tokens, reset, typography, layout, motion
  lib/                 supabase, env, validation helpers
public/                approved local assets, favicon, robots.txt
supabase/
  migrations/          schema and RLS
  functions/           submit-request, optional notification handler
.github/workflows/     ci.yml, deploy.yml
docs/                  BUILD_LOG.md, SECURITY.md, HANDOVER.md
.env.example
README.md
```

## 8. Backend and Studio OS

Schema migration proposal (UUID keys, timestamps in UTC):
- `requests`: id, kind enum, contact_name, contact_email, contact_phone nullable, brief JSONB with schema_version, status enum, assigned_to nullable, consent_version, consent_at, created_at, updated_at.
- `request_files`: id, request_id FK, private storage path, sanitized original filename, size, MIME, created_at.
- `staff`: user_id referencing auth.users, role (`admin`, `developer`, `sales`), display_name; only privileged provisioning.
- `request_events`: id, request_id, actor_id nullable, event_type, safe metadata, created_at.

Status flow: new → reviewing → quoted → accepted → design → development → review → delivered; also declined/cancelled. Allow authorized correction, log status changes. Keep billing manual for V1; no payment collection unless explicitly scoped.

Public intake submits to Edge Function. Validate full payload server-side with matching versioned schema, trim/sanitize input, enforce length/count limits, validate http(s) links, implement spam protection (honeypot + rate limiting; add challenge if needed), request idempotency key, reject oversized bodies, return safe errors. CORS allow configured origins; never treat CORS as authentication. Server-generated ID and timestamp. Anonymous users cannot list, read, update or delete requests. If uploads enabled, use narrowly scoped short-lived signed upload URLs, size/MIME/extension checks, private bucket, quarantine/untrusted-file handling, cleanup abandoned uploads. Initially allow PDF and common image formats, max 5MB each / 5 files, subject to provider constraints. Never execute uploaded files or fetch arbitrary client URLs server-side. If secure uploads cannot be configured, disable UI and explain approved alternative.

Admin route `/admin`: no public signup. Invite three founders manually via Auth; enforce roles on server/RLS, not just React guards. Suggested permissions: sales sees enquiries/contact and manages quote status; developers see assigned project details; admin manages assignment and access. Confirm internal policy before launch. Admin list: searchable by request ID/name, filter status/kind, detail view, notes, assigned member, status history, export sanitized brief. Mobile readable. Notifications optional via server-side provider; do not send sensitive entire brief by email. Admin can retry failed notification without creating a second request. Privacy controls: deletion/export process, retention policy agreed before production, public consent copy, signed read URLs, no unnecessary tracking. No private data in console, analytics, GitHub or screenshots.

## 9. Configuration

`.env.example` (placeholders only):

```dotenv
VITE_APP_MODE=demo
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SITE_URL=
VITE_CONTACT_EMAIL=
VITE_GITHUB_URL=
VITE_INSTAGRAM_URL=https://www.instagram.com/theorvixa/
```

Server-only environment configured in backend provider: service role key (only where strictly needed), allowed origins, optional email API key, rate-limit configuration. `VITE_` variables are bundled into public code. Validate production env on build/start and fail clearly for live mode without backend config. Keep `.env.local`, private uploads and local build output gitignored. Add no default administrator password. Public URLs/contact links render only when configured and approved.

## 10. GitHub CI and Pages deployment

Use a new private or public repository chosen by founders, e.g. `orvixa-web` (suggested name, not an existing repo). Set Vite `base` for actual repository path, using a build env such as `VITE_BASE_PATH` or Pages context; root `/` for custom domain. Use `import.meta.env.BASE_URL` for public asset URLs. HashRouter prevents refresh 404s on project Pages. Verify deployed base path, asset loads and deep links. Configure Pages source to GitHub Actions in repo Settings → Pages. Production data stays in Supabase, not GitHub.

Example workflow — adjust supported action/runtime versions against official documentation if needed; do not claim deployed until verified:

```yaml
name: Deploy ORVIXA
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - uses: actions/configure-pages@v5
        id: pages
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test:run
      - run: npm run build
        env:
          VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}/
          VITE_APP_MODE: ${{ vars.VITE_APP_MODE || 'demo' }}
          VITE_SUPABASE_URL: ${{ vars.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ vars.VITE_SUPABASE_ANON_KEY }}
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

Normalize base path in Vite config to avoid duplicate slashes and support custom domain. Add separate PR CI without deployment permissions. Commands for operator after reviewing local changes:

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run preview
# Only after approving repo visibility, staged files and destination:
git status
git add .
git diff --cached --stat
git commit -m "feat: build ORVIXA studio and project intake"
# If a new remote is needed, create it deliberately with gh or GitHub UI.
# Push reviewed branch; open PR and merge to main after CI.
```

Commercial hosting caveat: GitHub Pages has usage restrictions for commercial transactions/business hosting. Check current GitHub Pages terms before public commercial launch. Use Pages for a development/demo preview if appropriate; for actual lead intake and commercial site, deploy the same repository to a commercial-use-compatible static host with approved plan and configure backend allowed origins. Do not imply Pages is guaranteed suitable for ORVIXA's business operations. Keep deployment portable.

## 11. Quality and acceptance criteria

- Desktop widths 1280, 1440, 1920; tablet 768; mobile 360, 390, 430. No clipping, horizontal overflow, inaccessible menu, overlapping hero letters or broken grids.
- Check visual snapshots on Chromium and WebKit if available; inspect screenshot artifacts manually. Actual text legible, consistent gutters, clear hierarchy. Verify contrast and focus states, 200% zoom, keyboard-only flow, screen-reader labels and reduced motion.
- All nav, CTAs, case-study links, menu, accordions and wizard controls work. No dead buttons. No placeholder claims.
- Wizard both paths: back/forward, validation, repeatable projects, custom style, review edits, double-click submit, backend failure, real success receipt, demo behavior, file limits, keyboard navigation.
- Admin: signed-out access denied; role/assignment enforcement via backend; private file access tested; anonymous read denied; requests persist and status events recorded; error states visible.
- A* unit tests and accessible interactive demo. No fake metrics.
- CI passes lint, strict TS, unit tests and production build. Playwright smoke tests for home, route navigation, intake and labs; live backend tests use separate test environment, not customer records.
- Aim Lighthouse mobile scores ≥90 for performance and accessibility on public homepage under documented test conditions; report measured values, not guarantees. Lazy-load below-fold media, route split wizard/admin, use local compressed WebP/AVIF with sizes, reserve layout, avoid heavy video/WebGL in hero. Check initial JS bundle and record measured sizes; optimize regressions.
- SEO: accurate title/description, Open Graph image using approved brand assets, canonical URL only after actual domain known. Hash-routed pages have limited independent indexing; choose prerendering or clean-route commercial host if individual service SEO is required. Admin/wizard confirmation not indexed where hosting supports appropriate controls; robots/noindex is not a security boundary.
- Privacy notice must match actual storage, processor, retention and contact practices; do not invent legal compliance certifications. Test deletion workflow before production.

## 12. Implementation phases and checkpoints

| Phase | Deliverable | Exit criteria |
|---|---|---|
| 0 | Repo inspection, scaffold, tokens | dev server and build work; decisions documented |
| 1 | Homepage + nav/footer + motion | responsive visual review, approved copy, no fake assets |
| 2 | Work, Studio, Labs and A* | routes, demo tests, approved case studies or honest empty states |
| 3 | Portfolio/business intake wizard | all steps functional; demo export and validation |
| 4 | Supabase intake + private admin | migrations, RLS, server validation, actual submission test if configured |
| 5 | Polish + accessibility + testing | QA matrix and real results documented |
| 6 | GitHub CI + preview deploy | approved remote, successful workflow, URL verified |
| 7 | Commercial launch handover | hosting terms reviewed, production backend, privacy/contact approved |

At each phase report files changed, checks run, actual results, manual checks outstanding, blockers and suggested next commit. Stop before destructive changes, paid services, remote publication or live data collection unless operator authorizes. Do not let missing backend credentials block Phase 1–3; deliver demo path first.

## 13. Final handover checklist

README with setup and architecture; env template; deployment instructions; backend migration and role setup; test commands; approved content editing guide; privacy/storage/deletion guide; ownership of domain/hosting accounts; actual preview URL only after deployment; known limitations and future work. Founder roles and revenue split are internal business arrangements and must not appear on the public site.

## 14. First execution instruction

Start with repository inspection, then implement Phase 0 and Phase 1. Build the actual responsive homepage with the oversized `BUILT TO / BE SEEN.` composition, restrained violet orbit and editorial sections. Use clean motion and shared tokens. Produce screenshots at desktop/mobile if tooling allows, run checks, and record results in `docs/BUILD_LOG.md`. Then proceed through the remaining phases in order as operator approves. Do not merely return a plan or generate a generic landing page. Preserve this brief as `docs/ORVIXA_MASTER_BUILD.md` in the repository.

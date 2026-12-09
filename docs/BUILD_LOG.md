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

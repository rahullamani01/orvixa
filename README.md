# ORVIXA

[Studio website](https://rahullamani01.github.io/orvixa/) · [Project intake](https://rahullamani01.github.io/orvixa/#/start)

An independent digital studio website built with React, TypeScript, Vite, Motion and plain CSS. Explore the six capabilities, interact with the halftone plates, or download a project brief.

## Development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. Before pushing, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Use `npm run preview` to inspect the production build.

## Publishing

GitHub Actions builds `main` and deploys `dist` to GitHub Pages after checks pass. Hash routes and relative asset URLs support direct links under `/orvixa/`.

Live form delivery requires a Web3Forms access key. Set `VITE_WEB3FORMS_ACCESS_KEY` as a GitHub Actions repository secret and rerun the deployment. Vite embeds this client-side form key in the published build. Without it, visitors can still download their brief and email the studio.

See the [build log](docs/BUILD_LOG.md), [original brief](docs/ORVIXA_MASTER_BUILD.md) and [React Bits notice](public/licenses/react-bits.md).

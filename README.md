# ORVIXA

[Studio website](https://rahullamani01.github.io/orvixa/) · [Project intake](https://rahullamani01.github.io/orvixa/#/start)

An independent digital studio website built with React, TypeScript, Vite, Motion and plain CSS. Explore the six capabilities, interact with the halftone plates, or download a project brief.

## Development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. Before pushing, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Use `npm run preview` to inspect the production build.

### Preview the inbox locally without Supabase

Run `npm run dev:fixture`. It starts a local fake API plus Vite, seeds two sample requests and prints the site URL. Open `/#/admin`, enter any email and any 6-digit code, and click through the list, status and notes. The fixture is for UI review only: it is not Supabase, does not send email, and its data resets when the process stops. The normal `npm run dev` keeps the honest preview-mode fallback.

## Publishing

GitHub Actions builds `main` and deploys `dist` to GitHub Pages after checks pass. Hash routes and relative asset URLs support direct links under `/orvixa/`.

### Connect the private project inbox

1. In a studio-owned Supabase project with the Data API enabled, apply [`supabase/migrations/202612110001_inbox.sql`](supabase/migrations/202612110001_inbox.sql) once in the SQL Editor. The public submission function validates the brief, deduplicates retries and returns only a receipt ID. Direct anonymous table access is disabled. New requests are limited to five per email per hour; this is not a global spam filter.
2. Enable email authentication, disable public signups and create each staff user in **Authentication → Users**. In **Email Templates → Magic Link**, include `{{ .Token }}` as the sign-in code. Set up a production SMTP sender for your team’s addresses. The inbox uses an emailed code, not a link redirect.
3. Grant access using the actual user UUID in the SQL Editor: `insert into public.inbox_staff (user_id) values ('STAFF-USER-UUID');`. All approved staff can read all briefs, change status and append internal notes. Remove their membership row to revoke database access immediately. There is no self-enrolment or shared password.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` for development or as **GitHub Actions repository variables** for Pages, then rebuild. Use the **publishable** key only; never put a secret/service-role key or database password in Vite. Without configuration, the form shows a preview-mode notice, sending is disabled, and downloading a brief still works.
5. Open `/#/admin`, enter an approved staff address and verify the emailed code. Use a staging project and fictional brief to check that the visitor’s receipt matches the inbox request ID and that a note/status change survives refresh.

See the [build log](docs/BUILD_LOG.md), [original brief](docs/ORVIXA_MASTER_BUILD.md) and [React Bits notice](public/licenses/react-bits.md).

# Yonko Level website

The Next.js website for [Yonko Level](https://yonkolevel.com).

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

See `.env.example` for newsletter and analytics configuration. The production build needs `RESEND_API_KEY` and a valid `STRIPE_SECRET_KEY` to render the shop. Use test credentials for local development. Never put secrets in `NEXT_PUBLIC_*` variables: their values are included in browser code.

## Checks

Run `npm run lint`, `npm run typecheck` and `npm run build` before submitting changes.

## Newsletter archive

Sent issue content is kept in `src/lib/newsletter/issues/`. Issue #002 was sent on 31 December 2026; its team-picks section was not included. Keep exact rendered emails, delivery receipts, audience data and credentials outside Git. The broadcast script requires an explicit `--issue-ready` flag to operate on the archived issue; check for an existing broadcast before preparing another.

## Public contributions

Only submit material intended for public release. Keep private documentation, drafts, credentials, tool settings and raw review artifacts outside the repository. Review the entire staged change before publishing, including images and generated files. Report potential exposures privately without copying the affected data into an issue or pull request.

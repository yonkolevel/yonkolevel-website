# Yonko Level website

The Next.js website for [Yonko Level](https://yonkolevel.com).

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

See `.env.example` for newsletter and analytics configuration. The production build needs `RESEND_API_KEY` and a valid `STRIPE_SECRET_KEY` to render the shop. Use test credentials for local development. Never put secrets in `NEXT_PUBLIC_*` variables: their values are included in browser code.

## Checks

Run `npm run lint`, `npm run typecheck` and `npm run build` before submitting changes.

## Public contributions

Only submit material intended for public release. Keep private documentation, drafts, credentials, tool settings and raw review artifacts outside the repository. Review the entire staged change before publishing, including images and generated files. Report potential exposures privately without copying the affected data into an issue or pull request.

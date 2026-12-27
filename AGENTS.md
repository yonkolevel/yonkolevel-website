# Repository Guidelines

## Public repository — mandatory safety rules

- Never introduce, stage, commit, push or publish sensitive data or private content, even temporarily. This includes credentials, customer data, private drafts, local paths, internal tool settings, permission lists, logs, screenshots and generated artifacts. `public/` is served directly; hidden routes and unlisted posts are not private.
- Use placeholders and environment variable names only. Never paste secrets into commands, tool permissions, logs, issues or PRs. Do not access internal tools or change permissions without explicit authorization for that task.
- Keep private materials outside the repository. Stage explicit paths only. Before committing or publishing, check staged filenames, additions, deletions, binary metadata and generated files locally without printing sensitive values. Never force-add ignored files.
- If exposure is suspected, stop publication, notify the owner without quoting the content, and arrange credential revocation or rotation. Deleting a file does not erase Git history. Ask before publishing anything of uncertain status.

## Project Structure & Module Organization

Next.js App Router site using React 19, TypeScript, Tailwind CSS, DaisyUI, and MDX.

- `src/app/` contains routes, layouts, metadata, and API handlers.
- `src/components/` contains reusable React components grouped by feature, such as `shop/`, `home/`, `blog/`, `icons/`, and `shapes/`.
- `src/content/blog/` contains MDX blog posts.
- `src/lib/` contains utilities for analytics, Stripe, MDX, hooks, and shop data.
- `src/emails/` contains React Email templates and preview data (see Email Preview section below).
- `emails/` contains thin preview entry points consumed by the `react-email` CLI dev server.
- `public/` contains static assets, product media, fonts, and scripts.

## Architecture Notes

Blog routes read MDX from `src/content/blog/` through `src/lib/mdx.ts`. Shop data comes from Stripe and is decorated by `src/lib/shop/products.ts`. Analytics use PostHog plus GA helpers in `src/lib/analytics/ga.ts`.

## Required Environment Variables

Use `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` for newsletter routes, Stripe keys for shop, and `NEXT_PUBLIC_POSTHOG_KEY` for analytics.

## Build, Test, and Development Commands

Use Node `22.x`, as declared in `package.json`.

- `npm run dev` starts the local Next.js development server.
- `npm run build` creates a production build and catches type/build issues.
- `npm run start` serves the production build after `npm run build`.
- `npm run lint` runs ESLint over `src` (`eslint . --ext .ts,.tsx`). Next 16 removed `next lint`, so the script calls ESLint directly.
- `npm run typecheck` runs `tsc --noEmit`. Run it alongside lint and build: a type error does not always fail `npm run build`.
- `npm run email:dev` starts the React Email hot-reload preview server at `http://localhost:3100`. Sidebar shows all newsletter variants; edits to `src/emails/NewsletterEmail.tsx` appear instantly.
- `npm run email:build` exports minified HTML for all email templates to `.email-output/`.
- `npm run email:export` exports pretty-printed HTML for all email templates to `.email-output/`.
- `npm run newsletter:test -- --dry-run` validates the current issue with embedded images, without sending.
- `npm run newsletter:test -- --to <approved-address>` sends one explicitly authorised test through the existing `/api/newsletter/send-test` endpoint. Use this command instead of ad hoc Resend scripts. It embeds local newsletter images, supplies a PNG logo fallback and plain text, and prints a retry-safe request key. Check delivery with `npm run newsletter:test -- --status EMAIL_ID`.
- `npm run newsletter:check` runs non-sending newsletter/API checks against the local Next server. Set `PLAYWRIGHT_MODULE` and optionally `CHROME_PATH` for browser dark-mode checks.
- `npm run newsletter:broadcast -- --render` exports the exact broadcast using the official Resend CLI; `--dry-run` also checks sender, audience and public assets. Preflight, `--prepare` and `--send BROADCAST_ID --expect-subscribers N` require explicit `--name` and `--subject`. Send only with explicit authorisation and use `--status BROADCAST_ID` afterwards. Never change the issue name or create a replacement after an uncertain provider response.
- `npm run newsletter:broadcast:check` checks broadcast rendering and action guards without creating drafts or sending emails.

Both `package-lock.json` and `yarn.lock` exist. Avoid churn.

## Email Preview Architecture

- **Current issue**: `src/lib/newsletter/render.ts` supplies the actual draft shown at `/newsletter/preview` and sent by `newsletter:test`. The sent November issue is archived in `src/lib/newsletter/issues/001.ts` and remains the current preview until a new issue is drafted. Do not substitute generic CLI preview data when sending an issue test.
- **Template**: `src/emails/NewsletterEmail.tsx` — the main `NewsletterEmail` component with typed props supporting three S1 variants (feature, changelog, multi-app), optional adjacent news, blog/vlog, education, cultural picks, and light/dark themes.
- **Preview data**: `src/emails/NewsletterEmail.preview.tsx` — named exports (`lightFeatureProps`, `darkFeatureProps`, `lightChangelogProps`, `darkChangelogProps`, `lightMultiAppProps`, `darkMultiAppProps`, `minimalProps`) with fully populated sample props. Edit these to change what the preview server renders.
- **CLI entry points**: `emails/*.tsx` — one file per preview variant. Generic variants spread props from `@/emails/NewsletterEmail.preview`. `NewsletterBroadcast.tsx` instead uses the canonical current issue, a hosted PNG logo and Resend's unsubscribe token, omitting the unavailable preferences link. The `react-email` CLI auto-discovers these files.
- **Dev server**: `yarn email:dev` → React Email 6.x UI at `localhost:3100` with hot reload, dark mode toggle, viewport switcher, source view, and send-test functionality.

When adding a new email template, create it in `src/emails/`, add sample props to its `.preview.tsx` companion, then add a thin wrapper in `emails/` for the CLI to discover.

## Coding Style & Naming Conventions

Use TypeScript for application code. Prefer function components and colocate component-specific CSS modules next to the component, for example `src/components/NavLink/navlink.module.css`.

Follow the existing style: two-space indentation, semicolons, single quotes in TS/TSX, PascalCase components, camelCase functions and variables, and kebab-case route segments. Use the `@/*` alias for imports from `src`.

Styling is primarily Tailwind CSS. Prefer existing color, spacing, breakpoint, and font tokens in `tailwind.config.ts` before adding new ones.

## Testing Guidelines

No dedicated test runner is configured. For now, validate with:

- `npm run lint`
- `npm run build`

For behavior-sensitive changes, add focused tests after introducing a test framework and script. Keep future tests near the feature and use names such as `ProductCard.test.tsx`.

## Commit & Pull Request Guidelines

Recent history uses Conventional Commit-style prefixes, especially `feat:` and `fix:`. Keep commit subjects short and imperative, for example `feat: add newsletter email system` or `fix: harden newsletter API routes for production`.

Pull requests should include a summary, validation steps, linked issues when applicable, and screenshots for visible UI changes. Call out analytics, Stripe, Resend, or environment changes.

## Security & Configuration Tips

Do not commit secrets or local environment files. Document any new required environment variables in the relevant README or implementation notes.

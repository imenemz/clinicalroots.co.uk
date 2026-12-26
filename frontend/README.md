# ClinicalRoots — original design, React + TypeScript

This branch is the original ClinicalRoots interface transferred into React, not a redesign. It retains the existing light and dark colours, typography, medical illustrations, spacing, page layouts, icon set and navigation. The site uses the existing Flask API on PythonAnywhere; no production database, credentials, or backend source are committed.

## Development

```bash
npm ci
npm run dev
npm run build
```

The Vite development server proxies API requests to a separately started **isolated test backend** on localhost:5055. The production build uses the configured ClinicalRoots HTTPS API and outputs static site files to `dist/`.

## Structure

- `src/main.tsx` — React entry point and component layout.
- `src/original/Navigation.tsx`, `ContentPages.tsx`, `AdminPages.tsx`, `Dialogs.tsx`, `Footer.tsx` — React JSX versions of the existing interface.
- `src/original/AuthModals.tsx` — typed React login, signup and MFA challenge; no phone number collected.
- `src/original/QuestionFlow.tsx` — typed React question configuration, session history, answer/flag persistence, practice and results; access rules remain server-enforced.
- `src/original/original.css` — the original CSS, with invalid declaration removed and asset paths adapted for Vite. Existing icons are self-hosted from the exact Font Awesome version.
- `src/original/bridge.ts` and `public/legacy-controller.js` — compatibility layer for the existing rich note editor, search, categories, admin question editor, and MFA enrollment. These workflows retain the original behavior and visual appearance.
- `src/lib/` — typed API client, domain types, reusable data request hook.
- `public/images/` — the original images.
- `tests/end-to-end.mjs` — visual comparison and isolated browser integration checks. Run `npm run test:e2e` with the isolated API on port 5055 and Vite on port 5173. The test uses the root original HTML as a baseline, generates temporary screenshot comparison fixtures, and cleans them up. On a standalone checkout, set CLINICALROOTS_BASELINE to the original index.html.

## Release status

The matching Flask question retrieval, state persistence, account history and result routes are deployed. Account sign-up remains disabled in production builds until the approved legal document URLs are configured via `VITE_TERMS_URL` and `VITE_PRIVACY_URL`. Existing Premium and feature availability rules remain unchanged.

Before enabling public signup, review and approve Terms of Service and Privacy Notice; record the approved Terms version and acceptance timestamp and confirm the operator/contact and data-retention arrangements. Test the production site with an authorized account before switching deployment. Do not merge this branch or alter GitHub Pages until the owner authorizes the release. Retain the current production rollback history.

The desktop and mobile guest homepage comparisons matched pixel-for-pixel at 1366px and 390px. Dark mode used the same design (the screenshot after clicking the theme button showed only the intentional hover state). Isolated browser tests also exercised registration, sign-in, saving and resuming answers/flags, results, original admin publishing and mobile layout. No production data was created or deleted during tests.

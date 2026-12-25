# ClinicalRoots frontend

React 19 · TypeScript · Vite. Existing Flask API and SQLite data remain on PythonAnywhere; no database, credentials, or backend source are committed here.

## Development
`npm ci`, then `npm run dev`. Use a local test API on port 5055. The Vite proxy makes local UI tests same-origin. For a production build, `npm run build` creates static files in `dist/`. The frontend communicates with the existing HTTPS API. Production access permissions are enforced by Flask.

## Structure
- `src/features/`: authentication, library, question-bank sessions/results, admin question editor
- `src/components/`: shared UI
- `src/lib/`: typed API, domain types and safe rich-text rendering
- `public/legacy/`: existing guide, AI page, note management, feature configuration and admin MFA until migrated and tested
- `public/images/`: existing ClinicalRoots artwork
- `tests/end-to-end.mjs`: isolated-browser integration test, using a local fixture backend

## Release checklist
1. Confirm the matching server routes for question retrieval, state persistence, account history and results are deployed.
2. Provide approved Terms and Privacy Policy URLs as VITE_TERMS_URL and VITE_PRIVACY_URL before public signup.
3. Confirm student Premium eligibility/launch feature rules; existing rules were preserved.
4. Test signup, logout/login, resume and admin authoring using separate fixture accounts; test production with an authorized account before switching.
5. Build and deploy static dist files to GitHub Pages with the existing CNAME. Do not merge this development branch into main or change Pages hosting until explicitly authorized. Keep legacy functionality available and retain main's rollback history.

No medical content, accounts, question-bank records, passwords or deployment settings were deleted.

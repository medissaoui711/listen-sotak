# Engineering Status

Last reviewed: 2026-12-15
Branch: `main`

## Current implementation

| Area | Current state | Evidence / notes |
|---|---|---|
| Frontend | Implemented prototype | React 18, TypeScript, Vite 8, Tailwind CSS 3 |
| Language and layout | Implemented | Arabic-first interface with RTL layout |
| Practice topics | Implemented | 30 selectable prompts in `src/App.tsx` |
| Speaking frameworks | Present | PREP, STAR, PPF and MECE content in the interface |
| Recording | Browser-local | Uses MediaRecorder and local playback/download; no recording upload flow is implemented |
| Self-assessment | Present | Checklist-based self-review; not automated speech or fluency scoring |
| Support contact | Email handoff | Opens the user's email application for `support@sotak.app`; the site does not send or store the message itself |
| Accounts and profiles | Not implemented | No authentication or user database in this repository |
| Progress synchronization | Not implemented | No server-side learner progress storage |
| Payments and subscriptions | Not implemented | Displayed plans are informational; no checkout or entitlement system |
| Social links | Pending real destinations | Placeholder anchors have been made non-interactive |
| Backend/API | Not implemented | No API service or database implementation is present in the repository |
| Automated tests | Not implemented | CI currently validates TypeScript and the production build; no unit, integration or E2E suite is configured |
| Deployment | Not enabled | GitHub Pages is not enabled for this repository; CI is build-only and does not deploy |

## Technology and build

- React 18
- TypeScript 5
- Vite 8
- `@vitejs/plugin-react` 6
- Tailwind CSS 3
- Lucide React
- Node.js 20.19+ in CI

Commands:

```bash
npm ci
npm run dev
npm run build
npm run preview
npm audit
```

## CI validation

Workflow: `.github/workflows/deploy.yml`

On pushes to `main` and manual workflow dispatch, CI:

1. Installs the exact dependency tree using `npm ci`.
2. Generates an npm audit JSON report.
3. Runs TypeScript validation and a production Vite build.
4. Uploads `dist/`, `package-lock.json`, and the audit report as a short-lived artifact.
5. Fails the workflow if npm reports moderate, high, or critical dependency vulnerabilities.

The latest verified build before this document update completed successfully with zero npm audit findings. The final CI run for this commit must be checked independently.

## Security and privacy notes

- Do not add API keys, payment secrets, credentials, or personal customer data to the repository.
- Browser recordings must remain local unless a future upload feature is explicitly designed with consent, retention rules, transport security, and deletion controls.
- The support mailto flow requires the user to send the prepared email manually.
- Legal copy must be reviewed again whenever authentication, analytics, cloud storage, payment processing, or other external data flows are introduced.
- Keep dependency lockfile changes committed and use `npm ci` in CI.

## Decisions required before server-side features

These are genuine architecture/product decisions, not implemented assumptions:

1. **Hosting:** enable GitHub Pages, or select another hosting provider that supports the intended backend.
2. **Backend and database:** choose the service and data ownership model before implementing accounts, progress synchronization, or support ticket storage.
3. **Payments:** select the provider, supported countries/currencies, webhook trust model, refunds, and subscription lifecycle before enabling paid plans.
4. **Social channels:** supply verified destination URLs before making social icons clickable.
5. **Support address:** confirm that `support@sotak.app` is an active mailbox before public launch.

## Next engineering work

1. Extract the topic catalogue and practice rules from the page component into typed modules.
2. Add unit and browser-level tests for topic selection, recording lifecycle, timer cleanup, and mailto form validation.
3. Add accessible keyboard/focus behavior and verify the interface at mobile widths.
4. Decide whether progress should remain browser-local or become account-backed.
5. Design and implement backend/API, authentication, and payment only after the decisions above are approved.
6. Enable deployment only after hosting settings, environment configuration, smoke tests, and rollback procedures are ready.

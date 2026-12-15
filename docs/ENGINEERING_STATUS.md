# Engineering Status

Last reviewed: 2026-12-15
Branch: `main`

## Current implementation

| Area | Current state | Evidence / notes |
|---|---|---|
| Frontend | Implemented prototype | React 18, TypeScript, Vite 8, Tailwind CSS 3 |
| Language and layout | Implemented | Arabic-first interface with RTL layout; skip-to-main keyboard link and visible focus indicators added |
| Practice topics | Implemented | 30 selectable prompts in `src/data/practice.ts` |
| Speaking frameworks | Present | PREP, STAR, PPF and MECE content in the interface |
| Recording | Browser-local with lifecycle guards | Invalidates stale asynchronous microphone permission requests; stops acquired tracks on clear/unmount; revokes the current audio object URL; ignores stale recorder callbacks and empty chunks |
| Self-assessment | Present | Checklist-based self-review; not automated speech or fluency scoring |
| Support contact | Email handoff | Opens the user's email application for `support@sotak.app`; the site does not send or store the message itself |
| Accounts and profiles | Not implemented | No authentication or user database in this repository |
| Progress synchronization | Not implemented | No server-side learner progress storage |
| Payments and subscriptions | Not implemented | Displayed plans are informational; no checkout or entitlement system |
| Social links | Pending real destinations | Placeholder anchors have been made non-interactive |
| Backend/API | Not implemented | No API service or database implementation is present in the repository |
| Automated tests | 15 unit tests; 7 Chromium E2E checks added | Node built-in test runner covers practice catalogue, support validation and recording lifecycle helpers. Playwright coverage is now part of CI; latest browser-run result must be checked before claiming it passes |
| Deployment | Cloudflare target configured | CI conditionally deploys `dist/` to Cloudflare Workers Static Assets when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` GitHub secrets exist; production deployment has not yet been verified |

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
npm test
npm audit
```

## CI validation

Workflow: `.github/workflows/deploy.yml`

On pushes to `main` and manual workflow dispatch, CI:

1. Installs the exact dependency tree using `npm ci`.
2. Generates an npm audit JSON report.
3. Runs Node-based unit tests.
4. Runs TypeScript validation and a production Vite build.
5. Uploads `dist/`, `package-lock.json`, and the audit report as a short-lived artifact.
6. Fails the workflow if npm reports moderate, high, or critical dependency vulnerabilities.
7. On `main`, deploys `dist/` to Cloudflare Workers when both required GitHub secrets are configured; otherwise it skips deployment.

Verified GitHub Actions run `49631573988` for commit `05cff3ed58a3856a9865bcfd1f607fb947fa2e35` completed successfully: 15/15 unit tests passed, TypeScript passed, Vite production build passed, artifact upload passed, and the moderate/high/critical dependency gate passed. The Cloudflare deploy step ran but skipped because `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are not configured in repository Actions secrets; therefore no live deployment is claimed.

## Security and privacy notes

- Do not add API keys, payment secrets, credentials, or personal customer data to the repository.
- Browser recordings must remain local unless a future upload feature is explicitly designed with consent, retention rules, transport security, and deletion controls.
- The support mailto flow requires the user to send the prepared email manually.
- Legal copy must be reviewed again whenever authentication, analytics, cloud storage, payment processing, or other external data flows are introduced.
- Keep dependency lockfile changes committed and use `npm ci` in CI.

## Decisions required before server-side features

These are genuine architecture/product decisions, not implemented assumptions:

1. **Hosting:** Cloudflare Workers Static Assets is the selected hosting target. The current pipeline publishes the frontend only after both Cloudflare secrets are configured. Current deployment status: skipped pending secrets.
2. **Backend and database:** choose the service and data ownership model before implementing accounts, progress synchronization, or support ticket storage.
3. **Payments:** select the provider, supported countries/currencies, webhook trust model, refunds, and subscription lifecycle before enabling paid plans.
4. **Social channels:** supply verified destination URLs before making social icons clickable.
5. **Support address:** confirm that `support@sotak.app` is an active mailbox before public launch.

## Browser end-to-end implementation\n\n- Added `playwright.config.ts` and seven Chromium checks in `e2e/sotak.spec.ts`.\n- Added `docs/BROWSER_E2E_TESTS.md` with local/CI execution instructions and explicit coverage boundaries.\n- The microphone-permission test uses a mocked denial; no physical microphone or recording hardware test is claimed.\n- The first browser CI attempt failed before test execution because Playwright 1.56.1 does not support the `ubuntu-26.04` image behind `ubuntu-latest`; the job was pinned to `ubuntu-24.04`, and an incorrect FAQ assertion was corrected. The first supported-runner execution completed with 5/7 checks; two test assumptions were corrected (FAQ initially opens item 0, and dialog button matching must be exact). The corrected rerun passed all 7/7/7 Chromium checks in GitHub Actions run `49638237300` ([run details](https://github.com/medissaoui711/listen-sotak/actions/runs/49638237300)).\n\n## Accessibility implementation

- Added a keyboard-visible skip link to the main content.
- Added consistent `:focus-visible` outlines for interactive controls.
- Information/support dialog now has an accessible labelled dialog name, initial focus, Tab/Shift+Tab focus containment, Escape close, background scroll lock, and focus restoration.
- FAQ triggers now reference their answer regions using `aria-controls` and `aria-labelledby`.
- These changes passed TypeScript and production-build CI; no screen-reader or assistive-technology audit is claimed.

## Next engineering work

1. Execute the real-browser recording smoke checks in `docs/RECORDING_LIFECYCLE_TESTS.md` on supported HTTPS browsers; record browser/OS results before marking this area complete.
2. Run keyboard-only and screen-reader checks for the dialog, timer, recording controls, FAQ and support form; verify the interface at mobile widths.
3. Decide whether progress should remain browser-local or become account-backed.
4. Design and implement backend/API, authentication, and payment only after the decisions above are approved.
5. Configure the GitHub Actions secrets and validate a Cloudflare preview/production deployment before treating the site as live.

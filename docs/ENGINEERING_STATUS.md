# Engineering Status

Last reviewed: 2026-12-16
Branch: `main`
Latest application validation commit at baseline: `cbd758457c40dedaab4cc5f8449b0dcc05a62345`

## Current implementation

| Area | Current state | Evidence / notes |
|---|---|---|
| Frontend | Implemented prototype | React 18, TypeScript, Vite 8, Tailwind CSS 3 |
| Language and layout | Implemented | Arabic-first RTL; skip link and visible focus indicators |
| Practice topics | Implemented | 30 selectable prompts in `src/data/practice.ts` |
| Speaking frameworks | Present | PREP, STAR, PPF and MECE |
| Recording | Browser-local with lifecycle guards | Session invalidation, track cleanup, object URL revocation |
| Self-assessment | Present | Checklist only; no automated scoring |
| Support contact | Email handoff | mailto to support@sotak.app; no server-side send/storage |
| Accounts/profiles | Not implemented | No authentication or user database |
| Progress synchronization | Not implemented | No server-side learner progress |
| Payments/subscriptions | Not implemented | Pricing is informational |
| Social links | Pending real destinations | Placeholder anchors are non-interactive |
| Backend/API | Not implemented | No API service or database |
| Unit tests | Passing in latest CI | Node built-in test runner |
| Browser E2E | Passing in latest CI | Playwright Chromium; mocked mic denial, not physical hardware |
| Deployment | Not verified | Current workflow does not execute a Cloudflare deployment |

## Technology

- React 18
- TypeScript 5
- Vite 8
- Tailwind CSS 3.4
- Lucide React
- Node.js 20 in CI

## Latest verified CI

GitHub Actions run [49673022729](https://github.com/medissaoui711/listen-sotak/actions/runs/49673022729), commit `cbd758457c40dedaab4cc5f8449b0dcc05a62345`, completed successfully:
- dependency installation: passed
- npm audit security gate: passed
- unit tests: passed
- TypeScript validation and Vite production build: passed
- artifact upload: passed
- Chromium E2E: passed

The workflow step named previously "Cloudflare Pages deployment" only printed informational echo statements. A successful step status therefore did **not** mean deployment. The step is being relabelled to make this explicit.

## Outstanding verification

1. Execute real microphone smoke checks on supported HTTPS browsers; see `docs/RECORDING_LIFECYCLE_TESTS.md`.
2. Run keyboard-only and screen-reader checks for dialog, timer, recording controls, FAQ and support form.
3. Review FAQ statements that imply cancellation or saved progress; those capabilities are not currently implemented.
4. Decide whether progress remains browser-local or becomes account-backed.
5. Decide the hosting target (Cloudflare Pages or Workers Static Assets) and configure a real deployment pipeline only after approval.
6. Confirm `support@sotak.app` is an active mailbox.
7. Resolve open PRs #1 and #2 through review; they are not merged into `main` at this review.

## Security and privacy

- Do not add API keys, payment secrets, credentials, or personal customer data to the repository.
- Browser recordings remain local unless a future upload feature is explicitly designed with consent, retention and deletion controls.
- The support mailto flow requires the user to send the prepared email manually.
- Revisit legal copy whenever authentication, analytics, cloud storage, payment processing, or other external data flows are introduced.
- Keep lockfile changes committed and use `npm ci` in CI.

## Related engineering package

See [docs/README.md](README.md) for the phase 00–13 documentation index.

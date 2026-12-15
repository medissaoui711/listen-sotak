# Browser End-to-End Validation

## Purpose

This suite adds real Chromium execution for critical user journeys that cannot be validated by the Node-only unit tests. It complements, and does not replace, manual browser, device, screen-reader, or microphone testing.

## Coverage

The suite in `e2e/sotak.spec.ts` currently verifies:

1. Arabic document language and RTL direction.
2. Keyboard visibility of the skip-to-content link.
3. FAQ `aria-controls` linkage and answer visibility state.
4. Information-dialog naming, initial focus, focus containment, Escape handling, and focus restoration.
5. The user-facing error state when microphone permission is denied (the permission API is mocked).
6. Labels and visibility for the fill-in practice fields.
7. Absence of horizontal document overflow at viewport widths of 320, 375, 768, and 1024 CSS pixels.

## Local execution

Requirements: Node.js 20 and npm.

```bash
npm ci
npm install --no-save --package-lock=false @playwright/test@1.56.1
npx playwright install chromium
npm run build
npx playwright test
```

The Playwright runner is pinned in the CI install command so the project lockfile remains unchanged by this test-only addition. The Vite preview server is started and stopped by `playwright.config.ts`.

## CI execution

The `Chromium browser checks` job in `.github/workflows/deploy.yml` runs after the normal build/unit-test job on `ubuntu-24.04` (Playwright 1.56.1 does not support the Ubuntu 26.04 runner image used by `ubuntu-latest` at the time this was configured). It installs Chromium, builds the production bundle, and runs all Playwright tests against the Vite production preview.

## Boundaries and outstanding manual checks

- The microphone-denial test replaces `getUserMedia` with a deterministic rejection. It does not request physical microphone access.
- The suite does not prove recording quality, device compatibility, actual permission prompts, audio playback, or resource release on real hardware.
- Automated Chromium checks do not replace screen-reader testing with NVDA, VoiceOver, or TalkBack.
- The viewport assertions check document-level horizontal overflow only; they are not a complete visual design review.
- Record browser/OS/device details for manual checks in `docs/RECORDING_LIFECYCLE_TESTS.md` before marking hardware validation complete.

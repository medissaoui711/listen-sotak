# Cloudflare Deployment Notes

Status: **Not approved / Not executed** (reviewed 2026-12-16).

## Important status correction

This document is retained as deployment research, not as an approved or completed deployment configuration.

The repository currently contains a React/Vite SPA and a GitHub Actions workflow that builds and tests it. The workflow's former step named "Cloudflare Pages deployment" only emitted echo statements. It did not call Cloudflare, create a Worker, deploy assets, or verify a live URL.

The repository does not currently establish whether the intended target is:
- Cloudflare Pages, or
- Cloudflare Workers Static Assets.

These are distinct deployment models. Do not combine their configuration or claim either is active without an explicit decision.

## Build facts

- Build command: `npm run build`
- Output directory: `dist/`
- Vite base path: `/`
- No application API or database is deployed by the current build.

## Decision required

Before changing CI or deploying:
1. Select Pages or Workers Static Assets.
2. Confirm Cloudflare account and project/Worker identity.
3. Confirm domain/custom-domain requirements.
4. Define minimum token permissions.
5. Add credentials through GitHub Actions Secrets only.
6. Approve production deployment explicitly.

## Verification required

A deployment is complete only when the provider reports success and the actual deployed URL passes:
- root route HTTP 200;
- JS/CSS assets HTTP 200;
- refresh behavior;
- missing asset returns genuine 404;
- no uncaught runtime errors;
- HTTPS microphone permission and recording smoke checks.

## Rollback

Document the provider-specific version rollback process after selecting the target. No rollback procedure has been executed or verified.

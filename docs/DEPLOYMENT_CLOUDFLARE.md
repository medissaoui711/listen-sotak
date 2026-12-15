# Cloudflare Deployment Runbook

Status: Prepared; first deployment is not yet verified.
Target: Cloudflare Workers Static Assets.
Worker name: `sotak` (from `package.json`).

## Architecture decision

The current application is a client-rendered React/Vite SPA with no server-side API. Deploy the generated `dist/` directory as static assets on Cloudflare Workers. Do not use GitHub Pages or Cloudflare Pages for this project.

Cloudflare's current CLI supports deploying an assets-only directory directly with `cf deploy <directory>`; when no Cloudflare project config exists, the Worker name is derived from the package name. This avoids introducing a Worker entrypoint or backend before one is needed.

References:
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare CLI: deploy an existing project](https://developers.cloudflare.com/cf/projects/)
- [Cloudflare React + Vite guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/)

## Build configuration

- Vite base path is `/`, suitable for the Worker root/custom domain.
- Build output: `dist/`.
- Package name: `sotak`; expected Worker name: `sotak`.
- Deployment command: `npx --yes cf@1.1.0 deploy dist`.
- No Wrangler config or Wrangler dependency is introduced.
- No API, database, user accounts, or persistent learner progress are deployed by this step.

## GitHub Actions configuration

Workflow: `.github/workflows/deploy.yml`.

The pipeline:
1. Installs the lockfile exactly with `npm ci`.
2. Runs `npm test`.
3. Runs the dependency audit and production build.
4. Uploads the build artifact.
5. Blocks deployment if npm reports moderate, high, or critical vulnerabilities.
6. On pushes to `main`, deploys only when both secrets below are present.

Required GitHub repository Actions secrets:

| Secret | Purpose |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Scoped token used by the Cloudflare CLI |
| `CLOUDFLARE_ACCOUNT_ID` | Explicit account target for deterministic deployment |

Do not put either value in repository files, workflow literals, or logs.

For the token, grant only the Workers deployment permissions required by the CLI. Cloudflare's documented Workers deployment role is Workers Editor; API-token setup may additionally require Account Settings Read and the user identity read scopes used by the CLI. Do not grant DNS, Zone, billing, or unrelated product permissions unless a separate domain operation requires them.

## Manual local deployment

After authenticating the Cloudflare CLI in a trusted local environment and confirming the account:

```bash
npm ci
npm test
npm run build
npx --yes cf@1.1.0 deploy dist
```

The deployment is not considered complete until the CLI reports success and the deployed Worker URL returns the app.

## Verification checklist

After the first deployment:

- [ ] Worker `sotak` exists in the intended Cloudflare account.
- [ ] Worker deployment is successful and a `workers.dev` URL or custom domain is attached.
- [ ] Root path returns the Arabic RTL application.
- [ ] Vite JS and CSS assets return HTTP 200.
- [ ] Refreshing the root path does not produce a 404.
- [ ] A missing asset returns a genuine 404, not the SPA HTML document.
- [ ] Browser console has no uncaught runtime errors.
- [ ] Microphone permission and MediaRecorder behavior are checked on HTTPS.
- [ ] Cloudflare Logs/observability are reviewed after initial traffic.

## Rollback

Use Cloudflare Worker version/deployment history to roll back to the last known-good version. Do not delete Worker resources as part of routine rollback.

## Current blockers / pending operator actions

- The GitHub Actions secret values are not readable through the available GitHub integration; configure them in repository Settings → Secrets and variables → Actions.
- A Cloudflare account connection is available for read-only inspection. The account currently has no Worker named `sotak`; the existing Worker list contains a separate project only.
- No production deployment has been run from this repository yet.
- Custom domain attachment is intentionally not automated because the required domain/zone has not been specified.

# Deploy

The site is static. Cloudflare Workers Builds builds it and serves it. No Cloudflare secret goes in GitHub or in Git.

## What deploys and when

- Only a push to `main` deploys. `main` gets only reviewed merges (see AGENTS.md).
- Other branches do not deploy. Preview builds are off.
- `wrangler.jsonc` points `assets.directory` at `./dist`. There is no Worker script.

## One-time setup (owner does this in the Cloudflare dashboard)

1. Owner: Workers & Pages > Create > Import a repository > install the GitHub app on `alinademi/quantum-algos`. Name the Worker exactly `quantum-computing-central`. It must equal `name` in `wrangler.jsonc`, or Workers Builds fails or opens a name-fix PR.
2. Owner: production branch `main`.
3. Owner: build command `npm ci && npm run build`.
4. Owner: deploy command `npx wrangler@4.173.1 deploy` (pinned version).
5. Owner: turn preview builds for non-production branches OFF.
6. Owner: add custom domain `quantumcomputingcentral.com`.
7. Owner: leave the AI-crawler setting alone. It is handled in #558.

## Node version

The Cloudflare build image default is Node 24.18.0, the same as local. No setting needed.

## Which commit is live

Owner: open the latest build in the dashboard. The build log shows the commit SHA. Compare it with `git log main`.

## Roll back

Owner: dashboard > the Worker > Deployments > pick a previous version > roll back. Then fix `main` with a reviewed merge.

## Secrets

None in Git, logs or URLs. Cloudflare holds its own access through the GitHub app.

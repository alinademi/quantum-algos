# Deploy

The site is static. Cloudflare Workers Builds builds it and serves it. No Cloudflare secret goes in GitHub or in Git.

## What deploys and when

- Only a push to `deploy` deploys. Merges to `main` do not deploy.
- Other branches do not deploy. Preview builds are off.
- `wrangler.jsonc` points `assets.directory` at `./dist`. There is no Worker script.
- A failed build creates no new version; the previous version stays live (checked 2026-12-12, #348).

## One-time setup (owner does this in the Cloudflare dashboard)

Done 2026-12-12.

1. Owner: Workers & Pages > Create > Import a repository > install the GitHub app on `alinademi/quantum-computing-central`. Name the Worker exactly `quantum-computing-central`. It must equal `name` in `wrangler.jsonc`, or Workers Builds fails or opens a name-fix PR.
2. Owner: production branch `deploy`.
3. Owner: build command `npm ci && npm run build`.
4. Owner: deploy command `npx wrangler@4.173.1 deploy` (pinned version).
5. Owner: turn preview builds for non-production branches OFF.
6. Owner: add custom domain `quantumcomputingcentral.com`.
   `www.quantumcomputingcentral.com` is also a Worker custom domain. A zone Redirect Rule sends `https://www.*` to `https://${1}` (the root domain) with a 301 and the query string kept.
   Always Use HTTPS is on: http:// gets a 301 to https://.
7. Owner: leave the AI-crawler setting alone. It is handled in #558.

## Release

- A release fast-forwards `deploy` to a reviewed `main` commit whose CI is green:
  `git fetch origin && git push origin <full-sha>:deploy`
- `deploy` never gets its own commits and is never force-pushed.
- Only the owner, or an agent the owner asks, moves `deploy`.
- Create `deploy` once from the first release commit the same way.
- After a release that changes page tags or structured data, check the live site:
  Google's Rich Results Test (https://search.google.com/test/rich-results) on the home page and one lesson shows no errors,
  and a link preview tool shows the share image and title. Record the result on the issue.

## Node version

The first Cloudflare build on 2026-12-12 used Node 24.22.1 (npm 10.9.2). No version is pinned, so the build image default applies.

## Which commit is live

Owner: open the latest build in the dashboard. The build log shows the commit SHA. Compare it with `git rev-parse origin/deploy`.

The GitHub check run "Workers Builds: quantum-computing-central" on the deploy commit also shows the build result.

## Roll back

Owner: dashboard > the Worker > Deployments > pick a previous version > roll back. Then fast-forward `deploy` again only to a fixed, reviewed `main` commit.

## Secrets

None in Git, logs or URLs. Cloudflare holds its own access through the GitHub app.

The Worker's builds use their own Cloudflare API token, named "quantum-computing-central build token". Cloudflare holds it, not Git or GitHub. Do not share it with other projects.

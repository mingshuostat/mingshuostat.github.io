# Deployment and rollback

**Released on 2026-12-25** with the owner's approval. The site is built and deployed by
`.github/workflows/deploy.yml` on every push to `main`.

| Setting | Now |
|---|---|
| Pages source | GitHub Actions |
| Release merge commit | `40e6eb0` on `main` |
| Checked after release | Every built file matched the live copy; browser tests passed on the live site in Chrome and WebKit |

## Previous production, before the release

| Setting | Value |
|---|---|
| Live URL | https://mingshuostat.github.io/ |
| Pages build type | `legacy` (GitHub builds Jekyll itself) |
| Pages source | branch `main`, folder `/` |
| Deployed commit | `318120542578a92fe922ed3085bd1391f79d7100` (also the head of `main`) |
| Workflow files | none; only GitHub's built-in `pages-build-deployment` |
| Custom domain / CNAME | none; HTTPS enforced |
| Environment | `github-pages`, allows deployments from `main` only |
| Old dependencies | Ruby `Gemfile` using `github-pages`; no lockfile |

Settings were read through the GitHub API with the owner's login.

## Updating the site

1. Edit, then run `npm run check && npm run build && npm run audit:site`.
2. Push to `main`. "Deploy site" runs the same checks and publishes only if they pass.

## Rollback

Reverting the files is not enough, because the old site needs the old Pages setting too.

**Quickest:** Settings → Pages → Source: **Deploy from a branch** → `legacy-website`, folder `/`.
GitHub rebuilds the original Jekyll site, with no change to `main`. First allow `legacy-website` in
Settings → Environments → `github-pages`, which currently accepts `main` only.

**Permanent:**

1. `git revert -m 1 40e6eb0` on `main`, then push. This also removes the deploy workflow.
2. Settings → Pages → Source: **Deploy from a branch** → `main`, folder `/`.
3. Wait for `pages-build-deployment`, then check the homepage, `/publications/`, `/talks/`,
   `/teaching/`, `/files/paper1.pdf` and `/photograph/`.

Either way takes a rebuild, so allow a few minutes and refresh without cache.

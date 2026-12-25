# Deployment and rollback

**Nothing here has been run.** Release only after the owner explicitly approves it.

## Production as recorded on 2026-12-25

| Setting | Value |
|---|---|
| Live URL | https://mingshuostat.github.io/ |
| Pages build type | `legacy` (GitHub builds Jekyll itself) |
| Pages source | branch `main`, folder `/` |
| Deployed commit | `318120542578a92fe922ed3085bd1391f79d7100` (also the head of `main`) |
| Workflow files | none; only GitHub's built-in `pages-build-deployment` |
| Custom domain / CNAME | none; HTTPS enforced |
| Environment | `github-pages`, with a custom branch policy (its allowed branches were not read) |
| Old dependencies | Ruby `Gemfile` using `github-pages`; no lockfile |

Settings were read through the GitHub API with the owner's login.

## Before release

1. Resolve every item under "Needs the owner" in `REDESIGN_HANDOFF.md`.
2. Confirm the backups: `git ls-remote origin legacy-website 'v1-before-redesign*'` must show
   `3181205…`.
3. Confirm `main` is still at `3181205`. If it has moved, bring those edits into this branch first.
4. Run `npm ci && npm run check && npm run build && npm run audit:site`.

## Release

The order matters. If `main` changes before the Pages source does, Jekyll will try to build the
Astro source and the live site will break.

1. Copy `docs/deploy-workflow.example.yml` to `.github/workflows/deploy.yml` on `website-redesign`,
   commit, and push the branch.
2. In GitHub: Settings → Pages → Build and deployment → Source: **GitHub Actions**. The current site
   should stay up until a new deployment succeeds.
3. In Settings → Environments → `github-pages`, check that `main` may deploy.
4. Merge `website-redesign` into `main` with a normal merge commit. No force push, no squash.
5. Wait for "Deploy site" to finish, then check `/`, `/research/`, `/publications/`, `/awards/`,
   `/photograph/`, `/talks/`, `/teaching/` and `/images/photograph/star1.JPG`.

## Rollback

Reverting the files is not enough, because the old site needs the old Pages setting too.

**Quickest:** Settings → Pages → Source: **Deploy from a branch** → `legacy-website`, folder `/`.
GitHub rebuilds the original Jekyll site, with no change to `main`. If the deployment is refused,
allow `legacy-website` in the `github-pages` environment.

**Permanent:**

1. `git revert -m 1 <merge commit>` on `main`, then push. This also removes the deploy workflow.
2. Settings → Pages → Source: **Deploy from a branch** → `main`, folder `/`.
3. Wait for `pages-build-deployment`, then check the homepage, `/publications/`, `/talks/`,
   `/teaching/`, `/files/paper1.pdf` and `/photograph/`.

Either way takes a rebuild, so allow a few minutes and refresh without cache.

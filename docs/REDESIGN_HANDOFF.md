# Redesign handoff (2026-12-25)

**Status:** ready for owner review. Not deployed, not merged, and Pages settings unchanged.

## Needs the owner

| Item | Why |
|---|---|
| **Contact email** | `email` in `src/data/site.ts` is empty, so the Email links are hidden. A privacy guard stopped the assistant from writing the address. Type it between the quotes and rebuild |
| **"Co-founder of EulerVertex"** | Preview wording. Approve or edit it in `affiliations`, `src/data/site.ts`. It is left out of search metadata |
| **Knowledge graph images** | Screenshots of the public graph page. EulerVertex's terms say the graph belongs to Mathhead, Inc. and do not grant public reuse, so company permission (or an official export) is needed. Also used in the social preview image, `public/og.jpg` |
| **Location data in two photos** | `star1.JPG` and `star2.JPG` contain GPS coordinates. They are already public on the live site. The originals were kept unchanged; every new display copy is clean. Decide whether to strip the originals |
| **CV** | No real CV exists in the repository, so there is no CV link |
| **One paper title** | arXiv 2409.07745 is now titled "Generalized Independence Test"; the site keeps "Generalized Independence Test for Modern Data" |
| **Release** | Needs separate, explicit approval |

## Repository

| | |
|---|---|
| Redesign | branch `website-redesign`, **local only**; not pushed because the repository is public and the title and images are unapproved |
| Original commit | `318120542578a92fe922ed3085bd1391f79d7100` |
| Backups | branch `legacy-website` and tag `v1-before-redesign`, both **pushed to GitHub** and pointing to that commit |
| Production | `main` unchanged; Pages source confirmed as `main` `/`, Jekyll |
| Working folder | `mingshuostat-website-redesign`, a git worktree of `personalpage.github.io` |

The older `personalpage.github.io` checkout is on `main` but behind GitHub; it had no uncommitted
work and was left as it was. Both folders appear to be in iCloud, which had offloaded some git files;
that makes git slow at times.

## Design and technical decisions

- Based on Astro Keel at `8520b4ad30ebd1d4fc1330b34716631890332254` (MIT), which built cleanly
  before use. Its tokens, thin rules and theme approach were adapted; its blog, works, search, RSS
  and demo content were not used.
- Astro 7.4.14, TypeScript, plain CSS, static output. Newsreader and Inter are self-hosted.
- Content lives in typed files in `src/data/`, described in `README.md`.
- JavaScript is limited to the theme switch, phone menu and photo viewer. Pages work without it.

Differences from the specification:

- At the owner's request, the Chinese name was removed and the portrait is a circle.
- No publication filters or graph statistics (both optional).
- The headline uses a typographic apostrophe; the words are exact.
- The gallery is one sequence, not three groups, because six photos made uneven groups.
- The fourth Research heading reads "Statistical Research", one of the two names offered.
- No figure from the SEEK-MATH paper; one can be added if the coauthors agree.
- LinkedIn, which the old site linked, is in the footer.
- Research adds two short factual notes: the EulerVertex graph and SEEK are not one system, and the
  RH Translation texts are not refereed (as its README says).

## Test results (production build)

| Check | Result |
|---|---|
| Type check, formatting, build | Pass |
| Internal links, anchors, legacy URLs, headings, alt text, image metadata (`npm run audit:site`) | Pass |
| Records compared with the old source: titles, author order, markers, links, awards, talks, courses | No differences |
| Six pages at 1440, 1280, 1024, 768, 390 and 320 px | No horizontal overflow |
| axe accessibility, light and dark, desktop and phone | No violations |
| Keyboard, menu, theme, photo viewer, no JavaScript, redirects, 404 | Pass in Chrome and WebKit |
| Lighthouse performance (home / gallery / publications) | 100 / 96 / 100 |
| Lighthouse accessibility, best practices, SEO | 100 on all three |
| External links | All respond, except that Taylor & Francis and LinkedIn block automated checks. The journal DOI was confirmed through Crossref |

Not tested: Firefox, Safari itself (WebKit is its engine), physical phones, and the GitHub Actions
workflows, which have not run because the branch is not pushed. After these runs, only this document
changed.

## Preview

http://localhost:4322 while the preview server runs. It stops when the computer restarts; ask Claude
Code to "start the website preview", or run `npm run preview -- --port 4322`. Screenshots are in
`qa/`, which git ignores.

## Assets

| Asset | Source | Permission |
|---|---|---|
| Portrait | `images/profile-2026-12.png`, current site | Already public |
| Six photographs | `images/photograph/`, current site | Already public |
| Graph, whole and close-up | Screenshots of eulervertex.com/knowledge-graph, 2026-12-25; page controls hidden, colors unchanged | **Needs company permission** |
| Icons | "ML" monogram drawn for this site | Own work |
| Fonts | Fontsource packages | SIL OFL 1.1 |

## Next step

Review the preview and settle the items at the top. After approval, follow
`docs/DEPLOYMENT_AND_ROLLBACK.md`.

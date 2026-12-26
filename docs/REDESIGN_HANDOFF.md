# Redesign handoff (2026-12-25)

**Status:** released on 2026-12-25 with the owner's approval. Deployment and rollback are described in
`docs/DEPLOYMENT_AND_ROLLBACK.md`.

## Owner decisions (2026-12-25)

| Item | Decision |
|---|---|
| Contact email | `mingshuostat@gmail.com`, set in `src/data/site.ts` |
| "Co-founder of EulerVertex" | Approved for public use. It is left out of search metadata |
| Knowledge graph images | The owner confirmed that the company agreed to their use on this site, including `public/og.jpg` |
| Location data in two photos | Removed from `star1.JPG` and `star2.JPG` without changing the pictures. Older copies with GPS remain in git history, including `legacy-website` and the backup tag |
| Repository visibility | Stays public. Pages on a private repository needs a paid GitHub plan (or the free education benefit) |

## Still open, optional

| Item | Why |
|---|---|
| CV | No real CV exists in the repository, so there is no CV link |

## Repository

| | |
|---|---|
| Redesign | branch `website-redesign`, merged into `main` as `40e6eb0` and deployed |
| Original commit | `318120542578a92fe922ed3085bd1391f79d7100` |
| Backups | branch `legacy-website` and tag `v1-before-redesign`, both **pushed to GitHub** and pointing to that commit |
| Production | `main`, deployed by GitHub Actions |
| Working folder | `~/Developer/mingshuostat.github.io`, a complete clone outside iCloud |

The older `personalpage.github.io` checkout is on `main` but behind GitHub; it had no uncommitted
work and was left as it was. It is in iCloud, which offloads git files and makes git stall there; use
the `~/Developer` folder instead.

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
- LinkedIn, which the old site linked, is in the homepage introduction and the footer.
- Research adds two short factual notes: the EulerVertex graph and SEEK are not one system, and the
  Riemann Hypothesis texts are exposition, not a new proof, and are not refereed (as the README says).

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

Not tested: Firefox, Safari itself (WebKit is its engine), and physical phones.

## Preview

http://localhost:4322 while the preview server runs. It stops when the computer restarts; ask Claude
Code to "start the website preview", or run `npm run preview -- --port 4322`. Screenshots are in
`qa/`, which git ignores.

## Assets

| Asset | Source | Permission |
|---|---|---|
| Portrait | `images/profile-2026-12.png`, current site | Already public |
| Six photographs | `images/photograph/`, current site | Already public |
| Graph, whole and close-up | Screenshots of eulervertex.com/knowledge-graph, 2026-12-25; page controls hidden, colors unchanged | Company agreed, as confirmed by the owner |
| Icons | "ML" monogram drawn for this site | Own work |
| Fonts | Fontsource packages | SIL OFL 1.1 |

## Content refinement (2026-12-26)

A review of the text, records and external links against official sources. No redesign.

- **Homepage:** mission statement supplied by the owner; Vision rewritten as a long-term goal; the
  Stanford link goes to the owner's Stanford profile.
- **Terms:** SEEK is the Science Exploration Engine Kernel; SEEK-MATH is its current implementation
  for mathematics, described as an engineering pipeline.
- **Papers:** arXiv 2409.07745 now has its current title, "Generalized Independence Test" (talks keep
  the title used at the time). The ICLR 2026 paper is marked as published and links to the ICLR
  proceedings; OpenReview asks visitors to pass a check first.
  The Statistica Sinica paper links to the journal's accepted version; its volume and pages are not
  assigned yet, and the "2029" date in Crossref is a placeholder.
- **MATES has no arXiv link on purpose:** arXiv 2412.16684 lists three authors, without the owner,
  while the journal version lists four.
- **External links:** `npm run audit:external` prints a report. It is run by hand and never blocks a
  deployment. LinkedIn and Taylor & Francis refuse automated requests.

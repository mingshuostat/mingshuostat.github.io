# Migration map

Old site: Jekyll / Academic Pages at commit `318120542578a92fe922ed3085bd1391f79d7100`. Everything
removed below is still in the `legacy-website` branch and the `v1-before-redesign` tag.

## Pages

| Old URL | New behavior |
|---|---|
| `/` | Home, redesigned |
| `/publications/` | Same URL |
| `/awards/` | Same URL; now also holds talks and teaching |
| `/photograph/` | Same URL |
| `/talks/` | Redirect page to `/awards/#talks` |
| `/teaching/` | Redirect page to `/awards/#teaching` |
| `/about/`, `/about.html` | Redirect page to `/` (as before) |
| `/cv/`, `/resume` | Redirect page to `/`. The old page was template filler ("GitHub University"), not a real CV |
| `/sitemap/`, `/sitemap.xml`, `/robots.txt` | Same URLs, new content |
| `/404.html` | Redesigned |
| (new) | `/research/` |

GitHub Pages cannot send HTTP redirects, so redirect pages use a canonical link, an immediate
refresh and a visible link.

## Content

| Content | Old source | New source | Count, old → new |
|---|---|---|---|
| Published & accepted | `_pages/publications.md` | `src/data/publications.ts` | 3 → 3 |
| Preprints | same | same | 8 → 8 |
| Software & projects | same | same | 4 → 4 |
| Awards | `_pages/awardservice.md` | `src/data/academic.ts` | 6 → 6 |
| Reviewing | same | same | 4 → 4 |
| Talks (topics / appearances) | `_pages/talks.md` | same | 5 / 8 → 5 / 8 |
| Courses | `_pages/teaching.md` | same | 11 → 11 |
| Photographs | `_pages/photograph.md` | `src/data/photos.ts` | 6 → 6 |

Order is now most recent first. Later corrections are listed in `REDESIGN_HANDOFF.md`. The MATES and WISE entries also link to their existing R packages.

Homepage text not carried over: the earlier research-interests paragraphs (survival analysis,
transfer learning, synthetic populations, Math Engineering). The acknowledgment of Doudou Zhou is kept,
lightly reworded, in Background.

## Files

| Old path | New behavior |
|---|---|
| `/images/photograph/*` (6 originals) | Same URLs. GPS location removed from `star1.JPG` and `star2.JPG` without re-encoding; the other four are byte-identical |
| `/images/profile.png`, `/images/profile-2026-12.png`, `/profile.png` | Same URLs |
| Google Search Console tag | Kept on the homepage |

## Retired template demo content

None of this was about the owner. These addresses now show the 404 page:

- `/posts/2012/…` to `/posts/2015/…`, `/year-archive/`, `/tags/`, `/categories/`, `/feed.xml`
  (the feed held only the demo posts)
- `/publications/2009-10-01-paper-title-number-1/`, `/talks/2012-03-01-talk-1` and the three other
  sample talks, `/portfolio/`, `/collection-archive/`, `/page-archive/`
- `/markdown/`, `/non-menu-page/`, `/archive-layout-with-content/`, `/terms/`, `/cv-json/`,
  `/talkmap.html`, `/talkmap/map.html`, `/markdown_generator/`
- `/files/paper1–3.pdf`, `/files/slides1–3.pdf`, `/files/bibtex1.bib`
- Theme images and icons in `/images/` and theme code in `/assets/`

# mingshuostat.github.io

Personal website of Mingshuo Liu, built with [Astro](https://astro.build) as a static site.

## Edit the content

| To change | Edit |
|---|---|
| Name, contact email, affiliations, profile links, navigation | `src/data/site.ts` |
| Publications and software | `src/data/publications.ts` |
| Awards, reviewing, talks, teaching | `src/data/academic.ts` |
| Photographs and their descriptions | `src/data/photos.ts` |
| Homepage and Research text | `src/pages/index.astro`, `src/pages/research.astro` |
| Colors, type and spacing | `src/styles/global.css` |

**Add a publication:** copy an entry in `src/data/publications.ts`, place it first in its group, and
set `status` to `published`, `accepted` or `preprint`. Use `me()` for yourself and `a('Name, X.')`
for coauthors, in the paper's order; pass `'*'` only where the paper marks it.

**Add a photograph:** put a copy without location metadata (about 2560 px on the long side) in
`src/assets/photos/`, the original in `public/images/photograph/`, and add an entry with alt text to
`src/data/photos.ts`.

**Add a CV:** put the PDF in `public/files/` and add it to `profileLinks` in `src/data/site.ts`.

## Commands

Requires Node 22.12 or newer.

```bash
npm ci
npm run dev          # local development
npm run check        # type check
npm run build        # write the site to dist/
npm run audit:site   # links, anchors, legacy URLs, headings, image metadata
npm run audit:external # report on external links; run by hand
npm run preview      # serve dist/
```

## More

- `docs/REDESIGN_HANDOFF.md`: status and decisions
- `docs/MIGRATION_MAP.md`: where every old URL and file went
- `docs/DEPLOYMENT_AND_ROLLBACK.md`: how to release, and how to go back

## Licenses

The design system is adapted from [Astro Keel](https://github.com/kpab/astro-keel) (MIT). The
previous site used Academic Pages (MIT). Both notices are in `licenses/`. Newsreader and Inter are
self-hosted under the SIL Open Font License 1.1. Text and photographs © Mingshuo Liu.

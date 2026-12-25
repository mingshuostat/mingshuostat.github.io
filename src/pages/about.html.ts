import { site } from '../data/site';

// Keeps the original site's /about.html address working.
export const GET = () =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${site.name}</title>` +
      `<link rel="canonical" href="${site.url}"><meta http-equiv="refresh" content="0; url=/"></head>` +
      `<body><p>This page has moved to <a href="/">the home page</a>.</p></body></html>`,
  );

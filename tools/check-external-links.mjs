// Manual report, never part of the build or deploy: requests every unique external link
// in dist/ and prints its status, final URL and page title.
// Usage: npm run build && npm run audit:external
import fs from 'node:fs';
import path from 'node:path';

const own = 'mingshuostat.github.io';
const pages = fs.globSync('dist/**/*.html');
const links = new Map();
for (const page of pages)
  for (const [, href] of fs
    .readFileSync(page, 'utf8')
    .matchAll(/<a\b[^>]*\shref="(https?:[^"]+)"/g)) {
    const url = href.replaceAll('&amp;', '&');
    if (new URL(url).hostname === own) continue;
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(path.relative('dist', page));
  }

// Sites that refuse automated requests are not broken links; open those in a browser.
const refused = new Set([401, 403, 405, 429, 503, 999]);
const check = async (url) => {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(25_000),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)', accept: 'text/html,*/*' },
    });
    const type = response.headers.get('content-type') ?? '';
    const body = type.includes('html') ? await response.text() : '';
    const title =
      body
        .match(/<title[^>]*>([^<]*)/)?.[1]
        .replace(/\s+/g, ' ')
        .trim() || type;
    const blocked =
      refused.has(response.status) || /\/(challenge|authwall|login)\b/.test(response.url);
    const result = blocked ? 'MANUAL' : response.ok ? 'OK' : 'BROKEN';
    return { url, result, status: response.status, final: response.url, title };
  } catch (error) {
    return { url, result: 'MANUAL', status: error.name, final: '', title: error.message };
  }
};

const queue = [...links.keys()].sort();
const results = [];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let url; (url = queue.shift());) results.push(await check(url));
  }),
);
results.sort((a, b) => a.result.localeCompare(b.result) || a.url.localeCompare(b.url));
for (const { url, result, status, final, title } of results) {
  console.log(`${result.padEnd(6)} ${status} ${url}`);
  if (final && final !== url) console.log(`       -> ${final}`);
  console.log(`       ${title.slice(0, 110)}  [${[...links.get(url)].join(', ')}]`);
}
const count = (name) => results.filter(({ result }) => result === name).length;
console.log(
  `\n${results.length} external links: ${count('OK')} OK, ${count('MANUAL')} need a manual look, ${count('BROKEN')} broken`,
);
process.exitCode = count('BROKEN') ? 1 : 0;

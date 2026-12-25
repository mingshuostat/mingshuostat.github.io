// Checks the built site in dist/: internal links, anchors, assets, headings, alt text,
// leftover template content, legacy URLs, and location metadata in processed images.
// Usage: npm run build && npm run audit:site
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dist = path.resolve('dist');
const problems = [];
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
// Case-sensitive on purpose: GitHub Pages is, macOS is not.
const files = new Set(walk(dist).map((file) => '/' + path.relative(dist, file)));
const resolve = (url) =>
  [url, url.replace(/\/?$/, '/index.html'), `${url}.html`].find((candidate) =>
    files.has(candidate),
  );

const pages = [...files].filter((file) => file.endsWith('.html'));
const html = Object.fromEntries(pages.map((p) => [p, fs.readFileSync(dist + p, 'utf8')]));
let checked = 0;

for (const page of pages) {
  const source = html[page];
  const urls = [...source.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of source.matchAll(/\ssrcset="([^"]+)"/g))
    urls.push(...m[1].split(',').map((part) => part.trim().split(/\s+/)[0]));
  for (const m of source.matchAll(/http-equiv="refresh" content="0; url=([^"]+)"/g))
    urls.push(m[1]);

  for (const raw of urls) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    checked++;
    const [target, hash] = raw.replaceAll('&amp;', '&').split('#');
    const file = target ? resolve(decodeURIComponent(target)) : page;
    if (!file) problems.push(`${page}: missing ${raw}`);
    else if (hash && !html[file]?.includes(`id="${hash}"`))
      problems.push(`${page}: missing anchor ${raw}`);
  }

  if (/localhost|127\.0\.0\.1|example\.com|lorem ipsum|astro-keel|kpab/i.test(source))
    problems.push(`${page}: leftover template or development text`);
  const glued = source.match(/[a-z,.]<a [^>]*>[^<]*/);
  if (glued) problems.push(`${page}: missing space before link: ${glued[0]}`);
  if (/http-equiv="refresh"/.test(source)) continue;
  const h1s = source.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) problems.push(`${page}: ${h1s} h1 elements`);
  for (const img of source.match(/<img\b[^>]*>/g) ?? [])
    if (!/\salt=/.test(img)) problems.push(`${page}: image without alt`);
  let last = 1;
  for (const [, level] of source.matchAll(/<h([1-6])[\s>]/g)) {
    if (level > last + 1) problems.push(`${page}: heading jumps from h${last} to h${level}`);
    last = Number(level);
  }
}

const legacy = [
  '/',
  '/publications/',
  '/awards/',
  '/photograph/',
  '/talks/',
  '/teaching/',
  '/sitemap/',
  '/about/',
  '/about.html',
  '/cv/',
  '/resume',
  '/sitemap.xml',
  '/robots.txt',
  '/404.html',
  '/profile.png',
  '/images/profile.png',
  '/images/profile-2026-12.png',
  ...['rainbow.JPG', 'sea.JPG', 'snow.JPG', 'star1.JPG', 'star2.JPG', 'yellowstone.jpg'].map(
    (name) => `/images/photograph/${name}`,
  ),
];
for (const url of legacy) if (!resolve(url)) problems.push(`legacy URL missing: ${url}`);

const images = [...files].filter((f) => f.startsWith('/_astro/') && /\.(webp|jpe?g|png)$/.test(f));
for (const image of images)
  if ((await sharp(dist + image).metadata()).exif)
    problems.push(`${image}: contains EXIF metadata`);

// Published originals keep their camera data, but must not carry a GPS block (Exif tag 0x8825).
const hasGps = (exif) => {
  const tiff = exif.subarray(exif.toString('latin1', 0, 4) === 'Exif' ? 6 : 0);
  const little = tiff.toString('latin1', 0, 2) === 'II';
  const u16 = (at) => (little ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at));
  const start = little ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
  return Array.from({ length: u16(start) }, (_, i) => u16(start + 2 + 12 * i)).includes(0x8825);
};
for (const file of files) {
  if (!file.startsWith('/images/') || !/\.(jpe?g|png)$/i.test(file)) continue;
  const { exif } = await sharp(dist + file).metadata();
  if (exif && hasGps(exif)) problems.push(`${file}: contains GPS location`);
}

console.log(
  `${pages.length} pages, ${checked} internal references, ${legacy.length} legacy URLs, ${images.length} processed images`,
);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('No problems found.');

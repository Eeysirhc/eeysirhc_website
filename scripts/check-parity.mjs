/**
 * URL parity check: every URL in the OLD Hugo sitemap must exist in the NEW
 * Astro build output (dist/<path>/index.html), unless it's intentionally
 * retired to a 301 in public/_redirects (e.g. /tags/).
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const OLD_SITEMAP = join(import.meta.dirname, '../../eeysirhc_website_v1/public/sitemap.xml');
const DIST = join(import.meta.dirname, '../dist');
// /tags/ and /blog/ 301 to /archive/ via public/_redirects (as the old
// redirects file always specified — Hugo just shadowed those rules).
// /news/ 301s to /about/ (merged into the company-anchored about page).
const INTENTIONALLY_REDIRECTED = new Set(['/tags/', '/blog/', '/news/']);

const xml = readFileSync(OLD_SITEMAP, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  new URL(m[1].trim()).pathname
);

let missing = [];
for (const path of urls) {
  if (INTENTIONALLY_REDIRECTED.has(path)) continue;
  const file = join(DIST, path, 'index.html');
  if (!existsSync(file)) missing.push(path);
}

console.log(`Old sitemap URLs: ${urls.length}`);
console.log(`Intentionally 301'd: ${[...INTENTIONALLY_REDIRECTED].join(', ')}`);
if (missing.length) {
  console.log(`MISSING (${missing.length}):`);
  missing.forEach((p) => console.log(`  ${p}`));
  process.exit(1);
} else {
  console.log('URL parity: 100% — every old URL resolves in the new build.');
}

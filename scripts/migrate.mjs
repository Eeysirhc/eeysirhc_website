/**
 * One-time migration: Hugo/blogdown content -> Astro content collection.
 *
 * - Flat posts:   content/blog/<name>.html            (rendered blogdown output w/ YAML frontmatter)
 * - Bundle posts: content/blog/<name>/index.html      (+ optional index_files/ figure assets)
 *
 * Output: src/content/blog/<slug>.md  (frontmatter + verbatim HTML body, legacyHtml: true)
 *         public/blog/<slug>/index_files/  (bundle figure assets, preserving Hugo's URL layout)
 *
 * URL contract: filename == slug == /blog/<slug>/ (matches Hugo's `slug:` frontmatter permalinks).
 */
import { readdirSync, readFileSync, writeFileSync, statSync, cpSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import YAML from 'yaml';

const SRC = join(import.meta.dirname, '../../eeysirhc_website_v1/content/blog');
const OUT = join(import.meta.dirname, '../src/content/blog');
const PUB = join(import.meta.dirname, '../public/blog');

function parsePost(raw, sourceName) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`No frontmatter in ${sourceName}`);
  const fm = YAML.parse(m[1]);
  const body = m[2].trim();
  // A few posts have `slug: []`; Hugo fell back to the file/dir name for the URL.
  if (typeof fm.slug !== 'string' || !fm.slug) {
    fm.slug = basename(sourceName.replace(/\/index\.html$/, ''), '.html');
  }
  if (!fm.title || !fm.date) throw new Error(`Missing required fields in ${sourceName}`);
  return { fm, body };
}

function toEntry({ fm, body }) {
  const date = new Date(fm.date);
  if (isNaN(date)) throw new Error(`Bad date "${fm.date}" for ${fm.slug}`);
  // Hugo expanded this shortcode to the post's permalink at build time; we
  // resolve it to the same URL so figure/image paths keep working verbatim.
  body = body.split('{{< blogdown/postref >}}').join(`/blog/${fm.slug}/`);
  const front = {
    title: String(fm.title),
    author: fm.author ?? 'Christopher Yee',
    date: date.toISOString(),
    categories: Array.isArray(fm.categories) ? fm.categories.filter(Boolean) : [],
    legacyHtml: true,
  };
  return `---\n${YAML.stringify(front)}---\n\n${body}\n`;
}

mkdirSync(OUT, { recursive: true });
let count = 0;
const slugs = new Set();

for (const name of readdirSync(SRC)) {
  const path = join(SRC, name);
  let raw, sourceName, bundleDir = null;

  if (statSync(path).isDirectory()) {
    const idx = join(path, 'index.html');
    if (!existsSync(idx)) { console.warn(`SKIP (no index.html): ${name}`); continue; }
    raw = readFileSync(idx, 'utf8');
    sourceName = `${name}/index.html`;
    bundleDir = path;
  } else if (name.endsWith('.html')) {
    raw = readFileSync(path, 'utf8');
    sourceName = name;
  } else {
    continue; // .Rmd sources, etc.
  }

  const post = parsePost(raw, sourceName);
  const slug = post.fm.slug;
  if (slugs.has(slug)) throw new Error(`Duplicate slug: ${slug}`);
  slugs.add(slug);

  writeFileSync(join(OUT, `${slug}.md`), toEntry(post));

  // Bundle figure assets are referenced relatively (index_files/...) and must
  // land at /blog/<slug>/index_files/ exactly as Hugo published them.
  if (bundleDir) {
    const files = join(bundleDir, 'index_files');
    if (existsSync(files)) {
      cpSync(files, join(PUB, slug, 'index_files'), { recursive: true });
    }
  }
  count++;
}

console.log(`Migrated ${count} posts -> ${OUT}`);

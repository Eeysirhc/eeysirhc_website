# christopheryee.org — Site Guide

Operating manual for the site. Written Aug 2026 after the Hugo → Astro migration.

## Quick facts

| Thing | Where |
|---|---|
| Stack | Astro 5 (static), content in markdown/MDX |
| Repo | github.com/Eeysirhc/eeysirhc_website (`main` = live, `astro` = draft/preview) |
| Hosting | Netlify — builds `main` on every push (`npm run build` → `dist/`, see netlify.toml) |
| Domain | GoDaddy DNS → Netlify. Never needs touching. |
| Old Hugo site (2010–2026) | git tag `hugo-v1-archive` — `git checkout hugo-v1-archive` to browse |
| Search Console | Verified via DNS (domain property) — independent of the site |

## Writing a new post

1. Create `src/content/blog/your-post-slug.md` — **the filename is the URL** (`/blog/your-post-slug/`).
2. Frontmatter:

   ```markdown
   ---
   title: "Your Post Title"
   date: 2026-09-01
   categories:
     - Generative Search Optimization
   ---
   ```

3. Write markdown below it. Automatic for free:
   - `##` section headers → sticky contents rail with scrollspy (needs 2+ sections)
   - first sentences → homepage/category card blurb
   - RSS (`/index.xml`), sitemap, category pages all update themselves
   - code blocks get the terminal-dark treatment
4. Images: put files in `public/blog/your-post-slug/`, reference as
   `![alt](/blog/your-post-slug/image.png)`.
5. Interactive posts: use `.mdx` instead of `.md` — components can be embedded
   directly in the prose (Phase 2 component library).

## Publishing

```bash
npm run dev        # local preview at localhost:4321
git add -A && git commit -m "new: post title"
git push origin main:astro   # -> preview URL: astro--silly-kilby-509ee6.netlify.app
git push origin main         # -> LIVE on christopheryee.org (~1 min)
```

Push to `astro` first when you want to review on a real URL; push `main` when sure.

## If something breaks

- **Rollback the site:** Netlify → Deploys → pick any previous deploy → "Publish deploy". Instant.
- **Rollback code:** every change is a git commit; `git revert <sha>` or ask Claude.
- **Dev server acting weird after config/plugin changes:** restart it
  (Ctrl-C, `npm run dev`) — config-level plugins don't hot-reload.

## Where things live

- `src/content/blog/` — all 130+ posts (legacy ones carry `legacyHtml: true`; never edit their HTML through markdown tooling)
- `src/pages/` — about.md, testimonials.md, archive/categories/home templates
- `src/styles/global.css` — the entire design system (tokens at top: colors, fonts, radii)
- `src/lib/site.ts` — site title, meta description, nav, social links
- `src/lib/rehype-group-sections.mjs` — wraps about/testimonial sections for the timeline treatment
- `public/_redirects` — all redirect rules incl. `/news/ → /about/` and WordPress-era paths
- `scripts/migrate.mjs`, `scripts/check-parity.mjs` — the one-time Hugo migration tools; inert now (source dir deleted), kept as documentation

## Design language (locked Aug 2026)

"Studio": card-based, Plus Jakarta Sans + JetBrains Mono (dates/code only),
light mode accent `#2563eb`, dark mode accent `#8f83ff`, masonry post grids
with sentence-based blurbs, timeline pages (about/testimonials/archive) with
dot + chip + grey line, contents rails with scrollspy on posts.
Hero: `marketing = engineering(product, data, story)` / "Testing in production since 2010."

## Working with Claude

Open Claude Code from `~/Development/claude_macbookair` — persistent memory of
this project lives with that folder. Describe what you want (a post idea, a
visualization, a design tweak); Claude drafts/builds, pushes to `astro` for
preview, and ships to `main` on approval.

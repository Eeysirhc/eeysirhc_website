/**
 * Groups flat markdown output into semantic sections so page layouts can style
 * them (timeline items, anchored sections), without touching source content:
 *   news.md:         h2 (year)    -> <section class="year-item" id="...">
 *   testimonials.md: h3 (person)  -> <section class="quote-item" id="...">
 *   about_v2.md:     h2 (company) -> <section class="company-item" id="...">
 * Section ids come from the heading's link text (or full text); the slug rule
 * must stay in sync with the anchor rail in MarkdownPageLayout.astro.
 * Manual <br> spacers inside groups are dropped (spacing is the layout's job).
 */
const CONFIG = {
  news: { tag: 'h2', className: 'year-item' },
  testimonials: { tag: 'h3', className: 'quote-item' },
  about_v2: { tag: 'h2', className: 'company-item' },
};

function anchorId(heading) {
  const link = heading.children.find((c) => c.type === 'element' && c.tagName === 'a');
  const textOf = (n) =>
    n.type === 'text' ? n.value : (n.children ?? []).map(textOf).join('');
  const name = textOf(link ?? heading).trim();
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function rehypeGroupSections() {
  return (tree, file) => {
    const path = (file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
    const match = /src\/pages\/([a-z0-9_]+)\.md$/.exec(path);
    const config = match && CONFIG[match[1]];
    if (!config) return;

    const out = [];
    let current = null;
    for (const node of tree.children) {
      const isBr = node.type === 'element' && node.tagName === 'br';
      if (node.type === 'element' && node.tagName === config.tag) {
        current = {
          type: 'element',
          tagName: 'section',
          properties: { className: [config.className], id: anchorId(node) },
          children: [node],
        };
        out.push(current);
      } else if (current && !isBr) {
        current.children.push(node);
      } else if (!isBr) {
        out.push(node);
      }
    }
    tree.children = out;
  };
}

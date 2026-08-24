/**
 * Groups flat markdown output into semantic sections so page layouts can style
 * them (timeline items, anchored sections), without touching source content:
 *   testimonials.md: h3 (person)  -> <section class="quote-item" id="...">
 *   about.md:        h2 (company) -> <section class="company-item" id="...">
 * Section ids come from the heading's link text (or full text); the slug rule
 * must stay in sync with the anchor rail in MarkdownPageLayout.astro.
 * Manual <br> spacers inside groups are dropped (spacing is the layout's job).
 */
const CONFIG = {
  testimonials: { tag: 'h3', className: 'quote-item' },
  about: { tag: 'h2', className: 'company-item' },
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

    const intro = [];
    const sections = [];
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
        sections.push(current);
      } else if (current && !isBr) {
        current.children.push(node);
      } else if (!isBr) {
        intro.push(node);
      }
    }
    // Intro content stays off the timeline; the line + dots wrapper starts
    // at the first section so pages with and without intros look consistent.
    const timeline = {
      type: 'element',
      tagName: 'div',
      properties: { className: ['page-timeline'] },
      children: sections,
    };
    tree.children = sections.length ? [...intro, timeline] : intro;
  };
}

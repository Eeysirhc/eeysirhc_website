/**
 * Groups flat markdown output into semantic sections so page layouts can style
 * them as cards/timeline items, without touching the source content:
 *   news.md:         each  h2 + following content  ->  <section class="year-item">
 *   testimonials.md: each  h3 + following content  ->  <section class="quote-item">
 * Only applies to those two files; drops the manual <br> spacers inside groups
 * (spacing is the layout's job now).
 */
export default function rehypeGroupSections() {
  return (tree, file) => {
    const path = file.path ?? file.history?.[0] ?? '';
    const match = /src\/pages\/(news|testimonials)\.md$/.exec(path.replace(/\\/g, '/'));
    if (!match) return;

    const startTag = match[1] === 'news' ? 'h2' : 'h3';
    const className = match[1] === 'news' ? 'year-item' : 'quote-item';

    const out = [];
    let current = null;
    for (const node of tree.children) {
      const isBr = node.type === 'element' && node.tagName === 'br';
      if (node.type === 'element' && node.tagName === startTag) {
        current = {
          type: 'element',
          tagName: 'section',
          properties: { className: [className] },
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

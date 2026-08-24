import { getCollection, type CollectionEntry } from 'astro:content';

// Description carried over verbatim from the Hugo config (1:1 migration).
export const SITE = {
  title: 'Christopher Yee',
  description:
    'Christopher Yee is part of the SEO Intelligence division at Uber. He is a data-driven human all about the #rstats life. Former Director of Optimization @ FT Optimize, SEO @ Square, American Eagle Outfitters, HP Inc., Macys, and CafePress.',
  url: 'https://www.christopheryee.org',
};

export const NAV = [
  { name: 'news', url: '/news/' },
  { name: 'about', url: '/about/' },
  { name: 'testimonials', url: '/testimonials/' },
  { name: 'archive', url: '/archive/' },
];

// Same three profiles, same order, as the old PaperMod socialIcons config.
export const SOCIALS = [
  { name: 'github', url: 'https://github.com/Eeysirhc' },
  { name: 'bitcoin', url: 'https://mempool.space/address/bc1q06l0m9lm34677n7agu5xn336kegrvana0w6fys' },
  { name: 'x', url: 'https://x.com/eeysirhc' },
  { name: 'rss', url: '/index.xml' },
];

export type Post = CollectionEntry<'blog'>;

export async function sortedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

/** Matches Hugo's urlize() for the category names in use. */
export function slugifyCategory(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, '-');
}

/** Plain-text excerpt from a rendered-HTML or markdown body. */
export function excerpt(body: string | undefined, length = 180): string {
  if (!body) return '';
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= length) return text;
  return text.slice(0, text.lastIndexOf(' ', length)) + '…';
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

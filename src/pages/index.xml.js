import rss from '@astrojs/rss';
import { SITE, sortedPosts, postUrl, excerpt } from '../lib/site';

export async function GET(context) {
  const posts = await sortedPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.slice(0, 30).map((post) => ({
      title: post.data.title,
      link: postUrl(post),
      pubDate: post.data.date,
      description: post.data.description ?? excerpt(post.body),
      categories: post.data.categories,
    })),
  });
}

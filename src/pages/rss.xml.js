import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'Andrew Robinson',
    description: 'Frontend mechanics, measured.',
    site: context.site,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      // Stable guid (the link) plus atom:updated: readers that track updates
      // may surface them; everyone else stays unbothered. A revision never
      // mints a new guid, so it is never reborn as an unread item.
      customData: post.data.updatedDate
        ? `<atom:updated>${post.data.updatedDate.toISOString()}</atom:updated>`
        : undefined,
    })),
  });
}

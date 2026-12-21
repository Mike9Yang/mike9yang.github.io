import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { formatDate, getPlainExcerpt } from '../utils/content';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const notes = await getCollection('notes', ({ data }) => !data.draft);

  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: Array.from(new Set([post.data.category, ...post.data.tags])),
    })),
    ...notes.map((note) => ({
      title: note.data.title || `随笔 · ${formatDate(note.data.pubDate)}`,
      pubDate: note.data.pubDate,
      description: getPlainExcerpt(note.body ?? '', 220),
      link: `/notes/#note-${note.id}`,
      categories: Array.from(new Set(['随笔', ...note.data.tags])),
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE_TITLE} · 文章与随笔`,
    description: SITE_DESCRIPTION,
    site: context.site ?? 'https://mike9yang.github.io',
    items,
    trailingSlash: false,
    customData: '<language>zh-CN</language>',
  });
}

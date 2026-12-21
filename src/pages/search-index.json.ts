import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { formatDate, getPlainExcerpt } from '../utils/content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const notes = await getCollection('notes', ({ data }) => !data.draft);

  const items = [
    ...posts.map((post) => ({
      type: 'post' as const,
      title: post.data.title,
      excerpt: post.data.description || getPlainExcerpt(post.body ?? '', 140),
      tags: post.data.tags,
      category: post.data.category,
      date: formatDate(post.data.pubDate),
      timestamp: post.data.pubDate.valueOf(),
      url: `/blog/${post.id}/`,
    })),
    ...notes.map((note) => ({
      type: 'note' as const,
      title: note.data.title || `随笔 · ${formatDate(note.data.pubDate)}`,
      excerpt: getPlainExcerpt(note.body ?? '', 140),
      tags: note.data.tags,
      category: note.data.mood ?? '',
      date: formatDate(note.data.pubDate),
      timestamp: note.data.pubDate.valueOf(),
      url: `/notes/#note-${note.id}`,
    })),
  ]
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(({ timestamp: _timestamp, ...rest }) => rest);

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};

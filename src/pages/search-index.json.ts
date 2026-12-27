import type { APIRoute } from 'astro';
import { formatDate, getPosts, plainText, postUrl, summary } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const searchDocs = posts.map(post => ({
    title: post.data.title,
    url: postUrl(post),
    date: formatDate(post.data.date),
    text: `${summary(post)} ${post.data.categories.join(' ')} ${post.data.tags.join(' ')} ${plainText(post.body || '')}`,
  }));

  return new Response(JSON.stringify(searchDocs).replace(/</g, '\\u003c'), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
};

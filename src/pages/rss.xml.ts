import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/blog';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Leirisson Souza — Blog',
    description: 'Notas técnicas sobre IA aplicada, agentes, RAG, MCP e backend em produção.',
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
    customData: '<language>pt-BR</language>',
  });
}

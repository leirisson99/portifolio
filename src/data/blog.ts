import { getCollection } from 'astro:content';

/** Posts publicados, do mais novo para o mais antigo. Rascunhos só aparecem no `astro dev`. */
export async function getPosts() {
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const readingTime = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
export const fmtDate = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });

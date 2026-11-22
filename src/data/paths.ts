import type { Lang } from './projects';

export const projectPath = (lang: Lang, slug: string) =>
  lang === 'en' ? `/en/projects/${slug}/` : `/projetos/${slug}/`;
export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');

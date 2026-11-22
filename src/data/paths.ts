import type { Lang } from './projects';

export const projectPath = (lang: Lang, slug: string) =>
  lang === 'en' ? `/en/projects/${slug}/` : `/projetos/${slug}/`;
export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');

/** `image` dos projetos é um caminho-base sem sufixo (ex.: /projetos/sgi). */
export const imgSrc = (base: string, w: 800 | 1600) => `${base}-${w}.webp`;
export const imgSrcset = (base: string) => `${imgSrc(base, 800)} 800w, ${imgSrc(base, 1600)} 1600w`;

export const coverAlt = (lang: Lang, name: string, subtitle: string, cover: 'screenshot' | 'diagram') =>
  cover === 'diagram'
    ? (lang === 'en' ? `Architecture diagram of ${name}` : `Diagrama de arquitetura do ${name}`)
    : `${name} — ${subtitle}`;

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio canônico — ajuste aqui se mudar (raiz vs www).
export const SITE = 'https://www.leirissonsouza.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
});

# Portfólio — Leirisson Souza

Site estático em [Astro](https://astro.build), bilíngue (`/` PT-BR, `/en/` EN), deploy na Vercel.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

- `src/data/projects.ts` — projetos (PT/EN)
- `src/components/Home.astro` — página
- `src/data/seo.ts` — JSON-LD
- `astro.config.mjs` — domínio canônico (`SITE`)
- `assets-src/` — originais pesados (não publicados)
- `PLANO.md` — roadmap de SEO/GEO/blog

# Checklist de lançamento (Fase 6)

## 1. Deploy (Vercel)
- [ ] Importar o repositório na Vercel (preset Astro é detectado sozinho)
- [ ] Revisar o preview do branch `feat/astro-migration`
- [ ] Merge na `main` → deploy de produção
- [ ] Domínio: adicionar `www.leirissonsouza.com` e o domínio sem www; marcar **um** como principal e redirecionar o outro (301)
- [ ] O domínio principal deve ser o mesmo de `SITE` em `astro.config.mjs` e do `Sitemap:` em `public/robots.txt` (hoje: `https://www.leirissonsouza.com`)
- [ ] Rodar `npm run check:live -- https://www.leirissonsouza.com` → deve terminar em "Tudo certo"

## 2. Google Search Console
- [ ] Criar propriedade **Domínio** (verificação por registro DNS TXT) — cobre www, raiz e http/https
  - Alternativa: propriedade de prefixo de URL + `PUBLIC_GSC_VERIFICATION` nas variáveis de ambiente da Vercel (ver `.env.example`)
- [ ] Enviar `https://www.leirissonsouza.com/sitemap-index.xml`
- [ ] Inspeção de URL → "Solicitar indexação" para `/`, `/en/` e cada página de projeto
- [ ] Após ~1 semana: conferir Cobertura (páginas indexadas) e Core Web Vitals

## 3. Bing Webmaster Tools
- [ ] "Importar do Google Search Console" (mais rápido) ou verificar com `PUBLIC_BING_VERIFICATION`
- [ ] Enviar o mesmo sitemap (o Bing alimenta o Copilot e outros buscadores com IA)

## 4. Validações externas
- [ ] [Rich Results Test](https://search.google.com/test/rich-results): `/` (FAQPage), páginas de projeto, post do blog
- [ ] [Schema Markup Validator](https://validator.schema.org): conferir `Person` e `sameAs`
- [ ] Prévia de compartilhamento: LinkedIn Post Inspector e WhatsApp (colar o link) — confirmar imagem OG
- [ ] PageSpeed Insights na URL de produção (referência local: 99–100)

## 5. Entidade e GEO
- [ ] LinkedIn: colocar `https://www.leirissonsouza.com` no campo de site e usar o mesmo cargo/descrição do site
- [ ] GitHub: preencher o site no perfil e fixar os repositórios dos projetos
- [ ] Perguntar a ChatGPT/Claude/Perplexity "quem é Leirisson Souza?" ~2–4 semanas depois e anotar o que aparece

## 6. Rotina
- [ ] Publicar posts (`draft: false`) — cada post novo entra no sitemap, no RSS e é indexável
- [ ] Novo projeto = um item em `src/data/projects.ts` (+ imagem via `scripts/optimize-images.mjs`)
- [ ] Reexecutar `check:live` após mudanças grandes

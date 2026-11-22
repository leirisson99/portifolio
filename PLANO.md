# Plano — Portfólio leirissonsouza.com

**Decisões:** hospedagem Vercel · migrar para Astro (HTML estático, i18n PT/EN) · blog técnico · contato (e-mail/WhatsApp) segue público · novos projetos a definir.

## Fase 0 — Migração para Astro (base de tudo)
- [x] Projeto Astro com i18n (`/` PT, `/en/` EN), visual mantido
- [x] Dados dos projetos em `src/data/projects.ts` (content collections ficam para o blog)
- [x] Troca de idioma por JS removida; toggle é link entre versões
- [ ] Deploy na Vercel + domínio canônico (`vercel.json` pronto; falta conectar o repo e definir www vs raiz)

## Fase 1 — SEO técnico
- [x] canonical, hreflang, OG/Twitter, theme-color, favicon, apple-touch-icon
- [x] Imagem OG 1200×630 (`scripts/gen-og.mjs`)
- [x] `sitemap.xml` e `robots.txt` (inclui crawlers de IA)
- [~] JSON-LD: `Person` e `WebSite` feitos; `CreativeWork` por projeto e `BlogPosting` pendentes
- [x] Hierarquia de headings, `alt` reais, `rel="noopener noreferrer"`

## Fase 2 — Conteúdo e projetos
- [ ] Screenshots/capas dos 4 projetos sem imagem (CobraCerta, Convoca, Kabru, Gráfy)
- [ ] Página própria por projeto: problema → solução → stack → resultado → repo/demo
- [ ] Incluir novos projetos (**pendente: lista + material**)

## Fase 3 — GEO (buscadores de IA)
- [ ] `llms.txt` e `llms-full.txt`
- [ ] robots.txt liberando GPTBot, ClaudeBot, PerplexityBot, Google-Extended
- [ ] Bloco "Sobre" factual e citável; FAQ com `FAQPage`
- [ ] Consistência de entidade com LinkedIn/GitHub

## Fase 4 — Blog
- [ ] Content collection `blog` (MDX), RSS, tags, tempo de leitura, `BlogPosting` JSON-LD
- [ ] Posts iniciais sugeridos: RAG com pgvector; MCP na prática; agentes com LangGraph em produção; lições de infra para backend
- [ ] Cada post: resposta direta no topo, headings em forma de pergunta, exemplos de código

## Fase 5 — Performance e acessibilidade
- [x] Fontes self-host via @fontsource (sem `@import`)
- [ ] Ícones simpleicons → sprite SVG local
- [ ] Imagens em WebP/AVIF (`astro:assets`), `width`/`height`, lazy, prioridade no LCP
- [ ] Pausar canvas/marquee fora da viewport; respeitar `prefers-reduced-motion`
- [ ] Modal: focus trap; contraste dos textos nos cards; skip link; `aria-current`
- [ ] Meta: Lighthouse ≥ 95, LCP < 2 s, CLS ≈ 0

## Fase 6 — Medição
- [ ] Search Console + Bing Webmaster
- [ ] Analytics leve (Vercel Analytics / Plausible) com eventos nos CTAs
- [ ] Checklist final: Rich Results Test, Lighthouse, validação OG

## Ordem
0 → 1 → 5 → 2 → 3 → 4 → 6

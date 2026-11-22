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
- [x] JSON-LD: `Person`, `WebSite`, `FAQPage`, `CreativeWork` por projeto, `BreadcrumbList`, `BlogPosting`
- [x] Hierarquia de headings, `alt` reais, `rel="noopener noreferrer"`

## Fase 2 — Conteúdo e projetos
- [ ] Screenshots/capas dos 4 projetos sem imagem (CobraCerta, Convoca, Kabru, Gráfy)
- [x] Página própria por projeto (`/projetos/<slug>/`, `/en/projects/<slug>/`), com link no modal
- [ ] Incluir novos projetos (**pendente: lista + material**)

## Fase 3 — GEO (buscadores de IA)
- [x] `llms.txt` e `llms-full.txt` gerados a partir dos dados do site
- [x] robots.txt liberando GPTBot, ClaudeBot, PerplexityBot, Google-Extended
- [~] FAQ com `FAQPage` feito; bloco "Sobre" factual pode ser reforçado
- [ ] Consistência de entidade com LinkedIn/GitHub

## Fase 4 — Blog
- [x] Content collection `blog` (Markdown), RSS, tempo de leitura, `BlogPosting` (blog só em PT por enquanto)
- [~] 1º post escrito como rascunho (`draft: true`): LangGraph no VoxMaster; faltam os demais
- [ ] Cada post: resposta direta no topo, headings em forma de pergunta, exemplos de código

## Fase 5 — Performance e acessibilidade
- [x] Fontes self-host via @fontsource (sem `@import`)
- [x] Ícones inline via pacote `simple-icons` (zero requests externos)
- [x] Imagens em WebP com `srcset`, `width`/`height` e prioridade no LCP (`scripts/optimize-images.mjs`)
- [x] Canvas, marquees e fotos do hero pausam fora da viewport; `prefers-reduced-motion` respeitado
- [x] Cards como `article` + botão, contraste, skip link, `aria-current`, `<noscript>` para os reveals
- [x] Lighthouse local: 99–100 em performance, acessibilidade, boas práticas e SEO; LCP 0,9 s; CLS ≈ 0

## Fase 6 — Medição
- [x] Preparado: tags de verificação via env (`.env.example`), `check:live`, `LANCAMENTO.md` com o passo a passo de Search Console/Bing
- [-] Analytics: descartado por ora (decisão do dono); Search Console traz o essencial de busca
- [ ] Checklist final: executar `LANCAMENTO.md` após o deploy

## Ordem
0 → 1 → 5 → 2 → 3 → 4 → 6

## Revisão de front (pós-lançamento do plano)
- [x] Menu hambúrguer + botões sempre visíveis no mobile; ícone de tema em SVG
- [x] Hero mobile sem corte; cards mobile reorganizados; foco por teclado traz o card da galeria para a tela
- [x] Tema persistido e respeitando `prefers-color-scheme`, sem flash
- [x] Capas de arquitetura geradas (`scripts/gen-covers.mjs`) para CobraCerta, Convoca, Kabru e Gráfy
- [x] Hero com prova (SJAM) + currículo em PDF; stack com contagem de uso por projeto
- [x] FAQ/Contato renumerados; marquees 5 → 2; rodapé completo; anterior/próximo nos projetos

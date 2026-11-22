// Valida o SEO/GEO de um site publicado (ou do preview local).
// Uso: node scripts/check-live.mjs https://www.leirissonsouza.com
const base = (process.argv[2] || 'http://localhost:4399').replace(/\/$/, '');
let fails = 0;
const ok = (c, msg) => { console.log(`${c ? '✓' : '✗'} ${msg}`); if (!c) fails++; };
const get = async (p) => { const r = await fetch(base + p, { redirect: 'manual' }); return { r, t: await r.text() }; };

const pages = ['/', '/en/', '/blog/', '/projetos/voxmaster/', '/en/projects/voxmaster/', '/consultoria-chatbot/', '/consultoria-chatbot/blumenau/', '/consultoria-chatbot/florianopolis/'];
for (const p of pages) {
  const { r, t } = await get(p);
  ok(r.status === 200, `${p} → 200 (${r.status})`);
  ok(/<link rel="canonical" href="https?:\/\/[^"]+"/.test(t), `${p} canonical`);
  ok(/hreflang="x-default"/.test(t), `${p} hreflang`);
  ok(/property="og:image" content="https?:\/\//.test(t), `${p} og:image absoluto`);
  ok((t.match(/<h1[ >]/g) || []).length === 1, `${p} exatamente um <h1>`);
  const blocks = [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let valid = blocks.length > 0;
  for (const b of blocks) { try { JSON.parse(b[1]); } catch { valid = false; } }
  ok(valid, `${p} JSON-LD válido (${blocks.length} blocos)`);
}
for (const p of ['/robots.txt', '/sitemap-index.xml', '/sitemap-0.xml', '/llms.txt', '/llms-full.txt', '/rss.xml', '/og.png', '/favicon.svg']) {
  const { r } = await get(p);
  ok(r.status === 200, `${p} → 200 (${r.status})`);
}
const { t: robots } = await get('/robots.txt');
ok(/Sitemap:\s*https?:\/\//.test(robots), 'robots.txt aponta para o sitemap');
const { t: sm } = await get('/sitemap-0.xml');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok(locs.length > 0 && locs.every((l) => l.startsWith(new URL(robots.match(/Sitemap:\s*(\S+)/)[1]).origin)), `sitemap: ${locs.length} URLs, todas no domínio canônico`);
console.log(fails ? `\n${fails} falha(s)` : '\nTudo certo');
process.exit(fails ? 1 : 0);

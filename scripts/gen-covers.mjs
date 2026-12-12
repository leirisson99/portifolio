// Gera capas (diagramas de arquitetura) para projetos sem screenshot.
// Uso: node scripts/gen-covers.mjs   → public/projetos/<slug>-{1600,800}.webp
// Os rótulos vêm da descrição/stack de cada projeto em src/data/projects.ts.
import sharp from 'sharp';

const W = 1600, H = 1000, NW = 300, NH = 84;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// node: [id, cx, cy, label, sub?, accent?]
const specs = {
  'learning-studio': {
    nodes: [
      ['tema', 220, 330, 'Tema ou YouTube', 'o que estudar'],
      ['prof', 700, 330, 'Agente professor', 'Strands · OpenRouter', true],
      ['cenas', 1220, 150, 'Cenas em JSON', 'validadas com Zod'],
      ['vid', 1220, 330, 'Vídeo animado', 'HyperFrames · HTML/SVG'],
      ['quiz', 700, 570, 'Quiz em 5 níveis', 'reforço adaptativo'],
      ['db', 1220, 570, 'SQLite', 'Drizzle · cache'],
    ],
    edges: [['tema', 'prof'], ['prof', 'cenas'], ['cenas', 'vid'], ['prof', 'quiz'], ['quiz', 'db']],
  },
  cobracerta: {
    nodes: [
      ['web', 260, 200, 'Next.js', 'painel de cobrança'],
      ['api', 800, 200, 'Fastify API', 'DDD em camadas', true],
      ['db', 1340, 200, 'PostgreSQL', 'Prisma · multi-tenant'],
      ['q', 800, 400, 'BullMQ + Redis', 'filas de cobrança'],
      ['gw', 260, 600, 'Asaas · Santander', 'gateways de pagamento'],
      ['nf', 800, 600, 'NFS-e', 'emissão automática'],
      ['wa', 1340, 600, 'WhatsApp', 'lembretes'],
    ],
    edges: [['web', 'api'], ['api', 'db'], ['api', 'q'], ['q', 'gw'], ['q', 'nf'], ['q', 'wa']],
  },
  convoca: {
    nodes: [
      ['cand', 220, 330, 'Candidato', 'WhatsApp'],
      ['evo', 620, 330, 'Evolution API', 'mensagens'],
      ['ag', 1020, 330, 'Agente de IA', 'LangGraph · triagem', true],
      ['rec', 1380, 150, 'Recrutador', 'aprovados'],
      ['api', 1020, 570, 'Fastify API', 'vagas e candidatos'],
      ['db', 1380, 570, 'PostgreSQL', 'Prisma'],
    ],
    edges: [['cand', 'evo'], ['evo', 'ag'], ['ag', 'rec'], ['ag', 'api'], ['api', 'db']],
  },
  kabru: {
    nodes: [
      ['pdf', 150, 220, 'PDF do pedido', ''],
      ['parse', 520, 220, 'pdf-parse', 'texto extraído'],
      ['ai', 890, 220, 'OpenAI', 'extração de campos', true],
      ['web', 1280, 220, 'Next.js', 'revisão do pedido'],
      ['db', 1280, 470, 'PostgreSQL', 'Prisma'],
      ['sla', 890, 470, 'SLA · Financeiro', 'prazos e cobrança'],
      ['rbac', 520, 470, 'RBAC', 'acesso por perfil'],
    ],
    edges: [['pdf', 'parse'], ['parse', 'ai'], ['ai', 'web'], ['web', 'db'], ['web', 'sla'], ['web', 'rbac']],
  },
  grafy: {
    nodes: [
      ['cli', 220, 330, 'Cliente', 'briefing em conversa'],
      ['ag', 700, 330, 'Agente de IA', 'LangGraph · Anthropic API', true],
      ['q', 1220, 150, 'Orçamento', 'PDF e Excel'],
      ['b', 1220, 330, 'Brief técnico', 'XML para CorelDraw'],
      ['sm', 700, 570, 'Máquina de estados', 'fluxo do pedido'],
      ['db', 1220, 570, 'PostgreSQL', 'Prisma · multi-tenant'],
    ],
    edges: [['cli', 'ag'], ['ag', 'q'], ['ag', 'b'], ['ag', 'sm'], ['sm', 'db']],
  },
};

function svg({ nodes, edges }, initials) {
  const by = Object.fromEntries(nodes.map((n) => [n[0], n]));
  const dots = [];
  for (let x = 40; x < W; x += 64) for (let y = 40; y < H; y += 64) dots.push(`<circle cx="${x}" cy="${y}" r="1.4"/>`);
  const edge = ([a, b]) => {
    const A = by[a], B = by[b];
    let x1 = A[1], y1 = A[2], x2 = B[1], y2 = B[2];
    const dx = x2 - x1, dy = y2 - y1;
    if (Math.abs(dx) >= Math.abs(dy)) { x1 += Math.sign(dx) * NW / 2; x2 -= Math.sign(dx) * NW / 2; }
    else { y1 += Math.sign(dy) * NH / 2; y2 -= Math.sign(dy) * NH / 2; }
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const horiz = Math.abs(dx) >= Math.abs(dy) && dy === 0;
    const vert = Math.abs(dx) < Math.abs(dy) && dx === 0;
    const d = horiz || vert ? `M${x1} ${y1} L${x2} ${y2}`
      : Math.abs(dx) >= Math.abs(dy) ? `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` : `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
    return `<path d="${d}" fill="none" stroke="#fafafa" stroke-opacity=".38" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round" marker-end="url(#ar)"/>`;
  };
  const node = ([, cx, cy, label, sub, accent]) => `
    <rect x="${cx - NW / 2}" y="${cy - NH / 2}" width="${NW}" height="${NH}" rx="10" fill="#fafafa" fill-opacity="${accent ? 0.13 : 0.05}" stroke="#fafafa" stroke-opacity="${accent ? 0.7 : 0.3}" stroke-width="${accent ? 2.2 : 1.6}"/>
    <text x="${cx}" y="${cy + (sub ? -5 : 8)}" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="24" font-weight="700" fill="#fafafa">${esc(label)}</text>
    ${sub ? `<text x="${cx}" y="${cy + 24}" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="16" fill="#fafafa" fill-opacity=".6">${esc(sub)}</text>` : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#fafafa" stroke-opacity=".6" stroke-width="1.6"/></marker>
  <radialGradient id="g" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#1c1c1c"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g fill="#fafafa" fill-opacity=".1">${dots.join('')}</g>
  <text x="${W - 60}" y="${H - 70}" text-anchor="end" font-family="DejaVu Sans,Arial,sans-serif" font-weight="900" font-size="300" fill="#fafafa" fill-opacity=".05">${initials}</text>
  ${edges.map(edge).join('')}${nodes.map(node).join('')}
</svg>`;
}

const initials = { cobracerta: 'CC', convoca: 'CV', kabru: 'KB', grafy: 'GF', 'learning-studio': 'LS' };
const only = process.argv[2];
for (const [slug, spec] of Object.entries(specs)) {
  if (only && slug !== only) continue;
  const buf = Buffer.from(svg(spec, initials[slug]));
  await sharp(buf).webp({ quality: 82 }).toFile(`public/projetos/${slug}-1600.webp`);
  await sharp(buf).resize({ width: 800 }).webp({ quality: 82 }).toFile(`public/projetos/${slug}-800.webp`);
}
console.log('capas geradas');

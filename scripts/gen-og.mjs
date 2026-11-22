import sharp from 'sharp';
const svg = (w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0a0a0a"/>
<g fill="#fafafa" fill-opacity=".14">${Array.from({length:18*10},(_,i)=>`<circle cx="${(i%18)*68+30}" cy="${Math.floor(i/18)*68+30}" r="1.6"/>`).join('')}</g>
<text x="80" y="150" font-family="DejaVu Sans Mono,monospace" font-size="26" fill="#a1a1a1" letter-spacing="3">BACKEND DEVELOPER · IA APLICADA</text>
<text x="80" y="330" font-family="DejaVu Sans,Arial,sans-serif" font-weight="900" font-size="130" fill="#fafafa" letter-spacing="-5">LEIRISSON</text>
<text x="80" y="460" font-family="DejaVu Sans,Arial,sans-serif" font-weight="900" font-size="130" fill="#fafafa" letter-spacing="-5">SOUZA</text>
<text x="80" y="550" font-family="DejaVu Sans Mono,monospace" font-size="26" fill="#a1a1a1">LLMs · Agentes · RAG · MCP · Node.js · TypeScript</text>
</svg>`;
await sharp(Buffer.from(svg(1200,630))).png().toFile('public/og.png');
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0a0a0a"/><text x="32" y="45" text-anchor="middle" font-family="DejaVu Sans,Arial,sans-serif" font-weight="900" font-size="38" fill="#fafafa">L</text></svg>`)).png().toFile('public/apple-touch-icon.png');

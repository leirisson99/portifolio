import { projects } from '../data/projects';
import { projectPath } from '../data/paths';
import { faq } from '../data/seo';
import { SITE } from '../../astro.config.mjs';

export const GET = () => {
  const body = `# Leirisson Souza — conteúdo completo

Desenvolvedor Backend com foco em IA Aplicada. Contato: leirisson.ti@hotmail.com · https://www.linkedin.com/in/leirisson-souza · https://github.com/leirisson

## Stack
Backend: Node.js, Fastify, Java, Spring Boot, Python. IA e automação: LLMs, agentes de IA, LangChain, LangGraph, RAG, MCP, Whisper, n8n, Evolution API. Dados: PostgreSQL, Prisma, Redis, BullMQ, pgvector. Frontend: Next.js, React, TypeScript. Infra: Docker, Git, GitHub Actions.

## Trajetória
- 2016–2020: IFAM Campus Coari — Ensino Médio Integrado ao Técnico em Informática.
- 2019–2024: Suporte e infraestrutura de TI (UNOPAR, ParaísoNet, Grupo Bringel).
- 2021–2024: Tecnólogo em TI — Faculdade Wyden.
- 2024–2026: Desenvolvedor / Analista de Automação — ILHA Services (WhatsApp + n8n + LLM integrado ao GLPI; assistente processual sobre a API DataJud).
- 2025–2026: Pós-graduação em Engenharia de Software com foco em IA Aplicada — UNIPDS.
- Atualmente: produtos próprios (SaaS) e consultoria freelance em automação e IA.

## Projetos
${projects
  .map(
    (p) => `### ${p.pt.name} — ${p.pt.subtitle}
URL: ${SITE}${projectPath('pt', p.slug)}
${p.repo ? `Repositório: ${p.repo}\n` : ''}Tecnologias: ${p.tags.join(', ')}

${p.pt.intro}

${p.pt.points.map((x) => `- ${x}`).join('\n')}
`,
  )
  .join('\n')}
## Perguntas frequentes
${faq('pt').map(([q, a]) => `**${q}**\n${a}\n`).join('\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

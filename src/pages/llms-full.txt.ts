import { projects } from '../data/projects';
import { projectPath } from '../data/paths';
import { faq } from '../data/seo';
import { SITE } from '../../astro.config.mjs';
import { cities, cityPath, serviceFaq } from '../data/services';

export const GET = () => {
  const body = `# Leirisson Souza — conteúdo completo

Desenvolvedor Backend com foco em IA Aplicada. Contato: leirisson.ti@hotmail.com · https://www.linkedin.com/in/leirisson-souza · https://github.com/leirisson

## Serviço: consultoria e implantação de chatbots em Santa Catarina
Consultoria de TI para implantação de chatbots com IA e WhatsApp: diagnóstico do atendimento, desenho do fluxo, integração com ERP/CRM e acompanhamento. Atendimento remoto para todo o estado. Página: ${SITE}/consultoria-chatbot/
Cidades: ${cities.map((c) => `${c.name} (${SITE}${cityPath(c.slug)})`).join('; ')}.
${serviceFaq.map(([q, a]) => `- **${q}** ${a}`).join('\n')}

## Stack
Backend: Node.js, Fastify, Java, Spring Boot, Python. IA e automação: LLMs, agentes de IA, LangChain, LangGraph, RAG, MCP, Whisper, n8n, Evolution API. Dados: PostgreSQL, Prisma, Redis, BullMQ, pgvector. Frontend: Next.js, React, TypeScript. Infra: Docker, Git, GitHub Actions.

## Trajetória
- 2016–2020: IFAM Campus Coari — Ensino Médio Integrado ao Técnico em Informática.
- 2019–2025: Suporte, infraestrutura e automação de TI (UNOPAR, ParaísoNet, Grupo Bringel — de técnico a analista de sistemas; Power Automate, ERP).
- 2021–2024: Tecnólogo em TI — Faculdade Wyden.
- 2024–2026: Desenvolvedor / Analista de Automação — Compulab | C-LAB (Justiça Federal do Amazonas, SJAM): atendimento via WhatsApp + n8n + LLM integrado ao GLPI (abertura de chamados de horas para segundos); assistente processual sobre a API DataJud; ponto eletrônico; padronização de 100+ estações.
- 2025–2026: Pós-graduação em Engenharia de Software com foco em IA Aplicada — UNIPDS (concluída recentemente).
- Desde outubro de 2026: Desenvolvedor web — SCI Sistemas Contábeis (Blumenau, SC). Em paralelo, produtos próprios e estudo de fine-tuning (QLoRA) e MCP.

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

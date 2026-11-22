import { projects } from '../data/projects';
import { projectPath } from '../data/paths';
import { faq } from '../data/seo';
import { SITE } from '../../astro.config.mjs';

export const GET = () => {
  const body = `# Leirisson Souza

> Desenvolvedor Backend com foco em IA Aplicada (LLMs, agentes, RAG, MCP). Constrói APIs, automações e SaaS multi-tenant de ponta a ponta com Node.js, TypeScript, Python e Java/Spring. Consultor de TI freelance.

Site pessoal e portfólio. Disponível em português (${SITE}/) e inglês (${SITE}/en/). Contato: leirisson.ti@hotmail.com · LinkedIn: https://www.linkedin.com/in/leirisson-souza · GitHub: https://github.com/leirisson

## Páginas
- [Portfólio (PT)](${SITE}/): apresentação, stack, projetos, jornada e FAQ
- [Portfolio (EN)](${SITE}/en/): same content in English
- [Blog](${SITE}/blog/): notas técnicas sobre IA aplicada e backend
- [Versão completa deste arquivo](${SITE}/llms-full.txt)

## Projetos
${projects.map((p) => `- [${p.pt.name}](${SITE}${projectPath('pt', p.slug)}): ${p.pt.subtitle}. ${p.pt.desc}`).join('\n')}

## Perguntas frequentes
${faq('pt').map(([q, a]) => `- **${q}** ${a}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

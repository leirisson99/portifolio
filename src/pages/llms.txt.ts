import { projects } from '../data/projects';
import { projectPath } from '../data/paths';
import { faq } from '../data/seo';
import { SITE } from '../../astro.config.mjs';
import { cities, cityPath } from '../data/services';

export const GET = () => {
  const body = `# Leirisson Souza

> Desenvolvedor Backend com foco em IA Aplicada (LLMs, agentes, RAG, MCP). Constrói APIs, automações e SaaS multi-tenant de ponta a ponta com Node.js, TypeScript, Python e Java/Spring. Consultor de TI freelance: implantação de chatbots com IA e WhatsApp para empresas de Santa Catarina (atendimento remoto).

Site pessoal e portfólio. Disponível em português (${SITE}/) e inglês (${SITE}/en/). Contato: leirisson.ti@hotmail.com · LinkedIn: https://www.linkedin.com/in/leirisson-souza · GitHub: https://github.com/leirisson

## Páginas
- [Portfólio (PT)](${SITE}/): apresentação, stack, projetos, jornada e FAQ
- [Portfolio (EN)](${SITE}/en/): same content in English
- [Consultoria de chatbot em Santa Catarina](${SITE}/consultoria-chatbot/): implantação de chatbots com IA e WhatsApp, atendimento remoto
${cities.map((c) => `- [Chatbot em ${c.name}](${SITE}${cityPath(c.slug)}): casos de uso para ${c.sectors.slice(0, 3).join(', ')}`).join('\n')}
- [Blog](${SITE}/blog/): notas técnicas sobre IA aplicada e backend
- [Versão completa deste arquivo](${SITE}/llms-full.txt)

## Projetos
${projects.map((p) => `- [${p.pt.name}](${SITE}${projectPath('pt', p.slug)}): ${p.pt.subtitle}. ${p.pt.desc}`).join('\n')}

## Perguntas frequentes
${faq('pt').map(([q, a]) => `- **${q}** ${a}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

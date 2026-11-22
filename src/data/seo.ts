import { SITE } from '../../astro.config.mjs';
import type { Lang } from './projects';

const url = (lang: Lang) => (lang === 'en' ? `${SITE}/en/` : `${SITE}/`);

export const personLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Leirisson Souza',
  url: url(lang),
  image: `${SITE}/images/perfil1-web.jpg`,
  email: 'mailto:leirisson.ti@hotmail.com',
  jobTitle: lang === 'en' ? 'Backend Developer & Applied AI' : 'Desenvolvedor Backend & IA Aplicada',
  description:
    lang === 'en'
      ? 'Backend developer focused on Applied AI: LLMs, agents, RAG and MCP. Builds APIs, automations and multi-tenant SaaS end to end.'
      : 'Desenvolvedor backend com foco em IA Aplicada: LLMs, agentes, RAG e MCP. Constrói APIs, automações e SaaS multi-tenant de ponta a ponta.',
  knowsAbout: ['Backend', 'Node.js', 'TypeScript', 'Python', 'Java', 'Spring Boot', 'Fastify', 'PostgreSQL', 'LLMs', 'AI Agents', 'RAG', 'MCP', 'LangGraph', 'n8n'],
  sameAs: ['https://www.linkedin.com/in/leirisson-souza', 'https://github.com/leirisson'],
});

export const websiteLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Leirisson Souza',
  url: SITE + '/',
  inLanguage: lang === 'en' ? 'en' : 'pt-BR',
  publisher: { '@id': `${SITE}/#person` },
});

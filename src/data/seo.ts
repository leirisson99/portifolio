import { SITE } from '../../astro.config.mjs';
import type { Lang } from './projects';

const url = (lang: Lang) => (lang === 'en' ? `${SITE}/en/` : `${SITE}/`);

export const personLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Leirisson Souza',
  url: url(lang),
  image: `${SITE}/images/perfil1-520.webp`,
  email: 'mailto:leirisson.ti@hotmail.com',
  jobTitle: lang === 'en' ? 'Backend Developer & Applied AI' : 'Desenvolvedor Backend & IA Aplicada',
  description:
    lang === 'en'
      ? 'Backend developer focused on Applied AI: LLMs, agents, RAG and MCP. Builds APIs, automations and multi-tenant SaaS end to end.'
      : 'Desenvolvedor backend com foco em IA Aplicada: LLMs, agentes, RAG e MCP. Constrói APIs, automações e SaaS multi-tenant de ponta a ponta.',
  knowsAbout: ['Backend', 'Hexagonal architecture', 'Test-driven development', 'AWS S3', 'Node.js', 'TypeScript', 'Python', 'Java', 'Spring Boot', 'Fastify', 'PostgreSQL', 'LLMs', 'AI Agents', 'RAG', 'MCP', 'LangGraph', 'n8n'],
  worksFor: { '@type': 'Organization', name: 'SCI Sistemas Contábeis' },
  address: { '@type': 'PostalAddress', addressLocality: 'Blumenau', addressRegion: 'SC', addressCountry: 'BR' },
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

export const faq = (lang: Lang) =>
  lang === 'en'
    ? [
        ['What kind of projects do you take on?', 'Backend and API development, automations (n8n, WhatsApp integrations), systems that use LLMs, AI agents and RAG, and multi-tenant SaaS built end to end. I also offer automation and AI consulting for small businesses.'],
        ['What is your technology stack?', 'Node.js, TypeScript and Fastify with Prisma on PostgreSQL as my main backend stack; Python and Java/Spring Boot as well. For AI I use LangGraph, LangChain, RAG with pgvector, Whisper and the Model Context Protocol (MCP). On the frontend, Next.js and React. Docker and GitHub Actions for delivery.'],
        ['Have you used AI in production?', 'Yes. At the Federal Court of Amazonas (SJAM) I built intelligent WhatsApp support with n8n and an LLM integrated with GLPI, which cut ticket opening time from hours to seconds, and a case-tracking assistant on the DataJud API with AI-generated summaries. My own products, such as Convoca, Gráfy and VoxMaster, use LLM agents orchestrated with LangGraph.'],
        ['What is your background?', 'I started in IT support and infrastructure (five years), then moved into software development: technical degree in IT from IFAM, IT degree at Faculdade Wyden, and a postgraduate degree in Software Engineering focused on Applied AI at UNIPDS (recently completed).'],
        ['Are you available for new work?', 'Yes. I am open to new projects, backend/AI roles and automation consulting. I reply within 24 hours; WhatsApp is usually faster.'],
      ]
    : [
        ['Que tipo de projeto você atende?', 'Desenvolvimento de backend e APIs, automações (n8n, integrações com WhatsApp), sistemas que usam LLMs, agentes de IA e RAG, e SaaS multi-tenant de ponta a ponta. Também ofereço consultoria em automação e IA para pequenos negócios.'],
        ['Qual é a sua stack?', 'Node.js, TypeScript e Fastify com Prisma sobre PostgreSQL como stack principal de backend; também Python e Java/Spring Boot. Em IA uso LangGraph, LangChain, RAG com pgvector, Whisper e Model Context Protocol (MCP). No frontend, Next.js e React. Docker e GitHub Actions para entrega.'],
        ['Você já usou IA em produção?', 'Sim. Na Justiça Federal do Amazonas (SJAM) construí atendimento inteligente via WhatsApp com n8n e LLM integrado ao GLPI, que reduziu a abertura de chamados de horas para segundos, e um assistente processual sobre a API DataJud com resumos gerados por IA. Meus produtos próprios, como Convoca, Gráfy e VoxMaster, usam agentes de LLM orquestrados com LangGraph.'],
        ['Qual é a sua formação?', 'Comecei em suporte e infraestrutura de TI (cinco anos) e migrei para desenvolvimento de software: técnico em Informática no IFAM, Tecnólogo em TI na Faculdade Wyden e pós-graduação em Engenharia de Software com foco em IA Aplicada na UNIPDS (concluída recentemente).'],
        ['Você está disponível para novos trabalhos?', 'Sim. Estou aberto a novos projetos, vagas backend/IA e consultoria em automação. Respondo em até 24h; o WhatsApp costuma ser mais rápido.'],
      ];

export const faqLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: lang === 'en' ? 'en' : 'pt-BR',
  mainEntity: faq(lang).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

import type { Project } from './projects';
import { projectPath } from './paths';

export const projectLd = (p: Project, lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${SITE}${projectPath(lang, p.slug)}#project`,
  name: p[lang].name,
  alternateName: p[lang].subtitle,
  description: p[lang].intro,
  url: `${SITE}${projectPath(lang, p.slug)}`,
  inLanguage: lang === 'en' ? 'en' : 'pt-BR',
  author: { '@id': `${SITE}/#person` },
  keywords: p.tags.join(', '),
  ...(p.image ? { image: `${SITE}${p.image}-1600.webp` } : {}),
  ...(p.repo ? { codeRepository: p.repo, sameAs: [p.repo] } : {}),
});

export const breadcrumbLd = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path}` })),
});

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
  jobTitle: lang === 'en' ? 'Full-Stack Developer & Applied AI' : 'Desenvolvedor Full Stack & IA Aplicada',
  description:
    lang === 'en'
      ? 'Full-stack developer focused on Applied AI. Stabilization, support and consulting for AI-built (vibe-coded) systems: security, backups, deploy and monitoring to run 24/7, plus AI agents with guardrails. Based in Blumenau/SC, serving clients remotely across Brazil.'
      : 'Desenvolvedor full stack com foco em IA Aplicada. Estabilização, suporte e consultoria para sistemas feitos com IA (vibe code): segurança, backup, deploy e monitoramento 24/7, e agentes de IA com guardrails. Base em Blumenau/SC, atendimento remoto para todo o Brasil.',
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
        ['What do you do for AI-built (vibe-coded) systems?', 'I stabilize and support systems built with AI/vibe code: security and data-leak audit, backups, deploy and monitoring to run 24/7, and continuous improvements — without rebuilding what already works. I also consult for those about to build with vibe code, so the architecture is right from day one.'],
        ['How much does it cost?', 'The first step is a free 30-minute diagnosis: you get the 3 biggest risks in your system and the fix plan. The proposal, with fixed scope and timeline, comes after the diagnosis — no guessed price before seeing the system.'],
        ['Do I need to rebuild my system?', 'Usually not. Most vibe-coded systems need targeted fixes — security, backups, deploy, monitoring and guardrails for the AI agent — not a rewrite. The diagnosis shows exactly where your system stands.'],
        ['Do you serve clients outside Santa Catarina?', 'Yes. I am based in Blumenau/SC and serve clients remotely across Brazil, with video meetings and support over WhatsApp.'],
        ['Have you used AI in production?', 'Yes. At the Federal Court of Amazonas (SJAM) I built intelligent WhatsApp support with n8n and an LLM integrated with GLPI, which cut ticket opening time from hours to seconds, and a case-tracking assistant on the DataJud API with AI-generated summaries.'],
        ['What is your background?', 'Full-stack developer with a degree in Systems Analysis and Development and a postgraduate degree in progress in Software Engineering with Applied AI (UNIPDS/Anhanguera). Experience as a programmer and in IT support and infrastructure — I know how to build the system and what happens when it breaks in production.'],
      ]
    : [
        ['O que você faz por sistemas feitos com IA (vibe code)?', 'Estabilizo e dou suporte a sistemas construídos com IA/vibe code: auditoria de segurança e vazamento de dados, backup, deploy e monitoramento para rodar 24/7, e melhorias contínuas — sem reconstruir o que já funciona. Também presto consultoria para quem ainda vai construir com vibe code, para a arquitetura nascer certa.'],
        ['Quanto custa?', 'O primeiro passo é o diagnóstico gratuito de 30 minutos: você sai com os 3 maiores riscos do seu sistema e o plano de correção. A proposta, com escopo e prazo fechados, vem depois do diagnóstico — sem preço chutado antes de ver o sistema.'],
        ['Preciso refazer meu sistema?', 'Normalmente não. A maioria dos sistemas vibe-coded precisa de correções pontuais — segurança, backup, deploy, monitoramento e guardrails para o agente de IA — e não de uma reescrita. O diagnóstico mostra exatamente onde o seu sistema está.'],
        ['Você atende fora de Santa Catarina?', 'Sim. Minha base é Blumenau/SC e atendo remotamente todo o Brasil, com reuniões por vídeo e suporte pelo WhatsApp.'],
        ['Você já usou IA em produção?', 'Sim. Na Justiça Federal do Amazonas (SJAM) construí atendimento inteligente via WhatsApp com n8n e LLM integrado ao GLPI, que reduziu a abertura de chamados de horas para segundos, e um assistente processual sobre a API DataJud com resumos gerados por IA.'],
        ['Qual é a sua formação?', 'Desenvolvedor full stack, formado em Análise e Desenvolvimento de Sistemas e pós-graduando em Engenharia de Software com IA Aplicada (UNIPDS/Anhanguera). Experiência como programador e em suporte/infraestrutura de TI: sei construir o sistema e sei o que acontece quando ele quebra em produção.'],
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

import { cities, cityPath, SERVICE_PATH } from './services';

const scCity = (name: string) => ({ '@type': 'City', name, containedInPlace: { '@type': 'AdministrativeArea', name: 'Santa Catarina' } });

/** Serviço de consultoria em chatbots. Sem `city`: página principal; com `city`: página local. */
export const serviceLd = (city?: { slug: string; name: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}${city ? cityPath(city.slug) : SERVICE_PATH}#service`,
  name: city ? `Consultoria e implantação de chatbot em ${city.name}` : 'Consultoria e implantação de chatbots — atendimento remoto para todo o Brasil',
  serviceType: 'Consultoria de TI: implantação de chatbots e automação de atendimento',
  description:
    'Consultoria de TI para implantação de chatbots com IA e WhatsApp: diagnóstico, desenho do fluxo, integração com ERP/CRM, implementação e acompanhamento. Base em Blumenau/SC, atendimento remoto para empresas de todo o Brasil.',
  url: `${SITE}${city ? cityPath(city.slug) : SERVICE_PATH}`,
  inLanguage: 'pt-BR',
  provider: { '@id': `${SITE}/#person` },
  areaServed: city ? [scCity(city.name)] : [{ '@type': 'Country', name: 'Brasil' }, { '@type': 'AdministrativeArea', name: 'Santa Catarina' }, ...cities.map((c) => scCity(c.name))],
  address: { '@type': 'PostalAddress', addressLocality: 'Blumenau', addressRegion: 'SC', addressCountry: 'BR' },
  availableLanguage: ['pt-BR', 'en'],
});

export const faqLdFrom = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'pt-BR',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

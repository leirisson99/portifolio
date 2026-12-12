export type Lang = 'pt' | 'en';

export interface ProjectText {
  name: string;
  subtitle: string;
  /** Descrição curta usada no card */
  desc: string;
  intro: string;
  points: string[];
}

export interface GalleryShot {
  /** Caminho-base em /public sem sufixo, como em `image` */
  image: string;
  pt: string;
  en: string;
}

export interface Project {
  slug: string;
  /** Caminho-base em /public sem sufixo (gera -800.webp/-1600.webp); null = placeholder */
  image: string | null;
  /** 'diagram' = capa gerada (scripts/gen-covers.mjs); troque por 'screenshot' ao usar print real */
  cover: 'screenshot' | 'diagram';
  initials: string;
  repo: string | null;
  /** Stack curta exibida no card */
  cardTag: string;
  tags: string[];
  /** Prints extras, mostrados na página do projeto com legenda (também serve de alt) */
  gallery?: GalleryShot[];
  pt: ProjectText;
  en: ProjectText;
}

export const projects: Project[] = [
  {
    slug: 'learning-studio',
    image: '/projetos/learning-studio',
    cover: 'screenshot',
    initials: 'LS',
    repo: null,
    cardTag: 'Next.js · TypeScript · Strands Agents · SQLite',
    tags: ['Next.js', 'TypeScript', 'Strands Agents', 'OpenRouter', 'Drizzle', 'SQLite', 'Zod', 'Vitest', 'Playwright'],
    gallery: [
      { image: '/projetos/learning-studio-inicio', pt: 'Início: o tema ou o link do YouTube, o tamanho da trilha e as trilhas já criadas.', en: 'Home: the topic or YouTube link, the track size, and the tracks already created.' },
      { image: '/projetos/learning-studio-trilha', pt: 'Trilha: os tópicos em ordem, com pré-requisitos, progresso e o próximo a estudar.', en: 'Track: the topics in order, with prerequisites, progress, and the next one to study.' },
      { image: '/projetos/learning-studio-acerto', pt: 'Acertou: o nível sobe de 1 para 2 e o vídeo segue de onde parou.', en: 'Correct answer: the level goes from 1 to 2 and the video resumes where it paused.' },
    ],
    pt: {
      name: 'Learning Studio',
      subtitle: 'Estudo em mini-vídeos com um agente professor',
      desc: 'Estúdio de estudos em que um agente professor transforma um tema difícil em mini-vídeos animados, com perguntas e reforço adaptativo.',
      intro:
        'A pessoa informa um tema (ou um vídeo do YouTube) e o professor monta a trilha, escreve o roteiro em cenas e renderiza vídeos curtos com rabiscos animados. O vídeo pausa em perguntas ligadas às cenas; quem acerta sobe de nível, quem erra recebe reforço pelo caminho mais barato: rever a cena, ver um trecho novo ou, só com pedido e confirmação, um vídeo novo. O objetivo é aprender sem conteúdo massante.',
      points: [
        'Agente professor com Strands Agents SDK e modelos via OpenRouter, escolhidos por papel (professor, cenas, avaliação) em configuração.',
        'Cenas são dados JSON validados por Zod e renderizadas em HTML/SVG animado (HyperFrames): o modelo nunca escreve HTML livre. Resposta inválida tem nova tentativa limitada.',
        'Quiz de 5 níveis, do fácil ao difícil, com perguntas ligadas às cenas e escada de reforço que controla o custo de cada correção.',
        'Trilha a partir de um vídeo do YouTube: lê título, capítulos e legendas e gera uma aula por trecho, fiel ao conteúdo, com link de volta ao vídeo.',
        'Desafios de código nas aulas, executados em Docker, com revisão da solução pelo professor.',
        'Skills do professor em arquivos de texto, que só podem usar as ferramentas declaradas. Vídeos ficam em cache, um por tópico.',
        'Clean Architecture em camadas com portas injetadas, desenvolvimento com TDD (Vitest), banco com Drizzle + SQLite e testes de navegador no player.',
      ],
    },
    en: {
      name: 'Learning Studio',
      subtitle: 'Studying through Mini-Videos with a Teacher Agent',
      desc: 'A study studio where a teacher agent turns a hard topic into animated mini-videos with questions and adaptive reinforcement.',
      intro:
        'The user gives a topic (or a YouTube video) and the teacher builds the track, writes the script as scenes, and renders short videos with animated doodles. The video pauses on questions tied to the scenes; correct answers level up, wrong ones get reinforcement through the cheapest path first: replay the scene, watch a new excerpt, or, only on request and confirmation, a brand new video. The goal is to learn without heavy, tedious content.',
      points: [
        'Teacher agent built on the Strands Agents SDK, with models via OpenRouter chosen per role (teacher, scenes, grading) in configuration.',
        'Scenes are JSON data validated by Zod and rendered as animated HTML/SVG (HyperFrames): the model never writes free-form HTML. Invalid output gets a bounded retry.',
        'Five-level quiz, from easy to hard, with questions tied to scenes and a reinforcement ladder that controls the cost of each correction.',
        'Tracks built from a YouTube video: reads the title, chapters, and captions and generates one lesson per part, faithful to the content, with a link back to the video.',
        'In-lesson code challenges run in Docker, with the solution reviewed by the teacher.',
        'Teacher skills as plain text files that can only use the tools they declare. Videos are cached, one per topic.',
        'Layered Clean Architecture with injected ports, TDD with Vitest, Drizzle + SQLite for storage, and real-browser tests for the player.',
      ],
    },
  },
  {
    slug: 'printhelp',
    image: '/projetos/printhelp',
    cover: 'screenshot',
    initials: 'PH',
    repo: 'https://github.com/leirisson99/printHelp',
    cardTag: 'Electron · TypeScript · React · Claude',
    tags: ['Electron', 'TypeScript', 'React', 'Claude', 'OpenRouter', 'Zod', 'Vite', 'Vitest'],
    pt: {
      name: 'PrintHelp',
      subtitle: 'Suporte com IA a partir de um Print',
      desc: 'App de desktop em que a pessoa captura a tela com o erro, esconde o que é sigiloso e conversa com um assistente de IA sobre o problema.',
      intro:
        'Prova de conceito de um assistente de suporte: em vez de descrever o erro por mensagem, a pessoa captura a tela, marca o problema, pixela os dados sigilosos e pede ajuda. A IA lê a imagem e conversa sobre o que viu. Hoje funciona no Ubuntu (Wayland); a captura de área no Windows ainda está por fazer.',
      points: [
        'Captura no Linux Wayland pelo XDG Desktop Portal (D-Bus), com ícone na bandeja, atalho global e linha de comando.',
        'Editor com setas, formas, texto, passos numerados e pixelado: a imagem enviada é a editada, nunca a original.',
        'Leitura da tela por modelo com visão (Claude, via OpenRouter), com saída estruturada validada por Zod e apenas provedores sem retenção nem coleta de dados.',
        'Assistente instruído a não inventar menus nem passos e a dizer quando não sabe, com encaminhamento opcional para o suporte humano.',
        'Integração opcional com uma API própria de busca em materiais: resposta em stream, passo a passo, FAQ e vídeo no momento que responde à pergunta.',
        'Electron com sandbox, contextIsolation e IPC tipado; testes automatizados com Vitest no app e no serviço.',
      ],
    },
    en: {
      name: 'PrintHelp',
      subtitle: 'AI Support Starting from a Screenshot',
      desc: 'Desktop app where users capture the screen showing the error, hide anything sensitive, and chat with an AI assistant about the problem.',
      intro:
        'A proof of concept for a support assistant: instead of describing the error in a message, the user captures the screen, marks the problem, pixelates sensitive data, and asks for help. The AI reads the image and talks about what it saw. It currently runs on Ubuntu (Wayland); area capture on Windows is still to be built.',
      points: [
        'Screen capture on Linux Wayland through the XDG Desktop Portal (D-Bus), with a tray icon, global shortcut, and command line.',
        'Editor with arrows, shapes, text, numbered steps, and pixelation: the edited image is what gets sent, never the original.',
        'Screen reading by a vision model (Claude, via OpenRouter), with Zod-validated structured output and only providers that neither retain nor collect data.',
        'An assistant instructed not to invent menus or steps and to say when it does not know, with optional handoff to human support.',
        'Optional integration with a custom search API over support material: streamed answers, step-by-step guides, FAQ, and the video at the moment that answers the question.',
        'Electron with sandbox, contextIsolation, and typed IPC; automated Vitest tests for both the app and the service.',
      ],
    },
  },
  {
    slug: 'showing',
    image: '/projetos/showing',
    cover: 'screenshot',
    initials: 'SH',
    repo: null,
    cardTag: 'Next.js · TypeScript · Strands Agents · PostgreSQL',
    tags: ['Next.js', 'TypeScript', 'Strands Agents', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'shadcn/ui', 'Auth.js'],
    pt: {
      name: 'Showing',
      subtitle: 'Página de Imóvel com Atendente de IA',
      desc: 'Página exclusiva para cada imóvel com um atendente de IA que tira dúvidas, qualifica o comprador e agenda a visita.',
      intro:
        'POC para corretores de imóveis: o corretor cadastra o imóvel, a plataforma gera uma página pública exclusiva e um atendente de IA conversa com o comprador numa bolha de chat, qualifica o interessado e agenda a visita. O corretor recebe o resumo por e-mail e acompanha tudo num painel. Desenhada para validar, com corretores de Blumenau, se o fluxo gera visitas agendadas.',
      points: [
        'Atendente que responde somente com a ficha do imóvel: o que não está nela é transferido ao corretor, sem inventar preço ou condição, sem negociar e só agendando em horários reais da agenda.',
        'Agente com Strands Agents SDK (tools validadas com Zod e streaming), criado a cada requisição com o histórico carregado do banco, sem estado em memória.',
        'LGPD desde o início: o consentimento do comprador é gravado pelo servidor, nunca pelo modelo; os dados pessoais só aparecem para o corretor dono do imóvel e as conversas são anonimizadas após o prazo de guarda.',
        'Página pública renderizada no servidor, com metadados, dados estruturados (JSON-LD) e imagens otimizadas; a bolha de chat carrega depois, sem afetar desempenho nem SEO.',
        'Painel do corretor com métricas, visitas, conversas e clientes, e painel de administração com o gasto de IA por tipo e por corretor.',
        'Next.js (App Router) + TypeScript estrito, Prisma sobre PostgreSQL, Auth.js com link mágico por e-mail, Tailwind e shadcn/ui.',
      ],
    },
    en: {
      name: 'Showing',
      subtitle: 'Property Page with an AI Assistant',
      desc: 'A dedicated page for each property, with an AI assistant that answers questions, qualifies the buyer, and books the viewing.',
      intro:
        'A proof of concept for real estate agents: the agent registers a property, the platform generates an exclusive public page, and an AI assistant chats with the buyer in a chat bubble, qualifies the lead, and books the viewing. The agent gets a summary by email and follows everything in a dashboard. Designed to validate, with agents in Blumenau, whether the flow turns into scheduled viewings.',
      points: [
        "An assistant that answers only from the property's data sheet: anything missing is handed off to the agent, with no invented prices or terms, no price negotiation, and bookings only in real calendar slots.",
        'Agent built with the Strands Agents SDK (Zod-validated tools and streaming), created per request with history loaded from the database, with no in-memory state.',
        'Privacy (LGPD) from day one: buyer consent is recorded by the server, never by the model; personal data is visible only to the property owner and conversations are anonymized after the retention period.',
        'Server-rendered public page with metadata, structured data (JSON-LD), and optimized images; the chat bubble loads afterwards, without affecting performance or SEO.',
        'Agent dashboard with metrics, viewings, conversations, and clients, plus an admin dashboard with AI spend by type and by agent.',
        'Next.js (App Router) + strict TypeScript, Prisma on PostgreSQL, Auth.js with email magic links, Tailwind and shadcn/ui.',
      ],
    },
  },
  {
    slug: 'cobracerta',
    image: '/projetos/cobracerta',
    cover: 'diagram',
    initials: 'CC',
    repo: 'https://github.com/leirisson/sistema-cobranca',
    cardTag: 'Node.js · Fastify · Prisma · PostgreSQL · BullMQ',
    tags: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Next.js'],
    pt: {
      name: 'CobraCerta',
      subtitle: 'Cobrança Recorrente & Faturamento',
      desc: 'SaaS multi-tenant de cobrança recorrente — faturamento, gateways de pagamento, NFS-e e lembretes por WhatsApp.',
      intro:
        'SaaS multi-tenant de cobrança recorrente e faturamento que automatiza todo o ciclo financeiro: emissão de cobranças, integração com gateways de pagamento, emissão de NFS-e e disparo de lembretes por WhatsApp.',
      points: [
        'Integração com os gateways de pagamento Asaas e Santander para emissão e conciliação de cobranças.',
        'Emissão automática de NFS-e e disparo de lembretes de cobrança via WhatsApp.',
        'Desenvolvido com Spec-Driven Development e arquitetura DDD em camadas.',
        'Backend em Node.js/TypeScript com Fastify, Prisma sobre PostgreSQL, filas com BullMQ e Redis.',
        'Frontend em Next.js para gestão do ciclo de cobrança.',
      ],
    },
    en: {
      name: 'CobraCerta',
      subtitle: 'Recurring Billing & Invoicing',
      desc: 'Multi-tenant recurring billing SaaS — invoicing, payment gateways, e-invoices, and WhatsApp reminders.',
      intro:
        'Multi-tenant recurring billing and invoicing SaaS that automates the entire financial cycle: invoice issuance, payment gateway integration, e-invoice (NFS-e) generation, and WhatsApp reminders.',
      points: [
        'Integrates with the Asaas and Santander payment gateways for invoice issuance and reconciliation.',
        'Automatic e-invoice (NFS-e) generation and WhatsApp payment reminders.',
        'Built with Spec-Driven Development and a layered DDD architecture.',
        'Backend in Node.js/TypeScript with Fastify, Prisma on PostgreSQL, queues with BullMQ and Redis.',
        'Frontend in Next.js for managing the billing cycle.',
      ],
    },
  },
  {
    slug: 'convoca',
    image: '/projetos/convoca',
    cover: 'diagram',
    initials: 'CV',
    repo: 'https://github.com/leirisson/rh_inteligente',
    cardTag: 'Node.js · Fastify · LangGraph · Evolution API',
    tags: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'LangGraph', 'Evolution API'],
    pt: {
      name: 'Convoca',
      subtitle: 'Recrutamento com Agente de IA',
      desc: 'Plataforma de recrutamento que inverte a busca de emprego — um agente de IA contata candidatos no WhatsApp e faz a triagem.',
      intro:
        'Plataforma de recrutamento que inverte a busca de emprego: um agente de IA contata candidatos por WhatsApp quando surgem vagas compatíveis, conduz a triagem em conversa natural e encaminha os aprovados ao recrutador.',
      points: [
        'Orquestração do fluxo de triagem via LangGraph, integrada à Evolution API para conversas no WhatsApp.',
        'Contato proativo com candidatos assim que surgem vagas compatíveis com o perfil.',
        'Triagem conduzida em linguagem natural, sem formulários tradicionais.',
        'Encaminhamento automático dos candidatos aprovados ao recrutador responsável.',
        'Backend em Node.js/TypeScript com Fastify e Prisma sobre PostgreSQL.',
      ],
    },
    en: {
      name: 'Convoca',
      subtitle: 'AI-Agent Recruitment',
      desc: 'Recruitment platform that flips the job search — an AI agent contacts candidates on WhatsApp and screens them.',
      intro:
        'Recruitment platform that flips the job search around: an AI agent contacts candidates on WhatsApp when a matching role opens up, screens them in natural conversation, and forwards approved candidates to the recruiter.',
      points: [
        'Screening flow orchestrated with LangGraph, integrated with the Evolution API for WhatsApp conversations.',
        'Proactive outreach to candidates as soon as a matching role opens up.',
        'Screening conducted in natural language, with no traditional forms.',
        'Automatic handoff of approved candidates to the responsible recruiter.',
        'Backend in Node.js/TypeScript with Fastify and Prisma on PostgreSQL.',
      ],
    },
  },
  {
    slug: 'sgi',
    image: '/projetos/sgi',
    cover: 'screenshot',
    initials: 'SG',
    repo: 'https://github.com/leirisson/sistema-de-documentacao',
    cardTag: 'Node.js · Fastify · Prisma · PostgreSQL',
    tags: ['Node.js', 'Fastify', 'Prisma', 'PostgreSQL', 'Next.js 16', 'React 19', 'Radix UI', 'Playwright'],
    pt: {
      name: 'SGI',
      subtitle: 'Sistema de Gestão de Licenças',
      desc: 'Plataforma SaaS multi-tenant para controlar licenças, alvarás e documentos com alertas de vencimento.',
      intro:
        'Plataforma SaaS multi-tenant para empresas que precisam controlar licenças, alvarás e documentos obrigatórios sem depender de planilhas.',
      points: [
        'Centraliza o cadastro de empresas, controle de licenças com status e histórico de renovação, upload e organização de documentos por pasta/área responsável.',
        'Dispara alertas automáticos por e-mail antes de vencimentos, evitando o risco de uma empresa operar com licença vencida.',
        'Backend em Node.js/TypeScript com Fastify e Prisma sobre PostgreSQL, em camadas (domain → application → infrastructure → HTTP), com JWT, RBAC por grupos de acesso e isolamento por tenant.',
        'Frontend em Next.js 16 + React 19, componentes Radix UI e Tailwind, com design system próprio (paleta, tipografia e tokens documentados).',
        'Construído com Spec Driven Development: cada módulo nasce de uma spec de regras de negócio antes do código, com testes unitários, de integração e E2E (Vitest + Playwright) derivados da especificação.',
      ],
    },
    en: {
      name: 'SGI',
      subtitle: 'License Management System',
      desc: 'Multi-tenant SaaS platform to manage licenses, permits, and documents with expiration alerts.',
      intro:
        'Multi-tenant SaaS platform for companies that need to track licenses, permits, and mandatory documents without relying on spreadsheets.',
      points: [
        'Centralizes company records, license tracking with status and renewal history, and document upload/organization by folder/responsible area.',
        'Sends automatic email alerts before expiration dates, preventing the risk of a company operating with an expired license.',
        'Backend in Node.js/TypeScript with Fastify and Prisma on PostgreSQL, in layers (domain → application → infrastructure → HTTP), with JWT, group-based RBAC, and per-tenant isolation.',
        'Frontend in Next.js 16 + React 19, Radix UI components and Tailwind, with its own design system (documented palette, typography, and tokens).',
        'Built with Spec Driven Development: every module starts from a business-rules spec before any code, with unit, integration, and E2E tests (Vitest + Playwright) derived from the specification.',
      ],
    },
  },
  {
    slug: 'kabru',
    image: '/projetos/kabru',
    cover: 'diagram',
    initials: 'KB',
    repo: 'https://github.com/leirisson/kabru-sistema',
    cardTag: 'Next.js · Prisma · PostgreSQL · OpenAI',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'OpenAI', 'pdf-parse', 'Docker'],
    pt: {
      name: 'Kabru',
      subtitle: 'Gestão de Pedidos com IA',
      desc: 'Sistema interno de gestão de pedidos que usa IA para extrair dados de PDFs, eliminando a digitação manual.',
      intro: 'Sistema interno de gestão de pedidos que usa IA para extrair dados diretamente de PDFs, eliminando a digitação manual.',
      points: [
        'Extração automática de dados de pedidos a partir de PDFs usando IA (OpenAI + pdf-parse).',
        'Acompanhamento de cada pedido com controle de prazos (SLA).',
        'Módulo financeiro integrado ao fluxo de pedidos.',
        'Controle de acesso RBAC granular por perfil de usuário.',
        'Stack em Next.js/TypeScript, Prisma sobre PostgreSQL, containerizado com Docker.',
      ],
    },
    en: {
      name: 'Kabru',
      subtitle: 'AI-Powered Order Management',
      desc: 'Internal order-management system that uses AI to extract data straight from PDFs, eliminating manual entry.',
      intro: 'Internal order-management system that uses AI to extract data directly from PDFs, eliminating manual data entry.',
      points: [
        'Automatic extraction of order data from PDFs using AI (OpenAI + pdf-parse).',
        'Tracks every order with SLA-based deadline control.',
        'Financial module integrated into the order flow.',
        'Granular RBAC access control by user role.',
        'Stack in Next.js/TypeScript, Prisma on PostgreSQL, containerized with Docker.',
      ],
    },
  },
  {
    slug: 'grafy',
    image: '/projetos/grafy',
    cover: 'diagram',
    initials: 'GF',
    repo: 'https://github.com/leirisson/Gr-fy',
    cardTag: 'Node.js · Fastify · LangGraph · Anthropic API',
    tags: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'LangGraph', 'Anthropic API'],
    pt: {
      name: 'Gráfy',
      subtitle: 'Orçamentos Automatizados para Gráficas',
      desc: 'SaaS multi-tenant para gráficas que automatiza orçamentos e briefings de ponta a ponta com um agente de IA.',
      intro:
        'SaaS multi-tenant para gráficas que automatiza orçamentos e briefings de ponta a ponta. Um agente de IA conversa com o cliente, calcula preços em tempo real e gera automaticamente o orçamento e o brief técnico.',
      points: [
        'Agente de IA conversa com o cliente, calcula preços em tempo real e gera o orçamento em PDF e Excel.',
        'Geração automática do brief técnico em XML para o CorelDraw.',
        'Arquitetura hexagonal com máquina de estados para o fluxo de pedidos.',
        'Orquestração do agente via LangGraph, integrado à Anthropic API.',
        'Backend em Node.js/TypeScript com Fastify, Prisma sobre PostgreSQL.',
      ],
    },
    en: {
      name: 'Gráfy',
      subtitle: 'Automated Quoting for Print Shops',
      desc: 'Multi-tenant SaaS for print shops that automates end-to-end quoting and briefings with an AI agent.',
      intro:
        'Multi-tenant SaaS for print shops that automates end-to-end quoting and briefings. An AI agent talks to the client, calculates prices in real time, and automatically generates the quote and technical brief.',
      points: [
        'AI agent talks to the client, calculates prices in real time, and generates the quote as PDF and Excel.',
        'Automatic generation of the technical brief in XML for CorelDraw.',
        'Hexagonal architecture with a state machine for the order flow.',
        'Agent orchestration via LangGraph, integrated with the Anthropic API.',
        'Backend in Node.js/TypeScript with Fastify, Prisma on PostgreSQL.',
      ],
    },
  },
  {
    slug: 'barberxp',
    image: '/projetos/barberxp',
    cover: 'screenshot',
    initials: 'BX',
    repo: null,
    cardTag: 'Fastify · Next.js 16 · Prisma · PostgreSQL',
    tags: ['Fastify', 'TypeScript', 'Next.js 16', 'React 19', 'Prisma', 'PostgreSQL', 'Zustand', 'Docker', 'Vitest'],
    pt: {
      name: 'BarberXP',
      subtitle: 'Gestão de Barbearias',
      desc: 'SaaS multi-tenant de gestão de barbearias — agenda, financeiro, comissões e gamificação de clientes.',
      intro:
        'Plataforma SaaS multi-tenant para gestão completa de barbearias, criada para resolver um problema real e pouco explorado no Brasil: a maioria dos salões ainda funciona no improviso, com agendamento por WhatsApp, comissões calculadas manualmente e nenhum controle real de fluxo de caixa.',
      points: [
        'Centraliza agendamento online, controle financeiro (receitas, despesas e caixa em tempo real), cálculo automático de comissões por barbeiro e gestão de estoque integrada ao financeiro.',
        'Motor de gamificação com tiers progressivos (Bronze, Carbon, Prata, Diamante), pontos, desafios, ranking entre clientes e resgate de recompensas, para transformar clientes esporádicos em recorrentes.',
        'Backend em Fastify/TypeScript (domain, application, infrastructure), Prisma sobre PostgreSQL, JWT e multi-tenancy com isolamento de dados desde a concepção — incluindo painel de Super Admin com auditoria entre tenants.',
        'Frontend em Next.js 16 (App Router), React 19, Tailwind CSS v4 e Zustand, com três áreas de acesso: cliente, barbeiro/admin e super admin.',
        'Mais de 80 arquivos de teste no backend (Vitest) cobrindo domínio, casos de uso e integração HTTP com banco real, além de testes de componentes e hooks no frontend. Em validação com barbearias reais em Manaus.',
      ],
    },
    en: {
      name: 'BarberXP',
      subtitle: 'Barbershop Management',
      desc: 'Multi-tenant SaaS for barbershop management — scheduling, finance, commissions, and client gamification.',
      intro:
        'Multi-tenant SaaS platform for full barbershop management, built to solve a real, underexplored problem in Brazil: most shops still run on improvisation, with WhatsApp scheduling, manually calculated commissions, and no real cash-flow control.',
      points: [
        'Centralizes online scheduling, financial control (real-time revenue, expenses, and cash flow), automatic per-barber commission calculation, and inventory management integrated with finance.',
        'Gamification engine with progressive tiers (Bronze, Carbon, Silver, Diamond), points, challenges, client ranking, and reward redemption, turning occasional clients into regulars.',
        'Backend in Fastify/TypeScript (domain, application, infrastructure), Prisma on PostgreSQL, JWT, and multi-tenancy with data isolation from the ground up — including a Super Admin panel with cross-tenant auditing.',
        'Frontend in Next.js 16 (App Router), React 19, Tailwind CSS v4, and Zustand, with three access areas: client, barber/admin, and super admin.',
        '80+ backend test files (Vitest) covering domain, use cases, and HTTP integration with a real database, plus component and hook tests on the frontend. Currently being validated with real barbershops in Manaus.',
      ],
    },
  },
  {
    slug: 'voxmaster',
    image: '/projetos/voxmaster',
    cover: 'screenshot',
    initials: 'VM',
    repo: null,
    cardTag: 'LangGraph · OpenAI · Next.js 15 · PostgreSQL',
    tags: ['Node.js', 'Fastify', 'LangGraph', 'OpenAI', 'PostgreSQL', 'Next.js 15', 'Tailwind CSS', 'Vitest'],
    pt: {
      name: 'VoxMaster',
      subtitle: 'Treino de Dicção Gamificado com IA',
      desc: 'Treino de dicção gamificado com IA — transcrição, score de aderência e feedback via LLM.',
      intro:
        'Plataforma full-stack para treino de dicção e pronúncia, transformando prática de fala em algo mensurável, progressivo e divertido — no estilo dos apps de aprendizado de idiomas mais populares.',
      points: [
        'O usuário grava um áudio lendo um texto-alvo; o áudio é transcrito via Whisper (OpenAI) e comparado ao texto-alvo por distância de Levenshtein, gerando um score técnico de aderência.',
        'Um LLM (GPT) analisa o resultado à luz da profissão informada pelo usuário, gerando feedback qualitativo, com progresso alimentando níveis, XP, streaks e boost de aniversário.',
        'Pipeline de avaliação modelado como grafo de estados (LangGraph): cada etapa — transcrição, avaliação técnica, análise de cargo, decisão, avanço de nível — é um nó independente e testável, com roteamento condicional.',
        'Backend em DDD: entidades e value objects (User, Exercício, Tentativa, TextoAlvo) concentram as regras de negócio; casos de uso orquestram a aplicação; repositórios abstraem a persistência em PostgreSQL.',
        'Frontend em Next.js 15 + Tailwind CSS v4, com design system próprio inspirado na estética gamificada de apps de aprendizado.',
      ],
    },
    en: {
      name: 'VoxMaster',
      subtitle: 'Gamified AI Speech Training',
      desc: 'Gamified AI-powered speech training — transcription, accuracy score, and LLM feedback.',
      intro:
        'Full-stack platform for speech and pronunciation training, turning speaking practice into something measurable, progressive, and fun — in the style of the most popular language-learning apps.',
      points: [
        'The user records audio reading a target text; the audio is transcribed via Whisper (OpenAI) and compared to the target text using Levenshtein distance, generating a technical accuracy score.',
        "An LLM (GPT) analyzes the result in light of the user's stated profession, generating qualitative feedback, with progress feeding levels, XP, streaks, and a birthday boost.",
        'Evaluation pipeline modeled as a state graph (LangGraph): each step — transcription, technical evaluation, role analysis, decision, level-up — is an independent, testable node with conditional routing.',
        'Backend in DDD: entities and value objects (User, Exercise, Attempt, TargetText) hold the business rules; use cases orchestrate the application; repositories abstract persistence in PostgreSQL.',
        'Frontend in Next.js 15 + Tailwind CSS v4, with its own design system inspired by the gamified aesthetic of learning apps.',
      ],
    },
  },
];

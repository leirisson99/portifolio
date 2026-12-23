// Serviço de consultoria em chatbots + páginas por cidade de Santa Catarina.
// Cada cidade tem texto próprio (setores e casos de uso) para não virar página-doorway.
// Revise `sectors`/`useCases` com o que você realmente conhece de cada mercado.

export const SERVICE_PATH = '/consultoria-chatbot/';
export const cityPath = (slug: string) => `${SERVICE_PATH}${slug}/`;
export const WHATSAPP = 'https://wa.me/5592993129862';
export const whatsappMsg = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

export interface City {
  slug: string;
  name: string;
  /** Frase de abertura específica da cidade */
  intro: string;
  sectors: string[];
  useCases: { title: string; text: string }[];
  /** Pergunta e resposta específicas da cidade */
  faq: [string, string];
}

export const cities: City[] = [
  {
    slug: 'blumenau',
    name: 'Blumenau',
    intro:
      'Moro e trabalho em Blumenau, no Vale do Itajaí, onde a indústria têxtil e de vestuário convive com um polo forte de software. É um mercado com muito atendimento por WhatsApp, de lojas de fábrica a empresas de tecnologia.',
    sectors: ['Têxtil e vestuário', 'Software e tecnologia', 'Comércio e lojas de fábrica', 'Serviços contábeis', 'Turismo e eventos'],
    useCases: [
      { title: 'Atendimento de lojas de fábrica e e-commerce', text: 'Chatbot no WhatsApp que responde estoque, tamanhos, prazo de entrega e status do pedido, e passa para uma pessoa quando a venda precisa de negociação.' },
      { title: 'Suporte de empresas de software', text: 'Triagem de chamados com IA, consulta à base de conhecimento (RAG) e abertura automática de ticket com o contexto já preenchido.' },
      { title: 'Escritórios contábeis', text: 'Respostas sobre prazos, guias e documentos pendentes, com coleta de arquivos dos clientes pelo WhatsApp.' },
    ],
    faq: ['Você atende empresas de Blumenau pessoalmente?', 'Moro em Blumenau e atendo a cidade e a região. O trabalho em si (diagnóstico, desenho do fluxo, integração e testes) é feito de forma remota, com reuniões por vídeo; encontros presenciais podem ser combinados conforme o projeto.'],
  },
  {
    slug: 'florianopolis',
    name: 'Florianópolis',
    intro:
      'Florianópolis concentra startups, empresas de tecnologia, turismo e serviços. Quem atende muito cliente online, de pousadas a software houses, ganha tempo e perde menos contatos com um chatbot bem desenhado.',
    sectors: ['Startups e tecnologia', 'Turismo, hotelaria e pousadas', 'Serviços e saúde', 'Educação e cursos', 'Comércio local'],
    useCases: [
      { title: 'Reservas e dúvidas de hospedagem', text: 'Atendimento fora do horário comercial: disponibilidade, regras, localização e envio de link de reserva, com handoff humano para casos específicos.' },
      { title: 'Qualificação de leads para startups', text: 'Chatbot que faz as perguntas certas, classifica o lead e registra no CRM antes de o time comercial entrar na conversa.' },
      { title: 'Clínicas e serviços com agenda', text: 'Agendamento, confirmação e remarcação pelo WhatsApp, reduzindo faltas e ligações.' },
    ],
    faq: ['Chatbot funciona para atendimento em mais de um idioma?', 'Sim. Modelos de linguagem atendem bem em português, inglês e espanhol, o que ajuda quem recebe turistas. O ponto de atenção é definir o que o bot pode responder sozinho e o que deve ir para uma pessoa.'],
  },
  {
    slug: 'joinville',
    name: 'Joinville',
    intro:
      'Joinville é o maior polo industrial de Santa Catarina, com forte presença do setor metalmecânico, de plásticos e de máquinas. Nesse perfil, o chatbot costuma entrar em suporte técnico, peças e relacionamento com revendas.',
    sectors: ['Metalmecânico e máquinas', 'Indústria de plásticos', 'Distribuição e revendas', 'Logística', 'Serviços B2B'],
    useCases: [
      { title: 'Consulta de peças e catálogo', text: 'O cliente informa o modelo ou código e recebe disponibilidade, compatibilidade e encaminhamento para orçamento.' },
      { title: 'Suporte técnico de primeiro nível', text: 'Respostas a dúvidas recorrentes de instalação e manutenção a partir de manuais e FAQs da empresa, com abertura de chamado quando não resolve.' },
      { title: 'Atendimento a revendas e representantes', text: 'Status de pedido, segunda via e tabelas de forma automática, ligado ao ERP.' },
    ],
    faq: ['Dá para integrar o chatbot ao ERP da indústria?', 'Depende do ERP, mas em geral sim, por API, banco de dados ou ferramentas de integração. Na primeira conversa eu verifico o que o seu sistema expõe e desenho o fluxo em cima disso.'],
  },
  {
    slug: 'chapeco',
    name: 'Chapecó',
    intro:
      'Chapecó é o centro do Oeste catarinense, com agroindústria, cooperativas e uma rede grande de fornecedores e comércio. O atendimento por WhatsApp é central, e muita demanda é repetitiva: pedidos, prazos e informações de produtos.',
    sectors: ['Agroindústria e cooperativas', 'Máquinas e insumos agrícolas', 'Comércio e atacado', 'Saúde e educação', 'Transporte e logística'],
    useCases: [
      { title: 'Atendimento a produtores e associados', text: 'Informações de preços, prazos, entregas e documentos, com resposta imediata e encaminhamento a um atendente quando necessário.' },
      { title: 'Pedidos de atacado e distribuição', text: 'Recebimento de pedidos pelo WhatsApp, validação de itens e registro no sistema sem digitação manual.' },
      { title: 'Comunicados e campanhas', text: 'Envio segmentado de avisos e respostas automáticas às dúvidas que vêm depois.' },
    ],
    faq: ['O chatbot atende fora do horário comercial?', 'Sim, essa é uma das vantagens. O bot responde o que for repetitivo a qualquer hora e deixa o restante registrado para a equipe retomar no dia seguinte, com o histórico da conversa.'],
  },
  {
    slug: 'itajai',
    name: 'Itajaí',
    intro:
      'Itajaí combina porto, logística, pesca e uma cadeia grande de serviços ligados ao comércio exterior. O volume de perguntas sobre prazos, documentos e status de cargas é alto e bastante padronizado.',
    sectors: ['Porto e logística', 'Comércio exterior', 'Pesca e alimentos', 'Náutica', 'Serviços empresariais'],
    useCases: [
      { title: 'Status de carga e documentação', text: 'Consulta automática de etapa, previsão e documentos pendentes, ligada ao sistema da operação.' },
      { title: 'Cotação e primeiro contato comercial', text: 'Coleta de origem, destino, tipo e volume da carga para o time comercial já receber a demanda estruturada.' },
      { title: 'Marinas e serviços náuticos', text: 'Agendamento de serviços, orçamento inicial e respostas sobre disponibilidade.' },
    ],
    faq: ['O chatbot pode responder sobre status de pedidos ou cargas?', 'Pode, desde que haja uma fonte de dados para consultar (sistema, planilha ou API). O bot busca a informação em tempo real e responde sem inventar; se não encontrar, avisa e passa para uma pessoa.'],
  },
  {
    slug: 'criciuma',
    name: 'Criciúma',
    intro:
      'Criciúma, no Sul catarinense, tem indústria cerâmica, de vestuário e de plásticos, além de um comércio ativo. Para esses negócios, o chatbot ajuda a atender lojistas e consumidores finais sem aumentar a equipe.',
    sectors: ['Cerâmica e revestimentos', 'Vestuário e confecção', 'Plásticos e embalagens', 'Comércio varejista', 'Educação e saúde'],
    useCases: [
      { title: 'Catálogo e orçamento de revestimentos', text: 'O cliente descreve a obra ou o ambiente e recebe sugestão de linha, metragem estimada e encaminhamento para orçamento.' },
      { title: 'Atendimento a lojistas de confecção', text: 'Tabela, grade, prazos e pedido mínimo respondidos de forma automática, com envio de catálogo.' },
      { title: 'Pós-venda e garantia', text: 'Registro de ocorrência com fotos e dados do pedido já organizados para a equipe técnica.' },
    ],
    faq: ['Preciso trocar meu sistema atual para usar um chatbot?', 'Não. O chatbot se conecta ao que você já usa (WhatsApp, planilhas, ERP ou CRM). A ideia é automatizar o atendimento sem obrigar a empresa a mudar a operação.'],
  },
];

export const serviceFaq: [string, string][] = [
  ['O que é um consultor de implantação de chatbot?', 'É o profissional que entende o processo de atendimento da empresa, define o que o chatbot deve responder, escolhe a tecnologia, integra aos sistemas (WhatsApp, CRM, ERP) e acompanha os resultados. Eu cuido do diagnóstico, do desenho do fluxo, da implementação e dos ajustes depois do lançamento.'],
  ['Qual a diferença entre chatbot por regras e chatbot com IA?', 'O chatbot por regras segue um fluxo fixo de menus e respostas: é previsível e barato, bom para perguntas padronizadas. O chatbot com IA usa um modelo de linguagem para entender perguntas livres e responder com base nos dados da empresa (RAG). Muitas vezes o melhor resultado é híbrido: fluxo para o que é crítico e IA para o que é variável.'],
  ['Quanto custa implantar um chatbot para WhatsApp?', 'Depende do escopo: número de fluxos, integrações, volume de mensagens e se usa IA. Os custos principais são o desenvolvimento, a API do WhatsApp e o consumo do modelo de linguagem. Depois de entender a sua operação, passo uma proposta com escopo fechado.'],
  ['Quanto tempo leva para colocar um chatbot no ar?', 'Um fluxo simples pode entrar em produção em poucas semanas. Projetos com integrações a ERP ou CRM e base de conhecimento levam mais, porque exigem acesso aos dados, testes e ajustes com a equipe.'],
  ['Você atende empresas em todo o Brasil?', 'Sim. Minha base é Blumenau/SC e o trabalho é remoto, com reuniões por vídeo, para empresas de todo o Brasil — incluindo Blumenau, Florianópolis, Joinville, Chapecó, Itajaí e Criciúma.'],
  ['O chatbot substitui a equipe de atendimento?', 'Não é o objetivo. Ele absorve as perguntas repetitivas e organiza as conversas, e a equipe fica com o que exige análise e relacionamento. Todo fluxo tem passagem para um atendente humano.'],
];

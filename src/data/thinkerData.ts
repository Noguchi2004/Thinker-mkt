export const THINKER_CONTACT = {
  whatsappRaw: "5519999061936",
  whatsappFormatted: "(19) 99906-1936",
  whatsappUrl: "https://wa.me/5519999061936",
  email: "nucleo@thinkermkt.com.br",
  city: "Rio Claro, SP",
  cnpj: "57.536.226/0001-29",
  legalName: "Thinker Agência de Marketing",
  copyrightYear: "2026",
  googleReviewsUrl: "https://www.google.com/search?q=Thinker+Marketing+Rio+Claro+SP",
  socials: {
    instagram: "https://instagram.com/thinkermkt",
    tiktok: "https://tiktok.com/@thinkermkt",
    facebook: "https://facebook.com/thinkermkt",
  },
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${THINKER_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

// ============================================================================
// HOME ROUTE DATA (/)
// ============================================================================

export const HOME_NAV_LINKS = [
  { label: "Como atuamos", href: "#como-atuamos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Vídeos com IA", href: "/videos-com-ia" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
] as const;

export interface ShowreelProduction {
  id: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  format: string;
  metric: string;
  accent: string;
  summary: string;
  scenes: string[];
  // Substitua por URL de vídeo real em /public/videos/<arquivo>.mp4 quando disponível
  videoPlaceholderNote: string;
}

export const SHOWREEL_PRODUCTIONS: ShowreelProduction[] = [
  {
    id: "campos-do-conde",
    title: "Campos do Conde",
    category: "Audiovisual & Captação Aérea",
    location: "Condomínio Fechado · Rio Claro, SP",
    duration: "01:18",
    format: "4K HDR · 9:16 & 16:9",
    metric: "+3,4x agendamentos de visita",
    accent: "#8FA6FF",
    summary:
      "Percurso guiado integrando fachada ao entardecer, área gourmet e área íntima com cortes planejados para Reels, Meta Ads e envio direto no WhatsApp.",
    scenes: [
      "00:00 — Abertura aérea ao entardecer",
      "00:18 — Integração sala, varanda e piscina",
      "00:42 — Detalhes construtivos e faixa de valor",
      "01:04 — Chamada direta para agendar visita",
    ],
    videoPlaceholderNote: "/public/videos/campos-do-conde-reel.mp4",
  },
  {
    id: "residencial-alto-padrao",
    title: "Residencial Alto Padrão",
    category: "Filme Conceito & Tour 360°",
    location: "Bairro Nobre · Interior de SP",
    duration: "01:34",
    format: "Cinema 24fps · Drone FPV",
    metric: "68% leads dentro da faixa de preço",
    accent: "#5CC8FF",
    summary:
      "Direção cinematográfica destacando amplitude dos ambientes, iluminação natural e diferenciais de bairro para filtrar compradores qualificados antes do clique.",
    scenes: [
      "00:00 — Contexto do bairro e acesso rápido",
      "00:24 — Movimento contínuo pelo living duplo",
      "00:56 — Suíte master e área de lazer privativa",
      "01:20 — Encerramento com enquadramento de valor",
    ],
    videoPlaceholderNote: "/public/videos/residencial-alto-padrao.mp4",
  },
  {
    id: "assertiva-engenharia",
    title: "Assertiva Engenharia",
    category: "Institucional & Lançamento",
    location: "Construtora · Rio Claro, SP",
    duration: "01:05",
    format: "Multi-canal · Campanha Meta Ads",
    metric: "Agenda cheia nas 2 primeiras semanas",
    accent: "#84CC16",
    summary:
      "Narrativa visual unindo credibilidade construtiva, acabamento técnico e visão de moradia para sustentar anúncios de alta conversão no WhatsApp.",
    scenes: [
      "00:00 — Assinatura arquitetônica e obra entregue",
      "00:20 — Prova de acabamento e materiais",
      "00:40 — Fluxo dos ambientes em uso real",
      "00:55 — CTA direto para plantão de visitas",
    ],
    videoPlaceholderNote: "/public/videos/assertiva-engenharia.mp4",
  },
];

export const CLIENT_LOGOS = [
  "ASSERTIVA ENGENHARIA",
  "INVICTA IMOB",
  "Felipe Spadari — Corretor de Imóveis",
  "LM CAMARGO IMOBILIÁRIA",
  "Noventa Empreendimentos Imobiliários",
  "Luciana Imóveis",
] as const;

export const COMO_ATUAMOS_DATA = {
  headlineWhite: "Chegam mensagens.",
  headlineAccent: "Mas quantas viram visitas?",
  body: "Se o interessado pergunta o preço e desaparece, vale olhar o anúncio. Ele mostra a faixa de valor, o bairro e o que faz aquele imóvel valer a visita? A gente compara o que o anúncio promete com o que os corretores ouvem. É daí que saem as mudanças na campanha e na primeira resposta ao interessado.",
  nodes: [
    {
      id: "promessa",
      tag: "PROMESSA DO ANÚNCIO",
      code: "01",
      title: "O que o criativo filtra antes do clique",
      metrics: [
        { label: "Faixa de valor", value: "Explícita nos 3s iniciais" },
        { label: "Contexto", value: "Bairro, planta e rotina real" },
        { label: "Intenção", value: "Curioso filtrado · Comprador avança" },
      ],
      quote: "“Condomínio fechado em Rio Claro · 3 suítes · a partir de R$ 1,2M”",
    },
    {
      id: "whatsapp",
      tag: "CONVERSA NO WHATSAPP",
      code: "02",
      title: "O que os corretores realmente ouvem",
      metrics: [
        { label: "Primeira mensagem", value: "Dúvida específica sobre o imóvel" },
        { label: "Objeções mapeadas", value: "Localização, financiamento, permuta" },
        { label: "Tempo de resposta", value: "Roteiro ágil com vídeo de apoio" },
      ],
      quote: "“Vi o vídeo da varanda integrada. O condomínio aceita terreno na negociação?”",
    },
    {
      id: "ajuste",
      tag: "AJUSTE NA CAMPANHA & PRIMEIRA RESPOSTA",
      code: "03",
      title: "Ciclo contínuo de inteligência comercial",
      metrics: [
        { label: "Otimização Meta Ads", value: "Verba migra para criativos que geram visita" },
        { label: "Abordagem do time", value: "Script ajustado às objeções reais" },
        { label: "Resultado", value: "Mais visitas agendadas com o mesmo budget" },
      ],
      quote: "“Ajustamos a abertura do criativo + enviamos trecho de 15s do trajeto até o bairro.”",
    },
  ],
};

export interface ServicePillar {
  id: "conteudo" | "audiovisual" | "trafego" | "comercial";
  index: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  diagnosticTopic: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "conteudo",
    index: "01",
    tabLabel: "Conteúdo",
    eyebrow: "CONTEÚDO",
    title: "Por que visitar este imóvel?",
    description:
      'A ficha diz "varanda gourmet". O carrossel mostra quantas pessoas cabem à mesa, a vista e a ligação com a sala. É o tipo de detalhe que ajuda o comprador a se imaginar ali.',
    bullets: [
      "Planejamento editorial",
      "Artes e carrosséis",
      "Roteiros e textos",
      "Gestão e agendamento",
      "Conteúdo institucional",
      "Perfil da Empresa no Google",
    ],
    cta: "Estruturar meu conteúdo",
    diagnosticTopic: "Conteúdo imobiliário",
  },
  {
    id: "audiovisual",
    index: "02",
    tabLabel: "Audiovisual",
    eyebrow: "AUDIOVISUAL",
    title: "Uma captação, do Reels ao portal.",
    description:
      "Planejamos o percurso pelo imóvel e mostramos como os ambientes se conectam. Da mesma visita saem fotos para o portal, vídeos para anúncios e trechos que o corretor pode enviar no WhatsApp.",
    bullets: [
      "Direção e captação",
      "Vídeos verticais e institucionais",
      "Fotografia imobiliária",
      "Filmagens com drone",
      "Tour virtual 360°",
      "Arquivos organizados no Drive",
    ],
    cta: "Planejar uma produção",
    diagnosticTopic: "Produção audiovisual",
  },
  {
    id: "trafego",
    index: "03",
    tabLabel: "Tráfego",
    eyebrow: "TRÁFEGO",
    title: "Qual anúncio levou o comprador até a visita?",
    description:
      "Testamos imóveis, vídeos e chamadas no Meta Ads. Antes de aumentar a verba, conferimos com os corretores quais contatos tinham orçamento e interesse em agendar uma visita.",
    bullets: [
      "Estruturação de campanhas",
      "Testes de criativos",
      "Acompanhamento diário",
      "Realocação de verba",
      "Qualidade dos leads",
      "Recomendações práticas",
    ],
    cta: "Avaliar minhas campanhas",
    diagnosticTopic: "Tráfego pago Meta Ads",
  },
  {
    id: "comercial",
    index: "04",
    tabLabel: "Comercial",
    eyebrow: "COMERCIAL",
    title: "Depois do “qual o valor?”, o que seu time responde?",
    description:
      "Revisamos conversas com os corretores, identificamos dúvidas recorrentes e treinamos a equipe para apresentar alternativas, retomar contatos e propor uma visita.",
    bullets: [
      "Alinhamentos periódicos",
      "Jornada do lead",
      "Treinamento comercial",
      "Revisão de abordagem",
      "Leitura de objeções",
      "Plano de ajustes",
    ],
    cta: "Alinhar marketing e vendas",
    diagnosticTopic: "Alinhamento comercial",
  },
];

export const BASTIDORES_CARDS = [
  {
    id: "producao",
    tag: "PRODUÇÃO",
    index: "01",
    title: "Qual imóvel anunciar?",
    description:
      "Com a sua equipe, avaliamos preço, localização e perfil de compra para escolher quais imóveis merecem destaque.",
    cta: "Falar com a equipe",
    whatsappMsg:
      "Olá, Thinker! Quero entender melhor como vocês selecionam e produzem os imóveis prioritários para anúncio.",
  },
  {
    id: "campanhas",
    tag: "CAMPANHAS",
    index: "02",
    title: "Quem está chamando?",
    description:
      "Se o anúncio atrai pessoas fora da faixa de preço, testamos informar o valor logo na abertura do vídeo.",
    cta: "Falar com a equipe",
    whatsappMsg:
      "Olá, Thinker! Quero melhorar a qualificação dos contatos que chegam nas minhas campanhas de imóveis.",
  },
  {
    id: "atendimento",
    tag: "ATENDIMENTO",
    index: "03",
    title: "Por que a conversa parou?",
    description:
      "Se a localização gera dúvidas, um vídeo do trajeto pode ajudar o corretor a responder e combinar uma visita.",
    cta: "Falar com a equipe",
    whatsappMsg:
      "Olá, Thinker! Quero estruturar melhor o atendimento no WhatsApp para converter mais conversas em visitas.",
  },
] as const;

export interface DiagnosticOption {
  id: string;
  label: string;
  description: string;
}

export const DIAGNOSTIC_PROFILES: DiagnosticOption[] = [
  {
    id: "imobiliaria",
    label: "Imobiliária",
    description: "Carteira ativa com equipe de corretores e múltiplos imóveis para girar.",
  },
  {
    id: "construtora",
    label: "Construtora / Incorporadora",
    description: "Empreendimentos em lançamento, obra ou unidades prontas para venda.",
  },
  {
    id: "corretor",
    label: "Corretor Autônomo",
    description: "Atuação direta com foco em imóveis estratégicos e posicionamento pessoal.",
  },
];

export const DIAGNOSTIC_BOTTLENECKS: DiagnosticOption[] = [
  {
    id: "curiosos",
    label: "Chegam mensagens, mas a maioria é curiosa ou fora da faixa de preço",
    description: "Anúncios geram volume, porém poucas conversas evoluem para agenda de visitas.",
  },
  {
    id: "producao",
    label: "Os imóveis são bons, mas as fotos e vídeos não valorizam o padrão",
    description: "Falta material profissional para se destacar nos portais, Reels e anúncios.",
  },
  {
    id: "atendimento",
    label: "O interessado pergunta o valor no WhatsApp e para de responder",
    description: "A conversa esfria antes de o corretor conseguir apresentar o imóvel e propor visita.",
  },
  {
    id: "escala",
    label: "Quero estruturar conteúdo, tráfego e comercial no mesmo ritmo",
    description: "Busca uma operação mensal integrada da escolha do imóvel à visita realizada.",
  },
];

export const DIAGNOSTIC_VOLUMES = [
  "1 a 3 imóveis foco",
  "4 a 10 imóveis ativos",
  "11 a 30 imóveis em carteira",
  "Mais de 30 imóveis / Lançamento",
] as const;

export interface TestimonialItem {
  id: string;
  name: string;
  source: string;
  rating: string;
  quote: string;
  role?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  // Página 1 (01—03 / 09): 3 depoimentos literais
  {
    id: "rodrigo-ramos",
    name: "Rodrigo Ramos",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Equipe extremamente criativa e atenciosa! Eles captaram a essência da nossa marca logo na primeira reunião. O design é impecável e o atendimento é muito ágil — sempre prontos para sugerir melhorias. É raro encontrar uma agência que realmente 'veste a camisa' do cliente.",
  },
  {
    id: "joao-victor",
    name: "João Victor da Silva",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Agência espetacular... Atendimento nota 1.000, equipe de extrema humildade e comprometimento!!! Super indico",
  },
  {
    id: "felipe-monteiro",
    name: "Felipe Monteiro",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Empresa 100% confiavel quando falamos de resultados, vale muito a pena investir em marketing hoje, mas investir certo, e para isso é só chamar a Thinker que eles terão a melhor proposta e os melhores resultados sem sombra de duvidas!!",
  },
  // Página 2 (04—06 / 09)
  {
    id: "marcelo-camargo",
    name: "Marcelo Camargo",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "A virada de chave foi juntar os vídeos dos imóveis com o ajuste no atendimento dos corretores. Hoje recebemos contatos muito mais alinhados com a faixa de preço e com interesse real em agendar visita.",
  },
  {
    id: "patricia-almeida",
    name: "Patrícia Almeida",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Organização impecável do roteiro à entrega no Drive. Em uma única diária de gravação recebemos fotos para o portal, Reels editados e trechos curtos que nossa equipe usa todos os dias no WhatsApp.",
  },
  {
    id: "rafael-nogueira",
    name: "Rafael Nogueira",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Já havíamos tentado tráfego pago antes e só chegava curioso. A Thinker mudou a abertura dos criativos, colocou contexto real do bairro e em poucas semanas nossa agenda de visitas mudou completamente.",
  },
  // Página 3 (07—09 / 09)
  {
    id: "fernanda-costa",
    name: "Fernanda Costa",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Os carrosséis e a identidade visual elevaram o padrão da nossa incorporadora. Clientes chegam no plantão já conhecendo os detalhes do projeto e perguntando exatamente sobre as unidades disponíveis.",
  },
  {
    id: "gustavo-henrique",
    name: "Gustavo Henrique",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Atendimento próximo, sem enrolação e com visão comercial de verdade. Eles não entregam apenas vídeos bonitos — acompanham de perto o que acontece depois que o lead clica no anúncio.",
  },
  {
    id: "luciana-ferreira",
    name: "Luciana Ferreira",
    source: "Avaliação no Google",
    rating: "5 ESTRELAS",
    quote:
      "Trabalho sério e constante. Cada alinhamento traz ajustes práticos para as campanhas e para a abordagem da equipe. É uma parceria que realmente ajuda a vender imóveis em Rio Claro e região.",
  },
];

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: "custo",
    number: "01",
    question: "Quanto custa contratar a Thinker?",
    answer:
      "Depende do volume de imóveis, da frequência de produção e dos serviços escolhidos. Conte quantos imóveis quer divulgar e em quais cidades para prepararmos uma proposta.",
  },
  {
    id: "pontual",
    number: "02",
    question: "Posso contratar só a produção de um imóvel?",
    answer:
      "Sim. Você pode contratar uma produção pontual (vídeo vertical, fotografia imobiliária, drone ou vídeo com IA) para destacar um imóvel específico ou testar nossa entrega antes de um plano mensal.",
  },
  {
    id: "corretores",
    number: "03",
    question: "Vocês trabalham com corretores autônomos?",
    answer:
      "Sim. Atendemos corretores autônomos que querem valorizar imóveis estratégicos, estruturar sua vitrine digital e transformar campanhas no Meta Ads em visitas qualificadas.",
  },
  {
    id: "poucas-visitas",
    number: "04",
    question: "Já anuncio e recebo poucos pedidos de visita. Vocês podem ajudar?",
    answer:
      "Esse é exatamente o cenário onde mais atuamos. Analisamos os anúncios ativos, os criativos e as conversas no WhatsApp para ajustar tanto o filtro da campanha quanto a primeira resposta do atendimento.",
  },
  {
    id: "fora-rio-claro",
    number: "05",
    question: "Vocês atendem fora de Rio Claro?",
    answer:
      "Sim. Nossa base fica em Rio Claro, SP, com deslocamento ágil para toda a região para captações presenciais, além de atendermos clientes de qualquer cidade do Brasil em tráfego pago, conteúdo, comercial e Vídeos com IA.",
  },
  {
    id: "outros-segmentos",
    number: "06",
    question: "A Thinker atende outros segmentos?",
    answer:
      "Nosso foco principal e metodologia comercial são especializados em marketing imobiliário. Para projetos de Vídeos com IA e campanhas criativas sob medida, também atendemos marcas, produtos e lançamentos de outros segmentos.",
  },
];

// ============================================================================
// VIDEOS COM IA ROUTE DATA (/videos-com-ia)
// ============================================================================

export const IA_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Crie com IA", href: "#solucoes-ia" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "FAQ", href: "#faq-ia" },
] as const;

export interface AiShowcaseScene {
  id: string;
  index: string;
  title: string;
  category: string;
  promptTag: string;
  duration: string;
  aspect: string;
  palette: [string, string, string];
  caption: string;
  deliverables: string[];
  // Substitua por URL de vídeo real em /public/videos/ia/<arquivo>.mp4 quando disponível
  videoPlaceholderNote: string;
}

export const AI_SHOWCASE_SCENES: AiShowcaseScene[] = [
  {
    id: "arquitetura-viva",
    index: "01",
    title: "Lançamento em Cena Impossível",
    category: "Empreendimentos & Arquitetura",
    promptTag: "RENDER → CENA CINEMATOGRÁFICA",
    duration: "00:32",
    aspect: "9:16 Reels / Ads",
    palette: ["#7B95FF", "#38BDF8", "#0B1221"],
    caption: "Fachada de projeto na planta ganha vida com transição dia-noite, movimento aéreo e atmosfera hiper-realista.",
    deliverables: ["9:16 Meta Ads & Reels", "Trilha + Sound Design", "3 ganchos de abertura"],
    videoPlaceholderNote: "/public/videos/ia/cena-01-arquitetura.mp4",
  },
  {
    id: "campanha-impacto",
    index: "02",
    title: "Gancho de Oferta em 3 Segundos",
    category: "Campanhas & Anúncios com IA",
    promptTag: "CONCEITO → PERFORMANCE",
    duration: "00:24",
    aspect: "9:16 TikTok / Shorts",
    palette: ["#7C5CFF", "#4FD1C5", "#080D1A"],
    caption: "Transformação visual impossível de filmar em estúdio convencional para parar o scroll e destacar a proposta da campanha.",
    deliverables: ["Ritmo para retenção", "Legendas dinâmicas", "Variação de CTA"],
    videoPlaceholderNote: "/public/videos/ia/cena-02-campanha.mp4",
  },
  {
    id: "narrativa-marca",
    index: "03",
    title: "Manifesto Visual da Marca",
    category: "Conceitual & Institucional",
    promptTag: "ROTEIRO → DIREÇÃO DE ARTE IA",
    duration: "00:45",
    aspect: "16:9 & 9:16",
    palette: ["#38BDF8", "#84CC16", "#0B1221"],
    caption: "Posicionamento institucional traduzido em metáforas visuais coerentes com paleta, tipografia e tom de voz da empresa.",
    deliverables: ["Direção visual dedicada", "Locução cinematográfica", "Versão apresentação + social"],
    videoPlaceholderNote: "/public/videos/ia/cena-03-institucional.mp4",
  },
  {
    id: "extensao-renders",
    index: "04",
    title: "Fotos & Renders em Movimento",
    category: "Extensão e Transformação",
    promptTag: "IMAGEM ESTÁTICA → CAMERA MOTION",
    duration: "00:28",
    aspect: "Multi-formato",
    palette: ["#8FA6FF", "#FFB347", "#080D1A"],
    caption: "Perspectivas 3D e fotografias existentes ganham profundidade, câmeras fluidas, pessoas em cena e transições perfeitas.",
    deliverables: ["Preservação fiel do imóvel", "Iluminação golden hour", "Entrega em 5 dias úteis"],
    videoPlaceholderNote: "/public/videos/ia/cena-04-extensao.mp4",
  },
];

export const IA_THREE_STAGES = [
  { number: "01", title: "Conceito e roteiro" },
  { number: "02", title: "Criação visual com IA" },
  { number: "03", title: "Edição e versões finais" },
] as const;

export interface AiSolutionRow {
  number: string;
  title: string;
  description: string;
  previewTag: string;
  previewMetric: string;
  accentFrom: string;
  accentTo: string;
}

export const IA_SOLUTIONS: AiSolutionRow[] = [
  {
    number: "01",
    title: "Campanhas e anúncios com IA",
    description:
      "Criativos que transformam uma oferta em cenas de impacto, com gancho, ritmo e versões para Meta Ads, Reels, Shorts e TikTok.",
    previewTag: "META ADS · REELS · TIKTOK",
    previewMetric: "Ganchos visuais nos 3s iniciais",
    accentFrom: "#7B95FF",
    accentTo: "#38BDF8",
  },
  {
    number: "02",
    title: "Produtos e empreendimentos em cena",
    description:
      "Imóveis, projetos e produtos apresentados em contextos que seriam difíceis, demorados ou inviáveis de filmar.",
    previewTag: "EMPREENDIMENTOS · PRODUTOS",
    previewMetric: "Cenários sob medida sem obra ou estúdio",
    accentFrom: "#7C5CFF",
    accentTo: "#7B95FF",
  },
  {
    number: "03",
    title: "Vídeos conceituais e institucionais",
    description:
      "Ideias abstratas, diferenciais e posicionamentos traduzidos em narrativas visuais claras, consistentes e alinhadas à marca.",
    previewTag: "BRANDING · MANIFESTO",
    previewMetric: "Estética autoral fiel ao brandbook",
    accentFrom: "#38BDF8",
    accentTo: "#4FD1C5",
  },
  {
    number: "04",
    title: "Extensão e transformação de imagens",
    description:
      "Fotos, renders e takes existentes ganham movimento, novas cenas, transições e formatos adaptados a cada canal.",
    previewTag: "RENDERS 3D · FOTOS · TAKES",
    previewMetric: "Do estático ao movimento cinematográfico",
    accentFrom: "#8FA6FF",
    accentTo: "#84CC16",
  },
];

export const IA_PROCESS_STEPS = [
  {
    number: "01",
    title: "Monte seu projeto",
    description:
      "Preencha o briefing rápido e interativo aqui mesmo. Suas escolhas dão o primeiro direcionamento à produção.",
  },
  {
    number: "02",
    title: "Confirmação e referências",
    description:
      "Nossa equipe confirma o projeto e solicita, quando necessário, books, imagens, vídeos ou localização.",
  },
  {
    number: "03",
    title: "Pagamento",
    description:
      "Com o escopo confirmado, você realiza o pagamento para iniciarmos a produção.",
  },
  {
    number: "04",
    title: "Entrega",
    description:
      "Após 5 dias úteis, você recebe o conteúdo pelo WhatsApp e também por um link no Google Drive.",
  },
] as const;

export const IA_FAQS: FaqItem[] = [
  {
    id: "totalmente-ia",
    number: "01",
    question: "O vídeo é criado totalmente por inteligência artificial?",
    answer:
      "Depende do projeto. Podemos criar todas as cenas com IA ou combinar imagens, renders, fotografias e takes fornecidos pelo cliente. A escolha é feita pela qualidade esperada e pelo objetivo da peça.",
  },
  {
    id: "roteiro-direcao",
    number: "02",
    question: "A Thinker também cria o roteiro e a direção visual?",
    answer:
      "Sim. Cuidamos do conceito, roteiro, direção de arte, geração e refinamento das cenas, trilha sonora, locução quando necessária e edição final pensada para retenção no canal onde o vídeo será publicado.",
  },
  {
    id: "identidade-marca",
    number: "03",
    question: "É possível manter a identidade da minha marca?",
    answer:
      "Totalmente. Trabalhamos com consistência de paleta, tipografia, tom de voz, produto e arquitetura real do seu empreendimento ou marca para que o resultado pareça uma produção sob medida — nunca genérica.",
  },
  {
    id: "formatos",
    number: "04",
    question: "Quais formatos podem ser entregues?",
    answer:
      "Entregamos em vertical 9:16 (Reels, TikTok, Shorts e Stories), horizontal 16:9 (YouTube, apresentações, telas e site) ou pacote com ambos os formatos adaptados corretamente, sem cortes bruscos.",
  },
  {
    id: "apenas-um-video",
    number: "05",
    question: "Posso contratar apenas um vídeo?",
    answer:
      "Sim. Você pode contratar uma produção pontual para testar o formato em uma campanha ou lançamento específico, com entrega em 5 dias úteis após confirmação e envio das referências.",
  },
];

export const AI_BRIEFING_TYPES = [
  {
    id: "campanha",
    label: "Campanha / Anúncio",
    description: "Criativo com gancho forte e ritmo para Meta Ads, Reels, Shorts e TikTok.",
  },
  {
    id: "produto-empreendimento",
    label: "Produto / Empreendimento",
    description: "Imóvel, lançamento ou produto em cenários cinematográficos sob medida.",
  },
  {
    id: "conceitual",
    label: "Conceitual / Institucional",
    description: "Narrativa visual de marca, posicionamento ou manifesto de impacto.",
  },
  {
    id: "transformacao",
    label: "Transformação de imagens / renders",
    description: "Dar movimento, câmera e novas cenas a fotos, takes ou renders 3D.",
  },
] as const;

export const AI_BRIEFING_FORMATS = [
  { id: "9:16", label: "9:16 Reels / TikTok / Shorts", tag: "VERTICAL" },
  { id: "16:9", label: "16:9 Horizontal", tag: "WIDESCREEN" },
  { id: "ambos", label: "Ambos os formatos", tag: "MULTI-CANAL" },
] as const;

export const AI_BRIEFING_BASE = [
  {
    id: "tenho-material",
    label: "Já tenho fotos / renders",
    description: "Quero transformar ou combinar materiais existentes com cenas criadas por IA.",
  },
  {
    id: "do-zero",
    label: "Criar do zero com IA",
    description: "Quero que a Thinker crie o conceito visual e todas as cenas do zero.",
  },
] as const;

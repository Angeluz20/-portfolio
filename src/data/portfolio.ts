export type ThemeMode = 'day' | 'night'

export type SkillCategory = 'Frontend' | 'Backend' | 'Mobile' | 'Dados' | 'DevOps' | 'IA'

export interface Skill {
  name: string
  category: SkillCategory
}

export type MilestoneId = 'gateway' | 'mobile' | 'tv' | 'assistant' | 'stock'

export interface Milestone {
  id: MilestoneId
  title: string
  short: string
  category: string
  color: string
  problem: string
  architecture: string[]
  stack: string[]
  highlights: string[]
  challenges: { problem: string; solution: string }[]
  angle: number
}

const formspreeId = 'mwlbpldw'

export const profile = {
  name: 'Estêvão Angeluz',
  fullName: 'Estêvão Angeluz Souza da Silva',
  company: 'Venturus — Centro de Inovação Tecnológica',
  education: 'Ciência da Computação · UNINORTE (2020–2024)',
  lattes: 'http://lattes.cnpq.br/9949154439909250',
  role: 'Desenvolvedor Full Stack',
  scope: 'Web, Mobile, Smart TV & Sistemas',
  location: 'Manaus / AM, Brasil',
  timezone: 'America/Manaus',
  email: 'estevao.silva015@gmail.com',
  phone: '+55 92 99106-2516',

  formEndpoint: formspreeId ? `https://formspree.io/f/${formspreeId}` : '',
  githubUser: 'angeluz20',
  github: 'https://github.com/angeluz20',
  linkedin: 'https://www.linkedin.com/in/est%C3%AAv%C3%A3o-a-11268910b',
  photo: `${import.meta.env.BASE_URL}estevao.jpg`,
  cv: `${import.meta.env.BASE_URL}curriculo-estevao-angeluz.pdf`,
  bio: 'Desenvolvedor Full Stack formado em Ciência da Computação, com foco em Android, Smart TV e sistemas. Na Venturus desde 2024, hoje atuo num assistente de IA por voz.',
} as const

export const skillCategories: Array<'Todas' | SkillCategory> = [
  'Todas',
  'Frontend',
  'Backend',
  'Mobile',
  'Dados',
  'DevOps',
  'IA',
]

export interface FeaturedRepo {
  name: string
  description: string
  language: string | null
  updated: string
}

export const featuredRepos: FeaturedRepo[] = [
  { name: 'TaskPlus', description: 'Board de tarefas feito com Next.js e Firebase.', language: 'TypeScript', updated: 'nov. de 2023' },
  { name: 'Ignite-teams', description: 'App mobile (React Native) da trilha Ignite, da Rocketseat.', language: 'TypeScript', updated: 'jun. de 2023' },
  { name: 'CompassFlix', description: 'Projeto de filmes desenvolvido em equipe na Compass.', language: null, updated: 'set. de 2022' },
  { name: 'love-timeline', description: 'Linha do tempo dos momentos especiais de um casal.', language: 'TypeScript', updated: 'nov. de 2025' },
]

export const repoUrl = (name: string) => `${profile.github}/${name}`

const poster = (file: string) => `${import.meta.env.BASE_URL}posters/${file}`

export const repoPosters: Record<string, string> = {
  TaskPlus: poster('taskplus.jpg'),
  'Ignite-teams': poster('ignite-teams.jpg'),
  CompassFlix: poster('compassflix.jpg'),
  'love-timeline': poster('love-timeline.jpg'),
}

export const skillAreas: Record<SkillCategory, { title: string; text: string }> = {
  Frontend: { title: 'Interfaces web', text: 'Aplicações web rápidas, acessíveis e bem organizadas.' },
  Backend: { title: 'APIs e integrações', text: 'Serviços e webhooks resilientes, prontos para produção.' },
  Mobile: { title: 'Apps Android e multiplataforma', text: 'Do app nativo ao React Native, incluindo Smart TV.' },
  Dados: { title: 'Bancos de dados', text: 'Modelagem, consultas e persistência confiáveis.' },
  DevOps: { title: 'Entrega e infraestrutura', text: 'Containers, pipelines e ambientes Linux.' },
  IA: { title: 'Inteligência artificial', text: 'Assistentes por voz com LLMs, fala e linguagem natural.' },
}

export const skills: Skill[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'NestJS', category: 'Backend' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Kotlin/Android', category: 'Mobile' },
  { name: 'Jetpack Compose', category: 'Mobile' },
  { name: 'SQL Server', category: 'Dados' },
  { name: 'MySQL', category: 'Dados' },
  { name: 'PostgreSQL', category: 'Dados' },
  { name: 'TypeORM', category: 'Dados' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'CI/CD', category: 'DevOps' },
  { name: 'Linux', category: 'DevOps' },
  { name: 'LLMs / NLP', category: 'IA' },
  { name: 'STT / TTS', category: 'IA' },
]

export const milestones: Milestone[] = [
  {
    id: 'gateway',
    title: 'Gateway de Webhooks & APIs',
    short: 'Backend resiliente',
    category: 'Backend',
    color: '#e8553d',
    angle: 0,
    problem:
      'Integrações entre sistemas precisam continuar confiáveis mesmo quando um dos destinos fica indisponível.',
    architecture: [
      'Entrada validada e fila por destino',
      'Reprocessamento automático com retry e backoff',
      'Idempotência para evitar duplicidade',
      'Logs e métricas para acompanhar o fluxo',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'SQL Server', 'Docker'],
    highlights: [
      'Resiliência a falhas de sistemas externos',
      'Visibilidade do que foi entregue e do que falhou',
    ],
    challenges: [
      {
        problem: 'Um destino fora do ar não podia travar nem perder as demais entregas.',
        solution: 'Fila por destino com retry e backoff: cada integração falha e se recupera sozinha.',
      },
      {
        problem: 'Reprocessar podia enviar a mesma mensagem duas vezes.',
        solution: 'Chaves de idempotência para o reenvio nunca duplicar o resultado.',
      },
    ],
  },
  {
    id: 'mobile',
    title: 'App Mobile Offline-First',
    short: 'Sincronização em lote',
    category: 'Mobile',
    color: '#2f64d6',
    angle: 72,
    problem: 'Aplicativos móveis precisam continuar úteis mesmo sem conexão estável.',
    architecture: [
      'Persistência local como base da interface',
      'Fila de operações pendentes',
      'Sincronização em lote quando a rede volta',
      'Indicadores de status na interface',
    ],
    stack: ['React Native', 'TypeScript', 'SQLite', 'NestJS'],
    highlights: [
      'Uso sem depender da rede',
      'Menos chamadas e menor consumo de bateria',
    ],
    challenges: [
      {
        problem: 'Usuário sem rede não podia ficar com o app parado.',
        solution: 'O banco local é a base da interface; a rede passa a ser só sincronização.',
      },
      {
        problem: 'Muitas chamadas pequenas gastam bateria e dados.',
        solution: 'Fila de operações pendentes enviadas em lote quando a conexão volta.',
      },
    ],
  },
  {
    id: 'tv',
    title: 'Smart TV & Experiência de Tela Grande',
    short: 'Navegação fluida',
    category: 'Smart TV',
    color: '#2f9e5b',
    angle: 144,
    problem:
      'Interfaces pensadas para toque funcionam mal com controle remoto: a navegação precisa ser previsível e legível à distância.',
    architecture: [
      'Navegação por foco com D-pad',
      'Layout adaptativo para diferentes telas',
      'Estados de foco claros e consistentes',
      'Cache para telas rápidas',
    ],
    stack: ['Kotlin/Android', 'Jetpack Compose', 'Android TV', 'React'],
    highlights: [
      'Foco sempre visível, sem becos sem saída',
      'Transições leves mesmo em hardware modesto',
    ],
    challenges: [
      {
        problem: 'Controle remoto não tem toque: o usuário se perde sem saber onde está.',
        solution: 'Navegação por foco com D-pad e estado de foco sempre claro e consistente.',
      },
      {
        problem: 'Telas e hardware muito diferentes entre si.',
        solution: 'Layout adaptativo e cache para manter as telas rápidas em equipamentos modestos.',
      },
    ],
  },
  {
    id: 'assistant',
    title: 'Assistente de IA por Voz (TV + Smartphone)',
    short: 'IA embarcada por voz',
    category: 'IA embarcada',
    color: '#8b63d6',
    angle: 216,
    problem:
      'Explorar como voz e IA podem tornar a interação com produtos mais simples, mesmo em dispositivos com recursos limitados.',
    architecture: [
      'Execução no próprio dispositivo Android',
      'Pipeline de voz: reconhecimento, linguagem e síntese de fala',
      'Otimização para recursos limitados',
      'Integração entre TV e smartphone',
    ],
    stack: ['Kotlin/Android', 'LLMs / NLP', 'STT / TTS', 'React Native'],
    highlights: [
      'Voz como interface principal',
      'Foco em desempenho e experiência de uso',
    ],
    challenges: [
      {
        problem: 'Rodar voz e IA no próprio aparelho, com memória e CPU limitadas.',
        solution: 'Pipeline de reconhecimento, linguagem e síntese otimizado para recursos restritos.',
      },
      {
        problem: 'A conversa precisa parecer natural, sem demora.',
        solution: 'Foco em desempenho do fluxo de voz de ponta a ponta.',
      },
    ],
  },
  {
    id: 'stock',
    title: 'Gestão de Estoque Ponta a Ponta',
    short: 'Web + Mobile + Backend',
    category: 'Full Stack',
    color: '#f2b01e',
    angle: 288,
    problem:
      'O controle de estoque costuma depender de conferências manuais e gera divergências entre o físico e o sistema.',
    architecture: [
      'API central com regras de movimentação',
      'Painel web de gestão e relatórios',
      'App mobile para inventário',
      'Banco relacional com histórico de movimentos',
    ],
    stack: ['React', 'Next.js', 'NestJS', 'React Native', 'SQL Server', 'PostgreSQL', 'TypeORM', 'Docker', 'CI/CD'],
    highlights: [
      'Saldo confiável e rastreável',
      'Inventário direto pelo celular',
      'Deploy automatizado com CI/CD',
    ],
    challenges: [
      {
        problem: 'Saldo do sistema divergindo do estoque físico.',
        solution: 'API central com regras de movimentação e histórico de todos os movimentos.',
      },
      {
        problem: 'Inventário manual, lento e sujeito a erro.',
        solution: 'App mobile para conferir o estoque direto pelo celular.',
      },
    ],
  },
]

export interface ExperienceItem {
  period: string

  title: string

  place: string

  text: string

  tags?: string[]
}

export interface StoryStep {
  id: 'inicio' | 'meio' | 'experiencias' | 'fim'
  label: string
  zulegna: string
  title: string
  text: string
  facts?: string[]
  timeline?: ExperienceItem[]
}

export const story: StoryStep[] = [
  {
    id: 'inicio',
    label: 'Origem',
    zulegna: 'Prazer! Eu sou o Zulegna, guia desta ilha. Vou contar como o Estêvão chegou até aqui.',
    title: 'Como tudo começou',
    text: 'Comecei na área por influência do meu irmão. O apoio dele despertou em mim a paixão por criar coisas e resolver problemas, e por isso tudo o que faço é com muito cuidado, atenção e qualidade.',
    facts: ['Ciência da Computação · UNINORTE', 'Web, Mobile, Smart TV & Sistemas'],
  },
  {
    id: 'meio',
    label: 'Trajetória',
    zulegna: 'Cada etapa dessa caminhada trouxe uma habilidade nova. Vem ver!',
    title: 'Minha trajetória',
    text: 'Entrego software de ponta a ponta: da interface na TV e no celular até o backend que sustenta tudo.',
    timeline: [
      {
        period: '2020 – 2024',
        title: 'Graduação em Ciência da Computação',
        place: 'UNINORTE · Manaus',
        text: 'Formação em desenvolvimento de software e sistemas, que me levou ao primeiro emprego na área.',
      },
      {
        period: '2024 – hoje',
        title: 'Desenvolvedor Full Stack',
        place: 'Venturus — Centro de Inovação Tecnológica',
        text: 'Web, Mobile, Smart TV e sistemas embarcados: de interfaces de tela grande a backends de estoque e automação, com foco em qualidade e confiabilidade.',
        tags: ['Kotlin/Android', 'Jetpack Compose', 'React Native', 'React', 'NestJS'],
      },
      {
        period: '2026 – hoje',
        title: 'Assistente de IA por voz (TV + smartphone)',
        place: 'Venturus — projeto atual',
        text: 'Integração entre TV e celular usando modelos de linguagem, reconhecimento de fala e síntese de voz.',
        tags: ['LLMs / NLP', 'STT / TTS'],
      },
    ],
  },
  {
    id: 'experiencias',
    label: 'Histórias',
    zulegna: 'Os projetos são sigilosos, então eu conto só o que pode ser contado.',
    title: 'O que já vivi na prática',
    text: 'São experiências reais em que atuei ou atuo. Os projetos são confidenciais (NDA), então conto como uma história: o problema, as decisões técnicas e as tecnologias, sem dados nem telas dos clientes.',
  },
  {
    id: 'fim',
    label: 'Convite',
    zulegna: 'Agora é com você: que tal construir algo junto com o Estêvão?',
    title: 'Vamos construir juntos',
    text: 'Explore a ilha: cada objeto representa uma área em que atuo, em versão resumida. Se alguma faz sentido para o seu time, vamos conversar.',
  },
]

export const ndaNote =
  'São experiências reais em que atuei ou atuo. Os projetos são confidenciais (NDA), então conto como uma história: o problema, as decisões técnicas e as tecnologias, sem dados nem telas dos clientes.'

export const experienceStories: Record<MilestoneId, string[]> = {
  stock: [
    'O controle de estoque costuma depender de conferências manuais, e o saldo do sistema acaba divergindo do estoque físico.',
    'Atuei numa solução ponta a ponta: uma API central com as regras de movimentação e o histórico de todos os movimentos, um painel web de gestão e relatórios e um app mobile para fazer o inventário direto pelo celular.',
    'No fim, o saldo ficou confiável e rastreável, e o deploy passou a ser automatizado com CI/CD.',
  ],
  gateway: [
    'Integrações entre sistemas precisam continuar confiáveis mesmo quando um destino sai do ar.',
    'O desafio era que uma falha externa não travasse nem perdesse as demais entregas. A resposta foi uma fila por destino, com retry e backoff, para cada integração se recuperar sozinha, e chaves de idempotência para o reenvio nunca duplicar o resultado.',
    'Logs e métricas deixaram claro o que foi entregue e o que falhou.',
  ],
  mobile: [
    'Aplicativos móveis precisam continuar úteis mesmo sem conexão estável, e um app parado por falta de rede não serve a ninguém.',
    'Neste caso, o banco local virou a base da interface e a rede passou a ser só sincronização. Para poupar bateria e dados, as operações pendentes entram numa fila e seguem em lote quando a conexão volta.',
  ],
  tv: [
    'Interfaces pensadas para toque funcionam mal com controle remoto: a navegação precisa ser previsível e legível à distância.',
    'Por isso a navegação é por foco com D-pad, com o estado de foco sempre claro, e o layout é adaptativo, com cache para manter as telas rápidas em equipamentos modestos e muito diferentes entre si.',
  ],
  assistant: [
    'Hoje exploro como voz e IA podem tornar a interação com produtos mais simples, mesmo em dispositivos com recursos limitados.',
    'A IA roda no próprio aparelho Android, então o pipeline de reconhecimento de fala, linguagem e síntese precisou ser otimizado para memória e CPU restritas, e a conversa tem que parecer natural, sem demora. Tudo integra TV e smartphone.',
  ],
}

export const storyOrder: MilestoneId[] = ['stock', 'gateway', 'mobile', 'tv', 'assistant']

export const sections = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'stack', label: 'Stack' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
] as const

import type { MilestoneId, SkillCategory, StoryStep } from '../data/portfolio'

const ndaNote = 'Projects under NDA: I share the problem, the decisions and the technologies.'

const story: StoryStep[] = [
  {
    id: 'inicio',
    label: 'Origin',
    zulegna: "Nice to meet you! I'm Zulegna, the island guide. Let me tell you how Estêvão got here.",
    title: 'How it began',
    text: 'I started by following in the footsteps of someone I admired. That close support sparked my passion for building and solving problems, so I do everything with care and quality.',
    facts: ['Computer Science · UNINORTE', 'Web, Mobile, Smart TV & Systems'],
  },
  {
    id: 'meio',
    label: 'Journey',
    zulegna: 'Every step brought a new skill.',
    title: 'My journey',
    text: 'End-to-end software: from the TV and phone interface to the backend.',
    timeline: [
      {
        period: '2020 – 2024',
        title: 'B.Sc. in Computer Science',
        place: 'UNINORTE · Manaus',
        text: 'A foundation in software and systems that led to my first job in the field.',
      },
      {
        period: '2024 – today',
        title: 'Full Stack Developer',
        place: 'Venturus — Technology Innovation Center',
        text: 'Web, Mobile, Smart TV and embedded: from big-screen interfaces to inventory and automation backends.',
        tags: ['Kotlin/Android', 'Jetpack Compose', 'React Native', 'React', 'NestJS'],
      },
      {
        period: '2026 – today',
        title: 'Voice AI assistant (TV + smartphone)',
        place: 'Venturus — current project',
        text: 'TV and phone integration with LLMs, speech recognition and voice synthesis.',
        tags: ['LLMs / NLP', 'STT / TTS'],
      },
    ],
  },
  {
    id: 'experiencias',
    label: 'Stories',
    zulegna: 'The projects are confidential, so I only tell what can be told.',
    title: "What I've done in practice",
    text: ndaNote,
  },
  {
    id: 'fim',
    label: 'Invitation',
    zulegna: 'Your turn: shall we build something together?',
    title: "Let's build together",
    text: 'Explore the island: each object is an area I work in. If one fits your team, let’s talk.',
  },
]

const aboutSummary = {
  title: 'My journey',
  text: 'I started by following in the footsteps of someone I admired, and today I deliver end-to-end software, from the TV interface to the backend, with AI as an engineering partner.',
}

const experienceStories: Record<MilestoneId, string[]> = {
  stock: [
    "The system's balance diverged from physical stock because of manual counts.",
    'I built a central API with movement history, a web management panel and a mobile inventory app, with automated CI/CD deployment.',
  ],
  gateway: [
    'Integrations must survive destinations going down.',
    'A queue per destination with retry and backoff, plus idempotency keys against duplicate sends. Logs and metrics show what was delivered and what failed.',
  ],
  mobile: [
    "An app can't stop without a network.",
    'The local database became the base of the interface; the network only syncs, in batches, when it returns.',
  ],
  tv: [
    'Touch interfaces work poorly with a remote control.',
    'Focus-based D-pad navigation, adaptive layout and caching for fast screens on modest devices.',
    "I also built my own scrolling mechanism for long texts with the remote, since no ready-made library exists.",
  ],
  assistant: [
    'I explore how voice and AI simplify products.',
    'The AI runs on the Android device itself, with speech, language and synthesis tuned for little memory and CPU, integrating TV and smartphone.',
  ],
}

const experienceResults: Record<MilestoneId, string> = {
  stock: 'Reliable balance and inventory straight from the phone.',
  gateway: 'Integrations that recover on their own, without losing or duplicating deliveries.',
  mobile: 'Works offline, with fewer calls and less battery.',
  tv: 'Always-visible focus, navigable long texts and light screens.',
  assistant: 'Voice as the main interface, running on the device.',
}

const milestones: Record<MilestoneId, { title: string; short: string; category: string }> = {
  gateway: { title: 'Webhooks & APIs Gateway', short: 'Resilient backend', category: 'Backend' },
  mobile: { title: 'Offline-First Mobile App', short: 'Batch sync', category: 'Mobile' },
  tv: { title: 'Smart TV & Big-Screen Experience', short: 'Smooth navigation', category: 'Smart TV' },
  assistant: { title: 'Voice AI Assistant (TV + Smartphone)', short: 'On-device voice AI', category: 'On-device AI' },
  stock: { title: 'End-to-End Inventory Management', short: 'Web + Mobile + Backend', category: 'Full Stack' },
}

const skillAreas: Record<SkillCategory, { title: string; text: string }> = {
  Frontend: { title: 'Web interfaces', text: 'Fast, accessible, organized web.' },
  Backend: { title: 'APIs and integrations', text: 'Resilient services and webhooks.' },
  Mobile: { title: 'Android and cross-platform apps', text: 'From native to React Native, including Smart TV.' },
  Dados: { title: 'Databases', text: 'Modeling, queries and persistence.' },
  DevOps: { title: 'Delivery and infrastructure', text: 'Containers, pipelines and Linux.' },
  IA: { title: 'AI in products and daily work', text: 'Voice assistants with LLMs and, in development, Claude Code with custom skills for PRs, lint, pre-commit and regression testing.' },
}

const repos: Record<string, { description: string; updated: string }> = {
  TaskPlus: { description: 'Task board with Next.js and Firebase.', updated: 'Nov 2023' },
  'Ignite-teams': { description: "React Native app from Rocketseat's Ignite track.", updated: 'Jun 2023' },
  CompassFlix: { description: 'Movie project built in a team at Compass.', updated: 'Sep 2022' },
  'love-timeline': { description: "A couple's moments on a timeline.", updated: 'Nov 2025' },
}

export const en = {
  profile: {
    role: 'Full Stack Developer',
    scope: 'Web, Mobile, Smart TV & Systems',
    cv: `${import.meta.env.BASE_URL}resume-estevao-angeluz.pdf`,
    location: 'Manaus / AM, Brazil',
    education: 'Computer Science · UNINORTE (2020–2024)',
    tagline: 'Reliable apps and backends, from the TV to the server, even offline.',
    bio: 'Full Stack developer with a Computer Science degree, focused on Android, Smart TV and systems. At Venturus since 2024, now on a voice AI assistant.',
  },
  story,
  aboutSummary,
  ndaNote,
  experienceStories,
  experienceResults,
  milestones,
  skillAreas,
  repos,
  sections: [
    { id: 'sobre', label: 'About' },
    { id: 'stack', label: 'Stack' },
    { id: 'projetos', label: 'Projects' },
    { id: 'contato', label: 'Contact' },
  ],
}

import type { MilestoneId, SkillCategory, StoryStep } from '../data/portfolio'

const ndaNote = 'Projects under NDA: problem, solution and technologies.'

const story: StoryStep[] = [
  {
    id: 'inicio',
    label: 'Origin',
    zulegna: "Nice to meet you! I'm Zulegna, the island guide. Let me tell you how Estêvão got here.",
    title: 'How it began',
    text: 'I started out inspired by someone I admired. Today, I build practical, reliable digital solutions, with a proactive attitude, clean code, teamwork and consistent delivery in production.',
  },
  {
    id: 'meio',
    label: 'Journey',
    zulegna: 'Every step brought a new skill.',
    title: 'My journey',
    text: 'From interface to backend.',
    timeline: [
      {
        period: '2020 – 2024',
        title: 'B.Sc. in Computer Science',
        place: 'UNINORTE · Manaus',
        text: 'A foundation in software and systems.',
      },
      {
        period: '2024 – today',
        title: 'Full Stack Developer',
        place: 'Technology Innovation Center',
        text: 'Web, Mobile, Smart TV and backends.',
        tags: ['Kotlin/Android', 'Jetpack Compose', 'React Native', 'React', 'NestJS'],
      },
      {
        period: '2026 – today',
        title: 'Voice AI assistant (TV + smartphone)',
        place: 'Current project',
        text: 'TV and phone with LLMs, speech and voice.',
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
    text: 'Each object on the island is an area I work in.',
  },
]

const aboutSummary = {
  title: 'My journey',
  text: 'I started out inspired by someone I admired. Today, I build practical, reliable digital solutions, with a proactive attitude, clean code, teamwork and consistent delivery in production.',
}

const experienceStories: Record<MilestoneId, string[]> = {
  stock: [
    'Balance diverged from physical stock.',
    'Central API, web panel and inventory app, deployed via CI/CD.',
  ],
  gateway: [
    'Integrations must survive destinations going down.',
    'Queue per destination, retry with backoff and idempotency.',
  ],
  mobile: [
    "An app can't stop without a network.",
    'Local database as the base; the network only syncs.',
  ],
  tv: [
    'Touch does not work with a remote control.',
    'Focus navigation, adaptive layout and caching.',
    'I built my own scrolling mechanism for long texts.',
  ],
  assistant: [
    'Voice and AI to simplify products.',
    'AI running on the device itself, integrating TV and smartphone.',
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
  IA: { title: 'AI in products and daily work', text: 'Voice assistants and Claude Code with custom skills for PRs, lint and tests.' },
}

const repos: Record<string, { description: string; updated: string }> = {
  'exploratory-charter': { description: 'Exploratory testing tool: plan sessions, log findings and send bugs to Azure DevOps or Jira.', updated: 'Dec 2026' },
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
    value: 'I deliver software end to end, from the TV interface to the production backend.',
    bio: 'Web, Mobile, Smart TV & Systems',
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

import type { MilestoneId, SkillCategory, StoryStep } from '../data/portfolio'

const ndaNote = 'Real experience, under NDA: I share the problem, the technical decisions and the technologies, without any client data.'

const story: StoryStep[] = [
  {
    id: 'inicio',
    label: 'Origin',
    zulegna: "Nice to meet you! I'm Zulegna, the guide of this island. Let me tell you how Estêvão got here.",
    title: 'How it all began',
    text: 'I got into the field thanks to my brother. His support sparked my passion for building things and solving problems, which is why everything I do is done with care, attention and quality.',
    facts: ['Computer Science · UNINORTE', 'Web, Mobile, Smart TV & Systems'],
  },
  {
    id: 'meio',
    label: 'Journey',
    zulegna: 'Every step of this path brought a new skill. Come take a look!',
    title: 'My journey',
    text: 'I deliver software end to end: from the interface on the TV and the phone to the backend that holds it all together.',
    timeline: [
      {
        period: '2020 – 2024',
        title: 'B.Sc. in Computer Science',
        place: 'UNINORTE · Manaus',
        text: 'Training in software and systems development, which led me to my first job in the field.',
      },
      {
        period: '2024 – today',
        title: 'Full Stack Developer',
        place: 'Venturus — Technology Innovation Center',
        text: 'Web, Mobile, Smart TV and embedded systems: from big-screen interfaces to inventory and automation backends, focused on quality and reliability.',
        tags: ['Kotlin/Android', 'Jetpack Compose', 'React Native', 'React', 'NestJS'],
      },
      {
        period: '2026 – today',
        title: 'Voice AI assistant (TV + smartphone)',
        place: 'Venturus — current project',
        text: 'Integration between TV and phone using language models, speech recognition and voice synthesis.',
        tags: ['LLMs / NLP', 'STT / TTS'],
      },
    ],
  },
  {
    id: 'experiencias',
    label: 'Stories',
    zulegna: "The projects are confidential, so I only tell what can be told.",
    title: "What I've lived through in practice",
    text: ndaNote,
  },
  {
    id: 'fim',
    label: 'Invitation',
    zulegna: "Now it's up to you: how about building something together with Estêvão?",
    title: "Let's build together",
    text: 'Explore the island: each object represents an area I work in, in short form. If one of them makes sense for your team, let’s talk.',
  },
]

const experienceStories: Record<MilestoneId, string[]> = {
  stock: [
    "The system's balance diverged from the physical stock because of manual counts.",
    'I built a central API with the full history of movements, a web management panel and a mobile app for inventory. The balance became reliable and deployment was automated with CI/CD.',
  ],
  gateway: [
    'Integrations must stay reliable even when a destination goes down.',
    'I used a queue per destination, with retry and backoff, and idempotency keys so a delivery is never duplicated. Logs and metrics show what was delivered and what failed.',
  ],
  mobile: [
    "An app can't stop just because the network is gone.",
    'The local database became the base of the interface and the network only handles sync: pending operations go out in batches when the connection returns.',
  ],
  tv: [
    'Touch-first interfaces work poorly with a remote control.',
    'I built focus-based D-pad navigation, an adaptive layout and caching to keep screens fast on modest devices.',
  ],
  assistant: [
    'Today I explore how voice and AI make products simpler.',
    'The AI runs on the Android device itself: speech, language and synthesis optimized for little memory and CPU, integrating TV and smartphone.',
  ],
}

const milestones: Record<MilestoneId, { title: string; short: string; category: string }> = {
  gateway: { title: 'Webhooks & APIs Gateway', short: 'Resilient backend', category: 'Backend' },
  mobile: { title: 'Offline-First Mobile App', short: 'Batch sync', category: 'Mobile' },
  tv: { title: 'Smart TV & Big-Screen Experience', short: 'Smooth navigation', category: 'Smart TV' },
  assistant: { title: 'Voice AI Assistant (TV + Smartphone)', short: 'On-device voice AI', category: 'On-device AI' },
  stock: { title: 'End-to-End Inventory Management', short: 'Web + Mobile + Backend', category: 'Full Stack' },
}

const skillAreas: Record<SkillCategory, { title: string; text: string }> = {
  Frontend: { title: 'Web interfaces', text: 'Fast, accessible and well-organized web applications.' },
  Backend: { title: 'APIs and integrations', text: 'Resilient services and webhooks, production-ready.' },
  Mobile: { title: 'Android and cross-platform apps', text: 'From native apps to React Native, including Smart TV.' },
  Dados: { title: 'Databases', text: 'Reliable modeling, queries and persistence.' },
  DevOps: { title: 'Delivery and infrastructure', text: 'Containers, pipelines and Linux environments.' },
  IA: { title: 'Artificial intelligence', text: 'Voice assistants with LLMs, speech and natural language.' },
}

const repos: Record<string, { description: string; updated: string }> = {
  TaskPlus: { description: 'Task board built with Next.js and Firebase.', updated: 'Nov 2023' },
  'Ignite-teams': { description: "Mobile app (React Native) from Rocketseat's Ignite track.", updated: 'Jun 2023' },
  CompassFlix: { description: 'Movie project built as a team at Compass.', updated: 'Sep 2022' },
  'love-timeline': { description: "A couple's special moments on a timeline.", updated: 'Nov 2025' },
}

export const en = {
  profile: {
    role: 'Full Stack Developer',
    scope: 'Web, Mobile, Smart TV & Systems',
    cv: `${import.meta.env.BASE_URL}resume-estevao-angeluz.pdf`,
    location: 'Manaus / AM, Brazil',
    education: 'Computer Science · UNINORTE (2020–2024)',
    bio: 'Full Stack Developer with a Computer Science degree, focused on Android, Smart TV and systems. At Venturus since 2024, I now work on a voice AI assistant.',
  },
  story,
  ndaNote,
  experienceStories,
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

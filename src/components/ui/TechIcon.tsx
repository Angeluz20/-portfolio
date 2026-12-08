import {
  siAndroid,
  siDocker,
  siGithubactions,
  siJetpackcompose,
  siKotlin,
  siLinux,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTypeorm,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

interface TechIconProps {
  name: string
  size?: number
}

const BRANDS: Record<string, { icon: SimpleIcon; mono?: boolean }> = {
  React: { icon: siReact },
  'Next.js': { icon: siNextdotjs, mono: true },
  TypeScript: { icon: siTypescript },
  'Node.js': { icon: siNodedotjs },
  NestJS: { icon: siNestjs },
  'React Native': { icon: siReact },
  'Kotlin/Android': { icon: siKotlin },
  Android: { icon: siAndroid },
  'Jetpack Compose': { icon: siJetpackcompose },
  MySQL: { icon: siMysql },
  PostgreSQL: { icon: siPostgresql },
  TypeORM: { icon: siTypeorm },
  Docker: { icon: siDocker },
  'CI/CD': { icon: siGithubactions },
  Linux: { icon: siLinux },
}

const SPARK = 'M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zm7 11l.9 2.6L22.5 16l-2.6.9L19 19.5l-.9-2.6-2.6-.9 2.6-.9L19 13zM6 15l.9 2.6L9.5 18.5l-2.6.9L6 22l-.9-2.6L2.5 18.5l2.6-.9L6 15z'

const GENERIC: Record<string, string> = {
  'Claude Code': SPARK,
  'Agent skills': SPARK,
  MCP: SPARK,
  'SQL Server': 'M12 3C7.6 3 4 4.3 4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0-1.7-3.6-3-8-3zm0 2c3.9 0 6 .9 6 1s-2.1 1-6 1-6-.9-6-1 2.1-1 6-1zm6 13c0 .1-2.1 1-6 1s-6-.9-6-1v-2.2c1.5.8 3.7 1.2 6 1.2s4.5-.4 6-1.2V18zm0-4c0 .1-2.1 1-6 1s-6-.9-6-1v-2.2c1.5.8 3.7 1.2 6 1.2s4.5-.4 6-1.2V14zm0-4c0 .1-2.1 1-6 1s-6-.9-6-1V8.8C7.5 9.6 9.7 10 12 10s4.5-.4 6-1.2V10z',
  'LLMs / NLP': 'M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zm7 11l.9 2.6L22.5 16l-2.6.9L19 19.5l-.9-2.6-2.6-.9 2.6-.9L19 13zM6 15l.9 2.6L9.5 18.5l-2.6.9L6 22l-.9-2.6L2.5 18.5l2.6-.9L6 15z',
  'STT / TTS': 'M12 15a3.5 3.5 0 003.5-3.5v-6a3.5 3.5 0 00-7 0v6A3.5 3.5 0 0012 15zm6-3.5a1 1 0 10-2 0 4 4 0 01-8 0 1 1 0 10-2 0 6 6 0 005 5.9V20H9a1 1 0 100 2h6a1 1 0 100-2h-2v-2.6a6 6 0 005-5.9z',
}

export function TechIcon({ name, size = 16 }: TechIconProps) {
  const brand = BRANDS[name]
  const generic = GENERIC[name]
  const path = brand ? brand.icon.path : generic
  if (!path) return null
  const fill = brand && !brand.mono ? `#${brand.icon.hex}` : 'currentColor'

  return (
    <svg
      className="tech-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
}

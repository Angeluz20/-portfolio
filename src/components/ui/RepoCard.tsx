import { featuredRepos, repoPosters } from '../../data/portfolio'
import type { GithubRepo } from '../../hooks/useGithubRepos'
import { ExternalIcon, GithubIcon, StarIcon } from './Icons'

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  Java: '#b07219',
  Kotlin: '#a97bff',
  CSS: '#563d7c',
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' })

interface RepoCardProps {
  repo: GithubRepo
  highlight?: boolean
}

export function RepoCard({ repo, highlight = true }: RepoCardProps) {
  const note = featuredRepos[repo.name]
  const cover = repoPosters[repo.name]
  return (
    <a className="repo" data-featured={highlight} href={repo.html_url} target="_blank" rel="noreferrer noopener">
      {cover && <img className="repo__poster" src={cover} alt={`Capa do projeto ${repo.name}`} width={800} height={500} loading="lazy" decoding="async" />}
      <span className="repo__top">
        <GithubIcon />
        <strong className="repo__name">{repo.name}</strong>
        <ExternalIcon className="repo__ext" />
      </span>
      {(note ?? repo.description) && <span className="repo__desc">{note ?? repo.description}</span>}
      <span className="repo__meta">
        {repo.language && (
          <span className="repo__lang">
            <i style={{ background: LANGUAGE_COLORS[repo.language] ?? '#8b8fa8' }} aria-hidden="true" />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="repo__lang">
            <StarIcon /> {repo.stargazers_count}
          </span>
        )}
        <span>Atualizado em {dateFormat.format(new Date(repo.pushed_at))}</span>
      </span>
    </a>
  )
}

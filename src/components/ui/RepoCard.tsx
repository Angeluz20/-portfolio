import { repoPosters, repoUrl, type FeaturedRepo } from '../../data/portfolio'
import { useT } from '../../i18n'
import { ExternalIcon, GithubIcon } from './Icons'

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  Java: '#b07219',
  Kotlin: '#a97bff',
  CSS: '#563d7c',
}

interface RepoCardProps {
  repo: FeaturedRepo
}

export function RepoCard({ repo }: RepoCardProps) {
  const t = useT()
  const cover = repoPosters[repo.name]
  return (
    <div className="repo" data-featured="true">
      <a className="repo__main" href={repoUrl(repo.name)} target="_blank" rel="noreferrer noopener">
        {cover && <img className="repo__poster" src={cover} alt={t.repos.coverAlt(repo.name)} width={800} height={500} loading="lazy" decoding="async" />}
        <span className="repo__top">
          <GithubIcon />
          <strong className="repo__name">{repo.name}</strong>
          <ExternalIcon className="repo__ext" />
        </span>
        <span className="repo__desc">{repo.description}</span>
      </a>
      <span className="repo__meta">
        {repo.language && (
          <span className="repo__lang">
            <i style={{ background: LANGUAGE_COLORS[repo.language] ?? '#8b8fa8' }} aria-hidden="true" />
            {repo.language}
          </span>
        )}
        <span>{t.repos.updated(repo.updated)}</span>
      </span>
      {repo.demo && (
        <a className="repo__demo" href={repo.demo} target="_blank" rel="noreferrer noopener">
          {t.repos.demo} <ExternalIcon />
        </a>
      )}
    </div>
  )
}

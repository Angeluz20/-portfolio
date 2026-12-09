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
  const url = repoUrl(repo.name)
  return (
    <article className="pcard">
      <a className="pcard__media" href={url} target="_blank" rel="noreferrer noopener" aria-label={repo.name}>
        {cover ? (
          <img className="pcard__poster" src={cover} alt={t.repos.coverAlt(repo.name)} width={800} height={500} loading="lazy" decoding="async" />
        ) : (
          <span className="pcard__poster pcard__poster--empty" aria-hidden="true">
            <GithubIcon />
          </span>
        )}
        <span className="pcard__open" aria-hidden="true">
          <ExternalIcon />
        </span>
      </a>
      <div className="pcard__body">
        <h3 className="pcard__name">{repo.name}</h3>
        <p className="pcard__desc">{repo.description}</p>
        <p className="pcard__meta">
          {repo.language && (
            <span className="pcard__lang">
              <i style={{ background: LANGUAGE_COLORS[repo.language] ?? '#8b8fa8' }} aria-hidden="true" />
              {repo.language}
            </span>
          )}
          <span>{repo.updated}</span>
        </p>
      </div>
      <div className="pcard__actions">
        <a className="pcard__btn" href={url} target="_blank" rel="noreferrer noopener">
          <GithubIcon /> {t.repos.code}
        </a>
        {repo.demo && (
          <a className="pcard__btn pcard__btn--primary" href={repo.demo} target="_blank" rel="noreferrer noopener">
            {t.repos.demo} <ExternalIcon />
          </a>
        )}
      </div>
    </article>
  )
}

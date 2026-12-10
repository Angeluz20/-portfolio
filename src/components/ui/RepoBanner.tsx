import { repoPosters, repoUrl, type FeaturedRepo } from '../../data/portfolio'
import { useT } from '../../i18n'
import { ExternalIcon, GithubIcon } from './Icons'

interface RepoBannerProps {
  repo: FeaturedRepo
}

export function RepoBanner({ repo }: RepoBannerProps) {
  const t = useT()
  const cover = repoPosters[repo.name]
  const url = repoUrl(repo.name)
  const primary = repo.demo ?? url
  return (
    <article className="rbanner">
      <a className="rbanner__media" href={primary} target="_blank" rel="noreferrer noopener" aria-label={repo.name}>
        {cover && (
          <img src={cover} alt={t.repos.coverAlt(repo.name)} width={800} height={500} loading="lazy" decoding="async" />
        )}
      </a>
      <div className="rbanner__body">
        <span className="rbanner__badge">{t.simple.featuredBadge}</span>
        <h3 className="rbanner__name">{repo.name}</h3>
        <p className="rbanner__desc">{repo.description}</p>
        <p className="rbanner__meta">
          {repo.language && <span>{repo.language}</span>}
          <span>{repo.updated}</span>
        </p>
        <div className="rbanner__actions">
          {repo.demo && (
            <a className="pcard__btn pcard__btn--primary" href={repo.demo} target="_blank" rel="noreferrer noopener">
              {t.repos.demo} <ExternalIcon />
            </a>
          )}
          <a className="pcard__btn" href={url} target="_blank" rel="noreferrer noopener">
            <GithubIcon /> {t.repos.code}
          </a>
        </div>
      </div>
    </article>
  )
}

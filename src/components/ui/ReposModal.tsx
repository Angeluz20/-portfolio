import { useEffect, useMemo, useRef } from 'react'
import { featuredRepos, profile } from '../../data/portfolio'
import { useEscape } from '../../hooks/useEscape'
import { useGithubRepos, type GithubRepo } from '../../hooks/useGithubRepos'
import { CloseIcon, ExternalIcon, GithubIcon, StarIcon } from './Icons'

interface ReposModalProps {
  open: boolean
  onClose: () => void
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  Java: '#b07219',
  Kotlin: '#a97bff',
  CSS: '#563d7c',
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' })

export function ReposModal({ open, onClose }: ReposModalProps) {
  const requested = useRef(false)
  if (open) requested.current = true
  const { state, retry } = useGithubRepos(profile.githubUser, requested.current)
  const closeRef = useRef<HTMLButtonElement>(null)

  const featured = useMemo(() => {
    if (state.status !== 'ready') return []
    const order = Object.keys(featuredRepos)
    return state.repos
      .filter((r) => r.name in featuredRepos)
      .sort((x, y) => order.indexOf(x.name) - order.indexOf(y.name))
  }, [state])

  const repoItem = (repo: GithubRepo, highlight: boolean) => {
    const note = featuredRepos[repo.name]
    return (
      <li key={repo.id}>
        <a className="repo" data-featured={highlight} href={repo.html_url} target="_blank" rel="noreferrer noopener">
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
      </li>
    )
  }

  useEscape(open, onClose)
  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  return (
    <div
      className="modal"
      data-open={open}
      aria-hidden={!open}
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal__card modal__card--wide glass" role="dialog" aria-modal="true" aria-labelledby="repos-title">
        <header className="modal__head">
          <div>
            <h2 id="repos-title">Projetos no GitHub</h2>
            <p className="muted">
              <a href={profile.github} target="_blank" rel="noreferrer noopener">@{profile.githubUser}</a> · dados ao vivo da API pública
            </p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Fechar repositórios">
            <CloseIcon />
          </button>
        </header>

        <div className="repos" aria-live="polite">
          {(state.status === 'idle' || state.status === 'loading') && <p className="muted">Carregando repositórios…</p>}

          {state.status === 'error' && (
            <div className="repos__error">
              <p>{state.message}</p>
              <button type="button" className="btn btn--small" onClick={retry}>Tentar de novo</button>
            </div>
          )}

          {state.status === 'ready' && featured.length === 0 && <p className="muted">Nenhum projeto em destaque encontrado.</p>}

          {state.status === 'ready' && featured.length > 0 && (
            <ul className="repos__list">{featured.map((repo) => repoItem(repo, true))}</ul>
          )}
        </div>
      </div>
    </div>
  )
}

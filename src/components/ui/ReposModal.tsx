import { useEffect, useRef } from 'react'
import { useContent, useT } from '../../i18n'
import { useEscape } from '../../hooks/useEscape'
import { CloseIcon } from './Icons'
import { RepoCard } from './RepoCard'

interface ReposModalProps {
  open: boolean
  onClose: () => void
}

export function ReposModal({ open, onClose }: ReposModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const t = useT()
  const { featuredRepos, profile } = useContent()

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
            <h2 id="repos-title">{t.repos.title}</h2>
            <p className="muted">
              <a href={profile.github} target="_blank" rel="noreferrer noopener">@{profile.githubUser}</a> · {t.repos.featured}
            </p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label={t.repos.closeAria}>
            <CloseIcon />
          </button>
        </header>

        <div className="repos">
          <ul className="repos__list">
            {featuredRepos.map((repo) => (
              <li key={repo.name}>
                <RepoCard repo={repo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

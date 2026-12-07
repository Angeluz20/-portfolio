import { useEffect, useRef, useState } from 'react'
import type { Milestone } from '../../data/portfolio'
import { TechIcon } from './TechIcon'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons'

interface HobbitBubbleProps {
  milestone: Milestone

  mode: 'hint' | 'explain'

  intro?: boolean

  onIntroSeen?: () => void
  onClose: () => void
}

const PAGES = ['O problema', 'Por dentro', 'Desafios', 'Feito com'] as const

function useIsolatedEvents<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const stop = (event: Event) => event.stopPropagation()
    const events = ['pointerdown', 'wheel', 'touchstart'] as const
    events.forEach((name) => el.addEventListener(name, stop, { passive: true }))
    return () => events.forEach((name) => el.removeEventListener(name, stop))
  }, [])
  return ref
}

export function HobbitBubble({ milestone, mode, intro: introProp = false, onIntroSeen, onClose }: HobbitBubbleProps) {
  const [page, setPage] = useState(0)

  const [intro] = useState(introProp)
  const ref = useIsolatedEvents<HTMLDivElement>()
  const style = { ['--tint' as string]: milestone.color }

  useEffect(() => {
    if (intro && mode === 'hint') onIntroSeen?.()
  }, [intro, mode, onIntroSeen])
  useEffect(() => {
    if (intro && mode === 'explain' && page > 0) onIntroSeen?.()
  }, [intro, mode, page, onIntroSeen])

  if (mode === 'hint') {
    return (
      <div className="hbubble hbubble--hint" style={style}>
        <span className="hbubble__name hbubble__name--hint">Zulegna</span>
        {intro && (
          <>
            Prazer! Eu sou o <strong>Zulegna</strong>, guia desta ilha.{' '}
          </>
        )}
        Quer saber sobre <strong>{milestone.short}</strong>? Clique em mim!
      </div>
    )
  }

  const last = page === PAGES.length - 1

  return (
    <div ref={ref} className="hbubble" style={style} role="dialog" aria-label={`Explicação: ${milestone.title}`}>
      <div className="hbubble__speaker" aria-live="polite">
        <span className="hbubble__avatar" aria-hidden="true">Z</span>
        <span className="hbubble__name">Zulegna</span>
        <span className="hbubble__talk" aria-label="está falando">
          <i />
          <i />
          <i />
        </span>
      </div>
      <header className="hbubble__head">
        <span className="hbubble__cat">{milestone.category}</span>
        <button type="button" className="hbubble__close" onClick={onClose} aria-label="Fechar explicação">
          <CloseIcon />
        </button>
      </header>
      <h2 className="hbubble__title">{milestone.title}</h2>

      <div key={page} className="hbubble__page">
        <h3>{PAGES[page]}</h3>
        {page === 0 && (
          <p>
            {intro && (
              <>
                Prazer! Eu sou o <strong>Zulegna</strong>, guia desta ilha. Tudo o que eu explico aqui é experiência real do que o Estêvão já trabalhou e trabalha ao longo da sua trajetória. Os projetos são confidenciais (NDA), então eu conto o que dá para contar.{' '}
              </>
            )}
            {milestone.problem}
          </p>
        )}
        {page === 1 && (
          <ol className="hbubble__steps">
            {milestone.architecture.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {page === 2 && (
          <ul className="hbubble__challenges">
            {milestone.challenges.map((c) => (
              <li key={c.problem}>
                <strong>{c.problem}</strong>
                <span>{c.solution}</span>
              </li>
            ))}
          </ul>
        )}
        {page === 3 && (
          <>
            <ul className="hbubble__tags">
              {milestone.stack.map((s) => (
                <li key={s}>
                  <TechIcon name={s} size={14} />
                  {s}
                </li>
              ))}
            </ul>
            <ul className="hbubble__bullets">
              {milestone.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="hbubble__note">Experiência real da trajetória do Estêvão. Por confidencialidade (NDA), o projeto em si não pode ser exposto: aqui o foco está no problema, na solução e nas tecnologias.</p>
          </>
        )}
      </div>

      <footer className="hbubble__foot">
        <button type="button" className="hbubble__nav" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} aria-label="Página anterior">
          <ArrowLeftIcon />
        </button>
        <span className="hbubble__dots" aria-label={`Página ${page + 1} de ${PAGES.length}`}>
          {PAGES.map((name, i) => (
            <i key={name} data-active={i === page} />
          ))}
        </span>
        {last ? (
          <button type="button" className="hbubble__nav hbubble__nav--done" onClick={onClose}>
            Entendi
          </button>
        ) : (
          <button type="button" className="hbubble__nav hbubble__nav--next" onClick={() => setPage((p) => p + 1)} aria-label="Próxima página">
            Continuar <ArrowRightIcon />
          </button>
        )}
      </footer>
    </div>
  )
}

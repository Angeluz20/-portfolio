import { useEffect, useRef, useState } from 'react'
import { profile, story } from '../../data/portfolio'
import { ExperienceStory } from './ExperienceStory'
import { Timeline } from './Timeline'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'

interface AboutBubbleProps {
  intro?: boolean
  leaving?: boolean
  onClose?: () => void
  onSkip?: () => void
  onExplore: () => void
  onContact: () => void
}

export function AboutBubble({ intro = false, leaving = false, onClose, onSkip, onExplore, onContact }: AboutBubbleProps) {
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const stop = (event: Event) => event.stopPropagation()
    const names = ['pointerdown', 'wheel', 'touchstart'] as const
    names.forEach((name) => el.addEventListener(name, stop, { passive: true }))
    return () => names.forEach((name) => el.removeEventListener(name, stop))
  }, [])

  const step = story[index] ?? story[0]
  if (!step) return null
  const isLast = index === story.length - 1

  return (
    <div ref={ref} className={intro ? 'about about--intro' : 'about'} data-leaving={leaving} style={{ ['--tint' as string]: '#5b5bd6' }} role="dialog" aria-label={`Sobre ${profile.name}`}>
      <header className="about__banner">
        {!intro && (
          <button type="button" className="about__close" onClick={onClose} aria-label="Fechar">
            <CloseIcon />
          </button>
        )}
        <span className="about__badge">{intro ? 'Mago · Deixe-me apresentar o Estêvão' : 'Sobre mim'}</span>
      </header>
      <div className="about__who">
        <img className="about__photo" src={profile.photo} alt={`Foto de ${profile.name}`} width={84} height={84} />
        <div>
          <strong className="about__name">{profile.name}</strong>
          <span className="about__role">{profile.role}</span>
          <span className="about__where">
            {profile.location}
          </span>
        </div>
      </div>

      <div className="steps-bar" role="tablist" aria-label="Minha história">
        {story.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className="steps-bar__item"
            data-done={i <= index}
            onClick={() => setIndex(i)}
          >
            <span className="steps-bar__line" aria-hidden="true" />
            <span className="steps-bar__label">{s.label}</span>
          </button>
        ))}
      </div>

      <div key={step.id} className="about__page story">
        <h2 className="story__title">{step.title}</h2>
        <p className="story__text">{step.text}</p>
        {step.facts && (
          <ul className="story__facts">
            {step.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        {step.timeline && <Timeline items={step.timeline} />}
        {step.id === 'experiencias' && <ExperienceStory />}
        {isLast && (
          <div className="hero__actions">
            <button type="button" className="btn btn--ghost" onClick={onContact}>
              <MailIcon /> Falar comigo
            </button>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon /> GitHub
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedinIcon /> LinkedIn
            </a>
            <a className="btn btn--ghost" href={profile.lattes} target="_blank" rel="noreferrer noopener">
              Lattes
            </a>
          </div>
        )}
      </div>

      <footer className="about__foot">
        {intro && (
          <button type="button" className="about__skip" onClick={onSkip}>
            Pular
          </button>
        )}
        <button type="button" className="about__prev" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} aria-label="Anterior">
          <ArrowLeftIcon />
        </button>
        <span className="hbubble__dots">
          {story.map((s, i) => (
            <i key={s.id} data-active={i === index} />
          ))}
        </span>
        {isLast ? (
          <button type="button" className="about__cta" onClick={onExplore}>
            Explorar a ilha <ArrowRightIcon />
          </button>
        ) : (
          <button type="button" className="about__next" onClick={() => setIndex((i) => i + 1)} aria-label="Próximo">
            <ArrowRightIcon />
          </button>
        )}
      </footer>
    </div>
  )
}

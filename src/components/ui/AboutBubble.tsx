import { lazy, Suspense, useState } from 'react'
import { useContent, useT } from '../../i18n'
import { useEscape } from '../../hooks/useEscape'
import { ExperienceStory } from './ExperienceStory'
import { Timeline } from './Timeline'
import { ZulegnaAvatar } from './ZulegnaAvatar'

const ZulegnaStage = lazy(() => import('../scene3d/ZulegnaStage').then((m) => ({ default: m.ZulegnaStage })))
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'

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
  const t = useT()
  const { profile, story } = useContent()
  useEscape(!intro, onClose ?? onExplore)

  const step = story[index] ?? story[0]
  if (!step) return null
  const isLast = index === story.length - 1

  return (
    <div className="abt" data-leaving={leaving} role="dialog" aria-label={t.about.aria(profile.name)}>
      <aside className="abt__side">
        <div className="abt__who">
          <img className="abt__photo avatar--day" src={profile.avatar} alt={t.about.photoAlt(profile.name)} width={180} height={180} />
          <img className="abt__photo avatar--night" src={profile.avatarNight} alt="" aria-hidden="true" width={180} height={180} />
          <div className="abt__id">
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
            <small>{profile.location}</small>
          </div>
        </div>
        <div className="abt__steps" role="tablist" aria-label={t.about.stepsAria}>
          {story.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className="abt__step"
              onClick={() => setIndex(i)}
            >
              <i>{i + 1}</i>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="abt__main">
        {!intro && (
          <button type="button" className="abt__close" onClick={onClose} aria-label={t.close}>
            <CloseIcon />
          </button>
        )}


        <div key={step.id} className="abt__page">
          <small className="abt__kicker">{t.about.chapter(index + 1, story.length)}</small>
          <h2 className="abt__title">{step.title}</h2>
          <p className="abt__text">{step.text}</p>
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
            <div className="abt__actions">
              <button type="button" className="btn btn--primary" onClick={onContact}>
                <MailIcon /> {t.about.talk}
              </button>
              <a className="btn btn--ghost" href={profile.cv} download>
                <DownloadIcon /> {t.about.cv}
              </a>
              <a className="btn btn--ghost btn--icon" href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                <GithubIcon />
                <span className="abt__label">GitHub</span>
              </a>
              <a className="btn btn--ghost btn--icon" href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <LinkedinIcon />
                <span className="abt__label">LinkedIn</span>
              </a>
            </div>
          )}
        </div>

        <div className="abt__guide">
          <Suspense fallback={<ZulegnaAvatar size={72} />}>
            <ZulegnaStage size={88} />
          </Suspense>
          <p key={step.id} className="abt__say">
            <strong>Zulegna</strong>
            <span>{step.zulegna}</span>
          </p>
        </div>
        <footer className="abt__foot">
          {intro && (
            <button type="button" className="about__skip" onClick={onSkip}>
              {t.about.skip}
            </button>
          )}
          <button type="button" className="about__prev" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} aria-label={t.about.prev}>
            <ArrowLeftIcon />
          </button>
          <span className="hbubble__dots">
            {story.map((s, i) => (
              <i key={s.id} data-active={i === index} />
            ))}
          </span>
          {isLast ? (
            <button type="button" className="about__cta" onClick={onExplore}>
              {t.about.explore} <ArrowRightIcon />
            </button>
          ) : (
            <button type="button" className="about__next" onClick={() => setIndex((i) => i + 1)} aria-label={t.about.next}>
              <ArrowRightIcon />
            </button>
          )}
        </footer>
      </section>
    </div>
  )
}

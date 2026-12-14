import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { certifications, coreStack, profile as baseProfile, skillCategories, skills, type SkillCategory } from '../../data/portfolio'
import { useContent, useT } from '../../i18n'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from './Icons'
import { ExperienceStory } from './ExperienceStory'
import { RepoBanner } from './RepoBanner'
import { RepoCard } from './RepoCard'
import { TechIcon } from './TechIcon'
import { Timeline } from './Timeline'

interface SimpleViewProps {
  onContact: () => void
}

const whatsappUrl = `https://wa.me/${baseProfile.phone.replace(/\D/g, '')}`

export function SimpleView({ onContact }: SimpleViewProps) {
  const t = useT()
  const { profile, aboutSummary, skillAreas, story, featuredRepos } = useContent()
  const greeting = t.simple.hello(profile.name.split(' ')[0] ?? profile.name)
  const groups = useMemo(
    () =>
      skillCategories
        .filter((c): c is SkillCategory => c !== 'Todas')
        .map((c) => ({ category: c, items: skills.filter((s) => s.category === c) })),
    [],
  )

  const rootRef = useRef<HTMLDivElement>(null)

  const sectionsOf = useCallback(() => Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.simple__section') ?? []), [])

  const currentIndex = useCallback(() => {
    const list = sectionsOf()
    const probe = window.innerHeight * 0.35
    let found = 0
    list.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= probe) found = i
    })
    return found
  }, [sectionsOf])

  const goTo = useCallback(
    (index: number) => {
      const list = sectionsOf()
      const target = list[Math.max(0, Math.min(list.length - 1, index))]
      if (!target) return
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      target.classList.remove('sec-enter')
      void target.offsetWidth
      target.classList.add('sec-enter')
      window.setTimeout(() => target.classList.remove('sec-enter'), 1600)
    },
    [sectionsOf],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      if (document.querySelector('.modal[data-open="true"]')) return
      const key = event.key
      if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(key)) return
      const list = sectionsOf()
      const index = currentIndex()
      const rect = list[index]?.getBoundingClientRect()
      if (!rect) return
      const forward = key === 'ArrowDown' || key === 'ArrowRight'
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        const tallBelow = forward && rect.bottom > window.innerHeight + 48
        const tallAbove = !forward && rect.top < -48
        if (tallBelow || tallAbove) {
          event.preventDefault()
          rootRef.current?.scrollBy({ top: (forward ? 1 : -1) * Math.round(window.innerHeight * 0.3), behavior: 'smooth' })
          return
        }
      }
      event.preventDefault()
      goTo(index + (forward ? 1 : -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentIndex, goTo, sectionsOf])

  const [showCta, setShowCta] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('inicio')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setShowCta(!(entry?.isIntersecting ?? true)), { threshold: 0.1 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const origin = story[0]
  const experience = story[1]

  return (
    <div className="simple" ref={rootRef}>
      <svg className="sketch-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="rough" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
      </svg>
      <div className="simple__wrap">
        <section id="inicio" className="simple__section simple__section--hero" aria-label={t.simple.intro}>
        <header className="hero2">
          <figure className="hero2__portrait">
            <img className="avatar--day" src={profile.avatar} alt={t.about.photoAlt(profile.name)} width={360} height={450} />
            <img className="avatar--night" src={profile.avatarNight} alt="" aria-hidden="true" width={360} height={450} />
          </figure>
          <div className="hero2__text">
            <h1 className="hero2__hello" aria-label={greeting}>
              {greeting.split(' ').map((w, i, a) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={i === a.length - 1 ? 'hw hw--name' : 'hw'}
                  style={{ ['--i' as string]: i }}
                >
                  {w}
                </span>
              ))}
            </h1>
            <p className="hero2__headline">
              {profile.role}
              <br />
              {profile.value}
            </p>
            <p className="hero2__bio">{profile.bio}</p>
            <div className="hero2__actions">
              <button type="button" className="btn btn--primary" onClick={onContact}>
                <MailIcon /> {t.about.talk}
              </button>
              <a className="btn btn--ghost" href={profile.cv} download>
                <DownloadIcon /> {t.about.cv}
              </a>
              <a className="btn btn--ghost btn--icon" href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                <GithubIcon />
              </a>
              <a className="btn btn--ghost btn--icon" href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </header>
        <div className="hero-strip">
          <div className="hero-strip__row">
            <span className="hero-strip__label">{t.simple.coreStack}</span>
            <ul className="hero-strip__chips">
              {coreStack.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div className="hero-strip__row">
            <span className="hero-strip__label">{t.simple.verified}</span>
            <ul className="hero-strip__certs">
              {certifications.map((c) => (
                <li key={c.url}>
                  <a href={c.url} target="_blank" rel="noreferrer noopener">
                    <span aria-hidden="true">✓</span> {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </section>

        <section id="sobre" className="simple__section" aria-labelledby="sobre-t">
          <h2 id="sobre-t" className="simple__title">{t.simple.aboutTitle}</h2>
          <article className="simple__card glass simple__about">
            <div className="simple__about-text">
              <h3>{aboutSummary.title}</h3>
              <p>{aboutSummary.text}</p>
              {origin?.facts && (
                <ul className="story__facts">
                  {origin.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              )}
            </div>
            {experience?.timeline && <Timeline items={experience.timeline} />}
          </article>
          <h3 className="simple__subtitle">{story[2]?.title}</h3>
          <ExperienceStory />
        </section>

        <section id="stack" className="simple__section" aria-labelledby="stack-t">
          <h2 id="stack-t" className="simple__title">{t.simple.stackTitle}</h2>
          <div className="simple__grid simple__grid--stack">
            {groups.map(({ category, items }) => (
              <article key={category} className="simple__card glass">
                <h3>{skillAreas[category].title}</h3>
                <p>{skillAreas[category].text}</p>
                <ul className="pills">
                  {items.map((s) => (
                    <li key={s.name} className="pill">
                      <TechIcon name={s.name} />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="simple__section" aria-labelledby="projetos-t">
          <h2 id="projetos-t" className="simple__title">{t.simple.projectsTitle}</h2>
          {featuredRepos.filter((r) => r.highlight).map((repo) => (
            <RepoBanner key={repo.name} repo={repo} />
          ))}
          <div className="simple__grid simple__grid--repos">
            {featuredRepos.filter((r) => !r.highlight).map((repo) => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </section>

        <section id="contato" className="simple__section" aria-labelledby="contato-t">
          <h2 id="contato-t" className="simple__title">{t.simple.contactTitle}</h2>
          <article className="simple__card glass simple__contact">
            <p>{t.simple.contactLead}</p>
            <div className="simple__actions">
              <button type="button" className="btn btn--primary" onClick={onContact}>
                <MailIcon /> {t.simple.sendMessage}
              </button>
              <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer noopener">
                <WhatsappIcon /> WhatsApp
              </a>
              <a className="btn btn--ghost" href={profile.cv} download>
                <DownloadIcon /> {t.about.cv}
              </a>
              <a className="btn btn--ghost btn--icon" href={`mailto:${profile.email}`} aria-label={t.simple.emailAria(profile.email)}>
                <MailIcon />
              </a>
              <a className="btn btn--ghost btn--icon" href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
            </div>
          </article>
        </section>

        <button type="button" className="simple__cta btn btn--primary" data-show={showCta} onClick={onContact} tabIndex={showCta ? 0 : -1}>
          <MailIcon /> {t.about.talk}
        </button>

        <footer className="simple__foot">
          <div className="simple__foot-end">
            <small>© {new Date().getFullYear()} {profile.name} · {t.simple.built}</small>
            <button type="button" className="chip" onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t.simple.toTop}</button>
          </div>
        </footer>
      </div>
    </div>
  )
}

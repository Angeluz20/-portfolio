import { useEffect, useMemo, useState } from 'react'
import { certifications, profile as baseProfile, skillCategories, skills, type SkillCategory } from '../../data/portfolio'
import { useContent, useT } from '../../i18n'
import { DownloadIcon, ExternalIcon, GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from './Icons'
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
  const { profile, aboutSummary, ndaNote, skillAreas, story, featuredRepos } = useContent()
  const groups = useMemo(
    () =>
      skillCategories
        .filter((c): c is SkillCategory => c !== 'Todas')
        .map((c) => ({ category: c, items: skills.filter((s) => s.category === c) })),
    [],
  )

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
    <div className="simple">
      <div className="simple__wrap">
        <section id="inicio" className="simple__section simple__section--hero" aria-label={t.simple.intro}>
        <header className="simple__hero glass">
          <div className="simple__banner" aria-hidden="true" />
          <img className="simple__photo" src={profile.avatar} alt={t.about.photoAlt(profile.name)} width={132} height={132} />
          <div>
            <h1 className="simple__name">{profile.name}</h1>
            <p className="simple__role">{profile.role}</p>
            <p className="simple__where">{profile.location}</p>
          </div>
          <p className="simple__value">{profile.value}</p>
          <p className="simple__bio">{profile.bio}</p>
          <div className="simple__actions">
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
        </header>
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
          <p className="simple__lead">{ndaNote}</p>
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
            <article className="simple__card glass">
              <h3>{t.simple.certsTitle}</h3>
              <ul className="pills">
                {certifications.map((cert) => (
                  <li key={cert.url}>
                    <a className="pill pill--link" href={cert.url} target="_blank" rel="noreferrer noopener">
                      {cert.name}
                      <ExternalIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="projetos" className="simple__section" aria-labelledby="projetos-t">
          <h2 id="projetos-t" className="simple__title">{t.simple.projectsTitle}</h2>
          <p className="simple__lead">{t.simple.projectsLead}</p>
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
          <div className="simple__foot-main">
            <strong>{profile.name}</strong>
            <span>{profile.role} · {profile.location}</span>
          </div>
          <nav className="simple__foot-links" aria-label={t.simple.linksAria}>
            <a href={profile.github} target="_blank" rel="noreferrer noopener">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a>
            <a href={profile.lattes} target="_blank" rel="noreferrer noopener">Lattes</a>
            <a href={`mailto:${profile.email}`}>{t.simple.email}</a>
          </nav>
          <div className="simple__foot-end">
            <small>© {new Date().getFullYear()} {profile.name} · {t.simple.built}</small>
            <button type="button" className="chip" onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t.simple.toTop}</button>
          </div>
        </footer>
      </div>
    </div>
  )
}

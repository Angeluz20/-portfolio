import { useEffect, useMemo, useRef, useState } from 'react'
import { certifications, skillCategories, skills, type SkillCategory } from '../../data/portfolio'
import { useContent, useT } from '../../i18n'
import { CloseIcon, ExternalIcon, MilestoneIcon } from './Icons'
import { TechIcon } from './TechIcon'

interface SkillsWidgetProps {
  onClose: () => void
  onOpenExperience: () => void
}

export function SkillsWidget({ onClose, onOpenExperience }: SkillsWidgetProps) {
  const t = useT()
  const { milestones, skillAreas } = useContent()
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const stop = (event: Event) => event.stopPropagation()
    const names = ['pointerdown', 'wheel', 'touchstart'] as const
    names.forEach((name) => el.addEventListener(name, stop, { passive: true }))
    return () => names.forEach((name) => el.removeEventListener(name, stop))
  }, [])

  const groups = useMemo(
    () =>
      skillCategories
        .filter((c): c is SkillCategory => c !== 'Todas')
        .map((c) => ({ category: c, items: skills.filter((s) => s.category === c) })),
    [],
  )

  const usedIn = useMemo(
    () => (activeSkill ? milestones.filter((m) => m.stack.includes(activeSkill)) : []),
    [activeSkill, milestones],
  )

  return (
    <section ref={ref} className="hbubble sbubble" style={{ ['--tint' as string]: '#61b8e6' }} aria-labelledby="skills-title">
      <header className="sbubble__head">
        <h2 id="skills-title" className="widget-title">{t.skills.title}</h2>
        <span className="skills__count">{skills.length}</span>
        <button type="button" className="hbubble__close" onClick={onClose} aria-label={t.close}>
          <CloseIcon />
        </button>
      </header>

      <p className="sbubble__lead">{t.skills.lead}</p>

      <div className="sbubble__groups">
        {groups.map(({ category, items }) => (
          <section key={category} className="sgroup" aria-label={skillAreas[category].title}>
            <h3 className="sgroup__title">{skillAreas[category].title}</h3>
            <p className="sgroup__text">{skillAreas[category].text}</p>
            <ul className="pills">
              {items.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    className="pill"
                    aria-pressed={activeSkill === s.name}
                    onClick={() => setActiveSkill((cur) => (cur === s.name ? null : s.name))}
                  >
                    <TechIcon name={s.name} />
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="sgroup" aria-label={t.simple.certsTitle}>
          <h3 className="sgroup__title">{t.simple.certsTitle}</h3>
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
        </section>
      </div>

      <p className="skills__used" aria-live="polite">
        {activeSkill ? (
          <>
            <span>{t.skills.usedIn(activeSkill)}</span>
            {usedIn.map((m) => (
              <button
                key={m.id}
                type="button"
                className="used-link"
                title={m.title}
                onClick={onOpenExperience}
              >
                <MilestoneIcon id={m.id} /> {m.short}
              </button>
            ))}
          </>
        ) : (
          <span className="muted">{t.skills.hint}</span>
        )}
      </p>
    </section>
  )
}

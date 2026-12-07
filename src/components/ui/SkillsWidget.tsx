import { useEffect, useMemo, useRef, useState } from 'react'
import {
  milestones,
  skillAreas,
  skillCategories,
  skills,
  type MilestoneId,
  type SkillCategory,
} from '../../data/portfolio'
import { CloseIcon, MilestoneIcon } from './Icons'
import { TechIcon } from './TechIcon'

interface SkillsWidgetProps {
  onClose: () => void
  onOpenProject: (id: MilestoneId) => void
}

export function SkillsWidget({ onClose, onOpenProject }: SkillsWidgetProps) {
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
    [activeSkill],
  )

  return (
    <section ref={ref} className="hbubble sbubble" style={{ ['--tint' as string]: '#61b8e6' }} aria-labelledby="skills-title">
      <header className="sbubble__head">
        <h2 id="skills-title" className="widget-title">O que sei fazer</h2>
        <span className="skills__count">{skills.length}</span>
        <button type="button" className="hbubble__close" onClick={onClose} aria-label="Fechar">
          <CloseIcon />
        </button>
      </header>

      <p className="sbubble__lead">Tecnologias que uso no dia a dia, agrupadas pelo que sei fazer com elas.</p>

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
      </div>

      <p className="skills__used" aria-live="polite">
        {activeSkill ? (
          <>
            <span>{activeSkill} em:</span>
            {usedIn.map((m) => (
              <button
                key={m.id}
                type="button"
                className="used-link"
                title={m.title}
                onClick={() => onOpenProject(m.id)}
              >
                <MilestoneIcon id={m.id} /> {m.short}
              </button>
            ))}
          </>
        ) : (
          <span className="muted">Toque numa tecnologia para ver onde ela foi usada.</span>
        )}
      </p>
    </section>
  )
}

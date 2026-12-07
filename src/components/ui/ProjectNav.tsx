import { milestones, type Milestone, type MilestoneId } from '../../data/portfolio'
import { ArrowLeftIcon, ArrowRightIcon, MilestoneIcon } from './Icons'

interface ProjectNavProps {
  milestone: Milestone | null
  onNavigate: (direction: 1 | -1) => void
  onGo: (id: MilestoneId) => void
}

export function ProjectNav({ milestone, onNavigate, onGo }: ProjectNavProps) {
  const open = milestone !== null
  const index = milestone ? milestones.findIndex((m) => m.id === milestone.id) : -1
  const prev = index >= 0 ? milestones[(index - 1 + milestones.length) % milestones.length] : undefined
  const next = index >= 0 ? milestones[(index + 1) % milestones.length] : undefined

  return (
    <nav className="pnav" data-open={open} aria-hidden={!open} inert={!open} aria-label="Navegar entre projetos">
      <button type="button" className="pnav__btn pnav__btn--prev glass" onClick={() => onNavigate(-1)} aria-label={`Projeto anterior: ${prev?.title ?? ''}`}>
        <ArrowLeftIcon className="pnav__arrow" />
        {prev && <MilestoneIcon id={prev.id} className="pnav__icon" />}
        <span className="pnav__text">
          <small>Anterior</small>
          <strong>{prev?.short}</strong>
        </span>
      </button>

      <ol className="pnav__dots" aria-label={`Projeto ${index + 1} de ${milestones.length}`}>
        {milestones.map((m, i) => (
          <li key={m.id}>
            <button
              type="button"
              className="pnav__dot"
              data-active={i === index}
              style={{ ['--tint' as string]: m.color }}
              aria-label={m.title}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => onGo(m.id)}
            />
          </li>
        ))}
      </ol>

      <button type="button" className="pnav__btn pnav__btn--next" onClick={() => onNavigate(1)} aria-label={`Próximo projeto: ${next?.title ?? ''}`}>
        <span className="pnav__text">
          <small>Próximo</small>
          <strong>{next?.short}</strong>
        </span>
        {next && <MilestoneIcon id={next.id} className="pnav__icon" />}
        <ArrowRightIcon className="pnav__arrow" />
      </button>
    </nav>
  )
}

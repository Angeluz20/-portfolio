import type { ReactNode } from 'react'
import { milestones, type MilestoneId } from '../../data/portfolio'
import { FolderIcon, GithubIcon, LayersIcon, MailIcon, MilestoneIcon, UserIcon } from './Icons'

interface IslandTimelineProps {
  visible: boolean
  selectedId: MilestoneId | null
  aboutOpen: boolean
  skillsOpen: boolean
  onAbout: () => void
  onProjects: () => void
  onGo: (id: MilestoneId) => void
  onSkills: () => void
  onGithub: () => void
  onContact: () => void
}

interface Stage {
  key: string
  label: string
  sub: string
  tint: string
  icon: ReactNode
  active: boolean
  onClick: () => void
  children?: boolean
}

export function IslandTimeline({ visible, selectedId, aboutOpen, skillsOpen, onAbout, onProjects, onGo, onSkills, onGithub, onContact }: IslandTimelineProps) {
  const projectsActive = selectedId !== null

  const stages: Stage[] = [
    { key: 'about', label: 'Sobre mim', sub: 'Quem sou', tint: '#5b5bd6', icon: <UserIcon />, active: aboutOpen, onClick: onAbout },
    { key: 'projects', label: 'Projetos', sub: 'O que já construí', tint: '#ff7a59', icon: <FolderIcon />, active: projectsActive, onClick: onProjects, children: true },
    { key: 'skills', label: 'Stack', sub: 'O que sei fazer', tint: '#61b8e6', icon: <LayersIcon />, active: skillsOpen, onClick: onSkills },
    { key: 'github', label: 'GitHub', sub: 'Meu código', tint: '#6e5494', icon: <GithubIcon />, active: false, onClick: onGithub },
    { key: 'contact', label: 'Contato', sub: 'Vamos conversar', tint: '#3d8bff', icon: <MailIcon />, active: false, onClick: onContact },
  ]

  return (
    <nav className="itl glass" data-visible={visible} aria-label="Etapas da ilha" inert={!visible}>
      <h2 className="itl__title">Etapas da ilha</h2>
      <p className="itl__sub">Minha trajetória, do começo ao contato</p>
      <ol className="itl__list">
        {stages.map((stage) => (
          <li key={stage.key} className="itl__item" data-active={stage.active} style={{ ['--tint' as string]: stage.tint }}>
            <button type="button" className="itl__btn" onClick={stage.onClick} aria-current={stage.active ? 'step' : undefined}>
              <span className="itl__dot" aria-hidden="true">
                {stage.icon}
              </span>
              <span className="itl__text">
                <strong>{stage.label}</strong>
                <small>{stage.sub}</small>
              </span>
            </button>
            {stage.children && (
              <ol className="itl__sublist">
                {milestones.map((m) => (
                  <li key={m.id} data-active={m.id === selectedId} style={{ ['--tint' as string]: m.color }}>
                    <button type="button" className="itl__subbtn" title={m.short} aria-label={m.short} onClick={() => onGo(m.id)} aria-current={m.id === selectedId ? 'step' : undefined}>
                      <span className="itl__subdot" aria-hidden="true">
                        <MilestoneIcon id={m.id} />
                      </span>
                      {m.short}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

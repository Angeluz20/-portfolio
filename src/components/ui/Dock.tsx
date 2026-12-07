import { useCallback, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { useT } from '../../i18n'
import { FolderIcon, HomeIcon, LayersIcon, MailIcon, UserIcon } from './Icons'

interface DockProps {
  aboutOpen: boolean
  skillsOpen: boolean
  onProjects: () => void
  onAbout: () => void
  onHome: () => void
  onContact: () => void
  onSkills: () => void
}

interface DockItem {
  key: string
  label: string

  sub: string

  icon: ReactNode
  tint: string
  active: boolean
  onClick: () => void
}

const MAX_BOOST = 0.7
const SPREAD = 64

export function Dock({ aboutOpen, skillsOpen, onProjects, onAbout, onHome, onContact, onSkills }: DockProps) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const t = useT()

  const items: DockItem[] = [
    {
      key: 'projects',
      label: t.dock.projects[0],
      sub: t.dock.projects[1],
      icon: <FolderIcon />,
      tint: '#ff7a59',
      active: false,
      onClick: onProjects,
    },
    {
      key: 'skills',
      label: t.dock.skills[0],
      sub: t.dock.skills[1],
      icon: <LayersIcon />,
      tint: '#61b8e6',
      active: skillsOpen,
      onClick: onSkills,
    },
    {
      key: 'contact',
      label: t.dock.contact[0],
      sub: t.dock.contact[1],
      icon: <MailIcon />,
      tint: '#3d8bff',
      active: false,
      onClick: onContact,
    },
    {
      key: 'about',
      label: t.dock.about[0],
      sub: t.dock.about[1],
      icon: <UserIcon />,
      tint: '#8d929e',
      active: aboutOpen,
      onClick: onAbout,
    },
    {
      key: 'home',
      label: t.dock.home[0],
      sub: t.dock.home[1],
      icon: <HomeIcon />,
      tint: '#5ee0b0',
      active: !aboutOpen && !skillsOpen,
      onClick: onHome,
    },
  ]

  const magnify = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    for (const el of buttons.current) {
      if (!el) continue
      const rect = el.getBoundingClientRect()
      const distance = Math.abs(event.clientX - (rect.left + rect.width / 2))
      const boost = MAX_BOOST * Math.exp(-(distance * distance) / (2 * SPREAD * SPREAD))
      el.style.setProperty('--s', (1 + boost).toFixed(3))
    }
  }, [])

  const settle = useCallback(() => {
    for (const el of buttons.current) el?.style.setProperty('--s', '1')
  }, [])

  return (
    <nav
      className="dock glass"
      aria-label={t.dockAria}
      onPointerMove={magnify}
      onPointerLeave={settle}
    >
      {items.map((item, index) => (
        <span key={item.key} className="dock__slot">
          {item.key === 'home' && <i className="dock__sep" aria-hidden="true" />}
          <button
            ref={(el) => {
              buttons.current[index] = el
            }}
            type="button"
            className="dock__btn"
            data-active={item.active}
            aria-label={`${item.label}: ${item.sub}`}
            aria-current={item.active ? 'true' : undefined}
            style={{ ['--tint' as string]: item.tint }}
            onClick={item.onClick}
          >
            {item.icon}
            <span className="dock__tip" aria-hidden="true">
              <strong>{item.label}</strong>
              <small>{item.sub}</small>
            </span>
          </button>
        </span>
      ))}
    </nav>
  )
}

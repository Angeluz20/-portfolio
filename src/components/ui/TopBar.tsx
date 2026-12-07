import { profile, sections, type ThemeMode } from '../../data/portfolio'
import type { ViewMode } from '../../hooks/useViewMode'
import { useClock } from '../../hooks/useClock'
import { MoonIcon, PinIcon, SunIcon } from './Icons'

interface TopBarProps {
  mode: ThemeMode
  onToggleTheme: () => void
  view: ViewMode
  onToggleView: () => void
  showSections?: boolean
}

export function TopBar({ mode, onToggleTheme, view, onToggleView, showSections = false }: TopBarProps) {
  const { time, date } = useClock(profile.timezone)
  const isNight = mode === 'night'

  return (
    <header className={showSections ? 'topbar topbar--nav glass' : 'topbar glass'} role="banner">
      <div className="topbar__left">
        <PinIcon className="topbar__pin" />
        <div className="topbar__where">
          <span className="topbar__city">{profile.location}</span>
          <span className="topbar__status">
            <i className="dot" aria-hidden="true" /> Disponível para projetos
          </span>
        </div>
      </div>

      {showSections && (
        <nav className="topbar__nav" aria-label="Seções">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              className="chip"
              onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              {s.label}
            </button>
          ))}
        </nav>
      )}

      <div className="topbar__clock" aria-label={`Horário local ${time}`}>
        <time className="topbar__time">{time}</time>
        <span className="topbar__date">{date}</span>
      </div>

      <div className="topbar__right">
        <button type="button" className="view-toggle" onClick={onToggleView} aria-pressed={view === 'simple'}>
          {view === 'simple' ? 'Ver a ilha 3D' : 'Modo simples'}
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-pressed={isNight}
          aria-label={isNight ? 'Mudar para Dia Pixar' : 'Mudar para Noite Estúdio'}
        >
          <span className="theme-toggle__track" data-night={isNight}>
            <span className="theme-toggle__thumb">{isNight ? <MoonIcon /> : <SunIcon />}</span>
          </span>
        </button>
      </div>
    </header>
  )
}

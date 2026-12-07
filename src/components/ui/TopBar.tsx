import { useEffect, useId, useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const goTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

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
        <button type="button" className="view-toggle view-toggle--bar" onClick={onToggleView} aria-pressed={view === 'simple'}>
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
        <button
          type="button"
          className="topbar__burger"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <span className="topbar__burger-lines" data-open={menuOpen} aria-hidden="true" />
        </button>
      </div>

      {menuOpen && (
        <nav id={menuId} className="topbar__menu glass" aria-label="Menu">
          <div className="topbar__info">
            <span className="topbar__info-place">
              <PinIcon className="topbar__pin" /> {profile.location}
            </span>
            <span className="topbar__info-time">
              <time>{time}</time> · {date}
            </span>
          </div>
          {showSections &&
            sections.map((s) => (
              <button key={s.id} type="button" onClick={() => goTo(s.id)}>
                {s.label}
              </button>
            ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onToggleView()
            }}
          >
            {view === 'simple' ? 'Ver a ilha 3D' : 'Modo simples'}
          </button>
        </nav>
      )}
    </header>
  )
}

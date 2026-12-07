import { useEffect, useId, useState } from 'react'
import type { ThemeMode } from '../../data/portfolio'
import { toggleLang, useContent, useT } from '../../i18n'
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
  const t = useT()
  const { profile, sections } = useContent()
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
            <i className="dot" aria-hidden="true" /> {t.available}
          </span>
        </div>
      </div>

      {showSections && (
        <nav className="topbar__nav" aria-label={t.sectionsAria}>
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

      <div className="topbar__clock" aria-label={`${t.localTime} ${time}`}>
        <time className="topbar__time">{time}</time>
        <span className="topbar__date">{date}</span>
      </div>

      <div className="topbar__right">
        <button type="button" className="view-toggle view-toggle--bar" onClick={onToggleView} aria-pressed={view === 'simple'}>
          {view === 'simple' ? t.viewIsland : t.viewSimple}
        </button>
        <button type="button" className="view-toggle lang-toggle--bar" onClick={toggleLang} aria-label={t.languageAria}>
          {t.language}
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-pressed={isNight}
          aria-label={isNight ? t.themeToDay : t.themeToNight}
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
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
        >
          <span className="topbar__burger-lines" data-open={menuOpen} aria-hidden="true" />
        </button>
      </div>

      {menuOpen && (
        <nav id={menuId} className="topbar__menu glass" aria-label={t.menu}>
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
            {view === 'simple' ? t.viewIsland : t.viewSimple}
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              toggleLang()
            }}
          >
            {t.language}
          </button>
        </nav>
      )}
    </header>
  )
}

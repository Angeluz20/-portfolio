import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from './hooks/useTheme'
import { useViewMode } from './hooks/useViewMode'
import { uiStrings } from './i18n/ui'
import { useLang, useT } from './i18n'
import { ErrorBoundary } from './components/ErrorBoundary'
import { LOW_POWER } from './components/scene3d/perf'
import { SceneFallback } from './components/scene3d/SceneFallback'
import { isWebGLAvailable } from './components/scene3d/webgl'
import { ReposModal } from './components/ui/ReposModal'
import { ContactModal } from './components/ui/ContactModal'
// import { ConsentBanner } from './components/ui/ConsentBanner'
import { Dock } from './components/ui/Dock'
import { AboutBubble } from './components/ui/AboutBubble'
import { SimpleView } from './components/ui/SimpleView'
import { StartGuide } from './components/ui/StartGuide'
import { TopBar } from './components/ui/TopBar'

const Scene3D = lazy(() => import('./components/scene3d/Scene3D'))

export default function App() {
  const { mode, toggle } = useTheme()
  const t = useT()
  const lang = useLang()
  const { view, toggleView } = useViewMode()
  const [resetNonce, setResetNonce] = useState(0)
  const reset = useCallback(() => setResetNonce((n) => n + 1), [])
  const [contactOpen, setContactOpen] = useState(false)
  const [reposOpen, setReposOpen] = useState(false)
  const webgl = useMemo(isWebGLAvailable, [])
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number>(0)
  const foundCount = useRef(0)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState<'intro' | 'docking' | 'island'>('island')
  const phaseTimer = useRef<number>(0)
  const [islandReady, setIslandReady] = useState(false)
  const onIslandReady = useCallback(() => setIslandReady(true), [])

  const onGollumFound = useCallback(() => {
    foundCount.current += 1
    const n = foundCount.current
    const strings = uiStrings[lang].app
    setToast(n === 1 ? strings.gollum1 : strings.gollumN(n))
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [lang])
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const finishIntro = useCallback(() => {
    setPhase('docking')
    window.clearTimeout(phaseTimer.current)
    phaseTimer.current = window.setTimeout(() => setPhase('island'), 800)
  }, [])
  useEffect(() => () => window.clearTimeout(phaseTimer.current), [])

  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeRepos = useCallback(() => setReposOpen(false), [])
  const openContact = useCallback(() => {
    setStarted(true)
    setReposOpen(false)
    setContactOpen(true)
  }, [])

  const toggleSkills = useCallback(() => {
    setStarted(true)
    setSkillsOpen((open) => {
      if (!open) reset()
      return !open
    })
    setAboutOpen(false)
  }, [reset])
  const openRepos = useCallback(() => {
    setStarted(true)
    setContactOpen(false)
    setReposOpen(true)
  }, [])

  const toggleAbout = useCallback(() => {
    setStarted(true)
    setAboutOpen((open) => {
      if (!open) reset()
      return !open
    })
    setSkillsOpen(false)
  }, [reset])

  const goHome = useCallback(() => {
    setAboutOpen(false)
    setSkillsOpen(false)
    reset()
  }, [reset])

  const fallback = <SceneFallback onProjects={openRepos} onAbout={toggleAbout} onContact={openContact} />

  return (
    <div className="app" data-theme={mode} data-view={view}>
      <div className="sky sky--day" aria-hidden="true" />
      <div className="sky sky--night" aria-hidden="true" />

      {view === 'simple' && (
        <>
          <SimpleView onContact={openContact} />
          <div className="ui" data-ready="true">
            <TopBar mode={mode} onToggleTheme={toggle} view={view} onToggleView={toggleView} showSections />
          </div>
        </>
      )}

      <main className="stage" aria-label={t.app.stage} hidden={view === 'simple'}>
        {view === 'simple' ? null : webgl ? (
          <ErrorBoundary fallback={fallback}>
            <Suspense fallback={<div className="loader glass">{t.app.loading3d}</div>}>
              <Scene3D
                mode={mode}
                resetNonce={resetNonce}
                onFound={onGollumFound}
                phase={phase}
                skillsOpen={skillsOpen}
                onAbout={toggleAbout}
                onSkills={toggleSkills}
                onProjects={openRepos}
                onContact={openContact}
                onIslandReady={onIslandReady}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </main>

      <div className="ui" data-ready={phase === 'island'} hidden={view === 'simple'}>
        <TopBar mode={mode} onToggleTheme={toggle} view={view} onToggleView={toggleView} />

        {(phase !== 'island' || aboutOpen) && (
          <AboutBubble
            intro={phase !== 'island'}
            leaving={phase === 'docking'}
            onClose={toggleAbout}
            onContact={openContact}
            onExplore={phase === 'island' ? toggleAbout : finishIntro}
            onSkip={finishIntro}
          />
        )}

        <StartGuide open={phase === 'island' && !started && !aboutOpen && !skillsOpen} onStart={toggleAbout} />

        <Dock
          aboutOpen={aboutOpen}
          skillsOpen={skillsOpen}
          onProjects={openRepos}
          onAbout={toggleAbout}
          onHome={goHome}
          onContact={openContact}
          onSkills={toggleSkills}
        />
      </div>

      {LOW_POWER && view === 'island' && phase === 'island' && (
        <div className="island-loading" data-done={islandReady} role="status" aria-live="polite" aria-hidden={islandReady}>
          <span className="island-loading__spinner" aria-hidden="true" />
          <strong>{t.app.loadingIsland}</strong>
        </div>
      )}

      <p className="toast glass" data-open={toast !== null} role="status" aria-live="polite">
        {toast}
      </p>

      {/* <ConsentBanner /> */}
      <ContactModal open={contactOpen} onClose={closeContact} />
      <ReposModal open={reposOpen} onClose={closeRepos} />
    </div>
  )
}

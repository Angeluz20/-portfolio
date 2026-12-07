import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { milestones, type MilestoneId } from './data/portfolio'
import { useCameraFocus } from './hooks/useCameraFocus'
import { useTheme } from './hooks/useTheme'
import { useViewMode } from './hooks/useViewMode'
import { ErrorBoundary } from './components/ErrorBoundary'
import { LOW_POWER } from './components/scene3d/perf'
import { SceneFallback } from './components/scene3d/SceneFallback'
import { isWebGLAvailable } from './components/scene3d/webgl'
import { ReposModal } from './components/ui/ReposModal'
import { ContactModal } from './components/ui/ContactModal'
import { Dock } from './components/ui/Dock'
import { AboutBubble } from './components/ui/AboutBubble'
import { IslandTimeline } from './components/ui/IslandTimeline'
import { ProjectNav } from './components/ui/ProjectNav'
import { SimpleView } from './components/ui/SimpleView'
import { StartGuide } from './components/ui/StartGuide'
import { TopBar } from './components/ui/TopBar'

const Scene3D = lazy(() => import('./components/scene3d/Scene3D'))

export default function App() {
  const { mode, toggle } = useTheme()
  const { view, toggleView } = useViewMode()
  const { selectedId, resetNonce, focus, reset } = useCameraFocus()
  const [contactOpen, setContactOpen] = useState(false)
  const [reposOpen, setReposOpen] = useState(false)
  const webgl = useMemo(isWebGLAvailable, [])
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number>(0)
  const foundCount = useRef(0)
  const sideRef = useRef<HTMLDivElement>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState<'intro' | 'docking' | 'island'>('intro')
  const phaseTimer = useRef<number>(0)
  const [islandReady, setIslandReady] = useState(false)
  const onIslandReady = useCallback(() => setIslandReady(true), [])

  useEffect(() => {
    const el = sideRef.current
    if (!el) return
    const stop = (event: Event) => event.stopPropagation()
    const names = ['wheel', 'pointerdown', 'touchstart'] as const
    names.forEach((name) => el.addEventListener(name, stop, { passive: true }))
    return () => names.forEach((name) => el.removeEventListener(name, stop))
  }, [])

  const onGollumFound = useCallback(() => {
    foundCount.current += 1
    const n = foundCount.current
    setToast(n === 1 ? 'Você achou o Gollum! "Meu precioso..."' : `Gollum encontrado de novo! (${n}x)`)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const selected = useMemo(
    () => milestones.find((m) => m.id === selectedId) ?? null,
    [selectedId],
  )

  const navigate = useCallback(
    (direction: 1 | -1) => {
      const index = milestones.findIndex((m) => m.id === selectedId)
      const next = milestones[(index + direction + milestones.length) % milestones.length]
      if (next) focus(next.id)
    },
    [selectedId, focus],
  )

  const openProject = useCallback(
    (id: MilestoneId) => {
      setContactOpen(false)
      setReposOpen(false)
      setStarted(true)
      setAboutOpen(false)
      setSkillsOpen(false)
      focus(id)
    },
    [focus],
  )

  const finishIntro = useCallback(() => {
    setPhase('docking')
    window.clearTimeout(phaseTimer.current)
    phaseTimer.current = window.setTimeout(() => setPhase('island'), 800)
  }, [])
  useEffect(() => () => window.clearTimeout(phaseTimer.current), [])

  const startTour = useCallback(() => {
    const first = milestones[0]
    if (first) openProject(first.id)
  }, [openProject])

  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeRepos = useCallback(() => setReposOpen(false), [])
  const openContact = useCallback(() => {
    setReposOpen(false)
    setContactOpen(true)
  }, [])

  const toggleSkills = useCallback(() => {
    setSkillsOpen((open) => {
      if (!open) reset()
      return !open
    })
    setAboutOpen(false)
  }, [reset])
  const openRepos = useCallback(() => {
    setContactOpen(false)
    setReposOpen(true)
  }, [])

  const toggleAbout = useCallback(() => {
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

  const fallback = <SceneFallback selectedId={selectedId} onSelect={openProject} />

  return (
    <div className="app" data-theme={mode}>
      <div className="sky sky--day" aria-hidden="true" />
      <div className="sky sky--night" aria-hidden="true" />

      {view === 'simple' && (
        <>
          <SimpleView onContact={openContact} />
          <div className="ui" data-ready="true">
            <TopBar mode={mode} onToggleTheme={toggle} view={view} onToggleView={toggleView} />
          </div>
        </>
      )}

      <main className="stage" aria-label="Cenário 3D interativo com os projetos" hidden={view === 'simple'}>
        {view === 'simple' ? null : webgl ? (
          <ErrorBoundary fallback={fallback}>
            <Suspense fallback={<div className="loader glass">Carregando cena 3D…</div>}>
              <Scene3D
                mode={mode}
                selectedId={selectedId}
                resetNonce={resetNonce}
                onSelect={openProject}
                onClose={reset}
                onFound={onGollumFound}
                phase={phase}
                aboutOpen={aboutOpen}
                skillsOpen={skillsOpen}
                onAbout={toggleAbout}
                onExplore={startTour}
                onSkills={toggleSkills}
                onGithub={openRepos}
                onContact={openContact}
                onIslandReady={onIslandReady}
                guideId={started ? null : (milestones[0]?.id ?? null)}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </main>

      <div className="ui" data-ready={phase === 'island'} hidden={view === 'simple'}>
        <TopBar mode={mode} onToggleTheme={toggle} view={view} onToggleView={toggleView} />

        {phase !== 'island' && (
          <div className="side" ref={sideRef} data-phase="intro">
            <AboutBubble intro leaving={phase === 'docking'} onContact={openContact} onExplore={finishIntro} onSkip={finishIntro} />
          </div>
        )}

        <p className="hint" data-hidden={selected !== null || !started}>
          Arraste para orbitar · role para zoom · clique nos objetos
        </p>

        <StartGuide open={phase === 'island' && !started && selected === null && !aboutOpen && !skillsOpen} onStart={startTour} />

        <IslandTimeline
          visible={phase === 'island'}
          selectedId={selectedId}
          aboutOpen={aboutOpen}
          skillsOpen={skillsOpen}
          onAbout={toggleAbout}
          onProjects={startTour}
          onGo={openProject}
          onSkills={toggleSkills}
          onGithub={openRepos}
          onContact={openContact}
        />

        <ProjectNav milestone={selected} onNavigate={navigate} onGo={openProject} />

        <Dock
          projectOpen={selected !== null}
          aboutOpen={aboutOpen}
          skillsOpen={skillsOpen}
          onProjects={startTour}
          onAbout={toggleAbout}
          onHome={goHome}
          onContact={openContact}
          onGithub={openRepos}
          onSkills={toggleSkills}
        />
      </div>

      {LOW_POWER && view === 'island' && phase === 'island' && (
        <div className="island-loading" data-done={islandReady} role="status" aria-live="polite" aria-hidden={islandReady}>
          <span className="island-loading__spinner" aria-hidden="true" />
          <strong>Carregando ilha…</strong>
        </div>
      )}

      <p className="toast glass" data-open={toast !== null} role="status" aria-live="polite">
        {toast}
      </p>

      <ContactModal open={contactOpen} onClose={closeContact} />
      <ReposModal open={reposOpen} onClose={closeRepos} />
    </div>
  )
}

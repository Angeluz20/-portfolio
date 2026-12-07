import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { ACESFilmicToneMapping, MathUtils, SRGBColorSpace, type Group } from 'three'
import type { ThemeMode } from '../../data/portfolio'
import { CameraRig, OVERVIEW_POSITION } from './CameraRig'
import { Clouds } from './Clouds'
import { ISLAND_SCALE } from './constants'
import { Island } from './Island'
import { Lighting } from './Lighting'
import { Hubs } from './Hubs'
import { IntroWizard } from './IntroWizard'
import { Gollum3D } from './Gollum3D'
import { OrbitRing } from './OrbitRing'
import { LOW_POWER } from './perf'

const DROP_SECONDS = 2.2
const ORBIT_DELAY = 1.8
const ORBIT_SECONDS = 1.2

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
const easeOutBack = (x: number) => {
  const c1 = 1.2
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

function Entrance({ children, orbit, play }: { children: React.ReactNode; orbit: React.ReactNode; play: boolean }) {
  const drop = useRef<Group>(null)
  const ring = useRef<Group>(null)
  const clock = useRef(0)

  useFrame((_, delta) => {
    if (!play || LOW_POWER) return

    clock.current += Math.min(delta, 0.05)
    const t = clock.current
    if (drop.current) {
      const k = MathUtils.clamp(t / DROP_SECONDS, 0, 1)
      drop.current.position.y = (1 - easeOutBack(k)) * 14
      drop.current.rotation.y = (1 - easeOutCubic(k)) * 0.9
    }
    if (ring.current) {
      const k = MathUtils.clamp((t - ORBIT_DELAY) / ORBIT_SECONDS, 0, 1)
      ring.current.visible = k > 0
      ring.current.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * easeOutBack(k)))
    }
  })

  return (
    <>
      <group ref={drop} position={[0, LOW_POWER ? 0 : 14, 0]} visible={!LOW_POWER || play}>
        {children}
      </group>
      <group ref={ring} visible={LOW_POWER && play}>
        {orbit}
      </group>
    </>
  )
}

function ReadyProbe({ active, onReady }: { active: boolean; onReady: () => void }) {
  const frames = useRef(0)
  useFrame(() => {
    if (!active || frames.current >= 30) return
    frames.current += 1
    if (frames.current === 30) onReady()
  })
  return null
}

interface Scene3DProps {
  mode: ThemeMode
  resetNonce: number
  onFound: () => void

  phase: 'intro' | 'docking' | 'island'
  aboutOpen: boolean
  skillsOpen: boolean
  onAbout: () => void
  onSkills: () => void
  onProjects: () => void
  onContact: () => void
  onIslandReady: () => void
}

export default function Scene3D({ mode, resetNonce, onFound, phase, aboutOpen, skillsOpen, onAbout, onSkills, onProjects, onContact, onIslandReady }: Scene3DProps) {
  return (
    <Canvas
      shadows={LOW_POWER ? false : 'percentage'}
      dpr={LOW_POWER ? 1 : [1, 1.4]}
      camera={{ position: OVERVIEW_POSITION.toArray(), fov: 38, near: 0.1, far: 200 }}
      gl={{
        antialias: !LOW_POWER,
        alpha: true,
        powerPreference: LOW_POWER ? 'default' : 'high-performance',
        toneMapping: ACESFilmicToneMapping,
        outputColorSpace: SRGBColorSpace,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => event.preventDefault())
      }}
    >
      <Lighting mode={mode} />
      <ReadyProbe active={phase === 'island'} onReady={onIslandReady} />

      <IntroWizard visible={phase === 'intro'} />
      <Entrance
        play={phase === 'island'}
        orbit={
        <group scale={ISLAND_SCALE}>
          <OrbitRing />
        </group>
        }
      >
      <group scale={ISLAND_SCALE}>
      <Float speed={1.1} rotationIntensity={0} floatIntensity={0.5} floatingRange={[-0.05, 0.05]}>
        <Island />
        <Gollum3D onFound={onFound} />
        <Hubs aboutOpen={aboutOpen} skillsOpen={skillsOpen} onAbout={onAbout} onSkills={onSkills} onProjects={onProjects} onContact={onContact} />
      </Float>
      </group>

      </Entrance>
      <group visible={phase !== 'intro' && window.innerWidth > 700}>
        <Clouds />
      </group>
      <CameraRig phase={phase} resetNonce={resetNonce} />
    </Canvas>
  )
}

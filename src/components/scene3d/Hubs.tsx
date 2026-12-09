import { useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Float, Html, useCursor } from '@react-three/drei'
import { MathUtils, Vector3, type Camera, type Group, type Object3D } from 'three'
import { FACING, RING_RADIUS, SLOTS } from './constants'
import { DeveloperDesk } from './DeveloperDesk'
import { useT } from '../../i18n'
import { SkillsWidget } from '../ui/SkillsWidget'
import { C, Gem, Glow, Solid } from './glass'

const HUB_SCALE = 1.1

function placeBeside(width: number, preferLeft = false, centered = false) {
  return (object: Object3D, camera: Camera, size: { width: number; height: number }): [number, number] => {
    const p = object.getWorldPosition(new Vector3()).project(camera)
    const w = Math.min(width, size.width - 24)
    const ax = (p.x * 0.5 + 0.5) * size.width
    const gap = 90
    const right = ax + gap
    const left = ax - gap - w
    const fitsRight = right + w <= size.width - 12
    const fitsLeft = left >= 12
    const x = preferLeft ? (fitsLeft ? left : Math.min(right, size.width - w - 12)) : fitsRight ? right : Math.max(left, 12)
    const y = centered ? size.height * 0.5 : MathUtils.clamp((-p.y * 0.5 + 0.5) * size.height, 300, size.height - 250)
    return [x, y]
  }
}

interface HubProps {
  angle: number
  label: string
  sub: string
  color: string
  onActivate: () => void

  extra?: ReactNode
  children: ReactNode | ((hovered: boolean) => ReactNode)
}

function Hub({ angle, label, sub, color, onActivate, extra, children }: HubProps) {
  const [hovered, setHovered] = useState(false)
  const scaleGroup = useRef<Group>(null)
  const a = MathUtils.degToRad(angle)
  useCursor(hovered)

  useFrame((_, delta) => {
    if (!scaleGroup.current) return
    const next = MathUtils.damp(scaleGroup.current.scale.x, hovered ? 1.12 : 1, 9, delta)
    scaleGroup.current.scale.setScalar(next)
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (event.delta > 4) return
    onActivate()
  }

  return (
    <group position={[Math.sin(a) * RING_RADIUS, 0, Math.cos(a) * RING_RADIUS]} rotation={[0, FACING, 0]} scale={HUB_SCALE}>
      <Gem color="#e6d2ae" opacity={0.95} position={[0, 0.1, 0]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[1.25, 1.35, 0.2, 6]} />
      </Gem>
      <Gem color={color} opacity={0.95} edges={false} position={[0, 0.215, 0]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.03, 6]} />
      </Gem>
      <group
        ref={scaleGroup}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleClick}
      >
        <Float speed={1.4} rotationIntensity={0} floatIntensity={0.3} floatingRange={[0, 0.05]}>
          <group position={[0, 0.23, 0]} scale={1.5}>{typeof children === 'function' ? children(hovered) : children}</group>
        </Float>
        <mesh position={[0, 0.8, 0]} visible={false}>
          <boxGeometry args={[1.8, 1.8, 1.8]} />
        </mesh>
      </group>
      {extra}
      {hovered && !extra && (
        <Html position={[0, 2.1, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="label3d">
            <strong>{label}</strong>
            <span className="label3d__sub">{sub}</span>
          </div>
        </Html>
      )}
    </group>
  )
}

function ProjectsShape() {
  const flag = useRef<Group>(null)
  useFrame((state) => {
    if (flag.current) flag.current.rotation.y = Math.sin(state.clock.elapsedTime * 3) * 0.3
  })
  return (
    <group>
      <Gem color={C.amber} opacity={0.92} position={[0, 0.3, 0]}>
        <boxGeometry args={[0.95, 0.6, 0.75]} />
      </Gem>
      <Gem color={C.coral} opacity={0.92} position={[0, 0.85, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.78, 0.6, 4]} />
      </Gem>
      <Solid color="#7a5238" position={[0, 0.2, 0.38]}>
        <boxGeometry args={[0.2, 0.4, 0.04]} />
      </Solid>
      <Glow color={C.sky} position={[0.3, 0.38, 0.38]}>
        <boxGeometry args={[0.15, 0.15, 0.03]} />
      </Glow>
      <Glow color={C.sky} position={[-0.3, 0.38, 0.38]}>
        <boxGeometry args={[0.15, 0.15, 0.03]} />
      </Glow>
      <Solid color={C.ink} position={[0.55, 0.7, -0.3]}>
        <cylinderGeometry args={[0.015, 0.015, 1.4, 4]} />
      </Solid>
      <group ref={flag} position={[0.55, 1.25, -0.3]}>
        <Glow color={C.rose} position={[0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.18, 0.02]} />
        </Glow>
      </group>
    </group>
  )
}

function SkillsShape() {
  const ring = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.y += delta * 0.9
  })
  const layers = [C.blue, C.rose, C.amber, C.mintDeep]
  const orbs = [C.sky, C.coral, C.amber, C.violet]
  return (
    <group>
      {layers.map((color, i) => (
        <Gem key={color} color={color} opacity={0.85} position={[0, 0.12 + i * 0.22, 0]} rotation={[0, i * 0.5, 0]}>
          <cylinderGeometry args={[0.46 - i * 0.04, 0.5 - i * 0.04, 0.2, 6]} />
        </Gem>
      ))}
      <group ref={ring} position={[0, 1.2, 0]}>
        {orbs.map((color, i) => (
          <Gem key={color} color={color} opacity={0.88} position={[Math.cos((i * Math.PI) / 2) * 0.6, Math.sin(i * 1.7) * 0.1, Math.sin((i * Math.PI) / 2) * 0.6]}>
            <octahedronGeometry args={[0.13, 0]} />
          </Gem>
        ))}
      </group>
      <Glow color="#ffffff" position={[0, 1.2, 0]}>
        <octahedronGeometry args={[0.12, 0]} />
      </Glow>
    </group>
  )
}

function ContactShape() {
  const letter = useRef<Group>(null)
  useFrame((state) => {
    if (letter.current) {
      letter.current.position.y = 1.05 + Math.sin(state.clock.elapsedTime * 2.4) * 0.06
      letter.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.6) * 0.12
    }
  })
  return (
    <group>
      <Gem color={C.sky} opacity={0.88} position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.3, 0.42, 0.6, 5]} />
      </Gem>
      <group ref={letter} position={[0, 1.05, 0]}>
        <Gem color={C.white} opacity={0.95} edges={false}>
          <boxGeometry args={[0.7, 0.46, 0.06]} />
        </Gem>
        <Gem color={C.blue} opacity={0.95} edges={false} position={[0, 0.12, 0.04]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.36, 0.22, 3]} />
        </Gem>
        <Glow color={C.rose} position={[0, -0.02, 0.06]}>
          <octahedronGeometry args={[0.05, 0]} />
        </Glow>
      </group>
    </group>
  )
}

interface HubsProps {
  skillsOpen: boolean
  onAbout: () => void
  onSkills: () => void
  onProjects: () => void
  onContact: () => void
}

export function Hubs({ skillsOpen, onAbout, onSkills, onProjects, onContact }: HubsProps) {
  const t = useT()
  return (
    <>
      <Hub
        angle={SLOTS.about}
        label={t.hubs.about[0]}
        sub={t.hubs.about[1]}
        color="#5b8cff"
        onActivate={onAbout}
      >
        {(hovered) => (
          <DeveloperDesk hovered={hovered} />
        )}
      </Hub>
      <Hub
        angle={SLOTS.stack}
        label={t.hubs.skills[0]}
        sub={t.hubs.skills[1]}
        color="#4fcfa9"
        onActivate={onSkills}
        extra={
          skillsOpen ? (
            <Html position={[0, 1.2, 0]} zIndexRange={[40, 30]} calculatePosition={placeBeside(460, true, true)}>
              <SkillsWidget onClose={onSkills} onOpenExperience={onAbout} />
            </Html>
          ) : null
        }
      >
        <SkillsShape />
      </Hub>
      <Hub angle={SLOTS.contact} label={t.hubs.contact[0]} sub={t.hubs.contact[1]} color="#8ec8ff" onActivate={onContact}>
        <ContactShape />
      </Hub>
      <Hub angle={SLOTS.projects} label={t.hubs.projects[0]} sub={t.hubs.projects[1]} color="#ffd27a" onActivate={onProjects}>
        <ProjectsShape />
      </Hub>
    </>
  )
}

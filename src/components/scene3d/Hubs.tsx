import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Float, Html, useCursor } from '@react-three/drei'
import { MathUtils, Vector3, type Camera, type Group, type Object3D } from 'three'
import { FACING, RING_RADIUS, SLOTS } from './constants'
import { AboutRoom, ContactPost, ProjectsLab, StackTower } from './Props'
import { useT } from '../../i18n'
import { SkillsWidget } from '../ui/SkillsWidget'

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
  onActivate: () => void

  extra?: ReactNode
  children: ReactNode | ((hovered: boolean) => ReactNode)
}

function Hub({ angle, label, sub, onActivate, extra, children }: HubProps) {
  const [hovered, setHovered] = useState(false)
  const [labelReady, setLabelReady] = useState(false)
  const scaleGroup = useRef<Group>(null)
  const a = MathUtils.degToRad(angle)
  useCursor(hovered)

  useEffect(() => {
    const id = window.setTimeout(() => setLabelReady(true), 120 + angle)
    return () => window.clearTimeout(id)
  }, [angle])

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
          <group position={[0, 0.13, 0]} scale={1.15}>{typeof children === 'function' ? children(hovered) : children}</group>
        </Float>
        <mesh position={[0, 0.8, 0]} visible={false}>
          <boxGeometry args={[2.4, 2.2, 2.4]} />
        </mesh>
      </group>
      {extra}
      {!extra && labelReady && (
        <Html position={[0, 2.35, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="label3d" data-hovered={hovered}>
            <strong>{label}</strong>
            <span className="label3d__sub">{sub}</span>
          </div>
        </Html>
      )}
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
        onActivate={onAbout}
      >
        {(hovered) => (
          <AboutRoom hovered={hovered} />
        )}
      </Hub>
      <Hub
        angle={SLOTS.stack}
        label={t.hubs.skills[0]}
        sub={t.hubs.skills[1]}
        onActivate={onSkills}
        extra={
          skillsOpen ? (
            <Html position={[0, 1.2, 0]} zIndexRange={[40, 30]} calculatePosition={placeBeside(460, true, true)}>
              <SkillsWidget onClose={onSkills} onOpenExperience={onAbout} />
            </Html>
          ) : null
        }
      >
        <StackTower />
      </Hub>
      <Hub angle={SLOTS.contact} label={t.hubs.contact[0]} sub={t.hubs.contact[1]} onActivate={onContact}>
        <ContactPost />
      </Hub>
      <Hub angle={SLOTS.projects} label={t.hubs.projects[0]} sub={t.hubs.projects[1]} onActivate={onProjects}>
        <ProjectsLab />
      </Hub>
    </>
  )
}

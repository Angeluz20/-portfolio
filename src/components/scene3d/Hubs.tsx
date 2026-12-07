import { useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Float, Html, useCursor } from '@react-three/drei'
import { MathUtils, Vector3, type Camera, type Group, type Object3D } from 'three'
import { FACING, RING_RADIUS, SLOTS } from './constants'
import { useSatinMaterials } from './materials'
import { DeveloperDesk } from './DeveloperDesk'
import { AboutBubble } from '../ui/AboutBubble'
import { SkillsWidget } from '../ui/SkillsWidget'
import type { MilestoneId } from '../../data/portfolio'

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
  const materials = useSatinMaterials()
  const scaleGroup = useRef<Group>(null)
  const a = MathUtils.degToRad(angle)
  useCursor(hovered)

  useFrame((_, delta) => {
    if (!scaleGroup.current) return
    const next = MathUtils.damp(scaleGroup.current.scale.x, hovered ? 1.15 : 1, 9, delta)
    scaleGroup.current.scale.setScalar(next)
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (event.delta > 4) return
    onActivate()
  }

  return (
    <group position={[Math.sin(a) * RING_RADIUS, 0, Math.cos(a) * RING_RADIUS]} rotation={[0, FACING, 0]} scale={HUB_SCALE}>
      <mesh castShadow receiveShadow material={materials.pedestal} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.72, 0.8, 0.2, 40]} />
      </mesh>
      <mesh position={[0, 0.215, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.6, 0.66, 40]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <group
        ref={scaleGroup}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleClick}
      >
        <Float speed={1.4} rotationIntensity={0.1} floatIntensity={0.4} floatingRange={[0, 0.08]}>
          {typeof children === 'function' ? children(hovered) : children}
        </Float>
        <mesh position={[0, 0.8, 0]} visible={false}>
          <cylinderGeometry args={[0.8, 0.8, 1.8, 12]} />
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

function SkillsShape() {
  const ring = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.y += delta * 0.7
  })
  const crystals: Array<[string, number]> = [
    ['#61dafb', 0],
    ['#3178c6', Math.PI / 2],
    ['#68a063', Math.PI],
    ['#a97bff', (Math.PI * 3) / 2],
  ]
  return (
    <group>
      <mesh castShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.13, 0.2, 0.4, 8]} />
        <meshStandardMaterial color="#cfc9d6" roughness={0.85} flatShading />
      </mesh>
      <mesh castShadow position={[0, 0.78, 0]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} roughness={0.2} />
      </mesh>
      <group ref={ring} position={[0, 0.85, 0]}>
        {crystals.map(([color, turn]) => (
          <mesh key={color} position={[Math.sin(turn) * 0.5, Math.sin(turn * 2) * 0.12, Math.cos(turn) * 0.5]} scale={[0.8, 1.3, 0.8]}>
            <octahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.25} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function GithubShape() {
  const cards = useRef<Group>(null)
  useFrame((state) => {
    if (cards.current) cards.current.position.y = 0.72 + Math.sin(state.clock.elapsedTime * 2) * 0.05
  })
  return (
    <group>
      <mesh castShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[0.95, 0.4, 0.6]} />
        <meshStandardMaterial color="#9a6a3d" roughness={0.75} />
      </mesh>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <boxGeometry args={[0.07, 0.42, 0.62]} />
          <meshStandardMaterial color="#ffc94a" roughness={0.35} metalness={0.5} />
        </mesh>
      ))}

      <mesh castShadow position={[0, 0.68, -0.34]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[0.95, 0.07, 0.5]} />
        <meshStandardMaterial color="#8a5c33" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.8, 0.46]} />
        <meshStandardMaterial color="#9ff3c4" emissive="#4ee89a" emissiveIntensity={1.1} />
      </mesh>
      <group ref={cards} position={[0, 0.72, 0]}>
        {[-0.22, 0, 0.22].map((x, i) => (
          <mesh key={x} position={[x, 0.08 * i, 0]} rotation={[0, 0, (i - 1) * -0.18]}>
            <boxGeometry args={[0.2, 0.28, 0.03]} />
            <meshStandardMaterial color={['#24292f', '#ffffff', '#6e5494'][i]} roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function ContactShape() {
  const letter = useRef<Group>(null)
  useFrame((state) => {
    if (letter.current) {
      letter.current.position.y = 1.15 + Math.sin(state.clock.elapsedTime * 2.4) * 0.06
      letter.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.6) * 0.15
    }
  })
  return (
    <group>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[0.09, 0.8, 0.09]} />
        <meshStandardMaterial color="#7a5232" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 0.88, 0]}>
        <boxGeometry args={[0.6, 0.3, 0.34]} />
        <meshStandardMaterial color="#3d8bff" roughness={0.45} />
      </mesh>
      <mesh castShadow position={[0, 1.03, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1]}>
        <cylinderGeometry args={[0.17, 0.17, 0.6, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#3d8bff" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.86, 0.175]}>
        <boxGeometry args={[0.3, 0.14, 0.02]} />
        <meshStandardMaterial color="#14141c" roughness={0.5} />
      </mesh>
      <group position={[0.33, 0.95, 0]} rotation={[0, 0, -0.2]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.04, 0.28, 0.04]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.07, 0.2, 0]}>
          <boxGeometry args={[0.16, 0.1, 0.03]} />
          <meshStandardMaterial color="#ff4d5a" roughness={0.4} />
        </mesh>
      </group>
      <group ref={letter} position={[0, 1.15, 0.45]}>
        <mesh>
          <boxGeometry args={[0.3, 0.2, 0.02]} />
          <meshStandardMaterial color="#fffaf0" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <circleGeometry args={[0.035, 12]} />
          <meshStandardMaterial color="#ff4d5a" />
        </mesh>
      </group>
    </group>
  )
}

interface HubsProps {
  aboutOpen: boolean
  skillsOpen: boolean
  onOpenProject: (id: MilestoneId) => void
  onAbout: () => void
  onExplore: () => void
  onSkills: () => void
  onGithub: () => void
  onContact: () => void
}

export function Hubs({ aboutOpen, skillsOpen, onOpenProject, onAbout, onExplore, onSkills, onGithub, onContact }: HubsProps) {
  return (
    <>
      <Hub
        angle={SLOTS.about}
        label="Sobre mim"
        sub="Conheça o Estêvão"
        color="#5b5bd6"
        onActivate={onAbout}
        extra={
          aboutOpen ? (
            <Html
              position={[0, 1.2, 0]}
              zIndexRange={[40, 30]}
              calculatePosition={placeBeside(640, false, true)}
            >
              <AboutBubble onClose={onAbout} onExplore={onExplore} onContact={onContact} />
            </Html>
          ) : null
        }
      >
        {(hovered) => (
          <group position={[0, 0.05, 0]} scale={0.85}>
            <DeveloperDesk hovered={hovered} />
          </group>
        )}
      </Hub>
      <Hub
        angle={SLOTS.stack}
        label="Stack"
        sub="Tecnologias que uso"
        color="#61dafb"
        onActivate={onSkills}
        extra={
          skillsOpen ? (
            <Html position={[0, 1.2, 0]} zIndexRange={[40, 30]} calculatePosition={placeBeside(460, true, true)}>
              <SkillsWidget onClose={onSkills} onOpenProject={onOpenProject} />
            </Html>
          ) : null
        }
      >
        <SkillsShape />
      </Hub>
      <Hub angle={SLOTS.contact} label="Contato" sub="WhatsApp ou e-mail" color="#3d8bff" onActivate={onContact}>
        <ContactShape />
      </Hub>
      <Hub angle={SLOTS.github} label="GitHub" sub="Meus repositórios" color="#6e5494" onActivate={onGithub}>
        <GithubShape />
      </Hub>
    </>
  )
}

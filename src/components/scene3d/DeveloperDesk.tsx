import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { LOW_POWER } from './perf'
import { MathUtils, Vector3, type Group, type Mesh } from 'three'

const SKIN = '#d9a77c'
const HAIR = '#3b2718'
const SHIRT = '#f1e4c8'
const VEST = '#4f7a3a'
const JEANS = '#7a5a3a'
const WOOD = '#a9774a'
const UP = new Vector3(0, 1, 0)

const CODE_LINES: Array<{ x: number; w: number; color: string }> = [
  { x: 0, w: 0.16, color: '#ff7ab6' },
  { x: 0.05, w: 0.22, color: '#7ee0ff' },
  { x: 0.05, w: 0.14, color: '#ffd23f' },
  { x: 0.1, w: 0.2, color: '#9bf59b' },
  { x: 0.1, w: 0.1, color: '#b9a4ff' },
  { x: 0.05, w: 0.18, color: '#7ee0ff' },
  { x: 0, w: 0.12, color: '#ff7ab6' },
]

const from = new Vector3()
const to = new Vector3()
const dir = new Vector3()

interface LimbProps {
  radius: number
  color: string
  a: (t: number, out: Vector3) => Vector3
  b: (t: number, out: Vector3) => Vector3
}

function Limb({ radius, color, a, b }: LimbProps) {
  const mesh = useRef<Mesh>(null)
  const jointA = useRef<Mesh>(null)
  const jointB = useRef<Mesh>(null)

  useFrame((state) => {
    const m = mesh.current
    if (!m) return
    const t = state.clock.elapsedTime
    a(t, from)
    b(t, to)
    dir.subVectors(to, from)
    const length = dir.length()
    m.position.copy(from).addScaledVector(dir, 0.5)
    m.quaternion.setFromUnitVectors(UP, dir.normalize())
    m.scale.y = Math.max(length, 0.01)
    jointA.current?.position.copy(from)
    jointB.current?.position.copy(to)
  })

  return (
    <>
      <mesh ref={mesh} castShadow>
        <cylinderGeometry args={[radius, radius, 1, 10]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh ref={jointA} castShadow>
        <sphereGeometry args={[radius, 10, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh ref={jointB} castShadow>
        <sphereGeometry args={[radius, 10, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </>
  )
}

function Arm({ side }: { side: 1 | -1 }) {
  const phase = side === 1 ? 0 : 1.7
  const shoulder = (_: number, out: Vector3) => out.set(side * 0.2, 0.7, 0.42)
  const elbow = (_: number, out: Vector3) => out.set(side * 0.27, 0.5, 0.26)
  const hand = (t: number, out: Vector3) =>
    out.set(
      side * 0.1,
      0.545 + Math.max(0, Math.sin(t * 13 + phase)) * 0.014,
      -0.04 + Math.sin(t * 5 + phase) * 0.012,
    )
  return (
    <>
      <Limb radius={0.055} color={SHIRT} a={shoulder} b={elbow} />
      <Limb radius={0.045} color={SHIRT} a={elbow} b={hand} />
      <HandTip side={side} phase={phase} />
    </>
  )
}

function HandTip({ side, phase }: { side: 1 | -1; phase: number }) {
  const ref = useRef<Mesh>(null)
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current?.position.set(
      side * 0.1,
      0.545 + Math.max(0, Math.sin(t * 13 + phase)) * 0.014,
      -0.04 + Math.sin(t * 5 + phase) * 0.012,
    )
  })
  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.04, 10, 8]} />
      <meshStandardMaterial color={SKIN} roughness={0.6} />
    </mesh>
  )
}

function Leg({ side }: { side: 1 | -1 }) {
  const hip = (_: number, out: Vector3) => out.set(side * 0.1, 0.34, 0.42)
  const knee = (_: number, out: Vector3) => out.set(side * 0.11, 0.36, 0.02)
  const foot = (_: number, out: Vector3) => out.set(side * 0.11, 0.05, 0.04)
  return (
    <>
      <Limb radius={0.075} color={JEANS} a={hip} b={knee} />
      <Limb radius={0.06} color={JEANS} a={knee} b={foot} />
      <mesh castShadow position={[side * 0.11, 0.035, -0.02]} scale={[1, 0.55, 2]}>
        <sphereGeometry args={[0.07, 12, 8]} />
        <meshStandardMaterial color={SKIN} roughness={0.6} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[side * (0.11 + (i - 1.5) * 0.02), 0.04 + (i % 2) * 0.012, -0.09 - (i % 2) * 0.012]}>
          <icosahedronGeometry args={[0.022, 0]} />
          <meshStandardMaterial color={HAIR} roughness={0.9} flatShading />
        </mesh>
      ))}
    </>
  )
}

function Screen() {
  const lines = useRef<Array<Mesh | null>>([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    lines.current.forEach((line, i) => {
      if (!line) return
      const grow = 0.55 + 0.45 * Math.abs(Math.sin(t * 0.9 + i * 1.3))
      line.scale.x = grow
      line.position.x = -0.17 + (CODE_LINES[i]?.x ?? 0) + ((CODE_LINES[i]?.w ?? 0) * grow) / 2
    })
  })
  return (
    <group position={[0, 0.54, -0.34]} rotation={[-0.22, 0, 0]}>
      <mesh castShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[0.46, 0.3, 0.018]} />
        <meshStandardMaterial color="#c9cbd6" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.15, 0.01]}>
        <planeGeometry args={[0.42, 0.26]} />
        <meshStandardMaterial color="#12162b" emissive="#1b2350" emissiveIntensity={0.9} />
      </mesh>
      {CODE_LINES.map((line, i) => (
        <mesh
          key={i}
          ref={(el) => {
            lines.current[i] = el
          }}
          position={[-0.17 + line.x + line.w / 2, 0.245 - i * 0.032, 0.012]}
        >
          <planeGeometry args={[line.w, 0.014]} />
          <meshBasicMaterial color={line.color} toneMapped={false} />
        </mesh>
      ))}
      {!LOW_POWER && <pointLight position={[0, 0.15, 0.3]} color="#8aa0ff" intensity={0.5} distance={1.4} />}
    </group>
  )
}

interface DeveloperDeskProps {
  hovered?: boolean
}

/** Avatar programando num notebook sobre uma mesa: é o item "Sobre mim" da ilha. */
export function DeveloperDesk({ hovered = false }: DeveloperDeskProps) {
  const body = useRef<Group>(null)
  const head = useRef<Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (body.current) body.current.position.y = Math.sin(t * 2) * 0.006
    if (head.current) {
      const nod = hovered ? 0.1 + Math.sin(t * 5) * 0.05 : Math.sin(t * 1.3) * 0.04
      head.current.rotation.x = MathUtils.damp(head.current.rotation.x, nod, 6, delta)
    }
  })

  return (
    <group rotation={[0, -1.35, 0]} scale={1.15}>
      <mesh castShadow receiveShadow position={[0, 0.5, -0.14]}>
        <boxGeometry args={[1.0, 0.04, 0.52]} />
        <meshStandardMaterial color={WOOD} roughness={0.6} />
      </mesh>
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} castShadow position={[x, 0.25, -0.14]}>
          <boxGeometry args={[0.04, 0.5, 0.46]} />
          <meshStandardMaterial color="#6d4a2b" roughness={0.7} />
        </mesh>
      ))}

      <mesh castShadow position={[0, 0.525, -0.04]}>
        <boxGeometry args={[0.4, 0.014, 0.2]} />
        <meshStandardMaterial color="#2b2f45" roughness={0.5} />
      </mesh>
      <Screen />

      <group position={[0.36, 0.52, -0.2]}>
        <mesh castShadow position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.035, 0.03, 0.09, 14]} />
          <meshStandardMaterial color="#ff7a59" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.03, 14]} />
          <meshStandardMaterial color="#3a2218" />
        </mesh>
      </group>
      <group position={[-0.38, 0.52, -0.25]}>
        <mesh castShadow position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.04, 0.03, 0.06, 12]} />
          <meshStandardMaterial color="#d9d3c7" roughness={0.6} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} castShadow position={[Math.sin(i * 2.1) * 0.03, 0.1, Math.cos(i * 2.1) * 0.03]} rotation={[0, 0, Math.sin(i * 2.1) * 0.5]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <meshStandardMaterial color="#4fa35a" roughness={0.7} />
          </mesh>
        ))}
      </group>

      <mesh castShadow position={[0, 0.25, 0.44]}>
        <cylinderGeometry args={[0.2, 0.2, 0.05, 20]} />
        <meshStandardMaterial color="#3a3f58" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.12, 0.44]}>
        <cylinderGeometry args={[0.025, 0.025, 0.24, 8]} />
        <meshStandardMaterial color="#8d929e" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.02, 0.44]}>
        <cylinderGeometry args={[0.15, 0.17, 0.03, 16]} />
        <meshStandardMaterial color="#8d929e" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.55, 0.66]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.34, 0.34, 0.04]} />
        <meshStandardMaterial color="#3a3f58" roughness={0.6} />
      </mesh>

      <group ref={body}>
        <Leg side={1} />
        <Leg side={-1} />

        <mesh castShadow position={[0, 0.56, 0.44]}>
          <capsuleGeometry args={[0.18, 0.3, 8, 16]} />
          <meshStandardMaterial color={VEST} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.73, 0.3]} scale={[1, 0.8, 0.5]}>
          <sphereGeometry args={[0.1, 12, 8]} />
          <meshStandardMaterial color={SHIRT} roughness={0.8} />
        </mesh>
        {[0.66, 0.56, 0.46].map((y) => (
          <mesh key={y} position={[0, y, 0.267]}>
            <sphereGeometry args={[0.018, 8, 6]} />
            <meshStandardMaterial color="#ffc94a" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
        <mesh castShadow position={[0, 0.31, 0.44]}>
          <cylinderGeometry args={[0.18, 0.18, 0.1, 16]} />
          <meshStandardMaterial color={JEANS} roughness={0.7} />
        </mesh>

        <Arm side={1} />
        <Arm side={-1} />

        <mesh position={[0, 0.8, 0.43]}>
          <cylinderGeometry args={[0.06, 0.07, 0.08, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>

        <group ref={head} position={[0, 0.98, 0.4]}>
          <mesh castShadow>
            <sphereGeometry args={[0.2, 26, 20]} />
            <meshStandardMaterial color={SKIN} roughness={0.55} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} castShadow position={[side * 0.2, 0.03, 0]} rotation={[0, 0, side * -1.2]} scale={[1, 1, 0.5]}>
              <coneGeometry args={[0.055, 0.17, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.55} />
            </mesh>
          ))}
          {[-0.075, 0.075].map((x) => (
            <group key={x}>
              <mesh position={[x, 0.02, -0.185]}>
                <sphereGeometry args={[0.022, 10, 8]} />
                <meshStandardMaterial color="#15110f" roughness={0.3} />
              </mesh>
            </group>
          ))}
          <group position={[0, 0.13, 0.01]} rotation={[0.12, 0, 0.1]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.03, 28]} />
              <meshStandardMaterial color="#3f6b34" roughness={0.75} />
            </mesh>
            <mesh castShadow position={[0, 0.2, 0]}>
              <coneGeometry args={[0.2, 0.4, 24]} />
              <meshStandardMaterial color="#4f7a3a" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.2, 0.022, 8, 28]} />
              <meshStandardMaterial color="#ffc94a" roughness={0.35} metalness={0.5} />
            </mesh>
            <group position={[0.03, 0.4, 0]} rotation={[0, 0, -0.9]}>
              <mesh castShadow position={[0, 0.07, 0]}>
                <coneGeometry args={[0.045, 0.16, 12]} />
                <meshStandardMaterial color="#4f7a3a" roughness={0.75} />
              </mesh>
            </group>
            <mesh castShadow position={[0.17, 0.06, -0.12]} rotation={[0.3, 0, -0.5]} scale={[0.5, 1, 0.2]}>
              <sphereGeometry args={[0.1, 10, 8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.7} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

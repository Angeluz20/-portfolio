import { useRef, type ComponentType } from 'react'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils, type Group, type Mesh, type MeshStandardMaterial } from 'three'
import type { MilestoneId } from '../../data/portfolio'

type SatinProps = ThreeElements['meshPhysicalMaterial']

function Satin(props: SatinProps) {
  return (
    <meshPhysicalMaterial
      roughness={0.45}
      metalness={0.05}
      clearcoat={0.3}
      clearcoatRoughness={0.4}
      {...props}
    />
  )
}

function Stone(props: ThreeElements['meshStandardMaterial']) {
  return <meshStandardMaterial color="#cfc9d6" roughness={0.85} flatShading {...props} />
}

function Wood(props: ThreeElements['meshStandardMaterial']) {
  return <meshStandardMaterial color="#a67b52" roughness={0.8} {...props} />
}

function Brass(props: ThreeElements['meshStandardMaterial']) {
  return <meshStandardMaterial color="#e0b04a" roughness={0.3} metalness={0.85} {...props} />
}

function Glow({ color, intensity = 1.6 }: { color: string; intensity?: number }) {
  return <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false} />
}

interface ShapeProps {
  color: string
}

function GatewayShape({ color }: ShapeProps) {
  const packets = useRef<Group>(null)
  const flames = useRef<Group>(null)
  const RETRY = 0

  useFrame((state) => {
    const t = state.clock.elapsedTime
    packets.current?.children.forEach((packet, i) => {
      const mesh = packet as Mesh
      const phase = (t * 0.28 + i / 4) % 1
      let z: number
      if (i === RETRY) {
        if (phase < 0.3) z = -0.95 + (phase / 0.3) * 0.7
        else if (phase < 0.5) z = -0.25 - ((phase - 0.3) / 0.2) * 0.45
        else z = -0.7 + ((phase - 0.5) / 0.5) * 1.65
      } else {
        z = -0.95 + phase * 1.9
      }
      mesh.position.set(0, 0.42 + Math.sin(phase * Math.PI) * 0.08, z)
      const material = mesh.material as MeshStandardMaterial
      const failing = i === RETRY && phase < 0.5
      material.color.set(failing ? '#ff5d5d' : color)
      material.emissive.set(failing ? '#ff3030' : color)
    })
    flames.current?.children.forEach((flame, i) => {
      flame.scale.y = 1 + Math.sin(t * 9 + i * 2) * 0.18
    })
  })

  return (
    <group position={[0, 0.22, 0]} rotation={[0, 0.55, 0]}>

      <mesh receiveShadow position={[0, 0.015, 0]}>
        <boxGeometry args={[0.7, 0.03, 2.1]} />
        <Stone color="#b9b3c6" />
      </mesh>

      {[-0.4, 0.4].map((x) => (
        <group key={x}>
          <mesh castShadow position={[x, 0.78, 0]}>
            <cylinderGeometry args={[0.13, 0.17, 1.5, 8]} />
            <Stone />
          </mesh>
          <mesh castShadow position={[x, 1.55, 0]}>
            <boxGeometry args={[0.34, 0.1, 0.34]} />
            <Stone color="#b9b3c6" />
          </mesh>
        </group>
      ))}
      <mesh castShadow position={[0, 1.5, 0]}>
        <torusGeometry args={[0.4, 0.1, 10, 28, Math.PI]} />
        <Stone />
      </mesh>
      <mesh position={[0, 1.18, 0]}>
        <planeGeometry args={[0.7, 0.55]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.22} side={2} depthWrite={false} />
      </mesh>

      <group ref={flames}>
        {[-0.62, 0.62].map((x) => (
          <group key={x} position={[x, 0, 0.45]}>
            <mesh castShadow position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.03, 0.04, 0.4, 6]} />
              <Wood />
            </mesh>
            <mesh position={[0, 0.5, 0]}>
              <coneGeometry args={[0.07, 0.2, 8]} />
              <Glow color="#ff8a3d" intensity={1.3} />
            </mesh>
          </group>
        ))}
      </group>

      {[0, 1, 2].map((k) => (
        <mesh key={k} castShadow position={[-0.3 + k * 0.3, 0.11, -0.95]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.26, 10]} />
          <meshStandardMaterial color="#f5ecd6" roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.3, 1.05]}>
        <cylinderGeometry args={[0.16, 0.22, 0.6, 8]} />
        <Stone />
      </mesh>
      <mesh position={[0, 0.68, 1.05]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <Glow color="#7dffb0" intensity={1.6} />
      </mesh>

      <group ref={packets}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.085, 14, 12]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function PhoneShape({ color }: ShapeProps) {
  const batch = useRef<Group>(null)
  const cloud = useRef<Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    batch.current?.children.forEach((card, i) => {
      const phase = (t * 0.35 + i * 0.12) % 1
      const mesh = card as Mesh
      mesh.position.set(-0.05 + phase * 0.75, 1.3 + phase * 0.65, 0.1)
      mesh.scale.setScalar(1 - phase * 0.5)
      ;(mesh.material as MeshStandardMaterial).opacity = Math.sin(phase * Math.PI)
    })
    if (cloud.current) cloud.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.03)
  })

  return (
    <group position={[0, 0.22, 0]}>
      <mesh castShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.38, 0.44, 0.1, 12]} />
        <Stone />
      </mesh>
      <mesh castShadow position={[-0.05, 0.3, -0.02]}>
        <cylinderGeometry args={[0.05, 0.08, 0.4, 8]} />
        <Brass />
      </mesh>
      <group position={[-0.05, 1.0, 0]} rotation={[-0.12, 0.25, 0]}>
        <RoundedBox args={[0.72, 1.3, 0.1]} radius={0.1} smoothness={4} castShadow>
          <Brass color="#d9b25a" />
        </RoundedBox>
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[0.6, 1.16]} />
          <meshStandardMaterial color="#1f2336" roughness={0.25} />
        </mesh>
        {[0.28, 0.02, -0.24].map((y, k) => (
          <mesh key={y} position={[0, y, 0.058]}>
            <planeGeometry args={[0.48 - k * 0.04, 0.2]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
          </mesh>
        ))}

        <group position={[0.2, 0.52, 0.06]}>
          {[0.05, 0.09].map((r) => (
            <mesh key={r} rotation={[0, 0, Math.PI / 2 - 0.9]} position={[0, -0.03, 0]}>
              <torusGeometry args={[r, 0.008, 6, 16, 1.8]} />
              <meshStandardMaterial color="#ff6b6b" emissive="#ff4040" emissiveIntensity={1} />
            </mesh>
          ))}
          <mesh position={[0, -0.05, 0]}>
            <sphereGeometry args={[0.01, 8, 8]} />
            <meshStandardMaterial color="#ff6b6b" emissive="#ff4040" emissiveIntensity={1} />
          </mesh>
          <mesh rotation={[0, 0, -0.8]}>
            <boxGeometry args={[0.2, 0.014, 0.004]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
          </mesh>
        </group>

        <mesh position={[-0.2, -0.5, 0.06]}>
          <circleGeometry args={[0.06, 16]} />
          <Glow color="#7dffb0" intensity={1.2} />
        </mesh>
      </group>

      <group ref={cloud} position={[0.78, 2.0, 0]}>
        {(
          [
            [0, 0, 0.2],
            [0.2, -0.04, 0.15],
            [-0.2, -0.05, 0.14],
            [0.05, 0.12, 0.13],
          ] as const
        ).map(([x, y, r]) => (
          <mesh key={`${x}${y}`} position={[x, y, 0]}>
            <sphereGeometry args={[r, 16, 12]} />
            <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.15} roughness={0.8} />
          </mesh>
        ))}
      </group>

      <group ref={batch}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i}>
            <boxGeometry args={[0.16, 0.1, 0.02]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function TvShape({ color }: ShapeProps) {
  const focus = useRef<Mesh>(null)
  const dpad = useRef<Group>(null)
  const slots: Array<[number, number]> = [
    [-0.56, -0.2],
    [0, -0.2],
    [0.56, -0.2],
  ]

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const step = Math.floor(t / 1.1) % slots.length
    const slot = slots[step]
    if (focus.current && slot) {
      focus.current.position.x += (slot[0] - focus.current.position.x) * 0.2
      focus.current.scale.setScalar(1.08 + Math.sin(t * 5) * 0.02)
    }
    dpad.current?.children.forEach((button, i) => {
      const lit = i === (step + 1) % 4
      ;((button as Mesh).material as MeshStandardMaterial).emissiveIntensity = lit ? 1.6 : 0.2
    })
  })

  return (
    <group position={[0, 0.22, 0]}>
      <mesh castShadow position={[0, 0.05, -0.1]}>
        <cylinderGeometry args={[0.5, 0.56, 0.1, 14]} />
        <Stone />
      </mesh>
      <mesh castShadow position={[0, 0.35, -0.1]}>
        <boxGeometry args={[0.2, 0.5, 0.12]} />
        <Brass />
      </mesh>
      <group position={[0, 1.3, -0.1]}>
        <RoundedBox args={[2.0, 1.15, 0.12]} radius={0.06} smoothness={4} castShadow>
          <Brass color="#d9b25a" />
        </RoundedBox>
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[1.8, 0.95]} />
          <meshStandardMaterial color="#26203d" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.2, 0.07]}>
          <planeGeometry args={[1.6, 0.34]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
        </mesh>
        {slots.map(([x, y]) => (
          <mesh key={x} position={[x, y, 0.07]}>
            <planeGeometry args={[0.5, 0.3]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.55} />
          </mesh>
        ))}
        <mesh ref={focus} position={[slots[0]?.[0] ?? 0, -0.2, 0.085]}>
          <boxGeometry args={[0.54, 0.34, 0.02]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.7} />
        </mesh>

        {[
          [-1.0, 0.58],
          [1.0, 0.58],
          [-1.0, -0.58],
          [1.0, -0.58],
        ].map(([x, y]) => (
          <mesh key={`${x}${y}`} position={[x ?? 0, y ?? 0, 0.03]}>
            <icosahedronGeometry args={[0.09, 1]} />
            <meshStandardMaterial color="#62c4a4" roughness={0.6} />
          </mesh>
        ))}
      </group>

      <group position={[0.7, 0.2, 0.45]} rotation={[-1.15, 0.35, 0]}>
        <RoundedBox args={[0.24, 0.55, 0.07]} radius={0.04} smoothness={3} castShadow>
          <Satin color="#3a3550" />
        </RoundedBox>
        <group ref={dpad} position={[0, 0.1, 0.05]}>
          {(
            [
              [0, 0.06],
              [0.06, 0],
              [0, -0.06],
              [-0.06, 0],
            ] as const
          ).map(([x, y]) => (
            <mesh key={`${x}${y}`} position={[x, y, 0]}>
              <sphereGeometry args={[0.025, 10, 8]} />
              <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.2} />
            </mesh>
          ))}
        </group>
        <mesh position={[0, -0.12, 0.04]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 12]} />
          <Glow color="#ff6b6b" intensity={1} />
        </mesh>
      </group>
    </group>
  )
}

function VoiceShape({ color }: ShapeProps) {
  const bars = useRef<Group>(null)
  const rings = useRef<Group>(null)
  const dots = useRef<Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    bars.current?.children.forEach((bar, i) => {
      const h = 0.1 + (Math.sin(t * 4.2 + i * 0.8) + 1) * 0.16
      bar.scale.y = h / 0.1
      bar.position.y = h / 2
    })
    rings.current?.children.forEach((ring, i) => {
      const phase = (t * 0.7 + i * 0.33) % 1
      ring.scale.setScalar(0.6 + phase * 1.3)
      ;((ring as Mesh).material as { opacity: number }).opacity = 0.65 * (1 - phase)
    })
    dots.current?.children.forEach((dot, i) => {
      dot.position.y = Math.sin(t * 5 - i * 0.7) * 0.025
    })
  })

  return (
    <group position={[0, 0.22, 0]}>

      <mesh castShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.3, 0.45, 0.4, 10]} />
        <Stone />
      </mesh>
      <mesh castShadow position={[0, 0.46, 0]}>
        <torusGeometry args={[0.24, 0.05, 10, 24]} />
        <Brass />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.34, 28, 20]} />
        <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.9} roughness={0.1} clearcoat={1} transparent opacity={0.92} />
      </mesh>
      <mesh position={[0.05, 0.82, 0.2]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <Glow color="#ffffff" intensity={1.2} />
      </mesh>
      <group ref={rings} position={[0, 0.78, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.38, 0.015, 8, 40]} />
            <meshBasicMaterial color={color} transparent opacity={0.5} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>

      <group ref={bars} position={[-0.6, 0.02, 0.5]}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[i * 0.075, 0.1, 0]}>
            <boxGeometry args={[0.045, 0.1, 0.045]} />
            <Glow color={color} intensity={1.1} />
          </mesh>
        ))}
      </group>

      <group position={[-0.62, 0, -0.05]}>
        <mesh castShadow position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 12]} />
          <Brass />
        </mesh>
        <mesh castShadow position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.55, 8]} />
          <Brass />
        </mesh>
        <mesh castShadow position={[0, 0.66, 0]}>
          <capsuleGeometry args={[0.07, 0.12, 6, 12]} />
          <Satin color="#3a3550" />
        </mesh>
        <mesh position={[0, 0.66, 0]}>
          <torusGeometry args={[0.072, 0.012, 6, 16]} />
          <Brass />
        </mesh>
      </group>

      <group position={[0.2, 1.62, 0.1]}>
        <RoundedBox args={[0.85, 0.42, 0.08]} radius={0.15} smoothness={4} castShadow>
          <Satin color="#ffffff" />
        </RoundedBox>
        <mesh position={[-0.2, -0.27, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.08, 0.14, 3]} />
          <Satin color="#ffffff" />
        </mesh>
        <group ref={dots} position={[0, 0, 0.05]}>
          {[-0.2, 0, 0.2].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <sphereGeometry args={[0.05, 10, 8]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

function StockShape({ color }: ShapeProps) {
  const laser = useRef<Mesh>(null)
  const checks = useRef<Group>(null)
  const ledger = useRef<Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (laser.current) laser.current.position.y = 0.3 + ((Math.sin(t * 1.6) + 1) / 2) * 1.0
    checks.current?.children.forEach((check, i) => {
      const phase = (t * 0.5 - i * 0.25) % 1.6
      check.scale.setScalar(MathUtils.clamp(phase * 4, 0, 1))
    })
    if (ledger.current) ledger.current.position.y = 2.0 + Math.sin(t * 1.5) * 0.05
  })

  const barrel = (x: number, y: number, z: number) => (
    <group position={[x, y, z]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 14]} />
        <Wood />
      </mesh>
      {[-0.1, 0.1].map((by) => (
        <mesh key={by} position={[0, by, 0]}>
          <cylinderGeometry args={[0.157, 0.157, 0.025, 14]} />
          <Brass color="#6f6a7a" metalness={0.6} />
        </mesh>
      ))}
    </group>
  )

  const crate = (x: number, y: number, z: number, size: number, tint = '#b5895c') => (
    <mesh castShadow position={[x, y, z]}>
      <boxGeometry args={[size, size, size]} />
      <Wood color={tint} />
    </mesh>
  )

  return (
    <group position={[0, 0.22, 0]}>

      {[
        [-0.72, -0.22],
        [0.72, -0.22],
        [-0.72, 0.22],
        [0.72, 0.22],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} castShadow position={[x ?? 0, 0.78, z ?? 0]}>
          <cylinderGeometry args={[0.035, 0.035, 1.56, 8]} />
          <Wood color="#8e6743" />
        </mesh>
      ))}
      {[0.02, 0.62, 1.22].map((y) => (
        <mesh key={y} castShadow receiveShadow position={[0, y + 0.02, 0]}>
          <boxGeometry args={[1.6, 0.05, 0.56]} />
          <Wood color="#a67b52" />
        </mesh>
      ))}

      {barrel(-0.5, 0.2, 0)}
      {barrel(-0.18, 0.2, 0)}
      {crate(0.28, 0.25, 0, 0.36)}
      <mesh position={[0.28, 0.27, 0.185]}>
        <planeGeometry args={[0.24, 0.16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {[-0.08, -0.03, 0, 0.05, 0.08].map((x, i) => (
        <mesh key={x} position={[0.28 + x, 0.27, 0.19]}>
          <planeGeometry args={[i % 2 ? 0.012 : 0.025, 0.12]} />
          <meshStandardMaterial color="#1d1d27" />
        </mesh>
      ))}
      {crate(0.62, 0.2, 0.02, 0.26, '#c79a63')}

      {crate(-0.5, 0.82, 0, 0.3, '#c79a63')}
      {crate(-0.12, 0.8, 0, 0.26)}
      {barrel(0.22, 0.8, 0)}
      <mesh castShadow position={[0.58, 0.78, 0]} scale={[1, 0.9, 0.9]}>
        <sphereGeometry args={[0.2, 14, 12]} />
        <meshStandardMaterial color="#d8c39a" roughness={1} />
      </mesh>

      <mesh castShadow position={[-0.35, 1.42, 0]}>
        <boxGeometry args={[0.42, 0.28, 0.3]} />
        <Wood color="#8e6743" />
      </mesh>
      <mesh position={[-0.35, 1.58, 0]}>
        <boxGeometry args={[0.36, 0.04, 0.24]} />
        <Brass emissive="#e0b04a" emissiveIntensity={0.4} />
      </mesh>
      {crate(0.1, 1.38, 0, 0.24, '#c79a63')}

      <mesh ref={laser} position={[0, 0.3, 0.34]}>
        <boxGeometry args={[1.5, 0.014, 0.014]} />
        <meshStandardMaterial color="#ff4040" emissive="#ff2020" emissiveIntensity={2} toneMapped={false} />
      </mesh>

      <group ref={ledger} position={[0.1, 2.0, 0.2]} rotation={[0, -0.15, 0]}>
        <RoundedBox args={[0.7, 0.5, 0.03]} radius={0.02} smoothness={3} castShadow>
          <meshStandardMaterial color="#f5ecd6" roughness={0.9} />
        </RoundedBox>
        <group ref={checks}>
          {[0.12, 0, -0.12].map((y) => (
            <group key={y} position={[-0.2, y, 0.02]}>
              <mesh position={[-0.015, -0.01, 0]} rotation={[0, 0, -0.8]}>
                <boxGeometry args={[0.05, 0.015, 0.01]} />
                <Glow color="#3cc47a" intensity={1} />
              </mesh>
              <mesh position={[0.02, 0.005, 0]} rotation={[0, 0, 0.7]}>
                <boxGeometry args={[0.09, 0.015, 0.01]} />
                <Glow color="#3cc47a" intensity={1} />
              </mesh>
            </group>
          ))}
        </group>
        {[0.12, 0, -0.12].map((y) => (
          <mesh key={y} position={[0.1, y, 0.02]}>
            <boxGeometry args={[0.35, 0.02, 0.005]} />
            <meshStandardMaterial color="#6b5a45" />
          </mesh>
        ))}
        <mesh position={[0.28, 0.2, 0.02]}>
          <circleGeometry args={[0.03, 12]} />
          <Glow color={color} intensity={1} />
        </mesh>
      </group>
    </group>
  )
}

export const SHAPES: Record<MilestoneId, ComponentType<ShapeProps>> = {
  gateway: GatewayShape,
  mobile: PhoneShape,
  tv: TvShape,
  assistant: VoiceShape,
  stock: StockShape,
}

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { LOW_POWER } from './perf'
import { MathUtils, type Group } from 'three'

const SKIN = '#d9a77c'
const HAIR = '#c3c7d0'
const ROBE = '#8d929e'
const ROBE_DARK = '#5f6471'
const GOLD = '#ffc94a'
const BEARD = '#c9ccd4'

const CURLS: Array<[number, number, number, number]> = [
  [0, 0.27, 0.0, 0.15],
  [0.15, 0.24, 0.02, 0.13],
  [-0.15, 0.24, 0.02, 0.13],
  [0.22, 0.14, -0.04, 0.12],
  [-0.22, 0.14, -0.04, 0.12],
  [0.1, 0.22, -0.14, 0.14],
  [-0.1, 0.22, -0.14, 0.14],
  [0, 0.14, -0.24, 0.15],
  [0.2, 0.08, -0.16, 0.12],
  [-0.2, 0.08, -0.16, 0.12],
  [0.08, 0.3, 0.1, 0.1],
  [-0.08, 0.3, 0.1, 0.1],
]

const STARS: Array<[number, number, number]> = [
  [0.14, 0.2, 0.2],
  [-0.12, 0.38, 0.14],
  [0.06, 0.5, 0.1],
  [-0.16, 0.14, 0.2],
]

function Gold() {
  return <meshStandardMaterial color={GOLD} roughness={0.35} metalness={0.5} />
}

function Robe() {
  return <meshStandardMaterial color={ROBE} roughness={0.55} />
}

function Beard() {
  return <meshStandardMaterial color={BEARD} roughness={0.95} />
}

interface WizardFigureProps {
  waving?: boolean
  onPointerOver?: () => void
  onPointerOut?: () => void
}

export function WizardFigure({ waving = false, onPointerOver, onPointerOut }: WizardFigureProps) {
  const body = useRef<Group>(null)
  const arm = useRef<Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (body.current) body.current.position.y = Math.sin(t * 2.2) * 0.012
    if (arm.current) {
      const periodic = Math.sin(t * 0.5) > 0.93
      const target = waving || periodic ? 2.5 + Math.sin(t * 8) * 0.3 : 0.2
      arm.current.rotation.z = MathUtils.damp(arm.current.rotation.z, target, 8, delta)

      const forward = waving || periodic ? 0.35 : 0
      arm.current.rotation.x = MathUtils.damp(arm.current.rotation.x, forward, 8, delta)
    }
  })

  return (
    <group>
      <group
        ref={body}
        onPointerOver={
          onPointerOver
            ? (event) => {
                event.stopPropagation()
                onPointerOver()
              }
            : undefined
        }
        onPointerOut={onPointerOut}
      >

        {[-0.1, 0.1].map((x) => (
          <mesh key={x} castShadow position={[x, 0.05, 0.12]} scale={[1, 0.6, 1.7]}>
            <sphereGeometry args={[0.09, 14, 10]} />
            <meshStandardMaterial color="#6b3f2a" roughness={0.6} />
          </mesh>
        ))}

        <mesh castShadow position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.2, 0.38, 1.1, 24]} />
          <Robe />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.375, 0.022, 8, 32]} />
          <Gold />
        </mesh>

        <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.215, 0.026, 8, 28]} />
          <Gold />
        </mesh>
        <mesh position={[0, 0.82, 0.215]}>
          <boxGeometry args={[0.07, 0.07, 0.03]} />
          <Gold />
        </mesh>

        <mesh position={[0, 1.08, 0]}>
          <cylinderGeometry args={[0.15, 0.2, 0.1, 20]} />
          <meshStandardMaterial color={ROBE_DARK} roughness={0.6} />
        </mesh>

        <group position={[-0.4, 0, 0.14]} rotation={[0, 0, 0.04]}>
          <mesh castShadow position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.025, 0.035, 1.6, 8]} />
            <meshStandardMaterial color="#7a5232" roughness={0.8} />
          </mesh>
          <mesh position={[0, 1.66, 0]}>
            <sphereGeometry args={[0.085, 18, 14]} />
            <meshStandardMaterial color="#9ff3ff" emissive="#58d8ff" emissiveIntensity={1.4} roughness={0.2} />
          </mesh>
          {!LOW_POWER && <pointLight position={[0, 1.66, 0]} color="#7fe3ff" intensity={0.8} distance={2.2} />}
          {!LOW_POWER && <Sparkles count={10} scale={[0.5, 0.5, 0.5]} position={[0, 1.66, 0]} size={2.4} speed={0.5} color="#bff6ff" />}
        </group>

        <group position={[-0.24, 0.98, 0.02]} rotation={[0, 0, -0.3]}>
          <mesh castShadow position={[0, -0.17, 0]}>
            <capsuleGeometry args={[0.07, 0.24, 6, 10]} />
            <Robe />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <sphereGeometry args={[0.06, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
        </group>

        <group ref={arm} position={[0.25, 0.95, 0.03]}>
          <mesh castShadow position={[0, -0.17, 0]}>
            <capsuleGeometry args={[0.07, 0.24, 6, 10]} />
            <Robe />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <sphereGeometry args={[0.06, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
        </group>

        <mesh position={[0, 1.13, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 0.1, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>

        <group position={[0, 1.38, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.26, 28, 22]} />
            <meshStandardMaterial color={SKIN} roughness={0.55} />
          </mesh>

          {CURLS.map(([x, y, z, r], i) => (
            <mesh key={i} castShadow position={[x, y, z]}>
              <icosahedronGeometry args={[r, 1]} />
              <meshStandardMaterial color={HAIR} roughness={0.85} flatShading />
            </mesh>
          ))}

          <mesh castShadow position={[0, -0.25, -0.15]} scale={[1, 1, 0.65]}>
            <cylinderGeometry args={[0.27, 0.2, 0.85, 20]} />
            <meshStandardMaterial color={HAIR} roughness={0.85} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} castShadow position={[side * 0.23, -0.2, -0.04]} rotation={[0, 0, side * 0.08]}>
              <capsuleGeometry args={[0.065, 0.5, 6, 12]} />
              <meshStandardMaterial color={HAIR} roughness={0.85} />
            </mesh>
          ))}

          <group position={[0, 0.2, 0]} rotation={[-0.08, 0, 0.1]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.46, 0.46, 0.035, 32]} />
              <meshStandardMaterial color={ROBE_DARK} roughness={0.6} />
            </mesh>
            <mesh castShadow position={[0, 0.33, 0]}>
              <coneGeometry args={[0.27, 0.66, 24]} />
              <Robe />
            </mesh>
            <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.275, 0.025, 8, 28]} />
              <Gold />
            </mesh>
            <group position={[0.045, 0.6, 0]} rotation={[0, 0, -0.55]}>
              <mesh castShadow position={[0, 0.1, 0]}>
                <coneGeometry args={[0.06, 0.24, 14]} />
                <Robe />
              </mesh>
            </group>
            {STARS.map(([x, y, z], i) => (
              <mesh key={i} position={[x, y, z]}>
                <icosahedronGeometry args={[0.028, 0]} />
                <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.9} />
              </mesh>
            ))}
          </group>

          {[-0.095, 0.095].map((x) => (
            <group key={x}>
              <mesh position={[x, 0.02, 0.238]}>
                <sphereGeometry args={[0.026, 12, 10]} />
                <meshStandardMaterial color="#15110f" roughness={0.3} />
              </mesh>
              <mesh position={[x, 0.083, 0.232]} rotation={[0, 0, x > 0 ? -0.25 : 0.25]} scale={[1.7, 0.7, 0.8]}>
                <sphereGeometry args={[0.04, 10, 8]} />
                <Beard />
              </mesh>
            </group>
          ))}

          <mesh position={[0, -0.015, 0.262]}>
            <sphereGeometry args={[0.032, 12, 10]} />
            <meshStandardMaterial color="#cf9670" roughness={0.6} />
          </mesh>

          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.055, -0.06, 0.25]} rotation={[0, 0, side * -0.35]} scale={[1.9, 0.75, 0.9]}>
              <sphereGeometry args={[0.04, 12, 10]} />
              <Beard />
            </mesh>
          ))}

          {[-1, 1].map((side) => (
            <mesh key={side} castShadow position={[side * 0.15, -0.12, 0.13]} scale={[0.8, 1.2, 0.85]}>
              <sphereGeometry args={[0.1, 14, 12]} />
              <Beard />
            </mesh>
          ))}

          <mesh castShadow position={[0, -0.2, 0.17]} scale={[1, 1, 0.6]}>
            <sphereGeometry args={[0.17, 18, 14]} />
            <Beard />
          </mesh>
          <mesh castShadow position={[0, -0.62, 0.17]} scale={[1, 1, 0.5]}>
            <cylinderGeometry args={[0.18, 0.02, 0.95, 20]} />
            <Beard />
          </mesh>
          <mesh castShadow position={[0, -0.34, 0.2]} scale={[1, 1, 0.5]}>
            <sphereGeometry args={[0.14, 16, 12]} />
            <Beard />
          </mesh>
        </group>
      </group>
    </group>
  )
}

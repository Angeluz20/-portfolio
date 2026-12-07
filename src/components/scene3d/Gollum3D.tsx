import { useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html, useCursor } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { Glow, Solid } from './glass'

interface Spot {
  angle: number
  radius: number
}

const SPOTS: Spot[] = [
  { angle: 52, radius: 4.9 },
  { angle: 125, radius: 4.8 },
  { angle: 160, radius: 4.9 },
  { angle: 235, radius: 5.0 },
  { angle: 312, radius: 4.95 },
  { angle: 200, radius: 0.55 },
]

type Phase = 'wait' | 'rise' | 'peek' | 'hide' | 'caught'

const pos = ({ angle, radius }: Spot): [number, number] => {
  const a = MathUtils.degToRad(angle)
  return [Math.sin(a) * radius, Math.cos(a) * radius]
}

function Rocks() {
  return (
    <>
      {SPOTS.map((spot) => {
        const a = MathUtils.degToRad(spot.angle)
        const [x, z] = pos(spot)
        const tx = Math.cos(a) * 0.3
        const tz = -Math.sin(a) * 0.3
        return (
          <group key={spot.angle} position={[x + tx, 0, z + tz]} rotation={[0, a, 0]}>
            <Solid color="#a3abbd" position={[0, 0.12, 0]} scale={[1, 0.7, 0.85]}>
              <icosahedronGeometry args={[0.24, 0]} />
            </Solid>
            <Solid color="#8e97ab" position={[0.2, 0.06, 0.12]}>
              <icosahedronGeometry args={[0.1, 0]} />
            </Solid>
          </group>
        )
      })}
    </>
  )
}

export function Gollum3D({ onFound }: { onFound: () => void }) {
  const root = useRef<Group>(null)
  const head = useRef<Group>(null)
  const [hovered, setHovered] = useState(false)
  const [talking, setTalking] = useState(false)
  const [visible, setVisible] = useState(false)

  const phase = useRef<Phase>('wait')
  const timer = useRef(0)
  const waitFor = useRef(4)
  const peekFor = useRef(4)
  const last = useRef(-1)
  const hoverRef = useRef(false)
  const amount = useRef(0)

  useCursor(hovered && visible)

  useFrame((state, delta) => {
    const group = root.current
    if (!group) return
    timer.current += delta
    const t = state.clock.elapsedTime

    switch (phase.current) {
      case 'wait':
        if (timer.current > waitFor.current) {
          let next = Math.floor(Math.random() * SPOTS.length)
          if (next === last.current) next = (next + 1) % SPOTS.length
          last.current = next
          const spot = SPOTS[next]
          if (spot) {
            const [x, z] = pos(spot)
            group.position.set(x, 0, z)

            group.rotation.y = MathUtils.degToRad(spot.angle) + 0.4
          }
          phase.current = 'rise'
          timer.current = 0
        }
        break
      case 'rise':
        amount.current = Math.min(1, timer.current / 0.45)
        if (amount.current >= 1) {
          phase.current = 'peek'
          timer.current = 0
          peekFor.current = 3.5 + Math.random() * 2.5
        }
        break
      case 'peek':
        amount.current = 1
        if ((hoverRef.current && timer.current > 0.4) || timer.current > peekFor.current) {
          phase.current = 'hide'
          timer.current = 0
        }
        break
      case 'caught':
        amount.current = 1
        if (timer.current > 2.2) {
          setTalking(false)
          phase.current = 'hide'
          timer.current = 0
        }
        break
      case 'hide':
        amount.current = Math.max(0, 1 - timer.current / 0.3)
        if (amount.current <= 0) {
          phase.current = 'wait'
          timer.current = 0
          waitFor.current = 7 + Math.random() * 8
        }
        break
    }

    const a = amount.current
    const shown = a > 0.01
    group.visible = shown
    if (shown !== visible) setVisible(shown)
    group.position.y = -0.6 * (1 - a)
    group.scale.setScalar(0.9)
    if (head.current) head.current.rotation.y = Math.sin(t * 1.9) * 0.7
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (phase.current === 'caught' || phase.current === 'hide' || phase.current === 'wait') return
    phase.current = 'caught'
    timer.current = 0
    setTalking(true)
    onFound()
  }

  return (
    <>
      <Rocks />
      <group
        ref={root}
        visible={false}
        onPointerOver={(e) => {
          e.stopPropagation()
          hoverRef.current = true
          setHovered(true)
        }}
        onPointerOut={() => {
          hoverRef.current = false
          setHovered(false)
        }}
        onClick={handleClick}
      >

        <mesh position={[0, 0.35, 0]} visible={false}>
          <boxGeometry args={[0.8, 0.9, 0.8]} />
        </mesh>
        <Solid color="#9fb08c" position={[0, 0.3, 0]} rotation={[0.5, 0, 0]} scale={[1, 1.2, 0.9]}>
          <icosahedronGeometry args={[0.16, 0]} />
        </Solid>
        {[-1, 1].map((side) => (
          <Solid key={side} color="#9fb08c" position={[side * 0.17, 0.3, 0.1]} rotation={[-1.1, 0, side * 0.3]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 4]} />
          </Solid>
        ))}
        <group ref={head} position={[0, 0.55, 0.1]}>
          <Solid color="#9fb08c">
            <icosahedronGeometry args={[0.14, 0]} />
          </Solid>
          {[-1, 1].map((side) => (
            <group key={side}>
              <Glow color="#eef9ff" position={[side * 0.07, 0.015, 0.11]}>
                <sphereGeometry args={[0.055, 6, 6]} />
              </Glow>
              <Glow color="#2aa8ff" position={[side * 0.07, 0.015, 0.16]}>
                <sphereGeometry args={[0.025, 6, 6]} />
              </Glow>
              <Solid color="#9fb08c" position={[side * 0.15, 0, -0.02]} rotation={[0, 0, side * -1.35]}>
                <coneGeometry args={[0.045, 0.15, 4]} />
              </Solid>
            </group>
          ))}
        </group>
        {talking && (
          <Html position={[0, 1.15, 0]} center zIndexRange={[30, 20]} style={{ pointerEvents: 'none' }}>
            <div className="gollum-say">Meu precioso!</div>
          </Html>
        )}
      </group>
    </>
  )
}

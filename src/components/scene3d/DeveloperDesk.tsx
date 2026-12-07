import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { C, Gem, Glow, Solid } from './glass'

export function DeveloperDesk({ hovered = false }: { hovered?: boolean }) {
  const armL = useRef<Group>(null)
  const armR = useRef<Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const speed = hovered ? 22 : 12
    if (armL.current) armL.current.rotation.x = 1.5 - Math.max(0, Math.sin(t * speed)) * 0.12
    if (armR.current) armR.current.rotation.x = 1.5 - Math.max(0, Math.sin(t * speed + 1.7)) * 0.12
  })

  return (
    <group scale={0.95}>
      <Solid color={C.wood} position={[0, 0.5, -0.1]}>
        <boxGeometry args={[1.5, 0.07, 0.7]} />
      </Solid>
      {[-0.65, 0.65].flatMap((x) => [-0.35, 0.15].map((z) => (
        <Solid key={`${x}${z}`} color="#a9744a" position={[x, 0.25, z]}>
          <boxGeometry args={[0.06, 0.5, 0.06]} />
        </Solid>
      )))}
      <Solid color={C.ink} position={[0, 0.56, -0.05]}>
        <boxGeometry args={[0.5, 0.03, 0.34]} />
      </Solid>
      <group position={[0, 0.57, -0.22]} rotation={[-0.2, 0, 0]}>
        <Solid color={C.ink} position={[0, 0.17, 0]}>
          <boxGeometry args={[0.5, 0.34, 0.03]} />
        </Solid>
        <Glow color="#3ad0ff" position={[0, 0.17, 0.02]}>
          <boxGeometry args={[0.44, 0.28, 0.01]} />
        </Glow>
        <Glow color="#ff8fb8" position={[-0.1, 0.25, 0.03]}>
          <boxGeometry args={[0.16, 0.03, 0.01]} />
        </Glow>
        <Glow color="#ffd27a" position={[0, 0.18, 0.03]}>
          <boxGeometry args={[0.24, 0.03, 0.01]} />
        </Glow>
        <Glow color="#b8ffc8" position={[-0.05, 0.11, 0.03]}>
          <boxGeometry args={[0.2, 0.03, 0.01]} />
        </Glow>
      </group>

      <Solid color={C.rose} position={[0, 0.3, 0.7]}>
        <boxGeometry args={[0.46, 0.06, 0.4]} />
      </Solid>
      <Solid color={C.rose} position={[0, 0.5, 0.9]}>
        <boxGeometry args={[0.46, 0.4, 0.05]} />
      </Solid>
      <Solid color={C.green} position={[0, 0.5, 0.68]}>
        <cylinderGeometry args={[0.13, 0.18, 0.36, 6]} />
      </Solid>
      <Solid color={C.skin} position={[0, 0.82, 0.66]}>
        <icosahedronGeometry args={[0.14, 0]} />
      </Solid>
      <Solid color={C.skin} position={[-0.15, 0.84, 0.66]} rotation={[0, 0, 1.4]}>
        <coneGeometry args={[0.035, 0.12, 4]} />
      </Solid>
      <Solid color={C.skin} position={[0.15, 0.84, 0.66]} rotation={[0, 0, -1.4]}>
        <coneGeometry args={[0.035, 0.12, 4]} />
      </Solid>
      <Solid color={C.green} position={[0, 1.07, 0.66]} rotation={[0.1, 0, 0]}>
        <coneGeometry args={[0.13, 0.34, 5]} />
      </Solid>
      <Glow color={C.amber} position={[0, 1.26, 0.65]}>
        <octahedronGeometry args={[0.035, 0]} />
      </Glow>
      <group ref={armL} position={[-0.17, 0.62, 0.68]}>
        <Solid color={C.skin} position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.56, 5]} />
        </Solid>
      </group>
      <group ref={armR} position={[0.17, 0.62, 0.68]}>
        <Solid color={C.skin} position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.56, 5]} />
        </Solid>
      </group>
      <Gem color={C.mint} opacity={0.6} edges={false} position={[0.55, 0.6, 0.05]}>
        <cylinderGeometry args={[0.06, 0.05, 0.1, 6]} />
      </Gem>
    </group>
  )
}

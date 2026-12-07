import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, type Group, type Mesh, type MeshStandardMaterial } from 'three'
import { useSatinMaterials } from './materials'

type Materials = ReturnType<typeof useSatinMaterials>

const toRad = MathUtils.degToRad

function polar(angle: number, radius: number): [number, number] {
  const a = toRad(angle)
  return [Math.sin(a) * radius, Math.cos(a) * radius]
}

export function HobbitHole({ m, angle, radius }: { m: Materials; angle: number; radius: number }) {
  const [x, z] = polar(angle, radius)
  const smoke = useRef<Group>(null)

  useFrame((state) => {
    smoke.current?.children.forEach((puff, i) => {
      const phase = (state.clock.elapsedTime * 0.28 + i / 3) % 1
      puff.position.set(phase * 0.35, phase * 1.1, phase * -0.1)
      puff.scale.setScalar(0.5 + phase * 1.1)
      const material = (puff as Mesh).material as MeshStandardMaterial
      material.opacity = 0.55 * (1 - phase)
    })
  })

  return (
    <group position={[x, 0, z]} rotation={[0, toRad(angle) + Math.PI, 0]}>

      <mesh castShadow receiveShadow material={m.grass} scale={[1, 0.75, 1]}>
        <sphereGeometry args={[1.15, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      <mesh position={[0, 0.38, 1.04]}>
        <circleGeometry args={[0.36, 36]} />
        <primitive object={m.doorGreen} attach="material" />
      </mesh>
      <mesh position={[0, 0.38, 1.04]} castShadow material={m.stone}>
        <torusGeometry args={[0.38, 0.055, 12, 40]} />
      </mesh>
      <mesh position={[0.14, 0.34, 1.07]} material={m.brass}>
        <sphereGeometry args={[0.04, 12, 10]} />
      </mesh>

      <mesh position={[0, 0.02, 1.2]} receiveShadow material={m.stone}>
        <cylinderGeometry args={[0.38, 0.4, 0.05, 20]} />
      </mesh>

      <mesh position={[-0.68, 0.5, 0.78]} rotation={[0, -0.45, 0]}>
        <circleGeometry args={[0.15, 24]} />
        <primitive object={m.lantern} attach="material" />
      </mesh>
      <mesh position={[-0.68, 0.5, 0.78]} rotation={[0, -0.45, 0]} material={m.wood}>
        <torusGeometry args={[0.16, 0.025, 8, 24]} />
      </mesh>

      <mesh position={[0.35, 0.97, -0.2]} castShadow material={m.stone}>
        <cylinderGeometry args={[0.1, 0.12, 0.36, 10]} />
      </mesh>
      <group ref={smoke} position={[0.35, 1.15, -0.2]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.1, 12, 10]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.4} depthWrite={false} roughness={1} />
          </mesh>
        ))}
      </group>

      {[-0.55, 0.55].map((px) => (
        <mesh key={px} position={[px, 0.07, 1.32]} castShadow material={m.leafPink}>
          <icosahedronGeometry args={[0.12, 1]} />
        </mesh>
      ))}
    </group>
  )
}

export function Garden({ m, angle, radius }: { m: Materials; angle: number; radius: number }) {
  const [x, z] = polar(angle, radius)
  const rows = [-0.4, 0, 0.4]
  return (
    <group position={[x, 0, z]} rotation={[0, toRad(angle), 0]}>
      {rows.map((rz, row) => (
        <group key={rz} position={[0, 0, rz]}>
          <mesh receiveShadow material={m.soil} position={[0, 0.04, 0]}>
            <boxGeometry args={[1.3, 0.08, 0.22]} />
          </mesh>
          {[-0.45, -0.15, 0.15, 0.45].map((px, i) =>
            row === 1 ? (
              <mesh key={px} castShadow position={[px, 0.17, 0]} scale={[1, 0.8, 1]} material={m.pumpkin}>
                <sphereGeometry args={[0.1, 14, 10]} />
              </mesh>
            ) : (
              <mesh key={px} castShadow position={[px, 0.15, 0]} material={i % 2 ? m.cabbage : m.leaf}>
                <icosahedronGeometry args={[0.09, 1]} />
              </mesh>
            ),
          )}
        </group>
      ))}
    </group>
  )
}

export function Mushrooms({ m, angle, radius }: { m: Materials; angle: number; radius: number }) {
  const [x, z] = polar(angle, radius)
  const items: Array<[number, number, number]> = [
    [0, 0, 1],
    [0.22, 0.12, 0.65],
    [-0.18, 0.16, 0.5],
  ]
  return (
    <group position={[x, 0, z]}>
      {items.map(([dx, dz, s]) => (
        <group key={`${dx}${dz}`} position={[dx, 0, dz]} scale={s}>
          <mesh castShadow material={m.mushStem} position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.05, 0.065, 0.2, 10]} />
          </mesh>
          <mesh castShadow material={m.mushCap} position={[0, 0.2, 0]} scale={[1, 0.7, 1]}>
            <sphereGeometry args={[0.16, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function LanternPost({ m, angle, radius }: { m: Materials; angle: number; radius: number }) {
  const [x, z] = polar(angle, radius)
  return (
    <group position={[x, 0, z]}>
      <mesh castShadow material={m.wood} position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.84, 8]} />
      </mesh>
      <mesh material={m.lantern} position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.09, 14, 12]} />
      </mesh>
      <mesh material={m.brass} position={[0, 1.02, 0]}>
        <coneGeometry args={[0.07, 0.07, 10]} />
      </mesh>
    </group>
  )
}

export function Signpost({ m }: { m: Materials }) {
  const boards: Array<[number, number, number]> = [
    [0.95, 0.52, 25],
    [0.82, 0.73, -150],
    [0.9, 0.94, 100],
  ]
  return (
    <group>
      <mesh castShadow material={m.wood} position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 1.1, 10]} />
      </mesh>
      {boards.map(([length, y, rot]) => (
        <group key={y} position={[0, y, 0]} rotation={[0, toRad(rot), 0]}>
          <mesh castShadow material={m.wood} position={[length / 2 - 0.1, 0, 0.07]}>
            <boxGeometry args={[length, 0.15, 0.04]} />
          </mesh>
          <mesh castShadow material={m.wood} position={[length - 0.04, 0, 0.07]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.11, 0.11, 0.04]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function GoldenRing({ m }: { m: Materials }) {
  const ring = useRef<Mesh>(null)
  const material = useMemo(() => m.brass, [m])
  useFrame((state, delta) => {
    if (!ring.current) return
    ring.current.rotation.y += delta * 1.1
    ring.current.position.y = 1.75 + Math.sin(state.clock.elapsedTime * 1.3) * 0.1
  })
  return (
    <mesh ref={ring} castShadow position={[0, 1.75, 0]} rotation={[Math.PI / 2.6, 0, 0]} material={material}>
      <torusGeometry args={[0.2, 0.05, 16, 40]} />
    </mesh>
  )
}

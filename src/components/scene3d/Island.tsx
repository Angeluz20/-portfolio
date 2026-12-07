import { useMemo } from 'react'
import { MathUtils } from 'three'
import { SLOTS } from './constants'
import { useSatinMaterials } from './materials'
import { Hill, Range } from './Terrain'
import { Garden, GoldenRing, HobbitHole, LanternPost, Mushrooms, Signpost } from './Shire'

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface TreeSpec {
  x: number
  z: number
  scale: number
  pink: boolean
}

interface FlowerSpec {
  x: number
  z: number
  hue: string
}

const FLOWER_COLORS = ['#ff5fa2', '#ffd23f', '#ffffff', '#b57cff']

export function Island() {
  const m = useSatinMaterials()

  const trees = useMemo<TreeSpec[]>(() => {
    const rnd = mulberry32(7)

    return [76, 130].map((deg, n) => {
      const a = MathUtils.degToRad(deg)
      return { x: Math.sin(a) * 5.0, z: Math.cos(a) * 5.0, scale: 0.5 + rnd() * 0.12, pink: n === 1 }
    })
  }, [])

  const flowers = useMemo<FlowerSpec[]>(() => {
    const rnd = mulberry32(21)
    return Array.from({ length: 22 }, () => {
      const a = rnd() * Math.PI * 2
      const r = 2.2 + rnd() * 3.3
      return {
        x: Math.sin(a) * r,
        z: Math.cos(a) * r,
        hue: FLOWER_COLORS[Math.floor(rnd() * FLOWER_COLORS.length)] ?? '#ffffff',
      }
    })
  }, [])

  return (
    <group>

      <mesh castShadow receiveShadow material={m.grass} position={[0, -0.15, 0]}>
        <cylinderGeometry args={[5.7, 5.8, 0.3, 64]} />
      </mesh>

      <mesh castShadow receiveShadow material={m.soil} position={[0, -0.6, 0]}>
        <cylinderGeometry args={[5.8, 5.2, 0.6, 64]} />
      </mesh>

      <mesh castShadow receiveShadow material={m.rock} position={[0, -3.2, 0]} rotation={[Math.PI, 0.3, 0]}>
        <coneGeometry args={[5.2, 4.6, 8, 1]} />
      </mesh>
      <mesh castShadow material={m.rock} position={[1.6, -4.6, 0.8]} rotation={[Math.PI, 0.9, 0]}>
        <coneGeometry args={[1.3, 2.2, 6, 1]} />
      </mesh>

      <mesh receiveShadow material={m.sand} position={[0, 0.012, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.03, 48]} />
      </mesh>

      {Object.values(SLOTS).map((deg) => {
        const a = MathUtils.degToRad(deg)
        const r = 2.45
        return (
          <mesh
            key={deg}
            receiveShadow
            material={m.sand}
            position={[Math.sin(a) * r, 0.01, Math.cos(a) * r]}
            rotation={[0, a, 0]}
          >
            <boxGeometry args={[0.55, 0.025, 1.9]} />
          </mesh>
        )
      })}

      <Range m={m} angle={220} radius={4.95} />
      <Range m={m} angle={4} radius={5.1} scale={0.62} />
      <Hill m={m} angle={76} radius={5.0} size={0.95} height={0.5} />
      <Hill m={m} angle={130} radius={5.2} size={0.65} height={0.32} />
      <HobbitHole m={m} angle={148} radius={4.85} />
      <Garden m={m} angle={292} radius={5.0} />
      <Mushrooms m={m} angle={166} radius={5.2} />
      <Mushrooms m={m} angle={242} radius={5.25} />
      <Mushrooms m={m} angle={20} radius={5.2} />
      <Signpost m={m} />
      <GoldenRing m={m} />
      {[76, 148, 220, 292, 4].map((a) => (
        <LanternPost key={a} m={m} angle={a} radius={2.3} />
      ))}

      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0.42, t.z]} scale={t.scale}>
          <mesh castShadow material={m.trunk} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.1, 0.16, 0.9, 10]} />
          </mesh>
          <mesh castShadow material={t.pink ? m.leafPink : m.leaf} position={[0, 1.25, 0]}>
            <icosahedronGeometry args={[0.62, 2]} />
          </mesh>
          <mesh castShadow material={t.pink ? m.leafPink : m.leaf} position={[0.3, 1.75, 0.05]}>
            <icosahedronGeometry args={[0.4, 2]} />
          </mesh>
        </group>
      ))}

      {flowers.map((f, i) => (
        <group key={i} position={[f.x, 0.02, f.z]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 5]} />
            <meshStandardMaterial color="#4fa35a" />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshStandardMaterial color={f.hue} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

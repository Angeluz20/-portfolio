import { useMemo } from 'react'
import { MathUtils } from 'three'
import { RING_RADIUS, SLOTS } from './constants'
import { C, Gem, Glow, Solid } from './glass'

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

const pol = (deg: number, radius: number): [number, number] => {
  const a = MathUtils.degToRad(deg)
  return [Math.sin(a) * radius, Math.cos(a) * radius]
}

function Tree({ deg, radius, tint }: { deg: number; radius: number; tint: string }) {
  const [x, z] = pol(deg, radius)
  return (
    <group position={[x, 0.15, z]} scale={1.5}>
      <Solid color="#9b6b45" position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.5, 5]} />
      </Solid>
      <Gem color={tint} opacity={0.88} position={[0, 0.85, 0]}>
        <coneGeometry args={[0.46, 0.9, 6]} />
      </Gem>
      <Gem color={tint} opacity={0.88} position={[0, 1.3, 0]}>
        <coneGeometry args={[0.32, 0.75, 6]} />
      </Gem>
    </group>
  )
}

function Mountain({ deg, radius, size }: { deg: number; radius: number; size: number }) {
  const [x, z] = pol(deg, radius)
  return (
    <group position={[x, 0.1, z]} scale={size}>
      <Gem color={C.lilac} opacity={0.9} position={[0, 0.7, 0]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[0.95, 1.4, 5]} />
      </Gem>
      <Gem color={C.white} opacity={0.95} position={[0, 1.25, 0]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[0.33, 0.55, 5]} />
      </Gem>
      <Gem color={C.sky} opacity={0.9} position={[0.75, 0.4, 0.3]} rotation={[0, 1.1, 0]}>
        <coneGeometry args={[0.5, 0.8, 5]} />
      </Gem>
    </group>
  )
}

function Cottage({ deg, radius }: { deg: number; radius: number }) {
  const [x, z] = pol(deg, radius)
  return (
    <group position={[x, 0.15, z]} rotation={[0, MathUtils.degToRad(deg) + Math.PI, 0]} scale={1.6}>
      <Gem color={C.sand} opacity={0.92} position={[0, 0.3, 0]}>
        <boxGeometry args={[0.9, 0.6, 0.7]} />
      </Gem>
      <Gem color={C.coral} opacity={0.92} position={[0, 0.85, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.72, 0.55, 4]} />
      </Gem>
      <Solid color="#7a5238" position={[0, 0.2, 0.36]}>
        <boxGeometry args={[0.2, 0.4, 0.04]} />
      </Solid>
      <Glow color={C.amber} position={[0.28, 0.35, 0.36]}>
        <boxGeometry args={[0.14, 0.14, 0.03]} />
      </Glow>
    </group>
  )
}

function Mushroom({ deg, radius }: { deg: number; radius: number }) {
  const [x, z] = pol(deg, radius)
  return (
    <group position={[x, 0.15, z]} scale={1.6}>
      <Solid color={C.sand} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.2, 5]} />
      </Solid>
      <Gem color={C.rose} opacity={0.92} position={[0, 0.28, 0]}>
        <coneGeometry args={[0.2, 0.2, 6]} />
      </Gem>
    </group>
  )
}

function Lamp({ deg, radius }: { deg: number; radius: number }) {
  const [x, z] = pol(deg, radius)
  return (
    <group position={[x, 0.15, z]} scale={1.5}>
      <Solid color="#8a6a50" position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.6, 5]} />
      </Solid>
      <Glow color="#ffe08a" position={[0, 0.72, 0]}>
        <octahedronGeometry args={[0.11, 0]} />
      </Glow>
    </group>
  )
}

function Garden({ deg, radius }: { deg: number; radius: number }) {
  const [x, z] = pol(deg, radius)
  const crops = [C.amber, C.coral, C.mintDeep, C.amber, C.mintDeep, C.coral, C.mintDeep, C.amber, C.coral]
  return (
    <group position={[x, 0.15, z]} rotation={[0, MathUtils.degToRad(deg), 0]} scale={1.5}>
      <Solid color="#a8794f" position={[0, 0.04, 0]}>
        <boxGeometry args={[1.1, 0.08, 1.1]} />
      </Solid>
      {crops.map((color, n) => (
        <Gem key={n} color={color} opacity={0.9} edges={false} position={[((n % 3) - 1) * 0.32, 0.2, (Math.floor(n / 3) - 1) * 0.32]} rotation={[0, n, 0]}>
          <icosahedronGeometry args={[0.12, 0]} />
        </Gem>
      ))}
    </group>
  )
}

export function Island() {
  const flowers = useMemo(() => {
    const rnd = mulberry32(21)
    const colors = [C.rose, C.amber, C.white, C.lilac]
    return Array.from({ length: 16 }, (_, n) => {
      const a = rnd() * Math.PI * 2
      const r = 2.3 + rnd() * 3
      return { x: Math.sin(a) * r, z: Math.cos(a) * r, color: colors[n % colors.length] ?? C.white }
    })
  }, [])

  return (
    <group>
      <Gem color={C.mint} opacity={0.92} position={[0, -0.075, 0]}>
        <cylinderGeometry args={[5.7, 5.5, 0.3, 14]} />
      </Gem>
      <Gem color={C.mintDeep} opacity={0.9} position={[0, -0.32, 0]}>
        <cylinderGeometry args={[5.5, 5.2, 0.22, 14]} />
      </Gem>
      <Gem color={C.lilac} opacity={0.72} position={[0, -2.7, 0]} rotation={[Math.PI, 0.2, 0]}>
        <coneGeometry args={[5.2, 4.8, 7]} />
      </Gem>
      <Gem color={C.blue} opacity={0.7} position={[0.3, -5.1, 0.2]} rotation={[Math.PI, 0.7, 0]}>
        <coneGeometry args={[2.4, 3.2, 6]} />
      </Gem>
      <Glow color="#9fe9ff" position={[0, -2.4, 0]}>
        <icosahedronGeometry args={[0.9, 0]} />
      </Glow>
      {[
        [1.6, -5.6, 0.8],
        [-1.4, -6.2, -0.6],
        [0.6, -6.9, -1.2],
      ].map(([x, y, z], n) => (
        <Gem key={n} color={n === 1 ? C.sky : C.mint} opacity={0.75} position={[x ?? 0, y ?? 0, z ?? 0]} rotation={[0.3, n, 0.2]}>
          <octahedronGeometry args={[0.35 - n * 0.05, 0]} />
        </Gem>
      ))}

      <Gem color={C.sand} opacity={0.95} edges={false} position={[0, 0.02, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.04, 8]} />
      </Gem>
      <Gem color={C.amber} opacity={0.95} edges={false} position={[0, 0.045, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.04, 8]} />
      </Gem>
      {Object.values(SLOTS).map((deg) => {
        const [x, z] = pol(deg, RING_RADIUS * 0.62)
        return (
          <Gem key={deg} color={C.sand} opacity={0.95} edges={false} position={[x, 0.02, z]} rotation={[0, MathUtils.degToRad(deg), 0]}>
            <boxGeometry args={[0.55, 0.04, 2.0]} />
          </Gem>
        )
      })}

      <Mountain deg={175} radius={4.5} size={1.8} />
      <Cottage deg={265} radius={4.5} />
      <Garden deg={355} radius={4.6} />
      <Tree deg={62} radius={5.0} tint={C.mintDeep} />
      <Tree deg={108} radius={5.0} tint={C.violet} />
      <Gem color={C.mint} opacity={0.92} position={[pol(85, 4.2)[0], 0.1, pol(85, 4.2)[1]]} scale={[1, 0.6, 1]}>
        <icosahedronGeometry args={[1.0, 0]} />
      </Gem>
      {[150, 200, 240, 20, 285].map((deg) => (
        <Mushroom key={deg} deg={deg} radius={5.2} />
      ))}
      {[85, 175, 265, 355].map((deg) => (
        <Lamp key={deg} deg={deg} radius={2.5} />
      ))}

      <group position={[0, 0.15, 0]}>
        <Solid color="#8a6a50" position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 1, 5]} />
        </Solid>
        <Solid color={C.wood} position={[0.28, 0.85, 0]} rotation={[0, 0.5, 0]}>
          <boxGeometry args={[0.6, 0.15, 0.05]} />
        </Solid>
        <Solid color={C.wood} position={[-0.25, 0.65, 0]} rotation={[0, -0.7, 0]}>
          <boxGeometry args={[0.55, 0.15, 0.05]} />
        </Solid>
      </group>

      {flowers.map((f, i) => (
        <group key={i} position={[f.x, 0.15, f.z]}>
          <Solid color={C.green} position={[0, 0.07, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 4]} />
          </Solid>
          <Gem color={f.color} opacity={0.95} edges={false} position={[0, 0.17, 0]}>
            <octahedronGeometry args={[0.06, 0]} />
          </Gem>
        </group>
      ))}
    </group>
  )
}

import type { ReactNode } from 'react'
import { MathUtils } from 'three'
import { CONNECTORS, ISLAND_ANGLES, ISLAND_RADIUS, islandCenter } from './layout'

const GRASS = '#7ccf4f'
const GRASS_LIGHT = '#98dd63'
const DIRT = '#8b5e3c'
const DIRT_DARK = '#6a4630'
const ROCK = '#a99f94'
const PATH = '#efd6a0'
const WOOD = '#b9814f'
const WOOD_DARK = '#8d5f38'
const LEAF = '#4fae3f'
const LEAF_LIGHT = '#69c84c'
const WATER = '#4fc3ff'

type Vec3 = [number, number, number]

interface PartProps {
  color: string
  position?: Vec3
  rotation?: Vec3
  scale?: Vec3 | number
  opacity?: number
  roughness?: number
  children: ReactNode
}

function Part({ color, position, rotation, scale, opacity = 1, roughness = 0.85, children }: PartProps) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow receiveShadow>
      {children}
      <meshStandardMaterial color={color} roughness={roughness} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  )
}

function Tree({ x, z, size = 1 }: { x: number; z: number; size?: number }) {
  return (
    <group position={[x, 0.075, z]} scale={size}>
      <Part color={WOOD_DARK} position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 0.44, 8]} />
      </Part>
      <Part color={LEAF} position={[0, 0.66, 0]}>
        <sphereGeometry args={[0.36, 16, 12]} />
      </Part>
      <Part color={LEAF_LIGHT} position={[0.1, 0.98, 0.04]}>
        <sphereGeometry args={[0.26, 16, 12]} />
      </Part>
    </group>
  )
}

function Bush({ x, z }: { x: number; z: number }) {
  return (
    <Part color={LEAF_LIGHT} position={[x, 0.16, z]} scale={[1, 0.75, 1]}>
      <sphereGeometry args={[0.2, 12, 10]} />
    </Part>
  )
}

function Rock({ x, z, size = 1 }: { x: number; z: number; size?: number }) {
  return (
    <Part color={ROCK} position={[x, 0.14 * size, z]} scale={[size, size * 0.7, size]} roughness={0.95}>
      <icosahedronGeometry args={[0.2, 0]} />
    </Part>
  )
}

function Puff({ position, size }: { position: Vec3; size: number }) {
  return (
    <mesh position={position} scale={size}>
      <sphereGeometry args={[1, 16, 12]} />
      <meshStandardMaterial color="#ffffff" roughness={1} />
    </mesh>
  )
}

function MiniIsland({ deg }: { deg: number }) {
  const center = islandCenter(deg)
  const outward = Math.atan2(center.x, center.z)
  const at = (offset: number, radius: number): [number, number] => [
    Math.sin(outward + MathUtils.degToRad(offset)) * radius,
    Math.cos(outward + MathUtils.degToRad(offset)) * radius,
  ]
  const [t1x, t1z] = at(-38, 1.7)
  const [t2x, t2z] = at(22, 1.78)
  const [t3x, t3z] = at(60, 1.62)
  const [b1x, b1z] = at(-8, 1.82)
  const [b2x, b2z] = at(88, 1.5)
  const [r1x, r1z] = at(140, 1.7)
  const [r2x, r2z] = at(-70, 1.7)

  return (
    <group position={[center.x, 0, center.z]}>
      <Part color={GRASS} position={[0, -0.075, 0]}>
        <cylinderGeometry args={[ISLAND_RADIUS, ISLAND_RADIUS - 0.08, 0.3, 36]} />
      </Part>
      <Part color={GRASS_LIGHT} position={[0, 0.0, 0]} opacity={0.0}>
        <cylinderGeometry args={[ISLAND_RADIUS - 0.1, ISLAND_RADIUS - 0.1, 0.01, 8]} />
      </Part>
      <Part color={DIRT} position={[0, -1.0, 0]} roughness={0.95}>
        <cylinderGeometry args={[ISLAND_RADIUS - 0.08, 1.15, 1.6, 12]} />
      </Part>
      <Part color={DIRT_DARK} position={[0.1, -2.25, 0.05]} rotation={[Math.PI, 0, 0]} roughness={0.95}>
        <coneGeometry args={[1.15, 1.5, 9]} />
      </Part>
      <Part color={ROCK} position={[1.0, -1.7, 0.7]} roughness={0.95}>
        <icosahedronGeometry args={[0.32, 0]} />
      </Part>
      <Tree x={t1x} z={t1z} size={1.1} />
      <Tree x={t2x} z={t2z} size={0.9} />
      <Tree x={t3x} z={t3z} size={0.75} />
      <Bush x={b1x} z={b1z} />
      <Bush x={b2x} z={b2z} />
      <Rock x={r1x} z={r1z} size={1.1} />
      <Rock x={r2x} z={r2z} size={0.8} />
      <Puff position={[-1.1, -2.1, 0.5]} size={0.7} />
      <Puff position={[-0.4, -2.2, 0.9]} size={0.85} />
      <Puff position={[0.7, -2.15, 0.7]} size={0.75} />
      <Puff position={[1.3, -2.05, -0.2]} size={0.6} />
    </group>
  )
}

function Connector({ from, to, bridge }: { from: { x: number; z: number }; to: { x: number; z: number }; bridge: boolean }) {
  const dx = to.x - from.x
  const dz = to.z - from.z
  const distance = Math.hypot(dx, dz)
  const length = distance - ISLAND_RADIUS * 2 + 0.7
  const yaw = Math.atan2(dx, dz)
  const mx = (from.x + to.x) / 2
  const mz = (from.z + to.z) / 2
  const plankCount = Math.max(2, Math.floor(length / 0.22))

  return (
    <group position={[mx, 0, mz]} rotation={[0, yaw, 0]}>
      <Part color={bridge ? WOOD : PATH} position={[0, 0.02, 0]}>
        <boxGeometry args={[0.8, 0.1, length]} />
      </Part>
      {bridge && (
        <>
          {[-1, 1].map((side) => (
            <group key={side}>
              <Part color={WOOD_DARK} position={[side * 0.4, 0.3, 0]}>
                <boxGeometry args={[0.05, 0.05, length]} />
              </Part>
              {[-0.5, -0.17, 0.17, 0.5].map((k) => (
                <Part key={k} color={WOOD_DARK} position={[side * 0.4, 0.17, k * (length - 0.2)]}>
                  <boxGeometry args={[0.06, 0.34, 0.06]} />
                </Part>
              ))}
            </group>
          ))}
          {Array.from({ length: plankCount }, (_, n) => (
            <Part key={n} color={n % 2 ? '#c88f58' : WOOD} position={[0, 0.075, -length / 2 + (n + 0.5) * (length / plankCount)]}>
              <boxGeometry args={[0.8, 0.02, length / plankCount - 0.03]} />
            </Part>
          ))}
        </>
      )}
    </group>
  )
}

export function Archipelago() {
  return (
    <group>
      <Part color={WATER} position={[0, -0.7, 0]} opacity={0.88} roughness={0.2}>
        <cylinderGeometry args={[1.7, 1.45, 0.06, 32]} />
      </Part>
      <Part color={DIRT_DARK} position={[0, -1.4, 0]} rotation={[Math.PI, 0, 0]} roughness={0.95}>
        <coneGeometry args={[1.7, 1.4, 12]} />
      </Part>
      {ISLAND_ANGLES.map((deg) => (
        <MiniIsland key={deg} deg={deg} />
      ))}
      {CONNECTORS.map((c, n) => (
        <Connector key={n} from={c.from} to={c.to} bridge={n % 2 === 1} />
      ))}
    </group>
  )
}

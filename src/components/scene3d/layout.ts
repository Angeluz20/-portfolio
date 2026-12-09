import { MathUtils } from 'three'
import { RING_RADIUS, SLOTS } from './constants'

export const ISLAND_RADIUS = 2.1
export const PATH_HALF_WIDTH = 0.4

export type Point = { x: number; z: number }

export const ISLAND_ANGLES = Object.values(SLOTS).sort((a, b) => a - b)

export function islandCenter(deg: number): Point {
  const a = MathUtils.degToRad(deg)
  return { x: Math.sin(a) * RING_RADIUS, z: Math.cos(a) * RING_RADIUS }
}

export const CONNECTORS = ISLAND_ANGLES.map((deg, index) => ({
  from: islandCenter(deg),
  to: islandCenter(ISLAND_ANGLES[(index + 1) % ISLAND_ANGLES.length] ?? deg),
}))

function nearestOnSegment(point: Point, a: Point, b: Point, radius: number): Point {
  const abx = b.x - a.x
  const abz = b.z - a.z
  const t = MathUtils.clamp(((point.x - a.x) * abx + (point.z - a.z) * abz) / (abx * abx + abz * abz), 0, 1)
  const cx = a.x + abx * t
  const cz = a.z + abz * t
  const dx = point.x - cx
  const dz = point.z - cz
  const distance = Math.hypot(dx, dz)
  if (distance <= radius) return point
  return { x: cx + (dx / distance) * radius, z: cz + (dz / distance) * radius }
}

export function nearestWalkable(point: Point): Point {
  let best = point
  let bestDistance = Infinity
  const consider = (candidate: Point) => {
    const d = Math.hypot(candidate.x - point.x, candidate.z - point.z)
    if (d < bestDistance) {
      best = candidate
      bestDistance = d
    }
  }
  for (const deg of ISLAND_ANGLES) {
    const c = islandCenter(deg)
    consider(nearestOnSegment(point, c, c, ISLAND_RADIUS - 0.25))
  }
  for (const { from, to } of CONNECTORS) consider(nearestOnSegment(point, from, to, PATH_HALF_WIDTH))
  return best
}

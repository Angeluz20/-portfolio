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
    const onIsland = nearestOnSegment(point, c, c, ISLAND_RADIUS - 0.25)
    const dx = onIsland.x - c.x
    const dz = onIsland.z - c.z
    const d = Math.hypot(dx, dz)
    consider(d < 1.35 ? { x: c.x + (dx / (d || 1)) * 1.35, z: c.z + (dz / (d || 1)) * 1.35 } : onIsland)
  }
  for (const { from, to } of CONNECTORS) consider(nearestOnSegment(point, from, to, PATH_HALF_WIDTH))
  return best
}

const KEEP_OUT = 1.3
const ARC_RADIUS = 1.6
const EDGE_DISTANCE = ISLAND_RADIUS - 0.3
const ISLAND_COUNT = ISLAND_ANGLES.length

type Place = { kind: 'island' | 'link'; index: number }

const centers = ISLAND_ANGLES.map(islandCenter)

const mod = (n: number, m: number) => ((n % m) + m) % m

function distanceToSegment(point: Point, a: Point, b: Point) {
  const near = nearestOnSegment(point, a, b, 0)
  return Math.hypot(point.x - near.x, point.z - near.z)
}

function classify(point: Point): Place {
  let bestIsland = 0
  let bestDistance = Infinity
  centers.forEach((c, index) => {
    const d = Math.hypot(point.x - c.x, point.z - c.z)
    if (d < bestDistance) {
      bestDistance = d
      bestIsland = index
    }
  })
  if (bestDistance <= ISLAND_RADIUS - 0.15) return { kind: 'island', index: bestIsland }
  let bestLink = 0
  let linkDistance = Infinity
  CONNECTORS.forEach(({ from, to }, index) => {
    const d = distanceToSegment(point, from, to)
    if (d < linkDistance) {
      linkDistance = d
      bestLink = index
    }
  })
  return { kind: 'link', index: bestLink }
}

function bridgeEnd(island: number, toward: number): Point {
  const c = centers[island] ?? { x: 0, z: 0 }
  const n = centers[toward] ?? c
  const dx = n.x - c.x
  const dz = n.z - c.z
  const length = Math.hypot(dx, dz) || 1
  return { x: c.x + (dx / length) * EDGE_DISTANCE, z: c.z + (dz / length) * EDGE_DISTANCE }
}

function aroundHub(island: number, a: Point, b: Point): Point[] {
  const c = centers[island] ?? { x: 0, z: 0 }
  if (distanceToSegment(c, a, b) >= KEEP_OUT) return [b]
  const startAngle = Math.atan2(a.x - c.x, a.z - c.z)
  const endAngle = Math.atan2(b.x - c.x, b.z - c.z)
  let delta = endAngle - startAngle
  while (delta > Math.PI) delta -= Math.PI * 2
  while (delta < -Math.PI) delta += Math.PI * 2
  const steps = Math.max(1, Math.ceil(Math.abs(delta) / (Math.PI / 6)))
  const points: Point[] = []
  for (let s = 0; s < steps; s += 1) {
    const angle = startAngle + (delta * s) / steps
    points.push({ x: c.x + Math.sin(angle) * ARC_RADIUS, z: c.z + Math.cos(angle) * ARC_RADIUS })
  }
  points.push(b)
  return points
}

export function planPath(from: Point, to: Point): Point[] {
  const start = classify(from)
  const end = classify(to)
  const slot = (place: Place) => (place.kind === 'island' ? place.index * 2 : place.index * 2 + 1)
  const total = ISLAND_COUNT * 2
  const forward = mod(slot(end) - slot(start), total)
  const direction = forward <= total - forward ? 1 : -1
  const path: Point[] = []
  let position = from
  let place = start

  const push = (points: Point[]) => {
    for (const p of points) path.push(p)
    position = points[points.length - 1] ?? position
  }

  let guard = 0
  while ((place.kind !== end.kind || place.index !== end.index) && guard < total + 2) {
    guard += 1
    if (place.kind === 'island') {
      const neighbor = mod(place.index + direction, ISLAND_COUNT)
      push(aroundHub(place.index, position, bridgeEnd(place.index, neighbor)))
      place = { kind: 'link', index: direction > 0 ? place.index : mod(place.index - 1, ISLAND_COUNT) }
    } else {
      const arriving = direction > 0 ? mod(place.index + 1, ISLAND_COUNT) : place.index
      const from_ = direction > 0 ? place.index : mod(place.index + 1, ISLAND_COUNT)
      push([bridgeEnd(arriving, from_)])
      place = { kind: 'island', index: arriving }
    }
  }

  if (place.kind === 'island') push(aroundHub(place.index, position, to))
  else push([to])
  return path
}

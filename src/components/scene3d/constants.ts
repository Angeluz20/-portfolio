import { MathUtils } from 'three'

export const ISLAND_SCALE = 0.56

export const RING_RADIUS = 3.6
export const SLOTS = { projects: 40, github: 112, stack: 184, contact: 256, about: 328 } as const

export const FACING = MathUtils.degToRad(40)

export const TABLE_RADIUS = 1.2
export const TABLE_HEIGHT = 0.24
export const MINI_RADIUS = 0.74
export const MINI_SCALE = 0.42

const rad = MathUtils.degToRad

export function polar(angle: number, radius: number): [number, number] {
  return [Math.sin(rad(angle)) * radius, Math.cos(rad(angle)) * radius]
}

export function tableCenter(): [number, number] {
  return polar(SLOTS.projects, RING_RADIUS)
}

export function miniPosition(index: number): [number, number] {
  const [cx, cz] = tableCenter()
  const a = rad(SLOTS.projects + index * 72)
  return [cx + Math.sin(a) * MINI_RADIUS, cz + Math.cos(a) * MINI_RADIUS]
}

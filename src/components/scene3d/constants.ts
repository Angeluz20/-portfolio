import { MathUtils } from 'three'

export const ISLAND_SCALE = 0.56

export const RING_RADIUS = 3.6
export const SLOTS = { projects: 40, stack: 130, contact: 220, about: 310 } as const

export const FACING = MathUtils.degToRad(40)

const rad = MathUtils.degToRad

export function polar(angle: number, radius: number): [number, number] {
  return [Math.sin(rad(angle)) * radius, Math.cos(rad(angle)) * radius]
}

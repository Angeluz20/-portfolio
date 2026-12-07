import type { ReactNode } from 'react'
import { Edges } from '@react-three/drei'
import { MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial } from 'three'
import { LOW_POWER } from './perf'

export const C = {
  mint: '#2fcf9a',
  mintDeep: '#12b886',
  sky: '#4aa8ff',
  blue: '#3d6bff',
  lilac: '#8f6bff',
  violet: '#6a4cff',
  amber: '#ffb92e',
  coral: '#ff6f52',
  rose: '#ff4f94',
  white: '#ffffff',
  sand: '#ffe2a0',
  wood: '#c9935e',
  ink: '#3a4466',
  skin: '#f3c9a3',
  green: '#2fa060',
  hair: '#6a4430',
}

const glassCache = new Map<string, MeshPhysicalMaterial>()
const solidCache = new Map<string, MeshStandardMaterial>()
const glowCache = new Map<string, MeshBasicMaterial>()

export function glass(color: string, opacity = 0.8) {
  const key = `${color}|${opacity}`
  let material = glassCache.get(key)
  if (!material) {
    material = new MeshPhysicalMaterial({
      color,
      flatShading: true,
      transparent: opacity < 1,
      opacity,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.3,
    })
    glassCache.set(key, material)
  }
  return material
}

export function solid(color: string) {
  let material = solidCache.get(color)
  if (!material) {
    material = new MeshStandardMaterial({ color, flatShading: true, roughness: 0.7, metalness: 0 })
    solidCache.set(color, material)
  }
  return material
}

export function glow(color: string) {
  let material = glowCache.get(color)
  if (!material) {
    material = new MeshBasicMaterial({ color, toneMapped: false })
    glowCache.set(color, material)
  }
  return material
}

type Vec3 = [number, number, number]

interface GemProps {
  color: string
  opacity?: number
  edges?: boolean
  position?: Vec3
  rotation?: Vec3
  scale?: Vec3 | number
  children: ReactNode
}

export function Gem({ color, opacity = 0.8, edges = true, position, rotation, scale, children }: GemProps) {
  return (
    <mesh material={glass(color, opacity)} position={position} rotation={rotation} scale={scale} castShadow={opacity >= 0.85} receiveShadow>
      {children}
      {edges && !LOW_POWER && <Edges threshold={22} color="#ffffff" />}
    </mesh>
  )
}

interface SolidProps {
  color: string
  position?: Vec3
  rotation?: Vec3
  scale?: Vec3 | number
  children: ReactNode
}

export function Solid({ color, position, rotation, scale, children }: SolidProps) {
  return (
    <mesh material={solid(color)} position={position} rotation={rotation} scale={scale} castShadow receiveShadow>
      {children}
    </mesh>
  )
}

export function Glow({ color, position, rotation, scale, children }: SolidProps) {
  return (
    <mesh material={glow(color)} position={position} rotation={rotation} scale={scale}>
      {children}
    </mesh>
  )
}

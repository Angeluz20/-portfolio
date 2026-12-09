import type { ReactNode } from 'react'
import { RoundedBox } from '@react-three/drei'

export type Vec3 = [number, number, number]

interface PartProps {
  color: string
  position?: Vec3
  rotation?: Vec3
  scale?: Vec3 | number
  opacity?: number
  roughness?: number
  metalness?: number
  glow?: number
  children: ReactNode
}

export function Part({ color, position, rotation, scale, opacity = 1, roughness = 0.8, metalness = 0, glow = 0, children }: PartProps) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow={opacity >= 0.9} receiveShadow>
      {children}
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        transparent={opacity < 1}
        opacity={opacity}
        emissive={glow > 0 ? color : '#000000'}
        emissiveIntensity={glow}
      />
    </mesh>
  )
}

interface BoxProps extends Omit<PartProps, 'children'> {
  size: Vec3
  radius?: number
}

export function Box({ size, radius = 0.04, color, position, rotation, scale, opacity = 1, roughness = 0.7, metalness = 0, glow = 0 }: BoxProps) {
  return (
    <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation} scale={scale} castShadow={opacity >= 0.9} receiveShadow>
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        transparent={opacity < 1}
        opacity={opacity}
        emissive={glow > 0 ? color : '#000000'}
        emissiveIntensity={glow}
      />
    </RoundedBox>
  )
}

export function Light({ color, position, rotation, scale, children }: Omit<PartProps, 'opacity' | 'roughness' | 'metalness' | 'glow'>) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      {children}
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

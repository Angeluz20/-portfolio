import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import { useSatinMaterials } from './materials'

interface CloudSpec {
  angle: number
  radius: number
  y: number
  scale: number
}

const CLOUDS: CloudSpec[] = [
  { angle: 0.4, radius: 11, y: 3.2, scale: 1.2 },
  { angle: 1.9, radius: 13, y: -1.2, scale: 1.5 },
  { angle: 3.4, radius: 10.5, y: 4.4, scale: 1 },
  { angle: 4.6, radius: 12.5, y: 0.6, scale: 1.3 },
  { angle: 5.6, radius: 14, y: 5.2, scale: 1.1 },
]

export function Clouds() {
  const materials = useSatinMaterials()
  const orbit = useRef<Group>(null)

  useFrame((_, delta) => {
    if (orbit.current) orbit.current.rotation.y += delta * 0.02
  })

  return (
    <group ref={orbit}>
      {CLOUDS.map((cloud) => (
        <Float key={cloud.angle} speed={0.8} floatIntensity={1.2} rotationIntensity={0}>
          <group
            position={[Math.sin(cloud.angle) * cloud.radius, cloud.y, Math.cos(cloud.angle) * cloud.radius]}
            scale={cloud.scale}
          >
            <mesh material={materials.cloud} position={[0, 0, 0]}>
              <sphereGeometry args={[0.9, 20, 16]} />
            </mesh>
            <mesh material={materials.cloud} position={[1, -0.15, 0.1]}>
              <sphereGeometry args={[0.7, 20, 16]} />
            </mesh>
            <mesh material={materials.cloud} position={[-1, -0.2, -0.1]}>
              <sphereGeometry args={[0.65, 20, 16]} />
            </mesh>
            <mesh material={materials.cloud} position={[0.3, 0.45, 0]}>
              <sphereGeometry args={[0.6, 20, 16]} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  )
}

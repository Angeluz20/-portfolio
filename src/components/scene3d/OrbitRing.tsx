import { LOW_POWER } from './perf'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { milestones } from '../../data/portfolio'

const RADIUS = 7.4

export function OrbitRing() {
  const spin = useRef<Group>(null)

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.14
  })

  return (
    <group rotation={[0.28, 0, -0.12]} position={[0, 1.2, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS, 0.012, 8, 160]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={spin}>
        {milestones.map((m) => {
          const a = MathUtils.degToRad(m.angle)
          return (
            <mesh key={m.id} position={[Math.sin(a) * RADIUS, 0, Math.cos(a) * RADIUS]}>
              <sphereGeometry args={[0.17, 24, 16]} />
              <meshPhysicalMaterial
                color={m.color}
                emissive={m.color}
                emissiveIntensity={0.35}
                roughness={0.3}
                clearcoat={0.6}
              />
            </mesh>
          )
        })}
      </group>
      {!LOW_POWER && <Sparkles count={24} scale={[18, 8, 18]} size={2.6} speed={0.25} opacity={0.6} color="#ffffff" />}
    </group>
  )
}

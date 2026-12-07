import { MathUtils } from 'three'
import { useSatinMaterials } from './materials'

type Materials = ReturnType<typeof useSatinMaterials>

function polar(angle: number, radius: number): [number, number] {
  const a = MathUtils.degToRad(angle)
  return [Math.sin(a) * radius, Math.cos(a) * radius]
}

interface PeakSpec {
  dx: number
  dz: number
  radius: number
  height: number
  turn: number
  dark?: boolean
}

function Peak({ m, spec }: { m: Materials; spec: PeakSpec }) {
  const { dx, dz, radius, height, turn, dark } = spec
  return (
    <group position={[dx, 0, dz]} rotation={[0, turn, 0]}>
      <mesh castShadow receiveShadow material={dark ? m.mountainDark : m.mountain} position={[0, height / 2, 0]}>
        <coneGeometry args={[radius, height, 7, 1]} />
      </mesh>
      <mesh castShadow material={m.snow} position={[0, height * 0.8, 0]}>
        <coneGeometry args={[radius * 0.4, height * 0.4, 7, 1]} />
      </mesh>
    </group>
  )
}

export function Range({ m, angle, radius, scale = 1 }: { m: Materials; angle: number; radius: number; scale?: number }) {
  const [x, z] = polar(angle, radius)
  const peaks: PeakSpec[] = [
    { dx: 0, dz: 0, radius: 0.78, height: 1.7, turn: 0.2 },
    { dx: 0.85, dz: -0.15, radius: 0.55, height: 1.05, turn: 0.9, dark: true },
    { dx: -0.8, dz: 0.1, radius: 0.5, height: 0.9, turn: 0.5, dark: true },
    { dx: 0.3, dz: 0.55, radius: 0.34, height: 0.55, turn: 1.4 },
  ]
  return (
    <group position={[x, 0, z]} rotation={[0, MathUtils.degToRad(angle), 0]} scale={scale}>
      {peaks.map((spec) => (
        <Peak key={`${spec.dx}${spec.dz}`} m={m} spec={spec} />
      ))}
    </group>
  )
}

export function Hill({ m, angle, radius, size = 0.9, height = 0.45 }: { m: Materials; angle: number; radius: number; size?: number; height?: number }) {
  const [x, z] = polar(angle, radius)
  return (
    <mesh castShadow receiveShadow material={m.grassDark} position={[x, 0, z]} scale={[1, height / size, 1]}>
      <sphereGeometry args={[size, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
    </mesh>
  )
}

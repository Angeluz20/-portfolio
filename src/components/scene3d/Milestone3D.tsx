import { useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Float, Html, useCursor } from '@react-three/drei'
import { MathUtils, type Group, type Mesh, type MeshBasicMaterial, type Object3D } from 'three'
import type { Milestone, MilestoneId } from '../../data/portfolio'
import { MilestoneIcon } from '../ui/Icons'
import { useSatinMaterials } from './materials'
import { SHAPES } from './shapes'
import { FACING, MINI_SCALE, TABLE_HEIGHT } from './constants'

const BASE_SCALE = 1

interface Milestone3DProps {
  milestone: Milestone

  at: [number, number]
  selected: boolean
  onSelect: (id: MilestoneId) => void
  register: (id: MilestoneId, object: Object3D | null) => void
  onHover?: (id: MilestoneId | null) => void

  guide?: boolean
}

export function Milestone3D({ milestone, at, selected, onSelect, register, onHover, guide = false }: Milestone3DProps) {
  const [hovered, setHovered] = useState(false)
  const materials = useSatinMaterials()
  const scaleGroup = useRef<Group>(null)
  const halo = useRef<Mesh>(null)
  const Shape = SHAPES[milestone.id]

  useCursor(hovered)

  useFrame((state, delta) => {
    const target = BASE_SCALE * (hovered ? 1.18 : selected ? 1.1 : 1)
    if (scaleGroup.current) {
      const next = MathUtils.damp(scaleGroup.current.scale.x, target, 9, delta)
      scaleGroup.current.scale.setScalar(next)
    }
    if (halo.current) {
      const material = halo.current.material as MeshBasicMaterial
      const pulse = guide ? 0.3 + 0.3 * Math.sin(state.clock.elapsedTime * 3.2) : 0
      material.opacity = MathUtils.damp(material.opacity, hovered || selected ? 0.55 : pulse, 8, delta)
    }
  })

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    onHover?.(milestone.id)
  }
  const handleOut = () => {
    setHovered(false)
    onHover?.(null)
  }
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()

    if (event.delta > 4) return
    onSelect(milestone.id)
  }

  return (
    <group
      ref={(object) => register(milestone.id, object)}
      position={[at[0], TABLE_HEIGHT, at[1]]}
      rotation={[0, FACING, 0]}
      scale={MINI_SCALE}
    >
      <mesh castShadow receiveShadow material={materials.pedestal} position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.95, 1.05, 0.22, 48]} />
      </mesh>
      <mesh ref={halo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.08, 1.3, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>

      <group ref={scaleGroup} scale={BASE_SCALE} onPointerOver={handleOver} onPointerOut={handleOut} onClick={handleClick}>
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5} floatingRange={[0, 0.12]}>
          <Shape color={milestone.color} />
        </Float>

        <mesh position={[0, 1.1, 0]} visible={false}>
          <cylinderGeometry args={[1.0, 1.0, 2.2, 12]} />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, 2.9, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="label3d">
            <MilestoneIcon id={milestone.id} /> {milestone.title}
          </div>
        </Html>
      )}
    </group>
  )
}

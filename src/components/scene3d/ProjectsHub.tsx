import { useState } from 'react'
import { Html, useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { milestones, type MilestoneId } from '../../data/portfolio'
import { FACING, MINI_SCALE, TABLE_HEIGHT, TABLE_RADIUS, miniPosition, tableCenter } from './constants'
import { Milestone3D } from './Milestone3D'
import { useSatinMaterials } from './materials'
import type { Object3D } from 'three'

interface ProjectsHubProps {
  selectedId: MilestoneId | null
  onSelect: (id: MilestoneId) => void
  onHover: (id: MilestoneId | null) => void
  register: (id: MilestoneId, object: Object3D | null) => void
  guideId: MilestoneId | null
}

export function ProjectsHub({ selectedId, onSelect, onHover, register, guideId }: ProjectsHubProps) {
  const materials = useSatinMaterials()
  const [hovered, setHovered] = useState(false)
  const [cx, cz] = tableCenter()
  useCursor(hovered)

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (event.delta > 4) return
    const first = milestones[0]
    if (first) onSelect(first.id)
  }

  return (
    <group>
      <group position={[cx, 0, cz]} rotation={[0, FACING, 0]}>
        <mesh
          castShadow
          receiveShadow
          material={materials.pedestal}
          position={[0, TABLE_HEIGHT / 2, 0]}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
          onClick={handleClick}
        >
          <cylinderGeometry args={[TABLE_RADIUS, TABLE_RADIUS + 0.1, TABLE_HEIGHT, 48]} />
        </mesh>
        <mesh position={[0, TABLE_HEIGHT + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[TABLE_RADIUS - 0.1, TABLE_RADIUS - 0.04, 48]} />
          <meshBasicMaterial color="#ffb62e" toneMapped={false} />
        </mesh>
        {hovered && (
          <Html position={[0, 1.6, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <div className="label3d">
              <strong>Projetos</strong>
              <span className="label3d__sub">Trabalhos que entreguei · clique para começar</span>
            </div>
          </Html>
        )}
      </group>
      {milestones.map((milestone, index) => (
        <Milestone3D
          key={milestone.id}
          milestone={milestone}
          at={miniPosition(index)}
          selected={selectedId === milestone.id}
          onSelect={onSelect}
          register={register}
          onHover={onHover}
          guide={guideId === milestone.id}
        />
      ))}
    </group>
  )
}

export const PROJECT_MINI_SCALE = MINI_SCALE

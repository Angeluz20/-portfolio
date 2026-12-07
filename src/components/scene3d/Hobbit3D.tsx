import { useCallback, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { MathUtils, Vector3, type Camera, type Group, type Object3D } from 'three'
import { milestones, type Milestone, type MilestoneId } from '../../data/portfolio'
import { HobbitBubble } from '../ui/HobbitBubble'
import { MINI_SCALE, TABLE_HEIGHT, TABLE_RADIUS, miniPosition, tableCenter } from './constants'

interface HobbitProps {
  focusId: MilestoneId | null

  selected: Milestone | null
  onClose: () => void
}

const STAND_MARGIN = 0.55

const STAND_SIDE = 0.62
const LINGER_SECONDS = 1.4

const ITEM_TOP = 2.7
const ITEM_HALF_WIDTH = 2.3

const easeOutBack = (x: number) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

function standPoint(id: MilestoneId): { x: number; z: number; faceX: number; faceZ: number } {
  const index = Math.max(0, milestones.findIndex((item) => item.id === id))
  const [mx, mz] = miniPosition(index)
  const [cx, cz] = tableCenter()

  const angle = Math.atan2(mx - cx, mz - cz) + STAND_SIDE
  const reach = TABLE_RADIUS + STAND_MARGIN
  return { x: cx + Math.sin(angle) * reach, z: cz + Math.cos(angle) * reach, faceX: mx, faceZ: mz }
}

export function Hobbit3D({ focusId, selected, onClose }: HobbitProps) {
  const root = useRef<Group>(null)
  const body = useRef<Group>(null)
  const wave = useRef<Group>(null)
  const legL = useRef<Group>(null)
  const legR = useRef<Group>(null)

  const presence = useRef(0)
  const idle = useRef(0)
  const lastId = useRef<MilestoneId | null>(null)
  const arrivedRef = useRef(false)
  const [arrived, setArrived] = useState(false)

  useFrame((state, delta) => {
    const group = root.current
    if (!group) return
    const t = state.clock.elapsedTime

    if (focusId) {
      idle.current = 0
      if (lastId.current !== focusId) {
        const first = presence.current < 0.02
        lastId.current = focusId
        if (first) {
          const p = standPoint(focusId)
          group.position.set(p.x, 0, p.z)
        }
      }
    } else {
      idle.current += delta
    }

    const active = focusId !== null || idle.current < LINGER_SECONDS
    presence.current = MathUtils.damp(presence.current, active ? 1 : 0, 6, delta)
    const p = presence.current
    group.visible = p > 0.01
    group.scale.setScalar(Math.max(0.0001, easeOutBack(Math.min(1, p)) * 0.95))

    const id = focusId ?? lastId.current
    if (!id || !group.visible) return
    const target = standPoint(id)

    const dx = target.x - group.position.x
    const dz = target.z - group.position.z
    const distance = Math.hypot(dx, dz)
    const walking = distance > 0.06
    const isArrived = !walking && p > 0.9
    if (isArrived !== arrivedRef.current) {
      arrivedRef.current = isArrived
      setArrived(isArrived)
    }

    group.position.x = MathUtils.damp(group.position.x, target.x, 2.6, delta)
    group.position.z = MathUtils.damp(group.position.z, target.z, 2.6, delta)

    const lookX = walking ? dx : target.faceX - group.position.x
    const lookZ = walking ? dz : target.faceZ - group.position.z
    const yaw = Math.atan2(lookX, lookZ)
    const turn = Math.atan2(Math.sin(yaw - group.rotation.y), Math.cos(yaw - group.rotation.y))
    group.rotation.y += turn * (1 - Math.exp(-7 * delta))

    if (body.current) {
      body.current.position.y = walking ? Math.abs(Math.sin(t * 11)) * 0.06 : Math.sin(t * 2) * 0.008
    }
    if (legL.current && legR.current) {
      const swing = walking ? Math.sin(t * 11) * 0.7 : 0
      legL.current.rotation.x = swing
      legR.current.rotation.x = -swing
    }
    if (wave.current) {
      wave.current.rotation.z = walking ? 0.3 - Math.sin(t * 11) * 0.3 : 2.5 + Math.sin(t * 8) * 0.35
    }
  })

  const focused = focusId ? milestones.find((m) => m.id === focusId) : undefined
  const bubbleMilestone = selected ?? focused ?? null
  const explaining = selected !== null

  const [hintIntroduced, setHintIntroduced] = useState(false)
  const [introduced, setIntroduced] = useState(false)
  const onHintSeen = useCallback(() => setHintIntroduced(true), [])
  const onIntroSeen = useCallback(() => setIntroduced(true), [])
  const bubbleWidth = explaining ? 340 : 230

  const place = (object: Object3D, camera: Camera, size: { width: number; height: number }): [number, number] => {
    const gap = 26
    const bubbleH = explaining ? Math.min(300, size.height * 0.56) : 110
    const leftLimit = 12
    const toScreen = (v: Vector3): [number, number] => {
      const p = v.project(camera)
      return [(p.x * 0.5 + 0.5) * size.width, (-p.y * 0.5 + 0.5) * size.height]
    }
    const head = toScreen(object.getWorldPosition(new Vector3()))
    const parent = object.parent
    if (!bubbleMilestone || !parent) return [head[0] - bubbleWidth / 2, head[1]]

    const index = Math.max(0, milestones.findIndex((m) => m.id === bubbleMilestone.id))
    const [cx, cz] = miniPosition(index)
    const center = toScreen(parent.localToWorld(new Vector3(cx, TABLE_HEIGHT + (ITEM_TOP * MINI_SCALE) / 2, cz)))
    const top = toScreen(parent.localToWorld(new Vector3(cx, TABLE_HEIGHT + ITEM_TOP * MINI_SCALE, cz)))

    const rim = toScreen(
      parent
        .localToWorld(new Vector3(cx, TABLE_HEIGHT + (ITEM_TOP * MINI_SCALE) / 2, cz))
        .add(new Vector3(1, 0, 0).applyQuaternion(camera.quaternion).multiplyScalar(ITEM_HALF_WIDTH * MINI_SCALE * parent.getWorldScale(new Vector3()).x)),
    )
    const halfW = Math.abs(rim[0] - center[0]) + 24 + (explaining ? size.height * 0.17 : 0)

    const clampY = (centerY: number) =>
      MathUtils.clamp(centerY, bubbleH / 2 + 80, size.height - bubbleH / 2 - 240) + gap

    if (explaining && size.width > 900) {
      return [Math.min(size.width - bubbleWidth - 24, size.width * 0.56), clampY(center[1])]
    }
    if (explaining) {
      const rightX = center[0] + halfW
      if (rightX + bubbleWidth + 12 <= size.width) return [rightX, clampY(center[1])]
      const leftX = center[0] - halfW - bubbleWidth
      if (leftX >= leftLimit) return [leftX, clampY(center[1])]
    }
    const x = MathUtils.clamp(head[0] - bubbleWidth / 2, leftLimit, size.width - bubbleWidth - 12)
    return [x, Math.max(top[1] - 12, bubbleH + 70)]
  }

  return (
    <group ref={root} visible={false} scale={0.0001}>
      {arrived && bubbleMilestone && (
        <Html
          position={[0, 1.0, 0]}
          zIndexRange={[30, 20]}
          calculatePosition={place}
          style={{ pointerEvents: explaining ? 'auto' : 'none' }}
        >
          <HobbitBubble key={bubbleMilestone.id + String(explaining)} intro={explaining ? !introduced : !hintIntroduced} onIntroSeen={explaining ? onIntroSeen : onHintSeen} milestone={bubbleMilestone} mode={explaining ? 'explain' : 'hint'} onClose={onClose} />
        </Html>
      )}
      <group ref={body}>

        {[-0.09, 0.09].map((x, i) => (
          <group key={x} ref={i === 0 ? legL : legR} position={[x, 0.26, 0]}>
            <mesh castShadow position={[0, -0.13, 0.05]} scale={[1, 0.55, 1.6]}>
              <sphereGeometry args={[0.085, 12, 10]} />
              <meshStandardMaterial color="#8a5a3b" roughness={1} />
            </mesh>
            <mesh castShadow position={[0, -0.04, 0]}>
              <cylinderGeometry args={[0.05, 0.055, 0.2, 8]} />
              <meshStandardMaterial color="#7b6a52" roughness={0.9} />
            </mesh>
          </group>
        ))}

        <mesh castShadow position={[0, 0.5, 0]}>
          <capsuleGeometry args={[0.17, 0.2, 6, 16]} />
          <meshStandardMaterial color="#5f9e6e" roughness={0.7} />
        </mesh>
        {[0.42, 0.5, 0.58].map((y) => (
          <mesh key={y} position={[0, y, 0.165]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color="#e0b04a" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}

        <group position={[-0.2, 0.62, 0]} rotation={[0, 0, -0.25]}>
          <mesh castShadow position={[0, -0.1, 0]}>
            <capsuleGeometry args={[0.04, 0.14, 4, 8]} />
            <meshStandardMaterial color="#f1e6d0" roughness={0.8} />
          </mesh>
        </group>

        <group ref={wave} position={[0.2, 0.62, 0]}>
          <mesh castShadow position={[0, -0.1, 0]}>
            <capsuleGeometry args={[0.04, 0.14, 4, 8]} />
            <meshStandardMaterial color="#f1e6d0" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.21, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#f1c9a0" roughness={0.7} />
          </mesh>
        </group>

        <group position={[0, 0.82, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 20, 16]} />
            <meshStandardMaterial color="#f1c9a0" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.03, -0.02]} rotation={[-0.25, 0, 0]}>
            <sphereGeometry args={[0.162, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#6a4430" roughness={0.95} />
          </mesh>
          {[-0.1, 0, 0.1].map((x) => (
            <mesh key={x} position={[x, 0.13, 0.02]}>
              <sphereGeometry args={[0.05, 10, 8]} />
              <meshStandardMaterial color="#6a4430" roughness={0.95} />
            </mesh>
          ))}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.15, 0, 0]} rotation={[0, 0, side * -1.2]}>
              <coneGeometry args={[0.04, 0.12, 8]} />
              <meshStandardMaterial color="#f1c9a0" roughness={0.65} />
            </mesh>
          ))}
          {[-0.055, 0.055].map((x) => (
            <mesh key={x} position={[x, 0.01, 0.135]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshStandardMaterial color="#2a2018" />
            </mesh>
          ))}
          <mesh position={[0, -0.015, 0.15]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#e9b48a" />
          </mesh>
        </group>
      </group>
    </group>
  )
}

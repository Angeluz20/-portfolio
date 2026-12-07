import { useEffect, useRef, type ElementRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils, PerspectiveCamera, Vector3, type Object3D } from 'three'
import type { MilestoneId } from '../../data/portfolio'
import { ISLAND_SCALE, SLOTS } from './constants'

export const OVERVIEW_POSITION = new Vector3(8.6, 5.3, 10.2)
const OVERVIEW_TARGET = new Vector3(0, 0.2, 0)

type Controls = ElementRef<typeof OrbitControls>

interface CameraRigProps {
  phase: 'intro' | 'docking' | 'island'
  selectedId: MilestoneId | null
  resetNonce: number
  itemRefs: RefObject<Partial<Record<MilestoneId, Object3D>>>
}

export function CameraRig({ phase, selectedId, resetNonce, itemRefs }: CameraRigProps) {
  const controls = useRef<Controls>(null)
  const size = useThree((state) => state.size)
  const goalPosition = useRef(OVERVIEW_POSITION.clone())
  const goalTarget = useRef(OVERVIEW_TARGET.clone())
  const animating = useRef(false)
  const viewShift = useRef(0)

  useEffect(() => {
    const object = selectedId ? itemRefs.current[selectedId] : undefined
    const portrait = size.width / size.height < 0.85
    const isCompact = size.width <= 900

    if (object) {
      const anchor = object.getWorldPosition(new Vector3())

      const a = (SLOTS.projects * Math.PI) / 180
      const outward = new Vector3(Math.sin(a), 0, Math.cos(a))
      const lift = isCompact ? -0.3 * ISLAND_SCALE : 0

      goalTarget.current.copy(anchor).add(new Vector3(0, 0.55 * ISLAND_SCALE + lift, 0))
      goalPosition.current
        .copy(anchor)
        .addScaledVector(outward, (portrait ? 8 : 5.8) * ISLAND_SCALE)
        .add(new Vector3(0, 3.6 * ISLAND_SCALE + lift, 0))
    } else {
      goalTarget.current.copy(OVERVIEW_TARGET)
      goalPosition.current.copy(OVERVIEW_POSITION).multiplyScalar(portrait ? 1.75 : 1)
    }
    animating.current = true

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, resetNonce])

  useFrame((state, delta) => {
    const goalShift = selectedId !== null && size.width > 900 ? size.width * 0.16 : 0
    if (Math.abs(viewShift.current - goalShift) > 0.1) {
      viewShift.current = MathUtils.damp(viewShift.current, goalShift, 4, delta)
      const camera = state.camera
      if (camera instanceof PerspectiveCamera) {
        camera.setViewOffset(size.width, size.height, viewShift.current, 0, size.width, size.height)
      }
    }

    const orbit = controls.current
    if (!animating.current || !orbit) return

    const lambda = 3.4
    const position = state.camera.position
    position.x = MathUtils.damp(position.x, goalPosition.current.x, lambda, delta)
    position.y = MathUtils.damp(position.y, goalPosition.current.y, lambda, delta)
    position.z = MathUtils.damp(position.z, goalPosition.current.z, lambda, delta)
    orbit.target.x = MathUtils.damp(orbit.target.x, goalTarget.current.x, lambda, delta)
    orbit.target.y = MathUtils.damp(orbit.target.y, goalTarget.current.y, lambda, delta)
    orbit.target.z = MathUtils.damp(orbit.target.z, goalTarget.current.z, lambda, delta)
    orbit.update()

    if (
      position.distanceTo(goalPosition.current) < 0.03 &&
      orbit.target.distanceTo(goalTarget.current) < 0.03
    ) {
      animating.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={2.5}
      maxDistance={20}
      maxPolarAngle={Math.PI / 2 + 0.12}
      autoRotate={selectedId === null && phase === 'island'}
      autoRotateSpeed={0.45}
      onStart={() => {
        animating.current = false
      }}
    />
  )
}

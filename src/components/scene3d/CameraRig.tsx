import { useEffect, useRef, type ElementRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils, Vector3 } from 'three'

export const OVERVIEW_POSITION = new Vector3(8.6, 5.3, 10.2)
const OVERVIEW_TARGET = new Vector3(0, 0.2, 0)
const PORTRAIT_POSITION = new Vector3(6.2, 17.5, 8.4)

type Controls = ElementRef<typeof OrbitControls>

interface CameraRigProps {
  phase: 'intro' | 'docking' | 'island'
  resetNonce: number
}

export function CameraRig({ phase, resetNonce }: CameraRigProps) {
  const controls = useRef<Controls>(null)
  const size = useThree((state) => state.size)
  const goalPosition = useRef(OVERVIEW_POSITION.clone())
  const goalTarget = useRef(OVERVIEW_TARGET.clone())
  const animating = useRef(false)
  useEffect(() => {
    const portrait = size.width / size.height < 0.85
    goalTarget.current.copy(OVERVIEW_TARGET)
    goalPosition.current.copy(portrait ? PORTRAIT_POSITION : OVERVIEW_POSITION).multiplyScalar(portrait ? 1 : 0.68)
    animating.current = true

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetNonce])

  useFrame((state, delta) => {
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
      autoRotate={phase === 'island'}
      autoRotateSpeed={0.45}
      onStart={() => {
        animating.current = false
      }}
    />
  )
}

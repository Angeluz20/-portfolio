import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import { C, Solid } from './glass'
import { nearestWalkable, planPath, type Point } from './layout'

const SPEED = 1.9
const STOP_DISTANCE = 0.55

export function Zulegna3D({ showcase = false }: { showcase?: boolean }) {
  const root = useRef<Group>(null)
  const legL = useRef<Group>(null)
  const legR = useRef<Group>(null)
  const armL = useRef<Group>(null)
  const armR = useRef<Group>(null)
  const body = useRef<Group>(null)
  const path = useRef<Point[]>([])
  const lastAim = useRef<Point>({ x: 3.4, z: 0.6 })
  const swing = useRef(0)

  useFrame((state, delta) => {
    const group = root.current
    if (!group) return
    const t = state.clock.elapsedTime
    if (showcase) {
      group.position.set(0, 0, 0)
      group.rotation.y = Math.sin(t * 0.6) * 0.5
      if (body.current) body.current.position.y = Math.abs(Math.sin(t * 2)) * 0.02
      if (armR.current) armR.current.rotation.z = -2.4 + Math.sin(t * 7) * 0.35
      if (armL.current) armL.current.rotation.x = Math.sin(t * 2) * 0.1
      return
    }
    const waypoint = path.current[0]
    const isLast = path.current.length === 1
    const dx = (waypoint?.x ?? group.position.x) - group.position.x
    const dz = (waypoint?.z ?? group.position.z) - group.position.z
    const distance = Math.hypot(dx, dz)
    if (waypoint && !isLast && distance < 0.15) path.current.shift()
    const walking = waypoint !== undefined && distance > (isLast ? STOP_DISTANCE : 0.15)
    if (waypoint && isLast && !walking) path.current = []

    if (walking) {
      const step = Math.min(Math.max(distance - (isLast ? STOP_DISTANCE * 0.5 : 0), 0.001), SPEED * delta)
      group.position.x += (dx / distance) * step
      group.position.z += (dz / distance) * step
      const yaw = Math.atan2(dx, dz)
      const turn = Math.atan2(Math.sin(yaw - group.rotation.y), Math.cos(yaw - group.rotation.y))
      group.rotation.y += turn * (1 - Math.exp(-12 * delta))
    }

    swing.current = MathUtils.damp(swing.current, walking ? 1 : 0, 10, delta)
    const angle = Math.sin(t * 12) * 0.75 * swing.current
    if (legL.current && legR.current) {
      legL.current.rotation.x = angle
      legR.current.rotation.x = -angle
    }
    if (armL.current && armR.current) {
      armL.current.rotation.x = -angle * 0.8
      armR.current.rotation.x = angle * 0.8
    }
    if (body.current) body.current.position.y = Math.abs(Math.sin(t * 12)) * 0.03 * swing.current
  })

  const aim = (event: ThreeEvent<PointerEvent | MouseEvent>) => {
    const local = event.object.worldToLocal(event.point.clone())
    const spot = nearestWalkable({ x: local.x, z: local.z })
    if (Math.hypot(spot.x - lastAim.current.x, spot.z - lastAim.current.z) < 0.25) return
    lastAim.current = spot
    const group = root.current
    if (!group) return
    path.current = planPath({ x: group.position.x, z: group.position.z }, spot)
  }

  return (
    <>
      {!showcase && (
      <mesh
        position={[0, 0.02, 0]}
        visible={false}
        onPointerMove={(event) => {
          if (event.nativeEvent.pointerType === 'mouse') aim(event)
        }}
        onClick={(event) => {
          if (event.delta > 4) return
          aim(event)
        }}
      >
        <cylinderGeometry args={[5.6, 5.6, 0.04, 32]} />
      </mesh>
      )}

      <group ref={root} position={showcase ? [0, 0, 0] : [3.4, 0, 0.6]}>
        <group ref={body}>
          <group position={[-0.07, 0.26, 0]} ref={legL}>
            <Solid color="#7b5a3a" position={[0, -0.12, 0]}>
              <cylinderGeometry args={[0.045, 0.055, 0.24, 5]} />
            </Solid>
            <Solid color="#6b4a2e" position={[0, -0.24, 0.03]}>
              <boxGeometry args={[0.1, 0.05, 0.16]} />
            </Solid>
          </group>
          <group position={[0.07, 0.26, 0]} ref={legR}>
            <Solid color="#7b5a3a" position={[0, -0.12, 0]}>
              <cylinderGeometry args={[0.045, 0.055, 0.24, 5]} />
            </Solid>
            <Solid color="#6b4a2e" position={[0, -0.24, 0.03]}>
              <boxGeometry args={[0.1, 0.05, 0.16]} />
            </Solid>
          </group>
          <Solid color={C.green} position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.12, 0.17, 0.32, 6]} />
          </Solid>
          <Solid color="#f1e6d0" position={[0, 0.42, 0.1]}>
            <boxGeometry args={[0.07, 0.3, 0.03]} />
          </Solid>
          <group position={[-0.2, 0.52, 0]} ref={armL}>
            <Solid color="#f1e6d0" position={[0, -0.1, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.22, 5]} />
            </Solid>
          </group>
          <group position={[0.2, 0.52, 0]} ref={armR}>
            <Solid color="#f1e6d0" position={[0, -0.1, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.22, 5]} />
            </Solid>
          </group>
          <Solid color={C.skin} position={[0, 0.74, 0]}>
            <icosahedronGeometry args={[0.15, 0]} />
          </Solid>
          <Solid color={C.hair} position={[0, 0.83, -0.02]} scale={[1, 0.65, 1]}>
            <icosahedronGeometry args={[0.16, 0]} />
          </Solid>
          <Solid color={C.skin} position={[-0.16, 0.75, 0]} rotation={[0, 0, 1.3]}>
            <coneGeometry args={[0.04, 0.12, 4]} />
          </Solid>
          <Solid color={C.skin} position={[0.16, 0.75, 0]} rotation={[0, 0, -1.3]}>
            <coneGeometry args={[0.04, 0.12, 4]} />
          </Solid>
          <Solid color="#2a2018" position={[-0.055, 0.76, 0.135]}>
            <sphereGeometry args={[0.018, 6, 6]} />
          </Solid>
          <Solid color="#2a2018" position={[0.055, 0.76, 0.135]}>
            <sphereGeometry args={[0.018, 6, 6]} />
          </Solid>
        </group>
      </group>
    </>
  )
}

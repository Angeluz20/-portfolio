import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { Box, Light, Part } from './toy'

const WOOD = '#c58a55'
const WOOD_DARK = '#8d5f38'
const CREAM = '#f3e3c3'
const INK = '#2b3350'

export function AboutRoom({ hovered = false }: { hovered?: boolean }) {
  const armL = useRef<Group>(null)
  const armR = useRef<Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const speed = hovered ? 22 : 12
    if (armL.current) armL.current.rotation.x = -1.2 - Math.max(0, Math.sin(t * speed)) * 0.18
    if (armR.current) armR.current.rotation.x = -1.2 - Math.max(0, Math.sin(t * speed + 1.7)) * 0.18
  })

  return (
    <group position={[0, -0.02, 0]}>
      <Box size={[2.1, 0.1, 1.8]} color={WOOD} position={[0, 0.05, 0]} radius={0.03} />
      <Part color="#e9c98f" position={[0.1, 0.11, 0.15]} scale={[1, 0.15, 0.8]}>
        <cylinderGeometry args={[0.55, 0.55, 0.1, 24]} />
      </Part>
      <Box size={[2.1, 1.35, 0.08]} color={CREAM} position={[0, 0.78, -0.86]} radius={0.03} />
      <Box size={[0.08, 1.35, 1.8]} color="#ead7b0" position={[-1.01, 0.78, 0]} radius={0.03} />
      <Box size={[2.2, 0.06, 0.1]} color={WOOD_DARK} position={[0, 1.48, -0.86]} radius={0.02} />
      {[-0.8, -0.4, 0, 0.4, 0.8].map((x, n) => (
        <Light key={x} color={n % 2 ? '#ffd27a' : '#fff0b8'} position={[x, 1.36 - Math.abs(x) * 0.06, -0.8]}>
          <sphereGeometry args={[0.035, 8, 8]} />
        </Light>
      ))}

      <Box size={[1.25, 0.06, 0.52]} color={WOOD} position={[0.15, 0.55, -0.55]} />
      {[-0.55, 0.85].flatMap((x) => [-0.78, -0.34].map((z) => (
        <Box key={`${x}${z}`} size={[0.06, 0.5, 0.06]} color={WOOD_DARK} position={[x, 0.3, z]} radius={0.02} />
      )))}
      <Box size={[0.52, 0.34, 0.03]} color={INK} position={[0.15, 0.82, -0.72]} rotation={[-0.08, 0, 0]} radius={0.02} />
      <Light color="#46c7ff" position={[0.15, 0.82, -0.7]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.46, 0.28, 0.01]} />
      </Light>
      <Light color="#ff8fb8" position={[0.03, 0.9, -0.69]}>
        <boxGeometry args={[0.16, 0.025, 0.01]} />
      </Light>
      <Light color="#ffd27a" position={[0.15, 0.82, -0.69]}>
        <boxGeometry args={[0.24, 0.025, 0.01]} />
      </Light>
      <Light color="#b8ffc8" position={[0.1, 0.74, -0.69]}>
        <boxGeometry args={[0.2, 0.025, 0.01]} />
      </Light>
      <Box size={[0.3, 0.02, 0.2]} color="#d9dde8" position={[0.15, 0.6, -0.4]} radius={0.01} />

      <group position={[-0.3, 0.58, -0.7]} rotation={[0, 0.4, 0]}>
        <Part color="#3e4a6e" position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 0.03, 12]} />
        </Part>
        <Part color="#3e4a6e" position={[0, 0.2, 0]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.36, 6]} />
        </Part>
        <Part color="#ffb92e" position={[0.06, 0.38, 0]} rotation={[0, 0, -0.9]} glow={0.5}>
          <coneGeometry args={[0.09, 0.14, 12]} />
        </Part>
      </group>

      <Part color="#ff6f8f" position={[0.15, 0.36, 0.2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.1, 16]} />
      </Part>
      <Part color="#3e4a6e" position={[0.15, 0.2, 0.2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.3, 8]} />
      </Part>
      <Box size={[0.4, 0.4, 0.07]} color="#ff6f8f" position={[0.15, 0.62, 0.42]} rotation={[0.1, 0, 0]} radius={0.05} />

      <Part color="#4aa86a" position={[0.15, 0.62, 0.17]}>
        <cylinderGeometry args={[0.12, 0.16, 0.34, 10]} />
      </Part>
      <Part color="#f3c9a3" position={[0.15, 0.94, 0.17]}>
        <sphereGeometry args={[0.15, 16, 12]} />
      </Part>
      <Part color="#5a3a26" position={[0.15, 1.02, 0.14]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.155, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
      </Part>
      <group ref={armL} position={[-0.0, 0.76, 0.17]}>
        <Part color="#f3c9a3" position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.4, 6]} />
        </Part>
      </group>
      <group ref={armR} position={[0.3, 0.76, 0.17]}>
        <Part color="#f3c9a3" position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.4, 6]} />
        </Part>
      </group>

      <group position={[-0.93, 0.1, -0.1]}>
        <Box size={[0.2, 1.1, 0.6]} color={WOOD_DARK} position={[0, 0.55, 0]} radius={0.02} />
        {[0.28, 0.58, 0.88].map((y, row) => (
          <group key={y}>
            <Box size={[0.22, 0.03, 0.56]} color={WOOD} position={[0.02, y, 0]} radius={0.01} />
            {[0, 1, 2, 3].map((k) => (
              <Box
                key={k}
                size={[0.12, 0.2 + (k % 2) * 0.04, 0.07]}
                color={['#ff6f52', '#4aa8ff', '#ffb92e', '#8f6bff', '#2fcf9a'][(k + row) % 5] ?? '#ffffff'}
                position={[0.05, y + 0.12, -0.2 + k * 0.13]}
                radius={0.01}
              />
            ))}
          </group>
        ))}
      </group>

      <group position={[0.85, 0.1, 0.55]}>
        <Part color="#c8693f" position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.14, 0.1, 0.24, 12]} />
        </Part>
        <Part color="#4aa86a" position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.2, 12, 10]} />
        </Part>
        <Part color="#62c04a" position={[0.1, 0.55, 0.05]}>
          <sphereGeometry args={[0.14, 12, 10]} />
        </Part>
      </group>
    </group>
  )
}

function Cube({ color, position, children }: { color: string; position: [number, number, number]; children?: React.ReactNode }) {
  return (
    <group position={position}>
      <Box size={[0.62, 0.62, 0.62]} color={color} radius={0.1} roughness={0.35} />
      {children}
    </group>
  )
}

export function StackTower() {
  const tower = useRef<Group>(null)
  useFrame((state) => {
    if (tower.current) tower.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15
  })

  return (
    <group>
      <Box size={[1.9, 0.12, 1.9]} color="#aeb4c4" position={[0, 0.06, 0]} radius={0.05} roughness={0.6} />
      <Box size={[1.7, 0.03, 1.7]} color="#8f96a8" position={[0, 0.13, 0]} radius={0.02} />
      <group ref={tower}>
        <Cube color="#ffc83d" position={[0, 1.22, 0]}>
          <Box size={[0.36, 0.36, 0.03]} color="#2b3350" position={[0, 0, 0.32]} radius={0.04} />
          <Box size={[0.08, 0.2, 0.02]} color="#ffc83d" position={[0.06, 0, 0.34]} radius={0.01} glow={0.4} />
        </Cube>
        <Cube color="#3da6ff" position={[-0.55, 0.62, 0.1]}>
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={[0, 0, 0.32]} rotation={[0, 0, (k * Math.PI) / 3]} scale={[1, 0.36, 1]}>
              <torusGeometry args={[0.17, 0.018, 8, 24]} />
              <meshBasicMaterial color="#d9f1ff" toneMapped={false} />
            </mesh>
          ))}
        </Cube>
        <Cube color="#39c36e" position={[0.55, 0.62, 0.1]}>
          <Light color="#e6ffe9" position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.03, 6]} />
          </Light>
        </Cube>
        <Cube color="#9b6bff" position={[0, 0.62, 0.6]}>
          {[0.12, 0, -0.12].map((y) => (
            <Light key={y} color="#efe5ff" position={[0, y, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.06, 16]} />
            </Light>
          ))}
        </Cube>
        <Cube color="#ffb12e" position={[0, 0.62, -0.5]} />
        {[
          [-0.28, 0.92, 0.05, 0.9],
          [0.28, 0.92, 0.05, -0.9],
        ].map(([x, y, z, tilt]) => (
          <Part key={String(x)} color="#9fe6ff" position={[x ?? 0, y ?? 0, z ?? 0]} rotation={[0, 0, tilt ?? 0]} opacity={0.75} glow={0.7}>
            <cylinderGeometry args={[0.05, 0.05, 0.6, 10]} />
          </Part>
        ))}
      </group>
    </group>
  )
}

export function ContactPost() {
  const dish = useRef<Group>(null)
  useFrame((state) => {
    if (dish.current) dish.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.6
  })

  return (
    <group>
      <Part color="#7bb866" position={[0, 0.07, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.1, 28]} />
      </Part>

      <group position={[-0.3, 0, 0.1]}>
        <Box size={[0.1, 0.8, 0.1]} color={WOOD_DARK} position={[0, 0.45, 0]} radius={0.02} />
        <Box size={[0.62, 0.36, 0.4]} color="#3d7bd6" position={[0, 0.98, 0]} radius={0.12} roughness={0.4} />
        <Box size={[0.2, 0.18, 0.02]} color="#1f3f78" position={[0, 0.96, 0.21]} radius={0.04} />
        <Light color="#fff0a0" position={[0, 0.97, 0.22]}>
          <boxGeometry args={[0.14, 0.1, 0.01]} />
        </Light>
        <Box size={[0.04, 0.28, 0.02]} color="#ff4f4f" position={[0.34, 1.12, 0]} radius={0.01} />
        <Box size={[0.12, 0.08, 0.02]} color="#ff4f4f" position={[0.4, 1.24, 0]} radius={0.01} />
      </group>

      <group position={[0.45, 0, -0.35]}>
        {[
          [-0.14, -0.14],
          [0.14, -0.14],
          [-0.14, 0.14],
          [0.14, 0.14],
        ].map(([x, z]) => (
          <Part key={`${x}${z}`} color="#8d95a8" position={[(x ?? 0) * 0.7, 0.55, (z ?? 0) * 0.7]} rotation={[(z ?? 0) * 0.6, 0, -(x ?? 0) * 0.6]}>
            <cylinderGeometry args={[0.015, 0.03, 1.1, 6]} />
          </Part>
        ))}
        <Box size={[0.3, 0.04, 0.3]} color="#8d95a8" position={[0, 0.5, 0]} radius={0.01} />
        <Box size={[0.24, 0.04, 0.24]} color="#8d95a8" position={[0, 0.9, 0]} radius={0.01} />
        <group ref={dish} position={[0, 1.15, 0]}>
          <Part color="#f4f6fb" rotation={[Math.PI * 0.62, 0, 0]} roughness={0.35}>
            <sphereGeometry args={[0.32, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
          </Part>
          <Part color="#d9dde8" position={[0, 0.1, 0.18]} rotation={[0.8, 0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.3, 6]} />
          </Part>
          <Light color="#ff6f8f" position={[0, 0.2, 0.3]}>
            <sphereGeometry args={[0.03, 8, 8]} />
          </Light>
        </group>
      </group>

      <group position={[0.35, 0, 0.55]} rotation={[0, -0.4, 0]}>
        <Box size={[0.44, 0.6, 0.04]} color="#2b3a4a" position={[-0.14, 0.32, 0]} rotation={[0, 0, 0.22]} radius={0.02} />
        <Box size={[0.44, 0.6, 0.04]} color="#2b3a4a" position={[0.14, 0.32, 0]} rotation={[0, 0, -0.22]} radius={0.02} />
        <Light color="#cfe2ff" position={[-0.12, 0.38, 0.025]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[0.28, 0.02, 0.005]} />
        </Light>
      </group>

      <group position={[-0.65, 0, 0.7]}>
        <Part color="#6b5a46" position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 0.44, 6]} />
        </Part>
        <Part color="#ffd27a" position={[0, 0.5, 0]} glow={1.2}>
          <boxGeometry args={[0.14, 0.18, 0.14]} />
        </Part>
      </group>
    </group>
  )
}

export function ProjectsLab() {
  const panels = useRef<Group>(null)
  useFrame((state) => {
    const t = state.clock.elapsedTime
    panels.current?.children.forEach((child, n) => {
      child.position.y = 1.2 + Math.sin(t * 1.3 + n * 1.6) * 0.06
    })
  })

  return (
    <group>
      <Box size={[2.1, 0.1, 1.8]} color={WOOD} position={[0, 0.05, 0]} radius={0.03} />
      <Box size={[1.9, 1.3, 0.08]} color="#f3e3c3" position={[-0.05, 0.75, -0.8]} radius={0.03} />
      <Box size={[1.7, 1.1, 0.04]} color="#d9e8f5" position={[-0.05, 0.75, -0.75]} radius={0.02} />

      <group ref={panels}>
        {[
          [-0.45, '#46c7ff', 0.5, 0.34],
          [0.15, '#8f9bff', 0.4, 0.3],
          [0.6, '#46c7ff', 0.34, 0.26],
        ].map(([x, color, w, h], n) => (
          <group key={n} position={[Number(x), 1.2, -0.3]} rotation={[0, 0.25 - n * 0.2, 0]}>
            <Part color={String(color)} opacity={0.5} glow={0.8}>
              <boxGeometry args={[Number(w), Number(h), 0.02]} />
            </Part>
            <Light color="#ffffff" position={[0, 0.04, 0.012]}>
              <boxGeometry args={[Number(w) * 0.6, 0.02, 0.004]} />
            </Light>
            <Light color="#ffffff" position={[0, -0.03, 0.012]}>
              <boxGeometry args={[Number(w) * 0.4, 0.02, 0.004]} />
            </Light>
          </group>
        ))}
      </group>

      {[
        [-0.6, 0.2],
        [0.05, 0.35],
        [0.65, 0.1],
      ].map(([x, z], n) => (
        <group key={n} position={[x ?? 0, 0.1, z ?? 0]}>
          <Box size={[0.5, 0.32, 0.5]} color="#7c8aa8" position={[0, 0.16, 0]} radius={0.06} roughness={0.5} />
          <Box size={[0.52, 0.03, 0.52]} color="#46c7ff" position={[0, 0.33, 0]} radius={0.01} glow={0.9} />
          {n === 0 && (
            <Box size={[0.2, 0.36, 0.03]} color={INK} position={[0, 0.54, 0]} rotation={[-0.15, 0, 0]} radius={0.03} />
          )}
          {n === 1 && (
            <>
              <Box size={[0.38, 0.02, 0.26]} color="#d9dde8" position={[0, 0.36, 0]} radius={0.01} />
              <Box size={[0.38, 0.26, 0.02]} color={INK} position={[0, 0.5, -0.12]} rotation={[-0.2, 0, 0]} radius={0.02} />
              <Light color="#8fb8ff" position={[0, 0.5, -0.108]} rotation={[-0.2, 0, 0]}>
                <boxGeometry args={[0.32, 0.2, 0.005]} />
              </Light>
            </>
          )}
          {n === 2 && (
            <>
              <Box size={[0.52, 0.32, 0.04]} color={INK} position={[0, 0.54, 0]} radius={0.03} />
              <Light color="#7ad0ff" position={[0, 0.54, 0.022]}>
                <boxGeometry args={[0.46, 0.26, 0.005]} />
              </Light>
            </>
          )}
        </group>
      ))}
    </group>
  )
}

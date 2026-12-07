import { Canvas } from '@react-three/fiber'
import { Zulegna3D } from './Zulegna3D'

export function ZulegnaStage({ size = 120 }: { size?: number }) {
  return (
    <div className="abt__stage" style={{ width: size, height: size * 1.25 }} aria-hidden="true">
      <Canvas camera={{ position: [0, 0.5, 3.1], fov: 30 }} onCreated={({ camera }) => camera.lookAt(0, 0.45, 0)} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[2, 3, 3]} intensity={2.2} />
        <directionalLight position={[-2, 1, -1]} intensity={0.8} color="#b8a4ff" />
        <group position={[0, -0.05, 0]} scale={1.15}>
          <Zulegna3D showcase />
        </group>
      </Canvas>
    </div>
  )
}

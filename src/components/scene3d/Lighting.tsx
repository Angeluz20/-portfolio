import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, Stars } from '@react-three/drei'
import {
  Color,
  MathUtils,
  Vector3,
  type DirectionalLight,
  type Group,
  type HemisphereLight,
  type MeshBasicMaterial,
  type PointLight,
} from 'three'
import type { ThemeMode } from '../../data/portfolio'
import { LOW_POWER } from './perf'

const DAY = {
  hemiSky: new Color('#ffffff'),
  hemiGround: new Color('#f3e4cc'),
  hemiIntensity: 0.65,
  key: new Color('#fff6e6'),
  keyIntensity: 2.4,
  keyPos: new Vector3(8, 12, 6),
  fill: new Color('#aee0ff'),
  fillIntensity: 1.1,
  rim: new Color('#ffe6c4'),
  rimIntensity: 1.2,
  lamp: 0,
  env: 0.6,
  exposure: 1.0,
  body: new Color('#ffe29a'),
}

const NIGHT = {
  hemiSky: new Color('#6a78ff'),
  hemiGround: new Color('#2b2257'),
  hemiIntensity: 0.55,
  key: new Color('#a9bcff'),
  keyIntensity: 1.5,
  keyPos: new Vector3(-6, 10, 5),
  fill: new Color('#ff9ad0'),
  fillIntensity: 0.7,
  rim: new Color('#6fe3ff'),
  rimIntensity: 2.6,
  lamp: 14,
  env: 0.3,
  exposure: 0.95,
  body: new Color('#e4ecff'),
}

interface LightingProps {
  mode: ThemeMode
}

export function Lighting({ mode }: LightingProps) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  const blend = useRef(mode === 'night' ? 1 : 0)
  const hemi = useRef<HemisphereLight>(null)
  const key = useRef<DirectionalLight>(null)
  const fill = useRef<DirectionalLight>(null)
  const rim = useRef<DirectionalLight>(null)
  const lamp = useRef<PointLight>(null)
  const stars = useRef<Group>(null)
  const bodyMaterial = useRef<MeshBasicMaterial>(null)
  const body = useRef<Group>(null)

  useFrame((_, delta) => {
    const target = mode === 'night' ? 1 : 0
    blend.current = MathUtils.damp(blend.current, target, 2.6, delta)
    const k = blend.current

    if (hemi.current) {
      hemi.current.color.lerpColors(DAY.hemiSky, NIGHT.hemiSky, k)
      hemi.current.groundColor.lerpColors(DAY.hemiGround, NIGHT.hemiGround, k)
      hemi.current.intensity = MathUtils.lerp(DAY.hemiIntensity, NIGHT.hemiIntensity, k)
    }
    if (key.current) {
      key.current.color.lerpColors(DAY.key, NIGHT.key, k)
      key.current.intensity = MathUtils.lerp(DAY.keyIntensity, NIGHT.keyIntensity, k)
      key.current.position.lerpVectors(DAY.keyPos, NIGHT.keyPos, k)
    }
    if (fill.current) {
      fill.current.color.lerpColors(DAY.fill, NIGHT.fill, k)
      fill.current.intensity = MathUtils.lerp(DAY.fillIntensity, NIGHT.fillIntensity, k)
    }
    if (rim.current) {
      rim.current.color.lerpColors(DAY.rim, NIGHT.rim, k)
      rim.current.intensity = MathUtils.lerp(DAY.rimIntensity, NIGHT.rimIntensity, k)
    }
    if (lamp.current) lamp.current.intensity = MathUtils.lerp(DAY.lamp, NIGHT.lamp, k)
    if (stars.current) {
      stars.current.visible = k > 0.03
      stars.current.scale.setScalar(Math.max(k, 0.001))
    }
    if (bodyMaterial.current) bodyMaterial.current.color.lerpColors(DAY.body, NIGHT.body, k)
    if (body.current) body.current.scale.setScalar(MathUtils.lerp(3.2, 2.2, k))

    scene.environmentIntensity = MathUtils.lerp(DAY.env, NIGHT.env, k)
    gl.toneMappingExposure = MathUtils.lerp(DAY.exposure, NIGHT.exposure, k)
  })

  return (
    <>
      <hemisphereLight ref={hemi} />

      <directionalLight
        ref={key}
        castShadow={!LOW_POWER}
        position={[8, 12, 6]}
        shadow-mapSize={[1024, 1024]}
        shadow-radius={6}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />

      <directionalLight ref={fill} position={[-8, 4, -4]} />

      <directionalLight ref={rim} position={[-3, 6, -10]} />

      {!LOW_POWER && <pointLight ref={lamp} position={[0, 2.2, 0]} color="#ffcf8a" distance={14} decay={1.6} />}

      <Environment resolution={LOW_POWER ? 64 : 256} frames={1}>
        <color attach="background" args={['#9cc6ee']} />
        <Lightformer form="rect" intensity={2.4} color="#fff4e0" position={[5, 6, 5]} scale={[10, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.4} color="#c8e8ff" position={[-6, 3, -4]} scale={8} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.0} color="#ffd9c2" position={[0, -4, 6]} scale={[12, 3, 1]} target={[0, 0, 0]} />
      </Environment>

      <group ref={stars} visible={false}>
        <Stars radius={70} depth={30} count={LOW_POWER ? 180 : 600} factor={4} saturation={0} fade speed={0.5} />
      </group>

      <group ref={body} position={[-24, 12, -36]}>
        <mesh>
          <sphereGeometry args={[1, 32, 16]} />
          <meshBasicMaterial ref={bodyMaterial} toneMapped={false} fog={false} />
        </mesh>
      </group>
    </>
  )
}

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, Vector3, type Group } from 'three'
import { WizardFigure } from './Avatar3D'

const OFFSET = new Vector3(3.0, -1.3, -6)
const SCALE = 0.9

export function IntroWizard({ visible }: { visible: boolean }) {
  const root = useRef<Group>(null)
  const scale = useRef(0.0001)
  const tmp = useRef(new Vector3())

  useFrame((state, delta) => {
    const group = root.current
    if (!group) return
    scale.current = MathUtils.damp(scale.current, visible ? SCALE : 0, visible ? 4 : 6, delta)
    group.visible = scale.current > 0.02
    group.scale.setScalar(Math.max(0.0001, scale.current))
    const camera = state.camera
    camera.updateMatrixWorld()
    group.position.copy(tmp.current.copy(OFFSET).applyMatrix4(camera.matrixWorld))
    group.quaternion.copy(camera.quaternion)
    group.rotateY(-0.45)
  })

  return (
    <group ref={root} visible={false}>
      <WizardFigure waving={visible} />
    </group>
  )
}

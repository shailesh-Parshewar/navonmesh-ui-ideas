import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { MirrorDeskState } from '../../timeline/scrollTimeline'

export function CameraController({
  stateRef,
}: {
  stateRef: React.RefObject<MirrorDeskState>
}) {
  const { camera, size } = useThree()
  const desiredPos = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])
  const backDir = useMemo(() => new THREE.Vector3(), [])
  const currentTarget = useRef(new THREE.Vector3(-9.0, 0, -1.2))

  useFrame(() => {
    const s = stateRef.current
    const aspect = size.width / Math.max(1, size.height)

    desiredPos.set(s.cameraPos[0], s.cameraPos[1], s.cameraPos[2])
    desiredTarget.set(s.cameraTarget[0], s.cameraTarget[1], s.cameraTarget[2])

    // On portrait/mobile screens, pull back along the look-ray for chart/milestones/board (scene >= 4)
    // but never pull back during Scenes 1-3 so the camera still passes all the way through the glass.
    let fovBoost = 0
    if (aspect < 1.05 && s.scene >= 4) {
      const narrowness = 1 / Math.max(0.42, aspect) - 1
      backDir.subVectors(desiredPos, desiredTarget).normalize()
      desiredPos.addScaledVector(backDir, narrowness * 2.15)
      fovBoost = Math.min(18, narrowness * 14)
    }

    camera.position.lerp(desiredPos, 0.18)
    currentTarget.current.lerp(desiredTarget, 0.18)
    camera.lookAt(currentTarget.current)

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = s.fov + fovBoost
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.18)
        camera.updateProjectionMatrix()
      }
    }
  })

  return null
}

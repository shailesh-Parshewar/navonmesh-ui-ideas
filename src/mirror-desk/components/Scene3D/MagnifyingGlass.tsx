import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { MirrorDeskState } from '../../timeline/scrollTimeline'

/**
 * Blender-sculpted Magnifying Glass (.glb) resting permanently on the left side
 * of the desk beside the expedition chart (never disappears).
 */
export function MagnifyingGlass({
  stateRef,
}: {
  stateRef: React.RefObject<MirrorDeskState>
}) {
  const { scene } = useGLTF('/models/magnifying_glass.glb')
  const groupRef = useRef<THREE.Group>(null)
  const lensMatRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const mirrorUnderRef = useRef<THREE.MeshBasicMaterial>(null)

  useEffect(() => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
  }, [scene])

  useFrame(({ clock }) => {
    const s = stateRef.current
    if (!groupRef.current) return

    const idle = s.scene === 1 ? Math.sin(clock.getElapsedTime() * 1.6) * 0.012 : 0
    groupRef.current.position.y = 0.09 + idle

    if (lensMatRef.current) {
      lensMatRef.current.ior = THREE.MathUtils.lerp(1.25, 1.65, s.lensDistortion)
      lensMatRef.current.opacity = THREE.MathUtils.lerp(0.32, 0.52, s.lensDistortion)
    }

    if (mirrorUnderRef.current) {
      mirrorUnderRef.current.opacity = THREE.MathUtils.lerp(0.08, 0.78, s.lensDistortion)
    }
  })

  return (
    <group ref={groupRef} position={[-9.0, 0.09, -1.2]} rotation={[0, 0.45, 0]}>
      <primitive object={scene} />

      {/* Mirror-world Portal Glimpse Inside the Lens */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[0.84, 48]} />
        <meshBasicMaterial
          ref={mirrorUnderRef}
          color="#2D1A47"
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Transparent Glass Lens */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.84, 48]} />
        <meshPhysicalMaterial
          ref={lensMatRef}
          color="#E9D8FD"
          transparent
          opacity={0.32}
          roughness={0.08}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/magnifying_glass.glb')

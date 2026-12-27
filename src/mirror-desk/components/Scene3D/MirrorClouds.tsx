import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import type { MirrorDeskState } from '../../timeline/scrollTimeline'

const PUFFS: { pos: [number, number, number]; r: number; color: string }[] = [
  { pos: [0, 0.2, 0], r: 0.72, color: '#1A1128' },
  { pos: [-0.65, 0.25, -0.35], r: 0.58, color: '#2B1942' },
  { pos: [0.68, 0.22, -0.25], r: 0.6, color: '#140C20' },
  { pos: [-0.45, 0.3, 0.55], r: 0.55, color: '#372054' },
  { pos: [0.5, 0.28, 0.52], r: 0.56, color: '#1E1330' },
  { pos: [0, 0.55, 0.15], r: 0.65, color: '#241538' },
  { pos: [-0.95, 0.15, 0.1], r: 0.5, color: '#140C20' },
  { pos: [0.95, 0.15, 0.1], r: 0.5, color: '#2B1942' },
]

/**
 * Layered, rounded, toonish black and muted-purple smoke clouds
 * that expand to cover the viewport during Scene 3 and disperse seamlessly.
 */
export function MirrorClouds({
  stateRef,
}: {
  stateRef: React.RefObject<MirrorDeskState>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const matRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([])

  useFrame(({ clock }) => {
    const s = stateRef.current
    if (!groupRef.current) return

    const active = s.cloudOpacity > 0.01
    groupRef.current.visible = active
    if (!active) return

    const drift = Math.sin(clock.getElapsedTime() * 2.2) * 0.04
    groupRef.current.position.set(0, 0.55 + drift, 0)
    groupRef.current.scale.setScalar(s.cloudScale * 1.45)

    for (const mat of matRefs.current) {
      if (mat) mat.opacity = s.cloudOpacity * 0.96
    }
  })

  return (
    <group ref={groupRef} visible={false}>
      {PUFFS.map((puff, i) => (
        <mesh key={i} position={puff.pos}>
          <sphereGeometry args={[puff.r, 18, 16]} />
          <meshStandardMaterial
            ref={(el) => {
              matRefs.current[i] = el
            }}
            color={puff.color}
            roughness={0.95}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  )
}

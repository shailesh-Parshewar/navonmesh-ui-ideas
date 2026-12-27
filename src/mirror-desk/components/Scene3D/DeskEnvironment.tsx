import { RoundedBox, useGLTF, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { MirrorDeskState } from '../../timeline/scrollTimeline'

export function DeskEnvironment({
  stateRef,
  uiState,
}: {
  stateRef: React.RefObject<MirrorDeskState>
  uiState: MirrorDeskState
}) {
  const { scene: candleScene } = useGLTF('/models/candle.glb')
  const woodTextures = useTexture({
    map: '/textures/wood_diff.jpg',
    normalMap: '/textures/wood_nor.jpg',
    roughnessMap: '/textures/wood_rough.jpg',
  })

  useEffect(() => {
    for (const tex of Object.values(woodTextures)) {
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(5, 3)
      tex.anisotropy = 8
    }
    woodTextures.map.colorSpace = THREE.SRGBColorSpace
  }, [woodTextures])

  useEffect(() => {
    candleScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
  }, [candleScene])

  const deskMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const ceilingMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const wallMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const ambientRef = useRef<THREE.AmbientLight>(null)
  const dirLightRef = useRef<THREE.DirectionalLight>(null)
  const candleLightRef = useRef<THREE.PointLight>(null)
  const flameRef = useRef<THREE.Mesh>(null)
  const fogRef = useRef<THREE.Fog>(null)

  const normalWood = useMemo(() => new THREE.Color('#D8BEAA'), [])
  const mirrorWood = useMemo(() => new THREE.Color('#6F526F'), [])
  const normalWall = useMemo(() => new THREE.Color('#CBB59B'), [])
  const mirrorWall = useMemo(() => new THREE.Color('#1B1228'), [])
  const normalAmb = useMemo(() => new THREE.Color('#FFE2C2'), [])
  const mirrorAmb = useMemo(() => new THREE.Color('#2E1E44'), [])
  const normalFog = useMemo(() => new THREE.Color('#1A1210'), [])
  const mirrorFog = useMemo(() => new THREE.Color('#120B1C'), [])

  useFrame(({ clock }) => {
    const m = stateRef.current.mirrorFactor
    const t = clock.getElapsedTime()

    if (deskMatRef.current) deskMatRef.current.color.lerpColors(normalWood, mirrorWood, m)
    if (ceilingMatRef.current) ceilingMatRef.current.color.lerpColors(normalWood, mirrorWood, m)
    if (wallMatRef.current) wallMatRef.current.color.lerpColors(normalWall, mirrorWall, m)
    if (ambientRef.current) {
      ambientRef.current.color.lerpColors(normalAmb, mirrorAmb, m)
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.28, 0.16, m)
    }
    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.25, m)
    }

    const flicker =
      Math.sin(t * 7.5) * 0.28 + Math.sin(t * 13.2) * 0.14 + Math.cos(t * 4.1) * 0.18
    if (candleLightRef.current) {
      candleLightRef.current.intensity = THREE.MathUtils.lerp(72, 105, m) + flicker * 8
    }
    if (flameRef.current) {
      flameRef.current.scale.set(
        1 + flicker * 0.08,
        1 + flicker * 0.22,
        1 + flicker * 0.08,
      )
    }
    if (fogRef.current) {
      fogRef.current.color.lerpColors(normalFog, mirrorFog, m)
    }
  })

  return (
    <group>
      <fog ref={fogRef} attach="fog" args={['#1A1210', 14, 38]} />

      <ambientLight ref={ambientRef} intensity={0.28} color="#FFE2C2" />
      <directionalLight
        ref={dirLightRef}
        position={[4, 11, 4]}
        intensity={0.55}
        color="#FFE4C4"
      />

      {/* Blender-Sculpted Wax Candle & Brass Saucer (revealed only in Mirror World) */}
      <group position={[-9.2, 0, 2.6]} visible={uiState.mirrorFactor >= 0.5}>
        <primitive object={candleScene} />
        <mesh ref={flameRef} position={[0, 1.07, 0]}>
          <coneGeometry args={[0.055, 0.19, 14]} />
          <meshBasicMaterial color="#FFB347" />
        </mesh>
        <pointLight
          ref={candleLightRef}
          position={[0.2, 1.45, 0]}
          color="#FF9A3C"
          intensity={72}
          distance={45}
          decay={1.35}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
        />
      </group>

      {/* Expanded Wooden Desk (44 x 24) */}
      <RoundedBox
        args={[44, 0.6, 24]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.3, 1.5]}
        receiveShadow
      >
        <meshStandardMaterial
          ref={deskMatRef}
          {...woodTextures}
          normalScale={new THREE.Vector2(1.15, 1.15)}
          roughness={0.88}
          metalness={0.04}
        />
      </RoundedBox>

      {/* Expanded Back Wall */}
      <mesh position={[0, 6.5, -6.1]} receiveShadow>
        <planeGeometry args={[56, 22]} />
        <meshStandardMaterial ref={wallMatRef} roughness={0.95} color="#CBB59B" />
      </mesh>

      {/* Upper Wood Ceiling (visible when camera passes through the lens) */}
      <mesh position={[0, 12.2, 1.5]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[56, 28]} />
        <meshStandardMaterial
          ref={ceilingMatRef}
          {...woodTextures}
          color="#8C6B54"
          roughness={0.92}
        />
      </mesh>

      {/* Expanded Wooden Baseboard Molding */}
      <RoundedBox
        args={[45, 0.32, 0.28]}
        radius={0.03}
        position={[0, 0.16, -5.98]}
        receiveShadow
      >
        <meshStandardMaterial color="#2D1911" roughness={0.85} />
      </RoundedBox>
    </group>
  )
}

useGLTF.preload('/models/candle.glb')

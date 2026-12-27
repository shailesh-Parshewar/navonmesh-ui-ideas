import { useAnimations, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

export interface CinematicState {
  phase: number // 0 (idle) -> 1 (complete) driven by independent GSAP timeline
  active: boolean
  completed: boolean
}

function FixedDesertCamera() {
  const { camera, size } = useThree()
  const lookTarget = useMemo(() => new THREE.Vector3(0.4, 1.35, -8), [])

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height)
    camera.position.set(aspect < 0.85 ? 0.6 : 0, 2.25, aspect < 0.85 ? 7.6 : 6.0)
    camera.lookAt(lookTarget)
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = aspect < 0.85 ? 54 : 46
      camera.updateProjectionMatrix()
    }
  }, [camera, lookTarget, size.width, size.height])

  return null
}

function DesertTerrain({ cinematicRef }: { cinematicRef: React.RefObject<CinematicState> }) {
  const { scene: monolithScene } = useGLTF('/assets/architecture/monolith_outpost.glb')
  const { scene: rocksScene } = useGLTF('/assets/environment/dune_rocks.glb')

  const duneGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(150, 130, 88, 72)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const ridge1 = Math.sin(x * 0.08 + z * 0.05) * 1.8
      const ridge2 = Math.cos(z * 0.13 - x * 0.04) * 1.0
      const micro = Math.sin(x * 0.35 + z * 0.28) * 0.16
      // Keep foreground thumper pad level around y = -0.35
      const fgMask = Math.min(1, Math.hypot(x - 1.8, z + 0.5) / 6.5)
      pos.setY(i, (ridge1 + ridge2 + micro - 0.6) * fgMask - 0.35 * (1 - fgMask))
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  const fogRef = useRef<THREE.Fog>(null)

  useFrame(() => {
    const p = cinematicRef.current.phase
    // Darken & thicken fog during approach & impact (0.35 -> 0.88), then clear slightly
    const storm =
      p > 0.1 && p < 0.92
        ? Math.sin(Math.min(1, (p - 0.1) / 0.82) * Math.PI)
        : 0
    if (fogRef.current) {
      fogRef.current.near = THREE.MathUtils.lerp(18, 6, storm)
      fogRef.current.far = THREE.MathUtils.lerp(85, 38, storm)
    }
  })

  return (
    <group>
      <color attach="background" args={['#1A1611']} />
      <fog ref={fogRef} attach="fog" args={['#2B2318', 18, 85]} />

      <ambientLight intensity={0.48} color="#D6B77D" />
      <directionalLight
        position={[14, 20, 10]}
        intensity={2.15}
        color="#F1E4C5"
        castShadow
      />
      <directionalLight position={[-12, 8, -22]} intensity={0.9} color="#D6B77D" />

      {/* Layered Sand Dunes */}
      <mesh geometry={duneGeo} receiveShadow>
        <meshStandardMaterial color="#8A6B46" roughness={0.94} metalness={0.02} />
      </mesh>

      {/* Distant Brutalist Monolith Outpost */}
      <primitive
        object={monolithScene}
        position={[-13, -0.6, -34]}
        rotation={[0, 0.38, 0]}
        scale={1.3}
      />

      {/* Sandstone Formations */}
      <primitive object={rocksScene} position={[-6.5, -0.45, -12]} scale={0.95} />
    </group>
  )
}

function ThumperModel({
  cinematicRef,
  strikePulseRef,
}: {
  cinematicRef: React.RefObject<CinematicState>
  strikePulseRef: React.RefObject<number>
}) {
  const { scene } = useGLTF('/assets/props/thumper.glb')
  const groupRef = useRef<THREE.Group>(null)
  const pistonRef = useRef<THREE.Object3D | null>(null)
  const bodyRef = useRef<THREE.Object3D | null>(null)

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.name === 'ThumperPiston') pistonRef.current = obj
      if (obj.name === 'ThumperBody') bodyRef.current = obj
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
  }, [scene])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const phase = cinematicRef.current.phase

    // System A: Continuous heavy mechanical thumper rhythm (faster during Stage 1-3 of sequence)
    const speed = phase > 0.02 && phase < 0.76 ? 1.55 : 0.65
    const cycle = (t * speed) % 1
    // Slow hydraulic lift (0..0.78), fast heavy slam (0.78..1.0)
    const lift =
      cycle < 0.78
        ? (cycle / 0.78) * 0.72
        : 0.72 * (1 - Math.pow((cycle - 0.78) / 0.22, 2))

    const impact = cycle >= 0.94 ? 1 - (cycle - 0.94) / 0.06 : 0
    strikePulseRef.current = impact

    if (pistonRef.current) {
      pistonRef.current.position.y = lift
    }

    if (bodyRef.current) {
      const vib = impact * (phase > 0.02 ? 0.06 : 0.025)
      bodyRef.current.position.x = Math.sin(t * 55) * vib
      bodyRef.current.position.z = Math.cos(t * 48) * vib
    }

    if (groupRef.current) {
      // Stage 4 impact: worm crashes into thumper (phase 0.74 -> 0.86), knocking it tilted & buried
      if (phase >= 0.74) {
        const knockT = Math.min(1, (phase - 0.74) / 0.1)
        groupRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.85, knockT)
        groupRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.35, knockT)
        groupRef.current.position.y = THREE.MathUtils.lerp(-0.35, -1.25, knockT)
      } else {
        groupRef.current.rotation.set(0, -0.35, 0)
        groupRef.current.position.set(1.85, -0.35, -0.6)
      }
    }
  })

  return (
    <group ref={groupRef} position={[1.85, -0.35, -0.6]} rotation={[0, -0.35, 0]} scale={1.15}>
      <primitive object={scene} />
    </group>
  )
}

function AtmosphericParticles({
  cinematicRef,
  strikePulseRef,
}: {
  cinematicRef: React.RefObject<CinematicState>
  strikePulseRef: React.RefObject<number>
}) {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 380

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 48
      arr[i * 3 + 1] = Math.random() * 10 - 0.5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 44 - 8
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    const p = cinematicRef.current.phase
    const stormBoost = p > 0.1 && p < 0.92 ? Math.sin(Math.min(1, (p - 0.1) / 0.82) * Math.PI) : 0
    const speed = THREE.MathUtils.lerp(1.1, 11.0, stormBoost) + strikePulseRef.current * 2.5
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute

    for (let i = 0; i < count; i++) {
      let x = attr.getX(i) + delta * speed
      let y = attr.getY(i) + Math.sin(x * 0.25 + i) * delta * 0.4 + strikePulseRef.current * 0.015
      if (x > 24) x = -24
      if (y > 9.5) y = -0.5
      attr.setX(i, x)
      attr.setY(i, y)
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#D6B77D" size={0.11} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function SandwormEncounter({ cinematicRef }: { cinematicRef: React.RefObject<CinematicState> }) {
  const { scene, animations } = useGLTF('/assets/creatures/shai_hulud.glb')
  const { actions } = useAnimations(animations, scene)
  const groupRef = useRef<THREE.Group>(null)
  const activeClipRef = useRef<string>('Idle')

  useEffect(() => {
    actions['Idle']?.reset().fadeIn(0.3).play()
  }, [actions])

  useFrame(() => {
    if (!groupRef.current) return
    const p = cinematicRef.current.phase

    // Hidden until Stage 2 (p >= 0.22)
    groupRef.current.visible = p >= 0.22 && p < 0.98
    if (!groupRef.current.visible) return

    let z = -56
    let y = -12
    let rotX = -0.35
    let nextClip = 'Idle'

    if (p < 0.44) {
      // Stage 2: Distant silhouette emerging on the horizon
      const t = (p - 0.22) / 0.22
      z = THREE.MathUtils.lerp(-58, -42, t)
      y = THREE.MathUtils.lerp(-14, 1.8, t)
      nextClip = 'Emergence'
    } else if (p < 0.74) {
      // Stage 3: Charging toward the foreground thumper
      const t = (p - 0.44) / 0.30
      z = THREE.MathUtils.lerp(-42, -5.5, t)
      y = THREE.MathUtils.lerp(1.8, 3.2, Math.sin(t * Math.PI))
      rotX = THREE.MathUtils.lerp(-0.35, -0.15, t)
      nextClip = t < 0.5 ? 'Roar' : 'Attack'
    } else if (p < 0.88) {
      // Stage 4: Impact around the thumper
      const t = (p - 0.74) / 0.14
      z = THREE.MathUtils.lerp(-5.5, -2.5, t)
      y = THREE.MathUtils.lerp(2.2, -2.5, t)
      rotX = THREE.MathUtils.lerp(-0.15, 0.25, t)
      nextClip = 'Attack'
    } else {
      // Stage 5: Dive back beneath the dunes
      const t = (p - 0.88) / 0.10
      z = THREE.MathUtils.lerp(-2.5, -8.0, t)
      y = THREE.MathUtils.lerp(-2.5, -18, t)
      nextClip = 'Dive'
    }

    groupRef.current.position.set(1.6, y, z)
    groupRef.current.rotation.set(rotX, Math.PI, 0)

    if (nextClip !== activeClipRef.current && actions[nextClip]) {
      actions[activeClipRef.current]?.fadeOut(0.3)
      actions[nextClip]?.reset().fadeIn(0.3).play()
      activeClipRef.current = nextClip
    }
  })

  return (
    <group ref={groupRef} position={[1.6, -14, -56]} scale={4.2} visible={false}>
      <primitive object={scene} />
    </group>
  )
}

export function DesertScene({ cinematicRef }: { cinematicRef: React.RefObject<CinematicState> }) {
  const strikePulseRef = useRef(0)

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.25, 6.0], fov: 46, near: 0.2, far: 150 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <FixedDesertCamera />
          <DesertTerrain cinematicRef={cinematicRef} />
          <ThumperModel cinematicRef={cinematicRef} strikePulseRef={strikePulseRef} />
          <AtmosphericParticles cinematicRef={cinematicRef} strikePulseRef={strikePulseRef} />
          <SandwormEncounter cinematicRef={cinematicRef} />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload('/assets/props/thumper.glb')
useGLTF.preload('/assets/creatures/shai_hulud.glb')
useGLTF.preload('/assets/architecture/monolith_outpost.glb')
useGLTF.preload('/assets/environment/dune_rocks.glb')

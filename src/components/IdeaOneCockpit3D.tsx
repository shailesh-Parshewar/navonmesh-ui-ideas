import { Html, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { IdeaOneTheme } from './IdeaOneExperience'
import { Trophy } from 'lucide-react'

export interface CockpitMilestone {
  id: string
  exitLabel: string
  date: string
  title: string
  description: string
  isPrize?: boolean
  isEmpty?: boolean
}

interface CockpitSceneProps {
  theme: IdeaOneTheme
  milestones: CockpitMilestone[]
  roadDistanceRef: React.RefObject<number>
  steerAngleRef: React.RefObject<number>
}

const PALETTES = {
  highway: {
    sky: '#FDBA74',
    fog: '#FED7AA',
    ground: '#D97706',
    road: '#292524',
    shoulder: '#78716C',
    edge: '#F59E0B',
    dash: '#FEF3C7',
    hill: '#B45309',
    hood: '#EA580C',
    accent: '#F59E0B',
    lamp: '#FEF3C7',
  },
  sky: {
    sky: '#15223E',
    fog: '#15223E',
    ground: '#0F1930',
    road: '#1A2847',
    shoulder: '#25365C',
    edge: '#38BDF8',
    dash: '#BAE6FD',
    hill: '#1C2E52',
    hood: '#1E3A8A',
    accent: '#38BDF8',
    lamp: '#7DD3FC',
  },
} as const

function LowPolyWorld({
  theme,
  milestones,
  roadDistanceRef,
  steerAngleRef,
}: CockpitSceneProps) {
  const pal = PALETTES[theme]
  const { scene: cockpitScene } = useGLTF('/models/cockpit_car.glb')
  const { scene: gantryScene } = useGLTF('/models/highway_sign.glb')
  const { scene: treesScene } = useGLTF('/models/lowpoly_trees.glb')
  const { camera, size } = useThree()

  const wheelRef = useRef<THREE.Object3D | null>(null)
  const dashesRef = useRef<(THREE.Mesh | null)[]>([])
  const postsRef = useRef<(THREE.Group | null)[]>([])
  const gantriesRef = useRef<(THREE.Group | null)[]>([])
  const htmlRefs = useRef<(HTMLDivElement | null)[]>([])
  const propsRef = useRef<(THREE.Group | null)[]>([])
  const smoothDistRef = useRef(0)
  const smoothSteerRef = useRef(0)
  const lookTarget = useMemo(() => new THREE.Vector3(0, 1.85, -14), [])

  const cockpitClone = useMemo(() => cockpitScene.clone(true), [cockpitScene])
  const gantryClones = useMemo(
    () => milestones.map(() => gantryScene.clone(true)),
    [gantryScene, milestones],
  )

  const scatteredProps = useMemo(() => {
    const pine = treesScene.getObjectByName('PineTree')
    const broad = treesScene.getObjectByName('BroadleafTree')
    const rock = treesScene.getObjectByName('RoadRock')

    const items: {
      obj: THREE.Object3D
      x: number
      zOffset: number
      scale: number
      rotY: number
    }[] = []

    const count = 16
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const x = side * (5.6 + ((i * 1.7) % 5.5))
      const zOffset = i * (64 / count)
      const pick = i % 3 === 0 ? pine : i % 3 === 1 ? broad : rock
      if (pick) {
        items.push({
          obj: pick.clone(true),
          x,
          zOffset,
          scale: pick === rock ? 0.9 + (i % 3) * 0.25 : 0.85 + (i % 4) * 0.18,
          rotY: (i * 1.1) % (Math.PI * 2),
        })
      }
    }
    return items
  }, [treesScene])

  useEffect(() => {
    cockpitClone.traverse((obj) => {
      if (obj.name === 'SteeringWheel') {
        wheelRef.current = obj
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
        const mat = mesh.material as THREE.MeshStandardMaterial
        if (mat?.name === 'CockpitAccent') {
          const clonedMat = mat.clone()
          clonedMat.color.set(pal.accent)
          clonedMat.emissive.set(pal.accent)
          mesh.material = clonedMat
        } else if (mat?.name === 'CarHood') {
          const clonedMat = mat.clone()
          clonedMat.color.set(pal.hood)
          mesh.material = clonedMat
        }
      }
    })
  }, [cockpitClone, pal.accent, pal.hood])

  useFrame(() => {
    const aspect = size.width / Math.max(1, size.height)
    camera.position.set(0, 1.24, 0.65)
    camera.lookAt(lookTarget)

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = aspect < 0.9 ? 68 : 54
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov = targetFov
        camera.updateProjectionMatrix()
      }
    }

    // Frame-rate independent damping inside R3F useFrame for silky-smooth 60fps motion
    smoothDistRef.current = THREE.MathUtils.lerp(smoothDistRef.current, roadDistanceRef.current, 0.22)
    smoothSteerRef.current = THREE.MathUtils.lerp(smoothSteerRef.current, steerAngleRef.current, 0.22)

    if (wheelRef.current) {
      wheelRef.current.rotation.z = THREE.MathUtils.degToRad(-smoothSteerRef.current)
    }

    const dist = smoothDistRef.current * 24
    const span = 64

    const loopZ = (offset: number) => {
      const z = -((offset - (dist % span) + span) % span)
      return z > 2 ? z - span : z
    }

    for (let i = 0; i < dashesRef.current.length; i++) {
      const mesh = dashesRef.current[i]
      if (mesh) mesh.position.z = loopZ(i * (span / dashesRef.current.length))
    }

    for (let i = 0; i < postsRef.current.length; i++) {
      const grp = postsRef.current[i]
      if (grp) grp.position.z = loopZ(i * (span / postsRef.current.length))
    }

    for (let i = 0; i < propsRef.current.length; i++) {
      const p = propsRef.current[i]
      if (p) p.position.z = loopZ(scatteredProps[i].zOffset)
    }

    // Position each highway gantry along the road; roadDistance spans [0 .. milestones.length - 1]
    const spacing = 18
    for (let i = 0; i < gantriesRef.current.length; i++) {
      const g = gantriesRef.current[i]
      if (!g) continue
      const z = -14 - (i - smoothDistRef.current) * spacing
      g.position.z = z
      g.visible = z > -76 && z < 4

      // Only show milestone text once it clears any closer empty spacer signs (z > -25)
      // and before it passes overhead (z < -2), so text never overlaps empty banners.
      const htmlEl = htmlRefs.current[i]
      if (htmlEl) {
        const show = z > -25 && z < -2
        htmlEl.style.opacity = show ? '1' : '0'
        htmlEl.style.visibility = show ? 'visible' : 'hidden'
      }
    }
  })

  const hills = useMemo(
    () => [
      { pos: [-16, 0, -28] as [number, number, number], s: [8, 5, 8] as [number, number, number] },
      { pos: [17, 0, -34] as [number, number, number], s: [9, 6, 9] as [number, number, number] },
      { pos: [-20, 0, -48] as [number, number, number], s: [11, 7.5, 10] as [number, number, number] },
      { pos: [21, 0, -52] as [number, number, number], s: [12, 8, 10] as [number, number, number] },
    ],
    [],
  )

  return (
    <group>
      <color attach="background" args={[pal.sky]} />
      <fog attach="fog" args={[pal.fog, 18, 66]} />

      <ambientLight intensity={0.85} color="#DBEAFE" />
      <directionalLight position={[6, 14, 8]} intensity={1.3} color="#F8FAFC" />
      <pointLight position={[0, 1.1, -3.5]} color={pal.lamp} intensity={16} distance={32} decay={1.45} />

      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -30]}>
        <planeGeometry args={[120, 90]} />
        <meshStandardMaterial color={pal.ground} roughness={0.95} flatShading />
      </mesh>

      {/* Road Shoulders */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -30]}>
        <planeGeometry args={[8.6, 80]} />
        <meshStandardMaterial color={pal.shoulder} roughness={0.9} />
      </mesh>

      {/* Low-Poly Highway Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -30]}>
        <planeGeometry args={[7.2, 80]} />
        <meshStandardMaterial color={pal.road} roughness={0.85} />
      </mesh>

      {/* Glowing Highway Edges */}
      {[-3.55, 3.55].map((ex, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[ex, 0.02, -30]}>
          <planeGeometry args={[0.14, 80]} />
          <meshBasicMaterial color={pal.edge} />
        </mesh>
      ))}

      {/* Moving Center Lane Dashes */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            dashesRef.current[i] = el
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.025, -i * 6.4]}
        >
          <planeGeometry args={[0.18, 2.4]} />
          <meshBasicMaterial color={pal.dash} />
        </mesh>
      ))}

      {/* Moving Low-Poly Streetlight Posts */}
      {Array.from({ length: 8 }).map((_, i) => (
        <group
          key={i}
          ref={(el) => {
            postsRef.current[i] = el
          }}
          position={[0, 0, -i * 8]}
        >
          {[-4.3, 4.3].map((px, side) => (
            <group key={side} position={[px, 0, 0]}>
              <mesh position={[0, 1.5, 0]}>
                <cylinderGeometry args={[0.05, 0.07, 3.0, 6]} />
                <meshStandardMaterial color="#334155" flatShading />
              </mesh>
              <mesh position={[px < 0 ? 0.25 : -0.25, 2.95, 0]}>
                <boxGeometry args={[0.5, 0.1, 0.14]} />
                <meshBasicMaterial color={pal.lamp} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Highway Gantries (empty scenic signs + milestone signs) */}
      {milestones.map((m, i) => (
        <group
          key={m.id}
          ref={(el) => {
            gantriesRef.current[i] = el
          }}
          position={[0, 0, -14 - i * 18]}
        >
          <primitive object={gantryClones[i]} />
          {!m.isEmpty && (
            <Html
              transform
              position={[0, 3.65, 0.22]}
              scale={0.21}
              style={{
                pointerEvents: 'none',
                userSelect: 'none',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <div
                ref={(el) => {
                  htmlRefs.current[i] = el
                }}
                className="flex h-[320px] w-[940px] flex-col justify-between rounded-xl border-2 border-white/25 bg-[#0B3B28]/95 p-7 text-white shadow-2xl transition-opacity duration-200"
              >
                <div className="flex items-center justify-between border-b border-white/25 pb-3">
                  <span className="rounded bg-amber-400 px-3 py-1 font-mono text-sm font-bold tracking-wider text-slate-950">
                    {m.exitLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-amber-300">
                    {m.date}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-6">
                  <div>
                    <h2 className="font-display text-5xl font-bold tracking-tight text-white">
                      {m.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-xl leading-snug text-emerald-50/95">
                      {m.description}
                    </p>
                  </div>

                  {m.isPrize && (
                    <div className="shrink-0 rounded-xl border-2 border-amber-300 bg-amber-400/20 px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2 font-mono text-xs font-bold tracking-widest text-amber-200">
                        <Trophy className="h-4 w-4 text-amber-300" />
                        PRIZE POOL
                      </div>
                      <div className="mt-1 font-display text-4xl font-bold text-white">
                        ₹1,75,000
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Html>
          )}
        </group>
      ))}

      {/* Blender Low-Poly Trees & Rocks along Roadside */}
      {scatteredProps.map((item, i) => (
        <group
          key={i}
          ref={(el) => {
            propsRef.current[i] = el
          }}
          position={[item.x, 0, -item.zOffset]}
          scale={item.scale}
          rotation={[0, item.rotY, 0]}
        >
          <primitive object={item.obj} />
        </group>
      ))}

      {/* Low-Poly Faceted Hills */}
      {hills.map((h, i) => (
        <mesh key={i} position={h.pos} scale={h.s}>
          <coneGeometry args={[1, 1, 5]} />
          <meshStandardMaterial color={pal.hill} roughness={0.92} flatShading />
        </mesh>
      ))}

      {/* Blender Low-Poly Car Cockpit */}
      <group position={[0.42, 0.0, 0.15]}>
        <primitive object={cockpitClone} />
      </group>
    </group>
  )
}

export function IdeaOneCockpit3D(props: CockpitSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.24, 0.65], fov: 54, near: 0.05, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <LowPolyWorld {...props} />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload('/models/cockpit_car.glb')
useGLTF.preload('/models/highway_sign.glb')
useGLTF.preload('/models/lowpoly_trees.glb')

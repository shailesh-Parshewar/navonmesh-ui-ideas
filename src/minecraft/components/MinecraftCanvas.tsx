import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { VoxelText } from './VoxelText'
import { applyMcTexturesToScene, getMcTexture } from '../lib/mcTextures'
import {
  generateProceduralNetherBlocks,
  getProceduralNetherLayout,
  type BlockKind,
} from '../lib/netherGenerator'

interface MinecraftCanvasProps {
  progressRef: React.MutableRefObject<number>
  reducedMotion: boolean
  isMobile: boolean
}

interface Keyframe {
  p: number
  pos: [number, number, number]
  target: [number, number, number]
}

const NETHER_LAYOUT = getProceduralNetherLayout(2027)
const [AX, , AZ] = NETHER_LAYOUT.arrivalPos
const [FX, , FZ] = NETHER_LAYOUT.fortressPos
const [BX, , BZ] = NETHER_LAYOUT.bastionPos
const [LX, , LZ] = NETHER_LAYOUT.lavaFallPos

const CAMERA_KEYFRAMES: Keyframe[] = [
  // Overworld
  { p: 0.00, pos: [0, 3.8, 15.5], target: [0, 3.3, 0] },
  { p: 0.06, pos: [0, 3.8, 15.5], target: [0, 3.3, 0] },
  { p: 0.13, pos: [0, 3.5, 0.9], target: [0, 3.5, -2] },
  // Nether 1: High Arrival Cliff -> Open Lava Plunge (Reg Open Death Screen)
  { p: 0.15, pos: [AX, 22.0, AZ], target: [AX, 4.0, 20] },
  { p: 0.23, pos: [AX, -1.8, AZ - 40], target: [AX, -2.5, AZ - 70] },
  // Respawn reset at 0.28 -> Nether 2: High Zero-G flight to nearest Nether Fortress
  { p: 0.28, pos: [AX, 26.0, AZ], target: [FX * 0.5, 14.0, FZ + 30] },
  { p: 0.37, pos: [FX + 32, 26.0, FZ + 46], target: [FX, 16.0, FZ] },
  // Nether 3: Flight to nearest Bastion Remnant across the cavernous lava sea (Problem Categories)
  { p: 0.48, pos: [BX, 28.0, BZ + 62], target: [BX, 25.0, BZ + 11] },
  // Nether 4: Flight to Basalt Delta -> Look down at Lava -> Fall into Lava before End!
  { p: 0.58, pos: [LX, 18.0, LZ + 44], target: [LX, 5.0, LZ - 12] },
  { p: 0.63, pos: [LX, 16.0, LZ + 16], target: [LX, -4.0, LZ + 15.2] },
  { p: 0.68, pos: [LX, -5.8, LZ + 16], target: [LX, -10.0, LZ + 15.2] },
  // Stronghold: Inside Corridor -> Smooth pitch down -> Portal Descent
  { p: 0.695, pos: [0, 3.0, 10.0], target: [0, 2.2, -4] },
  { p: 0.74, pos: [0, 3.5, -0.8], target: [0, 1.0, -4] },
  { p: 0.77, pos: [0, 4.2, -4.0], target: [0, 0.65, -4.02] },
  { p: 0.80, pos: [0, 1.1, -4.0], target: [0, 0.2, -4.02] },
  // The End: Vast Void -> Ender Dragon -> Prize Monument
  { p: 0.82, pos: [0, 8.5, 22.0], target: [0, 5.5, 0] },
  { p: 0.89, pos: [0, 6.2, 11.5], target: [0, 5.0, 0] },
  { p: 0.97, pos: [0, 4.2, 6.2], target: [0, 2.6, 0] },
  { p: 1.00, pos: [0, 4.2, 6.2], target: [0, 2.6, 0] },
]

function sampleCamera(p: number, outPos: THREE.Vector3, outQuat: THREE.Quaternion) {
  const clamped = THREE.MathUtils.clamp(p, 0, 1)
  let i = 0
  while (i < CAMERA_KEYFRAMES.length - 2 && clamped > CAMERA_KEYFRAMES[i + 1].p) {
    i++
  }
  const a = CAMERA_KEYFRAMES[i]
  const b = CAMERA_KEYFRAMES[i + 1]
  const span = Math.max(0.0001, b.p - a.p)
  const t = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1)

  const posA = new THREE.Vector3(...a.pos)
  const posB = new THREE.Vector3(...b.pos)
  outPos.lerpVectors(posA, posB, t)

  const lookA = new THREE.Matrix4().lookAt(posA, new THREE.Vector3(...a.target), new THREE.Vector3(0, 1, 0))
  const lookB = new THREE.Matrix4().lookAt(posB, new THREE.Vector3(...b.target), new THREE.Vector3(0, 1, 0))
  const qA = new THREE.Quaternion().setFromRotationMatrix(lookA)
  const qB = new THREE.Quaternion().setFromRotationMatrix(lookB)
  outQuat.slerpQuaternions(qA, qB, t)
}

function OverworldDimension({ visible }: { visible: boolean }) {
  const { scene: plains } = useGLTF('/assets/minecraft/overworld_plains.glb')
  const { scene: portal } = useGLTF('/assets/minecraft/overworld_portal.glb')
  const portalSurfRef = useRef<THREE.Object3D | null>(null)
  const particlesRef = useRef<THREE.Points>(null)

  useEffect(() => {
    applyMcTexturesToScene(plains)
    applyMcTexturesToScene(portal)
    portal.traverse((o) => {
      if (o.name === 'PortalSurface') portalSurfRef.current = o
    })
  }, [plains, portal])

  const particleGeo = useMemo(() => {
    const count = 48
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4.5
      pos[i * 3 + 1] = 1.0 + Math.random() * 5.0
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.5
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (!visible) return
    const t = clock.getElapsedTime()
    const portalTex = getMcTexture('nether_portal.png', 32)
    portalTex.offset.y = Math.floor(t * 16) / 32
    if (portalSurfRef.current) {
      portalSurfRef.current.scale.z = 1 + Math.sin(t * 4) * 0.08
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = Math.sin(t * 0.4) * 0.15
    }
  })

  if (!visible) return null

  return (
    <group>
      <color attach="background" args={['#75AEE8']} />
      <fog attach="fog" args={['#75AEE8', 18, 48]} />
      <ambientLight intensity={0.85} color="#FFFDF5" />
      <directionalLight position={[12, 20, 14]} intensity={2.0} color="#FFF5DF" castShadow />
      <pointLight position={[0, 3.5, 1.5]} intensity={6} distance={9} color="#A855F7" />

      <primitive object={plains} />
      <primitive object={portal} />
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial size={0.14} color="#C084FC" transparent opacity={0.85} />
      </points>
    </group>
  )
}

const BUCKET_TEXTURES: Record<BlockKind, { file: string; emissive?: string; emissiveIntensity?: number }> = {
  netherrack: { file: 'netherrack.png' },
  basalt: { file: 'basalt_side.png' },
  blackstone: { file: 'blackstone.png' },
  soul_sand: { file: 'soul_sand.png' },
  nether_bricks: { file: 'nether_bricks.png' },
  glowstone: { file: 'glowstone.png', emissive: '#FFCA64', emissiveIntensity: 1.2 },
  crimson: { file: 'netherrack.png' },
  warped: { file: 'basalt_side.png' },
  lava_falls: { file: 'lava_still.png', emissive: '#FF5500', emissiveIntensity: 1.5 },
}

function buildTiledBoxesGeometry(
  items: { x: number; y: number; z: number; sx: number; sy: number; sz: number }[],
  blockUnit = 2.5
): THREE.BufferGeometry {
  const base = new THREE.BoxGeometry(1, 1, 1)
  const bPos = base.attributes.position as THREE.BufferAttribute
  const bNorm = base.attributes.normal as THREE.BufferAttribute
  const bUv = base.attributes.uv as THREE.BufferAttribute
  const bIdx = base.index!

  const vCount = bPos.count
  const iCount = bIdx.count
  const positions = new Float32Array(items.length * vCount * 3)
  const normals = new Float32Array(items.length * vCount * 3)
  const uvs = new Float32Array(items.length * vCount * 2)
  const indices = new Uint32Array(items.length * iCount)

  for (let bi = 0; bi < items.length; bi++) {
    const it = items[bi]
    const vOff = bi * vCount
    const iOff = bi * iCount

    for (let v = 0; v < vCount; v++) {
      const px = bPos.getX(v) * it.sx + it.x
      const py = bPos.getY(v) * it.sy + it.y
      const pz = bPos.getZ(v) * it.sz + it.z
      positions[(vOff + v) * 3] = px
      positions[(vOff + v) * 3 + 1] = py
      positions[(vOff + v) * 3 + 2] = pz

      const nx = bNorm.getX(v)
      const ny = bNorm.getY(v)
      const nz = bNorm.getZ(v)
      normals[(vOff + v) * 3] = nx
      normals[(vOff + v) * 3 + 1] = ny
      normals[(vOff + v) * 3 + 2] = nz

      const u = bUv.getX(v)
      const w = bUv.getY(v)
      if (Math.abs(nx) > 0.5) {
        uvs[(vOff + v) * 2] = u * (it.sz / blockUnit)
        uvs[(vOff + v) * 2 + 1] = w * (it.sy / blockUnit)
      } else if (Math.abs(ny) > 0.5) {
        uvs[(vOff + v) * 2] = u * (it.sx / blockUnit)
        uvs[(vOff + v) * 2 + 1] = w * (it.sz / blockUnit)
      } else {
        uvs[(vOff + v) * 2] = u * (it.sx / blockUnit)
        uvs[(vOff + v) * 2 + 1] = w * (it.sy / blockUnit)
      }
    }

    for (let idx = 0; idx < iCount; idx++) {
      indices[iOff + idx] = bIdx.getX(idx) + vOff
    }
  }

  base.dispose()
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geo.setIndex(new THREE.BufferAttribute(indices, 1))
  geo.computeBoundingSphere()
  return geo
}

function ProceduralBlockBatch({
  kind,
  items,
}: {
  kind: BlockKind
  items: { x: number; y: number; z: number; sx: number; sy: number; sz: number }[]
}) {
  const spec = BUCKET_TEXTURES[kind]
  const map = useMemo(() => getMcTexture(spec.file), [spec.file])
  const geometry = useMemo(() => buildTiledBoxesGeometry(items, 2.5), [items])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  if (items.length === 0) return null

  const tint = kind === 'crimson' ? '#991B1B' : kind === 'warped' ? '#0D9488' : '#FFFFFF'

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        map={map}
        color={tint}
        roughness={0.88}
        emissive={spec.emissive ?? '#000000'}
        emissiveMap={spec.emissive ? map : undefined}
        emissiveIntensity={spec.emissiveIntensity ?? 0}
      />
    </mesh>
  )
}

function NetherDimension({ visible }: { visible: boolean }) {
  const { scene: bastion } = useGLTF('/assets/minecraft/nether_bastion.glb')
  const lavaRef = useRef<THREE.Mesh>(null)

  const buckets = useMemo(() => generateProceduralNetherBlocks(NETHER_LAYOUT, 2027), [])
  const lavaTex = useMemo(() => getMcTexture('lava_still.png', 20, 190), [])

  useEffect(() => {
    applyMcTexturesToScene(bastion)
  }, [bastion])

  useFrame(({ clock }) => {
    if (!visible) return
    const t = clock.getElapsedTime()
    lavaTex.offset.y = Math.floor(t * 8) / 20
    if (lavaRef.current) {
      lavaRef.current.position.y = -4.0 + Math.sin(t * 1.4) * 0.06
    }
  })

  if (!visible) return null

  return (
    <group>
      <color attach="background" args={['#240806']} />
      <fog attach="fog" args={['#2E0A07', 95, 460]} />
      <ambientLight intensity={0.70} color="#FF9E70" />
      <hemisphereLight args={['#FF6B35', '#3B0D08', 0.95]} />
      <pointLight position={[AX, 26, AZ - 30]} intensity={110} distance={150} color="#FF6A1A" />
      <pointLight position={[FX, 30, FZ]} intensity={120} distance={160} color="#FF8833" />
      <pointLight position={[BX, 34, BZ + 30]} intensity={140} distance={170} color="#FFA94D" />
      <pointLight position={[LX, 22, LZ + 10]} intensity={120} distance={140} color="#FF5500" />

      {/* Procedurally generated Nether cavern chunks */}
      {(Object.keys(buckets) as BlockKind[]).map((kind) => (
        <ProceduralBlockBatch key={kind} kind={kind} items={buckets[kind]} />
      ))}

      {/* Massive 700x700 Procedural Lava Ocean */}
      <mesh ref={lavaRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.0, -40]}>
        <planeGeometry args={[700, 700]} />
        <meshStandardMaterial
          map={lavaTex}
          color="#FFB066"
          emissive="#FF4800"
          emissiveMap={lavaTex}
          emissiveIntensity={1.25}
          roughness={0.35}
        />
      </mesh>

      {/* Nearest Bastion Remnant */}
      <primitive object={bastion} position={[BX, 0, BZ]} />

      {/* Milestone 3: Bastion Architecture Lettering */}
      <VoxelText text="PROBLEM CATEGORIES" position={[BX, 25.0, BZ + 11.2]} blockSize={0.36} variant="gold" />

      {/* Milestone 4: Screening Results before Lava Plunge */}
      <VoxelText text="SCREENING RESULTS" position={[LX, 6.0, LZ - 4]} blockSize={0.34} variant="magma" />
      <VoxelText text="TEAMS ANNOUNCED" position={[LX, 3.4, LZ - 4]} blockSize={0.28} variant="blackstone" />
    </group>
  )
}

function StrongholdDimension({ visible }: { visible: boolean }) {
  const { scene: stronghold } = useGLTF('/assets/minecraft/stronghold.glb')
  const portalRef = useRef<THREE.Object3D | null>(null)

  useEffect(() => {
    applyMcTexturesToScene(stronghold)
    stronghold.traverse((o) => {
      if (o.name === 'EndPortalSurface') portalRef.current = o
    })
  }, [stronghold])

  useFrame(({ clock }) => {
    if (!visible || !portalRef.current) return
    portalRef.current.position.y = 0.65 + Math.sin(clock.getElapsedTime() * 2.5) * 0.02
  })

  if (!visible) return null

  return (
    <group>
      <color attach="background" args={['#090C10']} />
      <fog attach="fog" args={['#090C10', 8, 26]} />
      <ambientLight intensity={0.42} color="#94A3B8" />
      <pointLight position={[0, 4.2, 6]} intensity={14} distance={14} color="#FFB347" />
      <pointLight position={[0, 3.6, -4]} intensity={18} distance={14} color="#2DD4BF" />
      <primitive object={stronghold} />
    </group>
  )
}

function EndDimension({ visible }: { visible: boolean }) {
  const { scene: island } = useGLTF('/assets/minecraft/end_island.glb')
  const { scene: dragon, animations } = useGLTF('/assets/minecraft/ender_dragon.glb')
  const dragonGroupRef = useRef<THREE.Group>(null)
  const { actions } = useAnimations(animations, dragonGroupRef)

  useEffect(() => {
    applyMcTexturesToScene(island)
    const first = Object.values(actions)[0]
    if (first) {
      first.reset().fadeIn(0.2).play()
    }
  }, [island, actions])

  useFrame(({ clock }) => {
    if (!visible || !dragonGroupRef.current) return
    const t = clock.getElapsedTime() * 0.38
    const radius = 13.5
    const x = Math.cos(t) * radius
    const z = Math.sin(t) * radius
    const y = 10.5 + Math.sin(t * 2.0) * 1.4
    dragonGroupRef.current.position.set(x, y, z)
    dragonGroupRef.current.rotation.set(0, -t, Math.sin(t * 2.0) * 0.14)
  })

  if (!visible) return null

  return (
    <group>
      <color attach="background" args={['#08040E']} />
      <fog attach="fog" args={['#0C0616', 18, 54]} />
      <ambientLight intensity={0.55} color="#C4B5FD" />
      <directionalLight position={[14, 22, 12]} intensity={1.5} color="#E9D5FF" />
      <pointLight position={[0, 4, 0]} intensity={16} distance={24} color="#A855F7" />

      <primitive object={island} />

      <group ref={dragonGroupRef} scale={1.15}>
        <primitive object={dragon} />
      </group>

      <VoxelText text="FEBRUARY 27" position={[0, 8.2, -4]} blockSize={0.22} variant="gold" />
      <VoxelText text="THE FINAL BATTLE" position={[0, 6.5, -4]} blockSize={0.22} variant="quartz" />
      <VoxelText text="SURVIVE THE END" position={[0, 4.0, -1]} blockSize={0.14} variant="magma" />
    </group>
  )
}

function SceneDirector({
  progressRef,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>
  reducedMotion: boolean
}) {
  const { camera } = useThree()
  const smoothP = useRef(0)
  const [dim, setDim] = useState<'overworld' | 'nether' | 'stronghold' | 'end'>('overworld')
  const dimRef = useRef<'overworld' | 'nether' | 'stronghold' | 'end'>('overworld')
  const desiredPos = useMemo(() => new THREE.Vector3(), [])
  const desiredQuat = useMemo(() => new THREE.Quaternion(), [])

  useFrame(() => {
    const targetP = progressRef.current
    smoothP.current = reducedMotion
      ? targetP
      : THREE.MathUtils.lerp(smoothP.current, targetP, 0.12)

    const p = smoothP.current
    const nextDim: 'overworld' | 'nether' | 'stronghold' | 'end' =
      p < 0.14 ? 'overworld' : p < 0.685 ? 'nether' : p < 0.81 ? 'stronghold' : 'end'
    if (nextDim !== dimRef.current) {
      dimRef.current = nextDim
      setDim(nextDim)
    }

    sampleCamera(p, desiredPos, desiredQuat)
    camera.position.copy(desiredPos)
    camera.quaternion.copy(desiredQuat)
  })

  return (
    <Suspense fallback={null}>
      <OverworldDimension visible={dim === 'overworld'} />
      <NetherDimension visible={dim === 'nether'} />
      <StrongholdDimension visible={dim === 'stronghold'} />
      <EndDimension visible={dim === 'end'} />
    </Suspense>
  )
}

export function MinecraftCanvas({
  progressRef,
  reducedMotion,
  isMobile,
}: MinecraftCanvasProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ fov: 48, near: 0.1, far: 650, position: [0, 3.8, 15.5] }}
        shadows
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <SceneDirector progressRef={progressRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}

useGLTF.preload('/assets/minecraft/overworld_plains.glb')
useGLTF.preload('/assets/minecraft/overworld_portal.glb')
useGLTF.preload('/assets/minecraft/nether_bastion.glb')
useGLTF.preload('/assets/minecraft/stronghold.glb')
useGLTF.preload('/assets/minecraft/end_island.glb')
useGLTF.preload('/assets/minecraft/ender_dragon.glb')

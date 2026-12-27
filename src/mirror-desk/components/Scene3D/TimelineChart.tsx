import { Html, useGLTF, useTexture } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { EVENT_DATA, type MilestoneData } from '../../data/eventData'
import type { MirrorDeskState } from '../../timeline/scrollTimeline'

function createInkOverlayTexture(): THREE.CanvasTexture {
  const w = 1536
  const h = 960
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  ctx.clearRect(0, 0, w, h)

  const edgeGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.6)
  edgeGrad.addColorStop(0, 'rgba(0,0,0,0)')
  edgeGrad.addColorStop(1, 'rgba(40, 22, 10, 0.42)')
  ctx.fillStyle = edgeGrad
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(72, 42, 18, 0.78)'
  ctx.lineWidth = 6
  ctx.strokeRect(32, 32, w - 64, h - 64)
  ctx.strokeStyle = 'rgba(98, 60, 28, 0.6)'
  ctx.lineWidth = 2
  ctx.strokeRect(46, 46, w - 92, h - 92)

  const toCanvas = (wx: number, wz: number): [number, number] => [
    ((wx + 6.75) / 13.5) * w,
    ((wz - 0.9 + 4.1) / 8.2) * h,
  ]
  const pts = EVENT_DATA.milestones.map((m) => toCanvas(m.position[0], m.position[2]))

  ctx.strokeStyle = 'rgba(130, 38, 16, 0.86)'
  ctx.lineWidth = 6
  ctx.setLineDash([18, 14])
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  ctx.bezierCurveTo(pts[0][0] + 150, pts[0][1] - 180, pts[1][0] - 150, pts[1][1] + 90, pts[1][0], pts[1][1])
  ctx.bezierCurveTo(pts[1][0] + 170, pts[1][1] - 40, pts[2][0] - 160, pts[2][1] - 150, pts[2][0], pts[2][1])
  ctx.bezierCurveTo(pts[2][0] + 150, pts[2][1] + 40, pts[3][0] - 160, pts[3][1] + 170, pts[3][0], pts[3][1])
  ctx.stroke()
  ctx.setLineDash([])

  pts.forEach(([px, py]) => {
    ctx.fillStyle = 'rgba(130, 38, 16, 0.22)'
    ctx.beginPath()
    ctx.arc(px, py, 28, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = 'rgba(95, 28, 12, 0.85)'
    ctx.lineWidth = 3.5
    ctx.beginPath()
    ctx.arc(px, py, 28, 0, Math.PI * 2)
    ctx.stroke()
  })

  ctx.fillStyle = 'rgba(245, 230, 200, 0.92)'
  ctx.font = 'bold 36px Cinzel, Georgia, serif'
  ctx.fillText('NAVONMESH — EXPEDITION CHART', 80, 108)
  ctx.fillStyle = 'rgba(235, 212, 176, 0.85)'
  ctx.font = 'italic 20px "IM Fell English", Georgia, serif'
  ctx.fillText('24-Hour College Hackathon • Timeline & Checkpoints', 80, 138)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function MilestoneOnPaperText({
  milestone,
  visible,
}: {
  milestone: MilestoneData
  visible: boolean
}) {
  if (!visible) return null

  return (
    <group position={milestone.position}>
      <Html
        transform
        position={[0.72, 0.02, 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={0.14}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <div
          className="w-[420px] text-[#FFF4DE] drop-shadow-[0_2px_6px_rgba(18,8,4,0.85)]"
          style={{ fontFamily: 'var(--font-carto-serif)' }}
        >
          <div className="flex items-center gap-2 border-b border-[#FCD34D]/45 pb-1">
            <span
              className="text-xs font-bold tracking-widest text-[#FBBF24]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              CHECKPOINT {milestone.number}
            </span>
            <span className="text-[#FDE6C4]/60">•</span>
            <span
              className="text-xs font-bold text-[#FDE6C4]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              {milestone.date}
            </span>
          </div>
          <h3
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#FFF9EE]"
            style={{ fontFamily: 'var(--font-carto-display)' }}
          >
            {milestone.title}
          </h3>
          <p className="mt-1 text-base leading-snug text-[#F5E6C8]">
            {milestone.subtitle}
          </p>
          {milestone.selectedTeams && (
            <div className="mt-2 border-t border-dashed border-[#FCD34D]/40 pt-1.5">
              <div
                className="text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]"
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                Selected Teams:
              </div>
              <div className="mt-0.5 grid grid-cols-2 gap-x-2 text-sm italic text-[#FFF4DE]">
                {milestone.selectedTeams.map((team) => (
                  <span key={team}>— {team}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Html>
    </group>
  )
}

/**
 * Blender-sculpted curled old-paper chart (.glb) with real CC0 paper PBR textures
 * and Blender-sculpted desk props (leather journal, mug, compass).
 */
export function TimelineChart({
  uiState,
}: {
  uiState: MirrorDeskState
}) {
  const groupRef = useRef<THREE.Group>(null)
  const { scene: chartModel } = useGLTF('/models/curled_chart.glb')
  const { scene: propsModel } = useGLTF('/models/desk_props.glb')

  const paperTextures = useTexture({
    map: '/textures/paper_diff.jpg',
    normalMap: '/textures/paper_nor.jpg',
    roughnessMap: '/textures/paper_rough.jpg',
  })

  useEffect(() => {
    for (const tex of Object.values(paperTextures)) {
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(2, 1.3)
      tex.anisotropy = 8
    }
    paperTextures.map.colorSpace = THREE.SRGBColorSpace
  }, [paperTextures])

  useEffect(() => {
    chartModel.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
        mesh.material = new THREE.MeshStandardMaterial({
          map: paperTextures.map,
          normalMap: paperTextures.normalMap,
          roughnessMap: paperTextures.roughnessMap,
          color: '#C9A87C',
          normalScale: new THREE.Vector2(1.4, 1.4),
          roughness: 0.95,
          metalness: 0.01,
          side: THREE.DoubleSide,
        })
      }
    })
  }, [chartModel, paperTextures])

  useEffect(() => {
    propsModel.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
  }, [propsModel])

  const inkOverlay = useMemo(() => createInkOverlayTexture(), [])

  // Only show mirror-world chart & props after passing through the magnifying glass
  const inMirrorWorld = uiState.mirrorFactor >= 0.5
  const showMilestoneText = inMirrorWorld && uiState.scene === 5 && uiState.travelSpeed < 0.35

  return (
    <group ref={groupRef} position={[0, 0.01, 0]} visible={inMirrorWorld}>
      {/* Curled Old-Paper Chart Mesh from Blender */}
      <primitive object={chartModel} position={[0, 0, 0.9]} />

      {/* Inked Route Overlay on the Flat Central Map Surface */}
      <mesh
        position={[0, 0.032, 0.9]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[11.2, 7.6]} />
        <meshStandardMaterial
          map={inkOverlay}
          transparent
          roughness={0.95}
          depthWrite={false}
        />
      </mesh>

      {EVENT_DATA.milestones.map((m, idx) => (
        <MilestoneOnPaperText
          key={m.id}
          milestone={m}
          visible={showMilestoneText && uiState.activeMilestoneIndex === idx}
        />
      ))}

      {/* Blender-Sculpted Desk Props (Journal, Mug, Compass) */}
      <primitive object={propsModel} position={[0, 0, 0]} />
    </group>
  )
}

useGLTF.preload('/models/curled_chart.glb')
useGLTF.preload('/models/desk_props.glb')

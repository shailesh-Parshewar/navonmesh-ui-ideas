import { EVENT_DATA } from '../data/eventData'

export interface MirrorDeskState {
  progress: number
  scene: number
  cameraPos: [number, number, number]
  cameraTarget: [number, number, number]
  fov: number
  lensDistortion: number
  travelSpeed: number
  cloudOpacity: number
  cloudScale: number
  mirrorFactor: number
  chartOpacity: number
  activeMilestoneIndex: number
  boardVisible: boolean
  posterOpacity: number
  categoriesOpacity: number
  contactOpacity: number
}

export const SCENE_JUMP_PROGRESS = {
  top: 0,
  timeline: 0.33,
  prizes: 0.825,
  problems: 0.895,
  contact: 0.965,
} as const

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
}

/**
 * Evaluates the 9-scene Mirror Desk experience from normalized scroll progress [0..1].
 * - Milestones use near-perpendicular camera framing so on-paper text stays horizontally aligned.
 * - Long travel segments between milestones with travelSpeed for paper-motion feedback.
 * - Wide zoom-out + deliberately slowed transition before facing the wall noticeboard dead-on.
 */
export function evaluateMirrorDeskTimeline(rawProgress: number): MirrorDeskState {
  const p = clamp01(rawProgress)

  let scene = 1
  if (p >= 0.03 && p < 0.17) scene = 2
  else if (p >= 0.17 && p < 0.27) scene = 3
  else if (p >= 0.27 && p < 0.35) scene = 4
  else if (p >= 0.35 && p < 0.68) scene = 5
  else if (p >= 0.68 && p < 0.80) scene = 6
  else if (p >= 0.80 && p < 0.865) scene = 7
  else if (p >= 0.865 && p < 0.935) scene = 8
  else if (p >= 0.935) scene = 9

  const posOpening: [number, number, number] = [-9.0, 7.6, -0.35]
  const posLensClose: [number, number, number] = [-9.0, 0.14, -1.16]
  const posChartOverview: [number, number, number] = [0, 9.6, 2.8]
  const posWideZoomOut: [number, number, number] = [0, 11.4, 7.2]
  const posWallBoard: [number, number, number] = [0, 3.55, -2.55]
  const posWallPullback: [number, number, number] = [0, 3.55, -2.15]

  const tgtGlass: [number, number, number] = [-9.0, 0, -1.2]
  const tgtChart: [number, number, number] = [0, 0, 0.9]
  const tgtWall: [number, number, number] = [0, 3.55, -5.705]

  let cameraPos: [number, number, number] = posOpening
  let cameraTarget: [number, number, number] = tgtGlass
  let fov = 44
  let travelSpeed = 0

  // Scene 1 -> 2: Zoom all the way into and through the magnifying glass lens
  if (p < 0.18) {
    const t = smoothstep(0.0, 0.18, p)
    const accel = t * (0.4 + 0.6 * t)
    cameraPos = lerpVec3(posOpening, posLensClose, accel)
    cameraTarget = tgtGlass
    fov = lerp(44, 68, accel)
  }
  // Scene 3: Emerge from the magnifying glass into the mirror world and glide to the chart beside it
  else if (p < 0.29) {
    const t = smoothstep(0.18, 0.29, p)
    cameraPos = lerpVec3(posLensClose, posChartOverview, t)
    cameraTarget = lerpVec3(tgtGlass, tgtChart, t)
    fov = lerp(68, 46, t)
  }
  // Scene 4: Full chart overview
  else if (p < 0.35) {
    cameraPos = posChartOverview
    cameraTarget = tgtChart
    fov = 46
  }
  // Scene 5: Long travel between milestones + perpendicular dwell over on-paper text
  else if (p < 0.68) {
    const ms = EVENT_DATA.milestones
    const span = 0.33 / ms.length // 0.0825 per milestone
    const localTotal = (p - 0.35) / span
    const idx = Math.min(ms.length - 1, Math.floor(localTotal))
    const segT = localTotal - idx

    const mCurr = ms[idx]
    const mNext = ms[Math.min(ms.length - 1, idx + 1)]

    // Center camera directly over the on-paper text block at [mx + 0.72, 0.04, mz + 0.02]
    const focusCurr: [number, number, number] = [
      mCurr.position[0] + 0.72,
      0.04,
      mCurr.position[2] + 0.02,
    ]
    const zoomPosCurr: [number, number, number] = [
      focusCurr[0],
      2.55,
      focusCurr[2] + 0.22,
    ]

    if (idx === 0 && segT < 0.24) {
      const t = smoothstep(0, 0.24, segT)
      cameraPos = lerpVec3(posChartOverview, zoomPosCurr, t)
      cameraTarget = lerpVec3(tgtChart, focusCurr, t)
      fov = lerp(46, 40, t)
      travelSpeed = Math.sin(t * Math.PI) * 0.6
    } else if (segT > 0.56 && idx < ms.length - 1) {
      // Extended travel phase across the giant rough paper
      const t = smoothstep(0.56, 1.0, segT)
      const focusNext: [number, number, number] = [
        mNext.position[0] + 0.72,
        0.04,
        mNext.position[2] + 0.02,
      ]
      const zoomPosNext: [number, number, number] = [
        focusNext[0],
        2.55,
        focusNext[2] + 0.22,
      ]
      const arcLift = Math.sin(t * Math.PI) * 2.1
      const basePos = lerpVec3(zoomPosCurr, zoomPosNext, t)
      cameraPos = [basePos[0], basePos[1] + arcLift, basePos[2] + arcLift * 0.2]
      cameraTarget = lerpVec3(focusCurr, focusNext, t)
      travelSpeed = Math.sin(t * Math.PI)
      fov = lerp(40, 50, travelSpeed)
    } else {
      cameraPos = zoomPosCurr
      cameraTarget = focusCurr
      fov = 40
    }
  }
  // Scene 6: Wide zoom-out first, then deliberately slowed tilt-up to wall noticeboard
  else if (p < 0.80) {
    const t = smoothstep(0.68, 0.80, p)
    const last = EVENT_DATA.milestones[3]
    const lastFocus: [number, number, number] = [last.position[0] + 0.72, 0.04, last.position[2] + 0.02]
    const lastPos: [number, number, number] = [lastFocus[0], 2.55, lastFocus[2] + 0.22]

    if (t < 0.42) {
      // Phase 1: Zoom way out so entire chart & desk are visible
      const t1 = smoothstep(0, 0.42, t)
      cameraPos = lerpVec3(lastPos, posWideZoomOut, t1)
      cameraTarget = lerpVec3(lastFocus, tgtChart, t1)
      fov = lerp(40, 48, t1)
    } else {
      // Phase 2: Deliberately slowed glide to perpendicular wall view
      const t2 = smoothstep(0.42, 1.0, t)
      cameraPos = lerpVec3(posWideZoomOut, posWallBoard, t2)
      cameraTarget = lerpVec3(tgtChart, tgtWall, t2)
      fov = lerp(48, 42, t2)
    }
  }
  // Scene 7 & 8: Stationary perpendicular view of noticeboard
  else if (p < 0.935) {
    cameraPos = posWallBoard
    cameraTarget = tgtWall
    fov = 42
  }
  // Scene 9: Gentle pullback
  else {
    const t = smoothstep(0.935, 1.0, p)
    cameraPos = lerpVec3(posWallBoard, posWallPullback, t)
    cameraTarget = tgtWall
    fov = lerp(42, 44, t)
  }

  const lensDistortion = smoothstep(0.02, 0.16, p) * (1 - smoothstep(0.18, 0.23, p))
  const cloudOpacity = 0
  const cloudScale = 1

  // Flip to mirror world right as the camera passes through the lens (p ~ 0.175)
  const mirrorFactor = smoothstep(0.165, 0.19, p)
  const chartOpacity = smoothstep(0.18, 0.24, p)

  let activeMilestoneIndex = -1
  if (p >= 0.36 && p < 0.68) {
    const span = 0.33 / EVENT_DATA.milestones.length
    const localTotal = (p - 0.35) / span
    activeMilestoneIndex = Math.min(EVENT_DATA.milestones.length - 1, Math.floor(localTotal))
  }

  const boardVisible = p >= 0.75
  const posterOpacity = clamp01(
    Math.min(smoothstep(0.79, 0.815, p), 1 - smoothstep(0.85, 0.87, p)),
  )
  const categoriesOpacity = clamp01(
    Math.min(smoothstep(0.865, 0.885, p), 1 - smoothstep(0.92, 0.94, p)),
  )
  const contactOpacity = smoothstep(0.935, 0.96, p)

  return {
    progress: p,
    scene,
    cameraPos,
    cameraTarget,
    fov,
    lensDistortion,
    travelSpeed,
    cloudOpacity,
    cloudScale,
    mirrorFactor,
    chartOpacity,
    activeMilestoneIndex,
    boardVisible,
    posterOpacity,
    categoriesOpacity,
    contactOpacity,
  }
}

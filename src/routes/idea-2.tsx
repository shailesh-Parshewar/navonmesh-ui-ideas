import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MirrorDeskCanvas } from '../mirror-desk/components/MirrorDeskCanvas'
import { MirrorDeskHUD } from '../mirror-desk/components/MirrorDeskHUD'
import { StaticFallback } from '../mirror-desk/components/StaticFallback'
import {
  evaluateMirrorDeskTimeline,
  type MirrorDeskState,
} from '../mirror-desk/timeline/scrollTimeline'

gsap.registerPlugin(ScrollTrigger)

export const Route = createFileRoute('/idea-2')({
  component: IdeaTwoMirrorDesk,
})

// All milestone & noticeboard checkpoints where fast scrolls ease-in to a stop
// and cancel excess pending scroll so no page or milestone can be skipped.
const CHECKPOINT_CENTERS = [0.39, 0.472, 0.555, 0.638, 0.825, 0.895, 0.965]

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

function IdeaTwoMirrorDesk() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const initialState = evaluateMirrorDeskTimeline(0)
  const stateRef = useRef<MirrorDeskState>(initialState)
  const [uiState, setUiState] = useState<MirrorDeskState>(initialState)
  const [useFallback, setUseFallback] = useState(false)

  const targetProgressRef = useRef(0)
  const smoothProgressRef = useRef(0)
  const clearedCheckpointRef = useRef<number | null>(null)
  const lockUntilRef = useRef(0)
  const jumpingUntilRef = useRef(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !hasWebGL()) {
      setUseFallback(true)
      return
    }

    const trigger = ScrollTrigger.create({
      trigger: scrollContainerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        // Ignore scroll updates during the brief lock after cancelling excess scroll
        if (performance.now() < lockUntilRef.current) return
        targetProgressRef.current = self.progress
      },
    })

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const isMobile = window.innerWidth < 768
      const current = smoothProgressRef.current
      const target = targetProgressRef.current
      const delta = target - current

      if (Math.abs(delta) > 0.0001) {
        const dir = Math.sign(delta)
        const isJumping = now < jumpingUntilRef.current

        // Find the nearest checkpoint ahead in the scroll direction (unless already cleared)
        let blockingCheckpoint: number | null = null
        if (!isJumping) {
          for (const cp of CHECKPOINT_CENTERS) {
            if (clearedCheckpointRef.current === cp) continue
            const distAhead = (cp - current) * dir
            const targetPast = (target - cp) * dir
            if (distAhead > -0.004 && targetPast > 0.004) {
              blockingCheckpoint = cp
              break
            }
          }
          // If scrolling backward, check in reverse order
          if (dir < 0) {
            blockingCheckpoint = null
            for (let i = CHECKPOINT_CENTERS.length - 1; i >= 0; i--) {
              const cp = CHECKPOINT_CENTERS[i]
              if (clearedCheckpointRef.current === cp) continue
              const distAhead = (cp - current) * dir
              const targetPast = (target - cp) * dir
              if (distAhead > -0.004 && targetPast > 0.004) {
                blockingCheckpoint = cp
                break
              }
            }
          }
        }

        // Clear the previous checkpoint latch once the user moves away from it
        if (
          clearedCheckpointRef.current !== null &&
          Math.abs(current - clearedCheckpointRef.current) > 0.03
        ) {
          clearedCheckpointRef.current = null
        }

        const baseRate = isMobile ? 4.6 : 6.8
        let nextP = current + delta * Math.min(1, baseRate * dt)

        if (blockingCheckpoint !== null) {
          const distToCp = Math.abs(blockingCheckpoint - current)
          // Ease-in deceleration as we approach the blocking checkpoint
          const brakeZone = 0.055
          if (distToCp < brakeZone) {
            const t = Math.max(0.08, distToCp / brakeZone) // 1 -> 0.08
            const easedFactor = t * t // quadratic ease-in slowdown
            const maxStep = (isMobile ? 0.009 : 0.013) * easedFactor + 0.0004
            const rawStep = nextP - current
            if (Math.abs(rawStep) > maxStep) {
              nextP = current + dir * maxStep
            }
          }

          // Cancel remaining scroll completely once we reach the checkpoint
          const crossed = (nextP - blockingCheckpoint) * dir >= -0.0015
          if (crossed) {
            nextP = blockingCheckpoint
            targetProgressRef.current = blockingCheckpoint
            clearedCheckpointRef.current = blockingCheckpoint
            lockUntilRef.current = now + 260

            const el = scrollContainerRef.current
            if (el) {
              const maxScroll = el.scrollHeight - window.innerHeight
              window.scrollTo({
                top: blockingCheckpoint * maxScroll,
                behavior: 'instant' as ScrollBehavior,
              })
            }
          }
        }

        smoothProgressRef.current = nextP
        const nextState = evaluateMirrorDeskTimeline(nextP)
        stateRef.current = nextState
        setUiState(nextState)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      trigger.kill()
    }
  }, [])

  const handleJumpTo = useCallback((targetProgress: number) => {
    const el = scrollContainerRef.current
    if (!el) return
    clearedCheckpointRef.current = null
    jumpingUntilRef.current = performance.now() + 1400
    const maxScroll = el.scrollHeight - window.innerHeight
    window.scrollTo({
      top: Math.max(0, Math.min(maxScroll, targetProgress * maxScroll)),
      behavior: 'smooth',
    })
  }, [])

  if (useFallback) {
    return <StaticFallback />
  }

  return (
    <div ref={scrollContainerRef} className="relative h-[2800vh] bg-[#191026] md:h-[2000vh]">
      <MirrorDeskCanvas stateRef={stateRef} uiState={uiState} onJumpTo={handleJumpTo} />
      <MirrorDeskHUD uiState={uiState} onJumpTo={handleJumpTo} />
    </div>
  )
}

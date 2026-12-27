import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { CinematicState } from '../desert/components/DesertScene'
import {
  ChallengesSection,
  ContactSection,
  HackathonDaySection,
  HeroSection,
  MissionHUD,
  MissionSection,
  PrizeRevealSection,
  TimelineSection,
} from '../desert/components/DesertStages'

gsap.registerPlugin(ScrollTrigger)

const LazyDesertScene = lazy(() =>
  import('../desert/components/DesertScene').then((m) => ({ default: m.DesertScene })),
)

export const Route = createFileRoute('/idea-4')({
  component: IdeaFourDesert,
})

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

function IdeaFourDesert() {
  const rootRef = useRef<HTMLDivElement>(null)
  const cinematicRef = useRef<CinematicState>({
    phase: 0,
    active: false,
    completed: false,
  })
  const cinematicTweenRef = useRef<gsap.core.Tween | null>(null)

  const [hud, setHud] = useState({ stage: 1, progress: 0 })
  const [cinematicCompleted, setCinematicCompleted] = useState(false)
  const [enable3D, setEnable3D] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnable3D(!reduced && hasWebGL())
    if (reduced) setCinematicCompleted(true)
  }, [])

  // System C: Autonomous ~11s Shai-Hulud sequence (independent of scroll!)
  const playCinematicSequence = useCallback(() => {
    cinematicTweenRef.current?.kill()
    cinematicRef.current.phase = 0
    cinematicRef.current.active = true
    cinematicRef.current.completed = false
    setCinematicCompleted(false)

    cinematicTweenRef.current = gsap.to(cinematicRef.current, {
      phase: 1,
      duration: 11,
      ease: 'none',
      onComplete: () => {
        cinematicRef.current.active = false
        cinematicRef.current.completed = true
        setCinematicCompleted(true)
      },
    })
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      // System B: Scroll-triggered HTML animations only (camera & 3D scene stay fixed)
      gsap.from('.desert-hero-fade', {
        opacity: 0,
        y: 24,
        duration: 1.0,
        ease: 'power3.out',
      })

      gsap.utils.toArray<HTMLElement>('.desert-fade').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      // Trigger the autonomous Shai-Hulud sequence ONCE when reaching Hackathon Day
      ScrollTrigger.create({
        trigger: '#sec-trial-day',
        start: 'top 65%',
        once: true,
        onEnter: () => {
          if (!cinematicRef.current.active && !cinematicRef.current.completed) {
            playCinematicSequence()
          }
        },
      })

      // HUD stage & scroll progress tracker only
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress
          let stage = 1
          if (p >= 0.14 && p < 0.3) stage = 2
          else if (p >= 0.3 && p < 0.48) stage = 3
          else if (p >= 0.48 && p < 0.64) stage = 4
          else if (p >= 0.64 && p < 0.78) stage = 5
          else if (p >= 0.78 && p < 0.9) stage = 6
          else if (p >= 0.9) stage = 7

          setHud((prev) =>
            prev.stage === stage && Math.abs(prev.progress - p) < 0.015
              ? prev
              : { stage, progress: p },
          )
        },
      })
    }, rootRef)

    return () => {
      cinematicTweenRef.current?.kill()
      ctx.revert()
    }
  }, [playCinematicSequence])

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#171611] text-[#F1E4C5]">
      {/* Layer 1: Persistent Fixed-Camera 3D Desert & Thumper */}
      {enable3D && (
        <Suspense fallback={null}>
          <LazyDesertScene cinematicRef={cinematicRef} />
        </Suspense>
      )}

      <MissionHUD activeStage={hud.stage} progress={hud.progress} />

      {/* Layer 2: Editorial HTML Content */}
      <HeroSection />
      <MissionSection />
      <ChallengesSection />
      <TimelineSection />
      <HackathonDaySection
        cinematicCompleted={cinematicCompleted}
        onReplay={playCinematicSequence}
      />
      <PrizeRevealSection visible={cinematicCompleted} />
      <ContactSection />
    </div>
  )
}

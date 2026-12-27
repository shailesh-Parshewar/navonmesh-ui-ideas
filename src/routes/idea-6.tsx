import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, Compass, Mail, Sparkles } from 'lucide-react'
import { MinecraftCanvas } from '../minecraft/components/MinecraftCanvas'
import { MINECRAFT_DATA } from '../minecraft/data/minecraftData'

gsap.registerPlugin(ScrollTrigger)

export const Route = createFileRoute('/idea-6')({
  component: IdeaSixMinecraft,
})

function IdeaSixMinecraft() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)

  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [webglSupported, setWebglSupported] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onMq)

    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2') || c.getContext('webgl')
      if (!gl) setWebglSupported(false)
    } catch {
      setWebglSupported(false)
    }

    return () => {
      mq.removeEventListener('change', onMq)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  // Title entrance from above viewport -> center (camera stationary)
  useEffect(() => {
    if (!titleRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: -160, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.25, ease: 'power3.out', delay: 0.15 }
      )
    })
    return () => ctx.revert()
  }, [reducedMotion])

  // Master GSAP ScrollTrigger driving camera & transitions
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
        onUpdate: (self) => {
          progressRef.current = self.progress
          setProgress(self.progress)
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const jumpTo = (targetProgress: number) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    window.scrollTo({
      top: targetProgress * maxScroll,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  // Transition overlays
  const portalMask =
    progress > 0.115 && progress < 0.165
      ? Math.sin(((progress - 0.115) / 0.05) * Math.PI)
      : 0

  const respawnMask =
    progress > 0.24 && progress < 0.295
      ? Math.sin(((progress - 0.24) / 0.055) * Math.PI)
      : 0

  const lavaEndMask =
    progress > 0.655 && progress < 0.70
      ? Math.sin(((progress - 0.655) / 0.045) * Math.PI)
      : 0

  const endPortalMask =
    progress > 0.785 && progress < 0.83
      ? Math.sin(((progress - 0.785) / 0.045) * Math.PI)
      : 0

  // Active stage visibility windows
  const showTitle = progress < 0.065
  const showRegOpen = progress >= 0.17 && progress < 0.255
  const showRegClose = progress >= 0.31 && progress < 0.41
  const showCategories = progress >= 0.43 && progress < 0.55
  const showScreening = progress >= 0.57 && progress < 0.66
  const showStronghold = progress >= 0.70 && progress < 0.785
  const showFinalBattle = progress >= 0.835 && progress < 0.925
  const showReward = progress >= 0.93

  return (
    <div ref={containerRef} className="relative h-[850vh] bg-[#0B0E14] text-stone-100">
      {/* Persistent 3D Canvas */}
      {webglSupported ? (
        <MinecraftCanvas
          progressRef={progressRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      ) : (
        <div className="fixed inset-0 z-0 flex items-center justify-center bg-gradient-to-b from-[#1a132b] via-[#26110e] to-[#08040e] p-6 text-center">
          <p className="font-mono text-sm text-stone-300">
            WebGL unavailable — displaying accessible hackathon schedule below.
          </p>
        </div>
      )}

      {/* Top HUD Navigation */}
      <header className="fixed top-3 left-3 right-3 z-40 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 border-2 border-stone-700 bg-stone-950/85 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex items-center gap-1 border border-emerald-500/50 bg-emerald-950/70 px-2 py-1 font-mono text-xs font-bold text-emerald-300 hover:bg-emerald-900/80"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            HUB
          </Link>
          <span className="font-mono text-xs font-bold tracking-widest text-amber-300">
            NAVONMESH // VOXEL EDITION
          </span>
        </div>

        <nav className="hidden flex-wrap items-center gap-1 lg:flex" aria-label="Dimension jumps">
          {MINECRAFT_DATA.stages.map((st) => {
            const active = Math.abs(progress - st.progress) < 0.08
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpTo(st.progress)}
                className={`border px-2 py-1 font-mono text-[11px] font-bold transition-colors ${
                  active
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-stone-700 bg-stone-900/80 text-stone-300 hover:border-stone-500'
                }`}
              >
                {st.label}
              </button>
            )
          })}
        </nav>

        <a
          href={MINECRAFT_DATA.contact.registrationUrl}
          onClick={(e) => {
            e.preventDefault()
            jumpTo(0.97)
          }}
          className="border border-emerald-400 bg-emerald-600 px-3 py-1 font-mono text-xs font-bold text-white hover:bg-emerald-500"
        >
          REGISTER
        </a>
      </header>

      {/* Transition Masks */}
      {portalMask > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            opacity: portalMask,
            background:
              'radial-gradient(circle, rgba(168,85,247,0.95) 0%, rgba(88,28,135,0.98) 70%, #1e0536 100%)',
          }}
        />
      )}

      {/* Dark Tilted Polygonal Respawn Overlay */}
      {respawnMask > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-stone-950/90"
          style={{ opacity: respawnMask }}
        >
          <div
            className="h-[160vh] w-[160vw] bg-[#140706]"
            style={{
              transform: `rotate(-12deg) translateY(${(1 - respawnMask) * 40}%)`,
              clipPath: 'polygon(0 8%, 100% 0%, 96% 92%, 4% 100%)',
            }}
          />
        </div>
      )}

      {lavaEndMask > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-t from-orange-600 via-red-800 to-stone-950"
          style={{ opacity: lavaEndMask }}
        />
      )}

      {endPortalMask > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-b from-teal-950 via-[#08040e] to-purple-950"
          style={{ opacity: endPortalMask }}
        />
      )}

      {/* Fixed Viewport Stage Overlays */}
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-4">
        {/* 1. OVERWORLD TITLE */}
        {showTitle && (
          <div
            ref={titleRef}
            className="text-center transition-opacity duration-300"
            style={{ opacity: Math.max(0, 1 - progress / 0.055) }}
          >
            <p className="font-mono text-xs font-bold tracking-[0.3em] text-emerald-200 drop-shadow-[2px_2px_0_#000]">
              OVERWORLD // PORTAL ENTRY
            </p>
            <h1
              className="mt-2 font-['Anton'] text-6xl tracking-[0.12em] text-stone-100 sm:text-8xl"
              style={{
                textShadow: '0 6px 0 #1c1917, 0 12px 24px rgba(0,0,0,0.75)',
              }}
            >
              {MINECRAFT_DATA.title}
            </h1>
            <p className="mt-3 font-mono text-sm font-bold text-amber-300 drop-shadow-[2px_2px_0_#000]">
              {MINECRAFT_DATA.tagline}
            </p>
            <p className="mt-6 animate-bounce font-mono text-xs font-bold text-white/85 drop-shadow-[1px_1px_0_#000]">
              ▼ SCROLL TO ENTER THE NETHER PORTAL
            </p>
          </div>
        )}

        {/* 2. NETHER MILESTONE 1: REGISTRATION OPEN (Minecraft Death Screen style) */}
        {showRegOpen && (
          <div className="pointer-events-auto fixed inset-0 z-20 flex flex-col items-center justify-center bg-red-900/55 px-4 text-center backdrop-blur-[1px]">
            <h2
              className="font-['Anton'] text-5xl tracking-wider text-white sm:text-7xl"
              style={{ textShadow: '0 4px 0 #3f3f46, 0 8px 18px rgba(0,0,0,0.65)' }}
            >
              {MINECRAFT_DATA.milestones.regOpen.headline}!
            </h2>
            <p
              className="mt-3 font-mono text-sm font-bold text-stone-100 sm:text-base"
              style={{ textShadow: '0 2px 0 #18181b' }}
            >
              {MINECRAFT_DATA.milestones.regOpen.date} — {MINECRAFT_DATA.milestones.regOpen.detail}
            </p>
            <p
              className="mt-2 font-mono text-xs font-bold text-amber-300"
              style={{ textShadow: '0 2px 0 #18181b' }}
            >
              Score: 24H Hackathon
            </p>
            <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
              <button
                type="button"
                onClick={() => jumpTo(0.34)}
                className="w-full border-2 border-t-stone-300 border-l-stone-300 border-r-stone-800 border-b-stone-800 bg-stone-500 px-6 py-2.5 font-mono text-sm font-bold text-white shadow-[0_3px_0_#18181b] hover:bg-stone-400"
                style={{ textShadow: '0 2px 0 #27272a' }}
              >
                Respawn
              </button>
              <button
                type="button"
                onClick={() => jumpTo(0)}
                className="w-full border-2 border-t-stone-300 border-l-stone-300 border-r-stone-800 border-b-stone-800 bg-stone-500 px-6 py-2.5 font-mono text-sm font-bold text-white shadow-[0_3px_0_#18181b] hover:bg-stone-400"
                style={{ textShadow: '0 2px 0 #27272a' }}
              >
                Title screen
              </button>
            </div>
          </div>
        )}

        {/* 3. NETHER MILESTONE 2: REGISTRATION CLOSED */}
        {showRegClose && (
          <div className="max-w-lg border-2 border-red-500/70 bg-stone-950/80 p-6 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-bold tracking-widest text-red-400">
              {MINECRAFT_DATA.milestones.regClose.date}
            </span>
            <h2 className="mt-1 font-['Anton'] text-4xl tracking-wider text-white sm:text-5xl">
              {MINECRAFT_DATA.milestones.regClose.headline}
            </h2>
            <p className="mt-2 font-sans text-sm text-stone-300">
              {MINECRAFT_DATA.milestones.regClose.detail}
            </p>
          </div>
        )}

        {/* 4. NETHER MILESTONE 3: BASTION PROBLEM CATEGORIES (Docked low so 3D Bastion headline stays clear) */}
        {showCategories && (
          <div className="pointer-events-auto mt-auto mb-6 w-full max-w-3xl border-2 border-amber-500/70 bg-stone-950/85 p-4 backdrop-blur-md sm:mb-8 sm:p-5">
            <div className="flex items-center justify-between border-b border-stone-700 pb-2">
              <span className="font-mono text-xs font-bold tracking-widest text-amber-400">
                NETHER BASTION // PROBLEM CATEGORIES
              </span>
              <Compass className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {MINECRAFT_DATA.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center gap-2.5 border border-stone-700 bg-stone-900/90 px-3 py-2"
                >
                  <span className="font-mono text-xs font-bold text-amber-400">
                    {cat.id}
                  </span>
                  <span className="font-sans text-xs font-semibold text-stone-100 sm:text-sm">
                    {cat.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. NETHER MILESTONE 4: SCREENING RESULTS (Docked low so 3D headline stays clear) */}
        {showScreening && (
          <div className="mt-auto mb-8 max-w-lg border-2 border-orange-500/70 bg-stone-950/85 p-5 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-bold tracking-widest text-orange-400">
              {MINECRAFT_DATA.milestones.screening.date}
            </span>
            <h2 className="mt-1 font-['Anton'] text-3xl tracking-wider text-white sm:text-4xl">
              {MINECRAFT_DATA.milestones.screening.headline}
            </h2>
            <p className="mt-1 font-mono text-xs font-bold text-amber-300">
              {MINECRAFT_DATA.milestones.screening.subhead}
            </p>
            <p className="mt-1.5 font-sans text-xs text-stone-300 sm:text-sm">
              {MINECRAFT_DATA.milestones.screening.detail}
            </p>
          </div>
        )}

        {/* 6. STRONGHOLD GATEWAY */}
        {showStronghold && (
          <div className="max-w-md border-2 border-teal-400/60 bg-stone-950/80 p-5 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-bold tracking-widest text-teal-300">
              STRONGHOLD CHAMBER
            </span>
            <h2 className="mt-1 font-['Anton'] text-3xl tracking-wider text-white">
              12 EYES OF ENDER INSERTED
            </h2>
            <p className="mt-1 font-sans text-xs text-stone-300">
              Descending into the activated End Portal toward the 24-hour challenge.
            </p>
          </div>
        )}

        {/* 7. THE END: FEBRUARY 27 FINAL BATTLE */}
        {showFinalBattle && (
          <div className="max-w-xl border-2 border-purple-400/70 bg-[#0d0617]/85 p-6 text-center shadow-[0_0_50px_rgba(168,85,247,0.35)] backdrop-blur-sm">
            <span className="font-mono text-xs font-bold tracking-widest text-purple-300">
              {MINECRAFT_DATA.milestones.hackathonDay.date}
            </span>
            <h2 className="mt-1 font-['Anton'] text-5xl tracking-wider text-white">
              {MINECRAFT_DATA.milestones.hackathonDay.headline}
            </h2>
            <p className="mt-1 font-mono text-sm font-bold text-amber-300">
              {MINECRAFT_DATA.milestones.hackathonDay.subhead}
            </p>
            <p className="mt-2 font-sans text-sm text-stone-300">
              {MINECRAFT_DATA.milestones.hackathonDay.detail}
            </p>
          </div>
        )}

        {/* 8. PRIZE REVEAL & CONTACT */}
        {showReward && (
          <div className="pointer-events-auto w-full max-w-xl border-2 border-amber-400 bg-[#0e0718]/92 p-6 text-center shadow-[0_0_60px_rgba(245,158,11,0.3)] backdrop-blur-md">
            <div className="inline-flex items-center gap-1.5 border border-purple-400/50 bg-purple-950/60 px-3 py-1 font-mono text-xs font-bold text-purple-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              {MINECRAFT_DATA.reward.headline}
            </div>
            <h2 className="mt-3 font-['Anton'] text-4xl tracking-wider text-amber-300 sm:text-5xl">
              {MINECRAFT_DATA.reward.subhead}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border border-amber-400/60 bg-stone-900/90 p-4">
                <p className="font-mono text-xs font-bold text-stone-400">FIRST PRIZE</p>
                <p className="mt-1 font-['Anton'] text-4xl text-amber-300">
                  {MINECRAFT_DATA.reward.firstPrize}
                </p>
              </div>
              <div className="border border-purple-400/50 bg-stone-900/90 p-4">
                <p className="font-mono text-xs font-bold text-stone-400">TOTAL PRIZE POOL</p>
                <p className="mt-1 font-['Anton'] text-4xl text-white">
                  {MINECRAFT_DATA.reward.totalPool}
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-stone-800 pt-4">
              <a
                href={`mailto:${MINECRAFT_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 border border-stone-600 bg-stone-900 px-3.5 py-2 font-mono text-xs font-bold text-stone-200 hover:border-stone-400"
              >
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                {MINECRAFT_DATA.contact.email}
              </a>
              <button
                type="button"
                onClick={() => jumpTo(0)}
                className="border border-emerald-400 bg-emerald-600 px-4 py-2 font-mono text-xs font-bold text-white hover:bg-emerald-500"
              >
                RETURN TO OVERWORLD
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

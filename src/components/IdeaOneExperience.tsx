import { useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Gauge, Navigation, Sparkles } from 'lucide-react'
import { memo, useRef, useState } from 'react'
import { IdeaOneCockpit3D, type CockpitMilestone } from './IdeaOneCockpit3D'

const MemoCockpit3D = memo(IdeaOneCockpit3D)

export type IdeaOneTheme = 'highway' | 'sky'

interface Milestone {
  id: string
  exitLabel: string
  date: string
  title: string
  description: string
  isPrize?: boolean
}

const MILESTONES: Milestone[] = [
  {
    id: 'registrations-open',
    exitLabel: 'EXIT 01 • REGISTRATIONS',
    date: '1 JAN, 2026',
    title: 'Registrations Open',
    description:
      'Form a team of 2-4 builders, pick your problem track, and start preparing your idea abstract.',
  },
  {
    id: 'registrations-close',
    exitLabel: 'EXIT 02 • DEADLINE',
    date: '27 JAN, 2026',
    title: 'Registrations Close',
    description:
      'Final day to lock your team roster and submit your proposal before mentor screening begins.',
  },
  {
    id: 'screening',
    exitLabel: 'EXIT 03 • SCREENING',
    date: 'FEB 08 – FEB 14, 2026',
    title: 'Idea Screening',
    description:
      'Mentors and industry judges evaluate submissions for originality, technical feasibility, and impact.',
  },
  {
    id: 'finalists',
    exitLabel: 'EXIT 04 • FINALISTS',
    date: 'FEB 18, 2026',
    title: 'Final Teams Announced',
    description:
      'Shortlisted teams receive official 24-hour hackathon passes, mentor pairings, and venue onboarding.',
  },
  {
    id: 'prize',
    exitLabel: 'FINAL DESTINATION • 24H FINALE',
    date: 'FEB 27–28, 2026 • 24H',
    title: 'Finish Line Unlocked',
    description:
      'Survive the 24-hour sprint and pitch to the jury. The grand prize pool is revealed only at this final milestone.',
    isPrize: true,
  },
]

// Build the highway sign sequence with 2 empty signs before the first milestone
// and 2 empty signs between each milestone so the drive feels spacious.
const makeEmptySign = (id: string): CockpitMilestone => ({
  id,
  exitLabel: '',
  date: '',
  title: '',
  description: '',
  isEmpty: true,
})

const HIGHWAY_SIGNS: CockpitMilestone[] = [
  {
    id: 'reg-open-sign',
    exitLabel: 'EXIT 01 • REGISTRATIONS OPEN',
    date: '1 JAN, 2026',
    title: 'Registrations Open',
    description:
      'Form a team of 2–4 builders, pick your problem track, and start preparing your idea abstract.',
  },
  makeEmptySign('empty-gap-1a'),
  makeEmptySign('empty-gap-1b'),
  MILESTONES[1],
  makeEmptySign('empty-gap-2a'),
  makeEmptySign('empty-gap-2b'),
  MILESTONES[2],
  makeEmptySign('empty-gap-3a'),
  makeEmptySign('empty-gap-3b'),
  MILESTONES[3],
  makeEmptySign('empty-gap-4a'),
  makeEmptySign('empty-gap-4b'),
  MILESTONES[4],
]
const PROBLEM_CATEGORIES = [
  { num: '01', title: 'Healthcare', summary: 'Diagnostics, patient care & rural health access.' },
  { num: '02', title: 'Sustainability', summary: 'Clean energy, waste reduction & climate action.' },
  { num: '03', title: 'FinTech', summary: 'Micro-payments, verification & financial inclusion.' },
  { num: '04', title: 'Industrial automation', summary: 'Predictive maintenance, robotics & smart factories.' },
  { num: '05', title: 'AgriTech', summary: 'Crop health, precision irrigation & mandi logistics.' },
  { num: '06', title: 'Bonus track', summary: 'Wildcard open innovation & creative 24H builds.' },
]

const THEME_CONFIG = {
  highway: {
    label: 'Variation A — Night Hero & Bright Sunset Drive',
    pageBg: 'bg-[#14110F]',
    glowA: 'bg-amber-500/15',
    glowB: 'bg-orange-500/12',
    navBorder: 'border-stone-700/50 bg-[#14110F]/90',
    logoBox: 'from-amber-400 to-orange-500 text-stone-950 shadow-amber-500/25',
    navCta: 'bg-amber-400 text-stone-950 hover:bg-amber-300',
    badge: 'border-amber-400/40 bg-[#241D18] text-amber-300',
    badgeDot: 'bg-orange-400',
    headlineGrad: 'from-amber-300 via-orange-300 to-yellow-200',
    heroCta: 'from-amber-400 to-orange-500 text-stone-950 shadow-amber-500/25',
    heroGhost: 'border-stone-700 bg-[#211B16] hover:border-amber-400/50',
    artBox: 'border-amber-400/25 bg-[#1B1612]/90',
    cueText: 'text-amber-300/85 hover:text-amber-200',
    cueIcon: 'text-orange-400',
    sceneBg: 'from-[#FDE68A] via-[#FED7AA] to-[#FDBA74]',
    horizonGlow: 'from-amber-300/30 via-orange-300/20',
    signDefault: 'border-emerald-400/55 bg-[#0C2B24]/95 shadow-stone-950/70',
    signPrize: 'border-amber-400/80 bg-[#0D3229]/95 shadow-amber-500/20',
    signChipDefault: 'bg-emerald-950/90 text-emerald-300 ring-1 ring-emerald-400/30',
    signChipPrize: 'bg-amber-400 text-stone-950',
    signDate: 'text-amber-300',
    signDesc: 'text-emerald-50/85',
    signPrizeBox: 'border-amber-300/60 bg-amber-400/15 shadow-amber-500/15',
    signPrizeText: 'text-amber-200',
    signPrizeIcon: 'text-amber-300',
    signBarTrack: 'bg-emerald-950',
    signBarFill: 'from-emerald-400 via-teal-300 to-amber-400',
    svgMountain: '#9A3412',
    svgHorizon: '#F59E0B',
    svgGround: '#FDE68A',
    svgRoad: '#292524',
    svgBeam: '#FDE68A',
    svgEdge: '#F59E0B',
    svgDash: '#FBBF24',
    svgPost: '#78716C',
    svgLampL: '#FDE68A',
    svgLampR: '#FDBA74',
    hoodBg: 'border-amber-400/40 from-stone-700/60 to-[#292524]',
    dashBg: 'border-amber-300/40 from-[#FFFBEB]/90 to-[#FEF3C7]/95 text-stone-900 shadow-[0_-10px_40px_rgba(245,158,11,0.18)]',
    wheelStroke: '#D97706',
    wheelMarker: '#EA580C',
    wheelText: '#292524',
    lightTwo: 'bg-amber-500 shadow-[0_0_8px_#F59E0B]',
    gaugeIcon: 'text-orange-600',
    dotActive: 'bg-orange-500',
    navStageText: 'text-orange-700',
    exitSpacer: 'from-[#FDBA74] to-[#FFFBEB]',
    prizeSection: 'from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]',
    prizeGlow: 'bg-orange-400/20',
    prizeBadge: 'border-orange-500/35 bg-white/80 text-orange-700',
    prizeBadgeIcon: 'text-orange-600',
    prizeNumGrad: 'from-orange-600 via-amber-600 to-yellow-600',
    prizeCta: 'bg-orange-600 text-white shadow-orange-500/25 hover:bg-orange-500',
    footerBg: 'border-amber-300/60 bg-[#FEF3C7] text-stone-700',
    artCircle: '#261E18',
    artRing: '#F59E0B',
    artSym1: '#FBBF24',
    artSym2: '#FB923C',
    artHoodie: '#D97706',
    artBand: '#F59E0B',
    artCup: '#EA580C',
    artLaptop: '#292524',
    artLogo: '#FDE68A',
    artMug: '#F59E0B',
  },
  sky: {
    label: 'Variation B — Cool Slate-Blue',
    pageBg: 'bg-[#0F172A]',
    glowA: 'bg-sky-500/15',
    glowB: 'bg-indigo-500/15',
    navBorder: 'border-sky-400/15 bg-[#0F172A]/85',
    logoBox: 'from-sky-500 to-indigo-500 text-white shadow-sky-500/25',
    navCta: 'bg-sky-500 text-slate-950 hover:bg-sky-400',
    badge: 'border-sky-400/35 bg-[#172542] text-sky-300',
    badgeDot: 'bg-sky-400',
    headlineGrad: 'from-sky-300 via-blue-400 to-indigo-300',
    heroCta: 'from-sky-500 to-indigo-500 text-white shadow-sky-500/20',
    heroGhost: 'border-sky-400/25 bg-[#172542] hover:border-sky-400/50',
    artBox: 'border-sky-400/20 bg-[#172542]/80',
    cueText: 'text-sky-300/80 hover:text-sky-200',
    cueIcon: 'text-sky-400',
    sceneBg: 'from-[#162340] via-[#1C2F54] to-[#111C33]',
    horizonGlow: 'from-sky-400/20 via-blue-400/10',
    signDefault: 'border-sky-400/45 bg-[#152444]/92 shadow-slate-950/60',
    signPrize: 'border-sky-300 bg-[#14294D]/95 shadow-sky-500/25',
    signChipDefault: 'bg-[#1E335C] text-sky-300',
    signChipPrize: 'bg-sky-500 text-slate-950',
    signDate: 'text-sky-300',
    signDesc: 'text-slate-200',
    signPrizeBox: 'border-sky-300/50 bg-sky-500/20 shadow-sky-500/15',
    signPrizeText: 'text-sky-200',
    signPrizeIcon: 'text-sky-300',
    signBarTrack: 'bg-slate-800/90',
    signBarFill: 'from-sky-400 via-blue-400 to-indigo-400',
    svgMountain: '#152340',
    svgHorizon: '#38BDF8',
    svgGround: '#101B33',
    svgRoad: '#1B2A4A',
    svgBeam: '#38BDF8',
    svgEdge: '#38BDF8',
    svgDash: '#BAE6FD',
    svgPost: '#60A5FA',
    svgLampL: '#7DD3FC',
    svgLampR: '#7DD3FC',
    hoodBg: 'border-sky-300/40 from-sky-500/35 to-[#162340]',
    dashBg: 'border-sky-400/25 from-[#1A294B] to-[#0F172A] shadow-[0_-10px_40px_rgba(56,189,248,0.14)]',
    wheelStroke: '#38BDF8',
    wheelMarker: '#38BDF8',
    wheelText: '#E0F2FE',
    lightTwo: 'bg-sky-400 shadow-[0_0_8px_#38BDF8]',
    gaugeIcon: 'text-sky-400',
    dotActive: 'bg-sky-400',
    navStageText: 'text-sky-300',
    exitSpacer: 'from-[#111C33] to-[#0B1222]',
    prizeSection: 'from-[#111C33] via-[#132240] to-[#0B1222]',
    prizeGlow: 'bg-sky-500/15',
    prizeBadge: 'border-sky-400/35 bg-[#172542] text-sky-300',
    prizeBadgeIcon: 'text-sky-400',
    prizeNumGrad: 'from-sky-300 via-blue-300 to-indigo-300',
    prizeCta: 'bg-sky-500 text-slate-950 shadow-sky-500/25 hover:bg-sky-400',
    footerBg: 'border-sky-400/15 bg-[#0B1222]',
    artCircle: '#1E3156',
    artRing: '#38BDF8',
    artSym1: '#7DD3FC',
    artSym2: '#93C5FD',
    artHoodie: '#2563EB',
    artBand: '#38BDF8',
    artCup: '#0284C7',
    artLaptop: '#1E3A8A',
    artLogo: '#7DD3FC',
    artMug: '#3B82F6',
  },
} as const

function computeDriveTelemetry(driveNormalized: number) {
  const count = MILESTONES.length
  const scaled = driveNormalized * count
  const activeIndex = Math.min(count - 1, Math.floor(scaled))
  const local = Math.min(1, Math.max(0, scaled - activeIndex))

  const isDwelling = local < 0.65
  const easedLocal = isDwelling
    ? local * 0.35
    : 0.65 * 0.35 + ((local - 0.65) / 0.35) * (1 - 0.65 * 0.35)

  return {
    activeIndex,
    roadDistance: activeIndex + easedLocal,
    speedKmh: isDwelling ? 44 : 88,
  }
}

export function IdeaOneExperience({ theme }: { theme: IdeaOneTheme }) {
  const t = THEME_CONFIG[theme]
  const driveRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: driveRef,
    offset: ['start start', 'end end'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  })

  const [hudState, setHudState] = useState({ activeIndex: 0, speed: 32 })
  const [activeTrack, setActiveTrack] = useState<string | null>('04')
  const roadDistanceRef = useRef(0)
  const steerAngleRef = useRef(0)

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    const driveNormalized = Math.min(1, Math.max(0, (latest - 0.08) / 0.84))
    const { activeIndex, roadDistance, speedKmh } = computeDriveTelemetry(driveNormalized)
    roadDistanceRef.current = roadDistance * 3
    steerAngleRef.current = Math.sin(roadDistance * Math.PI * 1.4) * 15

    const nextSpeed = latest < 0.03 || latest > 0.96 ? 32 : speedKmh
    setHudState((prev) =>
      prev.activeIndex === activeIndex && prev.speed === nextSpeed
        ? prev
        : { activeIndex, speed: nextSpeed },
    )
  })

  const { activeIndex, speed: displaySpeed } = hudState

  return (
    <div className={`relative ${t.pageBg} text-slate-50`}>
      <div className={`pointer-events-none fixed -top-40 right-0 h-[560px] w-[560px] rounded-full ${t.glowA} blur-[160px]`} />
      <div className={`pointer-events-none fixed bottom-0 left-1/4 h-[460px] w-[460px] rounded-full ${t.glowB} blur-[160px]`} />

      {/* Navbar */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${t.navBorder}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <div className="flex items-center gap-3">
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br font-display text-lg font-bold shadow-lg ${t.logoBox}`}>
              N
            </div>
            <span className="font-display text-lg font-bold tracking-[0.14em] text-white">
              NAVONMESH
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#hero" className="transition hover:text-white">Overview</a>
            <a href="#drive-scene" className="transition hover:text-white">Roadmap Drive</a>
            <a href="#prize-showcase" className="transition hover:text-white">Prize Pool</a>
          </nav>

          <a
            href="#drive-scene"
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${t.navCta}`}
          >
            Register Now
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Banner */}
      <section
        id="hero"
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-14 lg:grid-cols-12 lg:px-12 lg:pt-20"
      >
        <div className="lg:col-span-6">
          <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider ${t.badge}`}>
            <span className={`h-2 w-2 rounded-full ${t.badgeDot}`} />
            24-HOUR NATIONAL HACKATHON • 2026
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl">
            Code Through the Night.{' '}
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${t.headlineGrad}`}>
              Build What Matters.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Join student builders, designers, and innovators for 24 hours of rapid prototyping, mentorship, and live demos. Scroll down to hit the road in first-person.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#drive-scene"
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r px-7 py-3.5 text-sm font-semibold shadow-lg transition hover:brightness-110 ${t.heroCta}`}
            >
              Register Your Team
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#drive-scene"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-medium text-slate-200 transition ${t.heroGhost}`}
            >
              Start the Drive
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-8 border-t border-slate-800 pt-7">
            <div>
              <div className="font-display text-2xl font-bold text-white">24 Hours</div>
              <div className="text-xs text-slate-400">Non-Stop Sprint</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">2–4</div>
              <div className="text-xs text-slate-400">Team Size</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">{MILESTONES.length} Stages</div>
              <div className="text-xs text-slate-400">From Idea to Finale</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className={`relative flex items-center justify-center rounded-3xl border p-6 shadow-2xl shadow-slate-950/60 ${t.artBox}`}>
            <DeveloperLaptopArtwork theme={t} />
          </div>
        </div>
      </section>

      {/* Scroll Cue Cushion */}
      <div className="flex flex-col items-center gap-2 pb-16 pt-4">
        <a
          href="#drive-scene"
          className={`inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] transition ${t.cueText}`}
        >
          SCROLL TO ENTER COCKPIT
          <ArrowDown className={`h-3.5 w-3.5 animate-bounce ${t.cueIcon}`} />
        </a>
      </div>

      {/* FIRST-PERSON DRIVING SCENE (820vh) */}
      <section id="drive-scene" ref={driveRef} className="relative h-[820vh]">
        <div
          className={`sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b transition-opacity duration-200 ${t.sceneBg}`}
        >
          <div className={`pointer-events-none absolute inset-x-0 top-[42%] h-44 bg-gradient-to-t to-transparent blur-2xl ${t.horizonGlow}`} />

          <div className="pointer-events-none absolute inset-x-0 top-0 h-[46%] opacity-60">
            <div className="absolute left-[12%] top-[18%] h-1 w-1 rounded-full bg-slate-200" />
            <div className="absolute left-[28%] top-[10%] h-1.5 w-1.5 rounded-full bg-slate-200" />
            <div className="absolute left-[74%] top-[14%] h-1 w-1 rounded-full bg-slate-200" />
            <div className="absolute left-[88%] top-[22%] h-1.5 w-1.5 rounded-full bg-slate-200" />
            <div className="absolute left-[52%] top-[8%] h-1 w-1 rounded-full bg-white" />
          </div>

          {/* Low-Poly 3D Blender Car Cockpit, Green Highway Signs & Trees */}
          <MemoCockpit3D
            theme={theme}
            milestones={HIGHWAY_SIGNS}
            roadDistanceRef={roadDistanceRef}
            steerAngleRef={steerAngleRef}
          />

          {/* Compact HUD Strip at Bottom */}
          <div className="relative z-20 mx-auto mt-auto w-full max-w-4xl px-3 pb-3 sm:px-6">
            <div className={`flex items-center justify-between gap-4 rounded-2xl border bg-gradient-to-b px-4 py-2.5 backdrop-blur-md sm:px-6 ${t.dashBg}`}>
              <div className="flex items-center gap-2 rounded-xl border border-stone-700/40 bg-[#1C1612]/90 px-3 py-1">
                <Gauge className={`h-4 w-4 ${t.gaugeIcon}`} />
                <span className="font-mono text-sm font-bold text-white">{displaySpeed}</span>
                <span className="font-mono text-[10px] text-stone-300">KM/H</span>
              </div>

              <div className="flex items-center gap-2">
                {MILESTONES.map((m, i) => (
                  <div
                    key={m.id}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeIndex
                        ? `w-7 ${t.dotActive}`
                        : i < activeIndex
                          ? 'w-2.5 bg-emerald-500'
                          : 'w-2.5 bg-stone-500/50'
                    }`}
                  />
                ))}
              </div>

              <div className={`flex items-center gap-1.5 font-mono text-xs font-bold ${t.navStageText}`}>
                <Navigation className="h-3.5 w-3.5" />
                STAGE {activeIndex + 1}/{MILESTONES.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Prize Pool Showcase — paints smoothly over the sticky drive scene */}
      <section
        id="prize-showcase"
        className={`relative z-30 -mt-[90vh] flex min-h-screen flex-col items-center justify-center overflow-hidden rounded-t-[40px] border-t border-white/15 bg-gradient-to-b px-6 py-28 text-center shadow-[0_-24px_80px_rgba(0,0,0,0.45)] ${t.prizeSection}`}
      >
        <div className={`pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[140px] ${t.prizeGlow}`} />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-bold tracking-[0.18em] ${t.prizeBadge}`}>
            <Sparkles className={`h-3.5 w-3.5 ${t.prizeBadgeIcon}`} />
            GRAND FINALE PRIZE POOL
          </div>

          <div className="mt-6 font-display text-6xl font-bold tracking-tight text-white sm:text-8xl lg:text-9xl">
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${t.prizeNumGrad}`}>
              ₹1,75,000
            </span>
          </div>

          <p className={`mt-4 font-display text-xl font-semibold sm:text-3xl ${theme === 'highway' ? 'text-stone-800' : 'text-slate-200'}`}>
            175K Rs Total Prize Pool • 24 Hours of Innovation
          </p>
          <p className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${theme === 'highway' ? 'text-stone-600' : 'text-slate-400'}`}>
            Compete across tracks for cash prizes, mentorship, and finalist recognition at Navonmesh 2026.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#tracks"
              className={`inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold shadow-lg transition ${t.prizeCta}`}
            >
              Explore Problem Tracks
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Problem Statement Categories (01 - 06) */}
      <section
        id="tracks"
        className={`relative z-30 border-t px-6 py-24 ${
          theme === 'highway'
            ? 'border-amber-300/60 bg-[#FFFBEB] text-stone-900'
            : 'border-sky-400/15 bg-[#0B1222] text-slate-50'
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <span
              className={`font-mono text-xs font-bold uppercase tracking-[0.2em] ${
                theme === 'highway' ? 'text-orange-600' : 'text-sky-400'
              }`}
            >
              PROBLEM STATEMENTS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Choose Your Track
            </h2>
          </div>

          <div
            className={`divide-y border-y ${
              theme === 'highway'
                ? 'divide-amber-300/60 border-amber-300/60'
                : 'divide-slate-800 border-slate-800'
            }`}
          >
            {PROBLEM_CATEGORIES.map((cat) => {
              const isSelected = activeTrack === cat.num
              return (
                <button
                  key={cat.num}
                  type="button"
                  onClick={() => setActiveTrack(isSelected ? null : cat.num)}
                  className={`group flex w-full flex-col px-4 py-5 text-left transition sm:px-6 ${
                    isSelected
                      ? theme === 'highway'
                        ? 'bg-amber-200/80 text-stone-950'
                        : 'bg-sky-300 text-slate-950'
                      : theme === 'highway'
                        ? 'hover:bg-amber-100/80'
                        : 'hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex items-center gap-6 sm:gap-10">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected
                            ? 'text-current opacity-80'
                            : theme === 'highway'
                              ? 'text-stone-500'
                              : 'text-slate-400'
                        }`}
                      >
                        {cat.num}
                      </span>
                      <span className="font-display text-xl font-semibold sm:text-2xl">
                        {cat.title}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  {isSelected && (
                    <p className="mt-2 pl-10 text-sm opacity-85 sm:pl-14">
                      {cat.summary}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <footer className={`relative z-30 border-t px-6 py-7 text-center text-xs ${t.footerBg}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row lg:px-6">
          <span className="font-mono font-bold tracking-wider text-slate-300">
            NAVONMESH 2026 • 24H HACKATHON
          </span>
          <span>{t.label}</span>
        </div>
      </footer>
    </div>
  )
}

function DeveloperLaptopArtwork({
  theme,
}: {
  theme: (typeof THEME_CONFIG)[IdeaOneTheme]
}) {
  return (
    <svg viewBox="0 0 480 380" className="h-auto w-full max-w-[480px]" fill="none">
      {/* Soft Google-Avatar Backdrop Circle */}
      <circle cx="240" cy="186" r="142" fill={theme.artCircle} />
      <circle cx="240" cy="186" r="142" stroke={theme.artRing} strokeOpacity="0.25" strokeWidth="2" />

      {/* Minimal Floating Geometric Accents */}
      <circle cx="110" cy="108" r="10" fill={theme.artSym1} fillOpacity="0.85" />
      <rect x="356" y="96" width="20" height="20" rx="6" transform="rotate(18 356 96)" fill={theme.artSym2} fillOpacity="0.85" />
      <circle cx="384" cy="212" r="7" fill={theme.artLogo} fillOpacity="0.75" />

      {/* Rounded Google-Style Avatar Shoulders / Hoodie */}
      <path
        d="M142 308 C142 234 338 234 338 308 Z"
        fill={theme.artHoodie}
      />
      {/* Collar / Neck */}
      <rect x="220" y="216" width="40" height="32" rx="20" fill="#E8BE9E" />

      {/* Rounded Head */}
      <rect x="190" y="114" width="100" height="114" rx="50" fill="#F4CEAF" />

      {/* Simple Rounded Hair Cap */}
      <path
        d="M188 162 C188 112 292 112 292 162 C276 140 204 140 188 162 Z"
        fill="#292524"
      />
      <circle cx="212" cy="126" r="18" fill="#292524" />

      {/* Friendly Minimal Eyes & Smile (Google Avatar style) */}
      <circle cx="222" cy="168" r="4.5" fill="#1C1917" />
      <circle cx="258" cy="168" r="4.5" fill="#1C1917" />
      <circle cx="212" cy="180" r="7" fill="#FB7185" fillOpacity="0.35" />
      <circle cx="268" cy="180" r="7" fill="#FB7185" fillOpacity="0.35" />
      <path
        d="M230 188 Q240 198 250 188"
        stroke="#1C1917"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Chunky Google-Style Over-Ear Headphones */}
      <path
        d="M184 168 C184 96 296 96 296 168"
        stroke={theme.artBand}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <rect x="170" y="148" width="24" height="44" rx="12" fill={theme.artCup} />
      <rect x="286" y="148" width="24" height="44" rx="12" fill={theme.artCup} />

      {/* Clean Rounded Laptop */}
      <rect
        x="156"
        y="238"
        width="168"
        height="72"
        rx="14"
        fill={theme.artLaptop}
        stroke={theme.artRing}
        strokeWidth="3"
      />
      <circle cx="240" cy="274" r="10" fill={theme.artLogo} />

      {/* Desk Base Pill */}
      <rect x="76" y="308" width="328" height="16" rx="8" fill="#44403C" />
    </svg>
  )
}

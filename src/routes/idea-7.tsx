import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft } from 'lucide-react'
import '../platformer/platformer.css'
import { PLATFORMER_DATA } from '../platformer/data/platformerData'
import { MarioGameCanvas } from '../platformer/components/MarioGameCanvas'

gsap.registerPlugin(ScrollTrigger)

export const Route = createFileRoute('/idea-7')({
  component: IdeaSevenNewMario,
})

const STAGE_JUMPS = [
  { label: 'START', p: 0.0 },
  { label: 'JAN 1', p: 0.12 },
  { label: 'JAN 27', p: 0.28 },
  { label: 'FEB SCREENING', p: 0.44 },
  { label: '? PRIZE BOX', p: 0.64 },
  { label: 'FLAGPOLE', p: 0.99 },
]

function IdeaSevenNewMario() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          progressRef.current = self.progress
          setProgress(self.progress)
        },
      })
    }, scrollRef)
    return () => ctx.revert()
  }, [])

  const scrollToProgress = (p: number) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    window.scrollTo({ top: p * maxScroll, behavior: 'smooth' })
  }

  const prizeUnlocked = progress >= 0.63
  const courseCleared = progress >= 0.95

  return (
    <div ref={scrollRef} className="platformer-root relative h-[760vh] bg-[#E0F2FE] text-[#0F172A]">
      <div className="sticky top-0 flex min-h-screen flex-col justify-between px-3 py-4 sm:px-6 sm:py-5">
        {/* Top Bar */}
        <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="platformer-display inline-flex items-center gap-1.5 border-4 border-[#0F172A] bg-[#FACC15] px-3 py-1.5 text-[10px] text-[#0F172A] shadow-[4px_4px_0_#0F172A] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              HUB
            </Link>
            <span className="hidden font-mono text-xs font-bold text-[#0F172A]/80 sm:inline">
              SCROLL TO ADVANCE MARIO THROUGH THE LEVEL
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STAGE_JUMPS.map((st) => (
              <button
                key={st.label}
                type="button"
                onClick={() => scrollToProgress(st.p)}
                className={`platformer-display border-2 border-[#0F172A] px-2 py-1 text-[9px] shadow-[2px_2px_0_#0F172A] ${
                  Math.abs(progress - st.p) < 0.08 ? 'bg-[#38BDF8]' : 'bg-[#FFFDF5] hover:bg-[#FACC15]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </header>

        {/* Scroll-Scripted New Super Mario Bros Canvas */}
        <div className="my-auto py-3">
          <MarioGameCanvas progressRef={progressRef} />
        </div>

        {/* Bottom Contextual Reveal Strip (Prize Pool or Problem Statements) */}
        <section className="mx-auto w-full max-w-5xl">
          {courseCleared ? (
            <div className="border-4 border-[#0F172A] bg-[#FFFDF5] p-4 shadow-[6px_6px_0_#0F172A]">
              <div className="flex items-center justify-between border-b-2 border-[#E2E8F0] pb-2">
                <h2 className="platformer-display text-xs text-[#0F172A] sm:text-sm">
                  COURSE CLEAR! — PROBLEM STATEMENTS
                </h2>
                <span className="platformer-display border-2 border-[#0F172A] bg-[#FACC15] px-2 py-0.5 text-[9px]">
                  6 DOMAINS
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {PLATFORMER_DATA.problemStatements.map((ps) => (
                  <article key={ps.id} className="border-2 border-[#0F172A] bg-white p-2.5">
                    <span className="platformer-display text-[8px] text-[#E11D48]">
                      {ps.category}
                    </span>
                    <h3 className="platformer-display mt-1 text-[10px]">{ps.title}</h3>
                  </article>
                ))}
              </div>
            </div>
          ) : prizeUnlocked ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-4 border-[#0F172A] bg-[#FEF3C7] px-5 py-3 shadow-[6px_6px_0_#0F172A]">
              <div>
                <p className="platformer-display text-[10px] text-[#D97706]">
                  {PLATFORMER_DATA.prizePool.headline}
                </p>
                <p className="platformer-display mt-1 text-xl text-[#E11D48]">
                  {PLATFORMER_DATA.prizePool.total} TOTAL POOL
                </p>
              </div>
              <p className="text-xs font-semibold text-[#334155]">
                Keep scrolling to reach the Flagpole &amp; Castle for Problem Statements ▼
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between border-2 border-[#0F172A] bg-[#FFFDF5]/90 px-4 py-2 text-xs font-semibold text-[#334155]">
              <span>PROGRESS: {Math.round(progress * 100)}%</span>
              <span>SCROLL DOWN TO RUN &amp; HIT THE ? PRIZE BLOCK ▼</span>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

import { ChevronDown, Mail, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { DESERT_DATA, type DesertCategory } from '../data/desertData'

export function MissionHUD({
  activeStage,
  progress,
}: {
  activeStage: number
  progress: number
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#D6B77D]/20 bg-[#171611]/80 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a
          href="#sec-call"
          className="flex items-center gap-3 text-[#F1E4C5]"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          <span className="h-2.5 w-2.5 rotate-45 bg-[#D6B77D]" />
          <span className="text-sm font-bold tracking-[0.22em]">{DESERT_DATA.title}</span>
        </a>

        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B77D]/80 md:flex">
          <a href="#sec-mission" className="hover:text-[#F1E4C5]">Mission</a>
          <a href="#sec-challenges" className="hover:text-[#F1E4C5]">Challenges</a>
          <a href="#sec-timeline" className="hover:text-[#F1E4C5]">Timeline</a>
          <a href="#sec-trial-day" className="hover:text-[#F1E4C5]">Trial</a>
          <a href="#sec-reward" className="hover:text-[#F1E4C5]">Reward</a>
          <a href="#sec-contact" className="hover:text-[#F1E4C5]">Contact</a>
        </nav>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#D6B77D]">
          <span>SEC 0{activeStage}</span>
          <div className="h-1 w-14 bg-[#4B4030]">
            <div className="h-full bg-[#D6B77D]" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        </div>
      </div>
    </header>
  )
}

export function HeroSection() {
  return (
    <section
      id="sec-call"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 pt-16"
    >
      <div className="desert-hero-fade max-w-xl">
        <div
          className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6B77D]"
          style={{ fontFamily: 'var(--font-desert-ui)' }}
        >
          01 // {DESERT_DATA.coordinates}
        </div>
        <h1
          className="mt-4 text-5xl font-extrabold tracking-[0.14em] text-[#F1E4C5] sm:text-7xl"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          {DESERT_DATA.title}
        </h1>
        <p
          className="mt-3 text-lg font-semibold uppercase tracking-[0.26em] text-[#D6B77D] sm:text-2xl"
          style={{ fontFamily: 'var(--font-desert-ui)' }}
        >
          THE DESERT IS CALLING.
        </p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F1E4C5]/80 sm:text-base">
          An arena for ideas, innovation, and survival.
        </p>
        <div className="mt-10 font-mono text-[11px] uppercase tracking-[0.25em] text-[#9B7950]">
          SCROLL TO EXPLORE BRIEFING ↓
        </div>
      </div>
    </section>
  )
}

export function MissionSection() {
  return (
    <section id="sec-mission" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <div className="desert-fade max-w-xl border-l-2 border-[#D6B77D] bg-[#171611]/80 p-7 sm:p-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
          02 // THE MISSION
        </div>
        <h2
          className="mt-2 text-3xl font-bold uppercase tracking-[0.12em] text-[#F1E4C5] sm:text-4xl"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          24-Hour Expedition
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#F1E4C5]/85">
          Across the shifting sands, ideas become weapons. Build, experiment, collaborate, and turn impossible problems into working solutions.
        </p>
        <div className="mt-6 space-y-2 border-t border-[#4B4030] pt-4 text-xs text-[#F1E4C5]/75">
          <div>• {DESERT_DATA.call.eligibility}</div>
          <div>• {DESERT_DATA.call.expectation}</div>
        </div>
      </div>
    </section>
  )
}

export function ChallengesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(DESERT_DATA.categories[0].id)

  return (
    <section id="sec-challenges" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <div className="desert-fade max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
          03 // THE CHALLENGES
        </div>
        <h2
          className="mt-2 text-3xl font-bold uppercase tracking-[0.12em] text-[#F1E4C5] sm:text-4xl"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          Mission Briefings
        </h2>

        <div className="mt-8 space-y-3">
          {DESERT_DATA.categories.map((cat: DesertCategory, idx) => {
            const isOpen = expandedId === cat.id
            const offset = idx % 2 === 1 ? 'sm:ml-8' : ''
            return (
              <div
                key={cat.id}
                className={`border border-[#4B4030] bg-[#171611]/85 transition hover:border-[#D6B77D]/60 ${offset}`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : cat.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#D6B77D]">{cat.code}</span>
                    <div
                      className="text-lg font-bold uppercase tracking-wider text-[#F1E4C5]"
                      style={{ fontFamily: 'var(--font-desert-ui)' }}
                    >
                      {cat.title}
                    </div>
                    <div className="text-xs text-[#9B7950]">{cat.summary}</div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#D6B77D] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="space-y-2 border-t border-[#4B4030] px-5 py-3.5">
                    {cat.statements.map((st) => (
                      <div key={st.code} className="text-xs text-[#F1E4C5]/80">
                        <span className="font-mono text-[#D6B77D]">{st.code}:</span>{' '}
                        <strong className="text-[#F1E4C5]">{st.title}</strong> — {st.detail}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function TimelineSection() {
  return (
    <section id="sec-timeline" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <div className="desert-fade max-w-xl border border-[#4B4030] bg-[#171611]/85 p-7 sm:p-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
          04 // THE TIMELINE
        </div>
        <h2
          className="mt-2 text-3xl font-bold uppercase tracking-[0.12em] text-[#F1E4C5]"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          Expedition Schedule
        </h2>

        <div className="mt-7 space-y-5 border-l border-[#D6B77D]/40 pl-5">
          {DESERT_DATA.milestones.map((m) => (
            <div key={m.code} className="relative">
              <span className="absolute -left-[25px] top-1.5 h-2 w-2 rotate-45 bg-[#D6B77D]" />
              <div className="font-mono text-[11px] text-[#D6B77D]">
                {m.code} • {m.date}
              </div>
              <div
                className="text-lg font-bold uppercase tracking-wider text-[#F1E4C5]"
                style={{ fontFamily: 'var(--font-desert-ui)' }}
              >
                {m.title}
              </div>
              <p className="mt-1 text-xs text-[#F1E4C5]/75">{m.brief}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HackathonDaySection({
  cinematicCompleted,
  onReplay,
}: {
  cinematicCompleted: boolean
  onReplay: () => void
}) {
  return (
    <section id="sec-trial-day" className="relative z-10 mx-auto max-w-6xl px-6 py-36">
      <div className="max-w-lg border border-[#D6B77D]/40 bg-[#171611]/80 p-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
          05 // FEBRUARY 27 — FINAL DESTINATION
        </div>
        <h2
          className="mt-2 text-3xl font-bold uppercase tracking-[0.14em] text-[#F1E4C5] sm:text-4xl"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          THE DAY OF THE TRIAL
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#F1E4C5]/80">
          The desert has been waiting. The thumper has been calling. Now something has answered.
        </p>

        {cinematicCompleted && (
          <button
            type="button"
            onClick={onReplay}
            className="mt-5 inline-flex items-center gap-2 border border-[#D6B77D]/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#D6B77D] transition hover:bg-[#D6B77D] hover:text-[#171611]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Sequence
          </button>
        )}
      </div>
    </section>
  )
}

export function PrizeRevealSection({ visible }: { visible: boolean }) {
  const { reward } = DESERT_DATA
  return (
    <section
      id="sec-reward"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0.35 }}
    >
      <div className="max-w-2xl border border-[#D6B77D]/50 bg-[#171611]/90 p-8 sm:p-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
          06 // THE REWARD
        </div>
        <h2
          className="mt-2 text-3xl font-bold uppercase tracking-[0.12em] text-[#F1E4C5] sm:text-4xl"
          style={{ fontFamily: 'var(--font-desert-display)' }}
        >
          SURVIVE THE DESERT. CLAIM THE FIRST PRIZE.
        </h2>

        <div className="mt-8 border border-[#D6B77D]/45 bg-[#1E1B14] p-6">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[#D6B77D]">
            FIRST PRIZE
          </div>
          <div
            className="mt-1 text-5xl font-extrabold tracking-wider text-[#F1E4C5] sm:text-6xl"
            style={{ fontFamily: 'var(--font-desert-display)' }}
          >
            {reward.firstPrize}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {reward.tiers.map((tier) => (
            <div key={tier.label} className="border border-[#4B4030] bg-[#171611] p-3.5">
              <div className="font-mono text-[10px] uppercase text-[#9B7950]">{tier.label}</div>
              <div className="mt-1 font-bold text-[#D6B77D]">{tier.amount}</div>
            </div>
          ))}
          <div className="border border-[#D6B77D]/40 bg-[#1E1B14] p-3.5">
            <div className="font-mono text-[10px] uppercase text-[#D6B77D]">Total Pool</div>
            <div className="mt-1 font-bold text-[#F1E4C5]">{reward.totalPool}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const { contact } = DESERT_DATA
  return (
    <section
      id="sec-contact"
      className="relative z-10 border-t border-[#4B4030] bg-[#171611]/95 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D6B77D]">
            07 // FINAL TRANSMISSION
          </div>
          <h2
            className="mt-2 text-3xl font-bold uppercase tracking-[0.14em] text-[#F1E4C5] sm:text-4xl"
            style={{ fontFamily: 'var(--font-desert-display)' }}
          >
            YOUR JOURNEY BEGINS HERE.
          </h2>
          <p className="mt-3 text-sm text-[#F1E4C5]/75">{contact.team}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 border border-[#4B4030] px-4 py-2 font-mono text-xs text-[#F1E4C5] hover:border-[#D6B77D]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D6B77D]" />
              {contact.email}
            </a>
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="border border-[#4B4030] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#D6B77D] hover:border-[#D6B77D]"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#sec-call"
              className="inline-block border border-[#D6B77D] bg-[#D6B77D] px-7 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#171611] hover:bg-[#F1E4C5]"
              style={{ fontFamily: 'var(--font-desert-display)' }}
            >
              Register Squad →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

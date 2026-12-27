import { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react'
import { COMIC_PAGES, EVENT_DATA } from '../data/event'
import { TRACK_FILTERS, TRACKS_DATA, type TrackCategory } from '../data/tracks'
import { TIMELINE_DATA } from '../data/timeline'
import { PRIZES_DATA } from '../data/prizes'
import { SPONSORS_DATA } from '../data/sponsors'
import { FAQ_DATA } from '../data/faq'

interface ComicSpreadsProps {
  activePage: number
  pointer: { x: number; y: number }
  reducedMotion: boolean
  onSelectPage: (page: number) => void
  onOpenIssue: () => void
  onGoToRegisterPanel: () => void
}

function StarburstSvg({
  color,
  label,
  className = '',
}: {
  color: string
  label: string
  className?: string
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[3px_3px_0_#111111]">
        <polygon
          points="60,4 73,28 99,16 92,43 117,55 94,72 106,97 79,92 67,117 51,94 25,106 31,79 5,67 28,50 15,25 42,31"
          fill={color}
          stroke="#111111"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="absolute font-['Bangers'] text-sm tracking-wider text-[#111111]">
        {label}
      </span>
    </div>
  )
}

const HALFTONE_BG = {
  backgroundImage: 'radial-gradient(rgba(17, 17, 17, 0.10) 1.2px, transparent 1.2px)',
  backgroundSize: '12px 12px',
}

export function ComicSpreads({
  activePage,
  pointer,
  reducedMotion,
  onSelectPage,
  onOpenIssue,
  onGoToRegisterPanel,
}: ComicSpreadsProps) {
  const [filter, setFilter] = useState<TrackCategory>('ALL')
  const [expandedTrackId, setExpandedTrackId] = useState<string>(TRACKS_DATA[0].id)
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_DATA[0].id)
  const [teamSubmitted, setTeamSubmitted] = useState(false)

  const tiltX = reducedMotion ? 0 : -pointer.y * 3.0
  const tiltY = reducedMotion ? 0 : pointer.x * 4.0

  const filteredTracks =
    filter === 'ALL' ? TRACKS_DATA : TRACKS_DATA.filter((t) => t.category === filter)

  const pageMeta = COMIC_PAGES[activePage] ?? COMIC_PAGES[0]

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-3 pt-16 pb-8 sm:px-6">
      <div
        className="w-full max-w-6xl transition-transform duration-200 ease-out"
        style={{
          perspective: '1600px',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {/* PAGE 0 — CLOSED PHYSICAL COMIC BOOK COVER */}
        {activePage === 0 && (
          <section
            aria-label="Cover"
            className="relative mx-auto max-w-xl border-[5px] border-[#111111] bg-[#F4EFE6] p-5 text-[#111111] shadow-[10px_10px_0_#E9E2D3,14px_14px_0_#111111] sm:p-8"
            style={HALFTONE_BG}
          >
            {/* Left bound spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-4 border-r-2 border-[#111111]/30 bg-gradient-to-r from-[#111111]/25 to-transparent"
            />

            <div className="pl-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#111111] pb-3">
                <span className="border-2 border-[#111111] bg-[#F4B942] px-2.5 py-0.5 font-['JetBrains_Mono'] text-xs font-bold tracking-wider">
                  {EVENT_DATA.issueNumber}
                </span>
                <span className="font-['JetBrains_Mono'] text-xs font-bold tracking-widest text-[#111111]/80">
                  {EVENT_DATA.editionStamp}
                </span>
              </div>

              <div className="relative mt-5 border-[3px] border-[#111111] bg-[#E63946] p-5 shadow-[6px_6px_0_#111111] sm:p-7">
                <StarburstSvg
                  color="#F4B942"
                  label="36H!"
                  className="-top-6 -right-4 h-20 w-20 !absolute rotate-12"
                />
                <p className="font-['JetBrains_Mono'] text-xs font-bold uppercase tracking-[0.2em] text-[#F4EFE6]">
                  {EVENT_DATA.subtitle}
                </p>
                <h1 className="mt-1 font-['Bangers'] text-6xl leading-none tracking-wide text-[#F4EFE6] drop-shadow-[4px_4px_0_#111111] sm:text-7xl">
                  {EVENT_DATA.masthead}
                </h1>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div className="border-[3px] border-[#111111] bg-[#F4B942] p-4 shadow-[5px_5px_0_#111111]">
                  <p className="font-['Space_Grotesk'] text-sm font-semibold leading-relaxed">
                    {EVENT_DATA.coverCaption}
                  </p>
                </div>

                <div className="inline-flex flex-col items-center border-[3px] border-[#111111] bg-[#F4EFE6] px-4 py-2.5 shadow-[4px_4px_0_#111111]">
                  <svg viewBox="0 0 120 34" className="h-8 w-28" aria-hidden="true">
                    {[4, 10, 14, 21, 26, 33, 39, 44, 52, 58, 63, 71, 77, 84, 90, 96, 103, 110].map(
                      (x, idx) => (
                        <rect
                          key={x}
                          x={x}
                          y="2"
                          width={idx % 3 === 0 ? 4 : 2}
                          height="30"
                          fill="#111111"
                        />
                      )
                    )}
                  </svg>
                  <span className="mt-1 font-['JetBrains_Mono'] text-[10px] font-bold tracking-wider">
                    #2027 • ₹0 ENTRY
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-[#111111] pt-4">
                <button
                  type="button"
                  onClick={onOpenIssue}
                  className="border-[3px] border-[#111111] bg-[#00A8E8] px-6 py-2.5 font-['Bangers'] text-2xl tracking-wider text-[#111111] shadow-[5px_5px_0_#111111] transition-transform hover:-translate-y-0.5"
                >
                  OPEN ISSUE ►
                </button>
                <span className="font-['JetBrains_Mono'] text-[11px] font-bold text-[#111111]/70">
                  SCROLL OR ← / → TO FLIP
                </span>
              </div>
            </div>
          </section>
        )}

        {/* PAGES 1–4 — OPEN TWO-PAGE PHYSICAL COMIC BOOK SPREAD */}
        {activePage > 0 && (
          <div className="relative border-[5px] border-[#111111] bg-[#111111] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.75)] sm:p-2.5">
            {/* Inner Two-Page Newsprint Spread */}
            <div
              className="relative grid min-h-[72vh] bg-[#F4EFE6] text-[#111111] lg:grid-cols-2"
              style={HALFTONE_BG}
            >
              {/* Center Spine Gutter Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#111111]/20 to-transparent lg:block"
              />

              {/* LEFT PAGE */}
              <div className="flex flex-col justify-between border-b-[3px] border-[#111111] p-4 sm:p-6 lg:border-r-[3px] lg:border-b-0">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2">
                    <span className="font-['JetBrains_Mono'] text-[11px] font-bold text-[#E63946]">
                      {EVENT_DATA.issueTag}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] font-bold">
                      {pageMeta.spreadTitle}
                    </span>
                  </div>

                  {/* LEFT PAGE CONTENT BY SPREAD */}
                  {activePage === 1 && (
                    <div className="mt-4">
                      <h2 className="font-['Bangers'] text-4xl tracking-wide">
                        THE TRACKS
                      </h2>
                      <p className="mt-1 font-['Space_Grotesk'] text-xs font-medium text-[#111111]/80">
                        Pick a category below or inspect any track panel directly on the right page.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {TRACK_FILTERS.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setFilter(cat)}
                            className={`border-2 border-[#111111] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-bold ${
                              filter === cat
                                ? 'bg-[#111111] text-[#F4B942]'
                                : 'bg-[#F4EFE6] text-[#111111]'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                      <div className="mt-4 space-y-3">
                        {filteredTracks.slice(0, 2).map((track) => {
                          const isExp = expandedTrackId === track.id
                          return (
                            <article
                              key={track.id}
                              className="border-[3px] border-[#111111] bg-[#F4EFE6] p-3.5 shadow-[4px_4px_0_#111111]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="border border-[#111111] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold"
                                  style={{ backgroundColor: track.accent }}
                                >
                                  {track.code} • {track.category}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setExpandedTrackId(isExp ? '' : track.id)}
                                  className="border border-[#111111] bg-[#F4B942] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold"
                                >
                                  {isExp ? 'LESS ▲' : 'BRIEF ▼'}
                                </button>
                              </div>
                              <h3 className="mt-2 font-['Bangers'] text-2xl tracking-wide">
                                {track.title}
                              </h3>
                              <p className="font-['Space_Grotesk'] text-xs font-medium text-[#111111]/85">
                                {track.tagline}
                              </p>
                              {isExp && (
                                <div className="mt-2.5 space-y-1.5 border-t-2 border-dashed border-[#111111] pt-2">
                                  <p className="font-['Space_Grotesk'] text-xs text-[#111111]/90">
                                    {track.problemFocus}
                                  </p>
                                  <p className="font-['JetBrains_Mono'] text-[10px] font-bold text-[#111111]/75">
                                    {track.teamRules}
                                  </p>
                                </div>
                              )}
                            </article>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {activePage === 2 && (
                    <div className="mt-4">
                      <h2 className="font-['Bangers'] text-4xl tracking-wide">
                        THE SAGA — PART I
                      </h2>
                      <div className="mt-4 space-y-3.5">
                        {TIMELINE_DATA.slice(0, 3).map((stage) => (
                          <article
                            key={stage.id}
                            className="border-[3px] border-[#111111] bg-[#F4EFE6] p-3.5 shadow-[4px_4px_0_#111111]"
                          >
                            <div className="inline-block border-2 border-[#111111] bg-[#F4B942] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold">
                              {stage.narratorBox}
                            </div>
                            <div className="mt-2 flex items-baseline justify-between">
                              <h3 className="font-['Bangers'] text-2xl">{stage.title}</h3>
                              <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#E63946]">
                                {stage.date}
                              </span>
                            </div>
                            <p className="mt-1 font-['Space_Grotesk'] text-xs font-medium text-[#111111]/85">
                              {stage.detail}
                            </p>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePage === 3 && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-['Bangers'] text-4xl tracking-wide">
                          THE LOOT
                        </h2>
                        <StarburstSvg color="#F4B942" label="BOUNTY!" className="h-14 w-14" />
                      </div>
                      <div className="mt-4 border-[3px] border-[#111111] bg-[#E63946] p-5 text-[#F4EFE6] shadow-[6px_6px_0_#111111]">
                        <p className="font-['JetBrains_Mono'] text-xs font-bold tracking-widest">
                          TOTAL PRIZE VAULT
                        </p>
                        <p className="mt-1 font-['Anton'] text-5xl tracking-tight drop-shadow-[3px_3px_0_#111111]">
                          {PRIZES_DATA.totalPool}
                        </p>
                        <p className="mt-2 font-['Space_Grotesk'] text-xs font-semibold">
                          Awarded across Grand Champion, Runner-Up, and Track Bounties on Demo Day.
                        </p>
                      </div>
                      <article className="mt-4 border-[3px] border-[#111111] bg-[#F4EFE6] p-4 shadow-[5px_5px_0_#111111]">
                        <span className="border border-[#111111] bg-[#E63946] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold text-white">
                          {PRIZES_DATA.tiers[0].badge}
                        </span>
                        <h3 className="mt-2 font-['Bangers'] text-3xl">
                          {PRIZES_DATA.tiers[0].title}
                        </h3>
                        <p className="font-['Anton'] text-4xl text-[#E63946]">
                          {PRIZES_DATA.tiers[0].amount}
                        </p>
                        <p className="mt-1 font-['Space_Grotesk'] text-xs font-medium">
                          {PRIZES_DATA.tiers[0].perks}
                        </p>
                      </article>
                    </div>
                  )}

                  {activePage === 4 && (
                    <div className="mt-4 space-y-4">
                      <div>
                        <h2 className="font-['Bangers'] text-4xl tracking-wide">
                          ALLIES & SPONSORS
                        </h2>
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          {SPONSORS_DATA.map((sp) => (
                            <div
                              key={sp.id}
                              className="border-[3px] border-[#111111] bg-[#F4EFE6] p-2.5 shadow-[3px_3px_0_#111111]"
                            >
                              <span
                                className="inline-block border border-[#111111] px-1.5 py-0.5 font-['JetBrains_Mono'] text-[9px] font-bold"
                                style={{ backgroundColor: sp.accent }}
                              >
                                {sp.tier}
                              </span>
                              <p className="mt-1.5 font-['Bangers'] text-lg">{sp.name}</p>
                              <p className="font-['Space_Grotesk'] text-[11px] text-[#111111]/80">
                                {sp.tagline}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        id="comic-register-panel"
                        className="border-[3px] border-[#111111] bg-[#F4B942]/35 p-3.5 shadow-[4px_4px_0_#111111]"
                      >
                        <h3 className="font-['Bangers'] text-2xl">ENTER ISSUE #2027</h3>
                        {teamSubmitted ? (
                          <p className="mt-2 border-2 border-[#111111] bg-[#00A8E8] p-2 font-['JetBrains_Mono'] text-xs font-bold">
                            SQUAD LOGGED! CHECK YOUR INBOX.
                          </p>
                        ) : (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault()
                              setTeamSubmitted(true)
                            }}
                            className="mt-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                          >
                            <input
                              type="text"
                              required
                              placeholder="Team Name"
                              className="border-2 border-[#111111] bg-white px-2 py-1 font-['Space_Grotesk'] text-xs"
                            />
                            <input
                              type="email"
                              required
                              placeholder="captain@college.edu"
                              className="border-2 border-[#111111] bg-white px-2 py-1 font-['Space_Grotesk'] text-xs"
                            />
                            <button
                              type="submit"
                              className="border-2 border-[#111111] bg-[#E63946] px-3 py-1 font-['Bangers'] text-base text-[#F4EFE6]"
                            >
                              LOCK IN ►
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Left Page Footer (Inside the book) */}
                <div className="mt-5 flex items-center justify-between border-t-2 border-[#111111] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectPage(Math.max(0, activePage - 1))}
                    className="inline-flex items-center gap-1 border-2 border-[#111111] bg-[#F4EFE6] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-bold shadow-[2px_2px_0_#111111] hover:bg-[#F4B942]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    PREV PAGE
                  </button>
                  <span className="font-['JetBrains_Mono'] text-[11px] font-bold text-[#111111]/70">
                    {pageMeta.pageCode} • L
                  </span>
                </div>
              </div>

              {/* RIGHT PAGE */}
              <div className="flex flex-col justify-between p-4 sm:p-6">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2">
                    <span className="font-['JetBrains_Mono'] text-[11px] font-bold">
                      {EVENT_DATA.editionStamp}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] font-bold text-[#00A8E8]">
                      SPREAD 0{activePage}
                    </span>
                  </div>

                  {activePage === 1 && (
                    <div className="mt-4 space-y-3">
                      {filteredTracks.slice(2).map((track) => {
                        const isExp = expandedTrackId === track.id
                        return (
                          <article
                            key={track.id}
                            className="border-[3px] border-[#111111] bg-[#F4EFE6] p-3.5 shadow-[4px_4px_0_#111111]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="border border-[#111111] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold"
                                style={{ backgroundColor: track.accent }}
                              >
                                {track.code} • {track.category}
                              </span>
                              <button
                                type="button"
                                onClick={() => setExpandedTrackId(isExp ? '' : track.id)}
                                className="border border-[#111111] bg-[#F4B942] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold"
                              >
                                {isExp ? 'LESS ▲' : 'BRIEF ▼'}
                              </button>
                            </div>
                            <h3 className="mt-2 font-['Bangers'] text-2xl tracking-wide">
                              {track.title}
                            </h3>
                            <p className="font-['Space_Grotesk'] text-xs font-medium text-[#111111]/85">
                              {track.tagline}
                            </p>
                            {isExp && (
                              <div className="mt-2.5 space-y-1.5 border-t-2 border-dashed border-[#111111] pt-2">
                                <p className="font-['Space_Grotesk'] text-xs text-[#111111]/90">
                                  {track.problemFocus}
                                </p>
                                <button
                                  type="button"
                                  onClick={onGoToRegisterPanel}
                                  className="border-2 border-[#111111] bg-[#00A8E8] px-2.5 py-1 font-['Bangers'] text-sm"
                                >
                                  ENTER TRACK ►
                                </button>
                              </div>
                            )}
                          </article>
                        )
                      })}
                      {filteredTracks.length <= 2 && (
                        <div className="border-[3px] border-dashed border-[#111111]/40 p-5 text-center font-['JetBrains_Mono'] text-xs font-bold text-[#111111]/60">
                          FILTERED VIEW — CLICK &quot;ALL&quot; ON LEFT PAGE TO SEE ALL 4 TRACKS
                        </div>
                      )}
                    </div>
                  )}

                  {activePage === 2 && (
                    <div className="mt-4">
                      <h2 className="font-['Bangers'] text-4xl tracking-wide">
                        THE SAGA — FINALE
                      </h2>
                      <div className="mt-4 space-y-3.5">
                        {TIMELINE_DATA.slice(3).map((stage) => (
                          <article
                            key={stage.id}
                            className="border-[3px] border-[#111111] bg-[#F4EFE6] p-3.5 shadow-[4px_4px_0_#111111]"
                          >
                            <div className="inline-block border-2 border-[#111111] bg-[#F4B942] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold">
                              {stage.narratorBox}
                            </div>
                            <div className="mt-2 flex items-baseline justify-between">
                              <h3 className="font-['Bangers'] text-2xl">{stage.title}</h3>
                              <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#E63946]">
                                {stage.date}
                              </span>
                            </div>
                            <p className="mt-1 font-['Space_Grotesk'] text-xs font-medium text-[#111111]/85">
                              {stage.detail}
                            </p>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePage === 3 && (
                    <div className="mt-4 space-y-4">
                      {PRIZES_DATA.tiers.slice(1).map((tier) => (
                        <article
                          key={tier.id}
                          className="border-[3px] border-[#111111] bg-[#F4EFE6] p-4 shadow-[5px_5px_0_#111111]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-['JetBrains_Mono'] text-[10px] font-bold">
                              {tier.rank}
                            </span>
                            <span
                              className="border border-[#111111] px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold"
                              style={{ backgroundColor: tier.accent }}
                            >
                              {tier.badge}
                            </span>
                          </div>
                          <h3 className="mt-2 font-['Bangers'] text-3xl">{tier.title}</h3>
                          <p className="font-['Anton'] text-4xl text-[#E63946]">
                            {tier.amount}
                          </p>
                          <p className="mt-1 font-['Space_Grotesk'] text-xs font-medium">
                            {tier.perks}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}

                  {activePage === 4 && (
                    <div className="mt-4 flex flex-col justify-between gap-4">
                      <div>
                        <h2 className="font-['Bangers'] text-4xl tracking-wide">
                          F.A.Q. BUBBLES
                        </h2>
                        <div className="mt-3 space-y-2">
                          {FAQ_DATA.map((item) => {
                            const isOpen = openFaqId === item.id
                            return (
                              <div
                                key={item.id}
                                className="border-[3px] border-[#111111] bg-[#F4EFE6] shadow-[3px_3px_0_#111111]"
                              >
                                <button
                                  type="button"
                                  onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                                  className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left font-['Space_Grotesk'] text-xs font-bold"
                                >
                                  <span>{item.question}</span>
                                  <ChevronDown
                                    className={`h-4 w-4 shrink-0 transition-transform ${
                                      isOpen ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                                {isOpen && (
                                  <div className="border-t-2 border-[#111111] bg-[#F4B942]/25 px-3 py-2 font-['Space_Grotesk'] text-xs text-[#111111]/90">
                                    {item.answer}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      <footer className="border-[3px] border-[#111111] bg-[#111111] p-3 text-[#F4EFE6]">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-['JetBrains_Mono'] text-[11px]">
                          <span className="inline-flex items-center gap-1 text-[#F4B942]">
                            <MapPin className="h-3.5 w-3.5" />
                            {EVENT_DATA.venue}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#00A8E8]">
                            <Sparkles className="h-3 w-3" />
                            {EVENT_DATA.email}
                          </span>
                        </div>
                      </footer>
                    </div>
                  )}
                </div>

                {/* Right Page Footer (Inside the book) */}
                <div className="mt-5 flex items-center justify-between border-t-2 border-[#111111] pt-3">
                  <span className="font-['JetBrains_Mono'] text-[11px] font-bold text-[#111111]/70">
                    {pageMeta.pageCode} • R
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPage(Math.min(COMIC_PAGES.length - 1, activePage + 1))}
                    disabled={activePage === COMIC_PAGES.length - 1}
                    className="inline-flex items-center gap-1 border-2 border-[#111111] bg-[#F4B942] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-bold shadow-[2px_2px_0_#111111] disabled:opacity-40"
                  >
                    NEXT PAGE
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

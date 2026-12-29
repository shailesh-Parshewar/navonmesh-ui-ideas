import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react'

export const Route = createFileRoute('/banners')({
  component: ConceptBannersPage,
})

function ConceptBannersPage() {
  return (
    <div className="min-h-screen bg-[#0B131E] px-4 py-12 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-slate-300 transition hover:border-emerald-400/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK TO HUB
            </Link>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Navonmesh 24H — Concept Banners
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Event hero banners crafted from each of the 7 UI prototypes (1st Jan Reg Open • 27th Jan Close • Feb 27 Hackathon • ₹1,75,000 Pool).
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald-300">
            <Layers className="h-3.5 w-3.5" />
            7 IDEA BANNERS
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {/* BANNER 01 — HIGHWAY DRIVE */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 01 // HIGHWAY EMERALD DRIVE</span>
              <Link to="/idea-1" className="inline-flex items-center gap-1 text-emerald-300 hover:underline">
                Open Idea 1 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-[#07131E] via-[#0B2230] to-[#081A18] p-6 shadow-2xl sm:p-10">
              {/* Road perspective lines */}
              <svg viewBox="0 0 1200 320" className="pointer-events-none absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
                <polygon points="480,320 720,320 620,160 580,160" fill="#1E293B" />
                <line x1="600" y1="165" x2="600" y2="320" stroke="#F59E0B" strokeWidth="6" strokeDasharray="18 16" />
              </svg>
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-950/80 px-3 py-1 font-mono text-xs font-bold tracking-wider text-emerald-300">
                    24-HOUR COLLEGE HACKATHON • FEB 27
                  </span>
                  <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                    NAVONMESH
                  </h2>
                  <p className="mt-2 max-w-lg text-sm text-slate-300 sm:text-base">
                    Hit the highway from Jan 1 registrations through screening to the 24-hour finale.
                  </p>
                </div>
                {/* Highway Signboard */}
                <div className="shrink-0 rounded-xl border-4 border-white bg-[#0F6B4E] px-6 py-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center justify-between gap-4 border-b border-white/30 pb-1.5 font-mono text-[11px] font-bold">
                    <span>EXIT 27</span>
                    <span className="text-amber-300">PRIZE POOL</span>
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-amber-300 sm:text-4xl">
                    ₹1,75,000
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-emerald-100">
                    REG OPENS JAN 1 • CLOSES JAN 27
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 02 — THE MIRROR DESK */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 02 // THE MIRROR DESK (3D WORKSPACE)</span>
              <Link to="/idea-2" className="inline-flex items-center gap-1 text-amber-300 hover:underline">
                Open Idea 2 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-amber-700/50 bg-[#1B120B] p-6 shadow-2xl sm:p-10">
              <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-amber-500/20 blur-[90px]" />
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.25em] text-amber-400">
                    THROUGH THE MAGNIFYING GLASS
                  </p>
                  <h2
                    className="mt-3 text-4xl font-bold tracking-wide text-[#F4E7CC] sm:text-6xl"
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    NAVONMESH
                  </h2>
                  <p
                    className="mt-2 max-w-lg text-sm italic text-[#D9C7A3] sm:text-base"
                    style={{ fontFamily: "'IM Fell English', serif" }}
                  >
                    Uncover the expedition chart, candlelit noticeboard, and the 24-hour mirror-world challenge.
                  </p>
                </div>
                {/* Aged Chart Parchment Card */}
                <div className="shrink-0 rotate-1 rounded-md border-2 border-[#8B6F47] bg-[#E8D9B5] px-6 py-4 text-[#2B1D0E] shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
                  <p className="font-mono text-[10px] font-bold tracking-widest text-[#7C4A1D]">
                    EXPEDITION CHART // FEB 27
                  </p>
                  <p className="mt-1 text-3xl font-bold" style={{ fontFamily: "'Cinzel', serif" }}>
                    ₹1,75,000
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold">
                    JAN 1 → JAN 27 → FEB 27
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 03 — INDIE COMIC BOOK */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 03 // INDIE COMIC BOOK ISSUE #01</span>
              <Link to="/idea-3" className="inline-flex items-center gap-1 text-orange-300 hover:underline">
                Open Idea 3 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div
              className="relative overflow-hidden border-4 border-[#251C2D] bg-[#FFF1D6] p-6 text-[#251C2D] shadow-[8px_8px_0_#251C2D] sm:p-10"
              style={{
                backgroundImage: 'radial-gradient(rgba(37, 28, 45, 0.12) 1.4px, transparent 1.4px)',
                backgroundSize: '12px 12px',
              }}
            >
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-block border-[3px] border-[#251C2D] bg-[#B79AE8] px-3 py-1 font-['Barlow_Condensed'] text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#251C2D]">
                    ISSUE #01 • 24H HACKATHON
                  </span>
                  <h2 className="mt-3 font-['Bangers'] text-5xl tracking-wider text-[#F47735] drop-shadow-[4px_4px_0_#251C2D] sm:text-7xl">
                    NAVONMESH!
                  </h2>
                  <p className="mt-1 max-w-lg font-['DM_Sans'] text-sm font-bold text-[#251C2D] sm:text-base">
                    24 hours of code, caffeine, and comic-book chaos. Registrations open January 1!
                  </p>
                </div>
                <div className="shrink-0 -rotate-2 border-4 border-[#251C2D] bg-[#FFD35A] px-6 py-4 shadow-[6px_6px_0_#251C2D]">
                  <p className="font-['Barlow_Condensed'] text-sm font-extrabold uppercase">
                    THE BIG REVEAL
                  </p>
                  <p className="font-['Bangers'] text-4xl tracking-wide text-[#251C2D]">
                    ₹1,75,000 POOL
                  </p>
                  <p className="font-['DM_Sans'] text-xs font-bold">
                    HACKATHON DAY: FEB 27
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 04 — SURVIVE THE DESERT (DUNE) */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 04 // DUNE-INSPIRED DESERT EXPEDITION</span>
              <Link to="/idea-4" className="inline-flex items-center gap-1 text-[#D6B77D] hover:underline">
                Open Idea 4 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-[#D6B77D]/40 bg-gradient-to-r from-[#171611] via-[#2A2319] to-[#4B4030] p-6 text-[#F1E4C5] shadow-2xl sm:p-10">
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.28em] text-[#D6B77D]">
                    THE DESERT IS CALLING // FEB 27
                  </p>
                  <h2 className="mt-3 font-['Orbitron'] text-4xl font-extrabold tracking-[0.14em] text-[#F1E4C5] sm:text-5xl">
                    NAVONMESH
                  </h2>
                  <p className="mt-2 max-w-lg font-['Rajdhani'] text-base font-semibold tracking-wide text-[#D6B77D]">
                    SURVIVE SHAI-HULUD. BUILD FOR 24 HOURS. CLAIM THE FIRST PRIZE.
                  </p>
                </div>
                <div className="shrink-0 border border-[#D6B77D]/60 bg-[#171611]/90 px-6 py-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#9B7950]">
                    FIRST PRIZE // TOTAL POOL
                  </p>
                  <p className="mt-1 font-['Orbitron'] text-2xl font-bold text-[#D6B77D] sm:text-3xl">
                    ₹85,000 / ₹1,75,000
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#F1E4C5]/75">
                    THUMPER ACTIVE • JAN 1 – FEB 27
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 05 — 3D GRAPHIC NOVEL */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 05 // 3D GRAPHIC NOVEL (#2027)</span>
              <Link to="/idea-5" className="inline-flex items-center gap-1 text-cyan-300 hover:underline">
                Open Idea 5 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden border-[4px] border-[#111111] bg-[#0B0E14] p-6 sm:p-10">
              <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 border-[4px] border-[#111111] bg-[#F4EFE6] p-6 text-[#111111] shadow-[10px_10px_0_#E63946] md:flex-row md:items-center">
                <div>
                  <span className="border-2 border-[#111111] bg-[#F4B942] px-2.5 py-0.5 font-['JetBrains_Mono'] text-xs font-bold">
                    ISSUE #2027 • ₹0 ENTRY • PUNE
                  </span>
                  <h2 className="mt-3 font-['Bangers'] text-5xl tracking-wide text-[#E63946] drop-shadow-[3px_3px_0_#111111] sm:text-6xl">
                    NAVONMESH 2027
                  </h2>
                  <p className="mt-1 max-w-md font-['Space_Grotesk'] text-sm font-semibold">
                    Flip through Tracks, The Saga, and The Loot inside an interactive 3D comic spread.
                  </p>
                </div>
                <div className="shrink-0 border-[3px] border-[#111111] bg-[#00A8E8] px-6 py-4 shadow-[5px_5px_0_#111111]">
                  <p className="font-['JetBrains_Mono'] text-xs font-bold">PRIZE VAULT</p>
                  <p className="font-['Anton'] text-4xl text-[#111111]">₹3,00,000</p>
                  <p className="font-['JetBrains_Mono'] text-[11px] font-bold">36H GRAPHIC HACKATHON</p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 06 — MINECRAFT VOXEL ADVENTURE */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 06 // MINECRAFT VOXEL ADVENTURE</span>
              <Link to="/idea-6" className="inline-flex items-center gap-1 text-purple-300 hover:underline">
                Open Idea 6 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden border-2 border-purple-500/60 bg-gradient-to-r from-[#1c2b18] via-[#2e0a07] to-[#120624] p-6 text-white shadow-2xl sm:p-10">
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="border border-purple-400/60 bg-purple-950/80 px-3 py-1 font-mono text-xs font-bold text-purple-200">
                    OVERWORLD → NETHER → STRONGHOLD → THE END
                  </span>
                  <h2
                    className="mt-3 font-['Anton'] text-5xl tracking-[0.1em] text-stone-100 sm:text-6xl"
                    style={{ textShadow: '0 5px 0 #1c1917' }}
                  >
                    NAVONMESH
                  </h2>
                  <p className="mt-2 max-w-lg font-mono text-xs font-bold text-amber-300 sm:text-sm">
                    FEBRUARY 27 — THE FINAL BATTLE • 24 HOURS. ONE FINAL CHALLENGE.
                  </p>
                </div>
                <div className="shrink-0 border-2 border-amber-400 bg-stone-950/90 px-6 py-4 text-center">
                  <p className="font-mono text-[10px] font-bold text-orange-400">
                    SURVIVE THE END
                  </p>
                  <p className="mt-1 font-['Anton'] text-4xl text-amber-300">₹1,75,000</p>
                  <p className="font-mono text-[11px] text-stone-300">FIRST PRIZE: ₹85,000</p>
                </div>
              </div>
            </div>
          </section>

          {/* BANNER 07 — NEW SUPER MARIO WORLD 1-1 */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>BANNER 07 // NEW SUPER MARIO WORLD 1-1</span>
              <Link to="/idea-7" className="inline-flex items-center gap-1 text-sky-300 hover:underline">
                Open Idea 7 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative overflow-hidden border-4 border-[#0F172A] bg-gradient-to-b from-[#0284C7] via-[#38BDF8] to-[#BAE6FD] p-6 text-[#0F172A] shadow-[8px_8px_0_#0F172A] sm:p-10">
              <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-5 border-t-4 border-[#15803D] bg-[#22C55E]" />
              <div className="relative mb-3 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-block border-2 border-[#0F172A] bg-[#FACC15] px-2.5 py-1 font-['Press_Start_2P'] text-[10px]">
                    WORLD 1-1 • 24H HACKATHON
                  </span>
                  <h2 className="mt-3 font-['Press_Start_2P'] text-3xl text-white drop-shadow-[4px_4px_0_#0F172A] sm:text-5xl">
                    NAVONMESH
                  </h2>
                  <p className="mt-3 max-w-lg font-sans text-sm font-bold text-[#0F172A] sm:text-base">
                    Scroll to run, bonk the ? Prize Block, and slide down the Fortress Flagpole!
                  </p>
                </div>
                <div className="shrink-0 border-4 border-[#0F172A] bg-[#FEF3C7] px-6 py-4 shadow-[5px_5px_0_#0F172A]">
                  <p className="font-['Press_Start_2P'] text-[10px] text-[#D97706]">
                    ? PRIZE BLOCK
                  </p>
                  <p className="mt-2 font-['Press_Start_2P'] text-xl text-[#E11D48] sm:text-2xl">
                    ₹1,75,000
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-bold text-[#0F172A]">
                    JAN 1 • JAN 27 • FEB 27
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

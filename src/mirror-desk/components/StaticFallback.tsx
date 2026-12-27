import { EVENT_DATA } from '../data/eventData'

/**
 * Accessible static fallback for devices without WebGL or with prefers-reduced-motion.
 */
export function StaticFallback() {
  return (
    <div className="min-h-screen bg-[#241734] px-6 py-12 text-[#FFF3E0]">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="rounded-2xl border border-[#C9A87C]/30 bg-[#322048] p-8 text-center">
          <span className="rounded-full bg-orange-500 px-3 py-1 font-mono text-xs font-bold text-white">
            {EVENT_DATA.tagline}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold">{EVENT_DATA.name} — The Mirror Desk</h1>
          <p className="mt-2 text-sm text-[#E9D8FD]/80">
            Simplified view (reduced motion or WebGL unavailable).
          </p>
        </header>

        <section>
          <h2 className="font-display text-2xl font-bold text-orange-300">Timeline</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {EVENT_DATA.milestones.map((m) => (
              <div key={m.id} className="rounded-xl border border-[#C9A87C]/40 bg-[#FFF7EA] p-5 text-[#2D1A12]">
                <div className="font-mono text-xs font-bold text-orange-700">
                  {m.number} • {m.date}
                </div>
                <div className="mt-1 font-display text-xl font-bold">{m.title}</div>
                <p className="mt-1 text-xs text-[#5C3D2E]">{m.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-orange-400/40 bg-[#322048] p-8 text-center">
          <div className="font-mono text-xs font-bold text-orange-300">
            {EVENT_DATA.prizePool.subtitle}
          </div>
          <div className="mt-2 font-display text-5xl font-bold text-white">
            {EVENT_DATA.prizePool.total}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-orange-300">Problem Categories</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {EVENT_DATA.categories.map((c) => (
              <div key={c.id} className="rounded-xl border border-white/10 bg-[#322048] p-5">
                <div className="font-display text-lg font-bold">{c.title}</div>
                <p className="mt-1 text-xs text-[#E9D8FD]/80">{c.tagline}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

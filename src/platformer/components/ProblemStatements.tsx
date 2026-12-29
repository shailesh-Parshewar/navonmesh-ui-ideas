import { PLATFORMER_DATA } from '../data/platformerData'

interface ProblemStatementsProps {
  visible: boolean
}

export function ProblemStatements({ visible }: ProblemStatementsProps) {
  return (
    <section
      aria-label="Problem Statements"
      className={`pointer-events-auto fixed inset-x-0 bottom-[118px] z-40 mx-auto max-w-5xl px-4 transition-all duration-500 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <div className="border-4 border-[#1B2632] bg-[#FFFDF5]/95 p-4 text-[#1B2632] shadow-[8px_8px_0_#1B2632] backdrop-blur-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#E2E8F0] pb-3">
          <div>
            <p className="platformer-display text-[10px] text-[#0284C7]">
              CASTLE CLEAR • STAGE COMPLETE
            </p>
            <h2
              className="platformer-display mt-1.5 text-[#1B2632]"
              style={{ fontSize: 'var(--heading-lg)' }}
            >
              PROBLEM STATEMENTS
            </h2>
          </div>
          <span className="platformer-display bg-[#FACC15] px-2.5 py-1 text-[10px] text-[#1B2632] border-2 border-[#1B2632]">
            6 DOMAINS
          </span>
        </div>

        <div className="mt-4 grid max-h-[42vh] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMER_DATA.problemStatements.map((ps) => (
            <article
              key={ps.id}
              className="border-2 border-[#1B2632] bg-white p-3.5 shadow-[3px_3px_0_#1B2632]"
            >
              <span className="platformer-display text-[9px] text-[#E11D48]">
                {ps.category}
              </span>
              <h3 className="platformer-display mt-1.5 text-xs text-[#1B2632]">
                {ps.title}
              </h3>
              <p
                className="mt-1.5 leading-relaxed text-[#475569]"
                style={{ fontSize: 'var(--body-sm)' }}
              >
                {ps.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

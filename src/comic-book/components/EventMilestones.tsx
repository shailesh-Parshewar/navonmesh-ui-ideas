import { COMIC_DATA, type ComicMilestone } from '../data/comicData'
import { MilestoneIllustration } from './ComicIllustrations'
import { ActionBurst, ComicPanel, HalftoneBackground } from './ComicPrimitives'

function MilestonePanel({ milestone }: { milestone: ComicMilestone }) {
  return (
    <ComicPanel
      bg={milestone.bg}
      className={`milestone-panel group p-6 transition-transform duration-200 hover:-translate-y-1 ${milestone.tilt}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className="inline-block border-[2.5px] border-[#251C2D] bg-[#251C2D] px-2.5 py-0.5 text-xs font-bold tracking-widest text-[#FFF1D6]"
            style={{ fontFamily: 'var(--font-comic-heading)' }}
          >
            SCENE {milestone.number} • {milestone.date}
          </span>
          <h3
            className="mt-3 text-3xl font-extrabold uppercase leading-none text-[#251C2D] sm:text-4xl"
            style={{ fontFamily: 'var(--font-comic-heading)' }}
          >
            {milestone.title}
          </h3>
        </div>

        <div className="-mr-2 -mt-4 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
          <MilestoneIllustration type={milestone.type} />
        </div>
      </div>

      <p
        className="mt-3 text-base font-medium leading-relaxed text-[#251C2D]"
        style={{ fontFamily: 'var(--font-comic-body)' }}
      >
        {milestone.caption}
      </p>

      <div className="mt-4 flex justify-end">
        <ActionBurst text={milestone.callout} bg="#FFF1D6" className="scale-75" />
      </div>
    </ComicPanel>
  )
}

export function EventMilestones() {
  return (
    <section
      id="schedule"
      className="relative overflow-hidden border-b-[4px] border-[#251C2D] bg-[#FFF1D6] px-5 py-20 sm:px-10"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.07} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span
              className="inline-block border-[2.5px] border-[#251C2D] bg-[#F47735] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#251C2D] shadow-[3px_3px_0px_#251C2D]"
              style={{ fontFamily: 'var(--font-comic-heading)' }}
            >
              CHAPTER 02: KEY DATES
            </span>
            <h2
              className="mt-3 text-5xl tracking-wide text-[#251C2D] sm:text-6xl"
              style={{ fontFamily: 'var(--font-comic-hero)' }}
            >
              COMIC MOMENTS
            </h2>
          </div>
          <p
            className="max-w-sm border-l-[4px] border-[#251C2D] pl-3 text-sm font-medium text-[#251C2D]"
            style={{ fontFamily: 'var(--font-comic-body)' }}
          >
            Four standalone moments from launch day to the 24-hour arena. No boring timelines!
          </p>
        </div>

        {/* Individual Comic Moments (intentionally NO connecting timeline line or chart) */}
        <div className="grid gap-8 md:grid-cols-2">
          {COMIC_DATA.milestones.map((m) => (
            <MilestonePanel key={m.id} milestone={m} />
          ))}
        </div>
      </div>
    </section>
  )
}

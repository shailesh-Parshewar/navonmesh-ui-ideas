import type { Milestone } from '../data/platformerData'
import { SpriteTile } from './SpriteTile'

interface MilestoneSignProps {
  milestone: Milestone
}

export function MilestoneSign({ milestone }: MilestoneSignProps) {
  return (
    <article
      className="absolute bottom-[108px] flex flex-col items-center"
      style={{ left: `${milestone.position}vw`, transform: 'translateX(-50%)' }}
    >
      {/* Consistent Midground Information Card */}
      <div className="mb-4 w-[280px] border-4 border-[#1B2632] bg-[#FFFDF5] p-4 text-[#1B2632] shadow-[6px_6px_0_#1B2632] sm:w-[330px]">
        <p className="platformer-display text-[10px] font-bold text-[#D97706]">
          {milestone.date}
        </p>
        <h2
          className="platformer-display mt-2 text-[#1B2632]"
          style={{ fontSize: 'var(--heading-lg)' }}
        >
          {milestone.title}
        </h2>
        {milestone.description && (
          <p
            className="mt-2 font-medium leading-relaxed text-[#334155]"
            style={{ fontSize: 'var(--body-sm)' }}
          >
            {milestone.description}
          </p>
        )}
      </div>

      {/* Floating Brick Platform + Signpost */}
      <div className="mb-6 flex items-center">
        <SpriteTile col={9} row={0} size={44} />
        <SpriteTile col={9} row={0} size={44} />
        <SpriteTile col={9} row={0} size={44} />
      </div>
      <SpriteTile col={5} row={4} size={52} alt={`${milestone.title} signpost`} />
    </article>
  )
}

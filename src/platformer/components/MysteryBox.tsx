import { PLATFORMER_DATA } from '../data/platformerData'
import { SpriteTile } from './SpriteTile'

interface MysteryBoxProps {
  progress: number
  leftVw: number
}

export function MysteryBox({ progress, leftVw }: MysteryBoxProps) {
  // Character hits box at progress ~ 0.525; stays activated for progress >= 0.525 (reversible!)
  const activated = progress >= 0.525
  const impactWindow = progress >= 0.515 && progress <= 0.555
  const shakeY = impactWindow ? Math.sin(((progress - 0.515) / 0.04) * Math.PI) * -18 : 0

  return (
    <section
      aria-label="Prize Pool Reveal"
      className="absolute bottom-[108px] flex flex-col items-center"
      style={{ left: `${leftVw}vw`, transform: 'translateX(-50%)' }}
    >
      {/* Prize Pool Reveal in the same Milestone Information Layer */}
      <div
        className={`mb-6 w-[300px] border-4 border-[#1B2632] bg-[#FFFDF5] p-5 text-[#1B2632] shadow-[6px_6px_0_#1B2632] transition-all duration-300 sm:w-[390px] ${
          activated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="platformer-display text-[10px] text-[#D97706]">
            {PLATFORMER_DATA.prizePool.headline}
          </span>
          <SpriteTile col={11} row={7} size={28} />
        </div>
        <p
          className="platformer-display mt-2 text-[#E11D48]"
          style={{ fontSize: 'var(--heading-xl)' }}
        >
          {PLATFORMER_DATA.prizePool.total}
        </p>
        <div className="mt-3 space-y-2 border-t-2 border-[#E2E8F0] pt-3">
          {PLATFORMER_DATA.prizePool.prizes.map((p) => (
            <div key={p.id} className="flex items-baseline justify-between gap-2">
              <div>
                <p className="platformer-display text-[10px] text-[#1B2632]">{p.title}</p>
                {p.description && (
                  <p className="mt-0.5 text-xs text-[#475569]">{p.description}</p>
                )}
              </div>
              {p.amount && (
                <span className="platformer-display shrink-0 text-xs text-[#0284C7]">
                  {p.amount}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Coin Burst + Mystery Block */}
      <div className="relative mb-[120px] flex items-center">
        {activated && (
          <div className=" -top-12 left-1/2 -translate-x-1/2 absolute flex gap-2">
            <SpriteTile col={11} row={7} size={32} />
            <SpriteTile col={11} row={7} size={32} />
          </div>
        )}
        <SpriteTile col={9} row={0} size={52} />
        <div style={{ transform: `translate3d(0, ${shakeY}px, 0)` }}>
          <SpriteTile
            col={10}
            row={activated ? 1 : 0}
            size={56}
            alt="Mystery Prize Block"
          />
        </div>
        <SpriteTile col={9} row={0} size={52} />
      </div>
    </section>
  )
}

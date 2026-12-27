import { COMIC_DATA } from '../data/comicData'
import { TrophyIllustration } from './ComicIllustrations'
import { ActionBurst, ComicPanel, HalftoneBackground } from './ComicPrimitives'

export function PrizePoolSection() {
  return (
    <section
      id="prizes"
      className="relative overflow-hidden border-b-[4px] border-[#251C2D] bg-[#F47735] px-5 py-24 sm:px-10"
    >
      <HalftoneBackground dotColor="#251C2D" opacity={0.1} />

      {/* Radial Starburst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-conic-gradient(from 12deg at 50% 50%, #FFD35A 0deg 8deg, transparent 8deg 20deg)',
        }}
      />

      {/* Decorative Confetti Shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="comic-confetti absolute left-[8%] top-[16%] h-5 w-5 rotate-12 border-[2.5px] border-[#251C2D] bg-[#FFD35A]" />
        <span className="comic-confetti absolute right-[12%] top-[20%] h-6 w-6 rounded-full border-[2.5px] border-[#251C2D] bg-[#B79AE8]" />
        <span className="comic-confetti absolute bottom-[18%] left-[14%] h-6 w-6 -rotate-12 rounded-full border-[2.5px] border-[#251C2D] bg-[#FFF1D6]" />
        <span className="comic-confetti absolute bottom-[22%] right-[10%] h-5 w-5 rotate-45 border-[2.5px] border-[#251C2D] bg-[#FFD35A]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-4 inline-block -rotate-2">
          <ActionBurst text="JACKPOT!" bg="#FFD35A" />
        </div>

        <ComicPanel bg="#FFF1D6" className="prize-reveal-panel p-8 sm:p-12" shadow="10px 10px 0px #251C2D">
          <div className="flex flex-col items-center">
            <div className="prize-trophy -mt-20 mb-2">
              <TrophyIllustration />
            </div>

            <span
              className="border-[2.5px] border-[#251C2D] bg-[#B79AE8] px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#251C2D]"
              style={{ fontFamily: 'var(--font-comic-heading)' }}
            >
              THE BIG REVEAL • TOTAL PRIZE POOL
            </span>

            <div
              className="prize-counter mt-4 text-6xl tracking-wide text-[#251C2D] sm:text-8xl"
              style={{
                fontFamily: 'var(--font-comic-hero)',
                textShadow: '4px 4px 0px #FFD35A',
              }}
            >
              {COMIC_DATA.prizeFormatted}
            </div>

            <p
              className="mt-4 max-w-lg text-base font-bold text-[#251C2D] sm:text-lg"
              style={{ fontFamily: 'var(--font-comic-body)' }}
            >
              {COMIC_DATA.prizeNote}
            </p>
          </div>
        </ComicPanel>
      </div>
    </section>
  )
}

import { SpriteTile } from './SpriteTile'

interface GameBackgroundProps {
  progress: number
}

// Shared world-coordinate parallax layers derived strictly from scroll progress (0..1)
export function GameBackground({ progress }: GameBackgroundProps) {
  // World spans 0..420vw horizontally; layers scale cleanly at distinct parallax factors
  const farBgOffset = -progress * 48
  const cloudOffset = -progress * 95
  const midOffset = -progress * 210

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#DFF6F5]">
      {/* Layer 1: Far Background — Repeating Kenney Sky & Distant Rolling Hills (Slowest: 0.15x) */}
      <div
        className="platformer-pixel absolute inset-x-0 bottom-[100px] top-0 flex will-change-transform"
        style={{
          width: '260vw',
          transform: `translate3d(${farBgOffset}vw, 0, 0)`,
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full w-[45vw] shrink-0"
            style={{
              backgroundImage: "url('/assets/platformer/tilemap-backgrounds_packed.png')",
              backgroundSize: '200% 100%',
              backgroundPosition: '0% 100%',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}
      </div>

      {/* Layer 2: Background — Sprite Clouds (Slow: 0.30x) */}
      <div
        className="absolute inset-x-0 top-14 flex items-center gap-[22vw] will-change-transform sm:top-20"
        style={{
          width: '300vw',
          transform: `translate3d(${cloudOffset}vw, 0, 0)`,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="flex shrink-0 items-center"
            style={{ marginTop: `${(idx % 3) * 28}px` }}
          >
            <SpriteTile col={13} row={7} size={48} />
            <SpriteTile col={14} row={7} size={48} />
            <SpriteTile col={15} row={7} size={48} />
          </div>
        ))}
      </div>

      {/* Layer 3: Midground — Trees, Bushes & Scenery Props (Medium: 0.65x) */}
      <div
        className="absolute bottom-[108px] left-0 flex items-end will-change-transform"
        style={{
          width: '340vw',
          transform: `translate3d(${midOffset}vw, 0, 0)`,
        }}
      >
        {[12, 48, 86, 128, 166, 208, 250, 290].map((leftVw, i) => (
          <div
            key={leftVw}
            className="absolute bottom-0 flex items-end gap-3"
            style={{ left: `${leftVw}vw` }}
          >
            <SpriteTile col={i % 2 === 0 ? 4 : 5} row={6} size={44} />
            {i % 2 === 1 && (
              <div className="flex flex-col items-center">
                <SpriteTile col={17} row={4} size={48} />
                <SpriteTile col={17} row={5} size={48} />
                <SpriteTile col={17} row={6} size={48} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

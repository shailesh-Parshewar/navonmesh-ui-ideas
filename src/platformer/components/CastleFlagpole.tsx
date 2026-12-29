import { SpriteTile } from './SpriteTile'

interface CastleFlagpoleProps {
  progress: number
  flagpoleVw: number
  castleVw: number
}

export function CastleFlagpole({ progress, flagpoleVw, castleVw }: CastleFlagpoleProps) {
  // Flag descends cleanly as character slides down flagpole (0.82 -> 0.88)
  const slideT =
    progress <= 0.82
      ? 0
      : progress >= 0.88
      ? 1
      : (progress - 0.82) / 0.06

  const flagDropPx = slideT * 140

  return (
    <>
      {/* Flagpole */}
      <div
        className="absolute bottom-[108px] flex flex-col items-center"
        style={{ left: `${flagpoleVw}vw`, transform: 'translateX(-50%)' }}
      >
        <div className="relative flex flex-col items-center">
          <div
            className="absolute -right-[38px] top-1 z-10 will-change-transform"
            style={{ transform: `translate3d(0, ${flagDropPx}px, 0)` }}
          >
            <SpriteTile col={12} row={5} size={44} alt="Level Goal Flag" />
          </div>
          <SpriteTile col={9} row={3} size={44} />
          <SpriteTile col={9} row={4} size={44} />
          <SpriteTile col={9} row={4} size={44} />
          <SpriteTile col={9} row={4} size={44} />
          <SpriteTile col={9} row={4} size={44} />
        </div>
      </div>

      {/* Brick Castle built from Kenney tiles */}
      <div
        className="absolute bottom-[108px] flex flex-col items-center"
        style={{ left: `${castleVw}vw`, transform: 'translateX(-50%)' }}
      >
        {/* Battlements */}
        <div className="flex gap-9">
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
        </div>
        {/* Upper wall */}
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <SpriteTile key={i} col={9} row={0} size={44} />
          ))}
        </div>
        {/* Mid wall with door top */}
        <div className="flex">
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={10} row={5} size={44} />
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
        </div>
        {/* Lower wall with castle door */}
        <div className="flex">
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={10} row={6} size={44} />
          <SpriteTile col={9} row={0} size={44} />
          <SpriteTile col={9} row={0} size={44} />
        </div>
      </div>
    </>
  )
}

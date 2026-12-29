interface GameCharacterProps {
  progress: number
  isMoving: boolean
  walkFrame: 0 | 1
}

// Main character anchored near left-center while the world scrolls horizontally.
// Context-sensitive animations: Idle at start, Run on scroll, Jump at Mystery Box (~0.52), Slide down Flagpole (~0.84).
export function GameCharacter({ progress, isMoving, walkFrame }: GameCharacterProps) {
  // Mystery Box jump arc (progress 0.49 -> 0.56)
  let jumpY = 0
  let isJumping = false
  if (progress >= 0.49 && progress <= 0.56) {
    const t = (progress - 0.49) / 0.07
    jumpY = Math.sin(t * Math.PI) * 118
    isJumping = true
  }

  // Flagpole approach jump & slide down (progress 0.80 -> 0.87)
  if (progress >= 0.80 && progress <= 0.87) {
    const t = (progress - 0.80) / 0.07
    if (t < 0.35) {
      jumpY = (t / 0.35) * 124
    } else {
      jumpY = (1 - (t - 0.35) / 0.65) * 124
    }
    isJumping = true
  }

  const src =
    isJumping || (isMoving && walkFrame === 1)
      ? '/assets/platformer/char_1.png'
      : '/assets/platformer/char_0.png'

  return (
    <div
      className="pointer-events-none fixed bottom-[108px] left-[16vw] z-30 will-change-transform sm:left-[22vw]"
      style={{
        transform: `translate3d(0, ${-jumpY}px, 0)`,
      }}
    >
      <img
        src={src}
        alt="Navonmesh Explorer"
        width={68}
        height={68}
        className="platformer-pixel h-[56px] w-[56px] object-contain sm:h-[68px] sm:w-[68px]"
      />
    </div>
  )
}

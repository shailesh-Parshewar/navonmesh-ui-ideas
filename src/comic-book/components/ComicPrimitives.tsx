import type { ReactNode } from 'react'

export function HalftoneBackground({
  dotColor = '#251C2D',
  opacity = 0.08,
  className = '',
}: {
  dotColor?: string
  opacity?: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        opacity,
        backgroundImage: `radial-gradient(${dotColor} 1.5px, transparent 1.5px)`,
        backgroundSize: '12px 12px',
      }}
    />
  )
}

export function ComicPanel({
  children,
  className = '',
  bg = '#FFF1D6',
  shadow = '6px 6px 0px #251C2D',
}: {
  children: ReactNode
  className?: string
  bg?: string
  shadow?: string
}) {
  return (
    <div
      className={`relative border-[3.5px] border-[#251C2D] ${className}`}
      style={{ backgroundColor: bg, boxShadow: shadow }}
    >
      {children}
    </div>
  )
}

export function SpeechBubble({
  children,
  className = '',
  bg = '#FFF1D6',
  tailSide = 'bottom-left',
}: {
  children: ReactNode
  className?: string
  bg?: string
  tailSide?: 'bottom-left' | 'bottom-right' | 'top-left'
}) {
  const tailPos =
    tailSide === 'bottom-right'
      ? 'right-7 -bottom-3.5 rotate-45 border-r-[3px] border-b-[3px]'
      : tailSide === 'top-left'
        ? 'left-7 -top-3.5 rotate-45 border-l-[3px] border-t-[3px]'
        : 'left-7 -bottom-3.5 rotate-45 border-r-[3px] border-b-[3px]'

  return (
    <div
      className={`relative rounded-2xl border-[3px] border-[#251C2D] px-5 py-3.5 text-[#251C2D] shadow-[4px_4px_0px_#251C2D] ${className}`}
      style={{ backgroundColor: bg }}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute h-5 w-5 border-[#251C2D] ${tailPos}`}
        style={{ backgroundColor: bg }}
      />
    </div>
  )
}

export function ActionBurst({
  text,
  bg = '#FFD35A',
  className = '',
}: {
  text: string
  bg?: string
  className?: string
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 140 100" className="h-20 w-28 drop-shadow-[3px_3px_0px_#251C2D]">
        <polygon
          points="70,4 85,26 116,12 108,40 136,50 108,62 120,88 88,76 70,96 52,76 20,88 32,62 4,50 32,40 24,12 55,26"
          fill={bg}
          stroke="#251C2D"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="absolute text-lg tracking-wider text-[#251C2D]"
        style={{ fontFamily: 'var(--font-comic-hero)' }}
      >
        {text}
      </span>
    </div>
  )
}

export function ComicButton({
  children,
  onClick,
  href,
  bg = '#F47735',
  textColor = '#251C2D',
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  href?: string
  bg?: string
  textColor?: string
  className?: string
}) {
  const base =
    'inline-flex items-center justify-center gap-2 border-[3.5px] border-[#251C2D] px-6 py-3 font-bold uppercase tracking-wider shadow-[5px_5px_0px_#251C2D] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#251C2D] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0px_#251C2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#251C2D]'

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${className}`}
        style={{
          backgroundColor: bg,
          color: textColor,
          fontFamily: 'var(--font-comic-heading)',
        }}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${className}`}
      style={{
        backgroundColor: bg,
        color: textColor,
        fontFamily: 'var(--font-comic-heading)',
      }}
    >
      {children}
    </button>
  )
}

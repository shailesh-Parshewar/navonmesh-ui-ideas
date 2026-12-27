export function MascotHeroIllustration() {
  return (
    <svg viewBox="0 0 360 320" className="h-auto w-full max-w-[360px]" fill="none">
      {/* Speed lines */}
      <line x1="24" y1="78" x2="86" y2="96" stroke="#251C2D" strokeWidth="4" strokeLinecap="round" />
      <line x1="18" y1="128" x2="72" y2="128" stroke="#251C2D" strokeWidth="4" strokeLinecap="round" />
      <line x1="278" y1="88" x2="338" y2="70" stroke="#251C2D" strokeWidth="4" strokeLinecap="round" />
      <line x1="286" y1="136" x2="342" y2="136" stroke="#251C2D" strokeWidth="4" strokeLinecap="round" />

      {/* Lightning bolts */}
      <polygon
        points="68,42 94,42 80,68 98,68 62,108 72,78 54,78"
        fill="#FFD35A"
        stroke="#251C2D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon
        points="284,36 306,36 294,58 310,58 278,94 286,68 270,68"
        fill="#F47735"
        stroke="#251C2D"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Comic coder mascot */}
      <path
        d="M92 268 C92 198 268 198 268 268 Z"
        fill="#B79AE8"
        stroke="#251C2D"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="160" y="180" width="40" height="32" rx="14" fill="#FFD35A" stroke="#251C2D" strokeWidth="5" />
      {/* Head */}
      <circle cx="180" cy="138" r="52" fill="#FFF1D6" stroke="#251C2D" strokeWidth="5" />
      {/* Hair */}
      <path
        d="M128 134 C132 76 228 76 232 134 C214 106 146 106 128 134 Z"
        fill="#251C2D"
      />
      {/* Expressive comic visor/glasses */}
      <rect x="140" y="124" width="36" height="22" rx="6" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" />
      <rect x="184" y="124" width="36" height="22" rx="6" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" />
      <line x1="176" y1="134" x2="184" y2="134" stroke="#251C2D" strokeWidth="4.5" />
      <path d="M164 162 Q180 176 196 162" stroke="#251C2D" strokeWidth="4.5" strokeLinecap="round" />

      {/* Headphones */}
      <path d="M124 138 C124 68 236 68 236 138" stroke="#F47735" strokeWidth="10" strokeLinecap="round" />
      <rect x="110" y="118" width="22" height="44" rx="10" fill="#F47735" stroke="#251C2D" strokeWidth="4.5" />
      <rect x="228" y="118" width="22" height="44" rx="10" fill="#F47735" stroke="#251C2D" strokeWidth="4.5" />

      {/* Laptop */}
      <polygon
        points="102,272 258,272 242,208 118,208"
        fill="#251C2D"
        stroke="#251C2D"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <polygon points="168,242 180,228 192,242 180,256" fill="#F47735" />
      <rect x="52" y="272" width="256" height="16" rx="8" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" />
    </svg>
  )
}

export function MilestoneIllustration({
  type,
}: {
  type: 'rocket' | 'stamp' | 'envelope' | 'flag'
}) {
  if (type === 'rocket') {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none">
        <path d="M60 12 C78 32 82 62 74 84 L46 84 C38 62 42 32 60 12 Z" fill="#FFF1D6" stroke="#251C2D" strokeWidth="4.5" />
        <path d="M46 66 L26 84 L44 84 Z" fill="#F47735" stroke="#251C2D" strokeWidth="4" strokeLinejoin="round" />
        <path d="M74 66 L94 84 L76 84 Z" fill="#F47735" stroke="#251C2D" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="60" cy="48" r="10" fill="#B79AE8" stroke="#251C2D" strokeWidth="4" />
        <polygon points="50,86 70,86 60,112" fill="#F47735" stroke="#251C2D" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    )
  }

  if (type === 'stamp') {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none">
        <rect x="20" y="76" width="80" height="18" rx="4" fill="#FFF1D6" stroke="#251C2D" strokeWidth="4.5" />
        <path d="M48 76 L52 44 L68 44 L72 76 Z" fill="#B79AE8" stroke="#251C2D" strokeWidth="4.5" />
        <circle cx="60" cy="30" r="16" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" />
        <line x1="22" y1="102" x2="98" y2="102" stroke="#251C2D" strokeWidth="5" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'envelope') {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none">
        <rect x="16" y="38" width="88" height="58" rx="6" fill="#FFF1D6" stroke="#251C2D" strokeWidth="4.5" />
        <polygon points="16,38 60,14 104,38" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" strokeLinejoin="round" />
        <polyline points="16,38 60,70 104,38" stroke="#251C2D" strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx="60" cy="68" r="10" fill="#F47735" stroke="#251C2D" strokeWidth="4" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none">
      <line x1="30" y1="18" x2="30" y2="106" stroke="#251C2D" strokeWidth="6" strokeLinecap="round" />
      <rect x="34" y="22" width="66" height="44" fill="#F47735" stroke="#251C2D" strokeWidth="4.5" />
      <rect x="34" y="22" width="22" height="22" fill="#251C2D" />
      <rect x="78" y="22" width="22" height="22" fill="#251C2D" />
      <rect x="56" y="44" width="22" height="22" fill="#251C2D" />
    </svg>
  )
}

export function TrophyIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-36 w-36 sm:h-44 sm:w-44" fill="none">
      <path d="M46 42 H134 V72 C134 102 114 118 90 118 C66 118 46 102 46 72 Z" fill="#FFD35A" stroke="#251C2D" strokeWidth="5.5" />
      <path d="M46 52 H24 C24 80 34 90 48 90" stroke="#251C2D" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M134 52 H156 C156 80 146 90 132 90" stroke="#251C2D" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="80" y="118" width="20" height="24" fill="#F47735" stroke="#251C2D" strokeWidth="5" />
      <rect x="54" y="142" width="72" height="20" rx="5" fill="#B79AE8" stroke="#251C2D" strokeWidth="5" />
      <polygon points="90,56 96,72 112,72 99,81 104,96 90,87 76,96 81,81 68,72 84,72" fill="#FFF1D6" stroke="#251C2D" strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  )
}

export function CategoryIllustration({ id }: { id: string }) {
  switch (id) {
    case 'healthcare':
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <rect x="12" y="16" width="56" height="48" rx="10" fill="#FFF1D6" stroke="#251C2D" strokeWidth="4" />
          <path d="M35 28 H45 V36 H53 V46 H45 V54 H35 V46 H27 V36 H35 Z" fill="#F47735" stroke="#251C2D" strokeWidth="3" />
        </svg>
      )
    case 'sustainability':
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <path d="M18 58 C18 28 44 16 64 16 C64 38 50 62 18 58 Z" fill="#FFD35A" stroke="#251C2D" strokeWidth="4" />
          <path d="M16 62 L46 32" stroke="#251C2D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    case 'fintech':
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <circle cx="40" cy="40" r="26" fill="#B79AE8" stroke="#251C2D" strokeWidth="4" />
          <text x="40" y="50" textAnchor="middle" fill="#251C2D" fontSize="28" fontWeight="900">
            ₹
          </text>
        </svg>
      )
    case 'industrial':
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <circle cx="40" cy="40" r="18" fill="#F47735" stroke="#251C2D" strokeWidth="4" />
          <circle cx="40" cy="40" r="7" fill="#FFF1D6" stroke="#251C2D" strokeWidth="3.5" />
          <rect x="36" y="12" width="8" height="10" fill="#251C2D" />
          <rect x="36" y="58" width="8" height="10" fill="#251C2D" />
          <rect x="12" y="36" width="10" height="8" fill="#251C2D" />
          <rect x="58" y="36" width="10" height="8" fill="#251C2D" />
        </svg>
      )
    case 'agritech':
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <path d="M40 62 V28" stroke="#251C2D" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 40 C22 40 16 26 20 18 C32 18 40 28 40 40 Z" fill="#FFD35A" stroke="#251C2D" strokeWidth="4" />
          <path d="M40 34 C58 34 64 20 60 12 C48 12 40 22 40 34 Z" fill="#F47735" stroke="#251C2D" strokeWidth="4" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
          <polygon points="40,10 49,30 70,32 54,46 58,68 40,56 22,68 26,46 10,32 31,30" fill="#B79AE8" stroke="#251C2D" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      )
  }
}

export function MegaphoneIllustration() {
  return (
    <svg viewBox="0 0 180 150" className="h-32 w-40" fill="none">
      <polygon points="36,56 126,22 126,108 36,78" fill="#F47735" stroke="#251C2D" strokeWidth="5" strokeLinejoin="round" />
      <rect x="20" y="54" width="22" height="26" rx="4" fill="#B79AE8" stroke="#251C2D" strokeWidth="4.5" />
      <path d="M48 80 L58 118 L40 122 L32 82" fill="#FFD35A" stroke="#251C2D" strokeWidth="4.5" strokeLinejoin="round" />
      <line x1="142" y1="42" x2="164" y2="30" stroke="#251C2D" strokeWidth="5" strokeLinecap="round" />
      <line x1="146" y1="66" x2="170" y2="66" stroke="#251C2D" strokeWidth="5" strokeLinecap="round" />
      <line x1="142" y1="90" x2="164" y2="102" stroke="#251C2D" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

interface SpriteTileProps {
  col: number
  row: number
  size?: number
  className?: string
  alt?: string
}

// Renders an exact 18x18 tile from Kenney's CC0 tilemap_packed.png (20 cols x 9 rows)
export function SpriteTile({ col, row, size = 54, className = '', alt }: SpriteTileProps) {
  const xPct = (col / 19) * 100
  const yPct = (row / 8) * 100

  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      className={`platformer-pixel shrink-0 select-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundImage: "url('/assets/platformer/tilemap_packed.png')",
        backgroundSize: '2000% 900%',
        backgroundPosition: `${xPct}% ${yPct}%`,
        backgroundRepeat: 'no-repeat',
      }}
    />
  )
}

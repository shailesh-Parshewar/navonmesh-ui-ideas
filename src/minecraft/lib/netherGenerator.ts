export interface NetherLandmarkLayout {
  arrivalPos: [number, number, number]
  fortressPos: [number, number, number]
  bastionPos: [number, number, number]
  lavaFallPos: [number, number, number]
}

// Wide subterranean Nether layout (hundreds of blocks between landmarks)
export function getProceduralNetherLayout(seed = 2027): NetherLandmarkLayout {
  const s1 = Math.sin(seed * 1.37)
  const s2 = Math.cos(seed * 2.91)
  return {
    arrivalPos: [0, 0, 145],
    fortressPos: [Math.round(-78 + s1 * 14), 0, Math.round(10 + s2 * 12)],
    bastionPos: [Math.round(112 + s2 * 16), 0, Math.round(-115 + s1 * 14)],
    lavaFallPos: [Math.round(-110 + s1 * 12), 0, Math.round(-185 + s2 * 12)],
  }
}

function hash2d(x: number, z: number, seed: number): number {
  const n = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453123
  return n - Math.floor(n)
}

function valueNoise(x: number, z: number, seed: number): number {
  const xi = Math.floor(x)
  const zi = Math.floor(z)
  const xf = x - xi
  const zf = z - zi
  const u = xf * xf * (3 - 2 * xf)
  const v = zf * zf * (3 - 2 * zf)
  const a = hash2d(xi, zi, seed)
  const b = hash2d(xi + 1, zi, seed)
  const c = hash2d(xi, zi + 1, seed)
  const d = hash2d(xi + 1, zi + 1, seed)
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v
}

export type BlockKind =
  | 'netherrack'
  | 'basalt'
  | 'blackstone'
  | 'soul_sand'
  | 'nether_bricks'
  | 'glowstone'
  | 'crimson'
  | 'warped'
  | 'lava_falls'

export type VoxelBuckets = Record<
  BlockKind,
  { x: number; y: number; z: number; sx: number; sy: number; sz: number }[]
>

function distToSegment2D(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): number {
  const vx = bx - ax
  const vz = bz - az
  const wx = px - ax
  const wz = pz - az
  const lenSq = vx * vx + vz * vz
  const t = lenSq > 0 ? Math.max(0, Math.min(1, (wx * vx + wz * vz) / lenSq)) : 0
  return Math.hypot(px - (ax + t * vx), pz - (az + t * vz))
}

export function generateProceduralNetherBlocks(
  layout: NetherLandmarkLayout,
  seed = 2027
): VoxelBuckets {
  const buckets: VoxelBuckets = {
    netherrack: [],
    basalt: [],
    blackstone: [],
    soul_sand: [],
    nether_bricks: [],
    glowstone: [],
    crimson: [],
    warped: [],
    lava_falls: [],
  }

  const [ax, , az] = layout.arrivalPos
  const [fx, , fz] = layout.fortressPos
  const [bx, , bz] = layout.bastionPos
  const [lx, , lz] = layout.lavaFallPos

  // Exact 2D camera flight segments so no terrain, stalactite, or lava fall ever intersects the camera
  const flightSegments: [number, number, number, number][] = [
    [ax, az, ax, az - 40],
    [ax, az, fx + 32, fz + 46],
    [fx + 32, fz + 46, bx, bz + 62],
    [bx, bz + 62, lx, lz + 44],
    [lx, lz + 44, lx, lz + 16],
  ]

  // 1. Massive Cavern Floor, Cliffs, Overhangs & Nether Roof (600x600 span)
  const step = 10
  for (let gx = -280; gx <= 280; gx += step) {
    for (let gz = -300; gz <= 220; gz += step) {
      const dArrival = Math.hypot(gx - ax, gz - az)
      const dFort = Math.hypot(gx - fx, gz - fz)
      const dBastion = Math.hypot(gx - bx, gz - bz)
      const dLava = Math.hypot(gx - lx, gz - lz)

      let minFlightDist = Infinity
      for (const [s0x, s0z, s1x, s1z] of flightSegments) {
        const d = distToSegment2D(gx, gz, s0x, s0z, s1x, s1z)
        if (d < minFlightDist) minFlightDist = d
      }
      const inFlightCorridor = minFlightDist < 28

      // Nether Roof Ceiling (y = 66..78) with hanging stalactites & glowstone veins
      const ceilN = valueNoise(gx * 0.018, gz * 0.018, seed + 303)
      const ceilThick = 10 + Math.round(ceilN * 14)
      buckets.netherrack.push({
        x: gx,
        y: 72 - ceilThick * 0.3,
        z: gz,
        sx: step,
        sy: ceilThick,
        sz: step,
      })

      // Hanging stalactites & ceiling glowstone clusters (never in flight corridor)
      const rCeil = hash2d(gx, gz, seed + 77)
      if (!inFlightCorridor && rCeil > 0.90) {
        buckets.netherrack.push({ x: gx, y: 54, z: gz, sx: 6, sy: 14, sz: 6 })
      } else if (rCeil < 0.05) {
        buckets.glowstone.push({ x: gx, y: 58, z: gz, sx: 5, sy: 5, sz: 5 })
      } else if (
        !inFlightCorridor &&
        rCeil > 0.87 &&
        rCeil <= 0.90 &&
        dArrival > 50 &&
        dFort > 55 &&
        dBastion > 55
      ) {
        buckets.lava_falls.push({ x: gx, y: 28, z: gz, sx: 4.5, sy: 68, sz: 4.5 })
      }

      // Arrival Cliff Shelf (behind/below arrival camera at y=2..9, camera starts at y=22)
      if (dArrival < 24) {
        buckets.blackstone.push({ x: gx, y: 2, z: gz, sx: step, sy: 14, sz: step })
        continue
      }

      // Carve wide open lava seas around landmarks & entire flight corridor
      if (inFlightCorridor || dFort < 58 || dBastion < 56 || dLava < 44) {
        continue
      }

      const n = valueNoise(gx * 0.016, gz * 0.016, seed)
      const n2 = valueNoise(gx * 0.045, gz * 0.045, seed + 17)
      const edgeDist = Math.hypot(gx, gz)

      if (edgeDist > 215 || n > 0.58) {
        const h = Math.round(10 + n * 28 + n2 * 18 + (edgeDist > 225 ? 24 : 0))
        const biome = valueNoise(gx * 0.012, gz * 0.012, seed + 99)
        if (biome > 0.65) {
          buckets.basalt.push({ x: gx, y: h * 0.5 - 4, z: gz, sx: step, sy: h, sz: step })
        } else if (biome < 0.28) {
          buckets.soul_sand.push({ x: gx, y: h * 0.35 - 4, z: gz, sx: step, sy: h * 0.7, sz: step })
        } else {
          buckets.netherrack.push({ x: gx, y: h * 0.5 - 4, z: gz, sx: step, sy: h, sz: step })
        }

        const r = hash2d(gx, gz, seed + 5)
        if (edgeDist < 215 && r > 0.86) {
          const kind = biome > 0.5 ? 'warped' : 'crimson'
          buckets[kind].push({ x: gx, y: h - 1, z: gz, sx: 2.5, sy: 6, sz: 2.5 })
          buckets[kind].push({ x: gx, y: h + 3, z: gz, sx: 8, sy: 3, sz: 8 })
        }
      }
    }
  }

  // 2. Massive Nether Fortress spanning the lava sea at layout.fortressPos
  buckets.nether_bricks.push({ x: fx, y: 14, z: fz, sx: 96, sy: 3, sz: 7 })
  buckets.nether_bricks.push({ x: fx, y: 14, z: fz, sx: 7, sy: 3, sz: 84 })
  for (let off = -40; off <= 40; off += 20) {
    buckets.nether_bricks.push({ x: fx + off, y: 3, z: fz, sx: 4, sy: 24, sz: 6 })
    buckets.nether_bricks.push({ x: fx + off, y: 16.5, z: fz - 3, sx: 1.6, sy: 2.5, sz: 1.2 })
    buckets.nether_bricks.push({ x: fx + off, y: 16.5, z: fz + 3, sx: 1.6, sy: 2.5, sz: 1.2 })
  }
  for (const [tx, tz, th] of [
    [fx, fz, 28],
    [fx - 36, fz, 26],
    [fx, fz - 34, 30],
  ]) {
    buckets.nether_bricks.push({ x: tx, y: th * 0.5, z: tz, sx: 12, sy: th, sz: 12 })
    buckets.nether_bricks.push({ x: tx, y: th + 1.8, z: tz, sx: 14, sy: 2.4, sz: 14 })
    buckets.glowstone.push({ x: tx, y: th + 3.8, z: tz, sx: 2.8, sy: 2.8, sz: 2.8 })
  }

  // 3. Towering Basalt Delta Pillars around final Lava-Fall Plunge
  for (const [dx, dz, h] of [
    [lx - 24, lz - 18, 42],
    [lx + 24, lz - 20, 46],
    [lx, lz - 30, 52],
  ]) {
    buckets.basalt.push({ x: dx, y: h * 0.5 - 4, z: dz, sx: 8, sy: h, sz: 8 })
  }
  buckets.lava_falls.push({ x: lx, y: 26, z: lz - 22, sx: 6, sy: 62, sz: 4 })

  return buckets
}

import { useEffect, useRef } from 'react'
import { PLATFORMER_DATA } from '../data/platformerData'

interface MarioGameCanvasProps {
  progressRef: React.MutableRefObject<number>
}

const TILE = 34
const GROUND_Y = 12
const LOGICAL_H = 468
const WORLD_W_TILES = 135
const FLAG_X = 116 * TILE

function createTransparentTileset(img: HTMLImageElement): HTMLCanvasElement {
  const off = document.createElement('canvas')
  off.width = img.naturalWidth
  off.height = img.naturalHeight
  const octx = off.getContext('2d')!
  octx.drawImage(img, 0, 0)
  const imgData = octx.getImageData(0, 0, off.width, off.height)
  const d = imgData.data

  // Flood-fill pure white (r,g,b >= 248) from the outer border of each 16x16 tile so
  // coins, clouds, pipes, and castle sprites have transparent backgrounds while keeping interior whites.
  const cols = Math.floor(off.width / 16)
  const rows = Math.floor(off.height / 16)
  const isWhite = (idx: number) => d[idx] >= 248 && d[idx + 1] >= 248 && d[idx + 2] >= 248

  for (let tr = 0; tr < rows; tr++) {
    for (let tc = 0; tc < cols; tc++) {
      const x0 = tc * 16
      const y0 = tr * 16
      const visited = new Uint8Array(256)
      const queue: number[] = []

      for (let i = 0; i < 16; i++) {
        for (const [lx, ly] of [
          [i, 0],
          [i, 15],
          [0, i],
          [15, i],
        ]) {
          const p = ly * 16 + lx
          if (!visited[p]) {
            const idx = ((y0 + ly) * off.width + (x0 + lx)) * 4
            if (isWhite(idx)) {
              visited[p] = 1
              queue.push(p)
            }
          }
        }
      }

      while (queue.length > 0) {
        const p = queue.pop()!
        const lx = p % 16
        const ly = (p / 16) | 0
        const idx = ((y0 + ly) * off.width + (x0 + lx)) * 4
        d[idx + 3] = 0

        for (const [nx, ny] of [
          [lx - 1, ly],
          [lx + 1, ly],
          [lx, ly - 1],
          [lx, ly + 1],
        ]) {
          if (nx < 0 || nx >= 16 || ny < 0 || ny >= 16) continue
          const np = ny * 16 + nx
          if (!visited[np]) {
            const nIdx = ((y0 + ny) * off.width + (x0 + nx)) * 4
            if (isWhite(nIdx)) {
              visited[np] = 1
              queue.push(np)
            }
          }
        }
      }
    }
  }

  octx.putImageData(imgData, 0, 0)
  return off
}

export function MarioGameCanvas({ progressRef }: MarioGameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const charImg = new Image()
    charImg.src = '/assets/mario/characters.gif'
    const tilesImg = new Image()
    let cleanTiles: HTMLCanvasElement | null = null
    tilesImg.onload = () => {
      cleanTiles = createTransparentTileset(tilesImg)
    }
    tilesImg.src = '/assets/mario/tiles.png'

    let rafId = 0
    let smoothP = 0
    let tick = 0

    const resize = () => {
      const parent = canvas.parentElement
      const w = parent ? parent.clientWidth : window.innerWidth
      canvas.width = Math.max(320, Math.min(1160, w))
      canvas.height = LOGICAL_H
    }
    resize()
    window.addEventListener('resize', resize)

    const drawTile = (tx: number, ty: number, dx: number, dy: number, dw = TILE, dh = TILE) => {
      const src = cleanTiles ?? tilesImg
      if (!tilesImg.complete || tilesImg.naturalWidth === 0) return
      ctx.drawImage(src, tx * 16, ty * 16, 16, 16, Math.round(dx), Math.round(dy), dw, dh)
    }

    const pipeTiles = [22, 42, 62, 92]
    const brickPlatforms = [
      { x: 16, len: 3 },
      { x: 35, len: 4 },
      { x: 54, len: 3 },
      { x: 76, len: 2 },
      { x: 79, len: 2 },
    ]
    // Brick platforms Mario hops onto to collect coins (excluding the ? block cluster at 76..81 where he bonks from below)
    const coinPlatforms = [
      { x: 16, len: 3 },
      { x: 35, len: 4 },
      { x: 54, len: 3 },
    ]

    const loop = () => {
      tick++
      const targetP = progressRef.current
      const delta = Math.abs(targetP - smoothP)
      smoothP += (targetP - smoothP) * 0.14

      // World X of Mario scripted deterministically from scroll progress (4 -> 120 tiles)
      const marioTileX = 4 + smoothP * 116
      const marioX = marioTileX * TILE

      // Scripted jump arcs over pipes, onto coin brick platforms, at Mystery ? Block (78), and Flagpole (116)
      let jumpOffset = 0
      let isJumping = false

      for (const bp of coinPlatforms) {
        const upStart = bp.x - 2.2
        const onStart = bp.x - 0.3
        const onEnd = bp.x + bp.len - 0.6
        const downEnd = bp.x + bp.len + 1.4
        const platHeight = 4 * TILE // brick top is at y=8*TILE, ground is y=12*TILE -> 4*TILE = 136px
        if (marioTileX >= upStart && marioTileX < onStart) {
          const t = (marioTileX - upStart) / (onStart - upStart)
          jumpOffset = Math.max(jumpOffset, Math.sin(t * Math.PI * 0.5) * platHeight)
          isJumping = true
        } else if (marioTileX >= onStart && marioTileX <= onEnd) {
          jumpOffset = Math.max(jumpOffset, platHeight)
          // Running cleanly on top of the brick platform!
        } else if (marioTileX > onEnd && marioTileX <= downEnd) {
          const t = (marioTileX - onEnd) / (downEnd - onEnd)
          jumpOffset = Math.max(jumpOffset, Math.cos(t * Math.PI * 0.5) * platHeight)
          isJumping = true
        }
      }

      for (const px of pipeTiles) {
        if (marioTileX >= px - 2.2 && marioTileX <= px + 3.2) {
          const t = (marioTileX - (px - 2.2)) / 5.4
          jumpOffset = Math.max(jumpOffset, Math.sin(t * Math.PI) * 115)
          isJumping = true
        }
      }

      // Mystery ? block bonk at tile 76..80
      const mysteryHit = marioTileX >= 78
      let mysteryBumpY = 0
      if (marioTileX >= 76 && marioTileX <= 80) {
        const t = (marioTileX - 76) / 4
        jumpOffset = Math.max(jumpOffset, Math.sin(t * Math.PI) * 112)
        isJumping = true
        if (t > 0.38 && t < 0.72) {
          mysteryBumpY = -Math.sin(((t - 0.38) / 0.34) * Math.PI) * 12
        }
      }

      // World 1-1 ascending staircase before Flagpole (tiles 105..110, steps 1..6 high)
      if (marioTileX >= 104.5 && marioTileX < 110.8) {
        const stepIdx = Math.min(6, Math.max(1, Math.floor(marioTileX - 104.5) + 1))
        const stairH = stepIdx * TILE
        jumpOffset = Math.max(jumpOffset, stairH)
      }

      // Leap off top of staircase (110.8..115.5) onto high Flagpole, then slide down (115.5..118.5)
      let flagDrop = 0
      const slidingFlag = marioTileX >= 115.5 && marioTileX <= 118.5
      if (marioTileX >= 110.8 && marioTileX < 115.5) {
        const t = (marioTileX - 110.8) / 4.7
        const startH = 6 * TILE
        const poleGrabH = 5.5 * TILE
        jumpOffset = startH * (1 - t) + poleGrabH * t + Math.sin(t * Math.PI) * 34
        isJumping = true
      } else if (slidingFlag) {
        const t = (marioTileX - 115.5) / 3.0
        const poleGrabH = 5.5 * TILE
        const baseH = 1 * TILE // Flagpole base block is 1 tile high
        jumpOffset = poleGrabH * (1 - t) + baseH * t
        flagDrop = t * 165
        isJumping = true
      } else if (marioTileX >= 118.5) {
        flagDrop = 165
      }

      const marioY = (GROUND_Y - 2) * TILE - jumpOffset // Super Mario is 2 tiles tall (32x64)
      const camX = Math.max(0, Math.min(WORLD_W_TILES * TILE - canvas.width, marioX - canvas.width * 0.32))

      // RENDER — New Super Mario Bros. vibrant daytime palette
      ctx.imageSmoothingEnabled = false
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height)
      skyGrad.addColorStop(0, '#0284C7')
      skyGrad.addColorStop(0.55, '#38BDF8')
      skyGrad.addColorStop(1, '#BAE6FD')
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Distant NSMB layered rolling hills (slow parallax 0.35x)
      for (let hx = -100; hx < WORLD_W_TILES * TILE; hx += 340) {
        const sx = hx - camX * 0.35
        if (sx < -400 || sx > canvas.width + 400) continue
        ctx.fillStyle = '#4ADE80'
        ctx.beginPath()
        ctx.arc(sx + 160, GROUND_Y * TILE + 20, 145, Math.PI, 0)
        ctx.fill()
        ctx.fillStyle = '#22C55E'
        ctx.beginPath()
        ctx.arc(sx + 320, GROUND_Y * TILE + 20, 110, Math.PI, 0)
        ctx.fill()
      }

      // Clouds (0.45x parallax)
      for (let cx = 0; cx < WORLD_W_TILES; cx += 16) {
        const sx = cx * TILE - camX * 0.45
        if (sx < -160 || sx > canvas.width + 160) continue
        drawTile(0, 20, sx, 56)
        drawTile(1, 20, sx + TILE, 56)
        drawTile(2, 20, sx + 2 * TILE, 56)
        drawTile(0, 21, sx, 56 + TILE)
        drawTile(1, 21, sx + TILE, 56 + TILE)
        drawTile(2, 21, sx + 2 * TILE, 56 + TILE)
      }

      // Milestone Signboards in World Space
      const milestoneCoords = [
        { tx: 17, m: PLATFORMER_DATA.milestones[0] },
        { tx: 36, m: PLATFORMER_DATA.milestones[1] },
        { tx: 55, m: PLATFORMER_DATA.milestones[2] },
      ]
      for (const item of milestoneCoords) {
        const sx = item.tx * TILE - camX
        if (sx < -280 || sx > canvas.width + 280) continue
        ctx.fillStyle = '#0F172A'
        ctx.fillRect(sx - 92, 62, 224, 90)
        ctx.fillStyle = '#FFFDF5'
        ctx.fillRect(sx - 96, 58, 224, 90)
        ctx.strokeStyle = '#0F172A'
        ctx.lineWidth = 3
        ctx.strokeRect(sx - 96, 58, 224, 90)

        ctx.fillStyle = '#D97706'
        ctx.font = 'bold 10px "Press Start 2P", monospace'
        ctx.fillText(item.m.date, sx - 82, 82)
        ctx.fillStyle = '#0F172A'
        ctx.font = 'bold 11px "Press Start 2P", monospace'
        ctx.fillText(item.m.title, sx - 82, 108)
        ctx.fillStyle = '#475569'
        ctx.font = '11px Inter, sans-serif'
        ctx.fillText((item.m.description ?? '').slice(0, 32), sx - 82, 132)
      }

      // Lush NSMB Grass-Capped Ground
      const startC = Math.max(0, Math.floor(camX / TILE))
      const endC = Math.min(WORLD_W_TILES, Math.ceil((camX + canvas.width) / TILE))
      for (let c = startC; c < endC; c++) {
        const gx = c * TILE - camX
        drawTile(0, 0, gx, GROUND_Y * TILE)
        drawTile(0, 0, gx, (GROUND_Y + 1) * TILE)
        // Vibrant grass cap strip
        ctx.fillStyle = '#22C55E'
        ctx.fillRect(Math.round(gx), GROUND_Y * TILE, TILE + 1, 7)
      }

      // Green Warp Pipes
      for (const px of pipeTiles) {
        const sx = px * TILE - camX
        if (sx < -80 || sx > canvas.width + 80) continue
        drawTile(0, 8, sx, (GROUND_Y - 2) * TILE)
        drawTile(1, 8, sx + TILE, (GROUND_Y - 2) * TILE)
        drawTile(0, 9, sx, (GROUND_Y - 1) * TILE)
        drawTile(1, 9, sx + TILE, (GROUND_Y - 1) * TILE)
      }

      // Brick Platforms & Mystery ? Block at tile 78
      for (const bg of brickPlatforms) {
        for (let i = 0; i < bg.len; i++) {
          drawTile(1, 0, (bg.x + i) * TILE - camX, 8 * TILE)
        }
      }
      const mbX = 78 * TILE - camX
      const mbFrame = Math.floor(tick / 12) % 3
      drawTile(mysteryHit ? 27 : 24 + mbFrame, 0, mbX, 8 * TILE + mysteryBumpY)

      // Popping coin + Prize Pool Reveal when Mario hits ? Block
      if (mysteryHit) {
        if (marioTileX < 84) {
          const coinLift = Math.min(40, (marioTileX - 78) * 14)
          drawTile(24, 1, mbX, 7 * TILE - coinLift)
        }
        const bx = mbX - 110
        if (bx > -280 && bx < canvas.width + 280) {
          ctx.fillStyle = '#0F172A'
          ctx.fillRect(bx + 4, 48, 266, 102)
          ctx.fillStyle = '#FEF3C7'
          ctx.fillRect(bx, 44, 266, 102)
          ctx.strokeStyle = '#0F172A'
          ctx.lineWidth = 3
          ctx.strokeRect(bx, 44, 266, 102)
          ctx.fillStyle = '#E11D48'
          ctx.font = 'bold 16px "Press Start 2P", monospace'
          ctx.fillText(PLATFORMER_DATA.prizePool.total, bx + 16, 82)
          ctx.fillStyle = '#0F172A'
          ctx.font = 'bold 10px "Press Start 2P", monospace'
          ctx.fillText('PRIZE POOL UNLOCKED!', bx + 16, 108)
          ctx.font = '11px Inter, sans-serif'
          ctx.fillText('1st Prize: ₹85,000 + Tracks', bx + 16, 130)
        }
      }

      // Coins along platforms & pipes (only collected once Mario actually reaches that height)
      const coinFrame = Math.floor(tick / 10) % 3
      for (const cx of [17, 22.5, 36, 37, 55, 62.5, 92.5]) {
        const passed = marioTileX > cx + 0.6
        const touchingNow = Math.abs(marioTileX - cx) <= 0.6 && marioY <= 7.2 * TILE
        if (passed || touchingNow) continue
        drawTile(24 + coinFrame, 1, cx * TILE - camX, 6.2 * TILE)
      }

      // World 1-1 Ascending Stone Staircase before Flagpole (tiles 105..110)
      for (let step = 0; step < 6; step++) {
        const sx = (105 + step) * TILE - camX
        if (sx < -TILE || sx > canvas.width + TILE) continue
        for (let h = 1; h <= step + 1; h++) {
          drawTile(0, 1, sx, (GROUND_Y - h) * TILE)
        }
      }

      // Flagpole (with base stone block) + Castle at end
      const fx = FLAG_X - camX
      if (fx > -200 && fx < canvas.width + 320) {
        // Base block under flagpole
        drawTile(0, 1, fx, (GROUND_Y - 1) * TILE)
        // Classic Mario green pole + gold/green finial ball
        ctx.fillStyle = '#15803D'
        ctx.fillRect(fx + 14, (GROUND_Y - 8) * TILE, 6, 7 * TILE)
        ctx.fillStyle = '#4ADE80'
        ctx.fillRect(fx + 15, (GROUND_Y - 8) * TILE, 2, 7 * TILE)
        ctx.fillStyle = '#22C55E'
        ctx.beginPath()
        ctx.arc(fx + 17, (GROUND_Y - 8) * TILE, 8, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = '#0F172A'
        ctx.lineWidth = 2
        ctx.stroke()

        // Classic Super Mario Bros. triangular pixel Flagpole pennant (green/white emblem)
        const fTop = (GROUND_Y - 8) * TILE + flagDrop + 4
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.moveTo(fx + 14, fTop)
        ctx.lineTo(fx - 22, fTop + 12)
        ctx.lineTo(fx + 14, fTop + 24)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = '#0F172A'
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = '#16A34A'
        ctx.fillRect(fx - 6, fTop + 7, 10, 10)

        // Authentic 2-tier Super Mario Bros. Fortress (5-wide lower keep + 3-wide upper tower + battlements + windows + arch door)
        const cx = fx + 88
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 5; c++) {
            drawTile(13, 0, cx + c * TILE, (GROUND_Y - 2 + r) * TILE)
          }
        }
        drawTile(11, 0, cx, (GROUND_Y - 3) * TILE)
        drawTile(11, 0, cx + 4 * TILE, (GROUND_Y - 3) * TILE)

        for (let r = 0; r < 2; r++) {
          for (let c = 1; c <= 3; c++) {
            drawTile(13, 0, cx + c * TILE, (GROUND_Y - 4 + r) * TILE)
          }
        }
        for (let c = 1; c <= 3; c++) {
          drawTile(11, 0, cx + c * TILE, (GROUND_Y - 5) * TILE)
        }

        // Slit windows on upper tower
        ctx.fillStyle = '#0F172A'
        ctx.fillRect(cx + 1 * TILE + 11, (GROUND_Y - 4) * TILE + 8, 12, 20)
        ctx.fillRect(cx + 3 * TILE + 11, (GROUND_Y - 4) * TILE + 8, 12, 20)

        // Arched Fortress Doorway
        ctx.fillRect(cx + 2 * TILE + 2, (GROUND_Y - 2) * TILE + 8, TILE - 4, 2 * TILE - 8)
        ctx.beginPath()
        ctx.arc(cx + 2.5 * TILE, (GROUND_Y - 2) * TILE + 10, (TILE - 4) / 2, Math.PI, 0)
        ctx.fill()

        // Classic Super Mario Bros. Star Victory Pennant pops up from the Fortress roof
        if (marioTileX >= 118.5) {
          const pop = Math.min(1, (marioTileX - 118.5) / 1.5)
          const pY = (GROUND_Y - 5) * TILE - pop * 34
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(cx + 2.5 * TILE - 2, pY, 4, 34)
          // Red pennant with gold star emblem
          ctx.fillStyle = '#E11D48'
          ctx.fillRect(cx + 2.5 * TILE + 2, pY, 28, 22)
          ctx.strokeStyle = '#0F172A'
          ctx.lineWidth = 2
          ctx.strokeRect(cx + 2.5 * TILE + 2, pY, 28, 22)
          ctx.fillStyle = '#FACC15'
          ctx.fillRect(cx + 2.5 * TILE + 12, pY + 5, 8, 12)
          ctx.fillRect(cx + 2.5 * TILE + 9, pY + 8, 14, 6)
        }
      }

      // Draw Super Mario (walks into the Fortress door at the end!)
      if (charImg.complete && charImg.naturalWidth > 0 && marioTileX < 120.8) {
        let mx = 259 // mario_big_idle
        if (isJumping) {
          mx = 369 // mario_big_jump
        } else if (delta > 0.0005) {
          const runFrames = [296, 315, 332]
          mx = runFrames[Math.floor(marioTileX * 1.15) % 3]
        }
        ctx.drawImage(charImg, mx, 1, 16, 32, Math.round(marioX - camX), Math.round(marioY), 32, 64)
      }

      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [progressRef])

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-4 border-b-0 border-[#0F172A] bg-[#0F172A] px-4 py-2 text-white">
        <span className="platformer-display text-xs text-white">
          NEW SUPER MARIO <span className="text-[#FACC15]">// {PLATFORMER_DATA.brand}</span>
        </span>
        <span className="platformer-display text-xs text-[#38BDF8]">WORLD 1-1</span>
      </div>
      <div className="relative overflow-hidden border-4 border-[#0F172A] bg-[#38BDF8] shadow-[8px_8px_0_#0F172A]">
        <canvas ref={canvasRef} className="platformer-pixel block w-full" />
      </div>
    </div>
  )
}

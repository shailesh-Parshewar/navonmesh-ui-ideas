import * as THREE from 'three'
import { EVENT_DATA } from '../../data/event'
import { TRACKS_DATA, type TrackCategory } from '../../data/tracks'
import { TIMELINE_DATA } from '../../data/timeline'
import { PRIZES_DATA } from '../../data/prizes'
import { SPONSORS_DATA } from '../../data/sponsors'
import { FAQ_DATA } from '../../data/faq'

const W = 768
const H = 1024

function makeCanvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')!
  return [c, ctx]
}

function drawPaperBase(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#F4EFE6'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(17, 17, 17, 0.065)'
  for (let y = 12; y < H; y += 22) {
    for (let x = 12; x < W; x += 22) {
      ctx.beginPath()
      ctx.arc(x + ((y / 22) % 2 ? 11 : 0), y, 1.8, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.strokeStyle = '#111111'
  ctx.lineWidth = 10
  ctx.strokeRect(14, 14, W - 28, H - 28)
}

function drawInkBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  shadow = 7
) {
  ctx.fillStyle = '#111111'
  ctx.fillRect(x + shadow, y + shadow, w, h)
  ctx.fillStyle = fill
  ctx.fillRect(x, y, w, h)
  ctx.strokeStyle = '#111111'
  ctx.lineWidth = 5
  ctx.strokeRect(x, y, w, h)
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ')
  let line = ''
  let cy = y
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i]
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy)
      line = words[i]
      cy += lineHeight
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, cy)
  return cy + lineHeight
}

function drawStarburst(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string,
  label: string
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = fill
  ctx.strokeStyle = '#111111'
  ctx.lineWidth = 5
  ctx.beginPath()
  const spikes = 14
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const a = (i * Math.PI) / spikes
    const px = Math.cos(a) * r
    const py = Math.sin(a) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 26px Impact, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, 0, 2)
  ctx.restore()
}

function toTex(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

export function createCoverTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  // Header strip
  ctx.fillStyle = '#F4B942'
  ctx.fillRect(36, 36, 220, 40)
  ctx.strokeStyle = '#111111'
  ctx.lineWidth = 4
  ctx.strokeRect(36, 36, 220, 40)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 22px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(EVENT_DATA.issueNumber, 52, 64)

  ctx.textAlign = 'right'
  ctx.fillText(EVENT_DATA.editionStamp, W - 40, 64)

  // Masthead banner
  drawInkBox(ctx, 38, 102, W - 76, 175, '#E63946', 9)
  ctx.fillStyle = '#F4EFE6'
  ctx.font = 'bold 18px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(EVENT_DATA.subtitle, 62, 142)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 104px Impact, sans-serif'
  ctx.fillText(EVENT_DATA.masthead, 66, 248)
  ctx.fillStyle = '#F4EFE6'
  ctx.fillText(EVENT_DATA.masthead, 60, 242)

  drawStarburst(ctx, W - 115, 115, 62, 38, '#F4B942', '36H!')

  // Central comic action panel
  drawInkBox(ctx, 38, 310, W - 76, 330, '#00A8E8', 9)
  ctx.fillStyle = '#F4EFE6'
  ctx.beginPath()
  ctx.arc(W / 2, 475, 110, 0, Math.PI * 2)
  ctx.fill()
  ctx.lineWidth = 7
  ctx.strokeStyle = '#111111'
  ctx.stroke()

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 84px Impact, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('2027', W / 2, 504)

  // Caption Box
  drawInkBox(ctx, 38, 675, W - 76, 140, '#F4B942', 7)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 24px sans-serif'
  ctx.textAlign = 'left'
  wrapText(ctx, EVENT_DATA.coverCaption, 60, 718, W - 120, 32)

  // Open Issue Button + Barcode
  drawInkBox(ctx, 38, 855, 320, 96, '#00A8E8', 7)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 42px Impact, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('OPEN ISSUE ►', 198, 918)

  drawInkBox(ctx, W - 290, 855, 252, 96, '#F4EFE6', 6)
  ctx.fillStyle = '#111111'
  for (let i = 0; i < 20; i++) {
    ctx.fillRect(W - 268 + i * 10, 872, i % 3 === 0 ? 5 : 2, 48)
  }
  ctx.font = 'bold 16px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('#2027 • ₹0 ENTRY', W - 164, 938)

  return toTex(c)
}

export function createTracksLeftTexture(activeFilter: TrackCategory): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('SPREAD 01 // ACTION PANELS', 40, 56)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 68px Impact, sans-serif'
  ctx.fillText('THE TRACKS', 40, 124)

  ctx.font = 'bold 20px monospace'
  ctx.fillText(`FILTER: ${activeFilter}  (CLICK PAGE TO CYCLE)`, 40, 160)

  const tracks = TRACKS_DATA.slice(0, 2)
  tracks.forEach((t, idx) => {
    const y = 200 + idx * 365
    drawInkBox(ctx, 40, y, W - 80, 330, '#F4EFE6', 8)
    drawInkBox(ctx, 60, y + 22, 230, 38, t.accent, 3)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 20px monospace'
    ctx.textAlign = 'left'
    ctx.fillText(`${t.code} • ${t.category}`, 74, y + 48)

    ctx.font = 'bold 46px Impact, sans-serif'
    ctx.fillText(t.title, 60, y + 115)

    ctx.font = 'bold 21px sans-serif'
    const nextY = wrapText(ctx, t.problemFocus, 60, y + 158, W - 125, 28)
    ctx.font = 'bold 17px monospace'
    ctx.fillStyle = '#E63946'
    wrapText(ctx, t.teamRules, 60, nextY + 14, W - 125, 22)
  })

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 20px monospace'
  ctx.fillText('◄ PREV PAGE', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('PG 01 / 04 • L', W - 40, H - 36)

  return toTex(c)
}

export function createTracksRightTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#00A8E8'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(EVENT_DATA.editionStamp, 40, 56)

  const tracks = TRACKS_DATA.slice(2, 4)
  tracks.forEach((t, idx) => {
    const y = 96 + idx * 410
    drawInkBox(ctx, 40, y, W - 80, 375, '#F4EFE6', 8)
    drawInkBox(ctx, 60, y + 22, 230, 38, t.accent, 3)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 20px monospace'
    ctx.textAlign = 'left'
    ctx.fillText(`${t.code} • ${t.category}`, 74, y + 48)

    ctx.font = 'bold 46px Impact, sans-serif'
    ctx.fillText(t.title, 60, y + 115)

    ctx.font = 'bold 21px sans-serif'
    const nextY = wrapText(ctx, t.problemFocus, 60, y + 158, W - 125, 28)
    ctx.font = 'bold 17px monospace'
    ctx.fillStyle = '#111111'
    wrapText(ctx, `DELIVER: ${t.deliverables.join(' • ')}`, 60, nextY + 14, W - 125, 23)
  })

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('PG 01 / 04 • R', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('NEXT PAGE ►', W - 40, H - 36)

  return toTex(c)
}

export function createTimelineLeftTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#00A8E8'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('SPREAD 02 // CHRONICLE STRIP', 40, 56)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 64px Impact, sans-serif'
  ctx.fillText('THE SAGA — PART I', 40, 124)

  TIMELINE_DATA.slice(0, 3).forEach((st, idx) => {
    const y = 160 + idx * 265
    drawInkBox(ctx, 40, y, W - 80, 235, '#F4EFE6', 7)
    drawInkBox(ctx, 58, y + 18, 420, 34, '#F4B942', 3)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 18px monospace'
    ctx.textAlign = 'left'
    ctx.fillText(st.narratorBox, 70, y + 41)

    ctx.font = 'bold 42px Impact, sans-serif'
    ctx.fillText(st.title, 58, y + 104)

    ctx.fillStyle = '#E63946'
    ctx.font = 'bold 22px monospace'
    ctx.textAlign = 'right'
    ctx.fillText(st.date, W - 62, y + 100)

    ctx.fillStyle = '#111111'
    ctx.font = 'bold 22px sans-serif'
    ctx.textAlign = 'left'
    wrapText(ctx, st.detail, 58, y + 148, W - 125, 28)
  })

  ctx.font = 'bold 20px monospace'
  ctx.fillText('◄ PREV PAGE', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('PG 02 / 04 • L', W - 40, H - 36)

  return toTex(c)
}

export function createTimelineRightTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 64px Impact, sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText('THE SAGA — FINALE', 40, 108)

  TIMELINE_DATA.slice(3, 5).forEach((st, idx) => {
    const y = 160 + idx * 360
    drawInkBox(ctx, 40, y, W - 80, 310, '#F4EFE6', 8)
    drawInkBox(ctx, 58, y + 22, 420, 38, '#F4B942', 3)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 19px monospace'
    ctx.textAlign = 'left'
    ctx.fillText(st.narratorBox, 72, y + 48)

    ctx.font = 'bold 48px Impact, sans-serif'
    ctx.fillText(st.title, 58, y + 125)

    ctx.fillStyle = '#E63946'
    ctx.font = 'bold 24px monospace'
    ctx.fillText(st.date, 58, y + 168)

    ctx.fillStyle = '#111111'
    ctx.font = 'bold 24px sans-serif'
    wrapText(ctx, st.detail, 58, y + 218, W - 125, 32)
  })

  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('PG 02 / 04 • R', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('NEXT PAGE ►', W - 40, H - 36)

  return toTex(c)
}

export function createPrizesLeftTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('SPREAD 03 // COLLECTOR EDITION', 40, 56)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 68px Impact, sans-serif'
  ctx.fillText('THE LOOT', 40, 126)

  drawStarburst(ctx, W - 110, 100, 62, 38, '#F4B942', 'VAULT!')

  drawInkBox(ctx, 40, 175, W - 80, 290, '#E63946', 9)
  ctx.fillStyle = '#F4EFE6'
  ctx.font = 'bold 22px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('TOTAL PRIZE POOL', 66, 224)
  ctx.font = 'bold 116px Impact, sans-serif'
  ctx.fillStyle = '#111111'
  ctx.fillText(PRIZES_DATA.totalPool, 72, 354)
  ctx.fillStyle = '#F4EFE6'
  ctx.fillText(PRIZES_DATA.totalPool, 64, 346)
  ctx.font = 'bold 22px sans-serif'
  ctx.fillText('Awarded live on Demo Day Finale in Pune.', 66, 418)

  const grand = PRIZES_DATA.tiers[0]
  drawInkBox(ctx, 40, 510, W - 80, 410, '#F4EFE6', 8)
  drawInkBox(ctx, 62, 536, 250, 38, '#E63946', 3)
  ctx.fillStyle = '#F4EFE6'
  ctx.font = 'bold 19px monospace'
  ctx.fillText(grand.badge, 76, 562)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 52px Impact, sans-serif'
  ctx.fillText(grand.title, 62, 636)
  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 76px Impact, sans-serif'
  ctx.fillText(grand.amount, 62, 722)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 23px sans-serif'
  wrapText(ctx, grand.perks, 62, 780, W - 130, 32)

  ctx.font = 'bold 20px monospace'
  ctx.fillText('◄ PREV PAGE', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('PG 03 / 04 • L', W - 40, H - 36)

  return toTex(c)
}

export function createPrizesRightTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  PRIZES_DATA.tiers.slice(1).forEach((tier, idx) => {
    const y = 80 + idx * 435
    drawInkBox(ctx, 40, y, W - 80, 390, '#F4EFE6', 8)
    drawInkBox(ctx, 62, y + 26, 240, 38, tier.accent, 3)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 19px monospace'
    ctx.textAlign = 'left'
    ctx.fillText(tier.badge, 76, y + 52)

    ctx.font = 'bold 52px Impact, sans-serif'
    ctx.fillText(tier.title, 62, y + 128)

    ctx.fillStyle = '#E63946'
    ctx.font = 'bold 76px Impact, sans-serif'
    ctx.fillText(tier.amount, 62, y + 214)

    ctx.fillStyle = '#111111'
    ctx.font = 'bold 23px sans-serif'
    wrapText(ctx, tier.perks, 62, y + 272, W - 130, 32)
  })

  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('PG 03 / 04 • R', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('NEXT PAGE ►', W - 40, H - 36)

  return toTex(c)
}

export function createBackLeftTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#00A8E8'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('SPREAD 04 // BACK COVER ADS', 40, 56)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 62px Impact, sans-serif'
  ctx.fillText('ALLIES & SPONSORS', 40, 122)

  SPONSORS_DATA.forEach((sp, idx) => {
    const col = idx % 2
    const row = Math.floor(idx / 2)
    const x = 40 + col * 352
    const y = 165 + row * 250
    drawInkBox(ctx, x, y, 328, 220, '#F4EFE6', 6)
    drawInkBox(ctx, x + 18, y + 18, 170, 32, sp.accent, 2)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 16px monospace'
    ctx.fillText(sp.tier, x + 28, y + 40)
    ctx.font = 'bold 34px Impact, sans-serif'
    ctx.fillText(sp.name, x + 18, y + 96)
    ctx.font = 'bold 20px sans-serif'
    wrapText(ctx, sp.tagline, x + 18, y + 138, 290, 26)
  })

  drawInkBox(ctx, 40, 690, W - 80, 230, '#F4B942', 8)
  ctx.fillStyle = '#111111'
  ctx.font = 'bold 46px Impact, sans-serif'
  ctx.fillText('ENTER ISSUE #2027', 64, 754)
  ctx.font = 'bold 22px sans-serif'
  wrapText(ctx, `${EVENT_DATA.dates} • ${EVENT_DATA.venue}`, 64, 800, W - 130, 30)
  ctx.font = 'bold 22px monospace'
  ctx.fillStyle = '#E63946'
  ctx.fillText(`CONTACT: ${EVENT_DATA.email}`, 64, 886)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 20px monospace'
  ctx.fillText('◄ PREV PAGE', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('PG 04 / 04 • L', W - 40, H - 36)

  return toTex(c)
}

export function createBackRightTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas()
  drawPaperBase(ctx)

  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText('READER MAILBOX', 40, 56)

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 62px Impact, sans-serif'
  ctx.fillText('F.A.Q. BUBBLES', 40, 122)

  FAQ_DATA.forEach((item, idx) => {
    const y = 155 + idx * 192
    drawInkBox(ctx, 40, y, W - 80, 168, item.side === 'left' ? '#F4EFE6' : '#FFE8A3', 6)
    ctx.fillStyle = '#E63946'
    ctx.font = 'bold 22px sans-serif'
    ctx.fillText(`Q: ${item.question}`, 60, y + 40)
    ctx.fillStyle = '#111111'
    ctx.font = 'bold 19px sans-serif'
    wrapText(ctx, item.answer, 60, y + 78, W - 125, 26)
  })

  ctx.fillStyle = '#111111'
  ctx.font = 'bold 20px monospace'
  ctx.fillText('PG 04 / 04 • R', 40, H - 36)
  ctx.textAlign = 'right'
  ctx.fillText('BACK TO COVER ►', W - 40, H - 36)

  return toTex(c)
}

/**
 * The cover as the video (2.5.2): the picture painted for the song over the whole frame, slowly coming closer; the
 * title in large letters as it begins; and at the foot the song's own notes, lighting up in a colour of the cover as
 * they sound. No visual is drawn for it, so it is also the quickest video to make.
 */
import { scoreToAudio } from '../timing'

/** A note in the song's seconds: where it begins and ends, and its pitch. */
export type Block = [start: number, end: number, pitch: number]

/** The score's notes (``notation.notes``: per voice a flat list - hundredths of a second since the note before,
 * length, pitch - in the score's time) at their places in the music. */
export function blocksOf(notes: number[][] | undefined, anchors: [number, number][], warp?: [number, number] | null): Block[][] {
  return (notes ?? []).map((flat) => {
    const out: Block[] = []
    let at = 0
    for (let i = 0; i + 2 < flat.length; i += 3) {
      at += flat[i]
      out.push([scoreToAudio(at / 100, anchors, warp), scoreToAudio((at + flat[i + 1]) / 100, anchors, warp), flat[i + 2]])
    }
    return out
  })
}

/** The liveliest colour of the cover, light enough to stand on black (``fallback``: a cover without one). */
export function coverColour(image: CanvasImageSource, fallback: string): string {
  const side = 48
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = side
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return fallback
  try {
    ctx.drawImage(image, 0, 0, side, side)
    return liveliest(ctx.getImageData(0, 0, side, side).data) ?? fallback
  } catch {
    return fallback
  }
}

export function liveliest(data: ArrayLike<number>): string | null {
  // the pixels by hue, weighted by how colourful and how bright they are
  const bins = Array.from({ length: 24 }, () => ({ weight: 0, hue: 0, sat: 0, light: 0 }))
  for (let i = 0; i + 3 < data.length; i += 4) {
    const r = data[i] / 255
    const g = data[i + 1] / 255
    const b = data[i + 2] / 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const light = (max + min) / 2
    const d = max - min
    if (d < 0.08) continue
    const sat = d / (1 - Math.abs(2 * light - 1) || 1)
    let hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
    if (hue < 0) hue += 6
    const weight = sat * (1 - Math.abs(light - 0.6))
    const bin = bins[Math.min(23, Math.floor(hue * 4))]
    bin.weight += weight
    bin.hue += weight * hue * 60
    bin.sat += weight * sat
    bin.light += weight * light
  }
  const best = bins.reduce((a, b) => (b.weight > a.weight ? b : a))
  if (best.weight <= 0) return null
  const light = Math.min(0.82, Math.max(0.66, best.light / best.weight))
  const sat = Math.min(0.95, Math.max(0.55, best.sat / best.weight))
  return `hsl(${Math.round(best.hue / best.weight)} ${Math.round(sat * 100)}% ${Math.round(light * 100)}%)`
}

/** The cover over the whole frame: ``elapsed`` of ``length`` seconds in, a little closer all the time, and darker
 * below, where the words and the notes stand (``dim``: darker all over, for words in the middle of it). */
export function drawCoverFilm(ctx: CanvasRenderingContext2D, image: HTMLImageElement, elapsed: number, length: number, pulse: number, dim: number, w: number, h: number): void {
  const k = Math.min(1, elapsed / Math.max(length, 1))
  const scale = Math.max(w / image.width, h / image.height) * (1.02 + 0.12 * k + 0.006 * pulse)
  const iw = image.width * scale
  const ih = image.height * scale
  ctx.drawImage(image, (w - iw) / 2, (h - ih) * (0.38 + 0.12 * k), iw, ih)
  const shade = ctx.createLinearGradient(0, h, 0, 0)
  shade.addColorStop(0, 'rgba(6, 5, 5, 0.9)')
  shade.addColorStop(0.24, 'rgba(6, 5, 5, 0.6)')
  shade.addColorStop(0.56, 'rgba(6, 5, 5, 0.14)')
  shade.addColorStop(0.74, 'rgba(6, 5, 5, 0)')
  shade.addColorStop(1, 'rgba(6, 5, 5, 0.42)')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, w, h)
  if (dim > 0) {
    ctx.fillStyle = `rgba(6, 5, 5, ${dim})`
    ctx.fillRect(0, 0, w, h)
  }
}

/** Where the notes run: the top of their strip and its height. */
export function blockStrip(w: number, h: number): { top: number; height: number } {
  const height = Math.round(Math.min(w, h) * (h > w * 1.2 ? 0.16 : 0.1))
  return { top: Math.round(h - height - h * (h > w * 1.2 ? 0.13 : 0.055)), height }
}

/** The notes passing: what has sounded in the cover's colour, the one that sounds white, what comes next waiting. */
export function drawBlocks(ctx: CanvasRenderingContext2D, voices: Block[][], t: number, colour: string, range: [number, number], w: number, h: number): void {
  const { top, height } = blockStrip(w, h)
  const span = h > w * 1.2 ? 6 : 12
  const left = t - span * 0.3
  const right = left + span
  const row = height / (range[1] - range[0] + 1)
  const unit = Math.min(w, h) / 1080
  const tall = Math.max(4 * unit, Math.min(row * 0.92, 18 * unit))
  ctx.save()
  // the played notes under the sung ones
  for (let v = voices.length - 1; v >= 0; v--) {
    for (const [start, end, pitch] of voices[v]) {
      if (end < left) continue
      if (start > right) break
      const x = ((start - left) / span) * w
      const on = start <= t && t < end
      const past = start <= t
      ctx.globalAlpha = past ? 1 : v === 0 ? 0.66 : 0.36
      ctx.fillStyle = past && !on ? colour : '#fff'
      const thick = on ? tall + 5 * unit : tall
      const y = top + (range[1] - Math.min(range[1], Math.max(range[0], pitch)) + 0.5) * row - thick / 2
      ctx.fillRect(x, y, Math.max(4 * unit, ((end - start) / span) * w - 3 * unit), thick)
    }
  }
  ctx.restore()
}

/** The pitches the strip shows: those of the part, without a few outliers. */
export function blockRange(voices: Block[][], from: number, to: number): [number, number] {
  const pitches = voices.flat().filter(([start, end]) => end >= from && start <= to).map((n) => n[2]).sort((a, b) => a - b)
  if (!pitches.length) return [55, 75]
  const low = pitches[Math.floor(pitches.length * 0.01)]
  const high = pitches[Math.min(pitches.length - 1, Math.floor(pitches.length * 0.99))]
  const middle = (low + high) / 2
  const half = Math.max(6, (high - low) / 2 + 0.5)
  return [middle - half, middle + half]
}

const TITLE_FONT = '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif'

/** The title large, lower left, for the first seconds; under it who sings it, or its genre. ``floor``: what it stands on. */
export function drawBigTitle(ctx: CanvasRenderingContext2D, title: string, subtitle: string, elapsed: number, floor: number, w: number, h: number): void {
  const shown = 4.6
  if (elapsed >= shown) return
  const alpha = Math.min(1, elapsed / 0.5, (shown - elapsed) / 0.8)
  const unit = Math.min(w, h)
  const margin = unit * 0.07
  const width = w - 2 * margin
  ctx.save()
  ctx.globalAlpha = Math.max(0, alpha)
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#fff'
  // the largest size at which the title takes one to three lines
  let lines = [title]
  let size = unit * 0.2
  for (; size > unit * 0.05; size *= 0.94) {
    ctx.font = `800 ${size}px ${TITLE_FONT}`
    lines = wrap(title, (text) => ctx.measureText(text).width, width)
    if (lines.length <= 3 && lines.length * size <= h * 0.34 && lines.every((l) => ctx.measureText(l).width <= width)) break
  }
  const small = unit * 0.034
  const base = floor - unit * 0.03 - (1 - Math.min(1, elapsed / 0.5)) * -unit * 0.02
  ctx.font = `600 ${small}px ${TITLE_FONT}`
  if (subtitle) ctx.fillText(subtitle, margin, base, width)
  ctx.font = `800 ${size}px ${TITLE_FONT}`
  lines.forEach((line, i) => ctx.fillText(line, margin - size * 0.04, base - (subtitle ? small * 2 : 0) - (lines.length - 1 - i) * size * 0.98))
  ctx.restore()
}

/** Words in lines no wider than ``width``. */
export function wrap(text: string, measure: (text: string) => number, width: number): string[] {
  const out: string[] = []
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const last = out[out.length - 1]
    if (last !== undefined && measure(`${last} ${word}`) <= width) out[out.length - 1] = `${last} ${word}`
    else out.push(word)
  }
  return out
}

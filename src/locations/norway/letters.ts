// The names, numbers and destinations on trains, trams and buses. Every word of a place is written on one sheet, so a hundred of them cost no more than one.
import * as T from 'three'
import type { Kit } from '@/engine/kit'

type Sheet = { c: CanvasRenderingContext2D; map: T.Texture; paint: T.Material; lit: T.Material; words: Map<string, [x: number, y: number, w: number] | null>; x: number; y: number }
const SIZE = 1024, ROW = 64, sheets = new WeakMap<Kit, Sheet>()
export type Ink = { ink: string; bg: string; font?: string; /** Shines by itself, like the sign on a bus. */ lit?: boolean; /** Never longer than this. */ most?: number }

/** The signs of the companies, drawn in a square of 64 by 64. A text that is '@' and one of these names is such a sign. */
const MARKS: Record<string, (c: CanvasRenderingContext2D, ink: string, bg: string) => void> = {
  /** SL in Stockholm: a round snake. */
  sl(c) { c.lineWidth = 5; c.beginPath(); c.arc(32, 32, 24, 0, 7); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(45, 24); c.bezierCurveTo(38, 14, 18, 18, 22, 29); c.bezierCurveTo(26, 38, 44, 30, 43, 41); c.bezierCurveTo(41, 50, 24, 50, 18, 40); c.stroke() },
  /** SJ: two letters over a pair of wings. */
  sj(c) { c.font = '700 24px Helvetica, Arial, sans-serif'; c.fillText('SJ', 32, 20); c.beginPath(); c.moveTo(4, 32); c.quadraticCurveTo(20, 32, 30, 42); c.lineTo(34, 42); c.quadraticCurveTo(44, 32, 60, 32); c.quadraticCurveTo(54, 46, 40, 47); c.lineTo(36, 56); c.lineTo(28, 56); c.lineTo(24, 47); c.quadraticCurveTo(10, 46, 4, 32); c.fill() },
  /** Agder: a white A in a full circle. */
  agder(c, _, bg) { c.beginPath(); c.arc(32, 32, 26, 0, 7); c.fill(); c.strokeStyle = bg; c.lineWidth = 5; c.beginPath(); c.moveTo(18, 47); c.lineTo(32, 15); c.moveTo(36, 18); c.lineTo(48, 47); c.moveTo(27, 39); c.lineTo(44, 39); c.stroke() },
  /** Upplands Lokaltrafik. */
  ul(c) { c.lineWidth = 5; c.beginPath(); c.arc(32, 32, 24, 0, 7); c.stroke(); c.font = '700 25px Helvetica, Arial, sans-serif'; c.fillText('UL', 32, 34) },
  /** Västtrafik: a ball of two halves that turn around each other. */
  vast(c) { c.lineWidth = 9; for (const a of [0, Math.PI]) { c.save(); c.translate(32, 32); c.rotate(a); c.beginPath(); c.arc(0, 0, 21, -2.9, -0.5); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(20, -9); c.stroke(); c.restore() } },
  /** Mälartåg: three dots that hang together. */
  malar(c) { c.lineWidth = 8; for (const [x, y] of [[32, 18], [16, 42], [48, 42]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.beginPath(); c.moveTo(x, y); c.lineTo(32, 34); c.stroke() } },
  /** Dalatrafik: the wooden horse. */
  dala(c) { c.beginPath(); for (const [x, y] of [[12, 58], [14, 34], [12, 26], [20, 24], [36, 26], [40, 10], [46, 5], [48, 10], [57, 17], [54, 23], [48, 22], [50, 34], [49, 58], [40, 58], [38, 42], [24, 42], [22, 58]]) c.lineTo(x, y); c.fill() },
  /** AtB in Trondheim: the letters in a square with round corners, under a wave. */
  atb(c) { c.lineWidth = 4; c.beginPath(); c.roundRect(6, 6, 52, 52, 9); c.stroke(); c.beginPath(); c.moveTo(6, 28); c.bezierCurveTo(24, 14, 42, 28, 58, 12); c.stroke(); c.font = '900 22px Helvetica, Arial, sans-serif'; c.fillText('AtB', 32, 44) },
  /** Din Tur: two yellow arrows that pass each other on a green ball. */
  dintur(c) { c.beginPath(); c.arc(32, 32, 27, 0, 7); c.fill(); c.strokeStyle = '#f6d631'; c.lineWidth = 6; for (const a of [0, Math.PI]) { c.save(); c.translate(32, 32); c.rotate(a); c.beginPath(); c.moveTo(-15, 3); c.bezierCurveTo(-15, -12, 0, -14, 14, -10); c.moveTo(6, -18); c.lineTo(15, -10); c.lineTo(7, -2); c.stroke(); c.restore() } },
  /** The knot of squares on the buses in Kiruna. */
  kiruna(c) { c.lineWidth = 5; c.translate(32, 32); c.rotate(Math.PI / 4); c.lineJoin = 'miter'; for (const [x, y] of [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14]]) c.strokeRect(x - 5, y - 5, 10, 10) },
  /** Tåg i Bergslagen: an arrow that runs around a wheel. */
  tib(c) { c.lineWidth = 7; c.beginPath(); c.arc(38, 34, 14, 3.3, 1.9); c.stroke(); c.beginPath(); c.moveTo(4, 33); c.lineTo(36, 33); c.lineTo(58, 11); c.moveTo(18, 50); c.lineTo(40, 48); c.stroke() },
}

/** `text` on a plate `high` that faces +z, with its middle at the point. The plate has the colour of what it is on, for letters with nothing behind them get a dark edge when they are small. */
export function word(kit: Kit, p: T.Object3D, text: string, high: number, x: number, y: number, z: number, { ink, bg, font = '700 46px Helvetica, Arial, sans-serif', lit, most = Infinity }: Ink) {
  if (typeof document === 'undefined') return
  let s = sheets.get(kit)
  if (!s) {
    const a = document.createElement('canvas'); a.width = a.height = SIZE
    const c = a.getContext('2d'); if (!c) return
    const map = new T.CanvasTexture(a); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4
    sheets.set(kit, (s = { c, map, paint: new T.MeshStandardMaterial({ map, roughness: 0.86 }), lit: new T.MeshBasicMaterial({ map }), words: new Map(), x: 0, y: 0 }))
  }
  const { c } = s, key = [text, ink, bg, font].join('|')
  let at = s.words.get(key)
  if (at === undefined) {
    c.font = font
    const mark = text[0] === '@' ? MARKS[text.slice(1)] : undefined, w = mark ? ROW : Math.min(SIZE, Math.ceil(c.measureText(text).width) + 28)
    if (s.x + w > SIZE) { s.x = 0; s.y += ROW }
    at = s.y + ROW > SIZE ? null : [s.x, s.y, w]; s.words.set(key, at)
    if (at) { c.fillStyle = bg; c.fillRect(s.x, s.y, w, ROW); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; if (mark) { c.save(); c.translate(s.x, s.y); c.strokeStyle = ink; c.lineCap = 'round'; c.lineJoin = 'round'; mark(c, ink, bg); c.restore() } else c.fillText(text, s.x + w / 2, s.y + ROW / 2 + 2, w - 20); s.x += w; s.map.needsUpdate = true }
  }
  if (!at) return // a full sheet: better no name than a second sheet
  const [u, v, w] = at, edge = 5, long = (w - edge * 2) / (ROW - edge * 2), k = Math.min(1, most / (high * long)), g = new T.PlaneGeometry(high * k * long, high * k), uv = g.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (u + edge + uv.getX(i) * (w - edge * 2)) / SIZE, 1 - (v + edge + (1 - uv.getY(i)) * (ROW - edge * 2)) / SIZE)
  return kit.mesh(p, g, lit ? s.lit : s.paint, x, y, z)
}
/** The same on both sides of something that is `w` wide. */
export function words(kit: Kit, p: T.Object3D, text: string, high: number, x: number, y: number, w: number, ink: Ink) {
  for (const s of [-1, 1]) { const m = word(kit, p, text, high, x, y, s * (w / 2), ink); if (m && s < 0) m.rotation.y = Math.PI }
}

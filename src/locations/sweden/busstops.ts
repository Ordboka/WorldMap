// Bus stops by the road. Every county has a sign of its own, and people who play GeoGuessr can tell where they are by it.
// Drawn after the photographs at https://geohints.com/meta/signs/busStop, one kind for each county where there are several. Gävleborg and Skåne are
// after a map of all the signs that a player made, and Örebro is the one in the county's own handbook (page 12), which that map shows too:
// https://www.lanstrafiken.se/globalassets/dokument/hallplatshandbok-orebro-lan.pdf
// Västmanland is from the region's guideline for bus stops (document 42615-1, 11.3.2), and Västra Götaland from Västtrafik's:
// https://partnerportalen.vasttrafik.se/globalassets/media/dokument/partnerportalen/riktlinjer/grafiska-riktlinjer-skyltar-hallplats-2023.pdf
import { roadside, type Stop } from './busdata'
import * as T from 'three'
import { known } from '@/engine/answers'
import type { Kit } from '@/engine/kit'
import type { Land } from './land'

/** Draws a sign on a field that is `w` wide and 200 high. */
type Draw = (c: CanvasRenderingContext2D, w: number, name: string, lines: string[]) => void
interface Sign { /** Width against height. */ wide: number; draw: Draw; /** What it looks like without a canvas. */ color: string; /** Rounded at the top (`arch`), or with a round top in the middle (`bump`). */ top?: 'arch' | 'bump' }

const fill = (c: CanvasRenderingContext2D, color: string, x: number, y: number, w: number, h: number) => { c.fillStyle = color; c.fillRect(x, y, w, h) }
const disc = (c: CanvasRenderingContext2D, color: string, x: number, y: number, r: number) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() }
const poly = (c: CanvasRenderingContext2D, color: string, ...p: number[]) => { c.fillStyle = color; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill() }
const write = (c: CanvasRenderingContext2D, s: string, color: string, x: number, y: number, size: number, most: number, align: CanvasTextAlign = 'center') => { c.fillStyle = color; c.font = `700 ${size}px Barlow, Arial, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y, most) }
const frame = (c: CanvasRenderingContext2D, color: string, w: number, d: number) => { c.strokeStyle = color; c.lineWidth = d * 2; c.beginPath(); c.roundRect(0, 0, w, 200, 14); c.stroke() }
const ring = (c: CanvasRenderingContext2D, color: string, x: number, y: number, r: number, d: number, a = 0, b = 7) => { c.strokeStyle = color; c.lineWidth = d; c.beginPath(); c.arc(x, y, r, a, b); c.stroke() }
/** A bus from the front, `h` high. */
const front = (c: CanvasRenderingContext2D, color: string, glass: string, x: number, y: number, h: number) => { const w = h * 0.72; c.fillStyle = color; c.beginPath(); c.roundRect(x - w / 2, y, w, h * 0.88, h * 0.12); c.fill(); fill(c, color, x - w * 0.4, y + h * 0.8, w * 0.22, h * 0.2); fill(c, color, x + w * 0.18, y + h * 0.8, w * 0.22, h * 0.2); fill(c, glass, x - w * 0.38, y + h * 0.17, w * 0.76, h * 0.36); for (const s of [-1, 1]) disc(c, glass, x + s * w * 0.3, y + h * 0.7, h * 0.06) }
/** A bus from the side, `w` long. */
const side = (c: CanvasRenderingContext2D, color: string, glass: string, x: number, y: number, w: number) => { const h = w * 0.4; c.fillStyle = color; c.beginPath(); c.roundRect(x - w / 2, y, w, h, 6); c.fill(); for (let i = 0; i < 5; i++) fill(c, glass, x - w * 0.45 + i * w * 0.185, y + h * 0.16, w * 0.15, h * 0.34); for (const s of [-0.28, 0.26]) { disc(c, glass, x + s * w, y + h, w * 0.095); disc(c, color, x + s * w, y + h, w * 0.07) } }

const SIGNS = {
  blekinge: { seat: [56.17, 15.59], wide: 0.95, color: '#fff', draw(c, w, s, lines) { fill(c, '#fff', 0, 0, w, 200); fill(c, '#1f3f8f', 0, 0, w, 56); fill(c, '#d5333c', 0, 61, w, 5); write(c, s, '#fff', 12, 31, 34, w - 24, 'left'); write(c, lines[0], '#22252c', 12, 98, 34, 80, 'left'); ring(c, '#d5333c', 56, 150, 8, 4, 2.4, 7.2); write(c, 'Blekingetrafiken', '#1f3f8f', 70, 151, 17, w - 80, 'left'); fill(c, '#1f3f8f', 0, 178, w, 22) } },
  dalarna: { seat: [60.61, 15.63], wide: 1.08, color: '#d23b46', draw(c, w, s, lines) { fill(c, '#f2f0f1', 0, 0, w, 200); fill(c, '#d23b46', 0, 0, w, 52); write(c, s, '#fff', w * 0.42, 28, 32, w * 0.62); poly(c, '#fff', w - 50, 18, w - 34, 23, w - 27, 14, w - 10, 6, w - 9, 22, w - 18, 38, w - 30, 44, w - 41, 40, w - 45, 28); // a bird with its wings up
     for (const [y, t] of lines.map((line, i) => [76 + i * 41, line] as const)) { write(c, t, '#23315e', 12, y, 30, 60, 'left'); fill(c, '#d8868d', 0, y + 20, w, 3) } fill(c, '#d23b46', 0, 180, w, 20) } },
  gavleborg: { seat: [60.67, 17.1], wide: 0.56, color: '#e23a34', draw(c, w, s, lines) { fill(c, '#e23a34', 0, 0, w, 200); write(c, s, '#fff', w / 2, 20, 26, w - 14); fill(c, '#fff', 6, 36, w - 12, 128); for (const [i, n] of lines.entries()) write(c, n, '#17181b', 12, 53 + i * 28, 23, w - 24, 'left'); write(c, 'X TRAFIK', '#fff', w - 8, 182, 17, w - 20, 'right') } },
  gotland: { seat: [57.62, 18.33], wide: 0.86, color: '#f0b12e', draw(c, w, s) { fill(c, '#f0b12e', 0, 0, w, 200); fill(c, '#17683c', 0, 0, w, 50); fill(c, '#17683c', 0, 168, w, 32); write(c, s.toUpperCase(), '#1d1b16', w / 2, 90, 30, w - 24); write(c, 'K', '#1d1b16', w / 2 - 4, 142, 42, 40); poly(c, '#1d1b16', w / 2 + 9, 142, w / 2 + 14, 129, w / 2 + 20, 142, w / 2 + 14, 155); write(c, 'KÄLLSTÄDE', '#1d1b16', w / 2 - 22, 143, 14, 54, 'right'); write(c, 'TRAFIKEN', '#1d1b16', w / 2 + 26, 143, 14, 54, 'left') } },
  halland: { seat: [56.69, 12.88], wide: 0.68, color: '#f4f6f7', draw(c, w, s) { fill(c, '#f4f6f7', 0, 0, w, 200); frame(c, '#3b86c4', w, 5); c.lineWidth = 5; for (const [i, k] of ['#1d4f98', '#3b86c4', '#8cc3e6'].entries()) { const u = i * 5; c.strokeStyle = k; c.beginPath(); c.moveTo(14, 68 - u); c.lineTo(52 - i, 68 - u); c.lineTo(66, 34 - u + i * 3); c.lineTo(72, 66 - u); c.lineTo(86 + i, 32 - u); c.lineTo(w - 14, 32 - u); c.stroke() } write(c, 'Hallandstrafiken', '#1d4f98', w / 2, 82, 15, w - 24); write(c, s.toUpperCase(), '#2a5f9e', w / 2, 112, 28, w - 24) } },
  jamtland: { seat: [63.17, 14.66], wide: 0.98, color: '#f3f4f7', draw(c, w, s, lines) { fill(c, '#f3f4f7', 0, 0, w, 200); frame(c, '#3f3f8f', w, 12); frame(c, '#cf3345', w, 9); disc(c, '#f3f4f7', 42, 42, 41); disc(c, '#cf3345', 42, 42, 33); poly(c, '#3f3f8f', 26, 22, 42, 8, 58, 22); poly(c, '#3f3f8f', 42, 58, 66, 28, 72, 42, 60, 58); poly(c, '#f3f4f7', 4, 22, 70, 22, 38, 58, 80, 58, 80, 66, 12, 66, 44, 30, 4, 30); write(c, 'LÄNSTRAFIKEN', '#1f2b52', w / 2 + 14, 84, 24, w - 60); write(c, lines.join('  '), '#1f3f8f', w / 2, 132, 36, w - 50) } },
  jonkoping: { seat: [57.76, 14.17], wide: 0.75, color: '#f5f5f4', draw(c, w, s, lines) { fill(c, '#f5f5f4', 0, 0, w, 200); fill(c, '#ea6257', 0, 0, w, 50); write(c, 'Länstrafiken', '#fff', 10, 28, 24, w - 48, 'left'); ring(c, '#fff', w - 22, 31, 8, 4); fill(c, '#fff', w - 32, 12, 4, 20); write(c, s, '#4a4c50', 12, 74, 25, w - 24, 'left'); write(c, lines[0], '#4a4c50', 12, 106, 27, 60, 'left') } },
  kalmar: { seat: [56.68, 16.3], wide: 0.72, color: '#f6bd2c', draw(c, w, s, lines) { fill(c, '#f6bd2c', 0, 0, w, 200); write(c, s.toUpperCase(), '#1d1b16', w / 2, 34, 30, w - 20); fill(c, '#fbf8ef', 10, 66, w - 20, 72); for (const y of [88, 112]) fill(c, '#c9bfa4', 10, y, w - 20, 2); write(c, lines[0], '#1d1b16', 16, 78, 18, 40, 'left'); c.fillStyle = '#fbf8ef'; c.beginPath(); c.moveTo(0, 152); c.quadraticCurveTo(12, 166, 40, 166); c.lineTo(w, 166); c.lineTo(w, 200); c.lineTo(0, 200); c.fill(); disc(c, '#e2543c', w - 20, 180, 8); disc(c, '#f6bd2c', w - 28, 187, 6) } },
  kronoberg: { seat: [56.88, 14.81], wide: 0.75, color: '#0f7a4a', draw(c, w, s) { fill(c, '#fff', 0, 0, w, 200); write(c, s, '#24282a', w / 2, 27, 30, w - 20); fill(c, '#0f7a4a', 0, 50, w, 104); front(c, '#fff', '#0f7a4a', w / 2, 62, 80); c.fillStyle = '#3f9a5c'; c.beginPath(); c.ellipse(40, 177, 17, 9, -0.3, 0, 7); c.fill(); write(c, 'Länstrafiken', '#24282a', 62, 178, 16, w - 72, 'left') } },
  norrbotten: { seat: [65.61, 22.1], wide: 0.95, color: '#eef1f6', draw(c, w) { fill(c, '#eef1f6', 0, 0, w, 200); frame(c, '#2a55a8', w, 6); poly(c, '#2a55a8', 46, 20, 60, 20, 47, 53, 78, 53, 73, 64, 28, 64); poly(c, '#2a55a8', 66, 20, 130, 20, 146, 48, 158, 20, 172, 20, 154, 64, 142, 64, 122, 31, 106, 31, 92, 64, 78, 64, 92, 31, 62, 31); disc(c, '#eef1f6', 106, 24, 15); disc(c, '#d8343f', 106, 24, 11); write(c, 'LÄNSTRAFIKEN', '#2a55a8', w / 2, 80, 20, w - 30); write(c, 'NORRBOTTEN', '#2a55a8', w / 2, 100, 20, w - 30); fill(c, '#2a55a8', 0, 114, w, 3); side(c, '#2a55a8', '#eef1f6', w / 2, 126, 116) } },
  orebro: { seat: [59.28, 15.2], wide: 0.76, color: '#f1f1ef', draw(c, w, s, lines) { fill(c, '#f1f1ef', 0, 0, w, 200); fill(c, '#d5303c', 10, 10, 28, 28); disc(c, '#fff', 24, 24, 8); fill(c, '#d5303c', 44, 16, w - 54, 18); write(c, 'LänsTrafiken', '#fff', w / 2 + 17, 26, 15, w - 60); fill(c, '#3d9bd8', 8, 44, w - 16, 84); fill(c, '#fff', w / 2 - 34, 48, 68, 76); fill(c, '#23306e', w / 2 - 24, 62, 3, 54); fill(c, '#23306e', w / 2 - 28, 60, 11, 11); const x = w / 2 + 10; c.strokeStyle = '#23306e'; c.lineWidth = 3; c.strokeRect(x - 17, 56, 34, 34); fill(c, '#2b43b0', x - 19, 86, 38, 22); for (const k of [-1, 1]) { disc(c, '#fff', x + k * 11, 97, 4); fill(c, '#23306e', x + k * 12 - 4, 108, 8, 7) } write(c, s, '#23262b', 10, 148, 28, w - 20, 'left'); write(c, lines[0], '#23262b', 10, 180, 24, 50, 'left') } },
  ostergotland: { seat: [58.41, 15.62], wide: 0.72, color: '#f6f6f3', draw(c, w, s, lines) { fill(c, '#f6f6f3', 0, 0, w, 200); fill(c, '#d92f35', 0, 0, w, 38); c.fillStyle = '#f08a2c'; c.beginPath(); c.moveTo(0, 38); c.quadraticCurveTo(8, 10, 54, 0); c.lineTo(0, 0); c.fill(); ring(c, '#fff', w - 18, 17, 8, 4); write(c, s.toUpperCase(), '#26282c', w / 2, 56, 23, w - 16); for (const [i, t] of lines.entries()) { fill(c, '#e2a25c', 0, 70 + i * 27, w, 2); write(c, t, '#26282c', 10, 85 + i * 27, 22, 50, 'left') } } },
  skane: { seat: [55.7, 13.3], wide: 0.58, color: '#f0ae3a', draw(c, w, s, lines) { fill(c, '#f0ae3a', 0, 0, w, 200); write(c, s, '#2b241a', w / 2, 23, 24, w - 12); for (const y of [42, 79, 116]) fill(c, '#f7f6f1', 7, y, w - 14, 35); write(c, lines[0], '#22252c', 12, 60, 27, 44, 'left'); write(c, 'Skånetrafiken', '#2b241a', w - 9, 176, 12, 58, 'right') } },
  sodermanland: { seat: [58.77, 16.95], wide: 0.75, color: '#3fae3a', draw(c, w, s) { fill(c, '#3fae3a', 0, 0, w, 200); for (const [a, b, q] of [[24, 24, 1], [26, 36, -1]] as const) poly(c, '#fff', a + 2 * q, b - 13 * q, a - 9 * q, b - 3 * q, a - 2 * q, b + 11 * q, a + 3 * q, b + 6 * q, a - 2 * q, b - 2 * q, a + 4 * q, b - 8 * q); write(c, 'SÖRMLANDS', '#fff', 44, 22, 17, w - 52, 'left'); write(c, 'TRAFIKEN', '#fff', 44, 39, 17, w - 52, 'left'); front(c, '#e8f5e2', '#3fae3a', w - 36, 84, 40); fill(c, '#e9ebe8', 0, 130, w, 3); fill(c, '#e9ebe8', 0, 138, w, 62); write(c, s, '#23272a', w / 2, 152, 29, w - 20) } },
  stockholm: { seat: [59.35, 17.95], wide: 0.62, color: '#eceef0', draw(c, w, s, lines) { fill(c, '#f6f7f8', 0, 0, w, 200); fill(c, '#4a5663', 0, 0, w, 68); fill(c, '#fff', 8, 10, 42, 50); front(c, '#2a5fa8', '#fff', 29, 14, 42); disc(c, '#fff', w - 26, 28, 17); write(c, 'SL', '#4a5663', w - 26, 29, 20, 26); fill(c, '#d5323a', 0, 68, w, 30); write(c, s, '#fff', 8, 84, 24, w - 16, 'left'); for (const [y, t] of [[118, lines.slice(0, 2).join(' ')], [148, lines.slice(2).join(' ')]] as const) write(c, t, '#23262b', w / 2, y, 28, w - 16); fill(c, '#4a5663', 0, 184, w, 16) } },
  uppsala: { seat: [59.86, 17.62], wide: 1, color: '#f08c1e', top: 'bump', draw(c, w, s, lines) { fill(c, '#f08c1e', 0, 0, w, 200); ring(c, '#26221c', w / 2, 38, 25, 5); write(c, 'UL', '#26221c', w / 2, 40, 28, 36); write(c, s, '#26221c', w / 2, 98, 34, w - 24); write(c, lines.join(' '), '#26221c', w / 2, 140, 20, w - 24) } },
  varmland: { seat: [59.42, 13.48], wide: 0.46, color: '#f3b62c', draw(c, w, s, lines) { fill(c, '#f3b62c', 0, 0, w, 200); c.fillStyle = '#1c7a4c'; c.beginPath(); c.moveTo(0, 41); c.lineTo(24, 41); c.quadraticCurveTo(28, 28, 19, 10); c.quadraticCurveTo(19, 4, 27, 8); c.quadraticCurveTo(62, 24, w - 6, 50); c.quadraticCurveTo(w - 4, 58, w - 12, 58); c.lineTo(0, 54); c.fill(); write(c, s, '#26221c', 8, 84, 21, w - 14, 'left'); write(c, lines[0], '#26221c', 8, 112, 21, w - 14, 'left') } },
  vasterbotten: { seat: [63.85, 20.2], wide: 0.62, color: '#1f4fc4', top: 'arch', draw(c, w, s) { fill(c, '#1f4fc4', 0, 0, w, 200); disc(c, '#e0434a', w / 2 - 22, 28, 10); write(c, 'Länstrafiken', '#fff', w / 2 - 8, 29, 13, 52, 'left'); write(c, s, '#fff', w / 2, 54, 25, w - 20); fill(c, '#eef0f4', 8, 70, w - 16, 116); side(c, '#1d1f24', '#eef0f4', w / 2, 104, w - 36) } },
  vasternorrland: { seat: [62.65, 17.85], wide: 0.92, color: '#f3f5f2', draw(c, w) { fill(c, '#f3f5f2', 0, 0, w, 200); frame(c, '#1f9468', w, 12); disc(c, '#1f9468', w / 2, 68, 40); for (const s of [-1, 1]) { ring(c, '#f4d53a', w / 2 + s * 3, 68 + s * 4, 24, 15, s > 0 ? 0 : Math.PI, s > 0 ? 2 : Math.PI + 2); disc(c, '#f4d53a', w / 2 - s * 18, 68 + s * 12, 7) } write(c, 'DIN TUR', '#1a2a4a', w / 2, 138, 38, w - 40); fill(c, '#1f9468', 0, 168, w, 32) } },
  vastmanland: { seat: [59.63, 16.53], wide: 1.53, color: '#f3f5f7', draw(c, w, s) { fill(c, '#f3f5f7', 0, 0, w, 200); c.fillStyle = '#1c5fb0'; c.beginPath(); c.ellipse(52, 40, 40, 27, 0, 0, 7); c.fill(); write(c, 'VL', '#fff', 52, 42, 38, 60); write(c, s, '#1f4f98', w / 2, 112, 46, w - 40) } },
  'vastra-gotaland': { seat: [57.75, 12.1], wide: 1, color: '#f6f7f8', draw(c, w, s) { fill(c, '#f6f7f8', 0, 0, w, 200); disc(c, '#1d2f5c', w / 2, 62, 40); write(c, 'B', '#fff', w / 2, 65, 58, 60); write(c, 'västtrafik', '#2ba3dd', w - 10, 17, 13, 60, 'right'); write(c, s, '#1d2f5c', w / 2, 134, 36, w - 24) } },
} satisfies Record<string, Sign & { /** The town where the county is run, which tells whose ground a map is. */ seat: [lat: number, lon: number] }>
/** Towns whose own buses have a sign of their own, from the same page. */
const TOWNS = {
  umea: { wide: 0.72, color: '#1d3f9a', top: 'arch', draw(c, w, s, lines) { fill(c, '#f1f4f8', 0, 0, w, 200); fill(c, '#1d3f9a', 0, 0, w, 66); write(c, 'ultra', '#fff', w / 2, 23, 25, 70); write(c, s, '#fff', w / 2, 49, 25, w - 16); for (const [i, t] of lines.entries()) { fill(c, '#c3cad6', 0, 90 + i * 27, w, 2); write(c, t, '#2a3a5e', 40, 78 + i * 27, 20, 40, 'right') } fill(c, '#5b9be0', 0, 166, w, 34) } },
} satisfies Record<string, Sign>

const H = 200, HIGH = 0.25
/** All the names on one picture, side by side. What is outside the shape of the sign is cut away. */
function picture({ wide, draw, color, top }: Sign, names: Stop[]) {
  const m = new T.MeshStandardMaterial({ color, roughness: 0.8 }); if (typeof document === 'undefined') return m
  const w = H * wide, a = document.createElement('canvas'), c = a.getContext('2d')!; a.width = Math.ceil(w * names.length); a.height = H
  names.forEach(([name, ...lines], i) => {
    c.save(); c.translate(i * w, 0); c.beginPath()
    if (top === 'arch') { c.moveTo(3, H - 3); c.lineTo(3, 44); c.quadraticCurveTo(w / 2, -34, w - 3, 44); c.lineTo(w - 3, H - 3) }
    else if (top === 'bump') { c.roundRect(3, 48, w - 6, H - 51, 12); c.roundRect(w / 2 - 42, 3, 84, 100, 42) }
    else c.roundRect(3, 3, w - 6, H - 6, 14)
    c.clip(); draw(c, w, name, lines); c.restore()
  })
  const map = new T.CanvasTexture(a); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4
  return new T.MeshStandardMaterial({ map, roughness: 0.8, alphaTest: 0.5 })
}

/** One sign for a stop that a scene builds itself, `h` high and centred on y. It can be read from both sides. */
export function busSign(kit: Kit, p: T.Object3D, whose: keyof typeof SIGNS | keyof typeof TOWNS, stop: Stop, h: number, x: number, y: number, z: number) {
  const sign: Sign = { ...SIGNS, ...TOWNS }[whose], paper = picture(sign, [stop])
  for (const s of [1, -1]) kit.mesh(p, new T.PlaneGeometry(h * sign.wide, h), paper, x, y, z + s * 0.012).rotation.y = s > 0 ? 0 : Math.PI
}

/** A few stops by the roads, near where people live and away from the sights. Not to be found and not to be tapped: they are just there. */
export function busStops(kit: Kit, root: T.Object3D, land: Land, most = 6) {
  const county = Object.entries(SIGNS).find(([, s]) => land.own(...land.at(...s.seat))); if (!county) return
  const [key, sign] = county
  const reach = (HIGH * sign.wide) / 2, found: { x: number; z: number; turn: number; score: number }[] = []
  const fits = known((x: number, z: number, w: Land['ways'][number], i: number) => !(w.pts.slice(i - 2, i + 3).some((q) => q.bridge) || !land.own(x, z) || !land.inside(x, z) || !land.dry(x, z, 0.15) || !land.level(x, z, 0.1, 0.1) || land.reserved(x, z, 0.75) || land.clear(x, z) < 0.05 || land.ways.some((v) => v !== w && v.pts.some((q) => Math.hypot(q.x - x, q.z - z) < v.wide / 2 + reach + 0.08)) || land.homes.some((h) => Math.hypot(h.x - x, h.z - z) < 0.31 + reach)))
  for (const w of land.ways) if (w.kind === 'road') for (let i = 6; i < w.pts.length - 6; i++) {
    // A bus drives on the right, and the sign faces the driver. We look in from the south, so choose the side where we see what the driver sees.
    // The whole sign stands beside the road: a bus is as wide as its lane. On a road from east to west it turns a little towards us, or we would only see its edge.
    const p = w.pts[i], s = p.dz > 0 ? -1 : 1, dx = p.dx * s, dz = p.dz * s, o = w.wide / 2 + 0.06 + reach, x = p.x - dz * o, z = p.z + dx * o
    if (!fits(x, z, w, i)) continue
    const folk = land.homes.filter((h) => Math.hypot(h.x - x, h.z - z) < 1.3).length
    found.push({ x, z, turn: Math.max(-0.7, Math.min(0.7, Math.atan2(-dx, -dz))), score: Math.min(4, folk) - 2.5 * Math.abs(dx) - 0.02 * Math.hypot(x, z) })
  }
  const stops: (typeof found[number] & { label: Stop })[] = []
  const room = (f: typeof found[number]) => stops.every((s) => Math.hypot(s.x - f.x, s.z - f.z) > 3.2)
  found.sort((a, b) => b.score - a.score)
  // Keep the two logo-only designs even where there is no timetable to print.
  if (key === 'norrbotten' || key === 'vasternorrland') {
    for (const f of found) if (stops.length < most && room(f)) stops.push({ ...f, label: [''] })
  } else for (const [lat, lon, ...label] of roadside[key]) {
    if (stops.length >= most) break
    const [x, z] = land.at(lat, lon)
    // Snap to the illustrated road, omitting stops if the road or scenery moves too far away.
    const distance = (f: typeof found[number]) => Math.hypot(f.x - x, f.z - z)
    const best = found.filter((f) => distance(f) < 0.5 && room(f)).sort((a, b) => distance(a) - distance(b))[0]
    if (best) stops.push({ ...best, label })
  }
  if (!stops.length) return
  const paper = picture(sign, stops.map((s) => s.label))
  stops.forEach(({ x, z, turn }, i) => {
    const g = Object.assign(kit.group(root, x, land.floor(x, z), z), { name: 'bus stop' }), wide = HIGH * sign.wide; g.rotation.y = turn
    kit.disk(g, '#b5b2a9', 0.05, 0.06, 0, -0.045, 0); kit.rod(g, '#8d9398', [0, 0, 0], [0, 0.45, 0], 0.01)
    for (const back of [false, true]) {
      const p = new T.PlaneGeometry(wide, HIGH), uv = p.getAttribute('uv'); for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / stops.length)
      const m = kit.mesh(g, p, paper, 0, 0.38, back ? -0.012 : 0.012); if (back) m.rotation.y = Math.PI
    }
    land.keep(x, z, 0.12)
    // Nothing tall in front of it, seen from where we stand.
    land.keep(x, z + 0.4, 0.2)
  })
}

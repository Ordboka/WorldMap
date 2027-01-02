// The ground of Järvsö: the real hills on both sides of the Ljusnan, with the river, its church island, the roads and the railway where the map has them.
import * as T from 'three'
import { chart, type Way } from '@/locations/norway/buskerud/kongsberg/ways'
import { dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import relief from './relief.json'

export const R = 15.5
const MID = [61.7105, 16.172], KM = 7.5, WIDE = 111.32 * Math.cos((MID[0] * Math.PI) / 180)
export const spot = (lat: number, lon: number): P2 => [(lon - MID[1]) * WIDE * KM, (MID[0] - lat) * 110.57 * KM]

const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), EAST = 111.32 * Math.cos((relief.lat0 * Math.PI) / 180)
/** Metres above the sea. */
export function metres(x: number, z: number) {
  const u = (x / KM + (MID[1] - relief.lon0) * EAST) / cell + (cols - 1) / 2, v = (z / KM + (relief.lat0 - MID[0]) * 110.57) / cell + (rows - 1) / 2, c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), p = Math.min(1, Math.max(0, u - c)), q = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), p), lerp(m(0, 1), m(1, 1), p), q)
}
export const WATER = 0.3
const LOW = 112, up = (m: number) => WATER + 0.1 + Math.max(0, m - LOW) * 0.0118

/** The Ljusnan, from the map. By the church it is a little wider than it is, or no boat would get through. */
export const RIVER: P2[] = [[4.6, -17.4], [4.96, -16.68], [7.09, -12.34], [7.88, -9.97], [8.01, -8.78], [7.78, -7.19], [7.24, -5.43], [6.07, -3.45], [5.35, -2.31], [4.34, -1.45], [3.5, -1.12], [2.9, -0.75], [2.3, -0.2], [1.85, 0.35], [1.6, 1.15], [1.75, 3.2], [1.3, 4.94], [1.35, 5.7], [1.05, 6.2], [0.9, 7.24], [0.31, 8.16], [0.06, 10.04], [-1.1, 10.95], [-1.95, 12.17], [-2.82, 16.25], [-3.2, 18], [-1.13, 18.46], [-0.84, 14.53], [-0.38, 12.8], [0.74, 11.67], [1.86, 9.71], [3.75, 6.91], [4.15, 5.99], [5.05, 2.26], [5.3, 0.4], [5.6, -0.25], [6.12, -0.72], [6.99, -1.7], [8.06, -3.82], [8.75, -4.31], [9.24, -5.19], [10.05, -7.46], [10.23, -9.61], [9.64, -12.04], [8.53, -14.86], [6.54, -17.66]]
/** Kyrkön, the church island. */
export const ISLE: P2[] = [[3.6, -0.3], [3.15, 0.02], [2.6, 0.3], [2.3, 0.7], [2.12, 1.2], [2.2, 1.7], [2.36, 2.92], [2.22, 3.96], [1.8, 6.0], [1.85, 6.6], [2.29, 6.7], [2.75, 6.2], [2.95, 4.74], [4.02, 2.15], [4.12, 1.2], [4.08, 0.34], [3.88, -0.25]]
/** A bay the river forgot. */
const BAY: P2[] = [[4.5, -1.6], [4.5, -2.9], [4.9, -4.2], [4.55, -5.6], [3.95, -6.9], [3.72, -7.8]]
const edge = (l: P2[], x: number, z: number) => { let d = 1e9, inside = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const [a, b] = l[i], [c, e] = l[j], k = part((x - a) * (c - a) + (z - b) * (e - b), 0, (c - a) ** 2 + (e - b) ** 2); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) inside = !inside } return inside ? -d : d }
/** How far from a line of points. */
export const off = (l: P2[], x: number, z: number) => { let d = 1e9; for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, e] = l[i], k = part((x - a) * (c - a) + (z - b) * (e - b), 0, (c - a) ** 2 + (e - b) ** 2); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))) } return d }
/** How far outside the river, less than nothing in it. */
export const dry = (x: number, z: number) => Math.min(Math.max(edge(RIVER, x, z), -edge(ISLE, x, z)), off(BAY, x, z) - 0.22)

// ---------- where things are ----------
export const CHURCH: P2 = [3.13, 1.12], YARD: P2 = [7.7, 2.0], MILL: P2 = [9.35, -2.85], HARGA: P2 = [9.5, 10.15], ZOO: P2 = [-9.6, -0.35], BASE: P2 = [-5.7, -2.05], PEAK: P2 = [-8.9, -5.75], HOTEL: P2 = [-6.75, -0.8], STATION: P2 = [0.42, -4.4], CROSS: P2 = [-0.24, -2.5], HOLE: P2 = [4.45, 1.95], STAGE: P2 = [7.9, 5.15]
const SITES: [P2, number, number][] = [[CHURCH, 0.95, 0.82], [[3.0, 2.2], 0.4, 0.8], [YARD, 1.75, 0.66], [STAGE, 0.95, 0.74], [MILL, 1.15, 0.62], [HARGA, 1.0, 1.5], [[7.7, 9.0], 0.75, 0.86], [ZOO, 1.3, 1.62], [BASE, 0.75, 1.02], [PEAK, 0.7, 3.3], [HOTEL, 0.42, 1.12], [STATION, 0.4, 0.62], [CROSS, 0.55, 0.6]]
export const level = (s: P2) => SITES.find(([p]) => p === s)![2]
/** Kåsjöbäcken, from the map. It does the work at the flax mill. */
export const BROOK: P2[] = [[15.9, 0.55], [15.0, 0.55], [13.95, 0.85], [12.78, -0.45], [11.5, -1.5], [10.3, -1.85], [9.35, -1.8], [8.5, -1.98], [7.6, -2.1], [6.9, -1.95]]
/** Down the hill by bicycle: the bends of the show lie at the end. */
export const TRAIL: P2[] = [[-8.55, -5.2], [-8.0, -4.65], [-8.3, -4.1], [-9.0, -3.8], [-8.75, -3.2], [-7.95, -3.35], [-7.25, -3.65], [-6.9, -3.3], [-7.25, -2.98], [-7.3, -2.66], [-6.9, -2.6], [-6.3, -2.35], [-5.75, -2.05]]
/** The gentler way down, from the other lift. */
export const SECOND: P2[] = [[-10.9, -4.5], [-10.2, -4.3], [-9.8, -3.8], [-10.1, -3.1], [-9.5, -2.7], [-8.9, -2.35], [-8.3, -2.0], [-7.7, -1.6], [-6.9, -1.4], [-6.0, -1.3]]
const TRACKS: P2[][] = [SECOND, TRAIL]
/** Toppliften and Sydliften carry bicycles. Västexpressen is waiting for winter. */
export const LIFTS: { from: P2; to: P2; on: boolean }[] = [{ from: [-5.25, -2.7], to: [-8.67, -5.54], on: true }, { from: [-5.55, -1.3], to: [-11.23, -4.66], on: true }, { from: [-8.73, -10.95], to: [-11.4, -5.4], on: false }, { from: [-5.7, -9.39], to: [-7.73, -6.79], on: false }]
/** In summer the ski slopes are green stripes in the forest. */
export const PISTES: P2[][] = [[[-8.69, -6.1], [-7.4, -7.7], [-6.19, -9.42], [-7.03, -10.4], [-8.26, -11.0]], [[-8.82, -6.3], [-8.6, -8.5], [-8.33, -10.9]], [[-8.69, -5.95], [-6.6, -6.55], [-6.0, -7.2], [-6.54, -8.77]], [[-11.34, -5.4], [-10.67, -6.52], [-10.38, -7.95], [-8.87, -11.1]]]
export const piste = (x: number, z: number) => Math.min(...PISTES.map((l) => off(l, x, z)))
export const track = (x: number, z: number) => Math.min(...TRACKS.map((l) => off(l, x, z)))
/** Fields of flax, [x, z, half width, half depth, turn]. */
export const FLAX: [number, number, number, number, number][] = [[10.7, 4.0, 0.9, 0.85, 0.08], [12.7, 4.6, 0.8, 0.85, 0.2], [9.4, -4.75, 0.95, 0.6, 0.35], [12.95, -2.1, 0.8, 0.7, -0.1], [11.6, 8.0, 0.9, 0.6, -0.3], [2.1, -4.3, 0.6, 1.1, 0.05], [0.0, 3.6, 0.5, 0.8, 0.15]]
export const flax = (x: number, z: number) => Math.min(...FLAX.map(([a, b, w, d, r]) => { const c = Math.cos(r), s = Math.sin(r), u = (x - a) * c - (z - b) * s, v = (x - a) * s + (z - b) * c; return Math.max(Math.abs(u) - w, Math.abs(v) - d) }))

/** The ground before anybody built a road. */
function land(x: number, z: number) {
  const m = (metres(x, z) * 2 + metres(x + 0.25, z) + metres(x - 0.25, z) + metres(x, z + 0.25) + metres(x, z - 0.25)) / 6, d = Math.hypot(x, z), shore = dry(x, z)
  let y = Math.max(up(m), 0.46)
  // The hill at Hårga, which is really fifty kilometres down the river.
  { const h = Math.hypot(x - HARGA[0], z - HARGA[1]); y = lerp(1.5, y, ramp(h, 0.95, 2.5)) }
  // The island is the back of an esker: steep to the east, gentle to the west.
  if (edge(ISLE, x, z) < 0) y = 0.42 + 0.36 * ramp(-edge(ISLE, x, z), 0, 0.42)
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + (p === CHURCH ? 0.3 : p === ZOO ? 2 : 0.9)))
  y = lerp(y, Math.min(y, brook(x) + 0.12), 1 - ramp(off(BROOK, x, z), 0.12, 0.42)); y = lerp(brook(x) - 0.06, y, ramp(off(BROOK, x, z), 0.1, 0.34))
  y = lerp(WATER - 0.16, y, ramp(shore, -0.1, shore > 0 && edge(ISLE, x, z) < 0 ? 0.24 : 0.34))
  return Math.min(y, lerp(1.0, 4.5, part(R - d, 0.2, 4.5)))
}
export const WHEEL = 9.5
/** How high the water of the brook is: it comes from the east and drops at the wheel. */
export const brook = (x: number) => lerp(WATER - 0.02, x > WHEEL ? lerp(0.6, 0.95, ramp(x, WHEEL, 15)) : 0.44, ramp(x, 6.9, WHEEL - 1))
export const ways = chart({
  r83: { half: 0.17, line: [[-2.0, -16.6], [-1.71, -14.74], [-1.48, -13.41], [-1.34, -11.97], [-1.58, -9.25], [-0.86, -6.74], [-0.86, -5.74], [-1.25, -2.44], [-2.8, 0.5], [-3.53, 3.06], [-3.45, 3.76], [-2.77, 5.5], [-2.65, 6.1], [-2.86, 7.75], [-4.4, 10.76], [-6.06, 12.97], [-7.6, 15.5]] },
  x700: { half: 0.15, line: [[-1.25, -2.44], [0.05, -2.52], [2.89, -1.71], [4.3, -0.85], [5.75, -0.02], [6.6, -0.02], [8.29, -0.1], [8.96, -0.16], [9.7, 0.45], [10.5, 1.2], [11.8, 1.7], [12.72, 1.56], [13.65, 1.67], [14.29, 2.5], [16.4, 3.34]], lifts: [{ at: [4.85, -0.55], up: 0.42, open: 0.6, slope: 1.3 }] },
  x660: { half: 0.13, line: [[5.95, -0.02], [5.75, 0.6], [5.62, 2.3], [5.72, 5], [5.8, 8], [5.9, 11], [5.9, 13.27], [5.8, 16.2]] },
  x704: { half: 0.13, line: [[8.96, -0.16], [9.9, -0.75], [10.95, -1.8], [11.25, -2.9], [11.2, -3.81], [10.91, -5.97], [11.22, -8.76], [12.01, -9.93], [12.3, -11.2]] },
  x696: { half: 0.13, line: [[-1.55, -9.5], [-3.08, -11.42], [-4.7, -11.87], [-5.64, -11.9], [-7.1, -11.33], [-7.7, -11.28], [-8.87, -11.68], [-12, -11.9]] },
  isle: { half: 0.1, line: [[2.3, -2.0], [2.15, -1.0], [2.52, -0.15], [2.56, 0.5], [2.5, 1.15], [2.72, 2.1]], lifts: [{ at: [2.4, -0.42], up: 0.2, open: 0.35, slope: 0.7 }] },
  strand: { half: 0.1, line: [[2.15, -1.0], [1.36, 0.1], [1.05, 1.12], [1.02, 1.8], [1.15, 3.2], [0.95, 4.95], [0.23, 5.59], [-0.2, 6.3], [-0.66, 7.1], [-0.88, 8.0], [-1.12, 8.95], [-1.4, 9.45], [-1.9, 9.56], [-3.6, 9.4]] },
  kyrkby: { half: 0.11, line: [[1.6, -2.1], [1.45, -2.9], [2.72, -2.95], [3.4, -3.46], [3.5, -5.24], [2.7, -6.3], [1.35, -9.3], [0.95, -11.2], [0.5, -11.75], [-0.4, -12.1], [-1.34, -11.97]], lifts: [{ at: [0.5, -11.6], up: -0.08, open: 0.4, slope: 1.2 }] },
  ojev: { half: 0.11, line: [[-2.3, -0.4], [-2.97, -1.74], [-2.35, -3.6], [-1.9, -5.4], [-1.7, -7], [-1.35, -8.0]] },
  vallmo: { half: 0.11, line: [[-2.45, -0.15], [-3.4, -0.9], [-4.2, -1.0], [-4.89, -1.1], [-5.4, -0.5], [-5.9, 0.0], [-7.0, 0.08]] },
  kalv: { half: 0.09, line: [[9.75, 0.5], [9.5, 1.3], [9.4, 2.1], [9.3, 3.3], [9.0, 4.2], [9.5, 5.1], [9.9, 5.5]] },
  rail: { rail: true, line: [[1.31, -16.6], [1.3, -15], [0.51, -11.4], [0.47, -7.32], [0.1, -4.4], [-0.24, -2.5], [-0.42, -1.0], [-0.66, 2.2], [-0.9, 5.87], [-1.35, 8.4], [-2.49, 11.91], [-3.3, 15.6]], lifts: [{ at: [0.55, -11.7], up: 0.3, open: 0.4, slope: 2.2, over: true }] },
}, land, (x, z, half) => dry(x, z) < half * 0.4 + 0.04)
export const height = (x: number, z: number) => ways.bed(x, z, land(x, z))

const GRID = 0.24, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** Is it open ground here, where hay or grass grows? The rest is forest. */
export const open = (x: number, z: number) => { const y = land(x, z), w = 0.12 * Math.sin(x * 1.7 + z * 0.9) + 0.1 * Math.sin(z * 2.1 - x); return edge(ISLE, x, z) > 0 && y < 1.02 + w && up(metres(x, z)) < 1.3 && Math.hypot(x - HARGA[0], z - HARGA[1]) > 2.5 }
/** The ground in flat facets, and its height as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), tall = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  const tint = (y: number, steep: number, k: number, x: number, z: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)], shore = dry(x, z)
    if (y < WATER - 0.02) return '#5b7f6c'
    if (shore < 0.2 && y < 0.46) return pick('#c9b98a', '#b9b27e', '#a9b377')
    if (flax(x, z) < 0) return pick('#5f8f86', '#6a9a8c', '#59887c')
    if (piste(x, z) < 0.3) return pick('#9cc065', '#a6c96c', '#93b85f')
    if (steep > 1.3 && y > 1) return pick('#7f8a72', '#8a917c', '#6f7f62')
    if (!open(x, z)) return pick('#5c8a4c', '#548246', '#649153')
    // Hay in strips, some of them cut already.
    const s = Math.floor((x * 0.8 + z * 0.35 + 40) / 0.95), t = dice(s, Math.floor((z - x * 0.3 + 40) / 2.4))
    return t < 0.3 ? pick('#d3cf7c', '#dbd584', '#c9c873') : t < 0.62 ? pick('#93c063', '#8bb95d', '#9bc76a') : pick('#a9cc68', '#b2d270', '#a0c562')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), dot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, tall(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue; const q = [dot(i, j), dot(i + 1, j), dot(i, j + 1), dot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, ux = b[0] - a[0], uz = b[2] - a[2], vx = d[0] - a[0], vz = d[2] - a[2], area = uz * vx - ux * vz; if (Math.abs(area) < 1e-5) continue
      const uy = b[1] - a[1], vy = d[1] - a[1]
      c.set(tint((a[1] + b[1] + d[1]) / 3, Math.hypot(uy * vz - uz * vy, ux * vy - uy * vx) / Math.abs(area), dice(i * 2 + tri[1], j), x, z)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 140; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 140) * Math.PI * 2, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, height(x, z), z] }); c.set('#8a6248').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = tall(i, j), b = tall(i + 1, j), d = tall(i, j + 1), e = tall(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
/** A ribbon that lies on the ground as it is drawn: brooks, paths and bicycle tracks. */
export function lay(kit: Kit, root: T.Object3D, ground: (x: number, z: number) => number, paint: Parameters<Kit['mesh']>[2], l: P2[], width: number, over = 0.02, y?: (x: number, z: number) => number) {
  const m = kit.path(root, paint, l, width, { y: 0 }), p = m.geometry.attributes.position; delete m.userData.way
  for (let i = 0; i < p.count; i += 2) { const [a, b, c, d] = [p.getX(i), p.getZ(i), p.getX(i + 1), p.getZ(i + 1)], h = y ? y((a + c) / 2, (b + d) / 2) : over + Math.max(ground(a, b), ground(c, d), ground((a + c) / 2, (b + d) / 2)); p.setY(i, h); p.setY(i + 1, h) }
  m.geometry.computeVertexNormals(); return m
}
export type { Way }

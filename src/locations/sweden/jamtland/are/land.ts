// The ground of Åre: the real Åreskutan, the long lake under ice, and the slopes, lifts, roads and rails where the map has them.
import * as T from 'three'
import { chart, type Way } from '@/locations/norway/buskerud/kongsberg/ways'
import { dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import relief from './relief.json'

export const R = 18
const MID = [63.412, 13.085], KM = 5.5, WIDE = 111.32 * Math.cos((MID[0] * Math.PI) / 180), LENS: P2 = [-0.6, 7.8], FAR = 7, MORE = 0.7
/** The village is so small next to its mountain that it lies under a magnifying glass. Outside it everything is true to the map. */
export const at = ([x, z]: P2): P2 => { const a = x - LENS[0], b = z - LENS[1], r = Math.hypot(a, b), k = r < FAR ? 1 + MORE * (1 - r / FAR) ** 2 : 1; return [LENS[0] + a * k, LENS[1] + b * k] }
const back = (x: number, z: number): P2 => { const a = x - LENS[0], b = z - LENS[1], r = Math.hypot(a, b); if (r >= FAR || r < 1e-6) return [x, z]; let lo = 0, hi = r; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (m * (1 + MORE * (1 - m / FAR) ** 2) > r) hi = m; else lo = m } const k = lo / r; return [LENS[0] + a * k, LENS[1] + b * k] }
export const spot = (lat: number, lon: number): P2 => at([(lon - MID[1]) * WIDE * KM, (MID[0] - lat) * 110.57 * KM])

const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), OFF: P2 = [(MID[1] - relief.lon0) * WIDE, (relief.lat0 - MID[0]) * 110.57]
/** Metres above the sea. */
export function metres(x: number, z: number) {
  const [a, b] = back(x, z), u = (a / KM + OFF[0]) / cell + (cols - 1) / 2, v = (b / KM + OFF[1]) / cell + (rows - 1) / 2, c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), p = Math.min(1, Math.max(0, u - c)), q = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), p), lerp(m(0, 1), m(1, 1), p), q)
}
export const ICE = 0.35
const up = (m: number) => ICE + Math.max(0, m - 371) * 0.0079

/** Åresjön, from the map. */
export const LAKE: P2[] = ([[-13.6, 7.32], [-12.89, 6.15], [-11.7, 5.75], [-10.27, 6.05], [-8.95, 6.05], [-7.7, 6.05], [-6.6, 6.05], [-5.46, 6.5], [-3.9, 7.1], [-3.34, 8.08], [-2.93, 9.21], [-2.07, 9.96], [-0.82, 10.68], [-0.14, 10.83], [0.76, 10.8], [1.43, 11.6], [2.2, 13.1], [2.9, 14.75], [4.63, 15.1], [7.08, 15.75], [9.37, 16.3], [11.23, 17.2], [13.4, 18.2], [12, 22], [5.29, 19.42], [2.52, 17.88], [0.84, 16.66], [-1.07, 14.64], [-3.6, 12.72], [-9.15, 10.56], [-11.82, 10.92], [-13.4, 9.6]] as P2[]).map(at)
/** How far outside a shore, less than nothing out on the ice. */
export const offIce = (x: number, z: number) => { let d = 1e9, inside = false; for (let i = 0, j = LAKE.length - 1; i < LAKE.length; j = i++) { const [a, b] = LAKE[i], [c, e] = LAKE[j], k = part((x - a) * (c - a) + (z - b) * (e - b), 0, (c - a) ** 2 + (e - b) ** 2); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) inside = !inside } return inside ? -d : d }

// ---------- where things are ----------
export const SQUARE = at([-1.95, 7.12]), UPPER = at([1.35, 4.35]), CHURCH = at([-0.74, 8.42]), CABLE = at([-2.75, 5.3]), PEAK: P2 = [2.05, -11.95], CREST: P2 = [-1.52, -9.3], GOAL = at([-5.6, 3.75]), AIR = at([3.35, 9.05]), MINE: P2 = [13.1, 4.6], STATION: P2 = [-3.0, 7.88]
/** The waterfall lies closer than it does in life, but in the right direction: here is its lip, and which way it looks. */
export const FALL = { x: -14.1, z: 1.5, turn: 0.32, top: 2.35, foot: 0.72 }
export const own = (x: number, z: number): P2 => { const a = x - FALL.x, b = z - FALL.z, c = Math.cos(FALL.turn), s = Math.sin(FALL.turn); return [a * c - b * s, a * s + b * c] }
export const out = (u: number, v: number): P2 => { const c = Math.cos(FALL.turn), s = Math.sin(FALL.turn); return [FALL.x + u * c + v * s, FALL.z - u * s + v * c] }
const SITES: [P2, number, number][] = [[SQUARE, 0.5, 0.72], [CHURCH, 0.95, 0.66], [CABLE, 0.5, 1], [GOAL, 0.95, 0.98], [AIR, 1.05, 0.98], [MINE, 1.75, 2.9], [CREST, 0.55, 7.35], [PEAK, 0.72, 8.75], [STATION, 0.35, 0.55]]
export const level = (s: P2) => SITES.find(([p]) => p === s)![2]
/** Where the river leaves the pool below the fall. */
export const BROOK: P2[] = [out(0.1, 1.9), [-13.35, 3.9], [-13.05, 4.7], [-12.95, 5.4], [-12.75, 6.3]]

/** The ground before anybody ploughed a road. */
function land(x: number, z: number) {
  const m = (metres(x, z) * 2 + metres(x + 0.25, z) + metres(x - 0.25, z) + metres(x, z + 0.25) + metres(x, z - 0.25)) / 6, d = Math.hypot(x, z), [u, v] = own(x, z)
  let y = up(m); if (offIce(x, z) > 0.25) y = Math.max(y, 0.44)
  // A shelf of rock for the river to come from, and a pool for it to fall into.
  { const w = 1 - ramp(Math.abs(u), 1.7, 3.1), behind = w * (1 - ramp(-v, 3.2, 5)), front = (1 - ramp(Math.abs(u), 1.25, 2.3)) * (1 - ramp(v, 1.7, 2.6)); if (v < -0.85) y = lerp(y, FALL.top + (Math.abs(u) > 1.45 ? 0.12 : -0.06), behind); else y = lerp(Math.abs(u) > 1.6 ? lerp(y, FALL.top - 0.1, w * (1 - ramp(v, 0.1, 1.3))) : y, FALL.foot, front) }
  { let near = 9, i = 0; for (; i < BROOK.length - 1; i++) { const [a, b] = BROOK[i], [c, e] = BROOK[i + 1], k = part((x - a) * (c - a) + (z - b) * (e - b), 0, (c - a) ** 2 + (e - b) ** 2); near = Math.min(near, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))) } y = lerp(lerp(ICE + 0.02, FALL.foot, ramp(BROOK[4][1] - z, 0, 3)), y, ramp(near, 0.2, 0.75)) }
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + 1))
  y = lerp(ICE - 0.03, y, ramp(offIce(x, z), 0.02, 0.6))
  return Math.min(y, lerp(1.2, 10, part(R - d, 0.2, 5.4)))
}
export const ways = chart({
  // The mountain railway goes over the main road, on a bridge: see sights.ts.
  e14: { half: 0.17, line: ([[-18.4, 5.05], [-17.08, 4.78], [-14.62, 4.35], [-12.19, 4.0], [-9.6, 3.95], [-8.4, 4.55], [-7.17, 4.85], [-5.6, 4.95], [-4.1, 5.35], [-2.6, 6.02], [-1.5, 6.62], [-0.6, 7.42], [0.35, 8.3], [1.2, 9.35], [1.9, 10.4], [2.65, 12.0], [3.95, 13.6], [6.25, 14.75], [9, 15.5], [11.36, 16.1], [14, 17.4]] as P2[]).map(at), lifts: [{ at: at([-1.45, 6.68]), up: -0.07, open: 0.3, slope: 1.2 }] },
  olav: { half: 0.12, line: ([[-3.9, 5.45], [-3.05, 6.45], [-2.3, 7.35], [-1.75, 8.1], [-1.3, 8.95], [-0.6, 9.25], [0.3, 9.25], [1.2, 9.35]] as P2[]).map(at) },
  kurort: { half: 0.12, line: ([[1.2, 9.35], [2.04, 9.6], [2.8, 9.75], [3.9, 9.85]] as P2[]).map(at) },
  tott: { half: 0.12, line: ([[-0.3, 7.7], [0.0, 7.0], [0.55, 6.35], [1.2, 6.3], [1.6, 6.9], [1.7, 7.9], [1.9, 8.8], [2.04, 9.6]] as P2[]).map(at) },
  hill: { half: 0.12, line: ([[1.2, 6.3], [2.2, 5.8], [2.3, 5.1], [1.9, 4.75]] as P2[]).map(at) },
  froa: { half: 0.11, line: [[11.4, 16.2], [11.9, 14.6], [11.8, 13], [12.4, 11], [12.3, 9], [12.9, 7.4], [12.9, 6.1]] },
  rail: { rail: true, line: ([[-19, 6.6], [-17, 6.65], [-15.5, 6.4], [-13.4, 5.4], [-12.2, 5.0], [-10, 5.05], [-7.79, 5.45], [-5.4, 5.85], [-4.1, 6.45], [-3.05, 7.4], [-2.3, 8.6], [-1.75, 9.3], [-0.53, 9.98], [0.7, 10.3], [1.45, 11.05], [2.2, 12.4], [3.0, 13.95], [5.26, 14.9], [8.5, 15.7], [11, 16.7], [13.4, 17.9]] as P2[]).map(at), lifts: [{ at: [-13, 5.25], up: 0.06, open: 0.42, slope: 0.8, over: true }] },
}, land, () => false)
export const height = (x: number, z: number) => { const y = land(x, z), v = own(x, z); return Math.abs(v[0]) < 2.2 && v[1] > -3 && v[1] < 2 ? y : ways.bed(x, z, y) }

/** The slopes, by the names on the map: Störtloppet, Gästrappet, Fjällbacken, Worldcupbacken, Slalombacken, Snobbrännan, Tottbacken, Viksvängen, Rödbranten. */
export const PISTES = Object.fromEntries(Object.entries({
  stort: [[-2.0, -9.3], [-3.05, -8.32], [-3.76, -6.84], [-4.35, -5.76], [-5.4, -4.8], [-5.3, -3], [-6.1, -1.5], [-6.75, 0.3], [-7.15, 2.15], [-7.4, 3.3], [-7.4, 4.0]],
  gast: [[-4.85, -2.2], [-4.75, -0.9], [-4.65, 0.2], [-4.95, 1.4], [-5.4, 2.6], [-5.6, 3.7]],
  fjall: [[-1.5, -8.8], [-0.9, -8], [-0.8, -7.2], [-1.13, -5.64], [-1.4, -3.2], [-1.2, -1.6], [-1.3, -0.4], [-1.9, 0.6], [-2.2, 1.4]],
  slalom: [[-2.2, 1.4], [-2.25, 2.2], [-2.0, 3.1], [-1.95, 4.3], [-2.2, 5.2]],
  world: [[1.2, 1.4], [0.35, 2.4], [0, 3.3], [-1.0, 4.3], [-1.9, 5.4]],
  snobb: [[1.35, 1.2], [1.55, 2.3], [1.75, 2.95]],
  tott: [[7.7, 2.7], [6.6, 3.8], [4.8, 4.2], [3.8, 4.4], [2.7, 4.3]],
  viks: [[7.9, 4.9], [8.8, 6.4], [9.4, 8.4], [9.7, 10], [10.4, 11.8], [10.6, 13]],
  rod: [[-11.5, -8.2], [-11.3, -6.2], [-12, -3.7], [-12.5, -1.9]],
} as Record<string, P2[]>).map(([k, l]) => { const c = new T.CatmullRomCurve3(l.map(at).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); return [k, c.getSpacedPoints(Math.round(c.getLength() / 0.2)).map((v): P2 => [v.x, v.z])] }))
export const LIFTS: Record<string, { from: P2; to: P2; kind: 'chair' | 'gondola' | 'tow' }> = {
  vm8: { from: at([-6.5, 4.2]), to: at([-5.75, -2.4]), kind: 'chair' }, vm6: { from: at([-1.1, 5.55]), to: at([1.15, 1.0]), kind: 'chair' }, sadel: { from: [11.3, 13], to: [8.2, 4.5], kind: 'chair' },
  gondol: { from: [-5.9, -2.75], to: [-2.35, -9.35], kind: 'gondola' }, rod: { from: [-13.1, -1.9], to: [-12, -8.3], kind: 'tow' }, fjall: { from: at([3.0, 4.0]), to: [7.4, 2.25], kind: 'chair' },
}
const all = Object.values(PISTES).flat()
/** How far from the middle of the nearest slope. */
export const slope = (x: number, z: number) => { let d = 99; for (const [a, b] of all) { const e = Math.abs(a - x) + Math.abs(b - z); if (e < d * 1.5) d = Math.min(d, Math.hypot(a - x, b - z)) } return d }

const GRID = 0.27, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The snow in flat facets, and the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), tall = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  const tint = (y: number, steep: number, k: number, x: number, z: number, sun: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)]
    if (steep > 2.1 && y > 3.4) return pick('#7d8296', '#8b8fa3', '#72778c')
    // The wind keeps the edges bare.
    if (y > 4.4 && steep > 0.8 + 0.55 * dice(Math.floor(x * 1.6), Math.floor(z * 1.6)) && k > 0.35) return pick('#a7a9b8', '#9a9dae', '#b8b8c4')
    if (slope(x, z) < 0.42) return pick('#ffffff', '#fdfdff', '#f8faff')
    // Late in the afternoon: the west side has the sun, the east side has the sky.
    if (y > 5.2) return sun > 0.15 ? pick('#fcf6f3', '#fffaf5', '#f9f2ef') : sun > -0.25 ? pick('#f3ecef', '#eee9f1', '#f8f0ee') : pick('#cdd6ec', '#c3cfe8', '#d6ddf0')
    if (y > 3.6) return sun > 0 ? pick('#f1eff4', '#eceaf2', '#f6f3f5') : pick('#d3dcef', '#cad6ec', '#dbe2f1')
    return y < 0.42 ? '#dfe8f4' : pick('#d9e3f1', '#d1ddee', '#e1e9f4')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), dot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, tall(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue; const q = [dot(i, j), dot(i + 1, j), dot(i, j + 1), dot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, ux = b[0] - a[0], uz = b[2] - a[2], vx = d[0] - a[0], vz = d[2] - a[2], area = uz * vx - ux * vz; if (Math.abs(area) < 1e-5) continue
      const uy = b[1] - a[1], vy = d[1] - a[1], nx = (uy * vz - uz * vy) / -area, nz = (ux * vy - uy * vx) / -area
      c.set(tint((a[1] + b[1] + d[1]) / 3, Math.hypot(nx, nz), dice(i * 2 + tri[1], j), x, z, nx * 0.76 - nz * 0.65)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 140; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 140) * Math.PI * 2, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, height(x, z), z] }); c.set('#6f6470').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = tall(i, j), b = tall(i + 1, j), d = tall(i, j + 1), e = tall(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}

/** Ploughed roads with a bank on each side, rails swept clean, and a deck where something passes below. */
export function pave(kit: Kit, root: T.Object3D, ground: (x: number, z: number) => number) {
  const strip = (w: Way, c: string, a: number, b: number, ya: number, yb: number, deep = false, only = false) => {
    const pos: number[] = []; let old: number[][] | undefined
    for (const p of w.dots) { if (only && !p.open) { old = undefined; continue } const side = (s: number, y: number) => { const x = p.x - p.dz * s, z = p.z + p.dx * s; return [x, deep ? (p.open ? p.y - 0.09 : Math.min(p.y - 0.01, ground(x, z) - 0.04)) : p.y + y, z] }, now = [[p.x - p.dz * a, p.y + ya, p.z + p.dx * a], side(b, yb)]; if (old) for (const v of [old[0], now[0], old[1], old[1], now[0], now[1]]) pos.push(...v); old = now }
    if (!pos.length) return; const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(root, g, c)
  }
  ways.all.forEach((w, nr) => {
    for (const p of w.dots) if (!p.open) p.y = Math.max(p.y, ...[-1, -0.5, 0, 0.5, 1].map((s) => ground(p.x - p.dz * w.half * s, p.z + p.dx * w.half * s) + 0.012))
    if (!w.rail) for (const p of w.dots) for (const o of ways.all.slice(0, nr)) if (!o.rail) for (const q of o.dots) if (Math.hypot(q.x - p.x, q.z - p.z) < 0.16) p.y = Math.min(p.y, q.y - 0.006)
    const h = w.half; strip(w, w.rail ? '#8b8794' : '#a7b0c6', h, -h, 0, 0)!.userData.way = { curve: w.curve, width: h * 2 }
    strip(w, '#6f7488', -h - 0.05, h + 0.05, -0.09, -0.09, false, true)
    for (const s of [-1, 1]) { const c = w.rail ? '#cdd8ec' : '#e6edf8'; if (s > 0) strip(w, c, h + 0.06, h, 0, 0, true); else strip(w, c, -h, -h - 0.06, 0, 0, true) }
    if (w.rail) { for (const s of [-0.055, 0.055]) strip(w, '#59607a', s + 0.009, s - 0.009, 0.032, 0.032); w.dots.forEach((p, i) => { if (i % 2) kit.box(root, '#5a4c4e', 0.045, 0.016, 0.2, p.x, p.y, p.z).rotation.y = Math.atan2(-p.dz, p.dx) }) }
  })
}

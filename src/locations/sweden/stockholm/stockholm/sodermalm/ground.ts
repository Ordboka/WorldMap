// The ground of Södermalm, seen from the north: a cliff along the water, hills on top of it, and streets that have to get up there.
// So north is TOWARDS the camera (see `north` in the scene): x runs west, z runs north.
import * as T from 'three'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { laid, quick } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import coast from './coast.json'

/** The island is an oval, `SQ` times as wide as it is deep. `G` is the level of the quays. */
export const R = 14.2, SQ = 1.43, G = 0.26
/** Real place to scene. 13 units to the kilometre around Medborgarplatsen; beyond 700 metres the distances shrink to a little over half, directions stay true. */
export const at = (lat: number, lon: number): P2 => { const x = (lon - 18.0735) * 111.32 * Math.cos((59.315 * Math.PI) / 180), z = (59.315 - lat) * 110.57, km = Math.hypot(x, z) || 1e-9, k = 13 * (km > 0.7 ? (0.7 + (km - 0.7) * 0.55) / km : 1); return [-x * k, -z * k + 2.9] }
/** 1 is the rim. */
export const out = (x: number, z: number) => Math.hypot(x / SQ, z) / R

/** The shores after OpenStreetMap, in units of this scene. The second one is Söder itself. */
const LAND = (coast as number[][][]).map((rings) => rings.map((r) => Array.from({ length: r.length / 2 }, (_, i): P2 => [r[i * 2], r[i * 2 + 1]])))
/** Where a shore crosses a row of the grid. Whoever has an odd number of them ahead is on land: asking the whole shore for each spot takes long. */
const crossings = (p: P2[], z: number) => { const at: number[] = []; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z) at.push(((c - a) * (z - b)) / (d - b) + a) } return at }
const within = (at: number[], x: number) => { let on = false; for (const c of at) if (x < c) on = !on; return on }
const FINE = 0.1, W = Math.ceil((R * SQ + 0.6) / FINE), D = Math.ceil((R + 0.6) / FINE), COLS = 2 * W + 1, ROWS = 2 * D + 1, FAR = 2.4
/** Which land it is (0 is water), and how far it is to the shore, on a fine grid. */
const isle = new Uint8Array(COLS * ROWS), shore = new Float32Array(COLS * ROWS).fill(FAR)
LAND.forEach(([p, ...lakes], n) => { const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; for (let j = Math.max(0, Math.floor(c / FINE) + D); j <= Math.min(ROWS - 1, Math.ceil(d / FINE) + D); j++) { const z = (j - D) * FINE, [own, ...wet] = [p, ...lakes].map((l) => crossings(l, z)); for (let i = Math.max(0, Math.floor(a / FINE) + W); i <= Math.min(COLS - 1, Math.ceil(b / FINE) + W); i++) { const x = (i - W) * FINE; if (within(own, x) && !wet.some((l) => within(l, x))) isle[j * COLS + i] = n + 1 } } })
for (const p of LAND.flat()) p.forEach(([a, b], i) => {
  const [c, d] = p[(i + 1) % p.length]; if (out(a, b) > 0.985 && out(c, d) > 0.985) return // that is the rim, not a shore
  const n = Math.ceil(Math.hypot(c - a, d - b) / 0.08), far = Math.ceil(FAR / FINE)
  for (let k = 0; k < n; k++) { const x = lerp(a, c, k / n), z = lerp(b, d, k / n), u = Math.round(x / FINE) + W, v = Math.round(z / FINE) + D; for (let j = Math.max(0, v - far); j <= Math.min(ROWS - 1, v + far); j++) for (let i = Math.max(0, u - far); i <= Math.min(COLS - 1, u + far); i++) { const q = j * COLS + i, a = (i - W) * FINE - x, b = (j - D) * FINE - z, far = shore[q] + 1e-6; if (a * a + b * b > far * far) continue; const e = Math.hypot(a, b); if (e < shore[q]) shore[q] = e } }
})
for (let k = 0; k < shore.length; k++) if (!isle[k]) shore[k] *= -1
/** How far it is to the water: above zero on land, below zero in the wet. */
export const wet = (x: number, z: number) => { const u = Math.min(COLS - 2, Math.max(0, x / FINE + W)), v = Math.min(ROWS - 2, Math.max(0, z / FINE + D)), i = Math.floor(u), j = Math.floor(v), k = j * COLS + i; return lerp(lerp(shore[k], shore[k + 1], u - i), lerp(shore[k + COLS], shore[k + COLS + 1], u - i), v - j) }
const land = (x: number, z: number) => isle[(Math.min(ROWS - 1, Math.max(0, Math.round(z / FINE) + D))) * COLS + Math.min(COLS - 1, Math.max(0, Math.round(x / FINE) + W))]
export const soder = (x: number, z: number) => land(x, z) === 2

/** The hills: [x, z, how far they reach, metres above the sea]. */
const HILLS: [number, number, number, number][] = [[-3, 6.2, 4, 37], [-6.2, 5.8, 3.4, 36], [-9.2, 5, 3, 37], [-12, 2.5, 2.5, 38], [-15.4, 2.9, 1.7, 34], [-9.9, -0.7, 2.8, 46], [-11.6, -1.9, 2.2, 42], [7.2, 8.6, 3.6, 36], [13, 7.7, 3.1, 53], [17.4, 5.3, 2.9, 42], [14.4, 0.2, 2.9, 40], [10.9, -3.4, 3, 42], [-3, 0, 5, 27]]
/** The hillside where the streets come up from the lock. */
const DIP: [number, number, number][] = [[1.3, 10.2, 2.6], [3.2, 10.4, 1.6]]
/** Level ground for the finds: [x, z, how far, how high, how long the slope]. */
export const SITES: [number, number, number, number, number][] = [
  [-3.9, 5.6, 1.0, 1.72, 0.6], [-2.75, 6.95, 0.4, 1.72, 0.4], [-0.8, 3.45, 0.7, 1.05, 0.5], [-1.3, 7.7, 0.8, 1.62, 0.3], [-12.1, 2.8, 0.95, 1.62, 0.45], [16.6, -0.75, 0.95, 0.62, 0.5], [-15.5, 2.95, 0.75, 1.62, 0.4], [13.3, 7.65, 0.65, 2.45, 0.6], [17.5, 5.3, 0.75, 1.85, 0.7],
  [3.8, 2.1, 1.5, 0.98, 0.7], [10.1, 9.4, 0.85, 0.29, 0.25], [3.7, -4.5, 0.75, 1.0, 0.6], [-10.8, 1.3, 0.85, 1.35, 0.5], [-9.9, -0.7, 0.7, 2.05, 0.9], [-8.45, 7.0, 0.45, 0.27, 0.3], [4.7, 8.45, 0.6, 1.45, 0.5],
]
/** Stadsgården: below the cliff it is flat all the way, also where the quay is wide. */
const QUAY: P2[] = [[-8.6, 6.55], [-8.1, 6.75], [-6.56, 7.3], [-4.56, 8.2], [-3.26, 8.85], [-2, 9.7], [-0.83, 10.25], [0.3, 10.6]]
const level = (m: number) => G + 0.01 + Math.max(0, m - 4) * 0.046
export function hills(x: number, z: number) {
  const d = wet(x, z), n = land(x, z)
  if (n !== 2) return G + (n === 1 ? 0.75 * ramp(d, 0.4, 2.3) * (0.75 + 0.3 * Math.sin(x * 0.8) * Math.cos(z * 0.9 + x * 0.3)) : n === 3 ? 0.3 * ramp(d, 0.3, 1.4) : 0.16 * ramp(d, 0.25, 0.9))
  let m = 20 + 2.5 * Math.sin(x * 0.7 + z * 0.4); for (const [a, b, r, h] of HILLS) m = Math.max(m, h * (1 - 0.75 * ramp(Math.hypot(x - a, z - b) / r, 0.3, 1)))
  for (const [a, b, r] of DIP) m = lerp(6, m, ramp(Math.hypot(x - a, z - b), 0.5, r))
  // To the north a cliff, straight up from the quay. To the south the same hills walk down to the water.
  const north = ramp(z - (x < -6 ? lerp(4.4, 1, ramp(-x, 8, 15)) : x > 12 ? lerp(6.6, 4, ramp(x, 13, 18)) : 6.6), -0.9, 0.6), up = lerp(ramp(d, 0.2, 2.3), ramp(d, 0.78, 1.12), north)
  let y = lerp(G + 0.008, level(m), up)
  if (x > -8.5 && x < 0.2) { const i = Math.max(1, QUAY.findIndex(([a]) => a > x)), [a, b] = QUAY[i - 1], [c, e] = QUAY[i]; y = lerp(y, G + 0.008, ramp(z - lerp(b, e, (x - a) / (c - a)), -0.5, -0.2)) }
  for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  return y
}

const H = 0.13, S = 0.085
/** Streets and rails, after OpenStreetMap. */
export const ways = quick(chart({
  got: { half: H, line: [[2.25, 10], [1.8, 8.09], [1.27, 6.08], [0.76, 4.07], [0.28, 2.54], [-0.39, -0.18], [-0.98, -2.67], [-1.43, -4.49], [-1.94, -6.28], [-2.3, -7.8], [-2.9, -10.6], [-3.59, -11.73], [-4.2, -13.2], [-4.45, -13.85]], lifts: [{ at: [-2.72, -9.7], up: 0.3, open: 0.5, slope: 1.2 }] },
  stads: { half: H, line: [[-19.5, -4.3], [-18.4, -3.95], [-17.4, -3.2], [-17, -2.4], [-17.3, -1.6], [-17.85, -0.7], [-17.8, 0.3], [-17.3, 1.1], [-16.55, 1.55], [-15.23, 1.78], [-14.2, 2.1], [-13.4, 3], [-12.75, 4.2], [-11.85, 5.16], [-10.21, 5.97], [-8.1, 6.75], [-6.56, 7.3], [-4.56, 8.2], [-3.26, 8.85], [-2, 9.7], [-0.83, 10.25], [0.86, 10.7], [2.25, 10.9]] },
  folk: { half: H, line: [[0.1, 1.72], [-1.84, 2.23], [-3.65, 2.62], [-5.58, 3.18], [-7.22, 3.58], [-9.15, 3.68], [-11.3, 3.75], [-12.56, 3.84]] },
  katv: { half: H, line: [[2.1, 9.45], [0.95, 9.5], [0.04, 8.98], [-0.9, 8.6], [-1.88, 8.38], [-3.05, 8.0], [-4.52, 7.38], [-6.2, 6.6], [-7.1, 5.8], [-7.4, 4.8], [-7.45, 3.6], [-7.9, 1.9], [-8.2, 0.2], [-8.5, -1.6], [-8.86, -3.24]] },
  ring: { half: H, line: [[-8.86, -3.24], [-7.07, -4.52], [-5.37, -5.63], [-3.69, -6.36], [-1.99, -6.86], [0.11, -7.11], [1.67, -7.08], [3.63, -6.59], [5.57, -5.77], [7.28, -4.76], [9.07, -3.14], [10.89, -1.33], [11.63, -0.38], [12.68, 1.94], [13.33, 5.49]] },
  horns: { half: H, line: [[2.1, 9.5], [3.72, 9.43], [5.17, 9.26], [6.14, 8.93], [8.07, 8.1], [10.16, 7.08], [12.36, 6], [14.72, 5.07], [17.2, 4.15], [18.85, 3.59], [19.72, 3.3]] },
  malar: { half: H, line: [[2.25, 10.9], [3.95, 11.1], [5.26, 10.9], [7.34, 10.68], [8.74, 10.3], [10.9, 9.88], [12.73, 9.53], [14.37, 8.98], [15.6, 8.55], [16.4, 8.25]] },
  skepps: { half: H, line: [[-0.1, 10.5], [-0.5, 11.9], [-0.75, 12.57], [-1.08, 13.43], [-1.2, 14.1]] },
  skane: { half: S, line: [[-1, -1.94], [-3.49, -1.29], [-6.29, -0.56], [-8.17, -0.05]] },
  aso: { half: S, line: [[-0.35, -0.17], [-2.76, 0.5], [-5.13, 1.1], [-7.48, 1.73], [-9.6, 2.35], [-10.9, 2.3]] },
  // The railway comes over the water from the old town, goes into the cliff, and is not seen again before Tanto.
  north: { rail: true, line: [[4.78, 13.85], [4.58, 13.1], [4.14, 11.71], [3.95, 10.3]], lifts: [{ at: [4.2, 12], up: 0.42, open: 1.9, slope: 0.3, over: true }] },
  south: { rail: true, line: [[14.5, -1.3], [15.3, -1.73], [16.02, -2.65], [16.3, -3.49], [16.6, -4.4], [17.31, -5.5], [17.75, -6.5]], lifts: [{ at: [16.6, -4.4], up: 0.4, open: 1.9, slope: 0.9, over: true }] },
}, hills, (x, z, h) => wet(x, z) < 0.02 + h * 0.2))
export const fresh = laid(ways)
export const height = (x: number, z: number) => (wet(x, z) < 0.02 ? -0.2 : Math.max(G, ways.bed(x, z, hills(x, z))))

const STEP = 0.22, bed = known((x: number, z: number) => Math.max(G - 0.04, ways.bed(x, z, hills(x, z))))
let seen = new Map<number, number>()
const high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = seen.get(k); if (y === undefined) { let x = i * STEP, z = j * STEP; const d = out(x, z); if (d > 0.999) { x *= 0.999 / d; z *= 0.999 / d } seen.set(k, (y = wet(x, z) < 0.08 ? G - 0.04 : bed(x, z))) } return y }
/** The height of the ground as it is drawn: in flat triangles. */
export const ground = (x: number, z: number) => { const i = Math.floor(x / STEP), j = Math.floor(z / STEP), u = x / STEP - i, v = z / STEP - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return wet(x, z) < 0 ? 0 : Math.max(G, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
/** The islands with their straight quays, and the hills on top of them. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  seen = new Map() // a visit asks all its questions again, in the same order
  for (const [line, ...lakes] of LAND) { const s = new T.Shape(line.map(([x, z]) => new T.Vector2(x, -z))); s.holes.push(...lakes.map((l) => new T.Path(l.map(([x, z]) => new T.Vector2(x, -z))))); kit.mesh(p, new T.ExtrudeGeometry(s, { depth: G + 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), '#cbbda4', 0, -0.12, 0) }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), I = Math.ceil((R * SQ) / STEP), J = Math.ceil(R / STEP), spot = (i: number, j: number) => { const x = i * STEP, z = j * STEP, d = Math.max(1, out(x, z) / 0.999); return [x / d, high(i, j), z / d] }
  for (let i = -I; i < I; i++) for (let j = -J; j < J; j++) {
    if (out((i + 0.5) * STEP, (j + 0.5) * STEP) > 1.02) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]]; if (Math.max(...ys) < G + 0.002 || Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])) < 1e-5) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / STEP, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
}
/** How far it is to the edge of the nearest street or railway. */
const near = new Float32Array(COLS * ROWS).fill(1.2)
for (const w of ways.all) for (const q of w.dots) { const u = Math.round(q.x / FINE) + W, v = Math.round(q.z / FINE) + D; for (let j = Math.max(0, v - 14); j <= Math.min(ROWS - 1, v + 14); j++) for (let i = Math.max(0, u - 14); i <= Math.min(COLS - 1, u + 14); i++) { const e = Math.hypot((i - W) * FINE - q.x, (j - D) * FINE - q.z) - w.half, k = j * COLS + i; if (e < near[k]) near[k] = e } }
export const street = (x: number, z: number) => near[Math.min(ROWS - 1, Math.max(0, Math.round(z / FINE) + D)) * COLS + Math.min(COLS - 1, Math.max(0, Math.round(x / FINE) + W))]

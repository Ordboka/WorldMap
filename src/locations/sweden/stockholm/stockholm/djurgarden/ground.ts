// The ground of Djurgården: a long green island with one real hill, and water all the way round. North is away from the camera.
// `start()` lays it, once for every visit. Everything that is asked about it goes through `known`.
import * as T from 'three'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart, type Ways } from '@/locations/norway/buskerud/kongsberg/ways'
import coast from './coast.json'

/** The island is an oval, `SQ` times as wide as it is deep. `G` is the level of the quays. */
export const R = 15.2, SQ = 1.42, G = 0.26
/** Real place to scene. 15 units to the kilometre around Skansen; beyond 700 metres the distances shrink, directions stay true. */
export const at = (lat: number, lon: number): P2 => { const x = (lon - 18.1025) * 56.78, z = (59.3255 - lat) * 110.57, km = Math.hypot(x, z) || 1e-9, k = 15 * (km > 0.7 ? (0.7 + (km - 0.7) * 0.42) / km : 1); return [x * k - 5.5, z * k + 0.8] }
/** 1 is the rim. */
export const out = (x: number, z: number) => Math.hypot(x / SQ, z) / R

/** The shores after OpenStreetMap, in units of this scene: the town in the north, Djurgården, Skeppsholmen, Kastellholmen, Beckholmen, an islet, and the far shore in the south. The canal and the water under the bridge are wider than they are. */
const LAND = (coast as number[][][]).map((rings) => rings.map((r) => Array.from({ length: r.length / 2 }, (_, i): P2 => [r[i * 2], r[i * 2 + 1]])))
const inside = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
const FINE = 0.1, W = Math.ceil((R * SQ + 0.6) / FINE), D = Math.ceil((R + 0.6) / FINE), COLS = 2 * W + 1, ROWS = 2 * D + 1, FAR = 2.4
const clamp = (v: number, most: number) => Math.min(most, Math.max(0, v)), cell = (x: number, z: number) => clamp(Math.round(z / FINE) + D, ROWS - 1) * COLS + clamp(Math.round(x / FINE) + W, COLS - 1)
let grid: { isle: Uint8Array; shore: Float32Array } | undefined
/** Which land it is (0 is water), and how far it is to the shore, on a fine grid. Only made when somebody has to work it out. */
function chartered() {
  if (grid) return grid
  const isle = new Uint8Array(COLS * ROWS), shore = new Float32Array(COLS * ROWS).fill(FAR)
  LAND.forEach(([p], n) => { const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; for (let j = Math.max(0, Math.floor(c / FINE) + D); j <= Math.min(ROWS - 1, Math.ceil(d / FINE) + D); j++) for (let i = Math.max(0, Math.floor(a / FINE) + W); i <= Math.min(COLS - 1, Math.ceil(b / FINE) + W); i++) if (inside(p, (i - W) * FINE, (j - D) * FINE)) isle[j * COLS + i] = n + 1 })
  for (const p of LAND.flat()) p.forEach(([a, b], i) => {
    const [c, d] = p[(i + 1) % p.length]; if (out(a, b) > 0.985 && out(c, d) > 0.985) return // that is the rim, not a shore
    const n = Math.ceil(Math.hypot(c - a, d - b) / 0.08), far = Math.ceil(FAR / FINE)
    for (let k = 0; k < n; k++) { const x = lerp(a, c, k / n), z = lerp(b, d, k / n), u = Math.round(x / FINE) + W, v = Math.round(z / FINE) + D; for (let j = Math.max(0, v - far); j <= Math.min(ROWS - 1, v + far); j++) for (let i = Math.max(0, u - far); i <= Math.min(COLS - 1, u + far); i++) { const dx = (i - W) * FINE - x, dz = (j - D) * FINE - z, q = j * COLS + i; if (dx * dx + dz * dz < shore[q] * shore[q]) shore[q] = Math.hypot(dx, dz) } }
  })
  for (let k = 0; k < shore.length; k++) if (!isle[k]) shore[k] *= -1
  return (grid = { isle, shore })
}
const wet0 = (x: number, z: number) => { const { shore } = chartered(), u = Math.min(COLS - 2, Math.max(0, x / FINE + W)), v = Math.min(ROWS - 2, Math.max(0, z / FINE + D)), i = Math.floor(u), j = Math.floor(v), k = j * COLS + i; return lerp(lerp(shore[k], shore[k + 1], u - i), lerp(shore[k + COLS], shore[k + COLS + 1], u - i), v - j) }
/** How far it is to the water: above zero on land, below zero in the wet. */
export const wet = known(wet0)
/** Which land this is: 2 is Djurgården. */
export const land = known((x: number, z: number): number => chartered().isle[cell(x, z)])

/** The hills: [x, z, how far they reach, metres above the sea]. The first ones are Skansen. */
const HILLS: [number, number, number, number][] = [[-0.9, -2.1, 3, 45], [-3.4, -0.3, 3.4, 40], [-5.6, 0.1, 2.6, 33], [-2, 1.4, 2.4, 34], [3.9, 7.9, 1.8, 15], [7.8, 1, 3.6, 21], [2.2, 0.4, 2.8, 24], [12.9, 1.3, 2.4, 19], [17.4, 3.9, 2, 20], [8.6, 5, 2, 15], [-18.2, 0.8, 1.6, 16], [-15.5, 5.3, 0.9, 14], [-7.4, 8.4, 1.8, 13]]
/** Level ground for the finds: [x, z, how far, how high, how long the slope]. */
export const SITES: [number, number, number, number, number][] = [
  [-12.85, -5.1, 1.1, 0.32, 0.4], [-14.5, -3.4, 1.3, 0.3, 0.3], [-15, -5.55, 0.8, 0.3, 0.2], [-9.5, -1.95, 0.6, 0.42, 0.4], [-10.9, 1.75, 0.55, 0.32, 0.3], [-10.8, 4.3, 1.9, 0.3, 0.3], [-8.4, 1.0, 0.65, 0.62, 0.4], [-7.3, 2.1, 0.7, 0.55, 0.4], [-5.7, 0.35, 1.1, 1.45, 0.6], [-4.3, 2.75, 0.7, 0.7, 0.5], [-3.4, -0.5, 0.95, 1.8, 0.6], [-1.6, 1.5, 0.7, 1.35, 0.6],
  [-1.4, 5.45, 0.9, 0.4, 0.3], [5.9, -4.2, 0.95, 0.42, 0.4], [3.1, -2.4, 0.85, 0.75, 0.6], [7.7, 1.0, 0.8, 0.95, 0.6], [10.6, 1.6, 0.9, 0.75, 0.5], [14.2, 1.0, 1.0, 0.29, 1.3], [17.4, 3.9, 0.9, 0.8, 0.5], [4.0, 7.9, 0.75, 0.62, 0.4], [6.3, 6.2, 0.6, 0.5, 0.4], [2.2, 4.45, 0.45, 0.4, 0.3],
]
const level = (m: number) => G + 0.01 + Math.max(0, m - 4) * 0.046
function hills0(x: number, z: number) {
  const d = wet0(x, z), n = chartered().isle[cell(x, z)]
  if (n === 1) return G + 0.01 + 0.45 * ramp(d, 0.7, 3) * (0.7 + 0.35 * Math.sin(x * 0.7) * Math.cos(z * 0.8 + x * 0.3))
  if (n === 7) return G + 0.01 + 0.28 * ramp(d, 0.3, 1.6)
  let m = n === 2 ? 7 + 2.5 * Math.sin(x * 0.7 + z * 0.4) : 5; for (const [a, b, r, h] of HILLS) m = Math.max(m, h * (1 - 0.8 * ramp(Math.hypot(x - a, z - b) / r, 0.25, 1)))
  let y = lerp(G + 0.008, level(m), ramp(d, 0.15, 1.5))
  for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  return y
}
const hills = known(hills0)

const H = 0.13, S = 0.085
/** Streets, after OpenStreetMap. The tram has its rails in the first two. */
const lay = () => chart({
  strand: { half: 0.16, line: [[-19.5, -6.68], [-18.2, -6.85], [-16.6, -7.3], [-14.6, -8.15], [-12.9, -8.85], [-12.35, -9.05], [-10.9, -9.25], [-9.3, -9.95], [-8, -10.3], [-5, -10.5], [-1.6, -10.4], [1.5, -9.9], [4.4, -8.95], [6.2, -8.3], [7.8, -7.6], [9.5, -6.5], [10.9, -5.15]] },
  djur: { half: 0.16, line: [[-12.35, -9.05], [-12.35, -8.4], [-12.3, -7.3], [-11.65, -5.9], [-10.75, -4.1], [-10.45, -3.1], [-10.75, -1.6], [-10.7, -0.4], [-10.2, 1.0], [-9.6, 2.15], [-8.75, 2.95], [-6.5, 3.75], [-4.7, 4.35], [-2.2, 4.75], [-0.3, 4.6], [0.8, 4.05], [1.5, 3.3], [2.5, 3.35], [4.1, 3.9], [5.2, 3.5], [6.1, 3.15], [7.5, 3.7], [8.6, 3.95], [9.6, 3.2], [10.7, 2.9], [12.1, 3.1], [13.2, 3.2], [14.1, 3.45], [15.4, 2.95], [16.2, 2.85]], lifts: [{ at: [-12.33, -7.95], up: 0.1, open: 0.5, slope: 0.4, over: true }] },
  narva: { half: H, line: [[-12.35, -9.05], [-12.25, -10.3], [-12.5, -12.3]] },
  loop: { half: 0.1, line: [[3.2, 3.6], [3.5, 4.4], [3.1, 5.05], [2.2, 5.3], [1.35, 5.1], [0.9, 4.5], [0.7, 4.15]] },
  manil: { half: H, line: [[12.1, 3.1], [12.0, 1.2], [11.6, -0.9], [11.15, -2.6], [10.95, -4], [10.9, -5.15]], lifts: [{ at: [10.95, -4.25], up: 0.12, open: 0.45, slope: 0.4, over: true }] },
  rosen: { half: 0.1, line: [[-10.5, -3.4], [-9.2, -3.75], [-7.9, -4.05], [-5.5, -4.75], [-3.1, -5.35], [-1.6, -5.2], [-0.1, -4.95], [1, -5.2], [2.7, -5.7], [3.9, -5], [4.45, -3.7], [5.2, -2.75], [6.3, -2.75], [7.6, -2.9], [8.9, -1.1], [10.2, -0.5], [11.7, -0.5]] },
  valm: { half: S, line: [[5.2, -2.75], [5.8, -1.1], [5.6, 1.4], [5.9, 3.2]] },
  eugen: { half: S, line: [[4.4, 3.8], [4.9, 4.9], [4.6, 5.9], [4.25, 6.9]] },
  gate: { half: S, line: [[-9.6, 2.1], [-10.6, 2.55], [-11.6, 2.9], [-12.05, 3.05]] },
  beck: { half: S, line: [[-6.7, 3.7], [-6.35, 4.8], [-6.2, 5.9], [-6.3, 7.3], [-6.7, 8.1]] },
  skepps: { half: S, line: [[-19.9, -3.3], [-18.9, -1.9], [-17.8, -0.2], [-16.9, 1.8], [-16.72, 3.2], [-16.3, 4.4], [-15.9, 5.0]] },
}, hills, known((x: number, z: number, h: number) => wet0(x, z) < 0.02 + h * 0.2))
export let ways: Ways
const memo = new Map<number, number>()
let near: Float32Array | undefined
/** Lays the streets. First thing in `build`. */
export function start() { memo.clear(); near = undefined; ways = lay() }

const STEP = 0.22
const high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = memo.get(k); if (y === undefined) { let x = i * STEP, z = j * STEP; const d = out(x, z); if (d > 0.999) { x *= 0.999 / d; z *= 0.999 / d } memo.set(k, (y = wet0(x, z) < 0.08 ? G - 0.04 : Math.max(G - 0.04, ways.bed(x, z, hills0(x, z))))) } return y }
const corner = known(high)
const ground0 = (x: number, z: number) => { const i = Math.floor(x / STEP), j = Math.floor(z / STEP), u = x / STEP - i, v = z / STEP - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return wet0(x, z) < 0 ? 0 : Math.max(G, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
/** The height of the ground as it is drawn: in flat triangles. */
export const ground = known(ground0)
/** The islands with their straight quays, and the hills on top of them. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  for (const [line, ...lakes] of LAND) { const s = new T.Shape(line.map(([x, z]) => new T.Vector2(x, -z))); s.holes.push(...lakes.map((l) => new T.Path(l.map(([x, z]) => new T.Vector2(x, -z))))); kit.mesh(p, new T.ExtrudeGeometry(s, { depth: G + 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), '#cbbda4', 0, -0.12, 0) }
  const seen = new Map<number, number>(), at2 = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = seen.get(k); if (y === undefined) seen.set(k, (y = corner(i, j))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), I = Math.ceil((R * SQ) / STEP), J = Math.ceil(R / STEP), spot = (i: number, j: number) => { const x = i * STEP, z = j * STEP, d = Math.max(1, out(x, z) / 0.999); return [x / d, at2(i, j), z / d] }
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
const street0 = (x: number, z: number) => {
  if (!near) { near = new Float32Array(COLS * ROWS).fill(1.2); for (const w of ways.all) for (const q of w.dots) { const u = Math.round(q.x / FINE) + W, v = Math.round(q.z / FINE) + D; for (let j = Math.max(0, v - 14); j <= Math.min(ROWS - 1, v + 14); j++) for (let i = Math.max(0, u - 14); i <= Math.min(COLS - 1, u + 14); i++) { const e = Math.hypot((i - W) * FINE - q.x, (j - D) * FINE - q.z) - w.half, k = j * COLS + i; if (e < near[k]) near[k] = e } } }
  return near[cell(x, z)]
}
/** How far it is to the edge of the nearest street. */
export const street = known(street0)
/** Does something of `w` by `d`, turned by `turn`, fit here? Gives the lowest and the highest ground under it in one number, or -1. */
export const plot = known((x: number, z: number, w: number, d: number, turn: number, most: number): number => {
  if (out(x, z) > 0.96 || wet0(x, z) < 0.14) return -1
  const c = Math.cos(turn), s = Math.sin(turn), nu = Math.ceil(w / FINE), nv = Math.ceil(d / FINE); let low = 9, high = -9
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu - 0.5) * w, v = (j / nv - 0.5) * d, a = x + u * c + v * s, b = z - u * s + v * c; if (wet0(a, b) < 0.14 || street0(a, b) < 0.06 || out(a, b) > 0.965) return -1; const y = ground0(a, b); low = Math.min(low, y); high = Math.max(high, y) }
  return high - low > most ? -1 : Math.round(low * 1000) + high / 10
})

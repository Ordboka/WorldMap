// The ground of Enskede: fields that became gardens, pine hills, and the ridge with the cemetery. North is away from the camera.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart, type Ways } from '@/locations/norway/buskerud/kongsberg/ways'

export const R = 15.8, G = 0.3
/** Real place to scene. 7.4 units to the kilometre around the church; beyond 1.2 km the distances shrink to less than half, directions stay true. */
export const at = (lat: number, lon: number): P2 => { const x = (lon - 18.084) * 111.32 * Math.cos((59.283 * Math.PI) / 180), z = (59.283 - lat) * 110.57, km = Math.hypot(x, z) || 1e-9, k = 7.4 * (km > 1.2 ? (1.2 + (km - 1.2) * 0.42) / km : 1); return [x * k, z * k] }
/** 1 is the rim. */
export const out = (x: number, z: number) => Math.hypot(x, z) / R

/** Water: [x, z, half the width]. Årstaviken and the canal below Söder, Hammarby sjö, and Sicklasjön behind the ski hill. */
const BROOKS: [number, number, number][][] = [
  [[-10.6, -13.4, 0.9], [-8.4, -13.2, 0.75], [-6, -13, 0.65], [-4, -12.75, 0.5], [-2, -12.5, 0.3], [-0.6, -12.45, 0.24], [1.2, -12.8, 0.24], [3.2, -13.25, 0.28], [4.8, -13.1, 0.6], [6.4, -12.7, 0.9], [8, -12.9, 1], [9.4, -13.4, 0.9]],
  [[10.1, -9.7, 0.3], [11.2, -9.4, 0.38], [12.4, -9.1, 0.34]],
]
/** How far it is to the water: below zero in the wet. */
export function wet(x: number, z: number) {
  if (z > -7.5 || (x > 9.6 && z > -8.4)) return 2
  let d = 2
  for (const line of BROOKS) for (let i = 1; i < line.length; i++) { const [a, b, r] = line[i - 1], [c, e, s] = line[i], u = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - lerp(a, c, u), z - lerp(b, e, u)) - lerp(r, s, u)) }
  return d
}
/** [x, z, how far, how high]. The ski hill, the grove of elms, the woods of Årsta and Nacka, the knoll with the church. */
const HILLS: [number, number, number, number][] = [[7.6, -9.5, 1.75, 1.5], [5.75, 5.75, 0.95, 0.5], [-7.4, -11, 2.4, 0.5], [-11, -5.2, 2.2, 0.4], [-1.05, -1.35, 0.9, 0.16], [13.2, -3.4, 2.4, 0.5], [12.6, 1.2, 2.2, 0.35], [5.4, -10.3, 1.1, 0.36], [-9.6, 9.6, 3, 0.4], [8.6, 9.8, 2.6, 0.3], [-3.6, 9.6, 1.8, 0.22], [5.8, -2.6, 1.9, 0.26]]
/** Level ground for the finds: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [
  [0.2, -6.4, 1.25, 0.34, 0.4], [-0.34, -8.75, 0.9, 0.34, 0.3], [-0.5, -7.75, 0.7, 0.34, 0.3], [-3.15, -6.05, 1.5, 0.34, 0.5], [-9.5, -8.4, 1.25, 0.45, 0.6], [11.3, -5.8, 1.05, 0.42, 0.5], [-1.75, 0.55, 1.0, 0.36, 0.4], [1.0, 0.9, 0.7, 0.36, 0.3], [-8.5, 1.5, 1.05, 0.36, 0.4],
  [1.75, 14, 1.4, 0.34, 0.3], [-1.75, 13.95, 0.85, 0.34, 0.3], [8.1, 7.3, 0.85, 0.42, 0.5], [8.5, 4.45, 0.9, 0.38, 0.5], [7.35, 5.55, 0.75, 0.36, 0.3], [-0.6, -4.95, 0.6, 0.34, 0.3], [4.6, -10.85, 1, 0.4, 0.4], [6.2, 9.5, 0.5, 0.4, 0.5],
]
function hills(x: number, z: number) {
  let y = G + 0.05 + 0.035 * Math.sin(x * 0.8 + 1) * Math.cos(z * 0.7)
  for (const [a, b, r, h] of HILLS) { const d = Math.hypot(x - a, z - b) / r; if (d < 1) y = Math.max(y, y + h * (1 - ramp(d, 0.12, 1))) }
  for (const [a, b, r, h, soft] of SITES) { const d = Math.hypot(x - a, z - b); if (d < r + soft) y = lerp(h, y, ramp(d, r, r + soft)) }
  return lerp(G, y, ramp(wet(x, z), 0.1, 0.9))
}

const S = 0.085, over = (x: number, z: number, open = 0.45, up = 0.53, slope = 1.5) => ({ at: [x, z] as P2, up, open, slope, over: true })
/** Roads and the metro, after OpenStreetMap. A street that ends on another comes after it. */
const plan = () => chart({
  nynas: { half: 0.16, line: [[-3.1, -15.4], [-2.85, -13.6], [-2.35, -12.3], [-1.35, -11.55], [-0.35, -10.95], [0.5, -10], [1.05, -8.7], [1.6, -6.5], [2.05, -3.2], [2.6, -0.35], [3.2, 2.9], [3.75, 6.2], [4, 9], [4.35, 11.2], [4.6, 15.1]] },
  socken: { half: 0.12, line: [[-15.3, -2.3], [-11.8, -1.95], [-9, -0.75], [-5.8, 0.2], [-3, 1.75], [0, 2.75], [3.2, 2.95], [5.1, 2.72], [8, 2.6], [11, 3], [15.2, 3.7]] },
  orby: { half: 0.14, line: [[-15.1, 2.2], [-12.6, 4.5], [-9.6, 7.4], [-6.9, 10.1], [-4.9, 11.7], [-2.6, 12.35], [-0.5, 12.5], [1.6, 12.4], [4.4, 11.9], [8.8, 11.35], [12.3, 9.2]] },
  hudd: { half: 0.14, line: [[-9.4, -12], [-11, -8], [-12, -4.6], [-12.1, -1.9], [-12.7, 0.6], [-14.6, 3.6]] },
  johan: { half: 0.11, line: [[-11, -7], [-8, -7.05], [-6.9, -7.6], [-5, -9.05], [-3.2, -10.2], [-1.9, -10.75], [-0.3, -10.9]] },
  hamv: { half: 0.12, line: [[-0.35, -10.95], [1.6, -11.25], [3.8, -11.85], [6.2, -11.35], [8.6, -11.1], [10.6, -11.4]] },
  enske: { half: S, line: [[1.95, -4], [0.6, -4.05], [-1.1, -3.45], [-3.6, -2], [-4.5, -0.8], [-4.75, 0.7]] },
  arena: { half: S, line: [[-5, -9], [-4.3, -8.2], [-4.75, -5.6], [-3.6, -4.45], [-1.2, -4.2], [0.6, -4.05]] },
  stockholmsv: { half: 0.075, line: [[1.2, -3.95], [0.55, -2.4], [-0.25, -1.2], [-0.55, 0], [-0.6, 1.2], [-1.2, 2.45]] },
  margareta: { half: 0.07, line: [[-3.6, -2], [-2.9, -0.9], [-1.9, -0.45], [-0.55, -0.1], [0.9, -0.05], [2.6, -0.35]] },
  bjork: { half: 0.07, line: [[-0.25, -1.2], [0.8, -1.5], [2.3, -1.9]] },
  olaus: { half: S, line: [[1.15, -8.4], [2.4, -8.6], [4.2, -7.1], [6.4, -6.5], [8.6, -5.6], [9.3, -4.2], [9.2, -2], [9.6, 0.6], [11, 3]] },
  tall: { half: 0.075, line: [[3.75, 7.9], [2.2, 7.3], [0.6, 7], [-1.2, 7.6], [-2.4, 9], [-2.5, 10.8], [-2.6, 12.35]] },
  bord: { half: 0.075, line: [[-4.75, 0.7], [-4.9, 2.6], [-5.2, 4.6], [-6, 6.4], [-7.8, 7.3], [-9.4, 7.5]] },
  farsta: { rail: true, half: 0.15, line: [[-1.9, -15.6], [-1.65, -13.6], [-1.4, -11.9], [-1.15, -10.9], [-0.72, -10.35], [0.4, -9.95], [1.7, -9.63], [2.76, -9.04], [3.15, -8.3], [3.05, -5.7], [3.1, -3.43], [3.55, -1.5], [4.5, 1.4], [4.8, 2.8], [4.75, 4.4], [4.3, 5.9], [3.1, 7.4], [1.48, 8.76], [0.2, 9.5], [-0.45, 10.3], [-0.55, 11.2], [-0.4, 12.6], [-0.3, 14.5]],
    lifts: [over(-0.5, -10.4, 1.7, 0.42, 1.6), over(2.62, -9.1, 0.6, 0.1, 0.8), over(4.8, 2.75, 0.3, 0.42, 1.4), over(3.85, 6.55, 0.45, 0.42, 1.5), over(1.9, 8.4, 0.05, 0, 0.1), over(-0.45, 12.45, 0.3, 0.42, 1.1)] },
  hagsatra: { rail: true, half: 0.15, line: [[-1.1, -10.85], [-1.25, -10.05], [-2, -9.2], [-3.2, -8.75], [-5, -7.75], [-5.9, -6.6], [-5.95, -5.3], [-5.3, -3.6], [-5.3, -2], [-6.1, -0.2], [-6.35, 1.4], [-6.4, 3.15], [-6.75, 4], [-8, 5.2], [-9, 5.55], [-10, 6.1], [-10.9, 8], [-11.6, 10.3]],
    lifts: [over(-1.1, -10.75, 0.55, 0.42, 1.5), over(-4.5, -8.05, 0.55, 0.42, 1.3), over(-6.1, -0.1, 0.4, 0.42, 1.4), over(-10.25, 6.7, 0.5, 0.42, 1.4)] },
  skarpnack: { rail: true, half: 0.15, line: [[2.55, -9.3], [3.6, -8.85], [6, -8.1], [8.2, -7.5], [9.35, -6.8], [9.95, -5.9], [10.3, -4.7], [10.6, -0.8], [11.5, 1.2], [13, 3.3], [13.6, 5.8], [13.2, 8.4]],
    lifts: [over(2.6, -9.25, 0.5, 0.14, 1.2), over(12.9, 3.25, 0.4, 0.42, 1.5)] },
}, hills, (x, z, h) => wet(x, z) < 0.02 + h * 0.2)

const STEP = 0.24, N = Math.ceil(R / STEP) + 1, ROW = 2 * N + 1, FINE = 0.12, M = Math.ceil(R / FINE) + 1, COL = 2 * M + 1
/** Everything about the ground that is asked thousands of times, worked out the first time somebody comes here. */
function survey() {
  const ways = plan(), high = new Float32Array(ROW * ROW), road = new Float32Array(COL * COL).fill(1.4), bed = new Float32Array(ROW * ROW).fill(99), to = new Float32Array(ROW * ROW)
  for (const w of ways.all) for (const q of w.dots) {
    const u = Math.round(q.x / FINE) + M, v = Math.round(q.z / FINE) + M
    for (let j = Math.max(0, v - 12); j <= Math.min(COL - 1, v + 12); j++) for (let i = Math.max(0, u - 12); i <= Math.min(COL - 1, u + 12); i++) { const e = Math.hypot((i - M) * FINE - q.x, (j - M) * FINE - q.z) - w.half, k = j * COL + i; if (e < road[k]) road[k] = e }
    if (q.open) continue
    const a = Math.round(q.x / STEP) + N, b = Math.round(q.z / STEP) + N
    for (let j = Math.max(0, b - 5); j <= Math.min(ROW - 1, b + 5); j++) for (let i = Math.max(0, a - 5); i <= Math.min(ROW - 1, a + 5); i++) { const e = Math.hypot((i - N) * STEP - q.x, (j - N) * STEP - q.z) - w.half, k = j * ROW + i; if (e < bed[k]) { bed[k] = e; to[k] = q.y } }
  }
  for (let j = 0; j < ROW; j++) for (let i = 0; i < ROW; i++) { let x = (i - N) * STEP, z = (j - N) * STEP; const d = out(x, z), k = j * ROW + i; if (d > 1.1) continue; if (d > 0.999) { x *= 0.999 / d; z *= 0.999 / d } high[k] = wet(x, z) < 0.06 ? -0.12 : Math.max(G - 0.04, lerp(to[k] - 0.05, hills(x, z), ramp(bed[k], 0.3, 0.95))) }
  return { ways, high, road }
}
let land: ReturnType<typeof survey> | undefined
const get = () => (land ??= survey())
export const ways = (): Ways => get().ways
const point = (i: number, j: number) => get().high[Math.min(ROW - 1, Math.max(0, j + N)) * ROW + Math.min(ROW - 1, Math.max(0, i + N))]
/** The height of the ground as it is drawn: in flat triangles. */
export function ground(x: number, z: number) {
  const i = Math.floor(x / STEP), j = Math.floor(z / STEP), u = x / STEP - i, v = z / STEP - j, a = point(i, j), b = point(i + 1, j), d = point(i, j + 1), e = point(i + 1, j + 1)
  return Math.max(0, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v)
}
/** How far it is to the edge of the nearest road or railway. */
export const street = (x: number, z: number) => get().road[Math.min(COL - 1, Math.max(0, Math.round(z / FINE) + M)) * COL + Math.min(COL - 1, Math.max(0, Math.round(x / FINE) + M))]
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const x = i * STEP, z = j * STEP, d = Math.max(1, out(x, z) / 0.999); return [x / d, point(i, j), z / d] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (out((i + 0.5) * STEP, (j + 0.5) * STEP) > 1.02) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]]; if (Math.max(...ys) < 0 || Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])) < 1e-5) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / STEP, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
}

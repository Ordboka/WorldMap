// The ground of Lund: a small old town, a ring of streets round it, and a tram line that runs from the station up the long slope to the laboratories.
import * as T from 'three'
import type { Kit, P2, P3 } from '@/engine/kit'
import { chart, type Way } from '@/locations/norway/buskerud/kongsberg/ways'

export const R = 17, G = 0
/** Away from the camera is this bearing: from the south-west over the town and up to Brunnshög. */
export const AWAY = 40
/** Real places on the island: directions are true, and distances shrink the further out one gets. */
const CENTER = [55.705, 13.1945], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.5, WIDE = 7
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, f = WIDE * Math.log(1 + r / NEAR), k = (f < 10 ? f : 10 + (f - 10) * 0.52) / r; return [x * k, z * k] }

/** The church stands as churches do, with its choir to the east, which from here is away to the right. */
export const EASTWARD = 0.7
export const CHURCH: P2 = [0.62, 1.05], CLOCK: P2 = [-0.4, 2.15], CRYPT: P2 = [1.42, 2.0]
/** Where the other finds are. */
export const UNI: P2 = [-1.45, -0.72], QUARTER: P2 = [-1.12, 0.1], KULTUREN: P2 = [2.45, -1.15], CARNIVAL: P2 = [1.25, 4.05], RING: P2 = [0.75, -13.55], MILK: P2 = [5.75, 8.35], HEART: P2 = [-2.2, -6.05], TOOTH: P2 = [2.45, -8.95]
export const ground = (_x = 0, _z = 0) => G

const lift = (at: P2, up: number, open: number, slope: number, over = true) => ({ at, up, open, slope, over })
export const ways = chart({
  // First the motorway, because nobody turns off one of those at a level crossing.
  e22: { half: 0.18, line: [[3.0, 17.2], [5.0, 14], [7.6, 10.4], [9.3, 6.4], [10.1, 2.4], [9.95, -1.4], [8.9, -4.8], [7.1, -7.4], [5.1, -9.3], [3.0, -10.55], [1.0, -11.35], [-0.6, -12.35], [-1.35, -13.6], [-1.6, -15], [-1.7, -17.2]], lifts: [lift([10, -2.2], 0.5, 0.75, 2), lift([6.25, -8.3], 0.5, 0.75, 1.9), lift([2.75, -10.65], 0.5, 0.95, 1.9)] },
  kyrko: { half: 0.2, line: [[-3.35, -3.25], [-3.05, -1.9], [-2.65, -0.4], [-2.05, 1.1], [-1.4, 2.3], [-0.55, 3.4], [0.05, 4.4], [0.7, 5.25], [1.3, 5.85]] },
  biskop: { half: 0.205, line: [[-5.9, -4.0], [-4.9, -3.75], [-4.15, -3.45], [-3.35, -3.25], [-1, -3.35], [2.3, -3.15], [3.75, -2.1], [4.7, -0.7], [5.25, 0.7], [5.6, 2.4], [4.95, 4.3], [3.9, 6.1], [2.6, 6.5], [1.3, 5.85]] },
  sodra: { half: 0.205, line: [[-8.4, 0.1], [-8.1, 2.2], [-7.1, 4.2], [-5.1, 6.6], [-3, 7.95], [0, 8.6], [3, 8.1], [5.5, 6.1], [7.5, 3.4], [8.6, 0.8], [8.35, -1.2], [7.3, -3.4], [5.7, -5.2], [4.1, -6.15], [2.4, -6.75], [1.0, -7.15], [0.15, -7.65], [-0.55, -8.4], [-1.6, -9.15], [-3.2, -9.5], [-5.5, -10.1], [-8, -10.8], [-11.2, -12.4]], lifts: [lift([-2.1, 8.25], 0.52, 0.55, 1.9), lift([-0.2, -8.0], 0.5, 0.55, 1.6), lift([-7.75, -10.75], 0.52, 0.55, 1.9)] },
  park: { half: 0.205, line: [[1.3, 5.85], [0, 5.7], [-1.9, 5.65], [-3.9, 5.75], [-5.1, 6.6]], lifts: [lift([-2.0, 5.65], 0.5, 0.45, 1.25)] },
  banga: { half: 0.205, line: [[-5.9, -4.0], [-6.2, -2.8], [-5.7, -1.3], [-4.86, 0.1], [-4.2, 1.3], [-3.3, 2.65], [-2.45, 3.7], [-1.5, 4.2], [0.05, 4.4]] },
  dalby: { half: 0.205, line: [[5.25, 0.7], [6.6, 0.2], [8.5, -0.7], [10, -2.2], [12, -3.1], [14.5, -3.5], [17.2, -3.9]] },
  norra: { half: 0.205, line: [[-5.9, -4.0], [-7.3, -4.55], [-9.05, -5.1], [-10.9, -5.9], [-13, -7], [-15.5, -7.6]], lifts: [lift([-9.15, -5.1], 0.52, 0.5, 1.9)] },
  geting: { half: 0.205, line: [[-4.9, -3.75], [-5.0, -5.4], [-4.75, -7], [-4.15, -8.3], [-3.2, -9.5]] },
  brunn: { half: 0.205, line: [[4.1, -6.15], [5.3, -7.2], [6.3, -8.5], [6.95, -10.2], [6.95, -11.9], [6.3, -13.2]] },
  raby: { half: 0.205, line: [[3, 8.1], [3.6, 9.4], [4.3, 10.6], [4.6, 11.6]] },
  fjelie: { half: 0.205, line: [[-7.1, 4.2], [-9, 3.4], [-11, 2.7], [-13.5, 2.9], [-17.2, 3.6]] },
  stam: { rail: true, line: [[-7.2, -15.6], [-7.6, -12.4], [-8.7, -9], [-9.5, -6.6], [-9, -4.5], [-7.7, -2.3], [-6.5, -0.2], [-5.4, 1.6], [-4.2, 2.9], [-2.95, 4.1], [-2.2, 5.4], [-2.05, 7], [-2.15, 8.6], [-2.1, 10.5], [-1.7, 13], [-1.2, 17.2]] },
  /** The tram line, stop to stop: from the station (`STOPS[0]`) to the end at ESS. Two tracks, and it drives on the right. */
  tram: { rail: true, half: 0.24, line: [[-3.98, 0.4], [-3.92, -0.7], [-3.9, -2], [-3.98, -3.3], [-4.2, -4.4], [-3.9, -5.7], [-3.4, -6.8], [-2.5, -7.45], [-1.3, -7.75], [-0.2, -8.0], [0.6, -8.3], [0.98, -8.9], [1.05, -9.6], [1.6, -10.15], [2.7, -10.6], [3.7, -11.1], [3.95, -11.7], [3.6, -12.3], [3.05, -12.9], [2.95, -13.6], [3.1, -14.4]] },
}, ground, () => false)
export const tram = ways.way('tram'), TRACK = 0.105
for (const q of tram.dots) q.y += 0.012
/** Where the tram stops, how far along the line. Nine in all. */
export const STOPS = ([['Lund C', -3.95, 0.0], ['Universitetssjukhuset', -3.9, -5.75], ['LTH', 0.75, -8.42], ['Ideontorget', 1.4, -10.0], ['Solbjer', 3.95, -11.6], ['MAX IV', 3.0, -13.2], ['ESS', 3.08, -14.2]] as [string, number, number][]).map(([name, x, z]) => { let i = 0, d = 9; tram.dots.forEach((q, n) => { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; i = n } }); return { name, i, s: i * 0.1, ...tram.dots[i] } })

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [CHURCH[0], CHURCH[1], 0.95, 0.85], [CLOCK[0], CLOCK[1], 0.72, 0.6], [CRYPT[0], CRYPT[1] - 0.15, 1.05, 0.95], [CRYPT[0] - 0.2, 3.0, 0.75, 0.5], [CARNIVAL[0], CARNIVAL[1], 1.35, 0.75], [UNI[0], UNI[1], 0.85, 0.6], [QUARTER[0], QUARTER[1], 0.95, 0.75], [KULTUREN[0], KULTUREN[1], 1.35, 1.15], [RING[0], RING[1], 1.55, 1.7], [MILK[0], MILK[1], 1.15, 0.9], [HEART[0], HEART[1], 1.0, 0.75], [HEART[0], HEART[1] - 0.95, 0.9, 0.4], [HEART[0] + 1.25, HEART[1] + 0.12, 0.4, 0.4], [TOOTH[0], TOOTH[1], 1.0, 0.8],
  [KULTUREN[0], KULTUREN[1] + 1.4, 1.0, 0.3], [-0.05, -0.35, 0.3, 0.3], [0.25, -1.45, 0.72, 0.5], [-1.0, -1.95, 0.35, 0.3], [-0.78, -4.7, 0.85, 0.65], [-2.0, -4.75, 0.5, 0.6], [-3.1, -4.2, 0.45, 0.4], [4.35, -3.9, 0.35, 0.35], [-5.4, 0.4, 0.4, 0.6], [-0.4, -9.85, 0.4, 0.4], [4.6, -15.0, 1.1, 0.8], [0.3, 7.1, 1.6, 0.9], [-3.9, 4.5, 0.4, 0.4], [3.55, 2.0, 0.6, 0.5],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)
export const near = (x: number, z: number) => ways.near(x, z).d

/** Two tracks in the grass, as nearly all of the line is. Where it crosses a street the grass has to stop. */
export function rails(kit: Kit, root: T.Object3D, w: Way = tram) {
  const on = (i: number, s: number, up: number): P3 => { const p = w.dots[i]; return [p.x - p.dz * s, p.y + up, p.z + p.dx * s] }, street = w.dots.map((p) => ways.all.some((o) => !o.rail && o.dots.some((q) => Math.abs(q.y - p.y) < 0.2 && Math.hypot(q.x - p.x, q.z - p.z) < o.half + 0.04)))
  const strip = (c: string, a: number, b: number, up: number, skip: boolean) => { const pos: number[] = []; for (let i = 1; i < w.dots.length; i++) if (!(skip && (street[i] || street[i - 1]))) for (const v of [on(i - 1, b, up), on(i, b, up), on(i - 1, a, up), on(i - 1, a, up), on(i, b, up), on(i, a, up)]) pos.push(...v); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, c) }
  strip('#c9c3b6', -w.half - 0.02, w.half + 0.02, 0, true); strip('#86bb57', -w.half + 0.012, w.half - 0.012, 0.008, true)
  for (const t of [-TRACK, TRACK]) for (const s of [-0.034, 0.034]) strip('#8f959d', t + s - 0.007, t + s + 0.007, 0.017, false)
}

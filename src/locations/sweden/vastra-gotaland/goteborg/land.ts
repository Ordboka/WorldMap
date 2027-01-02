// The ground of Göteborg: the river with its docks, the moat that still goes zigzag, the canal the Dutch left, and streets with rails in them.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { laid, nearby, plots, quick } from './quick'
import data from './relief.json'

/** The rim, and the level of the town. The water is at 0. */
export const R = 18.4, G = 0.3
/** Away from the camera is this bearing: one stands on Hisingen and looks over the river, along Avenyn, at Poseidon. */
export const AWAY = 155
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle has 22 units to the kilometre, the big bridge is four kilometres away. */
const CENTER = [57.7042, 11.9645], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.26, WIDE = 5.7
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** Göta älv from the bend at Marieholm to the sea, after OpenStreetMap: first the bank of the old town, then back along Hisingen with its docks. */
export const RIVER: P2[] = [[-12.5, 15], [-13.4, 12.5], [-13.9, 10.2], [-13.4, 7.6], [-12.9, 5.1], [-12, 5.9], [-10.4, 6.45], [-7.5, 7.4], [-5, 7.55], [-4.45, 7.5], [-4.4, 6.75], [-3.5, 6.75], [-3.35, 7.55], [-2, 7.5], [-0.5, 7.1], [1, 6.4], [2.55, 5.65], [3.75, 5.3], [4.3, 4.35], [5, 3.75], [6, 2.9], [7.1, 2.15], [7.3, 2.75], [8.3, 2.35], [8.45, 1.65], [9.6, 1.95], [10.4, 2.3], [11.4, 2.42], [12.5, 2.62], [13.6, 2.3], [14.6, 1.65], [14.8, 0.95], [15.9, 0.45], [17, 0.1], [17.6, 0.4], [18.4, -0.4], [21, -1.4],
  [21, 6], [18.6, 5.4], [17.7, 4.6], [17.1, 3.6], [16.5, 2.5], [15.7, 2.75], [14.95, 3.3], [14.5, 4.35], [14.35, 3.75], [13.8, 4.3], [13.2, 4.65], [12.35, 4.65], [11.6, 5.8], [10.7, 7.4], [10.35, 7.25], [11.2, 5.6], [11.75, 4.5], [11.1, 4.2], [10.4, 4.4], [9.95, 5.5], [9.3, 5.85], [9.35, 4.95], [8.9, 5.1], [8.45, 6.5], [8, 6.6], [8.2, 5.45], [5.4, 6.6], [4.9, 6.4], [3.3, 7.7], [4.1, 8.35], [4, 8.95], [2.8, 10], [0.9, 11], [-0.5, 11.05], [-0.4, 10.6], [1, 10.35], [2.2, 9.6], [1.7, 9.15], [0.4, 9.75], [-1.3, 10.6], [-1.9, 10.3], [-0.2, 9.55], [-0.3, 9.2], [-3.2, 9.65], [-3.45, 9.15], [-0.5, 8.75], [0.9, 8.15], [-2, 8.6], [-4, 8.8], [-5.8, 8.65], [-6.3, 9.2], [-6.75, 8.65], [-7.45, 9.1], [-7.8, 8.4], [-8.7, 8.75], [-9.1, 7.95], [-10, 8.3], [-10.4, 7.6], [-11.3, 7.5], [-11.9, 8.4], [-12, 10.2], [-11.6, 12.4], [-10.8, 15]]
/** Where the bank is a quay of stone: from point to point of the river. */
export const QUAYS: [number, number][] = [[6, 16], [17, 20], [22, 30], [46, 62], [64, 91]]
/** And where the canal and the moat come out between them. */
export const MOUTHS: P2[][] = [[[2.55, 5.65], [3.2, 5.74]], [[3.75, 5.3], [3.6, 5.42]], [[6, 2.9], [6.88, 2.36]]]
const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** Vallgraven. The walls went nearly two hundred years after they came, and the moat kept their shape. */
export const moat = line([[-7.55, 0.9], [-7.3, 0.2], [-7.15, -0.35], [-6.5, -0.65], [-6, -1.35], [-5.5, -2.75], [-4.6, -2.65], [-3.8, -2.95], [-2.3, -4.25], [-0.4, -3.6], [0.5, -3.75], [1.55, -4.5], [4.4, -3.75], [5.3, -3.3], [6.45, -1.95], [6.85, -0.6], [7.1, 0.8], [7.12, 2.4]])
/** Stora Hamnkanalen, and Fattighusån that feeds it. */
export const canal = line([[-10.75, -2.05], [-9.1, -0.6], [-7.55, 0.9], [-6.5, 1.75], [-4.2, 2.42], [-2, 2.95], [0.35, 3.5], [1.5, 4.2], [2.6, 4.92], [3.4, 5.6]])
const creek = line([[-3.7, -17], [-4.6, -14.6], [-5.9, -12.1], [-6.7, -10.9], [-7.75, -9.5], [-8.7, -7.9], [-9.7, -5.6], [-10.75, -2.05]]), save = line([[-19.5, -0.6], [-17.2, 2.9], [-15.7, 4], [-14.4, 5.2], [-13.2, 5.9]]), kville = line([[-0.3, 10.9], [0.5, 12], [-1.2, 13.2], [-3, 14.3], [-3.7, 16], [-4, 19]])
const THIN: [T.CatmullRomCurve3, number, number][] = [[moat, 0.19, 360], [canal, 0.17, 260], [creek, 0.12, 220], [save, 0.12, 140], [kville, 0.09, 140]], drops = nearby(THIN.flatMap(([c, w, n]) => c.getSpacedPoints(n).map(({ x, z }) => ({ x, z, w }))))
/** Pits of water with nothing but themselves in them: the ponds of Slottsskogen. [x, z, how wide] */
export const PONDS: [number, number, number][] = [[9.55, -8.25, 0.28], [11.25, -7.6, 0.36], [12.45, -6.5, 0.26]]
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let d = 1e9, sea = false
  for (let i = 0, j = RIVER.length - 1; i < RIVER.length; j = i++) {
    const [ax, az] = RIVER[j], [bx, bz] = RIVER[i], ux = bx - ax, uz = bz - az; if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) sea = !sea
    if (Math.min(ax, bx) - x > d || x - Math.max(ax, bx) > d || Math.min(az, bz) - z > d || z - Math.max(az, bz) > d) continue
    const q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q))
  }
  let e = sea ? -d : d; drops(x, z, (p) => { e = Math.min(e, Math.hypot(p.x - x, p.z - z) - p.w) }, () => e + 0.19); for (const [a, b, r] of PONDS) e = Math.min(e, Math.hypot(a - x, b - z) - r)
  return e
}
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: AWAY, soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.05 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }

/** Where the finds are. */
export const POSEIDON: P2 = [-4.1, -8.75], MOON: P2 = [-1.75, -9.5], KING: P2 = [-3.3, 4.06], FISH: P2 = [5.62, -1.5], RAIN: P2 = [7.42, -3.58], PARK: P2 = [-8.55, -11.35], SHIP: P2 = [10.9, 2.36], ULLEVI: P2 = [-7.6, -5.05], HEDEN: P2 = [-5.75, -5.55], PLAN: P2 = [1.3, 5.3], SPECIAL: P2 = [-4.35, 11.3], LATE: P2 = [-2.75, 10.15], FORT: P2 = [7.75, -5.75], CASTLE: P2 = [17.45, 2.0]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[0, 0.5, 6.2, G, 1.5], [RAIN[0], RAIN[1], 1.5, G, 0.8], [-4.1, -9.2, 1.7, G + 0.12, 1.1], [MOON[0], MOON[1], 0.95, G + 0.12, 0.7], [PARK[0], PARK[1], 1.35, G, 0.8], [-5.75, -10.6, 0.75, G, 0.6], [SPECIAL[0], SPECIAL[1], 1.15, G, 0.7], [LATE[0], LATE[1], 1.1, G, 0.4], [-6.7, -5.3, 1.9, G, 0.9], [-7.2, 3.6, 2.2, G, 1]]
export const hills = (x: number, z: number) => { let y = G - 0.02 + Math.max(0, metres(x, z) - 9) * 0.0125; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); y = Math.max(y, G + 0.62 * (1 - ramp(Math.hypot(x - FORT[0], (z - FORT[1]) * 1.05), 0.34, 0.95))); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.2, 1.3)) }
export const wet = known(shore)
export const height = known((x: number, z: number) => lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.1, 0.12)))

const bridge = (at: P2, up: number, open: number, slope: number, over = false) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. The names with t in front have trams in them. */
export const ways = quick(chart({
  tave: { half: 0.15, line: [[-4.02, -7.75], [-4, -6.4], [-4, -4.4], [-4, -2.8], [-4.05, -1], [-4.25, 1], [-4.28, 2.4], [-4.25, 4], [-4.2, 5.7]] },
  this: { half: 0.14, line: [[-4.2, 5.7], [-5.2, 5.85], [-6.2, 6.1], [-6.1, 7], [-5.6, 8.1], [-4.95, 9.3], [-4.4, 10.3], [-3.3, 10.75], [-1.3, 11.5], [1.4, 11.3], [4, 10.35], [5.6, 9.45], [7.4, 8.05], [8.8, 7.25]], lifts: [bridge([-5.62, 8.05], 0.24, 0.55, 0.75)] },
  tcanal: { half: 0.14, line: [[-12.6, 1.35], [-11.2, 1.15], [-9.3, 1.55], [-8.3, 1.3], [-7.4, 1.6], [-6.3, 2.2], [-4.27, 2.86], [-2, 3.32]] },
  tsouth: { half: 0.14, line: [[-6.4, 1.35], [-4.25, 2.02], [-2, 2.55], [0.4, 3.08], [1.7, 3.8], [2.8, 4.45], [3.7, 4.3], [4.5, 3.3], [5.9, 2], [7.05, 0.2], [7.85, -1.35]] },
  twest: { half: 0.14, line: [[7.85, -1.35], [8.4, -0.85], [9.6, -0.2], [11, 0.55], [11.8, 1.35], [13.2, 1.2], [14.6, 0.2], [15.2, -0.8], [15, -2.2], [14.7, -3], [13.9, -4.3], [13.4, -6], [12.9, -7.8], [12.3, -9.4]] },
  tvasa: { half: 0.14, line: [[-4, -6.35], [-2.2, -6.95], [-0.1, -7.3], [2.4, -6.9], [2.5, -5.6], [4.6, -4.75], [6.3, -3.3], [7.85, -1.35]] },
  tlinne: { half: 0.14, line: [[8.4, -0.85], [8.95, -2.9], [8.85, -5.5], [8.95, -7.4], [8.75, -8.9], [10, -9.25], [12.3, -9.4]] },
  twharf: { half: 0.14, line: [[0.4, 3.08], [0.85, 0.5], [1.1, -2.2], [0.75, -3.6], [-0.45, -5.4], [-0.1, -7.3], [0.15, -9], [0.4, -10.4], [1.4, -11.25], [3.6, -11.05], [5.9, -11.4], [7.8, -10.3], [8.75, -8.9]] },
  teast: { half: 0.14, line: [[-8.3, 1.3], [-8.9, 0.35], [-10, -0.7], [-9.75, -2.4], [-9.1, -4.4], [-8, -6.4], [-6.6, -7.9], [-6.08, -8.75], [-5.82, -9.38], [-5.25, -9.58], [-5.08, -10.1], [-5.1, -11.2], [-4.65, -12.4], [-4, -13.4], [-3, -15], [-2.4, -18]] },
  tnorth: { half: 0.14, line: [[-10, -0.7], [-11.3, 0.4], [-12.6, 1.35], [-13.9, 1.6], [-15.2, 1.0], [-17, 0.2], [-19, -0.3]] },
  alle: { half: 0.13, line: [[-8.9, 0.35], [-8.4, -1.4], [-7.4, -3.1], [-5.6, -4.15], [-4, -4.65], [-2, -5.3], [-0.45, -5.4]] },
  allw: { half: 0.13, line: [[-0.45, -5.4], [1.5, -5.4], [2.5, -5.6]] },
  kungs: { half: 0.11, line: [[-5.2, -0.95], [-4.05, -0.8], [-2, -0.45], [0.9, 0.05], [3.4, 0.35], [5.6, 0.9]] },
  magas: { half: 0.1, line: [[1.1, -2.2], [2.6, -2.35], [4.3, -2.1], [5, -1.2], [5.35, -0.2], [5.6, 0.9], [5.75, 2.1]] },
  oster: { half: 0.13, line: [[-2, 3.32], [0.2, 3.85], [0.15, 5.1], [-1, 6.2], [-4.2, 5.7]] },
  norr: { half: 0.13, line: [[-6.2, 6.1], [-8.3, 5.9], [-9.6, 5.6], [-10.6, 5.3]] },
  e6: { half: 0.17, line: [[-6, -18], [-7.3, -14.6], [-9.9, -11.8], [-10.6, -8.8], [-11.4, -5.5], [-12.3, -2], [-12.75, 0.5], [-12.7, 3.2], [-11.8, 4.7], [-10.9, 6.6], [-9.9, 8.4], [-9.2, 9.9], [-9.4, 12], [-10.2, 14.4], [-11.5, 17]], lifts: [bridge([-10.6, 7.2], 0.34, 0.85, 1.6), bridge([-12.4, 3.95], 0.58, 0.65, 1.6, true)] },
  lundby: { half: 0.15, line: [[-9.2, 9.9], [-7.4, 11.2], [-5, 12.1], [-2, 12.35], [1.4, 11.95], [4.2, 11.1], [6.6, 9.4], [8.6, 9.2], [10.4, 9.35], [12.6, 8.9], [14.4, 7.4], [15.2, 5.2], [15.65, 2.6], [15.8, 1.4], [16, -0.4], [16.1, -2.4], [17.4, -4.4], [20, -6.4]], lifts: [bridge([15.75, 1.6], 0.62, 1.3, 2.4)] },
  factory: { half: 0.13, line: [[6.6, 9.4], [6.9, 11], [7.6, 12.6], [9.4, 13.4], [12, 13.2], [14.6, 12.1]] },
  sahl: { half: 0.13, line: [[12.3, -9.4], [13.6, -10.6], [14.6, -12.4]] },
  rail: { rail: true, line: [[-8.2, 3.35], [-9.6, 3.5], [-11, 3.85], [-13, 4.0], [-15, 3.4], [-17.2, 2.4], [-20, 1.2]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.1 + h * 0.4))
export const fresh = laid(ways)
export const TRAMS = ways.all.filter((w) => w.name[0] === 't')

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [10.05, -6.75, 0.62, 0.62], // the way into Haga & Linné: the whale, where his museum is
  [2.0, 1.65, 0.66, 0.7], // and into Inom Vallgraven
  [9.36, 8.12, 0.64, 0.66], // and Hisingen
  [POSEIDON[0], -9.4, 1.75, 1.75], [MOON[0], MOON[1], 0.8, 0.95], [KING[0], 3.85, 0.85, 0.72], [-2.25, 3.85, 0.22, 0.3], [-3.45, 4.85, 0.7, 0.3], [FISH[0], FISH[1], 0.75, 0.75], [6.0, -0.35, 0.5, 0.6], [RAIN[0], RAIN[1] + 0.15, 1.05, 0.8], [PARK[0], PARK[1], 1.35, 1.1], [-5.85, -10.7, 0.75, 1.5], [SHIP[0], 1.7, 1.5, 0.7], [PLAN[0], PLAN[1] - 0.15, 0.95, 0.75], [SPECIAL[0], SPECIAL[1] + 0.3, 1.15, 0.95], [LATE[0] + 0.05, LATE[1] + 0.2, 1.1, 0.7], [ULLEVI[0], -4.75, 0.72, 1.3], [HEDEN[0], HEDEN[1] + 0.05, 1.05, 0.78], [-5.9, -4.6, 1.1, 0.25], [FORT[0], FORT[1], 0.6, 0.55],
  [-2.3, 6.8, 0.95, 0.6], [-5.35, 7.05, 0.5, 0.45], [-5.35, 4.1, 0.85, 1.35], [-7.3, 3.4, 1.05, 0.8], [-1.55, 0.7, 0.85, 0.5], [-1.45, 4.22, 0.45, 0.35], [-1.4, 5.1, 0.65, 0.35], [-7, -8.4, 0.75, 0.5], [-6.9, -2, 0.75, 0.9], [-4.65, -4, 0.35, 0.35], [4.1, -5.6, 0.6, 0.35], [1.0, -8.35, 0.7, 0.4], [11.8, -0.4, 0.65, 0.45], [10.15, -2.3, 0.6, 0.45], [12.4, 1.95, 0.35, 0.35], [7.45, 7.12, 0.5, 0.45], [-4, -5.5, 0.65, 0.66], [3.35, 4.95, 0.7, 0.4], [9.1, 1.2, 0.9, 0.5], [14.1, 5, 0.75, 0.55], [14, 1.6, 0.6, 0.4], [11.2, -7.5, 1.6, 1.8], [-11.7, 2.5, 0.4, 0.4], [9.12, 7.08, 0.42, 0.42], [-5.4, -1.7, 0.35, 0.5], [-4.05, -7.05, 0.95, 0.6], [MOON[0], -8.2, 0.62, 0.55], [PARK[0], -9.45, 1.25, 0.9], [5.75, 0.25, 0.95, 0.65], [7.75, -2.35, 0.45, 0.5], [6.95, -2.75, 0.5, 0.3], [-4.6, -1.45, 0.6, 0.45],
]
export const kept = plots(KEEP)

const GRID = 0.18, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The island in flat facets. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const at = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = at.get(k); if (y === undefined) at.set(k, (y = height(...corner(i, j)))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5 || Math.max(...ys) < -0.1) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#8a8f72'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

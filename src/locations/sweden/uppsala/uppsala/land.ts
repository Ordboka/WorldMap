// The ground of Uppsala: the Fyris with its weir, the ridge in the west with the cathedral and the castle on it, straight streets in the east, and the plain all round.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, the level of the town, and the river above the weir. Below it the water is at 0. */
export const R = 18, G = 0.36, POOL = 0.17
/** Away from the camera is this bearing: from the plain in the south-east, the way everybody sees the town first. */
export const AWAY = 310
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle has twenty units to the kilometre, and the rim is five kilometres away. */
const CENTER = [59.857, 17.6365], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.32, WIDE = 6.4
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }
/** Which way something looks along +x when it looks to this bearing. */
export const facing = (bearing: number) => ((AWAY + 90 - bearing) * Math.PI) / 180

const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** The Fyris comes down from the plain in the north. */
export const river = line([[1.1, -18.8], [1.05, -17.2], [1.5, -16.4], [2.5, -15.6], [2.75, -14.4], [2.4, -13], [2.6, -12.2], [3.7, -11.2], [4.05, -10.4], [3.8, -9.6], [3.8, -8], [3.5, -7.1], [2.5, -6.05], [1.85, -5], [1.72, -4], [1.88, -2.95], [1.95, -1.6], [1.85, -0.2], [1.58, 1.5], [0.75, 3.4], [-0.21, 5.5], [-1.39, 7.8], [-2.5, 9.6], [-3.2, 10.9], [-3.8, 12.2], [-5, 13], [-6.1, 14.2], [-6.9, 15.6], [-7.7, 17.4]])
const stream = river.getSpacedPoints(420)
/** Kvarnfallet, the weir of the old mills. Above it the river stands higher. */
export const WEIR = -2.95
export const half = (z: number) => 0.2 + 0.09 * ramp(z, -7, -5) - 0.05 * ramp(z, 9, 13)
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) { let e = 1e9; for (const p of stream) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - half(p.z)); return e }
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: AWAY, soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.07 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }

/** Where the finds and the other big things are. */
export const DOM: P2 = [-0.2, -3.15], GUST: P2 = [-1.75, -4.1], CASTLE: P2 = [-4.2, 2.75], CAROLINA: P2 = [-5.2, -1.2], UNI: P2 = [-2.95, -5.02], CELSIUS: P2 = [3.92, -2.6], SQUARE: P2 = [-3.1, -3.05], LAWN: P2 = [-5.3, -2.78], FLOGSTA: P2 = [-11.5, -8.3], LINNE: P2 = [4.4, -5.4], BOTANIC: P2 = [-7.15, -0.35], MOUNDS: P2 = [11.3, -12.3], STATION: P2 = [5.18, 3.72], TRINITY: P2 = [-2.02, -1.76]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[2.4, -0.5, 4.2, G, 2.4], [4.2, 4, 3, G, 2], [DOM[0], DOM[1], 1.25, G + 0.1, 0.55], [GUST[0], GUST[1], 0.65, G + 0.12, 0.5], [TRINITY[0], TRINITY[1], 0.5, G + 0.14, 0.5], [SQUARE[0], SQUARE[1], 0.85, G + 0.25, 0.5], [UNI[0], UNI[1], 0.7, G + 0.18, 0.6], [CAROLINA[0], CAROLINA[1], 0.8, G + 0.32, 0.7], [LAWN[0] + 0.15, LAWN[1] + 0.08, 0.72, G + 0.3, 0.45], [CASTLE[0], CASTLE[1], 0.98, G + 0.56, 0.75], [CASTLE[0] + 0.2, CASTLE[1] + 0.75, 0.55, G + 0.56, 0.6], [BOTANIC[0], BOTANIC[1], 1.5, G + 0.22, 0.6], [LINNE[0], LINNE[1], 0.8, G, 0.5], [FLOGSTA[0], FLOGSTA[1], 1.6, G + 0.12, 0.9], [MOUNDS[0], MOUNDS[1], 1.2, G + 0.1, 0.8]]
export const hills = (x: number, z: number) => { let y = G - 0.02 + Math.max(0, metres(x, z) - 10) * 0.012; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.15, 0.9)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
export const height = (x: number, z: number) => lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.1, 0.13))

const over = (at: P2, up = 0.44, slope = 1.4) => ({ at, up, open: 0.4, slope, over: true }), hump = (at: P2, up: number, slope = 0.4) => ({ at, up, open: 0.3, slope })
/** Streets and rails, after the map. Everything that crosses the railway goes underneath it. */
export const ways = chart({
  luth: { half: 0.14, line: [[-17.8, -5.6], [-15, -5.9], [-13, -6.1], [-11, -6.3], [-9.6, -7.2], [-8.2, -7.7], [-7.1, -8], [-4.3, -8.8], [-1.7, -9], [0.8, -8.8], [2.2, -8.6], [3.4, -8.2], [4.4, -7.6], [5.2, -6.9], [6.2, -6.15], [7.7, -4.9], [9.1, -4.1], [10.6, -3.6], [12, -3.1], [14.5, -2.6], [17.9, -1.8]], lifts: [hump([3.78, -8], 0.12)] },
  kung: { half: 0.14, line: [[5.2, -6.9], [5.15, -5.7], [5.35, -4.6], [5.45, -3.4], [5.5, -2.2], [5.5, -1], [5.4, 0.3], [5.2, 1.4], [4.8, 3.1], [4.5, 4.2], [4.1, 5.3], [3.5, 6.7], [3.1, 7.7], [2.6, 8.9], [1.7, 10.8], [0.8, 13], [-0.2, 15.4], [-1.1, 17.9]] },
  drott: { half: 0.12, line: [[-4.15, -1.1], [-2.8, -1], [-0.6, -0.75], [0.8, -0.5], [1.86, -0.32], [3.35, -0.1]], lifts: [hump([1.86, -0.32], 0.1, 0.22)] },
  vaks: { half: 0.12, line: [[3.35, -0.1], [4.4, 0.1], [5.45, 0.35], [6.9, 0.55], [8, 0.8], [10.5, 1.1], [12.1, 1.35], [15, 2], [17.8, 2.5]] },
  svart: { half: 0.11, line: [[4.6, -7.4], [4.15, -6.6], [3.6, -5.9], [3.35, -4.8], [3.4, -3.4], [3.42, -1.9], [3.35, -0.1]] },
  kang: { half: 0.11, line: [[3.35, -0.1], [3.25, 1.1], [2.95, 2.3], [2.6, 3.5], [2.2, 4.8], [1.8, 6], [1.5, 7.7]] },
  olof: { half: 0.12, line: [[-4.1, -4.9], [-3.2, -5.75], [-1.6, -5.35], [-0.5, -5.1], [0.7, -4.9], [1.8, -4.65], [3.35, -4.3], [4.4, -4], [5.4, -3.6], [6.5, -3.1], [8.4, -2.4]], lifts: [hump([1.8, -4.65], 0.14, 0.8)] },
  dag: { half: 0.13, line: [[-2.2, -8.95], [-2.3, -7.6], [-2.5, -6.7], [-3.2, -5.75], [-4.1, -4.6], [-4.15, -3.2], [-4.1, -2.3], [-4.15, -1.1], [-4.75, -0.1], [-5.4, 1], [-5.9, 2.2], [-6.2, 4], [-6.6, 5.7], [-7.4, 6.9], [-8.6, 8.8], [-10.2, 11], [-11.9, 13.4]] },
  norby: { half: 0.12, line: [[-5.9, 2.2], [-7.1, 1.7], [-8.4, 0.9], [-9.5, -0.1], [-10.5, -0.6], [-11.6, -0.3], [-12.4, 0.5], [-14.5, 1.4], [-17.8, 2.2]] },
  nedre: { half: 0.11, line: [[-2.5, -0.97], [-2.5, 1.2], [-2.4, 3.9], [-2.7, 5.2], [-3.1, 6.7], [-3.6, 7.8], [-4.5, 8.2], [-5.8, 8.1], [-7.4, 6.9]] },
  munk: { half: 0.11, line: [[-2.4, 3.9], [-1.1, 4.4], [0.1, 4.82], [1.2, 5], [2.15, 5.05], [2.9, 5.2], [4.15, 5.25]], lifts: [hump([0.1, 4.82], 0.1)] },
  ostra: { half: 0.09, line: [[3.35, -4.8], [2.6, -4.4], [2.42, -3.9], [2.44, -2], [2.36, -0.3], [2.1, 1.4], [1.3, 3.4], [0.65, 4.9], [0.15, 6], [-0.35, 7], [-0.95, 7.9], [-1.8, 9.3], [-2.4, 10.7], [-2.3, 12.2], [-1.2, 13.6], [0.3, 14.2]] },
  strand: { half: 0.12, line: [[-0.9, 7.85], [0.7, 7.8], [1.5, 7.7], [3.1, 7.7], [4.2, 7.6], [5.2, 7.2], [6.2, 6.7], [7, 6.3]] },
  vader: { half: 0.12, line: [[8.4, -4.4], [8.4, -2.4], [8.4, -0.8], [8.3, 0.85], [8, 2.5], [7.4, 4.3], [7, 6.3], [7.2, 8.5], [8.4, 11], [10, 13.4], [11.6, 14]] },
  tycho: { half: 0.14, line: [[11.9, -3.15], [12.1, -0.6], [12.1, 1.35], [11.7, 3.4], [11, 6], [9.6, 8.8], [8.4, 11]] },
  skol: { half: 0.1, line: [[-2.45, -6.8], [0.1, -6.8], [1.2, -6.6], [2.45, -6.1], [3.7, -5.95]], lifts: [hump([2.45, -6.1], 0.14, 0.7)] },
  dombron: { half: 0.09, line: [[1.0, -2.3], [1.93, -2.02], [3.42, -1.75]], lifts: [hump([1.93, -2.02], 0.1)] },
  gamla: { half: 0.11, line: [[4.6, -7.4], [5.1, -8.6], [6.1, -10], [7.6, -11.6], [9, -12.8], [10.4, -13.9], [11.2, -14.4]] },
  rail: { rail: true, line: [[-0.1, 17.9], [1.4, 13.8], [2.3, 11.8], [3.2, 9.7], [4.5, 6.8], [5.6, 4], [6.15, 1.6], [6.4, -0.6], [6.35, -2.4], [6.32, -4.4], [6.7, -5.9], [7.8, -7], [9, -8], [10.6, -9.1], [12.4, -10.3], [14.6, -11.6]], lifts: [over([6.3, 0.45]), over([6.35, -3.15]), over([6.6, -5.8], 0.44, 1.8), over([4.12, 7.62])] },
  dala: { rail: true, line: [[6.32, -4.6], [6.2, -6], [5.6, -7.3], [4.7, -8.4], [3.6, -9.35], [1.6, -10.8], [-0.6, -12.3], [-2.8, -13.7], [-4.9, -14.9], [-7, -16.4], [-7.6, -16.9]], lifts: [{ ...over([5.66, -7.2], 0.44, 1.8), open: 1.8 }, { at: [3.75, -9.25], up: 0.12, open: 0.3, slope: 0.7 }] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.09 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [DOM[0], DOM[1], 1.15, 1.25], [SQUARE[0], SQUARE[1], 0.85, 0.5], [SQUARE[0], SQUARE[1] + 0.9, 0.72, 0.6], [DOM[0] - 0.75, DOM[1] + 1.25, 0.7, 0.55], [LAWN[0], LAWN[1], 0.8, 0.62], [LAWN[0] + 0.7, LAWN[1] + 0.3, 0.6, 0.6], [-4.2, -2.5, 0.5, 1.1], [DOM[0] + 0.7, DOM[1] + 1.0, 0.75, 0.5], [GUST[0], GUST[1], 0.5, 0.55], [GUST[0] + 0.3, GUST[1] + 0.6, 0.6, 0.4], [TRINITY[0], TRINITY[1], 0.5, 0.42], [UNI[0], UNI[1], 0.7, 0.55], [CAROLINA[0], CAROLINA[1], 0.7, 0.8], [CASTLE[0], CASTLE[1], 1.2, 0.85], [CASTLE[0] + 0.2, CASTLE[1] + 1.1, 1.15, 0.65],
  [CELSIUS[0] - 0.05, CELSIUS[1], 0.4, 1.12], [CELSIUS[0] - 0.95, CELSIUS[1] + 0.85, 0.32, 0.6], [LINNE[0], LINNE[1], 0.65, 0.62], [BOTANIC[0], BOTANIC[1], 1.25, 1.2], [FLOGSTA[0], FLOGSTA[1], 1.55, 0.75], [FLOGSTA[0], FLOGSTA[1] + 1.1, 1.4, 0.6], [MOUNDS[0], MOUNDS[1], 1.3, 0.75], [STATION[0], STATION[1], 0.35, 0.6], [3.5, -0.1, 0.6, 0.55], [3.05, -0.6, 0.2, 0.25], [1.2, 0.3, 0.17, 0.3], [1.05, 1.2, 0.24, 0.5], [0.73, 2.1, 0.28, 0.4], [8.25, -4.1, 0.25, 0.25], [2.62, -4.25, 0.18, 0.22],
  [1.9, -3.1, 0.5, 1.2], [1.25, -3.3, 0.35, 0.9], [2.75, -3.1, 0.2, 0.9], [0.1, 4.9, 0.4, 0.5], [1.25, -1.5, 0.45, 0.55],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.18, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** Where the wood stands: the town forest in the south-west, and patches at the edge of the plain. */
export const wooded = (x: number, z: number) => Math.hypot((x + 11.4) / 1.25, z - 5.6) + 0.6 * Math.sin(x * 1.7) * Math.cos(z * 1.3) < 3.9 || Math.hypot(x + 14.6, (z + 2.2) * 1.1) < 1.9 + 0.4 * Math.sin(z * 3) || Math.hypot(x - 14, z - 8.6) < 2.6 + 0.5 * Math.sin(x * 2) || Math.hypot(x + 9, (z + 13) * 1.2) < 2.1 || Math.hypot(x - 7, z - 15.4) < 1.6 || Math.hypot(x - 15, z + 6) < 1.5
/** The plain in October: winter wheat in green, clay just ploughed, and stubble. In town it is grass, with leaves on it. */
export const october = (x: number, z: number, wobble: number) => {
  if (wooded(x, z)) return ['#8f9a4a', '#a3964a', '#7d8c45'][Math.floor(wobble * 3)]
  const r = Math.hypot(x * 1.02, z), edge = 10.2 + 1.3 * Math.sin(Math.atan2(z, x) * 5) + 0.5 * Math.sin(Math.atan2(z, x) * 11)
  if (r < edge) return ['#8fb255', '#98b95b', '#86a84f', '#a5b858'][Math.floor(wobble * 4)]
  const u = x * 0.86 + z * 0.5, v = z * 0.86 - x * 0.5, row = Math.floor(v / 1.7), k = dice(Math.floor((u + dice(row, 3) * 3) / (2.1 + dice(row, 8))), row), shade = Math.floor(v * 5.4) % 2 === 0
  return k < 0.3 ? (shade ? '#7fb84a' : '#87c052') : k < 0.58 ? (shade ? '#8f6a4c' : '#9a7454') : k < 0.86 ? (shade ? '#e0c173' : '#e8cc83') : '#a9b659'
}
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
  // The edge, so that no crack shows between this and the country outside.
  for (let i = 0; i < 220; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 220) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#a99a72'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

// The ground of Norrköping: a river that comes in high in the north-west, falls three times in the middle of town and leaves as a harbour, and the streets round it.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, and the level of the town. The harbour is at 0. */
export const R = 13.6, G = 0.5
/** Away from the camera is north-west: from here one looks straight into the biggest of the falls. */
export const AWAY = 315
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle has twenty units to the kilometre. */
const CENTER = [58.5905, 16.1835], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.32, WIDE = 6.4
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** The water between the mills, from the upper bridge to the bend by the concert hall, and the island of the Flat Iron in it. After OpenStreetMap, with a little more room. */
const BASIN: P2[] = [[-4.75, -2.6], [-3.4, -2.6], [-3.12, -1.3], [-2.95, -0.3], [-2.6, 0.65], [-2.0, 1.15], [-1.95, 1.75], [-1.3, 1.62], [-0.95, 1.85], [-1.45, 2.4], [-1.8, 2.72], [-2.7, 2.72], [-3.25, 2.3], [-3.55, 1.6], [-3.72, 1.1], [-4.3, 0.6], [-4.6, -0.2], [-4.95, -1.1]]
export const ISLE: P2[] = [[-4.05, -0.98], [-3.42, -1.02], [-3.26, -0.4], [-3.4, 0.32], [-3.66, 0.78], [-3.92, 0.42], [-4.12, -0.3]]
/** Where the water falls: from here down to the bend, and from the west into the basin. */
export const FALL = 1.36, UPPER = -1.72
/** How high the water stands. */
export const level = (x: number, z: number, early = 0) => (x > -1.5 || z > FALL - early ? 0 : z > UPPER - early ? 0.34 : 0.46)
const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
const upper = line([[-13.6, -10.2], [-12.4, -11.4], [-10.6, -12], [-8.7, -12], [-8.7, -10.8], [-9.4, -9.2], [-10.1, -7.4], [-9.8, -6.3], [-9.2, -5.3], [-8, -5.4], [-7.2, -4.6], [-7, -3.7], [-6.1, -3.5], [-5.3, -3.1], [-4.5, -2.5], [-3.9, -2.1]])
export const river = line([[-2, 2.2], [-1.05, 1.62], [-0.1, 0.9], [0.65, -0.4], [1.2, -1.55], [2, -2.45], [2.9, -2.75], [3.9, -2.4], [4.7, -1.8], [5.7, -0.75], [6.7, 0.4], [7.5, 1.3], [8.6, 2.3], [10, 3.1], [11.6, 3.7], [15, 4.6]])
/** Half the width: a harbour in the east, and a stream between trees in the west. */
export const half = (x: number) => (x < -4 ? 0.34 : 0.4 + 0.75 * ramp(x, 7.7, 10.5))
const dots = [...upper.getSpacedPoints(260), ...river.getSpacedPoints(330)]
const round = (P: P2[], x: number, z: number) => { let d = 1e9, inside = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[j], [bx, bz] = P[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)); if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) inside = !inside } return inside ? -d : d }
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) { let d = round(BASIN, x, z); for (const p of dots) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - half(p.x)); return Math.max(d, -round(ISLE, x, z)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }

const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: AWAY, soft: 3 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.07 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }

/** Where the finds are. */
export const IRON: P2 = [-3.7, -0.22], FALLS: P2 = [-2.8, FALL], CACTI: P2 = [3.55, -4.12], TRAM: P2 = [0.75, 7.25], PEKING: P2 = [-1.6, 5.25], CHIMNEY: P2 = [-4.55, -1.4], WEATHER: P2 = [-11.05, -3.75]
export const HALL: P2 = [-2.35, 3.4], TOWNHALL: P2 = [4.05, 0.42], HEDVIG: P2 = [5.1, 0.05], OLAI: P2 = [2.95, 3.8], MATTEUS: P2 = [-2.95, -6.3], STATION: P2 = [4.62, -5.72]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[1.5, 2, 5.6, G, 1.8], [CACTI[0], CACTI[1], 1.2, G, 1], [TRAM[0], TRAM[1], 1.9, G + 0.06, 1], [WEATHER[0], WEATHER[1], 1.1, G + 0.22, 1]]
export const hills = (x: number, z: number) => { let y = G + 0.15 * ramp(-z - (x + 4) * 0.5, 0.3, 1.8) * ramp(-x, 1, 3.5) + Math.max(0, metres(x, z) - 16) * 0.009; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, Math.max(G, level(x, z) + 0.13)), y, ramp(wet(x, z), 0.2, 1.5)) }
export const height = (x: number, z: number) => lerp(level(x, z, 0.22) - 0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.08, 0.1))

const bridge = (at: P2, up: number, open: number, slope: number, over = false) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. Two of the promenades have trams of their own beside the road, and Drottninggatan has nothing else. */
export const ways = chart({
  /** Line 3, from Marielund to the weather people. */
  tram: { half: 0.19, line: [[-1.12, -10.62], [-1.45, -10], [-2.5, -9.05], [-3.15, -8.35], [-2.6, -7.95], [-1, -7.6], [0.8, -7.05], [2.9, -6.02], [4.25, -5.33], [4.9, -4.85], [5.0, -4.3], [4.85, -3.6], [4.55, -2.5], [4.2, -1.6], [3.8, -0.6], [3.2, 0.75], [2.5, 1.9], [1.8, 3], [0.6, 4.6], [-0.6, 5.98], [-1.3, 6.62], [-1.9, 6.72], [-2.7, 6.1], [-4, 4.7], [-5.6, 2.7], [-6.5, 1.1], [-7, 0], [-7.5, -1.5], [-7.95, -2.15], [-8.9, -2.75], [-9.8, -2.9], [-10.8, -2.5], [-11.7, -2.35], [-12.4, -2.35]] },
  kung: { half: 0.13, line: [[-7.55, 1.2], [-6.6, 0.35], [-5.8, -0.6], [-4.9, -1.65], [-4.05, -2.35], [-3.2, -2.95], [-2.4, -3.75], [-1.5, -4.8], [-0.6, -5.9], [0, -6.8], [-0.1, -7.6], [-0.35, -8.5], [-0.35, -9.6], [0, -10.8], [0.7, -12], [1.2, -13.2]] },
  sprom: { half: 0.13, line: [[-13.2, -0.2], [-10.8, -0.6], [-9.2, -0.9], [-8.4, -0.4], [-7.55, 1.2], [-6.6, 2.95], [-5, 5.05], [-3.5, 6.85], [-2, 7.9], [0.3, 8.75], [2.9, 9.25]] },
  eprom: { half: 0.13, line: [[2.9, 9.25], [4.2, 7.9], [5.6, 6.3], [6.8, 4.6], [7.3, 3.4], [7.5, 2.4], [7.75, 1.2], [8, -0.2], [8.2, -1.7], [8.3, -3.4], [8.35, -6], [8.5, -8.6], [8.7, -10.2]], lifts: [bridge([8.32, -4], 0.44, 0.45, 1.5, true)] },
  nprom: { half: 0.13, line: [[-4.8, -10.3], [-5.05, -8.9], [-4.3, -8], [-2.9, -7.42], [-1, -7.06], [0.7, -6.52], [2.8, -5.5], [4.1, -4.82], [4.98, -4.36], [5.8, -3.8], [7, -2.75], [8.2, -1.7]] },
  riks: { half: 0.13, line: [[-12.4, -5], [-10.9, -6.6], [-8, -8.8], [-4.8, -10.3], [-2.6, -10.95], [-1.3, -11], [0, -10.8]] },
  slott: { half: 0.1, line: [[1, -5.65], [2, -4.5], [2.9, -3.65], [3.9, -3.2], [4.7, -2.98], [6, -2.2], [7.2, -1.9], [8.2, -1.7]] },
  hosp: { half: 0.1, line: [[1.0, 1.05], [2.4, 2.05], [4.4, 3.02], [6.85, 4.5]] },
  reps: { half: 0.1, line: [[-0.5, 3.95], [0.65, 4.55], [3.1, 5.45], [5.6, 6.3]] },
  hamn: { half: 0.1, line: [[4.05, -1.15], [5.3, -0.25 + 0.75], [6.3, 1.5], [7.42, 2.7]] },
  vast: { half: 0.1, line: [[-2.55, -3.6], [-2.35, -2.5], [-2.15, -1.4], [-1.9, -0.2], [-1.55, 0.6], [-1.1, 1.2], [-0.55, 1.95], [0.3, 2.85], [1.68, 3.15]] },
  garv: { half: 0.1, line: [[1, -5.65], [0.35, -3.6], [-0.35, -1.9], [-0.95, -0.4], [-1.28, 0.95]] },
  dals: { half: 0.1, line: [[0.3, 2.85], [-0.75, 3.5], [-1.6, 4.05], [-2.9, 4.3], [-3.75, 4.95], [-4.6, 5.55]] },
  albr: { half: 0.13, line: [[-7.55, 1.2], [-8.45, 2.7], [-8.3, 4.6], [-7.4, 6.6], [-5.6, 8.5], [-4.1, 9.7], [-2.2, 10.2], [0.8, 10], [2.9, 9.25]] },
  hage: { half: 0.13, line: [[-2, 7.9], [-2.7, 9], [-2.75, 10.15], [-3.1, 13.2]] },
  sode: { half: 0.13, line: [[2.9, 9.25], [3.2, 10.6], [2.7, 13.3]] },
  lind: { half: 0.13, line: [[5.6, 6.3], [7, 7.5], [8.8, 8.7], [10, 9.2]] },
  sjot: { half: 0.13, line: [[7.3, 3.4], [8.7, 4.7], [10.6, 5.6], [12.1, 6.2]] },
  fins: { half: 0.13, line: [[-4.8, -10.3], [-4.6, -11.5], [-4.2, -12.9]] },
  rail: { rail: true, line: [[3.4, -13.2], [2, -11.9], [1.2, -10.5], [1, -9.2], [1.5, -8.2], [2.7, -7.35], [4.9, -6.17], [6.6, -4.9], [7.6, -4.2], [8.6, -4], [9.5, -4.6], [9.9, -5.8], [9.7, -7.8], [9.6, -9.6]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.08 + h * 0.4)
/** The line that everybody takes: number 3, double track, stop to stop. A ride can follow its `dots`. */
export const LINE = ways.way('tram')
/** How far each of the two tracks is from the middle of it. Trams keep to the right. */
export const LANE = 0.088
/** Its stops, in order. The first and the last are where it turns. */
export const STOPS: [name: string, at: P2][] = [['Marielund', [-1.42, -10.08]], ['Matteusskolan', [-2.0, -7.82]], ['Norr Tull', [0.9, -7]], ['Centralstation', [3.75, -5.6]], ['Rådhuset', [3.55, 0]], ['Hörsalsparken', [0.95, 4.15]], ['Söder Tull', [-0.35, 5.7]], ['Väster Tull', [-6.25, 1.6]], ['Strömbacken', [-8.5, -2.5]], ['Lokegatan', [-11.7, -2.35]]]

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [IRON[0], IRON[1], 0.7, 1.1], [-2.55, -0.35, 0.36, 0.55], [-2.8, 1.5, 1, 0.5], [HALL[0], HALL[1], 0.78, 0.56], [-4.15, 1.75, 0.55, 0.45], [CACTI[0], CACTI[1], 0.85, 0.8], [TRAM[0], TRAM[1], 1.95, 0.62], [TRAM[0], TRAM[1] + 0.95, 1.95, 0.5], [PEKING[0], PEKING[1], 0.85, 0.8], [PEKING[0], PEKING[1] + 1.1, 1, 0.4], [WEATHER[0], WEATHER[1], 1.15, 0.85],
  [TOWNHALL[0], TOWNHALL[1], 0.42, 0.42], [HEDVIG[0], HEDVIG[1], 0.52, 0.32], [OLAI[0], OLAI[1], 0.62, 0.36], [MATTEUS[0], MATTEUS[1], 0.6, 0.4], [STATION[0], STATION[1], 0.75, 0.4], [-0.2, 2.35, 0.34, 0.3], [CHIMNEY[0], CHIMNEY[1], 0.6, 0.35],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.16, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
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
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#8a9a5c'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

/** The water that stands higher than the harbour, in two steps. */
export function ponds(kit: Kit, p: T.Object3D, paint: T.Material) {
  const pos: number[] = [], S = 0.1, zs = Array.from({ length: 160 }, (_, i) => -13.4 + i * S).filter((z) => z < FALL + 0.01).concat(UPPER, FALL).sort((a, b) => a - b), rim = (x: number, z: number) => Math.hypot(x, z) < R - 0.03
  for (let j = 0; j < zs.length - 1; j++) { const a = zs[j], b = zs[j + 1]; if (b - a < 1e-4) continue
    let from: number | undefined; const y = level(-4, (a + b) / 2), flush = (to: number) => { if (from !== undefined) pos.push(from, y, a, from, y, b, to, y, a, to, y, a, from, y, b, to, y, b); from = undefined }
    for (let x = -13.6; x < -1.7; x += S) { const on = wet(x + S / 2, (a + b) / 2) < 0.12 && rim(x, a) && rim(x + S, a) && rim(x, b) && rim(x + S, b); if (on) from ??= x; else flush(x) } flush(-1.7) }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(p, g, paint)
}

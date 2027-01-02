// The ground of Gävle: the river with its bends, the inner bay with its harbour, and the streets, which are crooked south of the water and straight north of it.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, and the level of the town. The water is at 0. */
export const R = 16.5, G = 0.3
/** Away from the camera is this bearing, and then the great esplanade runs straight to the back. */
export const AWAY = 335
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle has twenty units to the kilometre, and the rim is four kilometres away. */
const CENTER = [60.6732, 17.1455], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.32, WIDE = 6.4
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** The inner bay, after the coastline of OpenStreetMap. In the east it is open to the sea. */
const BAY: P2[] = [[11.6, -5.2], [12.6, -5.2], [13.3, -4.7], [14.1, -4.6], [14.5, -3.4], [14.7, -1.8], [14.7, -0.2], [15.3, -0.1], [15.5, -0.9], [16.2, -0.3], [18, 0], [18, 1.5], [16.4, 1.5], [16.1, 3.1], [15.7, 3.9], [15, 4.4], [14.5, 5.3], [14.15, 4.9], [14.2, 3.4], [13.6, 3.3], [13.4, 2], [13.6, 1.4], [13, 0.9], [13.2, 0.1], [12.4, -0.8], [12.4, -1.9], [12.7, -3], [11.9, -3.9]]
const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** The Gavleån comes in from the west with all its bends, and is straight in town because somebody tidied it. */
export const river = line([[-18, -3.5], [-16, -4.6], [-14.6, -6], [-13.1, -7.2], [-12.2, -7.9], [-11, -7.5], [-10.6, -8.6], [-9.6, -8.8], [-8.5, -9.3], [-8.1, -8.6], [-9, -7.4], [-10, -7.1], [-10.9, -6.9], [-10.9, -5.4], [-10.6, -4.6], [-11.2, -3.4], [-10.4, -3.2], [-9.4, -3.9], [-8.3, -4.4], [-7.3, -4], [-6.5, -2.2], [-5.7, -0.5], [-4.9, 0.4], [-4.2, 0.65], [-2.9, -0.12], [-1.6, -0.28], [0.5, -0.38], [3.9, -0.45], [6.4, -0.2], [7.9, -0.55], [9.5, -0.72], [11.3, -0.15], [13.6, 0.55]])
const brook = line([[8.6, -15.4], [9, -13.6], [9.2, -11.8], [9.3, -10.8], [8.8, -9.8], [9.7, -8], [10.8, -6.3], [11.9, -4.9]])
const stream = river.getSpacedPoints(420), beck = brook.getSpacedPoints(120)
/** Half the width of the river: broader by the quays than among the trees. */
export const half = (x: number) => 0.2 + 0.09 * ramp(x, 4.5, 6.5) + 0.12 * ramp(x, 9.5, 11.5)
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let d = 1e9, sea = false
  for (let i = 0, j = BAY.length - 1; i < BAY.length; j = i++) {
    const [ax, az] = BAY[j], [bx, bz] = BAY[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1)))
    d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)); if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) sea = !sea
  }
  let e = sea ? -d : d; for (const p of stream) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - half(p.x)); for (const p of beck) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - 0.13)
  // The north quay is a wall with deep water in front of it.
  return Math.min(e, Math.max(Math.abs(x - 7.75) - 1.35, Math.abs(z + 0.57) - 0.26))
}
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: AWAY, soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.07 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }

/** Where the finds are. */
export const GOAT: P2 = [-1.0, 1.08], CASTLE: P2 = [-2.55, 1.6], HALL: P2 = [-3.95, 2.45], CHURCH: P2 = [-4.75, -1.75], BRIDGE: P2 = [-2.35, -0.2], YARD: P2 = [2.6, 3.35], QUAY: P2 = [7.7, -1.25], TRACK: P2 = [5.9, 10.5]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[-0.6, 0.6, 5.4, G, 1.6], [QUAY[0], QUAY[1], 1.5, G, 0.8], [TRACK[0], TRACK[1], 1.7, G + 0.12, 0.9]]
export const hills = (x: number, z: number) => { let y = G - 0.02 + Math.max(0, metres(x, z) - 8) * 0.0085; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.2, 1.5)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
export const height = (x: number, z: number) => lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.1, 0.15))

const bridge = (at: P2, up: number, open: number, slope: number, over = false) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. Kungsgatan and Rådmansgatan go over the river side by side, and between them lies the esplanade. */
export const ways = chart({
  kung: { half: 0.13, line: [[1, 16.35], [0.75, 13], [0.5, 10.9], [0.25, 9.2], [0.35, 7.5], [0.25, 5], [0.2, 3.5], [0.12, 2], [0.02, 0.8], [-0.03, -0.35], [-0.1, -2], [-0.2, -4], [-0.3, -6], [-0.35, -8], [0, -9.1], [0.8, -10], [1.7, -10.95]] },
  hamnl: { line: [[-12.1, -11], [-9, -10.9], [-6, -10.9], [-3.5, -11], [-1.2, -11.25], [1.5, -11.05], [3.4, -11], [5.3, -11], [7.4, -10.8], [9.3, -10.75], [11, -10.7], [12.4, -10.7]], lifts: [bridge([5.3, -11], 0.5, 0.75, 1.6, true)] },
  radm: { half: 0.13, line: [[0.12, 2], [0.75, 1.35], [1.0, 0.6], [1, -0.4], [0.96, -1.5], [0.8, -3], [0.5, -5.9], [0.25, -7.3], [-0.35, -8.2]] },
  drott: { half: 0.12, line: [[-5.5, -2.75], [-4.4, -2.75], [-3, -2.7], [-1.1, -2.92], [0.5, -3], [2.5, -2.88], [4.6, -2.6]] },
  stak: { half: 0.13, line: [[-6.5, -4.7], [-4, -5.45], [-2, -5.85], [0, -6], [2, -5.9], [4, -5.65], [5.2, -5.4], [6.35, -5.2]], lifts: [bridge([5.25, -5.4], 0.44, 0.4, 0.7, true)] },
  espl: { half: 0.12, line: [[4.1, -5.65], [4.35, -4.4], [4.6, -2.6], [4.72, -1.4], [4.75, -0.4], [4.85, 1], [4.85, 2.6], [4.6, 4.6], [4.2, 6.9]], lifts: [bridge([4.2, 6.9], 0.47, 0.1, 1.4)] },
  kas: { line: [[-6.6, 6.75], [-4.5, 7.15], [-2, 7.5], [0.35, 7.55], [2.5, 7.3], [4.1, 7], [5.05, 6.75], [6.6, 6.2], [8.2, 5.8], [10, 6.1], [10.05, 5], [8.8, 3.6], [6.35, 1.1]], lifts: [bridge([5.05, 6.75], 0.5, 0.75, 0.85, true)] },
  falt: { line: [[6.6, 6.2], [6.25, 4.6], [6.3, 2.6], [6.35, 1.1], [6.35, -0.2], [6.2, -1.6], [6.3, -3.4], [6.35, -5.2], [6.9, -6.6], [7, -8.2], [7.1, -9.4], [7.4, -10.8]] },
  park: { line: [[-6.5, -4.7], [-6.05, -3.5], [-6.35, -2.4], [-7.1, -0.9], [-7.55, 0.8], [-7.7, 2.6], [-7.4, 4.5], [-6.6, 6.75], [-5, 8.8], [-2.7, 10.1], [-1, 10.7], [0.5, 10.9]] },
  vast: { line: [[-16.2, -1.9], [-14.4, -4.3], [-12.6, -6], [-10.9, -6.2], [-8.8, -6.1], [-7.2, -5.6], [-6.5, -4.7]] },
  valbo: { half: 0.12, line: [[-7.2, -5.6], [-5, -6.75], [-2.5, -7.35], [-0.35, -7.6]] },
  bergs: { half: 0.13, line: [[-15.8, 4.4], [-12, 3.35], [-10.3, 2.6], [-7.7, 2.9], [-5.5, 3.45], [-3, 3.65], [0.2, 3.7]] },
  // The Old Bridge itself is not here: it has to be able to go.
  gamla: { half: 0.11, line: [[-2.3, -2.75], [-2.36, -1.6], [-2.35, -0.55]] },
  slott: { half: 0.11, line: [[-2.35, 0.14], [-2.2, 0.36], [-1.2, 0.2], [0.02, 0.18]] },
  skepp: { half: 0.13, line: [[6.35, 0.45], [8, 0.2], [9.7, 0.1], [11, 0.75], [11.9, 2.1], [12.1, 3.2]] },
  alder: { half: 0.13, line: [[6.2, -2.45], [8.5, -2.35], [10.4, -2.3], [11.3, -1.9]] },
  sorby: { half: 0.14, line: [[6.6, 6.2], [6.3, 7.6], [6.9, 8.8], [8.6, 9.4], [10.4, 10], [12, 11.1]] },
  rail: { rail: true, line: [[2.6, 16.2], [3, 14], [3.4, 11.6], [4, 9.4], [5, 6.9], [5.5, 4.8], [5.6, 2.6], [5.58, 0.5], [5.55, -0.6], [5.45, -1.8], [5.35, -3.5], [5.22, -5.4], [5.1, -8], [5.3, -11], [5.4, -13.6], [5.2, -15.6]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.1 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [GOAT[0], GOAT[1], 0.8, 0.85], [-0.8, 2.15, 0.6, 0.5], [CASTLE[0], CASTLE[1], 0.75, 0.72], [HALL[0] + 0.1, HALL[1], 1.15, 0.95], [CHURCH[0], CHURCH[1], 0.95, 0.42], [CHURCH[0] + 0.25, -0.75, 1.1, 0.6], [-2.35, -1.25, 1.0, 0.75], [-2.3, 0.5, 0.9, 0.25],
  [0.45, -1.85, 0.42, 0.42], [0.45, -4.2, 0.55, 1.8], [0.1, -6.55, 0.35, 0.35], [YARD[0], YARD[1], 0.85, 0.85], [YARD[0], 4.55, 0.7, 0.4], [QUAY[0], QUAY[1], 1.35, 0.75], [TRACK[0] + 0.2, TRACK[1], 1.6, 1.0], [TRACK[0], 12.0, 1.1, 0.7], [-7.75, -2.55, 0.5, 0.5], [5.05, -1.7, 0.28, 0.62], [-1.75, 2.95, 0.55, 0.42],
  [11, -3.6, 1.1, 0.9], [12.3, -2.1, 0.5, 1],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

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
  // The edge, white like the country outside, so that no brown crack shows between the two.
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#dfe8f2'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

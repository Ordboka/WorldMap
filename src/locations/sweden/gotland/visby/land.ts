// The ground of Visby: the real shore and harbour, the town that climbs from the sea to the klint, and the ring wall where it stands.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, and the level of the quays and the old harbour. The sea is at 0. */
export const R = 16, G = 0.2
/** Away from the camera is this bearing: from the sea, straight at the wall. Thirteen units to the kilometre. */
export const AWAY = 115
const CENTER: [number, number] = [57.6407, 18.2952], PER = 13, MID: P2 = [0.75, 0.8], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180)
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST * PER, n = (lat - CENTER[0]) * 110.57 * PER; return [e * CO - n * SI - MID[0], -(e * SI + n * CO) - MID[1]] }
/** Churches lie east to west: with this turn their +x looks east and their +z south. */
export const EASTWARD = (AWAY * Math.PI) / 180

/** The shore from north (left) to south (right), after OpenStreetMap. The long breakwater is built by the harbour itself. */
const SHORE: P2[] = [[-30, -0.8], [-23.34, 0.31], [-18.81, 1.13], [-16.32, 1.3], [-15.42, 1.2], [-12.96, 1.96], [-11.36, 2.22], [-9.05, 2.92], [-7.03, 2.97], [-5.5, 3.2], [-4.58, 3.24], [-1.83, 3.34], [-1.51, 3.25], [1.04, 4], [1.88, 4.45], [2.19, 5.23], [3.57, 5.92], [4.64, 6.62], [5.69, 7.6], [6.36, 7.83], [7.27, 8.3], [7.35, 8], [8.42, 7.71], [8.46, 7.4], [8.26, 7.13], [6.98, 7.4], [6.15, 7.18], [5.8, 7.03], [4.63, 5.85], [4.77, 5.72], [4.27, 5.3], [4.64, 5.01], [7.16, 5.68], [7.26, 4.85], [4.26, 3.57], [4.45, 2.73], [5.72, 3.03], [6.15, 3.53], [6.43, 3.22], [8.98, 4.63], [8.94, 5.28], [9.47, 4.62], [10.05, 4.76], [9.77, 6.03], [9.84, 6.15], [10.14, 4.8], [11.76, 5.04], [11.84, 5.77], [9.99, 6.28], [9.66, 6.77], [12.25, 6.47], [12.32, 7.21], [14.47, 7.2], [14.56, 7.99], [17.07, 7.35], [24, 6], [30, 9], [30, -30], [-30, -30]]
/** The quays: straight edges that the coarse ground cannot draw. */
export const QUAYS: P2[][] = [[[3.9, 2.3], [4.45, 2.73], [4.26, 3.57], [7.26, 4.85], [7.16, 5.68], [4.64, 5.01], [4.27, 5.3], [3.3, 4.9], [3.5, 3]], [[4.77, 5.72], [4.63, 5.85], [5.8, 7.03], [6.98, 7.4], [8.26, 7.13], [8.46, 7.4], [8.42, 7.71], [7.35, 8], [7.27, 8.3], [6.36, 7.83], [5.69, 7.6], [4.64, 6.62], [3.57, 5.92], [3.6, 5.1]], [[5.72, 3.03], [6.15, 3.53], [6.43, 3.22], [8.98, 4.63], [8.94, 5.28], [9.47, 4.62], [10.05, 4.76], [9.77, 6.03], [9.84, 6.15], [10.14, 4.8], [11.76, 5.04], [12.1, 4.5], [9, 3.75], [6, 2.7]], [[11.76, 5.04], [11.84, 5.77], [9.99, 6.28], [9.66, 6.77], [12.25, 6.47], [12.32, 7.21], [14.47, 7.2], [14.56, 5.8], [12.3, 4.8]]]
/** The ring wall. By the sea it is one straight line; towards the land it goes round by the three gates. */
export const SEAWALL: P2[] = [[-8.98, 2.32], [-5.2, 2.6], [-1.75, 2.93], [-1.44, 2.82], [-0.29, 2.06], [0.64, 0.96]], GATES = { north: [-7.86, -2.45] as P2, east: [1.1, -4.4] as P2, south: [8.02, -2.12] as P2, snack: [-8.97, 1.92] as P2 }
export const LANDWALL: P2[] = [[-8.98, 2.32], [-8.79, 0.97], [-8.62, -0.05], [-8.31, -0.92], [-8, -1.7], [-7.84, -2.5], [-7.28, -2.92], [-6.48, -3.36], [-5.55, -3.6], [-4.6, -3.79], [-3.4, -4.04], [-2.8, -4.33], [-1.43, -4.48], [-0.08, -4.46], [1.1, -4.38], [2.41, -4.15], [3.55, -3.84], [4.33, -3.6], [5.68, -3.02], [7.54, -2.45], [7.98, -2.14], [8.6, -0.55], [9.13, 0.79], [9.19, 1.2], [8.98, 1.85], [8.45, 2.65]]
/** The part by the old harbour was pulled down in the 1800s: there is only a line in the paving. */
export const TOWN: P2[] = [...LANDWALL, [5.93, 1.56], [3.96, 1.42], [2.5, 0.8], ...[...SEAWALL].reverse()]
/** The edge of the klint, with the upper town behind it. */
export const KLINT: P2[] = [[-7.05, -2.68], [-6.4, -2.42], [-5.5, -2.5], [-4.35, -2.62], [-3.4, -2.82], [-2.5, -2.82], [-1.6, -2.72], [-0.6, -2.5], [0.55, -2.62], [1.6, -2.1], [2.6, -1.85], [3.3, -1.5], [4.6, -1.0], [6, -0.5]]

export const inside = (ring: P2[], x: number, z: number) => { let k = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, az] = ring[j], [bx, bz] = ring[i]; if (az > z !== bz > z && x < ax + ((z - az) * (bx - ax)) / (bz - az)) k = !k } return k }
/** The nearest point of a line. */
export const beside = (line: P2[], x: number, z: number, closed = false) => { let d = 1e9, px = 0, pz = 0, dx = 1, dz = 0; for (let i = closed ? 0 : 1; i < line.length; i++) { const [ax, az] = line[(i + line.length - 1) % line.length], [bx, bz] = line[i], ux = bx - ax, uz = bz - az, l = ux * ux + uz * uz || 1, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / l)), e = Math.hypot(x - ax - ux * q, z - az - uz * q); if (e < d) { d = e; px = ax + ux * q; pz = az + uz * q; dx = ux / Math.sqrt(l); dz = uz / Math.sqrt(l) } } return { d, px, pz, dx, dz } }

const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER, away: AWAY, soft: 1 })
const metres = (x: number, z: number) => raw.metres((x + MID[0]) / PER, (z + MID[1]) / PER)
/** Level ground for the finds: [x, z, how far, how high, how long the slope]. */
export const SITES: Record<string, [number, number, number, number, number]> = { dom: [-3.3, -1.85, 0.78, 0.9, 0.35], karin: [0.0, -1.5, 0.74, 0.8, 0.35], square: [-1.6, -1.2, 0.5, 0.8, 0.35], park: [0.6, 2.5, 1.0, G, 0.5], garden: [-5.3, 1.75, 0.6, 0.3, 0.5], shore: [-5.6, 2.9, 0.5, 0.17, 0.35], rams: [2.75, 4.3, 0.7, G, 0.4], gate: [1.1, -5.35, 0.95, 1.36, 0.5], behind: [1.05, -4.0, 0.3, 1.36, 0.4] }
export const hills = (x: number, z: number) => {
  // Real heights are thirty metres to a step, which turns a cliff into a slope. Near its edge the ground of half a unit further away counts, on both sides.
  const k = beside(KLINT, x, z), W = 0.55; let u = x, v = z
  if (k.d < W) { const up = (z - k.pz) * k.dx - (x - k.px) * k.dz < 0 ? 1 : -1; u = k.px + k.dz * up * W; v = k.pz - k.dx * up * W }
  let y = G - 0.02 + Math.max(0, metres(u, v) - 6) * 0.034
  for (const [a, b, r, h, soft] of Object.values(SITES)) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  return y
}
const known = new Map<string, number>()
/** How far it is to the shore: above zero on land, below zero in the water. */
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = beside(SHORE, x, z, true).d * (inside(SHORE, x, z) ? 1 : -1))); return d }
export const height = (x: number, z: number) => { const d = wet(x, z); return lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(d, -0.12, 0.2)) }

/** Streets after the map: crooked inside the wall, wide outside it. */
export const ways = chart({
  magnus: { half: 0.15, line: [[-16.3, -8.2], [-13, -6.9], [-10.71, -6], [-9.4, -5.6], [-8, -5.85], [-6.63, -6.15], [-3.39, -5.85], [-1.48, -6.2], [0.69, -5.85], [3.4, -5.35], [6, -4.8], [8.59, -4], [10.4, -2.6], [12, -1.63], [14, -1.45], [16.5, -1.1]] },
  oster: { half: 0.14, line: [[2.4, -16.4], [2.55, -12], [2.09, -9], [1.5, -6.9], [1.15, -5.6]] },
  norder: { half: 0.12, line: [[-9.45, -5.6], [-9.15, -4.2], [-8.8, -3.3], [-8.2, -2.7], [-7.86, -2.45], [-7.5, -2.2], [-6.9, -1.75], [-6.23, -1.36], [-5.7, -1.2], [-4.85, -0.95], [-4.1, -0.5], [-3.32, 0.32]] },
  soder: { half: 0.12, line: [[11.4, -1.95], [10, -1.85], [8.7, -2.02], [8.1, -2.02], [7.6, -1.8], [6.4, -2.02], [4.4, -2.42], [2.16, -2.68], [1.35, -2.5]] },
  hansa: { half: 0.13, line: [[-16.3, -11.6], [-12, -11.2], [-8.53, -10.7], [-5.78, -9.8], [-2, -9.3], [2.09, -9], [4.35, -8.33], [5.6, -7.2], [7.4, -5.9], [9.63, -4.9], [11.2, -3.4], [12, -1.63]] },
  farje: { half: 0.14, line: [[3.41, 4.4], [3.62, 3.6], [3.8, 2.95], [4.16, 2.35], [5.6, 2.55], [7.54, 3.12], [8.95, 3.5], [11.11, 3.85], [13.6, 4.7], [16.3, 5.5]] },
  strandv: { half: 0.09, line: [[-9.4, 2.68], [-7.6, 2.72], [-6, 2.84], [-4.2, 2.98], [-2.4, 3.13], [-1.7, 3.12], [-1.2, 3.08], [-0.26, 3.12], [0.97, 3.66], [1.7, 3.95], [2.46, 4.02], [3.41, 4.4]] },
  strandg: { half: 0.09, line: [[-3.07, 2.4], [-2.26, 2.35], [-1.5, 2.0], [-0.9, 1.5], [-0.27, 0.84], [0.51, 0.5], [1.5, 0.58], [2.47, 0.78], [4.2, 1.14], [5.93, 1.6], [7.3, 2.05]] },
  hans: { half: 0.09, line: [[-3.32, 0.32], [-2.6, 0.24], [-1.4, 0.08], [-0.7, -0.35], [0.3, -0.55], [1.6, -0.68], [2.62, -0.6], [4.34, -0.16], [5.89, 0.5], [7.2, 0.75], [8.6, 0.72]] },
  kyrko: { half: 0.085, line: [[1.21, -2.42], [0.2, -2.46], [-0.3, -2.44], [-0.9, -2.2], [-1.4, -1.95], [-2.0, -1.75], [-2.32, -1.2], [-2.75, -0.8], [-3.5, -0.62], [-4.1, -0.5]] },
  hast: { half: 0.09, line: [[2.47, 0.78], [2.66, -0.3], [2.5, -1.2], [2.0, -1.95], [1.35, -2.5], [1.0, -3.1], [1.05, -4], [1.1, -4.4], [1.15, -5.6]] },
  tran: { half: 0.08, line: [[-3.32, 0.32], [-3.95, 0.6], [-5.6, 0.5], [-7.2, 0.44], [-8.4, 0.4]] },
  fisk: { half: 0.06, line: [[-2.66, 2.38], [-2.75, 1.7], [-2.8, 1.1], [-3.1, 0.65], [-3.32, 0.32]] },
  mur: { half: 0.075, line: [[-7.1, -2.45], [-5.9, -3.05], [-4.4, -3.4], [-2.9, -3.72], [-1.2, -3.98], [0.2, -3.95], [1.05, -4]] },
  sodm: { half: 0.075, line: [[1.05, -4], [2.4, -3.72], [3.8, -3.32], [5.5, -2.65], [6.6, -2.25], [7.6, -1.8]] },
  donner: { half: 0.09, line: [[2.47, 0.78], [2.2, 1.7], [1.9, 2.7], [1.68, 3.3], [1.7, 3.95]] },
  hamn: { half: 0.09, line: [[2.47, 0.78], [3.3, 1.4], [3.95, 1.85], [4.16, 2.35]] },
  goran: { half: 0.1, line: [[-8.8, -3.3], [-9.6, -2.8], [-10.6, -1.8], [-11.3, -0.9], [-12.6, -0.7], [-14.6, -1], [-16.3, -1.35]] },
  snack: { half: 0.1, line: [[-9.4, 2.68], [-9.35, 1.9], [-10.4, 1.35], [-12.4, 1.05], [-14.2, 0.55], [-16.2, 0.5]] },
}, (x, z) => hills(x, z), (x, z, half) => wet(x, z) < 0.05 + half * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [-3.3, -1.85, 0.62, 0.78], [-4.2, -1.55, 0.34, 0.36], /* the cathedral */ [0, -1.5, 0.72, 0.8], /* Sankta Karin */ [-1.5, -1.2, 0.72, 0.42], /* the square */ [0.55, 2.4, 1.05, 1.15], /* Almedalen */ [-4.6, 1.75, 1.4, 0.62], /* the botanical garden */ [-1.55, 2.86, 0.3, 0.3], [-5.6, 3, 1.3, 0.45], [2.55, 4.45, 1.0, 0.6], /* the rams */
  [1.1, -5.3, 1.35, 0.95], /* outside the east gate */ [-6.2, -0.5, 0.4, 0.62], [-1.6, -0.42, 0.3, 0.36], [-2.15, -0.28, 0.3, 0.36], [-4.2, 0.02, 0.32, 0.45], [3.55, -1.04, 0.42, 0.5], [-4.87, -1.62, 0.28, 0.3], [-1.1, 0.75, 0.3, 0.3], /* the old pharmacy */
  [3.0, 3.35, 0.45, 0.75], [10.7, 5.6, 1.5, 1.5], [6.3, 5.1, 1.2, 0.6], [6.2, 7.2, 1.4, 0.8], [-11.6, 0.1, 1.2, 0.55], [5.0, 3.3, 0.9, 0.7],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.2, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The island in flat facets. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const all = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = all.get(k); if (y === undefined) all.set(k, (y = height(...corner(i, j)))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5 || Math.max(...ys) < -0.1) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * Math.PI * 2, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#a3ab62').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

// The ground of Mora: a town on a neck of land between two lakes, with real shores and real hills, and the roads.
import * as T from 'three'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import relief from './relief.json'
import shores from './shore.json'

/** Mora church, and where it stands. Directions from there are true. Distances shrink more the further out you get, so that the town has room for its people and Gesundaberget, 15 kilometres away, still fits. The shores in shore.json went through the same sums. */
const MID: P2 = [61.0072, 14.5415], SHIFT: P2 = [-1.5, -6], A = 10.5, P = 0.28, C = 0.03
export const R = 16.8
const EAST = 111.32 * Math.cos((MID[0] * Math.PI) / 180)
export const at = (lat: number, lon: number): P2 => { const x = (lon - MID[1]) * EAST, z = (MID[0] - lat) * 110.57, km = Math.hypot(x, z) || 1e-9, k = (A * ((km + C) ** P - C ** P)) / km; return [x * k + SHIFT[0], z * k + SHIFT[1]] }
const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), WIDE = 111.32 * Math.cos((relief.lat0 * Math.PI) / 180), OFF: P2 = [(MID[1] - relief.lon0) * WIDE, (relief.lat0 - MID[0]) * 110.57]
/** Metres above the sea, at a spot on the island. */
export function metres(x: number, z: number) {
  x -= SHIFT[0]; z -= SHIFT[1]; const r = Math.hypot(x, z) || 1e-9, k = ((r / A + C ** P) ** (1 / P) - C) / r, u = (x * k + OFF[0]) / cell + (cols - 1) / 2, v = (z * k + OFF[1]) / cell + (rows - 1) / 2
  const c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), a = Math.min(1, Math.max(0, u - c)), b = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), a), lerp(m(0, 1), m(1, 1), a), b)
}
/** Österdalälven, from the west through the town, and the short river that comes down from Orsasjön to meet it. */
const RIVERS: [half: number, line: P2[]][] = [
  [0.24, [[-15.9, -13.4], [-14.6, -12.7], [-13.7, -11.9], [-12.9, -11.7], [-12.4, -11], [-11.2, -10.4], [-9.7, -11], [-9.3, -10.4], [-9.25, -8.1], [-8.95, -7.6], [-8.35, -7.86]]],
  [0.3, [[-8.35, -7.86], [-6.5, -9.97], [-5.43, -10.65], [-4.31, -11.05], [-2.3, -11.07], [-0.07, -10.67], [3.61, -9.58], [4.68, -10.39], [5.5, -10.55], [6.81, -9.45], [6.95, -8.6], [6.35, -7.2], [6.15, -5], [6.05, -3.4]]],
  [0.24, [[4.6, -14.6], [5.4, -13.2], [6.3, -11.6], [6.85, -9.6]]],
]
const reach = (x: number, z: number, [a, b]: P2, [c, e]: P2) => { const k = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2 || 1))); return Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k)) }
/** How far from the water: more than nothing on land, less out on the lake. */
export function inland(x: number, z: number) {
  let d = 1e9, wet = false
  for (const s of shores as P2[][]) for (let i = 0, j = s.length - 1; i < s.length; j = i++) { const [a, b] = s[i], [c, e] = s[j]; d = Math.min(d, reach(x, z, s[i], s[j])); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) wet = !wet }
  let y = wet ? -d : d
  for (const [half, l] of RIVERS) for (let i = 1; i < l.length; i++) y = Math.min(y, reach(x, z, l[i - 1], l[i]) - half)
  return y
}
export const LAKE = 0.2
export const CHURCH: P2 = [-1.85, -6.35], BELFRY: P2 = [-0.25, -7.0], ZORN: P2 = [-4.35, -7.05], GARDEN: P2 = [-4.3, -6.0], PORTAL: P2 = [1.6, -6.95], NUSNAS: P2 = [9.95, 4.15], CLOCKS: P2 = [-3.7, 4.9], KNIFE: P2 = [-7.7, -12.7], HORN: P2 = [-5.3, 12.7], ISLAND: P2 = [4.55, 10.15], STATION: P2 = [4.75, -6.8], BOATS: P2 = [4.3, 5.1], JETTY: P2 = [5.55, 7.35], SOUP: P2 = [-10, -0.2]
const SITES: [spot: P2, r: number, y: number][] = [[CHURCH, 1.05, 0.44], [BELFRY, 0.6, 0.44], [ZORN, 0.95, 0.44], [GARDEN, 0.85, 0.42], [PORTAL, 0.95, 0.42], [[0.3, -6.2], 0.9, 0.42], [NUSNAS, 1.15, 0.42], [CLOCKS, 1.25, 0.46], [KNIFE, 1.15, 0.62], [HORN, 1.35, 1.0], [ISLAND, 0.6, 0.62], [STATION, 0.5, 0.42], [[6, 7.9], 0.45, 0.36], [SOUP, 1.85, 0.68]]
/** The height of these is written down, so that others can stand on it before the ground is there. */
export const level = (spot: P2) => SITES.find(([p]) => p === spot)![2]

/** The ground before anybody built a road. */
function land(x: number, z: number) {
  const e = 0.3, d = inland(x, z); if (d < -0.45) return LAKE - 0.4
  const m = (metres(x, z) * 2 + metres(x + e, z) + metres(x - e, z) + metres(x, z + e) + metres(x, z - e)) / 6
  let y = LAKE + 0.14 + Math.max(0, m - 161) * 0.0052
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + 0.9))
  return lerp(LAKE - 0.22, y, ramp(d, -0.2, 0.5))
}
const HIGHWAY = 0.16, STREET = 0.135, LANE = 0.11
export const ways = chart({
  e45: { half: HIGHWAY, line: [[-14.2, 8.9], [-11.9, 9], [-9.8, 9.4], [-8, 8.7], [-8.3, 6.9], [-9, 5.2], [-7.8, 3.95], [-6.4, 3.9], [-5.6, 3], [-4.4, 2.2], [-4.2, 0.6], [-2.8, -0.7], [-2.8, -1.8], [-1.3, -2.75], [0.3, -4.05], [1.5, -4.95], [2.65, -5.9], [3, -7.2], [3.05, -8.4], [4.4, -8.05], [5.6, -7.5], [6.6, -7.3], [8.3, -7]], lifts: [{ at: [6.4, -7.3], up: 0.12, open: 0.35, slope: 0.9 }] },
  orsa: { half: HIGHWAY, line: [[8.3, -7], [8.3, -8.4], [7.95, -10], [7.3, -12], [6.6, -14.6], [6.6, -15.5]] },
  r70: { half: HIGHWAY, line: [[8.3, -7], [9.5, -6.1], [10.6, -5.7], [11.9, -2.9], [12.75, -1.7], [12.9, 0.5], [13, 1.8], [13.6, 3.8], [15.1, 4.2], [16.3, 4.2]] },
  alv: { half: HIGHWAY, line: [[3.05, -8.4], [2.3, -8.75], [0.8, -9.05], [-0.8, -9.35], [-1.5, -10.3], [-2.1, -11.7], [-2.6, -13.8], [-3.8, -15], [-6.2, -15.6]], lifts: [{ at: [-1.8, -10.95], up: 0.15, open: 0.4, slope: 0.9 }] },
  badstu: { half: LANE, line: [[-0.8, -9.35], [0, -8.2], [0.72, -7.4], [0.66, -5.7], [1.5, -4.95]] },
  vasa: { half: LANE, line: [[0.66, -5.7], [-0.6, -5.05], [-2.4, -4.85], [-4.7, -4.85], [-6.6, -4.2], [-7.3, -4.4]] },
  oxberg: { half: STREET, line: [[-2.8, -1.8], [-4.4, -2.1], [-6, -2.9], [-7.3, -4.4], [-8.9, -6.6], [-10.5, -7.3], [-12.2, -7.3], [-12.7, -9], [-13.4, -10.1]] },
  ryssa: { half: LANE, line: [[-8, 8.7], [-6.4, 9.5], [-5.4, 10.2], [-3.1, 11.2], [-1.3, 11.8], [0.6, 11.95], [2.2, 12.7], [4.2, 13.2], [4.8, 14.6], [4.6, 16.1]] },
  bridge: { half: LANE, line: [[-1.3, 11.8], [0.2, 11.2], [1.6, 10.85], [3, 10.7], [3.9, 9.6]], lifts: [{ at: [0.6, 11.1], up: 0.21, open: 1, slope: 0.9 }] },
  sund: { half: LANE, line: [[3.9, 9.6], [2.6, 9.55], [1.2, 9.35], [0.4, 8.7], [-1, 8.6], [-2.1, 8.2], [-2.7, 6.9], [-4.6, 6.25], [-6.2, 5.6], [-7.8, 3.95]], lifts: [{ at: [-0.55, 8.6], up: 0.14, open: 0.4, slope: 0.8 }] },
  vinas: { half: LANE, line: [[-4.4, 2.2], [-3.1, 3.2], [-2.2, 3.62], [-1.2, 4.2], [-1.3, 5.5], [-2.7, 6.9]] },
  nusnas: { half: LANE, line: [[9.5, -6.1], [10.3, -4.4], [10.5, -3.5], [9.6, -1.2], [9.4, 0.6], [9.9, 1.6], [10.8, 2.5], [12, 2.3], [13, 1.8]] },
  berg: { half: LANE, line: [[8.15, -9.3], [8.6, -10.8], [8.9, -12], [9, -13], [10.2, -12.6], [10.7, -12.8]] },
  ostnor: { half: LANE, line: [[-5.2, -15.45], [-6.2, -14.4], [-7.6, -13.9], [-9.2, -13.2], [-10.8, -12.1], [-12.1, -10.7], [-12.7, -9]] },
  // The line to Stockholm, along the lake and out on the point, and the one that goes north for a thousand kilometres.
  rail: { rail: true, line: [[16, 5.2], [14.6, 5.1], [13.3, 4.7], [12.35, 2.9], [11, 0.9], [9, -2.2], [7.5, -3.3], [7.1, -5.5], [6.6, -6.45], [5.7, -6.75], [4.4, -7.4], [3.75, -7], [3.35, -6], [2.3, -4.85], [1.2, -3.85], [-0.1, -2.6], [-1.5, -1.7]], lifts: [{ at: [1.7, -4.3], up: 0.17, open: 1.3, slope: 1.6 }] },
  north: { rail: true, line: [[7.15, -5.2], [7.4, -7], [7.5, -8.8], [7.1, -10.4], [6.1, -12.7], [5.8, -15.75]], lifts: [{ at: [7.15, -5.2], up: -0.12, open: 0.6, slope: 0.9 }] },
}, land, (x, z) => inland(x, z) < 0.02)
export const height = (x: number, z: number) => (inland(x, z) < -0.3 ? land(x, z) : ways.bed(x, z, land(x, z)))
/** The dots of a road, from one spot to another. */
export const leg = (name: string, a?: P2, b?: P2) => { const l = ways.way(name).dots, near = ([x, z]: P2) => l.reduce((n, d, i) => (Math.hypot(d.x - x, d.z - z) < Math.hypot(l[n].x - x, l[n].z - z) ? i : n), 0), i = a ? near(a) : 0, j = b ? near(b) : l.length - 1; return i <= j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse() }

const GRID = 0.28, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** Where the blueberries are. Every picker has a clearing. */
export const BERRIES: P2[] = [[-11.6, 2.2], [-10.5, 3.2], [-7.4, -0.2], [-13.6, -2.4], [-9.8, 12.2], [2.9, 14.4]]
/** Where the farmers are: low land, not too far from the water. The rest is forest. */
export const farmed = (x: number, z: number) => metres(x, z) < 214 + 26 * Math.sin(x * 0.9 + 2 * Math.sin(z * 0.5)) && Math.sin(x * 0.75 + 1) * Math.cos(z * 0.62 - 0.4) > -0.55
/** Late in August: stubble beside green, the second hay, and the first birch that could not wait. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), h = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  const FIELDS = [['#d9bd62', '#d4b65a', '#dfc56e'], ['#8fae52', '#97b558', '#88a84e'], ['#a9bb5e', '#b1c166', '#a3b459'], ['#c9b562', '#cfbb6a', '#c2ae5a'], ['#7f9f4b', '#86a751', '#7a9947']]
  const tint = (u: number, v: number, y: number, steep: number, k: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)]
    if (y < LAKE + 0.05) return pick('#cbb98a', '#c2b184', '#d2c293')
    if (steep > 0.8) return pick('#7b8a5a', '#8b8f6c', '#74824f')
    // Long narrow strips: here every farm was divided among all the children.
    if (farmed(u, v)) { const i = Math.round(u / GRID - 0.5), j = Math.round(v / GRID - 0.5), I = Math.floor(i / 9), J = Math.floor(j / 8), s = Math.floor((dice(I, J) > 0.45 ? i : j) / (dice(J, I) > 0.5 ? 2 : 3)); return pick(...FIELDS[Math.floor(dice(s, I * 7 + J) * 5)]) }
    return pick('#6d8f48', '#64863f', '#76964d', '#5f8140')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, h(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]; if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID || Math.max(...q.map((v) => v[1])) < LAKE - 0.03) continue
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5) continue
      c.set(tint((i + 0.5) * GRID, (j + 0.5) * GRID, (ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j))); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 140; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 140) * Math.PI * 2, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, Math.max(LAKE, height(x, z)), z] }); c.set('#7d6048').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = h(i, j), b = h(i + 1, j), d = h(i, j + 1), e = h(i + 1, j + 1); return Math.max(LAKE + 0.004, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
}

// ---------- on the water ----------
/** The two boats of the story, and the lanes of everybody else. */
export const LONG: P2[] = [[5.9, 3.9], [6.2, 4.8], [6.5, 5.5], [6.9, 6.1], [7.3, 6.7]], SMALL: P2[] = [[5.2, 3.9], [5.3, 4.8], [5.05, 5.7], [5.15, 6.4], [5.6, 6.92]]
export const LANES: Record<'steamer' | 'crew' | 'sail' | 'north', P2[]> = {
  steamer: [[8.6, 8.2], [10.2, 7.7], [11.7, 8.3], [12.2, 9.4], [11.2, 10.5], [9.6, 11.2], [8.4, 11], [7.9, 9.8]],
  crew: [[6.9, 0.3], [7.6, 1.2], [7.7, 2.5], [7.2, 3.2], [6.5, 2.7], [6.2, 1.5]],
  sail: [[9.9, 9], [10.6, 8.9], [10.9, 9.4], [10.2, 9.8]],
  north: [[2, -3], [3.1, -3.2], [3.5, -2.5], [2.6, -1.6], [1.7, -2]],
}

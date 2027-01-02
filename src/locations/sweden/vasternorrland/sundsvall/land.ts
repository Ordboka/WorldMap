// The ground of Sundsvall: the real shore of the bay, of the sound and of Alnön, real hills on both sides of the town, and a level floor for the Stone Town.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import coast from './coast.json'
import data from './relief.json'

/** The rim, and the level of the town. The sea is at 0. */
export const R = 19.4, G = 0.3
/** Away from the camera is this bearing, and the streets of the Stone Town lie square. */
export const AWAY = 15
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle of town has thirteen units to the kilometre, and the airport 15 kilometres away still fits. */
const CENTER = [62.3906, 17.3085], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.35, WIDE = 4.6
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** A straight line on the map is a bend here, so long ones get more points. */
const ring = (flat: number[]): P2[] => Array.from({ length: flat.length / 2 }, (_, i) => { const [a, b] = [flat[i * 2], flat[i * 2 + 1]], [c, d] = [flat[(i * 2 + 2) % flat.length], flat[(i * 2 + 3) % flat.length]], n = Math.ceil(Math.hypot(c - a, (d - b) / 2) / 0.04); return Array.from({ length: n }, (_, k) => at(lerp(a, c, k / n), lerp(b, d, k / n))) }).flat()
const lands = [coast.mainland, coast.alnon, ...coast.isles].map(ring)
/** The Selångersån runs along the north side of the Stone Town. */
export const river = new T.CatmullRomCurve3(([[-21, -3.4], [-17, -2], [-14.2, -1.5], [-11.87, -1.14], [-10.29, -0.75], [-8.9, 0.1], [-7.7, 0.35], [-6.7, -0.5], [-5.4, -0.85], [-4.17, -0.95], [-2.2, -1.72], [-0.4, -2.35], [1, -2.86], [2, -2.98]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
const stream = river.getSpacedPoints(300), HALF = 0.2
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let d = 1e9, dry = false
  for (const line of lands) {
    let inside = false
    for (let i = 0, j = line.length - 1; i < line.length; j = i++) {
      const [ax, az] = line[j], [bx, bz] = line[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1)))
      d = Math.min(d, (x - ax - ux * q) ** 2 + (z - az - uz * q) ** 2)
      if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) inside = !inside
    }
    dry ||= inside
  }
  let e = 1e9; for (const p of stream) e = Math.min(e, (p.x - x) ** 2 + (p.z - z) ** 2)
  return dry ? Math.min(Math.sqrt(d), Math.sqrt(e) - HALF) : -Math.sqrt(d)
}
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: AWAY, soft: 2 })
/** Far out a step on the island is kilometres long, so the hills are averaged over that much ground, and lower. */
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = Math.min(15.2, NEAR * (Math.exp(r / WIDE) - 1)), u = (x / r) * km, v = (z / r) * km, o = km * 0.09; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return (m / 6) * lerp(1, 0.5, ramp(r, 9, 18)) }

/** Level ground for the finds: [x, z, how far, how high, how long the slope]. */
export const SITES: Record<string, [number, number, number, number, number]> = { town: [-0.2, 0.55, 4.1, G, 1.2], north: [-4.55, -4.75, 1.3, 0.92, 0.9], volcano: [6.2, -14.2, 1, 0.42, 0.7], tower: [2.1, -17.75, 1.1, G, 0.6], under: [9.35, 1.1, 0.6, 0.32, 0.5], shore: [10.6, 2.1, 0.4, 0.34, 0.45] }
export const hills = (x: number, z: number) => {
  let y = G - 0.06 + Math.max(0, metres(x, z) - 4) * 0.0075
  for (const [a, b, r, h, soft] of Object.values(SITES)) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  return y
}
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
export const height = (x: number, z: number) => { const d = wet(x, z); return lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(d, -0.12, 0.2)) }

const bridge = (at: P2, up: number, open: number, slope: number, over = false) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. The Stone Town has five long streets, and the rest of the world comes in by the E4 and the E14. */
export const ways = chart({
  storg: { half: 0.13, line: [[-7.6, 1.15], [-6.4, 0.3], [-5.25, 0], [-3.5, -0.3], [-1.4, -0.52], [0.05, -0.58], [1.5, -0.56], [3.05, -0.45]] },
  skol: { half: 0.13, line: [[-3, 3.7], [-3.1, 2.6], [-3.4, 0.6], [-3.42, -0.35], [-3.3, -1.3], [-3.1, -2.1], [-2.5, -3.1]], lifts: [bridge([-3.3, -1.32], 0.05, 0.45, 0.5)] },
  espl: { half: 0.13, line: [[0.05, 3.72], [-0.02, 2.1], [-0.02, 0.5], [0, -0.58], [-0.02, -1.5], [-0.05, -2.35], [0.35, -3.6]], lifts: [bridge([-0.05, -2.45], 0.05, 0.45, 0.5)] },
  sjot: { half: 0.13, line: [[2.75, 3.72], [2.95, 2.1], [3.1, 1], [3.05, -0.45], [2.45, -1.5], [1.75, -2.4], [1.3, -3.1], [1.05, -3.9]], lifts: [bridge([1.42, -2.92], 0.07, 0.5, 0.6)] },
  kyrkog: { half: 0.12, line: [[-3.4, 0.5], [-1.5, 0.55], [-0.02, 0.55], [1.5, 0.52], [3.1, 0.45]] },
  kopm: { half: 0.13, line: [[-3.2, 1.75], [-1.5, 1.8], [0, 1.8], [1.5, 1.75], [2.95, 1.7]] },
  bergs: { line: [[-19.2, 1.2], [-15, 1.5], [-11.5, 1.8], [-8.6, 2.2], [-5.5, 3.3], [-3.05, 3.72], [0.05, 3.75], [2.75, 3.72], [4.9, 3.3], [7, 3.05], [8.7, 3.4], [9.95, 4.4]] },
  norra: { line: [[-6.9, -2.2], [-4.6, -2.75], [-2.5, -3.1], [-0.6, -3.5], [1.05, -3.9], [2.5, -4.25], [4.2, -4.4], [5.2, -4.5], [6.35, -4.85]] },
  e4: { half: 0.21, line: [[11.7, 15.4], [10.2, 13.2], [9.3, 11.2], [9.8, 9.3], [9.9, 7.4], [9.75, 5.4], [9.98, 4.2], [9.95, 3], [9.7, 1.95], [9.15, 0.85], [8.35, -0.5], [7.6, -2.05], [6.8, -3.85], [5.7, -5.9], [4.6, -7.6], [3.6, -9.2], [3.3, -10.3], [2.4, -12.1], [0.6, -13.1], [-1.3, -14.2], [-2.9, -15.6], [-1.6, -16.9], [-0.2, -17.9], [0.2, -19.3]], lifts: [bridge([8.4, -0.4], 0.52, 2.55, 1.5, true)] },
  alno: { line: [[3.35, -10.3], [4.3, -11.3], [5.2, -12], [6.3, -12.05], [7.3, -11.9], [8.2, -12.2], [8.9, -11.3], [10.3, -10.2], [11.6, -8.6], [12.5, -6.6], [13, -4.6]], lifts: [bridge([6.4, -12.05], 0.36, 0.6, 0.8, true)] },
  alnon: { half: 0.13, line: [[8.2, -12.2], [7.1, -13.1], [6, -13.45], [5.2, -13.8]] },
  rail: { rail: true, line: [[12.3, 14.9], [10.75, 13], [9.95, 11.2], [10.35, 9.2], [10.4, 7.3], [10.28, 5.4], [10.45, 4.2], [10.6, 3], [10.55, 1.95], [9.95, 1.15], [9.1, 0.95], [8.2, 1.35], [6.6, 2.12], [4.9, 2.55], [3.6, 2.72], [1.4, 2.72], [-1, 2.78], [-4.3, 2.35], [-6.6, 1.75], [-9.2, 1.2], [-12, 0.5], [-15.5, -0.3], [-19.2, -1.4]] },
}, (x, z) => hills(x, z), (x, z, half) => wet(x, z) < 0.12 + half * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [-0.75, 0, 0.72, 0.5], /* the square */ [-0.75, -1, 0.8, 0.42], /* its two proud houses */ [0.58, -0.03, 0.5, 0.42], /* Vängåvan */ [1.75, -0.02, 0.75, 0.45], /* Knaust */ [1.75, 1.05, 0.7, 0.42], [1.2, -1.72, 0.75, 0.4], /* Kulturmagasinet */ [-2.45, 0.05, 0.75, 0.42], /* the church */ [2, 2.35, 0.75, 0.3], /* the station */
  [-4.55, -4.75, 1.25, 1.1], [-5.55, -3.95, 0.35, 0.35], [6.6, 1.25, 0.95, 0.6], [6.7, 3.8, 1.1, 1.6], [7.75, 2.2, 0.4, 0.5], [11.5, 4.75, 1.1, 0.9], [6.2, -14.2, 0.95, 0.8], [2.1, -17.75, 1.2, 0.75], [9.2, -4.3, 1, 1], [7.4, -9.2, 0.7, 0.6],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.2, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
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
  // The edge, in the green of the country outside, so that no brown crack shows between the two.
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * Math.PI * 2, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#79a955').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

// The ground around the mouth of the Lule River. The middle of the town is at full size, everything further out is drawn in, and Gammelstad gets room of its own.
import * as T from 'three'
import { lerp, ramp } from '@/engine/ease'
import { map } from '@/engine/geo'
import type { Kit } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { network } from '@/locations/norway/finnmark/alta/ways'
import data from './relief.json'

export type V2 = [x: number, z: number]
/** The island's edge, and the level of the streets. */
export const R = 17.6, G = 0.26

const drawnIn = map({ center: [65.583, 22.155], perKm: 4.6, near: 1.1, far: 0.26, shift: [1.6, 2.6] }), KIRK = drawnIn(65.6457, 22.0282)
/** Real coordinates to [x, z]. A church town that is 700 metres across would be the size of one house out here, so the ground swells around its church. */
export const at = (lat: number, lon: number): V2 => {
  const [x, z] = drawnIn(lat, lon), dx = x - KIRK[0], dz = z - KIRK[1], d = Math.hypot(dx, dz) + 1e-9, k = 1 + (2 * Math.min(1, d / 0.45) * Math.max(0, 1 - d / 6.5) ** 1.5) / d
  return [KIRK[0] + dx * k, KIRK[1] + dz * k]
}
// relief.json has the real shore (OpenStreetMap, with the lakes that were bays not long ago) and the real heights, already laid out by `at`: one of its kilometres is one unit here.
const LOOK = { perKm: 1, rise: 11, rim: R - 0.05, center: [0, 0] as [number, number], bank: 0.16, slope: 1.2, soft: 2 }

export interface Site { x: number; z: number; r: number; y?: number; soft?: number; /** Also where there is water: a quay. */ fill?: boolean }
export const spots = {
  church: [-7.95, -8.7], stage: [-7.75, -7.35], harbour: [-5.35, -9.5], pole: [-5.9, -11.95], cathedral: [0.3, 2.93], shopping: [1.86, 1.72], hall: [-2.15, -6.0], ice: [-1.75, -0.35], ships: [4.1, 6.75], works: [8.6, 7.75], crane: [1.05, 4.12], arena: [1.44, -3.72], hill: [5.9, -3.2],
} satisfies Record<string, V2>
const S = (k: keyof typeof spots, r: number, more: Partial<Site> = {}): Site => ({ x: spots[k][0], z: spots[k][1], r, ...more })
const sites: Site[] = [
  { x: 1.05, z: 2.35, r: 2.1, soft: 0.6 }, S('church', 1.75, { y: 0.42, soft: 0.7 }), S('stage', 1.2, { y: 0.42, soft: 0.5 }), S('harbour', 1.15, { y: 0.24, soft: 0.5 }), S('pole', 0.75, { y: 0.34 }), S('hall', 1.35, { y: 0.34 }), S('arena', 0.6), S('works', 1.7, { soft: 0.6 }),
  { x: 4.95, z: 5.85, r: 0.42, soft: 0.3 }, { x: 4.9, z: 6.75, r: 0.42, soft: 0.3 }, { x: 4.75, z: 5.3, r: 0.3, soft: 0.3 }, { x: 4.98, z: 7.5, r: 0.32, soft: 0.3 },
  { x: 1.05, z: 4.0, r: 0.5, fill: true, soft: 0.15 }, { x: -2.9, z: 10.6, r: 0.8 }, { x: -1.7, z: 11.1, r: 0.8 }, { x: -0.5, z: 11.6, r: 0.6 },
]
/** Deep enough for ships: [x, z, r]. */
const DEEP = [[4.05, 5.5, 0.42], [4.0, 6.3, 0.5], [4.0, 7.1, 0.5], [4.1, 7.9, 0.42], [-1.75, -0.35, 1.15]]

// The real roads and the railway, through `at`. North to south, or towards the town.
export const lines = {
  e4: [[-0.6, -17.4], [-1.36, -15.8], [-2.16, -12.7], [-2.85, -11.4], [-3.6, -9.9], [-4.25, -7.9], [-4.85, -6.6], [-6.0, -4.75], [-6.75, -3.6], [-7.4, -1.76], [-8.1, -0.56], [-8.8, 0.64], [-9.9, 1.84], [-10.8, 2.6], [-12.4, 2.7], [-13.4, 3.04], [-14.2, 4.1], [-15.2, 5.3], [-16.9, 6.3]],
  r97: [[-14.95, -11.95], [-13.19, -11.18], [-11.78, -10.11], [-11.13, -9.32], [-10.35, -7.3], [-9.15, -5.95], [-7.4, -5.45], [-6.42, -4.98], [-3.6, -4.55], [-2.91, -4.14], [-1.21, -3.34], [-0.85, -2.9], [-0.41, -1.53], [0.3, 0.1], [0.62, 0.9]],
  link: [[0.62, 0.9], [0.8, 1.5], [1.13, 2.5], [1.4, 3.53]],
  south: [[-16.58, -7.53], [-14.9, -6.1], [-14.29, -5.01], [-12.57, -1.69], [-11.15, -0.39], [-10.45, 1.0], [-9.6, 2.35], [-8.38, 2.95], [-6.65, 3.3], [-5.79, 4.0], [-4.78, 4.36], [-4.2, 4.33], [-2.3, 3.95], [-0.79, 3.72], [0.03, 3.78], [1.4, 3.53], [3.4, 3.02], [4.51, 3.25], [6.4, 4.3], [7.48, 3.83]],
  hertso: [[-0.75, -2.6], [0.05, -2.62], [2.0, -2.5], [3.63, -2.41], [4.6, -2.0], [5.99, -0.73], [6.94, 1.5], [7.48, 3.83], [7.58, 4.8], [7.34, 5.7], [6.95, 6.35]],
  east: [[7.48, 3.83], [7.75, 3.0], [8.96, 1.97], [9.26, 0.88], [9.71, 0.38], [10.14, 0.4], [10.65, 0.8], [11.5, 2.3]],
  gammel: [[-7.4, -5.45], [-6.75, -6.0], [-6.35, -6.7], [-6.3, -7.6], [-6.45, -8.6], [-6.7, -9.6], [-6.85, -10.4], [-6.45, -11.05], [-5.3, -11.15], [-4.3, -11.5], [-3.0, -11.75], [-2.2, -11.1], [-1.65, -9.6], [-1.3, -8.2], [-1.0, -6.5], [-0.7, -5.4], [-0.6, -4.4], [-0.85, -2.9]],
  porson: [[-0.7, -5.4], [0.7, -5.34], [1.6, -5.2], [2.28, -4.99], [3.61, -4.2], [4.3, -3.95], [4.6, -3.2], [4.55, -2.6], [4.6, -2.0]],
  kallax: [[-6.65, 3.3], [-6.65, 4.2], [-6.43, 5.33], [-5.28, 8.27], [-5.19, 9.88], [-5.42, 11.75], [-6.93, 13.19], [-8.5, 13.5], [-11.13, 12.75], [-12.76, 12.48], [-16.2, 10.1]],
  air: [[-6.2, 5.95], [-4.89, 7.22], [-3.9, 8.7], [-3.3, 10.05], [-2.75, 10.3]],
} satisfies Record<string, V2[]>
/** The Ore Line from the mines, past the station and on to the steelworks and the ships. */
export const RAIL: V2[] = [[-14.35, -13.0], [-11.25, -10.4], [-10.6, -9.3], [-9.85, -7.3], [-8.95, -6.35], [-7.62, -5.85], [-6.2, -5.65], [-5.25, -5.15], [-3.25, -4.95], [0.1, -3.75], [1.4, -3.0], [2.56, -2.2], [3.1, -0.2], [3.85, 2.2], [4.55, 3.5], [5.6, 4.85], [6.6, 6.85], [7.6, 7.15], [8.6, 7.1]]
export const TURNS = { works: [6.72, 6.75], east: [11.75, 2.6] } satisfies Record<string, V2>

/** The ground as it is drawn, triangle by triangle. */
function surface(mesh: T.Mesh, or: (x: number, z: number) => number) {
  const a = mesh.geometry.attributes.position.array, C = 0.25, W = 200, bins: number[][] = [], cell = (v: number) => Math.floor(v / C) + W / 2
  for (let i = 0; i < a.length; i += 9) for (let u = cell(Math.min(a[i], a[i + 3], a[i + 6])); u <= cell(Math.max(a[i], a[i + 3], a[i + 6])); u++) for (let v = cell(Math.min(a[i + 2], a[i + 5], a[i + 8])); v <= cell(Math.max(a[i + 2], a[i + 5], a[i + 8])); v++) (bins[u * W + v] ??= []).push(i)
  return (x: number, z: number) => {
    for (const i of bins[cell(x) * W + cell(z)] ?? []) { const ax = a[i], az = a[i + 2], bx = a[i + 3], bz = a[i + 5], cx = a[i + 6], cz = a[i + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz), u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (u > -1e-4 && v > -1e-4 && u + v < 1.0001) return u * a[i + 1] + v * a[i + 4] + (1 - u - v) * a[i + 7] }
    return or(x, z)
  }
}
export type Net = ReturnType<typeof network>
/** Grass that was sea bed in the days of the first town: wet, and yellower than the rest. */
const marsh = (x: number, z: number) => Math.hypot((x + 4.9) / 1.2, (z + 8.9) / 1.6)

export function makeLand(kit: Kit, root: T.Object3D, roads: (net: Net) => void) {
  const before = (y: number, x: number, z: number) => {
    for (const s of sites) { const m = 1 - ramp(Math.hypot(x - s.x, z - s.z), s.r, s.r + (s.soft ?? 0.5)); if (m > 0 && (s.fill || y > 0.03)) y = lerp(y, s.y ?? G, m) }
    // One hill for the ski slope. The map has it at 90 metres.
    const h = Math.hypot(x - spots.hill[0], z - spots.hill[1]); if (h < 1.9 && y > 0) y = Math.max(y, lerp(1.25, y, ramp(h, 0.15, 1.8)))
    return y
  }
  const wet = (y: number, x: number, z: number) => { for (const [a, b, r] of DEEP) { const m = 1 - ramp(Math.hypot(x - a, z - b), r, r + 0.25); if (m > 0) y = Math.min(y, lerp(y, -0.3, m)) } return y }
  const plain = readRelief(data as ReliefData, { ...LOOK, shape: before }), net = network(plain.height, (x, z) => plain.height(x, z) < 0.02, G)
  roads(net)
  const land = readRelief(data as ReliefData, { ...LOOK, shape: (y, x, z) => wet(net.bed(before(y, x, z), x, z), x, z) })
  const mesh = land.build(kit, root, (m, steep, k, x, z) => {
    const y = land.height(x, z); if (y < 0.1) return k > 0.5 ? '#d9c795' : '#cdb988'
    if (Math.hypot(x - spots.works[0], z - spots.works[1] + 0.1) < 1.75) return k > 0.5 ? '#a89f94' : '#9c948b'
    if (Math.hypot(x - 1.05, z - 2.35) < 2.05) return k > 0.6 ? '#b9b58c' : k > 0.3 ? '#a9b57c' : '#c4bc98'
    if (marsh(x, z) < 1) return k > 0.5 ? '#c2bd62' : '#aeb558'
    if (steep > 1.1) return '#8d8b80'
    // Fields on the flat ground along the river, forest on everything that is higher.
    if (m > 26) return k > 0.5 ? '#7fa04e' : '#74964a'
    return k > 0.7 ? '#b4c665' : k > 0.35 ? '#a3bd5d' : '#95b257'
  }, 0.2)
  const height = surface(mesh, land.height); net.settle(height)
  const under = (x: number, z: number, w: number, d: number, turn: number): [top: number, low: number] => { const hs = [-1, -0.5, 0, 0.5, 1].flatMap((a) => [-1, -0.5, 0, 0.5, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return height(x + u * Math.cos(turn) + v * Math.sin(turn), z - u * Math.sin(turn) + v * Math.cos(turn)) })); return [Math.max(...hs), Math.min(...hs)] }
  return { height, under, net, free: net.free, metres: land.metres, marsh }
}
export type Land = ReturnType<typeof makeLand>

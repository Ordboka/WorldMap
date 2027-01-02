// The ground of Kalmar: an island full of straight streets, a castle on an island of its own, a harbour between them, and the sound on the right.
import * as T from 'three'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { LAND } from './shore'

/** The rim, and the level of the town. The water is at 0. */
export const R = 17.5, G = 0.3
/** Away from the camera is this bearing: then the streets of the 1640s lie as straight as they were drawn. */
export const AWAY = 332.2
const MID = [56.6636, 16.366], SCALE = 14.2, EAST = 111.32 * Math.cos((MID[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180)
export const at = (lat: number, lon: number): P2 => { const e = (lon - MID[1]) * EAST, n = (lat - MID[0]) * 111.2; return [(e * CO - n * SI) * SCALE + 1, -(e * SI + n * CO) * SCALE - 0.9] }

/** Where things are. */
export const CASTLE: P2 = [-11.4, 2.5], DOM: P2 = [1.2, -2.3], QUAY: P2 = [-0.3, 2.3], WASH: P2 = [7.05, -4.75], JAR: P2 = [4.55, 1.05], SEA: P2 = [11.6, 3.6], SMALL: P2 = [10.5, -9.35], HUMP: P2 = [14.1, -7.2], TOWER: P2 = [-3.62, -3.5], GATE: P2 = [-3.95, -2.55], THEATRE: P2 = [-3.6, -0.3], STATION: P2 = [-4.75, -0.72], HALL: P2 = [1.2, -0.42]

const rings = LAND.flat()
/** How far it is to the shore: above zero on land, below zero in the water. The rim of the island is no shore. */
function shore(x: number, z: number) {
  let d = 1e9, dry = false
  for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[j], [bx, bz] = ring[i]; if (az > z !== bz > z && x < ax + ((z - az) * (bx - ax)) / (bz - az)) dry = !dry
    if (Math.hypot(ax, az) > R - 0.1 && Math.hypot(bx, bz) > R - 0.1) continue
    const ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q))
  }
  return dry ? d : -d
}
const known = new Map<number, number>()
export const wet = (x: number, z: number) => { const k = Math.round(x * 100) * 10000 + Math.round(z * 100); let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
export const ground = (_x = 0, _z = 0) => G

/** Streets and rails, after OpenStreetMap. */
export const ways = chart({
  lind: { half: 0.165, line: [[-12.7, -11.9], [-12.45, -10.3], [-11.8, -9.0], [-9, -8.5], [-6.4, -8.05], [-4.7, -7.6], [-3.1, -7.0], [-2.2, -6.2], [0.4, -5.42], [3, -5.15], [5.0, -4.92], [5.5, -5.35], [5.75, -6.5], [5.95, -8], [7.2, -10.8], [8.1, -13], [8.35, -14.4]] },
  norr: { half: 0.165, line: [[-6.4, -8.05], [-6.0, -10], [-5.75, -11.6], [-5.2, -14.5], [-4.75, -16.75]] },
  esp: { half: 0.155, line: [[0.4, -5.42], [-0.1, -7.9], [-0.6, -10], [-1.1, -12], [-2.9, -13.7], [-5.2, -14.5]] },
  malm: { half: 0.15, line: [[-6.4, -8.05], [-6.75, -6.5], [-7.7, -5.4], [-9.4, -6.3], [-10.6, -7.5], [-10.9, -8.85]] },
  kaj: { half: 0.165, line: [[-16.25, -6.1], [-14.6, -3.8], [-13, -1.9], [-11.2, -1.2], [-9.4, -1.6], [-8.2, -2.0], [-7.45, -1.35], [-7.0, -0.1], [-6.75, 1.1], [-6.25, 1.75], [-5.3, 1.92], [-3.9, 1.8], [-3.05, 1.68], [-1.2, 1.62], [0.5, 1.6], [1.7, 1.2], [2.8, 0.55], [4.0, 0.42], [5.1, 0.42], [5.42, -0.1], [5.38, -1.8], [5.36, -3.4], [5.3, -4.92]] },
  larm: { half: 0.12, line: [[-3.05, 1.68], [-3.05, 0], [-3.05, -2.4], [-3.05, -4.8], [-2.85, -5.7], [-2.2, -6.2]] },
  hamn: { half: 0.155, line: [[-5.75, 1.88], [-5.6, 2.8], [-5.9, 4.4], [-6.5, 6.3], [-6.55, 8.6], [-5.4, 10.2], [-2, 10], [1.8, 8.95], [5.3, 8.1]] },
  oland: { half: 0.17, line: [[7.9, -12.5], [8.8, -11.9], [10.1, -11.2], [11.4, -10.1], [12.4, -9.0], [13.4, -7.95], [15.2, -6.0], [17.25, -3.65]], lifts: [{ at: HUMP, up: 1.25, open: 0.55, slope: 2.4, over: true }, { at: [17.2, -3.7], up: 0.12, open: 0.6, slope: 1.2, over: true }] },
  varv: { half: 0.13, line: [[5.88, -7.4], [7.0, -6.85], [8.3, -6.35], [9.7, -6.1], [11.2, -5.7], [12.4, -4.6], [13.0, -3.2]] },
  fisk: { half: 0.08, line: [[-3.05, -3.85], [-1.6, -3.85], [0.6, -3.85], [1.8, -3.85], [3.7, -3.85], [5.36, -3.85]] },
  nlang: { half: 0.08, line: [[-3.05, -2.85], [0.6, -2.95], [1.8, -2.95], [3.7, -2.85], [5.37, -2.85], [6.4, -2.85]] },
  stor: { half: 0.09, line: [[-3.05, -1.75], [0.6, -1.75], [3.7, -1.75], [5.38, -1.75], [6.5, -1.75]] },
  slang: { half: 0.08, line: [[-3.05, -0.75], [0.6, -0.75], [3.7, -0.75], [5.4, -0.75], [6.5, -0.75]] },
  ols: { half: 0.08, line: [[-3.05, 0.25], [-1.6, 0.25], [0.6, 0.25], [2.2, 0.25]] },
  kagg: { half: 0.08, line: [[-1.6, 1.62], [-1.6, -1], [-1.6, -4.8], [-1.6, -5.95]] },
  vsjo: { half: 0.08, line: [[0.55, 1.6], [0.6, -1], [0.6, -3.4], [0.5, -5.42]] },
  osjo: { half: 0.08, line: [[1.8, 1.15], [1.8, -1], [1.8, -3.4], [1.8, -5.25]] },
  prov: { half: 0.08, line: [[3.7, 0.45], [3.7, -2], [3.7, -5.05]] },
  stan: { rail: true, line: [[-14.25, -9.95], [-11.6, -6.75], [-9.4, -4.3], [-7.2, -1.95], [-5.6, -0.2], [-4.35, 1.1]] },
}, ground, (x, z, h) => wet(x, z) < h * 0.5)
export const near = (x: number, z: number) => ways.near(x, z).d

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [CASTLE[0], CASTLE[1], 1.9, 2], [-14.0, 2.4, 0.42, 1.5], [1.2, -1.3, 0.62, 1.6], [QUAY[0], QUAY[1], 2.7, 0.5], [JAR[0], JAR[1], 1.1, 0.45], [4.75, -0.2, 0.62, 0.5], [TOWER[0], TOWER[1], 0.4, 0.4], [GATE[0], GATE[1], 0.35, 0.45], [-3.6, -1.75, 0.5, 0.6], [THEATRE[0], THEATRE[1], 0.42, 0.4], [STATION[0], STATION[1], 0.3, 0.3], [-5.2, 0.35, 0.5, 0.5], [6.4, -4.0, 0.9, 0.5], [7.2, -2.7, 0.7, 0.7], [11.0, -11.4, 1.7, 1.2], [-6.1, 1.6, 0.9, 1.5], [9.75, -9.3, 0.5, 0.35], [11.6, -9.3, 0.4, 0.35],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

/** The land itself: lawns on top and stone round the edge, with the water cut out of it. */
export function lay(kit: Kit, p: T.Object3D) {
  for (const [rim, ...holes] of LAND) {
    const s = new T.Shape(rim.map(([x, z]) => new T.Vector2(x, -z))); s.holes.push(...holes.map((h) => new T.Path(h.map(([x, z]) => new T.Vector2(x, -z)))))
    const up = (y: number, h: number, c: string) => kit.mesh(p, new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), c, 0, y, 0); up(-0.12, G + 0.1, '#c9bfa8'); up(G - 0.021, 0.021, '#86bd58')
  }
}

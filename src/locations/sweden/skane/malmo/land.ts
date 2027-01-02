// The ground of Malmö, which is flat. What makes it is the water: the Sound, the harbours, the ring of canals and the moat.
import * as T from 'three'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { LAND } from './shore'

/** The rim, and the level of the town. The water is at 0. */
export const R = 17.5, G = 0.3
/** Away from the camera is this bearing: over the old town to the sea, with Denmark on the left. */
export const AWAY = 325
/** Real places on the island: directions are true, and distances shrink the further out one gets. The bridge is eight kilometres away. */
const CENTER = [55.6035, 12.993], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.8, WIDE = 7.4
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, f = WIDE * Math.log(1 + r / NEAR), k = (f < 10 ? f : 10 + (f - 10) * 0.52) / r; return [x * k, z * k] }

/** What everybody knows the city by, and where the finds are. */
export const TORSO: P2 = [-1.24, -7.74], CASTLE: P2 = [-1.47, -2.37], KALLIS: P2 = [-6.5, -6.35], ISLE: P2 = [-13.45, -9.15], CRANE: P2 = [2.0, -8.35], STATUE: P2 = [0.15, 8.17], COURT: P2 = [3.77, 10.08]
/** A bakery one house away, a park in Augustenborg that may get wet, a table by the fields, a sign with a letter too few, a roastery by Värnhem, the sea where it once was ice, and the shore. */
export const TRIPS_AT: P2 = [2.0, 6.35], PARK: P2 = [1.35, 10.55], FOWL: P2 = [6.35, 8.75], SIGN: P2 = [5.3, 5.9], COFFEE: P2 = [9.4, 4.78], ICE: P2 = [3.3, -11.2], SHORE = CRANE
/** The castle does not stand straight in its moat; the moat does not stand straight in the city. And the streets of the old town have an angle of their own. */
export const SLANT = -0.227, GRID = -0.2

/** Peberholm, made of what was dug out for the tunnel. */
export const PEPPER: P2[] = [[-14.75, -7.75], [-14.15, -7.5], [-13.3, -7.55], [-12.65, -7.7], [-12.2, -8.5], [-12.0, -9.5], [-12.15, -10.5], [-12.8, -10.95], [-13.5, -10.7], [-14.05, -9.9], [-14.55, -8.8]]
const rings = [...LAND.flat(), new T.SplineCurve([...PEPPER, PEPPER[0]].map(([x, z]) => new T.Vector2(x, z))).getPoints(60).slice(0, -1).map((v): P2 => [v.x, v.y])]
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

const lift = (at: P2, up: number, open: number, slope: number, over = true) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. The trains to Denmark come out of the City Tunnel at Hyllie and go below the cars from the shore on. */
export const ways = chart({
  // First, because a road that crosses an earlier one is laid at its height, and nobody turns off a motorway like that.
  e6: { half: 0.16, line: [[-12.8, -9.7], [-13.25, -8.6], [-13.85, -7.2], [-14.2, -6], [-14.3, -4.7], [-14.25, -2.6], [-13.85, -0.7], [-13.5, 0.8], [-13.05, 3.2], [-12.35, 5.5], [-11.3, 7.7], [-9.6, 9.7], [-7, 11.2], [-3.3, 12.3], [0.2, 12.75], [3.4, 12.15], [5.6, 11], [7.4, 9.4], [9.2, 7.7], [10.5, 6.6], [11.3, 4.7], [11.9, 2.7], [12.6, 1], [14.2, -0.6], [17.4, -1.9]], lifts: [lift([-14.25, -3.6], 0.46, 3.6, 1.5), lift([1.7, 12.5], 0.52, 0.75, 1.8), lift([12.1, 2.0], 0.52, 0.75, 2.4)] },
  ring: { half: 0.185, line: [[-5.05, 0.5], [-3.2, 1.7], [-1.4, 2.6], [0, 3.1], [1.5, 3.68], [3, 3.98], [6, 3.68], [7.9, 3.4], [8.2, 2.9], [7.95, 2.2], [7.45, 1.4], [6.9, 0.98], [6.45, 0.66], [5.8, 0.16], [5, -0.38], [4.1, -0.88], [3.3, -1.12], [2, -1.55], [0.95, -1.9]] },
  slott: { half: 0.185, line: [[0.95, -1.9], [0.6, -0.2], [0.3, 1], [-0.12, 2.2], [-0.65, 3.1], [-1.35, 4.3], [-1.75, 5.6], [-2.75, 7], [-3.45, 8.25], [-2.3, 9.7], [0, 11.1], [1.4, 12.3], [3, 13.3], [5, 15], [6.6, 16.3]] },
  mariedal: { half: 0.185, line: [[-3.95, -3.55], [-3.95, -2.6], [-5.05, 0.5], [-6.9, 4.7], [-5.4, 6.45], [-3.45, 8.25]] },
  limhamn: { half: 0.185, line: [[-3.95, -3.55], [-5.5, -3.55], [-7.2, -3.5], [-9.4, -3.2], [-11, -2.1], [-11.7, -1.35], [-11.95, 0.4], [-11.35, 3.2], [-10.6, 5.4], [-9.6, 6.4]] },
  stads: { half: 0.185, line: [[-6.9, 4.7], [-8.3, 5.7], [-9.6, 6.4], [-7.8, 8.15], [-5.6, 9.9], [-3.3, 11.6]] },
  nobel: { half: 0.185, line: [[7.9, 3.4], [8.55, 4.2], [8.5, 5], [7.2, 6.4], [5, 8], [3, 8.95], [0.5, 9.45], [-2.3, 9.7], [-4.7, 9.15]] },
  amiral: { half: 0.185, line: [[3.45, 3.95], [3.15, 5], [2.98, 6], [2.9, 7.3], [3.0, 8.95], [2.75, 9.8], [2.85, 10.8], [3.0, 11.3]] },
  lund: { half: 0.185, line: [[7.9, 3.4], [9.4, 3.8], [10.4, 3.65], [11.1, 3.45]] },
  hamn: { half: 0.185, line: [[0.95, -1.9], [0.95, -2.6], [0.7, -3.5], [0.35, -4.3], [0.1, -5.2], [-0.15, -6.4], [-0.3, -7.6], [-0.3, -8.5]] },
  jorgen: { half: 0.185, line: [[4.1, -0.88], [4.22, -1.6], [4.35, -2.5], [4.8, -2.76], [6, -2.68], [7.5, -1.8], [8.6, -0.35], [10.2, 0.2], [11.3, 0.0], [12.0, 0.05]] },
  kaj: { half: 0.185, line: [[8.6, -0.35], [8.7, -1.7], [8.2, -3.4], [7, -5], [5.9, -6.6], [5.5, -7.6]] },
  stam: { rail: true, line: [[4.95, -1.75], [5.7, -1.2], [6.5, -0.6], [7.2, 0], [7.95, 0.8], [8.75, 1.65], [9.6, 2.35], [10.6, 2.45], [11.7, 2.0], [12.7, 1.9], [14.2, 0.9], [15.8, 0.2], [17.4, -0.4]] },
  sund: { rail: true, line: [[-8.45, 8.58], [-8.9, 8.38], [-9.5, 8.05], [-10.75, 6.7], [-11.6, 5.1], [-12.2, 3.2], [-12.6, 1.4], [-13.45, -0.7], [-14.24, -2.5], [-14.3, -4.7], [-14.22, -6], [-14.32, -7.3], [-14.22, -8.1], [-13.95, -8.75], [-13.45, -9.7]], lifts: [lift([-14.3, -4.4], 0.02, 3.0, 1.2)] },
}, ground, (x, z, h) => wet(x, z) < h * 0.5)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [TORSO[0], TORSO[1] + 0.35, 0.72, 1.0], [TORSO[0] + 0.15, -6.1, 0.75, 0.75], [CASTLE[0] + 0.15, -1.25, 1.0, 0.45], [CASTLE[0], CASTLE[1], 1.1, 0.85], [CRANE[0], CRANE[1] + 0.1, 1.05, 0.75], [CRANE[0] + 0.1, CRANE[1] + 1.35, 1.35, 0.6], [-3.8, 8.9, 0.15, 0.15], [-5.8, 2.3, 0.2, 0.2], [STATUE[0], STATUE[1] + 0.05, 1.15, 0.95], [4.0, 13.9, 0.15, 0.2], [-4.7, 10.8, 0.2, 0.2], [0.1, 2.7, 0.15, 0.3], [8, 2.7, 0.15, 0.15], [TRIPS_AT[0], TRIPS_AT[1], 0.75, 0.62], [PARK[0], PARK[1], 0.9, 0.62], [FOWL[0], FOWL[1], 0.66, 0.5], [SIGN[0], SIGN[1], 0.62, 0.5], [COFFEE[0], COFFEE[1], 0.66, 0.42],
  // And room to look at them from the south.
  [TRIPS_AT[0], 7.3, 0.72, 0.4], [PARK[0], 11.6, 0.85, 0.5], [FOWL[0], 9.8, 0.6, 0.5], [SIGN[0] - 0.1, 6.95, 0.7, 0.55], [COFFEE[0], 5.7, 0.6, 0.5], [COURT[0], COURT[1], 1.1, 0.62], [COURT[0], COURT[1] + 0.9, 0.6, 0.5],
  [3.85, 0.05, 0.62, 0.6], [2.8, 0.42, 0.4, 0.36], [5.05, 0.75, 0.75, 0.4], [3.68, 1.2, 0.34, 0.75], [2.55, 2.55, 0.62, 0.55], [2.0, -2.75, 0.75, 0.5], [5.3, -2.1, 0.75, 0.36], [5.0, -3.15, 0.3, 0.3],
  [2.76, 0.39, 0.68, 0.7], // the way into Gamla staden: its model
  [-1.62, 8.21, 0.66, 0.68], // and into Möllevången, beside its square
  [2.1, 8.25, 0.5, 0.45], [2.42, 8.5, 0.4, 0.22], [-2.35, 4.75, 0.62, 0.45], [-6.6, 7.35, 1.05, 0.9], [-3.3, -1.75, 0.3, 0.35], [-3.12, -2.95, 0.22, 0.55], [-8.65, 9.6, 0.75, 0.5], [-8.1, 8.75, 0.55, 0.5], [-10.4, 8.4, 0.3, 0.3], [-4.3, 1.75, 0.35, 0.35], [-0.65, 6.6, 0.4, 0.4], [0.95, -6.0, 0.6, 0.4],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

/** The land itself: lawns on top and quays of stone round the edge, with every canal cut out of it. */
export function lay(kit: Kit, p: T.Object3D) {
  for (const [rim, ...holes] of LAND) {
    const s = new T.Shape(rim.map(([x, z]) => new T.Vector2(x, -z))); s.holes.push(...holes.map((h) => new T.Path(h.map(([x, z]) => new T.Vector2(x, -z)))))
    // Triangles of the shape lie in one plane, and one colour would look like paper: the parks and fields go on top.
    const up = (y: number, h: number, c: string) => kit.mesh(p, new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), c, 0, y, 0); up(-0.12, G + 0.1, '#b9b0a2'); up(G - 0.021, 0.021, '#94b065')
  }
}
export const near = (x: number, z: number) => ways.near(x, z).d

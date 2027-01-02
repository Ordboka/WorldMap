// Kiirunavaara, cut open like a doll's house: the ore that leans in under the town, and the people and machines who follow it down.
import * as T from 'three'
import type { Kit } from '@/engine/kit'

/** Where the cut stands, and which way it looks. */
export const WALL = { x: -9.9, z: 8.2, turn: 0.46 }
/** The skyline, from left to right, with the old open pit along the top. */
export const LEDGES: [x: number, y: number][] = [[-4.7, 1.1], [-4.1, 2.2], [-3.5, 3.05], [-2.7, 3.5], [-1.9, 3.55], [-1.2, 3.8], [-0.95, 3.1], [-0.15, 2.95], [0.1, 3.7], [1.3, 3.65], [2.5, 3.35], [3.3, 2.85], [3.9, 1.9], [4.5, 1]]
/** The rooms: left, right, floor, ceiling. */
export const TUNNEL = [-4, 4, 0.1, 0.78], DRIFT = [-0.5, 2.55, 1.2, 1.95], DESK = [-2.95, -1.35, 1.2, 1.92], FARM = [1.62, 3.05, 2.28, 2.86] as const
const ORE: [number, number][] = [[-0.95, 3.08], [-0.15, 2.93], [3.3, -0.15], [2.25, -0.15]]

export function face(kit: Kit, g: T.Object3D) {
  const s = new T.Shape(); s.moveTo(-4.7, -0.2); s.lineTo(4.5, -0.2); for (const [x, y] of [...LEDGES].reverse()) s.lineTo(x, y); s.closePath()
  const hole = ([a, b, lo, hi]: readonly number[]) => { const h = new T.Path(), k = Math.min(0.14, (b - a) / 3); h.moveTo(a, lo); h.lineTo(a, hi - k); h.quadraticCurveTo(a, hi, a + k * 1.4, hi); h.lineTo(b - k * 1.4, hi); h.quadraticCurveTo(b, hi, b, hi - k); h.lineTo(b, lo); h.closePath(); s.holes.push(h) }
  for (const r of [TUNNEL, DRIFT, DESK, FARM]) hole(r)
  // The way up for the ore, and the hole it is tipped into.
  hole([-3.72, -3.28, 0.86, 2.95]); hole([-0.4, -0.12, 0.84, 1.14])
  for (const [x, y, w, h] of [[-0.26, 0.74, 0.26, 0.5], [-3.5, 0.7, 0.4, 0.2]]) kit.box(g, '#3a3848', w, h, 0.02, x, y, 0)
  kit.mesh(g, new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -1), '#8d8fa4')
  kit.cut(g, '#3a3848', [[-4.6, -0.15], [4.4, -0.15], [4.3, 1], [3.7, 1.8], [3.1, 2.7], [1, 3.4], [0.2, 3.4], [-0.2, 2.8], [-0.9, 2.9], [-1.3, 3.5], [-3.4, 2.9], [-4.4, 1.2]], 0.12, 0, 0, -0.93)
  // The ore itself, dark and heavy, in every wall it goes through.
  { const o = new T.Shape(ORE.map(([x, y]) => new T.Vector2(x, y))), at = (y: number, e: number) => { const k = (3.0 - y) / 3.15; return e ? -0.15 + 3.45 * k : -0.95 + 3.2 * k }
    for (const [a, b, lo, hi] of [DRIFT, TUNNEL]) { const h = new T.Path(); h.moveTo(Math.max(a, at(lo, 0)) + 0.02, lo); h.lineTo(Math.max(a, at(hi, 0)) + 0.02, hi); h.lineTo(Math.min(b, at(hi, 1)) - 0.02, hi); h.lineTo(Math.min(b, at(lo, 1)) - 0.02, lo); h.closePath(); o.holes.push(h) }
    kit.mesh(g, new T.ExtrudeGeometry(o, { depth: 0.03, bevelEnabled: false }), '#34384c', 0, 0, -0.012)
    for (let i = 0; i < 26; i++) { const y = 0.05 + 2.8 * ((i * 0.618) % 1), k = (3.0 - y) / 3.15, x = lerpAt(k, ((i * 0.37) % 1) * 0.8 + 0.1); if ((y > DRIFT[2] - 0.08 && y < DRIFT[3] + 0.08) || (y > TUNNEL[2] - 0.08 && y < TUNNEL[3] + 0.08)) continue; kit.mesh(g, new T.IcosahedronGeometry(0.05 + 0.03 * (i % 3), 0), i % 4 ? '#454b66' : '#6f7da6', x, y, 0.012) } }
  // Snow along the edge, and cracks in the grey.
  for (let i = 0; i < LEDGES.length - 1; i++) { const [a, b] = LEDGES[i], [c, d] = LEDGES[i + 1], t = kit.box(g, i % 2 ? '#ffe2d3' : '#f7d6cc', Math.hypot(c - a, d - b) + 0.05, 0.09, 1.08, (a + c) / 2, (b + d) / 2 - 0.045, -0.5); t.rotation.z = Math.atan2(d - b, c - a) }
  for (const [x, y, w, r] of [[-2.2, 2.7, 1.2, 0.06], [-3.95, 0.95, 0.5, -0.1], [3.3, 1.5, 0.8, 0.12], [2.3, 3.0, 0.9, -0.08], [-2.3, 0.98, 1.1, 0.03], [0.9, 2.55, 0.5, 0.2], [3.7, 0.92, 0.7, 0.04]]) kit.box(g, '#777a90', w, 0.035, 0.02, x, y, 0.002).rotation.z = r
}
/** From the upper to the lower side of the ore, at a depth. */
const lerpAt = (k: number, f: number) => { const a = -0.95 + 3.2 * k, b = -0.15 + 3.45 * k; return a + (b - a) * f }

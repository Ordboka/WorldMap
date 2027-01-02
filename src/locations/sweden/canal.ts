// M/S Juno from 1874 and the waterway across Sweden: her canal on the map of the country, the bridges over it, and what stands at her stops.
import * as T from 'three'
import { legs, nearest, type Route } from '@/engine/journey'
import { lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { carries, type Voyage } from '@/core/voyage'
import { tag } from '../norway/ships'

type P = T.Object3D
type Height = (x: number, z: number) => number

/** Juno, `len` long along +x: white, with doors of brown wood, an awning over the deck at the back, and a black funnel with a white band (photographs from 2018: https://commons.wikimedia.org/wiki/Category:Juno_(ship,_1874)). */
export function juno(kit: Kit, p: P, len: number, boards = true) {
  const g = kit.live(p), o = kit.group(g), WHITE = '#fbfaf5', WOOD = '#8a4f2c', GREY = '#5d646b', DARK = '#22252b'; tag(g, 'juno'); if (boards) carries(g, 'juno'); o.scale.setScalar(len)
  const hull = (k: number): P2[] => [[-0.5, 0], [-0.47, -0.07 * k], [-0.36, -0.105 * k], [0.24, -0.11 * k], [0.4, -0.07 * k], [0.5, 0], [0.4, 0.07 * k], [0.24, 0.11 * k], [-0.36, 0.105 * k], [-0.47, 0.07 * k]], deck = (from: number, to: number, w: number): P2[] => [[from, -w * 0.8], [from + 0.05, -w], [to - 0.06, -w], [to, -w * 0.55], [to, w * 0.55], [to - 0.06, w], [from + 0.05, w], [from, w * 0.8]]
  kit.area(o, '#3f6a4c', hull(0.93), { y: -0.04, h: 0.045, soft: false }); kit.area(o, WHITE, hull(1), { y: 0.005, h: 0.095, soft: false }); kit.area(o, WHITE, [[0.27, -0.09], [0.4, -0.066], [0.5, 0], [0.4, 0.066], [0.27, 0.09]], { y: 0.1, h: 0.022, soft: false })
  for (let i = 0; i < 11; i++) kit.box(o, DARK, 0.012, 0.012, 0.222, -0.34 + i * 0.056, 0.068, 0)
  // The deck with the dining room, and the one above it with the cabins. The doors of the cabins open to the outside.
  kit.area(o, WHITE, deck(-0.42, 0.28, 0.078), { y: 0.1, h: 0.075, soft: false }); for (let i = 0; i < 12; i++) kit.box(o, i % 3 === 1 ? WOOD : kit.window, i % 3 === 1 ? 0.022 : 0.034, i % 3 === 1 ? 0.06 : 0.034, 0.16, -0.35 + i * 0.05, i % 3 === 1 ? 0.104 : 0.128, 0)
  kit.area(o, '#e9e4d6', deck(-0.47, 0.31, 0.106), { y: 0.175, h: 0.01, soft: false }); kit.area(o, WHITE, deck(-0.12, 0.2, 0.07), { y: 0.185, h: 0.07, soft: false }); for (let i = 0; i < 6; i++) kit.box(o, i % 2 ? WHITE : WOOD, 0.026, 0.056, 0.144, -0.08 + i * 0.045, 0.188, 0)
  kit.area(o, WHITE, deck(0.14, 0.32, 0.112), { y: 0.185, h: 0.032, soft: false }); kit.area(o, WOOD, deck(0.2, 0.3, 0.085), { y: 0.217, h: 0.038, soft: false }); for (const z of [-0.05, 0, 0.05]) kit.box(o, kit.window, 0.008, 0.026, 0.04, 0.3, 0.222, z); kit.area(o, GREY, deck(-0.47, 0.34, 0.116), { y: 0.255, h: 0.01, soft: false })
  for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) kit.rod(o, '#c9ced2', [-0.44 + i * 0.065, 0.1, s * 0.1], [-0.44 + i * 0.065, 0.256, s * 0.1], 0.0035); kit.rod(o, '#c9ced2', [-0.45, 0.215, s * 0.103], [0.14, 0.215, s * 0.103], 0.0035); kit.rod(o, '#c9ced2', [-0.45, 0.135, s * 0.103], [0.28, 0.135, s * 0.103], 0.0035); const ring = kit.ring(o, '#e8642c', 0.014, 0.005, 0.02, 0.215, s * 0.108); ring.rotation.x = 0; kit.ball(o, '#f4f1e6', 0.02, 0.08, 0.278, s * 0.05, 0.014, 0.013) }
  kit.disk(o, DARK, 0.031, 0.14, -0.03, 0.262, 0, 0.031, 16); kit.disk(o, WHITE, 0.0325, 0.045, -0.03, 0.305, 0, 0.0325, 16); kit.rod(o, WHITE, [0.24, 0.26, 0], [0.235, 0.4, 0], 0.005); kit.rod(o, WHITE, [0.236, 0.35, -0.03], [0.236, 0.35, 0.03], 0.0035)
  kit.rod(o, WHITE, [-0.48, 0.1, 0], [-0.52, 0.23, 0], 0.004); kit.box(o, '#1267a8', 0.075, 0.046, 0.004, -0.555, 0.185, 0); kit.box(o, '#fbcb16', 0.076, 0.01, 0.006, -0.555, 0.203, 0); kit.box(o, '#fbcb16', 0.01, 0.047, 0.006, -0.54, 0.185, 0)
  return g
}
/** Out on one of her lakes, in a ring with the radius `r` around `x`, `z`, and the water at `y`. */
export function onLake(kit: Kit, root: P, len: number, [x, y, z, r]: [x: number, y: number, z: number, r: number]) { const g = juno(kit, root, len); return (t: number) => { const a = (t * 0.16) / r; g.position.set(x + Math.cos(a) * r, y + 0.004 * Math.sin(t * 1.4), z + Math.sin(a) * r); g.rotation.y = -a - Math.PI / 2 } }
export const vessel = (kit: Kit, g: P) => void juno(kit, g, 0.5, false)

/** The height of her water everywhere on the map of the country. In truth it goes up to 91.8 metres and down again. */
export const LEVEL = 0.022
/** How high the rails go over it, which is more than her mast. */
const OVER = 0.31
export const fairway = (v: Voyage, locate: (lat: number, lon: number) => T.Vector3): Route => legs(v, locate).map((leg) => new T.CatmullRomCurve3(leg.points.map((q) => q.clone().setY(LEVEL)), false, 'centripetal'))
/** Lowers the land on both sides, where it is not water already: as wide as she needs when her bow swings. */
export const dug = (route: Route) => { const near = nearest(route, 0.45); return (y: number, x: number, z: number) => (y > 0.01 ? lerp(0.01, y, ramp(near(x, z).d, 0.2, 0.44)) : y) }
/** The ground as a train wants it: high enough to get over, wherever its way crosses hers. */
export function bridged(route: Route, height: Height, way: T.Vector3[]): Height {
  const water = route.flatMap((l) => l.getSpacedPoints(Math.ceil(l.getLength() / 0.05))), over: P2[] = []
  for (let i = 1; i < way.length; i++) for (let k = 1; k < water.length; k++) { const a = way[i - 1], b = way[i], c = water[k - 1], d = water[k], n = (b.x - a.x) * (d.z - c.z) - (b.z - a.z) * (d.x - c.x); if (!n) continue; const u = ((c.x - a.x) * (d.z - c.z) - (c.z - a.z) * (d.x - c.x)) / n, w = ((c.x - a.x) * (b.z - a.z) - (c.z - a.z) * (b.x - a.x)) / n; if (u >= 0 && u < 1 && w >= 0 && w < 1) over.push([lerp(a.x, b.x, u), lerp(a.z, b.z, u)]) }
  return (x, z) => over.reduce((h, [a, b]) => Math.max(h, lerp(OVER, h, ramp(Math.hypot(a - x, b - z), 0.45, 1.5))), height(x, z))
}
/** The canal itself: a ribbon of water, wherever there is land. */
export function water(kit: Kit, root: P, route: Route, dry: (x: number, z: number) => boolean) {
  const blue = kit.water('#23699a', '#7fc4d8'), W = 0.085
  for (const leg of route) {
    const n = Math.ceil(leg.getLength() / 0.06), at = Array.from({ length: n + 1 }, (_, i) => ({ v: leg.getPointAt(i / n), d: leg.getTangentAt(i / n) })), pos: number[] = [], ix: number[] = []
    at.forEach(({ v, d }, i) => { for (const s of [-1, 1]) pos.push(v.x - d.z * W * s, LEVEL, v.z + d.x * W * s); const near = (k: number) => at[k] && dry(at[k].v.x, at[k].v.z); if (i < n && [0, 1].some((k) => near(i + k))) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } })
    if (!ix.length) continue
    const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); kit.mesh(root, g, blue)
  }
}

/** A lock: two walls of stone, the gates, and the yellow house of the keeper. */
export function lock(kit: Kit, g: P) {
  kit.disk(g, '#86b04e', 0.5, 0.04, 0, 0, 0, 0.5, 24); kit.box(g, kit.water('#2b7fa8', '#9ad3de'), 0.94, 0.02, 0.2, 0, 0.035, 0); for (const z of [-0.14, 0.14]) kit.box(g, '#b8ad97', 0.7, 0.13, 0.08, 0, 0.03, z)
  for (const x of [-0.24, 0.24]) for (const s of [-1, 1]) { const d = kit.group(g, x, 0.03, s * 0.1); d.rotation.y = s * 0.35; kit.box(d, '#37343b', 0.025, 0.14, 0.11, 0, 0, -s * 0.055); kit.box(d, '#f7f5ee', 0.03, 0.022, 0.24, 0, 0.145, s * 0.03) }
  kit.house(g, '#e9b94a', 0.05, -0.32, { w: 0.24, d: 0.16, h: 0.15, y: 0.035, roof: '#4c4d55', pitch: 0.4, chimney: true })
}
/** Karlsborg: a long wall of pale stone with small windows, and the tower over the gate. */
export function fortress(kit: Kit, g: P) {
  kit.disk(g, '#8fae55', 0.5, 0.04, 0, 0, 0, 0.5, 24); const STONE = '#d9cba8'
  for (const [x, turn] of [[-0.25, 0.24], [0.25, -0.24]]) { const w = kit.group(g, x, 0.035, 0.02); w.rotation.y = turn; kit.box(w, STONE, 0.44, 0.17, 0.13); kit.box(w, '#6f6a62', 0.46, 0.02, 0.15, 0, 0.17, 0); for (let i = 0; i < 6; i++) for (const y of [0.04, 0.105]) kit.box(w, '#3b3a3e', 0.026, 0.03, 0.134, -0.17 + i * 0.068, y, 0) }
  kit.box(g, STONE, 0.17, 0.3, 0.17, 0, 0.035, 0.05); kit.box(g, '#3b3a3e', 0.075, 0.12, 0.174, 0, 0.035, 0.05); for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, 1], [0, -1]]) kit.box(g, STONE, 0.04, 0.035, 0.04, x * 0.065, 0.335, 0.05 + z * 0.065)
}
/** Motala Verkstad, where Juno was built: brick, a roof like a saw, and a chimney. */
export function works(kit: Kit, g: P) {
  kit.disk(g, '#a9a596', 0.5, 0.04, 0, 0, 0, 0.5, 24); kit.box(g, '#a4523a', 0.62, 0.17, 0.3, 0, 0.035, -0.06); for (let i = 0; i < 4; i++) kit.cut(g, i % 2 ? '#5a5f66' : '#666b72', [[-0.31 + i * 0.155, 0.205], [-0.155 + i * 0.155, 0.205], [-0.155 + i * 0.155, 0.29]], 0.3, 0, 0, -0.06); for (let i = 0; i < 6; i++) kit.box(g, kit.window, 0.05, 0.085, 0.304, -0.25 + i * 0.1, 0.075, -0.06)
  kit.disk(g, '#8f4632', 0.045, 0.52, 0.37, 0.035, -0.1, 0.03, 12); kit.disk(g, '#f4efe3', 0.034, 0.03, 0.37, 0.52, -0.1, 0.033, 12); const a = kit.group(g, -0.2, 0.05, 0.28); kit.rod(a, '#2f3440', [0, 0, 0], [0, 0.2, 0], 0.014); kit.rod(a, '#2f3440', [-0.06, 0.16, 0], [0.06, 0.16, 0], 0.01); for (const s of [-1, 1]) kit.rod(a, '#2f3440', [0, 0.005, 0], [s * 0.085, 0.06, 0], 0.014)
}
/** Söderköping is known for its ice cream. */
export function ice(kit: Kit, g: P) {
  kit.disk(g, '#c9b99a', 0.4, 0.04, 0, 0, 0, 0.4, 24); kit.disk(g, '#dfeef2', 0.12, 0.02, 0, 0.035, 0, 0.12, 20); kit.disk(g, '#dfeef2', 0.03, 0.1, 0, 0.05, 0, 0.03, 12); kit.disk(g, '#eaf5f8', 0.07, 0.2, 0, 0.14, 0, 0.19, 20)
  for (const [x, z, c] of [[-0.08, 0.05, '#f6b9c6'], [0.085, 0.04, '#fdf3d8'], [0, -0.08, '#8a5a3c']] as const) kit.ball(g, c, 0.1, x, 0.38, z); kit.ball(g, '#fffdf6', 0.085, 0, 0.47, 0); kit.ball(g, '#c8202c', 0.035, 0, 0.56, 0); const w = kit.cut(g, '#dba35a', [[-0.05, 0], [0.05, 0], [0, 0.24]], 0.02, 0.13, 0.4, -0.05); w.rotation.z = -0.35
}

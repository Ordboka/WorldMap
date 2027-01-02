// The things of Lund: a grey church with two towers, a white university, brick from every century, a green tram, and magnolias.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'
import { AMBER, railcar, type To } from '@/locations/norway/vehicles'
import { around, hip, ridge } from '../malmo/models'
export { around, cyclist, hip, house, ridge, timbered } from '../malmo/models'

type P = T.Object3D
export const WHITE = '#f6f3ea', BRICK = '#a9523c', TILE = '#b5573e', SLATE = '#4c525c', COPPER = '#7fae9c', GOLD = '#e2b04a', SAND = '#bdb6a5', SHADE = '#9d968a', LEAD = '#6b7678', GLASS = '#7fa3b8'
const flip = Math.PI / 2
/** The same thing on each of the four sides of a tower. */
const sides = (kit: Kit, g: P, x: number, z: number, f: (q: T.Group) => void) => { for (let a = 0; a < 4; a++) { const q = kit.group(g, x, 0, z); q.rotation.y = a * flip; f(q) } }
/** A pointed or round-headed opening in a wall that looks along +z. */
const arch = (kit: Kit, g: P, c: Paint, w: number, h: number, x: number, y: number, z: number, deep = 0.012) => { kit.box(g, c, w, h - w / 2, deep, x, y, z); const m = kit.disk(g, c, w / 2, deep, x, y + h - w / 2, z - deep / 2, w / 2, 12); m.rotation.x = flip }

/** Lund Cathedral, 1.9 long, with its two towers in the west (-x) and the round choir in the east. In three parts, because somebody has to be able to build it. */
export function cathedral(kit: Kit, p: P) {
  const g = kit.live(p), [west, nave, choir] = [0, 1, 2].map(() => kit.live(g)), hole = '#3a3c46'
  // The towers, four storeys of arches and a pyramid of lead.
  for (const v of [-1, 1]) {
    kit.box(west, SAND, 0.31, 1.0, 0.31, -0.79, 0, v * 0.235); hip(kit, kit.group(west, -0.79, 0, v * 0.235), LEAD, 0.35, 0.35, 0.3, 1.0, 0.03); kit.rod(west, GOLD, [-0.79, 1.28, v * 0.235], [-0.79, 1.4, v * 0.235], 0.008); kit.box(west, GOLD, 0.008, 0.01, 0.06, -0.79, 1.355, v * 0.235)
    for (const h of [0.27, 0.5, 0.74, 0.975]) kit.box(west, SHADE, 0.326, 0.016, 0.326, -0.79, h, v * 0.235)
    sides(kit, west, -0.79, v * 0.235, (q) => { for (const x of [-0.13, 0.13]) kit.box(q, SHADE, 0.022, 0.97, 0.01, x, 0, 0.158); for (const [y, n, w, h] of [[0.31, 2, 0.055, 0.13], [0.55, 2, 0.06, 0.14], [0.79, 3, 0.048, 0.14]]) for (let i = 0; i < n; i++) arch(kit, q, hole, w, h, (i - (n - 1) / 2) * 0.078, y, 0.157) })
  }
  kit.box(west, SAND, 0.2, 0.5, 0.17, -0.8, 0, 0); { const r = kit.cut(west, SAND, [[-0.085, 0], [0.085, 0], [0, 0.12]], 0.19, -0.8, 0.5, 0); r.rotation.y = flip; const q = kit.group(west, -0.9, 0, 0); q.rotation.y = -flip; arch(kit, q, SHADE, 0.13, 0.25, 0, 0, 0.004); arch(kit, q, '#4a332a', 0.085, 0.2, 0, 0, 0.011); arch(kit, q, kit.window, 0.09, 0.15, 0, 0.31, 0.005) }
  // The nave between its two low aisles.
  kit.box(nave, SAND, 0.94, 0.54, 0.34, -0.18, 0, 0); ridge(kit, nave, LEAD, 0.95, 0.38, 0.19, 0.54, -0.18)
  for (const v of [-1, 1]) { kit.box(nave, SAND, 0.94, 0.27, 0.16, -0.18, 0, v * 0.245); const a = kit.cut(nave, LEAD, [[0, 0], [0.19, 0], [0, 0.11]], 0.94, -0.18, 0.27, v * 0.16); a.rotation.y = -v * flip; const q = kit.group(nave, -0.18, 0, v * 0.17); if (v < 0) q.rotation.y = Math.PI
    for (let i = 0; i < 6; i++) { const x = ((i + 0.5) / 6 - 0.5) * 0.88; arch(kit, q, kit.window, 0.055, 0.14, x, 0.06, 0.158); arch(kit, q, kit.window, 0.048, 0.1, x, 0.405, 0.003); kit.box(q, SHADE, 0.02, 0.26, 0.022, x + 0.073, 0, 0.16) } kit.box(q, SHADE, 0.93, 0.013, 0.016, 0, 0.525, 0.004) }
  // The transept, the choir and the apse with its gallery.
  for (const v of [-1, 1]) { const q = kit.group(choir, 0.44, 0, v * 0.0); if (v < 0) q.rotation.y = Math.PI; kit.box(q, SAND, 0.32, 0.54, 0.44, 0, 0, 0.22); const r = kit.cut(q, LEAD, [[-0.18, 0], [0.18, 0], [0, 0.19]], 0.45, 0, 0.54, 0.22); void r; kit.cut(q, SAND, [[-0.16, 0], [0.16, 0], [0, 0.165]], 0.014, 0, 0.539, 0.44); for (const x of [-0.075, 0.075]) { arch(kit, q, kit.window, 0.06, 0.17, x, 0.07, 0.441); arch(kit, q, kit.window, 0.055, 0.15, x, 0.33, 0.441) } arch(kit, q, hole, 0.045, 0.07, 0, 0.56, 0.447); for (const x of [-0.15, 0, 0.15]) kit.box(q, SHADE, 0.02, 0.54, 0.012, x, 0, 0.443) }
  kit.box(choir, SAND, 0.26, 0.54, 0.34, 0.7, 0, 0); ridge(kit, choir, LEAD, 0.27, 0.38, 0.19, 0.54, 0.69); kit.disk(choir, SAND, 0.165, 0.5, 0.82, 0, 0, 0.165, 24); kit.cone(choir, LEAD, 0.185, 0.15, 0.82, 0.5, 0, 24)
  for (let i = 0; i < 9; i++) { const a = -flip + (i / 8) * Math.PI, q = kit.group(choir, 0.82, 0, 0); q.rotation.y = a + flip; kit.box(q, SHADE, 0.014, 0.36, 0.012, 0, 0, 0.166); if (i < 8) { const w = kit.group(choir, 0.82, 0, 0); w.rotation.y = a + flip + Math.PI / 16; if (i % 2) arch(kit, w, kit.window, 0.036, 0.13, 0, 0.17, 0.163); kit.box(w, hole, 0.034, 0.06, 0.01, 0, 0.4, 0.162) } }
  return { g, parts: [choir, nave, west] }
}

/** The university: white, with columns, and four sphinxes on the roof that ask nothing any more. */
export function university(kit: Kit, p: P) {
  const g = kit.group(p), shade = '#ddd8cb'
  kit.box(g, WHITE, 1.4, 0.42, 0.42); kit.box(g, WHITE, 0.5, 0.52, 0.54, 0, 0, 0.02); for (const [w, h, d, z] of [[1.44, 0.42, 0.46, 0], [0.54, 0.52, 0.58, 0.02]]) kit.box(g, shade, w, 0.035, d, 0, h, z); kit.box(g, shade, 1.412, 0.02, 0.432, 0, 0.2, 0); kit.box(g, '#8b9aa0', 1.3, 0.02, 0.34, 0, 0.455, 0)
  for (let i = 0; i < 6; i++) kit.disk(g, WHITE, 0.02, 0.42, -0.2 + i * 0.08, 0.04, 0.34, 0.017, 10); kit.box(g, shade, 0.54, 0.04, 0.2, 0, 0, 0.36); kit.box(g, shade, 0.62, 0.02, 0.27, 0, 0, 0.37); kit.box(g, WHITE, 0.54, 0.05, 0.16, 0, 0.46, 0.31); kit.cut(g, WHITE, [[-0.27, 0], [0.27, 0], [0, 0.11]], 0.12, 0, 0.555, 0.285)
  for (let i = 0; i < 5; i++) arch(kit, g, kit.window, 0.046, 0.17, -0.16 + i * 0.08, 0.06, 0.293); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const y of [0.05, 0.25]) arch(kit, g, kit.window, 0.056, 0.12, s * (0.33 + i * 0.105), y, 0.212)
  for (const a of [flip, -flip]) { const q = kit.group(g); q.rotation.y = a; for (const x of [-0.12, 0, 0.12]) for (const y of [0.05, 0.25]) arch(kit, q, kit.window, 0.056, 0.12, x, y, 0.702) }
  for (const s of [-1, 1]) for (const z of [-0.12, 0.13]) { const q = kit.group(g, s * 0.62, 0.455, z); q.rotation.y = s > 0 ? 0 : Math.PI; kit.box(q, shade, 0.17, 0.03, 0.07); kit.ball(q, '#c9b98f', 0.06, -0.01, 0.055, 0, 0.032, 0.03); kit.ball(q, '#c9b98f', 0.028, 0.055, 0.1, 0, 0.034); kit.box(q, '#c9b98f', 0.05, 0.02, 0.014, 0.07, 0.03, 0.02) }
  return g
}
/** Kungshuset, built for the king of Denmark in 1584: red brick, and a stair in a tower. */
export function kingsHouse(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, BRICK, 0.66, 0.34, 0.26); around(kit, g, 0.66, 0.26, [0.05, 0.19], 7, 2, [0.042, 0.075], WHITE); ridge(kit, g, TILE, 0.63, 0.3, 0.2, 0.34); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(g, BRICK, 0.03, 0.09 + i * 0.05, 0.26 - i * 0.065, s * 0.322, 0.34, 0); kit.disk(g, BRICK, 0.085, 0.66, 0, 0, 0.15, 0.085, 8); kit.cone(g, COPPER, 0.1, 0.1, 0, 0.66, 0.15, 8); kit.disk(g, COPPER, 0.045, 0.06, 0, 0.72, 0.15, 0.045, 8); kit.cone(g, COPPER, 0.055, 0.12, 0, 0.78, 0.15, 8); for (const y of [0.18, 0.34, 0.5]) kit.box(g, kit.window, 0.03, 0.06, 0.01, 0, y, 0.236); return g }
/** AF-borgen, the castle of the students, from 1851 and later: yellow plaster, battlements and a tower. */
export function borgen(kit: Kit, p: P) {
  const g = kit.group(p), c = '#e2c48a', s = '#efe2c2'; kit.box(g, c, 1.1, 0.42, 0.36); around(kit, g, 1.1, 0.36, [0.05, 0.17, 0.3], 11, 3, [0.045, 0.075], s); for (let i = 0; i < 14; i++) for (const v of [-1, 1]) kit.box(g, c, 0.045, 0.045, 0.03, -0.52 + i * 0.08, 0.42, v * 0.165); kit.box(g, '#8d9296', 1.0, 0.03, 0.28, 0, 0.42, 0)
  for (const x of [-0.5, 0.5]) { kit.box(g, c, 0.2, 0.6, 0.2, x, 0, 0.12); around(kit, kit.group(g, x, 0, 0.12), 0.2, 0.2, [0.12, 0.32, 0.47], 2, 2, [0.04, 0.07], s); for (const [u, v] of [[-0.08, -0.08], [0.08, -0.08], [-0.08, 0.08], [0.08, 0.08], [0, 0.085], [0, -0.085]]) kit.box(g, c, 0.045, 0.05, 0.035, x + u, 0.6, 0.12 + v) } arch(kit, g, '#5a4030', 0.12, 0.17, 0, 0, 0.183); return g
}
/** The university library: brick with stepped gables, and ivy that will be green again in a week. */
export function library(kit: Kit, p: P) {
  const g = kit.group(p), wing = (x: number, z: number, w: number, d: number, h: number, turn = 0) => { const q = kit.group(g, x, 0, z); q.rotation.y = turn; kit.box(q, BRICK, w, h, d); around(kit, q, w, d, [0.06, h * 0.52], Math.round(w / 0.11), 2, [0.045, h * 0.3], '#e4d6b8'); ridge(kit, q, SLATE, w - 0.05, d + 0.04, d * 0.62, h); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kit.box(q, BRICK, 0.034, d * (0.18 + i * 0.13), d * (1 - i * 0.2), s * (w / 2 - 0.017), h, 0) }
  wing(0, 0, 1.3, 0.3, 0.44); for (const x of [-0.5, 0, 0.5]) wing(x, 0.12, 0.44, 0.24, 0.46, flip); kit.cut(g, '#e4d6b8', [[-0.07, 0], [0.07, 0], [0.07, 0.12], [0, 0.18], [-0.07, 0.12]], 0.014, 0, 0, 0.345); kit.box(g, '#4a332a', 0.07, 0.12, 0.012, 0, 0, 0.357); kit.box(g, BRICK, 0.13, 0.86, 0.13, 0.24, 0, -0.14); kit.cone(g, SLATE, 0.115, 0.3, 0.24, 0.86, -0.14, 4).rotation.y = Math.PI / 4
  for (let i = 0; i < 26; i++) kit.ball(g, ['#8fae58', '#a3a05a', '#7d9a50'][i % 3], 0.035, -0.62 + 0.24 * dice(i, 1) + (i % 2) * 0.96, 0.05 + 0.3 * dice(i, 2), 0.155, 0.035, 0.012); return g
}
/** A brick church of the late 1800s with a very sharp spire: Allhelgonakyrkan. */
export function spire(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, BRICK, 0.62, 0.36, 0.28, 0.12, 0, 0); ridge(kit, g, SLATE, 0.63, 0.32, 0.24, 0.36, 0.12); kit.box(g, BRICK, 0.24, 0.36, 0.5, 0.22, 0, 0); { const r = kit.cut(g, SLATE, [[-0.14, 0], [0.14, 0], [0, 0.22]], 0.5, 0.22, 0.36, 0); void r } kit.disk(g, BRICK, 0.14, 0.36, 0.43, 0, 0, 0.14, 8); kit.cone(g, SLATE, 0.16, 0.24, 0.43, 0.36, 0, 8)
  for (const v of [0, Math.PI]) { const q = kit.group(g); q.rotation.y = v; for (const x of [-0.12, 0.0, 0.39]) arch(kit, q, kit.window, 0.05, 0.2, v ? -x : x, 0.08, 0.141); for (const x of [0.17, 0.27]) arch(kit, q, kit.window, 0.05, 0.2, v ? -x : x, 0.08, 0.251) } kit.box(g, BRICK, 0.22, 0.86, 0.22, -0.3, 0, 0); sides(kit, g, -0.3, 0, (q) => { for (const x of [-0.045, 0.045]) arch(kit, q, '#352b2c', 0.04, 0.17, x, 0.62, 0.111); arch(kit, q, kit.window, 0.06, 0.16, 0, 0.28, 0.111); kit.cut(q, BRICK, [[-0.11, 0], [0.11, 0], [0, 0.17]], 0.018, 0, 0.859, 0.1) }); kit.cone(g, COPPER, 0.13, 0.92, -0.3, 0.88, 0, 8); kit.ball(g, GOLD, 0.018, -0.3, 1.81, 0); return g
}
/** Klosterkyrkan, all that is left of a convent: brick, small, with steps on its gables. */
export function convent(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, BRICK, 0.6, 0.26, 0.22); ridge(kit, g, TILE, 0.57, 0.26, 0.19, 0.26); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kit.box(g, BRICK, 0.03, 0.05 + i * 0.045, 0.22 - i * 0.045, s * 0.292, 0.26, 0); for (const v of [0, Math.PI]) { const q = kit.group(g); q.rotation.y = v; for (let i = 0; i < 5; i++) arch(kit, q, kit.window, 0.038, 0.14, -0.22 + i * 0.11, 0.06, 0.111) } kit.box(g, SLATE, 0.05, 0.1, 0.05, 0.05, 0.42, 0); kit.cone(g, SLATE, 0.04, 0.16, 0.05, 0.52, 0, 6); return g }
/** Lund C, from 1858. More people change here than in most cities. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), c = '#e8cb8c'; kit.box(g, c, 0.95, 0.24, 0.22); around(kit, g, 0.95, 0.22, [0.04, 0.145], 9, 2, [0.045, 0.065], WHITE); ridge(kit, g, SLATE, 0.98, 0.26, 0.1, 0.24); kit.box(g, c, 0.26, 0.3, 0.27); ridge(kit, g, SLATE, 0.3, 0.27, 0.1, 0.3).rotation.y = 0; for (const s of [1, -1]) { const q = kit.group(g); if (s < 0) q.rotation.y = Math.PI; kit.cut(q, c, [[-0.13, 0], [0.13, 0], [0, 0.093]], 0.01, 0, 0.299, 0.137); const f = kit.disk(q, '#fffdf4', 0.034, 0.01, 0, 0.27, 0.136, 0.034, 16); f.rotation.x = flip; kit.box(q, '#23262f', 0.005, 0.026, 0.004, 0, 0.27, 0.148); for (const x of [-0.07, 0, 0.07]) kit.box(q, kit.window, 0.045, 0.1, 0.012, x, 0.04, 0.136); kit.box(q, '#8d4a3a', 0.96, 0.014, 0.1, 0, 0.13, 0.17); for (let i = 0; i < 6; i++) kit.rod(q, WHITE, [-0.45 + i * 0.18, 0, 0.2], [-0.45 + i * 0.18, 0.13, 0.2], 0.006) } return g
}
/** The central block of the hospital, twelve floors, which can be seen from Denmark on a good day. */
export function hospital(kit: Kit, p: P) { const g = kit.group(p), c = '#dfe3e2'; kit.box(g, c, 1.15, 1.12, 0.3); around(kit, g, 1.15, 0.3, Array.from({ length: 12 }, (_, i) => 0.05 + i * 0.088), 15, 3, [0.055, 0.045]); for (let i = 0; i < 13; i++) kit.box(g, '#b9cbd6', 1.156, 0.012, 0.306, 0, 0.018 + i * 0.088, 0); for (const x of [-0.36, 0.32]) kit.box(g, '#c9705a', 0.13, 1.24, 0.36, x, 0, 0); kit.box(g, '#8d9296', 1.13, 0.02, 0.28, 0, 1.12, 0); return g }
/** The tower of glass at Ideon, where the companies live that began as somebody's thesis. */
export function gateway(kit: Kit, p: P) { const g = kit.group(p), oval = (s: number): P2[] => Array.from({ length: 20 }, (_, i) => [Math.cos((i / 20) * TAU) * 0.33 * s, Math.sin((i / 20) * TAU) * 0.17 * s]); for (let i = 0; i < 15; i++) { kit.area(g, i % 3 ? '#8fb3c6' : '#a4c4d3', oval(1), { y: i * 0.115, h: 0.09, soft: false }); kit.area(g, '#e9eef0', oval(1.03), { y: i * 0.115 + 0.09, h: 0.025, soft: false }) } for (let i = 0; i < 15; i++) for (let k = 0; k < 9; k++) if (dice(i, k) > 0.35) { const a = 0.25 + k * 0.33, b = kit.box(g, kit.window, 0.055, 0.05, 0.01, Math.cos(a) * 0.327, i * 0.115 + 0.02, Math.sin(a) * 0.168); b.rotation.y = Math.atan2(Math.cos(a) / 0.33, Math.sin(a) / 0.17) } kit.area(g, '#cfd8dc', oval(0.7), { y: 1.725, h: 0.07, soft: false }); return g }
/** The greenhouses of the botanical garden: iron and glass, and jungle inside. */
export function glasshouse(kit: Kit, p: P) {
  const g = kit.group(p), pane = kit.glass('#cfeae4', 0.5); kit.box(g, WHITE, 0.95, 0.045, 0.26); for (let i = 0; i < 16; i++) kit.ball(g, ['#2f7a45', '#4c9a4a', '#3a8a5a'][i % 3], 0.05 + 0.03 * dice(i, 1), -0.42 + i * 0.056, 0.08 + 0.09 * dice(i, 2) + (Math.abs(i - 7.5) < 2 ? 0.12 : 0), 0.05 * (dice(i, 3) - 0.5), 0.08)
  kit.box(g, pane, 0.94, 0.13, 0.25, 0, 0.045, 0); ridge(kit, g, pane, 0.94, 0.25, 0.09, 0.175); kit.box(g, pane, 0.26, 0.26, 0.3, 0, 0.045, 0); kit.ball(g, pane, 0.13, 0, 0.305, 0, 0.12, 0.15); for (let i = 0; i <= 10; i++) { const x = -0.47 + i * 0.094; for (const s of [-1, 1]) { kit.rod(g, WHITE, [x, 0.04, s * 0.127], [x, 0.175, s * 0.127], 0.005); kit.rod(g, WHITE, [x, 0.175, s * 0.127], [x, 0.265, 0], 0.005) } } kit.rod(g, WHITE, [-0.47, 0.265, 0], [0.47, 0.265, 0], 0.006); for (const s of [-1, 1]) for (const v of [-1, 1]) kit.rod(g, WHITE, [s * 0.13, 0.04, v * 0.152], [s * 0.13, 0.31, v * 0.152], 0.006); kit.ball(g, WHITE, 0.016, 0, 0.43, 0); return g
}
/** ESS, the largest thing ever built out in these fields: a long low hall, and at its end a disc of a roof that hovers. */
export function spallation(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#d5dbdd', 1.5, 0.16, 0.24, -0.35, 0, 0); kit.box(g, '#b9c3c8', 1.51, 0.02, 0.26, -0.35, 0.16, 0); for (let i = 0; i < 14; i++) kit.box(g, i % 3 ? GLASS : kit.window, 0.06, 0.05, 0.012, -1.03 + i * 0.105, 0.05, 0.121)
  kit.disk(g, '#c9c4ba', 0.46, 0.26, 0.62, 0, 0, 0.46, 32); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, q = kit.group(g, 0.62, 0, 0); q.rotation.y = a; kit.box(q, i % 4 ? GLASS : kit.window, 0.085, 0.14, 0.012, 0, 0.06, 0.461) } kit.disk(g, '#eef1f1', 0.62, 0.035, 0.62, 0.29, 0, 0.6, 40); kit.disk(g, '#d9dfe0', 0.4, 0.05, 0.62, 0.325, 0, 0.3, 32); return g
}

/** The tram, in three parts that bend: green, with a black face. Every one of them has a name that the people of Lund chose. `part` -1 is the front (+x), 0 the middle. */
export const TRAM = 0.25
export function tramPart(kit: Kit, g: P, part: -1 | 0 | 1, to: To = ['1 Lund ESS', '1 Lund C']) {
  const dark = '#151a22', L = TRAM - 0.016; g.name = 'vehicle part'
  railcar(kit, g, { body: '#57c42e', roof: '#57c42e', cheek: dark, doors: '#57c42e', rake: 0.3, form: 'urbos', sign: AMBER, art: [[dark, [[-1, 0.4], [1, 0.4], [1, 0.9], [-1, 0.9]]]], name: { say: 'Skånetrafiken', ink: '#ffffff', on: dark, up: 0.35, high: 0.05 } }, { len: L, h: 0.15, w: 0.13, y: 0.026, nose: part ? (-part as 1 | -1) : 0, arm: !part, to })
  if (!part) for (const s of [-1, 1]) kit.box(g, '#5b6067', 0.018, 0.13, 0.11, s * (L / 2 + 0.006), 0.035, 0)
  return g
}

// ---------- April ----------
const BUDS = ['#c6d878', '#b2cf68', '#d6dc8c', '#a5c65e', '#bcd272']
/** A tree in the last week of April, when each of them has its own idea of what day it is. */
export const budding = (kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) => dice(i, 8) < 0.13 ? cherry(kit, p, x, z, h, y, i) : kit.tree(p, x, z, h, y, dice(i, 9) < 0.1 ? '#4f8a4c' : BUDS[Math.floor(dice(i, 4) * 5)])
export const cherry = (kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) => kit.tree(p, x, z, h, y, i % 3 ? '#f7d3dd' : '#fbf1f2')
/** A magnolia: hardly any leaves, and cups the size of a hand on every twig. */
export function magnolia(kit: Kit, p: P, x: number, z: number, y: number, h = 0.5, i = 0) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i * 1.7
  for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + i, tip: [number, number, number] = [Math.cos(a) * 0.42, 0.66 + 0.24 * dice(k, i), Math.sin(a) * 0.42]; kit.rod(g, '#8a7a6c', [0, 0, 0], [Math.cos(a) * 0.12, 0.32, Math.sin(a) * 0.12], 0.035); kit.rod(g, '#8a7a6c', [Math.cos(a) * 0.12, 0.32, Math.sin(a) * 0.12], tip, 0.02); for (let q = 0; q < 6; q++) { const b = a + (dice(k, q + i) - 0.5) * 1.3, r = 0.1 + 0.36 * dice(q, k + 3 + i), c = kit.ball(g, q % 3 ? '#fbe3e8' : '#eeb0c4', 0.062, Math.cos(b) * r, 0.52 + 0.4 * dice(q + 5, k + i), Math.sin(b) * r, 0.085); c.rotation.z = 0.3 } }
  return g
}
/** The bird of Lund: small, black, grey at the back of its neck, and with a pale eye that misses nothing. Looks along +x. */
export function jackdaw(kit: Kit, p: P, size = 1) {
  const g = kit.live(p), black = '#262934'; g.scale.setScalar(size); kit.ball(g, black, 0.06, 0, 0.085, 0, 0.042, 0.04).rotation.z = 0.25; kit.box(g, black, 0.075, 0.012, 0.035, -0.08, 0.06, 0); const head = kit.live(g, 0.05, 0.125, 0); kit.ball(head, '#8f95a3', 0.031, -0.006, 0, 0); kit.ball(head, black, 0.029, 0.008, 0.008, 0); kit.cone(head, black, 0.011, 0.04, 0.03, 0.002, 0, 6).rotation.z = -flip; for (const s of [-1, 1]) { kit.ball(head, '#eef3f7', 0.007, 0.024, 0.014, s * 0.02); kit.rod(g, '#1c1e26', [0, 0.05, s * 0.016], [0.004, 0, s * 0.016], 0.005) }
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0, 0.1, s * 0.03); kit.ball(w, black, 0.05, -0.012, 0, s * 0.055, 0.008, 0.065); return w })
  const pose = { head, /** Wings folded at 0; at 1 they beat with `t`. */ fly(k: number, t: number) { wings.forEach((w, i) => { const s = i ? 1 : -1; w.scale.z = 0.4 + 0.6 * k; w.rotation.x = s * (1.25 * (1 - k) - k * 0.75 * Math.sin(t)) }) } }; pose.fly(0, 0); return Object.assign(g, pose)
}
/** A rune stone: a slab that somebody has written round the edge of. */
export function runestone(kit: Kit, p: P, h: number, i = 0) { const g = kit.group(p); kit.cut(g, ['#9c968c', '#a59a8e', '#8d8a86'][i % 3], [[-h * 0.24, 0], [h * 0.25, 0], [h * 0.23, h * 0.55], [h * 0.12, h * 0.95], [-h * 0.08, h], [-h * 0.22, h * 0.66]], h * 0.16); kit.tube(g, '#b5402f', [[-h * 0.16, h * 0.06, h * 0.085], [-h * 0.15, h * 0.6, h * 0.085], [-h * 0.03, h * 0.86, h * 0.085], [h * 0.11, h * 0.7, h * 0.085], [h * 0.16, h * 0.08, h * 0.085]], h * 0.014); for (let k = 0; k < 4; k++) kit.box(g, '#b5402f', h * 0.02, h * 0.1, h * 0.01, (k - 1.5) * h * 0.06, h * (0.25 + (k % 2) * 0.05), h * 0.082); return g }
export const flower = (kit: Kit, p: P, c: string, x: number, y: number, z: number, s = 1) => { kit.box(p, '#6fa04a', 0.006 * s, 0.03 * s, 0.006 * s, x, y, z); kit.ball(p, c, 0.013 * s, x, y + 0.035 * s, z, 0.012 * s) }

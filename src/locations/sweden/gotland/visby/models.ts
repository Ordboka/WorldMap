// The things of Visby: the cathedral with its attic, ruins, the wall, the oldest tower in the North, rams of concrete, and a few guests from other centuries.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import { LIME, STONE, TILE, arch, roof } from '../models'

type P = T.Object3D
export const TAR = '#3b3735', OLD = ['#c9bfa8', '#bdb29a', '#d5ccb6', '#b3a892'], OAK = '#8a6242', GOLD = '#e2b04a'

// ---------- Sankta Maria ----------
/** One of the black hats: a bell, a lantern with openings, and a point. `w` is the width of the tower. */
export function hat(kit: Kit, g: P, x: number, y: number, z: number, w: number, tall = 1) {
  const k = w / 2; kit.lathe(g, TAR, [[k * 1.34, 0], [k * 1.28, w * 0.1], [k * 1.02, w * 0.42 * tall], [k * 0.62, w * 0.68 * tall], [k * 0.56, w * 0.74 * tall]], x, y, z, 8)
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; kit.rod(g, TAR, [x + Math.cos(a) * k * 0.46, y + w * 0.7 * tall, z + Math.sin(a) * k * 0.46], [x + Math.cos(a) * k * 0.46, y + w * 1.12 * tall, z + Math.sin(a) * k * 0.46], w * 0.035) }
  kit.lathe(g, TAR, [[k * 0.64, 0], [k * 0.66, w * 0.05], [k * 0.4, w * 0.28], [k * 0.12, w * 0.46], [0.004, w * 0.95 * tall]], x, y + w * 1.1 * tall, z, 8); kit.ball(g, GOLD, w * 0.05, x, y + w * (1.1 + 0.98 * tall), z)
}
/** Where things are inside: the floor of the nave, that of the attic, and how far the nave runs. */
export const NAVE = { x0: -0.4, x1: 0.3, wide: 0.21, loft: 0.4, ridge: 0.7, beam: -0.12 }
/**
 * The cathedral, 1.4 long: +x is east, +z is south. The north side (-z) opens, so that one sees the nave, and the attic above it.
 * `front` is what goes out of the way, `planks` the floor of the attic, `beams` the light from the high windows.
 */
export function cathedral(kit: Kit, p: P) {
  const g = kit.live(p), still = kit.group(g), { x0, x1, wide: W, loft: H, ridge: TOP } = NAVE, mid = (x0 + x1) / 2, L = x1 - x0, front = kit.live(g), glass = kit.window
  const pointed = (q: P, w: number, h: number, x: number, y: number, z: number) => { kit.cut(q, '#d8cfb8', [[-w * 0.72, 0], [w * 0.72, 0], [w * 0.72, h * 0.66], [0, h * 1.08], [-w * 0.72, h * 0.66]], 0.01, x, y - 0.012, z); kit.cut(q, glass, [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.64], [0, h], [-w / 2, h * 0.64]], 0.018, x, y, z) }
  // The west tower and the porch below it.
  kit.box(still, LIME, 0.27, 0.78, 0.27, -0.545, 0, 0); for (const y of [0.3, 0.56]) kit.box(still, '#ded5c0', 0.282, 0.014, 0.282, -0.545, y, 0); hat(kit, still, -0.545, 0.78, 0, 0.27)
  for (const s of [-1, 1]) for (const k of [-0.055, 0.055]) { arch(kit, still, '#4b4a52', 0.05, 0.13, -0.545 + k, 0.6, s * 0.137, 0.006); const w = arch(kit, still, '#4b4a52', 0.05, 0.13, -0.682, 0.6, k, 0.006); w.rotation.y = Math.PI / 2 }
  { const d = arch(kit, still, '#8a8072', 0.13, 0.2, -0.682, 0, 0, 0.012); d.rotation.y = Math.PI / 2; const e = arch(kit, still, '#5a4332', 0.085, 0.15, -0.688, 0, 0, 0.012); e.rotation.y = Math.PI / 2; kit.box(still, '#fff6df', 0.004, 0.075, 0.075, -0.682, 0.44, 0) }
  // The nave: the south wall, half a roof, and the big chapel. It is white inside.
  kit.box(still, '#d9cfba', L, 0.014, W * 2, mid, 0, 0); for (let i = 0; i < 7; i++) kit.box(still, i % 2 ? '#c6baa2' : '#b8ab92', L / 7 - 0.01, 0.003, W * 1.9, x0 + (i + 0.5) * (L / 7), 0.014, 0)
  kit.box(still, '#f6f1e4', L, H, 0.025, mid, 0, W - 0.012); for (let i = 0; i < 3; i++) pointed(still, 0.07, 0.24, x0 + 0.12 + i * 0.23, 0.1, W - 0.014); kit.box(still, '#efe7d4', 0.02, H - 0.004, W * 2 - 0.03, x0 + 0.01, 0, 0); kit.box(still, '#efe7d4', 0.02, H - 0.004, W * 2 - 0.03, x1 - 0.01, 0, 0)
  const half = (q: P, s: number) => { const len = Math.hypot(W + 0.03, TOP - H), r = kit.box(q, TILE[0], L + 0.03, 0.022, len, mid, (TOP + H) / 2 - 0.005, (s * (W + 0.03)) / 2); r.rotation.x = s * Math.atan2(TOP - H, W + 0.03); r.name = 'tiles' }
  half(still, 1); kit.rod(still, OAK, [x0, TOP - 0.02, 0], [x1, TOP - 0.02, 0], 0.012); for (const x of [x0 + 0.015, x1 - 0.015]) kit.cut(still, '#efe7d4', [[0, H], [W, H], [0, TOP]], 0.02, x, 0, 0).rotation.y = -Math.PI / 2
  kit.box(still, LIME, 0.25, 0.42, 0.18, 0.12, 0, W + 0.08); { const r = kit.cut(still, TILE[0], [[-0.14, 0], [0.14, 0], [0, 0.17]], 0.2, 0.12, 0.42, W + 0.08); r.name = 'tiles' } pointed(still, 0.1, 0.27, 0.12, 0.11, W + 0.172)
  // The chancel between the two small towers, which have eight sides.
  kit.box(still, LIME, 0.27, 0.36, 0.27, 0.47, 0, 0); roof(kit, still, TILE[1], 0.3, 0.32, 0.17, 0.46, 0.36); { const w = kit.group(still, 0.607, 0, 0); w.rotation.y = Math.PI / 2; for (const x of [-0.07, 0, 0.07]) pointed(w, 0.042, 0.22, x, 0.09, 0) }
  for (const s of [-1, 1]) { kit.disk(still, LIME, 0.083, 0.68, 0.365, 0, s * 0.2, 0.083, 8); kit.disk(still, '#ded5c0', 0.09, 0.014, 0.365, 0.5, s * 0.2, 0.09, 8); hat(kit, still, 0.365, 0.68, s * 0.2, 0.155, 1.15); for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + TAU / 8, w = arch(kit, still, '#4b4a52', 0.034, 0.09, 0.365 + Math.cos(a) * 0.077, 0.55, s * 0.2 + Math.sin(a) * 0.077, 0.006); w.rotation.y = Math.PI / 2 - a } }
  // The altar, a pulpit, and the winch under the roof.
  kit.box(still, '#cbbfa6', 0.05, 0.07, 0.13, x1 - 0.05, 0.014, 0.03); kit.box(still, '#7a2f33', 0.054, 0.012, 0.136, x1 - 0.05, 0.084, 0.03); kit.box(still, GOLD, 0.008, 0.09, 0.05, x1 - 0.025, 0.1, 0.03)
  // The north side: a wall with windows and the other half of the roof.
  kit.box(front, LIME, L, H, 0.03, mid, 0, -W - 0.004); for (let i = 0; i < 3; i++) pointed(front, 0.07, 0.24, x0 + 0.12 + i * 0.23, 0.1, -W - 0.021); half(front, -1); for (let i = 0; i < 4; i++) kit.box(front, '#ded5c0', 0.03, 0.3, 0.03, x0 + 0.01 + i * 0.23, 0, -W - 0.03)
  const planks = kit.live(g); for (let i = 0; i < 7; i++) kit.box(planks, i % 2 ? '#a57c52' : '#96704a', L / 7 - 0.004, 0.016, W * 2 - 0.05, x0 + (i + 0.5) * (L / 7), H - 0.008, 0)
  const winch = kit.live(g, NAVE.beam, H + 0.09, 0.06); for (const s of [-1, 1]) { const w = kit.ring(winch, OAK, 0.06, 0.009, 0, 0, s * 0.03); w.name = 'wheel' } for (let i = 0; i < 4; i++) kit.rod(winch, OAK, [0, 0, -0.03], [Math.cos((i / 4) * TAU) * 0.06, Math.sin((i / 4) * TAU) * 0.06, -0.03], 0.006); kit.rod(winch, OAK, [0, 0, -0.06], [0, 0, 0.06], 0.012)
  const crane = kit.live(g); kit.rod(crane, OAK, [NAVE.beam, TOP - 0.07, 0.05], [NAVE.beam, TOP - 0.07, -W - 0.16], 0.014); kit.disk(crane, '#5a4332', 0.024, 0.02, NAVE.beam, TOP - 0.1, -W - 0.13, 0.024, 10)
  const ray = kit.glass('#ffe08a', 0.42), beams = [0, 1, 2].map((i) => { const b = kit.live(g, x0 + 0.12 + i * 0.23, 0.32, W - 0.03), m = kit.box(b, ray, 0.075, 0.44, 0.07, 0, -0.31, -0.12); m.rotation.x = 0.62; return b })
  return Object.assign(g, { front, planks, winch, crane, beams, ray })
}

// ---------- what has lost its roof ----------
/** A wall of old stone with a broken top, `w` long, along x. `holes` are pointed windows: [x, how wide, from, to]. */
export function broken(kit: Kit, p: P, w: number, h: number, seed: number, { holes = [] as [number, number, number, number][], rough = 0.3, thick = 0.05, c = OLD[seed % 4] } = {}) {
  const n = Math.max(4, Math.round(w / 0.09)), top: [number, number][] = Array.from({ length: n + 1 }, (_, i) => [w / 2 - (i / n) * w, h * (1 - rough * dice(i, seed))]), s = new T.Shape([[-w / 2, 0], [w / 2, 0], ...top].map(([a, b]) => new T.Vector2(a, b)))
  for (const [x, a, y0, y1] of holes) { const q = new T.Path(), m = y1 - a * 0.9; q.moveTo(x - a / 2, y0); q.lineTo(x - a / 2, m); q.quadraticCurveTo(x - a / 2, y1 - a * 0.25, x, y1); q.quadraticCurveTo(x + a / 2, y1 - a * 0.25, x + a / 2, m); q.lineTo(x + a / 2, y0); q.closePath(); s.holes.push(q) }
  return kit.mesh(p, new T.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -thick / 2), c)
}
/** Two pillars and a pointed arch, open below. */
function span(kit: Kit, p: P, w: number, h: number, thick: number, c: string) { const s = new T.Shape(), a = w / 2, t = 0.05; s.moveTo(-a - t / 2, h * 0.52); s.quadraticCurveTo(-a - t / 2, h * 0.88, 0, h + t * 0.7); s.quadraticCurveTo(a + t / 2, h * 0.88, a + t / 2, h * 0.52); s.lineTo(a - t / 2, h * 0.52); s.quadraticCurveTo(a - t / 2, h * 0.82, 0, h - t * 0.5); s.quadraticCurveTo(-a + t / 2, h * 0.82, -a + t / 2, h * 0.52); return kit.mesh(p, new T.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -thick / 2), c) }
/** The nave of Sankta Karin: how long, how far apart the pillars are, and where the outer walls stand. */
export const KARIN = { x: [-0.42, -0.1, 0.22], row: 0.24, wall: 0.44, x0: -0.68, x1: 0.44 }
/** Sankta Karin: slim pillars, bare arches against the sky, and a choir with tall windows. +x is east. One looks in from the west, where the wall is low. */
export function karin(kit: Kit, p: P) {
  const g = kit.group(p), { x: XS, row: Z, wall: W, x0, x1 } = KARIN, L = x1 - x0, mid = (x0 + x1) / 2, side = (s: number, h: number, seed: number) => { const q = kit.group(g, mid, 0, s * W); broken(kit, q, L, h, seed, { holes: [[-0.36, 0.1, 0.16, 0.38], [0, 0.1, 0.16, 0.4], [0.36, 0.1, 0.16, 0.4]], rough: 0.28 }) }
  side(1, 0.56, 3); side(-1, 0.48, 5)
  for (const [i, x] of XS.entries()) for (const s of [-1, 1]) { kit.disk(g, OLD[(i + 1) % 4], 0.034, 0.44, x, 0, s * Z, 0.03, 8); kit.disk(g, OLD[2], 0.046, 0.022, x, 0.43, s * Z, 0.05, 8); kit.disk(g, OLD[2], 0.05, 0.03, x, 0, s * Z, 0.04, 8) }
  // The arches that still span the nave are what everybody comes to photograph.
  XS.forEach((x, i) => { const q = kit.group(g, x, 0, 0); q.rotation.y = Math.PI / 2; span(kit, q, Z * 2, 0.82, 0.045, OLD[(i + 2) % 4]) })
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const q = kit.group(g, (XS[i] + XS[i + 1]) / 2, 0, s * Z); span(kit, q, 0.32, 0.66, 0.04, OLD[i]) }
  // The choir: five sides of a circle.
  for (let i = 0; i < 5; i++) { const a = ((i - 2) / 5) * Math.PI * 1.02, q = kit.group(g, x1 + 0.06 + Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29); q.rotation.y = Math.PI / 2 - a; broken(kit, q, 0.2, 0.86, i + 11, { holes: [[0, 0.09, 0.2, 0.7]], rough: 0.12 }) }
  for (const s of [-1, 1]) { const q = kit.group(g, x1, 0, s * 0.355); q.rotation.y = Math.PI / 2; broken(kit, q, 0.2, 0.68, 20 + s, { rough: 0.3 }) }
  for (const s of [-1, 1]) { const q = kit.group(g, x0, 0, s * 0.33); q.rotation.y = Math.PI / 2; broken(kit, q, 0.24, 0.22, 30 + s, { rough: 0.6 }) }
  return g
}
/** The other churches: a nave without a roof, a stump of a tower, and green on everything. */
export function ruin(kit: Kit, p: P, l: number, w: number, h: number, seed: number, tower = 0) {
  const g = kit.group(p), n = Math.max(1, Math.round(l / 0.26)), holes = Array.from({ length: n }, (_, i): [number, number, number, number] => [((i + 0.5) / n - 0.5) * l, 0.07, h * 0.35, h * 0.72])
  kit.box(g, '#93a85c', l * 0.98, 0.014, w * 0.98); for (const s of [-1, 1]) { const q = kit.group(g, 0, 0, (s * w) / 2); broken(kit, q, l, h * (s > 0 ? 1 : 0.85), seed + s, { holes }) } const e = kit.group(g, l / 2, 0, 0); e.rotation.y = Math.PI / 2; broken(kit, e, w, h * 1.12, seed + 4, { holes: [[0, 0.08, h * 0.3, h * 0.85]], rough: 0.2 }); const o = kit.group(g, -l / 2, 0, 0); o.rotation.y = Math.PI / 2; broken(kit, o, w, tower ? tower : h * 0.7, seed + 6, { holes: [[0, 0.08, 0, 0.17]], rough: 0.25, thick: tower ? 0.13 : 0.05 })
  for (let i = 0; i < 7; i++) kit.ball(g, ['#5f8a48', '#6f9a52', '#55803f'][i % 3], 0.05, (dice(i, seed) - 0.5) * l, h * (0.2 + 0.6 * dice(i, seed + 2)), (i % 2 ? 0.5 : -0.5) * w, 0.06, 0.035); return g
}

// ---------- the wall ----------
/** One stretch, `long` along +x from its own origin, with teeth. */
export function stretch(kit: Kit, g: P, long: number, h: number, i: number) { const c = OLD[i % 4]; kit.box(g, c, long + 0.02, h + 0.12, 0.07, long / 2, -0.12, 0); const n = Math.max(1, Math.round(long / 0.075)); for (let k = 0; k < n; k++) kit.box(g, OLD[(i + k) % 4], 0.042, 0.042, 0.07, ((k + 0.5) / n) * long, h, 0) }
/** A tower that stands astride the wall, and looks out along -z. */
export function tower(kit: Kit, g: P, h: number, i: number, w = 0.2) { const c = OLD[(i + 1) % 4]; kit.box(g, c, w, h + 0.12, w * 0.9, 0, -0.12, 0); for (const a of [-1, 0, 1]) for (const s of [-1, 1]) { kit.box(g, OLD[(i + a + 2) % 4], w * 0.22, 0.05, w * 0.2, a * w * 0.37, h, s * w * 0.35) } for (const s of [-1, 1]) { kit.box(g, '#4b443c', 0.02, 0.075, 0.004, 0, h * 0.62, s * w * 0.452); kit.box(g, '#4b443c', 0.02, 0.06, 0.004, 0, h * 0.3, s * w * 0.452) } }
/** The thick one with a way through, along z. */
export function gate(kit: Kit, g: P, h: number, i: number) {
  for (const x of [-0.125, 0.125]) kit.box(g, OLD[(i + 1) % 4], 0.11, 0.42, 0.24, x, -0.12, 0); kit.box(g, OLD[(i + 1) % 4], 0.36, h - 0.26, 0.24, 0, 0.26, 0); for (const s of [-1, 1]) { arch(kit, g, '#3d362f', 0.14, 0.27, 0, 0, s * 0.121, 0.004); arch(kit, g, OLD[2], 0.19, 0.31, 0, 0, s * 0.119, 0.004); for (const x of [-0.09, 0.09]) kit.box(g, '#4b443c', 0.022, 0.07, 0.004, x, h * 0.72, s * 0.121) } for (const x of [-0.14, -0.047, 0.047, 0.14]) for (const z of [-0.09, 0.09]) kit.box(g, OLD[i % 4], 0.055, 0.05, 0.05, x, h, z)
}
/** Kruttornet: square, thick and without a door, from about 1160. */
export function powder(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#bdb29a', 0.36, 0.98, 0.36, 0, -0.1, 0); for (const y of [0.24, 0.52, 0.74]) kit.box(g, '#cfc5ae', 0.37, 0.012, 0.37, 0, y, 0); for (const s of [-1, 1]) { for (const [x, y] of [[-0.07, 0.34], [0.08, 0.6], [-0.06, 0.62]]) { kit.box(g, '#4b443c', 0.025, 0.08, 0.004, x, y, s * 0.181); kit.box(g, '#4b443c', 0.004, 0.08, 0.025, s * 0.181, y, x) } for (const a of [-1, 0, 1]) { kit.box(g, OLD[a + 1], 0.075, 0.06, 0.05, a * 0.13, 0.88, s * 0.155); kit.box(g, OLD[a + 1], 0.05, 0.06, 0.075, s * 0.155, 0.88, a * 0.13) } } kit.cone(g, TILE[1], 0.2, 0.12, 0, 0.86, 0, 4).rotation.y = Math.PI / 4; return g }

// ---------- houses ----------
/** A low wooden house as they stand in rows along the lanes, tarred or painted. The long side with the door looks along +z. */
export function low(kit: Kit, p: P, w: number, d: number, h: number, i: number) {
  const g = kit.group(p), wall = ['#5a4636', '#f1e7cf', '#e7c787', '#4d3f34', '#d9b7a0', '#c9d2c4', '#ead9b4', '#b98a5c'][i % 8], trim = i % 4 === 0 || i % 4 === 3 ? '#e9e0cc' : '#fffaf0'; kit.box(g, wall, w, h, d); roof(kit, g, TILE[i % 3], w + 0.04, d + 0.07, d * 0.58, 0, h).name = 'tiles'
  for (const s of [-1, 1]) for (const x of [-0.3, 0.3]) { kit.box(g, trim, 0.055, h * 0.5, 0.008, x * w, h * 0.34, (s * d) / 2); kit.box(g, kit.window, 0.037, h * 0.4, 0.012, x * w, h * 0.38, (s * d) / 2) } kit.box(g, trim, 0.06, h * 0.72, 0.008, 0, 0, d / 2); kit.box(g, ['#3f6b5a', '#7a3f35', '#3f5a7a'][i % 3], 0.045, h * 0.66, 0.012, 0, 0, d / 2); kit.box(g, '#e8dfca', 0.045, 0.1, 0.045, w * 0.22, h + d * 0.4, 0); return g
}
/** The old pharmacy: a merchant's storehouse of five floors, with a stepped gable at both ends. */
export function pharmacy(kit: Kit, p: P) { const g = kit.group(p), w = 0.34, d = 0.46, h = 0.6, a = w / 2, n = 5, up = 0.34; kit.box(g, '#efe6d2', w, h, d); kit.cut(g, TILE[0], [[-a, 0], [a, 0], [0, up * 0.88]], d * 0.95, 0, h, 0).name = 'tiles'; const o: [number, number][] = [[-a, 0], [a, 0]]; for (let k = 0; k < n; k++) { const u = a * (1 - k / n), y = (up * (k + 1)) / n; o.push([u, y], [u - a / n, y]) } for (let k = n - 1; k >= 0; k--) { const u = a * (1 - k / n), y = (up * (k + 1)) / n; if (k < n - 1) o.push([-(u - a / n), y]); o.push([-u, y]) } for (const s of [-1, 1]) { kit.cut(g, '#efe6d2', o, 0.03, 0, h, s * (d / 2 - 0.013)); for (let f = 0; f < 4; f++) for (const x of [-0.09, 0.09]) arch(kit, g, f ? kit.window : '#5d4a3c', 0.05, 0.085, x, 0.04 + f * 0.145, (s * d) / 2 + 0.003, 0.008); arch(kit, g, '#5d5148', 0.055, 0.1, 0, h + 0.05, (s * d) / 2 + 0.005, 0.008) } return g }
/** Climbing roses on a wall or a bush of them. */
export function roses(kit: Kit, p: P, x: number, y: number, z: number, h: number, seed: number) { const g = kit.group(p, x, y, z), c = [['#e0486a', '#f07a94'], ['#fbd0da', '#f7a8bb'], ['#d8303f', '#b8203a'], ['#fff3e0', '#ffe3c4']][seed % 4]; kit.ball(g, '#4f7d3f', h * 0.42, 0, h * 0.42, 0, h * 0.55, h * 0.36); for (let i = 0; i < 8; i++) { const a = i * 2.4, k = 0.2 + 0.75 * (i / 8); kit.ball(g, c[i % 2], h * 0.12, Math.cos(a) * h * 0.38 * Math.sin(k * 2.6), h * (0.1 + 0.8 * k), Math.sin(a) * h * 0.34 * Math.sin(k * 2.6)) } return g }

// ---------- animals and vehicles ----------
/** A Gute ram in concrete: a heavy body without legs, and horns that need no explanation. Looks along +x. */
export function ram(kit: Kit, p: P, size = 1, i = 0) {
  const g = kit.live(p), c = ['#a7a49c', '#989690', '#b2aea4'][i % 3], d = '#85827b', o = kit.group(g); o.scale.setScalar(size)
  kit.lathe(o, c, [[0, 0], [0.11, 0], [0.125, 0.05], [0.115, 0.12], [0.075, 0.175], [0, 0.19]], -0.03, 0, 0, 14).scale.x = 1.45; kit.box(o, d, 0.31, 0.02, 0.205, -0.03, 0.03, 0)
  kit.rod(o, c, [0.06, 0.1, 0], [0.13, 0.25, 0], 0.062); kit.ball(o, c, 0.06, 0.145, 0.27, 0, 0.055, 0.05); kit.ball(o, c, 0.045, 0.2, 0.245, 0, 0.036, 0.034); kit.ball(o, d, 0.012, 0.243, 0.243, 0, 0.012, 0.02)
  for (const s of [-1, 1]) { const h = kit.ring(o, d, 0.058, 0.026, 0.125, 0.275, s * 0.085); h.rotation.y = s * 0.45; kit.ball(o, c, 0.03, 0.125, 0.275, s * 0.09); kit.rod(o, d, [0.13, 0.32, s * 0.03], [0.13, 0.33, s * 0.08], 0.024); kit.ball(o, '#4a4844', 0.009, 0.185, 0.275, s * 0.036) }
  return g
}
/** The submarine: a dark back, a tower and a flag. The bow points along +x, and y 0 is the waterline. */
export function submarine(kit: Kit, p: P, len = 1.5) {
  const g = kit.live(p), o = kit.group(g), c = '#39434c'; o.scale.setScalar(len / 1.5); kit.ball(o, c, 0.76, 0, -0.05, 0, 0.13, 0.15); kit.box(o, '#2e363e', 1.02, 0.03, 0.13, -0.02, 0.055, 0); for (let i = 0; i < 9; i++) kit.box(o, '#48535d', 0.05, 0.004, 0.1, -0.46 + i * 0.11, 0.085, 0)
  const s = new T.Shape([[-0.15, 0], [0.13, 0], [0.11, 0.2], [-0.12, 0.2]].map(([a, b]) => new T.Vector2(a, b))); kit.mesh(o, new T.ExtrudeGeometry(s, { depth: 0.075, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }).translate(0.08, 0.07, -0.0375), c); for (const k of [-1, 1]) kit.box(o, '#2e363e', 0.09, 0.012, 0.11, 0.1, 0.2, k * 0.085)
  for (const [a, b, d] of [[-0.68, 0.16, 0.6], [-0.68, 0.16, -0.6]]) { const f = kit.box(o, '#2e363e', 0.1, 0.014, b, a, 0, 0); f.rotation.x = d; f.position.z = Math.sign(d) * 0.07 }
  kit.rod(o, '#dfe3e3', [-0.03, 0.27, 0], [-0.03, 0.42, 0], 0.005); kit.box(o, '#1267a8', 0.09, 0.056, 0.004, -0.078, 0.362, 0); kit.box(o, '#fbcb16', 0.09, 0.012, 0.006, -0.078, 0.384, 0); kit.box(o, '#fbcb16', 0.014, 0.056, 0.006, -0.06, 0.362, 0); return g
}
/** A flat lorry of 1968. Drives along +x. The bed is at .13. */
export function lorry(kit: Kit, p: P) { const g = kit.live(p); kit.box(g, '#4a4a4e', 0.72, 0.035, 0.14, -0.02, 0.06, 0); kit.box(g, '#b98a5a', 0.5, 0.03, 0.28, -0.12, 0.1, 0); for (let i = 0; i < 5; i++) kit.box(g, '#a3764a', 0.004, 0.032, 0.28, -0.32 + i * 0.1, 0.1, 0); kit.box(g, '#3f7f9a', 0.15, 0.12, 0.25, 0.22, 0.06, 0); kit.box(g, '#3f7f9a', 0.12, 0.09, 0.23, 0.2, 0.18, 0); kit.box(g, '#26364a', 0.004, 0.065, 0.2, 0.261, 0.19, 0); for (const s of [-1, 1]) { kit.box(g, '#26364a', 0.07, 0.06, 0.004, 0.205, 0.195, s * 0.116); kit.disk(g, '#fff7dd', 0.02, 0.008, 0.298, 0.11, s * 0.08, 0.02, 10).rotation.z = Math.PI / 2 } kit.box(g, '#f1ede2', 0.006, 0.03, 0.16, 0.297, 0.07, 0); for (const x of [0.21, -0.26]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.055, 0.045, x, 0.055, s * 0.12 - 0.022, 0.055, 14).rotation.x = Math.PI / 2; return g }
/** A mallard. Looks along +x; `head` turns, `feet` are for walking. */
export function duck(kit: Kit, p: P, size = 1, drake = true) { const g = kit.live(p); g.scale.setScalar(size); kit.ball(g, drake ? '#b9b4ac' : '#9a7a55', 0.075, 0, 0.075, 0, 0.05, 0.05); kit.ball(g, drake ? '#6b3f2c' : '#8a6a48', 0.045, 0.05, 0.08, 0, 0.042, 0.042); kit.cone(g, drake ? '#2b2a2e' : '#7a5f42', 0.03, 0.06, -0.06, 0.08, 0, 6).rotation.z = 1.1; const head = kit.live(g, 0.07, 0.1, 0); kit.rod(head, drake ? '#1f6b4a' : '#9a7a55', [0, 0, 0], [0.012, 0.05, 0], 0.02); kit.ball(head, drake ? '#1f6b4a' : '#9a7a55', 0.03, 0.015, 0.068, 0); kit.box(head, '#e9b03a', 0.036, 0.01, 0.024, 0.052, 0.056, 0); if (drake) kit.disk(head, '#ffffff', 0.022, 0.008, 0.002, 0.018, 0, 0.022, 10); for (const s of [-1, 1]) kit.ball(head, '#17131a', 0.005, 0.03, 0.076, s * 0.022); for (const s of [-1, 1]) kit.box(g, '#e98a2c', 0.03, 0.03, 0.014, 0, 0, s * 0.025); return Object.assign(g, { head }) }
/** A tree of the end of summer: broad, dark, with the first yellow in it. */
export function elm(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) { const g = kit.group(p, x, y, z), c = [['#5f8f45', '#6fa04e'], ['#6d9a48', '#8aa94c'], ['#55833f', '#648f47']][i % 3]; g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#6f5644', 0.05, 0.42, 0, 0, 0, 0.035, 6); kit.ball(g, c[0], 0.3, 0, 0.66, 0, 0.27); kit.ball(g, c[1], 0.21, 0.2, 0.56, 0.08, 0.18); kit.ball(g, c[0], 0.2, -0.18, 0.58, -0.06, 0.18); kit.ball(g, i % 4 ? c[1] : '#c9b24a', 0.17, 0.03, 0.83, 0.07, 0.14); return g }
/** The vats of the king: big open tubs with iron hoops, and what is in them. */
export function vat(kit: Kit, p: P) { const g = kit.live(p); kit.lathe(g, '#8a6242', [[0, 0.01], [0.135, 0], [0.15, 0.12], [0.158, 0.24], [0.14, 0.24], [0.13, 0.03], [0, 0.03]], 0, 0, 0, 16); for (const [y, r] of [[0.04, 0.142], [0.18, 0.157]]) kit.ring(g, '#4a4548', r, 0.008, 0, y, 0).rotation.x = Math.PI / 2; const hoard = kit.live(g, 0, 0.03, 0); kit.disk(hoard, '#d9b04a', 0.13, 0.02, 0, 0, 0, 0.13, 14); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.11 * Math.sqrt(i / 16); if (i % 4 === 1) { const o = kit.ring(hoard, '#e6e9ec', 0.026, 0.006, Math.cos(a) * r, 0.03, Math.sin(a) * r); o.rotation.x = 1.2 } else if (i % 4 === 3) { kit.disk(hoard, '#e8bd4e', 0.014, 0.05, Math.cos(a) * r, 0.015, Math.sin(a) * r, 0.026, 8) } else kit.ball(hoard, i % 2 ? '#dfe3e6' : '#e8bd4e', 0.02, Math.cos(a) * r, 0.024, Math.sin(a) * r, 0.012) } return Object.assign(g, { hoard }) }
export const line = (kit: Kit, p: P, c: string, a: P3, b: P3, r = 0.004) => kit.rod(p, c, a, b, r)
export type { P2 }
export { STONE }

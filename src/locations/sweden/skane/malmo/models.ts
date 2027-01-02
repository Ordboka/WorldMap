// The things of Malmö: a tower that turns, a castle in a moat, a bath house on poles, a statue with a stone, a crane, a bridge, and everybody on a bicycle.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import { doll } from '../../shared'

type P = T.Object3D
export const WHITE = '#f3f1ea', BRICK = '#a4503c', TILE = '#b5573e', SLATE = '#4c525c', COPPER = '#6fa593', GRANITE = '#a89c92', GOLD = '#e2b04a', BRONZE = '#5f9584', GLASS = '#7fa3b8'

/** Rows of windows on a wall that looks along +z. */
const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, [a, b]: P2, trim = '') => { for (const y of ys) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w; if (trim) kit.box(g, trim, a + 0.018, b + 0.02, 0.012, x, y - 0.01, z); kit.box(g, dice(i, y * 9 + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.018, x, y, z) } }
export const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, size: P2, trim = '') => { for (const [a, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { if (!n) continue; const q = kit.group(g); q.rotation.y = a; rows(kit, q, len * 0.94, off / 2, ys, n, size, trim) } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
export const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }
/** A roof with its ridge along x. */
export const ridge = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, x = 0, z = 0) => { const m = kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [0, h]], w, x, y, z); m.rotation.y = Math.PI / 2; return m }

// ---------- houses ----------
export interface Look { wall: string; roof?: string; kind?: 'gable' | 'flat' | 'step'; floors?: number; shop?: string; balcony?: boolean }
/** A house in a street, its long side to +z. */
export function house(kit: Kit, p: P, x: number, z: number, y: number, w: number, d: number, h: number, turn: number, { wall, roof = TILE, kind = 'gable', floors = Math.max(1, Math.round(h / 0.14)), shop, balcony }: Look) {
  const g = kit.group(p, x, y, z), each = h / floors, n = Math.max(2, Math.round(w / 0.105)), m = Math.max(1, Math.round(d / 0.12)), up = d * 0.42; g.rotation.y = turn
  kit.box(g, wall, w, h, d); around(kit, g, w, d, Array.from({ length: floors }, (_, i) => i * each + each * 0.3).slice(shop ? 1 : 0), n, m, [0.042, each * 0.5])
  if (shop) for (const s of [-1, 1]) { kit.box(g, kit.window, w * 0.86, each * 0.6, 0.014, 0, each * 0.12, (s * d) / 2); kit.box(g, shop, w * 0.92, 0.014, 0.05, 0, each * 0.8, s * (d / 2 + 0.022)) }
  if (balcony) for (const s of [-1, 1]) for (let f = 1; f < floors; f++) kit.box(g, WHITE, w * 0.34, 0.03, 0.05, s * w * 0.22, f * each, d / 2 + 0.02)
  if (kind === 'flat') { kit.box(g, roof, w + 0.02, 0.025, d + 0.02, 0, h, 0); kit.box(g, WHITE, w * 0.2, 0.05, d * 0.4, w * 0.2, h + 0.02, 0) }
  else { ridge(kit, g, roof, w + (kind === 'step' ? -0.064 : 0.002), d + 0.05, up, h); if (kind === 'step') for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(g, wall, 0.03, up * (0.36 + i * 0.25), d * (1 - i * 0.27), s * (w / 2 - 0.015), h, 0); else for (const s of [-1, 1]) { const e = kit.cut(g, wall, [[-d / 2, 0], [d / 2, 0], [0, d * 0.4]], 0.012, s * (w / 2 + 0.004), h - 0.003, 0); e.rotation.y = Math.PI / 2 } kit.box(g, '#8f4a38', 0.045, up * 0.75, 0.045, w * 0.22, h + up * 0.45, 0.02) }
  return g
}
/** Half-timbered, as round Lilla torg: brick between black beams, and nothing at right angles any more. */
export function timbered(kit: Kit, p: P, x: number, z: number, w: number, d: number, h: number, turn: number, y: number, brick = '#c98a5a') {
  const g = kit.group(p, x, y, z), dark = '#3b302b'; g.rotation.y = turn; kit.box(g, brick, w, h, d); ridge(kit, g, TILE, w + 0.05, d + 0.08, d * 0.55, h)
  for (const a of [0, 1, 2, 3]) { const q = kit.group(g), long = a % 2 ? d : w, off = a % 2 ? w : d, n = Math.round(long / 0.085); q.rotation.y = (a * Math.PI) / 2; for (const v of [0, h * 0.48, h - 0.018]) kit.box(q, dark, long + 0.012, 0.016, 0.012, 0, v, off / 2); for (let i = 0; i <= n; i++) kit.box(q, dark, 0.013, h, 0.012, (i / n - 0.5) * long, 0, off / 2); for (let i = 0; i < n; i += 2) for (const v of [0.13, 0.62]) kit.box(q, kit.window, 0.048, h * 0.24, 0.013, ((i + 0.5) / n - 0.5) * long, h * v, off / 2) }
  return g
}

// ---------- the tower ----------
/** One block of the tower: five storeys, five sides, and one of the corners is the spine. `k` is its size. */
export function cube(kit: Kit, p: P, k = 1, lit = true) {
  const g = kit.live(p), w = 0.22 * k, d = 0.2 * k, h = 0.36 * k, shape = (s: number, y: number, t: number, c: Paint) => kit.area(g, c, [[-w * s, -d * s], [w * s, -d * s], [w * s, d * 0.72 * s], [0, d * 1.32 * s], [-w * s, d * 0.72 * s]], { y, h: t, soft: false })
  shape(0.93, 0, h * 0.985, '#cfd8dd'); const each = h / 5; for (let i = 0; i < 5; i++) { shape(1, i * each + each * 0.55, each * 0.45, i % 2 ? '#f4f6f5' : '#fbfcfa'); if (lit) for (const [z, n] of [[-d * 0.94, 5]] as const) for (let q = 0; q < n; q++) kit.box(g, dice(q + i * 7, k + (p.children.length % 5)) > 0.45 ? kit.window : kit.windowOff, w * 0.26, each * 0.42, 0.006 * k, ((q + 0.5) / n - 0.5) * w * 1.85, i * each + each * 0.08, z) }
  if (lit) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) for (let q = 0; q < 4; q++) kit.box(g, dice(q + i * 5, s) > 0.45 ? kit.window : kit.windowOff, 0.006 * k, each * 0.42, d * 0.3, s * w * 0.94, i * each + each * 0.08, ((q + 0.5) / 4 - 0.56) * d * 1.6)
  // The white steel outside, which holds it all together.
  if (lit) for (const s of [-1, 1]) kit.rod(g, WHITE, [0, h * 0.02, d * 1.62], [s * w, h * 0.98, d * 0.74], 0.008 * k)
  return g
}
export const FLOOR = 0.4, QUARTER = Math.PI / 2
/** The whole of it. `twist(k)` turns every block by its share of a quarter; `rise(i, k)` says how far block `i` has come up. */
export function torso(kit: Kit, p: P, k = 1, lit = true) {
  const g = kit.live(p), blocks = Array.from({ length: 9 }, (_, i) => { const c = cube(kit, g, k, lit); c.position.y = i * FLOOR * k; return c })
  if (lit) { const top = blocks[8]; kit.box(top, '#dfe5e6', 0.2, 0.04, 0.2, 0, 0.36, 0); kit.rod(top, '#c4cbd0', [0.05, 0.4, 0.02], [0.05, 0.54, 0.02], 0.006) }
  // Between two blocks is a floor for the machines, set back.
  for (let i = 0; i < 9; i++) kit.disk(blocks[i], '#8c99a3', 0.13 * k, 0.045 * k, 0, 0.358 * k, 0, 0.13 * k, 10)
  const twist = (q: number) => blocks.forEach((b, i) => { b.rotation.y = -0.35 - (i / 8) * QUARTER * q }); twist(1)
  return { g, blocks, twist }
}

// ---------- the castle ----------
export function castle(kit: Kit, p: P) {
  const g = kit.live(p), wall = '#a8452f', roof = '#b9593f', win: P2 = [0.045, 0.07]
  const range = (x: number, z: number, w: number, d: number, h: number, turn = 0, floors = 3) => { const q = kit.group(g, x, 0, z); q.rotation.y = turn; kit.box(q, wall, w, h, d); around(kit, q, w, d, Array.from({ length: floors }, (_, i) => (h / floors) * (i + 0.3)), Math.round(w / 0.12), Math.max(1, Math.round(d / 0.14)), win, WHITE); ridge(kit, q, roof, w - 0.04, d + 0.05, d * 0.72, h); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kit.box(q, wall, 0.035, d * (0.24 + i * 0.16), d * (1 - i * 0.22), s * (w / 2 - 0.017), h, 0); return q }
  range(0.02, -0.38, 1.16, 0.3, 0.46); range(-0.78, 0.0, 0.62, 0.24, 0.3, Math.PI / 2, 2)
  // The two round towers for the guns, low and very thick.
  for (const [x, z] of [[0.76, -0.38], [-0.76, 0.42]]) { kit.disk(g, wall, 0.235, 0.36, x, 0, z, 0.225, 24); kit.disk(g, '#8f3a28', 0.24, 0.03, x, 0.3, z, 0.24, 24); kit.cone(g, roof, 0.25, 0.16, x, 0.36, z, 24); kit.ball(g, GOLD, 0.016, x, 0.53, z); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, q = kit.group(g, x, 0, z); q.rotation.y = a; kit.box(q, '#2b2624', 0.05, 0.03, 0.02, 0, 0.17, 0.227) } }
  // A stair tower in the corner.
  kit.disk(g, wall, 0.085, 0.62, -0.3, 0, -0.2, 0.085, 8); kit.cone(g, COPPER, 0.1, 0.22, -0.3, 0.62, -0.2, 8); for (const y of [0.15, 0.32, 0.48]) kit.box(g, kit.window, 0.03, 0.05, 0.01, -0.3, y, -0.115)
  kit.box(g, '#4a3428', 0.1, 0.14, 0.012, 0.2, 0, -0.225); kit.box(g, WHITE, 0.13, 0.015, 0.02, 0.2, 0.14, -0.223)
  return g
}
/** The mill by the castle: Dutch, from 1851. `sails` turns. */
export function mill(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#c9b295', 0.36, 0.16, 0.34); kit.disk(g, '#6b4c38', 0.15, 0.5, 0, 0.16, 0, 0.09, 8); kit.disk(g, '#8a6a4c', 0.22, 0.02, 0, 0.18, 0, 0.22, 8); kit.ball(g, '#4a3a32', 0.1, 0, 0.67, 0, 0.09)
  const s = kit.live(g, 0, 0.68, 0.13); kit.rod(g, '#4a3a32', [0, 0.68, 0], [0, 0.68, 0.13], 0.014); for (let i = 0; i < 4; i++) { const a = kit.group(s); a.rotation.z = (i * Math.PI) / 2; kit.box(a, '#5a4334', 0.014, 0.42, 0.012); kit.box(a, '#efe7d6', 0.07, 0.32, 0.005, 0.042, 0.09, 0) }
  return { g, sails: s }
}

// ---------- the bath house ----------
/** Kallis from the sea to the beach is along +z. Its middle is at 0, and the deck is .12 above the water. Men on the left, women on the right. */
export function bathHouse(kit: Kit, p: P) {
  const g = kit.live(p), green = '#6f9a7d', plank = '#c2a67e', y = 0.12
  for (const [x, z, w, d] of [[0, 0, 1.5, 0.2], [-0.66, -0.28, 0.18, 0.76], [0.66, -0.28, 0.18, 0.76], [0, 0.2, 0.42, 0.3], [0, -0.3, 0.05, 0.6], [-0.33, -0.6, 0.5, 0.12], [0.33, -0.6, 0.5, 0.12]]) kit.box(g, plank, w, 0.02, d, x, y - 0.02, z)
  const wing = (x: number, z: number, w: number, d: number, h = 0.16) => { kit.box(g, green, w, h, d, x, y, z); kit.box(g, WHITE, w + 0.008, 0.012, d + 0.008, x, y + h - 0.012, z); for (let i = 0; i < Math.round(w / 0.09); i++) kit.box(g, WHITE, 0.012, h, d + 0.006, x + ((i + 0.5) / Math.round(w / 0.09) - 0.5) * w, y, z); const long = w > d; const m = ridge(kit, g, '#8f979c', (long ? w : d) + 0.04, (long ? d : w) + 0.05, 0.07, y + h, x, z); if (!long) m.rotation.y = 0 }
  wing(-0.4, 0, 0.62, 0.17); wing(0.4, 0, 0.62, 0.17); wing(-0.68, -0.3, 0.12, 0.44); wing(0.68, -0.3, 0.12, 0.44); wing(0, 0.05, 0.26, 0.24, 0.22)
  for (const s of [-1, 1]) { kit.box(g, kit.window, 0.14, 0.05, 0.012, s * 0.4, y + 0.06, 0.088); kit.box(g, kit.window, 0.18, 0.055, 0.012, s * 0.42, y + 0.05, -0.089); kit.box(g, '#8f4a38', 0.035, 0.11, 0.035, s * 0.5, y + 0.2, -0.01); kit.box(g, '#4a3a32', 0.05, 0.1, 0.012, s * 0.24, y, -0.088)
    // Down into the cold.
    for (let i = 0; i < 4; i++) kit.box(g, plank, 0.09, 0.012, 0.03, s * 0.33, y - 0.04 - i * 0.035, -0.67 - i * 0.026); for (const e of [-1, 1]) kit.rod(g, WHITE, [s * 0.33 + e * 0.05, y + 0.07, -0.64], [s * 0.33 + e * 0.05, y - 0.1, -0.76], 0.006) }
  kit.box(g, kit.window, 0.16, 0.06, 0.012, 0, y + 0.1, 0.171); kit.box(g, '#4a3a32', 0.05, 0.09, 0.014, 0, y, 0.171)
  // A wall between the two sides, high enough.
  kit.box(g, green, 0.016, 0.13, 0.56, 0, y, -0.32)
  return g
}
export const poles = (kit: Kit, p: P, list: P2[], top = 0.1) => { for (const [x, z] of list) kit.disk(p, '#6b5344', 0.014, top + 0.16, x, -0.16, z, 0.014, 6) }

// ---------- the statue ----------
/** One of them, .3 tall, facing +z. The arms go up when `hold` is 1. All of one metal. */
export function bearer(kit: Kit, p: P, i: number) {
  const g = kit.live(p), c = i % 2 ? BRONZE : '#548a79', torso = kit.live(g, 0, 0.13, 0)
  const legs = [-1, 1].map((s) => { const l = kit.live(g, s * 0.03, 0.135, 0); kit.rod(l, c, [0, 0, 0], [0, -0.068, 0.012], 0.021); kit.rod(l, c, [0, -0.066, 0.012], [0, -0.132, 0], 0.017); kit.box(l, c, 0.03, 0.014, 0.055, 0, -0.137, 0.012); return l })
  kit.lathe(torso, c, [[0, -0.01], [0.044, 0], [0.04, 0.05], [0.056, 0.105], [0.03, 0.13], [0, 0.135]], 0, 0, 0, 9); kit.ball(torso, c, 0.034, 0, 0.165, 0.004, 0.038); kit.ball(torso, i === 2 ? '#4a7c6c' : c, 0.035, 0, 0.176, -0.012, 0.028)
  // Something to wear, for the children.
  kit.lathe(g, '#4a7c6c', [[0.05, 0.095], [0.046, 0.14], [0.03, 0.142]], 0, 0, 0, 9)
  const arms = [-1, 1].map((s) => { const a = kit.live(torso, s * 0.056, 0.108, 0); kit.rod(a, c, [0, 0, 0], [s * 0.006, -0.06, 0.006], 0.016); kit.rod(a, c, [s * 0.006, -0.06, 0.006], [s * 0.004, -0.122, 0.0], 0.013); kit.ball(a, c, 0.016, s * 0.004, -0.13, 0); return a })
  return { g, torso, arms, legs, pose(up: number, lean = 0) { torso.rotation.x = 0.28 * lean; arms.forEach((a, k) => a.rotation.set(-2.9 * up - 0.1, 0, (k ? 1 : -1) * 0.12)); legs.forEach((l, k) => (l.rotation.x = (k ? -1 : 1) * 0.3 * lean)) } }
}
/** The granite block, middle at the bottom, 1 wide before it is scaled. On the front the chimneys of Malmö. */
export function boulder(kit: Kit, p: P, relief = true) {
  const g = kit.live(p), m = kit.mesh(g, new T.IcosahedronGeometry(0.5, 1), GRANITE), v = m.geometry.attributes.position, seen = new Map<string, number>()
  for (let i = 0; i < v.count; i++) { const key = `${v.getX(i).toFixed(2)},${v.getY(i).toFixed(2)},${v.getZ(i).toFixed(2)}`, n = seen.get(key) ?? seen.set(key, seen.size).get(key)!, k = 0.88 + 0.22 * dice(n, 3); v.setXYZ(i, v.getX(i) * k * 1.12, Math.max(-0.17, Math.min(0.21, v.getY(i) * k * 0.62)) + 0.17, v.getZ(i) * k * 0.7) }
  m.geometry.computeVertexNormals(); m.position.set(0, 0, 0)
  if (relief) { const r = kit.group(g, -0.06, 0.13, 0.335); r.rotation.y = -0.08; kit.box(r, BRONZE, 0.52, 0.055, 0.03); for (const [x, w, h] of [[-0.2, 0.05, 0.09], [-0.13, 0.016, 0.16], [-0.09, 0.016, 0.14], [-0.02, 0.07, 0.085], [0.05, 0.014, 0.17], [0.09, 0.04, 0.11], [0.15, 0.016, 0.15], [0.21, 0.05, 0.08]]) kit.box(r, BRONZE, w, h, 0.026, x, 0, 0) }
  return g
}
export function plinth(kit: Kit, p: P) { const g = kit.group(p); for (const [w, d, y, h] of [[0.94, 0.74, 0, 0.035], [0.8, 0.6, 0.035, 0.05], [0.66, 0.48, 0.085, 0.12]]) kit.box(g, '#a98f82', w, h, d, 0, y, 0); kit.box(g, '#8d7a70', 0.67, 0.012, 0.49, 0, 0.2, 0); return g }
export const PLINTH = 0.212

// ---------- the crane ----------
/** The Kockums crane, 2.35 tall and 1.7 wide, on rails that run away from the camera. `trolley` goes along the beam, `hook` hangs from it. */
export function crane(kit: Kit, p: P, color = '#e9e5da') {
  const g = kit.live(p), H = 2.05, W = 0.78, blue = color === '#e9e5da' ? '#3f78b5' : '#a8281f'
  kit.box(g, color, 1.94, 0.2, 0.12, 0, H, -0.1); kit.box(g, color, 1.94, 0.2, 0.12, 0, H, 0.1); kit.box(g, blue, 1.95, 0.03, 0.33, 0, H + 0.2, 0); for (const s of [-1, 1]) kit.box(g, color, 0.14, 0.2, 0.32, s * 0.9, H, 0)
  // One stiff leg and one that gives a little.
  for (const z of [-1, 1]) { kit.rod(g, color, [-W - 0.04, 0.1, z * 0.34], [-W, H, z * 0.1], 0.062); kit.rod(g, color, [W + 0.04, 0.1, z * 0.34], [W, H, z * 0.05], 0.036) } for (const s of [-1, 1]) { kit.box(g, blue, 0.12, 0.1, 0.86, s * (W + 0.04), 0.02, 0); kit.rod(g, color, [s * (W + 0.02), 0.72, -0.26], [s * (W + 0.02), 0.72, 0.26], 0.026) }
  const trolley = kit.live(g, 0, H + 0.2, 0); kit.box(trolley, blue, 0.26, 0.12, 0.34, 0, 0.02, 0); kit.box(trolley, kit.window, 0.08, 0.06, 0.02, 0, 0.06, 0.18)
  const ropes = [-1, 1].map((s) => { const r = kit.live(trolley, s * 0.08, 0, 0); kit.box(r, '#3a3f49', 0.01, 1, 0.01, 0, -1, 0); return r }), hook = kit.live(trolley); kit.box(hook, '#e2a93a', 0.24, 0.07, 0.1)
  return { g, trolley, hook, /** Hook down by `d`. */ lower(d: number) { hook.position.y = -d; ropes.forEach((r) => r.scale.set(1, Math.max(0.01, d - 0.05), 1)) } }
}
/** A flat barge with a load on it, looking along +x. */
export function barge(kit: Kit, p: P, len = 2.2) { const g = kit.live(p), a = len / 2; kit.area(g, '#8a3a30', [[-a, -0.36], [a * 0.8, -0.36], [a, -0.2], [a, 0.2], [a * 0.8, 0.36], [-a, 0.36]], { y: -0.1, h: 0.17, soft: false }); kit.area(g, '#6d747b', [[-a * 0.98, -0.33], [a * 0.79, -0.33], [a * 0.96, -0.19], [a * 0.96, 0.19], [a * 0.79, 0.33], [-a * 0.98, 0.33]], { y: 0.07, h: 0.012, soft: false }); return g }
export function tug(kit: Kit, p: P, hull = '#2f4a66', len = 0.5) {
  const g = kit.live(p), a = len / 2; kit.area(g, hull, [[-a, -0.09], [a * 0.4, -0.1], [a, 0], [a * 0.4, 0.1], [-a, 0.09]], { y: -0.05, h: 0.12, soft: false }); kit.box(g, WHITE, len * 0.34, 0.09, 0.11, len * 0.06, 0.07, 0); kit.box(g, kit.window, len * 0.35, 0.03, 0.112, len * 0.06, 0.115, 0); kit.disk(g, '#2b2d34', 0.026, 0.12, -len * 0.14, 0.1, 0, 0.024, 10); kit.disk(g, '#d9a43a', 0.028, 0.03, -len * 0.14, 0.17, 0, 0.027, 10); return g
}

// ---------- the bridge ----------
/** Two of the four towers and their cables, for a deck along z. `low` and `high` are the decks. */
export function pylon(kit: Kit, p: P, high: number) { const g = kit.group(p), c = '#d6d9d6'; for (const s of [-1, 1]) { kit.box(g, c, 0.085, 2.25, 0.1, s * 0.27, -0.12, 0); kit.box(g, '#bfc3c1', 0.12, 0.2, 0.18, s * 0.27, -0.12, 0); for (const f of [-1, 1]) for (let i = 1; i < 8; i++) kit.rod(g, '#eef0ee', [s * 0.26, high + 0.15 + i * 0.165, 0], [s * 0.2, high, f * i * 0.21], 0.0055) } kit.box(g, c, 0.62, 0.07, 0.09, 0, high - 0.36, 0); return g }

// ---------- the town's own ----------
/** Sankt Petri, brick Gothic from the 1300s: a tall nave, buttresses and a tower with a green spire. The tower is in the west (-x). */
export function petri(kit: Kit, p: P) {
  const g = kit.group(p), b = '#a4573f'; kit.box(g, b, 0.86, 0.36, 0.2, 0.1, 0, 0); ridge(kit, g, COPPER, 0.88, 0.25, 0.17, 0.36, 0.1); kit.box(g, b, 0.8, 0.2, 0.4, 0.1, 0, 0); for (const s of [-1, 1]) { const r = kit.box(g, COPPER, 0.82, 0.02, 0.13, 0.1, 0.225, s * 0.155); r.rotation.x = s * 0.4; for (let i = 0; i < 7; i++) { kit.box(g, b, 0.03, 0.27, 0.05, -0.26 + i * 0.12, 0, s * 0.215); if (i < 6) kit.box(g, kit.window, 0.04, 0.12, 0.01, -0.2 + i * 0.12, 0.05, s * 0.202) } }
  kit.box(g, b, 0.22, 0.2, 0.52, 0.16, 0.0, 0); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(g, b, 0.22 - i * 0.05, 0.07 + i * 0.05, 0.03, 0.16, 0.2, s * 0.245); kit.disk(g, b, 0.17, 0.3, 0.52, 0, 0, 0.17, 7); kit.cone(g, COPPER, 0.19, 0.17, 0.52, 0.3, 0, 7)
  kit.box(g, b, 0.21, 0.78, 0.21, -0.42, 0, 0); for (const a of [0, 1, 2, 3]) { const q = kit.group(g, -0.42, 0, 0); q.rotation.y = (a * Math.PI) / 2; for (const x of [-0.045, 0.045]) kit.box(q, '#3a2c28', 0.03, 0.13, 0.01, x, 0.56, 0.104); kit.disk(q, '#23262f', 0.045, 0.012, 0, 0.49, 0.105, 0.045, 14).rotation.x = Math.PI / 2; kit.cut(q, b, [[-0.105, 0], [0.105, 0], [0, 0.13]], 0.02, 0, 0.78, 0.095) }
  kit.cone(g, COPPER, 0.135, 0.16, -0.42, 0.8, 0, 4).rotation.y = Math.PI / 4; kit.cone(g, COPPER, 0.07, 0.42, -0.42, 0.86, 0, 8); kit.ball(g, GOLD, 0.018, -0.42, 1.29, 0); return g
}
/** The town hall on Stortorget: Dutch Renaissance, as they imagined it in the 1860s. */
export function townHall(kit: Kit, p: P) {
  const g = kit.group(p), b = '#b25a42', s = '#e6d3ae'; kit.box(g, '#c9b58f', 0.92, 0.12, 0.28); kit.box(g, b, 0.92, 0.26, 0.28, 0, 0.12, 0); for (const y of [0.12, 0.245, 0.37]) kit.box(g, s, 0.94, 0.015, 0.3, 0, y, 0); around(kit, g, 0.92, 0.28, [0.035, 0.155, 0.275], 9, 2, [0.05, 0.075], s); ridge(kit, g, COPPER, 0.92, 0.3, 0.17, 0.385)
  for (const x of [-0.33, 0, 0.33]) { for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? s : b, 0.24 - i * 0.055, 0.055, 0.05, x, 0.385 + i * 0.05, 0.135); kit.ball(g, GOLD, 0.014, x, 0.6, 0.135) } kit.box(g, s, 0.05, 0.1, 0.05, 0, 0.54, 0); kit.cone(g, COPPER, 0.05, 0.2, 0, 0.63, 0, 8); return g
}
/** Malmö C: brick, a clock tower, and a glass hall behind it. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), b = '#b0603f'; kit.box(g, b, 1.1, 0.24, 0.24, 0, 0, 0.05); around(kit, kit.group(g, 0, 0, 0.05), 1.1, 0.24, [0.05, 0.15], 10, 2, [0.055, 0.06], '#ead9b8'); ridge(kit, g, SLATE, 1.12, 0.28, 0.11, 0.24, 0, 0.05); kit.box(g, b, 0.26, 0.32, 0.29, 0.1, 0, 0.05); kit.cut(g, '#ead9b8', [[-0.14, 0], [0.14, 0], [0, 0.12]], 0.3, 0.1, 0.32, 0.05); kit.disk(g, kit.window, 0.06, 0.02, 0.1, 0.24, 0.195, 0.06, 16).rotation.x = Math.PI / 2
  kit.box(g, b, 0.15, 0.56, 0.15, -0.5, 0, 0.05); kit.cone(g, SLATE, 0.12, 0.2, -0.5, 0.56, 0.05, 4).rotation.y = Math.PI / 4; for (const a of [0, 1, 2, 3]) { const q = kit.group(g, -0.5, 0, 0.05); q.rotation.y = (a * Math.PI) / 2; kit.disk(q, '#fffdf4', 0.045, 0.01, 0, 0.47, 0.077, 0.045, 16).rotation.x = Math.PI / 2; kit.box(q, '#23262f', 0.006, 0.034, 0.004, 0, 0.47, 0.085) }
  for (let i = 0; i < 6; i++) { const r = kit.cut(g, i % 2 ? '#c4d3da' : '#aebfc8', [[-0.17, 0], [-0.17, 0.12], [-0.1, 0.19], [0, 0.22], [0.1, 0.19], [0.17, 0.12], [0.17, 0]], 0.14, -0.35 + i * 0.14, 0, -0.26); r.rotation.y = Math.PI / 2 } return g
}
/** Two bicycles' worth of somebody. The bike looks along +x; `cargo` puts a box with children in front. */
export function cyclist(kit: Kit, p: P, i: number, { cargo = false } = {}) {
  const g = kit.live(p), c = ['#2f4a66', '#c8402f', '#2b2d34', '#4f9a7a', '#e2b04a', '#7d5a93'][i % 6], coat = ['#d9573c', '#3f7fb5', '#e0b84a', '#5a9a6c', '#c96f8a', '#efe6d6', '#39506e'][(i * 3) % 7], L = cargo ? 0.075 : 0.045
  for (const x of [-0.045, L]) { const w = kit.mesh(g, new T.TorusGeometry(0.031, 0.0055, 5, 14), '#2b2d34', x, 0.034, 0); void w } kit.rod(g, c, [-0.045, 0.034, 0], [0.0, 0.075, 0], 0.005); kit.rod(g, c, [0.0, 0.03, 0], [-0.018, 0.09, 0], 0.005); kit.rod(g, c, [0, 0.03, 0], [L - 0.01, 0.07, 0], 0.005); kit.rod(g, c, [L, 0.034, 0], [L - 0.016, 0.105, 0], 0.005); kit.rod(g, '#2b2d34', [L - 0.018, 0.106, -0.022], [L - 0.018, 0.106, 0.022], 0.0045)
  const d = doll(kit, g, coat, { trousers: ['#2f3a52', '#4a4247', '#5b6b86'][i % 3], hair: ['#6d4630', '#c9a25a', '#2b211c'][i % 3], ...(i % 3 === 0 ? { hat: '#f1ede2' } : {}) }); d.userData.live = false; d.scale.setScalar(0.33); d.position.set(-0.02, 0.052, 0); d.rotation.set(0, Math.PI / 2, 0); for (const s of [-1, 1]) kit.rod(g, coat, [-0.014, 0.158, s * 0.024], [L - 0.018, 0.108, s * 0.018], 0.008)
  if (cargo) { kit.box(g, '#a9794c', 0.075, 0.045, 0.07, 0.055, 0.03, 0); for (const s of [-1, 1]) { kit.ball(g, s > 0 ? '#e0503c' : '#f0c93a', 0.016, 0.055, 0.09, s * 0.016); kit.ball(g, '#f0c09a', 0.013, 0.058, 0.085, s * 0.016) } }
  return g
}
/** A maple or a beech in the middle of October. */
const LEAVES = ['#d98a2f', '#c9632e', '#e3b23c', '#a8b04a', '#7f9a45', '#d0762c', '#b9482f', '#e6c14f']
export const leafy = (kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number, mix = 1) => kit.tree(p, x, z, h, y, dice(i, 9) < mix ? LEAVES[Math.floor(dice(i, 4) * 8)] : ['#6f9a4d', '#7fa653'][i % 2])
export const V3 = (a: P3) => new T.Vector3(...a)

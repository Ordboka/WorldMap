// The things of Blekinge: beech and cherry in the first week of May, islands of pink granite, the houses of the naval city, and ships.
import type * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { WHITE, flag, home } from '../shared'
import * as ships from '../../norway/ships'

type P = T.Object3D
/** The orange plaster and the tiles of the shipyard. */
export const PLASTER = '#e08a5e', TILES = '#b4583c', NAVY = '#7d8890'
const GRANITE = ['#c2a59a', '#b39a92', '#cdb3a6', '#a9958f']

// ---------- trees: few corners in a big scale, and nobody counts them ----------
const crown = (kit: Kit, p: P, x: number, z: number, y: number, h: number, i: number) => { const g = kit.group(p, x, y, z); g.scale.setScalar(h * 3); g.rotation.y = i * 1.3; return g }
/** A beech whose leaves are three days old. */
export function beech(kit: Kit, p: P, x: number, z: number, y: number, h: number, i: number) {
  const g = crown(kit, p, x, z, y, h, i), c = ['#a8d552', '#93c74a', '#b7dd6a', '#86bb46'][i % 4]
  kit.disk(g, '#a29c92', 0.02, 0.14, 0, 0, 0, 0.016, 5); kit.ball(g, c, 0.115, 0, 0.22, 0, 0.11); kit.ball(g, c, 0.075, 0.07, 0.18, 0.03, 0.065); kit.ball(g, c, 0.07, -0.065, 0.2, -0.03, 0.06)
}
/** An oak by the sea: crooked, wide, and late. */
export function oak(kit: Kit, p: P, x: number, z: number, y: number, h: number, i: number) {
  const g = crown(kit, p, x, z, y, h, i), c = ['#a89a4a', '#b9a552', '#97964a'][i % 3], w = '#6a5646'
  kit.rod(g, w, [0, 0, 0], [0.025, 0.1, 0.01], 0.021); kit.rod(g, w, [0.02, 0.09, 0.01], [-0.07, 0.17, 0], 0.012); kit.rod(g, w, [0.02, 0.09, 0.01], [0.09, 0.17, 0.02], 0.013)
  kit.ball(g, c, 0.085, -0.075, 0.2, 0, 0.05); kit.ball(g, c, 0.09, 0.09, 0.2, 0.02, 0.055); kit.ball(g, c, 0.075, 0.01, 0.245, -0.01, 0.045)
}
export function cherry(kit: Kit, p: P, x: number, z: number, y: number, h: number, i: number) {
  const g = crown(kit, p, x, z, y, h, i), c = ['#fbe3ea', '#f6c4d3', '#ffffff', '#f3b3c8'][i % 4]
  kit.disk(g, '#6b4a42', 0.016, 0.11, 0, 0, 0, 0.012, 5); kit.ball(g, c, 0.1, 0, 0.175, 0, 0.075); kit.ball(g, c, 0.065, 0.065, 0.15, 0.03, 0.05); kit.ball(g, c, 0.06, -0.06, 0.16, -0.02, 0.045)
}
export function pine(kit: Kit, p: P, x: number, z: number, y: number, h: number, i: number) {
  const g = crown(kit, p, x, z, y, h, i), c = ['#4b7f52', '#56895a'][i % 2]
  kit.disk(g, '#b06f4a', 0.015, 0.24, 0, 0, 0, 0.011, 5); kit.ball(g, c, 0.09, 0, 0.26, 0, 0.055); kit.ball(g, c, 0.06, 0.03, 0.31, 0.01, 0.035)
}

/** One of a thousand: a hump of granite, green on top if it is big enough, with a tree or a cottage. */
export function islet(kit: Kit, p: P, x: number, z: number, r: number, i: number) {
  const g = kit.group(p, x, 0, z), k = 0.65 + 0.35 * dice(i, 4), top = 0.05 + r * 0.12; g.rotation.y = dice(i, 9) * TAU
  kit.ball(g, GRANITE[i % 4], r, 0, -0.012, 0, top, r * k); if (r < 0.15) return
  kit.ball(g, ['#93c257', '#a3cd62', '#86b850'][i % 3], r * 0.86, 0, 0, 0, top * 1.12, r * k * 0.84)
  const n = Math.round(r * 9), cabin = r > 0.24 && i % 3 === 0; if (cabin) home(kit, g, 'falu', r * 0.2, 0, { y: top * 0.95, w: 0.13, d: 0.18, h: 0.1, turn: 0.4, i })
  for (let j = 0; j < n; j++) { const a = j * 2.4 + i, d = r * (cabin ? 0.55 : 0.42) * Math.sqrt((j + 0.6) / n); [oak, beech, pine, beech][(i + j) % 4](kit, g, Math.cos(a) * d - (cabin ? r * 0.18 : 0), Math.sin(a) * d * k, top * 0.78, 0.2 + 0.08 * dice(i, j), i + j) }
}

// ---------- the city that was built for the navy ----------
/** The ropewalk, `len` long: a red workshop between two plastered houses. The roof and the front are one lid, hinged at the back: `lid.rotation.x` -1.7 opens it. */
export function ropewalk(kit: Kit, p: P, len: number, live = true) {
  const g = kit.group(p), H = 0.21, D = 0.36, w = len - 0.5, red = '#9c3a2d', wood = '#cdb48e'
  for (const s of [-1, 1]) {
    const o = kit.group(g, s * (len / 2 - 0.15), 0, 0); kit.box(o, '#b9b3a8', 0.33, 0.02, 0.47); kit.box(o, PLASTER, 0.31, 0.33, 0.45); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(o, WHITE, 0.035, 0.33, 0.035, x * 0.145, 0, z * 0.215); kit.box(o, WHITE, 0.335, 0.018, 0.475, 0, 0.318, 0)
    kit.cone(o, TILES, 0.36, 0.13, 0, 0.335, 0, 4).rotation.y = TAU / 8; kit.box(o, '#8f5a3f', 0.16, 0.05, 0.16, 0, 0.4, 0); kit.cone(o, TILES, 0.15, 0.07, 0, 0.45, 0, 4).rotation.y = TAU / 8
    for (const z of [-1, 1]) { for (const x of [-0.075, 0.075]) for (const y of [0.07, 0.2]) { kit.box(o, WHITE, 0.055, 0.075, 0.008, x, y, z * 0.226); kit.box(o, kit.window, 0.04, 0.06, 0.01, x, y + 0.007, z * 0.227) } }
  }
  kit.box(g, '#b9b3a8', w, 0.02, D + 0.02); kit.box(g, wood, w, 0.006, D, 0, 0.02, 0); for (let i = 0; i < 4; i++) kit.box(g, '#a98f6a', w, 0.002, 0.006, 0, 0.026, -0.13 + i * 0.085)
  kit.box(g, red, w, H, 0.014, 0, 0.02, -D / 2); kit.box(g, wood, w, H, 0.004, 0, 0.02, -D / 2 + 0.01)
  const n = Math.round(w / 0.2), panes = (o: P, y: number, z: number, h = 0.07) => { for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w; kit.box(o, WHITE, 0.075, h, 0.012, x, y, z); kit.box(o, kit.window, 0.028, h - 0.016, 0.014, x - 0.017, y + 0.008, z); kit.box(o, kit.window, 0.028, h - 0.016, 0.014, x + 0.017, y + 0.008, z) } }
  panes(g, 0.1, -D / 2 + 0.008)
  for (let i = 0; i <= n; i++) kit.box(g, '#b59a72', 0.012, H, 0.012, (i / n - 0.5) * w, 0.02, -D / 2 + 0.014)
  const lid = live ? kit.live(g, 0, H + 0.02, -D / 2) : kit.group(g, 0, H + 0.02, -D / 2)
  // Two steps of tiles with a strip of wall between them.
  const slope = (y: number, z: number, wide: number, a: number, c = TILES) => { const r = kit.box(lid, c, w + 0.02, 0.014, wide, 0, y, z); r.rotation.x = a }
  slope(0.03, 0.035, 0.12, -0.62); slope(0.03, D - 0.035, 0.12, 0.62); kit.box(lid, red, w, 0.05, D - 0.16, 0, 0.05, D / 2); panes(lid, 0.066, D - 0.075, 0.03); slope(0.13, 0.115, 0.17, -0.5); slope(0.13, D - 0.115, 0.17, 0.5)
  kit.box(lid, red, w, H, 0.014, 0, -H, D); panes(lid, -H + 0.08, D + 0.003)
  return { g, lid, floor: 0.027, w }
}
/** The Admiralty Church: a red cross of wood under green copper, built to last a few years while they saved up for a stone one. */
export function admiralty(kit: Kit, p: P, w = 0.8) {
  const g = kit.group(p), red = '#b8432e', cap = '#86bfa9', h = w * 0.36, a = w * 0.42, r4 = TAU / 8
  for (const [x, z, bw, bd] of [[0, 0, w, a], [0, 0, a, w * 0.9]]) { kit.box(g, '#a7a39b', bw + 0.015, 0.06, bd + 0.015, x, 0, z); kit.box(g, red, bw, h, bd, x, 0.05, z); kit.box(g, '#93331f', bw + 0.03, 0.022, bd + 0.03, x, h + 0.03, z) }
  kit.box(g, red, a * 1.12, h * 1.32, a * 1.12, 0, 0.05, 0)
  for (const [x, z, bw, bd] of [[-w * 0.36, 0, w * 0.32, a], [w * 0.36, 0, w * 0.32, a], [0, w * 0.32, a, w * 0.3], [0, -w * 0.32, a, w * 0.3]]) { const c = kit.cone(g, cap, 0.7071, h * 0.34, x, h + 0.05, z, 4); c.rotation.y = 0; c.geometry.rotateY(r4); c.scale.set(bw + 0.05, 1, bd + 0.05) }
  const big = kit.cone(g, cap, a * 0.86, h * 0.62, 0, h * 1.32 + 0.05, 0, 4); big.rotation.y = r4; kit.box(g, '#6f5f50', a * 0.36, h * 0.1, a * 0.36, 0, h * 1.32 + h * 0.47, 0); kit.disk(g, red, a * 0.13, h * 0.2, 0, h * 1.95, 0, a * 0.13, 8); kit.cone(g, cap, a * 0.17, h * 0.24, 0, h * 2.14, 0, 8); kit.rod(g, '#e2b04a', [0, h * 2.3, 0], [0, h * 2.62, 0], 0.005)
  const pane = (x: number, z: number, side: boolean) => { kit.box(g, WHITE, side ? 0.008 : 0.062, h * 0.5, side ? 0.062 : 0.008, x, 0.05 + h * 0.3, z); kit.box(g, kit.window, side ? 0.011 : 0.044, h * 0.43, side ? 0.044 : 0.011, x, 0.05 + h * 0.33, z) }
  for (const s of [-1, 1]) { for (const x of [-0.36, 0.36]) for (const q of [-0.05, 0.05]) pane(x * w + q, (s * a) / 2, false); for (const x of [-0.11, 0.11]) pane(x * w, s * w * 0.45, false); for (const z of [-0.1, 0.1]) { pane((s * w) / 2, z * w, true) } }
  kit.box(g, WHITE, 0.09, h * 0.55, 0.012, 0, 0.05, w * 0.45); kit.box(g, '#a7a39b', 0.16, 0.05, 0.09, 0, 0, w * 0.45 + 0.04)
  return g
}
/** Fredrik's church on the great square: yellow, with two square towers. Its front looks along +z. */
export function fredrik(kit: Kit, p: P, s = 0.5) {
  const g = kit.group(p), c = '#eec27a'; g.scale.setScalar(s); kit.box(g, c, 0.62, 0.42, 1.0, 0, 0, -0.2); const r = kit.cut(g, '#6f7f7a', [[-0.35, 0], [0.35, 0], [0, 0.26]], 1.02, 0, 0.42, -0.2); r.rotation.y = 0
  kit.cut(g, c, [[-0.2, 0], [0.2, 0], [0.2, 0.46], [0, 0.6], [-0.2, 0.46]], 0.12, 0, 0, 0.34); kit.box(g, '#6a4a38', 0.12, 0.24, 0.02, 0, 0, 0.4)
  for (const q of [-1, 1]) { kit.box(g, c, 0.24, 0.78, 0.24, q * 0.3, 0, 0.3); kit.box(g, WHITE, 0.27, 0.03, 0.27, q * 0.3, 0.52, 0.3); kit.box(g, WHITE, 0.28, 0.035, 0.28, q * 0.3, 0.78, 0.3); kit.box(g, '#5c5a55', 0.09, 0.15, 0.25, q * 0.3, 0.58, 0.3); for (const z of [-0.5, -0.2]) kit.box(g, kit.window, 0.02, 0.2, 0.1, q * 0.31, 0.12, z) }
  return g
}
const PASTEL = ['#f2d79a', '#e9b98c', '#f6ead0', '#cfd8c4', '#e8c9b4', '#f0c25e', '#d9dfe2']
/** A town house of two floors. Seven colours, and no two alike next to each other. */
export const townhouse = (kit: Kit, p: P, x: number, z: number, i: number, y = 0, turn = 0, d = 0.3, w = 0.25, h = 0.25) => home(kit, p, 'town', x, z, { y, turn, i, w, d, h, floors: 2, wall: PASTEL[i % 7] })

// ---------- ships, all of them along +x ----------
export const hull = (kit: Kit, g: P, c: string, len: number, wide: number, h: number, y = -0.03, blunt = 0.45) => kit.area(g, c, [[-len / 2, -wide * 0.4], [-len * 0.3, -wide / 2], [len * blunt * 0.4, -wide / 2], [len / 2, 0], [len * blunt * 0.4, wide / 2], [-len * 0.3, wide / 2], [-len / 2, wide * 0.4]], { y, h, soft: false })
/** A ship of the line with three masts. The sails hang in `sails`, one group for each yard: scale.y from .1 (tied up) to 1. */
export function warship(kit: Kit, p: P, len = 0.9, live = true, brace = 0) {
  const g = kit.group(p), k = len; hull(kit, g, '#7a4a2c', k, k * 0.24, k * 0.1); hull(kit, g, '#e9b83a', k * 0.99, k * 0.247, k * 0.04, k * 0.055); hull(kit, g, '#5a3a26', k * 0.98, k * 0.235, k * 0.03, k * 0.095)
  kit.box(g, '#7a4a2c', k * 0.22, k * 0.07, k * 0.19, -k * 0.38, k * 0.11, 0); kit.box(g, '#e9b83a', k * 0.225, k * 0.014, k * 0.2, -k * 0.38, k * 0.175, 0); for (const z of [-0.05, 0, 0.05]) kit.box(g, kit.window, 0.01, k * 0.035, k * 0.03, -k * 0.492, k * 0.12, z * k)
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) kit.box(g, '#2b211c', k * 0.03, k * 0.024, 0.006, k * (-0.3 + i * 0.08), k * 0.062, s * k * 0.1245)
  kit.rod(g, '#8a6a4c', [k * 0.45, k * 0.1, 0], [k * 0.72, k * 0.22, 0], k * 0.009); const sails: T.Group[] = []
  for (const [x, h] of [[0.26, 0.72], [0, 0.82], [-0.26, 0.62]]) { kit.rod(g, '#8a6a4c', [x * k, k * 0.08, 0], [x * k, h * k, 0], k * 0.012); for (const [y, w] of [[0.62, 0.36], [0.95, 0.27]]) { const top = y * h * k; const yard = kit.group(g, x * k, top, 0); yard.rotation.y = brace; kit.rod(yard, '#6f523a', [0.012, 0, -w * k * 0.5], [0.012, 0, w * k * 0.5], k * 0.008); const s = live ? kit.live(g, x * k, top, 0) : kit.group(g, x * k, top, 0); s.rotation.y = brace; const tall = h * k * (y < 0.9 ? 0.36 : 0.27); for (const [q, o] of [[0, 0], [0.5, 0.022], [1, 0.012]]) { const b = kit.box(s, '#fdf6e4', 0.012, tall * 0.36, w * k * (0.84 + 0.14 * q), 0.02 + o * k * 2, -tall * (0.35 + q * 0.31), 0); b.rotation.z = [0.22, 0, -0.2][q * 2] } sails.push(s) } }
  const f = kit.group(g, -k * 0.49, k * 0.16, 0); kit.rod(f, '#8a6a4c', [0, 0, 0], [-k * 0.07, k * 0.17, 0], k * 0.007); kit.box(f, '#1267a8', k * 0.14, k * 0.09, 0.008, -k * 0.13, k * 0.075, 0); kit.box(f, '#fbcb16', k * 0.14, k * 0.02, 0.012, -k * 0.13, k * 0.11, 0); kit.box(f, '#fbcb16', k * 0.022, k * 0.09, 0.012, -k * 0.1, k * 0.075, 0)
  return { g, sails }
}
/** Navy boats of today, all corners, so that a radar has nothing to look at. They are built in Karlskrona. */
export function corvette(kit: Kit, p: P, len = 0.8) { const b = kit.live(p), k = len; hull(kit, b, NAVY, k, k * 0.17, k * 0.09, -0.02, 0.2); kit.cut(b, '#8f9aa2', [[-0.2 * k, 0], [0.16 * k, 0], [0.07 * k, 0.09 * k], [-0.14 * k, 0.09 * k]], k * 0.12, 0, k * 0.07, 0); kit.cut(b, '#7d8890', [[-0.06 * k, 0], [0.03 * k, 0], [0.005 * k, 0.12 * k], [-0.035 * k, 0.12 * k]], k * 0.05, 0, k * 0.155, 0); kit.box(b, '#37424c', k * 0.02, k * 0.02, k * 0.1, 0.095 * k, k * 0.13, 0); kit.cone(b, '#8f9aa2', k * 0.04, k * 0.035, k * 0.27, k * 0.07, 0, 6); return b }
export function yacht(kit: Kit, p: P, len = 0.3, sail = '#ffffff') { const b = kit.boat(p, 0, 0, { len, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [len * 0.08, 0, 0], [len * 0.08, len * 1.45, 0], len * 0.022); kit.cut(b, sail, [[len * 0.04, len * 0.2], [-len * 0.44, len * 0.2], [len * 0.04, len * 1.38]], 0.008); kit.cut(b, '#ffffff', [[len * 0.12, len * 0.2], [len * 0.46, len * 0.16], [len * 0.12, len * 1.15]], 0.008); return b }
/** The white boat to the islands, and the big one to Poland. */
export function ferry(kit: Kit, p: P, len = 0.55) { const b = kit.live(p); hull(kit, b, '#f8f7f2', len, len * 0.3, len * 0.13); hull(kit, b, '#2f6f9a', len * 1.005, len * 0.305, len * 0.03, len * 0.03); kit.box(b, WHITE, len * 0.55, len * 0.12, len * 0.23, -len * 0.08, len * 0.08, 0); kit.box(b, kit.window, len * 0.56, len * 0.05, len * 0.235, -len * 0.08, len * 0.12, 0); kit.box(b, WHITE, len * 0.18, len * 0.09, len * 0.18, len * 0.06, len * 0.2, 0); kit.box(b, kit.window, len * 0.185, len * 0.04, len * 0.185, len * 0.06, len * 0.23, 0); return b }
export const liner = (kit: Kit, p: P, len = 1.7) => ships.liner(kit, kit.live(p), 'stena', len)
/** A Whiskey class submarine: 76 metres of black steel. */
export function submarine(kit: Kit, p: P, len = 1.5) {
  const g = kit.live(p), c = '#3a424b', d = '#2b3138', k = len; kit.ball(g, c, k * 0.5, 0, 0, 0, k * 0.055, k * 0.052); kit.box(g, d, k * 0.8, k * 0.018, k * 0.046, 0.02 * k, k * 0.045, 0); kit.box(g, '#5a636c', k * 0.76, 0.004, k * 0.034, 0.02 * k, k * 0.063, 0)
  kit.box(g, c, k * 0.13, k * 0.095, k * 0.042, k * 0.03, k * 0.055, 0); kit.disk(g, c, k * 0.021, k * 0.095, k * 0.095, k * 0.055, 0, k * 0.021, 12); kit.disk(g, c, k * 0.021, k * 0.095, -k * 0.035, k * 0.055, 0, k * 0.021, 12); kit.box(g, d, k * 0.09, k * 0.012, k * 0.048, k * 0.05, k * 0.145, 0)
  kit.rod(g, d, [-k * 0.01, k * 0.14, 0], [-k * 0.01, k * 0.24, 0], k * 0.006); kit.rod(g, d, [k * 0.01, k * 0.14, 0], [k * 0.01, k * 0.21, 0], k * 0.005); for (let i = 0; i < 9; i++) kit.box(g, d, k * 0.014, k * 0.006, k * 0.104, k * (-0.28 + i * 0.07), k * 0.012, 0)
  kit.box(g, d, k * 0.07, k * 0.07, k * 0.01, -k * 0.46, -k * 0.02, 0)
  return g
}

// ---------- and the rest ----------
/** The house over the spring at Ronneby, from 1846: eight sides, white columns, and a roof like a hat. */
export function springhouse(kit: Kit, p: P, s = 1) {
  const g = kit.group(p); g.scale.setScalar(s); kit.disk(g, '#d9d2c2', 0.37, 0.025, 0, 0, 0, 0.37, 8); kit.disk(g, '#b7b49f', 0.2, 0.3, 0, 0.02, 0, 0.2, 8)
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, o = kit.group(g); o.rotation.y = a; kit.disk(o, '#f7f3e6', 0.026, 0.27, 0, 0.025, 0.33, 0.021, 9); kit.box(o, '#f7f3e6', 0.065, 0.015, 0.065, 0, 0.29, 0.33); const q = kit.group(g); q.rotation.y = a + TAU / 16; kit.box(q, WHITE, 0.1, 0.19, 0.01, 0, 0.05, 0.186); kit.box(q, '#a5433c', 0.078, 0.17, 0.014, 0, 0.055, 0.186); kit.box(q, kit.window, 0.058, 0.15, 0.018, 0, 0.063, 0.186) }
  kit.disk(g, '#a9b9a6', 0.375, 0.05, 0, 0.3, 0, 0.385, 8); kit.disk(g, '#f7f3e6', 0.4, 0.014, 0, 0.35, 0, 0.4, 8); kit.cone(g, '#8f9290', 0.42, 0.17, 0, 0.362, 0, 8); kit.ball(g, '#e2b04a', 0.02, 0, 0.54, 0)
  return g
}
/** A wooden villa for guests with money: verandas on two floors, painted lace under the roof. The front is +z. */
export function villa(kit: Kit, p: P, x: number, z: number, c: string, turn = 0, w = 0.5) {
  const g = kit.group(p, x, 0, z), d = w * 0.6, h = w * 0.62; g.rotation.y = turn; kit.box(g, '#b9b3a8', w + 0.02, 0.03, d + 0.02); kit.box(g, c, w, h, d, 0, 0.02, 0); const r = kit.cut(g, '#6d6a6c', [[-d * 0.62, 0], [d * 0.62, 0], [0, d * 0.46]], w + 0.07, 0, h + 0.02, 0); r.rotation.y = Math.PI / 2; kit.cut(g, c, [[-w * 0.2, 0], [w * 0.2, 0], [w * 0.2, h], [0, h + w * 0.2], [-w * 0.2, h]], d * 0.3, 0, 0.02, d * 0.42)
  for (const s of [-1, 1]) { const o = kit.box(g, WHITE, w * 0.29, 0.014, d * 0.38, s * w * 0.1, h + w * 0.115, d * 0.44); o.rotation.z = -s * 0.79 }
  for (const y of [0.1, 0.55]) { for (const q of [-0.36, 0, 0.36]) { const z0 = q ? d / 2 : d * 0.57; kit.box(g, WHITE, w * 0.13, h * 0.32, 0.01, q * w, h * y + 0.03, z0); kit.box(g, kit.window, w * 0.09, h * 0.26, 0.014, q * w, h * (y + 0.03) + 0.03, z0) } for (const s of [-1, 1]) for (const q of [-0.2, 0.2]) kit.box(g, kit.window, 0.014, h * 0.26, w * 0.09, (s * w) / 2, h * (y + 0.03) + 0.03, q * d) }
  for (const s of [-1, 1]) { kit.box(g, WHITE, w * 0.26, 0.012, d * 0.24, s * w * 0.36, h * 0.52, d * 0.6); for (const q of [0.25, 0.48]) kit.rod(g, WHITE, [s * w * q, 0, d * 0.7], [s * w * q, h * 0.52, d * 0.7], 0.007) }
  return g
}
/** A light at sea, `h` high. Returns nothing: it only stands there. */
export function lighthouse(kit: Kit, p: P, h: number, c = '#fbf8f0', band = '#c23b32') { const r = h * 0.12; kit.disk(p, c, r, h * 0.72, 0, 0, 0, r * 0.72, 14); kit.disk(p, band, r * 0.92, h * 0.16, 0, h * 0.3, 0, r * 0.82, 14); kit.disk(p, '#4a4a50', r * 0.95, h * 0.025, 0, h * 0.72, 0, r * 0.95, 14); kit.disk(p, kit.glow('#ffe39a', '#cfe4ea'), r * 0.5, h * 0.12, 0, h * 0.74, 0, r * 0.5, 10); kit.halo(p, '#ffe39a', h * 1.4, 0, h * 0.8, 0, { strength: 0.7 }); kit.cone(p, band, r * 0.7, h * 0.12, 0, h * 0.86, 0, 12) }
/** A white village church with its tower in the west. */
export function church(kit: Kit, p: P, x: number, z: number, y: number, i: number) { const g = kit.group(p, x, y, z), c = '#f8f4e8'; const n = home(kit, g, 'town', 0.12, 0, { w: 0.2, d: 0.32, h: 0.19, wall: c, i: 1 }); n.rotation.y = Math.PI / 2; kit.box(g, c, 0.16, 0.36, 0.16, -0.14); kit.cone(g, i % 2 ? '#7fb3a0' : '#4c4a50', 0.13, 0.3, -0.14, 0.36, 0, 4).rotation.y = TAU / 8; for (const s of [-1, 1]) kit.box(g, '#4c4a50', 0.04, 0.06, 0.01, -0.14, 0.27, s * 0.081); return g }
export const pennant = (kit: Kit, p: P, x: number, y: number, z: number, h = 0.6) => { const f = flag(kit, p, x, y, z, 1); f.scale.setScalar(h); return f }

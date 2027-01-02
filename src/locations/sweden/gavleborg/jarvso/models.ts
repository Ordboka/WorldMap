// The things of Järvsö: the great white church, Stenegård in red, yellow and mint green, farmhouses with too many windows, a flax mill, bicycles and a wolverine.
// Church, Stenegård, lift and trail are drawn after photographs from the parish, naturkartan.se and the bicycle park.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3, Paint } from '@/engine/kit'
import { FALU, WHITE, doll } from '../../shared'

export const TILE = '#b8573a', LIME = '#f7f5ee', MINT = '#9fd0b4', CREAM = '#f6ecc0', COATS = ['#d8573c', '#3f78b5', '#e3a93a', '#4f8f6a', '#8a5a9c', '#e08a9c', '#f0ead8', '#39506e', '#c9553a', '#5fa0a8']
/** A roof with its ridge along x. */
export function gable(kit: Kit, p: T.Object3D, wall: Paint, roof: string, w: number, d: number, h: number, up: number, eave = 0.05) {
  const m = kit.cut(p, wall, [[-d / 2, 0], [d / 2, 0], [0, up]], w, 0, h, 0); m.rotation.y = Math.PI / 2
  const len = Math.hypot(up, d / 2) + eave, a = Math.atan2(up, d / 2)
  for (const s of [-1, 1]) { const r = kit.box(p, roof, w + eave * 2, 0.035, len, 0, h + up / 2 - (eave / 2) * Math.sin(a) + 0.005, s * (d / 4 + (eave / 2) * Math.cos(a))); r.rotation.x = s * a }
}
/** Rows of windows along the front (+z) and the back. */
export function panes(kit: Kit, p: T.Object3D, w: number, d: number, ys: number[], n: number, { trim = WHITE, s = 0.07, h = 0.1, skip = (_: number): boolean => false, back = true } = {}) {
  for (const y of ys) for (let i = 0; i < n; i++) { if (y === ys[0] && skip(i)) continue; const x = -w / 2 + ((i + 0.5) * w) / n; for (const f of back ? [-1, 1] : [1]) { kit.box(p, trim, s + 0.03, h + 0.03, 0.02, x, y - 0.015, (f * d) / 2); kit.box(p, dice(i * 3 + y * 40, f + w * 9) > 0.35 ? kit.window : kit.windowOff, s, h, 0.03, x, y, (f * d) / 2); kit.box(p, trim, 0.01, h, 0.036, x, y, (f * d) / 2) } }
}

/** Järvsö church, 1838. The nave runs along z, with the tower over the choir at the far end (-z) and the door at +z.
 *  `lid` is the roof and `side` the wall towards +x: both can go, to show what is inside. */
export const NAVE = { l: 1.5, w: 0.76, h: 0.5 }
export function church(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), { l, w, h } = NAVE, slate = '#4a4844', lid = kit.live(g, 0, h, 0), side = kit.live(g, w / 2, 0, 0), dark = kit.windowOff
  kit.box(g, '#b9b4a8', w + 0.05, 0.03, l + 0.05, 0, -0.02, 0); kit.box(g, '#d9c8a0', w - 0.06, 0.012, l - 0.06, 0, 0.008, 0); kit.box(g, '#a8493c', 0.09, 0.005, l - 0.1, 0, 0.02, 0)
  const windows = (q: T.Object3D, x: number) => { for (let i = 0; i < 5; i++) { const z = -l / 2 + 0.17 + i * 0.29; kit.box(q, dark, 0.012, 0.2, 0.09, x, 0.16, z); const a = kit.disk(q, dark, 0.045, 0.012, x, 0.36, z, 0.045, 14); a.rotation.z = Math.PI / 2; a.position.x = x + 0.006 } }
  kit.box(g, LIME, 0.04, h, l, -w / 2 + 0.02, 0, 0); windows(g, -w / 2 + 0.041); windows(g, -w / 2 - 0.003)
  kit.box(side, LIME, 0.04, h, l, -0.02, 0, 0); windows(side, 0.002); kit.box(side, '#e2ddce', 0.05, 0.03, l + 0.03, -0.015, h - 0.03, 0)
  kit.box(g, LIME, w, h, 0.04, 0, 0, -l / 2 + 0.02); for (const s of [-1, 1]) kit.box(g, LIME, w / 2 - 0.09, h, 0.04, s * (w / 4 + 0.045), 0, l / 2 - 0.02); kit.box(g, LIME, 0.18, h - 0.24, 0.04, 0, 0.24, l / 2 - 0.02)
  // The front with its gable, and the altar in its niche.
  kit.cut(g, LIME, [[-w / 2, 0], [w / 2, 0], [0, 0.17]], 0.04, 0, h, l / 2 - 0.02); kit.cut(g, LIME, [[-w / 2, 0], [w / 2, 0], [0, 0.17]], 0.04, 0, h, -l / 2 + 0.02)
  kit.disk(g, '#e8dcc0', 0.13, 0.36, 0, 0.02, -l / 2 + 0.03, 0.13, 20); kit.box(g, '#f2ead6', 0.2, 0.08, 0.09, 0, 0.02, -l / 2 + 0.2); kit.box(g, '#d8b45a', 0.012, 0.09, 0.012, 0, 0.1, -l / 2 + 0.2); kit.box(g, '#d8b45a', 0.05, 0.012, 0.012, 0, 0.15, -l / 2 + 0.2)
  for (const s of [-1, 1]) { const len = Math.hypot(0.17, w / 2) + 0.05, r = kit.box(lid, slate, len, 0.03, l + 0.06, s * (w / 4 + 0.015), 0.077, 0); r.rotation.z = -s * Math.atan2(0.17, w / 2) } kit.box(lid, '#3c3b39', 0.04, 0.02, l + 0.06, 0, 0.175, 0)
  // The tower: white, with a round black cap, a lantern and a cross.
  const t = kit.group(g, 0, 0, -l / 2 - 0.14), a = 0.3, H = 0.98
  kit.box(t, LIME, a, H, a); kit.box(t, '#e6e1d3', a + 0.02, 0.02, a + 0.02, 0, 0.62, 0); kit.box(t, slate, a + 0.07, 0.035, a + 0.07, 0, H, 0)
  for (let q = 0; q < 4; q++) { const f = kit.group(t); f.rotation.y = (q * Math.PI) / 2; kit.box(f, '#2b2a2e', 0.07, 0.15, 0.01, 0, 0.7, a / 2); kit.disk(f, '#2b2a2e', 0.035, 0.01, 0, 0.85, a / 2 - 0.005, 0.035, 14).rotation.x = Math.PI / 2; const c = kit.disk(f, '#f4efe0', 0.045, 0.012, 0, H + 0.1, a / 2 + 0.005, 0.045, 18); c.rotation.x = Math.PI / 2 }
  const cap = kit.lathe(t, slate, [[0.235, 0], [0.235, 0.07], [0.2, 0.15], [0.12, 0.19], [0, 0.2]], 0, H + 0.035, 0, 4); cap.rotation.y = Math.PI / 4
  kit.box(t, '#39332c', 0.14, 0.2, 0.14, 0, H + 0.21, 0); const hat = kit.lathe(t, '#55705f', [[0.13, 0], [0.12, 0.04], [0.05, 0.1], [0, 0.11]], 0, H + 0.41, 0, 4); hat.rotation.y = Math.PI / 4
  kit.ball(t, '#d8b45a', 0.02, 0, H + 0.53, 0); kit.box(t, '#d8b45a', 0.014, 0.11, 0.014, 0, H + 0.54, 0); kit.box(t, '#d8b45a', 0.06, 0.014, 0.014, 0, H + 0.6, 0)
  kit.halo(t, '#ffd9a0', 1.2, 0, 0.7, 0.3, { strength: 0.35 })
  return Object.assign(g, { lid, side })
}

/** The gatehouse of Stenegård: a tower with an arch in the middle, a lower wing on each side. The front looks along +z. */
export function gatehouse(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), red = '#93362a'
  for (const s of [-1, 1]) { const w = kit.group(g, s * 0.62, 0, 0); kit.box(w, '#a9a49a', 0.72, 0.03, 0.36); kit.box(w, red, 0.7, 0.26, 0.34); gable(kit, w, red, TILE, 0.7, 0.34, 0.26, 0.13); panes(kit, w, 0.7, 0.34, [0.09], 4); for (const e of [-1, 1]) for (const f of [-1, 1]) kit.box(w, WHITE, 0.025, 0.26, 0.025, e * 0.35, 0, f * 0.17); kit.box(w, TILE, 0.06, 0.12, 0.06, 0.1, 0.34, 0) }
  const m = kit.group(g); for (const s of [-1, 1]) { kit.box(m, red, 0.18, 0.24, 0.4, s * 0.19, 0, 0); for (const f of [-1, 1]) { kit.box(m, WHITE, 0.025, 0.5, 0.025, s * 0.28, 0, f * 0.2); kit.box(m, WHITE, 0.022, 0.22, 0.02, s * 0.1, 0, f * 0.2) } }
  kit.box(m, red, 0.56, 0.26, 0.4, 0, 0.24, 0); for (const f of [-1, 1]) kit.box(m, WHITE, 0.24, 0.025, 0.02, 0, 0.215, f * 0.2); panes(kit, m, 0.56, 0.4, [0.33], 3)
  const top = kit.group(m); top.rotation.y = Math.PI / 2; gable(kit, top, red, TILE, 0.4, 0.56, 0.5, 0.16); kit.box(g, '#8a8378', 0.2, 0.012, 0.5, 0, 0, 0)
  return g
}
/** The yellow house with mint green corners and a pink front door, once the pharmacy. The front looks along +z. */
export function pharmacy(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), W = 1.1, D = 0.46
  kit.box(g, '#a9a49a', W + 0.03, 0.05, D + 0.03); kit.box(g, CREAM, W, 0.54, D); for (const y of [0.05, 0.3, 0.5]) kit.box(g, MINT, W + 0.012, 0.022, D + 0.012, 0, y, 0); for (const e of [-1, 1]) for (const f of [-1, 1]) kit.box(g, MINT, 0.035, 0.54, 0.035, (e * W) / 2, 0, (f * D) / 2)
  panes(kit, g, W, D, [0.12, 0.36], 7, { trim: MINT, h: 0.12, skip: (i) => i === 3 }); gable(kit, g, CREAM, TILE, W, D, 0.54, 0.17); for (const x of [-0.3, 0.3]) kit.box(g, '#a8553c', 0.07, 0.14, 0.07, x, 0.62, 0)
  kit.box(g, MINT, 0.24, 0.24, 0.12, 0, 0.04, D / 2 + 0.05); kit.box(g, '#d98f7f', 0.1, 0.18, 0.02, 0, 0.05, D / 2 + 0.105); kit.box(g, '#e8a898', 0.008, 0.18, 0.026, 0, 0.05, D / 2 + 0.105); for (const s of [-1, 1]) kit.box(g, kit.window, 0.04, 0.12, 0.02, s * 0.085, 0.09, D / 2 + 0.105)
  kit.box(g, TILE, 0.29, 0.02, 0.17, 0, 0.28, D / 2 + 0.06); for (let i = 0; i < 2; i++) kit.box(g, '#b9b4a8', 0.2, 0.024 * (2 - i), 0.06, 0, 0, D / 2 + 0.14 + i * 0.05)
  return g
}
/** The big cowshed that is a theatre now. */
export function barn(kit: Kit, p: T.Object3D, W = 1.5, D = 0.5, H = 0.36, doors = true) {
  const g = kit.group(p), red = '#8a3327'; kit.box(g, '#a9a49a', W + 0.02, 0.05, D + 0.02); kit.box(g, red, W, H, D); gable(kit, g, red, TILE, W, D, H, 0.24)
  for (let i = 1; i < W / 0.08; i++) for (const f of [-1, 1]) kit.box(g, '#7a2b21', 0.006, H - 0.05, 0.012, -W / 2 + i * 0.08, 0.05, (f * D) / 2)
  panes(kit, g, W, D, [0.17], Math.round(W / 0.25), { s: 0.06, h: 0.07, skip: (i) => doors && i === Math.floor(W / 0.5) }); for (const e of [-1, 1]) for (const f of [-1, 1]) kit.box(g, WHITE, 0.03, H, 0.03, (e * W) / 2, 0, (f * D) / 2)
  if (doors) { kit.box(g, '#e0b45a', 0.2, 0.24, 0.02, -W / 2 + ((Math.floor(W / 0.5) + 0.5) * W) / Math.round(W / 0.25), 0.03, D / 2 + 0.005) }
  for (const s of [-1, 1]) { const o = kit.disk(g, WHITE, 0.055, 0.02, (s * W) / 2, H + 0.07, 0, 0.055, 14); o.rotation.z = Math.PI / 2; o.position.x += 0.01; const q = kit.disk(g, kit.window, 0.042, 0.03, (s * W) / 2, H + 0.07, 0, 0.042, 14); q.rotation.z = Math.PI / 2; q.position.x += 0.015 }
  return g
}
/** The pavilion in the garden, on its rock. */
export function pavilion(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), green = '#8fc79a'; kit.ball(g, '#a7a39b', 0.36, 0, -0.02, 0, 0.1, 0.32); kit.disk(g, '#77807c', 0.25, 0.04, 0, 0.07, 0, 0.25, 8)
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, b = ((i + 1.5) / 8) * TAU, x = Math.cos(a) * 0.22, z = Math.sin(a) * 0.22, u = Math.cos(b) * 0.22, v = Math.sin(b) * 0.22; kit.rod(g, green, [x, 0.1, z], [x, 0.4, z], 0.012); kit.rod(g, green, [x, 0.38, z], [u, 0.38, v], 0.018); if (i !== 1) { kit.rod(g, CREAM, [x, 0.15, z], [u, 0.15, v], 0.022); kit.rod(g, green, [x, 0.2, z], [u, 0.2, v], 0.01) } }
  kit.lathe(g, '#4a4f58', [[0.3, 0], [0.2, 0.09], [0.08, 0.14], [0, 0.15]], 0, 0.4, 0, 8); kit.rod(g, '#4a4f58', [0, 0.54, 0], [0, 0.72, 0], 0.008); return g
}
/** A farmhouse as they are built here: two floors, long, red, with one porch that says it all. The front looks along +z. */
export function farm(kit: Kit, p: T.Object3D, i = 0) {
  const g = kit.group(p), W = 0.84 + 0.12 * (i % 2), D = 0.34, H = 0.4, red = ['#93362a', '#8a3a2c', '#9b4030'][i % 3], c = ['#4f8f83', '#d9a441', '#3f6f9a'][i % 3]
  kit.box(g, '#a9a49a', W + 0.02, 0.04, D + 0.02); kit.box(g, red, W, H, D); kit.box(g, WHITE, W + 0.01, 0.015, D + 0.01, 0, 0.215, 0); for (const e of [-1, 1]) for (const f of [-1, 1]) kit.box(g, WHITE, 0.03, H, 0.03, (e * W) / 2, 0, (f * D) / 2)
  const n = i % 2 ? 7 : 5; panes(kit, g, W, D, [0.08, 0.26], n, { s: 0.06, h: 0.09, skip: (k) => k === (n - 1) / 2 }); gable(kit, g, red, TILE, W, D, H, 0.14); for (const x of [-0.2, 0.2]) kit.box(g, '#a8553c', 0.06, 0.12, 0.06, x, 0.47, 0)
  kit.box(g, c, 0.08, 0.16, 0.02, 0, 0.03, D / 2 + 0.005); kit.box(g, '#b9b4a8', 0.24, 0.025, 0.14, 0, 0, D / 2 + 0.07); for (const s of [-1, 1]) { kit.rod(g, WHITE, [s * 0.095, 0.02, D / 2 + 0.12], [s * 0.095, 0.21, D / 2 + 0.12], 0.012); kit.ball(g, c, 0.017, s * 0.095, 0.12, D / 2 + 0.12) }
  kit.cut(g, WHITE, [[-0.14, 0], [0.14, 0], [0, 0.09]], 0.14, 0, 0.2, D / 2 + 0.07); kit.cut(g, c, [[-0.05, 0], [0.05, 0], [0.036, 0.034], [0, 0.048], [-0.036, 0.034]], 0.15, 0, 0.212, D / 2 + 0.07); for (const s of [-1, 1]) { const r = kit.box(g, TILE, 0.18, 0.02, 0.17, s * 0.07, 0.24, D / 2 + 0.07); r.rotation.z = -s * 0.57 }
  return g
}
/** Hay hung up to dry on poles. It looks like a row of green sheep. */
export function hayrack(kit: Kit, p: T.Object3D, x: number, y: number, z: number, turn: number, len = 0.8) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; for (const s of [-1, 0, 1]) kit.rod(g, '#a98a62', [s * len * 0.46, -0.03, 0], [s * len * 0.46, 0.25, 0], 0.009)
  for (let k = 0; k < 3; k++) { const m = kit.box(g, ['#b9bd6a', '#c6c878', '#adb35f'][k], len, 0.075, 0.1 - k * 0.018, 0, 0.03 + k * 0.066, 0); m.rotation.x = 0 } kit.box(g, '#cdd082', len * 0.98, 0.02, 0.04, 0, 0.225, 0); return g
}

/** A mountain bike with somebody on it, along +x, .3 long. The rider can be taken off. */
export function biker(kit: Kit, p: T.Object3D, i: number, helmet = COATS[(i * 3 + 1) % 10]) {
  const g = kit.live(p), c = COATS[(i * 3) % 10], bike = kit.group(g), at = [-0.095, 0.1]
  for (const x of at) { kit.ring(bike, '#25232b', 0.052, 0.013, x, 0.065, 0); for (let k = 0; k < 3; k++) { const s = kit.box(bike, '#9aa3ad', 0.1, 0.004, 0.004, x, 0.063, 0); s.rotation.z = k * 1.05 } }
  const f = (a: P3, b: P3, r = 0.009, q: Paint = c) => kit.rod(bike, q, a, b, r)
  f([-0.095, 0.065, 0], [0, 0.06, 0]); f([-0.095, 0.065, 0], [-0.035, 0.125, 0]); f([0, 0.06, 0], [-0.045, 0.15, 0]); f([0, 0.06, 0], [0.065, 0.14, 0]); f([-0.035, 0.125, 0], [0.065, 0.14, 0]); f([0.06, 0.165, 0], [0.1, 0.065, 0], 0.01, '#2b2b33'); f([0.055, 0.17, -0.05], [0.055, 0.17, 0.05], 0.007, '#2b2b33'); kit.box(bike, '#2b2b33', 0.05, 0.012, 0.022, -0.05, 0.15, 0)
  // Standing on the pedals, knees and elbows out.
  const rider = kit.live(g), skin = '#f0c09a'
  for (const s of [-1, 1]) { const q = s * 0.026; kit.tube(rider, '#2f3440', [[0.0 + s * 0.02, 0.055 + s * 0.006, q], [0.02, 0.115, s * 0.04], [-0.05, 0.17, s * 0.022]], 0.014); kit.tube(rider, c, [[0.0, 0.235, s * 0.03], [0.03, 0.2, s * 0.058], [0.057, 0.176, s * 0.045]], 0.012); kit.ball(rider, '#25232b', 0.013, 0.057, 0.176, s * 0.045) }
  const b = kit.ball(rider, c, 0.062, -0.022, 0.205, 0, 0.036, 0.036); b.rotation.z = 0.55; kit.ball(rider, skin, 0.03, 0.04, 0.268, 0); kit.ball(rider, helmet, 0.036, 0.036, 0.278, 0, 0.031, 0.034); kit.box(rider, helmet, 0.036, 0.008, 0.04, 0.074, 0.282, 0).rotation.z = 0.2
  return Object.assign(g, { rider, bike })
}
/** Gulo gulo, .34 long, along +x: a small bear with a scarf of pale fur and a tail like a brush. */
export function wolverine(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), coat = '#4a3226', pale = '#b98f5e', dark = '#2e2120', body = kit.live(g)
  kit.ball(body, coat, 0.115, -0.02, 0.105, 0, 0.066, 0.062); kit.ball(body, coat, 0.07, -0.08, 0.112, 0, 0.066, 0.062); for (const s of [-1, 1]) { const m = kit.ball(body, pale, 0.105, -0.035, 0.108, s * 0.036, 0.022, 0.032); m.rotation.y = s * 0.12 }
  const tail = kit.live(body, -0.13, 0.12, 0); kit.ball(tail, dark, 0.06, -0.04, 0, 0, 0.028, 0.028).rotation.z = -0.3
  const head = kit.live(body, 0.09, 0.125, 0); kit.ball(head, coat, 0.047, 0.02, 0.012, 0, 0.042, 0.044); kit.ball(head, pale, 0.03, 0.028, 0.036, 0, 0.016, 0.036); kit.ball(head, dark, 0.03, 0.055, -0.002, 0, 0.022, 0.024); kit.ball(head, '#151215', 0.009, 0.084, 0.002, 0); for (const s of [-1, 1]) { kit.ball(head, dark, 0.014, 0.0, 0.05, s * 0.032); kit.ball(head, '#151215', 0.006, 0.058, 0.018, s * 0.02) }
  const legs = [[0.055, -1], [0.055, 1], [-0.09, -1], [-0.09, 1]].map(([x, s]) => { const l = kit.live(g, x, 0.075, s * 0.04); kit.rod(l, dark, [0, 0, 0], [0.005, -0.06, 0], 0.02); kit.ball(l, dark, 0.024, 0.012, -0.063, 0, 0.012, 0.02); return l })
  return Object.assign(g, { body, head, tail, trot: (k: number, a = 0.6) => { legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i % 3 ? Math.PI : 0)) * a)); body.rotation.z = 0.06 * Math.sin(k * 2) * a } })
}
/** An elk, .62 tall, along +x. */
export function elk(kit: Kit, p: T.Object3D, horns = true) {
  const g = kit.group(p), c = '#5a4234', l = '#b3a596'; kit.ball(g, c, 0.2, 0, 0.4, 0, 0.11, 0.09); kit.ball(g, c, 0.12, 0.11, 0.45, 0, 0.12, 0.08); for (const x of [-0.13, 0.12]) for (const s of [-1, 1]) kit.rod(g, l, [x, 0, s * 0.045], [x, 0.34, s * 0.05], 0.017)
  kit.rod(g, c, [0.17, 0.48, 0], [0.27, 0.55, 0], 0.05); kit.ball(g, c, 0.1, 0.34, 0.54, 0, 0.042, 0.042).rotation.z = -0.45; kit.ball(g, '#8a7565', 0.035, 0.41, 0.5, 0, 0.035, 0.036); for (const s of [-1, 1]) { kit.ball(g, c, 0.03, 0.26, 0.6, s * 0.06, 0.014, 0.02); if (horns) { const h = kit.ball(g, '#c9b48e', 0.09, 0.24, 0.66, s * 0.14, 0.016, 0.075); h.rotation.x = -s * 0.5; for (let i = 0; i < 3; i++) kit.cone(g, '#c9b48e', 0.012, 0.06, 0.17 + i * 0.07, 0.68, s * (0.19 + 0.01 * i), 5) } } return g
}
/** A chair for four, hanging from the origin, facing +z, with bicycles at the back in summer. */
export function chair(kit: Kit, p: T.Object3D, i: number, full: boolean) {
  const g = kit.live(p), steel = '#59606b'; kit.rod(g, steel, [0, 0, 0], [0, -0.3, -0.02], 0.007); kit.box(g, steel, 0.34, 0.012, 0.08, 0, -0.33, 0); kit.box(g, '#2f3440', 0.34, 0.07, 0.012, 0, -0.32, -0.04)
  if (full) { const up = (g.userData.riders = kit.live(g)); for (const s of [-1, 1]) { const d = doll(kit, up, COATS[(i * 2 + (s > 0 ? 1 : 0)) % 10], { hair: COATS[(i + 3) % 10], trousers: '#3a4356' }); d.scale.setScalar(0.32); d.position.set(s * 0.08, -0.4, 0.01) } const b = biker(kit, up, i); b.rider.visible = false; b.rider.removeFromParent(); b.rotation.set(0, 0, 1.45); b.position.set(-0.04, -0.52, -0.1); b.scale.setScalar(0.9) } return g
}
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#f0ede4', 0.035, 0.6, 0, 0, 0, 0.022, 6); kit.box(g, '#3a3634', 0.062, 0.016, 0.05, 0, 0.2, 0); kit.box(g, '#3a3634', 0.054, 0.014, 0.045, 0, 0.34, 0)
  const c = ['#8cbb58', '#9ac765', '#7fae50'][Math.floor(dice(z, x) * 3)]; kit.ball(g, c, 0.2, 0, 0.68, 0, 0.3, 0.2); kit.ball(g, c, 0.14, 0.1, 0.5, 0.04, 0.17, 0.13); kit.ball(g, c, 0.13, -0.09, 0.55, -0.05, 0.17, 0.12); return g
}
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#7a5a48', 0.045, 0.42, 0, 0, 0, 0.035, 6); kit.disk(g, '#c27a4a', 0.035, 0.36, 0, 0.4, 0, 0.022, 6)
  for (const [u, v, w, r] of [[0, 0.88, 0, 0.17], [0.15, 0.74, 0.04, 0.13], [-0.13, 0.7, -0.06, 0.13], [0.02, 0.66, 0.14, 0.1]]) kit.ball(g, ['#3f7050', '#497a56', '#38664a'][Math.floor(dice(x + u, z) * 3)], r, u, v, w, r * 0.62, r); return g
}
export { FALU }

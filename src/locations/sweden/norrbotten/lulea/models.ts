// The big things of Luleå. Buildings lie along x and look towards +z, ships and trains point along +x.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'
import { WHITE } from '../../shared'

const BRICK = '#b5502f', STONE = '#e6ddcf', SLATE = '#40434a', BUFF = '#dcae5c', NAVY = '#1f2c49'
/** A window with a pointed arch, on a wall that looks along +z. */
const lancet = (kit: Kit, p: T.Object3D, w: number, h: number, x: number, y: number, z: number) => { kit.cut(p, STONE, [[-w * 0.72, -0.012], [w * 0.72, -0.012], [w * 0.72, h * 0.72], [0, h * 1.12], [-w * 0.72, h * 0.72]], 0.012, x, y, z); kit.cut(p, kit.window, [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.7], [0, h], [-w / 2, h * 0.7]], 0.02, x, y, z) }
/** Two slopes of a roof over something `w` wide that is `len` long, along z. */
const gable = (kit: Kit, p: T.Object3D, color: string, w: number, y: number, up: number, len: number, z = 0, over = 0.05) => { const a = Math.atan2(up, w / 2), l = Math.hypot(up, w / 2) + over; for (const s of [-1, 1]) { const r = kit.box(p, color, l, 0.03, len, 0, 0, z); r.position.set(s * (w / 4 + Math.cos(a) * over * 0.5), y + up / 2 - Math.sin(a) * over * 0.5, z); r.rotation.z = -s * a } }

/** Luleå domkyrka: red brick, with its tower and its door in the west (-x). 1.35 long, 1.95 high. */
export function cathedral(kit: Kit, p: T.Object3D) {
  const g = kit.group(p)
  kit.box(g, '#a9a294', 1.44, 0.03, 0.5, -0.02, -0.01, 0)
  const nave = kit.group(g, 0.06, 0, 0); nave.rotation.y = Math.PI / 2; kit.cut(nave, BRICK, [[-0.2, 0], [0.2, 0], [0.2, 0.34], [0, 0.62], [-0.2, 0.34]], 0.86); gable(kit, nave, SLATE, 0.4, 0.34, 0.28, 0.9)
  const cross = kit.group(g, 0.26, 0, 0); kit.cut(cross, BRICK, [[-0.16, 0], [0.16, 0], [0.16, 0.34], [0, 0.58], [-0.16, 0.34]], 0.78); gable(kit, cross, SLATE, 0.32, 0.34, 0.24, 0.8)
  for (const s of [-1, 1]) {
    const w = kit.group(g, 0.26, 0, s * 0.39); if (s < 0) w.rotation.y = Math.PI; lancet(kit, w, 0.1, 0.27, 0, 0.12, 0.006); kit.cut(w, STONE, [[-0.17, 0.33], [0, 0.6], [0.17, 0.33], [0.14, 0.33], [0, 0.555], [-0.14, 0.33]], 0.03); for (const x of [-0.16, 0.16]) { kit.box(w, BRICK, 0.05, 0.42, 0.05, x, 0, 0); kit.cone(w, STONE, 0.036, 0.1, x, 0.42, 0, 6) }
    const wall = kit.group(g, 0, 0, s * 0.2); if (s < 0) wall.rotation.y = Math.PI; for (let i = 0; i < 3; i++) { lancet(kit, wall, 0.055, 0.2, s * (-0.27 + i * 0.13), 0.09, 0.008); kit.box(wall, BRICK, 0.028, 0.3, 0.05, s * (-0.335 + i * 0.13), 0, 0.01); kit.box(wall, STONE, 0.034, 0.018, 0.056, s * (-0.335 + i * 0.13), 0.3, 0.01) } kit.box(wall, STONE, 0.5, 0.014, 0.02, s * -0.13, 0.335, 0.005)
  }
  kit.disk(g, BRICK, 0.19, 0.32, 0.54, 0, 0, 0.19, 8).rotation.y = Math.PI / 8; kit.cone(g, SLATE, 0.22, 0.2, 0.54, 0.32, 0, 8).rotation.y = Math.PI / 8; for (const a of [-0.8, 0, 0.8]) { const w = kit.group(g, 0.54, 0, 0); w.rotation.y = Math.PI / 2 + a; lancet(kit, w, 0.05, 0.18, 0, 0.09, 0.178) }
  // The tower, a storey at a time: door, small windows, the bells behind their shutters, the clock in the gable, and the spire.
  const t = kit.group(g, -0.5, 0, 0); kit.box(t, BRICK, 0.28, 1.0, 0.28); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { kit.box(t, BRICK, 0.065, 0.9, 0.065, a * 0.13, 0, b * 0.13); kit.box(t, STONE, 0.075, 0.016, 0.075, a * 0.13, 0.36, b * 0.13); kit.box(t, STONE, 0.075, 0.016, 0.075, a * 0.13, 0.66, b * 0.13); kit.disk(t, STONE, 0.026, 0.1, a * 0.135, 0.9, b * 0.135, 0.022, 6); kit.cone(t, STONE, 0.032, 0.11, a * 0.135, 1.0, b * 0.135, 6) }
  for (let i = 0; i < 4; i++) {
    const w = kit.group(t); w.rotation.y = (i * Math.PI) / 2; for (const x of [-0.05, 0.05]) { kit.cut(w, STONE, [[-0.038, 0], [0.038, 0], [0.038, 0.2], [0, 0.27], [-0.038, 0.2]], 0.012, x, 0.58, 0.142); kit.cut(w, '#33343c', [[-0.027, 0.01], [0.027, 0.01], [0.027, 0.2], [0, 0.25], [-0.027, 0.2]], 0.02, x, 0.58, 0.142); if (i !== 3) lancet(kit, w, 0.035, 0.09, x, 0.42, 0.142) }
    kit.cut(w, BRICK, [[-0.13, 0.98], [0.13, 0.98], [0, 1.24]], 0.05, 0, 0, 0.115); kit.cut(w, STONE, [[-0.14, 0.97], [0, 1.255], [0.14, 0.97], [0.115, 0.97], [0, 1.2], [-0.115, 0.97]], 0.03, 0, 0, 0.135); const f = kit.disk(w, kit.glow('#fff0c4', '#f6f1e2'), 0.045, 0.02, 0, 1.055, 0.133, 0.045, 18); f.rotation.x = Math.PI / 2; kit.box(w, '#2b2430', 0.007, 0.032, 0.008, 0, 1.053, 0.156); kit.box(w, '#2b2430', 0.022, 0.007, 0.008, 0.01, 1.052, 0.156)
  }
  kit.disk(t, SLATE, 0.155, 0.16, 0, 1.0, 0, 0.1, 8).rotation.y = Math.PI / 8; kit.cone(t, SLATE, 0.115, 0.76, 0, 1.12, 0, 8).rotation.y = Math.PI / 8; kit.rod(t, '#2b2430', [0, 1.86, 0], [0, 2.0, 0], 0.008); kit.box(t, '#2b2430', 0.06, 0.01, 0.01, 0, 1.94, 0)
  // Stair towers beside the door, and the door itself under a gable of its own.
  for (const s of [-1, 1]) { kit.disk(t, BRICK, 0.06, 0.4, 0.05, 0, s * 0.18, 0.06, 8); kit.cone(t, SLATE, 0.075, 0.12, 0.05, 0.4, s * 0.18, 8) }
  const porch = kit.group(t, -0.15, 0, 0); porch.rotation.y = -Math.PI / 2; kit.cut(porch, BRICK, [[-0.12, 0], [0.12, 0], [0.12, 0.23], [0, 0.42], [-0.12, 0.23]], 0.06, 0, 0, 0.01); kit.cut(porch, STONE, [[-0.135, 0.22], [0, 0.44], [0.135, 0.22], [0.105, 0.22], [0, 0.385], [-0.105, 0.22]], 0.05, 0, 0, 0.03); kit.cut(porch, kit.lit('#5a3524'), [[-0.075, 0], [0.075, 0], [0.075, 0.18], [0, 0.29], [-0.075, 0.18]], 0.012, 0, 0, 0.04)
  const doors = [-1, 1].map((s) => { const d = kit.live(porch, s * 0.075, 0, 0.05); kit.box(d, '#6b3b26', 0.074, 0.19, 0.014, -s * 0.037, 0, 0); kit.box(d, '#3a2a22', 0.06, 0.012, 0.018, -s * 0.037, 0.05, 0); kit.box(d, '#3a2a22', 0.06, 0.012, 0.018, -s * 0.037, 0.13, 0); return d })
  kit.box(g, '#b9b2a2', 0.14, 0.02, 0.3, -0.76, 0, 0)
  return { g, doors, /** The threshold, in the coordinates of the church. */ door: [-0.72, 0.02, 0] as P3 }
}

/** A hull from its ribs: [x, half the width of the deck, of the waterline, height of the deck]. */
function hull(kit: Kit, p: T.Object3D, color: string, ribs: [number, number, number, number][], deep = 0.12) {
  const pos: number[] = [], quad = (a: P3, b: P3, c: P3, d: P3) => pos.push(...a, ...b, ...c, ...b, ...d, ...c)
  ribs.forEach(([x, a, b, y], i) => { const q = ribs[i + 1]; if (!q) return; const [u, c, d, v] = q; for (const s of [-1, 1]) { const A: P3 = [x, y, s * a], B: P3 = [x, -deep, s * b], C: P3 = [u, v, s * c], D: P3 = [u, -deep, s * d]; if (s > 0) quad(A, B, C, D); else quad(B, A, D, C) } quad([x, y, -a], [x, y, a], [u, v, -c], [u, v, c]) })
  const [x, a, b, y] = ribs[0]; quad([x, y, -a], [x, -deep, -b], [x, y, a], [x, -deep, b])
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(p, g, color)
}
/** A big state icebreaker of the Atle class: dark blue hull, a block of flats in yellow, a red band around the bridge. 2.1 long. Drawn after the ship's data sheet from Sjöfartsverket. */
export function icebreaker(kit: Kit, p: T.Object3D, small = false) {
  const g = kit.live(p), b = kit.live(g), L = small ? 0.74 : 1; b.name = 'ship'
  hull(kit, b, NAVY, [[-1.02, 0.17, 0.1, 0.13], [-0.9, 0.235, 0.17, 0.13], [-0.5, 0.25, 0.22, 0.12], [0.2, 0.25, 0.225, 0.13], [0.55, 0.23, 0.19, 0.17], [0.82, 0.16, 0.09, 0.21], [0.98, 0.07, 0.015, 0.24], [1.06, 0.012, 0.0, 0.25]].map(([x, a, c, y]) => [x * L, a * L, c * L, y]))
  for (const s of [-1, 1]) { kit.tube(b, NAVY, [[0.5 * L, 0.18, s * 0.235 * L], [0.8 * L, 0.235, s * 0.165 * L], [1.04 * L, 0.275, s * 0.015]], 0.016); kit.box(b, '#e9e4d6', 0.26 * L, 0.03, 0.006, -0.42 * L, 0.06, s * 0.244 * L) }
  kit.box(b, '#8c5a45', 1.3 * L, 0.012, 0.412 * L, -0.32 * L, 0.128, 0)
  // The block of flats: all the cabins are above the deck, away from the noise of the ice.
  const F = kit.group(b, 0.2 * L, 0.13, 0); F.scale.setScalar(L); kit.box(F, BUFF, 0.62, 0.13, 0.4); kit.box(F, BUFF, 0.44, 0.2, 0.36, 0.03, 0.12, 0); kit.box(F, BUFF, 0.34, 0.1, 0.32, 0.04, 0.31, 0); kit.box(F, BUFF, 0.3, 0.13, 0.36, -0.42, 0, 0)
  for (const s of [-1, 1]) for (let f = 0; f < 4; f++) for (let i = 0; i < 6 - (f > 2 ? 2 : 0); i++) kit.box(F, kit.windowOff, 0.022, 0.026, 0.01, -0.13 + (f > 2 ? 0.05 : 0) + i * 0.062, 0.05 + f * 0.088, s * (f === 0 ? 0.2 : f > 2 ? 0.16 : 0.18)); for (let f = 1; f < 4; f++) for (let i = 0; i < 5; i++) kit.box(F, kit.windowOff, 0.01, 0.026, 0.024, f > 2 ? 0.21 : 0.25, 0.05 + f * 0.088, -0.12 + i * 0.06)
  kit.box(F, '#e8432e', 0.28, 0.022, 0.52, 0.08, 0.41, 0); kit.box(F, kit.window, 0.26, 0.05, 0.5, 0.08, 0.43, 0); kit.box(F, BUFF, 0.3, 0.02, 0.54, 0.08, 0.48, 0)
  kit.rod(F, '#4a4038', [0.02, 0.5, 0], [0.02, 0.84, 0], 0.016); for (const [y, w] of [[0.62, 0.17], [0.72, 0.12]]) { kit.box(F, '#4a4038', 0.03, 0.012, w, 0.02, y, 0); kit.box(F, '#f4efe3', 0.02, 0.014, w * 0.7, 0.05, y + 0.02, 0) } kit.ball(F, '#f4efe3', 0.035, 0.16, 0.53, 0.14); kit.ball(F, '#f4efe3', 0.028, 0.16, 0.525, -0.14)
  kit.box(F, '#f1ede2', 0.13, 0.42, 0.13, -0.33, 0.1, 0); kit.box(F, '#2a5ca8', 0.136, 0.13, 0.136, -0.33, 0.34, 0); kit.box(F, '#23262f', 0.12, 0.04, 0.12, -0.33, 0.5, 0)
  for (const s of [-1, 1]) { kit.box(F, '#e8762e', 0.17, 0.05, 0.055, -0.22, 0.17, s * 0.19); kit.rod(F, BUFF, [-0.12, 0.13, s * 0.19], [-0.12, 0.25, s * 0.19], 0.008) }
  kit.disk(b, '#4f6152', 0.17 * L, 0.02, -0.76 * L, 0.14, 0, 0.17 * L, 20); kit.ring(b, '#f4efe3', 0.115 * L, 0.006, -0.76 * L, 0.162, 0).rotation.x = Math.PI / 2; kit.rod(b, BUFF, [-0.5 * L, 0.13, 0.15 * L], [-0.5 * L, 0.32, 0.15 * L], 0.016); kit.rod(b, BUFF, [-0.5 * L, 0.31, 0.15 * L], [-0.78 * L, 0.38, 0.1 * L], 0.011)
  kit.rod(b, '#f1ede2', [-1.0 * L, 0.13, 0], [-1.05 * L, 0.27, 0], 0.006); kit.box(b, '#1267a8', 0.1, 0.06, 0.006, -1.1 * L, 0.21, 0); kit.box(b, '#fbcb16', 0.1, 0.014, 0.009, -1.1 * L, 0.233, 0); kit.box(b, '#fbcb16', 0.014, 0.06, 0.009, -1.085 * L, 0.21, 0)
  return Object.assign(g, { ship: b })
}

/** Shopping, as Ralph Erskine drew it: floors half a storey apart, joined by stairs and escalators, with a cave of a cinema at the bottom. The lid comes off. 1.4 by 1. */
export const HALL = { w: 1.4, d: 1, h: 0.62, floors: [[-0.36, 0.02, 0.6, 0.92], [0.3, 0.14, 0.7, 0.46], [-0.42, 0.28, 0.48, 0.42], [0.34, 0.4, 0.62, 0.34]] as const }
export function shopping(kit: Kit, p: T.Object3D) {
  const { w, d, h } = HALL, wall = '#efe6d2', g = kit.group(p)
  kit.box(g, '#c9bfae', w + 0.1, 0.03, d + 0.1, 0, -0.01, 0); kit.box(g, '#d8c7a6', w - 0.02, 0.012, d - 0.02, 0, 0.02, 0)
  for (const s of [-1, 1]) { kit.box(g, wall, 0.03, 0.12, d, s * (w / 2 - 0.015), 0.02, 0); kit.box(g, wall, s < 0 ? w : w * 0.36, 0.12, 0.03, s < 0 ? 0 : -w * 0.32, 0.02, s * (d / 2 - 0.015)) } kit.box(g, wall, w * 0.36, 0.12, 0.03, w * 0.32, 0.02, d / 2 - 0.015)
  // Half a storey at a time.
  kit.box(g, '#e8dcc4', 0.62, 0.14, 0.46, 0.36, 0.02, 0.12); kit.box(g, '#e8dcc4', 0.5, 0.03, 0.4, -0.42, 0.27, -0.27); kit.box(g, '#e8dcc4', 0.62, 0.03, 0.34, 0.36, 0.4, -0.3); kit.box(g, '#cfc2a8', 0.3, 0.26, 0.03, 0.36, 0.14, -0.47)
  for (const [x, z, y] of [[-0.62, -0.42, 0.27], [-0.22, -0.42, 0.27], [-0.62, -0.1, 0.27], [-0.22, -0.1, 0.27], [0.1, -0.44, 0.4], [0.62, -0.44, 0.4], [0.1, -0.16, 0.4], [0.62, -0.16, 0.4]]) kit.disk(g, '#b3aca0', 0.024, y, x, 0.02, z, 0.024, 10)
  const steps = (a: P3, b: P3, wide: number, color: string) => { const n = 7; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, s = kit.box(g, i % 2 ? color : '#8d8a86', Math.abs(b[0] - a[0]) / n + 0.012 + (a[0] === b[0] ? wide : 0), 0.02, Math.abs(b[2] - a[2]) / n + 0.012 + (a[2] === b[2] ? wide : 0), a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k); void s } }
  steps([-0.2, 0.03, 0.12], [0.05, 0.16, 0.12], 0.13, '#5f656e'); steps([0.05, 0.17, -0.02], [-0.17, 0.29, -0.2], 0.12, '#5f656e'); steps([-0.17, 0.3, -0.34], [0.05, 0.42, -0.34], 0.13, '#5f656e')
  for (const [a, b] of [[[-0.2, 0.1, 0.05], [0.05, 0.23, 0.05]], [[-0.17, 0.37, -0.27], [0.05, 0.49, -0.27]]] as [P3, P3][]) kit.rod(g, '#c8372d', a, b, 0.008)
  // Shops with their goods, a café, a palm, and the egg-shaped cinema.
  const goods = ['#d8402f', '#e9b23b', '#3f78b5', '#5b8a5a', '#8a4a7a', '#e58a4a']; for (let i = 0; i < 6; i++) { kit.box(g, goods[i], 0.07, 0.07, 0.03, 0.14 + i * 0.09, 0.43, -0.44); kit.box(g, goods[(i + 2) % 6], 0.06, 0.09, 0.03, -0.62 + i * 0.08, 0.3, -0.44) }
  for (const [x, z] of [[0.24, 0.22], [0.5, 0.2]]) { kit.disk(g, '#b98a55', 0.012, 0.055, x, 0.16, z, 0.012, 6); kit.disk(g, '#f7f3ea', 0.05, 0.01, x, 0.212, z, 0.05, 14) } kit.disk(g, '#b9673a', 0.035, 0.05, -0.05, 0.03, 0.34, 0.045, 10); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.tube(g, '#4f8f4a', [[-0.05, 0.08, 0.34], [-0.05 + Math.cos(a) * 0.05, 0.2, 0.34 + Math.sin(a) * 0.05], [-0.05 + Math.cos(a) * 0.12, 0.17, 0.34 + Math.sin(a) * 0.12]], 0.011) }
  const egg = kit.group(g, -0.46, 0.03, 0.2); kit.lathe(egg, '#a8a096', [[0.19, 0], [0.205, 0.06], [0.19, 0.11], [0.15, 0.13]], 0, 0, 0, 20).scale.z = 1.2; kit.disk(egg, '#5a2a30', 0.17, 0.012, 0, 0, 0, 0.17, 20).scale.z = 1.2; kit.box(egg, kit.lit('#fdf6df'), 0.17, 0.1, 0.012, 0, 0.03, -0.17); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) kit.box(egg, '#c23b3b', 0.03, 0.035, 0.022, -0.06 + i * 0.04, 0.01, -0.04 + r * 0.065)
  const lid = kit.live(g); lid.name = 'lid'
  for (const s of [-1, 1]) { kit.box(lid, wall, 0.03, h - 0.14, d, s * (w / 2 - 0.015), 0.14, 0); kit.box(lid, wall, w, h - 0.14, 0.03, 0, 0.14, s * (d / 2 - 0.015)); kit.box(lid, kit.window, w - 0.14, 0.1, 0.012, 0, 0.36, s * (d / 2 + 0.002)); for (let i = 0; i < 13; i++) kit.box(lid, wall, 0.016, 0.1, 0.014, -w / 2 + 0.1 + i * ((w - 0.2) / 12), 0.36, s * (d / 2 + 0.006)); kit.box(lid, kit.window, 0.012, 0.1, d - 0.14, s * (w / 2 + 0.002), 0.36, 0) }
  kit.box(lid, '#59606a', w + 0.02, 0.035, d + 0.02, 0, h, 0); kit.box(lid, '#c9cdd0', 0.34, 0.07, 0.3, 0.3, h + 0.03, -0.15); kit.box(lid, '#c9cdd0', 0.2, 0.05, 0.2, -0.36, h + 0.03, 0.1); kit.box(lid, '#4a4d55', w * 0.5, 0.025, 0.13, 0, 0.17, d / 2 + 0.05)
  kit.sign(lid, 'SHOPPING', 0.15, 0, 0.535, d / 2 + 0.012, { bg: '#c8372d', ink: '#fffaf0', font: '800 96px Barlow, Arial, sans-serif' })
  return { g, lid }
}

/** The tilting crane on Södra hamnplan. It has not lifted anything for a long time, and it is still the first thing people draw. */
export function crane(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), steel = '#2c3f5e'; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { kit.rod(g, steel, [x * 0.2, 0, z * 0.17], [x * 0.09, 0.36, z * 0.08], 0.016); kit.rod(g, steel, [x * 0.17, 0.1, z * 0.145], [-x * 0.12, 0.27, z * 0.105], 0.008) } kit.box(g, steel, 0.42, 0.025, 0.04, 0, 0, 0.17); kit.box(g, steel, 0.42, 0.025, 0.04, 0, 0, -0.17); kit.disk(g, steel, 0.12, 0.04, 0, 0.35, 0, 0.12, 14)
  const c = kit.group(g, 0, 0.39, 0); kit.box(c, '#263a5c', 0.34, 0.11, 0.17, 0.02, 0, 0); for (const x of [-0.05, 0.06]) for (const s of [-1, 1]) kit.box(c, '#e9b23b', 0.08, 0.06, 0.01, x, 0.025, s * 0.086); kit.box(c, kit.window, 0.05, 0.06, 0.12, -0.16, 0.03, 0); kit.box(c, '#263a5c', 0.12, 0.09, 0.13, 0.1, 0.1, 0)
  for (const s of [-1, 1]) { const z = s * 0.05; kit.rod(c, steel, [0.1, 0.18, z], [-0.02, 0.36, z], 0.01); kit.rod(c, steel, [-0.1, 0.11, z], [-0.34, 0.5, z * 0.6], 0.012); kit.rod(c, steel, [0.04, 0.19, z], [-0.02, 0.36, z], 0.01); kit.rod(c, steel, [-0.02, 0.36, z], [-0.34, 0.5, z * 0.6], 0.009); for (let i = 0; i < 4; i++) { const k = i / 4, x = -0.1 - 0.24 * k, y = 0.11 + 0.39 * k; kit.rod(c, steel, [x, y, z], [-0.02 - 0.32 * (k + 0.12), 0.36 + 0.14 * (k + 0.12), z * 0.8], 0.006) } } kit.rod(c, steel, [-0.34, 0.5, 0], [-0.6, 0.33, 0], 0.012); kit.rod(c, steel, [-0.34, 0.5, 0], [-0.46, 0.35, 0], 0.007); kit.rod(c, '#23222a', [-0.6, 0.33, 0], [-0.6, -0.22, 0], 0.004); kit.box(c, '#e9b23b', 0.05, 0.05, 0.05, -0.6, -0.27, 0)
  return g
}

/** One hall of the server farm, along x, with its slats towards +z. The middle of the roof slides back. */
export function serverHall(kit: Kit, p: T.Object3D, open = false) {
  const g = kit.group(p), W = 1.9, D = 0.62, H = 0.34, grey = '#c3c8cb'
  kit.box(g, '#a5a59d', W + 0.12, 0.03, D + 0.12, 0, -0.01, 0)
  if (!open) kit.box(g, grey, W, H, D, 0, 0.02, 0)
  else { kit.box(g, '#6d747d', W - 0.02, 0.012, D - 0.02, 0, 0.02, 0); kit.box(g, grey, W, H, 0.03, 0, 0.02, -D / 2 + 0.015); for (const s of [-1, 1]) kit.box(g, grey, 0.03, H, D, s * (W / 2 - 0.015), 0.02, 0); kit.box(g, grey, W, 0.09, 0.03, 0, 0.02, D / 2 - 0.015) }
  const lid = kit.live(g); if (open) kit.box(lid, grey, W, H - 0.09, 0.03, 0, 0.11, D / 2 - 0.015); kit.box(lid, '#8b939b', W + 0.03, 0.03, D + 0.03, 0, H + 0.02, 0); for (let i = 0; i < 7; i++) { kit.box(lid, '#a9b0b6', 0.18, 0.06, 0.34, -0.78 + i * 0.26, H + 0.05, 0); kit.disk(lid, '#59616b', 0.055, 0.015, -0.78 + i * 0.26, H + 0.11, 0, 0.055, 14) }
  const slats = Array.from({ length: open ? 24 : 0 }, (_, i) => { const s = kit.live(lid, -0.86 + i * 0.075, 0.225, D / 2 + 0.006); kit.box(s, '#5d6a78', 0.064, 0.16, 0.01, 0, -0.08, 0); return s }); if (!open) for (let i = 0; i < 24; i++) kit.box(g, '#5d6a78', 0.05, 0.16, 0.014, -0.86 + i * 0.075, 0.145, D / 2)
  return { g, lid, slats, W, D, H }
}

/** Nederluleå kyrka: the biggest medieval church of the far north. Grey and red stones, white gables, a steep roof. Along x; the bell tower stands by itself in the west. */
export function oldChurch(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), stone = '#b3a49a', roof = '#5a5049', nave = kit.group(g); nave.rotation.y = Math.PI / 2; kit.cut(nave, stone, [[-0.24, 0], [0.24, 0], [0.24, 0.32], [0, 0.74], [-0.24, 0.32]], 1.12)
  for (let i = 0; i < 110; i++) { const s = i % 2 ? 1 : -1; kit.box(g, ['#c9b8a8', '#9a8d88', '#b98f7c', '#8d8587'][i % 4], 0.05, 0.028, 0.012, -0.52 + 1.04 * dice(i, 1), 0.01 + 0.27 * dice(i, 2), s * 0.24) }
  gable(kit, nave, roof, 0.48, 0.32, 0.42, 1.16, 0, 0.06); for (const s of [-1, 1]) { for (const x of [-0.36, 0.02, 0.38]) { const w = kit.group(g, x, 0, 0); if (s < 0) w.rotation.y = Math.PI; kit.cut(w, WHITE, [[-0.055, 0], [0.055, 0], [0.055, 0.14], [0, 0.21], [-0.055, 0.14]], 0.012, 0, 0.09, 0.243); kit.cut(w, kit.window, [[-0.038, 0.012], [0.038, 0.012], [0.038, 0.135], [0, 0.19], [-0.038, 0.135]], 0.02, 0, 0.09, 0.243) } kit.cut(nave, WHITE, [[-0.14, 0.36], [0.14, 0.36], [0, 0.61]], 0.012, 0, 0, s * 0.562); for (const k of [-0.05, 0, 0.05]) kit.cut(nave, '#a4473a', [[k - 0.014, 0.39], [k + 0.014, 0.39], [k + 0.014, 0.5 - Math.abs(k)], [k, 0.53 - Math.abs(k)], [k - 0.014, 0.5 - Math.abs(k)]], 0.02, 0, 0, s * 0.562) }
  const porch = kit.group(g, -0.2, 0, 0.32); kit.cut(porch, stone, [[-0.11, 0], [0.11, 0], [0.11, 0.17], [0, 0.35], [-0.11, 0.17]], 0.2); gable(kit, porch, roof, 0.22, 0.17, 0.18, 0.24, 0, 0.04); kit.box(porch, '#6b3a2c', 0.075, 0.13, 0.02, 0, 0, 0.1)
  kit.rod(g, '#4a3a3a', [0.54, 0.74, 0], [0.54, 0.86, 0], 0.008); kit.box(g, '#4a3a3a', 0.008, 0.01, 0.06, 0.54, 0.82, 0)
  return g
}
/** The bell tower that never got its permission. Its upper half can come and go. 1.3 high. */
export const HALFWAY = 0.52
export function bellTower(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), trim = '#dfae48'; kit.box(g, '#a9a294', 0.42, 0.03, 0.42, 0, -0.01, 0); kit.box(g, WHITE, 0.34, HALFWAY, 0.34); for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) kit.box(g, '#eee5d2', 0.05, HALFWAY, 0.05, x * 0.155, 0, z * 0.155); kit.box(g, '#6b3a2c', 0.09, 0.16, 0.02, 0, 0, 0.17); kit.box(g, '#4a4a50', 0.05, 0.08, 0.02, 0, 0.32, 0.17)
  const top = kit.live(g, 0, HALFWAY, 0); kit.box(top, WHITE, 0.34, 0.3, 0.34); for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) kit.box(top, '#eee5d2', 0.05, 0.3, 0.05, x * 0.155, 0, z * 0.155); kit.box(top, trim, 0.4, 0.03, 0.4, 0, 0.3, 0); kit.box(top, '#b9a27a', 0.3, 0.02, 0.3, 0, 0.33, 0)
  // Open to all sides where the bells hang.
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) kit.box(top, trim, 0.055, 0.19, 0.055, x * 0.11, 0.34, z * 0.11); kit.box(top, trim, 0.31, 0.03, 0.31, 0, 0.52, 0); kit.disk(top, '#4d4a4c', 0.21, 0.09, 0, 0.55, 0, 0.1, 4).rotation.y = Math.PI / 4; kit.box(top, trim, 0.1, 0.06, 0.1, 0, 0.63, 0); kit.cone(top, '#4d4a4c', 0.085, 0.08, 0, 0.69, 0, 4).rotation.y = Math.PI / 4; kit.rod(top, '#e8b63e', [0, 0.76, 0], [0, 0.86, 0], 0.006); kit.ball(top, '#e8b63e', 0.018, 0, 0.84, 0)
  for (let i = 0; i < 4; i++) { const f = kit.group(top); f.rotation.y = (i * Math.PI) / 2; const d = kit.disk(f, '#2f3a4a', 0.055, 0.012, 0, 0.17, 0.172, 0.055, 16); d.rotation.x = Math.PI / 2; kit.box(f, '#e8b63e', 0.007, 0.04, 0.006, 0, 0.17, 0.187); kit.box(f, '#e8b63e', 0.028, 0.007, 0.006, 0.012, 0.168, 0.187) }
  const bell = kit.live(top, 0, 0.51, 0); kit.lathe(bell, '#c9962e', [[0, 0], [0.028, -0.01], [0.036, -0.07], [0.056, -0.11], [0.05, -0.115]], 0, 0, 0, 12); kit.ball(bell, '#6a5230', 0.013, 0, -0.118, 0)
  return { g, top, bell }
}

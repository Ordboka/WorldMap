// The things of Västernorrland: a mountain with a cap, a suspension bridge, houses that wanted to be palaces, and dragons.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'

/** The first green of May: you can still see through it. */
export function birch(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h: number, i: number) {
  const g = kit.group(p, x, y, z), c = ['#b9d264', '#a8c957', '#c8da78', '#9dbf52'][i % 4]; g.scale.setScalar(h)
  kit.disk(g, '#f2efe6', 0.045, 0.62, 0, 0, 0, 0.026, 5); kit.ball(g, c, 0.19, 0, 0.76, 0, 0.32); kit.ball(g, c, 0.12, 0.13, 0.55, 0.05, 0.17); return g
}

/** Where the sea was when the ice left, as high up the mountain as in real life: 286 of 295 metres. The cap is a bit taller here, or nobody would see it. */
export const TOP = 1.32, BEACH = 1.06
/** Steep to the south and the east, and a long way down behind. */
export const skule = (x: number, z: number) => {
  const a = Math.atan2(z, x), back = 0.5 - 0.5 * Math.cos(a - 1.15), r = Math.hypot(x, z * 1.08) + 0.035 * Math.sin(a * 5 + 1) + 0.025 * Math.sin(a * 11), foot = lerp(0.8, 1.16, back), brow = lerp(0.52, 0.42, back), k = 1 - ramp(r, brow, foot)
  return Math.max(0, BEACH * k ** lerp(0.8, 1.15, back) + (TOP - BEACH) * (1 - ramp(r, 0.12, brow + 0.04)))
}

/** A tower of the High Coast Bridge: two legs that lean together, three beams, and glass on top. `h` high above the water. */
export function pylon(kit: Kit, p: T.Object3D, h: number, wide: number, deck: number) {
  const g = kit.group(p, 0, 0, 0), c = '#dcdcd6'
  for (const s of [-1, 1]) { kit.disk(g, '#b9b5ac', 0.075, 0.07, 0, -0.03, s * wide * 0.62, 0.065, 12); kit.rod(g, c, [0, 0.02, s * wide * 0.62], [0, h, s * wide * 0.42], 0.026); const cap = kit.cone(g, kit.glow('#fff0c0', '#bfe3ee'), 0.036, 0.085, 0, h, s * wide * 0.42, 4); cap.rotation.y = Math.PI / 4 }
  for (const y of [deck - 0.06, h * 0.72, h - 0.05]) kit.box(g, c, 0.034, 0.036, wide * lerp(1.24, 0.84, y / h), 0, y, 0)
  return g
}
/** The bellows of an accordion between two boards, 1 long along x, so that `scale.x` pulls it out. */
export function bellows(kit: Kit, p: T.Object3D, h: number, w: number, colour: Paint) {
  const g = kit.live(p), n = 7
  for (let i = 0; i < n; i++) { kit.box(g, colour, 0.075, h, w, (i + 0.25) / n, 0, 0); kit.box(g, '#f6ecd6', 0.075, h * 0.78, w * 0.86, (i + 0.75) / n, h * 0.11, 0) }
  return g
}

export interface Palace { w?: number; d?: number; h?: number; roof?: string; floors?: number; /** Which corners have a tower, by side: -1 left, 1 right, 0 in the middle. */ towers?: (-1 | 0 | 1)[]; dome?: boolean; trim?: string }
/** A house in the Stone Town: rows of windows, a steep roof with dormers, and a tower because the neighbour has one. The front looks along +z. */
export function palace(kit: Kit, p: T.Object3D, wall: string, { w = 0.42, d = 0.3, h = 0.36, roof = '#4d5560', floors = 3, towers = [], dome = false, trim = '#f6ecd6' }: Palace = {}) {
  const g = kit.live(p), each = h / floors, pane = (x: number, y: number, z: number, side: boolean, on: boolean) => { kit.box(g, trim, side ? 0.012 : 0.05, each * 0.62, side ? 0.05 : 0.012, x, y - each * 0.05, z); kit.box(g, on ? kit.window : kit.windowOff, side ? 0.018 : 0.033, each * 0.5, side ? 0.033 : 0.018, x, y, z) }
  kit.box(g, wall, w, h, d); kit.box(g, '#8d857a', w + 0.02, each * 0.2, d + 0.02); for (let f = 1; f <= floors; f++) kit.box(g, trim, w + (f === floors ? 0.035 : 0.014), 0.014, d + (f === floors ? 0.035 : 0.014), 0, f * each - 0.007, 0)
  const n = Math.max(2, Math.round(w / 0.095)), m = Math.max(2, Math.round(d / 0.1))
  for (let f = 0; f < floors; f++) { for (let i = 0; i < n; i++) for (const s of [-1, 1]) pane(((i + 0.5) / n - 0.5) * w * 0.94, f * each + each * 0.27, (s * d) / 2, false, dice(i + f * 7, w * 50 + s) > 0.45); for (let i = 0; i < m; i++) for (const s of [-1, 1]) pane((s * w) / 2, f * each + each * 0.27, ((i + 0.5) / m - 0.5) * d * 0.9, true, dice(i + f * 5, d * 50 + s) > 0.45) }
  const top = new T.CylinderGeometry(0.5, 0.7071, 1, 4).rotateY(Math.PI / 4).translate(0, 0.5, 0), attic = kit.mesh(g, top, roof, 0, h, 0); attic.scale.set(w * 1.0, 0.12, d * 1.0) // a mansard: steep below, flat on top
  for (let i = 0; i < Math.max(1, n - 2); i++) { const x = ((i + 0.5) / Math.max(1, n - 2) - 0.5) * w * 0.66; kit.box(g, trim, 0.045, 0.06, 0.05, x, h + 0.012, d * 0.44); kit.box(g, kit.window, 0.024, 0.036, 0.054, x, h + 0.022, d * 0.44); kit.cone(g, roof, 0.036, 0.03, x, h + 0.072, d * 0.44, 4).rotation.y = Math.PI / 4 }
  for (const s of towers) {
    const x = (s * w) / 2, z = d / 2 - 0.01, r = s ? 0.062 : 0.075; kit.disk(g, wall, r, h + 0.11, x, 0, z, r, 10); kit.disk(g, trim, r * 1.14, 0.014, x, h + 0.1, z, r * 1.14, 10)
    for (let f = 0; f <= floors; f++) for (const a of [-0.8, 0, 0.8]) kit.box(g, kit.window, 0.022, each * 0.42, 0.01, x + Math.sin(a) * r, f * each + each * 0.27, z + Math.cos(a) * r).rotation.y = a
    if (dome) { kit.lathe(g, '#5f9a86', [[r * 1.1, 0], [r * 1.16, 0.035], [r * 0.8, 0.085], [r * 0.22, 0.12], [r * 0.16, 0.16], [0, 0.2]], x, h + 0.11, z, 12) } else { kit.cone(g, roof, r * 1.18, 0.22, x, h + 0.11, z, 10); kit.ball(g, '#e2b04a', 0.012, x, h + 0.335, z) }
  }
  return g
}
/** Gustav Adolf's church: red brick, and the highest thing in town. The tower is at the west end (-x). */
export function brickChurch(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), red = '#a8503c', roof = '#5b6a6c', nave = kit.cut(g, red, [[-0.11, 0], [0.11, 0], [0.11, 0.2], [0, 0.31], [-0.11, 0.2]], 0.44, 0.1, 0, 0); nave.rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const r = kit.box(g, roof, 0.46, 0.018, 0.168, 0.1, 0.25, s * 0.062); r.rotation.x = s * 0.785; for (let i = 0; i < 4; i++) { kit.box(g, '#d9b8a0', 0.045, 0.115, 0.012, -0.05 + i * 0.1, 0.055, s * 0.11); kit.box(g, kit.window, 0.028, 0.1, 0.016, -0.05 + i * 0.1, 0.06, s * 0.11) } }
  kit.box(g, red, 0.16, 0.5, 0.16, -0.18, 0, 0); kit.box(g, '#d9b8a0', 0.175, 0.018, 0.175, -0.18, 0.34, 0); for (const s of [-1, 1]) { kit.box(g, '#4a3a3a', 0.05, 0.09, 0.166, -0.18, 0.38, 0); kit.box(g, '#4a3a3a', 0.166, 0.09, 0.05, -0.18, 0.38, 0); for (const k of [-1, 1]) kit.cone(g, roof, 0.026, 0.12, -0.18 + s * 0.065, 0.5, k * 0.065, 4) }
  kit.cone(g, roof, 0.1, 0.44, -0.18, 0.5, 0, 8); kit.box(g, '#e2b04a', 0.01, 0.07, 0.01, -0.18, 0.93, 0); kit.box(g, '#e2b04a', 0.01, 0.01, 0.04, -0.18, 0.97, 0); kit.box(g, '#5b3a2c', 0.012, 0.13, 0.07, -0.262, 0, 0)
  return g
}
/** One of the dragons that stand about in Sundsvall: sits up like a dog, .5 high, looks along +z. */
export function dragon(kit: Kit, p: T.Object3D, coat: string, belly: string, spot: string) {
  const g = kit.live(p); kit.ball(g, coat, 0.115, 0, 0.13, 0, 0.13, 0.12); kit.ball(g, coat, 0.085, 0, 0.24, 0.025, 0.11, 0.08); kit.ball(g, belly, 0.075, 0, 0.18, 0.062, 0.115, 0.065)
  for (const s of [-1, 1]) { kit.ball(g, coat, 0.05, s * 0.085, 0.045, 0.06, 0.045, 0.08); kit.ball(g, belly, 0.025, s * 0.085, 0.022, 0.13, 0.02, 0.025); kit.rod(g, coat, [s * 0.06, 0.24, 0.07], [s * 0.05, 0.15, 0.13], 0.02) }
  kit.tube(g, coat, [[0, 0.09, -0.08], [0.04, 0.045, -0.18], [0.14, 0.04, -0.2], [0.2, 0.06, -0.12]], 0.032); const tip = kit.cone(g, spot, 0.045, 0.08, 0.2, 0.05, -0.12, 4); tip.rotation.set(0.9, 0, -0.5)
  const head = kit.live(g, 0, 0.36, 0.04); kit.ball(head, coat, 0.082, 0, 0.03, 0, 0.075, 0.078); kit.ball(head, coat, 0.062, 0, 0.005, 0.085, 0.045, 0.062); kit.ball(head, belly, 0.052, 0, -0.018, 0.08, 0.026, 0.058)
  for (const s of [-1, 1]) { kit.ball(head, '#ffffff', 0.024, s * 0.038, 0.066, 0.055); kit.ball(head, '#1d1a22', 0.012, s * 0.04, 0.068, 0.075); kit.ball(head, '#1d1a22', 0.007, s * 0.02, 0.022, 0.142); kit.cone(head, belly, 0.018, 0.07, s * 0.042, 0.085, -0.02, 6).rotation.z = -s * 0.3 }
  for (let i = 0; i < 5; i++) kit.cone(g, spot, 0.024, 0.05, 0, [0.32, 0.27, 0.21, 0.15, 0.1][i], [-0.045, -0.07, -0.1, -0.115, -0.13][i], 4).rotation.x = -0.9
  const wings = [-1, 1].map((s) => { const w = kit.live(g, s * 0.055, 0.26, -0.05); kit.cut(w, spot, [[0, 0], [s * 0.17, 0.13], [s * 0.19, 0.02], [s * 0.13, 0.035], [s * 0.11, -0.05], [s * 0.05, 0]], 0.014); w.rotation.y = s * 0.45; return w })
  for (let i = 0; i < 6; i++) kit.ball(g, spot, 0.016, 0.11 * Math.cos(i * 1.05) * 0.95, 0.1 + 0.05 * (i % 3), 0.02 + 0.09 * Math.sin(i * 1.05) - 0.03)
  return Object.assign(g, { head, wings })
}
/** The cathedral of Härnösand: small, white, and with columns. */
export function cathedral(kit: Kit, p: T.Object3D) {
  const g = kit.group(p, 0, 0, 0), white = '#f4efe2', roof = '#5b5f66'
  const n = kit.cut(g, white, [[-0.12, 0], [0.12, 0], [0.12, 0.17], [0, 0.25], [-0.12, 0.17]], 0.4, 0.05, 0, 0); n.rotation.y = Math.PI / 2; for (const s of [-1, 1]) { const r = kit.box(g, roof, 0.42, 0.018, 0.16, 0.05, 0.205, s * 0.066); r.rotation.x = s * 0.6; for (let i = 0; i < 4; i++) kit.box(g, kit.window, 0.035, 0.1, 0.012, -0.08 + i * 0.09, 0.05, s * 0.12) }
  kit.box(g, white, 0.15, 0.36, 0.15, -0.2, 0, 0); kit.box(g, white, 0.11, 0.1, 0.11, -0.2, 0.36, 0); kit.box(g, '#4a4a52', 0.115, 0.06, 0.035, -0.2, 0.375, 0); kit.box(g, '#4a4a52', 0.035, 0.06, 0.115, -0.2, 0.375, 0); kit.lathe(g, roof, [[0.075, 0], [0.07, 0.03], [0.03, 0.06], [0.025, 0.1], [0, 0.13]], -0.2, 0.46, 0, 10); kit.ball(g, '#e2b04a', 0.014, -0.2, 0.6, 0)
  for (const z of [-0.055, -0.02, 0.02, 0.055]) kit.rod(g, '#ffffff', [-0.29, 0, z], [-0.29, 0.19, z], 0.009); kit.box(g, white, 0.05, 0.025, 0.16, -0.285, 0.19, 0)
  return g
}
/** A pile of timber, cut ends to +z. */
export function logs(kit: Kit, p: T.Object3D, x: number, y: number, z: number, n: number, long: number, r = 0.022) {
  const g = kit.group(p, x, y, z); for (let row = 0; row < n; row++) for (let i = 0; i < n - row; i++) { const u = (i - (n - row - 1) / 2) * r * 2, v = r + row * r * 1.75; kit.rod(g, ['#a9794c', '#96683f', '#b58a5a'][(i + row) % 3], [u, v, -long / 2], [u, v, long / 2], r); kit.rod(g, '#ecd2a2', [u, v, -long / 2 - 0.003], [u, v, long / 2 + 0.003], r * 0.72) } return g
}
/** A pulp mill, in the middle of the landscape as they are here. Returns the tops of the chimneys, where the steam comes out. */
export function pulpMill(kit: Kit, p: T.Object3D) {
  const g = kit.group(p, 0, 0, 0); kit.box(g, '#d7dcdc', 0.34, 0.3, 0.2, -0.05, 0, -0.12); kit.box(g, '#b9c2c4', 0.2, 0.44, 0.18, 0.2, 0, -0.14); kit.box(g, '#e5e4da', 0.42, 0.14, 0.18, -0.06, 0, 0.08); kit.box(g, '#8f9da2', 0.42, 0.015, 0.19, -0.06, 0.14, 0.08); kit.box(g, kit.window, 0.36, 0.03, 0.185, -0.06, 0.07, 0.08)
  for (const [x, z] of [[-0.33, -0.12], [-0.33, 0.02]]) kit.disk(g, '#c9ced0', 0.06, 0.24, x, 0, z, 0.06, 14)
  const tops = [[0.14, 0.72, -0.18], [0.25, 0.62, -0.1]] as const; for (const [x, h, z] of tops) { kit.disk(g, '#dcd6ca', 0.032, h, x, 0, z, 0.022, 10); kit.disk(g, '#c8402f', 0.026, 0.04, x, h - 0.06, z, 0.025, 10) }
  logs(kit, g, 0.1, 0, 0.3, 4, 0.16); logs(kit, g, -0.12, 0, 0.3, 4, 0.16)
  return tops
}
/** The tower of a ski jump, down along +z. In Örnsköldsvik it stands in the middle of town. */
export function skiJump(kit: Kit, p: T.Object3D) {
  const g = kit.group(p, 0, 0, 0), run: [number, number][] = [[0.78, -0.42], [0.5, -0.2], [0.3, 0.02], [0.2, 0.2], [0.19, 0.27]]
  run.slice(1).forEach(([y, z], i) => { const [a, b] = run[i], l = Math.hypot(y - a, z - b), m = kit.box(g, '#f3f6f7', 0.075, 0.015, l + 0.01, 0, (y + a) / 2, (z + b) / 2); m.rotation.x = Math.atan2(a - y, z - b); for (const s of [-1, 1]) { const e = kit.box(g, '#5b7f9a', 0.01, 0.035, l + 0.01, s * 0.042, (y + a) / 2, (z + b) / 2); e.rotation.x = m.rotation.x } })
  for (const [y, z] of [[0.78, -0.42], [0.44, -0.14], [0.21, 0.18]]) for (const s of [-1, 1]) kit.rod(g, '#8b9096', [s * 0.05, -0.05, z], [s * 0.035, y - 0.01, z], 0.01)
  kit.box(g, '#c8402f', 0.12, 0.09, 0.1, 0, 0.8, -0.45); kit.box(g, kit.window, 0.125, 0.035, 0.08, 0, 0.83, -0.45); return g
}

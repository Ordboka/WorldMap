// The things of Halland: a bath house with domes, a tower that leans, steel towers in a row, a dish, trolleys, parasols and what grows here.
import * as T from 'three'
import { TAU, dice, lerp, part } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll } from '../shared'
import { FACE, ground } from './ground'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
type Spot = Parameters<ReturnType<typeof ground>['spot']>[0]
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** The ground of a find, turned to the audience: +z comes closer, +x is right. `out` is where something in it is on the map. */
export function plot({ kit, root }: Pick<Stage, 'kit' | 'root'>, k: Spot, sea = false) {
  const s = ground().spot(k), g = kit.live(root, s.x, sea ? 0 : s.y, s.z); g.rotation.y = FACE
  return { s, g, out: (x: number, y: number, z: number) => { g.updateMatrixWorld(); return g.localToWorld(V(x, y, z)) } }
}
/** Ground with an edge that nobody drew with a compass. */
export function lawn(kit: Kit, g: T.Object3D, color: string, r: number, seed = 1, x = 0, z = 0, wide = 1, y = -0.02) { return kit.area(g, color, Array.from({ length: 13 }, (_, i): [number, number] => { const a = (i / 13) * TAU, q = r * (0.86 + 0.16 * dice(i, seed)); return [x + Math.sin(a) * q * wide, z + Math.cos(a) * q] }), { y, h: 0.033 }) }
/** Walks from a to b between two moments, and looks where it goes. Returns true while it does. */
export function stroll(o: T.Object3D, t: number, a: readonly [number, number], b: readonly [number, number], t0: number, t1: number, y = 0) {
  const k = part(t, t0, t1), on = k > 0 && k < 1; o.position.set(lerp(a[0], b[0], k), y + (on ? 0.02 * Math.abs(Math.sin(t * 13)) : 0), lerp(a[1], b[1], k)); if (on) o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1])
  return on
}
/** Tiny moving parts whose shadows cost more than they show. */
export const faint = <O extends T.Object3D>(o: O) => { o.userData.faint = true; return o }
export const spare = (root: T.Object3D) => root.traverse((o) => { if (o.userData.faint) o.traverse((c) => { c.castShadow = false }) })

export const TOWELS = ['#e0503f', '#3f9fd0', '#f2c230', '#f7f4ec', '#4fae7a', '#ef8a3a', '#d9709a']
const SKIN = ['#f0c09a', '#e8b088', '#f3cba8', '#a8704a', '#d99c74']

/** An onion dome on a small turret, `h` high up to the dome. */
function turret(kit: Kit, g: T.Object3D, x: number, z: number, w: number, h: number, y = 0) {
  kit.box(g, '#f2c98f', w, h, w, x, y, z); kit.box(g, '#a06a36', w + 0.025, 0.018, w + 0.025, x, y + h - 0.012, z); const r = w * 0.62
  for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) kit.box(g, '#6b4a34', dx ? 0.006 : w * 0.3, h * 0.34, dz ? 0.006 : w * 0.3, x + (dx * w) / 2, y + h * 0.42, z + (dz * w) / 2)
  kit.lathe(g, '#4b515c', [[r * 0.86, 0], [r * 1.06, r * 0.4], [r * 0.95, r * 0.85], [r * 0.5, r * 1.25], [r * 0.12, r * 1.55], [r * 0.04, r * 2.2], [0, r * 2.2]], x, y + h, z, 12)
}
/** Varberg's cold bath house, 1.9 long, on its poles in the sea (y 0). The decks and the two stairs look along +z. */
export function bathhouse(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), wall = '#f2c98f', trim = '#a06a36', roof = '#565b66', D = 0.19, hot = kit.glow('#ff7a3a', '#4f6272', 1.3)
  for (let i = 0; i < 11; i++) for (const z of [-0.4, -0.12, 0.16, 0.42]) kit.rod(g, '#5c4a3c', [-0.95 + i * 0.19, -0.1, z], [-0.95 + i * 0.19, D, z], 0.013)
  kit.box(g, '#c9ae86', 1.98, 0.03, 0.92, 0, D - 0.03, 0.01)
  // The middle: the café, with the big dome on top.
  kit.box(g, wall, 0.56, 0.27, 0.64, 0, D, -0.06); const top = kit.cone(g, roof, 0.5, 0.12, 0, D + 0.27, -0.06, 4); top.rotation.y = Math.PI / 4; top.geometry = top.geometry.toNonIndexed(); top.geometry.computeVertexNormals(); kit.box(g, trim, 0.6, 0.022, 0.68, 0, D + 0.26, -0.06); turret(kit, g, 0, -0.06, 0.15, 0.13, D + 0.33)
  kit.cut(g, wall, [[-0.12, 0], [0.12, 0], [0.12, 0.33], [0.07, 0.37], [0, 0.42], [-0.07, 0.37], [-0.12, 0.33]], 0.03, 0, D, 0.27); kit.ring(g, trim, 0.045, 0.009, 0, D + 0.3, 0.287); for (const x of [-0.12, 0.12]) kit.box(g, trim, 0.02, 0.36, 0.035, x, D, 0.275); kit.box(g, '#6b4a34', 0.09, 0.17, 0.012, 0, D, 0.286)
  for (const x of [-0.2, 0.2]) { kit.box(g, trim, 0.09, 0.14, 0.01, x, D + 0.06, 0.262); kit.box(g, kit.window, 0.065, 0.115, 0.014, x, D + 0.07, 0.262) }
  for (const s of [-1, 1]) {
    // A sauna along the back with big windows, and in front of it the deck, behind a low wall.
    kit.box(g, wall, 0.66, 0.2, 0.26, s * 0.6, D, -0.27); kit.box(g, roof, 0.7, 0.025, 0.3, s * 0.6, D + 0.2, -0.27); for (const x of [0.44, 0.76]) { kit.box(g, trim, 0.17, 0.13, 0.01, s * x, D + 0.045, -0.139); kit.box(g, hot, 0.14, 0.1, 0.014, s * x, D + 0.06, -0.139) } kit.box(g, '#6b4a34', 0.07, 0.15, 0.012, s * 0.6, D, -0.138)
    kit.box(g, wall, 0.025, 0.13, 0.5, s * 0.955, D, 0.12); for (const [x, w] of [[0.38, 0.2], [0.85, 0.22]]) { kit.box(g, wall, w, 0.1, 0.022, s * x, D, 0.44); kit.box(g, trim, w, 0.012, 0.032, s * x, D + 0.1, 0.44) } kit.box(g, trim, 0.035, 0.012, 0.5, s * 0.955, D + 0.13, 0.12)
    for (let i = 0; i < 5; i++) kit.box(g, '#c9ae86', 0.26, 0.014, 0.06, s * 0.61, D - 0.045 - i * 0.045, 0.49 + i * 0.045); for (const x of [0.48, 0.74]) kit.rod(g, '#f7f4ec', [s * x, D + 0.1, 0.46], [s * x, -0.02, 0.72], 0.009)
    turret(kit, g, s * 0.92, -0.37, 0.15, 0.25, D); turret(kit, g, s * 0.92, 0.4, 0.15, 0.22, D); kit.box(g, '#8a5a40', 0.05, 0.12, 0.05, s * 0.72, D + 0.2, -0.32)
  }
  return { deck: D }
}
/** A head and shoulders to swim with, and a towel for on land. */
export function bather(kit: Kit, p: T.Object3D, i: number) {
  const g = kit.live(p), skin = SKIN[i % 5], body = faint(kit.live(g)), towel = kit.live(g); kit.lathe(body, skin, [[0, 0.16], [0.085, 0.18], [0.09, 0.24], [0.07, 0.33], [0, 0.36]], 0, 0, 0, 10); for (const s of [-1, 1]) kit.rod(body, skin, [s * 0.08, 0.31, 0], [s * 0.14, 0.2, 0.04], 0.026)
  kit.ball(g, skin, 0.09, 0, 0.43, 0); kit.ball(g, ['#6d4630', '#e2c069', '#c9c5bd', '#2b2430', '#a8623a'][i % 5], 0.095, 0, 0.455, -0.022, 0.08); for (const s of [-1, 1]) kit.ball(g, '#241d2b', 0.012, s * 0.034, 0.435, 0.084)
  kit.lathe(towel, TOWELS[(i * 3) % 7], [[0, 0.04], [0.12, 0.05], [0.1, 0.2], [0.085, 0.3], [0, 0.31]], 0, 0, 0, 10); for (const s of [-1, 1]) kit.box(towel, skin, 0.05, 0.06, 0.06, s * 0.045, 0, 0)
  return { g, body, towel, color: TOWELS[(i * 3) % 7] }
}
/** One of Grimeton's six: a slim mast with arms like a T, .9 high. The arms point along z, the wires run along x. */
export function mast(kit: Kit, p: T.Object3D, x: number, z: number, h = 0.9) {
  const g = kit.group(p, x, 0, z), c = '#c9554a'; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) kit.rod(g, '#8d959c', [u * 0.055, 0, v * 0.055], [u * 0.014, h, v * 0.014], 0.0075)
  for (let i = 0; i < 6; i++) { const y = (i / 6) * h, y2 = ((i + 1) / 6) * h, r = lerp(0.055, 0.014, i / 6), r2 = lerp(0.055, 0.014, (i + 1) / 6), s = i % 2 ? 1 : -1; for (const v of [-1, 1]) { kit.rod(g, '#a5adb3', [s * r, y, v * r], [-s * r2, y2, v * r2], 0.005); kit.rod(g, '#a5adb3', [v * r, y, -s * r], [v * r2, y2, s * r2], 0.005) } }
  kit.rod(g, '#8d959c', [0, h, -0.17], [0, h, 0.17], 0.011); for (const s of [-1, 1]) kit.rod(g, '#a5adb3', [0, h - 0.09, 0], [0, h, s * 0.15], 0.006); kit.ball(g, c, 0.016, 0, h + 0.015, 0)
}
/** Tylösand's lifeguard tower: concrete, and it leans on purpose. `floor` is where the guard stands. */
export function lookout(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), c = '#d2cdc4', shade = '#b5afa6'; kit.cut(g, shade, [[-0.075, 0], [0.075, 0], [0.215, 0.44], [0.075, 0.44]], 0.13)
  kit.box(g, c, 0.44, 0.035, 0.36, 0.12, 0.43, 0); kit.box(g, c, 0.46, 0.03, 0.36, 0.17, 0.83, -0.02); kit.box(g, shade, 0.09, 0.37, 0.12, 0.17, 0.465, -0.09); kit.box(g, shade, 0.08, 0.09, 0.1, 0.22, 0.86, -0.05); kit.rod(g, '#6b7178', [0.24, 0.95, -0.05], [0.3, 1.16, -0.05], 0.007)
  for (const [w, d, x, z] of [[0.44, 0.008, 0.12, 0.178], [0.008, 0.36, -0.098, 0], [0.008, 0.36, 0.338, 0]]) kit.box(g, '#8fd3dc', w, 0.085, d, x, 0.465, z)
  for (const s of [-1, 1]) kit.rod(g, '#8d959c', [-0.19, 0, s * 0.035], [-0.08, 0.46, s * 0.035], 0.008); for (let i = 1; i < 8; i++) kit.rod(g, '#8d959c', [-0.19 + i * 0.0138, i * 0.057, -0.035], [-0.19 + i * 0.0138, i * 0.057, 0.035], 0.006)
  return { x: 0.04, y: 0.466, z: 0.115 }
}
/** A dish that looks up along +y. Tip it with rotation. */
export function dish(kit: Kit, p: T.Object3D, r: number) {
  const g = kit.live(p), inside = kit.lathe(g, '#f7f8f8', [[0, 0], [r * 0.4, r * 0.05], [r * 0.75, r * 0.18], [r, r * 0.34], [r, r * 0.37], [r * 0.74, r * 0.215], [r * 0.4, r * 0.09], [0, r * 0.03]], 0, 0, 0, 28); inside.material = new T.MeshStandardMaterial({ color: '#f4f6f6', roughness: 0.7, side: T.DoubleSide })
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(g, '#aab4ba', [Math.cos(a) * r * 0.12, -r * 0.12, Math.sin(a) * r * 0.12], [Math.cos(a) * r * 0.8, r * 0.19, Math.sin(a) * r * 0.8], r * 0.02) }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; kit.rod(g, '#8d99a0', [Math.cos(a) * r * 0.6, r * 0.12, Math.sin(a) * r * 0.6], [0, r * 0.72, 0], r * 0.018) } kit.disk(g, '#5b6670', r * 0.07, r * 0.1, 0, r * 0.68, 0); kit.disk(g, '#8d99a0', r * 0.14, r * 0.14, 0, -r * 0.13, 0)
  return g
}
/** A trolley, rolling along +z, with its handle at -z. */
export function trolley(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), c = '#9aa4ac'; kit.box(g, '#c3cbd0', 0.15, 0.012, 0.22, 0, 0.09, 0.02); for (const s of [-1, 1]) { kit.box(g, c, 0.008, 0.085, 0.22, s * 0.075, 0.1, 0.02); for (const z of [-0.07, 0.11]) kit.ball(g, '#2f3440', 0.018, s * 0.06, 0.018, z); kit.rod(g, c, [s * 0.065, 0.02, -0.06], [s * 0.065, 0.24, -0.11], 0.008) } for (const z of [-0.09, 0.13]) kit.box(g, c, 0.15, 0.085, 0.008, 0, 0.1, z); kit.rod(g, '#e0a92a', [-0.075, 0.24, -0.11], [0.075, 0.24, -0.11], 0.012)
  return g
}
/** A caravan on two wheels, white, with a stripe. Rolls along +x. */
export function caravan(kit: Kit, p: T.Object3D, stripe: string) { const g = kit.group(p); kit.cut(g, '#f8f7f2', [[-0.2, 0.06], [0.2, 0.06], [0.22, 0.16], [0.17, 0.27], [-0.17, 0.27], [-0.21, 0.18]], 0.2); kit.box(g, stripe, 0.4, 0.025, 0.204, 0, 0.1, 0); kit.box(g, kit.window, 0.13, 0.065, 0.206, 0.02, 0.16, 0); for (const s of [-1, 1]) kit.ball(g, '#2f3440', 0.042, 0, 0.042, s * 0.09, 0.042, 0.02); kit.rod(g, '#6b7178', [0.2, 0.07, 0], [0.3, 0.07, 0], 0.01); return g }

export function parasol(kit: Kit, p: T.Object3D, x: number, y: number, z: number, color: string, size = 1, lean = 0.16) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); g.rotation.set(lean, dice(x, z) * TAU, 0, 'YXZ'); kit.rod(g, '#e8e2d4', [0, -0.02, 0], [0, 0.42, 0], 0.01)
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU, R = 0.24; const m = kit.mesh(g, new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0.44, 0, Math.sin(a) * R, 0.33, Math.cos(a) * R, Math.sin(b) * R, 0.33, Math.cos(b) * R, 0, 0.425, 0, Math.sin(b) * R, 0.32, Math.cos(b) * R, Math.sin(a) * R, 0.32, Math.cos(a) * R], 3)), i % 2 ? '#fbf8f0' : color); m.geometry.computeVertexNormals() }
  return g
}
/** Somebody who has no plans at all today, on a towel. */
export function sunbather(kit: Kit, p: T.Object3D, x: number, y: number, z: number, turn: number, i: number, size = 1) {
  const g = kit.group(p, x, y, z), skin = SKIN[i % 5], suit = TOWELS[(i * 5 + 2) % 7]; g.rotation.y = turn; g.scale.setScalar(size); kit.box(g, TOWELS[i % 7], 0.2, 0.012, 0.44); kit.box(g, '#fbf8f0', 0.2, 0.013, 0.03, 0, 0, 0.17); kit.box(g, '#fbf8f0', 0.2, 0.013, 0.03, 0, 0, -0.17)
  kit.ball(g, skin, 0.066, 0, 0.05, -0.06, 0.04, 0.1); kit.ball(g, suit, 0.068, 0, 0.05, 0.02, 0.043, 0.055); for (const s of [-1, 1]) { kit.rod(g, skin, [s * 0.03, 0.035, 0.05], [s * 0.045, 0.03, 0.2], 0.022); kit.rod(g, skin, [s * 0.06, 0.04, -0.12], [s * 0.1, 0.03, 0], 0.017) } kit.ball(g, skin, 0.055, 0, 0.055, -0.2); kit.ball(g, ['#6d4630', '#e2c069', '#2b2430'][i % 3], 0.057, 0, 0.056, -0.215)
}
/** Somebody in swimwear, standing. */
export const swimmer = (kit: Kit, p: T.Object3D, i: number, size = 0.5) => { const d = doll(kit, p, i % 2 ? TOWELS[(i * 2 + 1) % 7] : SKIN[i % 5], { trousers: SKIN[i % 5], skin: SKIN[i % 5], hair: ['#6d4630', '#e2c069', '#2b2430', '#c9c5bd'][i % 4], ...(i % 2 ? {} : { }) }); if (!(i % 2)) kit.lathe(d, TOWELS[(i * 2) % 7], [[0, 0], [0.11, 0], [0.108, 0.07], [0, 0.08]], 0, 0.12, 0, 10); d.scale.setScalar(size); return d }

/** A wind turbine. Turn the `rotor` with rotation.z. */
export function turbine(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h = 0.95) { const g = kit.group(p, x, y, z); g.rotation.y = FACE + 0.25; kit.disk(g, '#f6f8f8', 0.022, h, 0, 0, 0, 0.012, 8); kit.box(g, '#eef1f1', 0.035, 0.035, 0.09, 0, h - 0.015, 0); const r = faint(kit.live(g, 0, h, 0.055)); kit.ball(r, '#eef1f1', 0.02); for (let k = 0; k < 3; k++) { const b = kit.cone(r, '#f6f8f8', 0.017, h * 0.42, 0, 0, 0, 4); b.scale.z = 0.4; b.rotation.z = (k * TAU) / 3 } return r }
/** Halmstad Castle by the river, .5 wide, and a few houses of the town round it. */
export function castle(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), red = '#b9604a', slate = '#5b5660', wing = (x: number, z: number, w: number, a: number) => { const q = kit.group(g, x, 0, z); q.rotation.y = a; kit.box(q, red, w, 0.27, 0.13, 0, -0.01, 0); const r = kit.cut(q, slate, [[-0.08, 0], [0.08, 0], [0, 0.1]], w + 0.02, 0, 0.26, 0); r.rotation.y = Math.PI / 2; for (const y of [0.05, 0.16]) for (let i = 0; i < Math.round(w / 0.08); i++) { const n = Math.round(w / 0.08); for (const s of [-1, 1]) { kit.box(q, '#f3ead6', 0.036, 0.062, 0.008, ((i + 0.5) / n - 0.5) * w, y - 0.004, s * 0.065); kit.box(q, kit.window, 0.026, 0.05, 0.012, ((i + 0.5) / n - 0.5) * w, y, s * 0.065) } } }
  wing(0, -0.2, 0.62, 0); wing(-0.26, -0.03, 0.24, Math.PI / 2); wing(0.26, -0.03, 0.24, Math.PI / 2); kit.box(g, red, 0.12, 0.5, 0.12, 0, -0.01, -0.17); kit.box(g, '#f3ead6', 0.13, 0.014, 0.13, 0, 0.48, -0.17); kit.disk(g, '#4f7f74', 0.075, 0.05, 0, 0.49, -0.17, 0.045, 8); kit.cone(g, '#4f7f74', 0.045, 0.3, 0, 0.54, -0.17, 8); kit.ball(g, '#e4b34a', 0.014, 0, 0.85, -0.17)
}
/** Morups Tånge: a round stone tower with a lantern. */
export function lighthouse(kit: Kit, p: T.Object3D) { kit.disk(p, '#c9beab', 0.085, 0.5, 0, 0, 0, 0.065, 14); for (const y of [0.16, 0.33]) kit.disk(p, '#a99e8c', 0.08, 0.012, 0, y, 0, 0.08, 14); kit.disk(p, '#f7f4ec', 0.095, 0.02, 0, 0.5, 0, 0.095, 14); kit.disk(p, kit.glow('#ffe9a0', '#cfe6ea', 1.6), 0.05, 0.08, 0, 0.52, 0, 0.05, 10); kit.cone(p, '#b03a30', 0.07, 0.07, 0, 0.6, 0, 12); kit.halo(p, '#ffe9a0', 1.6, 0, 0.56, 0) }

export function leafy(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#8a8478', 0.05, 0.4, 0, 0, 0, 0.04, 5); kit.ball(g, ['#5f9a3f', '#6fa848', '#549040', '#7db04e'][i % 4], 0.33, 0, 0.62, 0, 0.3); kit.ball(g, ['#7db352', '#6aa347'][i % 2], 0.2, 0.17, 0.78, 0.06, 0.18) }
/** Pine, bent a little by the west wind. */
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.set(0, 0, -0.16); kit.disk(g, '#b0714a', 0.045, 0.62, 0, 0, 0, 0.03, 5); kit.ball(g, ['#3f7050', '#4a7d58'][i % 2], 0.3, 0.05, 0.74, 0, 0.15); kit.ball(g, '#57895f', 0.2, 0.0, 0.88, 0.05, 0.11) }

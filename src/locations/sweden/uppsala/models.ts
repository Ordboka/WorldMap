// The things of Uppsala: a brick cathedral, a pink castle, white caps, rafts that should not float, and bonfires.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'
import * as ships from '../../norway/ships'

const BRICK = '#b5583f', TRIM = '#e6cfae', COPPER = '#55736a', SLATE = '#4d5257', DARK = '#3a3138'
const COATS = ['#2f5fa8', '#c9503f', '#e2a93a', '#4f8a5a', '#7a5a9c', '#d98aa0', '#38424f', '#e8e2d2']

/** The white cap that every Swede gets with their last exam at school. `r` is half its width. */
export function cap(kit: Kit, p: T.Object3D, r = 0.1, y = 0) {
  const g = kit.group(p, 0, y, 0)
  kit.disk(g, '#1d2230', r * 0.86, r * 0.32, 0, 0, 0, r * 0.9, 16); kit.disk(g, '#fdfdfb', r * 0.92, r * 0.36, 0, r * 0.3, 0, r * 1.12, 18); kit.disk(g, '#f1f2ef', r * 1.12, r * 0.06, 0, r * 0.66, 0, r * 0.95, 18)
  const peak = kit.disk(g, '#14161f', r * 0.72, r * 0.09, 0, r * 0.03, r * 0.62, r * 0.66, 14); peak.rotation.x = 0.28; kit.ball(g, '#fbcb16', r * 0.13, 0, r * 0.3, r * 0.9, r * 0.13, r * 0.07); kit.ball(g, '#1267a8', r * 0.06, 0, r * 0.3, r * 0.96)
  return g
}
/** One of a crowd, .5 tall, facing +z. It stands still by itself: put a few of them in one live group. */
export function figure(kit: Kit, p: T.Object3D, x: number, y: number, z: number, i: number, { white = false, turn = 0, size = 1, coat = COATS[i % 8], arms = false } = {}) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(size)
  for (const s of [-1, 1]) { kit.box(g, i % 3 ? '#2f3748' : '#6b5a48', 0.065, 0.18, 0.08, s * 0.045, 0, 0); if (arms) kit.rod(g, coat, [s * 0.08, 0.32, 0], [s * 0.15, 0.47, 0.02], 0.026) }
  kit.lathe(g, coat, [[0, 0], [0.105, 0], [0.1, 0.09], [0.075, 0.19], [0, 0.22]], 0, 0.14, 0, 8)
  kit.ball(g, ['#f0c09a', '#e0a878', '#a8703f', '#f4cdb0'][i % 4], 0.09, 0, 0.43, 0); if (white) cap(kit, g, 0.092, 0.485).rotation.x = -0.08; else kit.ball(g, ['#6d4630', '#e2c069', '#2a2428', '#b06a3a'][(i * 3 + 1) % 4], 0.095, 0, 0.455, -0.022, 0.08)
  return g
}
/** Uppsala Cathedral, as high as it is long: 1.2. The two towers stand in the west (-x). */
export function cathedral(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), gable = (w: number, long: number, h: number, up: number, x = 0, turn = 0) => { const o = kit.group(g, x, 0, 0); o.rotation.y = turn; kit.box(o, BRICK, long, h, w); kit.box(o, TRIM, long + 0.012, 0.014, w + 0.012, 0, h - 0.014, 0); kit.cut(o, COPPER, [[-w * 0.56, 0], [w * 0.56, 0], [0, up]], long * 1.01, 0, h, 0).rotation.y = Math.PI / 2; return o }
  gable(0.24, 0.86, 0.4, 0.17, 0.12); gable(0.24, 0.62, 0.4, 0.17, 0.16, Math.PI / 2)
  for (const s of [-1, 1]) { // the aisles, lower, with chapels between the buttresses
    kit.box(g, BRICK, 0.84, 0.2, 0.12, 0.11, 0, s * 0.17); const r = kit.cut(g, COPPER, [[0, 0], [0.13, 0], [0, 0.08]], 0.84, 0.11, 0.2, s * 0.115); r.rotation.y = (-s * Math.PI) / 2
    for (let i = 0; i < 7; i++) { const x = -0.25 + i * 0.12; kit.box(g, TRIM, 0.022, 0.23, 0.03, x, 0, s * 0.235); kit.box(g, kit.window, 0.045, 0.11, 0.01, x + 0.06, 0.05, s * 0.231); kit.box(g, kit.window, 0.036, 0.1, 0.01, x + 0.06, 0.28, s * 0.121) }
    kit.disk(g, TRIM, 0.075, 0.012, 0.16, 0.36, s * 0.31, 0.075, 16).rotation.x = Math.PI / 2; kit.disk(g, '#5d7fa8', 0.056, 0.02, 0.16, 0.36, s * 0.312, 0.056, 16).rotation.x = Math.PI / 2; kit.box(g, '#4a2f28', 0.07, 0.13, 0.02, 0.16, 0, s * 0.31)
  }
  kit.disk(g, BRICK, 0.13, 0.34, 0.55, 0, 0, 0.13, 10); kit.cone(g, COPPER, 0.15, 0.15, 0.55, 0.34, 0, 10)
  kit.cone(g, COPPER, 0.035, 0.34, 0.16, 0.52, 0, 8)
  for (const s of [-1, 1]) {
    const t = kit.group(g, -0.4, 0, s * 0.135); kit.box(t, BRICK, 0.2, 0.62, 0.2); for (const h of [0.2, 0.42, 0.6]) kit.box(t, TRIM, 0.21, 0.016, 0.21, 0, h, 0)
    for (const u of [-0.095, 0.095]) for (const v of [-0.095, 0.095]) { kit.box(t, BRICK, 0.035, 0.66, 0.035, u, 0, v); kit.cone(t, COPPER, 0.028, 0.1, u, 0.66, v, 6) }
    for (const h of [0.25, 0.46]) for (const q of [-0.04, 0.04]) { kit.box(t, DARK, 0.03, 0.12, 0.012, q, h, s * 0.102); kit.box(t, DARK, 0.012, 0.12, 0.03, -0.102, h, q) }
    kit.disk(t, COPPER, 0.13, 0.05, 0, 0.62, 0, 0.095, 8); kit.cone(t, COPPER, 0.095, 0.5, 0, 0.67, 0, 8); kit.rod(t, '#e2b04a', [0, 1.14, 0], [0, 1.24, 0], 0.007); kit.box(t, '#e2b04a', 0.05, 0.01, 0.01, 0, 1.2, 0)
  }
  kit.box(g, BRICK, 0.1, 0.42, 0.1, -0.44, 0, 0); kit.disk(g, '#5d7fa8', 0.036, 0.015, -0.49, 0.28, 0, 0.036, 14).rotation.z = Math.PI / 2; kit.box(g, '#4a2f28', 0.012, 0.12, 0.06, -0.492, 0, 0)
  return g
}
/** The pink castle on its hill, .95 long, with a round tower at each end. */
export function castle(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), pink = '#e9a395', wing = (long: number, x: number, z: number, turn = 0) => { const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, pink, long, 0.3, 0.2); kit.cut(o, SLATE, [[-0.12, 0], [0.12, 0], [0.05, 0.09], [-0.05, 0.09]], long * 1.01, 0, 0.3, 0).rotation.y = Math.PI / 2; for (let i = 0; i < Math.round(long / 0.09); i++) for (const s of [-1, 1]) for (const h of [0.05, 0.14, 0.23]) kit.box(o, h > 0.2 ? kit.windowOff : kit.window, 0.028, 0.042, 0.008, -long / 2 + 0.05 + i * 0.09, h, s * 0.1); return o }
  wing(0.8, 0, 0); wing(0.4, -0.36, -0.24, Math.PI / 2)
  for (const x of [-0.42, 0.42]) { kit.disk(g, pink, 0.135, 0.37, x, 0, 0.02, 0.135, 18); kit.lathe(g, SLATE, [[0.15, 0], [0.145, 0.05], [0.09, 0.12], [0.04, 0.14], [0.035, 0.18], [0, 0.22]], x, 0.37, 0.02, 16); for (let i = 0; i < 7; i++) { const a = i * 0.52 - 1.55; for (const h of [0.08, 0.21]) { const w = kit.box(g, kit.window, 0.026, 0.05, 0.01, x + Math.sin(a) * 0.134, h, 0.02 + Math.cos(a) * 0.134); w.rotation.y = a } } }
  return g
}
/** The old university with Rudbeck's dome on the roof, and a sundial on top of that. */
export function gustavianum(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.box(g, '#f0dfc2', 0.4, 0.26, 0.22); kit.cut(g, '#6b5a50', [[-0.13, 0], [0.13, 0], [0, 0.12]], 0.42, 0, 0.26, 0).rotation.y = Math.PI / 2
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) for (const h of [0.04, 0.15]) kit.box(g, kit.window, 0.035, 0.06, 0.01, -0.15 + i * 0.075, h, s * 0.11)
  kit.disk(g, '#e8d3b0', 0.095, 0.13, 0, 0.3, 0, 0.095, 8); kit.lathe(g, COPPER, [[0.11, 0], [0.1, 0.05], [0.055, 0.1], [0.025, 0.12], [0.02, 0.15], [0, 0.17]], 0, 0.43, 0, 12); kit.ball(g, '#e2b04a', 0.035, 0, 0.62, 0)
  return g
}
/** One tower of student rooms: eight floors of windows on the south side. Returns where the windows are. */
export function dorm(kit: Kit, p: T.Object3D, wall = '#d9cdb8') {
  const g = kit.group(p), W = 0.56, H = 1.22; kit.box(g, wall, W, H, 0.34); kit.box(g, '#8b8f94', W + 0.03, 0.05, 0.37, 0, H, 0); kit.box(g, '#a4562f', 0.2, 0.1, 0.18, 0.08, H + 0.05, -0.02); kit.box(g, '#6d7480', W * 0.3, 0.13, 0.02, 0, 0, 0.17); for (let f = 0; f < 6; f++) { kit.box(g, '#b9ab93', W + 0.01, 0.012, 0.35, 0, 0.19 + f * 0.175, 0); for (const x of [-0.18, 0, 0.18]) kit.box(g, kit.windowOff, 0.09, 0.09, 0.01, x, 0.215 + f * 0.175, -0.17) }
  return Array.from({ length: 18 }, (_, i): [number, number] => [-0.18 + (i % 3) * 0.18, 0.26 + Math.floor(i / 3) * 0.175])
}
/** Wood stacked for the last of April, with a fire that moves. `h` is about as high as the flames. */
export function bonfire(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h = 0.4) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#5a4c40', 0.5, 0.03, 0, -0.01, 0, 0.46, 12); for (let i = 0; i < 9; i++) { const a = i * 0.7; kit.rod(g, ['#6b4a35', '#54392a', '#7d5a40'][i % 3], [Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36], [-Math.cos(a) * 0.06, 0.62, -Math.sin(a) * 0.06], 0.045) }
  const fire = kit.live(g, 0, 0.12, 0), hot = kit.lit('#ff8a2a'), core = kit.lit('#ffd65a'); for (let i = 0; i < 5; i++) { const a = i * 1.257; kit.cone(fire, hot, 0.15, 0.62 + 0.2 * dice(i, 3), Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17, 6) } kit.cone(fire, hot, 0.2, 1.05, 0, 0, 0, 7); for (let i = 0; i < 3; i++) kit.cone(fire, core, 0.1, 0.55, Math.cos(i * 2.1) * 0.13, 0.02, Math.sin(i * 2.1) * 0.13 + 0.12, 6)
  kit.halo(g, '#ff9a3c', 3.2, 0, 0.6, 0, { strength: 0.75 })
  return { fire, burn(t: number) { fire.scale.set(1 + 0.08 * Math.sin(t * 9 + x), 1 + 0.16 * Math.sin(t * 11 + x * 3) + 0.08 * Math.sin(t * 17), 1 + 0.08 * Math.cos(t * 8 + z)); fire.rotation.y = 0.3 * Math.sin(t * 2 + x) } }
}
/** Birch at the end of April: a white trunk and a green mist. */
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.045, 0.62, 0, 0, 0, 0.025, 5); kit.ball(g, ['#b9cf6a', '#c6d87c', '#a9c25c'][i % 3], 0.21, 0, 0.74, 0, 0.33); kit.ball(g, '#c6d87c', 0.13, 0.12, 0.58, 0.05, 0.18)
}
/** A lime tree of an avenue, clipped, in its first leaf. */
export function lime(kit: Kit, p: T.Object3D, x: number, z: number, y = 0, h = 0.32) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#6b5a4a', 0.06, 0.5, 0, 0, 0, 0.045, 5); kit.ball(g, '#a4c45a', 0.27, 0, 0.72, 0, 0.3) }
/** White stone church of the plain, with a tall black spire. Looks along +x to the choir. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y = 0, i = 0) {
  const g = kit.group(p, x, y, z), wall = i % 3 === 1 ? '#c9b7a4' : '#f3ede0'; kit.box(g, wall, 0.38, 0.17, 0.2, 0.08, 0, 0); kit.cut(g, i % 2 ? '#8b4a3a' : DARK, [[-0.12, 0], [0.12, 0], [0, 0.16]], 0.4, 0.08, 0.17, 0).rotation.y = Math.PI / 2
  kit.box(g, wall, 0.15, 0.32, 0.15, -0.16, 0, 0); kit.cone(g, DARK, 0.115, 0.42, -0.16, 0.32, 0, 4).rotation.y = Math.PI / 4; for (const s of [-1, 1]) { for (const u of [0, 0.12, 0.2]) kit.box(g, kit.window, 0.035, 0.08, 0.008, u, 0.05, s * 0.1); kit.box(g, DARK, 0.035, 0.06, 0.008, -0.16, 0.22, s * 0.076) }
  return g
}
/** The manor of an ironworks: plaster, a hipped roof, chimneys, and a wing on either side. Faces +z. */
export function manor(kit: Kit, p: T.Object3D, wall = '#efcf83') {
  const g = kit.group(p), roof = (w: number, d: number, h: number, up: number, x = 0) => { const r = kit.cone(g, SLATE, 1, up, x, h, 0, 4); r.geometry.rotateY(Math.PI / 4); r.scale.set(w * 0.75, 1, d * 0.75) }
  kit.box(g, wall, 0.7, 0.3, 0.28); roof(0.7, 0.28, 0.3, 0.17); kit.box(g, wall, 0.2, 0.33, 0.34); kit.cut(g, '#fbf6ea', [[-0.12, 0], [0.12, 0], [0, 0.08]], 0.35, 0, 0.33, 0)
  for (const s of [-1, 1]) { kit.box(g, '#9c5a48', 0.05, 0.16, 0.05, s * 0.18, 0.36, 0); kit.box(g, wall, 0.2, 0.17, 0.22, s * 0.52, 0, 0.1); const r = kit.cone(g, SLATE, 1, 0.1, s * 0.52, 0.17, 0.1, 4); r.geometry.rotateY(Math.PI / 4); r.scale.set(0.155, 1, 0.17); for (const z of [-1, 1]) for (const u of [-0.29, -0.2, 0.2, 0.29]) for (const h of [0.05, 0.18]) kit.box(g, kit.window, 0.036, 0.07, 0.01, u, h, z * 0.141); for (const u of [-0.05, 0.05]) kit.box(g, kit.window, 0.034, 0.06, 0.01, s * 0.52 + u, 0.05, 0.211); kit.box(g, kit.window, 0.036, 0.07, 0.01, s * 0.06, 0.18, 0.171) }
  kit.box(g, '#fbf6ea', 0.07, 0.13, 0.02, 0, 0, 0.17); kit.box(g, '#5a4030', 0.045, 0.11, 0.03, 0, 0, 0.17)
  return g
}
/** A ring that flies away and fades is a sound you can see. */
export const wave = (kit: Kit, p: T.Object3D, r: number, paint: Paint) => { const g = kit.live(p); kit.ring(g, paint, r, r * 0.09); return g }
/** Four rafts of foam plastic and planks, about .42 long, bow to +x. */
export function raft(kit: Kit, p: T.Object3D, kind: 'dinghy' | 'volcano' | 'car' | 'sauna') {
  const g = kit.live(p), crew = (n: number, xs: number[], z: number[], y: number, coat: string) => Array.from({ length: n }, (_, i) => { const o = kit.live(g, xs[i], y, z[i]); const f = figure(kit, o, 0, 0, 0, i * 2 + n, { size: 0.46, turn: Math.PI / 2, coat }); kit.ball(f, ['#e0532f', '#f0c93a'][i % 2], 0.1, 0, 0.465, 0, 0.085); kit.rod(f, '#d9b98a', [0.12, 0.42, 0.1], [0.12, 0.02, 0.34], 0.014); const b = kit.box(f, '#c23b2a', 0.06, 0.12, 0.02, 0.12, -0.04, 0.34); b.rotation.x = 0.6; return o })
  if (kind === 'dinghy') { const r = kit.mesh(g, new T.TorusGeometry(0.12, 0.045, 8, 20), '#f0b429', 0, 0.03, 0); r.rotation.x = Math.PI / 2; r.scale.set(1.45, 1, 1); kit.disk(g, '#c98a1c', 0.12, 0.02, 0, 0, 0, 0.12, 16).scale.x = 1.45; return Object.assign(g, { crew: crew(2, [-0.07, 0.07], [0, 0], -0.03, '#8c98a8'), puff: undefined as T.Object3D | undefined }) }
  kit.box(g, '#e9dfc8', 0.46, 0.05, 0.27, 0, -0.01, 0); for (let i = 0; i < 5; i++) kit.box(g, '#c39a63', 0.06, 0.012, 0.29, -0.18 + i * 0.09, 0.038, 0)
  const puff = kit.live(g)
  if (kind === 'volcano') { kit.cone(g, '#6b4a3f', 0.13, 0.27, -0.06, 0.04, 0, 9); kit.disk(g, '#6b4a3f', 0.135, 0.2, -0.06, 0.04, 0, 0.055, 9); kit.disk(g, '#ff7a2a', 0.053, 0.012, -0.06, 0.235, 0, 0.05, 9); for (const a of [0.4, 2.1, 3.9, 5.2]) kit.rod(g, '#ff7a2a', [-0.06 + Math.cos(a) * 0.05, 0.24, Math.sin(a) * 0.05], [-0.06 + Math.cos(a) * 0.11, 0.1, Math.sin(a) * 0.11], 0.013); puff.position.set(-0.06, 0.3, 0); for (const [x, y, r] of [[0, 0, 0.05], [0.04, 0.07, 0.06], [-0.03, 0.14, 0.075]]) kit.ball(puff, y ? '#8d8580' : '#ff9a3c', r, x, y, 0); return Object.assign(g, { crew: crew(2, [0.14, 0.14], [-0.07, 0.07], 0.03, '#2f8f8a'), puff }) }
  if (kind === 'car') { kit.box(g, '#4f9fd0', 0.38, 0.1, 0.23, 0, 0.05, 0); kit.box(g, '#4f9fd0', 0.05, 0.1, 0.23, -0.1, 0.15, 0); kit.box(g, '#bfe4f2', 0.012, 0.08, 0.2, 0.09, 0.15, 0).rotation.z = 0.35; for (const x of [-0.12, 0.13]) for (const s of [-1, 1]) { const w = kit.disk(g, '#22202b', 0.055, 0.03, x, 0.07, s * 0.115 - 0.015, 0.055, 12); w.rotation.x = Math.PI / 2; kit.ball(g, '#e8e6e0', 0.02, x, 0.07, s * 0.132, 0.02, 0.01) } for (const s of [-1, 1]) kit.ball(g, '#ffe98a', 0.026, 0.19, 0.11, s * 0.07); puff.visible = false; return Object.assign(g, { crew: crew(2, [-0.02, -0.02], [-0.06, 0.06], 0.06, '#c9503f'), puff }) }
  kit.box(g, '#b8854f', 0.24, 0.2, 0.21, -0.07, 0.04, 0); for (const y of [0.09, 0.14, 0.19]) kit.box(g, '#8f6238', 0.246, 0.008, 0.216, -0.07, y, 0); kit.cut(g, '#5b5560', [[-0.13, 0], [0.13, 0], [0, 0.09]], 0.27, -0.07, 0.24, 0).rotation.y = Math.PI / 2; kit.box(g, '#6b4326', 0.01, 0.14, 0.08, 0.055, 0.05, 0.03); kit.box(g, kit.window, 0.07, 0.06, 0.01, -0.07, 0.12, 0.108); kit.disk(g, '#3a3a40', 0.018, 0.16, -0.13, 0.26, -0.05, 0.018, 8); puff.position.set(-0.13, 0.45, -0.05); for (const [x, y, r] of [[0, 0, 0.035], [-0.04, 0.06, 0.05], [-0.09, 0.13, 0.06]]) kit.ball(puff, '#eef1f2', r, x, y, 0)
  return Object.assign(g, { crew: crew(2, [0.13, 0.13], [-0.07, 0.07], 0.03, '#f3c6ac'), puff })
}
/** An L in a ring: the mark of Lövsta. Upright, `r` is the ring. */
export function hoopL(kit: Kit, p: T.Object3D, paint: Paint, r: number, x = 0, y = 0, z = 0) { const g = kit.group(p, x, y, z); kit.ring(g, paint, r, r * 0.13); kit.box(g, paint, r * 0.2, r * 1.02, r * 0.2, -r * 0.26, -r * 0.5, 0); kit.box(g, paint, r * 0.68, r * 0.2, r * 0.2, r * 0.02, -r * 0.5, 0); return g }
/** Örskär, furthest out. */
export function lighthouse(kit: Kit, p: T.Object3D, x: number, y: number, z: number) { const g = kit.group(p, x, y, z); kit.disk(g, '#f6f3ea', 0.075, 0.44, 0, 0, 0, 0.055, 14); kit.disk(g, '#2b2f38', 0.075, 0.02, 0, 0.44, 0, 0.075, 14); kit.disk(g, kit.glow('#ffe9a0', '#d8e6ea'), 0.04, 0.07, 0, 0.46, 0, 0.04, 10); kit.lathe(g, '#2b2f38', [[0.055, 0], [0.04, 0.04], [0, 0.06]], 0, 0.53, 0, 10); return g }
/** The State's road ferries are yellow, wherever a road goes on across the water. */
export const roadFerry = (kit: Kit, p: T.Object3D) => ships.roadFerry(kit, kit.live(p), 0.66)

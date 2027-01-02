// What stands and moves in Åre: the red carriages, the dark wooden stations, the old church, the frozen fall, the wheel, and people on skis.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { doll, limb } from '../../shared'
import { cableCar } from '@/locations/norway/air'

type P = T.Object3D
export const SNOW = '#f6f8fc', BROWN = '#4a342b', RED = '#d6262c', STONE = '#8f8c8f'
export const COATS = ['#d8402f', '#2f6fae', '#f0b428', '#3f9a7a', '#8a4aa8', '#f07a2e', '#5fb0d8', '#e0679a', '#f4f1ea', '#23304a']

/** Somebody on skis, in one piece, so that a full slope stays cheap. Faces +z, leans into it. */
export function rider(kit: Kit, p: P, i: number, size = 0.45) {
  const g = kit.live(p), c = COATS[i % 10], t = ['#23304a', '#2b2b36', '#5a5f70', '#d8402f'][(i * 3) % 4], h = ['#f4f1ea', '#23262f', '#f0b428', '#d8402f', '#5fb0d8'][(i * 7) % 5]; g.scale.setScalar(size)
  for (const s of [-1, 1]) { kit.box(g, ['#f0b428', '#d8402f', '#3f6fc0', '#23262f'][i % 4], 0.045, 0.016, 0.6, s * 0.055, 0, 0.02); kit.box(g, '#23262f', 0.06, 0.06, 0.12, s * 0.055, 0.014, 0); kit.rod(g, t, [s * 0.055, 0.06, 0.0], [s * 0.05, 0.13, 0.07], 0.036); kit.rod(g, t, [s * 0.05, 0.13, 0.07], [s * 0.045, 0.21, -0.01], 0.04) ; kit.rod(g, c, [s * 0.09, 0.35, 0.05], [s * 0.15, 0.25, 0.14], 0.029); kit.rod(g, '#8b93a8', [s * 0.15, 0.25, 0.16], [s * 0.19, 0.04, -0.12], 0.007) }
  const b = kit.group(g, 0, 0.19, -0.02); b.rotation.x = 0.35; kit.lathe(b, c, [[0, 0], [0.1, 0], [0.1, 0.09], [0.078, 0.19], [0, 0.22]], 0, 0, 0, 10)
  kit.ball(g, '#f0c09a', 0.085, 0, 0.455, 0.075); kit.ball(g, h, 0.094, 0, 0.475, 0.058, 0.084); kit.box(g, '#23262f', 0.13, 0.04, 0.03, 0, 0.455, 0.145); return g
}

/** A carriage of Bergbanan: red with a white roof, and an open platform at each end where most people want to stand. Points along +x, uphill. */
export function carriage(kit: Kit, p: P) {
  const g = kit.live(p), L = 0.78, W = 0.25
  kit.box(g, '#33302f', L * 0.9, 0.04, W * 0.6, 0, 0.02, 0); kit.box(g, RED, L * 0.62, 0.25, W, 0, 0.055, 0); kit.box(g, RED, L, 0.09, W, 0, 0.055, 0)
  for (const s of [-1, 1]) { for (const x of [-0.16, 0, 0.16]) kit.box(g, kit.window, 0.1, 0.09, 0.012, x, 0.18, (s * W) / 2); kit.box(g, '#a81d22', L * 0.62, 0.012, 0.006, 0, 0.145, s * (W / 2 + 0.002)); for (const e of [-1, 1]) kit.rod(g, RED, [e * L * 0.485, 0.1, s * W * 0.46], [e * L * 0.485, 0.31, s * W * 0.46], 0.009) ; kit.box(g, '#f0c42a', 0.006, 0.035, W * 0.6, s * (L / 2 + 0.002), 0.085, 0) }
  kit.box(g, '#f4f6fa', L * 1.03, 0.035, W * 1.12, 0, 0.305, 0); kit.box(g, SNOW, L * 0.98, 0.025, W * 1.0, 0, 0.34, 0)
  return g
}
/** The lower station: dark wood, white frames, a clock high up in a steep gable. The door faces +z. */
export function valley(kit: Kit, p: P) {
  const g = kit.group(p), W = 0.56, a = W / 2; kit.box(g, STONE, 0.6, 0.05, 0.72, 0, -0.02, 0); kit.cut(g, BROWN, [[-a, 0], [a, 0], [a, 0.27], [0, 0.72], [-a, 0.27]], 0.66, 0, 0.03, 0)
  for (const s of [-1, 1]) { const r = kit.box(g, SNOW, 0.6, 0.045, 0.78, s * 0.15, 0.495, 0); r.rotation.z = -s * 1.015; r.position.y = 0.51; const e = kit.box(g, '#ffffff', 0.6, 0.03, 0.02, s * 0.15, 0.485, 0.4); e.rotation.z = -s * 1.015 }
  kit.disk(g, '#ffffff', 0.055, 0.02, 0, 0.56, 0.33, 0.055, 16).rotation.x = Math.PI / 2; for (const [l, r] of [[0.04, 0.6], [0.028, -1.6]]) kit.box(g, '#23262f', 0.008, l, 0.008, 0, 0.56, 0.352).rotation.z = r
  for (const [x, y, w, h] of [[0, 0.36, 0.13, 0.09], [0, 0.12, 0.2, 0.12]]) { kit.box(g, '#ffffff', w + 0.03, h + 0.03, 0.02, x, y - 0.015, 0.33); kit.box(g, kit.window, w, h, 0.03, x, y, 0.33) } for (const x of [-0.19, 0.19]) kit.box(g, '#6a4a3a', 0.08, 0.17, 0.03, x, 0.03, 0.33); kit.rod(g, '#ffffff', [0, 0.72, 0.38], [0, 0.84, 0.38], 0.009)
  for (const s of [-1, 1]) for (const z of [-0.15, 0.12]) { kit.box(g, '#ffffff', 0.02, 0.12, 0.12, s * a, 0.115, z); kit.box(g, kit.window, 0.03, 0.09, 0.09, s * a, 0.13, z) } return g
}
/** Dark wood, long, with rows of white frames: how they build hotels on this slope. The front faces +z. */
export function lodge(kit: Kit, p: P, w: number, h: number, d: number, wall = BROWN, floors = 2, trim = '#f4f1ea') {
  const g = kit.group(p), pitch = 0.3; kit.box(g, STONE, w + 0.03, 0.22, d + 0.03, 0, -0.2, 0); const b = kit.cut(g, wall, [[-d / 2, 0], [d / 2, 0], [d / 2, h], [0, h + d * pitch], [-d / 2, h]], w); b.rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const r = kit.box(g, SNOW, w + 0.1, 0.05, d * 0.5 * 1.16 + 0.05, 0, h + d * pitch * 0.5 - 0.02, s * d * 0.265); r.rotation.x = s * Math.atan(pitch * 2) }
  const n = Math.round(w / 0.2); for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = ((i + 0.5) / n - 0.5) * w * 0.94, y = (h / floors) * (f + 0.3); kit.box(g, trim, 0.1, 0.12, 0.02, x, y - 0.015, (s * d) / 2); kit.box(g, kit.window, 0.075, 0.09, 0.032, x, y, (s * d) / 2) }
  if (floors > 1) kit.box(g, trim, w, 0.012, 0.09, 0, h / floors, d / 2 + 0.04); return g
}
/** The big white hotel of 1912, with its two towers. */
export function grand(kit: Kit, p: P) {
  const g = kit.group(p), W = '#f3efe6'; lodge(kit, g, 1.2, 0.5, 0.4, W, 3, '#cdbf9f'); for (const s of [-1, 1]) { const t = kit.group(g, s * 0.44, 0, 0.13); kit.box(t, W, 0.28, 0.66, 0.32); kit.box(t, SNOW, 0.32, 0.03, 0.36, 0, 0.66, 0); const c = kit.cone(t, '#6b5a55', 0.24, 0.24, 0, 0.68, 0, 4); c.rotation.y = Math.PI / 4; kit.cone(t, SNOW, 0.15, 0.15, 0, 0.775, 0, 4).rotation.y = Math.PI / 4; for (let f = 0; f < 3; f++) for (const x of [-0.06, 0.06]) kit.box(t, kit.window, 0.06, 0.1, 0.03, x, 0.08 + f * 0.2, 0.16) } return g
}

/** Åre old church, along x with the choir in the east: grey stone, a steep roof, and a door in the south that we have opened. */
export function church(kit: Kit, p: P) {
  const g = kit.group(p), S = '#a29d98', D = 0.44, H = 0.32, roof = (w: number, d: number, h: number, up: number, x: number) => { kit.cut(g, S, [[-d / 2, 0], [d / 2, 0], [d / 2, h], [0, h + up], [-d / 2, h]], w, x, 0, 0).rotation.y = Math.PI / 2; const a = Math.atan2(up, d / 2), l = Math.hypot(up, d / 2) + 0.05; for (const s of [-1, 1]) { const r = kit.box(g, '#5a4e4a', w + 0.05, 0.03, l, x, h + up / 2 - 0.015, s * (d / 4 + 0.01)); r.rotation.x = s * a; const q = kit.box(g, SNOW, w + 0.02, 0.028, l * 0.9, x, h + up / 2 + 0.012, s * (d / 4 + 0.0)); q.rotation.x = s * a } }
  roof(1.15, D, H, 0.36, 0); roof(0.32, 0.33, 0.27, 0.27, 0.7); roof(0.24, 0.27, 0.2, 0.2, -0.68)
  for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, x = -0.54 + 1.08 * dice(i, 1), y = 0.03 + 0.25 * dice(i, 2); if (s > 0 && Math.abs(x + 0.2) < 0.13) continue; kit.box(g, ['#8b8783', '#b6b1ab', '#7d7a78'][i % 3], 0.07 + 0.04 * dice(i, 3), 0.035, 0.012 + 0.0025 * (i % 3), x, y, s * D * 0.5) }
  for (const x of [0.12, 0.38]) for (const s of [-1, 1]) { kit.box(g, '#f4f1ea', 0.11, 0.2, 0.02, x, 0.09, (s * D) / 2); kit.box(g, kit.window, 0.08, 0.17, 0.03, x, 0.105, (s * D) / 2) }
  // The open door, and the light from inside.
  kit.box(g, '#6f6b69', 0.22, 0.27, 0.03, -0.2, 0, D / 2); kit.box(g, kit.lit('#7a4a24'), 0.17, 0.235, 0.035, -0.2, 0.005, D / 2 + 0.002); for (const s of [-1, 1]) { const d = kit.box(g, '#5a3a28', 0.09, 0.235, 0.015, -0.2 + s * 0.125, 0.005, D / 2 + 0.045); d.rotation.y = s * -1.0 } return g
}
/** The bell tower from the 1750s: eight sides of dark red boards on a stone foot, open at the top, under an onion. */
export function belfry(kit: Kit, p: P) {
  const g = kit.group(p), W = '#5e3a30', o = (c: string, a: number, b: number, h: number, y: number) => kit.disk(g, c, a, h, 0, y, 0, b, 8); o('#a29d98', 0.27, 0.26, 0.13, -0.03); o(W, 0.25, 0.2, 0.42, 0.1); o('#4a332d', 0.31, 0.26, 0.05, 0.5); o(W, 0.24, 0.24, 0.09, 0.55); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; kit.rod(g, W, [Math.cos(a) * 0.22, 0.62, Math.sin(a) * 0.22], [Math.cos(a) * 0.22, 0.84, Math.sin(a) * 0.22], 0.018) } o(W, 0.24, 0.24, 0.05, 0.82)
  kit.lathe(g, '#4a4040', [[0.36, 0.86], [0.27, 0.95], [0.15, 1.03], [0.1, 1.09], [0.14, 1.16], [0.12, 1.25], [0.045, 1.34], [0.018, 1.45], [0, 1.52]], 0, 0, 0, 8); kit.lathe(g, SNOW, [[0.35, 0.875], [0.265, 0.968], [0.17, 1.03]], 0, 0.004, 0, 8); kit.rod(g, '#e2b04a', [0, 1.5, 0], [0, 1.64, 0], 0.007); kit.box(g, '#e2b04a', 0.07, 0.01, 0.01, 0, 1.59, 0); const bell = kit.live(g, 0, 0.83, 0); kit.lathe(bell, '#b98a3e', [[0.1, -0.17], [0.075, -0.12], [0.055, -0.04], [0, -0.02]], 0, 0, 0, 12); kit.ball(bell, '#6b4a2a', 0.018, 0, -0.17, 0); return { g, bell }
}
/** A Carolean soldier's hat: a round crown, and a brim turned up on three sides. */
export function tricorn(kit: Kit, p: P, c = '#26242c') { const g = kit.live(p); kit.ball(g, c, 0.088, 0, 0.005, -0.004, 0.068); kit.disk(g, c, 0.12, 0.012, 0, -0.012, 0); for (let i = 0; i < 3; i++) { const a = Math.PI + (i / 3) * TAU, b = kit.box(g, c, 0.2, 0.06, 0.012, Math.sin(a) * 0.082, -0.01, Math.cos(a) * 0.082); b.rotation.set(0.35, a, 0, 'YXZ'); const e = kit.box(g, '#d9b45a', 0.2, 0.008, 0.014, Math.sin(a) * 0.1, 0.045, Math.cos(a) * 0.1); e.rotation.y = a } return g }
/** Saint Olav on his seat, .5 high: worn wood that was once blue and green, a beard, an orb in his left hand. */
export function saint(kit: Kit, p: P) {
  const g = kit.live(p), B = '#4d6f86', G = '#5f7a5a', S = '#b98f68', W = '#8a5a3c'; kit.box(g, W, 0.26, 0.03, 0.22, 0, 0, 0.02); kit.box(g, W, 0.2, 0.17, 0.12, 0, 0.03, -0.04); kit.lathe(g, G, [[0.105, 0], [0.09, 0.1], [0.1, 0.16], [0, 0.17]], 0, 0.03, 0.055, 10); for (const s of [-1, 1]) { kit.ball(g, G, 0.045, s * 0.05, 0.185, 0.09, 0.04, 0.06); kit.box(g, '#5a3a2a', 0.045, 0.03, 0.07, s * 0.045, 0.03, 0.15) } kit.lathe(g, B, [[0.1, 0], [0.088, 0.1], [0.07, 0.18], [0, 0.21]], 0, 0.17, -0.01, 10); kit.box(g, '#8a5a3c', 0.18, 0.02, 0.17, 0, 0.22, -0.01)
  kit.rod(g, B, [-0.085, 0.34, 0], [-0.1, 0.24, 0.07], 0.028); kit.rod(g, B, [0.085, 0.34, 0], [0.09, 0.25, 0.09], 0.028); kit.ball(g, S, 0.025, -0.1, 0.23, 0.085); kit.ball(g, '#c9a24a', 0.038, 0.085, 0.275, 0.115); kit.ball(g, S, 0.078, 0, 0.445, 0); kit.ball(g, '#5e3f2c', 0.06, 0, 0.405, 0.035, 0.055, 0.045); kit.ball(g, '#5e3f2c', 0.082, 0, 0.45, -0.024, 0.075); for (const s of [-1, 1]) kit.ball(g, '#241d2b', 0.009, s * 0.028, 0.46, 0.072); return g
}

/** The café on the summit, and the mast: whatever the wind has left of them. The door faces +z. */
export function summit(kit: Kit, p: P) {
  const g = kit.group(p), hut = kit.group(g, -0.12, 0, -0.1); kit.house(hut, '#8a4436', 0, 0, { w: 0.42, d: 0.56, h: 0.24, turn: 0, roof: SNOW, trim: '#fff8ec', chimney: false, pitch: 0.42 }); kit.box(hut, '#9c5a48', 0.07, 0.2, 0.07, 0.1, 0.32, -0.12)
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; kit.ball(hut, i % 3 ? '#ffffff' : '#e6eef8', 0.05 + 0.035 * dice(i, 1), s * (0.2 + 0.02 * dice(i, 2)), 0.03 + 0.2 * dice(i, 3), -0.28 + 0.5 * dice(i, 4), 0.045) } for (let i = 0; i < 9; i++) kit.ball(hut, '#ffffff', 0.07, -0.16 + 0.04 * i, 0.1 + 0.2 * dice(i, 6), -0.3, 0.06)
  const m = kit.group(g, 0.42, 0, -0.35); for (let i = 0; i < 12; i++) { const r = 0.085 - i * 0.0045; kit.ball(m, i % 3 ? '#ffffff' : '#dfe9f6', r, 0.012 * (i % 2), 0.05 + i * 0.085, 0, 0.065) } kit.rod(m, '#d8402f', [0, 1, 0], [0, 1.18, 0], 0.012); kit.ball(m, kit.lit('#ff4a34'), 0.022, 0, 1.19, 0); kit.halo(m, '#ff4a34', 0.6, 0, 1.19, 0, { strength: 0.8 }); for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; kit.rod(m, '#ffffff', [0, 0.85, 0], [Math.cos(a) * 0.34, -0.02, Math.sin(a) * 0.3], 0.009) }
  return g
}
/** The top station of the cable car: grey concrete, wide open towards the valley. */
export function crest(kit: Kit, p: P) { const g = kit.group(p), C = '#8d939d'; for (const s of [-1, 1]) kit.box(g, C, 0.13, 0.62, 0.55, s * 0.29, -0.1, -0.05); kit.box(g, C, 0.78, 0.13, 0.66, 0, 0.52, -0.05); kit.box(g, SNOW, 0.82, 0.05, 0.7, 0, 0.65, -0.05); kit.box(g, '#59617a', 0.46, 0.5, 0.05, 0, -0.05, -0.3); kit.box(g, C, 0.95, 0.09, 0.4, 0.45, -0.05, -0.12); kit.box(g, C, 0.5, 0.28, 0.42, 0.62, 0.0, -0.12); kit.box(g, kit.window, 0.44, 0.1, 0.436, 0.62, 0.1, -0.115); kit.box(g, SNOW, 0.54, 0.05, 0.46, 0.62, 0.28, -0.12); return g }
export function base(kit: Kit, p: P) { const g = kit.group(p), C = '#7f8792'; kit.box(g, C, 0.72, 0.4, 0.42, 0, -0.03, 0.16); kit.box(g, kit.window, 0.62, 0.1, 0.43, 0, 0.2, 0.16); for (const s of [-1, 1]) kit.box(g, C, 0.12, 0.62, 0.45, s * 0.26, -0.03, -0.2); kit.box(g, C, 0.72, 0.1, 0.95, 0, 0.58, 0.02); kit.box(g, SNOW, 0.76, 0.05, 0.99, 0, 0.68, 0.02); return g }
/** The big red cabin of the cable car. It hangs from its middle. */
export const cabin = (kit: Kit, p: P) => cableCar(kit, kit.live(p), 'are')
export function gondola(kit: Kit, p: P, c: string) { const g = kit.live(p); kit.rod(g, '#4b525e', [0, 0.01, 0], [0, -0.1, 0], 0.008); kit.box(g, '#20242b', 0.13, 0.13, 0.13, 0, -0.23, 0); kit.box(g, c, 0.135, 0.018, 0.135, 0, -0.2, 0); kit.box(g, '#2f3b4c', 0.135, 0.06, 0.135, 0, -0.18, 0); return g }
export function chair(kit: Kit, p: P, i: number) {
  const g = kit.live(p); kit.rod(g, '#4b525e', [0, 0.01, 0], [0, -0.2, -0.03], 0.007); kit.box(g, '#4b525e', 0.22, 0.012, 0.06, 0, -0.21, 0); kit.box(g, '#4b525e', 0.22, 0.07, 0.01, 0, -0.2, -0.03)
  const up = (g.userData.riders = kit.live(g)); for (let k = 0; k < 2; k++) if (dice(i, k) > 0.3) { const d = kit.group(up, k ? 0.055 : -0.055, -0.21, 0); d.scale.setScalar(0.36); const c = COATS[(i * 3 + k) % 10]; kit.lathe(d, c, [[0, 0], [0.1, 0], [0.08, 0.18], [0, 0.22]], 0, 0.03, 0, 8); kit.ball(d, '#f0c09a', 0.085, 0, 0.31, 0.01); kit.ball(d, COATS[(i + k * 5 + 2) % 10], 0.095, 0, 0.335, -0.015); kit.box(d, '#2b2b36', 0.15, 0.06, 0.16, 0, 0.02, 0.1); for (const s of [-1, 1]) { kit.box(d, '#2b2b36', 0.05, 0.17, 0.05, s * 0.045, -0.15, 0.16); kit.box(d, '#f0b428', 0.04, 0.015, 0.5, s * 0.045, -0.17, 0.2) } } return g
}

/** Tännforsen: a shelf of dark rock with a hollow behind, and in front of it the ice. The foot is at y 0, the lip `H` up, and it looks towards +z. */
export const H = 1.63
export function fall(kit: Kit, p: P) {
  const g = kit.group(p), rock = (x: number, y: number, z: number, r: number, i: number, ry = r) => { const m = kit.mesh(g, new T.DodecahedronGeometry(1, 0), ['#4b4a55', '#5a5963', '#41404b', '#666570'][i % 4], x, y, z); m.scale.set(r, ry, r * 0.8); m.rotation.y = i * 1.3 }
  kit.box(g, '#34333e', 3.0, H, 0.1, 0, -0.1, -0.86); kit.box(g, '#4b4a55', 3.0, 0.24, 0.92, 0, H - 0.27, -0.42); kit.box(g, SNOW, 2.95, 0.05, 0.9, 0, H - 0.035, -0.43)
  for (let i = 0; i < 34; i++) { const s = i % 2 ? 1 : -1, k = dice(i, 1), y = 0.05 + (H - 0.1) * dice(i, 2), z = -0.65 + 1.15 * dice(i, 3) * (1.15 - y / H / 1.4); rock(s * (1.5 + 0.42 * k), y, z, 0.24 + 0.12 * dice(i, 4), i, 0.2); if (i % 3 === 0) kit.ball(g, SNOW, 0.22, s * (1.5 + 0.42 * k), y + 0.15, z, 0.06, 0.17) }
  for (let i = 0; i < 7; i++) rock(-1.05 + i * 0.34, -0.02, 0.52 + 0.16 * dice(i, 5), 0.12 + 0.07 * dice(i, 6), i, 0.1)
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) kit.ball(g, SNOW, 0.34, s * (1.55 + i * 0.16), H + 0.02, -0.7 + i * 0.4, 0.1, 0.3)
  // The ice hangs from the lip: thick columns, and hundreds of icicles.
  const ice = kit.live(g, 0, H, 0), inner = new T.MeshStandardMaterial({ color: '#7fd0d6', emissive: '#1fd6c4', emissiveIntensity: 0.12, roughness: 0.25, transparent: true, opacity: 0.8 }), I = ['#c4eaee', '#a6dde4', '#e4f6f7', '#8fd0da', '#d3f0f1']
  const stalk = (x: number, z: number, r: number, l: number, c: string | T.Material, seed: number) => { const o: [number, number][] = [[0, 0]]; for (let k = 0; k <= 5; k++) o.push([r * (k === 0 ? 1.1 : 1 - 0.13 * k + 0.26 * (dice(seed, k) - 0.5)), (-l * k) / 5]); const full = l > H * 0.9; o.push([full ? r * 0.9 : 0, full ? -l : -l * 1.12]); o.push([0, full ? -l : -l * 1.13]); kit.lathe(ice, c, o.map(([a, b]) => [Math.max(0, a), b] as [number, number]).reverse(), x, -0.002 * (I.indexOf(c as string) + 1), z, 7) }
  for (let i = 0; i < 13; i++) stalk(-1.2 + i * 0.2, 0.02 + 0.07 * dice(i, 8), 0.13 + 0.05 * dice(i, 9), i > 7 && i < 11 ? H * 0.4 : H * 1.0, i % 3 === 1 ? inner : I[i % 5], i)
  for (let i = 0; i < 70; i++) { const x = -1.3 + 2.6 * dice(i, 11), short = x > 0.3 && x < 0.95 ? 0.45 : 1; stalk(x, 0.13 + 0.09 * dice(i, 12), 0.028 + 0.035 * dice(i, 13), H * (0.15 + 0.55 * dice(i, 14) ** 2) * short, i % 5 === 2 ? inner : I[(i * 3) % 5], i + 40) }
  for (let i = 0; i < 16; i++) kit.ball(ice, SNOW, 0.13, -1.25 + i * 0.167, 0.02, 0.05 + 0.05 * dice(i, 15), 0.06, 0.13)
  // And what goes on behind it, or everywhere in summer.
  const water = kit.live(g), sheet = kit.water('#8fc6d4', '#f4fbfb'), foam: T.Group[] = []; kit.box(water, sheet, 2.55, H - 0.02, 0.07, 0, 0.0, 0.05); for (let i = 0; i < 22; i++) kit.box(water, i % 2 ? '#e9f6f7' : '#cfe9ee', 0.05 + 0.05 * dice(i, 1), H * (0.7 + 0.3 * dice(i, 2)), 0.05, -1.2 + i * 0.115, 0.02, 0.085); kit.area(water, kit.water('#2f7f9a', '#a9dbe4'), ([[-1.35, 0.1], [1.35, 0.1], [1.2, 1.1], [0.6, 1.75], [-0.4, 1.75], [-1.15, 1.1]] as P2[]), { y: 0.0, h: 0.05 }); for (let i = 0; i < 12; i++) { const f = kit.live(water, -1.2 + i * 0.22, 0.08, 0.2); kit.ball(f, '#f4fbfb', 0.13); foam.push(f) } water.visible = false
  return { g, ice, inner, water, foam }
}
/** A bicycle with somebody on it, and somebody else under it. Along +x, wheels on y 0. */
export function acrobats(kit: Kit, p: P) {
  const g = kit.live(p), wheels = [-0.17, 0.17].map((x) => { const w = kit.live(g, x, 0.12, 0); kit.ring(w, '#23262f', 0.115, 0.011); for (let i = 0; i < 3; i++) kit.rod(w, '#c9cdd4', [Math.cos(i * 1.05) * -0.11, Math.sin(i * 1.05) * -0.11, 0], [Math.cos(i * 1.05) * 0.11, Math.sin(i * 1.05) * 0.11, 0], 0.003); return w }), C = '#2f8f6a'
  for (const [a, b] of [[[-0.17, 0.12], [-0.02, 0.12]], [[-0.17, 0.12], [-0.06, 0.29]], [[-0.02, 0.12], [-0.06, 0.29]], [[-0.02, 0.12], [0.12, 0.29]], [[-0.06, 0.27], [0.12, 0.29]], [[0.17, 0.12], [0.11, 0.34]]] as [P2, P2][]) kit.rod(g, C, [a[0], a[1], 0], [b[0], b[1], 0], 0.01); kit.box(g, '#5a3a28', 0.09, 0.02, 0.045, -0.06, 0.3, 0); kit.rod(g, '#c9cdd4', [0.11, 0.34, -0.07], [0.11, 0.34, 0.07], 0.008)
  const man = kit.live(g, -0.06, 0.31, 0); kit.lathe(man, '#f4f1ea', [[0, 0], [0.085, 0], [0.08, 0.1], [0.065, 0.19], [0, 0.22]], 0, 0, 0, 10); man.rotation.z = -0.28; kit.ball(man, '#f0c09a', 0.075, 0.015, 0.285, 0); kit.ball(man, '#6d4630', 0.08, -0.005, 0.31, 0, 0.066); for (const s of [-1, 1]) { kit.rod(man, '#f4f1ea', [0.02, 0.17, s * 0.07], [0.15, 0.09, s * 0.06], 0.02); kit.ball(man, '#241d2b', 0.009, 0.085, 0.295, s * 0.028) }
  const legs = [-1, 1].map((s) => { const l = kit.live(g, -0.05, 0.31, s * 0.045); kit.rod(l, '#3a4660', [0, 0, 0], [0.09, -0.08, 0], 0.024); kit.rod(l, '#3a4660', [0.09, -0.08, 0], [0.03, -0.19, 0], 0.02); return l })
  const hang = kit.live(g, 0, 0.1, 0); for (const s of [-1, 1]) kit.rod(hang, '#c9b98a', [s * 0.12, 0, s * 0.03], [s * 0.09, -0.42, 0], 0.005); kit.rod(hang, '#8a6a4c', [-0.13, -0.42, 0], [0.13, -0.42, 0], 0.011); const mate = kit.live(hang, 0, -0.44, 0), d = doll(kit, mate, '#d8402f', { hair: '#e2c069', trousers: '#f4f1ea' }), arms = [-1, 1].map((s) => limb(kit, d, '#d8402f', s)); d.position.y = -0.31; d.scale.setScalar(0.62); arms.forEach((a) => (a.rotation.x = Math.PI)); d.rotation.y = 0.4
  return { g, wheels, legs, man, hang, mate, arms }
}

/** The big wheel at Fröå in its stone pit: `turn` it. The axle lies along z. */
export function mill(kit: Kit, p: P) {
  const g = kit.group(p), W = '#7a5a40', r = 0.74, wheel = kit.live(g, 0, 0.6, 0); for (const z of [-0.12, 0.12]) { kit.mesh(wheel, new T.TorusGeometry(r, 0.03, 5, 26), W, 0, 0, z); kit.mesh(wheel, new T.TorusGeometry(r - 0.12, 0.018, 5, 26), W, 0, 0, z); for (let i = 0; i < 4; i++) { const b = kit.box(wheel, '#8f6c4c', 2 * r, 0.04, 0.03, 0, 0, z), q = kit.group(wheel, 0, 0, z); wheel.remove(b); q.add(b); b.position.set(0, -0.02, 0); q.rotation.z = (i / 4) * Math.PI } }
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, b = kit.box(wheel, i % 2 ? '#8f6c4c' : W, 0.13, 0.018, 0.25, 0, 0, 0); b.position.set(Math.cos(a) * (r - 0.05), Math.sin(a) * (r - 0.05), 0); b.rotation.z = a + 0.5 } kit.rod(wheel, '#4b4a55', [0, 0, -0.26], [0, 0, 0.3], 0.045); kit.rod(wheel, '#4b4a55', [0, 0, 0.28], [0.17, 0, 0.28], 0.024)
  for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) kit.box(g, ['#8b8a90', '#9b9a9f', '#77767e'][i % 3], 0.3, 0.17, 0.13, -0.75 + (i % 6) * 0.3, i > 5 ? 0.12 : -0.05, s * 0.245 - (s > 0 ? -0.03 : 0.03)); kit.box(g, SNOW, 1.75, 0.04, 0.15, 0, 0.29, s * 0.275); kit.box(g, W, 0.12, 0.34, 0.09, 0, 0.27, s * 0.26) }
  kit.box(g, '#26313f', 1.5, 0.02, 0.36, 0, 0.0, 0); return Object.assign(wheel, { r })
}
/** The long grey barn by the mine, with a little lantern on its roof. Along x. */
export function barn(kit: Kit, p: P) { const g = lodge(kit, p, 1.15, 0.24, 0.42, '#8d857b', 1); kit.box(g, '#8d857b', 0.17, 0.17, 0.17, 0, 0.32, 0); kit.box(g, SNOW, 0.23, 0.05, 0.23, 0, 0.48, 0); return g }
export function deckchair(kit: Kit, p: P, c: string) { const g = kit.group(p), W = '#b98a52'; for (const s of [-1, 1]) { kit.rod(g, W, [s * 0.1, 0.02, 0.2], [s * 0.1, 0.33, -0.2], 0.012); kit.rod(g, W, [s * 0.1, 0.0, -0.13], [s * 0.1, 0.17, 0.16], 0.011) } const b = kit.box(g, c, 0.19, 0.016, 0.5, 0, 0.165, 0.0); b.rotation.x = 0.66; return g }

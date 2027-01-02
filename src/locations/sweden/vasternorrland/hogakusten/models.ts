// The things of the High Coast: two mountains with a part missing, a chapel, a lighthouse with a house for 21, and the animals that ate an island.
import * as T from 'three'
import { dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { patch } from '../../jamtland/models'
import { FALU, WHITE } from '../../shared'
import { pine, spruce } from './land'

type P = T.Object3D
const RED = ['#b9614b', '#c7745b', '#a75240', '#bd6a53'], MOSS = ['#6f9a55', '#8b9a5c', '#5f8a4a', '#b87a62'], GREY = '#a39a8f'
const tone = (l: string[], w: number) => l[Math.min(l.length - 1, Math.floor(w * l.length))]

/** Slåttdalsberget and its crack, which runs along z. `HALF` is half as wide as the crack, `TALL` as high as the walls. */
export const HALF = 0.165, TALL = 0.92, bend = (z: number) => 0.045 * Math.sin(z * 2.6)
export const gorgeHeight = (x: number, z: number) => {
  const u = Math.abs(x - bend(z)), side = 1 - ramp(Math.abs(x), 0.42, 1.12), end = 1 - ramp(Math.abs(z), 0.6, 1.12), y = TALL * side ** 0.8 * end ** 0.6 * (1 + 0.07 * Math.sin(x * 9 + z * 5) + 0.05 * Math.sin(z * 11))
  return u < HALF ? Math.min(y, 0.03) : y
}
export function gorge(kit: Kit, p: P) {
  patch(kit, p, 1.2, 0.055, gorgeHeight, (y, steep, w, x, z) => (Math.abs(x - bend(z)) < HALF - 0.02 && y < 0.06 ? tone(['#8f7a70', '#7d6b64', '#9c877c'], w) : steep > 1.3 ? tone(RED, w) : y > TALL * 0.75 ? tone(['#c98a74', '#b9806a', '#8f9560', '#d09a84'], w) : tone(MOSS, w)))
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, x = s * (0.36 + 0.62 * dice(i, 1)), z = (dice(i, 2) - 0.5) * 1.7, y = gorgeHeight(x, z); if (Math.hypot(x, z) < 1.05 && (z < 0.35 || Math.abs(x) > 0.6)) (y > TALL * 0.7 || i % 5 === 0 ? pine : spruce)(kit, p, x, z, 0.24 + 0.1 * dice(i, 3), y - 0.02, i) }
}

/** Skuleberget: a cap of forest that the waves never reached, and a cliff towards +z. */
export const TOP = 1.72, FOOT = 0.92, BROW = 0.45
export const skuleHeight = (x: number, z: number) => {
  const wall = part(z + 0.03 * Math.sin(x * 11) + 0.1 * x * x, BROW, FOOT), back = ramp(Math.hypot(x * 0.92, Math.min(0, z)), 0.42, 1.42)
  return Math.max(0, TOP * (1 - wall * 0.97) * (1 - back) + 0.05 * Math.sin(x * 7 + 1) * Math.sin(z * 9) * (1 - back))
}
/** How far out the cliff is at this height. */
export const face = (x: number, y: number) => lerp(FOOT, BROW, part(y, 0.04, TOP)) - 0.03 * Math.sin(x * 11) - 0.1 * x * x
export function skule(kit: Kit, p: P, trees = true) {
  patch(kit, p, 1.45, 0.075, skuleHeight, (y, steep, w) => (steep > 1.5 ? tone(RED, w) : y > TOP * 0.86 ? tone(['#5c8a48', '#6b9950'], w) : steep > 0.95 ? tone(['#b9806a', '#8b9058', '#6f9455', '#c28a72'], w) : tone(MOSS.slice(0, 3), w)))
  if (trees) for (let i = 0; i < 76; i++) { const a = i * 2.4, r = 1.3 * Math.sqrt((i + 0.5) / 76), x = Math.cos(a) * r, z = Math.sin(a) * r, y = skuleHeight(x, z); if (z < BROW - 0.06 - 0.1 * x * x && y > 0.1) spruce(kit, p, x, z, 0.23 + 0.09 * dice(i, 5), y - 0.025, i) }
}
/** The round cave with a ledge in front of it. */
export const CAVE = [0.06, 0.93] as const
export function cave(kit: Kit, p: P) {
  const [x, y] = CAVE, g = kit.group(p, x, y, face(x, y) + 0.05), arch = (r: number, k = 0.86): [number, number][] => [...Array.from({ length: 11 }, (_, i): [number, number] => [Math.cos((i / 10) * Math.PI) * r * 1.2, Math.sin((i / 10) * Math.PI) * r * k + 0.02]), [-r * 1.2, 0], [r * 1.2, 0]]
  kit.cut(g, '#c7745b', arch(0.215), 0.1, 0, 0, -0.03); kit.cut(g, '#6d3b30', arch(0.18), 0.02, 0, 0, 0.025); kit.cut(g, '#241618', arch(0.15), 0.02, 0, 0, 0.032)
  const ledge = kit.mesh(g, new T.CylinderGeometry(0.34, 0.24, 0.13, 9), '#b9614b', 0, -0.065, 0.03); ledge.scale.z = 0.5
  for (const [u, w] of [[-0.27, 0.05], [0.26, 0.06], [-0.22, 0.12]] as const) for (let i = 0; i < 5; i++) { const a = i * 1.26; kit.rod(g, i % 2 ? '#6fae4a' : '#5c9a40', [u, 0, w], [u + Math.cos(a) * 0.045, 0.045, w + Math.sin(a) * 0.03], 0.007) }
}

/** A picture on a wall: 1719, by a farmer who had seen fishermen more often than apostles. Faces +z. */
function mural(kit: Kit, p: P, w: number, h: number, seed: number) {
  kit.box(p, '#e9dcc0', w, h, 0.006); kit.box(p, '#4f7f9a', w, h * 0.13, 0.008, 0, 0, 0); kit.box(p, '#a8432f', w, h * 0.05, 0.009, 0, h * 0.95, 0); kit.box(p, '#5f8a4f', w, h * 0.05, 0.009, 0, h * 0.86, 0)
  const n = Math.max(2, Math.round(w / 0.085)); for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w, c = ['#b23c2c', '#2f5f8a', '#c9922f', '#4f7a45', '#7a3f5f'][(i + seed) % 5]; if ((i + seed) % 4 === 3) { kit.cut(p, '#7a4a2f', [[-0.032, 0.03], [0.032, 0.03], [0.022, 0.0], [-0.022, 0]], 0.012, x, h * 0.13, 0); kit.cut(p, '#f7f0de', [[-0.002, 0.03], [0.026, 0.035], [-0.002, 0.1]], 0.012, x, h * 0.13, 0) } else { kit.cut(p, c, [[-0.02, 0], [0.02, 0], [0.01, 0.07], [-0.01, 0.07]], 0.012, x, h * 0.13, 0); kit.ball(p, '#eec39c', 0.013, x, h * 0.13 + 0.083, 0.004, 0.014, 0.006); if (seed % 2) kit.ring(p, '#e2b04a', 0.017, 0.002, x, h * 0.13 + 0.085, 0.004) } }
}
/** The old chapel, .5 by .74, with the door towards +z. The roof comes off, in one piece. */
export function chapel(kit: Kit, p: P) {
  const W = 0.5, D = 0.74, H = 0.23, wood = '#7f3227', dark = '#5f261f', g = kit.group(p)
  kit.box(g, GREY, W + 0.02, 0.05, D + 0.02, 0, -0.045, 0); kit.box(g, '#a88460', W - 0.02, 0.012, D - 0.02)
  for (const s of [-1, 1]) { kit.box(g, wood, 0.024, H, D, (s * W) / 2, 0, 0); for (let i = 0; i < 9; i++) kit.box(g, dark, 0.027, H, 0.008, (s * W) / 2, 0, (i / 8 - 0.5) * (D - 0.04)); const m = kit.group(g, s * (W / 2 - 0.017), 0.012, 0); m.rotation.y = -s * Math.PI / 2; mural(kit, m, D - 0.05, H - 0.02, s > 0 ? 0 : 2); for (const z of [-0.17, 0.12]) { kit.box(g, WHITE, 0.034, 0.085, 0.085, (s * W) / 2, 0.09, z); kit.box(g, kit.window, 0.043, 0.066, 0.066, (s * W) / 2, 0.1, z) } }
  const gable: [number, number][] = [[-W / 2, 0], [W / 2, 0], [W / 2, H], [0, H + 0.2], [-W / 2, H]]
  for (const s of [-1, 1]) { kit.cut(g, wood, gable, 0.024, 0, 0, (s * D) / 2); const m = kit.group(g, 0, 0.012, s * (D / 2 - 0.017)); m.rotation.y = s > 0 ? Math.PI : 0; mural(kit, m, W - 0.05, H - 0.02, s > 0 ? 1 : 3) }
  // Benches, the pulpit, and the ship that hangs in every church where people live off the sea.
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { kit.box(g, '#8fa3a0', 0.16, 0.035, 0.035, s * 0.135, 0.012, 0.22 - i * 0.09); kit.box(g, '#7b918f', 0.16, 0.07, 0.01, s * 0.135, 0.012, 0.243 - i * 0.09) }
  kit.disk(g, '#3f7a8a', 0.045, 0.1, 0.14, 0.06, -0.3, 0.055, 8); kit.disk(g, '#c9922f', 0.058, 0.014, 0.14, 0.155, -0.3, 0.058, 8); kit.box(g, '#a8432f', 0.13, 0.06, 0.06, -0.06, 0.012, -0.31); kit.box(g, WHITE, 0.14, 0.008, 0.07, -0.06, 0.072, -0.31)
  // The porch, with the number over the door.
  const porch = kit.group(g, 0, 0, D / 2 + 0.075); for (const s of [-1, 1]) kit.box(porch, wood, 0.02, 0.17, 0.15, s * 0.1, 0, 0); kit.cut(porch, wood, [[-0.11, 0.155], [0.11, 0.155], [0, 0.235]], 0.02, 0, 0, 0.065); kit.box(porch, '#2f1a17', 0.18, 0.155, 0.01, 0, 0, 0.0); kit.box(porch, '#4d2a20', 0.09, 0.14, 0.012, -0.035, 0, 0.008)
  for (const s of [-1, 1]) { const r = kit.box(porch, '#6b625c', 0.16, 0.018, 0.19, s * 0.062, 0.186, 0); r.rotation.z = -s * 0.63 }
  const roof = kit.live(p, 0, H, 0); for (const s of [-1, 1]) { const r = kit.box(roof, '#6f655e', 0.36, 0.024, D + 0.1, s * 0.137, 0.075, 0); r.rotation.z = -s * 0.675; for (let i = 1; i < 6; i++) { const k = i / 6, b = kit.box(roof, '#5d544f', 0.008, 0.008, D + 0.1, s * 0.278 * k, 0.2 - 0.223 * k + 0.018, 0); b.rotation.z = -s * 0.675 } }
  const ship = kit.live(roof, 0, -0.07, 0.02); kit.rod(ship, '#3a3036', [0, 0.05, 0], [0, 0.25, 0], 0.002); kit.cut(ship, '#5a3a2a', [[-0.05, 0.022], [0.05, 0.026], [0.036, 0], [-0.04, 0]], 0.022); for (const x of [-0.025, 0.004, 0.03]) kit.box(ship, '#fffaf0', 0.018, 0.045, 0.02, x, 0.028, 0)
  return { roof, ship, H, W, D }
}
/** The bell stands beside the chapel, high up on open legs, with a ladder. */
export function belfry(kit: Kit, p: P) {
  const wood = '#5f4a40', H = 0.86; for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(p, wood, [a * 0.15, -0.03, b * 0.15], [a * 0.045, H, b * 0.045], 0.011)
  for (const s of [-1, 1]) kit.rod(p, '#75604f', [s * 0.018, 0, 0.12], [s * 0.018, H, 0.03], 0.005); for (let i = 1; i < 13; i++) kit.rod(p, '#75604f', [-0.018, (H * i) / 13, 0.12 - (0.09 * i) / 13], [0.018, (H * i) / 13, 0.12 - (0.09 * i) / 13], 0.004)
  const cap = kit.cone(p, '#7d7068', 0.155, 0.16, 0, H + 0.03, 0, 4); cap.rotation.y = Math.PI / 4; kit.box(p, wood, 0.15, 0.03, 0.15, 0, H, 0); const bell = kit.live(p, 0, H - 0.005, 0); kit.lathe(bell, '#b98a3c', [[0.045, -0.085], [0.034, -0.05], [0.026, -0.015], [0, 0]], 0, 0, 0, 12); kit.ball(bell, '#3a3036', 0.01, 0, -0.088, 0); return bell
}

/** Högbonden: white stone below, red wood above, and the tower at the end of the house. The front is +z. */
export function station(kit: Kit, p: P) {
  const W = 0.7, D = 0.26, F = 0.165, wall = '#f4f1e8', base = '#8f8a84'
  kit.box(p, base, W + 0.1, 0.2, D + 0.1, 0, -0.2, 0); kit.box(p, wall, W, F, D); kit.box(p, '#8f3529', W + 0.012, F * 0.92, D + 0.012, 0, F, 0)
  for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { if (!f && i === 1 && s > 0) continue; const x = -W / 2 + (W * (i + 0.5)) / 4; for (const u of [-0.028, 0.028]) { kit.box(p, '#fffdf6', 0.05, 0.078, 0.012, x + u, f * F + 0.05, s * (D / 2 + 0.004)); kit.box(p, dice(i + f, s + u) > 0.35 ? kit.window : kit.windowOff, 0.038, 0.06, 0.018, x + u, f * F + 0.059, s * (D / 2 + 0.004)) } }
  kit.box(p, '#fffdf6', 0.1, 0.13, 0.014, -W / 8, 0, D / 2 + 0.002); kit.box(p, '#241d22', 0.076, 0.115, 0.018, -W / 8, 0, D / 2 + 0.002); kit.box(p, base, 0.13, 0.022, 0.06, -W / 8, -0.02, D / 2 + 0.035)
  const loft = kit.group(p, 0, F * 1.92, 0); loft.rotation.y = Math.PI / 2; kit.cut(loft, '#8f3529', [[-D / 2 - 0.006, 0], [D / 2 + 0.006, 0], [0, 0.13]], W + 0.012); for (const s of [-1, 1]) { const r = kit.box(loft, '#34363d', 0.21, 0.02, W + 0.07, s * 0.078, 0.052, 0); r.rotation.z = -s * 0.76 }
  for (const x of [-0.18, 0.13]) kit.box(p, '#b3654c', 0.05, 0.09, 0.05, x, F * 1.92 + 0.09, 0)
  // The school was up here.
  kit.box(p, '#fffdf6', 0.014, 0.065, 0.062, -W / 2 - 0.008, F * 1.92 + 0.02, 0); kit.box(p, kit.window, 0.018, 0.05, 0.046, -W / 2 - 0.008, F * 1.92 + 0.028, 0)
  const x = W / 2 + 0.085, H = 0.6; kit.disk(p, base, 0.095, 0.2, x, -0.2, 0, 0.095, 16); kit.disk(p, '#fbfaf4', 0.08, H, x, 0, 0, 0.066, 18); kit.disk(p, '#e9e6dc', 0.1, 0.018, x, H, 0, 0.1, 18); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; kit.rod(p, '#3a3d45', [x + Math.cos(a) * 0.095, H, Math.sin(a) * 0.095], [x + Math.cos(a) * 0.095, H + 0.06, Math.sin(a) * 0.095], 0.003) } const rail = kit.ring(p, '#3a3d45', 0.095, 0.004, x, H + 0.06, 0); rail.rotation.x = Math.PI / 2
  kit.disk(p, kit.glow('#fff1b8', '#dff0f2', 1.6), 0.05, 0.095, x, H + 0.015, 0, 0.05, 10); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; kit.rod(p, '#fbfaf4', [x + Math.cos(a) * 0.052, H + 0.01, Math.sin(a) * 0.052], [x + Math.cos(a) * 0.052, H + 0.115, Math.sin(a) * 0.052], 0.004) } kit.lathe(p, '#fbfaf4', [[0.062, 0], [0.045, 0.035], [0.016, 0.055], [0.012, 0.075], [0, 0.08]], x, H + 0.11, 0, 14)
  return { lamp: [x, H + 0.06, 0] as const, door: [-W / 8, D / 2] as const, W, D, F, H }
}

/** An unpainted boathouse of Sandviken, silver with age, open towards the water at +z, and a loft for the maids. */
export function boathouse(kit: Kit, p: P, x: number, y: number, z: number, turn: number, i: number, s = 1) {
  const g = kit.group(p, x, y, z), w = 0.25, d = 0.36, h = 0.2, c = ['#a19a92', '#948c84', '#aba49a'][i % 3]; g.rotation.y = turn; g.scale.setScalar(s)
  kit.box(g, '#8b857c', w, 0.06, d, 0, -0.05, 0); for (const e of [-1, 1]) kit.box(g, c, 0.02, h, d, (e * w) / 2, 0, 0); kit.box(g, c, w, h, 0.02, 0, 0, -d * 0.2); kit.cut(g, c, [[-w / 2, h * 0.62], [w / 2, h * 0.62], [w / 2, h], [0, h + 0.12], [-w / 2, h]], 0.02, 0, 0, d / 2 - 0.01); kit.cut(g, c, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + 0.12], [-w / 2, h]], 0.02, 0, 0, -d / 2 + 0.01); kit.box(g, '#4a433e', w - 0.02, h * 0.6, 0.012, 0, 0, -d * 0.16); kit.box(g, WHITE, 0.05, 0.05, 0.01, 0, h * 0.95, d / 2); kit.box(g, '#4f5f6c', 0.036, 0.036, 0.014, 0, h * 0.98, d / 2)
  for (const e of [-1, 1]) { const r = kit.box(g, ['#7d756d', '#857c73', '#746c66'][i % 3], 0.2, 0.018, d + 0.08, e * 0.073, h + 0.052, 0); r.rotation.z = -e * 0.765 }
  return g
}
/** A barrel for herring, lying or standing. The bottom is at y = 0. */
export function barrel(kit: Kit, p: P, h = 0.115) { const g = kit.live(p), r = h * 0.38; kit.lathe(g, '#b98a56', [[0, 0], [r * 0.82, 0], [r, h * 0.3], [r, h * 0.7], [r * 0.82, h], [r * 0.7, h], [r * 0.7, h * 0.86], [0, h * 0.86]], 0, 0, 0, 12); for (const k of [0.16, 0.38, 0.62, 0.84]) { const o = kit.ring(g, '#6b4a30', r * (Math.abs(k - 0.5) > 0.2 ? 0.93 : 1.01), h * 0.022, 0, h * k, 0); o.rotation.x = Math.PI / 2 } return g }

/** A small animal on four legs, looking along +x: `goat` has horns and a beard, otherwise it is a cow. About .2 high. */
export function beast(kit: Kit, p: P, kind: 'goat' | 'cow', coat: string, spots = coat) {
  const g = kit.live(p), cow = kind === 'cow', k = cow ? 1.35 : 1, leg = 0.1 * k, L = 0.085 * k
  const body = kit.ball(g, coat, L * 1.12, 0, leg + 0.045 * k, 0, 0.05 * k, 0.046 * k); void body; kit.ball(g, spots, L * 0.52, -L * 0.35, leg + 0.055 * k, 0, 0.044 * k, 0.049 * k); if (cow) kit.ball(g, '#eeb0a8', 0.025, -L * 0.5, leg - 0.005, 0)
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => { const q = kit.live(g, a * L * 0.72, leg + 0.02, b * 0.026 * k); kit.rod(q, coat, [0, 0, 0], [0, -leg - 0.01, 0], 0.0115 * k); kit.box(q, '#3a2f2c', 0.026 * k, 0.014, 0.022 * k, 0.002, -leg - 0.02, 0); return q })
  const neck = kit.live(g, L * 0.85, leg + 0.065 * k, 0); kit.rod(neck, coat, [-0.02, -0.02, 0], [0.045 * k, 0.05 * k, 0], 0.024 * k)
  const head = kit.live(neck, 0.052 * k, 0.062 * k, 0); kit.ball(head, coat, 0.036 * k, 0.014, 0, 0, 0.026 * k, 0.023 * k); kit.ball(head, cow ? '#e9c3b5' : spots, 0.019 * k, 0.044 * k, -0.008, 0, 0.016 * k, 0.018 * k)
  for (const s of [-1, 1]) { kit.ball(head, '#1c1618', 0.0062 * k, 0.026 * k, 0.012 * k, s * 0.019 * k); const e = kit.ball(head, spots, 0.011, -0.012, 0.012, s * 0.036 * k, 0.007, 0.018 * k); e.rotation.x = -s * 0.3; if (cow) kit.rod(head, '#efe6d2', [-0.006, 0.02, s * 0.018], [0.004, 0.052, s * 0.034], 0.005); else kit.tube(head, '#6b5a48', [[0, 0.02, s * 0.01], [-0.014, 0.06, s * 0.018], [-0.05, 0.078, s * 0.028]], 0.0065) }
  if (!cow) kit.cone(head, '#efe8da', 0.012, 0.045, 0.034, -0.018, 0, 6).rotation.z = Math.PI
  const jaw = kit.live(head, 0.036 * k, -0.014 * k, 0); kit.ball(jaw, coat, 0.017 * k, 0.004, -0.004, 0, 0.007 * k, 0.013 * k)
  const tail = kit.live(g, -L * 1.05, leg + 0.07 * k, 0); kit.rod(tail, coat, [0, 0, 0], cow ? [-0.02, -0.09, 0] : [-0.025, 0.03, 0], 0.007); if (cow) kit.ball(tail, spots, 0.013, -0.022, -0.1, 0)
  return Object.assign(g, { neck, head, jaw, tail, legs, walk(t: number, a = 0.5) { legs.forEach((q, i) => (q.rotation.z = Math.sin(t + (i === 0 || i === 3 ? 0 : Math.PI)) * a)) } })
}

/** Methuselah’s beard: pale strings that hang from a branch, `long` down. The top is at y = 0. */
export function beard(kit: Kit, p: P, long: number, n = 5, wide = 0.12) {
  const g = kit.live(p); for (let i = 0; i < n; i++) { const x = (n > 1 ? i / (n - 1) - 0.5 : 0) * wide, l = long * (0.6 + 0.4 * dice(i, n)); kit.tube(g, i % 2 ? '#c5d3a2' : '#d6e0b8', [[x, 0, 0], [x + 0.012, -l * 0.35, 0.008], [x - 0.008, -l * 0.7, -0.006], [x + 0.006, -l, 0]], 0.008); for (let k = 1; k < 8; k++) for (const s of [-1, 1]) kit.rod(g, '#d6e0b8', [x, (-l * k) / 8, 0], [x + s * 0.017, (-l * k) / 8 - 0.018, 0.006 * s], 0.0032) }
  return g
}
/** A picket fence in the dark colour of the chapel, or of plain poles. */
export function fence(kit: Kit, p: P, pts: [number, number][], floor: (x: number, z: number) => number, { h = 0.09, c = '#4f3b34', gap = 0.035 } = {}) {
  for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / gap)), at = (k: number): [number, number, number] => { const x = lerp(ax, bx, k), z = lerp(az, bz, k); return [x, floor(x, z), z] }; for (let k = 0; k <= n; k++) { const [x, y, z] = at(k / n); kit.box(p, c, 0.012, h + 0.03, 0.012, x, y - 0.03, z) } for (const u of [0.3, 0.75]) { const q = at(0), r = at(1); q[1] += h * u; r[1] += h * u; kit.rod(p, c, q, r, 0.005) } }
}
/** The passenger ferry to the islands: white, dark blue at the waterline, .62 long, the bow along +x. */
export function ferry(kit: Kit, p: P, len = 0.62) {
  const g = kit.live(p), o = kit.group(g); g.name = 'vehicle ferry'; o.scale.setScalar(len)
  const hull = kit.area(o, '#f7f8f7', [[-0.5, -0.14], [0.2, -0.15], [0.5, 0], [0.2, 0.15], [-0.5, 0.14]], { y: -0.03, h: 0.16, soft: false }); hull.name = 'hull'; kit.area(o, '#24507f', [[-0.502, -0.142], [0.202, -0.152], [0.505, 0], [0.202, 0.152], [-0.502, 0.142]], { y: -0.04, h: 0.07, soft: false })
  kit.box(o, '#ffffff', 0.56, 0.1, 0.24, -0.12, 0.13, 0); kit.box(o, kit.window, 0.565, 0.04, 0.245, -0.12, 0.165, 0); kit.box(o, '#ffffff', 0.17, 0.09, 0.2, 0.06, 0.23, 0); kit.box(o, kit.window, 0.175, 0.04, 0.205, 0.06, 0.262, 0); kit.box(o, '#24507f', 0.08, 0.1, 0.07, -0.22, 0.23, 0); kit.rod(o, '#dfe3e6', [0.02, 0.32, 0], [0.02, 0.44, 0], 0.008); for (const s of [-1, 1]) kit.box(o, '#e8743a', 0.1, 0.025, 0.02, -0.3, 0.24, s * 0.1)
  return g
}
export { FALU }

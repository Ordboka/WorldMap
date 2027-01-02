// What stands in Karlstad: a white cathedral under a dark spire, plaster in the colours of 1868, a tower full of coffee, and wood along the river. After photographs where the comment says so.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'

type P = T.Object3D
export const WHITE = '#f8f4ea', DARK = '#463c3b', SLATE = '#565b63', GOLD = '#e7b43f', LILAC = '#7a4fa3', BRONZE = '#7d6a45', LEAF = ['#5f9c46', '#6fab4d', '#548e44', '#7fb554']

const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, [a, b]: P2, trim: string = WHITE) => { for (const [turn, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { const q = kit.group(g); q.rotation.y = turn; for (const y of ys) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * len * 0.92; kit.box(q, trim, a + 0.018, b + 0.02, 0.012, x, y - 0.01, off / 2); kit.box(q, dice(i, y * 9 + turn + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.02, x, y, off / 2) } } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
export const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }

/** A lime, an elm or a maple in July. */
export function leafy(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = Math.floor(x * 7 + z * 13)) {
  const g = kit.group(p, x, y, z), c = LEAF[((i % 4) + 4) % 4]; g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#6f5644', 0.045, 0.45, 0, 0, 0, 0.032, 6)
  for (const [u, v, w, r] of [[0, 0.72, 0, 0.25], [0.16, 0.56, 0.06, 0.17], [-0.15, 0.58, -0.06, 0.18], [0.02, 0.54, 0.16, 0.15], [-0.02, 0.56, -0.16, 0.15]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 1), v > 0.7 ? c : LEAF[(((i + 1) % 4) + 4) % 4], u, v, w); return g
}
/** A birch: the tree on the way to everything in Värmland. */
export function birch(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#fbf8f2', 0.03, 0.72, 0, 0, 0, 0.016, 6); for (const v of [0.12, 0.27]) kit.box(g, '#3a3536', 0.048, 0.018, 0.048, 0, v, 0)
  for (const [u, v, w, r] of [[0, 0.78, 0, 0.16], [0.12, 0.6, 0.05, 0.12], [-0.12, 0.63, -0.06, 0.12], [0, 0.55, 0.12, 0.1], [0, 0.96, 0, 0.1]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), i % 2 ? '#8fbf52' : '#7fb34a', u, v, w).scale.y = 1.35; return g
}

/** The cathedral of 1730: a white cross on the only hill in town, with a spire of dark copper from after the fire. The tower is in the west (-x). */
export function cathedral(kit: Kit, p: P) {
  const g = kit.group(p), H = 0.36
  const arm = (w: number, d: number, x: number, turn: number) => { const n = kit.group(g, x, 0, 0); n.rotation.y = turn; kit.box(n, WHITE, w, H, d); kit.box(n, '#dcd6c8', w + 0.025, 0.03, d + 0.025); kit.box(n, '#e9e3d5', w + 0.03, 0.02, d + 0.03, 0, H - 0.01, 0); const r = kit.cut(n, DARK, [[-d / 2 - 0.03, 0], [d / 2 + 0.03, 0], [d * 0.22, 0.16], [0, 0.24], [-d * 0.22, 0.16]], w + 0.05, 0, H, 0); r.rotation.y = Math.PI / 2; for (const s of [-1, 1]) for (let i = 0; i < Math.round(w / 0.19); i++) { const u = (i + 0.5) * 0.19 - Math.round(w / 0.19) * 0.095; kit.box(n, kit.window, 0.06, 0.19, 0.014, u, 0.09, s * d / 2); kit.disk(n, kit.window, 0.03, 0.014, u, 0.28, s * d / 2 - 0.007 * s, 0.03, 12).rotation.x = Math.PI / 2 } }
  arm(1.06, 0.38, 0.1, 0); arm(0.86, 0.36, 0.16, Math.PI / 2)
  const t = kit.group(g, -0.5, 0, 0), S = 0.27; kit.box(t, WHITE, S, 0.66, S); for (const y of [0.36, 0.64]) kit.box(t, '#e2dccd', S + 0.03, 0.022, S + 0.03, 0, y, 0)
  for (let a = 0; a < 4; a++) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; kit.box(q, a === 3 ? '#5a3f30' : kit.windowOff, 0.07, 0.14, 0.02, 0, a === 3 ? 0.02 : 0.16, S / 2); for (const x of [-0.055, 0.055]) kit.box(q, DARK, 0.045, 0.14, 0.02, x, 0.44, S / 2); const f = kit.disk(q, '#fffdf4', 0.042, 0.012, 0, 0.78, 0.1, 0.042, 16); f.rotation.x = Math.PI / 2; kit.box(q, '#26222a', 0.006, 0.034, 0.018, 0, 0.78, 0.107) }
  kit.lathe(t, DARK, [[0.21, 0.66], [0.17, 0.7], [0.14, 0.86], [0.12, 0.88], [0.085, 1.12], [0.1, 1.13], [0.075, 1.17], [0.03, 1.5], [0.02, 1.52], [0, 1.6]], 0, 0, 0, 8).rotation.y = Math.PI / 8; for (let a = 0; a < 4; a++) kit.box(t, '#2a2426', 0.05, 0.12, 0.012, Math.sin((a * Math.PI) / 2) * 0.1, 0.96, Math.cos((a * Math.PI) / 2) * 0.1).rotation.y = (a * Math.PI) / 2
  kit.ball(t, '#6f9f8c', 0.024, 0, 1.61, 0); kit.box(t, GOLD, 0.01, 0.12, 0.01, 0, 1.62, 0); kit.box(t, GOLD, 0.06, 0.01, 0.01, 0, 1.69, 0); return g
}

/** A house in the straight streets from after the fire. Its front looks along +z. */
export function stone(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), f = h > 0.5 ? 4 : h > 0.34 ? 3 : 2; kit.box(g, '#a49c90', w + 0.022, 0.045, d + 0.022); kit.box(g, wall, w, h, d); kit.box(g, WHITE, w + 0.03, 0.02, d + 0.03, 0, h - 0.015, 0); kit.box(g, WHITE, w + 0.01, 0.01, d + 0.01, 0, h / f + 0.01, 0)
  around(kit, g, w, d, Array.from({ length: f }, (_, k) => (h / f) * k + (h / f) * 0.28 + (k ? 0 : 0.012)), Math.max(3, Math.round(w / 0.105)), Math.max(2, Math.round(d / 0.115)), [0.04, (h / f) * 0.52], i % 3 ? WHITE : '#e6dccb')
  const roof = ['#565b63', '#8f4f3c', '#4d4a50', '#a35c44', '#6f9484'][i % 5]; hip(kit, g, roof, w + 0.04, d + 0.04, 0.12, h, i % 3 ? 0.62 : 0.8); if (i % 4 === 1) kit.cut(g, wall, [[-0.09, 0], [0.09, 0], [0.09, 0.05], [0, 0.13], [-0.09, 0.05]], 0.04, 0, h - 0.01, d / 2 - 0.02)
  for (const s of i % 2 ? [-1, 1] : [1]) kit.box(g, '#a4594a', 0.045, 0.13, 0.045, s * w * 0.24, h + 0.04, -0.03); return g
}

/** Stadshotellet on the quay: yellow, with a grey roof and a round gable in the middle. After a photograph. The front looks along +z. */
export function hotel(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.12, D = 0.42, H = 0.5, wall = '#efca72'; kit.box(g, '#b9b1a2', W + 0.02, 0.06, D + 0.02); kit.box(g, wall, W, H, D); for (const y of [0.18, H - 0.02]) kit.box(g, WHITE, W + 0.03, 0.018, D + 0.03, 0, y, 0); around(kit, g, W, D, [0.06, 0.22, 0.36], 11, 4, [0.045, 0.085]); hip(kit, g, '#c5ccd0', W + 0.03, D + 0.03, 0.16, H, 0.72)
  for (const x of [-0.46, 0, 0.46]) { kit.box(g, wall, 0.2, H + 0.02, D + 0.07, x, 0, 0); for (const y of [0.06, 0.22, 0.36]) for (const s of [-1, 1]) for (const u of [-0.05, 0.05]) { kit.box(g, WHITE, 0.058, 0.1, 0.012, x + u, y - 0.008, s * (D / 2 + 0.036)); kit.box(g, kit.window, 0.042, 0.082, 0.02, x + u, y, s * (D / 2 + 0.036)) } kit.box(g, WHITE, 0.23, 0.018, D + 0.1, x, H + 0.01, 0); if (!x) { const c = kit.disk(g, wall, 0.1, D + 0.05, 0, H + 0.02, -(D + 0.05) / 2, 0.1, 22); c.rotation.x = Math.PI / 2 } else hip(kit, g, '#c5ccd0', 0.22, D + 0.06, 0.12, H + 0.02, 0.5).position.x = x }
  kit.box(g, '#4d4a50', 0.26, 0.012, 0.1, 0, 0.17, D / 2 + 0.09); kit.box(g, '#5a3f30', 0.1, 0.14, 0.02, 0, 0.0, D / 2 + 0.038); return g
}
/** Karlstad's town hall and the governor's house share an age and a taste: rows of windows, a hipped roof, a middle that steps forward. */
export function office(kit: Kit, p: P, wall: string, w: number, h: number, d: number, clock = false) {
  const g = kit.group(p); kit.box(g, '#b9b1a2', w + 0.02, 0.05, d + 0.02); kit.box(g, wall, w, h, d); kit.box(g, WHITE, w + 0.03, 0.02, d + 0.03, 0, h - 0.015, 0); kit.box(g, WHITE, w + 0.015, 0.012, d + 0.015, 0, h * 0.36, 0); around(kit, g, w, d, [0.055, h * 0.36 + 0.035, h * 0.68], Math.round(w / 0.1), Math.round(d / 0.12), [0.042, h * 0.2]); hip(kit, g, SLATE, w + 0.04, d + 0.04, 0.12, h, 0.7)
  kit.box(g, wall, w * 0.3, h + 0.01, d + 0.06); for (const s of [-1, 1]) { kit.cut(g, WHITE, [[-w * 0.17, 0], [w * 0.17, 0], [0, 0.1]], 0.02, 0, h, s * (d / 2 + 0.03)); kit.cut(g, wall, [[-w * 0.12, 0.012], [w * 0.12, 0.012], [0, 0.08]], 0.026, 0, h, s * (d / 2 + 0.03)); for (const u of [-0.055, 0, 0.055]) for (const y of [h * 0.36 + 0.035, h * 0.68]) kit.box(g, kit.window, 0.036, h * 0.2, 0.02, u, y, s * (d / 2 + 0.03)); kit.box(g, '#5a3f30', 0.07, 0.12, 0.02, 0, 0, s * (d / 2 + 0.032)) }
  if (clock) { kit.box(g, WHITE, 0.1, 0.12, 0.1, 0, h + 0.1, 0); for (let a = 0; a < 4; a++) { const f = kit.disk(g, '#26222a', 0.036, 0.008, Math.sin((a * Math.PI) / 2) * 0.05, h + 0.165, Math.cos((a * Math.PI) / 2) * 0.05, 0.032, 14); f.rotation.set(Math.PI / 2, 0, -(a * Math.PI) / 2); const q = kit.disk(f, '#fffdf4', 0.029, 0.004, 0, 0.007, 0, 0.029, 14); void q } kit.lathe(g, '#6f9f8c', [[0.075, 0], [0.06, 0.03], [0.02, 0.06], [0, 0.14]], 0, h + 0.22, 0, 10) } return g
}
/** The bishop's house of the 1770s: two floors of timber under planks, a broken roof of slate and a door in the middle. The front looks along +z. The colour is from memory. */
export function bishopsHouse(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.0, D = 0.42, H = 0.36, wall = '#eed9a0'; kit.box(g, '#a49c90', W + 0.02, 0.05, D + 0.02); kit.box(g, wall, W, H - 0.03, D, 0, 0.03, 0); around(kit, g, W, D, [0.08, 0.235], 9, 3, [0.045, 0.085]); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(g, WHITE, 0.035, H - 0.03, 0.035, (a * W) / 2, 0.03, (b * D) / 2); kit.box(g, WHITE, W + 0.03, 0.02, D + 0.03, 0, H - 0.01, 0)
  hip(kit, g, '#4f5660', W + 0.05, D + 0.05, 0.13, H, 0.86); hip(kit, g, '#5b636e', W * 0.92, D * 0.92, 0.12, H + 0.12, 0.45); for (const x of [-0.28, 0, 0.28]) { kit.box(g, WHITE, 0.07, 0.09, 0.05, x, H + 0.03, D / 2 - 0.005); kit.box(g, kit.window, 0.045, 0.06, 0.056, x, H + 0.045, D / 2 - 0.005) } for (const x of [-0.3, 0.3]) kit.box(g, '#a4594a', 0.06, 0.16, 0.06, x, H + 0.15, 0)
  kit.box(g, WHITE, 0.15, 0.2, 0.02, 0, 0.03, D / 2); kit.box(g, '#4f6f5a', 0.1, 0.17, 0.03, 0, 0.03, D / 2); kit.box(g, '#b9b1a2', 0.22, 0.03, 0.1, 0, 0, D / 2 + 0.05); return g
}
/** The coffee scraper: a dark tower by the inner harbour, with light up its corners in the lilac of the coffee packets, and the old roastery at its foot. No name on it: everybody knows. Partly from memory. */
export function scraper(kit: Kit, p: P) {
  const g = kit.group(p), W = 0.46, H = 1.62, dark = '#5c5866', pane = kit.glow('#d9a6ff', '#8f9bb4', 0.9); kit.box(g, dark, W, H, W); for (let f = 0; f < 13; f++) { const y = 0.1 + f * 0.113; kit.box(g, f % 5 === 3 ? kit.window : pane, W + 0.012, 0.05, W * 0.8, 0, y, 0); kit.box(g, f % 4 === 1 ? kit.window : pane, W * 0.8, 0.05, W + 0.012, 0, y, 0) }
  for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(g, kit.glow('#b45cff', LILAC, 1.6), 0.035, H + 0.02, 0.035, (a * W) / 2, 0, (b * W) / 2); kit.box(g, LILAC, W + 0.06, 0.05, W + 0.06, 0, H, 0); kit.box(g, '#3f3b48', W * 0.7, 0.14, W * 0.5, 0, H + 0.05, 0); for (const x of [-0.17, 0.17]) kit.rod(g, '#6f6a78', [x, H + 0.05, 0.1], [x, H + 0.3, 0.1], 0.008); kit.box(g, '#6f6a78', 0.4, 0.012, 0.012, 0, H + 0.27, 0.1); kit.halo(g, '#a65cff', 1.9, 0, H * 0.75, 0.1, { strength: 0.5 })
  const q = kit.group(g, -0.36, 0, -0.06); kit.box(q, '#a85f49', 0.36, 0.34, 0.5); around(kit, q, 0.36, 0.5, [0.06, 0.2], 3, 5, [0.05, 0.085], '#e9dcc4'); kit.box(q, SLATE, 0.38, 0.025, 0.52, 0, 0.34, 0); kit.disk(q, '#c9ccd2', 0.045, 0.34, -0.06, 0.34, -0.12, 0.045, 14); kit.disk(q, '#c9ccd2', 0.03, 0.26, 0.08, 0.34, 0.1, 0.03, 12); return g
}
/** Sandgrund: low, light and mostly windows, on the bank where the river divides. From memory, simplified. The front looks along +z. */
export function gallery(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.3, D = 0.52; kit.box(g, '#cfc8ba', W + 0.1, 0.03, D + 0.12); kit.box(g, '#f4efe2', W, 0.24, D, 0, 0.02, 0); kit.box(g, kit.glow('#ffe0a8', '#7fa5b8'), W * 0.9, 0.13, D + 0.014, 0, 0.07, 0); for (let i = 0; i < 12; i++) kit.box(g, '#f4efe2', 0.014, 0.14, D + 0.024, (i / 11 - 0.5) * W * 0.9, 0.065, 0); kit.box(g, '#6f8f9a', W + 0.12, 0.028, D + 0.14, 0, 0.26, 0); kit.box(g, '#f4efe2', W * 0.45, 0.12, D * 0.55, -0.15, 0.28, 0); kit.box(g, kit.glow('#ffe0a8', '#7fa5b8'), W * 0.42, 0.05, D * 0.56, -0.15, 0.32, 0); kit.box(g, '#6f8f9a', W * 0.5, 0.022, D * 0.62, -0.15, 0.4, 0)
  kit.box(g, '#8a5a3c', 0.13, 0.15, 0.02, 0.42, 0.03, D / 2 + 0.01); return g
}
/** Värmlands museum, 1929: plaster the colour of bricks and a roof that has heard about China. From memory. */
export function museum(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#d98f5c'; kit.box(g, wall, 0.6, 0.3, 0.42); around(kit, g, 0.6, 0.42, [0.08, 0.19], 5, 3, [0.045, 0.07], '#f3e3c4'); kit.lathe(g, '#5f9a86', [[0.5, 0], [0.4, 0.05], [0.28, 0.14], [0.2, 0.24], [0, 0.26]], 0, 0.29, 0, 4).rotation.y = Math.PI / 4; const m = g.children.at(-1)!; m.scale.set(0.95, 1, 0.72); kit.box(g, wall, 0.14, 0.12, 0.12, 0, 0.5, 0); hip(kit, g, '#5f9a86', 0.2, 0.17, 0.09, 0.61, 0.1); return g
}
/** The station: long, yellow and in no hurry. The platform is at -z. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e6c37a'; for (const [x, w, h] of [[0, 0.42, 0.36], [-0.48, 0.54, 0.22], [0.48, 0.54, 0.22]]) { const q = kit.group(g, x, 0, 0); kit.box(q, '#a49c90', w + 0.015, 0.04, 0.29); kit.box(q, wall, w, h, 0.28); kit.box(q, WHITE, w + 0.025, 0.016, 0.3, 0, h - 0.012, 0); around(kit, q, w, 0.28, x ? [0.07] : [0.06, 0.21], x ? 5 : 4, 2, [0.045, 0.09]); hip(kit, q, '#8f4f3c', w + 0.05, 0.33, x ? 0.1 : 0.14, h, 0.5) }
  for (const s of [-1, 1]) { const f = kit.disk(g, '#fffdf4', 0.035, 0.012, 0, 0.33, s * 0.146 - 0.006, 0.035, 14); f.rotation.x = Math.PI / 2; kit.box(g, '#26222a', 0.006, 0.028, 0.018, 0, 0.332, s * 0.147) } return g
}
/** The Masonic lodge of 1869 in front of its own drawing room. `shell` is what the show takes away: the wall towards us and the roof. */
export function lodge(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.72, D = 0.86, H = 0.62, wall = '#e2b98c', trim = '#f6ecd6'
  kit.box(g, '#8f867a', W + 0.02, 0.04, D + 0.02); kit.box(g, '#a87b4d', W - 0.06, 0.012, D - 0.06, 0, 0.04, 0); kit.box(g, wall, W, H, 0.05, 0, 0.03, -D / 2 + 0.025); for (const s of [-1, 1]) kit.box(g, wall, 0.05, H, D, s * (W / 2 - 0.025), 0.03, 0)
  kit.box(g, '#3f6b57', W - 0.1, H - 0.17, 0.012, 0, 0.2, -D / 2 + 0.056); kit.box(g, '#6b4630', W - 0.1, 0.17, 0.02, 0, 0.04, -D / 2 + 0.058); kit.box(g, trim, W - 0.1, 0.03, 0.03, 0, H - 0.02, -D / 2 + 0.06); for (const s of [-1, 1]) kit.box(g, '#4c7a65', 0.01, H - 0.06, D - 0.08, s * (W / 2 - 0.055), 0.06, 0)
  // Windows to the square, seen from inside and out.
  for (const x of [-0.6, -0.3, 0.3, 0.6]) for (const z of [-D / 2 - 0.002, -D / 2 + 0.066]) { kit.box(g, trim, 0.15, 0.36, 0.014, x, 0.19, z); kit.box(g, kit.window, 0.11, 0.32, 0.02, x, 0.21, z); kit.box(g, trim, 0.012, 0.32, 0.026, x, 0.21, z); kit.box(g, trim, 0.11, 0.012, 0.026, x, 0.38, z) }
  const shell = kit.live(g); kit.box(shell, wall, W, H, 0.05, 0, 0.03, D / 2 - 0.025); for (const y of [0.08, 0.36]) for (let i = 0; i < 9; i++) { const x = (i - 4) * 0.18; if (!i && y < 0.1) continue; kit.box(shell, trim, 0.085, y < 0.1 ? 0.18 : 0.2, 0.014, x, y, D / 2); kit.box(shell, dice(i, y) > 0.4 ? kit.window : kit.windowOff, 0.06, y < 0.1 ? 0.15 : 0.17, 0.02, x, y + 0.012, D / 2) } kit.box(shell, trim, W + 0.04, 0.025, D + 0.04, 0, H + 0.02, 0); kit.box(shell, trim, W + 0.01, 0.014, 0.06, 0, 0.32, D / 2 - 0.025)
  hip(kit, shell, SLATE, W + 0.05, D + 0.05, 0.2, H + 0.04, 0.66); for (const x of [-0.5, 0.5]) kit.box(shell, '#a4594a', 0.07, 0.16, 0.07, x, H + 0.18, -0.05); return Object.assign(g, { shell, W, D, H })
}
/** The peace monument: a tall stone, a woman, and a sword that nobody will need, in two pieces. Loosely after the real one. */
export function peace(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#a9a49b', 0.36, 0.035, 0.3); kit.box(g, '#b7b2a8', 0.2, 0.2, 0.18, 0, 0.035, 0); kit.lathe(g, BRONZE, [[0, 0], [0.055, 0], [0.042, 0.1], [0.05, 0.17], [0.03, 0.23], [0, 0.24]], 0, 0.235, 0, 10); kit.ball(g, BRONZE, 0.032, 0, 0.5, 0); for (const s of [-1, 1]) { kit.rod(g, BRONZE, [s * 0.04, 0.44, 0], [s * 0.1, 0.55, 0.01], 0.013); kit.rod(g, '#93865c', [s * 0.1, 0.52, 0.01], [s * 0.145, 0.67, 0.01], 0.008) } kit.rod(g, '#93865c', [-0.125, 0.55, 0.01], [-0.075, 0.535, 0.01], 0.007); return g
}
/** Sola in bronze by the river: bare head, curls, one hand on her hip and the other one up. After a photograph. With `alive` she is in colour. `right` and `left` move. */
export function sola(kit: Kit, p: P, alive = false) {
  const g = kit.live(p), c = (v: string) => (alive ? v : BRONZE)
  kit.lathe(g, c('#c2453a'), [[0, 0], [0.13, 0], [0.105, 0.1], [0.085, 0.19], [0.07, 0.225], [0, 0.23]], 0, 0.004, 0, 14); if (alive) { const a = kit.cut(g, '#fbf8f0', [[-0.07, 0.015], [0.07, 0.015], [0.04, 0.2], [-0.04, 0.2]], 0.014, 0, 0, 0.105); a.rotation.x = -0.26 }
  kit.lathe(g, c('#f3d9a0'), [[0, 0], [0.066, 0], [0.082, 0.08], [0.06, 0.14], [0.03, 0.17], [0, 0.18]], 0, 0.215, 0, 12)
  const head = kit.live(g, 0, 0.445, 0); kit.ball(head, c('#f3c7a2'), 0.082, 0, 0, 0); for (let i = 0; i < 15; i++) { const a = (i / 15) * TAU, back = Math.cos(a) > 0.55; if (back && i % 2) continue; kit.ball(head, c('#d9973c'), 0.036, Math.sin(a) * 0.078, back ? 0.062 : 0.02 + 0.022 * (i % 3), Math.cos(a) * 0.066 - 0.022) } kit.ball(head, c('#d9973c'), 0.078, 0, 0.03, -0.022)
  if (alive) for (const s of [-1, 1]) { kit.ball(head, '#241d2b', 0.011, s * 0.032, 0.004, 0.077); kit.ball(head, '#ee9a86', 0.016, s * 0.05, -0.022, 0.062, 0.012, 0.01) } if (alive) kit.tube(head, '#a8322c', [[-0.028, -0.024, 0.077], [0, -0.038, 0.08], [0.028, -0.024, 0.077]], 0.0055)
  const right = kit.live(g, 0.075, 0.34, 0), left = kit.live(g, -0.075, 0.34, 0); kit.rod(right, c('#fbf8f0'), [0, 0, 0], [0.02, -0.08, 0], 0.027); kit.rod(right, c('#f3c7a2'), [0.02, -0.075, 0], [0.02, -0.16, 0], 0.018); kit.ball(right, c('#f3c7a2'), 0.024, 0.02, -0.17, 0)
  kit.rod(left, c('#fbf8f0'), [0, 0, 0], [-0.075, -0.06, -0.01], 0.026); kit.rod(left, c('#f3c7a2'), [-0.075, -0.06, -0.01], [-0.005, -0.12, 0.03], 0.018); right.rotation.set(-2.1, 0, 0.5); return Object.assign(g, { head, right, left })
}
/** The sun, flat, seen from +z. */
export function sun(kit: Kit, p: P, r = 1) {
  const g = kit.live(p), rays = kit.live(g), d = kit.disk(g, kit.lit('#ffdc5a'), r, 0.03 * r, 0, 0, 0, r, 40); d.rotation.x = Math.PI / 2; d.position.z = -0.01 * r
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, far = i % 2 ? 1.55 : 1.85, q = (k: number, o: number): P2 => [Math.cos(a + o) * r * k, Math.sin(a + o) * r * k]; kit.cut(rays, kit.lit('#ffcb35'), [q(1.13, -0.1), q(far, 0), q(1.13, 0.1)], 0.02 * r) } return Object.assign(g, { rays })
}
/** One of the boat buses: varnished wood, a white roof, open sides and red life belts. After a photograph. The bow points along +x, .9 long. */
export function boatBus(kit: Kit, p: P) {
  const g = kit.live(p), hull: P2[] = [[-0.44, -0.12], [0.2, -0.13], [0.38, -0.075], [0.47, 0], [0.38, 0.075], [0.2, 0.13], [-0.44, 0.12]], wood = '#b9743a'; g.name = 'vehicle boatbus'
  kit.area(g, '#8a4f28', hull.map(([x, z]): P2 => [x * 0.96, z * 0.92]), { y: -0.05, h: 0.07, soft: false }); kit.area(g, wood, hull, { y: 0.02, h: 0.07, soft: false }); kit.area(g, '#f7f3e8', hull.map(([x, z]): P2 => [x * 1.01, z * 1.03]), { y: 0.088, h: 0.012, soft: false }); kit.area(g, '#d9b98a', hull.map(([x, z]): P2 => [x * 0.93, z * 0.84]), { y: 0.098, h: 0.006, soft: false })
  kit.box(g, wood, 0.16, 0.1, 0.2, 0.16, 0.1, 0); kit.box(g, kit.window, 0.166, 0.045, 0.18, 0.16, 0.14, 0); kit.box(g, '#f7f5ee', 0.66, 0.018, 0.25, -0.07, 0.215, 0); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) kit.rod(g, '#f7f3e8', [-0.38 + i * 0.115, 0.1, s * 0.108], [-0.38 + i * 0.115, 0.22, s * 0.108], 0.006); for (const x of [-0.3, -0.15]) kit.ring(g, '#e2502f', 0.024, 0.008, x, 0.215, 0.128)
  for (let i = 0; i < 6; i++) { const c = ['#d94f3a', '#3f78b5', '#e9b63e', '#5a9a6c', '#f4efe2', '#9a5fa8'][i]; kit.lathe(g, c, [[0.026, 0], [0.018, 0.05], [0, 0.055]], -0.34 + (i % 3) * 0.13, 0.1, i % 2 ? 0.05 : -0.05, 8); kit.ball(g, '#f0c09a', 0.02, -0.34 + (i % 3) * 0.13, 0.168, i % 2 ? 0.05 : -0.05) } return g
}
/** Alsters herrgård, where the poet was born: a white manor with a dark hipped roof. Simplified. The front looks along +z. */
export function manor(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#a49c90', 0.96, 0.04, 0.42); kit.box(g, WHITE, 0.94, 0.3, 0.4, 0, 0.03, 0); around(kit, g, 0.94, 0.4, [0.07, 0.2], 8, 3, [0.045, 0.08], '#dcd6c8'); hip(kit, g, '#5b5055', 1.0, 0.46, 0.2, 0.33, 0.45); for (const x of [-0.22, 0.22]) kit.box(g, '#a4594a', 0.06, 0.16, 0.06, x, 0.46, 0); kit.box(g, '#5a7f6a', 0.09, 0.15, 0.02, 0, 0.03, 0.205); kit.box(g, WHITE, 0.24, 0.015, 0.13, 0, 0.19, 0.26); for (const x of [-0.1, 0.1]) kit.rod(g, WHITE, [x, 0, 0.31], [x, 0.19, 0.31], 0.011); return g
}
/** A flame with two tongues, .42 high at size 1. */
export function flame(kit: Kit, p: P, i: number) { const f = kit.live(p); kit.cone(f, kit.lit(['#ff8a26', '#ffb43c', '#ff6a1f'][i % 3]), 0.12, 0.42, 0, 0, 0, 7); kit.cone(f, kit.lit('#ffe07a'), 0.07, 0.26, 0, 0.01, 0.045, 7); return f }
/** A wooden bucket. */
export function pail(kit: Kit, p: P) { const g = kit.live(p); kit.disk(g, '#a9774a', 0.036, 0.06, 0, 0, 0, 0.046, 12); kit.disk(g, '#5d5a5c', 0.043, 0.008, 0, 0.038, 0, 0.044, 12); const w = kit.live(g); kit.disk(w, '#6fc0e0', 0.042, 0.004, 0, 0.056, 0, 0.042, 12); kit.tube(g, '#5d5a5c', [[-0.044, 0.058, 0], [0, 0.1, 0], [0.044, 0.058, 0]], 0.004); return Object.assign(g, { water: w }) }
/** A folding chair and a round café table. */
export function table(kit: Kit, p: P, x: number, z: number, y = 0) { const g = kit.group(p, x, y, z); kit.disk(g, WHITE, 0.1, 0.012, 0, 0.125, 0, 0.1, 20); kit.rod(g, '#4a4f58', [0, 0, 0], [0, 0.125, 0], 0.01); kit.disk(g, '#4a4f58', 0.05, 0.01, 0, 0, 0, 0.05, 12); for (const s of [-1, 1]) { kit.box(g, '#5f8f6f', 0.085, 0.01, 0.085, s * 0.19, 0.075, 0); kit.box(g, '#5f8f6f', 0.01, 0.1, 0.085, s * 0.232, 0.08, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, '#4a4f58', [s * 0.19 + a * 0.036, 0, b * 0.036], [s * 0.19 + a * 0.036, 0.075, b * 0.036], 0.005) } return g }
export type { P3 }

// The things of Uppsala: a brick cathedral with a choice of hats, a pink castle, a dome with a sundial, a house that stands askew, and a cupboard with the whole world in it.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'

type P = T.Object3D
export const BRICK = '#b4573c', STONE = '#e2cfae', COPPER = '#5d9a86', SLATE = '#4b5058', SPIRE = '#41544f', PINK = '#e89c8c', CREAM = '#f3e7cd', GOLD = '#e2b04a', WOOD = '#8a5f3c', EBONY = '#2c2529', PURPLE = '#6b2f78'

/** Rows of windows on a wall that looks along +z. */
const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, [a, b]: P2, trim: string = CREAM) => { for (const y of ys) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, a + 0.016, b + 0.018, 0.01, x, y - 0.009, z); kit.box(g, dice(i, y * 9 + w) > 0.45 ? kit.window : kit.windowOff, a, b, 0.018, x, y, z) } }
const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, size: P2, trim: string = CREAM) => { for (const [a, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { const q = kit.group(g); q.rotation.y = a; rows(kit, q, len * 0.94, off / 2, ys, n, size, trim) } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }
/** A saddle roof over a house `long` along x and `w` deep. */
const saddle = (kit: Kit, g: P, c: Paint, long: number, w: number, up: number, y: number, x = 0, z = 0) => { const m = kit.cut(g, c, [[-w / 2, 0], [w / 2, 0], [0, up]], long, x, y, z); m.rotation.y = Math.PI / 2; return m }
/** A pointed window on a wall that looks along +z. */
const lancet = (kit: Kit, g: P, c: Paint, w: number, h: number, x: number, y: number, z: number, d = 0.02) => kit.cut(g, c, [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.68], [w * 0.26, h * 0.88], [0, h], [-w * 0.26, h * 0.88], [-w / 2, h * 0.68]], d, x, y, z)

export const EAVES = 1.0
/** Uppsala domkyrka, as long as it is high: 2. The two towers stand in the west (-x) and their tops come off. */
export function cathedral(kit: Kit, p: P) {
  const g = kit.group(p), glass = '#40506b'
  kit.box(g, '#b9a88c', 2.04, 0.04, 0.8)
  // The high nave with the choir, and the transept across it.
  kit.box(g, BRICK, 1.44, 0.58, 0.3, 0.08, 0.02, 0); saddle(kit, g, COPPER, 1.44, 0.36, 0.24, 0.6, 0.08); kit.box(g, STONE, 1.45, 0.018, 0.315, 0.08, 0.585, 0)
  kit.box(g, BRICK, 0.3, 0.58, 0.94, 0.14, 0.02, 0); { const r = kit.cut(g, COPPER, [[-0.18, 0], [0.18, 0], [0, 0.24]], 0.9, 0.14, 0.6, 0); r.rotation.y = 0 }
  for (const s of [-1, 1]) {
    const q = kit.group(g); q.rotation.y = s > 0 ? 0 : Math.PI; const m = (x: number) => x * s // seen from its own side
    // Gable of the transept: a stepped edge, a rose window as wide as the wall allows, and a door that only important people used.
    kit.cut(q, BRICK, [[-0.17, 0], [0.17, 0], [0.17, 0.04], [0, 0.29], [-0.17, 0.04]], 0.05, m(0.14), 0.6, 0.45); kit.cut(q, STONE, [[-0.185, 0.02], [-0.15, 0.02], [0, 0.262], [0.15, 0.02], [0.185, 0.02], [0, 0.31]], 0.06, m(0.14), 0.6, 0.45)
    kit.disk(q, STONE, 0.125, 0.014, m(0.14), 0.44, 0.47, 0.125, 24).rotation.x = Math.PI / 2; kit.disk(q, '#4d6d9c', 0.102, 0.018, m(0.14), 0.44, 0.472, 0.102, 24).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; kit.rod(q, STONE, [m(0.14) - Math.cos(a) * 0.1, 0.44 - Math.sin(a) * 0.1, 0.493], [m(0.14) + Math.cos(a) * 0.1, 0.44 + Math.sin(a) * 0.1, 0.493], 0.006) } kit.disk(q, '#c9503f', 0.03, 0.026, m(0.14), 0.44, 0.472, 0.03, 12).rotation.x = Math.PI / 2
    lancet(kit, q, STONE, 0.17, 0.24, m(0.14), 0.03, 0.472); lancet(kit, q, '#4a2f28', 0.1, 0.19, m(0.14), 0.03, 0.478); for (const u of [-0.16, 0.16]) { kit.box(q, STONE, 0.04, 0.64, 0.05, m(0.14) + u, 0.02, 0.46); kit.cone(q, COPPER, 0.032, 0.14, m(0.14) + u, 0.66, 0.46, 6) }
    // Aisles and chapels, lower, with buttresses between them.
    for (const [x0, len, n] of [[-0.34, 0.62, 4], [0.52, 0.42, 3]] as const) { kit.box(q, BRICK, len, 0.29, 0.21, m(x0), 0.02, 0.24); const r = kit.cut(q, COPPER, [[0, 0], [0.22, 0], [0, 0.12]], len, m(x0), 0.31, 0.135); r.rotation.y = -Math.PI / 2; kit.box(q, STONE, len + 0.01, 0.014, 0.225, m(x0), 0.3, 0.24); for (let i = 0; i <= n; i++) { const x = m(x0 + (i / n - 0.5) * len); kit.box(q, BRICK, 0.034, 0.36, 0.06, x, 0.02, 0.35); kit.cone(q, STONE, 0.028, 0.08, x, 0.38, 0.355, 4); kit.rod(q, STONE, [x, 0.36, 0.34], [x, 0.52, 0.155], 0.011); if (i < n) { const u = m(x0 + ((i + 0.5) / n - 0.5) * len); lancet(kit, q, STONE, 0.085, 0.2, u, 0.07, 0.342); lancet(kit, q, glass, 0.062, 0.175, u, 0.08, 0.346); lancet(kit, q, glass, 0.055, 0.17, u, 0.4, 0.147) } } }
  }
  // Round the choir a wreath of small chapels, each with a roof of its own. Gustav Vasa has the one in the middle.
  kit.disk(g, BRICK, 0.15, 0.56, 0.8, 0.02, 0, 0.15, 10); kit.cone(g, COPPER, 0.18, 0.24, 0.8, 0.6, 0, 10); kit.disk(g, BRICK, 0.27, 0.27, 0.72, 0.02, 0, 0.27, 12)
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.66, c = kit.group(g, 0.72 + Math.cos(a) * 0.24, 0.02, Math.sin(a) * 0.27); c.rotation.y = -a; kit.disk(c, BRICK, 0.105, 0.29, 0, 0, 0, 0.105, 8); kit.disk(c, STONE, 0.112, 0.014, 0, 0.28, 0, 0.112, 8); kit.cone(c, COPPER, 0.12, 0.13, 0, 0.294, 0, 8); const w = kit.group(c); w.rotation.y = Math.PI / 2; lancet(kit, w, glass, 0.05, 0.17, 0, 0.07, 0.1); lancet(kit, g, glass, 0.045, 0.16, 0.8, 0.38, 0.145) }
  // The flèche over the crossing.
  kit.disk(g, SPIRE, 0.05, 0.1, 0.14, 0.8, 0, 0.042, 8); kit.cone(g, SPIRE, 0.045, 0.48, 0.14, 0.9, 0, 8); kit.ball(g, GOLD, 0.014, 0.14, 1.38, 0)
  // West front.
  kit.box(g, BRICK, 0.2, 0.62, 0.2, -0.78, 0.02, 0); kit.cut(g, BRICK, [[-0.13, 0], [0.13, 0], [0, 0.22]], 0.16, -0.8, 0.62, 0).rotation.y = Math.PI / 2; { const w = kit.group(g, -0.9, 0, 0); w.rotation.y = -Math.PI / 2; kit.disk(w, STONE, 0.085, 0.012, 0, 0.45, 0, 0.085, 20).rotation.x = Math.PI / 2; kit.disk(w, '#4d6d9c', 0.068, 0.018, 0, 0.45, 0.001, 0.068, 20).rotation.x = Math.PI / 2; lancet(kit, w, STONE, 0.17, 0.27, 0, 0.02, 0.0); lancet(kit, w, '#4a2f28', 0.1, 0.21, 0, 0.02, 0.008) }
  const hats = [-1, 1].map((s) => {
    const t = kit.group(g, -0.83, 0, s * 0.235); kit.box(t, BRICK, 0.27, EAVES - 0.02, 0.27, 0, 0.02, 0); for (const h of [0.3, 0.6, EAVES - 0.02]) kit.box(t, STONE, 0.285, 0.018, 0.285, 0, h, 0)
    for (const u of [-1, 1]) for (const v of [-1, 1]) kit.box(t, BRICK, 0.055, EAVES + 0.02, 0.055, u * 0.125, 0.02, v * 0.125)
    for (let k = 0; k < 4; k++) { const f = kit.group(t); f.rotation.y = (k * Math.PI) / 2; for (const u of [-0.052, 0.052]) { lancet(kit, f, STONE, 0.07, 0.25, u, 0.66, 0.137); lancet(kit, f, EBONY, 0.048, 0.225, u, 0.67, 0.14); lancet(kit, f, STONE, 0.055, 0.2, u, 0.35, 0.137); lancet(kit, f, glass, 0.036, 0.175, u, 0.36, 0.14) } if (k % 2 === 0) lancet(kit, f, glass, 0.06, 0.18, 0, 0.07, 0.137) }
    // 1889: iron inside, copper outside, and everything pointed. 1619: Dutch, with a waist. 1740s: something plain, there had been a fire.
    const now = kit.live(t, 0, EAVES, 0), dutch = kit.live(t, 0, EAVES, 0), plain = kit.live(t, 0, EAVES, 0)
    for (const u of [-1, 1]) for (const v of [-1, 1]) { kit.box(now, STONE, 0.05, 0.07, 0.05, u * 0.125, 0, v * 0.125); kit.cone(now, SPIRE, 0.036, 0.17, u * 0.125, 0.07, v * 0.125, 6) }
    for (let k = 0; k < 4; k++) { const f = kit.group(now); f.rotation.y = (k * Math.PI) / 2; kit.cut(f, BRICK, [[-0.09, 0], [0.09, 0], [0, 0.2]], 0.03, 0, 0, 0.115); kit.disk(f, CREAM, 0.034, 0.008, 0, 0.055, 0.128, 0.034, 16).rotation.x = Math.PI / 2 } kit.cone(now, SPIRE, 0.145, 0.96, 0, 0, 0, 8); for (const h of [0.34, 0.56]) for (let k = 0; k < 4; k++) { const f = kit.group(now); f.rotation.y = (k * Math.PI) / 2; kit.cut(f, SPIRE, [[-0.022, 0], [0.022, 0], [0, 0.07]], 0.03, 0, h, 0.145 * (1 - h / 0.96) - 0.008) } kit.rod(now, GOLD, [0, 0.94, 0], [0, 1.05, 0], 0.007); kit.box(now, GOLD, 0.045, 0.01, 0.01, 0, 1.01, 0)
    kit.lathe(dutch, COPPER, [[0.17, 0], [0.155, 0.05], [0.09, 0.13], [0.075, 0.16]], 0, 0, 0, 8); for (let k = 0; k < 8; k++) kit.rod(dutch, STONE, [0.066 * Math.cos(k * 0.785), 0.15, 0.066 * Math.sin(k * 0.785)], [0.066 * Math.cos(k * 0.785), 0.27, 0.066 * Math.sin(k * 0.785)], 0.009); kit.lathe(dutch, COPPER, [[0.09, 0], [0.095, 0.03], [0.05, 0.1], [0.036, 0.14]], 0, 0.27, 0, 8); kit.cone(dutch, COPPER, 0.036, 0.44, 0, 0.4, 0, 8); kit.ball(dutch, GOLD, 0.017, 0, 0.84, 0)
    hip(kit, plain, SLATE, 0.31, 0.31, 0.13, 0, 0.55); kit.lathe(plain, SLATE, [[0.1, 0], [0.095, 0.05], [0.05, 0.1], [0, 0.12]], 0, 0.12, 0, 8); kit.ball(plain, GOLD, 0.017, 0, 0.255, 0)
    return { now, dutch, plain }
  })
  return Object.assign(g, { hats })
}

/** The castle on its hill, 1.7 long, pink all over. The long front looks along +z, and the wing goes back from the left end. */
export function castle(kit: Kit, p: P) {
  const g = kit.group(p), wing = (long: number, x: number, z: number, turn: number, n: number) => { const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, '#c9b9ac', long + 0.02, 0.05, 0.36); kit.box(o, PINK, long, 0.5, 0.34); kit.box(o, CREAM, long + 0.03, 0.02, 0.37, 0, 0.49, 0); around(kit, o, long, 0.34, [0.09, 0.24], n, 3, [0.045, 0.085]); around(kit, o, long, 0.34, [0.395], n, 3, [0.04, 0.05]); const r = kit.cut(o, SLATE, [[-0.2, 0], [0.2, 0], [0.11, 0.15], [-0.11, 0.15]], long + 0.02, 0, 0.51, 0); r.rotation.y = Math.PI / 2; for (let i = 0; i < Math.round(long * 3); i++) kit.box(o, '#b0675a', 0.05, 0.11, 0.05, -long / 2 + 0.2 + i * 0.32, 0.63, 0); return o }
  wing(1.36, 0, 0, 0, 13); wing(0.95, -0.53, -0.6, Math.PI / 2, 9)
  for (const x of [-0.78, 0.78]) { kit.disk(g, '#c9b9ac', 0.25, 0.05, x, 0, 0.03, 0.25, 24); kit.disk(g, PINK, 0.235, 0.58, x, 0, 0.03, 0.235, 24); kit.disk(g, CREAM, 0.25, 0.024, x, 0.57, 0.03, 0.25, 24); kit.lathe(g, SLATE, [[0.255, 0], [0.24, 0.07], [0.16, 0.16], [0.085, 0.19], [0.08, 0.27], [0.1, 0.28], [0.06, 0.34], [0, 0.4]], x, 0.59, 0.03, 20); kit.ball(g, GOLD, 0.02, x, 1.0, 0.03); for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.5 + (x > 0 ? 0.4 : -0.4); for (const [h, b] of [[0.1, 0.085], [0.26, 0.085], [0.43, 0.05]]) { const w = kit.box(g, i % 2 ? kit.window : kit.windowOff, 0.045, b, 0.016, x + Math.sin(a) * 0.233, h, 0.03 + Math.cos(a) * 0.233); w.rotation.y = a } } }
  kit.box(g, STONE, 0.17, 0.24, 0.03, 0.1, 0, 0.17); kit.box(g, '#5a3a30', 0.1, 0.18, 0.035, 0.1, 0, 0.172); kit.cut(g, STONE, [[-0.1, 0], [0.1, 0], [0, 0.06]], 0.04, 0.1, 0.24, 0.17)
  return g
}
/** Gunillaklockan, a bell in a wooden tower beside the castle. It rings at six in the morning and at nine in the evening. */
export function gunilla(kit: Kit, p: P) { const g = kit.group(p); kit.disk(g, '#a99c8c', 0.17, 0.08, 0, 0, 0, 0.16, 12); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(g, '#93362a', [Math.cos(a) * 0.12, 0.06, Math.sin(a) * 0.12], [Math.cos(a) * 0.1, 0.33, Math.sin(a) * 0.1], 0.014) } kit.lathe(g, '#7d8a4e', [[0, 0.13], [0.035, 0.12], [0.05, 0.05], [0.075, 0]].reverse() as P2[], 0, 0.15, 0, 14); kit.cone(g, SLATE, 0.17, 0.17, 0, 0.32, 0, 6); kit.ball(g, GOLD, 0.015, 0, 0.5, 0); return g }

/** Gustavianum: a plain old house, until one looks up. Its front looks along +z. */
export function gustavianum(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#cbb9a0', 0.84, 0.04, 0.36); kit.box(g, '#f1dfb8', 0.82, 0.46, 0.34); around(kit, g, 0.82, 0.34, [0.08, 0.22, 0.36], 8, 3, [0.042, 0.07]); saddle(kit, g, '#8d5a48', 0.86, 0.4, 0.22, 0.46)
  kit.box(g, '#f1dfb8', 0.22, 0.62, 0.05, 0, 0, 0.17); kit.box(g, STONE, 0.12, 0.2, 0.03, 0, 0, 0.2); kit.box(g, '#5a3a30', 0.07, 0.15, 0.035, 0, 0, 0.202); kit.disk(g, CREAM, 0.05, 0.01, 0, 0.5, 0.196, 0.05, 18).rotation.x = Math.PI / 2; kit.rod(g, EBONY, [0, 0.5, 0.21], [0.025, 0.52, 0.21], 0.005)
  // Rudbeck's dome with its eight big windows, and on top of it the sun's own clock.
  kit.disk(g, '#e6d2a8', 0.2, 0.22, 0, 0.52, 0, 0.2, 8); for (let i = 0; i < 8; i++) { const f = kit.group(g); f.rotation.y = (i + 0.5) * (TAU / 8); kit.box(f, CREAM, 0.1, 0.15, 0.012, 0, 0.555, 0.184); kit.box(f, kit.window, 0.078, 0.13, 0.018, 0, 0.565, 0.184) } kit.disk(g, CREAM, 0.215, 0.02, 0, 0.73, 0, 0.215, 8)
  kit.lathe(g, COPPER, [[0.215, 0], [0.205, 0.08], [0.15, 0.17], [0.07, 0.22], [0.05, 0.24], [0.05, 0.3], [0.065, 0.31], [0, 0.35]], 0, 0.75, 0, 8); kit.ball(g, GOLD, 0.062, 0, 1.15, 0); for (let i = 0; i < 3; i++) kit.ring(g, '#8a5a24', 0.063, 0.005, 0, 1.15, 0).rotation.y = i * 1.05
  return g
}
/** Helga Trefaldighets kyrka, the farmers' church: grey stone below, brick above. Choir towards +x. */
export function trinity(kit: Kit, p: P) { const g = kit.group(p), grey = '#a8998a'; kit.box(g, grey, 0.62, 0.2, 0.26, 0.08); kit.box(g, '#b8694c', 0.61, 0.06, 0.25, 0.08, 0.2, 0); saddle(kit, g, '#6d4a3e', 0.64, 0.31, 0.2, 0.26, 0.08); kit.box(g, grey, 0.2, 0.34, 0.2, -0.27); kit.box(g, '#b8694c', 0.19, 0.12, 0.19, -0.27, 0.34, 0); const s = kit.cone(g, EBONY, 0.155, 0.36, -0.27, 0.46, 0, 4); s.rotation.y = Math.PI / 4; for (const z of [-1, 1]) { const f = kit.group(g); f.rotation.y = z > 0 ? 0 : Math.PI; for (const x of [-0.08, 0.06, 0.2, 0.33]) lancet(kit, f, '#40506b', 0.05, 0.13, x * z, 0.06, 0.131); lancet(kit, f, CREAM, 0.05, 0.08, -0.27 * z, 0.35, 0.096) } kit.ball(g, GOLD, 0.014, -0.27, 0.83, 0); return g }
/** Carolina Rediviva, the library at the top of the hill. Its front looks along +z. */
export function carolina(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.1, D = 0.42, H = 0.52; kit.box(g, '#bfae96', W + 0.05, 0.05, D + 0.05); kit.box(g, '#e0a94c', W, H, D); kit.box(g, '#e0a94c', 0.4, H + 0.02, D + 0.06); around(kit, g, W, D, [0.1, 0.4], 11, 4, [0.042, 0.075]); around(kit, g, W, D, [0.22], 11, 4, [0.05, 0.14]); { const f = kit.group(g); rows(kit, f, 0.38, D / 2 + 0.031, [0.4], 5, [0.042, 0.075]); rows(kit, f, 0.38, D / 2 + 0.031, [0.22], 5, [0.05, 0.14]) }
  kit.box(g, CREAM, W + 0.05, 0.03, D + 0.05, 0, H, 0); kit.box(g, CREAM, 0.44, 0.032, D + 0.1, 0, H + 0.01, 0); hip(kit, g, SLATE, W + 0.03, D + 0.03, 0.09, H + 0.03, 0.75)
  kit.box(g, CREAM, 0.4, 0.03, 0.1, 0, 0.21, D / 2 + 0.07); for (let i = 0; i < 6; i++) { kit.box(g, CREAM, 0.026, 0.2, 0.026, -0.18 + i * 0.072, 0.02, D / 2 + 0.1); kit.box(g, CREAM, 0.007, 0.03, 0.007, -0.18 + i * 0.072, 0.24, D / 2 + 0.11) } kit.box(g, CREAM, 0.4, 0.008, 0.012, 0, 0.268, D / 2 + 0.11); for (const x of [-0.1, 0, 0.1]) kit.box(g, x ? kit.window : '#8a3a2c', 0.06, 0.14, 0.03, x, 0.03, D / 2 + 0.026); for (let i = 0; i < 4; i++) kit.box(g, '#cdbfa8', 0.34 - i * 0.04, 0.014, 0.2 - i * 0.04, 0, i * 0.013, D / 2 + 0.15 - i * 0.02)
  return g
}
/** Universitetshuset, where the big hall is: red brick, grey stone, and a front door for a very large professor. */
export function university(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.15, D = 0.46, wall = '#b9604a', grey = '#b9ae9e', roof = '#5d666c'; kit.box(g, '#9c9388', W + 0.05, 0.08, D + 0.05); kit.box(g, wall, W, 0.46, D); kit.box(g, grey, W + 0.02, 0.022, D + 0.02, 0, 0.24, 0); kit.box(g, grey, W + 0.05, 0.03, D + 0.05, 0, 0.45, 0); around(kit, g, W, D, [0.11], 11, 5, [0.05, 0.09], grey); around(kit, g, W, D, [0.3], 11, 5, [0.05, 0.11], grey); hip(kit, g, roof, W, D, 0.07, 0.48, 0.8)
  for (const s of [-1, 1]) kit.box(g, grey, 0.4, 0.58, 0.1, 0, 0, s * (D / 2)); kit.box(g, grey, 0.4, 0.58, D); for (const x of [-0.115, 0, 0.115]) { lancet(kit, g, '#4a2f28', 0.08, 0.17, x, 0.06, D / 2 + 0.052); lancet(kit, g, kit.window, 0.075, 0.17, x, 0.3, D / 2 + 0.052) } kit.box(g, grey, 0.44, 0.03, D + 0.13, 0, 0.57, 0); hip(kit, g, roof, 0.42, D + 0.08, 0.13, 0.6, 0.6); for (const x of [-0.17, 0.17]) kit.ball(g, '#6b8a78', 0.025, x, 0.63, D / 2 + 0.05, 0.035); for (let i = 0; i < 5; i++) kit.box(g, '#cdc4b4', 0.52 - i * 0.03, 0.016, 0.24 - i * 0.04, 0, i * 0.015, D / 2 + 0.14 - i * 0.02)
  return g
}
/** The medieval house where Celsius lived and worked: ochre with white corners, and a railing on the flat roof where his observatory stood. Its short side looks along +z. */
export const CW = 0.4, CL = 0.56
export function celsiusHouse(kit: Kit, p: P) {
  const g = kit.group(p), H = 0.52; kit.box(g, '#b9b2aa', CW + 0.02, 0.15, CL + 0.02); kit.box(g, '#e6aa4e', CW, H, CL); for (const s of [-1, 1]) for (const v of [-1, 1]) { for (let i = 0; i < 6; i++) kit.box(g, CREAM, i % 2 ? 0.05 : 0.075, 0.06, i % 2 ? 0.075 : 0.05, s * (CW / 2 - 0.015), 0.15 + i * 0.062, v * (CL / 2 - 0.015)); kit.box(g, SLATE, 0.075, 0.07, 0.075, s * (CW / 2 - 0.025), H, v * (CL / 2 - 0.025)) } around(kit, g, CW, CL, [0.055], 3, 4, [0.045, 0.06]); around(kit, g, CW, CL, [0.2, 0.36], 2, 4, [0.055, 0.09])
  kit.box(g, CREAM, CW + 0.03, 0.02, CL + 0.03, 0, H - 0.015, 0); kit.box(g, '#8f9096', CW - 0.02, 0.012, CL - 0.02, 0, H, 0); for (const [w, d, x, z] of [[CW, 0.008, 0, CL / 2], [CW, 0.008, 0, -CL / 2], [0.008, CL, CW / 2, 0], [0.008, CL, -CW / 2, 0]]) for (const y of [0.03, 0.062]) kit.box(g, EBONY, w, 0.006, d, x * 0.94, H + y, z * 0.94); kit.box(g, '#6b4632', 0.075, 0.13, 0.02, 0, 0, CL / 2 + 0.006); return g
}
/** A house in a row, `w` along the street, looking along +z. */
export function townhouse(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), floors = Math.max(2, Math.round(h / 0.125)), n = Math.max(2, Math.round(w / 0.115)), roof = ['#a8553c', '#5a5f68', '#8f4f3c', '#6b5a50', '#b4633f'][i % 5]
  kit.box(g, wall, w, h, d); kit.box(g, CREAM, w + 0.012, 0.018, d + 0.03, 0, h - 0.012, 0); for (const s of [0, Math.PI]) { const f = kit.group(g); f.rotation.y = s; for (let k = 0; k < floors; k++) for (let j = 0; j < n; j++) { const shop = k === 0 && s === 0 && i % 2 === 0; kit.box(f, dice(i + j, k + s) > 0.5 || shop ? kit.window : kit.windowOff, shop ? 0.075 : 0.045, shop ? 0.075 : 0.065, 0.014, ((j + 0.5) / n - 0.5) * w * 0.94, 0.035 + (k * (h - 0.04)) / floors, d / 2) } if (i % 2 === 0 && s === 0) kit.box(f, ['#b8433a', '#3f6f5a', '#e2a93a', '#3f5f8f'][(i >> 1) % 4], w * 0.86, 0.014, 0.05, 0, 0.115, d / 2 + 0.02) }
  if (i % 3 === 0) { const r = hip(kit, g, roof, w + 0.01, d + 0.02, 0.12, h, 0.5); r.scale.x = w + 0.01 } else saddle(kit, g, roof, w + 0.01, d + 0.04, 0.15, h); kit.box(g, '#8d5a48', 0.045, 0.1, 0.045, w * 0.22, h + 0.08, -d * 0.08); return g
}
/** One tower of student rooms in Flogsta, with the windows on the front. Returns where they are. */
export const DW = 0.78, DH = 1.12
export function dorm(kit: Kit, p: P, wall: string) {
  const g = kit.group(p); kit.box(g, wall, DW, DH, 0.4); kit.box(g, '#82868c', DW + 0.03, 0.045, 0.43, 0, DH, 0); kit.box(g, '#a4562f', 0.26, 0.12, 0.2, 0.08, DH + 0.04, -0.03); kit.box(g, '#5d6470', 0.2, 0.14, 0.03, 0, 0, 0.2); kit.box(g, '#c9503f', 0.26, 0.018, 0.1, 0, 0.145, 0.24); for (let f = 0; f <= 5; f++) kit.box(g, '#a89c86', DW + 0.012, 0.012, 0.412, 0, 0.17 + f * 0.182, 0)
  const at = Array.from({ length: 20 }, (_, i): P2 => [-0.285 + (i % 4) * 0.19, 0.265 + Math.floor(i / 4) * 0.182]); for (const [u, v] of at) { kit.box(g, '#f4efe4', 0.12, 0.125, 0.012, u, v - 0.0625, 0.2); kit.box(g, '#53627a', 0.1, 0.105, 0.02, u, v - 0.0525, 0.2); kit.box(g, kit.windowOff, 0.1, 0.1, 0.012, u, v - 0.05, -0.2) }
  return at
}
/** Autumn: maple, lime, birch, and some that have not heard of it. */
export function leafy(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number, kind: 'street' | 'park' | 'birch' = 'park') {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i
  if (kind === 'birch') { kit.disk(g, '#f2efe6', 0.045, 0.62, 0, 0, 0, 0.025, 5); const c = ['#eebc36', '#f4cd4c', '#e0a92e'][i % 3]; kit.ball(g, c, 0.21, 0, 0.72, 0, 0.33); kit.ball(g, c, 0.13, 0.12, 0.56, 0.05, 0.18); return g }
  kit.disk(g, '#6b4f3e', 0.055, 0.5, 0, 0, 0, 0.038, 5); const c = kind === 'street' ? ['#e9b13a', '#eec04a', '#d99a30', '#c9b04a'][i % 4] : ['#e07b2e', '#eda63a', '#cf5533', '#f0bd44', '#9aa84a', '#d98a32'][i % 6]
  kit.ball(g, c, 0.27, 0, 0.7, 0, 0.28); if (kind === 'park') { kit.ball(g, c, 0.19, 0.18, 0.58, 0.06); kit.ball(g, ['#f0bd44', '#e07b2e', '#eda63a'][i % 3], 0.17, -0.15, 0.6, -0.07) }
  return g
}
/** A student's bicycle, along +x, .26 long. Uppsala has rather more of these than of anything else. */
export function bicycle(kit: Kit, p: P, c: string) { const g = kit.group(p); for (const x of [-0.085, 0.085]) kit.ring(g, EBONY, 0.046, 0.006, x, 0.046, 0); kit.rod(g, c, [-0.085, 0.046, 0], [-0.03, 0.115, 0], 0.007); kit.rod(g, c, [-0.03, 0.115, 0], [0.06, 0.115, 0], 0.007); kit.rod(g, c, [0.085, 0.046, 0], [0.055, 0.15, 0], 0.007); kit.rod(g, c, [-0.02, 0.05, 0], [0.06, 0.11, 0], 0.007); kit.rod(g, c, [-0.02, 0.05, 0], [-0.04, 0.135, 0], 0.006); kit.box(g, EBONY, 0.05, 0.012, 0.028, -0.042, 0.135, 0); kit.rod(g, '#8a8f98', [0.052, 0.155, -0.04], [0.052, 0.155, 0.04], 0.006); return g }

/** The Art Cabinet from Augsburg: ebony on a chest of yellow wood, doors on hinges and a mountain on top with a nut where the peak should be. .62 high without it. Front along +z. */
export function cabinet(kit: Kit, p: P) {
  const g = kit.live(p), ivory = '#f4ead2', red = '#a8362e'
  kit.box(g, EBONY, 0.56, 0.02, 0.34); kit.box(g, '#d9923e', 0.54, 0.045, 0.32, 0, 0.02, 0); kit.box(g, EBONY, 0.56, 0.014, 0.34, 0, 0.065, 0); kit.box(g, '#d9923e', 0.44, 0.09, 0.26, 0, 0.079, 0); const oval = kit.disk(g, EBONY, 0.075, 0.01, 0, 0.124, 0.13, 0.075, 20); oval.rotation.x = Math.PI / 2; oval.scale.z = 0.5; for (const x of [-0.17, 0.17]) kit.box(g, EBONY, 0.03, 0.07, 0.006, x, 0.09, 0.131); kit.box(g, EBONY, 0.62, 0.02, 0.38, 0, 0.169, 0); kit.box(g, EBONY, 0.5, 0.016, 0.3, 0, 0.189, 0)
  // The body is a box that is open in front, with two shelves.
  kit.box(g, EBONY, 0.46, 0.4, 0.03, 0, 0.205, -0.115); for (const x of [-0.22, 0.22]) kit.box(g, EBONY, 0.024, 0.4, 0.25, x, 0.205, 0); kit.box(g, EBONY, 0.5, 0.03, 0.29, 0, 0.6, 0); kit.box(g, GOLD, 0.505, 0.007, 0.295, 0, 0.608, 0); kit.box(g, red, 0.42, 0.37, 0.01, 0, 0.215, -0.095); kit.box(g, EBONY, 0.42, 0.012, 0.2, 0, 0.33, 0); kit.box(g, EBONY, 0.42, 0.012, 0.2, 0, 0.47, 0)
  const drawers = Array.from({ length: 8 }, (_, i) => { const q = kit.live(g, -0.156 + (i % 4) * 0.104, i < 4 ? 0.215 : 0.482, 0); kit.box(q, WOOD, 0.096, 0.1, 0.19, 0, 0, 0); kit.box(q, EBONY, 0.098, 0.105, 0.012, 0, 0, 0.1); kit.box(q, ivory, 0.066, 0.064, 0.008, 0, 0.02, 0.106); kit.box(q, [red, '#3f6f8f', '#4f7a4a', GOLD][i % 4], 0.044, 0.042, 0.009, 0, 0.031, 0.1075); kit.ball(q, GOLD, 0.009, 0, 0.052, 0.116); return q })
  const doors = [-1, 1].map((s) => { const q = kit.live(g, s * 0.232, 0.205, 0.128); kit.box(q, EBONY, 0.23, 0.39, 0.02, -s * 0.116, 0, 0); for (const y of [0.05, 0.225]) { kit.box(q, ivory, 0.16, 0.13, 0.026, -s * 0.116, y, 0); kit.box(q, '#5f8fc4', 0.13, 0.1, 0.03, -s * 0.116, y + 0.015, 0); kit.ball(q, GOLD, 0.03, -s * 0.116, y + 0.065, 0, 0.03, 0.02) } kit.ball(q, GOLD, 0.012, -s * 0.215, 0.195, 0.016); return q })
  const peak = kit.live(g, 0, 0.63, 0); kit.box(peak, EBONY, 0.36, 0.025, 0.22); for (let i = 0; i < 11; i++) kit.mesh(peak, new T.IcosahedronGeometry(0.045 + 0.03 * dice(i, 1), 0), ['#c9a94e', '#8f8a84', '#d9c9a8', '#7a9a8c', '#e0c060'][i % 5], -0.13 + 0.026 * i, 0.05 + 0.06 * Math.sin((i / 10) * Math.PI), 0.05 * Math.sin(i * 2.4)); for (const [x, y, z] of [[-0.12, 0.08, 0.05], [0.13, 0.08, 0.02], [0.05, 0.12, 0.07]]) { kit.rod(peak, '#d8483a', [x, y, z], [x + 0.01, y + 0.07, z], 0.008); kit.rod(peak, '#d8483a', [x, y + 0.03, z], [x + 0.035, y + 0.065, z], 0.006); kit.rod(peak, '#d8483a', [x, y + 0.02, z], [x - 0.03, y + 0.055, z], 0.006) }
  return Object.assign(g, { drawers, doors, peak })
}
/** The nut of a palm that grows on the Seychelles and nowhere else, cut into a bowl on a golden foot. Nobody in Europe knew where they came from. */
export function nut(kit: Kit, p: P) { const g = kit.live(p); kit.disk(g, GOLD, 0.045, 0.014, 0, 0, 0, 0.035, 12); kit.rod(g, GOLD, [0, 0.01, 0], [0, 0.06, 0], 0.01); for (const s of [-1, 1]) kit.ball(g, '#4f3222', 0.062, s * 0.036, 0.115, 0, 0.066, 0.05); kit.tube(g, GOLD, [[-0.09, 0.125, 0], [-0.045, 0.15, 0.03], [0, 0.135, 0.045], [0.045, 0.15, 0.03], [0.09, 0.125, 0]], 0.007); kit.ball(g, GOLD, 0.018, 0, 0.19, 0, 0.026); return g }

/** The Silver Bible, open: purple parchment with silver letters. `loose` are the covers alone. */
export function silverBook(kit: Kit, p: P) {
  const g = kit.live(p), silver = '#d5dbe2', covers = kit.live(g), pages = kit.live(g)
  for (const s of [-1, 1]) { const c = kit.group(covers, s * 0.004, 0, 0); c.rotation.z = s * 0.12; kit.box(c, silver, 0.15, 0.012, 0.2, s * 0.077, -0.006, 0); kit.box(c, '#f2f5f8', 0.11, 0.004, 0.15, s * 0.077, -0.01, 0); const q = kit.group(pages, 0, 0.006, 0); q.rotation.z = s * 0.12; kit.box(q, '#8a4a98', 0.135, 0.016, 0.18, s * 0.07, 0, 0); kit.box(q, PURPLE, 0.133, 0.003, 0.178, s * 0.07, 0.016, 0); for (let i = 0; i < 7; i++) kit.box(q, i === 0 ? GOLD : silver, 0.095 - 0.02 * dice(i, s), 0.002, 0.008, s * 0.07 - 0.005, 0.0195, -0.07 + i * 0.021) }
  return Object.assign(g, { covers, pages })
}
/** In the garden of Linnaeus: a small house on a pole, with an ape at home. */
export function apeHouse(kit: Kit, p: P, x: number, y: number, z: number) { const g = kit.group(p, x, y, z); kit.rod(g, '#7a5a3c', [0, 0, 0], [0, 0.3, 0], 0.012); kit.box(g, '#8a6a4c', 0.13, 0.01, 0.11, 0, 0.29, 0); kit.box(g, '#93362a', 0.085, 0.07, 0.07, -0.01, 0.3, -0.01); kit.cut(g, '#5b5560', [[-0.055, 0], [0.055, 0], [0, 0.045]], 0.09, -0.01, 0.37, -0.01); kit.box(g, EBONY, 0.03, 0.04, 0.004, -0.01, 0.305, 0.026); const m = kit.live(g, 0.045, 0.3, 0.03); kit.ball(m, '#6b4a32', 0.018, 0, 0.018, 0, 0.022); kit.ball(m, '#6b4a32', 0.014, 0.004, 0.05, 0.002); kit.ball(m, '#e0b48c', 0.009, 0.008, 0.048, 0.009); kit.tube(m, '#6b4a32', [[-0.014, 0.01, 0], [-0.035, -0.02, 0.01], [-0.03, -0.05, 0.015], [-0.015, -0.045, 0.015]], 0.004); return m }

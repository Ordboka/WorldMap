// The things of Västerås: brick in every size, a dark spire, a town hall with bells, a tower of glass, a power station, and trees in October.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'

type P = T.Object3D
export const WHITE = '#f6f1e4', BRICK = '#b4573d', DEEP = '#93432f', COPPER = '#6fa08c', DARK = '#3f3a40', GOLD = '#e4b34a', TILE = '#d0693f', STEEL = '#8d969e', BRONZE = '#4d4b48'

/** Rows of windows on a wall that looks along +z. */
export const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, [a, b]: P2, trim = WHITE, x0 = 0) => { for (const y of ys) for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, a + 0.018, b + 0.02, 0.012, x, y - 0.01, z); kit.box(g, dice(i, y * 9 + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.02, x, y, z) } }
const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, size: P2, trim = WHITE) => { for (const [a, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { const q = kit.group(g); q.rotation.y = a; rows(kit, q, len * 0.92, off / 2, ys, n, size, trim) } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
export const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }
/** A roof with its ridge along x. */
const ridge = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, x: number, y: number, z = 0) => { const r = kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [0, h]], w, x, y, z); r.rotation.y = Math.PI / 2; return r }

const LEAF = ['#e0a02f', '#d9812b', '#c8562c', '#e8bd45', '#b8482e', '#d8922e', '#9aa03e', '#efc95a']
/** A lime, a maple or a birch in the second week of October. */
export function autumn(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z), c = LEAF[Math.floor(dice(i, 3.3) * 8)]; g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, i % 5 ? '#6d5446' : '#ece7da', 0.045, 0.5, 0, 0, 0, 0.028, 6)
  for (const [u, v, w, r] of [[0, 0.76, 0, 0.23], [0.14, 0.58, 0.07, 0.18], [-0.14, 0.62, -0.06, 0.18], [0, 0.55, -0.12, 0.15]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), u > 0.1 ? LEAF[(Math.floor(dice(i, 3.3) * 8) + 1) % 8] : c, u, v, w); return g
}
export function pine(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = 0) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#8a5a42', 0.035, 0.4, 0, 0, 0, 0.03, 5); for (let k = 0; k < 3; k++) kit.cone(g, ['#3f6b4a', '#4a7650', '#365f43'][(i + k) % 3], 0.21 - k * 0.05, 0.4, 0, 0.2 + k * 0.21, 0, 7); return g }

/** The cathedral. The tower with the dark spire of 1694 stands in the west (-x), the choir in the east. 2.1 tall. */
export function cathedral(kit: Kit, p: P) {
  const g = kit.group(p), L = 1.5, D = 0.74, H = 0.36
  kit.box(g, '#cfc6b6', L + 0.02, 0.04, D + 0.02); kit.box(g, BRICK, L, H, D); ridge(kit, g, COPPER, L + 0.03, D + 0.05, 0.34, 0, H); kit.disk(g, '#cfc6b6', D / 2 + 0.01, 0.04, L / 2, 0, 0, D / 2 + 0.01, 8).rotation.y = Math.PI / 8; kit.disk(g, BRICK, D / 2, H - 0.02, L / 2, 0, 0, D / 2, 8).rotation.y = Math.PI / 8; const hood = kit.cone(g, COPPER, D / 2 + 0.03, 0.31, L / 2, H - 0.02, 0, 8); hood.rotation.y = Math.PI / 8
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const x = -L / 2 + 0.13 + i * 0.18; kit.box(g, DEEP, 0.026, 0.33, 0.05, x - 0.09, 0, (s * D) / 2); kit.box(g, WHITE, 0.03, 0.012, 0.055, x - 0.09, 0.3, (s * D) / 2); kit.box(g, WHITE, 0.09, 0.012, 0.014, x, 0.1, (s * D) / 2); kit.box(g, kit.window, 0.066, 0.13, 0.018, x, 0.115, (s * D) / 2); kit.cut(g, kit.window, [[-0.033, 0], [0.033, 0], [0, 0.05]], 0.018, x, 0.244, (s * D) / 2) }
  for (let i = -2; i < 3; i++) { const q = kit.group(g, L / 2, 0, 0); q.rotation.y = Math.PI / 2 - i * (Math.PI / 4); kit.box(q, kit.window, 0.09, 0.16, 0.016, 0, 0.1, 0.345); kit.box(q, WHITE, 0.03, 0.03, 0.016, -0.06, 0.045, 0.345); kit.box(q, WHITE, 0.03, 0.03, 0.016, 0.04, 0.045, 0.345) }
  // The tower, with its rows of white niches.
  const t = kit.group(g, -L / 2 - 0.16, 0, 0), S = 0.38; kit.box(t, BRICK, S, 0.98, S); kit.box(t, '#cfc6b6', S + 0.03, 0.05, S + 0.03)
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; for (const [y, n, h] of [[0.42, 3, 0.09], [0.58, 5, 0.1], [0.74, 6, 0.13]]) for (let i = 0; i < n; i++) kit.box(q, y === 0.74 && i % 2 ? kit.windowOff : WHITE, 0.036, h, 0.012, ((i + 0.5) / n - 0.5) * S * 0.88, y, S / 2); kit.box(q, a === 3 ? '#4d3a34' : kit.windowOff, 0.1, 0.16, 0.014, 0, a === 3 ? 0.03 : 0.2, S / 2); if (a === 3) kit.cut(q, '#4d3a34', [[-0.05, 0], [0.05, 0], [0, 0.06]], 0.014, 0, 0.19, S / 2) }
  kit.box(t, '#5a4a48', S + 0.05, 0.03, S + 0.05, 0, 0.965, 0)
  // Tessin's hood: a bell, a ring of openings, a clock on every side, and an obelisk that nobody trusted.
  const square = (r: number[][]) => { const m = kit.lathe(t, DARK, r.map(([a, b]) => [a, b]), 0, 0, 0, 4); m.rotation.y = Math.PI / 4; m.traverse((o) => { if (o instanceof T.Mesh) o.geometry = o.geometry.toNonIndexed(), o.geometry.computeVertexNormals() }); return m }
  square([[0.295, 0.99], [0.285, 1.03], [0.21, 1.1], [0.19, 1.14], [0.19, 1.26], [0.225, 1.275], [0.21, 1.3], [0.135, 1.36], [0.125, 1.42], [0.03, 2.08], [0, 2.09]])
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; for (const x of [-0.07, 0, 0.07]) kit.box(q, '#8a7a6a', 0.03, 0.08, 0.012, x, 1.155, 0.132); const f = kit.disk(q, '#26242c', 0.05, 0.016, 0, 1.05, 0.165, 0.05, 16); f.rotation.x = Math.PI / 2 - 0.45; const r = kit.ring(q, GOLD, 0.05, 0.006, 0, 1.05, 0.182); r.rotation.x = -0.45 }
  kit.ball(t, GOLD, 0.026, 0, 2.11, 0); kit.box(t, GOLD, 0.01, 0.1, 0.01, 0, 2.12, 0); kit.box(t, GOLD, 0.05, 0.01, 0.01, 0, 2.18, 0); kit.cut(t, GOLD, [[-0.03, 0], [0.025, 0], [0.035, 0.03], [0.005, 0.015], [-0.035, 0.04]], 0.006, 0, 2.215, 0)
  // Seventeen metres above the floor there is a small tower for the sacristy; it is only copper here.
  kit.disk(g, COPPER, 0.05, 0.12, 0.42, 0.66, 0, 0.05, 6); kit.cone(g, COPPER, 0.065, 0.12, 0.42, 0.78, 0, 6); return g
}
/** Västerås slott: four storeys of red brick on a slope, with a low roof of copper and a flag. */
export function castle(kit: Kit, p: P) {
  const g = kit.group(p), W = 0.98, D = 0.86, H = 0.52; for (const [x, z, w, d] of [[0, D / 2 - 0.13, W, 0.26], [0, -D / 2 + 0.13, W, 0.26], [-W / 2 + 0.13, 0, 0.26, D], [W / 2 - 0.13, 0, 0.26, D]]) { kit.box(g, '#a14c39', w, H, d, x, 0, z); kit.box(g, WHITE, w + 0.02, 0.018, d + 0.02, x, H - 0.012, z); const r = hip(kit, g, '#8fb5a2', w + 0.03, d + 0.03, 0.09, H, 0.5); r.position.x = x; r.position.z = z }
  around(kit, g, W, D, [0.09, 0.24, 0.38], 8, 7, [0.034, 0.07], '#d9cdb8'); kit.box(g, '#8f8578', W + 0.05, 0.05, D + 0.05); kit.box(g, '#a14c39', 0.32, 0.72, 0.32, -W / 2 + 0.18, 0, -D / 2 + 0.18); hip(kit, g, '#8fb5a2', 0.36, 0.36, 0.12, 0.72, 0.4).position.set(-W / 2 + 0.18, 0.72, -D / 2 + 0.18); kit.box(g, '#4d3a34', 0.1, 0.15, 0.02, 0.05, 0.03, D / 2); kit.box(g, WHITE, 0.13, 0.03, 0.03, 0.05, 0.18, D / 2); return g
}
/** The town hall of 1959: pale stone in three wings, and a slender tower with 47 bells and four flags. */
export function townHall(kit: Kit, p: P) {
  const g = kit.group(p), c = '#e9e2d0'; for (const [x, z, w, d, h] of [[0.18, -0.25, 1.15, 0.24, 0.36], [0.62, 0.12, 0.24, 0.6, 0.3], [-0.12, 0.12, 0.62, 0.22, 0.24]]) { const q = kit.group(g, x, 0, z); kit.box(q, c, w, h, d); kit.box(q, '#6f9484', w + 0.02, 0.02, d + 0.02, 0, h, 0); around(kit, q, w, d, h > 0.33 ? [0.05, 0.15, 0.25] : [0.06, 0.17], Math.round(w / 0.075), Math.round(d / 0.08), [0.032, 0.062], '#d9d0ba') }
  const t = kit.group(g, -0.22, 0, -0.12), S = 0.19; kit.box(t, '#f0e9d8', S, 1.34, S); for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; for (const x of [-0.045, 0, 0.045]) kit.box(q, '#3a3436', 0.03, 0.24, 0.01, x, 1.0, S / 2); for (let i = 0; i < 8; i++) kit.box(q, kit.windowOff, 0.018, 0.045, 0.01, 0, 0.3 + i * 0.08, S / 2); const f = kit.ring(q, '#4a4448', 0.038, 0.006, 0, 0.93, S / 2 + 0.004); void f }
  kit.box(t, '#d9d0ba', S + 0.02, 0.02, S + 0.02, 0, 1.33, 0); const bells = [0, 1, 2].map((i) => { const b = kit.live(t, -0.045 + i * 0.045, 1.2, S / 2 - 0.005); kit.lathe(b, '#b08a4c', [[0.024, -0.05], [0.017, -0.035], [0.013, -0.005], [0, 0]], 0, 0, 0, 8); return b })
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { kit.rod(t, WHITE, [x * 0.08, 1.35, z * 0.08], [x * 0.08, 1.5, z * 0.08], 0.005); kit.box(t, '#e7e9ee', 0.07, 0.04, 0.004, x * 0.08 + 0.038, 1.45, z * 0.08); kit.box(t, '#c8453a', 0.07, 0.012, 0.006, x * 0.08 + 0.038, 1.464, z * 0.08) }
  return Object.assign(g, { bells })
}
/** Skrapan, 1.72 tall: a beige half, and a half of green glass with its top cut off aslant. The front looks along +z. */
export const TALL = 1.62
export function skrapan(kit: Kit, p: P) {
  const g = kit.group(p), glass = '#5f9f9c'; kit.box(g, '#c9a892', 0.78, 0.2, 0.62, 0, 0, -0.1); rows(kit, g, 0.74, 0.21, [0.05], 9, [0.055, 0.1], '#8a6a5a'); kit.box(g, '#cdb09a', 0.3, TALL, 0.42, -0.14, 0, -0.02); kit.box(g, '#d8bfa9', 0.32, 0.02, 0.44, -0.14, TALL, -0.02); for (let i = 0; i < 16; i++) kit.box(g, i % 5 === 2 ? kit.window : kit.windowOff, 0.24, 0.045, 0.43, -0.14, 0.26 + i * 0.083, -0.02)
  kit.cut(g, glass, [[0.0, 0.2], [0.32, 0.2], [0.32, TALL - 0.2], [0.02, TALL + 0.12], [0, TALL + 0.12]], 0.34, 0, 0, -0.08); for (let i = 0; i < 17; i++) kit.box(g, '#86bdb8', i > 14 ? 0.2 : 0.324, 0.008, 0.35, i > 14 ? 0.1 : 0.162, 0.28 + i * 0.08, -0.08); for (const x of [0.11, 0.215]) kit.box(g, '#86bdb8', 0.007, TALL - 0.36, 0.35, x, 0.2, -0.08); kit.rod(g, '#dfe3e6', [0.03, TALL + 0.1, -0.12], [0.03, TALL + 0.36, -0.12], 0.007); return g
}
/** Asea's old head office with its tall dark tower, called Ottar. */
export function ottar(kit: Kit, p: P) {
  const g = kit.group(p), w = 1.2; kit.box(g, '#8f8578', w + 0.02, 0.05, 0.36); kit.box(g, BRICK, w, 0.5, 0.34); rows(kit, g, w * 0.95, 0.17, [0.08, 0.2, 0.32, 0.42], 13, [0.042, 0.066]); const back = kit.group(g); back.rotation.y = Math.PI; rows(kit, back, w * 0.95, 0.17, [0.08, 0.2, 0.32, 0.42], 13, [0.042, 0.066]); ridge(kit, g, '#a4553c', w + 0.04, 0.4, 0.15, 0, 0.5); for (const s of [-1, 1]) { const q = kit.group(g); q.rotation.y = (s * Math.PI) / 2; rows(kit, q, 0.3, w / 2, [0.08, 0.2, 0.32], 3, [0.04, 0.066]) }
  const t = kit.group(g, -w / 2 - 0.04, 0, 0.025); kit.box(t, '#7d3a2b', 0.3, 0.98, 0.32); kit.box(t, '#6a3226', 0.33, 0.04, 0.35, 0, 0.97, 0); kit.box(t, '#7d3a2b', 0.2, 0.12, 0.22, 0, 1.0, 0); kit.box(t, COPPER, 0.22, 0.02, 0.24, 0, 1.12, 0); for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; for (let i = 0; i < 6; i++) kit.box(q, i % 3 ? kit.window : kit.windowOff, 0.03, 0.07, 0.01, a % 2 ? 0 : -0.06, 0.12 + i * 0.1, a % 2 ? 0.15 : 0.16); const c = kit.disk(q, '#fffbea', 0.075, 0.012, 0, 0.82, a % 2 ? 0.15 : 0.16, 0.075, 20); c.rotation.x = Math.PI / 2; kit.box(q, '#23232b', 0.01, 0.052, 0.006, 0, 0.82, a % 2 ? 0.166 : 0.176); kit.box(q, '#23232b', 0.036, 0.01, 0.006, 0.014, 0.82, a % 2 ? 0.166 : 0.176) }
  return g
}
/** A hall of the electrical works, with a sawtooth roof. */
export function works(kit: Kit, p: P, x: number, z: number, y: number, w: number, d: number, turn = 0, c = BRICK) { const g = kit.group(p, x, y, z); g.rotation.y = turn; kit.box(g, c, w, 0.22, d); rows(kit, g, w * 0.95, d / 2, [0.06], Math.round(w / 0.11), [0.06, 0.1]); const n = Math.max(1, Math.round(w / 0.22)); for (let i = 0; i < n; i++) { const u = (i + 0.5) * (w / n) - w / 2; kit.cut(g, '#8b8580', [[-w / n / 2, 0], [w / n / 2, 0], [-w / n / 2, 0.11]], d, u, 0.22, 0); kit.box(g, kit.window, 0.01, 0.07, d * 0.9, u - w / n / 2 - 0.002, 0.235, 0) } return g }
/** The steam power station, seen from the inlet (+z): the tall tower where the biggest boilers hung, and next to it a hall whose front can be taken away. */
export function plant(kit: Kit, p: P) {
  const g = kit.group(p), red = '#b04b38'; const t = kit.group(g, -0.62, 0, -0.22)
  kit.box(t, '#a04231', 0.96, 0.46, 0.72); kit.box(t, '#8f8a86', 0.98, 0.02, 0.74, 0, 0.46, 0); rows(kit, t, 0.9, 0.36, [0.07, 0.2, 0.33], 9, [0.045, 0.075], '#5f4038'); kit.box(t, red, 0.84, 0.98, 0.6, 0, 0.46, -0.02)
  for (const [a, w, off] of [[0, 0.84, 0.28], [Math.PI, 0.84, 0.32], [Math.PI / 2, 0.6, 0.42], [-Math.PI / 2, 0.6, 0.42]]) { const q = kit.group(t); q.rotation.y = a; const n = w > 0.7 ? 6 : 4; for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w * 0.84; kit.box(q, '#6f8b98', 0.036, 0.72, 0.012, x, 0.52, off); for (let k = 0; k < 6; k++) kit.box(q, k % 3 === i % 3 ? kit.window : kit.windowOff, 0.034, 0.07, 0.018, x, 0.55 + k * 0.115, off) } kit.box(q, '#d8d3c8', w * 0.9, 0.055, 0.014, 0, 1.3, off); for (let i = 0; i < 7; i++) kit.box(q, kit.windowOff, w * 0.1, 0.036, 0.018, ((i + 0.5) / 7 - 0.5) * w * 0.86, 1.31, off) }
  kit.box(t, '#a5a19c', 0.9, 0.03, 0.66, 0, 1.44, -0.02); kit.box(t, '#8f8a86', 0.84, 0.05, 0.6, 0, 1.47, -0.02); for (const x of [-0.2, 0.26]) kit.disk(t, '#a8392c', 0.055, 0.2, x, 1.5, -0.02, 0.05, 14); kit.box(t, '#2b2d33', 0.12, 0.12, 0.02, 0.2, 0, 0.36)
  return g
}
/** The railway station of 1875 and later: long, pale yellow, with a roof of tiles. */
export function station(kit: Kit, p: P) { const g = kit.group(p), w = 1.0; kit.box(g, '#e6cf9c', w, 0.24, 0.22); rows(kit, g, w * 0.95, 0.11, [0.06, 0.15], 10, [0.04, 0.05]); ridge(kit, g, '#8a4a3a', w + 0.04, 0.27, 0.09, 0, 0.24); for (const x of [-0.36, 0, 0.36]) { kit.box(g, '#e6cf9c', 0.2, 0.32, 0.26, x, 0, 0); rows(kit, g, 0.18, 0.13, [0.06, 0.2], 2, [0.045, 0.07], WHITE, x); hip(kit, g, '#8a4a3a', 0.24, 0.3, 0.09, 0.32, 0.3).position.x = x } kit.disk(g, '#fffdf4', 0.036, 0.012, 0, 0.29, 0.131, 0.036, 14).rotation.x = Math.PI / 2; return g }
/** The concert hall: glass and pale stone. */
export function concertHall(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#e4ddd0', 0.86, 0.26, 0.62); kit.box(g, kit.glow('#ffe0a0', '#8fb6c0'), 0.7, 0.2, 0.05, 0, 0.02, 0.31); for (let i = 0; i < 8; i++) kit.box(g, WHITE, 0.012, 0.21, 0.06, -0.35 + i * 0.1, 0.02, 0.312); kit.box(g, '#f3efe6', 0.92, 0.03, 0.74, 0, 0.26, 0.03); kit.box(g, '#c9bba6', 0.42, 0.18, 0.36, -0.08, 0.28, -0.1); kit.box(g, '#8f9a9e', 0.44, 0.02, 0.38, -0.08, 0.46, -0.1); return g }
/** Yellow-brown brick, a slate roof, and a tower with a green hood: the neighbour of the cathedral that is nearly as proud. */
export function savings(kit: Kit, p: P) { const g = kit.group(p), c = '#c99a5a'; kit.box(g, c, 0.44, 0.42, 0.62); around(kit, g, 0.44, 0.62, [0.06, 0.18, 0.3], 4, 6, [0.042, 0.072], '#e9d6ae'); hip(kit, g, '#5b636b', 0.48, 0.66, 0.2, 0.42, 0.45); const t = kit.group(g, -0.124, 0, 0.225); kit.box(t, c, 0.2, 0.72, 0.2); kit.box(t, '#e9d6ae', 0.22, 0.02, 0.22, 0, 0.71, 0); kit.lathe(t, '#5f9c88', [[0.14, 0.73], [0.13, 0.8], [0.07, 0.87], [0.06, 0.93], [0.075, 0.94], [0.04, 1.0], [0.01, 1.08], [0, 1.14]], 0, 0, 0, 8); for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; kit.disk(q, '#fffdf4', 0.04, 0.012, 0, 0.62, 0.1, 0.04, 14).rotation.x = Math.PI / 2 } return g }

/** A town house of plaster, `n` windows wide, with a red roof. Its front looks along +z. */
export function stone(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), f = h > 0.5 ? 4 : h > 0.34 ? 3 : 2; kit.box(g, '#a9a194', w + 0.016, 0.045, d + 0.016); kit.box(g, wall, w, h, d); kit.box(g, WHITE, w + 0.02, 0.016, d + 0.02, 0, h - 0.012, 0)
  around(kit, g, w, d, Array.from({ length: f }, (_, k) => (h / f) * k + (h / f) * 0.28 + (k ? 0 : 0.012)), Math.max(3, Math.round(w / 0.105)), Math.max(2, Math.round(d / 0.115)), [0.04, (h / f) * 0.5], i % 3 ? WHITE : '#e6dccb')
  if (i % 5 === 3) { kit.box(g, '#9aa0a2', w - 0.02, 0.03, d - 0.02, 0, h, 0); kit.box(g, '#b8bcbc', 0.12, 0.06, 0.1, w * 0.2, h + 0.03, 0) } else { hip(kit, g, [TILE, '#c25c39', '#6a5c5a', '#d97a4a', '#b5523a'][i % 5], w + 0.035, d + 0.035, 0.15, h, 0.5); kit.box(g, '#a4594a', 0.05, 0.16, 0.05, w * (i % 2 ? 0.24 : -0.22), h + 0.05, -0.03) }
  return g
}
/** White flats by the harbour, stepping down to the water (+z). */
export function terrace(kit: Kit, p: P, x: number, z: number, y: number, turn = 0) { const g = kit.group(p, x, y, z); g.rotation.y = turn; for (let i = 0; i < 4; i++) { const h = 0.62 - i * 0.1; kit.box(g, '#f1efe8', 0.3, h, 0.17, 0, 0, -0.26 + i * 0.17); kit.box(g, '#8f999d', 0.31, 0.014, 0.18, 0, h, -0.26 + i * 0.17); for (let k = 0; k * 0.1 < h - 0.1; k++) for (const s of [-1, 1]) kit.box(g, (i + k) % 3 ? kit.windowOff : kit.window, 0.012, 0.05, 0.09, s * 0.15, 0.04 + k * 0.1, -0.26 + i * 0.17) } for (let k = 0; k < 3; k++) { kit.box(g, kit.window, 0.22, 0.05, 0.012, 0, 0.04 + k * 0.1, 0.337); kit.box(g, '#cfd6d8', 0.26, 0.02, 0.05, 0, 0.022 + k * 0.1, 0.355) } return g }
/** The round white office by the harbour. */
export function round(kit: Kit, p: P, x: number, z: number, y: number) { const g = kit.group(p, x, y, z); for (let i = 0; i < 7; i++) { kit.disk(g, '#f2f0ea', 0.36, 0.075, 0, i * 0.115, 0, 0.36, 26); kit.disk(g, i % 3 ? kit.windowOff : kit.window, 0.345, 0.05, 0, i * 0.115 + 0.075, 0, 0.345, 26) } kit.disk(g, '#dfe0dc', 0.36, 0.03, 0, 0.8, 0, 0.36, 26); kit.disk(g, '#f2f0ea', 0.2, 0.07, 0.03, 0.83, 0, 0.2, 18); return g }

/** A sailing boat with its sail down, or up. Looks along +x, .3 long. */
export function yacht(kit: Kit, p: P, c = '#fbfbf8', sail = false) { const g = kit.group(p); kit.area(g, c, [[-0.13, -0.036], [0.05, -0.04], [0.16, 0], [0.05, 0.04], [-0.13, 0.036]], { y: 0, h: 0.035, soft: false }); kit.box(g, '#d9dee2', 0.1, 0.022, 0.045, -0.005, 0.034, 0); kit.rod(g, '#e9ecef', [0.03, 0.03, 0], [0.03, 0.38, 0], 0.005); if (sail) { kit.cut(g, '#fffdf6', [[0.02, 0.09], [0.02, 0.37], [-0.12, 0.085]], 0.006); kit.cut(g, '#fff8ea', [[0.045, 0.06], [0.04, 0.33], [0.15, 0.05]], 0.006) } else kit.rod(g, '#3f6fa8', [0.03, 0.08, 0], [-0.11, 0.075, 0], 0.011); return g }
/** One of the white ships that go to the islands, looking along +x, .95 long. Older than most of its passengers. */
export function steamer(kit: Kit, p: P) { const g = kit.live(p), o: P2[] = [[-0.45, -0.07], [-0.3, -0.105], [0.25, -0.1], [0.5, 0], [0.25, 0.1], [-0.3, 0.105], [-0.45, 0.07]]; kit.area(g, '#a8402f', o, { y: -0.04, h: 0.07, soft: false }); kit.area(g, '#fbfaf5', o.map(([x, z]): P2 => [x * 1.02, z * 1.05]), { y: 0.03, h: 0.075, soft: false }); kit.box(g, '#fbfaf5', 0.62, 0.09, 0.16, -0.06, 0.1, 0); for (let i = 0; i < 9; i++) kit.box(g, kit.window, 0.04, 0.04, 0.166, -0.33 + i * 0.067, 0.125, 0); kit.box(g, '#d8d2c4', 0.68, 0.014, 0.2, -0.05, 0.19, 0); kit.box(g, '#fbfaf5', 0.12, 0.08, 0.12, 0.17, 0.2, 0); kit.box(g, kit.window, 0.122, 0.03, 0.1, 0.172, 0.235, 0); kit.disk(g, '#e0b04a', 0.032, 0.14, -0.04, 0.2, 0, 0.029, 12); kit.disk(g, '#2b2b30', 0.031, 0.03, -0.04, 0.34, 0, 0.03, 12); kit.rod(g, '#8a6238', [0.32, 0.1, 0], [0.32, 0.42, 0], 0.007); kit.box(g, '#1267a8', 0.07, 0.045, 0.005, -0.47, 0.21, 0); kit.box(g, '#fbcb16', 0.07, 0.01, 0.008, -0.47, 0.228, 0); kit.rod(g, WHITE, [-0.435, 0.1, 0], [-0.435, 0.265, 0], 0.004); return g }

/** Anundshög with its rune stone, a row of stones along an old road, and two ships of stone, end to end. */
export function mound(kit: Kit, p: P) {
  const g = kit.group(p); kit.lathe(g, '#8fae52', [[0.62, 0], [0.5, 0.11], [0.33, 0.24], [0.16, 0.31], [0, 0.325]], 0, 0, -0.35, 22); kit.lathe(g, '#a9b85a', [[0.2, 0.3], [0.1, 0.324], [0, 0.33]], 0, 0, -0.35, 14)
  for (const x0 of [-0.42, 0.42]) for (let i = 0; i < 18; i++) { const u = -1 + ((i >> 1) / 8) * 2, s = i % 2 ? 1 : -1, big = Math.abs(u) > 0.95; if (big && s < 0) continue; const b = kit.box(g, ['#a8a49c', '#94918c', '#b5b0a6'][i % 3], 0.04, 0.07 + 0.09 * Math.abs(u) ** 3, 0.035, x0 + u * 0.38, -0.01, 0.52 + s * 0.12 * (1 - u * u)); b.rotation.y = i * 0.7 }
  const r = kit.box(g, '#b9ab98', 0.08, 0.24, 0.03, -0.72, -0.01, 0.24); r.rotation.y = 0.3; for (const x of [-0.02, 0.02]) kit.box(g, '#b8432f', 0.007, 0.15, 0.036, -0.72 + x, 0.03, 0.242).rotation.y = 0.3; return g
}
/** A rock with a flat face that somebody has written on. `lines` is how much text there is room for. */
export function slab(kit: Kit, p: P, w: number, h: number, i: number) { const g = kit.live(p), s = kit.mesh(g, new T.DodecahedronGeometry(0.5, 0), ['#a19d98', '#8f8c8a', '#aaa59c'][i % 3], 0, h * 0.42, 0); s.scale.set(w * 1.15, h * 1.15, w * 0.62); s.rotation.y = 0.3 * i; const face = kit.box(g, '#b9b4ab', w * 0.74, h * 0.6, 0.03, 0, h * 0.2, w * 0.27); face.rotation.x = -0.1; return g }

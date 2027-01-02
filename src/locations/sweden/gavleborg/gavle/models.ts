// The things of Gävle: a castle that lost its towers, a church that leans, a green engine, a boat for the whole family, and everything else under snow.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import { DRIFT, SNOW } from '../ground'

type P = T.Object3D
export const WHITE = '#f3f1ea', OCHRE = '#e6b450', DARK = '#4a4c55', GOLD = '#e2b04a', LOG = '#b5895a', BLUE = '#2f5f9a'

/** Rows of windows on a wall that looks along +z. */
const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, [a, b]: P2, trim = WHITE, x0 = 0) => { for (const y of ys) for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, a + 0.018, b + 0.02, 0.012, x, y - 0.01, z); kit.box(g, dice(i, y * 9 + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.02, x, y, z) } }
const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, size: P2, trim = WHITE) => { for (const [a, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { const q = kit.group(g); q.rotation.y = a; rows(kit, q, len * 0.92, off / 2, ys, n, size, trim) } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }

/** A lime tree in December: bare, with hoar frost on every twig, and sometimes with the lights of the season. */
export function frosted(kit: Kit, p: P, x: number, z: number, h: number, y: number, lights = false) {
  const g = kit.group(p, x, y, z), i = Math.floor(dice(x, z) * 9); g.scale.setScalar(h); g.rotation.y = i
  kit.disk(g, '#6b5b56', 0.045, 0.5, 0, 0, 0, 0.026, 6)
  for (let k = 0; k < 5; k++) { const a = k * 1.26 + i; kit.rod(g, '#7a6a66', [0, 0.3 + 0.04 * k, 0], [Math.cos(a) * 0.2, 0.62 + 0.05 * (k % 3), Math.sin(a) * 0.2], 0.012) }
  for (const [u, v, w, r] of [[0, 0.8, 0, 0.21], [0.15, 0.62, 0.06, 0.16], [-0.14, 0.65, -0.07, 0.16], [0.02, 0.58, 0.15, 0.13], [-0.02, 0.6, -0.15, 0.13]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), ['#dfe7f3', '#d3deee', '#e9eff8'][Math.floor(u * 9 + 3 + i) % 3] ?? '#dfe7f3', u, v, w)
  if (lights) for (let k = 0; k < 16; k++) { const a = k * 2.4, r = 0.2 + 0.08 * dice(k, 1), v = 0.48 + 0.5 * (k / 16); kit.ball(g, kit.lit('#ffe2a0'), 0.017, Math.cos(a) * r * (1.25 - v * 0.5), v, Math.sin(a) * r * (1.25 - v * 0.5)) }
  return g
}

/** Gävle slott, nearly a cube since 1750. The stairs are on its north side, which is away from the camera. */
export function castle(kit: Kit, p: P) {
  const g = kit.group(p), W = 0.86, D = 0.8, H = 0.6
  kit.box(g, '#c9c5bb', W + 0.03, 0.03, D + 0.03); kit.box(g, WHITE, W, 0.2, D, 0, 0.02, 0); for (const y of [0.07, 0.12, 0.17]) kit.box(g, '#d9d5c9', W + 0.006, 0.006, D + 0.006, 0, y, 0)
  kit.box(g, OCHRE, W, H - 0.2, D, 0, 0.2, 0); for (const s of [-1, 1]) for (const v of [-1, 1]) kit.box(g, WHITE, 0.05, H - 0.2, 0.05, s * (W / 2 - 0.02), 0.2, v * (D / 2 - 0.02)); kit.box(g, WHITE, W + 0.03, 0.025, D + 0.03, 0, 0.21, 0); kit.box(g, WHITE, W + 0.05, 0.035, D + 0.05, 0, H - 0.03, 0)
  around(kit, g, W, D, [0.065], 7, 6, [0.045, 0.07]); around(kit, g, W, D, [0.265], 7, 6, [0.055, 0.12]); around(kit, g, W, D, [0.445], 7, 6, [0.05, 0.075])
  hip(kit, g, DARK, W + 0.06, D + 0.06, 0.05, H, 0.94); hip(kit, g, SNOW, W + 0.02, D + 0.02, 0.17, H + 0.03, 0.34); for (const [x, z] of [[-0.18, -0.1], [0.2, 0.08], [0.05, -0.16]]) { kit.box(g, '#a4594a', 0.075, 0.18, 0.075, x, H + 0.08, z); kit.box(g, SNOW, 0.085, 0.022, 0.085, x, H + 0.26, z) }
  for (let i = 0; i < 4; i++) kit.box(g, '#b9b5ab', 0.26 - i * 0.02, 0.02, 0.15 - i * 0.03, 0, i * 0.02, -D / 2 - 0.07 + i * 0.012); kit.box(g, '#6b4632', 0.09, 0.14, 0.02, 0, 0.08, -D / 2 - 0.002)
  // The two wings stand at an angle, as if they were listening at the door.
  for (const s of [-1, 1]) { const w = kit.group(g, s * 0.52, 0, -0.52); w.rotation.y = s * 0.32; kit.box(w, OCHRE, 0.34, 0.2, 0.2); kit.box(w, WHITE, 0.36, 0.018, 0.22, 0, 0.19, 0); around(kit, w, 0.34, 0.2, [0.07], 4, 2, [0.04, 0.07]); hip(kit, w, SNOW, 0.37, 0.23, 0.1, 0.2, 0.4) }
  return g
}

/** Heliga Trefaldighets kyrka. The tower is in the west (-x) and turns on the edge of its own foot: `tower.rotation.z` is how much it leans. */
export function church(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.12, D = 0.5, H = 0.36
  kit.box(g, WHITE, W, H, D, 0.22, 0, 0); kit.box(g, '#d9d5c9', W + 0.02, 0.03, D + 0.02, 0.22, 0, 0); hip(kit, g, DARK, W + 0.05, D + 0.06, 0.03, H, 0.95); const lid = hip(kit, g, SNOW, W + 0.03, D + 0.04, 0.32, H + 0.02, 0.05); lid.position.x = 0.22; g.children.at(-2)!.position.x = 0.22
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = -0.18 + i * 0.2; kit.box(g, '#cfcabd', 0.075, 0.2, 0.012, x, 0.075, s * (D / 2 + 0.002)); kit.box(g, kit.window, 0.055, 0.18, 0.02, x, 0.085, s * (D / 2 + 0.002)); if (i < 4) { const b = kit.cut(g, WHITE, [[0, 0], [0.09, 0], [0, 0.24]], 0.045, x + 0.1, 0, s * (D / 2)); b.rotation.y = -s * Math.PI / 2 } }
  kit.rod(g, DARK, [0.22, 0.7, 0], [0.22, 0.86, 0], 0.012); kit.ball(g, GOLD, 0.016, 0.22, 0.87, 0)
  const S = 0.32, tower = kit.live(g, -0.6, 0, 0), t = kit.group(tower, S / 2, 0, 0)
  kit.box(t, WHITE, S, 0.92, S); for (const y of [0.42, 0.9]) kit.box(t, '#e0dcd0', S + 0.035, 0.025, S + 0.035, 0, y, 0)
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; kit.box(q, a === 3 ? '#5b4334' : kit.windowOff, 0.07, 0.13, 0.02, 0, a === 3 ? 0.02 : 0.2, S / 2); kit.box(q, DARK, 0.075, 0.17, 0.02, 0, 0.62, S / 2); kit.box(q, '#e0dcd0', 0.09, 0.012, 0.03, 0, 0.6, S / 2) }
  // The hood, with a clock on every side, and the lantern on top of it.
  kit.lathe(t, DARK, [[0.245, 0.92], [0.24, 0.98], [0.215, 1.06], [0.16, 1.14], [0.1, 1.18], [0.095, 1.2], [0, 1.2]], 0, 0, 0, 8).rotation.y = Math.PI / 8; kit.lathe(t, SNOW, [[0.21, 1.075], [0.165, 1.148], [0.1, 1.19], [0.0, 1.195]], 0, 0.006, 0, 8).rotation.y = Math.PI / 8
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; const rim = kit.disk(q, WHITE, 0.07, 0.03, 0, 1.03, 0.2, 0.07, 16); rim.rotation.x = Math.PI / 2; const f = kit.disk(q, '#23262f', 0.055, 0.034, 0, 1.03, 0.2, 0.055, 16); f.rotation.x = Math.PI / 2; kit.box(q, GOLD, 0.008, 0.04, 0.006, 0, 1.03, 0.236); kit.box(q, GOLD, 0.028, 0.008, 0.006, 0.012, 1.03, 0.236) }
  for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; kit.rod(t, WHITE, [Math.cos(a) * 0.075, 1.19, Math.sin(a) * 0.075], [Math.cos(a) * 0.075, 1.36, Math.sin(a) * 0.075], 0.013) } kit.disk(t, DARK, 0.1, 0.02, 0, 1.35, 0, 0.1, 10); kit.lathe(t, DARK, [[0.1, 1.37], [0.09, 1.42], [0.04, 1.48], [0.022, 1.54], [0, 1.6]], 0, 0, 0, 10); kit.ball(t, '#b08a3c', 0.035, 0, 1.25, 0)
  kit.box(t, GOLD, 0.012, 0.13, 0.012, 0, 1.59, 0); kit.box(t, GOLD, 0.075, 0.012, 0.012, 0, 1.66, 0)
  return Object.assign(g, { tower })
}

/** Rådhuset from 1790: cream, with a clock in a small lantern on the roof. */
export function townHall(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#eddcae'; kit.box(g, '#b9b3a6', 0.6, 0.05, 0.42); kit.box(g, wall, 0.58, 0.42, 0.4, 0, 0.03, 0); for (const y of [0.17, 0.43]) kit.box(g, WHITE, 0.61, 0.018, 0.43, 0, y, 0); around(kit, g, 0.58, 0.4, [0.06, 0.2, 0.32], 7, 4, [0.042, 0.075])
  for (const s of [-1, 1]) { const f = kit.cut(g, WHITE, [[-0.13, 0], [0.13, 0], [0, 0.085]], 0.03, 0, 0.445, s * 0.205); void f; for (const x of [-0.11, -0.04, 0.04, 0.11]) kit.box(g, WHITE, 0.016, 0.26, 0.012, x, 0.185, s * 0.205) }
  hip(kit, g, SNOW, 0.62, 0.44, 0.15, 0.445, 0.4); kit.box(g, wall, 0.12, 0.13, 0.12, 0, 0.55, 0); kit.box(g, WHITE, 0.14, 0.014, 0.14, 0, 0.67, 0); for (const s of [-1, 1]) kit.disk(g, '#fffdf4', 0.036, 0.01, 0, 0.61, s * 0.062, 0.036, 16).rotation.x = (s * Math.PI) / 2; kit.lathe(g, '#5f8f80', [[0.075, 0], [0.07, 0.03], [0.03, 0.07], [0.012, 0.1], [0, 0.16]], 0, 0.684, 0, 10)
  return g
}
/** The theatre at the far end of the esplanade, with its gable towards the town. */
export function theatre(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e9cf96'; kit.box(g, wall, 0.46, 0.38, 0.5); rows(kit, g, 0.42, 0.25, [0.2], 3, [0.075, 0.14]); for (const x of [-0.13, 0, 0.13]) kit.box(g, '#6b4632', 0.06, 0.1, 0.02, x, 0, 0.25); around(kit, g, 0.46, 0.5, [0.06, 0.22], 4, 5, [0.04, 0.08]); kit.box(g, WHITE, 0.49, 0.02, 0.53, 0, 0.37, 0)
  kit.cut(g, wall, [[-0.24, 0], [0.24, 0], [0, 0.13]], 0.5, 0, 0.39, 0); kit.cut(g, WHITE, [[-0.25, 0], [0.25, 0], [0, 0.14]], 0.02, 0, 0.385, 0.25); kit.cut(g, wall, [[-0.19, 0.015], [0.19, 0.015], [0, 0.11]], 0.026, 0, 0.385, 0.25); for (const s of [-1, 1]) kit.box(g, SNOW, 0.29, 0.028, 0.52, s * 0.125, 0.45, -0.01).rotation.z = -s * 0.5; return g
}
/** The concert hall: round, and tiled in blue. */
export function concertHall(kit: Kit, p: P) {
  const g = kit.group(p), tile = '#2f6fb5'; kit.disk(g, tile, 0.42, 0.4, 0, 0.02, 0, 0.42, 36); for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU; kit.box(g, i % 2 ? '#2a66a8' : '#4583c6', 0.05, 0.36, 0.012, Math.sin(a) * 0.416, 0.04, Math.cos(a) * 0.416).rotation.y = a } kit.disk(g, '#d9dde0', 0.44, 0.03, 0, 0.42, 0, 0.44, 36); kit.disk(g, SNOW, 0.41, 0.03, 0, 0.45, 0, 0.38, 36); kit.disk(g, tile, 0.24, 0.12, 0.04, 0.46, -0.05, 0.24, 28); kit.disk(g, SNOW, 0.25, 0.03, 0.04, 0.58, -0.05, 0.23, 28)
  const f = kit.group(g, 0, 0, 0); f.rotation.y = 0.35; kit.box(f, kit.glow('#ffe0a0', '#8fb4c8'), 0.5, 0.16, 0.12, 0, 0.02, 0.4); kit.box(f, '#e9ecee', 0.56, 0.02, 0.18, 0, 0.18, 0.41); kit.box(f, SNOW, 0.54, 0.02, 0.17, 0, 0.2, 0.41); return g
}
/** The railway station, yellow and white, along the platform. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e8c98a'; for (const [z, w, h] of [[0, 0.3, 0.42], [-0.42, 0.24, 0.27], [0.42, 0.24, 0.27]]) { const q = kit.group(g, 0, 0, z); kit.box(q, wall, w, h, z ? 0.6 : 0.34); kit.box(q, WHITE, w + 0.025, 0.018, (z ? 0.6 : 0.34) + 0.02, 0, h - 0.015, 0); around(kit, q, w, z ? 0.6 : 0.34, z ? [0.08] : [0.07, 0.25], 2, z ? 5 : 3, [0.045, 0.09]); hip(kit, q, SNOW, w + 0.05, (z ? 0.6 : 0.34) + 0.05, z ? 0.1 : 0.14, h, 0.4) }
  for (const s of [-1, 1]) kit.disk(g, '#fffdf4', 0.032, 0.012, s * 0.152, 0.385, 0, 0.032, 14).rotation.z = -s * Math.PI / 2; return g
}

/** A small goat, .3 long, looking along +x. White, brown or grey, with horns, a beard and an opinion. */
export function billy(kit: Kit, p: P, coat = '#f1ede2', patch = '#8a6a4c') {
  const g = kit.live(p), body = kit.live(g, 0, 0.13, 0); kit.ball(body, coat, 0.095, 0, 0, 0, 0.058, 0.05); kit.ball(body, patch, 0.06, -0.045, 0.006, 0, 0.056, 0.052); const tail = kit.live(body, -0.095, 0.025, 0); kit.rod(tail, coat, [0, 0, 0], [-0.022, 0.034, 0], 0.012)
  const head = kit.live(body, 0.085, 0.045, 0); kit.rod(head, coat, [-0.03, -0.025, 0], [0.02, 0.05, 0], 0.026); kit.ball(head, coat, 0.036, 0.04, 0.062, 0, 0.026, 0.024); kit.ball(head, '#c9a89a', 0.013, 0.074, 0.055, 0, 0.012, 0.014); kit.cone(head, coat, 0.01, 0.04, 0.052, 0.04, 0, 5).rotation.x = Math.PI
  for (const s of [-1, 1]) { kit.tube(head, '#7a6a58', [[0.016, 0.082, s * 0.012], [-0.006, 0.118, s * 0.018], [-0.038, 0.128, s * 0.026]], 0.007); kit.ball(head, patch, 0.018, 0.012, 0.066, s * 0.032, 0.007, 0.012); kit.ball(head, '#1d1820', 0.0055, 0.05, 0.07, s * 0.021) }
  const legs = [[0.055, 1], [0.055, -1], [-0.06, 1], [-0.06, -1]].map(([x, s]) => { const l = kit.live(g, x, 0.115, s * 0.026); kit.rod(l, coat, [0, 0, 0], [0, -0.095, 0], 0.011); kit.box(l, '#3a322e', 0.02, 0.016, 0.018, 0.003, -0.115, 0); return l })
  return Object.assign(g, { body, head, tail, legs, trot(k: number, much = 0.5) { legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i === 0 || i === 3 ? 0 : Math.PI)) * much)) } })
}

/** A gävlebåt: clinker-built and open, .95 long, looking along +x. `sail` goes up the mast from 0 to 1. */
export function galeas(kit: Kit, p: P) {
  const g = kit.live(p), hull = kit.group(g), o = (k: number): [number, number][] => [[-0.44, -0.09 * k], [-0.3, -0.135 * k], [0.18, -0.14 * k], [0.38, -0.075 * k], [0.47, 0], [0.38, 0.075 * k], [0.18, 0.14 * k], [-0.3, 0.135 * k], [-0.44, 0.09 * k]]
  for (let i = 0; i < 4; i++) { const s = new T.Shape(o(0.8 + i * 0.07).map(([x, y]) => new T.Vector2(x * (0.94 + 0.02 * i), y))); kit.mesh(hull, new T.ExtrudeGeometry(s, { depth: 0.032, bevelEnabled: false }).rotateX(-Math.PI / 2), ['#8a5f3c', '#7a5233'][i % 2], 0, -0.03 + i * 0.03, 0) }
  const rail = o(1).map(([x, y]): P3 => [x, 0.1, y]); kit.tube(hull, '#5f3f28', rail, 0.013, true); kit.area(hull, '#c79a63', o(0.86).map(([x, z]): P2 => [x * 0.96, z]), { y: 0.082, h: 0.012, soft: false })
  kit.rod(hull, '#6b4a30', [0.1, 0.06, 0], [0.1, 0.92, 0], 0.014); kit.rod(hull, '#6b4a30', [0.44, 0.1, 0], [0.6, 0.17, 0], 0.01); kit.box(hull, '#5f3f28', 0.02, 0.2, 0.012, -0.45, -0.03, 0)
  const sail = kit.live(g, 0.1, 0.24, 0); kit.rod(sail, '#7a5638', [-0.02, 0.6, -0.27], [-0.02, 0.6, 0.27], 0.01)
  const cloth = new T.PlaneGeometry(0.5, 0.58, 10, 8).rotateY(Math.PI / 2), v = cloth.attributes.position; for (let i = 0; i < v.count; i++) { const y = v.getY(i) / 0.58, z = v.getZ(i) / 0.5; v.setX(i, 0.09 * Math.cos(z * Math.PI) * Math.cos(y * Math.PI)) } cloth.computeVertexNormals(); kit.mesh(sail, cloth, new T.MeshStandardMaterial({ color: '#efe3c6', roughness: 0.9, side: T.DoubleSide }), -0.02, 0.3, 0)
  for (const s of [-1, 1]) kit.rod(hull, '#4a3a30', [0.1, 0.9, 0], [-0.06, 0.1, s * 0.12], 0.0035)
  return Object.assign(g, { sail, DECK: 0.095, hoist(k: number) { sail.visible = k > 0.02; sail.scale.y = Math.max(0.02, k) } })
}

/** Prins August, 1856: green, with a tall chimney, brass, and hardly anything for the driver to hide behind. Looks along +x, .95 long with the tender. */
export function august(kit: Kit, p: P) {
  const g = kit.live(p), green = '#2f7a4c', deep = '#235c3a', brass = '#e6b84c', black = '#26262c', red = '#a83a2c'
  kit.box(g, red, 0.52, 0.03, 0.1, 0.02, 0.085, 0); const along = (m: T.Object3D) => { m.rotation.z = Math.PI / 2; return m }
  along(kit.disk(g, green, 0.066, 0.36, 0.2, 0.18, 0, 0.066, 18)); for (const x of [0.17, 0.05, -0.07]) along(kit.disk(g, brass, 0.0685, 0.009, x, 0.18, 0, 0.0685, 18)); along(kit.disk(g, black, 0.071, 0.05, 0.25, 0.18, 0, 0.071, 18)); kit.box(g, green, 0.11, 0.17, 0.13, -0.2, 0.095, 0); kit.box(g, brass, 0.115, 0.008, 0.134, -0.2, 0.225, 0)
  kit.disk(g, black, 0.022, 0.17, 0.225, 0.24, 0, 0.026, 12); kit.disk(g, brass, 0.036, 0.022, 0.225, 0.405, 0, 0.034, 12); kit.lathe(g, brass, [[0.036, 0], [0.034, 0.05], [0.026, 0.075], [0, 0.085]], 0.0, 0.24, 0, 14); kit.disk(g, brass, 0.009, 0.06, -0.2, 0.26, 0, 0.007, 8)
  kit.box(g, green, 0.012, 0.14, 0.15, -0.265, 0.24, 0); for (const s of [-1, 1]) kit.ball(g, kit.window, 0.02, -0.258, 0.335, s * 0.042, 0.02, 0.02); kit.box(g, '#6b4a35', 0.14, 0.014, 0.15, -0.32, 0.105, 0); for (const s of [-1, 1]) { kit.rod(g, brass, [-0.27, 0.2, s * 0.074], [-0.39, 0.2, s * 0.074], 0.005); kit.box(g, deep, 0.1, 0.07, 0.008, -0.31, 0.115, s * 0.073) }
  for (const s of [-1, 1]) { kit.disk(g, black, 0.013, 0.02, 0.29, 0.085, s * 0.04, 0.013, 8); kit.cut(g, brass, [[-0.075, 0], [0.075, 0], [0.05, 0.045], [-0.05, 0.045]], 0.006, -0.06, 0.118, s * 0.077) } kit.box(g, red, 0.02, 0.035, 0.17, 0.285, 0.07, 0); kit.ball(g, kit.lit('#fff2c0'), 0.018, 0.3, 0.135, 0)
  // The tender, with wood in it.
  const t = kit.group(g, -0.56, 0, 0); kit.box(t, red, 0.28, 0.025, 0.1, 0, 0.085, 0); kit.box(t, green, 0.27, 0.1, 0.15, 0, 0.11, 0); kit.box(t, brass, 0.275, 0.007, 0.154, 0, 0.195, 0); for (let i = 0; i < 9; i++) kit.rod(t, ['#a9794c', '#8f6238', '#b98a58'][i % 3], [-0.11 + (i % 5) * 0.052, 0.215 + 0.03 * Math.floor(i / 5), -0.055], [-0.11 + (i % 5) * 0.052, 0.215 + 0.03 * Math.floor(i / 5), 0.055], 0.018)
  const wheels = [[0.2, 0.045], [0.03, 0.078], [-0.14, 0.078], [-0.47, 0.048], [-0.65, 0.048]].flatMap(([x, r]) => [-1, 1].map((s) => { const w = kit.live(g, x, r, s * 0.062); kit.ring(w, red, r * 0.86, r * 0.15); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; kit.rod(w, red, [0, 0, 0], [Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, 0], 0.005) } const hub = kit.disk(w, brass, 0.014, 0.02, 0, 0, -0.01, 0.014, 8); hub.rotation.x = Math.PI / 2; return { w, r } }))
  const rods = [-1, 1].map((s) => { const q = kit.live(g, -0.055, 0.078, s * 0.082); kit.box(q, '#c9ccd2', 0.2, 0.014, 0.008); return q })
  return Object.assign(g, { /** How far it has rolled. */ roll(d: number) { for (const { w, r } of wheels) w.rotation.z = -d / r; rods.forEach((q, i) => { const a = -d / 0.078 + i * 1.57; q.position.set(-0.055 + Math.cos(a) * 0.035, 0.072 + Math.sin(a) * 0.035, q.position.z) }) } })
}

/** A small helicopter, .85 long, looking along +x. The rope hangs from its belly. */
export function helicopter(kit: Kit, p: P) {
  const g = kit.live(p), c = '#e9edf0', deep = '#c9402f'; kit.ball(g, c, 0.2, 0, 0, 0, 0.13, 0.12); kit.ball(g, '#7fb0cc', 0.125, 0.105, 0.012, 0, 0.1, 0.105); kit.box(g, deep, 0.26, 0.02, 0.243, -0.05, -0.03, 0); kit.rod(g, c, [-0.15, 0.03, 0], [-0.56, 0.07, 0], 0.028); kit.cut(g, deep, [[-0.6, 0.05], [-0.52, 0.05], [-0.56, 0.2], [-0.63, 0.2]], 0.018); kit.box(g, deep, 0.05, 0.012, 0.18, -0.5, 0.06, 0)
  for (const s of [-1, 1]) { kit.rod(g, '#4a4f58', [-0.14, -0.185, s * 0.105], [0.18, -0.185, s * 0.105], 0.011); for (const x of [-0.08, 0.1]) kit.rod(g, '#4a4f58', [x, -0.09, s * 0.06], [x, -0.185, s * 0.105], 0.009) } kit.rod(g, '#4a4f58', [0, 0.1, 0], [0, 0.19, 0], 0.017)
  const blades = kit.live(g, 0, 0.19, 0); for (const a of [0, 1]) { const b = kit.box(blades, '#3a3f49', 1.05, 0.008, 0.045); b.rotation.y = (a * Math.PI) / 2 } const back = kit.live(g, -0.585, 0.13, 0.022); for (const a of [0, 1]) kit.box(back, '#3a3f49', 0.17, 0.015, 0.006, 0, 0, 0).rotation.z = (a * Math.PI) / 2
  return Object.assign(g, { spin(t: number) { blades.rotation.y = t * 21; back.rotation.z = t * 29 } })
}
/** A flame with two tongues, .42 high at size 1. */
export function flame(kit: Kit, p: P, i: number) { const f = kit.live(p); kit.cone(f, kit.lit(['#ff8a26', '#ffb43c', '#ff6a1f'][i % 3]), 0.12, 0.42, 0, 0, 0, 7); kit.cone(f, kit.lit('#ffe07a'), 0.07, 0.26, 0, 0.01, 0.045, 7); return f }
/** A barrel lying ready to be rolled, or standing. */
export function barrel(kit: Kit, p: P, r = 0.055, h = 0.13) { const g = kit.live(p); kit.lathe(g, '#a9774a', [[0, 0], [r * 0.82, 0], [r, h * 0.5], [r * 0.82, h], [0, h]], 0, 0, 0, 12); for (const y of [0.18, 0.78]) kit.disk(g, '#5d5a5c', r * 0.93, h * 0.07, 0, h * y, 0, r * 0.93, 12); kit.disk(g, '#c89a68', r * 0.7, 0.004, 0, h, 0, r * 0.7, 12); return g }
/** Snow that the plough has left. */
export const bank = (kit: Kit, p: P, x: number, y: number, z: number, r = 0.12) => kit.ball(p, DRIFT, r, x, y, z, r * 0.42, r * 0.75)
export { DRIFT, SNOW }
/** A house of stone in the straight half of the town: `n` windows wide, with snow on top. Its front looks along +z. */
export function stone(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), f = h > 0.5 ? 4 : h > 0.34 ? 3 : 2; kit.box(g, '#a9a49a', w + 0.009, 0.045, d + 0.009); kit.box(g, wall, w, h, d); kit.box(g, WHITE, w + 0.03, 0.02, d + 0.03, 0, h - 0.015, 0); kit.box(g, WHITE, w + 0.01, 0.01, d + 0.01, 0, h / f + 0.01, 0)
  around(kit, g, w, d, Array.from({ length: f }, (_, k) => (h / f) * k + h / f * 0.28 + (k ? 0 : 0.012)), Math.max(3, Math.round(w / 0.105)), Math.max(2, Math.round(d / 0.115)), [0.04, (h / f) * 0.52], i % 3 ? WHITE : '#e6dccb')
  if (i % 4 === 1) { hip(kit, g, SNOW, w + 0.03, d + 0.03, 0.14, h, 0.6); kit.cut(g, wall, [[-0.09, 0], [0.09, 0], [0.09, 0.05], [0, 0.14], [-0.09, 0.05]], 0.04, 0, h - 0.01, d / 2 - 0.02) } else { hip(kit, g, ['#6b5a58', '#4f5662', '#7a4a40'][i % 3], w + 0.035, d + 0.035, 0.05, h, 0.95); hip(kit, g, SNOW, w - 0.005, d - 0.005, 0.12, h + 0.045, 0.55) }
  for (const s of i % 2 ? [-1, 1] : [1]) { kit.box(g, '#a4594a', 0.05, 0.16, 0.05, s * w * 0.24, h + 0.05, -0.03); kit.box(g, SNOW, 0.056, 0.016, 0.056, s * w * 0.24, h + 0.21, -0.03) }
  return g
}
/** One of the warehouses along the river: brick or wood, a gable to the water, hatches and a hoist. */
export function storehouse(kit: Kit, p: P, wall: string, w = 0.34, h = 0.36, d = 0.5) {
  const g = kit.group(p), up = w * 0.42; kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + up], [-w / 2, h]], d); for (const s of [-1, 1]) { const a = Math.atan2(up, w / 2); kit.box(g, SNOW, w / 2 / Math.cos(a) + 0.05, 0.04, d + 0.05, s * w * 0.255, h + up / 2 - 0.004, 0).rotation.z = -s * a }
  for (const z of [1, -1]) for (let f = 0; f < 3; f++) { kit.box(g, '#4a3a34', 0.07, 0.075, 0.014, 0, 0.03 + f * 0.115, z * d / 2); for (const s of [-1, 1]) if (f) kit.box(g, kit.windowOff, 0.035, 0.05, 0.014, s * w * 0.3, 0.05 + f * 0.115, z * d / 2) } kit.box(g, '#4a3a34', 0.02, 0.02, d + 0.14, 0, h + up * 0.55, 0); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const f of [0, 1]) kit.box(g, kit.windowOff, 0.014, 0.05, 0.035, s * w / 2, 0.07 + f * 0.14, -d * 0.36 + (i * d * 0.72) / 3); return g
}
/** A ship for whatever a town needs in the winter, looking along +x, 1.7 long. */
export function freighter(kit: Kit, p: P, hull = '#2f5f7a') {
  const g = kit.group(p), o: P2[] = [[-0.85, -0.15], [0.55, -0.16], [0.88, 0], [0.55, 0.16], [-0.85, 0.15]]; kit.area(g, '#8f3a30', o, { y: -0.05, h: 0.09, soft: false }); kit.area(g, hull, o.map(([x, z]): P2 => [x * 1.02, z * 1.05]), { y: 0.04, h: 0.13, soft: false }); kit.area(g, '#dfe7ef', o.map(([x, z]): P2 => [x * 0.95, z * 0.86]), { y: 0.165, h: 0.012, soft: false })
  kit.box(g, WHITE, 0.2, 0.26, 0.26, -0.66, 0.17, 0); kit.box(g, kit.window, 0.206, 0.04, 0.24, -0.655, 0.35, 0); kit.box(g, SNOW, 0.23, 0.02, 0.32, -0.66, 0.43, 0); kit.disk(g, '#d8a23a', 0.045, 0.14, -0.72, 0.44, 0, 0.04, 12); for (let i = 0; i < 4; i++) { kit.box(g, i % 2 ? '#b8c2cc' : '#a6b3bf', 0.25, 0.05, 0.22, -0.36 + i * 0.27, 0.175, 0); kit.box(g, SNOW, 0.23, 0.012, 0.2, -0.36 + i * 0.27, 0.225, 0) }
  for (const x of [-0.08, 0.46]) { kit.rod(g, '#e0a83a', [x, 0.17, 0.12], [x, 0.55, 0.12], 0.02); kit.rod(g, '#e0a83a', [x, 0.52, 0.12], [x + 0.28, 0.46, 0.04], 0.013) } kit.rod(g, WHITE, [0.7, 0.17, 0], [0.7, 0.42, 0], 0.01); return g
}

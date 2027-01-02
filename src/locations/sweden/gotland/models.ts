// The things of Gotland: sea stacks, churches with steep black spires, stepped gables, grey sheep, roofs of sedge and pines that the wind has combed.
import * as T from 'three'
import { TAU, dice, lerp, part } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import * as ships from '../../norway/ships'

export const STONE = ['#e2dac6', '#d2c8b0', '#c4b99f', '#ebe5d4'], LIME = '#f3eee0', TAR = '#3b3735', TILE = ['#b5583a', '#a84f35', '#c0674a'], GRASS = '#a3b86a'
type P = T.Object3D

/** Stacks one ring on the next, each a little out of line, so that it looks like layers of old stone. `pts` are radius, height and how far it leans. */
export function rock(kit: Kit, p: P, pts: [r: number, y: number, lean?: number][], seed = 1, { rough = 0.16, sides = 11, colors = STONE, wide = 1 } = {}) {
  const pos: number[] = [], col: number[] = [], c = new T.Color(), at = (i: number, j: number): P3 => { const [r, y, lean = 0] = pts[i], a = (j / sides) * TAU, k = r * (1 + rough * 2 * (dice(j % sides, seed) - 0.5) + rough * (dice(j % sides, i * 7 + seed) - 0.5)); return [Math.cos(a) * k * wide + lean, y, Math.sin(a) * k] }
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < sides; j++) for (const tri of [[at(i, j), at(i + 1, j), at(i, j + 1)], [at(i, j + 1), at(i + 1, j), at(i + 1, j + 1)]]) { c.set(colors[(i * 3 + Math.floor(dice(i, seed) * 4)) % colors.length]).multiplyScalar(0.93 + 0.12 * dice(j, i + seed)); for (const v of tri) { pos.push(...v); col.push(c.r, c.g, c.b) } }
  const [r, y, lean = 0] = pts.at(-1)!; if (r > 0.02) for (let j = 0; j < sides; j++) { c.set(colors[0]); for (const v of [[lean, y, 0] as P3, at(pts.length - 1, j + 1), at(pts.length - 1, j)]) { pos.push(...v); col.push(c.r, c.g, c.b) } }
  return kit.mesh(p, kit.colored(pos, col), '#ffffff')
}
/** A sea stack `h` high: thin where the waves were, thick on top. */
export const rauk = (kit: Kit, p: P, x: number, z: number, h: number, seed: number, fat = 1) => { const lean = (dice(seed, 4) - 0.5) * 0.2 * h, w = h * 0.2 * fat, k = (i: number) => 0.82 + 0.4 * dice(seed, i + 20), m = rock(kit, p, [[w * 1.5, -0.06], [w * 1.25, h * 0.1, lean * 0.1], [w * 0.85 * k(1), h * 0.22, lean * 0.3], [w * 0.7 * k(2), h * 0.36, lean * 0.5], [w * 0.95 * k(3), h * 0.5, lean * 0.9], [w * 0.8 * k(4), h * 0.6, lean], [w * 1.12 * k(5), h * 0.7, lean * 1.4], [w * 1.05 * k(6), h * 0.84, lean * 1.2], [w * 0.7 * k(7), h * 0.94, lean], [w * 0.35, h, lean * 0.7]], seed, { rough: 0.26, sides: 9 }); m.position.set(x, 0, z); m.rotation.y = seed; return m }
/** The one that everybody takes for a dog: two legs, a back, and a head that looks out to sea. Looks along +x. */
export function dogRock(kit: Kit, p: P, h: number) {
  const g = kit.group(p); g.scale.setScalar(h)
  rock(kit, g, [[0.2, -0.06], [0.15, 0.12], [0.13, 0.3], [0.18, 0.42]], 5, { rough: 0.2 }).position.x = -0.24; rock(kit, g, [[0.19, -0.06], [0.14, 0.12], [0.12, 0.3], [0.19, 0.44]], 8, { rough: 0.2 }).position.x = 0.14
  const back = rock(kit, g, [[0.2, 0], [0.3, 0.07], [0.31, 0.16], [0.24, 0.25]], 3, { wide: 1.35 }); back.position.set(-0.06, 0.37, 0); back.scale.z = 0.72
  rock(kit, g, [[0.17, 0], [0.13, 0.12, 0.03], [0.17, 0.2, 0.07], [0.19, 0.3, 0.1], [0.12, 0.4, 0.06]], 6).position.set(0.16, 0.54, 0)
  const nose = rock(kit, g, [[0.1, 0], [0.12, 0.05], [0.07, 0.13]], 9, { wide: 1.5 }); nose.position.set(0.41, 0.72, 0); for (const s of [-1, 1]) kit.cone(g, STONE[1], 0.055, 0.12, 0.17, 0.9, s * 0.08, 5)
  return g
}

/** The steep pyramid on every tower here. */
const spire = (kit: Kit, g: P, w: number, h: number, x: number, y: number, z = 0) => { const m = kit.cone(g, TAR, w * 0.74, h, x, y, z, 4); m.rotation.y = Math.PI / 4; return m }
/** A roof along x. */
export const roof = (kit: Kit, g: P, c: string, long: number, wide: number, up: number, x: number, y: number, z = 0) => { const m = kit.cut(g, c, [[-wide / 2, 0], [wide / 2, 0], [0, up]], long, x, y, z); m.rotation.y = Math.PI / 2; return m }
/** A country church: nave, tower in the west, choir in the east. About .5 long. */
export function church(kit: Kit, p: P, i: number) {
  const g = kit.live(p), red = TILE[i % 3], tall = 0.24 + 0.14 * dice(i, 1), wall = i % 3 ? LIME : '#e3dac4'
  kit.box(g, wall, 0.2, 0.13, 0.15); roof(kit, g, i % 4 ? red : TAR, 0.21, 0.18, 0.1, 0, 0.13); kit.box(g, wall, 0.12, 0.1 + 0.05 * dice(i, 2), 0.11, 0.15, 0, 0); roof(kit, g, i % 4 ? red : TAR, 0.13, 0.135, 0.075, 0.155, 0.1 + 0.05 * dice(i, 2))
  kit.box(g, i % 2 ? '#cfc5ad' : wall, 0.125, tall, 0.125, -0.15, 0, 0); spire(kit, g, 0.14, 0.16 + 0.12 * dice(i, 3), -0.15, tall)
  for (const s of [-1, 1]) { kit.box(g, '#4b4a52', 0.03, 0.05, 0.004, -0.15, tall - 0.08, s * 0.064); kit.box(g, '#5a5148', 0.035, 0.065, 0.004, 0.0, 0, s * 0.076) } kit.ball(g, '#e2b04a', 0.012, -0.15, tall + 0.17 + 0.12 * dice(i, 3), 0)
  return g
}
/** A round-headed opening on a wall that looks along +z. */
export const arch = (kit: Kit, g: P, c: string | T.Material, w: number, h: number, x: number, y: number, z: number, depth = 0.02) => { const o: [number, number][] = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; o.push([(Math.cos(a) * w) / 2, h - w / 2 + (Math.sin(a) * w) / 2 * 1.35]) } const m = kit.cut(g, c, o, depth, x, y, z); return m }
/** Källunge: a small church of the 1100s, with the choir of a cathedral behind it. The choir comes in four layers and a roof, for the masons. */
export function giantChoir(kit: Kit, p: P) {
  const g = kit.live(p), glass = kit.window
  kit.box(g, '#cdc4ae', 0.27, 0.72, 0.27, -0.74, 0, 0); spire(kit, g, 0.31, 0.5, -0.74, 0.72); for (const s of [-1, 1]) for (const [y, h] of [[0.5, 0.13], [0.3, 0.1]]) for (const k of [-0.05, 0.05]) arch(kit, g, '#3d3a40', 0.055, h, -0.74 + k, y, s * 0.136, 0.01)
  for (const y of [0.24, 0.46]) kit.box(g, '#bcb29a', 0.285, 0.02, 0.285, -0.74, y, 0)
  kit.box(g, LIME, 0.4, 0.27, 0.34, -0.42, 0, 0); roof(kit, g, '#5a4d45', 0.42, 0.42, 0.2, -0.42, 0.27); arch(kit, g, '#8c8272', 0.11, 0.17, -0.42, 0, 0.172); arch(kit, g, '#3a302b', 0.07, 0.13, -0.42, 0, 0.178)
  const layers = [0, 1, 2, 3].map((i) => { const o = kit.live(g, 0.13, i * 0.15, 0); kit.box(o, i % 2 ? '#f6f2e6' : LIME, 0.72, 0.151, 0.6); return o })
  // The south door stands in a gable of its own.
  const door = kit.live(g, 0.0, 0, 0.3); kit.cut(door, '#fbf8ee', [[-0.15, 0], [0.15, 0], [0.15, 0.27], [0, 0.47], [-0.15, 0.27]], 0.05); arch(kit, door, '#a59b86', 0.2, 0.28, 0, 0, 0.02); arch(kit, door, '#7d7464', 0.15, 0.25, 0, 0, 0.027); arch(kit, door, '#33291f', 0.1, 0.21, 0, 0, 0.033)
  const panes = kit.live(g); arch(kit, panes, '#a59b86', 0.12, 0.27, 0.34, 0.17, 0.298); arch(kit, panes, glass, 0.08, 0.23, 0.34, 0.19, 0.304); for (const z of [-0.13, 0.13]) { const o = arch(kit, panes, glass, 0.08, 0.27, 0.488, 0.16, z); o.rotation.y = Math.PI / 2 }
  const lid = kit.live(g, 0.13, 0.6, 0); roof(kit, lid, TAR, 0.77, 0.7, 0.5, 0, 0); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) kit.rod(lid, '#4d4744', [-0.37 + i * 0.185, 0.005, s * 0.353], [-0.37 + i * 0.185, 0.5, 0.003 * s], 0.008)
  return Object.assign(g, { courses: layers, door, panes, lid })
}
/** A merchant's house with a stepped gable to the street (+z). */
export function stepped(kit: Kit, p: P, x: number, z: number, w: number, d: number, h: number, turn: number, i: number) {
  const g = kit.group(p, x, 0, z), wall = ['#f1e6cd', '#efe9da', '#e6c890', '#e9d3c0', '#dfe0d2'][i % 5], a = w / 2, n = 4, up = w * 0.75; g.rotation.y = turn
  kit.box(g, wall, w, h, d); const m = kit.cut(g, TILE[i % 3], [[-a * 1.04, 0], [a * 1.04, 0], [0, up * 0.92]], d * 0.96, 0, h, 0); m.name = 'tiles'
  const o: [number, number][] = [[-a, 0], [a, 0]]; for (let k = 0; k < n; k++) { const u = a * (1 - k / n), y = (up * 1.12 * (k + 1)) / n; o.push([u, y], [u - a / n, y]) } for (let k = n - 1; k >= 0; k--) { const u = a * (1 - k / n), y = (up * 1.12 * (k + 1)) / n; if (k < n - 1) o.push([-(u - a / n), y]); o.push([-u, y]) }
  for (const s of [-1, 1]) kit.cut(g, wall, o, 0.025, 0, h, s * (d / 2 - 0.012))
  for (const s of [-1, 1]) for (const [u, v] of [[-0.24, 0.55], [0.24, 0.55], [0, 1.15]]) kit.box(g, v > 1 ? '#5d5148' : kit.window, w * 0.17, h * 0.26, 0.012, u * w, h * v, (s * d) / 2); kit.box(g, '#5d4a3c', w * 0.2, h * 0.36, 0.014, 0, 0, d / 2)
  return g
}

/** Grey, curly, with a black face. Looks along +x. */
export function sheep(kit: Kit, p: P, size = 1, i = 0) {
  const g = kit.live(p), wool = ['#8f8d8c', '#7c7a7b', '#a3a09c', '#6a686a'][i % 4]; g.scale.setScalar(size)
  for (const [x, y, z, r] of [[0, 0.17, 0, 0.1], [-0.08, 0.17, 0.035, 0.075], [-0.08, 0.17, -0.035, 0.075], [0.07, 0.175, 0.035, 0.07], [0.07, 0.175, -0.035, 0.07], [-0.01, 0.22, 0, 0.075]]) kit.ball(g, wool, r, x, y, z)
  for (const x of [-0.07, 0.07]) for (const z of [-0.045, 0.045]) kit.box(g, '#26242a', 0.028, 0.11, 0.028, x, 0, z)
  const head = kit.live(g, 0.13, 0.22, 0); kit.ball(head, '#26242a', 0.05, 0.035, 0, 0, 0.042, 0.036); kit.ball(head, wool, 0.04, 0, 0.03, 0); for (const s of [-1, 1]) { kit.ball(head, '#26242a', 0.025, 0.0, 0.015, s * 0.055, 0.011, 0.014); kit.ball(head, '#ffffff', 0.009, 0.062, 0.018, s * 0.022) }
  return Object.assign(g, { head })
}
/** A Gotland pony, .42 tall at size 1, that looks along +x. */
export function russ(kit: Kit, p: P, coat: string, mane: string, size = 1) {
  const g = kit.live(p), tilt = kit.live(g, -0.11, 0.17, 0), all = kit.live(tilt, 0.11, -0.17, 0), body = kit.live(all, 0, 0.21, 0); g.scale.setScalar(size); kit.ball(body, coat, 0.14, 0, 0, 0, 0.08, 0.075); kit.ball(body, coat, 0.082, -0.085, 0.012, 0, 0.08, 0.072); kit.ball(body, coat, 0.07, 0.08, 0.005, 0, 0.075, 0.066)
  const tail = kit.live(body, -0.155, 0.045, 0); kit.tube(tail, mane, [[0, 0, 0], [-0.045, -0.02, 0], [-0.055, -0.1, 0], [-0.045, -0.17, 0]], 0.024)
  const neck = kit.live(body, 0.1, 0.03, 0); kit.rod(neck, coat, [-0.02, -0.02, 0], [0.085, 0.125, 0], 0.047); kit.ball(neck, coat, 0.074, 0.125, 0.125, 0, 0.04, 0.038).rotation.z = -0.55; kit.ball(neck, mane, 0.028, 0.175, 0.088, 0, 0.025, 0.029)
  for (const s of [-1, 1]) { kit.cone(neck, coat, 0.015, 0.045, 0.085, 0.155, s * 0.024, 5); kit.ball(neck, '#141014', 0.01, 0.132, 0.14, s * 0.034); kit.ball(neck, mane, 0.03, 0.0, 0.085, s * 0.035, 0.05, 0.014).rotation.z = -0.6; kit.ball(neck, mane, 0.028, 0.045, 0.125, s * 0.032, 0.045, 0.014).rotation.z = -0.6 }
  kit.tube(neck, mane, [[-0.045, 0.045, 0], [0.015, 0.125, 0], [0.075, 0.182, 0], [0.12, 0.165, 0]], 0.026)
  const legs = [[0.09, 0.042], [0.09, -0.042], [-0.11, 0.042], [-0.11, -0.042]].map(([x, z]) => { const l = kit.live(all, x, 0.17, z); kit.rod(l, coat, [0, 0, 0], [0, -0.13, 0], 0.022); kit.box(l, mane, 0.046, 0.04, 0.043, 0.004, -0.17, 0); return l })
  return Object.assign(g, {
    /** `k` 0 stands, .4 walks, 1 gallops; `t` keeps the time. */
    step(k: number, t: number) { const s = 6 + 8 * k; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * s + (k > 0.8 ? (i < 2 ? 0 : 2.4) + (i % 2) * 0.5 : i % 3 ? Math.PI : 0)) * 0.75 * Math.min(1, k * 1.6) }); body.position.y = 0.21 + 0.025 * k * Math.abs(Math.sin(t * s)); tail.rotation.z = -0.8 * k },
    /** Up on the hind legs. After `step`, because the front legs beat the air. */
    rear(k: number, t = 0) { tilt.rotation.z = 0.95 * k; if (k > 0) legs.forEach((l, i) => { l.rotation.z = i > 1 ? -0.95 * k : k * (0.5 + 0.5 * Math.sin(t * 13 + i * 2)) }) },
    /** 0 looks ahead, -1 grazes, 1 looks up. */
    nod(k: number) { neck.rotation.z = k < 0 ? k * 1.95 : k * 0.35 },
  })
}
/** A shelter for lambs on Fårö: low walls of stone, and a roof of sedge that nearly touches the ground. */
export function lambgift(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, STONE[1], 0.44, 0.1, 0.24); for (let i = 0; i < 3; i++) roof(kit, g, ['#8d8264', '#9b9070', '#85795b'][i], 0.5 - i * 0.012, 0.36 - i * 0.1, 0.34 - i * 0.085, 0, 0.07 + i * 0.09); kit.rod(g, '#6e6349', [-0.25, 0.41, 0], [0.25, 0.41, 0], 0.018)
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) kit.rod(g, '#6b5c44', [-0.2 + i * 0.1, 0.43, -0.02 * s], [-0.2 + i * 0.1, 0.33, 0.07 * s], 0.009); kit.box(g, '#4a3f35', 0.012, 0.13, 0.09, 0.25, 0, 0); return g
}
/** A farmer's own windmill, on a foot of stone. Turn `sails`, which look along +z. */
export function mill(kit: Kit, p: P, h = 0.5) {
  const g = kit.group(p); g.scale.setScalar(h / 0.5); kit.disk(g, STONE[0], 0.12, 0.26, 0, 0, 0, 0.09, 10); kit.disk(g, '#8a7f70', 0.095, 0.03, 0, 0.26, 0, 0.095, 10); kit.cone(g, '#6b5f54', 0.115, 0.14, 0, 0.29, 0, 10); kit.box(g, '#5d4a3c', 0.05, 0.09, 0.01, 0, 0, 0.115)
  const sails = kit.live(g, 0, 0.31, 0.12); kit.rod(sails, '#5d4a3c', [0, 0, -0.06], [0, 0, 0.02], 0.014); for (let i = 0; i < 4; i++) { const o = kit.group(sails); o.rotation.z = (i * Math.PI) / 2; kit.rod(o, '#6b5646', [0, 0, 0], [0, 0.24, 0], 0.008); kit.box(o, '#efe8d6', 0.055, 0.16, 0.005, 0.03, 0.07, 0) }
  return sails
}
/** A low pine, bent by the wind from the west, with its crown laid out flat. */
export function pine(kit: Kit, p: P, x: number, y: number, z: number, h: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = (dice(i, 3) - 0.5) * 0.9
  kit.rod(g, '#8a6248', [0, 0, 0], [0.1, 0.36, 0], 0.035); kit.rod(g, '#a3714c', [0.1, 0.34, 0], [0.24, 0.6, 0.02], 0.028)
  const c = ['#4f7550', '#5d8054', '#466b4b'][i % 3]; kit.ball(g, c, 0.27, 0.28, 0.66, 0, 0.1, 0.22); kit.ball(g, c, 0.17, 0.05, 0.56, 0.07, 0.07, 0.14); kit.ball(g, '#6b8d5a', 0.16, 0.34, 0.74, -0.03, 0.06, 0.13)
}
export function juniper(kit: Kit, p: P, x: number, y: number, z: number, h: number, i: number) { const g = kit.group(p, x, y, z), c = ['#5b7a63', '#6b8a70', '#4d6c58'][i % 3]; g.scale.setScalar(h); kit.ball(g, c, 0.12, 0, 0.26, 0, 0.28); if (i % 2) kit.ball(g, c, 0.09, 0.09, 0.15, 0.03, 0.17) }
/** Black above, white below, and as upright as a waiter. Looks along +z. */
export function guillemot(kit: Kit, p: P, size = 1) { const g = kit.group(p); g.scale.setScalar(size); kit.ball(g, '#33292a', 0.05, 0, 0.1, -0.006, 0.09, 0.05); kit.ball(g, '#f7f5ee', 0.042, 0, 0.088, 0.014, 0.075, 0.042); kit.ball(g, '#33292a', 0.036, 0, 0.19, 0.004, 0.034, 0.036); kit.cone(g, '#1e1a1c', 0.011, 0.05, 0, 0.19, 0.03, 5).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.ball(g, '#2a2223', 0.016, s * 0.046, 0.1, -0.008, 0.06, 0.03); return g }
/** The white ship to the mainland, with its dark red funnel. The bow points along +x. Checked against photos of Visby and Gotland, the ships of Destination Gotland. */
export const liner = (kit: Kit, p: P, len: number) => ships.liner(kit, kit.live(p), 'gotland', len)
/** The yellow road ferry to Fårö: the same at both ends. */
export const yellowFerry = (kit: Kit, p: P, len: number) => ships.roadFerry(kit, kit.live(p), len * 1.08)
/** A white lighthouse with a red or black band. */
export function light(kit: Kit, p: P, h: number, band = '') { kit.disk(p, '#f7f4ea', h * 0.13, h * 0.8, 0, 0, 0, h * 0.085, 12); if (band) kit.disk(p, band, h * 0.116, h * 0.2, 0, h * 0.3, 0, h * 0.104, 12); kit.disk(p, '#3b3f46', h * 0.12, h * 0.03, 0, h * 0.8, 0, h * 0.12, 12); kit.disk(p, kit.glow('#ffe9a8', '#dfeef2'), h * 0.065, h * 0.11, 0, h * 0.83, 0, h * 0.065, 10); kit.cone(p, '#b03a30', h * 0.1, h * 0.1, 0, h * 0.94, 0, 10); kit.halo(p, '#ffe9a8', h * 2, 0, h * 0.88, 0) }
/** Points at even steps along a closed line. */
export const around = (ring: P2[], n: number, from = 0, to = 1): { x: number; z: number; dx: number; dz: number }[] => { const c = ring.map(([a, b], i) => { const [u, v] = ring[(i + 1) % ring.length]; return { a, b, u, v, l: Math.hypot(u - a, v - b) } }), all = c.reduce((s, e) => s + e.l, 0); return Array.from({ length: n }, (_, i) => { let d = lerp(from, to, i / n) * all; for (const e of c) { if (d <= e.l) { const k = part(d, 0, e.l); return { x: lerp(e.a, e.u, k), z: lerp(e.b, e.v, k), dx: (e.u - e.a) / e.l, dz: (e.v - e.b) / e.l } } d -= e.l } return { x: ring[0][0], z: ring[0][1], dx: 1, dz: 0 } }) }

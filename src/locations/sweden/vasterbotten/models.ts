// What stands about in Västerbotten in midwinter: spruces under a load of snow, birches in rime, lit houses, a tower of wood and a ropeway.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { doll, home, type Style } from '../shared'
import { SHADE, SNOW } from './ground'

type P = T.Object3D
export const WARM = '#ffc861', RIME = ['#fff3f6', '#f3e6fb', '#e6eeff'], CONCRETE = '#c9b3a0'
/** Snow on the roof and somebody at home. What is turned around z is a roof. */
function winter(kit: Kit, g: P) {
  g.traverse((o) => { if (!(o instanceof T.Mesh)) return; if (o.rotation.z) { o.material = kit.paint(SNOW); o.scale.y *= 1.35 } else if (o.material === kit.window || o.material === kit.windowOff) o.material = kit.lit(WARM) })
  return g
}
export const cottage = (kit: Kit, p: P, style: Style, x: number, z: number, look: Parameters<typeof home>[5] = {}) => winter(kit, home(kit, p, style, x, z, look))
/** So much snow that the branches point down and only a little green looks out. */
export function spruce(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z), green = ['#1f5a55', '#1a4d50', '#2a6a5c'][i % 3], load = i % 5; g.scale.set(h * 0.82, h, h * 0.82); g.rotation.set(0, dice(x, z) * TAU, load === 4 ? 0.1 : 0)
  kit.disk(g, '#5b4650', 0.05, 0.16, 0, 0, 0, 0.05, 5)
  for (let k = 0; k < 3; k++) { kit.cone(g, green, 0.3 - k * 0.07, 0.4, 0, 0.1 + k * 0.24, 0, 7); kit.cone(g, k === 0 ? SHADE : SNOW, 0.25 - k * 0.058, 0.33, (dice(i, k) - 0.5) * 0.05, 0.2 + k * 0.25, (dice(i, k + 4) - 0.5) * 0.05, 7).rotation.y = 0.4 }
  return g
}
/** A birch, `h` times about 1 high. In winter it is a cloud of rime. Leaves are up to whoever needs them. */
export function birch(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = 0, rime = true) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#fbf6f2', 0.034, 0.6, 0, 0, 0, 0.018, 6)
  for (const v of [0.12, 0.27, 0.4]) kit.box(g, '#3a3038', 0.045, 0.02, 0.05, 0.004, v, 0)
  if (rime) for (const [u, v, w, r] of [[0, 0.72, 0, 0.2], [0.13, 0.58, 0.05, 0.14], [-0.13, 0.6, -0.04, 0.14], [0.01, 0.92, 0, 0.12]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), RIME[(i + (v > 0.8 ? 1 : 0)) % 3], u, v, w).scale.y = 1.25
  else for (const [a, y0, l] of [[0.4, 0.26, 0.3], [2.6, 0.34, 0.3], [4.5, 0.42, 0.28], [1.5, 0.5, 0.26]]) kit.rod(g, '#8a6a70', [0, y0, 0], [Math.cos(a) * l * 0.5, y0 + l, Math.sin(a) * l * 0.5], 0.012)
  return g
}
/** One of the 514: concrete, with a crossbar and four arms. The ropes hang at x ± .16, `h` high. Runs along +z at turn 0. */
export function pillar(kit: Kit, p: P, x: number, y: number, z: number, h: number, turn = 0) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; kit.box(g, '#a88a78', 0.13, 0.12, 0.13, 0, -0.02, 0); kit.box(g, SNOW, 0.14, 0.02, 0.14, 0, 0.1, 0); kit.disk(g, CONCRETE, 0.045, h - 0.06, 0, 0.06, 0, 0.034, 7)
  kit.cut(g, CONCRETE, [[-0.2, h + 0.02], [-0.2, h - 0.01], [-0.05, h - 0.06], [0.05, h - 0.06], [0.2, h - 0.01], [0.2, h + 0.02]], 0.05); kit.box(g, SNOW, 0.41, 0.018, 0.055, 0, h + 0.02, 0)
  for (const s of [-1, 1]) kit.rod(g, '#4a4450', [s * 0.02, h - 0.24, 0], [s * 0.16, h - 0.14, 0], 0.009)
  return g
}
/** What hangs on the rope by a hook: the rope is at y = 0. Points along +x. */
export function hook(kit: Kit, g: P, down = 0.15) { kit.box(g, '#2f2b36', 0.09, 0.025, 0.025, 0, -0.012, 0); kit.tube(g, '#2f2b36', [[0, 0, 0], [0.03, -0.04, 0], [0, -0.08, 0], [0, -down, 0]], 0.009) }
/** The white cabins for four, with a dark window all round. */
export function cabin(kit: Kit, p: P) {
  const g = kit.live(p); hook(kit, g, 0.16); kit.box(g, '#fffdf8', 0.17, 0.18, 0.13, 0, -0.35, 0); kit.box(g, '#2b3550', 0.172, 0.06, 0.1, 0, -0.255, 0); kit.box(g, '#2b3550', 0.13, 0.06, 0.132, 0, -0.255, 0); kit.box(g, '#dfe4ea', 0.18, 0.015, 0.14, 0, -0.17, 0); kit.box(g, SNOW, 0.17, 0.025, 0.13, 0, -0.156, 0)
  kit.disk(g, '#1f8f6b', 0.026, 0.004, 0, -0.31, 0.066, 0.026, 10).rotation.x = Math.PI / 2
  return g
}
/** A bucket of ore, with a load that glitters if you know what to look for. */
export function bucket(kit: Kit, p: P, i = 0) {
  const g = kit.live(p); hook(kit, g, 0.12); for (const s of [-1, 1]) kit.rod(g, '#2f2b36', [0, -0.11, 0], [s * 0.085, -0.2, 0], 0.008)
  const tub = kit.live(g, 0, -0.2, 0); kit.cut(tub, '#b8472e', [[-0.095, 0], [0.095, 0], [0.065, -0.12], [-0.065, -0.12]], 0.13); kit.box(tub, '#8c3322', 0.2, 0.02, 0.14, 0, -0.012, 0)
  const ore = kit.live(tub); for (let k = 0; k < 5; k++) kit.mesh(ore, new T.IcosahedronGeometry(0.036 + 0.01 * dice(k, i), 0), k === 2 ? '#f2bf3a' : ['#5c5668', '#7a7286', '#4b4658'][k % 3], -0.055 + k * 0.028, 0.012 + 0.012 * (k % 2), (dice(k, i + 3) - 0.5) * 0.06)
  return Object.assign(g, { tub, ore })
}
/** The Sara culture house in Skellefteå: twenty floors of wood behind glass, on a low wide house of its own. The front looks along +z. */
export function sara(kit: Kit, p: P, size = 1) {
  const g = kit.group(p); g.scale.setScalar(size); const wood = '#d99a55', H = 1.1
  kit.box(g, wood, 0.86, 0.2, 0.5, 0, 0, 0); kit.box(g, kit.lit('#ffcf7e'), 0.8, 0.07, 0.505, 0, 0.02, 0); kit.box(g, wood, 0.5, 0.1, 0.36, -0.12, 0.2, -0.03); kit.box(g, SNOW, 0.87, 0.02, 0.51, 0, 0.2, 0); kit.box(g, SNOW, 0.51, 0.02, 0.37, -0.12, 0.3, -0.03)
  for (let i = 0; i < 15; i++) kit.box(g, '#b87a3e', 0.012, 0.2, 0.512, -0.42 + i * 0.06, 0, 0)
  const t = kit.group(g, 0.22, 0.2, -0.06); kit.box(t, wood, 0.24, H, 0.3)
  for (let f = 0; f < 13; f++) for (let i = 0; i < 4; i++) { const on = dice(i, f) > 0.42; kit.box(t, on ? kit.lit(WARM) : '#5d6d98', 0.044, 0.05, 0.306, -0.087 + i * 0.058, 0.03 + f * 0.08, 0); kit.box(t, on ? '#ffd98a' : '#5d6d98', 0.246, 0.05, 0.05, 0, 0.03 + f * 0.08, -0.108 + i * 0.072) }
  kit.box(t, '#eef3f8', 0.27, 0.07, 0.33, 0, H, 0); kit.box(t, SNOW, 0.27, 0.02, 0.33, 0, H + 0.07, 0)
  return g
}
/** A church of the towns: brick, with a spire. The door looks along +z. */
export function brickChurch(kit: Kit, p: P, size = 1) {
  const g = kit.group(p); g.scale.setScalar(size); const brick = '#a8483a'
  kit.cut(g, brick, [[-0.13, 0], [0.13, 0], [0.13, 0.22], [0, 0.4], [-0.13, 0.22]], 0.5, 0, 0, -0.2); for (const s of [-1, 1]) { const r = kit.box(g, SNOW, 0.245, 0.03, 0.54, s * 0.075, 0.3, -0.2); r.rotation.z = -s * 0.945; for (const z of [-0.36, -0.2, -0.04]) kit.box(g, kit.lit(WARM), 0.012, 0.12, 0.05, s * 0.132, 0.06, z) }
  kit.box(g, brick, 0.16, 0.52, 0.16, 0, 0, 0.12); kit.box(g, '#eadfce', 0.17, 0.02, 0.17, 0, 0.4, 0.12); kit.box(g, kit.lit(WARM), 0.06, 0.12, 0.165, 0, 0.22, 0.12); kit.box(g, '#5a2a24', 0.07, 0.11, 0.165, 0, 0, 0.123); kit.cone(g, '#4b6a72', 0.115, 0.5, 0, 0.52, 0.12, 8); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) kit.cone(g, '#4b6a72', 0.03, 0.12, a * 0.065, 0.52, 0.12 + b * 0.065, 6); kit.ball(g, '#f0c04a', 0.018, 0, 1.03, 0.12)
  return g
}
/** A speech bubble with a sign in it. Its tail is at the origin. */
export function bubble(kit: Kit, p: P, draw: (g: P) => void, w = 0.2, h = 0.16, color = '#ffffff') {
  const g = kit.live(p), b = kit.group(g, 0, 0.06 + h / 2, 0); kit.ball(b, color, w / 2, 0, 0, 0, h / 2, 0.02); kit.cut(g, color, [[-0.03, 0.09], [0.035, 0.09], [0, 0]], 0.02); const s = kit.group(b, 0, 0, 0.026); draw(s)
  return g
}
export const mark = (kit: Kit, color = '#c22f4b') => (g: P) => { kit.tube(g, color, [[-0.03, 0.022, 0], [-0.012, 0.048, 0], [0.018, 0.045, 0], [0.024, 0.018, 0], [0, -0.004, 0], [0, -0.022, 0]], 0.0085); kit.ball(g, color, 0.011, 0, -0.045, 0) }
export const dots = (kit: Kit, color = '#33415f') => (g: P) => { for (const x of [-0.04, 0, 0.04]) kit.ball(g, color, 0.012, x, 0, 0) }
/** Logs on a fire. `flames` grow and shrink with their scale. */
export function fire(kit: Kit, p: P, size = 1) {
  const g = kit.group(p); g.scale.setScalar(size); for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; kit.rod(g, '#6b4638', [Math.cos(a) * 0.13, 0.02, Math.sin(a) * 0.13], [-Math.cos(a) * 0.05, 0.05, -Math.sin(a) * 0.05], 0.022) }
  const flames = kit.live(g); for (const [x, z, r, h, c] of [[0, 0, 0.075, 0.2, '#ff7a2a'], [0.06, 0.03, 0.05, 0.14, '#ff9a3a'], [-0.055, 0.02, 0.05, 0.15, '#ff5f2a'], [0.01, 0.035, 0.042, 0.12, '#ffd75a']] as const) kit.cone(flames, kit.lit(c), r, h, x, 0.02, z, 7)
  return Object.assign(g, { flames })
}
/** Turns a kit part into something else later on: remembers its paint. */
/** Moves somebody along [second, x, z] and turns them the way they go. Standing still they look towards `rest`. Returns whether they are walking. */
export function stroll(o: P, t: number, keys: [t: number, x: number, z: number][], y = 0, rest = 0, hop = 0.022) {
  let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++
  const [a, x0, z0] = keys[i], [b, x1, z1] = keys[i + 1], k = Math.min(1, Math.max(0, (t - a) / (b - a))), go = k > 0 && k < 1 && Math.hypot(x1 - x0, z1 - z0) > 0.01
  o.position.set(x0 + (x1 - x0) * k, y + (go ? hop * Math.abs(Math.sin(t * 10)) : 0), z0 + (z1 - z0) * k); o.rotation.y = go ? Math.atan2(x1 - x0, z1 - z0) : rest
  return go
}
/** Umeå's town hall from 1890, seen from the river: brick with light stone, a tower in the middle and a small one at each corner. */
export function townHall(kit: Kit, p: P, snow: boolean) {
  const g = kit.group(p), brick = '#b04f3e', stone = '#f3dfb8', roof = snow ? SNOW : '#4e5a66', lamp = snow ? kit.lit(WARM) : '#5d7389'
  kit.box(g, stone, 0.66, 0.05, 0.3); kit.box(g, brick, 0.64, 0.3, 0.28, 0, 0.04, 0); for (const y of [0.17, 0.33]) kit.box(g, stone, 0.66, 0.018, 0.3, 0, y, 0)
  for (const y of [0.075, 0.215]) for (let i = 0; i < 9; i++) if (i !== 4 || y > 0.1) { kit.box(g, stone, 0.046, 0.09, 0.292, -0.268 + i * 0.067, y - 0.008, 0); kit.box(g, lamp, 0.03, 0.074, 0.296, -0.268 + i * 0.067, y, 0) }
  const top = kit.group(g, 0, 0.345, 0); top.scale.z = 0.45; kit.disk(top, roof, 0.47, 0.12, 0, 0, 0, 0.3, 4).rotation.y = Math.PI / 4
  for (const s of [-1, 1]) { kit.box(g, brick, 0.1, 0.42, 0.1, s * 0.29, 0.02, 0.11); kit.box(g, stone, 0.11, 0.018, 0.11, s * 0.29, 0.43, 0.11); kit.cone(g, '#3f6f68', 0.078, 0.2, s * 0.29, 0.448, 0.11, 8); kit.box(g, lamp, 0.04, 0.09, 0.104, s * 0.29, 0.31, 0.11) }
  kit.box(g, brick, 0.17, 0.52, 0.14, 0, 0.02, 0.12); kit.cut(g, stone, [[-0.1, 0], [0.1, 0], [0, 0.11]], 0.13, 0, 0.53, 0.12); kit.box(g, '#5a2f26', 0.07, 0.11, 0.145, 0, 0.02, 0.12); kit.box(g, lamp, 0.08, 0.11, 0.145, 0, 0.23, 0.12)
  kit.box(g, brick, 0.12, 0.2, 0.12, 0, 0.54, 0.06); kit.disk(g, '#fffdf4', 0.04, 0.13, 0, 0.66, -0.005, 0.04, 14).rotation.x = Math.PI / 2; kit.cone(g, '#3f6f68', 0.1, 0.3, 0, 0.74, 0.06, 8); kit.ball(g, '#f0c04a', 0.016, 0, 1.05, 0.06)
  return g
}
/** A cup for somebody who keeps winning. */
export function cup(kit: Kit, p: P, x = 0, y = 0, z = 0, h = 0.16) {
  const g = kit.live(p, x, y, z); g.scale.setScalar(h / 0.16); kit.lathe(g, '#f6c22e', [[0, 0], [0.045, 0], [0.045, 0.02], [0.012, 0.035], [0.012, 0.06], [0.05, 0.1], [0.055, 0.16], [0.04, 0.16], [0, 0.09]], 0, 0, 0, 14); for (const s of [-1, 1]) kit.ring(g, '#f6c22e', 0.024, 0.007, s * 0.06, 0.125, 0); return g
}
export function heart(kit: Kit, p: P, r = 0.05, color = '#f0486a') { const g = kit.live(p); kit.cut(g, color, [[0, -1], [0.55, -0.45], [0.95, 0.1], [0.9, 0.55], [0.5, 0.75], [0.12, 0.55], [0, 0.35], [-0.12, 0.55], [-0.5, 0.75], [-0.9, 0.55], [-0.95, 0.1], [-0.55, -0.45]].map(([a, b]): [number, number] => [a * r, b * r]), r * 0.5); return g }
/** Somebody dressed for minus twenty: a woolly hat with a bobble, and a scarf. */
export function warm(kit: Kit, p: P, coat: string, hat: string, bobble: string, more: Parameters<typeof doll>[3] = {}) {
  const g = doll(kit, p, coat, { trousers: '#33384a', ...more }); kit.ball(g, hat, 0.1, 0, 0.475, -0.01, 0.078); kit.ring(g, bobble, 0.084, 0.017, 0, 0.462, -0.004).rotation.x = Math.PI / 2; kit.ball(g, bobble, 0.034, 0, 0.562, -0.01); kit.ring(g, bobble, 0.055, 0.024, 0, 0.35, 0).rotation.x = Math.PI / 2
  return g
}

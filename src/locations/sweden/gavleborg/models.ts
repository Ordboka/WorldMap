// The things of Gävleborg in December: a goat of straw, houses with a light in every window, spruces under snow, and people in woolly hats.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3, Paint } from '@/engine/kit'
import { doll, home, type Style } from '../shared'
import { DRIFT, SNOW } from './ground'

/** Lamps here are on from two in the afternoon, so they shine by day as well. */
export const WARM = '#ffc964', RED = '#c22f2b', STRAW = '#dfc27c'
/** Winter for a house from the kit: snow on the roof and somebody at home. What is turned around z is a roof. */
function winter(kit: Kit, g: T.Object3D, dark = false) {
  g.traverse((o) => { if (!(o instanceof T.Mesh)) return; if (o.rotation.z) { o.material = kit.paint(SNOW); o.scale.y *= 1.25 } else if (!dark && (o.material === kit.window || o.material === kit.windowOff)) o.material = kit.lit(WARM) })
  return g
}
export const cottage = (kit: Kit, p: T.Object3D, style: Style, x: number, z: number, look: Parameters<typeof home>[5] = {}) => winter(kit, home(kit, p, style, x, z, look))
export function block(kit: Kit, p: T.Object3D, color: string, w: number, h: number, d: number, x: number, z: number, y = 0, turn = 0) {
  const g = kit.block(p, color, w, h, d, x, z, { y, turn, roof: SNOW, trim: '#e8dcc4' }); g.traverse((o) => { if (o instanceof T.Mesh && (o.material === kit.window || o.material === kit.windowOff)) o.material = kit.lit(o.material === kit.window ? WARM : '#e8a94e') })
  kit.box(g, SNOW, w + 0.02, 0.06, d + 0.02, 0, h + 0.05, 0); return g
}
/** The paper star that hangs in every Swedish window from the first Sunday in Advent. */
export function star(kit: Kit, p: T.Object3D, r: number, x: number, y: number, z: number, color = '#ff9a4a') {
  return kit.cut(p, kit.lit(color), Array.from({ length: 14 }, (_, i): [number, number] => { const a = (i / 14) * TAU + Math.PI / 2, q = i % 2 ? r * 0.45 : r; return [Math.cos(a) * q, Math.sin(a) * q] }), r * 0.25, x, y, z)
}
export function spruce(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number, lights = false) {
  const g = kit.group(p, x, y, z), green = ['#274d4f', '#22454b', '#2f5856'][i % 3]; g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU
  kit.disk(g, '#54453f', 0.05, 0.16, 0, 0, 0, 0.05, 5)
  for (let k = 0; k < 3; k++) { kit.cone(g, green, 0.3 - k * 0.07, 0.4, 0, 0.12 + k * 0.24, 0, 7); const s = kit.cone(g, k === 1 ? DRIFT : SNOW, 0.235 - k * 0.055, 0.32, (dice(i, k) - 0.5) * 0.03, 0.235 + k * 0.24, 0, 7); s.rotation.y = 0.4 }
  if (lights) for (let k = 0; k < 16; k++) { const a = k * 2.4, v = k / 16, r = 0.27 * (1 - v) + 0.02; kit.ball(g, kit.lit('#ffdf94'), 0.028, Math.cos(a) * r, 0.24 + v * 0.62, Math.sin(a) * r) }
  return g
}
/** A white church with a tall tower and a lantern on top, looking along +x to the choir. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y = 0, size = 1) {
  const g = kit.group(p, x, y, z), lime = '#dfe2e6'; g.scale.setScalar(size)
  kit.box(g, lime, 0.42, 0.2, 0.22, 0.12, 0, 0); const roof = kit.cut(g, SNOW, [[-0.135, 0], [0.135, 0], [0, 0.13]], 0.44, 0.12, 0.2, 0); roof.rotation.y = Math.PI / 2
  kit.box(g, lime, 0.18, 0.42, 0.18, -0.16, 0, 0); kit.cone(g, SNOW, 0.14, 0.08, -0.16, 0.42, 0, 4).rotation.y = Math.PI / 4; kit.box(g, lime, 0.08, 0.12, 0.08, -0.16, 0.46, 0); kit.cone(g, '#3d4650', 0.07, 0.2, -0.16, 0.58, 0, 4).rotation.y = Math.PI / 4
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) kit.box(g, kit.lit(WARM), 0.045, 0.1, 0.01, 0.02 + i * 0.12, 0.06, s * 0.112); kit.box(g, kit.lit(WARM), 0.04, 0.07, 0.01, -0.16, 0.3, s * 0.092) }
  return g
}
const COATS = ['#b8433a', '#3f6fa3', '#d99a35', '#4c7d62', '#7d5a93', '#c96f43', '#39506e'], HATS = ['#f0e6d2', '#d8503f', '#3b5f94', '#e6b53c', '#5b8f6c']
/** Somebody dressed for minus fifteen. */
export function folk(kit: Kit, p: T.Object3D, i: number, coat = COATS[i % COATS.length]) {
  const d = doll(kit, p, coat, { trousers: ['#2f3a52', '#4a4247', '#37454a'][i % 3] }), hat = HATS[(i * 3 + 1) % HATS.length]
  kit.ball(d, hat, 0.1, 0, 0.475, -0.012, 0.075); kit.ball(d, '#fff6e6', 0.032, 0, 0.562, -0.01); kit.disk(d, hat, 0.075, 0.05, 0, 0.335, 0, 0.07, 10)
  return d
}
/** The goat, 1.55 to the tips of its horns, looking along +x. `straw` is what burns, `frame` is what is left, black and waiting. */
export function goat(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), straw = kit.live(g), frame = kit.live(g), tones = ['#dfc27c', '#ecd596', '#cfac62', '#d9b96f'], char = '#2b2526'
  const rod = (c: string, a: P3, b: P3, r: number) => { kit.rod(straw, c, a, b, r); kit.rod(frame, char, a, b, Math.min(0.028, r * 0.4)) }
  /** A sheaf: a core with single straws around it, tied with ribbon at the given parts of its length. */
  const sheaf = (a: P3, b: P3, r: number, ties: number[]) => {
    rod(STRAW, a, b, r); const u = new T.Vector3(...a), v = new T.Vector3(...b), d = v.clone().sub(u).normalize(), side = new T.Vector3(0, 0, 1).cross(d).normalize(), up = d.clone().cross(side), n = Math.max(8, Math.round(r * 95))
    for (let i = 0; i < n; i++) { const w = (i / n) * TAU, o = side.clone().multiplyScalar(Math.cos(w) * r).addScaledVector(up, Math.sin(w) * r), f = u.clone().add(o).addScaledVector(d, -0.03 * dice(i, r * 9)), t = v.clone().add(o).addScaledVector(d, 0.04 * dice(i, r * 7)); kit.rod(straw, tones[i % 4], [f.x, f.y, f.z], [t.x, t.y, t.z], Math.max(0.009, r * 0.13)) }
    for (const k of ties) { const m = kit.ring(straw, RED, r * 1.12, Math.max(0.013, r * 0.12)); m.position.lerpVectors(u, v, k); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d); m.scale.z = 1.7 }
  }
  sheaf([-0.42, 0.66, 0], [0.36, 0.7, 0], 0.2, [0.16, 0.5, 0.84])
  for (const s of [-1, 1]) { sheaf([0.27, 0, s * 0.13], [0.24, 0.62, s * 0.1], 0.078, [0.2, 0.72]); sheaf([-0.36, 0, s * 0.13], [-0.32, 0.62, s * 0.1], 0.078, [0.2, 0.72]) }
  sheaf([0.27, 0.74, 0], [0.5, 1.13, 0], 0.115, [0.3, 0.7]); sheaf([0.42, 1.17, 0], [0.76, 1.02, 0], 0.085, [0.35, 0.82]); sheaf([-0.42, 0.76, 0], [-0.55, 0.92, 0], 0.045, [0.4])
  for (const s of [-1, 1]) {
    const horn: P3[] = [[0.46, 1.2, s * 0.05], [0.42, 1.42, s * 0.09], [0.24, 1.53, s * 0.13], [0.03, 1.46, s * 0.15], [-0.07, 1.26, s * 0.15], [0.0, 1.1, s * 0.13]]
    kit.tube(straw, '#ecd596', horn, 0.05); kit.tube(frame, char, horn, 0.018)
    const curve = new T.CatmullRomCurve3(horn.map((q) => new T.Vector3(...q))); for (const k of [0.12, 0.34, 0.56, 0.78]) { const m = kit.ring(straw, RED, 0.057, 0.014); m.position.copy(curve.getPoint(k)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), curve.getTangent(k)); m.scale.z = 1.6 }
    kit.ball(straw, '#2a2024', 0.021, 0.55, 1.16, s * 0.082); const ear = kit.cone(straw, '#c99d45', 0.035, 0.15, 0.42, 1.16, s * 0.08, 6); ear.rotation.x = s * 1.9
  }
  for (let i = 0; i < 5; i++) kit.rod(straw, tones[i % 4], [0.67 + (i - 2) * 0.012, 0.99, (i - 2) * 0.014], [0.64 + (i - 2) * 0.02, 0.76, (i - 2) * 0.025], 0.014)
  frame.visible = false
  return Object.assign(g, { straw, frame })
}
/** Pillow-soft, all one colour, with wheels that have never turned. 0.4 long at size 1, looking along +x. */
export function sweetCar(kit: Kit, p: T.Object3D, color: Paint, size = 1) {
  const g = kit.live(p); g.scale.setScalar(size)
  kit.ball(g, color, 0.21, 0, 0.1, 0, 0.07, 0.085); kit.ball(g, color, 0.12, 0.09, 0.105, 0, 0.06, 0.065); kit.ball(g, color, 0.075, -0.06, 0.155, 0, 0.065, 0.068)
  for (const u of [-0.125, 0.13]) for (const s of [-1, 1]) kit.ball(g, color, 0.063, u, 0.063, s * 0.08, 0.063, 0.032)
  return g
}
/** A big farmhouse of two floors. `front` has the carved porch on it and can go down, `lid` is the roof, hinged at the back. The front looks along +z. */
export function manor(kit: Kit, p: T.Object3D, W: number, D: number, H: number, { open = false } = {}) {
  const g = kit.live(p), front = open ? kit.live(g) : kit.group(g), lid = open ? kit.live(g, 0, H, -D / 2) : kit.group(g, 0, H, -D / 2), red = '#8f3529', deep = '#7c2c23', white = '#ece6d8', up = D * 0.42
  kit.box(g, '#8b8d94', W * 1.01, 0.04, D * 1.02); kit.box(g, red, W, H, 0.05, 0, 0, -D / 2 + 0.025); for (const s of [-1, 1]) kit.box(g, red, 0.05, H, D, s * (W / 2 - 0.025), 0, 0)
  kit.box(front, red, W, H, 0.04, 0, 0, D / 2 - 0.02); for (let i = 1; i < 14; i++) kit.box(front, deep, 0.008, H, 0.044, -W / 2 + (i * W) / 14, 0, D / 2 - 0.02)
  for (const s of [-1, 1]) for (const v of [-1, 1]) kit.box(v > 0 ? front : g, white, 0.05, H, 0.05, s * (W / 2), 0, v * (D / 2 - 0.01))
  kit.box(front, white, W, 0.02, 0.05, 0, H * 0.5, D / 2 - 0.01)
  const n = Math.round(W / 0.27), panes: T.Mesh[] = []
  for (let i = 0; i < n; i++) for (const f of [0, 1]) { const x = -W / 2 + ((i + 0.5) * W) / n; if (!f && Math.abs(x) < 0.14) continue; kit.box(front, white, 0.12, H * 0.27, 0.02, x, H * (f ? 0.61 : 0.14), D / 2 + 0.005); panes.push(kit.box(front, open ? '#34435c' : kit.lit(WARM), 0.09, H * 0.22, 0.02, x, H * (f ? 0.635 : 0.165), D / 2 + 0.01)); kit.box(front, white, 0.012, H * 0.22, 0.024, x, H * (f ? 0.635 : 0.165), D / 2 + 0.01) }
  // The porch: two pillars, a gable with a sun in it, and more carving than anybody needs.
  kit.box(front, '#4f7f79', 0.12, H * 0.34, 0.02, 0, 0.03, D / 2 + 0.01); kit.box(front, '#9a9ca3', 0.34, 0.03, 0.2, 0, 0, D / 2 + 0.1)
  for (const s of [-1, 1]) { kit.rod(front, white, [s * 0.14, 0.02, D / 2 + 0.17], [s * 0.14, H * 0.44, D / 2 + 0.17], 0.017); kit.ball(front, white, 0.027, s * 0.14, H * 0.24, D / 2 + 0.17) }
  kit.cut(front, white, [[-0.2, 0], [0.2, 0], [0, 0.12]], 0.2, 0, H * 0.44, D / 2 + 0.1); kit.cut(front, '#d9a441', [[-0.05, 0], [0.05, 0], [0.035, 0.035], [0, 0.05], [-0.035, 0.035]], 0.21, 0, H * 0.46, D / 2 + 0.1)
  for (const s of [-1, 1]) { const r = kit.box(front, SNOW, 0.26, 0.03, 0.24, s * 0.1, H * 0.44 + 0.062, D / 2 + 0.1); r.rotation.z = -s * 0.54 }
  const top = kit.cut(lid, red, [[-D / 2, 0], [D / 2, 0], [0, up]], W, 0, 0, D / 2); top.rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const len = Math.hypot(up, D / 2) + 0.08, a = Math.atan2(up, D / 2), r = kit.box(lid, SNOW, W + 0.1, 0.05, len, 0, up / 2 - 0.012, D / 2 + s * (D / 4 + 0.015)); r.rotation.x = s * a }
  for (const x of [-W * 0.26, W * 0.26]) { kit.box(lid, '#a4594a', 0.09, 0.2, 0.09, x, up - 0.05, D / 2); kit.box(lid, SNOW, 0.1, 0.025, 0.1, x, up + 0.15, D / 2) }
  return Object.assign(g, { front, lid, panes })
}
/** Points along +x. Somebody sits on it if you put them there, at .13. */
export function snowmobile(kit: Kit, p: T.Object3D) {
  const g = kit.live(p); kit.box(g, '#2b2f3a', 0.36, 0.05, 0.1, -0.04, 0.02, 0); kit.box(g, '#23262f', 0.2, 0.05, 0.1, -0.08, 0.09, 0); const hood = kit.cut(g, '#e0a22e', [[-0.08, 0], [0.14, 0], [0.1, 0.07], [-0.04, 0.12]], 0.13, 0.08, 0.05, 0); hood.name = 'hood'
  const w = kit.cut(g, '#9fc0dc', [[0, 0], [0.05, 0], [-0.02, 0.09], [-0.04, 0.09]], 0.11, 0.05, 0.15, 0); w.name = 'screen'; for (const s of [-1, 1]) kit.rod(g, '#d64a3c', [0, 0.012, s * 0.09], [0.24, 0.02, s * 0.09], 0.012); kit.box(g, kit.lit('#fff2c4'), 0.012, 0.03, 0.06, 0.2, 0.07, 0)
  return g
}

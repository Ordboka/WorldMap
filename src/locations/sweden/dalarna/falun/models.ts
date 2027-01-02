// The things of Falun: the red buildings around the pit, two brick churches, the ski jumps, the Larssons' house, and who walks about between them.
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'
import { FALU, WHITE, doll, limb } from '../../shared'

const TAR = '#3b3a42', DARK = '#2a2830', PATINA = '#6fa592', BRICK = '#c9704a', STONE = '#9a938a', OCHRE = '#e2ad48', IRON = '#3e4350', DEEP = '#7f2d24'
/** A pitched roof, ridge along x. */
export function roof(kit: Kit, g: T.Object3D, c: string, w: number, d: number, y: number, up: number, x = 0, z = 0, over = 0.04) {
  const a = d / 2 + over, slope = Math.atan2(up, d / 2), len = a / Math.cos(slope)
  for (const s of [-1, 1]) { const r = kit.box(g, c, w + over * 2, 0.03, len, x, y + up / 2 - (over * Math.tan(slope)) / 2 - 0.004, z + (s * a) / 2); r.rotation.x = s * slope }
  kit.box(g, c, w + over * 2, 0.025, 0.04, x, y + up - 0.004, z)
}
export const gable = (kit: Kit, g: T.Object3D, c: string, w: number, d: number, h: number, up: number, x = 0, z = 0) => { const m = kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [d / 2, h], [0, h + up], [-d / 2, h]], w, x, 0, z); m.rotation.y = Math.PI / 2; return m }
/** A roof that slopes on all four sides, with a flat top. */
const hip = (kit: Kit, g: T.Object3D, c: string, w: number, d: number, y: number, up: number, x = 0, z = 0, k = 0.5) => { const m = kit.disk(g, c, Math.SQRT1_2, up, 0, 0, 0, Math.SQRT1_2 * k, 4); m.geometry.rotateY(Math.PI / 4); m.scale.set(w, 1, d); m.position.set(x, y, z); return m }
const arched = (kit: Kit, g: T.Object3D, x: number, y: number, z: number, turn: number, w: number, h: number, c = DARK, rim = '') => { const a = kit.group(g, x, y, z), arch = (r: number, up: number): [number, number][] => [[-r, 0], [r, 0], ...Array.from({ length: 7 }, (_, i): [number, number] => [Math.cos((i / 6) * Math.PI) * r, up + Math.sin((i / 6) * Math.PI) * r])]; a.rotation.y = turn; if (rim) kit.cut(a, rim, arch(w / 2 + 0.012, h - w / 2), 0.012); kit.cut(a, c, arch(w / 2, h - w / 2), 0.02); return a }
/** Hangs from its origin. */
export function bell(kit: Kit, p: T.Object3D, r: number) { const b = kit.live(p); kit.lathe(b, '#c79a4a', [[r, -r * 1.9], [r * 0.82, -r * 1.55], [r * 0.6, -r * 0.8], [r * 0.45, -r * 0.3], [0, -r * 0.1]], 0, 0, 0, 14); kit.ball(b, '#4a3f2c', r * 0.22, 0, -r * 1.9, 0); return b }

/** Creutz's shaft head from 1852: three red boxes on top of each other, black shutters, and the bell at the very top. 1.5 high. */
export function creutz(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), boards = (w: number, h: number, y: number) => { for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) { kit.box(g, DEEP, 0.009, h, 0.009, -w / 2 + (i * w) / 8, y, (s * w) / 2); kit.box(g, DEEP, 0.009, h, 0.009, (s * w) / 2, y, -w / 2 + (i * w) / 8) } }
  kit.box(g, STONE, 0.7, 0.1, 0.7, 0, -0.05, 0)
  kit.box(g, FALU, 0.64, 0.42, 0.64, 0, 0.05, 0); boards(0.64, 0.42, 0.05); hip(kit, g, TAR, 0.76, 0.76, 0.46, 0.09, 0, 0, 0.62)
  kit.box(g, FALU, 0.46, 0.3, 0.46, 0, 0.53, 0); boards(0.46, 0.3, 0.53); hip(kit, g, TAR, 0.58, 0.58, 0.82, 0.08, 0, 0, 0.58)
  for (const s of [0, 1, 2, 3]) { const a = (s * Math.PI) / 2, c = Math.cos(a), q = Math.sin(a); for (const x of [-0.17, 0.17]) arched(kit, g, x * c + 0.322 * q, 0.09, -x * q + 0.322 * c, a, 0.19, 0.3); for (const x of [-0.13, 0, 0.13]) arched(kit, g, x * c + 0.232 * q, 0.57, -x * q + 0.232 * c, a, 0.09, 0.2); kit.box(g, FALU, 0.04, 0.3, 0.04, 0.12 * c + 0.12 * q, 0.88, -0.12 * q + 0.12 * c); kit.box(g, FALU, 0.26, 0.05, 0.03, 0.125 * q, 1.13, 0.125 * c).rotation.y = a; kit.box(g, FALU, 0.26, 0.05, 0.03, 0.125 * q, 0.88, 0.125 * c).rotation.y = a }
  hip(kit, g, TAR, 0.36, 0.36, 1.17, 0.09, 0, 0, 0.12); kit.rod(g, IRON, [0, 1.25, 0], [0, 1.52, 0], 0.007); kit.box(g, IRON, 0.13, 0.035, 0.008, 0.03, 1.44, 0)
  const b = bell(kit, g, 0.075); b.position.set(0, 1.14, 0)
  return Object.assign(g, { bell: b })
}
/** The house of the water wheel, tall and narrow. The front (+z) comes off to show the wheel, which looks along x. */
export function wheelhouse(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), W = 0.42, D = 0.86, H = 0.72, UP = 0.36; kit.box(g, STONE, W + 0.06, 0.1, D + 0.06, 0, -0.05, 0)
  const wall = (o: T.Object3D, x: number) => { const m = kit.cut(o, FALU, [[-D / 2, 0], [D / 2, 0], [D / 2, H], [0, H + UP], [-D / 2, H]], 0.03, x, 0.03, 0); m.rotation.y = Math.PI / 2; for (const s of [-1, 1]) kit.box(o, WHITE, 0.04, H, 0.04, x, 0.03, (s * D) / 2); for (let i = 1; i < 10; i++) { const z = -D / 2 + (i * D) / 10; kit.box(o, DEEP, 0.036, H + UP * (1 - Math.abs(z) / (D / 2)) - 0.03, 0.008, x, 0.03, z) } }
  wall(g, W / 2); kit.box(g, FALU, W, H, 0.03, 0, 0.03, -D / 2); kit.box(g, FALU, W, H, 0.03, 0, 0.03, D / 2)
  const front = kit.live(g); wall(front, -W / 2); kit.box(front, WHITE, 0.045, 0.2, 0.15, -W / 2, 0.03, 0.2); kit.box(front, DARK, 0.055, 0.18, 0.11, -W / 2, 0.03, 0.2)
  const lid = kit.group(g); lid.rotation.y = Math.PI / 2; roof(kit, lid, TAR, D, W, H + 0.02, 0.0001); lid.clear()
  // The ridge runs along x here, over the narrow side.
  for (const s of [-1, 1]) { const len = Math.hypot(D / 2, UP) + 0.06, r = kit.box(g, TAR, W + 0.12, 0.03, len, 0, H + 0.03 + UP / 2 - 0.015, (s * (D / 2 + 0.03)) / 2); r.rotation.x = s * Math.atan2(UP, D / 2) }
  const wheel = kit.live(g, 0, 0.42, 0), R = 0.36; for (const x of [-0.09, 0.09]) { const r = kit.ring(wheel, '#8a5f3c', R, 0.02, x, 0, 0); r.rotation.y = Math.PI / 2 } for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, q = kit.box(wheel, '#a5744a', 0.2, 0.012, 0.085, 0, Math.sin(a) * R, Math.cos(a) * R); q.rotation.x = -a + 0.5; if (i % 2) for (const x of [-0.09, 0.09]) kit.rod(wheel, '#8a5f3c', [x, 0, 0], [x, Math.sin(a) * R, Math.cos(a) * R], 0.012) } const hub = kit.disk(wheel, IRON, 0.04, 0.3, 0, 0, 0, 0.04, 10); hub.rotation.z = Math.PI / 2; hub.position.x = 0.15
  return Object.assign(g, { front, wheel })
}
/** The mine office, Gruvstugan: yellow, with a green copper roof and a lantern on top. The front looks along +z. */
export function office(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), pane = (x: number, y: number, z: number, h: number) => { kit.box(g, '#f6eedd', 0.075, h + 0.03, 0.01, x, y - 0.015, z); kit.box(g, kit.window, 0.05, h, 0.018, x, y, z) }
  kit.box(g, STONE, 1.16, 0.06, 0.48, 0, -0.02, 0); kit.box(g, OCHRE, 1.12, 0.42, 0.44, 0, 0.03, 0); kit.box(g, '#f6eedd', 1.16, 0.03, 0.48, 0, 0.44, 0); hip(kit, g, PATINA, 1.22, 0.54, 0.46, 0.1, 0, 0, 0.78); hip(kit, g, PATINA, 0.96, 0.43, 0.55, 0.1, 0, 0, 0.7)
  kit.cut(g, OCHRE, [[-0.2, 0], [0.2, 0], [0.2, 0.44], [0, 0.6], [-0.2, 0.44]], 0.05, 0, 0.03, 0.23); kit.disk(g, kit.window, 0.035, 0.01, 0, 0.5, 0.257, 0.035, 14).rotation.x = Math.PI / 2
  for (let i = 0; i < 9; i++) for (const y of [0.09, 0.28]) for (const s of [-1, 1]) if (!(i === 4 && y < 0.1 && s > 0)) pane(-0.48 + i * 0.12, y, s > 0 && Math.abs(i - 4) < 2 ? 0.258 : s * 0.222, 0.11)
  kit.box(g, '#5a3a2a', 0.08, 0.14, 0.02, 0, 0.03, 0.255)
  kit.disk(g, OCHRE, 0.07, 0.12, 0, 0.64, 0, 0.07, 8); for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4; kit.box(g, kit.window, 0.035, 0.06, 0.012, Math.sin(a) * 0.066, 0.67, Math.cos(a) * 0.066).rotation.y = a } kit.lathe(g, PATINA, [[0.095, 0], [0.08, 0.04], [0.045, 0.08], [0.02, 0.1], [0, 0.17]], 0, 0.76, 0, 10)
  for (const s of [-1, 1]) { const w = kit.group(g, s * 0.98, 0, 0.12); kit.box(w, OCHRE, 0.6, 0.18, 0.26); roof(kit, w, '#8a5a3c', 0.6, 0.26, 0.18, 0.12); gable(kit, w, OCHRE, 0.6, 0.26, 0.18, 0.12); for (let i = 0; i < 5; i++) { kit.box(w, WHITE, 0.06, 0.09, 0.01, -0.22 + i * 0.11, 0.06, 0.131); kit.box(w, kit.window, 0.04, 0.07, 0.016, -0.22 + i * 0.11, 0.07, 0.131) } }
  return g
}
/** Adolf Fredrik's shaft head: a red castle for ore. */
export function castle(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.box(g, FALU, 0.46, 0.62, 0.34); kit.box(g, WHITE, 0.52, 0.025, 0.4, 0, 0.6, 0); kit.box(g, TAR, 0.5, 0.04, 0.36, 0, 0.625, 0)
  for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) { const z = -0.17 + i * 0.057; kit.box(g, FALU, 0.025, 0.07 + 0.08 * (1 - Math.abs(i - 3) / 3), 0.04, s * 0.25, 0.62, z) } for (const x of [-0.15, -0.06, 0.06, 0.15]) { const w = arched(kit, g, x, 0.26, s * 0.172, s > 0 ? 0 : Math.PI, 0.055, 0.26, DARK, WHITE); w.name = 'shutter' } kit.box(g, WHITE, 0.17, 0.15, 0.01, 0, 0, s * 0.172); kit.box(g, DARK, 0.14, 0.13, 0.018, 0, 0, s * 0.172) }
  return g
}
/** Husberg's pivot: a red tent of wood on legs, in which ropes were led round a corner. */
export function pivot(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.39; kit.rod(g, FALU, [Math.cos(a) * 0.15, 0, Math.sin(a) * 0.15], [Math.cos(a) * 0.2, 0.2, Math.sin(a) * 0.2], 0.016); arched(kit, g, Math.sin((i / 8) * TAU) * 0.205, 0.26, Math.cos((i / 8) * TAU) * 0.205, (i / 8) * TAU, 0.06, 0.12, DARK, WHITE) }
  kit.disk(g, FALU, 0.215, 0.25, 0, 0.19, 0, 0.215, 8).rotation.y = 0.39; kit.disk(g, WHITE, 0.26, 0.02, 0, 0.42, 0, 0.26, 16); kit.lathe(g, TAR, [[0.265, 0], [0.14, 0.1], [0.05, 0.24], [0.012, 0.32], [0, 0.33]], 0, 0.435, 0, 12); kit.ball(g, PATINA, 0.022, 0, 0.78, 0); const w = kit.ring(g, IRON, 0.1, 0.012, 0, 0.1, 0); w.rotation.x = Math.PI / 2; return g
}
/** The newest of them, from 1970, in concrete: 40 metres. */
export function oscar(kit: Kit, p: T.Object3D) { const g = kit.group(p); kit.box(g, '#a3503c', 0.3, 1.05, 0.3); kit.box(g, '#8f4434', 0.42, 0.34, 0.36, 0.03, 1.02, 0); kit.box(g, TAR, 0.44, 0.03, 0.38, 0.03, 1.36, 0); for (let i = 0; i < 3; i++) kit.box(g, kit.window, 0.05, 0.08, 0.37, -0.09 + i * 0.12, 1.14, 0); kit.box(g, '#a3503c', 0.3, 0.3, 0.4, 0.05, 0, -0.34); kit.box(g, TAR, 0.32, 0.03, 0.42, 0.05, 0.3, -0.34); return g }

/** The tower stands in the west (-x). `spire` is how high it goes up on top of that. */
function brickChurch(kit: Kit, p: T.Object3D, { wall = BRICK, long = 1.1, wide = 0.5, tower = 0.95, spire = 1, turrets = false, roofs = '#4f6660' } = {}) {
  const g = kit.group(p); kit.box(g, STONE, long + 0.06, 0.05, wide + 0.06, 0, -0.02, 0)
  // Two low aisles and a high nave.
  kit.box(g, wall, long, 0.3, wide, 0, 0, 0); for (const s of [-1, 1]) { const r = kit.box(g, roofs, long + 0.05, 0.025, 0.2, 0, 0.33, s * (wide / 2 - 0.07)); r.rotation.x = s * 0.5; for (let i = 0; i < 6; i++) arched(kit, g, -long / 2 + 0.22 + (i * (long - 0.34)) / 5, 0.07, (s * wide) / 2, s > 0 ? 0 : Math.PI, 0.075, 0.19, '#2a2830', '#eadfc8').children.at(-1)!.name = 'pane' }
  kit.box(g, wall, long, 0.44, wide * 0.5); gable(kit, g, wall, long, wide * 0.5, 0.44, 0.17); roof(kit, g, roofs, long, wide * 0.5, 0.44, 0.17); kit.disk(g, wall, wide * 0.27, 0.4, long / 2, 0, 0, wide * 0.27, 6); kit.cone(g, roofs, wide * 0.31, 0.16, long / 2, 0.4, 0, 6)
  const t = kit.group(g, -long / 2 - 0.1, 0, 0), W = 0.32; kit.box(t, wall, W, tower, W); for (const y of [0.34, 0.66]) kit.box(t, '#eadfc8', W + 0.015, 0.012, W + 0.015, 0, y * tower + 0.03, 0); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, q = kit.group(t); q.rotation.y = a; arched(kit, q, 0, tower * 0.42, W / 2, 0, 0.08, 0.17, DARK, '#eadfc8'); const c = kit.disk(q, DARK, 0.062, 0.012, 0, tower - 0.12, W / 2, 0.062, 18); c.rotation.x = Math.PI / 2; const r = kit.ring(q, '#e8c35a', 0.062, 0.006, 0, tower - 0.12, W / 2 + 0.012); r.name = 'dial'; kit.box(q, '#e8c35a', 0.006, 0.045, 0.006, 0, tower - 0.12, W / 2 + 0.014); kit.box(q, '#e8c35a', 0.03, 0.006, 0.006, 0.013, tower - 0.12, W / 2 + 0.014); if (turrets) { kit.cone(q, '#5f8a78', 0.045, 0.3, W / 2 - 0.02, tower, W / 2 - 0.02, 8) } }
  kit.box(t, '#eadfc8', W + 0.03, 0.02, W + 0.03, 0, tower - 0.01, 0); hip(kit, t, '#46564f', W + 0.02, W + 0.02, tower, 0.13, 0, 0, 0.42); kit.disk(t, PATINA, 0.065, 0.13, 0, tower + 0.12, 0, 0.065, 8); kit.cone(t, '#54685e', 0.085, spire, 0, tower + 0.24, 0, 8); kit.rod(t, '#e8c35a', [0, tower + 0.22 + spire, 0], [0, tower + 0.36 + spire, 0], 0.006); kit.rod(t, '#e8c35a', [-0.03, tower + 0.32 + spire, 0], [0.03, tower + 0.32 + spire, 0], 0.005)
  arched(kit, t, -W / 2, 0, 0, -Math.PI / 2, 0.12, 0.2, '#5a3a2a', '#eadfc8'); return g
}
/** Stora Kopparbergs kyrka, the oldest building in town: brick, a spire of copper, and four small ones around it. */
export const oldChurch = (kit: Kit, p: T.Object3D) => brickChurch(kit, p, { turrets: true, spire: 0.85, long: 1.25 })
export const kristine = (kit: Kit, p: T.Object3D) => brickChurch(kit, p, { wall: '#b9604a', roofs: '#4d5058', spire: 1.15, tower: 1.05, long: 0.95, wide: 0.56 })

/** The station: sand-coloured, with a lantern in the middle. Looks along +z. */
export function station(kit: Kit, p: T.Object3D) { const g = kit.group(p), C = '#cdbf9f'; const wing = (x: number, w: number, h: number) => { kit.box(g, C, w, h, 0.34, x, 0, 0); kit.box(g, WHITE, w + 0.03, 0.02, 0.37, x, h - 0.01, 0); hip(kit, g, '#5b6068', w + 0.06, 0.4, h, 0.09, x, 0, 0.6); for (let i = 0; i < Math.round(w / 0.1); i++) for (let y = 0.05; y < h - 0.08; y += 0.14) for (const s of [-1, 1]) kit.box(g, kit.window, 0.045, 0.085, 0.012, x - w / 2 + 0.05 + i * 0.1, y, s * 0.17) }; wing(0, 0.5, 0.3); wing(-0.42, 0.36, 0.34); wing(0.42, 0.36, 0.44); kit.box(g, C, 0.14, 0.44, 0.2, 0, 0, 0); kit.disk(g, C, 0.05, 0.1, 0, 0.44, 0, 0.05, 8); kit.lathe(g, '#4a4f58', [[0.07, 0], [0.05, 0.05], [0.015, 0.08], [0, 0.18]], 0, 0.54, 0, 10); kit.sign(g, 'FALUN', 0.075, 0, 0.33, 0.176, { bg: '#1d4f8f', ink: '#ffffff' }); return g }

/** Lilla Hyttnäs in Sundborn, as the Larssons made it: a log cabin in red and green, an orange gable, a tall white chimney, and a pale studio at an angle. The front looks along +z.
 *  Colours after the photographs of the county, https://www.lansstyrelsen.se (Carl Larssongården). `parts` can be shown grey: that is before they began to paint. */
export function hyttnas(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), LOG = '#a5392c', GREEN = '#3f6b4a', ORANGE = '#d9653a', CREAM = '#efe2c4'
  const old = kit.live(g), fresh = Array.from({ length: 5 }, () => kit.live(g)), both = (i: number, make: (o: T.Object3D, c: (now: string, then?: string) => string) => void) => { make(fresh[i], (c) => c); const o = kit.live(old); make(o, (_, then = '#9b938a') => then); o.scale.set(0.985, 0.995, 0.985); return o }
  const olds = [
    // The old cabin, with the veranda in front.
    both(0, (o, c) => { kit.box(o, STONE, 0.86, 0.05, 0.46, 0.26, -0.02, 0); for (let i = 0; i < 7; i++) kit.box(o, c(i % 2 ? LOG : '#96332a', i % 2 ? '#948b82' : '#8a8178'), 0.826, 0.044, 0.426, 0.26, 0.03 + i * 0.044, 0); gable(kit, o, c(LOG), 0.82, 0.42, 0.33, 0.17, 0.26) }),
    both(1, (o, c) => { for (const x of [0.1, 0.32]) { kit.box(o, c(GREEN), 0.2, 0.17, 0.03, x, 0.14, 0.215); kit.box(o, kit.window, 0.165, 0.13, 0.04, x, 0.16, 0.215); for (const u of [-0.04, 0.04]) kit.box(o, c(GREEN), 0.01, 0.13, 0.045, x + u, 0.16, 0.215) } arched(kit, o, 0.55, 0.13, 0.212, 0, 0.15, 0.2, '#8fb0b8', c(WHITE)); kit.box(o, c(GREEN), 0.86, 0.03, 0.05, 0.26, 0.32, 0.22) }),
    // The part with the orange gable, and the way in.
    both(2, (o, c) => { kit.box(o, c(LOG), 0.36, 0.3, 0.4, -0.32, 0.02, 0.0); const f = kit.cut(o, c(ORANGE), [[-0.17, 0], [0.17, 0], [0.17, 0.2], [0, 0.34], [-0.17, 0.2]], 0.36, -0.32, 0.32, 0.02); f.name = 'gable'; kit.box(o, c(WHITE), 0.1, 0.13, 0.02, -0.32, 0.37, 0.2); kit.box(o, kit.window, 0.075, 0.105, 0.028, -0.32, 0.383, 0.2); for (const s of [-1, 1]) { const b = kit.box(o, c(WHITE), 0.27, 0.025, 0.03, -0.32 + s * 0.1, 0.6, 0.21); b.rotation.z = -s * 0.69 } kit.box(o, c(GREEN), 0.2, 0.012, 0.16, -0.3, 0.26, 0.28); kit.box(o, c('#e8a13a'), 0.09, 0.18, 0.03, -0.26, 0.02, 0.2); kit.box(o, c(GREEN), 0.07, 0.18, 0.03, -0.35, 0.02, 0.2) }),
    // The studio from 1899.
    both(3, (o, c) => { const s = kit.group(o, -0.86, 0, 0.12); s.rotation.y = 0.5; kit.box(s, c(LOG), 0.74, 0.07, 0.46); kit.box(s, c(CREAM, '#b3aca2'), 0.72, 0.36, 0.44, 0, 0.05, 0); gable(kit, s, c(CREAM, '#b3aca2'), 0.72, 0.44, 0.4, 0.17); kit.box(s, c('#a02a30'), 0.44, 0.15, 0.02, -0.04, 0.15, 0.222); for (let i = 0; i < 5; i++) kit.box(s, kit.window, 0.07, 0.115, 0.03, -0.21 + i * 0.085, 0.168, 0.222) }),
    both(4, (o, c) => { kit.box(o, c(WHITE), 0.1, 0.78, 0.1, -0.08, 0.02, 0.17); kit.box(o, c('#4a3a34'), 0.13, 0.05, 0.13, -0.08, 0.8, 0.17); for (let i = 0; i < 7; i++) { kit.box(o, c(WHITE), 0.014, 0.12, 0.014, 0.76, 0, 0.2 + i * 0.055); } kit.box(o, c(WHITE), 0.02, 0.014, 0.4, 0.76, 0.11, 0.36) }),
  ]
  roof(kit, g, '#a5674a', 0.82, 0.42, 0.33, 0.17, 0.26, 0, 0.06); for (const s of [-1, 1]) { const r = kit.box(g, '#a5674a', 0.27, 0.025, 0.42, -0.32 + s * 0.098, 0.585, 0.01); r.rotation.z = -s * 0.69 } { const s = kit.group(g, -0.86, 0, 0.12); s.rotation.y = 0.5; roof(kit, s, '#5f8a7c', 0.72, 0.44, 0.41, 0.17, 0, 0, 0.05) } kit.box(g, '#3b3a42', 0.07, 0.14, 0.07, 0.42, 0.47, -0.05)
  old.visible = false
  return Object.assign(g, { old, olds, fresh })
}

/** Kåre. Looks along +x. His horns and his beard are apart, because their colour matters. */
export function kare(kit: Kit, p: T.Object3D, size = 1, c = '#f4efe4') {
  const g = kit.live(p), head = kit.live(g, 0.15, 0.25, 0); g.scale.setScalar(size)
  kit.ball(g, c, 0.15, 0, 0.21, 0, 0.09, 0.08); kit.ball(g, c, 0.1, -0.05, 0.25, 0, 0.06, 0.07); kit.rod(g, c, [0.1, 0.23, 0], [0.16, 0.3, 0], 0.045); kit.cone(g, c, 0.025, 0.09, -0.15, 0.25, 0, 6).rotation.z = 0.7
  kit.ball(head, c, 0.062, 0.035, 0.07, 0, 0.05, 0.045).rotation.z = -0.45; kit.ball(head, '#e8b9a8', 0.026, 0.085, 0.045, 0, 0.022, 0.026); for (const s of [-1, 1]) { kit.ball(head, '#241d2b', 0.011, 0.05, 0.09, s * 0.036); const e = kit.ball(head, c, 0.034, -0.005, 0.09, s * 0.065, 0.012, 0.018); e.rotation.x = s * 0.5 }
  const horns = (o: T.Object3D, k: string, r: number) => { for (const s of [-1, 1]) kit.tube(o, k, [[0.0, 0.11, s * 0.022], [-0.02, 0.2, s * 0.04], [-0.09, 0.26, s * 0.065], [-0.16, 0.24, s * 0.085]], r); kit.cone(o, k, r * 1.7, 0.1, 0.05, -0.06, 0, 6).rotation.x = Math.PI }
  const plain = kit.live(head), red = kit.live(head); horns(plain, '#8d7a5e', 0.015); plain.children.at(-1)!.position.y = 0.035; horns(red, '#b8341f', 0.018); red.children.at(-1)!.position.y = 0.035; kit.ball(red, '#b8341f', 0.035, 0.03, 0.115, 0, 0.022, 0.032); red.visible = false
  const legs = [[-0.09, -1], [-0.09, 1], [0.09, -1], [0.09, 1]].map(([x, s]) => { const l = kit.live(g, x, 0.17, s * 0.045); kit.rod(l, c, [0, 0, 0], [0, -0.14, 0], 0.017); kit.box(l, '#4a4038', 0.034, 0.03, 0.034, 0, -0.17, 0); return l })
  return Object.assign(g, { head, plain, red, trot: (k: number, much = 0.5) => legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i % 3 ? Math.PI : 0)) * much)) })
}
/** A big, patient ox. Looks along +x. */
export function ox(kit: Kit, p: T.Object3D, coat = '#9b4f2e', size = 1) {
  const g = kit.live(p), head = kit.live(g, 0.21, 0.29, 0); g.scale.setScalar(size)
  kit.ball(g, coat, 0.2, -0.02, 0.25, 0, 0.12, 0.105); kit.ball(g, coat, 0.13, 0.1, 0.28, 0, 0.12, 0.1); kit.ball(g, '#f3ece0', 0.09, -0.04, 0.17, 0, 0.05, 0.08); kit.rod(g, coat, [-0.2, 0.3, 0], [-0.24, 0.12, 0], 0.012)
  kit.ball(head, coat, 0.085, 0.03, 0, 0, 0.065, 0.06).rotation.z = -0.5; kit.ball(head, '#e6b9a6', 0.042, 0.095, -0.045, 0, 0.034, 0.042); for (const s of [-1, 1]) { kit.tube(head, '#efe6cf', [[0, 0.05, s * 0.04], [0.01, 0.07, s * 0.1], [0.05, 0.12, s * 0.12]], 0.012); kit.ball(head, '#241d2b', 0.012, 0.055, 0.025, s * 0.05); kit.ball(head, coat, 0.035, -0.02, 0.02, s * 0.085, 0.014, 0.02) }
  const legs = [[-0.13, -1], [-0.13, 1], [0.12, -1], [0.12, 1]].map(([x, s]) => { const l = kit.live(g, x, 0.19, s * 0.06); kit.rod(l, coat, [0, 0, 0], [0, -0.16, 0], 0.028); kit.box(l, '#3a302c', 0.055, 0.03, 0.055, 0, -0.19, 0); return l })
  return Object.assign(g, { head, trot: (k: number, much = 0.4) => legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i % 3 ? Math.PI : 0)) * much)) })
}
/** A Falu sausage: a fat red ring, tied at the ends. Lies in x/y, .2 across. */
export function sausage(kit: Kit, p: T.Object3D, size = 1) { const g = kit.live(p), n = 9; g.scale.setScalar(size); kit.tube(g, '#c8402c', Array.from({ length: n }, (_, i): P3 => { const a = 2.0 + (i / (n - 1)) * 5.4; return [Math.cos(a) * 0.09, Math.sin(a) * 0.09, i < 4 ? 0.008 : -0.008] }), 0.03); for (const a of [2.0, 7.4]) kit.ball(g, '#c8402c', 0.03, Math.cos(a) * 0.09, Math.sin(a) * 0.09, a < 3 ? 0.008 : -0.008); kit.rod(g, '#f4ecd8', [Math.cos(2) * 0.09, Math.sin(2) * 0.09 + 0.01, 0.01], [Math.cos(7.4) * 0.09, Math.sin(7.4) * 0.09, -0.01], 0.008); return g }
/** Ten daler in one piece: a copper plate with a stamp in each corner and one in the middle. Flat in x/y, .3 by .5 like the real one, seen beside a doll. */
export function plate(kit: Kit, p: T.Object3D, w = 0.17, h = 0.34) { const g = kit.live(p), c = '#c4713c'; kit.box(g, c, w, h, 0.022, 0, -h / 2, 0); for (const [x, y] of [[0, 0], [-0.32, -0.38], [0.32, -0.38], [-0.32, 0.38], [0.32, 0.38]]) for (const s of [-1, 1]) { const d = kit.disk(g, '#8f4a24', w * 0.13, 0.005, x * w, y * h, s * 0.0115, w * 0.13, 12); d.rotation.x = Math.PI / 2 } return g }

const COATS = ['#c8402f', '#2f6fae', '#e8a23e', '#4f7a5c', '#7a4a6e', '#d9793a', '#3a4a6e', '#b9a13c', '#8a3f3a', '#5f8fa3'], HATS = ['#8a3f3a', '#e8a23e', '#f4f1ea', '#3a4a6e', undefined]
export const coat = (i: number) => COATS[i % 10]
/** Somebody from here, dressed for October. */
export const local = (kit: Kit, p: T.Object3D, i: number, size = 0.5) => { const d = doll(kit, p, coat(i), { hat: HATS[(i * 3) % 5], hair: ['#e2c069', '#6d4630', '#c9c5bd', '#3a2a22'][i % 4], skirt: i % 5 === 2 ? '#3a4660' : undefined, trousers: ['#333a52', '#4a4238', '#2f4a66'][i % 3] }); d.scale.setScalar(size); return d }
/** A miner of old times, in grey wool and a tall felt hat. */
export function miner(kit: Kit, p: T.Object3D, i: number, bare = false) { const c = ['#6a5c50', '#5b5a5e', '#7a6650', '#56504a'][i % 4], d = doll(kit, p, c, { trousers: '#3f3a38', hair: ['#6d4630', '#c9a25a', '#8a5a34', '#4a3526'][i % 4], hat: bare ? undefined : '#2e2a2c', tall: true }); return { d, arm: limb(kit, d, c, 1), other: limb(kit, d, c, -1) } }

const LEAF = ['#eab433', '#f0c64c', '#dc9527', '#e8a52c']
/** A birch in October: white trunk, all gold. */
export function birch(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h: number, i: number) { const g = kit.group(p, x, y, z), c = LEAF[i % 4]; g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#f4f0e6', 0.04, 0.6, 0, 0, 0, 0.025, 6); kit.box(g, '#3a3532', 0.055, 0.014, 0.055, 0, 0.2, 0); kit.ball(g, c, 0.22, 0, 0.72, 0, 0.36); kit.ball(g, LEAF[(i + 1) % 4], 0.15, 0.13, 0.54, 0.05, 0.2); kit.ball(g, c, 0.14, -0.12, 0.6, -0.05, 0.2); return g }
/** Maples, rowans and aspens: red and orange. */
export function maple(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h: number, i: number) { return kit.tree(p, x, z, h, y, ['#d9632c', '#c8452c', '#e5882e', '#d9a03a'][i % 4]) }
/** A heap of slag: black glassy lumps, which nothing wanted to grow on for centuries. */
export function slag(kit: Kit, p: T.Object3D, x: number, y: number, z: number, r: number, h: number, i: number) { const g = kit.group(p, x, y - 0.05, z); for (let k = 0; k < 7; k++) { const a = k * 0.9 + i, q = k ? r * 0.52 : 0; const m = kit.mesh(g, new T.IcosahedronGeometry(1, 0), ['#4e4650', '#5c4a4c', '#443f4a', '#6b4e48'][(k + i) % 4], Math.cos(a) * q, 0, Math.sin(a) * q); m.scale.set(lerp(r * 0.55, r * 0.8, dice(k, i)), h * (k ? 0.65 + 0.3 * dice(i, k) : 1.1), lerp(r * 0.5, r * 0.75, dice(i, k + 3))); m.rotation.y = a } return g }
export { TAR, PATINA, STONE, IRON, DEEP, OCHRE }

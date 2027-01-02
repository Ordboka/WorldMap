// What stands in Skellefteå: the white church, grey cottages, two bridges of wood, and a tower of rooms.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import { TAU, dice } from '@/engine/ease'
import { WARM } from '../models'

type P = T.Object3D
export const SNOW = '#c6d6fb', ROOF = '#b4c6f4', RED = '#a63c30', LOG = '#5b5c69', PINE = '#e0a45c', DIM = '#4a5580'

const arch = (w: number, h: number): [number, number][] => [[-w / 2, 0], [w / 2, 0], [w / 2, h - w / 2], ...Array.from({ length: 5 }, (_, i): [number, number] => { const a = ((i + 1) / 6) * Math.PI; return [Math.cos(a) * w / 2, h - w / 2 + Math.sin(a) * w / 2] }), [-w / 2, h - w / 2]]
/** The Landskyrka: a cross with four equal arms, a gable with pillars on each, and a black dome with a lantern on it. The windows can be lit one arm at a time. */
export function whiteChurch(kit: Kit, g: P) {
  const wall = '#fff0bd', trim = '#fffbe9', black = '#2b2c3c'
  const lit = [0, 1, 2, 3].map((k) => {
    const a = kit.group(g); a.rotation.y = (k * Math.PI) / 2
    kit.box(a, '#8d93ad', 0.72, 0.05, 0.82, 0, 0, 0.62); kit.box(a, wall, 0.66, 0.52, 0.72, 0, 0.03, 0.62)
    kit.cut(a, wall, [[-0.35, 0.54], [0.35, 0.54], [0, 0.74]], 0.74, 0, 0, 0.62); kit.box(a, trim, 0.74, 0.035, 0.78, 0, 0.53, 0.625)
    for (const s of [-1, 1]) kit.box(a, ROOF, 0.45, 0.035, 0.84, s * 0.19, 0.655, 0.61).rotation.z = -s * 0.52
    for (let i = 0; i < 4; i++) kit.box(a, trim, 0.055, 0.5, 0.05, -0.29 + i * 0.193, 0.04, 0.99)
    kit.disk(a, black, 0.05, 0.02, 0, 0.62, 0.985, 0.05, 14).rotation.x = Math.PI / 2
    const w = kit.live(a), glass = kit.lit(WARM)
    for (const x of [-0.193, 0, 0.193]) kit.cut(w, x ? glass : '#6b4a35', arch(0.1, x ? 0.26 : 0.3), 0.03, x, x ? 0.12 : 0.05, 0.98)
    for (const s of [-1, 1]) for (const z of [0.5, 0.76]) { const o = kit.cut(w, glass, arch(0.1, 0.28), 0.03, s * 0.33, 0.13, z); o.rotation.y = Math.PI / 2 }
    return w
  })
  kit.box(g, wall, 0.7, 0.36, 0.7, 0, 0.6, 0); kit.box(g, trim, 0.78, 0.04, 0.78, 0, 0.94, 0); kit.box(g, wall, 0.62, 0.36, 0.62, 0, 0.98, 0)
  for (let k = 0; k < 4; k++) { const s = kit.group(g); s.rotation.y = (k * Math.PI) / 2; for (const x of [-0.14, 0, 0.14]) kit.cut(s, black, arch(0.085, 0.26), 0.03, x, 1.03, 0.306); for (const x of [-0.27, -0.07, 0.07, 0.27]) kit.box(s, trim, 0.04, 0.32, 0.04, x, 0.99, 0.31) }
  kit.box(g, trim, 0.72, 0.045, 0.72, 0, 1.33, 0); kit.lathe(g, black, [[0.36, 1.37], [0.355, 1.45], [0.31, 1.56], [0.22, 1.65], [0.12, 1.7], [0, 1.7]], 0, 0, 0, 24)
  kit.disk(g, wall, 0.13, 0.2, 0, 1.69, 0, 0.13, 8); kit.disk(g, trim, 0.16, 0.03, 0, 1.88, 0, 0.16, 8); for (let k = 0; k < 4; k++) { const s = kit.group(g); s.rotation.y = (k * Math.PI) / 2; kit.disk(s, '#fff8dc', 0.065, 0.02, 0, 1.79, 0.115, 0.065, 14).rotation.x = Math.PI / 2; kit.box(s, black, 0.01, 0.045, 0.01, 0, 1.79, 0.137) }
  kit.disk(g, wall, 0.075, 0.17, 0, 1.9, 0, 0.075, 8); kit.lathe(g, black, [[0.1, 2.06], [0.09, 2.11], [0.03, 2.16], [0.015, 2.32], [0, 2.32]], 0, 0, 0, 12); kit.ball(g, '#f0c04a', 0.028, 0, 2.33, 0); kit.box(g, '#f0c04a', 0.012, 0.12, 0.012, 0, 2.34, 0); kit.box(g, '#f0c04a', 0.07, 0.012, 0.012, 0, 2.41, 0)
  return lit
}
/** One of its forerunners: of logs, or of stone. */
export function oldChurch(kit: Kit, g: P, w: number, d: number, h: number, wall: string, stone: boolean) {
  const up = w * 0.75, slope = Math.atan2(up, w / 2), len = Math.hypot(up, w / 2) + 0.06
  kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + up], [-w / 2, h]], d)
  for (const s of [-1, 1]) { kit.box(g, stone ? '#4b4752' : '#6a4c38', len, 0.045, d + 0.1, s * w / 4 + s * 0.015, h + up / 2 - 0.01, 0).rotation.z = -s * slope; for (let i = 0; i < 3; i++) kit.box(g, kit.lit(WARM), 0.02, h * 0.42, 0.05, s * w / 2, h * 0.32, (i - 1) * d * 0.28) }
  kit.box(g, '#4a3428', w * 0.24, h * 0.62, 0.03, 0, 0, d / 2); if (stone) for (const x of [-1, 1]) kit.box(g, kit.lit(WARM), 0.05, h * 0.42, 0.03, x * w * 0.3, h * 0.35, d / 2)
  if (!stone) for (let i = 1; i < 5; i++) kit.box(g, '#6f4e36', w + 0.012, 0.012, d + 0.012, 0, (i * h) / 5, 0)
  kit.box(g, wall, w * 0.26, 0.14, w * 0.26, 0, h + up - 0.06, 0); kit.cone(g, stone ? '#4b4752' : '#6a4c38', w * 0.22, 0.34, 0, h + up + 0.08, 0, 4).rotation.y = Math.PI / 4; kit.box(g, '#f0c04a', 0.012, 0.1, 0.012, 0, h + up + 0.41, 0); kit.box(g, '#f0c04a', 0.05, 0.012, 0.012, 0, h + up + 0.47, 0)
}
/** The old lady of the house: carved in walnut, on a throne, .5 high. She looks along +z. */
export function madonna(kit: Kit, p: P) {
  const g = kit.live(p), wood = '#a8703f', gown = '#8f5a30', gold = '#e3b04a'
  kit.box(g, '#7d4d2a', 0.2, 0.16, 0.16, 0, 0, -0.02); kit.box(g, '#7d4d2a', 0.22, 0.36, 0.03, 0, 0, -0.1)
  kit.lathe(g, gown, [[0, 0], [0.1, 0], [0.085, 0.14], [0.06, 0.2], [0, 0.21]], 0, 0, 0.03, 12); kit.lathe(g, wood, [[0, 0.16], [0.075, 0.16], [0.06, 0.28], [0.03, 0.33], [0, 0.34]], 0, 0, -0.01, 12)
  for (const s of [-1, 1]) { kit.rod(g, wood, [s * 0.065, 0.28, 0], [s * 0.08, 0.2, 0.07], 0.022); kit.rod(g, wood, [s * 0.08, 0.2, 0.07], [s * 0.04, 0.2, 0.12], 0.018) }
  kit.ball(g, gown, 0.062, 0, 0.385, -0.012, 0.075, 0.055); kit.ball(g, '#c98d58', 0.047, 0, 0.385, 0.012, 0.058, 0.045); for (const s of [-1, 1]) kit.ball(g, '#3a2418', 0.0075, s * 0.018, 0.392, 0.054); kit.ring(g, gold, 0.05, 0.012, 0, 0.435, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.cone(g, gold, 0.013, 0.04, Math.cos(a) * 0.05, 0.44, Math.sin(a) * 0.05, 4) }
  return g
}

/** A house in the church town: logs that nobody has ever painted, a door to every room, and stairs outside. The doors look along +z. `skip` leaves the front of some rooms open, by their number. */
export function loft(kit: Kit, p: P, len: number, i: number, skip: number[] = []) {
  const g = kit.group(p), D = 0.36, H = 0.5, wall = [LOG, '#666773', '#53535f'][i % 3], n = Math.round(len / 0.36), each = len / n
  if (skip.length) { kit.box(g, wall, len, H, 0.02, 0, 0, -D / 2 + 0.01); for (let k = 0; k <= n; k++) kit.box(g, wall, 0.02, H, D, -len / 2 + k * each * (len - 0.02) / len + 0.01, 0, 0); kit.box(g, wall, len, 0.02, D, 0, 0.24, 0) } else kit.box(g, wall, len, H, D)
  kit.box(g, '#8f94a8', len + 0.02, 0.04, D + 0.02, 0, -0.02, 0)
  kit.cut(g, wall, [[-D / 2, H], [D / 2, H], [0, H + 0.13]], len).rotation.y = Math.PI / 2
  for (const s of [-1, 1]) kit.box(g, SNOW, len + 0.1, 0.05, 0.25, 0, H + 0.05, s * 0.108).rotation.x = s * 0.58
  kit.box(g, SNOW, len + 0.1, 0.04, 0.06, 0, H + 0.115, 0)
  for (let k = 0; k < n; k++) {
    const x = -len / 2 + (k + 0.5) * each
    for (const f of [0, 1]) for (const s of [-1, 1]) {
      const y = f * 0.25, z = s * D / 2; if (s > 0 && !f && skip.includes(k)) continue
      if (s > 0 && skip.length && (f || !skip.includes(k))) kit.box(g, wall, each, 0.25, 0.02, x, y, z - 0.01)
      for (let j = 1; j < 4; j++) kit.box(g, '#474854', each, 0.008, 0.008, x, y + j * 0.062, z)
      kit.box(g, ['#7a5a45', '#4a4650', '#6d5a52'][(k + i + f) % 3], 0.085, 0.17, 0.02, x - 0.07, y + 0.025, z); const on = dice(k * 3 + f + s, i) > 0.72
      kit.box(g, '#a9aec4', 0.095, 0.095, 0.014, x + 0.08, y + 0.085, z); kit.box(g, on ? kit.lit(WARM) : '#3b4260', 0.075, 0.075, 0.022, x + 0.08, y + 0.095, z); if (!on) kit.box(g, '#565765', 0.04, 0.09, 0.026, x + 0.06, y + 0.088, z)
      if (!f) kit.box(g, SNOW, 0.12, 0.025, 0.07, x - 0.07, 0, z + s * 0.035)
    }
    if (k % 2 === i % 2) kit.box(g, '#8d5145', 0.07, 0.14, 0.07, x, H + 0.08, -0.05)
  }
  return g
}
/** Stairs up the front to a landing, for the rooms on the upper floor. */
export function stairs(kit: Kit, g: P, x: number, z: number, dir = 1) {
  kit.box(g, '#73707a', 0.2, 0.018, 0.13, x, 0.25, z + 0.065); kit.box(g, SNOW, 0.19, 0.01, 0.12, x, 0.267, z + 0.065)
  for (let i = 0; i < 6; i++) kit.box(g, i % 2 ? '#8a868f' : SNOW, 0.035, 0.012, 0.1, x + dir * (0.11 + i * 0.036), 0.215 - i * 0.04, z + 0.07)
  for (const v of [0.02, 0.12]) kit.rod(g, '#6b6872', [x + dir * 0.09, 0.25, z + v], [x + dir * 0.32, 0.01, z + v], 0.008)
  kit.rod(g, '#6b6872', [x + dir * 0.09, 0.37, z + 0.12], [x + dir * 0.32, 0.13, z + 0.12], 0.007); kit.rod(g, '#6b6872', [x - dir * 0.1, 0.36, z + 0.12], [x + dir * 0.09, 0.37, z + 0.12], 0.007); for (const u of [-0.1, 0.09]) kit.rod(g, '#6b6872', [x + dir * u, 0, z + 0.12], [x + dir * u, 0.37, z + 0.12], 0.009)
}

/** Lejonströmsbron: red timber on stone. Along +x from 0 to `long`, with the road on top at y = 0, `half` wide to each side. */
export function redBridge(kit: Kit, g: P, long: number, half: number, deep: number) {
  const n = 7, bay = long / n
  kit.box(g, '#8a5f4a', long, 0.05, half * 2, long / 2, -0.095, 0); for (const s of [-1, 1]) {
    const z = s * (half + 0.03); kit.box(g, RED, long + 0.1, 0.07, 0.045, long / 2, -0.09, z); kit.box(g, RED, long + 0.1, 0.028, 0.034, long / 2, 0.15, z); kit.box(g, SNOW, long + 0.1, 0.012, 0.036, long / 2, 0.178, z); kit.box(g, RED, long + 0.1, 0.02, 0.022, long / 2, 0.07, z)
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * bay; for (const k of [-1, 1]) { kit.rod(g, RED, [x + k * bay * 0.36, -0.02, z], [x, 0.27, z], 0.019); kit.rod(g, '#7f3029', [x + k * bay * 0.12, -0.1, z * 0.8], [x + k * bay * 0.42, -0.3, z * 0.8], 0.017) } kit.box(g, RED, 0.03, 0.3, 0.03, x, -0.03, z); kit.box(g, SNOW, 0.05, 0.016, 0.05, x, 0.275, z) }
    for (let i = 0; i <= n * 3; i++) kit.box(g, RED, 0.018, 0.17, 0.02, (i / (n * 3)) * long, -0.02, z)
  }
  for (let i = 1; i < n; i++) { const x = i * bay; const q = kit.disk(g, '#8c93ab', 0.17, deep - 0.09, x, -deep, 0, 0.12, 4); q.rotation.y = Math.PI / 4; q.scale.set(0.72, 1, 1.75); kit.disk(g, SNOW, 0.26, 0.03, x, -deep, 0, 0.2, 9).scale.z = 1.6 }
}

/** One storey of the hotel (two, really), with rooms along both sides. */
export const FLOOR = { w: 0.62, h: 0.2, d: 0.44, n: 9 }
export function storey(kit: Kit, g: P, i: number) {
  const { w, h, d } = FLOOR; kit.box(g, PINE, w, h, d)
  for (let f = 0; f < 2; f++) for (let k = 0; k < 6; k++) { const on = dice(k + 7 * f, i) > 0.36, c = on ? kit.lit(dice(k, i + f) > 0.6 ? '#ffe2a0' : WARM) : DIM; kit.box(g, c, 0.074, 0.066, d + 0.012, (k - 2.5) * 0.1, 0.02 + f * 0.1, 0) }
  kit.box(g, '#f3c98a', w + 0.02, 0.012, d + 0.02, 0, 0, 0)
  return g
}
/** The low part of the house, with everything but the hotel in it, and the two lift shafts that the rooms stand between. Its front looks along +z. */
export function saraBase(kit: Kit, g: P) {
  const wood = '#c98c48', H = FLOOR.h * FLOOR.n
  kit.box(g, '#8f98b8', 2.1, 0.04, 1.2, 0, -0.03, 0)
  for (const [x, z, w, h, d] of [[-0.05, -0.05, 1.8, 0.34, 0.96], [-0.52, -0.1, 0.74, 0.62, 0.72], [0.02, 0.12, 0.42, 0.48, 0.5], [0.7, 0.26, 0.42, 0.42, 0.36]] as const) {
    kit.box(g, wood, w, h, d, x, 0, z); kit.box(g, SNOW, w + 0.02, 0.025, d + 0.014, x, h, z); const n = Math.round(w / 0.07); for (let i = 0; i <= n; i++) kit.box(g, '#a86f34', 0.014, h - 0.03, d + 0.016, x - w / 2 + (i / n) * w, 0.02, z)
  }
  // Glass all along the street, and light behind it.
  for (let i = 0; i < 12; i++) kit.box(g, kit.lit(i % 4 === 1 ? '#ffe6ae' : '#ffd07a'), 0.115, 0.17, 0.02, -0.86 + i * 0.137, 0.03, 0.437)
  for (const s of [-1, 1]) { kit.box(g, '#b87c3c', 0.09, H + 0.08, FLOOR.d + 0.02, 0.45 + s * (FLOOR.w / 2 + 0.05), 0.34, -0.2); kit.box(g, SNOW, 0.1, 0.02, FLOOR.d + 0.03, 0.45 + s * (FLOOR.w / 2 + 0.05), 0.42 + H, -0.2); for (let i = 0; i < FLOOR.n; i++) kit.box(g, kit.lit(WARM), 0.095, 0.09, 0.05, 0.45 + s * (FLOOR.w / 2 + 0.05), 0.4 + i * FLOOR.h, -0.2) }
}
/** A lorry with a crane of its own, as they come out of the forest. Points along +x; the crane stands behind the cab. */
export function timberLorry(kit: Kit, p: P) {
  const g = kit.live(p), box = kit.box
  box(g, '#e2572f', 0.24, 0.27, 0.24, 0.5, 0.08, 0); box(g, '#23304e', 0.02, 0.11, 0.2, 0.62, 0.21, 0); box(g, '#23304e', 0.13, 0.09, 0.246, 0.53, 0.22, 0); box(g, SNOW, 0.24, 0.02, 0.22, 0.5, 0.35, 0); for (const z of [-0.08, 0.08]) box(g, kit.lit('#fff2b8'), 0.015, 0.04, 0.05, 0.62, 0.11, z)
  box(g, '#3b3f52', 1.35, 0.05, 0.16, -0.2, 0.09, 0); box(g, '#4c5168', 0.98, 0.03, 0.26, -0.38, 0.14, 0); for (const x of [0.48, 0.22, -0.12, -0.5, -0.72]) for (const z of [-0.1, 0.1]) kit.disk(g, '#1d1f2a', 0.07, 0.05, x, 0.07, z - 0.025, 0.07, 12).rotation.x = Math.PI / 2
  box(g, '#e2572f', 0.12, 0.12, 0.16, 0.26, 0.14, 0)
  return g
}
/** A freight train to the smelter by the sea: no names on it. */
export function freight(kit: Kit, root: P) {
  const e = kit.live(root), box = kit.box; e.name = 'vehicle engine'; box(e, '#3f7d56', 0.56, 0.17, 0.17, 0, 0.06, 0); box(e, '#e9c23f', 0.565, 0.03, 0.175, 0, 0.1, 0); box(e, '#2b3044', 0.56, 0.06, 0.12, 0, 0, 0); for (const s of [-1, 1]) { box(e, '#1d2333', 0.015, 0.07, 0.14, s * 0.28, 0.15, 0); for (const z of [-0.05, 0.05]) box(e, kit.lit('#fff2b8'), 0.012, 0.025, 0.03, s * 0.285, 0.08, z) } box(e, SNOW, 0.52, 0.018, 0.14, 0, 0.23, 0); kit.tube(e, '#2b3044', [[-0.06, 0.24, 0], [0.03, 0.29, 0], [-0.05, 0.34, 0]], 0.008); box(e, '#2b3044', 0.02, 0.01, 0.14, -0.05, 0.335, 0)
  const cars = Array.from({ length: 6 }, (_, i) => { const c = kit.live(root); c.name = 'vehicle ore'; box(c, '#2b3044', 0.42, 0.05, 0.12, 0, 0.01, 0); kit.cut(c, ['#8a4b3c', '#7d5046', '#93573f'][i % 3], [[-0.17, 0.06], [0.17, 0.06], [0.22, 0.2], [-0.22, 0.2]], 0.17); kit.ball(c, '#4b4a5e', 0.19, 0, 0.19, 0, 0.05, 0.07); kit.ball(c, SNOW, 0.12, 0.03, 0.215, 0, 0.035, 0.05); return c })
  return [e, ...cars]
}
/** A horse in front of a sleigh, both along +x, the driver's seat at x = -.2. `step(t)` moves its legs. */
export function sleigh(kit: Kit, p: P, coat: string, paint: string, load: (g: P) => void) {
  const g = kit.live(p), h = kit.live(g, 0.34, 0, 0), mane = '#efe3c6', legs = [[-0.09, 0], [-0.09, 1], [0.09, 1], [0.09, 0]].map(([x, s]) => { const l = kit.live(h, x, 0.17, s ? 0.035 : -0.035); kit.rod(l, coat, [0, 0, 0], [0, -0.16, 0], 0.017); kit.box(l, '#2b2430', 0.035, 0.02, 0.03, 0.004, -0.17, 0); return l })
  kit.ball(h, coat, 0.135, 0, 0.2, 0, 0.078, 0.066); const head = kit.live(h, 0.09, 0.22, 0); kit.rod(head, coat, [0, 0, 0], [0.08, 0.1, 0], 0.037); kit.ball(head, coat, 0.056, 0.115, 0.115, 0, 0.034, 0.032); kit.rod(head, mane, [-0.03, 0.05, 0], [0.055, 0.15, 0], 0.018); for (const z of [-0.018, 0.018]) kit.cone(head, coat, 0.012, 0.035, 0.08, 0.14, z, 5); kit.rod(h, mane, [-0.13, 0.22, 0], [-0.17, 0.09, 0], 0.017); kit.ring(h, '#8f2f2a', 0.066, 0.012, 0.07, 0.2, 0).rotation.y = Math.PI / 2
  for (const z of [-0.08, 0.08]) { kit.rod(g, '#6b4a35', [-0.05, 0.12, z], [0.42, 0.2, z], 0.009); kit.tube(g, '#3b2f33', [[-0.38, 0.012, z], [0.02, 0.012, z], [0.09, 0.06, z]], 0.011) }
  kit.box(g, paint, 0.34, 0.06, 0.18, -0.19, 0.05, 0); kit.box(g, paint, 0.03, 0.15, 0.18, -0.355, 0.05, 0); load(g)
  return Object.assign(g, { head, step(k: number, much: number) { legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i % 2) * Math.PI) * 0.5 * much)) } })
}
/** Somebody who sits down: 0.14 is where the log is. Drawn like the other people. */
export function sitter(kit: Kit, p: P, coat: string, trousers: string, hair: string) {
  const g = kit.live(p); for (const s of [-1, 1]) { kit.box(g, trousers, 0.068, 0.065, 0.17, s * 0.05, 0.125, 0.07); kit.box(g, trousers, 0.06, 0.15, 0.065, s * 0.05, 0, 0.125); kit.box(g, '#241f2c', 0.062, 0.035, 0.1, s * 0.05, 0, 0.14) }
  kit.lathe(g, coat, [[0, 0], [0.105, 0], [0.1, 0.09], [0.075, 0.19], [0, 0.22]], 0, 0.14, 0, 10); kit.ball(g, '#f0c09a', 0.09, 0, 0.43, 0); kit.ball(g, hair, 0.095, 0, 0.455, -0.022, 0.08); for (const s of [-1, 1]) kit.ball(g, '#241d2b', 0.012, s * 0.034, 0.435, 0.084)
  return g
}
/** A storehouse for the grain of the parish: grey logs on stones, a small door. The door looks along -x, the wall with the holes along +z. */
export function granary(kit: Kit, g: P, w: number, d: number, h: number) {
  for (const x of [-1, 0, 1]) for (const z of [-1, 1]) kit.box(g, '#7d86a6', 0.1, 0.07, 0.1, x * (w / 2 - 0.06), -0.02, z * (d / 2 - 0.06))
  kit.box(g, LOG, w, h, d, 0, 0.05, 0); for (let i = 1; i < 7; i++) kit.box(g, '#474854', w + 0.012, 0.009, d + 0.012, 0, 0.05 + (i * h) / 7, 0)
  for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(g, '#6e6f7c', 0.05, h, 0.05, (x * w) / 2, 0.05, (z * d) / 2)
  kit.cut(g, LOG, [[-d / 2, h + 0.05], [d / 2, h + 0.05], [0, h + 0.05 + d * 0.42]], w).rotation.y = Math.PI / 2
  const a = Math.atan2(0.42, 0.5), l = Math.hypot(d / 2, d * 0.42) + 0.08; for (const s of [-1, 1]) kit.box(g, SNOW, w + 0.14, 0.05, l, 0, h + 0.03 + d * 0.21, s * (d / 4 + 0.015)).rotation.x = s * a
  kit.box(g, '#3b3230', 0.02, h * 0.62, 0.13, -w / 2 - 0.004, 0.06, 0); kit.box(g, SNOW, 0.1, 0.05, 0.16, -w / 2 - 0.05, 0, 0)
}

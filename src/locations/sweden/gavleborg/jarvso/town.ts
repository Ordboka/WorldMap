// What stands still in Järvsö: Stenegård, the farms and the village, flax and hay, and the forest on the hills.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { eaves } from '../../eaves'
import { flag, home, rowboat } from '../../shared'
import { BASE, BROOK, CHURCH, CROSS, FLAX, HARGA, HOLE, HOTEL, ISLE, LIFTS, MILL, PEAK, R, RIVER, STAGE, STATION, SECOND, TRAIL, WATER, WHEEL, YARD, ZOO, brook, dry, flax, lay, level, off, open, piste, track, ways } from './land'
import { TILE, barn, birch, farm, gatehouse, hayrack, pavilion, pharmacy, pine } from './models'
import type { Stage } from './stage'

export function town({ kit, root, ground }: Stage) {
  // ---------- water ----------
  const wet = kit.water('#2f6f9a', '#86c3d6'); kit.area(root, wet, RIVER, { y: WATER - 0.05, h: 0.05, rim: R - 0.02 }); lay(kit, root, ground, wet, [[4.35, -1.35], [4.5, -2.9], [4.9, -4.2], [4.55, -5.6], [3.95, -6.9], [3.72, -7.8]], 0.5, 0, () => WATER - 0.004)
  for (const l of [BROOK.filter(([x]) => x > WHEEL - 0.1), BROOK.filter(([x]) => x < WHEEL + 0.1)]) lay(kit, root, ground, wet, l[0][0] > WHEEL ? [...l, [WHEEL, -1.8]] : [[WHEEL, -1.8], ...l], 0.2, 0, (x) => brook(x))
  pave(kit, root, ways, ground)
  // The new bridge over the river has piers, the old one to the island has not.
  for (const [x, z] of [[4.35, -0.83], [5.0, -0.45]]) kit.box(root, '#a9a49a', 0.1, 0.55, 0.26, x, 0.02, z).rotation.y = -0.53
  const rails = (name: string, c: string) => { const w = ways.way(name); for (const s of [-1, 1]) for (let i = 1; i < w.dots.length; i++) { const a = w.dots[i - 1], b = w.dots[i]; if (!a.open || !b.open) continue; const o = (q: typeof a, u: number): [number, number, number] => [q.x - q.dz * (w.half + 0.015) * s, q.y + u, q.z + q.dx * (w.half + 0.015) * s]; kit.rod(root, c, o(a, 0.1), o(b, 0.1), 0.008); if (i % 2) kit.rod(root, c, o(a, 0), o(a, 0.1), 0.007) } }; rails('x700', '#e8ecee'); rails('isle', '#f4f1ea')

  // ---------- Stenegård, east of the river ----------
  const taken: [number, number, number][] = [[...CHURCH, 1.05], [3.0, 2.2, 0.55], [...YARD, 1.7], [...STAGE, 1.0], [...MILL, 1.25], [...HARGA, 1.35], [7.7, 9.0, 1.0], [...ZOO, 1.45], [-11.3, -0.25, 0.62], [...BASE, 0.85], [...PEAK, 0.7], [...HOTEL, 0.6], [...STATION, 0.5], [...CROSS, 0.45]]
  const put = (x: number, z: number, y: number, turn: number) => { const g = kit.group(root, x, y, z); g.rotation.y = turn; return g }, yd = level(YARD)
  gatehouse(kit, put(6.35, 1.75, yd, Math.PI / 2)); barn(kit, put(7.75, 0.62, yd, 0)); pharmacy(kit, put(7.75, 3.45, yd, Math.PI)); pavilion(kit, put(9.0, 0.95, yd + 0.02, 0.4)); taken.push([9.0, 0.95, 0.4])
  kit.area(root, '#cfc4a8', [[6.6, 1.05], [8.7, 1.05], [8.95, 2.0], [8.7, 3.05], [6.6, 3.05]], { y: yd - 0.03, h: 0.036 }); flag(kit, root, 6.85, yd, 1.2, 0.95)
  for (const [x, z] of [[8.75, 1.55], [6.75, 3.3]]) birch(kit, root, x, z, 0.75, yd - 0.02)

  // ---------- the station, with its platform ----------
  { const y = level(STATION), g = put(STATION[0], STATION[1], y, Math.PI / 2 + 0.17); g.rotation.y = -Math.PI / 2 + 0.17; kit.box(g, '#c9c3b4', 1.1, 0.045, 0.13, 0, -0.01, 0.13); const h = kit.group(g, 0, 0, -0.12); home(kit, h, 'ochre', 0, 0, { w: 0.24, d: 0.62, h: 0.28, turn: Math.PI / 2, floors: 1, chimney: true }); kit.sign(g, 'JÄRVSÖ', 0.08, 0.38, 0.17, 0.12, { bg: '#1d4f8f', ink: '#ffffff' }); for (const s of [-1, 1]) kit.rod(g, '#6b7480', [0.38 + s * 0.1, 0, 0.115], [0.38 + s * 0.1, 0.2, 0.115], 0.008) }
  // The parsonage and the old school by the church, white with red roofs.
  for (const [x, z, w, turn] of [[2.72, 3.5, 0.3, 1.3], [2.75, 2.75, 0.26, 1.4]] as const) { const y = ground(x, z); home(kit, root, 'falu', x, z, { wall: '#f6f3ea', w, d: 0.42, h: 0.22, y: y - 0.02, turn }); taken.push([x, z, 0.32]) }
  // Bergshotellet, and the long red hotel for people who come with a bicycle.
  { const g = put(HOTEL[0], HOTEL[1], level(HOTEL), 0.25); kit.box(g, '#7a3a2c', 0.85, 0.34, 0.3); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) for (const y of [0.05, 0.2]) kit.box(g, kit.window, 0.06, 0.08, 0.02, -0.36 + i * 0.12, y, s * 0.15); const r = kit.group(g); r.rotation.y = 0; for (const s of [-1, 1]) kit.box(r, TILE, 0.92, 0.03, 0.2, 0, 0.36, s * 0.08).rotation.x = s * 0.42 }
  { const x = -4.55, z = -3.15, y = ground(x, z), g = put(x, z, y, 0.7); kit.box(g, '#a9a49a', 0.98, 0.3, 0.3, 0, -0.28, 0); kit.box(g, '#8a3327', 0.96, 0.36, 0.28); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) for (const v of [0.05, 0.21]) kit.box(g, kit.window, 0.06, 0.09, 0.02, -0.42 + i * 0.12, v, s * 0.14); for (const s of [-1, 1]) kit.box(g, TILE, 1.02, 0.03, 0.19, 0, 0.38, s * 0.075).rotation.x = s * 0.42; taken.push([x, z, 0.6]) }

  // Nothing tall between the camera and a show.
  const VIEWS: [P2, number, number, number?][] = [[MILL, 1.5, 4, 0.36], [HARGA, 1.3, 4.6], [ZOO, 1.5, 4.8], [YARD, 1.5, 3.4], [STAGE, 1.15, 4.4], [HOLE, 1.05, 3.6, -0.24], [CHURCH, 1.35, 1.8], [[-6.0, -2.1], 1.2, 4.4], [[-7.6, -3.1], 0.9, 2.6], [[7.7, 9.3], 1.3, 5, -0.3]]; const view = (x: number, z: number, r = 0) => VIEWS.some(([[a, b], w, l, q = 1.01]) => { const vx = Math.sin(q), vz = Math.cos(q), u = (x - a) * vx + (z - b) * vz, v = (x - a) * vz - (z - b) * vx; return u > -0.3 - r && u < l + r && Math.abs(v) < w + r * 0.8 })
  // ---------- houses along the roads ----------
  const roofs = eaves(), homes: [number, number, number][] = [], free = (x: number, z: number, r: number) => !view(x, z, r) && Math.hypot(x, z) < R - 0.7 && dry(x, z) > r + 0.05 && flax(x, z) > r && off(BROOK, x, z) > r + 0.12 && piste(x, z) > r + 0.3 && track(x, z) > r + 0.2 && LIFTS.every((l) => off([l.from, l.to], x, z) > r + (l.on ? 0.42 : 0.1)) && [...taken, ...homes].every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  const flat = (x: number, z: number, w: number, d: number, turn: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-0.5, 0, 0.5].flatMap((a) => [-0.5, 0, 0.5].map((b) => ground(x + a * w * c + b * d * s, z - a * w * s + b * d * c))); return { lo: Math.min(...ys), y: Math.max(...ys) + 0.01 } }
  const foot = (g: T.Object3D, w: number, d: number, h: number) => { if (h > 0.02) kit.box(g, '#a9a49a', w + 0.02, h + 0.05, d + 0.02, 0, -h - 0.05, 0) }
  let n = 0
  roofs(3.4, -3.6, 0.1, 0.1, 0); roofs(0.2, 5.7, 0.1, 0.1, 0); roofs(3.3, -5.4, 0.1, 0.1, 0) // people walk here
  const row = (name: string, thick: number, from: number, to: number, big = 0, sides = [-1, 1]) => {
    const w = ways.way(name); for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) {
      const p = w.dots[i], q = n + 1, large = dice(q, 21) < big, W = large ? 0.9 : 0.27, D = large ? 0.4 : 0.36, o = w.half + D / 2 + (large ? 0.24 : 0.14), x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = large ? 0.5 : 0.24
      if (p.open || dice(i, k + 5) > thick || !free(x, z, r) || ways.near(x, z).d < (large ? 0.42 : 0.3)) continue
      const turn = Math.atan2(p.x - x, p.z - z), t = flat(x, z, W, D, turn); if (t.y - t.lo > 0.24 || !roofs(x, z, W, D, turn)) continue
      homes.push([x, z, r]); n++; const g = put(x, z, t.y, turn); foot(g, W, D - 0.04, t.y - t.lo)
      if (large) farm(kit, g, q); else home(kit, g, q % 6 === 3 ? 'ochre' : 'falu', 0, 0, { w: W, d: D, h: q % 4 === 1 ? 0.3 : 0.21, floors: q % 4 === 1 ? 2 : 1, i: q, wall: q % 7 === 5 ? '#f4efe0' : q % 9 === 7 ? '#8fb0b8' : undefined, chimney: q % 2 > 0 })
    }
  }
  row('r83', 0.9, 8.5, 17.5); row('ojev', 1, 0.3, 99); row('vallmo', 0.9, 0.3, 5.6); row('kyrkby', 0.8, 0.4, 9, 0.12); row('x700', 0.9, 0.5, 4.2); row('strand', 0.8, 1.2, 13, 0.18); row('r83', 0.5, 17.5, 26, 0.3); row('r83', 0.35, 2, 8.5, 0.2); row('x704', 0.5, 1.6, 13, 0.75); row('x700', 0.7, 13.6, 24, 0.7); row('x660', 0.14, 4.2, 14, 0.8, [-1, 1]); row('kalv', 0.6, 3, 9, 0.9); row('x696', 0.5, 1.5, 14)
  // The village behind the station and up the hill.
  for (let i = 0; i < 500 && n < 175; i++) { const x = -5.6 + 8.6 * dice(i, 31), z = -8.6 + 11.5 * dice(i, 32), turn = Math.PI / 2 + 0.3 * (dice(i, 3) - 0.5), t = flat(x, z, 0.27, 0.34, turn); if (!free(x, z, 0.27) || ways.near(x, z).d < 0.3 || t.y - t.lo > 0.2 || !roofs(x, z, 0.26, 0.34, turn)) continue; homes.push([x, z, 0.27]); n++; const g = put(x, z, t.y, turn); foot(g, 0.27, 0.32, t.y - t.lo); home(kit, g, i % 5 === 2 ? 'ochre' : 'falu', 0, 0, { w: 0.26, d: 0.34, h: 0.2, i, wall: i % 6 === 4 ? '#f4efe0' : undefined, chimney: i % 2 > 0 }) }
  // Holiday cottages below the lifts.
  for (let i = 0; i < 90; i++) { const x = -6.6 + 2.0 * dice(i, 41), z = -5.6 + 3.2 * dice(i, 42), t = flat(x, z, 0.3, 0.3, 1.2); if (!free(x, z, 0.25) || t.y - t.lo > 0.26 || !roofs(x, z, 0.26, 0.3, 1.2)) continue; homes.push([x, z, 0.25]); const g = put(x, z, t.y, 1.2); foot(g, 0.26, 0.28, t.y - t.lo); home(kit, g, 'shed', 0, 0, { w: 0.26, d: 0.3, h: 0.17, i, wall: '#6b4a38' }) }

  // ---------- flax in flower ----------
  const pos: number[] = [], col: number[] = [], c = new T.Color(), tri = (q: number[][], s: string, k: number) => { c.set(s).multiplyScalar(k); for (const v of q) { pos.push(...v); col.push(c.r, c.g, c.b) } }
  FLAX.forEach(([x, z, w, d, r], f) => { const cos = Math.cos(r), sin = Math.sin(r); for (let i = 0; i * 0.075 < w * 2; i++) for (let j = 0; j * 0.075 < d * 2; j++) {
    const u = -w + 0.04 + i * 0.075 + 0.05 * (dice(i, j + f) - 0.5), v = -d + 0.04 + j * 0.075 + 0.05 * (dice(j, i + f) - 0.5), a = x + u * cos + v * sin, b = z - u * sin + v * cos; if (Math.hypot(a, b) > R - 0.1 || ways.near(a, b).d < 0.06 || dry(a, b) < 0.15 || taken.some(([p, q, s]) => Math.hypot(p - a, q - b) < s - 0.1)) continue
    const y = ground(a, b), h = 0.09 + 0.03 * dice(i, j), s = 0.043, k = 0.9 + 0.2 * dice(j, i)
    for (let e = 0; e < 3; e++) { const p = e * 2.09, q = (e + 1) * 2.09; tri([[a + Math.cos(q) * 0.024, y - 0.01, b + Math.sin(q) * 0.024], [a + Math.cos(p) * 0.024, y - 0.01, b + Math.sin(p) * 0.024], [a, y + h, b]], '#7fae5c', k); tri([[a + Math.cos(q) * s, y + h, b + Math.sin(q) * s], [a + Math.cos(p) * s, y + h, b + Math.sin(p) * s], [a, y + h + 0.026, b]], ['#4f74ea', '#6187f2', '#4366d8', '#7fa2fa'][Math.floor(dice(i, j + 9) * 4)], k) }
  } }); kit.mesh(root, kit.colored(pos, col), '#ffffff')
  // Hay on racks, in rows.
  let racks = 0; for (let i = 0; i < 400 && racks < 46; i++) { const x = (dice(i, 51) * 2 - 1) * 14, z = (dice(i, 52) * 2 - 1) * 14, t = flat(x, z, 0.8, 0.1, 0.4); if (!open(x, z) || !free(x, z, 0.46) || ways.near(x, z).d < 0.5 || t.y - t.lo > 0.1) continue; racks++; homes.push([x, z, 0.5]); hayrack(kit, root, x, ground(x, z), z, 0.25 + 0.3 * dice(i, 4), 0.72) }

  // ---------- on the hill ----------
  { const y = level(PEAK), g = put(PEAK[0] + 0.05, PEAK[1], y, 0.6); kit.box(g, '#5d4334', 0.5, 0.2, 0.3); for (const s of [-1, 1]) kit.box(g, '#3f4a44', 0.56, 0.03, 0.2, 0, 0.23, s * 0.08).rotation.x = s * 0.45; for (let i = 0; i < 4; i++) kit.box(g, kit.window, 0.07, 0.08, 0.02, -0.17 + i * 0.115, 0.06, 0.15); kit.rod(root, '#c9ced4', [PEAK[0] - 0.4, y - 0.1, PEAK[1] + 0.05], [PEAK[0] - 0.4, y + 1.1, PEAK[1] + 0.05], 0.018); kit.ball(root, kit.glow('#ff5a4a', '#d8402f', 2), 0.028, PEAK[0] - 0.4, y + 1.12, PEAK[1] + 0.05) }
  lay(kit, root, ground, '#d6b47c', TRAIL, 0.15, 0.022); lay(kit, root, ground, '#cfa970', SECOND, 0.12, 0.02)

  // Boats at the landing stages.
  for (const [x, z, r, col] of [[4.95, 3.15, 1.4, '#b8402f'], [1.5, 6.9, 1.9, '#3f78b5'], [6.9, -1.35, 2.2, '#f4f1ea']] as const) { const b = rowboat(kit, kit.group(root), col, 0.42); b.position.set(x, WATER + 0.01, z); b.rotation.y = r }

  // ---------- trees ----------
  const cells = new Map<string, P2[]>(), key = (x: number, z: number) => `${Math.floor(x / 0.5)},${Math.floor(z / 0.5)}`, close = (x: number, z: number, d: number) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const [u, v] of cells.get(key(x + a * 0.5, z + b * 0.5)) ?? []) if (Math.hypot(u - x, v - z) < d) return true; return false }, island = (x: number, z: number) => { let inside = false; for (let i = 0, j = ISLE.length - 1; i < ISLE.length; j = i++) { const [a, b] = ISLE[i], [c, e] = ISLE[j]; if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) inside = !inside } return inside }
  for (let i = 0; i < 15000; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R; if (Math.hypot(x, z) > R - 0.3 || dry(x, z) < 0.1) continue
    const isle = island(x, z), field = open(x, z) && !isle, shore = dry(x, z) < 0.45, near = homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.18)
    if (dice(i, 3) > (isle ? 0.9 : shore ? 0.34 : field ? 0.05 : 0.86)) continue
    if (near || flax(x, z) < 0.12 || view(x, z) || piste(x, z) < 0.36 || track(x, z) < 0.18 || off(BROOK, x, z) < 0.2 || ways.near(x, z).d < 0.2 || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c) || LIFTS.some((l) => off([l.from, l.to], x, z) < (l.on ? 0.54 : 0.26)) || close(x, z, 0.3)) continue
    const k = key(x, z), y = ground(x, z); cells.set(k, [...(cells.get(k) ?? []), [x, z]])
    if (field || (shore && !isle) || dice(i, 5) > 0.84) birch(kit, root, x, z, 0.42 + 0.2 * dice(i, 6), y - 0.02)
    else if (isle || dice(i, 7) > 0.7) pine(kit, root, x, z, (isle ? 0.55 : 0.46) + 0.16 * dice(i, 6), y - 0.03)
    else { const t = kit.spruce(root, x, z, 0.46 + 0.26 * dice(i, 6), y - 0.03, { color: ['#336b48', '#2c6042', '#3d7750'][i % 3] }); t.scale.x = t.scale.z = t.scale.y * 0.76 }
  }
  for (let i = 0; i < 120; i++) { const [x, z] = [(dice(i, 71) * 2 - 1) * R, (dice(i, 72) * 2 - 1) * R]; if (Math.hypot(x, z) < R - 0.5 && !open(x, z) && dry(x, z) > 0.3 && !view(x, z) && ground(x, z) > 1.6) kit.ball(root, '#9a968c', 0.05 + 0.06 * dice(i, 3), x, ground(x, z), z, 0.05) }
}

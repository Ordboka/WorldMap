// The town around the finds: palaces, bridges, villas, the paper mill, forest, the bay, and everybody who is on the move.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { eaves } from '../../eaves'
import { doll, flag, home, show } from '../../shared'
import { manners, type Mover } from '../../manners'
import { turns } from '../../vehicles'
import { brickChurch, dragon, logs, palace, type Palace } from '../models'
import { G, R, kept, ways, wet, type Ground } from './land'
import { birch, boards, fountain, lookout, sloop, station, townBus, warehouses } from './models'

export const COATS = ['#e0503c', '#3f7fc0', '#e9b63e', '#5a9a6c', '#8a5a9f', '#f1ede2', '#2f4a66', '#e88a4a']
export const PAINT: [string, string, string][] = [['#3f8fc4', '#ffe9a8', '#e2553a'], ['#d9508a', '#ffe3ea', '#5b4fb0'], ['#5fae5a', '#fff3cf', '#f2b832'], ['#f0b430', '#fff3c4', '#d8402f'], ['#7a5fc0', '#dcd0f2', '#4fc0b0']]
/** Who strolls past the square makes room while the old town is back in it: 0 is here, 1 is gone. */
export const busy = { square: 0, knaust: 0, north: 0, bay: 0, /** The golden dragon has left its roof. */ away: 0 }
type Env = Pick<World3D, 'kit' | 'root' | 'every'>

/** Sides, railings and piers along everything that is `open` on its way across water. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) {
    const big = w.name === 'e4'; let since = 0
    w.dots.forEach((p, i) => {
      const n = w.dots[i + 1]; if (!p.open || !n) return
      const turn = Math.atan2(-p.dz, p.dx)
      // The big one is slim: a deck of steel on pairs of thin legs, so that one can see through it.
      for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.02), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.02)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, big ? '#e9ebe8' : '#c6c2b8', 0.106, big ? 0.075 : 0.11, 0.03, 0, big ? -0.06 : -0.09, 0); kit.box(g, '#dfe3e3', 0.106, 0.01, 0.01, 0, 0.075, 0); if (i % 3 === 0) kit.box(g, '#dfe3e3', 0.009, 0.075, 0.009) }
      since += 0.1; if (since > (big ? 0.95 : 0.55) && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.2) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; for (const s of big ? [-1, 1] : [0]) kit.box(g, '#d2cfc6', big ? 0.05 : 0.08, p.y + 0.02, big ? 0.07 : w.half * 1.6, 0, 0, s * 0.1); kit.box(g, '#b9b5ab', 0.16, 0.14, w.half * 2) }
    })
  }
}

export function town({ kit, root, every }: Env, ground: Ground) {
  // At a level crossing the rails lie a hair above the street, or the two would flicker.
  for (const w of ways.all) if (w.rail) for (const p of w.dots) if (!p.open && ways.near(p.x, p.z, (o) => !o.rail).d < 0.25) p.y = Math.max(p.y, ...[-1, -0.5, 0, 0.5, 1].map((s) => ground(p.x - p.dz * w.half * s, p.z + p.dx * w.half * s) + 0.012)) + 0.006
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = (o: T.Object3D, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03) => kit.box(root, c, w, 0.042, d, x, y, z)

  // ---------- the Stone Town ----------
  plaza('#c4baa8', -0.1, 0, 6.25, 0.86, G - 0.036); plaza('#c4baa8', -0.1, 1.15, 6.25, 1.04, G - 0.037); plaza('#c4baa8', -0.3, -1.05, 5.6, 0.8, G - 0.038)
  plaza('#dccfb6', -0.72, 0.01, 1.24, 0.82); for (let i = 0; i < 6; i++) plaza('#c6b79c', -1.22 + i * 0.2, 0.01, 0.012, 0.8, G - 0.0285)
  // Gustav II Adolf looks over the square that he gave the town.
  { const s = put(kit.group(root), [-0.72, 0.26]); kit.box(s, '#9a8f84', 0.1, 0.12, 0.1); kit.box(s, '#b3a798', 0.13, 0.02, 0.13); const m = doll(kit, s, '#4d6a5e', { trousers: '#4d6a5e', hair: '#4d6a5e', skin: '#5b7a6c', hat: '#4d6a5e' }); m.position.y = 0.12; m.scale.setScalar(0.36) }
  kit.area(root, '#7fb552', [[0.15, -0.36], [1, -0.36], [1, 0.34], [0.15, 0.34]], { y: G - 0.03, h: 0.045 }); put(fountain(kit, root), [0.58, -0.02], 0, 0.95, G + 0.012); for (const [x, z] of [[0.2, -0.27], [0.58, -0.32], [0.95, -0.27], [0.2, 0.25], [0.95, 0.25]]) { kit.tree(root, x, z, 0.42, G, '#5f9c46') }
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; kit.ball(root, ['#e8503c', '#f7d24a', '#ffffff'][i % 3], 0.02, 0.58 + 0.25 * Math.cos(a), G + 0.028, -0.02 + 0.25 * Math.sin(a), 0.016) }
  put(warehouses(kit, root), [1.1, -1.72], -0.1); { const c = brickChurch(kit, root); c.userData.live = false; put(c, [-2.5, 0.06], 0, 1.35) } put(carries(station(kit, root), 'night'), [2, 2.32])
  const WALLS = ['#e8c98a', '#c98a6c', '#d9c3a0', '#b8694f', '#f1e6cc', '#9aa59c', '#d7a86c', '#ecdcb8', '#bf7a5c', '#dcb35c', '#c4cbbd', '#e6b79a']
  const roofs = eaves(), homes: [number, number, number][] = []; let nr = 0
  roofs(2.2, -8, 0.95, 0.3, 0, true); roofs(2.95, -7.75, 0.3, 0.75, 0, true) // the hospital
  /** A row of palaces from `x0` to `x1`; `turn` 0 looks south. */
  const front = (x0: number, x1: number, z: number, d: number, turn: number, low = 1) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.42 + 0.16 * dice(nr, 1)), c = x + w / 2; if (!kept(c, z, 0.12)) { const h = (0.34 + 0.14 * dice(nr, 2)) * low, look: Palace = { w: w - 0.03, d, h, floors: h > 0.42 ? 4 : 3, towers: turn ? [] : ([[1], [], [-1], [0], [], [-1, 1]] as Palace['towers'][])[nr % 6], dome: nr % 5 < 2, roof: ['#4d5560', '#6b5a56', '#5b6a6c'][nr % 3] }, g = palace(kit, root, WALLS[(nr * 5) % 12], look); g.userData.live = false; put(g, [c, z], turn, 1, G - 0.005); homes.push([c, z, 0.26]) } nr++; x += w } }
  front(-3.05, -1.55, -0.98, 0.34, 0); front(0.23, 2.6, -0.98, 0.34, 0); front(-3, -1.6, 0.88, 0.32, 0); front(-1.55, -0.2, 0.9, 0.32, 0); front(0.23, 1.06, 0.9, 0.32, 0); front(2.42, 2.86, 0.05, 0.4, 0); front(2.42, 2.84, 1.1, 0.4, 0)
  front(-3, -0.2, 1.42, 0.3, 0); front(0.23, 1.06, 1.42, 0.3, 0); front(-2.84, -0.2, 2.2, 0.32, 0, 0.8); front(0.23, 1.2, 2.2, 0.32, 0, 0.8); front(-2.6, -0.25, -1.45, 0.3, 0, 0.8)

  // ---------- the rest of the town ----------
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.2 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && !(Math.abs(x) < 3.3 && z > -1.9 && z < 2.6)
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'flats' ? 0.36 : 0.42; if (!free(u, v, r)) continue; const hs = [ground(u - 0.15, v), ground(u + 0.15, v), ground(u, v - 0.15), ground(u, v + 0.15)], y = Math.min(...hs); const turn = kind === 'wood' ? 0.3 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0) : dice(i, seed) > 0.5 ? 0 : 0.5; if (Math.max(...hs) - y > 0.12 || !(kind === 'wood' ? roofs(u, v, 0.27, 0.34, turn) : roofs(u, v, kind === 'flats' ? 0.62 : 0.72, 0.26, turn, true))) continue; homes.push([u, v, r]); k++
    if (kind === 'wood') home(kit, root, (i + seed) % 4 === 1 ? 'ochre' : 'falu', u, v, { w: 0.27, d: 0.34, h: 0.2, y: y - 0.015, turn, i, chimney: true, wall: (i + seed) % 4 === 2 ? '#f1e8d2' : (i + seed) % 9 === 3 ? '#a9bfc4' : undefined })
    else { const w = kind === 'flats' ? 0.62 : 0.72; kit.block(root, kind === 'flats' ? ['#e4d3ae', '#cf9a74', '#dfe0d6'][i % 3] : ['#dfe3e4', '#b9c6cb', '#5f7f96'][i % 3], w, kind === 'flats' ? 0.38 : 0.24, 0.26, u, v, { y: y - 0.015, turn, floors: kind === 'flats' ? 3 : 1, bays: 6, roof: '#6b6a68' }) } } }
  cluster(-1.4, -4.3, 9, 1.4, 1); cluster(1.6, -5, 8, 1.4, 2); cluster(-6.2, -1.6, 4, 0.8, 3, 'flats'); cluster(-7.3, -0.9, 3, 0.8, 4, 'work'); cluster(-5, 1.2, 6, 1, 5); cluster(-1.4, 4.7, 9, 1.5, 6); cluster(2.9, 4.9, 8, 1.4, 7); cluster(-5.4, 4.6, 7, 1.4, 8); cluster(-9.3, 3.1, 5, 1.3, 9, 'flats'); cluster(-10, -2.3, 7, 1.5, 10); cluster(5.4, 4.6, 7, 1.3, 11); cluster(8.6, 5, 7, 1.2, 12); cluster(4.6, -3.7, 3, 0.8, 13, 'work'); cluster(3.6, -6.3, 7, 1.4, 14); cluster(7.4, -6.4, 6, 1, 15); cluster(1.5, -9.6, 5, 1.3, 16, 'flats'); cluster(2.2, -11.2, 3, 0.8, 17, 'work'); cluster(10, -10.4, 6, 1.2, 18); cluster(12, -7.4, 5, 1, 19); cluster(13.1, -2, 5, 1.1, 20); cluster(7.6, -12.8, 4, 0.9, 21); cluster(-3.4, -13.4, 7, 1.4, 22); cluster(8.3, 11.6, 7, 1.3, 23); cluster(11.4, 12.4, 5, 1, 24); cluster(-14, 0.2, 6, 1.5, 25); cluster(-4.4, 9.2, 5, 1.2, 26); cluster(4.5, -13, 3, 0.8, 27); cluster(12.4, -13.4, 4, 1, 28)
  // The hospital, high up in the north, and the campus by the river.
  { const y = ground(2.6, -7.9) - 0.03; for (const [x, z, w, d, h, f] of [[2.2, -8, 0.95, 0.3, 0.52, 6], [2.95, -7.75, 0.3, 0.75, 0.36, 4]] as const) { kit.block(root, '#e9e2d0', w, h, d, x, z, { y, floors: f, bays: 7, roof: '#8a8f92' }); homes.push([x, z, 0.5]) } }
  for (const [x, z, w] of [[-8, 0.98, 0.8], [-7.2, 1, 0.5]]) { if (wet(x, z) > 0.2) { kit.block(root, '#b9674a', w, 0.3, 0.3, x, z, { y: ground(x, z) - 0.02, floors: 3, bays: Math.round(w / 0.12), roof: '#5b5f66' }); homes.push([x, z, w / 2 + 0.05]) } }
  put(lookout(kit, root), [-5.55, -3.95], 0.2, 1, ground(-5.55, -3.95) - 0.03)
  // The ski slope on Södra berget, green in summer, with a mast on top.
  { const x = 3.93, z = 8.94, y = ground(x, z); kit.rod(root, '#d8dde0', [x, y - 0.05, z], [x, y + 1.05, z], 0.022); for (const k of [0.4, 0.75]) kit.rod(root, '#d8402f', [x, y + k, z], [x, y + k + 0.13, z], 0.025); kit.box(root, '#8a4a38', 0.5, 0.16, 0.28, x - 0.55, y - 0.04, z + 0.05); kit.box(root, '#5b4a44', 0.56, 0.03, 0.34, x - 0.55, y + 0.12, z + 0.05); homes.push([x - 0.3, z, 0.55]) }
  // The paper mill at Ortviken, with piles of timber and a chimney that everybody uses as a weather vane.
  const mill = put(kit.group(root), [9.25, -4.35], 0.25, 1, Math.max(0.2, ground(9.25, -4.35)) - 0.02); kit.box(mill, '#a9a294', 2, 0.03, 1.55, 0, -0.012, 0); for (const [x, z, w, h, d, c] of [[-0.35, -0.3, 0.95, 0.34, 0.42, '#dfe4e4'], [0.45, -0.38, 0.4, 0.56, 0.4, '#b9c6cb'], [-0.3, 0.22, 1.05, 0.24, 0.34, '#eceae0'], [0.62, 0.15, 0.3, 0.3, 0.3, '#7f97a4']] as const) { kit.box(mill, c, w, h, d, x, 0, z); kit.box(mill, '#7d868a', w + 0.02, 0.02, d + 0.02, x, h, z); kit.box(mill, kit.window, w * 0.86, 0.03, d + 0.012, x, h * 0.6, z) } for (const [x, h] of [[0.4, 1.15], [0.62, 0.85]]) { kit.disk(mill, '#e4e0d6', 0.045, h, x, 0, -0.45, 0.032, 12); kit.disk(mill, '#c8402f', 0.037, 0.05, x, h - 0.07, -0.45, 0.036, 12) } for (let i = 0; i < 4; i++) logs(kit, mill, -0.75 + i * 0.28, 0.018, 0.6, 5, 0.24)
  const steam = Array.from({ length: 9 }, () => { const q = kit.live(root); kit.ball(q, '#ffffff', 0.11); return q }), top = new T.Vector3(0.4, 1.17, -0.45).applyEuler(mill.rotation).add(mill.position); every((t) => steam.forEach((q, i) => { const k = (t * 0.11 + i / 9) % 1; q.position.set(top.x + 1.5 * k, top.y + 0.12 + 0.55 * Math.sqrt(k), top.z - 0.4 * k); show(q, Math.min(1, k * 8) * (1 - k), 0.5 + 1.5 * k) }))
  // A sawmill that is still there: Tunadal.
  { const g = put(kit.group(root), [7.4, -9.2], -0.5, 1, ground(7.4, -9.2) - 0.02); kit.box(g, '#c4a878', 1.25, 0.03, 0.9, 0, -0.01, 0); kit.box(g, '#4f7f9a', 0.6, 0.2, 0.26, -0.25, 0, -0.25); kit.box(g, '#d9dfe0', 0.63, 0.025, 0.29, -0.25, 0.2, -0.25); for (let i = 0; i < 6; i++) boards(kit, g, -0.42 + (i % 3) * 0.38, 0.018, 0.06 + Math.floor(i / 3) * 0.23, 4 + (i % 3)); logs(kit, g, 0.36, 0.018, -0.25, 5, 0.26) }
  // The quay: a crane, containers, and flags that show where the wind comes from.
  for (let i = 0; i < 6; i++) kit.box(root, ['#d8573c', '#3f7fc0', '#e9b63e', '#5a9a6c'][i % 4], 0.24, 0.09, 0.1, 2.75 + (i % 3) * 0.28, G + 0.09 * Math.floor(i / 3), -3.35); for (const [x, z] of [[3.35, -0.1], [3.35, 0.32], [3.35, 1.1]]) flag(kit, root, x, G - 0.02, z, 0.62)

  // ---------- trees: birches in the streets, spruce on the hills ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  for (const [name, from, to] of [['espl', 0.3, 3.4], ['espl', 4.4, 5.6], ['sjot', 0.4, 4.4], ['skol', 0.4, 4.2], ['bergs', 11, 23], ['norra', 0.5, 12]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.12), z = p.z + p.dx * s * (w.half + 0.12); if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.055 || wet(x, z) < 0.2 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.03) || !room(x, z, 0.2)) continue; planted.push([x, z]); birch(kit, root, x, z, 0.36 + 0.1 * dice(i, s), ground(x, z) - 0.01) } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.18, from = 0.42) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.08) || wet(u, v) < 0.24 || ways.near(u, v).d < 0.13 || ways.near(u, v, (o) => o.rail).d < 0.24 || (Math.abs(u) < 3.4 && v > -2 && v < 2.7) || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.06) || !room(u, v, 0.27)) continue; planted.push([u, v]); const h = from + 0.3 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (dice(i, seed + 5) < mix) birch(kit, root, u, v, h * 1.1, y); else kit.spruce(root, u, v, h, y, { color: ['#2f6b46', '#286040', '#3c774c'][i % 3] }) } }
  wood(0, 0, R, 620, 1, 0.3); wood(3.8, 8.6, 3.6, 300, 2, 0.1); wood(-1.5, 9.5, 5, 220, 3); wood(-5.5, -7, 3.6, 240, 4); wood(-10, -7, 5, 240, 5); wood(-1.5, -10.5, 4.4, 200, 6); wood(-12, 7, 5.5, 220, 7); wood(12.6, -4, 3.6, 130, 8, 0.4); wood(10.2, -9.6, 2.4, 80, 9, 0.4); wood(8.5, -7, 2, 60, 10); wood(7.4, 8, 2.2, 90, 11); wood(-6, 14, 5, 160, 12); wood(5.5, 14.5, 4, 110, 13); wood(-15, -2, 3.6, 90, 14); wood(-7, -14, 4, 120, 15); wood(9, -17, 5, 120, 16); wood(13.4, -11.6, 2.6, 70, 17); wood(12.7, 12, 2.4, 50, 18, 0.4); wood(-16, 4, 3, 70, 19)
  // Fireweed: at the end of July every slope and every railway bank is pink.
  for (let i = 0; i < 150; i++) { const w = ways.way(i % 3 ? 'rail' : 'e4'), p = w.dots[Math.floor(dice(i, 31) * w.dots.length)], s = i % 2 ? 1 : -1, o = w.half + 0.1 + 0.16 * dice(i, 32), x = p.x - p.dz * s * o, z = p.z + p.dx * s * o; if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.06 || wet(x, z) < 0.15 || Math.hypot(x, z) > R - 0.4 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c)) continue; const y = ground(x, z); for (let k = 0; k < 3; k++) { const u = x + 0.06 * Math.cos(k * 2.1 + i), v = z + 0.06 * Math.sin(k * 2.1 + i); kit.cone(root, k % 2 ? '#d85aa8' : '#c84a98', 0.02, 0.1, u, y + 0.03, v, 5); kit.cone(root, '#5f9a4a', 0.022, 0.05, u, y - 0.01, v, 5) } }
  // Barley and hay on Alnön and in Selånger.
  for (const [x, z, w, d, turn, c] of [[11.6, -9.6, 0.8, 0.5, 0.8, '#e2c765'], [12.9, -5.4, 0.55, 0.8, -0.2, '#d8bf5c'], [-12.6, -2.6, 1.1, 0.6, 0.15, '#e2c765'], [-13.6, 2.9, 1, 0.6, -0.1, '#cfc26a'], [-11.6, 3.1, 0.7, 0.5, -0.1, '#e2c765'], [9, 13.3, 0.6, 0.5, 0.2, '#e2c765']] as const) { const g = kit.group(root, x, ground(x, z) - 0.01, z); g.rotation.y = turn; for (let i = -3; i <= 3; i++) for (let k = 0; k < 4; k++) { const u = (i / 7) * w, v = ((k + 0.5) / 4 - 0.5) * d, X = x + u * Math.cos(turn) + v * Math.sin(turn), Z = z - u * Math.sin(turn) + v * Math.cos(turn); if (wet(X, Z) > 0.15 && ways.near(X, Z).d > 0.1 && !homes.some(([a, b, q]) => Math.hypot(X - a, Z - b) < q)) kit.box(g, c, w / 7 - 0.012, 0.07, d / 4 + 0.002, u, ground(X, Z) - ground(x, z) - 0.03, v) } }

  // ---------- dragons, which are climbed on (one more is in dragons.ts) ----------
  for (const [i, [x, z, turn, s]] of ([[-1.2, 0.3, 0.5, 0.5], [0.42, 0.3, 0.2, 0.46], [-0.27, -0.3, -0.5, 0.42], [1.6, 1.98, 0.1, 0.42]] as const).entries()) { const d = dragon(kit, root, ...PAINT[i === 3 ? 4 : i]); d.userData.live = false; put(d, [x, z], turn, s, G + 0.02); kit.disk(root, '#8d857a', 0.1 * s * 2, 0.022, x, G, z, 0.095 * s * 2, 14); if (i < 2) { const c = doll(kit, root, COATS[i * 3], { hair: '#d9b05a' }); put(c, [x + Math.sin(turn) * -0.02, z - 0.035], turn, 0.3, G + 0.14 * s * 2) } }
  // Trains first, then whoever is on foot: cars wait at the corners.
  every(manners([...people({ kit, root, every }, ground), ...traffic({ kit, root, every })]))
  return { homes }
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['e4'], '#e0503c', 2], [['e4'], 'lorry', 13], [['e4'], '#f1ede2', 31], [['e4'], 'bus 2 Birsta', 44], [['-e4'], '#3f7fc0', 6], [['-e4'], '#e9b63e', 20], [['-e4'], 'lorry', 36], [['-e4'], '#5a9a6c', 52], [['bergs', 'e4'], '#8a2f3a', 9], [['-e4', '-bergs'], '#c9ccd0', 27], [['-e4', 'alno'], 'bus 1 Ögården', 47], [['-alno', 'e4'], '#2f4a66', 17], [['bergs', 'skol', 'norra', '-e4'], 'bus 120 Njurunda', 34], [['bergs', 'espl', 'norra'], '#e88a4a', 50], [['-norra', '-sjot', '-bergs'], 'bus 141 Matfors', 14]]
function traffic({ kit, root, every }: Env): Mover[] {
  const ROUND = 64, cars = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.4, axle = 0.06
    if (what.startsWith('bus')) { g = townBus(kit, root, what.slice(4)); size = 0.8; axle = 0.12 } else if (what === 'lorry') { g = kit.live(root); kit.box(g, '#d8573c', 0.12, 0.14, 0.14, 0.24, 0.035, 0); kit.box(g, '#33405a', 0.01, 0.05, 0.12, 0.301, 0.1, 0); kit.box(g, '#4a4a4e', 0.42, 0.03, 0.12, -0.05, 0.04, 0); for (let i = 0; i < 7; i++) kit.rod(g, ['#a9794c', '#96683f'][i % 2], [-0.25, 0.09 + 0.032 * Math.floor(i / 3), -0.04 + 0.036 * (i % 3)], [0.15, 0.09 + 0.032 * Math.floor(i / 3), -0.04 + 0.036 * (i % 3)], 0.018); for (const x of [0.22, -0.02, -0.18]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.03, 0.025, x, 0.03, s * 0.06 - 0.012, 0.03, 10).rotation.x = Math.PI / 2; size = 0.85; axle = 0.12 } else g = kit.car(root, what)
    return { way, g, from, size, axle, speed: Math.max(0.55, (way.long + 1) / ROUND), /* The streets in the middle are narrow. */ lane: names.length > 1 ? 0.074 : 0.1, half: (what.startsWith('bus') ? [0.24, 0.062] : what === 'lorry' ? [0.27, 0.066] : [0.11, 0.05]) as [number, number] } })
  const rail = ways.way('rail'), way = journey(rail.dots), set = turns(kit, root, every, 3, ['night', 'norrtag'], { to: { norrtag: ['Östersund C', 'Umeå C'] } }), GAP = 0.47, long = way.long - 1.4
  let stop = 0, best = 9; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x - 2, p.z - 2.72); if (d < best) { best = d; stop = (i / (rail.dots.length - 1)) * way.long } })
  return [
      // It comes up the coast, waits at the station and goes on; then the other way.
    { on: set, size: [0.24, 0.1], first: true, place: (t: number) => {
      const RUN = 1.5, REST = 6, trip = long / RUN + REST, k = t % ((trip + 8) * 2), back = k > trip + 8, q = back ? k - trip - 8 : k, half = (back ? long - stop : stop) / RUN, at = back ? long - stop : stop, s0 = q < half ? at * Math.sin((Math.min(1, q / half) * Math.PI) / 2) : q < half + REST ? at : at + (long - at) * (1 - Math.cos((Math.min(1, (q - half - REST) / ((long - at) / RUN)) * Math.PI) / 2)), s = back ? long - s0 : s0
      set.forEach((c, i) => { way.put(c, s + 0.25 + (2 - i) * GAP, 0, 0.022, 0.13); c.visible = q < trip })
    } },
    ...cars.map(({ way, g, from, size, axle, speed, lane, half }) => ({ on: g, size: half, place: (t: number) => { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, lane, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } })),
  ]
}

function people({ kit, root, every }: Env, ground: Ground): Mover[] {
  // Up and down Storgatan and round the square; nobody is in a hurry.
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), paths = [loop([[-3.05, -0.31], [-2.2, -0.42], [-1.3, -0.475], [0, -0.475], [1, -0.475], [2.55, -0.47], [2.55, -0.585], [1, -0.59], [0, -0.59], [-1.3, -0.59], [-2.2, -0.54], [-3.05, -0.43]]), loop([[-3.1, 0.585], [-1.4, 0.59], [1, 0.585], [2.8, 0.56], [2.8, 0.45], [1, 0.475], [-1.4, 0.48], [-3.1, 0.475]]), loop([[-4.95, -4.2], [-4.2, -4.1], [-3.5, -4.4], [-3.45, -5.3], [-4.5, -5.85], [-5.6, -5.6], [-5.65, -4.7]])]
  const walkers = Array.from({ length: 16 }, (_, i) => { const d = doll(kit, root, COATS[i % 8], i % 3 === 1 ? { skirt: COATS[(i + 4) % 8], hair: '#d9b05a' } : { hair: ['#5a3f2a', '#d9b05a', '#2f2a2a'][i % 3], hat: i % 5 === 0 ? '#e9dcb0' : undefined }); d.scale.setScalar(0.42); return { d, c: paths[i < 7 ? 0 : i < 12 ? 1 : 2], from: i * 0.137 + 0.06, v: i < 12 ? 0.012 : 0.018 } }), v = new T.Vector3(), w = new T.Vector3()
  every((t) => walkers.forEach(({ d, c, from, v: s }, i) => { const k = (t * s + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - (c === paths[2] ? busy.north : v.x > 0.6 ? busy.knaust : c === paths[0] && v.x < 0.3 ? busy.square : 0), 0.42); d.position.set(v.x, (c === paths[2] ? ground(v.x, v.z) : G + 0.026) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z) }))
  const onFoot = walkers.map(({ d, c, from, v: s }): Mover => ({ on: d, size: [0.05, 0.05], first: true, place: (t) => { c.getPointAt((t * s + from) % 1, v); d.position.x = v.x; d.position.z = v.z } }))
  // On the bay, clear of the island and between the legs of the bridge: sails that lean, because it is blowing, and one that has to go under the bridge.
  const course: [T.CatmullRomCurve3, number, string][] = [[loop([[11.4, -1.5], [11.3, 0.8], [11.7, 2.6], [12, 1], [11.6, -2.6]]), 0, '#ffffff'], [loop([[13.4, 7.2], [15.5, 6.2], [17, 7.8], [16.2, 9.4], [15.1, 8.7]]), 0.3, '#2f5f8f'], [loop([[15, 11.3], [16.3, 10.6], [16, 12.1], [14.8, 12.4]]), 0.7, '#d8573c'], [loop([[4.6, -1.9], [6.6, -1.5], [7.81, -1.58], [9.2, -1.1], [9.6, -1.6], [8.6, -2.3], [7.4, -2.52], [6.2, -2.6], [4.8, -2.4]]), 0.1, '#ffffff'], [loop([[16.2, -1], [17.4, 1.5], [16.8, 4], [15.4, 2]]), 0.5, '#f0c43a']]
  const fleet = course.map(([c, from, hull], i) => ({ c, from, g: sloop(kit, root, hull, i === 3 ? 0.55 : 0.66), i })); every((t) => fleet.forEach(({ c, from, g, i }) => { const k = (t * (0.16 / c.getLength()) + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); g.visible = !busy.bay; g.position.set(v.x, 0.012 + 0.012 * Math.sin(t * 2 + i), v.z); g.rotation.y = Math.atan2(-w.z, w.x); g.lean.rotation.x = 0.26 + 0.07 * Math.sin(t * 1.3 + i); g.lean.rotation.z = 0.05 * Math.sin(t * 2 + i) }))
  // White horses, as they are called when it blows.
  const crest = kit.lit('#f4fbfd'), waves = Array.from({ length: 46 }, (_, i) => { const a = dice(i, 51) * TAU, d = Math.sqrt(dice(i, 52)) * (R - 0.8), x = Math.cos(a) * d, z = Math.sin(a) * d; return { x, z, i } }).concat(Array.from({ length: 40 }, (_, i) => ({ x: 11 + 6.5 * dice(i, 53), z: -2 + 15 * dice(i, 54), i: i + 50 }))).filter(({ x, z }) => wet(x, z) < -0.4 && Math.hypot(x, z) < R - 0.6 && !kept(x, z, 0.3)).map((o) => { const g = kit.live(root); kit.ball(g, crest, 0.1, 0, 0, 0, 0.012, 0.018); return { ...o, g } }); every((t) => waves.forEach(({ g, x, z, i }) => { const k = (t * 0.22 + dice(i, 9)) % 1; g.position.set(x + 0.3 * k, 0.004, z); g.rotation.y = 0.2; const s = Math.sin(k * Math.PI) ** 2; g.scale.set(Math.max(0.01, s), Math.max(0.01, s), 1) }))
  const gulls = Array.from({ length: 5 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 1 + 0.35 * i; g.position.set(5.2 + Math.cos(a) * r * 1.5, 1.3 + 0.2 * i, -1 + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
  return onFoot
}

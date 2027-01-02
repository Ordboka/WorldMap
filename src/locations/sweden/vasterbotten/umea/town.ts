// The town around the finds: bridges, blocks and villas, the parts across the river, the university, forest, and everybody who is on the move.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { crowd, mould } from '@/engine/stagecraft'
import type { World3D } from '@/engine/world'
import { carries } from '@/core/voyage'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { eaves } from '../../eaves'
import { doll, home, limb, rowboat, show } from '../../shared'
import { manners } from '../../manners'
import { turns } from '../../vehicles'
import { G, R, inTrench, kept, rivers, ways, wet, type Ground } from './land'
import { clocks } from './meadow'
import { bicycle, bildmuseet, birch, charger, church, greenBus, greenFire, pine, station, townHall, vaven } from './models'

export const COATS = ['#e0503c', '#3f7fc0', '#e9b63e', '#5a9a6c', '#8a5a9f', '#f1ede2', '#2f4a66', '#e88a4a']
const CONCRETE = '#c6c2b8'

/** Sides, railings and piers along everything that is `open` on its way across water. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) {
    const steel = w.rail, high = w.name === 'kolb'; let since = 0
    w.dots.forEach((p, i) => {
      const n = w.dots[i + 1]; if (!p.open || !n) return
      const turn = Math.atan2(-p.dz, p.dx), overLev = steel && Math.abs(p.x + 2.25) < 0.8 && p.z < -3
      for (const s of [-1, 1]) { if (ways.near(p.x - p.dz * s * (w.half + 0.03), p.z + p.dx * s * (w.half + 0.03), (o) => o !== w).d < 0.12) continue; const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.03), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.03)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, steel ? '#7b8790' : CONCRETE, 0.106, 0.12, 0.035, 0, -0.1, 0); kit.box(g, '#e4e6e4', 0.106, 0.014, 0.014, 0, 0.1, 0); if (i % 3 === 0) kit.box(g, '#e4e6e4', 0.012, 0.1, 0.012) }
      since += 0.1; if (since > (high ? 1.2 : 0.62) && !overLev && ways.near(p.x, p.z, (o) => o !== w).d > 0.25) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, CONCRETE, 0.1, p.y + 0.02, w.half * 1.7); kit.box(g, CONCRETE, 0.16, 0.16, w.half * 1.9, 0, 0, 0) }
    })
  }
  // Gamla bron, from the time of the horses: an iron truss for people on foot.
  { const [x] = [-4.55], g = kit.group(root, x, G - 0.02, 3.86), long = 2.3, iron = '#5f7f78', N = 10; g.rotation.y = Math.PI / 2
    kit.box(g, '#b79a72', long, 0.05, 0.26); for (const s of [-1, 1]) { for (const y of [0.03, 0.26]) kit.box(g, iron, long, 0.022, 0.022, 0, y, s * 0.14); for (let i = 0; i <= N; i++) { const u = (i / N - 0.5) * (long - 0.03); kit.box(g, iron, 0.016, 0.25, 0.016, u, 0.02, s * 0.14); if (i < N) { const v = ((i + 1) / N - 0.5) * (long - 0.03); kit.rod(g, iron, i % 2 ? [u, 0.04, s * 0.14] : [u, 0.27, s * 0.14], i % 2 ? [v, 0.27, s * 0.14] : [v, 0.04, s * 0.14], 0.007) } } }
    for (const u of [-0.6, 0, 0.6]) { kit.box(g, '#a9a297', 0.13, 0.6, 0.3, u, -0.6, 0) } }
  // Kolbäcksbron hangs from one pylon.
  { const w = ways.way('kolb'), open = w.dots.filter((p) => p.open && Math.hypot(p.x - 10.4, p.z - 5.3) < 2.2), k = Math.floor(open.length * 0.42), p = open[k], g = kit.group(root, p.x, p.y, p.z); g.rotation.y = Math.atan2(-p.dz, p.dx)
    for (const s of [-1, 1]) { kit.rod(g, '#eceae4', [0, -p.y, s * 0.42], [0, 1.25, s * 0.16], 0.045); for (const [a, h] of [[0.4, 0.75], [0.75, 0.95], [1.1, 1.15], [-0.4, 0.75], [-0.75, 0.95], [-1.1, 1.15]]) { const q = open[Math.max(0, Math.min(open.length - 1, k + Math.round(a * 10)))]; kit.rod(root, '#f4f3ef', [p.x + Math.sin(g.rotation.y) * s * 0.2, p.y + h, p.z + Math.cos(g.rotation.y) * s * 0.2], [q.x - q.dz * s * (w.half + 0.03), q.y - 0.02, q.z + q.dx * s * (w.half + 0.03)], 0.007) } } kit.box(g, '#eceae4', 0.09, 0.08, 0.42, 0, 1.2, 0) }
}

export function town({ kit, root, every }: Pick<World3D, 'kit' | 'root' | 'every'>, ground: Ground) {
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = (o: T.Object3D, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03) => kit.box(root, c, w, 0.042, d, x, y, z)

  // ---------- the middle: station, avenue, square, town hall, park, river ----------
  plaza('#cbbfae', -0.75, -3.27, 1.85, 0.62); put(carries(station(kit, root), 'night'), [-0.75, -3.78], 0, 0.98); put(greenFire(kit, root), [-0.3, -3.22], 0, 0.95, G + 0.01)
  plaza('#c9c2b6', -0.75, -4.06, 3.2, 0.13, G - 0.01); plaza('#c9c2b6', 0.25, -4.44, 4, 0.11, G - 0.01)
  plaza('#dccfb2', -0.75, -1.06, 0.56, 3.05); plaza('#bfb5a6', -0.7, 0.78, 2.2, 0.92, G - 0.028); plaza('#d9d0bf', -0.6, 1.42, 1.75, 0.68, G - 0.026)
  put(townHall(kit, root), [-0.6, 1.42], 0, 1, G + 0.01); put(vaven(kit, root), [-1.5, 2.48], 0, 0.98, G + 0.01); put(church(kit, root), [1.78, 2.12], 0, 0.95)
  kit.box(root, '#d5cbb8', 4.7, G + 0.112, 0.24, 0.2, -0.1, 2.86); plaza('#cfc6b6', -1.45, 2.56, 1.35, 0.6, G - 0.032)
  for (const x of [-0.05, 0.4, 0.85]) { kit.disk(root, '#e9683f', 0.1, 0.02, x, G, 2.5, 0.09, 14); kit.disk(root, '#f7d24a', 0.05, 0.03, x, G, 2.5, 0.05, 10) }
  // The town council's house, the museum of open air, and the church on the other side.
  kit.block(root, '#c9b79a', 0.95, 0.72, 0.36, -5.05, -0.5, { y: G, floors: 5, bays: 7, roof: '#5b6068' })
  { const g = kit.group(root, 5.2, G, -5.7); for (const [x, z, t, w] of [[-0.6, 0.1, 0.2, 0.3], [0.05, -0.45, -0.1, 0.36], [0.65, 0.05, -0.5, 0.28], [0.1, 0.45, 1.57, 0.24]]) home(kit, g, 'falu', x, z, { w, d: w * 1.35, h: 0.2, turn: t, i: Math.round(x * 9 + 9) }); kit.disk(g, '#8a5a3c', 0.05, 0.42, -0.1, 0, 0.02, 0.035, 8); for (let i = 0; i < 4; i++) { const b = kit.box(g, '#a9764a', 0.05, 0.36, 0.012, -0.1, 0.4, 0.06); b.rotation.z = i * (Math.PI / 2) + 0.5; } }
  { const g = put(kit.group(root), [-0.55, 6.05], 0.5, 0.9); kit.house(g, '#f1e6cf', 0, 0, { w: 0.42, d: 0.78, h: 0.34, roof: '#5b5f66', door: false, chimney: false }); kit.box(g, '#f1e6cf', 0.2, 0.66, 0.2, 0, 0, 0.44); kit.cone(g, '#4b6a62', 0.16, 0.3, 0, 0.66, 0.44, 4).rotation.y = Math.PI / 4 }
  // The art campus, by the water.
  plaza('#c7b9a3', 5.5, 2.33, 2.1, 0.62, G - 0.025); put(bildmuseet(kit, root), [5.5, 2.28], 0, 1)
  // The bus station, and one that is having its lunch.
  plaza('#a9a6a1', -3.1, -3.35, 0.72, 0.62); put(charger(kit, root), [-3.1, -3.3]); const eats = greenBus(kit, root, '9 Mantelvägen'); eats.position.set(-3.1, G + 0.012, -3.27)

  // ---------- the hospital and the university ----------
  { const brick = '#b9674a'; for (const [x, z, w, h, d, f] of [[9.8, 0.5, 1.15, 0.62, 0.38, 6], [10.85, 0.75, 0.5, 0.46, 0.8, 4], [9.8, 1.25, 0.95, 0.4, 0.4, 3]]) kit.block(root, brick, w, h, d, x, z, { y: G, floors: f, bays: Math.round(w / 0.13), roof: '#6b6560', trim: '#c98468' }) }
  for (const [x, z, w, h, d, c] of [[9.35, -2.55, 0.34, 0.42, 1.2, '#b8644a'], [10.75, -2.3, 0.36, 0.36, 0.8, '#d9c9a8'], [10.72, -3.4, 0.42, 0.46, 0.8, '#b8644a'], [9.6, -3.85, 0.9, 0.36, 0.36, '#cfd6d6']] as const) kit.block(root, c, w, h, d, x, z, { y: G, floors: h > 0.4 ? 4 : 3, bays: Math.max(2, Math.round(Math.max(w, d) / 0.14)), roof: '#5d6266', trim: '#eee3cd' })

  // ---------- houses ----------
  const roofs = eaves(), homes: [number, number, number][] = [], street = (x: number, z: number, road: number, rail = 0.35) => { const a = ways.near(x, z, (w) => !w.rail), b = ways.near(x, z, (w) => w.rail); return a.d > road && b.d > rail }
  const free = (x: number, z: number, r: number, road = r + 0.06) => Math.hypot(x, z) < R - 0.55 - r && !kept(x, z, r) && !inTrench(x, z, r + 0.1) && wet(x, z) > r + 0.32 && street(x, z, road, r + 0.15) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && x > -16.3
  const PLASTER = ['#e6cfa0', '#d9a06a', '#c9796a', '#efe6d2', '#b9c4b4', '#a8543f', '#d8b25e', '#c8ccd0', '#8f4a3a', '#e8dcc4']
  // The blocks of the grid, with their backs to a yard: shops below, and nothing higher than the church.
  for (const [x0, x1, z0, z1] of [[-3.3, -1.75, -2.5, -0.35], [-3.3, -1.95, 0.0, 1.7], [0.3, 2.45, -2.5, -0.35], [0.7, 2.45, 0.0, 1.2], [3.05, 5.1, -2.9, -1.4], [3.05, 5.6, -1.1, 0.3], [-5.9, -3.9, 0.3, 1.45], [-5.6, -3.9, -2.55, -1.15]])
    for (let x = x0 + 0.24; x < x1 - 0.1; x += 0.52) for (let z = z0 + 0.22; z < z1 - 0.08; z += 0.5) { const n = Math.round(x * 31 + z * 17), old = x > 3 && dice(n, 4) > 0.45, w = 0.38 + 0.06 * dice(n, 1), d = 0.37, h = 0.36 + 0.3 * dice(n, 2); const turn = old && dice(n, 7) > 0.5 ? Math.PI / 2 : 0; if (!free(x, z, 0.19, 0.2) || !(old ? roofs(x, z, 0.3, 0.34, turn) : roofs(x, z, w, d, 0, true))) continue
      if (old) home(kit, root, dice(n, 6) > 0.4 ? 'ochre' : 'town', x, z, { w: 0.3, d: 0.34, h: 0.28, floors: 2, y: G - 0.01, turn, i: n & 3, wall: dice(n, 8) > 0.7 ? '#f3eddc' : undefined, chimney: true })
      else kit.block(root, PLASTER[Math.floor(dice(n, 3) * 10)], w, h, d, x, z, { y: G - 0.01, trim: PLASTER[Math.floor(dice(n, 3) * 10)], floors: Math.max(2, Math.round(h / 0.13)), bays: 3, roof: ['#5b5f66', '#7a4a3c', '#6b7076'][Math.floor(dice(n, 5) * 3)] }); homes.push([x, z, 0.24]) }
  // Wooden houses along the roads further out: Haga, Backen, Teg, Ön, Ersboda, Ålidhem.
  let nr = 0
  const row = (name: string, thick: number, from: number, to: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { const w = ways.way(name); for (const s of [-1, 1]) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) { const p = w.dots[i], W = kind === 'wood' ? 0.3 : kind === 'flats' ? 0.8 : 1, D = kind === 'wood' ? 0.4 : 0.34, r = kind === 'wood' ? 0.25 : W / 2, o = w.half + D / 2 + 0.2, x = p.x - p.dz * s * o, z = p.z + p.dx * s * o; nr++; if (p.open || dice(i * 3 + s, nr % 97) > thick || !free(x, z, r, D / 2 + 0.12)) continue; const turn = Math.atan2(p.x - x, p.z - z), y = ground(x, z) - 0.02; if (!(kind === 'wood' ? roofs(x, z, 0.28, 0.36, turn) : roofs(x, z, W, D, turn, true))) continue; homes.push([x, z, r]); if (kind === 'wood') home(kit, root, nr % 5 === 1 ? 'ochre' : 'falu', x, z, { w: 0.28, d: 0.36, h: 0.22, y, turn, i: nr % 4, chimney: true, wall: nr % 5 === 3 ? '#f1ead8' : nr % 11 === 4 ? '#a9bfc4' : undefined }); else kit.block(root, kind === 'work' ? ['#dfe2e2', '#b9c4c8'][nr % 2] : ['#d9c7a2', '#c98a6a', '#e4ddcd'][nr % 3], W, kind === 'work' ? 0.3 : 0.42, D, x, z, { y, turn, floors: kind === 'work' ? 1 : 3, bays: 6, roof: '#6b6a68' }) } }
  row('storg', 0.35, 1.5, 13.2); row('haga', 0.4, 0.5, 12.5); row('kyrk', 0.6, 8, 99); row('espl', 0.4, 7.5, 15, 'wood'); row('north', 0.35, 2.6, 6); row('north', 0.16, 6, 14, 'flats'); row('kolb', 0.14, 1.5, 9, 'flats'); row('kolb', 0.35, 21.5, 99); row('kolb', 0.06, 9, 14, 'work'); row('storg', 0.5, 20.5, 27); row('uni', 0.1, 2, 9, 'flats')
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, w = false) => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; const turn = 0.2 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0); if (!free(u, v, 0.27, 0.36) || !roofs(u, v, 0.28, 0.36, turn)) continue; homes.push([u, v, 0.3]); k++; home(kit, root, (i + seed) % 4 === 1 ? 'ochre' : 'falu', u, v, { w: 0.28, d: 0.36, h: 0.2, y: ground(u, v) - 0.02, turn, i, chimney: true, wall: w && i % 3 ? '#efe6d2' : undefined }) } }
  // Haga, right behind the tunnel; Öst på stan; Teg; Ön, which is an island of gardens; Böle.
  cluster(-2.2, -7.2, 9, 1.4, 1); cluster(0.6, -6.2, 6, 1.2, 2); cluster(-4.6, -6, 7, 1.3, 3); cluster(6.6, -1.9, 6, 1.1, 4, true); cluster(0.7, 8.6, 9, 1.6, 5); cluster(4.6, 8.2, 6, 1.3, 6); cluster(-4.8, 6.6, 10, 1.7, 7); cluster(6.6, 5.4, 6, 1.4, 8); cluster(-8, -0.6, 8, 1.6, 9); cluster(-9.9, 3.2, 6, 1.2, 10); cluster(7, -7, 7, 1.7, 11); cluster(-3.2, 9.6, 7, 1.4, 12)

  // ---------- trees: birches along every street in town, pines and spruces where the town ends ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r), plant = (x: number, z: number, h: number, r = 0.2) => { if (!room(x, z, r)) return; planted.push([x, z]); birch(kit, root, x, z, h, ground(x, z) - 0.01) }
  for (const [name, from, to] of [['espl', 0.3, 5], ['jarn', 0.2, 6.2], ['kyrk', 0.3, 5.2], ['storg', 10.4, 25.5], ['kyrk', 8.6, 12.6], ['haga', 0.4, 4]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.11), z = p.z + p.dx * s * (w.half + 0.11); if (!p.open && !(Math.abs(x + 5.8) < 1.35 && z > 1.55 && z < 3) && ways.near(x, z).d > 0.08 && wet(x, z) > 0.32 && !inTrench(x, z, 0.12) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + 0.05) && !(Math.abs(x + 0.75) < 0.95 && z < -2.9) && !(x > -2.4 && x < 0.5 && z > 1 && z < 3) && !(Math.abs(x - 1.78) < 0.4 && z > 1.4) && !(Math.abs(x + 3.1) < 0.45 && z < -3)) plant(x, z, 0.5 + 0.14 * dice(i, s)) } }
  // The park between the town hall and the river.
  for (const [x, z] of [[-0.35, 2.35], [0.18, 2.35], [0.62, 2.35], [1.08, 2.4], [-0.55, 2.6], [0.15, 2.6], [0.65, 2.6], [1.1, 2.61]]) plant(x, z, 0.55)
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.35, from = 0.45) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.1) || inTrench(u, v, 0.2) || wet(u, v) < 0.28 || ways.near(u, v).d < 0.16 || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.08) || !room(u, v, 0.3)) continue; planted.push([u, v]); const h = from + 0.3 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (y < 0.2) continue; if (dice(i, seed + 5) < mix || (u > -6 && u < 5.8 && v > -3.2 && v < 3)) birch(kit, root, u, v, h, y); else if (dice(i, seed + 6) > 0.5) pine(kit, root, u, v, h * 1.15, y); else kit.spruce(root, u, v, h, y, { color: ['#3b7350', '#2f6848', '#467d55'][i % 3] }) } }
  wood(0, 0, R, 620, 1); wood(-5, -11, 5.5, 170, 2, 0.2); wood(3.5, -13, 5, 130, 3, 0.2); wood(7.5, -5.7, 1.8, 60, 4, 0.3); wood(-13, -8.5, 5, 130, 5, 0.2); wood(-14, 1, 3.4, 90, 6, 0.2); wood(-9, 11, 5.4, 150, 7, 0.45); wood(6, 13, 5, 120, 8, 0.35); wood(14, 2, 3.6, 80, 9); wood(6.2, 5.4, 2.4, 60, 10, 0.8); wood(-7.9, 5, 0.8, 26, 11, 0.9, 0.35); wood(-16, 10, 3.5, 60, 12, 0.3); wood(13.5, -6, 4, 90, 13, 0.25); wood(2, 13.5, 6, 130, 14, 0.4); wood(-11, 12, 5, 90, 15, 0.3)
  for (let i = 0; i < 60; i++) { const a = dice(i, 21) * TAU, d = Math.sqrt(dice(i, 22)) * 16, x = Math.cos(a) * d, z = Math.sin(a) * d; if (kept(x, z, 0.1) || wet(x, z) < 0.3 || inTrench(x, z, 0.2) || ways.near(x, z).d < 0.12 || homes.some(([e, f, c]) => Math.hypot(x - e, z - f) < c)) continue; for (let k = 0; k < 4; k++) kit.ball(root, ['#ffffff', '#f7dc5a', '#e79ac0'][i % 3], 0.02, x + 0.09 * Math.cos(k * 2), ground(x, z) + 0.012, z + 0.09 * Math.sin(k * 2.7), 0.014) }
  // Dandelion clocks on the meadow, and a few that are late.
  { const old = mould((g) => { kit.rod(g, '#7fae4e', [0, 0, 0], [0, 0.085, 0], 0.005); kit.ball(g, '#ffffff', 0.032, 0, 0.1, 0) }), young = mould((g) => { kit.rod(g, '#7fae4e', [0, 0, 0], [0, 0.045, 0], 0.005); kit.ball(g, '#ffd21f', 0.03, 0, 0.05, 0, 0.012) }), all = clocks(520), q = new T.Quaternion(), v = new T.Vector3(); for (const [shape, late] of [[old, false], [young, true]] as const) { const some = all.filter((_, i) => (i % 4 === 0) === late), c = crowd(root, shape, some.length); c.mesh.name = 'clocks'; some.forEach(([x, z], i) => c.put(i, v.set(x, ground(x, z), z), q, 0.85 + 0.4 * dice(i, 34))); c.send() } }
  // Lamps along the river and over the bridges.
  for (let x = -2.1; x < 2.4; x += 0.62) kit.lamp(root, x, 2.995, G, 0.34); for (const n of ['espl', 'kyrk'] as const) for (const [i, p] of ways.way(n).dots.entries()) if (p.open && i % 6 === 0 && ways.near(p.x, p.z, (o) => o.name !== n).d > 0.3) kit.lamp(root, p.x - p.dz * 0.225, p.z + p.dx * 0.225, p.y, 0.32)

  traffic({ kit, root, every }, ground); people({ kit, root, every }, ground)
  return { homes, planted }
}

/** Whoever strolls in the avenue makes room while the old town is back in it: 0 is here, 1 is gone. */
export const busy = { avenue: 0 }
type Env = Pick<World3D, 'kit' | 'root' | 'every'>
interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
export function route(...names: string[]) {
  let out: Dot[] = [...ways.way(names[0].replace('-', '')).dots]; if (names[0][0] === '-') out.reverse()
  for (const name of names.slice(1)) { const next: Dot[] = [...ways.way(name.replace('-', '')).dots]; if (name[0] === '-') next.reverse(); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
export const LANE = 0.094
/** [route, what drives, where it is at second 0]. One round is as long for all, so whoever passes a crossing without a dent does so for ever. */
export const DRIVES: [string[], string, number][] = [
  [['storg', 'espl'], 'bus 5 Tegelbruksvägen', 3], [['-espl', '-storg'], 'bus 7 Rödberget', 21], [['haga', 'jarn', 'kyrk', 'espl'], '#e0503c', 9], [['-espl', '-kyrk', '-jarn', '-haga'], '#f1ede2', 0], [['-north', 'kyrk', 'espl'], '#3f7fc0', 27], [['-espl', '-kyrk', 'north'], 'bus 5 Ersmark', 12],
  [['kolb', 'uni', 'kolb'], 'bus 9 Carlshöjd', 5], [['kolb'], '#e9b63e', 30], [['-kolb'], '#5a9a6c', 18], [['-kolb'], '#8a2f3a', 40], [['storg', 'espl'], '#2f4a66', 34], [['-espl', '-storg'], '#c9ccd0', 44],
]
export const SPEED = 0.62, ROUND = 62
function traffic({ kit, root, every }: Env, _ground: Ground) {
  const cars = DRIVES.map(([names, what, from]) => { const way = journey(names.length === 3 && names[2] === names[0] ? around() : route(...names)), big = what.startsWith('bus'), g = big ? greenBus(kit, root, what.slice(4)) : kit.car(root, what); return { way, g, from, size: big ? 1 : 0.42, axle: big ? 0.16 : 0.06 } })
  // The train up the coast stops at both stations. It comes in at one side of the map and leaves at the other.
  const rail = ways.way('rail'), way = journey(rail.dots), set = turns(kit, root, every, 3, ['night', 'norrtag'], { to: { norrtag: ['Sundsvall C', 'Luleå C'] } }), GAP = 0.47, long = way.long - GAP * 2 - 0.5, stopAt = (x: number, z: number) => { let b = 9, k = 0; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x - x, p.z - z); if (d < b) { b = d; k = i } }); return (k / (rail.dots.length - 1)) * way.long + GAP }, stops = [stopAt(-0.75, -4.25), stopAt(8.35, 0.3)]
  /** How far along after `t` seconds, with a rest at both stations. */
  const RUN = 1.5, REST = 6, trip = long / RUN + REST * 2, go = (t: number, a: number[]) => { let s = 0; for (const p of a) { const need = (p - s) / RUN; if (t < need) return s + smoothStep(t / need) * (p - s); t -= need; if (t < REST) return p; t -= REST; s = p } const need = (long - s) / RUN; return s + smoothStep(Math.min(1, t / need)) * (long - s) }
  // Nobody knows the others' timetable, so whoever would run into somebody waits.
  every(manners([
    { on: set, size: [0.24, 0.09], first: true, place: (t) => {
      const cycle = (trip + 9) * 2, k = t % cycle, back = k > trip + 9, q = back ? k - trip - 9 : k, s = back ? long - go(q, [long - stops[1], long - stops[0]]) : go(q, stops)
      set.forEach((c, i) => { const d = s + 0.25 + (2 - i) * GAP; way.put(c, d, 0, 0.022, 0.13); c.visible = q < trip })
    } },
    ...cars.map(({ way, g, from, size, axle }) => ({ on: g, size: (size === 1 ? [0.27, 0.07] : [0.12, 0.055]) as [number, number], place: (t: number) => { const s = ((t + from) % ROUND) * SPEED * (way.long > ROUND * SPEED - 1 ? (way.long + 1) / (ROUND * SPEED) : 1); g.visible = s < way.long; if (g.visible) { way.put(g, s, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } })),
  ]))
}
const smoothStep = (k: number) => { k = Math.min(1, Math.max(0, k)); return k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2 }
/** The bus that takes the round by the university. */
function around() { const k = ways.way('kolb').dots, u = ways.way('uni').dots, near = (p: Dot) => k.reduce((b, q, i) => (Math.hypot(q.x - p.x, q.z - p.z) < Math.hypot(k[b].x - p.x, k[b].z - p.z) ? i : b), 0), a = near(u[u.length - 1]), b = near(u[0]); return [...k.slice(0, a), ...[...u].reverse(), ...k.slice(b + 1)] }

function people({ kit, root, every }: Env, ground: Ground) {
  // Half the town is a student, and all of it is on a bicycle.
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  // Straight between the trees, and the benches: with only the corners the curve would swell.
  const line = ([a, b]: P2, [c, d]: P2) => Array.from({ length: 9 }, (_, i): P2 => [lerp(a, c, i / 8), lerp(b, d, i / 8)])
  // Bicycles in the middle, people on foot along the edge.
  const paths = [loop([...line([-1.95, 2.88], [2.35, 2.88]), ...line([2.35, 2.795], [-1.95, 2.795])]), loop([...line([-0.83, -2.05], [-0.83, -0.18]), ...line([-0.67, -0.18], [-0.67, -2.05])]), loop([[9.8, -2.0], [10.25, -2.0], [10.36, -2.75], [10.25, -3.42], [9.8, -3.4], [9.7, -2.75]])]
  const riders = [0, 1, 2, 3, 4].map((i) => { const b = bicycle(kit, root, COATS[i]), d = doll(kit, b, COATS[(i + 3) % 8], { hat: i % 2 ? '#f4f1ea' : undefined }); d.scale.setScalar(0.42); d.position.set(-0.025, 0.085, 0); d.rotation.y = Math.PI / 2; for (const s of [-1, 1]) { const a = limb(kit, d, COATS[(i + 3) % 8], s); a.rotation.x = -1.1 } return { b, c: paths[[1, 2, 1, 2, 1][i]], from: i * 0.31, v: 0.028 + 0.004 * (i % 2) } })
  const walkers = Array.from({ length: 9 }, (_, i) => { const d = doll(kit, root, COATS[i % 8], i % 3 === 1 ? { skirt: COATS[(i + 4) % 8], hair: '#d9b05a' } : { hair: ['#5a3f2a', '#d9b05a', '#2f2a2a'][i % 3] }); d.scale.setScalar(0.46); return { d, c: paths[i % 3 === 2 ? 2 : i % 3], from: i * 0.137 + 0.06, v: 0.009 } })
  const v = new T.Vector3(), w = new T.Vector3(), quay = (c: T.Curve<T.Vector3>, x: number, z: number) => (c === paths[0] ? G : ground(x, z))
  every((t) => {
    for (const { b, c, from, v: s } of riders) { if (c === paths[1]) show(b, 1 - busy.avenue); const k = (t * s + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); b.position.set(v.x, quay(c, v.x, v.z) + 0.022, v.z); b.rotation.y = -Math.atan2(w.z, w.x) }
    for (const [i, { d, c, from, v: s }] of walkers.entries()) { if (c === paths[1]) show(d, 1 - busy.avenue, 0.46); const k = (t * s + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); const off = c === paths[0] ? 0 : c === paths[1] ? -0.13 : 0.14; d.position.set(v.x + w.z * off, quay(c, v.x, v.z) + 0.018 + 0.012 * Math.abs(Math.sin(t * 7 + i)), v.z - w.x * off); d.rotation.y = Math.atan2(w.x, w.z) }
  })
  // On the water: somebody rows, somebody fishes, and the gulls have seen it.
  const main = rivers.ume.curve, boats = [['#d8573c', 0.38, 0.7], ['#f4f1ea', 0.38, 0.7]].map(([c, a, b], i) => { const o = rowboat(kit, root, c as string, 0.5), d = doll(kit, o, COATS[i + 1], { hat: '#e9dcb0' }); d.scale.setScalar(0.5); d.position.set(0, 0.03, 0); d.rotation.y = -Math.PI / 2; const oars = [-1, 1].map((s) => { const r = kit.live(o, 0.03, 0.11, s * 0.08); kit.rod(r, '#b98a55', [0, 0, 0], [0, -0.08, s * 0.24], 0.008); return r }); return { o, oars, a: a as number, b: b as number, i } })
  every((t) => { for (const { o, oars, a, b, i } of boats) { const k = (t * 0.006 + i * 0.5) % 1, back = k > 0.5, q = lerp(a, b, ramp(back ? 2 - 2 * k : 2 * k, 0, 1)); main.getPointAt(q, v); main.getTangentAt(q, w); const side = back ? 0.58 : -0.1; /* between the piers */ o.position.set(v.x - w.z * side, 0.015 + 0.008 * Math.sin(t * 1.6 + i), v.z + w.x * side); const turn = Math.atan2(-w.z, w.x), flip = ramp(k, 0.47, 0.53) + ramp(k, 0.97, 1.03); o.rotation.y = turn + Math.PI * flip; for (const r of oars) r.rotation.y = 0.5 * Math.sin(t * 2.4) } })
  const gulls = Array.from({ length: 4 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 0.9 + 0.3 * i; g.position.set(0.8 + Math.cos(a) * r * 1.6, 1.25 + 0.2 * i, 4.5 + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}

// The town around the finds: straight streets north of the river, crooked ones south of it, the harbour, the forest, and everybody who is on the move in the cold.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { eaves } from '../../eaves'
import { flag, limb, show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { block, cottage, folk, spruce, star } from '../models'
import { manners, type Mover } from '../../manners'
import { CASTLE, G, GOAT, QUAY, R, half, kept, river, ways, wet, type Ground } from './land'
import { SNOW, WHITE, bank, concertHall, freighter, frosted, station, stone, storehouse, theatre, townHall } from './models'

/** A round through the trees west of the castle. Nobody plants anything on it. */
const PARK: P2[] = [[-6.4, 0.1], [-6.9, 1.4], [-6.65, 2.6], [-6.1, 2.1], [-5.7, 0.9]], trodden = new T.CatmullRomCurve3(PARK.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal').getSpacedPoints(60)
type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { square: 0, lane: 0, quay: 0, walk: 0, river: 0 }
/** What the streets are made of elsewhere, and in December: swept, salted and grey between banks of snow. */
const FROST: Record<string, string> = { '#a9a59d': '#aab1bf', '#bdb6a8': '#f3f7fb', '#8d857b': '#b3b4bd', '#7d766c': '#e9eff6' }

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.03), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.03)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#bdb8b2', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#4a5a66', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#4a5a66', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.5 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#c9c5be', 0.08, p.y + 0.02, w.half * 1.6) } }) }
}

const WALLS = ['#e8c98a', '#d79c78', '#dccaa8', '#c27a5e', '#f0e4cb', '#b9c0b4', '#dcae74', '#ead9b4', '#c98d6c', '#e0bd68', '#cdd3ca', '#e6bfa2']
const CABINS = ['#9b3a2c', '#a8432f', '#93362a', '#e3b85c', '#9b3a2c', '#efe6d2', '#8d3b30', '#dba94e', '#5b4a48', '#a03c2d', '#b9c9c6']
export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground).traverse((o) => { const m = o as T.Mesh, c = m.isMesh && `#${(m.material as T.MeshStandardMaterial).color.getHexString()}`; if (c && FROST[c]) m.material = kit.paint(FROST[c]) }); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03) => kit.box(root, c, w, 0.042, d, x, y, z)
  // Cleared squares: the castle's, the one by the town hall, the walk under the trees, and the quay.
  plaza('#c3cbd8', GOAT[0], GOAT[1] + 0.05, 1.62, 1.5); plaza('#c3cbd8', CASTLE[0] + 0.1, 0.78, 1.7, 0.36, G - 0.032); plaza('#c3cbd8', 0.45, -1.62, 0.85, 1.5, G - 0.033); plaza('#c9d0dc', 0.34, -4.35, 0.2, 2.7, G - 0.034).rotation.y = 0.083; plaza('#bcc3d0', QUAY[0], QUAY[1] - 0.01, 2.96, 0.84, G - 0.031)
  put(townHall(kit, root), [0.45, -1.86]); put(theatre(kit, root), [0.1, -6.55]); put(concertHall(kit, root), [-7.75, -2.55], 0.6, 0.9, ground(-7.75, -2.55) - 0.02); put(carries(station(kit, root), 'night'), [5.05, -1.72])
  // The old prison, now a museum about prisons. Nobody has escaped from the museum.
  { const g = put(kit.group(root), [-1.75, 2.95]); kit.box(g, '#e6d3a4', 0.85, 0.42, 0.34); kit.box(g, WHITE, 0.88, 0.02, 0.37, 0, 0.41, 0); for (let i = 0; i < 9; i++) for (const y of [0.09, 0.2, 0.31]) for (const s of [-1, 1]) { kit.box(g, kit.windowOff, 0.035, 0.045, 0.014, -0.36 + i * 0.09, y, s * 0.17); kit.box(g, '#3a3f49', 0.005, 0.045, 0.018, -0.36 + i * 0.09, y, s * 0.17) } kit.cut(g, SNOW, [[-0.2, 0], [0.2, 0], [0, 0.13]], 0.89, 0, 0.42, 0).rotation.y = Math.PI / 2 }

  const roofs = eaves(0.24), homes: [number, number, number][] = []; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (ways.near(x + (u * w) / 2, z + (v * d) / 2).d < 0.05 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.12) return true; return false }
  // ---------- north of the river: stone, in rows ----------
  const row = (x0: number, x1: number, z: number, d: number, tall = 1) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.44 + 0.18 * dice(nr, 1)), c = x + w / 2; if (!kept(c, z, 0.12) && !crossed(c, z, w, d)) { put(stone(kit, root, WALLS[(nr * 5) % 12], w - 0.025, (0.33 + 0.15 * dice(nr, 2)) * tall, d, nr), [c, z], 0, 1, Math.min(ground(c, z), G) - 0.005); homes.push([c, z, Math.max(w, d) / 2 + 0.03]) } nr++; x += w } }
  for (const z of [-1.0, -1.62, -2.3, -3.45, -4.05, -4.75, -5.3]) { row(-4, -2.55, z, 0.34); row(-2.15, -0.42, z, 0.34); row(1.24, 4.35, z, 0.34) } row(-3.2, -0.7, -6.55, 0.34, 0.9); row(0.9, 4.2, -6.6, 0.34, 0.9); row(1.2, 4.3, -7.25, 0.32, 0.8)
  // Along the south bank and by Södra Kungsgatan the houses try to be stone as well.
  row(0.3, 0.86, 0.42, 0.28, 0.85); row(1.35, 4.55, 0.5, 0.32, 0.9); row(1.25, 4.55, 1.12, 0.32, 0.8); row(0.35, 1.2, 2.1, 0.32, 0.8)

  // ---------- Gamla Gefle: wood, and no two of them quite in line ----------
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.16 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  const cabin = (x: number, z: number, turn: number, i: number, y = G, w = 0.27, d = 0.4) => { const wall = CABINS[i % CABINS.length], g = cottage(kit, root, 'falu', x, z, { w, d, h: 0.18 + 0.05 * dice(i, 4), y: y - 0.012, turn, i, chimney: true, wall }); if (i % 3 === 0) star(kit, g, 0.028, w * 0.2, 0.13, d / 2 + 0.022); homes.push([x, z, 0.26]) }
  for (let i = 0, a = 0; a < 7; a++) for (let b = 0; b < 7; b++, i++) { const z = 1.86 + b * 0.5 + 0.06 * (dice(i, 1) - 0.5), x = 0.72 + a * 0.55 + 0.12 * Math.sin(b * 1.7) + 0.05 * (dice(i, 2) - 0.5), turn = (dice(i, 5) > 0.5 ? Math.PI / 2 : 0) + 0.22 * (dice(i, 3) - 0.5) + 0.1 * Math.sin(b * 1.7); if (free(x, z, 0.22, 0.2) && roofs(x, z, 0.27, 0.36, turn)) cabin(x, z, turn, i, G, 0.27, 0.36) }
  // Lanterns on ropes over the lanes.
  for (const [x, z] of [[1.0, 2.62], [3.55, 2.3], [3.9, 4.1], [1.6, 4.5], [1.35, 3.6]]) { kit.rod(root, '#3f4350', [x, G - 0.02, z], [x, G + 0.3, z], 0.009); kit.box(root, kit.lit('#ffd98a'), 0.036, 0.048, 0.036, x, G + 0.29, z); kit.cone(root, '#3f4350', 0.034, 0.03, x, G + 0.338, z, 4); kit.halo(root, '#ffc56a', 0.5, x, G + 0.31, z, { strength: 0.7 }) }

  // ---------- the rest of the town ----------
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'flats' ? 0.38 : 0.44; if (!free(u, v, r)) continue; const hs = [ground(u - 0.15, v), ground(u + 0.15, v), ground(u, v - 0.15), ground(u, v + 0.15)], y = Math.min(...hs); const turn = kind === 'wood' ? 0.3 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0) : dice(i, seed) > 0.5 ? 0 : 0.5; if (Math.max(...hs) - y > 0.14 || !(kind === 'wood' ? roofs(u, v, 0.26, 0.34, turn) : roofs(u, v, kind === 'flats' ? 0.62 : 0.76, kind === 'flats' ? 0.4 : 0.27, turn, true))) continue; k++
    if (kind === 'wood') cabin(u, v, turn, i + seed, y, 0.26, 0.34)
    else { homes.push([u, v, r]); block(kit, root, kind === 'flats' ? ['#dcc79c', '#c99478', '#cfd4d2'][i % 3] : ['#c3cad0', '#8fa3b0', '#a8685a'][i % 3], kind === 'flats' ? 0.62 : 0.76, kind === 'flats' ? 0.4 : 0.22, 0.27, u, v, y - 0.015, dice(i, seed) > 0.5 ? 0 : 0.5) } } }
  cluster(-3.8, -3.9, 5, 0.9, 1, 'flats'); cluster(-5.6, -3.5, 3, 0.6, 2); cluster(-3.7, -8.6, 9, 1.5, 3); cluster(-1.6, -9.4, 7, 1.1, 4); cluster(2.8, -9, 8, 1.4, 5, 'flats'); cluster(-6.6, -8.3, 7, 1.2, 6); cluster(-2.4, -13, 9, 1.7, 7); cluster(2.6, -13.2, 7, 1.3, 8); cluster(8.1, -12.8, 6, 1.2, 9); cluster(8, -7.6, 5, 1, 10, 'work'); cluster(7.3, -4, 5, 0.9, 11, 'flats'); cluster(8.7, -3.6, 5, 0.9, 12); cluster(-5.2, 5.1, 9, 1.3, 13); cluster(-3.3, 5.4, 7, 1, 14); cluster(-1.3, 5.6, 7, 1.1, 15, 'flats'); cluster(2.2, 6.3, 6, 1, 16); cluster(-3.6, 8.7, 8, 1.3, 17); cluster(1.9, 9.1, 7, 1.1, 18, 'flats'); cluster(-1, 12.6, 9, 1.4, 19); cluster(2, 12.8, 6, 1, 20); cluster(7.7, 2.9, 7, 1.2, 21); cluster(7.6, 7.4, 5, 0.9, 22); cluster(8.4, 4.6, 5, 0.8, 23, 'work'); cluster(8.8, 13, 7, 1.3, 24); cluster(-10.4, 4.6, 8, 1.4, 25); cluster(-12.6, 1.2, 7, 1.5, 26); cluster(-13.4, -4, 6, 1.1, 27); cluster(-8.6, 8.4, 7, 1.4, 28); cluster(12.3, 7.3, 5, 1.1, 29); cluster(12.8, -8.6, 6, 1.2, 30, 'work'); cluster(-9.6, -13, 5, 1.2, 31); cluster(10.2, 8.4, 4, 0.8, 32, 'work'); cluster(-13.5, 6.8, 5, 1.2, 33); cluster(9, 1.5, 8, 1.1, 34)
  // The river front in the east: warehouses that have seen most things arrive.
  for (const [i, x] of [6.72, 7.1, 7.48, 7.86, 8.24, 8.62].entries()) { const y = ground(x, -1.86); put(storehouse(kit, root, ['#a8432f', '#c98a5c', '#8d3b30', '#dfb45c', '#a34a36', '#b9674a'][i], 0.35, 0.36 + 0.05 * dice(i, 6), 0.42), [x, -1.9], 0, 1, y - 0.01); homes.push([x, -1.9, 0.25]) }
  harbour(kit, root, every, ground)
  flag(kit, root, 0.76, G - 0.02, -1.3, 0.55)
  // The fountain in front of the town hall is having a rest: an ice sculpture that nobody planned.
  kit.disk(root, '#9aa0ab', 0.13, 0.05, 0.45, G, -2.42, 0.13, 18); kit.disk(root, '#d5e8f4', 0.115, 0.05, 0.45, G + 0.006, -2.42, 0.11, 18); for (const [x, z, h] of [[0, 0, 0.2], [0.05, 0.02, 0.12], [-0.045, 0.03, 0.14], [0.01, -0.05, 0.11]]) kit.cone(root, '#c6e2f3', 0.03, h, 0.45 + x, G + 0.05, -2.42 + z, 6)

  // ---------- trees: hoar frost in the streets, spruce on the hills ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  // The widest answer that anybody has given to a fire: four rows of trees with a walk down the middle.
  for (let k = 0; k < 11; k++) for (const x of [0.1, 0.27, 0.6, 0.77]) { const z = -3.2 - k * 0.24, u = x - 0.02 * k; if (ways.near(u, z).d > 0.1) { planted.push([u, z]); frosted(kit, root, u, z, 0.32 + 0.04 * dice(k, x), G - 0.02, k % 2 === (x < 0.4 ? 0 : 1)) } }
  for (const [name, from, to] of [['drott', 0.3, 5], ['espl', 2, 12], ['park', 1.5, 15], ['bergs', 5, 16], ['alder', 0.4, 4.6], ['kung', 7, 10]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.13), z = p.z + p.dx * s * (w.half + 0.13); if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.1 || trodden.some((q) => Math.hypot(q.x - x, q.z - z) < 0.17) || wet(x, z) < 0.16 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.02) || !room(x, z, 0.22)) continue; planted.push([x, z]); frosted(kit, root, x, z, 0.36 + 0.12 * dice(i, s), ground(x, z) - 0.01) } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.14, from = 0.4) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.1) || wet(u, v) < 0.2 || trodden.some((p) => Math.hypot(p.x - u, p.z - v) < 0.2) || ways.near(u, v).d < 0.17 || (u > -4.6 && u < 4.7 && v > -7.3 && v < 5.3 && !(u < -3.2 && v > -1.2) && !(u < -0.3 && v > 2.1)) || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.05) || !room(u, v, 0.28)) continue; planted.push([u, v]); const h = from + 0.32 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (dice(i, seed + 5) < mix) frosted(kit, root, u, v, h * 1.05, y); else spruce(kit, root, u, v, h, y, i) } }
  // Boulognerskogen, the wood west of the castle that a town decided to call a park; and then the real thing.
  wood(-6.4, 1.6, 2.2, 90, 1, 0.75); wood(-2.6, 2.7, 2.2, 46, 21, 0.8); wood(8.6, 1.4, 2, 34, 23, 0.7); wood(-4.9, -0.6, 1.3, 22, 22, 0.9); wood(-8.6, 1, 2.4, 80, 2, 0.5); wood(-9.6, -5.6, 3, 90, 3, 0.4); wood(0, 0, R, 560, 4, 0.2); wood(-13, -10, 5, 170, 5); wood(-11.5, 10, 5, 190, 6); wood(-5, 13, 4, 120, 7); wood(5, 9, 2.4, 40, 8, 0.4); wood(13, 11, 4, 120, 9); wood(5.5, -14, 4.5, 110, 10); wood(13, -11, 4, 100, 11); wood(-4, -14.5, 3.5, 80, 12); wood(-15, 2, 3, 70, 13); wood(12.4, 5.4, 2, 40, 14, 0.4); wood(10.6, -8.2, 2, 40, 15, 0.4)
  for (let i = 0; i < 90; i++) { const w = ways.all[i % ways.all.length], p = w.dots[Math.floor(dice(i, 61) * w.dots.length)], s = i % 2 ? 1 : -1, x = p.x - p.dz * s * (w.half + 0.07), z = p.z + p.dx * s * (w.half + 0.07); if (p.open || kept(x, z, 0.1) || ways.near(x, z).d < 0.05 || wet(x, z) < 0.1 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c - 0.02)) continue; bank(kit, root, x, ground(x, z) - 0.005, z, 0.07 + 0.05 * dice(i, 62)) }

  // Smoke, straight up: it is that cold.
  const pots = homes.filter((_, i) => i % 6 === 2).slice(0, 26).map(([x, z], i) => ({ x, z, i, y: ground(x, z) + 0.42, puffs: [0, 1, 2].map(() => { const q = kit.live(root); kit.ball(q, '#f6f8fc', 0.05); return q }) })); every((t) => pots.forEach(({ x, z, i, y, puffs }) => puffs.forEach((q, k) => { const u = (t * 0.13 + k / 3 + dice(i, 71)) % 1; q.position.set(x + 0.03 * Math.sin(u * 5 + i), y + 0.62 * u, z); show(q, Math.min(1, u * 6) * (1 - u), 0.6 + 1.3 * u) })))
  traffic({ kit, root, every }); people({ kit, root, every }, ground)
  return { homes }
}

/** The inner harbour: a coffee roaster by the water, a ship that brings what it needs, and ice that lets them. */
function harbour(kit: Kit, root: T.Object3D, every: World3D['every'], ground: Ground) {
  const y = ground(10.8, -3.6) - 0.02, g = kit.group(root, 10.8, y, -3.6), brick = '#a65a42'; kit.box(g, brick, 1.15, 0.4, 0.42, -0.1, 0, 0.1); kit.box(g, SNOW, 1.18, 0.04, 0.45, -0.1, 0.4, 0.1); for (let i = 0; i < 9; i++) for (const v of [0.08, 0.24]) kit.box(g, kit.window, 0.07, 0.09, 0.014, -0.6 + i * 0.125, v, 0.31); kit.box(g, '#b8674a', 0.36, 0.66, 0.36, -0.42, 0, -0.32); kit.box(g, SNOW, 0.38, 0.035, 0.38, -0.42, 0.66, -0.32); for (const x of [0.05, 0.3, 0.55]) { kit.disk(g, '#dfe4ea', 0.11, 0.6, x, 0, -0.36, 0.11, 16); kit.cone(g, SNOW, 0.12, 0.07, x, 0.6, -0.36, 16) }
  kit.disk(g, '#8d4a38', 0.055, 0.95, -0.72, 0, -0.1, 0.042, 12)
  // A coffee bean, because the building smells of it anyway.
  { const s = kit.group(g, -0.42, 0.52, -0.135); kit.disk(s, WHITE, 0.1, 0.014, 0, 0, 0, 0.1, 20).rotation.x = Math.PI / 2; const b = kit.ball(s, '#5a3422', 0.05, 0, 0, 0.016, 0.07, 0.014); b.rotation.z = -0.5 }
  const steam = Array.from({ length: 7 }, () => { const q = kit.live(root); kit.ball(q, '#efe5da', 0.09); return q }); every((t) => steam.forEach((q, i) => { const k = (t * 0.1 + i / 7) % 1; q.position.set(10.08 + 0.9 * k, y + 1 + 0.75 * Math.sqrt(k), -3.7 - 0.3 * k); show(q, Math.min(1, k * 8) * (1 - k), 0.5 + 1.6 * k) }))
  const ship = freighter(kit, root); ship.position.set(13.35, 0.02, -2.4); ship.rotation.y = -1.45
  for (const [x, z] of [[12.15, -2.7], [12.1, -1.6]]) { const q = ground(x, z); kit.box(root, '#e0a83a', 0.05, 0.62, 0.05, x, q - 0.02, z); kit.box(root, '#e0a83a', 0.62, 0.04, 0.045, x + 0.2, q + 0.58, z); kit.box(root, SNOW, 0.6, 0.012, 0.04, x + 0.2, q + 0.62, z); kit.rod(root, '#4a4f58', [x + 0.42, q + 0.58, z], [x + 0.42, q + 0.32, z], 0.005) }
  // Ice along the shore, and floes further out where the ships keep it open.
  for (let i = 0; i < 150; i++) { const x = 11.6 + 5 * dice(i, 81), z = -5 + 10 * dice(i, 82), d = wet(x, z); if (d > -0.14 || Math.hypot(x, z) > R - 0.4 || Math.hypot(x - 13.35, z + 2.4) < 0.95 || (d < -0.55 && i % 3)) continue; const r = 0.07 + 0.13 * dice(i, 83), f = kit.disk(root, i % 3 ? '#e4eef7' : '#cfe0ee', r, 0.02, x, 0.004, z, r * 0.94, 5 + (i % 3)); f.rotation.y = i }
  const line = river.getSpacedPoints(300); line.forEach((p, i) => { if (Math.hypot(p.x, p.z) > R - 0.3 || i % 2) return; const n = line[Math.min(300, i + 1)], q = line[Math.max(0, i - 1)], a = Math.atan2(n.z - q.z, n.x - q.x); for (const s of [-1, 1]) { if (dice(i, s + 5) > 0.62) continue; const o = half(p.x) - 0.015, x = p.x - Math.sin(a) * s * o, z = p.z + Math.cos(a) * s * o; if (Math.abs(x - QUAY[0]) < 1.3) continue; const f = kit.disk(root, '#e2edf6', 0.09, 0.016, x, 0.004, z, 0.085, 6); f.scale.set(1.2, 1, 0.55); f.rotation.y = -a } })
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['kung'], '#e0503c', 3], [['kung'], 'bus 95 Harkskär', 22], [['kung'], '#f1ede2', 45], [['-kung'], '#3f7fc0', 12], [['-kung'], 'bus 14 Hämlingen', 52], [['falt'], '#e9b63e', 5], [['falt'], '#5a9a6c', 38], [['-falt'], 'plough', 20], [['-falt'], '#8a2f3a', 50], [['hamnl'], '#c9ccd0', 8], [['-hamnl'], '#2f4a66', 30], [['bergs', 'kung'], '#e88a4a', 18], [['-kung', '-bergs'], '#4f8a8a', 40], [['vast', 'stak'], 'bus 1 Karskär', 26], [['-stak', '-vast'], '#f1ede2', 48], [['sorby', '-kas'], '#3f78b5', 10], [['kas', 'sorby'], '#d9a83e', 36], [['park'], '#8b93a8', 15], [['skepp'], '#e0503c', 6], [['drott'], '#2f5490', 33]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 66, cars = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    if (what.startsWith('bus')) { g = kit.live(root); bus(kit, g, 'xtrafik', { len: 0.44, h: 0.15, w: 0.112, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 }
    else if (what === 'plough') { g = kit.live(root); kit.box(g, '#e8792a', 0.12, 0.12, 0.12, 0.06, 0.045, 0); kit.box(g, '#33405a', 0.008, 0.045, 0.1, 0.121, 0.105, 0); kit.box(g, '#e8792a', 0.2, 0.09, 0.12, -0.11, 0.045, 0); kit.ball(g, '#cfc7ba', 0.08, -0.11, 0.135, 0, 0.03, 0.05); const b = kit.box(g, '#d9dde2', 0.018, 0.075, 0.2, 0.165, 0.005, 0); b.rotation.y = 0.4; kit.ball(g, kit.lit('#ffb03a'), 0.014, 0.05, 0.172, 0); for (const x of [0.07, -0.14]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.034, 0.024, x, 0.034, s * 0.055, 0.034, 10).rotation.x = Math.PI / 2; const puffs = [0, 1, 2].map((i) => { const q = kit.live(g); kit.ball(q, '#ffffff', 0.04); return { q, i } }); every((t) => puffs.forEach(({ q, i }) => { const k = (t * 1.4 + i / 3) % 1; q.position.set(0.17 - 0.12 * k, 0.03 + 0.07 * Math.sin(k * 3), 0.1 + 0.1 * k); show(q, 1 - k, 0.6 + k) })); size = 1; axle = 0.09 }
    else g = kit.car(root, what)
    return { way, g, from, size, axle, speed: Math.max(0.5, (way.long + 1) / ROUND) } })
  const rail = ways.way('rail'), way = journey(rail.dots), sets = [{ s: train(kit, root, 'xtag', 3), v: 1.5 }, { s: turns(kit, root, every, 4, ['night', 'sj3000']), v: 1.9 }], GAP = 0.47
  let stop = 0, best = 9; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x - 5.45, p.z + 1.75); if (d < best) { best = d; stop = (i / (rail.dots.length - 1)) * way.long } })
  const STREET: Mover[] = cars.map(({ way, g, from, size, axle, speed }, i) => ({ on: g, size: DRIVES[i][1].startsWith('bus') ? [0.24, 0.06] : DRIVES[i][1] === 'plough' ? [0.2, 0.08] : [0.11, 0.045], place: (t) => { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, 0.069, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } }))
    // One from the south, one from the north, and each of them waits at the station for a moment.
  const RAILS: Mover = { on: sets.flatMap((q) => q.s), size: [0.24, 0.08], first: true, place: (t) => {
    const REST = 6, halves = (len: number, v: number) => (way.long - len) / v + REST, a = halves(sets[0].s.length * GAP, 1.5), b = halves(sets[1].s.length * GAP, 1.9), all = a + b + 12, k = (t + 14) % all
    sets.forEach(({ s: set, v }, j) => { const len = set.length * GAP, long = way.long - len, at = Math.min(long - 1, Math.max(1, (j ? way.long - stop : stop) - len / 2)), q = j ? k - a - 6 : k, h = at / v, trip = long / v + REST, s0 = q < h ? at * Math.sin((Math.max(0, Math.min(1, q / h)) * Math.PI) / 2) : q < h + REST ? at : at + (long - at) * (1 - Math.cos((Math.min(1, (q - h - REST) / ((long - at) / v)) * Math.PI) / 2)), s = j ? long - s0 : s0
      set.forEach((c, i) => { way.put(c, s + GAP / 2 + (set.length - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = q >= 0 && q < trip }) })
  } }
  every(manners([RAILS, ...STREET]))
}

function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3((pts === PARK ? pts : pts.flatMap(([x, z], i) => { const [u, w] = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(u - x, w - z) / 0.1)); return Array.from({ length: n }, (_, k): P2 => [x + ((u - x) * k) / n, z + ((w - z) * k) / n]) })).map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  // [where, whose show wants the place, how fast, how many]
  const walks: [P2[], keyof typeof busy, number, number][] = [[[[-0.3, 2.12], [-1.35, 2.12], [-1.4, 2.26], [-1.35, 2.4], [-0.3, 2.4], [-0.25, 2.26]], 'square', 0.036, 5], [[[0.388, -3.1], [0.193, -5.45], [0.287, -5.45], [0.482, -3.1]], 'walk', 0.02, 6], [[[0.98, 2.4], [1, 4.8], [2.5, 4.95], [4.1, 4.75], [4.2, 2.6], [2.6, 2.3]], 'lane', 0.016, 0], [[[6.7, -1.44], [8.85, -1.44], [8.85, -1.58], [6.7, -1.58]], 'quay', 0.024, 4], [PARK, 'square', 0.016, 3]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const d = folk(kit, root, i + j * 3), arms = [-1, 1].map((s) => limb(kit, d, ['#b8433a', '#3f6fa3', '#d99a35', '#4c7d62', '#7d5a93', '#c96f43', '#39506e'][(i + j * 3) % 7], s)); return { d, arms, c, whose, speed, from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.36); d.position.set(v.x, Math.max(ground(v.x, v.z), whose === 'quay' || whose === 'square' ? G + 0.011 : 0) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Two on kicksleds along the river, and a dog that has been told it is not a race.
  const ducks = Array.from({ length: 7 }, (_, i) => { const d = kit.live(root); kit.ball(d, i % 2 ? '#7a6a58' : '#c9c2b4', 0.035, 0, 0.012, 0, 0.02, 0.022); kit.ball(d, i % 2 ? '#2f7a55' : '#7a6248', 0.016, 0.03, 0.038, 0); kit.cone(d, '#e8a83a', 0.007, 0.02, 0.046, 0.034, 0, 5).rotation.z = -Math.PI / 2; return d }); every((t) => ducks.forEach((d, i) => { const a = t * 0.12 + i * 0.9; d.position.set(1.9 + 0.42 * Math.cos(a) + 0.1 * i, 0.004 + 0.003 * Math.sin(t * 3 + i), -0.4 + 0.07 * Math.sin(a * 2 + i)); d.rotation.y = Math.sin(a) > 0 ? Math.PI : 0; d.visible = busy.river < 0.5 }))
  const gulls = Array.from({ length: 4 }, () => kit.gull(root, 0, 0, 0, 0.45)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 1 + 0.35 * i; g.position.set(12.4 + Math.cos(a) * r * 1.3, 1.3 + 0.2 * i, -1.6 + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}

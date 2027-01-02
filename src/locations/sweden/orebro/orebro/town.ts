// The town around the finds: straight streets under limes, brick and plaster by the river, red cottages further out, and corn all around it. And everybody who is on the move on a warm day.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { cow } from '@/locations/norway/rogaland/parts'
import { flag, home, limb, rowboat, show } from '../../shared'
import { train } from '../../vehicles'
import { ARENA, CASTLE, CHURCH, G, HOTEL, LOCK, OLAUS, OPEN, R, STATION, TILT, TOWNHALL, kept, river, ways, wet, type Ground } from './land'
import { BRICK, arena, brothers, coat, conventum, gates, hotel, kramaren, local, nicolai, olaus, school, station, theatre, tourBoat, townBus, townHall, townhouse, wader } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { square: 0, bank: 0, park: 0, lock: 0 }

function bridges(kit: Kit, root: T.Object3D) {
  const stream = river.getSpacedPoints(500) // the boat has to get through
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx), old = w === ways.way('drott') || w === ways.way('slott'), side = old ? '#b3a48a' : '#c3beb4'; for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.055), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.055)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, side, 0.106, 0.1, 0.03, 0, -0.085, 0); if (old) kit.box(g, side, 0.106, 0.07, 0.03, 0, 0.01, 0); else { kit.box(g, '#4a5a66', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#4a5a66', 0.009, 0.07, 0.009) } }
    since += 0.1; if (since > 0.4 && p.y > 0.2 && !(p.x > 3 && stream.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 0.17)) && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#a89f8e', 0.09, p.y + 0.02, w.half * 1.7) } }) }
}

const WALLS = ['#e8c98a', BRICK, '#efe0c0', '#c98468', '#f0e6d0', '#b8674c', '#e3bd84', '#ead2a4', '#a8604a', '#dfc48e', '#d9d3c0', '#e2b08c']
const CABINS = ['#9b3a2c', '#e3b85c', '#a8432f', '#f1ead8', '#93362a', '#dba94e', '#b9c9b8', '#efe6d2', '#9b3a2c', '#d9a98c']
export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const slab = (c: string, x: number, z: number, w: number, d: number, turn = 0, y = G - 0.041) => { const b = kit.box(root, c, w, 0.042, d, x, y, z); b.rotation.y = turn; return b }
  // Stortorget runs downhill to the east. In front of the castle there is another square, for the people who come from the hotel.
  slab('#cfc4ae', -3.45, 2.3, 2.5, 0.62); slab('#cfc4ae', -2.0, 3.0, 1.5, 0.5, -TILT); slab('#c9bda6', -3.35, -0.5, 0.62, 0.5, 0, G - 0.043); slab('#c9bda6', -3.65, -3.35, 1.2, 1.15, 0, G - 0.043)
  put(nicolai(kit, root), CHURCH, 0, 0.92); put(townHall(kit, root), TOWNHALL, 0, 0.95); put(hotel(kit, root), HOTEL); put(theatre(kit, root), [-3.95, -1.85]); put(school(kit, root), [1.25, -2.75], 0.06); put(olaus(kit, root), OLAUS, 0, 0.95, ground(...OLAUS) - 0.02); put(brothers(kit, root), [OLAUS[0] + 0.42, OLAUS[1] + 0.85], 0.2, 1.1, ground(OLAUS[0] + 0.42, OLAUS[1] + 0.85) - 0.01)
  put(station(kit, root), STATION, -0.55, 1, ground(...STATION) - 0.015); put(kramaren(kit, root), [-4.75, 5.55], -0.5, 1, G - 0.02); put(conventum(kit, root), [-6.65, 5.5], -0.75, 1, G - 0.02); put(arena(kit, root), ARENA, 0, 1, ground(...ARENA) - 0.005)

  const homes: [number, number, number][] = []; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number, turn = 0) => { const c = Math.cos(turn), s = Math.sin(turn); for (const u of [-0.5, 0, 0.5]) for (const v of [-0.5, 0, 0.5]) { const a = x + u * w * c + v * d * s, b = z - u * w * s + v * d * c; if (ways.near(a, b).d < 0.05 || wet(a, b) < 0.1) return true } return false }
  const clear = (x: number, z: number, r: number) => homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r - 0.05)
  /** Houses wall to wall along a line. Where a street or a find is in the way there is a gap. */
  const row = (x0: number, z0: number, x1: number, z1: number, tall = 1, d = 0.34) => { const long = Math.hypot(x1 - x0, z1 - z0), turn = Math.atan2(-(z1 - z0), x1 - x0); for (let s = 0; s < long - 0.3; ) { const w = Math.min(long - s, 0.46 + 0.2 * dice(nr, 1)), k = (s + w / 2) / long, x = lerp(x0, x1, k), z = lerp(z0, z1, k); if (!kept(x, z, 0.14) && !crossed(x, z, w, d, turn) && clear(x, z, 0.2)) { put(townhouse(kit, root, WALLS[(nr * 5) % 12], w - 0.02, (0.34 + 0.17 * dice(nr, 2)) * tall, d, nr), [x, z], turn, 1, Math.min(ground(x, z), G + 0.05) - 0.01); homes.push([x, z, Math.max(w, d) / 2]) } nr++; s += w } }
  // North of the river, between Storbron and the station.
  for (const z of [-2.75, -3.55, -4.3]) row(-2.6 + (z + 2.75) * -0.3, z, -0.1, z + 0.12); for (const x of [-4.75, -5.2]) row(x + 0.5, -4.6, x - 0.55, -2.3); row(-1.6, -5.1, 1.2, -5.0); row(0.0, -3.7, 3.1, -3.55, 0.95); row(0.4, -4.35, 3.4, -4.25, 0.95); row(1.9, -2.1, 2.8, -2.0); row(-0.2, -5.75, 2.4, -5.45, 0.95); row(-1.75, -6.4, -0.4, -7.0, 0.9); row(0.55, -1.75, 2.0, -1.7, 0.9)
  // South of it, along Drottninggatan and the squares.
  row(-5.9, 2.85, -4.5, 2.95); row(-4.35, 3.2, -3.3, 3.25); row(-2.25, 1.75, -0.35, 1.6); row(-2.2, 2.32, -1.2, 2.32, 0.95); row(-0.75, 2.2, 1.2, 2.0, 0.95); row(-1.6, 3.85, 0.3, 3.0); row(-2.6, 4.2, -0.4, 5.15); row(-1.2, 4.5, 0.4, 3.6); row(-5.6, 3.6, -4.2, 4.3); row(-3.6, 4.7, -1.7, 5.45); row(-6.1, 0.95, -6.1, 2.4, 0.95); row(-4.75, 0.2, -5.6, 0.75, 0.9); row(-1.1, 2.85, 0.4, 2.55, 0.9)
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && !OPEN.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d) && wet(x, z) > r + 0.14 && !strolls(x, z, r + 0.05) && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  const cabin = (x: number, z: number, turn: number, i: number, y: number) => { const wall = CABINS[i % CABINS.length]; home(kit, root, i % 4 === 1 ? 'ochre' : 'falu', x, z, { w: 0.26, d: 0.34, h: 0.18 + 0.07 * dice(i, 4), y: y - 0.012, turn, i, chimney: i % 3 > 0, wall }); homes.push([x, z, 0.3]) }
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' | 'town' | 'tall' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'town' ? 0.3 : kind === 'flats' || kind === 'tall' ? 0.38 : 0.44; if (!free(u, v, r)) continue; const hs = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => ground(u + a * 0.18, v + b * 0.18))), y = Math.min(...hs); if (Math.max(...hs) - y > (kind === 'wood' ? 0.07 : 0.12)) continue; k++
    if (kind === 'wood') cabin(u, v, 0.3 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0), i + seed, y)
    else if (kind === 'town') { put(townhouse(kit, root, WALLS[(i * 5 + seed) % 12], 0.5, 0.32 + 0.12 * dice(i, seed), 0.34, i), [u, v], dice(i, seed) > 0.5 ? Math.PI / 2 : 0, 1, y - 0.01); homes.push([u, v, 0.3]) }
    else { homes.push([u, v, r]); kit.block(root, kind === 'work' ? ['#c3cad0', '#a8604a', '#d9d3c0'][i % 3] : ['#e6d5b0', '#c98468', '#eee8da', '#dcc48c'][i % 4], kind === 'work' ? 0.76 : 0.62, kind === 'tall' ? 0.78 : kind === 'flats' ? 0.4 : 0.24, 0.27, u, v, { y: y - 0.015, turn: dice(i, seed) > 0.5 ? 0 : 0.5 }) } } }
  // The hospital in the north-east, and next to it the workshops where the railway had its engines mended.
  cluster(7.6, -2.9, 6, 1, 1, 'tall'); cluster(9.3, -1.9, 2, 0.4, 41, 'flats'); cluster(5.2, -2.6, 5, 0.8, 2, 'town'); cluster(4.6, -1.0, 4, 0.7, 3, 'town'); cluster(6, -4.6, 5, 0.9, 4, 'work'); cluster(6.7, -8, 4, 0.9, 42, 'work')
  cluster(3.6, 1.9, 4, 0.6, 5, 'town'); cluster(1.1, 1.5, 3, 0.6, 43, 'town'); cluster(2.6, 3.6, 7, 0.9, 6, 'town'); cluster(1.2, 5.2, 7, 1, 7, 'town'); cluster(3.4, 5.4, 6, 0.9, 8, 'flats'); cluster(6.3, 3.6, 7, 0.9, 9); cluster(5.4, 2.4, 4, 0.6, 10); cluster(8.2, 5.4, 7, 1, 11); cluster(6.6, 5.7, 3, 0.6, 44, 'flats'); cluster(-0.9, 8.4, 6, 1, 12); cluster(-3.3, 6.5, 4, 0.7, 45, 'town'); cluster(-4.3, 9.3, 9, 1.4, 13); cluster(-6.4, 8.8, 7, 1.1, 14, 'flats'); cluster(1.9, 11, 6, 1, 15); cluster(-0.7, 11.8, 8, 1.3, 16); cluster(-8.9, 4.3, 5, 0.9, 17, 'work'); cluster(-10.9, 4.9, 6, 0.9, 18, 'work'); cluster(-9.9, 0.3, 7, 1, 19); cluster(-11.2, 1.1, 6, 0.8, 20); cluster(-7.5, -1.9, 7, 1.1, 21); cluster(-7.3, -4.6, 7, 1.1, 22, 'town'); cluster(-7.2, 0.2, 4, 0.7, 23, 'town'); cluster(-10.4, -3.6, 8, 1.4, 24); cluster(-5.9, -7.2, 4, 0.7, 25, 'work'); cluster(-4.2, -8.9, 7, 1.2, 26, 'town'); cluster(-3, -10.6, 8, 1.3, 27); cluster(-9.1, -11.8, 5, 1.1, 28, 'flats'); cluster(-6.8, -10.2, 6, 1, 29, 'flats'); cluster(-2.3, -12.4, 5, 0.9, 30); cluster(0.9, -7.6, 3, 0.5, 31, 'town'); cluster(4.7, -7, 5, 0.8, 32); cluster(5.7, -9.7, 6, 1, 33); cluster(8.4, -10.6, 7, 1.2, 34, 'work'); cluster(10.7, 7.4, 8, 1.3, 35, 'flats'); cluster(10.3, 10.3, 7, 1.3, 36); cluster(5.6, 13.2, 7, 1.2, 37); cluster(9.4, -6.4, 4, 0.7, 38); cluster(11.4, 3.2, 5, 0.8, 39); cluster(-13, -7, 5, 1, 40)
  // Along the river by the hotel a flag is out, as on any day when somebody could find the ladder.
  flag(kit, root, 0.05, G - 0.02, 0.98, 0.62)
  waterside(kit, root, every, ground)
  parks({ kit, root, every }, ground, homes)
  traffic({ kit, root, every }); people({ kit, root, every }, ground)
  return { homes }
}

/** The boat for trips goes from the castle through the lock out on the lake, and comes back with everybody a little pinker. */
function waterside(kit: Kit, root: T.Object3D, every: World3D['every'], ground: Ground) {
  // Two pairs of gates, walls of stone, and the yellow house where the keeper used to live.
  const [X, Z] = LOCK, half = 0.27, up = 0.33; for (const s of [-1, 1]) { kit.box(root, '#a59c8d', 1.0, up + 0.12, 0.09, X, -0.1, Z + s * (half + 0.03)); kit.box(root, '#c9c0b0', 1.0, 0.02, 0.15, X, up + 0.012, Z + s * (half + 0.055)); for (const k of [-0.4, 0, 0.4]) kit.disk(root, '#3a3f46', 0.014, 0.05, X + k, up + 0.03, Z + s * (half + 0.06), 0.014, 8) }
  const doors = [gates(kit, root, X - 0.4, half, up), gates(kit, root, X + 0.38, half, up)], keeper = kit.live(root, X - 0.12, up + 0.03, Z + half + 0.1), who = local(kit, keeper, 6, '#3a5f8a'); who.scale.setScalar(0.42); const pull = limb(kit, who, '#3a5f8a', 1); home(kit, root, 'ochre', X - 0.05, Z + 0.82, { w: 0.26, d: 0.32, h: 0.17, y: ground(X, Z + 0.82) - 0.01, turn: Math.PI / 2, i: 1, chimney: true })
  // The river below the castle bridge, and the lake behind the reeds.
  const all = river.getSpacedPoints(700), a = all.findIndex((p) => p.x > 3.2), b = all.findIndex((p) => p.x > 15.2), lane = journey(all.slice(a, b).map((p) => ({ x: p.x, y: 0.012, z: p.z }))), at = (x: number) => { let i = a; while (all[i].x < x) i++; return ((i - a) / (b - a - 1)) * lane.long }, inn = at(X - 0.02), before = at(X - 0.95), after = at(X + 0.95), boat = tourBoat(kit, root), ROUND = 100
  boat.scale.setScalar(0.62)
  // [second, distance]: out in fifty, back in fifty.
  const plan: [number, number][] = [[0, 0.2], [6, 0.2], [23, before], [26, before], [28.5, inn], [34, inn], [36.5, after], [46, lane.long - 0.4]], where = (t: number) => { let i = 0; while (i < plan.length - 2 && t > plan[i + 1][0]) i++; return lerp(plan[i][1], plan[i + 1][1], ramp(t, plan[i][0], plan[i + 1][0])) }
  every((t) => { const u = (t + 14) % ROUND, back = u > 50, k = back ? 100 - u : u, west = k < 46 ? ramp(k, 24, 25.5) * (1 - ramp(k, 29, 30.5)) : 0, east = ramp(k, 32.5, 34) * (1 - ramp(k, 37.5, 39)), late = u < 6 ? u + 100 : u
    // It turns round out on the lake, and again by the quay, while nobody is counting.
    lane.put(boat, where(k), 0, 0.018 + 0.006 * Math.sin(t * 2), 0.12); boat.rotation.set(0.02 * Math.sin(t * 1.6), boat.rotation.y + Math.PI * (ramp(late, 46, 54) + ramp(late, 95, 105)), 0)
    doors[0].open(west); doors[1].open(east); const work = Math.max(west * (1 - west), east * (1 - east)) * 4; who.rotation.y = Math.PI + 0.7 * Math.sin(t * 0.3); pull.rotation.x = -0.15 - 1.6 * work - 2.6 * ramp(k, 28.5, 29) * (1 - ramp(k, 31, 31.6)) })
  for (const [x, z, turn, c] of [[2.95, 0.86, -0.7, '#a8432f'], [4.35, 1.12, 0.1, '#3f78b5'], [-6.55, 1.13, 0.4, '#f1ede2'], [6.98, 0.44, -0.5, '#c79a63']] as const) if (wet(x, z) < 0.03) { const b = rowboat(kit, root, c); b.position.set(x, 0.01, z); b.rotation.y = turn; b.scale.setScalar(0.62) }
  // Ducks under the castle, in line, with one who is always late.
  const ducks = Array.from({ length: 7 }, (_, i) => { const d = kit.live(root); kit.ball(d, i ? '#a08a68' : '#8a7a66', i ? 0.022 : 0.034, 0, 0.012, 0, i ? 0.015 : 0.02, i ? 0.016 : 0.022); kit.ball(d, i ? '#c9b48c' : '#2f7a55', i ? 0.012 : 0.016, i ? 0.02 : 0.03, i ? 0.028 : 0.038, 0); kit.cone(d, '#e8a83a', 0.006, 0.018, i ? 0.03 : 0.044, i ? 0.027 : 0.035, 0, 5).rotation.z = -Math.PI / 2; return d }); every((t) => ducks.forEach((d, i) => { const a = t * 0.07 - i * 0.055 - (i === 6 ? 0.09 + 0.04 * Math.sin(t * 0.5) : 0); d.position.set(CASTLE[0] + 0.12 + 1.5 * Math.cos(a), 0.004 + 0.003 * Math.sin(t * 3 + i), -0.72 + 1.62 * Math.sin(a)); d.rotation.y = -a - Math.PI / 2 }))
}

function parks({ kit, root, every }: Env, ground: Ground, homes: [number, number, number][]) {
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r), GREEN = ['#5f9f48', '#6fae50', '#4f8f42', '#7ab556', '#589646']
  const hit = (x: number, z: number, r: number) => OPEN.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d) || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + r)
  const lime = (x: number, z: number, h: number, i: number) => { planted.push([x, z]); const g = kit.group(root, x, ground(x, z) - 0.01, z), c = GREEN[i % 5]; kit.disk(g, '#6b5444', h * 0.045, h * 0.4, 0, 0, 0, h * 0.032, 6); kit.ball(g, c, h * 0.27, 0, h * 0.6, 0, h * 0.34); kit.ball(g, GREEN[(i + 1) % 5], h * 0.18, h * 0.15, h * 0.5, h * 0.08); kit.ball(g, c, h * 0.17, -h * 0.13, h * 0.52, -h * 0.07) }
  // The streets have limes on both sides.
  for (const [name, from, to] of [['rudb', 0.5, 14], ['trad', 0.3, 9.5], ['ostra', 9, 21], ['nobel', 6, 19], ['karl', 3, 8], ['hedg', 10, 19], ['oskar', 0.3, 6], ['drott', 0.3, 3.6], ['sodra', 1, 15], ['kung', 1, 8]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.22), z = p.z + p.dx * s * (w.half + 0.22); if (p.open || kept(x, z, 0.02) || ways.near(x, z).d < 0.155 || wet(x, z) < 0.12 || strolls(x, z, 0.22) || hit(x, z, 0.03) || !room(x, z, 0.24)) continue; lime(x, z, 0.38 + 0.12 * dice(i, s), i) } }
  /** `kind`: what grows there. */
  const wood = (x: number, z: number, r: number, n: number, seed: number, dark = 0, from = 0.4) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.35 || kept(u, v, 0.12) || wet(u, v) < 0.14 || ways.near(u, v).d < 0.21 || hit(u, v, 0.06) || !room(u, v, 0.27) || strolls(u, v, 0.24)) continue; const h = from + 0.3 * dice(i, seed + 3); if (dice(i, seed + 5) < dark) { planted.push([u, v]); kit.spruce(root, u, v, h * 1.05, ground(u, v) - 0.02) } else lime(u, v, h, i) } }
  // Slottsparken and Stadsparken, along the river, and the island with the playground.
  wood(0.6, 0.6, 1.2, 40, 1); wood(5.6, -0.4, 1.6, 40, 2); wood(5.6, 1.9, 1.3, 34, 3); wood(7.2, 1.7, 1, 26, 4); wood(7.3, -1.2, 0.7, 14, 5); wood(-9, 2.4, 1.6, 40, 6); wood(-13.6, 2.6, 2.4, 50, 7, 0.1); wood(8.7, 3.9, 0.9, 18, 8); wood(3.7, -9.6, 1.4, 20, 9); wood(5.2, -12, 1.6, 40, 10, 0.3); wood(1.9, -12.4, 1.2, 24, 11, 0.3); wood(-3.9, -6.9, 0.8, 12, 12); wood(5, 11.8, 1.4, 34, 13, 0.4); wood(7.1, 9.2, 0.9, 16, 14, 0.4); wood(0, 0, 11.5, 330, 15, 0.05); wood(-7, 13.5, 3.4, 130, 16, 0.6); wood(9, 13.6, 2.6, 80, 17, 0.6); wood(13.4, 9.6, 2.6, 80, 18, 0.5); wood(-12.8, -9.6, 2.6, 90, 19, 0.6); wood(8, -14, 2.4, 70, 20, 0.5); wood(12.4, -10.2, 2.4, 70, 21, 0.4); wood(-5.5, -14.6, 2.2, 60, 22, 0.5); wood(12, -7.6, 1.3, 20, 23)
  // Fields: some still gold, some cut, and the round bales that nobody ever sees being made.
  for (const [i, [x, z, w, d, turn]] of ([[-13.6, 10.1, 1.5, 1.0, 0.7], [-11.5, 12.0, 1.3, 1.1, 0.8], [-14.9, -5, 1.2, 1.5, 0.2], [-14.6, 8, 0.8, 1.1, 0.5], [0.9, 14.9, 1.7, 0.9, 0.1], [-2.3, 14.9, 1.4, 1, -0.2], [13.6, 7.3, 0.7, 1, 0.2], [-15, -1.2, 0.8, 1.4, 0.1], [-11.9, -11.5, 0.5, 0.7, 0.7]] as const).entries()) {
    const cut = i % 2 === 1, gold = cut ? '#dcc06a' : '#e2b448', q = kit.live(root); q.userData.live = false; const n = Math.round(w / 0.09); for (let k = 0; k < n; k++) for (let m = 0; m < d / 0.2; m++) { const u = (k / n - 0.5) * w, v = m * 0.2 - d / 2 + 0.1, X = x + u * Math.cos(turn) + v * Math.sin(turn), Z = z - u * Math.sin(turn) + v * Math.cos(turn); if (Math.hypot(X, Z) > R - 0.3 || ways.near(X, Z).d < 0.1 || wet(X, Z) < 0.15 || hit(X, Z, 0.02)) continue; const b = kit.box(root, k % 2 ? gold : cut ? '#cfb05c' : '#d6a63c', 0.092, cut ? 0.05 : 0.11, 0.205, X, ground(X, Z) - 0.03, Z); b.rotation.y = turn; if (cut && dice(k * 7 + m, i) > 0.9) { const y = kit.disk(root, '#eed58a', 0.055, 0.1, X, ground(X, Z) + 0.07, Z, 0.055, 14); y.rotation.set(Math.PI / 2, 0, turn) } } }
  // By the lake: reeds, cows that mow, and a tower for people who want to count the ducks.
  for (let i = 0; i < 420; i++) { const x = 11.6 + 5 * dice(i, 31), z = -8.5 + 11.5 * dice(i, 32), d = wet(x, z); if (d < -0.12 || d > 0.17 || Math.hypot(x, z) > R - 0.25 || kept(x, z, 0) || ways.near(x, z).d < 0.12 || Math.hypot(x - 11.9, z + 1.4) < 0.3) continue; for (let k = 0; k < 3; k++) { const h = 0.12 + 0.1 * dice(i, k), a = k * 2.1 + i; kit.rod(root, ['#9cb25a', '#b9b264', '#86a04e'][k], [x + 0.03 * Math.cos(a), -0.02, z + 0.03 * Math.sin(a)], [x + 0.05 * Math.cos(a), h, z + 0.05 * Math.sin(a)], 0.006); if (k === 0) kit.disk(root, '#7a5236', 0.008, 0.035, x + 0.05 * Math.cos(a), h - 0.005, z + 0.05 * Math.sin(a), 0.008, 6) } }
  const herd = ([[11.55, -7.3, 0.4], [12.1, -7.0, 2.2], [11.3, -5.9, 1.2], [13.25, 2.75, 0.3], [12.3, 2.55, 2.6], [13.7, 2.35, 4]] as const).filter(([x, z]) => wet(x, z) > 0.1).map(([x, z, turn], i) => { const c = cow(kit, root, x, ground(x, z), z, turn); c.g.scale.multiplyScalar(0.62); return { c, i } }); every((t) => herd.forEach(({ c, i }) => { c.head.rotation.z = -0.35 - 0.35 * Math.sin(t * 0.7 + i * 2) }))
  { const x = 14.55, z = 0.45, g = kit.group(root, x, ground(x, z) - 0.03, z); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, '#8a6a4a', [a * 0.13, 0, b * 0.13], [a * 0.1, 0.72, b * 0.1], 0.013); for (const y of [0.25, 0.5]) kit.box(g, '#a5805a', 0.24, 0.015, 0.24, 0, y, 0); kit.box(g, '#a5805a', 0.3, 0.025, 0.3, 0, 0.7, 0); for (const s of [-1, 1]) { kit.box(g, '#8a6a4a', 0.3, 0.05, 0.012, 0, 0.76, s * 0.145); kit.box(g, '#8a6a4a', 0.012, 0.05, 0.3, s * 0.145, 0.76, 0) } for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, '#8a6a4a', [a * 0.13, 0.7, b * 0.13], [a * 0.13, 0.98, b * 0.13], 0.01); kit.cone(g, '#6d5b4c', 0.25, 0.13, 0, 0.96, 0, 4).rotation.y = Math.PI / 4; const p = local(kit, g, 3); p.scale.setScalar(0.42); p.position.set(0, 0.725, 0); p.rotation.y = 0.9 }
  // Naturens hus, by the small harbour where the river ends.
  { const x = 12.75, z = -3.55, g = kit.group(root, x, ground(x, z) - 0.02, z); g.rotation.y = -0.3; kit.box(g, '#9a7a58', 0.66, 0.2, 0.32); kit.box(g, kit.glow('#ffe0a0', '#9fc3d0'), 0.5, 0.12, 0.012, 0, 0.04, 0.162); kit.box(g, '#6d5b4c', 0.8, 0.02, 0.5, 0, 0.21, 0.02).rotation.x = 0.13; kit.box(g, '#b58f66', 0.8, 0.02, 0.3, 0, 0, 0.3) }
  const waders = ([[13.55, -0.42, 1], [14.32, -0.6, 3.5], [12.7, 1.28, 0.6], [13.3, 1.7, 2.6], [12.72, -4.05, 5]] as const).map(([x, z, turn], i) => { const b = wader(kit, root, i % 2 ? '#3a4650' : '#9a8468', i % 2 ? '#d8482f' : '#d9a03a', i % 2 === 1); b.position.set(x, 0.0, z); b.rotation.y = turn; b.scale.setScalar(0.8); b.wing(0, 0); return { b, i } }); every((t) => waders.forEach(({ b, i }) => { b.rotation.z = -0.5 * Math.max(0, Math.sin(t * 0.9 + i * 1.7)) ** 6 }))
  const flock = Array.from({ length: 9 }, () => { const b = wader(kit, root, '#5f6b74', '#3a3a40'); b.scale.setScalar(0.62); return b }), gulls = Array.from({ length: 4 }, () => kit.gull(root, 0, 0, 0, 0.42))
  every((t) => { flock.forEach((b, i) => { const a = -t * 0.13 - 0.06 * Math.abs(i - 4), r = 3.1 + 0.16 * (i - 4); b.position.set(12.2 + Math.cos(a) * r, 1.9 + 0.05 * Math.sin(t + i), -1.6 + Math.sin(a) * r * 1.4); b.rotation.y = Math.PI / 2 - a - Math.PI; b.wing(1, t * 9 + i) }); gulls.forEach((g, i) => { const a = t * (0.26 + 0.04 * i) + i * 1.9, r = 1 + 0.3 * i; g.position.set(3.6 + Math.cos(a) * r * 1.3, 1.3 + 0.18 * i, 0.4 + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }) })
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['rudb'], 'bus 5 Tybble', 6], [['rudb'], '#e0503c', 24], [['rudb'], '#f1ede2', 46], [['-rudb'], '#3f7fc0', 14], [['-rudb'], '#d9b84a', 36], [['ostra'], '#e9b63e', 3], [['ostra'], 'bus 5 Hovsta', 28], [['-ostra'], '#5a9a6c', 18], [['-ostra'], '#f1ede2', 49], [['trad', '-nobel'], '#c9ccd0', 9], [['nobel', '-trad'], 'bus 7 Viktor Dahléns väg', 30], [['nobel', '-trad'], '#8a2f3a', 52], [['hedg'], '#e88a4a', 12], [['-hedg'], '#2f4a66', 40], [['e20'], '#f1ede2', 4], [['e20'], '#c23a34', 30], [['-e20'], '#3f78b5', 16], [['-e20'], '#d9dde2', 44], [['brom'], '#4f8a8a', 26], [['-brom'], '#e9b63e', 47], [['karl'], '#8b93a8', 15], [['-haga'], '#e0503c', 33], [['oskar', 'brom'], '#5b8f6c', 1], [['sodra'], '#2f5490', 20], [['-sodra'], '#f1ede2', 47], [['-bred'], '#c96f43', 38]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 62, cars = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)), bus = what.startsWith('bus'), g: T.Object3D = bus ? townBus(kit, root, what.slice(4)) : kit.car(root, what); return { way, g, from, size: bus ? 1 : 0.36, axle: bus ? 0.12 : 0.055, speed: Math.max(0.5, (way.long + 1) / ROUND) } })
  const rail = ways.way('rail'), way = journey(rail.dots), sets = [{ s: train(kit, root, 'malar', 4, { to: ['Stockholm C', 'Hallsberg'] }), v: 1.7 }, { s: train(kit, root, 'bergslagen', 2), v: 1.4 }, { s: train(kit, root, 'sj', 4), v: 1.9 }], GAP = 0.48
  let stop = 0, best = 9; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x - STATION[0] - 0.4, p.z - STATION[1]); if (d < best) { best = d; stop = (i / (rail.dots.length - 1)) * way.long } })
  every((t) => {
    for (const { way, g, from, size, axle, speed } of cars) { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, 0.08, 0.012, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    // One after the other, and each of them waits at the station for a moment.
    const REST = 6, long = (j: number) => (way.long - sets[j].s.length * GAP) / sets[j].v + REST, starts = [0, long(0) + 4, long(0) + long(1) + 8], all = starts[2] + long(2) + 4, k = (t + 9) % all
    sets.forEach(({ s: set, v }, j) => { const len = set.length * GAP, far = way.long - len, at = Math.min(far - 1, Math.max(1, (j % 2 ? way.long - stop : stop) - len / 2)), q = k - starts[j], h = at / v, s0 = q < h ? at * Math.sin((Math.max(0, Math.min(1, q / h)) * Math.PI) / 2) : q < h + REST ? at : at + (far - at) * (1 - Math.cos((Math.min(1, (q - h - REST) / ((far - at) / v)) * Math.PI) / 2)), s = j % 2 ? far - s0 : s0
      set.forEach((c, i) => { way.put(c, s + GAP / 2 + (set.length - 1 - i) * GAP, 0, 0.036, 0.13); c.visible = q >= 0 && q < long(j) }) })
  })
}

const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
/** Down one side of a street and back on the other. */
function both(name: string, south: number, north: number): P2[] { const d = ways.way(name).dots.filter((p, i) => p.z < south && p.z > north && i % 5 === 0), side = (s: number) => d.map((p): P2 => [p.x - p.dz * s * 0.075, p.z + p.dx * s * 0.075]); return [...side(1), ...side(-1).reverse()] }
// [where, whose show wants the place, how fast, how many]
const WALKS: [P2[], keyof typeof busy, number, number][] = [
  [both('drott', 4.35, -2.7), 'bank', 0.0085, 15],
  [[[-4.5, 2.12], [-3.5, 2.06], [-3.05, 2.12], [-3.02, 2.52], [-3.5, 2.58], [-4.5, 2.52]], 'square', 0.018, 6],
  [[[3.4, 1.42], [4.4, 1.6], [5.4, 1.5], [6.1, 1.08], [6.12, 1.24], [5.4, 1.66], [4.4, 1.76], [3.4, 1.58]], 'park', 0.018, 5], [[[3.4, 0.2], [4.3, 0.3], [5.2, 0.32], [5.2, 0.46], [4.3, 0.44], [3.4, 0.34]], 'park', 0.02, 3],
]
const walked = WALKS.map(([pts]) => loop(pts).getSpacedPoints(160)), strolls = (x: number, z: number, r: number) => walked.some((c) => c.some((p) => Math.hypot(p.x - x, p.z - z) < r))
function people({ kit, root, every }: Env, ground: Ground) {
  const v = new T.Vector3(), w = new T.Vector3(), out = WALKS.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const d = local(kit, root, i + j * 3), arms = [-1, 1].map((s) => limb(kit, d, coat(i + j * 3), s)); return { d, arms, c, whose, speed, from: (i + 0.5 * dice(i, j + 3)) / n, i } }) })
  const old = ways.way('drott').dots, floor = (x: number, z: number) => { let y = Math.max(ground(x, z), G + 0.011); for (const p of old) if (p.open && Math.hypot(p.x - x, p.z - z) < 0.2) y = Math.max(y, p.y + 0.02); return y }
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.38); d.position.set(v.x, floor(v.x, v.z) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
}

// The town around the finds: low houses in a grid behind the fortress, a harbour with timber, a railway that dives under everything, and a gale that nobody mentions because it is Tuesday.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { cyclist } from '@/locations/sweden/vastmanland/models'
import { busSign } from '../../busstops'
import { doll, flag, home, limb, rowboat, show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { lighthouse } from '../models'
import { CHURCH, G, R, SQUARE, SURF, WIND, bare, height, kept, ways, wet, type Ground } from './land'
import { SLATE, WHITE, bloom, church, combed, grand, sanatorium, shop, society, spring, van, warmBath } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { park: 0, tubs: 0, surf: 0, pit: 0 }
/** Turned by this much, what points along +x points where the wind blows. */
export const LEE = Math.atan2(-WIND[1], WIND[0])

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.02), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.02)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#c3b9a8', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#4c5a55', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#4c5a55', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.5 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, 0, p.z); g.rotation.y = turn; kit.box(g, '#c9c0b0', 0.08, p.y - 0.06, w.half * 1.6) } }) }
}
/** Where the trains leave the daylight: a mouth of concrete with grass on top. It opens towards `turn` (+x). */
function mouth(kit: Kit, root: T.Object3D, x: number, y: number, z: number, turn: number) { const g = kit.group(root, x, y, z); g.rotation.y = turn; kit.box(g, '#17151c', 0.86, 0.29, 0.27, -0.45, 0, 0); for (const s of [-1, 1]) { kit.box(g, '#b9b2a8', 0.95, 0.33, 0.07, -0.42, -0.02, s * 0.17); kit.cut(g, '#a9a298', [[0, 0], [0.6, 0], [0.6, 0.06], [0, 0.33]], 0.05, 0.04, -0.02, s * 0.2) } kit.box(g, '#b9b2a8', 0.95, 0.06, 0.42, -0.42, 0.29, 0); kit.box(g, '#cfc8bc', 0.05, 0.1, 0.48, 0.06, 0.29, 0); kit.box(g, '#98b45e', 0.84, 0.03, 0.4, -0.45, 0.35, 0); return g }

const WALLS = ['#f6ecd0', '#efd9a0', '#f8f5ea', '#e9c9a4', '#d9e0dc', '#f3e7c8', '#e6b98c', '#cfdcd2', '#fbf8ee', '#ecd3b8'], WOOD = ['#fbfaf5', '#f3e3b4', '#fbfaf5', '#dce6e2', '#9b3a2c', '#fbfaf5', '#f0d9a8', '#c9d8d6', '#a63c2c', '#f7efe0']
const COATS = ['#c8503c', '#3f6f9a', '#e9b63e', '#4f7d62', '#7d5a86', '#2f8f8a', '#39506e', '#e07a3a', '#5d6b74'], HAIR = ['#5a3f2a', '#c9a25a', '#2f2a2a', '#8a5a3a', '#d8c49a', '#8d8a86']
export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  { const a = ways.way('rail').dots.at(-1)!, b = ways.way('south').dots[0]; mouth(kit, root, a.x - a.dx * 0.75, a.y - 0.005, a.z - a.dz * 0.75, Math.atan2(a.dz, -a.dx)); mouth(kit, root, b.x + b.dx * 0.75, b.y - 0.005, b.z + b.dz * 0.75, Math.atan2(-b.dz, b.dx)) }
  // The square, the park with its two fine houses, and the church.
  kit.box(root, '#cbbfae', 1.5, 0.042, 1, SQUARE[0], G - 0.03, SQUARE[1]); for (let i = 0; i < 6; i++) kit.box(root, '#b8ab98', 0.014, 0.004, 0.98, SQUARE[0] - 0.62 + i * 0.25, G + 0.012, SQUARE[1])
  put(church(kit, root), CHURCH, 0, 1.05); put(grand(kit, root, '#f0dcae', 1.1, 0.5), [SQUARE[0], -4.95]); put(society(kit, root), [-3.3, -0.4], 0, 0.98); put(warmBath(kit, root), [0.35, -0.42]); put(sanatorium(kit, root), [10.65, 2.1], 0.12, 1, ground(10.65, 2.1) - 0.01)
  for (let i = 0; i < 7; i++) { const x = SQUARE[0] - 0.55 + i * 0.19, z = SQUARE[1] + 0.2 * (i % 2) - 0.05; for (const s of [-1, 1]) kit.rod(root, WHITE, [x + s * 0.05, G, z], [x + s * 0.05, G + 0.14, z], 0.006); kit.box(root, '#a07850', 0.13, 0.05, 0.08, x, G + 0.02, z); const a = kit.box(root, ['#c8503c', '#f2c230', '#3f7fa8', '#4f8a62'][i % 4], 0.16, 0.012, 0.13, x, G + 0.14, z); a.rotation.x = 0.2 }

  const homes: [number, number, number][] = [[10.65, 2.1, 0.95]]; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (ways.near(x + (u * w) / 2, z + (v * d) / 2).d < 0.05 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.12) return true; return false }
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.14 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  // ---------- the grid: straight streets, drawn up after the last fire ----------
  const row = (x0: number, x1: number, z: number, d = 0.3, tall = 1) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.42 + 0.2 * dice(nr, 1)), c = x + w / 2, hs = [ground(c - w / 2, z), ground(c + w / 2, z), ground(c, z - d / 2), ground(c, z + d / 2)], y = Math.min(...hs); if (!kept(c, z, 0.16) && !crossed(c, z, w, d) && Math.max(...hs) - y < 0.13 && homes.every(([a, b, r]) => Math.hypot(c - a, z - b) > r + 0.22)) { put(shop(kit, root, WALLS[(nr * 7) % 10], w - 0.03, (0.27 + 0.14 * dice(nr, 2)) * tall, d, nr), [c, z], 0, 1, y - 0.008); homes.push([c, z, Math.max(w, d) / 2 + 0.03]) } nr++; x += w } }
  for (let i = 0; i < 10; i++) { const z = -1.85 - i * 0.58; row(-4.7, -2.15, z); row(-1.45, 1.45, z, 0.3, 1.1); row(1.75, 3.9, z, 0.3, 1.05); row(4.2, 5.9, z, 0.28, 0.95) }
  row(-2.2, -0.9, -0.55, 0.28, 0.9); row(1.45, 3.4, -0.75, 0.28, 0.9); row(-7.4, -5.2, -2.1, 0.28, 0.95)

  const cabin = (x: number, z: number, turn: number, i: number, y = G, w = 0.23, d = 0.29) => { const c = WOOD[i % 10], red = c[1] === '9' || c[1] === 'a'; home(kit, root, red ? 'falu' : 'bohus', x, z, { w, d, h: 0.16 + 0.06 * dice(i, 4), y: y - 0.012, turn, i, chimney: i % 2 === 0, wall: c }); homes.push([x, z, 0.29]) }
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'flats' ? 0.36 : 0.42; if (!free(u, v, r)) continue; const hs = [ground(u - 0.15, v), ground(u + 0.15, v), ground(u, v - 0.15), ground(u, v + 0.15)], y = Math.min(...hs); if (Math.max(...hs) - y > 0.15) continue; k++
    if (kind === 'wood') cabin(u, v, 0.12 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0), i + seed, y)
    else if (kind === 'flats') { homes.push([u, v, r]); kit.block(root, ['#f3e7c8', '#e6b98c', '#e6e3da', '#d9e0dc'][(i + seed) % 4], 0.6, 0.32 + 0.2 * dice(i, seed), 0.27, u, v, { y: y - 0.015, turn: dice(i, seed) > 0.5 ? 0 : 0.5, roof: '#8a8580' }) }
    else { homes.push([u, v, r]); const g = kit.group(root, u, y - 0.015, v); g.rotation.y = dice(i, seed) > 0.5 ? 0 : 0.4; const c = ['#c9d2d2', '#8fa6ae', '#e3ddd0'][(i + seed) % 3]; kit.box(g, c, 0.72, 0.2, 0.38); kit.box(g, '#8d9498', 0.75, 0.025, 0.41, 0, 0.2, 0); for (const q of [-0.2, 0.05]) kit.box(g, '#5d676d', 0.15, 0.12, 0.014, q, 0, 0.19); kit.box(g, kit.window, 0.12, 0.06, 0.014, 0.26, 0.1, 0.19) } } }
  // South of the centre: villas among gardens, all the way to Apelviken.
  cluster(5.2, 0.5, 9, 1.2, 1); cluster(5, 2.3, 6, 0.9, 2); cluster(7.6, -1.1, 6, 0.9, 3); cluster(8.3, 2, 3, 0.6, 4); cluster(9.9, -1.6, 8, 1.1, 5); cluster(7.9, -4.6, 9, 1.3, 6); cluster(5.9, -6.9, 7, 1.1, 7); cluster(9.9, -6.2, 7, 1.1, 8); cluster(14.3, -3.6, 7, 1.3, 9); cluster(12.9, -4.6, 5, 0.9, 10); cluster(15.3, -0.9, 4, 0.8, 11); cluster(2.6, 1.9, 0, 0.6, 12)
  cluster(1.2, -8.6, 9, 1.4, 13); cluster(-2, -8.6, 6, 1, 14); cluster(6.6, -8.9, 6, 1.1, 15, 'flats'); cluster(1, -12.3, 11, 1.7, 16); cluster(4.6, -12.3, 9, 1.4, 17); cluster(-3.4, -12, 8, 1.3, 18, 'flats'); cluster(7.6, -11.3, 6, 1.1, 19); cluster(9.4, -14, 5, 1, 20); cluster(-5.9, -10.6, 7, 1.2, 21, 'work'); cluster(-6.5, -7.1, 7, 1.1, 22); cluster(-10.4, -13, 5, 1.2, 23)
  // The north: where the harbour works, and the first Varberg once lay.
  cluster(-8.8, -9.7, 5, 1, 24, 'work'); cluster(-12.9, -9.6, 6, 1.2, 25, 'work'); cluster(-10, -6.6, 5, 0.9, 26); cluster(-13.6, -4.6, 5, 0.9, 27, 'work'); cluster(-14.9, -5.4, 4, 0.8, 28); cluster(-13.6, -0.6, 4, 0.8, 29); cluster(-13.4, 3.9, 6, 1, 30); cluster(-12.8, 6.6, 6, 1, 31); cluster(-10.8, 9.2, 5, 0.9, 32)
  harbour(kit, root, every, ground)
  { const l = kit.group(root, 10.15, ground(10.15, 5.45), 5.45); l.scale.setScalar(0.8); lighthouse(kit, l) }
  // The station: yellow, with the tracks behind, and a clock that is right now that the trains are.
  { const g = put(carries(kit.group(root), 'gothenburg'), [-7.88, -3.8], 0.32, 1, ground(-7.88, -3.8) - 0.01); kit.box(g, '#efcf86', 0.9, 0.3, 0.26); for (const a of [0, Math.PI]) { const q = kit.group(g); q.rotation.y = a; for (let i = 0; i < 6; i++) for (const y of [0.05, 0.18]) kit.box(q, i === 2 && y < 0.1 ? '#7a4a34' : kit.window, 0.055, 0.085, 0.014, -0.36 + i * 0.145, y, 0.13) } const r = kit.cut(g, SLATE, [[-0.16, 0], [0.16, 0], [0, 0.13]], 0.95, 0, 0.3, 0); r.rotation.y = Math.PI / 2; homes.push([-7.88, -3.8, 0.5]); busSign(kit, root, 'halland', ['Varberg station'], 0.34, -6.6, ground(-6.6, -3.1), -3.1) }

  // ---------- what grows, as far as the wind allows ----------
  homes.push([CHURCH[0], CHURCH[1], 0.75], [SQUARE[0], -4.95, 0.7], [SQUARE[0] + 0.62, SQUARE[1] + 0.35, 0.4], [-3.3, -0.4, 0.75], [0.35, -0.42, 0.85])
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.7, from = 0.42) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || bare(u, v, 0.12) || wet(u, v) < 0.24 || ways.near(u, v).d < 0.12 || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.12) || !room(u, v, 0.26)) continue; planted.push([u, v]); const h = from + 0.26 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (dice(i, seed + 5) < mix) spring(kit, root, u, v, h, y, i + seed); else combed(kit, root, u, v, h * 0.85, y, i) } }
  for (const [name, from, to] of [['strand', 5, 14], ['kung', 0, 8], ['birger', 4, 12], ['ring', 2, 9], ['vast', 9, 24], ['oster', 2, 16]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 6) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.12), z = p.z + p.dx * s * (w.half + 0.12); if (p.open || bare(x, z, 0.02) || ways.near(x, z).d < 0.06 || wet(x, z) < 0.2 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.1) || !room(x, z, 0.3)) continue; planted.push([x, z]); spring(kit, root, x, z, 0.36 + 0.1 * dice(i, s), ground(x, z) - 0.01, i * 2 + s) } }
  // Påskberget, the hill that a whole town goes for walks on; the parks; and thorn and pine by the sea.
  wood(5.8, -7.6, 1.9, 90, 1, 0.8, 0.46); wood(-3.4, -1.2, 1.6, 24, 2, 1); wood(1.9, -0.2, 1.2, 20, 3, 1); wood(4.4, 1.8, 1.5, 26, 4, 0.7, 0.36); wood(8.6, 3, 1.4, 34, 5, 0.1, 0.36); wood(10.6, 3.2, 1.4, 26, 6, 0.1, 0.36); wood(-13.2, 5, 2.4, 40, 7, 0.1, 0.32); wood(-10.5, 10, 2.4, 44, 8, 0.1, 0.3); wood(0, 0, R, 900, 9, 0.75, 0.38)
  wood(12, -13, 4, 90, 10, 0.5); wood(-13, -11, 4, 80, 11, 0.6); wood(2, -15.6, 4, 60, 12, 0.6); wood(14.8, -6, 2.4, 40, 13, 0.6)
  // April: yellow bushes, and daffodils in every place where the town council could reach.
  for (let i = 0; i < 90; i++) { const [a, b] = homes[(i * 7) % homes.length], x = a + 0.36 * Math.cos(i * 2.4), z = b + 0.36 * Math.sin(i * 2.4); if (kept(x, z, 0.05) || ways.near(x, z).d < 0.06 || wet(x, z) < 0.2 || homes.some(([e, f, c]) => Math.hypot(x - e, z - f) < c - 0.02) || Math.hypot(x, z) > R - 0.6) continue; bloom(kit, root, x, z, ground(x, z), i) }
  for (const [x0, x1, z] of [[-2.35, -0.75, -0.2], [1.3, 3.1, -0.3], [-4.9, -4.2, 0.0]]) for (let x = x0; x < x1; x += 0.055) { const v = z + 0.05 * Math.sin(x * 9); if (ways.near(x, v).d < 0.04) continue; kit.rod(root, '#6f9a45', [x, G, v], [x - 0.012, G + 0.05, v - 0.015], 0.004); kit.ball(root, dice(x, 1) > 0.3 ? '#f6d32e' : '#fdf7dc', 0.014, x - 0.012, G + 0.055, v - 0.015) }

  // Smoke that lies flat, as smoke does here.
  const pots = homes.filter((_, i) => i % 13 === 2).slice(0, 16).map(([x, z], i) => ({ x, z, i, y: ground(x, z) + 0.42, puffs: [0, 1].map(() => { const q = kit.live(root); kit.ball(q, '#eef0ee', 0.045, 0, 0, 0, 0.035); return q }) })); every((t) => pots.forEach(({ x, z, i, y, puffs }) => puffs.forEach((q, k) => { const u = (t * 0.45 + k / 2 + dice(i, 71)) % 1; q.position.set(x + WIND[0] * 0.75 * u, y + 0.1 * u, z + WIND[1] * 0.75 * u); show(q, Math.min(1, u * 6) * (1 - u), 0.6 + 1.1 * u) })))
  traffic({ kit, root, every }); people({ kit, root, every }, ground); weather({ kit, root, every }, ground)
  return { homes }
}

/** The harbour: timber for the world, boats that are glad of the breakwater, and gulls that own the place. */
function harbour(kit: Kit, root: T.Object3D, every: World3D['every'], ground: Ground) {
  // Rows of sawn timber and logs on the quay.
  for (const [x, z, a, k] of [[-9.4, 0.2, 0.05, 0], [-9.3, 0.62, 0.05, 1], [-9.15, 1.05, 0.05, 0], [-9.75, -0.4, 0.1, 1], [-10.9, -1.2, 0.2, 0], [-11.4, -0.4, 0.2, 1], [-11.3, 0.1, 0.2, 0], [-10.2, -2.6, 0.1, 1]] as const) { if (wet(x, z) < 0.25 || ways.near(x, z).d < 0.2) continue; const g = kit.group(root, x, ground(x, z) - 0.01, z); g.rotation.y = a; if (k) for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const l = kit.disk(g, '#a5794f', 0.034, 0.56, -0.28, 0.034 + r * 0.058, (i - (5 - r) / 2) * 0.068, 0.034, 7); l.rotation.z = -Math.PI / 2 } else for (let i = 0; i < 3; i++) for (let r = 0; r < 2; r++) { kit.box(g, ['#e3bf86', '#dcb377', '#ead09c'][(i + r) % 3], 0.17, 0.09, 0.3, (i - 1) * 0.2, r * 0.1, 0); kit.box(g, '#8f6f4c', 0.17, 0.01, 0.3, (i - 1) * 0.2, r * 0.1 + 0.09, 0) } }
  // A ship that is loading, and the crane that does it.
  { const s = kit.live(root, -9.75, 0, 2.55); s.rotation.y = 0.35; s.name = 'vehicle ship'; kit.area(s, '#2f5f7a', [[-0.75, -0.17], [0.6, -0.17], [0.86, 0], [0.6, 0.17], [-0.75, 0.17]], { y: -0.1, h: 0.24, soft: false }); kit.area(s, '#b8432f', [[-0.76, -0.175], [0.6, -0.175], [0.87, 0], [0.6, 0.175], [-0.76, 0.175]], { y: -0.1, h: 0.12, soft: false }); kit.box(s, WHITE, 0.2, 0.26, 0.28, -0.6, 0.14, 0); kit.box(s, kit.window, 0.205, 0.05, 0.26, -0.6, 0.31, 0); kit.box(s, '#e9b63e', 0.07, 0.1, 0.07, -0.68, 0.4, 0); for (let i = 0; i < 4; i++) kit.box(s, i % 2 ? '#e3bf86' : '#dcb377', 0.2, 0.09, 0.26, -0.34 + i * 0.22, 0.14, 0); every((t) => { s.position.y = 0.012 * Math.sin(t * 1.1); s.rotation.x = 0.03 * Math.sin(t * 0.9) }) }
  // The two breakwaters. Without them there would be no harbour, only an opinion.
  const mole = (pts: P2[], lamp: string) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z))), n = Math.round(c.getLength() / 0.13); for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n); for (let k = 0; k < 3; k++) { const b = kit.mesh(root, new T.DodecahedronGeometry(0.1 + 0.05 * dice(i, k), 0), ['#9c9088', '#ab9f96', '#8b807a'][(i + k) % 3], p.x + 0.12 * (dice(i, k + 3) - 0.5), -0.02 + 0.03 * k, p.z + 0.14 * (k - 1)); b.rotation.set(i, k, i * 2) } kit.box(root, '#cfc8ba', 0.15, 0.05, 0.13, p.x, 0.12, p.z) } const e = pts.at(-1)!, l = kit.group(root, e[0], 0.15, e[1]); kit.disk(l, WHITE, 0.055, 0.12, 0, 0, 0, 0.05, 10); kit.disk(l, lamp, 0.05, 0.14, 0, 0.12, 0, 0.045, 10); kit.disk(l, WHITE, 0.065, 0.014, 0, 0.26, 0, 0.065, 10); kit.disk(l, kit.glow('#ffe08a', '#dff0f2'), 0.03, 0.045, 0, 0.274, 0, 0.03, 8); kit.cone(l, lamp, 0.05, 0.045, 0, 0.32, 0, 10); kit.halo(l, '#ffd070', 0.8, 0, 0.3, 0, { strength: 0.8 }) }
  mole([[-4.95, 3.7], [-5.6, 4.5], [-6.0, 5.1]], '#3f8a5f'); mole([[-7.6, 6.95], [-7.1, 6.2], [-6.95, 5.75]], '#c8402f')
  // Small boats at their piers, nodding.
  const pier = (a: P2, b: P2, n: number, seed: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = kit.group(root, (a[0] + b[0]) / 2, 0.05, (a[1] + b[1]) / 2), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; g.rotation.y = Math.atan2(-uz, ux); kit.box(g, '#b08d68', l, 0.022, 0.07); for (let i = 0; i < 5; i++) kit.disk(g, '#6d5846', 0.014, 0.13, -l / 2 + 0.04 + (i * (l - 0.08)) / 4, -0.11, 0, 0.014, 6)
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { if (dice(i, seed + s) < 0.25) continue; const k = 0.25 + (i * (l - 0.35)) / Math.max(1, n - 1), x = a[0] + ux * k - uz * s * 0.23, z = a[1] + uz * k + ux * s * 0.23; if (wet(x, z) > -0.2) continue; const b = kit.live(root, x, 0.012, z), sail = dice(i, seed + 4) > 0.5; b.rotation.y = Math.atan2(-ux * -s, -uz * s); if (sail) { kit.boat(b, 0, 0, { color: ['#fbfbf8', '#2f5f8a', '#fbfbf8', '#b8432f'][(i + seed) % 4], len: 0.34, cabin: '#f3efe4' }); kit.rod(b, '#d9dcdc', [0.02, 0.06, 0], [0.02, 0.56, 0], 0.006); kit.rod(b, '#d9dcdc', [0.02, 0.13, 0], [-0.13, 0.13, 0], 0.005); kit.ball(b, '#3f6f9a', 0.06, -0.05, 0.14, 0, 0.012, 0.012) } else rowboat(kit, b, ['#e9dfca', '#4f8a8a', '#c8503c'][i % 3], 0.3); every((t) => { b.rotation.x = 0.07 * Math.sin(t * 2.1 + i * 2 + seed); b.position.y = 0.012 + 0.008 * Math.sin(t * 2.6 + i) }) } }
  pier([-8.45, -1.95], [-8.1, -0.3], 5, 1); pier([-7.5, -1.6], [-7.15, 0.15], 5, 2); pier([-6.55, -1.25], [-6.3, 0.35], 5, 3)
  // Red sheds for the fishermen, and the house of the harbour master.
  for (const [x, z, a] of [[-6.5, -1.75, 0.3], [-7.07, -2.22, 0.3], [-7.72, -2.44, 0.3]] as const) if (ways.near(x, z).d > 0.18 && wet(x, z) > 0.2) home(kit, root, 'falu', x, z, { w: 0.24, d: 0.3, h: 0.15, y: ground(x, z) - 0.012, turn: a, i: 1 })
  for (const [x, z, i] of [[-8.75, 1.1, 0], [-8.8, 0.7, 1], [-8.85, 0.3, 2]] as const) if (wet(x, z) > 0.12) kit.disk(root, ['#c8503c', '#e9b63e', '#3f7fa8'][i], 0.05, 0.09, x, ground(x, z), z, 0.05, 10)
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
export function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['vast'], '#d8432f', 3], [['vast'], 'bus 652 Falkenberg', 24], [['vast'], '#f1ede2', 45], [['-vast'], '#3f7fc0', 12], [['-vast'], '#e9b63e', 33], [['-vast'], '#d9dcdf', 55], [['oster'], '#5a7f9a', 8], [['oster'], '#f1ede2', 39], [['-oster'], '#c8402f', 20], [['-oster'], 'bus 615 Åsa', 52], [['varna'], '#4f8a6a', 14], [['-varna'], '#2f4a66', 40], [['getter'], '#e88a4a', 10], [['-getter'], '#f1ede2', 35], [['strand'], 'bus 1 Träslövsläge', 5], [['strand'], '#5f6b74', 37], [['-strand'], '#8a2f3a', 22], [['ring'], '#3f78b5', 27], [['-ring'], '#f1ede2', 49], [['tradl'], '#e0a03a', 16], [['-tradl'], '#d9dcdf', 43], [['birger'], '#4f8a8a', 31], [['-birger'], 'bus 616 Veddige', 57], [['kung'], '#b8432f', 11], [['apel'], 'van0', 19], [['-apel'], 'van1', 47]]
const RIDES: [string[], number][] = [[['strand'], 14], [['-strand'], 41], [['kung'], 30], [['-ring'], 9], [['apel'], 33]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 66, cars = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    // Blue, as in the photo from the bus station here at https://www.hallandstrafiken.se/
    if (what.startsWith('bus')) { g = kit.live(root); bus(kit, g, 'halland', { len: 0.46, h: 0.15, w: 0.12, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 } else if (what.startsWith('van')) { g = kit.live(root); van(kit, g, ['#ef7f5a', '#58b7c4'][+what[3]], +what[3]); g.name = 'vehicle van'; size = 0.6; axle = 0.08 } else g = kit.car(root, what)
    return { way, g, from, size, axle, speed: Math.max(0.5, (way.long + 1) / ROUND), side: 0.056 } })
  const bikes = RIDES.map(([names, from], i) => { const way = journey(route(...names)), g = cyclist(kit, root, COATS[(i * 4) % 9], { cap: ['#e9e4d8', '#c8402f', '#2f4a66', '#e9b63e'][i % 4], legs: '#3a4660' }); return { way, g, from, i } })
  const sets = [{ s: turns(kit, root, every, 4, [['vy', 'gothenburg'], 'oresund']), way: journey(ways.way('rail').dots), back: false, from: 0 }, { s: train(kit, root, 'vast', 3), way: journey([...ways.way('rail').dots].reverse()), back: true, from: 26 }, { s: turns(kit, root, every, 4, ['oresund', ['vy', 'gothenburg']]), way: journey(ways.way('south').dots), back: true, from: 12 }, { s: train(kit, root, 'vast', 3), way: journey([...ways.way('south').dots].reverse()), back: false, from: 38 }], GAP = 0.47, HIDE = 0.4
  every((t) => {
    for (const { way, g, from, size, axle, speed, side } of cars) { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, side, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    for (const { way, g, from, i } of bikes) { const s = ((t * 0.42 + from * 1.3) % (way.long + 2)); g.visible = s < way.long; if (g.visible) { way.put(g, s, 0.088, 0.004, 0.03); g.pedal(s * 26 + i); g.scale.setScalar(Math.max(0.001, 0.46 * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    // Out of the ground or into it. At the rim they come from the country outside.
    for (const { s: set, way, back, from } of sets) { const head = ((t + from) % 52) * 1.35 - 0.2; set.forEach((c, i) => { const s = head - i * GAP, a = back ? HIDE : 0.24, b = way.long - (back ? 0.24 : HIDE); c.visible = s > a && s < b; if (!c.visible) return; way.put(c, s, 0, 0.022, 0.13); c.scale.setScalar(Math.max(0.001, back ? ramp(way.long - s, 0.22, 0.6) : ramp(s, 0.22, 0.6))) }) }
  })
}

function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  // [where, whose show wants the place, how fast, how many]
  const walks: [P2[], keyof typeof busy, number, number][] = [[[[-4.6, 1.45], [-2.6, 1.6], [0, 1.6], [2.4, 1.5], [2.4, 1.62], [0, 1.72], [-2.6, 1.72], [-4.6, 1.57]], 'park', 0.012, 6], [[[5.0, 3.35], [6.3, 3.15], [7.2, 2.3], [7.3, 2.2], [6.4, 3.02], [5.0, 3.22]], 'tubs', 0.018, 3], [[[0.1, -4.35], [0.7, -4.42], [1.35, -4.35], [1.35, -4.45], [0.7, -4.52], [0.1, -4.45]], 'park', 0.02, 4]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const q = i + j * 3, coat = COATS[(q * 2) % 9], d = doll(kit, root, coat, { trousers: ['#3a4660', '#4a4247', '#5a5148'][q % 3], hair: HAIR[q % 6] }), arms = [-1, 1].map((s) => limb(kit, d, coat, s)); d.rotation.order = 'YXZ'; const scarf = kit.live(d, 0, 0.33, 0); kit.box(scarf, ['#e9b63e', '#c8503c', '#f8f5ea'][q % 3], 0.22, 0.045, 0.02, 0.13, 0, 0); kit.disk(d, ['#e9b63e', '#c8503c', '#f8f5ea'][q % 3], 0.085, 0.05, 0, 0.305, 0.004, 0.078, 12); return { d, arms, c, whose, scarf, speed: speed * (0.9 + 0.2 * dice(i, j)), from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, scarf, speed, from, i }) => {
    const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.4); d.position.set(v.x, ground(v.x, v.z) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z)
    // Against the wind they bend forwards. With it they are carried.
    const into = -(w.x * WIND[0] + w.z * WIND[1]) / Math.hypot(...WIND); d.rotation.x = 0.3 * into + 0.05 * Math.sin(t * 3 + i); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))); scarf.rotation.set(0, LEE - d.rotation.y, 0.12 * Math.sin(t * 13 + i))
  }))
  // Gulls that fly south as fast as they can, and get nowhere. They seem to like it.
  const gulls = Array.from({ length: 9 }, (_, i) => ({ g: kit.gull(root, 0, 0, 0, 0.5), x: [-5.4, -7.3, -3.2, 1.6, 3.9, 6.6, 9.2, 12.4, -8.9][i], z: [3.9, 1.2, 6.3, 6.2, 5.3, 4.9, 6.6, 3.4, 5.3][i], i }))
  every((t) => gulls.forEach(({ g, x, z, i }) => { const push = 0.35 * Math.sin(t * 0.5 + i * 2) + 0.12 * Math.sin(t * 1.7 + i); g.position.set(x - WIND[0] * push, 0.95 + 0.25 * dice(i, 4) + 0.1 * Math.sin(t * 1.1 + i), z - WIND[1] * push); g.rotation.set(0.12 * Math.sin(t * 1.3 + i), LEE + Math.PI, 0); g.flap(t * (2 + 5 * Math.max(0, Math.sin(t * 0.4 + i))) + i) }))
}

/** The gale: seas that break on their way in, spray over everything that stands in the way, and flags as stiff as boards. */
function weather({ kit, root, every }: Env, ground: Ground) {
  const foam = new T.MeshStandardMaterial({ color: '#f4fbfb', roughness: 0.6 }), slope = new T.MeshStandardMaterial({ color: '#4f93a4', roughness: 0.35 }), froth = new T.MeshStandardMaterial({ color: '#cfe6e6', roughness: 0.8 }), L = Math.hypot(...WIND), ux = WIND[0] / L, uz = WIND[1] / L, turn = Math.atan2(-ux, -uz) // the crest lies across the wind
  const seas: { g: T.Object3D; x: number; z: number; run: number; from: number; i: number; near: boolean }[] = []
  for (let i = 0; i < 420 && seas.length < 46; i++) { const a = dice(i, 1) * Math.PI, r = 5 + 11 * Math.sqrt(dice(i, 2)), x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.hypot(x, z) > R - 0.6 || x < -5.2 && z < 5.5) continue; const w0 = 0.32 + 0.4 * dice(i, 3); let run = 0; while (run < 3.4 && [-1, 0, 1].every((s) => { const u = x + ux * (run + 0.1) - uz * s * w0, v = z + uz * (run + 0.1) + ux * s * w0; return !(v < 6.3 && u < -4.3) && height(u, v) < 0 && wet(u, v) < -0.14 && Math.hypot(u, v) < R - 0.35 })) run += 0.1; if (run < 1.1 || seas.some((q) => Math.hypot(q.x - x, q.z - z) < 0.75)) continue
    // A slope of lighter water, the white edge on top of it, and what it leaves behind.
    const g = kit.live(root), N = 9, arc = (k: number) => 0.16 * (k * k) * w0 * 2.2; g.rotation.y = turn; kit.ball(g, slope, w0 * 1.05, 0, -0.012, 0.03, 0.05, 0.12)
    kit.area(g, foam, [...Array.from({ length: N }, (_, k): P2 => { const u = (k / (N - 1)) * 2 - 1; return [u * w0, arc(u) - 0.05] }), ...Array.from({ length: N }, (_, k): P2 => { const u = 1 - (k / (N - 1)) * 2; return [u * w0 * 0.96, arc(u) - 0.05 + (1 - u * u) * (0.045 + 0.06 * dice(i, k + 9)) + 0.004] })], { y: 0.022, h: 0.016, soft: false })
    for (let k = 0; k < 5; k++) { const u = (k - 2) * 0.36 + 0.1 * dice(i, k), q = kit.disk(g, froth, 0.035 + 0.05 * dice(k, i), 0.004, u * w0, 0.0, 0.13 + 0.1 * dice(i, k + 2), 0.03, 7); q.scale.z = 0.5 } seas.push({ g, x, z, run, from: dice(i, 5), i, near: Math.hypot(x - SURF[0], z - SURF[1] - 2) < 4 }) }
  every((t) => seas.forEach(({ g, x, z, run, from, i, near }) => { const k = (t * (0.62 + 0.12 * dice(i, 6)) / run + from) % 1; g.position.set(x + ux * run * k, 0.012 + 0.008 * Math.sin(k * 9), z + uz * run * k); const s = Math.min(1, k * 4) * (1 - ramp(k, 0.82, 1)) * (near ? 1 - busy.surf : 1); g.visible = s > 0.02; g.scale.set(0.5 + 0.5 * s, s * 1.3 + 0.01, 0.6 + 0.5 * s) }))
  // Where the seas hit something: the ends of the breakwaters, the bastions and Subbe.
  const hits = ([[-6.05, 5.35, 1], [-6.9, 5.95, 0.8], [-1.6, 5.85, 1], [0.7, 5.75, 0.9], [-3.7, 5.75, 0.8], [10.3, 6.3, 1], [9.1, 4.75, 0.7], [-7.4, 9.2, 0.7], [6.6, 3.95, 0.6]] as const).map(([x, z, s], i) => ({ x, z, s, i, drops: Array.from({ length: 20 }, (_, n) => { const q = kit.live(root); kit.ball(q, foam, 0.018 + 0.03 * dice(n, i) ** 2); q.traverse((o) => { o.castShadow = false }); return q }) }))
  every((t) => hits.forEach(({ x, z, s, i, drops }) => { const T0 = 3.1 + 0.4 * i, k = ((t + i * 1.7) % T0) / 1.25; drops.forEach((q, n) => { const u = k - 0.16 * dice(n, 3), a = (dice(n, 1) - 0.5) * 2, up = 0.5 + 0.7 * dice(n, 2); if (u <= 0 || u >= 1) { q.visible = false; return } q.position.set(x + (a * 0.3 * (0.4 + u) + ux * 0.5 * u) * s, 0.03 + 2.6 * up * s * u * (1 - u) * (1 - 0.4 * Math.abs(a)), z + (uz * 0.5 * u + 0.12 * (dice(n, 4) - 0.5)) * s); show(q, hold01(u), s) }) }))
  // Flags. The one on the fortress was new last week.
  const poles = ([[-1.72, G + 1.42, 3.3, 0.55], [SQUARE[0] + 0.62, G, SQUARE[1] + 0.35, 0.8], [-2.2, G, 0.0, 0.62], [-6.35, 0.95, 2.69, 0.3], [11.1, 0, 2.75, 0.5], [SURF[0] + 1.75, 0, SURF[1] - 1.2, 0.55]] as const).map(([x, y, z, h], i) => { const o = kit.group(root, x, y || ground(x, z), z); o.rotation.y = LEE; const f = flag(kit, o, 0, 0, 0, h) as unknown as T.Object3D | undefined; return { o, f, i } }); every((t) => poles.forEach(({ o, i }) => { o.rotation.y = LEE + 0.09 * Math.sin(t * 11 + i) }))
  // Washing, on its way to Småland.
  for (const [x, z] of [[5.6, 1.35], [8.15, 1.75], [-10.2, -6.15]] as const) if (!kept(x, z, 0.2)) { const y = ground(x, z), g = kit.group(root, x, y, z); g.rotation.y = LEE + Math.PI / 2; for (const s of [-1, 1]) kit.rod(g, '#8a6a52', [s * 0.3, 0, 0], [s * 0.3, 0.27, 0], 0.01); kit.rod(g, '#f2efe6', [-0.3, 0.26, 0], [0.3, 0.26, 0], 0.004); const c = [0, 1, 2, 3].map((i) => { const q = kit.live(g, -0.21 + i * 0.14, 0.26, 0); kit.box(q, ['#f8f5ea', '#e0503f', '#58b7c4', '#f2c230'][i], 0.1, 0.15, 0.008, 0, -0.15, 0); return q }); every((t) => c.forEach((q, i) => { q.rotation.x = -1.35 + 0.22 * Math.sin(t * 12 + i * 1.3) })) }
}
const hold01 = (u: number) => Math.min(1, u * 5) * Math.min(1, (1 - u) * 2.2)

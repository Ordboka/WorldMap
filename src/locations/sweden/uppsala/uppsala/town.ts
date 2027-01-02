// The town around the finds: straight streets east of the river, everybody who ever studied on the hill west of it, two gardens, trains, and a great many bicycles.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, flag, home, limb, show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { BOTANIC, CAROLINA, CASTLE, DOM, FLOGSTA, G, LINNE, MOUNDS, POOL, R, SQUARE, STATION, TRINITY, UNI, WEIR, facing, half, kept, river, ways, wet, wooded, type Ground } from './land'
import { CREAM, EBONY, SLATE, apeHouse, bicycle, carolina, gunilla, leafy, townhouse, trinity, university } from './models'

export type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { river: 0, dom: 0, street: 0, castle: 0 }
export const COATS = ['#c8503c', '#3f6fa3', '#d99a35', '#4c7d62', '#7d5a93', '#f0e6d2', '#39506e', '#c96f43'], HAIR = ['#6d4630', '#e2c069', '#2a2428', '#b06a3a', '#8a5a34'], SKIN = ['#f0c09a', '#e0a878', '#a8703f', '#f4cdb0']
/** Somebody in an autumn coat, most of them with a scarf. */
export const folk = (kit: Kit, p: T.Object3D, i: number) => { const d = doll(kit, p, COATS[i % 8], { trousers: ['#2f3a52', '#4a4247', '#37454a', '#6b5a48'][i % 4], hair: HAIR[(i * 3 + 1) % 5], skin: SKIN[i % 4] }); if (i % 3) kit.disk(d, ['#e9b63e', '#b8433a', '#f1ede2', '#3f7a5c'][(i * 5 + 1) % 4], 0.084, 0.045, 0, 0.325, 0.004, 0.077, 10); return d }

/** Sides, railings and piers along everything that is `open` on its way over something. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx), old = w.name === 'drott' || w.name === 'dombron'; for (const s of [-1, 1]) { const u = (p.x + n.x) / 2 - p.dz * s * (w.half + 0.05), v = (p.z + n.z) / 2 + p.dx * s * (w.half + 0.05); if (ways.near(u, v, (o) => o !== w && !!o.rail === !!w.rail).d < 0.08) continue; const g = kit.group(root, u, (p.y + n.y) / 2, v); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, w.rail ? '#7d8388' : '#c4b8a4', 0.106, 0.1, 0.03, 0, -0.085, 0); if (w.rail) continue; kit.box(g, old ? '#3f6b58' : '#4a5a66', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 2 === 0) kit.box(g, old ? '#3f6b58' : '#4a5a66', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.45 && p.y > 0.3 && wet(p.x, p.z) > -0.12 && ways.near(p.x, p.z, (o) => o !== w).d > 0.17) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#b9ad9b', 0.08, p.y + 0.02, w.half * 1.6) } }) }
}
/** The river above the weir, and where it falls. */
function water({ kit, root, every }: Env) {
  const line = river.getSpacedPoints(500).filter((p) => Math.hypot(p.x, p.z) < R - 0.02), top = line.filter((p) => p.z < WEIR), paint = kit.water('#3f7f8c', '#a9ccc6'), strip = (pts: T.Vector3[], high: (z: number) => number, more: number, c: string | T.Material) => { const pos: number[] = [], side = (i: number) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], p = pts[i], l = Math.hypot(b.x - a.x, b.z - a.z) || 1, w = half(p.z) + more, y = high(p.z); return [[p.x - ((b.z - a.z) / l) * w, y, p.z + ((b.x - a.x) / l) * w], [p.x + ((b.z - a.z) / l) * w, y, p.z - ((b.x - a.x) / l) * w]] }; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = side(i), [c, d] = side(i + 1); pos.push(...a, ...c, ...b, ...b, ...c, ...d) } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(root, g, c) }
  const m = strip([...top, new T.Vector3(1.885, 0, WEIR)], () => POOL, 0.09, paint); m.userData.water = true
  const x0 = 1.89; for (const [y, z] of [[POOL, WEIR + 0.02], [POOL * 0.66, WEIR + 0.12], [POOL * 0.33, WEIR + 0.22]]) kit.box(root, '#8f8678', half(WEIR) * 2 + 0.16, y, 0.12, x0, -0.01, z); strip([[WEIR - 0.02], [WEIR + 0.06], [WEIR + 0.14], [WEIR + 0.22], [WEIR + 0.3], [WEIR + 0.36]].map(([z]) => new T.Vector3(x0, 0, z)), (z) => Math.max(0.006, POOL * (1 - (z - WEIR) / 0.32) + 0.012), 0.06, '#d5e9e8')
  const foam = Array.from({ length: 16 }, (_, i) => { const q = kit.live(root); kit.ball(q, '#ffffff', 0.032 + 0.018 * dice(i, 1)); return { q, x: x0 + (dice(i, 2) - 0.5) * 0.52, i } }); every((t) => foam.forEach(({ q, x, i }) => { const k = (t * 0.7 + dice(i, 3)) % 1; q.position.set(x, k < 0.4 ? POOL * (1 - k / 0.4) + 0.015 : 0.012, WEIR + 0.02 + 0.8 * k); q.scale.setScalar((1 - k) * 1.1 + 0.05) }))
}

const WALLS = ['#e8c07a', '#d9967a', '#efdcb2', '#c98362', '#f3e6cc', '#dcae6c', '#e6b49a', '#cdb98f', '#e2a860', '#c9cdb8', '#efc98c', '#d8a68c']
interface Lot { x: number; z: number; a: number; w: number; d: number }
/** Do these two rectangles touch, or almost? */
const clash = (a: Lot, b: Lot) => { if (Math.hypot(a.x - b.x, a.z - b.z) > (a.w + a.d + b.w + b.d) / 2) return false; for (const t of [a.a, a.a + Math.PI / 2, b.a, b.a + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), reach = (q: Lot) => Math.abs(Math.cos(q.a) * c - Math.sin(q.a) * s) * q.w / 2 + Math.abs(Math.sin(q.a) * c + Math.cos(q.a) * s) * q.d / 2; if (Math.abs((a.x - b.x) * c + (a.z - b.z) * s) > reach(a) + reach(b) + 0.03) return false } return true }
export function town(env: Env, ground: Ground) {
  const { kit, root } = env; pave(kit, root, ways, ground); bridges(kit, root); water(env)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = ground(x, z) - 0.01) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, turn = 0, y = ground(x, z)) => { const q = kit.box(root, c, w, 0.03, d, x, y - 0.012, z); q.rotation.y = turn; return q }
  // ---------- on the hill ----------
  put(trinity(kit, root), TRINITY, facing(90)); put(carolina(kit, root), CAROLINA, Math.PI / 2 - 0.02); put(university(kit, root), UNI, facing(90) + Math.PI / 2 - 0.35)
  plaza('#cdbfa6', DOM[0] + 0.8, DOM[1] + 1.05, 0.95, 0.4, facing(90) + Math.PI / 2, G + 0.09); plaza('#cdbfa6', SQUARE[0], SQUARE[1], 0.95, 0.7, 0.02); plaza('#c9bda9', 3.35, -0.1, 0.8, 0.68, 0.1)
  { const g = put(gunilla(kit, root), [CASTLE[0] - 1.0, CASTLE[1] + 0.16]); g.rotation.y = 0.3 }
  // Fountain and market stalls on Stora torget.
  kit.disk(root, '#a99c8c', 0.09, 0.045, 3.6, G + 0.02, 0.29, 0.085, 16); kit.disk(root, kit.water('#4f8fa8', '#cfe6ea'), 0.075, 0.048, 3.6, G + 0.02, 0.29, 0.075, 16)
  for (const [i, [x, z]] of ([[3.0, 0.17], [3.02, -0.7], [4.0, -0.32]] as P2[]).entries()) { const g = kit.group(root, x, G + 0.02, z); g.rotation.y = 0.15 * i; kit.box(g, '#b98f5c', 0.17, 0.06, 0.08); for (let k = 0; k < 6; k++) kit.ball(g, [['#d8483a', '#8fae3a'], ['#e88a2a', '#e0a53a'], ['#7a3f7a', '#f0c94a']][i][k % 2], 0.015, -0.065 + k * 0.026, 0.07, (k % 2) * 0.03 - 0.012); for (const s of [-1, 1]) kit.rod(g, CREAM, [s * 0.08, 0, 0.03], [s * 0.08, 0.17, 0.03], 0.005); const r = kit.box(g, ['#b8433a', '#e9b63e', '#3f7a5c'][i], 0.2, 0.01, 0.13, 0, 0.165, 0); r.rotation.x = 0.2 }
  station(kit, root)
  linnaeus(env, ground); botanic(env, ground)
  // Gamla Uppsala, with the three mounds in a row and the old church behind them.
  { const [x, z] = MOUNDS, g = kit.group(root, x, ground(x, z) - 0.02, z); g.rotation.y = -0.45; for (const [i, u] of [-0.62, 0.05, 0.7].entries()) { kit.lathe(g, '#8fae4e', [[0.36, 0], [0.31, 0.09], [0.21, 0.2], [0.1, 0.265], [0, 0.28]], u, 0, 0.1 * (i % 2), 22); kit.lathe(g, '#a8bd5e', [[0.18, 0.225], [0.1, 0.268], [0, 0.284]], u, 0.002, 0.1 * (i % 2), 18) } const c = kit.group(g, 0.95, 0.01, -0.5); c.rotation.y = 0.8; kit.box(c, '#b3a090', 0.3, 0.17, 0.18); kit.cut(c, EBONY, [[-0.1, 0], [0.1, 0], [0, 0.13]], 0.31, 0, 0.17, 0).rotation.y = Math.PI / 2; kit.box(c, '#b3a090', 0.16, 0.24, 0.16, -0.05, 0, 0); kit.cone(c, EBONY, 0.12, 0.13, -0.05, 0.24, 0, 4).rotation.y = Math.PI / 4 }

  // ---------- houses, along the real streets ----------
  const lots: Lot[] = []
  const spots = ({ x, z, a, w, d }: Lot): P2[] => [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [1, 0], [-1, 0]].map(([u, v]) => [x + (Math.cos(a) * u * w) / 2 + (Math.sin(a) * v * d) / 2, z - (Math.sin(a) * u * w) / 2 + (Math.cos(a) * v * d) / 2])
  const fits = (q: Lot, road = 0.085) => spots(q).every(([x, z]) => Math.hypot(x, z) < R - 0.45 && !kept(x, z, 0.02) && wet(x, z) > 0.1 && ways.near(x, z).d > road && ways.near(x, z, (w) => w.rail).d > 0.1) && lots.every((o) => !clash(o, q))
  const level = (q: Lot) => { const ys = spots(q).map(([x, z]) => ground(x, z)); return [Math.min(...ys), Math.max(...ys)] }
  let nr = 0
  const build = (q: Lot, h: number) => { const [lo, hi] = level(q); if (hi - lo > 0.12) return false; lots.push(q); const g = townhouse(kit, root, WALLS[(nr * 5 + (nr >> 2)) % 12], q.w - 0.02, h, q.d - 0.01, nr); put(g, [q.x, q.z], q.a, 1, lo - 0.012); nr++; return true }
  /** Houses side by side along a street, `h` high, between these distances from its beginning. */
  const line = (name: string, h: [number, number], sides = [-1, 1], from = 0, to = 99, d = 0.32) => { const w = ways.way(name), last = Math.min(w.dots.length - 1, Math.round(to / 0.1)); for (const s of sides) for (let k = Math.round(from / 0.1); k < last - 3;) { const wide = 0.34 + 0.2 * dice(nr, 3), p = w.dots[Math.min(last, k + Math.round(wide / 0.2))], off = w.half + 0.1 + d / 2, q = { x: p.x - p.dz * s * off, z: p.z + p.dx * s * off, a: Math.atan2(p.dz * s, -p.dx * s), w: wide, d }; if (!p.open && fits(q) && build(q, h[0] + (h[1] - h[0]) * dice(nr, 2))) k += Math.round(wide / 0.1); else k++ } }
  const TALL: [number, number] = [0.4, 0.54], LOW: [number, number] = [0.27, 0.37]
  line('svart', TALL, [-1, 1], 1.5); line('kang', TALL); line('vaks', TALL, [-1, 1], 0, 2.1); line('kung', TALL, [-1, 1], 0.4, 15); line('drott', LOW); line('ostra', LOW, [-1], 0.3, 10); line('olof', LOW, [-1, 1], 1, 9.5); line('munk', LOW); line('nedre', LOW, [-1, 1], 0.2, 6); line('dag', LOW, [-1, 1], 0.2, 4); line('skol', LOW); line('strand', TALL); line('luth', LOW, [-1, 1], 7, 17); line('vaks', LOW, [-1, 1], 2.6, 8); line('vader', LOW, [-1, 1], 0, 11)
  // And inside the blocks, along whatever street is nearest.
  const fill = (x0: number, x1: number, z0: number, z1: number, h: [number, number], step = 0.36) => { for (let z = z0; z < z1; z += step) for (let x = x0; x < x1; x += step) { const { dir } = ways.near(x, z, (w) => !w.rail), q = { x: x + 0.1 * (dice(x, z) - 0.5), z, a: dir, w: 0.38 + 0.1 * dice(z, x), d: 0.3 }; if (fits(q, 0.05)) build(q, h[0] + (h[1] - h[0]) * dice(nr, 2)) } }
  fill(2.6, 6.2, -3.9, 7.4, [0.34, 0.48]); fill(-2.2, 1.6, -0.6, 4, LOW, 0.46); fill(-2.2, 1.7, -8.4, -5.2, LOW, 0.44); fill(0.2, 1.4, -4.6, -2.5, LOW)

  // ---------- further out: villas, blocks of flats, farms ----------
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'villa' | 'flats' | 'work' | 'farm' = 'villa') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) {
    const a = i * 2.4 + seed, r = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * r, v = z + Math.sin(a) * r, big = kind === 'flats' ? [0.68, 0.3] : kind === 'work' ? [0.8, 0.46] : [0.3, 0.38], turn = kind === 'villa' || kind === 'farm' ? 0.4 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0) : ways.near(u, v, (w) => !w.rail).dir, q = { x: u, z: v, a: turn, w: big[0], d: big[1] }
    if (!fits({ ...q, w: big[0] + 0.12, d: big[1] + 0.12 }, 0.08)) continue; const [lo, hi] = level(q); if (hi - lo > 0.13) continue; k++; lots.push(q)
    if (kind === 'flats') kit.block(root, ['#e6cf9a', '#d3987a', '#dcd9c8', '#c98a68'][(i + seed) % 4], 0.66, 0.34, 0.28, u, v, { y: lo - 0.015, turn, floors: 3, bays: 6, roof: '#6b6a68' }); else if (kind === 'work') kit.block(root, ['#d3d8d8', '#a8b8bd', '#b8705a'][(i + seed) % 3], 0.78, 0.24, 0.44, u, v, { y: lo - 0.015, turn, floors: 1, bays: 6, roof: '#7a7f82' })
    else home(kit, root, kind === 'farm' ? (i % 3 === 1 ? 'shed' : 'falu') : (['ochre', 'falu', 'town'] as const)[(i + seed) % 3], u, v, { w: kind === 'farm' && i % 3 === 1 ? 0.26 : 0.25, d: 0.33, h: 0.2, y: lo - 0.015, turn, i, chimney: true, wall: (i + seed) % 5 === 2 ? '#f1e8d2' : undefined }) } }
  cluster(-7.2, -3.2, 12, 1.7, 1); cluster(-9.2, -2.6, 9, 1.4, 2); cluster(-6.6, -5.8, 8, 1.2, 3, 'flats'); cluster(-8.5, 3.5, 7, 1.1, 4); cluster(-9.7, -9.3, 4, 0.8, 5, 'flats'); cluster(-13, -7.8, 4, 0.8, 6, 'flats'); cluster(-4.6, -10.4, 8, 1.3, 7, 'flats'); cluster(-1.4, -10.6, 10, 1.4, 8); cluster(1.6, -9.6, 5, 0.7, 9); cluster(6.2, -8.4, 6, 0.9, 10); cluster(5, -10.8, 7, 1.1, 11); cluster(7.6, -9.6, 6, 0.9, 12); cluster(8.4, -6.2, 5, 0.9, 13, 'flats'); cluster(10.4, -5.6, 9, 1.3, 14); cluster(10.2, -2, 8, 1.3, 15, 'flats'); cluster(10.2, -0.2, 5, 0.9, 16, 'flats'); cluster(10, 3, 9, 1.4, 17, 'flats'); cluster(7.4, 2.6, 4, 0.8, 18); cluster(9, 6, 9, 1.4, 19); cluster(5.6, 9.2, 6, 1.1, 20, 'work'); cluster(4, 11.4, 6, 1.2, 21, 'work'); cluster(1.4, 9.4, 6, 0.9, 22, 'flats'); cluster(0.2, 11, 5, 0.9, 23, 'work'); cluster(-5, 10.2, 7, 1.2, 24, 'work'); cluster(-7.6, 10.6, 6, 1.1, 25, 'flats'); cluster(-1.2, 1.4, 5, 0.9, 26); cluster(13.6, -0.6, 7, 1.2, 27); cluster(13.6, 4, 7, 1.3, 28); cluster(-5, 5.6, 5, 0.9, 29, 'work')
  for (const [i, [x, z]] of ([[14.8, -8.6], [9, -14.8], [3.6, -14.6], [-3.2, -15.6], [-11.6, -12], [-16, 0.4], [-7.4, 14.2], [5.4, 13.4], [12, 9.4], [15.6, 6], [-14.6, -8.6], [15, 1.2], [6.8, -14], [-0.6, -14.6]] as P2[]).entries()) cluster(x, z, 4, 0.75, 40 + i, 'farm')
  flag(kit, root, CASTLE[0] - 0.95, ground(CASTLE[0] - 0.95, CASTLE[1] + 0.95) - 0.02, CASTLE[1] + 0.95, 0.6)

  // ---------- trees, turning ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r), built = (x: number, z: number, r: number) => lots.some((o) => Math.hypot(o.x - x, o.z - z) < 0.62 && clash(o, { x, z, a: 0, w: r * 2, d: r * 2 }))
  for (const [name, from, to, side] of [['ostra', 1, 8.4, 0], ['luth', 8, 22, 0], ['drott', 0.6, 5.4, 0], ['norby', 0, 6, 0], ['dag', 4.6, 12, 0], ['vaks', 5, 10, 0], ['kung', 4, 12, 0], ['nedre', 3.5, 10, 0], ['tycho', 0, 12, 0]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.16), z = p.z + p.dx * s * (w.half + 0.16); if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.09 || wet(x, z) < 0.05 || built(x, z, 0.06) || !room(x, z, 0.24)) continue; planted.push([x, z]); leafy(kit, root, x, z, 0.34 + 0.1 * dice(i, s), ground(x, z) - 0.01, i + side, 'street') } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, spruce = 0, from = 0.38) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.08) || wet(u, v) < 0.12 || ways.near(u, v).d < 0.15 || built(u, v, 0.1) || !room(u, v, 0.27)) continue; planted.push([u, v]); const h = from + 0.3 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (dice(i, seed + 5) < spruce) kit.spruce(root, u, v, h * 1.25, y, { color: ['#2f6048', '#29553f', '#3a6b4b'][i % 3] }); else leafy(kit, root, u, v, h, y, i, dice(i, seed + 6) > 0.6 ? 'birch' : 'park') } }
  // Engelska parken, the castle hill, Stadsträdgården, the bank below the cathedral, and gardens everywhere.
  wood(-6.2, -2.4, 1.2, 40, 1); wood(-3.4, -2.2, 1.3, 40, 2); wood(CASTLE[0], CASTLE[1], 2.3, 110, 3); wood(-1.4, 6.4, 1.1, 60, 4); wood(-2, 8.6, 1.2, 34, 5); wood(1.1, -2.9, 0.9, 24, 6); wood(-3, -7.4, 1.6, 34, 7); wood(FLOGSTA[0], FLOGSTA[1], 2.6, 60, 8, 0.2); wood(-8, -1, 3.4, 110, 9, 0.1); wood(0, 0, 10.5, 330, 10, 0.05, 0.32)
  for (let i = 0; i < 1500; i++) { const u = (dice(i, 91) - 0.5) * 2 * R, v = (dice(i, 92) - 0.5) * 2 * R; if (!wooded(u, v) || Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.1) || wet(u, v) < 0.2 || ways.near(u, v).d < 0.2 || built(u, v, 0.12) || !room(u, v, 0.3)) continue; planted.push([u, v]); const y = ground(u, v) - 0.02, h = 0.46 + 0.28 * dice(i, 93); if (dice(i, 94) < 0.66) kit.spruce(root, u, v, h * 1.2, y, { color: ['#2f6048', '#29553f', '#3a6b4b'][i % 3] }); else leafy(kit, root, u, v, h, y, i, i % 3 ? 'birch' : 'park') }
  // Straw in bales on the stubble.
  for (let i = 0, n = 0; i < 260 && n < 46; i++) { const a = dice(i, 81) * TAU, r = 11.6 + 5.6 * dice(i, 82), x = Math.cos(a) * r, z = Math.sin(a) * r; if (wooded(x, z) || kept(x, z, 0.2) || wet(x, z) < 0.25 || ways.near(x, z).d < 0.15 || built(x, z, 0.12) || !room(x, z, 0.3)) continue; n++; const b = kit.disk(root, i % 4 ? '#e3c983' : '#f3efe4', 0.07, 0.11, x, ground(x, z) + 0.055, z, 0.07, 12); b.rotation.set(Math.PI / 2, 0, i) }
  // Leaves that have already let go.
  for (let i = 0; i < 150; i++) { const [x, z] = planted[Math.floor(dice(i, 71) * planted.length)], u = x + 0.3 * (dice(i, 72) - 0.5), v = z + 0.3 * (dice(i, 73) - 0.5); if (Math.hypot(u, v) > 10 || wet(u, v) < 0.1 || ways.near(u, v).d < 0.03) continue; kit.disk(root, ['#e9a83a', '#d9732e', '#f0c44a'][i % 3], 0.05 + 0.03 * dice(i, 74), 0.006, u, ground(u, v) + 0.002, v, 0.05, 6) }

  traffic(env); people(env, ground)
}

function station(kit: Kit, root: T.Object3D) {
  const [x, z] = STATION, g = carries(kit.group(root, x, G, z), 'night', 'dala'); g.rotation.y = -Math.PI / 2 - 0.3
  kit.box(g, '#d9b27a', 0.72, 0.26, 0.24); kit.box(g, '#d9b27a', 0.2, 0.34, 0.27); for (const s of [-1, 1]) kit.box(g, '#d9b27a', 0.15, 0.3, 0.26, s * 0.32, 0, 0); kit.box(g, SLATE, 0.76, 0.03, 0.28, 0, 0.26, 0); for (const u of [0, -0.32, 0.32]) { const r = kit.cut(g, SLATE, [[-0.11, 0], [0.11, 0], [0, 0.08]], 0.29, u, u ? 0.3 : 0.34, 0); r.rotation.y = 0 } for (let i = 0; i < 9; i++) for (const y of [0.05, 0.16]) for (const s of [-1, 1]) kit.box(g, kit.window, 0.04, 0.07, 0.012, -0.32 + i * 0.08, y, s * (i === 4 ? 0.137 : i < 2 || i > 6 ? 0.132 : 0.121)); kit.disk(g, CREAM, 0.03, 0.01, 0, 0.33, 0.142, 0.03, 16).rotation.x = Math.PI / 2
  // The platform, and a roof over whoever waits.
  const p = kit.group(root, 5.42, G + 0.005, 3.75); p.rotation.y = -Math.PI / 2 - 0.3; kit.box(p, '#b9b3a8', 1.3, 0.05, 0.12, 0, 0, 0.02); for (let i = 0; i < 5; i++) kit.rod(p, '#4a5a66', [-0.5 + i * 0.25, 0.05, 0.02], [-0.5 + i * 0.25, 0.23, 0.02], 0.008); kit.box(p, '#5a6a74', 1.15, 0.014, 0.13, 0, 0.23, 0.02)
}
/** The garden that Linnaeus laid out: beds in rows, a pond in the middle, the orangery at the end, and tenants on poles. */
function linnaeus({ kit, root, every }: Env, ground: Ground) {
  const [x, z] = LINNE, g = kit.group(root, x, ground(x, z), z); g.rotation.y = 0.02; kit.box(g, '#d9c9a4', 1.02, 0.018, 0.98, 0, 0, 0.02); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const a = s * 0.27, b = -0.24 + i * 0.19; kit.box(g, '#6f8f3e', 0.4, 0.035, 0.068, a, 0.012, b + k * 0.0); for (let q = 0; q < 7; q++) kit.ball(g, ['#d8564a', '#f0c04a', '#8a5a9c', '#e8e2d2', '#e08a3a'][(q + i * 2 + (s > 0 ? 1 : 0)) % 5], 0.017, a - 0.165 + q * 0.055, 0.055, b + 0.015 * (q % 2 ? 1 : -1)) }
  kit.disk(g, '#a99c8c', 0.075, 0.03, 0, 0.01, 0.045, 0.075, 14); kit.disk(g, kit.water('#4f8fa8', '#cfe6ea'), 0.06, 0.032, 0, 0.012, 0.045, 0.06, 14)
  const o = kit.group(g, 0, 0.01, -0.45); kit.box(o, '#f0cf86', 0.84, 0.2, 0.16); kit.cut(o, '#8d5a48', [[-0.11, 0], [0.11, 0], [0, 0.1]], 0.87, 0, 0.2, 0).rotation.y = Math.PI / 2; for (let i = 0; i < 9; i++) kit.box(o, kit.window, 0.055, 0.12, 0.014, -0.36 + i * 0.09, 0.04, 0.08)
  const apes = [[-0.42, 0.44], [0.12, 0.47], [0.44, 0.42]].map(([u, v]) => apeHouse(kit, g, u, 0.015, v)); every((t) => apes.forEach((m, i) => { m.position.y = 0.3 + 0.03 * Math.max(0, Math.sin(t * 2.3 + i * 2)) * (Math.sin(t * 0.6 + i) > 0 ? 1 : 0); m.rotation.y = 0.9 * Math.sin(t * 0.8 + i * 1.7) }))
  // Somebody rakes. It is October, and it is a big garden.
  const d = doll(kit, g, '#5f7f4a', { hat: '#d9b96a', trousers: '#4a5a6a' }), arms = [-1, 1].map((s) => limb(kit, d, '#5f7f4a', s)), rake = kit.live(d, 0, 0.25, 0.1); d.scale.setScalar(0.32); d.position.set(0.3, 0.02, 0.42); kit.rod(rake, '#b98f5c', [0, 0.08, 0], [0, -0.22, 0.3], 0.01); kit.box(rake, '#b98f5c', 0.14, 0.02, 0.02, 0, -0.235, 0.3); arms.forEach((a) => (a.rotation.x = -0.9)); every((t) => { const k = Math.sin(t * 2.6); rake.position.z = 0.1 + 0.05 * k; d.rotation.set(0.12 + 0.06 * k, -2.2, 0); arms.forEach((a) => (a.rotation.x = -0.95 - 0.12 * k)) })
}
/** The baroque garden on the other side of the road from the castle, with a temple for plants at the far end. */
function botanic({ kit, root }: Env, ground: Ground) {
  const [x, z] = BOTANIC, g = kit.group(root, x, ground(x, z), z); g.rotation.y = Math.atan2(CASTLE[0] - x, CASTLE[1] - z); kit.box(g, '#a7bd62', 1.5, 0.016, 2.0, 0, 0, 0.12); kit.box(g, '#dccba4', 0.16, 0.022, 2.01, 0, 0, 0.12); kit.box(g, '#dccba4', 1.51, 0.022, 0.12, 0, 0, 0.1); kit.disk(g, '#dccba4', 0.2, 0.022, 0, 0, 0.1, 0.2, 20); kit.disk(g, kit.water('#4f8fa8', '#cfe6ea'), 0.07, 0.028, 0, 0, 0.1, 0.07, 16)
  for (const s of [-1, 1]) for (const v of [-0.38, 0.6]) { kit.box(g, '#c98a4a', 0.44, 0.024, 0.62, s * 0.4, 0, v); for (let i = 0; i < 4; i++) kit.box(g, ['#b8433a', '#e9b63e'][i % 2], 0.36, 0.03, 0.05, s * 0.4, 0, v - 0.2 + i * 0.13); for (let i = 0; i < 5; i++) for (const e of [-1, 1]) { kit.cone(g, '#3f6b45', 0.05, 0.17, s * 0.4 + e * 0.27, 0.01, v - 0.3 + i * 0.15, 7) } }
  const o = kit.group(g, 0, 0.01, -1.02); kit.box(o, '#f6f0e0', 1.0, 0.24, 0.2); kit.box(o, '#8f959a', 1.03, 0.03, 0.23, 0, 0.24, 0); kit.box(o, '#f6f0e0', 0.34, 0.26, 0.24, 0, 0, 0.03); for (let i = 0; i < 6; i++) kit.disk(o, '#ffffff', 0.016, 0.24, -0.14 + i * 0.056, 0.01, 0.19, 0.014, 8); kit.box(o, '#f6f0e0', 0.36, 0.03, 0.12, 0, 0.25, 0.15); kit.cut(o, '#f6f0e0', [[-0.19, 0], [0.19, 0], [0, 0.09]], 0.3, 0, 0.28, 0.06); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(o, kit.window, 0.05, 0.14, 0.014, s * (0.22 + i * 0.075), 0.05, 0.1)
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
export function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['luth'], '#e0503c', 3], [['luth'], 'bus 5 Smålandsvägen', 24], [['-luth'], '#f1ede2', 12], [['-luth'], '#3f7fc0', 44], [['kung'], 'bus 4 Gottsunda', 8], [['kung'], '#e9b63e', 36], [['-kung'], '#5a9a6c', 20], [['-kung'], 'bus 4 Timjansgatan', 52], [['vaks'], '#8a2f3a', 10], [['-vaks'], 'ul  804 Enköping', 38], [['dag', 'norby'], '#3f78b5', 6], [['-dag'], 'bus 11 Fyrislund', 30], [['-dag'], '#d9a83e', 58], [['-norby', '-dag'], '#c9ccd0', 28], [['nedre'], '#e88a4a', 15], [['tycho', '-vader'], '#2f4a66', 18], [['vader'], 'ul  102 Knivsta', 47], [['gamla'], '#e0503c', 9], [['-gamla'], '#f1ede2', 40],
  [['drott', '-svart'], 'bike', 2], [['drott', 'kang'], 'bike', 12], [['-kang', '-drott'], 'bike', 20], [['svart', '-drott'], 'bike', 5], [['olof'], 'bike', 33], [['-olof'], 'bike', 14], [['ostra'], 'bike', 26], [['-ostra'], 'bike', 40], [['svart', 'kang'], 'bike', 44], [['-kang', '-svart'], 'bike', 54], [['munk', 'kung'], 'bike', 17], [['skol'], 'bike', 30], [['drott', 'vaks'], 'bike', 48], [['-vaks', '-drott'], 'bike', 60]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 66, cars = DRIVES.map(([names, what, from], n) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    // Green in town, yellow to the villages.
    if (/^(bus|ul) /.test(what)) { g = kit.live(root); bus(kit, g, what[0] === 'b' ? 'ulCity' : 'ul', { len: 0.44, h: 0.15, w: 0.1, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 }
    else if (what === 'bike') { g = kit.live(root); bicycle(kit, g, ['#c9503f', '#2f5fa8', '#e2a93a', '#4f8a5a', '#e8e2d2'][n % 5]); const d = folk(kit, g, n + 3); d.rotation.y = Math.PI / 2; d.scale.setScalar(0.36); d.position.set(-0.035, 0.06, 0); for (const s of [-1, 1]) { const a = limb(kit, d, COATS[(n + 3) % 8], s); a.rotation.x = -1.15 } size = 1; axle = 0.06 }
    else g = kit.car(root, what)
    return { way, g, from, size, axle, whose: names.some((n) => /ostra/.test(n)) ? ('river' as const) : names.some((n) => /svart/.test(n)) ? ('street' as const) : null, bike: what === 'bike', speed: Math.max(what === 'bike' ? 0.22 : 0.5, (way.long + 1) / ROUND) } })
  const lane = 0.08
  // Nobody sets off before the way is clear: everyone starts as soon after their second as they meet no one all the way round.
  const STEP = 0.25, LAPS = ROUND / STEP, seen: { rows: (Lot | null)[]; from: number }[] = []
  for (const c of cars) {
    const [w, d] = c.bike ? [0.24, 0.06] : c.size === 1 ? [0.5, 0.12] : [0.28, 0.1], rows = Array.from({ length: LAPS }, (_, i): Lot | null => { const s = i * STEP * c.speed; if (s >= c.way.long) return null; c.way.put(c.g, s, lane, 0.004, c.axle); return { x: c.g.position.x, z: c.g.position.z, a: c.g.rotation.y, w, d } })
    const free = (from: number) => seen.every((o) => rows.every((q, i) => { const p = q && o.rows[(i - from + o.from + LAPS) % LAPS]; return !p || !clash(q, p) }))
    let from = c.from / STEP, n = 0; while (n < LAPS && !free(from)) { from = (from + 1) % LAPS; n++ } if (n === LAPS) console.warn('no room on the road for', c.g.userData.tag); c.from = from * STEP; seen.push({ rows, from })
  }
  // One line, three trains, one after the other; each of them waits at the station for a moment.
  const GAP = 0.47, near = (d: Dot[]) => { let k = 0, b = 9; d.forEach((p, i) => { const e = Math.hypot(p.x - 5.62, p.z - 3.4); if (e < b) { b = e; k = i } }); return k / (d.length - 1) }, sets = ([['upp', 3, ['rail'], 1.5], ['malar', 3, ['-dala', '-rail'], 1.5], ['sj3000', 4, ['-rail'], 1.9]] as const).map(([name, n, names, v]) => { const dots = names.length > 1 ? [...ways.way('dala').dots].reverse().concat([...ways.way('rail').dots].reverse().filter((p) => p.z > -4.3)) : route(...names); return { cars: name === 'sj3000' ? turns(kit, root, every, n, ['night', name]) : train(kit, root, name, n, { to: name === 'upp' ? 'Gävle C' : 'Stockholm C' }), way: journey(dots), stop: near(dots), v } })
  const REST = 6, plan = sets.map(({ cars, way, stop, v }) => { const len = cars.length * GAP, s = Math.min(way.long - 1, Math.max(1, stop * way.long + len / 2)); return { len, s, a: (s * 1.5) / v, b: ((way.long + len - s) * 1.5) / v } }), all = plan.reduce((q, p) => q + p.a + p.b + REST + 4, 0)
  every((t) => {
    for (const { way, g, from, size, axle, speed, whose } of cars) { const s = ((t + from) % ROUND) * speed, clear = whose ? 1 - busy[whose] : 1; g.visible = s < way.long && clear > 0.02; if (g.visible) { way.put(g, s, lane, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * clear * ramp(Math.min(s, way.long - s), 0.05, 0.35))) } }
    let k = (t + 14) % all
    sets.forEach(({ cars: set, way }, j) => { const { len, s, a, b } = plan[j], on = k >= 0 && k < a + b + REST, e = (q: number, up: boolean) => (up ? 1 - (1 - q) ** 1.5 : q ** 1.5), front = k < a ? s * e(Math.max(0, k) / a, true) : k < a + REST ? s : s + (way.long + len - s) * e((k - a - REST) / b, false)
      set.forEach((c, i) => { const d = front - GAP / 2 - i * GAP; c.visible = on && d > 0.1 && d < way.long - 0.1; if (c.visible) { way.put(c, d, 0, 0.044, 0.13); c.scale.setScalar(ramp(Math.min(d, way.long - d), 0.1, 0.4) || 0.001) } }); k -= a + b + REST + 4 })
  })
}

function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  const D = DOM[0], E = DOM[1], C = CASTLE[0], S = CASTLE[1]
  // Between the flower beds, and round the pond.
  const bed = Math.atan2(C - BOTANIC[0], S - BOTANIC[1]), across = ([[-0.68, 0.05], [-0.25, 0.04], [0, -0.02], [0.25, 0.04], [0.68, 0.05], [0.68, 0.16], [0.25, 0.17], [0, 0.22], [-0.25, 0.17], [-0.68, 0.16]] as P2[]).map(([u, v]): P2 => [BOTANIC[0] + u * Math.cos(bed) + v * Math.sin(bed), BOTANIC[1] - u * Math.sin(bed) + v * Math.cos(bed)])
  // [where, whose show wants the place, how fast, how many]
  const walks: [P2[], keyof typeof busy, number, number][] = [[[[3.6, -0.34], [3.8, -0.36], [3.8, -0.6], [3.6, -0.6]], 'street', 0.05, 4], [[[D + 0.62, E + 1.48], [D + 1.08, E + 0.92], [D + 1.18, E + 1.02], [D + 0.74, E + 1.56]], 'dom', 0.03, 4], [[[C - 0.5, S + 1.05], [C + 0.6, S + 0.75], [C + 0.75, S + 0.9], [C - 0.3, S + 1.25]], 'castle', 0.025, 3], [[[1.12, 0.3], [0.96, 1.35], [0.6, 2.2], [0.74, 2.28], [1.1, 1.39], [1.26, 0.32]], 'river', 0.025, 4], [[[FLOGSTA[0] - 1, FLOGSTA[1] + 0.71], [FLOGSTA[0] + 1, FLOGSTA[1] + 0.71], [FLOGSTA[0] + 1, FLOGSTA[1] + 0.85], [FLOGSTA[0] - 1, FLOGSTA[1] + 0.85]], 'street', 0.02, 5], [across, 'street', 0.02, 4]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const d = folk(kit, root, i + j * 3), arms = [-1, 1].map((s) => limb(kit, d, COATS[(i + j * 3) % 8], s)); return { d, arms, c, whose, speed, from: i / n + (0.3 / n) * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.36); d.position.set(v.x, ground(v.x, v.z) + 0.018 + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Bicycles, parked wherever there is a railing. There is never one free.
  for (const [x, z, turn, n] of [[5.1, 3.05, 1.2, 9], [4.88, 4.62, 1.2, 8], [CAROLINA[0] + 0.62, CAROLINA[1] - 0.65, 0.1, 6], [UNI[0] + 0.75, UNI[1] + 0.42, 0.7, 6], [3.0, -0.42, 0, 4], [FLOGSTA[0] - 0.5, FLOGSTA[1] + 0.41, 0, 7], [FLOGSTA[0] + 0.55, FLOGSTA[1] + 0.41, 0, 6]] as const) for (let i = 0; i < n; i++) { const u = x + Math.cos(turn) * i * 0.062, q = z - Math.sin(turn) * i * 0.062, b = bicycle(kit, root, ['#c9503f', '#2f5fa8', '#e2a93a', '#4f8a5a', '#e8e2d2', '#2b2f38'][(i * 5 + n) % 6]); b.position.set(u, ground(u, q) + 0.004, q); b.rotation.set(0.12 * (dice(i, n) - 0.4), turn + Math.PI / 2, 0) }
  const ducks = Array.from({ length: 8 }, (_, i) => { const d = kit.live(root); kit.ball(d, i % 2 ? '#7a6a58' : '#b9b2a4', 0.035, 0, 0.012, 0, 0.02, 0.022); kit.ball(d, i % 2 ? '#7a6248' : '#2f7a55', 0.016, 0.03, 0.038, 0); kit.cone(d, '#e8a83a', 0.007, 0.02, 0.046, 0.034, 0, 5).rotation.z = -Math.PI / 2; return d }); every((t) => ducks.forEach((d, i) => { const a = t * 0.1 + i * 0.8, z = 1.1 + 0.8 * Math.sin(a) + 0.09 * i; d.position.set(1.66 - 0.17 * Math.max(0, z - 1) - 0.04 + 0.08 * Math.sin(a * 2.3 + i), 0.004 + 0.003 * Math.sin(t * 3 + i), z); d.rotation.y = Math.cos(a) > 0 ? -Math.PI / 2 : Math.PI / 2; d.visible = busy.river < 0.5 }))
  // The jackdaws of the cathedral. They think it is theirs.
  const birds = Array.from({ length: 13 }, () => kit.gull(root, 0, 0, 0, 0.3, '#2b2d35')), tx = D - Math.cos(facing(90)), tz = E + Math.sin(facing(90)); every((t) => birds.forEach((g, i) => { const a = t * (0.42 + 0.04 * (i % 4)) + i * 0.62, r = 0.75 + 0.13 * (i % 5); g.position.set(tx + 0.2 + Math.cos(a) * r * 1.3, G + 1.85 + 0.35 * Math.sin(t * 0.4 + i * 1.3) + 0.06 * (i % 4), tz + Math.sin(a) * r); g.rotation.y = -a - Math.PI / 2; g.flap(t * 11 + i * 2) }))
}

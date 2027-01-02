// The town around the finds: straight streets with far too much sky in them, the small wooden houses that were there for the people who built it all, the navy's yellow barracks, bare trees, and boats that never have to wait for spring.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { busSign } from '../../busstops'
import { manners, type Mover } from '../../manners'
import { doll, limb, show } from '../../shared'
import { bus, train } from '../../vehicles'
import { corvette } from '../models'
import { G, R, SQUARE, kept, ways, wet, type Ground } from './land'
import { SNOW, cabin, castle, fan, frosted, islandBoat, shed, station, stone, tower, yellowFerry } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { square: 0, clock: 0, church: 0, hall: 0, yard: 0 }
/** What the streets are made of elsewhere, and in January: swept, gritted, and grey between edges of snow. */
const FROST: Record<string, string> = { '#a9a59d': '#aeb0b4', '#bdb6a8': '#e9eef2', '#8d857b': '#a9a5a2', '#7d766c': '#dde4ea' }

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.035), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.035)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#c3beb6', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#4f5f6a', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#4f5f6a', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.5 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#c9c3b8', 0.08, p.y + 0.02, w.half * 1.6) } }) }
}

const WALLS = ['#f0d9a2', '#e8a988', '#f3e7cb', '#cfd8c4', '#e2b3a0', '#efc36a', '#d3dde0', '#e9c79a', '#d98f72', '#f5efe0', '#c5d3c2', '#ecb98f']
const SMALL = ['#e9c36c', '#a53a2b', '#cfdcd6', '#e6a58a', '#f3ead4', '#9fb8c4', '#b5452f', '#f0d79a', '#b9c9a8', '#e2c0b0']
const CABINS = ['#9b3a2c', '#f0d893', '#a8432f', '#f4efe2', '#e3b85c', '#93362a', '#dfe6d8', '#a03c2d']

export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground).traverse((o) => { const m = o as T.Mesh, c = m.isMesh && `#${(m.material as T.MeshStandardMaterial).color.getHexString()}`; if (c && FROST[c]) m.material = kit.paint(FROST[c]) }); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  put(carries(station(kit, root), 'karlskrona'), [-0.95, -7.52], 0, 0.8); put(fan(kit, root), [-6.75, -0.45], 0, 1, 0); put(shed(kit, root), [-2.75, 5.0], Math.PI / 2, 0.8)
  put(tower(kit, root), [8.05, -5.1], 0, 1, ground(8.05, -5.1) - 0.03); put(castle(kit, root), [-5.1, 17.3], 0.3, 0.9, ground(-5.1, 17.3) - 0.03)
  // The water castle on the hill of the town: when it came, in 1863, nobody had to buy water from a boat any more.
  { const g = put(kit.group(root), [2.62, -3.05]); kit.disk(g, '#b8735a', 0.2, 0.5, 0, 0, 0, 0.19, 12); for (let i = 0; i < 12; i++) kit.box(kit.group(g, Math.sin((i / 12) * TAU) * 0.2, 0.5, Math.cos((i / 12) * TAU) * 0.2), '#b8735a', 0.05, 0.05, 0.05).rotation.y = (i / 12) * TAU; kit.disk(g, SNOW, 0.17, 0.02, 0, 0.5, 0, 0.17, 16); for (let i = 0; i < 6; i++) kit.box(kit.group(g, Math.sin(i * 1.05) * 0.193, 0.22, Math.cos(i * 1.05) * 0.193), kit.windowOff, 0.05, 0.12, 0.02).rotation.y = i * 1.05 }

  const homes: [number, number, number][] = [[2.62, -3.05, 0.26], [-2.75, 5.0, 0.55], [8.05, -5.1, 0.35], [-5.1, 17.3, 0.55]]; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (ways.near(x + (u * w) / 2, z + (v * d) / 2).d < 0.05 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.14) return true; return false }
  const busyAt = (x: number, z: number, w: number, d: number) => homes.some(([a, b, c]) => Math.abs(a - x) < c * 0.7 + w / 2 && Math.abs(b - z) < c * 0.7 + d / 2)
  // ---------- the grid of 1683: stone and plaster, straight, and with room for the wind ----------
  const row = (x0: number, x1: number, z: number, d: number, tall = 1, walls = WALLS) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.44 + 0.2 * dice(nr, 1)), c = x + w / 2; if (!kept(c, z, 0.16) && !crossed(c, z, w, d) && !busyAt(c, z, w, d)) { put(stone(kit, root, walls[(nr * 5) % walls.length], w - 0.03, (0.32 + 0.15 * dice(nr, 2)) * tall, d, nr), [c, z]); homes.push([c, z, Math.max(w, d) / 2 + 0.03]) } nr++; x += w } }
  for (const [z, d, tall] of [[-6.85, 0.32, 0.9], [-6.3, 0.32, 1], [-5.75, 0.34, 1], [-5.2, 0.32, 1], [-4.6, 0.34, 1], [-3.65, 0.32, 1], [-3.08, 0.3, 1], [-2.72, 0.3, 0.9], [-1.62, 0.34, 1], [-0.72, 0.34, 1]] as const) { row(-5.4, -1.75, z, d, tall); row(-1.45, -0.5, z, d, tall); if (z < -2) row(-0.1, 1.0, z, d, tall); row(z < -2 ? 1.4 : 1.7, 5.2, z, d, tall) }
  // South of the street the navy begins, and the navy likes yellow.
  const NAVY = ['#efc766', '#ecd9a6', '#e8b95c', '#f0dfb4']; for (const [z, d] of [[0.42, 0.34], [1.02, 0.34], [2.05, 0.34], [2.75, 0.32]] as const) { row(-4.4, -2.85, z, d, 1, NAVY); row(-2.35, -1.75, z, d, 1, NAVY); row(0.85, 3.4, z, d, 1, NAVY); row(3.75, 4.6, z, d, 0.8, NAVY) } row(0.9, 3.8, 3.95, 0.3, 0.8, NAVY); row(-2.4, 0.4, 3.0, 0.32, 0.8, NAVY)

  // A small park with a path that somebody has cleared, two benches, and a hedge that is asleep.
  { const g = put(kit.group(root), [0.45, -0.7]); kit.disk(g, '#cfc9ba', 0.17, 0.012, 0, 0, 0, 0.17, 20); kit.disk(g, '#8d8779', 0.075, 0.05, 0, 0, 0, 0.07, 14); kit.disk(g, SNOW, 0.072, 0.014, 0, 0.05, 0, 0.066, 14); for (const s of [-1, 1]) { kit.box(g, '#7a5a3c', 0.13, 0.012, 0.035, s * 0.33, 0.028, 0); kit.box(g, '#7a5a3c', 0.13, 0.035, 0.01, s * 0.33, 0.04, 0.022); kit.box(g, '#3a3f49', 0.012, 0.028, 0.03, s * 0.33 - 0.045, 0, 0); kit.box(g, '#3a3f49', 0.012, 0.028, 0.03, s * 0.33 + 0.045, 0, 0) } }

  // ---------- Björkholmen: the first streets were for those who built the ships, and it is said that most of the timber came from the navy ----------
  for (let a = 0, i = 0; a < 6; a++) for (let b = 0; b < 7; b++, i++) { const x = -8.12 + a * 0.33 + 0.05 * Math.sin(b), z = -3.92 + b * 0.335 + 0.02 * a; if (kept(x, z, 0.1) || wet(x, z) < 0.24 || ways.near(x, z).d < 0.17 || busyAt(x, z, 0.2, 0.2)) continue; put(cabin(kit, root, SMALL[(i * 3) % 10], 0.19, 0.13 + 0.03 * dice(i, 2), 0.24, i), [x, z], (i % 3 === 1 ? Math.PI / 2 : 0) + 0.05 * (dice(i, 4) - 0.5), 1, G - 0.012); homes.push([x, z, 0.15]) }

  // ---------- the rest ----------
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.1 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.23 : kind === 'flats' ? 0.38 : 0.42; if (!free(u, v, r)) continue; const hs = [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16], [0, 0.2], [0, -0.2], [0.2, 0], [-0.2, 0]].map(([a, b]) => ground(u + a, v + b)), y = Math.min(...hs); if (Math.max(...hs) - y > 0.1) continue; k++
    const turn = 0.3 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0); homes.push([u, v, r])
    if (kind === 'wood') put(cabin(kit, root, CABINS[(i + seed) % 8], 0.25, 0.17 + 0.05 * dice(i, 4), 0.31, i), [u, v], turn, 1, y - 0.012)
    else { const w = kind === 'flats' ? 0.6 : 0.72, h = kind === 'flats' ? 0.42 : 0.24, g = put(kit.group(root), [u, v], dice(i, seed) > 0.5 ? 0 : 0.4, 1, y - 0.015); kit.block(g, kind === 'flats' ? ['#e6d3a8', '#d9a283', '#dfe3dd', '#c97b5c'][i % 4] : ['#c9ced0', '#8fa9b8', '#b5644f'][i % 3], w, h, 0.27, 0, 0, {}); kit.box(g, SNOW, w - 0.06, 0.02, 0.2, 0, h + 0.075, 0) } } }
  cluster(-9.1, -5.4, 12, 1.2, 1); cluster(-9.2, -3.2, 7, 0.9, 2); cluster(-9.3, -1.6, 4, 0.7, 3, 'work'); cluster(-7.0, -5.2, 5, 0.6, 4); cluster(-2.2, -11.3, 13, 1.4, 5); cluster(-2.0, -13.0, 7, 0.9, 6); cluster(0.3, -10.7, 8, 0.9, 7); cluster(2.6, -12.4, 9, 1.1, 8, 'flats'); cluster(4.9, -12.3, 9, 1.1, 9); cluster(5.6, -9.9, 9, 1.2, 10, 'flats'); cluster(6.6, -10.3, 7, 1.0, 11); cluster(3.6, -9.2, 7, 1, 12, 'work'); cluster(8.9, -10.6, 8, 1.2, 13); cluster(5.8, -15.2, 7, 1.1, 14); cluster(10.6, -12, 8, 1.3, 15); cluster(12.4, -9.4, 7, 1.3, 16); cluster(15, -8.8, 6, 1.2, 17); cluster(2.6, -16.4, 7, 1.3, 18); cluster(-3.6, -16.6, 7, 1.3, 19); cluster(-9, -14.6, 7, 1.4, 20); cluster(-13.2, -11.2, 7, 1.4, 21); cluster(-15.2, -7.2, 5, 1.2, 22); cluster(-9.8, 14.4, 9, 1.4, 23); cluster(-7.6, 16.7, 6, 1.1, 24); cluster(8.4, 14.6, 9, 1.4, 25); cluster(11.6, 12.4, 5, 1.1, 26); cluster(5.6, 17.2, 5, 1, 27); cluster(-16.6, 11.6, 5, 1.1, 28); cluster(7.2, 0.55, 3, 0.7, 29, 'work'); cluster(-4.9, 3.2, 3, 0.7, 30, 'work'); cluster(-4.7, 5.0, 2, 0.5, 31, 'work'); cluster(14.4, -4.6, 4, 1, 32, 'work'); cluster(17.4, -9.4, 4, 1, 33)
  // The tall lattice of a crane at the yard of today, and the masts of a naval base at Lindholmen, where Sweden first learnt to listen to the wireless.
  { const g = put(kit.group(root), [-4.95, 4.35]); for (const x of [-0.12, 0.12]) kit.rod(g, '#d9a531', [x, 0, 0], [0, 0.95, 0], 0.014); kit.rod(g, '#d9a531', [-0.2, 0.92, 0], [0.62, 1.12, 0], 0.014); kit.rod(g, '#3a3f49', [0.6, 1.1, 0], [0.6, 0.7, 0], 0.004); kit.box(g, '#d9a531', 0.12, 0.09, 0.1, -0.08, 0.86, 0) }
  busSign(kit, root, 'blekinge', ['Karlskrona centrum', '5'], 0.15, 1.62, G + 0.2, -1.62); kit.rod(root, '#8a8f98', [1.62, G, -1.62], [1.62, G + 0.3, -1.62], 0.007)

  // ---------- trees: all of them bare, but for the pines ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  for (const [name, from, to] of [['norra', 0.4, 9], ['east', 1, 7], ['drott', 0.6, 7], ['land', 0.6, 3], ['borg', 0.6, 3.6], ['axis', 0.5, 3], ['yard', 3.4, 9.5], ['vallg', 0.6, 4], ['west', 2.4, 4.2], ['sodra', 0.6, 10], ['link', 1, 9], ['berg', 0.5, 4]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 5) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.11), z = p.z + p.dx * s * (w.half + 0.11); if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.12 || wet(x, z) < 0.12 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.09) || !room(x, z, 0.26)) continue; planted.push([x, z]); frosted(kit, root, x, z, 0.27 + 0.1 * dice(i, s), ground(x, z) - 0.01) } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.4, from = 0.36) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.1) || wet(u, v) < 0.14 || ways.near(u, v).d < 0.2 || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.13) || !room(u, v, 0.27)) continue; planted.push([u, v]); const h = from + 0.26 * dice(i, seed + 3), y = ground(u, v) - 0.02, k = dice(i, seed + 5); if (k < mix) frosted(kit, root, u, v, h * 0.95, y); else if (k < mix + 0.3) pine(kit, root, u, v, h, y, i); else kit.spruce(root, u, v, h * 1.05, y, { color: ['#2f5f4a', '#376a52', '#2a5644'][i % 3], snow: i % 3 === 0 }) } }
  wood(-0.6, 0.6, 1.5, 24, 1, 1, 0.26); wood(2.5, -5.3, 1.2, 26, 2, 1, 0.28); wood(3.6, 2.6, 1.6, 34, 3, 1, 0.26); wood(6.9, 0.2, 1.6, 26, 4, 1, 0.26); wood(-9.2, -4.2, 2.4, 50, 5, 0.7); wood(0, 0, R, 900, 6, 0.42); wood(-9.5, 14.8, 4, 130, 7, 0.4); wood(8.8, 14.4, 4.5, 130, 8, 0.4); wood(-16, 10, 3.5, 70, 9); wood(-10, -14.6, 5, 150, 10); wood(-15, -8, 4, 90, 11); wood(4, -16, 4.5, 130, 12); wood(10, -11.5, 4.5, 130, 13); wood(16, -7, 4, 90, 14); wood(-1.5, -12, 2.6, 60, 15); wood(1.4, 8.3, 2, 24, 16, 1, 0.26); wood(-17, 0, 4, 40, 17); wood(12, -3, 5, 70, 18); wood(-5.5, 9, 4, 30, 19); wood(0, -17.5, 4, 80, 20)
  traffic({ kit, root, every }); water({ kit, root, every }); people({ kit, root, every }, ground); return { homes }
}
/** A pine on a rock by the sea: most of it is trunk. */
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#a5684a', 0.035, 0.7, 0, 0, 0, 0.02, 6); for (const [u, v, w, r] of [[0, 0.72, 0, 0.27], [0.14, 0.6, 0.06, 0.19], [-0.13, 0.64, -0.08, 0.19], [0.02, 0.9, 0, 0.18]] as const) { const b = kit.mesh(g, new T.IcosahedronGeometry(r, 1), ['#3d6e52', '#46785a'][i % 2], u, v, w); b.scale.y = 0.62 } for (const [u, v, w, r] of [[0, 0.99, 0, 0.12], [0.15, 0.7, 0.05, 0.1], [-0.14, 0.74, -0.08, 0.1]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), SNOW, u, v, w).scale.y = 0.4; return g }

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['e22'], '#e0503c', 4], [['e22'], '#f4f1e8', 27], [['e22'], 'bus 2 Jämjö', 48], [['-e22'], '#e9b63e', 10], [['-e22'], '#3f7fc0', 33], [['-e22'], '#c9ccd0', 57], [['link', 'west', 'yard'], 'bus 1 Saltö', 6], [['link', 'east'], '#e2a93a', 30], [['-yard', '-west', '-link'], '#c8402f', 18], [['-east', '-link'], '#4f8a5a', 44], [['west', 'bjork'], '#3f78b5', 24], [['-bjork', '-west'], '#f0ead8', 52], [['norra', 'east', 'stum'], '#8a2f3a', 14], [['drott'], '#d9dde0', 38], [['-drott'], '#e88a4a', 60], [['sodra'], '#5a9a6c', 2], [['-sodra'], '#2f4a66', 34], [['yard', 'vallg'], '#f4f1e8', 41], [['varv'], '#7d8890', 20], [['sturko'], '#e0503c', 12], [['aspo'], '#f4f1e8', 40], [['berg'], '#c9ccd0', 9]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 66, movers: Mover[] = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)), big = what.startsWith('bus'), wide = names[0].endsWith('e22'), size = big ? 1 : 0.36, axle = big ? 0.12 : 0.055, speed = Math.max(0.5, (way.long + 1) / ROUND); let g: T.Object3D
    if (big) { g = kit.live(root); bus(kit, g, 'blekinge', { len: 0.42, h: 0.15, w: 0.1, y: 0.03, to: what.slice(4) }) } else g = kit.car(root, what)
    return { on: g, size: big ? [0.23, 0.052] : [0.12, 0.036], place(t) { const s = (((t + from) % ROUND) + ROUND) % ROUND * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, wide ? 0.085 : big ? 0.056 : 0.052, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } } })
  // The end of the line. One train comes in, rests against the buffers and goes out the way it came, and only then the next.
  const way = journey(ways.way('rail').dots), GAP = 0.47, sets = [{ s: train(kit, root, 'krosa', 2, { to: ['Karlskrona', 'Emmaboda'] }), v: 1.3 }, { s: train(kit, root, 'oresund', 3).map((g) => carries(g, 'karlskrona')), v: 1.4 }]
  const REST = 9, trip = (n: number, v: number) => (way.long - n * GAP) / v, half = 2 * Math.max(...sets.map(({ s, v }) => trip(s.length, v))) + REST + 6
  sets.forEach(({ s: set, v }, j) => { const n = set.length, long = way.long - n * GAP - 0.1, T0 = long / v; movers.unshift({ on: set, size: [0.26, 0.07], first: true, place(t) { const k = (((t + 12 - j * half) % (half * 2)) + half * 2) % (half * 2), out = k > T0 + REST, u = out ? Math.max(0, 1 - (k - T0 - REST) / T0) : Math.min(1, k / T0), s = long * Math.sin((u * Math.PI) / 2); set.forEach((c, i) => { way.put(c, s + GAP / 2 + (n - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = u > 0.003 }) } }) })
  every(manners(movers))
}

/** The yellow ferry to Aspö, the white boat to the outer islands, something grey that is out to look at things, gulls, smoke on cold water, and thin ice where the bays are shallow. */
function water({ kit, root, every }: Env) {
  const v = new T.Vector3(), w = new T.Vector3(), curve = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
  const ply = (c: T.CatmullRomCurve3, o: T.Object3D, t: number, speed: number, rest: number, both = false) => { const trip = c.getLength() / speed, k = (t / (trip + rest)) % 2, back = k > 1, at = (k % 1) * (trip + rest), f = Math.min(1, at / trip), e = f * f * (3 - 2 * f) * 0.35 + f * 0.65, u = back ? 1 - e : e; c.getPointAt(u, v); c.getTangentAt(u, w); o.position.set(v.x, 0.03 + 0.004 * Math.sin(t * 2), v.z); o.rotation.y = Math.atan2(-w.z, w.x) + (both ? 0 : (back ? Math.PI : 0) + (f >= 1 ? Math.PI * ramp(at, trip + 0.5, trip + rest - 0.3) : 0)) }
  const lanes = [LANE_ASPO, LANE_OUTER, LANE_NAVY].map(curve), ferry = yellowFerry(kit, root), white = islandBoat(kit, root), grey = corvette(kit, root, 0.7), afloat: Mover[] = [{ on: ferry, size: [0.4, 0.16], place: (t) => ply(lanes[0], ferry, t + 20, 0.42, 7, true) }, { on: grey, size: [0.36, 0.09], place: (t) => ply(lanes[2], grey, t + 30, 0.36, 8) }, { on: white, size: [0.32, 0.1], place: (t) => ply(lanes[1], white, t + 8, 0.35, 6) }]; ferry.scale.setScalar(0.8); every(manners(afloat))
  const near = (x: number, z: number) => lanes.some((c) => c.getSpacedPoints(80).some((q) => Math.hypot(q.x - x, q.z - z) < 0.45))
  const floes: [number, number, number][] = []; for (let i = 0, n = 0; i < 1400 && n < 95; i++) { const x = (dice(i, 1) - 0.5) * 36, z = -7.5 - 11 * dice(i, 2), r = 0.14 + 0.2 * dice(i, 3); if (Math.hypot(x, z) > R - 0.6 || wet(x, z) > -r - 0.03 || wet(x, z) < -0.75 || near(x, z) || floes.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + r)) continue; n++; floes.push([x, z, r]); kit.area(root, ['#dfeaf0', '#cfe0e9', '#ecf3f6'][i % 3], Array.from({ length: 7 }, (_, k): P2 => { const a = (k / 7) * TAU, q = r * (0.7 + 0.3 * dice(k, i)); return [x + Math.cos(a) * q, z + Math.sin(a) * q] }), { y: 0.003 + 0.0017 * (n % 9), h: 0.012, soft: false }) }
  const mist = new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, roughness: 1, depthWrite: false }), smoke = Array.from({ length: 26 }, (_, i) => { let x = 0, z = 0; for (let k = 0; k < 40; k++) { x = (dice(i, k + 3) - 0.5) * 30; z = (dice(i, k + 50) - 0.3) * 24; if (wet(x, z) < -0.7 && Math.hypot(x, z) < 17) break } const g = kit.live(root); kit.ball(g, mist, 0.34, 0, 0, 0, 0.1, 0.2); kit.ball(g, mist, 0.2, 0.24, 0.05, 0.05, 0.09, 0.14); g.traverse((o) => { o.castShadow = false }); return { g, x, z, i } })
  every((t) => smoke.forEach(({ g, x, z, i }) => { const k = (t * 0.07 + dice(i, 9)) % 1, s = Math.sin(k * Math.PI); g.position.set(x + 0.5 * k, 0.07 + 0.22 * k, z - 0.12 * k); g.scale.setScalar(Math.max(0.01, s * (0.8 + 0.5 * k))) }))
  const gulls = Array.from({ length: 6 }, () => kit.gull(root, 0, 0, 0, 0.45)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 0.9 + 0.3 * i, [x, z] = [[1.6, 5.6], [-5, -4.6]][i % 2]; g.position.set(x + Math.cos(a) * r * 1.3, 1.5 + 0.2 * i, z + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
  // Two that belong to the navy and have the day off.
  for (const [x, z, k, turn] of [[1.6, 4.75, 0.9, 0], [3.0, 4.72, 0.7, Math.PI]] as const) { const b = corvette(kit, root, k); b.position.set(x, 0.02, z); b.rotation.y = turn; b.userData.live = false }
}
/** Found on the map, clear of every rock. */
const LANE_ASPO: P2[] = [[6.55, -4.5], [7.5, -4], [8.75, -3.3], [10, -3.1], [11, -2], [12.2, -0.75], [12.25, 0.5], [11.5, 1.75], [10.25, 3], [9, 4.25], [7.75, 5.5], [6.5, 6.75], [5.25, 8], [4.25, 9.4], [3, 10.5], [1.75, 11.1], [0.5, 11.1], [-0.75, 12], [-2, 13.25], [-3.25, 14.5], [-4, 15.6], [-4.25, 16]], LANE_OUTER: P2[] = [[-5.1, -4.5], [-5.05, -5.75], [-5.5, -7], [-5.75, -8.25], [-5.3, -8.9]], LANE_NAVY: P2[] = [[3.6, 5.5], [4.4, 5.15], [5, 4.75], [5.7, 5.2], [6.25, 6], [7.5, 7.25], [8, 8.5], [8.5, 9.25]]

const COATS = ['#c8402f', '#2f5f8a', '#e2a93a', '#4f7a5a', '#8a5a8f', '#3a4660', '#d9773f'], WOOL = ['#f4efe2', '#c8402f', '#3f7fc0', '#e9b63e', '#5a9a6c'], HAIR = ['#6d4630', '#e2c069', '#3a2b22', '#a8713c', '#c9c5bd']
function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3(), [SX, SZ] = SQUARE
  const walks: [P2[], keyof typeof busy, number, number][] = [
    [[[SX - 0.62, SZ + 0.22], [SX + 0.62, SZ + 0.22], [SX + 0.66, SZ + 0.8], [SX - 0.66, SZ + 0.8]], 'square', 0.02, 6], [[[-1.42, 1.98], [0.1, 2.0], [0.12, 2.12], [-1.42, 2.12]], 'clock', 0.026, 4], [[[2.25, 3.32], [3.75, 3.34], [3.77, 3.46], [2.25, 3.44]], 'church', 0.024, 3], [[[6.62, -1.62], [8.0, -1.62], [8.0, -1.5], [6.62, -1.5]], 'hall', 0.022, 4], [[[-6.5, 0.02], [-5.35, 0.04], [-5.35, 0.16], [-6.5, 0.14]], 'yard', 0.03, 3]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const k = i + j * 3, coat = COATS[k % 7], d = doll(kit, root, coat, { hair: HAIR[k % 5], trousers: ['#3a4660', '#5a4a40', '#2f3440'][k % 3], ...(k % 4 === 1 ? { skirt: coat } : {}) }), arms = [-1, 1].map((s) => limb(kit, d, coat, s)); kit.ball(d, WOOL[k % 5], 0.101, 0, 0.475, -0.012, 0.075); kit.ball(d, '#fffaf0', 0.032, 0, 0.562, -0.01); kit.disk(d, WOOL[(k + 2) % 5], 0.085, 0.05, 0, 0.325, 0.004, 0.078, 12); return { d, arms, c, whose, speed, from: i / n, i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.36); d.position.set(v.x, Math.max(ground(v.x, v.z), G + 0.012) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
}

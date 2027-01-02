// The town around the finds: mills along the river, streets of stone inside the promenades, lower houses outside them, and everybody who is on the move.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { onRails } from '@/engine/lane'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, flag, home, limb, rowboat, show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { oak, sloop, tram } from '../models'
import { eaves } from '../../eaves'
import { manners, visitor, type Mover } from '../../manners'
import { busSign } from '../../busstops'
import { FALL, FALLS, G, HALL, HEDVIG, ISLE, KEEP, LANE, LINE, MATTEUS, OLAI, R, STATION, STOPS, TOWNHALL, UPPER, half, kept, level, ponds, river, ways, wet, type Ground } from './land'
import { BRICK, COPPER, CREAM, OCHRE, SLATE, cascade, church, gateTower, hall, mill, stack, station, stone, townHall } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every' | 'night' | 'waters'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { bridge: 0, square: 0, park: 0, yard: 0, stop: 0 }
const FOLK = ['#c8553d', '#3f7f8a', '#e0a83a', '#6b4f8a', '#4f7f4a', '#d98a9a', '#3f5f9a', '#efe6d2']
export const folk = (kit: Kit, p: T.Object3D, i: number) => doll(kit, p, FOLK[i % 8], { hair: ['#6d4630', '#e2c069', '#23232b', '#a8623a', '#d9d6cf'][i % 5], skin: ['#f0c09a', '#e0a878', '#8a5a3c', '#f4cda8'][i % 4], trousers: ['#33405a', '#5a4a44', '#7a8494'][i % 3], skirt: i % 5 === 1 ? '#e8d9b8' : undefined })

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.045), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.045)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#cdc1ab', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#3f5a58', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#3f5a58', 0.009, 0.07, 0.009) }
    if (i % 6 === 3 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { const g = kit.group(root, p.x, level(p.x, p.z) - 0.1, p.z); g.rotation.y = turn; kit.box(g, '#c3b69f', 0.08, p.y - level(p.x, p.z) + 0.02, w.half * 1.6) } })
}
/** Rails, and grass between them where the tram has the ground to itself. */
function rails(kit: Kit, root: T.Object3D) {
  const lay = (from: number, to: number, up: number, c: string, only: (x: number, z: number) => boolean = () => true) => { const pos: number[] = []; LINE.dots.forEach((p, i) => { const n = LINE.dots[i + 1]; if (!n || !only(p.x, p.z)) return; const q = (d: typeof p, o: number) => [d.x - d.dz * o, d.y + up, d.z + d.dx * o], [a, b, e, f] = [q(p, to), q(p, from), q(n, to), q(n, from)]; pos.push(...a, ...e, ...b, ...b, ...e, ...f) }); const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, c) }
  const lawn = (x: number, z: number) => (z < -5.5 || x < -2.2) && ways.near(x, z, (w) => w !== LINE).d > 0.1 && STOPS.every(([, [a, b]]) => Math.hypot(a - x, b - z) > 0.42)
  for (const o of [-LANE, LANE]) lay(o - 0.024, o + 0.024, 0.008, '#8fb35a', lawn); lay(-0.042, 0.042, 0.008, '#8fb35a', lawn); for (const s of [-1, 1]) lay(s * 0.157 - 0.024, s * 0.157 + 0.024, 0.008, '#8fb35a', lawn)
  for (const o of [-LANE - 0.035, 0.035 - LANE, LANE - 0.035, LANE + 0.035]) lay(o - 0.006, o + 0.006, 0.016, '#dfe3e4')
}
/** Where on the line a spot is, in units from Marielund. */
const way = journey(LINE.dots)
const mark = ([x, z]: P2) => { let at = 0, best = 99; const v = new T.Vector3(); for (let s = 0; s <= way.long; s += 0.05) { way.at(s, v); const d = Math.hypot(v.x - x, v.z - z); if (d < best) { best = d; at = s } } return at }
export const HALTS = STOPS.map(([, p]) => mark(p))

const WALLS = ['#eec25f', '#f0dcae', '#d98f6a', '#eacb7a', '#e2a55a', '#f3e6c6', '#c9785a', '#e9b978', '#dfcfa8', '#e8b04c', '#cfd0b4', '#efd08c']
type Rect = { x: number; z: number; w: number; d: number; c: number; s: number }
export function town(env: Env, ground: Ground) {
  const { kit, root, every, night } = env, water = kit.water('#2b6f8f', '#9fd2d8')
  pave(kit, root, ways, ground); bridges(kit, root); rails(kit, root); ponds(kit, root, water)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }

  // ---------- the falls: one below the upper bridge, the big one, and what is left of it round the corner ----------
  const big = cascade(kit, root, 1.72, 0.34, 0, 0.2), upper = cascade(kit, root, 1.5, 0.46, 0.34, 0.1); big.g.position.set(FALLS[0], 0, FALLS[1]); upper.g.position.set(-4.02, 0, UPPER)
  for (let i = 0; i < 26; i++) { const x = -1.75 + 1.05 * dice(i, 11), z = 2.15 - 0.62 * (x + 1.75) + 0.34 * (dice(i, 12) - 0.5); if (wet(x, z) > -0.05) continue; const r = 0.03 + 0.045 * dice(i, 13); kit.ball(root, i % 2 ? '#8d8880' : '#a39c90', r, x, 0.005, z, r * 0.7, r * 0.8) }
  const froth = Array.from({ length: 14 }, (_, i) => { const x = -1.7 + 0.95 * dice(i, 14), z = 2.12 - 0.62 * (x + 1.75) + 0.3 * (dice(i, 15) - 0.5), q = kit.live(root, x, 0.01, z); kit.ball(q, '#f4fbfc', 0.035, 0, 0, 0, 0.018); return { q, x, z, i } }).filter(({ x, z, q }) => { const on = wet(x, z) < -0.08; q.visible = on; return on })
  every((t) => { big.flow(t); upper.flow(t); froth.forEach(({ q, x, z, i }) => { const k = (t * 0.45 + dice(i, 16)) % 1; q.position.set(x + 0.14 * k, 0.012, z - 0.09 * k); q.scale.setScalar(Math.max(0.01, Math.sin(k * Math.PI))) }) })
  // After dark they are lit, in one colour after the other.
  const LIGHTS = ['#3fb6ff', '#8a6bff', '#ff5fa8', '#ffb03f', '#4fe0a0'].map((c) => new T.Color(c)), mix = new T.Color(); const glow = (t: number, f: { tint: (c: T.Color, k: number) => void }, o: number, more = 0) => { const k = Math.max(night(), more), u = t * 0.22 + o, i = Math.floor(u); f.tint(mix.copy(LIGHTS[i % 5]).lerp(LIGHTS[(i + 1) % 5], ramp(u - i, 0.55, 1)), k) }
  const button = { on: 0 }; every((t) => { glow(t * (1 + 2 * button.on), big, 0, button.on); glow(t, upper, 2) })

  // ---------- the mills round the water ----------
  const taken: Rect[] = [], block = (x: number, z: number, w: number, d: number, turn = 0) => taken.push({ x, z, w, d, c: Math.cos(turn), s: Math.sin(turn) })
  const quad = (wall: string, pts: P2[], h: number, floors: number, look: Parameters<typeof mill>[6] = {}) => { const x = pts.map((p) => p[0]), z = pts.map((p) => p[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...z), d = Math.max(...z); block((a + b) / 2, (c + d) / 2, b - a, d - c); const g = mill(kit, root, wall, pts, h + 0.12, floors, look); g.position.y = Math.min(...pts.map(([u, v]) => Math.max(ground(u, v), 0.3))) - 0.1; return g }
  quad(BRICK, [[-2.42, 0.42], [-2.12, 0.12], [-1.86, 0.62], [-1.98, 0.98]], 0.36, 3, { roof: SLATE }); quad(OCHRE, [[-3.0, -1.12], [-2.44, -1.0], [-2.5, -1.75], [-3.06, -1.9]], 0.58, 4)
  quad('#d8875f', [[-5.62, -0.42], [-5.02, -0.98], [-4.72, -0.28], [-5.2, 0.1]], 0.5, 4, { roof: SLATE }); quad(CREAM, [[-4.62, 1.22], [-3.86, 1.28], [-3.72, 1.92], [-4.5, 2.02]], 0.82, 6)
  quad(BRICK, [[-3.12, -3.45], [-2.72, -3.8], [-3.5, -4.55], [-3.9, -4.1]], 0.42, 3); quad(OCHRE, [[-5.3, -2.25], [-5.7, -2.55], [-6.35, -1.95], [-5.9, -1.5]], 0.46, 4)
  // The boiler house, where they play now. In December the four lamps on its roof are an Advent candlestick; until then they are just lamps.
  quad('#c0694e', [[-5.12, 0.34], [-4.72, 0.02], [-4.42, 0.62], [-4.86, 0.98]], 0.34, 2, { roof: SLATE, rise: 0.05 }); put(stack(kit, root, 1.15, 0.075), [-5.3, 0.55]); block(-5.3, 0.55, 0.2, 0.2); for (let i = 0; i < 4; i++) kit.box(root, kit.glow('#ffe2a0', '#e9e2cf'), 0.035, 0.13, 0.035, -4.93 + i * 0.1, G + 0.38, 0.33 + i * 0.09)
  put(hall(kit, root), HALL, 0.1); put(gateTower(kit, root), [-0.2, 2.35], 0.62); for (const [x, z, w, d] of KEEP) block(x, z, w * 2, d * 2); block(3.05, -0.6, 0.35, 0.12)
  put(townHall(kit, root), TOWNHALL, -0.5); put(church(kit, root, '#f0cf86', COPPER, 'dome', 0.58), HEDVIG, 0.35); put(church(kit, root, '#f6ecd2', SLATE, 'hood', 0.68), OLAI, -0.25); put(church(kit, root, '#a9543f', '#5f8f80', 'spire', 0.72), MATTEUS, -0.25, 1, ground(...MATTEUS) - 0.02); put(carries(station(kit, root), 'malmo'), STATION, -0.49, 1, ground(...STATION) - 0.02)
  // Walls of the island and its two bridges; the third is for walking, right on the edge of the fall.
  kit.area(root, '#b7a88c', ISLE.map(([x, z]) => [-3.68 + (x + 3.68) * 1.04, -0.12 + (z + 0.12) * 1.03] as P2), { y: 0.1, h: G - 0.1 - 0.012, soft: false })
  const deck = (x0: number, z0: number, x1: number, z1: number, w: number, y: number, piers: number) => { const L = Math.hypot(x1 - x0, z1 - z0), g = kit.group(root, (x0 + x1) / 2, y, (z0 + z1) / 2); g.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); kit.box(g, '#a98d68', L, 0.025, w, 0, -0.025, 0); for (const s of [-1, 1]) { kit.box(g, '#3f5a58', L, 0.01, 0.01, 0, 0.085, s * w * 0.47); for (let i = 0; i <= Math.round(L / 0.12); i++) kit.box(g, '#3f5a58', 0.008, 0.09, 0.008, (i / Math.round(L / 0.12) - 0.5) * L, 0, s * w * 0.47) } for (let i = 1; i <= piers; i++) kit.box(g, '#b7a88c', 0.06, 0.42, w * 0.8, (i / (piers + 1) - 0.5) * L, -0.44, 0) }
  deck(-3.86, FALL - 0.2, -1.8, FALL - 0.2, 0.24, G + 0.075, 3); deck(-3.4, -0.62, -2.88, -0.62, 0.17, G + 0.02, 0)
  kit.box(root, '#cbbd9f', 0.76, 0.05, 1.0, -2.5, G - 0.03, -0.38)

  // ---------- houses: a mill where there is river, stone where there is a street, and a garden where there is room ----------
  const inside = (r: Rect, x: number, z: number, more: number) => { const u = (x - r.x) * r.c - (z - r.z) * r.s, v = (x - r.x) * r.s + (z - r.z) * r.c; return Math.abs(u) < r.w / 2 + more && Math.abs(v) < r.d / 2 + more }
  /** Where people walk along the tram, between the concert hall and the town hall. */
  const walked = (x: number, z: number, more: number) => x > 0 && z > 0.8 && z < 3.8 && ways.near(x, z, (w) => w === LINE).d < 0.47 + more
  const spots = (r: Rect): P2[] => [-1, -0.5, 0, 0.5, 1].flatMap((a) => [-1, 0, 1].map((b): P2 => [r.x + (a * r.w * r.c + b * r.d * r.s) / 2, r.z + (-a * r.w * r.s + b * r.d * r.c) / 2]))
  const free = (r: Rect, gap: number, road = 0.1, bank = 0.1) => { const q = spots(r); return q.every(([x, z]) => Math.hypot(x, z) < R - 0.35 && wet(x, z) > bank && ways.near(x, z).d > road && !walked(x, z, 0) && STOPS.every(([, [a, b]]) => Math.hypot(a - x, b - z) > 0.36) && taken.every((o) => !inside(o, x, z, gap))) && taken.every((o) => Math.hypot(o.x - r.x, o.z - r.z) > 2.2 || spots(o).every(([x, z]) => !inside(r, x, z, gap))) }
  const low = (r: Rect) => Math.min(...spots(r).map(([x, z]) => ground(x, z))), steep = (r: Rect) => { const h = spots(r).map(([x, z]) => ground(x, z)); return Math.max(...h) - Math.min(...h) }
  const roofs: [number, number, number][] = []
  river.getSpacedPoints(60).forEach((p, i, l) => { const n = l[Math.min(60, i + 1)], o = l[Math.max(0, i - 1)], a = Math.atan2(-(n.z - o.z), n.x - o.x); if (p.x > 7.4 || i % 2) return
    for (const s of [-1, 1]) { const d = 0.34 + 0.06 * dice(i, s), w = 0.46 + 0.1 * dice(i, s + 3), off = half(p.x) + 0.14 + d / 2, r: Rect = { x: p.x + Math.sin(a) * off * s, z: p.z + Math.cos(a) * off * s, w, d, c: Math.cos(a), s: Math.sin(a) }; if (!free(r, 0.02, 0.08, 0.06)) continue; taken.push(r); const h = 0.42 + 0.26 * dice(i, s + 5), g = mill(kit, root, [OCHRE, BRICK, CREAM, '#d8875f', '#e9b553'][(i + s + 9) % 5], [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], h + 0.1, h > 0.55 ? 5 : 4, { roof: dice(i, s) > 0.5 ? SLATE : undefined, seed: i }); g.position.set(r.x, low(r) - 0.1, r.z); g.rotation.y = a; roofs.push([r.x, low(r) + h, r.z]) } })
  const rim = (x: number, z: number) => { const L = [[-7.55, 1.2], [-3.5, 6.85], [2.9, 9.25], [7.3, 3.4], [8.2, -1.7], [4.95, -4.4], [0, -6.8], [-4.3, -8], [-6.5, -3.5]]; let on = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > z !== L[j][1] > z && x < L[i][0] + ((z - L[i][1]) * (L[j][0] - L[i][0])) / (L[j][1] - L[i][1])) on = !on; return on }
  let nr = 0; const roof = eaves()
  const build = (r: Rect, turn: number, town: boolean, gap: number) => { nr++; if (!free(r, gap)) return false; if (steep(r) > 0.12 || (!town && !roof(r.x, r.z, r.w, r.d, turn, r.w > 0.5))) return false; taken.push(r); const y = low(r) - 0.015
    if (town) { const h = 0.36 + 0.2 * dice(nr, 2); put(stone(kit, root, WALLS[(nr * 5) % 12], r.w - 0.02, h, r.d, nr), [r.x, r.z], turn, 1, y); roofs.push([r.x, y + h, r.z]) }
    else if (r.w > 0.5) { kit.block(root, ['#e3cfa2', '#cf9474', '#d9d5c4', '#e6bd74'][nr % 4], r.w, 0.34 + 0.12 * (nr % 2), r.d, r.x, r.z, { y, turn, roof: SLATE }) }
    else { home(kit, root, nr % 3 === 1 ? 'ochre' : nr % 3 ? 'falu' : 'town', r.x, r.z, { w: r.w, d: r.d, h: 0.17, y, turn, i: nr, chimney: nr % 2 === 0, wall: nr % 7 === 3 ? '#efe6d2' : undefined }); roofs.push([r.x, y + 0.3, r.z]) } return true }
  for (const w of ways.all) { if (w.rail) continue; for (const s of [-1, 1]) for (let i = 2; i < w.dots.length - 1; ) { const p = w.dots[i], town = rim(p.x - p.dz * s * 0.4, p.z + p.dx * s * 0.4), flats = !town && dice(i, nr) > 0.8, W = town ? 0.36 + 0.2 * dice(i, s + nr) : flats ? 0.64 : 0.26, D = town ? 0.3 : flats ? 0.26 : 0.34, off = w.half + (town ? (w === LINE && p.x > -2 && p.z > 0.4 && p.z < 4 ? 0.48 : 0.12) : 0.2 + 0.1 * dice(i, 3)) + D / 2, turn = Math.atan2(-p.dz, p.dx) + (s > 0 ? 0 : Math.PI) + Math.PI
      // The front looks at the street.
      const ok = !p.open && build({ x: p.x - p.dz * s * off, z: p.z + p.dx * s * off, w: W, d: D, c: Math.cos(turn), s: Math.sin(turn) }, turn, town, town ? 0.004 : 0.09); i += ok ? Math.ceil((W + (town ? 0 : 0.24)) / 0.1) : 1 } }
  // What is left inside the blocks: yards with a house at the back, and the suburbs.
  for (let i = 0; i < 1500; i++) { const a = dice(i, 21) * TAU, d = Math.sqrt(dice(i, 22)) * (R - 0.6), x = Math.cos(a) * d, z = Math.sin(a) * d, town = rim(x, z); if (!town && dice(i, 23) > 0.42) continue; const near = ways.near(x, z, (w) => !w.rail); if (near.d > (town ? 1.3 : 1.7)) continue; const turn = near.dir + (dice(i, 24) > 0.6 ? Math.PI / 2 : 0); build({ x, z, w: town ? 0.4 : 0.26, d: town ? 0.28 : 0.34, c: Math.cos(turn), s: Math.sin(turn) }, turn, town, town ? 0.05 : 0.16) }

  // ---------- trees: two rows along every promenade, because somebody laid out half a ring of them ----------
  const planted: P2[] = [], plant = (x: number, z: number, h: number, i: number, room: number, road = 0.16) => { if (Math.hypot(x, z) > R - 0.25 || kept(x, z, 0.06) || wet(x, z) < 0.13 || ways.near(x, z).d < road || walked(x, z, 0.12) || STOPS.some(([, [a, b]]) => Math.hypot(a - x, b - z) < 0.42) || taken.some((r) => inside(r, x, z, h * 0.3)) || planted.some(([a, b]) => Math.hypot(a - x, b - z) < room)) return false; planted.push([x, z]); const y = ground(x, z) - 0.015; if (i % 9 === 4 && h > 0.4) kit.spruce(root, x, z, h * 1.15, y); else if (i % 6 === 1) kit.tree(root, x, z, h * 0.95, y, '#8fbf5a'); else oak(kit, root, x, z, y, h, i); return true }
  for (const name of ['nprom', 'sprom', 'eprom', 'tram'] as const) { const w = ways.way(name); for (let i = 2; i < w.dots.length; i += 3) for (const s of [-1, 1]) { const p = w.dots[i], o = w.half + 0.2; if (p.open || (name === 'tram' && p.x > -2 && p.z > -5)) continue; plant(p.x - p.dz * s * o, p.z + p.dx * s * o, 0.36 + 0.06 * dice(i, s), i * 6, 0.26) } }
  for (let i = 0; i < 2600; i++) { const a = dice(i, 31) * TAU, d = Math.sqrt(dice(i, 32)) * R, x = Math.cos(a) * d, z = Math.sin(a) * d, west = x < -6.5 && z < -4.6 && x > -10.5; if (!west && dice(i, 33) > (rim(x, z) ? 0.35 : d > 11 ? 0.85 : 0.5)) continue; plant(x, z, 0.34 + 0.16 * dice(i, 34), i, west ? 0.3 : 0.36) }

  // ---------- small things ----------
  flag(kit, root, 2.95, G - 0.02, -0.6, 0.55); platforms(kit, root)
  const pots = roofs.filter((_, i) => i % 17 === 4).slice(0, 10).map(([x, y, z], i) => ({ x, y: y + 0.12, z, i, puffs: [0, 1].map(() => { const q = kit.live(root); kit.ball(q, '#f3f1ea', 0.04); return q }) })); every((t) => pots.forEach(({ x, y, z, i, puffs }) => puffs.forEach((q, k) => { const u = (t * 0.12 + k / 2 + dice(i, 71)) % 1; q.position.set(x + 0.16 * u, y + 0.45 * u, z); show(q, Math.min(1, u * 6) * (1 - u), 0.6 + 1.2 * u) })))
  traffic(env, ground); people(env, ground); afloat(env)
  return { big, button }
}
export type Town = ReturnType<typeof town>

/** At every stop a low platform on each side, a shelter, and a board with the name. */
function platforms(kit: Kit, root: T.Object3D) {
  const v = new T.Vector3(), w = new T.Vector3()
  HALTS.forEach((s, i) => { way.at(s, v); way.at(s + 0.1, w); const turn = Math.atan2(-(w.z - v.z), w.x - v.x), g = kit.group(root, v.x, v.y, v.z); g.rotation.y = turn
    for (const o of [-1, 1]) { kit.box(g, '#cfc6b4', 0.62, 0.05, 0.12, 0, -0.012, o * 0.262); kit.box(g, '#ffffff', 0.62, 0.006, 0.014, 0, 0.038, o * 0.211); if (i % 2 === (o > 0 ? 0 : 1) || i === 0 || i === HALTS.length - 1) { for (const x of [-0.12, 0.12]) kit.rod(g, '#3f5a58', [x, 0.03, o * 0.307], [x, 0.21, o * 0.307], 0.007); kit.box(g, '#3f5a58', 0.32, 0.014, 0.11, 0, 0.205, o * 0.282) } }
    const o = i % 2 ? 1 : -1; kit.rod(g, '#6d7480', [0.26, 0.03, o * 0.297], [0.26, 0.27, o * 0.297], 0.006); busSign(kit, g, 'ostergotland', [STOPS[i][0], '3'], 0.11, 0.26, 0.3, o * 0.297) })
}

/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string) => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. Nothing but trams on Drottninggatan. */
const DRIVES: [string[], string, number][] = [[['kung'], '#c8402f', 3], [['kung'], '#f1ede2', 40], [['-kung'], '#3f7fc0', 12], [['-kung'], 'bus 10 Vrinnevisjukhuset', 52], [['sprom', '-eprom'], 'bus 12 Abborreberg', 5], [['sprom', '-eprom'], '#e9b63e', 38], [['eprom', '-sprom'], '#5a9a6c', 20], [['eprom', '-sprom'], '#2f4a66', 50], [['nprom'], 'bus 420 Kolmården', 8], [['-nprom'], '#c9ccd0', 30], [['eprom'], '#8a2f3a', 18], [['-eprom'], 'bus 13 Trumpetaregatan', 44], [['riks'], '#4f8a8a', 26], [['-riks'], '#f1ede2', 48], [['albr', '-eprom'], '#3f78b5', 10], [['eprom', '-albr'], '#d9a83e', 36], [['-lind', '-eprom'], '#c8553d', 15], [['sjot'], '#e0a83a', 6], [['-sode', '-sprom'], '#2f5490', 33], [['-hage', '-sprom'], '#efe6d2', 22]]
/** Six trams on line 3. They stop everywhere, and at the ends the driver walks to the other cab. */
/** Where the ride stops. The everyday trams stop everywhere. */
const CALLS = ['Marielund', 'Centralstation', 'Rådhuset', 'Söder Tull', 'Väster Tull', 'Lokegatan']
const TRAMS = 6, SPEED = 1.15, WAIT = 2.6, TURN = 6, SOFT = 0.7
const LEGS = HALTS.slice(1).map((s, i) => s - HALTS[i]), RUN = LEGS.map((l) => l / SPEED + SOFT), ONE = RUN.reduce((a, b) => a + b, 0) + WAIT * (LEGS.length - 1) + TURN
/** Seconds since it left the end → how far along the line it is. */
const trip = (t: number) => { for (let i = 0; i < LEGS.length; i++) { if (t < RUN[i]) { const u = t / RUN[i], e = SOFT / RUN[i], k = u < e ? (u * u) / (2 * e) : u > 1 - e ? 1 - e - (1 - u) ** 2 / (2 * e) : u - e / 2; return HALTS[i] + (LEGS[i] * k) / (1 - e) } t -= RUN[i]; const rest = i === LEGS.length - 1 ? TURN : WAIT; if (t < rest) return HALTS[i + 1]; t -= rest } return HALTS[HALTS.length - 1] }
function traffic({ kit, root, every, waters }: Env, ground: Ground) {
  // For whoever has a ticket: on the right on the way out, and every tram and every stop is a place to get on.
  const guest = visitor([0.3, 0.07]), v0 = new T.Vector3(), v1 = new T.Vector3(), yard = carries(kit.live(root), 'tram-norrkoping')
  waters('tram-norrkoping', { lane: onRails([[{ long: way.long, at: (s) => { way.at(Math.max(0, s - 0.05), v0); way.at(Math.min(way.long, s + 0.05), v1); const d = Math.hypot(v1.x - v0.x, v1.z - v0.z) || 1, x = (v0.x + v1.x) / 2, z = (v0.z + v1.z) / 2; return { x: x - ((v1.z - v0.z) / d) * LANE, y: (v0.y + v1.y) / 2 + 0.012, z: z + ((v1.x - v0.x) / d) * LANE } } }, STOPS[0][1], STOPS.at(-1)![1]]], STOPS.filter(([name]) => CALLS.includes(name)).map(([name, [x, z]]) => [x, z, name])), size: 1, far: 1.5, hills: ground, watch: guest.watch })
  const ROUND = 70, cars = DRIVES.map(([names, what, from]) => { const path = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    if (what.startsWith('bus')) { g = kit.live(root); bus(kit, g, 'ostgota', { len: 0.44, h: 0.15, w: 0.112, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 } else g = kit.car(root, what)
    return { path, g, from, size, axle, speed: Math.max(0.5, (path.long + 1) / ROUND) } })
  const STREET: Mover[] = cars.map(({ path, g, from, size, axle, speed }, i) => ({ on: g, size: DRIVES[i][1].startsWith('bus') ? [0.24, 0.06] : [0.11, 0.045], place: (t) => { const s = ((t + from) % ROUND) * speed; g.visible = s < path.long; if (g.visible) { path.put(g, s, 0.066, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, path.long - s), 0.05, 0.4))) } } }))
  const LINE3: Mover[] = Array.from({ length: TRAMS }, (_, i) => { const g = tram(kit, yard); g.scale.setScalar(0.92); return { on: g, size: [0.3, 0.06], first: true, place: (t) => { const k = (t + (i * 2 * ONE) / TRAMS + 4) % (2 * ONE), back = k > ONE, u = back ? k - ONE : k, s0 = trip(u), s = back ? HALTS[0] + HALTS[HALTS.length - 1] - trip2(u) : s0
    // It leaves the end on the track it came in on, and changes over straight away.
    const gone = Math.abs(s - (back ? HALTS[HALTS.length - 1] : HALTS[0])), lane = LANE * (2 * ramp(gone, 0.45, 1.1) - 1); way.put(g, s, back ? -lane : lane, 0.012, 0.16) } } })
  const rail = ways.way('rail'), track = journey(rail.dots), sets = [{ s: train(kit, root, 'ostgota', 3, { to: ['Norrköping C', 'Tranås'] }), v: 1.4 }, { s: turns(kit, root, every, 4, ['snall', 'sj']), v: 1.8 }], GAP = 0.47
  let stop = 0, best = 9; const v = new T.Vector3(); for (let s = 0; s < track.long; s += 0.1) { track.at(s, v); const d = Math.hypot(v.x - STATION[0], v.z - STATION[1]); if (d < best) { best = d; stop = s } }
  const RAILS: Mover = { on: sets.flatMap((q) => q.s), size: [0.24, 0.08], first: true, place: (t) => {
    const REST = 6, halves = (len: number, v: number) => (track.long - len) / v + REST, a = halves(sets[0].s.length * GAP, 1.4), b = halves(sets[1].s.length * GAP, 1.8), all = a + b + 12, k = (t + 14) % all
    sets.forEach(({ s: set, v }, j) => { const len = set.length * GAP, long = track.long - len, at = Math.min(long - 1, Math.max(1, (j ? track.long - stop : stop) - len / 2)), q = j ? k - a - 6 : k, h = at / v, end = long / v + REST, s0 = q < h ? at * Math.sin((Math.max(0, Math.min(1, q / h)) * Math.PI) / 2) : q < h + REST ? at : at + (long - at) * (1 - Math.cos((Math.min(1, (q - h - REST) / ((long - at) / v)) * Math.PI) / 2)), s = j ? long - s0 : s0
      set.forEach((c, i) => { track.put(c, s + GAP / 2 + (set.length - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = q >= 0 && q < end }) })
  } }
  every(manners([RAILS, guest.mover, ...LINE3, ...STREET]))
}
/** The same journey from the other end. */
const trip2 = (t: number) => { const far = HALTS[HALTS.length - 1], legs = [...LEGS].reverse(), run = [...RUN].reverse(); let at = 0; for (let i = 0; i < legs.length; i++) { if (t < run[i]) { const u = t / run[i], e = SOFT / run[i], k = u < e ? (u * u) / (2 * e) : u > 1 - e ? 1 - e - (1 - u) ** 2 / (2 * e) : u - e / 2; return HALTS[0] + at + (legs[i] * k) / (1 - e) } t -= run[i]; at += legs[i]; const rest = i === legs.length - 1 ? TURN : WAIT; if (t < rest) return HALTS[0] + at; t -= rest } return far }

function people({ kit, root, every }: Env, ground: Ground) {
  const v = new T.Vector3(), w = new T.Vector3(), loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  const beside = (from: number, to: number, o: number): P2[] => LINE.dots.filter((p, i) => i % 5 === 0 && p.z > from && p.z < to && p.x > -2).map((p) => [p.x - p.dz * o, p.z + p.dx * o])
  // [where, whose show wants the place, how fast, how many, how high]
  const walks: [P2[], keyof typeof busy | undefined, number, number, number?][] = [[[[-3.62, FALL - 0.25], [-2.2, FALL - 0.25], [-2.2, FALL - 0.15], [-3.62, FALL - 0.15]], 'bridge', 0.03, 4, G + 0.077], [[[-2.78, -0.72], [-2.24, -0.72], [-2.24, -0.02], [-2.78, -0.02]], 'square', 0.035, 3, G + 0.022], ...([-0.34, 0.34] as const).flatMap((o): [P2[], undefined, number, number][] => [[beside(0.95, 3.55, o).concat(beside(0.95, 3.55, o + Math.sign(o) * 0.135).reverse()), undefined, 0.012, 5]])]
  const out = walks.flatMap(([pts, whose, speed, n, y], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const d = folk(kit, root, i + j * 3), arms = [-1, 1].map((s) => limb(kit, d, FOLK[(i + j * 3) % 8], s)); return { d, arms, c, whose, speed, y, from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, y, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, whose ? 1 - busy[whose] : 1, 0.34); d.position.set(v.x, (y ?? ground(v.x, v.z) + 0.004) + 0.008 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Those who wait for number 3 stand still, and look the way it comes from.
  HALTS.forEach((s, i) => { way.at(s, v); way.at(s + 0.1, w); const dx = (w.x - v.x) * 10, dz = (w.z - v.z) * 10; for (const o of [-1, 1]) for (let k = 0; k < (i % 3 ? 1 : 2); k++) { const u = -0.1 - 0.12 * k, d = folk(kit, root, i * 3 + k + (o > 0 ? 1 : 4)); d.scale.setScalar(0.33); d.position.set(v.x + dx * u - dz * o * 0.277, v.y + 0.04, v.z + dz * u + dx * o * 0.277); d.rotation.y = Math.atan2(dz * o, -dx * o) + 0.7 * (dice(i, k) - 0.5); d.userData.live = false } })
}
/** The river below the falls: ducks, somebody with a fishing rod, and boats in the harbour. */
function afloat({ kit, root, every }: Env) {
  const boat = rowboat(kit, root, '#3f7f8a', 0.34), man = folk(kit, boat, 3); man.scale.setScalar(0.3); man.position.set(-0.03, 0.03, 0); man.rotation.y = Math.PI / 2; kit.rod(boat, '#7a5236', [0.02, 0.1, 0.02], [0.24, 0.24, 0.08], 0.004); every((t) => { boat.position.set(1.72, 0.02 + 0.006 * Math.sin(t), -2.15 + 0.02 * Math.sin(t * 0.4)); boat.rotation.y = 0.9 + 0.1 * Math.sin(t * 0.3) })
  const ducks = Array.from({ length: 5 }, (_, i) => { const d = kit.live(root); kit.ball(d, i % 2 ? '#7a6a58' : '#c9c2b4', 0.03, 0, 0.01, 0, 0.018, 0.02); kit.ball(d, i % 2 ? '#2f7a55' : '#7a6248', 0.014, 0.026, 0.034, 0); return d }); every((t) => ducks.forEach((d, i) => { const a = t * 0.12 + i * 0.8; d.position.set(0.05 + 0.3 * Math.cos(a) + 0.06 * i, 0.004, 0.72 - 0.28 * Math.cos(a) - 0.05 * i + 0.05 * Math.sin(a)); d.rotation.y = Math.sin(a) > 0 ? 2.4 : -0.7 }))
  for (const [x, z, turn, len] of [[8.7, 1.72, -0.7, 0.4], [9.35, 2.12, -0.55, 0.34], [9.9, 2.35, -0.5, 0.42]] as const) { const b = sloop(kit, root, len); b.position.set(x, 0.02, z); b.rotation.y = turn }
  const sail = sloop(kit, root, 0.5); every((t) => { const a = t * 0.07; sail.position.set(11.2 + 0.7 * Math.cos(a), 0.02, 3.75 + 0.32 * Math.sin(a)); sail.rotation.y = Math.atan2(-0.32 * Math.cos(a), -0.7 * Math.sin(a)) })
  const gulls = Array.from({ length: 4 }, () => kit.gull(root, 0, 0, 0, 0.45)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 1 + 0.35 * i; g.position.set(9.6 + Math.cos(a) * r, 1.5 + 0.2 * i, 2.4 + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}

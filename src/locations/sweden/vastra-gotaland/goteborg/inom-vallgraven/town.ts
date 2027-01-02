// The stone town inside the zigzag, its trams, its boats and everybody who is waiting for one of them.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { known } from '@/engine/answers'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { flag, limb } from '../../../shared'
import { train, turns } from '../../../vehicles'
import { COPPER, PLANK, cityHall, cityTheatre, crane, flats, glazier, paddan, shuttleBoat, spire, station, stone, tram, works } from '../models'
import { leafy } from '../quick'
import { person } from '../town'
import { BANK, CANAL, FISH, G, GERMAN, KEEP, MOAT, R, STATION, THEATRE, TORG, a, garden, green, heden, kept, open, road, trams, ways, wet, type Ground } from './land'
import { busy } from './stage'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** One tram is this much bigger here than on the map of the whole city, and this far from the middle of its street. */
const BIG = 1.22, LANE = 0.092
const SALU = a(7035.5, 9679)

/** Rails in every street with trams, and the wires over them. */
function tracks(kit: Kit, root: T.Object3D) {
  for (const w of trams()) { const pos: number[] = []
    for (const s of [-LANE - 0.043, -LANE + 0.043, LANE - 0.043, LANE + 0.043]) w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!n) return; const q = (d: typeof p, o: number) => [d.x - d.dz * o, d.y + 0.006, d.z + d.dx * o], [b, c, d, e] = [q(p, s + 0.007), q(p, s - 0.007), q(n, s + 0.007), q(n, s - 0.007)]; pos.push(...b, ...d, ...c, ...c, ...d, ...e) })
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, '#d3d9dd')
    for (let i = 9; i < w.dots.length; i += 19) { const p = w.dots[i], e = w.half + 0.05; if (p.open || Math.hypot(p.x, p.z) > R - 0.4 || road(p.x, p.z, w.name).d < 0.35) continue; for (const s of [-1, 1]) { const x = p.x - p.dz * s * e, z = p.z + p.dx * s * e; if (open(x, z, 0.1) || wet(x, z) < 0.05) continue; kit.rod(root, '#5b636c', [x, p.y - 0.06, z], [x, p.y + 0.44, z], 0.007); kit.rod(root, '#5b636c', [x, p.y + 0.42, z], [p.x, p.y + 0.385, p.z], 0.003) } } }
}

const STONES = ['#e6c583', '#d99a66', '#efdfb8', '#cf8a62', '#f2ead6', '#bd6a50', '#dfb873', '#e9cfae', '#c97f5a', '#dccaa6', '#d3d5ca', '#eacb90']
interface Lot { x: number; z: number; w: number; d: number; turn: number }
/** Do two houses stand in each other? Both may be turned. */
function clash(a: Lot, b: Lot) {
  const dx = b.x - a.x, dz = b.z - a.z; if (Math.hypot(dx, dz) > (Math.hypot(a.w, a.d) + Math.hypot(b.w, b.d)) / 2) return false
  for (const t of [a.turn, a.turn + Math.PI / 2, b.turn, b.turn + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), reach = (o: Lot) => (Math.abs(Math.cos(o.turn) * c - Math.sin(o.turn) * s) * o.w + Math.abs(Math.sin(o.turn) * c + Math.cos(o.turn) * s) * o.d) / 2; if (Math.abs(dx * c + dz * s) > reach(a) + reach(b) - 0.004) return false }
  return true
}
type Kind = 'stone' | 'flats' | 'works'
/** Stone inside the moat and down the Avenue, glass and concrete by the railway, sheds and new flats across the river. */
const kind = (x: number, z: number): Kind => z < -7.2 && x > 3 ? 'flats' : z < -9 && x < 2 ? (Math.sin(x * 2.3 + z) > 0.2 ? 'works' : 'flats') : x < -12 && z < 6 ? 'flats' : 'stone'
const SIZE: Record<Kind, [number, number, number]> = { stone: [0.54, 0.26, 0.44], flats: [0.66, 0.4, 0.42], works: [0.8, 0.5, 0.5] }


export function town(world: Env, ground: Ground) {
  const { kit, root } = world; pave(kit, root, ways, ground); tracks(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }, low = (x: number, z: number, r = 0.3) => Math.min(...[[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([u, v]) => ground(x + u, z + v)))
  // The exchange, the German church with its bells, the station, the theatre and the market hall.
  put(cityHall(kit, root, true), [-0.18, -2.72], 0, 1.5, low(-0.18, -2.72)); put(spire(kit, root, '#d8a878', COPPER, 1.25, 1.3), GERMAN, Math.PI, 1.25, low(...GERMAN)); put(station(kit, root), STATION, Math.PI, 1.45, low(...STATION)); put(cityTheatre(kit, root), THEATRE, 0.5, 0.95, low(...THEATRE)); square(kit, root, ground)
  { const g = put(kit.group(root), SALU, 0.5, 1, low(...SALU)); kit.box(g, '#d9a860', 0.84, 0.26, 0.4); const v = kit.mesh(g, new T.CylinderGeometry(0.2, 0.2, 0.82, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), COPPER, 0, 0.25, 0); v.scale.y = 0.8; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) kit.box(g, kit.window, 0.08, 0.14, 0.012, (i - 2.5) * 0.13, 0.06, s * 0.201) }

  // ---------- houses: along the streets first, and then a yard behind them ----------
  const lots: Lot[] = KEEP.map(([x, z, w, d]) => ({ x, z, w: w * 2, d: d * 2, turn: 0 })), salu: Lot = { x: SALU[0], z: SALU[1], w: 0.95, d: 0.52, turn: 0.5 }; lots.push(salu); let nr = 0; const glass = glazier(kit); const fixed = lots.length
  /** The height to build at, or -9 where there is no room. Everything is one question, so the answers can be ready beforehand. */
  const fits = known((x: number, z: number, w: number, d: number, turn: number, gap: number) => {
    if (Math.hypot(x, z) + Math.hypot(w, d) / 2 > R - 0.3 || wet(x, z) < 0.3) return -9
    const c = Math.cos(turn), s = Math.sin(turn), l = { x, z, w, d, turn }; if (lots.some((o) => clash(l, o))) return -9
    let y = 9, top = -9; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const p = x + u * w * c + v * d * s, q = z - u * w * s + v * d * c; if (wet(p, q) < 0.14 || green(p, q) || open(p, q, 0) || road(p, q).d < gap) return -9; if (v && Math.abs(u) === 0.5) { const h = ground(p, q); y = Math.min(y, h); top = Math.max(top, h) } }
    return top - y > 0.3 ? -9 : y })
  const build = ({ x, z, w, d, turn }: Lot, k: Kind, gap: number) => {
    const y = fits(x, z, w, d, turn, gap); if (y < -5) return false; lots.push({ x, z, w, d, turn }); const i = nr++, tall = 0.5 + 0.24 * dice(i, 2), S = 1.25, old = Math.hypot(x + 1, z - 1) < 8
    if (k === 'stone') put(stone(glass.kit, root, STONES[(i * 5) % 12], (w - 0.03) / S, (old ? tall : tall + 0.08) / S, (d - 0.03) / S, i), [x, z], turn, S, y - 0.01)
    else if (k === 'works') put(works(glass.kit, root, ['#b5654a', '#9c5a44', '#c9b08a'][i % 3], w - 0.04, 0.24, d - 0.04), [x, z], turn, 1, y - 0.01)
    else put(flats(glass.kit, root, ['#cfd6d8', '#b9a58c', '#a8b6bd', '#d9cdb8', '#b9694f'][i % 5], w - 0.04, 0.5 + 0.45 * dice(i, 3), d - 0.03), [x, z], turn, 1, y - 0.01)
    return true
  }
  for (const w of ways.all) if (!w.rail) for (const s of [-1, 1]) for (let i = 1; i < w.dots.length - 2; ) {
    const p = w.dots[i], k = kind(p.x - p.dz * s * 0.5, p.z + p.dx * s * 0.5), [b, more, d] = SIZE[k], wide = b + more * dice(i, s + nr), m = w.dots[Math.min(w.dots.length - 1, i + Math.round(wide / 0.2))]; if (p.open) { i += 2; continue }
    const off = w.half + 0.1 + d / 2; i += build({ x: m.x - m.dz * s * off, z: m.z + m.dx * s * off, w: wide, d, turn: Math.atan2(-m.dz, m.dx) + (s > 0 ? 0 : Math.PI) }, k, 0.03) ? Math.ceil(wide / 0.1) : 1
  }
  for (let i = 0; i < 3000; i++) { const t = i * 2.39996, r = Math.sqrt(i / 3000) * (R - 0.6), x = Math.cos(t) * r, z = Math.sin(t) * r; if (dice(i, 7) > 0.85 || wet(x, z) < 0.3 || kept(x, z, 0.1) || green(x, z)) continue; const k = kind(x, z), e = road(x, z), [w, more, d] = SIZE[k]; if (k !== 'stone' && e.d > 1 && dice(i, 6) > 0.5) continue; build({ x, z, w: w + more * dice(i, 8) * 0.6, d, turn: (e.d < 2 ? e.dir : dice(i, 5) * 3) + (dice(i, 9) > 0.75 ? Math.PI / 2 : 0) }, k, 0.08) }
  glass.done()
  const homes = lots.slice(fixed - 1), roomy = (x: number, z: number, r: number) => homes.every((o) => { const c = Math.cos(o.turn), s = Math.sin(o.turn), dx = x - o.x, dz = z - o.z; return Math.abs(dx * c - dz * s) > o.w / 2 + r || Math.abs(dx * s + dz * c) > o.d / 2 + r })

  // ---------- trees in July, and roses ----------
  const planted: P2[] = [], LEAF = ['#6fae4f', '#62a24a', '#7cb857', '#589a48', '#74b05a'], room = known((x: number, z: number, gap: number, near: number) => Math.hypot(x, z) < R - 0.3 && wet(x, z) > 0.14 && !kept(x, z, 0.07) && !open(x, z, 0.1) && road(x, z).d > near && planted.every(([p, q]) => Math.hypot(p - x, q - z) > gap) && roomy(x, z, 0.1)), tree = (x: number, z: number, h: number, gap = 0.3, near = 0.24) => { if (!room(x, z, gap, near)) return; planted.push([x, z]); const k = dice(x, z), y = ground(x, z) - 0.02; if (k > 0.94 && garden(x, z)) kit.spruce(root, x, z, h * 1.2, y, { color: '#3f7350' }); else leafy(kit.tree(root, x, z, h, y, LEAF[Math.floor(k * 97) % 5])) }
  for (const [name, from, to, step] of [['tallen', 0.5, 14, 4], ['tavenyn', 5.5, 15, 5], ['allen', 1, 9, 5], ['heden', 0.5, 5, 5], ['tnils', 0.5, 4, 5]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += step) for (const s of [-1, 1]) { const p = w.dots[i]; if (!p.open) tree(p.x - p.dz * s * (w.half + 0.16), p.z + p.dx * s * (w.half + 0.16), 0.38 + 0.08 * dice(i, s), 0.32, 0.05) } }
  for (let i = 0; i < 4200; i++) { const t = i * 2.39996 + 1, r = Math.sqrt(i / 4200) * (R - 0.4), x = Math.cos(t) * r, z = Math.sin(t) * r, g = green(x, z); if (dice(i, 12) > (heden(x, z) ? 0 : garden(x, z) ? 0.4 : g ? 0.8 : 0.3)) continue; tree(x, z, (g ? 0.42 : 0.34) + 0.18 * dice(i, 13), g ? 0.42 : 0.4) }
  const ROSE = ['#e8506a', '#ffd76a', '#ffffff', '#f49ab5', '#c8243c', '#f2a35e']; for (const [x, z, r] of [[9.2, 2.3, 0.34], [9, 3.4, 0.28], [12.3, 4.2, 0.4], [11.6, 5.2, 0.3], [13.2, 2.6, 0.3], [8.9, 5.2, 0.26]] as const) { if (!garden(x, z) || road(x, z).d < r + 0.05 || kept(x, z, r)) continue; const y = ground(x, z); kit.disk(root, '#cdbf9f', r + 0.06, 0.02, x, y - 0.005, z, r + 0.06, 24); for (let i = 0; i < 46; i++) { const t = i * 2.39996, q = r * Math.sqrt(i / 46), c = ROSE[Math.floor((t / TAU) * 6) % 6]; kit.ball(root, '#5f9a4a', 0.04, x + Math.cos(t) * q, y + 0.03, z + Math.sin(t) * q, 0.035); kit.ball(root, c, 0.022, x + Math.cos(t) * q, y + 0.07, z + Math.sin(t) * q, 0.02) } }
  // Somebody is always one goal down on Heden.
  for (const [x, z, t] of [[13.7, 8.1, 0.9], [15.3, 9.2, 0.9]] as const) if (heden(x, z)) { const g = put(kit.group(root), [x, z], t, 1, ground(x, z)); kit.box(g, '#a9cc70', 0.9, 0.012, 0.56, 0, 0, 0); for (const s of [-1, 1]) { kit.box(g, '#ffffff', 0.008, 0.014, 0.54, s * 0.44, 0, 0); kit.box(g, '#ffffff', 0.88, 0.014, 0.008, 0, 0, s * 0.27); for (const v of [-0.07, 0.07]) kit.rod(g, '#ffffff', [s * 0.43, 0, v], [s * 0.43, 0.09, v], 0.006); kit.rod(g, '#ffffff', [s * 0.43, 0.09, -0.07], [s * 0.43, 0.09, 0.07], 0.006) } kit.box(g, '#ffffff', 0.008, 0.014, 0.54); kit.disk(g, '#ffffff', 0.08, 0.0135) }
  quays(kit, root); traffic(world); boats(world); people(world, ground)
  return homes
}

/** The square around the king. He has a story of his own, in king.ts. */
function square(kit: Kit, root: T.Object3D, ground: Ground) {
  const [x, z] = TORG, y = ground(x, z), g = kit.group(root, x, y, z); kit.box(g, '#cbbfa9', 1.5, 0.02, 1.5, 0, 0, 0.1); for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) kit.box(g, '#b9ad97', 0.2, 0.022, 0.2, -0.62 + i * 0.206, 0, -0.52 + j * 0.206)
  flag(kit, g, -0.62, 0.02, -0.55, 0.8); flag(kit, g, 0.62, 0.02, -0.55, 0.8)
}

/** Granite down to the water: along the river, and on both sides of the canal and the moat. */
function quays(kit: Kit, root: T.Object3D) {
  const dry = known((x: number, z: number, off: number) => Math.hypot(x, z) <= R - 0.35 && (!off || wet(x, z) >= -0.05) && road(x, z).d >= 0.03)
  const wall = (pts: P2[], off: number) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'catmullrom', 0), n = Math.round(c.getLength() / 0.22); for (let i = 0; i < n; i++) { const p = c.getPointAt((i + 0.5) / n), d = c.getTangentAt((i + 0.5) / n); for (const s of off ? [-1, 1] : [0]) { const x = p.x - d.z * s * off, z = p.z + d.x * s * off; if (!dry(x, z, off)) continue; const b = kit.box(root, '#b1aaa0', 0.25, G + 0.055, 0.07, x, -0.05, z); b.rotation.y = -Math.atan2(d.z, d.x); if (!off && i % 3 === 0) kit.disk(root, '#33363f', 0.018, 0.055, x, G + 0.005, z, 0.024, 8) } } }
  wall(BANK, 0); wall(CANAL, 0.3); wall(MOAT, 0.3)
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. A minus in front turns a street round. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, u = 0, v = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; u = i; v = j } })); out = [...out.slice(0, u), ...next.slice(v)] }
  return out.filter((p) => Math.hypot(p.x, p.z) < R - 0.35)
}
type Line = { dots: Dot[]; what: string; from: number; to?: string }
/** Everything comes round again after this many seconds, so those who have missed each other once always will. */
const ROUND = 72
const FROM = [6.5, 49.5, 69.75, 21.4, 62.15, 27, 64.1, 69.5, 59.05, 51.2, 39.95, 12.65, 27.85, 54.3, 16.3, 21.95, 13.8, 12.65, 18.55, 24.75, 56.25, 6.75, 13.5, 51.45, 14.6, 9.3, 19.7, 67.2]
const RAILS: [string, ...string[]][] = [
  ['tram 12 Lindholmen', '-tavenyn', 'tbridge'], ['tram 12 Mölndal', '-tbridge', 'tavenyn'], ['tram 1 Östra sjukhuset', 'tsouth'], ['tram 1 Opaltorget', '-tsouth'], ['tram 4 Angered', '-tavenyn', 'tnorth'], ['tram 4 Mölndal', '-tnorth', 'tavenyn'], ['old 6 Aprilgatan', 'tallen', 'tavenyn'], ['tram 6 Varmfrontsgatan', '-tavenyn', '-tallen'], ['tram 7 Opaltorget', '-tbridge', '-tnils', '-tsouth', 'twest', '-tallen', 'tvik'], ['tram 7 Bergsjön', '-tvik', 'tallen', '-twest', 'tsouth', 'tnils', 'tbridge'],
]
/** What drives where, and where it is at second 0. Those numbers were tried out until nobody ran into anybody. */
export const lines = (from = FROM): Line[] => { const met = new Map<string, Dot[]>(), same = (names: string[]) => { const k = names.join(), d = met.get(k) ?? route(...names); met.set(k, d); return d }; return ([
  ...RAILS, ...RAILS.slice(0, 6),
  ['#e0503c', 'quay'], ['#3f78b5', '-quay'], ['#e9b63e', 'allen'], ['#f1ede2', '-allen'], ['#5a9a6c', 'burg'], ['#8a2f3a', '-burg'], ['#2f3440', 'vasa'], ['#e0803c', '-vasa'], ['#c9ccd0', 'hising'], ['#3f78b5', '-hising'], ['#e9b63e', 'heden'], ['#4f8a8a', '-heden'],
] as [string, ...string[]][]).map(([what, ...names], i) => ({ what: what.split(' ')[0], to: what.slice(what.indexOf(' ') + 1), dots: same(names), from: from[i] ?? i * 11 })) }
/** Two trams on the same line share the way, which is slow to round off. */
const smooth = new WeakMap<Dot[], ReturnType<typeof journey>>()
/** How a line is built and where its cars are at second `t`. */
export const plan = ({ dots, what, from }: Line) => {
  const way = smooth.get(dots) ?? journey(dots), rail = what === 'tram' || what === 'old', n = what === 'tram' ? 3 : rail ? 2 : 1, gap = (what === 'old' ? 0.45 : 0.415) * BIG, size = rail ? BIG * 0.97 : 0.42, speed = (way.long + gap * n + 1) / ROUND; smooth.set(dots, way)
  return { way, what, n, size, put(o: T.Object3D, t: number, i: number) { const d = ((t + from) % ROUND) * speed - i * gap; o.visible = d > 0.05 && d < way.long - 0.05; if (!o.visible) return; way.put(o, d, rail ? LANE : 0.095, 0.004, rail ? 0.14 : 0.06); o.scale.setScalar(Math.max(0.001, size * ramp(Math.min(d, way.long - d), 0.05, 0.4))) } }
}
function traffic({ kit, root, every }: Env) {
  const fleet = lines().map((l) => { const p = plan(l), rail = p.size > 1; return { p, set: rail ? Array.from({ length: p.n }, (_, i) => tram(kit, root, i === 0 ? 1 : i === p.n - 1 ? -1 : 0, p.what === 'old', l.to)) : [kit.car(root, p.what)] as T.Object3D[] } })
  every((t) => { for (const { p, set } of fleet) set.forEach((g, i) => p.put(g, t, i)) })
  // Two trains at the station, where Sweden’s railway from Stockholm ends. One is always about to leave.
  ;['rail1', 'rail2'].forEach((name, k) => { const w = journey(ways.way(name).dots.filter((p) => Math.hypot(p.x, p.z) < R - 0.1)), cars = k ? train(kit, root, 'sj', 3).map((g) => carries(g, 'west')) : turns(kit, root, every, 3, [['vy', 'gothenburg'], 'vast', 'avelia'], { to: { avelia: ['Vänersborg C', 'Göteborg C'] } }); every((t) => { const u = ((t + k * 40) % 80) / 80, out = ramp(u, 0.35, 0.6) - ramp(u, 0.75, 1); cars.forEach((g, i) => { const d = 0.5 + (cars.length - 1 - i) * 0.62 + out * (w.long + 1); g.visible = d < w.long - 0.3; if (g.visible) { w.put(g, d, 0, 0.03, 0.2); g.scale.setScalar(Math.max(0.001, 0.9 * ramp(w.long - d, 0.3, 0.7))) } }) }) })
}

/** Padda boats in the moat, where the bridges are higher, the free ferry, and the cranes that are left. */
function boats({ kit, root, every }: Env) {
  const ring = (pts: P2[], lift = 0) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, lift, z)), false, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  const pad = ring([...[...MOAT].slice(0, 16)].reverse().concat([CANAL[4]])), river = ring([[-15.05, -3.6], [-11.65, -5.6], [-8.45, -8.8], [-5.05, -11.8], [-2.65, -13.8]])
  const fleet = [{ g: paddan(kit, root, 0.72), c: pad, lane: 0.1, speed: 0.0045, at: 0.12 }, { g: paddan(kit, root, 0.72), c: pad, lane: 0.1, speed: 0.0045, at: 0.62 }, { g: shuttleBoat(kit, root, 0.95), c: river, lane: 0.25, speed: 0.012, at: 0.1 }, { g: kit.boat(root, 0, 0, { color: '#2f6fa8', len: 0.7, cabin: '#f7f2e6' }), c: river, lane: 0.7, speed: 0.008, at: 0.6 }]
  every((t) => fleet.forEach(({ g, c, lane, speed, at }, i) => { const k = (t * speed + at) % 1, back = k > 0.5, u = back ? 2 - 2 * k : 2 * k; c.getPointAt(u, v); c.getTangentAt(u, w); const s = back ? -1 : 1, turn = ramp(Math.min(u, 1 - u), 0, 0.02); g.position.set(v.x - w.z * lane * s * turn, 0.015 + 0.006 * Math.sin(t * 1.6 + i), v.z + w.x * lane * s * turn); g.rotation.y = Math.atan2(-w.z * s, w.x * s); g.scale.setScalar(Math.max(0.01, turn) * (i < 2 ? 0.8 * (1 - busy.fish * (1 - ramp(Math.hypot(v.x - FISH[0], v.z - FISH[1] - 1.8), 2, 2.6))) : 1)) }))
  const gulls = Array.from({ length: 8 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const [x, z] = [[-6, -11.4], [0.4, -15], [-9.5, 12.6], [-8.8, 0]][i % 4], b = t * (0.3 + 0.04 * i) + i * 1.9, r = 0.8 + 0.12 * i; g.position.set(x + Math.cos(b) * r * 1.3, 1.5 + 0.14 * (i % 5), z + Math.sin(b) * r * 0.8); g.rotation.y = -b - Math.PI / 2; g.flap(t * 6 + i) }))
  for (const [x, z, t] of [[-9.3, -12.3, 0.9], [-12.6, -9.2, 0.7]] as const) if (wet(x, z) > 0.4) { const g = crane(kit, root, '#e2742c'); g.position.set(x, G, z); g.rotation.y = t; g.scale.setScalar(1.5) }
}

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#3a4660', '#e0803c', '#7d5a93', '#d9d3c4']
function people({ kit, root, every }: Env, ground: Ground) {
  const v = new T.Vector3(), w = new T.Vector3()
  // Up one side of the street and down the other.
  const stroll = (name: string, from: number, to: number, speed: number, n: number, j: number) => { const d = ways.way(name).dots.slice(from, to), h = ways.way(name).half * 0.55, side = (s: number) => d.filter((_, i) => i % 5 === 0).map((p) => new T.Vector3(p.x - p.dz * s * h, p.y, p.z + p.dx * s * h)), c = new T.CatmullRomCurve3([...side(1), ...side(-1).reverse()], true, 'centripetal')
    return Array.from({ length: n }, (_, i) => { const k = i + j * 3, g = person(kit, root, k), arms = [-1, 1].map((s) => limb(kit, g, COATS[k % 8], s)); return { g, arms, c, speed, from: i / n + 0.05 * dice(i, j + 3), i } }) }
  const long = (n: string) => ways.way(n).dots.length, out = [stroll('kungs', 4, 80, 0.008, 12, 0), stroll('drott', 7, long('drott') - 7, 0.014, 7, 1), stroll('vall', 43, long('vall') - 7, 0.012, 8, 2), stroll('maga', 4, long('maga') - 7, 0.009, 9, 3), stroll('post', 4, long('post') - 7, 0.014, 5, 4)].flat()
  every((t) => out.forEach(({ g, arms, c, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); g.scale.setScalar(0.46); g.position.set(v.x, v.y + 0.012 * Math.abs(Math.sin(t * 7 + i)), v.z); g.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  for (const [name, i] of [['maga', 30], ['maga', 44], ['drott', 20], ['vall', 26], ['kungs', 60]] as const) { const p = ways.way(name).dots[i]; if (!p) continue; const h = ways.way(name).half + 0.02, x = p.x - p.dz * h, z = p.z + p.dx * h, y = Math.max(ground(x, z), p.y - 0.02); kit.rod(root, PLANK, [x, y, z], [x, y + 0.28, z], 0.008); kit.cone(root, '#f3ead6', 0.13, 0.07, x, y + 0.25, z, 8) }
}

// Hisingen itself: offices where the slipways were, flats where the plates were cut, and everybody who is on the way across the river.
import * as T from 'three'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { says, type To } from '@/locations/norway/vehicles'
import { home, limb } from '../../../shared'
import { BRICK, COPPER, GRANITE, WHITE, crane, flats, glazier, governor, lipstick, mastChurch, opera, shuttleBoat, stone, tram, works } from '../models'
import { leafy } from '../quick'
import { person } from '../town'
import { CASTLE, CHURCH, G, KEEP, LIPS, LUNDBY, MOSQUE, NORTH, OPERA, R, SLIDE, SOUTH, SPAN, a, along, green, keiller, kept, open, road, trams, ways, wet, within, YARD, type Ground } from './land'
import { busy } from './stage'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** One tram is this much bigger here than on the map of the whole city, and this far from the middle of its street. */
const BIG = 1.2, LANE = 0.092
/** Half of what goes up. */
export const HALF_SPAN = 0.95
type Way = (typeof ways)['all'][number]
/** The bridge without the piece that is a lift. */
const parts = (w: Way): Way[] => { if (w.name !== 'tbro') return [w]; const away = (p: Way['dots'][number]) => Math.hypot(p.x - SPAN[0], p.z - SPAN[1]) > HALF_SPAN, i = w.dots.findIndex((p) => !away(p)), j = w.dots.findLastIndex((p) => !away(p)); return [{ ...w, dots: w.dots.slice(0, i + 1) }, { ...w, dots: w.dots.slice(j) }] }

/** Rails in every street with trams, and the wires over them. */
export function rails(kit: Kit, p: T.Object3D, dots: { x: number; y: number; z: number; dx: number; dz: number }[], up = 0.006) {
  const pos: number[] = []; for (const s of [-LANE - 0.043, -LANE + 0.043, LANE - 0.043, LANE + 0.043]) dots.forEach((q, i) => { const n = dots[i + 1]; if (!n) return; const at = (d: typeof q, o: number) => [d.x - d.dz * o, d.y + up, d.z + d.dx * o], [b, c, d, e] = [at(q, s + 0.007), at(q, s - 0.007), at(n, s + 0.007), at(n, s - 0.007)]; pos.push(...b, ...d, ...c, ...c, ...d, ...e) })
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#d3d9dd')
}
function tracks(kit: Kit, root: T.Object3D) {
  for (const whole of trams()) for (const w of parts(whole)) { rails(kit, root, w.dots)
    if (w.name !== 'tbro') for (let i = 9; i < w.dots.length; i += 19) { const p = w.dots[i], e = w.half + 0.05; if (p.open || Math.hypot(p.x, p.z) > R - 0.4 || road(p.x, p.z, w.name).d < 0.35) continue; for (const s of [-1, 1]) { const x = p.x - p.dz * s * e, z = p.z + p.dx * s * e; if (open(x, z, 0.1) || wet(x, z) < 0.05) continue; kit.rod(root, '#5b636c', [x, p.y - 0.06, z], [x, p.y + 0.44, z], 0.007); kit.rod(root, '#5b636c', [x, p.y + 0.42, z], [p.x, p.y + 0.385, p.z], 0.003) } } }
  // The bridge stands on white legs, and has a rail so that nobody falls off it.
  for (const w of parts(ways.way('tbro'))) w.dots.forEach((p, i) => { if (!p.open) return; for (const s of [-1, 1]) { const x = p.x - p.dz * s * 0.38, z = p.z + p.dx * s * 0.38, n = w.dots[i + 1]; if (n?.open) kit.rod(root, '#e9e4da', [x, p.y + 0.09, z], [n.x - n.dz * s * 0.38, n.y + 0.09, n.z + n.dx * s * 0.38], 0.008); if (i % 2 === 0) kit.rod(root, '#e9e4da', [x, p.y - 0.02, z], [x, p.y + 0.09, z], 0.006) } if (i % 9 === 4 && Math.hypot(p.x - SPAN[0], p.z - SPAN[1]) > 1.3) for (const s of [-1, 1]) kit.rod(root, '#d8d2c6', [p.x - p.dz * s * 0.12, -0.2, p.z + p.dx * s * 0.12], [p.x - p.dz * s * 0.26, p.y - 0.06, p.z + p.dx * s * 0.26], 0.05) })
}

const STONES = ['#e6c583', '#d99a66', '#efdfb8', '#cf8a62', '#f2ead6', '#bd6a50', '#dfb873', '#e9cfae'], NEW = ['#cfd6d8', '#a9563f', '#e9e4d8', '#8fa6ad', '#c9b08a', '#5f6b74', '#d7c3a2', '#b9694f'], SHEDS = ['#b5654a', '#9c5a44', '#aab3b8', '#c9b08a', '#7f8d94']
interface Lot { x: number; z: number; w: number; d: number; turn: number }
/** Do two houses stand in each other? Both may be turned. */
function clash(a: Lot, b: Lot) {
  const dx = b.x - a.x, dz = b.z - a.z; if (Math.hypot(dx, dz) > (Math.hypot(a.w, a.d) + Math.hypot(b.w, b.d)) / 2) return false
  for (const t of [a.turn, a.turn + Math.PI / 2, b.turn, b.turn + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), reach = (o: Lot) => (Math.abs(Math.cos(o.turn) * c - Math.sin(o.turn) * s) * o.w + Math.abs(Math.sin(o.turn) * c + Math.cos(o.turn) * s) * o.d) / 2; if (Math.abs(dx * c + dz * s) > reach(a) + reach(b) - 0.004) return false }
  return true
}
type Kind = 'stone' | 'flats' | 'glass' | 'works' | 'store' | 'gov' | 'villa'
/** South of the river the old town goes on. North of it: new flats by the water, offices at Lindholmen, lorries at Lundby, shops at Backaplan, and houses of wood on top of brick for those who built the ships. */
const kind = (x: number, z: number): Kind => within(x, z, [...SOUTH, [18, 20], [-18, 20]]) ? (x < -3 ? 'gov' : 'stone') : z > 2.6 && x < -4.3 ? 'flats' : x > -5 && x < 8.5 && z > -2.6 ? (Math.sin(x * 1.9 + z * 1.3) > 0.45 ? 'works' : 'glass') : x < -4.2 && x > -9.4 && z < -0.6 && z > -7 ? 'works' : x > 6.6 && z < -6.2 ? 'store' : x > 1.5 && z < -4.5 ? 'gov' : z < -9.5 && dice(Math.round(x / 2), Math.round(z / 2)) > 0.45 ? 'villa' : x < -9 && z > -3 ? 'villa' : z < -1 ? 'gov' : 'flats'
const SIZE: Record<Kind, [number, number, number]> = { stone: [0.54, 0.26, 0.44], flats: [0.62, 0.36, 0.36], glass: [0.72, 0.42, 0.5], works: [0.9, 0.6, 0.55], store: [1.0, 0.7, 0.62], gov: [0.62, 0.24, 0.27], villa: [0.3, 0.05, 0.36] }


/** Along the water, out on one side and home on the other. That is what the quays are for now. */
const walks = (): [P2[], number, number][] => [[[a(7002, 9128), a(7018, 9162), a(7027, 9200), a(7030, 9240)], 7, 0.012], [[a(7034, 9340), a(7041, 9376), a(7052, 9384)], 5, 0.02], [[[8.2, -4.9], [8.08, -4.3], [8, -3.3]], 5, 0.022], [[[4.65, 3.85], [5.5, 3.25], [6.3, 2.7]], 4, 0.02]]

export function town(world: Env, ground: Ground) {
  const { kit, root } = world; pave(kit, root, { ...ways, all: ways.all.flatMap(parts) }, ground); tracks(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }, low = (x: number, z: number, r = 0.3) => Math.min(...[[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([u, v]) => ground(x + u, z + v)))
  const lots: Lot[] = KEEP.map(([x, z, w, d]) => ({ x, z, w: w * 2, d: d * 2, turn: 0 })), fixed = lots.length
  // What people know: the opera and the Lipstick across the water, two churches of Lundby, the mosque, and the neighbours of the tower.
  put(opera(kit, root), OPERA, 0.62, 1.05, G); put(lipstick(kit, root), LIPS, 0.6, 1.1, low(...LIPS)); put(mastChurch(kit, root), CHURCH, 0, 0.85, low(...CHURCH, 0.4)); oldChurch(kit, put(kit.group(root), LUNDBY, 0.1, 1, low(...LUNDBY, 0.4))); mosque(kit, put(kit.group(root), MOSQUE, -1.2, 0.85, low(...MOSQUE, 0.4)))
  const near: [number, number, number, number, string][] = [[3.15, -1.35, 2.1, 0.1, '#b9c4c9'], [0.65, -1.15, 1.8, 0.1, '#d9d2c4'], [0.35, 0.35, 1.45, 0.05, '#c98d5f'], [4.3, -0.55, 0.95, 0.5, '#e3e0d6'], [-0.75, -0.5, 0.95, 0, '#a9563f']]
  const glass = glazier(kit); let nr = 0
  for (const [x, z, h, turn, c] of near) if (road(x, z).d > 0.3) { lots.push({ x, z, w: 0.62, d: 0.5, turn }); put(flats(glass.kit, root, c, 0.5, h, 0.42), [x, z], turn, 1, low(x, z) - 0.01) }

  // ---------- houses: along the streets first, and then a yard behind them ----------
  /** The height to build at, or -9 where there is no room. Everything is one question, so the answers can be ready beforehand. */
  const fits = known((x: number, z: number, w: number, d: number, turn: number, gap: number) => {
    if (Math.hypot(x, z) + Math.hypot(w, d) / 2 > R - 0.3 || wet(x, z) < 0.3) return -9
    const c = Math.cos(turn), s = Math.sin(turn), l = { x, z, w, d, turn }; if (lots.some((o) => clash(l, o))) return -9
    let y = 9, top = -9; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const p = x + u * w * c + v * d * s, q = z - u * w * s + v * d * c; if (wet(p, q) < 0.14 || green(p, q) || open(p, q, 0) || road(p, q).d < gap) return -9; if (v && Math.abs(u) === 0.5) { const h = ground(p, q); y = Math.min(y, h); top = Math.max(top, h) } }
    return top - y > (w < 0.4 ? 0.2 : 0.3) ? -9 : y })
  const build = ({ x, z, w, d, turn }: Lot, k: Kind, gap: number) => {
    const y = fits(x, z, w, d, turn, gap); if (y < -5) return false; lots.push({ x, z, w, d, turn }); const i = nr++, S = 1.25, on = <O extends T.Object3D>(o: O, size = 1) => put(o, [x, z], turn, size, y - 0.01)
    if (k === 'stone') on(stone(glass.kit, root, STONES[(i * 5) % 8], (w - 0.03) / S, (0.5 + 0.24 * dice(i, 2)) / S, (d - 0.03) / S, i), S)
    else if (k === 'gov') on(governor(glass.kit, root, i, w - 0.03, d - 0.05), 1)
    else if (k === 'works' || k === 'store') on(works(glass.kit, root, SHEDS[(i * 3) % 5], w - 0.04, k === 'store' ? 0.22 : 0.27, d - 0.04))
    else if (k === 'villa') { const o = home(glass.kit, root, (['falu', 'ochre', 'town', 'bohus'] as const)[(i * 3) % 4], x, z, { w: w - 0.05, d: d - 0.06, h: 0.17, y: y - 0.01, turn, i }); void o }
    else on(flats(glass.kit, root, NEW[(i * 3) % 8], w - 0.04, k === 'glass' ? 0.55 + 0.4 * dice(i, 3) : 0.48 + 0.3 * dice(i, 3), d - 0.03))
    return true
  }
  for (const w of ways.all) for (const s of [-1, 1]) for (let i = 1; i < w.dots.length - 2; ) {
    const p = w.dots[i], k = kind(p.x - p.dz * s * 0.5, p.z + p.dx * s * 0.5), [b, more, d] = SIZE[k], wide = b + more * dice(i, s + nr), m = w.dots[Math.min(w.dots.length - 1, i + Math.round(wide / 0.2))]; if (p.open) { i += 2; continue }
    const off = w.half + (w.name === 'leden' ? 0.3 : 0.12) + d / 2; i += build({ x: m.x - m.dz * s * off, z: m.z + m.dx * s * off, w: wide, d, turn: Math.atan2(-m.dz, m.dx) + (s > 0 ? 0 : Math.PI) }, k, 0.03) ? Math.ceil(wide / 0.1) + (k === 'villa' ? 2 : 0) : 1
  }
  for (let i = 0; i < 2800; i++) { const t = i * 2.39996, r = Math.sqrt(i / 2800) * (R - 0.6), x = Math.cos(t) * r, z = Math.sin(t) * r; if (dice(i, 7) > 0.85 || wet(x, z) < 0.3 || kept(x, z, 0.1) || green(x, z)) continue; const k = kind(x, z), e = road(x, z), [w, more, d] = SIZE[k]; if (k === 'villa' && dice(i, 6) > 0.5) continue; build({ x, z, w: w + more * dice(i, 8) * 0.6, d, turn: (e.d < 2 ? e.dir : dice(i, 5) * 3) + (dice(i, 9) > 0.75 ? Math.PI / 2 : 0) }, k, 0.08) }
  // Slottsberget: the workers built where there was room, and nobody had a plan.
  for (let i = 0; i < 15; i++) { const t = i * 0.42 + 0.15, r = i % 2 ? 1.2 : 0.98, x = CASTLE[0] + Math.cos(t) * r * 1.12, z = CASTLE[1] + Math.sin(t) * r * 0.9; if (t > 0.9 && t < 2.3) continue; if (wet(x, z) < 0.25 || road(x, z).d < 0.2) continue; const y = -Math.min(...[[0.1, 0.13], [-0.1, 0.13], [0.1, -0.13], [-0.1, -0.13], [0, 0]].map(([u, v]) => -ground(x + u, z + v))); lots.push({ x, z, w: 0.24, d: 0.3, turn: 0 }); home(glass.kit, root, (['falu', 'bohus', 'ochre'] as const)[i % 3], x, z, { w: 0.19, d: 0.25, h: 0.19, y, turn: -t + Math.PI / 2, i }); kit.box(root, GRANITE, 0.21, 0.35, 0.27, x, y - 0.345, z).rotation.y = -t + Math.PI / 2 }
  glass.done()
  const homes = lots.slice(fixed), roomy = (x: number, z: number, r: number) => homes.every((o) => { const c = Math.cos(o.turn), s = Math.sin(o.turn), dx = x - o.x, dz = z - o.z; return Math.abs(dx * c - dz * s) > o.w / 2 + r || Math.abs(dx * s + dz * c) > o.d / 2 + r })

  // ---------- trees in the last week of August ----------
  const strolls = walks().map(([l]) => l), planted: P2[] = [], LEAF = ['#5f9a45', '#6aa54a', '#578f42', '#77ad4f', '#639c50'], room = known((x: number, z: number, gap: number, near: number) => Math.hypot(x, z) < R - 0.3 && wet(x, z) > 0.14 && !kept(x, z, 0.07) && !open(x, z, 0.1) && road(x, z).d > near && planted.every(([p, q]) => Math.hypot(p - x, q - z) > gap) && roomy(x, z, 0.1)), tree = (x: number, z: number, h: number, gap = 0.3, near = 0.24) => { if (strolls.some((l) => along(x, z, l) < 0.26) || !room(x, z, gap, near)) return; planted.push([x, z]); const k = dice(x, z), y = ground(x, z) - 0.03; if (k > 0.8 && keiller(x, z)) kit.spruce(root, x, z, h * 1.25, y, { color: '#3f7350' }); else if (k > 0.66 && k < 0.72) kit.tree(root, x, z, h, y, '#d8b04a'); else leafy(kit.tree(root, x, z, h, y, LEAF[Math.floor(k * 97) % 5])) }
  for (const [name, from, to, step] of [['tlind', 0.5, 6.5, 4], ['thjalmar', 3, 16, 6], ['strand', 0.5, 5, 6], ['eriks', 2, 9, 7]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += step) for (const s of [-1, 1]) { const p = w.dots[i]; if (!p.open) tree(p.x - p.dz * s * (w.half + 0.14), p.z + p.dx * s * (w.half + 0.14), 0.34 + 0.08 * dice(i, s), 0.32, 0.04) } }
  for (let i = 0; i < 4200; i++) { const t = i * 2.39996 + 1, r = Math.sqrt(i / 4200) * (R - 0.4), x = Math.cos(t) * r, z = Math.sin(t) * r, k = keiller(x, z), g = green(x, z); if (dice(i, 12) > (k ? 0.9 : g ? 0.3 : 0.2)) continue; tree(x, z, (k ? 0.46 : 0.33) + 0.16 * dice(i, 13), k ? 0.33 : 0.4) }
  for (let i = 0, n = 0; i < 1500 && n < 46; i++) { const x = (dice(i, 41) - 0.5) * 2 * R, z = (dice(i, 42) - 0.5) * 2 * R; if (Math.hypot(x, z) > R - 0.6) continue; const y = ground(x, z); if (y < G + 0.3 || wet(x, z) < 0.3 || road(x, z).d < 0.25 || kept(x, z, 0.2) || !roomy(x, z, 0.16) || !planted.every(([p, q]) => Math.hypot(p - x, q - z) > 0.18)) continue; n++; kit.ball(root, ['#a9a39d', '#b7afa8', '#9a958f'][i % 3], 0.15 + 0.1 * dice(i, 43), x, y - 0.02, z, 0.08, 0.13).rotation.y = i }
  quays(kit, root); traffic(world); river(world); people(world, ground)
}

/** Lundby gamla kyrka, white since the 1300s, with its bell in a hut of its own. */
function oldChurch(kit: Kit, g: T.Object3D) { kit.box(g, '#faf7ee', 0.72, 0.22, 0.32); for (const s of [-1, 1]) { const r = kit.box(g, '#7a4a3a', 0.76, 0.02, 0.27, 0, 0.3, s * 0.1); r.rotation.x = s * 0.85 } for (const s of [-1, 1]) kit.cut(g, '#faf7ee', [[-0.16, 0], [0.16, 0], [0, 0.18]], 0.02, s * 0.35, 0.22, 0).rotation.y = Math.PI / 2; for (const x of [-0.2, 0, 0.2]) kit.box(g, kit.window, 0.045, 0.1, 0.33, x, 0.07, 0); const t = kit.group(g, 0.08, 0, 0.42); kit.lathe(t, '#4a3a30', [[0.13, 0], [0.09, 0.3], [0.13, 0.31], [0.05, 0.42], [0, 0.56]], 0, 0, 0, 6) }
/** Göteborgs moské: brick, a green copper dome, and one minaret. */
function mosque(kit: Kit, g: T.Object3D) { kit.box(g, '#b9694f', 0.72, 0.3, 0.5); kit.box(g, WHITE, 0.74, 0.02, 0.52, 0, 0.29, 0); for (let i = 0; i < 5; i++) { kit.box(g, kit.window, 0.055, 0.15, 0.51, -0.26 + i * 0.13, 0.08, 0); kit.box(g, kit.window, 0.73, 0.15, 0.05, 0, 0.08, -0.16 + i * 0.08) } kit.disk(g, BRICK, 0.17, 0.06, 0, 0.31, 0, 0.17, 20); kit.ball(g, COPPER, 0.17, 0, 0.37, 0, 0.16); kit.cone(g, '#e2b04a', 0.012, 0.09, 0, 0.52, 0, 6); kit.disk(g, '#b9694f', 0.055, 0.66, 0.43, 0, 0.18, 0.045, 10); kit.disk(g, WHITE, 0.07, 0.025, 0.43, 0.56, 0.18, 0.07, 12); kit.cone(g, COPPER, 0.055, 0.16, 0.43, 0.66, 0.18, 10) }

/** Concrete and granite down to the water, with something to tie a ship to. */
function quays(kit: Kit, root: T.Object3D) {
  const dry = known((x: number, z: number) => Math.hypot(x, z) <= R - 0.35 && road(x, z).d >= -0.3), slip = [YARD[0] + SLIDE[0] * 1.95, YARD[1] + SLIDE[1] * 1.95]
  const wall = (pts: P2[]) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'catmullrom', 0), n = Math.round(c.getLength() / 0.24); c.arcLengthDivisions = 1200; for (let i = 0; i < n; i++) { const p = c.getPointAt((i + 0.5) / n), d = c.getTangentAt((i + 0.5) / n); if (!dry(p.x, p.z) || [[9.1, 4.75], [3.22, 5.25]].some(([x, z]) => Math.hypot(p.x - x, p.z - z) < 0.3)) continue; const s = wet(p.x - d.z * 0.2, p.z + d.x * 0.2) > wet(p.x + d.z * 0.2, p.z - d.x * 0.2) ? 1 : -1; if (road(p.x, p.z).d > 0.2 && wet(p.x - d.z * s * 0.42, p.z + d.x * s * 0.42) > 0.02) kit.box(root, '#c3bcae', 0.3, 0.02, 0.42, p.x - d.z * s * 0.2, G - 0.012, p.z + d.x * s * 0.2).rotation.y = -Math.atan2(d.z, d.x); kit.box(root, '#a9a49b', 0.28, G + 0.055, 0.08, p.x, -0.05, p.z).rotation.y = -Math.atan2(d.z, d.x); if (i % 3 === 0 && Math.hypot(p.x - slip[0], p.z - slip[1]) > 0.5) kit.disk(root, '#33363f', 0.018, 0.055, p.x, G + 0.005, p.z, 0.024, 8) } }
  wall(NORTH); wall(SOUTH)
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. A minus in front turns a street round. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, u = 0, v = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; u = i; v = j } })); out = [...out.slice(0, u), ...next.slice(v)] }
  return out.filter((p) => Math.hypot(p.x, p.z) < R - 0.35)
}
type Line = { dots: Dot[]; what: string; from: number; to?: To; /** Goes back the way it came: the last stop is a real one. */ back?: boolean }
/** Everything comes round again after this many seconds, so those who have missed each other once always will. */
const ROUND = 84
const FROM = [80.39, 4.59, 6.23, 35.11, 41.02, 13.45, 75.8, 10.5, 23.63, 58.73, 21.98, 66.28, 67.59, 48.23, 52.83, 49.88, 35.11, 28.55]
/** What drives where, and where it is at second 0. Those numbers were tried out until nobody ran into anybody. */
export const lines = (from = FROM): Line[] => ([
  ['tram 6 Aprilgatan', 'thjalmar', 'tbro', 'teast'], ['tram 6 Varmfrontsgatan', '-teast', '-tbro', '-thjalmar'], ['tram 6 Aprilgatan', 'thjalmar', 'tbro', 'teast'], ['tram 6 Varmfrontsgatan', '-teast', '-tbro', '-thjalmar'], ['back', '-teast', '-tbro', '-tlind'], ['back', '-teast', '-tbro', '-tlind'],
  ['#e0503c', 'leden'], ['#3f78b5', '-leden'], ['#f1ede2', 'leden'], ['#2f3440', '-leden'], ['#e9b63e', 'eriks', 'leden'], ['#5a9a6c', '-leden', '-eriks'], ['#8a2f3a', 'south'], ['#c9ccd0', '-south'], ['#3f6f9a', 'bjurs'], ['#e0803c', '-bjurs'], ['#e9e4d8', 'backa'], ['#4f8a8a', '-backa'],
] as [string, ...string[]][]).map(([what, ...names], i) => ({ what: what === 'back' ? 'tram' : what.split(' ')[0], to: what === 'back' ? ['12 Lindholmen', '12 Mölndal'] : what.slice(5), back: what === 'back', dots: route(...names), from: from[i] }))
/** How a line is built and where its cars are at second `t`. */
export const plan = ({ dots, what, from, back }: Line) => {
  const way = journey(dots), rail = what === 'tram', n = rail ? 3 : 1, gap = 0.415 * BIG, size = rail ? BIG * 0.97 : 0.42, speed = (way.long + gap * n + 1) / ROUND, half = ROUND / 2
  return { way, what, n, size, put(o: T.Object3D, t: number, i: number) {
    const u = (t + from) % ROUND; let d = u * speed - i * gap, lane = rail ? LANE : 0.095
    if (back) { says(o, u < half ? 0 : 1); const end = way.long - 0.45, go = (end + gap * n + 0.6) / (half - 6), out = u < half, head = out ? Math.min(end, u * go) : end - Math.max(0, u - half - 1.5) * go; d = head - i * gap; if (!out) lane = lerp(LANE, -LANE, ramp(end - i * gap - d, 0.15, 1.3)) }
    o.visible = d > 0.05 && d < way.long - 0.05; if (!o.visible) return; way.put(o, d, lane, 0.004, rail ? 0.14 : 0.06)
    // While the bridge is open, the trams that wait for it belong to its story.
    const held = rail && busy.bridge > 0 && Math.hypot(o.position.x - SPAN[0], o.position.z - SPAN[1]) < 3.4 ? 1 - busy.bridge : 1
    o.scale.setScalar(Math.max(0.001, size * held * ramp(back ? d : Math.min(d, way.long - d), 0.05, 0.4))); if (held < 0.02) o.visible = false
  } }
}
function traffic({ kit, root, every }: Env) {
  const fleet = lines().map((l) => { const p = plan(l); return { p, set: p.what === 'tram' ? Array.from({ length: p.n }, (_, i) => tram(kit, root, i === 0 ? 1 : i === p.n - 1 ? -1 : 0, false, l.to)) : [kit.car(root, p.what)] as T.Object3D[] } })
  every((t) => { for (const { p, set } of fleet) set.forEach((g, i) => p.put(g, t, i)) })
}

/** The boat that zigzags down the river for the price of a tram, a few sails, gulls, and cranes that have retired. */
function river({ kit, root, every }: Env) {
  const v = new T.Vector3(), w = new T.Vector3(), way = new T.CatmullRomCurve3(([[2.2, 7.1], [0, 7.95], [-3.2, 8.3], [-6, 8.65], [-8.2, 9.6], [-9.3, 10.9]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
  const fleet = [{ g: shuttleBoat(kit, root, 0.95), lane: 0.22, speed: 0.008, at: 0.05 }, { g: kit.boat(root, 0, 0, { color: '#2f6fa8', len: 0.6, cabin: '#f7f2e6' }), lane: 0.6, speed: 0.006, at: 0.6 }]
  every((t) => fleet.forEach(({ g, lane, speed, at }, i) => { const k = (t * speed + at) % 1, back = k > 0.5, u = back ? 2 - 2 * k : 2 * k; way.getPointAt(u, v); way.getTangentAt(u, w); const s = back ? -1 : 1, near = ramp(Math.min(u, 1 - u), 0, 0.03), turned = Math.atan2(-w.z, w.x); g.position.set(v.x - w.z * lane * s * near, 0.015 + 0.006 * Math.sin(t * 1.6 + i), v.z + w.x * lane * s * near); g.rotation.y = i ? turned + (back ? Math.PI : 0) : turned; if (i) g.scale.setScalar(Math.max(0.01, near)) }))
  const gulls = Array.from({ length: 7 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const [x, z] = [[-9, 10.6], [3.6, 6], [9.4, 1], [-1, 7.4]][i % 4], b = t * (0.3 + 0.04 * i) + i * 1.9, r = 0.8 + 0.12 * i; g.position.set(x + Math.cos(b) * r * 1.3, 1.7 + 0.14 * (i % 5), z + Math.sin(b) * r * 0.8); g.rotation.y = -b - Math.PI / 2; g.flap(t * 6 + i) }))
  for (const [u, q, t, c] of [[7066, 9492, 0.5, '#4f86a8'], [7077, 9503, 0.4, '#5a8f6a'], [7088, 9534, -0.3, '#c8782f'], [7030, 9340, 0.9, '#4f86a8']] as const) { const [x, z] = a(u, q); if (wet(x, z) > 0.16) { const g = crane(kit, root, c); g.position.set(x, G, z); g.rotation.y = t; g.scale.setScalar(1.35) } }
}

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#3a4660', '#e0803c', '#7d5a93', '#d9d3c4']
function people({ kit, root, every }: Env, ground: Ground) {
  const v = new T.Vector3(), w = new T.Vector3()
  const out = walks().flatMap(([line, n, speed], j) => { const side = (s: number) => line.map(([x, z], i) => { const [p, q] = line[Math.max(0, i - 1)], [e, f] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(e - p, f - q); return new T.Vector3(x - ((f - q) / l) * s * 0.08, 0, z + ((e - p) / l) * s * 0.08) }), c = new T.CatmullRomCurve3([...side(1), ...side(-1).reverse()], true, 'centripetal'); return Array.from({ length: n }, (_, i) => { const k = i + j * 3, g = person(kit, root, k), arms = [-1, 1].map((s) => limb(kit, g, COATS[k % 8], s)); return { g, arms, c, speed, from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ g, arms, c, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); g.scale.setScalar(0.46); g.position.set(v.x, ground(v.x, v.z) + 0.012 * Math.abs(Math.sin(t * 7 + i)), v.z); g.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
}

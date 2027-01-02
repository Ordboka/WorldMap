// The streets, the houses and everybody in them: wood on stone in Haga, towers and bay windows down Linnégatan, limes in their first green, and trams everywhere.
import * as T from 'three'
import { first, known } from '@/engine/answers'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { limb } from '../../../shared'
import { COPPER, GRANITE, PLANK, crane, flats, glazier, governor, mastChurch, shuttleBoat, spire, stone, tram } from '../models'
import { leafy } from '../quick'
import { person } from '../town'
import { BANK, CHURCH, CHURCH_Y, ELK, FORT, G, KEEP, PENGUINS, R, TRAMS, green, kept, moat, open, park, ways, wet, type Ground } from './land'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** One tram is this much bigger here than on the map of the whole city. */
const BIG = 1.22, LANE = 0.092

/** Four rails in every street that has a t in front of its name, and the wires over them. */
function tracks(kit: Kit, root: T.Object3D) {
  for (const w of TRAMS) { for (const s of [-LANE - 0.043, -LANE + 0.043, LANE - 0.043, LANE + 0.043]) { const pos: number[] = []; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!n) return; const q = (d: typeof p, o: number) => [d.x - d.dz * o, d.y + 0.006, d.z + d.dx * o], [a, b, c, e] = [q(p, s + 0.007), q(p, s - 0.007), q(n, s + 0.007), q(n, s - 0.007)]; pos.push(...a, ...c, ...b, ...b, ...c, ...e) }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, '#d3d9dd') }
    for (let i = 9; i < w.dots.length; i += 19) { const p = w.dots[i]; if (p.open || Math.hypot(p.x, p.z) > R - 0.4 || ways.near(p.x, p.z, (o) => o !== w).d < 0.35) continue; for (const s of [-1, 1]) { const x = p.x - p.dz * s * (w.half + 0.05), z = p.z + p.dx * s * (w.half + 0.05); if (open(p.x - p.dz * (w.half + 0.05), p.z + p.dx * (w.half + 0.05), 0.15) || open(p.x + p.dz * (w.half + 0.05), p.z - p.dx * (w.half + 0.05), 0.15)) continue; kit.rod(root, '#5b636c', [x, p.y - 0.06, z], [x, p.y + 0.44, z], 0.007); kit.rod(root, '#5b636c', [x, p.y + 0.42, z], [p.x, p.y + 0.385, p.z], 0.003) } } }
}

const STONES = ['#e3bd72', '#d98f5e', '#ecd9ae', '#c97f58', '#f0e6cf', '#b9614a', '#dcb06c', '#e9c9a8', '#c2714f', '#d8c4a0', '#cfd0c4', '#e8c78a']
interface Lot { x: number; z: number; w: number; d: number; turn: number }
/** Do two houses stand in each other? Both may be turned. */
function clash(a: Lot, b: Lot) {
  const dx = b.x - a.x, dz = b.z - a.z; if (Math.hypot(dx, dz) > (Math.hypot(a.w, a.d) + Math.hypot(b.w, b.d)) / 2) return false
  for (const t of [a.turn, a.turn + Math.PI / 2, b.turn, b.turn + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), reach = (o: Lot) => (Math.abs(Math.cos(o.turn) * c - Math.sin(o.turn) * s) * o.w + Math.abs(Math.sin(o.turn) * c + Math.cos(o.turn) * s) * o.d) / 2; if (Math.abs(dx * c + dz * s) > reach(a) + reach(b) - 0.004) return false }
  return true
}
type Kind = 'stone' | 'wood' | 'flats'
/** What people have built here: wood on stone in Haga, Masthugget, Majorna and Annedal, all stone between them. */
const kind = (x: number, z: number): Kind => {
  if (z > 11.4) return Math.sin(x * 1.7) > 0 ? 'flats' : 'stone'
  if (x < 0.9 && x > -7.7 && z > 2) return 'wood'
  if (x > 8.5) return z > 3.2 || x > 13.3 || z < -2 ? 'wood' : 'flats'
  if (x < -1.5 && z < -6.5) return 'flats'
  return 'stone'
}
const SIZE: Record<Kind, [number, number, number]> = { stone: [0.56, 0.26, 0.46], wood: [0.8, 0.22, 0.42], flats: [0.66, 0.4, 0.4] }

export function town(world: Env, ground: Ground) {
  const { kit, root } = world; pave(kit, root, ways, ground); tracks(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }, low = (x: number, z: number, r = 0.3) => Math.min(...[[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([a, b]) => ground(x + a, z + b)))
  // The churches: Haga's in its park, Oscar Fredrik's with all its points, Saint John's half-way down the street, and the one on the rock that every sailor knows.
  put(spire(kit, root, '#c9a27a', COPPER, 1.45, 1.05), [-9.3, 5.1], 0, 1.45, low(-9.3, 5.1)); put(spire(kit, root, '#a5563f', COPPER, 1.5, 1.35), [7.15, 2.35], Math.PI, 1.5, low(7.15, 2.35)); put(spire(kit, root, '#d9b98a', '#5a5f68', 1.15, 1.2), [3.35, -2.6], Math.PI, 1.15, low(3.35, -2.6)); put(mastChurch(kit, root), CHURCH, 0.08, 1.65, CHURCH_Y - 0.03)
  for (const [x, z, t] of [[10.05, 13, 0.4], [5.2, 14.1, -0.5]] as const) put(crane(kit, root, '#e2742c'), [x, z], t, 1.5, low(x, z))

  // ---------- houses: along the streets first, and then a yard behind them ----------
  const lots: Lot[] = KEEP.map(([x, z, w, d]) => ({ x, z, w: w * 2, d: d * 2, turn: 0 })); let nr = 0; const fixed = lots.length, glass = glazier(kit)
  /** All of it is one question, so that the answers can be ready beforehand. */
  const fits = known((l: Lot, road: number) => { const c = Math.cos(l.turn), s = Math.sin(l.turn); if (Math.hypot(l.x, l.z) + Math.hypot(l.w, l.d) / 2 > R - 0.3 || !lots.every((o) => !clash(l, o))) return false; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const x = l.x + u * l.w * c + v * l.d * s, z = l.z - u * l.w * s + v * l.d * c; if (wet(x, z) < 0.14 || ways.near(x, z).d < road || green(x, z) || open(x, z, 0)) return false } return true })
  const build = (l: Lot, k: Kind) => {
    const c = Math.cos(l.turn), s = Math.sin(l.turn), hs = [-0.5, 0.5].flatMap((u) => [-0.5, 0.5].map((v) => ground(l.x + u * l.w * c + v * l.d * s, l.z - u * l.w * s + v * l.d * c))), y = Math.min(...hs), i = nr++, tall = 0.5 + 0.3 * dice(i, 2); if (Math.max(...hs) - y > 0.3) return false; lots.push(l); const a = [l.x, l.z] as P2, S = 1.3
    if (k === 'wood') put(governor(glass.kit, root, i, (l.w - 0.03) / S, (l.d - 0.08) / S), a, l.turn, S, y - 0.01)
    else if (k === 'stone') put(stone(glass.kit, root, STONES[(i * 5) % 12], (l.w - 0.03) / S, tall / S, (l.d - 0.03) / S, i), a, l.turn, S, y - 0.01)
    else put(flats(glass.kit, root, ['#dcc79c', '#c99478', '#e2ddd0', '#b9694f', '#cdd5d6'][i % 5], l.w - 0.04, 0.45 + 0.3 * dice(i, 3), l.d - 0.03), a, l.turn, 1, y - 0.01)
    return true
  }
  for (const w of ways.all) for (const s of [-1, 1]) for (let i = 1; i < w.dots.length - 2; ) {
    const p = w.dots[i], k = kind(p.x - p.dz * s * 0.5, p.z + p.dx * s * 0.5), [a, more, d] = SIZE[k], wide = a + more * dice(i, s + nr), m = w.dots[Math.min(w.dots.length - 1, i + Math.round(wide / 0.2))]; if (p.open || w.name === 'park') { i += 2; continue }
    const off = w.half + 0.1 + d / 2, l = { x: m.x - m.dz * s * off, z: m.z + m.dx * s * off, w: wide, d, turn: Math.atan2(-m.dz, m.dx) + (s > 0 ? 0 : Math.PI) }; i += fits(l, 0.03) && build(l, k) ? Math.ceil(wide / 0.1) : 1
  }
  const yard = (i: number) => { const a = i * 2.39996, r = Math.sqrt(i / 4200) * (R - 0.6), x = Math.cos(a) * r, z = Math.sin(a) * r; if (dice(i, 7) > 0.8 || wet(x, z) < 0.3 || kept(x, z, 0.1) || green(x, z)) return; const k = kind(x, z), e = ways.near(x, z); if (e.d > (z > 8 ? 5 : 2.8) || (k === 'flats' && z < 0 && dice(i, 6) > 0.35)) return; const [w, more, d] = SIZE[k]; return { k, l: { x, z, w: w + more * dice(i, 8) * 0.6, d, turn: e.dir + (dice(i, 9) > 0.75 ? Math.PI / 2 : 0) } } }
  for (let i = 0; (i = first(i, 4200, (n) => { const y = yard(n); return !!y && fits(y.l, 0.08) })) < 4200; i++) { const { l, k } = yard(i)!; build(l, k) }
  glass.done()
  const homes = lots.slice(fixed), roomy = (x: number, z: number, r: number) => homes.every((o) => { const c = Math.cos(o.turn), s = Math.sin(o.turn), dx = x - o.x, dz = z - o.z; return Math.abs(dx * c - dz * s) > o.w / 2 + r || Math.abs(dx * s + dz * c) > o.d / 2 + r })

  // ---------- trees in May: the limes are so green that it cannot last, and it does not ----------
  const planted: P2[] = [], FRESH = ['#a9cf5c', '#9cc653', '#b8d86a', '#8dbb4e', '#a4c95f'], room = known((x: number, z: number, gap: number, near: number) => Math.hypot(x, z) <= R - 0.3 && !kept(x, z, 0.07) && !open(x, z, 0.1) && planted.every(([a, b]) => Math.hypot(a - x, b - z) > gap) && roomy(x, z, 0.08) && wet(x, z) >= 0.14 && ways.near(x, z).d >= near), tree = (x: number, z: number, h: number, gap = 0.3, near = 0.24) => {
    if (!room(x, z, gap, near)) return; planted.push([x, z]); const k = dice(x, z), y = ground(x, z) - 0.02
    if (park(x, z) && k > 0.9) kit.spruce(root, x, z, h * 1.2, y, { color: '#3f7350' }); else leafy(kit.tree(root, x, z, h, y, k < 0.1 ? '#f4b6c8' : k < 0.16 ? '#fbf2f0' : FRESH[Math.floor(k * 97) % 5]))
  }
  for (const [name, from, to, step] of [['tlinne', 1.5, 17, 5], ['teast', 2, 14, 4], ['vasa', 0.5, 7, 4], ['tlong', 1, 8, 6], ['majors', 0.5, 5, 6]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += step) for (const s of [-1, 1]) { const p = w.dots[i]; if (!p.open) tree(p.x - p.dz * s * (w.half + 0.15), p.z + p.dx * s * (w.half + 0.15), 0.32 + 0.07 * dice(i, s), 0.3, 0.045) } }
  for (let i = 0; i < 4600; i++) { const a = i * 2.39996 + 1, r = Math.sqrt(i / 4600) * (R - 0.4), x = Math.cos(a) * r, z = Math.sin(a) * r, g = green(x, z), hill = Math.hypot(x - FORT[0], z - FORT[1]) < 1.9; if (dice(i, 12) > (hill ? 0.3 : g ? 0.72 : 0.42)) continue; tree(x, z, (g ? 0.42 : 0.34) + 0.2 * dice(i, 13) - (hill ? 0.14 : 0), g ? 0.4 : 0.36) }
  // The rock comes through wherever there is a hill.
  const rock = (i: number): P2 => [(dice(i, 41) - 0.5) * 2 * R, (dice(i, 42) - 0.5) * 2 * R], bare = (i: number) => { const [x, z] = rock(i); return Math.hypot(x, z) <= R - 0.6 && ground(x, z) >= G + 0.35 && wet(x, z) >= 0.3 && !kept(x, z, 0.2) && ways.near(x, z).d >= 0.25 && roomy(x, z, 0.16) && planted.every(([a, b]) => Math.hypot(a - x, b - z) > 0.2) }
  for (let i = 0, n = 0; n < 80 && (i = first(i, 1800, bare)) < 1800; i++) { const [x, z] = rock(i), y = ground(x, z); n++; const b = kit.ball(root, ['#a9a39d', '#b7afa8', '#9a958f'][i % 3], 0.15 + 0.12 * dice(i, 43), x, y - 0.02, z, 0.07 + 0.05 * dice(i, 44), 0.13); b.rotation.y = i }
  // Tulips, where the council has room for them.
  for (const [x, z, r] of [[1.3, 0.95, 0.42], [-2.3, 4.5, 0.3], [-1.2, 4.38, 0.24], [4, -7.55, 0.34], [2.4, -7.6, 0.34]] as const) { const y = ground(x, z); kit.disk(root, '#8f8a83', r + 0.03, 0.05, x, y - 0.03, z, r + 0.03, 24); kit.disk(root, '#8dbb4e', r, 0.055, x, y - 0.03, z, r, 24); for (let i = 0; i < 34; i++) { const a = i * 2.39996, q = r * 0.9 * Math.sqrt(i / 34); kit.ball(root, ['#e8404a', '#ffd23c', '#f48fb0', '#ffffff'][Math.floor(i / 9) % 4], 0.018, x + Math.cos(a) * q, y + 0.055, z + Math.sin(a) * q, 0.024) } }
  quays(kit, root); animals(world, ground); traffic(world); river(world); people(world, ground)
  return homes
}

/** Granite down to the water, along the river and both sides of the moat. */
function quays(kit: Kit, root: T.Object3D) {
  for (let i = 1; i < BANK.length - 1; i++) { const [ax, az] = BANK[i], [bx, bz] = BANK[i + 1], len = Math.hypot(bx - ax, bz - az); if (Math.max(Math.hypot(ax, az), Math.hypot(bx, bz)) > R - 0.3) continue; const g = kit.group(root, (ax + bx) / 2, 0, (az + bz) / 2); g.rotation.y = -Math.atan2(bz - az, bx - ax); kit.box(g, '#a8a198', len + 0.1, G + 0.1, 0.24, 0, -0.1, 0); kit.box(g, '#b7afa3', len + 0.12, 0.025, 0.28, 0, G - 0.008, 0); for (let k = 0.2; k < len - 0.1; k += 0.5) kit.disk(g, '#33363f', 0.018, 0.055, k - len / 2, G + 0.01, 0.06, 0.024, 8) }
  const pts = moat.getSpacedPoints(150); pts.forEach((p, i) => { const n = pts[Math.min(150, i + 1)], q = pts[Math.max(0, i - 1)], a = Math.atan2(n.z - q.z, n.x - q.x), len = Math.hypot(n.x - q.x, n.z - q.z) / 2; if (Math.hypot(p.x, p.z) > R - 0.5) return; for (const s of [-1, 1]) { const x = p.x - Math.sin(a) * s * 0.3, z = p.z + Math.cos(a) * s * 0.3; if (wet(x, z) < 0 || ways.near(x, z).d < -0.02) continue; kit.box(root, '#b1aaa0', len + 0.04, G + 0.06, 0.06, x, -0.05, z).rotation.y = -a } })
}

/** Penguins who have never seen snow, and elk that are not impressed. */
function animals({ kit, root, every }: Env, ground: Ground) {
  const fence = (x: number, z: number, r: number, c: string) => { for (let i = 0; i < 20; i++) { const [p, q] = [i, i + 1].map((k): P3 => { const a = (k / 20) * TAU, u = x + Math.cos(a) * r, v = z + Math.sin(a) * r; return [u, ground(u, v), v] }); kit.rod(root, c, [p[0], p[1] - 0.03, p[2]], [p[0], p[1] + 0.11, p[2]], 0.009); kit.rod(root, c, [p[0], p[1] + 0.1, p[2]], [q[0], q[1] + 0.1, q[2]], 0.006) } }
  const [px, pz] = PENGUINS, [ex, ez] = ELK; fence(px, pz, 0.62, '#8a8f96'); fence(ex, ez, 0.58, '#8a6a4c'); kit.ball(root, '#b9b2a8', 0.16, px - 0.1, 0.05, pz + 0.05, 0.12, 0.13)
  const birds = Array.from({ length: 6 }, (_, i) => { const g = kit.live(root), ink = '#2b2f38'; kit.ball(g, ink, 0.035, 0, 0.06, 0, 0.055, 0.032); kit.ball(g, '#f7f4ec', 0.029, 0, 0.056, 0.011, 0.046, 0.026); kit.ball(g, ink, 0.025, 0, 0.125, 0); kit.cone(g, '#3a3a3a', 0.008, 0.03, 0, 0.12, 0.025, 6).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.ball(g, '#e7a9a0', 0.009, s * 0.012, 0.126, 0.018); return { g, i } })
  const elk = [0, 1].map((i) => { const g = kit.live(root), c = i ? '#6f5238' : '#5f4630'; g.scale.setScalar(i ? 0.95 : 1.2); kit.ball(g, c, 0.15, 0, 0.27, 0, 0.085, 0.075); kit.ball(g, c, 0.08, 0.09, 0.33, 0, 0.075, 0.06); for (const [x, z] of [[0.1, 0.04], [0.1, -0.04], [-0.1, 0.04], [-0.1, -0.04]]) kit.rod(g, '#cfc4b2', [x, 0, z], [x, 0.24, z], 0.013); const h = kit.live(g, 0.15, 0.36, 0); kit.rod(h, c, [-0.03, -0.01, 0], [0.06, 0.04, 0], 0.04); kit.ball(h, c, 0.075, 0.12, 0.02, 0, 0.034, 0.03); kit.ball(h, '#8a6f55', 0.032, 0.18, 0, 0, 0.03, 0.028); for (const s of [-1, 1]) kit.ball(h, c, 0.02, 0.05, 0.065, s * 0.035, 0.028, 0.01); return { g, h } })
  every((t) => {
    birds.forEach(({ g, i }) => { const swim = i > 3, a = swim ? t * 0.6 + i * 3 : i * 1.35 + 0.5, r = swim ? 0.3 : 0.5, x = px + Math.cos(a) * r, z = pz + Math.sin(a) * r; g.position.set(x, swim ? -0.04 : ground(x, z), z); g.rotation.set(swim ? 0.9 : 0, swim ? -a : 1.57 - a + 3.14 + 0.5 * Math.sin(t * 0.5 + i), swim ? 0 : 0.1 * Math.sin(t * 5 + i) * ramp(Math.sin(t * 0.4 + i * 2), 0.4, 0.7), 'YXZ') })
    elk.forEach(({ g, h }, i) => { const x = ex + (i ? 0.22 : -0.16), z = ez + (i ? 0.16 : -0.14); g.position.set(x, ground(x, z), z); g.rotation.y = (i ? 2.5 : -0.5) + 0.3 * Math.sin(t * 0.13 + i); h.rotation.z = -0.55 * ramp(Math.sin(t * 0.4 + i), 0.1, 0.5) })
  })
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. A minus in front turns a street round. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out.filter((p) => Math.hypot(p.x, p.z) < R - 0.35)
}
type Line = { dots: Dot[]; what: string; from: number; to?: string }
/** Everything comes round again after this many seconds, so those who have missed each other once always will. */
const ROUND = 64
const FROM: number[] = [31.5, 32.75, 25.75, 32.5, 45.75, 60.5, 54.75, 34.25, 60.25, 57, 57.75, 58.75, 13.75, 23.25, 22.75, 2.25, 56, 9.75, 15.75, 63.5, 23.5, 11, 47.5, 54.75, 33.25, 54.25, 57, 52.5, 1.75, 9.75]
const RAILS: [string, ...string[]][] = [
  ['tram 1 Opaltorget', '-tnorth', 'tlinne', 'tdag'], ['tram 1 Östra sjukhuset', '-tdag', '-tlinne', 'tnorth'], ['tram 9 Kungssten', '-teast', 'tlong', 'tbang'], ['tram 9 Angered', '-tbang', '-tlong', 'teast'], ['old 6 Varmfrontsgatan', '-teast', 'thus', 'tlinne', 'tdag'], ['tram 6 Aprilgatan', '-tdag', '-tlinne', '-thus', 'teast'], ['tram 11 Saltholmen', '-tnorth', 'tlong'], ['old 11 Bergsjön', '-tlong', 'tnorth'],
]
/** What drives where, and where it is at second 0. Those numbers were tried out until nobody ran into anybody. */
export const lines = (from = FROM): Line[] => ([
  ...[...RAILS, ...RAILS],
  ['#e0503c', 'prins'], ['#e9b63e', '-prins'], ['#3f7fc0', 'vega'], ['#f1ede2', '-vega'], ['#5a9a6c', 'carl'], ['#8a2f3a', '-carl'], ['#2f3440', 'vasa'], ['#e0803c', '-vasa'], ['#c9ccd0', 'lind'], ['#3f78b5', '-lind'], ['#f1ede2', 'majors'], ['#4f8a8a', 'oscar'], ['#8a2f3a', 'asch'], ['#e9b63e', '-asch'],
] as [string, ...string[]][]).map(([what, ...names], i) => ({ what: what.split(' ')[0], to: what.slice(what.indexOf(' ') + 1), dots: route(...names), from: from[i] ?? 0 }))
/** How a line is built and where its cars are at second `t`. */
export const plan = ({ dots, what, from }: Line) => {
  const way = journey(dots), rail = what === 'tram' || what === 'old', n = what === 'tram' ? 3 : rail ? 2 : 1, gap = (what === 'old' ? 0.45 : 0.415) * BIG, size = rail ? BIG * 0.97 : 0.42, speed = (way.long + gap * n + 1) / ROUND
  return { way, what, n, size, put(o: T.Object3D, t: number, i: number) { const d = ((t + from) % ROUND) * speed - i * gap; o.visible = d > 0.05 && d < way.long - 0.05; if (!o.visible) return; way.put(o, d, rail ? LANE : 0.095, 0.004, rail ? 0.14 : 0.06); o.scale.setScalar(Math.max(0.001, size * ramp(Math.min(d, way.long - d), 0.05, 0.4))) } }
}
function traffic({ kit, root, every }: Env) {
  const fleet = lines().map((l) => { const p = plan(l), rail = p.size > 1; return { p, set: rail ? Array.from({ length: p.n }, (_, i) => tram(kit, root, i === 0 ? 1 : i === p.n - 1 ? -1 : 0, p.what === 'old', l.to)) : [kit.car(root, p.what)] as T.Object3D[] } })
  every((t) => { for (const { p, set } of fleet) set.forEach((g, i) => p.put(g, t, i)) })
}

/** The city's ferry, which costs the same as a tram, and a sailing boat that has just been painted. */
function river({ kit, root, every }: Env) {
  const line = new T.CatmullRomCurve3(([[1.5, 13.2], [5, 12], [9, 10.3], [13.15, 7.8], [16.5, 6.35]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z))), v = new T.Vector3(), w = new T.Vector3(), boats = [{ g: shuttleBoat(kit, root, 0.95), lane: 0.2, speed: 0.011, at: 0.1 }, { g: kit.boat(root, 0, 0, { color: '#2f6fa8', len: 0.7, cabin: '#f7f2e6' }), lane: 0.66, speed: 0.008, at: 0.6 }]
  every((t) => boats.forEach(({ g, lane, speed, at }, i) => { const k = (t * speed + at) % 1, back = k > 0.5, u = back ? 2 - 2 * k : 2 * k; line.getPointAt(u, v); line.getTangentAt(u, w); const s = back ? -1 : 1, turn = ramp(Math.min(u, 1 - u), 0, 0.03); g.position.set(v.x - w.z * lane * s * turn, 0.015 + 0.006 * Math.sin(t * 1.6 + i), v.z + w.x * lane * s * turn); g.rotation.y = Math.atan2(-w.z * s, w.x * s); g.scale.setScalar(Math.max(0.01, turn)) }))
  const gulls = Array.from({ length: 7 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const [x, z] = [[6.5, 12.3], [10.5, 10.2], [3.5, 12.9]][i % 3], a = t * (0.3 + 0.04 * i) + i * 1.9, r = 0.8 + 0.12 * i; g.position.set(x + Math.cos(a) * r * 1.3, 1.5 + 0.14 * (i % 5), z + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#3a4660', '#e0803c', '#7d5a93', '#d9d3c4']
function people({ kit, root, every }: Env, ground: Ground) {
  const v = new T.Vector3(), w = new T.Vector3(), loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  /** [where, how fast, how many] */
  const walks: [P2[], number, number][] = [
    [[[-1.6, 6.55], [-3.4, 6.04], [-3.4, 5.9], [-1.6, 6.4]], 0.02, 5], [[[0.9, 6.6], [-1.3, 6.58], [-1.3, 6.44], [0.9, 6.42]], 0.02, 4], [[[-6.3, 5.25], [-7.4, 4.95], [-7.4, 4.8], [-6.3, 5.1]], 0.025, 3],
    [[[1.6, -11.4], [4.8, -11.33], [7.5, -11.13], [7.5, -11.27], [4.8, -11.47], [1.6, -11.54]], 0.01, 8], [[[8.8, -12.3], [9.17, -13.5], [9.07, -15.3], [8.93, -15.3], [9.03, -13.5], [8.66, -12.3]], 0.012, 5], [[[-10.9, 8.1], [-13, 8.5], [-14, 9], [-14, 8.8], [-13, 8.3], [-10.9, 7.95]], 0.018, 4]]
  const out = walks.flatMap(([pts, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const k = i + j * 3, d = person(kit, root, k), arms = [-1, 1].map((s) => limb(kit, d, COATS[k % 8], s)); return { d, arms, c, speed, from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); d.scale.setScalar(0.46); const e = ways.near(v.x, v.z); d.position.set(v.x, Math.max(ground(v.x, v.z), e.d < 0 ? ways.bed(v.x, v.z, -9) : -9) + 0.012 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Tables in Haga Nygata, outside the cafés, as soon as it is warmer than eleven degrees.
  for (const [x, z] of [[-0.5, 6.25], [0.3, 6.24], [-2.9, 5.84], [-6.9, 5.2]] as P2[]) { const y = Math.max(ground(x, z), ways.bed(x, z, -9)); kit.rod(root, PLANK, [x, y, z], [x, y + 0.28, z], 0.008); kit.cone(root, '#f3ead6', 0.17, 0.08, x, y + 0.25, z, 8); kit.disk(root, '#f3f0e6', 0.06, 0.01, x, y + 0.09, z); kit.disk(root, GRANITE, 0.05, 0.015, x, y, z) }
}

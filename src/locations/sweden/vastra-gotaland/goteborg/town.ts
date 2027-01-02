// The town around the finds: streets with rails in them, stone in the middle, governor's houses round it, cranes on the other bank, and everybody who is out in the rain.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { first, known } from '@/engine/answers'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import { onRails, type Rail } from '@/engine/lane'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import type { To } from '@/locations/norway/vehicles'
import { juno } from '../../canal'
import { doll, home, limb, show } from '../../shared'
import { bus, says, turns } from '../../vehicles'
import { shower } from '../../orebro/models'
import { CASTLE, FISH, FORT, G, KEEP, MOUTHS, PONDS, QUAYS, R, RIVER, TRAMS, canal, kept, moat, shore, ways, wet, type Ground } from './land'
import { BRICK, GRANITE, PLANK, artMuseum, autumn, cathedral, cityHall, cityTheatre, concertHall, crane, ferry, fishChurch, flats, fortress, glazier, gantry, gothia, governor, karla, kronhuset, liftBridge, lipstick, mall, mastChurch, opera, palmHouse, seamen, shuttleBoat, skansen, spire, station, stone, suspension, tram, umbrella, viking, works } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every' | 'waters'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. The rain knows it too. */
export const busy = { square: 0, gota: 0, rain: 0, quay: 0, park: 0, avenue: 0, /** Those by the Lipstick are in nobody's way. */ nobody: 0 }
/** What the streets are made of elsewhere, and after a shower. */
const WET: Record<string, string> = { '#a9a59d': '#8d9098', '#bdb6a8': '#b7b0a5', '#8d857b': '#847c73' }

/** A plank of concrete under every street that has water below, a rail to lean on, and the vault of an old bridge. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; const big = w.name === 'lundby'; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.05), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.05)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, big ? '#dfe5e6' : '#b9b2a6', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#46525c', 0.106, 0.01, 0.01, 0, 0.06, 0); if (i % 3 === 0) kit.box(g, '#46525c', 0.009, 0.06, 0.009) }
    since += 0.1; if (!big && since > 0.8 && p.y > 0.45 && ways.near(p.x, p.z, (o) => o.rail).d > 0.15 && Math.hypot(p.x + 5.62, p.z - 8.05) > 0.55) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#b9b2a6', 0.08, p.y + 0.02, w.half * 1.6) } }) }
  const w = ways.way('lundby'), near = w.dots.map((p, i) => ({ p, i })).filter(({ p }) => Math.hypot(p.x - 15.75, p.z - 1.6) < 2.3), on = near.filter((_, k) => k % 2 === 0).map(({ p }): P3 => [p.x, p.y, p.z]), find = (z: number) => on.reduce((b, q, i) => (Math.abs(q[2] - z) < Math.abs(on[b][2] - z) ? i : b), 0), ends = [find(2.75), find(0.5)].sort((a, b) => a - b) as [number, number]
  suspension(kit, root, on, ends, 2.05, w.half + 0.1)
  const t = ways.way('this'), mid = t.dots.reduce((b, p) => (Math.hypot(p.x + 5.62, p.z - 8.05) < Math.hypot(b.x + 5.62, b.z - 8.05) ? p : b)), l = liftBridge(kit, root, mid.y); l.position.set(mid.x, mid.y - 0.02, mid.z); l.rotation.y = Math.atan2(-mid.dz, mid.dx) + Math.PI / 2
}
/** Four rails in every street that has a t in its name, and the wires that hang over them. */
function tracks(kit: Kit, root: T.Object3D) {
  const clear = known((x: number, z: number) => driven(x, z) >= 0.185)
  for (const w of TRAMS) { for (const s of [-0.104, -0.034, 0.034, 0.104]) { const pos: number[] = []; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!n) return; const q = (d: typeof p, o: number) => [d.x - d.dz * o, d.y + 0.006, d.z + d.dx * o], [a, b, c, e] = [q(p, s + 0.006), q(p, s - 0.006), q(n, s + 0.006), q(n, s - 0.006)]; pos.push(...a, ...c, ...b, ...b, ...c, ...e) }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, '#d3d9dd') }
    for (let i = 9; i < w.dots.length; i += 17) { const p = w.dots[i]; if (p.open || Math.hypot(p.x, p.z) > R - 0.4 || ways.near(p.x, p.z, (o) => o !== w).d < 0.32) continue; for (const s of [-1, 1]) { const x = p.x - p.dz * s * (w.half + 0.07), z = p.z + p.dx * s * (w.half + 0.07); if (!clear(x, z)) continue; kit.rod(root, '#5b636c', [x, p.y - 0.06, z], [x, p.y + 0.36, z], 0.006); kit.rod(root, '#5b636c', [x, p.y + 0.34, z], [p.x, p.y + 0.31, p.z], 0.0025) } } }
}

const STONES = ['#e3bd72', '#d9a35e', '#ecd9ae', '#c97f58', '#f0e6cf', '#b9614a', '#dcb06c', '#e6cf9f', '#c2714f', '#d8c4a0', '#cfd0c4', '#e8c78a']
interface Lot { x: number; z: number; w: number; d: number; turn: number }
/** Do two houses stand in each other? Both may be turned. */
function clash(a: Lot, b: Lot) {
  const dx = b.x - a.x, dz = b.z - a.z; if (Math.hypot(dx, dz) > (Math.hypot(a.w, a.d) + Math.hypot(b.w, b.d)) / 2) return false
  for (const t of [a.turn, a.turn + Math.PI / 2, b.turn, b.turn + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), reach = (o: Lot) => (Math.abs(Math.cos(o.turn) * c - Math.sin(o.turn) * s) * o.w + Math.abs(Math.sin(o.turn) * c + Math.cos(o.turn) * s) * o.d) / 2; if (Math.abs(dx * c + dz * s) > reach(a) + reach(b) - 0.004) return false }
  return true
}
type Kind = 'stone' | 'wood' | 'flats' | 'works' | 'villa'
const old = moat.getSpacedPoints(80).map((p): P2 => [p.x, p.z]).concat([[4.4, 4.4], [1.5, 6.2], [-3.3, 7.3], [-7.6, 7.2], [-7.8, 2]])
const inside = (x: number, z: number, ring: P2[]) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [e, f] = ring[j]; if (b > z !== f > z && x < ((e - a) * (z - b)) / (f - b) + a) c = !c } return c }
/** What people have built here. */
const kind = (x: number, z: number): Kind => {
  if (inside(x, z, old)) return 'stone'
  if (z > 5.5 && x > -8) return x > 7.6 && z < 8.6 ? 'flats' : Math.sin(x * 1.1 + z) > 0.35 ? 'works' : 'flats'
  if (x > 5.2 && x < 10.8 && z < -1.2 && z > -4.7) return x > 8.7 && z > -3 ? 'stone' : 'wood'
  if (x > 10.8 && z < 1.6 && z > -6) return 'wood'
  if (x > -5.6 && x < 9.2 && z < -2.4 && z > -8.6) return 'stone'
  if (x < -8.6 && z > 3.2) return Math.sin(x * 2 + z) > 0.2 ? 'works' : 'wood'
  if (x < -7.8 && x > -12 && z < 3.2 && z > -5) return Math.sin(x * 3) > 0 ? 'stone' : 'flats'
  if (x < -12 || z < -13 || x > 14.5) return 'villa'
  return Math.sin(x * 1.3 - z * 0.8) > 0.1 ? 'flats' : 'villa'
}

export function town(world: Env, ground: Ground) {
  const { kit, root } = world
  pave(kit, root, ways, ground).traverse((o) => { const m = o as T.Mesh, c = m.isMesh && `#${(m.material as T.MeshStandardMaterial).color.getHexString()}`; if (c && WET[c]) m.material = kit.paint(WET[c]) }); bridges(kit, root); tracks(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }, low = (x: number, z: number, r = 0.2) => Math.min(...[[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([a, b]) => ground(x + a, z + b)))
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03, turn = 0) => { kit.box(root, c, w, 0.042, d, x, y, z).rotation.y = turn }

  // ---------- what everybody knows ----------
  // Götaplatsen: the museum at the top of its steps, the theatre to the left, the concert hall to the right.
  plaza('#c7bcab', -4.1, -9.0, 1.6, 2.2, G + 0.085); put(artMuseum(kit, root), [-4.05, -10.62], 0, 0.9, G + 0.12); put(cityTheatre(kit, root), [-5.42, -8.84], Math.PI / 2, 0.84, G + 0.12); put(concertHall(kit, root), [-2.8, -9.1], -Math.PI / 2, 0.92, G + 0.12)
  { const g = put(kit.group(root), FISH, 0.42); fishChurch(kit, g).position.z = -0.12; kit.box(g, '#c9c2b3', 1.1, 0.03, 1.15, 0.02, -0.026, 0.1) }
  plaza('#c9c2b3', -3.45, 3.9, 1.45, 1.3); put(cityHall(kit, root, true), [-3.45, 4.84], Math.PI); put(cityHall(kit, root), [-2.22, 3.88], -Math.PI / 2, 0.8)
  put(cathedral(kit, root), [-1.55, 0.7], -0.12); put(spire(kit, root, '#b9614a', '#7fb09a', 0.72, 1.1), [-1.45, 4.22], -0.18); put(kronhuset(kit, root), [-1.4, 5.1], 0.2, 0.85); put(mall(kit, root), [-5.35, 4.1], 0.04, 0.9); put(carries(station(kit, root), 'gothenburg', 'west', 'kust'), [-6.95, 3.4], Math.PI, 0.95)
  put(opera(kit, root), [-2.35, 6.86], -0.1, 0.95); put(lipstick(kit, root), [-5.35, 7.02], 0.15); put(gothia(kit, root), [-7, -8.42], 0.6, 1); put(palmHouse(kit, root), [-6.9, -2.1], 0.5)
  // The big theatre by the moat, and the square with a horse that everybody waits under.
  { const g = put(kit.group(root), [-4.72, -3.72]); kit.box(g, '#ead9b0', 0.42, 0.34, 0.5); kit.box(g, '#d8c191', 0.3, 0.5, 0.26, 0, 0, -0.08); for (let i = 0; i < 5; i++) kit.box(g, '#f8f4ea', 0.022, 0.24, 0.022, -0.16 + i * 0.08, 0.03, 0.27); kit.box(g, '#f8f4ea', 0.4, 0.03, 0.07, 0, 0.27, 0.265) }
  plaza('#c9c2b3', -4.62, -1.42, 0.62, 0.5); { const g = put(kit.group(root), [-4.62, -1.42], -1.2, 0.8, G + 0.01), c = '#5d8f7c'; kit.box(g, GRANITE, 0.34, 0.16, 0.18); kit.ball(g, c, 0.12, 0, 0.32, 0, 0.055, 0.05); kit.rod(g, c, [0.09, 0.33, 0], [0.15, 0.43, 0], 0.03); kit.ball(g, c, 0.045, 0.18, 0.44, 0, 0.025, 0.022); for (const [x, z] of [[0.08, 0.03], [0.08, -0.03], [-0.08, 0.03], [-0.08, -0.03]]) kit.rod(g, c, [x, 0.3, z], [x + (z > 0 && x > 0 ? 0.05 : 0), 0.16, z], 0.012); kit.rod(g, c, [0, 0.35, 0], [0, 0.48, 0], 0.03); kit.ball(g, c, 0.026, 0, 0.51, 0); kit.disk(g, c, 0.045, 0.012, 0, 0.525, 0) }
  put(spire(kit, root, '#e0b765', '#5a5f68', 0.9, 1.25), [4.1, -5.55], Math.PI, 1, low(4.1, -5.55, 0.3)); put(spire(kit, root, '#a9a29a', '#7fb09a', 0.95, 1.05), [1.0, -8.35], Math.PI, 1, low(1.0, -8.35, 0.3)); put(spire(kit, root, '#a5563f', '#7fb09a', 0.9, 1.3), [10.15, -2.3], 0.2, 1, low(10.15, -2.3, 0.3)); put(mastChurch(kit, root), [11.8, -0.4], 0.1, 1.05, low(11.8, -0.4, 0.4))
  put(seamen(kit, root), [12.4, 1.95], 0, 1, low(12.4, 1.95)); put(skansen(kit, root), FORT, 0, 1, low(FORT[0], FORT[1], 0.25)); put(fortress(kit, root), CASTLE, 0.4, 1, 0); put(skansen(kit, root), [-11.7, 2.5], 0, 0.7, low(-11.7, 2.5)); put(karla(kit, root), [7.45, 7.12], 0.4, 1, low(7.45, 7.12)); put(gantry(kit, root), [14.1, 5.05], 0.35, 1, low(14.1, 5.05, 0.5)); { const k = crane(kit, root, '#e2742c'); put(k, [8.72, 5.8], -0.9, 1, low(8.72, 5.8)) } put(crane(kit, root), [9.75, 6.1], 1.9, 1.05, low(9.75, 6.1)); 
  // The two terminals for those who would rather be somewhere else for a day.
  for (const [x, z, w, turn] of [[9.1, 1.25, 1.3, 0.16], [13.85, 1.72, 1.0, -0.3]]) { const g = put(kit.group(root), [x, z], turn, 1, low(x, z, 0.4)); kit.box(g, '#dfe3e4', w, 0.22, 0.4); kit.box(g, kit.window, w * 0.94, 0.09, 0.41, 0, 0.08, 0); kit.box(g, '#d2322c', w * 1.02, 0.03, 0.42, 0, 0.21, 0); kit.rod(g, '#dfe3e4', [w * 0.3, 0.17, 0.15], [w * 0.34, 0.26, 0.62], 0.045) }
  { const g = put(kit.group(root), [3.35, 4.85], 0.25); kit.box(g, '#8f6f4c', 0.95, 0.025, 0.42, 0, -0.01, 0); kit.box(g, kit.glow('#ffd98a', '#c9dadd', 0.6), 0.72, 0.13, 0.2, 0, 0.015, -0.03); kit.box(g, '#8f8a83', 0.82, 0.022, 0.3, 0, 0.145, -0.03) }
  quays(kit, root); liseberg(world)

  // ---------- houses: first along the streets, then behind them ----------
  const lots: Lot[] = KEEP.map(([x, z, w, d]) => ({ x, z, w: w * 2, d: d * 2, turn: 0 })); let nr = 0; const fixed = lots.length, glass = glazier(kit)
  /** All of it is one question, so that the answers can be ready beforehand. */
  const fits = known((x0: number, z0: number, w: number, d: number, turn: number, road: number) => { const l = { x: x0, z: z0, w, d, turn }, c = Math.cos(l.turn), s = Math.sin(l.turn); if (Math.hypot(l.x, l.z) + Math.hypot(l.w, l.d) / 2 > R - 0.35) return false; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const x = l.x + u * l.w * c + v * l.d * s, z = l.z - u * l.w * s + v * l.d * c; if (wet(x, z) < 0.12 || ways.near(x, z).d < road || driven(x, z) < 0.225) return false } return lots.every((o) => !clash(l, o)) }), free = (l: Lot, road = 0.03) => fits(l.x, l.z, l.w, l.d, l.turn, road)
  const build = (l: Lot, k: Kind) => {
    const c = Math.cos(l.turn), s = Math.sin(l.turn), hs = [-0.5, 0.5].flatMap((u) => [-0.5, 0.5].map((v) => ground(l.x + u * l.w * c + v * l.d * s, l.z - u * l.w * s + v * l.d * c))), y = Math.min(...hs), slope = Math.max(...hs) - y, i = nr++; if (slope > (k === 'villa' ? 0.1 : 0.2)) return false; lots.push(l); const a = [l.x, l.z] as P2, tall = 0.36 + 0.24 * dice(i, 2)
    if (k === 'stone') put(stone(glass.kit, root, STONES[(i * 5) % 12], l.w - 0.02, tall, l.d - 0.01, i), a, l.turn, 1, y - 0.01)
    else if (k === 'wood') put(governor(glass.kit, root, i, l.w - 0.03, l.d - 0.06), a, l.turn, 1, y - 0.01)
    else if (k === 'flats') put(flats(glass.kit, root, ['#dcc79c', '#c99478', '#e2ddd0', '#b9694f', '#cdd5d6'][i % 5], l.w - 0.03, (l.w > 0.5 ? 0.3 : 0.42) + 0.26 * dice(i, 3), l.d - 0.02), a, l.turn, 1, y - 0.01)
    else if (k === 'works') put(works(glass.kit, root, ['#a8644c', '#c3cad0', '#8fa3b0', '#b5563f', '#d8c9a8'][i % 5], l.w - 0.03, 0.18 + 0.1 * dice(i, 3), l.d - 0.02), a, l.turn, 1, y - 0.01)
    else home(kit, root, i % 5 === 2 ? 'ochre' : i % 7 === 3 ? 'falu' : 'town', l.x, l.z, { w: l.w - 0.21, d: l.d - 0.21, h: 0.17 + 0.06 * dice(i, 4), y: y - 0.01, turn: l.turn, i, chimney: i % 2 === 0, wall: i % 3 ? ['#ead9ae', '#d8b482', '#f1ead9', '#c7d0c6', '#d99f7c'][i % 5] : undefined })
    return true
  }
  const dry = known((x: number, z: number) => wet(x, z) >= 0.3 && !kept(x, z, 0.1)), street = known((x: number, z: number) => ways.near(x, z).d), toward = known((x: number, z: number) => ways.near(x, z).dir)
  const SIZE: Record<Kind, [number, number, number]> = { stone: [0.4, 0.22, 0.36], wood: [0.62, 0.24, 0.32], flats: [0.5, 0.4, 0.3], works: [0.62, 0.3, 0.42], villa: [0.43, 0.04, 0.51] }
  for (const w of ways.all) for (const s of [-1, 1]) for (let i = 1; i < w.dots.length - 2; ) {
    const p = w.dots[i], k = kind(p.x - p.dz * s * 0.4, p.z + p.dx * s * 0.4), [a, more, d] = SIZE[k], wide = a + more * dice(i, s + nr), m = w.dots[Math.min(w.dots.length - 1, i + Math.round(wide / 0.2))]; if (p.open || w.rail || (w.name === 'e6' && k !== 'works')) { i += 2; continue }
    const off = w.half + 0.1 + d / 2 + (k === 'villa' ? 0.06 : 0), l = { x: m.x - m.dz * s * off, z: m.z + m.dx * s * off, w: wide, d, turn: Math.atan2(-m.dz, m.dx) + (s > 0 ? 0 : Math.PI) }; i += free(l) && build(l, k) ? Math.ceil(wide / 0.1) : 1
  }
  // Behind the front there is another street, and it follows the first.
  for (let i = 0; i < 5200; i++) { const a = i * 2.39996, r = Math.sqrt(i / 5200) * (R - 0.6), x = Math.cos(a) * r, z = Math.sin(a) * r; if (!dry(x, z)) continue; const k = kind(x, z), e = { d: street(x, z), dir: toward(x, z) }; if (e.d > (k === 'villa' ? 1.5 : 2.6) || green(x, z) || (k === 'villa' && dice(i, 7) > 0.55)) continue; const [w, more, d] = SIZE[k], l = { x, z, w: w + more * dice(i, 8) * 0.7, d, turn: e.dir + (dice(i, 9) > 0.75 ? Math.PI / 2 : 0) }; if (free(l, 0.07)) build(l, k) }
  glass.done()
  const homes = lots.slice(fixed), roomy = (x: number, z: number, r: number) => homes.every((o) => { const c = Math.cos(o.turn), s = Math.sin(o.turn), dx = x - o.x, dz = z - o.z; return Math.abs(dx * c - dz * s) > o.w / 2 + r || Math.abs(dx * s + dz * c) > o.d / 2 + r })

  // ---------- trees, in all the colours of October ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r), grows = known((x: number, z: number, gap: number, near: number) => Math.hypot(x, z) <= R - 0.3 && wet(x, z) >= 0.14 && ways.near(x, z).d >= near && driven(x, z) >= 0.3 && !kept(x, z, 0.05) && roomy(x, z, 0.06) && room(x, z, gap)), tree = (x: number, z: number, h: number, gap = 0.24, near = 0.2) => { if (!grows(x, z, gap, near)) return; planted.push([x, z]); if (h > 0.4 && dice(x, z + 4) > 0.86 && metres(x, z) > 0.55) kit.spruce(root, x, z, h * 1.1, ground(x, z) - 0.02, { color: '#3c6a4c' }); else autumn(kit, root, x, z, h, ground(x, z) - 0.015) }, metres = (x: number, z: number) => ground(x, z)
  // Limes down Avenyn, and along Nya Allén, which is where the cannons used to look out.
  for (const [name, from, to, step] of [['tave', 0.2, 5, 3], ['alle', 0, 9, 3], ['allw', 0, 3, 3], ['tlinne', 2, 8, 4], ['tvasa', 0.4, 7, 4], ['tsouth', 0.5, 14, 4], ['tcanal', 5, 12, 4], ['twest', 1, 14, 5], ['teast', 1, 9, 5], ['lundby', 0, 24, 5], ['sahl', 0, 4, 4]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += step) for (const s of [-1, 1]) { const p = w.dots[i]; if (!p.open) tree(p.x - p.dz * s * (w.half + 0.19), p.z + p.dx * s * (w.half + 0.19), 0.27 + 0.07 * dice(i, s), 0.2, 0.045) } }
  for (let i = 0; i < 4600; i++) { const a = i * 2.39996 + 1, r = Math.sqrt(i / 4600) * (R - 0.4), x = Math.cos(a) * r, z = Math.sin(a) * r, g = green(x, z); if (dice(i, 12) > (g ? 0.95 : 0.52)) continue; tree(x, z, (g ? 0.36 : 0.3) + 0.16 * dice(i, 13), g ? 0.27 : 0.3) }

  // Bare rock comes through nearly everywhere. The town is built round it.
  const rock = (i: number): P2 => [(dice(i, 41) - 0.5) * 2 * R, (dice(i, 42) - 0.5) * 2 * R], bare = (i: number) => { const [x, z] = rock(i); return Math.hypot(x, z) <= R - 0.6 && ground(x, z) >= G + 0.12 && wet(x, z) >= 0.3 && ways.near(x, z).d >= 0.2 && !kept(x, z, 0.15) && roomy(x, z, 0.12) && room(x, z, 0.14) }
  for (let i = 0, n = 0; n < 90 && (i = first(i, 1500, bare)) < 1500; i++) { const [x, z] = rock(i), y = ground(x, z); n++; const b = kit.ball(root, ['#a9a39d', '#b7afa8', '#9a958f'][i % 3], 0.14 + 0.1 * dice(i, 43), x, y - 0.02, z, 0.06 + 0.04 * dice(i, 44), 0.12); b.rotation.y = i }
  // The harbour: bollards and lamps along the old quays, and granite down to the water.
  for (const [c, off] of [[moat, 0.2], [canal, 0.18]] as const) { const pts = c.getSpacedPoints(190); pts.forEach((p, i) => { const n = pts[Math.min(190, i + 1)], q = pts[Math.max(0, i - 1)], a = Math.atan2(n.z - q.z, n.x - q.x), len = Math.hypot(n.x - q.x, n.z - q.z) / 2; for (const s of [-1, 1]) { const x = p.x - Math.sin(a) * s * off, z = p.z + Math.cos(a) * s * off, d = shore(x + Math.sin(a) * -s * 0.05, z + Math.cos(a) * s * 0.05); if (d < 0 || ways.near(x, z).d < -0.02) continue; const m = kit.box(root, '#b1aaa0', len + 0.03, G + 0.06, 0.05, x, -0.05, z); m.rotation.y = -a; if (c === canal && i % 9 === 4 && x > -7 && ways.near(x, z).d > 0.03) kit.disk(root, '#33363f', 0.012, 0.045, x, G + 0.01, z, 0.016, 8) } }) }

  slottsskogen(world, ground); traffic(world, ground); people(world, ground); harbour(world); weather(world)
  return { homes }
}
/** The river has not been allowed to choose its own bank here since 1621. */
function quays(kit: Kit, root: T.Object3D) {
  const runs = [...QUAYS.map(([a, b]) => RIVER.slice(a, b + 1)), ...MOUTHS]; for (const run of runs) for (let i = 0; i < run.length - 1; i++) { const [ax, az] = run[i], [bx, bz] = run[i + 1], len = Math.hypot(bx - ax, bz - az), g = kit.group(root, (ax + bx) / 2, 0, (az + bz) / 2); g.rotation.y = -Math.atan2(bz - az, bx - ax); kit.box(g, '#a8a198', len + 0.1, G + 0.1, 0.24, 0, -0.1, 0); kit.box(g, '#b7afa3', len + 0.12, 0.025, 0.28, 0, G - 0.008, 0); for (let k = 0.2; k < len - 0.1; k += 0.42) { kit.disk(g, '#33363f', 0.016, 0.05, k - len / 2, G + 0.01, 0, 0.022, 8); kit.box(g, '#2b2d35', 0.05, 0.12, 0.26, k - len / 2 + 0.2, 0.06, 0) } }
}
/** Parks and woods, where the trees were here first. */
export const green = (x: number, z: number) => Math.hypot(x - 11.3, z + 6.9) < 2.4 || Math.hypot((x - 6.4) * 0.8, z - 10.6) < 1.7 || (Math.hypot(x + 6.9, z + 1.9) < 1.05) || (z > -4.55 && z < -2.6 && x > -7 && x < 5.4 && !inside(x, z, old) && wet(x, z) < 0.8) || Math.hypot(x - FORT[0], z - FORT[1]) < 1 || Math.hypot(x + 14.5, z + 5) < 2 || Math.hypot(x - 1.8, z + 14.6) < 2.2 || Math.hypot(x - 6.6, z + 8.6) < 0.9

/** The part of the park without the wooden one: a tower to fall from, a wheel, and lights that are on all day because of the weather. */
function liseberg({ kit, root, every }: Env) {
  const g = kit.group(root, -5.75, G, -10.85), pink = '#e8639a', green = '#4fae5a'; g.scale.setScalar(0.82); kit.box(g, '#d9cdb8', 1.15, 0.02, 2.6, -0.02, -0.012, 0)
  // Two towers with onions on them, and a gate that everybody has a photograph of.
  for (const s of [-1, 1]) { const t = kit.group(g, -0.5, 0, 1.0 + s * 0.17); kit.box(t, '#f3e6cf', 0.12, 0.34, 0.12); kit.box(t, pink, 0.14, 0.02, 0.14, 0, 0.33, 0); kit.lathe(t, green, [[0.07, 0], [0.085, 0.05], [0.05, 0.11], [0.012, 0.15], [0, 0.22]], 0, 0.35, 0, 10) } kit.box(g, pink, 0.06, 0.09, 0.3, -0.5, 0.2, 1.0); for (let i = 0; i < 6; i++) kit.ball(g, kit.lit('#ffe08a'), 0.013, -0.535, 0.245, 0.88 + i * 0.048)
  kit.disk(g, '#8d99a3', 0.075, 1.75, 0.18, 0, -0.75, 0.06, 12); kit.disk(g, '#e8ecee', 0.1, 0.06, 0.18, 1.72, -0.75, 0.1, 12); for (let i = 0; i < 9; i++) kit.disk(g, i % 2 ? pink : '#f4f4f0', 0.072, 0.06, 0.18, 0.15 + i * 0.17, -0.75, 0.071, 12); const drop = kit.live(g, 0.18, 0.1, -0.75); kit.disk(drop, green, 0.15, 0.05, 0, 0, 0, 0.15, 16); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.ball(drop, ['#d8402f', '#3f7fc0', '#e9b63e'][i % 3], 0.022, Math.cos(a) * 0.15, 0.075, Math.sin(a) * 0.15) }
  const wheel = kit.live(g, 0.1, 0.62, 0.28); kit.ring(wheel, '#f4f4f0', 0.5, 0.014); kit.ring(wheel, pink, 0.4, 0.009); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.rod(wheel, '#dfe3e4', [0, 0, 0], [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], 0.006); kit.ball(wheel, kit.lit('#ffe08a'), 0.012, Math.cos(a + 0.26) * 0.5, Math.sin(a + 0.26) * 0.5, 0.012) } const cabins = Array.from({ length: 12 }, (_, i) => { const c = kit.live(g); kit.box(c, i % 2 ? green : pink, 0.075, 0.075, 0.07, 0, -0.09, 0); kit.box(c, kit.window, 0.078, 0.03, 0.072, 0, -0.055, 0); return c }); for (const s of [-1, 1]) for (const z of [0.16, 0.4]) kit.rod(g, '#dfe3e4', [0.1 + s * 0.24, 0, z], [0.1, 0.62, z], 0.018)
  // The green one that goes upside down. Seen from outside it looks quite calm.
  const loop: P3[] = [[-0.42, 0.12, -1.1], [-0.2, 0.62, -1.15], [0.35, 0.5, -1.18], [0.45, 0.16, -0.9], [0.42, 0.5, -0.45], [0.25, 0.75, -0.3], [-0.1, 0.35, -0.35], [-0.35, 0.18, -0.5], [-0.45, 0.45, -0.75]], c = new T.CatmullRomCurve3(loop.map((q) => new T.Vector3(...q)), true); kit.tube(g, green, loop, 0.018, true); for (let i = 0; i < 12; i++) { const p = c.getPointAt(i / 12); kit.rod(g, '#f4f4f0', [p.x, 0, p.z], [p.x, p.y - 0.01, p.z], 0.01) } const cars = [0, 1, 2, 3].map((i) => { const q = kit.live(g); kit.box(q, i ? '#f4f4f0' : pink, 0.07, 0.05, 0.06, 0, 0.01, 0); return q }), v = new T.Vector3(), w = new T.Vector3()
  every((t) => { wheel.rotation.z = t * 0.12; cabins.forEach((q, i) => { const a = (i / 12) * TAU + t * 0.12; q.position.set(0.1 + Math.cos(a) * 0.5, 0.62 + Math.sin(a) * 0.5, 0.28) }); const k = (t % 16) / 16, h = k < 0.6 ? ramp(k, 0.05, 0.5) : 1 - Math.min(1, ((k - 0.6) / 0.09) ** 2); drop.position.y = 0.1 + 1.5 * h; cars.forEach((q, i) => { const u = ((t * 0.11 + 0.02 * Math.sin(t * 0.7)) % 1 + 1 - i * 0.024) % 1; c.getPointAt(u, v); c.getTangentAt(u, w); q.position.copy(v); q.rotation.set(0, Math.atan2(-w.z, w.x), Math.asin(w.y), 'YXZ') }) })
}

/** The people's park: seals, and elk that are not impressed. */
function slottsskogen({ kit, root, every }: Env, ground: Ground) {
  const [sx, sz, sr] = PONDS[1], fence = (x: number, z: number, r: number, c: string) => { for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, b = ((i + 1) / 22) * TAU, p: P3 = [x + Math.cos(a) * r, ground(x + Math.cos(a) * r, z + Math.sin(a) * r), z + Math.sin(a) * r], q: P3 = [x + Math.cos(b) * r, ground(x + Math.cos(b) * r, z + Math.sin(b) * r), z + Math.sin(b) * r]; kit.rod(root, c, [p[0], p[1] - 0.03, p[2]], [p[0], p[1] + 0.09, p[2]], 0.008); kit.rod(root, c, [p[0], p[1] + 0.08, p[2]], [q[0], q[1] + 0.08, q[2]], 0.005) } }
  fence(sx, sz, sr + 0.12, '#8a8f96'); kit.ball(root, '#a8a199', 0.13, sx, 0.02, sz, 0.07, 0.09)
  const seals = [0, 1, 2].map((i) => { const s = kit.live(root); kit.ball(s, i ? '#6f757c' : '#8d8a86', 0.1, 0, 0, 0, 0.045, 0.048); kit.ball(s, i ? '#6f757c' : '#8d8a86', 0.042, 0.095, 0.035, 0); kit.ball(s, '#1d2026', 0.009, 0.128, 0.045, 0.014); kit.ball(s, '#1d2026', 0.009, 0.128, 0.045, -0.014); kit.cut(s, '#5f646b', [[-0.09, 0], [-0.15, 0.03], [-0.15, -0.03]], 0.03); return s })
  const ex = 11.7, ez = -8.78; fence(ex, ez, 0.52, '#8a6a4c'); const elk = [0, 1].map((i) => { const g = kit.live(root), c = i ? '#6f5238' : '#5f4630'; g.scale.setScalar(i ? 0.8 : 1); kit.ball(g, c, 0.15, 0, 0.27, 0, 0.085, 0.075); kit.ball(g, c, 0.08, 0.09, 0.33, 0, 0.075, 0.06); for (const [x, z] of [[0.1, 0.04], [0.1, -0.04], [-0.1, 0.04], [-0.1, -0.04]]) kit.rod(g, '#cfc4b2', [x, 0, z], [x, 0.24, z], 0.013); const h = kit.live(g, 0.15, 0.36, 0); kit.rod(h, c, [-0.03, -0.01, 0], [0.06, 0.04, 0], 0.04); kit.ball(h, c, 0.075, 0.12, 0.02, 0, 0.034, 0.03); kit.ball(h, '#8a6f55', 0.032, 0.18, 0.0, 0, 0.03, 0.028); if (!i) for (const s of [-1, 1]) { const a = kit.cut(h, '#d9c7a0', [[0, 0], [0.05, 0.02], [0.13, 0.03], [0.15, 0.09], [0.1, 0.07], [0.09, 0.12], [0.05, 0.07], [0.02, 0.1]], 0.012, 0.05, 0.06, s * 0.02); a.rotation.y = -s * 1.3 } return { g, h } })
  every((t) => { seals.forEach((s, i) => { const a = t * 0.5 + i * 2.1, r = 0.27, dip = Math.sin(t * 0.6 + i * 2); s.position.set(sx + Math.cos(a) * r, 0.015 + 0.02 * dip, sz + Math.sin(a) * r); s.rotation.set(0, -a - Math.PI / 2, 0.15 * dip) }); elk.forEach(({ g, h }, i) => { const a = 0.7 * Math.sin(t * 0.05 + i * 2) + i * 2.6, x = ex + 0.24 * Math.cos(a), z = ez + 0.24 * Math.sin(a); g.position.set(x, ground(x, z), z); g.rotation.y = i ? 2.2 : 0.6; h.rotation.z = -0.55 * ramp(Math.sin(t * 0.4 + i), 0.1, 0.5) }) })
}

interface Dot { x: number; y: number; z: number }
/** How far it is to the middle of where something drives, corners that are cut included. In cells of 5 cm, up to .3. */
let cells: Map<string, number> | undefined
const cell = (x: number, z: number) => `${Math.round(x * 20)},${Math.round(z * 20)}`
const driven = (x: number, z: number) => { if (!cells) { cells = new Map(); for (const { dots } of lines()) for (const p of dots) for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) { const k = cell(p.x + a * 0.05, p.z + b * 0.05), d = Math.hypot(a, b) * 0.05; if (d < (cells.get(k) ?? 0.32)) cells.set(k, d) } } return cells.get(cell(x, z)) ?? 0.32 }
/** From one street to the next, the short way to where they meet. A minus in front turns a street round. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out.filter((p) => Math.hypot(p.x, p.z) < R - 0.3)
}
/** A round from corner to corner: each street with the place where one turns into it. The way out is the next one's way in. */
function round(...legs: [string, P2][]) {
  return legs.flatMap(([name, a], i) => { const dots: Dot[] = ways.way(name).dots, b = legs[(i + 1) % legs.length][1], near = ([x, z]: P2) => dots.reduce((k, p, j) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(dots[k].x - x, dots[k].z - z) ? j : k), 0), [u, v] = [near(a), near(b)]; return u <= v ? dots.slice(u, v) : dots.slice(v + 1, u + 1).reverse() })
}
const BRUNN: P2 = [-4.25, 2.03], VALAND: P2 = [-4, -6.35], JARN: P2 = [7.85, -1.35], LINNE: P2 = [8.4, -0.85], MARIA: P2 = [12.3, -9.4], BRIDGE: P2 = [0.4, 3.08], SAHL: P2 = [8.75, -8.9]
/** Where the trams turn round at Lindholmen, as trams do that have a driver at one end only. */
export const TURN: P2 = [9.12, 7.08], bend = (): Dot[] => { const e = ways.way('this').dots.at(-1)!, a = Math.atan2(e.z - TURN[1], e.x - TURN[0]), r = Math.hypot(e.z - TURN[1], e.x - TURN[0]); return Array.from({ length: 23 }, (_, i) => ({ x: TURN[0] + Math.cos(a + (i / 23) * TAU) * r, y: e.y, z: TURN[1] + Math.sin(a + (i / 23) * TAU) * r })) }
/** Every round takes this long, or twice this long, so that those who have missed each other once always will. */
export const ROUND = 64
type Line = { dots: Dot[]; loop?: boolean; what: string; from: number; long?: number; to?: To }
/** Two signs: the second one is for the way back over the same bridge. */
const SIX: To = ['6 Varmfrontsgatan', '6 Aprilgatan'], TWELVE: To = ['12 Lindholmen', '12 Mölndal']
/** What drives where, and where it is at second 0. Those numbers were tried out until nobody ran into anybody. */
export const lines = (): Line[] => {
  const out = route('-tnorth', 'tcanal', 'tave', 'this'), across = [...out, ...bend(), ...[...out].reverse()], ring = (dots: Dot[], what: string, to: To) => ({ dots, loop: true, what, from: 0, to }), back = (d: Dot[]) => [...d].reverse(), ave = round(['tave', BRUNN], ['tvasa', VALAND], ['tsouth', JARN]), west = round(['tlinne', LINNE], ['twest', MARIA]), wharf = round(['twharf', BRIDGE], ['tlinne', SAHL], ['twest', LINNE], ['tsouth', JARN])
  return [ring(ave, 'tram', '1 Opaltorget'), ring(ave, 'old', '3 Marklandsgatan'), ring(back(ave), 'tram', '1 Östra sjukhuset'), ring(back(ave), 'tram', '3 Virginsgatan'), ring(west, 'tram', '11 Saltholmen'), ring(back(west), 'old', '11 Bergsjön'), ring(wharf, 'tram', '7 Opaltorget'), ring(back(wharf), 'tram', '7 Bergsjön'), { dots: route('-teast', 'tnorth'), what: 'tram', from: 0, to: '8 Angered' }, { dots: route('-tnorth', 'teast'), what: 'tram', from: 0, to: '8 Frölunda torg' }, { dots: across, what: 'tram', from: 0, long: 2, to: SIX }, { dots: across, what: 'tram', from: 0, long: 2, to: TWELVE }, { dots: across, what: 'old', from: 0, long: 2, to: SIX },
    ...([['e6', '#e0503c'], ['e6', 'bus X4 Kungälv'], ['e6', '#f1ede2'], ['-e6', '#3f7fc0'], ['-e6', '#2f3440'], ['-e6', '#e9b63e'], ['lundby', 'bus X6 Lilla Varholmen'], ['lundby', '#5a9a6c'], ['-lundby', '#c9ccd0'], ['-lundby', 'bus X6 Landvetter'], ['-lundby', '#8a2f3a'], ['norr', 'bus 17 Östra sjukhuset'], ['-norr', '#3f78b5'], ['factory', '#f1ede2'], ['sahl', '#e0503c'], ['oster', 'bus 17 Hinnebäcksgatan']] as const).map(([w, what]) => ({ dots: route(w), what, from: 0, long: w === 'sahl' ? 0.25 : /lundby|e6/.test(w) ? 1 : 0.5 })), { dots: route('alle', 'allw'), what: '#e88a4a', from: 0, long: 0.5 }, { dots: route('-allw', '-alle'), what: '#4f8a8a', from: 0, long: 0.5 }].map((l, i) => ({ ...l, from: FROM[i] ?? 0 }))
}
const FROM: number[] = [7, 29, 37, 10, 93.25, 68, 5, 96.25, 96.5, 14, 87.5, 81.25, 104.5, 30.75, 5, 90.5, 89.25, 6.75, 87.5, 59.75, 118, 103.25, 15.5, 65.5, 118, 88, 82.25, 73.75, 116.5, 116.25, 47.5]
/** How everything on the streets is built and where it is at second `t`. */
export const plan = ({ dots, loop = false, what: name, from, long = 1, to = name.slice(4) }: Line) => {
  const what = name.startsWith('bus') ? 'bus' : name, way = journey(dots, loop), rail = what === 'tram' || what === 'old', n = what === 'tram' ? 3 : rail ? 2 : 1, gap = what === 'old' ? 0.45 : 0.41, lane = rail ? 0.069 : long === 1 ? 0.088 : 0.072, axle = rail || what === 'bus' ? 0.12 : 0.055, size = rail ? 0.95 : what === 'bus' ? 1 : 0.36, period = ROUND * long, speed = (way.long + (loop ? 0 : gap * n + 1)) / period
  return { way, what, to, loop, n, size, period, put(o: T.Object3D, t: number, i: number) { const d = ((t + from) % period) * speed - i * gap; o.visible = loop || (d > 0.05 && d < way.long - 0.05); if (!o.visible) return; way.put(o, d, lane, 0.004, axle); says(o, d > way.long / 2 ? 1 : 0); o.scale.setScalar(loop ? size : Math.max(0.001, size * ramp(Math.min(d, way.long - d), 0.05, 0.4))) } }
}
/** Line 10 as it runs on this map: over the river, up Avenyn, round by Vasagatan and up the hill. */
const ten = (): Rail => { const way = journey(route('-this', '-tave', 'tvasa', 'twharf')), o = new T.Object3D(); return { long: way.long, at: (d) => { way.put(o, d, 0.069, 0.004, 0.12); return o.position } } }
function traffic({ kit, root, every, waters }: Env, ground: Ground) {
  waters('tram-goteborg', { lane: onRails([[ten(), [8.61, 7.32], [1.4, -11.25]]], [[8.61, 7.32, 'Lindholmen'], [-4.05, 5.47, 'Lilla Bommen'], [-4.26, 2.55, 'Brunnsparken'], [-3.62, -6.67, 'Valand'], [-0.71, -7.59, 'Vasaplatsen'], [1.4, -11.25, 'Chalmers']]), size: 0.95, far: 1.5, hills: ground })
  { const { x, y, z } = bend()[0]; const m = kit.ring(root, WET['#a9a59d'], Math.hypot(x - TURN[0], z - TURN[1]), 0.15, TURN[0], y - 0.005, TURN[1]); m.rotation.x = Math.PI / 2; m.scale.z = 0.08; for (const o of [-0.035, 0.035]) { const q = kit.ring(root, '#d3d9dd', Math.hypot(x - TURN[0], z - TURN[1]) - 0.069 + o, 0.006, TURN[0], y + 0.003, TURN[1]); q.rotation.x = Math.PI / 2 } }
  const yard = carries(kit.live(root), 'tram-goteborg'), fleet = lines().map((l) => { const p = plan(l), { what, n, to } = p, set: T.Object3D[] = []
    if (what === 'tram' || what === 'old') for (let i = 0; i < n; i++) set.push(tram(kit, yard, i === 0 ? 1 : i === n - 1 ? -1 : 0, what === 'old', to))
    // White with blue: the city buses have the colours of the trams.
    else if (what === 'bus') { const g = kit.live(root); bus(kit, g, 'vast', { len: 0.44, h: 0.15, w: 0.11, y: 0.03, to }); set.push(g) } else set.push(kit.car(root, what))
    return { p, set } })
  every((t) => { for (const { p, set } of fleet) set.forEach((g, i) => p.put(g, t, i)) })
  // Centralen is the end of the line. What comes in has to go out again the same way.
  const rail = [...ways.way('rail').dots].reverse(), way = journey(rail), sets = [{ s: turns(kit, root, every, 3, [['vy', 'gothenburg'], 'vast', 'avelia'], { to: { avelia: ['Göteborg C', 'Vänersborg C'] } }), v: 1.4 }, { s: turns(kit, root, every, 4, [['sj', 'west'], ['ic', 'kust']]), v: 1.7 }], GAP = 0.47, REST = 9, times = sets.map(({ s, v }) => (2 * (way.long - s.length * GAP - 0.35)) / v + REST + 3), all = times[0] + times[1]
  every((t) => { const k = (t + 6) % all; sets.forEach(({ s, v }, j) => { const q = j ? k - times[0] : k, len = s.length * GAP, long = way.long - len - 0.35, trip = long / v, u = q < trip ? long * Math.sin((Math.max(0, q / trip) * Math.PI) / 2) : q < trip + REST ? long : long * Math.cos((Math.min(1, (q - trip - REST) / trip) * Math.PI) / 2); s.forEach((c, i) => { way.put(c, u + GAP / 2 + (s.length - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = q >= 0 && q < 2 * trip + REST }) }) })
}

/** Ships: one to Denmark and back, one across for the price of a tram, one that has retired, and one at Packhuskajen that is older than all of them and has not. */
function harbour({ kit, root, every }: Env) {
  const v = kit.group(root); viking(kit, v); v.position.set(-2.75, 0.02, 7.98); v.rotation.y = -0.06
  const old = juno(kit, root, 0.62); old.position.set(1.09, 0.015, 6.72); old.rotation.y = 0.437
  const big = ferry(kit, root, 1.35), line = new T.CatmullRomCurve3([[13.75, 2.78], [14.6, 2.5], [15.3, 2.0], [16.1, 1.6], [17, 1.0], [18, 1.05], [19.6, 0.7]].map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'), p = new T.Vector3(), q = new T.Vector3()
  const small = shuttleBoat(kit, root, 0.6), hop: [P2, P2] = [[3.75, 5.62], [7.75, 5.32]]
  const wake = Array.from({ length: 8 }, () => { const w = kit.live(root); kit.disk(w, '#e9f3f5', 0.1, 0.004, 0, 0.004, 0, 0.1, 10); return w })
  every((t) => {
    // In with the bow first. Out backwards, a turn where there is room for it, and off.
    const k = (t + 62) % 96, at = (u: number) => { line.getPointAt(Math.min(1, Math.max(0, u)), p); line.getTangentAt(Math.min(1, Math.max(0, u)), q) }; let turn = 0, go = 1
    if (k < 30) { at(1 - Math.sin((part(k, 0, 30) * Math.PI) / 2)); turn = Math.atan2(q.z, -q.x) } else if (k < 52) { at(0); turn = Math.atan2(q.z, -q.x); go = 0 } else if (k < 64) { at(0.42 * ramp(k, 52, 64)); turn = Math.atan2(q.z, -q.x) } else if (k < 76) { at(0.42); turn = Math.atan2(q.z, -q.x) + Math.PI * ramp(k, 64, 76) } else { at(0.42 + 0.58 * part(k, 76, 95) ** 1.5); turn = Math.atan2(q.z, -q.x) + Math.PI }
    big.position.set(p.x, 0.02 + 0.006 * Math.sin(t * 1.3) * go, p.z); big.rotation.y = turn; big.visible = Math.hypot(p.x, p.z) < R - 0.5; big.scale.setScalar(Math.max(0.01, ramp(R - Math.hypot(p.x, p.z), 0.5, 1.1)))
    const s = (t % 44) / 22, back = s > 1, u = ramp(back ? s - 1 : s, 0.12, 0.88), a = back ? 1 - u : u; small.position.set(lerp(hop[0][0], hop[1][0], a), 0.015 + 0.004 * Math.sin(t * 2), lerp(hop[0][1], hop[1][1], a) - 0.25 * Math.sin(a * Math.PI)); small.rotation.y = -Math.atan2(hop[1][1] - hop[0][1], hop[1][0] - hop[0][0]) + 0.18 * Math.cos(a * Math.PI)
    const moving = u > 0.03 && u < 0.97; wake.forEach((w, i) => { const f = (t * 0.7 + i / 8) % 1, d = back ? 1 : -1; w.position.set(small.position.x + d * (0.3 + 0.55 * f), 0.005, small.position.z + (i % 2 ? 1 : -1) * (0.05 + 0.12 * f)); show(w, moving ? 1 - f : 0, 0.4 + 0.6 * f) })
  })
  const gulls = Array.from({ length: 9 }, () => kit.gull(root, 0, 0, 0, 0.42)); every((t) => gulls.forEach((g, i) => { const [x, z] = [[7, 3.8], [1.2, 6.6], [11.4, 3.6], [-3, 8.2]][i % 4], a = t * (0.32 + 0.04 * i) + i * 1.9, r = 0.7 + 0.11 * i; g.position.set(x + Math.cos(a) * r * 1.3, 1.25 + 0.12 * (i % 5), z + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}

/** Rain comes and goes. It keeps away from whoever is having a show. */
function weather({ kit, root, every }: Env) {
  const rains = [{ from: [-13, -13], to: [9, -15], v: 0.013, at: 0.35, size: 1.2 }, { from: [15.5, -9], to: [16, 8.5], v: 0.012, at: 0.15, size: 1 }, { from: [-15, 6], to: [-10, 13.5], v: 0.014, at: 0.5, size: 1.05 }, { from: [2, 14.6], to: [13.6, 11.6], v: 0.011, at: 0.8, size: 0.95 }].map((r) => ({ ...r, g: shower(kit, root, { size: r.size, tall: 3.6, color: '#8794a8' }) })), clouds = [[-9, 6.6, -16, 1.3], [10, 7, -15, 1.1], [15, 6.4, 4, 0.9], [-16, 6.2, 2, 1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#f3f0ee'))
  let eye: T.Camera | undefined; rains[0].g.traverse((o) => { if ((o as T.Mesh).isMesh) { o.frustumCulled = false; o.onBeforeRender = (_r, _s, camera) => { eye ??= camera } } })
  const apart = (g: T.Object3D) => (eye ? part(Math.hypot(eye.position.x - g.position.x, eye.position.y - g.position.y, eye.position.z - g.position.z), 9, 13) : 1)
  every((t) => { rains.forEach(({ g, from, to, v, at }) => { const k = (t * v + at) % 1; g.position.set(lerp(from[0], to[0], k), 3.8, lerp(from[1], to[1], k)); g.fall(t); g.scale.setScalar(Math.max(0.01, Math.min(1, k * 9, (1 - k) * 9) * apart(g))) }); clouds.forEach((c, i) => { c.position.x += 0.001 * Math.sin(t * 0.04 + i) }) })
}

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#3a4660', '#e0803c', '#7d5a93', '#d9d3c4'], BROLLIES = ['#2f3440', '#c8402f', '#2f9fdc', '#e9b63e', '#4f8a5a', '#e8639a', '#f3f0e6']
function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.flatMap(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(a - x, b - z) / 0.3)); return Array.from({ length: n }, (_, k) => new T.Vector3(lerp(x, a, k / n), 0, lerp(z, b, k / n))) }), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  /** [where, whose show wants the place, how fast, how many, how high] */
  const walks: [P2[], keyof typeof busy, number, number, number][] = [
    [[[-2.95, 3.34], [-3.82, 3.34], [-3.82, 3.6], [-2.95, 3.6]], 'square', 0.02, 4, G + 0.012], [[[-4.37, -4.98], [-4.37, -6.02], [-4.56, -6.02], [-4.56, -4.98]], 'avenue', 0.03, 3, 0], [[[-3.63, -5.22], [-3.63, -6.02], [-3.44, -6.02], [-3.44, -5.22]], 'avenue', 0.03, 3, 0],
    [[[-4.75, -7.98], [-3.42, -7.98], [-3.45, -9.65], [-4.72, -9.65]], 'gota', 0.014, 6, G + 0.128], [[[7.35, -2.84], [8.2, -2.8], [8.2, -2.6], [7.35, -2.64]], 'rain', 0.018, 4, 0], [[[11.6, 2.52], [12.45, 2.68], [12.48, 2.53], [11.63, 2.37]], 'quay', 0.018, 3, G + 0.018], [[[-3.1, 7.61], [-2.0, 7.57], [-1.2, 7.36], [-1.24, 7.21], [-2.04, 7.42], [-3.1, 7.46]], 'nobody', 0.02, 3, G + 0.018], [[[10.2, -6.7], [11.9, -6.7], [12, -7.3], [11.6, -8.1], [10.7, -8.1], [10.3, -7.4]], 'park', 0.012, 5, 0], [[[-7.85, -9.95], [-9.3, -9.95], [-9.3, -10.14], [-7.85, -10.14]], 'park', 0.018, 4, 0]]
  const out = walks.flatMap(([pts, whose, speed, n, y], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const k = i + j * 3, coat = COATS[k % 8], d = person(kit, root, k), arms = [-1, 1].map((s) => limb(kit, d, coat, s)), b = k % 3 ? umbrella(kit, d, BROLLIES[k % 7], 0.2) : undefined; b?.position.set(0.12, 0.42, 0.06); return { d, arms, b, c, whose, y, speed, from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, b, c, whose, speed, from, i, y }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.36); d.position.set(v.x, Math.max(ground(v.x, v.z), y) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = b && q ? -2.2 : 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Those who wait for a tram do not walk anywhere. They have an app, and look at it.
  for (const [i, [x, z, turn]] of ([[-4.62, 2.62, 0.1], [-4.8, 2.6, -0.4], [-3.98, 2.66, 0.3], [-8.0, 1.62, 0.2]] as const).entries()) { if (wet(x, z) < 0.08 || ways.near(x, z).d < 0) continue; const d = person(kit, root, i + 5); d.position.set(x, Math.max(ground(x, z), 0), z); d.rotation.y = turn; d.scale.setScalar(0.36); d.userData.live = false; if (i % 2) umbrella(kit, d, BROLLIES[(i * 3) % 7], 0.2).position.set(0.12, 0.42, 0.06) }
  const cafe = kit.group(root); for (const [x, z] of [[-5.0, -1.2], [-5.05, -1.62]]) { const y = ground(x, z); kit.rod(cafe, PLANK, [x, y, z], [x, y + 0.2, z], 0.006); kit.cone(cafe, BRICK, 0.13, 0.06, x, y + 0.18, z, 8); kit.disk(cafe, '#f3f0e6', 0.045, 0.008, x, y + 0.07, z) }
}
export const person = (kit: Kit, p: T.Object3D, i: number) => doll(kit, p, COATS[i % 8], i % 4 === 1 ? { skirt: ['#5f4a6a', '#3a4660'][i % 2], hair: ['#d9b25a', '#6d4630', '#a8552f'][i % 3], scarf: i % 8 === 5 ? '#e8d9a0' : undefined } : { trousers: ['#33405a', '#5a4a3c', '#2f3440'][i % 3], hair: ['#6d4630', '#d9b25a', '#3a2a22', '#b8b2a8'][i % 4], hat: i % 5 === 0 ? '#3a4660' : undefined })

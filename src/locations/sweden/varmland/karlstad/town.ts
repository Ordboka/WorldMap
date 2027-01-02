// The town around the finds: straight streets that are wider than they need to be, wooden houses that were not in the way of the fire, gardens, forest, and everybody who is out because the sun is.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { busSign } from '../../busstops'
import { doll, flag, home, limb, show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { G, PEACE, R, TOWER, canal, kept, ways, wet, type Ground } from './land'
import { WHITE, birch, boatBus, cathedral, hotel, leafy, manor, museum, office, peace, scraper, station, stone, table } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { square: 0, park: 0, quay: 0, harbour: 0, boats: 0 }

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.035), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.035)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#c9c3b8', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#5a6a72', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#5a6a72', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.5 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16 && !canal.getSpacedPoints(60).some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 0.25)) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#cfc9be', 0.08, p.y + 0.02, w.half * 1.6) } }) }
}

/** Where the bicycles go. */
const LANE: P2[] = [[0.95, -5.5], [2.2, -5.15], [3.6, -5.05], [4.4, -5.2]]
const WALLS = ['#efd9a4', '#e2a987', '#ead9b8', '#d98f72', '#f4e9cf', '#c3cdbd', '#e6bb78', '#f0dfb9', '#dba07c', '#edcb70', '#d6dcd2', '#ecc9a8']
const CABINS = ['#9b3a2c', '#f0d893', '#a8432f', '#f4efe2', '#e3b85c', '#b9c9c6', '#93362a', '#dfe6d8', '#efe6d2', '#a03c2d', '#e8c0a0']
export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03) => kit.box(root, c, w, 0.042, d, x, y, z)
  // Stora torget: after 1865 nobody wanted to stand in a narrow street again.
  plaza('#cfc4b0', -1.72, 0.85, 1.72, 0.74); for (let i = 0; i < 4; i++) plaza('#c2b59e', -2.4 + i * 0.45, 0.85, 0.03, 0.74, G - 0.029); plaza('#d8cebb', -2.95, -0.13, 1.35, 0.62, G - 0.031); plaza('#cfc4b0', -0.1, 6.02, 1.2, 0.95, G - 0.031)
  put(peace(kit, root), PEACE, 0, 1, G + 0.012); put(office(kit, root, '#e9c793', 0.62, 0.42, 0.36, true), [-2.86, 0.8], Math.PI / 2); put(office(kit, root, '#f0dcb0', 0.6, 0.4, 0.34), [-3.5, 0.78], -Math.PI / 2); put(cathedral(kit, root), [1.13, -0.42], 0, 1, G + 0.02); put(carries(station(kit, root), 'stockholm'), [-3.75, 3.66], -0.18, 0.95); put(hotel(kit, root), [-2.92, -0.83]); put(museum(kit, root), [-2.75, -5.25], 0, 1); put(scraper(kit, root), TOWER)
  // The only hill in town is a small one, and the cathedral has it.
  kit.disk(root, '#8bb45c', 0.86, 0.022, 1.18, G - 0.002, -0.42, 0.84, 36)
  // CCC, where the congresses are: glass, by the canal. The hall where they play hockey: an egg on its side.
  { const g = put(kit.group(root), [1.62, -3.0]); kit.box(g, '#d9dcd8', 0.9, 0.34, 0.5); kit.box(g, kit.glow('#ffe0a8', '#86aebc'), 0.92, 0.2, 0.4, 0, 0.06, 0); kit.box(g, kit.glow('#ffe0a8', '#86aebc'), 0.8, 0.2, 0.52, 0, 0.06, 0); kit.box(g, '#b9583f', 0.4, 0.2, 0.36, 0.12, 0.34, 0) }
  { const y = ground(-1.24, -13.9), g = put(kit.group(root), [-1.24, -13.9], 0.4, 1, y - 0.02); kit.box(g, '#d5d9da', 1.35, 0.3, 0.8); kit.box(g, kit.window, 1.36, 0.06, 0.7, 0, 0.08, 0); const r = kit.disk(g, '#9fb0b8', 0.5, 1.4, -0.7, 0.3, 0, 0.5, 32); r.rotation.z = -Math.PI / 2; r.scale.x = 0.42; r.scale.z = 0.84 }
  { const y = ground(14.6, -9.7), g = put(kit.group(root), [14.6, -9.7], 0.1, 1, y - 0.02); for (const [x, z, w, h, d, c] of [[-0.4, 0, 0.5, 0.36, 0.4, '#b9583f'], [0.1, 0.1, 0.5, 0.5, 0.36, '#e9e5da'], [0.52, -0.05, 0.36, 0.3, 0.5, '#b9583f']] as const) { kit.box(g, c, w, h, d, x, 0, z); for (let f = 0; f < Math.round(h / 0.12); f++) kit.box(g, kit.window, w * 0.9, 0.05, d + 0.01, x, 0.05 + f * 0.12, z) } }
  put(manor(kit, root), [16.3, -6.62], 0, 0.95, ground(16.3, -6.62) - 0.02)

  const homes: [number, number, number][] = [[1.4, -3.0, 0.4], [1.85, -3.0, 0.4], ...LANE.map(([x, z]): [number, number, number] => [x, z, 0.22]), [1.6, -5.3, 0.22], [2.9, -5.1, 0.22]]; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (ways.near(x + (u * w) / 2, z + (v * d) / 2).d < 0.05 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.14) return true; return false }
  // ---------- 1866 and later: stone, straight, and with room for the wind ----------
  const row = (x0: number, x1: number, z: number, d: number, tall = 1) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.46 + 0.2 * dice(nr, 1)), c = x + w / 2; if (!kept(c, z, 0.14) && !crossed(c, z, w, d)) { put(stone(kit, root, WALLS[(nr * 5) % 12], w - 0.03, (0.34 + 0.15 * dice(nr, 2)) * tall, d, nr), [c, z]); homes.push([c, z, Math.max(w, d) / 2 + 0.03]) } nr++; x += w } }
  for (const [z, d, tall] of [[-0.1, 0.36, 1], [-0.62, 0.34, 1], [-1.02, 0.3, 1], [-1.72, 0.34, 1], [-2.25, 0.32, 1], [0.92, 0.34, 1], [1.76, 0.34, 1], [2.46, 0.32, 1], [3.24, 0.34, 0.95]] as const) { row(-3.75, -0.95, z, d, tall); row(-0.5, 2.55, z, d, tall); row(2.6, 3.6, z, d, tall * 0.9) } row(-0.2, 0.95, -3.05, 0.32, 0.9); row(4, 6, 0.95, 0.3, 0.8); row(3.6, 4.5, -1.2, 0.3, 0.8)

  // ---------- the rest of the town ----------
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.12 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  const cabin = (x: number, z: number, turn: number, i: number, y: number, w = 0.27, d = 0.34) => { home(kit, root, 'falu', x, z, { w, d, h: 0.19 + 0.06 * dice(i, 4), y: y - 0.012, turn, i, chimney: i % 2 > 0, wall: CABINS[i % CABINS.length] }); homes.push([x, z, 0.29]) }
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'flats' ? 0.38 : 0.44; if (!free(u, v, r)) continue; const hs = [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16], [0, 0.2], [0, -0.2], [0.2, 0], [-0.2, 0]].map(([a, b]) => ground(u + a, v + b)), y = Math.min(...hs); if (Math.max(...hs) - y > 0.1) continue; k++
    if (kind === 'wood') cabin(u, v, 0.24 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0), i + seed, y)
    else { homes.push([u, v, r]); kit.block(root, kind === 'flats' ? ['#e6d3a8', '#d9a283', '#dfe3dd', '#c97b5c'][i % 4] : ['#c9ced0', '#8fa9b8', '#b5644f'][i % 3], kind === 'flats' ? 0.62 : 0.76, kind === 'flats' ? 0.42 : 0.24, 0.27, u, v, { y: y - 0.015, turn: dice(i, seed) > 0.5 ? 0 : 0.4 }) } } }
  // Along Älvgatan east of the canal, where the fire never came: wooden houses in a row. Then the rest of the islands, and the shores around them.
  cluster(3.9, -2.75, 6, 0.8, 1); cluster(5.4, -1.6, 9, 1.0, 2); cluster(4.6, -0.3, 6, 0.8, 3); cluster(-6.4, -1.6, 10, 1.3, 4); cluster(-6.2, -3.9, 9, 1.2, 5); cluster(-5.9, 1.55, 5, 0.9, 6, 'flats'); cluster(2.4, 5, 7, 1.0, 7, 'flats'); cluster(2.1, 4.35, 4, 0.6, 71); cluster(-2.6, 5.4, 7, 1.0, 8, 'flats'); cluster(-4.8, 5.1, 7, 1.1, 9); cluster(5.7, 3.7, 9, 1.2, 10); cluster(5.6, 5.6, 7, 1.0, 11, 'flats'); cluster(6.9, 1.6, 6, 0.9, 12); cluster(7.4, -0.4, 4, 0.7, 13)
  cluster(-0.9, -6.9, 8, 1.1, 14); cluster(2.6, -5.7, 8, 1.1, 15); cluster(3.3, -8.9, 6, 1, 16, 'flats'); cluster(5.9, -6.2, 8, 1.2, 17); cluster(6.4, -8.2, 8, 1.2, 18); cluster(7.4, -5.9, 6, 0.9, 19, 'flats'); cluster(-6.6, -6.6, 5, 0.9, 20, 'flats'); cluster(-9, 3.6, 7, 1.1, 21, 'work'); cluster(-6.9, 0.2, 3, 0.6, 22); cluster(-10.8, 1.5, 8, 1.2, 23); cluster(-10.9, 4.4, 8, 1.3, 24, 'flats'); cluster(-11, -4.4, 8, 1.4, 25); cluster(-14.7, 3.2, 6, 1.2, 26); cluster(-14.4, -2.6, 6, 1.2, 27); cluster(-8.2, 6.6, 6, 1, 28, 'flats'); cluster(-2.6, 8.7, 5, 1, 29, 'work'); cluster(0.6, 7.3, 4, 0.7, 30, 'work'); cluster(9.4, 2.9, 6, 0.9, 31, 'work'); cluster(12, -2.4, 7, 1.1, 32); cluster(12.4, -6.5, 7, 1.2, 33); cluster(1.2, -12.7, 7, 1.1, 34); cluster(3.8, -13.6, 8, 1.4, 35); cluster(-3.8, -13.1, 5, 1, 36); cluster(7.9, -12.4, 8, 1.3, 37, 'flats'); cluster(12.7, -12.8, 7, 1.3, 38); cluster(1.8, -16.5, 7, 1.4, 39); cluster(8, -16.6, 6, 1.3, 40); cluster(-1.8, 14, 9, 1.5, 41); cluster(1.4, 15.8, 7, 1.4, 42); cluster(-4.2, 15.6, 7, 1.3, 43); cluster(-10.4, 8.4, 5, 1, 44); cluster(-12, 11, 6, 1.1, 45, 'work'); cluster(-8.2, -11.4, 6, 1.4, 46); cluster(11.4, 6.3, 5, 1, 47); cluster(17.6, -3.2, 3, 0.8, 48)
  put(flag(kit, root, 0, 0, 0, 0.6), [-1.0, 1.07]); kit.rod(root, '#8a8f98', [-0.91, G, 2.1], [-0.91, G + 0.3, 2.1], 0.007); busSign(kit, root, 'varmland', ['Stora torget', '1'], 0.15, -0.91, G + 0.2, 2.1)
  // The market: awnings, strawberries, and somebody who has come for the talk.
  for (const [x, z, c] of [[-2.3, 1.02, '#d9483b'], [-2.0, 1.05, '#f4efe2'], [-2.3, 0.68, '#e9b63e']] as const) { const g = put(kit.group(root), [x, z], 0, 1, G + 0.012); kit.box(g, '#a9774a', 0.2, 0.09, 0.11); for (let i = 0; i < 8; i++) kit.ball(g, ['#d8342c', '#f0b83a', '#6fab4d', '#d8342c'][(i + Math.floor(z * 9)) % 4], 0.018, -0.075 + (i % 4) * 0.05, 0.1, i > 3 ? 0.03 : -0.03); for (const u of [-0.1, 0.1]) kit.rod(g, WHITE, [u, 0, -0.05], [u, 0.24, -0.05], 0.006); const r = kit.box(g, c, 0.26, 0.012, 0.19, 0, 0.235, 0); r.rotation.x = 0.25; for (const u of [-0.08, 0, 0.08]) kit.box(g, WHITE, 0.03, 0.013, 0.192, u, 0.236, 0).rotation.x = 0.25; const s = doll(kit, g, ['#3f78b5', '#5a9a6c', '#c96f43'][Math.floor((x + z) * 9 + 20) % 3], { hat: '#f0d58a' }); s.userData.live = false; s.position.set(0, 0, -0.13); s.scale.setScalar(0.42) }
  for (const [x, z] of [[-0.45, 5.72], [0.12, 5.7]]) table(kit, root, x, z, G + 0.011)

  // ---------- green ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  for (const [name, from, to] of [['kung', 3.6, 6.6], ['drott', 0.3, 5.8], ['herr', 0.3, 5.8], ['torgg', 1.6, 11], ['tingv', 0.6, 7.6], ['ny', 0.8, 6], ['hamn', 1, 9], ['vast', 5, 12], ['hamnl', 1, 11], ['klara', 0.6, 2], ['stenn', 0.5, 5]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 4) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.1), z = p.z + p.dx * s * (w.half + 0.1); if (p.open || kept(x, z, 0) || ways.near(x, z).d < 0.12 || wet(x, z) < 0.12 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.09) || !room(x, z, 0.24)) continue; planted.push([x, z]); leafy(kit, root, x, z, 0.3 + 0.12 * dice(i, s), ground(x, z) - 0.01) } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.3, from = 0.4) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || kept(u, v, 0.1) || wet(u, v) < 0.14 || ways.near(u, v).d < 0.2 || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.13) || !room(u, v, 0.27)) continue; planted.push([u, v]); const h = from + 0.3 * dice(i, seed + 3), y = ground(u, v) - 0.02, k = dice(i, seed + 5); if (k < mix * 0.55) birch(kit, root, u, v, h * 1.1, y, i); else if (k < mix) leafy(kit, root, u, v, h * 0.95, y, i); else kit.spruce(root, u, v, h * 1.05, y, { color: ['#2f6b4a', '#377552', '#2a6044'][i % 3] }) } }
  // The museum's park at the point, the islands, Mariebergsskogen where a town keeps its own piece of forest, and then the forest that nobody has to keep.
  wood(-2.4, -4.3, 1.7, 40, 1, 1, 0.34); wood(5.6, -3.6, 1.5, 50, 2, 1, 0.34); wood(0.6, -0.6, 2.4, 40, 3, 1, 0.28); wood(4.6, 3, 3, 60, 4, 1, 0.3); wood(-6.2, 0, 3, 50, 5, 1, 0.3); wood(-8.2, 8.6, 2.2, 130, 6, 0.45); wood(-6.4, 11.6, 2, 70, 7, 0.4); wood(1, 11.8, 2.6, 80, 8, 0.6); wood(0, 0, R, 760, 9, 0.35); wood(-14, -8, 5, 230, 10); wood(-13.6, 5, 5, 130, 11); wood(-6, -15.5, 4, 90, 12); wood(3, -15.5, 4.5, 120, 13); wood(12, -14, 5, 160, 14); wood(15.5, -6, 4, 110, 15); wood(12, 2, 4, 110, 16, 0.5); wood(0, 15.5, 5, 190, 17); wood(-15.4, 9, 4, 80, 18); wood(12, 9, 5, 120, 19, 0.45); wood(8, 13, 5, 100, 20); wood(-10.6, 0.4, 2.6, 60, 21, 0.6)
  traffic({ kit, root, every }); water({ kit, root, every }); people({ kit, root, every }, ground); return { homes }
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['e18'], '#e0503c', 4], [['e18'], 'bus 10 Gränsgatan', 30], [['e18'], '#f4f1e8', 52], [['e18'], '#3f7fc0', 17], [['-e18'], '#e9b63e', 8], [['-e18'], '#f4f1e8', 26], [['-e18'], '#8a2f3a', 44], [['-e18'], '#5a9a6c', 60], [['hamn', '-v236'], 'bus 900 Skoghall', 10], [['v236', '-hamn'], '#2f4a66', 34], [['hamn', '-torgg', '-hamn'], '#c9ccd0', 20], [['torgg'], '#5a9a6c', 40], [['torgg'], '#e88a4a', 6], [['-torgg'], '#4f8a8a', 31], [['-torgg'], 'bus 10 Mariebergsskogen', 46], [['vast'], '#d9a83e', 14], [['-vast'], '#3f78b5', 36], [['v236'], '#e0503c', 50], [['-v236'], '#f4f1e8', 22], [['hamnl', '-v236'], '#5a9a6c', 2], [['v236', '-hamnl'], '#8b93a8', 58], [['farj'], '#e9b63e', 28], [['-farj'], '#2f5490', 46], [['r63'], '#c9402f', 10], [['-r63'], '#f4f1e8', 38]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 68, cars = DRIVES.filter(([n]) => n.length < 3).map(([names, what, from]) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    // Red in the town, and yellow for the county's line to Skoghall.
    if (what.startsWith('bus')) { g = kit.live(root); bus(kit, g, what.includes('900') ? 'varmland' : 'karlstad', { len: 0.44, h: 0.15, w: 0.11, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 } else g = kit.car(root, what)
    return { way, g, from, wide: names[0].endsWith('e18'), size, axle, speed: Math.max(0.5, (way.long + 1) / ROUND) } })
  const rail = ways.way('rail'), way = journey(rail.dots), sets = [{ s: train(kit, root, 'varmland', 2), v: 1.5 }, { s: turns(kit, root, every, 4, [['sj3000', 'stockholm'], 'sj']), v: 1.9 }], GAP = 0.47
  let stop = 0, best = 9; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x + 3.7, p.z - 4.02); if (d < best) { best = d; stop = (i / (rail.dots.length - 1)) * way.long } })
  every((t) => {
    for (const { way, g, from, wide, size, axle, speed } of cars) { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, wide ? 0.09 : axle > 0.1 ? 0.07 : 0.064, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    // One from the north-west and one from the east, with a rest at the station. They never meet: it is a single line.
    const REST = 6, halves = (len: number, v: number) => (way.long - len) / v + REST, a = halves(sets[0].s.length * GAP, 1.5), b = halves(sets[1].s.length * GAP, 1.9), all = a + b + 12, k = (t + 17) % all
    sets.forEach(({ s: set, v }, j) => { const len = set.length * GAP, long = way.long - len, at = Math.min(long - 1, Math.max(1, (j ? way.long - stop : stop) - len / 2)), q = j ? k - a - 6 : k, h = at / v, trip = long / v + REST, s0 = q < h ? at * Math.sin((Math.max(0, Math.min(1, q / h)) * Math.PI) / 2) : q < h + REST ? at : at + (long - at) * (1 - Math.cos((Math.min(1, (q - h - REST) / ((long - at) / v)) * Math.PI) / 2)), s = j ? long - s0 : s0
      set.forEach((c, i) => { way.put(c, s + GAP / 2 + (set.length - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = q >= 0 && q < trip }) })
  })
}

/** Boat buses down the canal and across the harbour, a sail or two on the lake, a kayak, ducks. */
function water({ kit, root, every }: Env) {
  const run = new T.CatmullRomCurve3([...canal.getSpacedPoints(24).slice(5), ...([[3.4, 7.9], [3.55, 8.35]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z))]), v = new T.Vector3(), w = new T.Vector3(), boat = boatBus(kit, root); boat.scale.setScalar(0.52)
  const second = boatBus(kit, root); second.scale.setScalar(0.8)
  const lake = new T.CatmullRomCurve3(([[-2.5, -7.8], [-3.0, -7], [-3.75, -6.1], [-4.22, -5], [-4.2, -3.8], [-4.05, -2.6], [-4, -2.05]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z)))
  const there = (c: T.CatmullRomCurve3, o: T.Object3D, t: number, trip: number, rest: number) => { const k = (t / (trip + rest)) % 2, back = k > 1, f = Math.min(1, ((k % 1) * (trip + rest)) / trip), e = f * f * (3 - 2 * f), u = back ? 1 - e : e; c.getPointAt(u, v); c.getTangentAt(u, w); o.position.set(v.x, 0.03 + 0.004 * Math.sin(t * 2), v.z); const a = Math.atan2(-w.z, w.x); o.rotation.y = a + (back ? Math.PI : 0) + (f >= 1 ? Math.PI * ramp((k % 1) * (trip + rest), trip + 0.5, trip + rest - 0.3) : 0) }
  every((t) => { there(run, boat, t + 9, 26, 5); there(lake, second, t + 4, 22, 6); boat.visible = busy.boats < 0.5 })
  const sails = ([[6.3, 9.6, 0], [-14.6, 13.2, 1], [15.6, 6.8, 2], [18.2, 1.2, 1], [-17.4, 5.6, 0]] as const).map(([x, z, i]) => { const g = kit.live(root, x, 0.02, z); kit.boat(g, 0, 0, { len: 0.42, color: ['#ffffff', '#2f5f8a', '#c8402f'][i], cabin: '' }).userData.live = false; kit.rod(g, '#e9e3d4', [0.02, 0.05, 0], [0.02, 0.62, 0], 0.007); kit.cut(g, '#fffdf4', [[0, 0], [-0.2, 0], [0, 0.48]], 0.006, 0.012, 0.1, 0); kit.cut(g, i ? '#fffdf4' : '#e9b63e', [[0.02, 0], [0.17, 0], [0.02, 0.4]], 0.006, 0.02, 0.09, 0); return { g, x, z, i } }); every((t) => sails.forEach(({ g, x, z, i }) => { const a = t * 0.07 + i * 2; g.position.set(x + 0.3 * Math.cos(a), 0.02, z + 0.16 * Math.sin(a)); g.rotation.set(0.1 * Math.sin(t + i), -a - Math.PI / 2, 0) }))
  const gulls = Array.from({ length: 5 }, () => kit.gull(root, 0, 0, 0, 0.45)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 1 + 0.35 * i; g.position.set(1.8 + Math.cos(a) * r * 1.3, 1.5 + 0.2 * i, 6.6 + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
  const ducks = Array.from({ length: 6 }, (_, i) => { const d = kit.live(root); kit.ball(d, i ? '#c9a86a' : '#8d7a5c', i ? 0.022 : 0.036, 0, 0.012, 0, i ? 0.014 : 0.02, i ? 0.014 : 0.022); kit.ball(d, i ? '#c9a86a' : '#7a6248', i ? 0.012 : 0.016, i ? 0.018 : 0.03, i ? 0.026 : 0.038, 0); return d }); every((t) => ducks.forEach((d, i) => { const a = t * 0.1 - i * 0.17; d.position.set(1.7 + 0.5 * Math.cos(a), 0.004, -4.2 + 0.13 * Math.sin(a)); d.rotation.y = Math.atan2(-0.13 * Math.cos(a), -0.5 * Math.sin(a)) }))
}

const COATS = ['#e2574a', '#3f8fc0', '#f0b83a', '#5aa57a', '#a06fb8', '#f4efe2', '#e88a5a'], HAIR = ['#6d4630', '#e2c069', '#3a2b22', '#a8713c', '#c9c5bd']
function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  // [where, whose show wants the place, how fast, how many, does it go by bicycle]
  const walks: [P2[], keyof typeof busy, number, number, boolean?][] = [[[[-2.05, 0.58], [-1.15, 0.6], [-1.12, 0.92], [-1.4, 1.14], [-1.77, 1.14], [-1.79, 0.75]], 'square', 0.022, 7], [[[-0.62, 6.35], [0.02, 6.36], [0.02, 6.28], [-0.62, 6.27]], 'harbour', 0.03, 3], [[[-3.3, -2.9], [-3.3, -4.7], [-3.22, -4.7], [-3.22, -2.9]], 'park', 0.022, 5], [[[0.55, 0.12], [1.76, 0.12], [1.78, -0.94], [0.5, -0.94]], 'quay', 0.016, 5], [[[-3.15, 0.14], [-2.42, 0.14], [-2.36, 0.07], [-2.42, 0.0], [-3.15, 0.0], [-3.2, 0.07]], 'quay', 0.026, 4]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const k = i + j * 3, d = doll(kit, root, COATS[k % 7], { hair: HAIR[k % 5], trousers: ['#3a4660', '#e9dcc0', '#7a8fa8'][k % 3], ...(k % 4 === 1 ? { skirt: COATS[(k + 3) % 7] } : {}), ...(k % 5 === 2 ? { hat: '#f0d58a' } : {}) }), arms = [-1, 1].map((s) => limb(kit, d, COATS[k % 7], s)); return { d, arms, c, whose, speed, from: i / n + (0.25 / n) * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.36); d.position.set(v.x, Math.max(ground(v.x, v.z), whose === 'park' ? 0 : G + 0.012) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // Klarälvsbanan once carried trains up the valley. Now it is ninety kilometres of cycle road, and it begins here: bicycles along the northern bank.
  const lane = new T.CatmullRomCurve3(LANE.map(([x, z]) => new T.Vector3(x, 0, z))), bikes = ['#e2574a', '#f0b83a', '#3f8fc0'].map((c, i) => { const g = kit.live(root); for (const x of [-0.055, 0.055]) kit.ring(g, '#2b2f3a', 0.036, 0.005, x, 0.04, 0); kit.rod(g, c, [-0.055, 0.04, 0], [0, 0.085, 0], 0.005); kit.rod(g, c, [0, 0.085, 0], [0.055, 0.04, 0], 0.005); kit.rod(g, c, [0.055, 0.04, 0], [0.045, 0.115, 0], 0.005); const d = doll(kit, g, c, { hat: '#fffdf4' }); d.userData.live = false; d.position.set(-0.02, 0.045, 0); d.rotation.set(0, Math.PI / 2, 0); d.scale.setScalar(0.32); return { g, i } })
  every((t) => bikes.forEach(({ g, i }) => { const k = ((t * 0.045 + i * 0.36) % 2), back = k > 1, u = back ? 2 - k : k; lane.getPointAt(u, v); lane.getTangentAt(u, w); const s = back ? -1 : 1; g.position.set(v.x - w.z * 0.075 * s, ground(v.x, v.z) + 0.004, v.z + w.x * 0.075 * s); g.rotation.y = Math.atan2(-w.z * s, w.x * s); g.scale.setScalar(Math.max(0.01, Math.min(1, 14 * Math.min(u, 1 - u)))) }))
}

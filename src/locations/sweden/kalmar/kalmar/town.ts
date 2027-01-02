// Everything around the finds: the island with its straight streets, the castle’s ramparts, the harbour, the suburbs on the mainland, and the two bridges at the edge.
import { carries } from '@/core/voyage'
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { busSign } from '../../busstops'
import { eaves } from '../../eaves'
import { flag, home } from '../../shared'
import { castle } from '../models'
import { CASTLE, DOM, G, GATE, HALL, R, SMALL, STATION, THEATRE, TOWER, ground, kept, lay, near, ways, wet } from './land'
import { LIME, WHITE, cathedral, gate, house, jetty, leafy, museum, roses, sail, station, theatre, townHall, waterTower } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
const WALLS = ['#f0d08a', '#fbf1dc', '#e9a878', '#e8c25e', '#d8dcc8', '#f4dfb8', '#d98a66', '#c9d6d8', '#f2c9a4', '#e6b0a0', '#fff6e4', '#cfd8b8'], ROOFS = ['#b9603f', '#a9553a', '#c06a48', '#5a6068'], SAND = '#ecdcb4', PAVE = '#d3c8b2'
export function town(env: Env) {
  const { kit, root } = env; lay(kit, root); beaches(kit, root); pave(kit, root, ways, ground); rails(kit, root); bridge(kit, root); little(kit, root)
  const put = <O extends T.Object3D>(o: O, x: number, z: number, turn = 0, size = 1, y = G - 0.005) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const homes: [number, number, number][] = [], took = (x: number, z: number, r: number) => { homes.push([x, z, r]) }

  // ---------- the new town of the 1640s ----------
  kit.box(root, PAVE, 1.04, 0.06, 0.82, 1.2, G - 0.012, -1.25); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) kit.box(root, '#c4b89f', 0.1, 0.062, 0.1, 1.2 - 0.46 + i * 0.115, G - 0.012, -1.25 - 0.345 + j * 0.115)
  kit.box(root, PAVE, 1.04, 0.05, 0.9, DOM[0], G - 0.012, DOM[1]); put(cathedral(kit, root), DOM[0], DOM[1], 0, 0.78, G + 0.03); put(townHall(kit, root), HALL[0], HALL[1], 0, 0.88); put(waterTower(kit, root), TOWER[0], TOWER[1]); put(gate(kit, root), GATE[0], GATE[1], Math.PI / 2, 0.9); put(museum(kit, root), 4.62, -0.22, 0, 0.94); put(theatre(kit, root), THEATRE[0], THEATRE[1]); put(carries(station(kit, root), 'kust'), STATION[0], STATION[1], -0.81, 0.86)
  kit.box(root, PAVE, 0.86, 0.045, 1.0, -3.6, G - 0.012, -1.72); fountain(env, -3.6, -1.72)
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, -0.33, 0.33, 1]) for (const v of [-1, 0, 1]) if (near(x + (u * w) / 2, z + (v * d) / 2) < 0.03 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.1) return true; return false }
  let nr = 0; const row = (x0: number, x1: number, z: number, turn = 0) => { for (let x = x0; x < x1 - 0.2; ) { let w = 0.3 + 0.2 * dice(nr, 1); if (x + w > x1 - 0.22) w = x1 - x; const c = x + w / 2, d = 0.26, h = 0.24 + 0.05 * Math.floor(4 * dice(nr, 2)); if (!kept(c, z, 0.08) && !crossed(c, z, w, d)) { house(kit, root, c, z, G - 0.01, w - 0.025, d, h, turn, { wall: WALLS[(nr * 5) % 12], roof: ROOFS[nr % 4], floors: h > 0.3 ? 3 : 2, shop: Math.abs(z + 1.75) < 0.5 && nr % 2 ? ['#c8472f', '#2f6aa6', '#4f8f5a'][nr % 3] : undefined }); took(c, z, Math.max(w, d) / 2) } nr++; x += w } }
  const COLS: P2[] = [[-2.8, -1.79], [-1.41, 0.45], [0.75, 1.65], [1.95, 3.55], [3.85, 5.2], [5.56, 6.4]], ROWS: P2[] = [[-5.5, -3.85], [-3.85, -2.85], [-2.85, -1.75], [-1.75, -0.75], [-0.75, 0.25], [0.25, 1.4]]
  for (const [a, b] of COLS) for (const [n, s] of ROWS) { if (a > 5.4 && n < -3) continue; row(a, b, s - 0.35, 0); if (s - n > 0.9 && n > -5) row(a, b, n + 0.35, Math.PI) } row(-2.8, 0.4, -4.55); row(0.7, 3.6, -4.55)
  // The wall that was meant for cannon. Now it is a good place for ice cream.
  const wall = (pts: P2[]) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = kit.group(root, (a[0] + b[0]) / 2, G - 0.3, (a[1] + b[1]) / 2); g.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); kit.box(g, '#a99d88', l + 0.08, 0.44, 0.12); kit.box(g, '#8fb95c', l + 0.04, 0.03, 0.09, 0, 0.44, 0) } }; wall([[6.72, -0.45], [6.95, -1.3], [7.15, -2.1]]); wall([[-3.95, -4.1], [-3.98, -4.9], [-3.6, -5.55], [-3.1, -5.95]])

  // ---------- the castle’s island ----------
  { const [x, z] = CASTLE; for (const u of [-1, 1]) for (const v of [-1.15, 1.45]) { kit.disk(root, '#8a9c62', 0.5, 0.2, x + u * 1.3, G - 0.05, z + v, 0.4, 18); kit.disk(root, '#94c063', 0.4, 0.012, x + u * 1.3, G + 0.146, z + v, 0.395, 18) } for (const [w, d, u, v] of [[2.1, 0.3, 0, -1.02], [0.3, 2.1, -1.17, 0.15], [0.3, 2.1, 1.17, 0.15]]) kit.box(root, '#8a9c62', w, 0.12, d, x + u, G - 0.02, z + v)
    put(castle(kit, root, 1.86, '#f0e2bd'), x, z - 0.12, 0, 1, G + 0.02); kit.box(root, '#d9c9a2', 1.98, 0.035, 1.5, x, G - 0.01, z - 0.12); kit.box(root, SAND, 2.1, 0.02, 0.86, x, G - 0.008, z + 1.05); flag(kit, root, x - 0.7, G + 0.02, z + 0.8, 0.7)
    // The way in, over the moat from the old town.
    kit.box(root, '#a98560', 0.2, 0.03, 0.72, x, G + 0.05, z - 1.62); for (const s of [-1, 1]) { kit.rod(root, WHITE, [x + s * 0.1, G + 0.17, z - 1.98], [x + s * 0.1, G + 0.17, z - 1.26], 0.01); for (let i = 0; i < 4; i++) kit.rod(root, WHITE, [x + s * 0.1, G - 0.35, z - 1.9 + i * 0.2], [x + s * 0.1, G + 0.17, z - 1.9 + i * 0.2], 0.012) } }

  // ---------- where people live ----------
  const roof = eaves(), free = (x: number, z: number, r: number, road = r + 0.06) => Math.hypot(x, z) < R - 0.45 - r && !kept(x, z, r) && wet(x, z) > r + 0.14 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r + 0.02)
  // The old town after the town had left: small wooden houses, and roses.
  for (let i = 0; i < 200; i++) { const x = lerp(-14.6, -8.7, dice(i, 21)), z = lerp(-1.1, 0.35, dice(i, 22)) + (x < -13 ? 1.2 * dice(i, 23) : 0); if (!free(x, z, 0.2, 0.26) || !roof(x, z, 0.22, 0.3, i % 2 ? Math.PI / 2 : 0)) continue; home(kit, root, i % 3 ? 'town' : 'ochre', x, z, { y: G - 0.01, w: 0.22, d: 0.3, h: 0.15, i, turn: i % 2 ? Math.PI / 2 : 0, wall: i % 3 ? ['#f4dfb8', '#d98a66', '#cfe0d0', '#fbf1dc', '#e9c25e'][i % 5] : undefined, chimney: i % 4 === 0 }); took(x, z, 0.21); if (i % 2) roses(kit, root, x + 0.16, G, z + 0.2, i) }
  // Malmen and Ängö: villas along the streets, blocks of flats where there was room, and a school or two.
  const villas = (x0: number, x1: number, z0: number, z1: number, flats: number, n = 420) => { for (let i = 0; i < n; i++) { const s = x0 * 7 + z0, x = lerp(x0, x1, dice(i, s)), z = lerp(z0, z1, dice(i, s + 1)); if (dice(i, s + 2) < flats) { if (!free(x, z, 0.44, 0.42)) continue; const t = dice(i, s + 3) > 0.5; if (!roof(x, z, 0.68, 0.28, t ? Math.PI / 2 : 0, true)) continue; kit.block(root, ['#f0dcb0', '#e2a07c', '#e6e8e0', '#d9b36a'][i % 4], 0.68, 0.36 + 0.12 * (i % 2), 0.28, x, z, { y: G - 0.01, bays: 5, floors: 3 + (i % 2), turn: t ? Math.PI / 2 : 0, roof: '#7a828c' }); took(x, z, 0.42) } else { const t = dice(i, s + 4) > 0.5 ? Math.PI / 2 : 0; if (!free(x, z, 0.24, 0.3) || !roof(x, z, 0.24, 0.32, t)) continue; home(kit, root, i % 5 === 1 ? 'ochre' : i % 4 === 2 ? 'falu' : 'town', x, z, { y: G - 0.01, w: 0.24, d: 0.32, h: 0.18 + 0.05 * (i % 2), i, turn: t, chimney: i % 4 === 0, wall: i % 5 === 1 || i % 4 === 2 ? undefined : WALLS[i % 12] }); took(x, z, 0.24) } } }
  villas(-13, -0.5, -13.5, -5, 0.16, 900); villas(-16.8, -8.5, -5.6, 1.2, 0.06, 420); villas(-0.6, 2.2, -11.5, -7, 0.1, 160); villas(6, 9.4, -13, -6.6, 0.12, 240); villas(2, 7, -17, -14.4, 0, 90)
  // Varvsholmen, where they built ships and now build balconies.
  for (const [x, z, t] of [[10.4, -4.9, 0.55], [11.4, -4.75, 0.55], [11.9, -5.35, 0], [13.6, -5.1, 1.0], [14.4, -4.0, 1.0], [13.7, -3.9, 1.0], [15.2, -3.1, 1.0], [11.35, -2.2, 0.2]]) if (free(x, z, 0.42, 0.3)) { kit.block(root, ['#fbf6ea', '#e6e0d2', '#cf7f5c'][Math.round(x * 3) % 3], 0.66, 0.5, 0.3, x, z, { y: G - 0.01, bays: 5, floors: 4, turn: -t, roof: '#5a6068' }); took(x, z, 0.42) }
  harbour(env, took)

  for (const [x, z] of [[0.74, -1.6], [1.66, -1.6], [0.74, -0.9], [1.66, -0.9], [-4.1, -1.3], [-3.26, -1.27], [-4.1, -2.1], [-2.6, 1.28], [-1.0, 1.24], [3.4, 0.86], [5.55, 0.62]]) kit.lamp(root, x, z, G, 0.36).scale.setScalar(0.8)
  // A bus stop for the castle, one for the station, and one for whoever is on the way to Öland.
  for (const [way, u, v, side, name, line] of [['kaj', -10.4, -1.3, 1, 'Vegagatan', '401'], ['kaj', -4.6, 1.9, 1, 'Kalmar Centralstation', '405'], ['lind', 6.6, -9.4, 1, 'Ängö', '405']] as const) { const w = ways.way(way), p = w.dots.reduce((a, b) => (Math.hypot(b.x - u, b.z - v) < Math.hypot(a.x - u, a.z - v) ? b : a)), o = (w.half + 0.15) * side, x = p.x - p.dz * o, z = p.z + p.dx * o; kit.rod(root, '#8d9398', [x, G - 0.02, z], [x, G + 0.42, z], 0.009); busSign(kit, root, 'kalmar', [name, line], 0.17, x, G + 0.36, z); took(x, z, 0.16) }

  // ---------- green, as green as it gets ----------
  const planted: P2[] = [], alone = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.35 && !kept(x, z, 0.12) && wet(x, z) > 0.16 && near(x, z) > 0.17 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + 0.12) && planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  const grow = (x: number, z: number, h: number, i: number) => { planted.push([x, z]); if (i % 9 === 4) kit.spruce(root, x, z, h * 1.25, G - 0.01, { color: ['#3f7a4e', '#35704a'][i % 2] }); else leafy(kit, root, x, z, h, G - 0.01, i) }
  for (const [name, step] of [['lind', 6], ['norr', 6], ['esp', 7], ['kaj', 8], ['hamn', 9], ['varv', 7]] as const) ways.way(name).dots.forEach((p, i, l) => { if (i % step || i < 4 || i > l.length - 5 || p.open) return; for (const s of [-1, 1]) { const x = p.x - p.dz * s * (ways.way(name).half + 0.2), z = p.z + p.dx * s * (ways.way(name).half + 0.2); if (!(name === 'kaj' && x > -6.5) && alone(x, z, 0.32)) { planted.push([x, z]); leafy(kit, root, x, z, 0.44 + 0.08 * dice(i, s), G - 0.01, i + 40) } } })
  // The park between the station and the harbour, and the one behind the castle.
  for (let i = 0; i < 260; i++) { const [x0, x1, z0, z1] = [[-2.7, 1.5, 0.95, 1.36], [-16.6, -13.3, 0.6, 4.6], [-6.6, -5.0, -7.0, -2.6], [0.1, 2.3, -8, -5.7]][i % 4], x = lerp(x0, x1, dice(i, 31)), z = lerp(z0, z1, dice(i, 32)); if (alone(x, z, i % 4 ? 0.34 : 0.42)) grow(x, z, 0.4 + 0.24 * dice(i, 33), i) }
  for (let i = 0; i < 2200; i++) { const a = dice(i, 41) * TAU, d = Math.sqrt(dice(i, 42)) * R, x = Math.cos(a) * d, z = Math.sin(a) * d, port = z > 5.2 && x > -8.4 && x < 8; if (port && d < 13) continue; const wood = d > 15.2 || (x > 10.5 && z < -8) || (x < 7 && x > 1 && z < -13.6); if ((wood || dice(i, 43) < 0.32) && alone(x, z, wood ? 0.32 : 0.5)) grow(x, z, 0.36 + 0.26 * dice(i, 44), i) }
}

/** Sand where people swim: two places in the middle of town, which is two more than most towns have. */
function beaches(kit: Kit, root: T.Object3D) {
  kit.area(root, SAND, [[6.02, -4.2], [6.35, -3.72], [6.9, -3.32], [7.42, -3.3], [7.5, -3.05], [6.8, -3.0], [6.1, -3.4], [5.75, -4.1]], { y: G - 0.03, h: 0.045 })
  for (const [x, z, c, d] of [[6.55, -3.32, '#e8604c', '#fff'], [6.12, -3.8, '#f2b33c', '#fff']] as const) { kit.rod(root, WHITE, [x, G, z], [x, G + 0.3, z], 0.007); for (let i = 0; i < 8; i++) { kit.mesh(root, new T.ConeGeometry(0.15, 0.07, 3, 1, true, (i / 8) * TAU, TAU / 8), new T.MeshStandardMaterial({ color: i % 2 ? c : d, side: T.DoubleSide, roughness: 0.9 }), x, G + 0.29, z) } kit.box(root, d === '#fff' ? c : d, 0.08, 0.008, 0.19, x + 0.17, G + 0.015, z) }
  for (const [x, z] of [[-9.05, 0.42], [-9.5, 0.4]]) kit.box(root, '#8a6240', 0.22, 0.05, 0.08, x, G, z)
}
function rails(kit: Kit, root: T.Object3D) {
  const w = ways.way('stan'), end = w.dots.at(-1)!, a = Math.atan2(-end.dz, end.dx), g = kit.group(root, end.x, G, end.z); g.rotation.y = a; kit.box(g, '#c8472f', 0.05, 0.12, 0.2, 0.08, 0.03, 0); for (const s of [-1, 1]) kit.disk(g, '#5a6068', 0.02, 0.03, 0.05, 0.1, s * 0.06, 0.02, 8).rotation.z = Math.PI / 2
  const m = w.dots[w.dots.length - 13], q = kit.group(root, m.x - m.dz * -0.27, G, m.z + m.dx * -0.27); q.rotation.y = a; kit.box(q, '#c9c2b2', 2.0, 0.085, 0.24); kit.box(q, '#f2efe6', 2.0, 0.087, 0.02, 0, 0, 0.09); kit.box(q, '#5a6068', 1.1, 0.02, 0.22, -0.1, 0.36, -0.01); for (const x of [-0.5, 0.35]) kit.rod(q, '#5a6068', [x - 0.1, 0.08, -0.05], [x - 0.1, 0.36, -0.05], 0.012)
  for (const o of ways.all) if (o.name !== 'oland') o.dots.forEach((p, i) => { const n = o.dots[i + 1]; if (!p.open || !n) return; for (const s of [-1, 1]) { const x = (p.x + n.x) / 2 - p.dz * s * (o.half + 0.035), z = (p.z + n.z) / 2 + p.dx * s * (o.half + 0.035); if (ways.near(x, z, (v) => v !== o).d < 0.04) continue; const b = kit.group(root, x, (p.y + n.y) / 2, z); b.rotation.y = Math.atan2(-p.dz, p.dx); kit.box(b, LIME, 0.106, 0.28, 0.04, 0, -0.27, 0); kit.box(b, '#e9e2d0', 0.106, 0.07, 0.025, 0, 0, 0) } })
}
/** The Öland Bridge begins with a hump so that ships can get under it. After that it lies down and goes on for five kilometres; only the first bit of them fits here. */
function bridge(kit: Kit, root: T.Object3D) {
  const w = ways.way('oland'), C = '#d9d6cc', D = '#c3c0b6'; let last = -1
  w.dots.forEach((p, i) => {
    const n = w.dots[i + 1]; if (!n) return; const a = Math.atan2(-p.dz, p.dx), up = p.y - G > 0.12 || p.open
    if (up) { const g = kit.group(root, (p.x + n.x) / 2, (p.y + n.y) / 2, (p.z + n.z) / 2); g.rotation.set(0, a, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, C, 0.108, 0.075, 0.2, 0, -0.15, 0); kit.box(g, D, 0.108, 0.05, 0.38, 0, -0.078, 0); for (const s of [-1, 1]) kit.box(g, '#eceae2', 0.108, 0.05, 0.014, 0, -0.01, s * 0.182) }
    // Two legs that meet at the top; taller ones and longer steps under the hump.
    const h = p.y; if (up && wet(p.x, p.z) < 0.1 && Math.hypot(p.x, p.z) < R - 0.2 && i - last > (h > 1.0 ? 9 : 5)) { last = i; const g = kit.group(root, p.x, 0, p.z); g.rotation.y = a; for (const s of [-1, 1]) kit.rod(g, C, [0, -0.16, s * 0.11], [0, h - 0.14, s * 0.07], 0.035); kit.box(g, D, 0.16, 0.09, 0.4, 0, -0.06, 0); kit.box(g, D, 0.09, 0.05, 0.3, 0, h - 0.19, 0) }
  })
}
/** The height of the little bridge at x, seen from its middle. */
export const HALF = 1.02, back = (u: number) => { const k = Math.min(1, Math.abs(u) / HALF); return G + 0.03 + 0.34 * (0.5 + 0.5 * Math.cos(k * Math.PI)) }
/** And its child: wood, for people and bicycles, with exactly the same back. */
function little(kit: Kit, root: T.Object3D) {
  const g = kit.group(root, SMALL[0], 0, SMALL[1]), n = 30, W = ['#c79a63', '#b98a54', '#d3a76f']
  for (let i = 0; i < n; i++) { const a = -HALF + (i / n) * HALF * 2, b = a + (HALF * 2) / n, y0 = back(a), y1 = back(b), q = kit.group(g, (a + b) / 2, (y0 + y1) / 2, 0), l = Math.hypot(b - a, y1 - y0); q.rotation.z = Math.atan2(y1 - y0, b - a); kit.box(q, W[i % 3], l * 0.94, 0.022, 0.24, 0, -0.022, 0); for (const s of [-1, 1]) { kit.box(q, '#a5743f', l * 1.04, 0.05, 0.03, 0, -0.07, s * 0.08); kit.box(q, '#e0b988', l * 1.04, 0.016, 0.02, 0, 0.13, s * 0.118); if (i % 3 === 1) kit.box(q, '#e0b988', 0.014, 0.13, 0.014, 0, 0, s * 0.118) } }
  for (const x of [-0.5, -0.17, 0.17, 0.5]) for (const s of [-1, 1]) kit.rod(g, '#8a6240', [x, -0.16, s * 0.11], [x, back(x) - 0.06, s * 0.07], 0.017)
  for (const [x, s] of [[-1, -1], [1, 1]]) kit.path(root, '#d9c79a', [[SMALL[0] + s * HALF * 0.96, SMALL[1]], [SMALL[0] + s * (HALF + 0.35), SMALL[1] - 0.05], [SMALL[0] + s * (HALF + 0.5), SMALL[1] - 0.5 * -x * s]], 0.14, { y: G + 0.012 })
}
/** Water that jumps, in front of the theatre. */
function fountain({ kit, root, every }: Env, x: number, z: number) {
  kit.disk(root, '#cfc6b4', 0.23, 0.07, x, G + 0.02, z, 0.23, 24); kit.disk(root, kit.water('#4aa3c0', '#d3f0f4'), 0.195, 0.008, x, G + 0.086, z, 0.195, 24); kit.disk(root, '#cfc6b4', 0.03, 0.16, x, G + 0.05, z, 0.022, 10); const jets = Array.from({ length: 14 }, () => { const q = kit.live(root); kit.ball(q, '#f2fbff', 0.016); return q })
  every((t) => jets.forEach((q, i) => { const u = (t * 0.8 + i / 14) % 1, a = i * 2.4; q.position.set(x + Math.cos(a) * 0.15 * u, G + 0.22 + 0.62 * u * (0.55 - u), z + Math.sin(a) * 0.15 * u) }))
}
/** Tjärhovet, the port: grain in the silos, timber on the quay, oil in the tanks, and one ship that has all day. */
function harbour({ kit, root, every }: Env, took: (x: number, z: number, r: number) => void) {
  const G1 = G - 0.01, yard = (w: number, d: number, x: number, z: number, t = 0) => { const b = kit.box(root, '#c4bfb2', w, 0.03, d, x, G - 0.01, z); b.rotation.y = t }; yard(6.6, 1.5, 1.2, 7.75, 0.345); yard(4.6, 1.3, -1.6, 5.35, 0.12)
  const silo = kit.group(root, 4.55, G1, 9.7); silo.rotation.y = 0.33; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) kit.disk(silo, '#e9e4d6', 0.17, 0.95, -0.52 + i * 0.35, 0, s * 0.175, 0.17, 16); kit.box(silo, '#d9d3c2', 1.5, 0.16, 0.36, 0, 0.93, 0); kit.box(silo, '#e9e4d6', 0.34, 1.32, 0.44, 0.88, 0, 0); kit.box(silo, '#5a6068', 0.38, 0.04, 0.48, 0.88, 1.32, 0); took(4.55, 9.7, 1.1)
  for (const [x, z, r, h] of [[-2.6, 11.7, 0.34, 0.3], [-1.75, 11.95, 0.34, 0.3], [-2.05, 11.15, 0.26, 0.36], [-0.85, 11.7, 0.34, 0.3], [-3.4, 11.3, 0.26, 0.36]]) { kit.disk(root, '#f6f3ea', r, h, x, G1, z, r, 24); kit.disk(root, '#d9d5ca', r + 0.012, 0.02, x, G1 + h - 0.01, z, r + 0.012, 24); kit.cone(root, '#e6e2d6', r, 0.05, x, G1 + h, z, 24); took(x, z, r) }
  for (const [x, z, w, d, h, c, t] of [[1.5, 10.6, 1.5, 0.62, 0.34, '#b9c4c9', 0.33], [-4.6, 5.0, 1.1, 0.5, 0.3, '#c8674a', 0.12], [-4.35, 5.95, 0.9, 0.42, 0.28, '#e9dcc0', 0.12], [3.0, 11.0, 0.9, 0.5, 0.28, '#5f8aa8', 0.33], [-4.55, 11.3, 0.8, 0.5, 0.28, '#c98a4a', 0.6]] as const) { kit.block(root, c, w, h, d, x, z, { y: G1, floors: 1, bays: 6, turn: t, roof: '#8d959c' }); took(x, z, w / 2 + 0.1) }
  // Planed boards from the forest, waiting for a ship.
  for (let i = 0; i < 16; i++) { const u = -2.1 + (i % 8) * 0.44, v = i < 8 ? -0.22 : 0.24, x = 1.35 + u * 0.94 + v * 0.34, z = 8.0 - u * 0.34 + v * 0.94; if (i % 5 === 3) continue; const g = kit.group(root, x, G + 0.02, z); g.rotation.y = 0.345; for (let k = 0; k < 2 + (i % 2); k++) { kit.box(g, ['#e8c890', '#dcb878', '#f0d6a4'][(i + k) % 3], 0.34, 0.075, 0.15, 0, k * 0.09, 0); kit.box(g, '#8a6240', 0.03, 0.015, 0.15, 0, k * 0.09 + 0.075, 0) } took(x, z, 0.18) }
  // One coaster at the quay, and a crane that is having a rest.
  const ship = kit.live(root, -1.35, 0, 8.05), H: P2[] = [[-0.95, -0.17], [0.6, -0.17], [0.98, 0], [0.6, 0.17], [-0.95, 0.17]]; ship.rotation.y = 0.345; kit.area(ship, '#b3402f', H, { y: -0.1, h: 0.14, soft: false }); kit.area(ship, '#2f6a5a', H.map(([x, z]): P2 => [x * 1.02, z * 1.04]), { y: 0.04, h: 0.14, soft: false }); kit.box(ship, WHITE, 0.26, 0.3, 0.28, -0.76, 0.18, 0); kit.box(ship, kit.window, 0.265, 0.05, 0.24, -0.76, 0.38, 0); kit.disk(ship, '#e8b63c', 0.04, 0.14, -0.84, 0.48, 0, 0.035, 10); for (let i = 0; i < 4; i++) kit.box(ship, ['#e8c890', '#f0d6a4'][i % 2], 0.26, 0.09, 0.26, -0.42 + i * 0.29, 0.175, 0); every((t) => { ship.position.y = 0.006 * Math.sin(t * 0.9); ship.rotation.x = 0.006 * Math.sin(t * 0.7) })
  // Marinas: masts by the dozen.
  let k = 0; const moor = (a: P2, b: P2, n: number, turn: number) => { jetty(kit, root, a, b); const long = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / long, dz = (b[1] - a[1]) / long; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const d = ((i + 0.6) / n) * long, x = a[0] + dx * d - dz * s * 0.3, z = a[1] + dz * d + dx * s * 0.3; if (wet(x, z) > -0.2 || dice(k, 3) < 0.12) { k++; continue } const o = sail(kit, root, k, true), c = k++; o.position.set(x, 0, z); o.rotation.y = turn + (s > 0 ? Math.PI : 0); every((t) => { o.position.y = 0.008 * Math.sin(t * 1.3 + c); o.rotation.x = 0.03 * Math.sin(t * 1.1 + c * 2) }) } }
  moor([-4.45, 4.0], [-4.6, 3.02], 0, 0); moor([11.62, -3.7], [12.45, -2.6], 4, -0.65 + Math.PI / 2 - 0.92); moor([-5.3, 7.0], [-3.6, 7.2], 5, Math.PI / 2); moor([-5.35, 8.3], [-4.3, 8.4], 3, Math.PI / 2)
}

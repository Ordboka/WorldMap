// The houses of Kiruna: wooden ones along bent streets on the hill, tall ones in rows down in the hollow, and the forest around them.
import * as T from 'three'
import type { Kit, P2 } from '@/engine/kit'
import { carries } from '@/core/voyage'
import { dice, lerp } from '@/engine/ease'
import { eaves } from '../../eaves'
import { birch } from '../models'
import { BEDROOM, BIRDS, HALL, ICE, LAKE, LUOSSA, MANOR, NEW, OLD, POND, R, ROCKET, SQUARE, STATION, TARN, TOWER, level, offIce, own, route, ways } from './land'
import { crystal, hotel, inkwell } from './models'

type Height = (x: number, z: number) => number
const PAINT = ['#b5483a', '#e0a94a', '#5f8f7a', '#e9d9b0', '#c9704a', '#7a9cc0', '#b5483a', '#d9b56a'], STONE = '#8b8a9a', ROOF = ['#dfe7f7', '#e9eefa', '#d6e0f4']

export function town(kit: Kit, root: T.Object3D, ground: Height) {
  const taken: [number, number, number][] = [[...OLD, 1.15], [...NEW, 1.0], [...HALL, 0.75], [...TOWER, 0.7], [...BEDROOM, 0.9], [...STATION, 0.6], [...MANOR, 0.5], [-8.3, -0.3, 1.5], [...ROCKET, 1.9], [...BIRDS, 1.6], [9.7, 1.5, 0.7], [9.75, 0.42, 0.5], [-1.35, 0.15, 0.95]]
  // The church is wider than its road.
  { const road = route(), v = new T.Vector3(); for (let d = 0; d < road.long; d += 0.3) { road.at(d, v); taken.push([v.x, v.z, 0.42]) } }
  /** Stands on the highest of its corners, with stone under the others. */
  const stand = (x: number, z: number, turn: number, w: number, d: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return ground(x + u * c + v * s, z - u * s + v * c) })), lo = Math.min(...ys), y = Math.max(...ys) + 0.012; return { y, lo, base() { const g = kit.group(root, x, lo - 0.05, z); g.rotation.y = turn; kit.box(g, STONE, w + 0.03, y - lo + 0.05, d + 0.03) } } }

  // ---------- what everybody knows ----------
  { const g = kit.group(root, HALL[0], level(SQUARE) + 0.02, HALL[1]); crystal(kit, g) }
  const sq = level(SQUARE); kit.box(root, '#aeb7d2', 1.0, 0.03, 1.55, 9.45, sq - 0.012, 2.05); for (const [x, z] of [[9.06, 1.48], [9.06, 2.4]]) kit.lamp(root, x, z, sq, 0.55)
  { const g = kit.group(root, 9.75, ground(9.75, 0.42), 0.42); hotel(kit, g) }
  // The station: a small new one, by the lake.
  { const g = carries(kit.group(root, STATION[0] - 0.02, 0, STATION[1]), 'night'), t = 1.5; taken.push([STATION[0], STATION[1], 0.6]); const q = ways.way('spur').dots.find((d) => d.z > STATION[1])!; g.position.set(q.x - 0.29, 0, STATION[1]); g.rotation.y = t; kit.box(g, '#b9bccb', 1.7, 0.09, 0.2, 0, q.y - 0.05, 0); kit.box(g, '#e6ecfa', 1.7, 0.01, 0.06, 0, q.y + 0.04, -0.08); kit.box(g, '#3c4358', 0.02, 0.25, 0.02, -0.3, q.y, -0.06); kit.box(g, '#3c4358', 0.02, 0.25, 0.02, 0.3, q.y, -0.06); kit.box(g, '#e6ecfa', 0.8, 0.03, 0.17, 0, q.y + 0.25, -0.02); const s = kit.sign(g, 'KIRUNA', 0.085, 0, q.y + 0.19, 0.03, { bg: '#1d4f8f', ink: '#ffffff' }); s.rotation.y = 0; const b = kit.sign(g, 'KIRUNA', 0.085, 0, q.y + 0.19, 0.025, { bg: '#1d4f8f', ink: '#ffffff' }); b.rotation.y = Math.PI }
  // Where the road south crosses the line: planks between the rails, and a red and yellow cross on either side.
  { const rail = ways.way('spur').dots, road = ways.way('soder').dots, [p, q] = rail.flatMap((a) => road.map((b) => [a, b] as const)).reduce((m, o) => (Math.hypot(o[0].x - o[1].x, o[0].z - o[1].z) < Math.hypot(m[0].x - m[1].x, m[0].z - m[1].z) ? o : m)), y = Math.max(p.y, q.y), g = kit.group(root, p.x, y, p.z); g.rotation.y = Math.atan2(-p.dz, p.dx); for (const [z, w] of [[0, 0.085], [0.12, 0.09], [-0.12, 0.09]]) kit.box(g, '#6b5a52', 0.5, 0.034, w, 0, 0, z)
    for (const s of [-1, 1]) { const x = q.x + q.dx * s * 0.5 + q.dz * s * 0.27, z = q.z + q.dz * s * 0.5 - q.dx * s * 0.27, m = kit.group(root, x, ground(x, z), z); m.rotation.y = Math.atan2(q.dx * s, q.dz * s); kit.rod(m, '#8b93a8', [0, -0.03, 0], [0, 0.36, 0], 0.01); for (const k of [-1, 1]) { const b = kit.box(m, k > 0 ? '#e8b63e' : '#d8402f', 0.2, 0.026, 0.012, 0, 0, 0.012 + 0.004 * k); b.position.y = 0.31; b.rotation.z = k * 0.5 } } }
  // The manager's house and three ink bottles, all of them moved here, at the foot of the ski slope.
  { const [x, z] = MANOR, y = ground(x, z); kit.house(root, '#8a4a3a', x, z, { w: 0.5, d: 0.62, h: 0.34, y: y - 0.02, turn: 0.9, roof: '#dfe7f7', trim: '#f8f4ea', floors: 1 }); const w = kit.group(root, x, y - 0.02, z); w.rotation.y = 0.9; kit.house(w, '#8a4a3a', 0, 0.05, { w: 0.36, d: 0.7, h: 0.3, turn: Math.PI / 2, roof: '#e9eefa', trim: '#f8f4ea', door: false, chimney: false }) }
  for (const [i, [x, z, c]] of ([[-8.2, -7.75, '#5f8f7a'], [-7.55, -7.35, '#e0a94a'], [-7.75, -6.6, '#b5483a']] as const).entries()) { inkwell(kit, root, c, x, stand(x, z, 0.5, 0.4, 0.4).y, z, 0.5 + i * 0.1); taken.push([x, z, 0.36]) }

  // ---------- rows of houses ----------
  const roofs = eaves(), homes: [number, number, number][] = [], free = (x: number, z: number, r: number) => taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && offIce(x, z) > 0.35 + r && Math.hypot(x, z) < R - 0.9 && !(own(x, z)[1] < 3.4 && Math.abs(own(x, z)[0]) < 5.2) && Math.hypot(x - LUOSSA[0], z - LUOSSA[1]) > 3.7
  let n = 0
  const row = (name: string, thick: number, from: number, to: number, kind: 'wood' | 'flat' | 'new' | 'work' = 'wood', sides = [-1, 1]) => {
    const w = ways.way(name); for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) {
      const p = w.dots[i], q = n + 1, W = kind === 'wood' ? 0.4 : kind === 'work' ? 0.95 : kind === 'new' ? 0.62 : 0.78, D = kind === 'wood' ? 0.48 : kind === 'work' ? 0.6 : 0.4, o = w.half + D / 2 + (w.half > 0.2 ? 0.26 : 0.17), x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = kind === 'wood' ? 0.35 : W / 2 + 0.06
      if (dice(i, k + 5) > thick || !free(x, z, r) || ways.near(x, z).d < D / 2 + 0.13 || ways.near(x, z, (v) => v.rail).d < 0.5) continue
      const face = Math.atan2(p.x - x, p.z - z), t = stand(x, z, face, W, D); if (t.y - t.lo > 0.24 || !roofs(x, z, W, D, face, kind !== 'wood')) continue
      t.base(); homes.push([x, z, r]); n++
      if (kind === 'wood') { kit.house(root, PAINT[Math.floor(dice(q, 15) * 8)], x, z, { w: W, d: D, h: 0.27 + 0.09 * (q % 2), y: t.y, turn: face, roof: ROOF[q % 3], chimney: q % 2 > 0, trim: '#f8f4ea' }) }
      else { const h = kind === 'new' ? 0.72 + 0.4 * dice(q, 14) : kind === 'flat' ? 0.5 + 0.2 * dice(q, 14) : 0.42, c = kind === 'new' ? ['#c98a52', '#e3e5ec', '#5a5f70', '#b9694a', '#d9c6a0'][q % 5] : kind === 'flat' ? ['#e0b96a', '#c97a58', '#d8d3c8', '#a9c0b0', '#d99a72'][q % 5] : ['#c3cad8', '#8fa4bd', '#d6d9e2'][q % 3]; kit.block(root, c, W, h, D, x, z, { y: t.y, turn: face, roof: ROOF[q % 3], trim: '#eef2fb', lit: 0.7 }) }
    }
  }
  row('rak', 1, 0.4, 7, 'new', [-1]); row('rak', 1, 0.4, 2.2, 'new', [1]); row('norra', 1, 0.3, 9, 'new'); row('ost', 1, 0.2, 9, 'new', [-1]); row('tvar', 1, 0.3, 9, 'new')
  row('hauk', 1, 0.3, 99); row('berg', 1, 0.3, 99); row('jag', 1, 0.3, 99, 'flat'); row('hl', 1, 3.6, 7.6); row('hl', 1, 7.9, 99, 'flat', [-1]); row('brom', 1, 1, 99); row('gruv', 0.9, 3.4, 99, 'flat', [-1]); row('malm', 0.8, 19.2, 25.5, 'flat'); row('kurra', 0.7, 13.4, 99); row('lomb', 0.9, 2.3, 6, 'work'); row('lomb', 0.9, 7, 99); row('soder', 0.35, 1.5, 6, 'work'); row('nord', 0.5, 0.4, 2)
  // What is left of the middle of the old town: a park, a fence, and room for the ground to sink in.
  const fence: P2[] = [[-9.35, 0.95], [-8.8, 1.6], [-8.3, 2.4], [-7.85, 3.2], [-7.45, 3.95], [-6.8, 4.6], [-6.0, 5]]; for (let i = 1; i < fence.length; i++) { const [a, b] = fence[i - 1], [c, d] = fence[i], m = 5; for (let k = 0; k < m; k++) { const f = k / m, g = (k + 1) / m, x = lerp(a, c, f), z = lerp(b, d, f), u = lerp(a, c, g), v = lerp(b, d, g), y = ground(x, z), e = ground(u, v); kit.rod(root, '#4a4f64', [x, y - 0.03, z], [x, y + 0.2, z], 0.009); for (const h of [0.09, 0.18]) kit.rod(root, '#6b7088', [x, y + h, z], [u, e + h, v], 0.005) } }

  // ---------- ice ----------
  kit.area(root, '#a9c3e6', LAKE, { y: ICE, h: 0.022 }); kit.area(root, '#dbe6f7', LAKE.map(([x, z]): P2 => [-13.4 + (x + 13.4) * 0.72 + 0.1, -7.2 + (z + 7.2) * 0.72]), { y: ICE, h: 0.03 }); kit.area(root, '#a9c3e6', TARN, { y: POND, h: 0.022 })

  // ---------- trees: thin spruces low down, bare birches higher up ----------
  const trees: P2[] = []
  for (let i = 0; i < 4200; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R, d = Math.hypot(x, z), [u, v] = own(x, z)
    if (d > R - 0.35 || offIce(x, z) < 0.3 || (v < 3.2 && Math.abs(u) < 6.6) || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.12) || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.2) || ways.near(x, z).d < 0.26 || trees.some(([a, b]) => Math.hypot(x - a, z - b) < 0.3)) continue
    const y = ground(x, z), inTown = homes.some(([a, b]) => Math.hypot(x - a, z - b) < 1.1), east = x > 5 || z > 7 || z < -9; if (y > 1.95 || dice(i, 3) > (inTown ? 0.22 : east ? 0.75 : 0.34)) continue
    const slope = Math.hypot(x - LUOSSA[0], z - LUOSSA[1]) < 4; if (slope && Math.abs(x + 6.5) < 1.5 && z > LUOSSA[1] - 0.5) continue // the ski runs
    trees.push([x, z]); if (y > 1.15 || dice(i, 5) > 0.68) birch(kit, root, x, z, 0.42 + 0.2 * dice(i, 6), y - 0.02)
    else { const t = kit.spruce(root, x, z, 0.42 + 0.3 * dice(i, 6), y - 0.03, { snow: dice(i, 8) > 0.3, color: i % 2 ? '#2f5560' : '#284a58' }); t.scale.x = t.scale.z = t.scale.y * 0.74 }
  }
}

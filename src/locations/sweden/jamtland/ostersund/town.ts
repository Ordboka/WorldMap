// The houses of Östersund: plaster and brick between the lake and the hill, red and yellow wood on Frösön, and the forest that looks over their shoulders.
import { carries } from '@/core/voyage'
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { eaves } from '../../eaves'
import { FALU, WHITE, flag, home } from '../../shared'
import { townHall } from '../models'
import { BIGCHURCH, CHURCH, HALL, HOUSE, ICE, LAWN, MUSEUM, R, SQUARE, STADIUM, STATION, TOWER, VIEW, YARD, inland, level, ways } from './land'
import { arctura, bareBirch, lookout, museum, republic, sommarhagen, steamer, theatre } from './models'

type Height = (x: number, z: number) => number
const WOOD = [FALU, '#dfb45c', '#e9e2d0', FALU, '#8fae9a', '#d9a05a', FALU, '#b9c6cf'], PLASTER = ['#e3bd84', '#d99a6c', '#efe3c4', '#c9785a', '#d8cfae', '#b9c9b4', '#e8b27a', '#f1ead8'], STONE = '#a9a297', ROOF = ['#e8eef3', '#f4f7f8', '#dfe8ee']

export function town(kit: Kit, root: T.Object3D, ground: Height) {
  const taken: [number, number, number][] = [[...CHURCH, 1.45], [...TOWER, 0.7], [...HOUSE, 0.8], [...LAWN, 0.8], [...MUSEUM, 0.85], [...YARD, 0.85], [...STADIUM, 1.75], [...SQUARE, 0.62], [...HALL, 0.75], [9.65, 2.2, 0.5], [...VIEW, 0.6], [...BIGCHURCH, 0.75], [...STATION, 0.65], [7.95, 0.42, 0.5], [11.95, -5.35, 0.42], [9.95, 3.3, 0.75], [9.95, 4.0, 0.4], [8.55, -3.75, 0.7], [7.75, -2.75, 0.9], [8.6, -1.7, 0.25], [13.2, -2.3, 0.75], [14.1, -2.7, 0.6], [12.3, -2.6, 0.6], [7.75, 2.0, 0.5], [8.05, 2.5, 0.6], [1.3, -5.7, 0.9], [0.2, -4.6, 0.9], [-0.8, -3.4, 0.9], [-10.9, 1.4, 0.5], [-11.6, 1.7, 0.5], [-10.0, 5.0, 0.4]]
  /** Stands on the highest of its corners, with stone under the others. */
  const stand = (x: number, z: number, turn: number, w: number, d: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return ground(x + u * c + v * s, z - u * s + v * c) })), lo = Math.min(...ys), y = Math.max(...ys) + 0.012; return { y, lo, base() { const g = kit.group(root, x, lo - 0.05, z); g.rotation.y = turn; kit.box(g, STONE, w + 0.03, y - lo + 0.05, d + 0.03) } } }

  // ---------- what everybody knows ----------
  { const h = kit.group(root, HALL[0], level(HALL) + 0.01, HALL[1]); h.rotation.y = -Math.PI / 2; h.scale.setScalar(1.2); townHall(kit, h); flag(kit, root, 9.62, level(HALL), 1.65, 0.75).scale.multiplyScalar(0.75) }
  { const y = level(SQUARE); const g = kit.group(root, 7.78, y + 0.015, 0.57); theatre(kit, g); for (const [x, z] of [[7.36, 0.95], [8.15, 0.95]]) kit.lamp(root, x, z, y, 0.5) }
  { const g = kit.group(root, MUSEUM[0], level(MUSEUM) + 0.01, MUSEUM[1]); museum(kit, g); republic(kit, root, 8.42, level(YARD) - 0.02, -4.3, 0.8, 0.8) }
  const roofs = eaves()
  // Old houses with grass on the roof, now with snow on the grass.
  for (const [i, [x, z, t]] of ([[7.35, -5.75, 0.3], [7.95, -5.85, -0.2], [8.55, -5.6, 1.2], [7.6, -6.45, 1.5], [8.3, -6.6, 0.2]] as const).entries()) { const s = stand(x, z, t, 0.32, 0.4); s.base(); roofs(x, z, 0.36, 0.4, t); taken.push([x, z, 0.35]); const g = kit.house(root, ['#6b4a36', '#7a5640', FALU][i % 3], x, z, { w: 0.32, d: 0.4, h: 0.17, y: s.y, turn: t, roof: '#f4f7f8', trim: i % 3 === 2 ? WHITE : '#5a3f30', pitch: 0.42, chimney: i % 2 === 0 }); kit.box(g, '#8f9a5a', 0.4, 0.014, 0.5, 0, 0.165, 0) }
  { const g = kit.group(root, HOUSE[0], level(HOUSE), HOUSE[1]); g.rotation.y = 0.35; sommarhagen(kit, g) }
  arctura(kit, root, 11.95, ground(11.95, -5.35) - 0.02, -5.35); lookout(kit, root, VIEW[0], level(VIEW), VIEW[1])
  // The great church, dark brick with a tall tower.
  { const [x, z] = BIGCHURCH, g = kit.group(root, x, level(BIGCHURCH), z); g.rotation.y = 0.2; kit.box(g, '#8a4a3c', 0.42, 0.42, 0.72, 0, 0, 0.1); kit.cut(g, '#e6edf2', [[-0.25, 0], [0.25, 0], [0, 0.32]], 0.76, 0, 0.41, 0.1); kit.box(g, '#94503f', 0.28, 0.95, 0.28, 0, 0, -0.35); kit.cone(g, '#6fa995', 0.2, 0.5, 0, 0.95, -0.35, 4).rotation.y = Math.PI / 4; for (let i = 0; i < 4; i++) kit.box(g, kit.window, 0.44, 0.2, 0.05, 0, 0.12, -0.08 + i * 0.14); for (const a of [0, 1]) kit.box(g, '#2b2420', a ? 0.29 : 0.12, 0.14, a ? 0.12 : 0.29, 0, 0.74, -0.35); kit.rod(g, '#e8b63e', [0, 1.4, -0.35], [0, 1.58, -0.35], 0.008) }
  // The station: yellow, with its platform between the house and the rails.
  { const [x, z] = STATION, y = ground(x, z), t = 0.72, g = carries(kit.group(root, x + 0.12, y, z - 0.12), 'jamtland', 'inland'); g.rotation.y = -t; kit.box(g, '#c9c2b4', 1.3, 0.08, 0.2, 0, -0.03, 0.32); kit.box(g, STONE, 0.95, 0.2, 0.34, 0, -0.14, 0.02); kit.box(g, '#e9c878', 0.92, 0.3, 0.3, 0, 0.05, 0.02); kit.box(g, WHITE, 0.95, 0.025, 0.33, 0, 0.34, 0.02); const r = kit.cut(g, '#eef3f6', [[-0.19, 0], [0.19, 0], [0, 0.15]], 0.98, 0, 0.36, 0.02); r.rotation.y = Math.PI / 2; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { kit.box(g, WHITE, 0.075, 0.13, 0.012, -0.39 + i * 0.13, 0.12, 0.02 + s * 0.152); kit.box(g, kit.window, 0.05, 0.1, 0.02, -0.39 + i * 0.13, 0.135, 0.02 + s * 0.152) } kit.sign(g, 'ÖSTERSUND', 0.08, 0, 0.5, 0.2, { bg: '#1d4f8f', ink: '#ffffff' }) }

  // ---------- rows of houses ----------
  const homes: [number, number, number][] = [], free = (x: number, z: number, r: number) => taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && inland(x, z) > r + 0.12 && Math.hypot(x, z) < R - 0.8
  let n = 0
  type Sort = 'wood' | 'town' | 'flat' | 'work'
  const row = (name: string, thick: number, from: number, to: number, kind: Sort = 'wood', sides = [-1, 1]) => {
    const w = ways.way(name); for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) {
      const p = w.dots[i], q = n + 1, W = { wood: 0.36, town: 0.5, flat: 0.74, work: 0.9 }[kind], D = { wood: 0.42, town: 0.36, flat: 0.34, work: 0.55 }[kind], o = w.half + D / 2 + (kind === 'town' ? 0.1 : 0.2), x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = kind === 'wood' ? 0.31 : W / 2 + 0.04
      if (p.open || dice(i, k + 5) > thick || !free(x, z, r) || ways.near(x, z).d < D / 2 + 0.05 || ways.near(x, z, (v) => v.rail).d < 0.36) continue
      // In a bend the corners of a long house come closer to the street than its middle.
      const face = Math.atan2(p.x - x, p.z - z); if ([-1, 1].some((e) => ways.near(x + (Math.cos(face) * e * W + Math.sin(face) * D) / 2, z + (Math.cos(face) * D - Math.sin(face) * e * W) / 2).d < 0.07)) continue
      const t = stand(x, z, face, W, D); if (t.y - t.lo > 0.26 || !roofs(x, z, W, D, face, kind !== 'wood')) continue
      t.base(); homes.push([x, z, r]); n++
      if (kind === 'wood') { const c = WOOD[Math.floor(dice(q, 15) * 8)]; if (c === FALU) home(kit, root, 'falu', x, z, { w: W, d: D, h: 0.22 + 0.07 * (q % 2), y: t.y, turn: face, i: q, chimney: q % 2 > 0 }).children.slice(1, 3).forEach((m) => { (m as T.Mesh).material = kit.paint(ROOF[q % 3]) }); else kit.house(root, c, x, z, { w: W, d: D, h: 0.22 + 0.09 * (q % 2), y: t.y, turn: face, roof: ROOF[q % 3], chimney: q % 2 > 0, trim: WHITE }) }
      else { const h = kind === 'town' ? 0.42 + 0.26 * dice(q, 14) : kind === 'flat' ? 0.5 + 0.22 * dice(q, 14) : 0.32, c = kind === 'work' ? ['#c3cad8', '#8fa4bd', '#d6d9e2'][q % 3] : PLASTER[Math.floor(dice(q, 17) * 8)]; kit.block(root, c, W, h, D, x, z, { y: t.y, turn: face, roof: ROOF[q % 3], trim: '#f6ecd6', lit: 0.6 }) }
    }
  }
  row('stor', 1, 1.4, 9, 'town'); row('radhus', 1, 13.2, 19, 'town'); row('strand', 1, 0.6, 6, 'town', [-1]); row('bron', 1, 0.3, 2.2, 'town')
  row('stuguv', 1, 0.5, 6, 'flat'); row('gen', 1, 4.5, 12, 'flat'); row('fager', 1, 0.5, 99, 'flat'); row('radhus', 0.9, 19, 27, 'flat'); row('gen', 0.8, 1.5, 4.5, 'flat'); row('radhus', 0.8, 3, 9); row('radhus', 0.9, 9, 13.2, 'flat'); row('lits', 1, 0.6, 5, 'work'); row('e14', 0.4, 20, 40, 'work')
  row('bron', 0.9, 6.5, 14); row('bron', 0.7, 14, 23); row('by', 0.8, 0.8, 99); row('myr', 0.9, 0.4, 99); row('berger', 0.6, 2, 99); row('valla', 1, 0.4, 3.2, 'flat'); row('kyrk', 0.22, 4, 99); row('bron', 0.22, 24, 99); row('south', 0.32, 0, 99); row('e14', 0.14, 3, 18)

  // ---------- the harbour ----------
  { const y = ICE; kit.box(root, '#a59b8c', 0.95, 0.2, 0.34, 5.62, y - 0.06, 1.05); kit.box(root, '#f4f7f8', 0.8, 0.02, 0.2, 5.62, y + 0.14, 1.05); const s = kit.group(root, 4.95, y - 0.035, 1.5); s.rotation.y = 0.12; steamer(kit, s) }

  // ---------- trees: spruce and bare birches ----------
  const trees: P2[] = []
  for (let i = 0; i < 6400; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R
    if (Math.hypot(x, z) > R - 0.35 || inland(x, z) < 0.22 || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.1) || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.13) || ways.near(x, z).d < 0.22 || trees.some(([a, b]) => Math.hypot(x - a, z - b) < 0.27)) continue
    const y = ground(x, z), inTown = homes.some(([a, b]) => Math.hypot(x - a, z - b) < 1), hill = Math.hypot(x + 2.4, z + 2.2) < 4.2, farm = x < -5 && !hill, p = inTown ? 0.3 : hill ? 0.9 : farm ? 0.24 : 0.62
    // The fields of Frösön lie open. Trees stand in clumps between them.
    if (dice(i, 3) > p * (hill || inTown ? 1 : 0.35 + 1.1 * (0.5 + 0.5 * Math.sin(x * 1.7 + 1.3 * Math.sin(z * 0.9)) * Math.cos(z * 1.5)))) continue
    trees.push([x, z]); if (dice(i, 5) > (hill ? 0.86 : 0.55)) bareBirch(kit, root, x, y - 0.02, z, 0.44 + 0.22 * dice(i, 6), i)
    else { const t = kit.spruce(root, x, z, 0.42 + 0.3 * dice(i, 6), y - 0.03, { snow: dice(i, 8) > 0.72, color: i % 2 ? '#2f6350' : '#28574a' }); t.scale.x = t.scale.z = t.scale.y * 0.76 }
  }
  // Snow fences and hay barns in the fields.
  for (const [i, [x, z]] of ([[-8.2, -0.6], [-7.4, -3.1], [-13, -3.3], [-9.2, -6.6], [-6.8, -7.4], [-8.7, 1.9]] as P2[]).entries()) { const y = stand(x, z, i, 0.3, 0.36).y; if (homes.some(([a, b, c]) => Math.hypot(a - x, b - z) < c + 0.4) || trees.some(([a, b]) => Math.hypot(a - x, b - z) < 0.36)) continue; home(kit, root, 'shed', x, z, { w: 0.3, d: 0.36, h: 0.17, y: y - 0.03, turn: i }).children.slice(1, 3).forEach((m) => { (m as T.Mesh).material = kit.paint('#f4f7f8') }) }
}

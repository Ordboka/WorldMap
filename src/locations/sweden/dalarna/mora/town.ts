// The houses of Mora: the old corner by the church, streets of plaster and wood, red villages in their strips of field, and forest wherever nobody has cut it.
import { carries } from '@/core/voyage'
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { eaves } from '../../eaves'
import { FALU, WHITE, flag, home } from '../../shared'
import { BELFRY, BERRIES, CHURCH, CLOCKS, GARDEN, HORN, ISLAND, KNIFE, LAKE, NUSNAS, PORTAL, R, SOUP, STATION, ZORN, farmed, inland, level, metres, ways } from './land'
import { belfry, birch, church, hay, islandChurch, logHouse, museum, portal, rowan, workshop, zornHouse } from './models'

type Height = (x: number, z: number) => number
const WOOD = [FALU, FALU, '#dfb45c', FALU, '#e9e2d0', FALU, '#b9c2a8', FALU], PLASTER = ['#e3bd84', '#d99a6c', '#efe3c4', '#c9785a', '#d8cfae', '#e8b27a'], STONE = '#a59d90', ROOF = ['#8f4f3c', '#5b5560', '#a4533d', '#4d4a50']

export function town(kit: Kit, root: T.Object3D, ground: Height) {
  const taken: [number, number, number][] = [...BERRIES.map(([x, z]): [number, number, number] => [x, z, 0.5]), ...([[-1.6, 0.3, 0.45], [-0.8, 0, 0.65], [0, 0, 0.75], [0.8, 0, 0.65], [1.6, 0.3, 0.45], [-0.7, 1, 0.6], [0.5, 1, 0.6], [-0.5, 1.8, 0.55], [0.4, 1.8, 0.55]].map(([x, z, r]) => [SOUP[0] + x, SOUP[1] + z, r]) as [number, number, number][]), [...CHURCH, 1.25], [...BELFRY, 0.7], [...ZORN, 1.35], [...GARDEN, 1.15], [...PORTAL, 1.05], [0.4, -6.2, 0.85], [2.25, -7.35, 0.55], [...NUSNAS, 1.35], [...CLOCKS, 1.55], [...KNIFE, 1.45], [...HORN, 1.6], [...ISLAND, 0.8], [...STATION, 0.6], [6, 7.9, 0.75], [5.6, 8.6, 0.4], [-6.3, -5.6, 0.75], [-5.75, -7.9, 0.5], [0.55, 0.75, 0.7], [-1.0, -8.05, 0.55], [1.75, -7.95, 0.5], [-6.7, -7.6, 0.7], [-3.4, -8.3, 0.4], [-4.1, -4.75, 0.8], [3.4, -6.75, 0.5], [3.5, -7.8, 0.5], [-7.4, -4.6, 0.25], [11.2, -7.4, 0.8], [11.35, 3.65, 0.5], [-7.6, 11.6, 0.8], [-10.9, 5.6, 0.8], [CLOCKS[0] - 1.75, CLOCKS[1] + 0.45, 0.4], [5.1, 8.15, 0.55], [HORN[0] + 1, HORN[1] + 1.4, 1.1], [CLOCKS[0] + 1.6, CLOCKS[1] + 0.8, 0.5]]
  /** Stands on the highest of its corners, with stone under the others. */
  const stand = (x: number, z: number, turn: number, w: number, d: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return ground(x + u * c + v * s, z - u * s + v * c) })), lo = Math.min(...ys), y = Math.max(...ys) + 0.012; return { y, lo, base() { const g = kit.group(root, x, lo - 0.05, z); g.rotation.y = turn; kit.box(g, STONE, w + 0.03, y - lo + 0.05, d + 0.03) } } }
  const put = (o: T.Object3D, x: number, z: number, y = ground(x, z), turn = 0) => { o.position.set(x, y, z); o.rotation.y = turn; return o }

  // ---------- what everybody knows ----------
  put(church(kit, root), ...CHURCH, level(CHURCH) + 0.01).scale.setScalar(1.28); put(belfry(kit, root), ...BELFRY, level(BELFRY), 0.1).scale.setScalar(1.35)
  put(zornHouse(kit, root), ...ZORN, level(ZORN) + 0.01).scale.setScalar(1.12); put(logHouse(kit, root, 0.62, 0.42, 0.3, { wall: '#5d4636', top: '#8a7a62' }), -5.75, -7.9, undefined, 0.5); flag(kit, root, -2.95, level(ZORN) - 0.02, -7.35, 0.9)
  put(museum(kit, root), -6.3, -5.6, undefined, 0.12); put(portal(kit, root), ...PORTAL, level(PORTAL), -1.06).scale.setScalar(1.15)
  // The town hall, and the house of the race, which is yellow.
  put(kit.block(root, '#d8a878', 0.8, 0.36, 0.42, 0, 0, { roof: '#5b5560', bays: 6, floors: 2 }), -1.0, -8.05, undefined, 0.35); put(kit.block(root, '#e6c470', 0.7, 0.3, 0.34, 0, 0, { roof: '#8f4f3c', bays: 5, floors: 2 }), 1.75, -8.24, undefined, 0.15)
  // Zorn bought old log houses when nobody else wanted them, and put them on the point.
  for (const [i, [x, z, t]] of ([[0.25, 0.45, 0.4], [0.95, 0.6, -0.5], [0.5, 1.1, 1.4]] as const).entries()) if (inland(x, z) > 0.2) put(logHouse(kit, root, 0.36, 0.3, 0.17, { high: i !== 1, top: '#8f9a5a' }), x, z, stand(x, z, t, 0.4, 0.34).y - 0.02, t)
  put(islandChurch(kit, root), ...ISLAND, level(ISLAND)); put(workshop(kit, root), NUSNAS[0], NUSNAS[1] - 0.72, level(NUSNAS))
  // The station: red brick, by the platform.
  { const g = carries(kit.group(root, STATION[0], ground(...STATION), STATION[1]), 'inland'); g.rotation.y = -0.42; kit.box(g, '#c9c2b4', 1.1, 0.07, 0.16, 0, -0.02, -0.3); kit.box(g, '#b86a4c', 0.8, 0.27, 0.26); kit.box(g, WHITE, 0.83, 0.02, 0.29, 0, 0.26, 0); const r = kit.cut(g, '#5b5560', [[-0.18, 0], [0.18, 0], [0, 0.15]], 0.9, 0, 0.27, 0); r.rotation.y = Math.PI / 2; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kit.box(g, kit.window, 0.06, 0.11, 0.02, -0.32 + i * 0.128, 0.09, s * 0.132); kit.sign(g, 'MORA', 0.09, 0, 0.36, 0.16, { bg: '#1d4f8f', ink: '#ffffff' }) }

  // ---------- rows of houses ----------
  taken.push([-11.9, -7.8, 0.15]) // the bus needs the whole corner here
  const roofs = eaves(), homes: [number, number, number][] = [], free = (x: number, z: number, r: number) => taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && inland(x, z) > r + 0.14 && Math.hypot(x, z) < R - 0.8
  let n = 0
  type Sort = 'wood' | 'town' | 'flat' | 'work'
  const build = (x: number, z: number, face: number, kind: Sort, i: number) => {
    const q = n + 1, W = { wood: 0.34, town: 0.5, flat: 0.72, work: 0.85 }[kind], D = { wood: 0.42, town: 0.36, flat: 0.34, work: 0.5 }[kind], r = kind === 'wood' ? 0.3 : W / 2 + 0.04
    if (!free(x, z, r) || ways.near(x, z).d < D / 2 + (kind === 'wood' ? 0.12 : 0.05) || ways.near(x, z, (v) => v.rail).d < 0.36) return
    const c = Math.cos(face), s = Math.sin(face); if ([[-1, -1], [1, -1], [-1, 1], [1, 1]].some(([a, b]) => { const u = (a * W) / 2, v = (b * D) / 2; return ways.near(x + u * c + v * s, z - u * s + v * c).d < 0.14 })) return
    const t = stand(x, z, face, W, D); if (t.y - t.lo > 0.2 || !roofs(x, z, W, D, face, kind !== 'wood')) return
    t.base(); homes.push([x, z, r]); n++
    if (kind === 'wood') { const c = WOOD[Math.floor(dice(q, 15) * 8)]; home(kit, root, c === FALU ? 'falu' : 'ochre', x, z, { w: W, d: D, h: 0.21 + 0.07 * (q % 2), y: t.y, turn: face, i: q, wall: c, chimney: q % 2 > 0 }) }
    else { const h = kind === 'town' ? 0.38 + 0.2 * dice(q, 14) : kind === 'flat' ? 0.46 : 0.28, c = kind === 'work' ? ['#c3c8cc', '#a9b4b4', '#d6d2c6'][q % 3] : PLASTER[Math.floor(dice(q, 17) * 6)]; kit.block(root, c, W, h, D, x, z, { y: t.y, turn: face, roof: ROOF[(q + i) % 4], trim: '#f6ecd6', lit: 0.6 }) }
  }
  const row = (name: string, thick: number, from: number, to: number, kind: Sort = 'wood', sides = [-1, 1]) => {
    const w = ways.way(name), D = kind === 'wood' ? 0.42 : kind === 'work' ? 0.5 : 0.36
    for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) { const p = w.dots[i], o = w.half + D / 2 + (kind === 'town' ? 0.15 : 0.2), x = p.x - p.dz * k * o, z = p.z + p.dx * k * o; if (!p.open && dice(i, k + 5) < thick) build(x, z, Math.atan2(p.x - x, p.z - z), kind, i) }
  }
  row('badstu', 1, 0.6, 2, 'town'); row('badstu', 1, 3.2, 5, 'town'); row('e45', 1, 22.6, 26.5, 'town', [-1]); row('vasa', 1, 0.6, 2.4, 'town', [1]); row('vasa', 1, 2.2, 6, 'wood', [1]); row('vasa', 1, 6, 99); row('alv', 1, 0.6, 3.8, 'town'); row('e45', 1, 27.5, 29.6, 'work', [-1])
  row('oxberg', 1, 0.6, 7.5); row('oxberg', 0.55, 7.5, 99); row('e45', 0.7, 32, 34, 'work'); row('alv', 0.5, 5.6, 10); row('ostnor', 0.6, 0.5, 99); row('nusnas', 0.75, 0.4, 4); row('nusnas', 0.5, 5.5, 99); row('berg', 0.7, 0.8, 99); row('r70', 0.35, 1, 99); row('orsa', 0.35, 1, 99)
  row('vinas', 0.8, 0.5, 99); row('sund', 0.75, 7.5, 99); row('sund', 0.9, 0.3, 4); row('bridge', 0.9, 4, 99); row('ryssa', 0.7, 0.8, 9); row('ryssa', 0.4, 9, 99); row('e45', 0.4, 2, 22)
  // The villages did not grow along roads: farms stand in clumps, each around a yard of its own.
  for (const [v, [x, z, m]] of ([[4.9, 8.6, 7], [6.7, 9.6, 6], [5.6, 11, 4], [-1.7, 3.2, 5], [-10.2, -12.9, 6], [11.6, -4.4, 5], [9.0, 2.6, 4], [10.6, -8.6, 5], [-9.6, 6.9, 5], [11.3, 1.5, 4], [-12, -8.4, 5], [9.4, -12.4, 5], [-3.4, 9.0, 4]] as const).entries()) for (let i = 0, had = 0; i < 40 && had < m; i++) { const a = dice(i, v + 40) * 6.283, r = 1.25 * Math.sqrt(dice(i, v + 60)), before = n; build(x + Math.cos(a) * r, z + Math.sin(a) * r, Math.floor(dice(i, v + 80) * 4) * 1.571 + v * 0.4, 'wood', i); had += n - before }

  // ---------- fields, and forest ----------
  for (let i = 0, had = 0; i < 600 && had < 34; i++) { const x = (dice(i, 31) * 2 - 1) * R, z = (dice(i, 32) * 2 - 1) * R, t = dice(i, 33) * 3.1; if (!farmed(x, z) || !free(x, z, 0.42) || ways.near(x, z).d < 0.4) continue; const s = stand(x, z, t, 0.7, 0.1); if (s.y - s.lo > 0.09) continue; had++; put(hay(kit, root), x, z, s.lo - 0.01, t); taken.push([x, z, 0.38]) }
  const trees: P2[] = [], near = new Map<string, P2[]>(), key = (x: number, z: number) => `${Math.floor(x)},${Math.floor(z)}`
  const crowded = (x: number, z: number, d: number) => { for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (near.get(key(x + a, z + b))?.some(([u, v]) => Math.hypot(x - u, z - v) < d)) return true; return false }
  for (let i = 0; i < 9000; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R, field = farmed(x, z)
    if (Math.hypot(x, z) > R - 0.35 || dice(i, 3) > (field ? 0.13 : 0.95) || crowded(x, z, field ? 0.3 : 0.36) || inland(x, z) < 0.2 || ways.near(x, z).d < 0.24 || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.08) || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.13) || ways.near(x, z).d < 0.2) continue
    trees.push([x, z]); const k = key(x, z); near.set(k, [...(near.get(k) ?? []), [x, z]]); const y = ground(x, z)
    if (dice(i, 5) > (field ? 0.28 : 0.84)) { if (field && i % 5 === 0) rowan(kit, root, x, y - 0.02, z, 0.42); else birch(kit, root, x, y - 0.02, z, 0.44 + 0.2 * dice(i, 6), i) }
    else if (i % 4 === 0 && metres(x, z) < 330) { const g = kit.group(root, x, y - 0.02, z), h = 0.5 + 0.2 * dice(i, 6); g.scale.setScalar(h); kit.disk(g, '#b0693f', 0.035, 0.75, 0, 0, 0, 0.025, 5); kit.ball(g, '#4a7a50', 0.24, 0, 0.86, 0, 0.17); kit.ball(g, '#3f6d49', 0.16, 0.12, 0.72, 0.04, 0.1) }
    else { const t = kit.spruce(root, x, z, 0.46 + 0.3 * dice(i, 6), y - 0.03, { color: ['#2c6046', '#33694a', '#27543e'][i % 3] }); t.scale.x = t.scale.z = t.scale.y * 0.74 }
  }
  // Trees that somebody planted, by the church and in the garden.
  for (const [i, [x, z]] of ([[-3.0, -5.55], [-2.3, -5.4], [-1.2, -5.5], [-3.15, -6.45], [-0.95, -7.5]] as P2[]).entries()) birch(kit, root, x, ground(x, z) - 0.02, z, 0.62, i + 1)
  void LAKE
}

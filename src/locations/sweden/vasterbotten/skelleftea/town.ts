// The town around the sights: houses along the streets with everybody at home, trees in hoarfrost, and what else people know it by.
import * as T from 'three'
import type { Kit, P2 } from '@/engine/kit'
import { TAU, dice } from '@/engine/ease'
import { eaves } from '../../eaves'
import { home, type Style } from '../../shared'
import { WARM, brickChurch } from '../models'
import { BONN, CHURCH, NORDANA, OLOV, PARK, PATH, POOL, R, SARA, SPAN, STORE, WALK, dry, floor, ground, isles, net, ways } from './land'
import { SNOW } from './models'

type P = T.Object3D
/** Snow on the roof and a light on. What is turned around z is a roof. */
export function cottage(kit: Kit, p: P, style: Style, x: number, z: number, look: Parameters<typeof home>[5] = {}) {
  const g = home(kit, p, style, x, z, look), i = look.i ?? 0; let n = 0
  g.traverse((o) => { if (!(o instanceof T.Mesh)) return; if (o.rotation.z) { o.material = kit.paint(SNOW); o.scale.y *= 1.4 } else if (o.material === kit.window || o.material === kit.windowOff) o.material = dice(i, n++) > 0.3 ? kit.lit(n % 3 ? WARM : '#ffe0a0') : kit.paint('#3d4870') })
  return g
}
export function spruce(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.set(h * 0.85, h, h * 0.85); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#4a4258', 0.05, 0.16, 0, 0, 0, 0.05, 5)
  for (let k = 0; k < 3; k++) { kit.cone(g, ['#24506b', '#1f4663', '#2b5a70'][i % 3], 0.3 - k * 0.07, 0.4, 0, 0.1 + k * 0.24, 0, 7); kit.cone(g, k ? SNOW : '#9fb5ea', 0.25 - k * 0.058, 0.32, 0.02 * (i % 2), 0.2 + k * 0.25, 0, 7).rotation.y = 0.4 }
  return g
}
/** A birch with hoarfrost on every twig. `glow` stands under a lamp. */
export function birch(kit: Kit, p: P, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z), rime = ['#dfe9ff', '#cfdcff', '#e9eeff'][i % 3]; g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#e6e9f5', 0.032, 0.62, 0, 0, 0, 0.018, 6)
  for (const v of [0.12, 0.27, 0.4]) kit.box(g, '#3a3850', 0.04, 0.02, 0.05, 0.004, v, 0)
  for (let k = 0; k < 7; k++) { const a = k * 2.4 + i, y0 = 0.28 + k * 0.05, l = 0.34 - k * 0.026, X = Math.cos(a), Z = Math.sin(a); kit.rod(g, rime, [0, y0, 0], [X * l * 0.55, y0 + l * 0.8, Z * l * 0.55], 0.013); kit.mesh(g, new T.IcosahedronGeometry(0.095 - k * 0.005, 0), rime, X * l * 0.6, y0 + l * 0.8, Z * l * 0.6).scale.y = 1.5; kit.mesh(g, new T.IcosahedronGeometry(0.06, 0), rime, X * l * 0.8, y0 + l * 0.42, Z * l * 0.8).scale.y = 1.7 }
  kit.mesh(g, new T.IcosahedronGeometry(0.1, 0), rime, 0, 0.88, 0).scale.y = 1.8
  return g
}
export function lantern(kit: Kit, p: P, x: number, z: number, y = ground(x, z), h = 0.46) {
  const g = kit.group(p, x, y, z); kit.rod(g, '#2f3553', [0, 0, 0], [0, h, 0], 0.013); kit.ball(g, kit.lit('#ffe3a6'), 0.036, 0, h + 0.02, 0); kit.halo(g, '#ffb45c', 0.72, 0, h + 0.02, 0, { always: true, strength: 0.34 }); return g
}

/** Free ground for the shows: nobody builds or plants here. */
const TAKEN: [number, number, number][] = [[SARA[0] + 1, SARA[1] + 1.75, 0.85], [WALK[0][0] - 0.85, WALK[0][1] - 0.1, 0.95], [WALK[0][0] - 2, WALK[0][1] + 0.4, 0.9], [WALK[0][0] - 1.4, WALK[0][1] + 1.2, 0.8], [isles[1].x, isles[1].z, 0.65], [WALK[0][0] - 2.9, WALK[0][1] + 0.4, 0.9], [SPAN[1][0] + 0.5, SPAN[1][1] + 0.75, 0.9], [CHURCH[0], CHURCH[1], 1.75], [BONN[0], BONN[1], 2.25], [BONN[0], BONN[1] + 1.2, 1.7], [SARA[0], SARA[1], 1.35], [SARA[0], SARA[1] + 0.55, 1.25], [OLOV[0], OLOV[1], 0.62], [PARK[0], PARK[1], 0.62], [STORE[0], STORE[1], 0.65], [SPAN[0][0], SPAN[0][1], 0.75], [SPAN[1][0], SPAN[1][1], 0.8], [NORDANA[0], NORDANA[1], 1.05], [WALK[0][0], WALK[0][1], 0.75], [WALK[1][0], WALK[1][1] + 0.2, 1.05], [POOL[0], POOL[1], 1.5]]
TAKEN.push(...PATH.flatMap(([x, z], i) => { const [a, b] = PATH[i + 1] ?? [x, z]; return [0, 0.2, 0.4, 0.6, 0.8].map((k): [number, number, number] => [x + (a - x) * k, z + (b - z) * k, 0.12]) }))
export function town(kit: Kit, root: P) {
  const roofs = eaves(0.24), homes: [number, number, number][] = [], near = (l: [number, number, number][], x: number, z: number, r: number) => l.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + r)
  let n = 0
  const stand = (x: number, z: number, w: number, d: number, turn: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => ground(x + (a * w * c + b * d * s) / 2, z + (b * d * c - a * w * s) / 2))); return [Math.min(...ys), Math.max(...ys)] }
  /** Houses on both sides of a street, with their doors to it. */
  const row = (name: keyof typeof ways, thick: number, kind: 'town' | 'wood' | 'work', from = 0, to = 99) => {
    const w = ways[name]; for (const k of [-1, 1]) for (let i = Math.round(from / 0.08); i < Math.min(w.pts.length, to / 0.08); i++) {
      const p = w.pts[i]; if (Math.hypot(p.x, p.z) > R - 0.8) continue
      const big = kind !== 'wood' && dice(i, k + 31) > (kind === 'town' ? 0.4 : 0.1), W = kind === 'work' && big ? 0.85 : big ? 0.62 : 0.3, D = big ? 0.42 : 0.36, o = w.half + D / 2 + 0.14, x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = W / 2 + 0.07
      if (p.open || dice(i, k + 5) > thick || near(TAKEN, x, z, r) || near(homes, x, z, r) || dry(x, z) < r + 0.12 || net.free(x, z) < D / 2 + 0.05) continue
      const c = Math.atan2(p.x - x, p.z - z), [lo, hi] = stand(x, z, W, D, c); if (hi - lo > 0.14 || Math.abs(ways.rail.pts.reduce((m, q) => Math.min(m, Math.hypot(q.x - x, q.z - z)), 9)) < Math.hypot(W, D) / 2 + 0.12 || !roofs(x, z, W, D, c, big)) continue
      homes.push([x, z, r]); n++; kit.box(root, '#7c88b4', W + 0.02, hi - lo + 0.06, D + 0.02, x, lo - 0.05, z).rotation.y = c
      if (big) { const h = kind === 'work' ? 0.36 : [0.44, 0.58, 0.5, 0.72][n % 4], g = kit.block(root, kind === 'work' ? ['#9aa5c4', '#b4bcd4', '#a4705f'][n % 3] : ['#e2c8a4', '#c98a6a', '#d9d3cf', '#b7695a', '#dcb671'][n % 5], W, h, D, x, z, { y: hi, turn: c, roof: SNOW, floors: Math.round(h / 0.15), trim: '#efe6da', bays: Math.round(W / 0.12) }); let q = 0; g.traverse((o) => { if (o instanceof T.Mesh && (o.material === kit.window || o.material === kit.windowOff)) o.material = dice(n, q++) > 0.4 ? kit.lit(q % 4 ? WARM : '#ffe6b4') : kit.paint('#445080') }) }
      else cottage(kit, root, (['falu', 'ochre', 'town', 'falu', 'bohus'] as const)[Math.floor(dice(n, 15) * 5)], x, z, { w: W, d: D, h: 0.22, y: hi, turn: c, i: n, chimney: n % 2 > 0 })
    }
  }
  row('kanal', 1, 'town', 27.5); row('nyg', 1, 'town', 1); row('storg', 1, 'town', 2, 11); row('stat', 1, 'town'); row('e4', 0.8, 'town', 15.5, 19); row('storg', 0.4, 'wood', 11.4); row('kanal', 0.28, 'wood', 12, 27); row('brann', 0.4, 'wood'); row('lasar', 0.35, 'wood', 1.2, 9)
  row('skram', 0.3, 'wood', 14, 46); row('parkb', 0.5, 'wood', 6); row('tors', 0.3, 'wood'); row('r95', 0.35, 'work', 33, 48); row('e4', 0.5, 'work', 4, 11); row('e4', 0.7, 'work', 25, 33); row('kyrk', 0.6, 'wood', 0.4, 2.4)

  // Behind the first row: gardens, and houses that stand as they like.
  const all = Object.entries(ways).filter(([k]) => k !== 'rail').flatMap(([, w]) => w.pts.filter((_, i) => i % 3 === 0))
  for (let i = 0, k = 0; i < 2600 && k < 120; i++) {
    const x = (dice(i, 71) * 2 - 1) * (R - 0.7), z = -7.5 + 18 * dice(i, 72); if (Math.hypot(x, z) > R - 0.7 || dry(x, z) < 0.55 || ground(x, z) > 0.62 || net.free(x, z) < 0.3 || near(TAKEN, x, z, 0.22) || near(homes, x, z, 0.3)) continue
    let q = all[0], d = 99; for (const p of all) { const e = Math.hypot(p.x - x, p.z - z); if (e < d) { d = e; q = p } } if (d > 2.6 || ways.rail.pts.some((p) => Math.hypot(p.x - x, p.z - z) < 0.45)) continue
    const c = Math.atan2(-q.dz, q.dx) + (dice(i, 73) > 0.5 ? 0 : Math.PI / 2), [lo, hi] = stand(x, z, 0.3, 0.36, c); if (hi - lo > 0.1 || !roofs(x, z, 0.3, 0.36, c)) continue
    homes.push([x, z, 0.2]); k++; n++; kit.box(root, '#7c88b4', 0.32, hi - lo + 0.06, 0.38, x, lo - 0.05, z).rotation.y = c; cottage(kit, root, (['falu', 'ochre', 'falu', 'bohus', 'town'] as const)[Math.floor(dice(n, 16) * 5)], x, z, { w: 0.3, d: 0.36, h: 0.2, y: hi, turn: c, i: n, chimney: n % 3 === 0 })
  }

  // The brick church of the town itself.
  { const g = brickChurch(kit, root, 1.25); g.position.set(OLOV[0], ground(...OLOV) - 0.01, OLOV[1]); g.rotation.y = -1.4; kit.halo(g, '#ffb45c', 1.2, 0, 0.2, 0.35, { always: true, strength: 0.25 }) }
  // Nordanå: old houses that were moved to the park by the river, around a green.
  for (const [i, [x, z, a, w]] of ([[0, -0.55, 0, 0.3], [-0.61, -0.4, 0.7, 0.26], [0.61, -0.42, -0.6, 0.26], [-0.8, 0.22, 1.5, 0.22], [0.82, 0.2, -1.5, 0.24], [0.4, 0.55, 2.6, 0.2]] as const).entries()) cottage(kit, root, i === 0 ? 'ochre' : i % 3 === 2 ? 'shed' : 'falu', NORDANA[0] + x, NORDANA[1] + z, { w, d: w * 1.35, h: w * 0.75, y: ground(NORDANA[0] + x, NORDANA[1] + z), turn: a, i })
  { const x = NORDANA[0] - 0.1, z = NORDANA[1] + 0.15, g = kit.group(root, x, ground(x, z), z); spruce(kit, g, 0, 0, 0.85, 0, 1); for (let i = 0; i < 22; i++) { const v = i / 22, a = i * 2.2, r = 0.25 * (1 - v) + 0.02; kit.ball(g, kit.lit(i % 3 ? '#ffe9a8' : '#ffc861'), 0.014, Math.cos(a) * r, 0.14 + v * 0.66, Math.sin(a) * r) } kit.halo(g, '#ffce7a', 1.3, 0, 0.45, 0, { always: true, strength: 0.3 }) }
  // The town park, with its bandstand.
  { const [x, z] = PARK, y = ground(x, z); kit.disk(root, '#8a93b8', 0.2, 0.06, x, y, z, 0.2, 8); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(root, '#f2ecdc', [x + Math.cos(a) * 0.16, y, z + Math.sin(a) * 0.16], [x + Math.cos(a) * 0.16, y + 0.3, z + Math.sin(a) * 0.16], 0.011) } kit.cone(root, SNOW, 0.25, 0.14, x, y + 0.29, z, 8); kit.halo(root, '#ffb45c', 0.8, x, y + 0.25, z, { always: true, strength: 0.35 }) }
  // A slope with floodlights on Vitberget, two minutes from the shops.
  { const f: P2 = [7.4, -9.6], t: P2 = [7.5, -13.2]; for (let i = 0; i < 9; i++) { const k = i / 8, x = f[0] + (t[0] - f[0]) * k, z = f[1] + (t[1] - f[1]) * k; TAKEN.push([x, z, 0.75]); if (i % 2 === 0) for (const s of [-1, 1]) lantern(kit, root, x + s * 0.62, z, ground(x + s * 0.62, z), 0.5) } }

  // ---------- trees ----------
  const trees: [number, number, number][] = [], plant = (x: number, z: number, kind: 'birch' | 'spruce', h: number, i: number) => { if (Math.hypot(x, z) > R - 0.35 || dry(x, z) < 0.3 || net.free(x, z) < 0.14 || near(TAKEN, x, z, 0.12) || near(homes, x, z, 0.12) || near(trees, x, z, 0.04)) return; trees.push([x, z, kind === 'birch' ? 0.14 : 0.2]); (kind === 'birch' ? birch : spruce)(kit, root, x, z, h, ground(x, z) - 0.02, i) }
  for (const w of [ways.skram, ways.storg, ways.kanal]) w.pts.forEach((p, i) => { if (i % 11 === 0) for (const s of [-1, 1]) plant(p.x - p.dz * s * (w.half + 0.2), p.z + p.dx * s * (w.half + 0.2), 'birch', 0.5 + 0.15 * dice(i, s), i) })
  for (let i = 0; i < 3400; i++) { const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R, hill = ground(x, z) > 0.75, shore = dry(x, z) < 0.75; if (hill ? dice(i, 3) > 0.75 : dice(i, 3) > (shore ? 0.5 : Math.abs(z) > 5 ? 0.3 : 0.1)) continue; plant(x, z, !hill && (shore || dice(i, 4) > 0.45) ? 'birch' : 'spruce', (hill ? 0.55 : 0.48) + 0.24 * dice(i, 5), i) }
  for (const [n, q] of isles.entries()) if (n !== 1) for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.62 * Math.sqrt((i + 0.5) / 9), x = q.x + Math.cos(a) * r * q.a, z = q.z + Math.sin(a) * r * q.b; if (floor(x, z) > 0.12) (i % 3 ? birch : spruce)(kit, root, x, z, 0.42 + 0.12 * dice(i, 8), ground(x, z) - 0.02, i) } // one stays bare: it lies in front of Bonnstan
  // Street lamps.
  for (const w of [ways.kanal, ways.storg, ways.skram, ways.nyg, ways.kyrk, ways.brann]) w.pts.forEach((p, i) => { if (i % 22 === 6 && Math.hypot(p.x, p.z) < R - 0.6) { const s = i % 44 === 6 ? 1 : -1, x = p.x - p.dz * s * (w.half + 0.07), z = p.z + p.dx * s * (w.half + 0.07); if (net.free(x, z) > 0.03 && !near(homes, x, z, 0.01)) lantern(kit, root, x, z) } })
  // Where smoke comes out.
  const pipes: T.Vector3[] = [], brick = kit.paint('#9c5a48'); root.updateMatrixWorld(); root.traverse((o) => { if (o instanceof T.Mesh && o.material === brick) pipes.push(root.worldToLocal(new T.Box3().setFromObject(o).getCenter(new T.Vector3())).setY(root.worldToLocal(new T.Box3().setFromObject(o).max.clone()).y)) })
  return pipes
}

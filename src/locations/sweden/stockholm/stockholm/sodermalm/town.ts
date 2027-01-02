// Söder around the finds: rows of plaster and tin, cottages on the rocks, and everybody who has to get up the hill.
import * as T from 'three'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { leafy, plots } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import { first, known } from '@/engine/answers'
import { doll, flag, home } from '../../../shared'
import { bus, turns } from '../../../vehicles'
import { steamer, yacht } from '../../models'
import { COPPER, SLATE, WHITE, domed, ferry, hip, lilac, liner, old, panes, ridge, stone } from '../models'
import { G, R, SQ, ground, out, soder, street, ways, wet } from './ground'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Parks and bare rock: [x, z, half the width, half the depth]. */
const PARKS: [number, number, number, number][] = [[-10.6, -1.2, 2.3, 1.7], [-12.3, 2.7, 1.3, 0.9], [-15.5, 2.9, 1.3, 0.8], [13.4, 7.8, 1.9, 1.1], [17.6, 5.3, 1.7, 1.2], [15.4, 0.3, 2.6, 2.1], [17.2, -0.4, 1.4, 1.6], [3.8, 3.5, 1.5, 1.1], [16.9, 8.1, 1.6, 1.1], [-7.3, -1.25, 0.55, 0.45], [7.2, 9.75, 2.2, 0.35], [6.1, 7.5, 0.5, 0.6], [-3, -8.6, 3, 0.7], [6, -7.5, 4, 0.6], [-9.3, 5.1, 0.9, 0.5], [-0.3, 3.9, 0.4, 0.5]]
export const green = (x: number, z: number) => !soder(x, z) ? z < 8 || x < -4 : PARKS.some(([a, b, w, d]) => ((x - a) / w) ** 2 + ((z - b) / d) ** 2 < 1.05) || (z < -1 && wet(x, z) < 0.9 && wet(x, z) > 0.12)
/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
const KEEP: [number, number, number, number][] = [
  [-3.9, 5.6, 1.1, 1.05], [-3.9, 6.7, 0.5, 0.3], [-12.1, 2.9, 1.0, 0.75], [16.6, -0.75, 1.2, 1.15], [17.5, 5.3, 0.85, 0.75], [17.5, 6.1, 0.7, 0.5], [13.3, 7.8, 1.15, 0.75], [-0.8, 3.45, 0.85, 0.65], [-0.8, 4.75, 0.75, 0.8], [-15.5, 2.95, 0.75, 0.65], [3.8, 2.2, 1.55, 1.25], [10.1, 9.45, 0.98, 0.5],
  [-9.05, 5.45, 0.75, 0.75], [3.7, -4.45, 0.85, 0.65], [3.7, -5.6, 0.85, 0.85], [-10.5, 2.75, 0.6, 0.65], [3.8, 3.8, 0.8, 0.7], [-1.3, 7.75, 0.75, 0.55], [1.23, 8.75, 0.5, 0.42], [-2.75, 6.95, 0.45, 0.5], [-10.75, 1.3, 0.85, 0.55],
  [-9.9, -0.7, 0.75, 0.75], [4.7, 8.45, 0.75, 0.45], [-0.1, -1.35, 0.45, 0.42], [2.85, 10.35, 0.38, 0.2], [-3.1, 7.25, 0.55, 0.3], [-8.45, 7.06, 0.7, 0.2], [0.35, 9.0, 0.35, 0.55], [0.55, 9.6, 1.0, 0.85], [2.3, 2.95, 0.3, 0.3], [-0.35, 7.25, 0.42, 0.3], [-2.2, 7.9, 0.2, 0.25], [10.9, -3.3, 1.2, 0.45], [0.55, 2.4, 0.5, 0.35], [-7.3, -1.2, 0.35, 0.3], [18.0, 0.1, 0.5, 0.5], [3.95, 10.25, 0.5, 0.45], [14.4, -1.25, 0.5, 0.4],
]
export const kept = plots(KEEP)
const PLASTER = ['#e9c078', '#d99a62', '#efdcb0', '#c9785a', '#e6b98c', '#f0e3c4', '#dba86a', '#b86a4c', '#d9cdb2', '#e3b06a'], ROOFS = ['#4b5058', '#8c4a38', '#5f6a66', '#55524f', '#a35a40', '#6fa08c'], EARTH = ['#e3a64a', '#d98a4a', '#c9683f', '#eebf62', '#b95a3c', '#f0cf8a']

export function town(env: Env) {
  const { kit, root } = env
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = ground(x, z)) => { o.position.set(x, y - 0.008, z); o.rotation.y = turn; o.scale.multiplyScalar(size); return o }

  // ---------- what somebody from here would look for ----------
  { const g = put(domed(kit, root, '#c9a58c', '#7d8f86', 0.85), [-9.9, -0.7], 0.2, 1.35); kit.cone(g, '#7d8f86', 0.07, 0.4, 0, 1.0, 0, 8) } // Sofia Church
  { const g = put(kit.group(root), [4.7, 8.45], 0.05); kit.box(g, '#e6c184', 1.1, 0.34, 0.42); ridge(kit, g, SLATE, 1.12, 0.46, 0.24, 0.34); for (let i = 0; i < 6; i++) kit.box(g, kit.window, 0.07, 0.2, 0.43, -0.42 + i * 0.165, 0.07, 0); kit.box(g, '#e6c184', 0.26, 0.62, 0.3, 0.62, 0, 0); kit.lathe(g, COPPER, [[0.19, 0], [0.17, 0.08], [0.09, 0.14], [0.08, 0.28], [0.11, 0.3], [0.05, 0.4], [0, 0.62]], 0.62, 0.62, 0, 8) } // Maria Magdalena, where Hornsgatan begins
  { const g = put(kit.group(root), [-0.08, -1.35], 0.24), c = '#dfe3e2'; kit.box(g, '#c9c5ba', 0.66, 0.16, 0.62); for (const [w, d] of [[0.42, 0.19], [0.19, 0.42]]) { kit.box(g, c, w, 2.05, d); for (let f = 0; f < 15; f++) kit.box(g, f % 5 === 2 ? kit.windowOff : kit.window, w + 0.01, 0.055, d + 0.01, 0, 0.24 + f * 0.12, 0) } kit.box(g, '#8c969b', 0.16, 0.1, 0.16, 0, 2.05, 0) } // the tax office, which is now for students
  { const g = put(kit.group(root), [2.3, 2.95], 0.3); kit.disk(g, '#e4c9a4', 0.2, 1.6, 0, 0, 0, 0.19, 8); for (let f = 0; f < 11; f++) kit.disk(g, kit.window, 0.203, 0.05, 0, 0.14 + f * 0.13, 0, 0.2, 8); kit.cone(g, SLATE, 0.22, 0.2, 0, 1.6, 0, 8); kit.rod(g, '#9aa3ad', [0, 1.8, 0], [0, 2.0, 0], 0.012) } // Söder torn
  { const g = put(kit.group(root), [-8.47, 7.0], -0.35); kit.box(g, '#a5523a', 1.15, 0.4, 0.3); for (let i = 0; i < 11; i++) for (const y of [0.05, 0.17, 0.28]) kit.box(g, kit.window, 0.055, 0.075, 0.31, -0.5 + i * 0.1, y, 0); kit.box(g, '#5a4a44', 1.18, 0.03, 0.33, 0, 0.4, 0) } // Fotografiska, once the customs house
  { const g = put(kit.group(root), [-0.35, 7.25], -0.15); kit.box(g, '#efd9a8', 0.72, 0.5, 0.44); panes(kit, g, 0.72, 0.44, [0.08, 0.27], 6, 3, [0.05, 0.13]); hip(kit, g, SLATE, 0.74, 0.46, 0.12, 0.5, 0.7); for (let i = 0; i < 4; i++) kit.disk(g, WHITE, 0.016, 0.28, -0.12 + i * 0.08, 0.06, 0.24) } // Södra Teatern
  { const g = put(kit.group(root), [-2.2, 7.85]); kit.disk(g, '#9c5040', 0.14, 0.8, 0, 0, 0, 0.13, 8); kit.disk(g, '#b0604a', 0.17, 0.16, 0, 0.8, 0, 0.17, 8); kit.cone(g, COPPER, 0.19, 0.3, 0, 0.96, 0, 8) } // the water tower on Mosebacke
  { const g = put(kit.group(root), [10.9, -3.3], -0.55), c = '#e9dfc8'; kit.box(g, c, 2.1, 0.5, 0.26); panes(kit, g, 2.1, 0.26, [0.06, 0.17, 0.28, 0.39], 20, 2, [0.05, 0.06]); for (const s of [-0.7, 0, 0.7]) { kit.box(g, c, 0.24, 0.5, 0.7, s, 0, 0); kit.box(g, kit.window, 0.16, 0.34, 0.71, s, 0.09, 0) } kit.box(g, '#8c969b', 2.14, 0.03, 0.3, 0, 0.5, 0) } // Södersjukhuset
  { const y = ground(0.55, 2.35); kit.area(root, '#cfc2a9', [[0.15, 2.05], [1.0, 2.1], [1.05, 2.72], [0.45, 2.7]], { y: y - 0.02, h: 0.035, soft: false }); for (let i = 0; i < 3; i++) { const g = kit.group(root, 0.62 + i * 0.15, y + 0.01, 2.35 + 0.1 * (i % 2)); kit.rod(g, '#d9d4c8', [0, 0, 0], [0, 0.16, 0], 0.006); kit.cone(g, ['#e0503c', '#f4f1e6', '#e0503c'][i], 0.08, 0.05, 0, 0.14, 0, 8) } } // Medborgarplatsen
  { const g = kit.group(root, -7.3, ground(-7.3, -1.2), -1.2); kit.disk(g, '#b9b2a2', 0.16, 0.05); kit.disk(g, kit.water('#5f9db5', '#bfe6ee'), 0.13, 0.055); kit.rod(g, '#8f8a80', [0, 0, 0], [0, 0.14, 0], 0.02) } // Nytorget

  // ---------- rows of houses ----------
  const FINE = 0.09, taken = new Set<number>(), key = (x: number, z: number) => Math.round(x / FINE) * 1000 + Math.round(z / FINE)
  /** A piece of ground, if nobody else has it. */
  const site = (x: number, z: number, w: number, d: number, turn: number, gap: number, most = 0.42) => {
    const c = Math.cos(turn), s = Math.sin(turn), spots: P2[] = [], nu = Math.ceil((w + gap) / FINE), nv = Math.ceil((d + gap) / FINE); let low = 9, high = -9
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu - 0.5) * (w + gap), v = (j / nv - 0.5) * (d + gap), a = x + u * c + v * s, b = z - u * s + v * c; if (taken.has(key(a, b)) || street(a, b) < 0.06 || wet(a, b) < 0.14 || kept(a, b, 0) || out(a, b) > 0.965) return; const y = ground(a, b); low = Math.min(low, y); high = Math.max(high, y); spots.push([a, b]) }
    if (high - low > most) return
    return { spots, low, high }
  }
  /** Takes it. */
  const claim = (...a: Parameters<typeof site>) => { const s = site(...a); s?.spots.forEach(([x, z]) => taken.add(key(x, z))); return s }
  let nr = 0
  const foot = (x: number, z: number, w: number, d: number, turn: number, low: number, high: number) => { if (high - low > 0.03) put(kit.box(root, '#8f867a', w + 0.035, high - low + 0.05, d + 0.035), [x, z], turn, 1, low - 0.03) }
  const fill = ([x0, x1, z0, z1]: number[], turn: number, sizes: P2[], build: (w: number, d: number, i: number) => T.Object3D, { gap = 0.07, share = 1, step = 0.12, zone = (x: number, z: number) => soder(x, z) && !green(x, z), most = 0.3 } = {}) => {
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = Math.hypot(x1 - x0, z1 - z0) / 2, c = Math.cos(turn), s = Math.sin(turn)
    const at = (u: number, v: number): P2 => [mx + u * c + v * s, mz - u * s + v * c]
    /** How many steps it is to the next place where a house fits. */
    const ahead = known((u: number, v: number, w: number, d: number) => { let n = 0; for (; u < L; u += step, n++) { const [x, z] = at(u, v); if (!(x < x0 || x > x1 || z < z0 || z > z1 || !zone(x, z) || (share < 1 && dice(Math.round(x * 2.2), Math.round(z * 2.2)) > share)) && site(x, z, w, d, turn, gap, most)) break } return n })
    for (const [w, d] of sizes) for (let v = -L; v < L; v += step) for (let u = -L; u < L; u += step) { for (let n = ahead(u, v, w, d); n > 0; n--) u += step; if (u >= L) break; const [x, z] = at(u, v), y = claim(x, z, w, d, turn, gap, most)!; foot(x, z, w, d, turn, y.low, y.high); put(build(w, d, nr++), [x, z], turn, 1, y.high) }
  }
  const row = (walls: string[], tall: number) => (w: number, d: number, i: number) => stone(kit, root, walls[Math.floor(dice(i, 2) * walls.length)], ROOFS[Math.floor(dice(i, 3) * 6)], w, tall * (0.85 + 0.3 * dice(i, 4)), d, 4, false)
  // The old town across the lock, as far as one can see it from here.
  fill([-2.2, 5.4, 11.1, 14], 0.25, [[0.36, 0.3], [0.26, 0.26]], (w, d, i) => old(kit, root, EARTH[i % 6], ROOFS[i % 5], w, 0.42 + 0.13 * dice(i, 4), d, i), { gap: 0.05, step: 0.07, zone: () => true })
  // Cottages on the rocks: Åsöberget, Vita bergen, and along the edge above the harbour.
  for (const [x, z, t] of [[-13.1, 2.35, 0.3], [-12.9, 2.95, 1.7], [-11.2, 2.9, 0.1], [-11.5, 3.25, 0.1], [-11, -0.9, 0.4], [-11.4, -1.5, 1.3], [-10.8, -1.9, 0.2], [-10.2, -2.0, -0.2], [-12.1, -1.0, 0.7], [-8.9, -1.0, 1.5], [-7.95, 5.75, 0.3], [-10.05, 5.4, 0.35], [-10.5, 5.15, 0.4], [-5.9, 6.15, 0.3], [-5.3, 6.45, 0.35], [-4.75, 6.75, 0.35], [-6.7, 1.0, 1.4], [14.2, 7.4, 0.2], [8.6, 9.55, -0.2], [9.2, 9.4, -0.3]]) { const y = claim(x, z, 0.3, 0.36, t, 0.03, 0.5); if (y) { foot(x, z, 0.26, 0.34, t, y.low, y.high); home(kit, root, nr++ % 4 === 1 ? 'ochre' : 'falu', x, z, { w: 0.26, d: 0.34, h: 0.2, y: y.high - 0.01, turn: t, i: nr, chimney: true }) } }
  for (const [box, turn] of [[[-9, 0, 2, 9], 0.24], [[0, 12, 3, 11], -0.24], [[-9, 0, -7, 2.3], 0.24], [[-1, 12.5, -7.2, 3], 0.2], [[11, 18, -1, 9], 0.35], [[-14, -8, -7, 4], 0.4], [[-9, 9, -9.5, -6], 0.1]] as [number[], number][]) fill(box, turn, [[0.8, 0.56], [0.52, 0.44], [0.34, 0.32]], row(PLASTER, 0.5))
  // Over the water: flats among the trees, and villas on Djurgården.
  fill([-19, 19, -14, -5], 0.3, [[0.72, 0.28]], row(['#e8dcc0', '#d9b48e', '#cfd3cc', '#e6c98e', '#c98a6a'], 0.38), { gap: 0.3, share: 0.4, step: 0.28, zone: (x, z) => !soder(x, z) && !(x > 12 && z > -7.4) })
  fill([-20, -15, -5, 3], 1.4, [[0.6, 0.28]], row(['#e8dcc0', '#e6c98e'], 0.4), { gap: 0.2, share: 0.6, step: 0.2, zone: (x, z) => !soder(x, z) })
  fill([-16, -6, 8, 14], 0.6, [[0.3, 0.34]], (w, d, i) => { const g = kit.group(root); home(kit, g, i % 3 ? 'ochre' : 'falu', 0, 0, { w: w * 0.85, d, h: 0.2, i }); return g }, { gap: 0.35, share: 0.5, step: 0.2, zone: () => true })
  // ---------- gardens: a little house for every one, in its own colour ----------
  const plot = (i: number) => [14.2 + 4.4 * dice(i, 61), -2.3 + 2.9 * dice(i, 62), 0.3, 0.26, 0.5, 0.1, 0.4] as const
  for (let i = 0, k = 0; k < 30 && (i = first(i, 900, (n) => !!site(...plot(n)))) < 900; i++) { const [x, z] = plot(i), y = claim(...plot(i))!; k++; const g = put(kit.group(root), [x, z], 0.5, 1, y.high); foot(x, z, 0.28, 0.24, 0.5, y.low, y.high); kit.box(g, '#8a6b4c', 0.28, 0.012, 0.24); kit.house(g, ['#9b3a2c', '#f0e6cc', '#e8c56a', '#4f7a5a', '#7fa3b4', '#6b4a38'][k % 6], -0.07, 0, { w: 0.1, d: 0.12, h: 0.09, roof: '#5a4a4a', chimney: false, pitch: 0.45 }); for (let j = 0; j < 3; j++) kit.box(g, ['#6fa54b', '#8fc05a', '#d9604a'][(j + k) % 3], 0.035, 0.03, 0.2, 0.02 + j * 0.05, 0.01, 0) }

  // ---------- green ----------
  const leaves = ['#7fb553', '#8fc05a', '#6fa54b', '#9acb66'], planted: P2[] = []
  const free = (x: number, z: number, r: number) => ![[0, 0], [0.12, 0], [-0.12, 0], [0, 0.12], [0, -0.12]].some(([a, b]) => taken.has(key(x + a, z + b))) && !kept(x, z, r) && street(x, z) > 0.12 && wet(x, z) > 0.14 && out(x, z) < 0.975 && planted.every(([a, b]) => Math.abs(a - x) > 0.25 || Math.abs(b - z) > 0.25)
  const spot = (i: number): P2 => [(dice(i, 1) * 2 - 1) * R * SQ, (dice(i, 2) * 2 - 1) * R]
  for (let i = 0, k = 0; k < 620 && (i = first(i, 9000, (n) => { const [x, z] = spot(n); return (green(x, z) || dice(n, 3) < 0.05) && !(Math.hypot(x - 13, z - 8) < 1.5 && dice(n, 4) > 0.15) && free(x, z, 0.1) })) < 9000; i++) { const [x, z] = spot(i); k++; planted.push([x, z]); const h = 0.34 + 0.22 * dice(i, 5), y = ground(x, z) - 0.012; if (i % 9 === 4) lilac(kit, root, x, z, h, y, i); else if (i % 6 === 1 && !soder(x, z)) kit.spruce(root, x, z, h * 1.2, y, { color: '#4f8a55' }); else leafy(kit.tree(root, x, z, h, y, leaves[i % 4])) }
  traffic(env); water(env); people(env)
  for (const [x, z] of [[2.95, -5.25], [4.5, -5.3], [3.1, -5.95], [4.35, -5.9]]) kit.tree(root, x, z, 0.36, ground(x, z) - 0.01, '#7fb553')
  // The bathing place at Tanto.
  { const y = G; for (let i = 0; i < 9; i++) { const x = 17.75 + 0.55 * dice(i, 71), z = -0.35 + 0.7 * dice(i, 72); if (wet(x, z) < 0.07) continue; kit.box(root, ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff'][i % 4], 0.09, 0.008, 0.17, x, y + 0.03, z).rotation.y = i } }
}

/** Parapets and piers; the railway to the south goes on the long arches of Årstabron. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return; const turn = Math.atan2(-p.dz, p.dx), red = w.name === 'south', gold = w.name === 'skepps'
    for (const s of [-1, 1]) kit.box(root, red ? '#9b3a2c' : gold ? '#d9ae4a' : '#9aa0a3', 0.11, 0.06, 0.02, p.x - p.dz * s * (w.half + 0.01), p.y - 0.03, p.z + p.dx * s * (w.half + 0.01)).rotation.y = turn
    since += 0.1; if (since > 0.75 && p.y > 0.4) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; const under = wet(p.x, p.z) > 0 ? ground(p.x, p.z) : 0; if (under < p.y - 0.15 && street(p.x - p.dz * 0.01, p.z) < 9 && !(w.name === 'north' && p.z < 11.55)) kit.box(g, red ? '#8c3427' : '#b9ad9b', 0.1, p.y + 0.02, w.half * 1.7) } }) }
  // Two holes in the rock.
  for (const [name, end] of [['north', -1], ['south', 0]] as const) { const d = ways.way(name).dots, p = d.at(end)!, q = d.at(end ? -4 : 3)!, g = kit.group(root, p.x, p.y, p.z); g.rotation.y = Math.atan2(q.x - p.x, q.z - p.z); kit.box(g, '#8f8577', 0.66, 0.46, 0.16, 0, -0.06, 0); kit.cut(g, '#1d1a20', [[-0.15, 0], [0.15, 0], [0.15, 0.2], [0.09, 0.28], [-0.09, 0.28], [-0.15, 0.2]], 0.17, 0, 0, 0.006) }
}

/** From one street to the next, the short way to where they meet. A minus goes the other way. */
function route(names: string[]) {
  const dots = (n: string) => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let list = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; list.forEach((p, i) => next.forEach((q, j) => { const u = p.x - q.x, v = p.z - q.z; if (u * u + v * v >= best * best) return; const d = Math.hypot(u, v); if (d < best - 1e-6) { best = d; a = i; b = j } })); list = [...list.slice(0, a), ...next.slice(b)] }
  return list
}
const ROUND = 110, SPEED = 0.55, LANE = 0.066
const DRIVES: [string[], string][] = [
  [['-horns', 'got'], 'red 74 Sickla udde'], [['-got', 'horns'], 'red 74 Moa Martinsons torg'], [['stads', 'malar'], 'blue 474 Slussen'], [['-malar', '-stads'], 'blue 474 Hemmesta'], [['-got', 'folk', '-stads'], 'red 53 Henriksdalsberget'], [['stads', '-folk', 'got'], 'red 57 Motalavägen'], [['-horns', '-ring', '-katv', 'got'], 'blue 4 Gullmarsplan'], [['-got', 'katv', 'ring', 'horns'], 'blue 4 Radiohuset'],
  [['stads', 'malar'], '#e0503c'], [['-malar', '-stads'], '#f1ede2'], [['stads', 'skepps'], '#3f7fc0'], [['-skepps', '-stads'], '#e9b63e'], [['-horns', 'got'], '#5a9a6c'], [['-got', 'horns'], '#8a2f3a'], [['-got', 'folk', '-stads'], '#c9ccd0'], [['-horns', '-ring', '-katv', 'got'], '#2f4a66'], [['-got', 'katv', 'ring', 'horns'], '#e88a4a'], [['-malar', 'skepps'], '#f1ede2'], [['-skepps', 'malar'], '#3f78b5'], [['stads', '-folk', 'got'], '#d9a83e'],
]
function traffic({ kit, root, every }: Env) {
  const o = new T.Object3D(), TICKS = ROUND * 4, planned: { f: Float32Array; wide: number }[] = []
  const fleet = DRIVES.flatMap(([names, what], n) => {
    const [kind, ...line] = what.split(' ')
    const way = journey(route(names)), half = kind === 'red' ? 0.23 : kind === 'blue' ? 0.28 : 0.1, own = new Float32Array(TICKS * 6).fill(99)
    for (let k = 0; k < TICKS; k++) { const s = (k / 4) * SPEED; if (s > way.long) break; way.put(o, s, LANE, 0, half * 0.5); for (let i = 0; i < 3; i++) { const u = (i - 1) * (half - 0.05); own[k * 6 + i * 2] = o.position.x + Math.cos(o.rotation.y) * u; own[k * 6 + i * 2 + 1] = o.position.z - Math.sin(o.rotation.y) * u } }
    // Nobody sets out before there is a gap all the way.
    const free = (from: number) => planned.every(({ f, wide }) => { for (let k = 0; k < TICKS; k++) { const q = ((k + from * 4) % TICKS) * 6; if (own[q] > 90 || f[k * 6] > 90) continue; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (Math.hypot(own[q + i * 2] - f[k * 6 + j * 2], own[q + i * 2 + 1] - f[k * 6 + j * 2 + 1]) < wide) return false } return true })
    for (let i = 0; i < ROUND / 2; i++) { const from = (n * 37 + i * 7) % ROUND; if (!free(from)) continue
      planned.push({ f: own.map((_, k) => own[(k + from * 24) % own.length]), wide: 0.118 })
      const g = what[0] === '#' ? kit.car(root, what) : kit.live(root); let size = 0.34, axle = 0.05
      if (kind === 'red') { bus(kit, g, 'sl', { len: 0.44, h: 0.145, w: 0.1, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.12 } else if (kind === 'blue') { bus(kit, g, 'slBlue', { len: 0.52, h: 0.145, w: 0.1, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.13 }
      return [{ way, g, from, size, axle }] }
    return []
  })
  const line = (name: string, set: T.Object3D[], v: number, off: number, back: boolean) => { const w = ways.way(name), way = journey(back ? [...w.dots].reverse() : w.dots), all = (way.long + set.length * 0.47) / v + 11; return (t: number) => { const s = ((t + off) % all) * v; set.forEach((g, i) => { const d = s - i * 0.47; g.visible = d > 0.1 && d < way.long - 0.1; if (g.visible) way.put(g, d, 0, 0.05, 0.14) }) } }
  const trains = [line('north', turns(kit, root, every, 4, ['snall', 'pendel'], { to: { pendel: '41 Södertälje C' } }), 1.1, 3, false), line('south', turns(kit, root, every, 4, [['sj3000', 'stockholm'], 'pendel'], { to: { pendel: '43 Nynäshamn' } }), 1.1, 1, false)]
  every((t) => { for (const { way, g, from, size, axle } of fleet) { const s = ((t + from) % ROUND) * SPEED; g.visible = s < way.long; if (g.visible) { way.put(g, s, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } for (const f of trains) f(t) })
}

function water({ kit, root, every }: Env) {
  const loop = (...p: P2[]) => new T.CatmullRomCurve3(p.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  const LAKE = loop([7, 12], [10, 11.4], [13.2, 10.7], [15, 10.2], [14, 11], [10.5, 12], [7.5, 12.7]), BAY = loop([6, -9.2], [9.5, -8.1], [12.3, -6.6], [13.4, -5.9], [12.2, -7.1], [9.2, -8.5], [5.8, -9.7], [3.6, -10.4]), HOP = loop([-2.6, 11.2], [-4.6, 10.6], [-6.4, 10.2], [-7.8, 10.7], [-6.4, 10.9], [-4.4, 11.3])
  const fleet = [[steamer(kit, root, 0.95), LAKE, 0], [yacht(kit, root, 0.5), LAKE, 0.5], [kit.boat(root, 0, 0, { color: '#9c5a32', len: 0.38 }), BAY, 0], [yacht(kit, root, 0.42, '#8a2f2a'), BAY, 0.5], [ferry(kit, root), HOP, 0]] as [T.Object3D, T.CatmullRomCurve3, number][], p = new T.Vector3(), q = new T.Vector3()
  every((t) => fleet.forEach(([g, c, off], i) => { const u = (off + (t * 0.22) / c.getLength()) % 1; c.getPointAt(u, p); c.getTangentAt(u, q); g.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 1.7 + i), p.z); g.rotation.y = Math.atan2(-q.z, q.x) }))
  // The ferry to Finland, by the quay below the cliff.
  { const g = liner(kit, root, 2.7); g.position.set(-13.7, 0.01, 5.3); g.rotation.y = -0.42; g.userData.live = false }
  for (let i = 0, k = 0; i < 700 && k < 30; i++) { const x = (dice(i, 31) * 2 - 1) * 17, z = (dice(i, 32) * 2 - 1) * 12, d = wet(x, z); if (d > -0.12 || d < -0.2 || out(x, z) > 0.93 || street(x, z) < 0.3 || (x < -10.5 && z > 3.5) || Math.hypot(x - 10.1, z - 10.5) < 1.2 || Math.hypot(x + 15.5, z - 4.5) < 1.4 || [LAKE, BAY, HOP].some((c) => c.getSpacedPoints(50).some((o) => Math.hypot(o.x - x, o.z - z) < 0.45))) continue; k++; const e = 0.1, a = Math.atan2(wet(x + e, z) - wet(x - e, z), wet(x, z + e) - wet(x, z - e)), g = i % 3 ? kit.boat(root, x, z, { color: ['#ffffff', '#9c5a32', '#e8e2d2', '#2f5f8f'][k % 4], len: 0.3, turn: a }) : yacht(kit, root, 0.36, ['#ffffff', '#24466e'][k % 2], true); g.position.set(x, 0.01, z); g.rotation.y = a; g.userData.live = false }
  const gulls = Array.from({ length: 6 }, (_, i) => ({ g: kit.gull(root, 0, 0, 0, 0.36), x: [-3, 9, -11][i % 3], z: [10.6, 11, 7.5][i % 3] })); every((t) => gulls.forEach(({ g, x, z }, i) => { const a = t * 0.45 + i * 1.3; g.position.set(x + Math.cos(a) * (0.9 + i * 0.08), 2.1 + 0.14 * Math.sin(t * 0.8 + i) + i * 0.05, z + Math.sin(a) * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 8 + i) }))
}

function people({ kit, root }: Env) {
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#f1ede2', '#2f4a66', '#e88a4a'], spots: P2[] = []
  for (let i = 0, k = 0; i < 6000 && k < 110; i++) { const x = (dice(i, 43) * 2 - 1) * 18, z = (dice(i, 44) * 2 - 1) * 12, s = street(x, z); if (wet(x, z) < 0.1 || out(x, z) > 0.95 || kept(x, z, 0.05) || !(s > 0.03 && s < 0.06) || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.3)) continue; k++; spots.push([x, z]); const g = doll(kit, root, COATS[i % 9], { skirt: i % 3 === 1 ? COATS[(i * 4) % 9] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4], trousers: ['#3a4660', '#8a7a68', '#2f3440'][i % 3] }); g.position.set(x, ground(x, z), z); g.rotation.y = dice(i, 41) * TAU; g.scale.setScalar(0.36); g.userData.live = false }
  flag(kit, root, 2.7, ground(2.7, 10.35), 10.35, 0.62)
}

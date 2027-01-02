// The suburbs around the finds: gardens, flats among the pines, the cemetery, and the green line on its way past all of them.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, flag } from '../../../shared'
import { bus } from '../../../vehicles'
import { metrocar } from '../models'
import { R, ground, out, street, ways, wet } from './ground'
import { GRANITE, WHITE, cottage, cross, flats, grave, leafy, pine, villa } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Skogskyrkogården, after the map, a little wider. */
const YARD: P2[] = [[5.3, 3.1], [6.7, 2.95], [8.4, 3.35], [9.8, 4.1], [9.8, 5.6], [9.4, 7.2], [8.9, 8.6], [7.9, 10.6], [6.9, 11], [5.3, 10.4], [4.65, 9.2], [4.8, 7.4], [5.1, 5.9], [5.15, 4.4]]
const within = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
export const yard = (x: number, z: number) => x > 4.6 && x < 9.9 && z > 2.9 && z < 11.1 && within(YARD, x, z)
/** The big open lawn by the gate, with the cross and the grove of elms. */
export const lawn = (x: number, z: number) => yard(x, z) && x < 7.9 - Math.max(0, z - 5) * 0.5 && z < 6.9
/** Pine woods: [x, z, half the width, half the depth]. */
const WOODS: [number, number, number, number][] = [[13.3, -3.6, 1.9, 3.1], [13, 0.8, 1.6, 1.4], [-8, -11.3, 2.8, 0.8], [-12.9, -3.2, 1.2, 1.6], [10.5, 8, 1.1, 2.4], [6.4, 13.3, 2.2, 1.3], [-9.5, 10.2, 2.4, 1.4], [-4.2, 9.6, 1.1, 1.5], [-13.6, 1, 0.9, 1.6], [6, -2.4, 1.6, 2], [7.7, 0.6, 1.6, 1.2], [11, -10.5, 1.6, 0.5], [5.5, -9.6, 1, 0.7]]
export const wood = (x: number, z: number) => (yard(x, z) && !lawn(x, z)) || WOODS.some(([a, b, w, d]) => ((x - a) / w) ** 2 + ((z - b) / d) ** 2 < 1)
/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
const KEEP: [number, number, number, number][] = [
  [-0.34, -8.6, 1.05, 1.1], [-1.75, -8.4, 0.75, 0.7], [0.2, -6.4, 1.2, 1.15], [-0.5, -7.7, 1, 0.6], [-3.1, -6.05, 1.75, 1.6], [-9.5, -8.35, 1.5, 1.3], [11.3, -5.7, 1.15, 1.1], [-1.75, 0.55, 1.05, 0.85], [1, 0.95, 0.8, 0.7], [-8.5, 1.5, 1.1, 0.85], [1.75, 14, 1.7, 1.1], [-1.8, 13.95, 0.95, 0.85],
  [8.1, 7.3, 0.85, 0.8], [8.5, 4.45, 0.85, 0.6], [7.4, 5.5, 0.85, 0.75], [-0.6, -4.9, 0.75, 0.55], [4.6, -10.85, 0.7, 0.7], [6.15, 9.6, 0.5, 0.9], [-1.05, -1.35, 0.5, 0.5], [-0.3, -1.6, 0.35, 0.25], [7.6, -9.6, 1.8, 1.7], [5.75, 5.75, 1.1, 1.1], [6.5, 4.4, 0.5, 0.5], [6.1, 5, 0.9, 1.7],
]
/** And what the camera has to see past: from where, which way it stands, how far, how wide. */
const VIEWS: [number, number, number, number, number][] = [[11.3, -5.8, 18, 4, 0.85], [-9.5, -8.4, 18, 1.9, 0.7], [-1.75, 0.55, 10, 1.5, 0.5], [-8.5, 1.5, 6, 1.5, 0.5], [5.75, 5.75, 186, 3, 0.5], [1, 0.95, 14, 1.6, 0.6], [7.6, -9.5, 146, 3.5, 0.8], [8.5, 4.45, 176, 3.8, 0.75], [8.1, 7.3, 326, 2.6, 0.45]]
const kept = (x: number, z: number, r = 0) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r) || VIEWS.some(([a, b, turn, far, wide]) => { const s = Math.sin(turn * 0.01745), c = Math.cos(turn * 0.01745), u = (x - a) * s + (z - b) * c; return u > 0 && u < far && Math.abs((x - a) * c - (z - b) * s) < wide + r })
const clear = (x: number, z: number, gap: number) => out(x, z) < 0.962 && street(x, z) > gap && wet(x, z) > 0.2 && !kept(x, z)
/** The height of the ground where a house fits, or -1. */
const fits = known((x: number, z: number, w: number, d: number, turn: number, far: number) => {
  if (out(x, z) > 0.962 || kept(x, z) || street(x, z) < far) return -1
  const c = Math.cos(turn), s = Math.sin(turn); let low = 9, high = 0
  for (const u of [-0.5, -0.17, 0.17, 0.5]) for (const v of [-0.5, 0, 0.5]) { const a = x + u * w * c + v * d * s, b = z - u * w * s + v * d * c; if (!clear(a, b, 0.05)) return -1; const y = ground(a, b); low = Math.min(low, y); high = Math.max(high, y) }
  return high - low > 0.13 ? -1 : high
})
const plantable = known((x: number, z: number, r: number) => (out(x, z) < 0.97 && !kept(x, z, r) && street(x, z) > 0.1 && wet(x, z) > 0.16 ? ground(x, z) : -1))

export function town(env: Env) {
  const { kit, root } = env, net = ways()
  pave(kit, root, net, ground); viaducts(kit, root)
  const taken = new Map<number, [number, number, number][]>(), cell = (x: number, z: number) => Math.floor(x) * 100 + Math.floor(z)
  const busy = (x: number, z: number, r: number) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b, q] of taken.get(cell(x + i, z + j)) ?? []) if ((a - x) ** 2 + (b - z) ** 2 < (q + r) ** 2) return true; return false }
  const take = (x: number, z: number, r: number) => { const k = cell(x, z); taken.get(k)?.push([x, z, r]) ?? taken.set(k, [[x, z, r]]) }
  let nr = 0
  /** A long house takes three circles, a small one takes one. */
  const claim = (x: number, z: number, w: number, d: number, turn: number, far: number, gap: number) => {
    const r = d / 2 + gap, parts: P2[] = w > d * 1.5 ? [-0.5, -0.17, 0.17, 0.5].map((u) => [x + u * (w - d) * Math.cos(turn), z - u * (w - d) * Math.sin(turn)]) : [[x, z]]
    if (parts.some(([a, b]) => busy(a, b, r))) return -1
    const y = fits(x, z, w, d, turn, far); if (y >= 0) for (const [a, b] of parts) take(a, b, r); return y
  }
  const put = (o: T.Object3D, x: number, y: number, z: number, turn: number) => { o.position.set(x, y - 0.012, z); o.rotation.y = turn }
  const garden = (x: number, z: number, turn: number, i: number) => { // a hedge towards the street, and a tree
    const a = turn + 1.9 + dice(i, 8), tx = x + Math.sin(a) * 0.25, tz = z + Math.cos(a) * 0.25; if (busy(tx, tz, -0.02)) return; const y = plantable(tx, tz, 0.05); if (y >= 0) { take(tx, tz, 0.06); leafy(kit, root, tx, tz, 0.24 + 0.08 * dice(i, 9), y - 0.01, i, i % 3 === 0) }
  }
  /** Houses along both sides of a street, with the door towards it. */
  const along = (name: string, off: number[], every: number, w: number, d: number, build: (i: number) => T.Object3D, where: (x: number, z: number) => boolean = () => true, tree = true) => {
    const way = net.way(name), step = Math.max(1, Math.round(every / 0.1))
    for (const o of off) for (const s of [-1, 1]) for (let k = 2; k < way.dots.length - 2; k += Math.max(1, step >> 1)) { const q = way.dots[k], f = o + way.half, x = q.x - q.dz * f * s, z = q.z + q.dx * f * s, turn = Math.atan2(q.dz * s, -q.dx * s); if (!where(x, z)) continue; const y = claim(x, z, w, d, turn, 0.09, every / 2 - d / 2 > 0.02 ? 0.045 : 0.03); if (y < 0) continue; put(build(nr), x, y, z, turn); if (tree) garden(x, z, turn, nr); nr++ }
  }
  const fill = ([x0, x1, z0, z1]: number[], step: number, turn: (x: number, z: number) => number, w: number, d: number, gap: number, build: (i: number) => T.Object3D, share = 1, tree = false, where = (x: number, z: number) => !wood(x, z)) => {
    for (let x = x0; x <= x1; x += step) for (let z = z0; z <= z1; z += step) { if ((share < 1 && dice(Math.round(x * 9), Math.round(z * 9)) > share) || !where(x, z)) continue; const a = turn(x, z), y = claim(x, z, w, d, a, 0.12, gap); if (y < 0) continue; put(build(nr), x, y, z, a); if (tree) garden(x, z, a, nr); nr++ }
  }
  const v = (i: number) => villa(kit, root, i), c = (i: number) => cottage(kit, root, i), heart = (x: number, z: number) => x > -4.9 && x < 2.9 && z > -4 && z < 2.9
  // Gamla Enskede: gardens, along streets that bend.
  for (const n of ['margareta', 'stockholmsv', 'bjork']) along(n, [0.26], 0.42, 0.25, 0.3, v); along('enske', [0.27], 0.44, 0.25, 0.3, v, (_, z) => z > -3.7); along('socken', [0.28], 0.44, 0.25, 0.3, v, (x) => x > -5 && x < 2.9)
  fill([-4.4, 2.5, -3.5, 2.4], 0.16, (x, z) => 0.3 + 0.5 * Math.sin(x + z * 0.5), 0.25, 0.3, 0.06, v, 1, true, heart)
  // The cottages that people put together themselves, in straight rows.
  for (const n of ['bord', 'tall']) along(n, [0.22, 0.62], 0.36, 0.2, 0.23, c); along('socken', [0.25], 0.36, 0.2, 0.23, c, (x) => x < -6.6 && x > -11.5)
  for (const [box, turn] of [[[-9.8, -6.9, -0.4, 4.6], 0.1], [[-5, -0.9, 3.1, 8.6], -0.35], [[0, 3.5, 3.4, 7.2], 0.15], [[0.5, 3.7, 9, 11.9], 0.2], [[-5, -3.4, 7, 11], 0.3]] as [number[], number][]) fill(box, 0.15, () => turn, 0.2, 0.23, 0.075, c, 0.9, true)
  // Flats of three floors, where the forest was, and mostly still is.
  const block = (i: number) => flats(kit, root, i), short = (i: number) => flats(kit, root, i, 0.56, 0.26, 3), high = (i: number) => flats(kit, root, i, 0.42, 0.34, 7)
  for (const [box, turn, wild] of [[[-12.6, -5.4, -11.4, -3.3], 0.35, 0], [[2.1, 9, -8.6, -4.6], -0.3, 0], [[9.2, 12.3, -8.3, 2.6], 1.2, 0], [[-6, 4.2, 12.9, 15.2], 0.12, 0], [[-13, -7.2, 4.4, 9.5], 0.7, 0], [[-3.1, -0.9, 9.6, 12], 1.2, 0], [[10.6, 13.6, 4.2, 8.6], 0.1, 0], [[5, 11.4, 11.6, 13.8], -0.2, 0], [[3.3, 8.4, -4.5, 2.2], 1.35, 1], [[2.2, 4.4, -12, -10.4], 0.1, 0], [[-5.4, -2.2, -12, -9.6], 0.5, 0], [[-14.4, -12.6, -2, 2.4], 1.3, 0]] as [number[], number, number][]) {
    fill([box[0] + 1, box[1] - 1, box[2] + 0.6, box[3] - 0.6], 1.9, () => turn, 0.42, 0.34, 0.1, high, 0.35); for (const b of [block, short]) fill(box, 0.24, (x, z) => turn + (Math.floor(x * 0.7) + Math.floor(z * 0.7)) % 2 * 1.1, b === block ? 0.85 : 0.56, 0.26, wild ? 0.2 : 0.14, b, 0.75)
  }
  // ---------- gardens without a house, and gardens with a very small one ----------
  for (let i = 0, k = 0; i < 300 && k < 26; i++) { const x = -8.9 + 2.6 * dice(i, 61), z = -3.9 + 2.3 * dice(i, 62); if (busy(x, z, 0.15)) continue; const y = plantable(x, z, 0.15); if (y < 0) continue; take(x, z, 0.16); k++; const g = kit.group(root, x, y - 0.005, z); g.rotation.y = 0.25; kit.box(g, '#8a6b4c', 0.26, 0.012, 0.22); kit.box(g, ['#9b3a2c', '#f0e6cc', '#e8c56a', '#4f7a5a', '#7fa3b4'][k % 5], 0.09, 0.07, 0.1, -0.07, 0, 0); kit.box(g, '#5a4a4a', 0.11, 0.015, 0.12, -0.07, 0.07, 0); for (let j = 0; j < 3; j++) kit.box(g, ['#6fa54b', '#8fc05a', '#d9604a'][(j + k) % 3], 0.03, 0.03, 0.18, 0.02 + j * 0.045, 0.01, 0) }
  cemetery(env, take); landmarks(env)
  // ---------- green ----------
  for (let i = 0, k = 0; i < 9000 && k < 980; i++) { const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R; if (out(x, z) > 0.97) continue; const deep = wood(x, z); if ((!deep && dice(i, 3) > 0.09) || lawn(x, z) || busy(x, z, deep ? 0.07 : 0.06)) continue; const y = plantable(x, z, 0.06); if (y < 0) continue; k++; take(x, z, 0.08); if (deep || i % 3) pine(kit, root, x, z, 0.5 + 0.22 * dice(i, 5), y - 0.012, i); else leafy(kit, root, x, z, 0.36 + 0.16 * dice(i, 5), y - 0.012, i) }
  stations(env); traffic(env); metro(env); people(env)
}

/** What a passer-by would recognise, but what has no story here. */
function landmarks({ kit, root }: Env) {
  const on = (x: number, z: number, turn = 0) => { const g = kit.group(root, x, ground(x, z) - 0.02, z); g.rotation.y = turn; return g }
  { const g = on(-1.05, -1.35, 0.2), c = '#efdfb6'; kit.box(g, c, 0.66, 0.26, 0.34); const m = kit.cut(g, '#a5523a', [[-0.2, 0], [0.2, 0], [0, 0.2]], 0.7, 0, 0.26, 0); m.rotation.y = Math.PI / 2; for (let i = 0; i < 5; i++) kit.box(g, kit.window, 0.05, 0.13, 0.35, -0.24 + i * 0.12, 0.08, 0); kit.box(g, c, 0.18, 0.5, 0.2, -0.3, 0, 0); kit.cone(g, '#6fae98', 0.14, 0.2, -0.3, 0.5, 0, 4).rotation.y = Math.PI / 4; kit.rod(g, '#e2b04a', [-0.3, 0.7, 0], [-0.3, 0.78, 0], 0.006) } // Enskede Church on its knoll
  flag(kit, root, -0.55, ground(-0.55, -1.6), -1.6, 0.5)
}
/** Skogskyrkogården: the way from the gate to the crematorium, the cross, the pond, and graves among the trees. */
function cemetery({ kit, root }: Env, take: (x: number, z: number, r: number) => void) {
  const y = (x: number, z: number) => ground(x, z)
  const walk = (line: P2[], w: number, c: string) => { const m = kit.path(root, c, line, w, { y: 0 }), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, y(p.getX(i), p.getZ(i)) + 0.022); delete m.userData.way }
  walk([[5.55, 3.02], [5.9, 3.7], [6.45, 4.7], [6.95, 5.5]], 0.15, '#cfc8ba'); walk([[5.25, 6.6], [5.45, 7.4], [5.8, 8.3], [6.1, 9.1]], 0.1, '#c9bfa6'); walk([[7.3, 6.15], [7.6, 6.6], [7.85, 6.85]], 0.08, '#c9bfa6'); walk([[5.9, 3.7], [6.9, 3.75], [7.9, 4.1]], 0.08, '#c9bfa6')
  cross(kit, root, 6.75, y(6.75, 4.55) - 0.02, 4.55, 0.85)
  // The crematorium: three chapels behind a hall of pillars that is open on all sides.
  { const g = kit.group(root, 7.42, y(7.42, 5.5) - 0.01, 5.5), c = '#efe6cc'; g.rotation.y = -0.2; kit.box(g, '#d9d3c4', 1.1, 0.02, 1.0, 0.05, 0, 0); for (const [x, z, w, d, h] of [[0.28, 0.1, 0.46, 0.62, 0.34], [0.1, 0.36, 0.34, 0.2, 0.2], [-0.16, 0.38, 0.22, 0.16, 0.2]]) { kit.box(g, c, w, h, d, x, 0.02, z); kit.box(g, '#8c8a86', w + 0.02, 0.015, d + 0.02, x, h + 0.02, z) } for (const x of [-0.42, -0.24, -0.06]) for (const z of [-0.36, -0.16, 0.04, 0.22]) kit.box(g, c, 0.04, 0.26, 0.04, x, 0.02, z); kit.box(g, '#8c8a86', 0.48, 0.03, 0.72, -0.24, 0.28, -0.07); kit.box(g, kit.window, 0.47, 0.06, 0.4, 0.28, 0.2, 0.1); kit.disk(g, kit.water('#4f7f92', '#a9cdd6'), 0.2, 0.014, -0.22, 0.012, -0.62, 0.2, 18).scale.x = 1.5 }
  // The Chapel of the Resurrection, tall and narrow, at the end of a long straight way.
  { const g = kit.group(root, 6.2, y(6.2, 9.65) - 0.01, 9.65), c = '#e9d6a4'; kit.box(g, c, 0.28, 0.42, 0.62); kit.cut(g, '#7d7a76', [[-0.16, 0], [0.16, 0], [0, 0.08]], 0.66, 0, 0.42, 0); for (const x of [-0.13, -0.045, 0.045, 0.13]) for (const z of [-0.4, -0.5]) kit.disk(g, WHITE, 0.014, 0.34, x, 0, z, 0.012, 8); kit.box(g, WHITE, 0.34, 0.03, 0.2, 0, 0.34, -0.45); kit.cut(g, WHITE, [[-0.17, 0], [0.17, 0], [0, 0.07]], 0.2, 0, 0.37, -0.45); kit.box(g, kit.window, 0.29, 0.14, 0.1, 0, 0.2, 0.15) }
  const dug = new Set<string>(); for (let i = 0, k = 0; i < 1500 && k < 300; i++) { const x = 4.8 + Math.round(dice(i, 51) * 42) * 0.12, z = 3.2 + Math.round(dice(i, 52) * 30) * 0.26; if (!yard(x, z) || lawn(x, z) || kept(x, z, 0.03)) continue; const h = plantable(x, z, 0.03); if (h < 0 || dug.has(`${x} ${z}`)) continue; dug.add(`${x} ${z}`); k++; grave(kit, root, x, h - 0.004, z, i); if (k % 2) take(x, z, 0.02) }
  // The low wall along the road, of stones from the place itself.
  for (let i = 0; i < 34; i++) { const x = 5.6 + i * 0.13, z = 2.9 + Math.max(0, x - 7.4) * 0.17; if (street(x, z) > 0.04) kit.box(root, i % 2 ? GRANITE : '#9c9b9a', 0.12, 0.07, 0.05, x, y(x, z) - 0.02, z) }
}
/** Pillars and edges where the metro and the roads are in the air. */
function viaducts(kit: Kit, root: T.Object3D) {
  const net = ways(), all = net.all.flatMap((w) => w.dots), roads = net.all.filter((w) => !w.rail).flatMap((w) => w.dots)
  for (const w of net.all) { let since = 0.5; w.dots.forEach((p, i) => { if (!w.dots[i + 1] || p.y - ground(p.x, p.z) < 0.14 || all.some((q) => q.y - p.y > 0.15 && Math.hypot(q.x - p.x, q.z - p.z) < 0.7)) return; const turn = Math.atan2(-p.dz, p.dx)
    for (const s of [-1, 1]) kit.box(root, '#a8a59c', 0.11, 0.05, 0.02, p.x - p.dz * s * (w.half + 0.01), p.y - 0.035, p.z + p.dx * s * (w.half + 0.01)).rotation.y = turn
    since += 0.1; if (since < 0.6 || roads.some((q) => q !== p && Math.hypot(q.x - p.x, q.z - p.z) < 0.27 && Math.abs(q.y - p.y) > 0.15)) return; since = 0; const y = wet(p.x, p.z) < 0.05 ? -0.15 : ground(p.x, p.z) - 0.05; kit.box(root, '#b3afa4', 0.07, p.y - y - 0.03, w.half * 1.5, p.x, y, p.z).rotation.y = turn }) }
}

/** Stations on the green line: [line, x, z]. */
const STOPS: [string, number, number][] = [['farsta', -1.15, -10.95], ['farsta', 2.25, -9.35], ['farsta', 3.05, -6.1], ['farsta', 3.35, -2.2], ['farsta', 4.78, 3.7], ['farsta', 1.3, 8.88], ['farsta', -0.53, 11.1], ['farsta', -0.32, 14.1], ['hagsatra', -2.9, -8.85], ['hagsatra', -5.95, -5.1], ['hagsatra', -6.25, 0.9], ['hagsatra', -6.65, 3.8], ['hagsatra', -9, 5.55], ['skarpnack', 7, -7.85], ['skarpnack', 10.2, -5.1], ['skarpnack', 10.6, -0.8]]
const closest = (dots: { x: number; z: number }[], x: number, z: number) => dots.reduce((b, p, i) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(dots[b].x - x, dots[b].z - z) ? i : b), 0)
function stations({ kit, root }: Env) {
  STOPS.forEach(([name, x, z], n) => {
    const { dots } = ways().way(name), i = closest(dots, x, z), p = dots[i], g = kit.group(root, p.x, p.y, p.z), side = n === 7 || n === 5 || n === 11 ? -1 : 1; g.rotation.y = Math.atan2(-p.dz, p.dx)
    const low = n ? Math.max(0.05, p.y - ground(p.x, p.z) + 0.06) : 0.05; kit.box(g, '#bdb8ac', 1.3, low + 0.06, 0.2, 0, -low, side * 0.28); kit.box(g, '#f1eee4', 1.3, 0.008, 0.02, 0, 0.06, side * 0.195)
    for (const u of [-0.4, 0, 0.4]) kit.box(g, '#4f6f62', 0.018, 0.2, 0.018, u, 0.06, side * 0.3); kit.box(g, '#5f7f70', 1.05, 0.02, 0.24, 0, 0.26, side * 0.28); kit.box(g, '#d9d3c4', 0.3, 0.14, 0.1, 0.05, 0.06, side * 0.31)
    const s = kit.group(root, p.x - p.dz * side * 0.5, ground(p.x - p.dz * side * 0.5, p.z + p.dx * side * 0.5), p.z + p.dx * side * 0.5); kit.rod(s, '#5a5f68', [0, -0.03, 0], [0, 0.34, 0], 0.01); kit.ball(s, kit.glow('#ffffff', WHITE), 0.065, 0, 0.38, 0); for (const r of [0, Math.PI / 2]) { const t = kit.group(s, 0, 0.38, 0); t.rotation.y = r; kit.box(t, '#1f5fb0', 0.07, 0.016, 0.136, 0, 0.022, 0); kit.box(t, '#1f5fb0', 0.018, 0.06, 0.136, 0, -0.035, 0) }
  })
}

const PERIOD = 168, TICK = 4
/** Three trains, each out to the end of its own branch and home again. They share the track over the bridge, so they wait for each other. */
function metro({ kit, root, every }: Env) {
  const net = ways(), farsta = net.way('farsta').dots, planned: Float32Array[] = []
  const trains = ['farsta', 'hagsatra', 'skarpnack'].map((name, n) => {
    const own = net.way(name).dots, from = n ? closest(farsta, own[0].x, own[0].z) : 0, dots = n ? [...farsta.slice(0, Math.max(1, from - 1)), ...own.slice(3)] : farsta.slice(0, closest(farsta, -0.5, 11.6)), way = journey(dots)
    const halts = STOPS.filter(([l]) => l === name || l === 'farsta').map(([, x, z]) => { let best = 0.3, at = -1; for (let d = 0; d < way.long; d += 0.1) { const p = way.at(d, new T.Vector3()), e = Math.hypot(p.x - x, p.z - z); if (e < best) { best = e; at = d } } return at }).filter((d) => d > 1).map((d) => Math.min(way.long - 0.75, d)).sort((a, b) => a - b)
    // Out with a rest at each station, and the same way back.
    const keys: [number, number][] = [[0, -1.6]]; let t = 0, at = -1.6; const go = (to: number) => { t += Math.abs(to - at) / 1.05 + 1; keys.push([t, to]); at = to }
    const end = n ? way.long + 1.6 : halts[halts.length - 1]; for (const h of halts) { go(h); t += 2; keys.push([t, h]) } if (n) go(end); t += 5; keys.push([t, end]); for (const h of [...halts].reverse()) { if (h === end) continue; go(h); t += 2; keys.push([t, h]) } go(-1.6)
    const where = (s: number) => { if (s >= t) return -9; let k = 1; while (keys[k][0] < s) k++; const [a, x] = keys[k - 1], [b, y] = keys[k]; return b === a ? y : x + (y - x) * ramp(s, a, b) }
    const line = new Float32Array(PERIOD * TICK * 6).fill(99), v = new T.Vector3(); for (let k = 0; k < PERIOD * TICK; k++) { const s = where(k / TICK); if (s < -5) continue; for (let c = 0; c < 3; c++) { const d = s + (c - 1) * 0.5; if (d < 0 || d > way.long) continue; way.at(d, v); line[k * 6 + c * 2] = v.x; line[k * 6 + c * 2 + 1] = v.z } }
    const shifted = (o: number) => line.map((_, k) => line[(k + o * TICK * 6) % line.length])
    let off = 0; for (let o = 0; o < PERIOD; o += 2) { off = (o + n * 50 + 62) % PERIOD; const mine = shifted(off); if (planned.every((p) => { for (let k = 0; k < p.length; k += 6) for (let a = 0; a < 6; a += 2) { if (mine[k + a] > 90) continue; for (let b = 0; b < 6; b += 2) if (p[k + b] < 90 && Math.hypot(mine[k + a] - p[k + b], mine[k + a + 1] - p[k + b + 1]) < 0.7) return false } return true })) break }
    planned.push(shifted(off))
    const cars = [2, 1, 0].map((i) => { const g = kit.live(root); g.userData.train = true; metrocar(kit, g, i, ([['18 Farsta strand', '18 Alvik'], ['19 Hagsätra', '19 Hässelby strand'], ['17 Skarpnäck', '17 Åkeshov']] as [string, string][])[n]); return g })
    return { way, cars, where, off }
  })
  every((t) => { for (const { way, cars, where, off } of trains) { const s = where((t + off) % PERIOD); cars.forEach((g, i) => { const d = s + (i - 1) * 0.5; g.visible = s > -5 && d > 0.2 && d < way.long - 0.2; if (g.visible) way.put(g, d, 0, 0.045, 0.15) }) } })
}

/** From one street to the next. A minus goes the other way. */
function route(names: string[]) {
  const dots = (n: string) => { const d = [...ways().way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let list = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; list.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); list = [...list.slice(0, a), ...next.slice(b)] }
  return list
}
const ROUND = 90, SPEED = 0.6, LANE = 0.066
const DRIVES: [string[], string][] = [[['nynas'], '#e0503c'], [['-nynas'], '#f1ede2'], [['nynas'], '#3f7fc0'], [['-nynas'], '#2f4a66'], [['socken'], 'bus 161 Liljeholmen'], [['-socken'], 'bus 161 Bagarmossen'], [['orby'], '#5a9a6c'], [['-orby'], '#e9b63e'], [['hudd'], '#c9ccd0'], [['-hudd'], '#8a2f3a'], [['johan', 'hamv'], 'bus 163 Kärrtorp'], [['-hamv', '-johan'], '#e88a4a'], [['-nynas', 'hamv'], '#f1ede2'], [['socken'], '#3f78b5'], [['-socken'], '#d9a83e'], [['nynas'], '#f4f4f1'], [['orby'], '#a8442f']]
function traffic({ kit, root, every }: Env) {
  const o = new T.Object3D(), TICKS = ROUND * 3, planned: { f: Float32Array; wide: number }[] = []
  const fleet = DRIVES.flatMap(([names, what], n) => {
    const way = journey(route(names)), bussy = what.startsWith('bus'), half = bussy ? 0.22 : 0.1, own = new Float32Array(TICKS * 6).fill(99)
    for (let k = 0; k < TICKS; k++) { const s = (k / 3) * SPEED; if (s > way.long) break; way.put(o, s, LANE, 0, half * 0.5); for (let i = 0; i < 3; i++) { const u = (i - 1) * (half - 0.03); own[k * 6 + i * 2] = o.position.x + Math.cos(o.rotation.y) * u; own[k * 6 + i * 2 + 1] = o.position.z - Math.sin(o.rotation.y) * u } }
    // Nobody sets out before there is a gap all the way.
    const free = (from: number) => planned.every(({ f, wide }) => { for (let k = 0; k < TICKS; k++) { const q = ((k + from * 3) % TICKS) * 6; if (own[q] > 90 || f[k * 6] > 90 || Math.abs(own[q] - f[k * 6]) > 0.8 || Math.abs(own[q + 1] - f[k * 6 + 1]) > 0.8) continue; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (Math.hypot(own[q + i * 2] - f[k * 6 + j * 2], own[q + i * 2 + 1] - f[k * 6 + j * 2 + 1]) < wide) return false } return true })
    for (let i = 0; i < ROUND / 2; i++) { const from = (n * 37 + i * 7) % ROUND; if (!free(from)) continue
      planned.push({ f: own.map((_, k) => own[(k + from * 18) % own.length]), wide: 0.125 })
      const g = bussy ? kit.live(root) : kit.car(root, what); if (bussy) bus(kit, g, 'sl', { len: 0.42, h: 0.145, w: 0.1, y: 0.03, to: what.slice(4) })
      return [{ way, g, from, size: bussy ? 1 : 0.34, axle: bussy ? 0.12 : 0.05 }] }
    return []
  })
  every((t) => { for (const { way, g, from, size, axle } of fleet) { const s = ((t + from) % ROUND) * SPEED; g.visible = s < way.long; if (g.visible) { way.put(g, s, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } })
}

function people({ kit, root }: Env) {
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#f1ede2', '#2f4a66', '#e88a4a'], spots: P2[] = []
  for (let i = 0, k = 0; i < 5000 && k < 60; i++) { const x = (dice(i, 43) * 2 - 1) * 12, z = (dice(i, 44) * 2 - 1) * 13, s = street(x, z); if (!(s > 0.03 && s < 0.07) || wet(x, z) < 0.3 || out(x, z) > 0.94 || kept(x, z, 0.05) || STOPS.some(([, a, b]) => Math.hypot(a - x, b - z) < 0.9) || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.4)) continue; k++; spots.push([x, z]); const g = doll(kit, root, COATS[i % 9], { skirt: i % 3 === 1 ? COATS[(i * 4) % 9] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4] }); g.position.set(x, ground(x, z), z); g.rotation.y = dice(i, 41) * TAU; g.scale.setScalar(0.34); g.userData.live = false }
}


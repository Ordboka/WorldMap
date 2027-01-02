// The ground of Skellefteå: the river with its islands as they are on the map, the streets, and the railway along the foot of the hills.
import * as T from 'three'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import { map } from '@/engine/geo'
import { network, type Road } from '@/locations/norway/finnmark/alta/ways'

export const R = 15.8, G = 0.42, at = map({ center: [64.7501, 20.945], perKm: 10, near: 1.1, far: 0.45 })
/** The shores were read off a map picture, in its own dots. */
const dot = ([x, y]: P2) => at(64.757 - (y - 170) / 54540, 20.9 + (x - 93) / 23300), line = (l: P2[]) => l.map(dot)
const NORTH: P2[] = [[-900, 330], [-300, 390], [0, 425], [120, 462], [230, 472], [330, 492], [445, 505], [462, 575], [492, 600], [520, 588], [550, 552], [610, 520], [670, 500], [720, 494], [790, 512], [850, 545], [890, 590], [940, 622], [990, 640], [1060, 642], [1274, 640], [1354, 648], [1484, 653], [1514, 670], [1564, 688], [1664, 684], [1754, 655], [1824, 648], [1904, 640], [1984, 660], [2080, 658], [2300, 700], [2900, 760]]
const SOUTH: P2[] = [[-900, 470], [-300, 500], [0, 525], [100, 568], [220, 625], [300, 652], [350, 658], [420, 672], [500, 678], [560, 672], [650, 668], [720, 695], [790, 755], [850, 790], [950, 803], [1080, 795], [1194, 780], [1304, 775], [1374, 755], [1464, 752], [1504, 762], [1584, 770], [1664, 768], [1724, 742], [1824, 724], [1924, 722], [2068, 748], [2300, 800], [2900, 880]]
const shore = [...line(NORTH), ...line(SOUTH).reverse()], ISLES: [P2, number, number][] = [[[655, 548], 0.62, 0.26], [[783, 642], 0.62, 0.62], [[715, 566], 0.3, 0.14], [[870, 714], 0.72, 0.36], [[985, 735], 0.62, 0.32]]
export const isles = ISLES.map(([p, a, b]) => ({ x: dot(p)[0], z: dot(p)[1], a, b }))
/** How far it is to the water: below nought is on the ice. */
export function dry(x: number, z: number) {
  let d = 99, wet = false
  shore.forEach(([ax, az], i) => {
    const [bx, bz] = shore[(i + 1) % shore.length], ux = bx - ax, uz = bz - az, k = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz)))
    d = Math.min(d, Math.hypot(x - ax - ux * k, z - az - uz * k)); if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) wet = !wet
  })
  let out = wet ? -d : d
  for (const i of isles) out = Math.max(out, (1 - Math.hypot((x - i.x) / i.a, (z - i.z) / i.b)) * Math.min(i.a, i.b))
  return out
}

/** Where things stand, all in their real places. (Church and storehouse make a little room for the street between them.) */
export const CHURCH: P2 = [-11.4, -2.1], BONN: P2 = [at(64.7524, 20.9291)[0], at(64.7522, 20.9291)[1]], SARA = at(64.7525, 20.9543), OLOV = at(64.7502, 20.9643), NORDANA = at(64.7498, 20.9388), PARK = at(64.7493, 20.9515), POOL: P2 = [at(64.75, 20.946)[0], at(64.7474, 20.946)[1]], WALK: [P2, P2] = [[dot([1893, 612])[0], dot([1893, 606])[1]], [dot([1880, 757])[0], dot([1880, 760])[1]]], STORE: P2 = [-14.12, -2.3], SPAN: [P2, P2] = [[-13.3, -1], [-14.2, 1.95]]
/** Where people walk their dogs: along the shore of Nordanå. */
export const PATH: P2[] = [[NORDANA[0] - 1.2, NORDANA[1] + 1.05], [NORDANA[0] - 0.3, NORDANA[1] + 1.45], [NORDANA[0] + 0.8, NORDANA[1] + 1.4], [NORDANA[0] + 1.7, NORDANA[1] + 1.15]].map(([x, z]) => { while (dry(x, z) < 0.45) z -= 0.05; return [x, z] as P2 })
/** Where the E4 dives under the railway and the road to the mines. */
const DIP = at(64.75305, 20.9615)

/** The ground before anybody built a road on it. */
function wild(x: number, z: number) {
  const d = dry(x, z), up = ramp(d, 1, 4)
  let y = d < -0.12 ? -0.25 : G * ramp(d, -0.1, 0.42) - 0.1 * (1 - ramp(d, -0.12, 0))
  y += up * (1.7 * ramp(-z, 7, 14.5) * (0.75 + 0.25 * Math.sin(x * 0.6 + 1)) + 0.7 * ramp(z, 9.5, 16) * (0.7 + 0.3 * Math.sin(x * 0.7)))
  y += 1.3 * Math.exp(-(((x - 7.5) / 3.2) ** 2) - ((z + 13.5) / 3) ** 2) // Vitberget, where the ski lifts are
  const a = Math.abs(x - DIP[0]), b = Math.abs(z - DIP[1]); return a < 1 ? lerp(y, 0.03, (1 - ramp(a, 0.32, 0.6)) * (1 - ramp(b, 0.75, 2.1))) : y
}
export const net = network(wild, (x, z) => dry(x, z) < 0.12 || (Math.abs(x - DIP[0]) < 0.42 && Math.abs(z - DIP[1]) < 0.6 && !diving), 0.03)
let diving = false
const road = (l: P2[], half: number, from?: Road) => net.lay(l.map(([a, b]) => at(a, b)), half, from)
const rail = road([[64.7616, 20.86], [64.7607, 20.9], [64.7603, 20.913], [64.7576, 20.9268], [64.7549, 20.9418], [64.7539, 20.9489], [64.75285, 20.9615], [64.752, 20.9742], [64.7502, 20.9885], [64.747, 21.02]], 0.12)
const r95 = road([[64.763, 20.86], [64.7622, 20.9], [64.7618, 20.914], [64.759, 20.928], [64.7559, 20.9425], [64.7546, 20.952], [64.7535, 20.9615], [64.7528, 20.9742], [64.7511, 20.9885], [64.748, 21.02]], 0.17)
diving = true
const e4 = road([[64.7705, 20.9735], [64.765, 20.969], [64.7605, 20.966], [64.7579, 20.9643], [64.7552, 20.9618], [64.753, 20.9615], [64.7514, 20.961], [64.748, 20.96], [64.7463, 20.9598], [64.7435, 20.9607], [64.739, 20.963], [64.732, 20.969]], 0.19)
diving = false
const kanal = road([[64.7576, 20.86], [64.7576, 20.9], [64.757, 20.9135], [64.756, 20.9204], [64.7548, 20.9268], [64.7533, 20.9368], [64.7525, 20.9445], [64.7517, 20.951], [64.7514, 20.9565], [64.7513, 20.961]], 0.16, e4)
const skram = road([[64.7455, 20.86], [64.7476, 20.899], [64.7462, 20.9142], [64.7429, 20.9353], [64.7427, 20.942], [64.743, 20.953], [64.7435, 20.9607], [64.7441, 20.9655], [64.7452, 20.9743], [64.7449, 20.985], [64.742, 21.02]], 0.16, e4)
const N_END: P2 = [SPAN[0][0] + 0.06, SPAN[0][1] - 0.8], kyrk = net.lay([at(64.756, 20.9204), at(64.7545, 20.918), [N_END[0], -2.9], N_END], 0.15, kanal), brann = net.lay([at(64.7545, 20.918), at(64.7545, 20.9225), at(64.7541, 20.93), at(64.7533, 20.9368)], 0.12)
const lejon = net.lay([N_END, SPAN[0], [(SPAN[0][0] + SPAN[1][0]) / 2, (SPAN[0][1] + SPAN[1][1]) / 2], SPAN[1], [-14.41, 2.62]], 0.17)
const storg = road([[64.7519, 20.936], [64.7514, 20.9405], [64.7503, 20.9465], [64.7499, 20.951], [64.7494, 20.96], [64.7497, 20.968], [64.7499, 20.9775], [64.7496, 20.99]], 0.13, e4), nyg = road([[64.7527, 20.9408], [64.7517, 20.9428], [64.7508, 20.95], [64.7504, 20.9605]], 0.12, e4)
const parkb = road([[64.7515, 20.9507], [64.7499, 20.9502], [64.7484, 20.95], [64.746, 20.9492], [64.743, 20.9484]], 0.14), stat = road([[64.7534, 20.951], [64.7517, 20.9512]], 0.12), lasar = road([[64.7525, 20.945], [64.7547, 20.9466], [64.759, 20.948], [64.764, 20.95], [64.77, 20.952]], 0.14, kanal), tors = road([[64.7583, 20.9645], [64.7578, 20.9712], [64.7558, 20.9854], [64.756, 21.02]], 0.14)
export const ways = { rail, r95, e4, kanal, skram, kyrk, brann, lejon, storg, nyg, parkb, stat, lasar, tors }
// A road that crosses the ice comes up to its bridge gently, and the railway goes straight on over the E4.
for (const r of [parkb, e4, lejon]) for (const p of r.pts) if (Math.abs(p.z - DIP[1]) > 2.4) p.y = Math.max(p.y, G + 0.1 * (1 - ramp(dry(p.x, p.z), 0, 1)))
for (const r of [rail, r95]) for (const p of r.pts) p.y = Math.max(p.y, G + 0.12 * (1 - ramp(Math.abs(p.x - DIP[0]), 0.5, 2)))
/** The churchyard, the church town and the ground around a big house are level. */
export const SITES: [P2, number][] = [[CHURCH, 1.7], [BONN, 2.1], [SARA, 1.2], [OLOV, 0.6], [STORE, 0.45]]
const bare = (x: number, z: number) => { let y = net.bed(wild(x, z), x, z); for (const [[a, b], r] of SITES) { const e = Math.hypot(x - a, z - b); if (e < r + 0.5 && dry(x, z) > 0.4) y = lerp(Math.min(y, G), y, ramp(e, r, r + 0.5)) } return y }

const CELL = 0.24, N = Math.ceil(R / CELL), corner = (i: number, j: number): P2 => { const x = i * CELL, z = j * CELL, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
const known = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = bare(...corner(i, j)))); return y }
/** The height of the ground as it is drawn. */
export function ground(x: number, z: number) { const i = Math.floor(x / CELL), j = Math.floor(z / CELL), u = x / CELL - i, v = z / CELL - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
/** Where feet are: on the ground, or on the ice. */
export const floor = (x: number, z: number) => Math.max(0.012, ground(x, z))
net.settle(ground)
for (const p of rail.pts) p.y += 0.006 // clear of the streets that cross it

export function terrain(kit: Kit, p: T.Object3D) {
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * CELL, (j + 0.5) * CELL) > R + CELL) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]; if (q.every((v) => v[1] < -0.1)) continue
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]); if (Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])) < 1e-5) continue
      const steep = (Math.max(a[1], b[1], d[1]) - Math.min(a[1], b[1], d[1])) / CELL, k = dice(i * 2 + tri[1], j)
      c.set(steep > 0.55 ? (k > 0.5 ? '#7389cb' : '#7b92d2') : k > 0.62 ? '#9db2e6' : k > 0.25 ? '#96abe2' : '#90a6de'); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  // The cut edge, down to the rim of the island.
  for (let i = 0; i < 160; i++) { const [a, b] = [i, i + 1].map((k) => { const t = (k / 160) * TAU, x = Math.cos(t) * (R - 0.02), z = Math.sin(t) * (R - 0.02); return [x, bare(x, z), z] }); if (a[1] < 0.02 && b[1] < 0.02) continue; c.set('#56608f'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
}

/** A road on its bed, with railings and pillars where it crosses the river. */
export function pave(kit: Kit, root: T.Object3D, { pts, half, curve }: Road, paint: Paint, side: Paint | null = '#8e9cc4') {
  type Dot = (typeof pts)[number]; const on = (p: Dot, s: number, y: number): P3 => [p.x - p.dz * s, y, p.z + p.dx * s]
  const ribbon = (a: number, b: number, up: number, deep: number, c: Paint, some: (p: Dot) => boolean = () => true) => {
    const pos: number[] = [], quad = (...q: P3[]) => { for (const k of [0, 1, 2, 1, 3, 2]) pos.push(...q[k]) }
    pts.forEach((p, i) => { const q = pts[i + 1]; if (!q || !some(p) || Math.hypot(p.x, p.z) > R) return; const t = p.y + up, u = q.y + up; quad(on(p, a, t), on(p, b, t), on(q, a, u), on(q, b, u)); quad(on(p, a, t - deep), on(p, a, t), on(q, a, u - deep), on(q, a, u)); quad(on(p, b, t), on(p, b, t - deep), on(q, b, u), on(q, b, u - deep)) })
    if (pos.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(root, g, c) }
  }
  const top = ribbon(-half, half, 0, 0.09, paint); if (top && pts !== lejon.pts) top.userData.way = { curve, width: half * 2 }
  if (!side) return
  for (const s of [-1, 1]) ribbon(s * (half + 0.02) - 0.02, s * (half + 0.02) + 0.02, 0.06, 0.19, side, (p) => p.open)
  // Pillars stand in the water, not on a road that goes underneath.
  const over = pts.filter((p) => p.open && dry(p.x, p.z) < -0.2); for (const k of [0.22, 0.5, 0.78]) { const p = over[Math.floor(over.length * k)]; if (p) kit.box(root, '#8089ad', half * 2 + 0.02, p.y + 0.02, 0.1, p.x, -0.1, p.z).rotation.y = Math.atan2(p.dx, p.dz) }
}

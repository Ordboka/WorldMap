// What moves in Malmö while nobody is looking for anything: bicycles first, then buses, trains, the round-trip boat, kites and the wind.
import * as T from 'three'
import { dice, hold, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { show } from '../../shared'
import { bus, turns } from '../../vehicles'
import { G, STATUE, ways } from './land'
import { WHITE, cyclist } from './models'
import { local, swing } from './stage'
import { airliner } from '@/locations/norway/air'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who has to make room while a show is on, 0 to 1. */
export const busy = { beach: 0, strait: 0 }
export function life(env: Env) { traffic(env); trains(env); people(env); water(env); air(env) }

/** Streets one after the other. A minus drives one backwards, and each is left where the next one begins. */
const route = (...names: string[]) => {
  const lines = names.map((n) => { const w = ways.way(n.replace('-', '')).dots; return n[0] === '-' ? [...w].reverse() : w }), out: { x: number; y: number; z: number }[] = []; let from = 0
  lines.forEach((l, i) => { const next = lines[i + 1]; let to = l.length - 1, start = 0; if (next) { let best = 9; for (let a = from; a < l.length; a++) for (let b = 0; b < next.length; b++) { const d = Math.hypot(l[a].x - next[b].x, l[a].z - next[b].z); if (d < best - 0.01) { best = d; to = a; start = b } } } out.push(...l.slice(from, to + 1)); from = start }); return out
}
/** Everything on the roads comes round once in so many seconds. */
export const EVERY = 92, SPEED = { green: 0.6, yellow: 0.6, car: 0.68, bike: 0.36, fast: 1 }
const long = (names: string[]) => names[0].includes('e6')
export type Trip = [way: string, what: string, from: number]
/** What the trips are made of: how fast, how far from the middle of the road, and where its wheels are. */
export const plan = ([way, what]: Trip) => { const names = way.split(' '), j = journey(route(...names)), kind = what.startsWith('green') ? 'green' : what.startsWith('yellow') ? 'yellow' : what === 'bike' || what === 'cargo' ? 'bike' : long(names) ? 'fast' : 'car'; return { j, kind, speed: Math.max(SPEED[kind], (j.long + 1) / (EVERY - 1)), lane: kind === 'bike' ? 0.148 : kind === 'fast' ? 0.075 : 0.064, axle: kind === 'bike' ? 0.04 : kind === 'car' || kind === 'fast' ? 0.05 : 0.12 } }
/** Who drives where, and when they set out. The seconds were tried out by a computer, until nobody met anybody at a crossing. */
export const TRIPS: Trip[] = [
  ['ring lund', 'green 5 Stenkällan', 0], ['-lund -ring -mariedal', 'green 5 Fullriggaren', 28.6], ['mariedal nobel', 'green 3 Värnhem', 14.8], ['-amiral -ring hamn', 'green 9 Östra hamnen', 22.2], ['-hamn slott', 'green 2 Kastanjegården', 60], ['-slott ring jorgen', 'yellow SkE 1 Kristianstad', 19.8], ['-nobel -mariedal limhamn', 'green 14 Sibbarp', 44.4],
  ['limhamn stads', '#c8402f', 51.8], ['-nobel -slott', '#39506e', 90.2], ['kaj', '#d9a43a', 74], ['-kaj jorgen', '#5f8f9a', 81.4], ['amiral', '#7d5a93', 88.8], ['lund', '#4f8f6a', 4.2], ['-lund nobel', '#f1ede2', 14],
  ['e6', '#c8402f', 19], ['e6', '#e9e4da', 26.4], ['e6', '#33507a', 33.8], ['e6', '#8d99a2', 41.2], ['-e6', '#d9773c', 48.6], ['-e6', '#f1ede2', 56], ['-e6', '#4f8f6a', 63.4],
  ['-e6', '#2b2d34', 70.8], ['ring lund', 'bike', 1], ['ring lund', 'cargo', 2], ['ring lund', 'bike', 3], ['ring lund', 'bike', 9.6], ['-ring slott', 'cargo', 17.4], ['-ring slott', 'bike', 23.2],
  ['-ring slott', 'bike', 30.6], ['-ring slott', 'bike', 72], ['mariedal nobel', 'bike', 45.4], ['mariedal nobel', 'bike', 52.8], ['mariedal nobel', 'bike', 60.2], ['mariedal nobel', 'cargo', 67.6], ['-nobel -slott', 'bike', 90.6],
  ['-nobel -slott', 'bike', 91.6], ['-nobel -slott', 'cargo', 0.6], ['-nobel -slott', 'bike', 5.2], ['limhamn stads', 'bike', 12.6], ['limhamn stads', 'cargo', 70.4], ['limhamn stads', 'bike', 71.4], ['limhamn stads', 'bike', 72.4],
  ['-mariedal -limhamn', 'cargo', 48.2], ['-mariedal -limhamn', 'bike', 49.6], ['-mariedal -limhamn', 'bike', 57], ['-mariedal -limhamn', 'bike', 64.4], ['amiral', 'bike', 71.8], ['amiral', 'bike', 89.2], ['amiral', 'bike', 90.2],
  ['amiral', 'cargo', 2], ['-amiral -ring', 'bike', 9.4], ['-amiral -ring', 'bike', 23.2], ['-amiral -ring', 'cargo', 24.6], ['-amiral -ring', 'bike', 32], ['hamn', 'bike', 39], ['hamn', 'cargo', 49.2],
  ['hamn', 'bike', 53.8], ['hamn', 'bike', 61.2], ['-hamn slott', 'cargo', 68.6], ['-hamn slott', 'bike', 78.4], ['-hamn slott', 'bike', 83.4], ['-hamn slott', 'bike', 2], ['jorgen', 'bike', 6.2],
  ['jorgen', 'bike', 13.6], ['jorgen', 'bike', 21], ['jorgen', 'cargo', 28.4], ['slott', 'bike', 35.8], ['slott', 'bike', 72.8], ['slott', 'cargo', 73.8], ['slott', 'bike', 74.8],
  ['-slott', 'bike', 69], ['-slott', 'cargo', 73.6], ['-slott', 'bike', 80.2], ['-slott', 'bike', 21.2], ['-limhamn mariedal', 'cargo', 3], ['-limhamn mariedal', 'bike', 10.4], ['-limhamn mariedal', 'bike', 17.8],
  ['-limhamn mariedal', 'bike', 25.2], ['nobel lund', 'bike', 32.6], ['nobel lund', 'bike', 42], ['nobel lund', 'bike', 48.6], ['nobel lund', 'cargo', 54.8], ['ring', 'bike', 67.4], ['ring', 'bike', 70.8],
  ['ring', 'cargo', 7], ['ring', 'bike', 16], ['-ring', 'bike', 8.2], ['-ring', 'cargo', 9.2], ['-ring', 'bike', 14.6], ['-ring', 'bike', 22], ['-lund ring', 'cargo', 38.2],
  ['-lund ring', 'bike', 39.6], ['-lund ring', 'bike', 44.2], ['-lund ring', 'bike', 51.6],
]
function traffic({ kit, root, every }: Env) {
  // In a city as flat as this the bicycle always wins, and it has a lane of its own.
  const all = TRIPS.map((trip, i) => { const [, what, from] = trip, { j, kind, speed, lane, axle } = plan(trip), bike = kind === 'bike', g = bike ? cyclist(kit, root, i, { cargo: what === 'cargo' }) : kit.live(root); let size = 1
    if (kind === 'green' || kind === 'yellow') bus(kit, g, kind === 'green' ? 'skaneCity' : 'skane', { len: 0.42, h: 0.14, w: 0.11, y: 0.03, to: what.slice(what.indexOf(' ') + 1) }); else if (!bike) { kit.car(g, what); size = 0.3 }
    return { g, j, from, speed, lane, axle, size, bike, i } })
  every((t) => all.forEach(({ g, j, from, speed, lane, axle, size, bike, i }) => {
    const s = ((((t - from) % EVERY) + EVERY) % EVERY) * speed; g.visible = s < j.long; if (!g.visible) return
    j.put(g, s, lane, speed > 0.8 ? 0.014 : 0.004, axle); if (bike) g.rotation.x += 0.04 * Math.sin(t * 5 + i); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, j.long - s), 0.03, 0.3) * (g.position.z < -7 && g.position.x < -12 ? 1 - busy.strait : 1)))
  }))
}
function trains({ kit, root, every }: Env) {
  const GAP = 0.47, line = (names: Parameters<typeof turns>[4], n: number, way: ReturnType<typeof journey>, v: number, from: number, all: number, side: number, back = false, whose?: keyof typeof busy) => { const set = turns(kit, root, every, n, names, { to: { paga: ['Helsingborg C', 'Malmö C'] } }), trip = (way.long - n * GAP) / v; every((t) => { const k = ((t + from) % all) / trip, u = back ? 1 - k : k, s = u * (way.long - n * GAP) * 1; set.forEach((c, i) => { way.put(c, s + GAP / 2 + (n - 1 - i) * GAP, side, 0.022, 0.13); show(c, k > 1 ? 0 : Math.min(1, 45 * Math.min(k, 1 - k) + 0.02) * (whose ? 1 - busy[whose] : 1)) }) }) }
  // Purple into the country and back, in turns with those that go further. The grey ones to Copenhagen have the bridge.
  const out = journey(ways.way('stam').dots), sea = journey(ways.way('sund').dots)
  line([['vy', 'gothenburg'], 'paga'], 3, out, 0.9, 0, 32, -0.0); line(['paga', 'snall'], 3, out, 0.9, 16, 32, 0, true); line([['oresund', 'karlskrona']], 3, sea, 1.05, 2, 64, 0, false, 'strait'); line([['oresund', 'karlskrona']], 3, sea, 1.05, 34, 64, 0, true, 'strait')
}

/** Promenades: up one side and down the other. */
export const WALKS: [P2[], keyof typeof busy | '', number, number][] = [
  [[[3.52, 0.8], [3.36, 1.35], [2.8, 2.14], [2.38, 2.95], [2.28, 3.24], [2.42, 3.28], [2.54, 3.0], [2.98, 2.24], [3.54, 1.4], [3.68, 0.82]], '', 0.014, 7], [[[1.88, 4.22], [1.52, 4.8], [0.82, 5.8], [0.38, 6.55], [0.5, 6.66], [0.96, 5.86], [1.67, 4.86], [2.02, 4.28]], '', 0.016, 6],
  [[[-0.95, 0.68], [0, 0.68], [0.6, 0.64], [0.76, 0.74], [0.6, 0.86], [0, 0.86], [-0.95, 0.88]].map(([x, z]): P2 => [STATUE[0] + x, STATUE[1] + z]), '', 0.024, 5], [[[-9.6, -3.97], [-8, -4.19], [-6.6, -4.48], [-5.2, -4.88], [-4.26, -5.68], [-4.38, -5.79], [-5.3, -5.03], [-6.64, -4.63], [-8.04, -4.33], [-9.6, -4.11]], 'beach', 0.012, 11],
  [[[3.4, -0.36], [3.45, 0.42], [4.15, 0.3], [4.2, -0.3]], '', 0.03, 5], [[[-2.78, -6.98], [-2.2, -7.78], [-1.68, -8.32], [-0.66, -8.7], [0.6, -8.86], [0.6, -8.71], [-0.62, -8.55], [-1.57, -8.17], [-2.06, -7.67], [-2.65, -6.9]], '', 0.013, 9],
]
function people({ kit, root, every }: Env) {
  const v = new T.Vector3(), w = new T.Vector3(), out = WALKS.flatMap(([pts, whose, speed, n], j) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'); return Array.from({ length: n }, (_, i) => ({ ...local({ kit }, root, i + j * 5, 0.32, (i + j) % 4 === 0 ? { hat: ['#c8402f', '#33507a', '#e2b04a'][i % 3] } : {}), c, whose, speed, from: i / n + 0.04 * dice(i, j + 3), i })) })
  every((t) => out.forEach(({ g, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(g, whose ? 1 - busy[whose] : 1, 0.32); g.position.set(v.x, G + 0.02 + 0.008 * Math.abs(Math.sin(t * 7 + i)), v.z); g.rotation.y = Math.atan2(w.x, w.z); swing(arms, t + i, true, 7) }))
  // The deck by the Sound: steps of wood, warm in the afternoon, and everybody looks at Denmark.
  const deck = new T.CatmullRomCurve3(([[-3.0, -7.18], [-2.42, -8.0], [-1.84, -8.6], [-0.7, -8.98], [0.7, -9.13]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z))), at = deck.getSpacedPoints(44)
  at.forEach((q, i) => { const d = deck.getTangentAt(i / 44), a = Math.atan2(-d.z, d.x); for (const [k, off] of [[0, 0], [1, 0.06], [2, 0.12]]) { const b = kit.box(root, ['#c9a878', '#b99667', '#d3b588'][(i + k) % 3], 0.108, 0.05 + k * 0.022, 0.058, q.x - d.z * off, G - 0.03, q.z + d.x * off); b.rotation.y = a }
    if (i % 4 === 2) { const s = local({ kit }, root, i * 3, 0.3); s.g.position.set(q.x - d.z * 0.08, G - 0.0, q.z + d.x * 0.08); s.g.rotation.set(0, a + Math.PI, 0); s.g.scale.y = 0.24; s.arms.forEach((m) => (m.rotation.x = -0.6)) } })
}

/** Round the old town and past the castle, under every bridge there is. */
export const ROUND: P2[] = [[7.05, 1.9], [6.88, 2.6], [6.6, 3.1], [6.1, 3.37], [5.08, 3.5], [4.07, 3.59], [3.12, 3.62], [2.1, 3.55], [1.4, 3.4], [0.8, 3.19], [0.34, 2.95], [0.2, 2.4], [-0.15, 1.85], [-0.63, 1.27], [-1.2, 0.9], [-1.8, 0.62], [-2.05, 0.2], [-2.08, -0.6], [-1.65, -0.98], [-1.2, -0.85], [-0.8, -0.66], [-0.42, -0.6], [-0.33, -1.1], [-0.28, -1.7], [-0.2, -2.3], [0.05, -2.8], [0.6, -2.62], [1.3, -2.25], [2.0, -1.95], [2.83, -1.76], [3.6, -1.47], [4.18, -1.2], [4.76, -1.0], [5.26, -0.68], [5.85, -0.12], [6.5, 0.2], [7.0, 0.65], [7.2, 1.2]]
function water({ kit, root, every }: Env) {
  const way = journey(ROUND.map(([x, z]) => ({ x, y: 0, z })), true)
  for (const n of [0, 1]) { const g = kit.live(root); kit.area(g, n ? '#33507a' : '#8a3a30', [[-0.21, -0.055], [0.12, -0.055], [0.21, 0], [0.12, 0.055], [-0.21, 0.055]], { y: -0.03, h: 0.07, soft: false }); kit.area(g, '#c9a878', [[-0.2, -0.045], [0.12, -0.045], [0.19, 0], [0.12, 0.045], [-0.2, 0.045]], { y: 0.03, h: 0.012, soft: false }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { kit.ball(g, ['#c8503c', '#3f6fa3', '#e0b84a', '#4c7d62', '#ece4d4'][(i * 2 + (s > 0 ? 1 : 0)) % 5], 0.018, -0.15 + i * 0.046, 0.06, s * 0.022, 0.026); kit.ball(g, ['#f0c09a', '#b97a52', '#e3aa80'][(i + n) % 3], 0.012, -0.15 + i * 0.046, 0.094, s * 0.022) } every((t) => { way.put(g, t * 0.3 + (n * way.long) / 2, 0, 0.004, 0.12) }) }
  // On the Sound: sails, a tanker in no hurry, and three who are pulled along by a kite.
  const sails = Array.from({ length: 6 }, (_, i) => { const g = kit.live(root); kit.area(g, ['#f6f4ee', '#2f4a66', '#c8402f'][i % 3], [[-0.16, -0.05], [0.06, -0.055], [0.2, 0], [0.06, 0.055], [-0.16, 0.05]], { y: -0.02, h: 0.07, soft: false }); kit.rod(g, '#d8d4c8', [0.02, 0.04, 0], [0.02, 0.56, 0], 0.007); kit.cut(g, WHITE, [[0, 0], [-0.19, 0], [0, 0.44]], 0.006, 0.01, 0.1, 0); kit.cut(g, i % 2 ? '#e8a04a' : WHITE, [[0, 0], [0.13, 0], [0, 0.36]], 0.006, 0.035, 0.08, 0); return g })
  every((t) => sails.forEach((g, i) => { const a = t * 0.022 + i * 1.05, x = -7.4 + Math.cos(a) * (2.3 + 0.4 * (i % 2)), z = -10.9 + Math.sin(a) * (1.7 + 0.3 * (i % 3)); g.position.set(x, 0.01 * Math.sin(t * 1.8 + i), z); g.rotation.set(0.24 + 0.04 * Math.sin(t * 1.3 + i), -a - Math.PI / 2, 0, 'YXZ'); show(g, 1 - busy.beach) }))
  const ship = kit.live(root); kit.area(ship, '#8a3a30', [[-0.9, -0.16], [0.7, -0.16], [0.95, 0], [0.7, 0.16], [-0.9, 0.16]], { y: -0.06, h: 0.12, soft: false }); kit.area(ship, '#2f3a4a', [[-0.9, -0.165], [0.7, -0.165], [0.98, 0], [0.7, 0.165], [-0.9, 0.165]], { y: 0.05, h: 0.12, soft: false }); kit.box(ship, WHITE, 0.2, 0.26, 0.28, -0.74, 0.17, 0); kit.box(ship, kit.window, 0.205, 0.04, 0.24, -0.74, 0.35, 0); kit.disk(ship, '#d9773c', 0.045, 0.16, -0.84, 0.4, 0, 0.04, 12); for (let i = 0; i < 9; i++) for (let k = 0; k < 2 + (i % 3 ? 1 : 0); k++) kit.box(ship, ['#c8402f', '#3f78b5', '#e2a93a', '#4f8f6a', '#8d99a2'][(i * 3 + k) % 5], 0.12, 0.07, 0.27, -0.5 + i * 0.128, 0.17 + k * 0.072, 0)
  every((t) => { const k = ((t + 14) % 96) / 96; ship.position.set(lerp(-3, 9.5, k), 0, lerp(-15.6, -12.9, k)); ship.rotation.y = -0.21; show(ship, Math.min(1, 12 * Math.min(k, 1 - k))) })
  const surf = Array.from({ length: 3 }, (_, i) => { const g = kit.live(root), c = ['#e0503c', '#e2b04a', '#4fb0a0'][i], p = local({ kit }, g, i + 2, 0.3, { trousers: '#23252e' }, '#23252e'); p.g.position.set(0, 0.015, 0); p.g.rotation.set(-0.35, 0, 0); p.arms.forEach((m) => (m.rotation.x = -1.9)); kit.box(g, c, 0.17, 0.012, 0.05); const k = kit.live(g); kit.tube(k, c, [[-0.17, -0.06, 0], [-0.1, 0.03, 0], [0, 0.06, 0], [0.1, 0.03, 0], [0.17, -0.06, 0]], 0.024).scale.z = 2; for (const s of [-1, 1]) kit.rod(g, '#f4f1ea', [s * 0.02, 0.11, 0.06], [s * 0.13, 0.86, 0.62], 0.0028); k.position.set(0, 0.92, 0.64); k.rotation.x = 0.7; return g })
  every((t) => surf.forEach((g, i) => { const k = (t * (0.055 + 0.008 * i) + i / 3) % 2, s = k < 1 ? k : 2 - k; g.position.set(lerp(-11, -8.4, s) - i * 0.25, 0.012 + 0.012 * Math.sin(t * 4 + i) + 0.22 * hold(s, 0.42, 0.5, 0.52, 0.62), -6.5 - i * 0.55); g.rotation.y = k < 1 ? 0.15 : -0.15; show(g, 1 - Math.max(busy.beach, busy.strait)) }))
  // White horses, which is what a windy day looks like from above.
  const caps = Array.from({ length: 54 }, (_, i) => { const g = kit.live(root); kit.box(g, '#f4fafc', 0.13 + 0.1 * dice(i, 4), 0.008, 0.016); return { g, x: -16 + 26 * dice(i, 1), z: -16.4 + 9.6 * dice(i, 2), w: dice(i, 3) } }).filter(({ x, z, g }) => { const ok = Math.hypot(x, z) < 16.6 && z < -9.6 + (x < -3.4 ? 3.6 : 0) + (x < -14.9 ? 6 : 0) && !(x > -15.2 && x < -12 && z > -11.4) && (x < 4.6 || z < -10.6); if (!ok) g.removeFromParent(); return ok })
  every((t) => caps.forEach(({ g, x, z, w }) => { const k = (t * 0.28 + w) % 1; g.position.set(x + k * 0.4, 0.004, z + k * 0.12); show(g, Math.sin(k * Math.PI)) }))
}

function air({ kit, root, every }: Env) {
  // Kites over Ribban. October is their month.
  const flyers = ([[-9.1, -4.32, '#e0503c', '#fbcb16'], [-7.9, -4.53, '#3f78b5', '#f1ede2'], [-6.4, -4.88, '#8a5aa0', '#f29a4a'], [-4.75, -5.66, '#4f9a6a', '#fbcb16']] as const).map(([x, z, a, b], i) => { const p = local({ kit }, root, i * 3 + 1, 0.26, { hat: b }, a); p.g.position.set(x, G + 0.01, z); const k = kit.live(root); kit.cut(k, a, [[0, 0.13], [0.09, 0.02], [0, -0.13]], 0.006); kit.cut(k, b, [[0, 0.13], [-0.09, 0.02], [0, -0.13]], 0.006); const tail = Array.from({ length: 4 }, (_, q) => { const l = kit.live(k, 0, -0.17 - q * 0.055, 0); kit.box(l, q % 2 ? a : b, 0.045, 0.02, 0.006); return l }), string = kit.live(root); kit.rod(string, '#f7f4ec', [0, 0, 0], [0, 1, 0], 0.0024); return { p, k, tail, string, x, z, i } }), up = new T.Vector3(0, 1, 0), d = new T.Vector3()
  every((t) => flyers.forEach(({ p, k, tail, string, x, z, i }) => { const kx = x + 0.75 + 0.22 * Math.sin(t * 0.9 + i * 2), ky = G + 1.15 + 0.15 * i + 0.16 * Math.sin(t * 1.4 + i), kz = z + 0.1 + 0.12 * Math.cos(t * 0.7 + i); k.position.set(kx, ky, kz); k.rotation.set(-0.3, 0.2, -0.5 + 0.35 * Math.sin(t * 1.7 + i)); tail.forEach((l, q) => { l.position.x = 0.035 * Math.sin(t * 6 - q * 1.1 + i) }); p.g.rotation.y = 1.3 + 0.2 * Math.sin(t * 0.9 + i * 2); p.arms.forEach((m) => (m.rotation.x = -2.2)); d.set(kx - x, ky - G - 0.14, kz - z); string.position.set(x, G + 0.14, z); string.scale.set(1, d.length(), 1); string.quaternion.setFromUnitVectors(up, d.normalize()); const s = 1 - busy.beach; for (const o of [k, string]) o.visible = s > 0.5; show(p.g, s, 0.26) }))
  const gulls = Array.from({ length: 9 }, () => kit.gull(root, 0, 0, 0, 0.42)), HOMES: [number, number, number][] = [[-6.5, -5.9, 2.4], [4.9, -4.0, 1.1], [0.2, 7.9, 1.6], [-2.6, -9.4, 1.3]]; every((t) => gulls.forEach((g, i) => { const [x, z, y] = HOMES[i % 4], a = t * (0.3 + 0.05 * (i % 5)) + i * 1.9, r = 0.8 + 0.2 * i; g.position.set(x + Math.cos(a) * r * 1.3, y + 0.12 * i, z + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
  // Every few minutes one to Copenhagen, low over the Sound: the reason that the bridge stops half-way.
  const plane = kit.live(root); airliner(kit, plane, 'sas', 0.86)
  every((t) => { const k = part((t + 6) % 40, 0, 15); plane.position.set(lerp(15, -14.5, k), lerp(4.8, 2.6, k), lerp(-15.2, -14.6, k)); plane.rotation.set(0, Math.PI, 0.09); show(plane, k <= 0 || k >= 1 ? 0 : Math.min(1, 14 * Math.min(k, 1 - k)) * (1 - busy.strait)) })
  // Leaves, and there are more every minute.
  const leaves = Array.from({ length: 46 }, (_, i) => { const g = kit.live(root); kit.box(g, ['#d98a2f', '#c9632e', '#e3b23c', '#b9482f'][i % 4], 0.034, 0.004, 0.024); return { g, x: -5 + 10 * dice(i, 1), z: -2.5 + 11 * dice(i, 2), w: dice(i, 3), v: 0.09 + 0.05 * dice(i, 4) } }); every((t) => leaves.forEach(({ g, x, z, w, v }, i) => { const k = (t * v + w) % 1; g.position.set(x + 2.4 * k, G + 0.02 + 0.5 * Math.sin(k * Math.PI) * (0.6 + 0.4 * Math.sin(t * 2 + i)), z + 0.7 * k + 0.1 * Math.sin(t * 3 + i)); g.rotation.set(t * 4 + i, t * 2, t * 3 + i); show(g, Math.min(1, 10 * Math.min(k, 1 - k))) }))
}

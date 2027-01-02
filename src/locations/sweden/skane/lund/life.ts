// What moves in Lund while nobody is looking for anything: bicycles, green trams, trains to everywhere, students, and jackdaws.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { dice, hold, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { onRails } from '@/engine/lane'
import type { World3D } from '@/engine/world'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { manners, visitor, type Mover } from '../../manners'
import { show } from '../../shared'
import { bus, train, turns } from '../../vehicles'
import { CHURCH, EASTWARD, STOPS, TRACK, ground, tram, ways } from './land'
import { TRAM, cyclist, jackdaw, tramPart } from './models'
import { local, swing } from './stage'

type Env = Pick<World3D, 'kit' | 'root' | 'every' | 'waters'>
/** Who has to make room while a show is on, 0 to 1. */
export const busy = { church: 0, uni: 0, square: 0, daws: 0, road: 0 }
export function life(env: Env) { traffic(env); people(env); daws(env) }

/** Streets one after the other. A minus drives one backwards, and each is left where the next one begins. */
const route = (...names: string[]) => {
  const lines = names.map((n) => { const w = ways.way(n.replace('-', '')).dots; return n[0] === '-' ? [...w].reverse() : w }), out: { x: number; y: number; z: number }[] = []; let from = 0
  lines.forEach((l, i) => { const next = lines[i + 1]; let to = l.length - 1, start = 0; if (next) { let best = 9; for (let a = from; a < l.length; a++) for (let b = 0; b < next.length; b++) { const d = Math.hypot(l[a].x - next[b].x, l[a].z - next[b].z); if (d < best - 0.01) { best = d; to = a; start = b } } } out.push(...l.slice(from, to + 1)); from = start }); return out
}
const ROUND = 96
const TRIPS: [way: string, what: string, from: number][] = [
  ['sodra', '#c8402f', 0], ['sodra', '#e9e4da', 31], ['sodra', '#3f6fa3', 63], ['-sodra', '#8d99a2', 12], ['-sodra', '#d9a036', 44], ['-sodra', '#5b8a63', 77],
  ['banga biskop', 'green 5 Råbylund', 6], ['-biskop -banga', 'green 5 Annehem', 40], ['norra biskop dalby', 'yellow 166 S Sandby', 52], ['-dalby -biskop -norra', 'yellow 166 Staffanstorp', 20], ['geting', '#7d5a93', 30], ['-geting biskop', '#f1ede2', 70], ['park sodra', '#39506e', 58], ['dalby', '#c96f8a', 84], ['fjelie sodra', 'yellow 137 Bjärred', 26], ['-sodra -fjelie', '#4f8f6a', 88],
  ['brunn', 'green 4 Jordabalksvägen', 15], ['-brunn', '#d9a036', 48], ['raby', '#3f6fa3', 36], ['-raby', '#c8402f', 80],
  ['e22', '#e9e4da', 3], ['e22', '#c8402f', 27], ['e22', '#33507a', 51], ['e22', '#8d99a2', 75], ['-e22', '#d9773c', 15], ['-e22', '#f1ede2', 39], ['-e22', '#2b2d34', 63], ['-e22', '#4f8f6a', 87],
  ...['kyrko', '-kyrko', 'biskop', '-biskop', 'banga', '-banga', 'park', 'geting', '-geting', 'kyrko park', '-kyrko biskop', 'sodra'].flatMap((w, i) => [0, 1, 2, 3].map((k): [string, string, number] => [w, (i + k) % 5 === 1 ? 'cargo' : 'bike', (i * 13 + k * 23 + (k % 2) * 3) % ROUND])),
]
function traffic({ kit, root, every, waters }: Env) {
  const STREET = TRIPS.map(([names, what, from], i): Mover => {
    const line = route(...names.split(' ')), j = journey(line), bike = what === 'bike' || what === 'cargo', big = /^(green|yellow) /.test(what), g = bike ? cyclist(kit, root, i, { cargo: what === 'cargo' }) : kit.live(root), lane = bike ? 0.15 : big ? 0.082 : 0.07, axle = bike ? 0.04 : big ? 0.12 : 0.05, size = bike || big ? 1 : 0.3, speed = Math.max(bike ? 0.34 : names.includes('e22') ? 1 : 0.6, (j.long + 1) / (ROUND - 2))
    if (big) bus(kit, g, what[0] === 'g' ? 'skaneCity' : 'skane', { len: 0.42, h: 0.14, w: 0.1, y: 0.03, to: what.slice(what.indexOf(' ') + 1) }); else if (!bike) kit.car(g, what)
    // A journey is smoother than the road, which would put everybody's wheels through the top of a bridge.
    const v = new T.Vector3(), top = Array.from({ length: Math.ceil(j.long / 0.1) + 1 }, (_, k) => { j.at(k * 0.1, v); let y = 0, d = 9; for (const q of line) { const e = Math.hypot(q.x - v.x, q.z - v.z); if (e < d) { d = e; y = q.y } } return Math.max(0, y - v.y) + 0.004 }), rise = (s: number) => { const k = Math.floor(s / 0.1); return lerp(top[k] ?? 0, top[k + 1] ?? 0, s / 0.1 - k) }
    return { on: g, size: big ? [0.23, 0.07] : bike ? [0.09, 0.035] : [0.11, 0.05], place: (t) => { const s = ((((t - from) % ROUND) + ROUND) % ROUND) * speed; g.visible = s < j.long; if (!g.visible) return; j.put(g, s, lane, 0.004 + rise(s), axle); if (busy.road > 0.5 && g.position.z < -11.6 && g.position.x < 0.4) g.visible = false; g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, j.long - s), 0.03, 0.3))) } }
  })
  every(manners([...trams({ kit, root, waters }), ...trains({ kit, root, every }), ...STREET]))
}

/** Seven trams have names that the city voted for, and four of them are out at a time. Up on the right-hand track, a rest at the top, and down again on the other. */
function trams({ kit, root, waters }: Pick<Env, 'kit' | 'root' | 'waters'>): Mover[] {
  const way = journey(tram.dots), scale = way.long / tram.len, stops = STOPS.map((q) => Math.min(way.long - 0.45, Math.max(0.45, q.s * scale))), V = 0.62, REST = 3, half: { t: number; s: number }[] = [{ t: 0, s: stops[0] }]
  for (let i = 1; i < stops.length; i++) { const { t, s } = half.at(-1)!; half.push({ t: t + REST, s }, { t: t + REST + (stops[i] - s) / V + 1, s: stops[i] }) }
  const TURN = 7, one = half.at(-1)!.t + TURN, at = (t: number) => { for (let i = 1; i < half.length; i++) if (t < half[i].t) { const a = half[i - 1], b = half[i], k = part(t, a.t, b.t); return a.s + (b.s - a.s) * (k * k * (3 - 2 * k) * 0.5 + k * 0.5) } return half.at(-1)!.s }
  const guest = visitor([0.39, 0.075]), v0 = new T.Vector3(), v1 = new T.Vector3(), yard = carries(kit.live(root), 'tram-lund')
  waters('tram-lund', { lane: onRails([[{ long: way.long, at: (s) => { way.at(Math.max(0, s - 0.05), v0); way.at(Math.min(way.long, s + 0.05), v1); const d = Math.hypot(v1.x - v0.x, v1.z - v0.z) || 1; return { x: (v0.x + v1.x) / 2 - ((v1.z - v0.z) / d) * TRACK, y: (v0.y + v1.y) / 2 + 0.014, z: (v0.z + v1.z) / 2 + ((v1.x - v0.x) / d) * TRACK } } }]], STOPS.map((q) => [q.x, q.z, q.name])), size: 1, far: 1.5, hills: ground, watch: guest.watch })
  return [guest.mover, ...[0, 1, 2, 3].map((n): Mover => {
    const g = kit.live(yard); g.name = 'vehicle tram'; const parts = ([-1, 0, 1] as const).map((p) => tramPart(kit, kit.live(g), p)), o = new T.Object3D(), back = new T.Matrix4()
    return { on: g, size: [0.39, 0.075], first: true, place(t) {
      const k = (t + (n * 2 * one) / 4) % (2 * one), down = k >= one, q = down ? k - one : k, s = down ? backwards(q) : at(q), fade = hold(q, 0, 0.6, one - 1.2, one - 0.3), side = down ? -TRACK : TRACK
      const put = (x: T.Object3D, off: number) => way.put(x, s + off, side, 0.014, 0.08) // it does not turn at the end: there is a driver's cab in both
      put(g, 0); g.scale.setScalar(1); g.updateMatrix(); back.copy(g.matrix).invert(); g.visible = fade > 0.02
      parts.forEach((p, i) => { if (i === 1) return; put(o, (i ? -1 : 1) * TRAM); o.updateMatrix(); o.matrix.premultiply(back); o.matrix.decompose(p.position, p.quaternion, p.scale) }); g.scale.setScalar(Math.max(0.01, fade))
    } }
  })]
  /** The same timetable from the other end. */
  function backwards(q: number) { const rev = [...stops].reverse(); let t = 0, s = rev[0]; for (let i = 1; i < rev.length; i++) { t += REST; if (q < t) return s; const go = (s - rev[i]) / V + 1; if (q < t + go) { const k = part(q, t, t + go); return s + (rev[i] - s) * (k * k * (3 - 2 * k) * 0.5 + k * 0.5) } t += go; s = rev[i] } return s }
}
function trains({ kit, root, every }: Pick<Env, 'kit' | 'root' | 'every'>): Mover[] {
  const GAP = 0.47, way = journey(ways.way('stam').dots), stop = (() => { let i = 0, d = 9; ways.way('stam').dots.forEach((q, n) => { const e = Math.hypot(q.x + 5.75, q.z - 1.0); if (e < d) { d = e; i = n } }); return (i / (ways.way('stam').dots.length - 1)) * way.long })()
  // One line, and four trains that take turns: purple to the next town, grey to Copenhagen, and a fast one, which does not stop for long. That is Snälltåget, Vy to Gothenburg or SJ to Stockholm.
  const sets = [['paga', 3, false], ['oresund', 3, true], ['paga', 3, true], ['sj', 4, false]] as const, REST = 5, v = 1.25, legs = sets.map(([, n]) => (way.long - n * GAP) / v + REST + 3), all = legs.reduce((a, b) => a + b, 0)
  const cars = sets.map(([name, n]) => name === 'sj' ? turns(kit, root, every, n, ['snall', ['vy', 'gothenburg'], name]) : train(kit, root, name, n, { to: name === 'paga' ? ['Malmö C', 'Helsingborg C'] : undefined }).map((g) => (name === 'oresund' ? carries(g, 'karlskrona') : g)))
  return [{ on: cars.flat(), size: [0.24, 0.085], first: true, place(t) {
    let k = (t + 9) % all; sets.forEach(([, n, back], j) => { const len = n * GAP, trip = legs[j] - 3, on = k >= 0 && k < trip, halt = (back ? way.long - stop : stop) - len / 2, h = halt / v, d = k < h ? halt * Math.sin((part(k, 0, h) * Math.PI) / 2) : k < h + REST ? halt : halt + (way.long - len - halt) * (1 - Math.cos((part(k, h + REST, trip) * Math.PI) / 2)), s = back ? way.long - d - len : d; cars[j].forEach((c, i) => { c.visible = on; if (on) { way.put(c, s + GAP / 2 + (n - 1 - i) * GAP, 0, 0.022, 0.13); c.scale.setScalar(Math.max(0.01, hold(d, 0, 0.2, way.long - len - 0.2, way.long - len))) } }); k -= legs[j] })
  } }]
}

/** Walks round and round. */
export const WALKS: [P2[], keyof typeof busy | '', number, number][] = [
  [[[-1.02, 1.62], [-1.68, 1.2], [-1.66, 1.02], [-0.95, 1.0], [-0.42, 1.0], [-0.46, 1.2], [-0.8, 1.52]], 'uni', 0.028, 5],
  [[[0.4, 3.0], [0.55, 3.18], [1.6, 3.2], [2.55, 2.95], [2.65, 2.82], [1.6, 3.05]], 'square', 0.02, 6], [[[2.85, 1.95], [3.15, 2.55], [3.9, 2.4], [4.15, 1.95], [3.85, 1.5], [3.3, 1.45]], '', 0.02, 7],
  [[[-1.5, 6.3], [-0.6, 6.6], [0.3, 6.68], [1.3, 6.8], [1.55, 7.2], [0.9, 7.68], [0, 7.85], [-1.2, 7.65], [-1.6, 7.0]], '', 0.013, 9], [[[3.1, -3.3], [3.7, -3.4], [4.5, -3.45], [5.2, -3.0], [5.95, -2.4], [5.85, -1.75], [5.2, -1.75], [4.6, -2.3], [3.9, -2.95]], '', 0.014, 8],
  [[[-2.4, -4.0], [-1.7, -3.92], [-0.95, -3.78], [-0.9, -3.93], [-1.6, -4.09], [-2.35, -4.17]], '', 0.022, 5], [[[1.6, -10.45], [2.6, -9.95], [3.5, -9.8], [3.4, -9.95], [2.55, -10.1], [1.7, -10.55]], '', 0.02, 0],
]
function people({ kit, root, every }: Env) {
  const v = new T.Vector3(), w = new T.Vector3(), out = WALKS.flatMap(([pts, whose, speed, n], j) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'); return Array.from({ length: n }, (_, i) => ({ ...local({ kit }, root, i + j * 5, 0.32), c, whose, speed, from: i / n + 0.03 * dice(i, j + 3), i })) })
  every((t) => out.forEach(({ g, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(g, whose ? 1 - busy[whose] : 1, 0.32); g.position.set(v.x, 0.012 + 0.008 * Math.abs(Math.sin(t * 7 + i)), v.z); g.rotation.y = Math.atan2(w.x, w.z); swing(arms, t + i, true, 7) }))
}

/** They live in the towers, and at every blow of the clock all of them go up at once. */
function daws({ kit, root, every }: Env) {
  const c = Math.cos(EASTWARD), s = Math.sin(EASTWARD), x0 = CHURCH[0] - 0.79 * c, z0 = CHURCH[1] + 0.79 * s, flock = Array.from({ length: 16 }, (_, i) => ({ b: jackdaw(kit, root, 0.62), i }))
  every((t) => flock.forEach(({ b, i }) => { const a = -t * (0.55 + 0.05 * (i % 4)) - i * 0.62, wild = busy.daws, r = 0.55 + 0.09 * (i % 5) + wild * (0.35 + 0.1 * (i % 3)); b.position.set(x0 + Math.cos(a) * r * 1.25, 1.42 + 0.075 * i * 0.6 + 0.12 * Math.sin(t * 1.3 + i) + 0.35 * wild, z0 + Math.sin(a) * r * 0.8); b.rotation.set(0, -a + Math.PI / 2, 0.1 * Math.sin(t + i)); b.fly(1, t * 13 + i * 2) }))
}

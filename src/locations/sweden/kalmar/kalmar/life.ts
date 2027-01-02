// What moves in Kalmar on a morning in July while nobody is looking for anything: sails, bathers, bicycles, a train now and then, and everybody with an ice cream.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { manners, type Mover } from '../../manners'
import { show } from '../../shared'
import { cyclist } from '../../skane/malmo/models'
import { bus, train, turns } from '../../vehicles'
import { G, R, ways, wet } from './land'
import { WHITE, sail } from './models'
import { busy, local, swing } from './stage'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
export function life(env: Env) { traffic(env); trains(env); people(env); water(env); air(env) }

interface Dot { x: number; y: number; z: number }
/** Streets one after the other. A minus drives one backwards, and each is left where the next one begins. */
function route(...names: string[]) { const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0]); for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] } return out }
/** [route, what drives, where it is at second 0, whose show wants the road]. */
const TRIPS: [string, string, number, (keyof typeof busy)?][] = [
  ['lind', 'bus 105 Mörbylånga', 6], ['lind', '#e8604c', 26], ['lind', '#fbf4e6', 50], ['-lind', '#3f8fc9', 12], ['-lind', 'bus 131 Nybro', 40], ['-lind', '#58a878', 66], ['kaj', 'bus 405 Kalmar C', 22], ['kaj', '#f2c04a', 48], ['kaj', 'bike', 8], ['-kaj', '#c8472f', 4], ['-kaj', 'bus 402 Smedhagen', 58], ['-kaj', 'bike', 34],
  ['norr', '#d9dde0', 2], ['-norr', '#4a6fb0', 22], ['norr', 'bike', 40], ['esp', '#f0905a', 10], ['-esp', '#e9e4da', 34], ['malm', '#7d9a5a', 16], ['larm', 'bike', 12], ['-larm', 'bike', 40], ['hamn', 'timber', 18, 'quay'], ['-hamn', '#5a7a9a', 52, 'quay'], ['varv', '#e8604c', 30], ['-varv', 'bike', 6],
  ['oland', '#fbf4e6', 5, 'bridge'], ['oland', '#c8472f', 13, 'bridge'], ['oland', 'camper', 22, 'bridge'], ['-oland', '#3f8fc9', 9, 'bridge'], ['-oland', 'bus 101 Kalmar C', 19, 'bridge'], ['-oland', '#f2c04a', 30, 'bridge'],
]
function traffic({ kit, root, every }: Env) {
  const ROUND = 78, movers = TRIPS.map(([names, what, from, whose], i): Mover => {
    const way = journey(route(...names.split(' '))), bike = what === 'bike', wide = what.startsWith('bus') || what === 'timber' || what === 'camper', g = bike ? cyclist(kit, root, i) : kit.live(root), lane = bike ? 0.118 : wide ? 0.086 : 0.08, speed = bike ? 0.34 : 0.56, axle = bike ? 0.04 : wide ? 0.12 : 0.05, size = bike || wide ? 1 : 0.36, round = Math.max(names.includes('oland') ? 36 : ROUND, way.long / speed + 2)
    if (what.startsWith('bus')) { bus(kit, g, 'kalmar', { len: 0.42, h: 0.14, w: 0.11, y: 0.03, to: what.slice(4) }) }
    else if (what === 'camper') { kit.box(g, WHITE, 0.26, 0.13, 0.12, -0.03, 0.035, 0); kit.box(g, WHITE, 0.09, 0.07, 0.115, 0.14, 0.035, 0); kit.box(g, '#33405a', 0.02, 0.05, 0.105, 0.17, 0.085, 0); kit.box(g, '#58a878', 0.262, 0.02, 0.123, -0.03, 0.07, 0); kit.rod(g, '#33303a', [-0.17, 0.08, 0.03], [-0.17, 0.15, -0.03], 0.012); for (const x of [-0.1, 0.12]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.03, 0.02, x, 0.03, s * 0.055 - 0.01, 0.03, 10).rotation.x = Math.PI / 2 }
    else if (what === 'timber') { kit.box(g, '#2f7a52', 0.1, 0.13, 0.11, 0.17, 0.035, 0); kit.box(g, '#33405a', 0.01, 0.05, 0.095, 0.221, 0.1, 0); kit.box(g, '#4a4550', 0.36, 0.02, 0.1, -0.05, 0.04, 0); for (let k = 0; k < 3; k++) kit.box(g, ['#e8c890', '#f0d6a4', '#dcb878'][k], 0.1, 0.075, 0.095, -0.17 + k * 0.105, 0.06, 0); for (const x of [0.15, -0.1, -0.18]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.03, 0.02, x, 0.03, s * 0.05 - 0.01, 0.03, 10).rotation.x = Math.PI / 2 }
    else if (!bike) kit.car(g, what)
    return { on: g, size: bike ? [0.09, 0.035] : wide ? [0.24, 0.07] : [0.095, 0.05], place(t) { const s = ((t + from) % round) * speed; g.visible = s < way.long && !(whose && busy[whose] > 0.5); if (!g.visible) return; way.put(g, s, lane, 0.004, axle); g.position.y += 0.026 * Math.min(1, Math.max(0, (g.position.y - G) / 0.3) * 1.5); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.02, 0.3))) } }
  }), go = manners(movers); every(go)
}
/** The end of the line. Whoever comes in has to go out backwards. */
function trains({ kit, root, every }: Env) {
  const line = ways.way('stan'), way = journey(line.dots), GAP = 0.47, sets = [{ s: train(kit, root, 'krosa', 2, { to: ['Kalmar', 'Linköping'] }), n: 2, from: 0 }, { s: turns(kit, root, every, 3, [['ic', 'kust'], 'oresund']), n: 3, from: 45 }], ALL = 90, IN = 14, REST = 14
  every((t) => sets.forEach(({ s: set, n, from }) => { const k = (t + from + 16) % ALL, l = way.long - n * GAP - 0.12, u = k < IN ? 1 - (1 - k / IN) ** 2 : k < IN + REST ? 1 : k < IN * 2 + REST ? 1 - ((k - IN - REST) / IN) ** 2 : 0, on = k < IN * 2 + REST; set.forEach((c, i) => { way.put(c, u * l + GAP / 2 + (n - 1 - i) * GAP, 0, 0.022, 0.13); show(c, on ? Math.min(1, Math.max(0, (u * l + (n - 1 - i) * GAP) * 6)) : 0) }) }))
}

/** Up one side of the street and down the other: [where, whose show wants the place, how fast, how many]. */
const WALKS: [P2[], keyof typeof busy | '', number, number][] = [
  [[[-2.7, -1.825], [-0.6, -1.825], [1.6, -1.825], [3.5, -1.825], [5.0, -1.825], [5.1, -1.75], [5.0, -1.675], [3.5, -1.675], [1.6, -1.675], [-0.6, -1.675], [-2.7, -1.675], [-2.8, -1.75]], '', 0.0062, 18], [[[0.85, -1.52], [1.55, -1.52], [1.62, -1.2], [1.5, -0.98], [0.9, -0.98], [0.78, -1.2]], '', 0.03, 5], [[[-3.92, -2.12], [-3.38, -2.12], [-3.33, -1.7], [-3.38, -1.38], [-3.92, -1.38], [-3.95, -1.7]], '', 0.03, 5],
  [[[-2.5, 2.06], [-1.2, 2.06], [0.2, 2.06], [1.8, 2.06], [2.3, 2.2], [2.3, 2.52], [1.8, 2.62], [0.2, 2.62], [-1.2, 2.62], [-2.3, 2.6], [-2.6, 2.3]], 'quay', 0.012, 9], [[[-1.67, 1.2], [-1.67, 0.4], [-1.67, -1.4], [-1.6, -1.49], [-1.53, -1.4], [-1.53, 0.4], [-1.53, 1.2], [-1.6, 1.28]], '', 0.02, 5], [[[-12.0, 3.35], [-10.8, 3.35], [-10.5, 3.55], [-10.8, 3.75], [-12.0, 3.75], [-12.3, 3.55]], 'castle', 0.02, 6], [[[-13.6, 1.2], [-13.9, 2.4], [-14.0, 3.4], [-14.2, 3.4], [-14.1, 2.4], [-13.8, 1.1]], '', 0.018, 4],
]
function people({ kit, root, every }: Env) {
  const v = new T.Vector3(), w = new T.Vector3(), out = WALKS.flatMap(([pts, whose, speed, n], j) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'); return Array.from({ length: n }, (_, i) => { const p = local({ kit }, root, i + j * 5, 0.32); if (i % 3 === 1) { const q = kit.live(p.arms[1], 0.02, -0.2, 0.02); kit.cone(q, '#e0b070', 0.022, 0.06, 0, -0.03, 0.02, 7).rotation.x = Math.PI - 1.3; kit.ball(q, ['#fbf4e6', '#f4a8b8', '#9fd0a0'][i % 3], 0.03, 0, 0.01, 0.055) } return { ...p, c, whose, speed, from: i / n + 0.03 * dice(i, j + 3), i, ice: i % 3 === 1 } }) })
  every((t) => out.forEach(({ g, arms, c, whose, speed, from, i, ice }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(g, whose ? 1 - busy[whose] : 1, 0.32); g.position.set(v.x, G + (v.z > 1.9 && v.x > -3 ? 0.018 : 0.045) + 0.008 * Math.abs(Math.sin(t * 7 + i)), v.z); g.rotation.y = Math.atan2(w.x, w.z); swing(arms, t + i, true, 7); if (ice) arms[1].rotation.x = -1.9 + 0.35 * Math.max(0, Math.sin(t * 1.1 + i)) }))
  // On the sand, on the wall, and in the water up to the neck.
  for (const [i, x, z, a] of [[0, 6.72, -3.33, 0], [2, 6.29, -3.8, 0]] as const) { const p = local({ kit }, root, i * 4 + 2, 0.3); p.g.position.set(x, G + 0.05, z); p.g.rotation.set(-Math.PI / 2, 0, a); p.arms.forEach((m) => (m.rotation.z = m === p.arms[0] ? -0.9 : 0.9)) }
  const heads = ([[6.55, -4.0], [6.9, -3.75], [7.35, -3.85], [6.45, -4.25], [-9.3, 1.0], [-8.4, 0.9]] as P2[]).map(([x, z], i) => { const g = kit.live(root); kit.ball(g, ['#f0c09a', '#e3aa80', '#b97a52'][i % 3], 0.034, 0, 0.022, 0); kit.ball(g, ['#e8604c', '#f2c04a', '#3f8fc9', '#fbf4e6'][i % 4], 0.036, 0, 0.034, -0.006, 0.028); const arms = [-1, 1].map((s) => { const m = kit.live(g, s * 0.03, 0.005, 0); kit.rod(m, '#f0c09a', [0, 0, 0], [s * 0.05, 0.0, 0.02], 0.01); return m }); return { g, arms, x, z, i } }); every((t) => heads.forEach(({ g, arms, x, z, i }) => { const a = t * 0.25 + i * 2; g.position.set(x + 0.12 * Math.cos(a), 0.006 * Math.sin(t * 2 + i), z + 0.08 * Math.sin(a)); g.rotation.y = -a; arms.forEach((m, j) => (m.rotation.y = 0.5 * Math.sin(t * 2.5 + j * Math.PI))) }))
}

function water({ kit, root, every }: Env) {
  // Sails in the sound. They go round, because the wind is that sort of a wind today.
  const RACES: [number, number, number, number, number, keyof typeof busy | ''][] = [[12.2, 9.4, 2.6, 1.7, 6, 'sea'], [9.6, 14.0, 2.2, 1.0, 3, 'sea'], [-11.8, 9.4, 2.3, 2.2, 5, 'castle'], [0.8, 15.6, 2.6, 0.5, 3, '']], boats = RACES.flatMap(([x, z, a, b, n, whose], j) => Array.from({ length: n }, (_, i) => ({ g: sail(kit, root, i + j * 2), x, z, a, b, n, i, whose })))
  every((t) => boats.forEach(({ g, x, z, a, b, n, i, whose }) => { const u = t * 0.035 + (i / n) * Math.PI * 2, px = x + Math.cos(u) * a, pz = z + Math.sin(u) * b; g.position.set(px, 0.012 * Math.sin(t * 1.6 + i), pz); g.rotation.set(0.2 + 0.04 * Math.sin(t * 1.2 + i), Math.atan2(-Math.cos(u) * b, -Math.sin(u) * a), 0, 'YXZ'); show(g, whose ? 1 - busy[whose] : 1) }))
  // Swans who own the moat.
  const loop = (pts: P2[]) => journey(pts.map(([x, z]) => ({ x, y: 0, z })), true), swans = Array.from({ length: 5 }, (_, i) => { const g = kit.live(root), c = i < 2 ? '#ffffff' : '#b9b0a4', k = i < 2 ? 1 : 0.55; kit.ball(g, c, 0.085, 0, 0.035, 0, 0.05, 0.055); kit.ball(g, c, 0.035, -0.08, 0.06, 0, 0.025); kit.tube(g, c, [[0.06, 0.05, 0], [0.1, 0.1, 0], [0.085, 0.16, 0], [0.11, 0.185, 0]], 0.014); kit.ball(g, c, 0.022, 0.115, 0.185, 0); kit.cone(g, '#f0803a', 0.01, 0.035, 0.13, 0.18, 0, 6).rotation.z = -Math.PI / 2; g.scale.setScalar(k); return g })
  every((t) => swans.forEach((g, i) => { const u = t * 0.07 - [0, 0.6, 1.02, 1.32, 1.62][i], x = -8.55 + 0.42 * Math.cos(u), z = 1.55 + 0.75 * Math.sin(u) - 0.1; g.position.set(x, 0.004 * Math.sin(t * 2 + i), z); g.rotation.y = Math.atan2(-Math.cos(u) * 0.75, -Math.sin(u) * 0.42) }))
  // The boat with the round trip: along the castle and out past the port, with commentary.
  const tour = kit.live(root); kit.area(tour, WHITE, [[-0.34, -0.1], [0.18, -0.11], [0.38, 0], [0.18, 0.11], [-0.34, 0.1]], { y: -0.04, h: 0.12, soft: false }); kit.area(tour, '#2f6aa6', [[-0.345, -0.103], [0.182, -0.113], [0.39, 0], [0.182, 0.113], [-0.345, 0.103]], { y: 0.02, h: 0.025, soft: false }); kit.box(tour, '#f2c04a', 0.42, 0.012, 0.2, -0.08, 0.25, 0); for (const x of [-0.27, 0.11]) for (const s of [-1, 1]) kit.rod(tour, WHITE, [x, 0.08, s * 0.09], [x, 0.25, s * 0.09], 0.006); for (let i = 0; i < 8; i++) { kit.ball(tour, ['#e8604c', '#3f8fc9', '#f2c04a', '#58a878'][i % 4], 0.026, -0.25 + 0.05 * i, 0.105, i % 2 ? 0.045 : -0.045, 0.034); kit.ball(tour, ['#f0c09a', '#b97a52', '#e3aa80'][i % 3], 0.018, -0.25 + 0.05 * i, 0.152, i % 2 ? 0.045 : -0.045) }
  const lap = loop([[-9.1, 5.6], [-8.9, 7.6], [-8.6, 9.6], [-7.4, 11.4], [-5.8, 13.4], [-3.0, 14.4], [-6, 14.8], [-8.8, 13.6], [-10.2, 6.4], [-9.7, 5.5]]); every((t) => lap.put(tour, t * 0.3, 0, 0.005 * Math.sin(t * 2), 0.2))
  // Light on the water, which is most of what there is to do today.
  const caps = Array.from({ length: 60 }, (_, i) => ({ g: kit.live(root), x: lerp(-16, 16, dice(i, 1)), z: lerp(-6, 16.5, dice(i, 2)), w: dice(i, 3) })).filter(({ g, x, z }) => { const ok = Math.hypot(x, z) < R - 0.9 && wet(x, z) < -0.5; if (ok) kit.box(g, '#f4fdfb', 0.1 + 0.08 * dice(x, z), 0.006, 0.012); else g.removeFromParent(); return ok }); every((t) => caps.forEach(({ g, x, z, w }) => { const k = (t * 0.22 + w) % 1; g.position.set(x + 0.15 * k, 0.004, z); show(g, Math.sin(k * Math.PI)) }))
}
function air({ kit, root, every }: Env) {
  const gulls = Array.from({ length: 8 }, () => kit.gull(root, 0, 0, 0, 0.42)), OVER: [number, number, number][] = [[-0.5, 4.2, 1.5], [4.6, 1.6, 1.5], [1.5, 8.2, 1.9], [7.0, -4.2, 1.3]]; every((t) => gulls.forEach((g, i) => { const [x, z, y] = OVER[i % 4], a = t * (0.28 + 0.04 * (i % 5)) + i * 1.9, r = 0.7 + 0.17 * i; g.position.set(x + Math.cos(a) * r * 1.3, y + 0.14 * i, z + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
  const clouds = [[-9, 5.6, -13, 1.1], [6, 6.0, -15.5, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#ffffff')); every((t) => clouds.forEach((c, i) => (c.position.x += 0.0012 * Math.sin(t * 0.06 + i))))
}

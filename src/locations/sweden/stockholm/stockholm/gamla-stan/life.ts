// An ordinary day: trains in both directions, the bus along the harbour, the ferry to Djurgården, and gulls.
import * as T from 'three'
import { TAU, dice, hold, lerp, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { bus, turns, waxholmBoat } from '../../../vehicles'
import { ferry, metrocar } from '../models'
import { actor } from './cast'
import { DECK, G, H, type ground } from './ground'

export function life({ kit, root, every }: World3D, { road, rail, metro, quay, lanes }: ReturnType<typeof ground>) {
  const p = new T.Vector3(), q = new T.Vector3()
  /** Puts something on a line, `d` along it and `side` to the right of it. */
  const ride = (g: T.Object3D, c: T.Curve<T.Vector3>, long: number, d: number, side: number, y: number, back = false) => { const k = Math.min(1, Math.max(0, d / long)); c.getPointAt(k, p); c.getTangentAt(k, q); const s = back ? -1 : 1; g.position.set(p.x - q.z * side * s, y, p.z + q.x * side * s); g.rotation.y = Math.atan2(-q.z * s, q.x * s) }
  const train = (set: T.Object3D[], c: T.Curve<T.Vector3>, side: number, from: number, to: number, speed: number, every_: number, off: number, back: boolean) => { const long = c.getLength(), GAP = 0.5; return (t: number) => { const head = ((t + off) % every_) * speed; set.forEach((g, i) => { const d = head - i * GAP + from; g.visible = d > from && d < to; if (g.visible) ride(g, c, long, back ? long - d : d, side, DECK + 0.02, back) }) } }
  const cars = (...names: Parameters<typeof turns>[4]) => turns(kit, root, every, 5, names, { len: 0.485, h: 0.18, w: 0.1, y: 0, to: { pendel: '43 Nynäshamn' } }), blue = (n: number, to: string) => Array.from({ length: n }, (_, i) => { const g = kit.live(root); metrocar(kit, g, i === 0 ? 1 : i === n - 1 ? 2 : 0, to); g.scale.z = 0.62; return g })
  const RL = rail.getLength(), ML = metro.getLength(), trains = [train(cars('pendel'), rail, 0.1, 1.9, RL - 1.6, 1.7, 41, 4, false), train(cars('snall', ['sj3000', 'stockholm'], 'sj'), rail, 0.1, 1.9, RL - 1.6, 1.9, 53, 30, true), train(blue(4, '19 Hagsätra'), metro, 0.1, 0.4, ML - 1.5, 1.5, 19, 0, false), train(blue(4, '19 Hässelby strand'), metro, 0.1, 1.5, ML - 0.4, 1.5, 23, 9, true)]
  const PAINT = ['#d9dde2', '#2f4f7a', '#8a2f2a', '#26262e', '#e9e4d8', '#3f6f5a'], fleet: { g: T.Object3D; c: T.Curve<T.Vector3>; long: number; back: boolean; off: number; v: number; y: number; size: number; side: number }[] = []
  const add = (g: T.Object3D, c: T.Curve<T.Vector3>, side: number, back: boolean, off: number, v: number, y: number, size: number) => fleet.push({ g, c, long: c.getLength(), side, back, off, v, y, size })
  for (let i = 0; i < 8; i++) add(kit.car(root, PAINT[i % 6]), road, 0.17, i % 2 > 0, i / 8 + 0.03 * dice(i), 1.5, DECK + 0.01, 0.55)
  for (let i = 0; i < 4; i++) add(kit.car(root, PAINT[(i + 2) % 6]), quay, 0.15, i % 2 > 0, i / 4 + 0.05, 1, G + 0.06, 0.55)
  for (const i of [0, 1]) { const g = kit.live(root); bus(kit, g, i ? 'sl' : 'slBlue', { len: 0.62, h: 0.2, w: 0.15, y: 0.04, to: ['2 Barnängen', '76 Ropsten'][i] }); add(g, quay, 0.15, i > 0, 0.2 + i * 0.35, 1, G + 0.055, 1) }

  // The ferry has a front at both ends and never turns round.
  const boat = ferry(kit, root, 1.15), A = [14.1, 15.3], B = [21.6, 9.4], turn = Math.atan2(A[1] - B[1], B[0] - A[0]); boat.rotation.y = turn
  const afloat: { g: T.Object3D; loop: T.CatmullRomCurve3; off: number }[] = [], loop = (...w: [number, number][]) => new T.CatmullRomCurve3(w.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  const SALT = loop([17.2, -12.5], [18.2, -6], [18.6, 1], [18.2, 6.5], [20, 5.6], [20.7, 0], [20, -7], [18.5, -12.8]), LAKE = loop([-15, 9.5], [-11, 11.5], [-9, 15.5], [-12, 17.5], [-16, 15.5], [-18.5, 10], [-19.5, 4.5], [-18, 5.5]); const white = kit.live(root); waxholmBoat(kit, white, 1.7); afloat.push({ g: white, loop: SALT, off: 0 })
  afloat.push({ g: kit.boat(root, 0, 0, { color: '#8a4a2c', len: 0.6 }), loop: SALT, off: 0.5 }, { g: kit.boat(root, 0, 0, { color: '#ffffff', len: 0.62 }), loop: LAKE, off: 0.1 }, { g: kit.boat(root, 0, 0, { color: '#2f5f8f', len: 0.55 }), loop: LAKE, off: 0.6 })
  for (const [x, z, a, len] of [[17.6, 1.6, 1.386, 1.5], [17.2, -3.05, 1.985, 1.3]]) { const g = kit.group(root, x, 0, z); waxholmBoat(kit, g, len); g.rotation.y = a }

  // People who are only out for a walk.
  const walkers = ([[0, 0.5], [0, 0.18], [0, 0.82], [1, 0.3], [1, 0.72], [2, 0.3], [2, 0.7], [4, 0.3]] as const).map(([l, at], i) => ({ a: actor(kit, root, ['#e0503c', '#3f8f8a', '#f2c23a', '#4a6f9a', '#8a5aa8', '#f4efe2', '#5a9a5a', '#d86a9a'][i], { hair: ['#c9a25a', '#3a2a22', '#8a5a34'][i % 3], trousers: '#3a4a6a', size: 0.44 }), c: lanes[l], at, i })), L = lanes.map((c) => c.getLength())
  const gulls = Array.from({ length: 7 }, (_, i) => kit.gull(root, 0, 0, 0, 0.5))
  const tick = (t: number) => {
    for (const f of trains) f(t)
    for (const { g, c, long, back, off, v, y, size, side } of fleet) { const d = (t * v + off * long) % long; ride(g, c, long, back ? long - d : d, side, y, back); g.scale.setScalar(size * Math.max(0.01, ramp(Math.min(d, long - d), 0.25, 0.9))) }
    const k = (t / 44) % 1, s = k < 0.5 ? ramp(k, 0.07, 0.43) : 1 - ramp(k, 0.57, 0.93); boat.position.set(lerp(A[0], B[0], s), 0.02 + 0.008 * Math.sin(t * 1.5), lerp(A[1], B[1], s))
    afloat.forEach(({ g, loop: c, off }, i) => { const d = (t * 0.55 / c.getLength() + off) % 1; c.getPointAt(d, p); c.getTangentAt(d, q); g.position.set(p.x, 0.015 + 0.01 * Math.sin(t * 1.6 + i), p.z); g.rotation.y = Math.atan2(-q.z, q.x) })
    walkers.forEach(({ a, c, at, i }) => { const l = L[lanes.indexOf(c)], w = (t / 26 + dice(i)) % 1, go = w < 0.5 ? ramp(w, 0.06, 0.44) : 1 - ramp(w, 0.56, 0.94), d = at + ((go - 0.5) * 2.2) / l; c.getPointAt(Math.min(0.97, Math.max(0.03, d)), p); c.getTangentAt(Math.min(0.97, Math.max(0.03, d)), q); const moving = hold(w, 0.06, 0.1, 0.4, 0.44) + hold(w, 0.56, 0.6, 0.9, 0.94), dir = w < 0.5 ? 1 : -1; a.at(p.x, H(p.x, p.z) + 0.03 + 0.015 * moving * Math.abs(Math.sin(t * 8 + i)), p.z, Math.atan2(q.x * dir, q.z * dir)); a.arms(0.35 * moving * Math.sin(t * 8 + i), -0.35 * moving * Math.sin(t * 8 + i)) })
    gulls.forEach((g, i) => { const a = t * (0.3 + 0.02 * i) + i * 1.7, r = 1.8 + 0.3 * i, [x, z] = [[16.5, 5], [-2, -14.5], [14, 14]][i % 3]; g.position.set(x + Math.cos(a) * r, 2.4 + 0.25 * i + 0.2 * Math.sin(t + i), z + Math.sin(a) * r); g.rotation.y = -a - TAU / 4 })
  }; every(tick); tick(0)
}

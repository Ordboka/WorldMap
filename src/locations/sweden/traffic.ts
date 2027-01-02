// What drives on the roads and rails of a county, and how it keeps out of the way of the rest.
import type * as T from 'three'
import { lerp, ramp } from '@/engine/ease'
import { says } from '@/locations/norway/vehicles'
import type { Line } from './land'

const CAR = 1000
type Spot = { x: number; y: number; z: number }
/** One car or one train, as the others see it. */
interface Unit { cars: T.Object3D[]; line: Line; rank: number; speed: number; range: [number, number]; gap: number; /** How far it is on its round, and where that is on the line. */ k: number; d: number; back: boolean; side: number; /** Seconds it has stood waiting, all in all. */ late: number; last: number; brake: number; stood: number; tick: number }
export type Traffic = { units: Map<T.Object3D, Unit>; tick: number }
export const traffic = (): Traffic => ({ units: new Map(), tick: 0 })

/** Puts cars, carriages or anything else that points along +x on a line, the first at `d` units from its start. What has two places on its sign shows the second one on the way back. */
export const run = (cars: T.Object3D[], { way: w, y }: Line, d: number, back = false, gap = 0.48, side = 0) => cars.forEach((c, i) => {
  const s = Math.min(w.long - 0.2, Math.max(0.2, d + (back ? 1 : -1) * i * gap)), a = w.at(s + 0.15), b = w.at(s - 0.15), ya = y(s + 0.15), yb = y(s - 0.15), q = back ? -1 : 1, m = w.at(s)
  c.position.set((a.x + b.x) / 2 - m.dz * side * q, (ya + yb) / 2, (a.z + b.z) / 2 + m.dx * side * q); c.rotation.set(0, Math.atan2(-(a.z - b.z) * q, (a.x - b.x) * q), Math.atan2((ya - yb) * q, 0.3), 'YXZ'); says(c, back ? 1 : 0)
})

const tail = (u: Unit) => (u.cars.length - 1) * u.gap
/** Where the first carriage is after `k` units of the round: there, a wait of 2, back, and another wait. */
const place = ({ range: [from, to], cars, gap }: Unit, k: number): [d: number, back: boolean] => { const own = (cars.length - 1) * gap, long = Math.max(0.1, to - from - own), q = k % (2 * long + 4), back = q > long + 2; return [back ? to - own - Math.min(long, q - long - 2) : from + own + Math.min(long, q), back] }
const spot = ({ line }: Unit, d: number): Spot => { const p = line.way.at(d); return { x: p.x, y: line.y(d), z: p.z } }
/** Where it will be on the next `reach` units of its way. */
const ahead = (u: Unit, reach: number) => { const out: Spot[] = []; for (let s = 0.1; s <= reach; s += 0.1) { const [d, back] = place(u, u.k + s); out.push(spot(u, d + (back ? -1 : 1) * (u.rank < CAR ? 0.2 : 0.06))) } return out }
/** What it stands on now, from end to end. */
const body = (u: Unit) => { const out: Spot[] = [], long = tail(u) + (u.rank < CAR ? 0.36 : 0.1); for (let s = 0; s <= long; s += 0.12) out.push(spot(u, u.d + (u.back ? 1 : -1) * (s - (u.rank < CAR ? 0.18 : 0.05)))); return out }
/** The same place, and not one on a bridge over the other. */
const touch = (a: Spot[], b: Spot[], r: number, over: number, under: number) => a.some((p) => b.some((q) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2 < r * r && p.y - q.y < over && q.y - p.y < under))
/** Has it to stop for somebody? Trains go before cars, and whoever was there first before the rest. Behind another one on the same road everybody keeps their distance. */
function held(u: Unit, all: Unit[]) {
  const mine = ahead(u, 0.45 + u.speed * 0.3), here = body(u), high = (o: Unit) => (o.rank < CAR ? 0.28 : 0.16)
  let stop = false
  for (const o of all) {
    if (o === u) continue
    if (o.line === u.line) { const room = (o.d - u.d) * (u.back ? -1 : 1) - tail(o); if (o.back === u.back && room > (o.rank < u.rank ? 0 : 0.001) && room < 0.5) stop = true; continue }
    if (o.rank > u.rank) continue
    const theirs = [...body(o), ...ahead(o, (o.speed * (1.1 + tail(u))) / u.speed + 0.3)]
    if (touch(here, theirs, 0.14, high(o), high(u))) return false // nobody stops on the crossing itself
    if (touch(mine, theirs, 0.18, high(o), high(u))) stop = true
  }
  return stop
}
/** From one end to the other, a wait, and back. `side` keeps to the right on a road. Let the ends be past the border or at a station. The whole train stays on the line: at the end the last carriage becomes the first. Cars stop for trains, and make room for each other. */
export const shuttle = (cars: T.Object3D[], line: Line, t: number, speed: number, [from, to]: [number, number] = [0.4, line.way.long - 0.4], gap = 0.48, side = 0) => {
  const all = line.traffic, rail = line.way.kind === 'rail'
  // Trains that take turns leave the map at the end that is furthest out, one carriage after the other, and the next one comes in there.
  const own = (cars.length - 1) * gap, leaves = !!cars[0].userData.turns, out = (d: number) => { const p = line.way.at(d); return Math.hypot(p.x, p.z) }, far = leaves && out(to) > out(from), near0 = from, far0 = to
  if (leaves) { if (far) to += own + 0.6; else from -= own + 0.6 }
  let u = all?.units.get(cars[0])
  if (!u) { u = { cars, line, speed, gap, side, range: [from, to], rank: (rail ? 0 : CAR) + (all?.units.size ?? 0), k: 0, d: from, back: false, late: 0, last: t, brake: 0, stood: 0, tick: 0 }; all?.units.set(cars[0], u) }
  const dt = t - u.last; u.last = t; Object.assign(u, { line, range: [from, to] })
  if (all) {
    if (u.tick === all.tick) all.tick++
    u.tick = all.tick
    const near = [...all.units.values()].filter((o) => all.tick - o.tick < 3)
    if (dt > 0 && dt < 1) { const stop = u.stood < 30 && held(u, near); u.stood = stop ? u.stood + dt : u.stood > 30 && u.stood < 33 ? u.stood + dt : 0; u.brake = Math.min(1, Math.max(0, u.brake + (stop ? dt : -dt) * 4)); u.late += dt * u.brake }
    // Roads are narrow: whoever meets somebody drives half on the verge.
    if (!rail) { let d = 9; for (const o of near) if (o !== u && o.line === line && o.back !== u.back) { const s = o.back ? 1 : -1; for (const k of [0, ...o.cars.map((_, i) => i * o.gap)]) for (const j of u.cars.keys()) d = Math.min(d, Math.abs(o.d + s * k - u.d - (u.back ? 1 : -1) * j * gap)) } side = lerp(Math.max(side * 1.9, 0.075), side, ramp(d, 0.3, 0.7)) }
  }
  u.k = Math.max(0, (t - u.late) * speed); [u.d, u.back] = place(u, u.k)
  run(cars, line, u.d, u.back, gap, side)
  if (leaves) cars.forEach((c, i) => { const s = u.d + (u.back ? 1 : -1) * i * gap, room = far ? far0 - s : s - near0; c.visible = room > 0; c.scale.setScalar(Math.max(0.01, ramp(room, 0, 0.25))) })
}

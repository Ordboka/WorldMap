// A journey by ship or by train. It waits at every stop until the visitor goes on, and its clock follows the timetable.
// There is a new Journey on every map that it crosses, which takes over where the last one was (see `over` in core/voyage.ts).
import * as T from 'three'
import { arrives, leaves, over, type Voyage } from '@/core/voyage'
import { bake } from './bake'
import { TAU, dice, lerp, part, ramp, smooth } from './ease'
import { clearing, type Lane } from './lane'
import { SUNRISE, type Light } from './party'
import type { Landmark, World } from './world'

/** Seconds it takes to turn round and cast off, how fast she sails, and the shortest and longest leg. */
const CAST_OFF = 1.6, KNOTS = 0.62, SHORT = 5, LONG = 14
/** The longest she takes over one map when she crosses more of them and over all of them together, and how long before its end the next one has to be called. */
const PART = 11, ALL = 34, EARLY = 0.45
/** How far ahead and behind the camera looks to know which way the coast runs. */
const COAST = 2.4
/** Half as wide as the water she needs, and where the shore is back at its own height. */
const DRAUGHT = 0.17, SHORE = 0.32, REACH = 0.55
/** She turns round in port, so there is this much more room there. */
const BASIN = 0.13
/** How wide and how high a landmark is here, and how far it stays away from the ship. */
const SMALL = 0.56, BERTH = 0.44

/** The rails lie this high above the ground that was cut for them, and the cutting is this wide before it has its own slopes. */
const BED = 0.035, CUTTING = 0.13, SLOPE = 0.4

type Locate = (lat: number, lon: number) => T.Vector3
/** One leg from every stop to the next one. */
export type Route = T.CatmullRomCurve3[]
/** The way of a ship, over the water. */
export const legs = ({ stops }: Voyage, locate: Locate): Route => stops.slice(1).map((s, i) => new T.CatmullRomCurve3([stops[i].at, ...(s.via ?? []), s.at].map(([lat, lon]) => locate(lat, lon).setY(0)), false, 'centripetal'))
/** The way of a train: one long line without a bend at the stations, which climbs with the land but evens out its bumps. */
export function rails({ stops }: Voyage, locate: Locate, height: (x: number, z: number) => number, low = 0.05): Route {
  const all = stops.flatMap((s) => [...(s.via ?? []), s.at]), line = new T.CatmullRomCurve3(all.map(([lat, lon]) => locate(lat, lon).setY(0)), false, 'centripetal')
  const n = Math.ceil(line.getLength() / 0.05), last = all.length - 1, ends = [0]
  for (const s of stops.slice(1)) ends.push(ends.at(-1)! + (s.via?.length ?? 0) + 1)
  // The same number of steps between every two points, or the stations would not lie on one.
  const steps = Math.max(2, Math.ceil(n / last)), at = Array.from({ length: last * steps + 1 }, (_, i) => line.getPoint(i / (last * steps)))
  const far = [0]; for (let i = 1; i < at.length; i++) far.push(far[i - 1] + at[i].distanceTo(at[i - 1]))
  const even = (v: number[], r: number, how: (near: number[]) => number) => v.map((_, i) => { const near: number[] = []; for (let k = i; k >= 0 && far[i] - far[k] <= r; k--) near.push(v[k]); for (let k = i + 1; k < v.length && far[k] - far[i] <= r; k++) near.push(v[k]); return how(near) }), mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
  const y = even(even(at.map((v) => Math.max(low, height(v.x, v.z))), 0.35, mean), 0.35, mean)
  at.forEach((v, i) => v.setY(y[i] + BED))
  return ends.slice(1).map((end, i) => new T.CatmullRomCurve3(at.slice(ends[i] * steps, end * steps + 1)))
}

/** How far a spot is from the route, up to `reach`, and how high the route is there. */
export function nearest(route: Route, reach: number) {
  const near = new Map<string, T.Vector3[]>(), cell = (v: number) => Math.floor(v / reach)
  for (const leg of route) for (const v of leg.getSpacedPoints(Math.ceil(leg.getLength() / 0.04))) { const key = `${cell(v.x)},${cell(v.z)}`; if (!near.has(key)) near.set(key, []); near.get(key)!.push(v) }
  return (x: number, z: number) => {
    let d = reach, y = 0
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const v of near.get(`${cell(x) + i},${cell(z) + j}`) ?? []) { const e = Math.hypot(v.x - x, v.z - z); if (e < d) { d = e; y = v.y } }
    return { d, y }
  }
}
/** How far a spot is from the route, up to `REACH`, which has to be more than anybody compares it with. A port counts as nearer than it is. */
export function distance(route: Route) {
  const near = nearest(route, REACH), ports = [route[0].getPointAt(0), ...route.map((l) => l.getPointAt(1))]
  return (x: number, z: number) => Math.min(near(x, z).d, ...ports.map((p) => Math.max(0, Math.hypot(p.x - x, p.z - z) - BASIN)))
}
type Shape = (y: number, x: number, z: number) => number
/** Opens the sounds that are too narrow for the map: for `shape` in readTerrain. */
export function channel(route: Route): Shape {
  const far = distance(route)
  return (y, x, z) => { const d = far(x, z); return d >= SHORE ? y : lerp(-0.06, y, ramp(d, DRAUGHT, SHORE)) }
}
/** Levels the land under the rails, also for `shape`. */
export function cutting(route: Route): Shape {
  const near = nearest(route, SLOPE)
  return (y, x, z) => { const { d, y: rail } = near(x, z); return d >= SLOPE ? y : lerp(rail - BED, y, ramp(d, CUTTING, SLOPE)) }
}

/** How a journey goes on one map: its way, how big she is there, how far off she is seen from, and whether from the other side, when something tall would hide her. She sails faster where everything is bigger. */
export interface Chart { lane: Lane; size?: number; far?: number; across?: boolean; /** How high the mountains are that may hide her, if the scene has its own. */ hills?: (x: number, z: number) => number; /** For the last port, when someone has come the whole way from the first: called when she comes into sight, and once more when she has `come`. The camera turns `yaw` degrees to see it. */ welcome?: { greet(come: boolean): void; yaw: number }; /** Is told where she is, and nothing when she is gone: for what has to make way. */ watch?(at?: T.Vector3): void; /** How high the names of the stops hang, where something tall stands behind them. */ names?: number }
/** Where she goes on: on her way from stop `stop`, on map number `part` of that leg, or at rest there. */
export interface Onward { map: string; stop: number; part: number; sailing: boolean }

export class Journey {
  readonly root = new T.Group()
  /** The stop she lies at, or the one she left last. */
  stop = 0
  /** Is she on her way? */
  sailing = false
  /** Hours since midnight before the first day. */
  time = 0
  light: Light = {}
  /** How far off the camera is, next to the map of the country. */
  get off() { return this.far * (this.greeted ? 0.72 : 1) }
  /** What the camera follows: the ship, or the middle of the train. */
  readonly ship: T.Group
  /** The way the camera looks, in degrees. */
  yaw = 0
  /** Where the names of the ports hang. */
  readonly signs: { port: string; at: T.Vector3 }[] = []
  /** The stop this visitor has travelled from without missing a leg. Going ashore on the way is fine. */
  from = 0
  /** She has come alongside. */
  onArrive?: () => void
  /** She is about to leave this map. */
  onLeave?: (to: Onward) => void
  /** Is this the map of the country, with every stop on it? */
  readonly grand: boolean
  private welcome: Chart['welcome']
  private watch: Chart['watch']
  private greeted?: boolean
  private part = 0
  private called = false
  private nodes: (string | null)[]
  private starts: number[]
  /** From every quay to open water. */
  private outward: (T.Vector3 | null)[]
  /** How big she is here, next to the map of the country. */
  readonly size: number
  private across: boolean
  readonly hills: (x: number, z: number) => number
  private far: number
  readonly train: boolean
  private legs: Route
  private long: number[]
  private t = 0
  private heading = 0
  private turned = 0
  private wake: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>
  private hull: T.Group
  readonly cars: T.Group[] = []
  /** Inside a hill, where nobody sees the train. */
  private dark: T.Vector3[]
  /** Everything on the map that is this very ship, or for a train all others that may be on its rails. It makes room while we travel. */
  private double: T.Object3D[] = []
  /** The clouds make way for whoever looks at her from above. */
  private clouds: { g: T.Object3D; size: number; much: number }[] = []

  /** `map` is the path of the map this is, unless it is the map of the country. */
  constructor(private world: World, readonly voyage: Voyage, readonly vessel: Awaited<ReturnType<Voyage['vessel']>>, landmarks: (Landmark | undefined)[], readonly map = '') {
    const { kit } = world, where: Locate = (a, b) => world.where(a, b)
    const route = world.routes.get(voyage.id), chart = world.charts.get(voyage.id) ?? (route && { lane: { legs: route, nodes: (voyage.homeward ? voyage.stops.toReversed() : voyage.stops).map((s) => s.port) } })
    if (!chart) throw new Error(`The scene does not say which way "${voyage.id}" goes: call routes() or waters()`)
    const { lane, size = 1, far = 1, across = false, hills = world.ground, welcome, watch, names = 0.3 + 0.35 * size }: Chart = chart, { legs } = lane
    this.grand = !map
    this.size = size
    this.far = far
    this.across = across
    this.hills = hills
    this.welcome = welcome
    this.watch = watch
    this.train = voyage.kind !== 'ship'
    this.dark = lane.dark ?? []
    this.legs = voyage.homeward ? legs.map((l) => new T.CatmullRomCurve3(l.points.toReversed(), false, l.curveType)).reverse() : legs
    this.nodes = voyage.homeward ? lane.nodes.toReversed() : lane.nodes
    this.outward = voyage.homeward ? (lane.off ?? []).toReversed() : (lane.off ?? [])
    this.long = this.legs.map((l) => l.getLength())
    this.starts = this.long.reduce((all, l) => [...all, all.at(-1)! + l], [0])
    // A lane may end far outside the map, but she comes in and goes out just inside the rim.
    const wet = (at: number) => { const { x, z } = this.along(at); return kit.land.inside(x, z, 0.25 * size) }, end = this.starts.length - 1, all = this.starts[end]
    if (!this.nodes[0]) while (this.starts[0] < all / 2 && !wet(this.starts[0])) this.starts[0] += 0.1
    if (!this.nodes[end]) while (this.starts[end] > all / 2 && !wet(this.starts[end])) this.starts[end] -= 0.1
    this.root.userData.live = true
    world.root.traverse((o) => { if (o.userData.cloud) this.clouds.push({ g: o, size: o.userData.cloud, much: 1 }); if (voyage.kind === 'train' ? o.userData.train : o.userData.voyage?.split(' ').includes(voyage.id)) this.double.push(o) })
    // The chart: a line of dots, and in every port the thing it is known for. A train has its rails.
    if (!this.train && far < 2) for (const [i, leg] of this.legs.entries()) for (let k = 0.5; k < this.long[i] / 0.2; k++) { const v = leg.getPointAt((k * 0.2) / this.long[i]); if (!kit.land.inside(v.x, v.z, 0.1)) continue; kit.disk(this.root, '#fff6dc', 0.02, 0.012, v.x, v.y + 0.004, v.z, 0.02, 8) }
    const away = distance(this.legs)
    if (!this.grand) this.nodes.forEach((port, i) => { if (port && this.nodes.indexOf(port) === i) this.signs.push({ port, at: this.along(this.starts[i]).add(new T.Vector3(0, names, 0)) }) })
    else voyage.stops.forEach((s, i) => {
      const quay = where(...s.at), at = this.town(quay, this.seaward(this.starts[i]), away, this.signs.map((o) => o.at)), base = kit.group(this.root, at.x, at.y, at.z)
      kit.disk(base, '#a39c8c', 0.4, 0.3, 0, -0.29, 0, 0.29, 9)
      const mark = kit.group(base, 0, 0.02, 0)
      landmarks[i]?.(kit, mark)
      const size = new T.Box3().setFromObject(mark).getSize(new T.Vector3())
      mark.scale.setScalar(Math.min(0.5, SMALL / Math.max(size.x, size.y, size.z)))
      // Only its shape is borrowed. What moves on the other map stands still here.
      mark.traverse((o) => { o.userData.live = false })
      this.signs.push({ port: s.port, at: new T.Vector3(at.x, at.y + new T.Box3().setFromObject(mark).getSize(new T.Vector3()).y + 0.16, at.z) })
    })
    bake(this.root)
    this.ship = kit.live(this.root)
    this.hull = kit.live(this.ship)
    if (this.train) for (let i = 0; i < (voyage.cars ?? 1); i++) { const g = kit.live(this.root); vessel(kit, g, i, !!voyage.homeward); bake(g); g.scale.setScalar(size); this.cars.push(g) }
    else vessel(kit, this.hull, 0)
    bake(this.hull)
    this.hull.scale.setScalar(size)
    // The wake is painted on the water behind her, where she has just been.
    const n = 36, g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 6), 3))
    g.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: n * 2 }, (_, i) => [1, 1, 1, 0.75 * (1 - Math.floor(i / 2) / (n - 1)) ** 1.5]).flat(), 4))
    g.setIndex(Array.from({ length: n - 1 }, (_, i) => [i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3]).flat())
    this.wake = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide }))
    this.wake.frustumCulled = false
    this.wake.userData.ghost = true
    this.root.add(this.wake)
    if (this.grand) this.lie(0)
  }

  /** Room for a landmark as near the quay as can be: on land, and clear of the ship. Behind her, too, as seen from the sea. Between mountains it stands on top of what is around it, and not in front of the next one. */
  private town(quay: T.Vector3, sea: T.Vector3, away: (x: number, z: number) => number, others: T.Vector3[]) {
    let best = quay, most = Infinity
    for (let r = BERTH; r < 1.1; r += 0.08) for (let i = 0; i < 28; i++) {
      const a = (i / 28) * TAU, x = quay.x + Math.cos(a) * r, z = quay.z + Math.sin(a) * r
      if (away(x, z) < SHORE) continue
      const around = [0, 1, 2, 3, 4, 5].map((k) => this.world.ground(x + Math.cos((k * TAU) / 6) * 0.2, z + Math.sin((k * TAU) / 6) * 0.2)), mean = around.reduce((a, b) => a + Math.max(0, b), 0) / 6 + 0.04, y = this.train ? lerp(mean, Math.max(...around), 0.7) : mean, wet = around.filter((h) => h <= 0).length
      const hidden = this.train ? Math.max(0, ...[0.3, 0.45, 0.6, 0.8, 1].map((d) => this.world.ground(x + sea.x * d, z + sea.z * d) - y - d * 0.5)) : 0 // a mountain between us and it
      const cost = hidden * 5 + r + wet * 0.12 + Math.max(0, mean - (this.train ? quay.y : 0.12)) * 2.5 + (this.train ? 1.6 : 0.5) * Math.max(0, Math.cos(a) * sea.x + Math.sin(a) * sea.z + 0.3) + others.reduce((n, o) => n + Math.max(0, 0.75 - Math.hypot(o.x - x, o.z - z)), 0) * (this.train ? 3 : 0)
      if (cost < most) { most = cost; best = new T.Vector3(x, Math.max(0.05, y), z) }
    }
    return best
  }

  get here() { return this.voyage.stops[this.stop] }
  get next() { return this.voyage.stops[this.stop + 1] }
  private get maps() { return over(this.voyage, this.stop, this.map) }
  private get first() { return !this.part }
  private get final() { return this.part === this.maps.length - 1 }
  /** From where to where she goes on this map, along the lane. A port that is not on it lies beyond the rim. */
  private get span(): [number, number] {
    // Where a train turns back, it comes in at the first of two nodes and leaves from the second.
    const at = (port: string | undefined, rim: number) => { const i = rim ? this.nodes.indexOf(port ?? null) : this.nodes.lastIndexOf(port ?? null); return this.starts[port && i >= 0 ? i : rim] }, from = at(this.here.port, 0), to = at(this.next?.port ?? this.here.port, this.long.length)
    // The whole train stays on the rails.
    const half = this.train ? (this.cars.length * this.gap) / 2 : 0
    return [from, to].map((s) => Math.min(this.starts.at(-1)! - half, Math.max(this.starts[0] + half, s))) as [number, number]
  }
  private get gap() { return (this.voyage.gap ?? 0.3) * this.size }
  private get rest() { return this.first ? CAST_OFF : 0 }
  /** Seconds over this map. */
  private get seconds() { const [a, b] = this.span; return this.rest + Math.min(this.maps.length > 1 ? Math.min(PART, ALL / this.maps.length) : LONG, Math.max(SHORT, (b - a) / (KNOTS * this.far))) }
  /** From 0 to 1, how far she is over this map. She only starts slowly from a port, and only slows down for one. */
  private get gone() {
    if (!this.sailing) return 0
    const x = part(this.t, this.rest, this.seconds), slow = (v: number) => v * v * (2 - v)
    return this.first ? (this.final ? smooth(x) : slow(x)) : this.final ? 1 - slow(1 - x) : x
  }
  /** Is she at a quay, or almost? */
  get berthing() { return !this.grand && this.nodes.some((port, i) => port && Math.abs(this.starts[i] - this.spot) < 0.5 * this.size) }
  /** From 0 to 1, how far she is on her way to the next port. */
  get way() { return this.sailing ? lerp(this.first ? 0 : this.maps[this.part - 1][1], this.maps[this.part][1], this.gone) : 0 }
  /** Where that is along the lane. */
  private get spot() { const [a, b] = this.span; return this.sailing ? lerp(a, b, this.gone) : a }

  /** Lies at the quay in port `i`. */
  lie(i: number) {
    this.stop = i
    this.sailing = this.called = false
    this.t = this.part = 0
    this.settle(i ? -0.02 : 0.02)
    if (this.whole) this.greet(true)
  }
  /** Is this the last stop, for someone who began at the first one? */
  get whole() { return !this.from && !this.voyage.homeward && !this.next }
  /** Did people come to meet us? */
  get met() { return this.whole && !!this.greeted }
  private greet(come: boolean) { if (this.welcome && this.greeted !== come) { this.greeted = come; this.welcome.greet(come); this.signs.length = 0 /* they have a banner */ } }
  sail() {
    if (this.sailing || !this.next) return
    this.sailing = true
    this.called = false
    this.t = this.part = 0
  }
  /** Goes on where the journey on the map before this one was. */
  take({ stop, part, sailing }: Onward, before: Journey) {
    this.onArrive = before.onArrive
    this.onLeave = before.onLeave
    this.from = before.from
    if (!sailing) return this.lie(stop)
    Object.assign(this, { stop, part, sailing, called: false, t: 0 })
    this.settle(0.02)
    if (!this.from && !this.voyage.homeward && stop + 2 === this.voyage.stops.length && this.final) this.greet(false)
  }
  private settle(ahead: number) {
    this.turned = this.heading = turn(this.course(this.spot + ahead))
    this.pose(0)
    this.yaw = this.coast()
  }
  /** On to the next port at once. */
  skip() {
    if (!this.sailing) return
    const map = this.maps.at(-1)![0]
    if (map === this.map) { this.lie(this.stop + 1); this.onArrive?.() } else this.leave({ map, stop: this.stop + 1, part: 0, sailing: false })
  }
  private leave(to: Onward) { if (!this.called) { this.called = true; this.onLeave?.(to) } }
  /** The maps she crosses on her next leg. */
  get ahead() { return this.next ? this.maps.map(([map]) => map) : [] }

  /** The one on the map is hidden while we have it, or back in its place. */
  hide(away: boolean) {
    for (const o of this.double) o.visible = !away
    if (away) return
    for (const c of this.clouds) c.g.scale.setScalar(c.size)
    this.watch?.()
  }
  /** Shrinks the clouds between the camera and her. */
  clear(eye: T.Vector3, dt: number) {
    const to = this.ship.position.clone().sub(eye), long = to.length(); to.normalize()
    for (const c of this.clouds) {
      const v = c.g.position.clone().sub(eye), d = v.dot(to), near = d > -c.size && d < long && v.addScaledVector(to, -d).length() < 1.6 * c.size + 0.22 * long
      c.much = Math.min(1, Math.max(0, c.much + (near ? -dt : dt) * 2.5)); c.g.scale.setScalar(Math.max(0.001, c.size * smooth(c.much)))
    }
  }
  update(dt: number) {
    if (this.sailing) {
      this.t += dt
      if (!this.final) { if (this.t >= this.seconds - EARLY) this.leave({ map: this.maps[this.part + 1][0], stop: this.stop, part: this.part + 1, sailing: true }) }
      else if (this.t >= this.seconds) { this.lie(this.stop + 1); this.onArrive?.() }
    }
    this.pose(dt)
    // The way the camera looks turns slowly, however the fjord winds.
    this.yaw += wrap(this.coast() - this.yaw) * (1 - Math.exp(-dt * 0.9))
  }

  private pose(dt: number) {
    const { ship, hull, here, next, spot, way, size } = this
    this.time = this.sailing && next ? lerp(leaves(here), arrives(next), way) : arrives(here)
    this.sky()
    if (this.train) { this.roll(); return this.watch?.(ship.position) }
    ship.position.copy(this.along(spot))
    if (this.sailing) this.heading = this.turned + wrapped(turn(this.course(spot)) - this.turned) * (this.first ? ramp(this.t, 0.2, CAST_OFF + 0.4) : 1)
    // She turns a little way off the quay.
    if (this.sailing && this.first) { const [from] = this.span; ship.position.add(clearing(this.outward[this.starts.indexOf(from)], this.heading - this.turned, size).multiplyScalar(1 - ramp(spot - from, 0, size))) }
    ship.rotation.y = this.heading
    hull.position.y = 0.006 * size * Math.sin(this.world.time * 1.7)
    hull.rotation.x = 0.02 * Math.sin(this.world.time * 1.1)
    this.foam(spot, this.sailing ? (this.first ? ramp(this.t, CAST_OFF, CAST_OFF + 1.4) : 1) * (this.final ? 1 - ramp(this.t, this.seconds - 1, this.seconds) : 1) : 0)
    if (dt && this.sailing && this.t > this.rest + 0.4 && dice(this.t, 3) < 0.3) this.world.sparks.burst(hull.localToWorld(new T.Vector3(-0.09, 0.27, 0)), { n: 1, colors: ['#ffffff', '#dfe5ea'], speed: 0.03 * size, up: 0.25 * size, gravity: -0.12 * size, life: 1.5, size: 0.028 * size })
  }
  /** All carriages on the rails, with the station in the middle of the train as far as there are rails for it. */
  private roll() {
    const { gap, spot: mid } = this, half = (this.cars.length * gap) / 2
    this.ship.position.copy(this.along(mid))
    this.cars.forEach((g, i) => {
      const s = mid + half - (i + 0.5) * gap, a = this.along(s + gap * 0.4), b = this.along(s - gap * 0.4), d = a.clone().sub(b)
      g.position.lerpVectors(a, b, 0.5)
      g.rotation.set(0, turn(d), Math.atan2(d.y, Math.hypot(d.x, d.z)), 'YXZ')
      if (!i) this.ship.rotation.y = turn(d)
      if (this.dark.length) g.visible = ![a, b].every((v) => this.dark.some((o) => Math.abs(o.x - v.x) < 0.1 && Math.abs(o.z - v.z) < 0.1))
    })
    this.wake.visible = false
  }
  private sky() {
    // Spring or autumn: the day is as long as the night, all along the coast.
    const h = this.time % 24, dark = 1 - ramp(h, 5.5, 7.5) * (1 - ramp(h, 18, 20)), dusk = Math.max(0, 1 - Math.abs(h - 6.6) / 1.6, 1 - Math.abs(h - 18.8) / 1.6)
    this.light = { night: dark, ...SUNRISE, much: 0.8 * smooth(dusk) }
  }
  private foam(spot: number, much: number) {
    const { size } = this, { geometry: g, material: m } = this.wake, p = g.attributes.position, n = p.count / 2, [from] = this.span
    this.wake.visible = much > 0.01
    if (!this.wake.visible) return
    m.opacity = much
    for (let i = 0; i < n; i++) {
      const s = Math.max(from, spot - (0.16 + i * 0.036) * size), v = this.along(s), d = this.course(s), w = (0.03 + 0.09 * (i / n) ** 0.7) * size
      p.setXYZ(i * 2, v.x - d.z * w, 0.012, v.z + d.x * w)
      p.setXYZ(i * 2 + 1, v.x + d.z * w, 0.012, v.z - d.x * w)
    }
    p.needsUpdate = true
  }
  /** Stands on the side of the open sea and a little behind, so that the coast is the backdrop. She goes north with the land on her right, and home with it on her left. A train is seen from the same side both ways. */
  private coast() { const { x, z } = this.seaward(this.spot); return Math.atan2(x, z) * T.MathUtils.RAD2DEG + (this.greeted ? this.welcome!.yaw : 0) }
  private seaward(at: number) {
    const look = COAST * this.far, a = this.along(at - look), d = this.along(at + look).sub(a).normalize()
    const side = !!this.voyage.homeward !== this.across ? -0.86 : 0.86
    return new T.Vector3(-0.5 * d.x + side * d.z, 0, -0.5 * d.z - side * d.x)
  }
  /** The way she points there. */
  private course(at: number) { return this.along(at + 0.03).sub(this.along(at - 0.03)).setY(0).normalize() }
  private along(at: number) {
    let i = 0
    while (i < this.long.length - 1 && at > this.long[i]) at -= this.long[i++]
    return this.legs[i].getPointAt(Math.min(1, Math.max(0, at / this.long[i])))
  }
  /** Copies to take a picture of: the ship, the whole tram, or the first two carriages of a train. */
  get likeness() {
    return (this.train ? this.cars.slice(0, this.voyage.kind === 'tram' ? 9 : 2) : [this.hull]).map((g, i) => { const o = g.clone(); o.position.set(-i * (this.voyage.gap ?? 0.3), 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.visible = true; return o })
  }
  dispose() {
    this.root.removeFromParent()
    this.root.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose() })
  }
}
const turn = (d: T.Vector3) => Math.atan2(-d.z, d.x)
/** The short way round, in degrees and in radians. */
const wrap = (a: number) => a - Math.round(a / 360) * 360, wrapped = (a: number) => a - Math.round(a / TAU) * TAU

// Manners on the road: whoever would run into somebody waits until the way is clear.
import * as T from 'three'

/** Everything that goes where others go. `place` puts it where it is after `t` seconds and says with `visible` whether it is there at all. */
export interface Mover {
  /** The thing itself, or all carriages of a train. */
  on: T.Object3D | T.Object3D[]
  place: (t: number) => void
  /** Half as long and half as wide as it is. Things that look along +x are long that way; people are as good as round. */
  size: [long: number, wide: number]
  /** Never waits for anybody: a train, or somebody with a timetable of their own. */
  first?: boolean
}
interface Spot { x: number; y: number; z: number; c: number; s: number }
type Pose = (Spot | undefined)[]

const STEP = 0.1, LOOK = 0.2, AHEAD = 8, NEAR = 3, LEVEL = 0.25, PATIENCE = 25
/** Two rectangles on the ground, seen from above: is there no line between them? */
function touch(a: Spot, [al, aw]: [number, number], b: Spot, [bl, bw]: [number, number]) {
  const x = b.x - a.x, z = b.z - a.z; if (Math.hypot(x, z) > al + aw + bl + bw || Math.abs(a.y - b.y) > LEVEL) return false
  const cos = Math.abs(a.c * b.c + a.s * b.s), sin = Math.abs(a.c * b.s - a.s * b.c)
  return Math.abs(x * a.c - z * a.s) < al + bl * cos + bw * sin && Math.abs(x * a.s + z * a.c) < aw + bl * sin + bw * cos && Math.abs(x * b.c - z * b.s) < bl + al * cos + aw * sin && Math.abs(x * b.s + z * b.c) < bw + al * sin + aw * cos
}
/** Runs everyday traffic: call what comes back once a frame. Everybody has a clock of their own, which stands still while they wait, so nobody has to know how the others get where they go. Trains go first, and of two who meet at a corner the one that is named first. */
export function manners(movers: Mover[]) {
  const all = movers.map((m) => ({ ...m, on: [m.on].flat(), late: 0, rate: 1, held: false, stood: 0, way: [] as Pose[] })), sort = [...all].sort((a, b) => +!!b.first - +!!a.first); let last: number | undefined
  type One = (typeof all)[number]
  const pose = (m: One, t: number): Pose => { m.place(t); return m.on.map((o) => (o.visible ? { x: o.position.x, y: o.position.y, z: o.position.z, c: Math.cos(o.rotation.y), s: Math.sin(o.rotation.y) } : undefined)) }
  const meet = (a: One, p: Pose, b: One, q: Pose) => p.some((u) => u && q.some((v) => v && touch(u, a.size, v, b.size)))
  const step = (now: number) => {
    for (const m of sort) m.way = Array.from({ length: AHEAD + 1 }, (_, k) => pose(m, now - m.late + k * LOOK))
    sort.forEach((m, i) => {
      if (m.first || !m.way.some((p) => p[0])) return void ((m.rate = 1), (m.held = false))
      const here = m.way[0][0], held = m.stood < PATIENCE && sort.some((o, j) => {
        if (o === m) return false
        const still = !o.first && (j > i || o.held)
        // Already in each other's way: the one behind waits.
        if (meet(m, m.way[0], o, o.way[0])) { const q = o.way[0][0]!, d = (q.x - here!.x) * here!.c - (q.z - here!.z) * here!.s; return !o.first && d > 0.02 && !(o.held && j > i) }
        let hit = -1; for (let k = 1; k <= (still ? NEAR : AHEAD) && hit < 0; k++) if (meet(m, m.way[k], o, o.way[still ? 0 : k])) hit = k
        if (hit < 0) return false
        // No use in waiting where it will be run over.
        for (let k = 1; k <= hit + 2 && !still; k++) if (meet(m, m.way[0], o, o.way[Math.min(k, AHEAD)])) return false
        return true
      })
      m.held = held; m.stood = held ? m.stood + STEP : m.stood >= PATIENCE && m.stood < PATIENCE + 3 ? m.stood + STEP : 0
    })
    for (const m of sort) { m.rate = Math.min(1, Math.max(0, m.rate + (m.held ? -0.5 : 0.25))); m.late += STEP * (1 - m.rate) }
  }
  let due = 0
  return (t: number) => {
    if (last === undefined || t < last) { last = t; due = t }
    if (t - due > 120) due = t - 120
    while (due < t) { step(due); due += STEP }
    last = t
    // Between two looks at the road everybody goes on as they were.
    for (const m of all) m.place(t - m.late + (due - t) * (1 - m.rate))
  }
}
/** The tram that a visitor is on. It is not among those that go round by themselves, but everybody waits for it too: give `watch` to `waters`, and `mover` to `manners`. */
export function visitor(size: Mover['size']) {
  const on = new T.Object3D(); on.visible = false
  return { mover: { on, size, first: true, place() {} } as Mover, watch(at?: T.Vector3) { on.visible = !!at; if (!at) return; const x = at.x - on.position.x, z = at.z - on.position.z; if (Math.hypot(x, z) > 1e-4) on.rotation.y = Math.atan2(-z, x); on.position.copy(at) } }
}
/** Pushes a crowd apart until nobody stands in anybody, but keeps everybody inside a field. For players round a puck, who would all like to be in the same place. */
export function apart(at: [x: number, z: number][], gap: number, [x, z]: [number, number], [w, d]: [number, number]) {
  for (let k = 0; k < 10; k++) {
    at.forEach((p, i) => at.slice(0, i).forEach((q) => { const u = p[0] - q[0], v = p[1] - q[1], l = Math.hypot(u, v) || 0.01, more = Math.max(0, gap - l) / 2 / l; p[0] += u * more; q[0] -= u * more; p[1] += v * more; q[1] -= v * more }))
    for (const p of at) { p[0] = Math.min(x + w, Math.max(x - w, p[0])); p[1] = Math.min(z + d, Math.max(z - d, p[1])) }
  }
  return at
}

// The ground of a Swedish county: real heights, real lakes, rivers, roads and railways, and the villages between them.
// A county says what is where (see dalarna/ground.ts), `survey` makes the land of it, and `dress` puts it on the island.
import * as T from 'three'
import { first, known, points } from '@/engine/answers'
import { readBorder, rings, within, type BorderData } from '@/engine/border'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import type { Chart } from '@/engine/journey'
import type { Kit, P2, Paint } from '@/engine/kit'
import { onRails } from '@/engine/lane'
import { station } from '@/locations/norway/vehicles'
import { groundName } from '@/engine/names'
import { readRelief, type ReliefData } from '@/engine/relief'
import { busStops } from './busstops'
import { traffic, type Traffic } from './traffic'

/** The output of scripts/bake-water.mjs. */
export interface Water { lakes: { name: string; km2: number; ring: number[] }[]; rivers: { name: string; at: number[] }[] }
export type Coord = [lat: number, lon: number]
export interface Route {
  name: string
  kind: 'river' | 'road' | 'rail'
  /** Real places on the way, the source of a river first. Or the numbers of rivers in water.json, which are put end to end. */
  via: Coord[] | number[]
  wide?: number
  /** Goes straight over lakes and sounds, on a bridge, instead of around them. The sea is always crossed on a bridge. */
  over?: boolean
}
/** Level ground for something: where, how wide, and how high in units if the hills around it should not decide. */
export type Spot = [lat: number, lon: number, r: number, y?: number]
export interface Plan<S extends string = string> {
  relief: ReliefData
  border: BorderData
  water: Water
  perKm: number
  rise: number
  rim: number
  bank?: number
  squeeze?: number
  turn?: number
  center?: Coord
  soft?: number
  /** Where the sights, the finds and the pages inside stand. Nothing else is put there. */
  spots: Record<S, Spot>
  routes?: Route[]
  /** Where people live, and how many houses that is. */
  villages?: [lat: number, lon: number, n: number][]
  /** Leaves out the border where it runs through a lake, for steep shores that would stand the dashes on end. */
  ashore?: boolean
  /** Lakes that are left out, by their place in water.json. */
  skip?: number[]
  /** Outlines that are sea, whatever the relief says: a sound between islands that is too narrow for it, or room for a boat. Spots inside stay dry. */
  dig?: Coord[][]
}
export interface Way { name: string; wide: number; kind: Route['kind']; pts: { x: number; z: number; y: number; dx: number; dz: number; /** Over water or air: no ground under it. */ bridge: boolean }[]; long: number; at(d: number): { x: number; y: number; z: number; dx: number; dz: number } }
export interface Home { x: number; z: number; y: number; turn: number; i: number }

/** How much room a train needs under a bridge. */
const TRAIN = 0.45
const STEP = 0.1, CELL = 0.5, SOFT = 0.42
const pairs = (a: number[]): Coord[] => Array.from({ length: a.length / 2 }, (_, i) => [a[i * 2], a[i * 2 + 1]])

export function survey<S extends string>(plan: Plan<S>) {
  const { rim, bank = 0.1, spots, routes = [], villages = [] } = plan, look = { perKm: plan.perKm, rise: plan.rise, rim: rim - 0.05, bank, soft: plan.soft ?? 1, squeeze: plan.squeeze, turn: plan.turn, center: plan.center }
  const holes: P2[][] = [], dug = (x: number, z: number) => holes.some((h) => within(h, x, z)), raw = readRelief(plan.relief, { ...look, shape: (y, x, z) => (dug(x, z) ? Math.min(y, -0.2) : y) }), inside = (x: number, z: number, more = 0.25) => raw.out(x, z) < rim - more
  for (const ring of plan.dig ?? []) holes.push(ring.map(([a, b]) => raw.at(a, b)))
  const lakes = plan.water.lakes.filter((_, i) => !plan.skip?.includes(i)).flatMap(({ name, ring: flat }) => {
    const ring = pairs(flat).map(([a, b]): P2 => raw.at(a, b)); if (!ring.some(([x, z]) => inside(x, z, -1))) return []
    const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), hs = ring.filter(([x, z]) => inside(x, z)).map(([x, z]) => raw.height(x, z)).sort((a, b) => a - b)
    // The surface is where the lowest third of the shore is.
    return [{ name, ring, y: Math.max(0.05, (hs[Math.floor(hs.length / 3)] ?? bank) - 0.05), x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }]
  })
  type Lake = (typeof lakes)[number]
  /** How far from the shore; below zero is in the water. */
  const off = (l: Lake, x: number, z: number) => {
    let d = 9
    for (let i = 0, j = l.ring.length - 1; i < l.ring.length; j = i++) { const [ax, az] = l.ring[j], dx = l.ring[i][0] - ax, dz = l.ring[i][1] - az, t = part((x - ax) * dx + (z - az) * dz, 0, dx * dx + dz * dz || 1); d = Math.min(d, Math.hypot(x - ax - t * dx, z - az - t * dz)) }
    return within(l.ring, x, z) ? -d : d
  }
  const near = (x: number, z: number, r = 0.6) => { let hit: { l: Lake; d: number } | undefined; for (const l of lakes) if (x > l.x0 - r && x < l.x1 + r && z > l.z0 - r && z < l.z1 + r) { const d = off(l, x, z); if (d < r && d < (hit?.d ?? 9)) hit = { l, d } } return hit }

  // ---------- the ground, one layer at a time: level spots, what is laid through it, the houses, and the lakes ----------
  const flats: { x: number; z: number; r: number; y: number }[] = [], ways: Way[] = [], homes: Home[] = [], key = (x: number, z: number) => Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)
  const beds = new Map<number, [way: Way, i: number][]>(), plots = new Map<number, Home[]>(), file = <V>(m: Map<number, V[]>, x: number, z: number, r: number, v: V) => { const n = Math.ceil(r / CELL); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const k = key(x + i * CELL, z + j * CELL), l = m.get(k); if (l) l.push(v); else m.set(k, [v]) } }
  const half = (w: Way) => w.wide / 2 + 0.14
  const land = readRelief(plan.relief, { ...look, shape(y, x, z) {
    if (dug(x, z)) y = Math.min(y, -0.2)
    for (const f of flats) { const d = Math.hypot(x - f.x, z - f.z); if (d < f.r + 0.7) y = d < f.r || y > 0 ? lerp(f.y, y, ramp(d, f.r, f.r + 0.7)) : y } // a sight on a small island gets the ground it needs
    if (y <= 0) return y
    const bed = beds.get(key(x, z))
    if (bed) {
      const close = new Map<Way, [d: number, y: number]>()
      for (const [w, i] of bed) { const p = w.pts[i], d = Math.hypot(x - p.x, z - p.z); if (d < (close.get(w)?.[0] ?? 9)) close.set(w, [d, p.y]) }
      for (const [w, [d, h]] of [...close].sort((a, b) => b[1][0] - a[1][0])) { const r = half(w); if (d < r + SOFT) y = lerp(h, y, ramp(d, r, r + SOFT)) }
    }
    for (const h of plots.get(key(x, z)) ?? []) { const d = Math.hypot(x - h.x, z - h.z); if (d < 0.5) y = lerp(h.y, y, ramp(d, 0.23, 0.5)) }
    const n = near(x, z)
    if (n) y = n.d < 0.03 ? n.l.y - 0.14 : lerp(Math.max(n.l.y + 0.05, Math.min(y, n.l.y + 0.12)), Math.max(y, n.l.y + 0.05), ramp(n.d, 0.1, 0.6))
    return y
  } })
  const { own: exact, draw: border } = readBorder(plan.border, land), { height } = land
  // The border is long, and every triangle asks which side it is on. Squares without a border nearby need to ask only once.
  const cell = (x: number, z: number) => `${Math.floor(x / CELL)},${Math.floor(z / CELL)}`, edge = new Set<string>(), sides = new Map<string, boolean>()
  for (const ring of rings(plan.border, land.at)) ring.forEach(([bx, bz], i) => {
    const [ax, az] = ring.at(i - 1)!, n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2) || 1
    for (let k = 0; k <= n; k++) for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) edge.add(cell(ax + ((bx - ax) * k) / n + u * CELL, az + ((bz - az) * k) / n + v * CELL))
  })
  const own = (x: number, z: number) => {
    const id = cell(x, z); if (edge.has(id)) return exact(x, z)
    let mine = sides.get(id); if (mine === undefined) sides.set(id, (mine = exact(x, z))); return mine
  }
  /** Ground that is neither lake nor sea. */
  const dry = (x: number, z: number, r = 0.15) => !near(x, z, r) && [0, 1, 2, 3, 4, 5].every((k) => raw.height(x + r * Math.cos(k * 1.047), z + r * Math.sin(k * 1.047)) > 0)

  // ---------- rivers, roads and railways ----------
  const even = (line: P2[], step: number): P2[] => { const c = new T.CatmullRomCurve3(line.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 800; return c.getSpacedPoints(Math.max(2, Math.round(c.getLength() / step))).map((p): P2 => [p.x, p.z]) }
  const course = ({ via }: Route): P2[] => {
    if (typeof via[0] !== 'number') return (via as Coord[]).map(([a, b]) => land.at(a, b))
    const out: P2[] = []
    for (const i of via as number[]) { let part = pairs(plan.water.rivers[i].at).map(([a, b]): P2 => land.at(a, b)); const e = out.at(-1); if (e && Math.hypot(part[0][0] - e[0], part[0][1] - e[1]) > Math.hypot(part.at(-1)![0] - e[0], part.at(-1)![1] - e[1])) part = part.reverse(); out.push(...(e && Math.hypot(part[0][0] - e[0], part[0][1] - e[1]) < 0.05 ? part.slice(1) : part)) }
    return out
  }
  for (const [lat, lon, r, y] of Object.values<Spot>(spots)) { const [x, z] = land.at(lat, lon); flats.push({ x, z, r, y: y ?? Math.max(bank, height(x, z)) }) }
  /** Bends a line out of the way of sights and lakes, and keeps it beside the ones that run along with it. */
  const bend = (line: P2[], { kind, over }: Route, wide: number) => {
    let p = even(line, 0.25)
    for (let n = 0; n < 60; n++) {
      p = p.map(([x, z], i): P2 => {
        if (!i || i === p.length - 1) return [x, z]
        for (const c of flats) { const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), r = c.r + 0.1 + wide / 2; if (d < r && d > 0.001) { x += (dx / d) * (r - d); z += (dz / d) * (r - d) } }
        const [a, b] = [p[i - 1], p[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l
        for (const w of ways) {
          let best = 9, q = w.pts[0]; for (let k = 0; k < w.pts.length; k += 2) { const o = w.pts[k], d = Math.hypot(x - o.x, z - o.z); if (d < best) { best = d; q = o } }
          const need = (wide + w.wide) / 2 + 0.16; if (best > need || Math.abs(q.dx * tx + q.dz * tz) < 0.8) continue // it crosses, on a bridge
          const s = (x - q.x) * -q.dz + (z - q.z) * q.dx, side = s < 0 ? -1 : 1, more = need - Math.abs(s); if (more > 0) { x += -q.dz * side * more; z += q.dx * side * more }
        }
        if (kind !== 'river' && !over) { const l = near(x, z, 0.26); if (l) { const dx = off(l.l, x + 0.02, z) - off(l.l, x - 0.02, z), dz = off(l.l, x, z + 0.02) - off(l.l, x, z - 0.02), q = Math.hypot(dx, dz) || 1; x += (dx / q) * (0.26 - l.d); z += (dz / q) * (0.26 - l.d) } }
        return [x, z]
      })
      p = p.map((v, i): P2 => (i && i < p.length - 1 ? [v[0] / 2 + (p[i - 1][0] + p[i + 1][0]) / 4, v[1] / 2 + (p[i - 1][1] + p[i + 1][1]) / 4] : v))
    }
    return even(p, STEP).filter(([x, z]) => inside(x, z, 0.15))
  }
  /** A road that is meant to end at another one does so, even if that one had to go round something. Railways too. */
  const meet = (line: P2[], kind: Route['kind']): P2[] => (kind === 'river' ? line : line.map((p, i): P2 => {
    if (i && i < line.length - 1) return p
    let best = 1.3, to = p; for (const w of ways) if (w.kind === kind) for (const q of w.pts) { const d = Math.hypot(q.x - p[0], q.z - p[1]); if (d < best) { best = d; to = [q.x, q.z] } }
    return to
  }))
  type Point = [x: number, z: number, y: number, dx: number, dz: number, bridge: number]
  const lay = (kind: Route['kind'], line: P2[], wide: number): Point[] => {
    const river = kind === 'river', n = line.length - 1, dirs = line.map((_, i): P2 => { const a = line[Math.max(0, i - 1)], b = line[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d] })
    const wet = line.map(([x, z]) => { const l = near(x, z, 0.05); return l && l.d < 0.03 ? l.l.y : raw.height(x, z) <= 0.02 ? 0 : undefined })
    let hs = line.map(([x, z], i) => wet[i] ?? height(x, z))
    if (river) for (let i = 1; i <= n; i++) hs[i] = Math.min(hs[i], hs[i - 1]) // water never runs uphill
    const reach = river ? 6 : 9, soft = (a: number[]) => a.map((_, i) => { let s = 0, w = 0; for (let k = -reach; k <= reach; k++) { const g = reach + 1 - Math.abs(k); s += a[Math.min(n, Math.max(0, i + k))] * g; w += g } return s / w })
    if (!river) hs = hs.map((h, i) => (wet[i] === undefined ? h : wet[i]! + 0.2))
    hs = soft(river ? hs : soft(hs))
    const air = wet.map((w) => !river && w !== undefined)
    // Two roads that meet have one height there, and neither goes over the other.
    const joins = kind === 'road' ? [0, n].flatMap((e) => ways.filter((w) => w.kind === 'road').flatMap((w) => { const q = w.pts.reduce((m, p) => (Math.hypot(p.x - line[e][0], p.z - line[e][1]) < Math.hypot(m.x - line[e][0], m.z - line[e][1]) ? p : m)); return Math.hypot(q.x - line[e][0], q.z - line[e][1]) < 0.25 ? [{ e, w, y: q.y }] : [] })) : []
    // And where two roads cross there is a crossroads, not a bridge.
    if (kind === 'road') for (const w of ways) if (w.kind === 'road') { let last = -99; line.forEach(([x, z], i) => { if (i - last < 2 / STEP || joins.some((j) => j.w === w && Math.abs(i - j.e) * STEP < 1.4)) return; const q = w.pts.find((p) => Math.hypot(p.x - x, p.z - z) < STEP * 0.75); if (q) { joins.push({ e: i, w, y: q.y }); last = i } }) }
    const joined = (w: Way, i: number) => joins.some((j) => j.w === w && Math.abs(i - j.e) * STEP < 1.4)
    // Rails that meet near the end of a line are a junction, and lie at one height too.
    const ends = (w: Way) => [line[0], line[n], ...[w.pts[0], w.pts.at(-1)!].map((p): P2 => [p.x, p.z])], switched = (w: Way, x: number, z: number) => kind === 'rail' && w.kind === 'rail' && ends(w).some(([a, b]) => Math.hypot(a - x, b - z) < 1.6)
    if (kind === 'rail') for (const [i, [x, z]] of line.entries()) for (const w of ways) if (switched(w, x, z)) { const q = w.pts.reduce((m, p) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(m.x - x, m.z - z) ? p : m)); hs[i] = lerp(q.y, hs[i], ramp(Math.hypot(q.x - x, q.z - z), 0.25, 1)) }
    const under: [i: number, y: number][] = []
    if (!river) for (const [i, [x, z]] of line.entries()) for (const w of ways) if (!joined(w, i) && !switched(w, x, z)) for (const q of w.pts) { const d = Math.hypot(q.x - x, q.z - z); if (d < 0.75 && Math.abs(q.dx * dirs[i][0] + q.dz * dirs[i][1]) < (w.kind === 'rail' ? 0.93 : 0.8)) { const up = q.y + (w.kind === 'river' ? 0.1 : w.kind === 'rail' ? TRAIN : 0.2); if (w.kind === 'rail' && d < 0.2) under.push([i, up]); hs[i] = Math.max(hs[i], lerp(up, hs[i], ramp(d, 0.3, 0.75))); if (d < w.wide / 2 + (w.kind === 'rail' ? 0.38 : 0.1)) air[i] = true } }
    if (!river) hs = soft(hs).map((h, i) => Math.max(h, hs[i] - 0.03))
    for (const { e, y } of joins) hs = hs.map((h, i) => lerp(y, h, ramp(Math.abs(i - e) * STEP, 0.3, 1.6)))
    for (const [k, y] of under) hs = hs.map((h, i) => Math.max(h, y - Math.max(0, Math.abs(i - k) * STEP - 0.15) * 0.45)) // whatever else it has to meet, a train fits under it
    // Too low for a train to pass under, because of a junction next to it: then it is a level crossing, and the cars wait.
    if (kind === 'road') for (const w of ways) if (w.kind === 'rail') line.forEach(([x, z], i) => { const q = w.pts.find((p) => Math.hypot(p.x - x, p.z - z) < STEP * 0.75 && Math.abs(p.dx * dirs[i][0] + p.dz * dirs[i][1]) < 0.85); if (!q || Math.abs(hs[i] - q.y) > 0.24 || Math.abs(hs[i] - q.y) < 0.012) return; hs = hs.map((h, k) => lerp(q.y - 0.008, h, ramp(Math.abs(k - i) * STEP, 0.15, 0.8))); for (let k = -4; k <= 4; k++) if (wet[i + k] === undefined) air[i + k] = false })
    return line.map(([x, z], i): Point => { const l = river ? near(x, z, 0.08) : undefined; return [x, z, l ? l.l.y - 0.05 : river && wet[i] === 0 ? -0.04 : Math.max(river ? 0.03 : 0.1, hs[i]), dirs[i][0], dirs[i][1], air[i] ? 1 : 0] })
  }
  const wayOf = (name: string, kind: Route['kind'], wide: number, line: Point[]): Way => {
    const pts = line.map(([x, z, y, dx, dz, bridge]) => ({ x, z, y, dx, dz, bridge: bridge > 0 })), n = pts.length - 1, long = n * STEP
    return { name, wide, kind, pts, long, at(d) { const k = Math.min(n - 0.001, Math.max(0, (d / long) * n)), i = Math.floor(k), f = k - i, a = pts[i], b = pts[i + 1]; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), dx: lerp(a.dx, b.dx, f), dz: lerp(a.dz, b.dz, f) } } }
  }
  for (const r of routes) {
    const wide = r.wide ?? (r.kind === 'river' ? 0.16 : r.kind === 'rail' ? 0.14 : 0.12), line = points<Point>(6, () => { const l = bend(meet(course(r), r.kind), r, wide); return l.length < 5 ? [] : lay(r.kind, l, wide) }); if (!line.length) continue
    const way = wayOf(r.name, r.kind, wide, line); ways.push(way)
    way.pts.forEach((p, i) => { if (!p.bridge) file(beds, p.x, p.z, half(way) + SOFT, [way, i]) })
  }
  /** How far to the edge of the nearest road, track or river. */
  const clear = (x: number, z: number) => { let best = 9; for (const w of ways) for (let i = 0; i < w.pts.length; i += 2) best = Math.min(best, Math.hypot(x - w.pts[i].x, z - w.pts[i].z) - w.wide / 2); return best }
  const extra: [x: number, z: number, r: number][] = [], always: typeof extra = []
  /** Taken by a sight. */
  const reserved = (x: number, z: number, r: number) => flats.some((f) => Math.hypot(x - f.x, z - f.z) < f.r + r) || extra.some(([a, b, d]) => Math.hypot(x - a, z - b) < d + r)

  // ---------- the houses find a place each ----------
  const round = (x: number, z: number, r: number) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => height(x + r * Math.cos(k * 0.785), z + r * Math.sin(k * 0.785)))
  for (const [lat, lon, n] of villages) { const [vx, vz] = land.at(lat, lon); const most = 40 + n * 14, at = (i: number): P2 => { const a = i * 2.4 + lat, d = 0.27 * Math.sqrt(i * 1.3); return [vx + Math.cos(a) * d, vz + Math.sin(a) * d] }; const fits = (i: number) => {
    const [x, z] = at(i); if (reserved(x, z, 0.24) || !own(x, z) || clear(x, z) < 0.33 || !dry(x, z, 0.28) || !inside(x, z) || homes.some((h) => Math.hypot(h.x - x, h.z - z) < 0.62)) return false
    const hs = round(x, z, 0.24); return Math.max(...hs) - Math.min(...hs) <= 0.3
  }; for (let i = 0, built = 0; built < n && (i = first(i, most, fits)) < most; i++) {
    const [x, z] = at(i), hs = round(x, z, 0.24)
    homes.push({ x, z, y: hs.reduce((s, v) => s + v, 0) / 8, turn: dice(i, lat) * 3, i: i + built }); built++
  } }
  for (const h of homes) file(plots, h.x, h.z, 0.5, h)
  // Houses that stand close share the slope between them, so ask the finished ground. One that cannot stand level is not built.
  for (let i = homes.length - 1; i >= 0; i--) { const h = homes[i]; h.y = height(h.x, h.z); if (round(h.x, h.z, 0.2).some((y) => Math.abs(y - h.y) > 0.08)) homes.splice(i, 1) }

  let drawn = height
  const taken: P2[] = homes.map(({ x, z }) => [x, z]), grown = new Map<string, P2[]>(), wood = (x: number, z: number) => [-1, 0, 1].flatMap((a) => [-1, 0, 1].flatMap((b) => grown.get(`${Math.floor(x * 2) + a},${Math.floor(z * 2) + b}`) ?? []))
  /** Room for something `r` wide: no sight, house, way, water or rim. */
  const free = (x: number, z: number, r: number) => taken.every(([a, b]) => (x - a) ** 2 + (z - b) ** 2 > (0.27 + r) ** 2) && !reserved(x, z, r) && clear(x, z) > r + 0.03 && dry(x, z, r) && inside(x, z)
  const open = (x: number, z: number, r: number) => free(x, z, r) && wood(x, z).every(([a, b]) => Math.hypot(x - a, z - b) > r + 0.13)
  return {
    ...land, own, inside: (x: number, z: number) => inside(x, z), dry, near, lakes, ways, clear, reserved, homes, free, rim,
    /** How far a line is from being level does not matter here: this is the ground as it is drawn, in flat triangles. Stand on this. */
    floor: (x: number, z: number) => drawn(x, z), /** The ground is drawn anew on every visit, and then nothing stands on it yet: what was taken last time is free again. */
    cover(g: T.BufferGeometry) { drawn = surface(g, height); taken.length = extra.length = 0; grown.clear(); extra.push(...always); for (const { x, z } of homes) taken.push([x, z]) },
    way: (name: string) => ways.find((w) => w.name === name)!,
    /** Where something from `spots` stands. */
    spot(k: S) { const f = flats[Object.keys(spots).indexOf(k)]; return { x: f.x, y: height(f.x, f.z), z: f.z, r: f.r } },
    /** Keeps a spot free that is not in the plan. Call it before the forest. */
    keep(x: number, z: number, r: number) { extra.push([x, z, r]) },
    /** The same, for what not even a bus stop may take. Call it before `dress`. */
    bar(x: number, z: number, r: number) { if (!always.some(([a, b]) => a === x && b === z)) always.push([x, z, r]) },
    /** The nearest free and level spot of this size, which is then taken. If there is none it may be smaller, down to `least`. */
    clearing(lat: number, lon: number, r: number, least = r): P2 { const [x, z] = land.at(lat, lon); const at = (i: number): P2 => { const d = 0.07 * Math.sqrt(i); return [x + d * Math.cos(i * 2.4), z + d * Math.sin(i * 2.4)] }, i = first(0, 1500, (i) => { const [u, v] = at(i); return open(u, v, r) && own(u, v) && land.level(u, v, r, 0.14) }); if (i < 1500) { const [u, v] = at(i); taken.push([u, v]); extra.push([u, v, r]); return [u, v] } return r > least ? this.clearing(lat, lon, Math.max(least, r - 0.08), least) : [x, z] },
    draw: (kit: Kit, root: T.Object3D) => border(kit, root, { color: '#fff3d6', inside: (x, z) => inside(x, z) && !(plan.ashore && near(x, z, 0.4)) }),
    /** Trees where they belong. `kind` says what grows at a spot, or nothing; it is asked at every candidate, `most` trees at most. */
    plant(most: number, kind: (x: number, z: number, metres: number, i: number) => ((x: number, z: number, y: number) => unknown) | undefined | false, { room = 0.27, seed = 3, tries = most * 14 } = {}) {
      let n = 0; const fits = known((x: number, z: number) => wood(x, z).every(([a, b]) => Math.hypot(x - a, z - b) > room) && land.level(x, z, 0.12, 0.3) && free(x, z, 0.16) && clear(x, z) >= 0.28)
      for (let i = 0; i < tries && n < most; i++) {
        const x = (dice(i, seed) - 0.5) * 2 * rim, z = (dice(i, seed + 5) - 0.5) * 2 * rim; if (!inside(x, z) || !own(x, z)) continue
        const make = kind(x, z, land.metres(x, z), i); if (!make || !fits(x, z)) continue
        make(x, z, drawn(x, z) - 0.02); n++; const k = `${Math.floor(x * 2)},${Math.floor(z * 2)}`; grown.set(k, [...(grown.get(k) ?? []), [x, z]])
      }
      return n
    },
  }
}
export type Land<S extends string = string> = ReturnType<typeof survey<S>>

/** Colours a map in waves instead of confetti: `k` runs over the land from 0 to 1, and the dice only stir it a little. */
export const pick = (x: number, z: number, wobble: number, colors: string[]) => { const k = 0.5 + 0.22 * Math.sin(x * 1.7 + 2 * Math.sin(z * 0.9)) + 0.2 * Math.sin(z * 2.3 + x * 0.8) + 0.3 * (wobble - 0.5); return colors[Math.min(colors.length - 1, Math.max(0, Math.floor(k * colors.length)))] }
/** What does not belong to the county, everywhere in Sweden. */
export const PALE = ['#adb3a4', '#b2b8a8', '#b7bdac']

export interface Dress {
  /** The colour of the county's own ground, as in `readRelief().build`. */
  tint(metres: number, steep: number, wobble: number, x: number, z: number): string
  /** Paints of the sea, lakes and rivers. */
  sea?: [deep: string, light: string]
  lake?: [deep: string, light: string]
  river?: [deep: string, light: string]
  /** In winter: what lakes and rivers are made of instead of water. */
  ice?: Paint
  /** The ground next door, if it is not summer. */
  pale?: string[]
  road?: string
  soil?: string
  rock?: string
  /** The size of the triangles. */
  step?: number
  /** Countries next door, written on their ground: text, where, height of a line and turn in degrees. */
  abroad?: [text: string, lat: number, lon: number, h: number, turn?: number][]
}
export interface Line { way: Way; /** The top of the rails or the road. */ y(d: number): number; /** Who else drives here. */ traffic?: Traffic }

/** Lays the land on the island: ground, border, lakes, rivers, roads and rails. Returns the lines that things can drive on, by name. */
export function dress(kit: Kit, root: T.Object3D, land: Land, { tint, sea = ['#2d7ea8', '#79c7d6'], lake = ['#23699a', '#7fc4d8'], river = ['#2f7fae', '#8fd0de'], road = '#6f6e72', soil = '#8a6b4c', rock = '#77706c', step = 0.2, abroad = [], ice, pale = PALE }: Dress) {
  const { own, inside } = land
  land.cover(land.build(kit, root, (m, steep, wobble, x, z) => (own(x, z) ? tint(m, steep, wobble, x, z) : m > 1100 ? '#d3d9d6' : pick(x, z, wobble, pale)), step).geometry)
  land.draw(kit, root)
  const blue = ice ?? kit.water(...lake), flow = ice ?? kit.water(...river), rimmed = clipRim(land)
  for (const { ring, y } of land.lakes) {
    const s = area2(ring) > 0 ? 1 : -1, wide = rimmed(ring.map(([x, z], i): P2 => { const [a, b] = [ring.at(i - 1)!, ring[(i + 1) % ring.length]], dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz) || 1; return [x + (s * dz * 0.09) / d, z - (s * dx * 0.09) / d] }), y)
    for (const piece of wide) if (piece.length > 2 && Math.abs(area2(piece)) > 0.01) kit.area(root, blue, piece, { y: y - 0.02, h: 0.02, soft: false })
  }
  const lines: Record<string, Line> = {}, everybody = traffic(), piers: [Way, number[]][] = []
  for (const way of land.ways) {
    const n = way.pts.length - 1
    if (way.kind === 'river') { ribbon(kit, root, land, [flow, '#93abb4'], way); continue }
    const { ys } = ribbon(kit, root, land, way.kind === 'rail' ? ['#8b8078', '#a5a698'] : [road, '#a2a49a'], way, { over: 0.03 })
    piers.push([way, ys])
    const strips = (list: [color: string, o0: number, o1: number, a0: number, a1: number, up: number, every: number][]) => { for (const [color, o0, o1, a0, a1, up, every] of list) {
      const pos: number[] = []
      way.pts.forEach((q, i) => { if (!own(q.x, q.z) || i === n || i % every) return; const p = way.pts[i + 1], at = (o: number, a: number) => [lerp(q.x, p.x, a) - q.dz * o, lerp(ys[i], ys[i + 1], a) + up, lerp(q.z, p.z, a) + q.dx * o], [A, B, C, D] = [at(o0, a0), at(o1, a0), at(o0, a1), at(o1, a1)]; pos.push(...A, ...B, ...C, ...B, ...D, ...C) })
      if (!pos.length) continue
      const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, color)
    } }
    strips(way.kind === 'rail' ? [['#5a4a40', -0.055, 0.055, 0.3, 0.7, 0.009, 1], ['#4c4650', -0.039, -0.025, 0, 1, 0.013, 1], ['#4c4650', 0.025, 0.039, 0, 1, 0.013, 1]] : [['#f2efe6', -0.006, 0.006, 0, 1, 0.006, 2]])
    lines[way.name] = { way, traffic: everybody, y(d) { const k = Math.min(n - 0.001, Math.max(0, (d / way.long) * n)), i = Math.floor(k); return lerp(ys[i], ys[i + 1], k - i) + (way.kind === 'rail' ? 0.014 : 0.004) } }
  }
  // What is in the air stands on piers and has an edge. No pier stands on what goes under the bridge.
  const under = (way: Way, x: number, z: number, y: number) => land.ways.some((w) => w !== way && w.kind !== 'river' && w.pts.some((p) => Math.hypot(p.x - x, p.z - z) < w.wide / 2 + 0.07 && p.y < y - 0.1))
  for (const [way, ys] of piers) way.pts.forEach((p, i) => {
    if (!p.bridge || i === way.pts.length - 1) return
    const mine = own(p.x, p.z) || land.height(p.x, p.z) <= 0, c = mine ? '#b9b4aa' : '#b3b6ab', q = way.pts[i + 1]
    kit.rod(root, c, [p.x, ys[i] - 0.03, p.z], [q.x, ys[i + 1] - 0.03, q.z], 0.028)
    if (i % 5 === 2 && ys[i] - Math.max(0, land.height(p.x, p.z)) > 0.06 && !under(way, p.x, p.z, ys[i])) kit.rod(root, c, [p.x, -0.02, p.z], [p.x, ys[i] - 0.03, p.z], 0.025)
  })
  for (const [text, lat, lon, h, turn = 0] of abroad) { const v = land.locate(lat, lon), r = h * 0.5; let y = 0; for (const a of [-3, -2, -1, 0, 1, 2, 3]) for (const b of [-1, 0, 1]) y = Math.max(y, land.floor(v.x + a * r * Math.cos((turn * Math.PI) / 180) + b * r * 0.5, v.z - a * r * Math.sin((turn * Math.PI) / 180) + b * r)); if (inside(v.x, v.z)) groundName(kit, root, text, h, [v.x, y + 0.03, v.z], turn) }
  busStops(kit, root, land)
  return lines
}

export { run, shuttle } from './traffic'
/** The way of a journey over the lines of a county, piece after piece: a line, and from where to where on it. A stop is `[lat, lon, name]`, as it is called in voyages.ts. */
export const journey = (land: { at(lat: number, lon: number): P2 }, pieces: [Line, from?: Coord, to?: Coord][], stops: [...Coord, string][] = []): Chart => ({ lane: onRails(pieces.map(([{ way, y }, a, b]) => [{ long: way.long, at: (d) => ({ ...way.at(d), y: y(d) }) }, a && land.at(...a), b && land.at(...b)]), stops.map(([a, b, name]) => [...land.at(a, b), name])), size: 1.6, far: 1.4 })
/** The place on a line that is closest to a spot, in units from its start. */
export const nearest = ({ pts, long }: Way, { x, z }: { x: number; z: number }) => { let best = 0, d = 1e9; pts.forEach((p, i) => { const e = Math.hypot(p.x - x, p.z - z); if (e < d) { d = e; best = i } }); return (best / (pts.length - 1)) * long }

/** A small station at the rails, as near to `at` as there is room, for whoever wants to go on while the right train is somewhere else. Call it straight after `dress`: then the forest and the fields leave it alone. */
export function halt(kit: Kit, root: T.Object3D, land: Land, { way }: Line, at: Coord, id: string | string[], name: string, size = 0.85) {
  const d0 = nearest(way, land.locate(...at)), spot = first(0, 400, (i) => { const [x, z] = beside(i); return land.own(x, z) && land.inside(x, z) && land.dry(x, z, 0.3) && !land.reserved(x, z, 0.25) && land.level(x, z, 0.25, 0.16) && land.homes.every((h) => Math.hypot(h.x - x, h.z - z) > 0.66) && land.ways.every((w) => w === way || w.pts.every((p) => Math.hypot(p.x - x, p.z - z) > (p.z > z ? 0.95 : 0.45) + w.wide / 2)) }) // a bridge in the south would hide it
  function beside(i: number): [x: number, z: number, turn: number] { const s = i % 2 ? 1 : -1, d = d0 + (Math.floor(i / 2) % 2 ? 1 : -1) * 0.05 * Math.ceil(i / 4), p = way.at(d), l = Math.hypot(p.dx, p.dz) || 1, off = 0.37 * size; return [p.x - (p.dz / l) * s * off, p.z + (p.dx / l) * s * off, Math.atan2(p.dz * s, -p.dx * s)] }
  const [x, z, turn] = beside(spot); land.keep(x, z, 0.3)
  return station(kit, root, id, name, [x, land.floor(x, z), z], turn, size)
}

/** How high a mesh of loose triangles is at a spot, for whoever stands on it. */
export function surface(g: T.BufferGeometry, beside: (x: number, z: number) => number) {
  const S = 0.25, tiles = new Map<number, number[]>(), p = g.getAttribute('position').array
  for (let i = 0; i < p.length; i += 9) { const xs = [p[i], p[i + 3], p[i + 6]], zs = [p[i + 2], p[i + 5], p[i + 8]]; for (let a = Math.floor(Math.min(...xs) / S); a <= Math.floor(Math.max(...xs) / S); a++) for (let b = Math.floor(Math.min(...zs) / S); b <= Math.floor(Math.max(...zs) / S); b++) { const k = a * 4096 + b, l = tiles.get(k); if (l) l.push(i); else tiles.set(k, [i]) } }
  return (x: number, z: number) => {
    for (const i of tiles.get(Math.floor(x / S) * 4096 + Math.floor(z / S)) ?? []) {
      const ax = p[i], az = p[i + 2], bx = p[i + 3] - ax, bz = p[i + 5] - az, cx = p[i + 6] - ax, cz = p[i + 8] - az, d = bx * cz - cx * bz, u = ((x - ax) * cz - cx * (z - az)) / d, v = (bx * (z - az) - (x - ax) * bz) / d
      if (u >= -0.001 && v >= -0.001 && u + v <= 1.002) return p[i + 1] + u * (p[i + 4] - p[i + 1]) + v * (p[i + 7] - p[i + 1])
    }
    return beside(x, z)
  }
}

/** The surface of a river, a road or a track: level from side to side, and never under the ground. In grey where it is not ours. */
function ribbon(kit: Kit, p: T.Object3D, { floor, own, near, height }: Land, colors: [ours: Paint, theirs: Paint], way: Way, { over = 0.02 } = {}) {
  const { pts, wide } = way, river = way.kind === 'river', n = pts.length - 1, side = (i: number, o: number): P2 => [pts[i].x - pts[i].dz * o, pts[i].z + pts[i].dx * o]
  const low = pts.map((q, i) => { const l = river ? near(q.x, q.z, 0.08) : undefined; return l || q.bridge || (river && height(q.x, q.z) <= 0) ? q.y : Math.max(q.y, ...[-1, 0, 1].map((k) => floor(...side(i, (k * wide) / 2)) + 0.008)) })
  const top = low.map((_, i) => Math.max(...low.slice(Math.max(0, i - 2), i + 3))), ys = low.map((y, i) => { const s = top.slice(Math.max(0, i - 3), i + 4); return Math.max(y, river && y < 0.04 ? y : s.reduce((a, b) => a + b, 0) / s.length) + over }), ours = pts.map((q) => own(q.x, q.z) || height(q.x, q.z) <= 0)
  for (const mine of [true, false]) {
    const pos: number[] = [], ix: number[] = []; pts.forEach((_, i) => { for (const s of [-1, 1]) { const [x, z] = side(i, (s * wide) / 2); pos.push(x, ys[i], z) } if (i < n && ours[i] === mine) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } })
    if (!ix.length) continue
    const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); kit.mesh(p, g, colors[mine ? 0 : 1])
  }
  return { ys }
}
/** Pulls what is past the rim of the island back to it. */
/** The pieces of a ring that lie on the island. A lake that leaves and comes back becomes several, each closed along the edge, with nothing hanging in the air between them. */
const clipRim = ({ out, rim }: Land) => (ring: P2[], y = 0): P2[][] => {
  // Near the edge the land slopes down to the sea (`slope` in relief.ts). A mountain lake ends where that begins, or it would stick out in the air.
  let R = rim - 0.02; while (R > rim - 1.4 && (y - 0.1) * (1 - ramp(rim - R, 0, 1.4)) > 0.05) R -= 0.05
  const on = ([x, z]: P2) => out(x, z) < R, start = ring.findIndex((p, i) => !on(p) && on(ring[(i + 1) % ring.length]))
  if (start < 0) return on(ring[0]) ? [ring] : []
  const s = area2(ring) > 0 ? 1 : -1, cut = (a: P2, b: P2): P2 => { let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (on([lerp(a[0], b[0], m), lerp(a[1], b[1], m)]) === on(a)) lo = m; else hi = m } return [lerp(a[0], b[0], hi), lerp(a[1], b[1], hi)] }
  const runs: P2[][] = []; ring.forEach((_, k) => { const a = ring[(start + k) % ring.length], b = ring[(start + k + 1) % ring.length]; if (on(a) !== on(b)) { if (on(b)) runs.push([]); runs.at(-1)!.push(cut(a, b)) } if (on(b)) runs.at(-1)!.push(b) })
  // From where one piece leaves the island, along the edge, to the first place where one comes in.
  const at = ([x, z]: P2) => Math.atan2(z, x), way = (from: P2, to: P2) => (((at(to) - at(from)) * s) % TAU + TAU) % TAU, left = new Set(runs), rings: P2[][] = []
  while (left.size) {
    const first = [...left][0], piece: P2[] = []
    for (let r: P2[] | undefined = first; r; ) {
      piece.push(...r); left.delete(r); const end: P2 = r.at(-1)!, next: P2[] = [first, ...left].reduce((m, q) => (way(end, q[0]) < way(end, m[0]) ? q : m)), arc = way(end, next[0])
      for (let a = 0.05; a < arc; a += 0.05) { const x = Math.cos(at(end) + a * s), z = Math.sin(at(end) + a * s), k = R / out(x, z); piece.push([x * k, z * k]) }
      r = next === first ? undefined : next
    }
    rings.push(piece)
  }
  return rings
}
/** Twice the signed area of a ring: tells which way round it goes. */
function area2(r: P2[]) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return a }

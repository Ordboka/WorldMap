// The last warm evening of August: the train from Stockholm comes in, the boats train for next summer, and the lake is as warm as it gets.
import * as T from 'three'
import { TAU, dice, hold, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { northSwedish } from '../../animals'
import { doll } from '../../shared'
import { cyclist } from '../../vastmanland/models'
import { apart, manners, type Mover } from '../../manners'
import { bus, train, says } from '../../vehicles'
import { BERRIES, LAKE, LANES, inland, leg, ways } from './land'
import { berryBush, berryPicker, churchBoat, coat, lakeSteamer, local, mountainCow } from './models'
import type { Stage } from './stage'

export function life({ kit, root, every, ground }: Stage) {
  const W = LAKE + 0.012, v = new T.Vector3(), w = new T.Vector3()
  // ---------- rails and roads ----------
  const rail = journey(ways.way('rail').dots), north = journey(ways.way('north').dots), day = train(kit, root, 'ic', 4, { len: 0.62, h: 0.19, w: 0.16 }), inland1 = train(kit, root, 'inland', 1, { len: 0.62, h: 0.19, w: 0.16 })
  const J = (n: string) => journey(ways.way(n as 'e45').dots), e45 = J('e45'), orsa = J('orsa'), r70 = J('r70'), alv = J('alv'), vasa = J('vasa'), ox = J('oxberg'), nus = J('nusnas'), sund = J('sund'), ryssa = J('ryssa')
  const routes = [e45, e45, e45, e45, orsa, r70, r70, alv, ox, nus, sund, ryssa, vasa], cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#8b93a8', '#e2a93a', '#2f3440', '#b8502f', '#dfe5ea', '#2f5490', '#8a2f3a', '#5f8a9a', '#c9b28a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.35); return g })
  const coaches = ([['397 Älvdalen', '397 Mora station'], ['311 Mora station', '311 Malung']] as [string, string][]).map((to) => { const g = kit.live(root); bus(kit, g, 'dala', { len: 0.5, h: 0.16, w: 0.115, y: 0.03, to }); return g })
  const drive = (g: T.Object3D, j: ReturnType<typeof journey>, s: number, lane: number, axle = 0.1) => { const L = j.long, k = ((s % (L * 2)) + L * 2) % (L * 2), back = k > L, d = back ? L * 2 - k : k; g.visible = d > 0.35 && d < L - 0.35; j.put(g, d, back ? -lane : lane, 0.004, axle); says(g, back ? 1 : 0); if (back) g.rotateY(Math.PI) }
  const bikes = [0, 1, 2, 3].map((i) => { const g = cyclist(kit, root, coat(i * 3 + 1), { cap: ['#f4f1ea', '#d8402f', '#3f78b5', '#e8b63e'][i], skirt: i === 2 ? '#3a4660' : '' }); g.scale.setScalar(0.62); return g }), tracks = [journey(leg('vasa')), sund, nus, ox]
  // ---------- on the water ----------
  const lane = (n: keyof typeof LANES) => { const c = new T.CatmullRomCurve3(LANES[n].map(([x, z]) => new T.Vector3(x, W, z)), true, 'centripetal'), long = c.getLength(); return { long, put(o: T.Object3D, s: number) { const k = (((s / long) % 1) + 1) % 1; c.getPointAt(k, o.position); c.getTangentAt(k, v); o.rotation.y = Math.atan2(-v.z, v.x) } } }
  const steam = lane('steamer'), course = lane('crew'), breeze = lane('sail'), bay = lane('north'), gustaf = lakeSteamer(kit, root), smoke = [0, 1, 2, 3].map(() => { const s = kit.live(root); kit.ball(s, '#f4f1ea', 0.08); return s }), crew = churchBoat(kit, root, 7, 1.5, ['#3f78b5', '#f4f1ea', '#3f78b5', '#e8b63e'])
  const sail = (c: string) => { const g = kit.live(root); kit.area(g, '#f7f4ea', [[-0.2, -0.055], [0.1, -0.06], [0.25, 0], [0.1, 0.06], [-0.2, 0.055]], { y: -0.02, h: 0.06 }).name = 'hull'; kit.rod(g, '#8a6a4c', [0.03, 0.03, 0], [0.03, 0.62, 0], 0.008); kit.cut(g, c, [[0.0, 0.1], [-0.22, 0.12], [0.02, 0.6]], 0.008); kit.cut(g, '#fffdf6', [[0.05, 0.1], [0.22, 0.07], [0.04, 0.5]], 0.008); const d = local(kit, g, 3, 0.32); d.position.set(-0.11, 0.0, 0.0); d.rotation.y = Math.PI / 2; return g }, sails = ['#fffdf6', '#d8402f'].map(sail)
  // ---------- the beach out on the point, and the last swim ----------
  const swim: { d: T.Object3D; a: P2; b: P2 }[] = [], shore = (x: number, z: number): P2 | null => { for (let r = 0.1; r < 1.6; r += 0.1) for (let k = 0; k < 16; k++) { const p: P2 = [x + Math.cos(k * TAU / 16) * r, z + Math.sin(k * TAU / 16) * r]; if (inland(...p) < -0.16 && swim.every(({ b }) => Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.2) && [0, 1, 2, 3, 4].every((i) => Math.hypot(p[0] - 0.9 - 0.22 * i, p[1] - 1.55 - 0.16 * (i % 2)) > 0.24)) return p } return null }
  for (let i = 0; i < 5; i++) { const x = 0.9 + 0.22 * i, z = 1.55 + 0.16 * (i % 2), s = shore(x, z); if (!s) continue; const d = doll(kit, root, '#f0c09a', { trousers: ['#d8402f', '#3f78b5', '#e8b63e', '#4f8a5a', '#c86a9a'][i], hair: ['#e2c069', '#6d4630', '#c9c5bd'][i % 3] }); d.scale.setScalar(0.4); swim.push({ d, a: [x, z], b: s }) }
  // Everybody goes straight out, so nobody swims into anybody.
  { const out = swim.map(({ b }) => b).sort((p, q) => p[0] - q[0]); swim.forEach((q, i) => (q.b = out[i])) }
  // ---------- people, and what they keep ----------
  const beats = [leg('badstu', [-0.35, -8.75], [1.5, -4.95]), leg('vasa', [0.66, -5.7], [-4.7, -4.85]), leg('bridge', [-0.4, 11.45], [3.9, 9.6]), leg('vinas')].map((l) => journey(l)), walkers = Array.from({ length: 16 }, (_, i) => local(kit, root, i * 2 + 1, 0.42)), FARMS: P2[] = [[-7.6, 11.6], [11.2, -7.4], [-10.9, 5.6]], beasts = FARMS.flatMap(([x, z], f) => [0, 1, 2].map((i) => { const g = f === 1 ? northSwedish(kit, root) : mountainCow(kit, root, i + f, 0.5); if (f === 1) g.scale.multiplyScalar(0.55); const u = x + 0.5 * Math.cos(i * 2.1), q = z + 0.42 * Math.sin(i * 2.1); g.position.set(u, ground(u, q), q); g.rotation.y = i * 2.3 + f; return { g, x: u, z: q, turn: i * 2.3 + f } }))
  // Somebody is always out after blueberries at this time of the year. Four bushes each to go round, and more further out.
  const pickers = BERRIES.map(([x, z], n) => {
    for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + n; berryBush(kit, root, x + 0.33 * Math.sin(a), ground(x + 0.33 * Math.sin(a), z + 0.33 * Math.cos(a)), z + 0.33 * Math.cos(a), 0.95, n + k); for (const [e, r] of [[0.5, 0.46], [0.9, 0.5]]) { const f = a + e + 0.5 * (dice(k, n + e) - 0.5), d = r + 0.16 * (dice(n + e, k) - 0.35), u = x + d * Math.sin(f), q = z + d * Math.cos(f); berryBush(kit, root, u, ground(u, q), q, 0.7 + 0.25 * dice(n, k + e), n + k + 1) } }
    // Whoever taps one of them means all of them.
    const p = berryPicker(kit, root, n + 4); p.g.userData.secret = 'soup'
    return { ...p, x, z, n }
  })
  const clouds = [[-10, 7.8, -12, 1], [9, 7.2, -11.5, 0.8], [1, 8.4, -14, 0.9]].map(([x, y, z, s]) => ({ g: kit.cloud(root, x, y, z, s, '#ffe9d2'), x })), cranes = Array.from({ length: 7 }, (_, i) => kit.gull(root, 0, 0, 0, 0.62, '#6f7580')), gulls = [0, 1].map((i) => kit.gull(root, 0, 0, 0, 0.5 + 0.08 * i, '#5a5f6a'))

  every(manners([
    // The line ends out on the point, so what comes in has to go out again, backwards.
    { on: day, size: [0.32, 0.09], first: true, place: (t) => { const L = rail.long, C = 0.67, run = L + C * 3 + 6, wait = 9, all = run * 2 + wait * 2, k = (t * 0.8 + 12) % all, s = k < run ? k : k < run + wait ? run : k < run * 2 + wait ? run * 2 + wait - k : 0; day.forEach((c, i) => { const d = s - 6 - i * C + (L - 0.45 - (run - 6)); c.visible = d > 0.35; rail.put(c, Math.max(0.35, d), 0, 0.034, 0.2) }) } },
    // The railcar of Inlandsbanan waits before the junction, clear of the other line, and changes ends.
    { on: inland1, size: [0.32, 0.09], first: true, place: (t) => { const END = 1.05, span = north.long - 0.35 - END, k = (t * 0.55 + 3) % (span * 2 + 5), d = END + (k < span ? span - k : Math.max(0, k - span - 3)); inland1.forEach((c) => { c.visible = d < north.long - 0.4; north.put(c, d, 0, 0.034, 0.2) }) } },
    ...[{ j: ox, v: 0.42, from: 6, lane: 0.068 }, { j: e45, v: 0.5, from: 27, lane: 0.066 }].map(({ j, v, from, lane }, i): Mover => ({ on: coaches[i], size: [0.27, 0.065], place: (t) => drive(coaches[i], j, t * v + from, lane, 0.14) })),
    ...cars.map((g, i): Mover => ({ on: g, size: [0.11, 0.05], place: (t) => drive(g, routes[i], t * (i < 8 ? 0.7 : 0.42) + i * 7.9 + (i % 2) * routes[i].long, 0.066) })),
    ...bikes.map((g, i): Mover => ({ on: g, size: [0.11, 0.04], place: (t) => drive(g, tracks[i], t * 0.36 + i * 5.3 + 2, 0.062, 0.06) })),
    ...walkers.map((d, i): Mover => ({ on: d, size: [0.045, 0.045], place: (t) => { const b = beats[i % 4], L = b.long - 0.4, k = (t * 0.16 + dice(i, 4) * L * 2) % (L * 2), back = k > L, s = 0.2 + (back ? L * 2 - k : k), q = back ? -1 : 1; b.at(s - 0.04, v); b.at(s + 0.04, w); const dx = (w.x - v.x) * q, dz = (w.z - v.z) * q, l = Math.hypot(dx, dz) || 1, o = 0.15; d.position.set(v.x - (dz / l) * o, v.y + 0.006 + 0.01 * Math.abs(Math.sin(t * 6 + i)), v.z + (dx / l) * o); d.rotation.y = Math.atan2(dx, dz) } })),
  ]))
  every((t) => {
    bikes.forEach((g, i) => g.pedal(t * 7 + i))
    steam.put(gustaf, t * 0.32); gustaf.position.y = W + 0.004 * Math.sin(t * 1.3); smoke.forEach((s, i) => { const u = (t * 0.22 + i / 4) % 1, a = gustaf.rotation.y; s.visible = true; s.scale.setScalar(0.4 + 1.1 * u * (1 - u) * 2); s.position.set(gustaf.position.x + 0.03 * Math.cos(a) - 0.5 * u * Math.cos(a), W + 0.45 + 0.45 * u, gustaf.position.z - 0.03 * Math.sin(a) + 0.5 * u * Math.sin(a)); if (u > 0.94) s.scale.setScalar(0.4 * (1 - u) / 0.06 + 0.01) })
    course.put(crew, t * 0.42 + 3); crew.row(t * 4.6); breeze.put(sails[0], t * 0.16); bay.put(sails[1], t * 0.17 + 2); sails.forEach((s, i) => { s.rotation.x = 0.13 + 0.05 * Math.sin(t * 0.9 + i) })
    const at = apart(swim.map(({ a, b }, i): P2 => { const k = (t * 0.07 + i * 0.21) % 1, out = ramp(k, 0.1, 0.35) * (1 - ramp(k, 0.75, 0.95)); return [lerp(a[0], b[0], out), lerp(a[1], b[1], out)] }), 0.15, [0, 0], [20, 20])
    swim.forEach(({ d, a, b }, i) => { const k = (t * 0.07 + i * 0.21) % 1, [x, z] = at[i], wet = inland(x, z) < 0.02; d.position.set(x, wet ? W - 0.13 + 0.012 * Math.sin(t * 3 + i) : Math.max(ground(x, z), W - 0.1), z); d.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + (k > 0.5 && k < 0.97 ? Math.PI : 0) })
    beasts.forEach(({ g, turn }, i) => (g.rotation.y = turn + 0.3 * Math.sin(t * 0.15 + i * 2)))
    // Bend down, seven handfuls into the bucket, up again, and on to the next bush.
    pickers.forEach(({ g, pose, x, z, n }) => {
      const LONG = 12, all = t + n * 7.3, k = Math.floor(all / LONG), s = all % LONG, go = ramp(s, 10.1, 11.3), a = k * TAU / 4 + n, b = a + TAU / 4, along = a + TAU * 3 / 8, u = part(s, 1, 8.7) * 7
      const px = x + 0.145 * lerp(Math.sin(a), Math.sin(b), go), pz = z + 0.145 * lerp(Math.cos(a), Math.cos(b), go), walk = go > 0 && go < 1 ? 1 : 0
      g.position.set(px, ground(px, pz) + 0.006 * walk * Math.abs(Math.sin(t * 9)), pz); g.rotation.y = lerp(lerp(a, along, ramp(s, 9.5, 10.1)), b, ramp(s, 11.3, 11.9)); pose(hold(s, 0.1, 0.8, 9, 9.6), u < 7 ? u : 0, walk * Math.sin(t * 9))
    })
    // The cranes are leaving already.
    { const k = (t * 0.035) % 1, x = lerp(-15, 15, k), z = lerp(-9, 6, k), a = Math.atan2(-15, 30); cranes.forEach((g, i) => { const n = Math.ceil(i / 2), e = i % 2 ? 1 : -1, u = -n * 0.42, q = e * n * 0.3; g.visible = k > 0.03 && k < 0.97; g.position.set(x + u * Math.cos(a) + q * Math.sin(a), 5.4 + 0.08 * Math.sin(t + i), z - u * Math.sin(a) + q * Math.cos(a)); g.rotation.y = a - Math.PI / 2 + Math.PI; g.flap(t * 3.4 + i * 0.7) }) }
    clouds.forEach(({ g, x }, i) => (g.position.x = x + 0.7 * Math.sin(t * 0.05 + i * 3))); gulls.forEach((g, i) => { const a = t * 0.3 + i * 2.6; g.position.set(9.5 + 1.6 * Math.cos(a), 2 + 0.3 * i, 9.4 + 1.2 * Math.sin(a)); g.rotation.y = -a - Math.PI / 2; g.flap(t * 7 + i) })
    void part
  })
}

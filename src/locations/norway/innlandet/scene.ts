import * as T from 'three'
import { defineScene } from '@/core/types'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { onRails, type Rail } from '@/engine/lane'
import * as vehicles from '@/locations/norway/vehicles'
import { RIM, autumn, ground, ribbon, type Way } from './ground'
import place from './location'
import { attic, elk } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

interface Line { w: Way; /** The top of the rails. */ y(d: number): number }

export default defineScene(place, {
  // From the south, as you come from Oslo: the lakes first, then forest, then the mountains at the back.
  view: { yaw: -8, pitch: 47, distance: 59, target: [0.8, 0, 1.5], portrait: { yaw: -8, pitch: 54, distance: 74, target: [0, 0, -1] } },
  sky: { day: ['#6fa9d2', '#f3e6cc'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), { at, height, own, floor } = land
    kit.island(root, { r: RIM, top: '#aeb5a2', soil: '#8a6b4c', rock: '#77706c' }) // no sea anywhere: forest and earth right down to the rock
    land.cover(land.build(kit, root, (m, steep, wobble, x, z) => land.rock(x, z) ? (wobble > 0.6 ? '#7a7874' : wobble > 0.25 ? '#8c8983' : '#6b6966') : autumn(m, steep, wobble, own(x, z), x, z), 0.2).geometry)
    land.draw(kit, root, { color: '#fff3d6', inside: (x, z) => land.inside(x, z) && land.clear(x, z) > 0.05 })
    locate(land.locate); beyond(land)

    // ---------- lakes and rivers ----------
    const lake = kit.water('#23699a', '#7fc4d8')
    for (const { ring, y } of land.lakes) {
      const wide = ring.map(([x, z], i): P2 => { const [a, b] = [ring.at(i - 1)!, ring[(i + 1) % ring.length]], dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz) || 1, s = area2(ring) > 0 ? 1 : -1; return [x + (s * dz * 0.09) / d, z - (s * dx * 0.09) / d] })
      kit.area(root, lake, wide, { y: y - 0.02, h: 0.02, soft: false })
    }
    const flow = kit.water('#2f7fae', '#8fd0de')
    for (const w of Object.values(land.ways)) if (!w.rail) ribbon(kit, root, [flow, '#93abb4'], w)
    /** Sleepers on gravel, and two rails. */
    const track = (w: Way) => {
      const { ys } = ribbon(kit, root, ['#8b8078', '#a5a698'], w, { over: 0.03 }), n = w.pts.length - 1, tie: number[] = [], rail: number[] = [], ink = '#5a4a40'
      w.pts.forEach((q, i) => { if (!own(q.x, q.z) || i === n) return; const p = w.pts[i + 1], y = ys[i], at = (o: number, a: number, up: number) => [lerp(q.x, p.x, a) - q.dz * o, lerp(y, ys[i + 1], a) + up, lerp(q.z, p.z, a) + q.dx * o], quad = (to: number[], o0: number, o1: number, a0: number, a1: number, up: number) => { const [A, B, C, D] = [at(o0, a0, up), at(o1, a0, up), at(o0, a1, up), at(o1, a1, up)]; to.push(...A, ...B, ...C, ...B, ...D, ...C) }; quad(tie, -0.055, 0.055, 0.3, 0.7, 0.006); for (const s of [-1, 1]) quad(rail, s * 0.032 - 0.007, s * 0.032 + 0.007, 0, 1, 0.013) })
      for (const [pos, c] of [[tie, ink], [rail, '#4c4650']] as const) { const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, c) }
      return { w, y: (d: number) => { const k = Math.min(n - 0.001, Math.max(0, (d / w.long) * n)), i = Math.floor(k); return lerp(ys[i], ys[i + 1], k - i) + 0.014 } }
    }
    const roros = track(land.ways.roros), dovre = track(land.ways.dovre), rauma = track(land.ways.rauma), border = track(land.ways.kongsvinger)
    { // The rails are only there in the county, so the trains come and go at its border.
      const on = ({ w, y }: Line): Rail => { const mine = w.pts.flatMap((p, i) => (own(p.x, p.z) ? [(i / (w.pts.length - 1)) * w.long] : [])), from = mine[0]; return { long: mine.at(-1)! - from, at: (d) => { const { x, z } = w.at(from + d); return { x, y: y(from + d), z } } } }, hamar: [number, number, string] = [5.23, 6.84, 'Hamar']; waters('dovre', { lane: onRails([[on(dovre)]], [hamar, [0.8, 2.02, 'Lillehammer'], [-8.6, -12.1, 'Dombås']]), size: 1.6, far: 1.4 }); waters('roros', { lane: onRails([[on(dovre), undefined, [4.66, 5.8]], [on(dovre), [4.66, 5.8], [5.23, 6.84]], [on(roros)]], [hamar, hamar, [8.76, 5.51, 'Elverum']]), size: 1.6, far: 1.4 }); waters('rauma', { lane: onRails([[on(rauma)]], [[-8.5, -12, 'Dombås']]), size: 1.6, far: 1.4 }); waters('stockholm', { lane: onRails([[on(border)]], [[12.9, 17.12, 'Kongsvinger']]), size: 1.6, far: 1.4 }) }

    // ---------- forest, farms and villages ----------
    const barns = ['#a8402f', '#f2ead8', '#a8402f', '#e6c36a', '#f2ead8', '#b34a35', '#9fb3a6'], firm = land.homes.filter((h) => [0, 1, 2, 3, 4, 5, 6, 7].every((k) => floor(h.x + 0.22 * Math.cos(k * 0.785), h.z + 0.22 * Math.sin(k * 0.785)) > h.y - 0.14)), taken: P2[] = firm.map(({ x, z }) => [x, z])
    for (const h of firm) { const low = Math.min(...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => floor(h.x + 0.12 * a * Math.cos(h.turn) + 0.16 * b * Math.sin(h.turn), h.z - 0.12 * a * Math.sin(h.turn) + 0.16 * b * Math.cos(h.turn)))); if (low < h.y - 0.03) kit.box(root, '#8d8678', 0.25, h.y - low + 0.02, 0.33, h.x, low - 0.03, h.z).rotation.y = h.turn }
    for (const h of firm) kit.house(root, barns[h.i % 7], h.x, h.z, { w: 0.24, d: 0.32, h: 0.2, y: h.y - 0.02, turn: h.turn, chimney: false, roof: ['#4d4a50', '#7a4438', '#5b5f66'][h.i % 3] })
    const free = known((x: number, z: number, r: number) => taken.every(([a, b]) => (x - a) ** 2 + (z - b) ** 2 > (0.27 + r) ** 2) && !land.reserved(x, z, r) && land.clear(x, z) > r + 0.03 && land.dry(x, z, r) && land.inside(x, z))
    // Kongsvinger: the trains from Oslo turn here, and the ones to Stockholm go on.
    const halt = border.w.pts.reduce((m, p, i, all) => (Math.abs(p.x - 12.9) < Math.abs(all[m].x - 12.9) ? i : m), 0) * (border.w.long / (border.w.pts.length - 1))
    { const p = border.w.at(halt), x = p.x + 0.3 * p.dz, z = p.z - 0.3 * p.dx; vehicles.station(kit, root, 'stockholm', 'KONGSVINGER', [x, border.y(halt) - 0.01, z], -Math.atan2(p.dz, p.dx), 0.9); for (const a of [-0.3, 0, 0.3]) taken.push([x + a, z]) }
    // Her house at Gran, below the Sister Churches. The gable with the attic looks north, away from Oslo.
    const { x: gx, z: gz } = land.spot('gran')
    const grown = new Map<string, P2[]>(), wood = (x: number, z: number) => [-1, 0, 1].flatMap((a) => [-1, 0, 1].flatMap((b) => grown.get(`${Math.floor(x * 2) + a},${Math.floor(z * 2) + b}`) ?? []))
    const open = (x: number, z: number, r: number) => free(x, z, r) && wood(x, z).every(([a, b]) => Math.hypot(x - a, z - b) > r + 0.13)
    const clearing = (x: number, z: number, r: number, slope = 0.14): P2 => { for (let i = 0; i < 1500; i++) { const d = 0.07 * Math.sqrt(i), u = x + d * Math.cos(i * 2.4), v = z + d * Math.sin(i * 2.4); if (open(u, v, r) && land.level(u, v, r, slope)) { taken.push([u, v]); return [u, v] } } return [x, z] }
    // Timber along the forest roads. The trees come afterwards, or there would be no room for it.
    for (const [a, b] of [[60.95, 11.75], [61.05, 11.9], [60.55, 12.25], [61.45, 11.6], [60.4, 12.3], [61.75, 11.3]] as const) { const [x, z] = clearing(...at(a, b), 0.36); const g = kit.group(root, x, Math.max(floor(x, z), floor(x - 0.15, z), floor(x + 0.15, z)) - 0.02, z); g.rotation.y = a * 9; for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) kit.rod(g, i % 2 ? '#a87848' : '#94683f', [-0.24, 0.05 + r * 0.075, (i - (3 - r) / 2) * 0.09], [0.24, 0.05 + r * 0.075, (i - (3 - r) / 2) * 0.09], 0.044) }
    // Somebody is at home in the big forest: smoke from a cabin with grass on the roof, and from a fire in front of a lean-to.
    const lodging = (a: number, b: number, turn: number) => { const [x, z] = clearing(...at(a, b), 0.3, 0.06), R = [-0.17, 0, 0.17], ys = R.flatMap((u) => R.map((v) => floor(x + u, z + v))), g = kit.group(root, x, Math.max(...ys) - 0.01, z); g.rotation.y = turn; kit.disk(g, '#8d8678', 0.23, Math.max(...ys) - Math.min(...ys) + 0.03, 0, -(Math.max(...ys) - Math.min(...ys)) - 0.03, 0, 0.23, 12); return g }
    const cabin = lodging(60.93, 12.08, 0.35), camp = lodging(61.45, 11.9, 0.2), fire = kit.live(camp, 0, 0.02, 0.1)
    { const g = kit.group(cabin); g.scale.setScalar(0.36); kit.house(g, '#7a5236', 0, 0, { w: 0.8, d: 0.9, h: 0.46, roof: '#7d9450', trim: '#e9d9b4' }) }
    for (const q of [-1, 1]) { kit.rod(camp, '#6b4a35', [q * 0.15, 0, -0.04], [q * 0.15, 0.2, -0.04], 0.012); kit.rod(camp, '#6b4a35', [q * 0.15, 0.2, -0.04], [q * 0.15, 0, -0.2], 0.012) }
    { const roof = kit.box(camp, '#8a6a45', 0.36, 0.02, 0.28, 0, 0.1, -0.12); roof.rotation.x = -0.9 }
    for (let i = 0; i < 7; i++) kit.ball(camp, '#8c8983', 0.02, 0.065 * Math.cos(i * 0.9), 0.01, 0.1 + 0.065 * Math.sin(i * 0.9))
    for (const q of [0, 1, 2]) kit.rod(camp, '#5a3f2c', [0.05 * Math.cos(q * 2.1), 0.01, 0.1 + 0.05 * Math.sin(q * 2.1)], [0, 0.06, 0.1], 0.01)
    kit.cone(fire, kit.lit('#ff8a2a'), 0.04, 0.12, 0, 0, 0, 7); kit.cone(fire, kit.lit('#ffe07a'), 0.022, 0.07, 0, 0, 0.022, 7); kit.halo(fire, '#ffb04d', 0.7, 0, 0.06, 0)
    // The forest: more than half of the county, and thickest in the east.
    let trees = 0
    for (let i = 0; i < 16000 && trees < 1350; i++) {
      const x = (dice(i, 3) - 0.5) * 2 * RIM, z = (dice(i, 8) - 0.5) * 2 * RIM; if (!land.inside(x, z)) continue
      const m = land.metres(x, z), wild = 0.34 + 0.6 * ramp(x, -4, 5) + 0.15 * Math.sin(x * 1.3) * Math.sin(z * 1.1)
      if (m < 150 && dice(i, 5) > 0.35 || m > 880 || dice(i, 1) > wild || !own(x, z) || !land.level(x, z, 0.12, 0.3) || !wood(x, z).every(([a, b]) => Math.hypot(x - a, z - b) > 0.27) || !free(x, z, 0.21)) continue
      const h = 0.38 + 0.22 * dice(i, 2)
      if (m > 720 || dice(i, 6) > 0.86) kit.tree(root, x, z, h * 0.85, floor(x, z) - 0.02, ['#e0b03c', '#d99a34', '#e8c04a'][i % 3]); else kit.spruce(root, x, z, h, floor(x, z) - 0.02, { color: ['#2f6148', '#2a5641', '#38694c'][i % 3] })
      trees++; const k = `${Math.floor(x * 2)},${Math.floor(z * 2)}`; grown.set(k, [...(grown.get(k) ?? []), [x, z]])
    }
    // Straw in round bales on the stubble.
    firm.slice(0, 34).forEach(({ x, z }, i) => { for (let k = 0; k < 2; k++) { const u = x + 0.42 * Math.cos(i * 2 + k), v = z + 0.42 * Math.sin(i * 2 + k); if (open(u, v, 0.06) && own(u, v)) kit.disk(root, '#f0ead6', 0.055, 0.09, u, floor(u, v) + 0.05, v - 0.045, 0.055, 10).rotation.x = Math.PI / 2 } })

    // Somebody at Gran is painting the room under her roof. Nobody counts her.
    { const SIZE = 0.47, floor = Math.max(...[-0.2, 0, 0.2].flatMap((a) => [-0.2, 0, 0.2].map((b) => height(gx + a, gz + b)))) - 0.01, low = Math.min(...[-0.2, 0.2].flatMap((a) => [-0.3, 0.2].map((b) => height(gx + a, gz + b)))), g = kit.group(root, gx, floor, gz); g.rotation.y = Math.PI + 0.3; g.scale.setScalar(SIZE); every(attic(kit, g, (floor - low) / SIZE + 0.05)) }

    // ---------- trains, on their real lines ----------
    const train = (name: vehicles.Rail, n: number, to?: vehicles.To) => Array.from({ length: n }, (_, i) => vehicles.railcar(kit, kit.live(root), name, { len: 0.44, h: 0.17, w: 0.16, nose: i ? (i === n - 1 ? -1 : 0) : 1, to }))
    /** Puts the cars on the line, the first at `d` units from the start. */
    const run = (cars: T.Object3D[], { w, y }: Line, d: number, back = false, gap = 0.48) => cars.forEach((c, i) => {
      const s = Math.min(w.long - 0.2, Math.max(0.2, d + (back ? 1 : -1) * i * gap)), a = w.at(s + 0.15), b = w.at(s - 0.15), ya = y(s + 0.15), yb = y(s - 0.15), q = back ? -1 : 1
      c.position.set((a.x + b.x) / 2, (ya + yb) / 2, (a.z + b.z) / 2); c.rotation.set(0, Math.atan2(-(a.z - b.z) * q, (a.x - b.x) * q), Math.atan2((ya - yb) * q, 0.3), 'YXZ')
    })
    const south = train('roros', 3), north = train('dovre', 4), local = train('vy', 3, ['R14 Kongsvinger', 'R14 Asker']), far = train('sj3000', 4)
    /** From one end of the county to the other, a wait at the end, and back. The train stays where it is when it turns: the last car becomes the first. */
    const shuttle = (cars: T.Object3D[], line: Line, t: number, speed: number, [from, to]: [number, number]) => { const long = to - from, k = (t * speed) % (2 * long + 4), back = k > long + 2; run(cars, line, back ? to - (cars.length - 1) * 0.48 - Math.min(long, k - long - 2) : from + Math.min(long, k), back) }

    /** At Kongsvinger: a local train comes from Oslo and goes back, then one to Stockholm, then one from there. One track, so never two at a time. Their middles stop at the platform. */
    const east = (t: number) => {
      const SPEED = 0.8, IN = 1, OUT = border.w.long - 0.4, k = t % 76, mid = (cars: T.Object3D[]) => ((cars.length - 1) * 0.48) / 2, show = (cars: T.Object3D[], on: boolean) => { for (const c of cars) c.visible = on }
      /** From `a` by way of the platform to `b`, for its middle, in this many seconds after it set out. */
      const trip = (cars: T.Object3D[], s: number, wait: number, a: number, b: number) => { const d1 = Math.abs(halt - a) / SPEED, at = s < d1 ? lerp(a, halt, 1 - (1 - s / d1) ** 1.25) : s < d1 + wait ? halt : lerp(halt, b, Math.min(1, ((s - d1 - wait) * SPEED) / Math.abs(b - halt)) ** 1.25), turned = (s < d1 + wait ? halt - a : b - halt) < 0; show(cars, s > 0 && s < d1 + wait + Math.abs(b - halt) / SPEED); run(cars, border, at + (turned ? -1 : 1) * mid(cars), turned) }
      if (k < 32) { show(far, false); trip(local, k, 8, IN + 1, IN) } else { show(local, false); trip(far, k < 54 ? k - 32 : k - 54, 3, k < 54 ? IN + 1 : OUT - 1, k < 54 ? OUT : IN) }
    }

    // ---------- life ----------
    // The paddle steamer goes round where the lake is widest, off Hamar. Everywhere else it is narrower than she needs to turn.
    const steamer = kit.live(root), round = new T.CatmullRomCurve3([[4.25, 7.62], [4.6, 7.45], [4.95, 7.42], [5.08, 7.75], [5.1, 8.2], [5.2, 8.6], [5.1, 8.82], [4.9, 8.6], [4.75, 8.25], [4.5, 7.95], [4.25, 7.82]].map(([x, z]) => new T.Vector3(x, land.lakes[0].y + 0.02, z)), true), clouds = [[-14, 7.5, -13, 1.5], [9, 7, -17, 1.2], [18, 6.5, 6, 1.1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s)), smokes = [cabin.localToWorld(new T.Vector3(0.065, 0.36, -0.065)), camp.localToWorld(new T.Vector3(0, 0.16, 0.1))].flatMap((p) => [0, 1, 2].map((i) => { const s = kit.live(root); kit.ball(s, '#eef0f0', 0.1); return { s, p, i } }))
    steamer.scale.setScalar(0.8); kit.box(steamer, '#f6f2e8', 0.62, 0.09, 0.16, 0, 0, 0); kit.box(steamer, '#ffffff', 0.34, 0.08, 0.13, -0.02, 0.09, 0); kit.disk(steamer, '#efe3c2', 0.03, 0.17, 0.04, 0.17, 0); kit.disk(steamer, '#22242e', 0.032, 0.05, 0.04, 0.33, 0); for (const s of [-1, 1]) kit.disk(steamer, '#f2c94c', 0.085, 0.03, 0, 0.07, s * 0.09 - 0.015, 0.085, 12).rotation.x = Math.PI / 2
    // Elk in the forest and on the edge of the fields. They have all day.
    const herd = [[61.02, 11.65, 0.5], [60.98, 11.67, 0.38], [61.6, 11.75, 0.52], [60.52, 11.75, 0.48], [61.85, 11.5, 0.45], [61.18, 10.95, 0.45]].map(([a, b, size], i) => { const [x, z] = clearing(...at(a, b), 0.3), e = elk(kit, root, { size, bull: i % 2 === 0 }); e.g.position.set(x, floor(x, z), z); e.g.rotation.y = i * 1.9; return e })
    const cranes = kit.live(root), wings = Array.from({ length: 9 }, (_, i) => { const r = Math.ceil(i / 2), b = kit.gull(cranes, -r * 0.42, 0, (i % 2 ? 1 : -1) * r * 0.32, 0.8, '#8d949c'); return b })
    every((t) => {
      shuttle(south, roros, t + 20, 0.5, [2.1, roros.w.long - 0.4]); shuttle(north, dovre, t + 14, 0.75, [2, dovre.w.long - 0.4]); east(t)
      const k = (t * 0.035) % 1, d = round.getTangentAt(k); steamer.visible = !land.winter(); round.getPointAt(k, steamer.position); steamer.rotation.y = Math.atan2(-d.z, d.x)
      herd.forEach((e, i) => { const eat = Math.sin(t * 0.35 + i * 2); e.head.rotation.z = eat > 0 ? -1.05 * ramp(eat, 0, 0.35) + 0.05 * Math.sin(t * 5) * ramp(eat, 0.3, 0.5) : 0.1 * Math.sin(t * 0.7 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
      smokes.forEach(({ s, p, i }) => { const m = (t * 0.22 + i / 3) % 1; s.position.set(p.x + m * 0.3, p.y + m * 1.1, p.z); s.scale.setScalar(0.25 + m * 1.45 * (1 - 0.6 * m)) }); fire.scale.set(1, 1 + 0.18 * Math.sin(t * 9) + 0.1 * Math.sin(t * 14.3), 1)
      const f = ((t * 0.011) % 1) * 1.3 - 0.15; cranes.position.set(lerp(16, -10, f), 5.2, lerp(-24, 24, f)); cranes.rotation.y = -Math.atan2(48, -26); wings.forEach((w, i) => w.flap(t * 5 + i * 0.6)) // cranes on their way south
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world, { run, line: roros, hush: (on) => { for (const c of south) c.visible = !on } })
    secrets(world)
  },
})
/** Twice the signed area of a ring: tells which way round it goes. */
function area2(r: P2[]) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return a }

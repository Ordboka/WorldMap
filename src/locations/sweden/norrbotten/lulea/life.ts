// What goes on without anybody asking: trains, buses, boats, a plane, and people who do not go to bed.
import * as T from 'three'
import { TAU, dice, lerp, part, ramp, smooth } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { smoke } from '@/locations/norway/finnmark/shared'
import { drive, type Lane, type Road } from '@/locations/norway/finnmark/alta/ways'
import { doll, flag, limb, maypole } from '../../shared'
import { manners } from '../../manners'
import { bound, bus, train } from '../../vehicles'
import { G, TURNS, spots, type Land } from './land'
import { airliner } from '@/locations/norway/air'

export type Roads = Record<'e4' | 'r97' | 'link' | 'south' | 'hertso' | 'east' | 'gammel' | 'porson' | 'kallax' | 'air' | 'rail', Road>
export function life({ kit, root, every, night }: World3D, land: Land, roads: Roads) {
  const { net, height, under } = land, on = (r: Road, x: number, z: number) => net.along(r, [x, z])
  // ---------- the road ----------
  const { r97, link, south, hertso, east, gammel, e4, kallax, porson } = roads
  const S = { link: on(south, 1.4, 3.53), hertso: on(south, 7.45, 3.85), kallax: on(south, -6.65, 3.3) }, H = { south: on(hertso, 7.48, 3.83), porson: on(hertso, 4.6, -2.0) }, r97In = on(r97, -0.85, -2.75), gIn = on(r97, -7.4, -5.45)
  const lanes: Lane[] = [
    net.lane([r97, 0, 1], [link, 0, 1], [south, S.link, 0]), net.lane([south, 0, S.link], [link, 1, 0], [r97, 1, 0]), net.lane([e4, 0, 1]), net.lane([e4, 1, 0]), net.lane([kallax, 1, 0], [south, S.kallax, 1], [east, 0, 1], TURNS.east), net.lane([east, 1, 0], [south, 1, S.kallax], [kallax, 0, 1]),
    // The town bus: from the gate of the steelworks round to Gammelstad and back.
    net.lane([hertso, 1, 0], [r97, r97In, gIn], [gammel, 0, 1], [r97, r97In, 1], [link, 0, 1], [south, S.link, S.hertso], [hertso, H.south, 1]), net.lane([porson, 0, 1], [hertso, H.porson, 1], TURNS.works),
  ]
  const paints = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#2f3440', '#e2a93a', '#b9c2c9'], riders: { g: T.Object3D; l: Lane; v: number; s: number }[] = []
  const put = (g: T.Object3D, l: number, v: number, k: number) => riders.push({ g, l: lanes[l], v, s: k * lanes[l].at(-1)!.s })
  ;[[0, 0.1], [0, 0.62], [1, 0.3], [1, 0.82], [2, 0.15], [2, 0.5], [2, 0.85], [3, 0.05], [3, 0.4], [3, 0.72], [4, 0.2], [4, 0.7], [5, 0.35], [5, 0.85]].forEach(([l, k], i) => { const c = kit.car(root, paints[i % 7]); c.name = 'vehicle car'; c.scale.setScalar(0.42); put(c, l, 0.62, k) })
  // Luleå's own buses are red.
  for (const [l, k] of [[6, 0.03], [6, 0.36], [6, 0.7]]) { const b = kit.live(root); bus(kit, b, 'lulea', { len: 0.42, h: 0.15, w: 0.105, y: 0.03, to: ['1 Sunderby sjukhus', '1 Kråkörvägen'] }); b.name = 'vehicle bus'; put(b, l, 0.62, k) }
  const ends = (s: number, long: number) => ramp(Math.min(s, long - s), 0, 0.35)

  // ---------- the railway: to the station from the north, and ore to the ships ----------
  const rail = roads.rail, line: Lane = []; { let s = 0; rail.pts.forEach((p, i) => { const q = rail.pts[i - 1]; if (q) s += Math.hypot(p.x - q.x, p.z - q.z); line.push({ x: p.x, y: p.y + 0.012, z: p.z, s }) }) }
  const long = line.at(-1)!.s, station = line.reduce((a, b) => (Math.hypot(b.x - 3.55, b.z - 1.2) < Math.hypot(a.x - 3.55, a.z - 1.2) ? b : a)).s
  for (const s of [-1, 1]) for (let i = 0; i < line.length - 1; i += 6) { const p = rail.pts[i], q = rail.pts[Math.min(line.length - 1, i + 6)], w = s * 0.036; kit.rod(root, '#6b6a70', [p.x - p.dz * w, p.y + 0.008, p.z + p.dx * w], [q.x - q.dz * w, q.y + 0.008, q.z + q.dx * w], 0.006) }
  const blue = train(kit, root, 'norrtag', 3, { to: ['Luleå C', 'Kiruna'] }), ore = Array.from({ length: 9 }, (_, i) => { const g = kit.live(root); g.name = 'vehicle ore'; if (!i) { kit.box(g, '#3c4350', 0.44, 0.15, 0.13, 0, 0.045, 0); kit.box(g, '#f0c92e', 0.445, 0.03, 0.135, 0, 0.06, 0); for (const s of [-1, 1]) kit.box(g, '#cfe0ea', 0.02, 0.05, 0.1, s * 0.215, 0.125, 0) } else { kit.box(g, '#2f3138', 0.36, 0.09, 0.12, 0, 0.05, 0); kit.box(g, '#5d4a48', 0.32, 0.025, 0.09, 0, 0.13, 0) } return g })
  const roll = (cars: T.Object3D[], head: number, gap: number, flip = false) => cars.forEach((g, i) => { const s = head - i * gap; g.visible = s > 0.12 && s < long - 0.02; if (g.visible) { drive(g, line, s); g.scale.setScalar(Math.max(0.001, ramp(s, 0.1, 0.4))); if (flip) g.rotateY(Math.PI) } })
  // One line for both, so they take turns: 60 seconds each, in and out again.
  const trains = (t: number) => {
    const k = t % 120, go = (a: number, b: number, c: number, d: number, to: number) => { const q = k < c ? smooth(part(k, a, b)) : 1 - smooth(part(k, c, d)); return lerp(-0.2, to, q) }
    roll(blue, go(0, 24, 32, 56, station + 0.9), 0.46); roll(ore, go(58, 88, 92, 119, long - 0.35), 0.42)
  }
  // Who comes to a level crossing waits for them, and in a queue everybody keeps their distance.
  every(manners([
    { on: [...blue, ...ore], size: [0.23, 0.09], first: true, place: trains },
    ...riders.map(({ g, l, v, s }) => { const car = g.name.endsWith('car'); return { on: g, size: (car ? [0.12, 0.055] : [0.23, 0.066]) as [number, number], place: (t: number) => { const long = l.at(-1)!.s, q = (s + t * v) % long; drive(g, l, q); if (!car) bound(g, -1, -0.5); g.scale.setScalar(Math.max(0.001, (car ? 0.42 : 1) * ends(q, long))); if (car) g.scale.z *= 0.84 } } }),
  ]))
  // The station.
  { const x = 3.95, z = 1.05, [y, low] = under(x, z, 0.3, 0.62, -0.28); kit.box(root, '#a59f92', 0.3, y - low + 0.05, 0.64, x, low - 0.04, z).rotation.y = -0.28; kit.house(root, '#e3b46a', x, z, { w: 0.3, d: 0.66, h: 0.26, y, turn: -0.28, roof: '#6a4a42', trim: '#fff8ec', pitch: 0.45, floors: 1 }) }

  // ---------- the steelworks: it never sleeps either ----------
  {
    const [x0, z0] = spots.works, g = kit.group(root, x0, G, z0), rust = '#8a5f4c', steel = '#6f7a86'; const b = (c: string, w: number, h: number, d: number, x: number, z: number, y = 0) => kit.box(g, c, w, h, d, x, y, z)
    b('#8f9aa5', 1.35, 0.42, 0.46, 0.45, 0.62); b('#7d8894', 1.36, 0.05, 0.3, 0.45, 0.62, 0.42); b('#a3adb5', 0.7, 0.5, 0.4, 0.95, 0.02); b('#b07a5a', 0.5, 0.3, 0.34, -0.75, 0.75)
    // The blast furnace, with its stoves and the belt that feeds it.
    kit.lathe(g, rust, [[0.16, 0], [0.18, 0.2], [0.22, 0.42], [0.13, 0.85], [0.1, 0.9], [0.1, 1.0]], -0.05, 0, 0.05, 16); for (let i = 0; i < 3; i++) { kit.disk(g, '#9a7462', 0.09, 0.72, 0.32 + i * 0.001, 0, -0.32 + i * 0.22, 0.09, 14); kit.ball(g, '#9a7462', 0.09, 0.32, 0.72, -0.32 + i * 0.22) } for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) kit.rod(g, steel, [-0.05 + x * 0.24, 0, 0.05 + z * 0.24], [-0.05 + x * 0.15, 1.05, 0.05 + z * 0.15], 0.016); for (const y of [0.35, 0.7, 1.05]) kit.box(g, steel, 0.42 - y * 0.12, 0.018, 0.42 - y * 0.12, -0.05, y, 0.05); kit.tube(g, '#7a6a62', [[-0.05, 1.0, 0.05], [-0.05, 1.22, 0.05], [0.2, 1.2, -0.2], [0.42, 0.5, -0.6]], 0.03)
    kit.rod(g, steel, [-0.95, 0.12, -0.35], [-0.16, 1.0, 0.0], 0.035); kit.rod(g, steel, [-0.6, 0, -0.2], [-0.6, 0.45, -0.2], 0.014); for (const [x, z, r] of [[-0.95, -0.12, 0.26], [-0.45, -1.02, 0.2], [0.75, -0.62, 0.24]]) kit.cone(g, x < 0 ? '#4a4038' : '#33343c', r, r * 0.7, x, 0, z, 14)
    kit.disk(g, '#c9c2b4', 0.06, 1.35, 0.85, 0, -0.35, 0.042, 12); kit.box(g, '#c8372d', 0.1, 0.05, 0.1, 0.85, 1.2, -0.35); smoke(kit, root, every, x0 + 0.85, G + 1.38, z0 - 0.35, 4, 1.1, '#f6ead8'); kit.halo(g, '#ff8a3a', 1.6, -0.05, 0.3, 0.2, { strength: 0.6 })
    const glow = kit.live(g, -0.05, 0.05, 0.27); kit.box(glow, kit.lit('#ff9a3a'), 0.07, 0.05, 0.05)
    every((t) => glow.scale.setScalar(0.8 + 0.25 * Math.sin(t * 2.3) * Math.sin(t * 0.7)))
  }
  // ---------- hockey, the ski slope that waits, the airport ----------
  { const [x, z] = spots.arena; kit.disk(root, '#c9cdd0', 0.42, 0.26, x, G, z, 0.42, 24).scale.x = 1.15; kit.disk(root, '#c8302a', 0.425, 0.05, x, G + 0.16, z, 0.425, 24).scale.x = 1.15; const roof = kit.ball(root, '#e6e9ea', 0.42, x, G + 0.25, z, 0.1, 0.42); roof.scale.x = 0.48 }
  { const [x, z] = spots.hill, pts = [[0, 0.1], [0.05, 0.5], [0, 0.95], [-0.05, 1.45]].map(([a, b]): [number, number] => [x + a, z + b]); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const k = (i + j / 5) / 3, q = pts[i], w = pts[i + 1]; if (k > 0.97) continue; const px = lerp(q[0], w[0], j / 5), pz = lerp(q[1], w[1], j / 5); kit.disk(root, '#c3cf7e', 0.2, 0.012, px, height(px, pz) + 0.004, pz, 0.2, 12) } kit.rod(root, '#5a626c', [x + 0.24, height(x + 0.24, z + 0.1), z + 0.1], [x + 0.24, height(x + 0.24, z + 0.1) + 0.3, z + 0.1], 0.014); kit.rod(root, '#5a626c', [x + 0.22, height(x + 0.22, z + 1.4), z + 1.4], [x + 0.22, height(x + 0.22, z + 1.4) + 0.25, z + 1.4], 0.014); kit.rod(root, '#33343c', [x + 0.24, height(x + 0.24, z + 0.1) + 0.29, z + 0.1], [x + 0.22, height(x + 0.22, z + 1.4) + 0.24, z + 1.4], 0.005) }
  {
    const a: [number, number] = [-3.25, 10.75], b: [number, number] = [-0.35, 11.5], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, turn = -Math.atan2(uz, ux), pos = (s: number): [number, number] => [a[0] + ux * s, a[1] + uz * s], Y = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((k) => height(...pos(l * k)))) + 0.02
    for (let i = 0; i < 12; i++) { const [x, z] = pos(l * ((i + 0.5) / 12)); kit.box(root, '#8f8b83', l / 12 + 0.02, Y + 0.3, 0.4, x, -0.32, z).rotation.y = turn; kit.box(root, '#5f636b', l / 12 + 0.02, 0.014, 0.28, x, Y - 0.02, z).rotation.y = turn; kit.box(root, '#ffffff', 0.12, 0.004, 0.016, x, Y - 0.005, z).rotation.y = turn }
    const [hx, hz] = [-2.15, 10.45]; kit.box(root, '#c9cdd0', 0.55, 0.2 + height(hx, hz) - 0.1, 0.22, hx, 0.1, hz).rotation.y = turn; kit.box(root, kit.window, 0.5, 0.06, 0.225, hx, height(hx, hz) + 0.08, hz).rotation.y = turn; kit.rod(root, '#e9e4d6', [hx + 0.36, 0.1, hz], [hx + 0.36, 0.62, hz], 0.035); kit.box(root, kit.window, 0.11, 0.06, 0.11, hx + 0.36, 0.6, hz)
    const wing = kit.live(root); airliner(kit, wing, 'sas', 0.82, { wheels: true, y: 0 })
    const UP = Y + 0.085, tour = new T.CatmullRomCurve3([[...pos(0.35), 0], [...pos(l * 0.7), 0.03], [...pos(l + 1.3), 0.9], [4.2, 13.5, 2.0], [9, 11.5, 3.2], [11.5, 5, 4], [9, -3, 4.2], [0, -7, 4.2], [-9, -5, 3.8], [-12.5, 3, 3], [-10, 9.2, 2.1], [...pos(-3.4), 1.1], [...pos(-1.2), 0.42], [...pos(0.12), 0.02], [...pos(1.2), 0]].map(([x, z, y]) => new T.Vector3(x, UP + y, z))), v = new T.Vector3(), d = new T.Vector3()
    every((time) => {
      const t = time % 95; if (t < 12) { const [x, z] = pos(0.35 + 0.85 * (1 - ramp(t, 6, 9))); wing.position.set(x, UP, z); wing.rotation.set(0, turn + Math.PI * (t < 9.5 ? 1 : 1 - ramp(t, 9.5, 11.5)), 0); if (t < 6) wing.rotation.y = turn + Math.PI * ramp(t, 0.5, 3); return }
      const s = Math.min(1, ((t - 12) ** 1.6 / (3 + (t - 12) ** 0.6) / 81.5) * 1.0), k = Math.min(0.9999, s < 1 ? s ** 0.98 : 1), slow = k > 0.93 ? 0.93 + 0.07 * (1 - (1 - (k - 0.93) / 0.07) ** 2) : k; tour.getPointAt(slow, v); tour.getTangentAt(slow, d); wing.position.copy(v); wing.rotation.set(0, -Math.atan2(d.z, d.x), Math.asin(Math.max(-1, Math.min(1, d.y))) * 0.8, 'YXZ')
    })
  }

  // ---------- boats ----------
  const tour = new T.CatmullRomCurve3(([[1.5, 5.15], [0.9, 5.75], [0.95, 6.7], [1.9, 7.5], [2.9, 8.45], [4.0, 9.15], [5.0, 9.8], [5.65, 10.1], [6.0, 9.85], [5.6, 9.55], [4.8, 9.1], [3.8, 8.6], [2.6, 7.7], [2.6, 6.8], [2.6, 6.0], [2.15, 5.35]] as [number, number][]).map(([x, z]) => new T.Vector3(x, 0, z)), true), white = kit.live(root)
  kit.boat(white, 0, 0, { color: '#f8f6ef', len: 0.95, cabin: '' }); kit.box(white, '#f8f6ef', 0.56, 0.09, 0.2, -0.1, 0.09, 0); kit.box(white, kit.window, 0.57, 0.045, 0.205, -0.1, 0.115, 0); kit.box(white, '#c8372d', 0.9, 0.014, 0.3, -0.03, 0.055, 0).scale.x = 0.7; kit.box(white, '#f8f6ef', 0.13, 0.08, 0.16, 0.1, 0.18, 0); kit.box(white, '#f4e9d2', 0.42, 0.012, 0.2, -0.17, 0.24, 0); for (const x of [-0.35, 0.0]) for (const s of [-1, 1]) kit.rod(white, '#d8d4c9', [x, 0.17, s * 0.09], [x, 0.245, s * 0.09], 0.006)
  const sails = ([[-0.6, 7.2, 0.8, 0.9, '#e8432e'], [-4.3, -0.9, 0.7, 0.8, '#2f6fb0'], [14.6, -8.75, 0.5, 0.5, '#e9b23b'], [-11.4, -6.6, 0.4, 0.4, '#fffaf0']] as [number, number, number, number, string][]).map(([x, z, a, b, c], i) => { const g = kit.live(root); kit.boat(g, 0, 0, { color: '#f6f3ea', len: 0.46, cabin: '' }); kit.rod(g, '#d8d4c9', [0.03, 0.03, 0], [0.03, 0.62, 0], 0.007); kit.cut(g, '#fffaf0', [[0.015, 0.1], [0.015, 0.6], [-0.2, 0.12]], 0.008); kit.cut(g, c, [[0.045, 0.08], [0.045, 0.52], [0.2, 0.08]], 0.008); return { g, x, z, a, b, i } })
  every((t) => {
    const k = (t * 0.013) % 1, p = tour.getPointAt(k), d = tour.getTangentAt(k); white.position.set(p.x, 0.03 + 0.008 * Math.sin(t * 2), p.z); white.rotation.set(0.02 * Math.sin(t * 1.3), Math.atan2(-d.z, d.x), 0)
    sails.forEach(({ g, x, z, a, b, i }) => { const q = t * 0.09 + i * 2; g.position.set(x + Math.cos(q) * a * 0.55, 0.03, z + Math.sin(q) * b * 0.55); g.rotation.set(0.12, Math.atan2(-Math.cos(q) * b, -Math.sin(q) * a), 0) })
  })
  // The marina called Ettan.
  for (let j = 0; j < 2; j++) { const x = 2.55 + j * 0.62, z = 3.95 + j * -0.06; kit.box(root, '#b9a384', 0.05, 0.02, 0.62, x, 0.05, z + 0.1); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) if (dice(i, j + s) > 0.25) kit.boat(root, x + s * 0.15, z - 0.12 + i * 0.15, { color: ['#f6f3ea', '#3f78b5', '#c8402f', '#f6f3ea'][(i + j + s + 4) % 4], len: 0.23, y: 0.02, turn: s > 0 ? 0 : Math.PI }).userData.live = false }

  // ---------- midsummer at Hägnan: a pole, a ring of dancers, a fiddler ----------
  {
    const [x, z] = spots.pole, y = height(x, z), g = kit.group(root, x, y, z), pole = maypole(kit, g, 0.95); pole.rotation.y = 0.2
    const ring = kit.live(g), ds = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, d = doll(kit, ring, ['#f4efe3', '#c8372d', '#3f6fb0', '#e9b23b', '#5b8a5a'][i % 5], i % 2 ? { skirt: ['#3f6fb0', '#c8372d', '#5b8a5a'][i % 3], hair: '#e2c069' } : { trousers: '#3a4660' }); d.scale.setScalar(0.42); d.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42); d.rotation.y = -a + Math.PI; kit.ring(d, '#5b9a44', 0.075, 0.018, 0, 0.51, 0).rotation.x = Math.PI / 2; return d })
    const fid = doll(kit, g, '#2f4a6b', { hat: '#2b2430' }); fid.scale.setScalar(0.45); fid.position.set(0.62, 0, 0.28); fid.rotation.y = -0.9; const bow = limb(kit, fid, '#2f4a6b', 1); kit.ball(fid, '#8a5a34', 0.05, -0.06, 0.33, 0.1, 0.03, 0.07); kit.rod(bow, '#e9e2d2', [-0.1, -0.17, 0.02], [0.12, -0.17, 0.02], 0.007)
    every((t) => { ring.rotation.y = t * 0.35; ds.forEach((d, i) => { d.position.y = 0.05 * Math.abs(Math.sin(t * 5 + (i % 2) * 1.5)) }); bow.rotation.set(-1.2, 0.2, 0.35 * Math.sin(t * 9)) })
    flag(kit, root, x - 0.62, height(x - 0.62, z - 0.2), z - 0.2, 0.7)
  }
  // ---------- golf at midnight, a swim from Gültzauudden, a moose in the bog ----------
  {
    const X = -3.05, Z = 2.75, y = height(X, Z), man = doll(kit, root, '#e9b23b', { trousers: '#3f78b5', hat: '#f4efe3' }), arm = limb(kit, man, '#e9b23b', 1), ball = kit.live(root); man.scale.setScalar(0.5); man.position.set(X, y, Z); man.rotation.y = 0.2; kit.rod(arm, '#6b6a70', [0.0, -0.15, 0], [0.02, -0.33, 0.03], 0.008); kit.ball(ball, '#ffffff', 0.02)
    const hole = [X + 0.9, Z + 0.35], hy = height(hole[0], hole[1]); kit.rod(root, '#f4efe3', [hole[0], hy, hole[1]], [hole[0], hy + 0.3, hole[1]], 0.006); kit.box(root, '#c8372d', 0.1, 0.06, 0.006, hole[0] + 0.05, hy + 0.23, hole[1])
    every((t) => { const k = t % 9, swing = k < 1.5 ? -1.4 * ramp(k, 0.4, 1.4) : lerp(-1.4, 1.2, ramp(k, 1.5, 1.7)) * (1 - ramp(k, 3, 4)); arm.rotation.set(-0.5, 0, swing); const f = part(k, 1.6, 3.4); ball.position.set(lerp(X + 0.1, hole[0] - 0.04, f), lerp(y + 0.02, hy + 0.02, f) + 0.75 * 4 * f * (1 - f), lerp(Z + 0.1, hole[1], f)); ball.visible = k < 8 })
    const swim = kit.live(root), heads = [0, 1, 2].map((i) => { const h = kit.live(swim); kit.ball(h, '#f0c09a', 0.032, 0, 0.02, 0); kit.ball(h, ['#c8372d', '#6d4630', '#e2c069'][i], 0.033, -0.006, 0.032, 0, 0.026); return h }); every((t) => heads.forEach((h, i) => h.position.set(-2.15 + 0.16 * i + 0.08 * Math.sin(t * 0.4 + i), 0.02 + 0.012 * Math.sin(t * 2 + i), 1.75 + 0.12 * Math.sin(t * 0.3 + i * 2))))
    const m = kit.live(root), mx = -3.1, mz = -8.6, my = height(mx, mz), brown = '#5a4434'; m.position.set(mx, my, mz); m.rotation.y = 0.6; m.scale.setScalar(0.62); kit.ball(m, brown, 0.17, 0, 0.32, 0, 0.1, 0.085); kit.ball(m, brown, 0.08, 0.1, 0.38, 0, 0.09, 0.07); for (const [a, b] of [[-0.11, -0.05], [-0.11, 0.05], [0.1, -0.05], [0.1, 0.05]]) kit.rod(m, '#b3a28c', [a, 0, b], [a, 0.28, b], 0.016); const head = kit.live(m, 0.16, 0.4, 0); kit.rod(head, brown, [0, 0, 0], [0.09, 0.07, 0], 0.04); kit.ball(head, brown, 0.07, 0.15, 0.06, 0, 0.04, 0.035); for (const s of [-1, 1]) { kit.cut(head, '#c9b08a', [[0, 0], [0.05, 0.1], [0, 0.13], [-0.06, 0.1], [-0.03, 0.02]], 0.014, 0.08, 0.1, s * 0.06).rotation.x = s * 0.9 }
    every((t) => (head.rotation.z = -0.9 * ramp(Math.sin(t * 0.35), -0.2, 0.4)))
  }
  const gulls = Array.from({ length: 6 }, (_, i) => kit.gull(root, 0, 0, 0, 0.3 + 0.05 * (i % 3))), clouds = ([[-11, 6.4, -11, 1.2], [6, 7, -13, 1.4], [13, 6.4, -4, 1]] as const).map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#ffe9d2'))
  every((t) => { gulls.forEach((g, i) => { const q = t * (0.3 + 0.04 * i) + i * 1.1, r = 0.6 + 0.18 * i; g.visible = night() < 0.6; g.position.set(2.7 + Math.cos(q) * r, 1.0 + 0.12 * i + 0.1 * Math.sin(t + i), 6.2 + Math.sin(q) * r); g.rotation.y = -q - Math.PI / 2; g.flap(t * 7 + i) }); clouds.forEach((c, i) => (c.position.x = [-11, 6, 13][i] + 0.7 * Math.sin(t * 0.05 + i * 2))) })
}

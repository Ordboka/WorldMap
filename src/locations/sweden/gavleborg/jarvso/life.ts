// A morning in July: hay to turn, a train to wait for, bicycles going up by chair and down by themselves.
import * as T from 'three'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { northSwedish } from '../../animals'
import { doll, limb, rowboat } from '../../shared'
import { manners, type Mover } from '../../manners'
import { bus, train } from '../../vehicles'
import { CROSS, LIFTS, SECOND, TRAIL, WATER, level, off, ways } from './land'
import { COATS, biker, chair } from './models'
import type { Stage } from './stage'

/** A rope over masts, high enough for whatever hangs from it. */
function rope(kit: Kit, root: T.Object3D, ground: (x: number, z: number) => number, a: P2, b: P2, h: number, hang: number, shed: number) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(long / 1.5), M = 80, spot = (k: number): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)],
    // No mast stands where people come down: it moves along the rope until it is out of their way.
    ks = Array.from({ length: n + 2 }, (_, i) => { const k = i / (n + 1); let best = -1, to = k; if (i && i <= n) for (let j = 0; j < 17; j++) { const q = k + ((j % 2 ? 1 : -1) * Math.ceil(j / 2) * 0.045) / (n + 1), d = Math.min(0.32, off(TRAIL, ...spot(q)), off(SECOND, ...spot(q))); if (d > best + 0.02) { best = d; to = q } } return to }), leg = (k: number) => Math.max(0, ks.findIndex((e) => e > Math.min(k, 0.99999)) - 1), tops = ks.map((k) => ground(...spot(k)) + h), y = (k: number) => { const i = leg(k); return lerp(tops[i], tops[i + 1], part(k, ks[i], ks[i + 1])) }, wide = 0.23
  for (let r = 0; r < 12; r++) for (let j = 2; j < M - 2; j++) { const k = j / M, low = ground(...spot(k)) + hang - y(k); if (low > 0) { const i = leg(k); for (const e of [i, i + 1]) if (e > 0 && e < n + 1) tops[e] += low * 0.6 } }
  const turn = Math.atan2(b[0] - a[0], b[1] - a[1]), sx = Math.cos(turn), sz = -Math.sin(turn)
  tops.forEach((t, i) => { const [x, z] = spot(ks[i]), g = kit.group(root, x, 0, z), f = ground(x, z); g.rotation.y = turn; kit.rod(g, '#8b94a0', [0, f - 0.1, 0], [0, t + 0.02, 0], 0.024); kit.box(g, '#59617a', wide * 2 - 0.04, 0.025, 0.05, 0, t, 0); if (!i || i === n + 1) { kit.disk(g, '#59617a', wide, 0.03, 0, t - 0.02, 0, wide, 14); kit.box(g, '#8a3327', 0.2, 0.22, 0.2, shed * 0.36, f - 0.02, 0); kit.box(g, '#4a4f58', 0.25, 0.03, 0.25, shed * 0.36, f + 0.2, 0) } })
  for (let i = 0; i <= n; i++) for (const s of [-wide, wide]) { const [x, z] = spot(ks[i]), [u, v] = spot(ks[i + 1]); kit.rod(root, '#33384a', [x + sx * s, tops[i], z + sz * s], [u + sx * s, tops[i + 1], v + sz * s], 0.006) }
  return { long, put(o: T.Object3D, k: number, side: number) { const [x, z] = spot(k); o.position.set(x + sx * wide * side, y(k), z + sz * wide * side); o.rotation.y = turn + (side < 0 ? Math.PI : 0) } }
}

export function life({ kit, root, every, ground }: Stage) {
  // ---------- up by chair ----------
  const lifts = LIFTS.map(({ from, to, on }, q) => { const l = rope(kit, root, ground, from, to, q === 1 ? 1.05 : 0.9, 0.8, q ? 1 : -1); return { l, on, chairs: on ? Array.from({ length: Math.round(l.long * 1.5) }, (_, i) => chair(kit, root, i + q * 13, dice(i, q) > 0.25)) : [] } })
  // ---------- and down again ----------
  const smooth = (l: P2[], n: number) => journey(new T.CatmullRomCurve3(l.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal').getSpacedPoints(n).map(({ x, z }) => ({ x, y: ground(x, z) + 0.024, z })))
  const runs = [smooth(TRAIL.slice(0, 10), 90), smooth(SECOND, 90)], riders = [0, 1, 2, 3, 4, 5, 6].map((i) => { const b = biker(kit, root, i + 5); b.scale.setScalar(0.95); return { b, j: runs[i % 2], at: i / 7, v: 0.55 } })

  // ---------- the train, and everybody who waits for it ----------
  const rail = journey(ways.way('rail').dots), xtag = train(kit, root, 'xtag', 3, { len: 0.62, h: 0.2, w: 0.17 }), cy = level(CROSS), arms = [[-0.2, 0.27, 0.0], [0.22, -0.27, Math.PI]].map(([x, z, r]) => { const g = kit.group(root, CROSS[0] + x * 1.5, cy, CROSS[1] + z); g.rotation.y = r + 0.05; kit.rod(g, '#b9c0c8', [0, 0, 0], [0, 0.17, 0], 0.013); const a = kit.live(g, 0, 0.13, 0); for (let i = 0; i < 6; i++) { kit.rod(a, i % 2 ? '#d8402f' : '#f2c230', [0, 0, -i * 0.06], [0, 0, -(i + 1) * 0.06], 0.009) } a.scale.z = Math.sign(z) || 1; const l = kit.live(g, 0, 0.2, 0); kit.ball(l, kit.glow('#ff4a3a', '#ff4a3a', 2), 0.018); return { a, l } })
  const hits = (() => { const v = new T.Vector3(); let b = 0, d = 9; for (let s = 0; s < rail.long; s += 0.05) { rail.at(s, v); const q = Math.hypot(v.x - CROSS[0], v.z - CROSS[1]); if (q < d) [b, d] = [s, q] } return b })(), stop = (() => { const v = new T.Vector3(); let b = 0, d = 9; for (let s = 0; s < rail.long; s += 0.05) { rail.at(s, v); const q = Math.hypot(v.x - 0.2, v.z + 4.4); if (q < d) [b, d] = [s, q] } return b })()

  // ---------- roads ----------
  const r83 = journey(ways.way('r83').dots), x700 = journey(ways.way('x700').dots), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#8b93a8', '#e2a93a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.34); return g }), local = ['#e8703a', '#f4f1ea', '#5fa0a8'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.34); return g }), coach = kit.live(root); bus(kit, coach, 'xtrafik', { len: 0.5, h: 0.16, w: 0.125, y: 0.03, to: '57 Ljusdal' })
  const level2 = (() => { const v = new T.Vector3(); let b = 0, d = 9; for (let s = 0; s < x700.long; s += 0.05) { x700.at(s, v); const q = Math.hypot(v.x - CROSS[0], v.z - CROSS[1]); if (q < d) [b, d] = [s, q] } return b })()
  // Hay goes home behind a horse, as it did.
  const farmRoad = journey(ways.way('x660').dots), cart = kit.live(root), horse = northSwedish(kit, cart); horse.scale.setScalar(0.42); horse.position.x = 0.3; kit.box(cart, '#8a6846', 0.34, 0.02, 0.16, -0.12, 0.08, 0); for (const s of [-1, 1]) { kit.rod(cart, '#8a6846', [0.04, 0.1, s * 0.05], [0.36, 0.12, s * 0.05], 0.007); for (const x of [-0.22, -0.02]) kit.ring(cart, '#5a4334', 0.05, 0.01, x, 0.055, s * 0.09) } kit.ball(cart, '#d3cf7c', 0.17, -0.13, 0.15, 0, 0.12, 0.11); kit.ball(cart, '#dfda90', 0.11, -0.1, 0.23, 0, 0.07, 0.08); { const d = doll(kit, cart, '#3f78b5', { hat: '#e8d9a8', trousers: '#4a4f58' }); d.scale.setScalar(0.4); d.position.set(-0.08, 0.27, 0); d.rotation.y = Math.PI / 2 }

  // ---------- in the fields ----------
  const team = [[-0.55, 3.55, 0.9], [6.9, -6.7, 0.2], [7.5, -5.6, 2.2], [3.2, 8.9, 1.0], [4.4, -9.6, 1.9], [5.3, -8.4, 0.4], [12.4, 6.1, 3.6], [11.7, 5.6, 3.0]].filter(([x, z]) => ways.near(x, z).d > 0.15).map(([x, z, r], i) => { const d = doll(kit, root, i % 2 ? '#f4f1ea' : COATS[i], i % 2 ? { skirt: COATS[(i * 3) % 10], scarf: '#f4f1ea' } : { hat: '#e8d9a8', trousers: '#4a5a6e' }), a = [-1, 1].map((s) => limb(kit, d, i % 2 ? '#f4f1ea' : COATS[i], s)); kit.rod(a[1], '#c9a878', [0.01, -0.1, 0.05], [0.0, -0.42, 0.24], 0.008); kit.box(a[1], '#c9a878', 0.18, 0.012, 0.02, 0, -0.43, 0.24); a[1].rotation.x = a[0].rotation.x = -0.7; d.scale.setScalar(0.42); d.position.set(x, ground(x, z), z); return { d, a, x, z, r } })
  // ---------- on the way to church and to the shop ----------
  const paths = ['strand', 'kyrkby', 'isle', 'kalv', 'ojev'].map((n) => ways.way(n)), feet = paths.flatMap((w, q) => Array.from({ length: q === 2 ? 2 : 3 }, (_, i) => { const lady = dice(q, i) > 0.5, c = COATS[(q * 3 + i * 4) % 10], d = doll(kit, root, c, lady ? { skirt: COATS[(q + i * 3 + 5) % 10], hair: '#e2c069' } : { trousers: '#3a4660', hat: i === 1 ? '#e8d9a8' : undefined }); d.scale.setScalar(0.4); return { d, w, j: journey(w.dots.slice(6, -6)), at: dice(i, q) * 8, i } })), v = new T.Vector3(), w = new T.Vector3()

  // ---------- on the river ----------
  const line = smoothWater([[8.75, -10.2], [8.65, -8], [8.0, -5.7], [6.9, -3.3], [7.3, -3.0], [8.5, -5.2], [9.25, -7.6], [9.4, -9.8]]), boats = ['#b8402f', '#e3a93a'].map((c, i) => { const g = kit.live(root); rowboat(kit, g, c, 0.44); for (const s of i ? [-0.07, 0.07] : [0]) { const d = doll(kit, g, COATS[i * 4 + (s > 0 ? 1 : 2)], { hat: '#e8d9a8' }); d.scale.setScalar(0.34); d.position.set(s, 0.03, 0); d.rotation.y = s > 0 ? -1.5 : 1.5 } return g })
  function smoothWater(l: P2[]) { const c = new T.CatmullRomCurve3(l.map(([x, z]) => new T.Vector3(x, WATER + 0.012, z)), true, 'centripetal'); return journey(c.getSpacedPoints(100), true) }
  const pond = smoothWater(Array.from({ length: 24 }, (_, i): P2 => [1.72 + 0.14 * Math.cos((i / 24) * TAU), 3 - 0.9 * Math.sin((i / 24) * TAU)])), swans = [0, 1, 2].map((i) => { const g = kit.live(root); kit.ball(g, '#ffffff', 0.05 - i * 0.008, 0, 0.02, 0, 0.026, 0.032); if (i < 2) { kit.rod(g, '#ffffff', [0.035, 0.03, 0], [0.05, 0.085, 0], 0.009); kit.ball(g, '#ffffff', 0.014, 0.058, 0.09, 0); kit.cone(g, '#e8703a', 0.006, 0.02, 0.075, 0.085, 0, 5).rotation.z = -1.6 } return g }), birds = [0, 1, 2, 3].map((i) => kit.gull(root, 0, 3, 0, 0.5, i > 1 ? '#3a3f4c' : '#ffffff'))
  const clouds = [[-10, 8.2, -11, 1.2], [9, 9.2, -13, 1.4], [15, 7.8, -4, 0.9], [-14, 7.4, 6, 0.8]].map(([x, y, z, s]) => ({ g: kit.cloud(root, x, y, z, s, '#ffffff'), x }))

  const timetable = (t: number) => { const L = rail.long, k = (t + 9) % 46; return { k, d: k < 13 ? stop * ramp(k, 0, 13) ** 0.85 : k < 21 ? stop : stop + (L + 2 - stop) * ramp(k, 21, 40) ** 1.1 } }
  every(manners([
    { on: xtag, size: [0.32, 0.1], first: true, place: (t) => { const L = rail.long, { d } = timetable(t); xtag.forEach((c, i) => { const s = d + (1 - i) * 0.66; c.visible = s > 0.35 && s < L - 0.35; rail.put(c, Math.min(L - 0.2, Math.max(0.2, s)), 0, 0.034, 0.2) }) } },
    ...feet.map(({ d, w: road, j, at, i }): Mover => ({ on: d, size: [0.05, 0.05], place: (t) => { const M = j.long, q = (t * 0.15 + at + i * 1.4) % (M * 2), b = q > M, s = b ? M * 2 - q : q, side = (road.half - 0.035) * (b ? 1 : -1); j.at(s, v); j.at(Math.min(M, s + 0.06), w); if (s + 0.06 > M) { w.copy(v); j.at(M - 0.06, v) } const dx = w.x - v.x || 1e-4, dz = w.z - v.z, l = Math.hypot(dx, dz) || 1; d.position.set(v.x - (dz / l) * side, v.y + 0.006 + 0.01 * Math.abs(Math.sin(t * 6 + at)), v.z + (dx / l) * side); d.rotation.y = Math.atan2(dx, dz) + (b ? Math.PI : 0) } })),
  ]))
  // Two trails meet on the way down; whoever is behind brakes.
  every(manners(riders.map(({ b, j, at, v: sp }, i): Mover => ({ on: b, size: [0.17, 0.06], place: (t) => { const L = j.long, s = (at * (L + 3) + t * sp) % (L + 3); b.visible = s > 0.05 && s < L - 0.1; if (b.visible) { j.put(b, s, 0, 0, 0.17); b.rotateX(0.16 * Math.sin(t * 3 + i)) } } }))))
  every((t) => {
    lifts.forEach(({ l, chairs }) => chairs.forEach((g, i) => { const s = (i / chairs.length + (t * 0.26) / (l.long * 2)) % 1, up = s < 0.5; l.put(g, up ? s * 2 : 2 - s * 2, up ? 1 : -1); if (g.userData.riders) g.userData.riders.visible = up }))
    // The X-tåg stops at the platform. The barriers go down in good time.
    const { k, d } = timetable(t), down = k < 18.5 ? 0 : k < 21 ? ramp(k, 18.5, 20) : 1 - part(d, hits + 1.4, hits + 2.4)
    arms.forEach(({ a, l }, i) => { a.rotation.x = (i ? 1 : -1) * -1.35 * (1 - down); l.visible = down > 0.05 && Math.floor(t * 3) % 2 === i })
    cars.forEach((g, i) => { const M = r83.long, home = i % 2, s = (t * 0.5 + (i * M) / 7 + i * 0.7) % M; g.visible = s > 0.3 && s < M - 0.3; r83.put(g, home ? M - s : s, home ? -0.08 : 0.08, 0.004); if (home) g.rotateY(Math.PI) })
    // Over the bridge and back; whoever meets the barrier stands still.
    ;[...local, coach].forEach((g, i) => { const M = x700.long, home = i % 2 > 0, go = (q: number) => (q * 0.42 + (i * M) / 4) % M, held = home ? M - level2 - 0.42 : level2 - 0.42, closed = k > 18.5 && k < 27; let s = go(t); if (closed) { const since = t - (k - 18.5), before = go(since); if (before < held && before + (k - 18.5) * 0.42 > held) s = held } else if (k >= 27 && k < 31) { const before = go(t - (k - 18.5)); if (before < held && before + 8.5 * 0.42 > held) s = lerp(held, before + (k - 18.5) * 0.42, ramp(k, 27, 31)) } g.visible = s > 0.4 && s < M - 0.3; x700.put(g, home ? M - s : s, home ? -0.076 : 0.076, 0.004, i > 2 ? 0.14 : undefined); if (home) g.rotateY(Math.PI) })
    { const M = farmRoad.long, s = (t * 0.17 + 5) % M; cart.visible = s > 0.5 && s < M - 0.4; farmRoad.put(cart, s, 0.05, 0.006, 0.2) }
    team.forEach(({ d, a, r }, i) => { const q = Math.sin(t * 1.9 + i * 2); d.rotation.set(0.13 + 0.09 * q, r + 0.4 * Math.sin(t * 0.3 + i), 0); a.forEach((m) => (m.rotation.x = -0.75 - 0.3 * q)) })
    boats.forEach((g, i) => { line.put(g, (t * 0.2 + i * line.long * 0.5) % line.long, 0, 0.0, 0.1); g.position.y = WATER + 0.012 + 0.006 * Math.sin(t * 2 + i) }); swans.forEach((g, i) => { pond.put(g, t * 0.09 + 9 - i * 0.16); g.position.y = WATER + 0.008 })
    birds.forEach((g, i) => { const a = t * (0.16 + 0.03 * i) + i * 1.8, r = 1.6 + 0.5 * i, [x, z] = i % 2 ? [6.5, -5] : [2.5, 4]; g.position.set(x + Math.cos(a) * r, 2.6 + 0.5 * i + 0.2 * Math.sin(t + i), z + Math.sin(a) * r); g.rotation.y = -a }); clouds.forEach(({ g, x }, i) => (g.position.x = x + 2.4 * Math.sin(t * 0.03 + i)))
  })
}

// An ordinary afternoon in February: every lift turns, everybody who can stand on skis is on the way down, and the others are on the ice.
import { carries } from '@/core/voyage'
import * as T from 'three'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { dog } from '@/locations/norway/troms/tromso/polar-harbour/parts'
import { bus, says } from '@/locations/norway/vehicles'
import { snowmobile } from '../../gavleborg/models'
import { kicksled } from '../../norrbotten/kiruna/models'
import { doll, limb } from '../../shared'
import { manners } from '../../manners'
import { train } from '../../vehicles'
import { CABLE, CREST, ICE, LIFTS, PISTES, level, slope, ways } from './land'
import { COATS, SNOW, cabin, chair, gondola, rider } from './models'
import type { Stage } from './sights'

/** A rope over masts, high enough for whatever hangs from it. */
function rope(kit: Kit, root: T.Object3D, ground: (x: number, z: number) => number, a: P2, b: P2, { n, h, ends, wide = 0.13, hang = 0.4 }: { n: number; h: number; ends?: [number, number]; wide?: number; hang?: number }) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), M = 80, spot = (k: number): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], 
    // No mast stands where people come down: it moves along the rope until it is out of their way.
    ks = Array.from({ length: n + 2 }, (_, i) => { let k = i / (n + 1), best = -1, to = k; if (!i || i === n + 1) return k; for (let j = 0; j < 17; j++) { const q = k + ((j % 2 ? 1 : -1) * Math.ceil(j / 2) * 0.045) / (n + 1), d = Math.min(0.42, slope(...spot(q))); if (d > best + 0.02) { best = d; to = q } } return to }), tops = ks.map((k, i) => { return ends && !i ? ends[0] : ends && i === n + 1 ? ends[1] : ground(...spot(k)) + h }), y = (k: number) => { const i = Math.max(0, ks.findIndex((e) => e > Math.min(k, 0.99999)) - 1); return lerp(tops[i], tops[i + 1], part(k, ks[i], ks[i + 1])) }
  for (let r = 0; r < 12; r++) for (let j = 2; j < M - 2; j++) { const k = j / M, low = ground(...spot(k)) + hang - y(k); if (low > 0) { const i = Math.max(0, ks.findIndex((e) => e > k) - 1); for (const e of [i, i + 1]) if (e > 0 && e < n + 1) tops[e] += low * 0.6 } }
  const turn = Math.atan2(b[0] - a[0], b[1] - a[1]), sx = Math.cos(turn), sz = -Math.sin(turn)
  tops.forEach((t, i) => { const [x, z] = spot(ks[i]), g = kit.group(root, x, 0, z); g.rotation.y = turn; if (ends && (!i || i === n + 1)) return; const f = ground(x, z); kit.rod(g, '#7b8494', [0, f - 0.1, 0], [0, t + 0.02, 0], 0.026); kit.box(g, '#59617a', wide * 2 - 0.07, 0.025, 0.05, 0, t, 0); if (!i || i === n + 1) { const w = kit.disk(g, '#59617a', wide, 0.03, 0, t - 0.02, 0, wide, 14); w.name = 'wheel'; kit.box(g, i ? '#6b4a38' : '#8a4436', 0.2, 0.2, 0.2, 0.34, f - 0.02, 0); kit.box(g, SNOW, 0.24, 0.04, 0.24, 0.34, f + 0.18, 0) } })
  for (let i = 0; i <= n; i++) for (const s of [-wide, wide]) { const [x, z] = spot(ks[i]), [u, v] = spot(ks[i + 1]); kit.rod(root, '#33384a', [x + sx * s, tops[i], z + sz * s], [u + sx * s, tops[i + 1], v + sz * s], 0.006) }
  /** Up along one rope and down along the other. */
  return { long, turn, masts: ks.map(spot), put(o: T.Object3D, k: number, side: number) { const [x, z] = spot(k); o.position.set(x + sx * wide * side, y(k), z + sz * wide * side); o.rotation.y = turn + (side < 0 ? Math.PI : 0) } }
}
const oval = ([x, z]: P2, a: number, b: number, turn = 0) => journey(Array.from({ length: 48 }, (_, i) => { const u = a * Math.cos((i / 48) * TAU), v = b * Math.sin((i / 48) * TAU); return { x: x + u * Math.cos(turn) + v * Math.sin(turn), y: ICE + 0.028, z: z - u * Math.sin(turn) + v * Math.cos(turn) } }), true)

export function life({ kit, root, every, ground }: Stage) {
  // ---------- lifts ----------
  const big = rope(kit, root, ground, CABLE, CREST, { n: 4, h: 0.8, ends: [level(CABLE) + 0.5, level(CREST) + 0.45], wide: 0.2, hang: 0.62 }), cabins = [cabin(kit, root), cabin(kit, root)]
  const lifts = Object.values(LIFTS).map(({ from, to, kind }, q) => { const l = rope(kit, root, ground, from, to, { n: kind === 'tow' ? 4 : Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 1.6), h: kind === 'tow' ? 0.5 : 0.62, hang: kind === 'tow' ? 0.4 : 0.56, wide: kind === 'tow' ? 0.13 : 0.16 }), n = Math.round(l.long * (kind === 'gondola' ? 1.5 : 1.9)); return { l, kind, on: Array.from({ length: n }, (_, i) => { if (kind === 'gondola') return gondola(kit, root, ['#d8402f', '#f4f1ea', '#23304a'][i % 3]); if (kind === 'chair') return chair(kit, root, i + q * 13); const g = kit.live(root); kit.rod(g, '#33384a', [0, 0, 0], [0, -0.3, 0.05], 0.006); kit.box(g, '#d8402f', 0.12, 0.018, 0.02, 0, -0.32, 0.05); return g }) } })
  // Whoever goes up on the tow stands on the snow, not on the rope.
  const tow = lifts.find((l) => l.kind === 'tow')!, towed = tow.on.map((_, i) => (i % 2 ? rider(kit, root, i + 3) : undefined))

  // ---------- down the hill ----------
  const runs = [[...PISTES.fjall, ...PISTES.slalom.slice(1)], PISTES.stort, PISTES.world, PISTES.snobb, PISTES.tott, PISTES.viks, PISTES.rod], crowd = runs.flatMap((l, q) => Array.from({ length: Math.max(2, Math.round(l.length / 13)) }, (_, i) => ({ g: rider(kit, root, q * 7 + i), l, at: i / Math.max(2, Math.round(l.length / 13)) + dice(q, i) * 0.08, v: 0.55 + 0.12 * dice(i, q), w: 5 + 3 * dice(q, i + 3), a: 0.17 + 0.08 * dice(i + 4, q), s: dice(i, q + 9) * TAU })))
  // Where a mast had to stand in a slope after all, everybody passes it on the side they come from.
  const masts = [big, ...lifts.map((q) => q.l)].flatMap((l) => l.masts), poles = new Map(runs.map((l) => [l, masts.flatMap(([x, z]) => { let best = 9, q = 0, o = 0; for (let i = 0; i < (l.length - 1) * 5; i++) { const j = Math.floor(i / 5), [a, b] = l[j], [c, d] = l[j + 1], m = Math.hypot(c - a, d - b) || 1, u = lerp(a, c, i / 5 - j), v = lerp(b, d, i / 5 - j), e = Math.hypot(x - u, z - v); if (e < best) { best = e; q = i / 5; o = (-(x - u) * (d - b) + (z - v) * (c - a)) / m } } const j = Math.min(l.length - 2, Math.floor(q)); return best < 0.5 ? [{ q, o, gap: Math.hypot(l[j + 1][0] - l[j][0], l[j + 1][1] - l[j][1]) || 1 }] : [] })]))
  const track = (l: P2[], s: number, a: number, w: number, f: number): P2 => { const sway = (q: number) => a * Math.sin((q * 0.2 * w) / 3 + f) * Math.min(1, q / 4, (l.length - 1 - q) / 4), n = l.length - 1, q = Math.min(n - 0.001, Math.max(0, s * n)), i = Math.floor(q), [x, z] = l[i], [u, v] = l[i + 1], d = Math.hypot(u - x, v - z) || 1, o = poles.get(l)!.reduce((o, m) => { const k = 1 - Math.abs(q - m.q) * m.gap / 0.7; if (k <= 0) return o; const e = sway(m.q) < m.o ? -1 : 1, to = m.o + e * 0.2; return e * (o - to) > 0 ? o : lerp(o, to, Math.min(1, k * 1.6)) }, sway(q)); return [lerp(x, u, q - i) - ((v - z) / d) * o, lerp(z, v, q - i) + ((u - x) / d) * o] }

  // ---------- roads and rails ----------
  const rail = journey(ways.way('rail').dots), day = train(kit, root, 'norrtag', 3, { len: 0.62, h: 0.2, w: 0.17, to: 'Sundsvall C' }).map((g) => carries(g, 'jamtland')), e14 = journey(ways.way('e14').dots), loop = journey([...ways.way('olav').dots, ...ways.way('kurort').dots.slice(1, 9)]), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#8b93a8', '#e2a93a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.36); return g }), coach = kit.live(root)
  bus(kit, coach, { body: '#eef0f2', front: '#d8dce2', roof: '#ffffff' }, { len: 0.5, h: 0.17, w: 0.14, y: 0.03, to: ['702 Åre Sadeln', '702 Duved'] }); kit.box(coach, '#d8402f', 0.3, 0.05, 0.05, -0.05, 0.21, 0.03); kit.box(coach, '#2f6fae', 0.28, 0.03, 0.03, -0.03, 0.21, -0.04) // skis on the roof. The white is a guess: no photograph of the ski bus was found
  const sled = [0, 0.62].map((s, i) => { const g = kicksled(kit, root, COATS[(i * 4 + 1) % 9], { hat: '#f4f1ea', trousers: '#333a52' }); g.scale.setScalar(0.45); return { g, j: journey(ways.way('tott').dots.slice(5, -6)), s } })

  // ---------- on the ice ----------
  const rink = oval([-5.75, 8.55], 1.6, 0.8, -0.1), long = oval([-4.7, 11.3], 3.6, 0.8, -0.42), skaters = [0, 1, 2, 3, 4, 5].map((i) => { const d = doll(kit, root, COATS[(i * 3 + 2) % 10], { hat: i % 2 ? '#d8402f' : '#f4f1ea', trousers: '#2b2b36' }); d.scale.setScalar(0.45); return d }); { const m = kit.path(root, '#b4cbe6', Array.from({ length: 24 }, (_, i) => { const v = rink.at((i / 24) * rink.long, new T.Vector3()); return [v.x, v.z] as P2 }), 0.42, { y: ICE + 0.0285, closed: true }); delete m.userData.way }
  const team = Array.from({ length: 6 }, (_, i) => { const d = dog(kit, root, ['#6d6a72', '#a58a6a', '#4a4650', '#d9d4c8'][i % 4]); d.g.scale.setScalar(0.5); return d }), sledge = kit.live(root), musher = doll(kit, sledge, '#3f7a5c', { hat: '#c9a26a', trousers: '#2b2b36' }); for (const s of [-1, 1]) kit.tube(sledge, '#b98a52', [[-0.3, 0.012, s * 0.06], [0.14, 0.012, s * 0.06], [0.22, 0.07, s * 0.06]], 0.01); kit.box(sledge, '#b98a52', 0.3, 0.015, 0.13, -0.03, 0.05, 0); kit.box(sledge, '#2f6fae', 0.24, 0.07, 0.11, -0.01, 0.065, 0); kit.ball(sledge, '#f0c09a', 0.036, -0.1, 0.165, 0); kit.ball(sledge, '#d8402f', 0.04, -0.105, 0.18, 0, 0.034); musher.scale.setScalar(0.45); musher.position.set(-0.24, 0.02, 0); musher.rotation.y = Math.PI / 2; const line = kit.live(root); kit.rod(line, '#33384a', [0.2, 0.07, 0], [1.35, 0.07, 0], 0.005)
  const sno = snowmobile(kit, root), sr = doll(kit, sno, '#f07a2e', { hat: '#23262f', trousers: '#23262f' }), far = oval([4.6, 16.0], 2.6, 0.55, -0.32); sr.position.set(-0.06, 0.06, 0); sr.rotation.y = Math.PI / 2; sr.scale.setScalar(0.45); sno.scale.setScalar(0.85)
  const rods = [[-8.6, 7.7, 0.6], [-8.2, 8.2, -1.9], [0.4, 13.6, 0.4]].map(([x, z, r], i) => { const g = kit.group(root, x, ICE + 0.026, z), d = doll(kit, g, COATS[(i * 4 + 3) % 10], { hat: ['#d8402f', '#f4f1ea', '#c9a26a'][i], trousers: '#2b2b36' }), a = limb(kit, d, COATS[(i * 4 + 3) % 10], 1); g.rotation.y = r; d.scale.setScalar(0.48); d.position.y = 0.03; kit.box(g, '#8a5a3a', 0.12, 0.08, 0.12); a.rotation.x = -1.15; kit.disk(g, '#2f4a78', 0.05, 0.004, 0.03, 0, 0.26, 0.05, 14); kit.rod(a, '#c99a62', [0.02, -0.17, 0], [0.02, -0.28, 0.16], 0.008); return a })

  // ---------- in the air ----------
  const wings = [['#f07a2e', '#ffffff'], ['#2f6fae', '#f0b428']].map(([a, b], i) => { const g = kit.live(root); for (let k = -4; k <= 4; k++) { const u = k / 4, y = 0.62 - 0.26 * u * u, m = kit.box(g, k % 2 ? a : b, 0.17, 0.03, 0.3 - 0.1 * u * u, u * 0.62, y, 0); m.rotation.z = -u * 0.75; if (k % 2 === 0) kit.rod(g, '#59617a', [u * 0.6, y, 0], [Math.sign(u) * 0.03, 0.06, 0], 0.003) } const d = kit.group(g, 0, -0.1, 0); d.scale.setScalar(0.42); kit.lathe(d, COATS[i * 3 + 1], [[0, 0], [0.1, 0], [0.08, 0.18], [0, 0.22]], 0, 0.14, 0, 8); kit.ball(d, '#f4f1ea', 0.095, 0, 0.44, 0); kit.box(d, '#23304a', 0.15, 0.07, 0.24, 0, 0.12, 0.13); for (const s of [-1, 1]) kit.box(d, '#f0b428', 0.04, 0.015, 0.6, s * 0.06, 0.02, 0.26); return g })
  const clouds = [[-11, 8.4, -10, 1.1], [10, 8.9, -13, 1.3], [14, 7.6, -5, 0.8]].map(([x, y, z, s]) => ({ g: kit.cloud(root, x, y, z, s, '#ffe9dc'), x })), v = new T.Vector3(), w = new T.Vector3()

  // Trains stop in Åre, right by the hill. That is the whole idea. Everybody else gives way.
  every(manners([
    { on: day, size: [0.32, 0.1], first: true, place: (t) => { const L = rail.long, mid = L * 0.43, k = t % 62, d = k < 24 ? mid * ramp(k, 0, 24) ** 0.9 : k < 32 ? mid : mid + (L - mid) * ramp(k, 32, 58) ** 1.1; day.forEach((c, i) => { const s = d + (1 - i) * 0.66; c.visible = s > 0.35 && s < L - 0.35; rail.put(c, s, 0, 0.034, 0.2) }) } },
    { on: coach, size: [0.27, 0.075], place: (t) => { const L = loop.long, k = (t * 0.3) % (L * 2), b = k > L; loop.put(coach, Math.min(L - 0.3, Math.max(0.3, b ? L * 2 - k : k)), b ? -0.05 : 0.05, 0.004, 0.14); says(coach, b ? 1 : 0); if (b) coach.rotateY(Math.PI) } },
    ...cars.map((g, i) => ({ on: g, size: [0.11, 0.045] as [number, number], place: (t: number) => { const L = e14.long, home = i % 2, s = (t * 0.5 + (i * L) / 7 + i * 0.7) % L; g.visible = s > 0.3 && s < L - 0.3; e14.put(g, home ? L - s : s, home ? -0.08 : 0.08, 0.004); if (home) g.rotateY(Math.PI) } })),
  ]))
  // On the slopes whoever comes from behind has to look out.
  every(manners(crowd.map(({ g, l, at, v: sp, w: q, a, s }) => ({ on: g, size: [0.09, 0.1] as [number, number], place: (t: number) => { const k = (at + (t * sp) / (l.length * 0.2)) % 1, [x, z] = track(l, k, a, q, s), [u, p] = track(l, k + 0.35 / l.length, a, q, s), y = ground(x, z), y2 = ground(u, p), d = Math.hypot(u - x, p - z); g.visible = k > 0.008 && k < 0.985; if (d > 1e-4) g.rotation.set(Math.atan2(y - y2, d), Math.atan2(u - x, p - z), -0.35 * Math.cos((k * (l.length - 1) * 0.2 * q) / 3 + s), 'YXZ'); g.position.set(x, y + 0.02, z) } }))))
  every((t) => {
    // The cable car: one up, one down, and a stop at each end.
    { const T0 = 34, k = (t + 8) % (T0 * 2), f = k < T0 ? ramp(k, 0, T0 - 6) : 1 - ramp(k - T0, 0, T0 - 6); big.put(cabins[0], lerp(0.012, 0.988, f), 1); big.put(cabins[1], lerp(0.988, 0.012, f), -1); cabins[1].rotation.y = big.turn }
    // Up by lift, down on skis: the chairs come back empty.
    lifts.forEach(({ l, kind, on }) => on.forEach((g, i) => { const s = (i / on.length + (t * 0.32) / (l.long * 2)) % 1, up = s < 0.5; l.put(g, up ? s * 2 : 2 - s * 2, up ? 1 : -1); if (g.userData.riders) g.userData.riders.visible = up; if (kind === 'tow') { const r = towed[i]; if (r) { r.visible = up && s > 0.02 && s < 0.485; r.position.set(g.position.x, ground(g.position.x, g.position.z) + 0.012, g.position.z); r.rotation.y = l.turn } } }))
    // At each end the kicksled stops, and is turned round once.
    sled.forEach(({ g, j, s }) => { const L = j.long, go = L / 0.2, T = go + 2.5, k = (t + s * T * 2) % (T * 2), b = k >= T, q = k % T, f = Math.min(1, q / go), d = b ? L * (1 - f) : L * f, h = part(q, go + 0.4, go + 2.3), side = 0.07 * (b ? 1 : -1) * (1 - 2 * h); j.at(Math.max(0, d - 0.12), w); j.at(Math.min(L, d + 0.12), v); const dx = v.x - w.x, dz = v.z - w.z, l = Math.hypot(dx, dz) || 1; j.at(d, v); g.position.set(v.x - (dz / l) * side, v.y + 0.006, v.z + (dx / l) * side); g.rotation.y = Math.atan2(dx, dz) + (b ? Math.PI : 0) + Math.PI * h })
    skaters.forEach((d, i) => { const s = (i / 6) * rink.long + t * (0.42 + 0.0 * i), side = 0.12 * Math.sin(t * 2.6 + i * 2); rink.at(s, v); rink.at(s + 0.05, w); const dx = w.x - v.x, dz = w.z - v.z, l = Math.hypot(dx, dz) || 1; d.position.set(v.x - (dz / l) * side, v.y + 0.004, v.z + (dx / l) * side); d.rotation.set(0.22, Math.atan2(dx, dz) + 0.3 * Math.cos(t * 2.6 + i * 2), 0.16 * Math.cos(t * 2.6 + i * 2), 'YXZ') })
    { const s = t * 0.85; long.put(sledge, s, 0, 0.002, 0.12); long.put(line, s, 0, 0.002, 0.2); team.forEach((d, i) => { long.put(d.g, s + 0.55 + Math.floor(i / 2) * 0.36, i % 2 ? 0.065 : -0.065, 0.0, 0.08); d.run(t * 13 + i * 1.9) }) }
    far.put(sno, t * 0.75, 0, 0.004, 0.1); rods.forEach((a, i) => (a.rotation.x = -1.15 - 0.14 * Math.max(0, Math.sin(t * 1.3 + i * 2)) * part(Math.sin(t * 0.23 + i), 0.3, 0.6)))
    wings.forEach((g, i) => { const k = (t / 70 + i * 0.5) % 1, a = k * TAU * 2.5 + i * 2, r = 1.7 + 0.5 * i, cx = lerp(i ? 1.5 : -3, i ? -6.4 : -8.8, k), cz = lerp(-5.5, i ? 10.8 : 9.4, k), y = lerp(9.2, ICE + 0.16, k ** 2.2), x = cx + r * Math.cos(a) * (1 - k * 0.6), z = cz + r * Math.sin(a) * (1 - k * 0.6); g.position.set(x, Math.max(y, ground(x, z) + 0.75 * (1 - part(k, 0.9, 1)) + 0.1), z); g.rotation.set(0, Math.atan2(-Math.sin(a), Math.cos(a)), 0.3 * (1 - k), 'YXZ'); g.visible = k > 0.01 && k < 0.995 })
    clouds.forEach(({ g, x }, i) => (g.position.x = x + 0.7 * Math.sin(t * 0.05 + i * 3)))
  })
}

// The big things of Åre, and what they do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, face, limb, show } from '../../shared'
import { FALL, GOAL, PEAK, PISTES, SQUARE, UPPER, level, ways } from './land'
import type place from './location'
import { BROWN, H, SNOW, carriage, fall, lodge, summit, valley } from './models'

export type Cue = [number, () => void]
export type Falls = ReturnType<typeof fall>
export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number }
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights(world: Stage) { railway(world); skutan(world); race(world); return tannforsen(world) }

// ---------- Bergbanan ----------
function railway({ kit, root, ground, sound, sparks, act }: Stage) {
  const [ax, az] = SQUARE, [bx, bz] = UPPER, len = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / len, dz = (bz - az) / len, from = 0.36, to = len - 0.1, y0 = level(SQUARE)
  const g = kit.live(root), house = kit.group(root, ax, y0, az); house.rotation.y = Math.atan2(-dx, -dz); valley(kit, house)
  { const u = kit.group(root, bx + dx * 0.1, 0, bz + dz * 0.1); u.position.y = ground(u.position.x, u.position.z) + 0.02; u.rotation.y = Math.atan2(-dx, -dz); lodge(kit, u, 0.5, 0.3, 0.42, BROWN, 1); kit.box(u, '#23262f', 0.3, 0.26, 0.02, 0, 0, 0.215) }
  // The line: as even as they could make it in 1908, single track, with room for two in the middle.
  const N = 60, dots = Array.from({ length: N + 1 }, (_, i) => { const d = lerp(from, to, i / N), x = ax + dx * d, z = az + dz * d; return { x, z, y: Math.max(ground(x, z), ground(x - dz * 0.12, z + dx * 0.12), ground(x + dz * 0.12, z - dx * 0.12)) + 0.02 } })
  const road = ways.way('e14').dots, over = (x: number, z: number) => road.reduce((b, p) => { const d = Math.hypot(p.x - x, p.z - z); return d < b.d ? { d, y: p.y } : b }, { d: 9, y: 0 }); for (const p of dots) { const o = over(p.x, p.z); if (o.d < 0.34) p.y = Math.max(p.y, o.y + 0.23) }
  for (let k = 0; k < 40; k++) for (let i = 1; i < N; i++) dots[i].y = Math.max(dots[i].y, (dots[i - 1].y + dots[i + 1].y) / 2)
  const way = journey(dots), side = (s: number) => 0.165 * hold(s / way.long, 0.33, 0.44, 0.56, 0.67), v = V(0, 0, 0)
  const strip = (off: (s: number) => number, wide: number, c: string, up: number) => { const pos: number[] = []; let old: number[][] | undefined; for (let i = 0; i <= N * 2; i++) { const s = (i / N / 2) * way.long; way.at(s, v); const o = off(s), e = (k: number, y: number) => [v.x - dz * (o + k), y, v.z + dx * (o + k)], now = [e(wide, v.y + up), e(-wide, v.y + up)]; if (old) for (const q of [old[0], now[0], old[1], old[1], now[0], now[1]]) pos.push(...q); old = now } const b = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); const m = kit.mesh(root, b, c); return m }
  for (const k of [-1, 1]) { strip((s) => k * side(s), 0.1, '#8b8794', 0.0); for (const r of [-0.055, 0.055]) strip((s) => k * side(s) + r, 0.009, '#4b525e', 0.03); strip((s) => k * side(s), 0.005, '#23262f', 0.022) }
  for (let i = 1; i < N; i++) { way.at((i / N) * way.long, v); const o = side((i / N) * way.long), b = kit.box(root, '#5a4c4e', 0.05, 0.014, 0.2 + 2 * o, v.x, v.y - 0.002, v.z); b.rotation.y = Math.atan2(-dz, dx); if (i % 3 === 0) { const f = ground(v.x, v.z), o = over(v.x, v.z).d; if (o < 0.4) kit.box(root, '#5c6474', 0.2, 0.035, 0.26, v.x, v.y - 0.045, v.z).rotation.y = Math.atan2(-dz, dx); if (v.y - f > 0.05 && o > 0.24) kit.box(root, '#8f8c8f', 0.12, v.y - f + 0.06, 0.24, v.x, f - 0.07, v.z).rotation.y = Math.atan2(-dz, dx) } }

  const cars = [carriage(kit, g), carriage(kit, g)], END = way.long - 0.45, START = 0.45, seat = (s: number, i: number) => { way.put(cars[i], s, (i ? -1 : 1) * side(s), 0.03, 0.28) }
  // Guests in 1910. Most of them have come for the curling; one has brought skis, and is asked about them.
  const gent = (p: T.Object3D, c: string, x: number, z: number, look: Parameters<typeof doll>[3]) => { const d = doll(kit, p, c, look), a = limb(kit, d, c, 1); d.scale.setScalar(0.42); d.position.set(x, 0.09, z); return { d, a } }, party = kit.live(cars[0]), other = kit.live(cars[1])
  const up = [gent(party, '#3a3440', 0.345, -0.05, { hat: '#23262f', tall: true, trousers: '#5a5f70' }), gent(party, '#7a4a3a', 0.35, 0.06, { hat: '#5a3a2a', trousers: '#4a4650' }), gent(party, '#2f6fae', -0.345, 0.04, { hat: '#f4f1ea', trousers: '#2b2b36' })], down = [gent(other, '#8a4a6a', 0.35, -0.05, { hat: '#f4f1ea', skirt: '#5a3050', hair: '#e2c069' }), gent(other, '#4a6a58', 0.345, 0.06, { hat: '#23262f', tall: true })]
  for (const s of [-0.03, 0.03]) kit.box(party, '#c98a4a', 0.012, 0.36, 0.03, -0.41, 0.1, 0.04 + s) // the one with the skis
  const stone = kit.live(g), rock = (p: T.Object3D) => { kit.disk(p, '#8d9399', 0.075, 0.05, 0, 0, 0, 0.07, 14); kit.disk(p, '#b04a3c', 0.03, 0.02, 0, 0.05, 0, 0.03, 10); kit.box(p, '#33302f', 0.07, 0.014, 0.018, 0.015, 0.075, 0) }; rock(stone); const chief = doll(kit, g, '#2b3a5a', { hat: '#2b3a5a', trousers: '#2b3a5a', hair: '#c9c5bd' }), wave = limb(kit, chief, '#2b3a5a', 1), aim = kit.live(g)
  const cx = ax + dz * 0.46 + dx * 0.42, cz = az - dx * 0.46 + dz * 0.42, cy = ground(cx, cz) + 0.01; let last = 0
  const slide = (s: number, o: number) => { way.at(s, v); const x = v.x - dz * o, z = v.z + dx * o; stone.position.set(x, Math.max(ground(x, z), v.y - 0.03) + 0.012, z) }
  act('railway', g, {
    seconds: 15,
    cues: [[0.5, () => { sound.note(79, { voice: 'glass', dur: 0.5, vol: 0.12 }); sound.note(79, { voice: 'glass', dur: 0.5, vol: 0.1, delay: 0.25 }) }], ...Array.from({ length: 7 }, (_, i): Cue => [1.2 + i * 1.05, () => { sound.hiss({ from: 240, to: 200, dur: 1, vol: 0.06 }); sound.tune(['60:.5 64:.5 67:.5 64:.5', '62:.5 65:.5 69:.5 65:.5'][i % 2], { bpm: 126, voice: 'wood', vol: 0.09 }) }]), [4.9, () => sound.tune('72:.5 76:.5', { bpm: 200, voice: 'brass', vol: 0.06 })], [9.4, () => sound.hiss({ from: 900, to: 1500, dur: 2.6, vol: 0.09 })], [12.2, () => { sound.note(48, { voice: 'wood', dur: 0.2, vol: 0.3 }); sparks.burst(stone.position.clone(), { n: 14, colors: ['#ffffff', '#e4ecfb'], up: 0.6, speed: 0.6 }) }], [13.3, () => sound.tune('67:.5 64:.5 60:1', { bpm: 170, voice: 'wood', vol: 0.12 })]],
    play(t, dt = 0) {
      const go = t > 0, k = ramp(t, 1, 8.6), join = dt ? 1 - ramp(t, 0, 0.9) : 0, a = lerp(lerp(START, END, k), last, join * (t ? 1 : 0)); seat(a, 0); seat(START + END - a, 1); party.visible = other.visible = go
      const hi = hold(t, 4.3, 4.7, 5.3, 5.8); for (const [i, { a: arm, d }] of [...up, ...down].entries()) { arm.rotation.x = -0.2 - 2.4 * hi * (i === 2 ? 0.4 : 1); d.rotation.y = (i < 3 ? 1 : -1) * lerp(1.2, 0.3 * (i % 2), hi) + (i > 2 ? 3 : 0) } // hats off, twice a trip
      // Somebody put the stone down for a moment, on a hill.
      show(stone, go ? hold(t, 8.6, 8.9, 14.2, 14.8) : 0, 1.4); const f = part(t, 9.3, 12.2), s = lerp(way.long - 0.2, 0.2, f * f * 0.6 + f * 0.4); slide(s, -0.46 + 0.03 * Math.sin(f * 14) * f); stone.rotation.y = f * 13; aim.position.set(lerp(ax + dx * len * 0.5, stone.position.x, ramp(t, 8.6, 9.6)), lerp(dots[30].y + 0.2, stone.position.y + 0.1, ramp(t, 8.6, 9.6)), lerp(az + dz * len * 0.5, stone.position.z, ramp(t, 8.6, 9.6))); if (!go) aim.position.set(ax + dx * len * 0.5, dots[30].y + 0.2, az + dz * len * 0.5)
      // The station master has seen this before.
      show(chief, go ? hold(t, 8.4, 9, 14.3, 14.9) : 0, 0.46); const lift = hold(t, 11.75, 12.05, 12.5, 12.9); chief.position.set(cx + 0.12 * dx, cy + 0.1 * lift, cz + 0.12 * dz); face(chief, t < 12.6 ? dx : 0.3, t < 12.6 ? dz : 1); wave.rotation.x = -0.2 - 2.5 * hold(t, 13.1, 13.4, 14, 14.4) + 0.3 * Math.sin(t * 9) * hold(t, 13.2, 13.4, 14, 14.3)
    },
    idle(t, dt) { const T0 = 24, k = t % (T0 * 2), f = k < T0 ? ramp(k, 3, T0 - 3) : 1 - ramp(k - T0, 3, T0 - 3); const goal = lerp(START, END, f); last += last ? Math.max(-1.2 * dt, Math.min(1.2 * dt, goal - last)) : goal; seat(last, 0); seat(START + END - last, 1) },
    focus: 0.1, look: aim, walk: [[0, -76, 29, 1.15], [8.5, -72, 27, 1], [10, -60, 32, 0.85], [15, -68, 27, 0.68]], photo: 4.9,
  })
}

// ---------- waffles at the top ----------
function skutan({ kit, root, sound, act }: Stage) {
  const g = kit.live(root, PEAK[0], level(PEAK), PEAK[1]); g.rotation.y = -0.1; summit(kit, kit.group(g))
  const waffle = (p: T.Object3D, s = 1) => { const w = kit.live(p); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU, h = kit.group(w, Math.sin(a) * 0.05 * s, 0, Math.cos(a) * 0.05 * s); h.rotation.y = a; for (const k of [-1, 1]) kit.disk(h, i % 2 ? '#e0a63c' : '#d99a30', 0.03 * s, 0.016 * s, k * 0.02 * s, 0, 0.022 * s, 0.03 * s, 9); kit.box(h, '#e0a63c', 0.045 * s, 0.016 * s, 0.045 * s, 0, 0, 0.0) } kit.ball(w, '#ffffff', 0.036 * s, 0, 0.022 * s, 0, 0.022 * s); kit.ball(w, '#c8233a', 0.024 * s, 0.03 * s, 0.022 * s, 0.018 * s, 0.014 * s); return w }
  const keeper = kit.live(g), man = doll(kit, keeper, '#d8402f', { hat: '#23304a', trousers: '#2b2b36' }), arms = [-1, 1].map((s) => limb(kit, man, '#d8402f', s)), pack = kit.live(keeper, 0, 0.1, -0.12); man.scale.setScalar(1)
  // Everything has to come up here on a back.
  const load = [['#c98a4a', 0.2, 0.12], ['#f4f1ea', 0.17, 0.13], ['#2f6fae', 0.19, 0.1], ['#e8d9b0', 0.18, 0.05], ['#e8d9b0', 0.18, 0.05]].map(([c, w, h], i, l) => { const y = l.slice(0, i).reduce((s, q) => s + (q[2] as number), 0.06), b = kit.live(pack, 0, y, 0); kit.box(b, c as string, w as number, (h as number) - 0.008, 0.16); if (i > 2) for (let k = 0; k < 6; k++) kit.ball(b, '#fff4e2', 0.026, -0.055 + (k % 3) * 0.055, 0.052, k < 3 ? -0.035 : 0.035, 0.03); if (i === 1) kit.box(b, '#5b8fc0', 0.174, 0.035, 0.164, 0, 0.045, 0); return b }); { const can = kit.group(load[4], 0, 0.08, 0); kit.disk(can, '#b9c0ca', 0.055, 0.12, 0, 0, 0, 0.055, 12); kit.disk(can, '#b9c0ca', 0.035, 0.04, 0, 0.12, 0, 0.04, 12) }
  const bench = kit.group(g, 0.3, 0, 0.3); kit.box(bench, '#8a6246', 0.46, 0.02, 0.11, 0, 0.075, 0); for (const s of [-1, 1]) kit.box(bench, '#6b4a38', 0.03, 0.075, 0.1, s * 0.18, 0, 0); kit.box(bench, '#b98a52', 0.42, 0.02, 0.1, 0, 0.13, 0.16); for (const s of [-1, 1]) kit.box(bench, '#6b4a38', 0.02, 0.13, 0.08, s * 0.17, 0, 0.16)
  const guests = [['#f0b428', '#5fb0d8'], ['#3f9a7a', '#f4f1ea']].map(([c, h], i) => { const d = doll(kit, bench, c, { hat: h, trousers: '#33384a', hair: i ? '#e2c069' : '#6d4630' }), a = limb(kit, d, c, i ? 1 : -1); d.scale.setScalar(0.42); d.position.set(i ? 0.11 : -0.11, 0.035, 0.0); return { d, a } }), plates = [-0.11, 0.11].map((x) => { const p = kit.live(bench, x, 0.151, 0.16); kit.disk(p, '#ffffff', 0.075, 0.008, 0, 0, 0, 0.08, 16); const w = waffle(p, 0.75); w.position.y = 0.01; return { p, w } }), kite = waffle(g, 1.0), tray = kit.live(keeper, 0, 0.2, 0.17); kit.disk(tray, '#ffffff', 0.13, 0.012, 0, 0, 0, 0.14, 16); waffle(tray, 1.35).position.y = 0.014
  const aim = kit.live(g), raven = kit.gull(g, 0, 0, 0, 0.75, '#1f1f29'), puffs = Array.from({ length: 5 }, () => { const p = kit.live(g); kit.ball(p, '#ffffff', 0.07); return p }), snow = Array.from({ length: 16 }, () => { const s = kit.live(g); kit.box(s, '#ffffff', 0.2, 0.006, 0.006); return s })
  const PATH = journey([[-0.95, -0.25, 1.05], [-0.7, 0.0, 0.62], [-0.4, 0.0, 0.42], [-0.13, 0.0, 0.36]].map(([x, y, z]) => ({ x, y, z }))), v = V(0, 0, 0), w = V(0, 0, 0), GUST = [1.6, 3.2, 8.9]
  act('skutan', g, {
    seconds: 15,
    cues: [...GUST.map((q, i): Cue => [q - 0.2, () => sound.hiss({ from: 300, to: 1300, dur: 1.5, vol: 0.13 + 0.03 * i })]), ...Array.from({ length: 8 }, (_, i): Cue => [0.5 + i * 0.5, () => sound.note(38 + (i % 2) * 2, { voice: 'wood', dur: 0.08, vol: 0.12 })]), [4.9, () => { sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.25 }); sound.hiss({ from: 4000, to: 2500, dur: 1.6, vol: 0.06 }) }], [7.4, () => sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 220, voice: 'wood', vol: 0.14 })], [9.2, () => sound.glide(500, 1100, { dur: 0.9, vol: 0.05 })], [10.35, () => { for (const d of [0, 0.22]) sound.note(46, { voice: 'brass', dur: 0.1, vol: 0.13, delay: d }) }], [12.6, () => { for (const d of [0, 0.2, 0.4]) sound.note(47, { voice: 'brass', dur: 0.09, vol: 0.12, delay: d }) }], [13.4, () => sound.tune('74:.5 71:.5 67:1', { bpm: 200, voice: 'wood', vol: 0.12 })]],
    play(t) {
      const go = t > 0, s = PATH.long * (0.08 + 0.92 * part(t, 0, 4.4)), gust = GUST.reduce((q, a) => q + hop(t, a - 0.1, a + 1.1), 0), inside = (t > 5.3 && t < 7.1) || t > 14.3; PATH.at(s, v); PATH.at(Math.min(PATH.long, s + 0.05), w)
      // Up, against the wind, with breakfast for forty.
      const out = ramp(t, 7.1, 7.6), serve = ramp(t, 7.6, 8.1), home = ramp(t, 13.6, 14.3); keeper.visible = go && !inside; keeper.scale.setScalar(0.47); keeper.position.set(t < 7 ? v.x : lerp(lerp(-0.13, 0.02, serve), -0.13, home), (t < 7 ? v.y : 0) + 0.012 * Math.abs(Math.sin(t * 9)) * (t < 4.4 || out * (1 - serve) ? 1 : 0), t < 7 ? lerp(v.z, 0.24, ramp(t, 4.9, 5.3)) : lerp(lerp(0.24, 0.42, out), 0.26, home)); if (t < 4.4) face(keeper, w.x - v.x, w.z - v.z); else keeper.rotation.y = t < 7 ? Math.PI : lerp(lerp(0.2, 1.4, serve), Math.PI, home) ; keeper.rotation.z = 0.2 * gust * (t < 5 ? 1 : 0) - 0.05 * Math.sin(t * 4.5) * (t < 4.4 ? 1 : 0); arms.forEach((a, i) => (a.rotation.x = t < 5 ? -0.7 + 0.2 * Math.sin(t * 9 + i * 3) : -1.3 + (i ? 1.0 : 1.0) * ramp(t, 8.1, 8.4)))
      pack.visible = t < 5.3; load.forEach((b, i) => { b.position.x = 0.028 * i * Math.sin(t * 4.5 - i * 0.5) * (go ? 1 : 0) + 0.03 * i * gust; b.rotation.z = 0.05 * i * Math.sin(t * 4.5 - i * 0.6) }); tray.visible = t > 7 && t < 8.25
      puffs.forEach((p, i) => { const k = ((t - 5) * 0.55 + i / 5) % 1; show(p, t > 5 + i * 0.3 && t < 9 ? hop(k, 0, 1) : 0, 0.6 + 0.8 * k); p.position.set(-0.02 + 0.5 * k * k, 0.52 + 0.45 * k, -0.22) })
      // One waffle leaves the table.
      const fly = part(t, 9.0, 10.4), gone = t > 9; plates.forEach(({ p, w: food }, i) => { show(p, !go || t > 14.7 ? 0 : hold(t, 8.0, 8.25, 14, 14.5)); show(food, i ? (gone ? pop(part(t, 13.3, 13.7)) : 1) : 1 - 0.7 * ramp(t, 11, 13)) }); show(kite, gone && t < 13.2 ? 1 - 0.95 * ramp(t, 11.7, 13.1) : 0); const mast = V(0.42, 1.24, -0.35), air = V(0.41, 0.16, 0.46).lerp(V(-0.25, 1.35, 0.35), fly); air.x += 0.2 * Math.sin(fly * 11); const carried = ramp(t, 10.4, 11.5)
      const bird = V(1.9, 1.9, -0.6).lerp(V(-0.25, 1.4, 0.35), ramp(t, 9.2, 10.4)).lerp(mast, carried); if (t > 13.4) bird.lerp(V(-1.6, 2.3, -0.8), part(t, 13.4, 14.8)); raven.visible = go && t > 9.1 && t < 14.8; raven.position.copy(bird); raven.rotation.set(0, t < 10.4 ? Math.PI * 1.05 : t < 11.5 ? 0.6 : t < 13.4 ? 3.6 : Math.PI, t > 11.6 && t < 13.2 ? -0.35 * Math.max(0, Math.sin(t * 11)) : 0, 'YXZ'); raven.flap(t > 11.5 && t < 13.4 ? 0.2 : t * 17)
      if (t > 10.4) { kite.position.copy(bird).add(V(-0.1 * Math.cos(raven.rotation.y) * -1, 0.0, -0.13 * Math.sin(raven.rotation.y))) } else kite.position.copy(air); kite.rotation.set(t < 10.4 ? t * 7 : 1.2, t * 3 * (1 - carried), 0)
      aim.position.set(0.05, 0.36 + 0.8 * hold(t, 9.0, 9.9, 12.9, 13.7), 0.1)
      guests.forEach(({ d, a }, i) => { const up = hold(t, 9.2, 9.6, 13, 13.4); d.rotation.set(-0.35 * up, up * (i ? -0.2 : 0.2) + 0.25 * Math.sin(t * 0.8 + i * 2) * (1 - up), 0); a.rotation.x = -0.9 - 0.4 * Math.sin(t * 5 + i) * hold(t, 8.3, 8.6, 9, 9.2) - (i ? 1.8 * hold(t, 9.2, 9.5, 10.6, 11) : 0) })
      snow.forEach((q, i) => { const k = (t * 1.1 + dice(i, 1)) % 1; q.visible = gust > 0.1; q.position.set(-1.1 + 2.4 * k, 0.06 + 0.9 * dice(i, 2), -0.6 + 1.3 * dice(i, 3)); q.scale.setScalar(0.5 + gust) })
    },
    focus: 0.076, look: aim, walk: [[0, 7, 13], [15, -4, 15]], photo: 10.3,
  })
}

// ---------- the race hill ----------
function race({ kit, root, ground, sound, sparks, act }: Stage) {
  const l = PISTES.gast, [gx, gz] = GOAL, y0 = level(GOAL), g = kit.live(root), n = l.length - 1, spotAt = (s: number, o: number): P2 => { const q = Math.min(n - 0.001, Math.max(0, s * n)), i = Math.floor(q), [x, z] = l[i], [u, v] = l[i + 1], d = Math.hypot(u - x, v - z) || 1; return [lerp(x, u, q - i) - ((v - z) / d) * o, lerp(z, v, q - i) + ((u - x) / d) * o] }
  // Gates, a start hut, a finish, and people with cowbells.
  const GATES = 11, bend = (s: number) => 0.14 * Math.sin(s * GATES * Math.PI + Math.PI / 2) * Math.min(1, s * 8, (1 - s) * 8)
  for (let i = 1; i < GATES; i++) { const s = i / GATES, [x, z] = spotAt(s, bend(s) * 0.35), c = i % 2 ? '#d8302f' : '#2f5fc0', [u, w] = spotAt(s + 0.01, bend(s) * 0.35), f = kit.group(root, x, ground(x, z), z); f.rotation.y = Math.atan2(u - x, w - z); kit.rod(f, c, [0, -0.03, 0], [0, 0.26, 0], 0.009); kit.rod(f, c, [(i % 2 ? 1 : -1) * 0.13, -0.05, 0], [(i % 2 ? 1 : -1) * 0.13, 0.26, 0], 0.009); kit.box(f, c, 0.12, 0.08, 0.006, (i % 2 ? 1 : -1) * 0.065, 0.15, 0) }
  { const [x, z] = spotAt(0, 0), h = kit.group(root, x, ground(x, z), z - 0.1); h.rotation.y = 0.35; kit.box(h, '#8a4436', 0.4, 0.32, 0.24, 0, -0.06, -0.12); kit.box(h, SNOW, 0.46, 0.05, 0.36, 0, 0.26, -0.08); kit.box(h, '#23262f', 0.2, 0.2, 0.02, 0, 0, 0.0) }
  const stage = kit.group(root, gx, y0, gz); for (const s of [-1, 1]) { kit.rod(stage, '#d8302f', [s * 0.48, -0.03, -0.35], [s * 0.48, 0.5, -0.35], 0.022); for (let i = 0; i < 6; i++) kit.box(stage, i % 2 ? '#f4f1ea' : '#2f5fc0', 0.02, 0.09, 0.2, s * 0.85, 0, -0.4 + i * 0.2) } kit.box(stage, '#d8302f', 1.0, 0.13, 0.03, 0, 0.42, -0.35); const sign = kit.sign(stage, 'MÅL', 0.115, 0, 0.485, -0.332, { bg: '#d8302f', ink: '#ffffff', font: '700 88px Arial, sans-serif' }); sign.position.y = 0.485
  const bank = kit.group(root, gx + 0.98, y0, gz - 0.05); for (let i = 0; i < 3; i++) kit.box(bank, ['#8b93a8', '#7b8498', '#6d768c'][i], 0.16, 0.08 + i * 0.09, 1.0, i * 0.16, -0.03, 0); const fans = Array.from({ length: 14 }, (_, i) => { const r = i % 3, d = doll(kit, g, ['#d8402f', '#2f6fae', '#f0b428', '#3f9a7a', '#f4f1ea', '#e0679a'][i % 6], { hat: ['#2f5fc0', '#f0c42a', '#d8402f'][(i * 2) % 3], trousers: '#33384a' }), a = limb(kit, d, '#f0b428', -1); kit.cone(a, '#c9a24a', 0.035, 0.05, -0.02, -0.24, 0, 8); d.scale.setScalar(0.42); const y = y0 + 0.05 + r * 0.09; d.position.set(gx + 0.98 + r * 0.16, y, gz - 0.42 + (i * 0.073) % 0.92); d.rotation.y = -Math.PI / 2; return { d, a, y } })
  // 1954 in a jumper, 2007 and 2019 in as little as possible.
  const racer = (i: number) => { const p = kit.live(g), b = kit.live(p), old = !i, c = ['#23304a', '#d8302f', '#2f6fc0'][i], len = old ? 0.98 : 0.66; for (const s of [-1, 1]) { const k = kit.group(p, s * 0.06, 0, 0); kit.box(k, old ? '#b9854a' : i === 1 ? '#f0c42a' : '#23262f', 0.045, 0.016, len, 0, 0, 0.04); kit.box(k, old ? '#b9854a' : '#d8302f', 0.04, 0.014, 0.09, 0, 0.014, len / 2 + 0.05).rotation.x = -0.5; kit.box(k, old ? '#5a3a28' : '#23262f', 0.06, 0.06, 0.11, 0, 0.015, 0) ; kit.rod(p, old ? '#33302f' : c, [s * 0.06, 0.06, 0], [s * 0.05, 0.14, 0.05], 0.036); kit.rod(p, old ? '#33302f' : c, [s * 0.05, 0.14, 0.05], [s * 0.045, 0.21, 0], 0.04) }
    b.position.y = 0.19; kit.lathe(b, c, [[0, 0], [0.1, 0], [0.1, 0.09], [0.078, 0.19], [0, 0.22]], 0, 0, 0, 12); if (old) for (const [y, q] of [[0.1, '#f4f1ea'], [0.14, '#d8302f']] as const) kit.disk(b, q, 0.098 - (y - 0.1) * 0.3, 0.018, 0, y, 0, 0.095 - (y - 0.1) * 0.3, 12); else kit.box(b, '#ffffff', 0.12, 0.1, 0.02, 0, 0.05, 0.095)
    kit.ball(b, '#f0c09a', 0.086, 0, 0.275, 0.01); if (old) { kit.ball(b, '#d8c08a', 0.092, 0, 0.3, -0.015, 0.075); kit.ball(b, '#d8302f', 0.09, 0, 0.325, -0.01, 0.06); kit.ball(b, '#ffffff', 0.028, 0, 0.395, -0.01) } else { kit.ball(b, i === 1 ? '#f0c42a' : '#f4f1ea', 0.1, 0, 0.3, -0.01, 0.088); kit.box(b, '#23262f', 0.14, 0.045, 0.03, 0, 0.285, 0.085) } for (const s of [-1, 1]) kit.ball(b, '#241d2b', 0.011, s * 0.032, 0.28, 0.092)
    const arms = [-1, 1].map((s) => { const a = limb(kit, b, c, s); a.position.y = 0.16; kit.rod(a, '#8b93a8', [s * 0.02, -0.17, 0.04], [s * 0.05, -0.2, -0.32], 0.007); return a }), medals = Array.from({ length: 3 }, (_, k) => { const m = kit.live(b, (k - 1) * 0.055, 0.06 - (k === 1 ? 0.03 : 0), 0.125); kit.disk(m, '#f0c42a', 0.045, 0.012, 0, 0, 0, 0.045, 14).rotation.x = Math.PI / 2; kit.rod(m, '#2f6fc0', [0, 0.04, 0], [-(k - 1) * 0.02, 0.13, -0.05], 0.008); return m }); return { p, b, arms, medals } }
  const all = [0, 1, 2].map(racer), RUN = [[1.0, 9.6], [3.0, 6.7], [4.7, 8.0]], REST: P2[] = [[0, 0.28], [-0.42, 0.3], [0.42, 0.3]], focus = kit.live(g)
  act('race', g, {
    seconds: 15.5,
    cues: [...RUN.map(([q]): Cue => [q - 0.05, () => { for (let k = 0; k < 3; k++) sound.note(k === 2 ? 88 : 76, { voice: 'glass', dur: 0.1, vol: 0.09, delay: k * 0.16 - 0.3 > 0 ? k * 0.16 - 0.3 : 0 }) }]), [1.4, () => sound.hiss({ from: 700, to: 900, dur: 7, vol: 0.05 })], [3.2, () => sound.hiss({ from: 1200, to: 2200, dur: 3.2, vol: 0.09 })], [4.9, () => sound.hiss({ from: 1300, to: 2500, dur: 3, vol: 0.1 })], ...[6.7, 8, 9.6].map((q, i): Cue => [q, () => { sparks.burst(V(gx + REST[(i + 1) % 3][0], y0 + 0.06, gz + REST[(i + 1) % 3][1]), { n: i === 2 ? 40 : 18, colors: ['#ffffff', '#e8f0fb'], up: 0.8, speed: 0.9 }); for (let k = 0; k < (i === 2 ? 14 : 6); k++) sound.note(80 + (k * 5) % 7, { voice: 'glass', dur: 0.12, vol: 0.05, delay: k * 0.09 }) }]), ...[10.9, 11.5, 12.1].map((q, i): Cue => [q, () => { sound.note(67 + i * 4, { voice: 'brass', dur: 0.3, vol: 0.1 }); sound.note(43 - i * 2, { voice: 'wood', dur: 0.1, vol: 0.2 }) }]), [13, () => sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 180, voice: 'brass', vol: 0.1 })]],
    play(t) {
      all.forEach(({ p, b, arms, medals }, i) => {
        const [a, z] = RUN[i], k = part(t, a, z), s = i ? lerp(k * k * 0.35 + k * 0.65, k, 0.3) : k, o = bend(s) * (i ? 1 : 1.25) + (i - 1) * 0.02, [x, q] = spotAt(s, o), [u, w] = spotAt(s + 0.012, bend(s + 0.012) * (i ? 1 : 1.25) + (i - 1) * 0.02), y = ground(x, q), ahead = ground(u, w), d = Math.hypot(u - x, w - q) || 1, stop = ramp(t, z - 0.05, z + 0.5), on = t > a - 0.4 && t < 15.3
        p.visible = on && t > 0; p.scale.setScalar(0.5 * (t > 14.8 ? 1 - 0.98 * ramp(t, 14.8, 15.3) : 1)); p.position.set(lerp(x, gx + REST[i][0], stop), lerp(y, y0, stop) + 0.014, lerp(q, gz + REST[i][1], stop)); const wiggle = Math.cos(s * GATES * Math.PI + Math.PI / 2), turnTo = i && t > 8.6 ? (i === 1 ? 1 : -1) * 1.2 : 0.1; p.rotation.set(Math.atan2(y - ahead, d) * (1 - stop), lerp(Math.atan2(u - x, w - q), turnTo, ramp(t, z, z + 0.6)), -(i ? 0.6 : 0.3) * wiggle * (k > 0 && k < 1 ? 1 : 0), 'YXZ')
        // The two new ones have time to stand about before he comes.
        const bow = i ? 0 : 0.26 * ramp(t, 10.9, 11.1) + 0.26 * ramp(t, 11.5, 11.7) + 0.3 * ramp(t, 12.1, 12.35) - 0.55 * ramp(t, 12.9, 13.3); b.rotation.x = lerp(i ? 1.0 : 0.3, 0, ramp(t, z - 0.1, z + 0.4)) + bow; b.position.y = 0.19 - (i ? 0.03 : 0) * (1 - stop); medals.forEach((m, j) => { const at = 10.9 + j * 0.6, f = part(t, at - 0.35, at); show(m, !i && f > 0 ? 1 : 0, 1.15); m.position.y = 0.06 - (j === 1 ? 0.03 : 0) + 0.9 * (1 - f * f) })
        const cheer = i ? hold(t, 9.7, 10, 10.6, 10.9) : hold(t, 13, 13.4, 14.5, 14.8), hand = i ? hold(t, 12.4, 12.8, 14.4, 14.8) : 0; arms.forEach((m, j) => m.rotation.set(-0.7 * (1 - stop) - 2.6 * cheer - 1.4 * hand * ((i === 1) === (j === 1) ? 1 : 0), 0, (j ? 1 : -1) * (0.5 * cheer)))
      })
      const joy = Math.max(hold(t, 6.5, 6.8, 7.4, 7.8), hold(t, 7.9, 8.1, 8.6, 9), hold(t, 9.3, 9.6, 11, 11.5) * 1.6, hold(t, 12.9, 13.2, 14.6, 15)); fans.forEach(({ d, a, y }, i) => { d.position.y = y + 0.035 * joy * Math.abs(Math.sin(t * 9 + i)); a.rotation.x = -0.4 - 1.9 * Math.min(1, joy) + 0.6 * Math.sin(t * 22 + i) * Math.min(1, joy) })
      const [fx, fz] = spotAt(lerp(0.12, 1, part(t, 3, 6.6)), 0); focus.position.set(lerp(fx, gx + 0.1, ramp(t, 6, 7)), ground(fx, fz) + 0.2, lerp(fz, gz + 0.2, ramp(t, 6, 7)))
    },
    idle(t) { fans.forEach(({ d, y }, i) => (d.position.y = y + 0.012 * Math.max(0, Math.sin(t * 2.5 + i * 1.3)))) },
    focus: 0.12, look: focus, walk: [[0, -4, 26, 1.05], [3.2, -4, 26, 1.05], [7, 6, 24, 0.95], [15.5, 10, 22, 0.8]], photo: 12.6,
  })
}

// ---------- Tännforsen ----------
function tannforsen(world: Stage): Falls {
  const { kit, root, sound, sparks, act, night, every } = world, site = kit.group(root, FALL.x, FALL.foot, FALL.z); site.rotation.y = FALL.turn; const f = fall(kit, site), g = kit.live(site)
  kit.area(site, '#d6e6f4', ([[-1.3, 0.2], [1.3, 0.2], [1.1, 1.2], [0.5, 1.75], [-0.4, 1.7], [-1.1, 1.1]] as P2[]), { y: -0.02, h: 0.035 })
  const LOOK = [['#d8402f', '#f4f1ea', '#ffd27a'], ['#f0b428', '#2f6fae', '#ffe0a0'], ['#3f9a7a', '#d8402f', '#ffc86a']], trio = LOOK.map(([c, h, w]) => { const d = doll(kit, g, c, { hat: h, trousers: '#33384a' }), a = limb(kit, d, c, 1), lamp = kit.live(a, 0.02, -0.2, 0.03); kit.box(lamp, '#33302f', 0.05, 0.012, 0.05, 0, 0.03, 0); kit.ball(lamp, kit.lit(w), 0.032); const shine = kit.live(g); kit.halo(shine, w, 1.0, 0, 0, 0, { always: true, strength: 0.42 }); d.scale.setScalar(0.5); return { d, a, shine } }), beard = kit.live(trio[2].d, 0, 0.4, 0.08); for (let i = 0; i < 5; i++) kit.cone(beard, '#dff3f7', 0.018, 0.07 + 0.03 * (i % 2), -0.05 + i * 0.025, 0, 0.0, 5).rotation.x = Math.PI
  const spike = kit.live(g), S = V(0.78, 0, 0.24); kit.cone(spike, '#c4eaee', 0.06, 0.42, 0, 0, 0, 7).rotation.x = Math.PI; let glow = 0
  // In from the right, where the ice is thin, along behind it, and out the same way.
  const WAY = journey([[1.15, 1.25], [0.95, 0.75], [0.72, 0.42], [0.62, 0.05], [0.4, -0.36], [0, -0.4], [-0.45, -0.4], [-0.85, -0.38]].map(([x, z]) => ({ x, y: 0.03, z }))), v = V(0, 0, 0), w = V(0, 0, 0), NOTES = [60, 67, 76]
  act('tannforsen', g, {
    seconds: 15,
    cues: [...Array.from({ length: 9 }, (_, i): Cue => [0.7 + i * 0.4, () => sound.note(96 + (i % 3) * 3, { voice: 'glass', dur: 0.12, vol: 0.03 })]), [0.3, () => sound.hiss({ from: 220, to: 180, dur: 13, vol: 0.05 })], ...NOTES.map((n, i): Cue => [5 + i * 0.9, () => { sound.note(n, { voice: 'organ', dur: 3.4 - i * 0.9, vol: 0.09 }); sound.note(n + 12, { voice: 'glass', dur: 1.6, vol: 0.05 }) }]), [8.6, () => sound.note(91, { voice: 'brass', dur: 0.5, vol: 0.08 })], [9.2, () => sound.glide(1500, 500, { dur: 0.35, vol: 0.05 })], [9.6, () => { sound.note(86, { voice: 'glass', dur: 0.8, vol: 0.16 }); sound.note(40, { voice: 'wood', dur: 0.15, vol: 0.25 }); sparks.burst(site.localToWorld(S.clone().setY(0.06)), { n: 24, colors: ['#ffffff', '#c4eaee', '#9fdbe2'], up: 0.9, speed: 0.7, size: 0.03 }) }], [13.6, () => sound.tune('72:.5 76:.5 79:1', { bpm: 190, voice: 'glass', vol: 0.09 })]],
    play(t) {
      trio.forEach(({ d, a, shine }, i) => {
        const deep = WAY.long * (0.98 - i * 0.13), s = deep * ramp(t, 0.5 + i * 0.5, 4.2 + i * 0.35) - (deep - 0.12 - (2 - i) * 0.24) * ramp(t, 10.3 + (2 - i) * 0.35, 13 + (2 - i) * 0.25) + (2 - i) * 0.2 * (1 - ramp(t, 0.5, 2)), back = t > 10.2, still = t > 4.4 && t < 10.2, moving = (t > 0.5 && t < 4.4) || (t > 10.3 && t < 13); WAY.at(s, v); WAY.at(s + 0.05, w); d.visible = t > 0; show(d, t > 0 ? hold(t, 0, 0.4, 14.4, 14.9) : 0, 0.5); d.position.set(v.x, v.y + 0.012 * Math.abs(Math.sin(t * 8 + i)) * (moving ? 1 : 0), v.z); if (still || t > 13) face(d, 0.1 * (1 - i), 1); else face(d, (w.x - v.x) * (back ? -1 : 1), (w.z - v.z) * (back ? -1 : 1))
        const sing = hold(t, 5 + i * 0.9, 5.3 + i * 0.9, 8.9, 9.1), hush = hold(t, 9.55, 9.7, 10.1, 10.3); d.rotation.x = -0.25 * sing; a.rotation.x = -1.0 - 1.4 * sing + 0.5 * hush; d.scale.y = Math.max(0.01, d.scale.y * (1 + 0.06 * sing * Math.sin(t * 20)))
        shine.visible = t > 0.4 && t < 14.4; shine.position.set(v.x, 0.32 + 0.16 * sing, Math.max(v.z, 0.32)); shine.scale.setScalar(0.7 + 1.3 * sing + 0.1 * Math.sin(t * 9 + i))
      })
      glow = 0.9 * hold(t, 2.4, 4.4, 10.4, 12.2) + 1.1 * hold(t, 5, 7.4, 8.9, 9.3)
      // One note too many.
      const drop = part(t, 9.2, 9.6); show(spike, t > 0 && t < 14.9 ? (t < 9.2 ? 1 : 1 - ramp(t, 14.3, 14.8)) : 0); spike.position.set(S.x, lerp(H * 0.52, -0.1, drop * drop), S.z); spike.rotation.z = 0.12 * drop + 0.1 * boing(t, 9.6, 30, 6); show(beard, t > 9.8 ? 1 : 0); f.ice.position.x = 0.006 * Math.sin(t * 70) * hold(t, 8.6, 8.7, 9, 9.3)
    },
    focus: 0.102, look: [0.0, 0.46, 0.2], walk: [[0, 2, 12], [15, 9, 14]], photo: 7.6,
  })
  every(() => { f.inner.emissiveIntensity = Math.max(0.1 + 0.4 * night(), glow) })
  return f
}

// The sights along the water and on the way to Östermalm.
import { TAU, boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type * as T from 'three'
import type { Kit } from '@/engine/kit'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { COPPER, GOLD, SLATE, WHITE, dramaten, hip, museum, panes } from '../models'
import { ground, ways } from './ground'
import { type Stage, board, pad, prop, spot, tick } from './stage'

export function moreSights(s: Stage) { opera(s); robbery(s); judges(s); hallwyl(s); strindberg(s) }

const crown = (kit: Kit, p: T.Object3D, x = 0, y = 0, z = 0) => prop(kit, p, x, y, z, (o) => { kit.disk(o, GOLD, 0.07, 0.03, 0, 0, 0, 0.078, 12); for (let i = 0; i < 6; i++) kit.cone(o, GOLD, 0.02, 0.06, 0.066 * Math.cos((i / 6) * TAU), 0.025, 0.066 * Math.sin((i / 6) * TAU), 5) })

/** The Royal Opera lifts its roof. Inside is a masked ball that has to move to America. */
function opera({ kit, root, sound, act }: Stage) {
  const X = 4.49, Z = 4.77, base = kit.group(root, X, ground(X, Z) - 0.01, Z), wall = '#dcc7a0'; base.rotation.y = 0.45
  for (const [w, d, x, z, n, m] of [[0.42, 0.92, -0.62, 0, 4, 8], [0.42, 0.92, 0.62, 0, 4, 8], [0.84, 0.12, 0, -0.4, 7, 0], [0.84, 0.1, 0, 0.41, 7, 0]] as const) { const o = kit.group(base, x, 0, z), h = d < 0.5 && z > 0 ? 0.2 : 0.42; kit.box(o, wall, w, h, d); kit.box(o, WHITE, w + 0.02, 0.02, d + 0.02, 0, h - 0.01, 0); panes(kit, o, w, d, h > 0.3 ? [0.05, 0.22] : [0.05], n, m, [0.05, 0.11]); if (d > 0.5) { hip(kit, o, COPPER, w, d, 0.1, h + 0.01, 0.7) } }
  for (let i = 0; i < 5; i++) { kit.disk(base, WHITE, 0.018, 0.2, -0.85, 0.18, -0.24 + i * 0.12, 0.018, 8); kit.box(base, '#5a4636', 0.02, 0.13, 0.07, -0.835, 0, -0.24 + i * 0.12) } kit.box(base, WHITE, 0.07, 0.03, 0.6, -0.85, 0.38, 0); kit.box(base, '#c9b48c', 0.06, 0.18, 0.6, -0.85, 0, 0)
  const g = kit.live(base, 0, 0, 0), floor = 0.2; kit.box(g, '#9a6a44', 0.84, floor, 0.7, 0, 0, 0.01); kit.box(g, '#8a2f3a', 0.82, 0.2, 0.02, 0, floor, -0.32); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) kit.ball(g, '#b8324a', 0.045, s * (0.3 + i * 0.045), floor + 0.1, -0.29, 0.1, 0.02); for (let k = 0; k < 3; k++) { kit.box(g, GOLD, 0.03, 0.012, 0.5, s * 0.4, floor + 0.07 + k * 0.05, 0) } }
  const lamp = prop(kit, g, 0, 0.78, 0, (o) => { kit.ring(o, GOLD, 0.1, 0.008).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) kit.ball(o, kit.lit('#ffe9a8'), 0.016, 0.1 * Math.cos((i / 8) * TAU), 0.025, 0.1 * Math.sin((i / 8) * TAU)); kit.halo(o, '#ffd98a', 0.9, 0, 0, 0, { always: true, strength: 0.45 }) })
  const roof = kit.live(g, 0, 0.42, 0); kit.box(roof, wall, 0.86, 0.02, 0.84); kit.box(roof, wall, 0.6, 0.2, 0.56, 0, 0.02, 0); kit.box(roof, WHITE, 0.62, 0.02, 0.58, 0, 0.21, 0); hip(kit, roof, COPPER, 0.62, 0.58, 0.1, 0.23, 0.55); panes(kit, roof, 0.6, 0.56, [0.07], 5, 5, [0.05, 0.09])
  const GOWNS = ['#3f7fc0', '#e0a03c', '#5a9a6c', '#c97aa0', '#8a5a9a', '#e0503c'], guests = GOWNS.map((c, i) => { const a = actor(kit, g, c, { skirt: i % 2 ? c : undefined, trousers: '#33333c', hair: ['#f1ede2', '#5a4030', '#e2c07a'][i % 3], size: 0.42 }); kit.box(a.d, '#1d1a20', 0.14, 0.035, 0.03, 0, 0.425, 0.075); return a })
  const king = actor(kit, g, '#f4f1e6', { trousers: '#f4f1e6', hair: '#c9c2b6', size: 0.5 }), star = prop(kit, king.d, 0.05, 0.28, 0.1, (o) => { kit.ball(o, GOLD, 0.03, 0, 0, 0, 0.03, 0.01) }), gold = crown(kit, king.d, 0, 0.49, 0), hat = prop(kit, king.d, 0, 0.5, 0, (o) => { kit.disk(o, '#26262e', 0.15, 0.02, 0, 0, 0, 0.15, 3); kit.ball(o, '#26262e', 0.08, 0, 0.02, 0, 0.05) }), coat = prop(kit, king.d, 0, 0, 0, (o) => kit.lathe(o, '#2f5f4a', [[0.145, 0.09], [0.128, 0.22], [0.085, 0.37], [0, 0.38]], 0, 0, 0, 12))
  const censor = actor(kit, g, '#26262e', { hat: '#26262e', trousers: '#26262e', size: 0.56 }), stamp = prop(kit, g, 0, 0, 0, (o) => { kit.disk(o, '#8a5a34', 0.03, 0.09, 0, 0.03, 0); kit.disk(o, '#c0392f', 0.07, 0.03) }), place = ['STOCKHOLM 1792', 'BOSTON', 'STOCKHOLM'].map((n, i) => board(kit, g, n, 0.13, 0, 0.8, -0.3, i === 1 ? '#2f5f8a' : '#8a2f3a', '#fbf0d8')), no = board(kit, g, 'NO', 0.24, 0, 0.66, 0.3, '#fbf5e4', '#c0392f')
  const beat = 0.5, waltz = (from: number, n: number, low: number) => Array.from({ length: n }, (_, i) => cue(from + i * beat, () => { sound.note(low + [0, 7, 7][i % 3], { voice: 'organ', dur: 0.3, vol: i % 3 ? 0.03 : 0.06 }); if (i % 3 !== 1) sound.note(low + 24 + [0, 4, 7, 5, 2, 4][i % 6], { voice: 'glass', dur: 0.5, vol: 0.08 }) }))
  act('opera', base, {
    seconds: 17, solo: true,
    cues: [cue(0.5, () => sound.glide(180, 300, { dur: 1.1, vol: 0.05 })), ...waltz(1.5, 7, 50), tick(sound, 5.4, 36, 0.22, 'bell', 2.4), cue(8, () => sound.note(43, { voice: 'wood', dur: 0.3, vol: 0.25 })), ...waltz(10.2, 6, 53), cue(13.8, () => sound.tune('62:.5 66:.5 69:.5 74:1.5', { bpm: 150, voice: 'brass', vol: 0.09 }))],
    play(t) {
      const open = ramp(t, 0.5, 1.5) * (1 - ramp(t, 15.8, 16.7)); roof.position.set(0, 0.42 + 1.0 * open, -0.55 * open); roof.rotation.x = -0.35 * open; const dark = hold(t, 5.3, 5.5, 7.4, 8); show(lamp, open * (1 - dark))
      const dance = t < 5.4 ? t : t < 10 ? 5.4 : t - 4.6, still = hold(t, 5.3, 5.6, 9.9, 10.2); guests.forEach((a, i) => { const u = dance * 0.8 + (i / 6) * TAU, r = lerp(1, 1.12, still); a.at(Math.cos(u) * 0.3 * r, floor + 0.015 * Math.abs(Math.sin(dance * 6.3)) * (1 - still), Math.sin(u) * 0.2 * r, still > 0.5 ? Math.atan2(-Math.cos(u), -Math.sin(u)) : -u + (i % 2 ? 0.5 : -0.5)); a.arms(0.3 + 0.8 * (1 - still), 0.3 + 0.8 * (1 - still)) })
      // The shot is a light that goes out. Then only his star is left on the floor.
      const gone = hold(t, 5.4, 5.7, 9.3, 9.8); king.seen(1 - gone); king.at(0, floor, 0.02, 0.5 * Math.sin(dance * 1.6) * (1 - still)); king.arms(0.3 + 0.7 * (1 - still), 0.5); const am = hold(t, 9.3, 9.8, 13.2, 13.5); show(gold, 1 - am); show(star, 1 - am); show(hat, am); show(coat, am)
      place.forEach((o, i) => show(o, pop(part(t, [1.5, 8.9, 13.5][i], [1.9, 9.3, 13.9][i])) * (1 - ramp(t, [7.6, 13.1, 15.6][i], [7.9, 13.4, 16][i]))))
      const c = hold(t, 6.6, 7, 9.2, 9.6), hit = ramp(t, 7.7, 8) * (1 - ramp(t, 8.1, 8.5)); censor.seen(c); censor.at(0.3, floor, 0.2, -0.5); censor.arms(0.3, 2.4 - 1.3 * hit); show(stamp, c); stamp.position.set(0.16, floor + 0.34 - 0.2 * hit, 0.3); show(no, pop(part(t, 8, 8.2)) * (1 - ramp(t, 9.1, 9.5))); no.rotation.z = 0.16
    },
    focus: 0.11, look: [0, 0.45, 0.05], walk: [[0, 8, 40], [15, 24, 36]], photo: 3.4,
  })
}

/** The Nationalmuseum, five minutes to five: out at the front, across the road, and away. */
function robbery({ kit, root, sound, sparks, act }: Stage) {
  const X = 11.54, Z = 7.11, turn = -0.88, g = kit.live(root, X, ground(X, Z) + 0.01, Z), house = museum(kit, g); house.position.y = -0.018; house.scale.setScalar(1.3)
  g.rotation.y = turn; const up = (z: number) => { const q = ways.near(g.position.x + Math.sin(turn) * z, g.position.z + Math.cos(turn) * z); return q.d < 0.02 ? 0.035 : 0 }
  const frame = (o: T.Object3D, n: number, s = 1) => { const q = kit.group(o); q.scale.setScalar(s); kit.box(q, GOLD, 0.15, 0.18, 0.02, 0, -0.09, 0); kit.box(q, ['#4a3226', '#9fc4d4', '#d9b48e'][n], 0.11, 0.14, 0.024, 0, -0.07, 0); kit.ball(q, ['#e0b48a', '#f0c8a8', '#f0c8a8'][n], 0.026, 0, 0.015, 0.012, 0.032, 0.008); kit.ball(q, ['#6a4a30', '#8a4a2a', '#3a5a9a'][n], 0.04, 0, -0.04, 0.012, 0.028, 0.008); kit.box(q, ['#26201c', '#c0392f', '#26304a'][n], 0.055, 0.018, 0.012, 0, 0.042, 0.012) }
  const men = [0, 1, 2].map((i) => { const a = actor(kit, g, ['#33363c', '#3a3f4a', '#2f2f36'][i], { trousers: '#26262e', hat: '#1d1a20', size: 0.5 }); kit.ball(a.d, '#1d1a20', 0.088, 0, 0.42, -0.006, 0.085); kit.box(a.d, '#f0c09a', 0.1, 0.03, 0.03, 0, 0.43, 0.075); return a }), loot = [0, 1, 2].map((i) => prop(kit, g, 0, 0, 0, (o) => frame(o, i)))
  const boat = prop(kit, g, 0, 0, 0, (o) => { kit.area(o, '#f4f6f6', [[-0.3, -0.11], [0.12, -0.12], [0.36, 0], [0.12, 0.12], [-0.3, 0.11]], { y: -0.02, h: 0.1, soft: false }); kit.box(o, '#8a5a34', 0.34, 0.012, 0.16, -0.08, 0.08, 0); kit.box(o, '#26303f', 0.05, 0.13, 0.08, -0.33, 0, 0); kit.box(o, kit.glass(), 0.02, 0.08, 0.16, 0.12, 0.08, 0) }), wake = Array.from({ length: 8 }, () => prop(kit, g, 0, 0, 0, (o) => kit.ball(o, '#ffffff', 0.05, 0, 0, 0, 0.018)))
  const bang = [-1, 1].map((s) => prop(kit, g, s * 1.15, 0.5, -0.5, (o) => { kit.halo(o, '#ff9a4a', 0.8, 0, 0, 0, { always: true, strength: 0.7 }); for (let i = 0; i < 6; i++) kit.ball(o, ['#8d8790', '#a59fa8'][i % 2], 0.1, 0.1 * Math.cos(i), 0.05 * i, 0.1 * Math.sin(i)) })), nails = Array.from({ length: 9 }, (_, i) => prop(kit, g, 0, 0, 0, (o) => { kit.rod(o, '#9aa3ad', [0, 0, 0], [0, 0.05, 0], 0.005); kit.disk(o, '#9aa3ad', 0.012, 0.005, 0, 0.05, 0, 0.012, 8); o.rotation.set(1.2 * Math.sin(i * 3), i, 1.2 * Math.cos(i * 5)) }))
  const agent = actor(kit, g, '#3a4a6a', { hat: '#8a7a5a', trousers: '#33363c', size: 0.54 }), badge = board(kit, g, 'FBI', 0.13, 0.25, 0.62, 0.95, '#24466e', '#ffe27a'), case_ = prop(kit, g, 0, 0, 0, (o) => { kit.box(o, '#6a4a34', 0.2, 0.13, 0.05); kit.rod(o, '#4a3528', [-0.03, 0.15, 0], [0.03, 0.15, 0], 0.008) }), Q = 1.0, W = 1.5
  const sea = -g.position.y + 0.03
  act('museum', g, {
    seconds: 16,
    cues: [cue(0.9, () => sound.hiss({ from: 300, to: 60, dur: 0.8, vol: 0.2 })), cue(1.5, () => sound.hiss({ from: 300, to: 60, dur: 0.8, vol: 0.2 })), ...Array.from({ length: 12 }, (_, i) => tick(sound, 2.6 + i * 0.19, 42 + (i % 2) * 3, 0.1)), ...[3.9, 4.0, 4.15, 4.25].map((t) => tick(sound, t, 92, 0.06, 'glass', 0.1)), cue(5.9, () => sound.glide(70, 150, { dur: 3.4, vol: 0.09, type: 'sawtooth' })), cue(6, () => sound.hiss({ from: 800, to: 1600, dur: 3, vol: 0.07 })), tick(sound, 11.6, 67, 0.12, 'glass', 0.5), cue(13, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 170, voice: 'bell', vol: 0.11 }); sparks.burst(spot(g, 0, 0.8, 0.5), { n: 22, colors: [GOLD, '#ffffff'], up: 0.6 }) })],
    play(t) {
      bang.forEach((o, i) => { const k = part(t, 0.9 + i * 0.6, 2.6 + i * 0.6); show(o, Math.sin(Math.min(1, k * 1.15) * Math.PI) * 1.1); o.position.y = 0.5 + 0.4 * k })
      const away = ramp(t, 5.9, 9.4); boat.visible = t > 2 && t < 9.6; boat.scale.setScalar(Math.max(0.01, hold(t, 2, 2.5, 9, 9.5))); const bx = 0.25 - 3.1 * away * away, bz = W + 0.35 * away; boat.position.set(bx, sea + 0.01 * Math.sin(t * 4), bz); boat.rotation.set(0, Math.PI - 0.1 - 0.15 * away, 0.1 * away)
      men.forEach((a, i) => { const s = 2.5 + i * 0.3, k = part(t, s, s + 2.1), j = part(t, s + 2.2, s + 2.6), x0 = (i - 1) * 0.16; if (j <= 0) { const z = lerp(0.46, Q, k); a.at(x0 + 0.1 * k, up(z) + 0.03 * Math.abs(Math.sin(t * 15 + i)), z, 0); a.arms(1.2, 1.2) } else { const sx = bx + 0.02 + (i - 1) * 0.12; a.at(lerp(x0 + 0.1, sx, j), lerp(up(Q), sea + 0.07, j) + 0.18 * hop(j, 0, 1), lerp(Q, bz, j), j < 1 ? 0 : -Math.PI / 2); a.arms(j < 1 ? 1.2 : 0.9) } a.seen(hold(t, s - 0.25, s, 9, 9.4)); const o = loot[i]; if (t < 10) { show(o, hold(t, s - 0.2, s, 9, 9.4) * 0.9); o.position.copy(a.d.position); o.position.y += 0.22; const dz = j < 1 ? 0.11 : 0; o.position.z += dz; if (j >= 1) o.position.x -= 0.08; o.rotation.y = a.d.rotation.y } })
      nails.forEach((o, i) => { const k = part(t, 3.8 + i * 0.07, 4.3 + i * 0.07); o.position.set(-0.3 + (i % 5) * 0.17, 0.04 + 0.2 * hop(k, 0, 1), 0.58 + (i % 3) * 0.07); show(o, k > 0 ? 1 - ramp(t, 9, 9.6) : 0) })
      wake.forEach((o, i) => { const k = (t * 1.3 + i / 8) % 1; o.position.set(bx + 0.34 + 0.6 * k, sea - 0.02, bz + (i % 2 ? 0.14 : -0.14) * (0.4 + k)); show(o, away > 0.02 && away < 0.97 ? 1 - k : 0) })
      // 2005: somebody would like to buy it.
      const late = hold(t, 10.2, 10.7, 15, 15.6); agent.seen(late); agent.at(0.05, 0, lerp(0.95, 0.9, ramp(t, 11, 12)), lerp(0, Math.PI, ramp(t, 12.3, 12.7))); agent.arms(0.3, 0.4 + 1.2 * hold(t, 11.3, 11.7, 14.5, 15)); show(case_, late); case_.position.set(0.2, 0, 0.93); show(badge, pop(part(t, 11.4, 11.8)) * (1 - ramp(t, 14.8, 15.3)))
      if (t > 10) loot.forEach((o, i) => { const k = ramp(t, 12.6 + i * 0.3, 13.5 + i * 0.3); show(o, pop(part(t, 11.6 + i * 0.2, 12 + i * 0.2)) * (1.1 + 0.5 * k) * (1 - ramp(t, 15.2, 15.7))); o.position.set(lerp(0.05 + (i - 1) * 0.16, (i - 1) * 0.36, k), lerp(0.34, 0.52, k) + 0.15 * hop(k, 0, 1), lerp(1.02, 0.5, k)); o.rotation.y = 0 })
    },
    focus: 0.11, look: [0, 0.38, 0.55], walk: [[0, -30, 40], [9.5, -44, 36]], photo: 4.1,
  })
}

/** Dramaten: the committee reads a play. The author is behind the pillar. */
function judges({ kit, root, sound, sparks, act }: Stage) {
  const X = 10.45, Z = -1.35, turn = -0.39, house = dramaten(kit, root); house.position.set(X, ground(X, Z) - 0.008, Z); house.rotation.y = turn; house.scale.setScalar(1.25)
  const g = pad(kit, root, 10.72, -0.66, 0.98, 0.5, turn, '#c9a06a', '#f1eee4'); for (let i = 0; i < 5; i++) kit.box(g, i % 2 ? '#b98e58' : '#c9a06a', 0.94, 0.004, 0.09, 0, 0, -0.18 + i * 0.09)
  kit.box(g, '#7a4a30', 0.5, 0.018, 0.16, -0.06, 0.13, 0.02); for (const x of [-0.27, 0.15]) kit.rod(g, '#5a3424', [x, 0, 0.02], [x, 0.13, 0.02], 0.014); for (let i = 0; i < 2; i++) { kit.rod(g, GOLD, [-0.2 + i * 0.28, 0.14, 0.0], [-0.2 + i * 0.28, 0.2, 0.0], 0.006); kit.ball(g, kit.glow('#ffd98a', '#ffe9b0'), 0.014, -0.2 + i * 0.28, 0.21, 0) }
  kit.disk(g, '#f1eee4', 0.06, 0.5, 0.4, 0, -0.1, 0.055, 14); kit.box(g, GOLD, 0.15, 0.03, 0.15, 0.4, 0.5, -0.1)
  const C = ['#4a6a9a', '#b8506a', '#5a8a5a', '#b9853c'], jury = C.map((c, i) => { const a = actor(kit, g, c, { skirt: i % 2 ? c : undefined, trousers: '#f1ede2', hair: '#f1ede2', size: 0.46 }); kit.ball(a.d, '#f1ede2', 0.05, 0, 0.44, -0.08, 0.05); return a }), seat = (i: number) => -0.29 + i * 0.155
  const king = actor(kit, g, '#33363c', { trousers: '#33363c', hair: '#c9c2b6', hat: '#26262e', size: 0.5 }), gold = crown(kit, king.d, 0, 0.5, 0), play = prop(kit, g, 0, 0, 0, (o) => { kit.box(o, '#fbf5e4', 0.1, 0.022, 0.13); kit.box(o, '#c0392f', 0.102, 0.024, 0.02, 0, 0, 0) })
  const say = ['? ? ?', 'copycat', 'no comment', 'never met them'].map((n, i) => board(kit, g, n, 0.088, seat(i) + 0.02, 0.44 + (i % 2) * 0.1, 0.1, '#fffaf0', '#33251d')), at = [3.4, 5.6, 7.8, 10]
  act('dramaten', g, {
    seconds: 15.5,
    cues: [...Array.from({ length: 6 }, (_, i) => tick(sound, 0.8 + i * 0.22, 52 + (i % 2) * 2, 0.05)), tick(sound, 2.5, 45, 0.16, 'wood', 0.2), ...at.flatMap((t, i) => [cue(t - 0.5, () => sound.hiss({ from: 3200, to: 2400, dur: 0.25, vol: 0.05 })), cue(t, () => sound.tune(['64:.5 63:1', '67:.25 67:.25 64:.5', '60:1', '72:.5 71:.5 69:1'][i], { bpm: 150, voice: 'wood', vol: 0.14 }))]), cue(12.6, () => { sound.tune('67:.5 67:.25 67:.25 72:1 76:1.5', { bpm: 170, voice: 'brass', vol: 0.09 }); sparks.burst(spot(g, 0.3, 0.55, 0.05), { n: 18, colors: [GOLD, '#ffffff'], up: 0.5 }) })],
    play(t) {
      const a = ramp(t, 0.6, 2.3), b = ramp(t, 2.7, 3.3), c = ramp(t, 12.1, 12.6), home = ramp(t, 14.6, 15.3); king.at(lerp(lerp(lerp(0.42, 0.24, a), 0.43, b), 0.3, c) + 0.12 * home, 0.01 * Math.abs(Math.sin(t * 14)) * (a < 1 || (b > 0 && b < 1) ? 1 : 0), lerp(lerp(lerp(-0.02, 0.1, a), -0.17, b), 0.13, c) - 0.15 * home, lerp(lerp(-1.4, 1.8, b), -0.5, c) + 0.12 * Math.sin(t * 2)); king.seen(hold(t, 0.3, 0.7, 14.7, 15.2)); king.arms(0.3 + 2 * c, a < 1 ? 1.4 : 0.3 + 2 * c); king.d.rotation.z = -0.22 * hold(t, 3.6, 4, 11.6, 12); show(gold, pop(part(t, 12.4, 12.8)))
      let who = 0; at.forEach((s, i) => { if (t > s - 0.9) who = i }); const from = Math.max(0, who - 1), k = ramp(t, at[who] - 0.9, at[who] - 0.4), px = who ? lerp(seat(from), seat(who), k) : lerp(0.2, seat(0), k); show(play, hold(t, 0.4, 0.8, 14.6, 15.1)); if (t < 2.4) play.position.set(king.d.position.x - 0.1, 0.16, king.d.position.z + 0.05); else play.position.set(px, 0.17 + 0.05 * hop(k, 0, 1), 0.02); play.rotation.y = 0.2 * Math.sin(px * 9)
      jury.forEach((j, i) => { const me = hold(t, at[i] - 0.5, at[i] - 0.2, at[i] + 1.3, at[i] + 1.6), wow = hold(t, 12.6, 12.8, 14.4, 14.8); j.at(seat(i), 0.05 * hop(t, 12.6, 12.9), -0.1, 0.9 * wow); j.arms(0.5 + 0.9 * me + 1.9 * wow, 0.5 + 0.9 * me + (i === 2 ? 1.2 * me : 0) + 1.9 * wow); j.d.rotation.z = (i === 0 ? 0.2 : i === 3 ? -0.18 : 0) * me; j.d.rotation.x = 0.15 * me })
      say.forEach((o, i) => show(o, pop(part(t, at[i], at[i] + 0.3)) * (1 - ramp(t, at[i] + 1.7, at[i] + 2))))
    },
    idle(t) { jury.forEach((j, i) => j.arms(0.5 + 0.1 * Math.sin(t * 1.5 + i))) },
    focus: 0.082, look: [0, 0.27, 0.02], walk: [[0, -10, 30], [14, -22, 32]], photo: 13,
  })
}

/** Hallwylska palatset: a house, one thing at a time. */
function hallwyl({ kit, root, sound, sparks, act }: Stage) {
  const X = 8.19, Z = -1.57, t0 = 0.1, h = kit.group(root, X + 0.0, ground(X, Z) - 0.01, Z - 0.16), c = '#c9b89c'; h.rotation.y = t0
  kit.box(h, c, 1.12, 0.52, 0.26); kit.box(h, '#b3a287', 1.16, 0.03, 0.3, 0, 0.5, 0); hip(kit, h, SLATE, 1.12, 0.26, 0.06, 0.53, 0.8); for (let i = 0; i < 9; i++) { kit.box(h, kit.window, 0.06, 0.13, 0.27, -0.48 + i * 0.12, 0.33, 0); kit.disk(h, kit.window, 0.03, 0.27, -0.48 + i * 0.12, 0.46, -0.135, 0.03, 10).rotation.x = Math.PI / 2; kit.box(h, kit.window, 0.05, 0.12, 0.27, -0.48 + i * 0.12, 0.1, 0) } for (let i = 0; i < 10; i++) kit.rod(h, '#efe4cc', [-0.54 + i * 0.12, 0.3, 0.14], [-0.54 + i * 0.12, 0.48, 0.14], 0.008)
  const g = pad(kit, root, 8.21, -1.3, 1.16, 0.38, t0, '#a8705a', '#8f867a'); kit.box(g, '#8a2f3a', 0.7, 0.006, 0.2, 0.05, 0, 0.0)
  const lady = actor(kit, g, '#3a3344', { skirt: '#3a3344', hair: '#c9c2b6', size: 0.54 }); kit.ball(lady.d, '#c9c2b6', 0.055, 0, 0.5, -0.02); kit.ring(lady.d, WHITE, 0.06, 0.012, 0, 0.355, 0).rotation.x = Math.PI / 2; kit.rod(lady.R, '#f4f1e6', [0.02, -0.19, 0.02], [0.05, -0.08, 0.1], 0.008); kit.box(lady.L, '#8a2f3a', 0.12, 0.015, 0.15, 0, -0.2, 0.05)
  const things: [string, (o: T.Group) => void][] = [
    ['1', (o) => { kit.ball(o, '#f0d9c0', 0.055, 0, 0.045, 0, 0.045, 0.06); for (let i = 0; i < 4; i++) kit.ring(o, '#d99a7a', 0.05 - i * 0.011, 0.006, 0, 0.045, 0.015 + i * 0.014) }],
    ['2 147', (o) => { kit.lathe(o, '#3f6fa5', [[0, 0], [0.035, 0], [0.05, 0.07], [0.03, 0.13], [0.022, 0.15], [0.034, 0.17]], 0, 0, 0, 14); kit.ring(o, WHITE, 0.045, 0.006, 0, 0.08, 0).rotation.x = Math.PI / 2 }],
    ['pig + dog', (o) => { kit.ball(o, '#eda0a8', 0.055, -0.03, 0.06, 0, 0.045, 0.04); kit.ball(o, '#eda0a8', 0.03, 0.03, 0.075, 0); kit.disk(o, '#d9808a', 0.014, 0.015, 0.055, 0.068, 0).rotation.z = -1.57; for (const x of [-0.06, 0]) kit.box(o, '#c97a84', 0.014, 0.03, 0.05, x, 0, 0); kit.ball(o, '#8a5a34', 0.028, 0.1, 0.05, 0, 0.022, 0.02); kit.ball(o, '#8a5a34', 0.018, 0.125, 0.07, 0); kit.rod(o, GOLD, [-0.03, 0.06, 0.04], [-0.03, 0.06, 0.07], 0.005); kit.box(o, GOLD, 0.035, 0.015, 0.006, -0.03, 0.053, 0.07) }],
    ['cake', (o) => { kit.disk(o, '#e8eef0', 0.07, 0.008); kit.cut(o, '#e9c98a', [[-0.045, 0], [0.045, 0], [0.045, 0.06], [-0.045, 0.06]], 0.07, 0, 0.008, 0); kit.box(o, WHITE, 0.094, 0.02, 0.074, 0, 0.066, 0); kit.box(o, '#b8324a', 0.092, 0.01, 0.072, 0, 0.034, 0); kit.ball(o, '#d9304a', 0.014, 0, 0.095, 0) }],
    ['beard', (o) => { kit.box(o, '#8a5a34', 0.13, 0.016, 0.1); kit.ball(o, '#cfc8ba', 0.045, 0, 0.055, 0, 0.05, 0.022); kit.cone(o, '#cfc8ba', 0.03, 0.05, 0, 0.0, 0.0, 8); kit.box(o, kit.glass('#dff0f6', 0.35), 0.12, 0.11, 0.09, 0, 0.016, 0) }],
  ]
  const start = things.map((_, i) => 1.5 + i * 1.7), X0 = (i: number) => -0.44 + i * 0.17, set = things.map(([, build], i) => prop(kit, g, X0(i), 0, -0.02, build)), tags = things.map(([n], i) => board(kit, g, n, 0.062, X0(i), 0.27, 0.0, '#fffaf0', '#8a2f3a'))
  const books = Array.from({ length: 26 }, (_, i) => prop(kit, g, 0.42, 0.005 + i * 0.03, -0.04, (o) => { kit.box(o, ['#7a2f2a', '#8a3a30', '#6f2a28'][i % 3], 0.16, 0.028, 0.2, 0.012 * Math.sin(i * 2.1), 0, 0.008 * Math.cos(i * 3)); kit.box(o, GOLD, 0.162, 0.006, 0.202, 0.012 * Math.sin(i * 2.1), 0.011, 0.008 * Math.cos(i * 3)) })), sum = board(kit, g, '50,000', 0.15, -0.1, 0.62, 0.02, '#8a2f3a', '#fbf0d8')
  const self = board(kit, g, '50,001', 0.1, 0.1, 0.42, 0.12, '#fffaf0', '#8a2f3a')
  act('hallwyl', g, {
    seconds: 15.5,
    cues: [...start.flatMap((t, i) => [tick(sound, t, 72 + i * 2, 0.12, 'glass', 0.3), cue(t + 0.5, () => sound.hiss({ from: 2600, to: 3200, dur: 0.35, vol: 0.05 })), tick(sound, t + 1.05, 50, 0.15, 'wood', 0.12)]), ...Array.from({ length: 16 }, (_, i) => tick(sound, 10 + i * 0.1, 50 + i, 0.08)), cue(11.9, () => { sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 180, voice: 'bell', vol: 0.11 }); sparks.burst(spot(g, 0.42, 0.85, 0), { n: 18, colors: [GOLD, '#8a2f3a', '#ffffff'], up: 0.5 }) }), tick(sound, 13.2, 84, 0.12, 'glass', 0.5)],
    play(t) {
      const back = 1 - ramp(t, 14.6, 15.3); let x = -0.28; start.forEach((s, i) => { x = lerp(x, X0(i) + 0.06, ramp(t, s - 0.7, s - 0.2)) }); x = lerp(x, 0.16, ramp(t, 9.6, 10.2)); x = lerp(x, -0.28, 1 - back); const writing = start.some((s) => t > s + 0.35 && t < s + 1) ? 1 : 0, proud = hold(t, 11.8, 12.2, 14.4, 14.8); lady.at(x, 0.012 * Math.abs(Math.sin(t * 8)) * (t < 10.2 && !writing ? 1 : 0), 0.125, writing ? -0.5 : 0.35 * Math.sin(t * 0.9)); lady.arms(1.3, 0.6 + 0.9 * writing + 0.25 * writing * Math.sin(t * 24) + 1.4 * proud)
      set.forEach((o, i) => { const k = pop(part(t, start[i] - 0.15, start[i] + 0.2)); show(o, t < 0.7 ? 1 - ramp(t, 0.1, 0.6) : k * back + ramp(t, 15, 15.4)); o.rotation.y = 0.5 * boing(t, start[i] + 0.2, 16, 3) + (i === 2 && t > start[2] ? 0.2 * Math.sin(t * 9) : 0); o.position.y = 0.06 * hop(t, 12 + i * 0.1, 12.4 + i * 0.1); show(tags[i], pop(part(t, start[i] + 0.9, start[i] + 1.2)) * (1 - ramp(t, 14.3, 14.7))) })
      const n = start.filter((s) => t > s + 1.1).length * 2 + Math.max(0, (t - 10) * 10); books.forEach((o, i) => { show(o, ramp(n, i, i + 0.9) * back); o.position.x = 0.42 + 0.012 * Math.sin(t * 2.3) * (i / 26) * (t > 11 ? 1 : 0) }); show(sum, pop(part(t, 11.8, 12.2)) * (1 - ramp(t, 14.3, 14.7))); show(self, pop(part(t, 13.1, 13.4)) * (1 - ramp(t, 14.4, 14.8))); self.position.x = x
    },
    focus: 0.085, look: [0, 0.3, 0.05], walk: [[0, 14, 36], [13, 26, 34]], photo: 12.6,
  })
}

/** Blå tornet: torches in the street, and roses from a balcony. */
function strindberg({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -8.65, -10.5, 1.22, 1.06, 0.46, '#c9c2b2'), wall = '#dcd3c2', b = kit.group(g, 0, 0, -0.3)
  kit.box(b, wall, 1.1, 0.78, 0.4); panes(kit, b, 1.1, 0.4, [0.07, 0.22, 0.37, 0.52, 0.66], 8, 3, [0.055, 0.085]); kit.box(b, '#a89f8e', 1.13, 0.02, 0.43, 0, 0.17, 0); hip(kit, b, SLATE, 1.12, 0.42, 0.12, 0.78, 0.75); kit.disk(b, wall, 0.15, 0.92, 0.5, 0, 0.16, 0.15, 16); for (let f = 0; f < 5; f++) for (let i = 0; i < 4; i++) { const a = -0.3 + i * 0.55; kit.box(b, kit.window, 0.05, 0.085, 0.02, 0.5 + Math.sin(a) * 0.148, 0.08 + f * 0.155, 0.16 + Math.cos(a) * 0.148).rotation.y = a } kit.lathe(b, '#4a6f8a', [[0.17, 0], [0.14, 0.08], [0.06, 0.16], [0.03, 0.26], [0, 0.34]], 0.5, 0.92, 0.16, 14)
  const Y = 0.5; kit.box(b, '#8f887a', 0.46, 0.025, 0.14, -0.12, Y, 0.26); for (let i = 0; i < 9; i++) kit.rod(b, '#33363c', [-0.34 + i * 0.055, Y + 0.02, 0.325], [-0.34 + i * 0.055, Y + 0.12, 0.325], 0.005); kit.rod(b, '#33363c', [-0.35, Y + 0.12, 0.325], [0.11, Y + 0.12, 0.325], 0.008)
  const glow = prop(kit, b, -0.12, Y + 0.02, 0.2, (o) => { kit.box(o, kit.lit('#ffdf9a'), 0.12, 0.2, 0.012); kit.halo(o, '#ffdf9a', 0.7, 0, 0.12, 0.05, { always: true, strength: 0.4 }) })
  const august = actor(kit, b, '#3a3f4a', { trousers: '#33363c', hair: '#a8a093', size: 0.44 }); for (let i = 0; i < 5; i++) kit.ball(august.d, '#a8a093', 0.04, 0.07 * Math.cos(i * 0.7 + 0.2), 0.5 + 0.02 * (i % 2), 0.03 * Math.sin(i * 2)); kit.box(august.d, '#a8a093', 0.05, 0.014, 0.02, 0, 0.405, 0.08); const girl = actor(kit, b, '#f4f1e6', { skirt: '#f4f1e6', hair: '#e2c07a', size: 0.34 })
  const march = Array.from({ length: 12 }, (_, i) => { const a = actor(kit, g, ['#4a4650', '#5a4a3a', '#3f4f5f', '#6a3a3a'][i % 4], { hat: i % 3 ? '#33303a' : undefined, trousers: '#33303a', hair: '#5a4030', skirt: i % 4 === 3 ? '#4a3a44' : undefined, size: 0.42 }); kit.rod(a.R, '#6a4a34', [0.02, -0.2, 0.0], [0.02, -0.38, 0.02], 0.011); return a }), fire = march.map((a) => prop(kit, a.R, 0.02, -0.42, 0.02, (o) => { kit.ball(o, kit.lit('#ff9a3c'), 0.035, 0, 0, 0, 0.05); kit.ball(o, kit.lit('#ffe27a'), 0.02, 0, 0.005, 0, 0.03); kit.halo(o, '#ffb060', 0.45, 0, 0, 0, { always: true, strength: 0.55 }) }))
  const rose = Array.from({ length: 9 }, () => prop(kit, g, 0, 0, 0, (o) => { kit.rod(o, '#4f8a4a', [0, -0.05, 0], [0, 0.02, 0], 0.005); kit.ball(o, '#d9304a', 0.024, 0, 0.03, 0) })), sack = prop(kit, g, 0, 0, 0, (o) => { kit.ball(o, '#b8955a', 0.075, 0, 0.06, 0, 0.065); kit.cone(o, '#b8955a', 0.035, 0.05, 0, 0.11, 0, 8); kit.ring(o, '#7a5a34', 0.02, 0.006, 0, 0.125, 0).rotation.x = Math.PI / 2 }), coins = Array.from({ length: 12 }, () => prop(kit, g, 0, 0, 0, (o) => { kit.disk(o, GOLD, 0.022, 0.008, 0, -0.004, 0, 0.022, 12) })), sum = board(kit, g, '45,000 kr', 0.12, 0.28, 0.86, 0.1, '#24304a', '#ffe27a')
  const flakes = Array.from({ length: 12 }, () => prop(kit, g, 0, 0, 0, (o) => kit.ball(o, '#ffffff', 0.011)))
  act('strindberg', g, {
    seconds: 16,
    cues: [...Array.from({ length: 14 }, (_, i) => cue(1 + i * 0.4, () => { sound.note(38, { voice: 'wood', dur: 0.1, vol: 0.12 }) })), cue(1.4, () => sound.tune('55:1 60:1 60:.5 62:.5 64:1 62:.5 60:.5 59:1 55:1', { bpm: 150, voice: 'brass', vol: 0.07 })), ...Array.from({ length: 7 }, (_, i) => tick(sound, 5.6 + i * 0.35, 76 + (i % 3) * 3, 0.07, 'glass', 0.3)), cue(9.4, () => sound.glide(200, 320, { dur: 0.6, vol: 0.05 })), ...Array.from({ length: 8 }, (_, i) => tick(sound, 11 + i * 0.16, 88 + (i % 4), 0.08, 'glass', 0.15)), cue(12.8, () => { sound.tune('64:.5 67:.5 72:1.5', { bpm: 120, voice: 'brass', vol: 0.08 }); sparks.burst(spot(g, 0, 0.5, 0.3), { n: 16, colors: ['#d9304a', '#ffe27a'], up: 0.5 }) })],
    play(t) {
      const on = hold(t, 0.4, 0.9, 14.6, 15.4); show(glow, on); march.forEach((a, i) => { const r = i % 2, k = part(t, 0.4 + i * 0.28, 4.4 + i * 0.28), stop = 0.46 - Math.floor(i / 2) * 0.185, x = lerp(-0.62, stop, Math.min(1, k * (1.1))), go = part(t, 14, 15.6), cheer = hold(t, 5.4, 5.8, 13.8, 14.2); a.at(x + go * 0.5, 0.014 * Math.abs(Math.sin(t * 7.8 + i)) * (k < 1 || go > 0 ? 1 : 0), 0.18 + r * 0.2 + 0.02 * Math.sin(i * 3), lerp(1.57, Math.PI + 0.3 * (0.5 - r), cheer)); a.seen(hold(t, 0.4 + i * 0.28, 0.8 + i * 0.28, 15 - i * 0.05, 15.5 - i * 0.05) * (x + go * 0.5 > 0.58 ? 0 : 1)); a.arms(0.3 + 2.2 * hold(t, 12.4, 12.8, 13.6, 14), 2.75 + 0.1 * Math.sin(t * 5 + i)) }); fire.forEach((o, i) => o.scale.set(1, 1 + 0.25 * Math.sin(t * 17 + i * 2), 1))
      const out = hold(t, 2.6, 3.1, 14.2, 14.8), throwing = hold(t, 5, 5.3, 8.6, 9), give = hold(t, 10.6, 10.9, 12.6, 13); august.seen(out); august.at(-0.18, Y + 0.025, 0.255, 0.1 * Math.sin(t)); august.arms(0.4 + 1.2 * give, 0.4 + (1.2 + 0.9 * Math.sin(t * 9)) * throwing + 1.2 * give); girl.seen(out); girl.at(-0.02, Y + 0.025, 0.26, -0.1); girl.arms(0.4, 0.5 + (1.3 + 0.9 * Math.sin(t * 9 + 2)) * throwing)
      rose.forEach((o, i) => { const s = 5.2 + i * 0.38, k = part(t, s, s + 0.9), c = march[(i * 5) % 12].d.position; o.position.set(lerp(-0.12, c.x, k), lerp(Y + 0.2, 0.03, k * k) + 0.18 * hop(k, 0, 1), lerp(0, c.z + 0.09, k)); o.rotation.z = k < 1 ? k * 9 : 1.4; show(o, k > 0 ? 1.15 * (1 - ramp(t, 14.2, 14.8)) : 0) })
      const k = ramp(t, 9.2, 10.2); show(sack, hold(t, 8.9, 9.2, 12.8, 13.2) * 1.2); sack.position.set(lerp(0.1, -0.2, k), lerp(0.25, Y + 0.13, k) + 0.1 * hop(k, 0, 1), lerp(0.2, 0.06, k)); sack.rotation.z = 2.2 * give; show(sum, pop(part(t, 9.4, 9.8)) * (1 - ramp(t, 11.6, 12)))
      coins.forEach((o, i) => { const q = part(t, 10.9 + i * 0.11, 11.8 + i * 0.11); o.position.set(-0.26 + lerp(0, (i % 6) * 0.14 - 0.25, q), lerp(Y + 0.1, 0.3, q * q), 0.08 + 0.25 * q); o.rotation.x = q * 9; show(o, q > 0 && q < 1 ? 1 : 0) }); flakes.forEach((o, i) => { const q = (t * 0.28 + i * 0.13) % 1; o.position.set(((i * 0.37) % 1) * 1.1 - 0.55, 1.1 * (1 - q), ((i * 0.61) % 1) * 0.5); show(o, on) })
    },
    focus: 0.1, look: [0, 0.42, 0.05], walk: [[0, 2, 46], [12, 14, 48]], photo: 7.4,
  })
}

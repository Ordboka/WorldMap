// The small things: a car park for sweets, a match that should be over by now, and a horse with a reason.
import * as T from 'three'
import { TAU, dice, hold, lerp, part, pop, ramp } from '@/engine/ease'
import { northSwedish } from '../animals'
import { face, limb, show } from '../shared'
import { DRIFT, SNOW, ground } from './ground'
import { WARM, folk, spruce, star, sweetCar } from './models'
import { bob, type Cue, type Stage } from './sights'

const PINK = '#f39bb0', MINT = '#9fd6a0', CREAM = '#f6efdd'

export function secrets({ kit, root, sound, sparks, secret, every }: Stage) {
  const land = ground(), { spot } = land

  // ---------- Sweden's most sold car ----------
  {
    const s = spot('cars'), g = kit.live(root, s.x, s.y, s.z), RX = 0.8, RZ = 0.46, CZ = 0.36
    kit.disk(g, DRIFT, 1.02, 0.03, 0, -0.012, 0, 0.98, 36)
    // The factory, all brick, with a gate wide enough.
    kit.box(g, '#a9543f', 1.0, 0.5, 0.36, 0, 0, -0.52); kit.box(g, SNOW, 1.06, 0.07, 0.42, 0, 0.5, -0.52); kit.box(g, '#e9dfc9', 1.01, 0.03, 0.37, 0, 0.26, -0.52); for (let i = 0; i < 6; i++) for (const f of [0, 1]) if (f || i < 1 || i > 4 || i === 2) kit.box(g, kit.lit(WARM), 0.09, 0.12, 0.012, -0.41 + i * 0.164, 0.09 + f * 0.24, -0.336)
    kit.disk(g, '#9a4a38', 0.06, 0.95, -0.36, 0, -0.6, 0.045, 12); kit.box(g, '#3a3036', 0.3, 0.23, 0.02, 0.24, 0, -0.337)
    const sugar = kit.group(g, 0.02, 0.57, -0.4); sweetCar(kit, sugar, PINK, 1.0)
    const track = Array.from({ length: 41 }, (_, i): [number, number] => [Math.cos((i / 40) * TAU) * RX, CZ - 0.02 + Math.sin((i / 40) * TAU) * RZ]); for (let i = 0; i < 40; i++) kit.rod(g, '#8fa2bf', [track[i][0], 0.012, track[i][1]], [track[i + 1][0], 0.012, track[i + 1][1]], 0.05)
    const on = (o: T.Object3D, a: number, k = 1) => { o.position.set(Math.cos(a) * RX * k, 0.05, CZ - 0.02 + Math.sin(a) * RZ * k); o.rotation.y = Math.atan2(-Math.cos(a) * RZ, -Math.sin(a) * RX) }
    const always = [PINK, MINT, CREAM].map((c) => sweetCar(kit, g, c, 0.72)); every((t) => always.forEach((o, i) => on(o, t * 0.55 + i * 2.1 + 0.25 * Math.sin(t * 0.7 + i * 2))))
    const cast = kit.live(g), tray = kit.live(cast), lid = kit.live(cast), cooks = [0, 1].map((i) => { const d = folk(kit, cast, i, '#f4f4f1'); kit.disk(d, '#ffffff', 0.09, 0.1, 0, 0.5, -0.01, 0.105, 12); return { d, a: limb(kit, d, '#f4f4f1', i ? -1 : 1) } }), lumps = [PINK, MINT, CREAM, PINK].map((c) => { const q = kit.live(cast); kit.ball(q, c, 0.085, 0, 0.035, 0, 0.04, 0.05); return q }), dream = kit.live(cast), first = sweetCar(kit, cast, PINK, 0.8), fleet = Array.from({ length: 4 }, (_, i) => sweetCar(kit, cast, [MINT, CREAM, PINK][i % 3], 0.56)), child = folk(kit, cast, 3), grab = limb(kit, child, '#4c7d62', 1), snack = sweetCar(kit, child, MINT, 0.5), flag = kit.live(cooks[1].a, 0, -0.17, 0)
    kit.box(tray, '#b9bfc8', 0.6, 0.03, 0.24, 0, 0.17, 0); for (const u of [-0.26, 0.26]) for (const v of [-0.09, 0.09]) kit.rod(tray, '#7d8592', [u, 0, v], [u, 0.17, v], 0.014); kit.box(lid, '#d5dae0', 0.58, 0.07, 0.22, 0, 0, 0); kit.box(lid, '#7d8592', 0.16, 0.03, 0.03, 0, 0.07, 0)
    kit.disk(dream, '#ffffff', 0.1, 0.17, 0, 0, 0, 0.1, 18); for (const [x, y, r] of [[0, 0.09, 0.2], [0.14, 0.05, 0.13], [-0.14, 0.05, 0.13]]) kit.ball(dream, '#c5d6ee', r, x, y, -0.13, r * 0.85, 0.03); for (const [x, y] of [[-0.13, -0.13], [-0.19, -0.21]]) kit.ball(dream, '#c5d6ee', 0.03, x, y, -0.05)
    kit.rod(flag, '#8a6a4c', [0, 0.03, 0], [0, -0.3, 0], 0.01); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) kit.box(flag, (i + k) % 2 ? '#26232d' : '#ffffff', 0.05, 0.05, 0.012, 0.035 + i * 0.05, -0.3 + k * 0.05, 0)
    secret('cars', g, {
      seconds: 13,
      cues: [[0.9, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 220, voice: 'wood', vol: 0.13 })], [2.3, () => sound.hiss({ from: 700, to: 2400, dur: 0.5, vol: 0.12 })], [3.1, () => sound.tune('67:1 66:1 65:1 64:2', { bpm: 260, voice: 'brass', vol: 0.07 })], [5.2, () => { sound.glide(70, 260, { dur: 1.1, vol: 0.09, type: 'sawtooth' }); sound.note(79, { voice: 'glass', vol: 0.12 }) }], [6.6, () => sound.tune('60:.5 67:.5 72:.5 76:.5 72:.5 76:.5 79:1 76:.5 79:.5 84:1.5', { bpm: 260, voice: 'wood', vol: 0.13 })], ...[7, 7.6, 8.2, 8.8].map((q, i): Cue => [q, () => sound.glide(90 + i * 12, 240 + i * 20, { dur: 0.5, vol: 0.05, type: 'sawtooth' })]), [11, () => { sound.note(52, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.note(47, { voice: 'wood', dur: 0.1, vol: 0.16, delay: 0.2 }) }]],
      play(t) {
        // They dream of a big white marshmallow. What is under the lid is small and lumpy. But look at it from the side.
        cast.visible = t > 0; const out = hold(t, 0.1, 0.5, 6.3, 6.8), X = -0.1, Z = 0.36
        show(tray, out); tray.position.set(X, 0.02, Z); show(lid, hold(t, 0.1, 0.5, 5.9, 6.3)); const lift = ramp(t, 2.2, 2.9); lid.position.set(X, 0.22 + 0.36 * lift - 0.54 * ramp(t, 3.2, 3.8), Z - 0.27 * ramp(t, 2.6, 3.2)); lid.rotation.z = 0.5 * lift
        cooks.forEach(({ d, a }, i) => { const flagman = i === 1; show(d, hold(t, 0.1, 0.5, flagman ? 12 : 11.8, 12.6), 0.72); const x = i ? lerp(0.32, 0.3, ramp(t, 6.3, 6.9)) : lerp(-0.52, -0.3, ramp(t, 6.4, 7)), z = lerp(Z, 0.32, ramp(t, 6.2, 6.9)); d.position.set(x, 0.02 + bob(t, i) * hold(t, 6.2, 6.3, 6.8, 6.9) + 0.05 * Math.abs(Math.sin(t * 8 + i)) * hold(t, 7, 7.2, 11, 11.3), z); face(d, i ? -0.5 : 0.5, t > 6 ? 1 : 0.7); a.rotation.x = -1.2 * hold(t, 1.8, 2.2, 3.4, 3.7) - (flagman ? 2.5 + 0.4 * Math.sin(t * 10) : 2.6) * hold(t, 6.8, 7.1, 11.2, 11.6) - 1.3 * (i ? hold(t, 4.3, 4.6, 5.3, 5.6) : 0) })
        flag.visible = t > 6.7; show(dream, hold(t, 0.7, 1.1, 2.4, 2.7) * (1 + 0.03 * Math.sin(t * 5)), 1.25); dream.position.set(X + 0.02, 0.68, Z)
        lumps.forEach((q, i) => { show(q, t > 2.2 ? (i === 1 ? 1 - ramp(t, 4.8, 5.1) : 1) * out : 0, t < 4.8 ? 1 : 1 + 0.12 * Math.sin(t * 14 + i)); q.position.set(X - 0.21 + i * 0.14, 0.2, Z); q.rotation.y = 0.4 * (dice(i, 2) - 0.5) })
        // The first one tries its wheels, and then there is no stopping them.
        const jump = part(t, 5.6, 6.4), a0 = 0.9, lap = a0 + Math.max(0, t - 6.4) * 1.15; show(first, t > 4.8 ? pop(part(t, 4.8, 5.3)) * (1 - ramp(t, 12, 12.6)) : 0, 0.66)
        if (t < 6.4) { first.position.set(lerp(X - 0.07, Math.cos(a0) * RX * 0.62, jump), lerp(0.2, 0.05, jump) + 0.5 * jump * (1 - jump), lerp(Z, CZ - 0.02 + Math.sin(a0) * RZ * 0.62, jump)); first.rotation.set(0, lerp(0, -0.6, jump), 0.12 * Math.sin(t * 30) * hold(t, 5, 5.1, 5.5, 5.6)) } else on(first, lap, 0.62)
        fleet.forEach((o, i) => { const at = 6.7 + i * 0.75, leave = part(t, at, at + 0.55), a = -0.95 + Math.max(0, t - at - 0.55) * 1.15; show(o, t > at ? 1 - ramp(t, 11.9 + i * 0.03, 12.5) : 0, 0.56); if (leave < 1) { o.position.set(lerp(0.24, Math.cos(-0.95) * RX * 0.62, leave), 0.05, lerp(-0.42, CZ - 0.02 + Math.sin(-0.95) * RZ * 0.62, leave)); o.rotation.y = -Math.PI / 2 + 0.6 * leave } else on(o, a, 0.62) })
        show(child, hold(t, 8.8, 9.2, 12, 12.6), 0.62); child.position.set(0.0, 0.02, 0.36); face(child, 0.15, 1); grab.rotation.x = -1.5 * hold(t, 9.5, 9.9, 10.6, 10.9) - 2.1 * hold(t, 10.6, 10.9, 11.4, 11.8); show(snack, hold(t, 9.8, 10, 11, 11.2), 0.62); snack.position.set(0.05, lerp(0.36, 0.42, ramp(t, 10.5, 10.9)), lerp(0.26, 0.14, ramp(t, 10.5, 10.9)))
      },
      focus: 0.095, look: [0, 0.38, 0.2], walk: [[0, 2, 38]], photo: 9.4,
    })
  }

  // ---------- kick-off at two in the morning ----------
  {
    const s = spot('bandy'), g = kit.live(root, s.x, s.y, s.z), L = 0.98, B = 0.5, CZ = 0.18
    kit.box(g, SNOW, 2.3, 0.03, 1.5, 0, -0.02, 0); kit.box(g, '#d5ecfb', L * 2, 0.012, B * 2, 0, 0.012, CZ)
    for (const q of [-1, 1]) { kit.box(g, '#c84338', L * 2, 0.05, 0.02, 0, 0.01, CZ + q * B); kit.box(g, '#c84338', 0.02, 0.05, B * 2, q * L, 0.01, CZ); kit.box(g, '#c84338', 0.012, 0.003, B * 1.96, q * 0.86, 0.0225, CZ) }
    kit.box(g, '#4c7ec0', 0.012, 0.003, B * 1.96, 0, 0.0225, CZ); const spotRing = kit.ring(g, '#4c7ec0', 0.15, 0.006, 0, 0.022, CZ); spotRing.rotation.x = Math.PI / 2
    for (const q of [-1, 1]) { const x = q * 0.88; for (const v of [-0.13, 0.13]) kit.rod(g, '#e0402f', [x, 0.02, CZ + v], [x, 0.24, CZ + v], 0.012); kit.rod(g, '#e0402f', [x, 0.24, CZ - 0.13], [x, 0.24, CZ + 0.13], 0.012); for (let i = 0; i < 5; i++) kit.rod(g, '#f4f6f8', [x, 0.23, CZ - 0.12 + i * 0.06], [x + q * 0.08, 0.02, CZ - 0.12 + i * 0.06], 0.004); for (let i = 1; i < 4; i++) kit.rod(g, '#f4f6f8', [x + q * 0.02 * i, 0.24 - i * 0.055, CZ - 0.13], [x + q * 0.02 * i, 0.24 - i * 0.055, CZ + 0.13], 0.004) }
    for (const [x, z] of [[-1.05, -0.5], [1.05, -0.5]]) { kit.rod(g, '#aab4c4', [x, 0, z], [x, 1.02, z], 0.018); const m = kit.group(g, x, 1.0, z); m.rotation.set(0.5, -x * 0.5, 0); kit.box(m, '#5c6779', 0.26, 0.17, 0.03); for (let i = 0; i < 6; i++) kit.ball(m, kit.lit('#fff8dc'), 0.032, -0.08 + (i % 3) * 0.08, 0.05 + Math.floor(i / 3) * 0.075, 0.02, 0.032, 0.012); kit.halo(m, '#fff0c4', 0.75, 0, 0.08, 0.06, { strength: 0.42, always: true }) }
    // The stand: planks, blankets, coffee.
    for (const i of [0, 1]) kit.box(g, '#8b7a6c', 1.5, 0.08 + i * 0.1, 0.16, 0, 0, -0.48 - i * 0.15)
    const crowd = Array.from({ length: 12 }, (_, i) => { const d = folk(kit, g, i); d.scale.setScalar(0.5); const row = i % 2, x = -0.63 + (i / 11) * 1.26; d.position.set(x, 0.08 + row * 0.1 - 0.05, -0.47 - row * 0.15); kit.box(d, ['#c8402f', '#3f78b5', '#e0b03c'][i % 3], 0.26, 0.16, 0.2, 0, 0.02, 0.03); return { d, x, y: 0.03 + row * 0.1, sleepy: i === 4 || i === 7 } })
    const post = kit.group(g, 0, 0, -0.76); for (const x of [-0.24, 0.24]) kit.rod(post, '#5c6779', [x, 0, 0], [x, 0.66, 0], 0.016); kit.box(post, '#242b3b', 0.62, 0.24, 0.04, 0, 0.6, 0)
    const clocks = ['01:58', '02:00', '03:15', '05:40'].map((c) => { const o = kit.live(post, 0, 0.72, 0.024); kit.sign(o, c, 0.19, 0, 0, 0, { bg: '#242b3b', ink: '#ffb347', font: '700 92px monospace' }); return o })
    const team = (i: number) => (i < 5 ? 0 : 1), players = Array.from({ length: 10 }, (_, i) => { const keeper = i % 5 === 0, c = [['#d23b34', '#f2c230'], ['#3568b5', '#f4f4f0']][team(i)][keeper ? 1 : 0], d = folk(kit, g, i, c); kit.ball(d, c, 0.105, 0, 0.475, -0.012, 0.08); d.scale.setScalar(0.62); const a = limb(kit, d, c, 1), b = limb(kit, d, c, -1); if (!keeper) { const st = kit.group(a, 0.02, -0.17, 0); kit.rod(st, '#c99a5c', [0, 0.05, 0], [0, -0.19, 0.13], 0.012); kit.tube(st, '#c99a5c', [[0, -0.19, 0.13], [0.01, -0.21, 0.19], [0.03, -0.2, 0.25]], 0.017); a.rotation.x = -0.6 } else { a.rotation.z = 0.9; b.rotation.z = -0.9 } return { d, a, b, keeper } })
    const base = [[-0.82, 0], [-0.5, -0.2], [-0.42, 0.22], [-0.16, -0.06], [-0.2, 0.32], [0.82, 0], [0.5, 0.2], [0.44, -0.24], [0.17, 0.08], [0.22, -0.32]], ball = kit.live(g, 0, 0.045, CZ); kit.ball(ball, kit.lit('#ff5a36'), 0.032)
    // Where the ball is, and when. The last one is in the net.
    const plays: [number, number, number][] = [[1.6, 0, 0], [2.3, -0.36, 0.2], [3.0, 0.02, 0.34], [3.7, 0.36, 0.26], [4.4, 0.5, -0.22], [4.75, 0.91, 0.07]], again: [number, number, number][] = [[7.6, 0, 0], [8.2, 0.34, -0.2], [8.9, -0.04, -0.34], [9.6, -0.42, -0.2], [10.2, -0.5, 0.2], [10.55, -0.91, -0.06]]
    const follow = (list: [number, number, number][], t: number): [number, number] => { if (t <= list[0][0]) return [list[0][1], list[0][2]]; for (let i = 1; i < list.length; i++) if (t < list[i][0]) { const k = part(t, list[i - 1][0], list[i][0]); return [lerp(list[i - 1][1], list[i][1], k), lerp(list[i - 1][2], list[i][2], k)] } const e = list[list.length - 1]; return [e[1], e[2]] }
    const pose = (t: number, live: number, bx: number, bz: number, wind: number) => players.forEach(({ d, a, b, keeper }, i) => { const [hx, hz] = base[i], pull = keeper ? 0.0 : 0.42 * live, x = lerp(hx, bx + (hx > bx ? 0.12 : -0.12) + (hx - bx) * 0.25, pull) + (keeper ? 0 : 0.05 * Math.sin(wind * 1.3 + i * 2)), z = keeper ? lerp(0, bz * 0.6, live) : lerp(hz, bz + (hz - bz) * 0.55, pull) + 0.04 * Math.cos(wind * 1.1 + i); d.position.set(x, 0.022, CZ + Math.max(-0.42, Math.min(0.42, z))); if (keeper) face(d, i ? -1 : 1, 0.25); else face(d, bx - x + (i < 5 ? 0.2 : -0.2), bz - z + 0.12); d.rotation.z = keeper ? 0 : 0.1 * Math.sin(wind * 5 + i) * live; a.rotation.x = keeper ? 0 : -0.6 + 0.35 * Math.sin(t * 9 + i) * live; if (keeper) { a.rotation.z = 0.9 + 0.5 * live; b.rotation.z = -a.rotation.z } })
    const watch = (t: number, joy: number) => crowd.forEach(({ d, y, sleepy }, i) => { d.position.y = y + (sleepy ? 0 : 0.07 * Math.abs(Math.sin(t * 9 + i)) * joy); d.rotation.z = sleepy ? 0.3 * (i % 2 ? 1 : -1) + 0.04 * Math.sin(t) : 0.05 * Math.sin(t * 1.2 + i) })
    const tell = (k: number) => clocks.forEach((c, i) => (c.visible = i === k)); pose(0, 0, 0, 0, 0); watch(0, 0); tell(1)
    secret('bandy', g, {
      seconds: 13,
      cues: [[1.5, () => { sound.glide(2100, 2050, { dur: 0.4, vol: 0.06 }) }], ...[...plays, ...again].map(([q]): Cue => [q, () => { sound.note(76, { voice: 'wood', dur: 0.06, vol: 0.2 }); sound.hiss({ from: 3200, to: 1800, dur: 0.3, vol: 0.06 }) }]), ...[4.8, 10.6].map((q): Cue => [q, () => { sound.hiss({ from: 500, to: 1100, dur: 1.3, vol: 0.24 }); sound.tune('60:.5 64:.5 67:1', { bpm: 240, voice: 'brass', vol: 0.12 }) }]), [6.6, () => sound.tune('79:.5 r:.5 79:.5', { bpm: 200, voice: 'glass', vol: 0.08 })], [12, () => sound.glide(180, 110, { dur: 0.8, vol: 0.05, type: 'triangle' })]],
      play(t) {
        // Two o'clock: a goal. Quarter past three: another one. Two people on the stand have seen neither.
        const second = t > 6.7, live = second ? hold(t, 7.4, 7.9, 11, 12.4) : hold(t, 1.2, 1.7, 5.4, 6.6), [bx, bz] = t > 11.6 || t === 0 ? [0, 0] : second ? follow(again, t) : t > 6.2 ? [0, 0] : follow(plays, t)
        ball.visible = !(t > 5.9 && t < 6.9) && !(t > 11.3 && t < 12.3); ball.position.set(bx, 0.045, CZ + bz); pose(t, live, bx, bz, t * hold(t, 0, 0.6, 12.4, 13)); watch(t, hold(t, 4.8, 5, 6, 6.3) + hold(t, 10.6, 10.8, 11.8, 12.1)); tell(t === 0 || t > 12.6 ? 1 : t < 1.5 ? 0 : t < 6.6 ? 1 : t < 11.9 ? 2 : 3)
      },
      idle: (t) => watch(t, 0), focus: 0.115, look: [0, 0.42, 0.0], walk: [[0, 0, 40]], photo: 5.1,
    })
  }

  // ---------- the horse that would not drink ----------
  {
    const s = spot('staffan'), g = kit.live(root, s.x, s.y, s.z), WX = 0, WZ = 0.2
    kit.disk(g, DRIFT, 1.02, 0.03, 0, -0.012, 0, 0.98, 36)
    for (const [x, z, h] of [[-0.86, -0.42, 0.75], [-0.6, -0.72, 0.9], [-0.22, -0.84, 0.7], [0.5, -0.7, 0.85], [0.15, -0.84, 0.7]]) spruce(kit, g, x, z, h, 0, Math.round(h * 10))
    // The spring keeps itself open in the coldest week of the year.
    kit.disk(g, '#a8d0ea', 0.36, 0.02, WX, 0.005, WZ, 0.36, 26); kit.disk(g, '#1b3355', 0.27, 0.012, WX, 0.018, WZ, 0.27, 26); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.ball(g, i % 3 ? '#8b94a8' : SNOW, 0.055 + 0.02 * dice(i, 4), WX + Math.cos(a) * 0.35, 0.03, WZ + Math.sin(a) * 0.35, 0.045) }
    const coats = [['#8f4a2c', '#5a2c1c'], ['#e9e4d8', '#c9c0b0'], ['#8f4a2c', '#3f241b'], ['#e9e4d8', '#d9d1c2'], ['#9aa0ac', '#eceff3']], stand: [number, number, number][] = [[-0.86, 0.32, 0.1], [-0.68, -0.14, -0.5], [-0.12, -0.42, -1.45], [0.52, -0.22, -2.45], [0.7, 0.28, Math.PI]]
    const herd = coats.map(([coat, mane], i) => { const h = northSwedish(kit, g, stand[i][0], 0.01, stand[i][1], { coat, mane, size: 0.6, dapple: i === 4 ? '#dfe4ea' : '' }); h.rotation.y = stand[i][2]; return h })
    const boy = folk(kit, g, 1, '#6b513e'), arm = limb(kit, boy, '#6b513e', 1), lamp = kit.live(arm, 0.02, -0.2, 0); kit.box(lamp, '#3a3034', 0.06, 0.015, 0.06, 0, -0.01, 0); kit.box(lamp, kit.lit('#ffcf6a'), 0.045, 0.06, 0.045, 0, -0.07, 0); kit.box(lamp, '#3a3034', 0.06, 0.012, 0.06, 0, -0.082, 0); boy.scale.setScalar(0.7); boy.position.set(0.52, 0.01, 0.62)
    const cast = kit.live(g), sky = star(kit, kit.live(cast), 0.17, 0, 0, 0, '#fff2b8').parent!, mirror = kit.live(cast, WX + 0.02, 0.033, WZ + 0.02), m = star(kit, mirror, 0.11, 0, 0, 0, '#fff2b8'); kit.halo(sky, '#ffe9a0', 1.1, 0, 0, 0, { strength: 0.7, always: true }); m.rotation.x = -Math.PI / 2
    const rings = [0, 1].map(() => { const r = kit.live(cast, WX, 0.034, WZ); kit.ring(r, '#7fb0d8', 0.12, 0.005).rotation.x = Math.PI / 2; return r })
    const drink = (i: number, k: number, sip = 0) => { const h = herd[i]; h.head.rotation.z = -0.9 * k + 0.08 * sip; h.head.position.set(0.36 + 0.06 * k, 0.8 - 0.3 * k, 0); h.rotation.z = -0.16 * k; const [x, z, a] = stand[i]; h.position.set(x + Math.cos(a) * 0.12 * k, 0.01 + 0.02 * k, z - Math.sin(a) * 0.12 * k) }
    const calm = (t: number) => { herd.forEach((h, i) => { drink(i, 0); h.head.rotation.z = 0.12 * Math.sin(t * 0.8 + i * 1.7) }); arm.rotation.x = -1.2 }
    calm(0)
    secret('staffan', g, {
      seconds: 14,
      cues: [[0.8, () => sound.tune('62:1 62:.5 65:.5 69:1 69:1 67:.5 65:.5 64:1 62:2', { bpm: 140, voice: 'organ', vol: 0.07 })], ...[2.0, 2.5, 3.0, 3.5].map((q, i): Cue => [q, () => sound.glide(420 + i * 40, 620 + i * 40, { dur: 0.09, vol: 0.05 })]), [4.6, () => sound.tune('81:.5 86:.5 93:2', { bpm: 150, voice: 'glass', vol: 0.12 })], [6.0, () => { sound.glide(900, 420, { dur: 0.7, vol: 0.09, type: 'sawtooth' }); sound.glide(760, 380, { dur: 0.5, delay: 0.45, vol: 0.07, type: 'sawtooth' }) }], [7.3, () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.25 })], [8.4, () => sound.tune('74:1 77:.5 81:.5 86:1 81:.5 84:.5 82:1 81:.5 77:.5 79:1 74:3', { bpm: 130, voice: 'glass', vol: 0.12 })]],
      play(t) {
        // Four of them drink. The grey one looks into the spring, and then up, and then everybody does.
        cast.visible = t > 0; calm(0); if (t <= 0) { boy.position.set(0.52, 0.01, 0.62); face(boy, -0.5, 0.4); return }
        for (let i = 0; i < 4; i++) { const k = hold(t, 1.6 + i * 0.4, 2.3 + i * 0.4, 6.0 + i * 0.12, 6.4 + i * 0.12) + hold(t, 11.2, 11.8, 12.8, 13.5); drink(i, Math.min(1, k), Math.sin(t * 7 + i) * k); if (t > 6.3 && t < 11.3) herd[i].head.rotation.z = 0.45 * hold(t, 7.2 + i * 0.15, 7.9 + i * 0.15, 10.4, 11.1) }
        const lean = hold(t, 3.6, 4.5, 5.6, 5.95), rear = hold(t, 5.8, 6.3, 6.9, 7.4), h = herd[4], late = hold(t, 11.5, 12.1, 12.8, 13.5); drink(4, Math.min(1, 0.8 * lean + late)); if (rear > 0) { h.rotation.z = 0.85 * rear; h.position.y = 0.01 + 0.13 * rear; h.position.x += 0.12 * rear } h.trot(t * 16 * (rear > 0 ? 1 : 0), 0.7 * rear); h.head.rotation.z += 0.5 * hold(t, 7.2, 7.8, 10.4, 11.1)
        const lit = hold(t, 4.3, 5.2, 12.8, 13.6); show(mirror, lit * (1 + 0.07 * Math.sin(t * 6))); mirror.rotation.y = 0.2 * Math.sin(t * 1.3); const up = ramp(t, 6.6, 8.4); show(sky as T.Object3D, hold(t, 6.7, 8.2, 12.8, 13.6) * (1 + 0.05 * Math.sin(t * 4)), 1.15); (sky as T.Object3D).position.set(0.02, 0.62 + 0.2 * up, -0.05); (sky as T.Object3D).rotation.z = 0.12 * Math.sin(t)
        rings.forEach((r, i) => { const k = ((t * 0.7 + i * 0.5) % 1), on = hold(t, 2.3, 2.8, 5.9, 6.3) + hold(t, 11.8, 12, 12.8, 13.2); r.visible = on > 0.05; r.scale.set(0.5 + 1.6 * k, 1, 0.5 + 1.6 * k) })
        const step = ramp(t, 6.4, 7.0); boy.position.set(lerp(0.52, 0.6, step), 0.01 + 0.05 * Math.abs(Math.sin(t * 12)) * hold(t, 6, 6.1, 6.8, 6.9), 0.62 + 0.04 * step); face(boy, -0.6, t > 7.2 && t < 11.2 ? -1 : 0.4); arm.rotation.x = -1.2 - 1.5 * hold(t, 7.3, 7.9, 10.6, 11.2)
      },
      idle: calm, focus: 0.1, look: [0, 0.42, 0.05], walk: [[0, 0, 33]], photo: 8.9,
    })
  }
}

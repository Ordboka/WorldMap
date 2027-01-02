// The small things: a monster with rights, a train that waits, and a father with an alarm clock.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import { nearest, run, type Line } from '../land'
import { doll, face, limb, rowboat, show } from '../shared'
import { train } from '../vehicles'
import { ground } from './ground'
import { bear, birch, monster, moose } from './models'
import { V, type Cue, type Stage } from './sights'

export function secrets({ kit, root, sound, sparks, secret }: Stage, lines: Record<string, Line>) {
  const land = ground(), { spot, floor } = land

  // ---------- the protected monster ----------
  {
    const [x, z] = land.at(63.226, 14.235), y = land.near(x, z, 9)?.l.y ?? 0.2, g = kit.live(root, x, y, z), beast = monster(kit, g)
    // An islet with a birch and a nest. Whose nest it is, nobody can say.
    const isle = kit.group(g, -0.56, 0, -0.18); kit.lathe(isle, '#8a8a7c', [[0.3, -0.06], [0.26, 0.02], [0.2, 0.05], [0, 0.06]], 0, 0, 0, 14); kit.ball(isle, '#97a050', 0.2, 0, 0.045, -0.01, 0.03, 0.17); birch(kit, isle, -0.13, 0.04, -0.1, 0.5, 1); kit.spruce(isle, 0.02, -0.15, 0.34, 0.04)
    const nest = kit.group(isle, 0.09, 0.07, 0.07); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, r = kit.rod(nest, ['#8a6a44', '#6f5236', '#a5814f'][i % 3], [Math.cos(a) * 0.105, 0.012 * (i % 3), Math.sin(a) * 0.105], [Math.cos(a + 0.95) * 0.105, 0.03, Math.sin(a + 0.95) * 0.105], 0.017); r.name = 'twig' }
    const egg = (p: T.Object3D, x = 0, y = 0, z = 0) => { const o = kit.group(p, x, y, z); kit.ball(o, '#d9e6c4', 0.05, 0, 0, 0, 0.066); for (let i = 0; i < 6; i++) { const a = i * 2.4, h = -0.02 + i * 0.012; kit.ball(o, '#5c8f6c', 0.012, Math.cos(a) * 0.043, h, Math.sin(a) * 0.043, 0.012, 0.012) } return o }
    egg(nest, -0.045, 0.05, 0); egg(nest, 0.03, 0.05, -0.045); const prize = kit.live(isle); egg(prize)
    const cast = kit.live(g), boats = ['#a8483a', '#e9e4d6'].map((c) => rowboat(kit, cast, c, 0.62)), keen = doll(kit, boats[0], '#e0b84c', { hair: '#8a5a34', trousers: '#4a5a72' }), grab = [-1, 1].map((e) => limb(kit, keen, '#e0b84c', e, 0.18)), clerk = doll(kit, boats[1], '#3a4358', { hat: '#23232b', trousers: '#3a4358', hair: '#c9c5bd' }), stop = limb(kit, clerk, '#3a4358', -1), hold2 = limb(kit, clerk, '#3a4358', 1)
    kit.box(clerk, '#ffffff', 0.05, 0.1, 0.02, 0, 0.22, 0.082); kit.box(clerk, '#b8322c', 0.018, 0.09, 0.024, 0, 0.21, 0.084); const card = kit.live(clerk, 0.21, 0.36, 0.1); kit.rod(card, '#8a6a4c', [0, -0.16, 0], [0, 0.1, 0], 0.012); kit.disk(card, '#c8332c', 0.15, 0.015, 0, 0.23, -0.012, 0.15, 24).rotation.x = Math.PI / 2; kit.sign(card, 'NEJ', 0.13, 0, 0.23, 0.01, { bg: '#c8332c', ink: '#ffffff', font: '900 96px system-ui, sans-serif' })
    keen.position.set(0.02, 0.02, 0); clerk.position.set(0.02, 0.02, 0); for (const d of [keen, clerk]) d.scale.setScalar(0.62)
    const rings = [0, 1, 2].map(() => { const q = kit.live(cast); kit.ring(q, '#d6eef2', 0.2, 0.012).rotation.x = Math.PI / 2; return q })
    /** `up` lifts the neck, `t` keeps the humps going. */
    const swim = (t: number, up: number, by: P3, turn = 0) => { beast.position.set(...by); beast.rotation.y = turn; beast.humps.forEach((h, i) => { h.position.y = -0.045 + 0.045 * Math.sin(t * 1.7 - i * 1.1) }); beast.neck.position.y = lerp(-0.36, 0.02, up) + 0.015 * Math.sin(t * 1.7 + 1) }
    const HOME: P3 = [0.32, 0, 0.12]
    secret('monster', g, {
      seconds: 13,
      cues: [[0.5, () => sound.tune('60:.5 r:.5 60:.5 r:.5 60:.5 r:.5 60:.5', { bpm: 190, voice: 'wood', vol: 0.1 })], [3.6, () => sound.tune('67:.5 71:.5 74:1', { bpm: 220, voice: 'glass', vol: 0.12 })], [4.9, () => sound.tune('79 79', { bpm: 320, voice: 'brass', vol: 0.12 })], [6.5, () => { sound.glide(60, 190, { dur: 1.2, vol: 0.12 }); sound.hiss({ from: 300, to: 1200, dur: 1, vol: 0.16 }); sparks.burst(V(x - 0.1, y + 0.1, z - 0.42), { n: 26, colors: ['#ffffff', '#a9d6e6'], up: 1.5, speed: 0.9 }) }], [9, () => sound.tune('55:.5 60:1', { bpm: 170, voice: 'brass', vol: 0.09 })], [10.2, () => sound.hiss({ from: 900, to: 250, dur: 0.8, vol: 0.12 })]],
      play(t) {
        // Somebody rows out for an egg. Somebody else rows out with the law. The third one did not need a boat.
        cast.visible = t > 0; const dive = ramp(t, 0.2, 1.2), rise = ramp(t, 6.4, 7.3), away = ramp(t, 9.9, 10.8), again = ramp(t, 11.6, 12.8)
        if (t < 1.3 || t > 11.5) swim(t, 0.42 * (1 - dive + again), [HOME[0], -0.5 * (1 - (1 - dive + again)), HOME[2]]); else swim(t, 1, [-0.26, lerp(-0.85, 0.05, rise) - 0.95 * away, -0.5], -0.3)
        const nod = 0.35 * Math.sin((t - 8.8) * 7) * hold(t, 8.8, 8.9, 9.7, 9.8); beast.head.rotation.set(0, t > 6 && t < 10.5 ? -1.05 + 0.5 * ramp(t, 7.4, 8) - 0.5 * ramp(t, 8.3, 8.7) : 0, (t > 6 && t < 10.5 ? -0.3 : 0) - nod); beast.jaw.rotation.z = -0.35 * hold(t, 7.2, 7.4, 8.2, 8.4)
        const inn = part(t, 0.5, 2.6), out = ramp(t, 9.9, 12); show(boats[0], hold(t, 0.3, 0.7, 12.1, 12.6)); boats[0].position.set(lerp(0.3, -0.24, ramp(inn, 0, 1)) + 0.12 * out, 0.03 + 0.012 * Math.sin(t * 3), lerp(0.5, 0.2, ramp(inn, 0, 1)) + 0.26 * out); boats[0].rotation.y = out > 0.02 ? lerp(2.4, -0.4, ramp(t, 9.8, 10.6)) : 2.4
        const reach = hold(t, 2.8, 3.3, 7.9, 8.4), have = t > 3.4 && t < 7.9; keen.rotation.y = -Math.PI / 2 - 0.35 + (out > 0 ? 2.2 * ramp(t, 9.8, 10.4) : 0); keen.position.y = 0.02 + 0.03 * hop(t, 6.9, 7.2); const lift = hold(t, 3.4, 3.9, 7.2, 7.9); grab.forEach((a) => { a.rotation.x = -1.15 * reach - 0.75 * lift - 0.8 * Math.max(0, Math.sin(t * 5)) * (hold(t, 0.5, 0.7, 2.3, 2.6) + hold(t, 10.2, 10.4, 12, 12.4)) })
        const at = have ? lift : 0; prize.position.set(lerp(0.135, 0.235, at), lerp(0.12, 0.3, at), lerp(0.11, 0.33, at))
        show(boats[1], hold(t, 3.2, 3.7, 12, 12.5)); const row = ramp(t, 3.3, 5); boats[1].position.set(lerp(0.72, 0.3, row) + 0.4 * out, 0.03 + 0.012 * Math.sin(t * 3 + 2), lerp(0.34, 0.2, row) + 0.12 * out); boats[1].rotation.y = lerp(2.75, 2.9, row) + 2.9 * out; clerk.rotation.y = -boats[1].rotation.y - 0.75 + 0.55 * hold(t, 5, 5.2, 6.4, 6.7) - 0.9 * hold(t, 7, 7.3, 9.6, 9.9) + 1.2 * out
        card.position.y = 0.34 + 0.1 * hold(t, 4.8, 5, 6.4, 6.7) + 0.02 * Math.sin(t * 20) * hold(t, 6.9, 7.1, 8.4, 8.6); hold2.rotation.x = -1.4; stop.rotation.x = -2.9 * hold(t, 4.8, 5.1, 6.6, 7) - 2.4 * hold(t, 10, 10.3, 11, 11.3)
        rings.forEach((q, i) => { const c = t < 5 ? 0.3 : t < 9 ? 6.3 : 10.2, k = part(t, c + i * 0.25, c + 1.5 + i * 0.25); q.visible = k > 0 && k < 1; q.position.set(c < 1 ? HOME[0] : -0.2, 0.012, c < 1 ? HOME[2] : -0.52); q.scale.setScalar(0.5 + 1.6 * k) })
      },
      idle(t) { swim(t, 0.42 + 0.3 * Math.max(0, Math.sin(t * 0.5)), [HOME[0] + 0.06 * Math.sin(t * 0.3), 0, HOME[2] + 0.04 * Math.cos(t * 0.3)]); beast.head.rotation.y = 0.5 * Math.sin(t * 0.4) },
      focus: 0.074, look: [-0.25, 0.42, 0.05], walk: [[0, 6, 32]], photo: 7.9,
    })
  }

  // ---------- back in two days ----------
  {
    const s = spot('berries'), line = lines.south, stop = nearest(line.way, s) + 0.15, q = line.way.at(stop), g = kit.live(root, q.x, floor(q.x, q.z), q.z), [cab] = train(kit, root, 'inland', 1, { len: 0.62, h: 0.24, w: 0.2 }); cab.name = 'vehicle inland'
    // The clearing lies on the side of the track where the camera can see it.
    const dir = Math.sign(s.x - q.x) || 1, C = [s.x - q.x - 0.28 * dir, s.z - q.z] as const, up = (x: number, z: number) => floor(q.x + x, q.z + z) - g.position.y
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 0.1 * Math.sqrt(i), x = C[0] + Math.cos(a) * r, z = C[1] + Math.sin(a) * r * 0.9; kit.ball(g, ['#a8432f', '#7a8a44', '#b9632f', '#8f3a34'][i % 4], 0.055, x, up(x, z) + 0.01, z, 0.04); for (let k = 0; k < 3; k++) kit.ball(g, i % 3 ? '#2f4a9a' : '#d8303a', 0.014, x + 0.04 * Math.cos(k * 2.1 + i), up(x, z) + 0.045, z + 0.04 * Math.sin(k * 2.1 + i)) }
    for (const [dx, dz, h, i] of [[0.86, -0.3, 0.56, 0], [0.7, -0.62, 0.5, 1], [0.3, -0.8, 0.56, 2], [-0.1, -0.86, 0.46, 3], [0.9, 0.16, 0.44, 4]] as const) { const x = C[0] + dx * dir, z = C[1] + dz; if (i % 2) birch(kit, g, x, up(x, z) - 0.02, z, h, i); else kit.spruce(g, x, z, h, up(x, z) - 0.02, { color: ['#2c5f48', '#356a48'][(i / 2) % 2] }) }
    const cast = kit.live(g), picker = doll(kit, cast, '#d8503c', { hair: '#e2c069', trousers: '#3f5570', scarf: '#f0e6cc' }), arms = [-1, 1].map((e) => limb(kit, picker, '#d8503c', e)), host = doll(kit, cast, '#2b3350', { hat: '#2b3350', hair: '#8a5a34' }), wave = limb(kit, host, '#2b3350', 1), buckets = [0, 1].map((i) => { const b = kit.live(cast); kit.disk(b, ['#e9edf0', '#4f86c0'][i], 0.05, 0.085, 0, 0, 0, 0.065, 14); const full = kit.live(b); kit.disk(full, i ? '#2f4a9a' : '#d8303a', 0.055, 0.02, 0, 0.07, 0, 0.06, 12); for (let k = 0; k < 7; k++) kit.ball(full, i ? '#3f5cb0' : '#e2454c', 0.02, 0.034 * Math.cos(k), 0.095, 0.034 * Math.sin(k * 1.3)); return { b, full } })
    const tent = kit.live(cast), brown = bear(kit, cast, 0.72), sun = kit.live(cast), moon = kit.live(cast)
    kit.cut(tent, '#4f8a6a', [[-0.19, 0], [0.19, 0], [0, 0.27]], 0.36); kit.cut(tent, '#2f5f48', [[-0.07, 0], [0.07, 0], [0, 0.19]], 0.366); kit.rod(tent, '#d9c7a4', [0, 0, 0.19], [0, 0.29, 0.19], 0.01)
    kit.ball(sun, kit.lit('#ffd24a'), 0.12); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(sun, kit.lit('#ffd24a'), [Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0], [Math.cos(a) * 0.21, Math.sin(a) * 0.21, 0], 0.014) } kit.cut(moon, kit.lit('#f4f1dc'), Array.from({ length: 21 }, (_, i): [number, number] => { const a = -1.3 + (i / 20) * 2.6 + Math.PI; return i < 21 ? [Math.cos(a) * 0.13, Math.sin(a) * 0.13] : [0, 0] }).concat(Array.from({ length: 11 }, (_, i): [number, number] => { const a = 1.0 - (i / 10) * 2 + Math.PI; return [Math.cos(a) * 0.12 + 0.055, Math.sin(a) * 0.13 * 0.95] })), 0.03)
    const side = [C[0] * 0.42, C[1] * 0.42] as const, spots: P3[] = [[-0.05, 0, 0.12], [0.22, 0, 0.18], [0.1, 0, -0.12], [-0.1, 0, 0.12]], TENT = [C[0] + 0.42 * dir, C[1] - 0.28] as const
    const GO = 7.6, park = (d: number) => run([cab], line, stop + d, false, 0.62); park(0)
    secret('berries', g, {
      seconds: 15.5,
      cues: [[0.4, () => sound.tune('76 72', { bpm: 260, voice: 'bell', vol: 0.12 })], [2.4, () => sound.tune('81 r 81', { bpm: 320, voice: 'brass', vol: 0.08 })], [2.8, () => sound.glide(70, 150, { dur: 2, vol: 0.07, type: 'sawtooth' })], [4.4, () => sound.tune('67:.5 69:.5 71:.5 74:1 71:.5 74:1.5', { bpm: 190, voice: 'wood', vol: 0.12 })], [6.2, () => sound.tune('55:1 52:1', { bpm: 120, voice: 'glass', vol: 0.1 })], [7.8, () => sound.tune('67:.5 69:.5 71:.5 74:1 71:.5 74:1.5', { bpm: 190, voice: 'wood', vol: 0.12 })], [9.3, () => sound.glide(90, 60, { dur: 0.7, vol: 0.12, type: 'sawtooth' })], [10.9, () => sound.glide(150, 70, { dur: 2, vol: 0.07, type: 'sawtooth' })], [12.8, () => sound.tune('72:.5 76:.5 79:1', { bpm: 240, voice: 'bell', vol: 0.12 })]],
      play(t) {
        // Off with the bucket, off goes the train. Two days pass, not entirely alone. Then the train comes back, as agreed.
        cast.visible = t > 0; park(GO * (part(t, 2.7, 5.2) ** 2) * (t < 8 ? 1 : 0) + (t >= 8 ? GO * (1 - part(t, 10.6, 13)) ** 2 : 0)); cab.visible = !(t > 5.2 && t < 10.6)
        const off = ramp(t, 0.6, 1.9), back = ramp(t, 13, 14.2), n = Math.max(0, Math.min(3, Math.floor((t - 2) / 2.7))), go = ramp((t - 2) % 2.7, 0, 0.7), a = spots[Math.max(0, n - 1)], b = spots[n], wx = t < 2 ? 0 : lerp(a[0], b[0], go) * dir, wz = t < 2 ? 0 : lerp(a[2], b[2], go), k = off * (1 - back), px = lerp(side[0] * 0.55, C[0] - 0.05 * dir + wx, k), pz = lerp(side[1] * 0.55, C[1] + wz, k)
        const asleep = hold(t, 5.75, 6.05, 7.1, 7.4) + hold(t, 8.75, 9.0, 9.95, 10.2)
        show(picker, hold(t, 0.3, 0.7, 14.2, 14.7) * (1 - asleep), 0.66); picker.position.set(px, up(px, pz) + 0.02 * Math.abs(Math.sin(t * 9)) * (k > 0 && k < 1 ? 1 : 0), pz); if (k > 0 && k < 1) face(picker, C[0] * (back > 0 ? -1 : 1), C[1] * (back > 0 ? -1 : 1) + 0.01); else picker.rotation.y = t > 2.4 && t < 4.4 ? Math.atan2(-C[0], -C[1] + 0.6) : 0.4 * dir
        const pick = Math.max(0, Math.sin(t * 5)) * (hold(t, 4.2, 4.4, 5.6, 5.7) + hold(t, 7.5, 7.7, 8.6, 8.7)); arms[0].rotation.x = -0.6 - 0.8 * pick; arms[1].rotation.x = -0.5 - 1.2 * pick - 2.4 * hold(t, 2.3, 2.6, 3.6, 3.9) - 2.4 * hold(t, 10.7, 11, 12.7, 13) + 0.3 * Math.sin(t * 12) * hold(t, 2.4, 2.6, 3.6, 3.8)
        buckets.forEach(({ b, full }, i) => { const bx = lerp(px + (i ? -0.1 : 0.1), C[0] + (i ? -0.17 : 0.02) * dir + 0.06, k > 0.98 ? 1 : k * k), bz = lerp(pz + 0.05, C[1] + (i ? 0.36 : 0.4), k > 0.98 ? 1 : k * k); show(b, hold(t, 0.3, 0.7, 14.2, 14.7), 0.95); b.position.set(bx, up(bx, bz) + 0.14 * (1 - k), bz); const f = ramp(t, i ? 7.6 : 4.3, i ? 8.7 : 5.7) * (i ? 1 : 1 - 0.0); full.visible = f > 0.02; full.scale.set(1, Math.max(0.05, f), 1); full.position.y = -0.055 * (1 - f) * 0.4 })
        show(tent, hold(t, 4.9, 5.4, 12.2, 12.7), 1.05); tent.position.set(TENT[0], up(...TENT) - 0.01, TENT[1]); tent.rotation.y = -0.35 * dir; tent.rotation.z = 0.02 * Math.sin(t * 24) * hold(t, 9.4, 9.5, 9.9, 10)
        // Sun, moon, sun, moon.
        for (const [o, from] of [[sun, 3.6], [moon, 5.5], [sun, 7.2], [moon, 8.7], [sun, 10]] as const) { const f = part(t, from, from + 1.9); if (o === sun && from !== (t < 6 ? 3.6 : t < 9.4 ? 7.2 : 10)) continue; if (o === moon && from !== (t < 8.2 ? 5.5 : 8.7)) continue; o.visible = f > 0.01 && f < 0.99; const w = Math.PI * (1 - f); o.position.set(C[0] * 0.75 + Math.cos(w) * -0.95, 0.35 + Math.sin(w) * 0.55, C[1] - 0.45); o.scale.setScalar(Math.max(0.01, hold(f, 0, 0.12, 0.88, 1))) }
        const come = ramp(t, 8.75, 9.35), leave = ramp(t, 10.15, 11.2), bx = C[0] + lerp(0.72, 0.17, come) * dir + 0.75 * leave * dir, bz = C[1] + lerp(-0.12, 0.3, come) - 0.5 * leave; show(brown, hold(t, 8.6, 8.85, 10.9, 11.2), 0.72); brown.position.set(bx, up(bx, bz) + 0.015 * Math.abs(Math.sin(t * 10)), bz); face(brown, 0, 1); brown.rotation.y = leave > 0 ? (dir > 0 ? 0.6 : Math.PI - 0.6) : dir > 0 ? Math.PI + 0.35 : -0.35; brown.head.rotation.z = -0.75 * hold(t, 9.3, 9.45, 9.95, 10.15) - 0.12 * Math.sin(t * 14) * hold(t, 9.4, 9.5, 9.9, 10)
        show(host, hold(t, 0.2, 0.5, 2.3, 2.6) + hold(t, 13, 13.3, 14.5, 14.9), 0.64); host.position.set(side[0] * 0.62, up(side[0] * 0.62, side[1] * 0.62 + 0.24), side[1] * 0.62 + 0.24); host.rotation.y = 0.5 * dir; wave.rotation.x = -2.6 * (hold(t, 1.2, 1.5, 2.1, 2.3) + hold(t, 13.3, 13.5, 14.3, 14.6)) + 0.3 * Math.sin(t * 11) * hold(t, 1.4, 1.5, 14.3, 14.5)
      },
      focus: 0.078, look: [C[0] * 0.62, 0.5, C[1] - 0.05], walk: [[0, 0, 36]], photo: 9.6,
    })
  }

  // ---------- timed with the alarm clock ----------
  {
    const s = spot('runner'), g = kit.live(root, s.x, s.y, s.z), L = 0.86, Z = 0.12
    kit.path(g, '#c49a6a', [[-L - 0.1, Z], [-0.4, Z + 0.03], [0.1, Z - 0.02], [0.5, Z + 0.02], [L + 0.1, Z]], 0.19, { y: 0.012 })
    kit.rod(g, '#8a6a4c', [L + 0.12, 0, Z - 0.02], [L + 0.12, 0.34, Z - 0.02], 0.018); kit.sign(g, '750 m', 0.1, L + 0.12, 0.3, Z + 0.002, { bg: '#f6efdc', ink: '#33251d', font: '700 80px system-ui, sans-serif' })
    for (const [x, z, h, i] of [[-1, -0.32, 0.6, 0], [-0.72, -0.56, 0.52, 1], [-0.4, -0.72, 0.62, 2], [0, -0.62, 0.5, 3], [0.36, -0.78, 0.6, 4], [0.7, -0.6, 0.56, 5], [0.98, -0.34, 0.54, 6], [-0.2, -0.95, 0.52, 7], [0.62, -0.9, 0.5, 8], [-0.62, -0.88, 0.48, 9]] as const) { if (i % 3 === 1) birch(kit, g, x, -0.02, z, h, i); else kit.spruce(g, x, z, h, -0.02, { color: ['#2c5f48', '#356a48', '#28543f'][i % 3] }) }
    for (let i = 0; i < 26; i++) { const x = -1 + 2 * dice(i, 1), z = dice(i, 2) > 0.5 ? 0.32 + 0.4 * dice(i, 3) : -0.1 - 0.35 * dice(i, 3); if (Math.hypot(x, z) < 1.05) kit.ball(g, ['#b9632f', '#8a9448', '#c98a35'][i % 3], 0.05, x, 0.005, z, 0.022) }
    const stump = kit.group(g, -L + 0.05, 0, Z + 0.32); kit.disk(stump, '#7a5a42', 0.13, 0.13, 0, 0, 0, 0.11, 12); kit.disk(stump, '#d9b98a', 0.105, 0.012, 0, 0.126, 0, 0.105, 12)
    const clock = kit.live(stump, 0, 0.14, 0); for (const x of [-0.06, 0.06]) kit.rod(clock, '#8b9096', [x * 1.2, 0, 0], [x * 0.7, 0.05, 0], 0.012); const rimmed = kit.disk(clock, '#c8332c', 0.115, 0.075, 0, 0.135, -0.04, 0.115, 24); rimmed.rotation.x = Math.PI / 2; const dial = kit.disk(clock, '#fffaf0', 0.095, 0.012, 0, 0.135, 0.032, 0.095, 24); dial.rotation.x = Math.PI / 2
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.box(clock, '#23232b', 0.008, 0.016, 0.006, Math.sin(a) * 0.078, 0.127 + Math.cos(a) * 0.078, 0.046) } for (const x of [-0.06, 0.06]) kit.ball(clock, '#e0b84c', 0.045, x, 0.26, 0, 0.032); const hammer = kit.live(clock, 0, 0.24, 0); kit.rod(hammer, '#8b9096', [0, 0, 0], [0, 0.055, 0], 0.009); kit.ball(hammer, '#8b9096', 0.016, 0, 0.06, 0)
    const second = kit.live(clock, 0, 0.135, 0.05); kit.box(second, '#23232b', 0.01, 0.075, 0.006); const hour = kit.live(clock, 0, 0.135, 0.048); kit.box(hour, '#23232b', 0.014, 0.048, 0.006); hour.rotation.z = 2.1
    const cast = kit.live(g), father = doll(kit, cast, '#6b7a5a', { hat: '#5a4634', trousers: '#3f3a38' }), arm = limb(kit, father, '#6b7a5a', 1), other = limb(kit, father, '#6b7a5a', -1), boy = kit.person(cast, 0, 0, 0, { coat: '#f4efe3', trousers: '#2f4f8a', hair: '#d9b05a' }), elk = moose(kit, cast, 0.62), note = kit.live(cast), puffs = Array.from({ length: 6 }, () => { const q = kit.live(cast); kit.ball(q, '#d9c3a0', 0.035); return q })
    kit.rod(note, '#8a6a4c', [0, -0.12, -0.005], [0, 0.02, -0.005], 0.011); kit.sign(note, '4:45', 0.17, 0, 0.1, 0.006, { bg: '#fffaf0', ink: '#b8322c', font: '800 92px system-ui, sans-serif' })
    const watches = Array.from({ length: 10 }, (_, i) => { const o = kit.live(cast), a = Math.PI * (0.93 - (i / 9) * 0.86); kit.disk(o, '#e0ae3c', 0.075, 0.025, 0, 0, -0.012, 0.075, 18).rotation.x = Math.PI / 2; kit.disk(o, '#fffaf0', 0.057, 0.012, 0, 0, 0.012, 0.057, 18).rotation.x = Math.PI / 2; kit.box(o, '#e0ae3c', 0.025, 0.035, 0.02, 0, 0.072, 0); kit.rod(o, '#23232b', [0, 0, 0.028], [0.022, 0.034, 0.028], 0.006); return { o, x: Math.cos(a) * 0.95, y: 0.42 + Math.sin(a) * 0.46 } })
    // There and back with the clock, and then the summer when nobody could keep up.
    const LAPS: [from: number, to: number, back: boolean][] = [[1.2, 2.9, false], [2.9, 4.6, true], [7.1, 7.85, false], [7.85, 8.6, true], [8.6, 9.3, false], [9.3, 10, true]], X = (k: number) => lerp(-L + 0.24, L, k)
    secret('runner', g, {
      seconds: 13,
      cues: [[0.9, () => sound.note(84, { voice: 'wood', dur: 0.1, vol: 0.2 })], ...Array.from({ length: 14 }, (_, i): Cue => [1.2 + i * 0.25, () => sound.note(i % 2 ? 76 : 79, { voice: 'wood', dur: 0.04, vol: 0.09 })]), [4.65, () => { for (let i = 0; i < 9; i++) sound.note(i % 2 ? 88 : 91, { voice: 'bell', dur: 0.12, vol: 0.07, delay: i * 0.07 }) }], [5.5, () => sound.tune('67:.5 72:1', { bpm: 220, voice: 'brass', vol: 0.09 })], ...watches.map((_, i): Cue => [7.4 + i * 0.29, () => sound.note(60 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][i], { voice: 'glass', dur: 0.4, vol: 0.12 })]), [10.5, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 260, voice: 'brass', vol: 0.1 })]],
      play(t) {
        cast.visible = t > 0; const lap = LAPS.find(([a, b]) => t >= a && t < b), gone = t < 1.2 ? 0 : lap ? ((k) => (lap[2] ? 1 - k : k))(part(t, lap[0], lap[1])) : 0, x = X(gone), fast = lap && t > 7 ? 1 : 0, jump = 0.13 * Math.abs(Math.sin((t - 5.4) * 6)) * hold(t, 5.4, 5.5, 6.5, 6.6) + 0.15 * Math.abs(Math.sin((t - 10.3) * 6)) * hold(t, 10.3, 10.4, 12, 12.2)
        const size = hold(t, 0.3, 0.7, 12.3, 12.8) * 0.72; show(boy.g, size); boy.g.position.set(x, 0.015 + jump + (lap ? 0.035 * Math.abs(Math.sin(t * 15)) : 0), Z); boy.g.rotation.set(0, lap ? (lap[2] ? -Math.PI / 2 : Math.PI / 2) : 0.25, 0); boy.walk(lap ? t * (fast ? 24 : 15) : 0, lap ? 1.05 : 0); if (!lap && t > 5.3) { boy.armL.rotation.x = boy.armR.rotation.x = -2.8 * (hold(t, 5.4, 5.6, 6.4, 6.7) + hold(t, 10.2, 10.4, 12, 12.3)) }
        show(father, hold(t, 0.2, 0.6, 12.4, 12.9), 0.76); father.position.set(-L - 0.2, 0.05 * Math.abs(Math.sin(t * 7)) * hold(t, 10.3, 10.4, 12, 12.2), Z + 0.24); face(father, lerp(0.5, 1, ramp(t, 1, 1.3)), 0.75); arm.rotation.x = -2.8 * hold(t, 0.6, 0.85, 1.1, 1.3) - 2.3 * hold(t, 5, 5.4, 12, 12.4); other.rotation.x = -2.4 * hold(t, 10.2, 10.4, 12, 12.3)
        show(note, hold(t, 5, 5.4, 12.1, 12.5), 1); note.position.set(-L - 0.02, 0.56 + father.position.y, Z + 0.34)
        second.rotation.z = -TAU * (part(t, 1.2, 4.6) * 4 + part(t, 7.1, 10) * 4); const ring = hold(t, 4.6, 4.65, 5.3, 5.4); clock.rotation.z = 0.13 * Math.sin(t * 60) * ring; clock.position.y = 0.14 + 0.025 * Math.abs(Math.sin(t * 31)) * ring; hammer.rotation.z = 0.9 * Math.sin(t * 70) * ring
        // The moose thinks it can do this too.
        const chase = part(t, 7.3, 8.5), tired = hold(t, 8.5, 8.8, 11.6, 11.9); show(elk, hold(t, 0.8, 1.3, 12.2, 12.7), 0.62); elk.position.set(lerp(-0.05, 0.52, chase), 0.03 * Math.abs(Math.sin(t * 11)) * (chase > 0 && chase < 1 ? 1 : 0), -0.24); elk.rotation.y = 0; elk.head.rotation.set(0, t < 7.2 ? 0.5 - 1.1 * gone * (t < 4.7 ? 1 : 0) - 0.5 : 0, -0.5 * tired + 0.08 * Math.sin(t * 8) * tired)
        puffs.forEach((q, i) => { const k = (t * 1.6 + i / 6) % 1; show(q, lap ? (1 - k) * (fast ? 1.6 : 0.9) : 0); q.position.set(x - (lap?.[2] ? -1 : 1) * (0.08 + 0.26 * k), 0.03 + 0.1 * k, Z + 0.05 * Math.sin(i * 3)) })
        watches.forEach(({ o, x, y }, i) => { const a = 7.4 + i * 0.29; o.visible = t > a && t < 12.8; o.scale.setScalar(Math.max(0.01, pop(part(t, a, a + 0.35)) * (1 - ramp(t, 12.2, 12.7)))); o.position.set(x, y + 0.03 * Math.sin(t * 3 + i), 0); o.rotation.z = 0.5 * boing(t, a, 14, 3) })
      },
      idle(t) { second.rotation.z = -Math.floor(t) * (TAU / 60) }, focus: 0.08, look: [-0.02, 0.52, 0.05], walk: [[0, 0, 32]], photo: 9.5,
    })
  }
}

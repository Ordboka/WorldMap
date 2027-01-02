import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { reindeer } from '@/locations/norway/shared'
import { WHITE, doll, face, flag, home, limb, show } from '../shared'
import { ground } from './ground'
import { birch, secretCar } from './models'
import { V, bob, type Cue, type Stage } from './sights'

export function secrets({ kit, root, sound, sparks, secret, every }: Stage) {
  const { spot } = ground()

  // ---------- cars in disguise ----------
  {
    const s = spot('cars'), g = kit.live(root, s.x, s.y, s.z), ice = '#cfe6f1', C: P2 = [0.3, -0.45]
    kit.disk(g, '#f3f8fa', 1.24, 0.03, 0, -0.01, 0, 1.17, 40); kit.disk(g, ice, 1.12, 0.014, 0, 0.012, 0, 1.12, 40)
    // Swept tracks: a ring to go sideways in, and a straight for the brakes.
    const loop = kit.mesh(g, new T.RingGeometry(0.3, 0.5, 40).rotateX(-Math.PI / 2), '#9cc6da', C[0], 0.03, C[1]); loop.name = 'track'; kit.box(g, '#9cc6da', 1.86, 0.004, 0.26, 0, 0.026, 0.28)
    for (let i = 0; i < 11; i++) for (const z of [0.12, 0.44]) { if (Math.abs(-0.9 + i * 0.18) > 0.95) continue; kit.cone(g, '#ee7a2b', 0.022, 0.06, -0.9 + i * 0.18, 0.028, z, 7) }
    const bank = kit.ring(g, '#f7fbfd', 1.14, 0.085, 0, 0.0, 0); bank.rotation.x = Math.PI / 2; bank.scale.z = 0.75; for (let i = 0; i < 13; i++) { const a = (i / 13) * TAU + 0.5 * dice(i, 3); kit.ball(g, '#eef5f9', 0.13 + 0.05 * dice(i, 1), Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15, 0.075 + 0.02 * dice(i, 2)) }
    kit.ball(g, '#f7fbfd', 0.21, C[0], 0.01, C[1], 0.055)
    const drift = kit.ball(g, '#f2f7fa', 0.17, 0.86, 0.02, 0.36, 0.13, 0.2); drift.name = 'snowdrift'
    // The garage, where nobody may look in.
    const barn = kit.group(g, -0.62, 0, -0.62); kit.box(barn, '#5a6b7c', 0.58, 0.28, 0.34); kit.box(barn, '#e8eef2', 0.62, 0.03, 0.38, 0, 0.28, 0); for (const x of [-0.15, 0.15]) kit.box(barn, '#dfe5e8', 0.22, 0.2, 0.02, x, 0, 0.17)
    const drifter = secretCar(kit, g), A = secretCar(kit, g, '#f4f5f6', '#22242c'), B = secretCar(kit, g, '#26282f', '#f4f5f6'); A.position.set(-0.77, 0.026, -0.28); B.position.set(-0.47, 0.026, -0.28); A.rotation.y = B.rotation.y = -Math.PI / 2
    every((t) => { const a = -t * 1.35, r = 0.4 + 0.02 * Math.sin(t * 2.3); drifter.position.set(C[0] + Math.cos(a) * r, 0.03, C[1] + Math.sin(a) * r); drifter.rotation.y = -a + Math.PI / 2 - 0.62 - 0.12 * Math.sin(t * 2.3) })
    const cast = kit.live(g), deer = reindeer(kit, cast, 0, 0, 0, { size: 0.62, coat: '#9a8672' }), photo = doll(kit, cast, '#3f5a4c', { hat: '#3f5a4c', trousers: '#2b2f3a' }), lens = kit.live(photo, 0, 0.42, 0.1); kit.box(lens, '#23222a', 0.1, 0.07, 0.05); const barrel = kit.disk(lens, '#e8ebec', 0.038, 0.17, 0, 0.035, 0.02, 0.05, 10); barrel.rotation.x = Math.PI / 2; const arms = [-1, 1].map((k) => limb(kit, photo, '#3f5a4c', k)), flash = kit.live(photo, 0, 0.47, 0.32); kit.ball(flash, kit.lit('#ffffff'), 0.07); kit.halo(flash, '#ffffff', 1, 0, 0, 0, { always: true, strength: 0.8 })
    const team = [0, 1].map((i) => { const d = doll(kit, cast, '#e8b63e', { hat: '#2b2f3a', trousers: '#2b2f3a' }); return { d, arms: [-1, 1].map((k) => limb(kit, d, '#e8b63e', k)), z: i ? 1 : -1 } }), sheet = kit.live(cast); kit.cut(sheet, '#7d8894', [[-0.26, 0], [0.26, 0], [0.25, 0.1], [0.12, 0.16], [0.05, 0.225], [-0.12, 0.23], [-0.22, 0.17]], 0.27); for (const x of [-0.15, 0, 0.13]) kit.box(sheet, '#6a7682', 0.014, 0.1, 0.276, x, 0, 0)
    const lamps = kit.live(B); for (const v of [-0.07, 0.07]) kit.box(lamps, kit.lit('#ff3a2a'), 0.012, 0.04, 0.05, -0.216, 0.09, v)
    const STOP = 0.18, D = 0.26, tick = Array.from({ length: 7 }, (_, i) => 6.35 + i * 0.13), out = (t: number, a: number, o: T.Object3D, x0: number) => { const k = ramp(t, a, a + 0.8); o.position.set(lerp(x0, -0.92, k), 0.028, lerp(-0.28, D, k)); o.rotation.y = lerp(-Math.PI / 2, 0, ramp(t, a + 0.35, a + 0.9)) }
    secret('cars', g, {
      seconds: 14,
      cues: [[0.4, () => sound.glide(90, 170, { dur: 0.9, vol: 0.09 })], [1.6, () => sound.glide(150, 420, { dur: 0.9, vol: 0.1 })], [2.4, () => sound.hiss({ from: 2600, to: 1200, dur: 1.1, vol: 0.14 })], [3.55, () => { sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.24 }); sound.hiss({ from: 700, to: 200, dur: 0.6, vol: 0.2 }); sparks.burst(V(s.x + 0.8, s.y + 0.1, s.z + 0.33), { n: 50, colors: ['#ffffff', '#e4f1f8'], up: 1.6, speed: 1.1 }) }], [5.4, () => sound.glide(150, 420, { dur: 0.8, vol: 0.1 })], ...tick.map((q): Cue => [q, () => sound.note(57, { voice: 'wood', dur: 0.04, vol: 0.16 })]), [7.6, () => sound.tune('50:.5 47:1', { bpm: 190, voice: 'brass', vol: 0.08 })], ...[8.7, 9.2, 9.7].map((q): Cue => [q, () => { sound.note(90, { voice: 'wood', dur: 0.05, vol: 0.14 }); sound.hiss({ from: 5000, to: 3000, dur: 0.08, vol: 0.08 }) }]), [10.4, () => sound.hiss({ from: 900, to: 400, dur: 0.5, vol: 0.14 })], [11.2, () => sound.tune('67:.5 64:.5 60', { bpm: 220, voice: 'wood', vol: 0.12 })]],
      play(t) {
        // One car has brakes that lock, and spins into the snow. The other lets go and grips again, seven times, and stops in front of a reindeer.
        cast.visible = t > 0; const slide = part(t, 2.4, 3.6), back = ramp(t, 12.6, 13.6)
        if (t < 1.5) out(t, 0.3, A, -0.77); else { A.position.set(t < 2.4 ? lerp(-0.92, -0.3, part(t, 1.5, 2.4) ** 1.6) : lerp(-0.3, 0.76, 1 - (1 - slide) ** 1.7), 0.028 + 0.02 * boing(t, 3.6, 18, 5), D + 0.05 * Math.sin(slide * 3)); A.rotation.set(0, 4.18 * Math.PI * (1 - (1 - slide) ** 1.5), 0.13 * ramp(t, 3.45, 3.65)) }
        if (t < 5.4) out(t, 4.2, B, -0.47); else { const run = part(t, 5.4, 6.3), stop = part(t, 6.3, 7.3); B.position.set(t < 6.3 ? lerp(-0.92, -0.42, run ** 1.6) : lerp(-0.42, STOP - 0.32, 1 - (1 - stop) ** 2), 0.028, D); B.rotation.set(0, 0, -0.035 * hold(t, 6.3, 6.4, 7.1, 7.4) + 0.03 * boing(t, 7.3, 16, 5)) }
        // Home again, behind closed doors. The tow rope is left to the imagination.
        if (back > 0) { show(A, 1 - hold(t, 12.6, 13, 13.4, 13.8)); show(B, 1 - hold(t, 12.6, 13, 13.4, 13.8)); if (t > 13.2) { A.position.set(-0.77, 0.026, -0.28); B.position.set(-0.47, 0.026, -0.28); A.rotation.set(0, -Math.PI / 2, 0); B.rotation.set(0, -Math.PI / 2, 0) } } else { show(A, 1); show(B, 1) }
        lamps.visible = tick.some((q) => t > q && t < q + 0.08) || (t > 7.3 && t < 10.3)
        const stroll = lerp(0.92, D, ramp(t, 3.9, 5.6)) + 0.66 * ramp(t, 11.2, 13); show(deer, hold(t, 3.8, 4.2, 12.6, 13.1), 0.54); deer.position.set(STOP + 0.09 * ramp(t, 11, 12), 0.028, stroll); deer.rotation.y = t < 8 ? lerp(Math.PI / 2, Math.PI, ramp(t, 5.5, 5.9)) : lerp(Math.PI, Math.PI * 1.5, ramp(t, 10.8, 11.2)); deer.trot((t > 3.9 && t < 5.6) || (t > 11.2 && t < 13) ? t * 11 : 0); deer.head.rotation.z = 0.12 * Math.sin(t * 9) * hold(t, 7.5, 7.7, 10.6, 10.8)
        show(photo, hold(t, 8, 8.4, 12.2, 12.7), 0.5); photo.position.set(-0.55, 0.02 - 0.12 * (1 - ramp(t, 8, 8.5)), 0.72); face(photo, 0.45, -0.42); arms.forEach((m) => (m.rotation.x = -2.1)); flash.visible = [8.7, 9.2, 9.7].some((q) => t > q && t < q + 0.12)
        team.forEach(({ d, arms: a, z }, i) => { const k = ramp(t, 9.4 + i * 0.1, 10.2 + i * 0.1), u = STOP - 0.32; show(d, hold(t, 9.3, 9.6, 12.3, 12.7), 0.48); d.position.set(lerp(-0.42, u, k), 0.028 + bob(t, 9.4, 10.3), lerp(0.02, D + z * 0.24, k) + (z > 0 ? 0.45 * hop(k, 0, 1) : 0)); if (k < 1) face(d, 0.5, z * 0.3); else d.rotation.y = t > 11 ? 0.2 : z > 0 ? Math.PI : 0; a.forEach((m) => (m.rotation.x = -2.3 * hold(t, 10.1, 10.3, 10.7, 11) - 0.4)) })
        const cover = ramp(t, 10.35, 10.8); show(sheet, hold(t, 10.2, 10.35, 12.6, 13), 1); sheet.position.set(STOP - 0.32, 0.028 + 0.3 * (1 - cover), D); sheet.scale.y = Math.max(0.05, 0.3 + 0.7 * cover) * hold(t, 10.2, 10.35, 12.6, 13)
      },
      focus: 0.092, look: [0, 0.15, 0.18], walk: [[0, 0, 38], [5.6, 0, 38], [7.4, 0, 32, 0.78], [11.4, 0, 32, 0.78], [12.8, 0, 38]], photo: 9.75,
    })
    lamps.visible = false
  }

  // ---------- an hour in the air ----------
  {
    const s = spot('golf'), g = kit.live(root, s.x, s.y, s.z), CUP: P2 = [0.62, 0.12], TEE: P2 = [-0.68, 0.2]
    // The first green grass of the year, on both sides of a border that is a strip of water.
    kit.disk(g, '#a8b56a', 0.93, 0.014, 0, 0, 0, 0.9, 32).scale.z = 0.72; const lawn = kit.disk(g, '#6fae4c', 0.3, 0.02, 0.56, 0, 0.1, 0.29, 22); lawn.scale.z = 0.8; kit.box(g, '#7cb856', 0.3, 0.022, 0.24, TEE[0] + 0.02, 0, TEE[1])
    kit.path(g, kit.water('#2b7598', '#8cc7d8'), [[-0.06, -0.62], [0.02, -0.3], [-0.05, 0.05], [0.02, 0.35], [-0.02, 0.62]], 0.13, { y: 0.02 }); for (let i = 0; i < 9; i++) { const z = -0.6 + i * 0.15; kit.box(g, i % 2 ? '#fbcb16' : '#f7fbfd', 0.02, 0.012, 0.09, 0.0, 0.026, z) }
    kit.box(g, '#a9835a', 0.26, 0.02, 0.1, -0.01, 0.035, -0.24); kit.ball(g, '#e9dcb0', 0.13, 0.3, 0.004, 0.36, 0.022, 0.08); kit.ball(g, '#f3f8fa', 0.16, -0.5, 0, -0.38, 0.06, 0.1); kit.ball(g, '#f3f8fa', 0.12, 0.66, 0, -0.38, 0.05, 0.09); birch(kit, g, -0.3, -0.42, 0.7, 0); birch(kit, g, 0.34, -0.4, 0.75, 0)
    const pole = kit.live(g, CUP[0], 0.02, CUP[1]); kit.disk(g, '#1f2a22', 0.028, 0.004, CUP[0], 0.02, CUP[1], 0.028, 12); kit.rod(pole, '#f7f4ea', [0, 0, 0], [0, 0.5, 0], 0.009); kit.cut(pole, '#d8402f', [[0, 0.36], [0.18, 0.43], [0, 0.5]], 0.012)
    const swede = flag(kit, g, -1.0, 0, -0.12, 0.72), finn = kit.flag(g, 0.86, 0, -0.14, { h: 0.72, field: '#f7fafc', edge: '#1d4f91', cross: '#1d4f91' }); void swede; void finn
    // One clock on each side. They are never in agreement.
    const clock = (x: number) => { const q = kit.group(g, x, 0, -0.32); kit.rod(q, '#3e4350', [0, 0, 0], [0, 0.42, 0], 0.016); const c = kit.group(q, 0, 0.55, 0); c.rotation.x = -0.25; const rim = kit.disk(c, '#3e4350', 0.17, 0.05, 0, 0, -0.025, 0.17, 26); rim.rotation.x = Math.PI / 2; const dial = kit.disk(c, '#fffdf6', 0.15, 0.056, 0, 0, -0.025, 0.15, 26); dial.rotation.x = Math.PI / 2; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.box(c, '#3e4350', 0.012, 0.012, 0.008, Math.sin(a) * 0.125, Math.cos(a) * 0.125 - 0.006, 0.032) } const hands = [[0.075, 0.02], [0.115, 0.013]].map(([l, w], i) => { const h = kit.live(c, 0, 0, 0.036 + i * 0.006); kit.box(h, i ? '#d8402f' : '#23222a', w, l, 0.006); return h }); return (hour: number) => { hands[0].rotation.z = (-hour / 12) * TAU; hands[1].rotation.z = -(hour % 1) * TAU } }
    const here = clock(-0.34), there = clock(0.4)
    const player = doll(kit, g, '#2f6fae', { hat: '#fbcb16', trousers: '#e9dcc0' }), club = kit.live(player, 0, 0.3, 0.06); for (const k of [-1, 1]) { kit.rod(club, '#2f6fae', [k * 0.085, 0.02, -0.06], [0, -0.09, 0.08], 0.026) } kit.rod(club, '#c9cdd0', [0, -0.08, 0.08], [0, -0.29, 0.17], 0.009); kit.box(club, '#23222a', 0.07, 0.035, 0.03, 0.02, -0.305, 0.17); player.scale.setScalar(0.7); player.position.set(TEE[0], 0.02, TEE[1] - 0.12)
    const friend = doll(kit, g, '#f0ead8', { hat: '#1d4f91', trousers: '#3a4660', hair: '#e2c069' }), wave = limb(kit, friend, '#f0ead8', 1); friend.scale.setScalar(0.7); friend.position.set(0.86, 0.02, 0.16); friend.rotation.y = -1.1
    const ball = kit.live(g), cast = kit.live(g); kit.ball(ball, '#ff6a1f', 0.048); const trail = Array.from({ length: 16 }, () => { const q = kit.live(cast); kit.ball(q, '#ff9a52', 0.022); return q }), zed = [0, 1, 2].map(() => { const q = kit.live(cast); for (const [a, b] of [[[-0.03, 0.07], [0.03, 0.07]], [[0.03, 0.07], [-0.03, 0]], [[-0.03, 0], [0.03, 0]]]) kit.rod(q, '#1d4f91', [a[0], a[1], 0], [b[0], b[1], 0], 0.008); return q }), seat = kit.live(cast); kit.box(seat, '#d8402f', 0.16, 0.02, 0.15, 0, 0.1, 0); kit.box(seat, '#d8402f', 0.16, 0.16, 0.02, 0, 0.1, -0.075); for (const x of [-0.07, 0.07]) for (const z of [-0.06, 0.06]) kit.rod(seat, '#c9cdd0', [x, 0, z], [x, 0.1, z], 0.008)
    const HIT = 1.7, LAND = 10, fly = (t: number): T.Vector3 => { const k = part(t, HIT, LAND); return V(lerp(TEE[0] + 0.02, CUP[0], k), 0.055 + 0.78 * (4 * k * (1 - k)) ** 0.62, lerp(TEE[1], CUP[1], k)) }
    const pose = (t: number) => {
      const up = part(t, HIT, LAND), fly1 = t > HIT && t < LAND; ball.position.copy(t < HIT || t > 12.9 ? V(TEE[0] + 0.02, 0.07, TEE[1]) : fly(t)); if (t > LAND && t < 12.9) ball.position.y = 0.045 - 0.09 * part(t, LAND, LAND + 0.1); show(ball, t > 12.9 ? ramp(t, 12.9, 13.3) : 1)
      // Noon here is one o'clock over there, all the time. An hour goes by on both.
      const hour = up; here(12 + hour + (t > 12.6 ? 11 * ramp(t, 12.6, 13.6) : 0)); there(13 + hour + (t > 12.6 ? 11 * ramp(t, 12.6, 13.6) : 0))
      club.rotation.set(0, 0, 0); const swing = t < 1.5 ? -1.9 * ramp(t, 0.8, 1.45) : lerp(-1.9, 2.1, part(t, 1.5, 1.85)); club.rotation.z = (t < 0.8 ? 0 : swing) * (1 - ramp(t, 2.8, 3.4)); const sit = hold(t, 4, 4.6, 9.5, 9.9), cheer = hold(t, 10.1, 10.3, 12, 12.3)
      player.position.y = 0.02 - 0.05 * sit + 0.08 * Math.abs(Math.sin(t * 8)) * cheer; player.rotation.y = 0.5 * hold(t, 2.4, 3, 12.4, 13) ; club.rotation.x = -1.1 * cheer - 0.4 * sit; show(seat, sit, 0.85); seat.position.set(TEE[0], 0.02, TEE[1] - 0.17); seat.rotation.y = player.rotation.y
      const nap = hold(t, 5.6, 6.2, 9.7, 9.95); friend.rotation.x = 0.0; friend.rotation.z = 0.22 * nap; friend.position.y = 0.02 + 0.06 * hop(t, 10, 10.35); wave.rotation.set(-2.7 * (hold(t, 2.4, 2.7, 3.8, 4.1) + hold(t, 10.3, 10.6, 12, 12.3)), 0, 0.4 * Math.sin(t * 9) * (t > 0 ? 1 : 0)); pole.rotation.z = 0.12 * boing(t, LAND, 24, 3)
      cast.visible = t > 0; trail.forEach((q, i) => { const p = t - 0.1 - i * 0.12; q.visible = fly1 && p > HIT; q.position.copy(fly(p)); q.scale.setScalar(1 - i / 17) }); zed.forEach((q, i) => { const k = ((t * 0.55 + i / 3) % 1); show(q, nap * Math.min(1, 5 * k, 4 * (1 - k)), 0.7 + 0.4 * k); q.position.set(0.84 + 0.1 * Math.sin(k * 5 + i), 0.45 + 0.35 * k, 0.16) })
    }
    secret('golf', g, {
      seconds: 14,
      cues: [[HIT, () => { sound.note(76, { voice: 'wood', dur: 0.07, vol: 0.3 }); sparks.burst(V(s.x + TEE[0], s.y + 0.05, s.z + TEE[1]), { n: 8, colors: ['#6fae4c', '#8a6a4c'], up: 0.8, speed: 0.5, size: 0.03 }) }], [HIT + 0.05, () => sound.glide(420, 900, { dur: 1.2, vol: 0.05 })], ...Array.from({ length: 13 }, (_, i): Cue => [3 + i * 0.5, () => sound.note(i % 2 ? 79 : 84, { voice: 'wood', dur: 0.04, vol: 0.1 })]), [9, () => sound.glide(900, 420, { dur: 0.95, vol: 0.05 })], [LAND, () => { sound.note(57, { voice: 'wood', dur: 0.15, vol: 0.26 }); sound.note(64, { voice: 'wood', dur: 0.15, vol: 0.2, delay: 0.12 }) }], [10.4, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 230, voice: 'brass', vol: 0.12 }); sparks.burst(V(s.x + CUP[0], s.y + 0.4, s.z + CUP[1]), { n: 26, colors: ['#fbcb16', '#1267a8', '#ffffff', '#1d4f91'], up: 1.2, speed: 0.8 }) }]],
      play: pose, focus: 0.0975, look: [0, 0.5, 0], walk: [[0, 0, 27]], photo: 5.8,
    })
    pose(0)
  }

  // ---------- the room that is not there ----------
  {
    const s = spot('mirror'), g = kit.live(root, s.x, s.y, s.z), SIZE = 0.44, Y = 0.4, pine = (x: number, z: number, h: number, i: number) => { const o = kit.group(g, x, 0, z); kit.disk(o, '#a8714a', 0.03, h * 0.8, 0, 0, 0, 0.02, 7); for (let k = 0; k < 5; k++) kit.ball(o, ['#3a6650', '#315844', '#44745a'][(i + k) % 3], 0.15 - k * 0.018, 0.05 * Math.sin(k * 2.4 + i), h * (0.62 + k * 0.095), 0.05 * Math.cos(k * 2.4 + i), 0.06 + 0.01 * (k % 2)) }
    pine(0, -0.02, 1.5, 0); ([[-0.62, -0.25, 1.25], [-0.42, -0.62, 1.4], [0.4, -0.55, 1.35], [0.72, -0.2, 1.2], [0.02, -0.72, 1.5], [-0.75, 0.2, 1.05]] as const).forEach(([x, z, h], i) => pine(x, z, h, i + 1)); kit.spruce(g, -0.5, 0.42, 0.4, 0, { color: '#3a5f55' })
    // Four sides that show what stands around: sky above, snow below, and trees that are not quite where trees should be.
    const cube = kit.live(g, 0, Y, -0.02), half = SIZE / 2; kit.box(cube, '#8fb0c4', SIZE - 0.01, SIZE, SIZE - 0.01)
    for (let f = 0; f < 4; f++) { const w = kit.group(cube); w.rotation.y = (f * Math.PI) / 2; kit.box(w, '#b7d3e6', SIZE, SIZE, 0.004, 0, 0, half); kit.box(w, '#e6eff4', SIZE, 0.09, 0.006, 0, 0, half); for (let i = 0; i < 6; i++) { const x = -half + 0.045 + i * 0.07, h = 0.24 + 0.14 * dice(i, f), r = 0.032; kit.box(w, '#a8714a', 0.014, h * 0.8, 0.008, x, 0.05, half); for (let k = 0; k < 3; k++) kit.cut(w, ['#3a6650', '#4a7c62', '#315844'][(i + k) % 3], [[-r, 0], [r, 0], [r * 0.55, 0.055], [-r * 0.55, 0.055]], 0.01 + k * 0.002, x, Math.min(SIZE - 0.06, h * (0.5 + k * 0.2) + 0.02), half) } for (const x of [-half, half]) kit.box(w, '#dbe7ee', 0.007, SIZE, 0.017, x, 0, half) }
    kit.box(cube, '#9fb4c0', SIZE + 0.01, 0.012, SIZE + 0.01, 0, SIZE, 0)
    const NEXT: P2 = [0.66, 0.02]; kit.disk(g, '#a8714a', 0.04, 0.62, NEXT[0], 0, NEXT[1], 0.035, 8); kit.disk(g, '#8a6a4c', 0.12, 0.02, NEXT[0], Y - 0.01, NEXT[1], 0.12, 12)
    for (const z of [-0.06, 0.06]) { kit.tube(g, '#c9a26e', [[NEXT[0] - 0.09, Y + 0.13, z], [0.42, Y + 0.1, z], [0.23, Y + 0.13, z]], 0.007); kit.tube(g, '#c9a26e', [[NEXT[0] - 0.09, Y, z], [0.42, Y - 0.03, z], [0.23, Y, z]], 0.008) } for (let i = 0; i < 8; i++) kit.box(g, '#a9835a', 0.03, 0.01, 0.13, 0.25 + i * 0.043, Y - 0.012 - 0.022 * Math.sin((i / 7) * Math.PI), 0)
    for (let i = 0; i < 8; i++) kit.box(g, '#8a6a4c', 0.13, 0.012, 0.05, NEXT[0] + 0.02, 0.05 + i * 0.05, NEXT[1] + 0.4 - i * 0.042); for (const x of [-0.055, 0.075]) kit.rod(g, '#8a6a4c', [NEXT[0] + x + 0.01, 0, NEXT[1] + 0.44], [NEXT[0] + x + 0.01, Y, NEXT[1] + 0.1], 0.01)
    const cast = kit.live(g), glow = kit.live(cast, 0, Y, -0.02), purple = kit.lit('#b06af0'); for (let f = 0; f < 4; f++) { const w = kit.group(glow); w.rotation.y = (f * Math.PI) / 2; for (let i = 0; i < 6; i++) { kit.box(w, purple, SIZE * 0.98, 0.012, 0.012, 0, 0.04 + i * 0.075, half + 0.006); kit.box(w, purple, 0.012, SIZE * 0.96, 0.012, -half + 0.035 + i * 0.075, 0.01, half + 0.006) } }
    const door = kit.live(cast, 0, 0, 0); kit.box(door, kit.lit('#ffcf7a'), 0.012, 0.25, 0.13, half + 0.006, Y + 0.015, 0); const leaf = kit.live(door, half + 0.012, Y + 0.015, -0.065); kit.box(leaf, '#b7d3e6', 0.012, 0.25, 0.13, 0, 0, 0.065); const panes = kit.live(cast); kit.box(panes, kit.lit('#ffcf7a'), 0.13, 0.11, 0.02, -0.08, Y + 0.17, half - 0.018); kit.box(panes, kit.lit('#ffcf7a'), 0.1, 0.11, 0.02, 0.11, Y + 0.17, half - 0.018)
    const birds = Array.from({ length: 6 }, (_, i) => kit.gull(cast, 0, 0, 0, 0.42, i % 2 ? '#d8573c' : '#e8743f')), guest = doll(kit, cast, '#e0568a', { trousers: '#2b3a5a', hat: '#ffffff' }), wave = limb(kit, guest, '#e0568a', 1), bag = kit.live(guest, -0.13, 0.03, 0); kit.box(bag, '#e8b63e', 0.06, 0.13, 0.1)
    const steps: [number, number, number, number][] = [[4.9, NEXT[0] + 0.02, 0.03, NEXT[1] + 0.62], [5.4, NEXT[0] + 0.02, 0.03, NEXT[1] + 0.47], [6.6, NEXT[0], Y + 0.01, NEXT[1] + 0.07], [6.9, NEXT[0] - 0.1, Y + 0.01, 0], [8, half + 0.03, Y + 0.01, 0], [8.4, half - 0.08, Y + 0.01, 0]]
    secret('mirror', g, {
      seconds: 14,
      cues: [[0.7, () => sound.tune('88:.25 91:.25 88:.25 93:.25', { bpm: 160, voice: 'glass', vol: 0.07 })], [2.2, () => { sound.glide(500, 1600, { dur: 0.35, vol: 0.07 }); sound.tune('81:.5 88:1', { bpm: 260, voice: 'glass', vol: 0.12 }) }], [2.8, () => sound.tune('91:.25 93:.25 91:.25 95:.25 93:.25', { bpm: 190, voice: 'glass', vol: 0.08 })], ...[5.5, 5.8, 6.1, 6.4].map((q): Cue => [q, () => sound.note(52, { voice: 'wood', dur: 0.07, vol: 0.14 })]), ...[7.1, 7.4, 7.7].map((q): Cue => [q, () => sound.note(57, { voice: 'wood', dur: 0.05, vol: 0.1 })]), [7.9, () => sound.glide(240, 330, { dur: 0.4, vol: 0.06 })], [8.9, () => sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.16 })], [9.4, () => sound.tune('60:.5 64:.5 67', { bpm: 190, voice: 'glass', vol: 0.12 })], [10.8, () => sound.tune('67:.5 71:.5 74:1', { bpm: 190, voice: 'wood', vol: 0.12 })]],
      play(t) {
        // Birds come straight at it, see what people cannot, and turn. Then somebody walks into a tree and is gone.
        cast.visible = t > 0; const see = hold(t, 1.9, 2.15, 3.1, 3.6) * (0.75 + 0.25 * Math.sin(t * 24)); show(glow, see > 0.02 ? 1 : 0); glow.scale.set(1, 1, 1)
        birds.forEach((b, i) => { const q = t - 0.35 - i * 0.1, k = part(q, 0, 2), m = part(q, 1.7, 3.6), side = i % 2 ? 1 : -1; show(b, hold(q, 0, 0.3, 3.1, 3.6), 0.42); const a = V(-0.3 + i * 0.12, Y + 0.2 + ((i * 2) % 5) * 0.085, lerp(1.35, 0.42, k)); if (m > 0) { a.x += side * 0.95 * ramp(m, 0, 1); a.y += 0.62 * ramp(m, 0, 0.8); a.z -= 0.9 * m * m } b.position.copy(a); b.rotation.set(side * 0.7 * hold(m, 0, 0.2, 0.6, 1), Math.PI / 2 - side * 1.15 * ramp(m, 0, 0.5), 0.35 * hold(m, 0, 0.2, 0.7, 1)); b.flap(t * 17 + i) })
        guest.rotation.y = 0; let at = steps[0]; for (let i = 1; i < steps.length; i++) if (t >= steps[i - 1][0]) { const p = steps[i - 1], q = steps[i], k = part(t, p[0], q[0]); at = [t, lerp(p[1], q[1], k), lerp(p[2], q[2], k), lerp(p[3], q[3], k)]; if (t < q[0]) face(guest, q[1] - p[1], q[3] - p[3]) }
        const roof = t > 9.6; show(guest, roof ? hold(t, 10.2, 10.5, 12.4, 12.8) : hold(t, 4.6, 4.9, 8.4, 8.6), 0.5); if (roof) { guest.position.set(0.1, Y + SIZE + 0.01 - 0.2 * (1 - ramp(t, 10.2, 10.6)), 0.08); guest.rotation.y = 0.1 } else guest.position.set(at[1], at[2] + (t < 8 ? 0.6 * bob(t, 4.9, 8) : 0), at[3]); wave.rotation.set(roof ? -2.8 : -0.4, 0, roof ? 0.5 * Math.sin(t * 9) : 0); bag.visible = !roof
        door.visible = t > 7.8 && t < 8.95; leaf.rotation.y = -1.9 * hold(t, 7.8, 8.1, 8.6, 8.9) * -1; show(panes, 0); panes.visible = t > 9.3 && t < 13; panes.scale.set(1, 1, 1); panes.position.z = panes.visible ? 0.03 : 0
      },
      focus: 0.076, look: [0.05, 0.55, 0], walk: [[0, 14, 24]], photo: 2.45,
    })
  }

  // ---------- after the dumplings ----------
  {
    const s = spot('palt'), g = kit.live(root, s.x, s.y, s.z), H = 0.2
    kit.disk(g, '#cbbf8a', 0.8, 0.012, 0, 0, 0, 0.77, 28); home(kit, g, 'falu', -0.5, -0.45, { w: 0.42, d: 0.52, h: 0.3, turn: 0.35, chimney: true, i: 1 }); birch(kit, g, 0.62, -0.42, 0.85, 0)
    kit.box(g, '#d9b98a', 1.12, 0.03, 0.34, 0, H - 0.03, 0.1); kit.box(g, '#f4f1ea', 0.98, 0.004, 0.27, 0, H, 0.1); for (const x of [-0.48, 0.48]) for (const z of [-0.02, 0.22]) kit.box(g, '#b08a5c', 0.035, H - 0.03, 0.035, x, 0, z); kit.box(g, '#b08a5c', 1.0, 0.02, 0.1, 0, 0.09, -0.16); for (const x of [-0.42, 0.42]) kit.box(g, '#b08a5c', 0.03, 0.09, 0.08, x, 0, -0.16)
    const EAT = [-0.36, -0.12, 0.12, 0.36], COAT = ['#2f6fae', '#b8322c', '#e8b63e', '#3f7a5c'], folk = EAT.map((x, i) => { const d = kit.live(g, x, 0.035, -0.12), body = doll(kit, d, COAT[i], { hair: ['#6d4630', '#e2c069', '#c9c5bd', '#8a5a34'][i], hat: i === 2 ? '#7a5a3c' : undefined }), arms = [-1, 1].map((k) => limb(kit, d, COAT[i], k, 0.14)), belly = kit.live(d, 0, 0.23, 0.04); kit.ball(belly, COAT[i], 0.1); d.scale.setScalar(0.72); body.position.set(0, 0, 0); return { d, arms, belly } })
    const lump = (p: T.Object3D, r: number) => { kit.ball(p, '#b9ab93', r, 0, r * 0.78, 0, r * 0.84); kit.ball(p, '#a89a82', r * 0.5, r * 0.3, r * 1.02, r * 0.4, r * 0.4) }, plates = EAT.map((x, i) => { kit.disk(g, '#fdfdfb', 0.075, 0.01, x, H + 0.003, 0.12, 0.088, 16); kit.ball(g, '#b01e2e', 0.026, x + 0.055, H + 0.018, 0.16, 0.014); kit.box(g, '#f6d95a', 0.026, 0.018, 0.026, x - 0.055, H + 0.012, 0.165); return [0, 1, 2].map((n) => { const q = kit.live(g, x + [-0.03, 0.032, 0][n], H + 0.012 + (n === 2 ? 0.055 : 0), 0.115 + 0.006 * (i % 2)); lump(q, 0.042); return q }) })
    // The pot by the wall, big enough for a village, with its cook.
    const stove = kit.group(g, 0.55, 0, -0.12); kit.box(stove, '#4a4650', 0.24, 0.14, 0.22); kit.box(stove, kit.lit('#ff9a3a'), 0.1, 0.05, 0.225, 0, 0.035, 0); kit.lathe(stove, '#c9cdd0', [[0, 0.14], [0.11, 0.14], [0.115, 0.3], [0.1, 0.3], [0.1, 0.27], [0, 0.27]], 0, 0, 0, 16); kit.disk(stove, '#dcd6c4', 0.1, 0.01, 0, 0.265, 0, 0.1, 14); for (const [x, z] of [[-0.035, 0.02], [0.04, -0.02], [0.02, 0.045]]) kit.ball(stove, '#b9ab93', 0.032, x, 0.275, z, 0.02)
    const steam = Array.from({ length: 5 }, () => { const q = kit.live(g); kit.ball(q, kit.glass('#ffffff', 0.55), 0.06); return q }), cook = doll(kit, g, '#ffffff', { trousers: '#3a4660', hat: '#ffffff', hair: '#8a5a34' }), hand = limb(kit, cook, '#ffffff', 1), tray = kit.live(g); cook.scale.setScalar(0.72); kit.box(tray, '#8a6a4c', 0.18, 0.012, 0.13); for (let i = 0; i < 6; i++) { const q = kit.group(tray, -0.055 + (i % 3) * 0.055, 0.01, i > 2 ? 0.03 : -0.03); lump(q, 0.028) }
    const cast = kit.live(g), zs = EAT.map(() => [0, 1].map(() => { const q = kit.live(cast); for (const [a, b] of [[[-0.03, 0.07], [0.03, 0.07]], [[0.03, 0.07], [-0.03, 0]], [[-0.03, 0], [0.03, 0]]]) kit.rod(q, '#2f4a6b', [a[0], a[1], 0], [b[0], b[1], 0], 0.0085); return q })), last = kit.live(cast); lump(last, 0.042)
    const bite = (i: number, n: number) => 2.4 + n * 1.35 + i * 0.16, NOD = [7, 7.5, 8, 8.7]
    const pose = (t: number, wall: number) => {
      cast.visible = t > 0; steam.forEach((q, i) => { const k = ((wall * 0.35 + i / 5) % 1); show(q, Math.min(1, 4 * k, 2 * (1 - k)), 0.7 + 1.1 * k); q.position.set(0.55 + 0.05 * Math.sin(wall + i * 2), 0.34 + 0.6 * k, -0.12) })
      folk.forEach(({ d, arms, belly }, i) => {
        const eating = [0, 1, 2].reduce((m, n) => m + hop(t, bite(i, n) - 0.35, bite(i, n) + 0.35), 0), full = part(t, bite(i, 0), bite(i, 2)) * (1 - ramp(t, 13.6, 14.4)), wake = i === 3 ? 1 - hold(t, 11, 11.4, 13.4, 13.8) : 1, sleep = hold(t, NOD[i], NOD[i] + 0.9, 13.2 + i * 0.1, 13.8 + i * 0.1) * wake
        d.rotation.set(0.12 * eating * (t < 6.8 ? 1 : 0) + 0.13 * sleep, 0, (i % 2 ? -0.42 : 0.42) * sleep * (i === 3 ? -0.6 : 1)); d.position.y = 0.035 + 0.006 * Math.sin(wall * 2 + i) * sleep; belly.scale.setScalar(0.5 + 0.72 * full + 0.03 * Math.sin(wall * 2.2 + i) * sleep); arms.forEach((m, j) => m.rotation.set(-1.15 - (j || i % 2 ? 1.05 * eating : 0.2 * eating) + 0.75 * sleep, 0, (j ? 1 : -1) * (0.1 - 0.35 * eating)))
        plates[i].forEach((q, n) => { const eaten = bite(i, 2 - n), k = t < 0.05 ? 1 : t < eaten ? 1 : ramp(t, 13.5 + n * 0.1, 14 + n * 0.1); show(q, t < 0.05 ? 1 : t >= eaten && t < 13.5 ? 0 : k) })
        zs[i].forEach((q, n) => { const k = ((t * 0.5 + n / 2 + i * 0.2) % 1); show(q, ramp(sleep, 0.6, 1) * Math.min(1, 5 * k, 3 * (1 - k)), 0.7 + 0.5 * k); q.position.set(EAT[i] + 0.05 * Math.sin(k * 5 + i), 0.42 + 0.36 * k, -0.1) })
      })
      // The cook keeps them coming. One of them is not done.
      const go = hold(t, 0.8, 2, 9.4, 10.6), x = lerp(0.55, 0.5, go), z = lerp(-0.34, 0.42, go); cook.position.set(lerp(x, 0.02, hold(t, 2.4, 3.6, 5.2, 9.2)), 0.012 + bob(t, 0.8, 2) + bob(t, 9.4, 10.6), z); cook.visible = true; if (t > 0.8 && t < 2) cook.rotation.y = 0; else cook.rotation.y = t < 2 || t > 10.6 ? 0.1 : lerp(Math.PI, 0.15, ramp(t, 8.8, 9.3)); hand.rotation.x = -1.5; tray.position.set(cook.position.x, cook.position.y + 0.2, cook.position.z + 0.13 * Math.cos(cook.rotation.y)); tray.rotation.y = cook.rotation.y; tray.visible = true
      const reach = hold(t, 11.3, 11.9, 12.2, 12.8); show(last, hold(t, 11.4, 11.7, 12.7, 12.9)); last.position.set(lerp(0.3, 0.36, part(t, 11.9, 12.6)), lerp(H + 0.015, 0.31, part(t, 12, 12.6)), lerp(0.12, 0.0, part(t, 12, 12.6))); if (t > 11) folk[3].arms.forEach((m) => (m.rotation.x -= 0.5 * reach))
    }
    secret('palt', g, {
      seconds: 14.8,
      cues: [[0.8, () => sound.tune('60:.5 64:.5 67:.5 64:.5 60', { bpm: 230, voice: 'wood', vol: 0.12 })], ...[0, 1, 2].flatMap((n) => [0, 1, 2, 3].map((i): Cue => [bite(i, n), () => sound.note(50 - n * 4 + i * 2, { voice: 'wood', dur: 0.09, vol: 0.16 })])), ...NOD.map((q, i): Cue => [q + 0.3, () => sound.glide(330 - i * 30, 150, { dur: 0.6, vol: 0.06 })]), ...[9, 10.2, 11.2, 12.4].map((q): Cue => [q, () => sound.hiss({ from: 180, to: 320, dur: 0.7, vol: 0.09 })]), [12.6, () => sound.tune('55:.5 60', { bpm: 200, voice: 'wood', vol: 0.16 })], [14, () => sound.tune('67:.5 72', { bpm: 200, voice: 'glass', vol: 0.1 })]],
      play: (t) => pose(t, t), idle: (t) => pose(0, t), focus: 0.0767, look: [0, 0.27, 0.05], walk: [[0, 0, 32]], photo: 10.4,
    })
  }
  void WHITE
}

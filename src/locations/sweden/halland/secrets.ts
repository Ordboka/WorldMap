import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { doll, face, limb, show } from '../shared'
import { TOWELS, V, dish, faint, lawn, leafy, lookout, parasol, plot, stroll, sunbather, swimmer, type Cue, type Stage } from './models'

type P = readonly [number, number]
export function secrets(stage: Stage) {
  const { kit, sound, sparks, secret } = stage

  // ---------- lost, and found ----------
  {
    const { g, out } = plot(stage, 'beach'); lawn(kit, g, '#fbeecb', 1.1, 4, 0, 0, 1.15)
    for (const [x, z, r, c] of [[-0.86, -0.1, 0.2, '#b9a596'], [-0.66, -0.22, 0.13, '#c4b0a0'], [-0.98, 0.14, 0.14, '#a8958a'], [-0.7, 0.04, 0.1, '#b9a596']] as const) kit.ball(g, c, r, x, 0, z, r * 0.42, r * 0.8)
    const tower = kit.group(g, -0.8, 0.05, -0.12), at = lookout(kit, tower)
    // Forty thousand, or as many as fit.
    const FAMILY: P = [0.66, 0.06], FREE: [P, number][] = [[FAMILY, 0.3], [[-0.3, 0.42], 0.2], [[0.12, 0.62], 0.2]], SPOTS: [number, number][] = []; let n = 0
    for (let i = 0; i < 90 && n < 19; i++) { const x = -0.62 + 1.66 * dice(i, 1), z = -0.72 + 1.3 * dice(i, 2); if (FREE.some(([[a, b], r]) => Math.hypot(x - a, z - b) < r) || Math.abs(z - 0.42) < 0.12 || (x < -0.4 && z > -0.45) || Math.abs(x) ** 2 / 1.1 + z * z > 0.86 || SPOTS.some(([a, b]) => Math.hypot(x - a, z - b) < 0.23)) continue; SPOTS.push([x, z]); if (n % 3 === 0 && (x < 0.25 || z < -0.4)) parasol(kit, g, x, 0.015, z, TOWELS[(n * 2) % 7], 0.82); if (n % 3 !== 0) sunbather(kit, g, x, 0.014, z, 0.5 * (dice(i, 5) - 0.5) + (n % 2 ? Math.PI : 0), n, 0.62); n++ }
    parasol(kit, g, 0.92, 0.015, -0.26, '#e0503f', 0.95); kit.box(g, '#3f9fd0', 0.3, 0.012, 0.22, 0.68, 0.013, 0.1); kit.box(g, '#f7f4ec', 0.3, 0.013, 0.03, 0.68, 0.013, 0.1); kit.box(g, '#4fae7a', 0.09, 0.07, 0.06, 0.88, 0.013, 0.12)
    const kid = doll(kit, g, '#f0c09a', { trousers: '#2f8fd0', hair: '#e2c069', hat: '#f2c230' }), arm = limb(kit, kid, '#f0c09a', 1), pail = kit.live(kid, 0.17, 0.1, 0.03); kit.disk(pail, '#e0503f', 0.045, 0.09, 0, 0, 0, 0.06, 10); const tears = [0, 1, 2, 3].map(() => { const q = faint(kit.live(g)); kit.ball(q, '#5fb4e6', 0.017, 0, 0, 0, 0.023); return q })
    const mum = swimmer(kit, g, 3), dad = swimmer(kit, g, 0), wave = [limb(kit, mum, '#f0c09a', 1), limb(kit, dad, '#f0c09a', 1)], phone = kit.live(dad, 0, 0.3, 0.14); kit.box(phone, '#23232b', 0.05, 0.08, 0.012); kit.box(phone, '#9fd8ff', 0.04, 0.065, 0.014, 0, 0.007, -0.002)
    const guard = doll(kit, g, '#f4c61e', { trousers: '#d8342a', hair: '#a8623a', hat: '#d8342a' }), hands = [-1, 1].map((s) => limb(kit, guard, '#f4c61e', s)), glasses = kit.live(guard); for (const s of [-1, 1]) { const q = kit.disk(glasses, '#23232b', 0.03, 0.08, s * 0.035, 0.435, 0.08, 0.036, 10); q.rotation.x = Math.PI / 2 }
    const ice = kit.live(g); kit.cone(ice, '#d9a35a', 0.035, 0.09, 0, 0, 0, 8).rotation.x = Math.PI; kit.ball(ice, '#f7a8c0', 0.04, 0, 0.02, 0); kit.ball(ice, '#fff6e0', 0.034, 0, 0.065, 0); const bang = faint(kit.live(g)); kit.box(bang, kit.lit('#e0382c'), 0.035, 0.11, 0.03, 0, 0.05, 0); kit.ball(bang, kit.lit('#e0382c'), 0.022, 0, 0, 0)
    // Two of the others play ball at the edge of the water, all day.
    const pals = [swimmer(kit, g, 5, 0.42), swimmer(kit, g, 2, 0.42)], ball = faint(kit.live(g)); kit.ball(ball, '#f7f4ec', 0.05); kit.ball(ball, '#e0503f', 0.0505, 0, 0, 0, 0.02); pals[0].position.set(0.1, 0.012, 0.76); pals[1].position.set(0.62, 0.012, 0.74); face(pals[0], 1, 0); face(pals[1], -1, 0)
    const HOME: P = [0.52, 0.18], STAND: P = [-0.32, 0.42], TOP = [tower.position.x + at.x, tower.position.y + at.y, tower.position.z + at.z] as const, FOOT: P = [-0.62, 0.3]
    secret('lost', g, {
      seconds: 16,
      cues: [[1, () => sound.tune('72:.5 74:.5 76:.5 72:.5 74:.5', { bpm: 220, voice: 'wood', vol: 0.13 })], [3.9, () => sound.glide(520, 380, { dur: 0.5, vol: 0.09 })], [4.6, () => sound.glide(540, 360, { dur: 0.6, vol: 0.09 })], [5.3, () => sound.tune('79:.5 79:.5 84:1', { bpm: 300, voice: 'brass', vol: 0.12 })], [8.1, () => sound.glide(300, 620, { dur: 0.35, vol: 0.09 })], [8.6, () => sound.tune('67:.5 67:.5 69:.5 71:.5 67:.5 71:.5 69:1', { bpm: 210, voice: 'brass', vol: 0.09 })], [11.7, () => { sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 220, voice: 'glass', vol: 0.14 }); sparks.burst(out(0.56, 0.4, 0.2), { n: 22, colors: ['#e0503f', '#f7a8c0', '#ffd76a'], up: 1.2, speed: 0.6, size: 0.03 }) }]],
      play(t) {
        // Off with the pail, past everybody, and then none of the parasols is the right one.
        const cry = hold(t, 3.5, 3.8, 7.2, 7.5), ride = t > 8.3 && t < 11.6, walkIn = stroll(kid, t, HOME, STAND, 1, 3.3, 0.014); kid.scale.setScalar(0.4)
        if (!walkIn) { if (t < 1) kid.rotation.y = -0.4; else if (t < 8) kid.rotation.y = 0.7 * Math.sin((t - 3.3) * 2.6) * (1 - ramp(t, 6.8, 7.2)) - 1.1 * ramp(t, 6.8, 7.2) }
        arm.rotation.set(-2.2 * cry, 0, 0); pail.visible = !ride
        tears.forEach((q, i) => { const u = (t * 1.5 + i * 0.25) % 1, s = i % 2 ? 1 : -1; q.visible = cry > 0.5; q.position.set(STAND[0] + s * (0.03 + 0.1 * u), 0.2 + 0.09 * hop(u, 0, 0.7) - 0.17 * u, STAND[1] + 0.05 + 0.03 * u) })
        // The guard sees it from up there, and comes down.
        const [tx, ty, tz] = TOP; guard.scale.setScalar(t < 6 || t > 15.4 ? 0.46 : 0.52); let y = ty
        if (t < 6) { guard.position.set(tx, ty, tz); guard.rotation.y = t < 1 ? 0.5 : lerp(0.5 + 0.5 * Math.sin(t * 1.4), 0.75, ramp(t, 4.6, 5.1)) } else if (t < 6.7) { const q = part(t, 6, 6.7); y = lerp(ty, 0.014, q ** 1.5) + 0.1 * hop(q, 0, 0.6); guard.position.set(lerp(tx, FOOT[0], q), y, lerp(tz, FOOT[1], q)); guard.rotation.y = 0.5 } else if (t < 7.5) stroll(guard, t, FOOT, [STAND[0] - 0.13, STAND[1]], 6.7, 7.4, 0.014)
        else if (t < 8.6) { guard.position.set(STAND[0] - 0.13, 0.014, STAND[1]); guard.rotation.y = lerp(1.57, 0.3, ramp(t, 8, 8.5)) } else if (t < 12.6) stroll(guard, t, [STAND[0] - 0.13, STAND[1]], [HOME[0] - 0.2, HOME[1] + 0.1], 8.6, 11.4, 0.014)
        else if (t < 14.6) stroll(guard, t, [HOME[0] - 0.2, HOME[1] + 0.1], FOOT, 12.6, 14.5, 0.014); else { const q = part(t, 14.6, 15.5); guard.position.set(lerp(FOOT[0], tx, ramp(q, 0, 0.9)), lerp(0.014, ty, q), lerp(FOOT[1], tz, ramp(q, 0.1, 1))); guard.rotation.y = lerp(Math.PI, 0.5, ramp(q, 0.7, 1)) }
        if (t > 11.4 && t < 12.6) guard.rotation.y = 0.9
        glasses.visible = t < 5.9 || t > 15.4; const look = glasses.visible ? -2.3 : 0, carry = hold(t, 7.7, 8, 11.5, 11.8); hands.forEach((h, i) => h.rotation.set(look - 2.8 * carry - (i ? 2.6 * hold(t, 11.9, 12.1, 12.5, 12.8) : 0), 0, glasses.visible ? (i ? -0.35 : 0.35) : i ? 0.3 * Math.sin(t * 9) * hold(t, 11.9, 12.1, 12.5, 12.8) : 0))
        show(bang, pop(part(t, 5.15, 5.4)) * (1 - ramp(t, 5.9, 6.1)), 1.5); bang.position.set(tx + 0.42, ty + 0.12, tz)
        // Up on the shoulders: from there you can see everybody, and everybody can see you.
        if (t > 7.6 && t < 12) { const up = ramp(t, 7.8, 8.4) * (1 - ramp(t, 11.5, 11.9)), gy = guard.rotation.y; kid.position.set(lerp(t < 9 ? STAND[0] : HOME[0], guard.position.x - 0.03 * Math.sin(gy), up), lerp(0.014, guard.position.y + 0.185, up), lerp(t < 9 ? STAND[1] : HOME[1], guard.position.z - 0.03 * Math.cos(gy), up)); kid.rotation.y = lerp(kid.rotation.y, gy, up); arm.rotation.set(-2.7 * hold(t, 9, 9.3, 11.3, 11.6), 0, 0.5 * Math.sin(t * 10)) }
        if (t >= 11.9) { kid.position.set(HOME[0], 0.014 + 0.05 * Math.abs(Math.sin(t * 8)) * hold(t, 11.9, 12, 13.2, 13.4), HOME[1]); kid.rotation.y = lerp(0.9, -0.4, ramp(t, 15.2, 15.8)) }
        // Mum is looking for the child. Dad was only going to check one thing.
        const alarm = hold(t, 4.2, 4.5, 9.6, 9.9), joy = hold(t, 10, 10.3, 13, 13.4), run = 0.16 * Math.sin((t - 4.2) * 3.2) * alarm; mum.position.set(0.62 + run, 0.014 + 0.045 * Math.abs(Math.sin(t * 9)) * joy, -0.02 + 0.06 * alarm); mum.rotation.y = lerp(0.2, run > 0 ? 1.4 : -1.4, alarm) + (t > 9.8 ? -0.9 * joy : 0); dad.position.set(0.86, 0.014 + 0.05 * Math.abs(Math.sin(t * 9 + 1)) * joy, 0.02); dad.rotation.y = lerp(0.1, -1.2, Math.max(joy, hold(t, 6.4, 6.6, 9.8, 10))); phone.visible = t < 6.5 || t > 15.4; wave[1].rotation.x = phone.visible ? -1.1 : -2.8 * joy; wave[1].rotation.z = 0.5 * Math.sin(t * 10) * joy; wave[0].rotation.set(-2.8 * Math.max(joy, alarm * 0.8), 0, 0.5 * Math.sin(t * 9) * Math.max(joy, alarm * 0.4))
        show(ice, hold(t, 12.9, 13.2, 14.9, 15.3)); ice.position.set(HOME[0] - 0.07, 0.19, HOME[1] + 0.07); if (t > 13) arm.rotation.x = -1.5 * hold(t, 13, 13.2, 15, 15.4)
        const b = (t * 0.7) % 2, q = b > 1 ? 2 - b : b; ball.position.set(lerp(0.17, 0.55, q), 0.17 + 0.24 * hop(q, 0, 1), 0.75)
      },
      idle(t) { guard.rotation.y = 0.5 + 0.7 * Math.sin(t * 0.5); const b = (t * 0.7) % 2, q = b > 1 ? 2 - b : b; ball.position.set(lerp(0.17, 0.55, q), 0.17 + 0.24 * hop(q, 0, 1), 0.75); wave[0].rotation.x = -0.3 },
      focus: 0.094, look: [0, 0.25, 0.4], walk: [[0, 0, 34]], photo: 9.9,
    })
  }

  // ---------- stockings for a regiment ----------
  {
    const { g, out } = plot(stage, 'laholm'); lawn(kit, g, '#a9c866', 1.12, 6); lawn(kit, g, '#e6d6a6', 0.36, 2, 0.08, 0.62, 2.7, -0.012)
    // A long low house of the south, red below and thatched on top.
    const cot = kit.group(g, -0.5, 0.01, -0.55); kit.cut(cot, '#9b3a2c', [[-0.15, 0], [0.15, 0], [0.15, 0.17], [0, 0.32], [-0.15, 0.17]], 0.72).rotation.y = Math.PI / 2; const th = kit.cut(cot, '#b8a067', [[-0.21, 0.13], [0, 0.34], [0.21, 0.13], [0.21, 0.17], [0, 0.4], [-0.21, 0.17]], 0.8); th.rotation.y = Math.PI / 2; for (const x of [-0.24, 0.2]) { kit.box(cot, '#f8f4ea', 0.11, 0.1, 0.012, x, 0.06, 0.152); kit.box(cot, kit.window, 0.085, 0.075, 0.014, x, 0.073, 0.153) } kit.box(cot, '#f8f4ea', 0.1, 0.15, 0.012, -0.02, 0, 0.152); kit.box(cot, '#3f6f8a', 0.08, 0.14, 0.014, -0.02, 0, 0.153); kit.box(cot, '#d8d2c4', 0.08, 0.14, 0.08, 0.1, 0.33, 0)
    leafy(kit, g, -0.98, -0.3, 0, 0.42, 1); leafy(kit, g, 0.98, -0.52, 0, 0.46, 2)
    const N = 7, LX = (i: number) => 0.0 + i * 0.145, LZ = -0.26, LY = 0.46; for (const x of [-0.08, 0.96]) kit.rod(g, '#8a6a4c', [x, 0, LZ], [x, 0.5, LZ], 0.013); kit.tube(g, '#f2ead6', [[-0.08, LY, LZ], [0.44, LY - 0.025, LZ], [0.96, LY, LZ]], 0.005)
    /** A stocking, .24 long, that hangs down from y 0, in the colours of the south. */
    const stocking = (p: T.Object3D, x = 0) => { const c = ['#f7f3e8', '#c8322c', '#f7f3e8', '#2f5a9c']; for (let i = 0; i < 6; i++) kit.disk(p, c[i % 4], 0.029 - i * 0.0012, 0.031, x, -0.031 * (i + 1), 0, 0.03 - i * 0.0012, 8); kit.ball(p, '#c8322c', 0.028, x, -0.195, 0.022, 0.024, 0.048) }
    const pairs = Array.from({ length: N }, () => { const o = kit.live(g); stocking(o, -0.034); stocking(o, 0.034); return o })
    const women = [0, 1, 2].map((i) => { const c = ['#2f5a7a', '#7a3a3a', '#4a6b3f'][i], d = doll(kit, g, c, { skirt: ['#3a3f58', '#5a4a3a', '#7a3048'][i], scarf: ['#f7f3ea', '#c8322c', '#f2d9a0'][i] }); kit.box(d, '#f3eee0', 0.14, 0.15, 0.012, 0, 0.03, 0.128); const a = [-1, 1].map((s) => limb(kit, d, c, s, 0.13)), work = kit.live(d, 0, 0.27, 0.17), wip = kit.live(work); stocking(wip); for (const s of [-1, 1]) kit.rod(work, '#d9dde0', [s * 0.07, 0.03, -0.01], [-s * 0.035, -0.005, 0.015], 0.006); kit.ball(d, '#c8322c', 0.035, 0.12, 0.13, 0.05); d.scale.setScalar(0.6); return { d, a, work, wip } })
    // The regiment, before and after.
    const men = Array.from({ length: N }, (_, i) => { const d = doll(kit, g, '#2a56a0', { trousers: '#f0c09a', hair: ['#e2c069', '#6d4630', '#a8623a'][i % 3] }); kit.box(d, '#f2c230', 0.03, 0.18, 0.012, 0, 0.15, 0.1); for (const s of [-1, 1]) kit.box(d, '#f2c230', 0.07, 0.02, 0.09, s * 0.045, 0.14, 0); kit.disk(d, '#23232b', 0.13, 0.02, 0, 0.485, 0, 0.13, 3); kit.disk(d, '#23232b', 0.075, 0.06, 0, 0.49, 0, 0.07, 10); d.rotation.order = 'YXZ'; const socks = kit.live(d); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) kit.box(socks, ['#c8322c', '#f7f3e8', '#2f5a9c', '#f7f3e8'][k], 0.075, 0.032, 0.09, s * 0.046, 0.0 + k * 0.032, 0.002); d.scale.setScalar(0.56); return { d, socks } })
    const MX = (i: number) => -0.72 + i * 0.25, MZ = 0.64, PAIR = (i: number) => 1.9 + i * 0.72, ON = (i: number) => 9.0 + i * 0.17
    const ring = (a: number): P => [-0.02 + 0.78 * Math.sin(a), 0.2 + 0.2 * Math.cos(a)], REST = [2.6, 3.3, 4.0]
    secret('stockings', g, {
      seconds: 16.5,
      cues: [...Array.from({ length: 26 }, (_, i): Cue => [0.9 + i * 0.24, () => sound.note(i % 2 ? 86 : 83, { voice: 'wood', dur: 0.03, vol: 0.08 })]), ...Array.from({ length: N }, (_, i): Cue => [PAIR(i) + 0.45, () => sound.note([60, 62, 64, 65, 67, 69, 72][i], { voice: 'glass', dur: 0.3, vol: 0.12 })]), ...Array.from({ length: 10 }, (_, i): Cue => [6.9 + i * 0.2, () => sound.hiss({ from: 300, to: 180, dur: 0.07, vol: i % 2 ? 0.12 : 0.2 })]), ...Array.from({ length: N }, (_, i): Cue => [ON(i) + 0.35, () => sound.note(55 + i * 2, { voice: 'wood', dur: 0.1, vol: 0.2 })]), [10.9, () => { sound.tune('67:.5 67:.25 67:.25 72:1 67:.5 72:.5 76:1.5', { bpm: 180, voice: 'brass', vol: 0.12 }); sparks.burst(out(0, 0.5, 0.6), { n: 24, colors: ['#c8322c', '#f7f3e8', '#2f5a9c'], up: 1.3, speed: 0.9, size: 0.03 }) }], ...Array.from({ length: 14 }, (_, i): Cue => [12.2 + i * 0.2, () => sound.hiss({ from: 300, to: 180, dur: 0.07, vol: i % 2 ? 0.1 : 0.18 })])],
      play(t) {
        // Round and round, and nobody ever looks down.
        const go = 1.15 * (ramp(t, 0.6, 1.4) * Math.min(t, 7.2)); women.forEach(({ d, a, work, wip }, i) => {
          const ang = REST[i] - go, p = ring(ang), v = ring(ang - 0.05), wait: P = [-0.86 + i * 0.17, -0.02 - 0.1 * i], home = ring(REST[i]), end = part(t, 14.6, 16.2); face(d, v[0] - p[0], v[1] - p[1]); d.position.set(p[0], 0.012 + 0.016 * Math.abs(Math.sin(t * 9 + i)) * (t > 0.6 && t < 7.2 ? 1 : 0), p[1]); if (t < 0.6) { const h = ring(REST[i] - 0.05); face(d, h[0] - home[0], h[1] - home[1]) }
          if (t > 7) { const f = ring(REST[i] - 1.15 * 7.0); if (!stroll(d, t, f, wait, 7, 8.2, 0.012)) d.rotation.y = 0.8; if (end > 0) { if (!stroll(d, t, wait, home, 14.6, 16.2, 0.012)) { const h = ring(REST[i] - 0.05); face(d, h[0] - home[0], h[1] - home[1]) } } }
          const wavy = hold(t, 11, 11.3, 14, 14.4) * (i === 1 ? 1 : 0); a.forEach((q, s) => q.rotation.set(-1.25 + 0.12 * Math.sin(t * 26 + s * 3 + i) - 1.5 * wavy * s, 0, (s ? -0.3 : 0.3) * (1 - wavy) + 0.4 * wavy * Math.sin(t * 9))); work.visible = wavy < 0.5; const next = Array.from({ length: N }, (_, k) => k).filter((k) => k % 3 === i).map(PAIR).find((q) => q > t), last = next === undefined ? 0.55 : 1 - Math.min(1, (next - t) / 2.1); wip.scale.set(1, t < 0.6 || t > 14.6 ? 0.55 : Math.max(0.08, last), 1)
        })
        pairs.forEach((o, i) => {
          const s = women[i % 3].d.position, k = part(t, PAIR(i), PAIR(i) + 0.5), f = part(t, ON(i), ON(i) + 0.35); o.visible = k > 0 && f < 1; const lx = LX(i) + 0.02, sway = 0.12 * Math.sin(t * 2.4 + i); if (k < 1) o.position.set(lerp(s.x, lx, k), lerp(0.2, LY - 0.02, k) + 0.25 * hop(k, 0, 1), lerp(s.z + 0.08, LZ + 0.01, k)); else o.position.set(lerp(lx, MX(i), f), lerp(LY - 0.02, 0.1, f) + 0.25 * hop(f, 0, 1), lerp(LZ + 0.01, MZ, f)); o.rotation.x = k < 1 || f > 0 ? 0 : sway; o.scale.setScalar(Math.max(0.01, Math.min(1, 0.5 + k)))
        })
        men.forEach(({ d, socks }, i) => {
          const a = 6.6 + i * 0.05, b = 12.1, x = MX(i), step = Math.sin(t * 15.7), into = part(t, a, a + 1.9), off = part(t, b, b + 2.9); d.visible = into > 0 && off < 1; socks.visible = t > ON(i) + 0.33; const hopping = 0.12 * hop(t, ON(i) + 0.05, ON(i) + 0.45) + 0.09 * Math.abs(Math.sin((t - 10.9) * 8)) * hold(t, 10.9, 11, 11.8, 12), march = (into > 0 && into < 1) || off > 0
          d.position.set(x + 1.9 * (1 - into + off), 0.016 + hopping + (march ? 0.022 * Math.abs(step) : 0), MZ); d.rotation.set(0, march ? (off > 0 ? Math.PI / 2 : -Math.PI / 2) : 0, march ? 0.07 * step : 0); const edge = Math.min(1, (1.25 - d.position.x) / 0.18); d.scale.setScalar(Math.max(0.01, 0.56 * Math.min(1, edge)))
          if (!march) d.rotation.x = 0.35 * hold(t, 8.4 + i * 0.03, 8.6 + i * 0.03, ON(i) - 0.15, ON(i)) // a look at the toes
        })
      },
      idle(t) { women.forEach(({ a }, i) => a.forEach((q, s) => { q.rotation.x = -1.25 + 0.12 * Math.sin(t * 14 + s * 3 + i) })) },
      focus: 0.094, look: [0.04, 0.14, 0.52], walk: [[0, 0, 31]], photo: 11.4,
    })
  }

  // ---------- how far is it to America? ----------
  {
    const { g } = plot(stage, 'onsala'); lawn(kit, g, '#a5bd6c', 0.98, 7); for (const [x, z, r] of [[-0.74, 0.42, 0.18], [-0.1, 0.8, 0.13], [0.5, 0.62, 0.17], [0.72, 0.36, 0.13], [-0.82, 0.18, 0.14], [-0.62, 0.7, 0.1]]) kit.ball(g, ['#c4aea2', '#b39d92'][Math.round(r * 100) % 2], r, x, -0.01, z, r * 0.35, r * 0.8)
    // The big dish on its stand, and the control room beside it. The twins behind are newer.
    const BX = 0.26, BZ = -0.05, stand = kit.group(g, BX, 0, BZ); kit.disk(stand, '#d9d4c8', 0.2, 0.06, 0, 0, 0, 0.19, 16); for (const s of [-1, 1]) for (const v of [-1, 1]) kit.rod(stand, '#aab4ba', [s * 0.15, 0.05, v * 0.13], [s * 0.05, 0.42, 0], 0.018); kit.box(stand, '#8d99a0', 0.16, 0.08, 0.12, 0, 0.38, 0); const big = dish(kit, g, 0.46); big.position.set(BX, 0.52, BZ); big.rotation.order = 'YXZ'
    kit.box(g, '#f1ead9', 0.3, 0.14, 0.2, -0.3, 0.01, -0.35); kit.box(g, '#5b6670', 0.33, 0.02, 0.23, -0.3, 0.15, -0.35); for (const x of [-0.38, -0.24]) kit.box(g, kit.window, 0.08, 0.06, 0.012, x, 0.06, -0.246)
    // America comes to us, for once. It is a small one.
    const usa = kit.live(g), AT: P = [0.98, 1.38]; lawn(kit, usa, '#c9b183', 0.36, 3, 0, 0, 1.15, -0.03); lawn(kit, usa, '#86b05a', 0.31, 5, 0, -0.01, 1.15, -0.018); kit.box(usa, '#8fa6b8', 0.075, 0.42, 0.075, -0.2, 0, -0.12); kit.box(usa, '#b8c6d0', 0.055, 0.1, 0.055, -0.2, 0.42, -0.12); kit.rod(usa, '#8d99a0', [-0.2, 0.5, -0.12], [-0.2, 0.64, -0.12], 0.006); kit.box(usa, '#c98a62', 0.09, 0.26, 0.08, -0.3, 0, -0.03); kit.box(usa, '#d8c49a', 0.07, 0.32, 0.07, -0.09, 0, -0.17); for (let i = 0; i < 6; i++) for (const x of [-0.217, -0.183]) kit.box(usa, kit.window, 0.014, 0.03, 0.008, x, 0.05 + i * 0.06, -0.081); kit.rod(usa, '#aab4ba', [0.13, 0, -0.06], [0.13, 0.17, -0.06], 0.022); const small = dish(kit, usa, 0.19); small.position.set(0.13, 0.22, -0.06); small.rotation.order = 'YXZ'; const name = kit.group(usa, 0.02, 0, 0.19); for (const x of [-0.17, 0.17]) kit.rod(name, '#8a6a4c', [x, 0, 0], [x, 0.12, 0], 0.01); kit.sign(name, 'AMERICA', 0.1, 0, 0.13, 0.012, { bg: '#fffdf4', ink: '#2f4f7a' }); kit.box(name, '#8a6a4c', 0.44, 0.12, 0.01, 0, 0.07, 0)
    const star = faint(kit.live(g)), S = V(0.98, 1.08, -0.3); for (let i = 0; i < 4; i++) { const c = kit.box(star, kit.lit(i % 2 ? '#fff3b8' : '#ffffff'), 0.02, i % 2 ? 0.17 : 0.3, 0.02, 0, i % 2 ? -0.085 : -0.15, 0), o = kit.group(star); o.add(c); o.rotation.z = (i * Math.PI) / 4 } kit.ball(star, kit.lit('#ffffff'), 0.042); kit.halo(star, '#fff0b0', 0.7, 0, 0, 0, { strength: 0.8, always: true })
    const waves = Array.from({ length: 14 }, (_, i) => { const w = faint(kit.live(g)); kit.ball(w, kit.lit(i % 2 ? '#ffb52e' : '#fff0b8'), 0.045); return { w, us: i % 2 === 0, k: Math.floor(i / 2) / 7 } })
    // The tape: one at each end, and it has to be let out a little more every year.
    const tape = kit.live(g), band = kit.live(tape); kit.box(band, '#f4cf2a', 1, 0.05, 0.012, 0.5, 0, 0); for (let i = 0; i < 20; i++) kit.box(band, '#23232b', 0.006, i % 5 ? 0.02 : 0.035, 0.014, i / 20 + 0.02, 0, 0.0)
    const here = doll(kit, g, '#f7f8f8', { trousers: '#33405a', hair: '#e2c069' }), there = doll(kit, usa, '#f7f8f8', { trousers: '#7a4a3a', hair: '#2b2430', skin: '#a8704a' }), grip = [limb(kit, here, '#f7f8f8', 1), limb(kit, there, '#f7f8f8', 1, 0.17, '#a8704a')], cheer = [limb(kit, here, '#f7f8f8', -1), limb(kit, there, '#f7f8f8', -1, 0.17, '#a8704a')]; there.position.set(-0.32, 0.014, 0.1); there.scale.setScalar(0.52); here.scale.setScalar(0.56)
    const marks = ['+2 cm', '+4 cm', '+6 cm'].map((text) => { const o = faint(kit.live(g)); kit.box(o, '#c8402f', 0.62, 0.19, 0.02, 0, -0.095, -0.012); kit.sign(o, text, 0.16, 0, 0, 0.002, { bg: '#fffdf4', ink: '#c8402f', font: '800 88px "Alegreya Sans", sans-serif' }); return o }), YEAR = [7.2, 8.9, 10.6], H1: P = [-0.4, 0.6]
    secret('america', g, {
      seconds: 16,
      cues: [[0.8, () => sound.hiss({ from: 300, to: 600, dur: 2, vol: 0.09 })], [2.9, () => sound.tune('84:.5 88:.5 91:1', { bpm: 170, voice: 'glass', vol: 0.12 })], ...Array.from({ length: 12 }, (_, i): Cue => [3.6 + i * 0.28, () => sound.note(i % 2 ? 91 : 86, { voice: 'glass', dur: 0.1, vol: 0.05 })]), [5.8, () => sound.glide(300, 900, { dur: 0.6, vol: 0.06, type: 'triangle' })], ...YEAR.map((q, i): Cue => [q + 0.35, () => { sound.note(40, { voice: 'wood', dur: 0.25, vol: 0.2 }); sound.note(67 + i * 4, { voice: 'brass', dur: 0.4, vol: 0.12, delay: 0.15 }) }]), [12.2, () => sound.tune('79:.5 76:.5 72:1', { bpm: 170, voice: 'wood', vol: 0.12 })]],
      play(t) {
        const come = ramp(t, 0.7, 2.6) * (1 - ramp(t, 13.4, 15.4)), drift = YEAR.reduce((s, q) => s + 0.13 * ramp(t, q, q + 0.5), 0) * (1 - ramp(t, 13.4, 15.4)); usa.visible = t > 0.6 && t < 15.5; usa.position.set(lerp(3.6, AT[0], come) + drift, 0.02 + 0.006 * Math.sin(t * 2), lerp(1.7, AT[1], come) + drift * 0.25)
        const up = hold(t, 2.4, 3.3, 13.2, 14.6); big.rotation.set(lerp(0.75, 0.05, up), lerp(-0.5, 0.0, up), lerp(0, -0.36, up)); small.rotation.set(lerp(0.6, -0.75, up), 0, 0.2); show(star, pop(part(t, 2.7, 3.2)) * (1 - ramp(t, 12.6, 13.2)) * (1 + 0.12 * Math.sin(t * 9))); star.position.copy(S)
        const a = V(BX, 0.72, BZ), b = V(usa.position.x + 0.13, 0.34, usa.position.z - 0.06); waves.forEach(({ w, us, k }) => { const u = (t * 0.55 + k + (us ? 0 : 0.07)) % 1; w.visible = t > 3.3 + k && t < 12.4; w.position.lerpVectors(S, us ? a : b, 0.06 + u * 0.92); w.scale.setScalar(0.7 + 0.35 * Math.sin(u * 30)) })
        if (!stroll(here, t, [-0.28, -0.12], H1, 4.6, 5.6, 0.014)) here.rotation.y = t < 4.6 ? 0.4 : 1.05; if (t > 13) { if (!stroll(here, t, H1, [-0.28, -0.12], 13.2, 14.4, 0.014)) here.rotation.y = 0.4 } there.rotation.y = -1.25
        const on = hold(t, 5.7, 6.3, 12.5, 13), joy = hold(t, 11.2, 11.5, 12.4, 12.7), pull = YEAR.reduce((s, q) => s + hop(t, q, q + 0.5), 0); grip[0].rotation.x = -1.5 * on; grip[1].rotation.x = -1.5 * on; cheer.forEach((q, i) => q.rotation.set(-2.8 * joy, 0, 0.4 * Math.sin(t * 9 + i) * joy)); here.position.y += 0.05 * Math.abs(Math.sin(t * 8)) * joy + 0.03 * pull; here.position.x -= 0.02 * pull; there.position.y = 0.014 + 0.05 * Math.abs(Math.sin(t * 8 + 1)) * joy
        const A = V(H1[0] + 0.1, 0.19, H1[1] + 0.08), B = V(usa.position.x - 0.42, 0.2, usa.position.z + 0.09), d = B.clone().sub(A), len = d.length(); tape.visible = on > 0.02; tape.position.copy(A); tape.rotation.set(0, Math.atan2(-d.z, d.x), 0); band.scale.set(Math.max(0.01, len * on), 1, 1)
        marks.forEach((o, i) => { const s = part(t, YEAR[i] + 0.3, YEAR[i] + 0.6), end = i < 2 ? part(t, YEAR[i + 1], YEAR[i + 1] + 0.25) : ramp(t, 12.6, 13); show(o, pop(s) * (s > 0 ? 1 : 0) * (1 - end), 1); o.position.set((A.x + B.x) / 2, 0.5 + 0.02 * Math.sin(t * 3), (A.z + B.z) / 2); o.rotation.x = -0.2 })
      },
      idle(t) { big.rotation.y = -0.5 + 0.35 * Math.sin(t * 0.18) },
      focus: 0.113, look: [0.42, 0.2, 1.1], walk: [[0, 0, 29]], photo: 9.7,
    })
  }
}

// The small things: a bird that borrows, caterpillars at lunch, somebody who waits for the ice, and trees that walk.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { birch } from './land'
import { bluethroat, hiker, screen } from './models'
import { SPOT, V, type Cue, type Stage } from './stage'

export function secrets({ kit, root, sound, secret, land }: Stage) {
  const { height } = land

  // ---------- the bluethroat ----------
  {
    const [X, Z] = SPOT.bird, Y = height(X, Z), g = kit.live(root, X, Y, Z), floor = (x: number, z: number) => height(X + x, Z + z) - Y, TOP = 0.46
    // A willow bush with two bare twigs that make good seats.
    for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 0.06 + 0.2 * Math.sqrt(i / 15), x = Math.cos(a) * r, z = Math.sin(a) * r; kit.ball(g, ['#b6a63e', '#9b9a48', '#cfae3c', '#a88b3a'][i % 4], 0.1, x, 0.13 + 0.1 * dice(i, 2), z, 0.085) }
    for (const [x, y, z] of [[0, TOP, 0], [0.4, 0.4, 0.06]] as const) kit.tube(g, '#6b5240', [[x * 0.3, 0, z * 0.3], [x * 0.7 + 0.02, y * 0.55, z], [x, y, z]], 0.012)
    const b = bluethroat(kit, g); b.g.position.set(0, TOP + 0.03, 0); b.g.scale.setScalar(1.3)
    const cuckoo = kit.live(g); kit.ball(cuckoo, '#8d9aa8', 0.13, 0, 0, 0, 0.06, 0.055); kit.ball(cuckoo, '#eef0ee', 0.1, 0.01, -0.02, 0, 0.05, 0.05); for (let i = 0; i < 4; i++) kit.box(cuckoo, '#59636e', 0.012, 0.045, 0.085, -0.05 + i * 0.035, -0.062, 0); kit.box(cuckoo, '#59636e', 0.15, 0.014, 0.05, -0.18, -0.01, 0); kit.rod(cuckoo, '#e8b23c', [0.01, -0.05, 0.02], [0.02, -0.11, 0.02], 0.007); kit.rod(cuckoo, '#e8b23c', [0.01, -0.05, -0.02], [0.02, -0.11, -0.02], 0.007)
    const face = kit.live(cuckoo, 0.12, 0.05, 0); kit.ball(face, '#8d9aa8', 0.052); for (const s of [-1, 1]) { kit.ball(face, '#f2c53c', 0.014, 0.03, 0.014, s * 0.034); kit.ball(face, '#17181d', 0.008, 0.038, 0.015, s * 0.041) } kit.cone(face, '#3a3a36', 0.014, 0.05, 0.045, 0, 0, 6).rotation.z = -Math.PI / 2
    const flap = [-1, 1].map((s) => { const w = kit.live(cuckoo, 0, 0.03, s * 0.045); kit.ball(w, '#76838f', 0.07, -0.03, 0, s * 0.09, 0.012, 0.11); return w })
    const h = hiker(kit, g, { coat: '#e0452f', trousers: '#3a4660', hair: '#d9b25f', size: 0.62 }, '#2f6fae'), watch = kit.live(h.armL, -0.028, -0.11, 0); kit.box(watch, '#f2efe6', 0.03, 0.03, 0.066, 0, -0.01, 0)
    const NOTES = ['#1f6fd8', '#e0452f', '#e8b63e'], notes = Array.from({ length: 6 }, (_, i) => { const n = kit.live(g); kit.ball(n, NOTES[i % 3], 0.022, 0, 0, 0, 0.018); kit.rod(n, NOTES[i % 3], [0.02, 0, 0], [0.02, 0.09, 0], 0.006); kit.rod(n, NOTES[i % 3], [0.02, 0.09, 0], [0.05, 0.07, 0], 0.007); return n })
    const own = [0.3, 0.9, 1.4], tick = [2.4, 2.9, 3.4, 3.9, 4.4, 4.9], fake = [5.8, 8.2], real = [7.2]
    const beak = (k: number) => { b.up.rotation.z = 0.45 * k; b.low.rotation.z = -0.5 * k; b.bib.scale.setScalar(1 + 0.28 * k) }
    const place = (o: T.Object3D, x: number, z: number, y = 0) => o.position.set(x, floor(x, z) + 0.01 + y, z)
    secret('bluethroat', g, {
      seconds: 13,
      cues: [...own.map((s, i): Cue => [s, () => { sound.glide(2600 + 300 * i, 3600, { dur: 0.12, vol: 0.05 }); sound.glide(3300, 2500 - 200 * i, { dur: 0.2, delay: 0.14, vol: 0.05 }); sound.glide(2900, 3900, { dur: 0.1, delay: 0.36, vol: 0.04 }) }]), ...tick.map((s, i): Cue => [s, () => sound.note(i % 2 ? 84 : 89, { voice: 'wood', dur: 0.08, vol: 0.18 })]), ...fake.map((s): Cue => [s, () => sound.tune('76:.6 72:1', { bpm: 120, voice: 'organ', vol: 0.09 })]), ...real.map((s): Cue => [s, () => sound.tune('76:.6 72:1', { bpm: 120, voice: 'organ', vol: 0.14 })]), [6.3, () => sound.hiss({ from: 900, to: 1500, dur: 0.6, vol: 0.05 })], [10, () => { sound.glide(2600, 3600, { dur: 0.12, vol: 0.05 }); sound.glide(3300, 2300, { dur: 0.2, delay: 0.14, vol: 0.05 }); sound.tune('60 58', { bpm: 200, voice: 'brass', delay: 0.9, vol: 0.08 }) }], [11.1, () => sound.hiss({ from: 1500, to: 900, dur: 0.6, vol: 0.05 })]],
      idle(t) { const k = Math.max(0, Math.sin(t * 1.1)) * Math.abs(Math.sin(t * 13)); beak(k); b.head.rotation.set(0, 0.5 * Math.sin(t * 0.6), 0.25 * Math.max(0, Math.sin(t * 1.1))); b.tail.rotation.z = 0.3 * Math.max(0, Math.sin(t * 2.3)) },
      play(t) {
        let sing = 0, sway = 0; for (const s of own) sing = Math.max(sing, hold(t, s, s + 0.06, s + 0.4, s + 0.5) * (0.6 + 0.4 * Math.sin(t * 40))); for (const s of tick) sing = Math.max(sing, hold(t, s - 0.03, s + 0.02, s + 0.08, s + 0.2)); for (const s of fake) sing = Math.max(sing, hold(t, s, s + 0.05, s + 0.2, s + 0.28), hold(t, s + 0.3, s + 0.35, s + 0.7, s + 0.85)); sing = Math.max(sing, hold(t, 10, 10.05, 10.4, 10.55) * (0.6 + 0.4 * Math.sin(t * 40)))
        // It keeps time with its tail, like a pendulum.
        const clock = hold(t, 2.2, 2.4, 5, 5.2); sway = Math.sin(((t - 2.4) / 0.5) * Math.PI + Math.PI / 2) * clock; beak(sing); b.tail.rotation.set(0, 0.9 * sway, 0.25 * sing); b.head.rotation.set(0.25 * sway, 0.5 * hold(t, 7, 7.3, 7.9, 8.1) + 0.3 * hold(t, 10.8, 11, 12.4, 12.8), 0.35 * sing); b.g.rotation.z = 0.12 * sing
        // Somebody with a watch comes by.
        const k = part(t, 0.9, 2.5), away = part(t, 5.3, 7.4); h.g.visible = t > 0.9 && away < 1; place(h.g, lerp(-1.15, -0.42, k) - 0.95 * away, 0.3 + 0.12 * away); h.g.rotation.y = away > 0 ? -1.4 : lerp(1.57, 0.6, ramp(t, 2.3, 2.7)); h.g.scale.setScalar(0.62 * ramp(t, 0.9, 1.2) * (1 - ramp(away, 0.88, 1)) + 0.001); h.walk(t * 8, (k > 0 && k < 1) || away > 0 ? 0.6 : 0)
        const look = hold(t, 2.9, 3.3, 5, 5.3); h.armL.rotation.x += -1.9 * look; h.armL.rotation.z = 0.7 * look; h.head.rotation.set(0.35 * look, -0.35 * look, 0.2 * Math.sin(t * 6) * look); h.armR.rotation.x += -1.7 * look; h.armR.rotation.z = (-0.5 - 0.2 * Math.abs(Math.sin(t * 9))) * look
        // And somebody who thinks that they have been called.
        const inn = ramp(t, 6.2, 7), out = ramp(t, 11, 12.4), nearer = 0.1 * hop(t, 8.9, 9.1) + 0.1 * hop(t, 9.2, 9.4), hopIn = 0.055 * (ramp(t, 8.9, 9.1) + ramp(t, 9.2, 9.4)); cuckoo.visible = t > 6.2 && out < 1; cuckoo.position.set(lerp(1.5, 0.4, inn) - hopIn * 1.1 + 1.4 * out, lerp(1.3, 0.51, inn) + nearer * 0.5 + 0.9 * out, lerp(-0.7, 0.06, inn) - 0.4 * out); cuckoo.scale.setScalar(ramp(t, 6.2, 6.5) * (1 - ramp(out, 0.8, 1)) + 0.001)
        const back = ramp(t, 10.6, 11); cuckoo.rotation.set(0, lerp(Math.PI - 0.5, Math.PI, inn) + (Math.PI - 0.0) * back, 0.2 * hold(t, 7.2, 7.3, 7.7, 7.9)); flap.forEach((w, i) => (w.rotation.set((i ? -1 : 1) * (inn < 1 || out > 0 ? Math.sin(t * 24) * 0.7 : 0), 0, 0), (w.rotation.y = (i ? -1 : 1) * (inn < 1 || out > 0 ? 0 : 1.25)))); face.rotation.set(0.5 * hold(t, 8.2, 8.5, 9.4, 9.7), 0.7 * Math.sin((t - 7) * 5) * hold(t, 7, 7.1, 7.15, 7.2), 0)
        notes.forEach((n, i) => { const a = [0.35, 1, 1.5, 5.9, 8.3, 10.1][i], q = part(t, a, a + 1.3); n.visible = q > 0 && q < 1; n.position.set(0.16 + 0.22 * q, TOP + 0.24 + 0.32 * q, 0.1 * Math.sin(q * 6 + i)); n.scale.setScalar(Math.max(0.001, 1.25 * hold(q, 0, 0.15, 0.7, 1))) })
      },
      focus: 0.066, look: [0.12, 0.53, 0], walk: [[0, -6, 14]], photo: 8.4,
    })
  }

  // ---------- the hungry years ----------
  {
    const [X, Z] = SPOT.moth, Y = height(X, Z), g = kit.live(root, X, Y, Z), floor = (x: number, z: number) => height(X + x, Z + z) - Y, dead = '#a9a49b'
    const spots: P2[] = [[-0.52, -0.08], [-0.2, -0.28], [0.1, 0.02], [0.4, -0.24], [0.62, 0.08]], leaf = ['#e2a92c', '#efc244', '#d98a24', '#e6b437', '#d9902c'], ball = new T.IcosahedronGeometry(1, 1)
    const wood = spots.map(([x, z], i) => {
      const t = kit.live(g, x, floor(x, z) - 0.02, z), H = 0.62 + 0.1 * dice(i, 3), stem = kit.live(t), crown: T.Object3D[] = [], grey = kit.live(t)
      for (const [o, c, d] of [[stem, '#f1ece2', '#5a4a44'], [grey, dead, '#6b6760']] as const) { kit.rod(o, c, [0, 0, 0], [0.02, H, 0], 0.022); for (const [a, y] of [[0.5, 0.45], [2.6, 0.55], [4.4, 0.65], [1.5, 0.75]]) kit.rod(o, c, [0.012, H * y, 0], [Math.cos(a) * 0.14, H * (y + 0.26), Math.sin(a) * 0.14], 0.01); for (let k = 0; k < 4; k++) kit.box(o, d, 0.03, 0.01, 0.046, 0.005, H * (0.15 + k * 0.17), 0) }
      for (const [a, y, r] of [[0, 1.02, 0.17], [0.5, 0.74, 0.12], [2.6, 0.84, 0.125], [4.4, 0.92, 0.12], [1.5, 1, 0.11]]) { const c = kit.live(t, y === 1.02 ? 0.02 : Math.cos(a) * 0.13, H * y, y === 1.02 ? 0 : Math.sin(a) * 0.13), m = kit.mesh(c, ball, leaf[(i + crown.length) % 5]); m.scale.setScalar(r); crown.push(c) }
      const young = [-1, 0, 1].map((s) => { const y = kit.live(t, 0.06 * s + 0.01, 0.01, 0.05 - 0.03 * Math.abs(s)); birch(kit, y, 0, 0, 0.85 + 0.12 * dice(i, s + 4), 0, i + s + 6); return y })
      return { t, stem, grey, crown, young, H, dies: i !== 1 && i !== 3 }
    })
    const grubs = Array.from({ length: 12 }, (_, i) => { const c = kit.live(g), seg = Array.from({ length: 5 }, (_, k) => { const s = kit.live(c, 0, 0, 0); kit.ball(s, k % 2 ? '#8fc04a' : '#a6d25c', 0.021); if (!k) { kit.ball(s, '#5e8a34', 0.022, 0.01, 0.004, 0); for (const e of [-1, 1]) kit.ball(s, '#17181d', 0.006, 0.026, 0.012, e * 0.011) } return s }); return { c, seg, tree: i % 5, side: (i * 2.1) % TAU, from: 0.2 + 0.13 * i } })
    const moths = Array.from({ length: 10 }, (_, i) => { const m = kit.live(g); kit.ball(m, '#8b857c', 0.024, 0, 0, 0, 0.009, 0.009); const w = [-1, 1].map((s) => { const q = kit.live(m); kit.ball(q, ['#c9c2b4', '#b8b1a6'][i % 2], 0.03, -0.004, 0, s * 0.032, 0.004, 0.032); return q }); return { m, w } })
    const late = kit.live(g), lateSeg = Array.from({ length: 6 }, (_, k) => { const s = kit.live(late); kit.ball(s, k % 2 ? '#8fc04a' : '#a6d25c', 0.032); if (!k) { kit.ball(s, '#5e8a34', 0.034, 0.012, 0.006, 0); for (const e of [-1, 1]) { kit.ball(s, '#ffffff', 0.012, 0.032, 0.022, e * 0.017); kit.ball(s, '#17181d', 0.006, 0.043, 0.022, e * 0.018) } kit.box(s, '#ffffff', 0.012, 0.05, 0.046, 0.03, -0.055, 0) } return s })
    secret('moth', g, {
      seconds: 14.5,
      cues: [[0.2, () => sound.tune('60:.5 62:.5 63:.5 65:.5 67:.5 65:.5 63:.5 62:.5', { bpm: 200, voice: 'wood', vol: 0.08 })], ...Array.from({ length: 16 }, (_, i): Cue => [2.5 + i * 0.2, () => sound.hiss({ from: 2600 - (i % 3) * 500, to: 1500, dur: 0.09, vol: 0.13 })]), [6.2, () => sound.glide(150, 85, { dur: 0.45, vol: 0.14, type: 'sawtooth' })], [7.3, () => sound.hiss({ from: 2400, to: 3600, dur: 1.8, vol: 0.05 })], [9, () => sound.note(41, { voice: 'organ', dur: 1.3, vol: 0.1 })], ...[10.1, 10.5, 10.9].map((s, i): Cue => [s, () => sound.tune('67:.5 71:.5 74:1', { bpm: 280, voice: 'glass', delay: 0, vol: 0.06 + 0.01 * i })]), [13.1, () => sound.hiss({ from: 2600, to: 1500, dur: 0.1, vol: 0.18 })], [13.5, () => sound.note(79, { voice: 'glass', vol: 0.08 })]],
      play(t) {
        const eaten = (i: number, k: number) => part(t, 2.4 + 0.5 * dice(i, k) + k * 0.42, 3.5 + 0.5 * dice(i, k) + k * 0.5)
        wood.forEach(({ stem, grey, crown, young, dies, t: tree }, i) => {
          const shake = 0.02 * Math.sin(t * 17 + i) * hold(t, 2.4, 2.8, 5.6, 6.1), old = dies ? ramp(t, 8, 9) : 0, fall = dies ? part(t, 9, 9.8) ** 2 : 0; tree.rotation.z = shake
          crown.forEach((c, k) => { const back = dies ? 0 : ramp(t, 10.2 + k * 0.15, 11.4 + k * 0.15), v = t <= 0 ? 1 : Math.max(1 - eaten(i, k), back); c.visible = v > 0.02; c.scale.setScalar(Math.max(0.001, v)) })
          stem.visible = old < 0.5; grey.visible = old >= 0.5 && fall < 1; for (const o of [stem, grey]) { o.rotation.set(0, 0, 0.0); if (fall > 0) { o.rotation.x = -1.45 * fall; o.scale.setScalar(1 - ramp(fall, 0.7, 1) * 0.98) } else o.scale.setScalar(1) }
          young.forEach((y, k) => { const q = part(t, 9.9 + 0.25 * k + 0.12 * i, 11.8 + 0.25 * k + 0.12 * i); y.visible = dies && q > 0; y.scale.setScalar(Math.max(0.001, pop(q) * 0.92)); y.rotation.set(0.1 * (k - 1), 0, -0.14 * (k - 1)) })
        })
        for (const { c, seg, tree, side, from } of grubs) {
          const { H, t: w } = wood[tree], crawl = part(t, from, from + 2), climb = part(t, from + 1.2, from + 3.6), out = ramp(t, 7, 7.6), fat = 1 + 1.0 * part(t, 3, 6), r = 0.026 + 0.012 * fat; c.visible = t > from && out < 1
          const sx = w.position.x + 0.5 * Math.cos(side), sz = w.position.z + 0.42 + 0.1 * Math.sin(side), on = climb > 0
          seg.forEach((s, k) => { const lag = 0.03 * k * fat, arch = 0.016 * Math.max(0, Math.sin(t * 12 - k * 1.1)); if (!on) { const q = Math.max(0, crawl - 0.075 * k), x = lerp(sx, w.position.x, q / 0.62 > 1 ? 1 : q / 0.62), z = lerp(sz, w.position.z + r, Math.min(1, q / 0.62)); s.position.set(x, floor(x, z) + 0.02 + arch, z); s.rotation.set(0, Math.atan2(-(w.position.z - sz), w.position.x - sx), 0) } else { const y = Math.max(0.02, climb * H * (0.62 + 0.3 * dice(tree, side)) - lag), a = Math.PI / 2 + 0.7 * Math.sin(side * 3) + climb * 1.1 * Math.sin(side); s.position.set(w.position.x + 0.012 + Math.cos(a) * (r + arch), w.position.y + y, w.position.z + Math.sin(a) * (r + arch)); s.rotation.set(0, 0, Math.PI / 2) } s.scale.setScalar(fat * (1 - 0.9 * out)) })
        }
        moths.forEach(({ m, w }, i) => { const a = 7 + i * 0.12, k = part(t, a, a + 3), tr = wood[i % 5]; m.visible = k > 0 && k < 1; const an = i * 2.4 + k * 7; m.position.set(tr.t.position.x + Math.cos(an) * 0.28 * k + 0.6 * k * k * (i % 2 ? 1 : -1), 0.42 + 1.0 * k + 0.04 * Math.sin(t * 12 + i), tr.t.position.z + 0.08 + Math.sin(an) * 0.28 * k); m.rotation.y = -an; m.scale.setScalar(1.5 * hold(k, 0, 0.1, 0.8, 1) + 0.001); w.forEach((q, s) => (q.rotation.x = (s ? -1 : 1) * Math.sin(t * 26 + i) * 0.9)) })
        // One of them has overslept.
        const k = part(t, 10.6, 12.8), gone = 1 - ramp(t, 14.1, 14.5); late.visible = t > 10.6 && gone > 0.02; const bow = 0.35 * hold(t, 12.9, 13.05, 13.15, 13.4); lateSeg.forEach((s, n) => { const x = lerp(-0.75, 0.0, k) - n * 0.045, z = 0.36, rear = Math.max(0, 1 - n * 0.42) * ramp(t, 12.6, 12.9) * 0.1; s.position.set(x + bow * 0.12 * (n ? 0 : 1), floor(x, z) + 0.03 + 0.03 * Math.max(0, Math.sin(t * 9 - n * 0.9)) * (k < 1 ? 1 : 0) + rear, z); s.rotation.set(0, n ? 0 : -1.2 * ramp(t, 13.5, 13.7), -bow); s.scale.setScalar(ramp(t, 10.6, 10.9) * gone + 0.001) })
      },
      focus: 0.09, look: [0.05, 0.52, 0.1], walk: [[0, -4, 20]], photo: 4.1,
    })
  }

  // ---------- waiting for the ice ----------
  {
    const [X, Z] = SPOT.ice, g = kit.live(root, X, 0.02, Z), px = 0.82, pz = -0.86, shoreY = Math.max(0.09, height(X + px, Z + pz)) - 0.02 + 0.01
    // A jetty to stand on, and a bench.
    kit.box(g, '#8f7455', 0.2, 0.02, 0.62, px - 0.02, 0.09, pz + 0.32); for (const z of [0.1, 0.55]) for (const s of [-1, 1]) kit.rod(g, '#6b5240', [px - 0.02 + s * 0.085, -0.15, pz + z], [px - 0.02 + s * 0.085, 0.12, pz + z], 0.013)
    const DECK = 0.11, people = [['#7a5f42', '#4a4238', '#c9b48a'], ['#4f6f4a', '#3a4660', '#e8e2d2'], ['#e0452f', '#2f3646', '#2f6fae']].map(([coat, trousers, hat], i) => { const p = kit.person(g, px - 0.02, DECK, pz + 0.46, { coat, trousers, size: 0.62, hair: ['#4a3024', '#d9b25f', '#8a5a34'][i], hat: i === 2 ? hat : undefined, turn: -0.35 }); if (!i) { kit.disk(p.head, hat, 0.085, 0.04, 0, 0.12, 0, 0.07, 12); kit.disk(p.head, hat, 0.11, 0.012, 0, 0.12, 0.02, 0.11, 12); kit.ball(p.head, '#4a3024', 0.05, 0, 0.03, 0.06, 0.02, 0.03) } if (i === 1) kit.ball(p.head, hat, 0.094, 0, 0.1, -0.012, 0.07); const book = kit.live(p.armL, 0.02, -0.15, 0.03); kit.box(book, i === 2 ? '#2f6fae' : '#6b3a2c', 0.1, 0.012, 0.075, 0.02, 0, 0.02); kit.box(book, '#fbf8ec', 0.09, 0.014, 0.068, 0.02, 0.003, 0.02); const pencil = kit.live(p.armR, 0.02, -0.15, 0.02); kit.rod(pencil, '#e8b63e', [0, 0.03, 0], [-0.01, -0.03, 0.03], 0.006); return p })
    const stool = kit.live(g), cup = kit.live(g); kit.box(stool, '#2f8f86', 0.12, 0.014, 0.1, 0, 0.1, 0); kit.box(stool, '#2f8f86', 0.12, 0.09, 0.012, 0, 0.11, -0.05); for (const s of [-1, 1]) { kit.rod(stool, '#b8bcc2', [s * 0.05, 0, -0.04], [s * 0.05, 0.1, 0.04], 0.006); kit.rod(stool, '#b8bcc2', [s * 0.05, 0, 0.04], [s * 0.05, 0.1, -0.04], 0.006) } kit.disk(cup, '#d8402f', 0.018, 0.035, 0, 0, 0, 0.022, 9)
    // Plates of ice that fit together, until they do not.
    const S = 0.27, plates: { m: T.Group; x: number; z: number; i: number }[] = []; for (let r = -5; r <= 5; r++) for (let q = -7; q <= 7; q++) { const x = (q + (r % 2 ? 0.5 : 0)) * S, z = r * S * 0.866; if (Math.hypot(x / 1.75, z / 1.02) > 1 || height(X + x, Z + z) > -0.01 || (Math.abs(x - px + 0.02) < 0.24 && z < pz + 0.78)) continue; const m = kit.live(g, x, 0, z), i = plates.length, d = kit.disk(m, ['#f3f9fc', '#e6f1f7', '#dcebf3'][i % 3], S * 0.585, 0.045, 0, 0, 0, S * 0.57, 6); void d; kit.disk(m, '#ffffff', S * 0.4, 0.008, 0.02 * dice(i, 1), 0.043, 0.02 * dice(i, 2), S * 0.36, 6); plates.push({ m, x, z, i }) }
    const YEARS: [from: number, crack: number, end: number][] = [[0, 2.6, 4.6], [4.6, 6.6, 8.4], [8.4, 9.7, 13.5]]
    const signs = ['1916', '1966', 'NOW'].map((text, i) => { const s = kit.live(g, px + 0.24, 0.02 + shoreY, pz + 0.05); kit.rod(s, '#6b5240', [0, 0, 0], [0, 0.26, 0], 0.012); kit.box(s, '#6b5240', 0.25, 0.12, 0.012, 0, 0.23, -0.008); kit.sign(s, text, 0.1, 0, 0.29, 0.004, { bg: ['#efe2c2', '#cfe3d2', '#dcecf7'][i], ink: '#2b2430', font: '800 84px Georgia, serif' }); return s })
    secret('ice', g, {
      seconds: 13.5,
      cues: [...YEARS.flatMap(([a, crack], i): Cue[] => [[a + 0.2, () => sound.tune(i === 2 ? '84 88' : '76 79 84', { bpm: 300, voice: 'glass', vol: 0.07 })], [crack, () => { sound.glide(1400, 90, { dur: 0.45, vol: 0.13, type: 'triangle' }); sound.hiss({ from: 1800, to: 300, dur: 0.6, vol: 0.18 }) }], [crack + 0.35, () => sound.glide(900, 120, { dur: 0.5, vol: 0.08, type: 'triangle' })]]), [3.6, () => sound.hiss({ from: 3600, to: 4200, dur: 0.4, vol: 0.05 })], [7.6, () => sound.hiss({ from: 3600, to: 4200, dur: 0.4, vol: 0.05 })], [11.4, () => sound.tune('64:.5 60:1', { bpm: 170, voice: 'wood', vol: 0.12 })], [12.3, () => sound.hiss({ from: 3600, to: 4200, dur: 0.4, vol: 0.05 })]],
      idle(t) { const p = people[2]; p.head.rotation.y = 0.5 * Math.sin(t * 0.5); p.armL.rotation.x = -1.1; p.armR.rotation.x = -1 },
      play(t) {
        const y = t <= 0 ? 2 : t < 4.6 ? 0 : t < 8.4 ? 1 : 2, [a, crack] = YEARS[y], fast = [1.5, 1.35, 0.9][y]
        for (const { m, x, z, i } of plates) { const cold = t <= 0 ? 0 : ramp(t, a + 0.02 * i * 0.5, a + 0.35 + 0.02 * i * 0.5), go = part(t, crack + 0.5 * dice(i, 7) * fast, crack + (0.8 + dice(i, 8)) * fast), k = cold * (1 - ramp(go, 0.35, 1)); m.visible = k > 0.02; m.scale.set(Math.max(0.001, k), Math.max(0.001, k), Math.max(0.001, k)); const l = Math.hypot(x, z) || 1; m.position.set(x + (x / l) * 0.16 * go + 0.05 * Math.sin(i) * go, 0.012 * Math.sin(t * 3 + i) * Math.min(1, go * 4) - 0.02 * go, z + 0.1 * (z / l) * go + 0.05 * go); m.rotation.y = (dice(i, 3) - 0.5) * 1.5 * go }
        people.forEach((p, i) => {
          p.g.visible = i === y; const w = i === 0 ? hold(t, 3.4, 3.6, 4.3, 4.6) : i === 1 ? hold(t, 7.4, 7.6, 8.2, 8.4) : hold(t, 12, 12.2, 13.1, 13.4), wow = i < 2 ? hold(t, crack + 0.1, crack + 0.25, crack + 0.6, crack + 0.8) : hold(t, 10.9, 11.1, 11.6, 11.9)
          // The third one has brought a chair and coffee. It takes a moment to put them up.
          const busy = i === 2 && t > 0 ? hold(t, 8.6, 8.9, 10.7, 10.95) : 0; p.g.rotation.y = -0.35 + 2.3 * busy; p.g.rotation.x = 0.35 * busy * (0.8 + 0.2 * Math.sin(t * 7)); p.armL.rotation.set(-1.1 - 0.6 * wow, 0, 0); p.armR.rotation.set(-1 - 1.3 * wow + 0.12 * Math.sin(t * 30) * w, 0, 0); p.head.rotation.set(0.45 * w, i === 2 ? 0.7 * Math.sin((t - 10.9) * 6) * hold(t, 10.9, 11, 11.9, 12) : 0.5 * Math.sin(t * 1.4) * (1 - w) * (1 - wow), 0); p.g.position.y = DECK + 0.07 * (i < 2 ? hop(t, crack + 0.1, crack + 0.35) : hop(t, 10.95, 11.2))
        })
        signs.forEach((s, i) => { const k = i === y && t > 0 ? pop(part(t, a + 0.05, a + 0.4)) * (1 - ramp(t, 13.1, 13.5)) : 0; s.visible = k > 0.01; s.scale.setScalar(Math.max(0.001, k)) })
        const q = t > 8.4 ? hold(t, 9.1, 9.5, 13, 13.4) : 0; stool.visible = q > 0.01; stool.scale.setScalar(Math.max(0.001, q)); stool.position.set(px + 0.02, DECK, pz + 0.24); stool.rotation.y = 0.2 + 0.4 * Math.sin(t * 8) * hold(t, 9.1, 9.3, 10.4, 10.7); const u = t > 8.4 ? hold(t, 10.1, 10.4, 13, 13.4) : 0; cup.visible = u > 0.01; cup.scale.setScalar(Math.max(0.001, u)); cup.position.set(px - 0.09, DECK, pz + 0.3)
      },
      focus: 0.105, look: [0.25, 0.26, -0.25], walk: [[0, -16, 27], [10, -16, 27], [11, -16, 22, 0.7]], photo: 3.3,
    })
    screen(kit, root, SPOT.lab[0] - 0.52, height(SPOT.lab[0] - 0.52, SPOT.lab[1] - 0.36), SPOT.lab[1] - 0.36)
  }

  // ---------- trees on the march ----------
  {
    const [X, Z] = SPOT.tree, Y = height(X, Z), g = kit.live(root, X, Y, Z), floor = (x: number, z: number) => height(X + x, Z + z) - Y, UP = [0.98, 0.2]
    /** So far up the slope, and so far to the side. */
    const on = (u: number, v: number, lift = 0) => { const x = u * UP[0] - v * UP[1], z = u * UP[1] + v * UP[0]; return V(x, floor(x, z) + lift, z) }
    const flag = kit.live(g); kit.rod(flag, '#f2efe6', [0, -0.03, 0], [0, 0.3, 0], 0.01); kit.box(flag, '#e0352f', 0.012, 0.1, 0.15, 0, 0.19, 0.08)
    const trees = Array.from({ length: 9 }, (_, i) => { const t = kit.live(g); birch(kit, t, 0, 0, 0.42 + 0.12 * dice(i, 4), 0, i + 2); return { t, v: (i % 5 === 2 ? -0.16 : -0.6 + 0.3 * (i % 5)) + 0.1 * dice(i, 5), u: -0.16 - 0.24 * Math.floor(i / 5) - 0.1 * dice(i, 6) } })
    const fries = kit.person(g, 0, 0, 0, { coat: '#7a6a4a', trousers: '#4a4238', size: 0.62, hair: '#6d4630' }); kit.disk(fries.head, '#8a7a56', 0.09, 0.05, 0, 0.11, 0, 0.07, 12); kit.disk(fries.head, '#8a7a56', 0.12, 0.012, 0, 0.115, 0, 0.12, 12); const box = kit.live(fries.g, 0.09, 0.18, -0.03); kit.ball(box, '#4f7a4a', 0.045, 0, 0, 0, 0.045, 0.08)
    const now = hiker(kit, g, { coat: '#2f8fb8', trousers: '#2f3646', hair: '#4a3024', size: 0.62 }, '#e8a23c', 0.8), sheet = kit.live(now.armL, 0.02, -0.15, 0.02); kit.box(sheet, '#f6eccb', 0.11, 0.01, 0.1, 0.02, 0, 0.03)
    const JUMP = 0.42, hops = (t: number, i: number) => { let n = 0, lift = 0; for (let k = 0; k < 3; k++) { const a = 3.9 + k * 0.95 + 0.09 * i, q = part(t, a, a + 0.4); n += q; lift = Math.max(lift, 4 * q * (1 - q)) } return { u: n * 0.24, lift } }
    const put = (o: T.Object3D, p: T.Vector3, to?: T.Vector3) => { o.position.copy(p); if (to) o.rotation.y = Math.atan2(to.x - p.x, to.z - p.z) }
    secret('treeline', g, {
      seconds: 14,
      cues: [[0.2, () => sound.tune('55 57 59', { bpm: 170, voice: 'wood', vol: 0.09 })], [2.2, () => { sound.note(43, { voice: 'wood', vol: 0.22 }); sound.note(67, { voice: 'glass', vol: 0.08 }) }], ...[0, 1, 2].map((k): Cue => [3.9 + k * 0.95, () => { for (let i = 0; i < 9; i++) sound.note([48, 52, 55][k] + (i % 3) * 4, { voice: 'wood', delay: i * 0.09 + 0.38, vol: 0.09 }) }]), [9.1, () => sound.glide(420, 640, { dur: 0.3, vol: 0.07 })], [11.4, () => sound.note(43, { voice: 'wood', vol: 0.22 })], [12.6, () => { sound.note(60, { voice: 'wood', delay: 0.35, vol: 0.14 }); sound.glide(640, 380, { dur: 0.4, delay: 0.5, vol: 0.07 }) }]],
      idle(t) { flag.rotation.x = 0.08 * Math.sin(t * 2.2); trees[2].t.rotation.x = 0.05 * Math.sin(t * 1.3) },
      play(t) {
        // He comes up the mountain and marks where the last birch stands.
        const a = part(t, 0.1, 1.9), z = part(t, 2.5, 3.9), mine = on(lerp(-0.5, 0, Math.min(1, a / 0.7)) + 0.75 * z, lerp(0.46, 0.14, ramp(a, 0.7, 1)) - 0.1 * z), was = t <= 0; put(fries.g, mine, a < 1 || z > 0 ? mine.clone().add(V(UP[0], 0, UP[1])) : on(0.05, 0)); fries.g.visible = !was && z < 1; fries.g.scale.setScalar(0.62 * ramp(t, 0.1, 0.4) * (1 - ramp(z, 0.8, 1)) + 0.001); fries.walk(t * 9, a < 1 || z > 0 ? 0.6 : 0); if (a >= 1 && z <= 0) fries.armR.rotation.x = -1.6 + 0.9 * ramp(t, 2.05, 2.2)
        // A hundred years go by.
        for (const [i, { t: o, u, v }] of trees.entries()) { const h = was ? { u: 0, lift: 0 } : hops(t, i), more = i === 2 ? part(t, 12.6, 13) : 0, p = on(u + h.u + more * 0.32, v, JUMP * 0.4 * (h.lift + 4 * more * (1 - more)) - 0.02), back = ramp(t, 13.5, 14); if (back > 0 && !was) p.lerp(on(u, v, -0.02), back); o.position.copy(p); o.rotation.set(0, 0, -0.18 * h.lift + 0.03 * Math.sin(t * 2 + i)); o.scale.y = 1 - 0.14 * Math.max(0, h.lift - 0.0) * 0 }
        // Then somebody comes looking for his flag, in the middle of a wood.
        const k = part(t, 6.6, 8.6), up = part(t, 9.6, 11), q = on(lerp(-0.5, -0.13, k) + 0.62 * up, lerp(0.75, 0.17, k)); put(now.g, q, up > 0 && up < 1 ? q.clone().add(V(UP[0], 0, UP[1])) : k < 1 ? on(-0.05, 0.1) : up >= 1 ? on(0.7, 0) : on(0.02, 0)); now.g.visible = !was && t > 6.6 && t < 13.95; now.g.scale.setScalar(0.62 * ramp(t, 6.6, 6.9) * (1 - ramp(t, 13.6, 13.95)) + 0.001); now.walk(t * 9, (k > 0 && k < 1) || (up > 0 && up < 1) ? 0.6 : 0)
        const read = hold(t, 8.5, 8.7, 9, 9.2); now.armL.rotation.x += -1.3 * read; now.head.rotation.set(0.4 * read, 0, 0.15 * hold(t, 12.9, 13.1, 13.5, 13.7)); const take = hold(t, 9.2, 9.45, 11.2, 11.45); now.armR.rotation.x += -1.4 * take; const gasp = hold(t, 12.8, 13, 13.4, 13.6); now.armL.rotation.z = -0.9 * gasp; now.armR.rotation.z = 0.9 * gasp
        const first = part(t, 2, 2.2), old = on(0.02, 0), carried = q.clone().add(V(0.1 * UP[0], 0.12, 0.1 * UP[1])), end = on(0.64, 0); flag.visible = was || t > 2; if (was || t < 9.35) { flag.position.copy(old); flag.position.y += was ? 0 : 0.18 * (1 - first) } else if (t < 11.2) flag.position.lerpVectors(old, carried, part(t, 9.35, 9.6)); else { flag.position.lerpVectors(carried, end, part(t, 11.2, 11.4)); flag.position.lerp(old, ramp(t, 13.5, 14)) }
        flag.rotation.x = 0.08 * Math.sin(t * 2.2) + 0.2 * boing(t, was ? 99 : 2.2, 22, 6)
      },
      focus: 0.075, look: [0.15, 0.56, 0.05], walk: [[0, -42, 26]], photo: 5.05,
    })
  }
}

import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { FALU, doll, face, home, limb, maypole, show } from '../shared'
import { ground } from './ground'
import { loft, parish } from './models'
import { V, type Cue, type Stage } from './sights'

export function secrets({ kit, root, sound, sparks, secret }: Stage) {
  const { spot } = ground()

  // ---------- the longest day: a pole, a village, and frogs ----------
  {
    const s = spot('midsummer'), g = kit.live(root, s.x, s.y, s.z), H = 1.5
    kit.disk(g, '#86b84e', 1.02, 0.03, 0, -0.01, 0, 1.0, 30); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.75 + 0.2 * dice(i, 3); kit.ball(g, ['#ffffff', '#f2c230', '#7f8fd8'][i % 3], 0.022, Math.cos(a) * r, 0.03, Math.sin(a) * r) }
    // Trestles hold the pole up a little while they wait.
    kit.rod(g, '#8a6a4c', [0.5, 0, -0.1], [0.5, 0.3, 0.04], 0.018); kit.rod(g, '#8a6a4c', [0.5, 0, 0.1], [0.5, 0.3, -0.04], 0.018); kit.disk(g, '#8a7a5c', 0.09, 0.05, -0.02, 0, 0, 0.07)
    const pole = maypole(kit, kit.live(g), H), hinge = pole.parent!
    const people = Array.from({ length: 12 }, (_, i) => { const d = parish(kit, g, i), dress = i % 2 ? '#f4efe3' : '#f4efe3'; return { d, arms: [limb(kit, d, dress, -1), limb(kit, d, dress, 1)], lift: i < 6 } })
    const forks = [0, 1, 2, 3].map(() => { const f = kit.live(g); kit.rod(f, '#c9a26e', [0, 0, 0], [0, 1, 0], 0.012); return f }), fiddler = doll(kit, g, '#26324f', { trousers: '#e0b84c', hat: '#23232b' }); fiddler.scale.setScalar(0.62); fiddler.position.set(-0.62, 0.02, 0.72); fiddler.rotation.y = 0.7
    const violin = kit.live(fiddler, 0.02, 0.31, 0.12); kit.ball(violin, '#a8623a', 0.05, 0, 0, 0, 0.018, 0.034); kit.rod(violin, '#4a2f22', [0, 0, 0], [0.14, 0, 0.05], 0.009); const bow = kit.live(violin, 0, 0.025, 0); kit.rod(bow, '#e9dcc0', [-0.02, 0, -0.1], [-0.02, 0, 0.12], 0.006)
    const LIE = -1.32, HEAVE = [1.2, 2.2, 3.2, 4.2], up = (t: number) => HEAVE.reduce((m, q) => m + 0.25 * ramp(t, q, q + 0.6), 0)
    const REEL = '67:.5 71:.5 74 71:.5 67:.5 69 66 67:.5 71:.5 74 79 78:.5 76:.5 74 71 69:.5 66:.5 67'
    const pose = (t: number, wall: number) => {
      const k = up(t), back = ramp(t, 13.2, 14.4), a = LIE * (1 - k) + LIE * back * k + 0.03 * boing(t, 4.8, 14, 4); hinge.rotation.z = a
      const dance = ramp(t, 5, 5.8) * (1 - ramp(t, 12.6, 13.4)), frogs = hold(t, 8.9, 9.1, 12, 12.2), turn = (Math.min(8.9, Math.max(5.4, t)) - 5.4) * 0.62 + (Math.min(12.1, Math.max(9.1, t)) - 9.1) * 0.38
      people.forEach(({ d, arms, lift }, i) => {
        const side = i % 2 ? 1 : -1, n = Math.floor(i / 2), x0 = lift ? 0.3 + n * 0.3 : -0.45 + (n - 3) * 0.3, z0 = lift ? side * 0.22 : side * 0.62, w = (i / 12) * TAU + turn, r = 0.68
        d.position.set(lerp(x0, Math.cos(w) * r, dance), 0.02 + 0.05 * Math.abs(Math.sin(t * 7.8 + (i % 2) * 1.5)) * dance * (1 - frogs) + 0.16 * Math.abs(Math.sin(t * 5.2 + (i % 3) * 0.3)) * frogs + 0.02 * Math.abs(Math.sin(wall * 2 + i)) * (1 - dance), lerp(z0, Math.sin(w) * r, dance)); d.scale.setScalar(0.62); d.scale.y = 0.62 * (1 - 0.32 * frogs * (1 - Math.abs(Math.sin(t * 5.2 + (i % 3) * 0.3))))
        // They look at the pole, then the way they dance.
        const ax = lerp(0.2 - x0, -Math.sin(w), dance), az = lerp(-z0, Math.cos(w), dance); face(d, ax, az)
        const push = lift ? HEAVE.reduce((m, q) => m + hold(t, q - 0.3, q, q + 0.5, q + 0.8), 0) : 0; arms.forEach((m, j) => { m.rotation.set(-1.2 * (lift ? 1 - dance : 0) - 1.0 * push - 1.25 * dance * (1 - frogs) - 2.7 * frogs, 0, (j ? 1 : -1) * (0.25 + 0.9 * dance * (1 - frogs) + 0.25 * frogs)) })
      })
      // Two pairs of forked poles, crossed under the big one.
      forks.forEach((f, i) => { const far = i < 2 ? 0.95 : 0.6, side = i % 2 ? 1 : -1, on = 1 - ramp(t, 4.9, 5.3) + ramp(t, 13.7, 14.4); show(f, on); if (on < 0.02) return; const px = -Math.sin(a) * far, py = Math.cos(a) * far, bx = 0.35 + (i < 2 ? 0.62 : 0.28), by = 0.16, bz = side * 0.24, v = new T.Vector3(px - bx, py - by, -bz); f.position.set(bx, by, bz); f.scale.set(1, Math.max(0.05, v.length()) * on, 1); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()) })
      bow.position.z = 0.07 * Math.sin((t > 0 ? t : wall) * (t > 5 ? 15 : 6))
    }
    secret('midsummer', g, {
      seconds: 14.5,
      cues: [...HEAVE.map((q, i): Cue => [q, () => { sound.note(43 + i * 2, { voice: 'brass', dur: 0.4, vol: 0.12 }); sound.note(55 + i * 2, { voice: 'brass', dur: 0.4, vol: 0.08 }) }]), [4.85, () => { sound.note(36, { voice: 'wood', dur: 0.4, vol: 0.2 }); sparks.burst(V(s.x, s.y + H, s.z), { n: 40, colors: ['#4f8f3f', '#ffffff', '#f2c230', '#7f8fd8'], up: 0.8, speed: 1 }) }], [5.3, () => sound.tune(REEL, { bpm: 215, voice: 'brass', vol: 0.07 })], [9, () => sound.tune('60 60:.5 62:.5 64 64 62:.5 60:.5 62:.5 64:.5 60:2', { bpm: 190, voice: 'wood', vol: 0.14 })], ...[9.3, 9.9, 10.5, 11.1, 11.7].map((q): Cue => [q, () => sound.glide(170, 120, { dur: 0.16, vol: 0.09 })])],
      play: (t) => pose(t, 0), idle: (t) => pose(0, t), focus: 0.15, look: [0.1, 0.55, 0.1], walk: [[0, 0, 34], [5, 0, 34], [8, 20, 42]], photo: 7.4,
    })
  }

  // ---------- the royal way out ----------
  {
    const s = spot('toilet'), g = kit.live(root, s.x, s.y, s.z), house = loft(kit, g); house.position.set(-0.12, 0, -0.12); house.scale.setScalar(0.88)
    const pine = (x: number, z: number, h: number) => kit.spruce(g, x, z, h, 0, { color: '#2c6046' }); pine(-0.95, -0.3, 0.8); pine(-1.02, -0.02, 0.6); pine(-0.9, 0.3, 0.45)
    const cast = kit.live(g), soldiers = [0, 1, 2, 3].map((i) => { const d = doll(kit, cast, '#5b6470', { trousers: '#7a2f38', hat: '#9aa3ab' }), pike = kit.live(d, 0.13, 0, 0.05); kit.rod(pike, '#7a5a3c', [0, 0, 0], [0, 0.85, 0], 0.012); kit.cone(pike, '#cfd6da', 0.028, 0.12, 0, 0.84, 0, 4); return { d, pike, i } })
    const gustav = doll(kit, cast, '#3f9a6a', { trousers: '#c99a3a', hair: '#d9a441', hat: '#2a2f3a' }), arms = [-1, 1].map((k) => limb(kit, gustav, '#3f9a6a', k)); kit.ball(gustav, '#d9a441', 0.06, 0, 0.385, 0.05, 0.065, 0.045)
    const crown = kit.live(gustav, 0, 0.5, 0); kit.disk(crown, '#f2c230', 0.09, 0.05); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.cone(crown, '#f2c230', 0.028, 0.08, Math.cos(a) * 0.078, 0.045, Math.sin(a) * 0.078, 4) }
    const barbro = doll(kit, cast, '#7a2f4a', { skirt: '#7a2f4a', scarf: '#f4efe3' }), wave = limb(kit, barbro, '#7a2f4a', 1), hx = -0.12 + house.hatch[0] * 0.88, hz = -0.12 + house.hatch[2] * 0.88
    // What is under a toilet after seventeen years. Today there is only grass.
    const heap = kit.group(g, hx, 0, hz); kit.ball(heap, '#6d8a3e', 0.17, 0, 0, 0, 0.05, 0.15)
    secret('toilet', g, {
      seconds: 13.5,
      cues: [...[0.7, 1.1, 1.5, 1.9].map((q): Cue => [q, () => sound.note(41, { voice: 'wood', dur: 0.08, vol: 0.14 })]), ...[2.5, 2.8, 3.1].map((q): Cue => [q, () => sound.note(48, { voice: 'wood', dur: 0.1, vol: 0.24 })]), [4.3, () => sound.glide(320, 460, { dur: 0.3, vol: 0.06 })], [5.3, () => sound.glide(900, 200, { dur: 0.45, vol: 0.09 })], [5.75, () => { sound.note(31, { voice: 'wood', dur: 0.4, vol: 0.28 }); sound.hiss({ from: 500, to: 120, dur: 0.3, vol: 0.2 }); sparks.burst(V(s.x + hx, s.y + 0.1, s.z + hz), { n: 22, colors: ['#7a5b3a', '#8f7044', '#6d8a3e'], up: 1, speed: 0.8 }) }], [7.3, () => sound.tune('60:.25 64:.25 67:.25 72:.5', { bpm: 170, voice: 'wood', vol: 0.12 })], [10.1, () => { sound.tune('67:.5 67:.25 67:.25 72:1 76:.5 79:1.5', { bpm: 190, voice: 'brass', vol: 0.13 }); sparks.burst(V(s.x + 0.86, s.y + 0.6, s.z + 0.5), { n: 20, colors: ['#f2c230', '#fff3cf'], up: 0.9, speed: 0.6 }) }]],
      play(t) {
        // Soldiers at the front. At the back a flap opens, and out comes the next king.
        cast.visible = t > 0
        soldiers.forEach(({ d, pike, i }) => { const k = ramp(t, 0.3 + i * 0.15, 2.2 + i * 0.1), off = ramp(t, 11.6, 12.8); show(d, hold(t, 0.2 + i * 0.1, 0.5 + i * 0.1, 12.2, 12.9), 0.62); d.position.set(-0.55 + (i % 2) * 0.24 + 0.05 * (i > 1 ? 1 : 0), 0.03 * Math.abs(Math.sin(t * 8 + i)) * (k > 0 && k < 1 ? 1 : 0), lerp(1.15, 0.36 + (i > 1 ? 0.22 : 0), k) + 0.5 * off); d.rotation.y = Math.PI * (1 - off) + 0.6 * hold(t, 6.2, 6.5, 7, 7.4) * (i % 2 ? 1 : -1); pike.rotation.x = (i < 2 ? 0.5 : 0) * [2.5, 2.8, 3.1].reduce((m, q) => m + hop(t, q - 0.15, q + 0.15), 0) })
        house.flap.rotation.z = -1.7 * hold(t, 4.3, 4.6, 6.1, 6.6) + 0.15 * boing(t, 5.3, 22, 4)
        const fall = part(t, 5.3, 5.75) ** 2, run = ramp(t, 7.2, 8.6), x = lerp(hx, 0.86, run), z = lerp(hz, 0.5, run)
        show(gustav, hold(t, 4.5, 4.9, 12.6, 13.2) * (t < 5.3 ? 0.96 : 1), 0.62); gustav.position.set(x, t < 5.3 ? 0.4 - 0.32 * ramp(t, 4.6, 5.2) : lerp(0.08, 0, fall) + 0.05 * boing(t, 5.8, 16, 5) + 0.04 * Math.abs(Math.sin(t * 11)) * hold(t, 7.2, 7.3, 8.5, 8.6), z)
        gustav.rotation.set(0.2 * hold(t, 7.2, 7.4, 8.4, 8.6), t < 7.2 ? 0.9 : lerp(0.9, 0.15, ramp(t, 8.5, 9.1)) + 1.0 * hold(t, 7.2, 7.4, 8.4, 8.7), 0); arms.forEach((a, i) => { a.rotation.set(-2.9 * hold(t, 4.5, 4.7, 5.8, 6.3) - 2.3 * hold(t, 10, 10.3, 11.6, 12), 0, (i ? 1 : -1) * 0.3) })
        const k = pop(part(t, 9.9, 10.4)); show(crown, t > 9.9 ? k : 0); crown.position.y = 0.5 + 0.35 * (1 - ramp(t, 9.9, 10.5)); crown.rotation.y = t * 1.5
        show(barbro, hold(t, 6.0, 6.4, 9.2, 9.7), 0.55); barbro.position.set(0.33, 0.44, 0.33); barbro.rotation.y = 1.0; wave.rotation.set(-2.7, 0, 0.5 + 0.5 * Math.sin(t * 10))
      },
      focus: 0.13, look: [0.15, 0.42, 0.1], walk: [[0, 0, 34], [3.6, 24, 30, 0.9], [9, 24, 32, 0.95]], photo: 5.05,
    })
  }

  // ---------- one thin tree, and everybody who passed it ----------
  {
    const s = spot('tjikko'), g = kit.live(root, s.x, s.y, s.z); const stones: [number, number, number][] = [[0.3, 0.1, 0.1], [-0.35, 0.22, 0.13], [0.5, -0.2, 0.09], [-0.15, 0.4, 0.07], [-0.55, -0.1, 0.08]]
    for (const [x, z, r] of stones) kit.ball(g, '#a9a69c', r, x, 0, z, r * 0.6)
    const mat = kit.live(g); for (let i = 0; i < 9; i++) kit.ball(mat, ['#3f6b45', '#4a7a4c', '#365f40'][i % 3], 0.14 + 0.05 * dice(i, 2), 0.24 * Math.cos(i * 2.4) * dice(i, 3), 0.03, 0.2 * Math.sin(i * 2.4), 0.07 + 0.03 * dice(i, 4))
    const tree = kit.live(g), dead = kit.live(g), needles = ['#3f6b45', '#4a7a4c', '#365f40']; kit.rod(tree, '#7a6a5c', [0, 0, 0], [0.02, 1.02, 0], 0.022); kit.rod(dead, '#b0a89c', [0, 0, 0], [0.03, 0.95, 0], 0.02)
    // Thin, with short branches all to one side: the wind takes the rest.
    for (let i = 0; i < 15; i++) { const y = 0.22 + i * 0.055, a = i * 2.4, r = (0.15 - i * 0.006) * (0.7 + 0.5 * dice(i, 7)); const b = kit.ball(tree, needles[i % 3], r, 0.01 + Math.cos(a) * r * 0.65 + 0.03, y, Math.sin(a) * r * 0.6, 0.032, r * 0.6); b.rotation.z = -0.35 * Math.cos(a); if (i % 2) kit.rod(dead, '#b0a89c', [0.01, y, 0], [Math.cos(a) * 0.13, y - 0.03, Math.sin(a) * 0.13], 0.008) } kit.cone(tree, needles[1], 0.05, 0.16, 0.02, 0.98, 0, 6)
    const cast = kit.live(g), ice = kit.live(cast), hunter = doll(kit, cast, '#8a6a4c', { trousers: '#6b513c', hair: '#4a3526' }), viking = doll(kit, cast, '#8f3a2c', { trousers: '#4a5058', hair: '#d9a441', hat: '#9aa3ab' }), priest = doll(kit, cast, '#26262e', { trousers: '#26262e', hat: '#26262e' }), hiker = doll(kit, cast, '#e2702e', { trousers: '#3a4660', hat: '#2f6fae' })
    for (let i = 0; i < 9; i++) kit.box(ice, ['#e6f4fa', '#cfe8f3', '#f4fbfd'][i % 3], 0.34, 0.5 + 0.3 * dice(i, 8), 0.4, -0.84 + (i % 5) * 0.4, -0.05, i > 4 ? -0.3 : 0.05).rotation.y = dice(i, 9)
    kit.rod(hunter, '#7a5a3c', [0.13, 0, 0.05], [0.13, 0.75, 0.05], 0.012); kit.cone(hunter, '#5f5f66', 0.025, 0.1, 0.13, 0.74, 0.05, 4); const shield = kit.disk(viking, '#c8402f', 0.12, 0.02, -0.13, 0.26, 0.04, 0.12, 14); shield.rotation.z = Math.PI / 2; kit.box(priest, '#6b4a35', 0.08, 0.1, 0.03, 0, 0.2, 0.11); kit.box(hiker, '#3f7a4c', 0.13, 0.17, 0.08, 0, 0.18, -0.12)
    const dog = kit.live(cast); kit.ball(dog, '#e9e4da', 0.1, 0, 0.13, 0, 0.065, 0.055); kit.ball(dog, '#4d4a50', 0.09, -0.01, 0.15, 0, 0.055, 0.05); kit.ball(dog, '#e9e4da', 0.05, 0.12, 0.2, 0); for (const k of [-1, 1]) kit.cone(dog, '#4d4a50', 0.02, 0.05, 0.11, 0.235, k * 0.03, 4); for (const [x, z] of [[-0.06, 0.03], [-0.06, -0.03], [0.06, 0.03], [0.06, -0.03]]) kit.box(dog, '#e9e4da', 0.022, 0.1, 0.022, x, 0, z); const tail = kit.live(dog, -0.1, 0.17, 0); kit.ball(tail, '#4d4a50', 0.05, -0.02, 0.03, 0, 0.022, 0.022)
    const PASS: [T.Object3D, number][] = [[hunter, 1.9], [viking, 4.2], [priest, 6.4], [hiker, 8.7]]
    secret('tjikko', g, {
      seconds: 13.5,
      cues: [[0.2, () => { sound.hiss({ from: 300, to: 900, dur: 1.6, vol: 0.12 }); sound.tune('84:.5 81:.5 86', { bpm: 170, voice: 'glass', vol: 0.09 }) }], [2.0, () => sound.tune('45 45:.5 48:.5', { bpm: 180, voice: 'wood', vol: 0.16 })], [4.3, () => sound.tune('40 47 45', { bpm: 170, voice: 'brass', vol: 0.09 })], [6.5, () => sound.tune('62 60 57', { bpm: 170, voice: 'organ', vol: 0.09 })], [8.8, () => sound.tune('67:.5 69:.5 71:.5 74:.5', { bpm: 210, voice: 'wood', vol: 0.12 })], ...[3.4, 5.6, 7.8].map((q): Cue => [q, () => sound.glide(220, 700, { dur: 0.7, vol: 0.05 })]), [10.6, () => { sound.glide(500, 760, { dur: 0.09, vol: 0.1 }) }], [11, () => { sound.glide(500, 760, { dur: 0.09, vol: 0.1 }); sparks.burst(V(s.x, s.y + 1, s.z), { n: 16, colors: ['#fff3cf', '#9fcb66'], up: 0.6, speed: 0.4 }) }]],
      play(t) {
        // Nine and a half thousand years in twelve seconds. The trunk comes and goes; the roots do not.
        cast.visible = t > 0; const melt = part(t, 0.7, 2); show(ice, hold(t, 0.05, 0.35, 5, 5.2)); if (t > 2) ice.visible = false; ice.scale.y = Math.max(0.01, ramp(t, 0.05, 0.4) * (1 - melt)); ice.position.x = -0.5 * melt
        // Four trunks: the last one is the one that stands there now.
        const grow = t < 0.1 ? 1 : t < 2 ? 1 - ramp(t, 0.1, 0.4) : t < 3.9 ? 0.55 * hold(t, 2, 2.8, 3.3, 3.7) : t < 6 ? 0.7 * hold(t, 3.9, 4.8, 5.4, 5.8) : t < 8.2 ? 0.6 * hold(t, 6, 6.9, 7.6, 8) : ramp(t, 8.2, 10)
        show(tree, grow); const w = [[3.3, 0.55], [5.4, 0.7], [7.6, 0.6]].find(([q]) => t > q && t < q + 0.8); show(dead, w ? w[1] : 0); if (w) dead.rotation.z = -1.5 * part(t, w[0] + 0.3, w[0] + 0.8) ** 2; mat.scale.setScalar(t < 0.1 ? 1 : t < 2.2 ? Math.max(0.01, ramp(t, 1.6, 2.2)) : 1)
        PASS.forEach(([d, q], i) => { const last = i === 3, k = part(t, q, q + (last ? 1.5 : 1.8)); show(d, last ? hold(t, q, q + 0.3, 12.3, 12.9) : hold(t, q, q + 0.3, q + 1.5, q + 1.8), 0.62); d.position.set(lerp(-0.85, last ? 0.32 : 0.85, k), 0.025 * Math.abs(Math.sin(t * 9)) * (k < 1 ? 1 : 0), 0.36); face(d, last && k >= 1 ? -0.7 : 1, last && k >= 1 ? 0.5 : 0) })
        const k = ramp(t, 9.1, 10.4); show(dog, hold(t, 9, 9.3, 12.3, 12.9), 0.9); dog.position.set(lerp(-0.85, -0.02, k), 0.03 * Math.abs(Math.sin(t * 13)) * (k < 1 ? 1 : 0) + 0.06 * hop(t, 10.5, 10.75) + 0.06 * hop(t, 10.9, 11.15), 0.45); dog.rotation.y = 0.5 * ramp(t, 10.2, 10.5); tail.rotation.y = 0.6 * Math.sin(t * 18)
      },
      idle(t) { tree.rotation.z = 0.018 * Math.sin(t * 1.3) }, focus: 0.115, look: [0, 0.45, 0], walk: [[0, 0, 32]], photo: 9.9,
    })
  }

  // ---------- a pot of red ----------
  {
    const s = spot('paint'), g = kit.live(root, s.x, s.y, s.z)
    const cottage = kit.group(g, -0.28, 0, -0.28), W = 0.62, D = 0.46, H = 0.4, body = (wall: string, by: number) => { const o = kit.live(cottage); home(kit, o, 'falu', 0, 0, { w: D + by, d: W + by, h: H, turn: Math.PI / 2, wall }); return o }
    body(FALU, 0); const old = kit.live(cottage); // the same cottage before the paint: only its walls, in grey boards that come off one by one
    const boards: T.Object3D[] = []; for (let i = 0; i < 7; i++) { const q = kit.live(old, -W / 2 + (i + 0.5) * (W / 7), 0, D / 2 + 0.012); if (i !== 3) kit.box(q, ['#a9a498', '#9b968b', '#b3aea2'][i % 3], W / 7 - 0.004, H * 0.97, 0.022); else kit.box(q, '#a9a498', W / 7 - 0.004, H * 0.35, 0.022, 0, H * 0.62, 0); boards.push(q) }
    for (let i = 0; i < 5; i++) { const q = kit.live(old, W / 2 + 0.012, 0, D / 2 - (i + 0.5) * (D / 5)); kit.box(q, ['#a9a498', '#9b968b', '#b3aea2'][i % 3], 0.022, H * 0.97, D / 5 - 0.004); boards.push(q) }
    // The heap from the mine, and the fire.
    kit.ball(g, '#a5432e', 0.26, 0.68, -0.02, -0.4, 0.2, 0.2); kit.ball(g, '#b8543a', 0.17, 0.5, -0.02, -0.5, 0.12)
    const fire = kit.group(g, 0.42, 0, 0.3); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; kit.ball(fire, '#8d8a84', 0.055, Math.cos(a) * 0.19, 0.01, Math.sin(a) * 0.19, 0.045) } for (const a of [0.3, 1.4, 2.5]) kit.rod(fire, '#6b4a35', [Math.cos(a) * -0.15, 0.03, Math.sin(a) * -0.15], [Math.cos(a) * 0.15, 0.05, Math.sin(a) * 0.15], 0.022)
    const flames = [0, 1, 2].map((i) => { const f = kit.live(fire, -0.05 + i * 0.05, 0.03, 0.03 * (i - 1)); kit.cone(f, kit.lit(['#ff9a3a', '#ffcf5a', '#ff7a2e'][i]), 0.055, 0.14, 0, 0, 0, 6); return f })
    kit.lathe(fire, '#2f3036', [[0.02, 0.12], [0.14, 0.14], [0.17, 0.22], [0.16, 0.31], [0.175, 0.33], [0.15, 0.33], [0.145, 0.27], [0, 0.27]], 0, 0, 0, 16); const brew = kit.disk(fire, '#b5402c', 0.148, 0.02, 0, 0.27, 0, 0.148, 16); brew.name = 'brew'; for (const x of [-0.24, 0.24]) kit.rod(fire, '#5b4636', [x, 0, 0], [x, 0.56, 0], 0.014); kit.rod(fire, '#5b4636', [-0.27, 0.54, 0], [0.27, 0.54, 0], 0.014); for (const x of [-0.12, 0.12]) kit.rod(fire, '#2f3036', [x, 0.32, 0], [0, 0.54, 0], 0.007)
    const cook = doll(kit, g, '#5b7fa8', { trousers: '#4a4650', hat: '#e9dcc0', hair: '#8a5a34' }), arms = [-1, 1].map((k) => limb(kit, cook, '#5b7fa8', k)); cook.position.set(0.42, 0, 0.02); cook.scale.setScalar(0.72); const stick = kit.live(g, 0.42, 0.29, 0.3); kit.rod(stick, '#c9a26e', [0, 0, 0], [0, 0.3, -0.12], 0.014)
    const cast = kit.live(g), sack = kit.live(cast); kit.ball(sack, '#e9dcc0', 0.1, 0, 0, 0, 0.12, 0.08); kit.sign(sack, 'RÅG', 0.055, 0, 0, 0.081, { bg: '#e9dcc0', ink: '#6b4a35', font: '800 90px system-ui, sans-serif' }); const painter = doll(kit, cast, '#f0ead8', { trousers: '#f0ead8', hat: '#b8322c', hair: '#6d4630' }), arm = limb(kit, painter, '#f0ead8', 1, 0.2); kit.rod(arm, '#c9a26e', [0.02, -0.2, 0], [0.02, -0.34, 0], 0.012); kit.box(arm, '#b5402c', 0.075, 0.07, 0.03, 0.02, -0.4, 0); const pail = kit.live(cast); kit.disk(pail, '#8d949a', 0.06, 0.1, 0, 0, 0, 0.07, 12); kit.disk(pail, '#b5402c', 0.055, 0.01, 0, 0.095, 0)
    const stir = (t: number, w: number) => { stick.rotation.y = t * w; stick.rotation.x = 0.1; arms.forEach((a, i) => { a.rotation.set(-1.15 + 0.12 * Math.sin(t * w + i), 0, 0) }); flames.forEach((f, i) => { f.scale.set(1, 0.85 + 0.3 * Math.sin(t * 9 + i * 2), 1) }) }
    const strokes = [5.4, 6.2, 7, 7.8, 8.6]
    secret('paint', g, {
      seconds: 12.5,
      cues: [[0.4, () => sound.glide(300, 180, { dur: 0.7, vol: 0.05 })], [1.9, () => { sound.hiss({ from: 1800, to: 800, dur: 0.8, vol: 0.12 }); sparks.burst(V(s.x + 0.42, s.y + 0.5, s.z + 0.3), { n: 26, colors: ['#fffaf0', '#f2e8d2'], up: 0.6, speed: 0.4 }) }], [2.8, () => { sound.tune('43:.25 45:.25 43:.25 46:.25 43:.25', { bpm: 200, voice: 'wood', vol: 0.16 }) }], ...strokes.map((q, i): Cue => [q, () => { sound.hiss({ from: 700, to: 1500, dur: 0.35, vol: 0.1 }); sound.note([60, 62, 64, 67, 72][i], { voice: 'wood', dur: 0.2, vol: 0.12 }) }]), [10, () => { sound.tune('67:.5 72:.5 76', { bpm: 210, voice: 'wood', vol: 0.15 }); sparks.burst(V(s.x - 0.25, s.y + 0.7, s.z - 0.1), { n: 16, colors: ['#fff3cf', '#ffd98a'], up: 0.8, speed: 0.6 }) }]],
      play(t) {
        // Back to a grey cottage, some flour in the pot, and then up with the colour. It has been red ever since.
        cast.visible = t > 0; stir(t, 4)
        boards.forEach((q, i) => { const side = i > 6, at = side ? 8.6 + (i - 7) * 0.2 : 5.4 + i * 0.42; show(q, t > 0.15 + i * 0.05 && t < at ? Math.min(1, ramp(t, 0.15 + i * 0.05, 0.5 + i * 0.05)) : 0); q.scale.set(1, Math.max(0.01, t < 2 ? ramp(t, 0.15 + i * 0.05, 0.5 + i * 0.05) : 1 - ramp(t, at - 0.4, at)), 1); q.visible = t > 0.15 && t < at })
        show(sack, hold(t, 0.9, 1.3, 3, 3.4), 1); sack.position.set(0.56, 0.62 + 0.05 * Math.sin(t * 3), 0.3); sack.rotation.z = 1.9 * hold(t, 1.5, 1.9, 2.7, 3)
        const x = t < 8.4 ? lerp(-0.56, 0.02, part(t, 5.2, 8.2)) : lerp(0.02, 0.2, ramp(t, 8.4, 8.8)), z = t < 8.4 ? 0.14 : lerp(0.14, -0.1, ramp(t, 8.4, 8.8)); show(painter, hold(t, 4.3, 4.7, 11.2, 11.8), 0.72); painter.position.set(x, 0.04 * Math.abs(Math.sin(t * 8)) * hold(t, 9.9, 10, 10.9, 11), z); painter.rotation.y = t < 8.4 ? Math.PI : lerp(Math.PI, 1.5 * Math.PI, ramp(t, 8.4, 8.8)) + (0.35 - Math.PI * 1.5 + TAU) * ramp(t, 9.7, 10.1)
        arm.rotation.x = -1.7 - 0.75 * Math.sin((t - 5.2) * 7.5) * hold(t, 5.1, 5.3, 9.4, 9.7) - 0.9 * hold(t, 9.8, 10.1, 11, 11.4); show(pail, hold(t, 4.5, 4.9, 11.2, 11.8)); pail.position.set(x + 0.16, 0, z + 0.05)
      },
      idle: (t) => stir(t, 1.5), focus: 0.125, look: [0.02, 0.32, 0], walk: [[0, 8, 34]], photo: 7.1,
    })
  }
}

// What the big things on the map do when somebody reads about them. Everything is built towards the camera, which looks in from the sea.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { cast } from '@/locations/sweden/vastmanland/vasteras/stage'
import { doll, limb, show } from '../shared'
import { V, caravan, castle, faint, lawn, mast, plot, stroll, trolley, type Cue, type Stage } from './models'

type P = readonly [number, number]
export function sights(stage: Stage) {
  const { kit, sound, sparks, act } = stage

  // ---------- Grimeton: hello, America ----------
  {
    const { g } = plot(stage, 'grimeton'); lawn(kit, g, '#a5c765', 1.4, 3); const X = [-1.22, -0.74, -0.26, 0.22, 0.7, 1.18], H = 0.92, Z = -0.45
    for (const x of X) mast(kit, g, x, Z, H)
    // The wires sag from arm to arm, and one comes down to the house.
    for (const z of [-0.15, -0.05, 0.05, 0.15]) X.slice(1).forEach((x, i) => kit.tube(g, '#5d666e', [[X[i], H, Z + z], [(X[i] + x) / 2, H - 0.05, Z + z], [x, H, Z + z]], 0.004))
    const HX = 0.62, HZ = 0.2; kit.rod(g, '#5d666e', [1.18, H - 0.02, Z], [HX + 0.3, 0.26, HZ - 0.1], 0.005)
    const wall = '#f1ebe0', house = kit.group(g, HX, 0.01, HZ); kit.box(house, '#b9b2a6', 0.92, 0.03, 0.46); for (const s of [-1, 1]) { kit.box(house, wall, 0.88, 0.2, 0.03, 0, 0, s * 0.2); kit.box(house, wall, 0.03, 0.2, 0.42, s * 0.425, 0, 0) } for (const x of [-0.36, -0.24, -0.12, 0.12, 0.24, 0.36]) kit.box(house, kit.window, 0.05, 0.11, 0.012, x, 0.06, 0.212); kit.box(house, wall, 0.13, 0.26, 0.06, 0, 0, 0.2); kit.box(house, '#6d7f7a', 0.06, 0.13, 0.012, 0, 0, 0.232)
    const roof = kit.live(house); kit.box(roof, '#e4ddd0', 0.94, 0.025, 0.48, 0, 0.2, 0); kit.box(roof, '#8b8a88', 0.88, 0.02, 0.42, 0, 0.22, 0); kit.box(roof, wall, 0.07, 0.13, 0.07, 0.28, 0.22, -0.08)
    // The machine: a steel wheel between two halves of iron, a gear and a motor.
    const engine = kit.live(house), wheel = kit.live(engine, -0.1, 0.02, 0); { const w = kit.disk(wheel, '#c8d0d6', 0.2, 0.03, 0, 0, -0.015, 0.2, 32); w.rotation.x = Math.PI / 2; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; kit.box(wheel, i % 4 ? '#7b858d' : '#d9483a', 0.02, 0.05, 0.036, Math.sin(a) * 0.16, Math.cos(a) * 0.16 - 0.025, 0).rotation.z = -a } const q = kit.disk(wheel, '#b98a3a', 0.05, 0.06, 0, 0, -0.03, 0.05, 14); q.rotation.x = Math.PI / 2 }
    for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; kit.box(engine, '#4a6b5c', 0.055, 0.05, 0.11, -0.1 + Math.cos(a) * 0.225, 0.02 + Math.sin(a) * 0.225 - 0.025, 0).rotation.z = a } kit.box(engine, '#4a6b5c', 0.2, 0.13, 0.2, 0.2, -0.11, 0); const motor = kit.disk(engine, '#5d8270', 0.09, 0.2, 0.1, 0.05, 0, 0.09, 16); motor.rotation.z = -Math.PI / 2; kit.box(engine, '#5a5550', 0.7, 0.03, 0.26, 0, -0.24, 0)
    // The man with the key.
    const desk = kit.group(g, -0.16, 0.01, 0.42); kit.box(desk, '#8a5a34', 0.26, 0.02, 0.14, 0, 0.13, 0); for (const s of [-1, 1]) kit.box(desk, '#6f4628', 0.02, 0.13, 0.12, s * 0.11, 0, 0); kit.box(desk, '#3a3438', 0.07, 0.012, 0.04, -0.03, 0.15, 0.01); const key = kit.live(desk, -0.05, 0.17, 0.01); kit.box(key, '#d9a93a', 0.08, 0.008, 0.012, 0.02, 0, 0); kit.ball(key, '#23232b', 0.013, 0.06, 0.012, 0)
    const man = doll(kit, g, '#2f4a6b', { hat: '#23364f', trousers: '#2f4a6b' }), arms = [-1, 1].map((s) => limb(kit, man, '#2f4a6b', s)); man.scale.setScalar(0.6); man.position.set(-0.2, 0.01, 0.27)
    // .... . .---   hej, which is hello
    const U = 0.17, T0 = 2.6, marks: { at: number; long: boolean }[] = []; { let u = 0; for (const c of ['....', '.', '.---']) { for (const m of c) { marks.push({ at: T0 + u * U, long: m === '-' }); u += m === '-' ? 4 : 2 } u += 2 } }
    const beads = marks.map(({ long }) => { const b = faint(kit.live(g)), c = kit.lit('#ff9d1f'), hot = kit.lit('#fff0b8'); if (long) { kit.rod(b, c, [-0.085, 0, 0], [0.085, 0, 0], 0.036); for (const s of [-1, 1]) kit.ball(b, c, 0.036, s * 0.085, 0, 0); kit.rod(b, hot, [-0.07, 0, 0.022], [0.07, 0, 0.022], 0.02) } else { kit.ball(b, c, 0.042); kit.ball(b, hot, 0.024, 0, 0, 0.026) } b.visible = false; return b })
    const lead = new T.CatmullRomCurve3([V(HX - 0.1, 0.45, HZ), V(HX + 0.3, 0.42, HZ - 0.12), V(1.18, H, Z + 0.02), V(0.7, H + 0.02, Z), V(0.22, H + 0.02, Z), V(-0.74, H + 0.02, Z), V(-1.22, H + 0.03, Z), V(-1.6, H + 0.2, Z + 0.35), V(-2.2, H + 0.5, 0.6), V(-3.4, H + 0.9, 1.6)], false, 'centripetal')
    const lamps = X.map((x) => { const l = faint(kit.live(g, x, H + 0.02, Z)); kit.ball(l, kit.lit('#ff5a3c'), 0.032); return l }), FLY = 3.4
    // The post that comes back: people write to say that they heard it.
    const cards = Array.from({ length: 9 }, (_, i) => { const c = faint(kit.live(g)); kit.box(c, i % 3 ? '#fffdf4' : '#dcecf4', 0.13, 0.085, 0.008, 0, -0.04, 0); kit.box(c, ['#c8402f', '#3f78b5', '#5f9a4a'][i % 3], 0.028, 0.03, 0.01, 0.043, 0.003, 0); for (const y of [-0.02, -0.005]) kit.box(c, '#7b7f86', 0.05, 0.005, 0.01, -0.025, y, 0); c.visible = false; return c })
    act('grimeton', g, {
      seconds: 15.5,
      cues: [[0.7, () => sound.glide(70, 260, { dur: 2, vol: 0.07, type: 'sawtooth' })], ...marks.map(({ at, long }): Cue => [at, () => sound.note(76, { voice: 'organ', dur: long ? U * 3 : U * 0.95, vol: 0.12 })]), [9.6, () => sound.tune('72:.5 76:.5 79:1', { bpm: 200, voice: 'glass', vol: 0.12 })], ...[10.1, 10.5, 10.9, 11.3, 11.7].map((q): Cue => [q, () => sound.hiss({ from: 2200, to: 900, dur: 0.12, vol: 0.09 })])],
      play(t) {
        const up = hold(t, 0.7, 1.5, 13.4, 14.4); roof.position.set(-0.02 * up, 0.34 * hold(t, 0.6, 1.2, 14, 14.8), -0.42 * hold(t, 1.0, 1.7, 13.5, 14.2)); roof.rotation.x = -0.5 * hold(t, 1.0, 1.7, 13.5, 14.2); engine.position.y = 0.24 * up; engine.visible = t > 0.5 && t < 15
        wheel.rotation.z = -(ramp(t, 1.2, 3) * t * 9)
        const m = marks.findIndex(({ at, long }) => t >= at && t < at + (long ? U * 3 : U)), down = m >= 0 ? 1 : 0; key.rotation.z = -0.14 * down; arms[1].rotation.x = -1.25 + 0.18 * down; arms[0].rotation.set(-2.7 * hold(t, 9.7, 10, 13, 13.5), 0, 0.3 * Math.sin(t * 8) * hold(t, 9.7, 10, 13, 13.5)); if (t > 9.6) arms[1].rotation.x = lerp(-1.25, -2.7, hold(t, 9.7, 10, 13, 13.5))
        man.rotation.y = 0.35 - 0.8 * hold(t, 7.8, 8.3, 13.2, 13.8); man.position.y = 0.01 + 0.05 * Math.abs(Math.sin(t * 7)) * hold(t, 11.8, 12, 13, 13.3)
        beads.forEach((b, i) => { const k = part(t, marks[i].at, marks[i].at + FLY); b.visible = k > 0 && k < 1; const p = lead.getPointAt(k), d = lead.getTangentAt(Math.min(k, 0.999)), s = 1.3 * pop(part(t, marks[i].at, marks[i].at + 0.25)) * (1 + 0.5 * ramp(k, 0.6, 0.8)) * (1 - ramp(k, 0.9, 1)); b.position.copy(p); b.scale.setScalar(Math.max(0.01, s)); b.rotation.set(0, Math.atan2(-d.z, d.x), Math.atan2(d.y, Math.hypot(d.x, d.z)), 'YXZ') })
        lamps.forEach((l) => { const near = beads.reduce((v, b) => (b.visible ? Math.max(v, 1 - b.position.distanceTo(l.position) / 0.2) : v), 0); l.scale.setScalar(0.5 + 1.1 * near) })
        cards.forEach((c, i) => { const a = 9.4 + i * 0.3, k = part(t, a, a + 1.2), e = 1 - (1 - k) ** 2, x1 = -0.62 + (i % 3) * 0.14, z1 = 0.42 + Math.floor(i / 3) * 0.13; c.visible = k > 0 && t < 15.1; c.position.set(lerp(-2.6, x1, e), lerp(1.9, 0.035 + i * 0.004, e) + 0.1 * Math.sin(k * 12) * (1 - k), lerp(1.2, z1, e)); c.rotation.set(-Math.PI / 2 * ramp(k, 0.75, 1) + 0.6 * Math.sin(k * 14 + i) * (1 - k), 0.5 * (1 - k), 0.2 * (dice(i, 2) - 0.5), 'YXZ'); c.scale.setScalar(Math.max(0.01, 1.15 * (1 - ramp(t, 14.4 + i * 0.03, 14.8 + i * 0.03)))) })
      },
      focus: 0.101, look: [0, 0.36, 0.28], walk: [[0, 0, 26]], photo: 6.6,
    })
  }

  // ---------- Halmstad: a dinner for two ----------
  {
    const { g, out } = plot(stage, 'halmstad'); castle(kit, g); kit.box(g, '#d8cbb4', 0.98, 0.02, 0.44, 0, -0.008, 0.36)
    const HIGH = 0.115, table = kit.live(g, 0, 0.012, 0.35); kit.box(table, '#fbf8f0', 0.5, 0.012, 0.17, 0, HIGH - 0.012, 0); kit.box(table, '#f0e8d8', 0.51, 0.05, 0.006, 0, HIGH - 0.05, 0.087); for (const x of [-0.2, 0.2]) kit.box(table, '#8a5a3a', 0.03, HIGH - 0.01, 0.12, x, 0, 0)
    kit.disk(table, '#c9ccd0', 0.06, 0.008, 0, HIGH, 0, 0.055, 16); kit.ball(table, '#b9793a', 0.045, 0, HIGH + 0.03, 0, 0.032, 0.035); kit.ball(table, '#d8603a', 0.014, 0.035, HIGH + 0.03, 0.03); for (const x of [-0.12, 0.13]) { kit.disk(table, '#e4b34a', 0.018, 0.012, x, HIGH, -0.05, 0.008, 8); kit.rod(table, '#e4b34a', [x, HIGH, -0.05], [x, HIGH + 0.04, -0.05], 0.004); kit.rod(table, '#fbf6e6', [x, HIGH + 0.04, -0.05], [x, HIGH + 0.075, -0.05], 0.006); kit.ball(table, kit.lit('#ffd84a'), 0.008, x, HIGH + 0.085, -0.05, 0.013) }
    const crown = (p: T.Object3D) => { const c = kit.live(p); kit.disk(c, '#e4b34a', 0.075, 0.035, 0, 0, 0, 0.085, 10); for (let i = 0; i < 6; i++) kit.cone(c, '#e4b34a', 0.02, 0.05, Math.cos(i * 1.047) * 0.075, 0.03, Math.sin(i * 1.047) * 0.075, 4); return { c, caps: ['#c8303a', '#2f6fb0'].map((q) => kit.ball(kit.live(c), q, 0.068, 0, 0.03, 0, 0.05)) } }
    // Christian on the left, in red, and Gustav Adolf on the right, in blue and yellow.
    const kings = [['#a8303a', '#c9803a', '#e9dfca'], ['#2f5f9a', '#e2c069', '#f2c230']].map(([coat, hair, collar], i) => { const s = i ? 1 : -1, w = kit.live(g), k = cast({ kit }, w, coat, { hair, trousers: '#3a3440' }, 0.5); kit.disk(k.g, collar, 0.105, 0.02, 0, 0.335, 0, 0.1, 16); kit.box(k.g, hair, 0.05, 0.055 + 0.02 * i, 0.02, 0, 0.35, 0.088); kit.box(k.g, collar, 0.035, 0.15, 0.012, 0, 0.17, 0.098); const { c, caps } = crown(k.g); c.position.set(0, 0.51, -0.01); const cup = kit.live(k.arms[1], 0.02, -0.2, 0.0); kit.disk(cup, '#e4b34a', 0.022, 0.05, 0, -0.03, 0.0, 0.036, 10); kit.disk(cup, '#8a2f3f', 0.03, 0.004, 0, 0.018, 0, 0.03, 10); const stool = kit.group(g, s * 0.47, 0.012, 0.35); kit.disk(stool, '#8a5a3a', 0.05, 0.06, 0, 0, 0, 0.055, 10); return { ...k, w, c, caps, cup, s } })
    const servant = cast({ kit }, g, '#5f7a5a', { hair: '#5a3f2a', trousers: '#e9dfca' }, 0.44), jug = kit.live(servant.g, 0.0, 0.2, 0.17); kit.lathe(jug, '#b9774a', [[0, 0], [0.045, 0], [0.06, 0.05], [0.03, 0.11], [0.036, 0.13], [0, 0.13]], 0, 0, 0, 10)
    const counts = ['1', '12', '24', '35'].map((n) => { const o = kit.live(g, 0, 0.36, 0.2); kit.sign(o, n, 0.15, 0, 0, 0, { bg: '#fff6df', ink: '#7a2f22' }); return o }), fence = kit.live(g, 0, 0.01, 0.36); for (let i = 0; i < 5; i++) { const z = -0.2 + i * 0.1; kit.box(fence, i % 2 ? '#f7f4ec' : '#c8402f', 0.025, 0.17, 0.04, 0, 0, z) } for (const y of [0.05, 0.12]) kit.box(fence, '#f7f4ec', 0.02, 0.02, 0.5, 0, y, 0)
    const zz = Array.from({ length: 4 }, (_, i) => { const o = faint(kit.live(g)); kit.sign(o, 'z', 0.075, 0, 0, 0, { bg: '#ffffff', ink: '#3f5f8a' }); return { o, i } }), TOAST = [1.6, 3.9, 5.7, 7.3], DOWN = 8.6, UP = 11.6
    const pose = (t: number) => {
      const live = t > 0; counts.forEach((o, i) => { const a = TOAST[i]; o.scale.setScalar(Math.max(0.01, live ? pop(part(t, a, a + 0.3)) * (1 - ramp(t, (TOAST[i + 1] ?? 9.4) - 0.25, (TOAST[i + 1] ?? 9.4) - 0.05)) : 0)); o.visible = o.scale.x > 0.02 })
      kings.forEach(({ g: k, arms, w, c, caps, cup, s }, i) => {
        const merry = live ? ramp(t, 1.5, 7.5) * (1 - ramp(t, UP, UP + 0.4)) : 0, sway = merry * 0.16 * Math.sin(t * 3.4 + (i ? 0.4 : 0)), fall = hold(t, DOWN + i * 0.25, DOWN + 0.35 + i * 0.25, UP + i * 0.2, UP + 0.45 + i * 0.2); let sip = 0, lift = 0; for (const a of TOAST) { lift = Math.max(lift, hold(t, a, a + 0.25, a + 1.25, a + 1.45)); sip = Math.max(sip, hold(t, a + 0.6, a + 0.75, a + 1.15, a + 1.3)) }
        const after = hold(t, 12.3, 12.9, 99, 100); w.position.set(s * (0.36 + 0.03 * after), 0.012, 0.35 + 0.02 * after); w.rotation.set(0, 0, 0); k.position.set(s * 0.17 * fall, 0 + 0.045 * fall + 0.16 * hop(t, DOWN + i * 0.25, DOWN + 0.4 + i * 0.25) + 0.04 * hop(t, UP + 0.4, UP + 0.7), 0); k.rotation.set(-1.45 * fall, -s * (Math.PI / 2 - 0.55 * (1 - lift)) * (1 - 0.0 * fall), sway * (1 - fall)); if (after > 0.5) k.rotation.y = -s * 1.0
        arms[0].rotation.x = -0.25 - 0.5 * fall; arms[1].rotation.x = -0.5 - lift * 1.15 - sip * 0.75 - 0.6 * fall - 1.9 * hold(t, 13.6, 13.8, 15.2, 15.5); arms[1].rotation.z = 0.35 * Math.sin(t * 12) * hold(t, 13.8, 14, 15, 15.2); cup.visible = !live || t < DOWN + 0.2 + i * 0.25 || t > 15.6; cup.rotation.x = 1.1 * lift - sip * 0.4
        // They wake up with the wrong crown on. Nobody says anything.
        c.position.set(0, 0.51, -0.01); c.rotation.z = merry * 0.35 * s; const swap = part(t, 12.2, 12.8), mixed = t > 12.5 ? 1 : 0; caps.forEach((q, n) => (q.visible = n === (i ^ mixed))); c.scale.setScalar(t > 12.2 && t < 12.8 ? 1 + 0.4 * hop(swap, 0, 1) : 1)
      })
      const sv = live ? (t * 0.42) % 1 : 0, x = 0.62 * Math.cos(sv * TAU), z = 0.35 + 0.31 * Math.sin(sv * TAU); show(servant.g, live ? hold(t, 0.4, 0.8, 8.2, 8.5) : 0, 0.44); servant.g.position.set(x, 0.0 + 0.012 * Math.abs(Math.sin(t * 13)), z > 0.35 ? z + 0.02 : 0.35 + (z - 0.35) * 0.62); servant.g.rotation.y = Math.atan2(-Math.sin(sv * TAU), Math.cos(sv * TAU)); servant.arms.forEach((m) => (m.rotation.x = -1.2))
      zz.forEach(({ o, i }) => { const k = (t * 0.6 + i / 4) % 1, s = i % 2 ? 1 : -1; o.position.set(s * (0.5 + 0.08 * k), 0.12 + 0.28 * k, 0.4); const q = hold(t, DOWN + 0.9, DOWN + 1.2, UP - 0.3, UP) * Math.min(1, k * 4) * (1 - k); o.visible = q > 0.05; o.scale.setScalar(Math.max(0.01, q * 1.4)) })
      show(fence, live ? pop(part(t, 13, 13.35)) * (1 - ramp(t, 15.7, 16)) : 0); show(table, live ? 1 - hold(t, 12.7, 12.95, 15.8, 16.1) : 1)
    }
    act('kings', g, {
      seconds: 16.2,
      cues: [...TOAST.flatMap((a, i): Cue[] => [[a, () => sound.tune('67:.25 72:.5', { bpm: 170 + i * 15, voice: 'brass', vol: 0.11 })], [a + 0.4, () => { sound.note(91 + i, { voice: 'glass', dur: 0.5, vol: 0.13 }); sparks.burst(out(0, 0.26, 0.36), { n: 8, colors: ['#8a2f3f', '#e4b34a'], up: 0.4, speed: 0.3, size: 0.02 }) }]]), [DOWN + 0.35, () => sound.note(38, { voice: 'wood', dur: 0.25, vol: 0.2 })], [DOWN + 0.62, () => sound.note(35, { voice: 'wood', dur: 0.25, vol: 0.2 })], ...[9.7, 10.7].map((q): Cue => [q, () => { sound.glide(70, 110, { dur: 0.45, vol: 0.08, type: 'sawtooth' }) }]), [11.7, () => sound.tune('72:.5 76:.5', { bpm: 170, voice: 'wood', vol: 0.1 })], [13.05, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.2 })], [13.8, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 180, voice: 'brass', vol: 0.11 })]],
      play: pose, focus: 0.05, look: [0, 0.13, 0.3], walk: [[0, 24, 33]], photo: 6.3,
    })
    pose(0)
  }

  // ---------- Ullared: in with a list, out with a mountain ----------
  {
    const { g, out } = plot(stage, 'ullared'), Y = '#f4c62a'; lawn(kit, g, '#9dbb62', 1.3, 5); kit.box(g, '#a9a7a4', 2.02, 0.024, 1.0, 0, -0.004, 0.42)
    const shop = kit.group(g, 0, 0.01, -0.46); kit.box(shop, Y, 2.0, 0.4, 0.66); kit.box(shop, '#e2b41c', 2.02, 0.05, 0.68); kit.box(shop, '#f7f4ec', 2.02, 0.035, 0.68, 0, 0.34, 0); kit.box(shop, '#8d8f92', 1.94, 0.02, 0.6, 0, 0.4, 0); for (const [x, z] of [[-0.6, -0.1], [-0.2, 0.05], [0.3, -0.12], [0.72, 0.06]]) { kit.box(shop, '#c3c7ca', 0.2, 0.06, 0.14, x, 0.41, z); kit.disk(shop, '#7b8086', 0.045, 0.025, x, 0.47, z) }
    for (const x of [-0.46, 0.46]) { kit.box(shop, '#5b6670', 0.42, 0.25, 0.08, x, 0, 0.32); kit.box(shop, kit.glow('#ffe2a0', '#a9d4e2'), 0.36, 0.2, 0.09, x, 0.01, 0.325); kit.box(shop, '#23303a', 0.13, 0.19, 0.095, x, 0, 0.325); kit.box(shop, '#f7f4ec', 0.5, 0.025, 0.2, x, 0.26, 0.36) } for (const x of [-0.85, 0.0, 0.85]) kit.box(shop, kit.window, 0.16, 0.12, 0.012, x, 0.12, 0.332)
    for (let i = 0; i < 9; i++) kit.box(g, '#f7f4ec', 0.008, 0.026, 0.18, 0.12 + i * 0.11, -0.004, 0.82)
    // The queue has its own fence, so that it can be longer than the yard.
    const IN: P = [-0.46, -0.06], OUT: P = [0.46, -0.06], line = new T.CatmullRomCurve3([V(-1.75, 0, 0.95), V(-0.95, 0, 0.82), V(-0.2, 0, 0.8), V(-0.14, 0, 0.64), V(-0.45, 0, 0.55), V(-0.84, 0, 0.5), V(-0.86, 0, 0.33), V(-0.55, 0, 0.27), V(-0.46, 0, 0.12), V(IN[0], 0, IN[1])], false, 'centripetal'), L = line.getLength(), GAP = 0.27
    for (const z of [0.7, 0.42]) { for (let i = 0; i < 6; i++) kit.rod(g, '#7b8086', [-0.86 + i * 0.12 + (z < 0.5 ? 0.12 : 0), 0.02, z], [-0.86 + i * 0.12 + (z < 0.5 ? 0.12 : 0), 0.13, z], 0.007); const a = z < 0.5 ? 0.12 : 0; kit.rod(g, '#c8402f', [-0.86 + a, 0.12, z], [-0.26 + a, 0.12, z], 0.006) }
    const N = 7, folk = Array.from({ length: N }, (_, i) => { const c = ['#3f78b5', '#c9503f', '#5f9a5a', '#e58a2e', '#8a5fa8', '#2f8f8a', '#d9708a', '#6d7a86', '#b8862f'][i], d = doll(kit, g, c, { hair: ['#6d4630', '#e2c069', '#2b2430', '#c9c5bd'][i % 4], ...(i % 3 ? { skirt: ['#33506f', '#f0ead8', '#7a3f5f'][i % 3] } : {}) }), a = [-1, 1].map((s) => limb(kit, d, c, s, 0.13)); a.forEach((q) => (q.rotation.x = -1.2)); d.scale.setScalar(0.5); const cart = trolley(kit, g); return { d, cart } })
    // What they came for, and what they had not thought of.
    const pile = (i: number) => {
      const o = kit.live(folk[i].cart, 0, 0.1, 0.02), C = TOY; const box = (c: string, w: number, h: number, d: number, x: number, y: number, z = 0) => kit.box(o, c, w, h, d, x, y, z)
      if (i === 0) for (let k = 0; k < 9; k++) box(C[k % 6], 0.15 - 0.004 * k, 0.062, 0.18 - 0.008 * k, 0.014 * Math.sin(k * 2), k * 0.062)
      else if (i === 1) { box('#c98a4a', 0.14, 0.06, 0.2, 0, 0); kit.ball(o, '#b9793a', 0.13, 0, 0.18, 0, 0.14, 0.11); kit.ball(o, '#b9793a', 0.1, 0, 0.37, 0); for (const s of [-1, 1]) { kit.ball(o, '#b9793a', 0.04, s * 0.075, 0.45, 0); kit.ball(o, '#b9793a', 0.05, s * 0.13, 0.22, 0.05, 0.08); kit.ball(o, '#23232b', 0.013, s * 0.035, 0.39, 0.092) } kit.ball(o, '#e9c79a', 0.045, 0, 0.345, 0.075) }
      else if (i === 2) for (let k = 0; k < 14; k++) { const a = k * 2.4, r = 0.075 * (1 - k / 20); kit.disk(o, k % 4 === 3 ? '#cfe4ee' : '#fbfaf5', 0.045, 0.06, Math.cos(a) * r, 0.02 + k * 0.034, Math.sin(a) * r, 0.045, 10) }
      else if (i === 3) { box('#4f9fc9', 0.14, 0.09, 0.2, 0, 0); kit.ball(o, '#f58fb0', 0.13, 0, 0.17, 0, 0.075, 0.15); kit.tube(o, '#f58fb0', [[0, 0.18, 0.1], [0, 0.32, 0.17], [0, 0.44, 0.13], [0, 0.45, 0.06]], 0.032); kit.ball(o, '#f58fb0', 0.05, 0, 0.44, 0.07); kit.cone(o, '#2b2430', 0.022, 0.06, 0, 0.4, 0.02, 6).rotation.x = -2.2 }
      else if (i === 4) { box('#5f9a5a', 0.14, 0.1, 0.2, 0, 0); box('#e0503f', 0.13, 0.09, 0.17, 0, 0.1); kit.disk(o, '#8a6a4c', 0.045, 0.05, 0, 0.19, 0); kit.rod(o, '#c9a26e', [0, 0.2, 0], [0, 0.5, 0], 0.01); kit.lathe(o, '#fbe9b8', [[0.12, 0], [0.06, 0.13], [0, 0.13]], 0, 0.44, 0, 14) }
      else if (i === 5) { for (let k = 0; k < 6; k++) box(C[(k * 2 + 1) % 6], 0.13, 0.055, 0.19, 0, k * 0.055); kit.ball(o, '#f7f4ec', 0.09, 0, 0.42, 0); for (let k = 0; k < 5; k++) { const a = k * 1.256; kit.ball(o, C[k], 0.035, Math.cos(a) * 0.075, 0.42 + 0.05 * Math.sin(k * 2), Math.sin(a) * 0.075) } }
      else if (i === 6) { box('#e2c069', 0.05, 0.05, 0.05, 0, 0) } // he came for one thing, and he got it
      else for (let k = 0; k < 7; k++) box(C[(k + i) % 6], 0.14, 0.05 + 0.02 * (k % 2), 0.18, 0.012 * Math.cos(k * 3), k * 0.062)
      return o
    }
    const TOY = ['#e0503f', '#3f9fd0', '#f7f4ec', '#4fae7a', '#ef8a3a', '#8a5fa8'], piles = [0, 1, 2, 3, 4, 5, 6].map(pile), BAY: P[] = [[-0.04, 0.34], [0.9, 0.16], [0.2, 0.62], [0.72, 0.64], [0.3, 0.24], [1.0, 0.62], [0.5, 0.45]]
    // A caravan or two, for those who need another day.
    for (const [x, z, a, c] of [[-0.66, 1.17, 0.12, '#3f9fd0'], [0.0, 1.19, -0.08, '#e0503f'], [0.64, 1.17, 0.1, '#4fae7a']] as const) { const o = caravan(kit, g, c); o.position.set(x, 0.01, z); o.rotation.y = a }
    const walk = (i: number, k: number, back = false) => { const { d, cart } = folk[i], p = line.getPointAt(k), v = line.getTangentAt(Math.min(0.999, k)); d.position.set(p.x, 0.02, p.z); d.rotation.y = Math.atan2(v.x, v.z); cart.position.set(p.x + v.x * 0.14, 0.02, p.z + v.z * 0.14); cart.rotation.y = d.rotation.y; void back }
    const S0 = 5.0, EACH = 0.62
    const pose = (t: number, w: number) => folk.forEach(({ d, cart }, i) => {
      // In one after the other; out again one after the other; and at the end there is a new queue.
      const at = L - 0.24 - i * GAP, go = t < 13 ? Math.max(0, t - 1.0) * 0.62 : (t - 15.5) * 0.7, dist = at + go, o = S0 + i * EACH, bay = BAY[i], q = part(t, o, o + 0.9), off = part(t, 12.4 + i * 0.05, 13.6 + i * 0.05); let seen = true
      if (t < o && t < 13) { seen = dist < L - 0.02 && dist > 0.02; if (seen) { walk(i, dist / L); d.position.y += 0.012 * Math.abs(Math.sin((t > 1 ? t * 12 : w * 2) + i)) * (t > 1 ? 1 : 0.4) } }
      else if (i < 7 && off < 1) { const a: P = q < 1 ? OUT : bay, b: P = q < 1 ? bay : [1.42, 0.0 + 0.15 * [1, 0, 5, 6, 2, 4, 3][i]], k = q < 1 ? q : off, on = stroll(d, t, a, b, q < 1 ? o : 12.4 + i * 0.05, q < 1 ? o + 0.9 : 13.6 + i * 0.05, 0.02); if (!on) d.rotation.y = off > 0 ? Math.PI / 2 : [-1.1, 0.9, 1.2, -1, 0.8, -1.2, 1][i]; const r = d.rotation.y; cart.position.set(d.position.x + Math.sin(r) * 0.14, 0.02, d.position.z + Math.cos(r) * 0.14); cart.rotation.y = r; const s = 1 - ramp(k, 0.75, 1) * (off > 0 ? 1 : 0); d.scale.setScalar(Math.max(0.01, 0.5 * s)); cart.scale.setScalar(Math.max(0.01, s)); if (q === 1 && off === 0) d.position.y += 0.05 * Math.abs(Math.sin(t * 8 + i)) * hold(t, 10.4, 10.7, 11.9, 12.2) }
      else { seen = dist > 0.02 && t > 13.7; if (seen) { walk(i, dist / L); d.position.y += t < 15.4 ? 0.012 * Math.abs(Math.sin(t * 12 + i)) : 0 } d.scale.setScalar(0.5); cart.scale.setScalar(1) }
      if (t < o) { d.scale.setScalar(0.5); cart.scale.setScalar(1) }
      d.visible = cart.visible = seen; if (piles[i]) { piles[i].visible = t > o - 0.01 && off < 1 && t < 13.7; piles[i].scale.setScalar(0.82); piles[i].rotation.set(0.05 * Math.sin(t * 6 + i), 0, 0.09 * Math.sin(t * 5 + i * 2)) }
    })
    act('ullared', g, {
      seconds: 15.5,
      cues: [[0.9, () => sound.tune('79:.5 76:.5 72:1', { bpm: 170, voice: 'bell', vol: 0.12 })], ...Array.from({ length: 9 }, (_, i): Cue => [1.4 + i * 0.36, () => sound.hiss({ from: 1800, to: 1200, dur: 0.1, vol: 0.06 })]), ...Array.from({ length: 7 }, (_, i): Cue => [S0 + i * EACH, () => { sound.note(88, { voice: 'glass', dur: 0.12, vol: 0.12 }); sound.note([60, 62, 64, 67, 69, 72, 48][i], { voice: 'wood', dur: 0.15, vol: 0.18, delay: 0.25 }) }]), [10.5, () => { sound.tune('72:.5 72:.5 76:.5 79:1.5', { bpm: 230, voice: 'brass', vol: 0.1 }); sparks.burst(out(0.5, 0.5, 0.3), { n: 26, colors: ['#f4c62a', '#e0503f', '#3f9fd0', '#ffffff'], up: 1.4, speed: 0.8, size: 0.03 }) }]],
      play: (t) => pose(t, 0), idle: (t) => pose(0, t),
      focus: 0.096, look: [0.08, 0.1, 0.62], walk: [[0, 0, 31]], photo: 10.9,
    })
    void show
  }
}

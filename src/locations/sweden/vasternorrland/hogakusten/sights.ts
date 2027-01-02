// What the big things do when somebody reads about them: the crack, the chapel, the lighthouse and the goats.
import * as T from 'three'
import { dice, hold, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { doll, limb } from '../../shared'
import { HALF, TALL, beast, belfry, bend, chapel, fence, gorge, gorgeHeight, station } from './models'
import { R } from './land'
import { SPOT, V, seen, type Cue, type Stage } from './stage'

export function sights({ kit, root, sound, sparks, act, land }: Stage) {
  const { height } = land

  // ---------- the crack: filled from below, and emptied by the sea ----------
  {
    const [X, Z] = SPOT.crack, g = kit.live(root, X, height(X, Z) - 0.03, Z); gorge(kit, g)
    const lava = kit.live(g), hot = kit.lit('#ff8a2a'), glow = kit.halo(g, '#ff7a20', 1.5, 0, 0.5, 0.5, { always: true }); for (let i = 0; i < 9; i++) { const z = -0.62 + i * 0.155; kit.mesh(lava, new T.BoxGeometry().translate(0, 0.5, 0), i % 2 ? hot : kit.lit('#ff6a1c'), bend(z), 0, z).scale.set(HALF * 2.05, 1, 0.16) }
    // The filling, in pieces, so that the waves can take it apart. The front ones go first.
    const stones = Array.from({ length: 24 }, (_, i) => { const row = i % 6, up = Math.floor(i / 6), z = 0.6 - row * 0.235, b = kit.live(g, bend(z), 0.02 + up * 0.2, z), tall = Math.min(0.2, Math.max(0.05, (row ? TALL * 1.0 : TALL * 0.8) - up * 0.2 - 0.02)); kit.box(b, ['#2b2a30', '#34323a', '#25242a'][i % 3], HALF * 2.08, tall, 0.24); return { b, z, up, row, out: 7.1 + row * 0.33 + (3 - up) * 0.22 } })
    const ice = kit.live(g); for (let i = 0; i < 7; i++) { const m = kit.box(ice, ['#eaf6fb', '#cfe8f3', '#dff1f8'][i % 3], 0.44, 0.34 + 0.12 * dice(i, 3), 1.7 - 0.1 * i, (i - 3) * 0.38, 0, 0.05 * (i % 2)); m.rotation.y = 0.12 * (i % 3) - 0.1 }
    // The whole page goes under, and only the highest tops stay dry: that is how it was.
    const Y = height(X, Z) - 0.03, sea = kit.live(g, -X, 0, -Z), blue = kit.water('#1f6fa8', '#8fd0ea'); kit.disk(sea, blue, R - 0.04, 0.1, 0, -0.1, 0, R - 0.04, 72); const foam = Array.from({ length: 14 }, (_, i) => { const f = kit.live(g); kit.ball(f, '#ffffff', 0.05); return { f, i } })
    const crew = ([['#e8c23c', '#2f6fae'], ['#e0452f', '#3a4660'], ['#2f8f86', '#6d5a48']] as const).map(([c, t], i) => kit.person(g, 0, 0, 0, { coat: c, trousers: t, hair: ['#d9b25f', '#4a3024', '#a8703a'][i], size: 0.36 }))
    const splash = (at: number): Cue => [at, () => { sound.hiss({ from: 900, to: 260, dur: 0.7, vol: 0.16 }); sound.note(38, { voice: 'wood', vol: 0.16 }) }]
    const eye = kit.live(g, 0, 0.52, 0.2)
    act('crack', g, {
      solo: true, seconds: 14.5,
      cues: [[0.5, () => sound.note(31, { voice: 'organ', dur: 2.2, vol: 0.12 })], ...[1, 1.5, 2, 2.4].map((s, i): Cue => [s, () => { sound.glide(120 + 30 * i, 70, { dur: 0.3, vol: 0.12, type: 'triangle' }); sparks.burst(V(X, height(X, Z) + 0.3 + 0.2 * i, Z + 0.5), { n: 12, colors: ['#ffb04a', '#ff6a1c', '#ffe08a'], speed: 0.7, up: 1.4, size: 0.035 }) }]), [3, () => sound.hiss({ from: 4000, to: 900, dur: 1.2, vol: 0.1 })], [4.3, () => sound.glide(70, 45, { dur: 2, vol: 0.15, type: 'sawtooth' })], splash(6.9), splash(7.7), splash(8.5), splash(9.2), [9.8, () => sound.hiss({ from: 500, to: 200, dur: 1, vol: 0.07 })], [12.2, () => sound.note(60, { voice: 'wood', vol: 0.12 })], [12.55, () => sound.note(64, { voice: 'wood', vol: 0.12 })], [13, () => sound.tune('67:.5 72:1.5', { bpm: 200, voice: 'glass', vol: 0.1 })]],
      play(t) {
        eye.position.set(0.03, 0.42 - 0.3 * hold(t, 10.2, 11.6, 14.3, 14.5), 0.2 + 0.4 * hold(t, 10.2, 11.6, 14.3, 14.5))
        const up = ramp(t, 0.5, 2.8), cool = ramp(t, 2.8, 3.8); lava.visible = t > 0.5 && cool < 0.98; lava.scale.y = Math.max(0.001, TALL * 0.9 * up); glow.material.opacity = 0.75 * up * (1 - cool)
        const slide = ramp(t, 4.2, 6.3); ice.visible = t > 4.1 && slide < 1; ice.position.set(lerp(-2.1, 2.1, slide), TALL * 0.93 - 0.35 * ramp(Math.abs(slide - 0.5), 0.2, 0.5), -0.1); ice.scale.setScalar(Math.max(0.001, hold(t, 4.1, 4.7, 5.8, 6.3)))
        const tide = hold(t, 6.1, 7, 9.7, 10.6), beat = Math.sin((t - 6.9) * 7.85); sea.visible = tide > 0.01; sea.position.y = lerp(-Y - 0.04, 0.36, tide) + 0.045 * beat * tide
        for (const { b, z, up: u, row, out } of stones) {
          const k = part(t, out, out + 0.75), at = 2.8 + 0.25 * u; b.visible = t > at && k < 1; const fly = k * (1.5 - 0.2 * row); b.position.set(bend(z) + (row % 2 ? 1 : -1) * 0.25 * k, 0.02 + u * 0.2 + 1.1 * k * (1 - k) * 1.6 - 0.35 * k * k - 0.05 * u * k, z + fly); b.rotation.set(k * 5, k * 2, k * 3); b.scale.setScalar(Math.max(0.001, ramp(t, at, at + 0.2) * (1 - ramp(k, 0.75, 1))))
        }
        foam.forEach(({ f, i }) => { const k = ((t - 6.9) * 1.25 + i * 0.07) % 1, on = t > 6.9 && t < 9.7; f.visible = on && k > 0; const a = (i / 13 - 0.5) * 1.6; f.position.set(a * 0.45 + 0.25 * a * k, 0.38 + 0.75 * k * (1 - k) * (1.2 + 0.6 * dice(i, 2)), 0.78 - 0.2 * k); f.scale.setScalar(Math.max(0.001, 1.2 * Math.sin(Math.PI * Math.max(0, k)))) })
        // Three people, and it takes all six arms.
        crew.forEach((c, i) => {
          const k = part(t, 10.5 + i * 0.25, 12 + i * 0.3), z = lerp(1.25, 0.62, k), slot = [-0.112, -0.012, 0.088][i], arms = ramp(t, 12.1 + i * 0.35, 12.4 + i * 0.35), hopUp = 0.02 * Math.abs(Math.sin(t * 9)) * hold(t, 13.1, 13.3, 14, 14.2)
          seen(c.g, hold(t, 10.5 + i * 0.25, 10.8 + i * 0.25, 14.1, 14.5), 0.36); const x = bend(z) + slot; c.g.position.set(x, Math.max(0.035, gorgeHeight(bend(z), z)) + hopUp, z); c.g.rotation.y = k < 1 ? Math.PI : 0; c.armL.rotation.set(0, 0, 0); c.armR.rotation.set(0, 0, 0); c.walk(t * 10 + i, k > 0 && k < 1 ? 0.6 : 0); if (k >= 1) { c.g.rotation.y = Math.PI * (1 - ramp(t, 12 + i * 0.3, 12.3 + i * 0.3)); c.armL.rotation.set(0, 0, -1.5 * arms); c.armR.rotation.set(0, 0, 1.5 * arms) }
        })
      },
      focus: 0.14, look: eye, walk: [[0, 4, 24], [10.2, 4, 24], [11.6, -5, 20, 0.5]], photo: 13.6,
    })
  }

  // ---------- the chapel, which is four years younger than its door ----------
  {
    const [X, Z] = SPOT.chapel, Y = height(X, Z), g = kit.live(root, X, Y, Z), house = kit.live(g); house.rotation.y = 0.42
    const c = chapel(kit, house), tower = kit.group(house, 0.52, 0, 0.12), bell = belfry(kit, tower); fence(kit, house, [[-0.74, -0.56], [-0.74, 0.78], [-0.12, 0.78]], () => 0); fence(kit, house, [[0.12, 0.78], [0.82, 0.78], [0.82, -0.56], [-0.74, -0.56]], () => 0); for (const s of [-1, 1]) kit.box(house, '#4f3b34', 0.03, 0.2, 0.03, s * 0.12, -0.02, 0.78)
    // The number has its last figure on a board of its own.
    const board = kit.group(house, 0, 0.27, c.D / 2 + 0.185); kit.box(board, '#f3ead4', 0.25, 0.1, 0.012, 0, 0, 0); for (const s of [-1, 1]) kit.rod(board, '#4f3b34', [s * 0.1, -0.27, -0.004], [s * 0.1, 0.02, -0.004], 0.008); const ink = { bg: '#f3ead4', ink: '#5f261f', font: '800 96px Georgia, serif' }; [...'1622'].forEach((d, i) => { const m = kit.sign(board, d, 0.09, -0.084 + i * 0.056, 0.05, 0.0085, ink); m.scale.x = 0.62 })
    const fish = kit.live(house); kit.ball(fish, '#b9cbd6', 0.018, 0, -0.05, 0, 0.05, 0.012); kit.ball(fish, '#5f7f95', 0.012, 0.007, -0.05, -0.002, 0.045, 0.011); kit.cone(fish, '#8fa9b8', 0.02, 0.03, 0, -0.115, 0, 5); kit.ball(fish, '#1c1618', 0.003, 0.006, -0.018, 0.011); kit.rod(fish, '#8a6a4c', [0, 0, 0], [0, 0.02, 0], 0.003)
    const driller = kit.person(house, 0, 0, 0, { coat: '#e8743a', trousers: '#3a4660', size: 0.46, hair: '#4a3024' }), reader = kit.person(house, 0, 0, 0, { coat: '#3f78b5', trousers: '#6d5a48', size: 0.46, hair: '#d9b25f' }), sexton = doll(kit, house, '#2f2c34', { trousers: '#2f2c34', hat: '#23212a', tall: true, hair: '#c9c2b8' }), hand = [-1, 1].map((s) => limb(kit, sexton, '#2f2c34', s)); sexton.scale.setScalar(0.46)
    const drill = kit.live(house); kit.rod(drill, '#5a606a', [0, 0, 0], [0.2, 0, 0], 0.006); kit.rod(drill, '#3f78b5', [0.2, 0, -0.045], [0.2, 0, 0.045], 0.011)
    // The core: more than two hundred years, thin as a pencil, laid out for everybody to see.
    const CORE = 0.82, core = kit.live(house); for (let i = 0; i < 26; i++) kit.disk(core, i % 2 ? '#c98f55' : '#ecc88e', 0.017, CORE / 26, 0, (i * CORE) / 26, 0, 0.017, 7); const glass = kit.live(reader.armR, 0.03, -0.15, 0); kit.rod(glass, '#3a3036', [0, 0, 0], [0, -0.05, 0.02], 0.009); const lens = kit.ring(glass, '#3a3036', 0.034, 0.007, 0, -0.085, 0.034); lens.rotation.x = 1.2
    const found = kit.live(house); kit.box(found, '#fff6d8', 0.27, 0.12, 0.012); kit.sign(found, '1626', 0.1, 0, 0.06, 0.0085, { bg: '#fff6d8', ink: '#a5432f', font: '800 88px Georgia, serif' }); const SIDE = -0.42, chips = Array.from({ length: 8 }, () => { const q = kit.live(house); kit.box(q, '#ecc88e', 0.014, 0.008, 0.012); return q })
    const rows = [57, 59, 60, 62, 64, 65, 67, 69, 71, 72]
    act('chapel', g, {
      seconds: 14.5,
      cues: [[0.3, () => sound.glide(180, 320, { dur: 1, vol: 0.05, type: 'triangle' })], [2, () => { for (let i = 0; i < 4; i++) sound.glide(320, 260, { dur: 0.35, delay: i * 0.4, vol: 0.06, type: 'sawtooth' }) }], [3.9, () => sound.glide(300, 900, { dur: 0.35, vol: 0.09 })], ...rows.map((n, i): Cue => [5.1 + i * 0.27, () => sound.note(n, { voice: 'wood', vol: 0.12 })]), [8, () => sound.tune('76:.5 79:1', { bpm: 200, voice: 'glass', vol: 0.09 })], [9.6, () => sound.tune('55:.7 52:.7 48:1.4', { bpm: 200, voice: 'brass', vol: 0.05 })], [11.3, () => { sound.note(50, { voice: 'wood', vol: 0.18 }); sound.hiss({ from: 1800, to: 700, dur: 0.12, vol: 0.1 }) }], ...[12.2, 12.9, 13.6].map((s): Cue => [s, () => sound.note(79, { voice: 'bell', vol: 0.12, dur: 1 })])],
      idle(t) { bell.rotation.z = 0.05 * Math.sin(t * 0.8); c.ship.rotation.y = 0.3 * Math.sin(t * 0.3) },
      play(t) {
        const off = hold(t, 0.4, 1.7, 9, 10.2); c.roof.position.set(0.0, c.H + 0.42 * off, -0.42 * off); c.roof.rotation.x = -0.5 * off
        // One drills, on the long side.
        const push = part(t, 1.9, 3.6), pull = ramp(t, 3.8, 4.3), D = driller; seen(D.g, hold(t, 0.8, 1.1, 13.9, 14.4), 0.46); D.g.position.set(SIDE - 0.05 - 0.09 * pull - 0.13 * ramp(t, 7.6, 8.2), 0, -0.08); D.g.rotation.y = Math.PI / 2 * (1 - 1.0 * ramp(t, 4.4, 4.8)); D.armL.rotation.set(-1.45 * hold(t, 1.4, 1.8, 4.2, 4.6), 0, 0); D.armR.rotation.set(-1.45 * hold(t, 1.4, 1.8, 4.2, 4.6) - 0.0, 0, 0); D.g.position.y = 0.012 * Math.abs(Math.sin(t * 9)) * hold(push, 0, 0.1, 0.9, 1)
        drill.visible = t > 1.2 && t < 4.6; drill.position.set(SIDE + 0.12 + 0.07 * push - 0.15 * pull, 0.145, -0.08); drill.rotation.set(t * 14 * (push > 0 && push < 1 ? 1 : 0), Math.PI, 0); drill.scale.setScalar(Math.max(0.001, hold(t, 1.2, 1.5, 4.3, 4.6)))
        chips.forEach((q, i) => { const k = ((t - 2) * 1.4 + i / 8) % 1; q.visible = push > 0 && push < 1 && k > 0; q.position.set(-0.27 - 0.1 * k, 0.145 - 0.16 * k * k + 0.05 * k, -0.08 + 0.1 * (dice(i, 1) - 0.5)) })
        // What comes out is longer than the wall is thick. It is a long story.
        const long = ramp(t, 3.8, 4.9); core.visible = t > 3.8 && t < 14.4; core.position.set(SIDE - 0.02, 0.13, 0.62); core.rotation.set(-Math.PI / 2, 0, 0); core.scale.set(1, Math.max(0.001, long * (1 - ramp(t, 13.9, 14.4))), 1)
        const R = reader, walk = part(t, 5, 7.8), zz = lerp(0.6, 0.12, walk); seen(R.g, hold(t, 3.4, 3.8, 13.9, 14.4), 0.46); R.g.position.set(SIDE - 0.15, 0, zz); R.g.rotation.y = lerp(1.35, 0.6, ramp(t, 7.9, 8.3)); R.walk(t * 8, walk > 0 && walk < 1 ? 0.35 : 0); R.armR.rotation.x = -1.15 * hold(t, 4.8, 5, 7.8, 8.1) - 2.6 * ramp(t, 8, 8.3); R.armL.rotation.x = -2.6 * ramp(t, 8, 8.3); R.head.rotation.x = 0.45 * hold(t, 4.8, 5, 7.8, 8.1); glass.visible = t < 8.05
        const joy = hold(t, 8, 8.35, 13.7, 14.2); found.visible = joy > 0.01; found.scale.setScalar(Math.max(0.001, pop(joy))); found.position.set(SIDE - 0.13, 0.285, zz + 0.04); found.rotation.y = 0.6
        // The sexton comes round the corner, looks at one number, and then at the other.
        const k1 = part(t, 8.4, 9.5), k2 = part(t, 10.1, 11), S = [0.2, 0.62] as P2, B = [0.095, 0.665] as P2, gone = part(t, 11.6, 12.2), sx = lerp(lerp(0.36, S[0], k1), B[0], k2), sz = lerp(lerp(-0.1, S[1], k1), B[1], k2); seen(sexton, hold(t, 8.4, 8.7, 14, 14.4), 0.46); sexton.position.set(sx + 0.16 * gone, 0.01 * Math.abs(Math.sin(t * 10)) * ((k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (gone > 0 && gone < 1) ? 1 : 0), sz + 0.03 * gone)
        sexton.rotation.y = k1 < 1 ? -0.4 : t < 10.1 ? -1.3 : t < 11.5 ? Math.PI * 1.0 + 0.1 : lerp(Math.PI, 0, gone); const lift = hold(t, 10.7, 11.1, 11.5, 11.8); hand[1].rotation.x = -2.5 * lift; hand[0].rotation.x = -2.5 * lift
        fish.visible = t > 9.8 && t < 14.4; const hung = ramp(t, 10.8, 11.25); fish.position.set(lerp(sx - 0.03, 0.084, hung), lerp(0.12, 0.375, hung), lerp(sz + 0.05, c.D / 2 + 0.202, hung)); fish.rotation.z = 0.7 * Math.sin((t - 11.3) * 9) * Math.exp(-Math.max(0, t - 11.3) * 2) * (hung >= 1 ? 1 : 0)
        bell.rotation.z = 0.7 * Math.sin((t - 12) * 4.5) * hold(t, 12, 12.3, 13.8, 14.4)
      },
      focus: 0.09, look: [-0.08, 0.05, 0.1], walk: [[0, -18, 36], [8.6, -18, 36], [10.2, 14, 24, 0.7]], photo: 7,
    })
  }

  // ---------- twenty-one people in one house ----------
  {
    const [X, Z] = SPOT.light, Y = height(X, Z), g = kit.live(root, X, Y + 0.03, Z), base = kit.live(g); base.rotation.y = 0.3; const s = station(kit, base);
    const N = 20, COATS = ['#c8402f', '#3f78b5', '#e2a93a', '#4f8a5a', '#8a5a9a', '#f0ead8', '#2f5f6f', '#b8694f'], folk = Array.from({ length: N }, (_, i) => {
      const small = i > 5, o = doll(kit, base, COATS[(i * 5) % 8], { hair: ['#d9b25f', '#6d4630', '#a8703a', '#3a2c26'][i % 4], ...(i % 2 ? { skirt: COATS[(i * 3 + 2) % 8] } : {}), ...(i < 3 ? { hat: '#23314a' } : {}) }), row = i < 6 ? 0 : i < 13 ? 1 : 2, at = i - [0, 6, 13][row], n = [6, 7, 7][row]
      return { o, size: small ? 0.24 + 0.05 * dice(i, 7) : 0.4, x: (at - (n - 1) / 2) * (row ? 0.072 : 0.09) + 0.03, z: s.D / 2 + 0.075 + row * 0.075, from: 1 + i * 0.27, i }
    })
    const boss = doll(kit, base, '#23314a', { trousers: '#23314a', hat: '#23314a', hair: '#e8e4dc' }), wave = limb(kit, boss, '#23314a', 1); const photo = kit.person(base, 0, 0, 0, { coat: '#6d5a48', trousers: '#3a3036', size: 0.42, hair: '#6d4630' })
    const cam = kit.live(base); for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.5; kit.rod(cam, '#8a6a4c', [0, 0.13, 0], [Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05], 0.005) } kit.box(cam, '#5a3a2a', 0.06, 0.055, 0.05, 0, 0.13, 0); kit.disk(cam, '#c9922f', 0.014, 0.02, 0, 0.158, -0.03, 0.014, 8).rotation.x = -Math.PI / 2; const cloth = kit.live(cam, 0, 0.19, 0.03); kit.box(cloth, '#23212a', 0.075, 0.012, 0.09, 0, 0, 0.03); kit.box(cloth, '#23212a', 0.075, 0.06, 0.012, 0, -0.055, 0.075)
    const beam = kit.live(base, s.lamp[0], s.lamp[1], s.lamp[2]), ray = kit.mesh(beam, new T.ConeGeometry(0.3, 1.2, 20, 1, true).translate(0, -0.6, 0), new T.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.4, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); ray.rotation.x = -Math.PI / 2 + 0.48; const flash = kit.halo(base, '#fff6c8', 1.6, s.lamp[0], s.lamp[1], 0.05, { always: true, strength: 1 }), schoolbell = kit.live(folk[4].o, 0.1, 0.24, 0.1); kit.cone(schoolbell, '#d9a53a', 0.035, 0.05, 0, -0.04, 0, 8)
    const PH: P2 = [-0.3, 0.6], scale = [48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81]
    act('light', g, {
      seconds: 14.5,
      cues: [[0.4, () => { for (let i = 0; i < 5; i++) sound.note(88, { voice: 'bell', delay: i * 0.1, vol: 0.06 }) }], ...scale.map((n, i): Cue => [1 + i * 0.27, () => sound.note(n, { voice: 'wood', vol: 0.1 })]), [7.6, () => sound.tune('60:.5 r:.3 60:.5', { bpm: 160, voice: 'wood', vol: 0.08 })], [8.6, () => sound.glide(420, 620, { dur: 0.35, vol: 0.05 })], [9.4, () => { sound.tune('84:1', { voice: 'bell', vol: 0.12 }) }], [10.4, () => { sound.hiss({ from: 5000, to: 2500, dur: 0.35, vol: 0.12 }); sound.tune('72:.4 76:.4 79:.4 84:1.6', { bpm: 240, voice: 'brass', vol: 0.08 }) }], [12.1, () => { for (let i = 0; i < 12; i++) sound.note(72 - i * 2, { voice: 'wood', delay: i * 0.09, vol: 0.07 }) }]],
      play(t) {
        const [dx, dz] = s.door
        for (const { o, size, x, z, from, i } of folk) {
          const k = part(t, from, from + 1.1), back = part(t, 12 + (19 - i) * 0.06, 12.9 + (19 - i) * 0.06), q = Math.min(1, k * 1.0) * (1 - back), out = Math.min(1, q * 3), side = Math.max(0, (q - 1 / 3) * 1.5); o.visible = t > from && back < 1
          const mid = dz + 0.09 + (z - dz - 0.09) * 1; o.position.set(lerp(dx, x, side), 0.018 * Math.abs(Math.sin(t * 13 + i)) * (q > 0 && q < 1 ? 1 : 0) + 0.02 * Math.abs(Math.sin(t * 9 + i)) * hold(t, 10.8, 11, 11.7, 12), lerp(dz - 0.03, mid, out)); o.rotation.y = q < 1 ? (back > 0 ? Math.PI : x > dx ? 0.8 : -0.8) : 0; o.scale.setScalar(Math.max(0.001, size * ramp(q, 0, 0.12)))
        }
        schoolbell.rotation.z = 0.8 * Math.sin(t * 20) * hold(t, 1, 1.2, 3, 3.3)
        // The photographer has room for everybody, but one is missing.
        const p1 = hold(t, 2.4, 2.8, 13.3, 13.9); seen(photo.g, p1, 0.42); seen(cam, p1); cam.position.set(PH[0] + 0.075, 0, PH[1] - 0.095); cam.rotation.y = -0.666; const under = hold(t, 6.9, 7.2, 7.5, 7.8) + hold(t, 9.9, 10.1, 10.6, 10.8); photo.g.position.set(PH[0], 0, PH[1]); photo.g.rotation.set(0.4 * under, 2.475, 0, 'YXZ'); photo.head.rotation.set(-0.5 * hold(t, 8.5, 8.8, 9.9, 10.1), 0.6 * Math.sin(t * 5) * hold(t, 7.7, 7.9, 8.4, 8.6), 0); photo.armR.rotation.set(-2.6 * hold(t, 8.6, 8.9, 9.7, 9.9), 0, 0.3); photo.armL.rotation.set(-1.2 * under - 1.6 * hold(t, 10.6, 10.75, 11.6, 12), 0, 0)
        // Here. Where else would he be?
        const b = hold(t, 8.3, 8.8, 13.2, 13.8); seen(boss, b, 0.3); boss.position.set(s.lamp[0], s.H + 0.015, 0.082); boss.rotation.y = 0; wave.rotation.set(0, 0, (2.3 + 0.35 * Math.sin(t * 12)) * hold(t, 8.8, 9, 10, 10.2) + 0.2)
        const lit = hold(t, 10.2, 10.45, 11.5, 12); beam.visible = lit > 0.01; (ray.material as T.MeshBasicMaterial).opacity = 0.3 * lit; beam.rotation.y = -0.87; flash.material.opacity = 0.7 * lit
      },
      focus: 0.095, look: [0.02, 0.11, 0.2], walk: [[0, 14, 22]], photo: 10.9,
    })
  }

  // ---------- the goats that ate an island ----------
  {
    const [X, Z] = SPOT.trysunda, Y = height(X, Z), g = kit.live(root, X, Y, Z), floor = (x: number, z: number) => height(X + x, Z + z) - Y, F: P2[] = [[-0.3, -0.16], [0.3, -0.16], [0.3, 0.2], [-0.3, 0.2], [-0.3, -0.16]]
    fence(kit, g, F, floor, { h: 0.1, c: '#c9b08a', gap: 0.05 }); kit.box(g, '#7a5a40', 0.52, 0.03, 0.3, 0, floor(0, 0) - 0.018, 0.02); for (let i = 0; i < 24; i++) { const x = -0.21 + (i % 8) * 0.06, z = -0.07 + Math.floor(i / 8) * 0.09; if (!(z > 0 && x > -0.1 && x < 0.1 && i > 7 && i < 16)) { kit.ball(g, i % 3 ? '#4f8f3f' : '#5fa04a', 0.021, x, floor(x, z) + 0.022, z, 0.02); if (i % 4 === 0) kit.ball(g, '#fffaf0', 0.006, x, floor(x, z) + 0.043, z + 0.006) } }
    const bushes = ([[-0.56, -0.28], [-0.2, -0.42], [0.22, -0.44], [0.58, -0.22], [0.62, 0.2], [-0.62, 0.14]] as P2[]).map(([x, z], i) => { const b = kit.live(g, x, floor(x, z), z), stem = kit.live(g, x, floor(x, z), z); kit.rod(stem, '#8a6a4c', [0, 0, 0], [0, 0.15, 0], 0.012); for (const a of [0.4, 2.5, 4.4]) kit.rod(stem, '#8a6a4c', [0, 0.09, 0], [Math.cos(a) * 0.06, 0.18, Math.sin(a) * 0.06], 0.006); for (const [u, v, w, r] of [[0, 0.2, 0, 0.1], [0.07, 0.14, 0.03, 0.07], [-0.06, 0.15, -0.03, 0.07], [0, 0.12, 0.06, 0.065]]) kit.ball(b, i % 2 ? '#6fae4a' : '#82ba55', r, u, v, w); return { b, x, z } })
    const LOOK: [string, string][] = [['#f4f1ea', '#d9cfc0'], ['#8a6a52', '#5a463a'], ['#f4f1ea', '#a88a6a'], ['#4a4240', '#efe8da'], ['#c9a67e', '#8a6a4c'], ['#efe9dd', '#6b5a4c']], herd = bushes.map(({ x, z }, i) => { const o = beast(kit, g, 'goat', ...LOOK[i]), a = Math.atan2(z, x), l = Math.hypot(x, z), home: P2 = [x + 0.17 * Math.cos(a + 1.5), z + 0.17 * Math.sin(a + 1.5)], post: P2 = [[-0.41, -0.05], [-0.13, -0.28], [0.13, -0.28], [0.41, -0.05], [0.41, 0.11], [-0.41, 0.11]][i] as P2; void l; return { o, i, home, post, bush: [x, z] as P2 } })
    const farmer = kit.person(g, 0, 0, 0, { coat: '#3f78b5', trousers: '#5a4a3a', size: 0.44, hair: '#c9a24a' }), hoe = kit.live(g), hat = kit.live(g); kit.rod(hoe, '#b08a5c', [0, 0, 0], [0, 0.23, 0], 0.006); kit.box(hoe, '#5a606a', 0.035, 0.012, 0.045, 0, 0, 0.018); kit.disk(hat, '#e6c25a', 0.062, 0.008, 0, 0, 0, 0.062, 14); kit.disk(hat, '#e6c25a', 0.034, 0.03, 0, 0.004, 0, 0.026, 12); kit.disk(hat, '#a8432f', 0.036, 0.008, 0, 0.007, 0, 0.034, 12)
    const munch = Array.from({ length: 18 }, (_, i): Cue => [0.9 + i * 0.22, () => sound.hiss({ from: 2400 - (i % 3) * 450, to: 1400, dur: 0.08, vol: 0.1 })])
    const thief = herd[5]
    const pose = (t: number) => {
      herd.forEach(({ o, i, home, post, bush }) => {
        const k = part(t, 5.6 + 0.12 * i, 7 + 0.12 * i), b = part(t, 12.6, 13.9), q = k * (1 - b), x = lerp(home[0], post[0], q), z = lerp(home[1], post[1], q), going = q > 0 && q < 1; o.position.set(x, floor(x, z), z)
        const to = going ? (b > 0 ? [home[0] - post[0], home[1] - post[1]] : [post[0] - home[0], post[1] - home[1]]) : q >= 1 ? [Math.abs(post[0]) > 0.4 ? -post[0] : 0, Math.abs(post[0]) > 0.4 ? 0 : -post[1]] : [bush[0] - x, bush[1] - z]; o.rotation.y = -Math.atan2(to[1], to[0]); o.walk(t * 12 + i, going ? 0.6 : 0)
        const eat = t < 5 || b >= 1 ? 1 : 0, chew = Math.sin(t * 13 + i * 2); o.neck.rotation.z = eat ? -0.25 + 0.12 * Math.sin(t * 2 + i) : 0.15 * hold(t, 4.9, 5.1, 5.6, 5.8); o.jaw.rotation.z = -0.35 * Math.max(0, chew) * (eat || i === 5 ? 1 : 0.3); o.tail.rotation.z = 0.5 * Math.sin(t * 8 + i) * Math.max(0, Math.sin(t * 1.1 + i)); o.head.rotation.y = 0
      })
    }
    act('trysunda', g, {
      seconds: 14,
      cues: [...munch, [5, () => sound.tune('r:.2', {})], [5.2, () => sound.glide(420, 380, { dur: 0.4, vol: 0.09, type: 'sawtooth' })], [7.6, () => sound.glide(470, 420, { dur: 0.4, vol: 0.08, type: 'sawtooth' })], [8.1, () => sound.glide(390, 350, { dur: 0.45, vol: 0.08, type: 'sawtooth' })], [9.7, () => sound.glide(300, 700, { dur: 0.25, vol: 0.08 })], ...[10.2, 10.45, 10.7, 10.95, 11.2, 11.45].map((s): Cue => [s, () => sound.hiss({ from: 3200, to: 1800, dur: 0.1, vol: 0.13 })]), [11.8, () => sound.tune('60:.5 58:.5 55:1.5', { bpm: 170, voice: 'brass', vol: 0.06 })]],
      idle: pose,
      play(t) {
        pose(t)
        bushes.forEach(({ b }, i) => { const e = ramp(t, 0.8 + 0.1 * i, 4.6 + 0.12 * i), back = ramp(t, 13.1, 13.9), v = t <= 0 ? 1 : Math.max(1 - e, back); b.visible = v > 0.03; b.scale.set(Math.max(0.001, v), Math.max(0.001, 0.4 + 0.6 * v), Math.max(0.001, v)) })
        // The farmer has a fence, and stops worrying a moment too soon.
        const F1 = farmer, x = -0.02 - 0.17 * ramp(t, 8.2, 9.2), z = 0.02 + 0.05 * ramp(t, 8.2, 9.2), y = floor(x, z) + 0.008; F1.g.position.set(x, y, z); F1.g.rotation.y = 0.25 + 0.5 * hold(t, 8.2, 8.6, 9.2, 9.5) * -1 + 0.0; const feel = hold(t, 10.6, 11, 12.6, 13); F1.armL.rotation.set(-2.75 * feel, 0, 0.35 * feel); F1.armR.rotation.x = -0.9 - 0.25 * Math.sin(t * 5) * (t < 5 ? 1 : 0); F1.head.rotation.set(0.15 * Math.sin(t * 5) * (t < 5 && t > 0 ? 1 : 0), -1.2 * hold(t, 11, 11.3, 12.6, 13) + 0.7 * Math.sin((t - 7.2) * 3) * hold(t, 7.1, 7.3, 8, 8.2), 0); F1.walk; const hop1 = t > 8.2 && t < 9.2 ? 0.5 * Math.sin(t * 12) : 0; F1.legL.rotation.x = hop1; F1.legR.rotation.x = -hop1
        hoe.position.set(x + 0.075, y, z + 0.055); hoe.rotation.set(0.25 * Math.sin(t * 5) * (t < 5 && t > 0 ? 1 : 0), 0.3, 0)
        // Over the fence, very politely, and off with it.
        const grab = ramp(t, 9.2, 9.75), take = ramp(t, 9.75, 10.2); thief.o.neck.rotation.z += 0.35 * grab - 0.1 * take; const top = V(x, y + 0.44 * 0.47, z - 0.004); hat.visible = t < 11.75 || t > 13.4; if (take <= 0 || t > 13.4) { hat.position.copy(top); hat.rotation.set(0, 0, 0); hat.scale.setScalar(t > 13.4 ? ramp(t, 13.4, 13.8) + 0.001 : 1) } else { const m = V(thief.post[0] + 0.155, floor(thief.post[0], thief.post[1]) + 0.215, thief.post[1]); hat.position.lerpVectors(top, m, take); hat.rotation.z = -0.9 * take; hat.scale.setScalar(Math.max(0.001, 1 - 0.95 * part(t, 10.2, 11.7))) }
      },
      focus: 0.085, look: [0, 0.03, 0.0], walk: [[0, -14, 34], [7.4, -14, 34], [9.2, -20, 26, 0.72]], photo: 9.9,
    })
  }
}

// The small things of Kiruna: a rocket and those who are in the way, a white bird on white snow, and a garden in the dark.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import { doll, face, limb, show } from '../../shared'
import { BIRDS, ROCKET, level } from './land'
import { mushroom, payload, privy, ptarmigan, rocket, shelter } from './models'
import { FARM } from './mountain'
import { V, type Cue, type Stage } from './sights'

export function secrets(world: Stage) { launch(world); birds(world); garden(world) }

function launch({ kit, root, sound, sparks, secret }: Stage) {
  const y0 = level(ROCKET) + 0.02, g = kit.live(root, ROCKET[0], y0, ROCKET[1]); g.rotation.y = 0.1
  // The ramp, with a rocket on it. It is a good deal closer to the shelter than in real life.
  const pad = kit.group(g, 0.95, 0, -0.75); kit.disk(pad, '#9aa3bd', 0.42, 0.03, 0, -0.005, 0, 0.4, 20); kit.box(pad, '#d8402f', 0.08, 1.35, 0.08, 0.2, 0, 0); for (let i = 0; i < 6; i++) { kit.box(pad, '#f4f6fb', 0.085, 0.1, 0.085, 0.2, 0.12 + i * 0.22, 0); if (i % 2) kit.box(pad, '#59617a', 0.14, 0.02, 0.03, 0.11, 0.1 + i * 0.22, 0) } kit.ball(pad, kit.lit('#ff5a3a'), 0.025, 0.2, 1.38, 0); kit.halo(pad, '#ff5a3a', 0.7, 0.2, 1.38, 0, { always: true, strength: 0.6 })
  const ship = rocket(kit, g), flame = kit.live(ship.g, 0, 0.05, 0), smoke = Array.from({ length: 9 }, () => { const s = kit.live(g); kit.ball(s, '#f2f4fb', 0.16); return s }); kit.cone(flame, kit.lit('#ffd24a'), 0.045, 0.3, 0, 0, 0, 9).rotation.x = Math.PI; kit.cone(flame, kit.lit('#ff8a2e'), 0.07, 0.48, 0, 0.001, 0, 9).rotation.x = Math.PI; kit.halo(flame, '#ffb04a', 1.6, 0, -0.2, 0, { always: true, strength: 0.8 })
  const hut = kit.group(g, -0.55, 0, -0.35); hut.rotation.y = 0.25; const cave = shelter(kit, hut), loo = kit.group(g, 0.22, 0, 0.12); loo.rotation.y = -0.1; const box = privy(kit, loo)
  // Two on skis. One of them has something to do first.
  const look = ['#d8402f', '#2f6fae'], pair = look.map((c, i) => { const d = doll(kit, g, c, { hat: i ? '#e8b63e' : '#f4f1ea', trousers: '#333a52', hair: i ? '#e2c069' : '#6d4630' }), arms = [-1, 1].map((s) => limb(kit, d, c, s)), cup = kit.live(arms[1], 0.02, -0.19, 0); kit.disk(cup, '#d8402f', 0.034, 0.06, 0, -0.01, 0.02, 0.038, 9); return { d, arms, cup } }), pants = kit.live(pair[1].d, 0, 0.0, 0); kit.disk(pants, '#e9d6b2', 0.085, 0.09, 0, 0.02, 0, 0.08, 9)
  for (const [i, x] of [-1.12, -1.0].entries()) for (const o of [-0.022, 0.022]) { const s = kit.box(g, i ? '#e8b63e' : '#c97a4a', 0.028, 0.56, 0.012, x + o, 0, -0.02); s.rotation.x = -0.12 }
  const down = kit.live(g), chute = kit.live(down, 0, 0.34, 0); { const p = kit.live(down); payload(kit, p) } for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(chute, '#f4f1ea', [0, 0, 0], [Math.cos(a) * 0.3, 0.42, Math.sin(a) * 0.3], 0.004) } for (let i = 0; i < 8; i++) { const m = kit.mesh(chute, new T.SphereGeometry(0.32, 4, 6, (i / 8) * TAU, TAU / 8, 0, 1.45), i % 2 ? '#f4f6fb' : '#f0802e', 0, 0.38, 0); (m.material as T.Material).side = T.DoubleSide }
  const LAND = V(0.02, 0, 0.72), radio = kit.live(hut, 0.12, 0.98, -0.12); for (const r of [0.07, 0.12, 0.17]) { const a = kit.mesh(radio, new T.TorusGeometry(r, 0.009, 5, 12, 1.6), kit.lit('#ffd24a')); a.rotation.z = -0.8 }
  const eye = kit.live(g, 0.2, 0.85, 0.1)
  secret('rocket', g, {
    seconds: 15,
    cues: [...[0.5, 0.8, 1.1].map((q): Cue => [q, () => sound.note(88, { voice: 'brass', dur: 0.14, vol: 0.05 })]), [1.9, () => { for (let i = 0; i < 7; i++) sound.note(50 + (i % 2) * 5, { voice: 'wood', dur: 0.06, vol: 0.12, delay: i * 0.13 }) }], [3, () => sound.note(40, { voice: 'wood', dur: 0.15, vol: 0.3 })], ...[3, 3.5, 4].map((q, i): Cue => [q, () => sound.note(72 + i, { voice: 'wood', dur: 0.1, vol: 0.12 })]), [4.5, () => { sound.hiss({ from: 180, to: 900, dur: 2.6, vol: 0.4 }); sound.glide(70, 220, { dur: 2.4, vol: 0.09, type: 'sawtooth' }) }], [7.7, () => sound.glide(1200, 420, { dur: 2.4, vol: 0.04 })], [10.25, () => { sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.45 }); sparks.burst(g.localToWorld(V(LAND.x, 0.05, LAND.z)), { n: 26, colors: ['#ffffff', '#dfe8fa'], up: 0.9, speed: 0.8 }) }], [11.1, () => sound.glide(300, 420, { dur: 0.4, vol: 0.05, type: 'triangle' })], [12.9, () => sound.tune('67:.5 71:.5 74:1.5', { bpm: 220, voice: 'wood', vol: 0.13 })]],
    play(t) {
      const up = part(t, 4.5, 7) ** 2.1, go = t > 0; ship.g.position.set(0.95, 0.03 + 5.4 * up, -0.75); ship.g.visible = t < 7 || t > 14.2; ship.g.scale.setScalar(t > 14.2 ? pop(part(t, 14.2, 14.9)) || 0.01 : 1); show(flame, hold(t, 4.35, 4.6, 6.9, 7) * (0.9 + 0.2 * Math.sin(t * 50)))
      smoke.forEach((s, i) => { const k = part(t, 4.4 + i * 0.11, 7.6 + i * 0.13), a = i * 2.4; show(s, go ? hop(k, 0, 1) : 0, 1 + 0.9 * dice(i, 1)); s.position.set(0.95 + Math.cos(a) * (0.15 + 0.5 * k), 0.12 + (i > 5 ? (i - 5) * 0.4 : 0) + 0.25 * k, -0.75 + Math.sin(a) * (0.12 + 0.35 * k)) })
      show(radio, Math.max(hop(t, 0.4, 0.8), hop(t, 0.8, 1.2), hop(t, 1.2, 1.6))); cave.door.rotation.y = -1.7 * Math.max(hold(t, 1.7, 2, 4.0, 4.2), hold(t, 11, 11.4, 14.2, 14.7)); box.door.rotation.y = -1.8 * Math.max(hold(t, 2.5, 2.65, 3.4, 3.7), 0)
      // The first one goes in like a sensible person. The second one has to be told twice.
      const [one, two] = pair, IN: [number, number] = [-0.53, -0.3], OUT: [number, number] = [-0.42, 0.12], a = go ? ramp(t, 1.4, 2.2) * (1 - ramp(t, 11.2, 12)) : 0, seat = ramp(t, 12, 12.6) * (1 - ramp(t, 14, 14.7)); one.d.position.set(lerp(lerp(-0.55, IN[0], a), LAND.x - 0.17, seat), lerp(0, 0.1, seat) + 0.03 * Math.abs(Math.sin(t * 12)) * (hop(t, 1.4, 2.2) + hop(t, 11.2, 12.6)), lerp(lerp(0.52, IN[1], a), LAND.z + 0.02, seat)); if (!a && !seat) face(one.d, -0.1, 1); else face(one.d, seat ? 0.15 : t < 5 ? 0 : 0.2, t < 5 ? -1 : 1)
      const run = ramp(t, 2.6, 3.8), back = ramp(t, 11.6, 12.4), s2 = ramp(t, 12.5, 13) * (1 - ramp(t, 14, 14.8)), z0 = go ? (t < 2.6 ? 0.1 : lerp(0.1, OUT[1], Math.min(1, run * 2))) : 0.1, x0 = lerp(0.2, OUT[0], ramp(run, 0.15, 0.75)); two.d.position.set(t < 11 ? lerp(x0, IN[0], ramp(run, 0.75, 1)) : lerp(lerp(IN[0], LAND.x + 0.18, back), LAND.x + 0.18, s2), (t < 2.6 ? 0.06 : 0.06 * Math.abs(Math.sin(t * 16)) * (1 - ramp(t, 3.7, 3.8))) + 0.1 * s2, t < 11 ? lerp(z0 + 0.22 * hop(run, 0, 0.6), IN[1], ramp(run, 0.75, 1)) : lerp(IN[1], LAND.z + 0.04, back)); face(two.d, t > 2.6 && t < 4.2 ? -1 : 0, t > 2.6 && t < 4.2 ? 0.1 : 1)
      pants.visible = t > 2.5 && t < 4; pants.position.y = 0; for (const [i, { d, arms, cup }] of pair.entries()) { const inside = i ? t < 2.5 || (t > 3.95 && t < 11.7) || t > 14.6 : t > 2.25 && t < 11.3; d.visible = !(inside && go) && (go || !i); d.scale.setScalar(0.5); const sit = i ? s2 : seat, fright = i && t > 2.5 && t < 4 ? 1 : 0; arms.forEach((m, s) => m.rotation.set(fright ? -2.8 + 0.4 * Math.sin(t * 20 + s) : -0.9 * sit - (s ? 0.9 * hold(t, 13.1 + i * 0.15, 13.4 + i * 0.15, 13.7, 14) : 0), 0, 0)); show(cup, sit) }
      eye.position.y = 0.85 + 1.6 * hold(t, 4.7, 6, 8.8, 10.3)
      const f = part(t, 7.6, 10.2), fall = 1 - f; show(down, go && t > 7.4 ? 1 - ramp(t, 14.1, 14.8) : 0, 1.15); down.position.set(LAND.x + 0.5 * Math.sin(f * 7) * fall, 0.0 + 3.4 * fall, LAND.z); const over = ramp(t, 10.3, 10.8); down.rotation.set(0, 0, 0.18 * Math.sin(f * 9) * fall); down.children[1].rotation.z = -1.57 * over; down.children[1].position.set(-0.18 * over, 0.055 * over, 0); chute.position.set(0.18 * over, 0.34 - 0.3 * over, -0.02 - 0.32 * over); chute.scale.set(1 + 0.3 * over, 1 - 0.86 * over, 1 + 0.2 * over)
    },
    focus: 0.115, look: eye, walk: [[0, 0, 26], [4.4, 0, 20, 1.2], [6, 0, 16, 1.5], [8.6, 0, 16, 1.5], [10.6, 0, 24, 1], [15, 0, 26]], photo: 13.3,
  })
}

function birds({ kit, root, sound, sparks, secret }: Stage) {
  const y0 = level(BIRDS), g = kit.live(root, BIRDS[0], y0, BIRDS[1]), SNOW = '#d3dff5'
  // Seven of them, up to the eyes in it.
  const spots: [number, number, number][] = [[0, 0.3, -1.3], [-0.52, 0.12, -1.9], [0.5, 0.05, -0.9], [-0.22, -0.32, -1.5], [0.3, -0.4, -2.2], [-0.72, -0.28, -0.8], [0.8, 0.42, -1.7]], flock = spots.map(([x, z, r], i) => { const b = ptarmigan(kit, g); b.g.rotation.y = r; const lid = kit.group(g, x, 0, z); kit.ball(lid, SNOW, 0.19, 0, 0.005, 0, 0.06, 0.17); return { ...b, x, z, r, i } })
  const rise = (i: number) => (i ? 1.7 + i * 0.32 : 0.7), dive = (i: number) => (i ? 8.2 + i * 0.16 : 9.6)
  secret('ptarmigan', g, {
    seconds: 12,
    cues: [...flock.map((b): Cue => [rise(b.i), () => { sound.hiss({ from: 1800, to: 700, dur: 0.25, vol: 0.12 }); sparks.burst(g.localToWorld(V(b.x, 0.08, b.z)), { n: 14, colors: ['#ffffff', '#e4ecfb'], up: 0.9, speed: 0.6, size: 0.035 }) }]), ...[4.6, 5.3, 6, 6.7].map((q, i): Cue => [q, () => { for (let k = 0; k < 5; k++) sound.note(43 + (i % 2) * 3 - k * 0.4, { voice: 'brass', dur: 0.05, vol: 0.09, delay: k * 0.085 }) }]), ...flock.map((b): Cue => [dive(b.i) + 0.4, () => { sound.hiss({ from: 900, to: 400, dur: 0.22, vol: 0.12 }); sparks.burst(g.localToWorld(V(b.x, 0.06, b.z)), { n: 9, colors: ['#ffffff'], up: 0.5, speed: 0.5, size: 0.03 }) }]), [10.9, () => sound.note(76, { voice: 'glass', dur: 0.2, vol: 0.1 })]],
    play(t) {
      flock.forEach((b) => {
        const up = t ? ramp(t, rise(b.i), rise(b.i) + 0.35) * (1 - ramp(t, dive(b.i) + 0.15, dive(b.i) + 0.55)) : 0, air = hop(t, rise(b.i), rise(b.i) + 0.5) + hop(t, dive(b.i), dive(b.i) + 0.5), call = b.i % 2 ? hold(t, 4.6, 4.8, 5.1, 5.3) + hold(t, 6, 6.2, 6.5, 6.7) : hold(t, 5.3, 5.5, 5.8, 6) + hold(t, 6.7, 6.9, 7.2, 7.4), walk = hold(t, 3.4 + b.i * 0.08, 3.7 + b.i * 0.08, 7.4, 7.9), stuck = b.i ? 0 : hold(t, dive(0) + 0.5, dive(0) + 0.6, 10.9, 11.1)
        // Head first, all but the last few centimetres of the last one.
        b.g.position.set(b.x + 0.12 * Math.sin(t * 1.3 + b.i) * walk, lerp(-0.165, 0.0, up) + 0.22 * air + 0.0 * stuck, b.z + 0.1 * Math.sin(t * 1.7 + b.i * 2) * walk); b.g.rotation.set(0, b.r + 0.9 * Math.sin(t * 1.1 + b.i) * walk, -1.25 * hold(t, dive(b.i) + 0.05, dive(b.i) + 0.35, b.i ? 10.4 : 10.9, b.i ? 10.8 : 11.15)); if (stuck) b.g.position.y = -0.12 + 0.012 * Math.sin(t * 34) * hold(t, 10.2, 10.3, 10.8, 10.9)
        b.head.rotation.set(0.5 * Math.sin(t * 2.6 + b.i) * walk * (1 - call), 0, 0.5 * call); b.head.position.y = 0.19 + 0.035 * call; b.wings.forEach((w, s) => (w.rotation.x = (s ? -1 : 1) * 1.1 * air * Math.sin(t * 40))); b.feet.forEach((f, s) => (f.rotation.z = 0.6 * Math.sin(t * 9 + s * Math.PI) * walk))
      })
    },
    idle(t) { flock.forEach((b) => { b.g.position.y = -0.165 + 0.018 * Math.max(0, Math.sin(t * 0.9 + b.i * 1.9)); b.head.rotation.x = 0.4 * Math.sin(t * 0.7 + b.i * 2.3) }) },
    focus: 0.082, look: [0, 0.36, 0], walk: [[0, 0, 32]], photo: 6.8,
  })
}

function garden({ kit, stage, sound, sparks, secret }: Stage) {
  const [a, b, lo] = FARM, g = kit.live(stage, (a + b) / 2, lo, -0.42), LOG = '#6b4a3a'
  kit.box(g, '#59617a', 1.36, 0.02, 0.8, 0, 0, 0); const lamp = kit.lit('#ffd6f0'); kit.box(g, lamp, 0.9, 0.018, 0.05, 0, 0.535, 0); kit.halo(g, '#ffb0e0', 1.4, 0, 0.35, 0.1, { always: true, strength: 0.42 })
  // Two shelves of logs along the back, one crate, one miner who had an idea.
  const caps: { m: T.Group; at: number; size: number }[] = []; for (const [y, z] of [[0.03, -0.12], [0.26, -0.24]]) { kit.box(g, '#8b8fa3', 1.2, 0.015, 0.16, 0, y, z); for (const x of [-0.59, 0.59]) kit.box(g, '#8b8fa3', 0.02, 0.26, 0.02, x, y - (y > 0.1 ? 0.24 : 0), z); for (let i = 0; i < 4; i++) { const l = kit.disk(g, LOG, 0.045, 0.26, -0.44 + i * 0.29 + 0.13, y + 0.06, z, 0.042, 9); l.rotation.z = Math.PI / 2; for (let k = 0; k < 3; k++) { const size = 0.085 + 0.045 * dice(i * 3 + k, y), m = mushroom(kit, g, size, i + k); m.position.set(-0.52 + i * 0.29 + k * 0.085, y + 0.09, z + 0.03 * ((k % 2) * 2 - 1)); m.rotation.set(0.15 * ((k % 2) * 2 - 1), k, 0); caps.push({ m, at: 1.2 + (y > 0.1 ? 1.5 : 0) + i * 0.36 + k * 0.1, size }) } } }
  const crate = kit.live(g, 0.42, 0.02, 0.2); kit.box(crate, '#c99a62', 0.26, 0.015, 0.2); for (const s of [-1, 1]) { kit.box(crate, '#c99a62', 0.26, 0.09, 0.015, 0, 0, s * 0.1); kit.box(crate, '#c99a62', 0.015, 0.09, 0.2, s * 0.13, 0, 0) } const full = kit.live(crate); for (let i = 0; i < 7; i++) { const m = mushroom(kit, full, 0.085, i); m.position.set(-0.085 + (i % 4) * 0.057, 0.03, -0.045 + Math.floor(i / 4) * 0.09); m.rotation.z = 0.3 * ((i % 2) * 2 - 1) }
  const man = doll(kit, g, '#5a78a8', { trousers: '#333a52', hair: '#8a8f98' }), arm = limb(kit, man, '#5a78a8', 1), other = limb(kit, man, '#5a78a8', -1), can = kit.live(arm, 0.02, -0.2, 0), helmet = kit.live(man, 0, 0.47, 0), cap = kit.live(g); kit.disk(helmet, '#f0b428', 0.1, 0.06, 0, 0, 0, 0.07); kit.disk(helmet, '#f0b428', 0.115, 0.014, 0, 0, 0.01); kit.ball(helmet, kit.lit('#fff4c4'), 0.026, 0, 0.035, 0.09); kit.disk(can, '#4f9a7a', 0.06, 0.1, 0, -0.08, 0.03); kit.rod(can, '#4f9a7a', [0, -0.05, 0.08], [0, 0.03, 0.2], 0.013); { const c = mushroom(kit, cap, 0.3, 1); c.position.y = -0.19 } man.scale.setScalar(0.72)
  secret('mushrooms', g, {
    seconds: 13,
    cues: [...Array.from({ length: 8 }, (_, i): Cue => [0.5 + i * 0.5, () => { sound.hiss({ from: 3200, to: 2200, dur: 0.35, vol: 0.05 }) }]), ...caps.filter((_, i) => i % 2 === 0).map((c, i): Cue => [c.at + 0.45, () => sound.note([60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86][i], { voice: 'wood', dur: 0.12, vol: 0.14 })]), [6, () => sound.tune('72:.5 r:.5 76:.5 r:.5 79:.5', { bpm: 220, voice: 'wood', vol: 0.12 })], [8.6, () => { sound.note(48, { voice: 'wood', dur: 0.15, vol: 0.2 }); sparks.burst(g.localToWorld(V(-0.28, 0.45, 0.2)), { n: 8, colors: ['#e9d6b2', '#ffffff'], up: 0.4, speed: 0.4, size: 0.02 }) }], [10.6, () => sound.glide(420, 380, { dur: 0.35, vol: 0.05 })], [11.2, () => sound.note(84, { voice: 'glass', dur: 0.4, vol: 0.08 })]],
    play(t) {
      const go = t > 0, x = go ? lerp(-0.5, 0.18, ramp(t, 0.6, 2.4)) - 0.62 * ramp(t, 2.6, 4.2) + 0.5 * ramp(t, 5.4, 6) - 0.36 * ramp(t, 7.2, 8) : -0.5, still = hold(t, 8.8, 9.1, 12.2, 12.8); man.position.set(go ? lerp(x, -0.5, ramp(t, 12.2, 12.9)) : -0.5, 0.02 + 0.015 * Math.abs(Math.sin(t * 7)) * (t < 8 ? 1 : 0), 0.22)
      const crouch = hold(t, 9, 9.4, 11.8, 12.2); man.rotation.y = lerp(go && t < 8.2 ? lerp(Math.PI * 0.75, 1.2, ramp(t, 5.2, 5.6)) : 0.6, 0.05, still) + 0.35 * hop(t, 10.5, 11.1); man.scale.set(0.72, 0.72 * (1 - 0.28 * crouch), 0.72); arm.rotation.x = -1.2 - 0.25 * Math.sin(t * 6) * hold(t, 0.4, 0.6, 4.4, 4.6) + 1.1 * ramp(t, 4.6, 5) * (1 - ramp(t, 12.3, 12.8)) - 1.3 * hop(t, 5.5, 6.4); show(can, go ? 1 - hold(t, 4.6, 4.9, 12.2, 12.6) : 1); other.rotation.x = -2.9 * hold(t, 7.7, 8.1, 8.8, 9.2)
      // Water, wait, and there they are.
      caps.forEach(({ m, at }, i) => show(m, go ? (t < at ? lerp(1, 0.18, ramp(t, 0.1, 0.5)) : lerp(0.18, 1, pop(part(t, at, at + 0.7)))) * (1 + 0.1 * Math.sin(t * 8 + i) * hold(t, 10.9, 11.1, 11.8, 12)) : 1)); show(full, go ? pop(part(t, 5.7, 6.4)) : 1)
      // The largest one fits. Now find the miner.
      const on = smooth(part(t, 8, 8.6)), worn = t > 7.6 && t < 12.6, hy = man.position.y + 0.42 * man.scale.y; show(helmet, go ? 1 - hold(t, 7.7, 8, 12.3, 12.7) : 1); show(cap, worn ? hold(t, 7.6, 7.9, 12.2, 12.6) : 0); cap.position.set(man.position.x, hy + 0.2 * (1 - on), man.position.z)
    },
    focus: 0.054, look: [0, 0.4, 0.1], walk: [[0, 14, 14], [13, 11, 16]], photo: 9.9,
  })
}

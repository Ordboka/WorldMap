// The four big things, and what they do when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { V, cast, reach, stroll, swing, type Cue, type Key, type Stage } from '@/locations/sweden/vastmanland/vasteras/stage'
import { home, show } from '../../shared'
import { bather, bathhouse, faint, stroll as go, swimmer } from '../models'
import { ALOFT, SLATE, WHITE, church, fort, opened, rig, van } from './models'
import { BATH, FORT, G, PARK, SURF, type Ground } from './land'
import { busy } from './town'

export function sights(stage: Stage, ground: Ground) { moving(stage); bath(stage); cloak(stage); waiting(stage, ground) }

/** Red and yellow tongues that come out of a roof. */
const flames = (kit: Kit, p: T.Object3D, y: number, s = 1) => { const g = kit.live(p, 0, y, 0); for (const [x, z, h, c] of [[0, 0, 0.16, '#f0542c'], [0.05, 0.03, 0.11, '#f7a02e'], [-0.05, -0.02, 0.12, '#f7a02e'], [0.01, 0.05, 0.08, '#ffe06a'], [-0.03, 0.06, 0.07, '#ffe06a']] as const) kit.cone(g, kit.lit(c), 0.035 * s, h * s, x * s, 0, z * s, 6); return g }

// ---------- the fortress stays, the town does not ----------
function moving({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, FORT[0], G, FORT[1]); fort(kit, g); const s = kit.live(g, PARK[0] - FORT[0], 0.012, PARK[1] - FORT[1])
  // Four houses and a church. Somebody lives under each of them.
  const PLAN: [number, number, number][] = [[0.02, -0.26, 0], [-0.42, -0.18, 0], [0.43, -0.2, 1.57], [-0.24, 0.28, 1.57], [0.24, 0.3, 0]], WALL = ['', '#f3e3b4', '#9b3a2c', '#fbfaf5', '#f0d9a8'], SITE: P2[] = [[-1.8, 0], [-0.6, 0.02], [0.6, 0.02], [1.8, 0]]
  const houses = PLAN.map(([x, z, a], i) => {
    const o = kit.live(s), b = kit.live(o); if (i) home(kit, b, WALL[i][1] === '9' || WALL[i][1] === 'a' ? 'falu' : 'bohus', 0, 0, { w: 0.29, d: 0.37, h: 0.23, turn: a, i, wall: WALL[i], chimney: true }); else { const c = church(kit, b); c.scale.setScalar(0.5); c.position.z = 0.03 }
    const legs = [[-0.08, -0.1], [0.08, -0.1], [-0.08, 0.13], [0.08, 0.13]].map(([u, v], k) => { const l = kit.live(o, u, 0.14, v); kit.box(l, ['#3a4660', '#7a4a34', '#4f6a4a', '#5a4a5c'][(i + k) % 4], 0.045, 0.14, 0.045, 0, -0.14, 0); kit.box(l, '#2c2a30', 0.048, 0.028, 0.08, 0, -0.14, 0.016); return l }); return { o, b, legs, x, z, i, fire: flames(kit, b, i ? 0.32 : 0.24, 1.9) }
  })
  const signs = ['1430', '1613', '1666'].map((n, i) => { const o = kit.live(s, SITE[i + 1][0] + 0.02, 0, -0.62); kit.rod(o, '#8a6a4c', [0, 0, 0], [0, 0.55, 0], 0.012); kit.sign(o, n, 0.22, 0, 0.55, 0.012, { bg: '#fff6df', ink: '#7a2f22' }); return o })
  // A king who has decided, and a guard on the wall who has seen it all before.
  const king = cast({ kit }, s, '#a8303a', { trousers: '#f1ead8', hair: '#c9803a' }, 0.5); kit.disk(king.g, '#e4b34a', 0.075, 0.03, 0, 0.51, -0.01, 0.085, 10); for (let i = 0; i < 6; i++) kit.cone(king.g, '#e4b34a', 0.018, 0.045, Math.cos(i * 1.047) * 0.075, 0.535, Math.sin(i * 1.047) * 0.075 - 0.01, 4); kit.box(king.g, '#c9803a', 0.05, 0.06, 0.02, 0, 0.345, 0.08)
  const guard = cast({ kit }, g, '#3f5f8a', { trousers: '#e9dfca', hat: '#2c2a30' }, 0.44); guard.g.position.set(1.0, ALOFT + 0.03, -0.86); kit.rod(guard.g, '#8a6a4c', [0.13, 0, 0], [0.13, 0.72, 0], 0.01); kit.cone(guard.g, '#c3c7ca', 0.022, 0.07, 0.13, 0.72, 0, 5)
  const smoke = Array.from({ length: 12 }, () => { const q = kit.live(s); kit.ball(q, '#8d8a88', 0.11); return q })
  const RUN = [[1.7, 3.2], [5.0, 6.3], [8.6, 10.0]], FIRE = [[3.8, 6.2], [7.2, 9.9]]
  const pose = (t: number) => {
    const live = t > 0; busy.park = live ? hold(t, 0.1, 0.5, 14.8, 15.3) : 0; let mid = SITE[0][0]
    houses.forEach(({ o, b, legs, x, z, i, fire }) => {
      const late = i * 0.05; let a = 0; while (a < 2 && t > RUN[a][1] + late) a++; const [t0, t1] = RUN[a], k = ramp(t, t0 + late, t1 + late), from = SITE[a], to = SITE[a + 1], run = k > 0 && k < 1, u = lerp(from[0], to[0], k); if (i === 0) mid = u
      // The last one is not quite sure that it is over.
      const nerve = i === 4 ? hold(t, 11.5, 11.8, 13.5, 13.75) : 0, step = i === 4 ? 0.34 * hold(t, 11.9, 12.7, 12.9, 13.4) : 0, up = Math.max(hold(t, t0 - 0.35 + late, t0 - 0.1 + late, t1 + late, t1 + 0.2 + late), nerve), walk = run || (nerve > 0.9 && step > 0.01 && step < 0.335)
      show(o, live ? pop(part(t, 0.15 + late, 0.6 + late)) * (1 - ramp(t, 14.8, 15.3)) : 0); o.position.set(u + x + step, (walk ? 0.03 * Math.abs(Math.sin(t * 15 + i)) : 0) + (run ? 0.1 * hop(k, 0, 1) : 0), from[1] + (to[1] - from[1]) * k + z)
      b.position.y = 0.135 * up; b.rotation.z = (walk ? 0.07 * Math.sin(t * 15 + i) : 0) - (run ? 0.09 : 0); if (i === 0) b.rotation.z += 0.16 * Math.sin(t * 9) * hold(t, 12.5, 12.6, 13.2, 13.4); b.scale.y = 1 - 0.14 * hop(t, t1 + 0.1 + late, t1 + 0.4 + late)
      legs.forEach((l, q) => { l.visible = up > 0.02; l.scale.y = Math.max(0.01, up); l.position.y = 0.145 * up; l.rotation.z = walk ? 0.75 * Math.sin(t * 15 + i + (q % 2) * Math.PI + (q > 1 ? 1 : 0)) : 0 })
      const f = Math.max(...FIRE.map(([p, q]) => hold(t, p + i * 0.12, p + 0.4 + i * 0.12, q - 0.5 + late, q + late))); fire.visible = f > 0.02; fire.scale.set(f, f * (0.8 + 0.3 * Math.sin(t * 17 + i * 2)), f); fire.rotation.z = 0.35
    })
    smoke.forEach((q, i) => { const on = Math.max(...FIRE.map(([p, r]) => hold(t, p + 0.2, p + 0.7, r - 0.3, r + 0.3))), k = (t * 0.7 + i / 12) % 1; q.position.set(mid + (dice(i, 1) - 0.5) * 0.9 - 0.5 * k, 0.5 + 0.7 * k, (dice(i, 2) - 0.5) * 0.4 - 0.4 * k); show(q, on * Math.min(1, k * 5) * (1 - k), 0.7 + 1.1 * k) })
    signs.forEach((o, i) => { o.scale.setScalar(Math.max(0.01, live ? pop(part(t, RUN[i][1] - 0.1, RUN[i][1] + 0.45)) * (1 - ramp(t, 14.7, 15.2)) : 0)); o.visible = o.scale.x > 0.02 })
    const w = stroll(king.g, t, [[3.4, 1.55, 0.5], [4.4, 0.75, 0.62], [6.9, 0.75, 0.62], [7.9, 1.85, 0.72], [99, 1.85, 0.72]], t < 5.4 ? -1.1 : 0.5, 13); show(king.g, live ? hold(t, 3.4, 3.7, 7.6, 7.9) : 0, 0.62); swing(king.arms, t, w); king.arms[1].rotation.x -= 1.5 * hold(t, 4.5, 4.7, 6.4, 6.7); king.arms[1].rotation.z = 0.5 * hold(t, 4.5, 4.7, 6.4, 6.7) + 0.3 * Math.sin(t * 9) * hold(t, 4.6, 4.8, 5.8, 6)
    guard.g.rotation.y = Math.PI + (live ? Math.atan2(-(mid + s.position.x - 1.0), 1.9) * hold(t, 0.4, 0.9, 14.6, 15.2) : 0); swing(guard.arms, 0, false); guard.g.rotation.z = 0
  }
  const at = (x: number, y: number, z: number) => s.localToWorld(V(x, y, z)), eye = kit.live(s, 0.02, 0.12, -0.2), plop = (x: number): void => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.18 }); sparks.burst(at(x, 0.05, 0.2), { n: 16, colors: ['#d8cbb0', '#c3b596'], up: 0.5, speed: 0.6, size: 0.022 }) }
  act('fortress', g, {
    seconds: 15.4,
    cues: [[0.3, () => sound.tune('60:.5 64:.5 67:1', { bpm: 190, voice: 'wood', vol: 0.1 })], [1.35, () => sound.tune('67:.25 72:.5', { bpm: 170, voice: 'brass', vol: 0.09 })], ...RUN.flatMap(([a, b]): Cue[] => Array.from({ length: Math.round((b - a) / 0.21) }, (_, i): Cue => [a + i * 0.21, () => sound.note(52 + (i % 2) * 3, { voice: 'wood', dur: 0.06, vol: 0.1 })])), ...RUN.map(([, b], i): Cue => [b + 0.15, () => plop(SITE[i + 1][0])]), ...FIRE.map(([a]): Cue => [a + 0.2, () => { sound.hiss({ from: 700, to: 1600, dur: 1.6, vol: 0.12 }); sound.tune('76:.25 71:.25 76:.25 71:.25', { bpm: 170, voice: 'glass', vol: 0.09 }) }]), [4.5, () => sound.tune('55:.5 60:1', { bpm: 170, voice: 'brass', vol: 0.12 })], [10.5, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 180, voice: 'wood', vol: 0.12 })], [11.6, () => sound.note(79, { voice: 'wood', dur: 0.1, vol: 0.12 })], ...[12.55, 12.85, 13.1].map((q): Cue => [q, () => sound.note(76, { voice: 'glass', dur: 0.5, vol: 0.12 })]), [13.6, () => plop(SITE[3][0] + 0.24)]],
    play: pose, focus: 0.235, look: eye, walk: [[0, 0, 47, 1]], photo: 5.6,
  })
  pose(0)
}

// ---------- the bath house: in, out, in, and never mind the weather ----------
function bath({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, BATH[0], 0, BATH[1]), { deck } = bathhouse(kit, g), out = (x: number, y: number, z: number) => g.localToWorld(V(x, y, z))
  // The footbridge: straight back, and then to the shore on the right.
  { const a: P2 = [0, -0.5], b: P2 = [1.3, -1.12], l = Math.hypot(b[0] - a[0], b[1] - a[1]), q = kit.group(g, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); q.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); kit.box(q, '#c9ae86', l + 0.1, 0.025, 0.13, 0, deck - 0.03, 0); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = -l / 2 + 0.06 + (i * (l - 0.1)) / 6; kit.rod(q, '#5c4a3c', [x, -0.1, s * 0.05], [x, deck, s * 0.05], 0.011); kit.rod(q, '#f7f4ec', [x, deck, s * 0.062], [x, deck + 0.075, s * 0.062], 0.006) } for (const s of [-1, 1]) kit.rod(q, '#f7f4ec', [-l / 2 + 0.05, deck + 0.075, s * 0.062], [l / 2, deck + 0.075, s * 0.062], 0.007) }
  // Snow for a few seconds, on everything that has a top.
  const snow = kit.live(g); for (const s of [-1, 1]) { kit.box(snow, '#fbfdff', 0.71, 0.03, 0.31, s * 0.6, deck + 0.215, -0.27); kit.box(snow, '#fbfdff', 0.035, 0.022, 0.5, s * 0.955, deck + 0.135, 0.12); for (const [x, w] of [[0.38, 0.2], [0.85, 0.22]]) kit.box(snow, '#fbfdff', w, 0.022, 0.035, s * x, deck + 0.105, 0.44); for (const z of [-0.37, 0.4]) kit.ball(snow, '#fbfdff', 0.088, s * 0.92, deck + (z < 0 ? 0.34 : 0.31), z, 0.055); kit.box(snow, '#fbfdff', 0.6, 0.008, 0.52, s * 0.62, deck, 0.13) } { const c = kit.cone(snow, '#fbfdff', 0.5, 0.12, 0, deck + 0.285, -0.06, 4); c.rotation.y = Math.PI / 4 } kit.ball(snow, '#fbfdff', 0.09, 0, deck + 0.56, -0.06, 0.055)
  const flakes = Array.from({ length: 6 }, (_, n) => { const f = faint(kit.live(g)); for (let i = 0; i < 16; i++) kit.ball(f, kit.lit('#ffffff'), 0.013 + 0.008 * dice(i, n), (dice(i, n + 1) - 0.5) * 2.5, (dice(i, n + 9) - 0.5) * 0.3, -0.5 + dice(i, n + 20) * 1.8); return f })
  const floes = Array.from({ length: 9 }, (_, i) => { const f = kit.live(g), r = 0.1 + 0.07 * dice(i, 4); kit.area(f, '#eef7fb', Array.from({ length: 7 }, (_, k): P2 => { const a = (k / 7) * TAU, q = r * (0.8 + 0.4 * dice(k, i)); return [Math.sin(a) * q, Math.cos(a) * q] }), { y: -0.01, h: 0.035, soft: false }); return { f, x: [-1.15, -0.72, -0.12, 0.16, 0.62, 1.12, -0.45, 0.42, 0.95][i], z: [0.78, 1.12, 0.78, 1.1, 1.18, 0.82, 1.38, 1.4, 1.36][i], side: i % 2 ? 1 : -1 } })
  const puffs = Array.from({ length: 10 }, (_, i) => { const p = faint(kit.live(g)); kit.ball(p, '#f4f6f6', 0.06); return { p, s: i % 2 ? 1 : -1, k: i / 10 } })
  const folk = Array.from({ length: 6 }, (_, i) => { const s = i < 3 ? -1 : 1, k = i % 3, b = bather(kit, g, i), rail = kit.live(g, s * 0.36 + s * (k === 0 ? 0 : k === 1 ? 0.085 : 0.5), deck + 0.112, 0.452); kit.box(rail, b.color, 0.07, 0.012, 0.03); kit.box(rail, b.color, 0.07, 0.08, 0.008, 0, -0.075, 0.014); return { ...b, rail, s, k, door: [s * 0.6, -0.1] as P2, edge: [s * (0.54 + 0.07 * k), 0.42] as P2, sea: [s * (0.34 + 0.3 * k), 0.88 + 0.16 * (k % 2)] as P2 } })
  // One dip: out of the door, into the water, around a bit, and home. In winter everything goes faster.
  const DIPS = [[1.0, 2.1, 7.0], [10.0, 10.9, 12.9]], SPL = DIPS.flatMap(([, jump], n) => folk.map(({ sea, k, s }) => ({ at: jump + 0.62 + k * 0.28 + (s > 0 ? 0.14 : 0), sea, n })))
  act('bathhouse', g, {
    seconds: 15.5,
    cues: [...SPL.map(({ at, sea }): Cue => [at, () => { sound.hiss({ from: 1500, to: 300, dur: 0.35, vol: 0.13 }); sparks.burst(out(sea[0], 0.05, sea[1]), { n: 12, colors: ['#e6f6fa', '#a9dcea'], up: 1.1, speed: 0.55, size: 0.028 }) }]), [1.2, () => sound.tune('67:.5 69:.5 71:.5 74:1', { bpm: 190, voice: 'wood', vol: 0.12 })], [5.4, () => sound.hiss({ from: 500, to: 900, dur: 2.2, vol: 0.07 })], [6.1, () => sound.tune('84:.5 83:.5 79:.5 76:1', { bpm: 170, voice: 'glass', vol: 0.1 })], [8.6, () => sound.hiss({ from: 3200, to: 1800, dur: 1.4, vol: 0.09 })], [11.8, () => sound.tune('72:.5 76:.5 79:1', { bpm: 240, voice: 'brass', vol: 0.1 })]],
    play(t) {
      const w = hold(t, 5.4, 6.6, 13.1, 14.2); snow.visible = w > 0.01; snow.position.y = -0.045 * (1 - w)
      flakes.forEach((f, i) => { const k = (t * 0.5 + i / 6) % 1; f.visible = t > 5.2 + i * 0.12 && t < 13.4 + i * 0.1; f.position.set(0.08 * Math.sin(t + i) - 0.3 * k, 1.25 - k * 1.2, 0.1 * Math.sin(t * 0.7 + i * 2) - 0.3 * k) })
      floes.forEach(({ f, x, z, side }, i) => { const k = hold(t, 5.6 + i * 0.1, 7.2 + i * 0.1, 13, 14.4 + i * 0.05); f.visible = k > 0.01; f.position.set(x + side * 0.9 * (1 - k), 0.004 * Math.sin(t * 2 + i) - 0.03 * (1 - ramp(k, 0, 0.3)), z); f.rotation.y = i + 0.4 * k + 0.05 * Math.sin(t + i) })
      puffs.forEach(({ p, s, k }) => { const q = (t * 0.55 + k) % 1, on = hold(t, 7.6, 8.4, 14, 14.8); p.visible = on > 0.02; p.position.set(s * 0.72 - 0.3 * q, deck + 0.33 + q * 0.3, -0.32 - 0.3 * q); p.scale.setScalar(Math.max(0.01, on * (0.35 + 1.1 * q) * (1 - ramp(q, 0.7, 1)))) })
      folk.forEach(({ g: b, body, towel, rail, s, k, door, edge, sea }, i) => {
        const n = t < 9 ? 0 : 1, late = k * 0.28 + (s > 0 ? 0.14 : 0), [o, j, h] = DIPS[n].map((v, q) => v + (q === 2 ? late * 0.6 : late)), f = part(t, j, j + 0.62), wet = t > j && t < h + 0.5, fast = n ? 0.7 : 0.8
        b.visible = t > o && t < h + 0.5 + fast; body.visible = wet; towel.visible = !wet; rail.visible = wet; b.scale.setScalar(0.5); b.rotation.set(0, 0, 0)
        if (t < j) { const on = go(b, t, door, edge, o, j - 0.15, deck + 0.004); if (!on && t > j - 0.2) b.rotation.y = 0 }
        else if (f < 1) { b.position.set(lerp(edge[0], sea[0], f), lerp(deck, -0.14, f) + 0.24 * hop(f, 0, 1), lerp(edge[1], sea[1], f)); b.rotation.x = 0.35 * Math.sin(f * 3) }
        else if (t < h) { const a = (t - j) * (n ? 0.4 : 0.8) + i; b.position.set(sea[0] + 0.07 * Math.sin(a), -0.135 + 0.014 * Math.sin(t * 4 + i) + (t > 6.4 && !n ? 0.008 * Math.sin(t * 40) : 0), sea[1] + 0.05 * Math.cos(a)); b.rotation.y = 0.8 * Math.sin(a) }
        else if (t < h + 0.5) { const q = part(t, h, h + 0.5); b.position.set(lerp(sea[0], s * 0.61, Math.min(1, q * 2)), lerp(-0.14, deck, ramp(q, 0.4, 1)), lerp(sea[1], edge[1], q)); b.rotation.y = Math.PI }
        else go(b, t, [s * 0.61, edge[1]], door, h + 0.5, h + 0.5 + fast, deck + 0.004)
      })
    },
    focus: 0.097, look: [0, 0.14, 0.64], walk: [[0, -4, 34]], photo: 11.9,
  })
}

// ---------- a very good cloak ----------
/** Wool from the Middle Ages: cloak, hood with a tail, tunic and long stockings. There is nobody in it that we know. */
function suit(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), wool = '#8a7a68', dark = '#6d5f50', hose = '#b29a78'; for (const s of [-1, 1]) { kit.rod(g, hose, [s * 0.042, 0.02, 0], [s * 0.042, 0.17, 0], 0.026); kit.ball(g, '#4a382a', 0.036, s * 0.042, 0.015, 0.02, 0.018, 0.055) } kit.lathe(g, '#a08a6c', [[0, 0.11], [0.1, 0.11], [0.085, 0.24], [0.07, 0.34], [0, 0.36]], 0, 0, 0, 12); kit.disk(g, '#4a382a', 0.09, 0.016, 0, 0.215, 0, 0.09, 14)
  // The cloak hangs open in front.
  const cape = kit.mesh(g, new T.CylinderGeometry(0.075, 0.155, 0.3, 14, 1, true, 0.55, TAU - 1.1), wool, 0, 0.21, 0); (cape.material as T.Material).side = T.DoubleSide; const folds = kit.mesh(g, new T.CylinderGeometry(0.078, 0.158, 0.3, 14, 1, true, 0.55, 0.16), dark, 0, 0.21, 0.001); (folds.material as T.Material).side = T.DoubleSide
  const hood = kit.live(g, 0, 0.36, 0); kit.lathe(hood, dark, [[0.15, -0.075], [0.11, -0.02], [0.07, 0.02]], 0, 0, 0, 14); kit.ball(hood, dark, 0.1, 0, 0.085, -0.012, 0.105, 0.1); kit.ball(hood, '#241f1c', 0.068, 0, 0.08, 0.045, 0.078, 0.052); kit.tube(hood, dark, [[0, 0.16, -0.07], [0.02, 0.17, -0.13], [0.05, 0.09, -0.15], [0.06, -0.06, -0.15]], 0.016); return { g, hood }
}
function cloak({ kit, root, sound, act }: Stage) {
  const g = kit.live(root, FORT[0] + 1.24, G + ALOFT, FORT[1] + 0.12), W = 1.36, D = 0.52, { front, top } = opened(kit, g, W, D, 0.34, { roof: SLATE, n: 6 })
  kit.box(g, '#5d4a42', W - 0.04, 0.3, 0.012, 0, 0.012, -D / 2 + 0.022); kit.box(g, '#8a6f58', W - 0.03, 0.006, D - 0.03, 0, 0.012, 0)
  // The bog, painted on the wall behind him.
  for (let i = 0; i < 9; i++) { const x = -0.5 + i * 0.125; kit.cone(g, ['#3f4f44', '#4a5a4c'][i % 2], 0.045, 0.15 + 0.05 * dice(i, 1), x, 0.09, -D / 2 + 0.035, 4).scale.z = 0.1 } kit.box(g, '#6f6a52', 1.12, 0.06, 0.01, 0, 0.05, -D / 2 + 0.036)
  kit.disk(g, '#3f3632', 0.19, 0.035, 0, 0.015, -0.05, 0.18, 24); const him = suit(kit, g); him.g.position.set(0, 0.05, -0.05); him.g.scale.setScalar(0.56); const glow = kit.halo(g, '#ffd8a0', 0.7, 0, 0.2, -0.05, { strength: 0.5, always: true })
  // Two who have come in out of the wind.
  const guests = [['#e9b63e', '#c9a25a'], ['#3f7fa8', '#2f2a2a']].map(([c, h], i) => { const q = cast({ kit }, g, c, { hair: h, trousers: ['#3a4660', '#5a5148'][i] }, 0.42); for (let k = 0; k < 5; k++) kit.rod(q.g, h, [(k - 2) * 0.03, 0.52, -0.02], [(k - 2) * 0.045 - 0.06, 0.6 + 0.02 * (k % 2), -0.05], 0.012); kit.disk(q.g, i ? '#f2efe6' : '#c8503c', 0.085, 0.05, 0, 0.325, 0.004, 0.078, 12); return q })
  const chest = kit.live(g, 0.27, 0.02, 0.02); kit.box(chest, '#7a5434', 0.17, 0.08, 0.11); kit.box(chest, '#4a3a30', 0.02, 0.082, 0.112); kit.box(chest, '#7a5434', 0.17, 0.02, 0.11, 0, 0.12, -0.05).rotation.x = -0.9; for (let i = 0; i < 9; i++) kit.disk(chest, '#e4b34a', 0.022, 0.01, (dice(i, 1) - 0.5) * 0.12, 0.08 + 0.008 * (i % 3), (dice(i, 2) - 0.5) * 0.06, 0.022, 10); const tax = kit.live(chest, 0, 0.17, 0.02); kit.sign(tax, 'TAX', 0.08, 0, 0, 0, { bg: '#fff6df', ink: '#7a2f22' })
  const book = kit.live(g, 0.26, 0.02, 0.0); kit.rod(book, '#8a6a4c', [0.05, 0, -0.03], [0.05, 0.3, -0.03], 0.009); kit.box(book, '#e4b34a', 0.014, 0.1, 0.014, 0.05, 0.27, -0.03); kit.box(book, '#e4b34a', 0.065, 0.014, 0.014, 0.05, 0.325, -0.03); kit.box(book, '#7a4a34', 0.02, 0.14, 0.02, -0.05, 0, 0.02); const b = kit.box(book, '#a8303a', 0.12, 0.03, 0.09, -0.05, 0.14, 0.02); b.rotation.x = 0.5; const p = kit.box(book, '#fbf6e6', 0.11, 0.012, 0.08, -0.05, 0.165, 0.028); p.rotation.x = 0.5
  const thought = guests.map((_, i) => { const o = kit.live(g, i ? -0.42 : -0.28, 0.33, i ? 0.02 : 0.16); kit.sign(o, '?', 0.1, 0, 0, 0, { bg: '#ffffff', ink: '#5a4a3c' }); return o })
  const pose = (t: number) => {
    const live = t > 0, open = live ? hold(t, 0.5, 1.4, 15.2, 16.1) : 0; top.position.y = 0.34 + 0.75 * open; top.position.z = -0.5 * open; show(top, 1 - ramp(open, 0.45, 0.95)); front.position.y = -0.36 * open; front.visible = open < 0.97; glow.visible = open > 0.3
    him.g.visible = open > 0.02 || !live; chest.scale.setScalar(Math.max(0.01, live ? pop(part(t, 4.5, 5)) * (1 - ramp(t, 7.0, 7.3)) : 0)); chest.visible = chest.scale.x > 0.02; book.scale.setScalar(Math.max(0.01, live ? pop(part(t, 8.6, 9.1)) * (1 - ramp(t, 11.1, 11.4)) : 0)); book.visible = book.scale.x > 0.02
    // They guess. He waits until they look at each other.
    const paths: Key[][] = [[[1.2, -0.62, 0.42], [2.7, -0.28, 0.16], [12.6, -0.28, 0.16], [14.4, -0.62, 0.46], [99, -0.62, 0.46]], [[1.5, -0.62, 0.46], [3.1, -0.42, 0.02], [12.9, -0.42, 0.02], [14.8, -0.62, 0.46], [99, -0.62, 0.46]]]
    guests.forEach((q, i) => { const w = stroll(q.g, t, paths[i], i ? 1.5 : 2.2, 11), chat = Math.max(hold(t, 5.6, 5.8, 6.8, 7), hold(t, 9.7, 9.9, 10.9, 11.1)); show(q.g, live ? hold(t, 1.2 + i * 0.3, 1.5 + i * 0.3, 14.2 + i * 0.3, 14.5 + i * 0.3) : 0, 0.42); swing(q.arms, t, w); if (!w) q.g.rotation.y = lerp(q.g.rotation.y, i ? 0.8 : -2.4, chat); const idea = i ? hold(t, 8.2, 8.4, 9.3, 9.6) : hold(t, 4.1, 4.3, 5.2, 5.5); q.arms[1].rotation.x -= 2.6 * idea; const dunno = hold(t, 11.7, 11.9, 12.4, 12.6); q.arms.forEach((m, k) => { m.rotation.z = (k ? 1 : -1) * 1.0 * dunno; m.rotation.x -= 0.5 * dunno }); if (t < 2.6) q.arms.forEach((m) => (m.rotation.x = -1.1)); show(thought[i], Math.max(0, hold(t, 3.2 + i * 0.2, 3.5 + i * 0.2, i ? 7.9 : 3.9, i ? 8.1 : 4.1))) })
    const no = Math.max(hold(t, 5.8, 5.9, 6.6, 6.8), hold(t, 9.9, 10, 10.7, 10.9)); him.hood.rotation.y = 0.45 * no * Math.sin(t * 9) - 0.75 * hold(t, 13.0, 13.4, 14.8, 15.1); him.hood.rotation.x = 0.35 * hold(t, 13.8, 14.0, 14.3, 14.5)
  }
  act('bocksten', g, {
    seconds: 16.4, solo: true,
    cues: [[0.6, () => sound.note(43, { voice: 'organ', dur: 1.6, vol: 0.07 })], [3.3, () => sound.tune('62:.5 65:.5', { bpm: 130, voice: 'wood', vol: 0.09 })], [4.5, () => sound.tune('74:.25 77:.25 81:.5', { bpm: 170, voice: 'glass', vol: 0.09 })], [6.0, () => sound.tune('57:.5 56:.75', { bpm: 130, voice: 'wood', vol: 0.09 })], [8.6, () => sound.tune('62:.5 67:.5 69:1', { bpm: 150, voice: 'organ', vol: 0.07 })], [10.1, () => sound.tune('57:.5 56:.75', { bpm: 130, voice: 'wood', vol: 0.09 })], [11.8, () => sound.tune('64:.5 62:1', { bpm: 120, voice: 'wood', vol: 0.08 })], [13.9, () => sound.tune('55:1 62:1 67:2', { bpm: 110, voice: 'glass', vol: 0.09 })]],
    play: pose, focus: 0.066, look: [0, 0.1, 0.1], walk: [[0, 0, 24, 1]], photo: 10.3,
  })
  pose(0)
}

// ---------- surfers in the car park ----------
function waiting({ kit, root, sound, sparks, act }: Stage, ground: Ground) {
  const X = SURF[0], Z = SURF[1] - 1.45, Y = ground(X, Z), g = kit.live(root, X, Y, Z), lie = (x: number, z: number) => Math.max(0, ground(X + x, Z + z)) - Y
  kit.box(g, '#a9a59d', 2.5, 0.03, 0.6, 0.02, -0.012, -0.2); for (let i = 0; i < 6; i++) kit.box(g, '#f7f4ec', 0.012, 0.032, 0.34, -1 + i * 0.41, -0.012, -0.22)
  for (const [x, c, i] of [[-0.8, '#ef7f5a', 0], [0.02, '#58b7c4', 1], [0.84, '#f2c230', 2]] as const) { const v = van(kit, g, c, i); v.position.set(x, 0.018, -0.24); v.rotation.y = -Math.PI / 2; v.scale.setScalar(1.12); v.name = 'parked' }
  // The windsock: everybody's favourite programme.
  const pole = kit.group(g, 1.35, 0, 0.12); kit.rod(pole, WHITE, [0, 0, 0], [0, 0.85, 0], 0.013); const sock: T.Object3D[] = []; { let p: T.Object3D = pole; for (let i = 0; i < 4; i++) { const q = kit.live(p, i ? 0.1 : 0, i ? 0 : 0.83, 0), c = kit.mesh(q, new T.CylinderGeometry(0.058 - i * 0.011, 0.069 - i * 0.011, 0.1, 12, 1, true).rotateZ(-Math.PI / 2).translate(0.05, 0, 0), i % 2 ? '#fbfaf5' : '#f0612c'); (c.material as T.Material).side = T.DoubleSide; sock.push(q); p = q } }
  const COAT = ['#e07a3a', '#2f8f8a', '#c8503c', '#4f7d62'], surfers = COAT.map((c, i) => { const q = cast({ kit }, g, c, { hair: ['#e2c069', '#5a3f2a', '#e2c069', '#2f2a2a'][i], trousers: '#2c2f3a' }, 0.46), chair = kit.group(g, [-1.02, -0.52, 0.32, 0.84][i], 0.02, 0.24); for (const s of [-1, 1]) kit.rod(chair, '#8d959c', [s * 0.055, -0.01, 0.05], [s * 0.055, 0.17, -0.07], 0.006); kit.box(chair, ['#f2c230', '#3f7fa8', '#f8f5ea', '#e0503f'][i], 0.11, 0.012, 0.09, 0, 0.055, 0); const b = kit.box(chair, ['#f2c230', '#3f7fa8', '#f8f5ea', '#e0503f'][i], 0.11, 0.1, 0.012, 0, 0.065, -0.05); b.rotation.x = -0.35; return { ...q, chair } })
  const guitar = kit.live(surfers[1].g, 0.02, 0.22, 0.12); kit.ball(guitar, '#c98a4a', 0.07, -0.05, 0, 0, 0.055, 0.025); kit.ball(guitar, '#4a3020', 0.02, -0.04, 0, 0.022, 0.02, 0.006); kit.rod(guitar, '#6b4a34', [0, 0.01, 0], [0.19, 0.06, 0], 0.011)
  const rigs = ([['#f05a4a', '#ffe14a'], ['#3fb0c8', '#fbfaf5'], ['#f2a02e', '#6f5ac0']] as const).map(([a, b], i) => { const r = rig(kit, g, a, b), who = cast({ kit }, r.g, COAT[i], { hair: ['#e2c069', '#5a3f2a', '#e2c069'][i], trousers: '#2c2f3a' }, 0.42); who.g.position.set(-0.1, 0.02, 0.09); who.g.rotation.y = 2.5; reach(who.arms, 1); return { ...r, who } })
  // People who like good weather.
  const lazy = Array.from({ length: 4 }, (_, i) => { const d = swimmer(kit, g, i * 2 + 1, 0.42), towel = kit.live(g), sun = kit.live(g); kit.box(towel, ['#e0503f', '#3f9fd0', '#f2c230', '#4fae7a'][i], 0.34, 0.01, 0.16); d.rotation.order = 'YXZ'; kit.rod(sun, '#e8e2d4', [0, 0, 0], [0, 0.4, 0], 0.01); for (let k = 0; k < 8; k++) { const m = kit.mesh(sun, new T.ConeGeometry(0.2, 0.1, 1, 1, true, (k / 8) * TAU, TAU / 8), k % 2 ? '#fbf8f0' : ['#e0503f', '#3f9fd0', '#f2c230', '#4fae7a'][i], 0, 0.39, 0); (m.material as T.Material).side = T.DoubleSide } return { d, towel, sun, x: [-1.2, -0.45, 0.4, 1.1][i], z: 0.62 + 0.03 * (i % 2) } })
  const crests = Array.from({ length: 6 }, (_, i) => { const q = kit.live(g); kit.tube(q, '#f4fbfb', [[-0.42, 0, 0], [-0.2, 0.02, 0.03], [0.05, 0.03, 0], [0.42, 0, 0.03]], 0.03); kit.tube(q, '#8fc4c8', [[-0.38, 0.0, 0.07], [0, 0.03, 0.08], [0.38, 0, 0.08]], 0.045); return { q, i } })
  const ON = 5.0, OFF = 13.0, pose = (t: number, w = 0) => {
    const live = t > 0, blow = live ? (t < 1.2 ? 1 - ramp(t, 0.1, 1) : hold(t, ON - 0.4, ON + 0.7, OFF, OFF + 0.8) + ramp(t, 15.4, 16)) : 1, clock = t || w; busy.surf = live ? 1 - Math.min(1, blow) : 0
    sock.forEach((q, i) => { q.rotation.z = lerp(i ? -0.02 : -1.5, i ? 0.03 * Math.sin(clock * 14 - i) : 0.05 * Math.sin(clock * 9), Math.min(1, blow)) + (t > 3.6 && t < ON - 0.4 ? 0.3 * Math.abs(Math.sin(t * 5)) * (i ? 0.3 : 1) : 0); q.rotation.y = i ? 0 : 0.95 })
    surfers.forEach(({ g: q, arms }, i) => {
      const seat: P2 = [[-1.02, -0.52, 0.32, 0.84][i], 0.25], sea: P2 = [[-0.75, 0.05, 0.75, 1.1][i], i < 3 ? 1.5 : 0.95], up = ON + 0.35 + i * 0.12, keys: Key[] = i < 3 ? [[up + 0.5, seat[0], seat[1] + 0.05, 0.02], [up + 1.6, sea[0], sea[1], lie(sea[0], sea[1])], [OFF + 0.6, sea[0], sea[1], lie(sea[0], sea[1])], [OFF + 2.2, seat[0], seat[1] + 0.05, 0.02], [99, seat[0], seat[1] + 0.05, 0.02]] : [[up + 0.5, seat[0], seat[1] + 0.05, 0.02], [up + 1.4, sea[0], sea[1], lie(sea[0], sea[1])], [OFF + 0.8, sea[0], sea[1], lie(sea[0], sea[1])], [OFF + 2.0, seat[0], seat[1] + 0.05, 0.02], [99, seat[0], seat[1] + 0.05, 0.02]]
      const sits = !live || t < up || t > OFF + 2.25, on = !sits && stroll(q, t, keys, 0, 16); swing(arms, t, on, 16); if (sits) { q.position.set(seat[0], 0.0 - 0.03, seat[1] - 0.02); q.rotation.set(-0.16, 0, 0); if (i === 0) q.rotation.z = 0.12 * Math.sin(clock * 0.8); arms.forEach((m) => (m.rotation.x = -0.75)); if (i === 1) arms[1].rotation.x = -0.9 + 0.25 * Math.sin(clock * 8); if (i === 3 && live) arms[0].rotation.x = -0.75 - 1.9 * hold(t, 3.7, 3.9, 4.9, 5.2) } else { q.rotation.x = on && t > OFF ? 0.28 : 0; const joy = hop(t, up, up + 0.45); q.position.y += 0.2 * joy; if (t < up + 0.5) { q.rotation.y = 0; arms.forEach((m) => (m.rotation.x = -2.7)) } if (i === 3 && !on && t < OFF) { q.position.y += 0.05 * Math.abs(Math.sin(t * 8)); arms.forEach((m, k) => (m.rotation.x = -2.5 + 0.4 * Math.sin(t * 10 + k * 2))) } }
      q.visible = i > 2 || sits || t < up + 1.55 || t > OFF + 0.6
    })
    guitar.visible = !live || t < ON + 0.3 || t > OFF + 2.25
    // Back and forth over the bay, and over the waves.
    rigs.forEach(({ g: r, sail }, i) => { const a = ON + 1.85 + i * 0.12, on = live && t > a - 0.1 && t < OFF + 0.65; if (!on) { r.visible = !live || t < a - 0.1 || t > OFF + 1; r.scale.setScalar(1); r.position.set(-0.78 + i * 0.68, 0.03, 0.44); r.position.y = lie(r.position.x, 0.44) + 0.014; r.rotation.set(0, 0.25, 0); sail.rotation.set(-1.45, 0, 0); rigs[i].who.g.visible = false; return } r.visible = true; rigs[i].who.g.visible = true; const u = (t - a) * (0.78 + 0.08 * i), calm = ramp(t, OFF - 0.2, OFF + 0.6), x = [-0.75, 0.05, 0.75][i] * (1 - ramp(u, 0, 0.6)) + ramp(u, 0, 0.6) * (1 - calm) * 1.15 * Math.sin(u + i * 2.1) + calm * [-0.75, 0.05, 0.75][i], v = Math.cos(u + i * 2.1), leap = Math.max(0, Math.sin(u * 2.6 + i * 1.7)) ** 4 * (1 - calm); r.position.set(x, -Y + 0.02 + 0.26 * leap, 1.32 + 0.3 * i + 0.1 * Math.sin(u * 2)); r.rotation.set(0, v > 0 ? 0 : Math.PI, 0.5 * leap); sail.rotation.set((v > 0 ? -1 : 1) * 0.35 * (1 - calm) - 1.2 * calm, 0, 0); r.scale.setScalar(1.12) })
    lazy.forEach(({ d, towel, sun, x, z }, i) => { const a = hold(t, 1.0 + i * 0.15, 1.5 + i * 0.15, 90, 91), f = ON + 0.2 + i * 0.12, y = lie(x, z); show(towel, live && t < f + 0.4 ? a : 0); towel.position.set(x, y + 0.006, z); show(sun, live && t < f + 1.3 ? pop(part(t, 1.2 + i * 0.15, 1.7 + i * 0.15)) : 0); const k = part(t, f, f + 1.3); sun.position.set(x + 0.15 - 1.8 * k * k, y + 1.1 * Math.sin(k * 2.4) * (k > 0 ? 1 : 0), z - 0.1 - 1.3 * k * k); sun.rotation.set(-3 * k, 0, 5 * k); show(d, live && t < f + 1.5 ? a : 0, 0.42); if (t < f) { d.position.set(x + 0.12, y + 0.035, z); d.rotation.set(-Math.PI / 2, Math.PI / 2, 0) } else { d.rotation.set(0, 0, 0); stroll(d, t, [[f, x, z, y], [f + 1.5, x - 1.1, 0.42, 0.01], [99, x - 1.1, 0.42, 0.01]], 0, 18) } })
    crests.forEach(({ q, i }) => { const k = (t * 0.55 + i / 6) % 1; q.visible = live && t > ON && t < OFF + 0.9; show(q, q.visible ? Math.min(1, blow) * Math.min(1, k * 4) * (1 - ramp(k, 0.8, 1)) : 0); q.position.set([-0.9, 0.5, -0.1, 1, -0.5, 0.8][i], -Y + 0.012, 2.4 - 1.2 * k) })
  }
  const eye = kit.live(g, 0.05, -0.05, 0.82); act('surf', g, {
    seconds: 16.2,
    cues: [[0.9, () => sound.tune('55:1 59:1 62:1 59:1 55:2', { bpm: 150, voice: 'bell', vol: 0.12 })], [3.8, () => sound.note(76, { voice: 'glass', dur: 0.4, vol: 0.1 })], [ON - 0.2, () => sound.hiss({ from: 300, to: 1300, dur: 2.4, vol: 0.2 })], [ON + 0.5, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 220, voice: 'brass', vol: 0.14 })], ...[7.4, 9.2, 11].map((q): Cue => [q, () => { sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 240, voice: 'bell', vol: 0.13 }); sparks.burst(g.localToWorld(V(q % 2 ? 0.6 : -0.6, -Y + 0.05, 1.8)), { n: 18, colors: ['#ffffff', '#cfeaf0'], up: 0.8, speed: 0.7, size: 0.022 }) }]), [9.0, () => sound.hiss({ from: 900, to: 500, dur: 3, vol: 0.12 })], [OFF + 0.2, () => sound.glide(420, 180, { dur: 1.1, vol: 0.1, type: 'triangle' })], [OFF + 2.4, () => sound.tune('55:1 59:2', { bpm: 110, voice: 'bell', vol: 0.1 })]],
    play: (t) => pose(t), idle: (t) => pose(0, t), focus: 0.14, look: eye, walk: [[0, 0, 40, 1]], photo: 8.6,
  })
  pose(0)
}

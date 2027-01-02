// The sights in the east and the south: the stairs, the church without a cut brick, the hill of holes and the end of the line.
import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2, P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { metrocar } from '../models'
import { ground, ways } from './ground'
import { WHITE, flats, leafy, lump } from './models'
import { at, here, spot } from './sights'

type Stage = World3D
export function sights2(s: Stage) { elms(s); bricks(s); holes(s); line(s) }

/** Almhöjden: somebody walks up, and it gets easier. */
function elms({ kit, root, sound, act }: Stage) {
  const X = 5.75, Z = 5.75, g = kit.live(root, X, 0, Z), top = ground(X, Z) + 0.015, N = 16, FAR = 1.02, NEAR = 0.3; g.rotation.y = 2.25 // the stairs come up from the lawn in the north-east
  const y0 = ground(X + Math.sin(2.25) * FAR, Z + Math.cos(2.25) * FAR), rise = Array.from({ length: N }, (_, i) => 1 - 0.78 * (i / (N - 1))), all = rise.reduce((a, b) => a + b, 0); let y = y0
  const steps = rise.map((r, i): [number, number] => { y += (r / all) * (top - y0); const z = lerp(FAR, NEAR, (i + 0.5) / N); kit.box(g, i % 2 ? '#d2ccbe' : '#c6bfb0', 0.3, y - y0 + 0.14, (FAR - NEAR) / N + 0.004, 0, y0 - 0.14, z); return [z, y] }); for (const s of [-1, 1]) for (const [z, h] of steps) kit.box(g, '#a9a294', 0.03, h - y0 + 0.17, (FAR - NEAR) / N + 0.004, s * 0.165, y0 - 0.14, z)
  const wall = '#b9b2a2', W = 0.3; for (const [w, d, x, z] of [[0.6, 0.035, 0, -W], [0.035, 0.6, -W, 0], [0.035, 0.6, W, 0], [0.18, 0.035, -0.21, W], [0.18, 0.035, 0.21, W]]) kit.box(g, wall, w, 0.085, d, x, top - 0.03, z); kit.box(g, '#a9b88a', 0.56, 0.02, 0.56, 0, top - 0.014, 0)
  const crowns: T.Object3D[] = []; ([[-0.2, -0.2], [0, -0.21], [0.2, -0.2], [-0.21, 0], [0.21, 0], [-0.2, 0.19], [0.2, 0.19]] as P2[]).forEach(([x, z], i) => { kit.disk(g, '#6b5646', 0.016, 0.34, x, top - 0.02, z, 0.011, 5); const c = kit.live(g, x, top + 0.3, z); lump(kit, c, ['#7fa854', '#8ab55e', '#76a04e'][i % 3], 0.13, 0, 0.09, 0, 0.15); lump(kit, c, '#8ab55e', 0.09, 0.06, 0, 0.04); crowns.push(c) })
  const her = actor(kit, g, '#3f4656', { skirt: '#3f4656', hair: '#b9b4ab', size: 0.5 }); kit.rod(her.R, '#5a8a4a', [0.02, -0.17, 0.01], [0.02, -0.1, 0.07], 0.007); kit.ball(her.R, '#f6f2ea', 0.024, 0.02, -0.09, 0.08)
  const leaves = Array.from({ length: 5 }, () => { const o = kit.live(g); kit.box(o, '#b9c46a', 0.022, 0.004, 0.014); return o })
  // One step after the other. The first take a second, the last a good deal less.
  const when: number[] = []; let clock = 1.4; for (let i = 0; i < N; i++) { when.push(clock); clock += lerp(0.78, 0.3, i / (N - 1)) } const arrived = clock
  const NOTES = [48, 50, 53, 55, 57, 60, 62, 65, 67, 69, 72, 74, 77, 79, 81, 84]
  const pose = (t: number) => {
    crowns.forEach((c, i) => { c.rotation.z = 0.05 * Math.sin(t * 1.1 + i * 0.8); c.rotation.x = 0.04 * Math.sin(t * 0.9 + i) })
    her.seen(here(t, 0.4, 18.6)); let i = -1; while (i + 1 < N && t >= when[i + 1]) i++
    const k = i < 0 ? ramp(t, 0.6, 1.4) : ramp(t, when[i], (when[i + 1] ?? arrived)), [z1, h1] = i < 0 ? [FAR + 0.14, y0] : i === 0 ? [FAR + 0.05, y0] : steps[i - 1], [z2, h2] = i < 0 ? [FAR + 0.05, y0] : steps[i]
    if (t < arrived) { her.at(0, lerp(h1, h2, ramp(k, 0, 0.55)) + 0.008 * Math.sin(k * Math.PI), lerp(z1, z2, k), Math.PI); her.d.rotation.x = lerp(0.2, 0, part(i, 2, N - 3)) } else { const w = ramp(t, arrived, arrived + 1.2); her.at(lerp(0, -0.13, w), lerp(top, top, w), lerp(NEAR, 0.1, w), lerp(Math.PI, 0.5, ramp(t, arrived + 1, arrived + 2))); her.d.rotation.x = 0 }
    her.arms(0.15, 1 + 0.2 * Math.sin(t))
    leaves.forEach((o, n) => { const q = part(t, 10 + n * 0.8, 14 + n * 0.8); o.visible = q > 0 && q < 1; o.position.set([-0.2, 0.05, 0.2, -0.05, 0.15][n] + 0.06 * Math.sin(q * 9 + n), lerp(top + 0.4, top + 0.01, q), [-0.05, 0.15, 0.05, -0.15, 0.2][n] + 0.1 * q); o.rotation.set(q * 5, n, q * 7) })
  }
  act('elmhill', g, {
    seconds: 19, solo: true,
    cues: [...when.map((t, i) => cue(t, () => sound.note(NOTES[i], { voice: 'organ', dur: 0.9, vol: 0.045 }))), cue(arrived + 0.4, () => { for (const n of [60, 67, 76]) sound.note(n, { voice: 'organ', dur: 3.5, vol: 0.035 }) }), cue(12, () => sound.hiss({ from: 500, to: 900, dur: 4, vol: 0.02 }))],
    play: pose, focus: 0.085, look: [0, 0.78, 0.35], walk: [[0, 158, 22], [11, 166, 24], [19, 166, 32, 1.15]], photo: 9,
  })
  pose(0)
}

/** St Mark's Church. A bricklayer lifts his hammer, and somebody in a dark coat says no. */
function bricks({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, 11.3, -5.8, 0.35), dark = '#6e4438', BRICKS = ['#7d4a3c', '#6b4034', '#8a5444', '#744839'], MORTAR = '#a89c90'
  const block = (x: number, z: number, w: number, d: number, h: number) => { kit.box(g, dark, w, h, d, x, 0, z); for (let k = 0; k < Math.floor(h / 0.06); k++) kit.box(g, MORTAR, w + 0.008, 0.008, d + 0.008, x, 0.05 + k * 0.06, z); kit.box(g, '#4f4a48', w + 0.03, 0.02, d + 0.03, x, h, z) }
  block(0.05, -0.55, 1.3, 0.5, 0.48); block(-0.62, -0.1, 0.34, 0.7, 0.28); for (let i = 0; i < 4; i++) { const m = kit.cut(g, '#5a5450', [[-0.17, 0], [0.17, 0], [0.12, 0.05], [-0.12, 0.05]], 0.5, -0.43 + i * 0.32, 0.48, -0.55); void m } for (const x of [-0.25, 0.1, 0.45]) { kit.box(g, '#2f3a40', 0.1, 0.17, 0.02, x, 0.14, -0.3); kit.box(g, kit.window, 0.085, 0.155, 0.026, x, 0.147, -0.3) } kit.box(g, '#3a2a24', 0.12, 0.2, 0.02, -0.62, 0, 0.255)
  for (const [x, z, h] of [[-0.95, 0.3, 0.62], [-0.86, -0.5, 0.7], [0.88, -0.2, 0.64], [0.8, 0.5, 0.5], [0.35, -0.95, 0.66], [-0.3, -0.98, 0.6]]) { const b = kit.group(g, x, 0, z); b.scale.setScalar(h); kit.disk(b, '#f2efe6', 0.03, 0.66, 0, 0, 0, 0.018, 6); for (let k = 0; k < 4; k++) kit.box(b, '#3a3a3a', 0.05, 0.012, 0.03, 0, 0.12 + k * 0.13, 0.012); lump(kit, b, '#a5cc6a', 0.19, 0, 0.78, 0, 0.26, 0.19); lump(kit, b, '#98c25e', 0.13, 0.08, 0.58, 0.04, 0.16) }
  kit.box(g, '#c2b8a6', 1.2, 0.012, 0.62, 0.15, 0, 0.35)
  // The wall, with whatever room there is between the bricks.
  const ROWS = [[0.15, 0.15, 0.15, 0.15], [0.075, 0.15, 0.15, 0.15], [0.15, 0.15, 0.15, 0.15], [0.075, 0.15, 0.15, 0.15], [0.15, 0.15, 0.15, 0.15]], LONG = 0.8, wall: { x: number; y: number; w: number }[] = []
  ROWS.forEach((row, r) => { const n = 4, spare = LONG - 4 * 0.15 - 0.02; let x = -LONG / 2 + 0.01 + (r % 2 ? 0.045 : 0); const gaps = Array.from({ length: n }, (_, i) => 0.3 + dice(r * 5 + i, 8)), sum = gaps.reduce((a, b) => a + b, 0), room = spare - (r % 2 ? 0.045 : 0); for (let i = 0; i < n; i++) { wall.push({ x: x + 0.075, y: 0.02 + r * 0.082, w: 0.15 }); x += 0.15 + (gaps[i] / sum) * room } })
  const site = kit.live(g, 0.14, 0.012, 0.16), body = wall.map((_, i) => { const o = kit.live(site); kit.box(o, BRICKS[i % 4], 0.15, 0.064, 0.09); return o }), grout = ROWS.map((_, r) => { const o = kit.live(site, 0, 0.005 + r * 0.082, 0); kit.box(o, MORTAR, LONG, 0.083, 0.078); return o })
  const mason = actor(kit, g, '#4a6f9a', { hat: '#d9d2c0', trousers: '#6a6458', size: 0.6 }), axe = kit.live(mason.R, 0.02, -0.18, 0); kit.rod(axe, '#b98a55', [0, 0, 0], [0, 0, 0.17], 0.01); kit.box(axe, '#5a5f68', 0.02, 0.07, 0.05, 0, -0.035, 0.17)
  const old = actor(kit, g, '#26272c', { hat: '#26272c', hair: '#b9b4ab', trousers: '#26272c', size: 0.62 }); kit.lathe(old.d, '#26272c', [[0.12, 0], [0.1, 0.16], [0.08, 0.24]], 0, 0.08, 0, 10)
  const one = kit.live(g); kit.box(one, BRICKS[2], 0.15, 0.064, 0.09)
  const no = [3, 5.9], lay = (i: number) => (i < 9 ? 0.6 + i * 0.16 : i === 9 ? 4.3 : 5 + 0.3 + (i - 10) * 0.28 + (i > 12 ? 1.1 : 0))
  act('markus', g, {
    seconds: 13,
    cues: [...wall.map((_, i) => cue(lay(i) + 0.25, () => sound.note(43 + (i % 3) * 2, { voice: 'wood', dur: 0.09, vol: 0.17 }))), ...no.map((t) => cue(t, () => sound.tune('52:.4 48:.9', { bpm: 170, voice: 'brass', vol: 0.09 }))), cue(10.9, () => { sound.tune('60:.5 64:.5 67:1', { bpm: 150, voice: 'organ', vol: 0.07 }); sparks.burst(spot(g, 0.14, 0.6, 0.16), { n: 12, colors: ['#a5cc6a', '#ffe2a8'], up: 0.5 }) })],
    play(t) {
      const live = here(t, 0.1, 12.9); body.forEach((o, i) => { const k = part(t, lay(i), lay(i) + 0.28), w = wall[i]; show(o, k > 0 ? live : 0); o.position.set(w.x, w.y + 0.25 * (1 - k) ** 2, 0) }); grout.forEach((o, r) => { const k = part(t, lay(r * 4), lay(Math.min(19, r * 4 + 3)) + 0.4); o.visible = k > 0.01 && live > 0.02; o.scale.set(Math.max(0.01, live), Math.max(0.01, k * live), Math.max(0.01, live)) })
      mason.seen(here(t, 0.2, 12.8)); const i = Math.max(0, wall.findIndex((_, n) => lay(n) + 0.3 > t)), x = t > 10.6 ? 0.5 : 0.14 + wall[i].x; mason.at(lerp(x, 0.14, 0.35), 0.012, 0.42, lerp(Math.PI, 0.4, ramp(t, 10.6, 11)))
      const chop = Math.max(hold(t, 2.3, 2.7, 3.1, 3.5), hold(t, 5.2, 5.6, 6, 6.4)); mason.arms(t < 10.6 ? 1.2 + 0.25 * Math.sin(t * 8) * (1 - chop) : 2.6 * hold(t, 10.9, 11.2, 12.2, 12.5), t < 10.6 ? lerp(1.1 + 0.25 * Math.cos(t * 8), 2.7, chop) : 2.6 * hold(t, 10.9, 11.2, 12.2, 12.5)); axe.visible = chop > 0.05; show(one, chop > 0.05 ? 1 : 0); one.position.set(mason.d.position.x - 0.02, 0.26, 0.28); one.rotation.y = 0.2; if (chop > 0.3) mason.d.rotation.y = Math.PI + 0.3
      old.seen(here(t, 1.6, 12.8)); old.walk([0.85, 0.5], [0.5, 0.36], ramp(t, 1.8, 2.7)); if (t > 2.7) old.d.rotation.y = lerp(-1.6, 0.3, ramp(t, 10.6, 11)) + 0.35 * Math.sin(t * 11) * Math.max(hold(t, 3, 3.15, 3.7, 3.9), hold(t, 5.9, 6.05, 6.6, 6.8)); old.arms(0.1, 1.55 * Math.max(hold(t, 2.8, 3, 3.9, 4.2), hold(t, 5.7, 5.9, 6.8, 7.1)) + 0.1)
    },
    focus: 0.065, look: [0.14, 0.25, 0.12], walk: [[0, -6, 24]], photo: 6.1,
  })
}

/** Hammarbybacken. Lorries bring Globen's hole, it snows, and two people race down it. */
function holes({ kit, root, sound, sparks, act }: Stage) {
  const X = 7.6, Z = -9.5, DIR = 2.56, g = kit.live(root, X, 0, Z), up = (x: number, z: number) => { const c = Math.cos(DIR), s = Math.sin(DIR); return ground(X + x * c + z * s, Z - x * s + z * c) }; g.rotation.y = DIR // +z is down the slope, to the north-east
  const strip = (p: T.Object3D, c: string, x0: number, x1: number, z0: number, z1: number, off: number) => { const pos: number[] = [], n = 12, m = 4, v = (i: number, j: number): P3 => { const x = lerp(x0, x1, i / m) * (0.75 + 0.35 * (j / n)), z = lerp(z0, z1, j / n); return [x, up(x, z) + off, z] }; for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const [a, b, d, e] = [v(i, j), v(i + 1, j), v(i, j + 1), v(i + 1, j + 1)]; pos.push(...a, ...d, ...b, ...b, ...d, ...e) } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); return kit.mesh(p, q, c) }
  strip(g, '#b4d67e', -0.5, 0.5, 0.05, 1.45, 0.06)
  for (let i = 0; i < 4; i++) { const z = 0.1 + i * 0.42, y = up(0.66, z); kit.rod(g, '#5a5f68', [0.66, y - 0.03, z], [0.66, y + 0.3, z], 0.012); kit.box(g, '#5a5f68', 0.12, 0.014, 0.02, 0.66, y + 0.29, z); if (i) { const b = up(0.66, z - 0.42); for (const s of [-0.05, 0.05]) kit.rod(g, '#3a3e46', [0.66 + s, b + 0.29, z - 0.42], [0.66 + s, y + 0.29, z], 0.004) } } kit.box(g, '#b5523a', 0.16, 0.12, 0.14, 0.8, up(0.8, 1.14) - 0.04, 1.14)
  const snow = kit.live(g); strip(snow, '#f7fafc', -0.5, 0.5, 0.02, 1.5, 0.1)
  const gates = kit.live(g); for (let i = 0; i < 5; i++) for (const s of [-0.22, 0.22]) { const x = s + (i % 2 ? 0.08 : -0.08), z = 0.28 + i * 0.24, y = up(x, z) + 0.05; kit.rod(gates, s < 0 ? '#e0402c' : '#2f6fd0', [x, y, z], [x, y + 0.13, z], 0.007); kit.box(gates, s < 0 ? '#e0402c' : '#2f6fd0', 0.07, 0.045, 0.006, x + 0.035, y + 0.08, z) }
  const trucks = [0, 1].map((i) => { const o = kit.live(g), bed = kit.live(o, -0.14, 0.07, 0); kit.box(o, '#e9a52e', 0.12, 0.15, 0.17, 0.12, 0.04, 0); kit.box(o, '#33405a', 0.06, 0.06, 0.172, 0.155, 0.11, 0); kit.box(o, '#3a3e46', 0.36, 0.03, 0.13, 0, 0.04, 0); for (const x of [-0.12, 0.11]) for (const z of [-0.08, 0.08]) kit.disk(o, '#22202b', 0.04, 0.03, x, 0.04, z - 0.015, 0.04, 10).rotation.x = Math.PI / 2; kit.box(bed, '#c9862a', 0.26, 0.1, 0.17, 0.13, 0, 0); const load = kit.live(bed, 0.13, 0.1, 0); lump(kit, load, '#8a6248', 0.11, 0, 0, 0, 0.06, 0.075); const sign = kit.group(o, 0, 0.3, 0); kit.rod(sign, '#5a5f68', [0, -0.1, 0], [0, 0, 0], 0.008); if (!i) { kit.ball(sign, WHITE, 0.075, 0, 0.07, 0); kit.ring(sign, '#9aa3aa', 0.076, 0.004, 0, 0.07, 0).rotation.x = Math.PI / 2; kit.ring(sign, '#9aa3aa', 0.076, 0.004, 0, 0.07, 0) } else { kit.box(sign, '#8fb8c9', 0.11, 0.13, 0.05); kit.box(sign, WHITE, 0.08, 0.03, 0.055, 0, 0.08, 0); kit.box(sign, WHITE, 0.08, 0.03, 0.055, 0, 0.03, 0) } return { o, bed, load } })
  const cap = kit.live(g, 0, up(0, 0) - 0.12, -0.05); lump(kit, cap, '#8a6248', 0.42, 0, 0, 0, 0.28, 0.36); lump(kit, cap, '#7a5640', 0.25, 0.2, 0.02, 0.1, 0.17); lump(kit, cap, '#96705a', 0.22, -0.2, 0.03, 0.05, 0.16); const clods = Array.from({ length: 12 }, (_, i) => { const o = kit.live(g); lump(kit, o, ['#8a6248', '#7a5640', '#96705a'][i % 3], 0.035 + 0.02 * dice(i, 2)); return o })
  const racers = ['#e0402c', '#2f6fd0'].map((c) => { const a = actor(kit, g, c, { trousers: c, hat: c, size: 0.44 }); for (const s of [-1, 1]) { kit.box(a.d, '#26262e', 0.035, 0.012, 0.42, s * 0.05, -0.012, 0.03); kit.rod(s < 0 ? a.L : a.R, '#26262e', [0, -0.17, 0], [0, -0.3, -0.16], 0.006) } return a })
  const fans = Array.from({ length: 6 }, (_, i) => actor(kit, g, ['#f2c23a', '#3f7fc0', '#e0503c', '#5a9a6c', '#c97aa0', '#f2c23a'][i], { hat: i % 2 ? '#1267a8' : '#fbcb16', size: 0.42 })), flakes = kit.live(g); for (let i = 0; i < 60; i++) kit.box(flakes, '#ffffff', 0.016, 0.016, 0.016, (dice(i, 1) - 0.5) * 1.5, dice(i, 2) * 1, dice(i, 3) * 1.7)
  act('hill', g, {
    seconds: 16.5,
    cues: [cue(0.5, () => sound.glide(70, 100, { dur: 2, vol: 0.09 })), cue(2.9, () => sound.hiss({ from: 700, to: 200, dur: 0.9, vol: 0.16 })), cue(3.9, () => sound.glide(75, 105, { dur: 1.8, vol: 0.09 })), cue(6, () => sound.hiss({ from: 700, to: 200, dur: 0.9, vol: 0.16 })), cue(7.6, () => sound.tune('84:1 79:1 76:1 72:1', { bpm: 130, voice: 'glass', vol: 0.05 })), ...[9.6, 10.1].map((t) => cue(t, () => sound.note(67, { voice: 'wood', dur: 0.1, vol: 0.16 }))), cue(10.6, () => { sound.note(79, { voice: 'brass', dur: 0.4, vol: 0.09 }); sound.hiss({ from: 1800, to: 900, dur: 3.3, vol: 0.09 }) }), cue(14, () => { sound.tune('67:.5 72:.5 76:.5 79:1', { bpm: 190, voice: 'brass', vol: 0.08 }); sparks.burst(spot(g, 0, up(0, 1.5) + 0.3, 1.5), { n: 24, colors: ['#1267a8', '#fbcb16', '#ffffff'], up: 0.6 }) })],
    play(t) {
      trucks.forEach(({ o, bed, load }, i) => { const a = 0.4 + i * 3.2, on = ramp(t, a, a + 2.2), off = ramp(t, a + 3.7, a + 5), x = lerp(-1.35, -0.3, on) - 1.05 * off, z = -0.12 + i * 0.02, y = up(x, z), e = 0.12; show(o, hold(t, a - 0.1, a + 0.3, a + 4.6, a + 5), 1.1); o.position.set(x, y + 0.02 + 0.006 * Math.sin(t * 30) * (on < 1 || off > 0 ? 1 : 0), z); o.rotation.set(0, Math.PI, 0); o.rotation.z = -Math.atan2(up(x + e, z) - up(x - e, z), 2 * e); bed.rotation.z = -0.02; bed.position.x = -0.14; const tip = hold(t, a + 2.3, a + 2.9, a + 3.5, a + 4); bed.rotation.z = 0.75 * tip; show(load, 1 - ramp(t, a + 2.6, a + 3.2)) })
      clods.forEach((o, i) => { const a = 2.9 + (i % 6) * 0.1 + (i > 5 ? 3.2 : 0), k = part(t, a, a + 0.9), x = lerp(-0.14, 0.1 + 0.5 * (dice(i, 5) - 0.4), k), z = lerp(-0.1, 0.1 + 0.4 * dice(i, 6), k); show(o, k > 0 && k < 1 ? 1 : 0); o.position.set(x, up(x, z) + 0.16 * (1 - k) + 0.25 * k * (1 - k) * 2 + 0.05, z); o.rotation.set(k * 7, i, k * 5) })
      const big = (0.5 * ramp(t, 2.9, 3.7) + 0.5 * ramp(t, 6.1, 6.9)) * (1 - ramp(t, 8.4, 9.2)); show(cap, big)
      const white = hold(t, 7.4, 8.8, 15.4, 16.3); snow.visible = white > 0.02; snow.position.y = -0.035 * (1 - white); gates.visible = t > 8.9 && t < 15.6; gates.scale.y = 1; gates.position.y = -0.14 * (1 - hold(t, 8.9, 9.3, 15.2, 15.6)); flakes.visible = t > 7 && t < 10; flakes.position.y = lerp(1.9, 0.6, part(t, 7, 10))
      racers.forEach((r, i) => { const k = ramp(t, 10.6, 13.7 + i * 0.14), s = i ? 1 : -1, z = lerp(0.1, 1.42, k), turn = Math.sin(k * Math.PI * 5), x = s * 0.22 + 0.09 * turn, e = 0.06; r.seen(here(t, 8.8, 15.9)); r.at(x, up(x, z) + 0.09, z, 0.55 * Math.cos(k * Math.PI * 5) * (k > 0 && k < 1 ? 1 : 0)); r.d.rotation.x = Math.atan2(up(x, z - e) - up(x, z + e), 2 * e) * 0.9; r.d.rotation.z = -0.3 * turn * (k < 1 ? 1 : 0); r.arms(k < 1 ? 0.9 : 0.9 + 1.8 * (i ? 0.2 : 1) * ramp(t, 13.9, 14.2)) })
      fans.forEach((f, i) => { const x = i < 3 ? -0.62 - 0.03 * i : 0.5 + 0.02 * i, z = 0.95 + (i % 3) * 0.24; f.seen(here(t, 9 + i * 0.1, 16)); f.at(x, up(x, z) + 0.03 + 0.06 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 10.6, 11, 15, 15.4), z, i < 3 ? 2 : -2); f.arms(2.7 * hold(t, 10.6, 11, 15, 15.4)) })
    },
    focus: 0.125, look: [0, 1.5, 0.2], walk: [[0, 100, 22], [9.5, 122, 20], [16, 128, 20]], photo: 12.2,
  })
}

/** Hökarängen: cows, then a train, then a town. */
function line({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, 1.75, 14, 0), way = ways().way('farsta'), dots = way.dots
  kit.box(g, '#d2c8b4', 1.9, 0.014, 0.34, 0.05, 0, 0.18); for (let i = 0; i < 6; i++) leafy(kit, g, -0.85 + i * 0.36, 0.42, 0.26, 0, i)
  const SPOTS: [number, number, number, number][] = [[-0.68, -0.18, 0.66, 2], [0.1, -0.2, 0.7, 2], [0.86, -0.2, 0.66, 2], [-0.66, -0.74, 0.8, 3], [0.3, -0.74, 0.85, 3], [1.14, -0.68, 0.5, 5], [-1.1, 0.62, 0.5, 3], [1.25, 0.6, 0.5, 3]]
  const houses = SPOTS.map(([x, z, w, f], i) => { const o = kit.live(g, x, 0, z), b = flats(kit, o, i * 3 + 1, w, 0.27, f); void b; if (i < 3) { kit.box(o, ['#d9583c', '#3f7fa8', '#5a9a72'][i], w * 0.94, 0.02, 0.1, 0, 0.115, 0.17); kit.box(o, kit.window, w * 0.9, 0.075, 0.29, 0, 0.02, 0.004) } return o })
  const cows = [0, 1, 2].map((i) => { const o = kit.live(g), c = ['#a8603c', '#f2ece0', '#8a4a30'][i]; kit.box(o, c, 0.17, 0.09, 0.08, 0, 0.075, 0); for (const x of [-0.06, 0.06]) for (const z of [-0.025, 0.025]) kit.box(o, c, 0.018, 0.08, 0.018, x, 0, z); const h = kit.live(o, 0.095, 0.15, 0); kit.box(h, c, 0.075, 0.05, 0.05, 0.03, -0.02, 0); kit.box(h, '#f0c9b0', 0.02, 0.035, 0.045, 0.07, -0.02, 0); return { o, h } })
  const hut = kit.live(g, 0.75, 0, -0.35); kit.house(hut, '#9b3a2c', 0, 0, { w: 0.24, d: 0.3, h: 0.17, roof: '#5a4a4a', pitch: 0.5 }); const hay = kit.live(g); for (let i = 0; i < 9; i++) lump(kit, hay, '#d9bd6a', 0.06, -0.8 + 0.22 * i + 0.06 * Math.sin(i * 3), 0.03, -0.55 + 0.25 * Math.sin(i * 2.3), 0.055)
  const count = ['45', '16,000'].map((n) => { const o = kit.live(g, 0.1, 0.78, -0.3); kit.sign(o, n, 0.27, 0, 0, 0, { bg: '#1f5fb0', ink: '#ffffff', font: '700 92px Arial, sans-serif' }); o.visible = false; return o })
  const FOLK = Array.from({ length: 14 }, (_, i) => actor(kit, g, ['#e0503c', '#f2c23a', '#3f7fc0', '#5a9a6c', '#c97aa0', '#f1ede2', '#e88a4a'][i % 7], { skirt: i % 2 ? ['#8a4a6a', '#2f4a66', '#7a5a3a'][i % 3] : undefined, hat: i % 4 === 0 ? '#5a4a40' : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528'][i % 3], size: i % 3 === 2 ? 0.32 : 0.48 })); FOLK.forEach((f, i) => { if (i % 2 === 0) kit.box(f.R, ['#8a5a34', '#5a3a2a'][i % 4 / 2 | 0], 0.03, 0.08, 0.11, 0.02, -0.26, 0) })
  // The train stands at the end of the line, and comes again when the story does. It is the first one, so it is green.
  const train = [0, 1].map((i) => { const c = kit.live(root); c.userData.train = true; metrocar(kit, c, i ? 2 : 0, '19 Hagsätra'); return c }), old = [0, 1].map(() => { const c = kit.live(root); kit.box(c, '#3f6a4c', 0.47, 0.15, 0.16, 0, 0.035, 0); kit.box(c, '#9aa39a', 0.45, 0.025, 0.14, 0, 0.185, 0); for (let k = 0; k < 5; k++) kit.box(c, kit.window, 0.055, 0.055, 0.164, -0.17 + k * 0.085, 0.105, 0); kit.box(c, '#2f503a', 0.474, 0.02, 0.164, 0, 0.05, 0); kit.box(c, '#fff2c8', 0.478, 0.018, 0.1, 0, 0.065, 0); return c })
  const run = (c: T.Object3D, back: number) => { const i = Math.max(1, Math.min(dots.length - 2, dots.length - 1 - back * 10)), k = Math.floor(i), f = i - k, a = dots[k], b = dots[k + 1]; c.position.set(lerp(a.x, b.x, f), lerp(a.y, b.y, f) + 0.045, lerp(a.z, b.z, f)); c.rotation.set(0, Math.atan2(-a.dz, a.dx), Math.asin((b.y - a.y) / 0.1), 'YXZ') }
  const DOOR = g.worldToLocal(new T.Vector3(dots[dots.length - 5].x + 0.36, 0, dots[dots.length - 5].z)), pos: P2[] = FOLK.map((_, i) => [-0.8 + (i * 0.37) % 1.75, 0.1 + 0.05 * (i % 4)])
  const pose = (t: number) => {
    const past = hold(t, 0.3, 1.5, 4.9, 5), come = lerp(3.6, 0.3, ramp(t, 2.6, 4.8))
    houses.forEach((o, i) => { const off = ramp(t, 0.3 + i * 0.08, 0.9 + i * 0.08), on = part(t, 6.3 + i * 0.62, 6.9 + i * 0.62), k = t < 3 ? 1 - off : pop(on); o.visible = k > 0.01; o.scale.y = Math.max(0.01, k) }); void past
    const field = here(t, 0.9, 6.6); show(hut, 1 - ramp(t, 7.3, 7.7) < 0.02 || t < 0.9 ? 0 : Math.min(ramp(t, 0.9, 1.4), 1 - ramp(t, 7.2, 7.6))); show(hay, field); hay.scale.set(1, Math.max(0.01, field), 1)
    cows.forEach(({ o, h }, i) => { const k = here(t, 1 + i * 0.1, 7.6 + i * 0.5), go = ramp(t, 5.8 + i * 0.3, 7.6 + i * 0.4); show(o, k, 1.25); o.position.set([-0.45, 0.2, -0.05][i] + go * 0.9, 0.02 * Math.abs(Math.sin(t * 12)) * (go > 0 && go < 1 ? 1 : 0), [-0.25, -0.6, 0.35][i] - go * 0.35); o.rotation.y = lerp([0.5, 2.8, -0.4][i], 0.35, ramp(t, 5.5, 6)); h.rotation.z = -0.9 * hold(t, 1, 1.4, 4.2, 4.6) * (0.7 + 0.3 * Math.sin(t * 5 + i)) + 0.25 * hold(t, 4.6, 4.9, 5.6, 5.9) })
    const first = t > 1.2 && t < 13.6; train.forEach((c, i) => { c.visible = !(t > 0.9 && t < 13.9); run(c, 0.35 + i * 0.5) }); old.forEach((c, i) => { c.visible = first && come + i * 0.5 < 2.9; run(c, come + i * 0.5) })
    FOLK.forEach((f, i) => { const a = 5 + i * 0.3, [x, z] = pos[i]; f.seen(here(t, a - 0.1, 14.6)); f.walk([DOOR.x, DOOR.z], [x, z], ramp(t, a, a + 2.2)); if (t > a + 2.2) { f.d.rotation.y = lerp(1.5, 0.3 * Math.sin(i), ramp(t, a + 2.2, a + 2.6)); f.arms(2.6 * hold(t, 12.2, 12.5, 13.8, 14.2)); f.d.position.y += 0.05 * hop((t + i * 0.1) % 0.5, 0, 0.5) * hold(t, 12.2, 12.5, 13.8, 14.2) } else f.arms(0.3) })
    show(count[0], pop(part(t, 1.6, 1.9)) * (1 - ramp(t, 4.6, 4.9))); show(count[1], pop(part(t, 11.4, 11.8)) * (1 - ramp(t, 14.3, 14.7)))
  }
  act('line', g, {
    seconds: 15,
    cues: [cue(0.4, () => sound.glide(300, 110, { dur: 1, vol: 0.06 })), cue(2, () => sound.glide(170, 120, { dur: 0.8, vol: 0.09 })), cue(2.7, () => sound.hiss({ from: 400, to: 1200, dur: 2, vol: 0.07 })), cue(4.7, () => sound.tune('72:.5 67:1', { bpm: 150, voice: 'bell', vol: 0.1 })), ...SPOTS.map((_, i) => cue(6.3 + i * 0.62, () => { sound.note([48, 50, 52, 55, 57, 60, 62, 64][i], { voice: 'wood', dur: 0.15, vol: 0.2 }); sound.glide(110, 190, { dur: 0.3, vol: 0.05 }) })), cue(11.5, () => { sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 170, voice: 'brass', vol: 0.08 }); sparks.burst(spot(g, 0, 1.1, 0), { n: 24, colors: ['#1f5fb0', '#ffffff', '#f2c23a'], up: 0.6 }) })],
    play: pose, focus: 0.1, look: [-0.2, 0.5, -0.05], walk: [[0, 4, 28]], photo: 10.6,
  })
  pose(0)
}

// The warship that sailed 1,300 metres, and came back after 333 years. She stood on the page of the city first.
import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { show } from '../../../shared'
import type { Kit, P2 } from '@/engine/kit'
import { GOLD } from '../models'
import { V, cast, swing, type Cue, type Stage } from '../stage'

/** Where she sails: just off the museum she ended up in. */
export const DEEP: P2 = [-14.75, -0.5]
const TURN = -0.35, SIZE = 0.68

/** The Vasa, in all her paint or as she came up. Sails, flags and gun port lids belong to the show. */
function warship(kit: Kit, p: T.Object3D, dark = false) {
  const g = kit.live(p), c = dark ? ['#3a2c26', '#46352c', '#2f2521', '#584234', '#3a2c26'] : ['#8a4f2c', '#b8743c', '#c93f2e', '#e2b04a', '#5a3524']
  const hull = (k: number, w: number): [number, number][] => [[-0.86 * k, -w * 0.62], [-0.3, -w], [0.42, -w], [0.8 * k, -w * 0.45], [0.95 * k, 0], [0.8 * k, w * 0.45], [0.42, w], [-0.3, w], [-0.86 * k, w * 0.62]]
  kit.area(g, c[4], hull(0.92, 0.15), { y: -0.14, h: 0.12 }); kit.area(g, c[0], hull(1, 0.2), { y: -0.02, h: 0.13 }); kit.area(g, c[1], hull(1.01, 0.205), { y: 0.11, h: 0.05 }); kit.area(g, c[0], hull(1, 0.19), { y: 0.16, h: 0.09 }); kit.area(g, dark ? c[3] : '#d9b27a', hull(0.97, 0.165), { y: 0.25, h: 0.012 })
  for (const s of [-1, 1]) { kit.box(g, c[3], 1.0, 0.02, 0.014, 0.02, 0.245, s * 0.19); for (const y of [0.05, 0.18]) for (let i = 0; i < 9; i++) kit.box(g, dark ? '#1d1614' : '#2a1d18', 0.045, 0.04, 0.012, -0.36 + i * 0.1, y, s * (y > 0.1 ? 0.19 : 0.2)) }
  // The stern: a castle with a row of kings, lions and mermaids on it.
  for (const [i, x, w, h, y] of [[0, -0.6, 0.5, 0.13, 0.25], [1, -0.7, 0.3, 0.13, 0.38], [2, -0.77, 0.17, 0.11, 0.51]] as const) { kit.box(g, c[i === 1 ? 2 : 0], w, h, 0.3 - i * 0.045, x, y, 0); kit.box(g, c[3], w + 0.02, 0.018, 0.31 - i * 0.045, x, y + h - 0.01, 0); for (let k = 0; k < 3 - i; k++) for (const s of [-1, 1]) kit.box(g, dark ? '#1d1614' : kit.window, 0.05, 0.05, 0.012, x - w / 2 + 0.09 + k * 0.13, y + 0.04, s * (0.148 - i * 0.022)) }
  if (!dark) for (let i = 0; i < 6; i++) kit.ball(g, i % 2 ? GOLD : '#f0c09a', 0.02, -0.87, 0.3 + (i % 3) * 0.1, i < 3 ? 0.06 : -0.06)
  kit.box(g, c[0], 0.22, 0.09, 0.27, 0.55, 0.25, 0); kit.rod(g, c[0], [0.8, 0.22, 0], [1.22, 0.42, 0], 0.018); kit.ball(g, dark ? c[3] : GOLD, 0.045, 0.98, 0.26, 0)
  const masts = dark ? [[-0.42, 0.42], [0.08, 0.5], [0.52, 0.4]] : [[-0.42, 0.95], [0.08, 1.35], [0.52, 1.12]]; for (const [x, h] of masts) { kit.rod(g, dark ? c[1] : '#a8703c', [x, 0.2, 0], [x, h, 0], 0.017); if (!dark) kit.disk(g, '#8a4f2c', 0.05, 0.025, x, h * 0.72, 0, 0.055, 10) }
  const sails = dark ? [] : ([[-0.42, 0.5, 0.26, 0.36], [0.08, 0.4, 0.42, 0.52], [0.08, 0.86, 0.3, 0.36], [0.52, 0.42, 0.34, 0.44], [0.52, 0.8, 0.24, 0.3]] as const).map(([x, y, h, w]) => { const yard = kit.group(g, x + 0.02, y + h, 0); yard.rotation.y = 0.95; kit.rod(yard, '#a8703c', [0, 0, -w / 2 - 0.03], [0, 0, w / 2 + 0.03], 0.01); const q = kit.live(g, x + 0.03, y + h, 0); q.rotation.y = 0.95; const m = kit.cut(q, '#f6ecd2', [[0, 0], [0.07, -h * 0.35], [0.06, -h * 0.8], [0, -h], [0.03, -h * 0.8], [0.04, -h * 0.35]], w); void m; return q })
  const flags = dark ? [] : [[0.08, 1.35], [0.52, 1.12], [-0.86, 0.85]].map(([x, y]) => { const q = kit.live(g, x, y - 0.08, 0); kit.box(q, '#1267a8', 0.2, 0.09, 0.008, 0.1, 0, 0); kit.box(q, GOLD, 0.2, 0.022, 0.012, 0.1, 0.034, 0); kit.box(q, GOLD, 0.022, 0.09, 0.012, 0.07, 0, 0); return q })
  if (!dark) kit.rod(g, '#a8703c', [-0.86, 0.6, 0], [-0.86, 0.86, 0], 0.008)
  return { g, sails, flags }
}
export function vasa({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, DEEP[0], 0.012, DEEP[1]); g.rotation.y = TURN; g.scale.setScalar(SIZE)
  const S = 1.3, ship = kit.live(g), float = kit.live(ship), { g: body, sails, flags } = warship(kit, float), old = warship(kit, g, true).g; ship.scale.setScalar(S); old.scale.setScalar(S)
  const crew = Array.from({ length: 8 }, (_, i) => cast({ kit }, body, ['#f2ead2', '#c8503c', '#4a78a8', '#e2b04a'][i % 4], { trousers: '#5a4a3a', hat: i % 2 ? '#c8402f' : '#3f5a7a' }, 0.27)), admiral = cast({ kit }, body, '#24305a', { trousers: '#f2ead2', hat: '#1d1a20' }, 0.34); for (const s of [-1, 1]) kit.disk(admiral.arms[(s + 1) / 2], GOLD, 0.03, 0.02, 0, 0, 0, 0.03, 8)
  const puffs = Array.from({ length: 10 }, (_, i) => { const q = kit.live(g); kit.ball(q, '#f4f2ee', 0.075 + 0.03 * dice(i, 3), 0, 0, 0); return q })
  const boats = [0, 1, 2].map((i) => { const q = kit.live(g); kit.boat(q, 0, 0, { color: ['#9c5a32', '#7a4a34', '#b8743c'][i], len: 0.42 }); const a = cast({ kit }, q, ['#3f7a5a', '#8a5a9a', '#c8703c'][i], { trousers: '#4a3a30', hat: '#8a6a42' }, 0.4); a.g.position.set(-0.07, 0.04, 0); const wet = kit.live(q, 0.08, 0.04, 0); for (let k = 0; k < 2; k++) { kit.ball(wet, '#f0c09a', 0.03, k * 0.09, 0.1, 0); kit.disk(wet, ['#c8503c', '#4a78a8'][k], 0.03, 0.08, k * 0.09, 0, 0, 0.022, 8) } return { q, a, wet } })
  const rings = [0, 1, 2].map(() => { const q = kit.live(g); kit.ring(q, '#dff0f6', 0.5, 0.012).rotation.x = Math.PI / 2; return q })
  // 333 years, one boat for each hundred.
  const ages = [0, 1, 2].map((i) => { const q = kit.live(g); if (i === 0) { kit.boat(q, 0, 0, { color: '#8a5a3a', len: 0.5 }); kit.rod(q, '#8a5a3a', [0, 0.05, 0], [0, 0.55, 0], 0.01); kit.cut(q, '#f6ecd2', [[0.02, 0.1], [0.24, 0.13], [0.02, 0.52]], 0.01) } else if (i === 1) { kit.boat(q, 0, 0, { color: '#2f3a46', len: 0.7 }); kit.disk(q, '#1d1a20', 0.04, 0.3, 0, 0.08, 0, 0.04, 10); for (let k = 0; k < 4; k++) kit.ball(q, '#9a96a0', 0.05 + k * 0.02, -0.08 - k * 0.12, 0.44 + k * 0.06, 0) } else { kit.boat(q, 0, 0, { color: '#ffffff', len: 0.45 }); kit.box(q, '#2f6fb0', 0.14, 0.07, 0.1, 0, 0.06, 0) } return q })
  const rafts = [-1, 1].map((s) => { const q = kit.live(g); kit.box(q, '#c8703c', 2.3, 0.13, 0.26, 0, 0, 0); kit.box(q, '#8f4a2c', 2.32, 0.03, 0.28, 0, 0.11, 0); for (let i = 0; i < 6; i++) { kit.disk(q, '#3f474f', 0.045, 0.06, -0.95 + i * 0.38, 0.13, 0, 0.045, 10); kit.rod(q, '#2f343a', [-0.95 + i * 0.38, 0.17, 0], [-0.95 + i * 0.38, 0.0, -s * 0.24], 0.01) } kit.box(q, '#f1ede2', 0.3, 0.17, 0.17, s * 0.8, 0.13, 0); return q })
  const diver = cast({ kit }, rafts[1], '#c9a46a', { trousers: '#c9a46a' }, 0.5); { const h = kit.ball(diver.g, '#d98f3a', 0.105, 0, 0.44, 0); void h; kit.ball(diver.g, '#bfe6ee', 0.05, 0, 0.44, 0.07); kit.disk(diver.g, '#d98f3a', 0.11, 0.04, 0, 0.31, 0, 0.1, 12) }
  const drops = Array.from({ length: 26 }, () => { const q = kit.live(g); kit.ball(q, '#cfe9f2', 0.022); return q }), eye = kit.live(g), mark = kit.live(g); kit.ball(mark, '#e8452f', 0.05, 0, 0.03, 0); kit.rod(mark, '#f4f1e6', [0, 0.05, 0], [0, 0.26, 0], 0.007)
  const pose = (t: number) => {
    const live = t > 0
    const run = part(t, 1.2, 5.2) * 3, trip = Math.floor(Math.min(2.999, run)), side = live ? lerp(trip % 2 ? 1 : -1, trip % 2 ? -1 : 1, ramp(run - trip, 0.05, 0.75)) : -1, tested = hold(t, 1.2, 1.6, 5.2, 6.4), roll = 0.09 * (1 + trip * 0.9) * side * tested
    const gone = ramp(t, 6.3, 11.6), gust = 0.42 * hold(t, 8.4, 9, 9.3, 10), last = 1.28 * ramp(t, 10.5, 11.9) - 1.22 * ramp(t, 12.6, 14.4), down = ramp(t, 11.4, 14.4)
    show(ship, live && t < 14.5 ? hold(t, 0.1, 0.6, 99, 100) : 0, S); ship.position.set(lerp(-1.3, 0.35, gone), -2.05 * down ** 1.3, 0); float.rotation.set(-roll + (gust + last) * 0.98 + 0.03 * Math.sin(t * 2), 0, 0.12 * hold(t, 11.6, 12.4, 13.4, 14.4))
    sails.forEach((q, i) => { q.scale.y = Math.max(0.12, ramp(t, 6.2 + i * 0.16, 6.9 + i * 0.16)); q.scale.x = 0.4 + 1.1 * hold(t, 6.6, 7.2, 12, 13) + 0.7 * hold(t, 8.4, 8.8, 9.3, 9.8) + 0.7 * hold(t, 10.4, 10.8, 11.6, 12) }); flags.forEach((q, i) => (q.rotation.y = 0.35 * Math.sin(t * 5 + i)))
    // To port. To starboard. Both together, please, and once more.
    crew.forEach((c, i) => { const s = Math.max(-1, Math.min(1, side + 0.12 * Math.sin(i * 5) * (1 - Math.abs(side)))), on = t < 11.2 ? 1 : 0; show(c.g, on * hold(t, 0.1, 0.6, 99, 100), 0.27); const calm = ramp(t, 5.6, 6.2); c.g.position.set(-0.25 + (i % 8) * 0.1, 0.265 + 0.014 * Math.abs(Math.sin(t * 14 + i)) * hold(t, 1.2, 1.4, 5, 5.2), lerp(s, i % 2 ? 0.75 : -0.75, calm) * 0.125); c.g.rotation.y = t < 1.2 || calm > 0.5 ? 0 : trip % 2 ? Math.PI : 0; const wave = hold(t, 6.6, 7, 10.2, 10.5); swing(c.arms, t + i, t > 1.2 && t < 5.2, 14); c.arms[1].rotation.x -= (2.6 + 0.3 * Math.sin(t * 9 + i)) * wave })
    show(admiral.g, t < 11.2 ? hold(t, 0.1, 0.6, 99, 100) : 0, 0.34); const stop = hold(t, 4.7, 4.9, 6, 6.3); admiral.g.position.set(-0.66, 0.51 + 0.05 * hop(t, 4.7, 5.1), 0.03); admiral.g.rotation.y = 0.8; admiral.arms.forEach((m, k) => { m.rotation.x = -0.2 - (2.7 + 0.4 * Math.sin(t * 16 + k * 3)) * stop; m.rotation.z = 0 })
    puffs.forEach((q, i) => { const k = part(t, 7.6 + (i % 5) * 0.12, 9.3 + (i % 5) * 0.12); show(q, k > 0 && k < 1 ? Math.sqrt(k) * (1 - k ** 3) * 1.6 : 0); q.position.set(ship.position.x + (-0.4 + (i % 5) * 0.2) * S, 0.24 + 0.4 * k, (i < 5 ? 1 : -1) * (0.3 + 0.5 * k)) })
    rings.forEach((q, i) => { const k = part(t, 12 + i * 0.7, 14.6 + i * 0.7); show(q, k > 0 && k < 1 ? 0.6 + 2.2 * k : 0); q.position.set(0.35, 0.012 - 0.02 * k, 0) })
    boats.forEach(({ q, a, wet }, i) => { const near = ramp(t, 11.9 + i * 0.3, 13.9 + i * 0.3), off = ramp(t, 14.8, 16.3); show(q, live ? hold(t, 10.6, 11, 15.9, 16.3) : 0); q.position.set(lerp([-2.3, 2.6, 0.9][i], [-0.75, 1.35, 0.4][i], near) + (i - 0.8) * 1.5 * off, 0, lerp([1.5, 1.3, 1.5][i], [0.6, 0.55, 0.75][i], near) + 0.9 * off); q.rotation.y = i === 1 ? Math.PI + 0.5 : i ? 1.2 : 0.4; wet.visible = t > 14.1; a.arms.forEach((m, k) => { m.rotation.x = -1.1 + 0.6 * Math.sin(t * 7 + i); m.rotation.z = 0; void k }) })
    show(mark, live ? hold(t, 14.6, 15, 17.9, 18.1) : 0); mark.position.set(0.35, 0.02 * Math.sin(t * 3), 0); mark.rotation.z = 0.15 * Math.sin(t * 2)
    ages.forEach((q, i) => { const k = part(t, 14.7 + i * 0.75, 17 + i * 0.75); show(q, k > 0 && k < 1 ? hold(k, 0, 0.12, 0.88, 1) : 0); q.position.set((i % 2 ? -1 : 1) * lerp(-2.6, 2.6, k), 0.01 * Math.sin(t * 5), 0.55 - i * 0.5); q.rotation.y = i % 2 ? Math.PI : 0 })
    // And up again, with 333 years of water running out of her.
    const up = ramp(t, 18.3, 20.6), bye = ramp(t, 22, 23); rafts.forEach((q, i) => { const s = i ? 1 : -1, k = ramp(t, 17, 18.2); show(q, live ? hold(t, 17, 17.4, 22.5, 23) : 0); q.position.set(0.35 + s * 2.4 * (1 - k), -0.03 - 0.03 * hold(t, 18.4, 18.8, 20.2, 20.8), s * 0.52); void bye })
    show(old, t > 17.8 ? hold(t, 17.8, 17.9, 22.5, 23) : 0, S); old.position.set(0.35, lerp(-1.1, 0.1, up) + 0.01 * Math.sin(t * 2), 0); drops.forEach((q, i) => { const k = (t * 1.6 + dice(i, 1)) % 1; show(q, t > 18.8 && t < 21.8 ? 1 - 0.5 * k : 0); q.position.set(0.35 - 1 + 2 * dice(i, 2), (old.position.y + 0.3) * (1 - k * k), (i % 2 ? 1 : -1) * (0.27 + 0.07 * k)) })
    diver.g.position.set(-0.35, 0.14 + 0.1 * (hop(t, 20.7, 21.1) + hop(t, 21.2, 21.6)), 0); diver.g.rotation.y = 0; diver.arms.forEach((m, k) => { m.rotation.x = -(2.7 + 0.3 * Math.sin(t * 11 + k)) * ramp(t, 20.6, 20.9) - 0.2; m.rotation.z = 0 })
    eye.position.set(lerp(-1.1, 0.35, ramp(t, 6.5, 10)), 0.42 - 0.12 * ramp(t, 11, 13), 0.1)
  }
  act('vasa', g, {
    seconds: 23, solo: true,
    cues: [...[1.3, 2.6, 3.9].map((s): Cue => [s, () => sound.tune('43:.3 43:.3 45:.3 43:.3 45:.3 43:.3', { bpm: 190, voice: 'wood', vol: 0.12 })]), ...[2.2, 3.5, 4.8].map((s, i): Cue => [s, () => sound.glide(140 - i * 15, 80 - i * 12, { dur: 0.8, vol: 0.08 + i * 0.03 })]), [4.8, () => sound.tune('74:.3 r:.1 74:.3 r:.1 74:.5', { bpm: 210, voice: 'glass', vol: 0.1 })],
      [6.3, () => sound.tune('55:.5 60:.5 64:.5 67:1.4', { bpm: 170, voice: 'brass', vol: 0.12 })], [7.6, () => { sound.note(31, { voice: 'wood', dur: 0.6, vol: 0.3 }); sound.hiss({ from: 700, to: 120, dur: 0.6, vol: 0.14 }) }], [8.3, () => sound.hiss({ from: 300, to: 900, dur: 1.2, vol: 0.08 })], [10.4, () => sound.hiss({ from: 300, to: 1200, dur: 1.5, vol: 0.12 })], [11.5, () => sound.tune('67:.7 64:.7 60:.7 55:2', { bpm: 110, voice: 'glass', vol: 0.08 })], [12, () => sound.hiss({ from: 500, to: 150, dur: 2.2, vol: 0.09 })],
      ...[15, 15.75, 16.5].map((s, i): Cue => [s, () => sound.note(72 + i * 2, { voice: 'glass', dur: 0.5, vol: 0.09 })]), [18.4, () => sound.glide(90, 180, { dur: 2, vol: 0.09 })], [20.6, () => { sound.tune('60:.5 64:.5 67:.5 72:.5 76:.5 79:2', { bpm: 200, voice: 'brass', vol: 0.13 }); sparks.burst(g.localToWorld(V(0.35, 0.5, 0.3)), { n: 24, colors: ['#ffffff', '#cfe9f2', '#f2c23a'], up: 0.9, speed: 0.8 }) }]],
    play: pose, focus: 0.2, look: eye, walk: [[0, -18, 35, 0.64], [6, -18, 35, 0.64], [8.5, 0, 35, 0.68], [14.6, 0, 37, 0.68], [17, -12, 36, 0.7], [23, -20, 32, 0.67]], photo: 7.9,
  })
  pose(0)
}

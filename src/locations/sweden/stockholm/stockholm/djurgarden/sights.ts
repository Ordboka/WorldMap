// The sights in the west, where the crowds are, and what happens there when somebody reads about them.
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { GOLD, WHITE, nordic, panes, ridge } from '../models'
import { knock, pad, spot, type Stage } from './parts'

export function sights(s: Stage) { rivals(s); telephone(s); king(s); train(s); daylight(s); singalong(s) }

/** Two funfairs, two fathers, and an alley between them. */
function rivals({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -10.75, 3.72, 1.8, 0.95, 0.3, '#d3c7ae', '#b0a590'), RED = '#d2483a', GREEN = '#3f9a6c', HUES = ['#f2c23a', '#3f7fc0', '#e88a4a', '#c97aa0']
  kit.box(g, '#a9a59d', 0.34, 0.012, 0.93, 0, 0.01, 0)
  for (const s of [-1, 1]) { const c = s < 0 ? RED : GREEN; for (let i = 0; i < 6; i++) kit.box(g, i % 2 ? c : WHITE, 0.03, 0.1, 0.1, s * 0.19, 0.01, -0.36 + i * 0.1); kit.box(g, c, 0.2, 0.16, 0.16, s * 0.68, 0.01, 0.26); for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? c : WHITE, 0.055, 0.02, 0.22, s * 0.68 - 0.0825 + i * 0.055, 0.2, 0.28).rotation.x = 0.25 }
  kit.sign(g, 'GRÖNA LUND', 0.085, 0.56, 0.3, -0.42, { bg: GREEN, ink: '#fff6df' }); kit.sign(g, 'NÖJESFÄLTET', 0.085, -0.56, 0.3, -0.42, { bg: RED, ink: '#fff6df' }); for (const x of [-0.84, -0.28, 0.28, 0.84]) kit.rod(g, WHITE, [x, 0, -0.44], [x, 0.36, -0.44], 0.011)
  // What they built, one piece on top of the other.
  const piles = [-1, 1].map((s) => Array.from({ length: 4 }, (_, i) => { const o = kit.live(g, s * 0.5, 0.01 + i * 0.24, -0.14), w = 0.27 - i * 0.04, c = HUES[(i + (s > 0 ? 2 : 0)) % 4]; if (i < 3) { for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(o, c, [a * w * 0.5, 0, b * w * 0.5], [a * w * 0.42, 0.22, b * w * 0.42], 0.012); kit.box(o, WHITE, w * 1.05, 0.025, w * 1.05, 0, 0.215, 0); for (const a of [-1, 1]) kit.rod(o, c, [a * w * 0.5, 0.01, w * 0.48], [-a * w * 0.42, 0.21, w * 0.42], 0.007) } else { kit.cone(o, c, 0.12, 0.18, 0, 0, 0, 10); kit.ball(o, GOLD, 0.03, 0, 0.2, 0) } return o }))
  const old = [-1, 1].map((s) => actor(kit, g, s < 0 ? '#6a4a3a' : '#2f3a4a', { hat: '#26262e', trousers: '#3a3a44', size: 0.55 })); for (const a of old) { kit.rod(a.R, '#8a6a4c', [0.02, -0.18, 0], [0.02, -0.18, 0.13], 0.011); kit.box(a.R, '#5a5f68', 0.04, 0.07, 0.04, 0.02, -0.215, 0.13) }
  const son = actor(kit, g, '#8fb3d9', { trousers: '#5b4636', hair: '#8a5a3a', size: 0.55 }), daughter = actor(kit, g, '#e07a9a', { skirt: '#e07a9a', hair: '#e2c07a', size: 0.53 })
  const note = kit.live(g); kit.cut(note, '#fffaf0', [[-0.06, 0], [0.06, 0.015], [-0.06, 0.035]], 0.012); const heart = kit.live(g); kit.cut(heart, '#e0405a', [[0, -0.06], [0.07, 0.01], [0.065, 0.045], [0.035, 0.06], [0, 0.035], [-0.035, 0.06], [-0.065, 0.045], [-0.07, 0.01]], 0.03)
  const bulbs = Array.from({ length: 13 }, (_, i) => { const o = kit.live(g), k = i / 12; kit.ball(o, kit.lit(['#ffd24a', '#ff8a70', '#9be07a'][i % 3]), 0.026); o.position.set(lerp(-0.5, 0.5, k), 0.84 - 0.13 * Math.sin(k * Math.PI), -0.06); return o })
  const fence = kit.live(g); for (let i = 0; i < 7; i++) kit.box(fence, '#8a6a4c', 0.028, 0.15, 0.014, -0.13 + i * 0.043, 0.01, 0.16); kit.box(fence, '#8a6a4c', 0.3, 0.018, 0.018, 0, 0.1, 0.16)
  const UP = [[0.8, 0], [1.5, 1], [2.3, 0], [3.0, 1], [3.8, 0], [4.5, 1], [5.3, 0], [6.0, 1]], when = (s: number, i: number) => UP.filter(([, w]) => w === s)[i][0]
  act('gronan', g, {
    seconds: 15,
    cues: [...UP.map(([t], i) => cue(t + 0.3, () => { sound.note(50 + i * 2, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.note(38 + i * 2, { voice: 'brass', dur: 0.12, vol: 0.04 }) })), ...[2, 3.6, 5.2].map((t) => cue(t, () => sound.glide(700, 980, { dur: 0.5, vol: 0.03 }))), cue(7.4, () => sound.note(43, { voice: 'organ', dur: 1.6, vol: 0.06 })), cue(9.6, () => sound.hiss({ from: 500, to: 200, dur: 0.3, vol: 0.14 })), cue(10.6, () => { sound.tune('60:.5 64:.5 67:.5 72:1 71:.5 72:1.5', { bpm: 168, voice: 'glass', vol: 0.15 }); sparks.burst(spot(g, 0, 0.7, 0.1), { n: 26, colors: ['#e0405a', '#ffd24a', '#ffffff'], up: 0.7 }) })],
    play(t) {
      const live = t > 0.02 && t < 14.9, out = ramp(t, 14, 14.7)
      piles.forEach((p, s) => p.forEach((o, i) => { const a = when(s, i); show(o, live ? pop(part(t, a, a + 0.4)) * (1 - out) : i < 1 ? 1 : 0); if (live && i < 1 && t < a) show(o, 1 - ramp(t, 0.1, 0.5)); if (!live) show(o, i < 2 ? 1 : 0) }))
      old.forEach((m, i) => { const s = i ? 1 : -1; m.seen(hold(t, 0.1, 0.5, 7.2, 8.2)); m.at(s * 0.36, 0.01 + 0.03 * hop(t, when(i, 3), when(i, 3) + 0.4), 0.2, t < 6.4 ? Math.PI + s * 0.5 : lerp(Math.PI + s * 0.5, -s * 1.5, ramp(t, 6.4, 6.8))); const hit = UP.some(([a, w]) => w === i && t > a - 0.1 && t < a + 0.5); m.arms(t > 6.7 ? 1.5 : 0.3, hit ? 1.5 + 0.8 * Math.sin(t * 22) : t > 6.7 ? 1.8 + 0.3 * Math.sin(t * 15) : 1.1) })
      // Behind the backs of both: letters over the fence.
      const both = hold(t, 0.9, 1.3, 14, 14.6), meet = ramp(t, 9.9, 10.6), off = ramp(t, 12.4, 13.2); son.seen(both); daughter.seen(both); son.at(lerp(-0.72, -0.07, meet), 0.01 + 0.05 * hop(t, 10.7, 11) + 0.05 * hop(t, 11.1, 11.4), lerp(-0.3, 0.3, meet), lerp(1.5, 1.25, off)); daughter.at(lerp(0.72, 0.07, meet), 0.01 + 0.05 * hop(t, 10.75, 11.05) + 0.05 * hop(t, 11.15, 11.45), lerp(-0.3, 0.3, meet), lerp(-1.5, -1.25, off)); const hug = ramp(t, 10.5, 10.8) * (1 - off), wave = Math.max(0, Math.sin(t * 3.9)) * (t < 7 ? 1 : 0); son.arms(0.3 + 1.1 * hug + wave * 1.3); daughter.arms(0.3 + 1.1 * hug + (t < 7 ? 1.3 - wave * 1.3 : 0))
      const q = part(t, 1.9, 6.7) * 3, leg = Math.floor(q) % 2, k = q % 1; note.visible = t > 1.9 && t < 6.7; note.position.set(lerp(-0.66, 0.66, leg ? 1 - k : k), 0.28 + 0.75 * 4 * k * (1 - k), -0.3); note.rotation.set(0, leg ? Math.PI : 0, (1 - 2 * k) * 0.8); note.scale.setScalar(1.25)
      fence.rotation.x = -1.5 * ramp(t, 9.3, 9.7) * (1 - ramp(t, 14.4, 14.8)); fence.visible = !(t > 9.72 && t < 14.5)
      show(heart, pop(part(t, 10.6, 11)) * (1 - ramp(t, 13.6, 14.1)), 1.5); heart.position.set(0, 0.48 + 0.3 * ramp(t, 10.6, 13.6), 0.3); heart.rotation.y = 0.35 * Math.sin(t * 2.4)
      bulbs.forEach((b, i) => show(b, pop(part(t, 11 + i * 0.07, 11.3 + i * 0.07)) * (1 - out) * (1 + 0.2 * Math.sin(t * 7 + i * 2))))
    },
    focus: 0.1, look: [0, 0.3, 0.05], walk: [[0, 26, 39]], photo: 11.9,
  })
}

/** A red telephone, a piano that plays by itself, and somebody who was only passing. */
function telephone({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -10.9, 1.78, 1.5, 1.15, 0.42, '#d9c6a4', '#a89c8a'), oak = '#c99a66'
  ;[[1.1, 0.5, 0], [0.96, 0.42, 0.2], [0.8, 0.34, 0.4]].forEach(([w, d, y], i) => { kit.box(g, i % 2 ? '#d9b07c' : oak, w, 0.19, d, 0.05, y + 0.01, -0.3); kit.box(g, kit.window, w - 0.08, 0.11, d + 0.012, 0.05, y + 0.05, -0.3); for (let k = 0; k < 9; k++) kit.box(g, oak, 0.018, 0.17, d + 0.02, 0.05 + (k / 8 - 0.5) * (w - 0.04), y + 0.01, -0.3); kit.box(g, '#8fae74', w + 0.03, 0.015, d + 0.03, 0.05, y + 0.195, -0.3) })
  kit.sign(g, 'THE MUSEUM', 0.1, 0.05, 0.225, -0.04, { bg: '#1d1a24', ink: '#ffe9b0' })
  kit.disk(g, WHITE, 0.055, 0.22, -0.42, 0.01, 0.2, 0.045); const phone = kit.live(g, -0.42, 0.23, 0.2), red = '#d8232f'; kit.cut(phone, red, [[-0.06, 0], [0.06, 0], [0.04, 0.055], [-0.04, 0.055]], 0.09); kit.disk(phone, WHITE, 0.024, 0.01, 0, 0.035, 0.04, 0.024, 12).rotation.x = 0.9; const horn = kit.live(phone, 0, 0.07, 0); kit.box(horn, red, 0.13, 0.018, 0.026); for (const s of [-1, 1]) kit.ball(horn, red, 0.02, s * 0.06, 0, 0)
  const piano = kit.group(g, 0.42, 0.01, 0.14); piano.rotation.y = -0.25; kit.cut(piano, WHITE, [[-0.2, -0.13], [0.2, -0.13], [0.2, 0.02], [0.08, 0.17], [-0.08, 0.2], [-0.2, 0.14]], 0.07, 0, 0.17, 0).rotation.x = -Math.PI / 2; for (const [x, z] of [[-0.16, 0.1], [0.16, 0.1], [-0.1, -0.13]]) kit.rod(piano, WHITE, [x, 0, z], [x, 0.16, z], 0.012); kit.box(piano, '#26262e', 0.36, 0.01, 0.06, 0, 0.145, 0.15); const lid = kit.live(piano, -0.2, 0.22, 0); lid.rotation.z = 0.5; kit.box(lid, WHITE, 0.36, 0.012, 0.24, 0.18, 0, -0.02)
  const keys = Array.from({ length: 11 }, (_, i) => { const o = kit.live(piano, -0.155 + i * 0.031, 0.156, 0.155); kit.box(o, '#ffffff', 0.026, 0.014, 0.06); return o }), light = kit.live(piano, 0.17, 0.215, 0.1); kit.ball(light, kit.lit('#ff4a3a'), 0.022); kit.halo(light, '#ff5a4a', 0.4, 0, 0, 0, { always: true, strength: 0.6 })
  const girl = actor(kit, g, '#3f7fc0', { trousers: '#3a4660', hair: '#8a5a3a', size: 0.62 }), crowd = [0, 1, 2].map((i) => actor(kit, g, ['#e88a4a', '#5a9a6c', '#c97aa0'][i], { hair: ['#e2c07a', '#4a3528', '#d9d4ca'][i], skirt: i === 2 ? '#8a5a8a' : undefined, hat: i === 0 ? '#f1ede2' : undefined, size: 0.55 }))
  // Somewhere else in town, each at home: four people draw lots for who is going to ring.
  const four = ['#f4f1e6', '#f2c23a', '#3f9ad0', '#e77fa8'].map((c, i) => { const a = actor(kit, g, c, { trousers: c, skirt: i % 2 ? c : undefined, hair: ['#e2c07a', '#8a5a3a', '#7a4a34', '#b5533a'][i], size: 0.42 }); kit.ball(a.d, '#fff3c0', 0.018, 0, 0.27, 0.1); kit.box(a.R, red, 0.09, 0.02, 0.025, 0.02, -0.2, 0.02); return a })
  const receiver = kit.live(girl.R, 0.02, -0.2, 0.02); kit.box(receiver, red, 0.03, 0.15, 0.03); for (const s of [-1, 1]) kit.ball(receiver, red, 0.03, 0, s * 0.07, 0.015)
  const RING = [3.1, 3.4, 4.1, 4.4, 5.1, 5.4], rows = [60, 64, 67, 72, 71, 67, 69, 65, 64, 62, 67, 64, 65, 69, 72, 76, 74, 72], beat = (i: number) => 7.2 + i * 0.32
  act('abba', g, {
    seconds: 15,
    cues: [...RING.map((t) => cue(t, () => { sound.note(88, { voice: 'bell', dur: 0.25, vol: 0.13 }); sound.note(84, { voice: 'bell', dur: 0.25, vol: 0.09 }) })), cue(6, () => sound.note(60, { voice: 'wood', dur: 0.1, vol: 0.2 })), cue(6.5, () => sparks.burst(spot(g, -0.3, 0.6, 0.2), { n: 14, colors: ['#ffe9b0', '#ffffff'], up: 0.5 })), ...rows.map((n, i) => cue(beat(i), () => { sound.note(n, { voice: 'glass', dur: 0.4, vol: 0.14 }); if (i % 2 === 0) sound.note(n - 24, { voice: 'wood', dur: 0.16, vol: 0.16 }) })), cue(12.9, () => sparks.burst(spot(g, 0, 0.9, 0.2), { n: 28, colors: ['#e0b0ff', '#ffe27a', '#9fe0ff', '#ffffff'], up: 0.8 }))],
    play(t) {
      const ringing = RING.some((a) => t > a && t < a + 0.28), up = hold(t, 5.9, 6.1, 13.2, 13.6); phone.rotation.z = ringing ? 0.16 * Math.sin(t * 60) : 0; phone.position.y = 0.23 + (ringing ? 0.012 : 0)
      const walk = ramp(t, 0.3, 1.6), here = hold(t, 0.1, 0.5, 14, 14.6); girl.seen(here); if (t < 1.65) girl.walk([-0.7, 0.5], [-0.24, 0.36], walk, 0); else { girl.at(-0.24, 0.05 * hop(t, 5.5, 5.8) + 0.04 * Math.abs(Math.sin(t * 9)) * hold(t, 7.2, 7.5, 12.9, 13.2), 0.36, t < 3.3 ? 0.5 : t < 6.6 ? lerp(0.5, -2.0, ramp(t, 3.3, 3.6)) : lerp(-2.0, 0.3, ramp(t, 6.6, 7))) }
      girl.arms(t > 6.6 ? 0.4 + 2.2 * hold(t, 6.7, 7, 13, 13.4) : 0.3, lerp(0.3, 2.35, up)); horn.visible = up < 0.5
      receiver.visible = up >= 0.5
      // Her hair stands up. The others stop, and dance.
      crowd.forEach((c, i) => { const k = ramp(t, 1.6 + i * 0.5, 3 + i * 0.5), x = [0.02, 0.24, 0.62][i], z = [0.42, 0.5, 0.42][i]; c.seen(hold(t, 1.5 + i * 0.5, 1.9 + i * 0.5, 13.8, 14.5)); if (k < 1) c.walk([0.85, 0.5], [x, z], k); else { const d = hold(t, 7.6, 8, 12.9, 13.3); c.at(x + 0.03 * Math.sin(t * 9.8 + i) * d, 0.05 * Math.abs(Math.sin(t * 9.8 + i)) * d, z, t < 3.2 + i * 0.5 ? 0.3 : lerp(-1.6, 0.2 + Math.sin(t * 4.9 + i) * 0.7, d)); c.arms(0.3 + 2.3 * d * (0.6 + 0.4 * Math.sin(t * 9.8)), 0.3 + 2.3 * d * (0.6 - 0.4 * Math.sin(t * 9.8))) } })
      keys.forEach((k, i) => { const on = rows.some((n, j) => (n - 60) % 11 === i && t > beat(j) && t < beat(j) + 0.26); k.position.y = 0.156 - (on ? 0.01 : 0) }); show(light, hold(t, 6.9, 7.1, 13, 13.4) * (Math.sin(t * 12) > -0.3 ? 1 : 0.3))
      four.forEach((a, i) => { a.seen(hold(t, 2.2 + i * 0.12, 2.5 + i * 0.12, 13.6, 14.2)); a.at(-0.24 + i * 0.2, 0.61 + 0.05 * Math.abs(Math.sin(t * 9.8 + i * 1.5)) * hold(t, 7.4, 7.8, 12.9, 13.3), -0.26, 0); a.arms(0.3 + 2 * hold(t, 7.5, 7.9, 12.9, 13.3) * Math.abs(Math.sin(t * 4.9 + i)), i === 1 ? 2.3 : lerp(0.4, 1.3, hold(t, 2.4, 2.8, 6, 6.4))) })
    },
    idle() { horn.visible = true; receiver.visible = false; show(light, 0); keys.forEach((k) => (k.position.y = 0.156)) },
    focus: 0.1, look: [0, 0.32, 0.1], walk: [[0, 34, 30]], photo: 9.5,
  })
}

/** Nordiska museet: one king of plaster, one of oak. The front of the house looks away from the sea, so one has to go round. */
function king({ kit, root, sound, sparks, act }: Stage) {
  const turn = 2.1, x = -12.85, z = -5.1, hall = nordic(kit, root), base = pad(kit, root, x + Math.sin(turn) * 0.78, z + Math.cos(turn) * 0.78, 1.5, 0.72, turn, '#d9cbb0', '#a89c8a'), g = base
  hall.position.set(x, base.position.y - 0.02, z); hall.rotation.y = turn; hall.scale.setScalar(1.42)
  kit.box(g, '#b9ada0', 0.42, 0.1, 0.34, 0, 0.005, 0); kit.box(g, '#cabeb0', 0.36, 0.04, 0.28, 0, 0.105, 0)
  /** The king in pieces, from below: [what, size, where]. */
  const figure = (paint: (k: 'robe' | 'skin' | 'beard' | 'gold' | 'hat' | 'chair') => string) => { const o = [0, 1, 2, 3, 4, 5].map(() => kit.live(g, 0, 0.145, 0)); kit.box(o[0], paint('chair'), 0.3, 0.17, 0.2, 0, 0, -0.03); kit.box(o[0], paint('chair'), 0.3, 0.42, 0.05, 0, 0, -0.11); kit.box(o[1], paint('robe'), 0.22, 0.2, 0.2, 0, 0, 0.06); for (const s of [-1, 1]) kit.ball(o[1], paint('gold'), 0.045, s * 0.06, 0.02, 0.16, 0.03, 0.06); kit.lathe(o[2], paint('robe'), [[0, 0], [0.14, 0], [0.155, 0.12], [0.1, 0.24], [0, 0.26]], 0, 0.17, 0, 12); kit.box(o[2], paint('gold'), 0.05, 0.22, 0.03, 0, 0.18, 0.125); for (const s of [-1, 1]) { kit.rod(o[3], paint('robe'), [s * 0.13, 0.37, 0], [s * 0.17, 0.22, 0.1], 0.042); kit.ball(o[3], paint('skin'), 0.035, s * 0.165, 0.2, 0.13) } kit.rod(o[3], paint('gold'), [0.165, 0.02, 0.15], [0.165, 0.5, 0.15], 0.014); kit.ball(o[4], paint('skin'), 0.088, 0, 0.5, 0.02); kit.cone(o[4], paint('beard'), 0.085, 0.2, 0, 0, 0, 10).rotation.x = Math.PI - 0.2; o[4].children.at(-1)!.position.set(0, 0.5, 0.05); for (const s of [-1, 1]) kit.ball(o[4], '#241d2b', 0.012, s * 0.032, 0.51, 0.1); kit.disk(o[5], paint('hat'), 0.13, 0.025, 0, 0.565, 0.01, 0.12, 14); kit.disk(o[5], paint('hat'), 0.085, 0.07, 0, 0.585, 0.01, 0.095, 12); kit.ball(o[5], paint('gold'), 0.022, 0.07, 0.6, 0.08); return o }
  const GREY = { robe: '#cfcac0', skin: '#dedad0', beard: '#e9e6de', gold: '#c4bfb4', hat: '#c9c4ba', chair: '#bdb8ad' }, OAK = { robe: '#b07a48', skin: '#c08c58', beard: '#a87040', gold: '#b98450', hat: '#9a6638', chair: '#a06c3c' }, FULL = { robe: '#a8322e', skin: '#eab68c', beard: '#d9a23a', gold: GOLD, hat: '#26365a', chair: '#8a6a34' }
  const plaster = figure((k) => GREY[k]), oak = figure((k) => OAK[k]), gilt = figure((k) => FULL[k]), crumbs = Array.from({ length: 16 }, (_, i) => { const o = kit.live(g); kit.ball(o, i % 2 ? '#dedad0' : '#c4bfb4', 0.02 + 0.02 * dice(i, 3)); return o })
  const tree = kit.live(g, -0.52, 0.01, 0.06); kit.disk(tree, '#6f5a48', 0.045, 0.34, 0, 0, 0, 0.03, 8); for (const [a, b, c, r] of [[0, 0.5, 0, 0.17], [0.13, 0.42, 0.04, 0.12], [-0.13, 0.43, -0.02, 0.13]]) kit.ball(tree, '#6b9f49', r, a, b, c, r * 0.8)
  const young = actor(kit, g, '#a8322e', { trousers: '#3a4660', hair: '#d9a23a', hat: '#26365a', size: 0.5 }), carl = actor(kit, g, '#8a8f98', { trousers: '#4a4650', hair: '#4a3528', hat: '#3a3a44', size: 0.56 }), olga = actor(kit, g, '#5a7a9a', { skirt: '#5a7a9a', hair: '#8a5a3a', size: 0.54 }); kit.rod(carl.R, '#8a6a4c', [0.02, -0.18, 0], [0.02, -0.18, 0.13], 0.011); kit.box(carl.R, '#5a5f68', 0.04, 0.06, 0.04, 0.02, -0.21, 0.13); kit.rod(olga.R, '#c9a06a', [0.02, -0.18, 0.02], [0.02, -0.18, 0.16], 0.008); kit.ball(olga.R, GOLD, 0.02, 0.02, -0.18, 0.17)
  const chip = kit.live(g); kit.box(chip, '#c99a5c', 0.1, 0.05, 0.04); const years = ['1907', '1925'].map((y) => { const o = kit.live(g, 0, 1.0, 0); kit.sign(o, y, 0.13, 0, 0, 0, { bg: '#fbf5e4', ink: '#7a3f35' }); return o })
  const PUT = [7.0, 7.4, 7.8, 8.2, 8.6, 9.6]
  act('nordiska', g, {
    seconds: 16,
    cues: [cue(0.6, () => sound.tune('48:1 55:1', { bpm: 100, voice: 'organ', vol: 0.06 })), cue(2.1, () => sound.hiss({ from: 900, to: 200, dur: 1.3, vol: 0.14 })), ...[2.2, 2.6, 2.9].map((t) => knock(sound, t, 38, 0.2)), cue(4.2, () => sound.note(72, { voice: 'wood', dur: 0.08, vol: 0.14 })), cue(4.8, () => sound.glide(160, 420, { dur: 1.4, vol: 0.06 })), ...PUT.slice(0, 5).map((t) => knock(sound, t + 0.1, 45, 0.2)), cue(9.25, () => sound.note(52, { voice: 'wood', dur: 0.2, vol: 0.3 })), ...[10.4, 10.9, 11.4, 11.9].map((t, i) => cue(t, () => sound.note(67 + i * 3, { voice: 'glass', dur: 0.3, vol: 0.1 }))), cue(12.7, () => { sound.tune('55:.5 60:.5 64:.5 67:1.5', { bpm: 150, voice: 'brass', vol: 0.1 }); sparks.burst(spot(g, 0, 0.9, 0.1), { n: 24, colors: ['#ffe27a', '#ffffff'], up: 0.6 }) })],
    play(t) {
      plaster.forEach((o, i) => { const in_ = ramp(t, 0.3, 0.7), a = 2 + (5 - i) * 0.22, off = ramp(t, a, a + 0.5); show(o, in_ * (1 - off)); o.position.y = 0.145 - 0.25 * off; o.rotation.z = 0.5 * off * (i % 2 ? 1 : -1) })
      crumbs.forEach((o, i) => { const a = 2 + 0.08 * i, k = part(t, a, a + 0.8), s = i * 2.4; show(o, k > 0 ? 1 - ramp(t, 4, 4.6) : 0); o.position.set(Math.cos(s) * (0.1 + 0.3 * k), Math.max(0.03, 0.7 * (1 - k * k)), 0.05 + Math.abs(Math.sin(s)) * (0.05 + 0.2 * k)) })
      // Long ago a boy put something in the ground at Rydboholm.
      young.seen(hold(t, 3.4, 3.8, 5.6, 6)); young.at(-0.36, 0.02, 0.22, -1.9); young.arms(0.3 + 1.2 * hop(t, 3.9, 4.6)); young.d.rotation.x = 0.35 * hop(t, 3.9, 4.6); show(tree, pop(part(t, 4.8, 6.2)) * (1 - ramp(t, 14.8, 15.5))); tree.rotation.z = 0.05 * boing(t, 9, 14, 3)
      oak.forEach((o, i) => { const k = part(t, PUT[i], PUT[i] + 0.3); show(o, k > 0 && t < 10.1 + i * 0.35 ? pop(k) : 0); o.position.y = 0.145 + 0.3 * (1 - ramp(t, PUT[i], PUT[i] + 0.25)) })
      gilt.forEach((o, i) => { show(o, t >= 10.1 + i * 0.35 ? 1 : 1 - ramp(t, 0.05, 0.3)); o.rotation.x = i > 3 ? 0.14 * hop(t, 13, 13.7) + 0.14 * hop(t, 13.7, 14.4) : 0 })
      const c = ramp(t, 8.95, 9.3); chip.visible = t > 8.8 && t < 9.6; chip.position.set(lerp(-0.5, 0, c), lerp(0.45, 0.69, c) + 0.25 * 4 * c * (1 - c), lerp(0.1, 0.1, c)); chip.rotation.z = c * 6.28
      carl.seen(hold(t, 6.3, 6.7, 14.2, 14.8)); carl.at(0.36, 0.02, 0.2, t < 12.3 ? -1.9 : lerp(-1.9, 0.2, ramp(t, 12.3, 12.7))); carl.arms(0.3, t < 9.7 ? 1.5 + 0.7 * Math.sin(t * 15.7) : 0.3); olga.seen(hold(t, 9.7, 10.1, 14.2, 14.8)); olga.at(-0.3, 0.02 + 0.04 * Math.abs(Math.sin(t * 6)) * hold(t, 10.1, 10.3, 12, 12.2), 0.28, t < 12.3 ? 2.3 : lerp(2.3, 0, ramp(t, 12.3, 12.7))); olga.arms(0.3, t < 12.2 ? 1.9 + 0.7 * Math.sin(t * 9) : 0.4)
      years.forEach((y, i) => show(y, pop(part(t, [0.6, 10.3][i], [0.9, 10.6][i])) * (1 - ramp(t, [1.9, 14.6][i], [2.2, 15][i]))))
    },
    focus: 0.1, look: [0, 0.42, 0.05], walk: [[0, 140, 25]], photo: 13.3,
  })
}

/** Junibacken: first everybody else, and then the little train. */
function train({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -15, -5.55, 1.5, 1.05, 0.12, '#d9cbb0', '#a89c8a'), wall = '#f0d27a'
  kit.box(g, wall, 1.2, 0.36, 0.36, 0, 0.01, -0.3); panes(kit, kit.group(g, 0, 0.01, -0.3), 1.2, 0.36, [0.06, 0.22], 9, 3, [0.07, 0.08]); kit.cut(g, '#b5533f', [[-0.24, 0], [0.24, 0], [0, 0.17]], 1.24, 0, 0.37, -0.3).rotation.y = Math.PI / 2; kit.sign(g, 'JUNIBACKEN', 0.1, 0, 0.3, -0.03, { bg: '#b5533f', ink: '#fff6df' })
  // Houses out of other people's books.
  const homes = [0, 1, 2, 3, 4].map((i) => { const o = kit.live(g, -0.6 + i * 0.3, 0.01, -0.03), c = ['#6fb0c9', '#e88a4a', '#8fc05a', '#c97aa0', '#f2c23a'][i]; if (i === 0) { kit.disk(o, c, 0.07, 0.22, 0, 0, 0, 0.065, 12); kit.cone(o, '#b5533f', 0.09, 0.13, 0, 0.22, 0, 12) } else if (i === 2) { kit.ball(o, '#e0503c', 0.11, 0, 0.17, 0, 0.07); kit.disk(o, WHITE, 0.045, 0.16) } else kit.house(o, c, 0, 0, { w: 0.15, d: 0.13, h: 0.13, roof: ['', '#5f6a66', '', '#4b5058', '#b5533f'][i], chimney: i === 1, pitch: 0.7 }); return o })
  // Scenery of paper along the line: a red cottage, a wood with a robber's castle, a mountain with something in it, and a crooked yellow house.
  const back = kit.live(g, 0, 0.01, -0.02), sky = ['#9fd0e6', '#7fa88a', '#5a4a6a', '#9fd0e6']; sky.forEach((c, i) => kit.box(back, c, 0.34, 0.42, 0.015, -0.51 + i * 0.34, 0, 0)); kit.house(back, '#9b3a2c', -0.51, 0.07, { w: 0.16, d: 0.1, h: 0.12, roof: '#5a4a4a' }); for (const [x, h] of [[-0.29, 0.26], [-0.2, 0.2], [-0.05, 0.24]]) kit.spruce(back, x, 0.05, h, 0, { color: '#2f6b4a' }); kit.box(back, '#8d8a88', 0.09, 0.26, 0.05, -0.13, 0, 0.04); for (const s of [-1, 1]) kit.box(back, '#8d8a88', 0.03, 0.04, 0.05, -0.13 + s * 0.03, 0.26, 0.04); kit.cut(back, '#3f3448', [[-0.15, 0], [0.15, 0], [0.09, 0.2], [0.02, 0.33], [-0.06, 0.22]], 0.04, 0.17, 0, 0.03); { const v = kit.group(back, 0.52, 0, 0.08); v.rotation.z = -0.04; kit.house(v, '#f2c23a', 0, 0, { w: 0.19, d: 0.12, h: 0.17, roof: '#5f9a7a', trim: '#ffffff' }); kit.box(v, '#7fb7c9', 0.06, 0.1, 0.06, 0.1, 0.1, 0.03) }
  const dragon = kit.live(g, 0.17, 0.14, 0.07), green = '#5f9a48'; kit.ball(dragon, green, 0.085, 0, 0.06, 0, 0.065, 0.08); kit.ball(dragon, green, 0.06, 0, 0.05, 0.07, 0.035, 0.06); for (const s of [-1, 1]) { kit.ball(dragon, '#ffe27a', 0.018, s * 0.035, 0.1, 0.055); kit.cone(dragon, '#e9dcc0', 0.014, 0.05, s * 0.045, 0.11, 0, 6) } const jaw = kit.live(dragon, 0, 0.03, 0.02); kit.ball(jaw, '#4f8a3c', 0.055, 0, 0, 0.045, 0.02, 0.06)
  const rail = kit.live(g); for (const z of [0.265, 0.325]) kit.rod(rail, '#8a8f98', [-0.74, 0.5, z], [0.74, 0.5, z], 0.007)
  const cars = [0, 1].map((i) => { const o = kit.live(g); kit.box(o, i ? '#3f7fc0' : '#d2483a', 0.24, 0.085, 0.14); kit.box(o, GOLD, 0.25, 0.015, 0.15, 0, 0.075, 0); for (const x of [-0.1, 0.1]) kit.rod(o, '#4a4f58', [x, 0.08, -0.05], [x, 0.33, -0.05], 0.006); const kids = [-1, 1].map((s) => { const k = actor(kit, o, ['#f2c23a', '#8fc05a', '#e77fa8', '#ffffff'][i * 2 + (s > 0 ? 1 : 0)], { hair: ['#e2c07a', '#b5533a', '#8a5a3a', '#4a3528'][i * 2 + (s > 0 ? 1 : 0)], size: 0.36 }); k.at(s * 0.055, 0.0, 0.01, 0); return k }); return { o, kids } })
  const astrid = actor(kit, g, '#4f7a8a', { skirt: '#4f7a8a', hair: '#c9c4ba', size: 0.6 }), man = actor(kit, g, '#c89a4a', { trousers: '#3a4660', hair: '#8a5a3a', size: 0.62 }), plan = kit.live(man.L, 0, -0.18, 0.06); kit.sign(plan, 'ASTRID', 0.09, 0, 0, 0, { bg: '#fffaf0', ink: '#b5533f' })
  const X = (t: number) => lerp(-0.44, 0.6, ramp(t, 6.2, 12.4)), ROAR = 9.55
  act('junibacken', g, {
    seconds: 15.5,
    cues: [...[1.1, 1.4].map((t) => cue(t, () => sound.note(64, { voice: 'wood', dur: 0.1, vol: 0.14 }))), cue(2, () => sound.glide(420, 300, { dur: 0.25, vol: 0.06 })), ...[0, 1, 2, 3, 4].map((i) => cue(2.9 + i * 0.3, () => sound.note(67 + [0, 2, 4, 7, 9][i], { voice: 'wood', dur: 0.14, vol: 0.18 }))), cue(5.9, () => sound.tune('79:.5 79:.5', { bpm: 200, voice: 'bell', vol: 0.1 })), ...Array.from({ length: 9 }, (_, i) => cue(6.4 + i * 0.35, () => sound.note([60, 64, 67, 65][i % 4], { voice: 'glass', dur: 0.25, vol: 0.09 }))), cue(ROAR, () => { sound.glide(190, 60, { dur: 0.9, vol: 0.14 }); sound.hiss({ from: 300, to: 900, dur: 0.7, vol: 0.12 }) }), cue(ROAR + 0.15, () => sound.glide(900, 1400, { dur: 0.35, vol: 0.05 })), cue(12.5, () => { sound.tune('67:.5 72:.5 76:.5 79:1', { bpm: 190, voice: 'glass', vol: 0.15 }); sparks.burst(spot(g, 0.5, 0.55, 0.3), { n: 20, colors: ['#f2c23a', '#e0503c', '#ffffff'], up: 0.6 }) })],
    play(t) {
      const stage = hold(t, 5, 5.7, 14.3, 15); man.seen(hold(t, 0.1, 0.5, 5, 5.5)); man.at(-0.17, 0.01, 0.3, lerp(0.9, 0.3, ramp(t, 2.3, 2.7))); man.arms(t < 2.3 ? 1.5 : 0.4, 0.3 + 2 * hop(t, 3.2, 3.9)); plan.visible = t < 2.4; plan.rotation.x = 1.5
      astrid.seen(hold(t, 0.1, 0.5, 5, 5.5)); astrid.at(0.17, 0.01, 0.3, lerp(-0.9, -0.2, ramp(t, 2.6, 3))); astrid.arms(0.3, 0.4 + 2.0 * hold(t, 1.7, 2, 4.6, 4.9) + 0.25 * Math.sin(t * 13) * hold(t, 1.9, 2.1, 2.7, 2.9))
      homes.forEach((h, i) => show(h, pop(part(t, 2.9 + i * 0.3, 3.3 + i * 0.3)) * (1 - ramp(t, 5, 5.5)))); show(back, 1); back.visible = stage > 0.01; back.scale.y = Math.max(0.01, stage); show(rail, stage > 0.5 ? 1 : 0)
      cars.forEach(({ o, kids }, i) => { const x = X(t) - i * 0.27; show(o, hold(t, 5.7, 6.1, 14, 14.6)); o.position.set(x, 0.17 + 0.008 * Math.sin(t * 5 + i), 0.33); const fear = hold(t, ROAR + 0.05 + i * 0.1, ROAR + 0.2 + i * 0.1, ROAR + 1.1, ROAR + 1.4), joy = hold(t, 12.4, 12.7, 13.9, 14.2); kids.forEach((k, j) => { k.d.rotation.y = t < 12.2 ? Math.PI - 0.2 : Math.PI * (1 - ramp(t, 12.2, 12.5)); k.d.position.y = 0.03 * Math.abs(Math.sin(t * 20 + j)) * fear + 0.03 * Math.abs(Math.sin(t * 9 + j)) * joy; k.arms(0.3 + 2.6 * Math.max(fear, joy)) }) })
      // Too near. Somebody has a word with the dragon.
      const out = hold(t, ROAR - 0.25, ROAR, ROAR + 1.2, ROAR + 1.9), rest = ramp(t, ROAR - 0.2, ROAR); show(dragon, stage * rest * lerp(0.5, 1.5, out)); dragon.position.set(0.17, 0.14 + 0.05 * out, 0.05 + 0.1 * out); jaw.rotation.x = 0.7 * out * (0.8 + 0.2 * Math.sin(t * 30))
    },
    focus: 0.1, look: [0, 0.28, 0.1], walk: [[0, -34, 22]], photo: 10,
  })
}

/** The Biological Museum: the front opens, and the sun goes over. */
function daylight({ kit, root, sound, act }: Stage) {
  const g = pad(kit, root, -9.45, -1.75, 1.3, 1.2, 0.1, '#a9b56e', '#8f8a7e'), tar = '#5a3d2c', dark = '#4a3226'
  const front = kit.live(g), body = kit.live(g, 0, 0.01, -0.12)
  kit.box(body, tar, 0.96, 0.34, 0.03, 0, 0, -0.33); for (const s of [-1, 1]) kit.box(body, tar, 0.03, 0.34, 0.68, s * 0.465, 0, 0); kit.box(front, tar, 0.96, 0.34, 0.03, 0, 0.01, 0.23); kit.box(front, '#8a5a3c', 0.16, 0.24, 0.045, 0, 0.01, 0.235); kit.cut(front, '#8a5a3c', [[-0.16, 0], [0.16, 0], [0, 0.17]], 0.06, 0, 0.25, 0.25); for (const s of [-1, 1]) for (const k of [0.17, 0.33]) kit.box(front, kit.window, 0.07, 0.1, 0.036, s * k, 0.13, 0.23)
  const roof = kit.live(g, 0, 0.35, -0.12); ridge(kit, roof, dark, 1.06, 0.84, 0.26, 0); ridge(kit, roof, tar, 0.72, 0.5, 0.2, 0.17); kit.box(roof, dark, 0.3, 0.16, 0.3, 0, 0.3, 0); kit.cone(roof, dark, 0.25, 0.28, 0, 0.45, 0, 4).rotation.y = Math.PI / 4; kit.box(roof, tar, 0.12, 0.1, 0.12, 0, 0.64, 0); kit.cone(roof, dark, 0.12, 0.28, 0, 0.72, 0, 4).rotation.y = Math.PI / 4; for (const s of [-1, 1]) { const h = kit.rod(roof, tar, [s * 0.5, 0.24, 0], [s * 0.64, 0.38, 0], 0.014); h.name = 'dragon head' } for (const s of [-0.2, 0.2]) kit.box(roof, kit.window, 0.16, 0.012, 0.2, s, 0.235, 0.17).rotation.x = 0.72
  // Three paintings of the same landscape, one behind the other: noon, evening and night.
  const inside = kit.live(g, 0, 0.01, -0.12), views = ([['#a9d6ea', '#7fa86a', '#4f8a55'], ['#f0a860', '#8a8a5a', '#4a6a48'], ['#1d2644', '#26353a', '#1a2a2c']] as const).map(([sky, hill, wood]) => { const o = kit.live(inside); kit.box(o, sky, 0.9, 0.44, 0.012, 0, 0, -0.3); for (const s of [-1, 1]) kit.box(o, sky, 0.012, 0.44, 0.56, s * 0.44, 0, -0.03); kit.cut(o, hill, [[-0.44, 0], [0.44, 0], [0.44, 0.14], [0.2, 0.22], [0, 0.13], [-0.24, 0.26], [-0.44, 0.12]], 0.012, 0, 0, -0.285); kit.box(o, wood, 0.88, 0.02, 0.6, 0, 0, 0); for (let i = 0; i < 5; i++) kit.cone(o, wood, 0.06, 0.2, -0.36 + i * 0.18, 0.02, -0.22 - 0.02 * (i % 2), 7); return o })
  const elk = kit.live(inside, -0.24, 0.02, -0.06), brown = '#6b4a34'; kit.ball(elk, brown, 0.085, 0, 0.15, 0, 0.055, 0.045); for (const [x, z] of [[-0.05, -0.02], [-0.05, 0.02], [0.05, -0.02], [0.05, 0.02]]) kit.rod(elk, '#a89880', [x, 0, z], [x, 0.13, z], 0.009); kit.ball(elk, brown, 0.04, 0.11, 0.2, 0, 0.03, 0.026); for (const s of [-1, 1]) kit.cut(elk, '#c9b08a', [[0, 0], [0.03, 0.05], [0.06, 0.05], [0.03, 0], [0, -0.01]], 0.008, 0.09, 0.22, s * 0.03)
  const fox = kit.live(inside), red = '#c8642c'; kit.ball(fox, red, 0.05, 0, 0.06, 0, 0.026, 0.024); kit.ball(fox, red, 0.026, 0.055, 0.08, 0); kit.cone(fox, '#f4efe2', 0.014, 0.035, 0.075, 0.075, 0, 7).rotation.z = -1.5; for (const s of [-1, 1]) kit.cone(fox, '#3a2a24', 0.01, 0.025, 0.05, 0.1, s * 0.014, 5); kit.ball(fox, red, 0.04, -0.07, 0.07, 0, 0.018, 0.018); for (const x of [-0.03, 0.03]) kit.rod(fox, '#3a2a24', [x, 0, 0.01], [x, 0.05, 0.01], 0.006)
  const owl = kit.live(inside, 0.34, 0.02, -0.12); kit.disk(owl, '#5a4636', 0.025, 0.16, 0, 0, 0, 0.02, 7); kit.ball(owl, '#a89880', 0.04, 0, 0.21, 0, 0.055); const eyes = kit.live(owl); for (const s of [-1, 1]) kit.ball(eyes, kit.lit('#ffd24a'), 0.013, s * 0.016, 0.235, 0.036)
  const swan = kit.live(inside, 0.05, 0.03, -0.1); kit.ball(swan, '#ffffff', 0.06, 0, 0.04, 0, 0.035, 0.035); kit.tube(swan, '#ffffff', [[0.05, 0.05, 0], [0.085, 0.1, 0], [0.065, 0.15, 0], [0.09, 0.16, 0]], 0.012)
  const man = actor(kit, g, '#3f6f9f', { hat: '#c9b08a', trousers: '#4a4650', size: 0.5 }), sun = kit.live(g); kit.ball(sun, kit.lit('#ffdf7a'), 0.07); kit.halo(sun, '#ffcf6a', 0.7, 0, 0, 0, { always: true, strength: 0.5 }); const moon = kit.live(g); kit.ball(moon, kit.lit('#dfe6f5'), 0.045)
  const FOX: [number, number, number, number][] = [[0.2, 0.03, 0.12, Math.PI], [-0.02, 0.03, 0.16, 0.2]]
  act('biologiska', g, {
    seconds: 15,
    cues: [cue(0.5, () => sound.glide(120, 200, { dur: 1, vol: 0.07 })), ...[2.4, 3, 3.7].map((t, i) => cue(t, () => sound.note(76 + i * 3, { voice: 'glass', dur: 0.3, vol: 0.08 }))), ...[2.1, 2.45, 2.8].map((t) => knock(sound, t, 42, 0.08)), cue(7.6, () => sound.tune('64:1 60:1', { bpm: 90, voice: 'organ', vol: 0.05 })), cue(9.6, () => sound.glide(420, 340, { dur: 0.5, vol: 0.06 })), cue(10.2, () => sound.glide(420, 330, { dur: 0.8, vol: 0.06 })), cue(11.4, () => sound.hiss({ from: 1500, to: 900, dur: 0.15, vol: 0.06 })), cue(12.3, () => sound.note(88, { voice: 'wood', dur: 0.06, vol: 0.1 }))],
    play(t) {
      const open = hold(t, 0.2, 1.4, 13.3, 14.5), day = part(t, 1.6, 8.6), a = Math.PI * (0.08 + 0.9 * day), n = part(t, 9, 13); roof.position.y = 0.35 + 0.55 * open; roof.rotation.z = 0.1 * open; front.position.y = -0.37 * open; front.visible = open < 0.98; inside.visible = open > 0.02
      views[0].visible = t < 5.9; views[1].visible = t >= 5.9 && t < 8.4; views[2].visible = t >= 8.4 && t < 13.4; if (t >= 13.4) views[0].visible = true
      show(sun, hold(t, 1.5, 1.9, 8.2, 8.6)); sun.position.set(-0.85 * Math.cos(a), 0.35 + 0.62 * Math.sin(a), -0.15); show(moon, hold(t, 8.8, 9.2, 12.9, 13.3)); moon.position.set(-0.6 + 0.9 * n, 0.66 + 0.25 * Math.sin(n * Math.PI), -0.3)
      const here = hold(t, 1.2, 1.6, 13, 13.5), look = t < 7.8 ? Math.PI - 0.9 * Math.cos(t * 0.9) : t < 11.6 ? lerp(Math.PI, 0.2, ramp(t, 9.4, 9.8)) : lerp(0.2, Math.PI + 0.4, ramp(t, 11.6, 11.8)); man.seen(here); man.at(0.26, 0.01 + 0.05 * hop(t, 11.8, 12.1), 0.27, look); man.arms(0.3, t > 2.4 && t < 7 ? 1.3 * Math.abs(Math.sin(t * 0.9)) : t > 11.8 ? 1.4 * hold(t, 11.9, 12.1, 12.8, 13) : 0.3)
      // Nobody has moved. Nobody has moved at all.
      const k = t > 9.9 && t < 13.4 ? 1 : 0, [x, y, z, r] = FOX[k]; fox.position.set(x, y, z); fox.rotation.y = r; elk.rotation.y = k ? -0.7 : 0; owl.rotation.y = k ? 0.5 : -0.5; show(eyes, t > 8.5 && t < 13.3 && !(t > 11 && t < 11.15) ? 1.3 : 0); swan.rotation.y = k ? Math.PI : 0
    },
    idle() { inside.visible = false; front.visible = true },
    focus: 0.095, look: [0, 0.32, 0.05], walk: [[0, 12, 27]], photo: 4.4,
  })
}

/** Solliden: everybody knows the words. */
function singalong({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -5.7, 0.35, 2.0, 1.55, 0.3, '#c9b896', '#8f8a80')
  kit.box(g, '#8a5a3c', 1.1, 0.12, 0.44, 0, 0.01, -0.48); kit.box(g, '#b98a5c', 1.12, 0.015, 0.46, 0, 0.13, -0.48); kit.box(g, '#3f6f8a', 1.05, 0.5, 0.03, 0, 0.13, -0.69); for (let i = 0; i < 9; i++) kit.box(g, i % 2 ? '#4f86a3' : '#5f9ab8', 0.1, 0.48, 0.034, -0.44 + i * 0.11, 0.14, -0.685); for (const s of [-1, 1]) for (const z of [-0.3, -0.68]) kit.rod(g, WHITE, [s * 0.53, 0.13, z], [s * 0.53, 0.68, z], 0.015); const top = kit.cut(g, '#f4f1e6', [[-0.62, 0], [0.62, 0], [0.5, 0.1], [0.25, 0.17], [0, 0.19], [-0.25, 0.17], [-0.5, 0.1]], 0.52, 0, 0.67, -0.47); top.castShadow = false; for (let i = 0; i < 7; i++) kit.ball(g, kit.glow(['#ffd24a', '#ff8a70', '#9fe0ff'][i % 3], ['#ffd24a', '#ff8a70', '#9fe0ff'][i % 3]), 0.022, -0.48 + i * 0.16, 0.655, -0.24)
  const cam = kit.group(g, 0.85, 0.01, -0.1); for (const a of [0.4, 2.5, 4.6]) kit.rod(cam, '#3a3a44', [Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07], [0, 0.2, 0], 0.007); kit.box(cam, '#3a3a44', 0.14, 0.07, 0.07, 0, 0.2, 0).rotation.y = 0.9
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#e88a4a', '#8a6ac0'], rows = [0, 1, 2].map((r) => { const o = kit.live(g, 0, 0.01, 0.06 + r * 0.23); for (let i = 0; i < 10; i++) { const a = actor(kit, o, COATS[(i * 3 + r) % 8], { hair: ['#e2c07a', '#8a5a3a', '#d9d4ca', '#4a3528'][(i + r) % 4], hat: (i + r) % 5 === 2 ? '#f1ede2' : undefined, skirt: i % 3 === 1 ? COATS[(i + r * 2) % 8] : undefined, size: 0.4 }); a.at(-0.72 + i * 0.16 + (r % 2) * 0.05, 0, 0, Math.PI); a.d.userData.live = false; a.L.userData.live = a.R.userData.live = false; a.arms(2.5, 2.5) } return o })
  const leader = actor(kit, g, '#2f6fd0', { trousers: '#2f3440', hair: '#8a5a3a', size: 0.62 }); kit.rod(leader.L, '#26262e', [0, -0.2, 0], [0, -0.12, 0.06], 0.012)
  const YARN = ['#d2483a', '#3f9a6c', '#f2c23a', '#c97aa0', '#3f7fc0', '#e88a4a'], gifts = Array.from({ length: 9 }, (_, i) => { const o = kit.live(g), c = YARN[i % 6]; if (i % 3 === 0) { kit.ball(o, c, 0.06, 0, 0.03, 0, 0.055); kit.disk(o, WHITE, 0.063, 0.025, 0, -0.01, 0, 0.063, 12); kit.ball(o, WHITE, 0.022, 0, 0.09, 0) } else if (i % 3 === 1) { kit.ball(o, c, 0.035, 0, 0.03, 0, 0.05, 0.02); kit.ball(o, c, 0.015, 0.035, 0.02, 0, 0.025, 0.013); kit.box(o, WHITE, 0.06, 0.02, 0.035, 0, -0.03, 0) } else { kit.box(o, c, 0.045, 0.1, 0.035); kit.box(o, c, 0.1, 0.035, 0.035, 0.025, 0, 0); kit.box(o, WHITE, 0.05, 0.02, 0.04, 0, 0.09, 0) } return o })
  const notes = Array.from({ length: 12 }, (_, i) => { const o = kit.live(g), c = YARN[i % 6]; kit.ball(o, c, 0.032, 0, 0, 0, 0.024, 0.014); kit.rod(o, c, [0.027, 0, 0], [0.027, 0.12, 0], 0.006); kit.box(o, c, 0.045, 0.02, 0.01, 0.048, 0.1, 0); return o })
  const years = ['1935', '1956', '1979'].map((y) => { const o = kit.live(g, 0, 0.94, -0.42); kit.sign(o, y, 0.14, 0, 0, 0, { bg: '#fbf5e4', ink: '#2f5a7a' }); return o }), SONG = [60, 60, 64, 67, 67, 65, 64, 62, 62, 65, 69, 67, 65, 64, 64, 67, 72, 71, 69, 67, 65, 62, 64, 62, 60], at = (i: number) => 1 + i * 0.46
  act('solliden', g, {
    seconds: 15,
    cues: [...SONG.map((n, i) => cue(at(i), () => { sound.note(n, { voice: 'organ', dur: 0.42, vol: 0.05 }); sound.note(n + 12, { voice: 'glass', dur: 0.3, vol: 0.05 }); if (i % 3 === 0) sound.note(n - 24, { voice: 'wood', dur: 0.15, vol: 0.14 }) })), cue(13, () => { sound.tune('60:.3 64:.3 67:.3 72:1.5', { bpm: 170, voice: 'brass', vol: 0.08 }); sparks.burst(spot(g, 0, 0.8, -0.2), { n: 30, colors: YARN, up: 0.8 }) })],
    play(t) {
      const sing = hold(t, 0.7, 1.3, 12.8, 13.4); rows.forEach((r, i) => { r.position.x = 0.045 * Math.sin(t * 3.41 + i * Math.PI) * sing; r.position.y = 0.01 + 0.02 * Math.abs(Math.sin(t * 6.83)) * sing + 0.06 * hop(t, 13 + i * 0.08, 13.4 + i * 0.08) })
      leader.seen(hold(t, 0.1, 0.5, 14.2, 14.8)); leader.at(0.3 * Math.sin(t * 0.8) * sing, 0.145 + 0.03 * Math.abs(Math.sin(t * 6.83)) * sing, -0.36, 0.2 * Math.sin(t * 1.3)); leader.arms(2.0, 1.6 + 0.9 * Math.sin(t * 6.83) * sing)
      // They had nothing to do while they waited, so they knitted.
      gifts.forEach((o, i) => { const a = 5.2 + i * 0.3, k = part(t, a, a + 0.8), x0 = -0.6 + 1.2 * dice(i, 7), worn = i % 3 === 0 && i < 1, x1 = worn ? leader.d.position.x : -0.45 + (i % 9) * 0.115, y1 = worn ? leader.d.position.y + 0.315 : 0.165, z1 = worn ? -0.36 : -0.31; show(o, k > 0 ? 1 - ramp(t, 14, 14.5) : 0, 1.15); o.position.set(lerp(x0, x1, k), lerp(0.25, y1, k) + 0.5 * 4 * k * (1 - k), lerp(0.2, z1, k)); o.rotation.z = (1 - k) * 7 })
      notes.forEach((o, i) => { const k = ((t * 0.32 + i / 12) % 1), s = i * 2.4; show(o, Math.sin(k * Math.PI) * sing); o.position.set(-0.75 + 1.5 * dice(i, 4) + 0.05 * Math.sin(t * 2 + s), 0.3 + 0.75 * k, 0.1 + 0.4 * dice(i, 5)) })
      years.forEach((y, i) => show(y, pop(part(t, [0.9, 4.8, 9][i], [1.2, 5.1, 9.3][i])) * (1 - ramp(t, [4.4, 8.6, 12.6][i], [4.7, 8.9, 12.9][i]))))
    },
    focus: 0.115, look: [0, 0.34, -0.1], walk: [[0, 14, 27]], photo: 8,
  })
}

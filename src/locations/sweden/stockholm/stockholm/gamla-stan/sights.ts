// The big things of the old town, and what happens there when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { flag, show } from '../../../shared'
import { COPPER, GOLD, SLATE, STONE, WHITE, german, hip, palace, panes, ridge, storkyrkan } from '../models'
import { actor, cue, type Stage } from './cast'
import { G, H, house } from './ground'

const v3 = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export function sights(s: Stage) { well(s); suns(s); book(s); carillon(s); spire(s); garage(s); soup(s); yacht(s) }

/** Stortorget: the old exchange, the red house and the green one, and a well with a past. */
function well({ kit, root, sound, sparks, act }: Stage) {
  const Y = H(4.3, 0.2), wy = H(3.85, -1.75)
  // Börshuset, where the Nobel Prize Museum is.
  const b = kit.group(root, 3.85, wy, -1.72); b.rotation.y = 0.05; kit.box(b, '#e9d3a3', 2.1, 1.2, 1.05, 0, -0.4, 0); panes(kit, b, 2.1, 1.05, [0.1, 0.46], 9, 4, [0.1, 0.22]); kit.box(b, WHITE, 2.16, 0.04, 1.11, 0, 0.78, 0); hip(kit, b, SLATE, 2.12, 1.07, 0.22, 0.81, 0.72)
  kit.box(b, '#e9d3a3', 0.62, 1.2, 1.15, 0, -0.35, 0); for (const x of [-0.19, 0, 0.19]) { kit.box(b, kit.window, 0.1, 0.26, 1.16, x, 0.44, 0); kit.box(b, '#5b4636', 0.1, 0.24, 1.16, x, 0, 0) } kit.cut(b, WHITE, [[-0.34, 0], [0.34, 0], [0, 0.17]], 1.18, 0, 0.84, 0); kit.disk(b, '#e9d3a3', 0.16, 0.24, 0, 1.0, 0, 0.16, 12); kit.lathe(b, COPPER, [[0.19, 0], [0.16, 0.08], [0.07, 0.14], [0.05, 0.26], [0, 0.36]], 0, 1.24, 0, 12)
  // The two everybody takes a picture of: red with white stones, and green.
  const tall = (z: number, wall: string, w: number, i: number) => { const g = house(kit, root, w, 1.02, 0.62, i, { wall, gable: true, shop: true }); g.position.set(2.62, Y - 0.02, z); g.rotation.y = Math.PI / 2 + 0.06; return g }
  const red = tall(0.26, '#b04a34', 0.62, 2); tall(-0.36, '#d9a050', 0.56, 5); tall(0.9, '#7d9a72', 0.6, 8)
  for (let f = 1; f < 5; f++) for (let k = 0; k < 4; k++) kit.box(red, '#f6efdf', 0.035, 0.035, 0.66, ((k + 0.5) / 4 - 0.5) * 0.56 + 0.055, f * 0.2 + 0.1, 0)
  const sq = (x: number, z: number, wall: string, i: number, turn: number, w = 0.66) => { const g = house(kit, root, w, 0.92, 0.6, i, { wall }); g.position.set(x, Y - 0.02, z); g.rotation.y = turn }
  sq(5.85, 0.64, '#e3b35a', 3, -Math.PI / 2); sq(5.85, 1.34, '#c8673c', 7, -Math.PI / 2)
  kit.disk(root, '#cabda8', 1.5, 0.055, 4.25, Y, 0.3, 1.5, 40); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; kit.box(root, '#a89c88', 0.9, 0.006, 0.03, 4.25 + Math.cos(a) * 1.0, Y + 0.053, 0.3 + Math.sin(a) * 1.0).rotation.y = -a }

  const g = kit.live(root, 4.15, Y + 0.052, 0.25), w = kit.live(g), stone = '#d8cfbc', grey = '#a39b8c'
  kit.disk(g, grey, 0.46, 0.03, 0, 0, 0, 0.45, 8); const hole = kit.live(g); kit.disk(hole, '#3a342f', 0.3, 0.012, 0, 0.028, 0, 0.3, 20)
  kit.disk(w, stone, 0.32, 0.52, 0, 0.04, 0, 0.3, 8); kit.disk(w, grey, 0.36, 0.05, 0, 0.55, 0, 0.34, 8); kit.disk(w, stone, 0.17, 0.26, 0, 0.6, 0, 0.16, 16); kit.disk(w, grey, 0.2, 0.03, 0, 0.85, 0); kit.lathe(w, grey, [[0.05, 0], [0.04, 0.05], [0.1, 0.13], [0.09, 0.2], [0.04, 0.24], [0, 0.3]], 0, 0.87, 0, 12)
  const jets: T.Object3D[] = []
  for (let i = 0; i < 4; i++) { const q = kit.group(w); q.rotation.y = (i / 4) * TAU; kit.ball(q, '#b98a4a', 0.055, 0, 0.36, 0.31, 0.06, 0.05); kit.box(q, '#5b4636', 0.12, 0.3, 0.02, 0.0, 0.05, 0.285).visible = false; kit.rod(q, '#33363c', [0.13, 0.5, 0.27], [0.2, 0.26, 0.36], 0.013); kit.ball(q, '#33363c', 0.026, 0.2, 0.25, 0.36); kit.box(q, grey, 0.2, 0.05, 0.14, 0, 0.04, 0.39); const j = kit.live(q, 0, 0.34, 0.36); kit.tube(j, '#a9dcec', [[0, 0, 0], [0, -0.07, 0.035], [0, -0.25, 0.045]], 0.014); jets.push(j) }
  const maid = actor(kit, g, '#4a6f9a', { skirt: '#4a6f9a', scarf: '#f4efe2' }), boy = actor(kit, g, '#a8713c', { trousers: '#5b4636', hat: '#5b4636', size: 0.54 }), pails = [maid, boy].map((a) => { const p = kit.live(a.R, 0.02, -0.19, 0); kit.disk(p, '#8a6a4c', 0.05, 0.1, 0, -0.12, 0, 0.065, 12); return p })
  const men = [0, 1, 2, 3].map((i) => actor(kit, g, ['#7a5a42', '#5a6a78', '#8a4a3a', '#6a7a52'][i], { hat: '#2b2a33', trousers: '#3a3a44' })), poles = kit.live(g); for (const x of [-0.37, 0.37]) kit.rod(poles, '#b98a55', [x, 0.1, -0.62], [x, 0.1, 0.62], 0.02)
  const years = ['1854', '1857', '1953'].map((n) => { const o = kit.live(g, -0.05, 1.42, 0); kit.sign(o, n, 0.3, 0, 0, 0, { bg: '#fbf5e4', ink: '#7a3f35' }); return o })
  act('well', g, {
    seconds: 15,
    cues: [cue(0.4, () => sound.hiss({ from: 2600, to: 1800, dur: 1.6, vol: 0.06 })), cue(2.6, () => sound.glide(900, 180, { dur: 0.9, vol: 0.06 })), cue(3.6, () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.2 })), cue(4.1, () => sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.2 })), ...[5.7, 6.1, 6.5, 6.9, 7.3, 10.2, 10.6, 11, 11.4].map((t, i) => cue(t, () => sound.note(36 + (i % 2) * 3, { voice: 'wood', dur: 0.1, vol: 0.15 }))), cue(8.3, () => sound.glide(520, 400, { dur: 0.7, vol: 0.03 })), cue(12, () => sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.3 })), cue(12.4, () => { sound.hiss({ from: 1600, to: 2800, dur: 1.5, vol: 0.08 }); sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 190, voice: 'brass', vol: 0.11 }); sparks.burst(g.localToWorld(v3(0, 1, 0)), { n: 30, colors: ['#a9dcec', '#ffffff', '#fbcb16'], up: 1 }) })],
    play(t) {
      const away = ramp(t, 5.4, 7.6), back = ramp(t, 9.9, 11.8), x = 3.9 * (away - back), up = 0.1 * (hold(t, 5, 5.4, 7.6, 7.7) + hold(t, 9.8, 9.9, 11.8, 12)), gone = t > 7.6 && t < 9.9
      w.position.set(x, up, -0.68 * Math.min(1, Math.abs(x) * 1.2)); w.visible = !gone; w.rotation.z = (away > 0 && away < 1) || (back > 0 && back < 1) ? 0.03 * Math.sin(t * 15) : 0
      const wet = 1 - ramp(t, 2.3, 3.2) + ramp(t, 12.3, 12.7); jets.forEach((j, i) => { j.visible = wet > 0.02; j.scale.set(Math.min(1, wet), lerp(0.1, 1, Math.min(1, wet)) + 0.04 * Math.sin(t * 20 + i), Math.min(1, wet)) })
      show(hole, hold(t, 5.4, 5.8, 11.6, 11.9))
      const early = hold(t, 0.1, 0.5, 5, 5.5), happy = hold(t, 12.2, 12.5, 14.3, 14.8), here = Math.max(early, happy); maid.seen(here); boy.seen(here); maid.at(-0.1, 0.03 + 0.05 * happy * Math.abs(Math.sin(t * 9)), 0.62, lerp(Math.PI - 0.3, 0.3, hold(t, 3.3, 3.6, 4.7, 5))); boy.at(0.34, 0.03 + 0.06 * happy * Math.abs(Math.sin(t * 9 + 1)), 0.58, lerp(Math.PI + 0.4, -0.3, hold(t, 3.9, 4.2, 4.7, 5)))
      const shake = hold(t, 3.3, 3.5, 4.5, 4.7), cheer = 1.4 * happy; maid.arms(0.2 + cheer, 1 + 1.2 * shake + cheer); boy.arms(0.2 + cheer, 1 + 1.3 * shake + cheer); pails.forEach((p, i) => { p.rotation.x = 1 + shake * (i ? 1.4 : 1.5) + cheer })
      const work = Math.max(hold(t, 4.6, 5, 7.6, 7.7), hold(t, 9.8, 9.9, 12, 12.6)); poles.visible = work > 0.5 && !gone; poles.position.copy(w.position); men.forEach((m, i) => { const a = i % 2 ? 0.37 : -0.37, b = i < 2 ? -0.6 : 0.6; m.seen(work); m.at(w.position.x + a, 0.03 + (x > 0.02 && x < 3.88 ? 0.02 * Math.abs(Math.sin(t * 9 + i)) : 0), w.position.z + b, t > 9.8 ? -Math.PI / 2 : Math.PI / 2); m.arms(0.25) })
      years.forEach((y, i) => show(y, pop(part(t, [2.6, 5, 9.9][i], [3, 5.4, 10.3][i])) * (1 - ramp(t, [4.7, 7.2, 14.2][i], [5, 7.6, 14.7][i]))))
    },
    idle(t) { jets.forEach((j, i) => { j.visible = true; j.scale.set(1, 1 + 0.05 * Math.sin(t * 9 + i), 1) }) },
    focus: 0.13, look: [0.3, 0.72, 0.1], walk: [[0, -34, 36]], photo: 13,
  })
}

/** Storkyrkan, and the morning with too many suns. */
function suns({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 3.25, H(3.1, -3.5) - 0.03, -3.55), c = storkyrkan(kit, g); c.rotation.y = 0.16; c.scale.setScalar(2.45)
  const sky = kit.live(g, 0.3, 3.5, -1.2), light = kit.lit('#fff6d8'), pale = kit.lit('#ffffff'), red = kit.lit('#ffb38a')
  const arcs = [kit.live(sky), kit.live(sky), kit.live(sky), kit.live(sky, 0, 1.5, 0), kit.live(sky, 0, 0, 0)]
  kit.ring(arcs[0], light, 1.3, 0.035); kit.ring(arcs[0], red, 1.24, 0.016)
  kit.ring(arcs[1], pale, 1.9, 0.022); kit.rod(arcs[2], pale, [-2.5, 0, 0], [2.5, 0, 0], 0.022)
  { const q = Array.from({ length: 9 }, (_, i): [number, number, number] => { const a = Math.PI + (i / 8) * Math.PI; return [Math.cos(a) * 0.8, 0.32 + Math.sin(a) * 0.5, 0] }); kit.tube(arcs[3], light, q, 0.026) }
  const disc = kit.live(arcs[4]); kit.ball(disc, kit.lit('#ffe27a'), 0.3); kit.halo(disc, '#ffe9a8', 2, 0, 0, 0, { always: true, strength: 0.8 })
  const dogs = [-1, 1].map((k) => { const d = kit.live(sky, k * 1.3, 0, 0.02); kit.ball(d, kit.lit('#fff0c0'), 0.17); kit.rod(d, kit.lit('#ffd9a0'), [0, 0, 0], [k * 0.5, 0, 0], 0.045); kit.halo(d, '#ffd9a0', 1.1, 0, 0, 0, { always: true, strength: 0.7 }); return d })
  // Down on the slope: Master Olof and the painter, who has to be quick.
  const cast = kit.live(g, 2.5, H(5.7, -4.5) - H(3.1, -3.5) + 0.05, -0.75), olof = actor(kit, cast, '#26262e', { skirt: '#26262e', hat: '#26262e', size: 0.74 }), urban = actor(kit, cast, '#a8503a', { hair: '#3a2a22', hat: '#3f6f5a', size: 0.74 })
  const easel = kit.live(cast, 0.42, 0, 0.1); for (const [a, b] of [[-0.16, 0.05], [0.16, 0.05], [0, -0.16]]) kit.rod(easel, '#8a6a4c', [a, 0, b], [0, 0.62, 0], 0.014); const board = kit.live(easel, 0, 0.36, 0.05); board.rotation.x = -0.16; kit.box(board, '#6b4a35', 0.42, 0.5, 0.02, 0, -0.14, 0); kit.box(board, '#f4ecd4', 0.37, 0.45, 0.026, 0, -0.115, 0)
  const paint = [kit.live(board, 0, 0.2, 0.018), kit.live(board, 0, 0.2, 0.018), kit.live(board, 0, -0.03, 0.018)]; kit.ring(paint[0], '#d9a23c', 0.07, 0.007); kit.ball(paint[0], '#e8b52e', 0.022); kit.ring(paint[1], '#8fa9b8', 0.115, 0.005); for (const k of [-1, 1]) kit.ball(paint[1], '#e8b52e', 0.015, k * 0.07, 0, 0); for (let i = 0; i < 6; i++) { kit.box(paint[2], ['#b5523a', '#d9a050', '#8a4a3a'][i % 3], 0.045, 0.06 + 0.04 * dice(i), 0.006, -0.14 + i * 0.055, -0.07, 0) } kit.cone(paint[2], '#5a4a44', 0.02, 0.1, 0.02, 0.0, 0, 4)
  const eye = kit.live(g)
  const folk = [0, 1, 2, 3].map((i) => { const a = actor(kit, cast, ['#7a5aa8', '#4a7a5a', '#c89a4a', '#5a6a8a'][i], { skirt: i % 2 ? undefined : '#6a5a4a', scarf: i % 2 ? undefined : '#f4efe2', size: 0.66 }); return a })
  act('storkyrkan', g, {
    seconds: 14,
    cues: [cue(1.2, () => sound.tune('60:4', { bpm: 90, voice: 'organ', vol: 0.05 })), cue(2.4, () => sound.tune('67:4', { bpm: 90, voice: 'organ', vol: 0.05 })), cue(3.6, () => sound.tune('72:1 76:1 79:3', { bpm: 130, voice: 'glass', vol: 0.12 })), cue(5, () => sound.tune('60:4', { bpm: 70, voice: 'organ', vol: 0.05 })), ...[6.4, 7.2, 8, 8.8, 9.6].map((t) => cue(t, () => sound.hiss({ from: 1400, to: 900, dur: 0.25, vol: 0.06 }))), cue(10.6, () => { sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 170, voice: 'glass', vol: 0.13 }); sparks.burst(cast.localToWorld(v3(0.4, 0.8, 0.1)), { n: 20, colors: ['#ffe27a', '#ffffff'], up: 0.7 }) })],
    play(t) {
      const off = 1 - ramp(t, 11.8, 13.2); sky.visible = t > 0.3; show(disc, ramp(t, 0.4, 1.3) * off); show(arcs[0], ramp(t, 1.2, 2.3) * off); dogs.forEach((d, i) => show(d, pop(part(t, 2.4 + i * 0.3, 3 + i * 0.3)) * off * (1 + 0.06 * Math.sin(t * 4 + i)))); show(arcs[2], ramp(t, 3.4, 4.3) * off); show(arcs[1], ramp(t, 4.2, 5.2) * off); show(arcs[3], ramp(t, 4.9, 5.6) * off)
      const on = hold(t, 0.2, 0.7, 12.9, 13.6); cast.visible = t > 0; { const k = hold(t, 5.6, 6.8, 10.5, 11.7); eye.position.set(lerp(0.3, 2.7, k), lerp(3.2, 0.75, k), lerp(0, -0.6, k)) } olof.seen(on); urban.seen(on); show(easel, on); olof.at(-0.32, 0, 0.12, lerp(0.4, -2.3, hold(t, 1.2, 1.7, 11.8, 12.3)) + 1.9 * hold(t, 5.7, 6, 6.9, 7.3)); olof.arms(0.2, 2.5 * hold(t, 1.6, 2, 11.6, 12)); const dab = hold(t, 6.1, 6.4, 10.3, 10.6); urban.at(0.42, 0, 0.42, lerp(-2.3, Math.PI, ramp(t, 5.8, 6.2))); urban.arms(0.5, 0.3 + dab * (1.5 + 0.35 * Math.sin(t * 11)))
      paint.forEach((p, i) => show(p, hold(t, [6.4, 7.8, 9.1][i], [7.2, 8.6, 10][i], 13.2, 13.5)))
      folk.forEach((a, i) => { a.seen(on); a.at(-0.95 + (i % 2) * 0.28 + 0.1, 0.02 * Math.abs(Math.sin(t * 6 + i)) * hold(t, 2.4, 2.8, 5, 5.6), 0.35 + i * 0.16 - 0.3, -2.4 - 0.15 * i); a.arms(1.8 * hold(t, 2.4 + i * 0.2, 2.8 + i * 0.2, 4.6, 5.2)) })
    },
    focus: 0.26, look: eye, walk: [[0, -30, 7], [5.6, -30, 7], [6.8, 6, 34, 0.3], [10.5, 6, 34, 0.3], [11.7, -30, 7]], photo: 5.6,
  })
}

/** The palace of today, and a book that left the one before it. */
function book({ kit, root, sound, sparks, act }: Stage) {
  const Y = H(6, -8.3), p = kit.live(root, 5.95, Y, -8.45); p.rotation.y = 0.5; const c = palace(kit, p); c.scale.set(2.75, 2.5, 2.75); kit.box(p, '#a89a88', 4.75, 1.2, 3.96, 0, -1.2, 0)
  // Two low wings towards the water with a garden between them, and the round court in the west.
  for (const s of [-1, 1]) { kit.box(p, '#bf957a', 1.5, 1.05, 0.5, 3.05, -0.45, s * 1.5); kit.box(p, '#8c8f8d', 1.46, 0.05, 0.46, 3.05, 0.6, s * 1.5); for (let i = 0; i < 5; i++) kit.box(p, kit.window, 0.1, 0.18, 0.52, 2.5 + i * 0.27, 0.2, s * 1.5) } kit.box(p, '#7fa85c', 1.3, 0.9, 2.3, 3.0, -0.8, 0); kit.box(p, '#a89a88', 0.14, 1, 2.5, 3.72, -0.8, 0)
  for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + ((i + 0.5) / 9) * Math.PI, q = kit.group(p, -2.5 + Math.cos(a) * 1.25, 0, Math.sin(a) * 1.45); if (i === 4) continue; q.rotation.y = -a + Math.PI / 2; kit.box(q, '#bf957a', 0.5, 0.75, 0.3, 0, -0.35, 0); kit.box(q, '#8c8f8d', 0.5, 0.05, 0.34, 0, 0.4, 0); kit.box(q, kit.window, 0.13, 0.16, 0.32, 0, 0.12, 0) }
  const g = kit.live(p, -0.75, 0, 1.97), glow = kit.lit('#ff9a3c'), hot = kit.lit('#ffd25a') // the front to the south, where the sun is
  const win = kit.live(g, 0, 0.78, 0.03); kit.box(win, STONE, 0.4, 0.44, 0.06); const fire = kit.live(win); kit.box(fire, glow, 0.3, 0.34, 0.07, 0, 0.05, 0)
  const flames = [-1.25, -0.62, 0.62, 1.25].map((x, i) => { const f = kit.live(g, x, 0.84 - (i % 2) * 0.42, 0.06); kit.cone(f, glow, 0.1, 0.34, 0, 0, 0, 6); kit.cone(f, hot, 0.055, 0.2, 0.01, 0, 0.05, 6); return f }), smoke = Array.from({ length: 7 }, () => { const o = kit.live(g); kit.ball(o, '#77716c', 0.16); return o })
  const thrower = actor(kit, g, '#3f5a8a', { hair: '#e9e6dd', size: 0.6 }), below = actor(kit, g, '#8a5a3a', { hat: '#5b4636', size: 0.66 }), vicar = actor(kit, g, '#26262e', { skirt: '#26262e', size: 0.66 }); kit.box(vicar.d, '#fff', 0.09, 0.07, 0.02, 0, 0.3, 0.09); const note = kit.live(vicar.L, 0, -0.18, 0.05); kit.box(note, '#f7f1de', 0.11, 0.14, 0.01)
  // The book: as tall as a child, and with somebody in it.
  const tome = kit.live(g), closed = kit.live(tome), open = kit.live(tome); kit.box(closed, '#7a4a2c', 0.34, 0.1, 0.5, 0, -0.05, 0); kit.box(closed, '#f1e6c8', 0.32, 0.07, 0.48, 0.02, -0.035, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(closed, GOLD, 0.06, 0.11, 0.06, a * 0.14, -0.055, b * 0.22)
  kit.box(open, '#7a4a2c', 0.74, 0.03, 0.52, 0, 0, 0); for (const k of [-1, 1]) kit.box(open, '#f1e6c8', 0.35, 0.05, 0.48, k * 0.178, 0.02, 0); for (let i = 0; i < 6; i++) kit.box(open, '#8a7a64', 0.25, 0.006, 0.014, -0.18, 0.07, -0.18 + i * 0.07)
  const devil = kit.live(open, 0.18, 0.06, 0.02), horn = '#c8282e'; kit.ball(devil, '#5b7a4a', 0.1, 0, 0.2, 0, 0.11, 0.09); kit.ball(devil, '#3f5a38', 0.1, 0, 0.27, -0.02, 0.05); for (const k of [-1, 1]) { kit.cone(devil, horn, 0.025, 0.13, k * 0.07, 0.28, 0, 6).rotation.z = -k * 0.4; kit.ball(devil, '#fff', 0.026, k * 0.04, 0.22, 0.08); kit.ball(devil, '#1b1b20', 0.012, k * 0.04, 0.22, 0.105); kit.rod(devil, '#5b7a4a', [k * 0.08, 0.1, 0.02], [k * 0.17, 0.26, 0.04], 0.026); for (let i = 0; i < 3; i++) kit.cone(devil, horn, 0.01, 0.05, k * (0.15 + i * 0.022), 0.27, 0.04, 4) } kit.disk(devil, '#f4efe2', 0.1, 0.06, 0, 0.0, 0, 0.08, 10); kit.ball(devil, '#b98a55', 0.07, 0, 0.1, 0, 0.07, 0.06); kit.box(devil, '#7a1f22', 0.07, 0.014, 0.01, 0, 0.165, 0.088)
  const up = H(6.68, -5.5) - Y // the slope in front is higher than the cellar
  act('palace', p, {
    seconds: 13,
    cues: [cue(0.4, () => sound.hiss({ from: 500, to: 900, dur: 3, vol: 0.12 })), cue(1.5, () => sound.tune('72:.5 72:.5 72:.5 72:.5 72:.5 72:.5', { bpm: 260, voice: 'bell', vol: 0.1 })), cue(3.6, () => sound.glide(260, 420, { dur: 0.3, vol: 0.07 })), cue(4, () => sound.glide(900, 160, { dur: 0.9, vol: 0.08 })), cue(4.95, () => { sound.note(31, { voice: 'wood', dur: 0.4, vol: 0.45 }); sparks.burst(g.localToWorld(v3(0, 0.3, 0.9)), { n: 22, colors: ['#e9dcc0', '#b9ad9a', '#ffffff'], up: 0.7 }) }), cue(6.9, () => sound.hiss({ from: 1500, to: 700, dur: 0.4, vol: 0.12 })), cue(7.4, () => sound.tune('48:.5 54:.5 60:1.5', { bpm: 200, voice: 'brass', vol: 0.12 })), cue(9.6, () => sound.tune('60:.5 59:.5 58:1', { bpm: 200, voice: 'wood', vol: 0.12 })), ...[8.4, 8.8, 9.2].map((t) => cue(t, () => sound.hiss({ from: 2400, to: 2000, dur: 0.12, vol: 0.05 })))],
    play(t) {
      const on = hold(t, 0.3, 0.9, 11.4, 12.4); show(win, on); fire.scale.y = 1 + 0.05 * Math.sin(t * 15); flames.forEach((f, i) => { show(f, on * (0.9 + 0.25 * Math.sin(t * 11 + i * 2))); f.scale.y *= 1 + 0.2 * Math.sin(t * 17 + i) }); smoke.forEach((o, i) => { const k = (t * 0.3 + i / 7) % 1; show(o, on * (0.5 + 1.3 * k) * Math.min(1, (1 - k) * 3)); o.position.set(-0.9 + (i % 4) * 0.6 + 0.3 * k, 1.35 + 1.2 * k, 0) })
      const lift = hold(t, 2.4, 3.2, 3.9, 4.1); thrower.seen(hold(t, 1.2, 1.6, 9.8, 10.3)); thrower.at(0, 0.8, 0.02, 0); thrower.arms(1.4 + 1.1 * lift, 1.4 + 1.1 * lift)
      const fall = part(t, 4, 4.95), spin = part(t, 4, 4.95), opened = ramp(t, 6.8, 7.2) * (1 - ramp(t, 11, 11.5)), there = hold(t, 2.3, 2.6, 11.5, 12.2)
      tome.visible = there > 0.01; tome.scale.setScalar(Math.max(0.01, there)); tome.position.set(0, t < 4 ? 0.95 + 0.25 * lift : lerp(1.2, 0.42 + up, fall * fall) + 0.25 * hop(t, 4, 4.95), t < 4 ? 0.22 + 0.05 * lift : lerp(0.27, 0.95, fall)); if (t > 4.95) { const s = ramp(t, 4.95, 5.45); tome.position.set(0.42 * s, up + lerp(0.42, 0.07, s) + 0.15 * hop(t, 4.95, 5.45), 0.95 + 0.15 * s) } tome.rotation.set(t < 4.95 ? 0.4 * lift + spin * 6.28 : 0, t > 4.95 ? 0.15 : 0, 0)
      closed.visible = opened < 0.5; open.visible = !closed.visible; show(devil, pop(part(t, 7.2, 7.7)) * (1 - ramp(t, 10.6, 11.1))); devil.rotation.y = 0.6 * Math.sin((t - 7.5) * 2.2) * hold(t, 7.7, 8, 10.3, 10.7)
      // He sits down rather suddenly, rubs his head, and then sees who it was.
      const sit = ramp(t, 4.9, 5.15) * (1 - ramp(t, 7.7, 8)), run = ramp(t, 8.8, 10.4); below.seen(hold(t, 1, 1.4, 10.2, 10.6)); below.at(-0.28 * ramp(t, 4.95, 5.3) + (t < 2 ? -0.9 + 0.9 * ramp(t, 1.1, 2) : 0) - 1.3 * run, up + 0.03 - 0.1 * sit + 0.16 * hop(t, 7.6, 8) + 0.03 * Math.abs(Math.sin(t * 14)) * (run > 0 && run < 1 ? 1 : 0), 0.95 + 0.1 * run, t < 2 ? 1.5 : run > 0 ? -1.6 : lerp(Math.PI, 0.9, ramp(t, 4.9, 5.3))); below.d.rotation.x = -0.35 * sit; below.arms(0.3 + 2.4 * hold(t, 5.3, 5.6, 7, 7.4) + 2.6 * hold(t, 7.6, 7.8, 8.6, 8.9), 0.3 + 2.6 * hold(t, 7.6, 7.8, 8.6, 8.9))
      vicar.seen(hold(t, 5.6, 6, 11.6, 12.2)); vicar.at(1.12, up + 0.03, 1.0, -1.1); vicar.arms(1.3, 1.2 + 0.25 * Math.sin(t * 16) * hold(t, 8.2, 8.4, 10.4, 10.7))
    },
    focus: 0.085, look: [-0.5, 0.95, 2.5], walk: [[0, 14, 38]], photo: 8,
  })
}

/** The German Church. High up in the tower somebody is hitting a keyboard. */
function carillon({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 6.05, H(6.2, 3.95) - 0.04, 3.95), c = german(kit, g); c.rotation.y = 0.5; c.scale.setScalar(2.35)
  // The tower stands in the west; the keyboard and its bells hang on the side of it that we see.
  const f = kit.live(g, -0.62, 1.72, 0.9), wood = '#8a6a4c'; kit.box(f, wood, 1.5, 0.06, 0.62, 0, 0, 0); for (const x of [-0.7, 0.7]) { kit.rod(f, wood, [x, 0.05, 0.05], [x, 1.25, 0.05], 0.025); kit.rod(f, wood, [x * 0.9, 0, -0.05], [x * 0.3, -0.5, -0.35], 0.03) } kit.box(f, wood, 1.56, 0.06, 0.08, 0, 1.22, 0.05)
  const keys = kit.live(f, 0, 0.06, -0.08); kit.box(keys, '#6b4a35', 0.95, 0.05, 0.2, 0, 0.2, 0); for (const x of [-0.42, 0.42]) kit.box(keys, '#6b4a35', 0.05, 0.2, 0.18, x, 0, 0)
  const tones = [60, 62, 64, 65, 67, 69], rank = tones.map((_, i) => { const x = -0.5 + i * 0.2, k = kit.live(keys, x * 0.72, 0.27, 0.06), b = kit.live(f, x, 1.2, 0.05), r = 0.1 - i * 0.009; kit.rod(k, '#e9d9b8', [0, 0, -0.05], [0, 0, 0.12], 0.018); kit.lathe(b, '#c99b45', [[0.02, 0], [r * 0.5, -0.02], [r * 0.62, -r * 0.9], [r, -r * 1.75], [r * 0.85, -r * 1.75], [0, -r * 0.5]], 0, -0.03, 0, 14); kit.ball(b, '#3a342f', 0.02, 0, -r * 1.9, 0); kit.rod(f, '#5b5f66', [x * 0.72, 0.3, -0.05], [x, 1.16, 0.02], 0.004); return { k, b, x } })
  const man = actor(kit, f, '#f4efe2', { trousers: '#3a3a44', hair: '#c9a25a', size: 0.86 }); man.at(0, 0.05, 0.22, Math.PI); kit.box(man.d, '#8a3a2e', 0.2, 0.15, 0.03, 0, 0.16, -0.08)
  // Nun danket alle Gott: note, and how long.
  const song: [number, number][] = [[67, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2], [64, 1], [65, 1], [64, 1], [62, 1], [64, 1], [62, 1], [60, 2]], BEAT = 0.52; let at = 1.7; const hits = song.map(([n, l]) => { const h = { t: at, i: tones.indexOf(n) }; at += l * BEAT; return h }), END = at
  const ear = [0, 1, 2].map((i) => actor(kit, g, ['#4a7a9a', '#c8673c', '#7a9a5a'][i], { skirt: i === 1 ? '#5a4a3a' : undefined, size: 0.66 }))
  act('german', g, {
    seconds: END + 2.6,
    cues: [...hits.map(({ t, i }, n) => cue(t, () => { sound.note(tones[i], { voice: 'bell', dur: 1.3, vol: 0.2 }); if (n % 2 === 0) sound.note(tones[i] - 12, { voice: 'bell', dur: 1.5, vol: 0.09 }); sound.note(38, { voice: 'wood', dur: 0.05, vol: 0.12 }) })), cue(END + 0.2, () => { sound.tune('60:2', { bpm: 90, voice: 'bell', vol: 0.15 }); sparks.burst(f.localToWorld(v3(0, 1.3, 0.1)), { n: 22, colors: ['#f2c23a', '#ffffff'], up: 0.7 }) })],
    play(t) {
      const on = hold(t, 0.2, 0.8, END + 1.7, END + 2.4); show(f, on); ear.forEach((a, i) => { a.seen(on); a.at(-1.0 + i * 0.42, 0.06 + 0.02 * Math.abs(Math.sin(t * 6 + i)), 1.2 + (i % 2) * 0.1, Math.PI - 0.2); a.arms(0.2) })
      rank.forEach(({ k, b }, i) => { let swing = 0, down = 0; for (const h of hits) if (h.i === i) { swing += boing(t, h.t, 13, 2.2); down = Math.max(down, hop(t, h.t - 0.05, h.t + 0.2)) } b.rotation.x = 0.55 * swing; k.position.y = 0.27 - 0.05 * down })
      // He goes to the key and comes down on it with his whole fist, left and right in turn.
      const n = hits.findIndex((h) => h.t > t), next = n < 0 ? hits.at(-1)! : hits[n], last = hits[Math.max(0, (n < 0 ? hits.length : n) - 1)], k = n < 0 ? 1 : ramp(t, last.t + 0.08, next.t - 0.03), x = lerp(rank[last.i].x, rank[next.i].x, k) * 0.72, odd = (n < 0 ? 0 : n) % 2, up = n < 0 ? 0.3 : hop(t, last.t, next.t); man.at(x * 0.85, 0.05 + 0.05 * up * on, 0.22, Math.PI + 0.02 * Math.sin(t * 3)); man.arms(1.25 + (odd ? 1.3 : 0.2) * up * on, 1.25 + (odd ? 0.2 : 1.3) * up * on)
    },
    focus: 0.1, look: [-0.62, 2.45, 0.6], walk: [[0, 0, 20]], photo: 5,
  })
}

/** Riddarholm Church: lightning, three days of fire, and a king who liked iron. */
function spire({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, -10.1, H(-10, 1.5) - 0.03, 1.5), c = kit.group(g); c.rotation.y = 0.24; const brick = '#a8513a', black = '#2c3036', X = -1.05
  kit.box(c, brick, 1.75, 1.25, 0.62, 0.12, -0.3, 0); ridge(kit, c, '#6f8f80', 1.78, 0.68, 0.36, 0.95, 0.12); kit.box(c, brick, 1.6, 0.9, 1.02, 0.12, -0.3, 0); for (const s of [-1, 1]) kit.box(c, '#6f8f80', 1.62, 0.04, 0.3, 0.12, 0.66, s * 0.4).rotation.x = s * 0.5
  for (let i = 0; i < 5; i++) { kit.box(c, kit.window, 0.09, 0.28, 1.04, -0.5 + i * 0.3, 0.16, 0); kit.box(c, kit.window, 0.07, 0.14, 0.64, -0.5 + i * 0.3, 0.74, 0) }
  const chapel = (x: number, z: number, wall: string, w = 0.4) => { const q = kit.group(c, x, 0, z); kit.box(q, wall, w, 0.95, 0.34, 0, -0.3, 0); hip(kit, q, COPPER, w + 0.03, 0.37, 0.2, 0.65, 0.25); kit.box(q, kit.window, 0.1, 0.26, 0.36, 0, 0.2, 0); kit.ball(q, GOLD, 0.03, 0, 0.9, 0); kit.rod(q, GOLD, [0, 0.85, 0], [0, 1.0, 0], 0.01) }; chapel(0.45, -0.66, '#d8a884', 0.5); chapel(-0.1, -0.64, '#c98a68'); chapel(0.3, 0.66, '#d8a884', 0.5); chapel(-0.3, 0.64, '#c98a68')
  kit.disk(c, brick, 0.31, 1.25, 1.0, -0.3, 0, 0.31, 8); kit.cone(c, '#6f8f80', 0.34, 0.34, 1.0, 0.95, 0, 8)
  kit.box(c, brick, 0.58, 1.95, 0.58, X, -0.3, 0); for (const y of [0.5, 1.05]) for (const k of [-0.12, 0.12]) { kit.box(c, '#3a2f2c', 0.09, 0.3, 0.6, X + k, y, 0); kit.box(c, '#3a2f2c', 0.6, 0.3, 0.09, X, y, k) } kit.box(c, '#8c8f8d', 0.62, 0.05, 0.62, X, 1.62, 0)
  const top = kit.live(c, X, 1.67, 0), HIGH = 2.2
  // Iron: eight ribs and rings, and the sky in between. It grows one piece at a time.
  const ribs = kit.live(top), bits: T.Object3D[] = []; for (let n = 0; n < 7; n++) { const o = kit.live(ribs), y0 = (n / 7) * HIGH, y1 = ((n + 1) / 7) * HIGH, r = (y: number) => 0.27 * (1 - y / HIGH); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, b = ((i + 1.5) / 8) * TAU; kit.rod(o, black, [Math.cos(a) * r(y0), y0, Math.sin(a) * r(y0)], [Math.cos(a) * r(y1), y1, Math.sin(a) * r(y1)], 0.016); if (n < 5) kit.rod(o, black, [Math.cos(a) * r(y0), y0, Math.sin(a) * r(y0)], [Math.cos(b) * r(y1), y1, Math.sin(b) * r(y1)], 0.007) } kit.ring(o, black, r(y0) + 0.008, 0.014, 0, y0, 0).rotation.x = Math.PI / 2; bits.push(o) }
  { const o = kit.live(ribs); for (const a of [-1, 1]) for (const b of [-1, 1]) for (let i = 0; i < 4; i++) { const q = (i / 4) * TAU; kit.rod(o, black, [a * 0.24 + Math.cos(q) * 0.05, 0, b * 0.24 + Math.sin(q) * 0.05], [a * 0.24, 0.42, b * 0.24], 0.01) } kit.ball(o, GOLD, 0.05, 0, HIGH + 0.02, 0); kit.rod(o, GOLD, [0, HIGH, 0], [0, HIGH + 0.24, 0], 0.012); bits.push(o) }
  // And what stood there until 1835: copper on wood.
  const old = kit.live(top); kit.lathe(old, '#6fae98', [[0.32, 0], [0.25, 0.14], [0.2, 0.3], [0.22, 0.42], [0.15, 0.6], [0.07, 1.3], [0.02, 2.2], [0, 2.3]], 0, 0, 0, 8); kit.ball(old, GOLD, 0.045, 0, 2.3, 0); const coal = kit.live(top); for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; kit.rod(coal, '#2b2320', [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], [Math.cos(a) * 0.1, 0.45 + 0.3 * dice(i), Math.sin(a) * 0.1], 0.025) }
  const sky = kit.live(top, 0, 3.1, 0); for (const [x, y, r] of [[0, 0, 0.55], [0.6, -0.05, 0.42], [-0.6, -0.02, 0.45], [0.2, 0.25, 0.42]]) kit.ball(sky, '#5b6270', r, x, y, 0, r * 0.6, r * 0.7)
  const bolt = kit.live(top), zap = kit.lit('#fff3a8'); ([[[0, 2.95], [0.16, 2.72]], [[0.16, 2.72], [-0.05, 2.62]], [[-0.05, 2.62], [0.05, 2.28]]] as [number, number][][]).forEach(([a, b]) => kit.rod(bolt, zap, [a[0], a[1], 0.05], [b[0], b[1], 0.05], 0.035)); kit.halo(bolt, '#fff3a8', 2, 0, 2.5, 0.1, { always: true, strength: 0.9 })
  const flames = Array.from({ length: 11 }, (_, i) => { const f = kit.live(top), a = i * 2.4, y = i * 0.17; kit.cone(f, kit.lit('#ff8a30'), 0.11, 0.42, 0, 0, 0, 6); kit.cone(f, kit.lit('#ffd25a'), 0.06, 0.25, 0, 0, 0.03, 6); f.position.set(Math.cos(a) * 0.2 * (1 - y / 2.6), y, Math.sin(a) * 0.2 * (1 - y / 2.6) + 0.04); return f })
  // The king, and somebody with a drawing who thought that it was settled.
  const ground = kit.live(g, 0.1, 0.05, 1.5), king = actor(kit, ground, '#26407a', { trousers: '#f0ead8', hair: '#3a2a22', size: 0.74 }), man = actor(kit, ground, '#5b5046', { hat: '#26262e', tall: true, size: 0.74 }), plan = kit.live(man.L, 0, -0.18, 0.06), scarf = kit.live(king.d); kit.box(scarf, '#5b9ad0', 0.05, 0.24, 0.22, 0, 0.15, 0).rotation.z = 0.5; kit.box(plan, '#f7f1de', 0.24, 0.32, 0.012, 0.08, -0.1, 0); const a1 = kit.live(plan), a2 = kit.live(plan); kit.cone(a1, '#6fae98', 0.04, 0.22, 0.08, -0.04, 0.012, 4); for (const k of [-1, 1]) kit.rod(a2, black, [0.08 + k * 0.05, -0.04, 0.012], [0.08, 0.2, 0.012], 0.007); for (let i = 0; i < 3; i++) kit.rod(a2, black, [0.04 + i * 0.012, -0.02 + i * 0.06, 0.012], [0.12 - i * 0.012, -0.02 + i * 0.06, 0.012], 0.006)
  const eye = kit.live(g, -0.5, 3.5, 0.3)
  act('riddarholm', g, {
    seconds: 15,
    cues: [cue(1, () => sound.hiss({ from: 150, to: 90, dur: 1.2, vol: 0.2 })), cue(2.3, () => { sound.hiss({ from: 5000, to: 200, dur: 0.7, vol: 0.4 }); sound.note(26, { voice: 'wood', dur: 0.8, vol: 0.4 }) }), cue(2.9, () => sound.hiss({ from: 500, to: 800, dur: 2.6, vol: 0.14 })), cue(5.5, () => { sound.hiss({ from: 900, to: 120, dur: 0.8, vol: 0.25 }); sparks.burst(top.localToWorld(v3(0, 0.4, 0)), { n: 30, colors: ['#ff8a30', '#ffd25a', '#77716c'], up: 0.8 }) }), cue(7.6, () => sound.tune('60:.5 60:.5 55:1', { bpm: 200, voice: 'wood', vol: 0.13 })), ...Array.from({ length: 8 }, (_, i) => cue(8.8 + i * 0.42, () => { sound.note(67 + [0, 2, 4, 5, 7, 9, 11, 12][i], { voice: 'bell', dur: 0.25, vol: 0.12 }); sound.note(50, { voice: 'wood', dur: 0.05, vol: 0.15 }) })), cue(12.4, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 190, voice: 'brass', vol: 0.11 }); sparks.burst(top.localToWorld(v3(0, 2.2, 0)), { n: 20, colors: ['#f2c23a', '#ffffff'], up: 0.7 }) })],
    play(t) {
      eye.position.y = lerp(3.5, 2.2, hold(t, 5.9, 7, 13.6, 14.8)); old.visible = t > 0.25 && t < 5.6; const lean = ramp(t, 4.9, 5.6) ** 2; old.rotation.z = -0.9 * lean; old.position.y = -0.9 * lean; coal.visible = t > 4.8 && t < 8.7
      bits.forEach((b, i) => { const k = t < 0.25 || t > 14.9 ? 1 : pop(part(t, 8.7 + i * 0.42, 9.1 + i * 0.42)); show(b, k); b.position.y = t > 8 && k < 1 ? 0.5 * (1 - k) : 0 })
      show(sky, hold(t, 0.4, 1.4, 3.4, 4.4)); sky.position.x = lerp(-0.8, 0, ramp(t, 0.4, 1.6)); bolt.visible = (t > 2.3 && t < 2.42) || (t > 2.5 && t < 2.68)
      flames.forEach((f, i) => { const from = 2.7 + (10 - i) * 0.16, y = i * 0.17; show(f, hold(t, from, from + 0.4, 5 + i * 0.03, 5.8 + (10 - i) * 0.1) * (1 + 0.25 * Math.sin(t * 13 + i * 2))); f.scale.y *= 1.1 + 0.3 * Math.sin(t * 16 + i); f.position.y = y * (1 - 0.5 * lean) })
      const on = hold(t, 6.2, 6.7, 13.8, 14.5); ground.visible = t > 0; king.seen(on); man.seen(on); king.at(-0.3, 0, 0, 0.9); man.at(0.3, 0, 0.05, -0.55); a1.visible = t < 8.1; a2.visible = !a1.visible; man.arms(1.4, 0.4); king.arms(0.2, 1.5 * hold(t, 7.5, 7.7, 8.1, 8.4) + 2.6 * hold(t, 12.3, 12.6, 13.5, 13.9)); king.d.rotation.z = 0.08 * Math.sin(t * 16) * hold(t, 7.3, 7.5, 7.9, 8.1)
    },
    focus: 0.2, look: eye, walk: [[0, 0, 15]], photo: 11.9,
  })
}

/** Helgeandsholmen: parliament on both sides of a street, and the lawn where they dug. */
function garage({ kit, root, sound, sparks, act }: Stage) {
  const sand = '#d8c3a0', east = kit.group(root, -1.35, G, -12.2); east.rotation.y = 2.06
  kit.box(east, sand, 3, 0.95, 1.05); panes(kit, east, 3, 1.05, [0.12, 0.52], 15, 5, [0.1, 0.24]); kit.box(east, WHITE, 3.06, 0.05, 1.11, 0, 0.93, 0); hip(kit, east, COPPER, 3, 1.05, 0.2, 0.97, 0.75)
  for (const x of [-1.3, 0, 1.3]) { kit.box(east, sand, x ? 0.5 : 0.8, 1.12, 1.16, x, 0, 0); hip(kit, east, COPPER, x ? 0.54 : 0.84, 1.2, 0.24, 1.12, 0.5).position.x = x } for (let i = 0; i < 6; i++) kit.disk(east, WHITE, 0.035, 0.62, -0.32 + i * 0.128, 0.32, 0.61, 0.035, 8); kit.cut(east, WHITE, [[-0.42, 0], [0.42, 0], [0, 0.2]], 0.1, 0, 0.98, 0.6)
  const west = kit.group(root, -3.75, G, -10.95); west.rotation.y = 2.06; kit.disk(west, sand, 1.02, 0.85, 0, 0, -0.05, 1.02, 32); kit.disk(west, COPPER, 1.05, 0.2, 0, 0.85, -0.05, 0.8, 32); kit.disk(west, kit.glass('#cfeaf2', 0.6), 0.72, 0.18, 0, 1.04, -0.05, 0.5, 24); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; for (const y of [0.12, 0.48]) kit.box(west, kit.window, 0.1, 0.22, 0.03, Math.sin(a) * 1.01, y, -0.05 + Math.cos(a) * 1.01).rotation.y = a } kit.box(west, sand, 2.1, 0.8, 0.42, 0, 0, 0.5); panes(kit, west, 2.1, 0.42, [0.12, 0.46], 10, 0, [0.1, 0.22])
  const arch = kit.group(root, -2.3, G, -10.6); arch.rotation.y = 2.06 + Math.PI / 2; for (const s of [-1, 1]) kit.box(arch, sand, 0.13, 0.5, 0.2, s * 0.34, 0, 0); kit.box(arch, sand, 0.85, 0.2, 0.22, 0, 0.5, 0); const f = flag(kit, root, -1.35, G + 1.3, -12.2, 0.7); f.scale.setScalar(0.9)

  const g = kit.live(root, 1.15, G + 0.02, -13.35); const lawn = kit.live(g); kit.disk(lawn, '#86b05c', 1.02, 0.03, 0, 0, 0, 1, 32); const soil = '#7a5f48'
  const pit = kit.live(g); kit.ring(pit, '#927354', 0.86, 0.11, 0, 0.02, 0).rotation.x = Math.PI / 2; kit.disk(pit, '#5b4636', 0.84, 0.02, 0, 0.03, 0, 0.84, 30); for (let i = 0; i < 9; i++) kit.ball(pit, soil, 0.1 + 0.05 * dice(i), Math.cos(i * 0.7) * 0.92, 0.05, Math.sin(i * 0.7) * 0.92, 0.07)
  const wall = kit.live(pit, 0, 0, -0.42); for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) kit.box(wall, ['#9a5a44', '#a89a88', '#8d8478'][(i * 2 + r) % 3], 0.17, 0.09, 0.16, -0.54 + i * 0.18 + (r % 2) * 0.05, 0.03 + r * 0.092, 0)
  const boats = [0, 1, 2].map((i) => { const b = kit.live(pit, [-0.42, 0.06, 0.45][i], 0.06, [0.1, 0.3, 0.02][i]); b.rotation.y = [0.5, -0.15, 0.9][i]; const l = [0.62, 0.74, 0.56][i], keel = '#4a382b'; kit.rod(b, keel, [-l / 2, 0.03, 0], [l / 2, 0.03, 0], 0.022); for (const s of [-1, 1]) kit.rod(b, keel, [(s * l) / 2, 0.03, 0], [s * (l / 2 + 0.07), 0.19, 0], 0.02); for (let k = 0; k < 6; k++) { const x = (k / 5 - 0.5) * l * 0.86, w = 0.13 * (1 - Math.abs(k / 5 - 0.5) * 1.2); for (const s of [-1, 1]) kit.tube(b, '#6b513d', [[x, 0.03, 0], [x, 0.06, s * w * 0.8], [x, 0.16, s * w]], 0.011) } for (const s of [-1, 1]) for (const y of [0.06, 0.13]) kit.tube(b, '#5b4535', [[-l / 2, y + 0.03, 0], [-l * 0.2, y, s * 0.12 * (0.7 + y * 2)], [l * 0.2, y, s * 0.12 * (0.7 + y * 2)], [l / 2, y + 0.03, 0]], 0.012); return b })
  // The digger, the sign, and the two who only asked for a few months.
  const dig = kit.live(g, -0.1, 0.06, 0.88), yellow = '#f0b429'; for (const s of [-1, 1]) kit.box(dig, '#33363c', 0.4, 0.09, 0.09, 0, 0, s * 0.13); const cab = kit.live(dig, 0, 0.1, 0); kit.box(cab, yellow, 0.34, 0.12, 0.26); kit.box(cab, kit.window, 0.17, 0.16, 0.15, 0.06, 0.12, 0.05); kit.box(cab, yellow, 0.19, 0.03, 0.17, 0.06, 0.28, 0.05); const boom = kit.live(cab, 0.16, 0.1, -0.06); kit.rod(boom, yellow, [0, 0, 0], [0.26, 0.24, 0], 0.03); const stick = kit.live(boom, 0.26, 0.24, 0); kit.rod(stick, yellow, [0, 0, 0], [0.2, -0.2, 0], 0.024); kit.box(stick, '#55585e', 0.12, 0.1, 0.13, 0.22, -0.29, 0)
  const P = kit.live(g, 0.82, 0, 0.72), M = kit.live(g, 0.82, 0, 0.72); kit.rod(P, '#8b98a8', [0, 0, 0], [0, 0.62, 0], 0.018); kit.sign(P, 'P', 0.28, 0, 0.66, 0.02, { bg: '#1267a8', ink: '#ffffff', font: '800 108px system-ui, sans-serif' }); kit.rod(M, '#8b98a8', [0, 0, 0], [0, 0.62, 0], 0.018); kit.sign(M, 'MUSEUM', 0.2, 0, 0.66, 0.02, { bg: '#7a3f35', ink: '#fff6df' })
  const pros = [actor(kit, g, '#d9cba6', { hat: '#b98a55', trousers: '#6b5a44', size: 0.72 }), actor(kit, g, '#c8553d', { scarf: '#3f6f5a', trousers: '#4a5a6a', size: 0.7 })], driver = actor(kit, g, '#f07a2c', { hat: '#f7f2d8', size: 0.7 }), member = actor(kit, g, '#33405a', { hair: '#c9c2b4', size: 0.7 })
  act('riksdag', g, {
    seconds: 15,
    cues: [cue(0.7, () => sound.glide(70, 95, { dur: 1.6, vol: 0.12, type: 'sawtooth' })), cue(2.3, () => sound.note(34, { voice: 'wood', dur: 0.3, vol: 0.35 })), cue(3, () => sound.tune('76:.5 72:.5 76:.5 72:.5', { bpm: 260, voice: 'brass', vol: 0.1 })), ...[5, 6.4, 7.8].map((t, i) => cue(t, () => { sound.tune(['60:.5 64:1', '62:.5 65:1', '64:.5 67:1'][i], { bpm: 200, voice: 'wood', vol: 0.14 }); sound.hiss({ from: 700, to: 300, dur: 0.4, vol: 0.1 }) })), cue(9.6, () => sound.hiss({ from: 500, to: 250, dur: 0.6, vol: 0.12 })), cue(10.9, () => sound.tune('67 63 60:2', { bpm: 190, voice: 'brass', vol: 0.09 })), cue(12, () => { sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 190, voice: 'brass', vol: 0.11 }); sparks.burst(g.localToWorld(v3(0.8, 0.9, 0.7)), { n: 22, colors: ['#fbcb16', '#1267a8', '#ffffff'], up: 0.7 }) })],
    play(t) {
      const open = hold(t, 1.9, 3, 13.6, 14.6), on = hold(t, 0.2, 0.6, 13.6, 14.3); pit.visible = open > 0.01; pit.scale.set(Math.max(0.01, open), Math.max(0.01, open), Math.max(0.01, open))
      show(P, hold(t, 0.3, 0.7, 11.2, 11.6)); P.rotation.z = -1.35 * ramp(t, 10.9, 11.3); show(M, pop(part(t, 11.7, 12.2)) * (1 - ramp(t, 13.8, 14.3)))
      boats.forEach((b, i) => { const k = pop(part(t, 5 + i * 1.4, 5.6 + i * 1.4)); show(b, k); b.position.y = 0.06 - 0.1 * (1 - Math.min(1, k)) }); show(wall, ramp(t, 9.4, 10.3)); wall.scale.x = 1; wall.scale.z = 1
      const stop = ramp(t, 3, 3.3), leave = ramp(t, 9.2, 10.8); show(dig, hold(t, 0.3, 0.7, 10.6, 11)); dig.position.set(-0.1 - 1.2 * leave, 0.05, 0.98 + 0.1 * leave); cab.rotation.y = lerp(1.2, 1.9, hold(t, 2.6, 3, 4, 5)); const dive = Math.max(0, Math.sin((t - 0.6) * 3.2)) * (1 - stop); boom.rotation.z = 0.25 - 0.75 * dive; stick.rotation.z = -0.3 + 0.5 * dive
      driver.seen(on * (1 - ramp(t, 10.5, 10.9))); driver.at(-0.5 - 0.95 * leave, 0.03, 0.78 + 0.25 * leave, leave > 0 && leave < 1 ? -1.5 : 2.4); driver.arms(0.3 + 0.9 * hold(t, 5.4, 5.7, 8.6, 9))
      member.seen(on); member.at(0.52, 0.03 + 0.04 * Math.abs(Math.sin(t * 8)) * hold(t, 12, 12.2, 13.2, 13.5), 1.02, lerp(0.2, -2.6, ramp(t, 2.8, 3.2))); const clock = hold(t, 6.6, 6.9, 7.5, 7.8) + hold(t, 8.8, 9.1, 9.8, 10.1); member.arms(0.2 + 1.9 * hold(t, 12, 12.3, 13.3, 13.6), 0.2 + 1.5 * clock + 1.9 * hold(t, 12, 12.3, 13.3, 13.6)); member.d.rotation.x = 0.25 * hold(t, 11, 11.3, 11.7, 12)
      pros.forEach((a, i) => { const run = ramp(t, 2.6 + i * 0.2, 3.6 + i * 0.2), k = Math.min(2, Math.max(0, Math.floor((t - 4.6) / 1.4))), busy = t > 4.4 && t < 10.5; a.seen(hold(t, 2.4, 2.7, 13.6, 14.2)); const spot = [[-0.1, 0.38], [0.02, 0.58], [0.42, 0.34]][k]; a.at(lerp(i ? 1.25 : 1.15, busy || t > 10 ? spot[0] + (i ? 0.2 : -0.24) : i ? 0.35 : 0.0, run), 0.06 + (run > 0 && run < 1 ? 0.04 * Math.abs(Math.sin(t * 15)) : 0), lerp(-0.2 - i * 0.2, (busy || t > 10 ? spot[1] : 0.45) + i * 0.05, run), run < 1 ? -1.4 : t < 4.5 ? 0.2 : busy ? (i ? -1.6 : 1.6) : 0.2); a.arms(run < 1 || t < 4.4 ? 2.7 : 0.9 + 0.5 * Math.sin(t * 9 + i) * (busy ? 1 : 0)); a.d.rotation.x = busy ? 0.35 : 0 })
    },
    focus: 0.078, look: [0.05, 0.4, 0.2], walk: [[0, 0, 42]], photo: 8.9,
  })
}

/** Den gyldene freden. On Thursdays the front swings open, like that of a doll’s house. */
function soup({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 9.9, H(9.9, 7.3) - 0.01, 7.3); g.rotation.y = 0.75; const wall = '#d9a24a', W = 1.3, D = 0.8, HI = 0.95
  kit.box(g, '#8d8478', W + 0.03, 0.5, D + 0.03, 0, -0.5, 0); kit.box(g, wall, W, HI, 0.05, 0, 0, -D / 2 + 0.025); for (const s of [-1, 1]) { kit.box(g, wall, 0.05, HI, D, s * (W / 2 - 0.025), 0, 0); kit.box(g, kit.window, 0.06, 0.16, 0.1, s * (W / 2 - 0.025), 0.62, 0) } kit.box(g, '#a8764a', W - 0.08, 0.03, D - 0.06, 0, 0, 0); kit.box(g, '#f3e3c0', W - 0.1, HI - 0.04, 0.02, 0, 0.02, -D / 2 + 0.06); kit.box(g, '#8a4a3a', W - 0.1, 0.2, 0.025, 0, 0.03, -D / 2 + 0.065)
  ridge(kit, g, '#8c4a37', W + 0.06, D + 0.1, 0.36, HI); kit.box(g, '#a8674c', 0.1, 0.28, 0.12, 0.35, HI + 0.16, -0.08)
  const halves = [-1, 1].map((s) => { const o = kit.live(g, (s * W) / 2, 0, D / 2 - 0.02); kit.box(o, wall, W / 2, HI, 0.05, (-s * W) / 4, 0, 0); for (const [x, y] of [[-0.18, 0.56], [-0.46, 0.56], [-0.3, 0.16]]) { kit.box(o, WHITE, 0.15, 0.25, 0.06, -s * -x, y - 0.02, 0); kit.box(o, kit.window, 0.11, 0.2, 0.07, -s * -x, y, 0) } if (s > 0) { kit.box(o, '#4a3a30', 0.14, 0.32, 0.07, -0.55, 0, 0) } return o })
  // The sign of 1722: a golden wreath over the door.
  const arm = kit.live(g), sign = kit.live(arm, 0, 0.66, D / 2 + 0.22); kit.rod(arm, '#2b2a33', [0, 0.84, D / 2 - 0.3], [0, 0.84, D / 2 + 0.26], 0.012); kit.ring(sign, GOLD, 0.085, 0.018); kit.ball(sign, GOLD, 0.032); kit.rod(sign, GOLD, [0, 0.085, 0], [0, 0.18, 0], 0.008)
  const table = kit.live(g, 0, 0.03, -0.02); kit.box(table, '#f7f2e6', 0.92, 0.03, 0.24, 0, 0.17, 0); for (const x of [-0.4, 0.4]) kit.box(table, '#6b4a35', 0.05, 0.17, 0.18, x, 0, 0); const pot = kit.live(table, 0, 0.2, 0); kit.disk(pot, '#8b98a8', 0.07, 0.08, 0, 0, 0, 0.08, 14); kit.disk(pot, '#d9b93c', 0.07, 0.01, 0, 0.075, 0, 0.07, 14)
  const steam = Array.from({ length: 5 }, () => { const o = kit.live(table); kit.ball(o, '#ffffff', 0.035); return o })
  const eighteen = [0, 1, 2, 3, 4, 5].map((i) => { const back = i < 4, x = back ? -0.36 + i * 0.24 : i === 4 ? -0.53 : 0.53, a = actor(kit, g, ['#33405a', '#7a3f4a', '#4a4a52', '#5a6a4a', '#8a6a3a', '#3a3a44'][i], { hair: ['#e9e6dd', '#8a5a34', '#c9c2b4', '#e0c070', '#d8d4ca', '#5a3a2a'][i], size: 0.56 }), bowl = kit.live(table, x * 0.88, 0.2, back ? -0.07 : 0.03); kit.disk(bowl, '#3f6f9a', 0.025, 0.028, 0, 0, 0, 0.042, 12); kit.disk(bowl, '#d9b93c', 0.036, 0.004, 0, 0.026, 0, 0.036, 12); kit.box(g, '#6b4a35', 0.14, 0.34, 0.025, x, 0.03, back ? -0.31 : -0.02).visible = back; const spoon = kit.live(a.R, 0.02, -0.2, 0.02); kit.rod(spoon, '#e6e8ea', [0, 0, 0], [0, -0.07, 0.03], 0.008); return { a, x, back, bowl } })
  const maid = actor(kit, g, '#3f6f5a', { skirt: '#b5523a', scarf: '#f4efe2', size: 0.6 }); kit.box(maid.d, '#ffffff', 0.13, 0.15, 0.02, 0, 0.08, 0.125)
  const late = actor(kit, g, '#5a4a7a', { hat: '#26262e', size: 0.6 }), day = kit.live(g, 0, 1.6, 0.3); kit.sign(day, 'TORSDAG', 0.2, 0, 0, 0, { bg: '#fbf5e4', ink: '#7a3f35' })
  act('freden', g, {
    seconds: 14,
    cues: [cue(0.5, () => sound.tune('72:.5 72:.5 79:1', { bpm: 190, voice: 'bell', vol: 0.11 })), cue(1.5, () => sound.glide(180, 260, { dur: 0.7, vol: 0.06, type: 'sawtooth' })), cue(2.6, () => sound.tune('60:.5 64:.5 67:.5 64:.5 65:.5 69:.5 67:1 67:.5 65:.5 64:.5 62:.5 60:1.5', { bpm: 170, voice: 'wood', vol: 0.1 })), ...[5, 5.7, 6.4, 7.1, 7.8, 8.5].map((t) => cue(t, () => sound.note(88, { voice: 'glass', dur: 0.15, vol: 0.05 }))), cue(10, () => sound.tune('76:.25 79:.25 76:.25 79:.25 84:1', { bpm: 170, voice: 'glass', vol: 0.13 })), cue(10.2, () => sparks.burst(g.localToWorld(v3(0, 0.7, 0.1)), { n: 18, colors: ['#d9b93c', '#ffffff', '#fbcb16'], up: 0.6 })), cue(12.6, () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.2 }))],
    play(t) {
      const open = hold(t, 1.5, 2.3, 12, 12.7); halves.forEach((o, i) => { o.rotation.y = (i ? 1 : -1) * 2.1 * open }); show(arm, 1 - hold(t, 1.2, 1.5, 12.7, 13)); show(day, pop(part(t, 0.4, 0.8)) * (1 - ramp(t, 12.4, 12.9))); show(pot, hold(t, 3.2, 3.4, 12.6, 12.9))
      const give = hold(t, 2.7, 3.2, 4.2, 4.6); maid.seen(hold(t, 1.9, 2.2, 12.4, 12.7)); maid.at(lerp(0.2, 0.5, ramp(t, 4, 4.7)), 0.03, 0.27, lerp(Math.PI, 0.1, ramp(t, 4, 4.7)) + 0.1); maid.arms(0.3 + 1.2 * give)
      steam.forEach((o, i) => { const k = (t * 0.5 + i / 5) % 1; show(o, hold(t, 3.4, 3.8, 11.5, 12.2) * Math.sin(k * Math.PI)); o.position.set(0.05 * Math.sin(t * 2 + i), 0.3 + 0.35 * k, 0) })
      const eat = hold(t, 4.6, 5, 9.2, 9.5), cheers = hold(t, 9.5, 9.9, 11, 11.4); eighteen.forEach(({ a, x, back, bowl }, i) => { const mine = i === 3; a.seen(mine ? hold(t, 7.1, 7.3, 12.3, 12.6) : hold(t, 1.4, 1.6, 12.4, 12.7)); a.at(x, 0.04 + 0.03 * cheers * Math.abs(Math.sin(t * 9 + i)), back ? -0.2 : 0.02, back ? 0 : i === 4 ? Math.PI / 2 : -Math.PI / 2); a.arms(0.5 + 1.9 * cheers * (i % 2), 0.7 + eat * 0.85 * (0.5 + 0.5 * Math.sin(t * 5 + i * 1.3)) + 1.9 * cheers * ((i + 1) % 2)); show(bowl, pop(part(t, 3.6 + i * 0.12, 4 + i * 0.12)) * (1 - ramp(t, 12.3, 12.6))) })
      // One of them is late. There are only eighteen, so it is noticed.
      const come = ramp(t, 4.6, 6.6); late.seen(hold(t, 4.4, 4.7, 7, 7.2)); late.at(lerp(1.35, 0.42, come), 0.02 + (come > 0 && come < 1 ? 0.03 * Math.abs(Math.sin(t * 13)) : 0), lerp(0.95, 0.42, come), lerp(-1.5, Math.PI, ramp(t, 6.2, 6.7))); late.arms(0.3, 0.3 + 2.2 * hold(t, 6.3, 6.5, 6.9, 7.1))
      sign.rotation.x = 0.2 * Math.sin(t * 3) * hold(t, 1, 1.5, 12, 13)
    },
    idle(t) { sign.rotation.x = 0.08 * Math.sin(t * 1.4) },
    focus: 0.075, look: [0, 0.8, 0.1], walk: [[0, 38, 20]], photo: 10.3,
  })
}

/** Mälardrottningen: white, 73 metres, and not very good at keeping a name. */
function yacht({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, -14.15, 0, 5.05); g.rotation.y = -0.595; const s = kit.live(g), white = '#fbfaf5', hull = (k: number): [number, number][] => [[-1.5, -0.12 * k], [-1.35, -0.2 * k], [0.7, -0.22 * k], [1.3, -0.1 * k], [1.62, 0], [1.3, 0.1 * k], [0.7, 0.22 * k], [-1.35, 0.2 * k], [-1.5, 0.12 * k]]
  kit.area(s, '#2f4a5a', hull(0.94), { y: -0.08, h: 0.12, soft: false }); kit.area(s, white, hull(1), { y: 0.04, h: 0.26, soft: false }); kit.area(s, '#c9a06a', hull(0.93), { y: 0.3, h: 0.012, soft: false }); for (let i = 0; i < 13; i++) kit.box(s, kit.window, 0.05, 0.05, 0.445, -1.2 + i * 0.155, 0.17, 0).scale.z = 0.452
  kit.box(s, white, 1.9, 0.15, 0.3, -0.2, 0.31, 0); kit.box(s, kit.window, 1.8, 0.07, 0.31, -0.2, 0.355, 0); kit.box(s, white, 2.0, 0.02, 0.37, -0.2, 0.46, 0); kit.box(s, white, 0.62, 0.13, 0.25, 0.3, 0.48, 0); kit.box(s, kit.window, 0.6, 0.06, 0.26, 0.31, 0.53, 0); kit.box(s, white, 0.68, 0.02, 0.3, 0.3, 0.61, 0); kit.disk(s, '#e9c46a', 0.09, 0.28, -0.25, 0.47, 0, 0.085, 14); kit.disk(s, '#2b2a33', 0.09, 0.05, -0.25, 0.72, 0, 0.09, 14); for (const x of [0.75, -0.95]) { kit.rod(s, '#d8b070', [x, 0.3, 0], [x - 0.06, 1.15, 0], 0.014); kit.rod(s, '#d8b070', [x - 0.1, 0.95, 0], [x + 0.03, 0.95, 0], 0.008) } const fl = flag(kit, s, -1.45, 0.3, 0, 0.42); fl.rotation.y = Math.PI; fl.scale.setScalar(0.7)
  kit.box(g, '#8a6a4c', 0.5, 0.03, 0.12, 0.2, 0.33, -0.42).rotation.y = Math.PI / 2
  // The present, the father, the girl who is eighteen, and a man with a pot of paint.
  const pier = kit.live(g, 0.1, G + 0.03, -0.82), ribbon = kit.live(s), red = '#d8343c'; for (const x of [-0.75, 0.55]) { kit.box(ribbon, red, 0.07, 0.36, 0.5, x, 0.02, 0); kit.box(ribbon, red, 0.07, 0.03, 0.44, x, 0.63, 0); for (const k of [-1, 1]) kit.box(ribbon, red, 0.07, 0.28, 0.03, x, 0.37, k * 0.2) } const bow = kit.live(ribbon, -0.1, 0.8, 0); for (const k of [-1, 1]) { const r = kit.ring(bow, red, 0.16, 0.05, k * 0.19, 0.06, 0); r.scale.set(1.2, 0.75, 1) } kit.ball(bow, red, 0.08, 0, 0.05, 0)
  const girl = actor(kit, pier, '#f4a6c0', { skirt: '#f4a6c0', hair: '#c9a25a', size: 0.74 }), dad = actor(kit, pier, '#3a3a44', { hat: '#26262e', tall: true, size: 0.76 }), painter = actor(kit, s, '#f4efe2', { trousers: '#f4efe2', hat: '#4a7a9a', size: 0.66 }), cake = kit.live(pier, 0.32, 0, 0.0); kit.disk(cake, '#fff6e6', 0.13, 0.1, 0, 0.12, 0, 0.13, 16); kit.disk(cake, '#f4a6c0', 0.135, 0.03, 0, 0.21, 0, 0.13, 16); kit.box(cake, '#8a6a4c', 0.2, 0.12, 0.2); const wicks = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * TAU; kit.rod(cake, '#ffffff', [Math.cos(a) * 0.09, 0.24, Math.sin(a) * 0.09], [Math.cos(a) * 0.09, 0.3, Math.sin(a) * 0.09], 0.008); const f = kit.live(cake, Math.cos(a) * 0.09, 0.32, Math.sin(a) * 0.09); kit.ball(f, kit.lit('#ffd25a'), 0.016, 0, 0, 0, 0.026); return f })
  const brush = kit.live(painter.R, 0.02, -0.19, 0); kit.rod(brush, '#8a6a4c', [0, 0, 0], [0, -0.12, 0], 0.01); kit.box(brush, '#26407a', 0.04, 0.05, 0.02, 0, -0.16, 0)
  const names = ['Vanadis', 'Warrior', 'Troubadour', 'King', 'Cort Adeler', 'Brand VI', 'Marina', 'Gann', 'Vikingfjord', 'Lady Hutton'].map((n, i) => { const o = kit.live(g, 0.1, 1.5, 0.05); kit.sign(o, n, 0.34, 0, 0, 0, { bg: '#fffaf0', ink: ['#26407a', '#7a3f35', '#3f6f5a'][i % 3] }); return o }), from = 5, step = 0.72
  act('yacht', g, {
    seconds: 15.5,
    cues: [cue(0.9, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 190, voice: 'brass', vol: 0.11 })), cue(2.7, () => sound.hiss({ from: 1800, to: 1200, dur: 0.4, vol: 0.08 })), cue(3.3, () => { sound.glide(300, 900, { dur: 0.35, vol: 0.07 }); sparks.burst(g.localToWorld(v3(0, 0.9, 0)), { n: 30, colors: ['#d8343c', '#f4a6c0', '#ffffff'], up: 1 }) }), ...names.map((_, i) => cue(from + i * step, () => { sound.note(60 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][i], { voice: 'glass', dur: 0.25, vol: 0.13 }); sound.hiss({ from: 1100, to: 800, dur: 0.18, vol: 0.06 }) })), cue(12.5, () => { sound.glide(130, 126, { dur: 1.1, vol: 0.12, type: 'sawtooth' }) })],
    play(t) {
      const wrap = hold(t, 0.2, 0.7, 3.2, 3.6); show(ribbon, wrap); bow.scale.setScalar(1 + 0.12 * Math.sin(t * 5)); const on = hold(t, 0.2, 0.6, 4.6, 5); girl.seen(on); dad.seen(on); show(cake, on); girl.at(0.05, 0.1 * hold(t, 3.2, 3.3, 4.3, 4.6) * Math.abs(Math.sin(t * 10)), 0.02, lerp(1.2, 0.2, ramp(t, 2.9, 3.2))); dad.at(-0.28, 0, 0.0, 0.6); dad.arms(0.2, 1.8 * hold(t, 1, 1.4, 4.2, 4.5)); girl.arms(0.3 + 2.4 * hold(t, 3.2, 3.5, 4.3, 4.6)); girl.d.rotation.x = 0.25 * hold(t, 2.4, 2.6, 2.9, 3.1); wicks.forEach((f) => (f.visible = t < 2.75))
      const n = Math.min(9, Math.floor((t - from) / step)); names.forEach((o, i) => show(o, t > from - 0.05 && i === n ? (1 + 0.16 * hop(t, from + i * step, from + i * step + 0.3)) * (1 - ramp(t, 14.2, 14.7)) : 0)); painter.seen(hold(t, 4.6, 5, 12.3, 12.8)); painter.at(1.02, 0.31, 0, 0.5); painter.arms(0.3, 1.7 + 0.6 * Math.sin(t * 17))
      s.position.y = 0.02 * Math.sin(t * 1.6) * hold(t, 0, 1, 14.5, 15.5)
    },
    idle(t) { s.position.y = 0.014 * Math.sin(t * 1.3) },
    focus: 0.105, look: [0.1, 1.15, 0], walk: [[0, -25, 30]], photo: 2,
  })
}

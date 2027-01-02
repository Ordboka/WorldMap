// The sights of Söder, and what happens there when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { home, show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { COPPER, GOLD, SLATE, WHITE, hip, panes } from '../models'
import { ground } from './ground'

type Stage = World3D
/** A level floor on a slope: the height of the highest corner, with a wall under it down to the lowest. */
export function pad(kit: Kit, root: T.Object3D, x: number, z: number, w: number, d: number, turn: number, top: string, wall: string) {
  let low = 9, high = 0; const c = Math.cos(turn), s = Math.sin(turn)
  for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const y = ground(x + u * w * c + v * d * s, z - u * w * s + v * d * c); low = Math.min(low, y); high = Math.max(high, y) }
  const o = kit.group(root, x, low, z); o.rotation.y = turn; kit.box(o, wall, w, high - low + 0.02, d, 0, -0.03, 0); kit.box(o, top, w - 0.03, 0.02, d - 0.03, 0, high - low - 0.01, 0)
  const g = kit.live(root, x, high + 0.01, z); g.rotation.y = turn; return g
}
const step = (sound: Stage['sound'], t: number, n = 40, vol = 0.12) => cue(t, () => sound.note(n, { voice: 'wood', dur: 0.1, vol }))
const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(new T.Vector3(x, y, z))
const size = 0.55

export function sights(s: Stage) { nails(s); plan(s); potatoes(s); sisters(s); tanners(s); station(s); vanity(s); bow(s); blocks(s) }

/** Katarina Church loses its dome, and gets it back the slow way. */
function nails({ kit, root, sound, sparks, act }: Stage) {
  const wall = '#eec25e', g = kit.live(root, -3.9, ground(-3.9, 5.6) - 0.02, 5.6); g.rotation.y = 0.24
  const body = kit.group(g); for (const [w, d] of [[1.7, 0.56], [0.56, 1.5]]) { kit.box(body, wall, w, 0.46, d); kit.box(body, WHITE, w + 0.03, 0.03, d + 0.03, 0, 0.46, 0); hip(kit, body, SLATE, w + 0.03, d + 0.03, 0.17, 0.49, 0.72) }
  panes(kit, body, 1.7, 0.56, [0.12], 7, 1, [0.07, 0.24]); panes(kit, body, 0.56, 1.5, [0.12], 1, 6, [0.07, 0.24]); kit.box(body, '#6b4a35', 0.14, 0.22, 1.52)
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const t = kit.group(body, x * 0.36, 0, z * 0.36); kit.box(t, wall, 0.2, 0.66, 0.2); kit.lathe(t, COPPER, [[0.15, 0], [0.13, 0.05], [0.07, 0.09], [0.06, 0.15], [0, 0.24]], 0, 0.66, 0, 8) }
  kit.disk(body, wall, 0.33, 0.5, 0, 0.5, 0, 0.33, 8); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, w = kit.box(body, kit.window, 0.1, 0.22, 0.02, Math.cos(a) * 0.31, 0.68, Math.sin(a) * 0.31); w.rotation.y = Math.PI / 2 - a } kit.disk(body, WHITE, 0.36, 0.035, 0, 1.0, 0, 0.36, 8)
  // The dome in rings from below, over ribs of wood that one never sees otherwise.
  const line: [number, number][] = [[0.35, 0], [0.345, 0.1], [0.31, 0.2], [0.24, 0.29], [0.14, 0.35], [0.1, 0.37]], rings = line.slice(1).map((b, i) => { const o = kit.live(g, 0, 1.035, 0); kit.lathe(o, ['#7fb09a', '#76a892'][i % 2], [line[i], b], 0, 0, 0, 16); return o })
  const top = kit.live(g, 0, 1.4, 0); kit.disk(top, wall, 0.085, 0.14, 0, 0, 0, 0.085, 8); kit.lathe(top, COPPER, [[0.12, 0], [0.1, 0.05], [0.04, 0.1], [0.02, 0.2], [0, 0.26]], 0, 0.14, 0, 10); kit.ball(top, GOLD, 0.03, 0, 0.4, 0); kit.rod(top, GOLD, [0, 0.4, 0], [0, 0.55, 0], 0.009); kit.rod(top, GOLD, [-0.05, 0.49, 0], [0.05, 0.49, 0], 0.009)
  const ribs = Array.from({ length: 8 }, (_, i) => { const o = kit.live(g, 0, 1.035, 0); o.rotation.y = (i / 8) * TAU; kit.tube(o, '#c99a62', line.map(([r, y]): [number, number, number] => [r * 0.94, y, 0]), 0.018); o.visible = false; return o })
  const smoke = Array.from({ length: 7 }, (_, i) => { const o = kit.live(g); kit.ball(o, ['#8d8790', '#a59fa8', '#b9b4bb'][i % 3], 0.13); return o }), embers = kit.live(g, 0, 1.03, 0); kit.halo(embers, '#ff8a3c', 1.5, 0, 0.1, 0, { always: true, strength: 0.7 })
  const men = [0, 1, 2, 3].map((i) => { const a = actor(kit, g, ['#3f6f9f', '#a8503a', '#5a7a4a', '#c89a4a'][i], { hat: '#7a5a3a', trousers: '#4a4650', size: 0.46 }); kit.rod(a.R, '#8a6a4c', [0.02, -0.18, 0], [0.02, -0.18, 0.13], 0.011); kit.box(a.R, '#5a5f68', 0.03, 0.06, 0.03, 0.02, -0.21, 0.13); return a })
  const boards = kit.live(g); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; kit.box(boards, '#b98a55', 0.4, 0.018, 0.13, Math.cos(a) * 0.45, 0.99, Math.sin(a) * 0.45).rotation.y = Math.PI / 2 - a }
  const count = ['1', '26,000', '52,000'].map((n) => { const o = kit.live(g, 0, 1.86, 0.3); kit.sign(o, n, 0.24, 0, 0, 0, { bg: '#fbf5e4', ink: '#7a3f35' }); o.visible = false; return o })
  const hits = Array.from({ length: 15 }, (_, i) => 4 + i * 0.36)
  act('katarina', g, {
    seconds: 15,
    cues: [cue(0.5, () => sound.hiss({ from: 500, to: 1500, dur: 2, vol: 0.06 })), cue(2.2, () => sound.glide(220, 90, { dur: 0.8, vol: 0.05 })), ...hits.map((t, i) => cue(t, () => sound.note(78 + (i % 3) * 2, { voice: 'wood', dur: 0.06, vol: 0.13 }))), cue(11.2, () => { sound.note(50, { voice: 'bell', dur: 2.5, vol: 0.2 }); sparks.burst(spot(g, 0, 1.9, 0), { n: 24, colors: ['#ffe27a', '#ffffff', '#9fd0b8'], up: 0.7 }) }), cue(12.5, () => sound.note(50, { voice: 'bell', dur: 2.5, vol: 0.16 })), cue(13.7, () => sound.note(50, { voice: 'bell', dur: 2, vol: 0.12 }))],
    play(t) {
      const fire = hold(t, 0.3, 1, 2.6, 3.6); embers.visible = fire > 0.01; embers.scale.setScalar(Math.max(0.01, fire * (1 + 0.06 * Math.sin(t * 13))))
      rings.forEach((r, i) => { const off = ramp(t, 2.1 - i * 0.2, 2.5 - i * 0.2), on = part(t, 7.4 + i * 0.6, 7.9 + i * 0.6); r.visible = off < 0.99 || on > 0; r.scale.setScalar(Math.max(0.01, t < 4 ? 1 - off : pop(on))); r.position.y = 1.035 })
      const off = ramp(t, 0.9, 1.4), on = part(t, 10.5, 11.1); top.visible = off < 0.99 || on > 0; top.scale.setScalar(Math.max(0.01, t < 4 ? 1 - off : 1)); top.position.y = 1.4 + (t > 4 ? 0.7 * (1 - ramp(t, 10.5, 11.2)) : -0.2 * off)
      ribs.forEach((r, i) => { const k = t > 11.5 ? 0 : pop(part(t, 4 + i * 0.33, 4.35 + i * 0.33)); show(r, k) })
      smoke.forEach((o, i) => { const k = part(t, 0.6 + i * 0.25, 2.9 + i * 0.25); o.position.set(0.1 * Math.sin(i * 2) - 0.5 * k, 1.15 + 1.1 * k, 0.1 * Math.cos(i * 3)); show(o, Math.sin(k * Math.PI) * (0.7 + k)) })
      const here = hold(t, 3.3, 3.8, 11.4, 11.9); show(boards, here > 0.5 ? 1 : here * 2); men.forEach((m, i) => { const a = ((i + 0.5) / 4) * TAU + 0.1; m.seen(here); m.at(Math.cos(a) * 0.5, 1.01, Math.sin(a) * 0.5, -a - Math.PI / 2); m.arms(0.3, 1.5 + (t > 4 && t < 9.2 ? 0.75 * Math.abs(Math.sin((t - 4) * 8.73 + i)) : 0)) })
      count.forEach((c, i) => show(c, pop(part(t, [3.9, 5.7, 7.6][i], [4.2, 6, 7.9][i])) * (1 - ramp(t, [5.4, 7.3, 10][i], [5.6, 7.5, 10.4][i]))))
    },
    focus: 0.13, look: [0, 1.05, 0], walk: [[0, -24, 28], [15, -4, 32]], photo: 7.2,
  })
}

/** Åsöberget: a father rolls out a street, and meets his daughter. */
function plan({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -12.1, 2.85, 1.75, 1.1, 0.12, '#a9b56e', '#9a8f8c')
  const homes = ([[-0.17, -0.25, 0.06, 'falu'], [0.34, -0.22, -0.06, 'ochre'], [0.68, 0.2, 1.5, 'falu'], [-0.67, -0.27, 0.08, 'falu']] as const).map(([x, z, turn, c], i) => { const o = kit.live(g, x, 0, z); home(kit, o, c, 0, 0, { w: 0.25, d: 0.34, h: 0.2, turn, i, chimney: true }); return o })
  for (let i = 0; i < 9; i++) kit.box(g, '#8c3a2e', 0.02, 0.09, 0.012, -0.1 + i * 0.055, 0, 0.5); kit.box(g, '#8c3a2e', 0.5, 0.016, 0.014, 0.12, 0.06, 0.495); kit.tree(g, 0.76, -0.36, 0.42, 0, '#8fc05a')
  // The new street comes as a roll.
  const road = kit.live(g, -0.84, 0.006, 0.2); { const o = kit.group(road); kit.box(o, '#77797f', 1, 0.012, 0.3, 0.5, 0, 0); for (const z of [-0.13, 0.13]) kit.box(o, '#d9d4c8', 1, 0.014, 0.03, 0.5, 0, z); for (let i = 0; i < 6; i++) kit.box(o, '#ffffff', 0.08, 0.015, 0.014, 0.09 + i * 0.165, 0, 0) }
  const roll = kit.live(g), drum = kit.live(roll); drum.rotation.x = Math.PI / 2; kit.disk(drum, '#77797f', 0.1, 0.3, 0, -0.15, 0, 0.1, 14); for (const y of [-0.155, 0.145]) { kit.disk(drum, '#d9d4c8', 0.07, 0.012, 0, y, 0, 0.07, 12); kit.box(drum, '#77797f', 0.1, 0.014, 0.02, 0, y, 0) }
  const father = actor(kit, g, '#2f3440', { hat: '#26262e', tall: true, hair: '#b9b4ab', trousers: '#3a3a44', size: 0.6 }), anna = actor(kit, g, '#8a4a6a', { skirt: '#8a4a6a', hair: '#7a5238', hat: '#4a3a52', size }), ruler = kit.live(father.R, 0.02, -0.18, 0); kit.box(ruler, '#e8c56a', 0.025, 0.34, 0.01, 0, -0.05, 0)
  kit.ball(father.d, '#b9b4ab', 0.06, 0, 0.385, 0.05, 0.05)
  const folk = [0, 1, 2].map((i) => actor(kit, g, ['#4a7a5a', '#c89a4a', '#5a6a8a'][i], { skirt: i === 1 ? '#6a5a4a' : undefined, scarf: i === 1 ? '#f4efe2' : undefined, size: 0.48 }))
  act('aso', g, {
    seconds: 13,
    cues: [cue(0.8, () => sound.glide(90, 140, { dur: 3, vol: 0.07 })), ...[1.2, 1.9, 2.6, 3.3].map((t) => step(sound, t, 36)), cue(4.3, () => sound.note(43, { voice: 'wood', dur: 0.3, vol: 0.3 })), cue(5.4, () => sound.tune('67:.5 67:.5 72:1', { bpm: 170, voice: 'brass', vol: 0.06 })), cue(7.2, () => sound.glide(200, 90, { dur: 2, vol: 0.07 })), cue(10, () => { sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 180, voice: 'wood', vol: 0.14 }); sparks.burst(spot(g, 0.1, 0.5, 0), { n: 18, colors: ['#e0503c', '#f2c23a', '#8fc05a'], up: 0.5 }) })],
    play(t) {
      const out = 0.08 + 0.74 * ramp(t, 0.8, 4.2) - 0.03 * boing(t, 4.3) - 0.74 * ramp(t, 7.2, 9.4), here = hold(t, 0.1, 0.7, 9.4, 9.9); road.visible = here > 0.01; road.scale.set(Math.max(0.01, out), 1, Math.max(0.01, here)); roll.position.set(-0.84 + out, 0.1, 0.2); show(roll, here); drum.rotation.y = -out * 10
      father.seen(here); father.at(-0.84 + out - 0.17, 0.02, 0.2, lerp(Math.PI / 2, -Math.PI / 2 + 0.3, ramp(t, 7.4, 7.9))); const go = (t > 0.8 && t < 4.2) || (t > 7.2 && t < 9.4); father.d.position.y += go ? 0.02 * Math.abs(Math.sin(t * 9)) : 0
      father.arms(go ? 1.3 : 0.2, t < 4.3 ? 1.3 : t < 7 ? 1.5 + 0.7 * hold(t, 4.8, 5, 5.2, 5.6) * Math.sin(t * 9) : 0.1)
      const she = hold(t, 2.9, 3.3, 12.2, 12.8); anna.seen(she); anna.walk([0.3, 0.4], [0.13, 0.22], ramp(t, 3.2, 3.9), 0); anna.d.rotation.y = lerp(-Math.PI / 2, 0, ramp(t, 9.6, 10)); const no = hold(t, 3.8, 4.1, 7.3, 7.8); anna.arms(1.55 * no + 2.6 * hold(t, 10, 10.3, 11.8, 12.2)); anna.d.position.y += 0.05 * hop(t, 5.4, 5.7) + 0.05 * hop(t, 5.8, 6.1)
      homes.forEach((h, i) => { h.rotation.z = 0.05 * Math.sin(t * 24 + i) * hold(t, 2.6, 3.4, 4.2, 4.6); h.position.y = 0.07 * hop(t, 10 + i * 0.12, 10.45 + i * 0.12) })
      folk.forEach((f, i) => { const k = hold(t, 9.4 + i * 0.15, 9.8 + i * 0.15, 12.2, 12.7); f.seen(k); f.at([-0.42, 0.34, 0.62][i], 0.05 * k * Math.abs(Math.sin(t * 8 + i)), [0.28, 0.3, 0.42][i], -0.2); f.arms(2.7 * k) })
    },
    focus: 0.095, look: [0, 0.25, 0.1], walk: [[0, -8, 30]], photo: 5.5,
  })
}

/** The gardens at Tanto: she would like flowers. He would like to eat. The slope looks south, so one has to go round. */
function potatoes({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, 16.6, -0.75, 1.7, 1.3, Math.PI - 0.5, '#8fbd5c', '#a59a8c'), EARTH = '#7a5a40'
  kit.house(g, '#f0e6cc', -0.55, -0.4, { w: 0.34, d: 0.34, h: 0.24, roof: '#9b3a2c', chimney: false, pitch: 0.5 }); kit.box(g, '#9b3a2c', 0.34, 0.02, 0.12, -0.55, 0.2, -0.17); for (const x of [-0.7, -0.4]) kit.box(g, WHITE, 0.018, 0.2, 0.018, x, 0, -0.12)
  kit.house(g, '#4f7a5a', 0.6, -0.42, { w: 0.28, d: 0.3, h: 0.2, roof: '#5a4a4a', chimney: false, pitch: 0.5 }); kit.tree(g, 0.05, -0.48, 0.5, 0, '#8fc05a'); for (const x of [0, 0.1, -0.06]) kit.ball(g, '#d9402f', 0.022, x, 0.3 + x, -0.36)
  for (const s of [-1, 1]) for (let r = 0; r < 2; r++) kit.box(g, EARTH, 0.62, 0.03, 0.17, s * 0.43, 0.005, 0.06 + r * 0.24)
  const COLORS = ['#e0503c', '#f2c23a', '#c97aa0', '#ffffff', '#8a6ac0'], flower = (p: T.Object3D, i: number) => { kit.rod(p, '#4f8a45', [0, 0, 0], [0, 0.11, 0], 0.008); for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; kit.ball(p, COLORS[i % 5], 0.022, Math.cos(a) * 0.026, 0.12, Math.sin(a) * 0.026) } kit.ball(p, '#f7d55a', 0.018, 0, 0.13, 0) }
  const flowers = Array.from({ length: 12 }, (_, i) => { const o = kit.live(g, -0.68 + (i % 6) * 0.1, 0.03, 0.06 + Math.floor(i / 6) * 0.24); flower(o, i * 3); return o }), leaves = Array.from({ length: 10 }, (_, i) => { const o = kit.live(g, 0.2 + (i % 5) * 0.115, 0.03, 0.06 + Math.floor(i / 5) * 0.24); kit.ball(o, '#5f9a48', 0.045, 0, 0.03, 0, 0.04); kit.ball(o, '#ffffff', 0.012, 0.01, 0.075, 0.01); return o })
  const spuds = Array.from({ length: 22 }, (_, i) => { const o = kit.live(g); kit.ball(o, ['#d9b078', '#cfa268', '#e2bd88'][i % 3], 0.07, 0, 0, 0, 0.052, 0.055); for (const a of [0.4, 2, 4]) kit.ball(o, '#9a7448', 0.007, Math.cos(a) * 0.05, 0.02, Math.sin(a) * 0.045); return o })
  const anna = actor(kit, g, '#8a4a6a', { skirt: '#8a4a6a', hair: '#7a5238', hat: '#4a3a52', size }), man = actor(kit, g, '#5a7a9a', { hat: '#6b5238', trousers: '#5b4636', size: 0.6 }); kit.ball(man.d, '#5a4030', 0.03, 0, 0.405, 0.08, 0.014)
  const spade = kit.live(man.R, 0.02, -0.18, 0); kit.rod(spade, '#b98a55', [0, 0.14, 0], [0, -0.2, 0], 0.011); kit.box(spade, '#7d8790', 0.07, 0.1, 0.014, 0, -0.3, 0)
  const can = kit.live(anna.R, 0.02, -0.2, 0.02); kit.disk(can, '#5f9ab0', 0.04, 0.08, 0, -0.08, 0); kit.rod(can, '#5f9ab0', [0, -0.05, 0.03], [0, 0.02, 0.12], 0.01)
  const letter = kit.live(g); kit.box(letter, '#fffaf0', 0.15, 0.1, 0.008, 0, -0.05, 0); kit.cut(letter, '#e6dcc4', [[-0.075, 0.05], [0.075, 0.05], [0, -0.01]], 0.012); const crown = kit.live(g); flower(crown, 0); crown.visible = false
  const heap = (i: number): [number, number, number] => { const row = i < 10 ? 0 : i < 17 ? 1 : i < 21 ? 2 : 3, n = [10, 7, 4, 1][row], k = i - [0, 10, 17, 21][row], a = (k / n) * TAU, r = [0.24, 0.16, 0.08, 0][row]; return [0.43 + Math.cos(a) * r, 0.08 + row * 0.09, 0.19 + Math.sin(a) * r] }
  act('tanto', g, {
    seconds: 14.5,
    cues: [...Array.from({ length: 6 }, (_, i) => cue(1 + i * 0.25, () => sound.note(72 + i * 2, { voice: 'glass', dur: 0.2, vol: 0.07 }))), ...[2.4, 3.1, 3.8].map((t) => cue(t, () => sound.hiss({ from: 700, to: 300, dur: 0.2, vol: 0.12 }))), cue(5, () => sound.hiss({ from: 1800, to: 2600, dur: 0.9, vol: 0.05 })), cue(6.7, () => sound.glide(500, 260, { dur: 0.5, vol: 0.06 })), ...Array.from({ length: 11 }, (_, i) => cue(8 + i * 0.28, () => sound.note(45 + (i % 4) * 2, { voice: 'wood', dur: 0.1, vol: 0.16 }))), cue(12.3, () => { sound.tune('67:.5 71:.5 74:1', { bpm: 170, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, 0.43, 0.6, 0.2), { n: 16, colors: COLORS, up: 0.5 }) })],
    play(t) {
      const busy = t > 0.2 && t < 14.3; flowers.forEach((f, i) => show(f, busy ? pop(part(t, 1 + (i % 6) * 0.25, 1.4 + (i % 6) * 0.25)) : 1))
      leaves.forEach((l, i) => show(l, 1 - ramp(t, 7.9 + i * 0.25, 8.1 + i * 0.25) + ramp(t, 14, 14.4)))
      const here = hold(t, 0.1, 0.5, 13.9, 14.4); anna.seen(here); man.seen(here); const on = ramp(t, 11, 11.9); anna.walk([-0.42, 0.52], [0.12, 0.5], on, 0); if (on <= 0) anna.d.rotation.y = lerp(Math.PI, Math.PI / 2, ramp(t, 5, 5.4)); if (on >= 1) anna.d.rotation.y = lerp(Math.PI / 2, 0.3, ramp(t, 12.6, 13))
      man.at(0.84 - 0.02, 0, 0.44, t < 4.4 ? -2.2 : t < 7.6 ? -Math.PI / 2 : t < 11 ? -2.2 : lerp(-2.2, -0.4, ramp(t, 12.3, 12.7)))
      const dig = (t > 2 && t < 4.2) || (t > 7.7 && t < 11); man.arms(dig ? 0.9 + 0.4 * Math.sin(t * 9) : t > 4.4 && t < 5.2 ? 2.4 : 0.3, dig ? 0.9 + 0.4 * Math.sin(t * 9) : 0.4); anna.arms(t < 3 ? 1.1 : t > 5.9 && t < 7.6 ? 1.5 : 0.3 + 1.7 * hold(t, 11.8, 12.1, 12.5, 12.9), t < 3 ? 1.1 + 0.15 * Math.sin(t * 6) : 0.3 + 1.7 * hold(t, 11.8, 12.1, 12.5, 12.9)); can.visible = t < 4.6 || t > 14.3
      anna.d.position.y += 0.05 * hop(t, 6.7, 7) + 0.05 * hop(t, 7.05, 7.35)
      const f = ramp(t, 4.9, 6); letter.visible = t > 4.6 && t < 7.7; letter.position.set(lerp(0.74, -0.27, f), 0.3 + 0.45 * Math.sin(f * Math.PI), 0.53); letter.rotation.set(0, 0.2, 0.35 * Math.sin(t * 7) * (f < 1 ? 1 : 0)); letter.scale.setScalar(t > 7.4 ? Math.max(0.01, 1 - ramp(t, 7.4, 7.7)) : 1.25)
      spuds.forEach((s, i) => { const a = 8 + i * 0.14, k = part(t, a, a + 0.55), [x, y, z] = heap(i); show(s, k > 0 ? Math.min(1, k * 4) * (1 - ramp(t, 13.9, 14.4)) : 0, 1.15); s.position.set(lerp(0.43, x, k), lerp(0, y, k) + 0.5 * 4 * k * (1 - k), lerp(0.3, z, k)); s.rotation.set(k * 6 + i, i * 1.3, 0) })
      show(crown, pop(part(t, 12.1, 12.5)) * (1 - ramp(t, 13.9, 14.3)), 1.5); crown.position.set(0.43, 0.37, 0.19)
    },
    focus: 0.095, look: [0, 0.24, 0.1], walk: [[0, 150, 34]], photo: 12.9,
  })
}

/** Högalid: whoever pays most gets the taller tower. */
function sisters({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 17.5, ground(17.5, 5.3) - 0.02, 5.25), brick = '#a8553e'; g.rotation.y = -Math.PI / 2 + 0.55
  const n = kit.group(g, 0, 0, -0.25); kit.box(n, brick, 0.56, 0.62, 1.05); kit.cut(n, SLATE, [[-0.3, 0], [0.3, 0], [0, 0.3]], 1.08, 0, 0.62, 0); panes(kit, n, 0.56, 1.05, [0.14], 2, 5, [0.06, 0.34]); kit.box(n, brick, 0.2, 0.36, 0.3, 0, 0, 0.6); kit.box(n, kit.window, 0.07, 0.2, 0.31, 0, 0.08, 0.6)
  const towers = [-1, 1].map((s) => { const o = kit.live(g, s * 0.26, 0, 0.32), stem = kit.live(o), hat = kit.live(o); kit.box(stem, brick, 0.24, 1.42, 0.24); for (const y of [0.3, 0.62, 0.94]) kit.box(stem, '#3a2f2c', 0.05, 0.12, 0.25, 0, y, 0); for (const x of [-0.05, 0.05]) { kit.box(stem, '#3a2f2c', 0.05, 0.15, 0.25, x, 1.2, 0); kit.box(stem, '#3a2f2c', 0.25, 0.15, 0.05, 0, 1.2, x) }
    if (s > 0) { kit.lathe(hat, COPPER, [[0.16, 0], [0.145, 0.09], [0.07, 0.17], [0.03, 0.3], [0, 0.42]], 0, 0, 0, 8); kit.rod(hat, '#3a3a44', [0, 0.4, 0], [0, 0.5, 0], 0.008); kit.cut(hat, GOLD, [[-0.06, 0.02], [-0.02, 0.05], [0.02, 0.04], [0.05, 0.08], [0.07, 0.05], [0.04, 0], [-0.02, -0.02]], 0.014, 0, 0.5, 0) }
    else { kit.lathe(hat, COPPER, [[0.16, 0], [0.15, 0.06], [0.09, 0.1], [0.09, 0.2], [0.11, 0.22], [0.04, 0.3], [0, 0.42]], 0, 0, 0, 8); kit.rod(hat, GOLD, [0, 0.4, 0], [0, 0.58, 0], 0.01); kit.rod(hat, GOLD, [-0.05, 0.52, 0], [0.05, 0.52, 0], 0.01) } return { stem, hat } })
  const girls = [-1, 1].map((s) => { const a = actor(kit, g, s < 0 ? '#c9577a' : '#3f78b5', { skirt: s < 0 ? '#c9577a' : '#3f78b5', hat: s < 0 ? '#7a2f4a' : '#24466e', hair: '#d9a85a', size: 0.62 }), bag = kit.live(a.R, 0.02, -0.2, 0); kit.ball(bag, '#8a6a3a', 0.05, 0, -0.04, 0, 0.055); kit.disk(bag, GOLD, 0.02, 0.02, 0, 0.01, 0); return a })
  const coins = Array.from({ length: 10 }, (_, i) => { const o = kit.live(g); kit.disk(o, GOLD, 0.032, 0.012, 0, 0, 0, 0.032, 10); o.userData.i = i; return o }), tape = kit.live(g, 0, 1.42, 0.5); kit.sign(tape, '84 m = 84 m', 0.17, 0, 0, 0, { bg: '#fbf5e4', ink: '#7a3f35' })
  /** When each of them pays, and how high her tower is after that. */
  const PAYS: [number, number, number][] = [[1.2, 0, 1.14], [3, 1, 1.26], [4.8, 0, 1.36], [6.4, 1, 1.46]], tall = (t: number, s: number) => { let k = 1; for (const [a, who, to] of PAYS) if (who === s) k = lerp(k, to, pop(part(t, a + 0.5, a + 1.1))); return lerp(k, 1, ramp(t, 9, 9.8)) }
  act('hogalid', g, {
    seconds: 13,
    cues: [...PAYS.flatMap(([t], i) => [cue(t, () => sound.tune('84:.25 88:.25 91:.25', { bpm: 200, voice: 'glass', vol: 0.09 })), cue(t + 0.5, () => sound.glide(150 + i * 40, 320 + i * 60, { dur: 0.6, vol: 0.08 }))]), cue(8.2, () => sound.note(41, { voice: 'organ', dur: 0.8, vol: 0.08 })), cue(9, () => sound.glide(420, 150, { dur: 0.8, vol: 0.08 })), cue(10.1, () => { sound.tune('60:1 67:1', { bpm: 100, voice: 'bell', vol: 0.16 }); sparks.burst(spot(g, 0, 1.9, 0.4), { n: 20, colors: ['#ffe27a', '#c9577a', '#3f78b5'], up: 0.5 }) })],
    play(t) {
      towers.forEach(({ stem, hat }, i) => { const k = tall(t, i); stem.scale.y = k; hat.position.y = 1.42 * k; hat.rotation.z = 0.06 * boing(t, PAYS[i ? 1 : 0][0] + 1.1) })
      const here = hold(t, 0.1, 0.6, 12.2, 12.8); girls.forEach((a, i) => { const s = i ? 1 : -1, mine = PAYS.filter((p) => p[1] === i), pay = Math.max(...mine.map(([p]) => hold(t, p - 0.2, p, p + 0.4, p + 0.7))), hug = ramp(t, 10.1, 10.7), proud = Math.max(...mine.map(([p]) => hold(t, p + 1, p + 1.2, p + 1.6, p + 1.9)))
        a.seen(here); a.at(s * lerp(0.34, 0.1, hug), 0.06 * proud * Math.abs(Math.sin(t * 9)), lerp(0.86, 0.9, hug), t > 9.9 ? lerp(Math.PI, 0, ramp(t, 10, 10.5)) : pay > 0.1 ? Math.PI : s * -1.2); a.arms(0.2 + 1.9 * hug * (1 - ramp(t, 11.9, 12.3)), 0.3 + 2.2 * pay + 1.9 * hug * (1 - ramp(t, 11.9, 12.3))) })
      coins.forEach((c, i) => { let on = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); for (const [a, who] of PAYS) { const k = part(t, a + (i % 10) * 0.04, a + 0.45 + (i % 10) * 0.04); if (k > 0 && k < 1) { on = true; const s = who ? 1 : -1; c.position.set(s * lerp(0.38, 0.26 + 0.1 * (dice(i) - 0.5), k), 0.25 + 1.6 * k * (1 - k) + 0.1 * dice(i, 2), lerp(0.84, 0.5, k)); c.rotation.set(t * 9 + i, 0, t * 7) } } c.visible = on })
      show(tape, pop(part(t, 9.9, 10.4)) * (1 - ramp(t, 12.2, 12.6)))
    },
    focus: 0.145, look: [0, 1.15, 0.3], walk: [[0, 300, 16]], photo: 7.9,
  })
}

/** Skinnarviksberget, now and when it was the tanners’. */
function tanners({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 13.3, ground(13.3, 7.8), 7.8)
  const rug = (x: number, z: number, c: string, turn: number) => { const o = kit.live(g, x, ground(13.3 + x, 7.8 + z) - ground(13.3, 7.8) + 0.012, z); o.rotation.y = turn; kit.box(o, c, 0.5, 0.012, 0.36); for (const k of [-0.15, 0.05]) kit.box(o, WHITE, 0.04, 0.014, 0.36, k, 0, 0); kit.box(o, '#b98a55', 0.12, 0.07, 0.09, -0.15, 0.01, -0.08); kit.rod(o, '#4f7a3a', [0.02, 0.01, 0.1], [0.02, 0.1, 0.1], 0.014); return o }
  const rugs = [rug(-0.3, 0.22, '#e0503c', 0.3), rug(0.34, 0.1, '#3f78b5', -0.2)]
  const now = [0, 1, 2, 3, 4].map((i) => { const a = actor(kit, g, ['#f2c23a', '#5a9a6c', '#e88a4a', '#c97aa0', '#3f7fc0'][i], { hair: ['#e2c07a', '#4a3528', '#8a5a3a', '#d9a85a', '#2b2320'][i], size }); return a }), SEAT: [number, number][] = [[-0.38, 0.26], [-0.2, 0.16], [0.24, 0.12], [0.44, 0.06], [-0.02, -0.28]]
  const old = kit.live(g), vats = [[-0.45, 0.1], [0.05, 0.22], [0.48, 0.05]].map(([x, z], i) => { const o = kit.live(old, x, ground(13.3 + x, 7.8 + z) - ground(13.3, 7.8), z); kit.disk(o, '#7a5a3a', 0.15, 0.2, 0, -0.02, 0, 0.17, 14); for (const y of [0.02, 0.14]) kit.ring(o, '#4a4440', 0.162, 0.01, 0, y, 0).rotation.x = Math.PI / 2; kit.disk(o, ['#6f7a3a', '#8a6a3a', '#7a6a2f'][i], 0.15, 0.012, 0, 0.17, 0); return o })
  const line = kit.live(old, 0, 0, -0.35); for (const x of [-0.6, 0, 0.6]) kit.rod(line, '#7a5a3a', [x, -0.1, 0], [x, 0.5, 0], 0.016); kit.rod(line, '#7a5a3a', [-0.62, 0.48, 0], [0.62, 0.48, 0], 0.012)
  const hides = [-0.42, -0.16, 0.17, 0.43].map((x, i) => { const o = kit.live(line, x, 0.48, 0.01); kit.cut(o, ['#b9854f', '#a06f42', '#c99a68', '#8a5f3a'][i], [[-0.1, 0], [0.1, 0], [0.07, -0.1], [0.11, -0.26], [0.05, -0.24], [0, -0.3], [-0.05, -0.24], [-0.11, -0.26], [-0.07, -0.1]], 0.014); return o })
  const men = [0, 1, 2].map((i) => { const a = actor(kit, old, ['#6a5a42', '#7a4a3a', '#5a6350'][i], { hat: '#4a3a2e', trousers: '#4a4038', size: 0.6 }); kit.rod(a.R, '#b98a55', [0.02, -0.05, 0], [0.02, -0.36, 0.06], 0.013); return a }), lady = actor(kit, g, '#8a6ac0', { skirt: '#8a6ac0', hair: '#e9e4da', hat: '#5a3f8a', size })
  const reek = Array.from({ length: 12 }, (_, i) => { const o = kit.live(old); kit.ball(o, ['#a9b85a', '#b9c46a', '#98a84c'][i % 3], 0.08); return o })
  const sun = kit.live(g, 1.0, 0.9, -0.25); kit.ball(sun, kit.lit('#ffb04a'), 0.2); kit.halo(sun, '#ff9a4a', 1.5, 0, 0, 0, { always: true, strength: 0.7 }); sun.visible = false
  act('skinnarv', g, {
    seconds: 15,
    cues: [cue(0.9, () => sound.glide(600, 200, { dur: 0.6, vol: 0.07 })), ...[1.8, 2.5, 3.2, 3.9, 4.6].map((t, i) => cue(t, () => sound.note(33 + (i % 3) * 4, { voice: 'wood', dur: 0.2, vol: 0.14 }))), cue(5.2, () => sound.glide(700, 950, { dur: 0.35, vol: 0.07 })), cue(7.9, () => sound.glide(200, 600, { dur: 0.6, vol: 0.06 })), cue(9.3, () => sound.tune('64:1 67:1 71:1 74:1 71:2', { bpm: 110, voice: 'wood', vol: 0.1 })), cue(12.6, () => { sound.tune('76:.5 79:.5 83:1', { bpm: 160, voice: 'glass', vol: 0.1 }); sparks.burst(spot(g, 0.1, 0.5, 0.1), { n: 14, colors: ['#ffb04a', '#ffe27a', '#ff8a6a'], up: 0.4 }) })],
    play(t) {
      const past = hold(t, 0.9, 1.4, 7.8, 8.3); show(old, past); rugs.forEach((r) => show(r, 1 - ramp(t, 0.6, 1) + ramp(t, 8.3, 8.8)))
      now.forEach((a, i) => { const k = 1 - ramp(t, 0.5 + i * 0.06, 0.9 + i * 0.06) + ramp(t, 8.5 + i * 0.12, 8.9 + i * 0.12), [x, z] = SEAT[i], up = hold(t, 12.3, 12.6, 14.2, 14.7); a.seen(k); a.at(x, ground(13.3 + x, 7.8 + z) - ground(13.3, 7.8) - (i < 4 ? 0.07 : 0) + 0.05 * up * Math.abs(Math.sin(t * 8 + i)) + (i < 4 ? 0.07 * up : 0), z, lerp(0.2 + i * 0.25, 1.5, ramp(t, 9.2, 9.8) * (1 - ramp(t, 14.3, 14.9)))); a.arms(0.4 + 2.2 * up, 0.5 + 2.2 * up) })
      men.forEach((m, i) => { m.at([-0.45, 0.05, 0.48][i], 0, [-0.12, 0, -0.17][i], 0); m.arms(0.6, 1 + 0.35 * Math.sin(t * 5 + i * 2)) }); hides.forEach((h, i) => { h.rotation.x = 0.14 * Math.sin(t * 2.2 + i) })
      reek.forEach((r, i) => { const k = (t * 0.45 + i / 12) % 1, [x, z] = [[-0.45, 0.1], [0.05, 0.22], [0.48, 0.05]][i % 3]; r.position.set(x + 0.12 * Math.sin(k * 7 + i), 0.2 + 0.75 * k, z); show(r, Math.sin(k * Math.PI) * (0.5 + 0.7 * k)) }); vats.forEach((v, i) => { v.rotation.z = 0.02 * Math.sin(t * 5 + i) })
      const she = hold(t, 3.3, 3.6, 7, 7.3), back = part(t, 5.4, 6.9); lady.seen(she); if (back > 0) lady.walk([-0.1, 0.52], [-0.95, 0.35], back, -0.02); else lady.walk([-0.8, 0.5], [-0.1, 0.52], ramp(t, 3.4, 4.9), 0); lady.arms(back > 0 ? 1.8 : 0.3, back > 0 ? 2.5 : 0.3 + 2.2 * hold(t, 4.9, 5.2, 9, 9.1))
      const s = part(t, 9, 14); show(sun, hold(t, 9, 9.6, 13.6, 14.3)); sun.position.set(1.05, lerp(0.95, -0.15, s), -0.15)
    },
    focus: 0.09, look: [0.05, 0.28, 0], walk: [[0, -18, 30]], photo: 4.9,
  })
}

/** The electricity station that faced Mecca before anybody asked it to. */
function station({ kit, root, sound, act }: Stage) {
  const g = kit.live(root, -0.8, ground(-0.8, 3.45), 3.4), TURN = 0.555, brick = '#d3a06a', b = kit.group(g); b.rotation.y = TURN; b.position.set(-0.08, -0.02, -0.12)
  kit.box(b, brick, 1.15, 0.66, 0.66); kit.box(b, '#8a4a34', 1.17, 0.05, 0.68); kit.box(b, '#e9cf9e', 1.18, 0.035, 0.69, 0, 0.62, 0); hip(kit, b, '#6fa08c', 1.2, 0.71, 0.2, 0.655, 0.7)
  const glass = [-0.4, -0.2, 0, 0.2, 0.4].map((x) => { const arch = (w: number, h: number): [number, number][] => [[-w, 0], [w, 0], [w, h], [w * 0.8, h + w * 0.6], [w * 0.4, h + w * 0.95], [0, h + w * 1.08], [-w * 0.4, h + w * 0.95], [-w * 0.8, h + w * 0.6], [-w, h]]; kit.cut(b, '#8a4a34', arch(0.078, 0.33), 0.68, x, 0.07, 0); kit.cut(b, '#4b5866', arch(0.06, 0.33), 0.69, x, 0.08, 0); const o = kit.live(b, x, 0.08, 0); kit.cut(o, kit.lit('#ffd98a'), arch(0.06, 0.33), 0.7); for (const z of [-1, 1]) { kit.disk(b, '#f0deb0', 0.034, 0.012, x + 0.1, 0.55, z * 0.335).rotation.x = Math.PI / 2; kit.ball(b, '#b86a3a', 0.012, x + 0.1, 0.55, z * 0.345) } return o })
  const m = kit.group(b, -0.72, 0, 0.1); kit.disk(m, brick, 0.06, 0.95, 0, 0, 0, 0.05, 10); kit.disk(m, '#e9cf9e', 0.085, 0.03, 0, 0.8, 0); kit.cone(m, COPPER, 0.07, 0.2, 0, 0.95, 0, 10); kit.ring(m, GOLD, 0.03, 0.006, 0, 1.2, 0)
  // Before: a row of street lamps that hang on its wires. Then: a compass on the square.
  const wires = kit.live(g), posts = [[-0.62, 0.5], [-0.2, 0.62], [0.24, 0.6], [0.66, 0.42]]; posts.forEach(([x, z]) => { kit.rod(wires, '#3a3f48', [x, 0, z], [x, 0.42, z], 0.013); kit.rod(wires, '#3a3f48', [x, 0.42, z], [x + 0.08, 0.42, z], 0.009) }); for (let i = 0; i < 3; i++) { const [a, c] = posts[i], [d, e] = posts[i + 1]; kit.tube(wires, '#2b2a33', [[a, 0.42, c], [(a + d) / 2, 0.37, (c + e) / 2], [d, 0.42, e]], 0.005) }
  const bulbs = posts.map(([x, z]) => { const o = kit.live(wires, x + 0.08, 0.38, z); kit.ball(o, kit.lit('#fff0b8'), 0.034); kit.halo(o, '#ffd98a', 0.6, 0, 0, 0, { always: true, strength: 0.6 }); return o })
  const dial = kit.live(g, 0.2, 0.012, 0.42); kit.disk(dial, '#f6efdf', 0.24, 0.014, 0, 0, 0, 0.24, 32); kit.ring(dial, '#8a4a34', 0.22, 0.01, 0, 0.012, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.box(dial, '#8a4a34', 0.012, 0.018, i % 2 ? 0.03 : 0.05, Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18).rotation.y = a }
  const needle = kit.live(dial, 0, 0.022, 0); { const o = kit.group(needle); o.rotation.x = -Math.PI / 2; kit.cut(o, '#d9a23c', [[-0.03, 0], [0.03, 0], [0, 0.17]], 0.012); kit.cut(o, '#5a5f68', [[-0.03, 0], [0.03, 0], [0, -0.12]], 0.012) }
  const way = kit.live(g, 0.2, 0.03, 0.42); way.rotation.y = TURN; for (let i = 0; i < 4; i++) kit.cut(kit.group(way, 0, 0, -0.3 - i * 0.07), '#d9a23c', [[-0.03, 0], [0.03, 0], [0, 0.03]], 0.02).rotation.x = -Math.PI / 2
  const folk = Array.from({ length: 8 }, (_, i) => actor(kit, g, ['#3f6f9f', '#6a8a6a', '#8a5a4a', '#e8e2d2', '#5a4a7a', '#c89a4a', '#4a5560', '#a8705a'][i], { skirt: i % 3 === 1 ? '#4a5a6a' : undefined, scarf: i % 3 === 1 ? ['#d9c6a0', '#7a9ab0', '#c98a8a'][(i / 3) | 0] : undefined, hair: ['#2b2320', '#4a3528', '#241d2b'][i % 3], skin: ['#d9a070', '#f0c09a', '#8a5a3c', '#c98a5c'][i % 4], size: 0.5 }))
  act('station', g, {
    seconds: 15,
    cues: [cue(0.6, () => sound.note(45, { voice: 'wood', dur: 0.2, vol: 0.2 })), cue(0.8, () => sound.glide(50, 100, { dur: 3.4, vol: 0.06 })), ...[1.2, 1.7, 2.2, 2.7].map((t, i) => cue(t, () => sound.note(72 + i * 3, { voice: 'glass', dur: 0.3, vol: 0.09 }))), cue(4.6, () => sound.glide(100, 45, { dur: 1, vol: 0.05 })), cue(8, () => sound.note(79, { voice: 'glass', dur: 1.2, vol: 0.12 })), ...[9.6, 10.2, 10.8, 11.4, 12].map((t, i) => cue(t, () => sound.note([60, 64, 67, 71, 72][i], { voice: 'glass', dur: 1, vol: 0.07 })))],
    play(t) {
      const past = hold(t, 0.1, 0.6, 5, 5.6); show(wires, past > 0.02 ? 1 : 0); wires.scale.y = Math.max(0.01, past); bulbs.forEach((b, i) => show(b, pop(part(t, 1.2 + i * 0.5, 1.5 + i * 0.5)) * (1 - ramp(t, 4.4, 4.7)) * (1 + 0.06 * Math.sin(t * 30 + i))))
      const d = hold(t, 5.3, 5.8, 13.9, 14.5), k = part(t, 5.8, 8); show(dial, d); needle.rotation.y = Math.PI + (TURN - Math.PI) * ramp(k, 0, 0.8) + 0.3 * boing(t, 7.5, 12, 3); show(way, pop(part(t, 8, 8.5)) * (1 - ramp(t, 13.9, 14.4)))
      glass.forEach((o, i) => { o.visible = t > 0.8 && t < 14.8; const a = Math.max(hold(t, 0.8, 1.2, 4.3, 4.7), hold(t, 9.6 + i * 0.6, 10 + i * 0.6, 14.2, 14.7)); o.scale.set(a > 0.02 ? 1 : 0.01, Math.max(0.01, a), a > 0.02 ? 1 : 0.5) })
      folk.forEach((f, i) => { const a = 8.4 + i * 0.3, k = part(t, a, a + 3), s = i % 2 ? 1 : -1, from: [number, number] = [s * (0.72 + 0.03 * i), 0.62 - 0.02 * i], to: [number, number] = [0.13 + (i % 4) * 0.13 - 0.16, 0.36 + (i % 4) * -0.07]; f.seen(hold(t, a, a + 0.3, a + 2.7, a + 3)); f.walk(from, to, k); f.arms(0.25 * Math.sin(t * 8 + i), -0.25 * Math.sin(t * 8 + i)) })
    },
    focus: 0.1, look: [0, 0.3, 0.2], walk: [[0, 6, 44]], photo: 9.9, solo: true,
  })
}

/** Fåfängan: everything that money can build, and how quickly one leaves it. */
function vanity({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, -15.5, ground(-15.5, 2.95), 2.95), yellow = '#ecc35a'
  const base = kit.live(g), hall = kit.live(g), roof = kit.live(g, 0, 0.34, 0), cap = kit.live(g, 0, 0.5, 0); kit.box(base, '#a59a8c', 0.7, 0.06, 0.56, 0, 0, 0); kit.box(hall, yellow, 0.56, 0.3, 0.42, 0, 0.05, 0); panes(kit, hall, 0.56, 0.42, [0.11], 4, 3, [0.07, 0.15]); kit.box(hall, WHITE, 0.6, 0.025, 0.46, 0, 0.335, 0); kit.box(hall, '#5a7a6a', 0.1, 0.2, 0.43, 0, 0.05, 0); hip(kit, roof, '#8c4a38', 0.62, 0.48, 0.17, 0.02, 0.5); kit.box(cap, yellow, 0.16, 0.11, 0.14, 0, 0, 0); kit.cone(cap, '#8c4a38', 0.14, 0.12, 0, 0.11, 0, 4).rotation.y = Math.PI / 4; kit.ball(cap, GOLD, 0.025, 0, 0.25, 0)
  const limes = Array.from({ length: 10 }, (_, i) => { const o = kit.live(g, i < 5 ? -0.52 : 0.52, 0, -0.34 + (i % 5) * 0.19); kit.rod(o, '#7a5a3a', [0, 0, 0], [0, 0.16, 0], 0.014); kit.box(o, '#6fa54b', 0.15, 0.17, 0.15, 0, 0.14, 0); return o })
  const wall = kit.group(g); for (const x of [-0.4, 0.4]) kit.box(wall, '#a59a8c', 0.46, 0.07, 0.05, x, -0.02, 0.53)
  const cafe = [[-0.28, 0.42], [0.26, 0.42]].map(([x, z], i) => { const o = kit.live(g, x, 0, z); kit.rod(o, '#d9d4c8', [0, 0, 0], [0, 0.26, 0], 0.008); kit.cone(o, i ? '#3f78b5' : '#e0503c', 0.15, 0.08, 0, 0.23, 0, 10); kit.disk(o, WHITE, 0.06, 0.01, 0, 0.1, 0); return o }), poles = [-0.66, 0.66].map((x) => { const o = kit.live(g, x, 0, 0.5); kit.flag(o, 0, 0, 0, { h: 0.55, field: '#1267a8', edge: '#fbcb16', cross: '#fbcb16' }); return o })
  const lundin = actor(kit, g, '#7a3f8a', { hat: '#26262e', hair: '#f1ede2', trousers: '#e8dcc0', size: 0.64 }), bag = kit.live(lundin.R, 0.02, -0.2, 0); kit.box(bag, '#8a5a34', 0.05, 0.13, 0.19, 0, -0.14, 0); kit.box(bag, GOLD, 0.055, 0.02, 0.03, 0, -0.06, 0.05)
  const chair = kit.live(g, 0.06, 0, 0.42); kit.box(chair, '#a8503a', 0.13, 0.08, 0.1); kit.box(chair, '#a8503a', 0.13, 0.2, 0.02, 0, 0, -0.05); const law = [0, 1].map((i) => { const a = actor(kit, g, '#2f4a7a', { hat: '#26262e', trousers: '#e8dcc0', size: 0.6 }); if (!i) { kit.box(a.R, '#fffaf0', 0.1, 0.17, 0.008, 0.02, -0.24, 0.02); kit.box(a.R, '#a8302a', 0.03, 0.03, 0.012, 0.02, -0.3, 0.02) } return a }), guest = actor(kit, g, '#5a9a6c', { hair: '#e2c07a', size })
  const grow: [T.Object3D, number][] = [[base, 1.4], [hall, 1.9], [roof, 2.5], [cap, 3]]
  act('fafangan', g, {
    seconds: 15,
    cues: [...grow.map(([, t], i) => cue(t, () => sound.note(48 + i * 4, { voice: 'wood', dur: 0.2, vol: 0.2 }))), ...[3.5, 3.8, 4.1, 4.4, 4.7].map((t, i) => cue(t, () => sound.note(72 + i * 2, { voice: 'glass', dur: 0.15, vol: 0.07 }))), cue(5.4, () => sound.tune('67:.5 72:.5 76:1', { bpm: 150, voice: 'brass', vol: 0.05 })), cue(7.3, () => sound.tune('48:.5 48:.5 47:1', { bpm: 130, voice: 'brass', vol: 0.07 })), ...Array.from({ length: 8 }, (_, i) => step(sound, 8.7 + i * 0.2, 50, 0.1)), cue(12.4, () => { sound.tune('64:.5 67:.5 72:1', { bpm: 170, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, 0, 0.6, 0.4), { n: 16, colors: ['#1267a8', '#fbcb16', '#ffffff'], up: 0.5 }) })],
    play(t) {
      const gone = ramp(t, 0.2, 0.9); grow.forEach(([o, a]) => show(o, t < 1 ? 1 - gone : pop(part(t, a, a + 0.45)))); limes.forEach((o, i) => show(o, t < 1 ? 1 - gone : pop(part(t, 3.5 + (i % 5) * 0.3, 3.85 + (i % 5) * 0.3)))); cafe.forEach((o, i) => show(o, t < 1 ? 1 - gone : pop(part(t, 12 + i * 0.2, 12.4 + i * 0.2)))); poles.forEach((o) => show(o, t < 1 ? 1 - gone : pop(part(t, 12.3, 12.8))))
      const run = part(t, 8.6, 10.3), here = hold(t, 0.8, 1.2, 10.1, 10.4); lundin.seen(here); if (run > 0) lundin.walk([0.06, 0.47], [-0.92, 0.42], run, -0.05 * run); else lundin.at(0.06, 0.1 * hop(t, 7.5, 7.9) - 0.03 * hold(t, 5, 5.3, 7.4, 7.6), 0.47, t < 4.9 ? lerp(Math.PI, 0, ramp(t, 4.7, 5)) : 0); bag.visible = t > 8.3; lundin.arms(run > 0 ? 1.5 : 0.4, run > 0 ? 0.4 : t < 4.6 && t > 1.2 ? 1.9 + 0.5 * Math.sin(t * 6) : 0.5 + 1.8 * hold(t, 7.5, 7.7, 8, 8.3)); show(chair, hold(t, 4.8, 5.1, 11.5, 11.9))
      law.forEach((a, i) => { a.seen(hold(t, 6.1, 6.5, 11.5, 11.9)); const k = ramp(t, 6.3, 7.3), c = part(t, 9.2, 10.4); if (c > 0) a.walk([0.38 + i * 0.16, 0.5 + i * 0.1], [-0.5 + i * 0.2, 0.47 + i * 0.1], c); else a.walk([0.85, 0.55 + i * 0.1], [0.38 + i * 0.16, 0.5 + i * 0.1], k); a.arms(0.3, i ? 0.3 : t < 9 ? 1.6 : 0.4 + 2 * hold(t, 10.5, 10.7, 11.2, 11.5)) })
      guest.seen(hold(t, 12.3, 12.7, 14.3, 14.8)); guest.at(0.04, 0.03 * Math.abs(Math.sin(t * 5)), 0.46, 0); guest.arms(0.5, 2.6 + 0.3 * Math.sin(t * 9))
    },
    focus: 0.095, look: [0, 0.28, 0.2], walk: [[0, 8, 26]], photo: 8.0,
  })
}

/** Bågen: a window cleaner gets to the window that is none. */
function bow({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 3.8, ground(3.8, 2.1) - 0.02, 2.55), still = kit.group(g), N = 15, R0 = 1.18, H0 = 0.92, c = '#e6cfae', FALSE = 9, lit: { o: T.Object3D; i: number }[] = []
  for (let i = 0; i < N; i++) {
    const a = Math.PI + ((i + 0.5) / N) * Math.PI, q = kit.group(still, Math.cos(a) * R0, 0, Math.sin(a) * R0), w = ((Math.PI * R0) / N) * 1.13; q.rotation.y = -a - Math.PI / 2
    kit.box(q, c, w, H0, 0.28); kit.box(q, '#f3e4c8', w + 0.01, 0.05, 0.34, 0, H0, 0); kit.box(q, '#d3b78f', w + 0.014, 0.14, 0.3); kit.box(q, '#f3e4c8', w, 0.025, 0.31, 0, 0.14, 0)
    for (const y of [0.2, 0.36, 0.52, 0.68]) { kit.box(q, i % 4 === 1 && y > 0.3 ? '#8f8a80' : kit.window, 0.09, 0.11, 0.285, 0, y, 0); kit.box(q, '#8f9aa3', 0.14, 0.03, 0.06, 0, y - 0.02, -0.165) }
    for (const s of [-1, 1]) kit.disk(q, '#f3e4c8', 0.022, 0.72, (s * w) / 2, 0.16, 0.15, 0.019, 8)
    if (i % 3 === 0) { const o = kit.live(q, 0, 0.52, 0.16); kit.ball(o, '#f0c09a', 0.032, 0, 0.055, 0.01); kit.ball(o, ['#8a5a3a', '#e2c07a', '#4a3528'][i % 3], 0.033, 0, 0.065, -0.002); kit.rod(o, '#f0c09a', [0.03, 0.03, 0.01], [0.065, 0.09, 0.02], 0.009); lit.push({ o, i }) }
  }
  kit.disk(still, '#8fbd5c', 0.98, 0.05, 0, 0, 0, 0.98, 36); kit.disk(still, '#d9cdb2', 0.34, 0.055, 0, 0, 0, 0.34, 24)
  const a = Math.PI + ((FALSE + 0.5) / N) * Math.PI, q = kit.live(g, Math.cos(a) * R0, 0, Math.sin(a) * R0); q.rotation.y = -a - Math.PI / 2
  const ladder = kit.live(q, 0, 0, 0.36); { const o = kit.group(ladder); o.rotation.x = -0.28; for (const s of [-1, 1]) kit.rod(o, '#c99a5a', [s * 0.06, 0, 0], [s * 0.06, 0.66, 0], 0.01); for (let i = 1; i < 9; i++) kit.rod(o, '#c99a5a', [-0.06, i * 0.07, 0], [0.06, i * 0.07, 0], 0.007) }
  const board = kit.live(q, 0, 0.52, 0.152); kit.box(board, '#6f8aa0', 0.1, 0.12, 0.012); kit.box(board, WHITE, 0.008, 0.12, 0.016); kit.box(board, WHITE, 0.1, 0.008, 0.016, 0, 0.056, 0); const blank = kit.live(q, 0, 0.5, 0.147); kit.box(blank, '#b06a4a', 0.125, 0.15, 0.008); for (let r = 0; r < 4; r++) kit.box(blank, '#d9b48e', 0.126, 0.006, 0.01, 0, 0.03 + r * 0.035, 0)
  const man = actor(kit, q, '#3f78b5', { hat: '#e0503c', trousers: '#3f78b5', size: 0.5 }); kit.box(man.R, '#f2c23a', 0.06, 0.03, 0.05, 0.02, -0.22, 0); const bucket = kit.live(q, 0.22, 0, 0.42); kit.disk(bucket, '#8f9aa3', 0.045, 0.08, 0, 0, 0, 0.055)
  const foam = Array.from({ length: 6 }, (_, i) => { const o = kit.live(q, -0.04 + (i % 3) * 0.04, 0.55 + Math.floor(i / 3) * 0.05, 0.17); kit.ball(o, '#ffffff', 0.018); return o }), crown = kit.live(g, 0, 1.25, -R0 + 0.05); { kit.disk(crown, GOLD, 0.17, 0.08, 0, 0, 0, 0.19, 16); for (let i = 0; i < 7; i++) { const b = (i / 7) * TAU; kit.cone(crown, GOLD, 0.045, 0.13, Math.cos(b) * 0.17, 0.07, Math.sin(b) * 0.17, 6); kit.ball(crown, '#e0503c', 0.022, Math.cos(b) * 0.175, 0.22, Math.sin(b) * 0.175) } }
  act('bagen', g, {
    seconds: 14,
    cues: [cue(0.5, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 140, voice: 'brass', vol: 0.06 })), ...[3.5, 3.9, 4.3, 4.7, 5.1].map((t, i) => cue(t, () => sound.glide(900 + i * 90, 700 + i * 90, { dur: 0.2, vol: 0.05 }))), ...[6, 6.25, 6.5].map((t) => step(sound, t, 64, 0.2)), ...[7.2, 7.4, 7.6].map((t) => step(sound, t, 64, 0.24)), cue(8.3, () => sound.note(76, { voice: 'wood', dur: 0.2, vol: 0.2 })), cue(8.9, () => { sound.note(40, { voice: 'wood', dur: 0.3, vol: 0.25 }); sparks.burst(spot(q, 0, 0.15, 0.4), { n: 8, colors: ['#e8dcc0', '#c9b898'], up: 0.3 }) }), cue(10, () => sound.tune('72:.5 71:.5 69:.5 67:1', { bpm: 190, voice: 'wood', vol: 0.12 }))],
    play(t) {
      show(crown, pop(part(t, 0.3, 0.8)) * (1 - ramp(t, 2.6, 3))); crown.rotation.y = t * 0.8; crown.position.y = 1.05 + 0.03 * Math.sin(t * 3)
      const here = hold(t, 1.6, 2, 13.2, 13.7); show(ladder, here); show(bucket, here); man.seen(here); const up = ramp(t, 2.2, 3.3) * (1 - ramp(t, 11.9, 12.9)); man.at(0, lerp(0, 0.3, up), lerp(0.42, 0.29, up), Math.PI + 1.9 * hold(t, 9.2, 9.5, 11, 11.4)); const rub = (t > 3.4 && t < 5.4 ? 1 : 0), knock = (t > 5.9 && t < 6.7) || (t > 7.1 && t < 7.8) ? 1 : 0
      man.arms(0.8, 1.9 + 0.35 * rub * Math.sin(t * 15) + 0.3 * knock * Math.sin(t * 25) + 0.9 * hold(t, 9.3, 9.5, 11, 11.3)); foam.forEach((f, i) => show(f, hold(t, 3.5 + i * 0.2, 3.7 + i * 0.2, 7, 7.5)))
      const fall = part(t, 8.3, 8.9), back = ramp(t, 11.3, 11.9); board.position.set(0.16 * fall * (1 - back), lerp(0.52 - 0.5 * fall * fall, 0.52, back), 0.152 + 0.3 * fall * (1 - back)); board.rotation.x = -1.5 * fall * (1 - back); board.rotation.z = 0.06 * Math.sin(t * 40) * knock; blank.visible = t > 8.2 && t < 12.2
      lit.forEach(({ o, i }, n) => { const k = pop(part(t, 9.7 + n * 0.15, 10.1 + n * 0.15)) * (1 - ramp(t, 12.6, 13.1)); show(o, k); o.rotation.z = 0.15 * Math.sin(t * 9 + i) })
    },
    focus: 0.12, look: [0.1, 0.5, -0.6], walk: [[0, -6, 32]], photo: 10.5,
  })
}

/** Münchenbryggeriet: what used to be stacked here, and what is stacked here now. */
function blocks({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, 10.1, 0.285, 9.4), b = kit.group(g), brick = '#b9694a', plaster = '#e3b98a'; g.rotation.y = -0.16; b.position.z = -0.14
  kit.box(b, plaster, 1.7, 0.62, 0.36); kit.box(b, brick, 1.72, 0.1, 0.38); panes(kit, b, 1.7, 0.36, [0.16, 0.32, 0.47], 14, 2, [0.055, 0.09]); hip(kit, b, SLATE, 1.74, 0.4, 0.15, 0.62, 0.8)
  for (const [x, h, w] of [[-0.86, 0.95, 0.2], [0.1, 0.8, 0.34], [0.86, 0.86, 0.2]]) { kit.box(b, brick, w, h, 0.42, x, 0, 0); for (let k = 0; k < 3; k++) kit.box(b, brick, w / 4, 0.05, 0.42, x + (k - 1) * w * 0.375, h, 0); kit.box(b, kit.window, w * 0.4, 0.14, 0.43, x, h - 0.24, 0); if (w < 0.3) { kit.cone(b, COPPER, 0.13, 0.3, x, h + 0.02, 0, 8) } }
  kit.disk(b, brick, 0.05, 1.25, 0.46, 0, -0.1, 0.04, 10); kit.box(b, '#5b4030', 0.18, 0.24, 0.43, 0.1, 0, 0)
  const front = kit.live(g, 0.1, 0.002, 0.2), barrel = (p: T.Object3D) => { const o = kit.live(p), r = kit.group(o); r.rotation.x = Math.PI / 2; kit.lathe(r, '#a87a4a', [[0, -0.07], [0.05, -0.07], [0.066, 0], [0.05, 0.07], [0, 0.07]], 0, 0, 0, 12); for (const y of [-0.04, 0.04]) kit.ring(r, '#4a4a50', 0.061, 0.007, 0, y, 0).rotation.x = Math.PI / 2; return o }
  const casks = Array.from({ length: 6 }, () => barrel(front)), ice = Array.from({ length: 6 }, () => { const o = kit.live(front); kit.box(o, '#bfe6f2', 0.11, 0.11, 0.11, 0, -0.055, 0); kit.box(o, '#e8f8fc', 0.08, 0.112, 0.08, 0, -0.055, 0); return o })
  // A glass of beer, in cubes: what the two have in common.
  const MUG = ['.www...', 'wwwww..', 'yyyyyg.', 'yhyyy.g', 'yhyyy.g', 'yyyyyg.', 'bbbbb..'], PAINT: Record<string, string> = { w: '#ffffff', y: '#f2b632', h: '#ffe08a', g: '#a9d3dd', b: '#c98a24' }, D = 0.1
  const cubes = MUG.flatMap((r, j) => [...r].flatMap((k, i) => (k === '.' ? [] : [{ k, x: (i - 2.5) * D, y: (MUG.length - 1 - j) * D }]))).sort((a, b) => a.y - b.y || a.x - b.x).map((m) => { const o = kit.live(front); kit.box(o, PAINT[m.k], D * 0.96, D * 0.96, D * 0.96); return { o, ...m } })
  const men = [0, 1].map((i) => actor(kit, front, ['#8a5a3a', '#5a6a78'][i], { hat: '#3a3a44', trousers: '#4a4038', size })), kids = [0, 1, 2].map((i) => actor(kit, front, ['#5a9a6c', '#8a6ac0', '#e88a4a'][i], { hair: ['#8a5a3a', '#e2c07a', '#2b2320'][i], size }))
  const pile = (i: number): [number, number, number] => (i < 3 ? [-0.14 + i * 0.14, 0.066, 0.16] : i < 5 ? [-0.07 + (i - 3) * 0.14, 0.18, 0.16] : [0, 0.295, 0.16])
  act('brewery', g, {
    seconds: 15,
    cues: [...casks.map((_, i) => cue(1.2 + i * 0.35, () => sound.note(38 + (i % 3) * 3, { voice: 'wood', dur: 0.15, vol: 0.2 }))), ...ice.map((_, i) => cue(4.7 + i * 0.3, () => sound.note(84 + (i % 3) * 3, { voice: 'glass', dur: 0.15, vol: 0.08 }))), cue(7.1, () => sound.glide(300, 120, { dur: 0.5, vol: 0.07 })), ...Array.from({ length: 12 }, (_, i) => cue(8 + i * 0.28, () => sound.note(60 + [0, 4, 7, 12, 7, 4][i % 6], { voice: 'wood', dur: 0.08, vol: 0.13 }))), cue(11.9, () => { sound.tune('67:.5 72:.5 76:.5 79:1', { bpm: 180, voice: 'wood', vol: 0.15 }); sparks.burst(spot(front, 0, 0.8, 0.15), { n: 22, colors: ['#f2b632', '#ffffff', '#ffe08a'], up: 0.6 }) })],
    play(t) {
      casks.forEach((o, i) => { const k = part(t, 0.7 + i * 0.35, 1.3 + i * 0.35), [x, y, z] = pile(i), off = part(t, 3.6 + i * 0.06, 4.5 + i * 0.06); o.visible = k > 0 && off < 1; o.position.set(lerp(lerp(0, x, k), 0.95, off), lerp(0.066, y, k) * (1 - off) + 0.066 * off + 0.2 * Math.sin(k * Math.PI), lerp(-0.02, z, k)); o.rotation.z = -6 * k - 10 * off; o.scale.setScalar(Math.max(0.01, 1 - ramp(off, 0.8, 1))) })
      ice.forEach((o, i) => { const k = part(t, 4.3 + i * 0.3, 4.9 + i * 0.3), [x, y, z] = pile(i), off = ramp(t, 7, 7.6); o.visible = k > 0 && off < 1; o.position.set(lerp(-0.5, x, k), y + 0.35 * Math.sin(k * Math.PI) + 0.01, lerp(0.95, z, k)); o.scale.set(1, Math.max(0.01, 1 - off), 1); o.position.y -= off * y; o.rotation.set(0, 2 * (1 - k), 0) })
      cubes.forEach(({ o, x, y }, i) => { const a = 7.8 + i * 0.115, k = part(t, a, a + 0.35), off = ramp(t, 14 + (i % 5) * 0.06, 14.5 + (i % 5) * 0.06); show(o, k > 0 ? 1 - off : 0); o.position.set(x, y + 0.6 * (1 - k) * (1 - k) + 0.05 * hop(t, 12 + y * 0.3, 12.4 + y * 0.3), 0.15) })
      men.forEach((m, i) => { m.seen(hold(t, 0.2, 0.6, 7.2, 7.7)); m.at(i ? 0.42 : -0.42, 0.02 * Math.abs(Math.sin(t * 6 + i)), 0.17, i ? -Math.PI / 2 : Math.PI / 2); m.arms(1.2 + 0.4 * Math.sin(t * 7 + i), 1.2 + 0.4 * Math.sin(t * 7 + i + 1)) })
      kids.forEach((m, i) => { const up = hold(t, 11.8, 12, 13.8, 14.2); m.seen(hold(t, 7.5 + i * 0.1, 7.9 + i * 0.1, 14.3, 14.8)); m.at([-0.48, 0.5, -0.66][i], 0.07 * up * Math.abs(Math.sin(t * 8 + i)), [0.2, 0.2, 0.27][i], lerp([1.3, -1.3, 1.3][i], 0, up)); m.arms(1.3 + 0.3 * Math.sin(t * 9 + i) + 1.3 * up, 1.3 - 0.3 * Math.sin(t * 9 + i) + 1.3 * up) })
    },
    focus: 0.1, look: [0.05, 0.4, 0.1], walk: [[0, -4, 20]], photo: 12.6,
  })
}

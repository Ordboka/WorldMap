// The sights in the north and the middle, and what happens there when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { ground } from './ground'
import { WHITE, leafy, lump, villa } from './models'

type Stage = World3D
export const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(new T.Vector3(x, y, z))
/** A group that stands on the ground. */
export const at = (kit: Kit, root: T.Object3D, x: number, z: number, turn = 0) => { const g = kit.live(root, x, ground(x, z), z); g.rotation.y = turn; return g }
/** Coming in and going out in time. */
export const here = (t: number, a: number, b: number) => hold(t, a, a + 0.4, b - 0.4, b)

export function sights(s: Stage) { garden(s); stuga(s); arena(s); slakthus(s); arsta(s) }

/** Two piles of coins, just as high. One buys two rooms in town, the other a house with an apple tree. */
function garden({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, -1.75, 0.55, 0.1)
  kit.box(g, '#9ccb63', 1.02, 0.014, 0.9, 0.38, -0.002, -0.05)
  const home = villa(kit, g, 8, 0.38, 0.44); home.position.set(0.36, 0, -0.18); home.scale.y = 1.15
  for (let i = 0; i < 14; i++) if (i < 6 || i > 7) kit.box(g, WHITE, 0.022, 0.1, 0.012, -0.1 + i * 0.073, 0, 0.38); for (const [x, w] of [[0.11, 0.42], [0.66, 0.42]]) kit.box(g, WHITE, w, 0.016, 0.014, x, 0.06, 0.375)
  leafy(kit, g, 0.76, 0.14, 0.5, 0, 0); leafy(kit, g, -0.02, -0.28, 0.42, 0, 2); for (let i = 0; i < 3; i++) kit.box(g, ['#6fa54b', '#8fc05a', '#d9604a'][i], 0.04, 0.035, 0.24, 0.02 + i * 0.06, 0.01, 0.16)
  const apples = Array.from({ length: 9 }, (_, i) => { const o = kit.live(g); lump(kit, o, '#d9402f', 0.026); return o }), from = (i: number): P3 => { const a = i * 2.4 + 0.5; return [0.76 + Math.cos(a) * 0.14, 0.3 + 0.02 * (i % 4), 0.14 + Math.abs(Math.sin(a)) * 0.14] }
  const basket = kit.live(g, 0.76, 0, 0.3); kit.disk(basket, '#b98a55', 0.06, 0.06, 0, 0, 0, 0.08, 10)
  const town = kit.live(g, -0.58, 0, -0.16); { const c = '#a89484'; kit.box(town, c, 0.5, 0.98, 0.4); kit.box(town, '#5b5860', 0.54, 0.05, 0.44, 0, 0.98, 0); for (const y of [0.1, 0.27, 0.44, 0.61, 0.78]) for (let i = 0; i < 4; i++) kit.box(town, (i * 3 + y * 100) % 4 < 1 ? kit.lit('#ffd98a') : '#5d5a66', 0.07, 0.11, 0.41, -0.18 + i * 0.12, y, 0); kit.box(town, '#4a3a34', 0.1, 0.16, 0.42, 0.06, 0, 0); for (const x of [-0.15, 0.1]) kit.box(town, '#8a5648', 0.06, 0.14, 0.08, x, 1.02, 0) }
  const coins = [-0.3, 0.14].map((x) => Array.from({ length: 6 }, (_, i) => { const o = kit.live(g, x, 0.012 + i * 0.032, 0.52); kit.disk(o, i % 2 ? '#e9b93c' : '#f5cf5a', 0.07, 0.027, 0, 0, 0, 0.07, 14); return o }))
  const folk = [['#4a6a8a', undefined, 0.58], ['#a8503a', '#7a4a5a', 0.55], ['#e9b63e', undefined, 0.38], ['#5a9a6c', '#5a9a6c', 0.34]].map(([c, skirt, size], i) => actor(kit, g, c as string, { skirt: skirt as string | undefined, size: size as number, hair: ['#6d4630', '#8a5a3a', '#e2c07a', '#d9a85a'][i], hat: i ? undefined : '#4a4650' }))
  const TO: P2[] = [[0.56, 0.5], [0.4, 0.5], [0.95, 0.42], [0.72, 0.56]]
  act('garden', g, {
    seconds: 13,
    cues: [cue(0.6, () => sound.glide(90, 130, { dur: 0.9, vol: 0.07 })), ...Array.from({ length: 6 }, (_, i) => cue(1.9 + i * 0.32, () => sound.note(76 + i * 2, { voice: 'glass', dur: 0.25, vol: 0.1 }))), cue(4.2, () => sound.tune('67:.5 67:.5', { bpm: 190, voice: 'wood', vol: 0.14 })), ...[5, 5.5, 6, 6.5].map((t) => cue(t, () => sound.note(48, { voice: 'wood', dur: 0.08, vol: 0.12 }))), cue(7.4, () => sound.glide(130, 70, { dur: 0.9, vol: 0.06 })), ...Array.from({ length: 9 }, (_, i) => cue(8.6 + i * 0.22, () => sound.note(60 + (i % 5) * 2, { voice: 'wood', dur: 0.1, vol: 0.15 }))), cue(10.8, () => { sound.tune('67:.5 72:.5 76:1', { bpm: 170, voice: 'glass', vol: 0.11 }); sparks.burst(spot(g, 0.6, 0.6, 0.2), { n: 16, colors: ['#d9402f', '#ffe27a', '#8fc05a'], up: 0.5 }) })],
    play(t) {
      const up = pop(part(t, 0.4, 1.2)) * (1 - ramp(t, 7.3, 8.2)); town.visible = up > 0.01; town.scale.set(1, Math.max(0.01, up), 1)
      coins.forEach((pile) => pile.forEach((o, i) => { const k = part(t, 1.8 + i * 0.32, 2.05 + i * 0.32); show(o, k > 0 ? 1 - ramp(t, 7.6, 8) : 0); o.position.y = 0.012 + i * 0.032 + 0.35 * (1 - k) ** 2 }))
      folk.forEach((f, i) => { const k = here(t, 3.9 + i * 0.25, 12.7), a = 4.7 + i * 0.3; f.seen(k); f.walk([-0.5 - 0.02 * i, 0.16], [-0.44 + i * 0.05, 0.66], ramp(t, a - 0.7, a)); if (t > a) { f.walk([-0.44 + i * 0.05, 0.66], TO[i], ramp(t, a, a + 2.2)); if (t > a + 2.2) f.d.rotation.y = lerp(1.5, [-0.2, 0.1, 2.9, 2.6][i], ramp(t, a + 2.2, a + 2.6)) } f.arms(i > 1 && t > 8.4 && t < 11 ? 2.5 : 2.7 * hold(t, 10.8, 11, 12, 12.3)); f.d.position.y += i > 1 ? 0.06 * hop(t % 0.5, 0, 0.5) * hold(t, 8.5, 8.7, 11.8, 12.1) : 0 })
      basket.visible = t > 0.05 && t < 12.9; basket.scale.setScalar(Math.max(0.01, here(t, 7.8, 12.8)))
      apples.forEach((o, i) => { const k = part(t, 8.4 + i * 0.22, 8.8 + i * 0.22), [x, y, z] = from(i), a = i * 2.4; o.position.set(lerp(x, 0.76 + 0.035 * Math.cos(a), k), lerp(y, 0.06 + 0.012 * (i % 3), k * k), lerp(z, 0.3 + 0.035 * Math.sin(a), k)); show(o, t > 12.3 ? part(t, 12.6, 12.95) : 1); if (t > 12.55) o.position.set(x, y, z) })
    },
    focus: 0.068, look: [0, 0.27, 0.1], walk: [[0, -14, 32]], photo: 6.6,
  })
}

/** A house out of pieces. Every blow of the hammer is a coin. */
function stuga({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, -8.5, 1.5, 0.15), W = 0.52, D = 0.5, H = 0.3, UP = 0.24, wall = '#f0d68e'
  kit.box(g, '#a5a098', W + 0.04, 0.045, D + 0.04); for (const x of [-0.75, 0.78]) leafy(kit, g, x, -0.5, 0.44, 0, Math.round(x * 3) + 9, true); for (let i = 0; i < 4; i++) kit.box(g, ['#6fa54b', '#8fc05a'][i % 2], 0.3, 0.035, 0.05, -0.68, 0, -0.15 + i * 0.1)
  const win = (p: T.Object3D, x: number, y: number, turn = 0) => { const o = kit.group(p, x, y, 0); o.rotation.y = turn; kit.box(o, WHITE, 0.14, 0.13, 0.035); kit.box(o, kit.window, 0.1, 0.09, 0.045, 0, 0.02, 0) }
  const pieces = [0, 1, 2, 3, 4, 5, 6].map(() => kit.live(g)), [front, back, left, right, a, b, stack] = pieces
  for (const o of [front, back]) { kit.cut(o, wall, [[-W / 2, 0], [W / 2, 0], [W / 2, H], [0, H + UP], [-W / 2, H]], 0.03); win(o, 0.13, 0.1) } win(back, -0.13, 0.1); kit.box(front, '#7a4a38', 0.12, 0.21, 0.045, -0.13, 0, 0); win(front, 0, 0.29)
  for (const o of [left, right]) { kit.box(o, wall, 0.03, H, D - 0.03); win(o, 0, 0.1, Math.PI / 2) }
  const len = Math.hypot(W / 2, UP) + 0.06, slope = Math.atan2(UP, W / 2); for (const [o, s] of [[a, -1], [b, 1]] as const) { const r = kit.box(o, '#a5523a', len, 0.03, D + 0.12); r.rotation.z = -s * slope } kit.box(stack, '#9c5a48', 0.07, 0.16, 0.07)
  const HOME: P3[] = [[0, 0.045, D / 2 - 0.015], [0, 0.045, -D / 2 + 0.015], [-W / 2 + 0.015, 0.045, 0], [W / 2 - 0.015, 0.045, 0], [-W / 4 - 0.02, 0.045 + H + UP / 2 - 0.01, 0], [W / 4 + 0.02, 0.045 + H + UP / 2 - 0.01, 0], [0.1, 0.045 + H + UP * 0.72, -0.1]], ON = [2.6, 3.5, 4.4, 5.3, 6.4, 7.2, 8.1]
  const family = [['#3f6f9f', undefined, 0.6], ['#c97aa0', '#8a4a6a', 0.56], ['#e9b63e', undefined, 0.4]].map(([c, s, z], i) => { const f = actor(kit, g, c as string, { skirt: s as string | undefined, size: z as number, hair: ['#6d4630', '#e2c07a', '#e2c07a'][i], trousers: '#5b4636' }); kit.rod(f.R, '#b98a55', [0.02, -0.18, 0], [0.02, -0.18, 0.17], 0.012); kit.box(f.R, '#5a5f68', 0.035, 0.09, 0.04, 0.02, -0.225, 0.16); return f })
  const boss = actor(kit, g, '#6a6a5a', { hat: '#4a4640', size: 0.58 }), plan = kit.live(boss.d, 0, 0.24, 0.17); kit.box(plan, '#dfeaf4', 0.3, 0.2, 0.008, 0, -0.06, 0); kit.cut(plan, '#3f6fa8', [[-0.07, -0.03], [0.07, -0.03], [0.07, 0.04], [0, 0.1], [-0.07, 0.04]], 0.014)
  const hits = Array.from({ length: 13 }, (_, i) => 2.9 + i * 0.45), coins = hits.map((_, i) => { const o = kit.live(g); const c = kit.disk(o, i % 2 ? '#e9b93c' : '#f5cf5a', 0.055, 0.02, 0, -0.01, 0, 0.055, 14); void c; return o }), till = kit.live(g, 0.68, 0, 0.42); kit.box(till, '#7a5a40', 0.24, 0.12, 0.16); kit.box(till, '#3a2c24', 0.12, 0.006, 0.03, 0, 0.12, 0); kit.box(till, '#e9b93c', 0.05, 0.05, 0.17, 0, 0.04, 0)
  const wreath = kit.live(g, 0, 0.045 + H + UP + 0.02, D / 2 + 0.02); kit.rod(wreath, '#8a6a4c', [0, 0, 0], [0, 0.26, 0], 0.008); kit.ring(wreath, '#4f8f3f', 0.06, 0.018, 0, 0.3, 0)
  const AT: [number, number, number][] = [[-0.36, 0.42, 0.9], [0.34, 0.44, -0.7], [-0.02, 0.46, Math.PI]]
  act('stuga', g, {
    seconds: 14,
    cues: [cue(0.5, () => sound.glide(300, 120, { dur: 0.9, vol: 0.06 })), ...hits.map((t, i) => cue(t, () => { sound.note(64 + (i % 3) * 2, { voice: 'wood', dur: 0.07, vol: 0.18 }); sound.note(84 + (i % 4) * 2, { voice: 'glass', dur: 0.2, vol: 0.06, delay: 0.12 }) })), cue(9.6, () => { sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 170, voice: 'brass', vol: 0.07 }); sparks.burst(spot(g, 0, 0.9, 0.2), { n: 20, colors: ['#f5cf5a', '#8fc05a', '#ffffff'], up: 0.6 }) })],
    play(t) {
      pieces.forEach((o, i) => { const off = ramp(t, 0.4 + (6 - i) * 0.09, 1.1 + (6 - i) * 0.09), on = ramp(t, ON[i], ON[i] + 0.75), k = t < 2.3 ? off : 1 - on, [x, y, z] = HOME[i], pile: P3 = [0.74, 0.02 + i * 0.05, -0.12]; o.position.set(lerp(x, pile[0], k), lerp(y, pile[1], k) + 0.35 * Math.sin(k * Math.PI), lerp(z, pile[2], k)); o.rotation.set((i < 2 ? -Math.PI / 2 : 0) * k, i > 1 ? k * 0.1 * i : 0, i === 2 || i === 3 ? k * Math.PI / 2 : i === 4 ? -slope * k : i === 5 ? slope * k : 0); o.scale.setScalar(1 - 0.35 * k) })
      const busy = t > 2.7 && t < 8.6; family.forEach((f, i) => { const [x, z, turn] = AT[i]; f.seen(here(t, 1.3 + i * 0.2, 13.6)); f.at(x, 0, z, t > 9.4 ? lerp(turn, turn > 2 ? 6.2 : 0, ramp(t, 9.4, 9.8)) : turn > 0 ? Math.PI - turn : Math.PI - turn); f.arms(0.3 + 2.4 * hold(t, 9.6, 9.9, 12.6, 13), busy ? 1.35 + 0.8 * Math.cos(((t - 2.9) / 0.45 + i / 3) * TAU) : 0.4 + 2.3 * hold(t, 9.6, 9.9, 12.6, 13)); f.d.position.y += 0.05 * hop((t + i * 0.2) % 0.6, 0, 0.6) * hold(t, 9.7, 10, 12, 12.4) })
      boss.seen(here(t, 1, 13.4)); boss.at(-0.66, 0, 0.5, 0.35); boss.arms(1.3); boss.d.rotation.y = 0.35 + 0.25 * Math.sin(t * 1.4) * hold(t, 2, 2.5, 8, 8.5)
      show(till, here(t, 1.5, 13.3)); coins.forEach((o, i) => { const f = AT[i % 3], k = part(t, hits[i], hits[i] + 0.7); show(o, k > 0 && k < 1 ? Math.min(1, k * 6) : 0); o.position.set(lerp(f[0] * 0.8, 0.68, k), lerp(0.25, 0.13, k) + 1.5 * k * (1 - k), lerp(f[1] - 0.1, 0.42, k)); o.rotation.set(t * 8, 0, t * 5) }); till.position.y = 0
      show(wreath, pop(part(t, 9.1, 9.5)) * (1 - ramp(t, 13.2, 13.7)))
    },
    focus: 0.065, look: [0.02, 0.28, 0.12], walk: [[0, -18, 28]], photo: 5.9,
  })
}

/** A bowl with a lid. Green people, then blue people, then rain. */
function arena({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, 0.2, -6.4, -0.12), L = 0.98, B = 0.82
  const ring = (a: number, b: number, n = 36): P2[] => Array.from({ length: n }, (_, i) => { const c = Math.cos((i / n) * TAU), s = Math.sin((i / n) * TAU), e = 0.55; return [a * Math.sign(c) * Math.abs(c) ** e, b * Math.sign(s) * Math.abs(s) ** e] })
  const wall = (p: T.Object3D, c: string | T.Material, a0: number, b0: number, a1: number, b1: number, y0: number, y1: number, pick: (i: number) => boolean = () => true) => { const u = ring(a0, b0), v = ring(a1, b1), pos: number[] = []; u.forEach(([x, z], i) => { if (!pick(i)) return; const [x2, z2] = u[(i + 1) % u.length], [a, b] = v[i], [c2, d2] = v[(i + 1) % u.length]; pos.push(x, y0, z, a, y1, b, x2, y0, z2, x2, y0, z2, a, y1, b, c2, y1, d2) }); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); return kit.mesh(p, q, c) }
  wall(g, '#c9d0d4', B * 0.94, L * 0.94, B, L, 0, 0.5); wall(g, '#b4bcc2', B, L, B * 0.97, L * 0.97, 0.5, 0.56); wall(g, '#9aa3aa', B * 0.97, L * 0.97, B * 0.72, L * 0.76, 0.56, 0.57); wall(g, '#7d868e', B * 0.72, L * 0.76, B * 0.72, L * 0.76, 0.57, 0.5); wall(g, '#d9dde0', B * 0.9, L * 0.9, B * 0.5, L * 0.58, 0.46, 0.05)
  for (let i = 0; i < 3; i++) wall(g, '#9aa3aa', B * (0.955 + i * 0.016), L * (0.955 + i * 0.016), B * (0.96 + i * 0.016), L * (0.96 + i * 0.016), 0.1 + i * 0.13, 0.125 + i * 0.13)
  kit.area(g, '#6fb04c', ring(B * 0.52, L * 0.6), { y: 0.02, h: 0.03, soft: false }); for (let i = 0; i < 4; i++) kit.box(g, '#7dbd58', B * 0.8, 0.003, 0.11, 0, 0.05, -0.38 + i * 0.24); for (const [w, d, x, z] of [[0.66, 0.008, 0, 0], [0.008, 0.94, 0.33, 0], [0.008, 0.94, -0.33, 0], [0.66, 0.008, 0, 0.47], [0.66, 0.008, 0, -0.47]]) kit.box(g, WHITE, w, 0.005, d, x, 0.05, z)
  for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(g, '#b9b4aa', 0.09, 0.66, 0.09, x * B * 0.79, 0, z * L * 0.82); for (const x of [-1, 1]) kit.rod(g, '#e9edf0', [x * B * 0.79, 0.63, -L * 0.82], [x * B * 0.79, 0.63, L * 0.82], 0.022)
  const coats = [['#2f9a5a', '#2f9a5a', '#f6f7f2'], ['#6fb4e6', '#1f3f7a', '#6fb4e6']], skins = coats.map((c) => { const o = kit.live(g); o.scale.set(1.006, 1, 1.006); wall(o, kit.lit(c[0]), B * 0.945, L * 0.945, B * 1.002, L * 1.002, 0.02, 0.49, (i) => i % 2 === 0); wall(o, kit.lit(c[1] === c[0] ? c[2] : c[1]), B * 0.945, L * 0.945, B * 1.002, L * 1.002, 0.02, 0.49, (i) => i % 2 === 1); return o })
  const fans = coats.map((c, n) => [0, 1, 2].map((k) => { const o = kit.live(g); for (let i = k; i < 150; i += 3) { const a = dice(i, 3 + n) * TAU, q = 0.15 + 0.7 * dice(i, 5), [x, z] = [Math.cos(a), Math.sin(a)].map((v) => Math.sign(v) * Math.abs(v) ** 0.55), r = lerp(0.56, 0.84, q); kit.box(o, c[i % 3 ? 0 : 1 + (i % 2)], 0.032, 0.05, 0.032, x * B * r, lerp(0.09, 0.4, q), z * L * (r + 0.05)); kit.ball(o, '#f0c09a', 0.016, x * B * r, lerp(0.09, 0.4, q) + 0.062, z * L * (r + 0.05)) } return o }))
  const men = coats.map((c, n) => [0, 1, 2].map((i) => actor(kit, g, c[i % 2 ? 1 : 0], { trousers: n ? '#1f3f7a' : '#f6f7f2', size: 0.26, hair: ['#6d4630', '#e2c07a', '#2b2430'][i] }))), ball = kit.live(g); kit.ball(ball, '#ffffff', 0.024)
  const lids = Array.from({ length: 8 }, (_, i) => { const s = i < 4 ? -1 : 1, o = kit.live(g); kit.box(o, '#dfe4e7', B * 0.72, 0.02, L * 0.365, s * B * 0.36, 0, (-1.5 + (i % 4)) * L * 0.37); for (const z of [-0.14, 0, 0.14]) kit.box(o, '#b4bcc2', B * 0.72, 0.026, 0.012, s * B * 0.36, 0, (-1.5 + (i % 4)) * L * 0.37 + z); return o })
  const cloud = kit.live(g); for (const [x, y, z, r] of [[0, 0, 0, 0.3], [0.3, -0.03, 0.05, 0.22], [-0.3, -0.02, -0.05, 0.24], [0.1, 0.1, -0.1, 0.22]]) kit.ball(cloud, '#8f98a6', r, x, y, z, r * 0.6); const rain = kit.live(g); for (let i = 0; i < 40; i++) kit.box(rain, '#a9cfe6', 0.007, 0.07, 0.007, (dice(i, 1) - 0.5) * 1.1, dice(i, 2) * 0.5, (dice(i, 3) - 0.5) * 1)
  act('arena', g, {
    seconds: 14.5,
    cues: [cue(0.8, () => sound.hiss({ from: 500, to: 1100, dur: 3.4, vol: 0.09 })), ...[1.2, 1.6, 2, 2.2, 2.4].map((t) => cue(t, () => sound.note(45, { voice: 'wood', dur: 0.1, vol: 0.2 }))), cue(3.9, () => sound.tune('60:.5 67:1', { bpm: 170, voice: 'brass', vol: 0.08 })), cue(5.1, () => sound.hiss({ from: 500, to: 1100, dur: 3.4, vol: 0.09 })), ...[5.5, 5.9, 6.3, 6.5, 6.7].map((t) => cue(t, () => sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }))), cue(8, () => sound.tune('62:.5 69:1', { bpm: 170, voice: 'brass', vol: 0.08 })), cue(8.8, () => sound.glide(90, 50, { dur: 1.2, vol: 0.1 })), cue(9.2, () => sound.hiss({ from: 2600, to: 1800, dur: 3, vol: 0.07 })), cue(9.5, () => sound.glide(120, 200, { dur: 1.8, vol: 0.06 })), cue(11.4, () => sound.note(40, { voice: 'wood', dur: 0.3, vol: 0.3 }))],
    play(t) {
      const on = [here(t, 0.6, 4.9), here(t, 5, 14)]; skins.forEach((s, i) => { s.visible = on[i] > 0.02; s.scale.y = Math.max(0.01, on[i]) })
      fans.forEach((side, n) => side.forEach((o, i) => { show(o, on[n] > 0.02 ? 1 : 0); o.position.y = -0.3 * (1 - on[n]) + 0.045 * Math.abs(Math.sin(t * 6 + i * 1.1)) * on[n] }))
      const a = t < 5 ? 0.6 : 5, k = t - a, goal = ramp(k, 2.8, 3.2); show(ball, t < 9 ? here(t, 0.8, 4.8) + here(t, 5.1, 8.9) : 0); ball.position.set(lerp(0.12 * Math.sin(k * 2.2), 0.02, goal), 0.08 + 0.05 * Math.abs(Math.sin(k * 4)), lerp(0.16 * Math.cos(k * 1.7), -0.5, goal))
      men.forEach((team, n) => team.forEach((m, i) => { const a = n ? 5 : 0.6, k = (t - a) * 1.2; m.seen(on[n] * (t < 12.9 ? 1 : 0.01)); const x = [-0.14, 0.12, 0][i] + 0.06 * Math.sin(k + i * 2), z = [0.2, 0.05, -0.2][i] + 0.07 * Math.cos(k * 1.3 + i); m.at(x, 0.05, z, Math.atan2(ball.position.x - x, ball.position.z - z)); m.d.position.y += 0.02 * Math.abs(Math.sin(t * 9 + i)) + 0.06 * hop(t, a + 3.3, a + 3.7); m.arms(2.8 * hold(t, a + 3.2, a + 3.4, a + 4, a + 4.3)) }))
      const shut = hold(t, 9.4, 11.3, 12.9, 14.3); lids.forEach((o, i) => { o.position.set((i < 4 ? -1 : 1) * B * 0.28 * (1 - shut), 0.585 + 0.03 * (1 - shut), 0); o.scale.x = lerp(0.3, 1, shut); o.position.x = (i < 4 ? -1 : 1) * B * 0.7 * (1 - shut) })
      const wetness = here(t, 8.3, 12.9); show(cloud, wetness); cloud.position.set(lerp(-0.9, 0, ramp(t, 8.3, 9.4)), 1.25, 0); rain.visible = t > 9.2 && t < 12.5; rain.position.y = 0.68 - ((t * 1.6) % 0.16)
    },
    focus: 0.11, look: [0, 0.3, 0.1], walk: [[0, -14, 48]], photo: 3.2,
  })
  void sparks
}

/** The butcher brings out his longest chain of sausages. It turns out to be just right for a party. */
function slakthus({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, -3.1, -6.05, 0.12), brick = '#b5583f', pale = '#ecd9a8'
  const hall = (x: number, z: number, w: number, d: number, c: string, turn = 0) => { const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, c, w, 0.34, d); kit.box(o, '#8f8a82', w + 0.02, 0.05, d + 0.02); kit.cut(o, c, [[-w / 2, 0.34], [w / 2, 0.34], [w * 0.36, 0.44], [w * 0.2, 0.46], [w * 0.13, 0.58], [0, 0.62], [-w * 0.13, 0.58], [-w * 0.2, 0.46], [-w * 0.36, 0.44]], 0.06, 0, 0, d / 2 - 0.03); kit.cut(o, '#6b6f72', [[-w / 2 - 0.02, 0.33], [w / 2 + 0.02, 0.33], [0, 0.52]], d - 0.05, 0, 0, -0.03); kit.box(o, '#8f9a9c', 0.12, 0.1, d * 0.8, 0, 0.49, -0.04); kit.box(o, kit.window, 0.122, 0.05, d * 0.78, 0, 0.52, -0.04)
    for (const s of [-1, 1]) { kit.box(o, WHITE, w * 0.24, 0.2, 0.012, s * w * 0.3, 0.1, d / 2); kit.box(o, kit.window, w * 0.2, 0.17, 0.018, s * w * 0.3, 0.115, d / 2); for (let i = 0; i < 4; i++) kit.box(o, kit.window, 0.012, 0.15, 0.1, (s * w) / 2, 0.13, (i - 1.5) * d * 0.23) } kit.box(o, '#4f6f62', 0.2, 0.25, 0.034, 0, 0, d / 2); kit.ring(o, WHITE, 0.055, 0.01, 0, 0.47, d / 2 + 0.005); return o }
  hall(-0.95, -0.55, 0.8, 1.05, brick, 0.1); hall(0.45, -0.75, 0.86, 1.1, pale, -0.05); hall(1.2, 0.35, 0.5, 0.66, brick, -Math.PI / 2 + 0.1); kit.box(g, '#a1462f', 0.2, 0.95, 0.2, -0.22, 0, -1); kit.box(g, WHITE, 0.22, 0.03, 0.22, -0.22, 0.9, -1); kit.box(g, '#d8d1c2', 1.5, 0.012, 0.95, 0.02, 0, 0.5)
  const poles: P3[] = [[-0.86, 0.66, 0.18], [0.06, 0.74, 0.95], [0.84, 0.66, 0.28]]; for (const [x, h, z] of poles) kit.rod(g, '#5a5f58', [x, 0, z], [x, h, z], 0.014)
  const butcher = actor(kit, g, '#f4f1ea', { trousers: '#3a4660', hair: '#a8582f', size: 0.64 }); kit.box(butcher.d, '#c9504a', 0.15, 0.16, 0.02, 0, 0.14, 0.095); kit.box(butcher.d, '#f4f1ea', 0.03, 0.16, 0.024, 0, 0.14, 0.095); kit.ball(butcher.d, '#a8582f', 0.04, 0, 0.4, 0.085, 0.014); kit.box(butcher.d, '#f4f1ea', 0.14, 0.05, 0.14, 0, 0.5, 0)
  const N = 20, links = Array.from({ length: N }, () => { const o = kit.live(g), m = kit.ball(o, '#b8503a', 0.026, 0, 0, 0, 0.026, 0.052); void m; kit.ball(o, '#d98a6a', 0.011, 0, 0.018, 0.02); return o }), bulbs = Array.from({ length: N }, (_, i) => { const o = kit.live(g); kit.ball(o, kit.lit(['#ffe08a', '#ff9a7a', '#a5e0c0', '#ffd0e6'][i % 4]), 0.036); return o })
  const glow = kit.live(g, 0, 0.55, 0.5); kit.halo(glow, '#ffcf7a', 2, 0, 0, 0, { always: true, strength: 0.35 })
  const guests = Array.from({ length: 7 }, (_, i) => actor(kit, g, ['#e0503c', '#f2c23a', '#3f7fc0', '#5a9a6c', '#c97aa0', '#2f4a66', '#e88a4a'][i], { skirt: i % 2 ? ['#8a4a6a', '#2f4a66', '#e0503c'][i % 3] : undefined, hair: ['#e2c07a', '#8a5a3a', '#2b2430'][i % 3], size: 0.54 }))
  const curve = new T.CatmullRomCurve3([[-0.86, 0.64, 0.18], [-0.42, 0.5, 0.6], [0.06, 0.72, 0.95], [0.46, 0.5, 0.62], [0.84, 0.64, 0.28]].map((p) => new T.Vector3(...(p as P3)))), low = new T.CatmullRomCurve3([[-0.9, 0.16, 0.02], [-0.55, 0.06, 0.4], [-0.1, 0.05, 0.7], [0.3, 0.05, 0.62], [0.62, 0.24, 0.5]].map((p) => new T.Vector3(...(p as P3)))), a = new T.Vector3(), b = new T.Vector3()
  act('slakthus', g, {
    seconds: 14.5,
    cues: [...Array.from({ length: 10 }, (_, i) => cue(1.1 + i * 0.28, () => sound.note(48 + (i % 3) * 2, { voice: 'wood', dur: 0.08, vol: 0.16 }))), cue(4.3, () => sound.glide(200, 520, { dur: 0.8, vol: 0.07 })), ...Array.from({ length: N }, (_, i) => cue(5.7 + i * 0.09, () => sound.note(67 + (i % 7) * 2, { voice: 'glass', dur: 0.14, vol: 0.07 }))), cue(7.8, () => sound.tune('57:.5 60:.5 64:.5 62:.5 60:.5 57:.5 55:1 57:.5 60:.5 64:.5 67:.5 64:1 r:.5 57:.5 60:.5 64:.5 62:.5 60:.5 64:.5 57:1.5', { bpm: 190, voice: 'brass', vol: 0.06 })), cue(7.7, () => sparks.burst(spot(g, 0, 0.9, 0.5), { n: 24, colors: ['#ffe08a', '#ff9a7a', '#a5e0c0'], up: 0.6 }))],
    play(t) {
      const out = ramp(t, 1, 4), up = ramp(t, 4.2, 5.3), live = t > 0.9 && t < 14.2, gone = 1 - ramp(t, 13.5, 14.1)
      links.forEach((o, i) => { const s = out * 1.02 - (i / N) * 1.02, u = Math.max(0, s); low.getPointAt(Math.min(1, u), a); curve.getPointAt((N - 1 - i + 0.5) / N, b); const turned = part(t, 5.7 + i * 0.09, 5.85 + i * 0.09); show(o, live && s > 0 ? 1 - turned : 0); low.getTangentAt(Math.min(1, u), o.position); const d = Math.atan2(o.position.x, o.position.z); o.position.lerpVectors(a, b, up); o.rotation.set(0.3 * Math.sin(i * 2), lerp(d, d + 0.3, up), 0); bulbs[i].position.copy(b); bulbs[i].position.y += 0.012 * Math.sin(t * 3 + i); show(bulbs[i], pop(turned) * gone) })
      glow.visible = t > 6 && t < 14; glow.scale.setScalar(Math.max(0.01, ramp(t, 6, 7.5) * gone))
      butcher.seen(here(t, 0.5, 14.2)); low.getPointAt(Math.min(1, out * 1.02), a); low.getTangentAt(Math.min(1, out * 0.98), b); const dance = hold(t, 7.8, 8.2, 13.2, 13.6)
      butcher.at(a.x + (b.x > 0 ? 0.09 : 0.05), 0.012, a.z - 0.02, lerp(Math.atan2(b.x, b.z), 0, ramp(t, 4, 4.4))); if (t > 1 && t < 4) butcher.d.position.y += 0.025 * Math.abs(Math.sin(t * 9)); butcher.arms(t < 4.2 ? -0.5 : 2.6 * hold(t, 4.3, 5, 5.3, 5.8) + dance * (1.4 + 0.8 * Math.sin(t * 6)), t < 4.2 ? -0.5 : 2.6 * hold(t, 4.3, 5, 5.3, 5.8) + dance * (1.4 - 0.8 * Math.sin(t * 6))); butcher.d.position.y += dance * 0.04 * Math.abs(Math.sin(t * 6)); if (dance > 0) butcher.d.rotation.y = 0.5 * Math.sin(t * 3) * dance
      guests.forEach((p, i) => { const k = here(t, 6.6 + i * 0.16, 14 - i * 0.05), [x, z] = [[-0.5, 0.42], [-0.2, 0.28], [0.15, 0.4], [0.36, 0.78], [-0.24, 0.8], [-0.62, 0.78], [0.62, 0.86]][i]; p.seen(k); p.at(x + 0.03 * Math.sin(t * 3 + i), 0.012 + 0.05 * Math.abs(Math.sin(t * 6 + i)) * k, z, i * 0.9 + 0.7 * Math.sin(t * 3 + i * 2)); p.arms(1.4 + Math.sin(t * 6 + i), 1.4 - Math.sin(t * 6 + i)) })
    },
    focus: 0.085, look: [0, 0.32, 0.25], walk: [[0, -18, 28]], photo: 9.4,
  })
}

/** Årsta centrum goes blank. The painter says no, so the architects do it. */
function arsta({ kit, root, sound, sparks, act }: Stage) {
  const g = at(kit, root, -9.5, -8.4, 0.3); kit.box(g, '#cfc4b0', 2.1, 0.014, 0.95, 0, 0, 0.42); for (let i = 0; i < 7; i++) kit.box(g, '#bdb19c', 0.02, 0.016, 0.95, -0.9 + i * 0.3, 0, 0.42)
  const body = (x: number, w: number, h: number, z = -0.3) => { kit.box(g, '#ddd6c6', w, h, 0.5, x, 0, z); kit.box(g, '#6d6a68', w + 0.04, 0.03, 0.54, x, h, z); kit.box(g, '#4f6f78', w - 0.06, 0.12, 0.505, x, 0.02, z); for (let i = 0; i < Math.round(w / 0.16); i++) kit.box(g, kit.window, 0.1, 0.09, 0.508, x - w / 2 + 0.1 + i * 0.16, 0.035, z) }
  body(-0.45, 1.1, 0.72); body(0.66, 0.85, 0.5)
  const COLORS = ['#d9583c', '#e9b53e', '#3f7fa8', '#5a9a72', '#e88a6a', '#8fb8c9', '#f0e2b6', '#8a4a5a'], fields = Array.from({ length: 10 }, () => kit.live(g)), S = 0.137
  const tile = (x: number, y: number, n: number, k: number) => { const o = fields[k % 10], a = COLORS[Math.floor(dice(n, 3) * 8)], b = COLORS[Math.floor(dice(n, 4) * 8)], z = -0.045; kit.cut(o, a, n % 2 ? [[0, 0], [S, 0], [0, S]] : [[0, 0], [S, 0], [S, S]], 0.012, x, y, z); if (n % 3) kit.cut(o, b, n % 2 ? [[S, 0], [S, S], [0, S]] : [[0, 0], [S, S], [0, S]], 0.012, x, y, z); else kit.disk(o, b, S * 0.3, 0.02, x + S / 2, y + S / 2, z - 0.005, S * 0.3, 12).rotation.x = Math.PI / 2 }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) tile(-1 + c * S, 0.16 + r * S, r * 11 + c, Math.floor((c + r * 8) / 5) + (c % 2)); for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) tile(0.245 + c * S, 0.19 + r * S, 50 + r * 7 + c, 6 + Math.floor((c + r * 6) / 4) + (c % 2))
  for (let i = 0; i < 3; i++) { kit.box(g, '#8a6a4c', 0.26, 0.02, 0.07, 0.5 + 0.35 * (i - 1), 0.08, 0.72); kit.box(g, '#5a5f68', 0.02, 0.08, 0.06, 0.5 + 0.35 * (i - 1), 0, 0.72) }
  const frame = kit.live(g); for (const x of [-1.02, -0.45, 0.12]) for (const z of [0.05, 0.24]) kit.rod(frame, '#b98a55', [x, 0, z], [x, 0.56, z], 0.012); kit.box(frame, '#c99a62', 1.2, 0.018, 0.22, -0.45, 0.3, 0.145)
  const painter = actor(kit, g, '#f7f5ee', { trousers: '#f7f5ee', hat: '#f7f5ee', size: 0.62 }), bucket = kit.live(painter.L, -0.02, -0.2, 0); kit.disk(bucket, '#8f979c', 0.045, 0.08, 0, -0.09, 0, 0.055, 10)
  const two = ['#3a4a5a', '#6a4a3a'].map((c, i) => { const a = actor(kit, g, c, { hair: ['#4a3528', '#8a5a3a'][i], trousers: '#3a3a44', size: 0.56 }); for (const s of [-1, 1]) { const r = kit.ring(a.d, '#26262e', 0.026, 0.006, s * 0.034, 0.436, 0.09); void r } kit.box(a.d, '#c9302f', 0.05, 0.022, 0.015, 0, 0.315, 0.09); kit.rod(a.R, '#b98a55', [0.02, -0.18, 0], [0.02, -0.19, 0.16], 0.009); kit.box(a.R, COLORS[i * 2], 0.05, 0.03, 0.05, 0.02, -0.205, 0.17); return a })
  const crowd = [0, 1, 2, 3].map((i) => actor(kit, g, ['#8a8a7a', '#c97aa0', '#5a7a9a', '#b98a55'][i], { skirt: i % 2 ? '#5a4a6a' : undefined, hat: i === 0 ? '#4a4640' : undefined, size: 0.52 })), egg = kit.live(g); kit.ball(egg, '#f6efdc', 0.03, 0, 0, 0, 0.038); const splat = kit.live(g, 0.02, 0.6, -0.028); kit.disk(splat, '#fbf8ef', 0.06, 0.01, 0, 0, 0, 0.05, 9).rotation.x = Math.PI / 2; kit.disk(splat, '#f2b52e', 0.028, 0.02, 0, 0, 0, 0.024, 10).rotation.x = Math.PI / 2
  act('arsta', g, {
    seconds: 15,
    cues: [cue(0.4, () => sound.glide(400, 160, { dur: 0.8, vol: 0.05 })), ...[1.7, 2.1].map((t) => cue(t, () => sound.glide(190, 130, { dur: 0.25, vol: 0.1 }))), ...Array.from({ length: 10 }, (_, i) => cue(5.2 + i * 0.6, () => { sound.hiss({ from: 1500, to: 900, dur: 0.25, vol: 0.06 }); sound.note([60, 62, 64, 67, 69, 72, 74, 76, 79, 84][i], { voice: 'glass', dur: 0.4, vol: 0.1 }) })), cue(11, () => sound.hiss({ from: 900, to: 300, dur: 0.15, vol: 0.16 })), cue(12.2, () => { sound.tune('67:.5 72:.5 76:1', { bpm: 180, voice: 'brass', vol: 0.07 }); sparks.burst(spot(g, -0.3, 0.9, 0.1), { n: 22, colors: COLORS, up: 0.6 }) })],
    play(t) {
      fields.forEach((o, i) => { const off = ramp(t, 0.3 + i * 0.04, 0.7 + i * 0.04), on = part(t, 5.1 + i * 0.6, 5.5 + i * 0.6), k = t < 3 ? 1 - off : pop(on); o.visible = k > 0.01; o.scale.set(1, 1, Math.max(0.01, k)); o.position.z = (1 - k) * -0.06 })
      painter.seen(here(t, 0.9, 4.6)); painter.walk([0.05, 0.62], [-0.3, 0.42], ramp(t, 1, 1.5)); if (t > 1.5) painter.d.rotation.y = 0.15 + 0.5 * Math.sin((t - 1.5) * 9) * hold(t, 1.6, 1.8, 2.5, 2.7); if (t > 2.7) painter.walk([-0.3, 0.42], [1, 0.72], ramp(t, 2.8, 4.4)); painter.arms(0.1, 1.5 * hold(t, 1.5, 1.7, 2.5, 2.7))
      show(frame, here(t, 3.2, 13.2)); const u = ramp(t, 4.6, 11), beat = (t - 5.2) / 0.6
      two.forEach((a, i) => { a.seen(here(t, 3.3 + i * 0.3, 14.4)); const y = t < 12.9 ? 0.318 : lerp(0.318, 0, ramp(t, 12.7, 12.95)), x = lerp(-0.95, -0.15, u) + i * 0.24; a.at(x, y, 0.15, t < 11.6 ? Math.PI + 0.15 * Math.sin(t * 2 + i) : lerp(Math.PI, 0, ramp(t, 11.6, 12.1))); a.arms(0.4 + 2.2 * hold(t, 12.1, 12.4, 13.8, 14.1), t < 11.4 && t > 5 ? 2 + 0.6 * Math.sin(beat * TAU + i) : 0.5 + 2.1 * hold(t, 12.1, 12.4, 13.8, 14.1)) })
      crowd.forEach((c, i) => { c.seen(here(t, 7.2 + i * 0.2, 14.5)); c.at(0.3 + i * 0.22, 0.014, 0.56 + 0.1 * (i % 2), t < 12 ? Math.PI + 0.7 - i * 0.1 : 0.2); c.arms(i === 0 ? 2.4 * hold(t, 9.9, 10.3, 10.5, 10.8) : 2.4 * hold(t, 12, 12.3, 13.8, 14.2)); c.d.position.y += i ? 0.04 * hop(t % 0.5, 0, 0.5) * hold(t, 12, 12.3, 13.8, 14.2) : 0 })
      const f = part(t, 10.4, 11); egg.visible = f > 0 && f < 1; egg.position.set(lerp(0.3, 0.02, f), lerp(0.35, 0.6, f) + 0.6 * f * (1 - f), lerp(0.56, -0.02, f)); show(splat, pop(part(t, 11, 11.2)) * (1 - ramp(t, 14.2, 14.7)))
    },
    focus: 0.082, look: [-0.05, 0.36, 0.15], walk: [[0, -6, 26]], photo: 9.2,
  })
}


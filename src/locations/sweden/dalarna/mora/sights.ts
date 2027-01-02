// The big things of Mora: four colours, a beard, a horse on its way to New York, and a priest in a small boat.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { cap, skier } from '@/locations/norway/telemark/cast'
import { doll, show } from '../../shared'
import { dalaHorse } from '../models'
import { BOATS, GARDEN, JETTY, LAKE, LONG, NUSNAS, PORTAL, SMALL, level } from './land'
import { actor, churchBoat, local, old } from './models'
import { V, stay, stroll, type Cue, type Stage } from './stage'

export function sights(world: Stage) { zorn(world); finish(world); horses(world); boats(world) }

// ---------- four colours ----------
function zorn(world: Stage) {
  const { kit, root, sound, act } = world, g = kit.live(root, GARDEN[0], level(GARDEN) + 0.02, GARDEN[1]), GREY = '#8093a0', OLIVE = '#7d7a34', SKIN = '#eab98f', RED = '#c23a24', OCHRE = '#dca33a', BLACK = '#2a2626', LEAD = '#f6f1e6'
  // The easel, and a canvas big enough to see from the church.
  const W = 0.66, H = 0.5, easel = kit.group(g, 0, 0, -0.08); for (const s of [-1, 1]) kit.rod(easel, '#8a6244', [s * 0.27, 0, 0.1], [s * 0.09, 0.98, -0.05], 0.014); kit.rod(easel, '#8a6244', [0, 0, -0.32], [0, 0.95, -0.05], 0.014); kit.box(easel, '#8a6244', 0.56, 0.024, 0.07, 0, 0.36, 0.05)
  const canvas = kit.live(g, 0, 0.385, -0.02); canvas.rotation.x = -0.12; kit.box(canvas, '#c9a24a', W + 0.05, H + 0.05, 0.02, 0, -0.025, -0.016); kit.box(canvas, '#ece3cf', W, H, 0.02, 0, 0, -0.004)
  type Stroke = { o: T.Object3D; at: number; x: number; y: number }
  const strokes: Stroke[] = [], dab = (c: string, at: number, x: number, y: number, w: number, h: number, turn = 0, z = 0) => { const o = kit.live(canvas, x, y, 0.018 + z); const m = kit.ball(o, c, w / 2, 0, 0, 0, h / 2, 0.006); m.rotation.z = turn; strokes.push({ o, at, x, y }); return o }
  const patch = (c: string, at: number, x: number, y: number, w: number, h: number, z = 0) => { const o = kit.live(canvas, x, y, 0.017 + z); kit.box(o, c, w, h, 0.004, 0, -h / 2, 0); strokes.push({ o, at, x, y }) }
  // The evening sky, the girl, the hills, and at last the water.
  for (let i = 0; i < 4; i++) patch(['#efc27c', '#ecb877', '#e6a868', '#f0cb8e'][i], 1.8 + i * 0.2, (i % 2 ? 1 : -1) * 0.165, 0.45 - Math.floor(i / 2) * 0.09, 0.33, 0.092)
  for (let i = 0; i < 4; i++) dab(i % 2 ? OLIVE : '#8b8640', 5.6 + i * 0.25, -0.24 + i * 0.16, 0.315 - 0.012 * (i % 2), 0.2, 0.09, 0.05, 0.001)
  for (let i = 0; i < 6; i++) patch(i % 2 ? GREY : '#93a5af', 8.9 + i * 0.22, (i % 2 ? 1 : -1) * 0.165, 0.27 - Math.floor(i / 2) * 0.09, 0.33, 0.092, 0.002)
  dab(LEAD, 10.4, -0.2, 0.2, 0.12, 0.012, 0, 0.006); dab(LEAD, 10.6, 0.22, 0.1, 0.14, 0.012, 0, 0.006); dab(LEAD, 10.8, 0.2, 0.22, 0.09, 0.01, 0, 0.006)
  { const o = kit.live(canvas, 0.0, 0.03, 0.028); kit.cut(o, RED, [[-0.095, 0], [0.095, 0], [0.04, 0.17], [-0.04, 0.17]], 0.006); strokes.push({ o, at: 3.5, x: 0, y: 0.1 }); const b = kit.live(canvas, 0, 0.2, 0.029); kit.cut(b, LEAD, [[-0.04, 0], [0.04, 0], [0.055, 0.11], [-0.055, 0.11]], 0.006); strokes.push({ o: b, at: 3.9, x: 0, y: 0.25 }) }
  dab(SKIN, 2.7, 0, 0.355, 0.085, 0.1, 0, 0.012); dab(SKIN, 2.9, -0.07, 0.24, 0.03, 0.11, -0.3, 0.012); dab(SKIN, 3.0, 0.07, 0.24, 0.03, 0.11, 0.3, 0.012); dab(OCHRE, 4.2, 0, 0.39, 0.1, 0.055, 0, 0.014); dab(BLACK, 11.3, -0.015, 0.36, 0.01, 0.01, 0, 0.018); dab(BLACK, 11.4, 0.018, 0.36, 0.01, 0.01, 0, 0.018); dab(RED, 11.6, 0.002, 0.333, 0.026, 0.01, 0, 0.018)
  // The palette lies where everybody can check it.
  const board = kit.live(g, -0.02, 0.17, 0.3); board.rotation.x = 0.85; kit.area(board, '#b07a48', [[-0.27, -0.1], [0.05, -0.15], [0.27, -0.08], [0.25, 0.1], [0.03, 0.15], [-0.24, 0.11]], { h: 0.018 }); for (const s of [-1, 1]) kit.rod(g, '#8a6244', [s * 0.17, 0, 0.36], [s * 0.15, 0.2, 0.27], 0.012); kit.rod(g, '#8a6244', [-0.17, 0.1, 0.34], [0.17, 0.1, 0.34], 0.01)
  const HEAPS = ([[LEAD, -0.19], [OCHRE, -0.065], [RED, 0.065], [BLACK, 0.19]] as const).map(([c, x]) => { kit.ball(board, c, 0.045, x, 0.022, -0.055, 0.026, 0.038); return [x, -0.055] as P2 }), PUDDLE: P2 = [0, 0.065]
  const MIXES: [from: number, to: number, c: string, a: number, b: number][] = [[2.1, 4.9, SKIN, 0, 2], [4.9, 7.4, OLIVE, 1, 3], [7.4, 12.4, GREY, 0, 3]], puddles = MIXES.map(([, , c]) => { const q = kit.live(board, PUDDLE[0], 0.018, PUDDLE[1]); kit.ball(q, c, 0.075, 0, 0, 0, 0.014, 0.05); return q })
  const blobs = MIXES.flatMap(([t, , , a, b]) => [a, b].map((k, i) => { const o = kit.live(board); kit.ball(o, [LEAD, OCHRE, RED, BLACK][k], 0.026); return { o, t: t - 0.75 + i * 0.3, k } }))
  const master = actor(kit, g, doll(kit, g, '#e9e3d2', { trousers: '#5a4a3a', hair: '#8a6a44', hat: '#d9c48f' }), '#e9e3d2'); kit.ball(master.d, '#e9e3d2', 0.115, 0, 0.23, 0.02, 0.1, 0.11); kit.ball(master.d, '#8a6a44', 0.045, 0, 0.405, 0.08, 0.016, 0.018); kit.rod(master.arm, '#8a5a34', [0.02, -0.18, -0.01], [0.02, -0.3, 0.02], 0.007); const tip = kit.ball(master.arm, '#c23a24', 0.013, 0.02, -0.31, 0.022); tip.name = 'brush'
  const model = actor(kit, g, doll(kit, g, '#f4efe3', { skirt: '#b03a2e', hair: '#e2b85a' }), '#f4efe3'); kit.rod(model.other, '#c99a62', [-0.02, -0.17, -0.1], [-0.02, -0.17, 0.42], 0.009); kit.box(model.other, '#c99a62', 0.16, 0.014, 0.014, -0.02, -0.177, 0.42)
  // The boy is certain that something is missing.
  const boy = actor(kit, g, doll(kit, g, '#7a8f6a', { trousers: '#4a4238', hair: '#d9b05a' }), '#7a8f6a'), tube = (p: T.Object3D, k = 1) => { const q = kit.live(p); q.scale.setScalar(k); const b = kit.disk(q, '#dfe4e8', 0.026, 0.12, 0, 0, 0, 0.022, 10); b.name = 'tube'; kit.disk(q, '#2358c8', 0.0265, 0.05, 0, 0.035, 0, 0.0245, 10); kit.disk(q, '#23262e', 0.012, 0.022, 0, 0.12, 0, 0.012, 8); return q }
  const one = tube(g, 1.3), barrow = kit.live(g); kit.cut(barrow, '#8a6244', [[-0.2, 0.09], [0.16, 0.09], [0.22, 0.2], [-0.24, 0.2]], 0.2).name = 'barrow'; const wheel = kit.disk(barrow, '#59422f', 0.07, 0.025, 0.24, 0.07, -0.0125, 0.07, 14); wheel.rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.rod(barrow, '#8a6244', [0.2, 0.1, s * 0.09], [-0.42, 0.15, s * 0.07], 0.01)
  const load = Array.from({ length: 16 }, (_, i) => { const q = tube(g, 1.05); return q })
  const seat = V(0.52, 0, 0.12)
  act('zorn', g, {
    seconds: 19,
    cues: [[0.4, () => sound.tune('69:1 74:1.5 76:.5 77:1 76:.7 74:.8 73:1 74:2', { bpm: 132, voice: 'wood', vol: 0.09 })], ...MIXES.flatMap(([t]): Cue[] => [[t - 0.35, () => sound.note(55, { voice: 'wood', dur: 0.1, vol: 0.15 })], [t, () => sound.note(62, { voice: 'wood', dur: 0.1, vol: 0.15 })]]), ...[1.8, 2.7, 3.5, 3.9, 5.6, 6.1, 8.9, 9.4, 9.9, 10.5, 11.4].map((t): Cue => [t, () => sound.hiss({ from: 2400, to: 1500, dur: 0.18, vol: 0.05 })]), [7.6, () => sound.tune('64:.5 67:.5', { bpm: 200, voice: 'wood', vol: 0.12 })], [8.5, () => sound.tune('55:.5 50:.7', { bpm: 200, voice: 'wood', vol: 0.14 })], [13.5, () => { sound.hiss({ from: 900, to: 500, dur: 0.6, vol: 0.12 }); sound.tune('60:.2 64:.2 59:.2 65:.2 62:.2 57:.2', { bpm: 170, voice: 'wood', vol: 0.12 }) }], [15.4, () => sound.tune('69:.5 74:.5 78:.5 81:2', { bpm: 180, vol: 0.1 })]],
    play(t) {
      strokes.forEach(({ o, at }) => show(o, pop(part(t, at, at + 0.35)) * (1 - ramp(t, 18.3, 18.9))))
      const now = strokes.filter((s) => t > s.at - 0.25 && t < s.at + 0.4), busy = now.length ? 1 : 0, dip = MIXES.reduce((s, [m]) => s + hold(t, m - 0.8, m - 0.5, m + 0.1, m + 0.35), 0), aim = now.length ? now.reduce((s, q) => s + q.y, 0) / now.length : 0.25
      master.d.scale.setScalar(0.92); master.d.position.set(seat.x + 0.09 * hold(t, 12, 12.5, 18, 18.6), 0, seat.z); master.d.rotation.y = -1.9 + 0.5 * dip + 1.35 * hold(t, 7.9, 8.2, 8.7, 8.9) + 1.5 * hold(t, 12, 12.5, 18, 18.6)
      master.arm.rotation.set(-1.7 - 0.8 * (aim - 0.25) * busy + 0.75 * dip + 0.16 * Math.sin(t * 19) * busy + 1.3 * hold(t, 12, 12.5, 18, 18.6), 0, 0.25 * Math.sin(t * 9) * busy); master.other.rotation.set(-0.5 - 1.3 * hold(t, 7.9, 8.2, 8.7, 8.9), 0, -0.5 * hold(t, 7.9, 8.2, 8.7, 8.9) * (1 + 0.6 * Math.sin(t * 14)))
      puddles.forEach((q, i) => show(q, ramp(t, MIXES[i][0] - 0.1, MIXES[i][0] + 0.3) * (i < 2 ? 1 - ramp(t, MIXES[i][1] - 0.6, MIXES[i][1] - 0.2) : 1 - ramp(t, 18.3, 18.9)))); blobs.forEach(({ o, t: a, k }) => { const u = part(t, a, a + 0.5); show(o, hold(t, a - 0.02, a, a + 0.5, a + 0.6)); o.position.set(lerp(HEAPS[k][0], PUDDLE[0], u), 0.03 + 0.12 * Math.sin(u * Math.PI), lerp(HEAPS[k][1], PUDDLE[1], u)) })
      // She has stood still all day. Now she wants to see it.
      stroll(model.d, t, [[0, -0.78, 0.02], [12.6, -0.78, 0.02], [13.8, -0.52, 0.34], [17.6, -0.52, 0.34], [18.8, -0.78, 0.02]], 0, t < 13 || t > 17.6 ? [0.5, 0.2] : [0, -0.05]); model.d.scale.setScalar(0.86); model.other.rotation.x = -0.35; const joy = hold(t, 15.3, 15.6, 17, 17.4); model.arm.rotation.set(-2.6 * joy, 0, 0.3 * Math.sin(t * 11) * joy); model.d.position.y += 0.05 * Math.abs(Math.sin(t * 7)) * joy
      // One tube, politely. Then all of them.
      const b = boy.d; if (t < 10.5) stroll(b, t, [[0, 1.5, 0.62], [6.4, 1.5, 0.62], [7.6, 0.86, 0.36], [8.8, 0.86, 0.36], [10.2, 1.5, 0.62]], 0, [0.4, 0.1]); else stroll(b, t, [[10.5, 1.75, 0.62], [11.6, 1.75, 0.62], [13.2, 1.08, 0.5], [14.4, 1.08, 0.5], [15.2, 0.42, 0.52], [17.8, 0.42, 0.52], [18.8, 1.3, 0.7]], 0, [0, 0.2]); show(b, stay(t, 5.9, 18.95), 0.68)
      const offer = hold(t, 7.2, 7.6, 8.5, 8.9), push = hold(t, 10.6, 11, 14.2, 14.5), puzzled = hold(t, 15.2, 15.6, 17.4, 17.8); boy.arm.rotation.set(-1.45 * offer - 1.1 * push - 2.5 * puzzled, 0, -0.35 * puzzled); boy.other.rotation.x = -1.1 * push - 1.2 * puzzled; b.rotation.x = 0.35 * hold(t, 15.2, 15.6, 16.1, 16.4)
      show(one, hold(t, 5.9, 6.2, 9.8, 10.3), 1.3); one.position.set(b.position.x - 0.13 * Math.max(offer, 0.4), 0.13 + 0.05 * offer, b.position.z - 0.03)
      const tilt = ramp(t, 13.4, 13.9); show(barrow, stay(t, 10.7, 18.9)); barrow.position.set(Math.min(1.5, b.position.x - 0.36), 0, 0.52); if (t > 14.2) barrow.position.x = 0.72; barrow.rotation.set(0, Math.PI, 0.75 * tilt * (1 - ramp(t, 14, 14.4)))
      load.forEach((q, i) => { const c = barrow.position.x, fall = part(t, 13.45 + i * 0.03, 13.95 + i * 0.03), lie = 0.36 + 0.42 * dice(i, 3), z = 0.52 + 0.3 * (dice(i, 4) - 0.35), x0 = c - 0.12 + (i % 4) * 0.075; show(q, stay(t, 10.7, 18.9), 1.05); q.position.set(lerp(x0, lie, fall), lerp(0.2 + 0.035 * Math.floor(i / 8), 0.03, fall * fall) + 0.1 * Math.sin(fall * Math.PI), lerp(0.46 + 0.03 * (i % 5), z, fall)); q.rotation.set(1.57, 0, lerp(0.3 * (i % 3), dice(i, 5) * TAU, fall)) })
    },
    idle(t) { master.arm.rotation.z = 0.2 * Math.sin(t * 2.3) },
    focus: 0.112, look: [0.08, 0.14, 0.36], walk: [[0, 2, 24]], photo: 16,
  })
}

// ---------- the beard at the finish ----------
function finish(world: Stage) {
  const { kit, root, sound, sparks, act, ground } = world, Y = level(PORTAL), TURN = -1.06, g = kit.live(root, PORTAL[0], Y, PORTAL[1]); g.rotation.y = TURN; kit.box(g, '#a8362c', 0.02, 0.02, 0.02, 0, 0.2, 0)
  // The track runs from +z, through the gate, to -z.
  const G = (x: number, z: number) => ground(PORTAL[0] + x * Math.cos(TURN) + z * Math.sin(TURN), PORTAL[1] - x * Math.sin(TURN) + z * Math.cos(TURN)) - Y
  const snow = kit.live(g, 0, 0, 2.05); { const pos: number[] = [], n = 22; for (let i = 0; i < n; i++) { const a = (-3.0 * i) / n, b = (-3.0 * (i + 1)) / n, w = 0.47; for (const [x, z] of [[-w, a], [w, a], [-w, b], [w, a], [w, b], [-w, b]]) pos.push(x, Math.max(G(x, z + 2.05), G(0, z + 2.05)) + 0.022, z) } const q = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); kit.mesh(snow, q, '#f7fafc'); for (const x of [-0.27, -0.19, 0.19, 0.27]) for (let i = 0; i < 10; i++) kit.box(snow, '#cfdde8', 0.014, 0.004, 0.29, x, G(x, 1.9 - i * 0.3) + 0.022, -0.15 - i * 0.3) }
  const flakes = Array.from({ length: 34 }, (_, i) => { const f = kit.live(g); kit.ball(f, '#ffffff', 0.013); return { f, x: (dice(i, 1) - 0.5) * 1.8, z: 2 - 3 * dice(i, 2), s: dice(i, 3) } })
  const crowd = Array.from({ length: 13 }, (_, i) => { const s = i % 2 ? 1 : -1, d = local(kit, g, i + 1, 0.5), z = 1.25 - Math.floor(i / 2) * 0.24, x = s * (0.64 + 0.04 * (Math.floor(i / 2) % 2)); return { ...actor(kit, g, d, '#c8503a'), x: z > 0.15 || z < -0.15 ? x : s * 1.0, z, s } })
  // Four who came home, and who all look a little alike around the chin.
  const HAIR = ['#e2c069', '#7a4a2c', '#23202a', '#b5562e'], SUIT = ['#2f6fae', '#3f9a5a', '#e8b63e', '#8a4aa8'], team = HAIR.map((c, i) => {
    const s = skier(kit, g, SUIT[i], { hair: c, trousers: '#26304a' }); cap(kit, s.head, SUIT[i], '#f4f1ea'); kit.box(s.body, '#fffdf6', 0.13, 0.1, 0.012, 0, 0.2, 0.098); kit.sign(s.body, ['12', '78', '23', '81'][i], 0.075, 0, 0.255, 0.106, { bg: '#fffdf6', ink: '#23262e' }); s.arms.forEach((a) => kit.rod(a, '#c9d0d6', [0, -0.18, 0], [0, -0.42, -0.16], 0.007))
    const locks = kit.live(s.head); for (const k of [-1, 1]) { kit.tube(locks, c, [[k * 0.08, 0.06, 0], [k * 0.11, -0.05, 0.02], [k * 0.1, -0.17, 0.03]], 0.03); kit.ball(locks, SUIT[(i + 2) % 4], 0.026, k * 0.1, -0.15, 0.03) } kit.ball(locks, c, 0.085, 0, -0.03, -0.055, 0.12, 0.05)
    const beard = kit.live(s.head); const full = i === 1; kit.ball(beard, c, full ? 0.1 : 0.075, 0, full ? -0.03 : -0.005, 0.055, full ? 0.13 : 0.075, 0.055); kit.ball(beard, c, 0.05, -0.035, 0.045, 0.09, 0.018, 0.018); kit.ball(beard, c, 0.05, 0.035, 0.045, 0.09, 0.018, 0.018); if (full) for (const k of [-1, 1]) kit.ball(beard, c, 0.05, k * 0.05, -0.1, 0.05, 0.07, 0.04)
    return { ...s, locks, beard }
  })
  const TV = '#3a3f52', press = actor(kit, g, doll(kit, g, '#b5763a', { hair: '#3a2a22', trousers: '#6b4a34' }), '#b5763a'); kit.disk(press.arm, '#23262e', 0.012, 0.1, 0.02, -0.26, 0.02, 0.012, 8); const mic = kit.ball(press.arm, '#59626f', 0.03, 0.02, -0.28, 0.02); mic.name = 'microphone'
  const film = actor(kit, g, doll(kit, g, TV, { hair: '#8a6a44', hat: '#c9b28a' }), TV), cam = kit.live(film.d, 0.1, 0.44, 0.06); kit.box(cam, '#4a4f5a', 0.1, 0.12, 0.2, 0, -0.06, 0); const lens = kit.disk(cam, '#23262e', 0.04, 0.08, 0, 0, 0.1, 0.048, 12); lens.rotation.x = Math.PI / 2; for (const z of [-0.05, 0.05]) { const r = kit.disk(cam, '#23262e', 0.05, 0.02, -0.01, 0.1, z, 0.05, 14); r.rotation.z = Math.PI / 2 }
  const boss = actor(kit, g, doll(kit, g, '#23262e', { trousers: '#23262e', hair: '#c9c5bd', hat: '#23262e', tall: true }), '#23262e'), rules = kit.live(boss.other, -0.02, -0.2, 0.03); kit.box(rules, '#a8362c', 0.15, 0.02, 0.2); kit.box(rules, '#fffdf6', 0.135, 0.022, 0.185, 0.004, 0.003, 0)
  // Somebody has to be hit by it.
  const worn = kit.live(boss.d); kit.ball(worn, HAIR[1], 0.1, 0, -0.02, 0.05, 0.12, 0.055); for (const k of [-1, 1]) { kit.ball(worn, HAIR[1], 0.05, k * 0.05, -0.09, 0.05, 0.07, 0.04); kit.ball(worn, HAIR[1], 0.05, k * 0.035, 0.045, 0.075, 0.018, 0.018) } worn.visible = false
  const FLY = 9.6, ENDS: P2[] = [[-0.36, -0.62], [0.02, -0.4], [0.36, -0.66], [0.3, -0.98]], START = [1.4, 4.6, 2.1, 2.9], BARE = [12.1, FLY, 12.9, 13.7]
  act('finish', g, {
    seconds: 20,
    cues: [[0.2, () => sound.hiss({ from: 2600, to: 3400, dur: 1.4, vol: 0.05 })], ...[1.4, 2.1, 2.9, 4.6].map((t): Cue => [t, () => sound.hiss({ from: 1500, to: 900, dur: 1.6, vol: 0.05 })]), [4, () => sound.hiss({ from: 1200, to: 1700, dur: 2, vol: 0.09 })], [7.4, () => sound.tune('55:.3 57:.3 55:.3 59:.5', { bpm: 170, voice: 'brass', vol: 0.06 })], [8.9, () => sound.glide(420, 900, { dur: 0.55, vol: 0.07 })], [FLY, () => { sound.hiss({ from: 3200, to: 900, dur: 0.35, vol: 0.2 }); sound.note(48, { voice: 'wood', dur: 0.1, vol: 0.2 }) }], [10.9, () => sound.tune('50:.4 49:.4 48:1', { bpm: 150, voice: 'brass', vol: 0.09 })], ...[12.1, 12.9, 13.7].map((t, i): Cue => [t, () => sound.tune(`${67 + i * 4}:.3 ${72 + i * 4}:.6`, { bpm: 170, vol: 0.1 })]), [14.7, () => { sound.hiss({ from: 1100, to: 2100, dur: 2.6, vol: 0.16 }); sound.tune('67:.5 67:.5 72:1 76:.5 72:.5 79:2', { bpm: 170, voice: 'brass', vol: 0.09 }); sparks.burst(g.localToWorld(V(0, 0.75, -0.4)), { n: 34, colors: ['#ffffff', '#f2c230', '#a8362c', '#3f7a45'], up: 1, speed: 0.9 }) }]],
    play(t) {
      // Winter comes for twenty seconds.
      const w = ramp(t, 0.1, 1.5) * (1 - ramp(t, 18.6, 19.8)); snow.visible = w > 0.01; snow.scale.set(1, 1, Math.max(0.01, w)); flakes.forEach(({ f, x, z, s }) => { const k = (t * (0.3 + 0.2 * s) + s * 7) % 1; f.visible = w > 0.05 && t < 18.8; f.position.set(x + 0.08 * Math.sin(t * 2 + s * 9), 1.35 * (1 - k), z) })
      const cheer = hold(t, 4.2, 4.6, 6, 6.6) * 0.5 + hold(t, 14.6, 14.9, 18, 18.6), shock = hold(t, FLY + 0.1, FLY + 0.3, 14.3, 14.6); crowd.forEach(({ d, arm, other, x, z, s }, i) => { show(d, stay(t, 0.2 + (i % 5) * 0.08, 19.6), 0.5); d.position.set(x, G(x, z) + 0.05 * cheer * Math.abs(Math.sin(t * 8 + i)), z); d.rotation.y = -s * 1.57 + s * (z > -0.3 ? -0.75 : 0) * ramp(t, 6, 7); arm.rotation.set(-2.5 * cheer - 2.1 * shock * (i % 3 ? 0 : 1), 0, 0.3 * Math.sin(t * 9 + i) * cheer); other.rotation.set(-2.5 * cheer - 2.1 * shock * (i % 3 ? 0 : 1), 0, 0) })
      team.forEach((s, i) => {
        const [ex, ez] = ENDS[i], a = START[i], long = i === 1 ? 2.4 : 2.2, k = part(t, a, a + long), e = 1 - (1 - k) ** 1.6, z = lerp(2.0, ez, e), lane = i % 2 ? 0.2 : -0.2, x = lerp(i === 1 ? 0.06 : lane, ex, ramp(z, 0.3, ez)), push = Math.sin((t - a) * 6.5) * (1 - k) * (k > 0 ? 1 : 0), turn = ramp(t, a + long, a + long + 0.4) * -0.75 * (i === 1 ? ramp(t, 10.3, 10.8) : 1)
        show(s.g, stay(t, a - 0.35, 19.4), 0.56); s.g.position.set(x, G(x, z) + 0.026, z); s.g.rotation.y = Math.PI + turn; s.body.rotation.x = 0.2 * (1 - k) + 0.2 * Math.max(0, push) + (i === 1 ? -0.35 * hold(t, 8.9, 9.5, 9.55, 9.65) + 0.45 * hold(t, 9.55, 9.7, 9.9, 10.3) : 0)
        const off = BARE[i], wave = hold(t, 14.7, 15, 18, 18.6), pull = i === 1 ? 0 : hold(t, off - 0.5, off - 0.1, off + 0.15, off + 0.5), grip = i === 1 ? hold(t, 8.1, 8.3, 8.6, 8.8) : 0; s.arms.forEach((m, n) => (m.rotation.x = -0.55 - 0.7 * push - (n ? 1.75 * pull + 1.7 * grip : 0) - 1.9 * wave * (n ? 1 : 0) + (n ? 0.25 * Math.sin(t * 10 + i) * wave : 0)))
        show(s.locks, pop(part(t, off, off + 0.35)) * (1 - ramp(t, 19, 19.4)))
        if (i === 1) { const u = part(t, FLY, FLY + 0.55), loose = hold(t, 7.7, 8, 8.4, 8.6), onto = u >= 1; if (onto) s.beard.position.set(0, -9, 0); else s.beard.position.set(0.02 * loose, -0.045 * loose + 0.35 * Math.sin(u * Math.PI) + 0.1 * u, 1.1 * u); s.beard.rotation.set(-u * 4, 0, 0.5 * loose + 0.12 * Math.sin(t * 16) * loose) }
        else { const u = part(t, off - 0.05, off + 0.3); s.beard.position.set(0.17 * u, -0.05 * u + 0.05 * Math.sin(u * 3.1), 0.1 * u); s.beard.rotation.z = -0.8 * u; if (u >= 1) s.beard.position.y = -9 }
      })
      stroll(press.d, t, [[0, 0.95, -1.0], [6.1, 0.95, -1.0], [7.2, 0.34, -0.36], [9.9, 0.34, -0.36], [10.6, 0.5, -0.3], [18.6, 0.5, -0.3]], 0.024, [0.02, -0.4]); show(press.d, stay(t, 5.8, 19.5), 0.56); press.arm.rotation.set(-1.75 * hold(t, 7, 7.4, FLY, 10) - 1.3 * hold(t, 14.6, 15, 18.5, 19), 0, -0.35 * hold(t, 7, 7.4, FLY, 10))
      show(film.d, stay(t, 5.6, 19.5), 0.56); film.d.position.set(-0.52, G(-0.52, -1.22) + 0.024, -1.22); film.d.rotation.y = Math.atan2(0.54, 0.82); film.arm.rotation.set(-2, 0, 0.1)
      // The board, and what it says in the minutes.
      const after = t > FLY + 0.55; stroll(boss.d, t, [[0, -0.6, -1.12], [8, -0.6, -1.12], [9.2, -0.02, -0.98], [18.6, -0.02, -0.98]], 0.024, [0.02, -0.4]); if (after) boss.d.rotation.x = -0.25 * hold(t, FLY + 0.55, FLY + 0.7, FLY + 0.9, FLY + 1.3); show(boss.d, stay(t, 7.6, 19.5), 0.6)
      const read = hold(t, 10.7, 11, 11.9, 12.2); boss.other.rotation.x = -1.1; boss.arm.rotation.set(-1.5 * read + 0.25 * Math.sin(t * 16) * read, 0, -0.5 * read); const drop = part(t, 13.9, 14.3); rules.position.set(-0.02, lerp(-0.2, -0.16, drop), 0.03 + 0.38 * drop); rules.visible = t < 14.35
      worn.visible = after; worn.position.set(0, 0.385, 0.03)
      if (t > 14.4) { boss.d.rotation.y = lerp(boss.d.rotation.y, 2.35, ramp(t, 14.4, 14.9)); boss.d.position.y += 0.05 * Math.abs(Math.sin(t * 8)) * hold(t, 15.4, 15.7, 18, 18.5); boss.arm.rotation.x = -2.6 * hold(t, 15.2, 15.5, 18, 18.5) }
    },
    focus: 0.088, look: [0, 0.06, -0.7], walk: [[0, 78, 22, 1.25], [6.6, 78, 22, 1.25], [8.4, 74, 20, 1]], photo: 15.7,
  })
}

// ---------- from hand to hand ----------
function horses(world: Stage) {
  const { kit, root, sound, sparks, act } = world, g = kit.live(root, NUSNAS[0], level(NUSNAS) + 0.012, NUSNAS[1]), T0 = 0.19
  kit.box(g, '#b98a5a', 1.75, 0.03, 0.26, -0.1, T0 - 0.03, 0); for (const x of [-0.9, -0.33, 0.2, 0.7]) for (const z of [-0.1, 0.1]) kit.box(g, '#8a6244', 0.03, T0 - 0.03, 0.03, x, 0, z)
  const giant = kit.group(g, 1.22, 0, -0.5); kit.box(giant, '#a59d90', 0.62, 0.05, 0.34, 0, -0.01, 0); const big = dalaHorse(kit, giant, 0.72); big.position.y = 0.035; big.rotation.y = -0.35
  const HERD: P2[] = [[0.98, 0.18], [0.86, 0.4], [1.16, 0.44], [1.2, 0.12]]; HERD.forEach(([x, z], i) => { const h = dalaHorse(kit, g, 0.2 + 0.02 * i); h.position.set(x, 0, z); h.rotation.y = -0.3 - 0.1 * i })
  const S = 0.27, horse = dalaHorse(kit, g, S, { parts: true }), pony = horse, bits = [...horse.flowers.children], groups = [0, 1, 2, 3, 4].map(() => kit.live(horse.flowers)); bits.forEach((b, i) => groups[Math.floor((i / bits.length) * 5)].add(b))
  const block = kit.live(g); kit.box(block, '#e2c08c', 0.34, 0.33, 0.115); kit.box(block, '#7a4a2c', 0.004, 0.004, 0.004, 0, 0.1, 0.06); for (const [a, b] of [[[-0.11, 0.02], [-0.12, 0.17]], [[-0.12, 0.17], [-0.06, 0.2]], [[-0.06, 0.2], [0.04, 0.2]], [[0.04, 0.2], [0.09, 0.3]], [[0.09, 0.3], [0.16, 0.22]], [[0.16, 0.22], [0.1, 0.18]], [[0.1, 0.18], [0.1, 0.02]]] as [P2, P2][]) kit.rod(block, '#5a3a2a', [a[0], a[1], 0.059], [b[0], b[1], 0.059], 0.004)
  const saw = kit.live(g); kit.box(saw, '#c9d3d8', 0.008, 0.5, 0.02, 0, -0.1, 0); for (const y of [-0.1, 0.4]) kit.box(saw, '#8a5a34', 0.014, 0.018, 0.24, 0, y, -0.1); kit.box(saw, '#8a5a34', 0.014, 0.5, 0.018, 0, -0.1, -0.21)
  const off = Array.from({ length: 4 }, (_, i) => { const o = kit.live(g); kit.box(o, '#e2c08c', 0.1, 0.09, 0.11, 0, -0.045, 0); return { o, x: [-0.14, 0.14, -0.14, 0.14][i], y: [0.28, 0.3, 0.06, 0.08][i] } }), curls = Array.from({ length: 12 }, () => { const o = kit.live(g); kit.ring(o, '#ecd2a4', 0.022, 0.006); return o })
  const TUB = 0.26; kit.disk(g, '#8a5f3c', 0.19, 0.115, TUB, T0, 0, 0.205, 18); kit.disk(g, '#e2521f', 0.185, 0.008, TUB, T0 + 0.112, 0, 0.19, 18); for (const y of [0.025, 0.085]) { const r = kit.ring(g, '#33303a', 0.198 + y * 0.1, 0.007, TUB, T0 + y, 0); r.rotation.x = Math.PI / 2 }
  for (const [i, c] of ['#2a5aa8', '#ffffff', '#f2c230', '#3f8f4f'].entries()) { kit.disk(g, '#8d9299', 0.028, 0.045, 0.5 + i * 0.066, T0, 0.09, 0.03, 10); kit.disk(g, c, 0.026, 0.004, 0.5 + i * 0.066, T0 + 0.043, 0.09, 0.026, 10) }
  const PEOPLE: [string, Parameters<typeof doll>[3], number][] = [['#4f6a8a', { trousers: '#3a4660', hair: '#8a5a34', hat: '#6b5a48' }, -0.78], ['#8a5a4a', { trousers: '#4a4238', hair: '#c9c5bd' }, -0.27], ['#d8cfae', { trousers: '#4a5a6a', hair: '#3a2a22' }, 0.26], ['#5f8a7a', { skirt: '#3a4660', hair: '#e2c069' }, 0.66]], staff = PEOPLE.map(([c, l, x]) => { const a = actor(kit, g, doll(kit, g, c, l), c); a.d.scale.setScalar(0.86); a.d.position.set(x, 0, -0.27); return a })
  kit.box(staff[2].d, '#c8452a', 0.13, 0.17, 0.014, 0, 0.1, 0.1); const blade = kit.live(staff[1].arm); kit.box(blade, '#dfe6ea', 0.012, 0.09, 0.024, 0.02, -0.29, 0); kit.box(blade, '#c8302a', 0.02, 0.05, 0.03, 0.02, -0.21, 0); const brush = kit.live(staff[3].arm); kit.rod(brush, '#8a5a34', [0.02, -0.17, 0], [0.02, -0.29, 0], 0.007); kit.ball(brush, '#2a5aa8', 0.014, 0.02, -0.295, 0)
  const X = [-0.78, -0.27, TUB, 0.62], LAND: P2 = [0.58, 0.5], END = 20
  act('horses', g, {
    seconds: END,
    cues: [...[0.8, 1.3, 1.8, 2.3].map((t, i): Cue => [t, () => sound.hiss({ from: i % 2 ? 1500 : 900, to: i % 2 ? 900 : 1500, dur: 0.4, vol: 0.12 })]), [2.8, () => sound.tune('48:.2 45:.2', { bpm: 170, voice: 'wood', vol: 0.16 })], ...[3.9, 4.35, 4.8, 5.25, 5.7, 6.1].map((t): Cue => [t, () => sound.hiss({ from: 3000, to: 1800, dur: 0.16, vol: 0.1 })]), [7.9, () => sound.glide(300, 120, { dur: 0.3, vol: 0.1 })], [8, () => sound.hiss({ from: 700, to: 300, dur: 0.5, vol: 0.16 })], [9, () => sound.tune('76:.2 72:.2 69:.2', { bpm: 200, voice: 'glass', vol: 0.05 })], ...[10.6, 11.4, 12.2, 13, 13.8].map((t, i): Cue => [t, () => sound.tune(['62:.3 66:.5', '64:.3 67:.5', '66:.3 69:.5', '67:.3 71:.5', '69:.3 74:.8'][i], { bpm: 150, vol: 0.1 })]), [15.5, () => sound.tune('74:.3 74:.3', { bpm: 170, voice: 'wood', vol: 0.15 })], ...[16.1, 16.55, 17].map((t, i): Cue => [t, () => sound.note(60 + i * 3, { voice: 'wood', dur: 0.1, vol: 0.2 })]), [17.2, () => { sound.tune('74:.5 78:.5 81:1.5', { bpm: 190, vol: 0.1 }); sparks.burst(V(g.position.x + LAND[0], g.position.y + 0.3, g.position.z + LAND[1]), { n: 22, colors: ['#e2521f', '#2a5aa8', '#f2c230', '#ffffff'], up: 0.8, speed: 0.6 }) }], [18.2, () => sound.tune('60:.4 64:.6', { bpm: 150, voice: 'wood', vol: 0.12 })]],
    play(t) {
      const cut = part(t, 0.7, 2.8), slide = [ramp(t, 3.1, 3.7), ramp(t, 6.4, 7.3), ramp(t, 9.2, 10)], x = lerp(lerp(lerp(X[0], X[1], slide[0]), X[2], slide[1]), X[3], slide[2]), lift = 0.27 * hold(t, 6.4, 7, 7.5, 7.9) + 0.27 * hold(t, 8.6, 9, 9.3, 10), dunk = hold(t, 7.5, 7.9, 8.5, 8.8), gone = t > 15.4
      block.visible = t < 2.85 || t > 19.3; block.scale.setScalar(t > 19.3 ? Math.max(0.01, ramp(t, 19.3, 19.8)) : 1); block.position.set(X[0], T0, 0)
      // It gets down by itself, in three hops, and joins the others.
      const h1 = part(t, 15.7, 16.1), h2 = part(t, 16.15, 16.55), h3 = part(t, 16.6, 17), hx = lerp(lerp(lerp(X[3], 0.6, h1), 0.59, h2), LAND[0], h3), hz = lerp(lerp(lerp(0, 0.24, h1), 0.33, h2), LAND[1], h3), hy = lerp(T0, 0, h1) + 0.16 * hop(t, 15.7, 16.1) + 0.09 * hop(t, 16.15, 16.55) + 0.09 * hop(t, 16.6, 17)
      pony.visible = t >= 2.8 && t < 19.9; pony.scale.setScalar(S * (1 - ramp(t, 19.3, 19.85)) + 0.0001); pony.position.set(gone ? hx : x, gone ? hy : T0 + lift - 0.05 * dunk, gone ? hz : 0); pony.rotation.set(0, gone ? -0.35 * h3 : 0, gone ? 0.12 * boing(t, 15.45, 26, 5) + 0.25 * Math.sin(part(t, 15.7, 17) * TAU * 1.5) * (h3 < 1 ? 1 : 0) : 0.25 * Math.sin(t * 9) * hold(t, 7.9, 8, 8.4, 8.5))
      horse.coat.visible = t > 8.2; horse.flowers.visible = t > 10.4; groups.forEach((q, i) => { const k = pop(part(t, 10.6 + i * 0.8, 11 + i * 0.8)); q.visible = k > 0.01; q.scale.set(1, 1, Math.max(0.01, k)) })
      saw.visible = t < 3 || t > 19.3; saw.position.set(X[0] - 0.16 + 0.32 * cut, T0 + 0.05 + 0.07 * Math.sin(t * 13) * (t > 0.6 && t < 2.8 ? 1 : 0), 0.02)
      off.forEach(({ o, x: u, y }, i) => { const k = part(t, 2.8, 3.35); o.visible = t > 2.8 && t < 5.2; o.scale.setScalar(1 - ramp(t, 4.7, 5.2) + 0.001); o.position.set(X[0] + u * (1 + 0.9 * k), T0 + lerp(y, i < 2 ? 0.05 : 0.05, k * k), 0.1 * k); o.rotation.z = -u * 14 * k })
      curls.forEach((o, i) => { const a = 3.9 + i * 0.19, k = part(t, a, a + 0.6); show(o, hold(t, a - 0.01, a + 0.05, 8.5, 9)); o.position.set(X[1] + 0.05 + (dice(i, 1) - 0.3) * 0.3 * k, T0 + 0.2 + 0.12 * Math.sin(k * 2.6) - 0.19 * k, 0.07 + 0.05 * dice(i, 2)); o.rotation.set(i, i * 2 + k * 6, 0) })
      const [sawyer, carver, dipper, painter] = staff, at = (o: T.Object3D, to: number) => (o.rotation.y = to)
      sawyer.arm.rotation.x = sawyer.other.rotation.x = -1.25 + 0.3 * Math.sin(t * 13) * hold(t, 0.4, 0.7, 2.7, 2.9); at(sawyer.d, 0.9 * hold(t, 3.2, 3.6, 8, 9)); const carve = hold(t, 3.7, 3.9, 6.2, 6.5); carver.arm.rotation.set(-1.45 * carve - 0.5 + 0.35 * Math.sin(t * 14) * carve, 0, -0.45 * carve); carver.other.rotation.set(-1.4 * carve, 0, 0.3 * carve); at(carver.d, 0.8 * hold(t, 6.6, 7, 9, 10))
      const hold2 = hold(t, 6.6, 7, 9.6, 10); dipper.arm.rotation.x = dipper.other.rotation.x = -0.7 - 1.2 * hold2 + 0.5 * dunk; at(dipper.d, -0.6 * hold(t, 6.3, 6.6, 6.9, 7.2) + 0.6 * hold(t, 9.3, 9.6, 10, 10.4))
      // She only turned round for a moment.
      const paint = hold(t, 10.3, 10.6, 14.3, 14.6), away = hold(t, 14.8, 15.2, 17.3, 17.7), lost = hold(t, 17.7, 18, 19.2, 19.6); at(painter.d, Math.PI * 0.9 * away + 0.5 * Math.sin(t * 5) * lost); painter.arm.rotation.set(-1.5 * paint - 0.4 - 0.9 * away - 1.3 * lost + 0.22 * Math.sin(t * 11) * paint, 0, -0.3 * paint + 0.25 * Math.sin(t * 7) * paint + 0.6 * lost); painter.other.rotation.set(-1.3 * lost, 0, -0.6 * lost)
    },
    idle(t) { staff[1].arm.rotation.z = 0.1 * Math.sin(t * 3) },
    focus: 0.095, look: [0.2, 0.24, 0.22], walk: [[0, 0, 24]], photo: 13.9,
  })
}

// ---------- every fourth Sunday ----------
function boats(world: Stage) {
  const { kit, root, sound, sparks, act, ground } = world, W = LAKE + 0.012, g = kit.live(root, BOATS[0], W, BOATS[1]), set = kit.live(g, -BOATS[0], -W, -BOATS[1]), END = 20
  // The landing on the island.
  const dock = kit.group(root, JETTY[0], LAKE + 0.07, JETTY[1]); dock.rotation.y = -0.62; for (let i = 0; i < 9; i++) kit.box(dock, i % 2 ? '#a98a64' : '#b89870', 0.34, 0.022, 0.085, 0, 0, -0.1 + i * 0.09); for (const x of [-0.15, 0.15]) for (const z of [-0.1, 0.28, 0.62]) kit.rod(dock, '#6b4a34', [x, -0.25, z], [x, 0.06, z], 0.016)
  const P = (u: number, v: number) => { const a = dock.rotation.y; return V(JETTY[0] + u * Math.cos(a) + v * Math.sin(a), LAKE + 0.092, JETTY[1] - u * Math.sin(a) + v * Math.cos(a)) }
  const long = churchBoat(kit, set, 8, 2.0, ['#26283a', '#f4efe3', '#3a3f52', '#b03a2e', '#2f4a44']), small = churchBoat(kit, set, 2, 0.8, ['#5a4a3a', '#3b4a3a'], { tar: '#7a5236' }); long.name = 'church boat'; small.name = 'small boat'
  const aim = kit.live(g), lane = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => V(x, W, z)), false, 'centripetal'), first = lane(LONG), second = lane(SMALL), p = V(0, 0, 0), q = V(0, 0, 0)
  const ride = (o: T.Object3D, c: T.CatmullRomCurve3, k: number) => { c.getPointAt(k, p); c.getTangentAt(k, q); o.position.copy(p); o.rotation.order = 'YXZ'; o.rotation.y = Math.atan2(-q.z, q.x) }
  const priest = actor(kit, set, doll(kit, set, '#1d1c24', { trousers: '#1d1c24', skirt: '#1d1c24', hair: '#c9c5bd' }), '#1d1c24'); kit.disk(priest.d, '#ffffff', 0.12, 0.028, 0, 0.335, 0, 0.12, 16); const hat = kit.live(set); kit.disk(hat, '#1d1c24', 0.085, 0.09); kit.disk(hat, '#1d1c24', 0.15, 0.02); const green = kit.live(priest.d); kit.ball(green, '#a9c48a', 0.093, 0, 0.43, 0.002)
  const splash = Array.from({ length: 12 }, () => { const s = kit.live(set); kit.ball(s, '#dff1f7', 0.026); return s }), wake = Array.from({ length: 6 }, () => { const s = kit.live(set); const r = kit.ring(s, '#cfe6ee', 0.2, 0.008); r.rotation.x = Math.PI / 2; return s })
  const hosts = [0, 1, 2, 3].map((i) => actor(kit, set, old(kit, set, i), i % 2 ? '#3a3f52' : '#f4efe3')), letter = kit.live(set); kit.box(letter, '#f7edd2', 0.2, 0.25, 0.006); kit.cut(letter, '#b03a2e', [[-0.05, 0.07], [0.05, 0.07], [0.05, 0.13], [0, 0.17], [-0.05, 0.13]], 0.008, 0, 0, 0.002); kit.box(letter, '#b03a2e', 0.028, 0.12, 0.008, -0.055, 0.07, 0.002); kit.cone(letter, '#3a3237', 0.018, 0.05, -0.055, 0.19, 0.002, 4); const name = kit.live(letter, 0, 0.035, 0.007); kit.tube(name, '#23202a', [[-0.06, 0, 0], [-0.03, 0.02, 0], [-0.01, -0.012, 0], [0.02, 0.018, 0], [0.065, 0, 0]], 0.004)
  act('boats', g, {
    seconds: END,
    cues: [...Array.from({ length: 7 }, (_, i): Cue => [0.6 + i * 1.05, () => sound.hiss({ from: 700, to: 420, dur: 0.45, vol: 0.08 })]), [0.5, () => sound.tune('55:1.5 60:1.5 62:1 64:1.5 62:1 60:2', { bpm: 130, voice: 'organ', vol: 0.05 })], ...[3.4, 5.2, 7.1, 8.9].map((t, i): Cue => [t, () => { sound.glide(300 + i * 40, 170, { dur: 0.5, vol: 0.06, type: 'triangle' }); sound.hiss({ from: 1400, to: 500, dur: 0.5, vol: 0.13 }) }]), [6, () => sound.glide(500, 1100, { dur: 0.7, vol: 0.05 })], [10.9, () => sound.note(43, { voice: 'wood', dur: 0.12, vol: 0.25 })], [12.4, () => sound.tune('57:.4 56:.4 55:.8', { bpm: 120, voice: 'brass', vol: 0.06 })], [15.2, () => sound.hiss({ from: 3200, to: 2400, dur: 0.6, vol: 0.09 })], [16.4, () => { sound.tune('60:1 64:1 67:1 72:2.5', { bpm: 170, voice: 'organ', vol: 0.09 }); sound.note(72, { vol: 0.12, dur: 1.5 }); sound.note(67, { vol: 0.12, dur: 1.5, delay: 0.8 }); sparks.burst(P(0, 0.1).add(V(0, 0.55, 0)), { n: 26, colors: ['#ffffff', '#f2c230', '#b03a2e'], up: 0.9, speed: 0.7 }) }]],
    play(t) {
      const fade = 1 - ramp(t, END - 0.8, END - 0.3), back = ramp(t, END - 0.3, END), seen = Math.max(0.01, t < END - 0.3 ? fade : back), home = t >= END - 0.3, k1 = home ? 0 : ramp(t, 0.2, 9.5) * 0.98, k2 = home ? 0 : ramp(t, 0.5, 11), wild = hold(t, 1.2, 2.5, 9.8, 11)
      ride(long, first, k1); long.row(t * 6 * (k1 < 0.98 ? 1 : 0)); long.scale.setScalar(seen); long.position.y += 0.006 * Math.sin(t * 1.4)
      ride(small, second, k2); const roll = wild * (0.42 * Math.sin(t * 3.6) + 0.12 * Math.sin(t * 7.1)), pitch = wild * 0.2 * Math.sin(t * 2.7 + 1), yaw = wild * 0.3 * Math.sin(t * 1.9); small.rotation.x = roll; small.rotation.z = pitch; small.rotation.y += yaw; small.position.y += wild * 0.035 * (1 + Math.sin(t * 5.2)); small.row(t * 8 * (k2 < 1 && t > 0 ? 1 : 0)); small.scale.setScalar(seen * 1.12)
      // He stands up in it, because he has never been in a boat before he became a priest.
      small.updateMatrix(); const deck = V(0.02, 0.05, 0).applyMatrix4(small.matrix), ashore = ramp(t, 11.1, 11.8), land = P(-0.02, 0.02), walk = ramp(t, 12.2, 13.6), stop = P(0, 0.2), sway = wild + 0.9 * hold(t, 11.8, 12, 13.6, 14.4), ill = hold(t, 6.6, 7.2, 13.8, 14.6), d = priest.d
      d.scale.setScalar(0.56 * seen); d.position.lerpVectors(deck, land, ashore); d.position.y += 0.14 * hop(t, 11.1, 11.8); if (walk > 0) d.position.lerpVectors(land, stop, walk); d.rotation.order = 'YXZ'; d.rotation.y = lerp(small.rotation.y + Math.PI / 2 - 0.9 * wild, -0.1, ashore) + 0.4 * Math.sin(t * 3) * sway * ashore; d.rotation.z = -0.35 * Math.sin(t * 3.6 + 0.5) * sway; d.rotation.x = 0.75 * hold(t, 7.3, 7.7, 8.4, 8.8) + 0.18 * Math.sin(t * 4.4) * sway
      show(green, ill > 0.02 ? 1 : 0, 1.02); const grab = wild * (1 - ill * 0.4); priest.arm.rotation.set(-0.3 - 1.2 * Math.max(0, Math.sin(t * 3.6)) * grab - 1.35 * hold(t, 14.7, 15, 15.9, 16.2) - 2.5 * hold(t, 16.4, 16.7, 18.4, 18.9), 0, 1.5 * grab + 0.25 * Math.sin(t * 22) * hold(t, 15, 15.1, 15.8, 15.9)); priest.other.rotation.set(-0.3 - 1.2 * Math.max(0, -Math.sin(t * 3.6)) * grab - 2.5 * hold(t, 16.4, 16.7, 18.4, 18.9), 0, -1.5 * grab)
      // The hat goes its own way, and is in no hurry.
      const lost = part(t, 5.9, 7.2), f = lost * lost * (3 - 2 * lost); hat.scale.setScalar(0.56 * seen); d.updateMatrix(); const on = V(0, 0.5, 0).applyMatrix4(d.matrix), sea = V(5.35, LAKE + 0.012 + 0.008 * Math.sin(t * 2.2), 5.2); hat.position.lerpVectors(on, sea, home ? 0 : f); hat.position.y += 0.5 * Math.sin(f * Math.PI) * (home ? 0 : 1); hat.rotation.set(0.1 * Math.sin(t * 2) * f, f * 9, home ? 0 : 3 * f * (1 - f))
      splash.forEach((s, i) => { const a = 1.8 + ((i * 0.83) % 8.4), u = part(t, a, a + 0.55), side = i % 2 ? 1 : -1; show(s, hold(t, a - 0.01, a + 0.05, a + 0.4, a + 0.55)); const o = V((dice(i, 1) - 0.5) * 0.5, 0, side * (0.14 + 0.14 * u)).applyMatrix4(small.matrix); s.position.set(o.x, LAKE + 0.03 + 0.2 * Math.sin(u * Math.PI), o.z) })
      wake.forEach((s, i) => { const a = 2 + i * 1.5, u = part(t, a, a + 1.6); second.getPointAt(ramp(Math.min(a, 11), 0.5, 11), p); s.visible = u > 0 && u < 1; s.scale.setScalar(0.5 + 1.6 * u); s.position.set(p.x, LAKE + 0.006, p.z) })
      // From the boats out there to the people on the landing.
      aim.position.set(lerp(1.3, 1.1, ramp(t, 9, 11.5)), 0.06, lerp(0.7, 2.25, ramp(t, 6, 11.5)))
      hosts.forEach(({ d: m, arm, other }, i) => { const o = P([-0.13, 0.13, -0.12, 0.14][i], [0.42, 0.42, 0.6, 0.62][i]), glad = hold(t, 16.3, 16.6, 18.6, 19), wave = i > 1 ? hold(t, 8, 8.4, 10.6, 11) : 0; show(m, seen > 0.02 ? 1 : 0, 0.5 * seen); m.position.copy(o); m.position.y += 0.06 * Math.abs(Math.sin(t * 8 + i)) * glad; m.rotation.y = Math.PI - 0.62; arm.rotation.set(-2.6 * glad - 2.4 * wave - (i === 1 ? 1.3 * hold(t, 13.8, 14.2, 16, 16.3) : 0), 0, 0.4 * Math.sin(t * 8) * wave); other.rotation.x = -2.6 * glad })
      show(letter, hold(t, 13.8, 14.2, 18.6, 19)); const show2 = P(-0.06, 0.29), high = ramp(t, 16.1, 16.5); letter.position.set(show2.x, show2.y + 0.1 + 0.33 * high, show2.z); letter.rotation.y = 0.85; show(name, ramp(t, 15.1, 15.8)); void ground
    },
    idle(t) { long.row(t * 1.6); small.row(t * 1.3 + 1); long.position.y = W + 0.006 * Math.sin(t * 1.4); small.position.y = W + 0.006 * Math.sin(t * 1.7 + 1) },
    focus: 0.11, look: aim, walk: [[0, 4, 27], [6.5, 14, 26], [11, 46, 22, 0.72]], photo: 7.4,
  })
}

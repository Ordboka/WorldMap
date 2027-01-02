// Two things of the county that go by themselves: goods wagons in Hallsberg, and an angel in Hällefors.
import * as T from 'three'
import { TAU, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import { doll, face, limb, show } from '../shared'
import { ground } from './ground'
import { V, type Cue, type Stage } from './sights'

export function works({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- Hallsberg: the small hill that sorts trains ----------
  {
    const s = spot('yard'), g = kit.live(root, s.x, s.y + 0.03, s.z), Z = [-0.62, -0.34, -0.06, 0.22], CREST = 0.3, RAIL = 0.026
    kit.disk(g, '#8f9a5a', 1.3, 0.06, 0, -0.054, 0, 1.24, 40); kit.box(g, '#a79c8e', 1.36, 0.012, 1.12, 0.42, 0, -0.2)
    // Every way begins at the front, goes round behind the hill and over it, and then each has a track of its own.
    const ways = Z.map((z) => { const c = new T.CatmullRomCurve3([[0.5, 0, 0.74], [-0.1, 0, 0.75], [-0.62, 0, 0.72], [-0.93, 0, 0.5], [-0.98, 0.01, 0.16], [-0.82, 0.05, -0.12], [-0.56, 0.2, -0.2], [-0.4, CREST, -0.2], [-0.24, 0.21, -0.2], [-0.05, 0.05, -0.2], [0.1, 0, lerp(-0.2, z, 0.35)], [0.3, 0, lerp(-0.2, z, 0.95)], [0.5, 0, z], [1.12, 0, z]].map(([x, y, q]) => V(x, y, q)), false, 'centripetal'); c.arcLengthDivisions = 500; return { c, long: c.getLength() } })
    const top = ways.map(({ c }) => { let best = 0; for (let i = 0; i <= 500; i++) if (c.getPointAt(i / 500).y > c.getPointAt(best).y) best = i / 500; return best }), TOP = top[1] * ways[1].long
    kit.cut(g, '#7f9a4a', [[-0.44, 0], [0.4, 0], [0.13, 0.17], [0.05, 0.268], [-0.04, 0.268], [-0.13, 0.19]], 0.3, -0.41, 0, -0.2); kit.cut(g, '#a79c8e', [[-0.43, 0.004], [0.39, 0.004], [0.13, 0.178], [0.05, 0.276], [-0.04, 0.276], [-0.13, 0.198]], 0.17, -0.41, 0, -0.2)
    ways.forEach(({ c, long }, k) => { const from = k ? 0.66 : 0, n = Math.round((long * (1 - from)) / 0.06), at = (i: number, side: number): P3 => { const u = from + (1 - from) * (i / n), p = c.getPointAt(u), d = c.getTangentAt(u); return [p.x - d.z * side, Math.max(0, p.y) + RAIL - 0.006, p.z + d.x * side] }; for (const side of [-0.03, 0.03]) kit.tube(g, '#c3c8ce', Array.from({ length: n + 1 }, (_, i) => at(i, side)), 0.006); for (let i = 0; i < n; i++) { const u = from + (1 - from) * ((i + 0.5) / n), p = c.getPointAt(u), d = c.getTangentAt(u); if (k && p.x < 0.12) continue; if (p.y < 0.02) kit.box(g, '#a79c8e', 0.085, 0.012, 0.17, p.x, 0.003, p.z).rotation.y = Math.atan2(-d.z, d.x); const b = kit.box(g, '#6b5444', 0.02, 0.008, 0.11, p.x, p.y + 0.012, p.z); b.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(d.y), 'YXZ') } })
    // The tower for whoever looks after it, lamps, buffers at the end, and the station house of 1886.
    kit.box(g, '#e9e4d8', 0.17, 0.5, 0.17, -0.12, 0, -0.78); kit.box(g, kit.window, 0.27, 0.1, 0.23, -0.12, 0.5, -0.78); kit.box(g, '#b8322c', 0.31, 0.03, 0.27, -0.12, 0.6, -0.78); kit.box(g, '#e9e4d8', 0.25, 0.03, 0.21, -0.12, 0.475, -0.78)
    for (const x of [0.36, 0.95]) { kit.rod(g, '#6f747c', [x, 0, -0.8], [x, 0.72, -0.8], 0.012); kit.box(g, kit.glow('#ffe9b0', '#eef1f2'), 0.16, 0.03, 0.05, x, 0.7, -0.78) }
    const brakes = Z.map((z) => { const q = kit.live(g, 0.32, 0, lerp(-0.2, z, 0.96)); for (const k of [-1, 1]) kit.box(q, '#f2c230', 0.11, 0.022, 0.012, 0, 0.012, k * 0.05); return q })

    // ---------- the wagons: one colour for each way to go ----------
    const KIND = ['#2f6fb5', '#d8402f', '#e6b32e', '#4f9a5c'], wagon = (k: number) => {
      const q = kit.live(g); kit.box(q, '#3a3a44', 0.19, 0.018, 0.09, 0, 0.03, 0); for (const x of [-0.06, 0.06]) for (const z of [-0.034, 0.034]) kit.disk(q, '#23222b', 0.018, 0.01, x, 0.018, z, 0.018, 10).rotation.x = Math.PI / 2
      if (k === 1) { const b = kit.disk(q, KIND[1], 0.046, 0.18, 0.09, 0.094, 0, 0.046, 14); b.rotation.z = Math.PI / 2; kit.disk(q, '#8f2a20', 0.016, 0.02, 0, 0.132, 0) } else if (k === 2) { for (const [y, z] of [[0.062, -0.026], [0.062, 0.026], [0.1, 0]] as const) { const b = kit.disk(q, '#e2a94e', 0.027, 0.175, 0.0875, y, z, 0.027, 9); b.rotation.z = Math.PI / 2 } for (const x of [-0.07, 0.07]) for (const z of [-0.048, 0.048]) kit.rod(q, '#3a3a44', [x, 0.04, z], [x, 0.13, z], 0.005) } else { kit.box(q, KIND[k], 0.18, 0.1, 0.088, 0, 0.046, 0); for (let i = 0; i < 6; i++) kit.box(q, k ? '#3f8049' : '#255a96', 0.008, 0.08, 0.094, -0.075 + i * 0.03, 0.056, 0) }
      return q
    }
    const ORDER = [0, 3, 1, 0, 2, 3, 2], GAP = 0.205, place: number[] = [], filled = [0, 0, 0, 0]; for (const k of ORDER) place.push(ways[k].long - 0.12 - GAP * filled[k]++)
    // The last one in the row is the man with the list, on a trolley. He has not noticed.
    const all = ORDER.map((k) => ({ k, q: wagon(k) })), cast = kit.live(g), trolley = kit.live(cast), man = doll(kit, trolley, '#f2742e', { trousers: '#2f3a55', hat: '#ffffff' }), arms = [-1, 1].map((k) => limb(kit, man, '#f2742e', k)); kit.box(trolley, '#c79b5e', 0.15, 0.018, 0.1, 0, 0.03, 0); for (const x of [-0.05, 0.05]) for (const z of [-0.034, 0.034]) kit.disk(trolley, '#23222b', 0.018, 0.01, x, 0.018, z, 0.018, 10).rotation.x = Math.PI / 2
    kit.box(man, '#e8f25a', 0.175, 0.03, 0.13, 0, 0.2, 0); const list = kit.live(arms[0], 0, -0.17, 0.02); kit.box(list, '#fffaf0', 0.1, 0.13, 0.012, 0, -0.03, 0.05); const cup = kit.live(arms[1], 0.0, -0.18, 0.03); kit.disk(cup, '#d8402f', 0.028, 0.06, 0, -0.02, 0.02, 0.032, 12); man.scale.setScalar(0.5); man.position.y = 0.045
    const loco = kit.live(g); kit.box(loco, '#e0672c', 0.24, 0.07, 0.1, 0, 0.035, 0); kit.box(loco, '#e0672c', 0.09, 0.075, 0.1, 0.03, 0.1, 0); kit.box(loco, kit.window, 0.094, 0.035, 0.104, 0.03, 0.13, 0); kit.box(loco, '#f3efe4', 0.11, 0.014, 0.11, 0.03, 0.175, 0); kit.box(loco, '#f3efe4', 0.244, 0.014, 0.104, 0, 0.06, 0); for (const x of [-0.07, 0.07]) for (const z of [-0.036, 0.036]) kit.disk(loco, '#23222b', 0.022, 0.012, x, 0.022, z, 0.022, 10).rotation.x = Math.PI / 2
    const p = V(0, 0, 0), d = V(0, 0, 0), put = (o: T.Object3D, k: number, far: number) => { const { c, long } = ways[k], u = Math.min(1, Math.max(0, far / long)); c.getPointAt(u, p); c.getTangentAt(Math.min(0.999, Math.max(0.001, u)), d); o.position.set(p.x, p.y + RAIL, p.z); o.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(d.y), 'YXZ') }
    const START = 1.7, EACH = 0.95, N = ORDER.length, over = (i: number) => START + EACH * i, SPEED = GAP / EACH, HIM = over(N), LAST = HIM + 1.7, OFF = 11.4, HOME = 14.6
    act('yard', g, {
      seconds: 15.4,
      cues: [
        [0.4, () => sound.tune('64:.5 69:1', { bpm: 170, voice: 'brass', vol: 0.07 })], [0.9, () => sound.glide(60, 90, { dur: 6, type: 'sawtooth', vol: 0.03 })],
        ...ORDER.flatMap((k, i): Cue[] => [[over(i), () => sound.glide(210, 120, { dur: 0.9, type: 'triangle', vol: 0.06 })], [over(i) + 0.75, () => { sound.hiss({ from: 3200, to: 2400, dur: 0.35, vol: 0.08 }); sparks.burst(V(s.x + 0.32, s.y + 0.03, s.z + lerp(-0.2, Z[k], 0.96)), { n: 7, colors: ['#ffe08a', '#ffffff'], up: 0.3, speed: 0.35, size: 0.025, life: 0.4 }) }], [over(i) + 1.6, () => sound.note([50, 57, 53, 55, 62, 60, 65][i], { voice: 'wood', dur: 0.14, vol: 0.2 })]]),
        [HIM + 0.1, () => sound.glide(420, 980, { dur: 0.7, vol: 0.08 })], [HIM + 0.75, () => sound.hiss({ from: 3200, to: 2400, dur: 0.4, vol: 0.09 })], [LAST, () => { sound.note(69, { voice: 'wood', dur: 0.14, vol: 0.22 }); sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.15 }) }], [OFF - 0.5, () => sound.tune('69:.5 64:.5 69:1', { bpm: 190, voice: 'brass', vol: 0.09 })],
      ],
      play(t) {
        // What stands there leaves. A new train comes round the bend, over the hill and apart again. And so does the one who was only checking it.
        const row = t > 0.75, push = SPEED * (t - START)
        all.forEach(({ q, k }, i) => {
          q.visible = true; let far = place[i], size = 1
          if (t > 0 && !row) { far = place[i] + 0.35 * ramp(t, 0.1, 0.7); size = 1 - ramp(t, 0.35, 0.7) }
          else if (row && t < over(i)) { far = TOP + push - i * GAP; size = ramp(t, 0.75, 1.15) }
          else if (row) { const f = part(t, over(i), over(i) + 1.6); far = lerp(TOP, place[i], f < 0.45 ? 1.35 * f * f / 0.45 + 0.35 * f * (1 - f / 0.45) : 0.6075 + (1 - 0.6075) * (1 - (1 - (f - 0.45) / 0.55) ** 1.9)); if (k === 2 && t > OFF) { const out = ramp(t, OFF, OFF + 1.8), back = ramp(t, HOME - 0.6, HOME + 0.3); far = place[i] + 0.5 * out * (1 - back); size = t < HOME - 0.7 ? 1 - ramp(out, 0.45 + 0.22 * (i === 4 ? 0 : 1), 0.75 + 0.22 * (i === 4 ? 0 : 1)) : back } }
          put(q, k, far); q.scale.setScalar(Math.max(0.001, size)); if (size < 0.02) q.visible = false
        })
        brakes.forEach((b, k) => { b.position.y = 0.012 * Math.max(0, ...ORDER.map((o, i) => (o === k ? hold(t, over(i) + 0.5, over(i) + 0.6, over(i) + 1, over(i) + 1.1) : 0)), k === 2 ? hold(t, HIM + 0.5, HIM + 0.6, HIM + 1, HIM + 1.1) : 0) })
        // The engine pushes from behind, and goes home the way it came.
        const l = t < 0.75 ? 0.28 : t < HIM + 0.25 ? TOP + push - (N + 1) * GAP - 0.02 : lerp(TOP + SPEED * (HIM + 0.25 - START) - (N + 1) * GAP - 0.02, 0.28, ramp(t, HIM + 1, HIM + 3.6)); put(loco, 0, t < 0.75 ? 0.28 : Math.max(0.0, l)); loco.scale.setScalar(Math.max(0.01, t > 0.75 && t < 1.6 ? ramp(t, 0.8, 1.2) : t > 0 && t < 0.75 ? 1 - ramp(t, 0.35, 0.7) : 1))
        cast.visible = row; const f = part(t, HIM, LAST), rest = ways[2].long - 0.12 - GAP * filled[2] + 0.015, gone = ramp(t, OFF, OFF + 1.8), slip = t > HIM
        put(trolley, 2, t < HIM ? TOP + push - N * GAP : lerp(TOP, rest, f < 0.45 ? 1.35 * f * f / 0.45 + 0.35 * f * (1 - f / 0.45) : 0.6075 + (1 - 0.6075) * (1 - (1 - (f - 0.45) / 0.55) ** 1.9)) + 0.5 * gone); trolley.scale.setScalar(Math.max(0.001, 1.25 * ramp(t, 0.75, 1.15) * (1 - ramp(gone, 0.85, 1)))); trolley.visible = gone < 0.99
        // He counts, he looks up, and he keeps hold of his coffee.
        const fright = hold(t, HIM - 0.05, HIM + 0.15, LAST, LAST + 0.4), wave = hold(t, OFF - 0.2, OFF + 0.1, OFF + 3, OFF + 4); man.rotation.set(-0.28 * hold(t, HIM, HIM + 0.2, HIM + 0.6, HIM + 0.9) + 0.35 * hold(t, HIM + 0.75, HIM + 0.9, HIM + 1.1, HIM + 1.5), slip ? lerp(Math.PI / 2, 0.15, ramp(t, LAST, LAST + 0.5)) : Math.PI / 2 - 0.5 * Math.sin(t * 1.6), 0); man.position.y = 0.045 + 0.05 * hop(t, LAST, LAST + 0.3)
        arms[0].rotation.set(-1.1 - 1.7 * fright, 0, -0.5 * fright); arms[1].rotation.set(-0.5 - 1.5 * fright - 1.5 * hold(t, LAST + 0.5, LAST + 0.8, LAST + 1.2, LAST + 1.4) - 2.2 * wave, 0, 0.35 * fright + 0.4 * Math.sin(t * 9) * wave)
      },
      focus: 0.094, look: [0.02, 0.34, 0.05], walk: [[0, 10, 34]], photo: 6.05,
    })
  }

  // ---------- Hällefors: the angel outside the kitchen window ----------
  {
    const s = spot('angel'), g = kit.live(root, s.x, s.y, s.z), W = 1.4, D = 0.34, FLOOR = 0.235, BACK = -0.5, FRONT = BACK + D / 2, bronze = '#4f7f6c', dark = '#3c6354', hedge = '#4f8a3f'
    kit.disk(g, '#86b552', 1.09, 0.02, 0, -0.012, 0, 1.08, 36); kit.box(g, '#dccca6', 0.2, 0.012, 1.1, 0, 0.002, 0.24); kit.box(g, '#dccca6', 1.5, 0.012, 0.13, 0, 0.001, 0.32); kit.disk(g, '#dccca6', 0.3, 0.012, 0, 0.003, 0.32, 0.3, 28)
    // Three floors of ordinary flats, with a balcony for everybody.
    kit.box(g, '#e9d7a8', W, FLOOR * 3 + 0.03, D, 0, 0, BACK); kit.box(g, '#8f867a', W + 0.02, 0.05, D + 0.02, 0, 0, BACK); kit.cut(g, '#8f4f3c', [[-D * 0.62, 0], [D * 0.62, 0], [0, 0.15]], W + 0.06, 0, FLOOR * 3 + 0.03, BACK).rotation.y = Math.PI / 2; for (const x of [-0.42, 0.3]) kit.box(g, '#b9654a', 0.07, 0.1, 0.07, x, FLOOR * 3 + 0.11, BACK)
    const BX = [-0.5, -0.17, 0.17, 0.5]
    for (let f = 0; f < 3; f++) for (const x of BX) { kit.box(g, '#f6f1e4', 0.1, 0.17, 0.012, x - 0.05, 0.045 + f * FLOOR, FRONT); kit.box(g, kit.window, 0.08, 0.15, 0.018, x - 0.05, 0.055 + f * FLOOR, FRONT); kit.box(g, '#f6f1e4', 0.09, 0.1, 0.012, x + 0.07, 0.1 + f * FLOOR, FRONT); kit.box(g, kit.window, 0.07, 0.08, 0.018, x + 0.07, 0.11 + f * FLOOR, FRONT) }
    for (let f = 1; f < 3; f++) for (const [i, x] of BX.entries()) { const y = 0.028 + f * FLOOR; kit.box(g, '#d6d0c2', 0.27, 0.02, 0.17, x, y - 0.02, FRONT + 0.085); kit.box(g, ['#c8553c', '#3f78b5', '#e2a93a', '#4f8a5a'][(i + f) % 4], 0.27, 0.07, 0.01, x, y, FRONT + 0.168); for (const k of [-1, 1]) kit.box(g, '#d6d0c2', 0.01, 0.07, 0.165, x + k * 0.132, y, FRONT + 0.085) }
    kit.box(g, '#5d7a4c', 0.08, 0.17, 0.02, 0, 0.0, FRONT + 0.004)
    // A French garden, as for a king: hedges as straight as a ruler, cones, and a round pool.
    for (const k of [-1, 1]) { for (const [x, z, w, q] of [[0.46, 0.14, 0.5, 0.05], [0.46, 0.5, 0.5, 0.05], [0.71, 0.32, 0.05, 0.23]] as const) if (x < 0.7 || k) kit.box(g, hedge, w, 0.07, q, k * x, 0, z); for (const [x, z] of [[0.2, 0.62], [0.2, 0.86], [0.46, 0.7]]) kit.cone(g, '#3f7a3a', 0.06, 0.21, k * x, 0, z, 12); for (let i = 0; i < 6; i++) kit.ball(g, ['#f2c230', '#e8433f', '#ffffff'][i % 3], 0.02, k * (0.36 + (i % 3) * 0.13), 0.02, 0.24 + 0.1 * Math.floor(i / 3), 0.02) }
    kit.disk(g, '#b5aea2', 0.2, 0.045, 0, 0, 0.32, 0.2, 30); kit.disk(g, kit.water('#4a9cc0', '#c4ecf4'), 0.175, 0.012, 0, 0.04, 0.32, 0.175, 30)
    // The angel, on a post so high that nobody can take the clarinet away from it.
    const POST = 0.86, post = kit.group(g, 0, 0, 0.32); kit.lathe(post, '#8d8579', [[0.05, 0], [0.035, 0.1], [0.022, 0.2], [0.018, POST], [0.034, POST + 0.01], [0, POST + 0.02]], 0, 0.03, 0, 12)
    const angel = kit.live(g, 0, POST + 0.045, 0.32); angel.scale.setScalar(1.3); const body = kit.live(angel), reed = kit.live(body, 0, 0.235, 0.05); kit.lathe(body, bronze, [[0.045, 0], [0.035, 0.05], [0.042, 0.1], [0.05, 0.17], [0.024, 0.215], [0, 0.22]], 0, 0, 0, 12); kit.ball(body, bronze, 0.041, 0, 0.25, 0.005); kit.ball(body, dark, 0.036, 0, 0.267, -0.012); for (const k of [-1, 1]) kit.rod(body, bronze, [k * 0.045, 0.185, 0.0], [k * 0.05, 0.14, 0.065], 0.012)
    kit.rod(reed, dark, [0, -0.002, 0], [0, -0.1, 0.115], 0.0085); kit.cone(reed, dark, 0.022, 0.035, 0, -0.118, 0.137, 10).rotation.x = -0.86; for (const k of [-1, 1]) kit.rod(body, bronze, [k * 0.05, 0.14, 0.065], [k * 0.008, 0.18 - (k > 0 ? 0.025 : 0), 0.1 + (k > 0 ? 0.03 : 0)], 0.01)
    const wings = [-1, 1].map((k) => { const w = kit.live(body, k * 0.02, 0.18, -0.03); kit.cut(w, bronze, [[0, -0.03], [k * 0.06, -0.09], [k * 0.13, -0.06], [k * 0.2, 0.08], [k * 0.17, 0.12], [k * 0.07, 0.07], [0, 0.04]] as [number, number][], 0.014); return w })
    // Beethoven, whom Milles liked best of all. He stands there with his back to the flats.
    const plinth = kit.group(g, 0.56, 0, 0.78); kit.box(plinth, '#a39b8f', 0.16, 0.26, 0.15); kit.box(plinth, '#b8b0a3', 0.19, 0.022, 0.18, 0, 0.255, 0)
    const bust = kit.live(g, 0.56, 0.277, 0.78); kit.ball(bust, bronze, 0.09, 0, 0.02, 0, 0.05, 0.055); kit.disk(bust, bronze, 0.03, 0.06, 0, 0.04, 0, 0.028, 10); kit.ball(bust, bronze, 0.056, 0, 0.135, 0.008, 0.064); kit.ball(bust, dark, 0.066, 0, 0.158, -0.017, 0.058); for (const [x, y, z] of [[-0.052, 0.14, 0], [0.052, 0.14, 0], [-0.04, 0.19, 0.01], [0.036, 0.195, 0.01], [0, 0.205, 0]]) kit.ball(bust, dark, 0.026, x, y, z); for (const k of [-1, 1]) kit.box(bust, dark, 0.026, 0.008, 0.01, k * 0.022, 0.146, 0.058).rotation.z = k * 0.35; kit.box(bust, dark, 0.026, 0.006, 0.01, 0, 0.108, 0.058)
    const cast = kit.live(g), beat = [-1, 1].map((k) => { const a = kit.live(cast, 0.56 + k * 0.075, 0.31, 0.8); kit.rod(a, bronze, [0, 0, 0], [k * 0.05, 0.07, 0.05], 0.014); kit.ball(a, bronze, 0.018, k * 0.052, 0.078, 0.053); if (k > 0) kit.rod(a, '#fffaf0', [k * 0.05, 0.075, 0.05], [k * 0.02, 0.19, 0.075], 0.0045); return a })
    // The neighbours: one with a broom, one with a pillow, and two who have found something to play on.
    const LOOK = [['#b8322c', '#6d4630'], ['#7a9ac0', '#d9b05a'], ['#e2a93a', '#2a1d1a'], ['#7d5a9a', '#b9b2a6']] as const, AT = [[1, 2], [2, 2], [0, 2], [3, 2]] as const, flats = LOOK.map(([coat, hair], i) => { const d = doll(kit, cast, coat, { hair, trousers: '#4a4650' }), arms = [-1, 1].map((k) => limb(kit, d, coat, k)); d.position.set(BX[AT[i][0]] + 0.01, 0.028 + AT[i][1] * FLOOR, FRONT + 0.09); return { d, arms } })
    const broom = kit.live(cast); kit.rod(broom, '#c79b5e', [0, 0, 0], [0, 0.3, 0], 0.008); kit.box(broom, '#d9b45c', 0.085, 0.06, 0.03, 0, 0.29, 0); const pillow = kit.live(flats[1].d, 0, 0.5, 0); kit.ball(pillow, '#ffffff', 0.17, 0, 0, 0, 0.075, 0.09); const horn = kit.live(flats[2].d, 0.02, 0.37, 0.1); kit.rod(horn, '#f2c230', [0, 0, 0], [0, -0.03, 0.2], 0.014); kit.cone(horn, '#f2c230', 0.07, 0.1, 0, -0.045, 0.31, 14).rotation.x = -1.45; const lids = [0, 1].map((i) => { const q = kit.live(flats[3].arms[i], 0, -0.19, 0.02); const b = kit.disk(q, '#c3c8ce', 0.075, 0.014, 0, 0, 0, 0.06, 18); b.rotation.z = Math.PI / 2; return q })
    const notes = Array.from({ length: 10 }, (_, i) => { const q = kit.live(cast), c = ['#2f3440', '#a4461a', '#2f6f9c'][i % 3]; kit.ball(q, c, 0.02, 0, 0, 0, 0.016, 0.012); kit.box(q, c, 0.006, 0.075, 0.006, 0.017, 0, 0); kit.box(q, c, 0.03, 0.012, 0.006, 0.03, 0.063, 0); return q })
    // His own tune, of course. A crotchet is Q long.
    const Q = 0.36, FIRST = 1.2, A = [76, 76, 77, 79, 79, 77, 76, 74, 72, 72, 74, 76, 76, 74, 74], B = [76, 76, 77, 79, 79, 77, 76, 74, 72, 72, 74, 76, 74, 72, 72], len = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 0.5, 2], bars = (row: number[], from: number, f: (n: number, q: number, i: number) => void): Cue[] => { let at = from; return row.map((n, i): Cue => { const c: Cue = [at, () => f(n, len[i] * Q, i)]; at += len[i] * Q; return c }) }, SECOND = FIRST + 16 * Q + 0.35, STOP = SECOND + 16 * Q
    act('angel', g, {
      seconds: STOP + 1.9,
      cues: [
        ...bars(A, FIRST, (n, q) => sound.note(n, { voice: 'wood', dur: q * 0.9, vol: 0.12 })), ...bars(B, SECOND, (n, q, i) => { sound.note(n, { voice: 'wood', dur: q * 0.9, vol: 0.12 }); sound.note(n - 12, { voice: 'brass', dur: q * 0.8, vol: 0.07 }); if (i % 2 === 0) sound.note([48, 55, 53, 50][(i / 2) % 4], { voice: 'organ', dur: q, vol: 0.06 }) }),
        ...[3.1, 3.45, 3.8].map((q): Cue => [q, () => sound.note(43, { voice: 'wood', dur: 0.08, vol: 0.28 })]), [5.2, () => sound.glide(300, 150, { dur: 0.4, vol: 0.06, type: 'triangle' })], [SECOND - 0.55, () => { sound.note(60, { voice: 'brass', dur: 0.25, vol: 0.09 }) }], ...[0, 4, 8, 12, 16].map((b): Cue => [SECOND + b * Q, () => sound.hiss({ from: 5200, to: 3600, dur: 0.3, vol: 0.1 })]),
        [STOP, () => { for (const n of [48, 60, 64, 67, 72]) sound.note(n, { voice: 'organ', dur: 1.1, vol: 0.05 }); sparks.burst(V(s.x, s.y + 1.25, s.z + 0.32), { n: 26, colors: ['#ffe08a', '#ffffff', '#4f7f6c'], up: 0.9, speed: 0.8 }) }],
      ],
      play(t) {
        // It plays, and somebody knocks. It goes on playing. By the second verse there is a band, and the only one who has not heard a thing conducts it.
        cast.visible = t > 0; const on = hold(t, FIRST - 0.1, FIRST, STOP, STOP + 0.2), band = hold(t, SECOND - 0.1, SECOND, STOP, STOP + 0.15), k = (t - (t < SECOND ? FIRST : SECOND)) / Q, bow = hold(t, STOP + 0.3, STOP + 0.6, STOP + 1.1, STOP + 1.5)
        pose(k * Math.PI, on, bow)
        notes.forEach((q, i) => { const f = ((t - FIRST) / 2.4 + i / notes.length) % 1, a = i * 2.4; q.visible = on > 0.5 && t - f * 2.4 > FIRST - 0.2; q.position.set(0.05 + Math.sin(a) * (0.08 + 0.42 * f) + 0.03 * Math.sin(t * 4 + i), POST + 0.2 + 0.4 * f, 0.5 + 0.12 * Math.cos(a)); q.scale.setScalar(Math.max(0.01, Math.min(1, f * 6, (1 - f) * 4))); q.rotation.z = 0.25 * Math.sin(t * 5 + i) })
        const [grump, tired, brass, pots] = flats, OUT = [2.2, 4.3, SECOND - 1.5, SECOND - 1.0]; flats.forEach(({ d }, i) => { show(d, hold(t, OUT[i], OUT[i] + 0.35, STOP + 1.2, STOP + 1.7), 0.54); d.rotation.set(0, 0, 0); d.position.y = 0.028 + AT[i][1] * FLOOR + 0.022 * Math.abs(Math.sin((k * Math.PI) / 2)) * band })
        // The broom first means what it says, and then it is a double bass.
        const knock = [3.1, 3.45, 3.8].reduce((m, q) => m + hop(t, q - 0.17, q + 0.17), 0), play = ramp(t, SECOND - 0.45, SECOND - 0.05); face(grump.d, lerp(-0.3, 0, play), 1); broom.visible = grump.d.visible; broom.scale.setScalar(Math.max(0.01, hold(t, OUT[0], OUT[0] + 0.35, STOP + 1.2, STOP + 1.7)))
        const gx = grump.d.position.x, gy = grump.d.position.y; broom.position.set(gx + lerp(0.09, 0.05, play), gy + lerp(0.15 + 0.05 * knock, 0.03, play), FRONT + lerp(0.2, 0.15, play)); broom.rotation.set(lerp(0.1, 0.12, play), 0, lerp(-0.12, 0.22, play)); grump.arms[0].rotation.set(lerp(-1.6 - 0.9 * knock, -1.5, play), 0, lerp(0.5, 0.35 * Math.sin(k * Math.PI) * band + 0.2, play)); grump.arms[1].rotation.set(lerp(-1.6 - 0.5 * knock, -2.2, play), 0, 0)
        const deaf = 1 - ramp(t, SECOND - 0.2, SECOND + 0.3); tired.arms.forEach((a, i) => a.rotation.set(-2.75 + (1 - deaf) * (0.5 * Math.sin(k * Math.PI + i)), 0, (i ? -1 : 1) * 0.28 * deaf + (i ? 1 : -1) * 0.3 * (1 - deaf))); show(pillow, hold(t, 4.5, 4.7, 90, 91)); pillow.position.y = lerp(0.76 + 0.02 * Math.sin(t * 20) * deaf, 0.5, deaf); pillow.rotation.z = 0.2 * Math.sin(k * Math.PI) * (1 - deaf)
        brass.arms.forEach((a, i) => a.rotation.set(-1.55 + (i ? 0.25 * Math.sin(k * Math.PI) * band : 0), 0, (i ? -1 : 1) * 0.35)); brass.d.rotation.x = -0.12 * band; const clash = 0.5 - 0.5 * Math.cos(((k % 4) / 4) * TAU); pots.arms.forEach((a, i) => a.rotation.set(-1.4, 0, (i ? 1 : -1) * lerp(-0.42, lerp(-0.42, 0.7, clash), band))); lids.forEach((q) => (q.visible = pots.d.visible))
        // And Beethoven, who by then had been deaf for years.
        const lead = hold(t, SECOND - 0.3, SECOND, STOP + 0.5, STOP + 0.9); beat.forEach((a, i) => { show(a, lead, 1.25); a.rotation.set(-0.5 * Math.sin(k * Math.PI + (i ? 0 : 0.6)) * band - 0.5 * hold(t, STOP, STOP + 0.15, STOP + 0.5, STOP + 0.8), 0, (i ? 1 : -1) * 0.35 * Math.sin((k * Math.PI) / 2) * band) }); bust.rotation.set(0.1 * Math.sin(k * Math.PI) * band + 0.3 * bow, 0.12 * Math.sin((k * Math.PI) / 2) * band, 0)
      },
      idle(t) { pose(t * 1.4, 0.5, 0) }, focus: 0.088, look: [0.06, 0.62, 0.1], walk: [[0, 0, 33]], photo: SECOND + 6.1 * Q,
    })
    function pose(a: number, on: number, bow: number) { body.rotation.set(0.05 * Math.sin(a) * on + 0.45 * bow, 0, 0.07 * Math.sin(a / 2) * on); reed.rotation.x = -0.1 * Math.sin(a) * on; wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.25 + 0.12 * Math.sin(a / 2) * on))) }
  }
}

// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, face, home, limb, show } from '../shared'
import { ground } from './ground'
import { GLASS, TOWER, cathedral, fine, glass, hats, leafy, thor } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

/** Turns somebody to face a direction and leans them. `rotateX` would add up from one picture to the next. */
export const stand = (o: T.Object3D, dx: number, dz: number, lean = 0, turn = 0) => o.rotation.set(lean, Math.atan2(dx, dz) + turn, 0, 'YXZ')

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- Kosta: glass until five, herring after ----------
  {
    const s = spot('glass'), g = kit.live(root, s.x, s.y, s.z), red = '#9b3a2c', brick = '#b0644a', FX = -0.12, FZ = -0.42
    kit.disk(g, '#8fc455', 1.28, 0.04, 0, -0.025, 0, 1.25, 36); kit.box(g, '#b9a58a', 1.9, 0.02, 1.0, 0, 0.005, -0.33)
    // The hall, open to the south so that everybody can see in.
    kit.box(g, red, 1.9, 0.72, 0.05, 0, 0.01, -0.83); for (const x of [-1, 1]) kit.cut(g, red, [[-0.4, 0], [0.12, 0], [0.12, 0.76], [-0.4, 0.7]], 0.05, x * 0.93, 0.01, -0.46).rotation.y = (-x * Math.PI) / 2
    for (let i = 0; i < 7; i++) { const x = -0.78 + i * 0.26; kit.box(g, '#f8f4ea', 0.18, 0.27, 0.02, x, 0.3, -0.8); kit.box(g, glass(kit, GLASS[i], 0.8), 0.14, 0.23, 0.03, x, 0.32, -0.8) }
    const roof = kit.group(g, 0, 0.72, -0.62); roof.rotation.x = 0.2; kit.box(roof, '#5b5560', 2.02, 0.04, 0.46); for (const x of [-0.94, 0.94]) kit.box(g, '#f8f4ea', 0.05, 0.72, 0.05, x, 0.01, -0.33)
    // The furnace, with a mouth to every side, and a chimney that you can see from the next parish.
    const oven = kit.group(g, FX, 0.02, FZ); kit.disk(oven, brick, 0.27, 0.3, 0, 0, 0, 0.25, 18); kit.ball(oven, brick, 0.25, 0, 0.3, 0, 0.13); kit.disk(oven, brick, 0.075, 1.25, 0, 0.36, -0.12, 0.05, 12); kit.disk(oven, '#e8e2d4', 0.056, 0.05, 0, 1.52, -0.12, 0.055, 12); kit.disk(oven, '#6a5a52', 0.29, 0.03, 0, 0.11, 0, 0.29, 18)
    const mouths = [-0.75, 0, 0.75].map((a) => { const m = kit.live(oven, Math.sin(a) * 0.255, 0.21, Math.cos(a) * 0.255); m.rotation.y = a; kit.disk(m, '#5a4038', 0.075, 0.02, 0, 0, -0.008, 0.075, 16).rotation.x = Math.PI / 2; kit.disk(m, kit.lit('#ff9a34'), 0.055, 0.03, 0, 0, -0.006, 0.055, 16).rotation.x = Math.PI / 2; kit.disk(m, kit.lit('#ffe9a0'), 0.03, 0.034, 0, 0, -0.006, 0.03, 12).rotation.x = Math.PI / 2; return m }); kit.halo(oven, '#ff9a34', 1.1, 0, 0.24, 0.34, { always: true, strength: 0.3 })
    // The long oven where new glass cools off slowly. It is just warm enough for a herring.
    const lehr = kit.group(g, -0.7, 0.02, -0.42); kit.box(lehr, brick, 0.32, 0.2, 0.5); kit.box(lehr, '#8f5040', 0.36, 0.03, 0.54, 0, 0.2, 0); kit.box(lehr, '#3a2a26', 0.2, 0.1, 0.02, 0, 0.06, 0.25); kit.box(lehr, kit.lit('#d9632a'), 0.16, 0.05, 0.03, 0, 0.065, 0.249)
    const shelf = kit.group(g, 0.62, 0.02, -0.5); for (const y of [0.13, 0.31, 0.49]) kit.box(shelf, '#c9a070', 0.5, 0.018, 0.13, 0, y, 0); for (const x of [-0.25, 0.25]) kit.box(shelf, '#a87a4c', 0.02, 0.6, 0.13, x, 0, 0)
    const forms: [number, number][][] = [[[0.02, 0], [0.045, 0.01], [0.055, 0.06], [0.02, 0.09], [0.026, 0.13]], [[0.02, 0], [0.03, 0.01], [0.065, 0.05], [0.075, 0.075]], [[0.035, 0], [0.04, 0.03], [0.03, 0.1], [0.04, 0.12]]]
    for (let i = 0; i < 12; i++) if (i !== 9) kit.lathe(shelf, glass(kit, GLASS[(i * 3 + 1) % 7], 0.85), forms[i % 3], -0.18 + (i % 4) * 0.12, [0.148, 0.328, 0.508][Math.floor(i / 4)], 0, 14)
    for (let i = 0; i < 34; i++) { const a = i * 2.4, d = 0.2 * Math.sqrt(i / 34); fine(kit.cone(g, glass(kit, GLASS[i % 7], 0.85), 0.042, 0.06 + 0.06 * dice(i, 3), 1.0 + Math.cos(a) * d * 0.7, 0.01 + 0.13 * (1 - d / 0.22), 0.12 + Math.sin(a) * d, 4)).rotation.set(dice(i, 4), i, dice(i, 5)) }
    leafy(kit, g, -1.08, -0.1, 0.5, 0, 1); leafy(kit, g, -1.02, -0.62, 0.62, 0, 4); leafy(kit, g, 1.06, -0.5, 0.56, 0, 2)

    const cast = kit.live(g), smiths = [0, 1].map((i) => {
      const coat = ['#e8e4d8', '#6f8fb0'][i], d = doll(kit, g, coat, { trousers: '#3b4252', hair: ['#8a5a34', '#d9b25a'][i] }), arms = [-1, 1].map((k) => limb(kit, d, coat, k)); d.scale.setScalar(0.72)
      const pipe = kit.live(g); kit.rod(pipe, '#8d949c', [0, 0, 0], [0, 0, 0.42], 0.011); kit.rod(pipe, '#5a4038', [0, 0, 0.02], [0, 0, 0.13], 0.015)
      const hot = kit.live(pipe, 0, 0, 0.44); kit.ball(hot, kit.lit('#ffb347'), 0.05); const cool = kit.live(pipe, 0, 0, 0.44); kit.ball(cool, glass(kit, GLASS[i ? 0 : 4], 0.8), 1); return { d, arms, pipe, hot, cool }
    })
    const bowl = kit.live(g); kit.lathe(bowl, glass(kit, GLASS[4], 0.88), [[0.03, 0], [0.05, 0.012], [0.1, 0.06], [0.125, 0.12], [0.115, 0.12], [0.085, 0.06], [0, 0.02]], 0, 0, 0, 20); const vase = kit.live(g); kit.lathe(vase, glass(kit, GLASS[0], 0.88), [[0.04, 0], [0.085, 0.03], [0.095, 0.09], [0.04, 0.15], [0.045, 0.2], [0.06, 0.22]], 0, 0, 0, 18)
    // Supper: a table, two benches, herring, and somebody with a story.
    const TZ = 0.42, table = kit.live(cast); kit.box(table, '#c9a070', 1.02, 0.022, 0.24, 0, 0.17, 0); for (const x of [-0.44, 0.44]) kit.box(table, '#a87a4c', 0.03, 0.17, 0.2, x, 0, 0); for (let i = 0; i < 6; i++) { const x = -0.42 + i * 0.168; for (const z of [-0.07, 0.07]) { kit.disk(table, '#fbf8ee', 0.034, 0.008, x, 0.192, z, 0.038, 12); kit.disk(table, glass(kit, GLASS[(i + (z > 0 ? 3 : 0)) % 7], 0.9), 0.012, 0.05, x + 0.055, 0.192, z, 0.017, 8) } }
    for (const z of [-0.23, 0.23]) { const b = kit.group(table, 0, 0, z); kit.box(b, '#b98a58', 1.0, 0.018, 0.09, 0, 0.09, 0); for (const x of [-0.42, 0.42]) kit.box(b, '#a87a4c', 0.03, 0.09, 0.07, x, 0, 0) }
    const tray = kit.live(cast); kit.box(tray, '#4c5058', 0.34, 0.012, 0.14); for (let i = 0; i < 5; i++) { const f = kit.ball(tray, '#c9d3da', 0.05, -0.12 + i * 0.06, 0.022, 0, 0.012, 0.018); f.rotation.y = Math.PI / 2 }
    const folk = Array.from({ length: 10 }, (_, i) => { const c = ['#c9503f', '#4a7aa8', '#e0b84c', '#5f8a5a', '#8a5fa8', '#d98a4a', '#3f6f86', '#b0506f', '#7a8a4a', '#c9b48a'][i], d = doll(kit, cast, c, { hair: ['#6d4630', '#e2c069', '#c9c5bd', '#23232b'][i % 4], ...(i % 3 === 1 ? { skirt: '#4a5a7a', scarf: '#f4efe3' } : {}) }); return { d, arm: limb(kit, d, c, 1), x: -0.42 + (i % 5) * 0.21, back: i < 5 } })
    const tramp = doll(kit, cast, '#7a6a4a', { hair: '#8a5a34', hat: '#4a4038', trousers: '#5a5348' }), wide = [-1, 1].map((k) => limb(kit, tramp, '#7a6a4a', k)); kit.ball(tramp, '#8a5a34', 0.06, 0, 0.385, 0.045, 0.05, 0.04)
    // The herring in the story. It gets bigger every time.
    const fish = kit.live(cast), scale = glass(kit, '#59c3e8', 0.86); kit.ball(fish, scale, 0.2, 0, 0, 0, 0.085, 0.05); const tail = kit.live(fish, -0.18, 0, 0); kit.cut(tail, glass(kit, GLASS[1], 0.88), [[0, 0], [-0.13, 0.1], [-0.09, 0], [-0.13, -0.1]], 0.02); kit.cut(fish, glass(kit, GLASS[1], 0.88), [[-0.08, 0.06], [0.06, 0.07], [-0.02, 0.14]], 0.015); for (const z of [-1, 1]) { kit.ball(fish, '#ffffff', 0.022, 0.13, 0.02, z * 0.034, 0.022, 0.012); kit.ball(fish, '#23232b', 0.01, 0.135, 0.02, z * 0.045) } for (let i = 0; i < 3; i++) kit.ring(fish, glass(kit, GLASS[2 + i], 0.9), 0.066 - i * 0.008, 0.007, 0.05 - i * 0.07, 0, 0).scale.set(1, 1, 1), (fish.children.at(-1)!.rotation.y = Math.PI / 2)
    const GROW = [9.0, 10.0, 11.0], BLOW = [2.1, 2.8, 3.5]
    act('glass', g, {
      seconds: 15,
      cues: [[1.1, () => sound.hiss({ from: 300, to: 900, dur: 0.7, vol: 0.12 })], ...BLOW.map((q, i): Cue => [q, () => { sound.hiss({ from: 500, to: 1200, dur: 0.5, vol: 0.1 }); sound.note([64, 69, 76][i], { voice: 'glass', dur: 1.2, vol: 0.12 }) }]), [4.7, () => sound.tune('81:.5 88:1', { bpm: 200, voice: 'glass', vol: 0.12 })], [5.6, () => { sound.note(74, { voice: 'bell', dur: 0.8, vol: 0.12 }); sound.note(74, { voice: 'bell', dur: 0.8, vol: 0.1, delay: 0.35 }) }], [6.5, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.2 })], [8.2, () => sound.hiss({ from: 2400, to: 1500, dur: 0.6, vol: 0.1 })], ...GROW.map((q, i): Cue => [q, () => { sound.note([57, 60, 64][i], { voice: 'brass', dur: 0.4, vol: 0.1 }); sound.note([69, 72, 76][i], { voice: 'glass', dur: 0.9, vol: 0.12, delay: 0.15 }) }]), [12, () => { sound.tune('76:.25 79:.25 76:.25 79:.25 76:.5', { bpm: 170, voice: 'wood', vol: 0.12 }); sparks.burst(V(s.x, s.y + 0.8, s.z + 0.2), { n: 26, colors: GLASS, up: 0.8, speed: 1 }) }]],
      play(t) {
        const off = ramp(t, 5.2, 5.9)
        smiths.forEach(({ d, arms, pipe, hot, cool }, i) => {
          // In the furnace, round to the front, and three deep breaths.
          const k = i ? 1 : -1, d0 = i * 0.18, turn = ramp(t, 1.35 + d0, 1.9 + d0) * (1 - ramp(t, 13.9, 14.7)), a = lerp(k * 2.55, k * 0.5, turn), away = hold(t, 5.3, 6, 13.2, 13.9), x = FX + k * (0.27 + 0.1 * turn + away * 0.32), z = lerp(0.12, 0.1, turn) - away * 0.12
          d.position.set(x, 0.02 + 0.02 * Math.abs(Math.sin(t * 12)) * hold(t, 5.3, 5.5, 5.8, 6), z); d.rotation.y = a; const free = hold(t, 5, 5.3, 13.5, 14)
          arms.forEach((m, j) => { m.rotation.set(lerp(-1.35 - 0.1 * j, 0, free), 0, lerp((j ? -1 : 1) * 0.35, 0, free)) })
          pipe.visible = free < 0.6; const lift = 0.02 + 0.29 * turn; pipe.position.set(x + Math.sin(a) * 0.07, 0.24 + lift * 0.2, z + Math.cos(a) * 0.07); pipe.rotation.set(lerp(-0.02, 0.22, turn) + 0, a, t * 3, 'YXZ')
          const r = BLOW.reduce((m, q) => m + 0.034 * ramp(t, q + d0, q + 0.5 + d0), 0.045), blue = ramp(t, 2.3 + d0, 3.4 + d0); hot.visible = blue < 0.98; hot.scale.setScalar(Math.max(0.01, (1 - blue) * (t < 1.2 ? 0.8 : 1.15 + (r - 0.045) * 8))); cool.visible = t > 2 && t < 5; cool.scale.set(r, r, r * 1.12); cool.position.z = 0.42 + r
        })
        const made = part(t, 4.6, 5), gone = part(t, 13.2, 13.8); for (const [o, x, i] of [[bowl, -0.12, 0], [vase, 0.12, 1]] as const) { o.visible = t > 4.6 && gone < 1; o.scale.setScalar(Math.max(0.01, pop(made) * (1 - smooth(gone)) * 1.1)); const c = ramp(t, 6.1, 6.7); o.position.set(lerp(FX + (i ? 0.52 : -0.52), x, c), lerp(0.3, 0.215, c) + 0.2 * hop(c, 0, 1), lerp(0.3, TZ, c)) }
        cast.visible = t > 0; const set = hold(t, 5.6, 6.4, 13.4, 14.2); show(table, set); table.position.set(0, 0.02 + 0.03 * boing(t, 6.35, 24, 7), lerp(1.0, TZ, ramp(t, 5.6, 6.4)))
        const come = 6.3; folk.forEach(({ d, arm, x, back }, i) => { const side = x < -0.01 ? -1 : 1, rank = Math.round(Math.abs(x) / 0.21) - (side < 0 ? 1 : 0), q = come + 0.24 * rank + (back ? 0 : 0.1), p = 12.95 + 0.22 * (2 - rank), k = ramp(t, q, q + 0.8) * (1 - ramp(t, p, p + 0.8)); show(d, Math.min(1, k * 3), 0.6); d.position.set(lerp(side * 1.12, x, k), 0.02 + 0.03 * Math.abs(Math.sin(t * 11 + i)) * (k < 1 ? 1 : 0) + 0.05 * ramp(k, 0.85, 1) + 0.05 * Math.abs(Math.sin(t * 9 + i)) * hold(t, 12, 12.1, 12.7, 12.9), TZ + (back ? -0.23 : 0.23)); stand(d, k < 1 ? -side * (t > 12 ? -1 : 1) : 0.62 - x, k < 1 ? 0.1 : back ? 0.5 : -0.5, -0.28 * GROW.reduce((m, g0) => m + hold(t, g0 + 0.1, g0 + 0.3, g0 + 0.6, g0 + 0.85), 0)); arm.rotation.x = -1.1 - 0.4 * Math.sin(t * 7 + i) * hold(t, 8.2, 8.3, 9, 9.1) - 1.1 * hold(t, 12, 12.2, 12.7, 13) })
        { const k = ramp(t, 7.0, 8.2); show(tray, hold(t, 6.9, 7.1, 13, 13.5)); tray.position.set(lerp(-0.7, 0, k), lerp(0.1, 0.205, k) + 0.24 * hop(k, 0, 1), lerp(-0.12, TZ, k)) }
        const n = GROW.reduce((m, q) => m + ramp(t, q, q + 0.35), 0), k = hold(t, 6.6, 7.3, 13, 13.8); show(tramp, k, 0.68); tramp.position.set(lerp(1.15, 0.72, k), 0.02 + 0.1 * GROW.reduce((m, q) => m + hop(t, q, q + 0.3), 0), TZ + 0.0); face(tramp, -0.7, 0.7); wide.forEach((m, i) => { m.rotation.set(-1.3 - 0.35 * n, 0, (i ? 1 : -1) * (0.05 + 0.42 * n) * hold(t, 8.6, 9, 12.2, 12.6)) })
        const f = t < 12.1 ? 0.3 * ramp(t, 8.6, 8.9) + 0.62 * n : 0; show(fish, f, 1); fish.position.set(0.02 + 0.05 * Math.sin(t * 2), 0.62 + 0.13 * n + 0.03 * Math.sin(t * 3), 0.16); fish.rotation.y = 0.18 * Math.sin(t * 2.4); tail.rotation.y = 0.5 * Math.sin(t * 9); void off
      },
      idle(t) { mouths.forEach((m, i) => { m.scale.setScalar(1 + 0.06 * Math.sin(t * 5 + i * 2)) }) }, focus: 0.108, look: [0, 0.6, 0.12], walk: [[0, 0, 26]], photo: 11.6,
    })
  }

  // ---------- Thor goes up one step and comes down again ----------
  {
    const s = spot('thor'), g = kit.live(root, s.x, s.y, s.z), A = 0.95, inner = kit.group(g), UP = 0.2, LOW = 0.035, stone = '#b3aea2', C = 0.43, W = 0.13, R = 0.43, PX = 0.86
    // The lock runs north, as in Åby. What is local +x here is up the lake.
    inner.rotation.y = A; kit.disk(g, '#86bd50', 1.34, 0.04, 0, -0.03, 0, 1.31, 36)
    const water = kit.water('#2f6f8f', '#9fd2da'), high = kit.group(inner, PX, 0, 0)
    kit.disk(high, '#7fb84c', 0.72, UP + 0.03, 0, 0, 0, 0.52, 28); kit.disk(high, '#cdbf98', 0.47, 0.012, 0, UP + 0.025, 0, 0.46, 28); kit.disk(high, water, R, 0.016, 0, UP + 0.027, 0, R, 28)
    kit.disk(inner, '#cdbf98', R + 0.045, 0.012, -PX, 0.012, 0, R + 0.03, 28); kit.disk(inner, water, R, 0.018, -PX, 0.014, 0, R, 28); kit.box(inner, water, 0.36, 0.018, 0.24, -PX - 0.33 - 0.17, 0.014, 0); kit.box(high, water, 0.34, 0.016, 0.22, 0.4, UP + 0.027, 0); for (const v of [-1, 1]) kit.box(inner, '#cdbf98', 0.24, 0.012, 0.03, -PX - 0.33 - 0.22, 0.012, v * 0.13); kit.box(inner, water, 0.24, 0.018, W * 2, -C - 0.06, 0.014, 0); kit.box(inner, water, 0.2, 0.016, W * 2, C + 0.03, UP + 0.027, 0)
    for (const v of [-1, 1]) { kit.box(inner, stone, 2 * C + 0.16, UP + 0.07, 0.09, 0, 0, v * (W + 0.045)); kit.box(inner, '#cfcabc', 2 * C + 0.18, 0.015, 0.11, 0, UP + 0.07, v * (W + 0.045)); for (let i = 0; i < 7; i++) kit.box(inner, '#97928a', 0.008, UP + 0.06, 0.092, -C + 0.06 + i * 0.125, 0, v * (W + 0.045)); kit.ball(inner, '#86bd50', 0.52, 0, 0, v * (W + 0.16), UP + 0.075, 0.27) }
    for (const v of [-1, 1]) { kit.box(inner, stone, 0.3, UP + 0.07, 0.17, -C - 0.22, 0, v * (W + 0.085)); kit.box(inner, '#cfcabc', 0.31, 0.015, 0.19, -C - 0.22, UP + 0.07, v * (W + 0.085)) } { const b = kit.group(inner, 0.1, 0, -0.46); b.rotation.y = -A; kit.box(b, stone, 0.25, UP + 0.045, 0.31) } home(kit, inner, 'falu', 0.1, -0.46, { w: 0.24, d: 0.3, h: 0.17, y: UP + 0.04, turn: -A, i: 1 }); for (let i = 0; i < 9; i++) { const a = i * 0.68 + 0.4; kit.rod(inner, '#6f9a3f', [-PX + Math.cos(a) * 0.44, 0.02, Math.sin(a) * 0.44], [-PX + Math.cos(a) * 0.45, 0.13 + 0.03 * (i % 3), Math.sin(a) * 0.45], 0.007) }
    for (const [x, z, i] of [[0.95, -0.56, 1], [0.55, -0.62, 2], [-0.5, -0.72, 3], [-0.95, -0.6, 5]]) leafy(kit, inner, x, z, 0.5, 0.02, i)
    const chamber = kit.live(inner); kit.box(chamber, water, 2 * C, 0.02, W * 2)
    // Two pairs of gates with long beams, which people push.
    const gates = [-C, C].map((x, n) => [-1, 1].map((v) => { const h = kit.live(inner, x, 0, v * W), high2 = n ? UP + 0.07 : UP + 0.07; kit.box(h, '#6b4a35', 0.025, high2, W, 0, 0.0, (-v * W) / 2); kit.box(h, '#f4efe2', 0.03, 0.03, W + 0.24, 0, UP + 0.085, v * 0.06); return { h, v } }))
    const boat = thor(kit, inner), crowd = Array.from({ length: 6 }, (_, i) => { const c = ['#c9503f', '#e0b84c', '#3f78b5', '#f4efe3', '#5f8a5a', '#8a5fa8'][i], d = doll(kit, boat, c, { hair: ['#6d4630', '#e2c069', '#c9c5bd'][i % 3] }); d.scale.setScalar(0.24); d.position.set(-0.24 + Math.floor(i / 2) * 0.085, 0.085, (i % 2 ? 1 : -1) * 0.052); d.rotation.y = i % 2 ? 0 : Math.PI; const m = limb(kit, d, c, 1); return m }), captain = doll(kit, boat, '#26304a', { hat: '#ffffff' }); captain.scale.setScalar(0.25); captain.position.set(0.21, 0.085, 0); captain.rotation.y = Math.PI / 2
    const stoker = doll(kit, boat, '#4a5a7a', { hair: '#8a5a34' }), chuck = limb(kit, stoker, '#4a5a7a', 1); stoker.scale.setScalar(0.25); stoker.position.set(-0.075, 0.085, 0.0); stoker.rotation.y = Math.PI / 2
    const puffs = Array.from({ length: 7 }, () => { const q = kit.live(inner); fine(kit.ball(q, '#f7f5ef', 0.06, 0, 0, 0, 0.05)); return q }), keepers = [-1, 1].map((v) => { const d = doll(kit, inner, v > 0 ? '#e0803a' : '#3f8a86', { hair: '#6d4630', hat: v > 0 ? '#d9c48a' : undefined }), arms = [-1, 1].map((k) => limb(kit, d, v > 0 ? '#e0803a' : '#3f8a86', k)); d.scale.setScalar(0.5); return { d, arms, v } })
    // In, up, round the pool, in again, down, and round the other one.
    const loop = (k: number, end: 1 | -1) => { const a = k * TAU, r = 0.235; return { x: end * (PX + 0.02) - end * r * Math.cos(a) + 0, z: end * -r * Math.sin(a), a } }
    const REST = -PX + 0.02, OPEN: [number, number, number, number][][] = [[[-1, 0, 2.4, 2.9], [13.0, 13.5, 19, 20]], [[4.6, 5.1, 10.9, 11.4]]], open = (n: number, t: number) => OPEN[n].reduce((m, [a, b, c, d]) => m + hold(t, a, b, c, d), 0), level = (t: number) => ramp(t, 2.9, 4.6) * (1 - ramp(t, 11.4, 13.0))
    const where = (t: number) => {
      if (t < 5.1) return { x: lerp(REST, 0, ramp(t, 0.8, 2.4)), z: 0, a: 0 }
      if (t < 6.3) return { x: lerp(0, PX - 0.215, part(t, 5.1, 6.3) ** 1.4), z: 0, a: 0 }
      if (t < 9.5) { const k = part(t, 6.3, 9.5), a = -Math.PI / 2 + k * TAU * 0.985; void a; const u = smooth(k) * Math.PI * 1.0, r = 0.2; return { x: PX - 0.215 + 2 * r * Math.sin(Math.min(u, Math.PI)) * 0.72, z: r * 0.9 * Math.sin(u * 2) * -0.5, a: u } }
      if (t < 10.9) return { x: lerp(PX - 0.215, 0, ramp(t, 9.5, 10.9)), z: 0, a: Math.PI }
      if (t < 13.5) return { x: 0, z: 0, a: Math.PI }
      if (t < 14.7) return { x: lerp(0, -PX + 0.215, part(t, 13.5, 14.7) ** 1.4), z: 0, a: Math.PI }
      if (t < 17.4) { const u = smooth(part(t, 14.7, 17.4)) * Math.PI, r = 0.2; return { x: -PX + 0.215 - 2 * r * Math.sin(u) * 0.72, z: r * 0.45 * Math.sin(u * 2), a: Math.PI + u } }
      return { x: lerp(-PX + 0.215, REST, ramp(t, 17.4, 18.3)), z: 0, a: TAU }
    }
    void loop
    act('thor', g, {
      seconds: 18.6,
      cues: [[0.5, () => { sound.note(67, { voice: 'brass', dur: 0.6, vol: 0.1 }); sound.note(71, { voice: 'brass', dur: 0.6, vol: 0.08 }) }], ...Array.from({ length: 30 }, (_, i): Cue => [0.9 + i * 0.58, () => sound.hiss({ from: 320, to: 180, dur: 0.16, vol: 0.05 })]), [2.5, () => sound.note(40, { voice: 'wood', dur: 0.4, vol: 0.2 })], [3, () => sound.hiss({ from: 500, to: 1500, dur: 1.6, vol: 0.14 })], [4.7, () => sound.note(43, { voice: 'wood', dur: 0.4, vol: 0.2 })], [7, () => sound.tune('67:.5 71:.5 74:1', { bpm: 200, voice: 'brass', vol: 0.09 })], [11, () => sound.note(40, { voice: 'wood', dur: 0.4, vol: 0.2 })], [11.5, () => sound.hiss({ from: 1500, to: 400, dur: 1.6, vol: 0.14 })], [13.1, () => sound.note(43, { voice: 'wood', dur: 0.4, vol: 0.2 })]],
      play(t) {
        const p = where(t), l = level(t), y = lerp(LOW, UP + 0.045, p.x > C ? 1 : p.x < -C ? 0 : l); boat.position.set(p.x, y + 0.004 * Math.sin(t * 3), p.z); boat.rotation.y = p.a; chamber.position.y = lerp(0.012, UP + 0.022, l)
        gates.forEach((pair, n) => pair.forEach(({ h, v }) => { h.rotation.y = v * (n ? 1 : 1) * 1.45 * open(n, t) * -1 }))
        puffs.forEach((q, i) => { const born = Math.floor(t * 1.75 - i / 7) + i / 7, start2 = born / 1.75 + 0, age = t - start2, o = where(Math.max(0, start2)), f = age / 0.571 / 1; const k = ((t * 0.6 + i / 7) % 1), b = where(Math.max(0, t - k / 0.6)); void o; void f; void age; q.visible = t > 0.5 && t < 18 && t - k / 0.6 > 0.4; const yb = lerp(LOW, UP + 0.045, b.x > C ? 1 : b.x < -C ? 0 : level(Math.max(0, t - k / 0.6))); q.position.set(b.x + Math.cos(b.a) * 0.03 - 0.12 * k, yb + 0.37 + 0.42 * k, b.z - Math.sin(b.a) * 0.03); q.scale.setScalar(Math.max(0.01, Math.min(1, k * 6) * (0.45 + 0.9 * k) * Math.min(1, 3 * (1 - k)))) })
        crowd.forEach((m, i) => { m.rotation.set(-2.7 * hold(t, 6.6 + i * 0.1, 7 + i * 0.1, 8.8, 9.2), 0, 0.4 * Math.sin(t * 9 + i)) }); chuck.rotation.x = -1.2 - 0.9 * Math.sin(t * 5) * hold(t, 0.6, 0.8, 17, 17.6)
        keepers.forEach(({ d, arms, v }) => { const n = t < 3.6 || t > 12.2 ? ramp(t, 3.4, 4.2) * (1 - ramp(t, 11.6, 12.4)) : ramp(t, 3.4, 4.2) * (1 - ramp(t, 11.6, 12.4)), at = lerp(-C, C, n), o = open(n > 0.5 ? 1 : 0, t); d.position.set(at - (n > 0 && n < 1 ? 0 : 0.04 + 0.2 * Math.sin(o * 1.45)), UP + 0.085 + 0.02 * Math.abs(Math.sin(t * 13)) * (n > 0 && n < 1 ? 1 : 0), v * (W + 0.06 + 0.15 * Math.cos(o * 1.45) * (n > 0 && n < 1 ? 0.6 : 1))); face(d, n > 0 && n < 1 ? (t < 8 ? 1 : -1) : 1, 0); arms.forEach((m) => { m.rotation.x = n > 0 && n < 1 ? 0.5 * Math.sin(t * 13) : -1.35 }) })
      },
      focus: 0.09, look: [0.05, 0.36, 0.1], walk: [[0, 32, 40]], photo: 8.6,
    })
  }

  // ---------- Växjö Cathedral: four hats in fifteen seconds ----------
  {
    const s = spot('vaxjo'), g = kit.live(root, s.x, s.y, s.z), base = kit.group(g, 0.12, 0.02, -0.14); cathedral(kit, base); const { spires, one, cap, steps, courses } = hats(kit, base), TX = TOWER.x, TY = TOWER.h
    kit.disk(g, '#8fc455', 1.04, 0.04, 0, -0.025, 0, 1.01, 34); kit.box(g, '#cfc3ac', 0.5, 0.012, 0.3, -0.72, 0.012, -0.12); for (const [x, z, i] of [[0.75, 0.46, 1], [0.3, 0.72, 4], [0.86, -0.5, 2], [0.4, -0.8, 3]]) leafy(kit, g, x, z, 0.46, 0, i)
    // A crane, as builders had them long before engines.
    const crane = kit.live(base, TX + 0.12, 0, -0.62), jib = kit.live(crane, 0, 2.02, 0), rope = kit.live(jib, 0, 0, 0); kit.rod(crane, '#a87a4c', [0, 0, 0], [0, 2.1, 0], 0.028); for (const a of [0.5, 2.6, 4.7]) kit.rod(crane, '#8a6240', [Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17], [0, 0.42, 0], 0.016); kit.rod(jib, '#a87a4c', [0, 0, -0.14], [0, 0.02, 0.64], 0.022); kit.rod(jib, '#8a6240', [0, -0.3, 0], [0, 0, 0.4], 0.013); kit.box(jib, '#7a6a5a', 0.1, 0.1, 0.1, 0, -0.06, -0.14)
    kit.rod(rope, '#4a4038', [0, 0, 0.62], [0, -1, 0.62], 0.007)
    const cloud = kit.live(g), dark = kit.live(cloud); for (const [u, v, r] of [[0, 0, 0.3], [0.3, -0.04, 0.22], [-0.32, -0.03, 0.23], [0.1, 0.14, 0.22], [-0.14, 0.12, 0.2]]) fine(kit.ball(dark, '#5b6478', r, u, v, 0, r * 0.62, r * 0.8))
    const bolt = kit.live(g); const zig = [[0, 0.62], [0.09, 0.4], [0.02, 0.38], [0.1, 0.16], [0.03, 0.15], [0.07, 0]]; zig.slice(1).forEach(([x, y], i) => kit.rod(bolt, kit.lit('#fff6b0'), [zig[i][0], zig[i][1], 0], [x, y, 0], 0.016))
    const flames = Array.from({ length: 9 }, (_, i) => { const f = kit.live(base, TX + (dice(i, 1) - 0.5) * 0.22, TY, (i / 8 - 0.5) * 0.5); fine(kit.cone(f, kit.lit('#ff8a2a'), 0.06, 0.26, 0, 0, 0, 6)); fine(kit.cone(f, kit.lit('#ffe08a'), 0.03, 0.15, 0, 0, 0.012, 6)); return f }), smoke = Array.from({ length: 6 }, () => { const q = kit.live(base); fine(kit.ball(q, '#8b8a8e', 0.09, 0, 0, 0, 0.075)); return q })
    // Fashion follows the church. The years are held up by a boy.
    const model = doll(kit, g, '#7a4a8a', { skirt: '#7a4a8a', hair: '#e2c069' }), priest = doll(kit, g, '#2f2f38', { skirt: '#2f2f38', hair: '#c9c5bd' }), boy = doll(kit, g, '#c9803a', { hair: '#6d4630' }), hold2 = [-1, 1].map((k) => limb(kit, boy, '#c9803a', k)), clap = [-1, 1].map((k) => limb(kit, model, '#7a4a8a', k)), hatsOn = [model, priest].flatMap((d) => [
      () => { const h = kit.live(d, 0, 0.51, -0.01); for (const k of [-1, 1]) kit.cone(h, '#74ac9a', 0.05, 0.3, k * 0.055, 0, 0, 8); kit.disk(h, '#74ac9a', 0.115, 0.025, 0, -0.01, 0); return h },
      () => { const h = kit.live(d, 0, 0.5, -0.01); kit.disk(h, '#4d5458', 0.15, 0.022); kit.ball(h, '#4d5458', 0.095, 0, 0.03, 0, 0.09); kit.ball(h, '#f0c33a', 0.025, 0, 0.13, 0); return h },
      () => { const h = kit.live(d, 0, 0.5, -0.01); for (let i = 0; i < 3; i++) kit.box(h, i % 2 ? '#ecd9c2' : '#c4573b', 0.24 - i * 0.075, 0.07, 0.16 - i * 0.045, 0, i * 0.07, 0); return h },
    ].map((f, i) => ({ h: f(), i })))
    const cards = ['1740', '1760', '1852', '1960'].map((y) => { const c = kit.live(boy, 0, 0.62, 0.05); kit.box(c, '#7a5236', 0.62, 0.27, 0.02, 0, -0.135, -0.014); kit.sign(c, y, 0.22); c.scale.setScalar(1.05); return c })
    const windows = GLASS.map((c, i) => { const q = kit.live(g, -0.02 + i * 0.13, 0.024, 0.34 + 0.05 * (i % 2)); const m = kit.disk(q, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75, depthWrite: false }), 0.085, 0.004, 0, 0, 0, 0.085, 16); m.scale.z = 1.5; return fine(q) })
    const YARD = V(-0.14, 0.03, -0.62), FACE = -0.98
    /** Lifts something off the ground beside the church, swings it over the tower, and puts it down. */
    const lift = (t: number, a: number) => ({ up: ramp(t, a, a + 0.8), over: ramp(t, a + 0.7, a + 1.4), down: ramp(t, a + 1.35, a + 1.9) })
    const B = 4.0, S2 = 7.0, D = 10.0
    act('vaxjo', g, {
      seconds: 15.5,
      cues: [[0.9, () => sound.hiss({ from: 90, to: 160, dur: 1.2, vol: 0.2 })], [2.0, () => { sound.hiss({ from: 6000, to: 200, dur: 0.7, vol: 0.32 }); sound.note(26, { voice: 'wood', dur: 1, vol: 0.3 }) }], [2.3, () => sound.hiss({ from: 900, to: 500, dur: 1.2, vol: 0.12 })], ...[B, D].map((q): Cue => [q, () => sound.glide(180, 320, { dur: 1.2, vol: 0.05 })]), ...[B + 1.9, D + 1.9].map((q): Cue => [q, () => { sound.note(45, { voice: 'wood', dur: 0.3, vol: 0.25 }); sparks.burst(V(s.x + 0.12 + TX, s.y + TY, s.z - 0.14), { n: 12, colors: ['#e8dcc4', '#cfc3ac'], up: 0.4, speed: 0.7 }) }]), ...[0, 1, 2, 3].map((i): Cue => [S2 + i * 0.42, () => sound.note(52 + i * 3, { voice: 'wood', dur: 0.12, vol: 0.2 })]), ...[12.4, 12.9, 13.4].map((q, i): Cue => [q, () => { sound.note([55, 59, 62][i], { voice: 'bell', dur: 1.6, vol: 0.16 }) }]), [12.6, () => sound.tune('74:.5 78:.5 81:.5 86:1', { bpm: 210, voice: 'glass', vol: 0.09 })]],
      play(t) {
        const c = hold(t, 0.5, 1.7, 2.5, 3.4); show(cloud, c); cloud.position.set(lerp(-1.3, 0.12 + TX, ramp(t, 0.5, 1.7)) + 1.1 * ramp(t, 2.5, 3.4), 2.55, -0.14); bolt.visible = (t > 2 && t < 2.12) || (t > 2.2 && t < 2.32); bolt.position.set(0.12 + TX - 0.06, TY + 0.95, -0.3)
        const burn = hold(t, 2.05, 2.5, 3.3, 3.8); flames.forEach((f, i) => { show(f, burn * (0.75 + 0.35 * Math.sin(t * 17 + i * 2)), 1.25) }); smoke.forEach((q, i) => { const k = (t * 0.7 + i / 6) % 1; q.visible = burn > 0.1; q.position.set(TX + 0.2 * k, TY + 0.25 + 0.75 * k, (dice(i, 2) - 0.5) * 0.4); q.scale.setScalar(Math.max(0.01, burn * (0.5 + k) * Math.min(1, 3 * (1 - k)))) })
        // The old spires sink into the fire. New ones come up on the rope, once the steps are out of fashion.
        const old = ramp(t, 2.4, 3.3), a = lift(t, D), b = lift(t, B), swing = t < 9 ? b : a, busy = (t > B - 0.1 && t < B + 2.2) || (t > D - 0.1 && t < D + 2.2), reach = Math.hypot(TX - crane.position.x, 0 - crane.position.z), from = Math.atan2(YARD.x - crane.position.x, YARD.z - crane.position.z) + Math.PI * 0.72, to = Math.atan2(TX - crane.position.x, -crane.position.z), ang = lerp(from, to, swing.over * (1 - ramp(t, t < 9 ? B + 2 : D + 2, t < 9 ? B + 2.6 : D + 2.6)))
        const carry = (o: T.Object3D, k: typeof a) => { const h = k.up < 1 && k.over < 0.05 ? k.up * (TY + 0.12) : lerp(TY + 0.12, TY, k.down); o.position.set(crane.position.x + Math.sin(ang) * lerp(0.62, reach, k.over), h + 0.02 * (1 - k.up), crane.position.z + Math.cos(ang) * lerp(0.62, reach, k.over)) }
        cap.visible = t > B && t < S2 + 1.6; if (cap.visible) { if (t < B + 1.95) carry(cap, b); else cap.position.set(TX, TY - 0.5 * ramp(t, S2 - 0.1, S2 + 1.3), 0); cap.scale.setScalar(t < S2 - 0.1 ? 1 : Math.max(0.01, 1 - 0.75 * ramp(t, S2, S2 + 1.4))) } else { cap.position.set(TX, TY, 0); cap.scale.setScalar(1) }
        steps.visible = t > S2 && t < D + 2; steps.position.set(TX, TY, 0); courses.forEach((q, i) => { const k = pop(part(t, S2 + i * 0.42, S2 + i * 0.42 + 0.35)) * (1 - ramp(t, D + 0.5 - i * 0.12, D + 1.1 - i * 0.12)); q.visible = k > 0.01; q.scale.set(1, Math.max(0.01, k), 1) })
        const fresh = t > D; spires.visible = t < 3.3 || fresh; if (!fresh) { spires.position.set(TX, TY - 0.55 * old, 0); one.forEach((o, i) => { o.scale.setScalar(Math.max(0.01, 1 - 0.8 * old)); o.rotation.set((i ? 1 : -1) * 0.5 * old, 0, 0.25 * old) }) } else { one.forEach((o) => { o.scale.setScalar(1); o.rotation.set(0, 0, 0) }); if (t < D + 1.95) carry(spires, a); else spires.position.set(TX, TY, 0) }
        const cr = hold(t, 3.3, 3.9, 12.3, 13); show(crane, cr); crane.scale.set(cr || 0.01, cr || 0.01, cr || 0.01); jib.rotation.y = ang; const load = t < 9 ? cap : spires, hang = busy ? Math.max(0.1, 2.02 - load.position.y - (t < 9 ? 0.5 : 0.35)) : 0.5; rope.children[0].scale.y = hang; rope.position.z = lerp(0, reach - 0.62, busy ? swing.over : 0)
        const now = t < 2.6 ? 0 : t < B + 1.9 ? -1 : t < S2 + 1.6 ? 1 : t < D + 1.9 ? 2 : 0; hatsOn.forEach(({ h, i }) => { h.visible = i === now; h.scale.setScalar(i === now ? 1 + 0.25 * boing(t, [D + 1.9, B + 1.9, S2 + 1.6][i], 18, 5) : 1) })
        const year = t < B ? 0 : t < S2 ? 1 : t < D ? 2 : 3; cards.forEach((k, i) => { k.visible = i === year; k.rotation.y = 0.12 * boing(t, [0.8, B, S2, D][i], 16, 5) })
        show(boy, hold(t, 0.4, 0.9, 14.6, 15.2), 0.66); boy.position.set(-0.5, 0.02 + 0.06 * [B, S2, D].reduce((m, q) => m + hop(t, q, q + 0.3), 0), 0.62); hold2.forEach((m) => { m.rotation.x = -2.5 }); face(boy, Math.sin(FACE), Math.cos(FACE))
        model.scale.setScalar(0.62); model.position.set(-0.74, 0.02 + 0.07 * [B + 1.9, S2 + 1.6, D + 1.9].reduce((m, q) => m + hop(t, q, q + 0.35), 0) - 0, 0.32); priest.scale.setScalar(0.62); priest.position.set(-0.86, 0.02 + 0.06 * hop(t, 2, 2.3), 0.08); for (const d of [model, priest]) d.rotation.y = FACE + 0.35 * Math.sin(t * 3) * hold(t, 5.9, 6.1, 6.6, 6.9) + 0.35 * Math.sin(t * 3) * hold(t, 12, 12.2, 13.6, 14); clap.forEach((m, i) => { m.rotation.set(-2.6 * hold(t, 2.1, 2.3, 3.2, 3.6) - 1.3 * hold(t, 12, 12.2, 13.8, 14.2), 0, (i ? -1 : 1) * 0.3 * Math.sin(t * 14) * hold(t, 12, 12.2, 13.8, 14.2)) })
        windows.forEach((q, i) => { const k = hold(t, 12.3 + i * 0.1, 12.8 + i * 0.1, 14.3, 15); show(q, k) })
      },
      focus: 0.138, look: [-0.18, 1.12, 0.1], walk: [[0, -52, 21]], photo: 13.2,
    })
  }
}

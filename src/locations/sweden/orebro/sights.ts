// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { FALU, WHITE, doll, limb, show } from '../shared'
import { ground } from './ground'
import { wheel } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** Steps, for people on their way. */
export const step = (t: number, on: number, i = 0) => 0.028 * Math.abs(Math.sin(t * 9 + i)) * on

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- the wheel and its walking rods ----------
  {
    const s = spot('rods'), g = kit.live(root, s.x, s.y, s.z), wood = '#9a7446', dark = '#6b4c30', wet = kit.water('#3a7fa6', '#a8dcea'), WX = -0.72, WY = 0.47, R = 0.42, MX = 0.88
    kit.disk(g, '#8f9a4e', 1.17, 0.02, 0, -0.012, 0, 1.16, 36)
    // The house of the wheel, cut open towards us, and the brook in its wooden trough.
    kit.box(g, FALU, 1.0, 0.86, 0.06, WX + 0.02, 0, -0.3); kit.box(g, FALU, 0.06, 0.62, 0.24, WX + 0.49, 0, -0.2); for (const x of [-0.48, 0.52]) kit.box(g, WHITE, 0.035, 0.86, 0.07, WX + x, 0, -0.298)
    const roof = kit.cut(g, '#5b5560', [[-0.24, 0], [0.2, 0.06], [0.2, 0.09], [-0.24, 0.24], [-0.26, 0.2]], 1.08, WX + 0.02, 0.84, -0.32); roof.rotation.y = Math.PI / 2
    const trough = kit.group(g, WX - 0.28, 0.96, -0.02); kit.box(trough, wood, 0.52, 0.015, 0.15); for (const k of [-1, 1]) kit.box(trough, dark, 0.52, 0.06, 0.018, 0, 0, k * 0.07); kit.box(trough, wet, 0.52, 0.01, 0.12, 0, 0.03, 0); for (const x of [-0.42, -0.2]) kit.rod(g, dark, [WX - 0.05 + x, 0, 0.05], [WX - 0.05 + x, 0.96, 0.05], 0.02)
    const gate = kit.live(g, WX - 0.03, 0.96, -0.02); kit.box(gate, '#7a5530', 0.02, 0.14, 0.16)
    kit.area(g, wet, [[-1.05, 0.02], [-0.72, -0.12], [-0.32, 0.0], [-0.34, 0.2], [-0.5, 0.42], [-0.42, 0.72], [-0.36, 1.0], [-0.54, 1.0], [-0.66, 0.7], [-0.72, 0.36], [-1.0, 0.24]], { y: 0.0, h: 0.016 })
    const w = wheel(kit, g, R, 0.2); w.position.set(WX, WY, 0.04); for (const z of [-0.2, 0.2]) { kit.rod(g, dark, [WX - 0.12, 0, 0.04 + z], [WX, WY, 0.04 + z], 0.022); kit.rod(g, dark, [WX + 0.12, 0, 0.04 + z], [WX, WY, 0.04 + z], 0.022) }
    const spill = kit.live(g), arc: P3[] = Array.from({ length: 7 }, (_, i) => { const a = 1.62 - i * 0.29; return [WX + Math.cos(a) * (R + 0.03), WY + Math.sin(a) * (R + 0.05), 0.04] }); for (const z of [-0.06, 0, 0.06]) kit.tube(spill, i3(z), arc.map(([x, y, q]): P3 => [x, y, q + z]), 0.028)
    function i3(z: number) { return z ? '#bfe6f2' : '#e6f7fb' }
    // A crank on the axle, and a row of rockers with a rod above and a rod below. When one goes east the other goes west.
    const crank = kit.live(w, 0, 0, 0.27); kit.box(crank, '#3e4350', 0.04, 0.12, 0.03, 0, -0.02, 0); const pin = 0.085, Z = 0.34, Y = 0.3, ROCK = [-0.2, 0.08, 0.36, 0.64]
    const rockers = ROCK.map((x) => { for (const k of [-1, 1]) kit.rod(g, dark, [x + k * 0.075, 0, Z], [x, Y, Z - 0.03], 0.017); const q = kit.live(g, x, Y, Z); kit.rod(q, wood, [0, -0.17, 0], [0, 0.17, 0], 0.02); kit.ball(q, '#3e4350', 0.024, 0, 0, 0.02); return q })
    const above = kit.live(g), below = kit.live(g); kit.rod(above, '#c79b5e', [ROCK[0], Y + 0.16, Z + 0.025], [ROCK[3] + 0.02, Y + 0.16, Z + 0.025], 0.021); kit.rod(below, '#b58a4e', [ROCK[0], Y - 0.16, Z + 0.025], [ROCK[3], Y - 0.16, Z + 0.025], 0.021)
    const link = kit.live(g); kit.rod(link, '#c79b5e', [0, 0, 0], [1, 0, 0], 0.018)
    // At the other end: a shaft, a bell crank that turns sideways into up and down, and the pump.
    kit.box(g, '#8d857a', 0.44, 0.05, 0.4, MX, 0, 0.12); kit.box(g, '#17151b', 0.3, 0.012, 0.27, MX, 0.045, 0.12); for (const k of [-1, 1]) { kit.box(g, dark, 0.03, 0.62, 0.03, MX + k * 0.2, 0, -0.06); kit.box(g, dark, 0.44, 0.035, 0.035, MX, 0.05, 0.12 + k * 0.17) } kit.box(g, dark, 0.48, 0.035, 0.04, MX, 0.6, -0.06); const cap = kit.cut(g, '#5b5560', [[-0.3, 0], [0.3, 0], [0, 0.17]], 0.34, MX, 0.62, -0.04); cap.name = 'cap'
    const bell = kit.live(g, MX - 0.12, Y + 0.06, Z - 0.02); kit.rod(bell, wood, [0, 0, 0], [0, 0.14, 0], 0.02); kit.rod(bell, wood, [0, 0, 0], [0.15, 0, 0], 0.02); kit.rod(g, dark, [MX - 0.12, 0, Z - 0.05], [MX - 0.12, Y + 0.07, Z - 0.05], 0.018); const last = kit.live(g); kit.rod(last, '#c79b5e', [0, 0, 0], [1, 0, 0], 0.018)
    const plunger = kit.live(g, MX + 0.03, 0, Z - 0.02); kit.rod(plunger, '#c9a26e', [0, 0.1, 0], [0, Y + 0.06, 0], 0.014); kit.disk(g, wood, 0.05, 0.2, MX + 0.03, 0, Z - 0.02, 0.045, 10); kit.rod(g, wood, [MX + 0.05, 0.15, Z], [MX + 0.09, 0.12, Z + 0.15], 0.02); kit.area(g, wet, [[MX - 0.02, 0.52], [MX + 0.14, 0.48], [MX + 0.2, 0.62], [MX + 0.04, 0.72], [MX - 0.1, 0.66]], { y: 0.0, h: 0.016 })
    for (const [x, z, h] of [[-0.02, -0.32, 0.8], [0.26, -0.55, 0.95], [0.5, -0.28, 0.7], [-0.3, -0.72, 0.9], [0.75, -0.62, 0.85], [-0.85, -0.62, 0.9]]) kit.spruce(g, x, z, h, 0, { color: ['#2f5f48', '#386b4c'][Math.round(h * 20) % 2] })
    const cast = kit.live(g), flood = kit.live(cast, MX, 0, 0.12); kit.box(flood, wet, 0.29, 0.012, 0.26); const boss = doll(kit, cast, '#7a5a3c', { trousers: '#3f3a38', hat: '#2f2a2a' }), pull = limb(kit, boss, '#7a5a3c', 1), miner = doll(kit, cast, '#5f6d86', { trousers: '#4a4650', hat: '#c9a25a' }), lift = [-1, 1].map((k) => limb(kit, miner, '#5f6d86', k)), ore = kit.live(miner, 0, 0.68, 0); kit.ball(ore, '#7f4a3c', 0.09, 0, 0, 0, 0.07, 0.07); kit.ball(ore, '#a8705a', 0.05, 0.05, 0.03, 0.03); for (let i = 0; i < 3; i++) kit.ball(ore, kit.lit('#fff0c0'), 0.012, -0.04 + i * 0.045, 0.045 - 0.02 * (i % 2), 0.055)
    const pose = (a: number, flow: number) => {
      w.rotation.z = -a; const px = WX + Math.sin(a) * -pin, py = WY - Math.cos(a) * pin, tilt = 0.42 * Math.sin(a), tx = ROCK[0] - Math.sin(tilt) * -0.16 * -1, ty = Y + 0.16
      rockers.forEach((q) => { q.rotation.z = tilt }); const d = -Math.sin(tilt) * 0.16; above.position.x = d; below.position.x = -d
      const bar = (o: T.Object3D, x0: number, y0: number, x1: number, y1: number, z: number) => { o.position.set(x0, y0, z); o.scale.set(Math.hypot(x1 - x0, y1 - y0), 1, 1); o.rotation.z = Math.atan2(y1 - y0, x1 - x0) }
      bar(link, px, py, tx, ty, Z + 0.02); bell.rotation.z = tilt; bar(last, ROCK[3] + d, Y + 0.16, MX - 0.12 - Math.sin(tilt) * 0.14, Y + 0.06 + Math.cos(tilt) * 0.14, Z); plunger.position.y = Math.sin(tilt) * 0.15
      spill.visible = flow > 0.02; spill.scale.set(1, 1, Math.max(0.01, flow))
    }
    const turn = (t: number) => { const u = part(t, 1.6, 12.6); return 5 * TAU * (u < 0.1 ? (u * u) / 0.18 : u < 0.9 ? (u - 0.05) / 0.9 : 1 - ((1 - u) ** 2) / 0.18) }, STROKE = [2.6, 4.7, 6.7, 8.7, 10.7]
    act('rods', g, {
      seconds: 13.2,
      cues: [[1.2, () => sound.glide(260, 180, { dur: 0.3, vol: 0.08 })], [1.5, () => sound.hiss({ from: 900, to: 1100, dur: 9.5, vol: 0.05 })], ...Array.from({ length: 11 }, (_, i): Cue => [2.6 + i * 0.99, () => { sound.glide(i % 2 ? 210 : 160, i % 2 ? 150 : 230, { dur: 0.4, vol: 0.06, type: 'triangle' }); sound.note(i % 2 ? 43 : 48, { voice: 'wood', dur: 0.12, vol: 0.15 }) }]), ...STROKE.map((q): Cue => [q + 0.35, () => { sound.hiss({ from: 1600, to: 500, dur: 0.4, vol: 0.12 }); sparks.burst(V(s.x + MX + 0.1, s.y + 0.12, s.z + Z + 0.2), { n: 14, colors: ['#bfe6f2', '#7fc0dc', '#ffffff'], up: 0.7, speed: 0.5, life: 0.7 }) }]), [9.9, () => { sound.tune('67:.5 72:.5 76:1', { bpm: 220, voice: 'wood', vol: 0.16 }); sparks.burst(V(s.x + MX, s.y + 0.75, s.z + 0.15), { n: 12, colors: ['#ffe08a', '#fff6dd'], up: 0.7, speed: 0.5 }) }]],
      play(t) {
        // Somebody lets the brook in. A long way off, a mine runs dry.
        cast.visible = t > 0; const flow = hold(t, 1.3, 1.8, 12, 12.6); pose(turn(t), t > 0 ? flow : 1); gate.position.y = 0.96 + 0.12 * (t > 0 ? hold(t, 1.1, 1.4, 12, 12.4) : 1)
        show(boss, hold(t, 0.2, 0.6, 11.9, 12.6), 0.62); boss.position.set(WX - 0.32, 0, 0.42); boss.rotation.y = lerp(2.7, 0.9, ramp(t, 1.7, 2.3)); pull.rotation.x = -2.9 + 1.4 * hold(t, 1.0, 1.4, 1.7, 2.2) + 2.3 * ramp(t, 2.2, 2.6)
        // It stands to the brim, and every stroke takes some of it away.
        const down = STROKE.reduce((m, q) => m + 0.2 * ramp(t, q, q + 0.8), 0); show(flood, hold(t, 0.1, 0.4, 13, 13.1)); flood.visible = t > 0.1 && down < 0.7; flood.position.y = 0.052 - 0.02 * down; flood.scale.set(1 - 0.9 * down, 1, 1 - 0.9 * down)
        const out = ramp(t, 8.5, 9.5), leave = ramp(t, 11.8, 12.6); show(miner, hold(t, 0.5, 0.9, 12.2, 12.7), 0.62); miner.position.set(MX + 0.0, lerp(-0.17, 0.055, out) + 0.04 * hop(t, 10, 10.35) - 0.22 * leave, 0.13); miner.rotation.y = -0.3 + 0.2 * Math.sin(t * 2) * (1 - out)
        lift.forEach((a, i) => a.rotation.set(-2.95 * hold(t, 9.5, 9.9, 11.6, 11.9) - 1.0 * (1 - out), 0, (i ? -1 : 1) * 0.12)); show(ore, hold(t, 9.3, 9.8, 11.5, 11.9), 1.1)
      },
      idle: (t) => { pose(t * 0.9, 1) }, focus: 0.092, look: [0.05, 0.66, 0.15], walk: [[0, 0, 27]], photo: 10.3,
    })
  }
}

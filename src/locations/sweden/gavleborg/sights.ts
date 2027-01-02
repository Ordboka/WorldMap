// The big things: the house that is only for parties, and the weather.
import * as T from 'three'
import { TAU, dice, hold, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { face, limb, show } from '../shared'
import { DRIFT, SNOW, ground } from './ground'
import { RED, cottage, folk, manor, snowmobile, star } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** A step or two up and down, for somebody on the way. */
export const bob = (t: number, i = 0) => 0.025 * Math.abs(Math.sin(t * 9 + i))

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot } = land

  // ---------- the house that is only for parties ----------
  {
    const s = spot('farm'), g = kit.live(root, s.x, s.y, s.z), W = 1.62, D = 0.74, H = 0.68
    kit.disk(g, DRIFT, 1.24, 0.03, 0, -0.012, 0.05, 1.18, 36)
    const hall = kit.live(g, 0.1, 0.01, -0.42), big = manor(kit, hall, W, D, H, { open: true })
    // Painted from the floor to the ceiling, for the few days a year when somebody sees it.
    kit.box(hall, '#c69a68', W - 0.08, 0.02, D - 0.06, 0, 0.035, 0); kit.box(hall, '#dfe7ee', W - 0.1, H - 0.03, 0.012, 0, 0.02, -D / 2 + 0.056); kit.box(hall, '#7fa6cf', W - 0.1, 0.15, 0.016, 0, 0.04, -D / 2 + 0.058)
    for (const q of [-1, 1]) { kit.box(hall, '#d3dfea', 0.012, H - 0.03, D - 0.1, q * (W / 2 - 0.056), 0.02, 0); kit.box(hall, '#7fa6cf', 0.016, 0.15, D - 0.1, q * (W / 2 - 0.058), 0.04, 0) }
    const wall = -D / 2 + 0.07
    for (let i = 0; i < 5; i++) { const x = -0.62 + i * 0.31; for (const q of [-1, 1]) kit.box(hall, '#c2473c', 0.012, 0.4, 0.008, x + q * 0.13, 0.22, wall); if (i % 2) { kit.ball(hall, '#5d9a5a', 0.045, x, 0.33, wall, 0.03, 0.006); kit.rod(hall, '#4f8a4f', [x, 0.26, wall], [x, 0.5, wall], 0.008); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; kit.ball(hall, k % 2 ? '#d8503f' : '#e8b23a', 0.026, x + Math.cos(a) * 0.055, 0.49 + Math.sin(a) * 0.055, wall, 0.026, 0.007) } kit.ball(hall, '#2f5fa5', 0.028, x, 0.49, wall, 0.028, 0.01) } else { kit.box(hall, '#8fb6dc', 0.2, 0.26, 0.006, x, 0.27, wall); kit.box(hall, '#6f9c68', 0.2, 0.09, 0.008, x, 0.27, wall); kit.box(hall, '#b9483b', 0.055, 0.05, 0.01, x - 0.03, 0.35, wall); kit.ball(hall, '#3f7a4e', 0.032, x + 0.055, 0.39, wall, 0.045, 0.006); kit.ball(hall, '#ffe9a8', 0.018, x + 0.06, 0.5, wall, 0.018, 0.006) } }
    kit.box(hall, '#efe9dc', 0.72, 0.02, 0.15, -0.32, 0.17, -0.17); kit.box(hall, '#6b4a35', 0.66, 0.13, 0.04, -0.32, 0.04, -0.17); for (let i = 0; i < 5; i++) kit.ball(hall, ['#d8a04a', '#b8433a', '#e6d9b8', '#7a4a33', '#d9b35a'][i], 0.03, -0.6 + i * 0.14, 0.2, -0.17, 0.022); for (const x of [-0.5, -0.14]) { kit.rod(hall, '#d9b35a', [x, 0.19, -0.2], [x, 0.27, -0.2], 0.008); kit.ball(hall, kit.lit('#ffd98a'), 0.018, x, 0.285, -0.2, 0.026) }
    const lampY = 0.6, crown = kit.live(hall, 0.24, lampY, 0.02); kit.ring(crown, '#d9b35a', 0.12, 0.012).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.ball(crown, kit.lit('#ffe09a'), 0.02, Math.cos(a) * 0.12, 0.03, Math.sin(a) * 0.12, 0.03) }
    // The family lives next door, in the small one.
    cottage(kit, g, 'falu', -0.98, 0.22, { w: 0.34, d: 0.44, h: 0.24, turn: 1.25, i: 1 }); cottage(kit, g, 'shed', 1.06, 0.24, { w: 0.28, d: 0.42, h: 0.22, turn: -1.3, i: 0 }); { const b = kit.group(g, -0.76, 0.02, 0.29); b.rotation.y = 1.25; star(kit, b, 0.05, 0.06, 0.24, 0) }
    const cast = kit.live(g), farmer = folk(kit, cast, 1, '#5b4a3c'), key = limb(kit, farmer, '#5b4a3c', 1), fiddler = folk(kit, cast, 5, '#39506e'), bowArm = limb(kit, fiddler, '#39506e', 1), fiddle = kit.live(fiddler, -0.06, 0.33, 0.1), bow = kit.live(bowArm, 0.02, -0.18, 0)
    kit.ball(fiddle, '#b8682e', 0.06, 0, 0, 0, 0.022, 0.04); kit.rod(fiddle, '#5a3422', [-0.04, 0, 0.02], [-0.17, 0, 0.09], 0.01); kit.rod(bow, '#e9dcc0', [0.02, 0.0, 0], [-0.2, 0.05, 0.05], 0.007)
    const pairs = [0, 1, 2].map((i) => { const q = kit.live(cast), a = folk(kit, q, i * 2, ['#2b2f3d', '#7d5a93', '#4c7d62'][i]), b = folk(kit, q, i * 2 + 1, ['#f3efe6', '#d99a35', '#b8433a'][i]); a.position.x = -0.1; b.position.x = 0.1; a.rotation.y = Math.PI / 2; b.rotation.y = -Math.PI / 2; if (!i) { kit.lathe(b, '#ffffff', [[0.16, 0], [0.11, 0.17], [0.07, 0.24]], 0, 0.005, 0, 12); kit.disk(b, '#e6bf4a', 0.05, 0.05, 0, 0.55, -0.01, 0.065, 8) } return q })
    const front = big.front, lid = big.lid
    const inside = (i: number): [number, number] => [[0.24, 0.12], [-0.2, 0.2], [0.56, 0.0]][i] as [number, number]
    act('farm', g, {
      seconds: 15,
      cues: [[1.2, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.note(55, { voice: 'wood', dur: 0.1, vol: 0.2, delay: 0.16 }) }], [1.9, () => sound.glide(130, 210, { dur: 0.9, vol: 0.06, type: 'sawtooth' })], [3.4, () => sound.tune('62:.67 66:.33 69:.67 74:.33 73:.67 71:.33 69:1 67:.67 71:.33 74:.67 71:.33 69:.67 66:.33 62:1 62:.67 66:.33 69:.67 74:.33 76:.67 73:.33 69:1 71:.67 67:.33 64:.67 61:.33 62:1.5', { bpm: 176, voice: 'brass', vol: 0.07 })], ...Array.from({ length: 14 }, (_, i): Cue => [3.4 + i * 0.682, () => sound.note(38 + (i % 2) * 7, { voice: 'wood', dur: 0.12, vol: 0.12 })]), [12.6, () => { sound.glide(210, 120, { dur: 0.8, vol: 0.06, type: 'sawtooth' }) }], [13.5, () => sound.note(43, { voice: 'wood', dur: 0.3, vol: 0.22 })], [14, () => sound.hiss({ from: 700, to: 300, dur: 0.7, vol: 0.06 })]],
      play(t) {
        // The key, the light, the wedding. Then everybody goes home, and the best room in the parish is alone again until next time.
        cast.visible = t > 0; const open = hold(t, 1.7, 2.7, 12.3, 13.3)
        front.position.y = -(H + 0.32) * open; front.visible = open < 0.99; lid.rotation.x = -1.95 * open
        const sway = hold(t, 3.4, 3.9, 11.4, 11.9); crown.rotation.y = t * 0.8 * (t > 0 ? 1 : 0)
        show(farmer, hold(t, 0.1, 0.4, 14.2, 14.8), 0.66); const go = ramp(t, 0.5, 1.2), aside = ramp(t, 1.4, 2), bed = ramp(t, 13.3, 14.4); farmer.position.set(lerp(lerp(lerp(-0.55, 0.1, go), -0.52, aside), -0.66, bed), bob(t) * (hold(t, 0.4, 0.5, 1.9, 2) + hold(t, 13.3, 13.4, 14.3, 14.4)), lerp(0.42, 0.52, aside)); if (t < 1.4) face(farmer, go < 1 ? 1 : 0, go < 1 ? 0 : -1); else if (t > 13.4) face(farmer, -1, -0.2); else face(farmer, 0.5, t > 11.8 && t < 13.3 ? -1 : -0.6); key.rotation.x = -1.4 * hold(t, 1.0, 1.2, 1.5, 1.7) - 2.6 * Math.abs(Math.sin(t * 4.6)) * hold(t, 4.5, 4.8, 11, 11.4)
        show(fiddler, hold(t, 2.5, 2.8, 11.8, 12.2), 0.64); fiddler.position.set(-0.52 + 0.1, 0.05 + 0.02 * Math.abs(Math.sin(t * 4.6)) * sway, -0.36); fiddler.rotation.y = 0.3; bowArm.rotation.set(-1.5, 0, -0.5 + 0.35 * Math.sin(t * 9.2) * sway)
        pairs.forEach((q, i) => { const [x, z] = inside(i), k = t < 7 ? 0 : 1; show(q, hold(t, 2.7 + i * 0.15, 3 + i * 0.15, 11.7 + i * 0.1, 12.2 + i * 0.1), 0.62); const a = (t - 3.4) * 0.45 + (i * TAU) / 3, r = 0.17 * sway * (0.8 + 0.2 * k); q.position.set(0.1 + x + Math.cos(a) * r, 0.055 + 0.035 * Math.abs(Math.sin(t * 4.6 + i)) * sway, -0.4 + z + Math.sin(a) * r * 0.55); q.rotation.y = -t * 2.6 * (t > 3.4 ? 1 : 0) + i })
      },
      focus: 0.105, look: [0.05, 0.42, -0.05], walk: [[0, 0, 36]], photo: 5,
    })
  }

  // ---------- the snow cannon ----------
  {
    const s = spot('snow'), g = kit.live(root, s.x, s.y, s.z)
    kit.disk(g, SNOW, 1.1, 0.03, 0, -0.012, 0, 1.05, 36)
    const homes = [[-0.68, -0.34, 'falu'], [0.02, -0.46, 'ochre'], [0.7, -0.32, 'falu']] as const
    homes.forEach(([x, z, c], i) => { cottage(kit, g, c, x, z, { w: 0.4, d: 0.4, h: 0.36, i, floors: 2, chimney: true, turn: [0.12, 0, -0.12][i] }); star(kit, g, 0.05, x, 0.44, z + 0.22) })
    const parked = kit.car(g, '#3f78b5', 0.36, 0.01, 0.34); parked.scale.setScalar(0.62); parked.rotation.y = 0.15
    // A cloud with a barrel. It waits out at sea.
    const cannon = kit.live(g), puff = (x: number, y: number, z: number, r: number, c = '#8391b2') => kit.ball(cannon, c, r, x, y, z, r * 0.82, r * 0.9)
    for (const [x, y, z, r, c] of [[0.52, 0.02, 0, 0.36, '#7583a6'], [0.82, 0.1, 0.05, 0.38, '#7f8db0'], [0.62, 0.3, -0.05, 0.3, '#8e9bbb'], [0.95, -0.12, 0, 0.27, '#6d7a9c'], [1.1, 0.12, -0.06, 0.24, '#8391b2']] as const) puff(x, y, z, r, c)
    for (let i = 0; i < 4; i++) for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; puff(0.3 - i * 0.15, 0.06 + Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.1 + (i === 3 ? 0.025 : 0), i % 2 ? '#8b99ba' : '#7c8aad') }
    const mouth = kit.disk(cannon, '#2c3450', 0.13, 0.02, -0.235, 0.06, 0, 0.13, 16); mouth.rotation.z = Math.PI / 2
    const flakes = Array.from({ length: 4 }, (_, k) => { const f = kit.live(g); for (let i = 0; i < 11; i++) kit.ball(f, '#f3f8ff', 0.016, (dice(i, k) - 0.5) * 2.0, dice(i, k + 9) * 1.1, (dice(i, k + 4) - 0.5) * 1.5); return f })
    const cast = kit.live(g), cover = kit.live(cast), heaps = kit.live(cover)
    kit.lathe(heaps, '#dfe9f8', [[1.24, 0], [1.13, 0.42], [1.0, 0.82], [0.84, 0.97], [0.7, 1], [0, 1]], 0, 0, 0, 40)
    const caps = homes.map(([x, z]) => { const c = kit.live(cast, x, 0.55, z); kit.ball(c, '#e8f0fb', 0.27, 0, 0, 0, 0.14, 0.27); return c })
    const balls = Array.from({ length: 21 }, (_, i) => { const b = kit.live(cast); kit.ball(b, '#f3f8ff', 0.07 + 0.045 * dice(i, 3)); return { b, shot: i % 3, x: (dice(i, 1) - 0.5) * 1.7, z: (dice(i, 2) - 0.4) * 1.2, late: 0.35 * dice(i, 4) } })
    const pole = kit.live(cast, -0.88, 0, 0.42); kit.rod(pole, '#f4f1ea', [0, 0, 0], [0, 0.72, 0], 0.024); for (let i = 0; i < 4; i++) kit.rod(pole, RED, [0, 0.05 + i * 0.18, 0], [0, 0.13 + i * 0.18, 0], 0.027)
    const boards = ['1 cm', '131 cm'].map((c) => { const b = kit.live(pole, 0.0, 0.84, 0.02); kit.sign(b, c, 0.2, 0, 0, 0, { bg: '#fff7e4', ink: '#8a1f1d' }); return b })
    const people = [0, 1, 2].map((i) => { const d = folk(kit, cast, i + 1); return { d, a: limb(kit, d, ['#3f6fa3', '#d99a35', '#4c7d62'][i], 1) } }), shovel = kit.live(people[0].a, 0.02, -0.18, 0); kit.rod(shovel, '#8a6a4c', [0, 0.14, 0], [0, -0.16, 0], 0.012); kit.box(shovel, '#c8402f', 0.12, 0.13, 0.015, 0, -0.28, 0)
    const sled = snowmobile(kit, cast), rider = folk(kit, sled, 4); rider.scale.setScalar(0.62); rider.position.set(-0.08, 0.07, 0); rider.rotation.y = Math.PI / 2; for (const v of [-0.03, 0.04]) { kit.disk(sled, '#e4ebf2', 0.035, 0.1, -0.21, 0.07, v, 0.03, 10); kit.disk(sled, '#7f92ab', 0.018, 0.03, -0.21, 0.17, v, 0.018, 8) }
    const SHOTS = [1.7, 2.9, 4.1], at = [[-0.62, 0.2], [0.04, 0.12], [0.6, 0.2]]
    const deep = (t: number) => (SHOTS.reduce((k, q) => k + ramp(t, q + 0.45, q + 1.15), 0) / 3) * (1 - ramp(t, 13.2, 14.6)), TOP = 0.31
    const rest = (t: number) => { cannon.position.set(1.55, 1.0 + 0.03 * Math.sin(t * 0.8), -0.42) }
    act('snow', g, {
      seconds: 15,
      cues: [...SHOTS.map((q, i): Cue => [q, () => { sound.note(28 + i, { voice: 'organ', dur: 0.6, vol: 0.3 }); sound.hiss({ from: 260, to: 1500, dur: 0.9, vol: 0.3 }); sparks.burst(V(s.x + 0.9, s.y + 1.05, s.z - 0.35), { n: 40, colors: ['#ffffff', '#dbe6f6'], up: 0.4, speed: 1.6 }) }]), [5.6, () => sound.note(84, { voice: 'glass', dur: 1, vol: 0.09 })], ...[6.2, 6.55, 6.9].map((q, i): Cue => [q, () => { sound.note(67 + i * 4, { voice: 'wood', dur: 0.12, vol: 0.18 }); sparks.burst(V(s.x + at[i][0], s.y + 0.35, s.z + at[i][1]), { n: 12, colors: ['#ffffff'], up: 1, speed: 0.6 }) }]), [7.6, () => sound.glide(70, 120, { dur: 2.6, vol: 0.09, type: 'sawtooth' })], [10.3, () => sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 230, voice: 'wood', vol: 0.15 })], [13.3, () => sound.glide(900, 300, { dur: 1, vol: 0.04 })]],
      play(t) {
        // Three shots from the sea. Then the hats come up, somebody digs, and the milk arrives by snowmobile.
        cast.visible = t > 0; rest(0); const near = hold(t, 0.3, 1.3, 5.2, 6.8), kick = SHOTS.reduce((k, q) => k + (t > q ? Math.exp((q - t) * 5) : 0), 0)
        cannon.position.x += -0.32 * near + 0.16 * kick; cannon.position.z += 0.1 * near; cannon.scale.setScalar(1 + 0.12 * near + 0.05 * Math.sin(kick * 3)); cannon.rotation.z = 0.2 * near
        const d = deep(t), y = d * TOP; heaps.scale.set(1, Math.max(0.01, y), 1); cover.visible = d > 0.01; caps.forEach((c) => show(c, d))
        balls.forEach(({ b, shot, x, z, late }) => { const k = part(t, SHOTS[shot] + late * 0.4, SHOTS[shot] + 0.75 + late); b.visible = k > 0 && k < 1; b.position.set(lerp(0.9, x, k), lerp(1.12, y, k * k) + 0.25 * 4 * k * (1 - k), lerp(-0.35, z, k)) })
        show(pole, hold(t, 0.3, 0.7, 13.4, 14.2)); boards[0].visible = t < 5.5; boards[1].visible = t >= 5.5; boards[1].scale.setScalar(Math.max(0.01, 1.15 * pop(part(t, 5.5, 5.9))))
        people.forEach(({ d: o, a }, i) => { const up = pop(part(t, 6.2 + i * 0.35, 6.6 + i * 0.35)), out = i ? 0 : ramp(t, 7, 9.5); show(o, t > 6.1 && t < 14.7 ? 1 - ramp(t, 14.1, 14.6) : 0, 0.72); o.position.set(at[i][0], Math.max(0.02, y - 0.31) - 0.32 * (1 - up) + 0.05 * out, at[i][1] + 0.02); face(o, i ? -0.4 * (i - 1) : 0.4, 1); a.rotation.x = i ? -2.8 * hold(t, 8.6 + i * 0.2, 9 + i * 0.2, 12.6, 13) + 0.3 * Math.sin(t * 9) * hold(t, 9, 9.2, 12.4, 12.8) : -1.6 - 0.9 * Math.sin(t * 5) * hold(t, 7, 7.2, 12.6, 13) })
        const go = ramp(t, 7.5, 10.2), x = lerp(-0.95, 0.2, go); show(sled, hold(t, 7.3, 7.7, 13.1, 13.6), 1); sled.position.set(x, y + 0.01 + 0.02 * Math.abs(Math.sin(t * 7)) * (go > 0 && go < 1 ? 1 : 0), 0.62); sled.rotation.set(0, 0.12, 0.05 * Math.sin(t * 8) * (go > 0 && go < 1 ? 1 : 0))
        flakes.forEach((f, k) => snowfall(f, k, t))
      },
      idle(t) { rest(t); flakes.forEach((f, k) => snowfall(f, k, t)) }, focus: 0.112, look: [0.12, 0.5, 0.05], walk: [[0, -6, 32]], photo: 11.2,
    })
    /** Four sheets of flakes that take turns, each too thin to be missed when it goes back up. */
    function snowfall(f: T.Object3D, k: number, t: number) { const q = (t * 0.22 + k / 4) % 1; f.position.set(-0.25 * q, 0.55 - q * 0.75, 0); f.scale.setScalar(Math.max(0.01, Math.min(1, q * 6, (1 - q) * 6))) }
  }
}

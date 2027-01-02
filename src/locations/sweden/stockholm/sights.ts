// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { WHITE, doll, face, flag, home, limb, show } from '../shared'
import { ground } from './ground'
import { jetty, smoke, steamer } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot, floor } = ground()

  // ---------- the theatre that was forgotten ----------
  {
    const s = spot('theatre'), g = kit.live(root, s.x, s.y, s.z), cream = '#f1e2c0', trim = '#fbf4e2', slate = '#4d4f58', W = 1.0, H = 0.62, D = 0.72, Z = 0.12
    kit.disk(g, '#8fb75e', 0.84, 0.03, 0, -0.01, 0, 0.82, 32); kit.box(g, '#d8c7a0', 0.2, 0.012, 0.5, 0, 0.018, 0.55)
    // Two wings with small windows, and the hall between them. Its front is two doors that nobody knew were doors.
    for (const k of [-1, 1]) {
      const w = kit.group(g, k * 0.72, 0, Z - 0.2); kit.box(w, cream, 0.42, 0.46, 0.6); kit.box(w, trim, 0.45, 0.03, 0.63, 0, 0.45, 0); kit.box(w, slate, 0.43, 0.06, 0.6, 0, 0.48, 0); kit.box(w, slate, 0.3, 0.05, 0.42, 0, 0.53, 0); kit.box(w, '#3a3c44', 0.05, 0.14, 0.05, k * 0.08, 0.55, 0)
      for (let i = 0; i < 3; i++) for (const y of [0.07, 0.21, 0.35]) { kit.box(w, trim, 0.07, y === 0.35 ? 0.06 : 0.095, 0.015, (i - 1) * 0.13, y, 0.302); kit.box(w, kit.window, 0.05, y === 0.35 ? 0.045 : 0.078, 0.02, (i - 1) * 0.13, y + 0.008, 0.302) }
      kit.box(g, cream, 0.03, H, D, k * (W / 2 + 0.0), 0, Z - D / 2)
    }
    kit.box(g, cream, W, H, 0.03, 0, 0, Z - D); kit.box(g, slate, W + 0.06, 0.03, D, 0, H, Z - D / 2 - 0.02)
    const back = kit.cut(g, slate, [[-0.54, 0], [0.54, 0], [0, 0.24]], D - 0.05, 0, H + 0.03, Z - D / 2 - 0.03); back.name = 'roof'
    const gable = kit.group(g, 0, H, Z); kit.box(gable, trim, W + 0.1, 0.035, 0.09); kit.cut(gable, cream, [[-0.53, 0.03], [0.53, 0.03], [0, 0.26]], 0.05); for (const k of [-1, 1]) { const b = kit.box(gable, trim, 0.6, 0.03, 0.09, k * 0.27, 0.13, 0); b.rotation.z = -k * 0.41 }
    const doors = [-1, 1].map((k) => { const d = kit.live(g, (k * W) / 2, 0, Z + 0.02), w = W / 2; kit.box(d, cream, w, H, 0.03, (-k * w) / 2, 0, 0); kit.box(d, trim, w, 0.02, 0.045, (-k * w) / 2, 0.16, 0); for (let i = 0; i < 2; i++) { const x = -k * (0.12 + i * 0.2); kit.box(d, trim, 0.13, 0.26, 0.04, x, 0.2, 0); kit.disk(d, trim, 0.065, 0.04, x, 0.46, 0.02, 0.065, 14).rotation.x = -Math.PI / 2; kit.box(d, kit.window, 0.095, 0.24, 0.05, x, 0.215, 0); const o = kit.disk(d, kit.window, 0.047, 0.05, x, 0.455, 0.025, 0.047, 12); o.rotation.x = -Math.PI / 2; o.position.z = 0.025 } return d })
    kit.box(g, '#c9803c', 0.09, 0.15, 0.02, 0, 0.012, Z + 0.03)
    // Inside: a stage over a cellar with a winch. It is all in the dark until the doors open.
    const inn = kit.live(g), S = 0.2; kit.box(inn, '#5a4030', W - 0.04, 0.025, D - 0.08, 0, S, Z - D / 2 - 0.02); kit.box(inn, '#2c211c', W - 0.04, S, 0.02, 0, 0, Z - D + 0.03)
    const heaven = kit.box(inn, kit.lit('#a9cfe6'), W - 0.04, H - S - 0.03, 0.02, 0, S + 0.02, Z - D + 0.05), dusk = kit.live(inn); kit.box(dusk, kit.lit('#59677d'), W - 0.05, H - S - 0.04, 0.02, 0, S + 0.02, Z - D + 0.06); void heaven
    const flash = kit.live(inn); kit.box(flash, kit.lit('#fff7cf'), W - 0.05, H - S - 0.04, 0.02, 0, S + 0.02, Z - D + 0.065); kit.cut(flash, kit.lit('#ffffff'), [[0.02, 0.36], [0.09, 0.36], [0.04, 0.22], [0.09, 0.22], [-0.03, 0.02], [0.01, 0.18], [-0.04, 0.18]], 0.01, -0.12, S + 0.02, Z - D + 0.085)
    /** A long screw of wood. As it turns, the crests walk to the side: the whole sea is four of these. */
    const screw = (r: number, color: string, y: number, z: number) => {
      const N = 60, M = 14, pos: number[] = [], col: number[] = [], long = W - 0.08, a = new T.Color(color), b = new T.Color('#eaf6f6'), c = new T.Color(), P = (i: number, j: number) => { const x = (i / N - 0.5) * long, w = (j / M) * TAU, k = Math.sin(w - (i / N) * TAU * 3.5), q = r * (1 + 0.5 * k); return { p: [x, Math.cos(w) * q, Math.sin(w) * q], k } }
      for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = [P(i, j), P(i, j + 1), P(i + 1, j), P(i + 1, j + 1)]; for (const tri of [[0, 1, 2], [1, 3, 2]]) for (const v of tri) { pos.push(...q[v].p); c.copy(a).lerp(b, q[v].k > 0.75 ? 0.85 : 0); col.push(c.r, c.g, c.b) } }
      const o = kit.live(inn, 0, y, z); kit.mesh(o, kit.colored(pos, col), '#ffffff'); return o
    }
    const waves = [screw(0.042, '#2f6f96', S + 0.09, Z - 0.52), screw(0.042, '#3a86ab', S + 0.075, Z - 0.4), screw(0.042, '#2f7ba2', S + 0.06, Z - 0.28), screw(0.042, '#4a9abd', S + 0.045, Z - 0.16)]
    const ship = kit.live(inn); kit.cut(ship, '#8a5a34', [[-0.13, 0.03], [-0.1, -0.03], [0.09, -0.03], [0.15, 0.05], [0.07, 0.03]], 0.02); kit.rod(ship, '#6b4a35', [0, 0, 0], [0, 0.24, 0], 0.006); kit.cut(ship, '#fbf3dc', [[-0.07, 0.07], [0.06, 0.07], [0.09, 0.14], [0.05, 0.21], [-0.05, 0.21]], 0.012, 0.01, 0, 0.012); kit.cut(ship, '#c8402f', [[0, 0.24], [-0.06, 0.255], [0, 0.27]], 0.01)
    // The wings: rocks on one side of the machine, and the columns of a palace on the other.
    const wings = [0, 1, 2].flatMap((n) => [-1, 1].map((k) => { const z = Z - 0.1 - n * 0.16, rock = kit.live(inn), hall = kit.live(inn), h = H - S - 0.05, x = 0.38 - n * 0.045; kit.cut(rock, ['#7d6f66', '#8d7f74', '#6f6660'][n], [[0.11, 0], [-0.07, 0], [-0.03, h * 0.3], [-0.08, h * 0.5], [-0.01, h * 0.75], [0.0, h], [0.11, h]].map(([a, b]): [number, number] => [a * k, b]), 0.012); kit.box(hall, '#c9a24a', 0.15, h, 0.01, k * 0.02, 0, 0); kit.box(hall, '#f4ead2', 0.05, h, 0.02, -k * 0.035, 0, 0.004); kit.box(hall, '#d8402f', 0.045, h, 0.014, k * 0.045, 0, 0.004); return { rock, hall, k, x, z } }))
    // A god on a cloud, let down from the ceiling on two ropes.
    const cloud = kit.live(inn), rays = kit.live(cloud); for (let i = 0; i < 9; i++) { const a = Math.PI * (0.08 + (i / 8) * 0.84); kit.rod(rays, '#f2c230', [Math.cos(a) * 0.08, 0.13 + Math.sin(a) * 0.08, -0.03], [Math.cos(a) * 0.17, 0.13 + Math.sin(a) * 0.17, -0.03], 0.008) }
    for (const [x, y, r] of [[-0.09, 0, 0.05], [0, -0.01, 0.065], [0.09, 0, 0.05], [0.04, 0.03, 0.045], [-0.05, 0.025, 0.045]]) kit.ball(cloud, '#f6f3ec', r, x, y, 0.02, r * 0.7, r * 0.6); for (const x of [-0.1, 0.1]) kit.rod(cloud, '#c9b48a', [x, 0, 0], [x, 0.5, 0], 0.004)
    const god = doll(kit, cloud, '#f2c230', { trousers: '#ffffff', hair: '#e8c34a' }); god.scale.setScalar(0.34); god.position.set(0, 0.03, 0.01); const hail = [limb(kit, god, '#f2c230', -1), limb(kit, god, '#f2c230', 1)]
    // Down in the cellar four men push the winch, and one on the roof has a box of stones.
    const drum = kit.live(inn, 0, 0, Z - 0.13); kit.disk(drum, '#9a6b42', 0.045, S - 0.01, 0, 0, 0, 0.045, 10); for (const a of [0, Math.PI / 2]) { const b = kit.box(drum, '#b98552', 0.4, 0.018, 0.018, 0, 0.075, 0); b.rotation.y = a }
    const men = [0, 1, 2, 3].map((i) => { const d = doll(kit, drum, ['#c8b48a', '#7a8a9a', '#a5674a', '#6f7f5a'][i], { trousers: '#3f3a38', hat: i % 2 ? '#3a3230' : undefined }); const a = (i / 4) * TAU; d.scale.setScalar(0.3); d.position.set(Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17); d.rotation.y = -a; for (const k of [-1, 1]) limb(kit, d, '#e8dcc0', k).rotation.x = -1.4; return d })
    const thunder = kit.live(g, 0.0, H + 0.29, Z - 0.3), chest = kit.live(thunder); kit.box(chest, '#8a5a34', 0.5, 0.02, 0.13); for (const z of [-0.065, 0.065]) kit.box(chest, '#a56f42', 0.5, 0.08, 0.012, 0, 0, z); for (const x of [-0.25, 0.25]) kit.box(chest, '#a56f42', 0.012, 0.08, 0.13, x, 0, 0); kit.cone(thunder, '#6b4a35', 0.05, 0.05, 0, -0.045, 0, 4)
    const stones = [0, 1, 2, 3, 4].map((i) => { const q = kit.live(chest); kit.ball(q, ['#8f8a86', '#a9a49c', '#77706c'][i % 3], 0.034, 0, 0.05, (i % 2 ? 1 : -1) * 0.02); return q }), smith = doll(kit, thunder, '#7a5a8a', { trousers: '#3a4660', hair: '#8a5a34' }); smith.scale.setScalar(0.42); const push = [limb(kit, smith, '#7a5a8a', -1), limb(kit, smith, '#7a5a8a', 1)]
    const finder = doll(kit, g, '#3f4a5c', { trousers: '#2f3440', hat: '#5a4a3c' }), torch = limb(kit, finder, '#3f4a5c', 1); kit.ball(torch, kit.lit('#ffe08a'), 0.045, 0.02, -0.24, 0)
    const FLASH = [4.6, 5.7], swap = (t: number) => ramp(t, 7.7, 8.7)
    act('theatre', g, {
      seconds: 14.5,
      cues: [[0.9, () => sound.glide(180, 260, { dur: 0.8, vol: 0.06 })], [1.2, () => { sparks.burst(V(s.x, s.y + 0.3, s.z + Z + 0.1), { n: 40, colors: ['#d9cdb8', '#b8ab96', '#efe6d4'], up: 0.7, speed: 0.7 }); sound.hiss({ from: 700, to: 200, dur: 1.2, vol: 0.12 }) }], [2.6, () => sound.hiss({ from: 500, to: 900, dur: 4.6, vol: 0.09 })], ...[3.3, 4.6, 5.9].map((q): Cue => [q, () => sound.note(43, { voice: 'wood', dur: 0.3, vol: 0.09 })]), ...FLASH.flatMap((q): Cue[] => [[q, () => sound.hiss({ from: 3000, to: 1200, dur: 0.12, vol: 0.2 })], [q + 0.25, () => { sound.hiss({ from: 240, to: 50, dur: 1.1, vol: 0.5 }); sound.note(24, { voice: 'organ', dur: 0.9, vol: 0.22 }) }]]), [7.6, () => { sound.glide(120, 190, { dur: 1, vol: 0.09 }); sound.note(48, { voice: 'wood', dur: 0.2, vol: 0.2 }) }], [8.8, () => sound.tune('67:.5 71:.5 74:.5 79:1 78:.5 76:.5 74:1 72:.5 71:.5 69:.5 71:.5 67:2', { bpm: 210, voice: 'glass', vol: 0.12 })], [12.2, () => sound.hiss({ from: 1500, to: 1300, dur: 1.2, vol: 0.1 })]],
      play(t) {
        // A man with a lamp opens the doors, and the storm of 1766 is still going on. One turn of the winch, and it is a palace.
        const open = hold(t, 1.1, 2.3, 13.2, 14.3), on = t > 1.05 && t < 14.35
        doors.forEach((d, i) => { d.rotation.y = (i ? -1 : 1) * -1.95 * open }); inn.visible = on
        show(finder, hold(t, 0.1, 0.4, 2.4, 2.8), 0.6); finder.position.set(lerp(0.3, 0.02, ramp(t, 0.2, 0.9)) + 0.62 * ramp(t, 1.5, 2.3), 0.02, lerp(0.75, Z + 0.24, ramp(t, 0.2, 0.9)) + 0.25 * ramp(t, 1.2, 1.7)); finder.rotation.y = Math.PI; torch.rotation.x = -1.7
        waves.forEach((w, i) => { w.rotation.x = (i % 2 ? 1 : -1) * t * 2.6; w.position.y = S + 0.09 - i * 0.015 - 0.14 * swap(t); w.visible = swap(t) < 0.99 })
        const sail = part(t, 2.4, 7.9); ship.visible = on && swap(t) < 0.9; ship.position.set(lerp(-0.34, 0.3, sail), S + 0.14 + 0.02 * Math.sin(t * 3.2) - 0.25 * swap(t), Z - 0.22); ship.rotation.z = 0.22 * Math.sin(t * 3.2 + 1)
        const storm = 1 - swap(t), lit = FLASH.some((q) => (t > q && t < q + 0.13) || (t > q + 0.2 && t < q + 0.3)); dusk.visible = storm > 0.5; flash.visible = lit
        wings.forEach(({ rock, hall, k, x, z }) => { rock.position.set(k * (x + 0.2 * swap(t)), S + 0.02, z); rock.visible = swap(t) < 0.98; hall.position.set(k * (x + 0.2 * (1 - swap(t))), S + 0.02, z + 0.02); hall.visible = swap(t) > 0.02 })
        drum.rotation.y = -swap(t) * TAU * 0.9; men.forEach((d, i) => { d.position.y = 0.012 * Math.abs(Math.sin(t * 9 + i)) * (swap(t) > 0 && swap(t) < 1 ? 1 : 0) })
        const roll = hold(t, FLASH[0] - 0.1, FLASH[0] + 0.3, FLASH[1] - 0.1, FLASH[1] + 0.3) * 2 - 1; show(thunder, hold(t, 2.4, 2.8, 7.2, 7.6)); chest.rotation.z = -0.16 * roll; stones.forEach((q, i) => { q.position.x = roll * (0.2 - i * 0.045); q.rotation.z = -roll * 5 }); smith.position.set(0.36, -0.12, 0.02); smith.rotation.y = -Math.PI / 2; push.forEach((a) => { a.rotation.x = -1.3 + 0.3 * roll })
        const down = ramp(t, 8.8, 10.6); cloud.visible = down > 0; cloud.position.set(0, S + 0.36 - 0.3 * down, Z - 0.36); rays.rotation.z = 0.12 * Math.sin(t * 2); hail.forEach((a, i) => { a.rotation.set(0, 0, (i ? 1 : -1) * (0.3 + 1.6 * hold(t, 10.6, 11, 12.9, 13.3))) })
      },
      focus: 0.108, look: [0, 0.46, 0.1], walk: [[0, 0, 21]], photo: 5.2,
    })
  }

  // ---------- Birka ----------
  {
    const s = spot('birka'), g = kit.live(root, s.x, s.y, s.z), wood = ['#8a6a4c', '#9a7a58', '#7a5c44'], thatch = ['#b39a62', '#a48c5a', '#c0a86e']
    kit.disk(g, '#8fae5c', 0.66, 0.03, 0, -0.015, 0, 0.64, 30)
    const caps = kit.live(g), hut = (x: number, z: number, long: number, turn: number, i: number) => { const h = kit.group(g, x, 0.01, z), w = 0.14; h.rotation.y = turn; kit.box(h, wood[i % 3], w, 0.075, long); const r = kit.cut(h, thatch[i % 3], [[-w * 0.68, 0], [w * 0.68, 0], [0.012, 0.125], [-0.012, 0.125]], long + 0.05, 0, 0.065, 0); r.name = 'thatch'; kit.box(h, '#3f3028', 0.04, 0.06, 0.01, 0, 0, long / 2 + 0.003); const c = kit.group(caps, x, 0.01, z); c.rotation.y = turn; kit.cut(c, '#f6fafc', [[-w * 0.7, 0.012], [w * 0.7, 0.012], [0.014, 0.138], [-0.014, 0.138]], long + 0.03, 0, 0.066, 0) }
    ;[[-0.36, 0.2, 0.22, 0.5], [-0.07, 0.27, 0.2, -0.25], [0.24, 0.25, 0.22, 0.3], [-0.3, -0.13, 0.22, -0.3], [0.02, -0.08, 0.26, 0.2], [0.33, -0.1, 0.22, -0.45]].forEach(([x, z, l, a], i) => hut(x, z, l, a, i))
    // The rampart behind, with a fence on it, the fort on its rock, and the burial mounds outside.
    for (let i = 0; i < 17; i++) { const a = Math.PI * (1.06 + (i / 16) * 0.88); kit.ball(g, '#7a9a50', 0.07, Math.cos(a) * 0.52, 0, Math.sin(a) * 0.44, 0.06); kit.rod(g, '#6d543c', [Math.cos(a) * 0.52, 0.04, Math.sin(a) * 0.44], [Math.cos(a) * 0.52, 0.17, Math.sin(a) * 0.44], 0.018) }
    for (const [x, z] of [[-0.35, -0.5], [-0.1, -0.56], [0.15, -0.55], [0.4, -0.42]]) kit.ball(g, '#86a656', 0.075, x, 0, z, 0.06)
    const piers = [[-0.22, 0.52], [0.24, 0.53]].map(([x, z]) => { const q = kit.group(g, x, -s.y - 0.01, z); jetty(kit, q, 0.18, 0.09); return q }); void piers
    const longship = (x: number, z: number, turn: number, c: string) => { const b = kit.live(g, x, -s.y, z), o = kit.group(b, 0, 0, 0); o.scale.setScalar(0.8); b.rotation.y = turn; b.name = 'ship'; kit.area(o, '#7a5236', [[-0.3, 0], [-0.2, -0.055], [0.2, -0.055], [0.3, 0], [0.2, 0.055], [-0.2, 0.055]], { y: -0.03, h: 0.09, soft: false }); kit.box(o, '#a98254', 0.4, 0.008, 0.085, 0, 0.058, 0); for (const k of [-1, 1]) kit.tube(o, '#7a5236', [[k * 0.26, 0.03, 0], [k * 0.33, 0.1, 0], [k * 0.35, 0.19, 0], [k * 0.32, 0.22, 0]], 0.014); kit.rod(o, '#8a6a4c', [0, 0.05, 0], [0, 0.42, 0], 0.01); kit.rod(o, '#8a6a4c', [0, 0.36, -0.15], [0, 0.36, 0.15], 0.009); kit.box(o, c, 0.025, 0.05, 0.28, 0.01, 0.31, 0); for (let i = 0; i < 6; i++) for (const k of [-1, 1]) kit.ball(o, ['#c8402f', '#e2b04a'][i % 2], 0.026, -0.17 + i * 0.068, 0.055, k * 0.06, 0.026, 0.008); return b }
    const ships = [longship(-0.31, 0.77, 0.12, '#c8402f'), longship(0.33, 0.77, -0.1, '#efe3c4')]
    // Winter: a sheet of ice that the islands stick out of, and everybody on bones.
    const ice = kit.live(g, 0, -s.y + 0.012, 0), sheet = kit.disk(ice, '#d6ebf3', 1, 0.008, 0, 0, 0, 1, 48); sheet.name = 'ice'; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.62 + 0.3 * dice(i, 5); kit.rod(ice, '#f7fcff', [Math.cos(a) * r, 0.009, Math.sin(a) * r], [Math.cos(a + 0.3) * (r + 0.12), 0.009, Math.sin(a + 0.3) * (r + 0.12)], 0.002) }
    const COAT = ['#a8432f', '#3f6a8a', '#c99a3a', '#5a7a4c', '#7a4a6a', '#b8623a', '#4a5a8a'], skaters = COAT.map((c, i) => {
      const small = i === 2 || i === 5, d = doll(kit, g, c, i % 3 === 1 ? { skirt: c, scarf: '#efe3c4' } : { trousers: '#5b4a3c', hair: ['#d9a441', '#6d4630', '#e2c069'][i % 3], hat: i % 3 ? undefined : '#5b4030' }), pole = kit.live(d, 0, 0.26, 0.12); kit.rod(pole, '#b98f5c', [0, 0.12, 0.02], [0, -0.3, -0.04], 0.012); for (const k of [-1, 1]) { kit.box(d, '#fbf6e6', 0.035, 0.022, 0.17, k * 0.045, -0.022, 0.01); limb(kit, d, c, k).rotation.set(-1.15, 0, -k * 0.35) }
      return { d, pole, size: small ? 0.42 : 0.6, r: 1.07 + 0.09 * (i % 3), a: 0.2 + i * 0.9, speed: 0.62 - 0.05 * (i % 3) }
    }), sled = kit.live(g); kit.box(sled, '#8a6a4c', 0.13, 0.02, 0.2, 0, 0.025, 0); for (const k of [-0.05, 0.05]) kit.box(sled, '#6d543c', 0.014, 0.025, 0.24, k, 0, 0); kit.ball(sled, '#7a4a2c', 0.06, 0, 0.07, -0.03, 0.045, 0.08); kit.ball(sled, '#b8763f', 0.045, 0.01, 0.1, 0.03, 0.035, 0.05)
    act('birka', g, {
      seconds: 14,
      cues: [[0.3, () => sound.hiss({ from: 900, to: 2600, dur: 1.8, vol: 0.1 })], ...[0.7, 1.2, 1.6].map((q, i): Cue => [q, () => sound.glide(1500 - i * 250, 320, { dur: 0.35, vol: 0.05 })]), [2.4, () => sound.tune('62:.5 69:.5 67:.5 65:.5 62:1 60:.5 62:.5 65:.5 67:.5 69:1 72:.5 69:.5 67:.5 65:.5 62:2', { bpm: 190, voice: 'wood', vol: 0.13 })], ...[3, 3.9, 4.8, 5.7, 6.6, 7.5, 8.4, 9.3].map((q): Cue => [q, () => sound.hiss({ from: 2600, to: 1700, dur: 0.3, vol: 0.05 })]), [6.3, () => { sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.2 }); sparks.burst(V(s.x + 0.1, s.y, s.z + 1.0), { n: 14, colors: ['#ffffff', '#d6ebf3'], up: 0.8, speed: 0.7 }) }], [12.2, () => sound.glide(300, 700, { dur: 0.9, vol: 0.04 })]],
      play(t) {
        // The water turns to ice, and the whole town comes out. One of the small ones goes round faster than planned.
        const cold = hold(t, 0.4, 2.1, 12, 13.6), k = Math.max(0.01, cold); ice.visible = cold > 0.01; ice.scale.set(1.72 * k, 1, 1.72 * k); caps.visible = cold > 0.02; caps.scale.set(1, 1, 1); caps.position.y = -0.03 * (1 - cold)
        skaters.forEach(({ d, pole, size, r, a, speed }, i) => {
          const on = hold(t, 2 + i * 0.16, 2.4 + i * 0.16, 11.3 + i * 0.05, 11.8 + i * 0.05), w = a + speed * Math.max(0, t - 2.2), fall = i === 2 ? hold(t, 6.2, 6.4, 8.8, 9.2) : 0, push = Math.sin(t * 5 + i); show(d, on, size)
          const q = i === 2 ? lerp(w, Math.PI / 2 + 0.25 * Math.sin((t - 6.2) * 0.8), ramp(t, 4.6, 6.2) * (1 - ramp(t, 9.2, 11))) : w; d.position.set(Math.cos(q) * r, -s.y + 0.032 + 0.05 * fall, Math.sin(q) * r); d.rotation.set(0.16 + 0.1 * push + 1.35 * fall, -q + fall * (t - 6.2) * 5, 0, 'YXZ'); pole.rotation.x = 0.45 * push; pole.visible = fall < 0.5
        })
        const m = skaters[3], b = m.a + m.speed * Math.max(0, t - 2.2) - 0.26; show(sled, hold(t, 2.5, 2.9, 11.4, 11.9)); sled.position.set(Math.cos(b) * m.r, -s.y + 0.02, Math.sin(b) * m.r); sled.rotation.y = -b
        ships.forEach((o, i) => { o.position.y = -s.y; o.rotation.z = 0; o.rotation.x = 0.05 * Math.sin(i) * cold })
      },
      idle(t) { ships.forEach((o, i) => { o.position.y = -s.y + 0.008 * Math.sin(t * 1.3 + i * 2); o.rotation.x = 0.03 * Math.sin(t * 1.1 + i) }) },
      focus: 0.14, look: [0, 0.12, 0.25], walk: [[0, 0, 40]], photo: 7.2,
    })
  }

  // ---------- Vaxholm: a very strong wall ----------
  {
    const s = spot('vaxholm'), g = kit.live(root, s.x, s.y, s.z), stone = '#b9ada0', pale = '#cfc5b8', roof = '#4f535c', H = 0.32, sea = -s.y
    kit.disk(g, '#8a857c', 0.55, 0.13, 0, -0.1, 0, 0.5, 30); kit.disk(g, '#86a85c', 0.49, 0.015, 0, 0.025, 0, 0.48, 30)
    // Four walls around a yard, a round tower at the corner towards the sea, two rows of gun ports.
    const wall = (x: number, z: number, w: number, d: number) => { kit.box(g, stone, w, H, d, x, 0.03, z); kit.box(g, pale, w + 0.015, 0.02, d + 0.015, x, 0.03 + H * 0.52, z); kit.box(g, roof, w - 0.02, 0.05, d - 0.02, x, 0.03 + H, z) }
    wall(0, -0.26, 0.74, 0.13); wall(-0.31, 0, 0.12, 0.42); wall(0.31, 0, 0.12, 0.42)
    // The front has a hole in it from the start. It is a very well fitting piece of wall that sits in it.
    const HX = 0.02, HY = 0.2, R = 0.062; for (const [x, y, w, h] of [[-0.205, 0.03, 0.33, H], [0.225, 0.03, 0.29, H], [HX, 0.03, 0.125, HY - R - 0.03], [HX, HY + R, 0.125, H + 0.03 - HY - R]]) kit.box(g, stone, w, h, 0.12, x, y, 0.27); kit.box(g, pale, 0.755, 0.02, 0.13, 0, 0.036 + H * 0.15, 0.27); kit.box(g, roof, 0.72, 0.05, 0.1, 0, 0.03 + H, 0.27)
    const plug = kit.live(g, HX, HY - R, 0.27); kit.box(plug, stone, 0.125, R * 2, 0.12); kit.box(plug, '#3a3836', 0.03, 0.04, 0.012, 0, 0.045, 0.056)
    const exit = kit.live(g, HX, HY, -0.325); kit.disk(exit, '#2a2624', 0.055, 0.01, 0, 0, 0, 0.055, 9).rotation.x = -Math.PI / 2
    for (const y of [0.08, 0.22]) for (let i = 0; i < 7; i++) { const x = -0.33 + i * 0.105; if (Math.abs(x - HX) > 0.09) kit.box(g, '#3a3836', 0.03, 0.04, 0.012, x, y, 0.327) }
    const tower = kit.group(g, 0.36, 0, 0.26); kit.disk(tower, stone, 0.155, 0.42, 0, 0.0, 0, 0.145, 22); kit.disk(tower, pale, 0.158, 0.02, 0, 0.22, 0, 0.158, 22); kit.disk(tower, roof, 0.15, 0.07, 0, 0.42, 0, 0.06, 22); for (let i = 0; i < 9; i++) for (const y of [0.1, 0.27]) { const a = (i / 9) * TAU + 0.2, b = kit.box(tower, '#3a3836', 0.012, 0.045, 0.03, Math.cos(a) * 0.15, y, Math.sin(a) * 0.15); b.rotation.y = -a }
    flag(kit, g, -0.31, 0.38, -0.26, 0.5); const guards = [-0.2, 0.06, 0.2].map((x, i) => { const d = doll(kit, g, '#2a4a7a', { trousers: '#e8e4d8', hat: '#22242c', tall: true }); d.scale.setScalar(0.38); d.position.set(x, 0.4, 0.27); return { d, x, arms: [limb(kit, d, '#2a4a7a', -1), limb(kit, d, '#2a4a7a', 1)], i } })
    // The navy's own gunboat, and a guest on the rock in front who is not known for laughing.
    const cast = kit.live(g), boat = kit.live(cast); kit.area(boat, '#3f464e', [[-0.36, -0.1], [0.25, -0.12], [0.4, 0], [0.25, 0.12], [-0.36, 0.1]], { y: -0.03, h: 0.09, soft: false }); kit.box(boat, '#8a7a62', 0.6, 0.01, 0.17, -0.04, 0.06, 0); kit.box(boat, '#5a626b', 0.16, 0.12, 0.14, -0.12, 0.06, 0); kit.disk(boat, '#2a2d33', 0.035, 0.24, -0.2, 0.08, 0, 0.032, 12); const steam = smoke(kit, boat, [-0.2, 0.32, 0], 3, '#c9ccce')
    const gun = kit.live(boat, 0.12, 0.11, 0); kit.disk(gun, '#5a626b', 0.075, 0.06, 0, -0.05, 0, 0.07, 14); kit.rod(gun, '#23262c', [-0.03, 0.02, 0], [0.26, 0.05, 0], 0.024)
    const shot = kit.live(cast), puffs = [0, 1, 2, 3].map(() => { const q = kit.live(cast); kit.ball(q, '#f3f1ec', 0.09); return q }); kit.ball(shot, '#1f2126', 0.036)
    const pier = kit.live(cast, -0.62, sea, 0.5); kit.ball(pier, '#a59a90', 0.2, 0, 0, 0, 0.1, 0.16); const moltke = doll(kit, cast, '#2c3a56', { trousers: '#23262e', hair: '#e4e0d6', skin: '#efc6a6' }); moltke.position.set(-0.62, sea + 0.09, 0.5); moltke.scale.setScalar(0.8)
    kit.disk(moltke, '#2c3a56', 0.087, 0.05, 0, 0.475, 0, 0.094, 14); kit.disk(moltke, '#c8322c', 0.092, 0.02, 0, 0.475, 0, 0.092, 14); kit.box(moltke, '#1a1c22', 0.1, 0.01, 0.06, 0, 0.472, 0.08); for (let i = 0; i < 3; i++) kit.ball(moltke, '#f2c230', 0.011, 0.02, 0.2 + i * 0.045, 0.1 - i * 0.012); kit.ball(moltke, '#f2c230', 0.02, -0.045, 0.27, 0.075)
    const mouth = (pts: P3[]) => { const q = kit.live(moltke); kit.tube(q, '#8a4a3a', pts, 0.006); return q }, grim = mouth([[-0.03, 0.391, 0.079], [0, 0.397, 0.083], [0.03, 0.391, 0.079]]), smile = mouth([[-0.042, 0.408, 0.074], [-0.02, 0.392, 0.082], [0.02, 0.392, 0.082], [0.042, 0.408, 0.074]]), hands = [limb(kit, moltke, '#2c3a56', -1), limb(kit, moltke, '#2c3a56', 1)]
    const SHOT = [2.6, 5.4], at = V(HX, HY, 0.34), far = V(HX - 0.45, sea, -0.95), eye = kit.live(g)
    act('vaxholm', g, {
      seconds: 14,
      cues: [[0.3, () => sound.hiss({ from: 300, to: 500, dur: 1.5, vol: 0.07 })], ...SHOT.map((q): Cue => [q, () => { sound.note(26, { voice: 'organ', dur: 0.5, vol: 0.3 }); sound.hiss({ from: 1100, to: 80, dur: 0.7, vol: 0.4 }) }]), [3.05, () => { sound.note(79, { voice: 'glass', dur: 0.5, vol: 0.16 }); sound.note(50, { voice: 'wood', dur: 0.2, vol: 0.22 }); sparks.burst(V(s.x + at.x, s.y + at.y, s.z + at.z), { n: 10, colors: ['#b9ada0'], up: 0.5, speed: 0.5 }) }], [3.6, () => sound.tune('67:.5 72:1', { bpm: 260, voice: 'brass', vol: 0.09 })], [5.72, () => { sound.hiss({ from: 700, to: 90, dur: 1, vol: 0.35 }); sparks.burst(V(s.x + at.x, s.y + at.y, s.z + at.z), { n: 45, colors: ['#b9ada0', '#8a5a44', '#a86a50'], up: 1.1, speed: 1 }) }], [6.05, () => { sound.glide(500, 200, { dur: 0.3, vol: 0.09 }); sparks.burst(V(s.x + far.x, 0.05, s.z + far.z), { n: 26, colors: ['#ffffff', '#8ccfdd'], up: 1.8, speed: 0.6 }) }], [7.4, () => sound.note(43, { voice: 'brass', dur: 0.7, vol: 0.08 })], [9.4, () => sound.tune('60:.5 r:.5 64:.5 r:.5 67:2', { bpm: 200, voice: 'wood', vol: 0.13 })]],
      play(t) {
        // One shot bounces off, and they cheer. The next one does not.
        cast.visible = t > 0; const come = ramp(t, 0.1, 1.9) * (1 - ramp(t, 11.6, 13.4)); show(boat, hold(t, 0.05, 0.3, 13, 13.6)); boat.position.set(lerp(1.7, 0.5, come), sea + 0.02 + 0.006 * Math.sin(t * 2), lerp(0.15, 0.95, come)); boat.rotation.y = lerp(3.73, 2.1, ramp(come, 0.5, 1)); steam(t); gun.rotation.set(0, 0, 0); const kick = SHOT.reduce((m, q) => m + hop(t, q, q + 0.35), 0); gun.position.x = 0.12 - 0.05 * kick
        const mz = boat.position, tip = V(mz.x + Math.cos(boat.rotation.y) * 0.4, sea + 0.18, mz.z - Math.sin(boat.rotation.y) * 0.4)
        puffs.forEach((q, i) => { const n = t < 4.6 ? 0 : 1, k = part(t, SHOT[n], SHOT[n] + 1.5); q.visible = k > 0 && k < 1; q.position.set(tip.x - 0.1 * i * k, tip.y + 0.05 + 0.25 * k + 0.03 * i, tip.z - 0.08 * i * k); q.scale.setScalar(Math.max(0.01, (0.6 + 1.2 * k + i * 0.1) * (1 - k * k))) })
        // The ball: to the wall and down it with a splash, or right through.
        const a = part(t, SHOT[0], 3.05), b = part(t, 3.05, 3.55), c = part(t, SHOT[1], 5.72), e = part(t, 5.72, 6.05); shot.visible = (a > 0 && b < 1) || (c > 0 && e < 1)
        if (t < 4.5) shot.position.lerpVectors(b > 0 ? at : tip, b > 0 ? V(0.02, sea - 0.05, 0.72) : at, b > 0 ? b : a).add(V(0, b > 0 ? 0.2 * 4 * b * (1 - b) : 0.06 * 4 * a * (1 - a), 0)); else shot.position.lerpVectors(e > 0 ? at : tip, e > 0 ? far : at, e > 0 ? e : c)
        const hole = t > 5.72 && t < 12.4; plug.visible = !hole; plug.position.z = 0.27 + 0.2 * hold(t, 12.3, 12.41, 12.42, 13.1); exit.visible = t > 5.74 && t < 12.8
        guards.forEach(({ d, x, arms, i }) => { const glad = hold(t, 3.5, 3.7, 4.7, 5), down = hold(t, 6.6 + i * 0.1, 7 + i * 0.1, 10.5, 11); d.position.set(x, 0.4 + 0.05 * Math.abs(Math.sin(t * 8 + i)) * glad + 0.05 * boing(t, 5.74, 18, 4), 0.27); d.rotation.set(0.5 * down, (i - 1) * -0.9 * down, 0); arms.forEach((m, k) => m.rotation.set(-2.8 * glad, 0, (k ? 1 : -1) * (0.15 + 0.2 * glad))) })
        const him = hold(t, 0.4, 0.9, 12.9, 13.5), look = ramp(t, 7.6, 8.3) * (1 - ramp(t, 11.9, 12.8)); show(moltke, him, 0.8); show(pier, him); pier.position.y = sea; moltke.rotation.y = lerp(1.9, 0.1, look); const joy = t > 9.4 && t < 12.6; smile.visible = joy; grim.visible = !joy; moltke.scale.y *= 1 + 0.05 * boing(t, 9.4, 14, 4); hands.forEach((m, k) => m.rotation.set(0.35, 0, (k ? -1 : 1) * 0.25))
        eye.position.set(lerp(0.05, -0.6, look), lerp(0.2, 0.3, look), lerp(0.45, 0.5, look))
      },
      focus: 0.128, look: eye, walk: [[0, 4, 34], [7.4, 4, 34], [8.6, 4, 22, 0.5], [11.8, 4, 22, 0.5], [13, 4, 34]], photo: 5.95,
    })
  }

  // ---------- the white boats ----------
  {
    const s = spot('boats'), g = kit.live(root, s.x, s.y, s.z), sea = -s.y
    kit.disk(g, '#b7a79c', 0.46, 0.12, 0, -0.1, 0, 0.36, 26); kit.disk(g, '#86a562', 0.34, 0.02, -0.03, 0.01, -0.06, 0.32, 26); for (const [x, z, r] of [[0.3, 0.12, 0.1], [-0.34, 0.1, 0.09], [0.2, -0.3, 0.12]]) kit.ball(g, '#c2aa9b', r, x, 0, z, r * 0.5)
    const house = home(kit, g, 'falu', -0.12, -0.12, { w: 0.26, d: 0.34, h: 0.2, y: 0.02, turn: 0.15, i: 0 }); void house; flag(kit, g, 0.16, 0.02, -0.04, 0.46)
    for (const [x, z, h] of [[-0.3, -0.16, 0.5], [0.24, -0.18, 0.42]]) { const q = kit.group(g, x, 0.01, z); q.scale.setScalar(h); kit.disk(q, '#b5714a', 0.045, 0.72, 0, 0, 0, 0.03, 6); kit.ball(q, '#3f7350', 0.27, 0.03, 0.8, 0, 0.13); kit.ball(q, '#4a7f56', 0.18, -0.13, 0.66, 0.05, 0.09) }
    const pier = kit.group(g, 0.03, sea, 0.3); jetty(kit, pier, 0.42, 0.16); const TOP = sea + 0.1, END = 0.68
    // A little shelter, and the sign on its hinge.
    const hut = kit.group(g, -0.0, TOP, 0.36); kit.box(hut, WHITE, 0.02, 0.17, 0.12, -0.06, 0, 0); kit.box(hut, '#5b5560', 0.16, 0.015, 0.15, -0.0, 0.17, 0)
    const post = kit.group(g, 0.095, TOP, END - 0.02); kit.rod(post, '#8d949a', [0, 0, 0], [0, 0.32, 0], 0.01); const sign = kit.live(post, 0, 0.3, 0.012); kit.disk(sign, '#f7f7f2', 0.085, 0.012, 0, 0.1, 0.006, 0.085, 22).rotation.x = -Math.PI / 2; kit.disk(sign, '#d8402f', 0.05, 0.024, 0, 0.1, 0.012, 0.05, 20).rotation.x = -Math.PI / 2;
    const boat = steamer(kit, g, 0.92), puff = smoke(kit, boat, boat.funnel, 5), who = doll(kit, g, '#f2b62a', { trousers: '#2f4f7a', hair: '#d9b05a' }), arm = limb(kit, who, '#f2b62a', 1), bag = kit.live(who, -0.15, 0.02, 0.02); kit.box(bag, '#8a4a34', 0.09, 0.11, 0.14); kit.rod(bag, '#5b3024', [0, 0.11, -0.03], [0, 0.11, 0.03], 0.012)
    const dog = kit.live(g); kit.ball(dog, '#8a5a34', 0.03, 0, 0.06, 0, 0.03, 0.055); kit.ball(dog, '#8a5a34', 0.027, 0, 0.095, 0.05); kit.cone(dog, '#5b3a24', 0.012, 0.03, 0.014, 0.11, 0.045, 5); kit.cone(dog, '#5b3a24', 0.012, 0.03, -0.014, 0.11, 0.045, 5); for (const x of [-0.016, 0.016]) for (const z of [-0.035, 0.035]) kit.rod(dog, '#7a4e2c', [x, 0.05, z], [x, 0, z], 0.008); const tail = kit.live(dog, 0, 0.075, -0.05); kit.rod(tail, '#8a5a34', [0, 0, 0], [0, 0.05, -0.02], 0.008)
    const plank = kit.live(g); kit.box(plank, '#d9b27a', 0.075, 0.01, 0.2)
    // Once round the island: in from the east, along the end of the jetty, and out behind it. Slower where it stops.
    const RX = 1.06, RZ = END + 0.2, turn = (t: number) => { const a = part(t, 1.0, 5.2), b = part(t, 8.2, 13.6); return t < 6 ? (Math.PI / 2) * (1 - (1 - a) ** 1.7) : Math.PI / 2 + Math.PI * 1.5 * (b * b * (3 - 2 * b)) }, spotOn = (a: number) => V(Math.cos(a) * RX, sea + 0.025, Math.sin(a) * RZ)
    const pose = (t: number, wall: number) => {
      const a = turn(t), p = spotOn(a), d = spotOn(a + 0.01).sub(p); boat.position.copy(p); boat.position.y += 0.006 * Math.sin(wall * 1.6); boat.rotation.y = Math.atan2(-d.z, d.x); puff(wall, t > 1 && t < 13.4 && !(t > 5 && t < 8.3) ? 1 : 0.15)
      const up = hold(t, 1.8, 2.3, 6.5, 6.9); sign.rotation.x = 2.75 * (1 - up) + 0.12 * boing(t, 2.3, 22, 5)
      // Out of the door, down the jetty, up with the sign, and on board. The dog comes too.
      const walk = ramp(t, 0.3, 1.6), on = ramp(t, 7.1, 8), out = t > 0.2 && t < 13.2; who.visible = out; dog.visible = out; const step = (walk > 0 && walk < 1) || (on > 0 && on < 1) ? Math.abs(Math.sin(t * 11)) : 0
      const x0 = lerp(-0.1, 0.03, walk), z0 = lerp(0.07, END - 0.08, walk), aboard = t > 8; who.scale.setScalar(0.42 * hold(t, 0.2, 0.45, 12.6, 13.1) + 0.001); dog.scale.setScalar(1.1 * hold(t, 0.3, 0.55, 12.6, 13.1) + 0.001)
      if (aboard) { const c = Math.cos(boat.rotation.y), n = Math.sin(boat.rotation.y), put = (o: T.Object3D, u: number) => { o.position.set(p.x + c * u, p.y + 0.195, p.z - n * u) }; put(who, 0.36); put(dog, 0.29); who.rotation.y = boat.rotation.y + Math.PI / 2; dog.rotation.y = who.rotation.y }
      else { who.position.set(lerp(x0, -0.0, on), lerp(lerp(0.02, TOP + 0.003, ramp(t, 0.7, 1)), sea + 0.2, on) + 0.012 * step, lerp(z0, RZ, on)); face(who, t < 6.9 ? 0.4 * hold(t, 1.6, 1.9, 6.6, 7) + 0.05 : 0, 1); dog.position.set(who.position.x - 0.1 * (1 - on) + 0.0, who.position.y, who.position.z - 0.13 * (1 - 0.3 * on)); dog.rotation.y = 0 }
      arm.rotation.x = -2.6 * hold(t, 1.7, 2.1, 2.4, 2.9) - 2.7 * hold(t, 3.2, 3.5, 4.6, 5) - 2.5 * hold(t, 6.3, 6.5, 6.8, 7) - (aboard ? 2.7 * hold(t, 8.3, 8.7, 11.6, 12) : 0); arm.rotation.z = 0.35 * Math.sin(t * 9) * (hold(t, 3.3, 3.5, 4.6, 4.9) + hold(t, 8.4, 8.7, 11.6, 12)); tail.rotation.z = 0.7 * Math.sin(t * 22)
      show(plank, hold(t, 5.6, 5.9, 8, 8.2)); plank.position.set(0.0, TOP + 0.05, END + 0.09); plank.rotation.x = -0.25
    }
    act('boats', boat, {
      seconds: 14,
      cues: [[1.1, () => { for (const n of [50, 57, 62]) sound.note(n, { voice: 'brass', dur: 0.9, vol: 0.09 }) }], [2.3, () => sound.note(74, { voice: 'wood', dur: 0.1, vol: 0.22 })], [3.0, () => { for (const n of [50, 57, 62]) { sound.note(n, { voice: 'brass', dur: 0.25, vol: 0.09 }); sound.note(n, { voice: 'brass', dur: 0.25, vol: 0.09, delay: 0.4 }) } }], [3.4, () => sound.hiss({ from: 500, to: 260, dur: 2, vol: 0.1 })], [5.2, () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.2 })], [6.9, () => sound.note(67, { voice: 'wood', dur: 0.1, vol: 0.2 })], [7.2, () => sound.glide(500, 620, { dur: 0.12, vol: 0.07 })], [8.3, () => { for (const n of [50, 57, 62]) sound.note(n, { voice: 'brass', dur: 0.7, vol: 0.09 }) }], [8.8, () => sound.tune('62:.5 66:.5 69:.5 74 73:.5 71:.5 69 66:.5 67:.5 69 62:2', { bpm: 170, voice: 'brass', vol: 0.06 })]],
      play: (t) => pose(t, t), idle: (t) => pose(0, t), focus: 0.12, look: kit.live(g, 0.05, 0.2, 0.4), walk: [[0, 0, 32]], photo: 6.1,
    })
  }
  void floor; void pop
}

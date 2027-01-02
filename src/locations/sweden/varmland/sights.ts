// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll, face, flag, limb, show } from '../shared'
import { nearest } from '../land'
import { ground } from './ground'
import { birch, goose, log, manor, owl, rallyCar } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot, floor } = land

  // ---------- Mårbacka: the author meets her own hero ----------
  {
    const s = spot('marbacka'), g = kit.live(root, s.x, s.y, s.z), house = manor(kit, g); house.position.set(0, 0, -0.5)
    kit.area(g, '#dcc9a0', [[-0.16, -0.1], [0.16, -0.1], [0.2, 0.3], [0.5, 0.42], [0.5, 0.6], [0, 0.72], [-0.5, 0.6], [-0.5, 0.42], [-0.2, 0.3]], { y: 0, h: 0.014 }); kit.disk(g, '#7fa24a', 0.17, 0.02, 0, 0, 0.5, 0.17, 20); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; kit.ball(g, ['#c8402f', '#f2c230', '#e7ddea'][i % 3], 0.028, Math.cos(a) * 0.12, 0.03, 0.5 + Math.sin(a) * 0.12) }
    for (const [x, z] of [[-0.78, 0.15], [-0.86, 0.6], [0.88, 0.02], [0.84, 0.62]]) { const t = kit.tree(g, x, z, 0.52, 0, '#8a9a3e'); for (let i = 0; i < 8; i++) kit.ball(t, '#d8382a', 0.042, 0.29 * Math.cos(i * 2.4) * (0.7 + 0.3 * dice(i, 1)), 0.56 + 0.26 * dice(i, 2), 0.1 + 0.2 * Math.abs(Math.sin(i * 2.4))) }
    birch(kit, g, -0.95, -0.42, 0.95); birch(kit, g, 0.93, -0.5, 1.05)
    const night = owl(kit, g), cast = kit.live(g), ride = kit.live(cast), hero = goose(kit, ride, { coat: '#fbfaf6', belly: '#ffffff', wing: '#e4e2dc' }), flock = Array.from({ length: 6 }, () => goose(kit, cast))
    const boy = doll(kit, cast, '#3f78b5', { trousers: '#c9a03a', hair: '#e8c463' }), arms = [-1, 1].map((k) => limb(kit, boy, '#3f78b5', k)); kit.ball(boy, '#ffffff', 0.095, 0, 0.5, -0.01, 0.06); const tip = kit.cone(boy, '#ffffff', 0.07, 0.17, 0, 0.51, -0.02, 8); tip.rotation.x = -0.6
    const apple = kit.live(cast); kit.ball(apple, '#d8382a', 0.062, 0, 0.055, 0, 0.056); kit.rod(apple, '#6b4a35', [0, 0.1, 0], [0.012, 0.135, 0], 0.006)
    const selma = doll(kit, cast, '#5d3f6b', { skirt: '#5d3f6b', hair: '#b9aca0' }), hands = [-1, 1].map((k) => limb(kit, selma, '#5d3f6b', k)); kit.ball(selma, '#b9aca0', 0.05, 0, 0.55, -0.02); kit.ball(selma, '#fbf6ea', 0.05, 0, 0.35, 0.05, 0.03, 0.03)
    // The book opens on the lawn, as big as it became.
    const book = kit.live(cast, 0.42, 0.02, 0.62); book.rotation.set(0, -0.12, 0); const tilt = kit.group(book); tilt.rotation.x = 0.55; const pile = [-1, 1].map((k) => { const q = kit.live(tilt); kit.box(q, '#fbf6ea', 0.27, 0.05, 0.36, k * 0.14, 0.01, 0); for (let i = 0; i < 6; i++) kit.box(q, '#a59c8c', 0.19, 0.002, 0.008, k * 0.14, 0.061, -0.12 + i * 0.045); return q }); kit.box(tilt, '#2f5f9a', 0.6, 0.014, 0.4, 0, 0, 0)
    const picture = kit.live(tilt, -0.14, 0.066, 0); kit.box(picture, '#9fd0ea', 0.22, 0.003, 0.26); kit.box(picture, '#7fa24a', 0.22, 0.004, 0.09, 0, 0, 0.085); const mini = kit.group(picture, 0.0, 0.02, -0.03); kit.ball(mini, '#ffffff', 0.05, 0, 0, 0, 0.012, 0.024); kit.ball(mini, '#ffffff', 0.02, 0.065, 0, -0.012, 0.012, 0.014); kit.ball(mini, '#ffffff', 0.025, -0.005, 0, -0.045, 0.01, 0.04); kit.ball(mini, '#3f78b5', 0.018, 0, 0.012, -0.008)
    const sheets = Array.from({ length: 8 }, (_, i) => { const q = kit.live(cast); kit.box(q, '#fffdf5', 0.13, 0.004, 0.17); for (let k = 0; k < 4; k++) kit.box(q, '#8d8778', 0.09, 0.006, 0.007, 0, 0, -0.05 + k * 0.033); return { q, at: 8.2 + i * 0.33 } })
    const LAND = V(-0.42, 0.13, 0.66), PERCH = V(0.4, 0.93, -0.5), TREE = V(0.93, 0.92, -0.42), SPOT = V(-0.06, 0.016, 0.76), DOOR = V(0, 0.02, -0.02)
    act('marbacka', g, {
      seconds: 15.5,
      cues: [...[0.6, 1.1, 1.7, 2.2, 13.2, 13.7, 14.2].map((q, i): Cue => [q, () => { sound.glide(430 + (i % 3) * 40, 300, { dur: 0.22, vol: 0.07 }) }]), [3.9, () => sound.hiss({ from: 2600, to: 1600, dur: 0.12, vol: 0.1 })], [4.3, () => sound.hiss({ from: 2600, to: 1600, dur: 0.12, vol: 0.1 })], [4.7, () => { sound.glide(420, 330, { dur: 0.5, vol: 0.12 }) }], [5.25, () => { sound.glide(900, 1300, { dur: 0.3, vol: 0.08 }); sparks.burst(V(s.x + SPOT.x, s.y + 0.25, s.z + SPOT.z), { n: 16, colors: ['#8a623c', '#d9bf94', '#6b4629'], up: 0.9, speed: 0.6, gravity: 1.2 }) }], [5.9, () => sparks.burst(V(s.x + SPOT.x, s.y + 0.25, s.z + SPOT.z), { n: 12, colors: ['#8a623c', '#d9bf94'], up: 0.8, speed: 0.6, gravity: 1.2 })], [6.7, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.24 }); sound.note(55, { voice: 'wood', dur: 0.1, vol: 0.2, delay: 0.16 }) }], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Cue => [8.7 + i * 0.33, () => sound.note([64, 67, 71, 72, 76, 79, 83, 84][i], { voice: 'glass', dur: 0.4, vol: 0.1 })]), [11.6, () => { sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 190, voice: 'wood', vol: 0.14 }); sparks.burst(V(s.x + 0.42, s.y + 0.3, s.z + 0.6), { n: 22, colors: ['#ffe08a', '#ffffff', '#9fd0ea'], up: 1.1, speed: 0.7 }) }]],
      play(t) {
        // The geese come over, the boy drops in for an apple, the owl drops in for the boy, and the author has her book.
        cast.visible = t > 0
        flock.forEach((b, i) => { const side = i % 2 ? 1 : -1, n = Math.floor(i / 2) + 1, back = t > 9, k = back ? part(t, 12.6, 15.2) : part(t, 0.1, 3.4), x = lerp(back ? -3.4 : -3.2, 3.6, k) - n * 0.34 + (back ? 0.0 : 0), z = lerp(0.5, -0.3, k) + side * n * 0.27; show(b, back ? hold(t, 12.6, 12.9, 14.9, 15.2) : hold(t, 0.1, 0.4, 3.1, 3.4), 0.86); b.position.set(x, 1.25 + 0.04 * Math.sin(t * 5 + i), z); b.rotation.y = 0.1; b.flap(t * 11 + i) })
        // The white one leaves the others, lands, waits and goes back up.
        const down = ramp(t, 1.2, 2.8), up = ramp(t, 12.6, 14.6), stand = hold(t, 2.4, 2.9, 12.3, 12.8)
        ride.position.set(t < 8 ? lerp(-2.7, LAND.x, ramp(t, 0.2, 2.8)) : lerp(LAND.x, 2.9, up ** 1.3), t < 8 ? lerp(1.35, LAND.y, down) : LAND.y + 1.35 * ramp(t, 12.5, 14.2), t < 8 ? lerp(0.35, LAND.z, down) : lerp(LAND.z, -0.2, up)); ride.rotation.set(0, 0.5 * hold(t, 2.2, 3, 11.8, 12.6), t < 8 ? -0.35 * hold(t, 1.2, 1.7, 2.2, 2.7) : 0.4 * hold(t, 12.5, 12.8, 13.6, 14.4)); show(ride, hold(t, 0.1, 0.4, 14.7, 15.1), 1.15)
        hero.flap(t * 11); hero.fold(stand)
        // The boy: on the back, on the ground, in trouble, talking, and off again.
        const off = ramp(t, 2.9, 3.6), on = ramp(t, 11.9, 12.4), seat = V(ride.position.x + 0.02, ride.position.y + 0.06, ride.position.z), here = SPOT.clone(); here.x += 0.05 * Math.sin(t * 23) * hold(t, 5.1, 5.2, 6.4, 6.6)
        const at = t < 8 ? seat.clone().lerp(here, off) : here.clone().lerp(seat, on); at.y += 0.2 * (hop(t, 2.9, 3.6) + hop(t, 11.9, 12.4)) + 0.02 * Math.abs(Math.sin(t * 9)) * hold(t, 8, 8.2, 11, 11.2); boy.position.copy(at); show(boy, hold(t, 0.1, 0.4, 14.7, 15.1), 0.54); face(boy, t < 2.9 || t > 12.4 ? 1 : lerp(0.3, 1, ramp(t, 7.4, 7.8)), t < 2.9 || t > 12.4 ? 0.05 : lerp(1, -0.2, ramp(t, 7.4, 7.8)))
        const fear = hold(t, 5.1, 5.3, 6.6, 6.9), talk = hold(t, 7.9, 8.2, 11, 11.3); arms.forEach((a, i) => a.rotation.set(-1.4 * hold(t, 3.6, 3.8, 4.8, 5) - 2.8 * fear - (1.4 + 0.7 * Math.sin(t * 7 + i * 2)) * talk, 0, (i ? 1 : -1) * (0.3 * fear + 0.4 * talk)))
        show(apple, hold(t, 3, 3.3, 14.6, 15)); apple.position.set(SPOT.x + 0.04, 0.014, SPOT.z + 0.11); apple.scale.multiplyScalar(1 - 0.2 * ramp(t, 3.8, 4.6))
        // The owl.
        const dive = ramp(t, 4.65, 5.2), flee = ramp(t, 6.8, 7.7), back = ramp(t, 14.4, 15.2), over = V(SPOT.x + 0.04 * Math.sin(t * 17), 0.23 + 0.05 * Math.sin(t * 13), SPOT.z), fly = hold(t, 4.6, 4.75, 7.5, 7.7) + hold(t, 14.35, 14.5, 15.05, 15.2)
        night.position.copy(PERCH.clone().lerp(over, dive).lerp(TREE, flee).lerp(PERCH, back)); night.position.y += 0.3 * Math.sin(Math.PI * flee) * (flee < 1 ? 1 : 0); night.wing(fly, t * 20); night.rotation.y = 0.5 * Math.sin(t * 9) * hold(t, 5.1, 5.3, 6.6, 6.8); night.head.rotation.y = 0.5 * hold(t, 1.4, 1.8, 3.6, 4) - 0.7 * hold(t, 7.9, 8.3, 13.8, 14.2)
        // The author, in a hurry.
        house.door.rotation.y = -1.7 * hold(t, 5.2, 5.5, 6.6, 7); const run = ramp(t, 5.5, 6.7), home = ramp(t, 14.2, 15.2), sx = lerp(DOOR.x, 0.2, run), sz = lerp(DOOR.z, 0.6, run); show(selma, hold(t, 5.3, 5.6, 14.9, 15.3), 0.66); selma.position.set(sx, 0.018 + 0.03 * Math.abs(Math.sin(t * 13)) * hold(t, 5.5, 5.6, 6.6, 6.7) + 0.05 * hop(t, 11.5, 11.8), lerp(sz, 0.5, home)); face(selma, t < 7 ? -0.35 : lerp(-0.9, 0.25, hold(t, 11.3, 11.7, 12.2, 12.6)), t < 7 ? 1 : 0.35)
        const wave = hold(t, 12.9, 13.2, 14.2, 14.6), shoo = hold(t, 6, 6.2, 6.9, 7.3); hands.forEach((a, i) => a.rotation.set(-(1.6 + 0.8 * Math.sin(t * 15 + i * 3)) * shoo - 1.5 * hold(t, 7.6, 8, 11, 11.4) * (i ? 0.4 : 0.6) - (i ? 2.7 : 0) * wave, 0, (i ? 1 : -1) * (0.3 * shoo + (i ? 0.4 + 0.5 * Math.sin(t * 9) : 0) * wave)))
        show(book, pop(part(t, 7.7, 8.2)) * (1 - ramp(t, 14.5, 15))); const thick = ramp(t, 8.5, 11.4); pile.forEach((q) => q.scale.set(1, lerp(0.25, 1.3, thick), 1)); picture.position.y = 0.01 + 0.052 * lerp(0.25, 1.3, thick); show(picture, pop(part(t, 11.4, 11.9))); mini.rotation.y = 0.1 * Math.sin(t * 5)
        sheets.forEach(({ q, at: a }, i) => { const k = part(t, a, a + 0.95); show(q, k > 0 && k < 1 ? Math.min(1, k * 6) * lerp(0.6, 1.2, k) : 0); q.position.set(lerp(SPOT.x, 0.42 + (i % 2 ? 0.13 : -0.13), k), 0.22 + 0.5 * Math.sin(Math.PI * k) - 0.1 * k, lerp(SPOT.z, 0.62, k)); q.rotation.set(0.5, t * 3 * (1 - k), 0.6 * Math.sin(t * 6 + i)) })
      },
      idle(t) { night.head.rotation.y = 0.9 * Math.sin(t * 0.5) ** 3; night.wing(0) }, focus: 0.105, look: [0, 0.4, 0.3], walk: [[0, 4, 31]], photo: 5.7,
    })
  }

  // ---------- Colin's Crest ----------
  {
    const s = spot('crest'), g = kit.live(root, s.x, s.y, s.z), TOP = -0.5, ROAD = 0.22, bump = (x: number) => 0.26 * Math.exp(-(((x - TOP) / (x < TOP ? 0.42 : 0.24)) ** 2))
    // One sheet of ground with the road laid over the bump. The winter one lies on top of it, with banks where the plough has been.
    const sheet = (p: T.Object3D, winter: boolean) => {
      const NX = 56, NZ = 26, L = winter ? 1.27 : 1.24, up = (x: number, z: number) => { const r = Math.hypot(x, z) / L, side = Math.abs(z - ROAD), k = 1 - ramp(side, 0.17, 0.62); let y = bump(x) * (0.25 + 0.75 * k) * (1 - ramp(r, 0.75, 1)); if (winter) y += 0.022 + 0.075 * Math.exp(-(((side - 0.225) / 0.05) ** 2)) * (1 - ramp(r, 0.8, 1)) - 0.05 * ramp(r, 0.93, 1); else y += 0.012 - 0.03 * ramp(r, 0.93, 1); return y }
      const pos: number[] = [], col: number[] = [], c = new T.Color(), P = (i: number, j: number): P2 => { const x = (i / NX) * 2 - 1, z = (j / NZ) * 2 - 1; return [x * L * Math.sqrt(1 - (z * z) / 2), z * L * Math.sqrt(1 - (x * x) / 2)] }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) for (const tri of [[P(i, j), P(i, j + 1), P(i + 1, j)], [P(i + 1, j), P(i, j + 1), P(i + 1, j + 1)]]) { const mz = (tri[0][1] + tri[1][1] + tri[2][1]) / 3 - ROAD, d = dice(i, j); c.set(winter ? (Math.abs(mz) < 0.155 ? '#dfe9ee' : d > 0.5 ? '#f7fbfd' : '#eef5f9') : Math.abs(mz) < 0.155 ? (d > 0.5 ? '#a08f78' : '#9b8b74') : ['#8a9447', '#929849', '#848f46'][Math.floor(dice(i >> 2, j >> 2) * 3)]); for (const [x, z] of tri) { pos.push(x, up(x, z), z); col.push(c.r, c.g, c.b) } }
      kit.mesh(p, kit.colored(pos, col), '#ffffff'); return up
    }
    const dirt = sheet(g, false), pine = (p: T.Object3D, snow: boolean) => { for (const [x, z, h] of [[-1.12, -0.42, 0.62], [-0.86, -0.78, 0.8], [-0.4, -0.98, 0.72], [0.05, -1.05, 0.85], [0.5, -0.98, 0.7], [0.88, -0.76, 0.8], [1.12, -0.42, 0.6], [-1.12, 0.36, 0.42], [-0.3, 1.1, 0.26], [0.22, 1.12, 0.22], [1.13, 0.4, 0.42]]) kit.spruce(p, x, z, h, 0, { snow, color: '#27543e' }) }
    const green = kit.live(g); pine(green, false); const board = kit.group(g, TOP - 0.02, dirt(TOP, -0.2) - 0.01, -0.22); for (const x of [-0.24, 0.24]) kit.rod(board, '#8a6a4c', [x, 0, 0], [x, 0.3, 0], 0.013); kit.sign(board, 'COLIN’S CREST', 0.115, 0, 0.27, 0.016, { bg: '#1f3f7a', ink: '#ffffff', font: '900 84px system-ui, sans-serif' }).scale.x = 0.7
    const cast = kit.live(g), white = kit.live(cast), up = sheet(white, true); pine(white, true); const flakes = [0, 1, 2, 3].map((k) => { const q = kit.live(cast); for (let i = 0; i < 16; i++) kit.ball(q, '#ffffff', 0.013, (dice(i, k) - 0.5) * 2.3, dice(i, k + 9) * 0.6, (dice(i, k + 5) - 0.6) * 1.9); return q })
    const COATS = ['#e2702e', '#2f6fae', '#d8402f', '#4f9a4c', '#f2c230', '#7a4a94', '#e0679a', '#26324f'], fans = Array.from({ length: 17 }, (_, i) => { const front = i > 12, x = front ? [-0.86, -0.7, 0.7, 0.86][i - 13] : -1.0 + i * 0.165, z = front ? 0.74 : -0.3 - 0.14 * (i % 2), d = doll(kit, cast, COATS[i % 8], { trousers: '#2b2f3a', hat: undefined, hair: '#6d4630' }); kit.ball(d, COATS[(i + 3) % 8], 0.098, 0, 0.475, -0.012, 0.07); kit.ball(d, '#ffffff', 0.03, 0, 0.56, -0.01); return { d, x, z, arm: limb(kit, d, COATS[i % 8], 1), i } })
    const waves = [0, 1, 2].map((i) => { const q = kit.live(cast), f = i === 1 ? kit.flag(q, 0, 0, 0, { h: 0.62 }) : i ? kit.flag(q, 0, 0, 0, { h: 0.62, field: '#ffffff', edge: '#1f4f9a', cross: '#1f4f9a' }) : flag(kit, q, 0, 0, 0, 0.62); f.scale.setScalar(0.62); return q })
    const cars = [['#2f5fae', '#f2c230', '3'], ['#f3f4f5', '#d8402f', '20'], ['#d8402f', '#ffffff', '34']].map(([a, b, n]) => rallyCar(kit, cast, a, b, n))
    // Where they came down, in metres. The scene is as long as the record.
    const M = 1.42 / 45, JUMPS = [{ on: 1.5, m: 36, air: 0.95 }, { on: 4, m: 44, air: 1.1 }, { on: 6.6, m: 45, air: 2.5 }], marks = JUMPS.map(({ m }, i) => { const q = kit.live(cast); kit.rod(q, '#d8402f', [0, 0, 0], [0, 0.3, 0], 0.011); kit.sign(q, `${m} m`, 0.15, 0, 0.36, 0, { bg: i === 2 ? '#fbcb16' : '#ffffff', ink: '#17181f', font: '900 96px system-ui, sans-serif' }).scale.x = 0.85; return q })
    act('crest', g, {
      seconds: 14,
      cues: [[0.2, () => sound.hiss({ from: 1800, to: 500, dur: 1.1, vol: 0.09 })], ...JUMPS.flatMap(({ on, m, air }, i): Cue[] => { const lift = on + 0.75, drop = lift + air, x = TOP + m * M; return [[on, () => sound.glide(90, 260, { dur: 0.75, vol: 0.13 })], [lift, () => { sound.glide(300, i === 2 ? 180 : 240, { dur: air, vol: 0.07 }); sparks.burst(V(s.x + TOP, s.y + 0.26, s.z), { n: 26, colors: ['#ffffff', '#eaf3f8'], up: 1.2, speed: 0.9 }) }], [drop, () => { sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.28 }); sound.hiss({ from: 900, to: 200, dur: 0.5, vol: 0.2 }); sparks.burst(V(s.x + x, s.y + 0.06, s.z), { n: i === 2 ? 60 : 34, colors: ['#ffffff', '#eaf3f8'], up: 1.5, speed: 1.3 }) }], [drop + 0.45, () => sound.note([67, 72, 79][i], { voice: 'brass', dur: 0.4, vol: 0.1 })]] }), [10.4, () => { sound.tune('67:.5 72:.5 76:.5 79:.5 76:.5 79:2', { bpm: 230, voice: 'brass', vol: 0.12 }); sparks.burst(V(s.x + TOP + 1.42, s.y + 0.6, s.z - 0.3), { n: 34, colors: ['#fbcb16', '#1267a8', '#ffffff'], up: 1.6, speed: 1 }) }]],
      play(t) {
        // Snow comes, people come, and then three cars that would rather be aeroplanes.
        cast.visible = t > 0; const snow = hold(t, 0.1, 0.9, 13.1, 13.8); show(white, snow > 0 ? 1 : 0); white.scale.set(lerp(0.3, 1, snow), Math.max(0.01, snow), lerp(0.3, 1, snow)); green.visible = snow < 0.35
        flakes.forEach((q, k) => { const f = (t * 0.42 + k * 0.25) % 1; show(q, hold(t, 0.2, 0.7, 12.6, 13.2)); q.position.set(0.12 * Math.sin(t + k), 1.25 - 1.25 * f, 0); q.scale.setScalar(q.visible ? Math.min(1, 4 * f, 5 * (1 - f)) || 0.01 : 0.01) })
        const cheer = JUMPS.reduce((m, { on, air }) => m + hold(t, on + 0.75, on + 0.95, on + 0.75 + air + 0.5, on + 1.1 + air + 0.5), 0) + hold(t, 10.3, 10.5, 12.4, 12.7)
        const lead = JUMPS.findIndex(({ on, air }) => t < on + air + 1.5), sight = lead < 0 ? 0.9 : cars[lead].position.x
        fans.forEach(({ d, x, z, arm, i }) => { show(d, hold(t, 0.5 + i * 0.03, 0.9 + i * 0.03, 12.7, 13.1), 0.54); d.position.set(x, up(x, z) - 0.005 + 0.06 * Math.abs(Math.sin(t * 8 + i)) * Math.min(1, cheer), z); face(d, (t > 1.5 ? sight : 0) - x, (ROAD - z) * 1.2); arm.rotation.x = -2.8 * Math.min(1, cheer); arm.rotation.z = 0.3 * Math.sin(t * 9 + i) })
        waves.forEach((q, i) => { show(q, hold(t, 0.7, 1.1, 12.7, 13.1)); const f = fans[[2, 6, 10][i]]; q.position.set(f.x + 0.045, up(f.x, f.z) + 0.1 + 0.05 * Math.abs(Math.sin(t * 8 + i)) * Math.min(1, cheer), f.z + 0.04); q.rotation.set(0, 0.25 * Math.sin(t * 4 + i), 0.12 * Math.sin(t * 5 + i)) })
        cars.forEach((c, i) => {
          const { on, m, air } = JUMPS[i], lift = on + 0.75, drop = lift + air, gone = drop + 0.75, end = TOP + m * M
          show(c, t > on - 0.05 && t < gone ? Math.min(1, part(t, on - 0.05, on + 0.15), 1 - part(t, gone - 0.12, gone)) : 0, 1.45); let x: number, y: number, tilt = 0
          if (t < lift) { const k = part(t, on, lift); x = lerp(-1.25, TOP, k); y = up(Math.max(x, -1.1), ROAD); tilt = Math.atan2(bump(x + 0.05) - bump(x - 0.05), 0.1) }
          else if (t < drop) { const k = part(t, lift, drop); x = lerp(TOP, end, k); const from = up(TOP, ROAD), to = up(end, ROAD); y = lerp(from, to, k) + (0.3 + 0.05 * i) * 4 * k * (1 - k); tilt = lerp(0.36, -0.34, k) }
          else { const k = part(t, drop, gone); x = lerp(end, 1.3, k); y = up(Math.min(1.1, x), ROAD) + 0.03 * Math.abs(boing(t, drop, 14, 5)); tilt = 0.16 * boing(t, drop, 16, 5) }
          c.position.set(x, y, ROAD + 0.03 * Math.sin(i * 2)); c.rotation.set(0.05 * Math.sin(t * 6) * hold(t, lift, lift + 0.2, drop - 0.2, drop), 0.1 * Math.sin(t * 11 + i) * (t < lift ? 1 : 0), tilt); c.spin(t * 30)
        })
        marks.forEach((q, i) => { const { on, m, air } = JUMPS[i], a = on + 0.75 + air + 0.35, k = pop(part(t, a, a + 0.4)), x = TOP + m * M; show(q, t > a ? k * (1 - ramp(t, 12.6, 13)) : 0, i === 2 ? 1 + 0.25 * hold(t, 10.3, 10.6, 12.2, 12.5) : 0.85); const z = [0.54, 0.54, 0.5][i]; q.position.set(x + [-0.1, 0.02, 0.02][i], up(x, z) - 0.02, z); const next = [4.0 + 1.6, 6.6 + 3.1, 99][i]; q.scale.multiplyScalar(Math.max(0.01, 1 - ramp(t, next, next + 0.25))); q.visible = q.visible && t < next + 0.25 })
      },
      focus: 0.1, look: [0.0, 0.32, 0.15], walk: [[0, 4, 33]], photo: 8.3,
    })
  }

  // ---------- a raft of your own ----------
  {
    const s = spot('raft'), way = land.way('klaralven'), d0 = nearest(way, s), g = kit.live(root, s.x, s.y, s.z), FROM = d0 - 1.1, TO = d0 + 5
    // Here the river is wide and lazy. The ribbon of the map lies under this one.
    const wide = (d: number) => lerp(0.16, 0.29, hold(d, FROM, FROM + 0.8, TO - 0.8, TO)), pts = Array.from({ length: Math.ceil((TO - FROM) / 0.08) + 1 }, (_, i) => FROM + i * 0.08), level = (d: number) => { let y = 0; for (let k = -4; k <= 4; k++) y += Math.max(way.at(d + k * 0.1).y, floor(way.at(d + k * 0.1).x, way.at(d + k * 0.1).z)); return y / 9 + 0.045 }
    { const pos: number[] = [], ix: number[] = []; pts.forEach((d, i) => { const a = way.at(d), y = level(d); for (const k of [-1, 1]) pos.push(a.x - a.dz * k * wide(d), y, a.z + a.dx * k * wide(d)); if (i < pts.length - 1) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } }); const m = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); m.computeVertexNormals(); kit.mesh(root, m, kit.water('#2b6f93', '#8fcbd6')) }
    // Beaches on the inside of the bends.
    for (const k of ['bend1', 'bend2', 'bend3', 'raft'] as const) { const b = spot(k), q = way.at(nearest(way, b)), a = Math.atan2(q.z - b.z, q.x - b.x), r = b.r; for (const [o, w, c] of [[0.62, 0, '#d6c08e'], [0.5, 0.5, '#dfcb9a'], [0.5, -0.5, '#dfcb9a']] as const) kit.ball(root, c, r * (w ? 0.36 : 0.5), b.x + Math.cos(a + w) * r * o, b.y - 0.006, b.z + Math.sin(a + w) * r * o, 0.016) }
    const near = way.at(d0), out = Math.atan2(near.z - s.z, near.x - s.x), bank = (o: number, along: number) => V(near.x - s.x + -Math.cos(out) * o - Math.sin(out) * along, 0.02, near.z - s.z - Math.sin(out) * o + Math.cos(out) * along), lie = Math.atan2(-near.dz, near.dx)
    // The pile that waits for the next crew.
    const pile = kit.live(g), heap = bank(0.62, 0); pile.position.copy(heap); pile.rotation.y = lie; const rows = [5, 4, 3, 2].flatMap((n, y) => Array.from({ length: n }, (_, i) => [y, (i - (n - 1) / 2) * 0.058])), logs = rows.map(([y, z], i) => { const o = log(kit, pile, 0.46, 0.029, i); o.position.set(0, 0.03 + y * 0.05, z); return { o, y0: 0.03 + y * 0.05, z0: z } }); for (const x of [-0.19, 0.19]) for (const z of [-0.17, 0.17]) kit.rod(pile, '#6b4a35', [x, 0, z], [x, 0.12, z], 0.012)
    const post = kit.group(g, bank(0.62, 0.42).x, 0, bank(0.62, 0.42).z); kit.rod(post, '#8a6a4c', [0, 0, 0], [0, 0.26, 0], 0.013)
    const cast = kit.live(root), raft = kit.live(cast), parts = Array.from({ length: 14 }, (_, i) => { const cross = i >= 5 && i < 9, o = log(kit, raft, cross ? 0.36 : 0.46, 0.029, i), n = cross ? i - 5 : i < 5 ? i : i - 9; o.position.set(cross ? -0.17 + n * 0.113 : 0, i < 5 ? 0 : cross ? 0.05 : 0.1, cross ? 0 : (n - 2) * 0.074); if (cross) o.rotation.y = Math.PI / 2; return o })
    const ropes = kit.live(raft); for (const x of [-0.17, 0.17]) for (const z of [-0.148, 0, 0.148]) for (const k of [-0.6, 0.6]) { const r = kit.ring(ropes, '#f3e2b4', 0.062, 0.008, x, 0.05, z); r.rotation.y = k; r.scale.y = 1.35 }
    const tent = kit.live(raft, -0.1, 0.13, 0); const cloth = kit.cut(tent, '#e2702e', [[-0.1, 0], [0.1, 0], [0, 0.15]], 0.19); cloth.rotation.y = Math.PI / 2; const flap = kit.cut(tent, '#7a3a1c', [[-0.045, 0], [0.045, 0], [0, 0.1]], 0.194); flap.rotation.y = Math.PI / 2
    const pan = kit.live(raft, 0.1, 0.13, 0.09); kit.disk(pan, '#8f8a80', 0.045, 0.012); kit.disk(pan, '#2f3036', 0.03, 0.03, 0, 0.012, 0, 0.034, 12)
    const crew = ['#2f6fae', '#d8402f', '#f2c230'].map((c, i) => { const d = doll(kit, cast, c, { trousers: '#3a4660', hair: ['#e2c069', '#6d4630', '#3a2b22'][i] }); if (i < 2) kit.ball(d, ['#f3efe4', '#2f5a3f'][i], 0.1, 0, 0.485, -0.01, 0.06); const l = [-1, 1].map((k) => limb(kit, d, c, k)); return { d, l, i } }), pole = kit.live(cast); kit.rod(pole, '#c9a26e', [0, -0.32, 0], [0, 0.4, 0], 0.011)
    const BUILD = d0 + 0.05, GO = 6, STOP = 13.2, along = (t: number) => lerp(BUILD, TO - 0.75, part(t, GO, STOP) ** 1.15), rolls = 7
    const place = (o: T.Object3D, d: number, up = 0, side = 0) => { const a = way.at(d), b = way.at(d + 0.12), c = way.at(d - 0.12); o.position.set(a.x - a.dz * side, level(d) + up, a.z + a.dx * side); o.rotation.set(0, Math.atan2(-(b.z - c.z), b.x - c.x), 0) }, guide = kit.live(cast), seat = new T.Vector3()
    act('raft', g, {
      seconds: 15,
      cues: [...Array.from({ length: rolls }, (_, i): Cue => [1.6 + i * 0.38, () => { sound.note(43 + (i % 3) * 3, { voice: 'wood', dur: 0.12, vol: 0.2 }); sound.hiss({ from: 900, to: 300, dur: 0.3, vol: 0.13 }); const q = way.at(BUILD); sparks.burst(V(q.x, level(BUILD) + 0.05, q.z), { n: 14, colors: ['#ffffff', '#a9dbe6'], up: 0.9, speed: 0.5 }) }]), [4.7, () => sound.glide(200, 420, { dur: 0.4, vol: 0.07 })], [5.3, () => sound.tune('60:.5 64:.5 67:.5', { bpm: 220, voice: 'wood', vol: 0.15 })], [6.4, () => sound.tune('67:1 71:.5 74:1.5 72:.5 71:.5 69:1 67:2 69:1 71:.5 72:1.5 71:.5 69:.5 67:3', { bpm: 116, voice: 'glass', vol: 0.09 })], [9, () => sound.hiss({ from: 500, to: 350, dur: 2.5, vol: 0.05 })], [13.3, () => { sound.hiss({ from: 700, to: 250, dur: 0.6, vol: 0.12 }); sound.tune('67:.5 72:1', { bpm: 200, voice: 'wood', vol: 0.14 }) }]],
      play(t) {
        // Roll them in, tie them up, put up the tent, and let the river do the rest.
        cast.visible = t > 0; const gone = 1 - ramp(t, 14.2, 14.7)
        logs.forEach(({ o, y0, z0 }, i) => { const n = 13 - i, k = part(t, 0.9 + n * 0.19, 1.6 + n * 0.19), again = ramp(t, 14.3 + i * 0.02, 14.6 + i * 0.02), k2 = k * k; o.visible = t < 0.01 || k < 1 || again > 0; if (again > 0) { o.position.set(0, y0, z0); o.rotation.x = 0; o.scale.setScalar(Math.max(0.01, again)); return } o.scale.setScalar(1); const a = way.at(BUILD), dx = a.x - s.x - heap.x, dz = a.z - s.z - heap.z, side = Math.hypot(dx, dz) * Math.sign(dx * Math.sin(lie) + dz * Math.cos(lie) || 1); o.position.set(0, lerp(y0, level(BUILD) - s.y, k) + 0.06 * Math.sin(Math.PI * k), lerp(z0, side, k2)); o.rotation.x = 9 * k2 * Math.sign(side) })
        const d = along(t), bob = 0.012 * Math.sin(t * 2.1); place(raft, d, 0.012 + bob); raft.rotation.z = 0.02 * Math.sin(t * 1.7); raft.visible = t > 1.4; raft.scale.setScalar(Math.max(0.01, gone))
        parts.forEach((o, i) => { const at = 1.55 + i * 0.19; show(o, t > at ? 1 : 0) ; const k = pop(part(t, at, at + 0.35)); if (o.visible) o.scale.set(1, k, k) }); show(ropes, pop(part(t, 4.4, 4.9))); show(tent, pop(part(t, 4.9, 5.4))); show(pan, pop(part(t, 5.2, 5.5)))
        crew.forEach(({ d: o, l, i }) => {
          // On the bank first, then aboard: one with the pole, one by the pan, one with nothing to do.
          const spotOn = [[-0.18, 0.115], [0.17, 0.0], [0.02, -0.1]][i], land0 = bank(0.36 + 0.1 * (i % 2), (i - 1) * 0.24), aboard = ramp(t, 5.3 + i * 0.15, 5.8 + i * 0.15), a = raft.rotation.y, bx = raft.position.x + Math.cos(a) * spotOn[0] + Math.sin(a) * spotOn[1], bz = raft.position.z - Math.sin(a) * spotOn[0] + Math.cos(a) * spotOn[1], work = hold(t, 0.7, 1, 4.2, 4.6), sit = i ? ramp(t, 6.2, 6.8) * (1 - ramp(t, 13.1, 13.5)) : 0
          show(o, hold(t, 0.2 + i * 0.1, 0.6 + i * 0.1, 14.2, 14.7), 0.5); seat.set(bx, raft.position.y + 0.125 - 0.075 * sit, bz); o.position.set(lerp(s.x + land0.x, seat.x, aboard), lerp(s.y + land0.y, seat.y, aboard) + 0.12 * hop(t, 5.3 + i * 0.15, 5.8 + i * 0.15) + 0.02 * Math.abs(Math.sin(t * 8 + i)) * work, lerp(s.z + land0.z, seat.z, aboard))
          if (t < 5.4) face(o, near.x - s.x - land0.x, near.z - s.z - land0.z); else o.rotation.y = a + [Math.PI / 2, Math.PI / 2 + 0.7, -0.5][i] + 0.25 * Math.sin(t * 0.8 + i)
          const cheer = hold(t, 13.2, 13.4, 14.1, 14.4) + (i === 2 ? hold(t, 8, 8.3, 9.6, 10) : 0); l.forEach((m, j) => m.rotation.set(-(1.1 + 0.5 * Math.sin(t * 8 + i)) * work - 2.7 * Math.min(1, cheer) - (i === 0 ? 1.25 * hold(t, 6, 6.3, 12.9, 13.1) : 0), 0, (j ? 1 : -1) * 0.25 * Math.min(1, cheer)))
        })
        guide.position.copy(raft.position).lerp(V(s.x + bank(0.3, 0).x, s.y, s.z + bank(0.3, 0).z), 1 - ramp(t, 4.4, 6.4)); show(pole, hold(t, 5.9, 6.2, 13, 13.3)); pole.position.set(crew[0].d.position.x + 0.1 * Math.sin(crew[0].d.rotation.y), crew[0].d.position.y + 0.12, crew[0].d.position.z + 0.1 * Math.cos(crew[0].d.rotation.y)); pole.rotation.set(0.16 * Math.sin(t * 1.5), 0, 0.2 + 0.1 * Math.sin(t * 1.5))
      },
      focus: 0.088, look: guide, walk: [[0, 0, 44]], photo: 8.8,
    })
  }
}

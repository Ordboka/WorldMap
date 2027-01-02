// The big things of Kiruna, and what they do when somebody reads about them.
import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll, face, limb, show } from '../../shared'
import { kirunaChurch, trailers } from '../models'
import { BEDROOM, NEW, SQUARE, TOWER, level, route } from './land'
import { bellTower, clockTower, loader, lumps } from './models'
import { DESK, DRIFT, TUNNEL, WALL } from './mountain'
import place from './location'

export type Cue = [number, () => void]
export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number; stage: T.Group }
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
const COATS = ['#2f6fae', '#d8402f', '#e8b63e', '#3f7a5c', '#7a4a94', '#c96a3c', '#f4f1ea', '#e0679a', '#5a8fa8', '#b8322c'], HATS = ['#d8402f', '#f4f1ea', '#2f5a86', '#e8b63e']
/** Somebody dressed for minus twenty. */
const local = (world: Stage, p: T.Object3D, i: number, size = 0.5) => { const d = doll(world.kit, p, COATS[i % 10], { hat: HATS[(i * 3) % 4], hair: ['#e2c069', '#6d4630', '#c9c5bd'][i % 3], skirt: i % 5 === 2 ? '#3a4660' : undefined, trousers: '#333a52' }); d.scale.setScalar(size); return d }

export function sights(world: Stage) { church(world); mine(world); clock(world); streets(world) }

// ---------- the church that took the road ----------
function church(world: Stage) {
  const { kit, root, sound, sparks, act } = world, road = route(), y0 = level(NEW), SIZE = 0.82, UP = 0.125, L = road.long
  kit.box(root, '#aeb7d2', 1.05, 0.03, 1.02, NEW[0], y0 - 0.012, NEW[1]); const tower = kit.group(root, NEW[0] - 0.78, y0, NEW[1] - 0.52), bells = bellTower(kit, tower)
  const g = kit.live(root), load = kit.live(g), aim = kit.live(g, 0, 0.75, 0); kirunaChurch(kit, load, SIZE)
  const cast = kit.live(root), rig = trailers(kit, cast), pilot = doll(kit, cast, '#f2d21f', { hat: '#ffffff', trousers: '#2b3a5a' }), hands = limb(kit, pilot, '#f2d21f', 1), box = kit.live(pilot, 0, 0.2, 0.14), sip = kit.live(hands, 0.02, -0.19, 0); kit.box(box, '#23222a', 0.14, 0.05, 0.07); kit.rod(box, '#d8402f', [0, 0.05, 0], [0, 0.09, 0], 0.012)
  const mug = (p: T.Object3D, k = 1) => { kit.disk(p, '#ffffff', 0.032 * k, 0.06 * k, 0, -0.01, 0.02, 0.038 * k, 9); kit.disk(p, '#5b3a26', 0.033 * k, 0.005, 0, 0.05 * k, 0.02, 0.033 * k, 9) }; mug(sip, 2.1)
  // Everybody who could walk stood along the road.
  const at = V(0, 0, 0), next = V(0, 0, 0), crowd = Array.from({ length: 26 }, (_, i) => { const s = 1.6 + (i / 26) * (L - 3.6), k = i % 2 ? 1 : -1; road.at(s, at); road.at(s + 0.1, next); const dx = next.x - at.x, dz = next.z - at.z, l = Math.hypot(dx, dz), o = (0.62 + 0.08 * dice(i, 1)) * k, d = local(world, cast, i), arm = limb(kit, d, COATS[i % 10], 1), x = at.x - (dz / l) * o, z = at.z + (dx / l) * o; d.position.set(x, world.ground(x, z) + 0.01, z); return { d, arm, s, x, z, y: world.ground(x, z) + 0.01 } })
  // Church coffee.
  const table = kit.live(cast, NEW[0] + 0.86, y0 + 0.02, NEW[1] + 0.25); kit.box(table, '#f4f1ea', 0.2, 0.17, 0.7); kit.box(table, '#d8402f', 0.205, 0.03, 0.705, 0, 0.12, 0); kit.disk(table, '#3a3440', 0.05, 0.13, 0, 0.17, -0.22, 0.035); kit.rod(table, '#3a3440', [0, 0.22, -0.18], [0, 0.29, -0.11], 0.012); for (let i = 0; i < 5; i++) { const m = kit.group(table, (i % 2) * 0.06 - 0.03, 0.18, -0.02 + i * 0.07); mug(m, 0.8) }
  const guests = [0, 1, 2, 3, 4].map((i) => { const d = local(world, cast, i + 3), arm = limb(kit, d, COATS[(i + 3) % 10], 1), cup = kit.live(arm, 0.02, -0.19, 0); mug(cup, 1.2); return { d, arm, cup, x: NEW[0] + [1.12, 1.18, 1.14, 0.82, 0.66][i], z: NEW[1] + [-0.05, 0.22, 0.5, 0.75, 0.86][i] } })
  const way = (t: number) => (t < 2.6 ? L * (1 - ramp(t, 0.35, 2.1)) : L * smooth(part(t, 3.4, 12.8)) * 0.6 + L * 0.4 * part(t, 3.4, 12.8))
  act('church', g, {
    seconds: 18,
    cues: [[0.4, () => sound.glide(900, 180, { dur: 1.6, vol: 0.06 })], [2.6, () => { sound.glide(110, 190, { dur: 0.7, vol: 0.08 }); sound.hiss({ from: 700, to: 300, dur: 0.6, vol: 0.12 }) }], ...Array.from({ length: 9 }, (_, i): Cue => [3.5 + i * 1.02, () => { sound.hiss({ from: 170, to: 130, dur: 1, vol: 0.11 }); sound.tune(['43:.5 47:.5 50:.5 47:.5', '45:.5 48:.5 52:.5 48:.5', '43:.5 47:.5 50:.5 55:.5'][i % 3], { bpm: 140, voice: 'wood', vol: 0.09 + i * 0.006 }) }]), [13, () => { sound.glide(190, 100, { dur: 0.6, vol: 0.08 }) }], [13.55, () => { sound.note(31, { voice: 'organ', dur: 0.9, vol: 0.2 }); sparks.burst(V(NEW[0], y0 + 0.08, NEW[1] + 0.45), { n: 26, colors: ['#ffffff', '#dfe8fa'], up: 0.6, speed: 1 }) }], ...[14.3, 15.1, 15.9].map((q): Cue => [q, () => { sound.note(67, { dur: 1.4, vol: 0.13 }); sound.note(60, { dur: 1.4, vol: 0.09, delay: 0.4 }) }])],
    play(t) {
      // The film goes backwards to where it stood for a hundred years. Then it is lifted, driven, and put down with its door to the new town.
      cast.visible = t > 0; const s = t ? way(t) : L, moving = t > 3.4 && t < 12.8 ? 1 : 0, lift = t < 2.4 ? hold(t, 0.05, 0.3, 2.05, 2.3) : hold(t, 2.6, 3.2, 13, 13.55), away = ramp(t, 13.8, 15)
      road.put(g, s, 0, UP * lift - 0.012 + 0.003 * Math.sin(t * 17) * moving, 0.34); g.rotation.z += 0.004 * Math.sin(t * 5) * moving
      road.put(rig, s - away * 1.55, 0, -0.02, 0.34); show(rig, t < 2.4 ? hold(t, 0.05, 0.25, 2.1, 2.3) : hold(t, 2.4, 2.7, 14.8, 15.2), SIZE); rig.roll(s)
      road.at(Math.min(L - 0.55, s + 0.05), at); road.at(Math.min(L - 0.5, s + 0.1), next); { const dx = next.x - at.x, dz = next.z - at.z, l = Math.hypot(dx, dz) || 1, off = 0.56; pilot.position.set(at.x - (dz / l) * off, at.y - 0.01 + 0.012 * Math.abs(Math.sin(t * 9)) * moving, at.z + (dx / l) * off); face(pilot, dx + dz * 0.5 * moving, dz - dx * 0.5 * moving) }
      const rest = ramp(t, 13.3, 14.4); if (rest) { pilot.position.lerp(at.set(NEW[0] + 0.42, y0 + 0.02, NEW[1] + 0.74), rest); pilot.rotation.y = lerp(pilot.rotation.y, 0.3, rest) } show(pilot, hold(t, 2.4, 2.8, 17.2, 17.8), 0.52)
      box.visible = t < 14.4; show(sip, ramp(t, 14.4, 14.7)); hands.rotation.x = lerp(-1.25 + 0.12 * Math.sin(t * 6), -1.5 - 0.75 * hold(t, 15.4, 15.8, 16.8, 17.2), ramp(t, 14, 14.5))
      crowd.forEach(({ d, arm, s: mine, x, z, y }, i) => { const near = Math.exp(-(((mine - s) / 0.9) ** 2)) * moving; show(d, hold(t, 2 + i * 0.03, 2.4 + i * 0.03, 17 + (i % 5) * 0.08, 17.5 + (i % 5) * 0.08), 0.5); d.position.y = y + 0.05 * Math.abs(Math.sin(t * 8 + i)) * near; face(d, g.position.x - x, g.position.z - z); arm.rotation.set(-0.15 - 2.6 * near, 0, 0.5 * Math.sin(t * 9 + i) * near) })
      show(table, hold(t, 12.2, 12.6, 17.2, 17.8)); guests.forEach(({ d, arm, cup, x, z }, i) => { show(d, hold(t, 12.4 + i * 0.1, 12.8 + i * 0.1, 17.1, 17.6), 0.5); d.position.set(x, y0 + 0.02 + 0.04 * hop(t, 13.5 + i * 0.05, 13.9 + i * 0.05), z); face(d, g.position.x - x + 0.2, g.position.z - z + 0.5 * ramp(t, 14, 15)); show(cup, ramp(t, 13.9 + i * 0.08, 14.2 + i * 0.08)); arm.rotation.x = -0.2 - 1.4 * ramp(t, 13.9 + i * 0.1, 14.3 + i * 0.1) - 0.7 * hold(t, 15.4 + i * 0.12, 15.7 + i * 0.12, 16.6, 17) })
      bells.bell.rotation.z = 0.75 * Math.sin((t - 14.2) * 3.9) * hold(t, 14.1, 14.6, 16.8, 17.6)
    },
    focus: 0.145, look: aim, walk: [[0, 0, 34], [3, 6, 30, 0.95], [12.5, -4, 30], [18, 4, 32]], photo: 8.4,
  })
}

// ---------- the bang at a quarter past one ----------
function mine(world: Stage) {
  const { kit, stage, sound, sparks, act } = world, B = -0.86, g = kit.live(stage), [ta, tb, tf] = TUNNEL, [da, , df] = DRIFT, [ca, cb, cf] = DESK
  // Track, sleepers and lamps that burn all night.
  for (const z of [-0.3, -0.44]) kit.box(stage, '#6b7088', tb - ta, 0.02, 0.018, 0, tf + 0.012, z); for (let i = 0; i < 27; i++) kit.box(stage, '#54485a', 0.05, 0.014, 0.24, ta + 0.15 + i * 0.29, tf, -0.37)
  for (const [x, y] of [[-3, 0.72], [-1.6, 0.72], [1.2, 0.72], [2.6, 0.72], [0.2, 1.9], [1.3, 1.9], [-2.2, 1.87]]) { kit.box(stage, kit.lit('#ffe6ae'), 0.16, 0.02, 0.06, x, y, -0.45); kit.halo(stage, '#ffc873', 1.1, x, y - 0.18, -0.3, { always: true, strength: 0.34 }) }
  // The train without a driver.
  const cars = Array.from({ length: 6 }, (_, i) => { const c = kit.live(g); if (!i) { kit.box(c, '#f0b428', 0.44, 0.2, 0.22, 0, 0.05, 0); kit.box(c, '#23262f', 0.45, 0.05, 0.225, 0, 0.13, 0); for (const s of [-1, 1]) kit.ball(c, kit.lit('#fff4c4'), 0.018, 0.222, 0.09, s * 0.06) } else { kit.cut(c, '#5d6480', [[-0.17, 0.22], [-0.15, 0.06], [0.15, 0.06], [0.17, 0.22]], 0.22); const l = kit.live(c, 0, 0.17, 0); lumps(kit, l, 7, 0.11, 0.05); c.userData.load = l } for (const x of [-0.11, 0.11]) kit.box(c, '#23222a', 0.08, 0.05, 0.17, x, 0.012, 0); return c })
  // The loader, the heap, and the wall of ore that is next.
  const dig = loader(kit, g), heap = kit.live(g, 2.02, df, -0.4), wall = kit.live(g, 2.46, df, -0.42), rocks = Array.from({ length: 12 }, (_, i) => { const r = kit.live(g); kit.mesh(r, new T.IcosahedronGeometry(0.05 + 0.05 * dice(i, 1), 0), ['#3b4058', '#4b5270', '#2f3346'][i % 3]); return r }), flash = kit.live(g, 2.1, df + 0.35, -0.3), dust = Array.from({ length: 9 }, () => { const d = kit.live(g); kit.ball(d, '#a9a6b8', 0.16); return d }); dig.g.scale.setScalar(0.95)
  lumps(kit, heap, 26, 0.36, 0.09); for (let i = 0; i < 16; i++) kit.mesh(wall, new T.IcosahedronGeometry(0.15, 0), ['#3b4058', '#4b5270', '#2f3346'][i % 3], 0.04 * dice(i, 1), 0.1 + 0.17 * Math.floor(i / 4), -0.27 + (i % 4) * 0.19).rotation.set(i, i, i); for (let i = 0; i < 6; i++) kit.ball(wall, kit.lit('#ff5a3a'), 0.014, -0.12, 0.17 + 0.2 * (i % 3), i > 2 ? 0.05 : -0.18); kit.ball(flash, kit.lit('#fff0b0'), 0.3, 0, 0, 0); kit.halo(flash, '#ffb04a', 3.4, 0, 0, 0.2, { always: true, strength: 0.95 })
  // Up the shaft.
  const skip = kit.live(g, -3.5, 0.9, -0.35), ropes = kit.live(g, -3.5, 0, -0.35), head = kit.group(stage, -3.5, 3.05, -0.45), wheel = kit.live(head, 0, 1.05, 0.13); kit.box(skip, '#f0b428', 0.3, 0.3, 0.26); { const l = kit.live(skip, 0, 0.27, 0); lumps(kit, l, 7, 0.11, 0.055); skip.userData.load = l } kit.rod(ropes, '#c9cddc', [0, 0, 0], [0, 1, 0], 0.01)
  kit.box(head, '#7f9ab4', 0.42, 0.95, 0.36, 0, -0.1, 0); kit.box(head, '#6b869f', 0.56, 0.42, 0.42, 0, 0.85, 0); kit.box(head, kit.window, 0.48, 0.06, 0.43, 0, 1.12, 0); kit.box(head, '#e6ecfa', 0.6, 0.05, 0.46, 0, 1.27, 0); kit.disk(wheel, '#33384a', 0.13, 0.03, 0, 0, 0.09, 0.13, 16).rotation.x = Math.PI / 2; for (const a of [0, 1.57]) kit.box(wheel, '#c9cddc', 0.2, 0.02, 0.02, 0, -0.01, 0.125).rotation.z = a
  // Whoever drives it all sits here, with a stick in one hand and a mug in the other.
  const desk = kit.group(stage, (ca + cb) / 2, cf, -0.42); kit.box(desk, '#c9cddc', 1.3, 0.02, 0.86, 0, 0, 0.02); kit.box(desk, '#e9e4d8', 0.5, 0.02, 0.22, 0.28, 0.2, 0.12); for (const x of [0.06, 0.5]) kit.box(desk, '#59617a', 0.02, 0.2, 0.18, x, 0, 0.12); for (const [i, x] of [0.38, 0.52].entries()) { const s = kit.group(desk, x + 0.02, 0.22, i ? 0.17 : -0.02); s.rotation.y = -1.1; kit.box(s, '#23262f', 0.18, 0.14, 0.015, 0, 0.02, 0); kit.box(s, kit.lit(i ? '#9fd8ff' : '#ffd98a'), 0.16, 0.115, 0.018, 0, 0.032, 0) }
  const boss = doll(kit, g, '#f0802e', { hat: '#ffffff', trousers: '#2b3a5a' }), stick = limb(kit, boss, '#f0802e', -1), cup = limb(kit, boss, '#f0802e', 1), m = kit.live(cup, 0.02, -0.19, 0); boss.position.set((ca + cb) / 2 - 0.08, cf + 0.05, -0.3); boss.rotation.y = 1.25; boss.scale.setScalar(0.72); kit.disk(m, '#ffffff', 0.035, 0.07, 0, -0.02, 0.02, 0.04, 9); kit.box(desk, '#3a4660', 0.16, 0.05, 0.16, -0.1, 0.02, 0.12)
  const clockface = kit.group(stage, ca + 0.42, 1.68, B + 0.03); kit.disk(clockface, '#fff7e2', 0.13, 0.02, 0, 0, 0, 0.13, 20).rotation.x = Math.PI / 2; kit.ring(clockface, '#23262f', 0.13, 0.012, 0, 0, 0.02); for (const [l, w, a] of [[0.07, 0.02, -0.65], [0.105, 0.014, -Math.PI / 2]] as const) kit.box(clockface, '#23262f', w, l, 0.01, 0, 0, 0.026).rotation.z = a
  const lamp = kit.live(g, da + 0.75, 1.88, -0.3); kit.ball(lamp, kit.lit('#ff4a34'), 0.045); kit.halo(lamp, '#ff4a34', 1.3, 0, -0.05, 0.1, { always: true, strength: 0.75 })

  // A bedroom in town, with its front wall off, so that we can see who sleeps.
  const [bx, bz] = BEDROOM, house = kit.live(world.root, bx, level(BEDROOM) + 0.02, bz); house.rotation.y = WALL.turn; const red = '#b5483a'; kit.box(house, STONEY, 1.16, 0.05, 0.86, 0, -0.03, 0)
  kit.box(house, '#c99a62', 1.06, 0.03, 0.76, 0, 0.02, 0); kit.box(house, red, 1.12, 0.66, 0.04, 0, 0, -0.4); kit.box(house, '#a9c4b8', 1.04, 0.62, 0.012, 0, 0.03, -0.374); for (const s of [-1, 1]) { kit.box(house, red, 0.04, 0.66, 0.84, s * 0.54, 0, 0); kit.box(house, '#a9c4b8', 0.012, 0.62, 0.8, s * 0.514, 0.03, 0); kit.box(house, '#f8f4ea', 0.05, 0.666, 0.05, s * 0.54, 0, 0.4) }
  const gable = kit.cut(house, red, [[-0.56, 0], [0.56, 0], [0, 0.34]], 0.04, 0, 0.66, -0.4); void gable; for (const s of [-1, 1]) { const r = kit.box(house, '#e9eefa', 0.74, 0.06, 0.98, s * 0.3, 0.8, 0); r.rotation.z = -s * 0.546 } kit.box(house, '#c99a62', 1.08, 0.03, 0.8, 0, 0.65, 0); kit.halo(house, '#ffc873', 1.5, 0.3, 0.42, 0.1, { always: true, strength: 0.3 })
  const bed = kit.live(house, -0.12, 0.05, -0.12), blanket = kit.live(bed), sleeper = doll(kit, bed, '#e9d6e6', { hat: '#7a4a94' }), arm = kit.live(bed, -0.2, 0.2, 0.05), frame = kit.live(house, -0.22, 0.5, -0.355), night = kit.live(house, 0.38, 0.05, -0.2), glass = kit.live(night, 0, 0.2, 0.02)
  kit.box(bed, '#8a5a3a', 0.66, 0.06, 0.32, 0, 0.05, 0); kit.box(bed, '#8a5a3a', 0.03, 0.26, 0.34, -0.33, 0, 0); kit.box(bed, '#8a5a3a', 0.03, 0.16, 0.34, 0.33, 0, 0); kit.box(bed, '#f8f4ea', 0.16, 0.05, 0.24, -0.23, 0.11, 0); kit.ball(blanket, '#3f7ab0', 0.24, 0.08, 0.14, 0, 0.09, 0.165); kit.box(blanket, '#3f7ab0', 0.46, 0.06, 0.33, 0.08, 0.09, 0); for (const x of [-0.06, 0.1]) kit.box(blanket, '#f0d36a', 0.03, 0.064, 0.334, x, 0.09, 0)
  sleeper.scale.setScalar(0.6); sleeper.rotation.set(-Math.PI / 2, 0, Math.PI / 2); sleeper.position.set(0.05, 0.15, 0); kit.rod(arm, '#e9d6e6', [0, 0, 0], [0, 0.22, 0], 0.022); kit.ball(arm, '#f0c09a', 0.03, 0, 0.24, 0)
  kit.box(frame, '#8a5a3a', 0.24, 0.18, 0.02, 0, -0.17, 0); kit.box(frame, '#bcd3f2', 0.2, 0.14, 0.024, 0, -0.15, 0); kit.cut(frame, '#6f7488', [[-0.09, -0.148], [0.09, -0.148], [0.03, -0.06], [-0.01, -0.08], [-0.04, -0.05]], 0.028); kit.box(night, '#c99a62', 0.16, 0.18, 0.18, 0, 0, 0); kit.disk(glass, '#ffffff', 0.03, 0.06, 0, 0, 0, 0.034, 9); const zed = [0, 1, 2].map(() => { const z = kit.live(house); for (const [x, y, w, r] of [[0, 0.05, 0.07, 0], [0, 0, 0.07, 0], [0, 0.025, 0.08, 0.7]]) kit.box(z, kit.lit('#ffffff'), w, 0.013, 0.012, x, y, 0).rotation.z = r; return z })
  const eye = kit.live(stage), HOUSE = stageAt(BEDROOM), cues: Cue[] = [...[0.6, 1.2, 1.8, 2.4].map((q): Cue => [q, () => sound.note(76, { voice: 'brass', dur: 0.25, vol: 0.05 })]), [3.2, () => { sound.hiss({ from: 420, to: 40, dur: 1.6, vol: 0.4 }); sound.note(24, { voice: 'organ', dur: 1.4, vol: 0.3 }); sound.note(26, { voice: 'wood', dur: 0.4, vol: 0.5 }) }], [4.4, () => { for (let i = 0; i < 6; i++) sound.note(88 + (i % 2), { voice: 'glass', dur: 0.06, vol: 0.06, delay: i * 0.09 }) }], [6.2, () => sound.glide(420, 380, { dur: 0.4, vol: 0.05 })], [7.6, () => sound.hiss({ from: 200, to: 600, dur: 1.8, vol: 0.09 })], [8.4, () => sound.glide(90, 150, { dur: 1.2, vol: 0.07, type: 'triangle' })], [10.7, () => sound.hiss({ from: 900, to: 300, dur: 0.5, vol: 0.22 })], [11.6, () => sound.glide(120, 420, { dur: 1.8, vol: 0.05 })], [14.2, () => { sound.note(28, { voice: 'wood', dur: 0.3, vol: 0.3 }); sound.hiss({ from: 300, to: 60, dur: 0.6, vol: 0.14 }) }], [15.3, () => sound.glide(420, 380, { dur: 0.4, vol: 0.05 })]]
  function stageAt([x, z]: P2): P2 { const a = x - WALL.x, b = z - WALL.z, c = Math.cos(WALL.turn), s = Math.sin(WALL.turn); return [a * c - b * s, a * s + b * c] }
  act('mine', stage, {
    seconds: 17, cues: [...cues, [3.2, () => sparks.burst(stage.localToWorld(V(2.05, df + 0.3, -0.2)), { n: 44, colors: ['#3b4058', '#6b7088', '#ffb04a'], up: 0.8, speed: 1, size: 0.05, gravity: 3 })]],
    play(t) {
      const go = t > 0, bang = go ? Math.exp(-Math.max(0, t - 3.2) * 2.2) * (t > 3.2 ? 1 : 0) : 0, quake = 0.022 * Math.sin(t * 71) * bang, late = t > 4.1 ? Math.exp(-(t - 4.1) * 2.6) : 0, last = t > 14.2 ? Math.exp(-(t - 14.2) * 5) : 0
      g.position.set(quake, 0.6 * Math.abs(quake), 0); eye.position.set(...look(t))
      // Night shift: out, bang, wait for the dust, back in, and away with it.
      const fallen = part(t, 3.22, 3.75) ** 2 * (1 - ramp(t, 16.2, 16.9)); wall.visible = t < 3.22 || t > 16.3; show(wall, t > 16.2 ? ramp(t, 16.3, 16.9) : 1); show(heap, go ? pop(part(t, 3.3, 3.9)) * (1 - 0.35 * ramp(t, 9.5, 9.9)) * (1 - ramp(t, 16, 16.4)) : 0)
      show(flash, hop(t, 3.15, 3.6)); rocks.forEach((r, i) => { const k = part(t, 3.2, 3.8 + 0.3 * dice(i, 2)); show(r, t > 3.2 && t < 16 ? 1 - ramp(t, 15.4, 15.9) : 0); r.position.set(lerp(2.3, 1.05 + 0.9 * dice(i, 3), k), df + 0.04 + 0.45 * dice(i, 4) * hop(k, 0, 1) + 0.25 * (1 - k), -0.72 + 0.64 * dice(i, 5)); r.rotation.set(k * 5, i, k * 7) })
      dust.forEach((d, i) => { show(d, hold(t, 3.25 + i * 0.03, 3.9, 5.6 + i * 0.15, 7.9 + i * 0.12), 0.8 + 0.6 * dice(i, 1)); d.position.set(2.2 - 0.27 * i * ramp(t, 3.2, 5) - 0.5 * ramp(t, 7.4, 9), df + 0.24 + 0.3 * dice(i, 2) + 0.03 * Math.sin(t * 2 + i), -0.6 + 0.42 * dice(i, 3)) })
      void fallen; show(lamp, go ? hold(t, 0.3, 0.4, 2.9, 3.2) * (0.35 + 0.65 * Math.max(0, Math.sin(t * 10))) : 0)
      const x = go ? lerp(1.35, 0.06, ramp(t, 0.5, 2)) + 1.18 * ramp(t, 8.4, 9.5) - 1.12 * ramp(t, 9.9, 10.6) : 1.35, unused = 0; dig.g.position.set(go ? x + 1.29 * ramp(t, 15.6, 16.8) : x, df + 0.012, -0.36); void unused
      // It scoops on the right and tips on the left: the machine has two ends, and does not care which is the front.
      const tip = hold(t, 10.5, 10.8, 11.3, 11.6), up = hold(t, 9.6, 9.9, 11.3, 11.7); dig.g.rotation.y = Math.PI * hold(t, 9.95, 10.55, 14.6, 15.4); dig.arm.rotation.z = 0.9 * up; dig.bucket.rotation.z = 0.25 * up - 1.3 * tip; show(dig.load, hold(t, 9.45, 9.7, 10.75, 10.95))
      const roll = 0.62 * ramp(t, 11.3, 12.6) + 6.2 * ramp(t, 12.9, 15.2); cars.forEach((c, i) => { const u = 1.35 - i * 0.42 + (t < 15.3 ? roll : lerp(-6, 0, ramp(t, 15.4, 16.9))); c.position.set(u, tf + 0.02, -0.37); c.visible = u < tb - 0.2 && u > ta + 0.15; const l = c.userData.load as T.Object3D | undefined; if (l) show(l, i < 4 || t < 0.01 ? 1 : i === 4 ? hold(t, 10.9, 11.2, 15.3, 15.35) || 0 : 1) })
      const rise = go ? hold(t, 11.6, 13.8, 14.6, 16.6) : 0; skip.position.y = 0.9 + 1.85 * rise + 0.012 * Math.sin(t * 9) * hop(t, 11.6, 13.8); show(skip.userData.load as T.Object3D, go ? hold(t, 11.2, 11.5, 14.1, 14.4) : 1); ropes.position.y = skip.position.y + 0.3; ropes.scale.y = 2.98 - ropes.position.y; wheel.rotation.z = -rise * 14
      stick.rotation.x = -1.1 + 0.2 * Math.sin(t * 5) * (t > 8.2 && t < 12 ? 1 : 0); cup.rotation.x = -0.9 - 1.1 * Math.max(hold(t, 1.4, 1.8, 2.6, 2.9), hold(t, 6.6, 7, 7.8, 8.2)); boss.position.y = cf + 0.05 + 0.05 * Math.abs(Math.sin(t * 30)) * bang
      // The bed hops, the picture hangs crooked, and a hand comes out and puts it right. Nobody wakes up. This happens every night.
      const jolt = late + 0.5 * last; bed.position.y = 0.05 + 0.07 * Math.abs(Math.sin((t - 4.1) * 13)) * jolt; house.position.y = level(BEDROOM) + 0.02 + 0.012 * Math.sin(t * 60) * jolt; blanket.scale.y = 1 + 0.06 * Math.sin(t * 2.2); glass.position.x = 0.05 * Math.sin((t - 4.1) * 30) * jolt
      const tilt = go ? 0.6 * ramp(t, 4.15, 4.4) * (1 - ramp(t, 5.9, 6.5)) + boing(t, 4.4, 14, 3) * 0.25 + 0.5 * ramp(t, 14.25, 14.4) * (1 - ramp(t, 15.1, 15.6)) : 0, reach = go ? Math.max(hold(t, 5.3, 5.8, 6.5, 6.9), hold(t, 14.6, 15, 15.6, 16)) : 0; frame.rotation.z = tilt; show(arm, reach); arm.position.set(-0.16, 0.18, -0.02); arm.rotation.set(-0.62, 0, 0.12 - 0.16 * tilt)
      zed.forEach((z, i) => { const k = (t * 0.45 + i / 3) % 1; show(z, go && jolt < 0.15 ? hop(k, 0, 1) * hold(t, 0.1, 0.4, 16.4, 16.9) : 0, 1.2); z.position.set(-0.36 + 0.22 * k, 0.3 + 0.42 * k, 0.26) })
    },
    focus: 0.2, look: eye, walk: [[0, 15, 20, 0.92], [4.1, 15, 20, 0.92], [5, 15, 20, 0.7], [8.2, 14, 20, 0.7], [9.4, 14, 21, 0.9], [13.6, 13, 21, 0.9], [14.7, 13, 22, 0.7], [17, 13, 22, 0.72]], photo: 3.5,
  })
  /** What there is to see moves: the ore, then the bed, then the ore again, then the bed. */
  function look(t: number): [number, number, number] { const k = t ? Math.min(1, hold(t, 3.6, 4.3, 6.9, 7.7) + ramp(t, 13.3, 14)) : 0; return [lerp(0.4, HOUSE[0] - 0.9, k), lerp(1.25, 0.55, k), lerp(0.2, HOUSE[1], k)] }
}
const STONEY = '#8b8a9a'

// ---------- the clock that came down from the roof ----------
function clock(world: Stage) {
  const { kit, root, sound, sparks, act } = world, y0 = level(SQUARE) + 0.02, tower = clockTower(kit, root), [TX, TZ] = TOWER; tower.g.position.set(TX, y0, TZ); tower.g.rotation.y = 0.2
  const cast = kit.live(root, TX, y0, TZ), truck = kit.live(cast, -1.05, 0, 0.75), mast = kit.live(truck, 0, 0.2, 0), boom = kit.live(mast), hook = kit.live(cast), wire = kit.live(cast), man = doll(kit, cast, '#f0802e', { hat: '#f2d21f', trousers: '#2b3a5a' }), arms = [-1, 1].map((s) => limb(kit, man, '#f0802e', s)), rope = kit.live(cast), Y = '#f0b428'
  truck.rotation.y = 0.35; kit.box(truck, Y, 0.62, 0.1, 0.24, 0, 0.06, 0); kit.box(truck, Y, 0.16, 0.16, 0.24, 0.28, 0.1, 0); kit.box(truck, '#2f3a4a', 0.01, 0.07, 0.2, 0.362, 0.17, 0); for (const x of [-0.22, -0.05, 0.24]) for (const s of [-1, 1]) { const w = kit.disk(truck, '#22202b', 0.05, 0.04, x, 0.05, s * 0.11 - 0.02, 0.05, 12); w.rotation.x = Math.PI / 2 } for (const x of [-0.3, 0.12]) for (const s of [-1, 1]) kit.box(truck, '#4a4d5c', 0.04, 0.03, 0.14, x, 0.005, s * 0.2)
  kit.box(mast, '#4a4d5c', 0.18, 0.1, 0.2, 0, 0, 0); const REACH = 2.75; kit.box(boom, Y, 0.055, REACH, 0.055, 0, 0, 0); for (let i = 1; i < 9; i++) kit.box(boom, '#c98a1e', 0.06, 0.02, 0.06, 0, i * 0.3, 0); kit.rod(hook, '#d8402f', [0, 0.02, 0], [0, 0.09, 0], 0.022); kit.rod(wire, '#33384a', [0, 0, 0], [0, 1, 0], 0.005); kit.rod(rope, '#f4f1ea', [0, 0, 0], [0, 1, 0], 0.006)
  const spots = tower.parts.map((_, i) => V(-0.62 + i * 0.29, 0.005, 0.68 + (i % 2) * 0.02)), helpers = [0, 1].map((i) => { const d = local(world, cast, i * 3 + 1); d.position.set(i ? 1.05 : -0.42, 0, i ? 0.45 : 0.28); return d }), tip = V(0, 0, 0), home = (i: number) => V(0, tower.parts[i].userData.y as number, 0), lift = (i: number) => 2.5 + i * 1.2, BPM = 200
  act('clock', tower.g, {
    seconds: 16.5,
    cues: [[0.2, () => sound.glide(500, 160, { dur: 1.4, vol: 0.05 })], ...tower.parts.flatMap((_, i): Cue[] => [[lift(i) + 0.1, () => sound.glide(160, 260, { dur: 0.7, vol: 0.05, type: 'triangle' })], [lift(i) + 1.1, () => { sound.note([48, 52, 55, 60, 64, 67][i], { dur: 0.7, vol: 0.2 }); sound.hiss({ from: 2400, to: 900, dur: 0.12, vol: 0.12 }); sparks.burst(V(TX, y0 + home(i).y, TZ + 0.12), { n: 9, colors: ['#ffd76a', '#ffffff'], up: 0.5, speed: 0.6, size: 0.025, life: 0.6 }) }]]), ...[0, 1, 2, 3].map((i): Cue => [10.7 + i * 0.3, () => sound.note(84, { voice: 'wood', dur: 0.05, vol: 0.14 })]), [12.5, () => { sound.tune('67:1 72:1 76:1 74:1 71:1 67:1 72:2 r:1 67:1 74:1 72:3', { bpm: BPM, vol: 0.13 }); sound.tune('48:4 55:4 48:4 48:3', { bpm: BPM, vol: 0.08 }) }]],
    play(t) {
      const go = t > 0; cast.visible = go; const i = Math.min(5, Math.max(0, Math.floor((t - 2.5) / 1.2))), k = part(t, lift(i), lift(i) + 1.1), turn = tower.g.rotation.y, c = Math.cos(-turn), s = Math.sin(-turn)
      // In pieces on the ground, one flight each, and then up again from the bottom.
      tower.parts.forEach((p, n) => { const a = home(n), b = spots[n], down = ramp(t, 0.15 + (5 - n) * 0.2, 0.75 + (5 - n) * 0.2), f = part(t, lift(n), lift(n) + 1.1), q = go ? (t < lift(n) ? down : 1 - ramp(f, 0.3, 0.8)) : 0, high = go ? (t < lift(n) ? 0.5 * hop(t, 0.15 + (5 - n) * 0.2, 0.75 + (5 - n) * 0.2) : (a.y + 0.3) * ramp(f, 0, 0.35) * (1 - ramp(f, 0.8, 1)) + 0 * f) : 0, x = b.x * q, z = b.z * q, y = t < lift(n) ? lerp(a.y, b.y, q) + high : lerp(b.y, a.y, ramp(f, 0, 0.4)) + 0.25 * hold(f, 0.1, 0.35, 0.82, 1); p.position.set(x * c + z * s, y - 0 , -x * s + z * c); p.rotation.y = -turn * q })
      const carried = tower.parts[i], at = V(0, 0, 0); if (go) { const p = carried.position, C = Math.cos(turn), S = Math.sin(turn); at.set(p.x * C + p.z * S, p.y + tower.tall[i] + 0.02, -p.x * S + p.z * C) } const busy = t > 2.4 && t < 9.75 ? 1 : 0, back = i < 5 ? ramp(t, lift(i) + 1.1, lift(i) + 1.2) : 0; void back; void k
      const parked = V(-0.5, 1.6, 0.6), hang = busy ? at : parked.clone().lerp(at, t < 2.4 ? ramp(t, 1.9, 2.4) : 1 - ramp(t, 9.75, 10.4)); hook.position.copy(hang)
      // The boom reaches for a point straight above the hook.
      const bx = -1.05, bz = 0.75, dx = hang.x - bx, dz = hang.z - bz, far = Math.max(0.05, Math.hypot(dx, dz)), lean = Math.asin(Math.min(0.98, far / REACH)); mast.rotation.y = Math.atan2(-dz, dx) - truck.rotation.y; boom.rotation.z = -lean; tip.set(hang.x, 0.2 + Math.cos(lean) * REACH, hang.z); wire.position.set(hang.x, hang.y + 0.08, hang.z); wire.scale.y = Math.max(0.01, tip.y - hang.y - 0.08)
      const drive = (1 - ramp(t, 0.4, 1.7)) + ramp(t, 14.6, 16.2); truck.position.set(-1.05, 0, 0.75); show(truck, hold(t, 0.3, 0.7, 15.8, 16.3)); truck.scale.setScalar(Math.max(0.01, hold(t, 0.3, 0.7, 15.8, 16.3))); void drive; hook.visible = wire.visible = t > 1.7 && t < 15.8
      // He rides up on the last piece, sets the clock by his own watch, and then finds out where he is hanging.
      const on = ramp(t, 9.8, 10.3), y = tower.parts[3].userData.y as number, deaf = hold(t, 12.4, 12.65, 15, 15.4); show(man, hold(t, 9.7, 10, 15.4, 15.9), 0.42); man.position.set(0.13, lerp(1.2, y - 0.08, on) + 0.01 * Math.sin(t * 26) * deaf, 0.24); man.rotation.set(0, Math.PI - 0.55 + 0.5 * hold(t, 12.4, 12.7, 15, 15.4), 0.06 * Math.sin(t * 22) * deaf)
      arms[0].rotation.set(lerp(-2 + 0.35 * Math.sin(t * 5) * hold(t, 10.6, 10.8, 11.8, 12), -2.75, deaf), 0, lerp(0, 0.45, deaf)); arms[1].rotation.set(lerp(-1.6, -2.75, deaf), 0, lerp(0, -0.45, deaf)); show(rope, hold(t, 9.7, 10, 15.4, 15.9)); rope.position.set(0.13, man.position.y + 0.14, 0.235); rope.scale.set(1, Math.max(0.01, 1.62 - rope.position.y), 1)
      const set = go ? ramp(t, 10.6, 11.9) : 1, off = go ? ramp(t, 0.1, 0.8) * (1 - set) : 0; tower.hands[0].rotation.z = -5.2 + off * 2.6; tower.hands[1].rotation.z = off * 9
      tower.bells.forEach((b, n) => (b.rotation.z = 0.8 * Math.sin((t - 12.5) * 10.5 + n * 1.9) * hold(t, 12.45, 12.7, 15.4, 16.2)))
      helpers.forEach((d, n) => { show(d, hold(t, 1 + n * 0.2, 1.4 + n * 0.2, 15.6, 16), 0.5); face(d, hang.x - d.position.x, hang.z - d.position.z); d.position.y = 0.05 * Math.abs(Math.sin(t * 7 + n)) * hold(t, 12.6, 12.8, 15, 15.3) })
    },
    focus: 0.105, look: [0.05, 1.4, 0.1], walk: [[0, 4, 24], [10, -6, 22, 1], [12, 4, 16, 0.9], [16.5, 6, 20, 0.95]], photo: 7.3,
  })
}

// ---------- streets that trip up the wind ----------
function streets(world: Stage) {
  const { kit, root, sound, sparks, act, ground } = world, g = kit.live(root), BLUE = '#5aa7ee', DEEP = '#2f7fd0', PALE = '#d9efff'
  /** The wind: a big blue head full of air, and a tail that goes where the head has been. */
  const gust = () => {
    const w = kit.live(g), head = kit.live(w), puff = kit.live(head), tail = Array.from({ length: 15 }, (_, i) => { const p = kit.live(w); kit.ball(p, i % 3 === 2 ? PALE : i % 3 ? BLUE : DEEP, 0.21 - i * 0.012); return p })
    kit.ball(puff, BLUE, 0.3); for (const [x, y, z, r] of [[-0.2, 0.17, 0, 0.17], [-0.25, 0.02, 0.14, 0.16], [-0.25, 0.02, -0.14, 0.16], [-0.05, 0.27, 0, 0.13]]) kit.ball(puff, PALE, r, x, y, z)
    const cheeks = [-1, 1].map((s) => { const c = kit.live(head, 0.2, -0.07, s * 0.16); kit.ball(c, '#ff9fb0', 0.1); return c })
    for (const s of [-1, 1]) { kit.ball(head, '#ffffff', 0.075, 0.235, 0.1, s * 0.105); kit.ball(head, '#1d2740', 0.04, 0.3, 0.1, s * 0.1); kit.rod(head, '#1d2740', [0.25, 0.22, s * 0.19], [0.31, 0.185, s * 0.06], 0.02) }
    const mouth = kit.live(head, 0.29, -0.09, 0); kit.ball(mouth, '#1d2740', 0.06); return { w, head, puff, cheeks, mouth, tail }
  }
  const old = gust(), fresh = gust()
  // Down the hill in the old town. Every corner is a wall, and every wall costs it something.
  const hits: [t: number, x: number, z: number, size: number][] = [[0.3, -6.7, -3.1, 1.45], [1.3, -5.6, -2.4, 1.45], [2.2, -4.35, -0.95, 1.2], [3, -3.3, 0.2, 0.98], [3.7, -2.3, -0.5, 0.78], [4.3, -1.75, -0.6, 0.58], [4.8, -1.38, -0.62, 0.4]], LAST = hits.length - 1
  const leap = (t: number) => { const i = Math.min(LAST - 1, Math.max(0, hits.findIndex((_, n) => n === LAST || t < hits[n + 1][0]))), [ta, xa, za, sa] = hits[i], [tb, xb, zb, sb] = hits[i + 1], k = part(t, ta, tb), size = lerp(sa, sb, ramp(k, 0, 0.35)), x = lerp(xa, xb, k), z = lerp(za, zb, k); return { x, z, size, y: ground(x, z) + 0.14 + 0.36 * size + 0.42 * size * hop(k, 0, 1), way: Math.atan2(-(zb - za), xb - xa) } }
  // Along the ruler in the new one: a deep breath, and then nothing in the way.
  const START = 8.1, dash = (t: number) => { const k = part(t, START, START + 1.5) ** 1.5; return { x: 6.6 - 0.25 * ramp(t, 7.1, START) * (1 - k) + 5.1 * k, y: level(SQUARE) + 0.62 + 0.03 * Math.sin(t * 8) + 0.5 * k, z: 1.05 } }
  const pose = (q: ReturnType<typeof gust>, x: number, y: number, z: number, way: number, size: number, blow: number, flat = 0) => { q.w.visible = size > 0.02; q.head.position.set(x, y, z); q.head.rotation.y = way; q.head.scale.set(size * (1 + 0.25 * flat), Math.max(0.01, size * (1 - 0.45 * flat)), size * (1 + 0.25 * flat)); q.cheeks.forEach((c) => c.scale.setScalar(0.8 + 0.75 * blow)); q.puff.scale.setScalar(0.95 + 0.12 * blow); q.mouth.scale.setScalar(0.65 + 0.7 * (1 - blow)) }
  // A man with his paper, at the corner where it runs out of breath.
  const calm = local(world, g, 1), px = -0.98, pz = -0.5, paper = kit.live(calm, 0, 0.27, 0.17), sheet = kit.live(paper); calm.position.set(px, ground(px, pz) + 0.01, pz); calm.rotation.y = -0.5; for (const s of [-1, 1]) { kit.box(sheet, '#fbf7ec', 0.12, 0.17, 0.006, s * 0.06, -0.08, 0).rotation.y = s * 0.25; for (let i = 0; i < 4; i++) kit.box(sheet, '#8b8f9f', 0.09, 0.008, 0.008, s * 0.06, 0.055 - i * 0.03, 0).rotation.y = s * 0.25; limb(kit, calm, COATS[1], s).rotation.x = -1.2 }
  // Five with a hat, and one, further down the street, who came without.
  const y0 = level(SQUARE) + 0.02, SIZE = 0.62, HAT = ['#d8402f', '#f0b428', '#3f9a6a', '#e0679a', '#7a4a94'], stood = (x: number, z: number, i: number) => { const c = COATS[(i * 3 + 2) % 10], d = doll(kit, g, c, { hair: i < 5 ? ['#e2c069', '#6d4630', '#c9c5bd', '#8a4a2a', '#3a3038'][i] : '#f0c8a4', trousers: '#333a52' }), arms = [-1, 1].map((s) => limb(kit, d, c, s)); return { d, arms, x, z, y: Math.max(y0, ground(x, z) + 0.01) } }
  const people = [7.05, 7.45, 7.85, 8.25, 8.62].map((x, i) => stood(x, i % 2 ? 0.75 : 1.2, i)), bare = stood(9.4, 1.2, 5), hats = HAT.map((c) => { const h = kit.live(g); kit.disk(h, c, 0.1, 0.1, 0, 0, 0, 0.085); kit.disk(h, c, 0.165, 0.02); kit.disk(h, '#fff4dc', 0.102, 0.022, 0, 0.02, 0, 0.1); return h })
  const eye = kit.live(g), OFF = (i: number) => START + 0.3 + i * 0.07, DOWN = (i: number) => 10.1 + i * 0.42
  act('streets', g, {
    seconds: 15.5,
    cues: [[0.3, () => sound.hiss({ from: 300, to: 1000, dur: 1.2, vol: 0.2 })], ...hits.slice(1, LAST).map(([q, x, z, s], i): Cue => [q, () => { sound.note(50 + i * 4, { voice: 'wood', dur: 0.14, vol: 0.12 + 0.1 * s }); sound.glide(180 + i * 90, 420 + i * 120, { dur: 0.22, vol: 0.06 }); sparks.burst(V(x, ground(x, z) + 0.2, z), { n: Math.round(18 * s), colors: ['#ffffff', '#dbe6fb'], up: 0.7, speed: 0.9, size: 0.05 }) }]), [5.1, () => sound.glide(640, 160, { dur: 0.9, vol: 0.06 })], [7.1, () => sound.hiss({ from: 1200, to: 300, dur: 0.9, vol: 0.12 })], [START, () => { sound.hiss({ from: 260, to: 1700, dur: 1.8, vol: 0.36 }); sound.glide(240, 700, { dur: 1.4, vol: 0.05 }) }], [START + 0.35, () => sound.glide(420, 1200, { dur: 0.5, vol: 0.08 })], ...HAT.map((_, i): Cue => [DOWN(i), () => sound.note([60, 64, 67, 72, 76][i], { voice: 'wood', dur: 0.16, vol: 0.22 })]), [12.7, () => sound.tune('48:.5 r:.5 43:1', { bpm: 180, voice: 'brass', vol: 0.09 })]],
    play(t) {
      g.visible = t > 0
      { const a = leap(t), i = hits.reduce((n, [q], m) => (t >= q ? m : n), 0), hit = i && i < LAST ? hop(t, hits[i][0] - 0.02, hits[i][0] + 0.2) : 0, tired = ramp(t, 4.9, 5.7), size = a.size * ramp(t, 0.1, 0.45) * (1 - 0.6 * tired) * (1 - ramp(t, 6, 6.3)); pose(old, a.x, a.y - 0.13 * tired, a.z, lerp(a.way * 0.5 - 0.6, -0.95, tired), size, 0.5 + 0.5 * Math.sin(t * 7), Math.max(hit, 0.9 * tired))
        old.tail.forEach((p, n) => { const b = leap(Math.max(0.3, t - (n + 1.5) * 0.045)); p.position.set(b.x, b.y - 0.13 * tired, b.z); p.scale.setScalar(Math.max(0.01, size * (1 + 0.12 * Math.sin(t * 13 + n)))) }) }
      sheet.rotation.x = 0.35 * hop(t, 4.7, 5.2) + 0.15 * hop(t, 5.2, 5.6); show(calm, hold(t, 0.2, 0.5, 14.9, 15.3), 0.6)
      { const a = dash(t), breath = ramp(t, 7.1, START), size = hold(t, 6.7, 7.1, START + 1.1, START + 1.5) * (1 + 0.14 * breath); pose(fresh, a.x, a.y, a.z, -0.12, size, t < START ? breath : 0.25)
        fresh.tail.forEach((p, n) => { const b = dash(t - (n + 1) * 0.025); p.position.set(b.x - (n + 1.6) * 0.1 * size, b.y - 0.02 * n + 0.05 * Math.sin(t * 9 - n * 0.8), b.z + 0.03 * Math.sin(t * 6 - n * 0.7)); p.scale.setScalar(Math.max(0.01, size)) }) }
      const pop1 = (i: number) => hold(t, 5.9 + i * 0.08, 6.3 + i * 0.08, 14.7, 15.2), stack = (i: number) => y0 + 0.47 * SIZE + i * 0.075, sway = 0.06 * Math.sin(t * 3.2) * ramp(t, 11.9, 12.4) * (1 - ramp(t, 14.4, 14.8))
      people.forEach(({ d, arms, x, z, y }, i) => {
        const h = OFF(i), lean = hold(t, h - 0.25, h, h + 0.6, h + 1.1), miss = hold(t, h + 0.25, h + 0.5, 11.6, 12.2), after = ramp(t, 9.4, 10); show(d, pop1(i), SIZE); d.position.set(x + 0.05 * lean, y + 0.05 * hop(t, h, h + 0.35), z); d.rotation.set(0, lerp(1.25, 1.5, after), 0); d.rotation.order = 'YXZ'; d.rotation.x = -0.1 * (1 - after) + 0.4 * lean
        arms.forEach((m, s) => m.rotation.set(-0.2 - 2.75 * miss - 1.2 * hold(t, 12.4 + i * 0.1, 12.7 + i * 0.1, 14.2, 14.6), 0, (s ? 1 : -1) * (0.12 - 0.35 * miss)))
        // All five go at once, have a look around, and come down in the same place.
        const hat = hats[i], up = part(t, h, 9.6), fall = part(t, 9.6 + i * 0.3, DOWN(i)), on = ramp(fall, 0, 1), cx = 9.15 + 0.42 * Math.cos(t * 3 + i * 1.257), cz = 1.1 + 0.3 * Math.sin(t * 3 + i * 1.257), cy = y0 + 1.02 + 0.06 * Math.sin(t * 5 + i), sit = y + 0.44 * SIZE, u = smooth(up)
        if (t < h) hat.position.set(x, sit, z); else if (t < 9.6 + i * 0.3) hat.position.set(lerp(x, cx, u), lerp(sit, cy, Math.sin((up * Math.PI) / 2)), lerp(z, cz, u)); else hat.position.set(lerp(cx, bare.x + sway * i * 0.5, on), lerp(cy, stack(i), fall * fall), lerp(cz, bare.z, on))
        const spin = t < h ? 0 : 1 - on; hat.rotation.set(Math.sin(t * 6 + i) * 0.7 * spin, t * 7 * spin, Math.cos(t * 5 + i) * 0.7 * spin - (1 - spin) * sway * i * 0.6); show(hat, pop1(i), SIZE * 1.12)
      })
      const load = HAT.reduce((n, _, i) => n + hop(t, DOWN(i), DOWN(i) + 0.25), 0), had = ramp(t, DOWN(0), DOWN(0) + 0.3); show(bare.d, pop1(5), SIZE); bare.d.scale.y *= 1 - 0.1 * load; bare.d.position.set(bare.x, bare.y, bare.z); bare.d.rotation.set(0, lerp(1.2, 1.75, had), 0.5 * sway); bare.arms.forEach((m, s) => m.rotation.set(-0.2 - 0.3 * had, 0, (s ? 1 : -1) * (0.12 + 1.15 * had + 0.12 * Math.sin(t * 9 + s) * had)))
      const go = ramp(t, 5.9, 7), h = old.head.position, far = ramp(t, 8.3, 9.8); eye.position.set(lerp(h.x + 0.2, lerp(7.7, 8.9, far), go), lerp(h.y + 0.15, y0 + lerp(0.9, 0.62, ramp(t, 10.9, 12)), go), lerp(h.z, 1.05, go))
    },
    focus: 0.1, look: eye, walk: [[0, 0, 50, 1], [4.4, 4, 44, 0.75], [5.9, 6, 38, 0.6], [7, 79, 20, 0.72], [9.6, 79, 18, 0.72], [11.6, 82, 14, 0.5], [15.5, 82, 14, 0.5]], photo: 8.7,
  })
}

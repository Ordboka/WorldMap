// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { sheep } from '@/locations/norway/rogaland/parts'
import { doll, face, limb, show } from '../shared'
import { ground } from './ground'
import { birch } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** A way over the ground, for whoever faces +x. */
export const way = (pts: [x: number, z: number][], closed = false) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)), closed); return (o: T.Object3D, k: number, y = 0) => { const u = Math.min(0.999, Math.max(0.001, k)), p = c.getPointAt(u), d = c.getTangentAt(u); o.position.set(p.x, y, p.z); o.rotation.y = Math.atan2(-d.z, d.x) } }
/** How high the water is at a spot in a lake. */
export const afloat = (k: 'oil' | 'otter') => { const s = ground().spot(k), l = ground().near(s.x, s.z, 3); return { ...s, y: l ? l.l.y : s.y } }

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- the Oil Island: a man on fire has an idea ----------
  {
    const s = afloat('oil'), g = kit.live(root, s.x, s.y, s.z), red = '#9b3a2c', roof = '#3f3d44'
    const isle = kit.group(g); kit.disk(isle, '#9a958e', 0.6, 0.07, 0, -0.05, 0, 0.55, 18).scale.z = 0.72; kit.disk(isle, '#86b651', 0.56, 0.05, 0, -0.005, 0, 0.52, 18).scale.z = 0.7; for (let i = 0; i < 12; i++) { const a = i * 0.53 + 0.1; kit.ball(isle, i % 2 ? '#a8a49e' : '#8a8681', 0.04 + 0.03 * dice(i, 1), Math.cos(a) * 0.56, 0.0, Math.sin(a) * 0.4, 0.03) }
    for (const [x, z, h] of [[-0.42, -0.1, 0.44], [-0.3, -0.24, 0.5], [0.42, -0.14, 0.42], [0.12, -0.3, 0.46]]) kit.spruce(isle, x, z, h, 0.03, { color: '#356a48' }); birch(kit, isle, -0.46, 0.08, 0.3, 0.03)
    for (let i = 0; i < 5; i++) kit.box(g, '#a87a4c', 0.075, 0.016, 0.13, 0.5 + i * 0.08, 0.05, 0.1); for (const x of [0.6, 0.82]) kit.rod(g, '#6b4a30', [x, -0.08, 0.16], [x, 0.09, 0.16], 0.012)
    const works = kit.live(g, 0, 0.044, 0), stack = kit.live(g, 0.22, 0.044, -0.13), rest = kit.live(g, 0, 0.044, 0), hut = (p: T.Object3D, x: number, z: number, w: number, d: number, h: number, turn: number) => { const o = kit.group(p, x, 0, z); o.rotation.y = turn; kit.box(o, red, w, h, d); const r = kit.cut(o, roof, [[-d * 0.62, 0], [d * 0.62, 0], [0, d * 0.42]], w + 0.03, 0, h, 0); r.rotation.y = Math.PI / 2; for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(o, '#f8f4ea', 0.016, h, 0.016, (a * w) / 2, 0, (b * d) / 2); const n = Math.round(w / 0.09); for (let i = 0; i < n; i++) kit.box(o, i === 1 ? '#5b4a3c' : kit.window, 0.036, i === 1 ? h * 0.72 : h * 0.4, 0.01, ((i + 0.5) / n - 0.5) * w * 0.92, i === 1 ? 0 : h * 0.36, d / 2 + 0.002); return o }
    hut(works, 0.02, -0.08, 0.44, 0.15, 0.16, 0); hut(works, -0.12, -0.08, 0.13, 0.17, 0.25, 0); kit.disk(stack, '#a4523c', 0.034, 0.5, 0, 0, 0, 0.024, 10); kit.disk(stack, '#6f3b2c', 0.029, 0.03, 0, 0.48, 0, 0.029, 10)
    hut(rest, -0.3, 0.09, 0.19, 0.11, 0.1, 0.5); const barrel = (p: T.Object3D, x: number, y: number, z: number, c = '#3f6f9a') => { kit.disk(p, c, 0.028, 0.07, x, y, z, 0.028, 10); for (const h of [0.012, 0.05]) kit.disk(p, '#26262c', 0.03, 0.008, x, y + h, z, 0.03, 10) }; for (let i = 0; i < 9; i++) barrel(rest, 0.06 + (i % 5) * 0.066 + (i > 4 ? 0.033 : 0), i > 4 ? 0.07 : 0, 0.13, ['#3f6f9a', '#b5442f', '#4f7a5a'][i % 3])
    // The first factory, on the shore, which is only here for a moment.
    const FX = -0.98, FZ = 0.02, first = kit.live(g, FX, 0.03, FZ); kit.disk(first, '#86b651', 0.27, 0.08, 0, -0.08, 0, 0.25, 16); hut(first, 0, 0, 0.27, 0.15, 0.17, 0.15); kit.disk(first, '#a4523c', 0.026, 0.38, 0.05, 0, -0.1, 0.02, 8); for (let i = 0; i < 3; i++) barrel(first, -0.14 + i * 0.066, 0, 0.14)
    const flames = Array.from({ length: 8 }, (_, i) => { const f = kit.live(g, FX - 0.12 + (i % 4) * 0.08, 0.1 + Math.floor(i / 4) * 0.12, FZ + 0.09 - Math.floor(i / 4) * 0.1); kit.cone(f, kit.lit(i % 2 ? '#ff7a24' : '#ff9a3a'), 0.055, 0.24, 0, 0, 0, 7); kit.cone(f, kit.lit('#ffe08a'), 0.03, 0.14, 0, 0, 0.03, 7); return f })
    const storm = kit.live(g, FX, 0.94, FZ); for (const [x, y, r] of [[0, 0, 0.2], [0.2, -0.03, 0.14], [-0.2, -0.02, 0.15], [0.06, 0.1, 0.13]]) kit.ball(storm, '#5d6478', r, x, y, 0, r * 0.66, r * 0.8); const bolt = kit.live(g, FX, 0, FZ); kit.cut(bolt, kit.lit('#fff6b0'), [[0.07, 0.95], [-0.1, 0.62], [0.0, 0.62], [-0.07, 0.3], [0.17, 0.7], [0.06, 0.7], [0.18, 0.95]], 0.03); kit.halo(bolt, '#fff2b0', 1.5, 0, 0.45, 0.1, { strength: 0.8, always: true })
    const man = doll(kit, g, '#33475e', { hat: '#26242c', trousers: '#4a4650' }), arms = [-1, 1].map((k) => limb(kit, man, '#33475e', k)); man.scale.setScalar(0.56); const coat = [0, 1, 2, 3, 4].map((i) => { const f = kit.live(man, [-0.1, 0.1, 0, -0.08, 0.09][i], [0.16, 0.18, 0.5, 0.3, 0.32][i], [0.05, 0.05, -0.08, -0.04, -0.04][i]); kit.cone(f, kit.lit(i % 2 ? '#ff8a2c' : '#ffc04a'), 0.06, 0.24, 0, 0, 0, 6); return f }), idea = kit.live(g); kit.ball(idea, kit.lit('#ffe48a'), 0.05, 0, 0.03, 0, 0.055); kit.box(idea, '#9aa0a6', 0.035, 0.035, 0.035, 0, -0.045, 0); kit.halo(idea, '#ffd870', 0.6, 0, 0.02, 0, { strength: 0.7, always: true })
    const lamp = kit.live(arms[1], 0.02, -0.21, 0.02); kit.disk(lamp, '#c9973a', 0.05, 0.03, 0, -0.1, 0); kit.disk(lamp, kit.lit('#ffe9a8'), 0.035, 0.09, 0, -0.07, 0, 0.028, 10); kit.disk(lamp, '#c9973a', 0.04, 0.015, 0, 0.02, 0); const shine = kit.halo(lamp, '#ffca68', 0.9, 0, -0.03, 0, { strength: 0.75, always: true })
    const puffs = Array.from({ length: 6 }, () => { const o = kit.live(g); kit.ball(o, '#8f8f96', 0.06); return o }), boat = kit.live(g), hull = kit.boat(boat, 0, 0, { len: 0.42, color: '#f4efe2', cabin: '#ffffff' }); hull.name = 'hull'; kit.box(boat, '#b5442f', 0.36, 0.012, 0.146, -0.02, 0.028, 0); const load = kit.live(boat); for (const x of [0.03, 0.09]) for (const z of [-0.032, 0.032]) barrel(load, x, 0.045, z, '#3f6f9a')
    const JX = 0.72, SPL = V(-0.62, 0, 0.36)
    act('oil', g, {
      seconds: 14,
      cues: [[1.1, () => sound.hiss({ from: 120, to: 260, dur: 1.2, vol: 0.12 })], [2.3, () => { sound.hiss({ from: 5200, to: 700, dur: 0.35, vol: 0.2 }); sound.note(26, { voice: 'wood', dur: 1.2, vol: 0.3, delay: 0.12 }) }], [2.5, () => sound.hiss({ from: 900, to: 1500, dur: 2.4, vol: 0.05 })], ...[2.9, 3.05, 3.2].map((q): Cue => [q, () => sound.note(62, { voice: 'wood', dur: 0.05, vol: 0.1 })]), [3.75, () => { sound.hiss({ from: 2600, to: 300, dur: 0.8, vol: 0.2 }); sparks.burst(V(s.x + SPL.x, s.y + 0.04, s.z + SPL.z), { n: 34, colors: ['#d9f0f4', '#8cc6d4', '#ffffff'], up: 1.5, speed: 0.7 }) }], [6.5, () => sound.tune('72:.25 79:1', { bpm: 180, voice: 'glass', vol: 0.12 })], ...[7.2, 7.65, 8.0].map((q, i): Cue => [q, () => sound.note(48 + i * 4, { voice: 'wood', dur: 0.12, vol: 0.18 })]), [9, () => sound.note(50, { voice: 'brass', dur: 0.5, vol: 0.08 })], [9.4, () => sound.tune('60:.5 64:.5 67:.5 72:1 67:.5 72:1.5', { bpm: 180, voice: 'glass', vol: 0.1 })]],
      play(t) {
        // Lightning, a coat on fire, a splash. And from the water he sees the one place where this can happen again without bothering anybody.
        const gone = hold(t, 0.35, 0.8, 7.1, 7.5), old = hold(t, 0.4, 0.9, 5.3, 6)
        works.scale.set(1, Math.max(0.01, t > 5 ? pop(part(t, 7.1, 7.6)) : 1 - gone), 1); works.visible = works.scale.y > 0.02; const c = t > 5 ? pop(part(t, 7.55, 8)) : 1 - gone; stack.scale.set(1, Math.max(0.01, c), 1); stack.visible = c > 0.02; const e = t > 5 ? pop(part(t, 7.9, 8.4)) : 1 - gone; rest.scale.set(1, Math.max(0.01, e), 1); rest.visible = e > 0.02
        first.visible = old > 0.01; first.scale.set(1, Math.max(0.01, old), 1); const cl = hold(t, 0.9, 1.7, 3.2, 4.2); show(storm, cl); storm.position.x = FX - 0.7 * (1 - ramp(t, 0.9, 1.9)) - 0.6 * ramp(t, 3, 4.2); bolt.visible = (t > 2.3 && t < 2.42) || (t > 2.5 && t < 2.62)
        flames.forEach((f, i) => { const k = hold(t, 2.4 + i * 0.06, 2.8 + i * 0.06, 5, 5.8); f.visible = k > 0.01; f.scale.set(k || 0.01, Math.max(0.01, k * (0.8 + 0.35 * Math.sin(t * 17 + i * 2))), k || 0.01) })
        // He runs, he jumps, he swims, he thinks.
        const ember = t > 2.6 && t < 3.75; coat.forEach((f, i) => { f.visible = ember; f.scale.setScalar(0.8 + 0.35 * Math.sin(t * 21 + i * 2)) }); man.visible = t < 0.4 || t > 2.6; man.rotation.set(0, 0, 0)
        const run = part(t, 2.6, 3.3), jump = part(t, 3.3, 3.75), swim = ramp(t, 4.1, 5.9), climb = ramp(t, 5.9, 6.3), stroll = ramp(t, 8.6, 9.6)
        if (t < 0.4 || t > 9.6) { man.position.set(JX, 0.066, 0.1); man.rotation.y = 0.2 } else if (t < 3.3) { man.position.set(lerp(FX + 0.1, FX + 0.22, run), 0.05 + 0.03 * Math.abs(Math.sin(t * 16)), lerp(FZ + 0.16, FZ + 0.22, run)); face(man, 1, 0.7) } else if (t < 3.75) { man.position.set(lerp(FX + 0.22, SPL.x, jump), 0.05 + 0.3 * hop(jump, 0, 1) - 0.1 * jump, lerp(FZ + 0.22, SPL.z, jump)); face(man, 1, 0.5); man.rotation.x = 1.0 * jump }
        else if (t < 5.9) { man.position.set(lerp(SPL.x, -0.36, swim), -0.17 + 0.012 * Math.sin(t * 6) - 0.08 * hop(t, 3.75, 4.1), lerp(SPL.z, 0.33, swim)); face(man, 1, lerp(1, 0, ramp(t, 4, 4.4))) } else if (t < 8.6) { man.position.set(lerp(-0.36, -0.2, climb), lerp(-0.17, 0.05, climb) + 0.06 * hop(t, 6.5, 6.8), lerp(0.33, 0.22, climb)); face(man, lerp(1, 0.1, climb), lerp(0, 1, climb)); man.rotation.z = 0.12 * Math.sin(t * 30) * hold(t, 6.1, 6.2, 6.4, 6.5) }
        else { man.position.set(lerp(-0.2, JX, stroll), lerp(0.05, 0.066, stroll) + 0.012 * Math.abs(Math.sin(t * 13)), lerp(0.24, 0.1, stroll)); face(man, 1, lerp(1, 0.0, hold(t, 8.6, 8.8, 9.4, 9.7))) }
        const panic = hold(t, 2.6, 2.7, 3.7, 3.8), up = hold(t, 9.7, 10.2, 12.6, 13.4), point = hold(t, 6.5, 6.7, 7.9, 8.3); arms[0].rotation.x = -2.8 * panic - 2.5 * point - 1.4 * hold(t, 4.1, 4.3, 5.6, 5.9) * (1 + 0.4 * Math.sin(t * 7)); arms[1].rotation.x = -2.8 * panic - 1.4 * hold(t, 4.1, 4.3, 5.6, 5.9) * (1 - 0.4 * Math.sin(t * 7)) - 2.6 * up; lamp.visible = t < 0.4 || t > 9.4; lamp.rotation.x = 2.6 * up; shine.visible = up > 0.05; shine.scale.setScalar(0.3 + 1.5 * up)
        show(idea, hold(t, 6.4, 6.6, 7.6, 7.9)); idea.position.set(-0.2, 0.46, 0.22)
        puffs.forEach((o, i) => { const k = part((t - 8.2 + i * 0.55) % 3.3, 0, 3.3), v = hold(t, 8.2 + i * 0.4, 8.6 + i * 0.4, 12.6, 13.4) * hold(k, 0, 0.12, 0.7, 1); show(o, v * (0.6 + 1.1 * k)); o.position.set(0.22 + 0.4 * k * k, 0.58 + 0.6 * k, -0.13) })
        // The lamp oil leaves, and the boat comes home empty.
        const q = ramp(t, 9.2, 13.4), a = q * TAU; boat.position.set(JX + 0.02 - 0.42 * (1 - Math.cos(a)) , 0.012 + 0.006 * Math.sin(t * 2), 0.42 + 0.14 * (1 - Math.cos(a)) + 0.1 * Math.sin(a)); boat.rotation.y = q > 0 && q < 1 ? Math.atan2(-0.14 * Math.sin(a) - 0.1 * Math.cos(a), -0.42 * Math.sin(a)) : -Math.PI / 2; load.visible = t < 0.4 || t > 8.3
      },
      idle(t) { boat.position.y = 0.012 + 0.006 * Math.sin(t * 2) }, focus: 0.08, look: [-0.12, 0.66, 0.1], walk: [[0, 0, 35]], photo: 3.45,
    })
  }

  // ---------- Anundshög: two ships of stone, nose to nose ----------
  {
    const s = spot('ships'), g = kit.live(root, s.x, s.y, s.z), GREY = ['#a3a09a', '#8f8d8a', '#b3afa6', '#99948c'], Z = 0.44; kit.disk(g, '#93bf58', 1.27, 0.04, 0, -0.02, 0, 1.24, 36)
    // The mound with its steps, the rune stone in front, and the row of stones that Folkvid put along his road.
    const hill = kit.group(g, -0.28, 0.01, -0.6); kit.lathe(hill, '#86b04c', [[0.55, 0], [0.47, 0.12], [0.33, 0.25], [0.18, 0.31], [0, 0.315]], 0, 0, 0, 26); for (let i = 0; i < 11; i++) { const k = i / 10; kit.box(hill, '#a98458', 0.11, 0.022, 0.045, 0.1 + 0.02 * k, 0.012 + 0.27 * Math.sin(k * 1.45), 0.54 - 0.36 * k) }
    const rune = kit.group(g, 0.44, 0.0, -0.16); rune.rotation.y = -0.12; kit.cut(rune, '#a8a49c', [[-0.085, 0], [0.085, 0], [0.095, 0.2], [0.05, 0.36], [-0.03, 0.38], [-0.09, 0.27]], 0.055); kit.tube(rune, '#a8382a', [[-0.05, 0.05, 0.03], [-0.055, 0.22, 0.03], [-0.01, 0.31, 0.03], [0.045, 0.27, 0.03], [0.055, 0.05, 0.03]], 0.008); for (let i = 0; i < 9; i++) kit.box(rune, '#a8382a', 0.005, 0.03, 0.006, -0.026 + (i % 3) * 0.026, 0.07 + Math.floor(i / 3) * 0.06, 0.029).rotation.z = 0.5 * (dice(i, 3) - 0.5)
    for (let i = 0; i < 5; i++) kit.box(g, GREY[i % 4], 0.045, 0.13 + 0.05 * dice(i, 4), 0.03, 0.62 + i * 0.105, -0.01, -0.2 - i * 0.1).rotation.y = i
    for (const [x, z] of [[-1.0, -0.42], [0.36, -1.0]]) birch(kit, g, x, z, 0.36, 0.01)
    /** A hull from bow to stern along x, `long` and `beam` half as wide, higher at both ends. */
    const RAIL = (u: number) => 0.105 + 0.15 * Math.abs(u) ** 3.2, girth = (u: number) => (1 - u * u) ** 0.8, loft = (long: number, beam: number) => {
      const pos: number[] = [], quad = (...p: [number, number, number][]) => { for (const i of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) pos.push(...p[i]) }, N = 12
      for (let i = 0; i < N; i++) { const a = -1 + (2 * i) / N, b = -1 + (2 * (i + 1)) / N, x = (u: number) => (u * long) / 2; for (const k of [-1, 1]) quad([x(a), RAIL(a), k * beam * girth(a)], [x(b), RAIL(b), k * beam * girth(b)], [x(b) * 0.94, 0, k * beam * 0.45 * girth(b)], [x(a) * 0.94, 0, k * beam * 0.45 * girth(a)]); quad([x(a), RAIL(a) - 0.045, beam * 0.9 * girth(a)], [x(b), RAIL(b) - 0.045, beam * 0.9 * girth(b)], [x(b), RAIL(b) - 0.045, -beam * 0.9 * girth(b)], [x(a), RAIL(a) - 0.045, -beam * 0.9 * girth(a)]) }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); return geo
    }
    /** `side` -1 lies to the west and points east. The stones stay; the rest comes up out of the grass between them. */
    const ship = (side: number, long: number, beam: number, wood: string, sail: [string, string], captain: string, look: Parameters<typeof doll>[3], crew: string[]) => {
      const o = kit.live(g), home = side * (long / 2 + 0.075), n = 9; o.rotation.y = side < 0 ? 0 : Math.PI
      for (const k of [-1, 1]) for (let i = 1; i < n; i++) { const u = -1 + (2 * i) / n, h = 0.095 + 0.07 * u * u + 0.02 * dice(i, k + 5), q = kit.box(o, GREY[(i + (k > 0 ? 1 : 0)) % 4], 0.042, h, 0.03, (u * long) / 2, -0.01, k * (beam * girth(u) + 0.026)); q.rotation.set(0, i * 0.7, 0.12 * (dice(i, k + 9) - 0.5)) } for (const u of [-1, 1]) kit.box(o, GREY[1], 0.05, 0.25, 0.04, (u * long) / 2, -0.01, 0).rotation.y = 0.4
      const up = kit.live(o); kit.mesh(up, loft(long * 0.94, beam), wood); kit.rod(up, '#8a6a4c', [-0.03, 0.05, 0], [-0.03, 0.62, 0], 0.011); const cloth = kit.live(up, -0.03, 0.6, 0); cloth.rotation.y = side < 0 ? -0.75 : 0.75; kit.rod(cloth, '#8a6a4c', [0, 0, -0.17], [0, 0, 0.17], 0.008); const sheet = kit.live(cloth); for (let i = 0; i < 6; i++) kit.box(sheet, sail[i % 2], 0.012, 0.3, 0.054, 0.012 + 0.012 * Math.sin(((i + 0.5) / 6) * Math.PI), -0.3, -0.135 + i * 0.054)
      const oars = [-0.24, -0.1, 0.05].flatMap((x) => [-1, 1].map((k) => { const r = kit.live(up, x * long * 1.05, RAIL(0) + 0.01, k * beam * 0.95); kit.rod(r, '#c79a62', [0, 0.03, -k * 0.05], [0, -0.075, k * 0.17], 0.007); kit.box(r, '#c79a62', 0.03, 0.045, 0.01, 0, -0.105, k * 0.18); return r })), rowers = crew.map((c, i) => { const d = doll(kit, up, c, { hair: ['#c98a4a', '#6d4630', '#e2c069'][i % 3], trousers: '#5a4a3e' }); d.scale.setScalar(0.36); d.position.set([-0.25, -0.115, 0.07][i] * long, 0.06, 0.0); d.rotation.y = -Math.PI / 2; return d })
      const who = doll(kit, up, captain, look), arms = [-1, 1].map((k) => limb(kit, who, captain, k)); who.scale.setScalar(0.5); who.position.set(long * 0.3, 0.075, 0); kit.ball(who, '#9aa1a8', 0.104, 0, 0.475, -0.008, 0.085); kit.disk(who, '#6f767e', 0.108, 0.022, 0, 0.462, -0.004, 0.106, 14); kit.box(who, '#6f767e', 0.018, 0.075, 0.014, 0, 0.405, 0.1); if (side < 0) { kit.ball(who, '#c9722e', 0.075, 0, 0.36, 0.07, 0.085, 0.05); kit.box(who, '#8f2f2a', 0.2, 0.26, 0.02, 0, 0.1, -0.1) } else for (const k of [-1, 1]) kit.tube(who, '#e2c069', [[k * 0.08, 0.4, 0.02], [k * 0.105, 0.3, 0.05], [k * 0.095, 0.19, 0.07]], 0.02)
      return { o, home, side, up, sheet, oars, rowers, who, arms }
    }
    const fleet = [ship(-1, 0.98, 0.115, '#8a5a38', ['#c8402f', '#f4ecd9'], '#5f6f86', {}, ['#7a8a5c', '#a8744a', '#6a5a78']), ship(1, 0.94, 0.165, '#6d4a34', ['#e2a93a', '#3f6f9a'], '#3f7a6a', { skirt: '#7a3f4a' }, ['#8a4f42', '#4f6a86', '#b08a4c'])]
    const ewe = sheep(kit, g), GRASS: [number, number, number][] = [[9.0, 1.0, -0.12], [12.4, 1.0, -0.12], [13.3, 0.86, 0.78], [14.3, 0, 0.86], [14.7, 0, 0.62], [15.6, 0, 0.44], [16.7, 0, 0.44], [17.3, 0, 0.16], [18.2, 0.55, 0.06], [19, 1.0, -0.12]]; ewe.scale.setScalar(0.42); for (const k of [-1, 1]) kit.ball(ewe, '#f6f3ea', 0.07, -0.05, 0.22, k * 0.07, 0.08)
    const buds = Array.from({ length: 16 }, (_, i) => { const o = kit.live(g, -1.0 + (i / 15) * 2, 0.02, 0.76 + 0.22 * dice(i, 2) - 0.18 * ((i / 7.5 - 1) ** 2)); kit.rod(o, '#5f8f3e', [0, 0, 0], [0, 0.05, 0], 0.005); kit.ball(o, ['#ffffff', '#f2c230', '#8a6fc0'][i % 3], 0.018, 0, 0.055, 0); return o }), clods = Array.from({ length: 12 }, () => { const o = kit.live(g); kit.box(o, '#6f9a42', 0.03, 0.022, 0.026); return o })
    const pose = (t: number) => {
      // They come out of the grass, take a run, and stop. Then both of them give way, to the same side.
      const up = hold(t, 0.5, 1.9, 11.4, 12.9), run = 0.17 * ramp(t, 1.9, 2.7) * (1 - part(t, 2.9, 4.05) ** 2), over = 0.19 * (hold(t, 6.7, 7.3, 8.2, 8.75) - hold(t, 8.2, 8.75, 9.7, 10.3)), row = hold(t, 1.9, 2.1, 3.9, 4.05), jolt = t > 4.05 ? Math.exp((4.05 - t) * 4) * Math.sin((t - 4.05) * 16) : 0
      fleet.forEach(({ o, home, side, up: wood, sheet, oars, rowers, who, arms }, i) => {
        o.position.set(home + side * run, 0.018, Z + over); o.rotation.z = -0.09 * jolt; wood.visible = up > 0.01; wood.position.y = -0.85 * (1 - up); const wind = t < 12.9 ? ramp(t, 1.7, 2.3) * (1 - ramp(t, 10.8, 11.4)) : 0; sheet.scale.y = Math.max(0.06, wind)
        const side_ = hold(t, 6.7, 6.8, 7.2, 7.3) + hold(t, 8.2, 8.3, 8.7, 8.8) + hold(t, 9.7, 9.8, 10.2, 10.3), work = Math.max(row, side_); oars.forEach((r, k) => { r.rotation.y = 0.55 * Math.sin(t * 10.5) * work * (k % 2 ? 1 : -1); r.rotation.x = (k % 2 ? -1 : 1) * 0.22 * (0.5 + 0.5 * Math.cos(t * 10.5)) * work }); rowers.forEach((d, k) => { d.rotation.x = 0.28 * Math.sin(t * 10.5) * work - 0.5 * jolt + 0.2 * hold(t, 10.8 + k * 0.1, 11.2, 12.8, 13) })
        // The one shouts, then the other. After the second try neither has anything to say.
        const mine = i ? hold(t, 5.6, 5.8, 6.5, 6.7) : hold(t, 4.7, 4.9, 5.5, 5.7), shrug = hold(t, 7.35, 7.5, 7.95, 8.15) + hold(t, 8.85, 9, 9.45, 9.65), sulk = ramp(t, 10.5, 10.9), turn = Math.PI / 2 + (i ? -1 : 1) * 0.15; who.rotation.set(0.25 * jolt, turn - (i ? -1 : 1) * 1.5 * sulk, 0); who.position.y = 0.075 + 0.02 * Math.abs(Math.sin(t * 13)) * mine
        arms[0].rotation.x = -1.5 * mine * (1 + 0.25 * Math.sin(t * 13)) - 0.7 * shrug - 1.25 * sulk; arms[1].rotation.x = -2.4 * mine - 0.7 * shrug - 1.25 * sulk - 2.6 * hold(t, 2.5, 2.8, 3.6, 3.9); arms[0].rotation.z = -0.9 * shrug + 0.75 * sulk; arms[1].rotation.z = 0.9 * shrug - 0.75 * sulk + 0.5 * mine * Math.sin(t * 13)
      })
      clods.forEach((o, i) => { const k = (t * 2.2 + i / 12) % 1, side = i % 2 ? 1 : -1; o.visible = t > 2.9 && t < 4.05; o.position.set(side * (0.09 + run + 0.03 * dice(i, 1)) , 0.02 + 0.3 * k * (1 - k), Z + (dice(i, 2) - 0.5) * (0.1 + 0.4 * k)); o.rotation.set(k * 5, i, 0) })
      // A thousand summers later somebody small has no trouble at all.
      buds.forEach((o, i) => show(o, t < 0.5 ? 1 : 1 - ramp(t, 0.5, 1) + pop(part(t, 12.6 + i * 0.05, 13.1 + i * 0.05)) * +(t > 12.6)))
      let i = 0; while (i < GRASS.length - 2 && t >= GRASS[i + 1][0]) i++; const [a, x0, z0] = GRASS[i], [b, x1, z1] = GRASS[i + 1], k = t < a ? 0 : part(t, a, b), go = k > 0 && k < 1 && x0 !== x1 || k > 0 && k < 1 && z0 !== z1, stop = hold(t, 15.7, 15.9, 16.4, 16.6); ewe.position.set(lerp(x0, x1, k), 0.015 + (go ? 0.02 * Math.abs(Math.sin(t * 13)) : 0), lerp(z0, z1, k)); ewe.rotation.y = go ? Math.atan2(z0 - z1, x1 - x0) : stop > 0 ? Math.PI / 2 + 0.9 * Math.sin((t - 15.7) * 6) * stop : t > 14.7 && t < 17 ? Math.PI / 2 : 2.6
    }
    act('ships', g, {
      seconds: 19.5, solo: true,
      cues: [[0.5, () => { sound.hiss({ from: 140, to: 320, dur: 1.3, vol: 0.12 }); sound.note(38, { voice: 'brass', dur: 1.2, vol: 0.12 }) }], [1.7, () => sound.note(45, { voice: 'brass', dur: 0.9, vol: 0.1 })], ...Array.from({ length: 5 }, (_, i): Cue => [2.7 + i * 0.3, () => sound.note(33, { voice: 'wood', dur: 0.12, vol: 0.22 })]), [4.1, () => { sound.glide(500, 150, { dur: 0.45, vol: 0.07, type: 'sawtooth' }); sound.note(28, { voice: 'wood', dur: 0.4, vol: 0.25 }) }], [4.8, () => sound.tune('48:.5 48:.5 51:1', { bpm: 190, voice: 'brass', vol: 0.1 })], [5.7, () => sound.tune('60:.5 60:.5 63:1', { bpm: 190, voice: 'brass', vol: 0.08 })], ...[6.7, 8.2, 9.7].map((q): Cue => [q, () => sound.hiss({ from: 260, to: 480, dur: 0.6, vol: 0.09 })]), [7.4, () => sound.note(55, { voice: 'wood', dur: 0.12, vol: 0.18 })], [8.9, () => sound.note(55, { voice: 'wood', dur: 0.12, vol: 0.18 })], [10.6, () => sound.glide(330, 180, { dur: 0.7, vol: 0.05 })], [11.6, () => sound.tune('67:1 64:1 62:1 60:2', { bpm: 130, voice: 'glass', vol: 0.09 })], [16, () => { for (const d of [0, 0.32]) sound.glide(430, 390, { dur: 0.24, vol: 0.06, type: 'sawtooth', delay: d }) }]],
      play: pose,
      focus: 0.086, look: [0, -0.12, 0.42], walk: [[0, 0, 27], [4.1, 0, 27], [5, 0, 24, 0.84], [10.9, 0, 24, 0.84], [12.6, 0, 27, 0.95], [14.4, 0, 30, 0.88], [17.3, 0, 30, 0.88], [19, 0, 27]], photo: 5.0,
    })
  }
}

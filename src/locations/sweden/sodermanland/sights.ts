// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, face, home, limb, show } from '../shared'
import { jetty } from '../stockholm/models'
import { ground } from './ground'
import { CELL, blossom, gripsholm, lilac, sundby, townHall } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export const GOLD = '#f2c23a'
export const crown = (kit: Stage['kit'], p: T.Object3D, r = 0.075) => { const c = kit.live(p); kit.disk(c, GOLD, r, 0.045, 0, 0, 0, r * 1.1, 14); for (let i = 0; i < 6; i++) { kit.cone(c, GOLD, 0.024, 0.06, Math.cos(i * 1.047) * r, 0.035, Math.sin(i * 1.047) * r, 4); kit.ball(c, i % 2 ? '#c23b2a' : '#2f6fae', 0.012, Math.cos(i * 1.047) * r * 1.06, 0.022, Math.sin(i * 1.047) * r * 1.06) } return c }
/** Walks a doll along points: [second, x, z]. It looks where it goes, and stands still in between. */
export const stroll = (d: T.Object3D, t: number, way: [number, number, number][], y = 0.02, look = 1) => {
  const n = way.findIndex(([q]) => q > t), b = way[n < 0 ? way.length - 1 : n], a = way[Math.max(0, (n < 0 ? way.length : n) - 1)], k = part(t, a[0], b[0]), far = Math.hypot(b[1] - a[1], b[2] - a[2]), go = far > 0.01 && k > 0 && k < 1
  d.position.set(lerp(a[1], b[1], k), y + (go ? 0.02 * Math.abs(Math.sin(t * 11)) : 0), lerp(a[2], b[2], k)); if (go) face(d, b[1] - a[1], b[2] - a[2]); else face(d, 0, look); return go
}

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- Gripsholm: two brothers and one cell ----------
  {
    const s = spot('gripsholm'), g = kit.live(root, s.x, s.y, s.z), K = 1.2, CX = 0.42, CZ = -0.62, blue = kit.water('#2f7fa6', '#8fd0de')
    kit.disk(g, '#8cc05a', 1.68, 0.04, 0, -0.02, 0, 1.66, 44)
    for (const [c, x, z, a, b, h] of [[blue, CX - 0.05, CZ - 0.08, 1.24, 0.94, 0.028], ['#b9ab98', CX - 0.03, CZ, 1.12, 0.8, 0.034], ['#83b856', CX - 0.03, CZ, 1.09, 0.77, 0.04]] as const) { const m = kit.disk(g, c, 1, h, x, 0, z, 1, 44); m.scale.set(a, 1, b) }
    const castle = kit.live(g, CX, 0.035, CZ); castle.scale.setScalar(K); const { gate, panel } = gripsholm(kit, castle), X = CX + CELL.x * K, Z = CZ + CELL.z * K, FLOOR = 0.06, DOOR = Z + CELL.r * K
    kit.box(g, '#d9cba6', 0.3, 0.016, 0.36, X, 0.026, DOOR + 0.17); kit.box(g, '#d9cba6', 1.7, 0.014, 0.12, -0.02, 0.022, 0.42)
    // Two old runestones and two cannons at the gate, as they are.
    for (const x of [-0.36, 0.36]) { kit.box(g, '#a9a49a', 0.09, 0.2, 0.035, X + x, 0.02, DOOR + 0.06); const c = kit.disk(g, '#5f8a7c', 0.022, 0.16, X + x * 1.5, 0.06, DOOR + 0.02, 0.026, 10); c.rotation.x = Math.PI / 2 }
    for (const [x, z, i] of [[-1.3, -0.35, 1], [-1.02, -0.72, 2], [1.5, -0.1, 3], [1.5, 0.78, 0]]) blossom(kit, g, x, z, 0.02, 0.46, i); for (const [x, z] of [[-0.62, -0.1], [1.46, 0.5], [-0.1, 1.42], [-1.42, 0.2]]) lilac(kit, g, x, z, 0.02, 0.2)
    const lamp = kit.live(castle, CELL.x, 0, CELL.z); kit.halo(lamp, '#ffcf80', 0.5, 0, 0.26, 0, { always: true, strength: 0.5 })
    const cast = kit.live(g), board = kit.live(cast, X + 0.78, 0.02, 0.46); kit.rod(board, '#6b4a35', [-0.15, 0, 0], [-0.15, 0.4, 0], 0.014); kit.rod(board, '#6b4a35', [0.15, 0, 0], [0.15, 0.4, 0], 0.014); kit.box(board, '#6b4a35', 0.46, 0.2, 0.02, 0, 0.24, -0.012)
    const years = ['1563', '1567', '1571'].map((y) => { const o = kit.live(board, 0, 0.34, 0.018); kit.sign(o, y, 0.155); return o })
    const erik = doll(kit, cast, '#2f4f8a', { hair: '#c98a3a', trousers: '#e8dcc0' }), johan = doll(kit, cast, '#a8322a', { hair: '#7a4a2c', trousers: '#3a2f3a' }), beard = [erik, johan].map((d, i) => kit.ball(d, i ? '#7a4a2c' : '#c98a3a', 0.05, 0, 0.385, 0.06, 0.05, 0.035)), kata = doll(kit, cast, '#e2b04a', { hair: '#5a3a2a', skirt: '#e2b04a' }), karin = doll(kit, cast, '#5f9a6a', { hair: '#e8cf80', skirt: '#5f9a6a' }), kids = ['#f4efe2', '#e59ab0'].map((c) => doll(kit, cast, c, { hair: '#7a4a2c' })), guard = doll(kit, cast, '#6f747c', { hat: '#8d939c', trousers: '#4a3a30' }), key = limb(kit, guard, '#6f747c', 1), hands = [erik, johan].map((d, i) => limb(kit, d, i ? '#a8322a' : '#2f4f8a', 1))
    void beard; const iron = kit.live(key, 0.02, -0.19, 0.02); kit.ring(iron, GOLD, 0.03, 0.009); kit.rod(iron, GOLD, [0, -0.03, 0], [0, -0.11, 0], 0.009); kit.box(iron, GOLD, 0.035, 0.012, 0.012, 0.018, -0.11, 0)
    const hat = crown(kit, cast), S = 0.56, IN = Z + 0.02, OUT = DOOR + 0.3
    act('gripsholm', g, {
      seconds: 16,
      cues: [[0.7, () => sound.hiss({ from: 180, to: 320, dur: 0.8, vol: 0.14 })], [3.3, () => { sound.note(43, { voice: 'wood', dur: 0.4, vol: 0.3 }); sound.note(79, { voice: 'bell', dur: 0.2, vol: 0.09, delay: 0.12 }) }], [4.4, () => sound.glide(700, 980, { dur: 0.25, vol: 0.06 })], [5.2, () => sound.glide(760, 1050, { dur: 0.25, vol: 0.06 })], [6, () => sound.note(60, { voice: 'bell', dur: 0.6 })], [8.5, () => sound.glide(420, 900, { dur: 0.6, vol: 0.07 })], [9.1, () => sound.tune('67:.5 72:.5 76:1', { bpm: 220, voice: 'brass', vol: 0.1 })], [11.7, () => { sound.note(43, { voice: 'wood', dur: 0.4, vol: 0.3 }); sound.note(79, { voice: 'bell', dur: 0.2, vol: 0.09, delay: 0.12 }) }], [12.4, () => sound.tune('60:.5 58:.5 57:.5 55:1.5', { bpm: 200, voice: 'brass', vol: 0.08 })], [14.6, () => sound.hiss({ from: 320, to: 180, dur: 0.8, vol: 0.12 })]],
      play(t) {
        // Erik locks up Johan. The family grows. Johan comes out, takes the crown, and Erik can see for himself what it is like in there.
        cast.visible = t > 0; lamp.visible = t > 0.9 && t < 14.9; panel.position.y = -0.42 * hold(t, 0.6, 1.3, 14.5, 15.3); gate.rotation.y = 1.75 * (hold(t, 1.2, 1.6, 3, 3.35) + hold(t, 6.1, 6.6, 7.5, 7.9) + hold(t, 9.8, 10.2, 11.4, 11.75))
        show(board, pop(ramp(t, 0.8, 1.3)) * (1 - ramp(t, 14.4, 14.9))); years.forEach((y, i) => { y.visible = i === (t < 5.9 ? 0 : t < 9.4 ? 1 : 2); y.scale.y = i === 1 ? ramp(t, 5.9, 6.1) : i === 2 ? ramp(t, 9.4, 9.6) : 1; y.scale.y = Math.max(0.01, y.scale.y) })
        const go = hold(t, 0.7, 1, 14.4, 15), high = (d: T.Object3D, z: number) => { if (d.position.z < DOOR + 0.02) d.position.y += FLOOR - 0.02; void z }
        show(johan, go, S); stroll(johan, t, [[1, X + 0.9, 0.74], [2, X - 0.02, OUT], [2.7, X - 0.1, IN], [6.6, X - 0.1, IN], [7.3, X - 0.06, OUT], [8, X - 0.42, 0.56], [14.4, X - 0.42, 0.56], [15.1, X - 0.9, 0.7]]); high(johan, 0)
        show(kata, go, S * 0.95); stroll(kata, t, [[1.3, X + 1.05, 0.76], [2.3, X + 0.02, OUT], [3, X + 0.1, IN - 0.04], [6.6, X + 0.1, IN - 0.04], [7.4, X, OUT], [8.2, X - 0.66, 0.5], [14.4, X - 0.66, 0.5], [15.1, X - 1.1, 0.7]]); high(kata, 0)
        kids.forEach((d, i) => { const born = 4.35 + i * 0.8; show(d, pop(part(t, born, born + 0.35)) * (1 - ramp(t, 14.5, 15)), 0.3); stroll(d, t, [[6.7 + i * 0.1, X + (i ? 0.04 : -0.02), IN + 0.13], [7.5 + i * 0.1, X + 0.04, OUT], [8.4 + i * 0.1, X - 0.52 - i * 0.18, 0.72], [14.4, X - 0.52 - i * 0.18, 0.72], [15.1, X - 1, 0.8]]); high(d, 0); if (t > 9.2 && t < 13.8) d.position.y += 0.05 * Math.abs(Math.sin(t * 7 + i)) })
        show(erik, go, S); stroll(erik, t, [[1, X + 0.55, 0.9], [2, X + 0.4, 0.62], [9.8, X + 0.4, 0.62], [10.5, X + 0.03, OUT], [11.2, X - 0.09, IN + 0.07], [15.1, X - 0.09, IN + 0.07]]); high(erik, 0); if (t > 2 && t < 9.7) face(erik, -0.6, t > 7.6 ? 0.1 : 0.5)
        show(karin, go, S * 0.95); stroll(karin, t, [[1.2, X + 0.8, 0.98], [2.2, X + 0.62, 0.72], [10.2, X + 0.62, 0.72], [10.9, X + 0.05, OUT], [11.5, X + 0.1, IN], [15.1, X + 0.1, IN]]); high(karin, 0)
        show(guard, go, S); stroll(guard, t, [[1, X + 0.7, 0.6], [1.9, X + 0.26, DOOR + 0.16], [15, X + 0.26, DOOR + 0.16]]); key.rotation.x = -1.4 * (hold(t, 2.7, 3, 3.7, 4) + hold(t, 6, 6.2, 6.6, 6.9) + hold(t, 11.2, 11.5, 12, 12.4)) - 0.25; face(guard, -0.5, 0.8)
        hands[0].rotation.x = -2.4 * hold(t, 1.5, 1.8, 3.2, 3.6) - 2.7 * Math.abs(Math.sin(t * 5)) * hold(t, 8.5, 8.7, 9.3, 9.7) - 1.5 * hold(t, 11.9, 12.2, 14, 14.5); hands[1].rotation.x = -1.5 * hold(t, 3.6, 3.8, 5.6, 6) - 2.8 * hold(t, 9.2, 9.6, 13.6, 14.2)
        // The crown prefers whoever is outside.
        const f = ramp(t, 8.4, 9.1), a = erik.position, b = johan.position; show(hat, go, 0.62); hat.position.set(lerp(a.x, b.x, f), lerp(a.y, b.y, f) + 0.495 * S + 0.42 * hop(f, 0, 1), lerp(a.z, b.z, f)); hat.rotation.y = f * TAU; hat.rotation.z = 0.12 * boing(t, 9.1)
      },
      focus: 0.076, look: [X + 0.02, 0.36, 0.25], walk: [[0, 0, 28]], photo: 12.6,
    })
  }

  // ---------- Stora Sundby: one window a day ----------
  {
    const s = spot('sundby'), g = kit.live(root, s.x, s.y, s.z), K = 1.3, CZ = -0.3; kit.disk(g, '#8cc05a', 1.23, 0.04, 0, -0.02, 0, 1.21, 40)
    kit.disk(g, '#dfd2b0', 0.3, 0.012, 0, 0.022, 0.5, 0.3, 26); kit.box(g, '#dfd2b0', 0.13, 0.012, 0.5, 0, 0.021, 0.9); kit.disk(g, '#8cc05a', 0.15, 0.014, 0, 0.024, 0.5, 0.15, 20); for (const x of [-0.42, 0.42]) for (let i = 0; i < 4; i++) kit.ball(g, '#5f8f4c', 0.055, x, 0.05, 0.36 + i * 0.13, 0.05)
    const castle = kit.group(g, 0, 0.02, CZ); castle.scale.setScalar(K); const panes = sundby(kit, castle), N = 12, PER = 0.86, T0 = 1.6, when = (i: number) => T0 + i * PER
    const cast = kit.live(g), grime = Array.from({ length: N }, (_, m) => { const o = kit.live(cast, 0, 0.02, CZ), mine = panes.filter((_, i) => Math.floor((i * N) / panes.length) === m); for (const p of mine) kit.box(o, ['#6f675a', '#7c7263'][m % 2], 0.056 * K, 0.086 * K, 0.012, p.x * K, (p.y - 0.006) * K, (p.z + 0.011) * K); return { o, x: mine.reduce((a, p) => a + p.x, 0) / mine.length, y: mine.reduce((a, p) => a + p.y, 0) / mine.length, z: Math.max(...mine.map((p) => p.z)) } })
    const TREES = [[-1.1, 0.06], [1.12, 0.04], [-0.78, 0.84], [0.78, 0.86]]
    // Trees that go through a whole year. At rest it is May.
    const trees = TREES.map(([x, z]) => { kit.disk(g, '#5f4a3c', 0.035, 0.24, x, 0.01, z, 0.022, 6); for (let k = 0; k < 5; k++) kit.rod(g, '#5f4a3c', [x, 0.2, z], [x + 0.11 * Math.cos(k * 1.257), 0.36, z + 0.11 * Math.sin(k * 1.257)], 0.01); return ['#fdfaf4', '#6fa84a', '#e08a2e', '#f7fafc'].map((c, k) => { const o = kit.live(g, x, 0.36, z); if (k < 3) { kit.ball(o, c, 0.16, 0, 0, 0, 0.14); kit.ball(o, k === 2 ? '#c9502c' : c, 0.1, 0.09, -0.05, 0.05, 0.09) } else for (let j = 0; j < 5; j++) kit.ball(o, c, 0.045, 0.1 * Math.cos(j * 1.257), 0, 0.1 * Math.sin(j * 1.257), 0.022); return o }) })
    const snow = kit.live(cast), white = '#f3f8fb'; kit.disk(snow, white, 1.2, 0.03, 0, 0.018, 0, 1.18, 40); const caps = kit.live(cast, 0, 0.02, CZ); for (const a of [-1, 1]) for (const b of [-1, 1]) { kit.cone(caps, white, 0.15 * K, 0.075 * K, a * 0.42 * K, 0.826 * K, b * 0.22 * K, 4).rotation.y = Math.PI / 4; kit.box(caps, white, 0.31 * K, 0.02, 0.33 * K, a * 0.42 * K, 0.715 * K, b * 0.22 * K) }; kit.box(caps, white, 0.55 * K, 0.02, 0.36 * K, 0, 0.4 * K, 0.18 * K)
    const flakes = Array.from({ length: 34 }, (_, i) => { const o = kit.live(cast); kit.ball(o, '#ffffff', 0.016); return { o, x: (dice(i, 1) - 0.5) * 2, z: (dice(i, 2) - 0.35) * 1.5, k: dice(i, 3) } }), leaves = Array.from({ length: 14 }, (_, i) => { const o = kit.live(cast); kit.ball(o, ['#e08a2e', '#c9502c', '#e8b83a'][i % 3], 0.025, 0, 0, 0, 0.008); return { o, i } })
    const lift = kit.live(cast), lines = kit.live(lift); kit.box(lift, '#8a5a34', 0.3, 0.025, 0.11, 0, -0.012, 0); for (const u of [-0.14, 0.14]) { kit.rod(lift, '#8a5a34', [u, 0, 0.05], [u, 0.1, 0.05], 0.008); kit.rod(lines, '#d8cdb4', [u, 0, -0.03], [u, 1, -0.03], 0.0045) } kit.rod(lift, '#8a5a34', [-0.14, 0.1, 0.05], [0.14, 0.1, 0.05], 0.008); const pail = kit.disk(lift, '#8f989e', 0.028, 0.05, -0.1, 0.012, 0.01, 0.036, 10); pail.name = 'pail'
    const man = doll(kit, lift, '#3f6f9a', { hat: '#4a4038', hair: '#b9b2a6', trousers: '#4a4038' }), arm = limb(kit, man, '#3f6f9a', 1), other = limb(kit, man, '#3f6f9a', -1), cloth = kit.live(arm, 0.02, -0.2, 0); kit.ball(cloth, '#f6f1dc', 0.045, 0, 0, 0, 0.03, 0.045); man.scale.setScalar(0.52)
    const DONE = when(N), high = 0.74
    act('sundby', g, {
      seconds: 16.5,
      cues: [[0.5, () => sound.hiss({ from: 700, to: 1500, dur: 1.2, vol: 0.06 })], ...grime.map((_, i): Cue => [when(i) + 0.5, () => { sound.note([60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79][i], { voice: 'bell', dur: 0.7, vol: 0.11 }); sound.glide(1500, 2300, { dur: 0.12, vol: 0.035 }) }]), [DONE + 0.3, () => sound.tune('72:.5 76:.5 79:.5 84:1', { bpm: 240, voice: 'glass', vol: 0.1 })], [DONE + 1.4, () => { for (let i = 0; i < 4; i++) sound.note(55, { voice: 'bell', delay: i * 0.4, dur: 1, vol: 0.12 }) }], [DONE + 1.75, () => sound.glide(420, 130, { dur: 0.7, vol: 0.08 })]],
      play(t) {
        // January to December, from left to right. Then it is New Year, and he looks round.
        cast.visible = t > 0; const again = DONE + 1.6, m = Math.min(N - 1, Math.max(0, Math.floor((t - T0) / PER))), k = part(t, when(m), when(m) + PER), to = grime[m], from = grime[Math.max(0, m - 1)], q = ramp(k, 0, 0.35)
        grime.forEach(({ o }, i) => { const dirty = t < when(i) + 0.5 ? part(t, 0.3 + i * 0.05, 0.6 + i * 0.05) : t > again ? part(t, again + i * 0.02, again + 0.15 + i * 0.02) * (1 - ramp(t, 15.2, 15.9)) : 0; o.visible = dirty > 0.5 })
        const y = lerp(from.y, to.y, q) * K - 0.09, x = lerp(from.x, to.x, q) * K; show(lift, hold(t, 0.7, 1.1, 15.6, 16.1)); lift.position.set(x, y + 0.02, CZ + lerp(from.z, to.z, q) * K + 0.1); lines.scale.y = Math.max(0.05, high * K - y)
        const rub = t > T0 && t < DONE ? Math.sin(t * 17) : 0, free = t > DONE; man.position.set(0.02, 0, 0.0); face(man, free ? 0.15 : 0, free && t < again + 0.1 ? 1 : free && t > again + 1.3 ? 1 : -1); arm.rotation.set(free ? -2.9 * hold(t, DONE + 0.3, DONE + 0.6, DONE + 1.2, DONE + 1.5) - 2.2 * hold(t, again + 1.5, again + 1.8, again + 2.2, again + 2.5) : -2.1 + 0.2 * rub, 0, 0.45 * rub); other.rotation.x = -2.9 * hold(t, DONE + 0.3, DONE + 0.6, DONE + 1.2, DONE + 1.5); man.rotation.x = 0.16 * hold(t, again + 1.5, again + 1.8, 15, 15.4)
        const year = t < T0 ? 0 : (t - T0) / PER, cold = t < T0 ? ramp(t, 0.3, 1.2) : year < 6 ? 1 - ramp(year, 1.6, 2.6) : ramp(year, 10.4, 11.4) * (1 - ramp(t, 15.1, 16)), may = t < 0.3 || t > 15.2 ? (t > 15.2 ? ramp(t, 15.2, 16) : 1) : 0
        show(snow, 1); snow.visible = cold > 0.02; snow.position.y = -0.035 * (1 - cold); caps.visible = cold > 0.4; const spring = Math.max(may * (t < 5 ? 1 - ramp(t, 0.1, 0.3) : 1), hold(year, 2.8, 3.5, 4.8, 5.4)), summer = hold(year, 4.6, 5.3, 7.9, 8.5), fall = hold(year, 7.9, 8.6, 9.8, 10.5); trees.forEach((set) => [spring, summer, fall, cold].forEach((v, i) => show(set[i], v)))
        flakes.forEach(({ o, x, z, k: r }) => { const f = (t * 0.5 + r) % 1; o.visible = cold > 0.45; o.position.set(x + 0.05 * Math.sin(t * 3 + r * 9), 1.15 * (1 - f), z + 0.35) }); leaves.forEach(({ o, i }) => { const f = part(year, 8.6 + (i % 5) * 0.25, 9.8 + (i % 5) * 0.25), [u, v] = TREES[i % 4]; o.visible = f > 0 && year < 11; o.position.set(u + 0.25 * f * Math.sin(i * 2), lerp(0.34, 0.035, f), v + 0.2 * f * Math.cos(i * 2)); o.rotation.set(f * 6, i, 0) })
      },
      focus: 0.1, look: [0, 0.7, 0], walk: [[0, 0, 24]], photo: 8.4,
    })
  }

  // ---------- Trosa: the end of the world, and what is behind it ----------
  {
    const s = spot('trosa'), g = kit.live(root, s.x, 0, s.z), plate = kit.live(g), R = 1.24, OX = 0.34, OZ = 0.42, sea = kit.water('#3a86ae', '#a5d6de'), Y = s.y + 0.005
    // Town and sea are one round plate. Its rock is always there, under the water.
    const top = kit.live(plate); kit.disk(top, sea, R, 0.05, OX, -0.04, OZ, R, 56).castShadow = false; kit.lathe(plate, '#7d6a5c', [[R * 0.99, -0.03], [R * 0.94, -0.1], [R * 0.72, -0.24], [R * 0.4, -0.42], [0.02, -0.55]], OX, 0, OZ, 26)
    const shore: [number, number][] = [[-0.86, -0.12], [-0.7, -0.6], [-0.2, -0.78], [0.35, -0.74], [0.72, -0.46], [0.62, -0.12], [0.34, 0.1], [0.12, 0.3], [-0.24, 0.42], [-0.62, 0.36]]; kit.area(plate, '#b9ab98', shore.map(([a, b]) => [a * 1.03, b * 1.03]), { y: -0.02, h: Y + 0.012 }); kit.area(plate, '#8cc05a', shore, { y: -0.02, h: Y + 0.022 })
    const L = Y + 0.002; kit.path(plate, '#4f97bd', [[-0.34, -0.72], [-0.24, -0.42], [-0.33, -0.1], [-0.2, 0.16], [-0.26, 0.44]], 0.11, { y: L + 0.004 }); kit.path(plate, '#dccfae', [[-0.12, -0.6], [-0.06, -0.3], [-0.1, 0], [0.04, 0.22]], 0.09, { y: L + 0.004 })
    // Low wooden houses along the river, in the colours of ice cream. Drawn at half size, or the eaves are too wide.
    const kids = kit.group(plate, 0, L, 0); kids.scale.setScalar(0.5)
    const wood = ['#f3dfa6', '#e9b8a0', '#f7f1e2', '#c9dcc0', '#9b3a2c', '#ecc877', '#bcd3e0', '#e7c9b4']; [[-0.5, -0.5], [-0.46, -0.26], [-0.52, -0.02], [-0.44, 0.2], [0.1, -0.56], [0.12, -0.32], [0.35, -0.5], [0.37, -0.24], [0.6, -0.38]].forEach(([x, z], i) => home(kit, kids, 'town', x * 2, z * 2, { w: 0.28, d: 0.34, h: 0.24, wall: wood[i % 8], i: i % 3 ? 1 : 0, turn: i < 4 ? Math.PI / 2 : i % 2 ? 0 : 0.1 }))
    const hall = townHall(kit, plate); hall.position.set(0.12, L, -0.08); hall.scale.setScalar(0.85); lilac(kit, plate, -0.1, -0.52, L, 0.12); lilac(kit, plate, 0.44, -0.04, L, 0.12); blossom(kit, plate, -0.68, -0.22, L, 0.28, 0); blossom(kit, plate, 0.5, -0.56, L, 0.26, 1)
    // The pier, with the round platform that marks the spot.
    const PX = 0.1, PZ = 0.26, AIM = Math.atan2(0.62, 0.95), LONG = 1.18, along = (d: number): [number, number] => [PX + Math.sin(AIM) * d, PZ + Math.cos(AIM) * d], pier = jetty(kit, plate, LONG, 0.17); pier.position.set(PX, 0.01, PZ); pier.rotation.y = AIM; const end = along(LONG + 0.08), tub = kit.group(plate, end[0], 0, end[1]); kit.disk(tub, '#9a9189', 0.17, 0.14, 0, -0.03, 0, 0.17, 20); kit.disk(tub, '#c9bfb0', 0.155, 0.006, 0, 0.11, 0, 0.155, 20)
    for (const [x, z, a, c] of [[0.42, 0.28, 0.4, '#ffffff'], [-0.12, 0.62, 2.2, '#2f5f8f'], [0.02, 0.78, 2.6, '#c9975c']] as const) { const b = kit.group(plate, x, 0.02, z); b.rotation.y = a; b.scale.setScalar(0.26); kit.area(b, c, [[-0.5, -0.17], [0.2, -0.17], [0.5, 0], [0.2, 0.17], [-0.5, 0.17]], { y: -0.06, h: 0.2, soft: false }); kit.box(b, '#8a6a4c', 0.1, 0.03, 0.3, -0.1, 0.14, 0) }
    const kiosk = kit.group(plate, 0.4, L, 0.06); kiosk.position.set(-0.08, L, 0.3); kit.box(kiosk, '#fdf8ea', 0.15, 0.15, 0.11); kit.box(kiosk, '#e59ab0', 0.19, 0.025, 0.17, 0, 0.15, 0.015); kit.box(kiosk, '#5f7f8f', 0.1, 0.055, 0.006, 0, 0.075, 0.056); kit.cone(kiosk, '#d9a45c', 0.024, 0.07, 0, 0.2, 0, 8).rotation.x = Math.PI; kit.ball(kiosk, '#f7c6d2', 0.032, 0, 0.215, 0)
    const cast = kit.live(plate), falls = kit.live(cast, OX, 0, OZ), sheet = kit.glass('#9fdcf0', 0.72); sheet.side = T.DoubleSide; const fall = kit.live(falls), skin = kit.mesh(fall, new T.CylinderGeometry(R * 1.005, R * 1.03, 1, 48, 1, true).translate(0, -0.5, 0), sheet); skin.name = 'water'; const foam = Array.from({ length: 44 }, (_, i) => { const o = kit.live(falls); kit.ball(o, i % 3 ? '#ffffff' : '#cdeef7', 0.028, 0, 0, 0, 0.05); return { o, a: (i / 44) * TAU, k: dice(i, 5) } })
    // What is under it: night, and stars in broad daylight.
    const under = kit.live(g, OX, 0, OZ), hole = kit.disk(under, kit.lit('#141a3c'), R * 1.27, 0.02, 0, 0.17, 0, R * 1.27, 56); hole.name = 'night'; kit.disk(under, kit.lit('#2b3566'), R * 1.33, 0.014, 0, 0.165, 0, R * 1.33, 56); for (let i = 0; i < 70; i++) { const a = dice(i, 1) * TAU, r = R * (0.9 + 0.35 * dice(i, 2)); kit.ball(under, kit.lit(i % 4 ? '#fff6d8' : '#ffd97a'), 0.012 + 0.012 * dice(i, 3), Math.cos(a) * r, 0.195, Math.sin(a) * r) }
    const dad = doll(kit, cast, '#3f78b5', { hair: '#6d4630', hat: '#efe2bd' }), kid = doll(kit, cast, '#e0b84c', { hair: '#e8cf80' }), lick = limb(kit, kid, '#e0b84c', 1), point = limb(kit, dad, '#3f78b5', 1), cone = kit.live(lick, 0.02, -0.19, 0.02); kit.cone(cone, '#d9a45c', 0.032, 0.1, 0, 0, 0.0, 8).rotation.x = Math.PI / 2 + 0.2; cone.rotation.x = Math.PI * 0.5; const scoop = kit.live(cast); kit.ball(scoop, '#f3a9bd', 0.032); const gull = kit.gull(cast, 0, 0, 0, 0.62)
    const UP = 0.86, S = 0.56
    act('trosa', g, {
      seconds: 16,
      cues: [[0.9, () => { sound.note(29, { voice: 'organ', dur: 2.4, vol: 0.2 }); sound.hiss({ from: 300, to: 1100, dur: 9.6, vol: 0.09 }) }], [6.1, () => sound.glide(1100, 160, { dur: 2, vol: 0.07 })], [8.4, () => { sound.glide(900, 1300, { dur: 0.18, vol: 0.08 }); sound.glide(1000, 1400, { dur: 0.2, vol: 0.08, delay: 0.25 }) }], [11, () => sound.note(29, { voice: 'organ', dur: 1.6, vol: 0.16 })], [13.9, () => sound.tune('72:.5 76:.5 79:1', { bpm: 200, voice: 'glass', vol: 0.1 })]],
      play(t) {
        // It is the end of the world. The ice cream goes over the edge, nothing is heard, and something else comes up.
        const up = hold(t, 0.8, 2.6, 10.8, 12.5); plate.position.y = UP * up; top.visible = up > 0; cast.visible = t > 0; under.visible = t > 0.8 && up > 0.2; under.scale.set(ramp(up, 0.2, 0.5), 1, ramp(up, 0.2, 0.5)); if (!under.visible) under.scale.set(1, 1, 1)
        falls.visible = up > 0.03; fall.scale.y = Math.max(0.01, UP * up * 0.72); foam.forEach(({ o, a, k }) => { const f = (t * 0.9 + k) % 1; o.position.set(Math.cos(a) * R * 1.02, -f * UP * up * 0.76, Math.sin(a) * R * 1.02); o.scale.setScalar(Math.max(0.01, up * (1.1 - f))) })
        const seen = hold(t, 0.4, 0.7, 15.2, 15.7), A = along(-0.02), B = along(LONG + 0.04), C = along(LONG - 0.08), yy = (d: T.Object3D) => { d.position.y += lerp(L, 0.115, ramp(Math.hypot(d.position.x - PX, d.position.z - PZ), 0, 0.12)) - 0.02 }
        show(kid, seen, S * 0.78); let on = stroll(kid, t, [[0.8, A[0], A[1]], [4.6, B[0], B[1]], [10.3, B[0], B[1]], [13.2, A[0], A[1]], [13.6, 0.06, 0.36], [15.7, 0.06, 0.36]]); yy(kid); if (!on && t > 4.5 && t < 10.3) face(kid, Math.sin(AIM), Math.cos(AIM)); if (t > 13.5) face(kid, t > 14.4 ? 0.3 : -0.9, t > 14.4 ? 1 : -0.4)
        show(dad, seen, S); on = stroll(dad, t, [[0.8, A[0] - 0.12, A[1] - 0.08], [4.8, C[0] - 0.02, C[1] - 0.1], [10.5, C[0] - 0.02, C[1] - 0.1], [13.4, A[0] + 0.04, A[1] + 0.02], [15.7, A[0] + 0.04, A[1] + 0.02]]); yy(dad); if (!on && t > 4.7 && t < 10.5) face(dad, Math.sin(AIM), Math.cos(AIM)); if (t > 13.4) face(dad, t > 14.4 ? 0.2 : -0.9, t > 14.4 ? 1 : 0.2)
        const lean = hold(t, 5, 5.6, 7.9, 8.3); kid.rotation.order = dad.rotation.order = 'YXZ'; kid.rotation.x = 0.42 * lean; dad.rotation.x = 0.2 * lean; lick.rotation.x = -1.5 - 0.5 * hold(t, 2, 2.3, 3.6, 4) ; point.rotation.x = -2.4 * hold(t, 8.6, 8.9, 9.9, 10.3); lick.visible = true
        // The scoop, on its way.
        kid.updateMatrix(); const tip = V(0.105, 0.36, 0.23).applyMatrix4(kid.matrix), drop = part(t, 6, 8.1), out = V(end[0] + Math.sin(AIM) * 0.42, 0.1, end[1] + Math.cos(AIM) * 0.42), g0 = part(t, 8.2, 10.6), gx = out.x + 0.15 * Math.sin(g0 * 5) - 1.9 * ramp(g0, 0.35, 1), gy = lerp(-UP * 0.75, 0.62, ramp(g0, 0, 0.75)), gz = out.z - 1.3 * ramp(g0, 0.3, 1)
        scoop.visible = seen > 0.5 && (t < 13.8 || t > 14); scoop.scale.setScalar(0.9 * (t > 14 ? pop(part(t, 14, 14.3)) : 1)); if (t < 6 || t > 14) scoop.position.copy(tip); else if (t < 8.2) { const k = Math.min(1, drop * 3); scoop.position.set(lerp(tip.x, out.x, k), tip.y - (UP * 0.75 + tip.y) * drop ** 2 + 0.05 * hop(drop, 0, 0.3), lerp(tip.z, out.z, k)); if (drop >= 1) scoop.visible = false } else { scoop.position.set(gx - 0.12, gy + 0.005, gz); scoop.visible = g0 > 0 && g0 < 1 }
        gull.visible = g0 > 0 && g0 < 1; gull.position.set(gx, gy, gz); gull.rotation.set(0, g0 < 0.3 ? 2.6 : Math.PI - 0.5, 0); gull.flap(t * 13); if (g0 > 0.9) gull.scale.setScalar(0.62 * (1 - part(g0, 0.9, 1)) + 0.01); else gull.scale.setScalar(0.62)
      },
      focus: 0.112, look: [0.3, 1.0, 0.55], walk: [[0, 0, 27]], photo: 6.6,
    })
  }
  void sparks
}

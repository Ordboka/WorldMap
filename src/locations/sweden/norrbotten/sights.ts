// What the big things of the county do when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { reindeer } from '@/locations/norway/trondelag/parts'
import { doll, flag, limb, show } from '../shared'
import { ground } from './ground'
import { GOLD } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** The bob of somebody who walks between two moments. */
export const bob = (t: number, a: number, b: number, i = 0) => (t > a && t < b ? 0.025 * Math.abs(Math.sin(t * 9 + i)) : 0)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot } = land

  // ---------- the Icehotel ----------
  {
    const s = spot('icehotel'), g = kit.live(root, s.x, s.y, s.z), SNOW = '#e3eef6', ICE = '#8ecbe6', DEEP = '#6db7da', R: P2[] = Array.from({ length: 22 }, (_, i): P2 => { const a = (i / 22) * TAU; return [Math.cos(a) * 1.04 * (1 + 0.06 * Math.sin(a * 3)), 0.78 + Math.sin(a) * 0.29] })
    kit.disk(g, '#d3e0e9', 1.0, 0.012, 0, 0, -0.25, 0.97, 30).scale.z = 0.72
    kit.area(g, '#eef5f8', R.map(([x, z]): P2 => [x * 1.07, 0.78 + (z - 0.78) * 1.2]), { y: 0, h: 0.022 }); kit.area(g, kit.water('#2b7598', '#8cc7d8'), R, { y: 0.01, h: 0.018 })
    const arch = (w: number, h: number, n = 14): P2[] => Array.from({ length: n + 1 }, (_, i): P2 => { const a = Math.PI - (i / n) * Math.PI; return [Math.cos(a) * w, Math.sin(a) * h] })
    const summer = kit.live(g); kit.disk(summer, '#7fae55', 1.0, 0.016, 0, 0, -0.25, 0.97, 30).scale.z = 0.72; for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.93 * Math.sqrt(i / 34); kit.ball(summer, ['#f2c230', '#ffffff', '#c98fd0'][i % 3], 0.02, Math.cos(a) * r, 0.026, -0.25 + Math.sin(a) * r * 0.7) }
    const halls = [[-0.58, -0.38, 0.27, 0.34, 0.62], [0.58, -0.38, 0.27, 0.34, 0.62], [0, -0.3, 0.36, 0.52, 0.74]].map(([x, z, w, h, d]) => {
      const o = kit.live(g, x, 0, z); kit.cut(o, SNOW, arch(w, h), d); kit.cut(o, '#cfe2ee', arch(w * 1.05, h * 1.05), 0.05, 0, 0, d / 2)
      const n = Math.round(h * 22); for (let i = 0; i <= n; i++) { const a = Math.PI - (i / n) * Math.PI, b = kit.box(o, i % 2 ? ICE : DEEP, 0.075, (Math.PI * h) / n * 0.92, 0.06 + 0.008 * (i % 2), Math.cos(a) * w * 0.86, Math.sin(a) * h * 0.86 - 0.02, d / 2 + 0.03); b.rotation.z = a }
      kit.cut(o, '#b9e2f2', arch(w * 0.6, h * 0.66), 0.02, 0, 0, d / 2 + 0.02); kit.cut(o, kit.glow('#bfeaff', '#4f93b6'), arch(w * 0.32, h * 0.46), 0.03, 0, 0, d / 2 + 0.025)
      return o
    })
    // What the artists leave outside: a bear of ice and two columns of ice balls.
    const statue = kit.live(g, 0.44, 0.01, 0.22), rough = kit.live(g, 0.44, 0.01, 0.22); kit.box(statue, SNOW, 0.26, 0.05, 0.18); kit.ball(statue, ICE, 0.12, 0, 0.17, 0, 0.08, 0.07); kit.ball(statue, ICE, 0.06, 0.14, 0.22, 0, 0.05, 0.05); kit.ball(statue, DEEP, 0.022, 0.2, 0.215, 0); for (const z of [-0.028, 0.028]) kit.ball(statue, DEEP, 0.018, 0.115, 0.27, z); for (const x of [-0.07, 0.07]) for (const z of [-0.035, 0.035]) kit.disk(statue, ICE, 0.026, 0.12, x, 0.04, z, 0.026, 7); kit.box(rough, ICE, 0.32, 0.27, 0.16)
    const column = kit.live(g, -0.52, 0.01, 0.14); for (let i = 0; i < 5; i++) kit.ball(column, i % 2 ? DEEP : ICE, 0.095 - i * 0.014, 0.012 * Math.sin(i * 2), 0.07 + i * 0.12, 0)
    const lid = kit.live(g); kit.area(lid, '#d4e8f2', R.map(([x, z]): P2 => [x * 0.99, z]), { y: 0.027, h: 0.012 }); const HOLE: P2 = [0.05, 0.68]; kit.box(lid, kit.water('#2b7598', '#8cc7d8'), 0.34, 0.004, 0.2, HOLE[0], 0.038, HOLE[1])
    const cast = kit.live(g), floes = Array.from({ length: 11 }, (_, i) => { const q = kit.live(cast), r = 0.09 + 0.06 * dice(i, 1); kit.disk(q, '#e6f3f9', r, 0.02, 0, 0, 0, r * 0.95, 6); return { q, x: -0.85 + i * 0.17, z: 0.78 + 0.3 * (dice(i, 2) - 0.5) } })
    const puddle = kit.live(cast); kit.disk(puddle, kit.water('#7cc3de', '#d4eef7'), 0.5, 0.014, 0, 0.016, 0, 0.5, 26); const sun = kit.live(cast); kit.ball(sun, kit.lit('#ffd76a'), 0.13); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(sun, kit.lit('#ffd76a'), [Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0], [Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0], 0.016) }
    const blocks = Array.from({ length: 6 }, (_, i) => { const q = kit.live(cast); kit.box(q, i % 2 ? ICE : DEEP, 0.2, 0.15, 0.13); return q }), angler = doll(kit, cast, '#e8b63e', { trousers: '#5a8fa8', hat: '#e9dcc0' }), rod = kit.live(angler, 0.1, 0.25, 0.1), men = [0, 1].map((i) => { const d = doll(kit, cast, ['#d8402f', '#2f5a86'][i], { hat: ['#2b2f3a', '#e8b63e'][i], trousers: '#2b2f3a' }); return { d, arms: [limb(kit, d, ['#d8402f', '#2f5a86'][i], -1), limb(kit, d, ['#d8402f', '#2f5a86'][i], 1)] } })
    kit.rod(rod, '#8a5a34', [0, 0, 0], [0.1, 0.22, 0.34], 0.01); kit.rod(rod, '#dfe5e8', [0.1, 0.22, 0.34], [0.1, -0.24, 0.4], 0.004); const saw = kit.live(men[0].d, 0, 0.2, 0.17); kit.cut(saw, '#c9cdd0', [[-0.02, 0], [0.02, 0], [0.012, -0.3], [-0.02, -0.3]], 0.008); kit.rod(saw, '#8a5a34', [-0.07, 0, 0], [0.07, 0, 0], 0.012); const chisel = kit.live(men[1].d, 0.09, 0.24, 0.12); kit.rod(chisel, '#8a5a34', [0, 0, 0], [0, 0.02, 0.1], 0.014); kit.box(chisel, '#c9cdd0', 0.03, 0.01, 0.08, 0, 0.018, 0.13)
    const guest = kit.live(cast); kit.lathe(guest, '#d8402f', [[0, 0], [0.09, 0.02], [0.11, 0.15], [0.1, 0.32], [0.07, 0.38]], 0, 0, 0, 12); kit.ball(guest, '#f0c09a', 0.085, 0, 0.42, 0.02); kit.ball(guest, '#d8402f', 0.105, 0, 0.44, -0.03, 0.1); for (const x of [-0.032, 0.032]) kit.ball(guest, '#241d2b', 0.012, x, 0.43, 0.1)
    const STACK: [number, number][] = [[-0.3, 0], [-0.1, 0], [0.1, 0], [0.3, 0], [-0.2, 1], [0.2, 1]]
    act('icehotel', g, {
      seconds: 15,
      cues: [[0.4, () => sound.tune('72:.5 76:.5 79:.5 84:1', { bpm: 170, voice: 'glass', vol: 0.09 })], ...Array.from({ length: 9 }, (_, i): Cue => [1.1 + i * 0.22, () => { sound.note(84 - ((i * 5) % 12), { voice: 'glass', dur: 0.12, vol: 0.1 }); sparks.burst(V(s.x - 0.5 + 0.25 * (i % 5), s.y + 0.25, s.z), { n: 6, colors: ['#8ecbe6', '#d4eef7'], up: 0.5, speed: 0.5, size: 0.035 }) }]), [3.2, () => sound.hiss({ from: 500, to: 900, dur: 1.4, vol: 0.12 })], [4.2, () => sound.tune('79:.5 81:.5 79:.5 76:1', { bpm: 190, voice: 'wood', vol: 0.12 })], [6, () => { sound.glide(1300, 500, { dur: 0.6, vol: 0.06 }); sparks.burst(V(s.x, s.y + 1.1, s.z + 0.2), { n: 70, colors: ['#ffffff', '#e4f1f8'], up: 0.3, speed: 1.2, gravity: 0.9, life: 2, spread: 0.7, size: 0.035 }) }], ...[6.9, 7.3, 7.7, 8.1].map((q): Cue => [q, () => sound.hiss({ from: 1500, to: 700, dur: 0.25, vol: 0.09 })]), ...[7.7, 8.1, 8.5, 8.9, 9.3, 9.7].map((q, i): Cue => [q, () => sound.note(48 + i * 2, { voice: 'wood', dur: 0.12, vol: 0.18 })]), [10.2, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 230, voice: 'glass', vol: 0.12 })], ...[10.9, 11.2, 11.5].map((q, i): Cue => [q, () => { sound.note(76 + i * 3, { voice: 'glass', dur: 0.1, vol: 0.12 }); sparks.burst(V(s.x + 0.44, s.y + 0.25, s.z + 0.28), { n: 9, colors: ['#d4eef7', '#8ecbe6'], up: 0.8, speed: 0.6, size: 0.035 }) }]), [13.6, () => sound.tune('67:.5 64:.5 60:1', { bpm: 130, voice: 'glass', vol: 0.09 })]],
      play(t) {
        // Spring takes the hotel back to the river, summer goes fishing, winter cuts new blocks, and up it goes again.
        cast.visible = t > 0; const melt = ramp(t, 0.9, 3.1), built = (i: number) => pop(part(t, 9.9 + i * 0.25, 10.6 + i * 0.25)), stand = (i: number) => (t < 5 ? 1 - melt : built(i))
        halls.forEach((o, i) => { const k = stand(i); o.visible = k > 0.02; o.scale.set(1 + 0.22 * (t < 5 ? melt : 0), Math.max(0.01, k), 1 + 0.12 * (t < 5 ? melt : 0)) })
        const art = t < 5 ? 1 - ramp(t, 0.7, 2.4) : ramp(t, 11.3, 11.7), heap = ramp(t, 10.1, 10.6) * (1 - ramp(t, 11.3, 11.7)); show(statue, art); show(rough, heap); show(column, t < 5 ? 1 - ramp(t, 0.6, 2.2) : pop(part(t, 11.6, 12.2)))
        show(puddle, hold(t, 1.2, 3, 3.3, 4.4), 1.5); puddle.scale.y = 1; puddle.position.set(0, 0, lerp(-0.2, 0.55, ramp(t, 2.9, 4.2)))
        show(sun, hold(t, 0.2, 0.8, 5.2, 5.9)); sun.position.set(lerp(-0.95, 0.9, part(t, 0.2, 5.9)), 0.62 + 0.24 * Math.sin(Math.PI * part(t, 0.2, 5.9)), -0.75); sun.rotation.z = t * 0.5
        summer.visible = t > 2.8 && t < 6.5; summer.scale.set(1, 1, 1); const green = hold(t, 2.8, 3.7, 5.8, 6.4); summer.scale.set(Math.max(0.01, green), 1, Math.max(0.01, green)); summer.position.z = -0.25 * (1 - green)
        const open = hold(t, 2.4, 2.6, 5.9, 6.5); lid.visible = t < 2.5 || t > 5.9; lid.scale.y = 1; lid.position.y = -0.03 * open; floes.forEach(({ q, x, z }, i) => { show(q, hold(t, 2.4, 2.6, 4.4 + i * 0.05, 5 + i * 0.05)); q.position.set(Math.min(0.95, x + 0.28 * Math.max(0, t - 2.6) * (0.7 + 0.5 * dice(i, 4))), 0.024, lerp(z, 0.78, 0.5 * part(x + 0.28 * (t - 2.6), 0.5, 0.95))); q.rotation.y = t * 0.4 + i })
        show(angler, hold(t, 3.7, 4.1, 5.5, 5.9), 0.6); angler.position.set(-0.35, 0.015, 0.3); angler.rotation.y = 0.35; rod.rotation.x = -0.35 * hop(t, 4.5, 5) + 0.05 * Math.sin(t * 3)
        // Two people with a long saw and strong arms. The river gives the walls.
        const [a, b] = men, off = hold(t, 6.4, 6.8, 13.1, 13.6); show(a.d, off, 0.6); a.d.position.set(HOLE[0] - 0.24, 0.04, HOLE[1] - 0.02); a.d.rotation.y = 1.4; saw.position.y = 0.2 + 0.05 * Math.sin(t * 15) * hold(t, 6.8, 7, 9.4, 9.6); a.arms.forEach((m) => (m.rotation.x = -1.2 + 0.3 * Math.sin(t * 15) * hold(t, 6.8, 7, 9.4, 9.6)))
        const go = ramp(t, 10, 10.7); show(b.d, off, 0.6); b.d.position.set(lerp(0.42, 0.4, go), 0.02 + bob(t, 10, 10.7), lerp(0.46, 0.42, go)); b.d.rotation.y = lerp(-2.4, -Math.PI, go); chisel.visible = t > 10; chisel.position.z = 0.12 + 0.05 * Math.sin(t * 20) * hold(t, 10.8, 10.9, 11.6, 11.7); b.arms.forEach((m, i) => (m.rotation.x = -1.3 - 0.4 * Math.sin(t * 5 + i) * hold(t, 7.4, 7.6, 9.8, 10)))
        blocks.forEach((q, i) => { const from = 7.2 + i * 0.4, k = ramp(t, from, from + 0.55), [u, v] = STACK[i], out = part(t, from - 0.3, from); show(q, hold(t, from - 0.3, from - 0.1, 9.9 + i * 0.03, 10.3 + i * 0.03)); q.position.set(lerp(HOLE[0], u, k), lerp(-0.13 + 0.18 * out, 0.012 + v * 0.155, k) + 0.4 * hop(t, from, from + 0.55), lerp(HOLE[1], 0.12, k)); q.rotation.y = 0 })
        // And somebody who has paid for it, on the way to bed.
        const hopIn = part(t, 11.6, 13.4), n = Math.floor(hopIn * 5), f = hopIn * 5 - n; show(guest, hold(t, 11.3, 11.6, 13.3, 13.6), 0.62); guest.position.set(lerp(-0.68, 0, Math.min(1, (n + f) / 4)), 0.02 + 0.32 * f * (1 - f), lerp(0.47, 0.18, Math.min(1, (n + f) / 4))); guest.rotation.y = hopIn < 0.8 ? 0.4 : lerp(0.4, Math.PI, part(hopIn, 0.8, 0.95))
      },
      focus: 0.088, look: [0, 0.3, 0.2], walk: [[0, 0, 36]], photo: 12.4,
    })
  }

  // ---------- Kebnekaise ----------
  {
    const s = spot('kebnekaise'), g = kit.live(root, s.x, s.y, s.z), N: P2 = [-0.46, -0.3], S: P2 = [0.42, 0.12], tones = ['#dfe8ee', '#9aa5b2', '#eef4f8', '#8894a3', '#a3adb8', '#7f8b9a']
    const hn = kit.hill(g, ...N, 1.02, 1.36, { colors: tones, peak: 1.12, rough: 0.13, seed: 3 }), hs = kit.hill(g, ...S, 0.98, 1.12, { colors: tones, peak: 1.05, rough: 0.12, seed: 7 }), hm = kit.hill(g, 0, -0.16, 0.8, 0.98, { colors: tones, peak: 1.05, rough: 0.12, seed: 5 }), rock = (x: number, z: number) => Math.max(hn(x, z), hs(x, z), hm(x, z)), TN = hn(...N), TS = hs(...S)
    // The glacier between them, and the cap of ice that used to be the top of Sweden.
    kit.tube(g, '#e4f3fa', [[-0.02, rock(-0.02, -0.02) + 0.01, -0.02], [-0.06, rock(-0.06, 0.25) + 0.02, 0.25], [-0.1, rock(-0.1, 0.5) + 0.02, 0.5], [-0.02, rock(-0.02, 0.72) + 0.01, 0.72]], 0.075)
    const cap = kit.live(g, S[0], TS - 0.17, S[1]); kit.lathe(cap, '#f7fcff', [[0.25, 0], [0.2, 0.1], [0.13, 0.19], [0.05, 0.25], [0, 0.26]], 0, 0, 0, 13); kit.lathe(cap, '#a5d8ee', [[0.27, -0.05], [0.262, 0], [0.225, 0.055]], 0, 0, 0, 13)
    const top = (k: number) => TS - 0.17 + 0.26 * k, LOW = 0.92, HIGH = 1.85, banner = kit.live(g), cast = kit.live(g); flag(kit, banner, 0, 0, 0, 0.42)
    const climber = doll(kit, cast, '#e2702e', { trousers: '#2b3a5a', hat: '#2f6fae' }), arms = [-1, 1].map((k) => limb(kit, climber, '#e2702e', k)); kit.box(climber, '#3f7a5c', 0.14, 0.18, 0.08, 0, 0.17, -0.12)
    const board = (text: string) => { const q = kit.live(cast); kit.rod(q, '#5a4a40', [0, 0, 0], [0, 0.2, 0], 0.01); kit.box(q, '#5a4a40', 0.36, 0.13, 0.012, 0, 0.17, 0); kit.sign(q, text, 0.11, 0, 0.235, 0.008, { bg: '#fffaf0', ink: '#1f4f7a', font: '800 84px system-ui, sans-serif' }); return q }
    const fixed = board('2097'), marks = ['2120', '2112', '2104', '2096', '2088'].map(board), level = kit.live(cast), sun = kit.live(cast); for (let i = 0; i < 13; i++) kit.box(level, '#e2402f', 0.05, 0.014, 0.014, i * 0.08, 0, 0); kit.ball(sun, kit.lit('#ffd76a'), 0.13); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(sun, kit.lit('#ffd76a'), [Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0], [Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0], 0.016) }
    level.position.set(N[0] + 0.05, TN, N[1]); level.rotation.y = -Math.atan2(S[1] - N[1], S[0] - N[0])
    const ridge = (k: number) => { const x = lerp(S[0], N[0], k), z = lerp(S[1], N[1], k) + 0.07 * Math.sin(Math.PI * k); return V(x, k < 0.25 ? Math.max(rock(x, z), top(LOW) - 0.26 * (k / 0.25)) : rock(x, z), z) }
    act('kebnekaise', g, {
      seconds: 14,
      cues: [[0.3, () => sound.glide(300, 800, { dur: 0.9, vol: 0.05 })], [1.6, () => sound.tune('67:.5 72:.5 76:1', { bpm: 230, voice: 'brass', vol: 0.12 })], ...Array.from({ length: 13 }, (_, i): Cue => [3.6 + i * 0.27, () => { sound.note(88 - ((i * 5) % 14), { voice: 'glass', dur: 0.1, vol: 0.09 }); sparks.burst(V(s.x + S[0], s.y + TS + 0.05, s.z + S[1] + 0.15), { n: 5, colors: ['#8ecbe6', '#d4eef7'], up: 0.3, speed: 0.6, size: 0.035 }) }]), [7.5, () => sound.tune('60:.5 59:.5 58:1', { bpm: 170, voice: 'brass', vol: 0.08 })], ...[8.4, 8.8, 9.2, 9.6, 10, 10.4].map((q, i): Cue => [q, () => sound.note(50 + (i % 2) * 3, { voice: 'wood', dur: 0.08, vol: 0.12 })]), [11.1, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 220, voice: 'brass', vol: 0.13 }); sparks.burst(V(s.x + N[0], s.y + TN + 0.35, s.z + N[1]), { n: 26, colors: ['#1267a8', '#fbcb16', '#ffffff'], up: 1.1, speed: 0.8 }) }]],
      play(t) {
        // The flag was on the ice. The ice went down, the rock did not, so the flag has to move.
        cast.visible = t > 0; const melt = t < 3.4 ? lerp(LOW, HIGH, ramp(t, 0.3, 1.3)) : lerp(HIGH, LOW, part(t, 3.6, 7.2)); cap.scale.set(1 + 0.1 * (melt - LOW), melt, 1 + 0.1 * (melt - LOW))
        const y = top(melt), walk = ramp(t, 8.2, 10.8), p = t < 8.2 ? V(S[0], y, S[1]) : ridge(walk), moving = t > 8.2 && t < 10.8
        show(climber, hold(t, 1.2, 1.5, 13, 13.6), 0.5); climber.position.set(p.x + (t < 8.2 ? -0.07 : -0.07 + 0.17 * walk), p.y - 0.01 + bob(t, 8.2, 10.8) + 0.05 * Math.abs(Math.sin(t * 9)) * (hold(t, 1.6, 1.7, 2.8, 2.9) + hold(t, 11, 11.1, 12.6, 12.7)), p.z + 0.03); climber.rotation.y = moving ? -1.6 : -1.2 * hold(t, 7.2, 7.5, 8, 8.2); climber.rotation.x = 0.35 * hold(t, 5.4, 5.7, 6.6, 6.9)
        arms.forEach((m, i) => (m.rotation.x = -2.8 * (hold(t, 1.5, 1.7, 2.8, 3) + hold(t, 11, 11.2, 12.6, 12.9)) - (i ? 1.2 : 0) * hold(t, 7.9, 8.1, 10.8, 11)))
        const old = t > 1 && t < 10.9; show(banner, t < 1 ? 1 - ramp(t, 0.3, 0.7) : ramp(t, 1, 1.4)); if (old) banner.position.set(p.x + 0.04 - 0.02 * walk, p.y + (moving ? 0.07 : -0.02), p.z + (moving ? 0.05 : 0)); else banner.position.set(N[0], TN - 0.03, N[1])
        show(fixed, hold(t, 1.8, 2.2, 12.9, 13.5), 1.1); fixed.position.set(N[0] - 0.3, rock(N[0] - 0.3, N[1] + 0.12) + 0.0, N[1] + 0.12); const step = Math.min(4, Math.floor(part(t, 3.6, 7.3) * 5)); marks.forEach((q, i) => { show(q, i === step ? hold(t, 1.8, 2.2, 12.9, 13.5) : 0, 1.1); q.position.set(S[0] + 0.33, Math.max(rock(S[0] + 0.33, S[1] + 0.05), y - 0.36), S[1] + 0.05) })
        show(level, hold(t, 2.6, 3, 11, 11.5)); show(sun, hold(t, 3, 3.6, 7.2, 7.8)); sun.position.set(lerp(0.75, 1.3, part(t, 3, 7.8)), TN + 0.12 + 0.14 * Math.sin(Math.PI * part(t, 3, 7.8)), -0.3); sun.rotation.z = t * 0.5
      },
      focus: 0.108, look: [0, 1.0, 0], walk: [[0, 0, 24]], photo: 11.6,
    })
    cap.scale.y = LOW
  }

  // ---------- the market when it is coldest ----------
  {
    const s = spot('market'), g = kit.live(root, s.x, s.y, s.z), R = 1.12
    kit.disk(g, '#f6fafc', R, 0.012, 0, 0, 0, R * 0.98, 38); const ice = kit.disk(g, '#cfe3ee', 0.5, 0.008, 0, 0.008, 0.46, 0.5, 34); ice.scale.x = 1.8
    for (const [x, z, h] of [[-0.9, -0.36, 0.38], [-0.62, -0.7, 0.5], [0.76, -0.76, 0.46], [0.9, -0.38, 0.38]] as const) { const t = kit.spruce(g, x, z, h, 0.01, { snow: true, color: '#31564b' }); t.scale.x = t.scale.z = t.scale.y * 0.72 }
    // Six stalls in a half circle behind the ice. In the story there was nothing here, so each can fold up and go.
    const CLOTH = ['#d8402f', '#2f6fae', '#e8b63e', '#3f7a5c', '#c96a3c', '#7a4a94'], stalls = CLOTH.map((c, i) => {
      const a = lerp(-2.62, -0.52, i / 5), q = kit.live(g, 0.84 * Math.cos(a), 0.012, 0.14 + 0.72 * Math.sin(a)), b = kit.group(q); b.rotation.y = Math.atan2(-q.position.x, 0.9 - q.position.z)
      kit.box(b, '#a9764a', 0.3, 0.1, 0.13); kit.box(b, '#f6fafc', 0.31, 0.012, 0.14, 0, 0.1, 0); for (const x of [-0.145, 0.145]) for (const z of [-0.1, 0.07]) kit.rod(b, '#6d4630', [x, 0, z], [x, z < 0 ? 0.34 : 0.29, z], 0.01)
      for (let k = 0; k < 6; k++) { const w = kit.box(b, k % 2 ? '#fbf8ef' : c, 0.056, 0.014, 0.27, -0.14 + k * 0.056, 0.31, -0.01); w.rotation.x = 0.28; kit.box(b, k % 2 ? '#fbf8ef' : c, 0.056, 0.035, 0.01, -0.14 + k * 0.056, 0.237, 0.118) }
      kit.box(b, kit.glow('#ffd98a', '#f3e2b0'), 0.03, 0.04, 0.03, 0, 0.23, 0.05); kit.halo(b, '#ffc86a', 0.42, 0, 0.24, 0.12)
      // Skins, knives with handles of horn, cups of birch, mittens, cloudberry jam, and sweets.
      if (i === 0) for (const x of [-0.09, 0, 0.09]) kit.ball(b, ['#a3917c', '#efe8da', '#8f7a66'][Math.round(x / 0.09) + 1], 0.045, x, 0.12, 0.01, 0.018, 0.055)
      else if (i === 1) for (let k = 0; k < 5; k++) { kit.box(b, '#d9dee4', 0.05, 0.006, 0.01, -0.1 + k * 0.05, 0.115, 0.02).rotation.y = 0.9; kit.rod(b, '#e9dcc0', [-0.115 + k * 0.05, 0.118, 0.04], [-0.135 + k * 0.05, 0.118, 0.065], 0.008) }
      else if (i === 2) for (let k = 0; k < 4; k++) kit.disk(b, '#c98f55', 0.02, 0.034, -0.1 + k * 0.066, 0.11, 0.01 + 0.03 * (k % 2), 0.026, 10)
      else if (i === 3) for (let k = 0; k < 4; k++) { kit.ball(b, ['#d8402f', '#f4efe2', '#2f6fae', '#e8b63e'][k], 0.024, -0.1 + k * 0.066, 0.12, 0.02, 0.012, 0.036); kit.ball(b, ['#d8402f', '#f4efe2', '#2f6fae', '#e8b63e'][k], 0.012, -0.076 + k * 0.066, 0.12, 0.03, 0.01) }
      else if (i === 4) for (let k = 0; k < 5; k++) { kit.disk(b, '#f0962e', 0.018, 0.034, -0.11 + k * 0.055, 0.11, 0.02, 0.018, 10); kit.disk(b, '#fbf8ef', 0.019, 0.01, -0.11 + k * 0.055, 0.144, 0.02, 0.019, 10) }
      else for (let k = 0; k < 9; k++) kit.ball(b, ['#ff6a9a', '#ffd23f', '#6fd0c0'][k % 3], 0.016, -0.1 + (k % 5) * 0.05, 0.12, k > 4 ? 0.045 : 0.005)
      return q
    })
    const balloons = kit.live(g, 0.98, 0, 0.32), strings = [['#e8402f', 0, 0.62], ['#ffd23f', -0.09, 0.54], ['#3f9fe0', 0.09, 0.56], ['#ff7ab0', 0.02, 0.48]].map(([c, x, y], i) => { const q = kit.live(balloons); kit.ball(q, c as string, 0.056, x as number, y as number, 0.02 * i, 0.066); kit.rod(q, '#6b7686', [x as number, (y as number) - 0.06, 0.02 * i], [0, 0.22, 0], 0.003); return q })
    const seller = doll(kit, balloons, '#3f7a5c', { hat: '#d8402f' }), hold1 = limb(kit, seller, '#3f7a5c', 1); seller.scale.setScalar(0.55); seller.position.set(0.02, 0.012, -0.03); seller.rotation.y = -0.7; hold1.rotation.x = -2.2
    const COATS = ['#27508f', '#a83a2c', '#e8b63e', '#5a8fa8', '#7a4a94'], folk = COATS.map((c, i) => { const d = doll(kit, g, c, { hat: ['#a83a2c', '#f4efe2', '#2f4f9a', '#d8402f', '#ffd23f'][i], hair: ['#6d4630', '#c9c5bd', '#8a5a34', '#e2c069', '#3a2c28'][i] }), arm = limb(kit, d, c, 1); return { d, arm, x: [-0.5, -0.16, 0.2, 0.52, -0.72][i], z: [-0.06, -0.2, -0.22, -0.08, 0.3][i], turn: [-2.7, 3.0, 3.3, 2.6, 2.2][i] } })
    // The king's man: a black hat, a white collar, a table and a very large book.
    const cast = kit.live(g), man = doll(kit, cast, '#2c2f3a', { trousers: '#2c2f3a', hair: '#6d4630' }), pen = limb(kit, man, '#2c2f3a', 1), other = limb(kit, man, '#2c2f3a', -1), hat = kit.live(man, 0, 0.47, 0), wool = kit.live(man, 0, 0.475, -0.01); man.scale.setScalar(0.66)
    kit.disk(man, '#fbf8ef', 0.1, 0.025, 0, 0.315, 0, 0.07, 14); kit.disk(hat, '#1d1f28', 0.15, 0.014, 0, 0, 0, 0.15, 16); kit.disk(hat, '#1d1f28', 0.075, 0.12, 0, 0.01, 0, 0.065, 12); kit.disk(hat, GOLD, 0.078, 0.02, 0, 0.018, 0, 0.077, 12); kit.ball(wool, '#d8402f', 0.1, 0, 0, 0, 0.08); kit.ring(wool, '#ffd23f', 0.084, 0.018, 0, -0.012, 0).rotation.x = Math.PI / 2; kit.ball(wool, '#ffd23f', 0.036, 0, 0.09, 0)
    kit.rod(pen, '#f8f4ea', [0, -0.2, 0], [0.02, -0.08, 0.05], 0.008); const won = kit.live(other, 0, -0.19, 0.02); won.rotation.x = Math.PI; kit.rod(won, '#6b7686', [0, 0, 0], [0, 0.34, 0], 0.005); kit.ball(won, '#e8402f', 0.09, 0, 0.42, 0, 0.105)
    const desk = kit.live(cast, 0, 0.018, 0.4); kit.box(desk, '#7a4a30', 0.34, 0.02, 0.2, 0, 0.14, 0); for (const x of [-0.14, 0.14]) for (const z of [-0.07, 0.07]) kit.box(desk, '#5f3825', 0.02, 0.14, 0.02, x, 0, z); const book = kit.live(desk, 0, 0.16, 0); for (const m of [-1, 1]) { kit.box(book, '#8a2f28', 0.1, 0.012, 0.13, m * 0.052, 0, 0); kit.box(book, '#fbf6e4', 0.092, 0.018, 0.12, m * 0.05, 0.008, 0); for (let k = 0; k < 4; k++) kit.box(book, '#7d7468', 0.065, 0.002, 0.006, m * 0.05, 0.026, -0.04 + k * 0.025) } const lid = kit.live(desk, 0, 0.16, 0); kit.box(lid, '#8a2f28', 0.12, 0.045, 0.14); kit.box(lid, GOLD, 0.03, 0.047, 0.03)
    // Those he waited for come over the ice, one reindeer and one sledge each.
    const team = CLOTH.map((c, i) => { const q = kit.live(cast), deer = reindeer(kit, q, 0.52, ['#a3917c', '#8f7a66', '#d9d0c2'][i % 3]); deer.position.x = 0.2; kit.cut(q, '#b9824f', [[-0.24, 0.012], [0.02, 0.012], [0.07, 0.07], [-0.24, 0.07]], 0.1); kit.ball(q, c, 0.075, -0.13, 0.08, 0, 0.05, 0.05); kit.ball(q, '#f4efe2', 0.04, -0.04, 0.085, 0, 0.032, 0.045); kit.rod(q, '#7a4a30', [0.05, 0.05, 0], [0.14, 0.1, 0], 0.006); const d = doll(kit, q, COATS[i % 5], { hat: ['#a83a2c', '#2f4f9a', '#d8402f'][i % 3] }); d.scale.setScalar(0.5); d.position.set(0.06, 0, 0.12); d.rotation.y = Math.PI / 2; return { q, deer, d } })
    const puffs = Array.from({ length: 6 }, () => { const q = kit.live(g); kit.ball(q, '#ffffff', 0.03); return q })
    // From behind the trees on the left, over the ice in front of the desk, and up to the place where the stall will stand.
    const lane = stalls.map((q) => new T.CatmullRomCurve3([V(-1.06, 0, 0.42), V(-0.6, 0, 0.74), V(0.02, 0, 0.8), V(0.56, 0, 0.5), V(lerp(0.5, q.position.x, 0.5), 0, 0.06), V(q.position.x * 0.82, 0, q.position.z + 0.14)]))
    const pose = (t: number, wall: number) => {
      cast.visible = t > 0; const empty = hold(t, 0.2, 0.8, 99, 100)
      stalls.forEach((q, i) => { const k = t < 1 ? 1 - empty : pop(part(t, 7.6 + (5 - i) * 0.1, 8.1 + (5 - i) * 0.1)); show(q, k) }); show(balloons, t < 1 ? 1 - empty : pop(part(t, 8.7, 9.2)))
      strings.forEach((q, i) => (q.rotation.z = 0.06 * Math.sin(wall * 1.3 + i)))
      folk.forEach(({ d, arm, x, z, turn }, i) => { const k = t < 1 ? 1 - empty : ramp(t, 8.4 + i * 0.12, 8.8 + i * 0.12), party = hold(t, 10.4, 10.7, 13.4, 13.9); show(d, k, 0.6); d.position.set(x, 0.016 + 0.045 * Math.abs(Math.sin(t * 7 + i)) * party, z); d.rotation.y = lerp(turn + 0.25 * Math.sin(wall * 0.7 + i * 2), -x * 0.6, party); arm.rotation.x = lerp(-0.9 - 0.35 * Math.max(0, Math.sin(wall * 1.1 + i)), -2.7, party) })
      // He writes down the first, then the second, and soon he can only point.
      const stand = hold(t, 0.7, 1.1, 14.3, 14.8); show(man, stand, 0.66); man.position.set(0, 0.018 + 0.04 * Math.abs(Math.sin(t * 7)) * hold(t, 11.8, 12.1, 13.8, 14.1) + 0.05 * hop(t, 8.2, 8.6), 0.2); man.rotation.y = t < 7.6 ? 0.9 * Math.sin((t - 3) * 1.2) * hold(t, 2.8, 3.2, 7, 7.5) : t < 11 ? 2.9 * hold(t, 7.9, 8.3, 9.6, 10.2) : 0; pen.rotation.x = -1.35 + 0.22 * Math.sin(t * (3 + 2.4 * part(t, 3, 7)) * 3) * hold(t, 3, 3.2, 7.4, 7.6) - 1.3 * hold(t, 11.8, 12.1, 13.8, 14.1); other.rotation.x = -0.5 - 2.1 * ramp(t, 11.2, 11.7)
      show(hat, 1 - ramp(t, 10.5, 10.8)); show(wool, pop(part(t, 10.7, 11.1)) * (t > 10.7 ? 1 : 0)); show(won, pop(part(t, 11.3, 11.7)) * (t > 11.3 ? 1 : 0))
      show(desk, stand); book.visible = t < 10.2; lid.visible = t >= 10.2; lid.position.y = 0.16 + 0.04 * hop(t, 10.2, 10.45)
      team.forEach(({ q, deer, d }, i) => { const a = 1.5 + i * 0.62, k = part(t, a, a + 3.4), e = 1 - (1 - k) ** 1.25, c = lane[i], p = c.getPointAt(Math.min(0.999, e)), v = c.getTangentAt(Math.min(0.999, e)); show(q, t < a ? 0 : Math.min(1, 6 * k) * (1 - ramp(t, 7.5 + (5 - i) * 0.1, 7.9 + (5 - i) * 0.1))); q.position.set(p.x, 0.018, p.z); q.rotation.y = Math.atan2(-v.z, v.x); const go = k > 0 && k < 1 ? 1 : 0; deer.position.y = 0.014 * Math.abs(Math.sin(t * 11 + i)) * go; d.position.y = 0.012 * Math.abs(Math.sin(t * 10 + i)) * go })
      // Thirty below. Everybody's breath stands in the air.
      puffs.forEach((q, i) => { const k = ((wall * 0.4 + i / 6) % 1 + 1) % 1, f = folk[i % 5]; show(q, (i === 5 ? (t > 1.1 && t < 14 ? 1 : 0) : t < 0.2 || t > 9 ? 1 : 0) * Math.min(1, 6 * k) * (1 - k), 0.6 + 1.2 * k); if (i === 5) q.position.set(0.02, 0.27 + 0.12 * k, 0.32); else q.position.set(f.x + Math.sin(f.turn) * 0.08, 0.25 + 0.14 * k, f.z + Math.cos(f.turn) * 0.08) })
    }
    act('market', g, {
      seconds: 15,
      cues: [[0.2, () => sound.hiss({ from: 500, to: 160, dur: 0.9, vol: 0.12 })], [1, () => sound.tune('48:.5 55:1', { bpm: 130, voice: 'brass', vol: 0.09 })], ...[1.6, 2.3, 3, 3.7, 4.4, 5.1, 5.8, 6.5].map((q, i): Cue => [q, () => { sound.tune('79:.25 79:.25 84:.5', { bpm: 170, voice: 'bell', vol: 0.05 + i * 0.006 }); sound.note(43 + (i % 2) * 5, { voice: 'wood', dur: 0.08, vol: 0.1 }) }]), ...[0, 1, 2, 3, 4, 5].map((i): Cue => [7.7 + i * 0.1, () => sound.note([60, 64, 67, 72, 76, 79][i], { voice: 'wood', dur: 0.1, vol: 0.14 })]), [8.8, () => sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 210, voice: 'glass', vol: 0.1 })], [10.2, () => sound.note(36, { voice: 'wood', dur: 0.12, vol: 0.26 })], [10.7, () => sound.tune('67:.5 67:.5 71:.5 74:.5 72:.5 71:.5 69:1 66:.5 66:.5 69:.5 72:.5 71:.5 69:.5 67:1', { bpm: 215, voice: 'brass', vol: 0.09 })], [11.4, () => sound.glide(420, 900, { dur: 0.3, vol: 0.07 })], [12, () => sparks.burst(V(s.x, s.y + 0.6, s.z + 0.1), { n: 26, colors: CLOTH, up: 0.8, speed: 0.9 })]],
      play: (t) => pose(t, t), idle: (t) => pose(0, t), focus: 0.082, look: [0, 0.08, 0.5], walk: [[0, 0, 36]], photo: 0,
    })
    pose(0, 0)
  }
}

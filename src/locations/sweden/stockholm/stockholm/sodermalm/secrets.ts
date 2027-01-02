// What nobody tells you about Söder, until you ask it.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { home, show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { GOLD, SLATE, WHITE, panes, stone } from '../models'
import { ground } from './ground'
import { pad } from './sights'

type Stage = World3D
const size = 0.55, spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(new T.Vector3(x, y, z))

export function secrets(s: Stage) { stiver(s); foam(s); sparrows(s); bulbs(s); rooms(s); ink(s) }

/** Sista Styverns trappor: the last coin takes the stairs. */
function stiver({ kit, root, sound, sparks, secret }: Stage) {
  const X = -9.05, Z = 5.1, top = ground(X, Z) + 0.03, n = 11, g = kit.live(root, X, top, Z), drop = 0.052, deep = 0.075; g.rotation.y = 0.3
  const wood = '#b98a5a'; kit.box(g, wood, 0.66, 0.025, 0.42, 0, -0.025, -0.16); for (let i = 0; i < n; i++) kit.box(g, i % 2 ? wood : '#a87a4c', 0.34, 0.022, deep + 0.01, 0, -(i + 1) * drop - 0.02, 0.09 + i * deep); const end = 0.05 + n * deep, foot = -n * drop - 0.02; kit.box(g, wood, 0.7, 0.025, 0.36, 0.08, foot - 0.012, end + 0.15)
  for (const s of [-1, 1]) { kit.rod(g, '#7a5a3a', [s * 0.18, 0.17, 0.04], [s * 0.18, foot + 0.17, end], 0.011); for (const k of [0, 0.25, 0.5, 0.75, 1]) kit.rod(g, '#7a5a3a', [s * 0.18, lerp(0, foot, k) - 0.02, lerp(0.05, end, k)], [s * 0.18, lerp(0.17, foot + 0.17, k), lerp(0.05, end, k)], 0.01); for (const k of [0.3, 0.6, 1]) kit.rod(g, '#6b4f38', [s * 0.16, lerp(0, foot, k) - 0.8, lerp(0.05, end, k)], [s * 0.16, lerp(0, foot, k) - 0.03, lerp(0.05, end, k)], 0.014); kit.rod(g, '#7a5a3a', [s * 0.32, 0, 0.04], [s * 0.32, 0.17, 0.04], 0.01) }
  { const l = kit.group(g, -0.29, 0, -0.3); kit.rod(l, '#33363c', [0, 0, 0], [0, 0.42, 0], 0.011); kit.box(l, kit.glow('#ffd98a'), 0.05, 0.07, 0.05, 0, 0.42, 0); kit.cone(l, '#33363c', 0.045, 0.04, 0, 0.49, 0, 4) }
  const sailor = actor(kit, g, '#2f4a7a', { trousers: '#f1ede2', hat: '#f8f4ea', size: 0.62 }), pockets = [-1, 1].map((s) => { const o = kit.live(sailor.d, s * 0.11, 0.17, 0.02); kit.cut(o, '#ffffff', [[-0.035, 0], [0.035, 0], [0.02, -0.08], [-0.02, -0.08]], 0.014); o.rotation.z = s * 0.5; return o })
  const host = actor(kit, g, '#a8503a', { trousers: '#3a3a44', hair: '#5a4030', size: 0.62 }), till = kit.live(g, 0.3, foot, end + 0.15); kit.box(host.d, WHITE, 0.14, 0.2, 0.02, 0, 0.1, 0.1); kit.lathe(till, '#a87a4a', [[0, 0], [0.07, 0], [0.09, 0.09], [0.07, 0.18], [0, 0.18]], 0, 0, 0, 14); for (const y of [0.05, 0.13]) kit.ring(till, '#4a4a50', 0.084, 0.007, 0, y, 0).rotation.x = Math.PI / 2
  const mug = kit.live(g); kit.disk(mug, '#f2b632', 0.03, 0.07); kit.ball(mug, '#ffffff', 0.034, 0, 0.075, 0, 0.02); kit.ring(mug, '#e8f4f6', 0.022, 0.006, 0.035, 0.035, 0)
  const coin = kit.live(g), disc = kit.live(coin); disc.rotation.x = Math.PI / 2; kit.disk(disc, kit.glow('#ffc46a', '#f2a03c'), 0.08, 0.02, 0, -0.01, 0, 0.08, 18); kit.disk(disc, '#a8622a', 0.055, 0.024, 0, -0.012, 0, 0.055, 18); kit.box(disc, '#ffd9a0', 0.018, 0.028, 0.07, 0, -0.014, 0)
  const A = 3.2, B = 7.2, step = (t: number) => part(t, A, B) * n, moth = kit.live(g); for (const s of [-1, 1]) kit.ball(moth, '#e8dcc0', 0.02, s * 0.018, 0, 0, 0.005, 0.014); moth.visible = false
  secret('styver', g, {
    seconds: 13,
    cues: [cue(0.8, () => sound.hiss({ from: 1500, to: 900, dur: 0.2, vol: 0.08 })), cue(1.3, () => sound.hiss({ from: 1500, to: 900, dur: 0.2, vol: 0.08 })), ...Array.from({ length: n }, (_, i) => cue(A + ((i + 1) / n) * (B - A) - 0.02, () => sound.note(91 - i * 2, { voice: 'glass', dur: 0.18, vol: 0.12 }))), cue(8.2, () => sound.note(67, { voice: 'glass', dur: 0.7, vol: 0.14 })), cue(10.4, () => { sound.tune('60:.5 64:.5 60:.5 67:1', { bpm: 190, voice: 'wood', vol: 0.14 }); sparks.burst(spot(g, 0, foot + 0.3, end + 0.15), { n: 14, colors: ['#f2b632', '#ffffff'], up: 0.4 }) })],
    play(t) {
      pockets.forEach((p, i) => { p.visible = true; p.scale.setScalar(Math.max(0.01, t < 0.3 ? 1 : Math.min(1, 0.01 + pop(part(t, 0.8 + i * 0.5, 1.1 + i * 0.5))) )) })
      const k = part(t, 5, 8.8), down = k * n; sailor.at(lerp(0.02, -0.12, ramp(t, 8.8, 9.2)), lerp(0, foot, k) + (k > 0 && k < 1 ? 0.04 * Math.abs(Math.sin(down * Math.PI)) : 0), lerp(-0.06, end + 0.1, k), lerp(0, 1.2, ramp(t, 8.9, 9.3))); const cheer = hold(t, 10.3, 10.6, 12, 12.4); sailor.arms(k > 0 && k < 1 ? 1.7 : 0.35 + 0.5 * hold(t, 2, 2.3, 3.2, 3.5), k > 0 && k < 1 ? 1.7 : 0.35 + 2.1 * cheer + hold(t, 2, 2.3, 3.2, 3.5))
      const back = ramp(t, 12.4, 12.95); if (t > 12.4) { sailor.seen(back < 0.5 ? 1 - back * 2 : back * 2 - 1); if (back >= 0.5) { sailor.at(0.02, 0, -0.06, 0); sailor.arms(0.35) } } else sailor.seen(1)
      const s = step(t), i = Math.min(n - 1, Math.floor(s)), f = s - i; coin.visible = t > 1.9 && t < 8.3; if (t < A) coin.position.set(0.02, 0.3 + 0.16 * hop(t, 2.1, 2.9), 0.1); else if (s < n) coin.position.set(0.03 * Math.sin(i * 2), -i * drop + 0.042 - drop * f * f + 0.13 * 4 * f * (1 - f) * 0.6, 0.06 + (i + f) * deep); else { const r = part(t, B, 8.2); coin.position.set(lerp(0.03, 0.3, r), foot + 0.045 + 0.34 * Math.sin(r * Math.PI * 0.85) + 0.1 * r, end + lerp(0, 0.15, r)) } disc.rotation.y = -t * 7; coin.rotation.y = -0.45; coin.position.y += 0.035

      host.seen(1); host.at(0.44, foot, end + 0.05, -0.9); host.arms(0.4, 0.4 + 1.1 * hold(t, 8.6, 9, 9.8, 10.1)); till.position.y = foot + 0.05 * hop(t, 8.2, 8.5); mug.visible = t > 8.7 && t < 12.4; const m = ramp(t, 9.5, 10); mug.position.set(lerp(0.34, 0.0, m), lerp(foot + 0.24, foot + 0.24 + 0.14 * cheer, m), end + 0.18)
      moth.visible = t > 1.3 && t < 3; moth.position.set(0.13 + 0.05 * Math.sin(t * 9), 0.15 + 0.25 * part(t, 1.3, 3), 0.05); moth.rotation.z = 0.6 * Math.sin(t * 30)
    },
    idle(t) { pockets.forEach((p, i) => p.scale.setScalar(0.75 + 0.3 * Math.abs(Math.sin(t * 1.6 + i)))); sailor.arms(0.35 + 0.15 * Math.sin(t * 3.2)) },
    focus: 0.085, look: [0.06, foot / 2 + 0.2, 0.35], walk: [[0, 28, 26]], photo: 5.9,
  })
}

/** Garbo’s first job. The street is south of the flats, so one has to go round. */
function foam({ kit, root, sound, sparks, secret }: Stage) {
  const g = pad(kit, root, 3.7, -4.45, 1.5, 1.05, Math.PI, '#cfc2a9', '#8f867a')
  { const b = stone(kit, g, '#e3b06a', '#4b5058', 1.3, 0.72, 0.36, 4, false); b.position.z = -0.3; kit.box(g, '#5b3a30', 0.62, 0.2, 0.05, -0.2, 0, -0.11); kit.box(g, kit.window, 0.34, 0.14, 0.06, -0.3, 0.03, -0.11); kit.sign(g, 'RAKSTUGA', 0.085, -0.2, 0.25, -0.075, { bg: '#7a2f2a', ink: '#fbf0d8' }); kit.sign(g, '32', 0.07, 0.3, 0.27, -0.105, { bg: '#24466e', ink: '#ffffff' }); kit.box(g, '#4a3528', 0.13, 0.22, 0.05, 0.3, 0, -0.11) }
  const pole = kit.live(g, 0.16, 0.27, -0.02); kit.disk(pole, WHITE, 0.028, 0.2, 0, -0.1, 0); for (let i = 0; i < 4; i++) { const r = kit.ring(pole, i % 2 ? '#3f78b5' : '#e0503c', 0.029, 0.008, 0, -0.075 + i * 0.05, 0); r.rotation.set(Math.PI / 2 + 0.4, 0, 0) } for (const y of [-0.11, 0.11]) kit.ball(pole, GOLD, 0.03, 0, y, 0, 0.018)
  const chair = kit.group(g, -0.2, 0, 0.16); kit.disk(chair, '#8f9aa3', 0.07, 0.02); kit.rod(chair, '#8f9aa3', [0, 0, 0], [0, 0.07, 0], 0.02); kit.box(chair, '#8a2f2a', 0.18, 0.03, 0.17, 0, 0.07, 0); kit.box(chair, '#8a2f2a', 0.18, 0.2, 0.03, 0, 0.09, -0.08); for (const s of [-1, 1]) kit.box(chair, '#5b3a30', 0.02, 0.06, 0.14, s * 0.095, 0.1, 0)
  const man = actor(kit, g, '#ffffff', { hair: '#5a4030', size: 0.58 }); man.at(-0.2, 0.02, 0.18, 0); kit.lathe(man.d, '#f4f6f8', [[0.15, 0.08], [0.13, 0.22], [0.07, 0.37], [0, 0.38]], 0, 0, 0, 12)
  const girl = actor(kit, g, '#4a6f9a', { skirt: '#4a6f9a', hair: '#d9b070', size: 0.56 }); kit.box(girl.d, WHITE, 0.15, 0.17, 0.02, 0, 0.1, 0.1); const brush = kit.live(girl.R, 0.02, -0.19, 0); kit.rod(brush, '#8a5a34', [0, 0, 0], [0, -0.06, 0.02], 0.013); kit.ball(brush, '#f8f4ea', 0.024, 0, -0.085, 0.03)
  const star = actor(kit, g, '#b8324a', { skirt: '#b8324a', hair: '#d9b070', size: 0.6 }); kit.ball(star.d, '#d9b070', 0.1, 0, 0.43, -0.04, 0.09); const shades = kit.live(star.d, 0, 0.436, 0.085); for (const s of [-1, 1]) kit.ball(shades, '#1d1a20', 0.03, s * 0.035, 0, 0, 0.022, 0.012); kit.rod(shades, '#1d1a20', [-0.05, 0, 0], [0.05, 0, 0], 0.005)
  const suds = Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, o = kit.live(man.d, Math.cos(a) * 0.075 * (i < 9 ? 1 : 1.1), 0.37 + i * 0.011, 0.045 + Math.abs(Math.sin(a)) * 0.05); kit.ball(o, '#ffffff', 0.042 + 0.012 * dice(i)); return o })
  const bubbles = Array.from({ length: 7 }, (_, i) => { const o = kit.live(g); kit.ball(o, ['#ffffff', '#e8f4fa'][i % 2], 0.022); return o })
  const camera = kit.live(g, 0.52, 0, 0.42); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; kit.rod(camera, '#8a6a4c', [Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1], [0, 0.22, 0], 0.01) } const box = kit.group(camera, 0, 0.22, 0); kit.box(box, '#3a2f2c', 0.08, 0.12, 0.16); kit.rod(box, '#26262e', [0, 0.07, -0.08], [0, 0.07, -0.13], 0.03); const reels = [-0.035, 0.05].map((z) => { const r = kit.live(box, 0, 0.16, z); r.rotation.z = Math.PI / 2; kit.disk(r, '#4a4650', 0.045, 0.02, 0, -0.01, 0, 0.045, 12); for (let i = 0; i < 3; i++) kit.ball(r, '#d9d4c8', 0.011, Math.cos(i * 2.1) * 0.025, 0.012, Math.sin(i * 2.1) * 0.025); return r }); camera.rotation.y = 0.35
  const film = actor(kit, g, '#6a5a42', { hat: '#8a7a5a', trousers: '#3a3a44', size }), beam = kit.live(g, 0.3, 0.005, 0.16); kit.disk(beam, kit.lit('#fff3c4'), 0.19, 0.006, 0, 0, 0, 0.19, 28); kit.halo(beam, '#ffe9a8', 0.9, 0, 0.28, -0.05, { always: true, strength: 0.5 })
  const name = kit.live(g, 0, 0.86, 0.08); kit.sign(name, '★ GARBO ★', 0.17, 0, 0, 0, { bg: '#1d1a20', ink: '#ffe27a' })
  secret('garbo', g, {
    seconds: 14,
    cues: [...[0.8, 1.3, 1.8, 2.3, 2.8, 3.3, 3.8].map((t, i) => cue(t, () => sound.hiss({ from: 2400 + i * 100, to: 1600, dur: 0.25, vol: 0.05 }))), cue(5, () => sound.glide(500, 900, { dur: 0.6, vol: 0.05 })), cue(6.1, () => { sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 150, voice: 'brass', vol: 0.06 }); sparks.burst(spot(g, 0.3, 0.5, 0.16), { n: 20, colors: ['#ffffff', '#ffe27a'], up: 0.5 }) }), ...Array.from({ length: 16 }, (_, i) => cue(7 + i * 0.2, () => sound.note(50, { voice: 'wood', dur: 0.03, vol: 0.07 }))), cue(10.5, () => sound.note(84, { voice: 'glass', dur: 0.6, vol: 0.12 })), cue(12.2, () => sound.hiss({ from: 900, to: 400, dur: 0.4, vol: 0.06 }))],
    play(t) {
      suds.forEach((s, i) => show(s, t < 0.3 ? (i < 5 ? 1 : 0) : i < 5 ? 1 : pop(part(t, 0.8 + i * 0.22, 1.1 + i * 0.22)) * (1 - ramp(t, 12.2, 12.7)), 1 + 0.35 * ramp(t, 2, 4.5) * (1 - ramp(t, 12.2, 12.7))))
      man.arms(0.1, 0.1 + 2.2 * hold(t, 9.2, 9.6, 12, 12.4)); man.R.rotation.z = 0.2 * Math.sin(t * 9) * hold(t, 9.2, 9.6, 12, 12.4)
      const gone = hold(t, 5.4, 5.8, 13.2, 13.7); girl.seen(1 - gone); const rub = t > 0.6 && t < 4.6 ? 1 : 0; girl.at(0.02, 0, 0.2, lerp(-1.6, 0.4, ramp(t, 4.6, 5.2) * (1 - ramp(t, 13.4, 13.9)))); girl.arms(0.4, 1.7 + 0.35 * rub * Math.sin(t * 13))
      const on = hold(t, 5.8, 6.2, 12.6, 13.1); star.seen(on); star.at(0.3, 0.012, 0.16, lerp(0, 0.5 * Math.sin(t * 1.4), on)); star.arms(0.2 + 0.9 * hold(t, 7, 7.5, 10, 10.4), 0.2 + 2.6 * hold(t, 8, 8.5, 9.6, 10)); show(shades, pop(part(t, 10.5, 10.8))); if (t > 11.4) star.d.rotation.y = lerp(0.1, Math.PI, ramp(t, 11.5, 12.1)); show(beam, on)
      show(camera, hold(t, 5.7, 6.2, 12.6, 13.1)); film.seen(hold(t, 5.7, 6.2, 12.6, 13.1)); film.at(0.6, 0, 0.6 - 0.02, Math.PI + 0.45); film.arms(0.9, 1.4 + (t > 7 && t < 10.3 ? 0.3 * Math.sin(t * 14) : 0)); reels.forEach((r) => { r.rotation.x = t * 5 }); show(name, pop(part(t, 6.4, 6.9)) * (1 - ramp(t, 11.8, 12.2)))
      bubbles.forEach((b, i) => { const k = part(t, 1.2 + i * 0.5, 3.4 + i * 0.5); b.position.set(-0.2 + 0.12 * Math.sin(i * 3 + k * 5), 0.35 + 0.5 * k, 0.22 + 0.05 * Math.cos(i)); show(b, Math.sin(k * Math.PI)) }); pole.rotation.y = t * 2
    },
    idle(t) { girl.arms(0.4, 1.7 + 0.3 * Math.sin(t * 6)); pole.rotation.y = t * 1.5; bubbles.forEach((b, i) => { const k = (t * 0.3 + i / 7) % 1; b.position.set(-0.2 + 0.1 * Math.sin(i * 3 + k * 5), 0.33 + 0.45 * k, 0.22); show(b, i < 4 ? Math.sin(k * Math.PI) : 0) }) },
    focus: 0.09, look: [0.08, 0.32, 0.12], walk: [[0, 180, 34]], photo: 8.9,
  })
}

/** Mosebacke: the sparrows begin the book. */
function sparrows({ kit, root, sound, sparks, secret }: Stage) {
  const g = pad(kit, root, -1.3, 7.75, 1.35, 0.9, -0.1, '#cfc2a9', '#8f867a')
  for (let i = 0; i < 12; i++) kit.rod(g, '#33363c', [-0.64 + i * 0.116, 0, 0.42], [-0.64 + i * 0.116, 0.13, 0.42], 0.007); kit.rod(g, '#33363c', [-0.66, 0.13, 0.42], [0.66, 0.13, 0.42], 0.01)
  const shed = kit.group(g, 0.42, 0, -0.27); kit.box(shed, '#8a2f2a', 0.42, 0.24, 0.26); kit.box(shed, WHITE, 0.46, 0.025, 0.3, 0, 0.24, 0); for (const x of [-0.13, 0.13]) kit.box(shed, kit.window, 0.1, 0.12, 0.265, x, 0.07, 0); kit.box(shed, '#4a3528', 0.08, 0.18, 0.265)
  const table = (x: number, z: number) => { kit.rod(g, '#33363c', [x, 0, z], [x, 0.09, z], 0.01); kit.disk(g, '#5a8a6a', 0.07, 0.012, x, 0.09, z); for (const s of [-1, 1]) kit.box(g, '#5a8a6a', 0.05, 0.05, 0.05, x + s * 0.12, 0, z) }; table(-0.02, -0.2); table(0.5, 0.1)
  kit.rod(g, '#33363c', [-0.42, 0, -0.22], [-0.42, 0.56, -0.22], 0.014); kit.box(g, kit.glow('#ffd98a'), 0.07, 0.08, 0.07, -0.42, 0.56, -0.22); kit.disk(g, '#33363c', 0.07, 0.014, -0.42, 0.64, -0.22)
  const arvid = actor(kit, g, '#3a4a3a', { trousers: '#8a7a68', hat: '#4a3a2e', hair: '#d9a85a', size: 0.64 }); arvid.at(0.1, 0, 0.3, 0)
  const NEST: [number, number, number] = [-0.42, 0.68, -0.22], bits = Array.from({ length: 15 }, (_, i) => { const o = kit.live(g), a = i * 2.1; o.position.set(NEST[0] + Math.cos(a) * 0.045, NEST[1] + Math.floor(i / 5) * 0.022, NEST[2] + Math.sin(a) * 0.045); const c = i % 5 === 2 ? '#e0503c' : i % 5 === 4 ? '#3a2f2c' : ['#e3c46a', '#d9b456', '#c9a24a'][i % 3]; const r = kit.group(o); r.rotation.set(0.2 * Math.sin(i), -a + Math.PI / 2, 0); kit.rod(r, c, [-0.06, 0, 0], [0.06, 0.006, 0], i % 5 === 2 ? 0.011 : 0.006); return o })
  const birds = Array.from({ length: 4 }, (_, i) => { const o = kit.live(g); kit.ball(o, '#9a6a42', 0.045, 0, 0, 0, 0.036, 0.034); kit.ball(o, '#7a4a2e', 0.028, 0.045, 0.026, 0); kit.ball(o, '#e8dcc8', 0.026, 0.02, -0.014, 0, 0.022, 0.026); kit.cone(o, '#33302c', 0.009, 0.025, 0.07, 0.022, 0, 5).rotation.z = -Math.PI / 2; kit.box(o, '#6b4630', 0.05, 0.008, 0.022, -0.06, 0, 0); const wings = [-1, 1].map((s) => { const w = kit.live(o, 0, 0.01, s * 0.025); kit.ball(w, '#7a4a2e', 0.032, -0.005, 0, s * 0.025, 0.007, 0.028); return w }), load = kit.live(o, 0.075, 0.018, 0); kit.rod(load, ['#e3c46a', '#e0503c', '#3a2f2c', '#e3c46a'][i], [0, 0, -0.05], [0, 0, 0.05], i === 1 ? 0.011 : 0.006); return { o, wings, load } })
  const SOURCE: [number, number, number][] = [[0.5, 0.13, 0.12], [-0.02, 0.13, -0.18], [0.3, 0.3, -0.16], [0.62, 0.03, 0.3]], eggs = kit.live(g, NEST[0], NEST[1] + 0.07, NEST[2]); for (const a of [0, 2.1, 4.2]) kit.ball(eggs, '#dfe6e0', 0.022, Math.cos(a) * 0.022, 0, Math.sin(a) * 0.022, 0.027)
  const fly = (o: T.Object3D, a: readonly [number, number, number], b: readonly [number, number, number], k: number, up = 0.25) => { o.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + up * 4 * k * (1 - k), lerp(a[2], b[2], k)); o.rotation.y = Math.atan2(-(b[2] - a[2]), b[0] - a[0]) }
  const pose = (t: number, live: boolean) => birds.forEach(({ o, wings, load }, i) => { const s = live ? part(t, 0.4, 8.8) * 4.2 - i * 0.27 : -1, lap = Math.floor(s), f = s - lap, moving = s > 0 && lap < 4; if (moving) fly(o, f < 0.5 ? SOURCE[(i + lap) % 4] : NEST, f < 0.5 ? NEST : SOURCE[(i + lap + 1) % 4], ramp(f % 0.5, 0.05, 0.47)); else if (s <= 0) { const [x, y, z] = SOURCE[i]; o.position.set(x, y + 0.035 + 0.012 * Math.abs(Math.sin(t * 6 + i * 2)) * (i % 2), z); o.rotation.y = i * 1.7 + 0.5 * Math.sin(t * 1.3 + i) } load.visible = moving && f < 0.5; wings.forEach((w, n) => { w.rotation.x = (n ? -1 : 1) * (moving ? 0.9 * Math.sin(t * 34 + i) : -0.2) }) })
  secret('redroom', g, {
    seconds: 14,
    cues: [...Array.from({ length: 16 }, (_, i) => cue(0.6 + i * 0.5, () => sound.glide(2300 + (i % 3) * 300, 3000 + (i % 2) * 300, { dur: 0.07, vol: 0.03 }))), cue(2, () => sound.glide(160, 120, { dur: 0.5, vol: 0.06 })), cue(5.6, () => sound.glide(170, 120, { dur: 0.5, vol: 0.06 })), cue(10.2, () => sound.glide(2400, 3200, { dur: 0.1, vol: 0.05 })), cue(11.1, () => { sound.tune('76:.5 79:.5 83:1', { bpm: 170, voice: 'wood', vol: 0.13 }); sparks.burst(spot(g, NEST[0], 0.85, NEST[2]), { n: 12, colors: ['#e3c46a', '#ffffff'], up: 0.4 }) })],
    play(t) {
      const live = t > 0.01 && t < 13.95, out = ramp(t, 13.3, 13.8); pose(t, live && t < 13.3); bits.forEach((b, i) => show(b, (live ? pop(part(t, 1.3 + i * 0.5, 1.5 + i * 0.5)) : 0) * (1 - out))); show(eggs, pop(part(t, 10.9, 11.3)) * (1 - out))
      const rage = hold(t, 1.8, 2.1, 3.6, 4) + hold(t, 5.4, 5.7, 8, 8.4); arvid.arms(0.2, 2.3 + 0.45 * rage * Math.sin(t * 11)); arvid.d.position.y = 0.02 * rage * Math.abs(Math.sin(t * 11)); arvid.d.rotation.y = lerp(0, 1.9 - Math.PI * 1.35, ramp(t, 11.6, 12.1) * (1 - ramp(t, 13.2, 13.7)))
      const k = ramp(t, 9.3, 10.1); if (k > 0 && t < 13.3) { const b = birds[0], hand: [number, number, number] = [0.145, 0.355, 0.375]; fly(b.o, NEST, hand, k, 0.15); b.load.visible = false; b.wings.forEach((w, n) => { w.rotation.x = (n ? -1 : 1) * (k < 1 ? 0.9 * Math.sin(t * 34) : -0.2) }); if (k >= 1) b.o.rotation.y = 2 + 0.3 * Math.sin(t * 5); birds.slice(1).forEach((c, i) => { c.load.visible = false; c.o.position.set(NEST[0] + 0.07 * Math.cos(i * 2.1), NEST[1] + 0.085, NEST[2] + 0.07 * Math.sin(i * 2.1)); c.o.rotation.y = i * 2 }) }
    },
    idle(t) { pose(t, false); arvid.arms(0.2, 2.3 + 0.1 * Math.sin(t * 5)) },
    focus: 0.1, look: [0, 0.36, 0], walk: [[0, 24, 26]], photo: 10.8,
  })
}

const FONT: Record<string, string[]> = { S: ['.###', '#...', '#...', '.##.', '...#', '...#', '###.'], T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'], O: ['.##.', '#..#', '#..#', '#..#', '#..#', '#..#', '.##.'], M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'], A: ['.##.', '#..#', '#..#', '####', '#..#', '#..#', '#..#'], L: ['#...', '#...', '#...', '#...', '#...', '#...', '####'] }
/** The sign on the roof. Every dot is a bulb. */
function bulbs({ kit, root, sound, sparks, secret, night }: Stage) {
  const X = 1.23, Z = 8.72, g = kit.live(root, X, ground(X, Z) - 0.02, Z), house = stone(kit, g, '#efdcb0', '#4b5058', 0.98, 0.74, 0.5, 5, true); house.position.y = 0
  kit.box(g, '#5a5f68', 1.02, 0.03, 0.54, 0, 0.74, 0); const s = kit.live(g, 0, 0.93, 0.1), D = 0.025, frame = '#3a4048'; for (const x of [-0.5, -0.17, 0.17, 0.5]) { kit.rod(s, frame, [x, -0.2, -0.02], [x, 0.56, -0.02], 0.009); kit.rod(s, frame, [x, 0.4, -0.02], [x, -0.18, -0.22], 0.007) } for (const y of [0, 0.22, 0.54]) kit.rod(s, frame, [-0.52, y, -0.02], [0.52, y, -0.02], 0.008)
  const dull = kit.group(s), dot = (p: T.Object3D, on: Parameters<typeof kit.ball>[1], x: number, y: number) => { kit.box(p, on, 0.02, 0.02, 0.012, x, y - 0.01, 0.008); kit.box(dull, '#c9c2b0', 0.018, 0.018, 0.01, x, y - 0.009, 0.004) }
  const white = kit.lit('#fff4cf'), red = kit.lit('#ff5a48'), blue = kit.lit('#7fc4ff'), letters: T.Object3D[] = []; let at = -0.48
  for (const c of 'STOMATOL') { const o = kit.live(s), f = FONT[c]; f.forEach((r, j) => [...r].forEach((k, i) => { if (k === '#') dot(o, white, at + i * D * 0.93, 0.19 - j * D) })); at += (f[0].length + 0.95) * D * 0.93; letters.push(o) }
  // The brush lies above, bristles up; the tube is at the other end.
  const brush = kit.live(s); for (let i = 0; i < 20; i++) { dot(brush, red, -0.1 + i * D, 0.3); if (i < 9) for (const y of [0.33, 0.355]) dot(brush, white, -0.1 + i * D, y) } const tube = kit.live(s); for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) if (j > 0 || i < 6) dot(tube, blue, -0.44 + i * D, 0.43 + j * D - (i === 6 ? D : 0))
  const PATH = Array.from({ length: 20 }, (_, i): [number, number] => { const k = i / 19; return [-0.25 + 0.34 * k, lerp(0.44, 0.385, k) + 0.045 * Math.sin(k * Math.PI)] }), paste = PATH.map(([x, y]) => { const o = kit.live(s); dot(o, white, x, y); return o }), shine = kit.live(s); kit.halo(shine, '#ffe9b8', 1.5, 0, 0.25, 0.05, { strength: 0.5 })
  const boy = actor(kit, g, '#e3f1fb', { trousers: '#e3f1fb', hair: '#e2c07a', size: 0.5 }), stick = kit.live(boy.R, 0.02, -0.19, 0); kit.rod(stick, '#e0503c', [-0.05, 0, 0], [0.05, 0, 0], 0.008); kit.box(stick, WHITE, 0.03, 0.02, 0.012, -0.045, 0, 0); const lather = kit.live(boy.d, 0, 0.395, 0.085); for (const x of [-0.02, 0.015, 0]) kit.ball(lather, '#ffffff', 0.018, x, x ? 0 : -0.014, 0)
  kit.halo(boy.d, '#fff0d0', 0.9, 0, 0.35, 0.2, { strength: 0.35 })
  const run = (t: number, on: boolean) => { letters.forEach((l, i) => { l.visible = on && t > 0.5 + i * 0.4 }); brush.visible = on && t > 4; tube.visible = on && t > 4.7; paste.forEach((p, i) => { p.visible = on && t > 5.4 + i * 0.13 && !(t > 9 && t < 9.25) && !(t > 9.5 && t < 9.75) }); shine.visible = on && t > 0.5; shine.scale.setScalar(0.5 + 0.5 * part(t, 0.5, 5)) }
  secret('stomatol', g, {
    seconds: 14, when: 'night', otherwise: 'It is broad daylight, and the sign has nothing to say. Come back at bedtime.',
    cues: [...letters.map((_, i) => cue(0.5 + i * 0.4, () => sound.note([60, 62, 64, 65, 67, 69, 71, 72][i], { voice: 'glass', dur: 0.3, vol: 0.1 }))), cue(4, () => sound.note(76, { voice: 'glass', dur: 0.5, vol: 0.12 })), cue(4.7, () => sound.note(79, { voice: 'glass', dur: 0.5, vol: 0.12 })), cue(5.4, () => sound.glide(300, 620, { dur: 2.5, vol: 0.05 })), ...Array.from({ length: 10 }, (_, i) => cue(8.2 + i * 0.24, () => sound.hiss({ from: i % 2 ? 2600 : 3000, to: 2000, dur: 0.12, vol: 0.05 }))), cue(11, () => { sound.tune('72:.5 76:.5 79:1', { bpm: 150, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, -0.28, 1.05, 0.3), { n: 10, colors: ['#ffffff', '#bfe6ff'], up: 0.3 }) })],
    play(t) {
      run(t > 0.01 && t < 13.95 ? t : 99, t > 0.01 ? true : night() > 0.5)
      const k = hold(t, 6.6, 7, 13.2, 13.7); boy.seen(k); boy.at(-0.27, 0.77, 0.27, 0.2); const rub = t > 7.9 && t < 10.7 ? 1 : 0; boy.arms(0.2 + 2.6 * hold(t, 11, 11.3, 12.4, 12.8), 2.15 + 0.25 * rub * Math.sin(t * 26)); stick.rotation.y = 0.3 * rub * Math.sin(t * 26); show(lather, rub ? 1 + 0.2 * Math.sin(t * 20) : 0)
    },
    idle(t) { run(t % 15, night() > 0.5) },
    focus: 0.085, look: [0, 1.05, 0.1], walk: [[0, 4, 12]], photo: 11.5,
  })
}

/** Fiskargatan 9: one of them is at home, and does not want to be. */
function rooms({ kit, root, sound, sparks, secret }: Stage) {
  const g = kit.live(root, -2.75, ground(-2.75, 6.95) - 0.01, 6.9), b = kit.group(g), H = 1.5; kit.box(b, '#a8664c', 0.66, H, 0.5); kit.box(b, '#8f8577', 0.68, 0.12, 0.52); kit.box(b, WHITE, 0.7, 0.03, 0.54, 0, H, 0); kit.box(b, SLATE, 0.6, 0.12, 0.44, 0, H + 0.03, 0); panes(kit, b, 0.66, 0.5, [0.2, 0.37, 0.54, 0.71, 0.88], 6, 4, [0.055, 0.09])
  const spots = Array.from({ length: 21 }, (_, i): [number, number] => [-0.27 + (i % 7) * 0.09, 1.06 + Math.floor(i / 7) * 0.145]); for (const [x, y] of spots) { kit.box(b, '#f1e6d2', 0.07, 0.11, 0.508, x, y - 0.005, 0); kit.box(b, '#2b2f3c', 0.055, 0.095, 0.514, x, y, 0) }
  const lamps = spots.map(([x, y]) => { const o = kit.live(g, x, y, 0.258); kit.box(o, kit.lit('#ffd98a'), 0.055, 0.095, 0.004); return o }), USED = [16, 17, 18], head = kit.live(g, spots[17][0], spots[17][1] + 0.02, 0.265); kit.ball(head, '#2b2333', 0.021, 0, 0.018, 0, 0.022, 0.004); kit.box(head, '#2b2333', 0.036, 0.025, 0.006, 0, -0.02, 0); const plaits = kit.live(head, 0, 0.024, 0); for (const s of [-1, 1]) { kit.rod(plaits, '#e0603a', [s * 0.016, 0, 0.002], [s * 0.05, 0.012, 0.002], 0.007); kit.ball(plaits, '#3f78b5', 0.008, s * 0.045, 0.01, 0.003) }
  kit.box(g, '#4a3528', 0.13, 0.19, 0.53, 0.1, 0, 0); const plate = kit.live(g, 0.1, 0.22, 0.3); kit.sign(plate, 'V. KULLA', 0.07, 0, 0, 0, { bg: '#d9b45a', ink: '#33251d' })
  const bike = kit.live(g), body = kit.group(bike); for (const x of [-0.1, 0.1]) { kit.ring(body, '#26262e', 0.05, 0.015, x, 0.06, 0); kit.ball(body, '#8f9aa3', 0.018, x, 0.06, 0) } kit.ball(body, '#8a2f2a', 0.06, 0.02, 0.13, 0, 0.032, 0.03); kit.box(body, '#26262e', 0.1, 0.022, 0.05, -0.06, 0.12, 0); kit.rod(body, '#8f9aa3', [0.1, 0.06, 0], [0.06, 0.18, 0], 0.01); kit.rod(body, '#8f9aa3', [0.06, 0.18, -0.05], [0.06, 0.18, 0.05], 0.008); kit.box(body, '#5a5f68', 0.09, 0.05, 0.04, 0, 0.06, 0)
  const her = actor(kit, g, '#26242c', { trousers: '#26242c', hair: '#17141c', skin: '#f2d6c0', size: 0.52 }); for (let i = 0; i < 5; i++) { const c = kit.cone(her.d, '#17141c', 0.025, 0.08, -0.05 + i * 0.025, 0.51, -0.01, 5); c.rotation.z = 0.6 - i * 0.3 } const d = kit.group(her.d, 0, 0.27, -0.085); kit.tube(d, '#d9402f', [[-0.03, -0.07, 0], [0.03, -0.03, 0], [-0.03, 0.02, 0], [0.02, 0.05, 0]], 0.009)
  const PARK: [number, number] = [-0.24, 0.4], tourist = [0, 1].map((i) => actor(kit, g, ['#e88a4a', '#5a9a6c'][i], { hair: ['#e2c07a', '#8a5a3a'][i], hat: i ? '#f1ede2' : undefined, size: 0.5 }))
  secret('salander', g, {
    seconds: 14.5,
    cues: [cue(0.3, () => sound.glide(60, 130, { dur: 1.2, vol: 0.09 })), cue(1.5, () => sound.glide(120, 50, { dur: 0.9, vol: 0.09 })), ...[2.9, 3.15, 3.4, 3.65].map((t) => cue(t, () => sound.note(44, { voice: 'wood', dur: 0.06, vol: 0.12 }))), cue(4.4, () => sound.note(36, { voice: 'wood', dur: 0.3, vol: 0.25 })), ...[5.4, 6, 6.6].map((t, i) => cue(t, () => sound.note(64 + i * 4, { voice: 'glass', dur: 0.4, vol: 0.1 }))), ...[9, 9.2, 9.4].map((t) => cue(t, () => sound.note(66, { voice: 'wood', dur: 0.06, vol: 0.17 }))), cue(10, () => sound.note(40, { voice: 'wood', dur: 0.3, vol: 0.2 })), cue(11.3, () => { sound.tune('67:.5 72:.5 71:.5 74:1', { bpm: 180, voice: 'wood', vol: 0.12 }); sparks.burst(spot(g, 0, 1.45, 0.35), { n: 14, colors: ['#e0603a', '#ffd98a'], up: 0.4 }) })],
    play(t) {
      const live = t > 0.02 && t < 14.45, ride = ramp(t, 0.1, 2.2); bike.position.set(live ? lerp(-0.72, PARK[0], ride) : PARK[0], 0.01, PARK[1]); bike.visible = true; bike.scale.setScalar(live ? Math.max(0.01, ramp(t, 0.1, 0.4)) : 1)
      const go = ramp(t, 2.6, 4), inside = ramp(t, 4, 4.4); her.seen((live ? ramp(t, 0.1, 0.4) : 0) * (1 - inside)); if (t < 2.5) { her.at(bike.position.x - 0.05, 0.045, PARK[1], Math.PI / 2); her.arms(1.3) } else { her.walk([PARK[0], PARK[1] + 0.05], [0.1, 0.3], go); her.arms(0.3 * Math.sin(t * 9), -0.3 * Math.sin(t * 9)) }
      lamps.forEach((l, i) => { const n = USED.indexOf(i); l.visible = live ? n >= 0 && (t > 5.4 + n * 0.6) && !(n !== 1 && t > 9.9 && t < 10.9) : i === 17 })
      tourist.forEach((a, i) => { const k = ramp(t, 7.1, 8.6), off = part(t, 12.2, 13.9); a.seen(hold(t, 7.1, 7.4, 13.6, 13.9)); if (off > 0) a.walk([0.06 + i * 0.16, 0.42], [0.85 + i * 0.1, 0.5], off); else { a.walk([0.9 + i * 0.12, 0.5], [0.06 + i * 0.16, 0.42], k); if (k >= 1) a.d.rotation.y = lerp(Math.PI, 0.1, ramp(t, 11.5, 11.9)) } a.arms(0.3, i ? 0.4 + 2.2 * hold(t, 10.5, 10.8, 12, 12.2) : 1.2 * hold(t, 8.6, 8.9, 9.6, 9.9) + 0.3) })
      const big = hold(t, 7.7, 8.2, 13.4, 13.9); plate.scale.setScalar(1 + 1.3 * big); plate.position.set(0.1, 0.22 + 0.2 * big, 0.3); show(head, hold(t, 10.6, 11, 13.6, 14)); head.position.y = spots[17][1] + 0.005 + 0.025 * ramp(t, 10.6, 11); head.rotation.z = 0.1 * Math.sin(t * 4); show(plaits, pop(part(t, 11.3, 11.7)))
    },
    idle(t) { lamps.forEach((l, i) => { l.visible = i === 17 && Math.sin(t * 0.7) > -0.96 }) },
    focus: 0.11, look: [0, 0.85, 0.2], walk: [[0, 8, 14]], photo: 11.9,
  })
}

/** Åsögatan 195: the register of residents, and a resident in ink. */
function ink({ kit, root, sound, sparks, secret }: Stage) {
  const g = pad(kit, root, -10.75, 1.3, 1.5, 0.95, 0.1, '#b9ad9a', '#8b807e'); home(kit, g, 'falu', -0.38, -0.24, { w: 0.34, d: 0.44, h: 0.24, turn: Math.PI / 2, i: 2, chimney: true }); home(kit, g, 'falu', 0.34, -0.27, { w: 0.32, d: 0.5, h: 0.28, turn: Math.PI / 2, i: 5, chimney: true }); kit.sign(g, '195', 0.07, 0.02, 0.24, -0.12, { bg: '#24466e', ink: '#ffffff' }); kit.rod(g, '#5b4636', [0.02, 0, -0.13], [0.02, 0.22, -0.13], 0.012); kit.box(g, '#7a5a40', 0.1, 0.13, 0.08, 0.68, 0, 0.06)
  const man = actor(kit, g, '#2f3a5a', { hat: '#26262e', trousers: '#3a3a44', hair: '#8a8478', size: 0.62 }), book = kit.live(man.L, -0.02, -0.19, 0.03); kit.box(book, '#7a2f2a', 0.2, 0.02, 0.26, 0.06, 0, 0.02); kit.box(book, '#fffaf0', 0.18, 0.024, 0.24, 0.06, 0.001, 0.02); book.rotation.x = 1.4; const pen = kit.live(man.R, 0.02, -0.19, 0); kit.cut(pen, WHITE, [[0, -0.05], [0.014, 0], [0.02, 0.08], [0, 0.11], [-0.01, 0.05]], 0.006)
  const folk = [0, 1, 2].map((i) => actor(kit, g, ['#a8713c', '#6a7a52', '#8a4a5a'][i], { skirt: i ? '#6a5a4a' : undefined, scarf: i ? ['#f4efe2', '#d9a88a'][i - 1] : undefined, hat: i ? undefined : '#5b4636', size: i === 2 ? 0.46 : 0.58 })), SPOT = [-0.52, -0.3, -0.1], X = 0.2, Z = 0.24
  // He is drawn on both sides, and there is nothing in between.
  const k = kit.live(g, X, 0, Z), fig = kit.live(k), BLACK = '#1f1d24', paper = '#fbf6e8', z = 0.011, line = (pts: [number, number][], r = 0.006, p: T.Object3D = fig) => kit.tube(p, BLACK, pts.map(([x, y]): [number, number, number] => [x, y, 0]), r)
  kit.cut(fig, BLACK, [[-0.075, 0.13], [-0.095, 0.25], [-0.05, 0.28], [0.045, 0.28], [0.09, 0.24], [0.08, 0.12], [0.05, 0.14], [0.02, 0.11], [-0.02, 0.14], [-0.05, 0.11]], 0.012); kit.cut(fig, paper, [[-0.055, 0], [-0.07, 0.13], [0.07, 0.13], [0.06, 0], [0.015, 0], [0, 0.09], [-0.012, 0]], 0.01); line([[-0.055, 0.005], [-0.065, 0.13]]); line([[-0.012, 0.005], [0, 0.09], [0.015, 0.005]]); line([[0.06, 0.005], [0.068, 0.13]]); kit.cut(fig, BLACK, [[-0.1, 0], [-0.012, 0], [-0.03, 0.022], [-0.07, 0.022]], 0.014, 0, -0.002, 0); kit.cut(fig, BLACK, [[0.01, 0], [0.1, 0], [0.065, 0.022], [0.02, 0.022]], 0.014, 0, -0.002, 0)
  const face: [number, number][] = Array.from({ length: 14 }, (_, i) => [0.062 * Math.cos((i / 14) * TAU), 0.335 + 0.066 * Math.sin((i / 14) * TAU)]); kit.cut(fig, paper, face, 0.01); line([...face, face[0]]); kit.cut(fig, BLACK, [[-0.05, 0.3], [0.05, 0.3], [0.03, 0.262], [0, 0.252], [-0.03, 0.262]], 0.013); for (const s of [-1, 1]) for (const q of [-z, z]) { kit.ball(fig, BLACK, 0.008, s * 0.022, 0.35, q * 0.7, 0.008, 0.004); kit.ball(fig, '#d9402f', 0.017, 0, 0.325, q * 0.7, 0.014, 0.008) } for (const [x, y] of [[-0.05, 0.19], [0.04, 0.17]]) kit.box(fig, paper, 0.03, 0.03, 0.016, x, y, 0)
  const arm = kit.live(fig, 0.08, 0.255, 0); line([[0, 0], [0.05, -0.05], [0.09, 0.0]], 0.012, arm); kit.ball(arm, paper, 0.016, 0.09, 0.005, 0, 0.016, 0.008); const hat = kit.live(fig, 0, 0.392, 0); kit.cut(hat, BLACK, [[-0.085, 0], [0.085, 0], [0.085, 0.012], [0.05, 0.014], [0.045, 0.07], [0.01, 0.06], [-0.015, 0.078], [-0.05, 0.066], [-0.052, 0.014], [-0.085, 0.012]], 0.013)
  const page = kit.live(g, 0.0, 0.62, 0.1); kit.sign(page, '195: Kolingen ✓', 0.16, 0, 0, 0, { bg: '#fffaf0', ink: '#1f1d24' }); const ticks = [0, 1, 2, 3].map((i) => { const o = kit.live(g, i < 3 ? SPOT[i] : X, i === 2 ? 0.36 : 0.46, Z); kit.cut(o, '#4f9a5a', [[-0.05, 0.01], [-0.015, -0.03], [0.055, 0.05], [0.04, 0.065], [-0.015, 0.0], [-0.035, 0.025]], 0.014); return o }), STOP = [1, 2.3, 3.6, 5]
  secret('kolingen', g, {
    seconds: 14,
    cues: [...STOP.slice(0, 3).map((t) => cue(t + 0.5, () => sound.hiss({ from: 2600, to: 1900, dur: 0.18, vol: 0.06 }))), ...STOP.slice(0, 3).map((t) => cue(t + 0.75, () => sound.note(72, { voice: 'wood', dur: 0.08, vol: 0.14 }))), cue(5.6, () => sound.glide(400, 640, { dur: 0.3, vol: 0.06 })), cue(6.9, () => sound.hiss({ from: 800, to: 2400, dur: 1, vol: 0.06 })), cue(8.4, () => sound.tune('60:.5 65:.5 64:1', { bpm: 150, voice: 'wood', vol: 0.13 })), cue(10, () => { sound.note(79, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.tune('67:.5 72:1', { bpm: 170, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, X, 0.5, Z), { n: 14, colors: ['#1f1d24', '#fffaf0', '#d9402f'], up: 0.4 }) })],
    play(t) {
      const live = t > 0.02 && t < 13.95, there = [-0.62, ...SPOT.map((x) => x + 0.02), X + 0.3]; let x = there[1] - 0.1; for (let i = 1; i < 4; i++) x = lerp(x, there[i + 1], ramp(t, STOP[i] - 0.5, STOP[i])); x = lerp(x, -0.52 - 0.08, ramp(t, 12.9, 13.9)); man.seen(1); man.at(x, 0, Z + 0.22, lerp(Math.PI - 0.2, -1.1 + Math.PI, ramp(t, 5, 5.4) * (1 - ramp(t, 13, 13.6)))); const write = STOP.some((s, i) => (i < 3 ? t > s + 0.2 && t < s + 0.75 : t > 9.2 && t < 10)) ? 1 : 0; man.arms(1.4, 1.35 + 0.15 * write * Math.sin(t * 30) + 0.9 * hold(t, 5.9, 6.2, 8, 8.4)); man.d.position.y = live && ((t > 1.8 && t < 2.3) || (t > 3.1 && t < 3.6) || (t > 4.5 && t < 5)) ? 0.02 * Math.abs(Math.sin(t * 12)) : 0
      folk.forEach((f, i) => { f.seen(1); f.at(SPOT[i], 0.04 * hop(t, STOP[i] + 0.3, STOP[i] + 0.6), Z, 0.1); f.arms(0.2, 0.2 + 2.5 * hold(t, STOP[i], STOP[i] + 0.2, STOP[i] + 0.7, STOP[i] + 1)) }); ticks.forEach((o, i) => show(o, pop(part(t, i < 3 ? STOP[i] + 0.75 : 10, i < 3 ? STOP[i] + 1.05 : 10.3)) * (1 - ramp(t, 12.5, 12.9))))
      // First one sees that he has no side. Then the wind does.
      k.rotation.y = live ? lerp(0.1, 0.1 + TAU, ramp(t, 5.6, 7.6)) : 0.1; fig.rotation.x = -0.9 * hold(t, 7.5, 7.9, 8.2, 8.6) * Math.abs(Math.sin(t * 7)) * 0.5 - 0.08 * boing(t, 8.6); fig.position.y = 0.05 * hop(t, 7.6, 8.3); const greet = hold(t, 8.5, 8.9, 11.6, 12.2); hat.position.y = 0.392 + 0.1 * greet; hat.position.x = 0.05 * greet; hat.rotation.z = -0.35 * greet; arm.rotation.z = 1.15 * greet; fig.rotation.z = -0.12 * greet; show(page, pop(part(t, 9.9, 10.4)) * (1 - ramp(t, 12.5, 12.9)))
    },
    idle(t) { k.rotation.y = 0.1 + 0.12 * Math.sin(t * 1.3); fig.rotation.x = 0.06 * Math.sin(t * 2.1) },
    focus: 0.085, look: [-0.05, 0.3, 0.15], walk: [[0, 22, 34]], photo: 10.9,
  })
}

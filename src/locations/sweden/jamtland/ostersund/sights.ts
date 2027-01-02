// The big things of Östersund, and what they do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import { cap, skier } from '@/locations/norway/telemark/cast'
import { kicksled } from '../../norrbotten/kiruna/models'
import { doll, face, limb, show } from '../../shared'
import { bear, moose } from '../models'
import { CHURCH, ICE, STADIUM, YARD, level, skate } from './land'
import { local, skater, woven } from './models'
import { V, actor, stay, stroll, type Cue, type Stage } from './stage'

export function sights(world: Stage) { church(world); weave(world); stadium(world); lake(world) }

// ---------- under the altar ----------
function church(world: Stage) {
  const { kit, root, sound, sparks, act, church: g, tower } = world, y = level(CHURCH), set = kit.live(root, CHURCH[0], y, CHURCH[1]), X = 0.5, HIGH = 1.75, aim = kit.live(root, CHURCH[0] + 0.35, y + 0.42, CHURCH[1] + 0.1)
  // The floor, and what is under it.
  const floor = kit.live(set); kit.box(floor, '#a89c8a', 1.3, 0.012, 0.44, 0, 0.004, 0); kit.box(floor, '#6b5140', 0.5, 0.014, 0.4, X, 0.006, 0); for (let i = 0; i < 9; i++) kit.box(floor, '#8f8474', 0.008, 0.016, 0.44, -0.6 + i * 0.1, 0.004, 0)
  const dig = kit.live(set, X, 0.02, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.09 + 0.1 * dice(i, 1), b = kit.rod(dig, '#f4ecd8', [Math.cos(a) * r, 0.008, Math.sin(a) * r * 0.9], [Math.cos(a) * r + 0.05 * Math.cos(i), 0.012, Math.sin(a) * r * 0.9 + 0.05 * Math.sin(i)], 0.007); b.castShadow = false } for (const [x, z] of [[-0.15, 0.1], [0.14, 0.12], [0.12, -0.12], [-0.12, -0.13]]) { kit.ball(dig, '#fbf5e6', 0.03, x, 0.022, z, 0.022, 0.024); kit.ball(dig, '#fbf5e6', 0.018, x + 0.03, 0.016, z, 0.013, 0.015) }
  const stump = kit.live(set, X, 0.02, 0); kit.disk(stump, '#efe9dc', 0.05, 0.07, 0, 0, 0, 0.042, 9); kit.disk(stump, '#d9b98a', 0.038, 0.006, 0, 0.07, 0, 0.038, 9); for (let i = 0; i < 6; i++) { const a = i * 1.05; kit.rod(stump, '#c9bda8', [Math.cos(a) * 0.03, 0.02, Math.sin(a) * 0.03], [Math.cos(a) * 0.13, 0.004, Math.sin(a) * 0.13], 0.011) }
  const diggers = [0, 1].map((i) => { const a = actor(kit, set, i, doll(kit, set, ['#e8863a', '#2f6fae'][i], { hat: '#f2d21f', trousers: '#4a4238', hair: ['#c9a05a', '#5a3a2a'][i] }), ['#e8863a', '#2f6fae'][i]); kit.rod(a.arm, '#8a5a3a', [0.02, -0.18, 0], [0.02, -0.25, 0.02], 0.012); kit.box(a.arm, '#f4ecd8', 0.05, 0.05, 0.02, 0.02, -0.3, 0.02); return a })
  const jaw = kit.live(diggers[1].other, -0.02, -0.21, 0.02); kit.ball(jaw, '#fbf5e6', 0.055, 0, 0, 0, 0.035, 0.04); kit.box(jaw, '#fbf5e6', 0.03, 0.02, 0.1, 0, -0.01, 0.05)
  // A thousand years ago.
  const meadow = kit.live(set, X - 0.1, 0, 0); kit.disk(meadow, '#86b257', 1.12, 0.03, 0, 0, 0, 1.08, 26); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.35 + 0.7 * dice(i, 4); kit.ball(meadow, ['#f7d84a', '#ffffff', '#8f7fd0'][i % 3], 0.018, Math.cos(a) * r, 0.04, Math.sin(a) * r) }
  const birch = kit.live(set, X, 0.085, 0), crown = kit.live(birch, 0, 0.45, 0); kit.disk(birch, '#f4f1e8', 0.045, 0.62, 0, 0, 0, 0.026, 8); for (const h of [0.1, 0.24, 0.37]) kit.box(birch, '#3a3532', 0.05, 0.014, 0.05, 0.012, h, 0.012); for (const [x, h, z, r] of [[0, 0.26, 0, 0.26], [0.19, 0.06, 0.05, 0.18], [-0.18, 0.1, -0.04, 0.19], [0.03, 0.05, 0.17, 0.17], [-0.03, 0.12, -0.17, 0.17], [0.02, 0.5, 0, 0.17]]) kit.ball(crown, x > 0.1 ? '#7fb04f' : '#8fbf5a', r, x, h, z, r * 1.15)
  const beast = (i: number) => { if (i < 7) return i % 2 ? moose(kit, set, 0.5, i % 4 === 1) : bear(kit, set, 0.62); const p = kit.live(set); kit.ball(p, '#e8a898', 0.075, 0, 0.075, 0, 0.05, 0.05); kit.ball(p, '#e8a898', 0.035, 0.07, 0.09, 0); kit.ball(p, '#d98a7c', 0.016, 0.105, 0.088, 0); for (const [x, z] of [[-0.04, 0.025], [-0.04, -0.025], [0.04, 0.025], [0.04, -0.025]]) kit.rod(p, '#d98a7c', [x, 0, z], [x, 0.06, z], 0.011); return Object.assign(p, { head: kit.live(p) }) }
  const guests = Array.from({ length: 9 }, (_, i) => ({ o: beast(i), a: i < 7 ? 0.75 + (i / 6) * 4.4 : i === 7 ? 1.25 : 2.2, r: i < 7 ? 0.62 + 0.05 * (i % 2) : 0.42 }))
  const feller = actor(kit, set, 3, doll(kit, set, '#8a6f52', { hair: '#b0652f', trousers: '#5b5348' }), '#8a6f52'); kit.ball(feller.d, '#b0652f', 0.07, 0, 0.385, 0.05, 0.06, 0.04); kit.rod(feller.arm, '#a57a4a', [0.02, -0.14, 0], [0.02, -0.24, 0.24], 0.013); kit.box(feller.arm, '#9aa3ad', 0.02, 0.1, 0.06, 0.02, -0.33, 0.22)
  const late = bear(kit, set, 0.62), priest = doll(kit, set, '#23212a', { skirt: '#23212a', hair: '#c9c5bd' }); kit.box(priest, '#ffffff', 0.05, 0.05, 0.02, 0, 0.3, 0.085)
  const hits = [11.3, 12, 12.7], RING = 0.5
  act('church', g, {
    seconds: 21,
    cues: [[0.4, () => sound.glide(120, 420, { dur: 1.7, vol: 0.09 })], ...[2.6, 3, 3.4, 3.8].map((t): Cue => [t, () => sound.hiss({ from: 3200, to: 2400, dur: 0.18, vol: 0.05 })]), [4.3, () => sound.tune('76:.5 79:.5 83:1', { bpm: 170, vol: 0.09 })], [5.6, () => sound.tune('48:1 55:1 60:1 64:1 67:2', { bpm: 170, voice: 'wood', vol: 0.12 })], ...[7.6, 8.5, 9.4].map((t, i): Cue => [t, () => sound.note(41 - i * 3, { voice: 'organ', dur: 0.5, vol: 0.13 })]), [9.9, () => sound.tune('86:.2 88:.2', { bpm: 150, vol: 0.05 })],
      ...hits.map((t): Cue => [t, () => { sound.note(47, { voice: 'wood', dur: 0.12, vol: 0.22 }); sparks.burst(V(CHURCH[0] + X, y + 0.2, CHURCH[1] + 0.05), { n: 7, colors: ['#f4e6c8', '#e2c08a'], up: 0.7, speed: 0.6 }) }]), [13.5, () => { sound.hiss({ from: 900, to: 200, dur: 0.6, vol: 0.14 }); sound.note(33, { voice: 'wood', dur: 0.4, vol: 0.2 }) }], [14.4, () => sound.glide(420, 110, { dur: 1.6, vol: 0.08 })], [16.1, () => { sound.note(31, { voice: 'organ', dur: 0.6, vol: 0.17 }); sparks.burst(V(CHURCH[0], y + 0.05, CHURCH[1] + 0.35), { n: 22, colors: ['#ffffff', '#e4edf5'], up: 0.5, speed: 0.9 }) }], ...[16.5, 17.5, 18.5].map((t): Cue => [t, () => { sound.note(55, { dur: 1.6, vol: 0.13 }); sound.note(62, { dur: 1.4, vol: 0.08, delay: 0.5 }) }]), [18.2, () => sound.glide(300, 420, { dur: 0.25, vol: 0.05 })], [19.5, () => sound.note(40, { voice: 'wood', dur: 0.15, vol: 0.17 })]],
    play(t) {
      set.visible = t > 0
      const up = hold(t, 0.4, 2.2, 14.4, 16.1), past = hold(t, 5.4, 6.6, 14.6, 15.4)
      g.position.y = y + HIGH * up + 0.015 * Math.sin(t * 2.4) * up; g.rotation.z = 0.012 * Math.sin(t * 1.7) * up
      show(meadow, past); show(dig, hold(t, 0.4, 0.6, 5.3, 5.8)); stump.visible = t < 16.2
      diggers.forEach(({ d, arm, other }, i) => { const s = i ? 1 : -1; show(d, hold(t, 0.5, 1, 5.2, 5.7), 0.58); d.position.set(X + s * 0.32, 0.01, 0.13 - 0.2 * i); face(d, -s, i ? 0.25 : -0.3); d.rotation.order = 'YXZ'; d.rotation.x = 0.5 - 0.4 * (i ? ramp(t, 4, 4.4) : 0.4 * ramp(t, 4.2, 4.5)); arm.rotation.x = -1.1 + 0.22 * Math.sin(t * 13 + i) * (1 - ramp(t, 3.9, 4.1)); other.rotation.x = i ? -0.6 - 1.7 * ramp(t, 3.9, 4.4) : -0.5 }); jaw.visible = t > 3.9
      // Up it grows again, and they come and stand around it.
      const grown = pop(part(t, 6, 7.6)); show(birch, t < 6 ? 0 : grown * (1 - ramp(t, 14.2, 14.7))); crown.scale.setScalar(Math.max(0.01, ramp(t, 6.5, 8))); birch.rotation.set(0, 0, 1.5 * part(t, 12.8, 13.5) ** 2 + 0.05 * boing(t, 13.5, 22, 5) + hits.reduce((s, h) => s + 0.05 * boing(t, h, 26, 7), 0)); crown.rotation.z = 0.03 * Math.sin(t * 1.6)
      guests.forEach(({ o, a, r }, i) => {
        const come = smooth(part(t, 6.6 + i * 0.09, 8.9 + i * 0.09)), flee = part(t, 11.35 + (i % 4) * 0.12, 12.9 + (i % 4) * 0.12), far = r + (1 - come) * 0.75 + flee * 0.85, moving = (come > 0 && come < 1) || (flee > 0 && flee < 1), x = X - 0.06 + Math.cos(a) * far, z = Math.sin(a) * far * 0.95
        show(o, ramp(t, 6.6 + i * 0.09, 7.1 + i * 0.09) * (1 - ramp(flee, 0.75, 1)), i === 7 || i === 8 ? 1 : i % 2 ? 0.5 : 0.62); o.position.set(x, 0.03 + (moving ? 0.02 * Math.abs(Math.sin(t * (flee ? 16 : 8) + i)) : 0) + (i > 6 ? 0.07 * hop(t, 9.8 + i * 0.1 - 0.7, 10.15 + i * 0.1 - 0.7) : 0), z)
        const inward = Math.atan2(z, -(x - X)), turn = ramp(t, 11.3 + (i % 4) * 0.12, 11.65 + (i % 4) * 0.12); o.rotation.y = inward + Math.PI * turn; o.head.rotation.z = 0.4 * hold(t, 9.2 + i * 0.05, 9.7, 11, 11.3)
      })
      show(feller.d, hold(t, 9.4, 9.8, 15.2, 15.6), 0.62); stroll(feller.d, t, [[9.4, X + 0.55, 1.05], [10.8, X + 0.06, 0.24], [13.9, X + 0.06, 0.24], [15.5, X + 0.5, 1.1]], 0.025, [X, 0]); { let s = -0.5; for (const h of hits) s += -1.6 * hold(t, h - 0.45, h - 0.12, h - 0.1, h); feller.arm.rotation.x = s; feller.other.rotation.x = -0.4 }
      // The last guest has not heard.
      const slow = [[16.2, -1.0, 1.0], [18, -0.5, 0.48], [19.7, -0.5, 0.48], [20.8, -1.05, 0.95]] as [number, number, number][]; show(late, stay(t, 16.2, 20.9), 0.62); stroll(late, t, slow, 0.02, [-0.5, 0], -Math.PI / 2); late.head.rotation.z = 0.35 * hold(t, 18.3, 18.6, 19.3, 19.6)
      g.door.rotation.y = -1.7 * hold(t, 18.1, 18.4, 19.25, 19.5); show(priest, hold(t, 18.1, 18.2, 19.35, 19.45), 0.36); priest.position.set(-0.5, 0.01, 0.1 + 0.07 * hold(t, 18.3, 18.6, 19, 19.3)); priest.rotation.y = 0
      const ring = hold(t, 16.4, 16.8, 19.2, 20.2); tower.bells.forEach((b, i) => { b.rotation.x = 0.7 * Math.sin((t - 16.5) * TAU * RING + i * 0.5) * ring })
    },
    focus: 0.135, look: aim, photo: 9.7,
  })
}

// ---------- the bundle in the shed ----------
function weave(world: Stage) {
  const { kit, root, sound, sparks, act } = world, y = level(YARD), g = kit.live(root, YARD[0], y, YARD[1]), set = kit.live(g), LINE = 0.66, Z = -0.2, W = 1.24, H = 0.4
  // The tub and the clothes line always stand here.
  const tub = kit.group(g, -0.12, 0, 0.27); kit.lathe(tub, '#aab4bd', [[0.15, 0], [0.19, 0.15], [0.2, 0.155], [0.185, 0.15], [0.145, 0.02]], 0, 0, 0, 18).scale.x = 1.35; for (const s of [-1, 1]) { kit.rod(g, '#8a6a4c', [s * 0.72, -0.03, Z], [s * 0.72, LINE + 0.04, Z], 0.018); kit.rod(g, '#8a6a4c', [s * 0.72, LINE, Z - 0.05], [s * 0.72, LINE, Z + 0.05], 0.011) } kit.rod(g, '#d9d0bc', [-0.72, LINE, Z], [0.72, LINE, Z], 0.006)
  const suds = kit.live(tub, 0, 0.12, 0); const water = kit.disk(suds, '#cfe6ee', 0.175, 0.008, 0, 0, 0, 0.175, 18); water.scale.x = 1.35; const mud = kit.live(tub, 0, 0.13, 0); kit.disk(mud, '#8a7358', 0.172, 0.008, 0, 0, 0, 0.172, 18).scale.x = 1.35
  const foam = Array.from({ length: 12 }, (_, i) => { const b = kit.live(set); kit.ball(b, i % 3 ? '#ffffff' : '#e4f2f8', 0.032 + 0.02 * dice(i, 1)); return b })
  // The weave, with a hole in it. The animals of the upper row have to stop there.
  const cloth = kit.live(set), LINEN = '#efe3c6', HX = 0.02, HW = 0.22, HY = 0.21, HH = 0.17
  for (const [x, h, w, d] of [[0, 0, W, HY], [0, HY + HH, W, H - HY - HH], [(-W / 2 + HX - HW / 2) / 2, HY, W / 2 + HX - HW / 2, HH], [(W / 2 + HX + HW / 2) / 2, HY, W / 2 - HX - HW / 2, HH]]) kit.box(cloth, LINEN, w, d, 0.012, x, h, 0); for (const [h, c] of [[0.004, '#b8402f'], [0.185, '#3f5f9a'], [H - 0.018, '#b8402f']] as const) for (let i = 0; i < 31; i++) { const x = -W / 2 + 0.02 + i * 0.04; if (!(h > HY && h < HY + HH && Math.abs(x - HX) < HW / 2)) kit.box(cloth, i % 2 ? c : '#d9a03a', 0.03, 0.013, 0.016, x, h, 0) } for (let i = 0; i < 9; i++) kit.box(cloth, '#8a6a4c', 0.012, 0.04, 0.03, -0.56 + i * 0.14, H - 0.01, 0)
  const grime = kit.live(cloth, 0, 0, 0.009); kit.box(grime, '#7d6c56', W + 0.01, H, 0.03)
  const herd = Array.from({ length: 15 }, (_, i) => { const up = i % 2, a = woven(kit, cloth, i % 5 === 4 ? 2 : i % 3 === 1 ? 1 : 0, ['#b8402f', '#2f5490', '#a8322a', '#3f6fa8', '#c98a2e'][i % 5], i % 5 === 1 ? '#d9a03a' : '#e0b050'); a.position.z = 0.012; return { a, up, n: Math.floor(i / 2) } })
  const scrap = kit.live(set); kit.box(scrap, LINEN, HW, HH, 0.014, 0, 0, 0); for (let i = 0; i < 5; i++) kit.box(scrap, i % 2 ? '#3f5f9a' : '#d9a03a', 0.032, 0.012, 0.017, -0.088 + i * 0.044, 0.004, 0); woven(kit, scrap, 0, '#a8322a', '#e0b050').position.set(0.01, 0.022, 0.012)
  // Paul Jonze on his bicycle.
  const artist = kit.live(set), wheels = [-0.13, 0.13].map((x) => { const w = kit.live(artist, x, 0.09, 0); kit.ring(w, '#2b2730', 0.082, 0.008); for (let i = 0; i < 3; i++) { const s = kit.box(w, '#8a93a0', 0.15, 0.005, 0.005); s.rotation.z = i * 1.05; s.position.set(-0, 0, 0) } return w }); for (const [a, b] of [[[-0.13, 0.09], [-0.04, 0.2]], [[-0.04, 0.2], [0.1, 0.2]], [[0.1, 0.24], [0.13, 0.09]], [[-0.13, 0.09], [0, 0.09]], [[0, 0.09], [-0.05, 0.23]], [[0, 0.09], [0.1, 0.2]]]) kit.rod(artist, '#23303f', [a[0], a[1], 0], [b[0], b[1], 0], 0.009); kit.rod(artist, '#23303f', [0.09, 0.245, -0.06], [0.09, 0.245, 0.06], 0.008); kit.box(artist, '#5a3a2a', 0.08, 0.02, 0.05, -0.05, 0.23, 0)
  const rider = doll(kit, artist, '#8a6a42', { hat: '#d9c7a0', trousers: '#4a4238', hair: '#5a3a2a' }), grip = [-1, 1].map((s) => limb(kit, rider, '#8a6a42', s)); rider.scale.setScalar(0.48); rider.rotation.y = Math.PI / 2; const bundle = kit.live(set); kit.ball(bundle, '#7d6c56', 0.08, 0, 0, 0, 0.055, 0.06); kit.ball(bundle, '#6b5b48', 0.05, 0.03, 0.03, 0.01, 0.04); kit.ring(bundle, '#c9b48a', 0.06, 0.007).rotation.y = Math.PI / 2
  const lady = actor(kit, set, 0, doll(kit, set, '#f4f1ea', { skirt: '#2f5490', hat: '#8f2f3a', hair: '#8a5a34' }), '#f4f1ea'); kit.box(lady.d, '#ffffff', 0.12, 0.15, 0.02, 0, 0.05, 0.12)
  const girl = actor(kit, set, 2, doll(kit, set, '#c8453a', { skirt: '#c8453a', hair: '#e2c069', hat: '#f4f1ea' }), '#c8453a'), dolly = kit.live(set); kit.ball(dolly, '#f0c09a', 0.032, 0, 0.1, 0); kit.ball(dolly, '#6d4630', 0.034, 0, 0.112, -0.008, 0.028); kit.lathe(dolly, '#7a9cc0', [[0.035, 0], [0.022, 0.07], [0, 0.08]], 0, 0, 0, 8); const wrap = kit.live(dolly); kit.disk(wrap, '#d8402f', 0.044, 0.065, 0, 0.005, 0, 0.034, 10); kit.ring(wrap, '#f4f1ea', 0.036, 0.009, 0, 0.07, 0).rotation.x = Math.PI / 2
  const TUNE = '62:.5 65:.5 69:.5 65:.5 67:.5 64:.5 60:.5 64:.5', HOLE = V(HX, LINE - H - 0.01 + HY, Z)
  act('weave', g, {
    seconds: 19,
    cues: [[0.5, () => sound.tune('88:.3 88:.6', { bpm: 200, vol: 0.08 })], [2.95, () => { sound.hiss({ from: 900, to: 300, dur: 0.4, vol: 0.15 }); sparks.burst(V(YARD[0] - 0.12, y + 0.2, YARD[1] + 0.27), { n: 14, colors: ['#cfe6ee', '#ffffff', '#8a7358'], up: 1, speed: 0.8 }) }], ...Array.from({ length: 6 }, (_, i): Cue => [3.5 + i * 0.42, () => sound.hiss({ from: i % 2 ? 1500 : 1100, to: i % 2 ? 1000 : 1500, dur: 0.3, vol: 0.09 })]), [6.2, () => sound.glide(200, 620, { dur: 0.9, vol: 0.08 })], ...[8, 10.2, 13.2, 15.4].map((t, i): Cue => [t, () => sound.tune(TUNE, { bpm: i > 1 ? 230 : 200, voice: 'wood', vol: 0.12 })]), [10, () => sound.tune('55:.4 54:.4 53:1', { bpm: 160, voice: 'brass', vol: 0.06 })], [12.95, () => sound.tune('72:.3 79:.3 84:.8', { bpm: 200, voice: 'glass', vol: 0.12 })], [14.6, () => sound.tune('76:.3 81:.6', { bpm: 170, vol: 0.09 })]],
    play(t) {
      set.visible = t > 0; const gone = 1 - ramp(t, 18.2, 18.8)
      // He comes with something on the back of his bicycle.
      const x = lerp(1.0, 0.4, ramp(t, 0.3, 2.2)); show(artist, stay(t, 0.05, 18.9)); artist.position.set(x, 0.01, 0.42); artist.rotation.y = Math.PI; wheels.forEach((w) => (w.rotation.z = -(1 - x) / 0.09)); rider.position.set(-0.05, 0.15 - 0.05 * ramp(t, 2.2, 2.5), 0.0); grip.forEach((a) => (a.rotation.x = -1.15 + (a === grip[0] ? -1.4 * hold(t, 13.3, 13.6, 14.6, 15) : 0)))
      { const k = part(t, 2.35, 2.95), from = V(x + 0.14, 0.24, 0.42); show(bundle, hold(t, 0.05, 0.4, 3, 3.1)); bundle.position.set(lerp(from.x, -0.12, k), lerp(from.y, 0.13, k) + 0.3 * hop(t, 2.35, 2.95), lerp(from.z, 0.27, k)); bundle.rotation.z = k * 5 }
      show(lady.d, stay(t, 0.05, 18.9), 0.54); const work = hold(t, 3.1, 3.4, 5.9, 6.2); lady.d.position.set(-0.12, 0.01, 0.045); lady.d.rotation.set(0.42 * work, 0, 0); { const back = ramp(t, 6.2, 6.8); lady.d.position.set(lerp(-0.12, -0.46, back), 0.01, lerp(0.02, 0.2, back)); lady.d.rotation.y = lerp(0, 2.3, back) - 1.7 * hold(t, 11, 11.5, 18, 18.6) } for (const [i, a] of [lady.arm, lady.other].entries()) a.rotation.x = -0.9 * hold(t, 2.9, 3.2, 6.1, 6.5) - 0.35 * Math.sin(t * 15 + i * Math.PI) * work - 1.3 * hold(t, 13.9, 14.3, 15, 15.4) * (i ? 0 : 1)
      show(suds, ramp(t, 0, 0.2)); show(mud, hold(t, 3.4, 5, 17.6, 18.2)); foam.forEach((b, i) => { const k = part((t - 3.2 - i * 0.24) % 3.2, 0, 1.6), on = t > 3.2 + i * 0.24 && t < 7.4; show(b, on ? Math.sin(k * Math.PI) : 0); b.position.set(-0.12 + 0.2 * Math.sin(i * 2.3), 0.14 + 0.42 * k, 0.27 + 0.1 * Math.cos(i * 1.9)) })
      // Out of the tub, up on the line, and the brown runs off.
      const out = ramp(t, 6.1, 7.2); show(cloth, out > 0 ? gone : 0); cloth.scale.set(Math.max(0.01, lerp(0.16, 1, out)) * gone || 0.01, Math.max(0.01, lerp(0.3, 1, out)), 1); cloth.position.set(lerp(-0.12, 0, out), lerp(0.1, LINE - H - 0.01, out) + 0.25 * Math.sin(out * Math.PI), lerp(0.27, Z, out)); cloth.rotation.x = 0.02 * Math.sin(t * 2) * out; grime.scale.set(1, Math.max(0.01, 1 - ramp(t, 7.1, 8)), 1); grime.visible = t < 8
      const fixed = t > 12.95, STOP = HX + HW / 2 + 0.09
      herd.forEach(({ a, up, n }) => {
        const L = W + 0.2, speed = 0.3, s0 = n * (L / (up ? 7 : 8)) + 0.1, run = Math.max(0, t - 7.8)
        let px: number, going = true
        if (!up) px = W / 2 + 0.1 - ((s0 + run * speed) % L)
        else { const q = [0.02, 1, 2, 3, 4, 5, 6][n], free = W / 2 + 0.1 - q * 0.2 - run * speed, wait = STOP + n * 0.062, held = Math.max(wait, W / 2 + 0.45 + q * 0.12 - run * speed); void free; if (!fixed) { px = held; going = held > wait } else px = Math.max(-9, Math.max(wait, W / 2 + 0.45 + q * 0.12 - 5.15 * speed) - (t - 12.95 - n * 0.09 > 0 ? (t - 12.95 - n * 0.09) * 0.34 : 0)); if (px < -W / 2 - 0.1) px += Math.ceil((-W / 2 - 0.1 - px) / L) * L }
        const inside = Math.min(px + W / 2 - 0.05, W / 2 - 0.05 - px); show(a, part(inside, -0.02, 0.05) * ramp(t, 7.4, 8)); a.position.set(px, (up ? HY + 0.008 : 0.024) + (going ? 0.012 * Math.abs(Math.sin(t * 13 + n * 1.3)) : 0.004 * Math.abs(Math.sin(t * 6 + n))), 0.012 + n * 0.0015); a.rotation.z = going ? 0.06 * Math.sin(t * 13 + n * 1.3) : 0
      })
      // Somebody has had the missing piece all the time.
      show(girl.d, stay(t, 9.6, 18.9), 0.42); stroll(girl.d, t, [[9.6, -0.95, 0.75], [11.4, -0.42, 0.42], [18.9, -0.42, 0.42]], 0.01 + 0.06 * (hop(t, 14.9, 15.25) + hop(t, 15.3, 15.6)), [0.1, -0.2]); girl.arm.rotation.x = -1.25; girl.other.rotation.x = -1.25
      { const a = girl.d.rotation.y; show(dolly, stay(t, 9.6, 18.9)); dolly.position.set(girl.d.position.x + Math.sin(a) * 0.1, girl.d.position.y + 0.085, girl.d.position.z + Math.cos(a) * 0.1); dolly.rotation.y = a; show(wrap, pop(part(t, 14.5, 14.9))) }
      { const k = ramp(t, 12, 12.95), a = dolly.position; show(scrap, stay(t, 9.6, 30) * gone); scrap.position.set(lerp(a.x + 0.02, HOLE.x, k), lerp(a.y, HOLE.y, k) + 0.3 * Math.sin(k * Math.PI), lerp(a.z + 0.045, HOLE.z, k)); const s = lerp(0.36, 1, k) * Math.min(1, gone * ramp(t, 9.6, 10) + 0.001); scrap.scale.set(s, s, 1); scrap.rotation.set(0, lerp(girl.d.rotation.y, 0, k), 0) }
    },
    focus: 0.125, look: [0, 0.3, 0.3], walk: [[0, 0, 35]], photo: 15.6,
  })
}

// ---------- last winter's snow ----------
export const OVAL = { x: -0.45, z: 0, a: 0.8, b: 0.78 }
function stadium(world: Stage) {
  const { kit, root, sound, sparks, act } = world, y = level(STADIUM), g = kit.live(root, STADIUM[0], y, STADIUM[1]), HEAP = V(0.95, 0, 0.12), TX = OVAL.x, TZ = -0.42
  const band = (c: string, a: number, h: number, keep = false) => { const pos: number[] = [], n = 72; for (let i = 0; i < n; i++) { const p = (k: number, s: number) => { const w = Math.PI * 0.5 - (k / n) * TAU; return [OVAL.x + Math.cos(w) * (OVAL.a + s), h, OVAL.z + Math.sin(w) * (OVAL.b + s)] }, q = [p(i, -a), p(i, a), p(i + 1, -a), p(i + 1, a)]; for (const v of [q[0], q[1], q[2], q[2], q[1], q[3]]) pos.push(...v) } const m = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); m.computeVertexNormals(); const o = kit.mesh(keep ? set : g, m, new T.MeshStandardMaterial({ color: c, roughness: 0.8, side: T.DoubleSide })); o.userData.keep = keep; return o }
  const set = kit.live(g); band('#d3e2ee', 0.1, 0.014); for (const s of [-0.05, 0.05]) band('#b4cbdd', 0.01, 0.018).scale.set(1 + s / 0.8, 1, 1 + s / 0.8)
  // The range: mats on one side, five black dots in a row on the other, six times over.
  kit.box(g, '#e9edf0', 0.92, 0.17, 0.05, TX, 0, TZ - 0.03); kit.box(g, '#2f6fae', 0.94, 0.03, 0.07, TX, 0.17, TZ - 0.03)
  const dots = Array.from({ length: 3 }, (_, r) => Array.from({ length: 5 }, (_, i) => { const x = TX + (r - 1) * 0.3 + (i - 2) * 0.043; kit.disk(g, '#1d1f27', 0.017, 0.006, x, 0.1, TZ - 0.003, 0.017, 12).rotation.x = Math.PI / 2; const w = kit.live(g, x, 0.1, TZ + 0.006); kit.disk(w, '#ffffff', 0.018, 0.006, 0, 0, 0, 0.018, 12).rotation.x = Math.PI / 2; return w })); for (let r = 0; r < 3; r++) kit.box(g, '#3f7a5c', 0.12, 0.036, 0.24, TX + (r - 1) * 0.3, 0.002, 0.13)
  // A stand, lights and flags.
  for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? '#8b95a3' : '#a3adb9', 1.1, 0.07 * (i + 1), 0.09, TX, 0, -1.02 - i * 0.09); kit.box(g, '#6b7480', 1.14, 0.02, 0.4, TX, 0.55, -1.2); for (const s of [-1, 1]) kit.rod(g, '#6b7480', [TX + s * 0.55, 0, -1.35], [TX + s * 0.55, 0.56, -1.35], 0.012)
  for (const [x, z] of [[-1.38, 0.75], [1.42, -0.42], [-1.35, -0.8], [0.5, -0.9]]) { kit.rod(g, '#59626f', [x, 0, z], [x, 0.85, z], 0.014); kit.box(g, '#59626f', 0.2, 0.07, 0.03, x, 0.84, z); for (const k of [-0.06, 0, 0.06]) kit.ball(g, kit.glow('#fff6d8', '#f4f6f8', 2), 0.022, x + k, 0.875, z + (z > 0 ? -0.02 : 0.02)); kit.halo(g, '#fff2cc', 1.3, x, 0.86, z, { strength: 0.35 }) }
  ;['#2f6fc0', '#fbcb16', '#ffffff', '#3f9a4c', '#d8402f'].forEach((c, i) => { const x = TX - 0.5 + i * 0.25; kit.rod(g, '#eef1f4', [x, 0, 1.12], [x, 0.36, 1.12], 0.007); kit.box(g, c, 0.1, 0.075, 0.008, x + 0.055, 0.27, 1.12) })
  const crowd = Array.from({ length: 13 }, (_, i) => { const d = local(kit, g, i + 2, 0.34), row = i % 4; d.position.set(TX - 0.5 + ((i * 0.37) % 1) * 1.0, 0.07 * (row + 1), -1.0 - row * 0.09); return d })
  const mound = (c: string, k: number, p: T.Object3D) => kit.lathe(p, c, [[0.46 * k, 0], [0.43 * k, 0.1 * k], [0.33 * k, 0.26 * k], [0.17 * k, 0.4 * k], [0, 0.45 * k]], 0, 0, 0, 11), pile = kit.live(g, HEAP.x, 0, HEAP.z), dust = kit.live(set, HEAP.x, 0, HEAP.z); mound('#fbfdff', 1, pile); mound('#c9995a', 1.05, dust)
  // The machine that does the tucking in.
  const loader = kit.live(g); kit.box(loader, '#f0a92e', 0.24, 0.09, 0.13, 0, 0.06, 0); kit.box(loader, '#33405a', 0.1, 0.09, 0.11, -0.03, 0.15, 0); kit.box(loader, '#f0a92e', 0.11, 0.015, 0.12, -0.03, 0.24, 0); for (const x of [-0.075, 0.075]) for (const s of [-1, 1]) kit.disk(loader, '#22202b', 0.05, 0.035, x, 0.05, s * 0.075 - 0.0175, 0.05, 12).rotation.x = Math.PI / 2; const shovel = kit.live(loader, 0.1, 0.1, 0); for (const s of [-1, 1]) kit.rod(shovel, '#c98a22', [0, 0, s * 0.045], [0.11, 0.0, s * 0.045], 0.011); kit.cut(shovel, '#8b93a0', [[0.1, -0.06], [0.19, -0.07], [0.2, -0.05], [0.12, -0.03], [0.12, 0.04], [0.1, 0.04]], 0.17)
  const summer = kit.live(set, 0, 0, 0), autumn = kit.live(set, 0, 0, 0); for (const [p, c, f, h] of [[summer, '#86b851', ['#ffffff', '#f7d84a'], 0.024], [autumn, '#c3a04e', ['#d9772c', '#e8b63e'], 0.03]] as const) { kit.disk(p, c, 1.55, h, 0.05, 0, 0.02, 1.52, 34); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.95 + 0.5 * dice(i, 3); kit.ball(p, f[i % 2], 0.02, Math.cos(a) * r + 0.05, h + 0.006, Math.sin(a) * r, 0.012) } }
  const fresh = band('#fafdff', 0.115, 0.036, true)
  // Two people who take the summer as it comes.
  const rest = (i: number, x: number, towel: string) => { const p = kit.live(set, x, 0.03, 0.92), d = doll(kit, p, '#f0c09a', { trousers: i ? '#f0c09a' : '#2f6fae', hair: i ? '#c9a05a' : '#5a3a2a', skirt: i ? '#e0679a' : undefined }), arm = limb(kit, d, '#f0c09a', 1); kit.box(p, towel, 0.17, 0.006, 0.36, 0, 0, 0); kit.box(p, '#ffffff', 0.17, 0.008, 0.03, 0, 0, -0.1); d.scale.setScalar(0.5); return { p, d, arm } }, lie = (d: T.Object3D, k: number) => { d.rotation.set(-1.45 * k, 0, 0); d.position.set(0, 0.012 + 0.035 * k, 0.12 * k) }, sun = [rest(0, 0.78, '#e8b63e'), rest(1, 1.06, '#5fb0d8')]; for (const s of [-1, 1]) kit.box(sun[0].d, '#23212a', 0.045, 0.03, 0.01, s * 0.032, 0.43, 0.09)
  const drink = kit.live(sun[1].arm, 0.02, -0.2, 0.02); kit.disk(drink, '#d8402f', 0.026, 0.09, 0, -0.04, 0, 0.026, 9); kit.disk(drink, '#d8402f', 0.012, 0.04, 0, 0.05, 0, 0.01, 8); const flake = kit.live(sun[0].p, 0, 0.09, 0.05); kit.ball(flake, '#ffffff', 0.075, 0, 0, 0, 0.04, 0.1)
  const racers = ['#2f6fc0', '#d8402f', '#3f9a4c'].map((c, i) => { const s = skier(kit, set, c, { trousers: '#23303f' }); cap(kit, s.head, ['#fbcb16', '#ffffff', '#ffffff'][i]); const gun = kit.live(s.body, 0, 0.27, -0.09); kit.rod(gun, '#3a2a22', [0.05, -0.12, 0], [-0.05, 0.14, 0], 0.014); kit.rod(gun, '#23212a', [-0.05, 0.14, 0], [-0.09, 0.24, 0], 0.008); const aimed = kit.live(s.body, 0.03, 0.42, 0.1); kit.rod(aimed, '#3a2a22', [0, 0.05, -0.02], [0, -0.0, 0.1], 0.014); kit.rod(aimed, '#23212a', [0, -0.0, 0.1], [0, -0.0, 0.26], 0.008); const poles = s.arms.map((a) => { const q = kit.live(a, 0, -0.18, 0); kit.rod(q, '#c3ccd6', [0, 0, 0], [0, -0.24, -0.1], 0.006); return q }); return { s, gun, aimed, poles } })
  const SHOTS = [13.1, 13.4, 13.7, 14.0, 14.3], way = (k: number, to = V(0, 0, 0)) => { const w = Math.PI * 0.5 - k * TAU; return to.set(OVAL.x + Math.cos(w) * OVAL.a, 0.04, OVAL.z + Math.sin(w) * OVAL.b) }, a = V(0, 0, 0), b = V(0, 0, 0)
  act('stadium', g, {
    seconds: 19,
    cues: [[0.3, () => sound.glide(70, 95, { dur: 1.6, vol: 0.09 })], ...[0.9, 1.5, 2.1].map((t): Cue => [t, () => { sound.hiss({ from: 1800, to: 700, dur: 0.5, vol: 0.1 }); sparks.burst(V(STADIUM[0] + HEAP.x, y + 0.6, STADIUM[1] + HEAP.z), { n: 14, colors: ['#c9995a', '#dcb27a', '#b5854a'], up: 0.7, speed: 0.7 }) }]), [3, () => sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 190, vol: 0.09 })], [4.4, () => sound.tune('91:.15 93:.15 91:.15', { bpm: 120, vol: 0.035 })], [6.35, () => sound.hiss({ from: 5000, to: 3000, dur: 0.35, vol: 0.09 })], [8, () => sound.tune('74:.5 70:.5 67:1', { bpm: 150, voice: 'wood', vol: 0.11 })], [8.5, () => sound.glide(95, 75, { dur: 3, vol: 0.09 })], [11.4, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 200, voice: 'brass', vol: 0.08 })], ...SHOTS.map((t): Cue => [t, () => { sound.note(88, { voice: 'wood', dur: 0.05, vol: 0.2 }); sound.note(96, { delay: 0.05, dur: 0.12, vol: 0.09 }) }]), [16, () => sound.hiss({ from: 1500, to: 400, dur: 0.4, vol: 0.15 })], [16.5, () => sound.glide(300, 760, { dur: 0.25, vol: 0.09 })]],
    play(t) {
      set.visible = t > 0
      const low = 1 - 0.42 * hold(t, 8.9, 11.2, 17.6, 18.8), tucked = hold(t, 0.7, 2.3, 8.3, 9.1); pile.scale.set(1, low, 1); show(dust, tucked > 0.01 ? 1 : 0); dust.scale.set(lerp(0.75, 1, tucked), Math.max(0.01, tucked), lerp(0.75, 1, tucked))
      show(summer, hold(t, 2.4, 3.4, 8.6, 8.7)); show(autumn, hold(t, 7.7, 8.5, 17.5, 18.5)); summer.scale.y = autumn.scale.y = 1
      // Tucks the heap in, goes away for the summer, and comes back to lay it out.
      const lay = part(t, 9.2, 11.6), away = ramp(t, 2.3, 3.2) * (1 - ramp(t, 7.6, 8.4))
      if (t > 9 && t < 12.3) { const k = Math.min(1.0, lay) * 0.985; way(k, a); way(k + 0.012, b); const out = 1 - ramp(t, 9, 9.3) + ramp(t, 11.7, 12.3); loader.position.set(lerp(a.x, 0.5, out), 0.036, lerp(a.z, 0.72, out)); loader.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x) + 0.0 } else { loader.position.set(0.5 - 0.0 * away, 0.012 + 0.02 * hold(t, 2.4, 3.4, 17.5, 18.5), 0.72 - 0.0 * away); loader.rotation.y = lerp(0.6, 1.0, hold(t, 0.3, 0.6, 2.2, 2.6)) }
      shovel.rotation.z = 0.9 * Math.max(0, Math.sin((t - 0.5) * 5.2)) * hold(t, 0.5, 0.7, 2.2, 2.4) + 0.5 * hold(t, 9, 9.3, 11.5, 11.8)
      fresh.visible = t > 9.2 && t < 18.2; fresh.geometry.setDrawRange(0, Math.floor(lay * 72) * 6); fresh.position.y = -0.04 * ramp(t, 17.5, 18.1)
      // High summer. She knows where to keep a bottle cold.
      sun.forEach(({ p }, i) => show(p, i ? stay(t, 3, 8.4) : stay(t, 3, 18.4)))
      lie(sun[0].d, 1 - 0.75 * hold(t, 16.35, 16.6, 17.8, 18.3)); sun[0].arm.rotation.set(-0.2, 0, 0.3 + 0.1 * Math.sin(t)); show(flake, ramp(t, 16.05, 16.15))
      { const { d, arm } = sun[1], up = hold(t, 4.8, 5.2, 7, 7.4), go = hold(t, 5.2, 5.9, 6.5, 7); lie(d, 1 - up); if (up > 0) { d.position.set(-0.02 * go, 0.012 + 0.035 * (1 - up), 0.12 * (1 - up) - 0.3 * go); d.rotation.y = Math.PI * hold(t, 5, 5.3, 6.45, 6.7) } arm.rotation.x = -1.5 * hold(t, 5.8, 6.1, 6.3, 6.6) - 2.1 * hold(t, 7.3, 7.6, 8.1, 8.3); show(drink, ramp(t, 6.2, 6.3)) }
      racers.forEach(({ s, gun, aimed, poles }, i) => {
        const prone = hold(t, 12.6 + i * 0.08, 12.95 + i * 0.08, 14.45, 14.8), lane = V(TX + (i - 1) * 0.3, 0.035, 0.14), before = 0.62 * smooth(part(t, 11.5 + i * 0.12, 12.5 + i * 0.12)) - 0.13 * 0, after = 0.62 + 1.33 * part(t, 14.9 + i * 0.22, 17.5 + i * 0.22), k = (t < 13.5 ? before : after) + 0.02, into = hold(t, 12.2 + i * 0.08, 12.75 + i * 0.08, 14.6 + i * 0.12, 15.1 + i * 0.22)
        way(k, a); way(k + 0.01, b); s.g.position.lerpVectors(a, lane, into); show(s.g, hold(t, 11.5 + i * 0.12, 11.8 + i * 0.12, 17.3 + i * 0.15, 17.6 + i * 0.15), 0.5)
        const head = Math.atan2(b.x - a.x, b.z - a.z), d = Math.atan2(Math.sin(Math.PI - head), Math.cos(Math.PI - head)); s.g.rotation.y = head + d * into; s.body.rotation.x = 0.35 * (1 - prone) + 1.35 * prone; s.body.position.y = -0.1 * prone; const go = (1 - into) * Math.sin(t * 11 + i); s.arms.forEach((m, j) => { m.rotation.x = lerp(-0.5 + 0.8 * go * (j ? 1 : 1), -2.5, prone) }); s.g.children.forEach((q, j) => { if (q !== s.body && j > 0 && j < 3) q.rotation.y = 0.22 * (j === 1 ? -1 : 1) * (1 - into) }); gun.visible = prone < 0.3; aimed.visible = !gun.visible; poles.forEach((p) => (p.visible = prone < 0.3))
      })
      dots.forEach((row, r) => row.forEach((w, i) => show(w, hold(t, SHOTS[i] + r * 0.05, SHOTS[i] + 0.08 + r * 0.05, 18, 18.4))))
      crowd.forEach((d, i) => { d.position.y = 0.07 * ((i % 4) + 1) + 0.03 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 12.6, 13, 17, 17.5) })
    },
    idle(t) { crowd.forEach((d, i) => { d.rotation.y = 0.5 * Math.sin(t * 0.5 + i * 2) }) },
    focus: 0.135, look: [0.1, 0.2, 0.2], walk: [[0, 0, 46]], photo: 6.35,
  })
}

// ---------- the tailwind ----------
function lake(world: Stage) {
  const { kit, root, sound, act } = world, g = kit.live(root), aim = kit.live(root), S0 = 0.75, S1 = 6.6, S2 = 5.1, a = V(0, 0, 0), b = V(0, 0, 0)
  const hero = skater(kit, g, 3, 0.62), sails = [-1, 1].map((s) => { const w = kit.live(hero.d, s * 0.08, 0.32, 0); const m = new T.Shape(([[0, 0], [0.3, 0.06], [0.24, -0.26], [0.03, -0.22]] as [number, number][]).map(([x, y]) => new T.Vector2(x * s, y))); kit.mesh(w, new T.ExtrudeGeometry(m, { depth: 0.012, bevelEnabled: false }), '#3f7a5c'); return w }), scarf = kit.live(hero.d, 0, 0.36, 0); kit.ring(scarf, '#e8b63e', 0.075, 0.024).rotation.x = Math.PI / 2; const tail = kit.live(scarf, 0.04, 0, -0.03); kit.box(tail, '#e8b63e', 0.05, 0.02, 0.24, 0, 0, -0.12); kit.box(tail, '#d8402f', 0.052, 0.022, 0.03, 0, 0, -0.18)
  const sled = kicksled(kit, g, '#7a4a94', { hat: '#d8402f', hair: '#e9e4da', skirt: '#3a3450' }), granny = sled.children[0]
  const wind = Array.from({ length: 16 }, () => { const w = kit.live(g); kit.box(w, '#ffffff', 0.012, 0.008, 0.42); return w })
  const cup = kit.live(hero.arms[1], 0.02, -0.19, 0.02); kit.disk(cup, '#d8402f', 0.028, 0.055, 0, 0, 0, 0.034, 9)
  const put = (o: T.Object3D, s: number, side: number, back: boolean) => { skate.at(s - 0.06, a); skate.at(s + 0.06, b); const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; o.position.set((a.x + b.x) / 2 - (dz / l) * side, ICE + 0.03, (a.z + b.z) / 2 + (dx / l) * side); return Math.atan2(dx, dz) + (back ? Math.PI : 0) }
  act('ice', g, {
    seconds: 18,
    cues: [[0.6, () => sound.hiss({ from: 500, to: 1300, dur: 1.6, vol: 0.13 })], [1.6, () => sound.tune('60:.5 64:.5 67:.5 72:.5 76:.5 79:.5 84:1', { bpm: 210, voice: 'glass', vol: 0.09 })], [2.8, () => sound.hiss({ from: 900, to: 1700, dur: 1.8, vol: 0.13 })], [3.6, () => sound.tune('79:.5 76:.5 79:.5 84:1.5', { bpm: 220, voice: 'glass', vol: 0.09 })], [5.6, () => sound.hiss({ from: 3500, to: 900, dur: 0.6, vol: 0.13 })], ...[7, 8.4, 9.8, 11.2].map((t): Cue => [t, () => sound.hiss({ from: 1100, to: 420, dur: 1.3, vol: 0.16 })]), [7.5, () => sound.tune('48:1 47:1 45:1 44:2', { bpm: 150, voice: 'brass', vol: 0.07 })], [9.7, () => sound.tune('48:1 47:1 45:1 44:2', { bpm: 130, voice: 'brass', vol: 0.06 })], [12.4, () => sound.tune('76:.3 76:.3', { bpm: 160, vol: 0.1 })], ...Array.from({ length: 6 }, (_, i): Cue => [13.5 + i * 0.6, () => sound.tune(['60:.5 67:.5', '64:.5 67:.5'][i % 2], { bpm: 200, voice: 'wood', vol: 0.12 })])],
    play(t) {
      g.visible = t > 0
      // Out: he only has to open his coat. Back: he does not get far. Then somebody comes who knows this lake.
      const out = part(t, 1.2, 5.9), s = t < 6.2 ? lerp(S0, S1, out * out * (2.2 - 1.2 * out)) : lerp(S1, S2, part(t, 7, 12)) + 0.1 * Math.sin(t * 3.2) * hold(t, 7, 7.5, 11.4, 12), turn = ramp(t, 5.7, 6.7), seated = ramp(t, 12.5, 13.1), home = smooth(part(t, 13.2, 17.3))
      const gran = t < 12.3 ? lerp(S1 + 1.7, S2 + 0.02, smooth(part(t, 9, 12.3))) : lerp(S2 + 0.02, S0 + 0.3, home), kick = Math.sin(t * 6) * ((t > 9 && t < 12.2) || (t > 13.2 && t < 17.2) ? 1 : 0)
      show(sled, hold(t, 9, 9.4, 17.3, 17.8), 0.62); sled.rotation.y = put(sled, gran, 0.13, true); granny.rotation.x = 0.12 + 0.1 * kick
      const way = put(hero.g, s, -0.13, false); show(hero.g, stay(t, 0.05, 17.8)); hero.g.rotation.y = way + Math.PI * turn
      hero.d.rotation.set(-0.16 * hold(t, 1.1, 1.6, 5.5, 6) + 0.62 * hold(t, 6.8, 7.3, 11.9, 12.3), 0, 0.12 * Math.sin(t * 2.6) * hold(t, 1.6, 2.2, 5.4, 5.8)); const open = hold(t, 0.9, 1.3, 5.6, 6.2)
      if (seated > 0) { const c = Math.cos(sled.rotation.y), q = Math.sin(sled.rotation.y); hero.g.position.lerp(a.set(sled.position.x + q * 0.055, ICE + 0.03 + 0.012, sled.position.z + c * 0.055), seated); hero.g.rotation.y = sled.rotation.y; hero.g.position.y += 0.12 * hop(t, 12.5, 13.1) - 0.0 * seated } else hero.g.position.y = ICE + 0.03
      sails.forEach((w, i) => { w.scale.set(Math.max(0.08, open), 1, 1); w.rotation.y = (i ? -1 : 1) * 0.35 * open * (1 + 0.25 * Math.sin(t * 14 + i)) }); hero.arms.forEach((m, i) => { m.rotation.set(lerp(0.6, 0, open) * (1 - seated) - 1.1 * seated + (i ? -0.7 * hold(t, 14.5, 14.9, 15.8, 16.2) : 0) + 0.9 * Math.sin(t * 5 + i * Math.PI) * hold(t, 7, 7.3, 11.6, 12), 0, (i ? 1 : -1) * 1.45 * open) }); show(cup, ramp(t, 13.4, 13.7))
      tail.rotation.set(0.15 * Math.sin(t * 17), out > 0 && t < 6.2 ? Math.PI : 0, 0); tail.rotation.x += 0.1
      wind.forEach((w, i) => { const k = (t * 0.62 + dice(i, 1)) % 1, near = t < 12.5 ? s : gran, d = near - 2.2 + 4.4 * k, on = hold(t, 0.6, 1.2, 12.2, 13); show(w, on * Math.sin(k * Math.PI)); w.rotation.y = put(w, Math.max(0.1, d), -0.55 + 1.1 * dice(i, 2), false); w.position.y = ICE + 0.12 + 0.45 * dice(i, 3) })
      const eye = t < 12.6 ? s : lerp(s, gran, ramp(t, 12.6, 13.4)); skate.at(eye, a); aim.position.set(a.x, ICE + 0.2, a.z)
    },
    focus: 0.135, look: aim, photo: 3.6,
  })
}

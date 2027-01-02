// What you see at once: the tower, the houses in the wind, the bathers, the skaters, the submarine and the shelter.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { flag, show } from '../../../shared'
import { torso } from '../models'
import { V, local, stroll, swing, type Cue, type Stage } from '../stage'
import { G } from './land'
import { sculpture } from './yard'

export const SIZE = 0.3
/** Arms: straight up is PI, forward is half of that, and `wide` is out to the sides. */
export const reach = (arms: T.Object3D[], up: number, wide = 0) => arms.forEach((a, i) => a.rotation.set(-up, 0, (i ? 1 : -1) * wide))
/** A spot in the group, as the sparks want it. */
export const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(V(x, y, z))
/** White water, thrown up at `at` seconds. */
export const splash = ({ sparks, sound }: Stage, g: T.Object3D, at: number, x: number, y: number, z: number, n = 12): Cue => [at, () => { sparks.burst(spot(g, x, y, z), { n, colors: ['#ffffff', '#cfeaf2', '#8fc8da'], up: 0.9, speed: 0.5, gravity: 3, size: 0.03 }); sound.hiss({ from: 1800, to: 500, dur: 0.35, vol: 0.09 }) }]

export function sights(s: Stage) { tower(s); wind(s); bathers(s); skaters(s); submarine(s); shelter(s) }

// ---------- a landing on the tower ----------
function tower(s: Stage) {
  const { kit, root, sound, sparks, act } = s, K = 1.12, TOP = 8 * 0.4 * K + 0.404, g = kit.live(root, -2.92, G, -6.25); sculpture(s, torso(kit, g, K)); kit.disk(g, '#b9b4a8', 0.42, 0.03, 0, -0.012, 0.02, 0.42, 28)
  const heli = kit.live(g), skin = '#d8443a'; kit.ball(heli, skin, 0.15, 0.03, 0, 0, 0.095, 0.095); kit.ball(heli, '#8fb7cc', 0.085, 0.12, 0.02, 0, 0.065, 0.075); kit.rod(heli, skin, [-0.08, 0.03, 0], [-0.38, 0.06, 0], 0.02); kit.box(heli, skin, 0.05, 0.12, 0.012, -0.38, 0.04, 0); kit.rod(heli, '#3a4048', [0.02, 0.08, 0], [0.02, 0.13, 0], 0.012); for (const q of [-1, 1]) { kit.rod(heli, '#3a4048', [-0.1, -0.13, q * 0.08], [0.15, -0.13, q * 0.08], 0.008); for (const x of [-0.04, 0.08]) kit.rod(heli, '#3a4048', [x, -0.07, q * 0.05], [x, -0.13, q * 0.08], 0.006) }
  const rotor = kit.live(heli, 0.02, 0.135, 0); for (const a of [0, 1]) { const b = kit.box(rotor, '#2f343b', 0.72, 0.006, 0.03); b.rotation.y = a * 1.571 }
  const canopy = (c: string, d: string) => { const q = kit.live(g); for (let i = 0; i < 7; i++) { const a = (i / 6 - 0.5) * 1.9, b = kit.box(q, i % 2 ? d : c, 0.082, 0.014, 0.17, Math.sin(a) * 0.26, 0.36 + Math.cos(a) * 0.13, 0); b.rotation.z = -a * 0.8; if (i % 2 === 0) kit.rod(q, '#e9e5da', [Math.sin(a) * 0.26, 0.37 + Math.cos(a) * 0.13, 0], [Math.sin(a) * 0.03, 0.1, 0], 0.0022) } return q }
  const red = canopy('#e0503c', '#fff6e6'), blue = canopy('#2f6fb0', '#f2c230'), man = local(s, g, 4, 0.34, { hair: '#3a2a22', trousers: '#3a4048' }, '#e9a63a'), pack = kit.live(man.g, 0, 0.24, -0.1); kit.box(pack, '#2f6fb0', 0.13, 0.15, 0.07)
  const helmet = kit.ball(man.g, '#f4f1e6', 0.1, 0, 0.465, -0.015, 0.082); void helmet
  const bundle = kit.live(g, -0.12, TOP, 0.06); kit.ball(bundle, '#e0503c', 0.085, 0, 0.018, 0, 0.03, 0.06); kit.ball(bundle, '#fff6e6', 0.05, 0.05, 0.022, 0.02, 0.03, 0.045); kit.ball(bundle, '#e0503c', 0.045, -0.06, 0.02, 0.03, 0.03, 0.04)
  const bike = kit.live(g); for (const x of [-0.085, 0.085]) { const w = kit.ring(bike, '#22242a', 0.04, 0.014, x, 0.05, 0); w.scale.z = 1.3 } kit.box(bike, '#c8402f', 0.13, 0.045, 0.04, 0, 0.065, 0); kit.box(bike, '#22242a', 0.1, 0.02, 0.045, -0.035, 0.11, 0); kit.rod(bike, '#c9ced2', [0.085, 0.05, 0], [0.05, 0.15, 0], 0.008); kit.rod(bike, '#22242a', [0.05, 0.15, -0.05], [0.05, 0.15, 0.05], 0.007)
  const pal = local(s, bike, 7, 0.3, { trousers: '#22242a' }, '#3a4048'); pal.g.position.set(-0.005, 0.045, 0); pal.g.rotation.y = TAU / 4; kit.ball(pal.g, '#c8402f', 0.11, 0, 0.45, -0.01, 0.1)
  const raft = kit.live(g); kit.area(raft, '#4a5058', [[-0.17, -0.075], [0.08, -0.075], [0.19, 0], [0.08, 0.075], [-0.17, 0.075]], { y: -0.01, h: 0.06 }); kit.box(raft, '#22242a', 0.05, 0.09, 0.05, -0.17, 0.03, 0); const wake = kit.live(raft); for (const q of [-1, 1]) kit.rod(wake, '#ffffff', [-0.16, 0.005, 0], [-0.62, 0.005, q * 0.17], 0.014); for (let i = 0; i < 2; i++) { const d = local(s, raft, i ? 7 : 4, 0.3, {}, i ? '#3a4048' : '#e9a63a'); d.g.position.set(-0.07 + i * 0.1, 0.02, 0); d.g.rotation.y = TAU / 4; if (i) kit.ball(d.g, '#c8402f', 0.11, 0, 0.45, -0.01, 0.1); else kit.ball(d.g, '#f4f1e6', 0.1, 0, 0.465, -0.015, 0.082) }
  // The road in front of the tower, and the sea behind the houses, as seen from its foot.
  const aim = kit.live(g), EDGE = 0.26, ROAD: [number, number, number, number][] = [[12.2, 0.1, 0.98, 0], [12.9, -0.45, 1.12, 0], [14.4, -2.5, 2.05, 0]], away = (t: number) => { let i = 0; while (i < ROAD.length - 2 && t > ROAD[i + 1][0]) i++; const [a, x0, z0] = ROAD[i], [b, x1, z1] = ROAD[i + 1], k = part(t, a, b); return [lerp(x0, x1, k), lerp(z0, z1, k), Math.atan2(z0 - z1, x1 - x0)] }
  act('torso', g, {
    seconds: 18, cues: [[0.3, () => sound.hiss({ from: 300, to: 500, dur: 3.4, vol: 0.1 })], ...Array.from({ length: 14 }, (_, i): Cue => [0.4 + i * 0.22, () => sound.note(36, { voice: 'wood', dur: 0.06, vol: 0.12 })]), [3.0, () => sound.glide(700, 300, { dur: 0.8, vol: 0.05 })], [3.7, () => { sound.hiss({ from: 500, to: 1500, dur: 0.3, vol: 0.12 }); sound.note(60, { voice: 'brass', dur: 0.3, vol: 0.1 }) }], [6.1, () => { sound.tune('67:.5 72:1', { bpm: 190, voice: 'bell', vol: 0.12 }); sparks.burst(spot(g, 0, TOP + 0.05, 0.1), { n: 12, colors: ['#ffffff', '#f2c230'], up: 0.5, size: 0.03 }) }], [8.5, () => sound.glide(900, 260, { dur: 1, vol: 0.06 })], [9.3, () => { sound.hiss({ from: 500, to: 1600, dur: 0.3, vol: 0.12 }); sound.note(65, { voice: 'brass', dur: 0.3, vol: 0.1 }) }], [11.7, () => sound.note(48, { voice: 'wood', dur: 0.15, vol: 0.2 })], [12.3, () => sound.glide(70, 190, { dur: 1.9, vol: 0.13, type: 'sawtooth' })], [14.7, () => sound.glide(110, 170, { dur: 2.4, vol: 0.09, type: 'sawtooth' })], [16.2, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 200, voice: 'glass', vol: 0.12 })]],
    play(t) {
      const on = t > 0
      heli.visible = on && t < 7; const k = ramp(t, 0, 2.6), off = ramp(t, 3.6, 7); heli.position.set(lerp(3.2, 0.15, k) - 4.2 * off, TOP + 1.35 + 0.5 * (1 - k) + 1.1 * off + 0.02 * Math.sin(t * 7), lerp(-1.2, 0.15, k) - 1.6 * off); heli.rotation.set(0, Math.PI + 0.3 - 0.35 * off, 0.16 * (1 - k) + 0.2 * off); rotor.rotation.y = t * 41
      // First jump: out of the door, a red wing opens, and down on a roof that is not much bigger.
      const fall = part(t, 2.9, 3.7), glide = ramp(t, 3.7, 6.1), jump = part(t, 8.3, 9.3), down = part(t, 9.3, 11.7), y1 = TOP + 1.2, sway = Math.sin(t * 2.2) * 0.12
      man.g.visible = on && t > 2.6 && t < 12.2
      let x = 0.15, y = y1, z = 0.15, turn = 0
      if (t < 6.1) { y = y1 - 0.34 * fall * fall - (0.86) * glide; x = 0.15 + sway * (fall > 0 ? 1 : 0) * (1 - glide) - 0.1 * glide + 0.35 * Math.sin(glide * 3.1); z = 0.15 - 0.05 * glide + 0.25 * Math.sin(glide * 3.1) }
      else if (t < 8.3) { x = 0.05 + 0.05 * ramp(t, 7.4, 8.1); z = lerp(0.1, EDGE, ramp(t, 7.4, 8.1)); y = TOP }
      else { const u = jump * jump * 1.15, h = lerp(TOP + 0.1 * hop(t, 8.3, 8.6) - u, 0, down); y = Math.max(0, h); x = 0.1 + 0.3 * Math.sin(down * 5) * (1 - down); z = EDGE + 0.5 * jump + 0.22 * down; turn = 0.5 * Math.sin(down * 5) }
      man.g.position.set(x, y + (t > 7.4 && t < 8.1 ? 0.02 * Math.abs(Math.sin(t * 14)) : 0), z); man.g.rotation.set(0.9 * hold(t, 2.9, 3.1, 3.6, 3.9) + 0.9 * hold(t, 8.4, 8.6, 9.2, 9.5), turn, 0)
      reach(man.arms, 2.7 * (hold(t, 3.7, 3.9, 5.9, 6.1) + hold(t, 9.3, 9.5, 11.5, 11.7)) + 2.8 * hold(t, 7.0, 7.2, 7.4, 7.6), 1.5 * (hold(t, 2.8, 3, 3.6, 3.8) + hold(t, 8.3, 8.5, 9.2, 9.4)) + 0.3)
      show(red, on ? pop(part(t, 3.7, 4.1)) * (1 - ramp(t, 6.1, 6.5)) : 0); red.position.set(x, y, z); red.rotation.set(-0.1, 0, sway); show(blue, pop(part(t, 9.3, 9.7)) * (1 - ramp(t, 11.7, 12))); blue.position.set(x, y, z); blue.rotation.set(-0.1, turn, -0.2 * Math.sin(down * 5)); pack.visible = t < 9.3
      show(bundle, t > 6.2 ? pop(part(t, 6.2, 6.6)) * (1 - ramp(t, 17.5, 18)) : 0); bundle.rotation.z = 0.05 * Math.sin(t * 5)
      const [bx, bz, ba] = away(t); show(bike, hold(t, 9.6, 10, 14.2, 14.5)); bike.position.set(bx, 0.01 + 0.006 * Math.abs(Math.sin(t * 30)) * (t > 12.2 ? 1 : 0), bz); bike.rotation.set(0, lerp(Math.PI - 0.24, ba, ramp(t, 12.2, 12.6)), 0.25 * hold(t, 12.2, 12.4, 12.6, 13)); reach(pal.arms, 1.1)
      // The rubber boat is already on its way to Denmark.
      const sea = part(t, 14.4, 17.8); show(raft, hold(t, 14.3, 14.6, 17.4, 17.9) * 1.4); raft.position.set(lerp(-6.6, -3.8, sea), -G + 0.02 + 0.03 * Math.abs(Math.sin(t * 6)), lerp(-4.2, -12.6, sea)); raft.rotation.set(0, Math.atan2(8.4, 2.8), 0.08)
      const low = ramp(t, 8.5, 11.4), far = ramp(t, 14, 15.2); aim.position.set(lerp(lerp(0, -1.1 * ramp(t, 12.3, 14), 1), -4.6, far), lerp(lerp(TOP + 0.7 - 0.7 * ramp(t, 4.3, 6.3) + 0.1 * ramp(t, 7.5, 8.3), 0.25, low), 0.4, far), lerp(0.1, -7.2, far))
    },
    look: aim, focus: 0.1, walk: [[0, 22, 14, 1.55], [3.4, 20, 16, 1.35], [6, 18, 24, 1.15], [8.3, 14, 20, 1.3], [11.5, 10, 22, 1], [13.8, 6, 24, 1.3], [15.2, 4, 30, 2.5]], photo: 5.6,
  })
}

// ---------- houses that stand in the way ----------
function wind(s: Stage) {
  const { kit, root, sound, sparks, act } = s, g = kit.live(root, -7.35, G, -8.62), R1 = 0.5
  kit.disk(g, '#d9cdb6', R1, 0.03, 0, 0, 0, R1, 28); g.rotation.y = 0.35
  const wall = ['#e9b98c', '#f6f1e4', '#c96f4f', '#e7c56f', '#a9c3c4'], tiny = (x: number, z: number, w: number, h: number, a: number, i: number) => { const q = kit.group(g, x, 0, z); q.rotation.y = a; kit.box(q, wall[i], w, h, 0.17); kit.box(q, '#8fa56c', w * 1.04, 0.015, 0.185, 0, h, 0); for (const f of [0.05, 0.13]) for (const u of [-0.25, 0.25]) if (f < h - 0.04) kit.box(q, (i + f * 100) % 2 > 1 ? kit.window : kit.windowOff, w * 0.24, 0.05, 0.006, u * w, f, 0.088) }
  // The high row stands towards the sea, which is behind it from here.
  for (let i = 0; i < 5; i++) { const x = -0.48 + i * 0.24, h = [0.5, 0.56, 0.46, 0.6, 0.52][i], q = kit.group(g, x, 0, -0.62); kit.box(q, ['#f6f1e4', '#dfe6e2', '#f3d9a4', '#f7f5ee', '#dfa98a'][i], 0.235, h, 0.24); kit.box(q, '#b7b0a2', 0.2, 0.02, 0.2, 0, h, 0); for (let f = 0; f < 5; f++) for (const u of [-0.06, 0.06]) for (const e of [-1, 1]) kit.box(q, dice(i + f, u * 50 + e) > 0.5 ? kit.window : kit.windowOff, 0.055, 0.05, 0.006, u, 0.04 + f * 0.092, e * 0.122) }
  tiny(-0.52, -0.2, 0.26, 0.24, 1.3, 0); tiny(0.5, -0.14, 0.26, 0.2, -1.2, 2); tiny(-0.46, 0.3, 0.24, 0.17, 1.9, 3); tiny(0.46, 0.33, 0.22, 0.22, -2, 4)
  // Coffee on the square, and a parasol, which says it all.
  for (const [x, z] of [[-0.1, 0.02], [0.17, 0.16]]) { kit.disk(g, '#f6f3ea', 0.055, 0.008, x, 0.1, z, 0.055, 14); kit.rod(g, '#6b7178', [x, 0.03, z], [x, 0.1, z], 0.006); kit.disk(g, '#ffffff', 0.011, 0.016, x + 0.02, 0.108, z, 0.011, 8) }
  const sun = kit.live(g, -0.1, 0.03, 0.02); kit.rod(sun, '#e9e5da', [0, 0, 0], [0, 0.3, 0], 0.005); kit.cone(sun, '#e0503c', 0.15, 0.06, 0, 0.27, 0, 8)
  const guests = [[-0.21, 0.03, 1.5], [0.02, 0.0, -1.5], [0.28, 0.17, -1.5]].map(([x, z, a], i) => { const c = local(s, g, i * 2 + 1, SIZE); kit.box(g, '#8a6a4c', 0.065, 0.045, 0.065, x, 0.03, z); c.g.position.set(x, 0.05, z); c.g.rotation.y = a; return c })
  // Somebody on the wrong side of the houses.
  const poor = local(s, g, 6, 0.34, { trousers: '#39506e' }, '#e0b84a'), hat = kit.live(g), brolly = kit.live(poor.g, 0.12, 0.3, 0.1); kit.disk(hat, '#c8402f', 0.05, 0.03, 0, 0, 0, 0.045, 12); kit.disk(hat, '#c8402f', 0.075, 0.008, 0, 0, 0, 0.075, 14); kit.rod(brolly, '#3a4048', [0, -0.05, 0], [0, 0.42, 0], 0.01); const dome = kit.live(brolly, 0, 0.4, 0); kit.cone(dome, '#3f7fb5', 0.26, 0.12, 0, -0.06, 0, 8)
  const aim = kit.live(g), puff = kit.lit('#ffffff'), gusts = Array.from({ length: 30 }, (_, i) => { const q = kit.live(g), m = kit.ball(q, puff, 0.24, 0, 0, 0, 0.019, 0.019); m.castShadow = false; kit.ball(q, puff, 0.09, -0.15, 0.035, 0.01, 0.013, 0.013).castShadow = false; return { q, x: -0.66 + ((i * 3) % 8) * 0.18, at: 0.2 + i * 0.36, sly: i === 17 } })
  act('bo01', g, {
    seconds: 14, cues: [[0.3, () => sound.hiss({ from: 300, to: 900, dur: 3, vol: 0.09 })], [1.9, () => sound.note(72, { voice: 'glass', dur: 0.4, vol: 0.08 })], [3.2, () => sound.hiss({ from: 400, to: 1100, dur: 3, vol: 0.08 })], [4.2, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }) }], [5.5, () => sound.tune('72:1 76:1 79:1 76:2', { bpm: 150, voice: 'glass', vol: 0.1 })], ...[6.9, 7.4, 7.9].map((t, i): Cue => [t, () => sound.note(64 - i * 3, { voice: 'wood', dur: 0.08, vol: 0.14 })]), [8.6, () => { sound.glide(500, 200, { dur: 0.6, vol: 0.05 }); sparks.burst(spot(g, 0.3, 0.12, 0.35), { n: 8, colors: ['#ffffff'], up: 0.2, speed: 0.15, size: 0.03 }) }], [10.5, () => sound.tune('67:.5 71:.5 74:1.5', { bpm: 160, voice: 'wood', vol: 0.14 })]],
    play(t) {
      // Every gust comes in low over the water, meets the high row, and has to go over.
      gusts.forEach(({ q, x, at, sly }) => {
        const k = part(t, at, at + (sly ? 3.4 : 2.1)); q.visible = k > 0 && k < 1
        if (sly) { // This one finds the gap, and then it meets the corners.
          const P = [[0.74, -1.5], [0.74, -0.35], [0.33, -0.32], [0.28, 0.1], [0.1, 0.32], [0.3, 0.38]], i = Math.min(4, Math.floor(k * 5)), u = k * 5 - i, [x0, z0] = P[i], [x1, z1] = P[i + 1]; q.position.set(lerp(x0, x1, u), 0.16, lerp(z0, z1, u)); q.rotation.set(0, Math.atan2(z0 - z1, x1 - x0), 0); q.scale.setScalar(1.1 - 0.75 * k); return
        }
        const z = lerp(-2.3, 1.5, k), up = (v: number) => 0.2 + 0.72 * ramp(v, -1.25, -0.72) - 0.1 * ramp(v, 0.2, 1.5); q.position.set(x, up(z), z); q.rotation.set(0, -TAU / 4, Math.atan2(up(z + 0.05) - up(z - 0.05), 0.1)); q.scale.setScalar(hold(k, 0, 0.1, 0.85, 1) + 0.01)
      })
      poor.g.visible = t > 0 && t < 13.6; const go = t < 1.4 || t > 10.4; stroll(poor.g, t, [[0, -1.1, -1.05], [1.4, -0.2, -1.05], [10.4, -0.2, -1.05], [11.1, -0.78, -1.05], [12.2, -0.8, -0.3], [13.2, -0.35, 0.12]], -2.6); poor.g.scale.setScalar(0.34 * Math.max(0.01, hold(t, 0, 0.3, 13.2, 13.6))); swing(poor.arms, t, go); poor.g.rotation.z = 0.16 * Math.sin(t * 9) * hold(t, 1.5, 1.9, 9.8, 10.3); poor.arms[1].rotation.set(-1.5, 0, 0)
      const fly = part(t, 1.9, 4.2); show(hat, t > 0 && t < 4.4 ? 1 : 0, 1); if (fly === 0) hat.position.set(poor.g.position.x, poor.g.position.y + 0.17, poor.g.position.z); else hat.position.set(-0.2 + 0.2 * fly, 0.17 + 0.95 * Math.sin(Math.min(1, fly * 1.2) * 2.2), lerp(-1.05, 1.3, fly)); hat.rotation.set(0, fly * 9, 0.4 * Math.sin(fly * 9)); if (t > 4.2) hat.visible = false
      dome.scale.y = lerp(1, -1, ramp(t, 4.1, 4.3)); brolly.visible = t < 10.4; brolly.rotation.set(-0.1 + 0.5 * hold(t, 4.1, 4.4, 9.9, 10.3), 0, 0.15 * Math.sin(t * 11) * hold(t, 1.6, 2, 9.8, 10.2))
      const turn = ramp(t, 4.4, 6.2); aim.position.set(lerp(-0.2, 0.05, turn), lerp(0.22, 0.42, turn), lerp(-1.05, -0.5, turn)); guests.forEach((c, i) => { const sip = hold((t + i * 1.7) % 4, 0.5, 0.9, 1.6, 2); reach(c.arms, 0.7); c.arms[1].rotation.x = -0.7 - 1.3 * sip; c.g.rotation.z = 0.04 * Math.sin(t * 1.3 + i) }); sun.rotation.y = 0.15 * Math.sin(t)
    },
    focus: 0.09, look: aim, walk: [[0, 142, 22, 0.62], [4.4, 132, 24, 0.62], [6.4, 66, 34, 1], [14, 30, 36, 0.95]], photo: 5.8,
  })
}

// ---------- the platform they called Titanic ----------
function bathers(s: Stage) {
  const { kit, root, sound, act } = s, g = kit.live(root, -5.0, G, -11.0), WATER = -G; g.rotation.y = 0.33
  // Broad steps down to a wooden deck, and the platform that sticks out like a bow.
  for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? '#d5d0c4' : '#c6c0b3', 1.15, 0.2 - i * 0.055, 0.1, -0.78, WATER + 0.107, -0.18 - i * 0.1); kit.box(g, '#b08d62', 1.15, 0.035, 0.3, -0.78, WATER + 0.07, -0.66); for (let i = 0; i < 6; i++) kit.box(g, '#9a7a52', 1.15, 0.004, 0.006, -0.78, WATER + 0.106, -0.54 - i * 0.05)
  for (const q of [-0.05, 0.05]) kit.rod(g, '#c9ced2', [-0.5 + q, WATER - 0.05, -0.83], [-0.5 + q, WATER + 0.24, -0.82], 0.008); for (let i = 0; i < 3; i++) kit.rod(g, '#c9ced2', [-0.55, WATER + i * 0.05, -0.83], [-0.45, WATER + i * 0.05, -0.83], 0.006)
  const plate = kit.area(g, '#bdb7aa', [[-0.17, 0.2], [0.45, 0.2], [0.45, -0.42], [0.14, -0.98], [-0.17, -0.42]], { y: -0.02, h: 0.06, soft: false }); void plate; for (const [x, z] of [[-0.05, -0.3], [0.33, -0.3], [0.14, -0.75]]) kit.disk(g, '#9b958a', 0.035, 0.32, x, WATER - 0.04, z, 0.035, 10)
  for (const [a, b] of [[[-0.15, -0.4], [0.07, -0.8]], [[0.43, -0.4], [0.21, -0.8]], [[-0.15, 0.1], [-0.15, -0.4]], [[0.43, 0.1], [0.43, -0.4]]]) { kit.rod(g, '#eef0ee', [a[0], 0.14, a[1]], [b[0], 0.14, b[1]], 0.007); for (const [x, z] of [a, b]) kit.rod(g, '#eef0ee', [x, 0.04, z], [x, 0.14, z], 0.007) }
  const swim = (i: number, c: string) => local(s, g, i, 0.32, { trousers: c, ...(i % 2 ? { skirt: undefined } : {}) }, i % 2 ? c : ['#f0c09a', '#b97a52', '#8a5638'][i % 3]), LOT = ['#e0503c', '#2f6fb0', '#f2c230', '#3f8f8a', '#c96f8a', '#5a9a5a', '#7d5a93'].map((c, i) => swim(i + 1, c))
  const sunny = [0, 1, 2].map((i) => { const c = swim(i + 9, ['#e9a63a', '#4a6f9a', '#d86a9a'][i]), x = -1.2 + i * 0.3, z = i % 2 ? -0.3 : -0.2; c.g.position.set(x, WATER + 0.27 - (i % 2) * 0.055, z); c.g.rotation.y = Math.PI; kit.box(g, ['#f6f3ea', '#e0503c', '#3f7fb5'][i], 0.12, 0.006, 0.07, x, WATER + 0.262 - (i % 2) * 0.055, z); return c })
  // The neighbours had been promised a view.
  const cross = [0, 1].map((i) => local(s, g, i * 3 + 2, 0.34, { hair: '#b9b4ac', ...(i ? { skirt: '#5b6b86' } : { hat: '#d8d2c0' }) }, i ? '#a9899f' : '#8f8468'))
  const board = kit.live(g, 0.62, 0, 0.02); kit.rod(board, '#6b7178', [0, 0, 0], [0, 0.32, 0], 0.01); kit.sign(board, 'Scaniabadet 2005', 0.1, 0, 0.33, -0.012, { bg: '#2f6f9f', ink: '#ffffff' }).rotation.y = Math.PI
  const dive = (c: (typeof LOT)[number], t: number, at: number, x: number, z: number, out: number, style: number) => { // from the edge, up, over and in
    const k = part(t, at, at + 0.95), y = lerp(0.04, WATER - 0.14, k) + 1.15 * k * (1 - k) * 1.6; c.g.position.set(x, y, z - out * k); c.g.rotation.set(style === 0 ? -2.7 * ramp(k, 0.2, 0.9) : style === 1 ? -TAU * k : 0, Math.PI, 0); reach(c.arms, style === 2 ? 1.2 : 3, style === 2 ? 0.9 : 0)
  }
  // Who jumps when, from where: the first two do the film first.
  const JUMPS: [number, number, number, number, number][] = [[3.7, 0.14, -0.95, 0.42, 2], [4.0, 0.14, -0.9, 0.62, 2], [5.3, 0.14, -0.95, 0.55, 0], [6.0, 0.14, -0.95, 0.5, 1], [6.7, 0.14, -0.95, 0.66, 2], [7.4, 0.14, -0.95, 0.5, 0], [8.1, 0.14, -0.95, 0.6, 1]]
  act('steps', g, {
    seconds: 15, cues: [[0.5, () => sound.hiss({ from: 300, to: 600, dur: 2, vol: 0.06 })], [1.5, () => sound.tune('67:1 69:.5 71:1.5 74:2', { bpm: 130, voice: 'glass', vol: 0.12 })], ...JUMPS.map(([at, x, z, out], i) => splash(s, g, at + 0.85, x, WATER + 0.05, z - out, 10 + i)), ...[5.3, 6, 6.7, 7.4, 8.1].map((t, i): Cue => [t, () => sound.glide(300 + i * 40, 620 + i * 40, { dur: 0.25, vol: 0.07 })]), [9.6, () => sound.tune('55:.5 54:.5 52:1', { bpm: 170, voice: 'wood', vol: 0.18 })], [11.1, () => { sound.tune('72:.5 76:.5 79:1', { bpm: 190, voice: 'bell', vol: 0.12 }) }]],
    play(t) {
      LOT.forEach((c, i) => {
        const [at, x, z, out, style] = JUMPS[i], wet = at + 0.95; c.g.visible = t > 0
        if (i < 2 && t < at) { const come = ramp(t, 0, 1.4); c.g.position.set(0.14, 0.04 + (come < 1 ? 0.012 * Math.abs(Math.sin(t * 12)) : 0), lerp(0.25, z, come) + i * 0.1); c.g.rotation.set(0, Math.PI, 0.03 * Math.sin(t * 3)); reach(c.arms, 0.1, 1.5 * ramp(t, 1.5, 2)) }
        else if (t < at) { const come = ramp(t, at - 1.3, at - 0.05); c.g.visible = come > 0; c.g.position.set(0.14 + 0.08 * (1 - come), 0.04 + 0.018 * Math.abs(Math.sin(t * 15)), lerp(0.55, z, come)); c.g.rotation.set(0.1, Math.PI, 0); swing(c.arms, t, true, 15) }
        else if (t < wet) dive(c, t, at, x, z, out, style)
        else { // in the water, in a ring, with the heads up. Then they all set off for the new place.
          const a = i * 0.9, px = 0.14 + Math.cos(a) * 0.36, pz = -1.62 + Math.sin(a) * 0.2, u = ramp(t, wet, wet + 1), off = ramp(t, 11.6 + i * 0.12, 14 + i * 0.12), up = ramp(t, wet + 0.1, wet + 0.7)
          c.g.position.set(lerp(x, px, u) + 2.2 * off, WATER - 0.14 + 0.055 * up + 0.01 * Math.sin(t * 4 + i), lerp(z - out, pz, u)); c.g.rotation.set(0, lerp(Math.PI + Math.sin(t + i) * 0.5, TAU / 4, ramp(t, 11.5, 11.9)), 0); reach(c.arms, 1.5 + 1.2 * Math.sin(t * 6 + i), 0.5); c.g.visible = t < 13.9 + i * 0.12
        }
      })
      sunny.forEach((c, i) => { reach(c.arms, 2.8 * hold(t, 4.8 + i * 0.3, 5.1 + i * 0.3, 8.8, 9.2), 0.3); c.g.position.y = WATER + 0.262 - (i % 2) * 0.055 - 0.04 + 0.03 * Math.abs(Math.sin(t * 9 + i)) * hold(t, 4.8, 5.1, 8.8, 9.2) })
      cross.forEach((c, i) => { const come = hold(t, 6.4, 7.6, 14.2, 14.95); c.g.visible = come > 0; stroll(c.g, t, [[6.4, 0.95 + i * 0.2, 0.6], [7.6, 0.62 + i * 0.2, -0.12], [13.9, 0.62 + i * 0.2, -0.12], [14.9, 0.95 + i * 0.2, 0.6]], Math.PI - 0.3); c.g.scale.setScalar(0.34 * Math.max(0.01, hold(t, 6.4, 6.7, 14.6, 14.95))); c.g.rotation.z = 0.06 * Math.sin(t * 8) * hold(t, 9.3, 9.5, 10.5, 10.8); reach(c.arms, 1.4 * hold(t, 8, 8.4, 10.6, 11) + 2.6 * hold(t, 11.6, 11.9, 13.2, 13.6), 0.2) })
      show(board, pop(part(t, 10.9, 11.3)) * (1 - ramp(t, 14.5, 14.9)))
    },
    focus: 0.085, look: [-0.05, 0.26, -0.7], walk: [[0, 150, 18, 0.8], [4, 166, 20, 0.95], [10, 182, 20, 0.95], [15, 192, 22, 1]], photo: 5.9,
  })
}

// ---------- from ships to skateboards ----------
function skaters(s: Stage) {
  const { kit, root, sound, sparks, act } = s, g = kit.live(root, -1.3, G + 0.012, 2.3), C = '#cfccc3', DARK = '#b5b2a9'
  kit.disk(g, '#bdbab1', 1.02, 0.02, 0, 0, 0, 1.02, 36)
  // Two bowls with a hip between them, a quarter pipe, a rail and a box to jump over.
  const bowl = (x: number, z: number, r: number, h: number) => { const m = kit.lathe(g, C, [[r * 1.42, 0.01], [r * 1.14, h], [r, h], [r * 0.9, h * 0.55], [r * 0.72, 0.04 + h * 0.18], [r * 0.5, 0.027], [0, 0.025]], x, 0, z, 36); (m.material as T.MeshStandardMaterial).side = T.DoubleSide; kit.ring(g, '#3f7fb5', r, 0.01, x, h, z).rotation.x = TAU / 4 }; bowl(-0.3, -0.22, 0.34, 0.17); bowl(0.38, -0.34, 0.24, 0.13); for (const [x, z, r, c] of [[-0.3, -0.22, 0.19, '#e58f7a'], [0.38, -0.34, 0.135, '#7fc0b8'], [0.55, 0.42, 0.2, '#f2c98a'], [-0.62, 0.42, 0.14, '#9fb6dc']] as const) kit.disk(g, c, r, 0.012, x, 0.018, z, r, 28)
  const pipe = kit.group(g, 0.0, 0.015, 0.72), curve = Array.from({ length: 9 }, (_, i): [number, number] => { const a = (i / 8) * 1.35; return [0.24 * Math.sin(a), 0.24 * (1 - Math.cos(a))] }); for (const q of [-1, 1]) { const w = kit.group(pipe, q * 0.3, 0, 0); w.rotation.y = q > 0 ? 0 : Math.PI; kit.cut(w, DARK, [[0, 0], ...curve, [0.34, curve[8][1]], [0.34, 0]], 0.42) } for (const q of [-1, 1]) kit.rod(pipe, '#e9a63a', [q * 0.54, 0.2, -0.21], [q * 0.54, 0.2, 0.21], 0.008)
  kit.rod(g, '#e0503c', [0.45, 0.07, 0.16], [0.85, 0.07, 0.06], 0.009); for (const k of [0, 1]) kit.rod(g, '#e0503c', [0.47 + k * 0.36, 0.01, 0.155 - k * 0.09], [0.47 + k * 0.36, 0.07, 0.155 - k * 0.09], 0.007)
  const board = (p: T.Object3D, c: string) => { const b = kit.live(p); kit.box(b, c, 0.16, 0.008, 0.05, 0, 0.022, 0); for (const x of [-0.05, 0.05]) for (const z of [-0.018, 0.018]) kit.ball(b, '#f4f1e6', 0.01, x, 0.01, z); return b }
  const crew = ['#e0503c', '#3f8f8a', '#f2c230'].map((c, i) => { const q = kit.live(g), body = local(s, q, i * 2 + 1, 0.3, { trousers: ['#39506e', '#4a4247', '#5b6b86'][i], hat: undefined }, c), b = board(q, ['#f2c230', '#7d5a93', '#3f7fb5'][i]); body.g.position.y = 0.026; kit.ball(body.g, ['#26262e', '#e9e5da', '#c8402f'][i], 0.1, 0, 0.462, -0.01, 0.07); return { q, b, ...body } })
  const builders = [0, 1, 2].map((i) => { const c = local(s, g, i + 3, 0.3, { hat: '#f2c230' }, ['#e9762f', '#3f7fb5', '#5a9a5a'][i]); const tool = kit.live(c.arms[1], 0.02, -0.17, 0); kit.rod(tool, '#a87a4a', [0, 0.1, 0.05], [0, -0.14, 0.12], 0.01); kit.box(tool, '#8c9298', 0.08, 0.09, 0.012, 0, -0.21, 0.13); return c })
  // The last ship, which is only a memory: you can see the park through it.
  const ghost = new T.MeshStandardMaterial({ color: '#eef6fa', transparent: true, opacity: 0, roughness: 0.5, depthWrite: false }), ship = kit.live(g), hull = kit.area(ship, ghost, [[-0.95, -0.2], [0.55, -0.2], [1.05, 0], [0.55, 0.2], [-0.95, 0.2]], { y: 0.03, h: 0.34, soft: false }); hull.castShadow = false; for (const [x, w, h, y] of [[-0.6, 0.35, 0.28, 0.37], [-0.6, 0.12, 0.2, 0.65], [0.1, 0.5, 0.06, 0.37]]) kit.box(ship, ghost, w, h, 0.24, x, y, 0).castShadow = false
  /** In the bowl: round and round, higher on the wall the faster they go. */
  const carve = (c: (typeof crew)[number], a: number, x: number, z: number, r: number, h: number, k: number, way: number) => { const d = r * lerp(0.45, 0.88, k); c.q.position.set(x + Math.cos(a) * d, 0.03 + h * 0.52 * k * k, z + Math.sin(a) * d); c.q.rotation.set(0, 0, 0); c.q.rotation.order = 'YXZ'; c.q.rotation.y = -a - way * TAU / 4; c.q.rotation.x = -way * 0.85 * k * -1; c.b.rotation.set(0, 0, 0); c.b.position.set(0, 0, 0); reach(c.arms, 0.3, 1.1) }
  const pose = (t: number, live: boolean) => {
    carve(crew[0], t * 2.3, -0.3, -0.22, 0.34, 0.17, 0.72 + 0.28 * Math.sin(t * 1.1), 1); carve(crew[1], -t * 2.6 + 1, 0.38, -0.34, 0.24, 0.13, 0.75 + 0.2 * Math.sin(t * 0.9), -1)
    // The third goes up one side of the pipe and down it, and up the other. Once in a while the board turns over.
    const c = crew[2], w = Math.sin(t * 1.9), v = Math.abs(w), side = Math.sign(w), a = Math.min(1.35, Math.max(0, (v - 0.35) / 0.65) * 1.5), air = live ? Math.max(0, v - 0.93) * 1.9 : 0; c.q.rotation.order = 'XYZ'; c.q.position.set(side * (v < 0.35 ? (v / 0.35) * 0.3 : 0.3 + 0.24 * Math.sin(a)), 0.02 + 0.24 * (1 - Math.cos(a)) + air, 0.72); c.q.rotation.set(0, 0, side * a * 0.8); c.b.rotation.x = live ? TAU * part(v, 0.94, 1) * (Math.cos(t * 1.9) * side > 0 ? 1 : 0) : 0; c.b.position.y = 0; reach(c.arms, 0.2, 1 + air * 4)
  }
  act('skate', g, {
    seconds: 15, cues: [[0.4, () => sound.note(33, { voice: 'organ', dur: 2.4, vol: 0.16 })], [1.0, () => sound.hiss({ from: 200, to: 500, dur: 2.4, vol: 0.1 })], [3.4, () => sound.note(28, { voice: 'organ', dur: 1, vol: 0.12 })], ...[4.4, 4.9, 5.4, 5.9, 6.4, 6.9].map((t, i): Cue => [t, () => { sound.note([45, 48, 50][i % 3], { voice: 'wood', dur: 0.08, vol: 0.18 }); sparks.burst(spot(g, [-0.3, 0.38, 0][i % 3], 0.15, [0.16, 0, 0.45][i % 3]), { n: 5, colors: ['#cfccc3', '#ffffff'], up: 0.25, speed: 0.25, size: 0.03 }) }]), [7.6, () => sound.tune('55:.5 55:.25 58:.5 60:.75 55:.5 53:.5 50:1', { bpm: 128, voice: 'brass', vol: 0.11 })], ...Array.from({ length: 12 }, (_, i): Cue => [7.8 + i * 0.5, () => (i % 2 ? sound.hiss({ from: 2400, to: 1200, dur: 0.08, vol: 0.06 }) : sound.note(36, { voice: 'wood', dur: 0.1, vol: 0.2 }))]), [11.9, () => sparks.burst(spot(g, 0.4, 0.5, 0.72), { n: 16, colors: ['#f2c230', '#e0503c', '#3f8f8a'], up: 0.6, size: 0.03 })]],
    play(t) {
      const away = ramp(t, 1.1, 3.7), seen = hold(t, 0.1, 0.9, 3.1, 4); ghost.opacity = 0.75 * seen; ship.visible = seen > 0; ship.position.set(-0.1 + 2.3 * away, 0.12 - 0.1 * away, 0.05 - 2.1 * away); ship.rotation.set(0, SHIP, -0.05 * (1 - away))
      builders.forEach((c, i) => { const q = hold(t, 3.9 + i * 0.2, 4.3 + i * 0.2, 6.9, 7.4), w = Math.sin(t * 6.3 + i * 2); c.g.visible = q > 0; c.g.scale.setScalar(0.3 * Math.max(0.01, q)); c.g.position.set([-0.32, 0.38, -0.05][i], 0.02, [0.36, 0.1, 0.42][i]); c.g.rotation.set(0.25 * Math.max(0, w), [Math.PI, Math.PI, 0][i] + 0.1, 0); reach(c.arms, 0.9 + 0.7 * w) })
      const k = t === 0 ? 1 : 1 - hold(t, 0.1, 0.5, 7, 7.5); crew.forEach((c) => show(c.q, k)); pose(t === 0 ? 0.4 : t, t > 7)
    },
    idle(t) { pose(t * 0.55 + 0.4, false) },
    focus: 0.085, look: [0, 0.3, 0.1], walk: [[0, -96, 34, 1.25], [4, -84, 40, 0.9], [8, -70, 38, 0.72], [15, -56, 36, 0.76]], photo: 11.9,
  })
}
const SHIP = 0.74

// ---------- a picture of the aircraft carrier ----------
function submarine(s: Stage) {
  const { kit, root, sound, sparks, act } = s, g = kit.live(root, -6.42, 0, 11.7), BLACK = '#2f3a42'; g.rotation.y = 0.35
  // What is left of the lift: two jetties, a yellow frame on each, and a cradle.
  for (const q of [-1, 1]) { const f = kit.group(g, q * 0.02, 0, q * 0.3); for (const x of [-0.36, 0.36]) { kit.box(f, '#e2b04a', 0.05, 0.62, 0.05, x, -0.05, 0); kit.box(f, '#8c9298', 0.07, 0.1, 0.08, x, 0.5, 0) } kit.box(f, '#e2b04a', 0.78, 0.05, 0.05, 0, 0.56, 0); kit.box(f, '#a79e90', 1.1, 0.3, 0.1, 0, -0.14, q * 0.03) }
  const cradle = kit.live(g), ropes = kit.live(g); kit.box(cradle, '#8c9298', 0.86, 0.03, 0.42, 0, -0.04, 0); for (let i = 0; i < 3; i++) kit.cut(cradle, '#a8623f', [[-0.13, -0.01], [0.13, -0.01], [0.13, 0.07], [0.06, 0.02], [-0.06, 0.02], [-0.13, 0.07]], 0.04, 0, 0, 0).rotation.y = TAU / 4; cradle.children.slice(1).forEach((m, i) => (m.position.x = -0.25 + i * 0.25))
  for (const q of [-1, 1]) for (const x of [-0.36, 0.36]) kit.rod(ropes, '#4a5058', [x, 0, q * 0.25], [x, 1, q * 0.25], 0.006)
  const boat = kit.live(g), ball = kit.ball(boat, BLACK, 0.46, 0, 0, 0, 0.085, 0.085); void ball; kit.box(boat, '#3a464f', 0.6, 0.02, 0.07, 0, 0.07, 0); const fin = kit.group(boat, 0.07, 0.06, 0); kit.box(fin, BLACK, 0.15, 0.14, 0.05); for (const q of [-1, 1]) kit.box(fin, BLACK, 0.06, 0.01, 0.09, 0.03, 0.08, q * 0.06); for (const a of [0.785, -0.785]) { const r = kit.box(boat, BLACK, 0.06, 0.25, 0.012, -0.43, -0.125, 0); const h = kit.live(boat, -0.43, 0, 0); h.add(r); r.position.set(0, -0.125, 0); h.rotation.x = a } const prop = kit.live(boat, -0.48, 0, 0); for (let i = 0; i < 5; i++) { const b = kit.box(prop, '#c9a24a', 0.008, 0.07, 0.02); b.position.y = 0; const w = kit.group(prop); w.add(b); w.rotation.x = (i / 5) * TAU }
  const scope = kit.live(boat, 0.07, 0.18, 0); kit.rod(scope, '#9aa4ab', [0, 0, 0], [0, 0.22, 0], 0.009); kit.box(scope, '#3a464f', 0.05, 0.035, 0.03, 0.01, 0.21, 0); kit.ball(scope, '#8fd0e6', 0.012, 0.036, 0.228, 0); const pennant = kit.live(boat, -0.2, 0.08, 0); flag(kit, pennant, 0, 0, 0, 1).scale.setScalar(0.42)
  // The great ship, and its guards, who look in all the wrong directions.
  const big = kit.live(g); kit.area(big, '#8f9aa3', [[-0.85, -0.17], [0.55, -0.17], [0.85, 0], [0.55, 0.17], [-0.85, 0.17]], { y: -0.06, h: 0.2, soft: false }); kit.area(big, '#5f686f', [[-0.9, -0.2], [0.35, -0.2], [0.82, -0.09], [0.82, 0.14], [0.2, 0.3], [-0.55, 0.3], [-0.9, 0.17]], { y: 0.14, h: 0.03, soft: false }); for (const [z, a] of [[-0.03, 0], [0.12, 0.17]]) { const l = kit.box(big, '#f4f1e6', 1.25, 0.004, 0.014, -0.05, 0.171, z); l.rotation.y = a } kit.box(big, '#9aa4ab', 0.22, 0.15, 0.08, 0.02, 0.17, -0.14); kit.box(big, kit.window, 0.222, 0.025, 0.082, 0.02, 0.27, -0.14); kit.rod(big, '#9aa4ab', [0, 0.32, -0.14], [0, 0.47, -0.14], 0.01); const radar = kit.live(big, 0, 0.45, -0.14); kit.box(radar, '#dfe5e6', 0.12, 0.04, 0.012); kit.sign(big, '76', 0.1, 0.03, 0.2, -0.097, { bg: '#9aa4ab', ink: '#ffffff' })
  for (let i = 0; i < 5; i++) { const j = kit.group(big, -0.7 + i * 0.2, 0.18, i < 2 ? 0.07 : 0.17); j.rotation.y = 0.3; kit.cone(j, '#c3ccd2', 0.018, 0.12, 0, 0.015, 0, 6).rotation.z = -TAU / 4; kit.area(j, '#aab4bb', [[0.06, 0], [-0.01, 0.05], [-0.03, 0.05], [-0.02, 0], [-0.03, -0.05], [-0.01, -0.05]], { y: 0.008, h: 0.007, soft: false }) }
  const guard = [0, 1].map((i) => { const q = kit.live(g); kit.area(q, '#9aa6ae', [[-0.22, -0.055], [0.1, -0.055], [0.24, 0], [0.1, 0.055], [-0.22, 0.055]], { y: -0.04, h: 0.1, soft: false }); kit.box(q, '#b4bec5', 0.14, 0.08, 0.07, -0.02, 0.06, 0); kit.rod(q, '#8c9298', [-0.02, 0.14, 0], [-0.02, 0.26, 0], 0.006); return { q, i } })
  const pings = [0, 1, 2, 3].map(() => { const r = kit.ring(g, kit.lit('#dff6ff'), 0.3, 0.008, 0, 0.02, 0); r.rotation.x = TAU / 4; const p = kit.live(g); p.add(r); return p })
  const crew = [0, 1, 2].map((i) => local(s, boat, i * 2 + 1, 0.24, { trousers: '#26324a', hat: i ? undefined : '#f4f1e6' }, '#26324a')), yard = [0, 1].map((i) => { const c = local(s, g, i + 5, 0.3, { hat: '#f2c230' }, '#3f6fa3'); c.g.position.set(-0.68, 0.16, i ? 0.33 : -0.33); return c })
  // The photograph.
  const shot = kit.live(g, 1, 0.75, 1.2); kit.box(shot, '#fbf8ee', 0.84, 0.6, 0.012, 0, 0, 0); kit.box(shot, '#8fb9cf', 0.74, 0.44, 0.006, 0, 0.11, 0.008); kit.box(shot, '#2f6f92', 0.74, 0.13, 0.008, 0, 0.11, 0.009); kit.cut(shot, '#4a545c', [[-0.28, 0.2], [0.25, 0.2], [0.3, 0.27], [-0.3, 0.27]], 0.006, 0, 0, 0.014); kit.box(shot, '#4a545c', 0.1, 0.09, 0.006, 0.03, 0.27, 0.014); kit.rod(shot, '#4a545c', [0.03, 0.36, 0.014], [0.03, 0.43, 0.014], 0.006)
  kit.ring(shot, '#e0503c', 0.13, 0.006, 0, 0.28, 0.02); for (const [a, b] of [[[-0.2, 0.28], [-0.08, 0.28]], [[0.08, 0.28], [0.2, 0.28]], [[0, 0.1], [0, 0.2]], [[0, 0.36], [0, 0.48]]]) kit.rod(shot, '#e0503c', [a[0], a[1], 0.02], [b[0], b[1], 0.02], 0.004)
  const flash = kit.halo(g, '#ffffff', 1.1, 0, 0, 0, { strength: 0, always: true }), LIFT = 0.36
  act('submarine', g, {
    seconds: 18, cues: [[0.5, () => sound.tune('60:.5 65:1', { bpm: 150, voice: 'brass', vol: 0.12 })], [1.1, () => sound.glide(90, 60, { dur: 2.2, vol: 0.1, type: 'sawtooth' })], [3.1, () => sound.hiss({ from: 900, to: 300, dur: 0.8, vol: 0.08 })], splash(s, g, 5.0, 1.1, 0.02, 0.5, 8), ...[6.2, 7.5, 8.8, 10.1].map((t): Cue => [t, () => sound.note(91, { voice: 'glass', dur: 1, vol: 0.1 })]), [6.0, () => sound.note(33, { voice: 'organ', dur: 3, vol: 0.1 })], ...[10.9, 11.5].map((t): Cue => [t, () => { sound.hiss({ from: 5000, to: 2500, dur: 0.07, vol: 0.2 }); sound.note(84, { voice: 'wood', dur: 0.05, vol: 0.2 }) }]), [12.3, () => sound.tune('67:.5 72:.5 76:1', { bpm: 200, voice: 'bell', vol: 0.12 })], splash(s, g, 14.3, -0.15, 0.02, 1.5, 16), [14.9, () => { sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 190, voice: 'brass', vol: 0.13 }); sparks.burst(spot(g, -0.15, 0.4, 1.5), { n: 14, colors: ['#1267a8', '#fbcb16'], up: 0.6, size: 0.03 }) }]],
    play(t) {
      // Down with the cradle, out of the lift, and under.
      const low = ramp(t, 1, 3.2), out = ramp(t, 3.3, 6), deep = ramp(t, 4.6, 5.8), sneak = ramp(t, 6.6, 10), slip = ramp(t, 12, 14.2), up = ramp(t, 13.9, 14.7), home = ramp(t, 17.2, 17.9)
      cradle.position.y = lerp(LIFT - 0.09, -0.16, low) + (LIFT + 0.07) * ramp(t, 16, 17.4); ropes.scale.y = Math.max(0.05, 0.56 - cradle.position.y); ropes.position.y = cradle.position.y
      const x = lerp(lerp(lerp(0, 0.95, out), 1.05, sneak), -0.15, slip), z = lerp(lerp(lerp(0, 0.65, ramp(t, 4.4, 6)), 1.28, sneak), 1.5, slip), y = lerp(LIFT, 0.0, low) - 0.155 * deep + 0.165 * up - 0.03 * Math.sin(t * 2) * up * 0.3
      boat.position.set(home > 0.5 ? 0 : x, home > 0.5 ? LIFT : y, home > 0.5 ? 0 : z); boat.rotation.set(0, home > 0.5 ? 0 : -0.35 * hold(t, 4.3, 5, 6.2, 7) + Math.PI * ramp(t, 11.9, 12.8), -0.12 * hold(t, 4.5, 4.9, 5.5, 5.9) + 0.14 * hold(t, 13.9, 14.1, 14.4, 14.8)); boat.scale.setScalar(Math.max(0.01, home < 0.5 ? 1 - home * 2 : home * 2 - 1)); prop.rotation.x = t * 9 * (t > 3 && t < 14.5 ? 1 : 0)
      const peek = hold(t, 9.9, 10.5, 11.8, 12.2); scope.scale.y = Math.max(0.05, peek + 0.25 * (1 - peek) * (t < 4 ? 0.2 : 0)); scope.visible = peek > 0.02; scope.rotation.y = -1.5 - 0.5 * Math.sin((t - 10) * 2)
      flash.position.set(1.15, 0.2, 1.3); (flash.material as T.SpriteMaterial).opacity = hold(t, 10.9, 10.93, 10.98, 11.15) + hold(t, 11.5, 11.53, 11.58, 11.75)
      // The carrier comes in from the harbour mouth and never notices.
      const in_ = ramp(t, 4.6, 8.4), leave = ramp(t, 14.9, 17.7); show(big, hold(t, 4.5, 5, 17.2, 17.8)); const bx = lerp(3.4, 1.0, in_) + 2.4 * leave; big.position.set(bx, 0.03 + 0.006 * Math.sin(t * 1.4), 1.95 + 0.4 * ramp(bx, 2, 3.5)); big.rotation.set(0, Math.PI - 0.25 * ramp(bx, 1.8, 2.8), 0); radar.rotation.y = t * 2.4
      guard.forEach(({ q, i }) => { show(q, hold(t, i ? 6.4 : 4.4, i ? 6.9 : 4.9, i ? 15.6 : 17, i ? 16.1 : 17.6)); const gx = lerp(3.5, i ? 2.45 : -0.55, ramp(t, i ? 6.5 : 4.5, i ? 9.5 : 7.6)) + (i ? 1.05 * ramp(t, 14.6, 16) : 0); q.position.set(gx, 0.02, 1.9 + 0.42 * ramp(gx, 2, 3.5) + 0.05 * Math.sin(t)); q.rotation.y = Math.PI + 0.5 * Math.sin(t * 1.3 + i * 2) })
      pings.forEach((p, i) => { const k = part(t, 6.2 + i * 1.3, 7.7 + i * 1.3); p.visible = k > 0 && k < 1; p.scale.setScalar(0.1 + 2.4 * k); p.position.set(lerp(2.2, 0.9, part(t, 6, 10)), 0, 1.5) })
      crew.forEach((c, i) => { const q = hold(t, 0.01, 0.02, 3.6, 4) * (t > 0 ? 1 : 0) + hold(t, 14.8, 15.2, 17, 17.3); c.g.visible = q > 0.02; c.g.scale.setScalar(0.24 * Math.max(0.01, q)); c.g.position.set(-0.08 - i * 0.1, 0.088, 0); if (i === 0) c.g.position.set(0.07, 0.2, 0); c.g.rotation.y = 0.1 * Math.sin(t * 2 + i); reach(c.arms, 2.9 * (hold(t, 0.8, 1.1, 2.6, 3) + hold(t, 15.1, 15.4, 16.7, 17)), 0.25 * Math.sin(t * 9 + i)) })
      pennant.visible = up > 0.5 && home < 0.5; yard.forEach((c, i) => { c.g.visible = t > 0 && t < 17.9; c.g.rotation.y = TAU / 4; reach(c.arms, 2.7 * hold(t, 0.5 + i * 0.3, 0.9 + i * 0.3, 3.8, 4.3), 0.2 * Math.sin(t * 8 + i)) })
      const k = hold(t, 12.1, 12.7, 14, 14.5); show(shot, k); shot.position.set(0.5, lerp(0.05, 0.22, k), 0.95); shot.rotation.set(0, -1.1, 0.05 * Math.sin(t * 2) + 0.06)
    },
    focus: 0.1, look: [0.65, 0.42, 0.95], walk: [[0, -46, 36, 0.9], [3.5, -46, 38, 1], [6.5, -44, 42, 1.1], [10.4, -48, 38, 0.85], [14, -46, 40, 1], [18, -42, 42, 1.1]], photo: 12.9,
  })
}

// ---------- a shelter for the managers ----------
function shelter(s: Stage) {
  const { kit, root, sound, sparks, act } = s, g = kit.live(root, -2.62, G, 10.42), H = 0.86, RR = 0.155, GREY = '#a9a79f'
  const shell = (p: T.Object3D, from: number, sweep: number, r: number, c: string) => { const m = kit.mesh(p, new T.LatheGeometry([[r * 1.12, 0], [r * 1.12, 0.05], [r, 0.07], [r, H * 0.7], [r * 0.93, H * 0.76], [r * 0.62, H * 0.9], [r * 0.16, H * 1.06]].map(([a, b]) => new T.Vector2(a, b)), 20, from, sweep), c); (m.material as T.MeshStandardMaterial).side = T.DoubleSide; return m }
  shell(g, Math.PI / 2, Math.PI, RR, GREY)
  const front = kit.live(g); shell(front, -Math.PI / 2, Math.PI, RR, GREY); kit.cone(g, '#6f7a80', 0.03, 0.1, 0, H * 1.05, 0, 10); kit.box(front, '#5d4a42', 0.07, 0.12, 0.02, 0, 0, RR * 1.08); for (const y of [0.24, 0.38, 0.52]) kit.box(front, '#4a4a48', 0.045, 0.012, 0.012, 0, y, RR * 1.0)
  // Creepers, mostly on the side where the sun is.
  for (let i = 0; i < 46; i++) { const a = -1.35 + dice(i, 1) * 2.3 + (i % 9 === 0 ? 2.6 : 0), y = 0.03 + dice(i, 2) ** 1.7 * 0.58, p = Math.cos(a) > 0 ? front : g; if (Math.abs(a) < 0.3 && y < 0.16) continue; kit.ball(p, ['#5f8f3f', '#77a548', '#4f7c38', '#8f5a3a'][i % 4], 0.026 + 0.012 * dice(i, 3), Math.sin(a) * RR * 1.02, y, Math.cos(a) * RR * 1.02, 0.03, 0.014).lookAt(Math.sin(a) * 9, y, Math.cos(a) * 9) }
  // Inside: floor above floor, a stair in the middle and a bench all the way round.
  const inside = kit.live(g); for (let i = 0; i < 4; i++) { kit.disk(inside, '#cfc6b4', RR * 0.93, 0.012, 0, 0.055 + i * 0.145, 0, RR * 0.93, 20); kit.ball(inside, kit.lit('#ffe2a0'), 0.01, 0, 0.17 + i * 0.145, 0.06) } kit.disk(inside, '#8f8a80', 0.018, 0.6, 0, 0.05, 0, 0.018, 8)
  const bosses = Array.from({ length: 7 }, (_, i) => { const c = local(s, g, i + 1, 0.22, { hat: '#26262e', tall: i === 0, trousers: '#2b2d34' }, ['#3a3f4a', '#4a4247', '#39424e'][i % 3]); kit.box(c.g, '#8a5a3a', 0.1, 0.07, 0.03, 0.13, 0.08, 0.02); return c }), many = Array.from({ length: 15 }, (_, i) => local(s, g, i + 3, 0.22, { hat: i % 3 ? '#4a5560' : undefined, trousers: '#3f5f86' }, '#4a6f9a'))
  const bomb = kit.live(g); kit.ball(bomb, '#8f8a80', 0.045); kit.ball(bomb, '#79756c', 0.02, 0.025, 0.02, 0.02)
  const SEAT = (i: number): [number, number, number, number] => { const a = -1 + (i % 2) * 2, f = Math.floor(i / 2); return [Math.sin(a * 0.9) * RR * 0.62, 0.067 + f * 0.145, Math.cos(a * 0.9) * RR * 0.5, a * 0.9] }
  act('bunker', g, {
    solo: true, seconds: 16, cues: [...[1, 1.35, 1.7, 2.05, 2.4, 2.75, 3.1].map((t, i): Cue => [t + 0.9, () => sound.note(48 + (i % 3) * 2, { voice: 'wood', dur: 0.07, vol: 0.15 })]), [5.2, () => sound.note(34, { voice: 'wood', dur: 0.4, vol: 0.3 })], [6.5, () => sound.glide(330, 220, { dur: 0.6, vol: 0.05 })], [8, () => sound.glide(900, 300, { dur: 0.9, vol: 0.05 })], [8.95, () => { sound.note(40, { voice: 'bell', dur: 0.6, vol: 0.16 }); sparks.burst(spot(g, 0.03, H, 0.04), { n: 8, colors: ['#cfccc3', '#ffffff'], up: 0.3, speed: 0.3, size: 0.025 }) }], [9.8, () => sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.25 })], [11.3, () => sound.tune('60:1 63:.5 67:1 66:2', { bpm: 120, voice: 'wood', vol: 0.15 })]],
    play(t) {
      const on = t > 0
      bosses.forEach((c, i) => {
        const at = 0.7 + i * 0.35, [x, y, z, a] = SEAT(i), q = part(t, at, at + 1.15), home = ramp(t, 14.6, 15.4); c.g.visible = on && (t < at + 1.15 || t > 5.9) && home < 1; c.g.scale.setScalar(0.22 * (1 - home) + 0.001)
        if (t < at + 1.2) { stroll(c.g, t, [[at - 0.7, 0.5, 0.98], [at, 0.36, 0.55], [at + 0.75, 0.03, 0.34], [at + 1.15, 0, 0.14]], -2.3); swing(c.arms, t, q < 1) } else { c.g.position.set(x, y - 0.012, z); c.g.rotation.set(0, a, 0); reach(c.arms, 0.5 + 1.1 * hold(t, 10.4 + i * 0.1, 10.7 + i * 0.1, 12, 12.4), 0.1) }
      })
      const open = hold(t, 5.6, 6.6, 13.6, 14.6); front.position.set(0.34 * open, 0, 0.12 * open); front.rotation.y = 1.25 * open; inside.visible = open > 0.01
      // Everybody else comes running too, and there is no more room.
      many.forEach((c, i) => { const x = 0.02 + Math.floor(i / 5) * 0.05 + (i % 5) * 0.11 + 0.02 * dice(i), z = 0.4 + Math.floor(i / 5) * 0.12, at = 3 + i * 0.1, off = 13.4 + i * 0.06, go = stroll(c.g, t, [[at, 0.45 + x * 0.3, z + 0.55], [at + 1.5, x + 0.05, z], [off, x + 0.05, z], [off + 1.3, 0.45 + x * 0.3, z + 0.55]], Math.PI + 0.25 * Math.sin(i * 3)); c.g.visible = t > at && t < off + 1.3; c.g.scale.setScalar(0.22 * Math.max(0.01, hold(t, at, at + 0.3, off + 1, off + 1.3))); if (go) swing(c.arms, t, true); else reach(c.arms, 2.6 * hold(t, 6.6 + (i % 4) * 0.2, 6.9 + (i % 4) * 0.2, 7.7, 8) * (i % 2), 0.15 + 0.7 * hold(t, 11.2, 11.5, 12.8, 13.2)); c.g.rotation.x = !go && t > 7.9 && t < 10 ? -0.15 : 0 })
      // To show what the hat is for: a stone from above slides off.
      const fall = part(t, 8, 8.95), slide = part(t, 8.95, 9.8); bomb.visible = t > 8 && t < 11; bomb.scale.setScalar(1 - ramp(t, 10.5, 11) + 0.001); bomb.position.set(slide > 0 ? -0.03 - 0.3 * slide : -0.02, slide > 0 ? lerp(H * 1.02, 0.04, slide * slide) : lerp(H + 1.3, H * 1.05, fall * fall), 0.02 + 0.05 * slide); if (t > 9.8) { const r = part(t, 9.8, 10.4); bomb.position.set(-0.33 - 0.18 * r, 0.04 + 0.05 * hop(t, 9.8, 10.1), 0.07) } bomb.rotation.z = slide * 5 + part(t, 9.8, 10.4) * 3; g.rotation.z = 0.01 * boing(t, 8.95, 40, 8)
    },
    focus: 0.07, look: [0.12, 0.5, 0.15], walk: [[0, -18, 30, 1.1], [5.5, -6, 26, 1], [8, -10, 22, 1.15], [11, 4, 28, 1], [16, 8, 30, 1.1]], photo: 7.2,
  })
}

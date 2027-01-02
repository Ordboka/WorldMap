// The same hands: she picks the berries in August, and in March she stands there with the soup.
import * as T from 'three'
import { TAU, dice, hold, lerp, part, pop, ramp } from '@/engine/ease'
import { cap, skier } from '@/locations/norway/telemark/cast'
import { show } from '../../shared'
import { SOUP, level } from './land'
import { berryBush, berryPicker } from './models'
import { V, stay, stroll, type Cue, type Stage } from './stage'

const BLUE = '#3b43a6', DOWN = V(0, -1, 0), v = V(0, 0, 0)
/** Stretches an arm a little, so that the hand is where it should be. `to` is in the world. */
function grab(arm: T.Object3D, to: T.Vector3) { const p = arm.parent!; p.updateWorldMatrix(true, false); p.worldToLocal(v.copy(to)).sub(arm.position); arm.scale.y = Math.min(1.35, Math.max(0.6, v.length() / 0.19)); arm.quaternion.setFromUnitVectors(DOWN, v.normalize()) }

export function soup(world: Stage) {
  const { kit, root, sound, secret } = world, g = kit.live(root, SOUP[0], level(SOUP) + 0.004, SOUP[1])
  const S = 0.56, HOME = V(-0.78, 0, -0.3), YAW = 0.55, POST = V(0.2, 0, -0.02), K = V(0.47, 0, -0.08), RIM = 0.21, STOP = V(-0.04, 0, 0.3)
  // ---------- what is there in summer ----------
  const bushes = kit.live(g), caps = kit.live(g)
  for (const [i, [x, z, s]] of ([[HOME.x + 0.38 * S * Math.sin(YAW), HOME.z + 0.38 * S * Math.cos(YAW), 1.1], [-1.1, -0.12, 1], [-1.02, -0.5, 1.1], [-0.42, -0.42, 0.9], [-1.32, -0.42, 0.9], [-0.66, -0.62, 1], [-0.1, -0.52, 0.95], [-1.35, 0.02, 0.8], [0.86, -0.42, 1], [1.12, -0.2, 0.9]]).entries()) { berryBush(kit, bushes, x, 0, z, s, i); kit.ball(caps, '#f7fafc', 0.1 * s, x, 0.015, z, 0.05 * s) }
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5; kit.rod(g, '#7a5f45', [K.x + 0.2 * Math.cos(a), 0, K.z + 0.2 * Math.sin(a)], [K.x - 0.02 * Math.cos(a), 0.52, K.z - 0.02 * Math.sin(a)], 0.011); kit.rod(g, '#6b4a34', [K.x + 0.09 * Math.cos(a + 1), 0.012, K.z + 0.09 * Math.sin(a + 1)], [K.x - 0.05 * Math.cos(a + 1), 0.03, K.z - 0.05 * Math.sin(a + 1)], 0.014) }
  kit.rod(g, '#3a3d46', [K.x, 0.3, K.z], [K.x, 0.49, K.z], 0.004); kit.lathe(g, '#3a3d46', [[0, 0.08], [0.07, 0.085], [0.105, 0.13], [0.1, RIM], [0.092, RIM], [0.095, 0.135], [0, 0.1]], K.x, 0, K.z, 18); { const h = kit.ring(g, '#3a3d46', 0.097, 0.005, K.x, RIM, K.z); h.name = 'handle' }
  const water = kit.live(g, K.x, 0.18, K.z), broth = kit.live(g, K.x, 0.184, K.z); kit.disk(water, '#a9c9d4', 0.095, 0.004); kit.disk(broth, BLUE, 0.095, 0.004); for (let i = 0; i < 5; i++) kit.ball(broth, '#6478d6', 0.014, 0.05 * Math.cos(i * 1.9), 0.005, 0.05 * Math.sin(i * 1.9), 0.008)
  const flame = kit.live(g, K.x, 0.02, K.z); kit.cone(flame, kit.lit('#ff9a3c'), 0.045, 0.085, 0, 0, 0, 7); kit.cone(flame, kit.lit('#ffd25a'), 0.025, 0.055, 0.03, 0, 0.025, 6); kit.cone(flame, kit.lit('#ff7a2c'), 0.028, 0.06, -0.03, 0, 0.015, 6)
  const mist = kit.glass('#ffffff', 0.35), steam = [0, 1, 2, 3].map(() => { const s = kit.live(g); kit.ball(s, mist, 0.045); return s })
  // ---------- what comes with the winter ----------
  const snow = kit.live(g); { kit.area(snow, '#f7fafc', Array.from({ length: 30 }, (_, i) => { const a = i * TAU / 30, r = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7); return [1.75 * r * Math.cos(a), 0.95 * r * Math.sin(a)] as [number, number] }), { y: 0, h: 0.008 }); for (const z of [-0.031, 0.031]) kit.box(snow, '#cfdde8', 3.3, 0.003, 0.02, 0, 0.007, STOP.z + z) }
  const flakes = Array.from({ length: 44 }, (_, i) => { const f = kit.live(g); kit.ball(f, '#ffffff', 0.011); return { f, x: (dice(i, 1) - 0.5) * 3, z: (dice(i, 2) - 0.5) * 1.7, s: dice(i, 3) } })
  const her = berryPicker(kit, g, 6), warm = kit.live(her.body); her.g.scale.setScalar(S); kit.ball(warm, '#c8402f', 0.1, 0, 0.305, -0.012, 0.085); kit.ball(warm, '#fffdf6', 0.035, 0, 0.4, -0.01); kit.ring(warm, '#f2c230', 0.07, 0.026, 0, 0.185, 0).rotation.x = Math.PI / 2; kit.box(warm, '#f2c230', 0.045, 0.12, 0.02, 0.03, 0.05, 0.1)
  const mug = kit.live(g), full = kit.live(mug); kit.lathe(mug, '#fdfbf4', [[0, 0], [0.025, 0], [0.028, 0.05], [0.024, 0.05], [0.022, 0.005]], 0, 0, 0, 12); kit.ring(mug, '#3f6fae', 0.027, 0.003, 0, 0.05, 0).rotation.x = Math.PI / 2; kit.ring(mug, '#fdfbf4', 0.013, 0.004, 0.036, 0.026, 0); kit.disk(full, BLUE, 0.024, 0.004, 0, 0.042, 0)
  const falls = Array.from({ length: 12 }, (_, i) => { const b = kit.live(g); kit.ball(b, i % 2 ? '#3a4cae' : '#6478d6', 0.0135); return b })
  const COME = [6.8, 9.7, 12.6], LEAVE = [10.2, 13.1, 17], DRINK = [9, 11.9, 14.8], ASK = 15.4, END = 21.6
  const guests = ([['#2f6f9a', '#e2c069', '17', '#f2c230'], ['#b8402c', '#7a4a2c', '63', '#f4f1ea'], ['#4f8a5a', '#b5562e', '104', '#c8402f']] as const).map(([c, hair, no, hat]) => {
    const s = skier(kit, g, c, { hair, trousers: '#4a4238' }); cap(kit, s.head, hat, c); kit.box(s.body, '#fffdf6', 0.13, 0.1, 0.012, 0, 0.2, 0.1); kit.sign(s.body, no, 0.075, 0, 0.25, 0.108, { bg: '#fffdf6', ink: '#23262e' })
    const poles = s.arms.map((a) => { const q = kit.live(a); kit.rod(q, '#b98a4e', [0, -0.18, 0], [0, -0.42, -0.16], 0.008); kit.ring(q, '#7a5f45', 0.025, 0.004, 0, -0.4, -0.145).rotation.x = 1; return q })
    const blue = kit.live(s.head); for (const k of [-1, 1]) kit.ball(blue, BLUE, 0.036, k * 0.026, 0.042, 0.077, 0.015, 0.016); kit.ball(blue, BLUE, 0.022, 0, 0.012, 0.078, 0.012, 0.016)
    return { ...s, poles, blue }
  })
  const LIE = V(K.x - 0.22, 0.004, K.z + 0.2), DIP = V(K.x - 0.045, RIM - 0.025, K.z + 0.02), OFFER = V(POST.x - 0.07, 0.16, POST.z + 0.14), BY = V(0.37, 0.004, 0.16), OVER = V(K.x - 0.13, RIM + 0.1, K.z), hand = V(0, 0, 0), lips = V(0, 0, 0), at = V(0, 0, 0)
  const spot = (p: T.Vector3) => g.localToWorld(at.copy(p))

  secret('soup', g, {
    seconds: END,
    cues: [
      [0.2, () => sound.tune('67:.5 69:.5 71:1 74:.5 71:.5 69:1.5', { bpm: 150, voice: 'wood', vol: 0.1 })], ...[0.75, 1.85].map((t): Cue => [t, () => sound.tune('79:.15 83:.15 81:.15', { bpm: 200, voice: 'wood', vol: 0.07 })]),
      ...Array.from({ length: 9 }, (_, i): Cue => [5.1 + i * 0.09, () => sound.note(84 - i * 2, { voice: 'glass', dur: 0.12, vol: 0.04 })]), [5.9, () => sound.hiss({ from: 1800, to: 3600, dur: 1.8, vol: 0.07 })], [6.9, () => sound.tune('83:.5 79:.5 86:1', { bpm: 130, voice: 'glass', vol: 0.05 })],
      ...COME.map((a): Cue => [a, () => sound.hiss({ from: 1500, to: 900, dur: 1.4, vol: 0.06 })]), ...DRINK.flatMap((a, i): Cue[] => [[a + 0.1, () => { for (const k of [0, 1, 2]) sound.glide(190 + 25 * k, 260 + 25 * k, { dur: 0.1, vol: 0.09, delay: k * 0.17 }) }], [a + 0.75, () => sound.tune(['67:.3 72:.6', '69:.3 74:.6', '71:.3 76:.6'][i], { bpm: 170, vol: 0.1 })]]), ...LEAVE.map((a): Cue => [a + 0.1, () => sound.hiss({ from: 900, to: 1500, dur: 1.2, vol: 0.05 })]),
      [ASK, () => sound.tune('67:.3 71:.5', { bpm: 170, voice: 'wood', vol: 0.11 })], [ASK + 0.75, () => sound.tune('52:.3 50:.3 52:.3', { bpm: 190, voice: 'wood', vol: 0.15 })], [ASK + 1.25, () => sound.tune('64:.5 62:1', { bpm: 130, voice: 'brass', vol: 0.06 })], [18.2, () => sound.tune('67:.5 69:.5 71:1 74:.5 79:2', { bpm: 150, voice: 'wood', vol: 0.1 })],
    ],
    play(t) {
      const w = ramp(t, 5.8, 7.2) * (1 - ramp(t, 17.9, 19.1)); snow.visible = w > 0.01; snow.scale.set(Math.max(0.01, w), 1, Math.max(0.01, w)); bushes.scale.y = 1 - 0.75 * w; caps.visible = w > 0.3; caps.scale.y = Math.max(0.01, 1.6 * w)
      flakes.forEach(({ f, x, z, s }) => { const k = (t * (0.28 + 0.2 * s) + s * 7) % 1; f.visible = w > 0.05; f.position.set(x + 0.08 * Math.sin(t * 2 + s * 9), 1.3 * (1 - k), z) })
      const cook = hold(t, 4.3, 4.7, 17.6, 18.2); show(flame, cook); flame.scale.y *= 1 + 0.2 * Math.sin(t * 17) + 0.1 * Math.sin(t * 29); show(broth, hold(t, 5.3, 6.1, 18.4, 19.2)); steam.forEach((s, i) => { const u = (t * 0.45 + i / 4) % 1; show(s, hold(t, 5.6, 6.2, 17.4, 18) * Math.sin(u * Math.PI) * 0.9); s.position.set(K.x + 0.03 * Math.sin(t * 2 + i * 2), RIM + 0.04 + 0.26 * u, K.z) })
      // ---------- she ----------
      const back = t > 17.6, low = back ? ramp(t, 19.4, 19.9) : 1 - ramp(t, 2.3, 2.8), u = back ? part(t, 19.9, 21.5) * 2 : part(t, 0, 2.2) * 2, give = COME.reduce((s, a) => s + hold(t, a + 1.5, a + 1.75, a + 2, a + 2.3) + hold(t, a + 2.75, a + 2.95, a + 3.1, a + 3.3) * (a === COME[2] ? 0 : 1), 0), dip = COME.reduce((s, a) => s + hold(t, a + 0.3, a + 0.7, a + 1.2, a + 1.5), 0), tip = hold(t, 4.45, 4.8, 5.9, 6.3), empty = hold(t, ASK + 0.25, ASK + 0.6, ASK + 1.45, ASK + 1.75)
      if (back) stroll(her.g, t, [[17.6, POST.x, POST.z], [17.8, POST.x, POST.z], [19.2, HOME.x, HOME.z], [END, HOME.x, HOME.z]], 0, [HOME.x + Math.sin(YAW), HOME.z + Math.cos(YAW)]); else stroll(her.g, t, [[0, HOME.x, HOME.z], [2.9, HOME.x, HOME.z], [4.3, POST.x, POST.z], [17.6, POST.x, POST.z]], 0, [K.x, K.z])
      if (t < 2.9) her.g.rotation.y = lerp(YAW, 1.35, ramp(t, 2.5, 2.9)); else if (!back && t > 6.3) her.g.rotation.y = lerp(1.75, -0.4, ramp(t, 6.3, 6.7)) + 1.9 * dip
      const walks = hold(t, 2.9, 3, 4.2, 4.3) + hold(t, 17.8, 17.9, 19.1, 19.2); her.pose(low, u > 0 && u < 2 ? u : 0, Math.sin(t * 11) * walks); show(warm, pop(part(t, 6.5, 6.9)) * (1 - ramp(t, 18.3, 18.7)))
      const filled = t < 10 ? 1 - ramp(t, 5, 5.8) : ramp(t, 20.2, 21.4); her.heap.visible = filled > 0.03; her.heap.scale.set(0.8 + 0.2 * filled, 1, 0.8 + 0.2 * filled); her.heap.position.y = -0.07 * (1 - filled)
      if (t > 4.3 && t < 17.8) {
        her.body.rotation.x = 0.55 * give + 0.35 * dip + 0.2 * tip
        // In the hand, over the kettle, down in the snow, and up once more with nothing in it.
        her.g.updateMatrix(); hand.copy(her.pail.position).applyMatrix4(her.g.matrix); const put = ramp(t, 5.95, 6.5) * (1 - ramp(t, 17.3, 17.7)), q = hand.clone().lerp(OVER, tip).lerp(BY, put * (1 - empty)).lerp(V(POST.x + 0.16, 0.31, POST.z + 0.13), empty)
        her.pail.position.copy(her.g.worldToLocal(spot(q))); her.pail.rotation.set(0, -her.g.rotation.y, -1.9 * hold(t, 4.8, 5.1, 5.75, 6) + 2.75 * hold(t, ASK + 0.45, ASK + 0.75, ASK + 1.3, ASK + 1.55) + 0.12 * Math.sin(t * 30) * hold(t, ASK + 0.75, ASK + 0.8, ASK + 1.15, ASK + 1.25))
        if (tip > 0.05) her.arms.forEach((a, i) => grab(a, spot(V(q.x - 0.02, q.y + 0.03, q.z + (i ? -0.05 : 0.05))))); else if (empty > 0.05) her.arms.forEach((a, i) => grab(a, spot(V(q.x + (i ? -0.055 : 0.055), q.y - 0.02, q.z)))); else if (put > 0.5) { her.arms[0].rotation.set(-0.3, 0, 0.1); her.arms[1].rotation.set(-0.4, 0, -0.15); her.arms.forEach((a) => (a.scale.y = 1)) }
      }
      falls.forEach((b, i) => { const k = part(t, 5.05 + i * 0.055, 5.35 + i * 0.055); b.visible = k > 0 && k < 1; b.position.set(lerp(OVER.x + 0.06, K.x + 0.04 * Math.sin(i * 2), k), lerp(OVER.y + 0.02, 0.185, k * k), K.z + 0.035 * Math.cos(i * 2.3)) })
      // ---------- and those who have skied since six in the morning ----------
      mug.position.copy(LIE); mug.rotation.set(0, 0, 0); let soupy = 0
      guests.forEach((s, i) => {
        const a = COME[i], e = LEAVE[i], d = DRINK[i], last = i === 2, into = 1 - (1 - part(t, a, a + 1.5)) ** 1.7, out = part(t, e, e + 1.6) ** 1.6, rest = hold(t, a + 1.3, a + 1.5, e - 0.1, e + 0.1), push = Math.sin((t - a) * 6.5) * (1 - rest), sip = hold(t, d, d + 0.25, d + 0.6, d + 0.75), face = Math.min(1, hold(t, d - 0.15, d + 0.1, d + (last ? 0.5 : 0.95), d + (last ? 0.8 : 1.15)) + hold(t, e - 0.35, e - 0.15, e + 1.2, e + 1.4))
        show(s.g, stay(t, a - 0.1, e + 1.65), S); s.g.position.set(lerp(-1.75, STOP.x, into) + 1.5 * out, 0.012, STOP.z); s.g.rotation.y = Math.PI / 2; s.body.rotation.set(0.14 * (1 - rest) + 0.15 * Math.max(0, push) - 0.16 * sip, lerp(0.75 * rest, -0.95, face * (1 - 0.35 * out)), 0, 'YXZ'); s.head.rotation.x = -0.2 * sip; show(s.blue, pop(part(t, d + 0.55, d + 0.75)))
        s.poles[1].visible = rest < 0.5; s.arms.forEach((m, n) => { m.scale.y = 1; m.rotation.set(-0.5 - 0.75 * push * (1 - rest) + 0.3 * rest, 0, (n ? 0.1 : -0.1) * rest) }); if (out > 0) s.arms[1].rotation.x -= 1.9 * hold(t, e + 0.1, e + 0.35, e + 1, e + 1.3) * (i === 1 ? 1 : 0)
        // Out of the kettle, over to him, up to his mouth, and back again.
        if (t > a + 0.2 && t < (last ? e + 0.3 : e + 0.1)) {
          s.head.updateWorldMatrix(true, false); g.worldToLocal(s.head.localToWorld(lips.set(0, 0.0, 0.125)))
          const TAKE = V(STOP.x + 0.08, 0.165, STOP.z - 0.11), from = i ? OFFER : LIE, his = ramp(t, a + 1.65, a + 1.95), up = ramp(t, d - 0.05, d + 0.2) * (1 - ramp(t, d + 0.65, d + 0.9)), home = last ? ramp(t, ASK + 1.25, ASK + 1.55) : ramp(t, d + 0.9, d + 1.1)
          mug.position.copy(from).lerp(DIP, ramp(t, a + 0.3, a + 0.75)).lerp(OFFER, ramp(t, a + 1.15, a + 1.6)).lerp(TAKE, his).lerp(lips, up).lerp(OFFER, home); mug.position.y += 0.05 * Math.sin(Math.PI * ramp(t, a + 0.3, a + 0.75)); if (last) mug.position.lerp(LIE, ramp(t, e - 0.1, e + 0.25)); mug.rotation.z = -0.0; mug.rotation.x = -0.75 * sip * up; soupy = ramp(t, a + 0.8, a + 0.95) * (1 - ramp(t, d + 0.3, d + 0.6))
          at.copy(mug.position); at.y += 0.025; const w3 = g.localToWorld(at.clone()); if (his > 0.3 && home < 0.7) grab(s.arms[1], w3); if (empty < 0.05 && (his < 0.7 || home > 0.3) && t > a + 0.35) grab(her.arms[0], w3)
        }
      })
      full.visible = soupy > 0.5
    },
    idle(t) { her.pose(1, t * 0.9 + 0.001) },
    focus: 0.05, look: [0, 0.3, 0.02], walk: [[0, 0, 27]], photo: 12.7,
  })
}

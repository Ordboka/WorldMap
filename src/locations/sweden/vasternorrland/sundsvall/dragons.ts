// A dragon gets its colours for the summer, and is so pleased that somebody on a roof has to come and have a look.
import { boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { show } from '../../shared'
import { dragon } from '../models'
import { G } from './land'
import { GOLD } from './models'
import { V, cast, stroll, type Cue, type Key, type Stage } from './stage'
import { busy } from './town'

const COAT = '#ee6a3c', BELLY = '#fff0cf', SPOT = '#2f8fb0', BARE = '#f7f5ee'
/** When the brush is done with: one wing, the other, the head, the coat, and the spots. */
const DABS = [4.3, 5.3, 6.5, 7.7, 8.7], POUR = 2.5, OOPS = 10.1, WET = 13

export function dragons({ kit, root, sound, sparks, secret }: Stage) {
  const g = kit.live(root, 1.72, G + 0.01, 0.98), S = 0.66, TOP = 0.035
  kit.disk(g, '#8d857a', 0.26, TOP, 0, 0, 0, 0.245, 22)
  // The same dragon as it is bare, half done and done. Heads and wings hang beside the bodies, so that each can be painted by itself.
  const it = kit.live(g, 0, TOP, 0), looks = [[BARE, BARE, BARE], [COAT, COAT, COAT], [COAT, BELLY, SPOT]].map(([a, b, c]) => dragon(kit, it, a, b, c)); looks.forEach((d) => it.add(d.head, ...d.wings))
  const past = kit.live(g), painter = cast({ kit }, past, '#3f5f9a', { hair: '#6b3f2a', trousers: '#2f3a52' }, 0.5), hat = kit.live(painter.g, 0, 0.52, -0.01); kit.ball(hat, '#a83242', 0.11, 0.015, 0, 0, 0.04); kit.ball(hat, '#a83242', 0.016, 0.015, 0.045, 0)
  const brush = kit.live(painter.arms[1], 0.02, -0.19, 0.02), tip = kit.live(brush, 0, -0.12, 0.03), paints = [BARE, SPOT, COAT, BELLY].map((c) => { const q = kit.live(tip); kit.ball(q, c, 0.028); return q }); kit.rod(brush, '#8a5f3a', [0, 0.02, -0.005], [0, -0.11, 0.028], 0.009)
  const pail = (c: string) => { const b = kit.live(past); kit.disk(b, '#9aa5aa', 0.05, 0.075, 0, -0.04, 0, 0.04, 14); kit.disk(b, c, 0.044, 0.006, 0, 0.031, 0, 0.044, 14); return b }, white = pail(BARE), water = pail('#8fd0ea'), splash = [0, 1, 2, 3, 4, 5].map(() => { const q = kit.live(past); kit.ball(q, BARE, 0.03); return q })
  const fire = (size: number) => { const f = kit.live(past); kit.cone(f, kit.lit('#ff7a2a'), 0.05 * size, 0.15 * size, 0, 0, 0, 8); kit.cone(f, kit.lit('#ffe27a'), 0.03 * size, 0.09 * size, 0, 0, 0.012, 8); kit.halo(f, '#ff8a3a', 0.4 * size, 0, 0.05 * size, 0, { always: true, strength: 0.7 }); return f }, breath = fire(1.4), burning = fire(0.75)
  const gold = dragon(kit, past, GOLD, '#fff0c4', '#d8702f'), falls = [0, 1, 2, 3, 4].map(() => { const q = kit.live(past); kit.ball(q, '#8fd0ea', 0.022, 0, 0, 0, 0.034); return q })
  // The roof by the square where the golden one lives, seen from here.
  const ROOF = V(-1.92, 1.55, -1.78), HOVER = V(-0.34, 0.5, 0.12), POST = 0.17, eye = kit.live(g)
  const WAY: Key[] = [[0.7, -1.05, 0.19, 0], [1.8, -0.25, 0.1, TOP], [3.1, -0.25, 0.1, TOP], [3.5, -0.23, 0.07, TOP], [4.5, -0.23, 0.07, TOP], [4.7, -0.07, 0.19, TOP], [4.82, 0.07, 0.19, TOP], [5, 0.23, 0.07, TOP], [5.5, 0.23, 0.07, TOP], [5.8, 0.145, 0.135, TOP], [8, 0.145, 0.135, TOP], [8.2, 0, 0.2, TOP], [8.35, -0.11, 0.17, TOP], [8.9, -0.11, 0.17, TOP], [9.5, -0.34, POST, 0], [15.5, -0.34, POST, 0], [17, -1.05, 0.19, 0], [99, -1.05, 0.19, 0]]
  const pose = (t: number) => {
    eye.position.set(-0.1, lerp(0.3, 0.5, hold(t, 10.6, 11.6, 15.2, 16.4)), 0.05)
    const live = t > 0; past.visible = live; busy.away = t > 11 && t < 16.3 ? 1 : 0
    // ---------- the one that is painted ----------
    const bare = live && t > POUR + 0.3, at = (i: number) => !bare || t > DABS[i], full = at(4) ? 2 : at(3) ? 1 : 0
    looks.forEach((d, i) => { d.visible = i === full; d.head.visible = i === (at(2) ? 2 : 0); d.wings.forEach((w, k) => (w.visible = i === (at(k) ? 2 : 0))) })
    const proud = hold(t, 8.9, 9.3, 9.9, 10.1), sorry = hold(t, 10.9, 11.3, 15.2, 15.7), hic = hop(t, OOPS - 0.15, OOPS + 0.25), tickle = DABS.reduce((k, d) => k + boing(t, d - 0.5, 26, 3.5), 0) + boing(t, POUR + 0.3, 24, 3)
    it.scale.set(S * (1 + 0.05 * proud), S * (1 + 0.1 * proud + 0.1 * hic - 0.07 * sorry), S * (1 + 0.05 * proud)); it.rotation.y = 0.05 * tickle; it.rotation.z = 0.06 * tickle
    looks.forEach((d) => { d.head.rotation.set(-0.25 * proud - 0.3 * hic + 0.5 * sorry, -0.35 * hold(t, 3.3, 3.8, 9, 9.3) * (t > 4.7 && t < 8.1 ? -1 : 1) - 1.1 * hold(t, 9.8, OOPS - 0.05, 10.6, 10.9), 0.12 * tickle); d.wings.forEach((w, k) => { w.rotation.y = (k ? 1 : -1) * (0.45 - 0.5 * proud * Math.abs(Math.sin(t * 9)) + 0.6 * sorry) }) })
    if (!live) return
    // ---------- who paints it ----------
    show(painter.g, hold(t, 0.7, 0.9, 16.7, 17), 0.5); const go = stroll(painter.g, t, WAY, 0), { x, z } = painter.g.position, soaked = hold(t, WET + 0.15, WET + 0.3, 15, 15.5), fright = hold(t, OOPS + 0.15, OOPS + 0.3, WET - 0.2, WET)
    const wing = t > 3.4 && t < 5.6 ? Math.sign(x) * 0.13 : 0, towards = Math.atan2(wing - x, (wing ? -0.05 : 0) - z); if (!go) painter.g.rotation.y = lerp(towards, t > 9.4 ? 0.9 : towards, ramp(t, 9.5, 9.8)) - 0.5 * soaked; painter.g.position.y += 0.035 * fright * Math.abs(Math.sin(t * 13)); painter.g.rotation.z = 0.1 * Math.sin(t * 30) * hold(t, 14.2, 14.3, 14.7, 14.9)
    const pour = hold(t, POUR - 0.5, POUR, 3, 3.3), dab = DABS.reduce((k, d) => Math.max(k, hold(t, d - 0.7, d - 0.5, d + 0.1, d + 0.25)), 0), admire = hold(t, 9.3, 9.6, 9.95, 10.1)
    painter.arms.forEach((m, k) => { m.rotation.x = go ? 0.45 * Math.sin(t * 12 + k * Math.PI) : -0.15 - 2.5 * pour - (k ? (t < 7 ? 1.85 : 1.35) * dab + 0.25 * dab * Math.sin(t * 17) : 0) - 2.6 * fright - 0.9 * admire; m.rotation.z = (k ? 1 : -1) * (0.9 * soaked + 0.25 * admire + 0.2 * fright) })
    show(brush, t > 3.4 ? ramp(t, 3.4, 3.6) : 0); paints.forEach((q, i) => (q.visible = i === (t < 5.6 ? 1 : t < 8 ? 2 : 3)))
    // The pail goes up over its head, and comes down empty.
    const carry = painter.g.rotation.y, up = ramp(t, POUR - 0.6, POUR - 0.05) * (1 - ramp(t, 3.05, 3.4)), fw = lerp(0.07, 0.05, up), set = ramp(t, 3.05, 3.5) * (1 - ramp(t, 15.55, 15.8)), low = painter.g.position.y; white.position.set(lerp(x + Math.sin(carry) * fw, -0.5, set), lerp(low + lerp(0.07, 0.25, up), 0.04, set), lerp(z + Math.cos(carry) * fw, 0.06, set)); white.rotation.set(0, carry, 0, 'YXZ'); white.rotation.x = 1.7 * hold(t, POUR, POUR + 0.2, 2.95, 3.15); show(white, hold(t, 0.7, 0.9, 16.7, 17))
    splash.forEach((q, i) => { const k = part(t, POUR + 0.08 + i * 0.05, POUR + 0.32 + i * 0.05); show(q, k > 0 && k < 1 ? 1 : 0); q.position.set(lerp(-0.14, -0.02 + 0.02 * (i % 3), k), 0.3 + 0.06 * Math.sin(k * Math.PI) - 0.04 * k * (i % 2), lerp(0.05, 0.03, k)) })
    // ---------- pride, and what comes of it ----------
    const puff = hold(t, OOPS, OOPS + 0.12, OOPS + 0.4, OOPS + 0.6); show(breath, puff, 1 + 0.15 * Math.sin(t * 40)); breath.position.set(-0.07, 0.275, 0.07); breath.rotation.set(0, 0.45, 1.55, 'YXZ'); burning.visible = false
    const lit = hold(t, OOPS + 0.3, OOPS + 0.6, WET + 0.1, WET + 0.25); show(burning, lit, 1 + 0.18 * Math.sin(t * 31)); burning.position.set(x, painter.g.position.y + 0.275, z)
    // ---------- the one that is on duty ----------
    const here = ramp(t, 11, 12.5), home = ramp(t, 14.7, 16.3), far = Math.max(1 - here, home); gold.visible = t > 11 && t < 16.3; gold.scale.setScalar(0.46)
    gold.position.set(lerp(HOVER.x, ROOF.x, far), lerp(HOVER.y, ROOF.y, far) + 0.16 * Math.sin(far * Math.PI) + 0.018 * Math.sin(t * 7) * (1 - far), lerp(HOVER.z, ROOF.z, far)); const flap = Math.sin(t * 19), turn = t < 14 ? 0.75 : lerp(0.75, Math.PI + 0.8, ramp(t, 14.4, 15)); gold.rotation.set(0.3 * hold(t, 11, 11.3, 12.2, 12.6) + 0.2 * home, turn + 0.5 * hold(t, 13.5, 13.7, 14.3, 14.5), 0, 'YXZ'); gold.wings.forEach((w, k) => (w.rotation.y = (k ? 1 : -1) * (0.3 - 0.75 * flap))); gold.head.rotation.set(0.45 * hold(t, 12.3, 12.6, 14.2, 14.5), 0.3 * Math.sin(t * 15) * hold(t, 13.5, 13.6, 14.2, 14.3), 0)
    show(water, gold.visible ? 1 : 0); water.rotation.set(0, turn, 0, 'YXZ'); water.position.set(gold.position.x + 0.065 * Math.sin(turn), gold.position.y + 0.005, gold.position.z + 0.065 * Math.cos(turn)); water.rotation.x = 2.3 * hold(t, WET - 0.25, WET, 13.5, 13.8)
    falls.forEach((q, i) => { const k = part(t, WET - 0.08 + i * 0.05, WET + 0.16 + i * 0.05); show(q, k > 0 && k < 1 ? 1 : 0, pop(Math.min(1, k * 3))); q.position.set(lerp(water.position.x, x, k) + 0.02 * Math.sin(i * 2.3), lerp(HOVER.y - 0.05, 0.3, k * k), lerp(water.position.z, z, k) + 0.02 * Math.cos(i * 2.3)) })
  }
  const drip = (x: number, y: number, z: number, colors: string[], n = 12) => sparks.burst(g.localToWorld(V(x, y, z)), { n, colors, up: 0.5, speed: 0.4, size: 0.022, spread: 0.05 })
  secret('dragons', g, {
    seconds: 17.2, solo: true,
    cues: [
      ...[1, 1.3, 1.6, 1.9].map((q): Cue => [q, () => sound.note(55, { voice: 'wood', dur: 0.06, vol: 0.13 })]), [POUR + 0.1, () => { sound.hiss({ from: 900, to: 260, dur: 0.5, vol: 0.12 }); drip(0, 0.3, 0.05, [BARE, '#ffffff'], 26) }],
      ...DABS.map((d, i): Cue => [d, () => { sound.note([67, 69, 72, 76, 79][i], { voice: 'glass', dur: 0.5, vol: 0.13 }); drip([-0.12, 0.12, 0, 0, 0][i], [0.24, 0.24, 0.32, 0.18, 0.2][i], 0.06, i < 2 ? [SPOT] : i < 4 ? [COAT] : [SPOT, BELLY, COAT], i < 4 ? 10 : 24) }]), ...DABS.map((d): Cue => [d - 0.45, () => sound.hiss({ from: 2400, to: 1700, dur: 0.28, vol: 0.04 })]),
      [9, () => sound.tune('72:.5 76:.5 79:1', { bpm: 190, voice: 'brass', vol: 0.1 })], [OOPS - 0.1, () => sound.glide(300, 640, { dur: 0.16, vol: 0.1 })], [OOPS, () => sound.hiss({ from: 700, to: 1500, dur: 0.5, vol: 0.13 })], [OOPS + 0.5, () => sound.glide(900, 700, { dur: 0.25, vol: 0.06 })],
      ...[11.1, 11.45, 11.8, 12.15, 12.5, 14.9, 15.25, 15.6].map((q): Cue => [q, () => sound.hiss({ from: 420, to: 240, dur: 0.2, vol: 0.09 })]), [WET + 0.1, () => { sound.hiss({ from: 1800, to: 300, dur: 0.9, vol: 0.16 }); drip(-0.3, 0.3, POST, ['#8fd0ea', '#d9eef6', '#ffffff'], 34) }], [13.65, () => sound.tune('55:.5 52:1', { bpm: 170, voice: 'wood', vol: 0.14 })], [16.3, () => sound.note(84, { voice: 'bell', dur: 0.9, vol: 0.1 })],
    ],
    play: pose, focus: 0.1, look: eye, walk: [[0, -8, 40, 0.42], [10.6, -8, 40, 0.42], [11.8, -8, 34, 0.56], [17.2, -8, 38, 0.52]], photo: 12.95,
    // At rest it does what they all do when nobody looks: it stretches its wings, and pretends it did not.
    idle(t) { busy.away = 0; const k = hold(t % 7, 4, 4.3, 5.4, 5.8); looks[2].wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.45 - 0.55 * k * Math.abs(Math.sin(t * 8))))); looks[2].head.rotation.y = 0.5 * hold(t % 7, 1, 1.4, 2.6, 3) },
  })
  pose(0)
}

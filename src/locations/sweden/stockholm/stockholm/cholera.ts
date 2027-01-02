// Dirty water, and then clean. Told quietly.
import { hold, lerp, part, ramp } from '@/engine/ease'
import { show } from '../../shared'
import { SHORE, type Ground } from './land'
import { V, cast, notice, stroll, swing, type Cue, type Key, type Stage } from './stage'

export function cholera(stage: Stage, ground: Ground) {
  const { kit, root, sound, sparks, secret } = stage, g = kit.live(root, SHORE[0], ground(...SHORE), SHORE[1]), SIZE = 0.44, W = 0.3, H = 0.42
  // A yard as they were, with a well in it, and the privy a few steps away.
  kit.box(g, '#b8aa94', 1.95, 0.014, 1.15, 0, -0.002, 0.04); const HOUSES = [['#c98a5a', -0.72], ['#d9b27a', -0.4], ['#b9765a', -0.06], ['#cfa98a', 0.28]] as const
  const panes = HOUSES.flatMap(([c, x], n) => { const h = H - 0.05 * (n % 2), q = kit.group(g, x, 0, -0.32); kit.box(q, c, W, h, 0.3); kit.cut(q, '#5f5a55', [[-0.18, 0], [0.18, 0], [0, 0.13]], W + 0.03, 0, h, 0).rotation.y = Math.PI / 2; kit.box(q, '#4a3f38', 0.07, 0.14, 0.012, n % 2 ? 0.07 : -0.07, 0, 0.15); return [[-0.07, 0.24], [0.07, 0.24], [n % 2 ? -0.07 : 0.07, 0.07]].map(([a, b]) => { kit.box(q, '#2f2c36', 0.065, 0.085, 0.012, a, b, 0.15); const lit = kit.live(q, a, b, 0.153); kit.box(lit, kit.lit('#ffd98a'), 0.055, 0.075, 0.012); return lit }) })
  kit.box(g, '#8a6a4a', 0.17, 0.27, 0.15, 0.62, 0, -0.3); kit.box(g, '#5a4636', 0.2, 0.02, 0.19, 0.62, 0.27, -0.29); kit.box(g, '#6b5038', 0.1, 0.2, 0.01, 0.62, 0.01, -0.222); kit.ball(g, '#3a2f2c', 0.014, 0.62, 0.17, -0.217)
  const well = kit.live(g, 0.3, 0, 0.12); kit.disk(well, '#8f8a82', 0.12, 0.1, 0, 0, 0, 0.11, 14); kit.disk(well, '#5f6a4a', 0.09, 0.104, 0, 0, 0, 0.09, 14); for (const x of [-0.11, 0.11]) kit.rod(well, '#6b5038', [x, 0, 0], [x, 0.34, 0], 0.013); kit.rod(well, '#6b5038', [-0.13, 0.32, 0], [0.13, 0.32, 0], 0.015); const bucket = kit.live(well); kit.disk(bucket, '#8a6a4a', 0.03, 0.05, 0, 0, 0, 0.036, 10); const rope = kit.live(well, 0, 0.32, 0); kit.rod(rope, '#d9c8a4', [0, -1, 0], [0, 0, 0], 0.004)
  // What seeps from the one to the other. They had not understood that yet.
  const seep = Array.from({ length: 7 }, (_, i) => { const q = kit.live(g, lerp(0.58, 0.36, i / 6), 0.014, lerp(-0.16, 0.08, i / 6)); kit.disk(q, '#6a6b3e', 0.04, 0.004, 0, 0, 0, 0.04, 10); return q })
  const COATS = [['#7a4a5a', 1], ['#4a5a6b', 0], ['#8a6a4a', 1], ['#5a6a4a', 0], ['#6b4a6b', 1]] as const, folk = COATS.map(([c, skirt], i) => { const p = cast(stage, g, c, { skirt: skirt ? c : undefined, trousers: '#3a332e', hat: skirt ? undefined : '#3a332e', scarf: skirt ? '#d9cdb2' : undefined }, SIZE), pail = kit.live(p.arms[1], 0, -0.25, 0); kit.disk(pail, '#8a6a4a', 0.045, 0.08, 0, -0.03, 0, 0.055, 10); return { ...p, pail, i } })
  const pipe = Array.from({ length: 12 }, (_, i) => { const q = kit.live(g, lerp(-0.9, 0.2, i / 11), 0.03, 0.42); kit.rod(q, i % 2 ? '#4a5a66' : '#5a6a76', [-0.052, 0, 0], [0.052, 0, 0], 0.028); return q }), tap = kit.live(g, 0.3, 0, 0.42); kit.rod(tap, '#3f6a7a', [0, 0, 0], [0, 0.26, 0], 0.022); kit.rod(tap, '#3f6a7a', [0, 0.22, 0], [0, 0.22, 0.08], 0.016); kit.ball(tap, '#e2b04a', 0.022, 0, 0.275, 0); const jet = kit.live(tap, 0, 0.21, 0.08); kit.rod(jet, '#a8dcf0', [0, -0.19, 0], [0, 0, 0], 0.01); const pool = kit.live(tap, 0, 0.014, 0.08); kit.disk(pool, '#a8dcf0', 0.08, 0.004, 0, 0, 0, 0.08, 16)
  const year = notice(stage, g, ['1834', '1853', '1861'], 0.14, -0.84, 0.16, 0.36, { bg: '#3a3f49', ink: '#f4ead2' }), eye = kit.live(g)
  /** When each window goes dark. Not all of them do. */
  const OUT = [5.6, 99, 6.6, 7.4, 5.0, 99, 99, 8.2, 6.0, 9.0, 7.0, 99]
  const pose = (t: number) => {
    const live = t > 0; year.say(!live || t < 3.6 ? 0 : t < 11 ? 1 : 2); panes.forEach((q, i) => { const back = 15.4 + (i % 5) * 0.4, k = live ? 1 - ramp(t, OUT[i], OUT[i] + 0.9) + (OUT[i] < 50 ? ramp(t, back, back + 0.8) : 0) : 1; q.visible = k > 0.03; q.scale.setScalar(Math.max(0.01, k)) })
    const dip = live ? hold(t, 1, 2, 2.4, 3.4) : 0; bucket.position.set(0, lerp(0.17, 0.06, dip), 0); rope.scale.y = lerp(0.1, 0.22, dip); seep.forEach((q, i) => show(q, live ? ramp(t, 2 + i * 0.25, 2.6 + i * 0.25) * (1 - ramp(t, 11.6, 13)) : 0))
    // They come for water. Each time there are fewer of them.
    folk.forEach(({ g: q, arms, pail, i }) => { const from = [-0.72, -0.4, -0.06, 0.28, -0.56][i], a = 0.5 + i * 0.35, wx = [0.12, 0.3, 0.46, 0.18, 0.44][i], wz = [0.2, 0.28, 0.18, 0.3, 0.28][i], gone = i === 0 ? 5.4 : i === 2 ? 6.8 : i === 3 ? 7.6 : 99, second = part(t, 8.8, 9), go = stroll(q, t, (gone < 50 ? [[a, from, -0.1], [a + 1.3, wx, wz], [a + 2, wx, wz], [a + 3.2, from, -0.1], [99, from, -0.1]] : [[a, from, -0.1], [a + 1.3, wx, wz], [a + 2, wx, wz], [a + 3.2, from, -0.06], [12.8 + i * 0.1, from, -0.06], [14.2 + i * 0.1, i === 1 ? 0.2 : 0.42, 0.56], [99, i === 1 ? 0.2 : 0.42, 0.56]]) as Key[], t > 14 ? (i === 1 ? 0.6 : -0.6) : t > a + 2.5 ? 0 : 0.2, 8); void second; q.position.y += 0.012; show(q, live ? (gone < 50 ? hold(t, a - 0.1, a + 0.3, a + 3, a + 3.3) : hold(t, a - 0.1, a + 0.3, 99, 100)) : i === 1 ? 1 : 0, SIZE); if (!live) { q.position.set(0.1, 0.012, 0.2); q.rotation.y = 1 } swing(arms, t, go, 8); const bow = gone > 50 ? hold(t, 6.4, 7.4, 10.4, 11.4) : 0; q.rotation.x = 0.22 * bow; arms.forEach((m) => (m.rotation.x -= 0.6 * bow)); pail.visible = bow < 0.1; arms[1].rotation.x -= 0.7 * hold(t, 14.2, 14.6, 17.4, 18) })
    pipe.forEach((q, i) => show(q, live ? ramp(t, 11.2 + i * 0.13, 11.5 + i * 0.13) : 0)); show(tap, live ? ramp(t, 12.8, 13.3) : 0); const flow = live ? ramp(t, 14, 14.3) : 0; jet.visible = flow > 0.02; jet.scale.set(1 + 0.15 * Math.sin(t * 20), Math.max(0.01, flow), 1); show(pool, ramp(t, 14.2, 15.6))
    eye.position.set(-0.08, 0.25, 0.06)
  }
  secret('cholera', g, {
    seconds: 19, solo: true,
    cues: [[0.6, () => sound.tune('57:1 60:1 59:1 57:2', { bpm: 84, voice: 'organ', vol: 0.07 })], [1.9, () => sound.hiss({ from: 500, to: 300, dur: 0.4, vol: 0.06 })], ...[5, 6, 7, 8.2, 9].map((s): Cue => [s, () => sound.note(50, { voice: 'bell', dur: 1.6, vol: 0.09 })]), ...[11.3, 11.7, 12.1, 12.5].map((s): Cue => [s, () => sound.note(55, { voice: 'wood', dur: 0.08, vol: 0.09 })]), [14, () => sound.hiss({ from: 1800, to: 2400, dur: 1.4, vol: 0.06 })], [15.2, () => sound.tune('60:1 64:1 67:1 72:2', { bpm: 92, voice: 'glass', vol: 0.08 })]],
    play: pose, focus: 0.1, look: eye, walk: [[0, 0, 40, 0.78], [5, 0, 38, 0.67], [10.6, 0, 38, 0.67], [14, 4, 41, 0.67], [19, 0, 40, 0.78]], photo: 15.6,
  })
  pose(0); void sparks; void V
}

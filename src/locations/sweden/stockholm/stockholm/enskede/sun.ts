// The sports hall that is the Sun, and what goes round it. It stood on the page of the city first.
import { TAU, hold, hop, lerp, ramp } from '@/engine/ease'
import { show } from '../../../shared'
import type { Object3D } from 'three'
import type { P2 } from '@/engine/kit'
import { V, cast, pop, stroll, swing, type Cue, type Key, type Stage } from '../stage'
import { ground } from './ground'

/** The white globe, which skyview() builds. */
const BALL: P2 = [-0.34, -8.72], SIZE = 0.54
/** While the planets go round, the stage in front of the arena makes room. */
export const aside: Object3D[] = []

export function sun({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, BALL[0], ground(BALL[0], BALL[1]) + 0.01, BALL[1]), S = 0.78 / SIZE; g.scale.setScalar(SIZE); g.rotation.y = -1.4 // in front is the green in the west, where there is room
  const glow = kit.live(g, 0, S * 0.82, 0); kit.ball(glow, kit.lit('#ffcf4a'), S * 1.012); const rays = kit.live(g, 0, S * 0.82, 0); for (let i = 0; i < 14; i++) { const q = kit.group(rays); q.rotation.z = (i / 14) * TAU; kit.cone(q, kit.lit(i % 2 ? '#ffe08a' : '#ffb63a'), 0.13, 0.42, 0, S * 1.08, 0, 5) }
  const orbits = [1.62, 1.78, 1.96, 2.13].map((r, i) => { const q = kit.live(g, 0, 0.012 + i * 0.0006, 0); kit.ring(q, '#fff3cf', r, 0.007).rotation.x = Math.PI / 2; return q })
  /** [radius, size, colour, coat, laps, height over the head]. The sizes are not to scale. The people would have been very hard to find. */
  const LIST: [number, number, string, string, number][] = [[1.62, 0.045, '#a99a8c', '#c8503c', 1.35], [1.78, 0.075, '#f0d08a', '#5a9a6c', 1.1], [1.96, 0.085, '#3f86d8', '#f2c23a', 0.92], [2.13, 0.06, '#d8623a', '#3f7fc0', 0.78], [1.7, 0.2, '#d9a878', '#8a4a7a', 0.62], [1.92, 0.16, '#e8cf96', '#e88a4a', 0.5], [2.08, 0.12, '#9fdde0', '#4a7a8a', 0.42], [2.2, 0.12, '#3f5fd0', '#c97aa0', 0.34]]
  const team = LIST.map(([, size, c, coat], i) => { const p = cast({ kit }, g, coat, { trousers: '#3a4660', skirt: i % 3 === 1 ? coat : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4] }, 0.58), ball = kit.live(p.g, 0, 0.56 + size * 1.7, 0), s = size * 1.7; kit.ball(ball, c, s); if (i === 2) { for (const [a, b] of [[0.4, 0.5], [2.4, -0.2], [4, 0.3]]) kit.ball(ball, '#6fae5a', s * 0.5, Math.cos(a) * s * 0.6, b * s, Math.sin(a) * s * 0.6) } if (i === 4) for (const y of [-0.45, 0, 0.42]) kit.ring(ball, y ? '#b8764a' : '#f1dcc0', s * Math.sqrt(1 - y * y) + 0.001, s * 0.09, 0, y * s, 0).rotation.x = Math.PI / 2; if (i === 5) { const r = kit.ring(ball, '#cbb07a', s * 1.55, s * 0.13); r.rotation.set(Math.PI / 2 - 0.35, 0, 0); r.scale.z = 0.2 } return { ...p, ball } })
  const boss = cast({ kit }, g, '#f4f1ea', { trousers: '#3a3f49', hair: '#d9d5cc' }, 0.62), chart = kit.live(boss.arms[0], 0, -0.16, 0.04); kit.box(chart, '#fbf4de', 0.13, 0.17, 0.008); for (let i = 0; i < 3; i++) kit.ring(chart, '#3f7fc0', 0.018 + i * 0.018, 0.003, 0, 0.085, 0.006)
  const pluto = cast({ kit }, g, '#7a8fb8', { trousers: '#6b5a4c', hat: '#e0503c' }, 0.58), rock = kit.live(pluto.arms[1], 0, -0.17, 0.05); kit.ball(rock, '#e9d9c6', 0.045); const pack = kit.live(pluto.g); kit.box(pack, '#c8402f', 0.15, 0.19, 0.09, 0, 0.17, -0.12); kit.rod(pack, '#5a9a6c', [-0.09, 0.39, -0.12], [0.09, 0.39, -0.12], 0.035); const map = kit.live(pluto.arms[0], 0, -0.15, 0.05); kit.box(map, '#fbf4de', 0.16, 0.12, 0.006, 0, -0.06, 0)
  const pin = kit.live(g), eye = kit.live(g); kit.rod(pin, '#6d4f38', [0, 0, 0], [0, 0.34, 0], 0.014); kit.cut(pin, '#fbf4de', [[-0.12, 0], [0.12, 0], [0.19, 0.045], [0.12, 0.09], [-0.12, 0.09]], 0.014, 0.04, 0.23, 0.01); kit.box(pin, '#3a4660', 0.12, 0.012, 0.004, 0.02, 0.268, 0.021)
  const pose = (t: number) => {
    const live = t > 0, hot = live ? hold(t, 1.2, 2.4, 17.4, 18.4) : 0; for (const o of aside) { o.userData.y ??= o.position.y; o.position.y = o.userData.y - (live ? 9 : 0) } glow.visible = rays.visible = hot > 0.02; glow.scale.setScalar(0.9 + 0.1 * hot + 0.006 * Math.sin(t * 5)); rays.scale.setScalar(0.75 + 0.25 * hot + 0.03 * Math.sin(t * 4)); rays.rotation.z = t * 0.12; orbits.forEach((q, i) => show(q, live ? hold(t, 2 + i * 0.15, 2.5 + i * 0.15, 17.2, 17.8) : 0))
    // Each to their own place, and round we go. The small ones are quick.
    team.forEach(({ g: q, arms, ball }, i) => { const [r, , , , laps] = LIST[i], from = 2.4 + i * 0.42, a = Math.PI / 2 + 0.35 - Math.max(0, t - from) * laps * 0.42 + i * 0.05, s = live ? hold(t, from, from + 0.4, 17.6 + i * 0.05, 18 + i * 0.05) : 0; show(q, s, 0.58); q.position.set(Math.cos(a) * r, 0.014 + 0.012 * Math.abs(Math.sin(t * 11 + i)), Math.sin(a) * r); q.rotation.y = Math.atan2(Math.sin(a), -Math.cos(a)); arms.forEach((m, k) => { m.rotation.x = -2.95; m.rotation.z = (k ? -1 : 1) * 0.12 }); ball.rotation.y = t * 2; if (i === 4) ball.position.y = 0.56 + 0.34 + 0.02 * Math.sin(t * 9) })
    const show1 = stroll(boss.g, t, [[0.2, -0.9, 2.3], [1.1, -0.42, 2.12], [99, -0.42, 2.12]], t > 8.3 && t < 16.5 ? 1.3 : 0.4, 11); show(boss.g, live ? hold(t, 0.2, 0.5, 17.9, 18.3) : 0, 0.62); swing(boss.arms, t, show1, 11); const wave = hold(t, 1.2, 1.4, 2, 2.2) + hold(t, 2.5, 2.7, 6, 6.3), further = hold(t, 9.2, 9.4, 13, 13.3); boss.arms[0].rotation.x -= 1.2; boss.arms[1].rotation.x -= wave * (2.3 + 0.4 * Math.sin(t * 7)) + further * (1.8 + 0.3 * Math.sin(t * 6)); boss.arms[1].rotation.z = 0.4 * further
    // Last of all comes Pluto. A bit further. No, further. Has he got a warm hat?
    const go = stroll(pluto.g, t, [[7.6, -1.5, 2.55], [8.4, -0.08, 2.2], [9.6, -0.08, 2.2], [10.2, 0.32, 2.28], [10.8, 0.32, 2.28], [11.3, 0.7, 2.2], [13, 0.7, 2.2], [17.6, 1.7, 3.3], [99, 1.7, 3.3]] as Key[], t < 13 ? -1.35 : 0.3, 11); show(pluto.g, live ? hold(t, 7.6, 7.9, 17.2, 17.7) : 0, 0.58); swing(pluto.arms, t, go, 11); pluto.arms[1].rotation.x = -1.5 + 0.1 * Math.sin(t * 8); const read = hold(t, 11.5, 11.8, 12.6, 12.9); map.visible = read > 0.02; pluto.arms[0].rotation.x -= 1.5 * read; pack.visible = t > 12.3; pack.scale.setScalar(Math.max(0.001, pop(t, 12.3, 12.7))); pluto.g.position.y += 0.08 * hop(t, 12.35, 12.7)
    show(pin, live ? pop(t, 11.6, 12) * (1 - ramp(t, 17.8, 18.2)) : 0); pin.position.set(1.04, 0.01, 2.2); pin.rotation.y = 0.2
    eye.position.set(lerp(0, 0.35, hold(t, 8, 9.2, 13.5, 15)), lerp(0.95, 0.4, hold(t, 7.6, 9, 13.2, 15)), lerp(0.4, 1.7, hold(t, 7.6, 9, 13.2, 15)))
  }
  const NOTES = [84, 81, 79, 76, 60, 64, 67, 71]
  act('globen', g, {
    seconds: 18.6, solo: true,
    cues: [[1.2, () => { sound.tune('60:.5 67:.5 72:.5 76:2', { bpm: 130, voice: 'brass', vol: 0.11 }); sparks.burst(g.localToWorld(V(0, 2.2, 0.6)), { n: 22, colors: ['#ffe08a', '#ffb63a', '#ffffff'], up: 0.9, speed: 1 }) }], ...NOTES.map((n, i): Cue => [2.5 + i * 0.42, () => sound.note(n, { voice: i === 4 || i === 5 ? 'organ' : 'glass', dur: 0.5, vol: 0.1 })]), [6.2, () => sound.tune('72:1 76:1 79:1 84:2', { bpm: 150, voice: 'glass', vol: 0.06 })], [8.4, () => sound.tune('76:.4 79:.6', { bpm: 170, voice: 'organ', vol: 0.09 })], [9.3, () => sound.tune('67:.4 69:.4', { bpm: 170, voice: 'brass', vol: 0.08 })], [10.6, () => sound.tune('69:.4 71:.4', { bpm: 170, voice: 'brass', vol: 0.08 })], [11.9, () => sound.tune('71:.4 74:.4 r:.6 60:1', { bpm: 170, voice: 'brass', vol: 0.09 })], [13.2, () => sound.tune('60:.5 62:.5 64:.5 67:.5 64:.5 67:.5 72:1 71:.5 67:.5 64:.5 62:.5 60:1', { bpm: 140, voice: 'organ', vol: 0.1 })]],
    play: pose, focus: 0.23, look: eye, walk: [[0, -104, 28, 0.62], [7.4, -104, 32, 0.62], [9, -98, 32, 0.34], [13, -98, 32, 0.34], [15.4, -104, 36, 0.62], [18.6, -104, 36, 0.62]], photo: 7,
  })
  pose(0)
}

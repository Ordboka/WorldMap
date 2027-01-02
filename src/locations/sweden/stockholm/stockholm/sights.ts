import { TAU, dice, hold, hop, lerp, ramp } from '@/engine/ease'
import { show } from '../../shared'
import { BRICK, GOLD, STONE, cityHall } from './models'
import { G, HALL, type Ground } from './land'
import { queue } from './queue'
import { V, cast, pop, stroll, swing, type Cue, type Key, type Stage } from './stage'
import { race } from './race'
import { toll } from './toll'
import { winter } from './winter'

export function sights(stage: Stage, ground: Ground) { hall(stage); race(stage, ground); queue(stage, ground); toll(stage, ground); winter(stage, ground) }

// ---------- red, after all ----------
function hall({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, HALL[0], G, HALL[1]); cityHall(kit, g); kit.box(g, '#cbbda6', 2.6, 0.014, 0.8, 0.1, 0, 0.9)
  // The Blue Hall, brought out on the quay: a wall of bricks with arches, and the staircase.
  const room = kit.live(g, -0.08, 0, 0.62), W = 1.9, H = 0.78; kit.box(room, '#d9cfc4', W, 0.022, 0.8, 0, 0, 0.4); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) kit.box(room, '#c4b6ab', W / 6 - 0.01, 0.003, 0.22, -W / 2 + (i + 0.5) * (W / 6), 0.022, 0.12 + j * 0.24)
  kit.box(room, BRICK, W, H, 0.06, 0, 0, 0); for (let y = 0; y < 13; y++) for (let i = 0; i < 9; i++) if (dice(i, y) > 0.45) kit.box(room, ['#b85a42', '#8f3f2d', '#a9503a'][Math.floor(dice(y, i) * 3)], 0.11, 0.032, 0.064, -W / 2 + 0.12 + i * 0.205 + (y % 2) * 0.07, 0.03 + y * 0.056, 0)
  kit.box(room, STONE, W + 0.04, 0.03, 0.09, 0, H, 0); for (let i = 0; i < 6; i++) { const x = 0.02 + i * 0.165; kit.box(room, kit.lit('#ffdf9a'), 0.08, 0.1, 0.07, x, 0.58, 0); kit.box(room, '#4a2a22', 0.09, 0.17, 0.066, x, 0.27, 0); kit.disk(room, '#4a2a22', 0.045, 0.066, x, 0.44, -0.033, 0.045, 12).rotation.x = Math.PI / 2 }
  for (let i = 0; i < 9; i++) kit.box(room, i % 2 ? '#ece5da' : '#f6f1e8', 0.07, 0.03 + i * 0.032, 0.24, -0.28 - i * 0.07, 0.022, 0.15); kit.box(room, '#f6f1e8', 0.06, 0.03 + 9 * 0.032, 0.24, -0.92, 0.022, 0.15)
  const blue = kit.live(room, 0.2, 0, 0.033); for (let i = 0; i < 8; i++) kit.box(blue, i % 2 ? '#2f6fc0' : '#3a7ccc', 0.06, 0.2 + 0.06 * dice(i, 3), 0.006, -0.2 + i * 0.054, 0.06 + 0.03 * dice(i, 1), 0)
  const table = kit.live(room, 0.22, 0, 0.46); kit.box(table, '#ffffff', 1.1, 0.012, 0.17, 0, 0.105, 0); kit.box(table, '#f1ede4', 1.08, 0.105, 0.15, 0, 0, 0); for (let i = 0; i < 5; i++) { kit.rod(table, GOLD, [-0.44 + i * 0.22, 0.115, 0], [-0.44 + i * 0.22, 0.2, 0], 0.005); kit.ball(table, kit.lit('#ffd27a'), 0.011, -0.44 + i * 0.22, 0.208, 0); kit.ball(table, ['#e8839a', '#f2c23a'][i % 2], 0.02, -0.34 + i * 0.2, 0.125, 0) }
  const guests = Array.from({ length: 12 }, (_, i) => { const lady = i % 2 === 0, c = cast({ kit }, room, lady ? ['#3f8a8a', '#c8405a', '#e0a83a', '#7a4a9a', '#4a78c0', '#d9729a'][i / 2] : '#1d1d25', { skirt: lady ? ['#3f8a8a', '#c8405a', '#e0a83a', '#7a4a9a', '#4a78c0', '#d9729a'][i / 2] : undefined, trousers: '#1d1d25', hair: ['#e2c07a', '#8a5a3a', '#c9c5c0', '#4a3528'][i % 4] }, 0.42); if (!lady) kit.box(c.g, '#ffffff', 0.05, 0.1, 0.01, 0, 0.2, 0.075); else kit.ring(c.g, GOLD, 0.05, 0.008, 0, 0.5, 0).rotation.x = Math.PI / 2; return c })
  const architect = cast({ kit }, room, '#6f6350', { trousers: '#4a4238', hair: '#d9d5cc' }, 0.5), roll = kit.live(architect.arms[0], 0, -0.15, 0.03); kit.rod(roll, '#f6f1e2', [-0.09, 0, 0], [0.09, 0, 0], 0.018); const painter = cast({ kit }, room, '#f4f1e6', { trousers: '#f4f1e6', hat: '#3a7ccc' }, 0.5), brush = kit.live(painter.arms[1], 0, -0.16, 0.02); kit.rod(brush, '#c98a4a', [0, 0, 0], [0, 0, 0.14], 0.008); kit.box(brush, '#3a7ccc', 0.05, 0.02, 0.05, 0, -0.01, 0.16)
  const bucket = kit.live(room); kit.disk(bucket, '#c9ccd0', 0.035, 0.07, 0, 0, 0, 0.04, 12); kit.disk(bucket, '#3a7ccc', 0.036, 0.004, 0, 0.066, 0, 0.036, 12); const cloth = kit.live(architect.arms[1], 0, -0.15, 0.04); kit.box(cloth, '#ffffff', 0.09, 0.02, 0.07)
  const waiters = Array.from({ length: 6 }, (_, i) => { const c = cast({ kit }, room, '#ffffff', { trousers: '#1d1d25', hair: ['#8a5a3a', '#e2c07a', '#4a3528'][i % 3] }, 0.44), tray = kit.live(c.g, 0, 0.5, 0.05), last = i === 5; kit.disk(tray, '#e9ecef', 0.11, 0.014, 0, 0, 0, 0.11, 16); kit.lathe(tray, last ? '#5a9ae8' : '#fff4dc', [[0.07, 0], [0.075, 0.05], [0.05, 0.11], [0, 0.14]], 0, 0.014, 0, 12); kit.ball(tray, last ? '#2f6fc0' : '#e0405a', 0.022, 0, 0.16, 0); const star = kit.live(tray, 0, 0.24, 0); kit.ball(star, kit.lit('#fff2b0'), 0.018); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; kit.rod(star, kit.lit('#ffe08a'), [0, 0, 0], [Math.cos(a) * 0.07, Math.sin(a) * 0.07, 0], 0.004) } return { c, tray, star } })
  const chair = kit.live(room, 0.86, 0.022, 0.46); kit.box(chair, '#8a4a34', 0.09, 0.07, 0.09); kit.box(chair, '#8a4a34', 0.015, 0.17, 0.09, 0.05, 0, 0); const eye = kit.live(room)
  const seat = (i: number) => -0.23 + Math.floor(i / 2) * 0.18
  const pose = (t: number) => {
    const live = t > 0, on = live ? ramp(t, 0.1, 1.1) * (1 - ramp(t, 17.4, 18.3)) : 0; room.visible = on > 0.12; room.scale.set(1, Math.max(0.001, on), 1)
    blue.visible = t > 1.9; const wiped = ramp(t, 5.2, 6.8); blue.scale.set(Math.max(0.001, ramp(t, 1.9, 3.4) * (1 - wiped)), 1, 1); blue.position.x = lerp(0, 0.2, ramp(t, 1.9, 3.4)) + 0.2 * wiped
    // One of them has a bucket and a job. The other has just looked at the bricks.
    const paint = hold(t, 1.8, 2, 3.4, 3.6), sad = hold(t, 4.3, 4.6, 7.4, 7.8), away = stroll(painter.g, t, [[1, 0.0, 0.2], [1.9, 0.0, 0.12], [3.5, 0.4, 0.12], [4.6, 0.4, 0.12], [5.1, 0.62, 0.22], [7, 0.62, 0.22], [8.2, 1.1, 0.4], [13.4, 1.1, 0.4], [14.4, 0.88, 0.58], [14.7, 0.84, 0.47], [99, 0.84, 0.47]] as Key[], t < 4 ? Math.PI : t < 7.5 ? -0.8 : t < 14 ? -1 : -Math.PI / 2, 9)
    show(painter.g, live ? hold(t, 0.9, 1.2, 8, 8.2) + hold(t, 13.3, 13.6, 99, 100) : 0, 0.5); painter.g.rotation.x = 0.25 * sad; swing(painter.arms, t, away && t > 3.6, 10); painter.arms[1].rotation.x += -2.1 * paint + 0.6 * Math.sin(t * 9) * paint - 1.6 * hold(t, 15.6, 15.9, 17.4, 17.6) * (0.75 + 0.25 * Math.sin(t * 9)); brush.visible = t < 8.2; if (t > 14.6) painter.g.position.y = 0.05
    bucket.visible = live && t < 8.2; bucket.position.set(t < 5 ? 0.12 : painter.g.position.x + 0.07, t < 5 ? 0.024 : 0.05, t < 5 ? 0.2 : painter.g.position.z + 0.02)
    const rush = stroll(architect.g, t, [[2.9, -0.9, 0.62], [4.1, 0.14, 0.24], [5.1, 0.14, 0.24], [5.3, 0.05, 0.12], [6.8, 0.4, 0.12], [7.5, 0.4, 0.12], [9.2, -0.75, 0.6], [99, -0.75, 0.6]] as Key[], t < 5.1 ? 1.2 : t < 7.6 ? Math.PI : 0.5, 13); show(architect.g, live ? hold(t, 2.8, 3.1, 99, 100) : 0, 0.5); swing(architect.arms, t, rush && t < 5, 13); const stop = hold(t, 3.4, 3.7, 4.6, 4.9), rub = hold(t, 5.2, 5.4, 6.8, 7), hug = hold(t, 6.9, 7.1, 7.5, 7.7); architect.arms.forEach((m, k) => (m.rotation.x -= (2.7 + 0.3 * Math.sin(t * 15 + k)) * stop + (k ? (1.8 + 0.4 * Math.sin(t * 14)) * rub : 0) + 1.5 * hug)); cloth.visible = t > 5.1 && t < 7; roll.visible = t < 5.1 || t > 7.6
    show(table, live ? ramp(t, 7.8, 8.6) : 0); show(chair, live ? pop(t, 13.5, 14) : 0)
    guests.forEach(({ g: q, arms }, i) => { const back = i % 2, s = live ? pop(t, 8.5 + i * 0.09, 9 + i * 0.09) : 0; show(q, s, 0.42); q.position.set(seat(i) + (back ? 0.05 : 0), 0.03 + 0.05 * hop(t, 15.4 + i * 0.05, 15.8 + i * 0.05), 0.46 + (back ? -0.14 : 0.14)); q.rotation.y = (back ? 0 : Math.PI) + 0.5 * Math.sin(t * 1.3 + i * 2) * (1 - hold(t, 10.3, 10.6, 15, 15.4)) + (back ? -1 : 1) * 0.7 * hold(t, 10.3, 10.6, 12.4, 12.8); arms.forEach((m, k) => { m.rotation.x = -0.6 - (0.9 + 0.5 * Math.sin(t * 13 + i + k * Math.PI)) * hold(t, 15.2, 15.5, 17, 17.3); m.rotation.z = 0 }) })
    // Down the stairs, in step, on the last chord.
    waiters.forEach(({ c, tray, star }, i) => { const d = 0.42 * i, a = 10 + d, end = i === 5 ? 0.7 : seat(i * 2) + 0.05, key: Key[] = [[a, -0.9, 0.17, 0.32], [a + 1.3, -0.24, 0.17, 0.03], [a + 1.6, -0.2, 0.74, 0.02], [a + 1.6 + (end + 0.2) * 1.2, end, 0.76, 0.02], [99, end, 0.76, 0.02]], go = stroll(c.g, t, key, i === 5 ? 0.9 : Math.PI, 13); show(c.g, live ? hold(t, a - 0.2, a + 0.1, 99, 100) : 0, 0.44); swing(c.arms, t, false); c.arms.forEach((m, k) => { m.rotation.x = -2.9; m.rotation.z = (k ? -1 : 1) * 0.1 }); void go; star.rotation.z = t * 7 + i; show(star, t < 17 ? 1 + 0.35 * Math.sin(t * 23 + i) : 0); const give = i === 5 ? ramp(t, 14.9, 15.5) : 0; tray.position.set(0, 0.5 - 0.16 * give, 0.05 + 0.16 * give) })
    eye.position.set(lerp(0.15, 0.05, ramp(t, 8, 9.5)), 0.24, 0.3)
  }
  act('cityhall', g, {
    seconds: 18.4,
    cues: [[0.2, () => sound.glide(120, 260, { dur: 0.9, vol: 0.06 })], ...[2, 2.45, 2.9, 3.3].map((s): Cue => [s, () => sound.hiss({ from: 1500, to: 700, dur: 0.25, vol: 0.05 })]), [3.5, () => sound.tune('76:.3 76:.3 r:.1 76:.6', { bpm: 220, voice: 'organ', vol: 0.09 })], [4.6, () => sound.tune('55:.6 52:1', { bpm: 130, voice: 'brass', vol: 0.09 })], ...[5.4, 5.8, 6.2, 6.6].map((s): Cue => [s, () => sound.hiss({ from: 900, to: 1800, dur: 0.18, vol: 0.04 })]), [7, () => sound.tune('60:.5 64:.5 67:1', { bpm: 160, voice: 'glass', vol: 0.09 })], [8.7, () => sound.tune('79:.2 81:.2 79:.2 83:.2 79:.2 81:.2', { bpm: 150, voice: 'glass', vol: 0.05 })],
      [10, () => sound.tune('55:.5 60:.5 60:.5 64:.5 62:.5 60:.5 64:.5 67:1 65:.5 64:.5 62:.5 65:.5 64:.5 60:1.5', { bpm: 190, voice: 'brass', vol: 0.12 })], [15.3, () => { sound.tune('67:.5 72:.5 76:1.5', { bpm: 190, voice: 'brass', vol: 0.12 }); sparks.burst(room.localToWorld(V(0.8, 0.35, 0.5)), { n: 18, colors: ['#5a9ae8', '#ffffff', '#ffe08a'], up: 0.8, speed: 0.6 }) }], ...Array.from({ length: 10 }, (_, i): Cue => [15.5 + i * 0.13, () => sound.hiss({ from: 2400, to: 1600, dur: 0.05, vol: 0.045 })])],
    play: pose, focus: 0.13, look: eye, walk: [[0, -4, 24, 0.76], [7.5, -4, 24, 0.76], [9.4, 0, 28, 0.78], [18.4, 8, 30, 0.8]], photo: 13.6,
  })
  pose(0)
}

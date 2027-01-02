import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, onLand, steer } from '@/engine/stagecraft'
import { ground } from '../ground'
import { ICE, county, floor, hush, lay, local, reach, repaint, spread, track } from '../stage'

export const title = 'Six mice and a stamp'
const AT: [number, number] = [10.6, 12.35], YAW = 40, WIDE = 12.8

/** A mouse of about 1 long, nose towards +x. */
function mouse(kit: Kit, p: T.Object3D, fur: string) {
  const g = kit.live(p), b = kit.live(g, 0, 0.19, 0), head = kit.live(b, 0.27, 0.04, 0)
  kit.ball(b, fur, 0.32, -0.05, 0, 0, 0.19, 0.2); kit.ball(b, '#efe6e2', 0.22, 0, -0.06, 0, 0.13, 0.15); kit.ball(head, fur, 0.18, 0.02, 0, 0, 0.14, 0.14); kit.cone(head, fur, 0.1, 0.17, 0.12, -0.01, 0, 9).rotation.z = -Math.PI / 2; kit.ball(head, '#ff9fae', 0.034, 0.29, -0.01, 0)
  for (const s of [-1, 1]) { const e = kit.ball(head, fur, 0.115, -0.05, 0.15, s * 0.12, 0.115, 0.03); e.rotation.y = s * -0.5 + Math.PI / 2; const i = kit.ball(head, '#ffb3bd', 0.08, -0.03, 0.15, s * 0.12, 0.08, 0.03); i.rotation.y = e.rotation.y; kit.ball(head, '#1d1722', 0.026, 0.13, 0.055, s * 0.088) }
  const tail = kit.live(b, -0.34, -0.06, 0); kit.tube(tail, '#e8a0a6', [[0, 0, 0], [-0.14, -0.03, 0.05], [-0.28, -0.02, -0.05], [-0.42, 0.03, 0.03]], 0.02)
  const feet = [-1, 1].flatMap((s) => [-0.18, 0.14].map((x) => { const f = kit.live(g, x, 0.03, s * 0.11); kit.ball(f, '#ffb3bd', 0.045, 0.02, 0, 0, 0.03); return f }))
  return { g, b, head, tail, feet }
}

export default defineFinale({
  text: 'After three days in salt water, a Västerbotten cheese lies and rests for eighteen days, and every day somebody comes and turns it. More than a year later it is judged by smell, taste, texture and looks. Only a cheese that passes may carry the name.',
  source: 'https://sv.wikipedia.org/wiki/V%C3%A4sterbottensost',

  // In Burträsk the cheese master nods off, and six mice open the cellar. They had one cheese in mind. All of them come, down the real hills and into the sea, which is salt water after all. He goes after them from letter to letter, and two of the mice pretend to be the dots of the Ä.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), C = land.spot('cheese')
    const OPEN = 2.5, ROLL = 2.9, DONE = 9.6, WAKE = 10.2, RUN = 10.7, THERE = 13.7, STAMP = 15.5, END = 18.9
    hush(stage)
    const DOOR = V(C.x - 0.72, 0, C.z + 0.12), SEAT = V(C.x - 0.2, 0, C.z + 0.66); for (const p of [DOOR, SEAT]) p.y = floor(p.x, p.z)
    const slope = track(lay([[DOOR.x - 0.05, DOOR.z - 0.1], [DOOR.x + 0.02, DOOR.z + 0.5], [11.55, 4.1], [12.2, 4.95], [12.75, 5.85], [13.1, 6.8], [13.15, 7.7]], (x, z) => Math.max(0.03, floor(x, z)))), LONG = slope.long, SEA = slope.at(LONG)
    const name = onLand(stage, 'VÄSTERBOTTEN', () => 0.035, { at: AT, wide: WIDE, yaw: YAW }), S = name.size, FACE = (YAW * Math.PI) / 180, R = 0.082 * S, THICK = 0.075

    // ---------- every cheese knows its place ----------
    const flat = name.strokes.filter((s) => s.long > 0.1), spots = flat.flatMap((s) => { const n = Math.max(1, Math.round((s.long - 0.02) / 0.155)); return Array.from({ length: n + 1 }, (_, k) => { const p = s.at(k / n); return { x: p.x, y: p.y, letter: s.letter } }) }), goals = spots.filter((g, i) => !spots.slice(0, i).some((o) => Math.hypot(o.x - g.x, o.y - g.y) < 0.1)), DOTS = name.strokes.filter((s) => s.letter === 1 && s.long < 0.1).map((s) => ({ ...s.at(0.5), letter: 1 }))
    goals.sort((a, b) => a.x - b.x); const N = goals.length + 2, wheels = [...DOTS, ...goals].map((g, i) => { const k = i < 2 ? 0.02 + 0.03 * i : (i - 2) / (N - 2), to = name.put(g.x, g.y).clone(), sea = to.distanceTo(SEA), start = i < 2 ? ROLL + 0.5 + 0.28 * i : ROLL + 4.3 * k ** 0.92; return { ...g, to, sea, start, stop: Math.max(start + 2.6, start + 1.5 + (LONG + sea) / 5.2), side: (dice(i, 1) - 0.5) * 0.34, size: i < 2 ? 1.12 : 1 } }); const last = Math.max(...wheels.map((w) => w.stop)); for (const w of wheels) w.stop = lerp(w.start + 1.9, DONE, (w.stop - ROLL - 1.9) / (last - ROLL - 1.9))
    const pile = crowd(root, mould((g) => { kit.disk(g, '#e39b2e', R, THICK, 0, -THICK / 2, 0, R, 18); kit.disk(g, '#ffdf6e', R * 0.86, THICK + 0.008, 0, -THICK / 2 - 0.004, 0, R * 0.86, 18) }), N); pile.mesh.castShadow = true
    /** Where cheese `i` is, how flat it lies, and which way it goes. */
    const roll = (i: number, t: number, out: T.Vector3) => { const w = wheels[i], k = part(t, w.start, w.stop), m = (LONG + w.sea) * (0.75 * k + 0.25 * k * k * (3 - 2 * k)); if (m < LONG) { slope.at(m, out); const a = slope.turn(m); out.x += Math.sin(a) * w.side; out.z += Math.cos(a) * w.side; out.y = Math.max(0.03, floor(out.x, out.z)) + 0.1 * Math.abs(Math.sin(m * 2.3 + i)) * hold(m, 0.3, 0.8, LONG - 1, LONG) } else { const f = Math.min(1, (m - LONG) / w.sea), a = slope.turn(LONG); out.set(SEA.x + Math.sin(a) * w.side, 0.035, SEA.z + Math.cos(a) * w.side).lerp(w.to, f) } return { m, down: part(m, LONG - 0.9, LONG - 0.3), k } }

    // ---------- trees and ice make room ----------
    const map = county(stage), clock = { value: 0 }, close = reach([...slope.pts.map((p): [number, number, number] => [p.x, p.z, 1.6]), ...spread(name.strokes, name.put, (i, k) => 3.6 + 3.6 * (name.strokes[i].at(k).x / name.wide + 0.5))], 0.9)
    // And one small skerry, which would stand in the T.
    repaint(stage, map, clock, {}, { shape: 'if(home.z<.5&&distance(position.xz,vec2(13.,9.8))<1.1)transformed.y-=.5*smoothstep(3.,4.5,clock);', gone: map.aside((x, z, kind) => { const { far, at } = close(x, z); return far < (kind === ICE ? 0.62 : 0.42) || Math.hypot(x - SEAT.x, z - SEAT.z) < 0.45 ? Math.max(0, at) : -1 }) })

    // ---------- the cellar ----------
    const cellar = kit.live(root, DOOR.x, DOOR.y, DOOR.z); kit.ball(cellar, '#fdf1f4', 0.42, 0, 0, -0.16, 0.36, 0.34); kit.box(cellar, '#fffaf0', 0.36, 0.33, 0.05, 0, 0, 0.13); kit.box(cellar, '#241a20', 0.29, 0.29, 0.02, 0, 0, 0.152); const door = kit.live(cellar, -0.145, 0, 0.165); kit.box(door, '#9b3a2c', 0.29, 0.29, 0.02, 0.145, 0, 0); for (const y of [0.05, 0.21]) kit.box(door, '#7a2a20', 0.27, 0.02, 0.03, 0.145, y, 0); kit.ball(door, '#f0c04a', 0.018, 0.25, 0.14, 0.018)

    // ---------- the master ----------
    const K = 0.76, man = local(kit, root, '#fdfcf8', { trousers: '#7f97b8', hair: '#8a6a4c' }), g = man.g; g.scale.setScalar(K); kit.lathe(g, '#ffffff', [[0.1, 0], [0.105, 0.03], [0.085, 0.06], [0.1, 0.13], [0.06, 0.17], [0, 0.175]], 0, 0.475, -0.01, 12); kit.ball(g, '#8a6a4c', 0.055, 0, 0.392, 0.078, 0.018, 0.02); kit.box(g, '#4f86c6', 0.15, 0.17, 0.012, 0, 0.15, 0.103)
    const stool = kit.live(root, SEAT.x, SEAT.y, SEAT.z - 0.02); kit.disk(stool, '#8f6540', 0.11, 0.03, 0, 0.1, 0); for (let i = 0; i < 3; i++) kit.rod(stool, '#8f6540', [Math.cos(i * 2.1) * 0.1, 0, Math.sin(i * 2.1) * 0.1], [Math.cos(i * 2.1) * 0.05, 0.11, Math.sin(i * 2.1) * 0.05], 0.013)
    const stamp = kit.live(man.arms[1], 0.02, -0.21, 0.03); kit.disk(stamp, '#b8322c', 0.075, 0.035, 0, -0.1, 0, 0.07, 14); kit.disk(stamp, '#5b3a2c', 0.02, 0.09, 0, -0.07, 0); kit.ball(stamp, '#5b3a2c', 0.033)
    const zz = [0, 1, 2].map((i) => { const z = kit.live(root), u = 0.032 + i * 0.01; for (const y of [0, u * 1.6]) kit.box(z, '#3f5fa5', u * 2, 0.014, 0.01, 0, y, 0); kit.box(z, '#3f5fa5', u * 2.4, 0.014, 0.01, 0, u * 0.8, 0).rotation.z = 0.68; return z })
    // From letter to letter, always on a cheese near the middle.
    const mid = (l: number) => { const own = wheels.filter((w, i) => i > 1 && w.letter === l), c = (Math.min(...own.map((w) => w.x)) + Math.max(...own.map((w) => w.x))) / 2; return own.reduce((a, b) => (Math.hypot(b.x - c, b.y + 0.1) < Math.hypot(a.x - c, a.y + 0.1) ? b : a)) }, APEX = wheels.filter((w, i) => i > 1 && w.letter === 1).reduce((a, b) => (b.y > a.y ? b : a)), HOPS = [...[11, 10, 9, 8, 7, 6, 5, 4, 3, 2].map((l) => mid(l).to), APEX.to], SHORE = RUN + 1, STEP = (THERE - SHORE) / HOPS.length

    // ---------- six mice ----------
    const M = 0.31, seats = [0, 1, ...[0.2, 0.42, 0.63, 0.86].map((k) => 2 + Math.round(k * (N - 3)))], crew = ['#8f8790', '#a98f78', '#77707e', '#b3a29a', '#8a7a6c', '#9a92a4'].map((c, i) => ({ ...mouse(kit, root, c), on: seats[i], hid: V(DOOR.x - 0.55 - 0.1 * i, 0, DOOR.z + 0.1 + 0.09 * i), wait: V(DOOR.x + [0.24, -0.3, -0.42, -0.24, -0.5, -0.36][i], 0, DOOR.z + [0.36, 0.3, 0.44, 0.52, 0.62, 0.74][i]) }))
    const seal = kit.live(crew[0].b, -0.08, 0.195, 0); kit.ring(seal, '#c8202c', 0.12, 0.024).rotation.x = Math.PI / 2; for (const [x, z, l, a] of [[-0.035, 0.02, 0.09, 0.8], [0.03, 0, 0.15, -0.8]]) kit.box(seal, '#c8202c', l, 0.02, 0.03, x, -0.005, z).rotation.y = a

    const p = V(), w = V(), v = V(), q = new T.Quaternion(), q2 = new T.Quaternion(), flatQ = new T.Quaternion(), side = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2), spin = new T.Quaternion(), Z = V(0, 0, 1), UP = V(0, 1, 0), home: [number, number, number] = [SEAT.x - 0.28, SEAT.y + 0.25, SEAT.z - 0.1], all: [number, number, number] = [AT[0] - 1.05, 0.2, AT[1] - 1.25], dotsAt: [number, number, number] = [APEX.to.x, 0.2, APEX.to.z]
    const place = (t: number, out: T.Vector3) => { if (t < RUN) return out.copy(SEAT); if (t < SHORE) { const k = part(t, RUN, SHORE); slope.at(lerp(0.7, LONG, k), out); return out.lerp(SEAT, 1 - ramp(k, 0, 0.18)) } const u = (t - SHORE) / STEP, i = Math.min(HOPS.length - 1, Math.floor(u)), k = Math.min(1, u - i); out.lerpVectors(i ? HOPS[i - 1] : SEA, HOPS[i], ramp(k, 0.05, 0.85)); out.y = 0.075 + 0.26 * hop(k, 0.05, 0.85); return out }
    const squeak = (at: number, vol = 0.04): Cue => [at, () => sound.glide(1500 + 300 * dice(at, 1), 2300, { dur: 0.09, vol })], plop = (i: number): Cue => { const c = wheels[i], at = c.start + (c.stop - c.start) * (LONG / (LONG + c.sea)); return [at, () => { sound.glide(280 + 9 * (i % 20), 150, { dur: 0.1, vol: 0.06, type: 'triangle' }); sparks.burst(V(SEA.x, 0.05, SEA.z - 0.3), { n: 5, colors: ['#d9f3fb', '#ffffff'], up: 1, speed: 0.6, size: 0.03, life: 0.6 }) }] }
    return {
      seconds: END,
      cues: [
        ...beat(0.7, 1.1, 2, () => sound.glide(90, 66, { dur: 0.5, type: 'sawtooth', vol: 0.05 })), ...beat(1.3, 0.13, 7, (i) => sound.note([88, 91, 86, 93, 90, 95, 91][i], { voice: 'wood', dur: 0.05, vol: 0.05 })), [OPEN - 0.2, () => sound.glide(420, 640, { dur: 0.4, vol: 0.05 })], squeak(OPEN + 0.2), squeak(ROLL + 0.3, 0.06), squeak(ROLL + 0.42, 0.06),
        [ROLL, () => sound.hiss({ from: 160, to: 420, dur: 4.6, vol: 0.2 })], ...beat(ROLL, 0.12, 40, (i) => sound.note(36 + (i * 5) % 9, { voice: 'wood', dur: 0.08, vol: 0.09 })), ...beat(ROLL + 0.5, 0.3, 21, (i) => sound.note([64, 71, 67, 71, 65, 72, 69, 72, 62, 69, 65, 69, 64, 71, 67, 71, 76, 74, 72, 71, 79][i], { voice: 'glass', dur: 0.4, vol: 0.08 })), ...beat(ROLL + 0.5, 0.6, 10, (i) => sound.note([40, 47, 41, 48, 38, 45, 40, 47, 43, 47][i], { voice: 'wood', dur: 0.2, vol: 0.12 })), ...wheels.map((_, i) => i).filter((i) => i % 7 === 0).map(plop),
        [WAKE, () => { sound.glide(180, 520, { dur: 0.25, vol: 0.1, type: 'triangle' }); sound.hiss({ from: 900, to: 3000, dur: 0.25, vol: 0.1 }) }], ...beat(RUN, 0.13, 7, (i) => sound.note(i % 2 ? 45 : 48, { voice: 'wood', dur: 0.05, vol: 0.12 })), ...HOPS.map((h, i): Cue => [SHORE + (i + 0.85) * STEP, () => { sound.note([60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 79][i], { voice: 'wood', dur: 0.12, vol: 0.18 }); sparks.burst(h.clone().setY(0.06), { n: 7, colors: ['#d9f3fb', '#ffffff'], up: 0.9, speed: 0.6, size: 0.03, life: 0.6 }) }]),
        chord(sound, THERE + 0.3, [52, 58, 64], { dur: 1.2, vol: 0.022 }), [THERE + 0.7, () => sound.glide(240, 330, { dur: 0.4, vol: 0.06, type: 'triangle' })], [THERE + 1.05, () => sound.note(98, { voice: 'glass', dur: 0.2, vol: 0.06 })],
        [STAMP, () => { sound.note(33, { voice: 'wood', dur: 0.6, vol: 0.5 }); sound.hiss({ from: 500, to: 120, dur: 0.35, vol: 0.22 }) }], ...beat(STAMP + 0.08, 0.06, 6, (i) => sound.glide(1500 + 180 * i, 2300 + 180 * i, { dur: 0.09, vol: 0.04 })), ...beat(STAMP + 0.35, 0.09, 12, (i) => sound.note([60, 64, 67, 72, 76, 79, 84, 88, 91, 96, 100, 103][i], { voice: 'glass', dur: 0.5, vol: 0.05 })), [STAMP + 1.2, () => sound.tune('72:.5 71:.5 72:.5 76:.5 79:.5 84:2', { bpm: 260, voice: 'wood', vol: 0.13 })], chord(sound, STAMP + 2.2, [48, 55, 60, 64, 67], { dur: 1.4 }),
      ],
      shots: [
        { at: 0, turn: 24, pitch: 27, near: 0.085, target: home }, { at: ROLL, turn: 26, pitch: 28, near: 0.09, target: home },
        ...follow((t) => { const o = V(); roll(0, t, o); return o }, ROLL + 0.7, 5.6, (t) => ({ turn: lerp(28, YAW, part(t, ROLL, 5.6)), pitch: lerp(29, 42, part(t, ROLL, 5.6)), near: lerp(0.12, 0.27, part(t, ROLL, 5.6)), off: [0, 0, 0] })), { at: 7.4, turn: YAW, pitch: 43, near: 0.41, target: all }, { at: DONE + 0.1, turn: YAW, pitch: 43, near: 0.41, target: all },
        ...follow((t) => place(t, V()).setY(0.2), RUN + 0.3, THERE, (t) => ({ turn: YAW, pitch: 34, near: lerp(0.2, 0.15, part(t, RUN, THERE)), off: [0, 0, 0] })), { at: THERE + 0.7, turn: YAW + 4, pitch: 30, near: 0.095, target: dotsAt }, { at: STAMP + 0.35, turn: YAW + 4, pitch: 30, near: 0.095, target: dotsAt }, { at: STAMP + 1.6, turn: YAW, pitch: 43, near: 0.4, target: all }, { at: END, turn: YAW, pitch: 43, near: 0.4, target: all },
      ],
      play(t) {
        clock.value = t; door.rotation.y = -2.1 * ramp(t, OPEN - 0.25, OPEN + 0.25)
        const wave = (o: T.Vector3) => { const d = Math.hypot(o.x - APEX.to.x, o.z - APEX.to.z), a = STAMP + 0.02 + d * 0.09; return 0.3 * hop(t, a, a + 0.42) }
        wheels.forEach((c, i) => {
          const { m, down, k } = roll(i, t, p); roll(i, t + 0.04, w); v.subVectors(w, p).setY(0); if (v.lengthSq() < 1e-7) v.set(1, 0, 0)
          steer(q, v); spin.setFromAxisAngle(Z, -m / R); q.multiply(spin).multiply(side); flatQ.setFromAxisAngle(UP, i + 2.5 * k); q.slerp(flatQ, down * down * (3 - 2 * down))
          const dip = HOPS.reduce((s, h, n) => (h === c.to ? s - 0.05 * Math.max(0, boing(t, SHORE + (n + 0.85) * STEP, 14, 5)) : s), 0); p.y += lerp(R, 0, down) + (down < 1 ? 0 : 0.012 * Math.sin(t * 2.6 + i * 1.7)) + dip + 0.35 * hop(m, LONG - 0.95, LONG - 0.1) + wave(c.to); if (k >= 1) q.multiply(q2.setFromAxisAngle(Z, 0.05 * Math.sin(t * 2.1 + i * 2)))
          pile.put(i, p, q, m > 0.02 ? c.size : 0)
        }); pile.send()
        // The master sleeps, wakes up, runs, reads and stamps.
        const asleep = hold(t, 0.25, 0.7, WAKE - 0.05, WAKE), sit = t < RUN, start = boing(t, WAKE, 9, 4), run = t > RUN && t < THERE, look = hold(t, THERE + 0.2, THERE + 0.45, THERE + 1.2, THERE + 1.4), raise = hold(t, STAMP - 0.5, STAMP - 0.2, STAMP - 0.09, STAMP), low = hold(t, STAMP - 0.09, STAMP, STAMP + 0.2, STAMP + 0.5), nod = hold(t, STAMP + 1, STAMP + 1.3, END - 0.2, END)
        place(t, g.position); if (sit) g.position.y += 0.08 + 0.14 * Math.max(0, start); else if (t < SHORE) g.position.y += 0.05 * Math.abs(Math.sin(t * 19)); if (t > THERE) g.position.y += 0.7 * wave(APEX.to)
        place(t + 0.05, w); place(t - 0.05, v); const go = Math.atan2(w.x - v.x, w.z - v.z), left = FACE - 0.9, turn = sit ? lerp(0.35, 0.75, ramp(t, WAKE + 0.1, WAKE + 0.3)) : t < THERE - 0.05 ? go : lerp(FACE, left, ramp(t, THERE, THERE + 0.3)); g.rotation.set(0.42 * asleep + (run ? 0.18 : 0) + 0.25 * look + 0.75 * low, turn + 1.1 * ramp(t, STAMP + 0.6, STAMP + 0.9), 0.16 * asleep + 0.08 * Math.sin(t * 6) * look, 'YXZ')
        man.arms[1].rotation.x = -0.3 - 1.2 * (run ? Math.sin(t * 19) : 0) * 0.5 - 2.5 * raise - 0.75 * low - 2.4 * nod; man.arms[1].rotation.z = 0; man.arms[0].rotation.x = -0.3 + (run ? 0.6 * Math.sin(t * 19) : 0) - 2.2 * look; man.arms[0].rotation.z = 0.5 * look; stamp.visible = t > THERE + 1.1; man.gape(asleep > 0.5 ? 0.6 + 0.4 * Math.sin(t * 3) : 0.25 + 0.7 * hold(t, WAKE, WAKE + 0.1, RUN + 0.3, RUN + 0.6) + 0.5 * look); man.mouth.position.y = 0.374
        zz.forEach((z, i) => { const k = (t * 0.6 + i / 3) % 1; z.visible = asleep > 0.6; z.position.set(SEAT.x + 0.14 + 0.1 * k, SEAT.y + 0.5 + 0.35 * k, SEAT.z); z.rotation.y = 0.45; z.scale.setScalar(Math.max(0.01, Math.sin(k * Math.PI))) })
        // The mice had one cheese in mind.
        crew.forEach((m, i) => {
          const c = wheels[m.on], come = ramp(t, 1.1 + 0.09 * i, 1.9 + 0.09 * i), board = part(t, c.start - 0.12, c.start + 0.2), peep = t < c.start - 0.12; let bob = 0, fast = 0
          if (peep) { p.lerpVectors(m.hid, m.wait, come); p.y = floor(p.x, p.z) + (come > 0 && come < 1 ? 0.025 * Math.abs(Math.sin(t * 26 + i)) : 0); fast = come > 0 && come < 1 ? 1 : 0; v.subVectors(m.wait, m.hid).setY(0); if (come >= 1) v.set(DOOR.x + 0.1 - m.wait.x, 0, DOOR.z + 0.15 - m.wait.z); if (t > ROLL - 0.1) p.y += 0.12 * hop(t, ROLL, ROLL + 0.3) }
          else { const { down, k } = roll(m.on, t, p); roll(m.on, t + 0.05, w); v.subVectors(w, p).setY(0); p.y += lerp(R * 2, THICK / 2, down) + 0.02 + 0.35 * hop(lerp(0, 1, part(k * (LONG + c.sea), LONG - 0.95, LONG - 0.1)), 0, 1); p.lerpVectors(w.copy(m.wait).setY(floor(m.wait.x, m.wait.z)), p.clone(), board); p.y += 0.2 * hop(board, 0, 1); fast = 1 - down; bob = 1; if (k >= 1 || v.lengthSq() < 1e-6) v.set(Math.cos(FACE) * (i % 2 ? -1 : 1), 0, -Math.sin(FACE) * (i % 2 ? -1 : 1)) }
          p.y += bob * wave(c.to) * 1.35; const curl = i < 2 ? hold(t, THERE - 1.2, THERE - 0.9, STAMP - 0.02, STAMP + 0.05) : 0, twitch = i === 1 ? hold(t, THERE + 1.02, THERE + 1.06, THERE + 1.2, THERE + 1.25) : 0
          m.g.position.copy(p); m.g.quaternion.copy(steer(q, v)); m.g.scale.setScalar(M * (i < 2 ? 1.12 : 1)); m.g.visible = come > 0 || !peep
          m.b.scale.set(1 - 0.32 * curl, 1 + 0.12 * curl, 1 + 0.3 * curl); m.b.position.y = 0.19 - 0.02 * curl; m.head.position.set(0.27 - 0.1 * curl, 0.04 - 0.05 * curl, 0); m.head.rotation.z = -0.4 * curl + 0.3 * hold(t, STAMP + 0.6, STAMP + 0.8, END - 0.3, END); m.head.rotation.x = 0.5 * twitch; m.tail.rotation.y = curl ? 1.5 * curl + twitch : 0.4 * Math.sin(t * 9 + i); m.tail.scale.setScalar(1 - 0.35 * curl); m.feet.forEach((f, n) => (f.position.x = [-0.18, 0.14, -0.18, 0.14][n] + 0.09 * fast * Math.sin(t * 34 + n * 1.7)))
        }); seal.visible = t > STAMP
      },
    }
  },
})

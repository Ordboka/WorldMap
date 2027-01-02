import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, ground, mould, pen, steer } from '@/engine/stagecraft'
import { G } from '../land'
import { metrocar } from '../models'
import { ROW, clear, quiet, tall } from '../revue'
import { cast } from '../stage'

export const title = 'The cave is full'
/** The fountain with the glass column, and the long house of culture on the other side of the street. Everybody who comes up from the metro sees them like this, looking south. */
const P = V(-5.35, G, -7.55), WALL = V(-6.6, G, -6.545), WIDE = 1.94, HIGH = 0.42, BLUE = '#1f56b8', DEEP = '#17408f', LIGHT = '#4a86e0'

export default defineFinale({
  text: 'The station below was opened by the king in November 1957, and it was called Centralen, “the Central”. So was the big railway station next to it. After two months of people in the wrong place it got a T in front, for tunnelbana, “tunnel railway”.',
  source: 'https://sv.wikipedia.org/wiki/T-Centralen',

  // The big blue leaves have filled the cave under the square. So a metro train jumps out of the fountain, like a salmon, and brings the painters with it. They roll the longest wall in town white, and the leaves come up after them and say where we are. The train goes back the way it came. Somebody has learnt something since the last time.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), RUMBLE = 0.5, OUT = 1.9, LAND = 3.25, HALT = 4.2, OPEN = 4.5, PAINT = 5.3, WHITE = 7.9, GROW = 7.7, LEAF = 10.0, LAST = 11.6, CALL = 12.9, DIVE = 13.9, IN = 15.0, END = 18
    quiet(stage, (x, z, n) => (n.startsWith('vehicle') || n === '') && x > -8.8 && x < -4.3 && z > -8.3 && z < -6.3 && !(Math.hypot(x + 7.1, z + 7.78) < 0.02))

    clear(stage, (x, y, z) => x > -7.75 && x < -5.45 && z > -7.35 && z < -6.57 && y > G + (z > -6.84 ? 0.012 : 0.06))

    // ---------- the way of the train: straight up out of the water, over, and along the street ----------
    const S = 0.66, GAP = 0.485 * S + 0.012, Z0 = -6.99, way = new T.CatmullRomCurve3([V(P.x - 0.17, -1.9, P.z + 0.02), V(P.x - 0.17, -0.7, P.z + 0.02), V(P.x - 0.17, 0.3, P.z + 0.03), V(P.x - 0.22, 0.86, P.z + 0.08), V(P.x - 0.42, 1.12, P.z + 0.22), V(P.x - 0.7, 0.92, P.z + 0.4), V(P.x - 0.94, 0.5, P.z + 0.51), V(P.x - 1.2, 0.3, Z0), V(P.x - 1.5, 0.278, Z0), V(-7.3, 0.278, Z0), V(-7.75, 0.278, Z0)], false, 'centripetal'); way.arcLengthDivisions = 500; const long = way.getLength(), stop = long - 0.12, inWater = 1.75
    const cars = [0, 1, 2].map((i) => { const g = kit.live(root), c = kit.group(g); c.scale.setScalar(S); metrocar(kit, c, i); return g }), doors = [0, 1].map((i) => { const d = kit.live(cars[1], (i - 0.5) * 0.15, 0.03, 0.058); kit.box(d, kit.lit('#fff2c8'), 0.05, 0.075, 0.004); return d })
    const train = (t: number) => (t < DIVE ? lerp(0.2, inWater + 0.1, ramp(t, 0, OUT)) + (stop - inWater - 0.1) * (1 - (1 - part(t, OUT - 0.1, HALT)) ** 2.1) : stop - (stop - 0.2) * part(t, DIVE, IN + 0.5) ** 1.7)
    const basin = crowd(root, mould((g) => kit.ball(g, '#e9f7fc', 0.02)), 90), hit = (t: number) => { sparks.burst(V(P.x - 0.17, G + 0.06, P.z), { n: 80, colors: ['#ffffff', '#cfeaf6', '#9fd0e6'], up: 2.0, speed: 0.8, size: 0.028, gravity: 5 }); void t }

    // ---------- the wall. White, like the ceiling of the cave ----------
    const lime = kit.live(root, WALL.x + WIDE / 2, WALL.y, WALL.z - 0.018); const white = new T.MeshStandardMaterial({ color: '#fbfaf4', roughness: 0.9, emissive: '#fff8ea', emissiveIntensity: 0.38 }); kit.box(lime, '#fbfaf4', WIDE, HIGH + 0.012, 0.012, -WIDE / 2, 0, 0).material = white; const sheet = ground(stage, ROW, { at: [WALL.x, WALL.y + 0.2, WALL.z - 0.03], wide: WIDE * 0.93, lean: 0, yaw: 180 }), line = pen(sheet.strokes, 0.1), stem = new T.MeshStandardMaterial({ color: BLUE, roughness: 0.8 }), vines = sheet.strokes.map((s) => band(sheet.group, [s], [0], stem, { half: 0.042, round: 6 })); void line
    const leaf = (c: string) => mould((g) => { kit.area(g, c, [[0, 0], [0.3, -0.2], [0.72, -0.17], [1, 0], [0.72, 0.17], [0.3, 0.2]], { h: 0.05 }); kit.box(g, c === LIGHT ? BLUE : LIGHT, 0.7, 0.056, 0.02, 0.42, 0, 0) }), spots = dots(sheet.strokes, 0.125).flatMap((d, i) => [-1, 1].map((s) => ({ x: d.x, y: d.y, a: d.turn + s * (0.62 + 0.25 * dice(i, s + 2)), i: i * 2 + (s + 1) / 2, letter: d.letter }))), leaves = [BLUE, LIGHT].map((c) => crowd(root, leaf(c), Math.ceil(spots.length / 2) + 70))
    // One thick stem from the fountain, in the air where the train went, and along the foot of the wall. Every letter grows out of that.
    const root0 = new T.CatmullRomCurve3([V(P.x - 0.12, 0.1, P.z + 0.1), V(P.x - 0.16, 0.56, P.z + 0.16), V(P.x - 0.24, 0.82, P.z + 0.42), V(P.x - 0.3, 0.72, P.z + 0.76), V(P.x - 0.27, 0.42, WALL.z - 0.06), V(P.x - 0.33, G + 0.035, WALL.z - 0.045), V(WALL.x + 0.5, G + 0.03, WALL.z - 0.042), V(WALL.x, G + 0.026, WALL.z - 0.042), V(WALL.x - 0.5, G + 0.03, WALL.z - 0.042), V(WALL.x - WIDE / 2 + 0.02, G + 0.03, WALL.z - 0.042)], false, 'centripetal'), trunk = new T.Mesh(new T.TubeGeometry(root0, 160, 0.019, 7), stem); trunk.userData.keep = true; trunk.frustumCulled = false; trunk.castShadow = true; root.add(trunk); const along = Array.from({ length: 52 }, (_, i) => { const k = 0.05 + 0.94 * (i / 51), p = root0.getPointAt(k), w = root0.getTangentAt(k); return { k, p, w, i } })

    // ---------- the painters: flat and blue, as they are on the wall down there ----------
    const figure = (i: number) => { const g = kit.live(root), c = [DEEP, BLUE, DEEP][i], b = kit.live(g); kit.cut(b, c, [[-0.05, 0], [-0.012, 0], [0, 0.085], [0.012, 0], [0.05, 0], [0.042, 0.19], [-0.042, 0.19]], 0.02); const head = kit.disk(b, c, 0.032, 0.02, 0, 0.225, -0.01, 0.032, 16); head.rotation.x = Math.PI / 2; kit.box(b, c, 0.075, 0.014, 0.022, 0.006, 0.246, 0); const arms = [-1, 1].map((s) => { const a = kit.live(b, s * 0.036, 0.178, 0); kit.box(a, c, 0.02, 0.1, 0.018, 0, -0.1, 0); return a }); return { g, b, arms } }, crew = [0, 1, 2].map(figure), rolls = crew.slice(0, 2).map(({ arms }) => { const r = kit.live(arms[1], 0, -0.1, 0); kit.rod(r, '#b98a5c', [0, 0, 0], [0, -0.17, 0], 0.005); kit.rod(r, '#ffffff', [-0.04, -0.18, 0], [0.04, -0.18, 0], 0.017); return r }), LX = WALL.x - WIDE / 2 + 0.12
    const ladder = kit.live(root); for (const s of [-1, 1]) kit.rod(ladder, '#c99a5c', [s * 0.035, 0, 0], [s * 0.028, 0.36, 0], 0.006); for (let i = 0; i < 7; i++) kit.rod(ladder, '#c99a5c', [-0.034, 0.035 + i * 0.048, 0], [0.034, 0.035 + i * 0.048, 0], 0.004); const brush = kit.live(crew[2].arms[1], 0, -0.1, 0); kit.rod(brush, '#b98a5c', [0, 0.02, 0], [0, -0.07, 0], 0.005); kit.box(brush, LIGHT, 0.024, 0.03, 0.014, 0, -0.098, 0)

    // ---------- the one who is waiting by the fountain ----------
    const M = V(-5.86, G + 0.014, -7.86), man = cast(stage, root, '#8a6f52', { trousers: '#3a3f4c', hair: '#4a3528', hat: '#4a4038' }, 0.5), news = kit.live(man.g, 0, 0.23, 0.15); kit.box(news, '#f4f0e4', 0.2, 0.14, 0.006); for (let i = 0; i < 4; i++) kit.box(news, '#8f8b82', 0.15, 0.008, 0.008, 0, 0.022 + i * 0.026, 0); kit.box(news, '#2b2d35', 0.15, 0.016, 0.008, 0, 0.115, 0)
    const brolly = kit.live(man.g, 0.09, 0.2, 0.1); kit.rod(brolly, '#3a332e', [0, -0.03, 0], [0, 0.42, 0], 0.008); const roof = kit.live(brolly, 0, 0.4, 0); for (let i = 0; i < 8; i++) { const m = new T.Mesh(new T.SphereGeometry(0.25, 3, 6, (i / 8) * TAU, TAU / 8, 0, Math.PI / 2.3), new T.MeshStandardMaterial({ color: i % 2 ? '#f2c23a' : '#e0503c', roughness: 0.8, side: T.DoubleSide })); m.position.y = -0.14; roof.add(m) } const drip = crowd(root, mould((g) => kit.ball(g, '#9fd0e6', 0.009)), 16)

    const p = V(), q = new T.Quaternion(), d = V(), up = V(), Y = V(0, 1, 0), n = V(), wallQ = new T.Quaternion().setFromEuler(new T.Euler(0, Math.PI, 0)), flat = new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2, 0, 0)), TUNE = [57, 60, 64, 67, 65, 64, 60, 62, 64]
    const horn = (at: number): Cue => [at, () => { sound.pluck(69, instruments.trumpet, { dur: 0.16, vol: 0.05 }); sound.pluck(73, instruments.trumpet, { dur: 0.3, vol: 0.06, delay: 0.2 }) }], mid: [number, number, number] = phone ? [WALL.x + 0.02, 0.62, WALL.z - 0.1] : [WALL.x + 0.3, 0.58, WALL.z - 0.35], far = phone ? 0.052 : 0.044
    return {
      seconds: END,
      cues: [
        [RUMBLE, () => { sound.glide(42, 70, { dur: 1.5, vol: 0.25, type: 'triangle' }); sound.hiss({ from: 160, to: 420, dur: 1.5, vol: 0.14 }) }], ...beat(RUMBLE + 0.2, 0.13, 9, (i) => sound.note(36 + (i % 2), { voice: 'wood', dur: 0.05, vol: 0.05 + i * 0.01 })),
        [OUT, () => { hit(0); sound.hiss({ from: 1900, to: 300, dur: 1.1, vol: 0.3 }); sound.glide(180, 620, { dur: 0.7, vol: 0.09 }) }], [LAND - 0.2, () => { sound.note(33, { voice: 'wood', dur: 0.2, vol: 0.26 }); sound.hiss({ from: 3800, to: 2400, dur: 1, vol: 0.08 }) }], [OPEN - 0.1, () => { sound.hiss({ from: 1200, to: 700, dur: 0.3, vol: 0.1 }); [76, 72].forEach((m, i) => sound.note(m, { delay: i * 0.16, dur: 0.3, vol: 0.07 })) }],
        ...beat(PAINT, 0.325, 8, (i) => { sound.hiss({ from: 900 + 500 * (i % 2), to: 1400 - 500 * (i % 2), dur: 0.28, vol: 0.09 }); sound.pluck([57, 64, 60, 64, 57, 65, 60, 64][i], instruments.piano, { vol: 0.07 }); if (i % 2 === 0) sound.pluck(45 - (i % 4), instruments.piano, { vol: 0.09 }) }),
        [GROW, () => sound.glide(120, 520, { dur: 2.2, vol: 0.05, type: 'triangle' })], ...TUNE.map((m, i): Cue => [GROW + 0.4 + i * 0.2, () => { sound.pluck(m, instruments.piano, { vol: 0.08 }); sound.pluck(m + 12, instruments.piano, { vol: 0.04 }) }]), ...beat(LEAF, 0.055, 18, (i) => sound.pluck([69, 72, 76, 79, 81, 84][i % 6], instruments.piano, { vol: 0.045 })), chord(sound, LEAF + 1, [45, 52, 57, 60, 64, 69], { dur: 1.6, vol: 0.05 }),
        [LAST, () => sound.hiss({ from: 1500, to: 900, dur: 0.18, vol: 0.06 })], [LAST + 0.3, () => sound.pluck(88, instruments.piano, { vol: 0.1 })], horn(CALL - 0.35), [DIVE, () => { sound.hiss({ from: 300, to: 900, dur: 1.1, vol: 0.14 }); sound.glide(150, 420, { dur: 0.9, vol: 0.08 }) }], [IN - 0.75, () => sound.hiss({ from: 400, to: 1800, dur: 0.18, vol: 0.13 })],
        [IN - 0.12, () => { hit(1); hit(2); sound.hiss({ from: 2000, to: 260, dur: 1.3, vol: 0.3 }) }], ...beat(IN + 0.45, 0.07, 9, (i) => sound.note(84 + ((i * 5) % 7), { voice: 'wood', dur: 0.03, vol: 0.06 })), [IN + 1.15, () => sound.tune('69:.5 72:.5 76:1.5', { bpm: 190, voice: 'glass', vol: 0.09 })], chord(sound, IN + 1.6, [45, 52, 57, 61, 64, 69, 76], { dur: 1.4, vol: 0.045 }),
      ],
      shots: [
        { at: 0, turn: 182, pitch: 27, near: phone ? 0.04 : 0.031, target: [P.x - 0.26, 0.58, P.z - 0.05] }, { at: OUT, turn: 182, pitch: 25, near: phone ? 0.046 : 0.035, target: [P.x - 0.3, 0.68, P.z] }, { at: LAND, turn: 182, pitch: 28, near: phone ? 0.052 : 0.043, target: [P.x - 0.75, 0.6, P.z + 0.35] },
        { at: PAINT + 0.3, turn: 182, pitch: 27, near: phone ? 0.05 : 0.036, target: [WALL.x + 0.08, 0.46, WALL.z - 0.2] }, { at: WHITE, turn: 182, pitch: 26, near: phone ? 0.05 : 0.039, target: [WALL.x + 0.1, 0.48, WALL.z - 0.2] }, { at: LEAF + 0.4, turn: 181, pitch: 24, near: phone ? 0.047 : 0.04, target: [WALL.x + 0.12, 0.48, WALL.z - 0.15] }, { at: CALL - 0.3, turn: 181, pitch: 24, near: phone ? 0.049 : 0.041, target: [WALL.x + 0.14, 0.5, WALL.z - 0.2] },
        { at: DIVE + 0.3, turn: 182, pitch: 28, near: phone ? 0.062 : 0.049, target: [WALL.x + 0.5, 0.6, WALL.z - 0.5] }, { at: IN + 0.9, turn: 182, pitch: 28, near: phone ? 0.056 : 0.045, target: mid }, { at: END, turn: 182, pitch: 27, near: far * 1.02, target: mid },
      ],
      light: () => ({ night: 0, sky: ['#86b6e6', '#ffeed2'], sun: '#fff2dc', much: 0.8 }),
      play(t) {
        const head = train(t); cars.forEach((g, i) => { const at = Math.min(0.999, Math.max(0.002, (head - 0.16 - i * GAP) / long)); way.getPointAt(at, p); way.getTangentAt(at, d); g.visible = p.y > -0.5; g.position.copy(p); up.copy(Y); if (Math.abs(d.y) > 0.5) up.set(-0.9, 0.35, 0.6); if (at * long < 2.9 && at * long > 1.2) { n.set(-0.25, 1, -0.1); up.set(-0.55, 0, 0.5).lerp(n, ramp(at * long, 1.7, 2.9)) } steer(q, d, up); g.quaternion.copy(q); g.position.y += 0.01 * Math.sin(t * 40 + i) * hold(t, LAND - 0.1, LAND, LAND + 0.3, LAND + 0.5) })
        doors.forEach((o, i) => { o.visible = t > OPEN - 0.1 && t < CALL + 0.5; o.scale.x = Math.max(0.01, hold(t, OPEN - 0.1, OPEN + 0.1, CALL + 0.25, CALL + 0.45)); void i })
        // The water boils before, and falls after.
        const boil = hold(t, RUMBLE, OUT - 0.2, OUT + 0.6, OUT + 1.1) + 0.5 * hold(t, IN - 0.5, IN - 0.1, IN + 0.5, IN + 1); for (let i = 0; i < 90; i++) { const a = dice(i, 1) * TAU, r = 0.1 + 0.14 * Math.sqrt(dice(i, 2)), k = (t * (1.6 + dice(i, 3)) + dice(i, 4)) % 1; basin.put(i, p.set(P.x + Math.cos(a) * r, G + 0.035 + boil * (0.05 + 0.16 * dice(i, 5)) * 4 * k * (1 - k), P.z + Math.sin(a) * r), q.identity(), boil > 0.01 ? boil * (0.5 + 0.8 * dice(i, 6)) : 0) } basin.send()

        // White from the left to the right, as they see it.
        const roll = part(t, PAINT, WHITE); lime.visible = roll > 0; lime.scale.x = Math.max(0.001, roll); const edge = WALL.x + WIDE / 2 - WIDE * roll, D0 = V(-7.0, G + 0.02, -6.9)
        crew.forEach(({ g, b, arms }, i) => {
          const home = CALL - 0.2 + i * 0.16, start = OPEN + 0.1 + i * 0.22; g.visible = t > start && t < home + 0.6; if (!g.visible) return
          const first = i < 2 ? V(WALL.x + WIDE / 2 - 0.05 - i * 0.16, G + 0.01, WALL.z - 0.1 - i * 0.03) : V(LX, G + 0.01, WALL.z - 0.13), work = i < 2 ? V(Math.max(WALL.x - WIDE / 2 + 0.1 + (1 - i) * 0.16, edge + 0.02 + (1 - i) * 0.17), G + 0.01, first.z) : first, k = ramp(t, start, PAINT - 0.05), back = ramp(t, home, home + 0.5); p.lerpVectors(D0, k < 1 ? first : work, k); let walk = k < 1 || (back > 0 && back < 1)
          if (i < 2 && k >= 1 && roll < 1) walk = true
          const rung = i === 2 ? ramp(t, LEAF + 0.5, LAST - 0.15) * (1 - ramp(t, LAST + 0.5, LAST + 1.0)) : 0; p.y += 0.15 * rung; p.lerp(D0, back); p.y += walk ? 0.012 * Math.abs(Math.sin(t * 13 + i)) : 0; g.position.copy(p); g.rotation.y = Math.PI; g.scale.setScalar(ramp(t, start, start + 0.15) * (1 - ramp(t, home + 0.45, home + 0.6)) || 0.001); b.rotation.z = walk ? 0.07 * Math.sin(t * 13 + i) : 0
          const s = Math.sin((t - PAINT) * (TAU / 0.65) + i * 2), on = i < 2 ? hold(t, PAINT - 0.1, PAINT + 0.1, WHITE - 0.1, WHITE + 0.1) : 0, dab = i === 2 ? hold(t, LAST - 0.2, LAST, LAST + 0.35, LAST + 0.5) : 0, joy = i < 2 ? hold(t, LEAF + 0.1, LEAF + 0.3, LEAF + 1.2, LEAF + 1.4) : 0
          arms[1].rotation.z = 0.25 * (1 - on) + on * (2.75 + 0.42 * s) + dab * (2.3 + 0.25 * Math.sin(t * 24)) + joy * 2.5; arms[1].position.z = on || dab ? 0.02 : 0; arms[0].rotation.z = -0.25 - joy * 2.5 - rung * 1.6 - on * 0.5
        }); rolls.forEach((r) => (r.visible = t < CALL + 1)); { const k = ramp(t, OPEN + 0.5, PAINT), back = ramp(t, CALL + 0.1, CALL + 0.6); ladder.visible = t > OPEN + 0.45 && back < 1; ladder.position.set(lerp(lerp(D0.x, LX, k), D0.x, back), G + 0.01, lerp(lerp(D0.z, WALL.z - 0.1, k), D0.z, back)); ladder.rotation.x = 0.16 }

        // The stem comes up where the train came up. Every letter at once, and then every leaf.
        const g0 = part(t, GROW - 0.9, GROW + 0.9), count = trunk.geometry.index!.count; trunk.visible = g0 > 0; trunk.geometry.setDrawRange(0, Math.floor((count * g0) / 42) * 42)
        sheet.strokes.forEach((s, i) => { const from = GROW + 0.55 + 0.07 * s.letter, k = ramp(t, from, from + 1.5); vines[i].shown(k * s.long + (k >= 1 ? 1 : 0)) })
        const used = [0, 0], put = (at: T.Vector3, r: T.Quaternion, size: number) => { const c = used[0] + used[1], k = c % 2; leaves[k].put(used[k]++, at, r, size) }, sway = 0.05 * Math.sin(t * 2.2)
        spots.forEach(({ x, y, a, i, letter }) => { const last = letter === 8 && i >= spots.length - 2, at = last ? LAST + 0.1 : LEAF + 0.02 * letter + 0.55 * dice(i, 9), k = pop(part(t, at, at + 0.35)) * (t > at ? 1 : 0); q.setFromAxisAngle(n.set(0, 0, 1), a + sway * (1 + dice(i))).premultiply(wallQ).multiply(flat); put(sheet.put(x, y, 0.05, p), q, 0.036 * (0.85 + 0.35 * dice(i, 5)) * Math.max(0, k)) })
        along.forEach(({ k, p: s, w, i }) => { const at = GROW - 0.9 + 1.8 * k + 0.15, o = pop(part(t, at, at + 0.4)) * (t > at ? 1 : 0), side = i % 2 ? 1 : -1; d.copy(w).multiplyScalar(0.6).add(n.set(0, k > 0.5 ? 0.15 : 0.5 * side, k > 0.5 ? -0.9 : 0.8 * side)).normalize(); steer(q, d, k > 0.5 ? Y : n.set(0.3, 0.8, -0.5)); put(s, q, (k > 0.5 ? 0.06 : 0.11) * Math.max(0, o)) }); leaves.forEach((c, k) => { for (let j = used[k]; j < c.n; j++) c.put(j, p, q, 0); c.send() })

        // Wet once. He folds his newspaper, and the second time he is ready.
        const splash = t > OUT + 0.45, wet = hold(t, OUT + 0.4, OUT + 0.6, CALL, CALL + 0.5), jump = hop(t, OUT + 0.1, OUT + 0.45), open = ramp(t, IN - 0.75, IN - 0.5), shake = hold(t, OUT + 1.2, OUT + 1.4, OUT + 2, OUT + 2.3); man.g.position.copy(M); man.g.position.y += 0.07 * jump; man.g.rotation.set(0, lerp(Math.PI * 0.95, 0.5, ramp(t, OUT + 0.05, OUT + 0.25)) - 0.1 * shake * Math.sin(t * 34) + lerp(0, -0.7, ramp(t, LAND + 1.2, LAND + 1.7)) + lerp(0, 0.7, ramp(t, DIVE - 0.3, DIVE)) + lerp(0, 2.5, ramp(t, IN + 1.1, IN + 1.5)), 0.12 * jump); news.visible = t < OUT + 0.5; news.position.y = 0.23 + 0.01 * Math.sin(t * 5)
        brolly.visible = t > IN - 1.1; roof.scale.set(lerp(0.12, 1, open), lerp(1.5, 1, open), lerp(0.12, 1, open)); man.arms.forEach((m, i) => m.rotation.set(t < OUT ? -1.25 : -0.15 - 2.5 * jump - (i ? 1.0 : 0.5) * ramp(t, IN - 1.15, IN - 0.9), 0, (i ? 1 : -1) * (0.5 * jump + 0.35 * wet * (1 - shake))))
        for (let i = 0; i < 16; i++) { const k = (t * 1.7 + dice(i, 1)) % 1, a = dice(i, 2) * TAU, r = splash ? 0.05 + 0.02 * dice(i, 3) : 0; drip.put(i, p.set(M.x + Math.cos(a) * r, M.y + 0.2 * (1 - k * k), M.z + Math.sin(a) * r), q.identity(), wet * (1 - 0.4 * k)) } drip.send()
      },
    }
  },
})

import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { ROW, ROWS, clear, floor, quiet, tall } from '../revue'
import { SKANSEN } from '../land'
import { cast } from '../stage'

export const title = 'Everybody knows this one'
const X = SKANSEN[0], COATS = ['#3f5f8a', '#7a4a6a', '#3f6f5f', '#8a4a3c', '#54597a', '#6a5a4a'], HAIR = ['#6d4630', '#d9b25a', '#3a2a22', '#b8b2a8', '#e2c07a', '#8a5a3a']

export default defineFinale({
  text: 'The sing-alongs at Skansen were such a success that a newspaper held a competition for new songs in 1937. It got 2,763 of them. The jury chose a winner, and the people who came to sing chose another one.',
  source: 'https://sv.wikipedia.org/wiki/Alls%C3%A5ng_p%C3%A5_Skansen',

  // A summer evening at Skansen. He sings, and holds out the microphone to everybody. Everybody looks at the words. One girl sings a note. So he throws her the ball, and wherever it bounces, people stand up with their song sheets and sing. There are nine bounces in the name of this town. When it is over, it turns out that somebody at the back was not finished.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), TURN = 2.0, SQUEAK = 3.75, THROW = 4.7, FIRST = 5.5, S = 0.56, SWAY = FIRST + 9 * S + 0.35, STOP = SWAY + 3.55, BEAR = STOP + 0.75, LAUGH = BEAR + 1.75, END = 19.4
    quiet(stage, (x, z, n) => n.startsWith('vehicle tram') || (x > 12.3 && x < 16.6 && z > 0.5 && z < 3)); stage.root.parent?.traverse((o) => { if (Math.abs(o.position.x - SKANSEN[0]) < 1e-3 && Math.abs(o.position.z - SKANSEN[1] - 0.35) < 1e-3 && o.userData.live) for (const c of o.children) if (Math.abs(c.position.x - 0.1) > 1e-3) away(root, c); else c.children.forEach((q) => { if (Math.abs(q.position.z - 0.28) < 1e-3) away(root, q) }) })
    clear(stage, (x, y, z) => { const d = Math.hypot(x - 14.82, z - 2.06); return d < 0.32 && y > floor(x, z) + (d < 0.13 ? 0.012 : 0.12) })
    const name = onLand(stage, phone ? ROWS : ROW, floor, phone ? { at: [X, 0.6], wide: 1.6 } : { at: [X, 0.57], wide: 3.05 }), y = (x: number, z: number) => floor(x, z) - 0.004

    // ---------- everybody. Some of them stand where they will be needed ----------
    const H = phone ? 1.05 : 1, all: { p: T.Vector3; letter: number; i: number }[] = dots(name.strokes, phone ? 0.118 : 0.135).map((d, i) => { const p = name.put(d.x, d.y); return { p, letter: d.letter > 4 && phone ? d.letter - 1 : d.letter, i } }), named = all.length
    const W = phone ? 1.0 : 1.66, GAP = 0.082; for (let j = 0; j < 14; j++) for (let i = -Math.ceil(W / GAP); i <= W / GAP; i++) { const x = X + (i + (j % 2) * 0.5) * GAP + 0.015 * (dice(i, j) - 0.5), z = 0.09 + j * GAP + 0.015 * (dice(j, i) - 0.5); if (Math.hypot(x - X, (z - 0.57) * 1.5) > W * 1.02 || z > 1.03 || all.some((a) => Math.hypot(a.p.x - x, a.p.z - z) < 0.06)) continue; all.push({ p: V(x, y(x, z), z), letter: -1, i: all.length }) }
    const bodies = COATS.map((c, k) => crowd(root, mould((g) => { kit.cone(g, c, 0.036, 0.11, 0, 0, 0, 7); kit.ball(g, '#f0c09a', 0.021, 0, 0.118, 0); kit.ball(g, HAIR[k], 0.0225, 0, 0.126, -0.005, 0.02) }), Math.ceil(all.length / 6) + 1)), arms = crowd(root, mould((g) => { for (const s of [-1, 1]) kit.rod(g, '#e8bb96', [s * 0.026, 0.085, 0.004], [s * 0.022, 0.158, 0.016], 0.006) }), all.length)
    const paper = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: '#ffe9b0', emissiveIntensity: 0.42 }), sheets = crowd(root, mould((g) => { kit.box(g, '#fff3c9', 0.066, 0.05, 0.003); for (let i = 0; i < 3; i++) kit.box(g, '#b99a62', 0.045, 0.003, 0.0036, 0, 0.012 + i * 0.012, 0) }), all.length, paper)
    const girl = cast(stage, root, '#e0503c', { skirt: '#e0503c', hair: '#e2c07a' }, 0.36), GX = X - 0.27, GZ = 1.11; girl.g.position.set(GX, y(GX, GZ), GZ)

    // ---------- the stage, and the man who started it ----------
    const SZ = 1.37, SY = y(X, 1.3) + 0.06, boards = kit.group(root, X - 0.1, 0, SZ); kit.box(boards, '#a5744a', 1.1, 0.05, 0.3, 0, SY - 0.05, 0); for (let i = 0; i < 7; i++) kit.box(boards, '#8a5f3c', 1.1, 0.004, 0.006, 0, SY, -0.135 + i * 0.045); kit.box(boards, '#6b4630', 1.06, 0.3, 0.26, 0, SY - 0.35, 0)
    for (const s of [-1, 1]) { kit.rod(boards, '#f4efe2', [s * 0.53, SY, -0.13], [s * 0.53, SY + 0.44, -0.13], 0.011); for (let i = 0; i < 3; i++) kit.ball(boards, ['#4f9a5a', '#e8839a', '#f2c23a'][i], 0.022, s * (0.53 + 0.02 * (i - 1)), SY + 0.45, -0.13 + 0.02 * (i % 2)); kit.box(boards, '#26282f', 0.09, 0.15, 0.08, s * 0.44, SY, -0.08); for (const q of [0.04, 0.1]) kit.disk(boards, '#4a4e58', 0.026, 0.006, s * 0.44, SY + q + 0.006, -0.123, 0.026, 12).rotation.x = Math.PI / 2 }
    const man = cast(stage, root, '#f1ede2', { trousers: '#4a78a8', hair: '#6d4630', hat: '#e9cf8a' }, 0.56), mic = kit.live(man.arms[1], 0.02, -0.19, 0.02); kit.rod(mic, '#2a2c33', [0, 0, 0], [0, 0.0, 0.09], 0.014); kit.ball(mic, '#9aa0aa', 0.028, 0, 0, 0.11)
    const ball = kit.live(root), R = 0.082; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.SphereGeometry(R, 4, 12, (i / 6) * TAU, TAU / 6), kit.paint(['#f7cf2f', '#2f6fc0'][i % 2])); ball.add(m) }

    // ---------- and somebody at the back ----------
    const bear = kit.live(root, X + 0.92, y(X + 0.92, 0.0), 0.0), fur = '#7a4f34'; kit.ball(bear, fur, 0.13, 0, 0.16, 0, 0.17, 0.115); kit.ball(bear, '#9a6a48', 0.09, 0, 0.16, 0.05, 0.12, 0.075); const head = kit.live(bear, 0, 0.35, 0.01); kit.ball(head, fur, 0.088); kit.ball(head, '#b08a64', 0.045, 0, -0.012, 0.072, 0.03); kit.ball(head, '#1d1a20', 0.016, 0, 0.008, 0.113); for (const s of [-1, 1]) { kit.ball(head, fur, 0.032, s * 0.064, 0.072, 0); kit.ball(head, '#1d1a20', 0.011, s * 0.034, 0.026, 0.078); kit.disk(bear, '#6b4430', 0.042, 0.06, s * 0.06, 0, 0.02, 0.045, 10) } const jaw = kit.live(head, 0, -0.03, 0.06); kit.ball(jaw, '#4a1f1f', 0.03, 0, -0.004, 0.012, 0.026, 0.025)
    const paws = [-1, 1].map((s) => { const a = kit.live(bear, s * 0.11, 0.24, 0.02); kit.rod(a, fur, [0, 0, 0], [s * 0.01, -0.1, 0.03], 0.03); kit.ball(a, fur, 0.034, s * 0.01, -0.11, 0.035); return a }), song = kit.live(bear, 0, 0.18, 0.18); kit.box(song, '#fff3c9', 0.15, 0.1, 0.006); for (let i = 0; i < 4; i++) kit.box(song, '#b99a62', 0.1, 0.005, 0.008, 0, 0.02 + i * 0.018, 0); bear.scale.setScalar(0.95)

    const spots = Array.from({ length: 9 }, (_, l) => { const mine = all.filter((a) => a.letter === l), c = V(); mine.forEach((a) => c.add(a.p)); return c.divideScalar(mine.length) }), hits = spots.map((_, i) => FIRST + i * S), arc = (t: number, a: T.Vector3, b: T.Vector3, t0: number, t1: number, h: number) => { const k = part(t, t0, t1); ball.position.lerpVectors(a, b, k); ball.position.y += h * 4 * k * (1 - k) }
    const TOP = 0.2, up = (v: T.Vector3) => v.clone().setY(v.y + TOP), hand = V(X + 0.12, SY + 0.3, SZ - 0.14), hers = V(GX, y(GX, GZ) + 0.27, GZ), q = new T.Quaternion(), e = new T.Euler(0, 0, 0, 'YXZ'), p = V(), d = V()
    // Our own tune: nine notes for the nine letters, and then a waltz with everybody in it.
    const NOTES = [60, 64, 67, 72, 71, 69, 67, 74, 72], W4 = 0.29, choir = (n: number, at: number, dur: number, vol = 0.05) => sound.pluck(n, instruments.choir, { delay: at, dur, vol }), box = (n: number, at: number, dur: number, vol = 0.05) => sound.pluck(n, instruments.accordion, { delay: at, dur, vol })
    const mid: [number, number, number] = [X, 0.7, phone ? 0.66 : 0.66], far = phone ? 0.05 : 0.06, BARS = [[67, 72, 76], [74, 72, 69], [67, 71, 74], [72, 76, 79]]
    return {
      seconds: END,
      cues: [
        [0.3, () => { [67, 69, 71, 72].forEach((n, i) => sound.glide(262 * 2 ** ((n - 72) / 12), 262 * 2 ** ((n - 72) / 12) * 1.01, { dur: 0.4, vol: 0.1, delay: i * 0.34, type: 'triangle' })); [0, 1].forEach((i) => [55, 59, 62].forEach((n) => box(n, i * 0.7, 0.5, 0.025))) }], [TURN + 0.5, () => [62, 65, 67].forEach((n) => box(n, 0, 0.35, 0.03))],
        [TURN + 1.0, () => sound.note(91, { voice: 'wood', dur: 0.03, vol: 0.05 })], [TURN + 1.3, () => sound.hiss({ from: 3200, to: 2200, dur: 0.2, vol: 0.035 })], [SQUEAK, () => sound.glide(1010, 1060, { dur: 0.4, vol: 0.11, type: 'triangle' })], [THROW, () => sound.hiss({ from: 500, to: 1500, dur: 0.3, vol: 0.06 })], [THROW + 0.42, () => sound.note(60, { voice: 'wood', dur: 0.08, vol: 0.16 })],
        ...NOTES.map((n, i): Cue => [hits[i], () => { sound.note(48 + (i % 3) * 2, { voice: 'wood', dur: 0.07, vol: 0.15 }); for (let k = 0; k <= Math.min(2, Math.floor(i / 2)); k++) choir(n + [0, -12, 12][k], 0.02 * k, S * 0.85, 0.05 + 0.005 * i); box([48, 48, 52, 53, 55, 53, 52, 55, 48][i], 0, S * 0.6, 0.035) }]),
        ...BARS.flatMap((bar, b) => bar.map((n, i): Cue => [SWAY + (b * 3 + i) * W4, () => { choir(n, 0, W4 * 0.95, 0.07); choir(n - 12, 0.01, W4 * 0.95, 0.06); choir(n - 5, 0.02, W4 * 0.9, 0.035); if (i) { box([60, 60, 62, 64][b], 0, 0.14, 0.035); box([64, 65, 67, 67][b], 0, 0.14, 0.035) } else box([48, 53, 43, 48][b], 0, 0.3, 0.06) }])),
        [STOP, () => sound.hiss({ from: 900, to: 500, dur: 0.15, vol: 0.03 })], [BEAR, () => { sound.pluck(43, instruments.foghorn, { dur: 1.1, vol: 0.05 }); sound.glide(98, 131, { dur: 1.3, vol: 0.14, type: 'triangle' }) }], [LAUGH, () => { for (let i = 0; i < 26; i++) sound.hiss({ from: 2200 + 900 * dice(i, 2), to: 1500, dur: 0.05, vol: 0.05, delay: i * 0.05 + 0.03 * dice(i) }); sparks.burst(V(X + 0.92, 1.25, 0.05), { n: 16, colors: ['#e8839a', '#f2c23a', '#ffffff'], up: 0.7, speed: 0.4, size: 0.018 }) }], chord(sound, LAUGH + 0.35, [48, 55, 60, 64, 67, 72], { dur: 1.8 }),
      ],
      shots: [
        { at: 0, turn: -8, pitch: 15, near: 0.024, target: [X, SY + 0.2, SZ - 0.1] }, { at: TURN, turn: -6, pitch: 16, near: 0.027, target: [X, SY + 0.2, SZ - 0.12] }, { at: TURN + 1.3, turn: -3, pitch: 27, near: 0.038, target: [X, 0.84, 1.08] }, { at: THROW, turn: -2, pitch: 29, near: 0.037, target: [X, 0.84, 1.06] },
        { at: FIRST + S, turn: 0, pitch: 45, near: far * 0.92, target: mid }, { at: SWAY, turn: 0, pitch: 49, near: far, target: mid }, { at: STOP + 0.1, turn: 0, pitch: 48, near: far * 0.97, target: mid }, { at: BEAR + 0.25, turn: 4, pitch: 29, near: phone ? 0.042 : 0.036, target: [X + 0.74, 0.88, 0.16] }, { at: LAUGH, turn: 4, pitch: 29, near: phone ? 0.042 : 0.036, target: [X + 0.74, 0.88, 0.16] }, { at: LAUGH + 1.4, turn: 0, pitch: 48, near: far, target: mid }, { at: END, turn: 0, pitch: 47, near: far * 1.04, target: mid },
      ],
      light: () => ({ night: 0.42, sky: ['#6c6fc4', '#ffb08a'], sun: '#ffc79a', much: 0.85 }),
      play(t) {
        const dance = hold(t, SWAY - 0.1, SWAY + 0.2, STOP - 0.1, STOP + 0.15), wave = Math.sin(((t - SWAY) / (3 * W4)) * Math.PI), eh = hold(t, BEAR + 0.2, BEAR + 0.45, LAUGH + 1, LAUGH + 1.4), cheer = ramp(t, LAUGH, LAUGH + 0.3)
        all.forEach(({ p: s, letter, i }) => {
          const since = letter < 0 ? -1 : t - hits[letter], lift = letter < 0 ? 0 : ramp(t, hits[letter] - 0.02 + 0.06 * dice(i), hits[letter] + 0.16 + 0.06 * dice(i)), sing = letter < 0 ? hold(t, SWAY, SWAY + 0.3, STOP, STOP + 0.2) : lift, jump = 0.06 * hop(since, 0, 0.32) + 0.018 * cheer * Math.abs(Math.sin(t * 9 + i)) + 0.006 * sing * Math.abs(Math.sin(t * 5.6 + i))
          const turn = lerp(0, Math.atan2(bear.position.x - s.x, bear.position.z - s.z - 0.35), eh * 0.85 * (letter < 0 ? 1 : 0.35)), lean = 0.17 * wave * dance; p.copy(s); if (letter >= 0) { p.x += 0.07 * (dice(i, 21) - 0.5) * (1 - lift); p.z += 0.07 * (dice(i, 22) - 0.5) * (1 - lift) } p.y += jump; q.setFromEuler(e.set(0.22 * (1 - sing) * (1 - eh), turn, -lean)); const c = bodies[i % 6]; c.put(Math.floor(i / 6), p, q, H)
          arms.put(i, p, q, lift > 0.3 ? H : 0); d.set(-Math.sin(lean) * -0.18 * lift, 0, 0)
          // The sheets lie in the hands, and then they are over the heads, turned to the lights.
          const k = 1 + 0.42 * lift; p.x += d.x + Math.sin(turn) * 0.045 * (1 - lift); p.y += lerp(0.066, 0.152, lift); p.z += lerp(0.046, 0.018, lift); q.setFromEuler(e.set(lerp(-1.25, -0.62, lift), turn * (1 - lift), -lean * lift)); sheets.put(i, p, q, lerp(dice(i, 23) < 0.33 ? 0.62 : 0, k, lift)); sheets.tint(i, lift > 0.5 ? '#ffffff' : '#a79a86')
        }); bodies.forEach((c) => { for (let j = Math.ceil(all.length / 6); j < c.n; j++) c.put(j, p, q, 0); c.send() }); arms.send(); sheets.send(); void named

        // He sings to the camera, then it is their turn.
        const about = ramp(t, TURN, TURN + 0.45), offer = hold(t, TURN + 0.35, TURN + 0.7, SQUEAK + 0.3, THROW - 0.25), throwing = hold(t, THROW - 0.3, THROW - 0.05, THROW + 0.02, THROW + 0.2), lead = hold(t, FIRST - 0.2, FIRST, STOP, STOP + 0.2); man.g.position.set(X + 0.05 * Math.sin(t * 3) * (1 - about), SY + 0.02 * Math.abs(Math.sin(t * 6)) * (1 - offer), SZ - 0.04 * about); man.g.rotation.set(0.1 * offer, Math.PI * about + 0.25 * Math.sin(t * 2.4) * (1 - about) + 0.3 * eh, -0.07 * wave * dance)
        man.arms[1].rotation.set(lerp(-1.75, -1.5, offer) + 0.5 * lead, 0, lerp(-0.5, 0, offer)); man.arms[0].rotation.set(-0.5 - 1.2 * (1 - about) * Math.abs(Math.sin(t * 1.9)) - 2.3 * throwing - lead * (1.9 + 0.5 * Math.sin((t - FIRST) * (TAU / S))), 0, 0.3 * (1 - about) - 0.3 * lead)
        const sq = hold(t, SQUEAK - 0.05, SQUEAK + 0.08, SQUEAK + 0.35, SQUEAK + 0.5), butt = hop(t, THROW + 0.3, THROW + 0.62), happy = ramp(t, FIRST, FIRST + 0.2); girl.g.position.y = y(GX, GZ) + 0.05 * sq + 0.08 * butt + 0.03 * happy * Math.abs(Math.sin(t * 6.5)); girl.g.rotation.y = 0.0; girl.g.rotation.x = -0.18 * sq; girl.arms.forEach((a, i) => a.rotation.set(-0.3 - 1.1 * sq - 2.3 * butt - 1.9 * happy * (1 - eh), 0, (i ? 1 : -1) * 0.3 * happy))

        ball.visible = t > TURN; const land = THROW + 0.42
        if (t < THROW) ball.position.copy(t < THROW - 0.3 ? V(X + 0.3, SY + R, SZ - 0.05) : V(X + 0.3, SY + R, SZ - 0.05).lerp(hand, ramp(t, THROW - 0.3, THROW))); else if (t < land) arc(t, hand, hers, THROW, land, 0.16); else if (t < hits[0]) arc(t, hers, up(spots[0]), land, hits[0], 0.3)
        else if (t < hits[8]) { const i = Math.min(7, Math.floor((t - FIRST) / S)); arc(t, up(spots[i]), up(spots[i + 1]), hits[i], hits[i + 1], 0.24) } else arc(t, up(spots[8]), V(X + 0.92, bear.position.y + 0.5, 0.02), hits[8], hits[8] + 0.75, 0.4)
        if (t > hits[8] + 0.75) { ball.position.set(X + 0.92, bear.position.y + 0.5 + 0.01 * Math.sin(t * 5), 0.02); } ball.rotation.set(t * 4 * (1 - ramp(t, hits[8] + 0.6, hits[8] + 0.8)), 0.3, 0.4)

        const roar = hold(t, BEAR, BEAR + 0.15, BEAR + 1.15, BEAR + 1.35), shy = hold(t, BEAR + 1.35, BEAR + 1.6, LAUGH + 0.2, LAUGH + 0.5), on = ramp(t, SWAY, SWAY + 0.3); bear.rotation.z = -0.09 * wave * dance; bear.rotation.y = -0.15; head.rotation.set(-0.45 * roar + 0.35 * shy, 0.25 * Math.sin(t * 4) * shy, 0); jaw.scale.setScalar(0.2 + roar * (1.1 + 0.12 * Math.sin(t * 26))); if (roar > 0 && ball.visible) ball.position.add(V(0, -0.0 * roar, -0.05 * roar)); paws.forEach((a, i) => a.rotation.set(-0.95 - 1.5 * cheer * (0.8 + 0.2 * Math.sin(t * 9 + i * 2)), 0, (i ? -1 : 1) * 0.25 * (1 - cheer))); song.visible = cheer < 0.5; song.position.y = 0.16 + 0.1 * shy; song.rotation.x = -0.5 + 0.35 * shy; void on
      },
    }
  },
})

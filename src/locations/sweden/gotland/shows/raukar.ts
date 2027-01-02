import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { eyeOf } from '@/engine/landscape'
import { dots, spell } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, chord, crowd, mould } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { STONE, dogRock, rauk, rock } from '../models'
import { clear, from } from '../stage'

export const title = 'Stones from the right side'
const WIDE = 12.6, MID = 2.2, ROW = -12.6, YAW = -4, PITCH = 16, NEAR = 0.36, LOOK: [number, number, number] = [2.7, -0.4, -11.2]

export default defineFinale({
  text: 'The Old Man of Hoburgen, in the far south of Gotland, is a rock with the head of a man, but only from one angle. So there is a sign that tells you where to stand. From anywhere else he is just a rock.',
  source: 'https://sv.wikipedia.org/wiki/Hoburgsgubben',

  // Midsummer night on the beach of Fårö. Three swells roll in from the north, and where each of them has been, odd stones stand in the sea. A family looks at them and sees nothing, until the girl finds the spot where you have to stand. Then she throws her stick, and one of the old stones on the beach has been waiting for that for a very long time.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, SWELL = [2.3, 3.4, 4.5], TILT = 5.3, FOUND = 8.0, SEEN = 10.9, THROW = 12.9, TURN = 14.8, BACK = 16.0, END = 19.4
    clear(stage); away(root, stage.target('raukar')) // rebuilt below, because one of them has something to do
    const land = ground(), s = land.spot('raukar'), g = kit.live(root, s.x, s.y, s.z), aim = (x: number, y: number, z: number): [number, number, number] => [s.x + x, s.y + y, s.z + z], floor = (x: number, z: number) => Math.max(-s.y, land.floor(s.x + x, s.z + z) - s.y)
    for (const [x, z, h, i] of [[-0.62, -0.18, 0.78, 1], [-0.22, -0.5, 1.0, 2], [0.24, -0.42, 0.7, 3], [0.62, -0.3, 0.86, 4], [-0.8, 0.28, 0.46, 5], [-0.12, 0.02, 0.5, 6], [0.86, 0.1, 0.4, 7], [0.0, -0.85, 0.5, 9]] as const) rauk(kit, g, x, z, h, i)
    for (let i = 0; i < 26; i++) { const a = dice(i, 1) * TAU, r = 0.35 + 0.6 * dice(i, 2); kit.ball(g, STONE[i % 4], 0.035 + 0.03 * dice(i, 3), Math.cos(a) * r, 0, Math.sin(a) * r, 0.025) }
    const dog = kit.live(g), HOME = V(0.42, 0, 0.5); dogRock(kit, dog, 0.76); const tail = kit.live(dog, -0.31, 0.46, 0); rock(kit, tail, [[0.05, -0.02], [0.045, 0.05], [0.03, 0.12], [0.012, 0.17]], 4, { sides: 7 })

    // ---------- the letters: stones in the sea, each as far out as it likes, and right from one place only ----------
    const eye = eyeOf(LOOK, PITCH, NEAR, YAW, 56.3), name = spell('GOTLAND', stage), S = WIDE / (name.wide + 1.0), OUT = [0.8, -1.0, 1.3, -0.5, 1.1, -1.2, 0.2], WHEN = [0, 2, 1, 0, 2, 1, 0], cos = Math.cos((YAW * Math.PI) / 180), sin = Math.sin((YAW * Math.PI) / 180), deep = (eye.x - MID) * sin + (eye.z - ROW) * cos
    const spot = (x: number, y: number, letter: number, wobble: number) => { const o = OUT[letter] + wobble, k = (deep - o) / deep, u = MID + x * cos - eye.x + 0, v = ROW - x * sin - eye.z; return V(eye.x + u * k, y * k, eye.z + v * k) }
    const kinds = [0, 1, 2, 3].map((k) => mould((q) => { rock(kit, q, [[0.045, -0.075], [0.078, -0.045], [0.084, 0], [0.066, 0.025], [0.08, 0.05], [0.05, 0.08]], k * 3 + 2, { rough: 0.24, sides: 9 }) })), marks = name.strokes.flatMap((k) => dots([k], 0.075)).map((d, i) => ({ i, letter: d.letter, p: spot((d.x + (d.letter - 3) * 0.17) * S, (d.y + 0.5) * S + 0.02, d.letter, 0.3 * Math.sin(d.x * 9)), turn: dice(i, 1) * TAU, size: V(S * (1 + 0.3 * dice(i, 2)), S * (1.05 + 0.2 * dice(i, 3)), S * (1.4 + 0.7 * dice(i, 4))).multiplyScalar((deep - OUT[d.letter]) / deep) }))
    // Some of the rubble around their feet, and a few that belong to nobody.
    for (let n = 0; n < 7; n++) { const all = marks.filter((d) => d.letter === n), low = all.filter((d) => d.p.y < 0.3); for (let k = 0; k < 7; k++) { const o = low[Math.floor(dice(k, n) * low.length)] ?? all[0]; marks.push({ i: marks.length, letter: n, p: V(o.p.x + 0.5 * (dice(k, n + 2) - 0.5), 0.02, o.p.z + 0.7 * (dice(k, n + 5) - 0.4)), turn: k, size: V(1, 0.8, 1).multiplyScalar(0.9 + 1.1 * dice(k, n + 9)) }) } }
    const lumps = kinds.map((m) => { const c = crowd(root, m, Math.ceil(marks.length / 4)); c.mesh.castShadow = c.mesh.receiveShadow = true; return c }), foam = crowd(root, new T.CircleGeometry(0.2, 12).rotateX(-Math.PI / 2), marks.length, new T.MeshStandardMaterial({ color: '#f2fffb', transparent: true, opacity: 0.6, roughness: 1, depthWrite: false })); marks.forEach(({ i }) => lumps[i % 4].tint(Math.floor(i / 4), ['#ffffff', '#f3ead9', '#e9e2d2'][i % 3]))
    const HIGH = S + 0.5, risen = (n: number, t: number) => { const a = SWELL[WHEN[n]] + 0.15 + 0.14 * OUT[n] * -1; return ramp(t, a, a + 1.0) }

    // ---------- a long swell, with foam on its back ----------
    const swell = SWELL.map((_, w) => { const pos: number[] = [], col: number[] = [], c = new T.Color(), N = 40, B: [number, number][] = [[-1.3, 0], [-0.8, 0.16], [-0.35, 0.42], [-0.05, 0.54], [0.16, 0.5], [0.3, 0.36], [0.4, 0.16], [0.6, 0]], at = (i: number, j: number) => { const x = (j / N - 0.5) * 13.5, k = Math.sin(Math.PI * Math.min(1, Math.max(0, j / N))) ** 0.6 * (0.85 + 0.2 * Math.sin(x * 0.9 + w * 2)); return [x, B[i][1] * k, B[i][0] * (0.6 + 0.4 * k) - 0.012 * x * x + 0.18 * Math.sin(x * 0.7 + w)] }; for (let j = 0; j < N; j++) for (let i = 0; i < B.length - 1; i++) for (const [a, b] of [[i, j], [i, j + 1], [i + 1, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]]) { pos.push(...at(a, b)); c.set(a === 3 || a === 4 ? '#f4fffc' : a > 4 ? '#6fcfcb' : '#2f97a8'); if (a === 5 && dice(b, w) > 0.5) c.set('#e8fbf8'); col.push(c.r, c.g, c.b) } const o = kit.live(root), m = kit.mesh(o, kit.colored(pos, col), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, side: T.DoubleSide })); m.userData.keep = true; return o })

    // ---------- the family ----------
    const people = [['#d8573c', { hat: '#f0e6cc', trousers: '#d9c79a' }, 0.86], ['#3f78b5', { skirt: '#f2efe6', hair: '#e2c069' }, 0.8], ['#f2c230', { trousers: '#3f8f86', hair: '#c9682f' }, 0.6]] as const, START = [[1.22, 0.62], [1.42, 0.36], [-0.12, 0.78]], cast = people.map(([c, look, size]) => { const d = doll(kit, g, c, look), arms = [limb(kit, d, c, -1), limb(kit, d, c, 1)]; d.scale.setScalar(size); return { d, arms } })
    const camera = kit.live(cast[0].d, 0, 0.3, 0.17); kit.box(camera, '#2b2e36', 0.1, 0.07, 0.05); const lens = kit.disk(camera, '#4a5160', 0.024, 0.05, 0, 0.035, 0.02); lens.rotation.x = Math.PI / 2; const flash = kit.halo(camera, '#ffffff', 0.7, 0, 0.05, 0.06, { always: true })
    const MARK = V(-0.72, 0, 0.7), post = kit.live(g, MARK.x - 0.24, floor(MARK.x - 0.24, MARK.z - 0.1), MARK.z - 0.1); kit.rod(post, '#8a6a4c', [0, 0, 0], [0, 0.36, 0], 0.013); kit.box(post, '#24567c', 0.2, 0.15, 0.016, 0, 0.29, 0.006); kit.ball(post, '#ffffff', 0.062, 0, 0.365, 0.015, 0.035, 0.006); kit.ball(post, '#24567c', 0.026, 0, 0.365, 0.02, 0.026, 0.006)
    const feet = kit.live(g, MARK.x, floor(MARK.x, MARK.z) + 0.012, MARK.z); kit.disk(feet, '#f7c93a', 0.12, 0.006, 0, 0, 0, 0.12, 24); for (const k of [-1, 1]) { kit.ball(feet, '#24567c', 0.02, k * 0.035, 0.008, -0.02, 0.004, 0.034); kit.ball(feet, '#24567c', 0.016, k * 0.032, 0.008, 0.035, 0.004, 0.019) }
    const stick = kit.live(g); kit.rod(stick, '#7a5236', [-0.13, 0, 0], [0.13, 0, 0], 0.014); kit.rod(stick, '#7a5236', [0.04, 0, 0], [0.09, 0.05, 0], 0.009)

    const v = V(), q = new T.Quaternion(), e = new T.Euler(), WATER = V(1.75, -s.y, -1.7), IN = THROW + 0.75, land1 = BACK - 0.35
    const wide = { yaw: YAW, pitch: PITCH, near: NEAR, high: NEAR * 0.95, target: LOOK }
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 300, to: 600, dur: 1.8, vol: 0.09 })], [0.9, () => { sound.note(98, { voice: 'wood', dur: 0.03, vol: 0.12 }) }], [0.35, () => sound.tune('74:.5 78:.5 81:1', { bpm: 190, voice: 'glass', vol: 0.07 })],
        ...SWELL.map((at, i): Cue => [at - 0.5, () => { sound.hiss({ from: 260, to: 1500, dur: 0.6, vol: 0.14 }); sound.hiss({ from: 1500, to: 200, dur: 1.5, vol: 0.24 }); sound.note(31 - i, { voice: 'wood', dur: 0.6, vol: 0.2 }) }]), ...SWELL.map((at, i): Cue => [at + 0.4, () => { marks.filter((m, k) => WHEN[m.letter] === i && k % 6 === 0).forEach((m) => sparks.burst(V(m.p.x, 0.1, m.p.z), { n: 7, colors: ['#ffffff', '#dff6f4'], up: 1.8, speed: 0.8, size: 0.05 })); for (const k of [0, 0.14, 0.3]) sound.note(40 + i * 3 + k * 10, { voice: 'wood', dur: 0.12, vol: 0.14, delay: k }) }]),
        // Hm? Hm. A question in the bass that gets its answer when they find the spot.
        [TILT + 0.3, () => sound.tune('62:1 65:1 68:2', { bpm: 150, voice: 'wood', vol: 0.12 })], [TILT + 1.5, () => sound.tune('61:1 64:1 67:2', { bpm: 150, voice: 'wood', vol: 0.12 })], [FOUND - 0.3, () => sound.tune('79:.5 84:1', { bpm: 260, voice: 'glass', vol: 0.12 })], ...[[0, [50, 57, 62]], [0.8, [53, 60, 65]], [1.6, [55, 62, 67]], [2.4, [57, 64, 69]]].map(([d, n]): Cue => [FOUND + 0.2 + (d as number), () => (n as number[]).forEach((m) => sound.note(m, { voice: 'organ', dur: 0.9, vol: 0.05 }))]),
        [SEEN, () => { perform('cave', 'hoard'); sound.tune('74:.5 78:.5 81:.5 86:2.5', { bpm: 170, voice: 'glass', vol: 0.12 }) }], chord(sound, SEEN, [50, 57, 62, 66, 69], { dur: 2.4, vol: 0.055 }), [SEEN + 0.8, () => sound.note(98, { voice: 'wood', dur: 0.03, vol: 0.1 })],
        [THROW, () => sound.glide(420, 950, { dur: 0.4, vol: 0.07 })], [THROW + 0.45, () => { sound.glide(240, 330, { dur: 0.12, vol: 0.12, type: 'sawtooth' }); sound.note(33, { voice: 'wood', dur: 0.2, vol: 0.25 }) }], [IN + 0.55, () => { sound.hiss({ from: 1800, to: 250, dur: 0.8, vol: 0.32 }); sound.note(29, { voice: 'wood', dur: 0.5, vol: 0.32 }); sparks.burst(V(s.x + WATER.x, 0.1, s.z + WATER.z), { n: 60, colors: ['#ffffff', '#bfeeee'], up: 2.4, speed: 1, size: 0.05 }) }],
        [TURN + 0.35, () => sound.tune('62:.5 61:.5 60:1', { bpm: 170, voice: 'brass', vol: 0.06 })], [land1, () => { sound.note(31, { voice: 'wood', dur: 0.3, vol: 0.32 }); sparks.burst(aim(HOME.x, 0.3, HOME.z), { n: 40, colors: ['#ffffff', '#bfeeee'], up: 0.8, speed: 1.1, size: 0.03 }) }], [BACK + 0.75, () => sound.note(98, { voice: 'wood', dur: 0.03, vol: 0.14 })], [BACK + 1.0, () => sound.tune('74:.5 78:.5 81:.5 86:2', { bpm: 200, voice: 'glass', vol: 0.12 })],
      ],
      shots: from([
        { at: 0, yaw: 34, pitch: 15, near: 0.062, target: aim(0.5, 0.36, 0.3) }, { at: 1.2, yaw: 36, pitch: 15, near: 0.066, target: aim(0.4, 0.38, 0.2) }, { at: SWELL[0] + 0.4, yaw: 47, pitch: 17, near: 0.2, target: aim(-2.0, 0.5, -1.6) }, { at: SWELL[2] + 0.8, yaw: 52, pitch: 16, near: 0.21, target: aim(-2.6, 0.5, -1.9) },
        { at: TILT + 1.2, yaw: 44, pitch: 15, near: 0.095, target: aim(-0.2, 0.45, -0.1) }, { at: FOUND - 0.1, yaw: 30, pitch: 15, near: 0.085, target: aim(-0.3, 0.42, 0.2) }, { at: SEEN - 0.3, ...wide }, { at: THROW - 1.0, ...wide },
        { at: THROW - 0.05, yaw: 14, pitch: 15, near: 0.066, target: aim(0.15, 0.4, 0.3) }, { at: IN + 0.5, yaw: 10, pitch: 17, near: 0.082, target: aim(0.6, 0.4, -0.1) }, { at: TURN + 0.3, yaw: 6, pitch: 15, near: 0.064, target: aim(0.2, 0.4, 0.3) }, { at: BACK + 0.9, yaw: 6, pitch: 15, near: 0.06, target: aim(0.15, 0.4, 0.3) }, { at: END - 0.7, ...wide }, { at: END, ...wide },
      ]),
      light: (t) => ({ night: 0.12, sky: ['#6f86c4', '#ffc39a'], sun: '#ffb27c', much: 0.95 * hold(t, 0, 0.8, END - 1, END) }),
      play(t) {
        const sink = ramp(t, END - 0.3, END); for (const { i, letter, p: o, turn, size } of marks) { const k = risen(letter, t) * (1 - sink); lumps[i % 4].put(Math.floor(i / 4), v.set(o.x, o.y - HIGH * (1 - k), o.z), q.setFromEuler(e.set(0, turn, 0)), k > 0 ? size : 0); const f = o.y < 0.35 ? hold(t, SWELL[WHEN[letter]] + 0.2, SWELL[WHEN[letter]] + 0.7, END, END + 1) : 0; foam.put(i, v.set(o.x, 0.03 + (i % 9) * 0.0006, o.z), q.identity(), f * (1.3 + 0.25 * Math.sin(t * 2 + i) + 0.8 * (1 - ramp(t, SWELL[WHEN[letter]] + 0.7, SWELL[WHEN[letter]] + 2.5)))) } lumps.forEach((c) => c.send()); foam.send()
        swell.forEach((o, i) => { const k = part(t, SWELL[i] - 1.2, SWELL[i] + 1.2), up = Math.sin(Math.PI * k) ** 0.7; o.visible = k > 0 && k < 1; o.position.set(3.4, -0.02, lerp(-16.2, -10.4, k)); o.scale.set(0.95, Math.max(0.01, 1.25 * up), 1) })
        // This way? That way? She walks on and looks at her feet.
        const lean = (i: number) => hold(t, TILT + 0.2 + i * 0.25, TILT + 0.6 + i * 0.25, FOUND - 0.4, FOUND) * Math.sin((t - TILT) * 2.8 + i * 2.1), found = ramp(t, FOUND - 1.4, FOUND - 0.4), join = ramp(t, FOUND + 0.4, FOUND + 1.6), puzzled = ramp(t, TURN, TURN + 0.35), gone = hold(t, TURN + 0.3, TURN + 0.6, land1, BACK), north = ramp(t, SWELL[0] - 1.0, SWELL[0] - 0.5)
        cast.forEach(({ d, arms }, i) => {
          const kid = i === 2; let [x, z] = START[i]; const go = kid ? found : join; x = lerp(x, kid ? MARK.x : [-0.42, -0.16][i], go); z = lerp(z, kid ? MARK.z : [0.68, 0.44][i], go); const walk = go > 0 && go < 1, y = Math.max(0, floor(x, z)) + 0.012
          d.position.set(x, y + (walk ? 0.03 * Math.abs(Math.sin(t * 11 + i)) : 0), z); const look = i === 0 ? lerp(-2.0, Math.PI, north) : i === 1 ? lerp(-1.7, Math.PI - 0.15, north) : lerp(0.75, Math.PI, north); d.rotation.set(0, walk ? -Math.PI / 2 - (kid ? 0 : 0.5) : look, 0.42 * lean(i)); arms.forEach((a, n) => a.rotation.set(walk ? 0.5 * Math.sin(t * 11 + n * 3) : -0.2, 0, 0))
          if (i === 0) { arms.forEach((a, n) => a.rotation.set(-1.45, 0, (n ? -1 : 1) * 0.35)); if (t > TURN - 0.1) d.rotation.y = lerp(Math.PI, Math.atan2(HOME.x - x, HOME.z - z), puzzled) } if (i === 1) { arms.forEach((a) => (a.rotation.x -= 2.4 * hold(t, SEEN - 0.2, SEEN + 0.1, SEEN + 1, SEEN + 1.4))); if (t > TURN - 0.1) d.rotation.y = lerp(Math.PI - 0.15, Math.atan2(HOME.x - x, HOME.z - z), puzzled); arms[1].rotation.x -= 1.9 * gone }
          if (kid) { const cheer = hold(t, FOUND - 0.2, FOUND, SEEN + 1.0, SEEN + 1.4), j = hop(t, FOUND, FOUND + 0.35) + hop(t, FOUND + 0.4, FOUND + 0.75) + hop(t, SEEN, SEEN + 0.35) + hop(t, BACK + 0.9, BACK + 1.2) + hop(t, BACK + 1.25, BACK + 1.55); d.position.y += 0.13 * j; arms[0].rotation.x -= 2.5 * cheer * (0.88 + 0.12 * Math.sin(t * 12)); const swing = hold(t, THROW - 0.5, THROW - 0.15, THROW, THROW + 0.15); arms[1].rotation.x = -0.5 - 2.4 * swing - 1.0 * hold(t, THROW, THROW + 0.12, THROW + 0.3, THROW + 0.7); if (t > THROW - 0.6) d.rotation.y = lerp(Math.PI - 0.9, 1.1, ramp(t, BACK - 0.3, BACK)) }
        })
        flash.visible = Math.abs(t - 0.95) < 0.05 || Math.abs(t - SEEN - 0.85) < 0.05 || Math.abs(t - BACK - 0.8) < 0.05
        // The stone that everybody takes for a dog. They are not wrong.
        const alert = ramp(t, THROW, THROW + 0.15), out = part(t, THROW + 0.4, IN + 0.55), home = part(t, land1 - 0.75, land1), away1 = out >= 1 && home <= 0; dog.visible = !away1; const air = home > 0 ? 1 - home : out; dog.position.lerpVectors(HOME, WATER, air); dog.position.y = lerp(HOME.y, -s.y - 0.5, air > 0.85 ? (air - 0.85) / 0.15 : 0) + 0.85 * hop(air, 0, 1) + 0.03 * Math.abs(Math.sin(t * 26)) * alert * (1 - ramp(t, THROW + 0.35, THROW + 0.4)); const course = -Math.atan2(WATER.z - HOME.z, WATER.x - HOME.x), shake = hold(t, land1 + 0.03, land1 + 0.1, land1 + 0.4, land1 + 0.55)
        dog.rotation.set(0.22 * Math.sin(t * 46) * shake, out > 0 && home <= 0 ? course : home > 0 && home < 1 ? course + Math.PI * (1 - ramp(home, 0.75, 1)) - course * ramp(home, 0.75, 1) : course * alert * (home >= 1 ? 0 : 1), (home > 0 ? -1 : 1) * 0.35 * (1 - 2 * air) * (air > 0 && air < 1 ? 1 : 0)); tail.rotation.set(0.6 * Math.sin(t * 24) * (alert * (home >= 1 ? 1 - ramp(t, land1 + 0.5, land1 + 0.6) : 1)), 0, 0.5)
        const throwing = part(t, THROW, IN); cast[2].d.updateMatrixWorld(true); const hand = g.worldToLocal(cast[2].arms[1].localToWorld(V(0.02, -0.19, 0.03))); if (home > 0) { dog.updateMatrixWorld(true); stick.position.copy(g.worldToLocal(dog.localToWorld(V(0.38, 0.585, 0)))); stick.rotation.set(0, dog.rotation.y + Math.PI / 2, 0) } else if (throwing > 0) { stick.position.lerpVectors(hand, WATER, throwing); stick.position.y += 0.8 * hop(throwing, 0, 1); stick.rotation.set(0, 0.6, -throwing * 15) } else { stick.position.copy(hand); stick.rotation.set(0, 0.6, 0.5) } stick.visible = home > 0 || throwing < 1
      },
    }
  },
})

import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, mould } from '@/engine/stagecraft'
import { spell } from '@/engine/letters'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { NAME, SHIPS, hush, waters } from '../stage'

export const title = 'A sea with a winch'
/** The name stands on the pale land in the north, turned to the opening view: in one row, or in two on a phone. */
const YAW = (14 * Math.PI) / 180

export default defineFinale({
  text: 'Ingmar Bergman wanted to film Mozart’s Magic Flute in the old theatre at Drottningholm. But the scenery there was thought too fragile for a film crew. So the whole stage was carefully copied in a studio, down to the wind machines.',
  source: 'https://en.wikipedia.org/wiki/The_Magic_Flute_(1975_film)',

  // On the lawn at Drottningholm four men turn the old winch, and the whole county is the stage: clouds on ropes, wooden waves in the real sea, and the whole name comes down from above at once, as all the scenery did here in one turn of the winch. Then they have their coffee. The goddess who brings the sun is still half way.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), sea = waters(stage); hush(stage, ...SHIPS, 'pendel', 'arlanda', 'sj')
    const UP = 0.9, DROP = 3, CALM = 12.5, DOWN = 6.2, STUCK = 7.8, SHOUT = 10.2, LAND = 11.7, WIDER = 13.6, END = 17.2, tall = typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8, ROWS: [number, number][] = tall ? [[-4.6, -12.6], [-3.9, -9.4]] : [[-4.1, -12.4]]

    // ---------- the men who do all this, on the lawn in front of the theatre ----------
    const lawn = land.spot('theatre'), C = V(lawn.x - 0.02, 0, lawn.z + 0.62), S = 0.44, W = -0.75; C.y = land.floor(C.x, C.z)
    const crew = kit.live(root, C.x, C.y, C.z); crew.scale.setScalar(S); const drum = kit.live(crew, W, 0, 0); kit.disk(drum, '#9a6b42', 0.13, 0.62, 0, 0, 0, 0.13, 12); for (let i = 0; i < 5; i++) kit.ring(drum, '#cdbb92', 0.14, 0.02, 0, 0.36 + i * 0.045, 0).rotation.x = Math.PI / 2; for (const a of [0, Math.PI / 2]) { const b = kit.box(drum, '#c98f55', 1.24, 0.045, 0.045, 0, 0.24, 0); b.rotation.y = a }
    for (const [x, y, z] of [[-5, 24, -26], [6, 26, -20]] as const) kit.rod(crew, '#e6d8b4', [W, 0.47, 0], [x, y, z], 0.014)
    const men = ['#c8b48a', '#7a8a9a', '#a5674a', '#6f7f5a'].map((c, i) => { const d = doll(kit, crew, c, { trousers: '#3f3a38', hat: i % 2 ? '#3a3230' : undefined, hair: ['#8a5a34', '#6d4630', '#c9c5bd', '#3a2a22'][i] }), arms = [-1, 1].map((s) => limb(kit, d, '#e8dcc0', s)), cup = kit.live(arms[1], 0.02, -0.2, 0.02); kit.disk(cup, '#ffffff', 0.032, 0.06, 0, -0.03, 0, 0.04, 10); kit.disk(cup, '#5a3420', 0.034, 0.004, 0, 0.027, 0, 0.034, 10); return { d, arms, cup, a: (i / 4) * TAU, i } })
    const table = kit.live(crew, 0.72, 0, 0.12); kit.box(table, '#a5825a', 0.5, 0.03, 0.34, 0, 0.27, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(table, '#8a6a4c', 0.035, 0.27, 0.035, a * 0.21, 0, b * 0.13); kit.disk(table, '#4a4f58', 0.055, 0.12, -0.1, 0.3, 0, 0.04, 12); kit.rod(table, '#4a4f58', [-0.06, 0.36, 0], [0.0, 0.42, 0], 0.012); kit.disk(table, '#f4efe3', 0.1, 0.012, 0.12, 0.3, 0); for (let i = 0; i < 6; i++) kit.ball(table, '#c98540', 0.032, 0.12 + Math.cos(i * 1.05) * 0.055, 0.325, Math.sin(i * 1.05) * 0.055, 0.02)

    // ---------- clouds on ropes, far up in the north where they hide nothing ----------
    const clouds = [[-15, 4.3, -10, 1.5], [-10.5, 5.4, -15, 1.7], [-5, 4.7, -17, 1.5], [0.5, 5.6, -17, 1.8], [6, 4.7, -16.5, 1.6], [11.5, 5.4, -14.5, 1.5]].map(([x, y, z, k], i) => { const g = kit.live(root), c = kit.group(g, 0, 0, 0); g.rotation.y = YAW; c.scale.setScalar(k); for (const [a, b, r] of [[0, 0, 0.62], [0.62, -0.1, 0.45], [-0.62, -0.1, 0.45], [1.1, -0.2, 0.28], [-1.1, -0.2, 0.28], [0.3, 0.22, 0.42]]) { kit.ball(c, '#4a586c', r, a, b, 0, r * 0.62, 0.07); kit.ball(c, '#6d7c90', r * 0.8, a, b + 0.06, 0.05, r * 0.45, 0.05) } for (const s of [-0.8, 0.8]) kit.rod(g, '#cdbb92', [s * k, 0, 0], [s * k, 9, 0], 0.02); return { g, x, y, z, from: i < 3 ? -13 : 13, i } })
    const bolts = [[-8, -15.5], [3.4, -16]].map(([x, z]) => { const b = kit.live(root, x, 1.2, z); b.rotation.y = YAW; b.scale.setScalar(1.7); kit.cut(b, kit.lit('#fff6c8'), [[0.1, 2.2], [0.5, 2.2], [0.2, 1.3], [0.5, 1.3], [-0.25, 0], [0, 1], [-0.25, 1]], 0.03); return b })

    // ---------- wooden waves, wherever there is real water ----------
    const berths: { p: T.Vector3; i: number }[] = []; for (let j = -24; j < 26; j++) for (let i = -20; i < 21; i++) { const x = i * 1.12 + (j % 2) * 0.56, z = j * 0.78 - x * 0.25; if (Math.hypot(x, z) < 17.9 && [-0.5, 0, 0.5].every((k) => sea.spot(x + k, z) >= 2)) berths.push({ p: V(x, 0, z), i: j * 50 + i }) }
    const waves = crowd(root, mould((g) => { const line = (up: number, h: number): [number, number][] => [[-0.5, -0.2], [0.5, -0.2], ...Array.from({ length: 17 }, (_, k): [number, number] => { const x = 0.5 - k / 16; return [x, up + h * Math.abs(Math.cos(x * Math.PI * 3)) ** 0.7] })]; kit.cut(g, '#f2fafa', line(0.045, 0.1), 0.025, 0, 0, 0); kit.cut(g, '#2f7ba2', line(0.015, 0.1), 0.045, 0, 0, 0) }), berths.length)
    const ship = kit.live(root); { const o = kit.group(ship, 0, 0, 0); o.scale.setScalar(0.95); kit.cut(o, '#8a5a34', [[-0.62, 0.16], [-0.5, -0.16], [0.42, -0.16], [0.7, 0.24], [0.34, 0.12]], 0.06); kit.rod(o, '#6b4a35', [0, 0, 0], [0, 1.15, 0], 0.025); kit.cut(o, '#fbf3dc', [[-0.34, 0.32], [0.28, 0.32], [0.42, 0.66], [0.24, 1], [-0.24, 1]], 0.03, 0.03, 0, 0.05); kit.cut(o, '#c8402f', [[0, 1.15], [-0.28, 1.22], [0, 1.29]], 0.02) }

    // ---------- the name: gilded boards that come down on ropes ----------
    const name = spell(tall ? NAME : NAME.replace('\n', ' '), stage), size = (tall ? 12.5 : 18.4) / name.wide, wood = new T.MeshStandardMaterial({ color: '#8a5530', roughness: 0.9 }), leaf = new T.MeshStandardMaterial({ color: '#ffd865', emissive: '#ffb52e', emissiveIntensity: 0.4, roughness: 0.45 })
    const boards = [...new Set(name.strokes.map((s) => s.letter))].map((n, i) => {
      const top = n < 10, [bx, bz] = ROWS[tall && !top ? 1 : 0], strokes = name.strokes.filter((s) => s.letter === n), low = (tall ? (top ? 0.68 : -0.68) : 0) - 0.5, xs = strokes.flatMap((s) => [0, 0.25, 0.5, 0.75, 1].map((k) => s.at(k).x)), x0 = Math.min(...xs), x1 = Math.max(...xs), cx = ((x0 + x1) / 2) * size, o = kit.live(root), b = kit.live(o, -cx, 0.09 - low * size, 0), rope = kit.live(o, 0, size * 0.95, 0), at = V(bx + cx * Math.cos(YAW), 0, bz - cx * Math.sin(YAW)); at.y = Math.max(0, ...[-0.4, 0, 0.4].map((k) => land.floor(at.x + k, at.z))); b.scale.setScalar(size); o.rotation.y = YAW
      for (const [m, half, z] of [[wood, 0.105, -0.05], [wood, 0.105, -0.03], [leaf, 0.08, 0]] as const) band(b, strokes.filter((s) => s.long > 0.1), strokes.filter((s) => s.long > 0.1).map(() => 0), m, { half, z }).shown(99)
      for (const s of strokes) if (s.long <= 0.1) { const d = s.at(0.5); kit.ball(b, wood, 0.11, d.x, d.y, -0.04, 0.11, 0.03); kit.ball(b, leaf, 0.09, d.x, d.y, 0, 0.09, 0.04) }
      for (const k of [-0.32, 0.32]) { kit.rod(rope, '#cdbb92', [k * (x1 - x0) * size, 0, -0.06], [k * (x1 - x0) * size, 12, -0.06], 0.016); kit.rod(o, '#7a5236', [k * (x1 - x0) * size, 0.7, -0.08], [k * (x1 - x0) * size, -0.02, -0.5], 0.03) }
      return { o, at, down: DROP + 0.9 + 0.14 * dice(i, 3), i }
    })

    // ---------- the goddess on her cloud, with the sun ----------
    const HX = C.x + 0.66, HZ = C.z + 0.02, cloud = kit.live(root, HX, 0, HZ); { const o = kit.group(cloud, 0, 0, 0); o.scale.setScalar(0.4); for (const [x, y, r] of [[-0.55, 0, 0.3], [0, -0.05, 0.4], [0.55, 0, 0.3], [0.28, 0.12, 0.28], [-0.28, 0.12, 0.28]]) kit.ball(o, '#fbf8f0', r, x, y - 0.12, -0.12, r * 0.62, r * 0.4) } for (const x of [-0.25, 0.25]) kit.rod(cloud, '#e6d8b4', [x, 0, -0.05], [x, 9, -0.05], 0.007)
    const diva = kit.live(root), her = doll(kit, diva, '#7a4fc0', { skirt: '#7a4fc0', hair: '#e8e0d4' }), wave = [-1, 1].map((s) => limb(kit, her, '#7a4fc0', s, 0.2)), cup = kit.live(wave[1], 0.02, -0.22, 0.03); diva.scale.setScalar(0.52); kit.disk(cup, '#ffffff', 0.034, 0.06, 0, -0.03, 0, 0.042, 10); kit.ball(her, '#e8e0d4', 0.085, 0, 0.55, -0.03, 0.12); for (let i = 0; i < 7; i++) { const a = Math.PI * (0.1 + (i / 6) * 0.8); kit.cone(her, '#ffe08a', 0.02, 0.1, Math.cos(a) * 0.13, 0.5 + Math.sin(a) * 0.13, -0.05, 4).rotation.z = a - Math.PI / 2 } for (const s of [-1, 1]) kit.ball(her, '#e58f7a', 0.016, s * 0.055, 0.405, 0.075); const mouth = kit.live(her, 0, 0.392, 0.088); kit.ball(mouth, '#7a2230', 0.02, 0, 0, 0, 0.024, 0.01)
    const sun = kit.live(root), rays = kit.live(sun); kit.disk(sun, kit.lit('#ffd35a'), 0.55, 0.04, 0, 0, 0, 0.55, 28).rotation.x = Math.PI / 2; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = kit.cut(rays, kit.lit(i % 2 ? '#f2b63a' : '#ffe08a'), [[-0.07, 0.6], [0.07, 0.6], [0, i % 2 ? 0.95 : 1.15]], 0.03); r.rotation.z = a } for (const s of [-1, 1]) kit.ball(sun, '#8a5a24', 0.05, s * 0.17, 0.1, 0.05); kit.tube(sun, '#8a5a24', [-0.22, -0.1, 0, 0.1, 0.22].map((x) => [x, -0.2 + 1.8 * x * x, 0.05]), 0.024); kit.halo(sun, '#ffd27a', 4, 0, 0, -0.05, { strength: 0.35 }); kit.rod(sun, '#e6d8b4', [0, 0.5, -0.03], [0, 16, -0.03], 0.016)

    const p = V(), v = V(), q = new T.Quaternion(), e = new T.Euler(), one = V(), wide: [number, number, number] = [-3, 0.8, -4.6], crewAt: [number, number, number] = [C.x - 0.12, C.y + 0.25, C.z], cafe: [number, number, number] = [C.x + 0.24, C.y + 0.36, C.z]
    const FLASH = [2.9, 5.4], thunder = (a: number): Cue[] => [[a, () => sound.hiss({ from: 3200, to: 1200, dur: 0.12, vol: 0.18 })], [a + 0.22, () => { sound.hiss({ from: 220, to: 50, dur: 1.2, vol: 0.45 }); sound.note(26, { voice: 'organ', dur: 0.9, vol: 0.16 }) }]], PIPES = '79:.5 81:.5 83:.5 84:.5 86:1.4'
    const winding = (t: number) => hold(t, 0.2, 0.4, DOWN + 1.2, STUCK) + hold(t, SHOUT + 0.75, SHOUT + 0.95, WIDER + 0.2, WIDER + 0.6)
    return {
      seconds: END,
      cues: [
        ...[0.1, 0.35, 0.6].map((a): Cue => [a, () => sound.note(41, { voice: 'wood', dur: 0.2, vol: 0.34 })]), ...beat(UP, 0.3, 7, (i) => { sound.note([57, 54][i % 2], { voice: 'wood', dur: 0.06, vol: 0.12 }); sound.glide(150 + i * 7, 180 + i * 7, { dur: 0.2, type: 'sawtooth', vol: 0.02 }) }), [UP, () => sound.hiss({ from: 300, to: 900, dur: 2, vol: 0.14 })],
        [DROP - 0.6, () => sound.hiss({ from: 380, to: 800, dur: 4, vol: 0.13 })], ...FLASH.flatMap(thunder), ...beat(DROP - 0.4, 0.36, 12, (i) => [[43, 50, 58], [42, 50, 57], [43, 51, 60], [38, 50, 54]][Math.floor(i / 4) % 4].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.2, vol: 0.05 }))),
        ...boards.map(({ down, i, at }): Cue => [down + 0.5, () => { sound.note(67 + [0, 2, 3, 5, 7, 8, 11, 12, 14, 15, 7, 12, 19][i], { voice: 'glass', dur: 0.9, vol: 0.05 }); if (i % 4 === 0) sound.note(45, { voice: 'wood', dur: 0.1, vol: 0.2 }); sparks.burst(at.clone().setY(at.y + 0.05), { n: 9, colors: ['#d8d3c0', '#bdb8a6'], up: 0.5, speed: 1, size: 0.05 }) }]),
        [DOWN, () => sound.tune('91:.5 88:.5 84:.5 79:1', { bpm: 170, voice: 'glass', vol: 0.09 })],
        [STUCK, () => { sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.34 }); sound.glide(700, 240, { dur: 0.25, type: 'sawtooth', vol: 0.04 }) }], [STUCK + 0.75, () => { sound.note(88, { voice: 'glass', dur: 0.15, vol: 0.09 }); sound.hiss({ from: 700, to: 900, dur: 0.5, vol: 0.06, delay: 0.25 }) }], [STUCK + 1.35, () => sound.hiss({ from: 2600, to: 1800, dur: 0.35, vol: 0.05 })],
        // The five notes that everybody knows from this opera, only sung at the top of her voice.
        [SHOUT, () => sound.tune(PIPES, { bpm: 330, voice: 'brass', vol: 0.09 })], [SHOUT + 0.65, () => [0, 1, 2, 3].forEach((i) => sound.note(90 + i * 2, { voice: 'glass', dur: 0.1, vol: 0.06, delay: i * 0.05 }))], ...beat(SHOUT + 0.95, 0.12, 22, (i) => sound.note([57, 54][i % 2], { voice: 'wood', dur: 0.05, vol: 0.11 })), [LAND, () => sound.note(50, { voice: 'wood', dur: 0.12, vol: 0.2 })],
        [CALM - 0.4, () => sound.glide(160, 640, { dur: 1.6, vol: 0.07 })], [CALM + 0.1, () => { sound.note(88, { voice: 'glass', dur: 0.2, vol: 0.1 }); sound.hiss({ from: 900, to: 300, dur: 1.4, vol: 0.14 }) }],
        [WIDER + 0.6, () => { perform('vaxholm', 'boats'); sound.tune('79:.5 81:.5 83:.5 84:.5 86:2', { bpm: 250, voice: 'glass', vol: 0.12 }); sound.tune('67:.5 69:.5 71:.5 72:.5 74:2', { bpm: 250, voice: 'brass', vol: 0.05 }) }], chord(sound, WIDER + 1.4, [43, 55, 59, 62, 67], { dur: 2 }), ...beat(WIDER + 1, 0.085, 28, () => sound.hiss({ from: 2300, to: 1500, dur: 0.07, vol: 0.05 })),
      ],
      shots: [
        { at: 0, turn: -22, pitch: 24, near: 0.05, target: crewAt }, { at: UP + 0.5, turn: -14, pitch: 24, near: 0.075, target: crewAt }, { at: DROP + 0.2, turn: 0, pitch: 38, near: 0.68, target: wide }, { at: DOWN - 0.4, turn: 2, pitch: 37, near: 0.63, target: wide },
        { at: STUCK - 0.1, turn: -30, pitch: 21, near: 0.078, target: [cafe[0], cafe[1] + 0.22, cafe[2]] }, { at: LAND, turn: -32, pitch: 21, near: 0.07, target: [cafe[0], cafe[1] + 0.16, cafe[2]] }, { at: WIDER - 0.1, turn: -30, pitch: 23, near: 0.064, target: cafe }, { at: WIDER + 1.4, turn: 0, pitch: 37, near: 0.63, target: wide }, { at: END, turn: 3, pitch: 36, near: 0.65, target: wide },
      ],
      light: (t) => { const bad = hold(t, UP, UP + 1.6, CALM, CALM + 1.5), flash = FLASH.reduce((m, a) => m + hold(t, a, a + 0.03, a + 0.06, a + 0.2), 0); return { night: Math.max(0, 0.5 * bad - 0.45 * flash), sky: t < CALM + 0.7 ? ['#4a5876', '#a3a3b8'] : ['#6fb1e4', '#ffe2a8'], sun: t < CALM + 0.7 ? '#c9d2ea' : '#ffd98c', much: 0.85 * hold(t, UP, UP + 1.4, CALM, CALM + 0.7) + 0.75 * hold(t, CALM + 0.7, CALM + 1.8, END - 0.8, END) } },
      play(t) {
        const rough = hold(t, UP, UP + 1.8, CALM, CALM + 1.6)
        clouds.forEach(({ g, x, y, z, from, i }) => { const k = ramp(t, UP + i * 0.12, UP + 1.8 + i * 0.12) * (1 - ramp(t, CALM + i * 0.06, CALM + 1.5)); g.position.set(x + from * (1 - k), y + 0.12 * Math.sin(t * 1.4 + i), z); g.visible = k > 0.02 && Math.hypot(g.position.x, z) < 24 })
        bolts.forEach((b, i) => { const k = t - FLASH[i]; b.visible = (k > 0 && k < 0.13) || (k > 0.2 && k < 0.32) })
        // One row to the left, the next to the right.
        berths.forEach(({ p: at, i }, n) => { const row = Math.floor(i / 50), s = row % 2 ? 1 : -1, lag = 0.5 * dice(row, 4), k = hold(t, UP + 0.3 + lag, UP + 1.5 + lag, CALM + lag, CALM + 1.4 + lag); waves.put(n, p.set(at.x + s * 0.2 * Math.sin(t * 2.6 + row), -0.2 + 0.2 * k + 0.03 * Math.sin(t * 3.1 + i) * k, at.z), q.setFromEuler(e.set(0, YAW, 0.07 * s * Math.sin(t * 2.6 + row + 1))), k > 0.01 ? one.set(1.05, 1.7, 1) : 0) }); waves.send()
        const sail = part(t, UP + 1.2, CALM + 1.5); ship.position.set(lerp(3.2, 14.2, sail), 0.24 + 0.07 * Math.sin(t * 3.4) * rough, lerp(15.6, 6.5, sail)); ship.rotation.set(0, YAW + 0.4, 0.2 * Math.sin(t * 3.4 + 1) * rough); ship.visible = sail > 0 && sail < 1; ship.scale.setScalar(Math.max(0.01, hold(sail, 0, 0.05, 0.95, 1)))
        for (const { o, at, down, i } of boards) { const k = part(t, down, down + 0.5); o.position.copy(at); o.position.y += 9 * (1 - k * k) + 0.16 * Math.abs(boing(t, down + 0.5, 12, 3.4)); o.visible = k > 0; o.rotation.z = 0.05 * Math.sin(t * 2.5 + i) * (1 - k) + 0.03 * boing(t, down + 0.5, 9, 2) }
        // Half way down somebody says the word coffee.
        const half = 0.62, y = C.y + (t < STUCK ? lerp(3.4, half, ramp(t, DOWN, STUCK)) : t < LAND + 0.9 ? lerp(half, 0.1, ramp(t, SHOUT + 0.95, LAND)) : lerp(0.1, 6, ramp(t, LAND + 0.9, WIDER + 0.6))) - 0.03 * boing(t, STUCK, 13, 2.2); cloud.position.set(HX + 0.02 * Math.sin(t * 1.6) * (t < LAND ? 1 : 0), y, HZ); cloud.visible = t > DOWN - 0.1 && t < WIDER + 0.6; cloud.rotation.z = 0.06 * boing(t, STUCK, 6, 0.9)
        const cross = hold(t, STUCK + 0.5, STUCK + 0.9, SHOUT - 0.2, SHOUT), loud = hold(t, SHOUT, SHOUT + 0.08, SHOUT + 1.1, SHOUT + 1.25), tap = cross * Math.max(0, Math.sin(t * 17)), off = part(t, LAND + 0.15, LAND + 0.65), sip = hold(t, LAND + 1.1, LAND + 1.35, LAND + 1.75, LAND + 1.95), up = ramp(t, LAND + 0.2, WIDER + 0.7)
        diva.visible = cloud.visible || t > LAND; diva.position.copy(cloud.position); diva.position.z += 0.03; if (off > 0) { diva.position.set(lerp(HX, C.x + 0.12, off), C.y + lerp(0.1, 0, off) + 0.12 * hop(off, 0, 1), lerp(HZ + 0.03, C.z + 0.24, off)) } diva.rotation.y = lerp(-0.2, -0.35, off); her.rotation.z = 0.05 * tap; her.position.y = 0.03 * tap; her.rotation.x = -0.12 * loud - 0.12 * sip; mouth.scale.setScalar(0.5 + 1.1 * loud + 0.35 * loud * Math.sin(t * 40)); cup.visible = t > LAND + 0.85
        const free = ramp(t, LAND + 0.1, LAND + 0.4); wave.forEach((h, s) => h.rotation.set(lerp(lerp(-2.7, -1.6, loud) + 0.12 * tap, s ? -1.2 - 1.05 * sip : -0.4, free), 0, (s ? 1 : -1) * lerp(0.3 + 0.8 * loud, s ? -0.2 * sip : 0.2, free)))
        // The sun in her arms, and then up behind everything.
        sun.visible = t > DOWN - 0.1; p.copy(diva.position); if (t < LAND + 0.2) p.set(p.x, p.y + 0.5, p.z + 0.02); else p.set(HX, C.y + 0.6, HZ + 0.05); v.set(-1.4, 4, -16.5); p.lerp(v, up); p.y += 1.4 * hop(up, 0, 1); sun.position.copy(p); sun.scale.setScalar(lerp(0.19, 1.7, up)); sun.rotation.y = YAW; rays.rotation.z = t * 0.3
        // Round and round, and a cup of coffee.
        const w = Math.min(1, winding(t)), turn = Math.min(t, STUCK) * 2.2 + Math.max(0, t - SHOUT - 0.85) * 4.2 - Math.max(0, t - WIDER - 0.4) * 4.2, rest = ramp(t, STUCK - 0.35, STUCK + 0.3) * (1 - ramp(t, SHOUT + 0.6, SHOUT + 0.95)); drum.rotation.y = -turn
        men.forEach(({ d, arms, cup: mug, a, i }) => {
          const b = a + turn, spot = V(W + Math.cos(b) * 0.53, 0, Math.sin(b) * 0.53).lerp(V(0.72 + [-0.42, 0.42, -0.22, 0.24][i], 0, 0.12 + [0.02, 0.0, -0.36, -0.36][i]), rest); d.position.copy(spot); d.position.y += 0.03 * Math.abs(Math.sin(t * 10 + i)) * w + 0.12 * hop(t, SHOUT + 0.62 + i * 0.03, SHOUT + 0.9 + i * 0.03)
          const drink = rest * hold(t, STUCK + 0.8 + i * 0.12, STUCK + 1.1 + i * 0.12, STUCK + 1.5 + i * 0.12, STUCK + 1.8 + i * 0.12), face = [Math.PI / 2, -Math.PI / 2, 0.4, -0.4][i]; d.rotation.set(0.2 * w * (1 - rest), lerp(-b + Math.PI, face, rest), 0, 'YXZ'); arms.forEach((m, s) => { m.rotation.x = lerp(-1.35, s ? -1.15 - 1.05 * drink : -0.5, rest); m.rotation.z = rest * (s ? -0.25 * drink : 0) }); mug.visible = rest > 0.5
        })
      },
    }
  },
})

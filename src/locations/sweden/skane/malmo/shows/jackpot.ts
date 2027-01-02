import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, mould } from '@/engine/stagecraft'
import { G, TORSO } from '../land'
import { FLOOR, cyclist, torso } from '../models'
import { clear, quiet, tall } from '../revue'
import { local } from '../stage'

export const title = 'The tower is wound up'
/** Five windows by five, on the flat side of a block, for M, A, L, M and O. The dots of the last one are two lamps on its roof. */
const FONT = ['#...###.###.#.##...##...#', '.###.#...#######...##...#', '#....#....#....#....#####', '#...###.###.#.##...##...#', '.###.#...##...##...#.###.']

export default defineFinale({
  text: 'The windows of Turning Torso follow the twist, so some of them lean inwards and some outwards. No two parts of the tower are quite the same, and how a flat is laid out depends on where in it you live. Hanging up a curtain takes some thought.',
  source: 'https://www.designingbuildings.co.uk/wiki/Turning_Torso',

  // A tower that is twisted is a spring. Twelve cyclists hook their bicycles to the top of it and wind it up, round and round, until it will not go any further. Then it goes back. The cyclists take off like a merry-go-round, and the nine blocks spin like a slot machine and stop one by one. In this city there is only one prize.
  show(stage) {
    const { kit, root, sound } = stage, phone = tall(), [X, Z] = TORSO, N = 12, TURN = 62, F = ((TURN - 180) * Math.PI) / 180, GO = 1.5, TIGHT = 5.1, REL = 6.0, LET = 9.0, STOP = [13.15, 13.05, 12.95, 12.85, 12.6, 11.75, 11.3, 10.85, 10.4], WIN = 12.75, END = 18.5, WIND = 1.6 * TAU, TOP = G + 9 * FLOOR + 0.04, ROPE = 3.62, R0 = 0.68
    quiet(stage, (x, z) => Math.hypot(x - X, z - Z) < 1.55 && !(x < -2.1 && z < -7.2))
    clear(stage, (x, y, z) => y > G + 0.016 && (Math.hypot(x - X, z - Z) < 0.36 || (Math.hypot(x - X, z - Z) < 2.28 && x > -1.3 && y < 1.2 && x < 0.38 && z > -8.6)))

    // ---------- the tower, with its lights ----------
    const tower = torso(kit, root, 1, false), t0 = tower.blocks.map((b) => b.rotation.y); tower.g.position.set(X, G, Z)
    kit.disk(root, '#b9b6ae', 0.52, 0.02, X, G, Z, 0.52, 30); kit.disk(root, '#7fb4c9', 0.44, 0.006, X, G + 0.018, Z, 0.44, 30); kit.disk(root, '#cfcac0', 0.33, 0.02, X, G + 0.01, Z, 0.33, 24)
    const crown = kit.live(root, X, TOP, Z); kit.disk(crown, '#dfe5e6', 0.16, 0.05, 0, -0.02, 0, 0.13, 16); kit.ring(crown, '#e2352a', 0.2, 0.014, 0, 0.03, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(crown, '#e2352a', [0, 0.03, 0], [Math.sin(a) * 0.2, 0.03, Math.cos(a) * 0.2], 0.007) } kit.rod(crown, '#c4cbd0', [0, 0, 0], [0, 0.2, 0], 0.008); kit.ball(crown, kit.glow('#ff5a4a', '#e2352a'), 0.022, 0, 0.21, 0)
    const pane = (w: number, h: number, n: number) => { const c = crowd(root, new T.BoxGeometry(w, h, 0.012), n, new T.MeshBasicMaterial({ toneMapped: false })); return c }, each = (0.36) / 5, front = pane(0.064, 0.052, 9 * 25), side = pane(0.046, 0.034, 9 * 40), dots = [-1, 1].map((s) => { const q = kit.live(tower.blocks[4], s * 0.075, 0.383, -0.2); const m = new T.Mesh(new T.SphereGeometry(0.027, 14, 10), new T.MeshBasicMaterial({ toneMapped: false })); q.add(m); return m })
    const ON = new T.Color('#ffcf6a'), OFF = new T.Color('#33475c'), HOT = new T.Color('#fff6d8'), c = new T.Color(), mine = new T.Matrix4(), local4 = new T.Matrix4(), spot = V(), turn = new T.Quaternion(), one = V(1, 1, 1), Y = V(0, 1, 0)
    const angle = (i: number, t: number) => {
      const wound = (i / 8) * wind(t), from = t0[i] + wound; if (t <= REL) return from
      const end = STOP[i], turns = i < 4 ? (i + 1) * 0.5 : 3.4 + (8 - i) * 0.55, was = t0[i] + (i / 8) * wind(REL), goal = F - TAU * Math.ceil((F - was + turns * TAU) / TAU), a = 0.3, u = part(t, REL, end), d = (u < a ? (u * u) / (2 * a) : u - a / 2) / (1 - a / 2)
      return lerp(was, goal, d) - 0.16 * boing(t, end, 26, 7)
    }
    const wind = (t: number) => { const k = part(t, GO, TIGHT); return WIND * (1 - (1 - k * k * (3 - 2 * k) * 0.35 - k * 0.65) ** 1.25) - 0.05 * Math.sin((t - TIGHT) * 17) * hold(t, TIGHT, TIGHT + 0.1, REL - 0.05, REL) }
    /** The ring on the roof: up with the winding, and back a good deal faster. */
    const spin = (t: number) => { if (t < REL) return wind(t); const s = t - REL, up = 1.1, v = 0.56 * TAU, run = Math.min(s, LET - REL + 0.3), slow = Math.max(0, s - run), d = run < up ? (run * run) / (2 * up) : run - up / 2; return WIND - v * (d + Math.min(slow, 1.6) - Math.min(slow, 1.6) ** 2 / 3.2) }

    // ---------- twelve on bicycles ----------
    const riders = Array.from({ length: N }, (_, i) => { const g = cyclist(kit, root, i, { cargo: i === 4 }), lamp = new T.Mesh(new T.SphereGeometry(0.011, 10, 8), new T.MeshBasicMaterial({ color: '#fff3c0', toneMapped: false })); lamp.position.set(0.045, 0.1, 0); g.add(lamp); return g }), lines = crowd(root, mould((g) => kit.disk(g, '#fff2cf', 0.0055, 1, 0, 0, 0, 0.0055, 5)), N, new T.MeshBasicMaterial({ color: '#ffe9b8' })), trail = crowd(root, new T.SphereGeometry(0.02, 8, 6), N * 14, new T.MeshBasicMaterial({ color: '#ffe7a0', transparent: true, opacity: 0.75, toneMapped: false }))
    const let1 = (i: number) => LET + 0.045 * ((i * 5) % N)
    const ride = (i: number, t: number, out = V()) => {
      const a0 = (i / N) * TAU, off = let1(i), fly = ramp(t, REL + 0.25, REL + 1.7), down = part(t, off, off + 2.0), a = a0 + spin(Math.min(t, off)) - (t > off ? 0.56 * TAU * ((Math.min(t - off, 2) - Math.min(t - off, 2) ** 2 / 4.6)) + 0.42 * Math.max(0, t - off - 2) : 0)
      const lean = lerp(Math.asin((R0 - 0.2) / ROPE), 0.98 + 0.05 * Math.sin(i * 2.1 + t * 3), fly), high = TOP - Math.cos(lean) * ROPE, r1 = 0.2 + Math.sin(lean) * ROPE, k = 1 - (1 - down) ** 1.7, dizzy = ramp(t, off + 1.9, off + 2.3), r = lerp(t < REL ? R0 : r1, R0 + 0.07 + 0.07 * dizzy * Math.sin(t * 4.2 + i * 2), k), y = fly > 0 ? lerp(Math.max(G, high - 0.1), G + 0.01, down * down * (3 - 2 * down) * 0.5 + 0.5 * down ** 3) : G + 0.01
      return out.set(X + Math.sin(a) * r, t < REL ? G + 0.01 : Math.max(G + 0.01, y + 0.03 * hop(t, off + 2, off + 2.25)), Z + Math.cos(a) * r)
    }
    const girl = local({ kit }, root, 2, 0.4, { trousers: '#33405a' }, '#f2b52a'), at = ((TURN - 24) * Math.PI) / 180; girl.g.position.set(X + Math.sin(at) * 1.12, G + 0.005, Z + Math.cos(at) * 1.12); kit.ball(girl.g, '#e2352a', 0.104, 0, 0.47, -0.01, 0.08); const box = kit.box(root, '#a9794c', 0.16, 0.06, 0.13, girl.g.position.x, G, girl.g.position.z); box.rotation.y = at
    const p = V(), q = V(), d = V(), b = V(), rope = new T.Quaternion(), thick = V(), e = new T.Euler(0, 0, 0, 'YXZ')
    const ding = (n: number, vol = 0.09) => sound.pluck(n, instruments.bicycle, { vol }), LETTER = [8, 7, 6, 5, 4], NOTES = [60, 64, 67, 72, 79]
    return {
      seconds: END,
      cues: [
        [0.7, () => sound.glide(1900, 2500, { dur: 0.35, vol: 0.06 })], ...[0, 0.12, 0.3].map((a, i): Cue => [1.15 + a, () => ding(84 + i * 3)]), ...beat(GO + 0.2, 0.2, 17, (i) => { sound.note(40 + i, { voice: 'wood', dur: 0.06, vol: 0.13 }); if (i % 3 === 0) sound.glide(90 + i * 9, 120 + i * 11, { dur: 0.45, vol: 0.05, type: 'triangle' }) }),
        [TIGHT - 0.1, () => sound.glide(180, 330, { dur: 1.0, vol: 0.09, type: 'triangle' })], ...beat(TIGHT + 0.1, 0.09, 8, () => sound.note(58, { voice: 'wood', dur: 0.03, vol: 0.09 })), [REL, () => { sound.note(31, { voice: 'wood', dur: 0.6, vol: 0.34 }); sound.glide(160, 900, { dur: 1.3, vol: 0.1, type: 'triangle' }); sound.hiss({ from: 400, to: 2600, dur: 1.6, vol: 0.16 }) }],
        // A waltz for a merry-go-round.
        ...['72:1 76:.5 79:.5 76:1', '74:1 77:.5 81:.5 77:1', '76:1 79:.5 84:.5 79:1'].map((m, i): Cue => [REL + 0.75 + i * 0.96, () => sound.tune(m, { bpm: 188, voice: 'organ', vol: 0.07 })]), ...beat(REL + 0.75, 0.32, 9, (i) => sound.note([48, 60, 64, 50, 62, 65, 48, 64, 67][i], { voice: 'brass', dur: 0.14, vol: i % 3 ? 0.035 : 0.07 })), ...beat(REL + 0.3, 0.28, 12, () => sound.hiss({ from: 700, to: 1500, dur: 0.2, vol: 0.045 })),
        ...beat(LET + 0.9, 0.075, 48, (i) => { if (LET + 0.9 + i * 0.075 < STOP[4]) sound.note(74 + (i % 2), { voice: 'wood', dur: 0.02, vol: 0.05 }) }), ...LETTER.map((n, i): Cue => [STOP[n], () => { sound.note(36, { voice: 'wood', dur: 0.15, vol: 0.3 }); sound.pluck(NOTES[i], instruments.ship, { vol: 0.13 }); sound.note(NOTES[i], { voice: 'organ', dur: 0.4, vol: 0.05 }) }]),
        ...beat(WIN + 0.3, 0.085, 26, (i) => ding([84, 88, 91, 96][i % 4], 0.055)), chord(sound, WIN + 0.25, [48, 60, 64, 67, 72], { dur: 2.6 }), [WIN + 0.3, () => sound.tune('79:.5 79:.5 79:.5 84:1.5 79:.5 84:2', { bpm: 200, voice: 'brass', vol: 0.07 })], [15.9, () => { sound.pluck(62, instruments.tin, { vol: 0.12 }) }], [16.5, () => ding(91)],
      ],
      shots: [
        { at: 0, turn: TURN - 20, pitch: 13, near: phone ? 0.055 : 0.062, target: [X + 0.12, G + 0.36, Z + 0.1] }, { at: 1.9, turn: TURN - 16, pitch: 13, near: phone ? 0.055 : 0.062, target: [X + 0.1, G + 0.38, Z + 0.1] }, { at: 4.2, turn: TURN - 8, pitch: 11, near: phone ? 0.13 : 0.145, target: [X, G + 1.7, Z] }, { at: REL, turn: TURN - 4, pitch: 11, near: phone ? 0.14 : 0.15, target: [X, G + 1.8, Z] },
        { at: REL + 1.5, turn: TURN, pitch: 17, near: phone ? 0.17 : 0.18, target: [X, G + 1.9, Z] }, { at: LET + 0.5, turn: TURN, pitch: 16, near: phone ? 0.16 : 0.17, target: [X, G + 2.0, Z] }, { at: STOP[8], turn: TURN, pitch: 8, near: phone ? 0.075 : 0.085, target: [X, G + 2.62, Z] }, { at: WIN + 1.2, turn: TURN, pitch: 8, near: phone ? 0.072 : 0.081, target: [X, G + 2.62, Z] }, { at: WIN + 2.7, turn: TURN, pitch: 9, near: phone ? 0.082 : 0.138, target: [X, G + 1.86, Z] }, { at: END, turn: TURN, pitch: 9, near: phone ? 0.08 : 0.136, target: [X, G + 1.86, Z] },
      ],
      light: (t) => ({ night: 0.25 + 0.65 * ramp(t, 3, 9), sky: ['#3a4590', '#ff9a68'], sun: '#ffb27a', much: 0.9 * hold(t, 0, 0.8, END - 0.8, END) * (1 - 0.35 * ramp(t, 5, 10)) }),
      play(t) {
        // The blocks, and which of their windows are awake.
        const shake = 0.012 * Math.sin(t * 44) * hold(t, TIGHT, TIGHT + 0.4, REL, REL + 0.3); tower.g.position.set(X + shake, G, Z)
        tower.blocks.forEach((o, i) => { o.rotation.y = angle(i, t); turn.setFromAxisAngle(Y, o.rotation.y); mine.compose(spot.set(X + shake, G + i * FLOOR, Z), turn, one); const word = 8 - i, letter = FONT[word]
          for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) { const n = i * 25 + row * 5 + col, lit = letter?.[row * 5 + col] === '#', was = dice(n, 3) > 0.62, know = t > REL + 0.4 + 2.2 * dice(n, 8), on = know ? lit : was, flash = lit && t > WIN ? Math.max(0, Math.cos((t - WIN) * 9 - word * 0.9)) * (1 - ramp(t, WIN + 2.2, WIN + 2.8)) : 0; local4.makeTranslation((2 - col) * 0.08, (4 - row) * each + each * 0.5, -0.2 * 0.995).premultiply(mine); local4.decompose(p, rope, thick); front.put(n, p, rope, 1); front.mesh.setColorAt(n, on ? c.copy(ON).lerp(HOT, flash) : OFF) }
          for (const s of [0, 1]) for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) { const n = i * 40 + s * 20 + row * 4 + col; local4.makeRotationY(Math.PI / 2).setPosition((s ? 1 : -1) * 0.22 * 0.995, (4 - row) * each + each * 0.28, (col - 1.75) * 0.082); local4.premultiply(mine); local4.decompose(p, rope, thick); side.put(n, p, rope, 1); side.mesh.setColorAt(n, dice(n, 5) > 0.6 ? ON : OFF) } }); front.send(); side.send()
        dots.forEach((m) => (m.material as T.MeshBasicMaterial).color.copy(t > REL + 1.5 ? ON : OFF).lerp(HOT, t > WIN ? 0.5 * hold(t, WIN, WIN + 0.2, WIN + 2, WIN + 2.6) : 0)); const roof = spin(t); crown.rotation.y = roof

        // Round they go. What goes up comes down, and then the street keeps turning for a while.
        riders.forEach((g, i) => {
          ride(i, t, p); ride(i, t + 0.03, q); d.subVectors(q, p); const back = t < REL ? 0 : 1 - ramp(t, REL + 0.2, REL + 0.75), off = let1(i), fly = hold(t, REL + 0.3, REL + 1.2, off + 0.7, off + 1.9), a = Math.atan2(p.x - X, p.z - Z), ring = t < REL ? a + 0 : a + Math.PI * (1 - back); g.position.copy(p)
          // Along the circle: +x of a bicycle is forwards, anticlockwise while winding.
          const fall = i === 1 || i === 7 ? ramp(t, 15.7 + i * 0.04, 15.95 + i * 0.04) : 0, tug = hold(t, GO + 0.6, TIGHT, REL - 0.1, REL + 0.1), wob = ramp(t, off + 1.9, off + 2.4) * (1 - fall)
          g.rotation.copy(e.set((t < REL ? 0.12 : 0.75 * fly) * (t < REL ? -1 : 1) + 0.3 * wob * Math.sin(t * 8 + i * 1.7) + 1.35 * fall, ring, 0.1 * tug * Math.abs(Math.sin(t * 11 + i)) - 0.15 * fly * Math.sin(t * 2 + i), 'YXZ')); g.rotation.y += 0.4 * wob * Math.sin(t * 4.2 + i * 2 + 1.2)
          // The rope, from the ring on the roof to the handlebars.
          const free = ramp(t, off, off + 0.6), ra = (i / N) * TAU + roof; b.set(X + Math.sin(ra) * 0.2, TOP + 0.03, Z + Math.cos(ra) * 0.2); q.copy(p); q.y += 0.11; if (t > off) { ride(i, off, q); q.y += 0.11; d.set(Math.sin(ra) * Math.hypot(q.x - X, q.z - Z), 0, Math.cos(ra) * Math.hypot(q.x - X, q.z - Z)); q.set(X + d.x, q.y, Z + d.z); q.lerp(b, free) } d.subVectors(q, b); const long = Math.max(0.001, d.length()); rope.setFromUnitVectors(Y, d.normalize()); lines.put(i, b, rope, thick.set(free < 1 ? 1 : 0, long, free < 1 ? 1 : 0))
          for (let k = 0; k < 14; k++) { ride(i, t - 0.012 * (k + 1), q); q.y += 0.1; trail.put(i * 14 + k, q, turn, fly * (1 - k / 14)) }
        }); lines.send(); trail.send()

        // She had the idea.
        const cheer = ramp(t, WIN, WIN + 0.3), whistle = hold(t, 0.45, 0.6, 1.0, 1.2), ears = hold(t, TIGHT + 0.1, TIGHT + 0.4, REL + 0.8, REL + 1.2); girl.g.position.y = G + 0.065 + 0.05 * cheer * Math.abs(Math.sin(t * 8)); girl.g.rotation.y = at + Math.PI + lerp(0.5, 0, ramp(t, 1.2, 1.7)); girl.arms.forEach((m, i) => m.rotation.set(-0.15 - 2.0 * whistle * i - 2.5 * ears - 2.7 * cheer - (i ? 0 : 2.6) * hold(t, GO - 0.2, GO, GO + 2.5, GO + 2.9) * (0.9 + 0.1 * Math.sin(t * 9)), 0, (i ? -1 : 1) * (0.5 * ears - 0.2 * cheer)))
      },
    }
  },
})

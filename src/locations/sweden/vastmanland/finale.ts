import * as T from 'three'
import { TAU, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { dots, spell } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould } from '@/engine/stagecraft'
import { nearest } from '../land'
import { ground } from './ground'
import { robot } from './models'
import { NAME, UP, clear, floor, folk, from, hush } from './stage'

const SIZE = 1.72, K = 0.7, BLOCK = 0.075, WORD = 0.8, TOP = 0.13, FINGER = 0.082, RATE = 7.4
// When what happens. He stops dancing in the middle of a move, so HORN is an odd number of half beats after DANCE.
const THERE = 2.5, PUT = 3.1, GO = 3.9, ITCH = 6.1, SIP = 7.1, ZAP = 7.98, BACK = 8.8, NOTICE = 11.75, DANCE = 13, HORN = DANCE + (3.5 * Math.PI) / RATE, LATE = HORN + 0.5, POINT = 15.6, JOIN = 15.85, SPIN = JOIN + (4 * Math.PI) / RATE, TOAST = 18.35, CLINK = 19, END = 19.9
const STEP = (ITCH - GO) / 6, FAST = 0.24

export default defineFinale({
  text: 'The first time people could come and look at the electric robot from Västerås was in October 1973. It picked up metal blocks and put them down in patterns. That was the whole show, and it got a lot of attention.',
  source: 'https://library.e.abb.com/public/d4dd49c5d5034cd68869d6bc5c9b1480/41-44%203m6049_EN_72dpi.pdf',

  // Eleven robots come out of Västerås on the real railway, each on a wagon of its own. An engineer shows them how to put down a block, and they do as he does: they build, they scratch their heads, and they have coffee. That is not good for a robot, but it makes them quick. When the name is there he finds out that they copy everything, and dances, until the driver of the train sees it.
  show(stage) {
    const { kit, root, sound, sparks } = stage; hush(stage, 'preface', 'wedding')
    // ---------- letters that follow the track: every robot has the ground beside its wagon ----------
    const way = ground().way('malarbanan'), MID = (nearest(way, { x: -2.45, z: 4.6 }) + nearest(way, { x: 5.45, z: 3.45 })) / 2, name = spell(NAME, stage), put = (x: number, y: number, h = 0) => { const w = way.at(MID - x * WORD), o = 0.37 + (0.5 - y) * WORD * 1.02, a = w.x + w.dz * o, b = w.z - w.dx * o; return V(a, floor(a, b) + h, b) }
    const marks = [...NAME].map((_, l) => name.strokes.filter((s) => s.letter === l).flatMap((s) => dots([s], 0.2)).map((d) => { const a = put(d.x, d.y), b = put(d.x + 0.05 * Math.cos(d.turn), d.y + 0.05 * Math.sin(d.turn)); return { p: a, turn: Math.atan2(a.z - b.z, b.x - a.x) } })), centre = [...NAME].map((_, l) => { const xs = name.strokes.filter((s) => s.letter === l).flatMap((s) => Array.from({ length: 21 }, (_, k) => s.at(k / 20).x)), a = Math.min(...xs), b = Math.max(...xs); return { x: (a + b) / 2, wide: b - a } }), spots = marks.flat().map((m) => m.p)
    clear(stage, (x, z) => spots.some((p) => Math.hypot(p.x - x, p.z - z) < 0.32 || (Math.abs(p.x - x) < 0.3 && z > p.z && z < p.z + 0.75)) || Math.hypot(x + 3.4, z - 5.3) < 1.5 || (Math.abs(x - 6) < 10 && Math.abs(z - way.at(nearest(way, { x, z })).z) < 0.34))

    // ---------- the train ----------
    const rail = (d: number) => { const p = way.at(d); return Math.max(p.y, floor(p.x, p.z)) + 0.05 }, back = (t: number) => 7.5 * (1 - part(t, 0, THERE)) ** 1.7
    const wagon = (long: number, paint = '#59626c', wide = 0.3) => { const g = kit.live(root); kit.box(g, paint, long, 0.05, wide, 0, TOP - 0.05, 0); kit.box(g, '#2f343c', long * 0.9, 0.03, 0.12, 0, TOP - 0.075, 0); for (const x of [-1, 1]) for (const s of [-1, 1]) for (const e of [-0.05, 0.05]) { const w = kit.disk(g, '#26262c', 0.032, 0.02, x * long * 0.32 + e, 0.032, s * 0.07 - 0.01, 0.032, 10); w.rotation.x = Math.PI / 2 } kit.rod(g, '#2f343c', [long / 2, 0.075, 0], [long / 2 + 0.06, 0.075, 0], 0.012); return { g, long } }
    const place = ({ g, long }: { g: T.Object3D; long: number }, d: number) => { const a = way.at(d + long * 0.4), b = way.at(d - long * 0.4), ya = rail(d + long * 0.4), yb = rail(d - long * 0.4); g.position.set((a.x + b.x) / 2, (ya + yb) / 2, (a.z + b.z) / 2); g.rotation.set(0, Math.atan2(-(a.z - b.z), a.x - b.x), Math.atan2(ya - yb, long * 0.8), 'YXZ') }
    // An engine with a cab that somebody fits into, open at the back.
    const DECK = 4.67, HEAD = DECK + 1.1, loco = wagon(1, '#8f2f22', 0.36), CAB = 0.66
    { const g = loco.g, red = '#d2452f', cream = '#f4efe2'; kit.box(g, red, 0.52, 0.2, 0.25, 0.2, TOP, 0); kit.box(g, cream, 0.524, 0.035, 0.254, 0.2, TOP + 0.09, 0); kit.box(g, '#59626c', 0.4, 0.02, 0.2, 0.2, TOP + 0.2, 0); kit.rod(g, '#2f343c', [0.3, TOP + 0.2, 0], [0.3, TOP + 0.3, 0], 0.022)
      for (const z of [-0.1, 0, 0.1]) kit.box(g, '#2f343c', 0.008, 0.12, 0.02, 0.463, TOP + 0.03, z * 0.7); for (const z of [-1, 1]) { kit.ball(g, kit.lit('#fff3cf'), 0.026, 0.46, TOP + 0.165, z * 0.085); kit.box(g, red, 0.34, 0.2, 0.02, -0.23, TOP, z * 0.165); kit.box(g, cream, 0.344, 0.03, 0.024, -0.23, TOP + 0.17, z * 0.165); for (const x of [-0.39, -0.07]) kit.box(g, red, 0.022, CAB, 0.022, x, TOP, z * 0.165); kit.rod(g, '#ffd24a', [0.13, TOP + 0.27, z * 0.02], [0.21, TOP + 0.27, z * 0.05], 0.014) }
      kit.box(g, red, 0.02, 0.24, 0.33, -0.07, TOP, 0); kit.box(g, '#59626c', 0.42, 0.025, 0.42, -0.23, TOP + CAB, 0); kit.box(g, cream, 0.36, 0.03, 0.36, -0.23, TOP + CAB + 0.02, 0) }

    // ---------- eleven robots, each with a lamp, a heap of blocks and a cup of coffee ----------
    const crew = centre.map(({ x, wide }, l) => { const car = wagon((wide + 0.26) * WORD - 0.07), foot = kit.live(root), arm = robot(kit, foot, true); foot.scale.setScalar(SIZE); return { car, foot, arm, marks: marks[l], d: MID - x * WORD, off: Math.min(0.32, car.long / 2 - 0.09), l } }), total = marks.reduce((a, m) => a + m.length, 0), long = 0.2 * WORD * 0.94
    const steel = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 }), blocks = crowd(root, mould((o) => { kit.box(o, '#2456a4', long, BLOCK, 0.135); kit.box(o, '#9cc4f2', long * 0.62, 0.008, 0.07, 0, BLOCK, 0) }), total, steel), heaps = crowd(root, mould((o) => { kit.box(o, '#b98a58', 0.17, 0.02, 0.17); for (let i = 0; i < 5; i++) for (const z of [-0.04, 0.04]) kit.box(o, i % 2 ? '#2f66b4' : '#2456a4', 0.14, 0.05, 0.068, 0, 0.02 + i * 0.052, z) }), 11), cup = (o: T.Object3D) => { kit.disk(o, '#ffffff', 0.05, 0.09, 0, 0, 0, 0.058, 12); kit.disk(o, '#4a2c1c', 0.05, 0.006, 0, 0.088, 0, 0.05, 12); kit.ring(o, '#ffffff', 0.026, 0.009, 0.062, 0.045, 0) }, cups = crowd(root, mould(cup), 11), crates = crowd(root, mould((o) => { kit.box(o, '#c79a62', 0.13, 0.2, 0.15); for (const y of [0.03, 0.09, 0.15]) kit.box(o, '#a87c4a', 0.134, 0.012, 0.154, 0, y, 0) }), 11)
    const lamps = crowd(root, mould((o) => { kit.ball(o, '#ffffff', 0.042, 0, 0.02, 0, 0.05); kit.disk(o, '#5b5b63', 0.045, 0.02) }), 11, new T.MeshBasicMaterial({ vertexColors: true }))
    blocks.mesh.castShadow = heaps.mesh.castShadow = cups.mesh.castShadow = crates.mesh.castShadow = true

    // ---------- the engineer with his table on the first wagon, and the driver ----------
    const front = wagon(1.1, '#59626c', 0.38), deck = kit.live(front.g, 0, TOP, 0), Q = 0.74, TABLE = 0.27; deck.rotation.y = Math.PI; deck.scale.setScalar(Q); kit.box(deck, '#d9b27c', 0.72, 0.035, 0.22, 0.14, TABLE, 0.12); for (const x of [-0.17, 0.45]) for (const z of [0.04, 0.2]) kit.box(deck, '#59626c', 0.03, TABLE, 0.03, x, 0, z)
    const him = folk(kit, deck, '#f7f7f2', { hair: '#6b4128', trousers: '#7a5a34' }, 1.15), she = folk(kit, root, '#3f7f78', { hair: '#e0bd62', trousers: '#34506e' }, 0.84)
    for (const s of [-1, 1]) { kit.ring(him.g, '#23232b', 0.027, 0.006, s * 0.034, 0.437, 0.09); kit.ball(him.g, '#6b4128', 0.026, s * 0.02, 0.393, 0.08, 0.013) } kit.box(him.g, '#e2683a', 0.035, 0.12, 0.012, 0, 0.2, 0.098); kit.ball(she.g, '#e0bd62', 0.05, 0, 0.53, -0.04)
    const his = [0, 1].map(() => { const o = kit.live(deck); kit.box(o, '#2456a4', 0.18, 0.1, 0.13); kit.box(o, '#9cc4f2', 0.11, 0.01, 0.07, 0, 0.1, 0); return o }), mug = kit.live(deck), hers = kit.live(she.arms[0], -0.02, -0.25, 0.05); cup(mug); cup(hers); hers.scale.setScalar(0.8)
    const LID = TABLE + 0.035, hand = (o: typeof him, k: number, out: T.Vector3) => { const a = o.arms[k]; return out.set((k ? 1 : -1) * 0.02, -0.21, 0.01).applyEuler(a.rotation).add(a.position).multiplyScalar(o.g.scale.x).applyEuler(o.g.rotation).add(o.g.position) }

    /** How many blocks each of them has put down. The clock stands still for an itch and for coffee, and after the coffee it runs. */
    const done = (t: number) => (t < BACK ? Math.max(0, Math.min(t, ITCH) - GO) / STEP : 6 + (t - BACK) / FAST), most = Math.max(...marks.map((m) => m.length)), works = Array.from({ length: most }, (_, i) => (i < 6 ? GO + (i + 0.93) * STEP : BACK + (i - 6 + 0.93) * FAST))
    const p = V(), q = new T.Quaternion(), to = V(), heap = V(), cuppa = V(), drop = V(), rest = V(), a = V(), axis = V(), her = V()
    /** One dance for everybody, and it stops when the horn goes. The robot next to him is a little late. */
    const jig = (t: number, l = 1) => (Math.min(t, l ? HORN : LATE) - DANCE) * RATE, wave = (t: number, l: number) => (t - JOIN) * RATE - l * 0.5
    /** How high a letter hops. */
    const jump = (t: number, l: number) => 0.06 * Math.abs(Math.sin(jig(t))) * hold(t, DANCE, DANCE + 0.15, HORN, HORN + 0.1) + 0.17 * Math.max(0, Math.sin(wave(t, l))) * hold(t, JOIN, JOIN + 0.3, SPIN - 0.1, SPIN + 0.15) * +(wave(t, l) > 0) + 0.24 * hop(t, SPIN + 0.1 + l * 0.045, SPIN + 0.45 + l * 0.045)

    // ---------- the music ----------
    const BEAT = Math.PI / RATE / 2, BASS = [40, 40, 52, 40, 43, 43, 55, 43, 45, 45, 57, 45, 47, 47, 59, 50], STAB = [[64, 67, 71], [67, 71, 74], [69, 72, 76], [71, 74, 78]], HOOK = [76, 79, 0, 76, 83, 0, 81, 79, 0, 76, 74, 76, 0, 71, 74, 0]
    const disco = (at: number, n: number, full = false): Cue[] => beat(at, BEAT, n, (i) => {
      sound.note(BASS[i % 16], { voice: 'brass', dur: 0.15, vol: 0.06 }); if (HOOK[i % 16]) sound.note(HOOK[i % 16] + (full ? 12 : 0), { voice: 'glass', dur: 0.16, vol: 0.06 })
      if (i % 2 === 0) sound.glide(150, 45, { dur: 0.13, vol: 0.3 }); else { sound.hiss({ from: 6500, to: 5000, dur: 0.07, vol: 0.09 }); if (full) STAB[Math.floor(i / 4) % 4].forEach((m) => sound.note(m, { voice: 'brass', dur: 0.1, vol: 0.022 })) }
      if (i % 4 === 2) sound.hiss({ from: 1900, to: 1300, dur: 0.11, vol: 0.2 })
    })
    const spots11 = (run: (at: T.Vector3) => void) => crew.forEach(({ foot }) => run(p.copy(foot.position).add(V(0.02, 0.84, 0.4))))
    const first = (t: number) => { const w = way.at(MID + DECK - back(t)); return V(w.x + 0.12, rail(MID + DECK - back(t)) + 0.33, w.z + 0.05) }, HIM = first(9), near = (x: number, y = 0, z = 0) => HIM.clone().add(V(x, y, z)).toArray() as [number, number, number], ALL: [number, number, number] = [1.45, 0.3, 4.05]
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.tune('69:.6 73:.8', { bpm: 220, voice: 'brass', vol: 0.05 })], ...Array.from({ length: 12 }, (_, i): Cue => [2.3 * (1 - (1 - i / 12) ** 0.6) + 0.05, () => { sound.note(45, { voice: 'wood', dur: 0.05, vol: 0.12 }); sound.note(43, { voice: 'wood', dur: 0.05, vol: 0.1, delay: 0.06 }) }]), [THERE - 0.7, () => sound.hiss({ from: 3800, to: 1500, dur: 0.7, vol: 0.06 })],
        [PUT, () => sound.note(64, { voice: 'wood', dur: 0.15, vol: 0.25 })], [PUT + 0.3, () => sound.glide(300, 520, { dur: 0.12, vol: 0.03, type: 'square' })],
        [GO, () => sound.glide(90, 260, { dur: 0.4, vol: 0.05, type: 'sawtooth' })], ...works.flatMap((t, i): Cue[] => [[t, () => { sound.note([64, 67, 71, 74, 72, 69, 71, 76][i % 8] + (i < 6 ? 0 : 5), { voice: 'wood', dur: 0.14, vol: 0.17 }); sound.note([40, 40, 45, 43][Math.floor(i / 4) % 4], { voice: 'wood', dur: 0.2, vol: 0.2 }); if (i > 5) sound.hiss({ from: 6000, to: 4500, dur: 0.05, vol: 0.05 }) }], [t - 0.18, () => sound.glide(420, 300, { dur: 0.09, vol: 0.018, type: 'square' })]]),
        ...beat(ITCH + 0.3, 0.13, 4, () => { sound.hiss({ from: 2400, to: 1300, dur: 0.07, vol: 0.13 }); sound.note(88, { voice: 'wood', dur: 0.03, vol: 0.04 }) }),
        [SIP + 0.6, () => { sound.hiss({ from: 500, to: 1700, dur: 0.5, vol: 0.18 }); spots11((at) => sparks.burst(at, { n: 5, colors: ['#5a3420', '#6e4329'], speed: 0.25, up: 0.1, gravity: 3, life: 0.6, size: 0.022, spread: 0.03 })) }],
        [ZAP, () => { sound.glide(70, 1500, { dur: 0.4, vol: 0.06, type: 'sawtooth' }); sound.hiss({ from: 5000, to: 7500, dur: 0.35, vol: 0.16 }); spots11((at) => sparks.burst(at, { n: 9, colors: ['#fff6b0', '#ffd84a', '#ffffff'], speed: 0.9, up: 0.55, gravity: 3, life: 0.45, size: 0.024, spread: 0.08 })) }],
        [NOTICE + 0.4, () => sound.glide(330, 660, { dur: 0.22, vol: 0.04, type: 'square' })], [NOTICE + 0.85, () => sound.glide(370, 740, { dur: 0.22, vol: 0.04, type: 'square' })], ...disco(DANCE, 7),
        [HORN - 0.02, () => { sound.note(69, { voice: 'brass', dur: 0.5, vol: 0.13 }); sound.note(73, { voice: 'brass', dur: 0.5, vol: 0.11 }) }], [HORN + 0.1, () => sound.tune('40:.3 38:.3 36:.3', { bpm: 300, voice: 'wood', vol: 0.18 })], ...beat(HORN + 0.12, 0.13, 3, () => sound.glide(620, 430, { dur: 0.07, vol: 0.025, type: 'square' })), [LATE, () => sound.glide(500, 110, { dur: 0.16, vol: 0.07, type: 'sawtooth' })], ...beat(HORN + 0.5, 0.16, 4, () => sound.note(50, { voice: 'wood', dur: 0.05, vol: 0.12 })),
        [POINT, () => sound.tune('64:.5 71:.5 76:1', { bpm: 480, voice: 'glass', vol: 0.1 })], ...disco(JOIN, 12, true), ...[0, 1].flatMap((n) => crew.map(({ l }): Cue => [JOIN + (Math.PI + l * 0.5 + n * TAU) / RATE, () => sound.note([64, 67, 69, 71, 74, 76, 79, 81, 83, 86, 88][l], { voice: 'wood', dur: 0.1, vol: 0.09 })]).filter(([at]) => at < SPIN)),
        [SPIN + 0.02, () => sound.glide(220, 880, { dur: 0.7, vol: 0.05, type: 'sawtooth' })], ...[0, 1, 2].map((i): Cue => [CLINK + i * 0.035, () => sound.note([88, 91, 95][i], { voice: 'glass', dur: 0.6, vol: 0.1 })]), chord(sound, CLINK, [40, 52, 59, 64, 67, 71, 76], { dur: 0.9, vol: 0.05 }),
      ],
      shots: [
        ...follow(first, 0, THERE, (t) => ({ turn: from(lerp(-2, -20, t / THERE)), pitch: lerp(30, 20, t / THERE), near: lerp(0.11, 0.075, ramp(t, 0.6, THERE)), off: [0.45 * ramp(t, 1, THERE), 0.25 * ramp(t, 1, THERE), 0] }), 0.25), { at: GO - 0.3, turn: from(-22), pitch: 19, near: 0.073, target: near(0.5, 0.3) },
        { at: GO + 1, turn: from(4), pitch: 34, near: 0.15, target: [-0.9, 0.3, 4.7] }, { at: ITCH - 0.5, turn: from(-10), pitch: 28, near: 0.13, target: [-1.5, 0.35, 4.8] }, { at: ITCH + 0.3, turn: from(-24), pitch: 16, near: 0.078, target: near(0.75, 0.42) }, { at: BACK - 0.1, turn: from(-26), pitch: 15, near: 0.076, target: near(0.75, 0.42) },
        { at: BACK + 1.3, turn: from(4), pitch: 38, near: 0.25, target: ALL }, { at: NOTICE - 0.5, turn: from(6), pitch: 40, near: 0.255, target: ALL }, { at: NOTICE + 0.35, turn: from(-24), pitch: 16, near: 0.08, target: near(0.75, 0.48) }, { at: DANCE + 0.5, turn: from(-26), pitch: 15, near: 0.085, target: near(0.75, 0.46) },
        { at: HORN + 0.25, turn: from(-24), pitch: 15, near: 0.083, target: near(0.7, 0.45) }, { at: POINT - 0.05, turn: from(-4), pitch: 17, near: 0.072, target: near(0.35, 0.4) }, { at: JOIN + 0.1, turn: from(-2), pitch: 18, near: 0.074, target: near(0.4, 0.4) }, { at: JOIN + 1.15, turn: from(4), pitch: 35, near: 0.255, target: ALL }, { at: SPIN + 0.9, turn: from(8), pitch: 36, near: 0.255, target: ALL }, { at: END, turn: from(8), pitch: 33, near: 0.245, target: ALL },
      ],
      light: (t) => ({ night: 0.22 * hold(t, NOTICE - 0.5, DANCE, END - 0.5, END), sky: ['#7f8fd0', '#ffcf9a'], sun: '#ffd9a0', much: 0.9 * hold(t, 0, 0.8, END - 0.5, END) }),
      play(t) {
        const w = done(t), gone = back(t); let b = 0
        place(loco, MID + HEAD - gone); place(front, MID + DECK - gone)
        // ---------- he shows it, scratches his head and drinks his coffee. Then he looks up ----------
        const show = 1 - ramp(t, PUT + 0.1, PUT + 0.35), lift = hop(t, THERE - 0.1, PUT), rub = hold(t, ITCH - 0.1, ITCH + 0.15, ITCH + 0.75, ITCH + 0.95), nip = hold(t, SIP - 0.1, SIP + 0.3, SIP + 0.95, SIP + 1.25), cheers = hold(t, TOAST, CLINK - 0.1, END, END + 1), look = hold(t, NOTICE, NOTICE + 0.25, NOTICE + 1.05, NOTICE + 1.2), up1 = hold(t, NOTICE + 0.35, NOTICE + 0.55, NOTICE + 0.75, NOTICE + 0.9), up0 = hold(t, NOTICE + 0.8, NOTICE + 1, NOTICE + 1.1, NOTICE + 1.25)
        const jive = hold(t, DANCE - 0.1, DANCE + 0.08, POINT + 0.02, POINT + 0.2), caught = hold(t, HORN + 0.2, HORN + 0.45, POINT + 0.1, POINT + 0.3), point = hold(t, POINT + 0.03, POINT + 0.2, JOIN + 0.1, JOIN + 0.35), both = hold(t, JOIN, JOIN + 0.25, TOAST - 0.1, TOAST + 0.1), ph = jig(t), two = (t - JOIN) * RATE, sway = Math.sin(ph) * jive + Math.sin(two) * both
        him.g.position.set(0.05 + 0.05 * sway, 0.05 * (jive * Math.abs(Math.sin(ph)) * (1 - caught) + both * Math.abs(Math.sin(two))), -0.12); him.g.rotation.set(0, -0.35 + 1.75 * look + 0.4 * sway - 0.75 * caught + 0.7 * hold(t, PUT + 0.2, PUT + 0.45, GO, GO + 0.3), 0.13 * sway)
        const arm = (k: number, x: number, s: number) => him.arms[k].rotation.set(lerp(lerp(x, -2.6 * (0.55 + 0.45 * s * Math.sin(ph)), jive), -2.6 * (0.55 + 0.45 * s * Math.sin(two)), both), 0, 0)
        arm(1, -1.15 * show - 1.1 * lift - 2.75 * rub - 2.9 * up1 - 1.5 * hold(t, PUT + 0.25, PUT + 0.45, GO, GO + 0.3), 1); arm(0, -0.12 - 2.0 * nip - 2.85 * up0 - 1.9 * cheers, -1); him.arms[1].rotation.z = rub * (-0.45 + 0.16 * Math.sin(t * 24)) + 0.6 * point + 0.35 * Math.max(jive, both) * (1 - point); him.arms[1].rotation.x = lerp(him.arms[1].rotation.x, -2.55, point); him.arms[0].rotation.x = lerp(him.arms[0].rotation.x, -0.3, point); him.arms[0].rotation.z = 0.3 * nip + 0.1 * cheers - 0.35 * Math.max(jive, both) * (1 - point)
        hand(him, 1, p); p.y -= 0.05; p.z += 0.02; p.y = Math.max(LID, p.y); his[0].position.copy(p.lerp(a.set(0.24, LID, 0.1), ramp(t, PUT - 0.14, PUT))); his[1].position.set(0.43, LID, 0.13)
        hand(him, 0, p); p.y -= 0.05; p.z += 0.03; mug.position.set(-0.13, LID, 0.14).lerp(p, Math.max(ramp(nip, 0.05, 0.5), ramp(cheers, 0.05, 0.5))); mug.rotation.x = -0.6 * hold(t, SIP + 0.45, SIP + 0.6, SIP + 0.85, SIP + 1)
        front.g.updateMatrix(); deck.updateMatrix(); loco.g.updateMatrix(); const aboard = (o: T.Vector3) => o.applyMatrix4(deck.matrix).applyMatrix4(front.g.matrix)
        // ---------- the driver: sounds the horn, climbs over, and shows how it is done ----------
        const walk = ramp(t, HORN + 0.45, POINT - 0.1), cord = hold(t, HORN - 0.25, HORN - 0.05, HORN + 0.3, HORN + 0.5), turned = ramp(t, HORN - 0.1, HORN + 0.35)
        her.copy(a.set(-0.24, TOP, 0)).applyMatrix4(loco.g.matrix).lerp(aboard(a.set(-0.47, 0, 0)), walk); she.g.position.copy(her); she.g.position.y += 0.014 * Math.abs(Math.sin(walk * 13)) * +(walk < 1) + 0.04 * both * Math.abs(Math.sin(two))
        she.g.rotation.set(0, front.g.rotation.y + Math.PI + lerp(lerp(-1.1, 1.3, turned), -0.35, ramp(t, POINT - 0.2, POINT)) + 0.4 * both * Math.sin(two) + 1.1 * cheers, 0.13 * both * Math.sin(two))
        she.arms[1].rotation.set(lerp(-0.1 - 2.6 * cord, -2.6 * (0.55 + 0.45 * Math.sin(two)), both) - 2.5 * point * (1 - both), 0, 0.6 * point + 0.35 * both * (1 - point)); she.arms[0].rotation.set(-0.95 - 0.5 * both - 0.95 * cheers - 0.8 * hold(t, 1.2, 1.6, 2, 2.4), 0, 0); hers.rotation.x = -she.arms[0].rotation.x
        // ---------- and they do as he does ----------
        for (const { car, foot, arm, marks, d, off, l } of crew) {
          place(car, d - gone); const at = way.at(d - gone), n = marks.length, j = Math.min(n - 1, Math.floor(w)), f = w >= n ? 1 : w - j, on = t >= GO
          foot.position.copy(car.g.position); foot.position.y += TOP; const F = foot.position, spot = (o: T.Vector3, e: number, h: number, s: number) => o.set(F.x - at.dx * e + at.dz * s, F.y + h, F.z - at.dz * e - at.dx * s)
          spot(heap, -off, 0, 0.03); spot(cuppa, off, 0, 0.05); heaps.put(l, heap, q.setFromAxisAngle(UP, car.g.rotation.y)); crates.put(l, cuppa, q); cuppa.y += 0.25; heap.y += 0.25
          // To the heap, down, up, and to its place. `to` is where the fingertips are, and `tip` is how the hand points: straight down to begin with.
          spot(rest, 0.1, 0.72, 0.42); drop.copy(marks[j].p); drop.y += BLOCK - 0.03; if (j) { p.copy(marks[j - 1].p); p.y += BLOCK - 0.03 } else p.copy(rest)
          let tip = -Math.PI / 2, open = on && w < n && !(t > ITCH && t < BACK) ? 0.052 : 0.03; const turn = (k: number, x: number, e: number, h: number, s: number) => { if (k > 0) { to.lerp(spot(p, e, h, s), k); tip = lerp(tip, x, k) } }
          if (!on) { to.copy(rest); turn(hold(t, THERE - 0.5, THERE - 0.1, GO - 0.25, GO) * (l < 6 ? 1 : 0.6), -0.7, -0.42, 0.95 - 0.16 * hop(t, PUT - 0.1, PUT + 0.3) - 0.12 * hop(t, PUT + 0.4, PUT + 0.7), 0.42) }
          else if (f < 0.45) { to.lerpVectors(p, heap, ramp(f, 0, 0.42)); to.y += 0.24 * hop(f, 0, 0.42) } else { to.lerpVectors(heap, drop, ramp(f, 0.5, 0.92)); to.y += 0.3 * hop(f, 0.5, 0.92) }
          if (w >= n) to.lerp(rest, ramp(w, n, n + 1)); const held = on && f >= 0.45 && f < 0.93 && w < n; if (held) open = 0.04
          const late = l ? 0 : LATE - HORN, sip = hold(t, SIP, SIP + 0.5, SIP + 1.3, SIP + 1.7), pour = 1.9 * hold(t, SIP + 0.48, SIP + 0.65, SIP + 1.2, SIP + 1.35), swing = jig(t, l), ww = wave(t, l), round = TAU * ramp(t, SPIN, SPIN + 0.85)
          turn(hold(t, ITCH, ITCH + 0.25, BACK - 0.25, BACK), -Math.PI / 2, 0.1, 0.72, 0.42)
          turn(hold(t, ITCH, ITCH + 0.28, ITCH + 0.8, ITCH + 1), Math.PI * 1.12, 0.03, 0.66 + 0.035 * Math.sin(t * 24), 0.1)
          turn(hold(t, NOTICE + 0.42, NOTICE + 0.62, NOTICE + 0.82, NOTICE + 0.97), 1.3, 0.2, 1.55, 0.12); turn(hold(t, NOTICE + 0.87, NOTICE + 1.07, NOTICE + 1.17, NOTICE + 1.32), 1.3, -0.3, 1.55, 0.12)
          turn(hold(t, DANCE - 0.02, DANCE + 0.2, POINT + 0.1, POINT + 0.27), -0.7 + 0.6 * Math.sin(swing * 2), 0.55 * Math.sin(swing), 0.98 + 0.26 * Math.cos(swing * 2), 0.45)
          turn(hold(t, POINT + 0.1, POINT + 0.27, JOIN + 0.1 + l * 0.03, JOIN + 0.4 + l * 0.03), 0.9, 0.5, 1.38, 0.18); turn(hold(t, JOIN + 0.1 + l * 0.03, JOIN + 0.4 + l * 0.03, SPIN, SPIN + 0.2), lerp(-1.3, 1.2, 0.5 + 0.5 * Math.sin(ww)), 0.16 * Math.cos(ww), 1 + 0.5 * Math.sin(ww), 0.45 - 0.22 * Math.sin(ww))
          turn(hold(t, SPIN, SPIN + 0.2, TOAST - 0.05, TOAST + 0.12), 0.15, 0.85 * Math.sin(round), 1.05, 0.85 * Math.cos(round))
          // Down to the cup, and up with it. It pours the coffee over its own hand, and that is where the sparks come from.
          const raise = (k: number, goal: T.Vector3) => { if (k > 0) { p.copy(cuppa).lerp(goal, ramp(k, 0.4, 1)); to.lerp(p, ramp(k, 0, 0.36)); tip = lerp(tip, -Math.PI / 2, ramp(k, 0, 0.3)) } return k > 0.38 }
          const glad = hold(t, TOAST + 0.02, CLINK, END, END + 1), mine = raise(sip, spot(a, 0.02, 0.92, 0.5)); tip += pour
          // Two and two they drink to each other, and the one in front drinks with the people.
          const mate = crew[l % 2 ? l + 1 : l - 1]; if (glad > 0) { if (mate) a.addVectors(F, mate.foot.position).multiplyScalar(0.5).add(p.set((l % 2 ? -1 : 1) * 0.045, 1.02, 0.36)); else aboard(a.copy(mug.position)).add(V(0.26, 0.1, 0.1)) }
          const full = raise(glad, a), cupped = mine || full, zap = hold(t, ZAP, ZAP + 0.05, ZAP + 0.35, ZAP + 0.5); if (cupped) open = 0.027
          to.x += 0.05 * zap * Math.sin(t * 83 + l); to.y += 0.05 * zap * Math.sin(t * 97 + l * 2)
          const x = to.x - F.x, z = to.z - F.z, r = Math.max(1e-3, Math.hypot(x, z)), r2 = Math.max(0.16, r / SIZE - FINGER * Math.cos(tip) + 0.08), rx = x / r, rz = z / r; arm.reach(rx * r2, (to.y - F.y) / SIZE - FINGER * Math.sin(tip), rz * r2, tip); arm.grip(open)
          // The cup stays in the hand, upside down or not.
          q.setFromAxisAngle(axis.set(-rz, 0, rx), cupped ? tip + Math.PI / 2 : 0); p.copy(cuppa); if (cupped) p.copy(to); p.add(a.set(0, -0.05, 0).applyQuaternion(q)); cups.put(l, p, q, K)
          const lit = zap > 0 ? Math.sin(t * 60) > 0 : t > JOIN ? (t < SPIN ? Math.sin(ww) > 0.2 : true) : t > DANCE ? t < HORN + late && Math.sin(swing * 2) > 0 : w > 0 && w < n; lamps.tint(l, lit ? '#ffc642' : '#8f4a1c'); arm.elbow.getWorldPosition(p); p.y += 0.075; lamps.put(l, p, q.identity(), 1.25)
          const high = jump(t, l); marks.forEach((m, k) => { const there = on && (k < j || (k === j && f >= 0.93)); if (there) { p.copy(m.p); p.y += high } else if (k === j && held) { p.copy(to); p.y -= BLOCK - 0.03 } q.setFromAxisAngle(UP, k === j && !there ? lerp(car.g.rotation.y, m.turn, ramp(f, 0.55, 0.9)) : m.turn); blocks.put(b++, p, q, there || (k === j && held) ? 1 : 0) })
        } blocks.send(); heaps.send(); crates.send(); cups.send(); lamps.send()
      },
    }
  },
})

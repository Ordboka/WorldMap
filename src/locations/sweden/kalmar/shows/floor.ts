import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould, onLand, pen } from '@/engine/stagecraft'
import { home } from '../../shared'
import { ground } from '../ground'
import { NAME, V, WIDER, folk, from, hush, over, patch, plot, turnY } from '../stage'

export const title = 'Do not touch the floor'
const YAW = 54, MID: [number, number] = [-1.25, -10.75], WIDE = 11.4, SIZE = 0.8

/** What a house in Småland has to stand on: how high the seat is, and the thing itself, facing +z. */
const FURNITURE: [seat: number, build: (kit: Kit, g: T.Object3D) => void][] = [
  [0.17, (kit, g) => { kit.box(g, '#ffffff', 0.25, 0.035, 0.25, 0, 0.135, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(g, '#e6e0d4', 0.03, 0.14, 0.03, x * 0.1, 0, z * 0.1); for (const x of [-0.1, 0, 0.1]) kit.box(g, '#ffffff', 0.026, 0.24, 0.024, x, 0.16, -0.11); kit.box(g, '#ffffff', 0.25, 0.05, 0.03, 0, 0.37, -0.11) }],
  [0.15, (kit, g) => { kit.disk(g, '#ffffff', 0.15, 0.035, 0, 0.115, 0, 0.15, 18); for (let i = 0; i < 3; i++) kit.rod(g, '#e6e0d4', [Math.sin(i * 2.1) * 0.13, 0, Math.cos(i * 2.1) * 0.13], [Math.sin(i * 2.1) * 0.06, 0.12, Math.cos(i * 2.1) * 0.06], 0.016) }],
  [0.21, (kit, g) => { kit.box(g, '#ffffff', 0.4, 0.035, 0.3, 0, 0.175, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(g, '#e6e0d4', 0.032, 0.18, 0.032, x * 0.17, 0, z * 0.12); kit.box(g, '#f4efe4', 0.14, 0.006, 0.3, 0, 0.21, 0) }],
  [0.2, (kit, g) => { kit.box(g, '#ffffff', 0.38, 0.17, 0.25, 0, 0, 0); kit.box(g, '#f2ece0', 0.4, 0.03, 0.27, 0, 0.17, 0); for (const y of [0.03, 0.1]) { kit.box(g, '#f2ece0', 0.32, 0.055, 0.01, 0, y, 0.127); for (const x of [-0.08, 0.08]) kit.ball(g, '#8a6a4c', 0.012, x, y + 0.028, 0.137) } }],
  [0.17, (kit, g) => { kit.box(g, '#ffffff', 0.44, 0.09, 0.27, 0, 0.04, 0); kit.box(g, '#f7f3ea', 0.42, 0.05, 0.25, 0, 0.12, 0); kit.box(g, '#ffffff', 0.44, 0.2, 0.05, 0, 0.13, -0.13); for (const s of [-1, 1]) kit.box(g, '#ffffff', 0.05, 0.13, 0.27, s * 0.22, 0.1, 0) }],
]
/** Every child has a colour, and takes only that. Mostly. */
const COLORS = [['#e0483a', '#ec6a55'], ['#3f86c9', '#5b9edb'], ['#f5c83a', '#f8d768'], ['#fbf8f0', '#efe6d4'], ['#ee86b4', '#f5a9c9'], ['#45c4cf', '#76d6dd']]

export default defineFinale({
  text: 'The writer Astrid Lindgren grew up on a farm outside Vimmerby. She and her brother and sisters played all day long, and one of their pranks was to hop around the living room from one piece of furniture to the next. The children in her books do it too.',
  source: 'https://www.bolius.dk/astrid-lindgren-fik-inspiration-fra-barndomshjemmet-100234',

  // The floor is the sea, and that goes for all of the forest as well. The children set off from the farm at Vimmerby over roofs and treetops, and every house in the parish lends its furniture, just in time. Then grandfather comes to look for his chair.
  show(stage) {
    const { kit, root, sound, perform } = stage, land = ground(), floor = over(), SEA = 1.35, OUT = 3.3, FULL = 10.6, DOOR = 11.7, SAT = 15.6, SEEN = 17.1, END = 19.3, KID = 0.64
    hush(stage)
    const name = onLand(stage, NAME, floor, { at: MID, wide: WIDE, yaw: YAW, own: WIDER }), S = name.size, FACE = (YAW * Math.PI) / 180, line = pen(name.strokes)

    // ---------- the house, and everything that was in it ----------
    const [HX, , HZ] = name.put(-name.wide / 2 + 0.62, 1.0).toArray(), { g: yard, out } = plot(stage, HX, floor(HX, HZ) - 0.02, HZ, YAW), K = 0.62; yard.scale.setScalar(K); const door = kit.live(yard, -0.4, 0, 0.47); home(kit, yard, 'falu', 0, 0, { w: 1.15, d: 0.9, h: 0.72, i: 0, chimney: true })
    kit.box(yard, '#2a2320', 0.27, 0.45, 0.02, -0.275, 0, 0.46); kit.box(door, '#3f6a52', 0.25, 0.44, 0.03, 0.125, 0, 0.02); kit.box(yard, '#b7b1a1', 0.42, 0.05, 0.2, -0.275, 0, 0.56); for (const x of [-0.62, 0.66]) kit.ball(yard, '#5f8f42', 0.15, x, 0.08, 0.56, 0.13)
    const MOUTH = out(-0.275 * K, 0.2, 0.6 * K), near = (x: number, z: number) => Math.hypot(x - HX, z - HZ) < 0.8
    /** The front door of the closest neighbour, who had not been asked. */
    const lender = (p: T.Vector3) => { const h = land.homes.filter((o) => { const v = o; return land.own(v.x, v.z) && !near(v.x, v.z) }).reduce((a, b) => (Math.hypot(b.x - p.x, b.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? b : a)); return Math.hypot(HX - p.x, HZ - p.z) < Math.hypot(h.x - p.x, h.z - p.z) ? MOUTH : V(h.x, h.y + 0.15, h.z) }
    const kids = [0, 1, 2, 3, 4, 5].map((l) => {
      const spots = dots(name.strokes.filter((s) => s.letter === l), l ? 0.172 : 0.165).map((d, k) => { const p = name.put(d.x, d.y); return { p, kind: [0, 2, 1, 3, 4, 1, 0, 2, 4, 3][(k * 3 + l * 7) % 10], from: lender(p), turn: FACE + (dice(k, l) - 0.5) * 0.7, color: COLORS[l][k % 2], tone: d.y } })
      if (!l) Object.assign(spots[spots.length - 1], { kind: 5, turn: FACE + 0.25, from: MOUTH })
      const [coat, hair, trousers, skirt] = [['#d8453a', '#e2b04a', '#3f5f8f', ''], ['#3f86c9', '#7a4a30', '#5a4a3a', ''], ['#f0b93a', '#c9763a', '', '#3f6f5a'], ['#f4f1e8', '#8a5a34', '#3a4660', ''], ['#c86a9a', '#6d4630', '', '#4a5a9a'], ['#2fa3b0', '#a8623a', '#4a4f6a', '']][l], who = folk(kit, root, coat, { hair, ...(trousers ? { trousers } : { skirt }) }, KID), start = OUT + 0.1 + l * 0.25, pace = (FULL - start) / spots.length
      if (!trousers) for (const s of [-1, 1]) kit.ball(who.g, hair, 0.035, s * 0.1, 0.44, -0.03)
      return { ...who, l, spots, pace, start, lawn: out(0.12 + 0.19 * l, 0, 0.62 + 0.13 * (l % 2)) }
    })
    /** When piece k of a letter lands. The first one was outside already. */
    const lands = (c: (typeof kids)[number], k: number) => c.start + k * c.pace
    const flat = kids.flatMap((c) => c.spots.map((s, k) => ({ ...s, at: lands(c, k), l: c.l, k }))), sets = FURNITURE.map(([, build], kind) => { const of = flat.filter((f) => f.kind === kind), m = crowd(root, mould((g) => build(kit, g)), of.length); m.mesh.castShadow = true; of.forEach((f, i) => m.tint(i, f.color)); return { of, m } })
    const seat = (s: { kind: number }) => (s.kind === 5 ? 0.17 : FURNITURE[s.kind][0]) * SIZE, last = kids[0].spots.at(-1)!
    // Grandfather's own chair, with the dent in it.
    const chair = kit.live(root); kit.box(chair, '#3f6f5f', 0.36, 0.12, 0.32, 0, 0.03, 0); kit.box(chair, '#4c8270', 0.27, 0.05, 0.27, 0, 0.14, 0.02); kit.box(chair, '#3f6f5f', 0.36, 0.42, 0.08, 0, 0.05, -0.15); for (const s of [-1, 1]) { kit.box(chair, '#4c8270', 0.075, 0.23, 0.34, s * 0.17, 0.04, 0.01); kit.ball(chair, '#4c8270', 0.06, s * 0.13, 0.42, -0.15, 0.07) }
    const old = kit.person(root, 0, 0, 0, { coat: '#6b5f7f', trousers: '#4a4650', hair: '#eceae4', size: 0.7 }); for (const s of [-1, 1]) { kit.ring(old.head, '#3a3a40', 0.024, 0.005, s * 0.034, 0.072, 0.082); kit.ball(old.head, '#eceae4', 0.03, s * 0.022, 0.035, 0.078, 0.013) } for (const l of [old.legL, old.legR]) kit.box(l, '#c8453a', 0.085, 0.045, 0.14, 0, -0.17, 0.02)
    const paper = kit.live(root), leaves = [-1, 1].map((s) => { const o = kit.live(paper); kit.box(o, '#f4f1e8', 0.17, 0.23, 0.005, s * 0.085, -0.115, 0); for (let i = 0; i < 5; i++) kit.box(o, '#8a8780', 0.12, i ? 0.008 : 0.025, 0.008, s * 0.085, 0.07 - i * 0.035, 0); return o })
    // Down the steps, straight between two letters, and to the one place where a chair of his could be.
    const u = (last.p.x - MID[0]) * Math.cos(FACE) - (last.p.z - MID[1]) * Math.sin(FACE), lane = (x: number, y: number) => name.put(u / S + x, y), way = new T.CatmullRomCurve3([out(-0.275 * K, 0, 0.42 * K), out(-0.275 * K, 0, 0.95 * K), lane(-0.42, 0.62), lane(-0.1, 0.5), lane(0.06, 0.1), lane(0.1, -0.3), lane(0.2, -0.62), lane(0.03, -0.7)], false, 'centripetal'), walk = (t: number) => part(t, DOOR + 0.2, SAT - 0.45)
    const woods = patch(stage, name, name.strokes, line.starts, '#6d9440', (d) => 1.7 + (1.5 * d) / line.long, (x, z) => { const a = (x - HX) * Math.cos(FACE) - (z - HZ) * Math.sin(FACE), b = (x - HX) * Math.sin(FACE) + (z - HZ) * Math.cos(FACE); return Math.hypot(a, b) < 0.85 || (a > -0.7 && a < 1.7 && b > 0 && b < 1.5) || Math.hypot(x - last.p.x, z - last.p.z) < 0.75 || way.getPoints(20).some((p) => Math.hypot(x - p.x, z - p.z) < 0.5) })
    // The way to a letter goes over whatever is high enough: roofs and treetops.
    const tops = woods.stands.filter((h) => !near(h.x, h.z) && woods.reach(h.x, h.z).far > 0.5 && land.own(h.x, h.z)), routes = kids.map((c) => {
      const a = c.lawn, b = c.spots[0].p, far = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(0, Math.round(far / 0.85) - 1), out = [a.clone()]
      for (let i = 1; i <= n; i++) { const x = lerp(a.x, b.x, i / (n + 1)), z = lerp(a.z, b.z, i / (n + 1)), h = tops.reduce((m, o) => (Math.hypot(o.x - x, o.z - z) < Math.hypot(m.x - x, m.z - z) ? o : m)); if (Math.hypot(h.x - out.at(-1)!.x, h.z - out.at(-1)!.z) > 0.2) out.push(V(h.x, h.high - 0.03, h.z)) }
      return [...out, b.clone().setY(b.y + seat(c.spots[0]))]
    })

    const q = new T.Quaternion(), r = new T.Quaternion(), p = V(), w = V(), AXIS = V(0.6, 0.3, 0.74).normalize(), SCALE = [67, 69, 71, 74, 76, 79, 81, 83]
    return {
      seconds: END,
      cues: [
        ...[0.2, 0.5, 0.8].map((at, i): Cue => [at, () => sound.note([76, 79, 76][i], { voice: 'glass', dur: 0.2, vol: 0.08 })]), [SEA, () => { sound.glide(500, 980, { dur: 0.3, vol: 0.13, type: 'triangle' }) }], ...[0.22, 0.3, 0.37, 0.42, 0.5, 0.56].map((d, i): Cue => [SEA + d, () => sound.note(55 + i * 2, { voice: 'wood', dur: 0.08, vol: 0.16 })]),
        // Every piece that lands is a note, and the height of the letter is the height of the note.
        ...flat.map((f): Cue => [f.at, () => sound.note(SCALE[Math.min(7, Math.max(0, Math.round((f.tone + 0.5) * 7)))] - (f.l % 2 ? 12 : 0), { voice: 'wood', dur: 0.16, vol: 0.085 })]), ...beat(OUT, 0.5, 15, (i) => sound.note([43, 50, 48, 50][i % 4], { voice: 'wood', dur: 0.16, vol: 0.12 })),
        [FULL + 0.15, () => { perform('mills', 'fort'); sound.tune('74:.5 79:.5 83:.5 86:1.5', { bpm: 210, voice: 'glass', vol: 0.11 }) }], chord(sound, FULL + 0.15, [55, 59, 62, 67], { dur: 1.2 }), [DOOR, () => { sound.glide(240, 420, { dur: 0.45, vol: 0.06, type: 'sawtooth' }) }],
        ...Array.from({ length: 11 }, (_, i): Cue => [DOOR + 0.35 + i * 0.3, () => sound.hiss({ from: 600, to: 350, dur: 0.12, vol: 0.12 })]), [DOOR + 0.75, () => sound.hiss({ from: 700, to: 2400, dur: 0.45, vol: 0.14 })],
        [SAT, () => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.25 }); sound.hiss({ from: 500, to: 250, dur: 0.35, vol: 0.12 }) }], [SAT + 0.35, () => sound.hiss({ from: 2500, to: 3800, dur: 0.25, vol: 0.09 })], [SEEN + 0.3, () => sound.glide(300, 760, { dur: 0.16, vol: 0.13, type: 'triangle' })], [SEEN + 0.75, () => sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 230, voice: 'glass', vol: 0.13 })],
      ],
      shots: [{ at: 0, turn: from(YAW + 4), pitch: 27, near: 0.1, target: out(0.35, 0.25, 0.5).toArray() }, { at: SEA + 0.2, turn: from(YAW + 3), pitch: 28, near: 0.11, target: out(0.5, 0.25, 0.5).toArray() }, { at: OUT, turn: from(YAW + 2), pitch: 36, near: 0.22, target: out(2.6, 0.3, 0.8).toArray() }, { at: OUT + 2.4, turn: from(YAW), pitch: 55, near: 0.35, target: [MID[0] + 0.2, 0.3, MID[1] + 0.1] }, { at: DOOR - 0.1, turn: from(YAW), pitch: 56, near: 0.35, target: [MID[0] + 0.2, 0.3, MID[1] + 0.1] },
        { at: DOOR + 1.1, turn: from(YAW - 2), pitch: 34, near: 0.17, target: lane(0.35, 0.1).setY(0.5).toArray() }, { at: SAT - 0.6, turn: from(YAW - 6), pitch: 29, near: 0.125, target: lane(0.15, -0.35).setY(0.55).toArray() }, { at: SAT + 0.6, turn: from(YAW - 12), pitch: 23, near: 0.09, target: last.p.clone().add(V(0, 0.2, 0)).toArray() }, { at: END, turn: from(YAW - 14), pitch: 22, near: 0.08, target: last.p.clone().add(V(0, 0.2, 0)).toArray() }],
      light: (t) => ({ night: 0, sky: ['#6fb2e6', '#fdf0d2'], sun: '#ffe9bd', much: 0.75 * hold(t, 0, 1, END - 0.9, END) }),
      play(t) {
        woods.show(t, END); const swing = (k: number) => 1.9 * k
        door.rotation.y = -swing(ramp(t, OUT - 0.6, OUT - 0.2) * (1 - ramp(t, FULL, FULL + 0.4)) + ramp(t, DOOR, DOOR + 0.35))
        // ---------- out it all flies ----------
        const place = (f: { p: T.Vector3; from: T.Vector3; turn: number; at: number; k: number; l: number }) => {
          const FLY = 0.95, k = part(t, f.at - FLY, f.at), tumble = (1 - k) * (f.k % 2 ? 5 : -5); p.lerpVectors(f.from, f.p, k); p.y += (0.9 + 0.6 * dice(f.k, f.l)) * hop(k, 0, 1) + 0.05 * hop(t, f.at, f.at + 0.16)
          turnY(q, f.turn); if (tumble) q.multiply(r.setFromAxisAngle(AXIS, tumble)); return k <= 0 ? 0 : SIZE * Math.min(1, 0.3 + k * 2.4)
        }
        sets.forEach(({ of, m }) => { of.forEach((f, i) => { const size = place(f); m.put(i, p, q, size) }); m.send() })
        { const f = flat.find((o) => o.kind === 5)!, size = place(f); chair.visible = size > 0; chair.position.copy(p); chair.quaternion.copy(q); chair.scale.setScalar(Math.max(0.01, size)); chair.scale.y *= 1 - 0.1 * hold(t, SAT, SAT + 0.1, SAT + 0.15, SAT + 0.5) }
        // ---------- six children who will drown if they put a foot wrong ----------
        const me = walk(t), him = way.getPointAt(me)
        kids.forEach((c) => {
          const { g, arms, spots, l } = c, first = SEA + 0.15 + l * 0.05; let yaw = FACE, up = 0, fly = 0
          if (t < c.start + 0.06) { const stops = routes[l], n = stops.length - 1, go = part(t, first, c.start + 0.06) * n, i = Math.min(n - 1, Math.floor(go)), k = part(go - i, 0.12, 0.95); p.lerpVectors(stops[i], stops[i + 1], k); up = (0.22 + 0.1 * (stops[i].distanceTo(stops[i + 1]) > 0.8 ? 1 : 0)) * hop(k, 0, 1) + (t < SEA ? 0.05 * Math.abs(Math.sin(t * 7 + l * 1.7)) : 0); w.subVectors(stops[i + 1], stops[i]); yaw = t < SEA ? FACE + 0.6 * Math.sin(t * 2 + l * 2) : Math.atan2(w.x, w.z); fly = k > 0 && k < 1 && t > first ? 1 : 0; if (l === 0 && t > 0.75 && t < first) { arms[1].rotation.x = -0.9; g.rotation.x = 0.25 } else g.rotation.x = 0 }
          else {
            const HOP = Math.min(0.34, c.pace * 0.8); let i = 0; while (i < spots.length - 1 && t >= lands(c, i + 1) + 0.06) i++
            // The big chair is for somebody else.
            if (!l && i === spots.length - 1) i--
            const b = spots[i], a = spots[Math.max(0, i - 1)], k = i ? part(t, lands(c, i) + 0.06, lands(c, i) + 0.06 + HOP) : 1; p.lerpVectors(a.p, b.p, k); p.y = lerp(a.p.y + seat(a), b.p.y + seat(b), k); up = (0.16 + 0.25 * Math.min(1, a.p.distanceTo(b.p))) * hop(k, 0, 1); fly = k > 0 && k < 1 ? 1 : 0
            const next = spots[Math.min(spots.length - 1, i + 1)].p; if (t < FULL) { w.subVectors(k < 1 ? b.p : next, k < 1 ? a.p : b.p); yaw = Math.atan2(w.x, w.z) } else yaw = FACE; g.rotation.x = 0
            // Then they all see him. He is walking on it.
            if (t > DOOR + 0.6) yaw = Math.atan2(him.x - p.x, him.z - p.z); if (t > FULL && t < DOOR) up = 0.14 * Math.abs(Math.sin(t * 8 + l))
          }
          g.position.copy(p); g.position.y += up; g.rotation.y = yaw
          const joy = hold(t, FULL + 0.1, FULL + 0.3, DOOR - 0.1, DOOR + 0.3), shock = hold(t, DOOR + 0.75 + l * 0.05, DOOR + 0.95 + l * 0.05, SAT + 0.2, SAT + 0.8); arms.forEach((o, s) => { const wave = -0.35 - 2.3 * fly; if (!(l === 0 && !s && t < first)) o.rotation.x = l === 0 && s && t > 0.75 && t < first ? -1.1 : t < SEA ? -0.3 : wave * (1 - Math.max(joy, shock)) - 2.8 * joy - 2.5 * shock; o.rotation.z = (s ? 1 : -1) * (0.9 * fly - 0.75 * shock) })
        })
        // ---------- and one who has not been told ----------
        { const sit = ramp(t, SAT - 0.45, SAT), scared = ramp(t, SEEN + 0.3, SEEN + 0.5), step = me > 0 && me < 1; way.getPointAt(Math.min(1, me + 0.01), w); old.g.visible = t > DOOR; const yaw = step ? Math.atan2(w.x - him.x, w.z - him.z) : last.turn, chairTop = V(last.p.x, last.p.y + 0.19 * SIZE - 0.17 * 0.7 + 0.02, last.p.z)
          if (me <= 0) p.copy(MOUTH).setY(floor(him.x, him.z)); else p.copy(him).setY(floor(him.x, him.z)); if (sit > 0) p.lerp(chairTop, sit); old.g.position.copy(p); old.g.position.y += 0.012 * Math.abs(Math.sin(t * 10)) * (step ? 1 : 0) + 0.12 * hop(t, SEEN + 0.3, SEEN + 0.6) + 0.06 * hop(sit, 0, 1); old.g.rotation.y = me <= 0 ? FACE : yaw
          old.walk(t * 10.5, step ? 0.5 : 0); if (sit > 0) for (const o of [old.legL, old.legR]) o.rotation.x = -1.45 * sit - 0.35 * scared + 0.12 * Math.sin(t * 16) * hold(t, SEEN + 0.4, SEEN + 0.6, SEEN + 1, SEEN + 1.4)
          const read = 1 - 0.75 * hold(t, SEEN - 0.3, SEEN, END, END + 1); for (const o of [old.armL, old.armR]) o.rotation.x = -1.35 * read - 0.2; old.head.rotation.set(0.25 * (step ? 1 : 0) + 0.35 * hold(t, SEEN + 0.05, SEEN + 0.2, SEEN + 0.5, SEEN + 0.7), 0.7 * Math.sin((t - SEEN + 1) * 5) * hold(t, SEEN - 0.6, SEEN - 0.3, SEEN, SEEN + 0.1), 0)
          paper.visible = old.g.visible; old.g.updateMatrix(); paper.position.copy(V(0.3 * (1 - read), lerp(0.26, 0.33, read), lerp(0.1, 0.24, read)).applyMatrix4(old.g.matrix)); paper.quaternion.copy(old.g.quaternion).multiply(r.setFromAxisAngle(V(1, 0, 0), lerp(-1.3, -0.35, read))); leaves.forEach((o, s) => (o.rotation.y = (s ? 1 : -1) * 0.35)) }
      },
    }
  },
})

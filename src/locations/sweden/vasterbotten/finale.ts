import * as T from 'three'
import { boing, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { dots, spell } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, band, beat, chord, crowd, pace } from '@/engine/stagecraft'
import { SNOW } from './ground'
import { cabin, hook, pillar } from './models'
import { PILLAR, county, floor, hush, line, local, repaint, woolly } from './stage'

/** The station is drawn 1.6 times as big and then made smaller: `UP` is how high the rope is over its deck, and `BACK` where the other rope is. */
const F = 0.62, UP = 1.13, BACK = -0.52, TALL = 2.62, HX = -0.35

export default defineFinale({
  text: 'A railway to the mine would have taken twice as long to build, with three times as many workers and a great deal of iron. So the ore went by air. The ropeway began with about 900 buckets and ended with about 1,400. We hope that somebody counted them on the way back.',
  source: 'https://sv.wikipedia.org/wiki/Linbanan_Kristineberg-Boliden',

  // Late one evening in Kristineberg the old keeper kicks the machine awake, a little too hard: the station and all the real pillars across the forest stand on tiptoe. Twelve signs ride out over the trees towards Boliden, he turns on the light, and then one last cabin comes home, with somebody in it who has been waiting for quite a while.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, way = line(), LONG = way.long, MID = LONG / 2 + 0.4, WIDE = 8
    const KICK = 1.6, RISE = 1.75, GO = 2.9, STOP = 10, LIGHT = 10.5, IN = 13.2, OUT = 14.1, CLIP = 15.2, BOARD = 16.2, END = 19.2
    hush(stage); away(root, target('ropeway')); const name = spell('VÄSTERBOTTEN', stage), S = WIDE / name.wide

    // ---------- the real line: +x runs along it, from the mine to Boliden, and the front rope hangs at z = .16 ----------
    const rig = kit.live(root, way.a.x, 0, way.a.z); rig.rotation.y = -way.turn; rig.updateMatrixWorld(true); const own = rig.matrixWorld.clone(), W = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(own), at3 = (x: number, y: number, z: number) => W(x, y, z).toArray() as [number, number, number], soil = (x: number, z: number) => { const v = W(x, 0, z); return floor(v.x, v.z) }
    const posts = Array.from({ length: 17 }, (_, i) => { const x = ((i + 1) / 18) * LONG, b = soil(x, 0), g = kit.live(rig, x, b, 0); pillar(kit, g, 0, 0, 0, 0.78, Math.PI / 2); return { g, x, b, at: RISE + 0.055 * i } }), ropes = crowd(rig, new T.CylinderGeometry(0.011, 0.011, 1, 5).rotateZ(Math.PI / 2), 36, new T.MeshStandardMaterial({ color: '#2f2b36' }))
    const clock = { value: 0 }, map = county(stage), E = W(LONG + 0.2, 0, 0), A = W(HX - 0.1, 0, 0.2); repaint(stage, map, clock, {}, { gone: map.aside((x, z, kind) => (kind === PILLAR || Math.hypot(x - A.x, z - A.z) < 1.15 || Math.hypot(x - E.x, z - E.z) < 0.5 ? 0 : -1)) })
    const end = kit.live(rig, LONG + 0.2, 0, 0); { const b = Math.min(soil(LONG, 0), soil(LONG + 0.4, 0)) - 0.1; kit.box(end, '#93362a', 0.46, TALL + 0.2 - b, 0.62, 0, b, 0); kit.box(end, SNOW, 0.54, 0.05, 0.7, 0, TALL + 0.2, 0); kit.box(end, '#241d2b', 0.02, 1.1, 0.5, -0.235, TALL - 1, 0); for (const y of [0.35, 0.75, 1.15]) for (const z of [-0.15, 0.15]) kit.box(end, kit.lit('#ffc861'), 0.09, 0.1, 0.01, z, b + y, 0.312) }

    // ---------- the station, which gets legs ----------
    const base = Math.max(soil(HX - 0.6, -0.1), soil(HX + 0.4, 0.6), soil(HX - 0.6, 0.6), soil(HX + 0.4, 0)) + 0.06, home = kit.live(rig, HX, base, 0.16), st = kit.live(home); home.scale.setScalar(F)
    for (const [w, d, x, z] of [[0.95, 2.15, -0.775, -0.1], [1.36, 0.76, 0.37, 0.595], [1.36, 0.36, 0.37, -0.995]]) { kit.box(st, '#a87850', w, 0.09, d, x, -0.09, z); for (let i = 1; i < d / 0.19; i++) kit.box(st, '#7f5638', w + 0.01, 0.092, 0.012, x, -0.09, z - d / 2 + i * 0.19) } // with a gap for what hangs lower than the floor
    kit.box(st, '#7f2f24', 0.93, 0.5, 1.68, -0.78, -0.5, -0.28); kit.box(st, '#241d2b', 0.02, 0.5, 0.98, -0.31, -0.46, -0.3);
    kit.box(st, '#93362a', 0.95, 1.5, 1.7, -0.78, 0, -0.28); kit.box(st, '#241d2b', 0.02, 1.34, 0.98, -0.3, 0.02, -0.3); for (const z of [-0.84, 0.3]) kit.box(st, '#f8f4ea', 0.05, 1.5, 0.06, -0.31, 0, z); kit.box(st, SNOW, 1.7, 0.1, 1.95, -0.5, 1.5, -0.28); kit.box(st, kit.lit('#ffc861'), 0.3, 0.3, 0.02, -0.8, 0.62, 0.575); kit.box(st, '#f8f4ea', 0.36, 0.36, 0.012, -0.8, 0.59, 0.572); kit.box(st, '#f8f4ea', 0.02, 0.3, 0.03, -0.8, 0.62, 0.58)
    kit.halo(st, '#ffc861', 1.3, -0.8, 0.75, 0.66, { always: true, strength: 0.5 }); for (const [x, z] of [[-0.1, 0.9], [0.98, 0.9]]) kit.rod(st, '#7f5638', [x, 0, z], [x, 0.34, z], 0.02); kit.rod(st, '#7f5638', [-0.1, 0.32, 0.9], [0.98, 0.32, 0.9], 0.018)
    const legs = kit.live(home), wide = [-1.05, 0.85].flatMap((a) => [-0.95, 0.78].map((b) => [a, b])); for (const [a, b] of wide) kit.rod(legs, '#7f5638', [a, -1, b], [a, 0, b], 0.06); for (const b of [-0.95, 0.78]) { kit.rod(legs, '#7f5638', [-1.05, -0.9, b], [0.85, -0.1, b], 0.03); kit.rod(legs, '#7f5638', [0.85, -0.9, b], [-1.05, -0.1, b], 0.03) }
    const box = kit.live(home, -0.1, 0, 0.66); kit.box(box, '#2f7f5a', 0.34, 0.36, 0.26); kit.box(box, '#22634a', 0.36, 0.04, 0.28, 0, 0.36, 0); kit.ball(box, kit.lit('#ff5a3c'), 0.025, -0.1, 0.42, 0.08); const lever = kit.live(box, 0.07, 0.36, 0.05); kit.rod(lever, '#cfd6da', [0, 0, 0], [0, 0.26, 0], 0.014); kit.ball(lever, '#e2342e', 0.036, 0, 0.27, 0)
    const pile = kit.live(box); kit.ball(pile, '#ffffff', 0.17, 0, 0.4, 0, 0.09, 0.14); const wheel = kit.live(home, 0.35, UP + 0.06, BACK / 2); { const r = kit.ring(wheel, '#e0a12c', 0.36, 0.035); r.rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const b = kit.box(wheel, '#e0a12c', 0.68, 0.03, 0.05, 0, -0.015, 0); b.rotation.y = (i * Math.PI) / 3 } kit.disk(wheel, '#2f2b36', 0.06, 0.12, 0, -0.05, 0) }

    // ---------- twelve signs with lamps ----------
    const frame = new T.MeshStandardMaterial({ color: '#33427c', roughness: 0.6 }), snow = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }), bulbs: { i: number; x: number; y: number; order: number }[] = []
    const signs = Array.from({ length: 12 }, (_, i) => {
      const own = name.strokes.filter((s) => s.letter === i), xs = own.flatMap((s) => Array.from({ length: 13 }, (_, k) => s.at(k / 12))), mid = (Math.min(...xs.map((p) => p.x)) + Math.max(...xs.map((p) => p.x))) / 2, g = kit.live(rig), put = (a: number, b: number, z: number) => V((a - mid) * S, (b + 0.5) * S - S - 0.27 - (i === 1 ? 0.2 * S : 0), z * S)
      const f = band(g, own, own.map(() => 0), frame, { half: 0.07, round: 7, put }); f.shown(99); g.traverse((o) => { if (o instanceof T.Mesh) o.castShadow = true })
      const w = Math.max(...xs.map((p) => p.x)) - mid, up = own.flatMap((s) => [0, 0.5, 1].map((k) => s.at(k))).map((p) => put(p.x, p.y, 0)); hook(kit, g, 0.16); g.children[g.children.length - 1].scale.setScalar(1.5); kit.rod(g, '#2f2b36', [-w * S * 0.8, -0.24, 0], [w * S * 0.8, -0.24, 0], 0.018)
      // Two straps down to whatever is under them.
      for (const s of [-1, 1]) { const x = s * w * S * 0.7, hit = xs.map((p) => put(p.x, p.y, 0)).filter((p) => Math.abs(p.x - x) < 0.12).sort((a, b) => b.y - a.y)[0] ?? up[0]; kit.rod(g, '#2f2b36', [x, -0.24, 0], [hit.x, hit.y, 0], 0.012) }
      const cap = crowd(g, new T.IcosahedronGeometry(1, 0), 14, snow), top = xs.map((p) => put(p.x, p.y, 0)).sort((a, b) => b.y - a.y).slice(0, 14); for (let k = 0; k < cap.n; k++) cap.put(k, V().copy(top[k % top.length]).add(V(0, 0.065, 0)), new T.Quaternion(), V(0.07, 0.035, 0.07)); cap.send()
      for (const d of dots(own, 0.105)) { const p = put(d.x, d.y, 0.075); bulbs.push({ i, x: p.x, y: p.y, order: (mid + (d.x - mid)) / name.wide + 0.5 }) }
      return { g, home: MID + mid * S }
    })
    const lamps = crowd(rig, new T.SphereGeometry(0.034, 8, 6), bulbs.length, new T.MeshBasicMaterial()), OFF = new T.Color('#f3f1ff'), ON = new T.Color('#ffe08a'), HOT = new T.Color('#ffffff'), tint = new T.Color()
    const glows = signs.map(({ g }) => kit.halo(g, '#ffb84a', 2.5, 0, -0.34 - S / 2, -0.1, { always: true, strength: 0.32 }))

    // ---------- the keeper, and the one who has been out there ----------
    const K = 1.35, keeper = local(kit, home, '#2f3f8f', { hair: '#c9c2b6' }); keeper.g.scale.setScalar(K); kit.disk(keeper.g, '#1c2450', 0.095, 0.06, 0, 0.485, 0); kit.box(keeper.g, '#12183a', 0.12, 0.012, 0.07, 0, 0.485, 0.09); kit.ball(keeper.g, '#f0c04a', 0.016, 0, 0.52, 0.095); kit.ball(keeper.g, '#d9d3c8', 0.05, 0, 0.385, 0.075, 0.02, 0.02)
    const clip = kit.live(keeper.arms[1], 0.02, -0.2, 0.02); kit.box(clip, '#dfe4ea', 0.02, 0.07, 0.03)
    const car = cabin(kit, home); car.scale.setScalar(2.7); kit.box(car, kit.lit('#ffcf7e'), 0.12, 0.052, 0.136, 0, -0.251, 0); kit.ball(car, '#ffffff', 0.09, 0, -0.14, 0, 0.025, 0.065); for (const x of [-0.06, 0, 0.055]) kit.cone(car, '#dff0fb', 0.008, -0.05, x, -0.355, 0.06, 5)
    const inside = kit.live(car, -0.02, -0.268, 0.03); kit.ball(inside, '#f0c09a', 0.026); kit.ball(inside, '#ffffff', 0.024, 0, -0.018, 0.012)
    const rider = local(kit, home, '#c8553c', { hair: '#f4f4f4' }); rider.g.scale.setScalar(K); kit.lathe(rider.g, '#ffffff', [[0, -0.36], [0.03, -0.3], [0.07, -0.06], [0.055, 0.02], [0, 0.03]], 0, 0.385, 0.075, 9).scale.z = 0.5; { const h = woolly(kit, rider.g, '#ffd23f', '#1267a8'); h.position.set(0, 0.47, -0.01); kit.ball(h, '#ffffff', 0.075, 0, 0.1, 0, 0.04); for (const s of [-1, 1]) kit.ball(rider.g, '#ffffff', 0.05, s * 0.08, 0.34, 0, 0.022) }
    const ticket = kit.live(rider.arms[0], -0.02, -0.21, 0.03); kit.box(ticket, '#ffd23f', 0.05, 0.09, 0.006); const hole = kit.live(ticket, 0, 0.03, 0); kit.ball(hole, '#23306a', 0.012, 0, 0, 0, 0.012, 0.006)


    const p = V(), v = V(), q = new T.Quaternion(), start = HX - 0.45, run = (t: number) => pace(t, GO, STOP, 0.14), at = (i: number, t: number) => start + run(t) * (signs[11].home - start) - (signs[11].home - signs[i].home), rise = (t: number, from = RISE) => { const k = part(t, from, from + 0.9); return k <= 0 ? 0 : 1 + 0.12 * Math.exp(-5 * k) * Math.sin(k * 14) - (1 - k) ** 3 }, deckAt = (t: number) => lerp(base, TALL - UP * F, rise(t, KICK + 0.08))
    // Where the last cabin is, seen from the station.
    const speed = (t: number) => (run(t + 0.03) - run(t - 0.03)) / 0.06, FAR = (LONG - HX) / F, ride = (t: number) => (t < BOARD + 0.9 ? lerp(FAR, 0.62, 0.86 * part(t, GO + 0.6, STOP + 1.4) + 0.14 * ramp(t, STOP + 0.9, IN)) : 0.62 + 9 * part(t, BOARD + 0.9, END + 1.4) ** 1.7), tick = (from: number, to: number, step: number, vol = 0.05): Cue[] => beat(from, step, Math.floor((to - from) / step), (i) => sound.note(i % 2 ? 48 : 53, { voice: 'wood', dur: 0.06, vol }))
    const DECK = TALL - UP * F, yard = at3(HX + 0.15, base + 0.32, 0.4), eye = at3(HX + 0.2, DECK + 0.32, 0.35), mid = at3(MID - 0.3, 1, 0.5), TURN = (-way.turn * 180) / Math.PI, spot = (x: number, y: number, z: number, t: number) => W(HX + x * F, deckAt(t) + y * F, 0.16 + z * F)
    return {
      seconds: END,
      cues: [
        ...beat(0.35, 0.3, 2, () => sound.hiss({ from: 1500, to: 700, dur: 0.22, vol: 0.09 })), [0.62, () => sparks.burst(spot(-0.1, 0.45, 0.7, 0), { n: 16, colors: ['#ffffff'], up: 0.8, speed: 0.8, size: 0.035 })], [1.15, () => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.2 }); sound.glide(70, 45, { dur: 0.4, vol: 0.12, type: 'sawtooth' }) }],
        [KICK, () => { sound.note(34, { voice: 'bell', dur: 0.6, vol: 0.28 }); sparks.burst(spot(0.1, 0.2, 0.75, 0), { n: 10, colors: ['#ffffff', '#cfd6da'], up: 1, size: 0.03 }) }], [KICK + 0.1, () => sound.glide(38, 110, { dur: 1.8, vol: 0.1, type: 'sawtooth' })], ...beat(RISE, 0.055, 17, (i) => sound.glide(150 + 22 * i, 260 + 34 * i, { dur: 0.3, vol: 0.035, type: 'triangle' })), [RISE + 0.25, () => sound.glide(300, 640, { dur: 0.4, vol: 0.07, type: 'triangle' })], ...tick(GO + 0.4, STOP - 0.3, 0.24),
        ...beat(GO + 0.72, 0.96, 7, (i) => { for (const n of [[45, 57, 60], [43, 55, 59], [41, 53, 57], [40, 52, 55], [45, 57, 60], [41, 53, 57], [43, 55, 59]][i]) sound.note(n, { voice: 'organ', dur: 0.9, vol: 0.028 }) }), ...beat(GO + 0.72, 0.48, 14, (i) => sound.note([76, 72, 74, 71, 72, 69, 71, 67, 76, 81, 77, 76, 74, 79][i], { voice: 'glass', dur: 0.5, vol: 0.05 })),
        [STOP, () => sound.glide(900, 300, { dur: 0.5, vol: 0.05, type: 'triangle' })], [LIGHT, () => sound.note(43, { voice: 'wood', dur: 0.12, vol: 0.3 })], ...beat(LIGHT + 0.08, 0.1, 12, (i) => sound.note([60, 64, 67, 71, 72, 76, 79, 83, 84, 88, 91, 96][i], { voice: 'glass', dur: 0.9, vol: 0.08 })), chord(sound, LIGHT + 1.2, [48, 55, 60, 64, 67, 71], { dur: 2 }),
        ...beat(IN - 1.3, 0.36, 4, (i) => sound.glide(700 - i * 30, 900 - i * 30, { dur: 0.16, vol: 0.03, type: 'triangle' })), [IN, () => sound.note(41, { voice: 'bell', dur: 0.5, vol: 0.12 })], [OUT - 0.4, () => sound.hiss({ from: 500, to: 1300, dur: 0.35, vol: 0.09 })],
        [OUT + 0.55, () => sparks.burst(spot(0.75, 0.65, 0.35, 9), { n: 18, colors: ['#ffffff'], up: 0.8, speed: 0.9, size: 0.03 })], [CLIP, () => { sound.note(96, { voice: 'bell', dur: 0.25, vol: 0.14 }); sound.note(52, { voice: 'wood', dur: 0.08, vol: 0.25 }) }], [BOARD + 0.55, () => sound.note(41, { voice: 'bell', dur: 0.4, vol: 0.1 })],
        [BOARD + 0.8, () => sound.tune('72:.5 76:.5 79:.5 83:.5 84:2', { bpm: 200, voice: 'glass', vol: 0.09 })], ...tick(BOARD + 0.9, END - 0.2, 0.24, 0.035), chord(sound, BOARD + 1.6, [48, 55, 60, 64, 67], { dur: 1.8 }),
      ],
      shots: [
        { at: 0, turn: TURN + 8, pitch: 22, near: 0.1, target: yard }, { at: KICK, turn: TURN + 6, pitch: 22, near: 0.13, target: at3(HX + 0.3, 1.5, 0.3) }, { at: GO, turn: TURN + 6, pitch: 21, near: 0.17, target: at3(HX + 0.9, 1.5, 0.3) }, { at: GO + 1.4, turn: TURN + 8, pitch: 24, near: 0.18, target: at3(1.2, 1.7, 0.2) }, { at: GO + 4.4, turn: TURN + 3, pitch: 29, near: 0.32, target: at3(3.2, 1.5, 0.3) }, { at: STOP - 0.6, turn: TURN, pitch: 30, near: 0.29, target: mid }, { at: LIGHT + 1.7, turn: TURN, pitch: 30, near: 0.29, target: mid },
        { at: IN - 0.1, turn: TURN - 8, pitch: 17, near: 0.108, target: eye }, { at: BOARD + 0.4, turn: TURN - 10, pitch: 17, near: 0.105, target: eye }, { at: END - 1.7, turn: TURN, pitch: 30, near: 0.29, target: mid }, { at: END, turn: TURN, pitch: 30, near: 0.29, target: mid },
      ],
      light: (t) => ({ night: 0.74 * hold(t, 0, 0.7, END - 0.7, END) }),
      play(t) {
        clock.value = t; const wake = ramp(t, KICK, KICK + 0.6), jolt = boing(t, KICK, 40, 6), turning = run(t) * 26, deck = deckAt(t)
        home.position.y = deck; home.rotation.z = 0.05 * boing(t, KICK + 0.9, 9, 2.2); legs.scale.y = Math.max(0.12, (deck - base + 0.14) / F)
        const top = posts.map((o) => { const h = lerp(0.78, TALL - o.b, rise(t, o.at)); o.g.scale.y = h / 0.78; return o.b + h - 0.015 }), hang = (x: number) => { const pts: [number, number][] = [[HX, deck + UP * F], ...posts.map((o, i): [number, number] => [o.x, top[i]]), [LONG, TALL]], i = Math.max(0, Math.min(pts.length - 2, pts.findIndex((_, n) => n < pts.length - 1 && x <= pts[n + 1][0]))); return lerp(pts[i][1], pts[i + 1][1], part(x, pts[i][0], pts[i + 1][0])) }
        for (let i = 0; i < 18; i++) for (const s of [0, 1]) { const x0 = i ? posts[i - 1].x : HX, x1 = i < 17 ? posts[i].x : LONG, y0 = i ? top[i - 1] : deck + UP * F, y1 = i < 17 ? top[i] : lerp(0.78 + soil(LONG, 0), TALL, rise(t, RISE + 1)); p.set((x0 + x1) / 2, (y0 + y1) / 2, s ? 0.16 : -0.16); v.set(Math.hypot(x1 - x0, y1 - y0), 1, 1); ropes.put(i * 2 + s, p, q.setFromAxisAngle(V(0, 0, 1), Math.atan2(y1 - y0, x1 - x0)), v) } ropes.send()
        pile.visible = t < 0.72; pile.scale.setScalar(1 - 0.6 * part(t, 0.35, 0.72)); lever.rotation.z = lerp(0.5, -0.6, ramp(t, 1, 1.15)); box.rotation.z = 0.05 * jolt; wheel.rotation.y = -turning - 3 * part(t, BOARD + 0.9, END + 1.4) ** 1.7; box.position.y = 0.006 * Math.sin(t * 60) * wake * (t < STOP ? 1 : 0)
        signs.forEach(({ g }, i) => { const x = at(i, t), on = ramp(x, start, start + 0.02); g.visible = x > start + 0.05; g.position.set(x, hang(x) - 0.012, 0.16); const s = speed(t); g.rotation.z = -0.5 * s * (on ? 1 : 0) + 0.05 * Math.sin(t * 3.1 + i) * hold(t, GO, GO + 1, STOP, STOP + 1.5) + 0.2 * boing(t, STOP - 0.25 + 0.03 * (11 - i), 7, 1.5); g.rotation.x = 0.025 * Math.sin(t * 1.7 + i * 2); g.updateMatrix(); glows[i].visible = t > LIGHT + 0.1 + (x - MID + WIDE / 2) / WIDE })
        bulbs.forEach((b, k) => { const g = signs[b.i].g, on = part(t, LIGHT + 0.08 + b.order * 1.05, LIGHT + 0.2 + b.order * 1.05); p.set(b.x, b.y, 0.085 * S).applyMatrix4(g.matrix); lamps.put(k, p, q.identity(), g.visible ? 1 + 0.35 * on + 0.5 * hop(on, 0, 1) : 0); tint.copy(OFF).lerp(on < 1 ? HOT : ON, on); if (on >= 1) tint.lerp(HOT, 0.25 * Math.max(0, Math.sin(t * 5 - b.order * 16))); lamps.mesh.setColorAt(k, tint) }); lamps.send()
        // The keeper brushes, pulls, waits, and knows where to kick.
        const g = keeper.g, sweep = hold(t, 0.1, 0.3, 0.65, 0.8), pull = hold(t, 0.8, 1, 1.25, 1.4), kick = hop(t, KICK - 0.3, KICK + 0.25), lamp = hold(t, LIGHT - 0.35, LIGHT, LIGHT + 0.35, LIGHT + 0.7), meet = ramp(t, IN - 0.3, IN + 0.4), punch = hold(t, CLIP - 0.4, CLIP - 0.05, CLIP + 0.15, CLIP + 0.45), bye = hold(t, BOARD + 0.6, BOARD + 0.9, END - 0.2, END)
        g.position.set(lerp(-0.44, 0.12, meet), 0.07 * hop(t, KICK - 0.05, KICK + 0.25) + 0.03 * Math.abs(Math.sin(t * 11)) * hold(t, IN - 0.3, IN - 0.2, IN + 0.3, IN + 0.4), lerp(0.76, 0.42, meet)); g.position.z -= 0.12 * hop(meet, 0, 1)
        g.rotation.set(0, lerp(1.25, 0.35, hold(t, GO + 0.5, GO + 1, LIGHT - 0.6, LIGHT - 0.35)) + lerp(0, -0.35, ramp(t, LIGHT + 0.4, LIGHT + 0.7)) * (1 - meet) + 0.15 * meet, 0.28 * kick, 'YXZ')
        keeper.arms[1].rotation.x = -1.3 * sweep - 1.5 * pull - 1.5 * lamp - 1.45 * punch - 2.6 * bye; keeper.arms[1].rotation.z = 0.5 * sweep * Math.sin(t * 20) + 0.35 * bye * Math.sin(t * 9); keeper.arms[0].rotation.x = -0.5 * sweep - 2.7 * hold(t, RISE, RISE + 0.2, GO + 0.6, GO + 1); clip.visible = t > IN; keeper.gape(0.25 + 0.7 * hold(t, KICK, KICK + 0.1, GO, GO + 0.3))
        // Home at last.
        car.position.set(ride(t), (hang(HX + ride(t) * F) - deck) / F - 0.02, 0); car.position.z = lerp(BACK, 0, ramp(t, STOP + 1.7, IN - 0.1)); car.visible = t > GO + 0.6; car.rotation.z = 0.1 * boing(t, IN - 0.1, 9, 2) + 0.03 * Math.sin(t * 2.6) * (t < IN || t > BOARD + 1 ? 1 : 0); car.rotation.x = 0.06 * boing(t, BOARD + 0.5, 10, 2)
        const out = ramp(t, OUT, OUT + 0.5) * (1 - ramp(t, BOARD, BOARD + 0.5)), r = rider.g; inside.visible = t < OUT + 0.05 || t > BOARD + 0.45; r.visible = !inside.visible; v.set(0.66, UP - 0.02 - 0.44 * 2.7, 0.06); p.set(0.98, 0, 0.62); r.position.lerpVectors(v, p, out); r.position.y += 0.1 * hop(out, 0, 1) + 0.03 * Math.abs(Math.sin(t * 30)) * hold(t, OUT + 0.5, OUT + 0.55, OUT + 0.7, OUT + 0.8)
        const back = hold(t, CLIP + 0.35, CLIP + 0.6, END, END + 1); r.rotation.set(0, lerp(-0.55 + 0.5 * hold(t, OUT + 0.5, OUT + 0.52, OUT + 0.72, OUT + 0.75) * Math.sin(t * 40), -Math.PI + 0.3, back), 0.06 * Math.sin(t * 8) * back, 'YXZ'); rider.arms[0].rotation.x = -1.5 * hold(t, OUT + 0.75, OUT + 1, CLIP + 0.3, CLIP + 0.5); rider.arms[1].rotation.x = -2.5 * hold(t, CLIP + 0.1, CLIP + 0.3, BOARD, BOARD + 0.2); hole.visible = t > CLIP; rider.gape(0.4)
      },
    }
  },
})

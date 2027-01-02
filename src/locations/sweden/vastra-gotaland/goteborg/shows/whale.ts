import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, follow, mould, pen, steer } from '@/engine/stagecraft'
import { NAME, WATER, along, carriages, floor, onRiver, quiet, river, soft, streets, track } from '../revue'
import { GOLD, WHITE } from '../models'
import { cast } from '../stage'

export const title = 'The whale goes for a swim'
const SKIN = '#4f6580', BELLY = '#c3c0b6', BLUE = '#2f4fa8', LEN = 0.27, GAP = 0.285

export default defineFinale({
  text: 'The blue whale of Göteborg was thought to be a new kind of whale when it stranded in 1865. So Malm of the museum named it after his wife: Balaenoptera carolinae. It soon turned out to be quite an ordinary young blue whale, and a male.',
  source: 'https://sv.wikipedia.org/wiki/Malmska_valen',

  // The blue whale wakes up outside his museum, in the middle of being washed. He swims down Linnégatan, and no tram can overtake him, so they all follow: he gets a tail of a hundred carriages. They go into the river after him, and the tail is the name. Two seals from the park sit down on the dots.
  show(stage) {
    const { kit, root, sound, sparks } = stage, WAKE = 1.1, UP = 1.9, STREET = 3.1, DIP = 7.1, WRITE = 8.5, DONE = 14.6, BLOW = 15.5, END = 19.6
    quiet(stage, (x, z, n) => n === 'train' || (n === 'walker' ? Math.hypot(x - 10, z + 6.7) < 0.95 : Math.hypot(x - 5, z - 5) < 5.5)); for (const d of stage.doors) if (d.path.endsWith('/haga')) { const g = d.group; let own = g.visible; Object.defineProperty(g, 'visible', { configurable: true, get: () => own && !root.visible, set: (v: boolean) => { own = v } }) }
    const S = V(10.05, floor(10.05, -6.75), -6.75), name = onRiver(stage, 0), line = pen(name.strokes, 0.3)

    // ---------- the way: Vasaplatsen, Linnégatan, Järntorget, over the edge, all the letters, and out ----------
    const street = soft(streets('twharf', '-tlinne', '-tsouth')), edge = street.findIndex((p, i) => i > 150 && p.x < 5.45 && p.z > 2), dry = street.slice(0, edge), e = dry[dry.length - 1], a = line.at(0), b = line.way(0, 0.05), pt = (x: number, y: number, z = 0) => name.put(x, y, z), start = pt(a.x, a.y)
    const entry = new T.CatmullRomCurve3([e, V(4.85, 0.3, 3.35), river(0.95, -0.9, 0.02), river(0.75, 0.2), river(0.1, 0.92), river(-1.2, 0.98), river(-3.4, 0.98), river(-4.55, 0.7), river(-4.85, 0), river(-4.35, -0.85), pt(a.x - b.x * 0.4, a.y - b.y * 0.4), start], false, 'centripetal').getSpacedPoints(160), written = Array.from({ length: 1400 }, (_, i) => { const p = line.at((i / 1399) * line.long); return pt(p.x, p.y, p.z) }), z = line.at(line.long), w = line.way(line.long, 0.03)
    const out = new T.CatmullRomCurve3([pt(z.x, z.y), pt(z.x + w.x * 0.3, z.y + w.y * 0.3, 0.3), river(4.55, 0.55), river(4.9, 0.86), river(5.22, 0.94)], false, 'centripetal').getSpacedPoints(70), route = track([...dry, ...entry.slice(1), ...written.slice(1), ...out.slice(1)])
    const E1 = track(dry).long, E2 = E1 + track(entry).long, E3 = E2 + track(written).long, scale = (E3 - E2) / line.long
    // He comes in from the park, a bit up the street.
    let join = 0; { let best = 9; for (let d = 10; d < E1; d += 0.05) { const p = route.at(d), q = Math.hypot(p.x - 8.86, p.z + 5.9); if (q < best) { best = q; join = d } } }
    const far = (t: number) => along(t, [[STREET - 0.5, join], [STREET, join + 0.5], [DIP, E1 + 0.1], [WRITE, E2 - 0.3], [DONE, E3 + 0.4], [BLOW, route.long]])

    // ---------- the trams. Every carriage knows its place in the name ----------
    const slots = name.strokes.flatMap((s, i) => { const long = s.long * name.size, n = Math.max(1, Math.round(long / GAP)), from = E2 + line.starts[i] * scale; return Array.from({ length: n }, (_, k) => ({ d: from + ((k + 0.5) / n) * long, end: n === 1 ? 0 : k === n - 1 ? 0 : k === 0 ? 2 : (n - 1 - k) % 4 === 0 ? 0 : (n - 1 - k) % 4 === 3 ? 2 : 1 })) }), cars = carriages(kit, root, slots.length, LEN), used = [0, 0, 0]
    const foam = new T.MeshStandardMaterial({ color: '#d5f0f2', roughness: 0.7, emissive: '#bfe6ea', emissiveIntensity: 0.25, side: T.DoubleSide }), white = band(root, name.strokes, line.starts, foam, { half: 0.115, z: 0.012, put: (x, y, q) => name.put(x, y, q) })

    // ---------- himself ----------
    const whale = kit.live(root), body = kit.live(whale, 0.05, -0.2, 0), star = kit.lit('#ffd76a'), W = 0.86; whale.scale.setScalar(W)
    { const hull = kit.lathe(body, SKIN, [[0, -0.62], [0.05, -0.5], [0.09, -0.36], [0.135, -0.16], [0.17, 0.05], [0.172, 0.2]], 0, 0.21, 0, 20); hull.rotation.z = -Math.PI / 2; hull.scale.z = 0.95; kit.ball(body, BELLY, 0.42, -0.06, 0.165, 0, 0.125, 0.15); kit.disk(body, BLUE, 0.155, 0.02, 0.2, 0.21, 0, 0.155, 20).rotation.z = Math.PI / 2; kit.cut(body, SKIN, [[-0.42, 0], [-0.28, 0], [-0.4, 0.085]], 0.018, 0, 0.29, -0.009); for (let i = 0; i < 9; i++) kit.ball(body, star, 0.01, 0.224, 0.27 + 0.05 * Math.sin(i * 2.4), -0.11 + i * 0.027) }
    { const half = (up: boolean) => new T.SphereGeometry(0.17, 20, 10, 0, TAU, up ? 0 : Math.PI / 2, Math.PI / 2); kit.mesh(body, half(false), BELLY, 0.2, 0.19, 0).scale.set(2.5, 0.72, 0.95); for (let i = 0; i < 5; i++) kit.tube(body, '#9fa3a3', [[0.0, 0.085, -0.1 + i * 0.05], [0.3, 0.08, -0.09 + i * 0.045], [0.55, 0.135, -0.05 + i * 0.025]], 0.005); kit.disk(body, BLUE, 0.155, 0.006, 0.2, 0.188, 0, 0.155, 24).scale.x = 2.45; kit.box(body, '#b8323c', 0.4, 0.008, 0.1, 0.38, 0.193, 0); for (const s of [-0.085, 0.085]) kit.box(body, '#8a5a3a', 0.24, 0.03, 0.035, 0.34, 0.19, s) }
    const jaw = kit.live(body, 0.16, 0.2, 0); { const cap = kit.mesh(jaw, new T.SphereGeometry(0.17, 20, 10, 0, TAU, 0, Math.PI / 2), SKIN, 0.04, 0, 0); cap.scale.set(2.5, 0.8, 0.95); kit.disk(jaw, BLUE, 0.155, 0.006, 0.04, -0.004, 0, 0.155, 24).scale.x = 2.45; for (let i = 0; i < 12; i++) kit.ball(jaw, star, 0.011, -0.02 + 0.032 * i, -0.008, 0.1 * Math.sin(i * 2.2)); for (let i = 0; i < 12; i++) { const q = -1.2 + i * 0.218; kit.box(jaw, '#e9e2cf', 0.012, 0.04, 0.012, 0.04 + Math.cos(q) * 0.37, -0.035, Math.sin(q) * 0.145) } }
    const eyes = [-1, 1].map((s) => { kit.ball(body, WHITE, 0.026, 0.15, 0.25, s * 0.15); kit.ball(body, '#1d1d22', 0.016, 0.162, 0.25, s * 0.166); const lid = kit.live(body, 0.15, 0.25, s * 0.152); kit.ball(lid, '#62789a', 0.03); return lid }), fins = [-1, 1].map((s) => { const f = kit.live(body, 0.02, 0.12, s * 0.14); kit.ball(f, SKIN, 0.07, -0.05, 0, s * 0.08, 0.016, 0.12); return f })
    const tail = kit.live(body, -0.5, 0.21, 0); kit.ball(tail, SKIN, 0.13, -0.06, 0, 0, 0.032, 0.04); for (const s of [-1, 1]) { const f = kit.ball(tail, SKIN, 0.085, -0.19, 0, s * 0.1, 0.016, 0.13); f.rotation.y = s * 0.55 }
    const family = ['#e9b63e', '#c8402f', '#4f8a5a'].map((c, i) => { const q = cast(stage, body, c, { hair: ['#d9b25a', '#6d4630', '#a8552f'][i], skirt: i === 1 ? '#4a4a5a' : undefined }, i === 2 ? 0.2 : 0.26); q.g.position.set(0.3 + i * 0.1, 0.19, (i % 2 ? -1 : 1) * 0.045); q.g.rotation.y = Math.PI / 2; return q })
    // The keeper was in the middle of something. He goes on with it.
    const keeper = cast(stage, body, '#33405a', { hat: '#23304a', hair: '#b8b2a8' }, 0.34), mop = kit.live(keeper.arms[1], 0.02, -0.18, 0); kit.rod(mop, '#b98a5c', [0, -0.34, 0], [0, 0.16, 0], 0.012); for (let i = 0; i < 7; i++) kit.ball(mop, '#f4efe3', 0.035, 0.03 * Math.cos(i), -0.36, 0.03 * Math.sin(i), 0.04)
    const spout = crowd(root, mould((g) => kit.ball(g, '#eefbfd', 0.035)), 46), spray = crowd(root, mould((g) => kit.ball(g, '#f2fcfd', 0.05, 0, 0, 0, 0.018)), 60)

    // ---------- the museum where he lives, and a bucket ----------
    const home = kit.group(root, 10.14, S.y - 0.02, -7.42), brick = '#d3a04e'; home.scale.setScalar(0.62)
    for (const s of [-1, 1]) { kit.box(home, brick, 0.5, 0.56, 0.5, s * 0.8, 0, 0); kit.box(home, '#8e4b3c', 0.54, 0.05, 0.54, s * 0.8, 0.55, 0); for (let i = 0; i < 3; i++) for (const y of [0.1, 0.33]) { kit.box(home, WHITE, 0.1, 0.15, 0.012, s * 0.8 - 0.15 + i * 0.15, y, 0.25); kit.box(home, kit.window, 0.072, 0.13, 0.02, s * 0.8 - 0.15 + i * 0.15, y + 0.01, 0.25) } } kit.box(home, brick, 1.12, 0.3, 0.5, 0, 0.44, 0); kit.box(home, '#3a332e', 1.12, 0.44, 0.3, 0, 0, -0.1); kit.box(home, '#8e4b3c', 1.16, 0.05, 0.54, 0, 0.74, 0); kit.cut(home, brick, [[-0.4, 0], [0.4, 0], [0, 0.17]], 0.06, 0, 0.74, 0.2); for (let i = 0; i < 5; i++) kit.box(home, kit.window, 0.1, 0.14, 0.02, -0.4 + i * 0.2, 0.54, 0.25); for (const s of [-1, 1]) { const d = kit.group(home, s * 0.56, 0, 0.25); d.rotation.y = s * 1.9; kit.box(d, '#6b4a30', 0.5, 0.43, 0.025, -s * 0.25, 0, 0); kit.ball(d, GOLD, 0.018, -s * 0.44, 0.2, 0.02) }
    const pail = kit.group(root, S.x + 0.55, S.y, S.z + 0.34); kit.disk(pail, '#8f979c', 0.045, 0.085, 0, 0, 0, 0.058, 12); kit.disk(pail, '#bfe3e6', 0.05, 0.004, 0, 0.078, 0, 0.05, 12)

    // ---------- two seals from the park ----------
    const dotsAt = name.strokes.filter((s) => s.letter === 1 && s.long < 0.1).map((s) => { const p = s.at(0.5); return pt(p.x, p.y) }), seals = dotsAt.map((_, i) => { const s = kit.live(root), c = i ? '#767f88' : '#8d8a86', o = kit.live(s); kit.lathe(o, c, [[0.1, -0.05], [0.105, 0.03], [0.07, 0.13], [0.062, 0.18], [0, 0.245]], 0, 0, 0, 14); kit.ball(o, '#d8d5cc', 0.05, 0, 0.17, 0.045, 0.034, 0.04); kit.ball(o, '#1d2026', 0.014, 0, 0.185, 0.086); for (const k of [-1, 1]) { kit.ball(o, '#15171c', 0.014, k * 0.033, 0.208, 0.052); const f = kit.ball(o, c, 0.03, k * 0.11, 0.05, 0.03, 0.014, 0.05); f.rotation.z = k * 0.5 } s.scale.setScalar(1.25); return { s, o } })

    const p = V(), q = new T.Quaternion(), d = V(), u = V(), Y = V(0, 1, 0), wet = (x: number) => ramp(x, E1 - 0.2, E1 + 1.1), turnAt = new T.Quaternion().setFromAxisAngle(Y, 0.35), from = V(S.x, S.y + 0.2, S.z)
    const swim = (t: number, out: T.Vector3) => { const x = far(t), k = ramp(t, UP, STREET + 0.2); route.at(x, out); out.y += lerp(0.56 + 0.05 * Math.sin(t * 2.6), 0.055, wet(x)) + (x > E2 && x < E3 ? -0.03 : 0); if (k < 1) { const hover = S.y + 0.2 + 0.55 * ramp(t, UP, UP + 0.9); out.lerp(u.set(lerp(from.x, 9.5, ramp(t, UP + 0.3, STREET)), hover, lerp(from.z, -6.4, ramp(t, UP + 0.3, STREET))), 1 - k) } return out }
    const bell = (n: number, vol = 0.07) => sound.pluck(n, instruments.tram, { vol }), sing = (f: number, g: number, dur: number, vol = 0.09) => { sound.glide(f, g, { dur, vol }); sound.glide(f * 1.5, g * 1.49, { dur, vol: vol * 0.3, delay: 0.04 }) }
    // A slow waltz. The whale has the melody, and the trams the two and the three.
    const B = 0.37, TUNE = ['62:2 69:1', '67:1.5 66:.5 64:1', '66:2 62:1', '57:3', '59:2 66:1', '64:1.5 62:.5 61:1', '62:1 64:1 66:1', '69:3', '71:2 74:1', '73:1.5 71:.5 69:1', '66:1 67:1 69:1', '62:3'], LOW = [38, 45, 38, 42, 43, 45, 38, 42, 43, 45, 45, 38]
    const last = river(4.95, 0.85), middle: [number, number, number] = [WATER[0] + 0.15, 0, WATER[1] + 0.1]
    return {
      seconds: END,
      cues: [
        ...beat(0.15, 0.3, 4, (i) => sound.hiss({ from: 1800 + 500 * (i % 2), to: 1300, dur: 0.2, vol: 0.07 })), [WAKE, () => sing(70, 130, 0.9, 0.16)], [UP + 0.1, () => sing(120, 210, 1.1, 0.12)],
        ...TUNE.map((bar, i): Cue => [STREET + 0.1 + i * 3 * B, () => { sound.tune(bar, { bpm: 60 / B, voice: 'organ', vol: 0.075 }); sound.note(LOW[i], { voice: 'organ', dur: B * 2.5, vol: 0.06 }); if (i < 11) for (const k of [1, 2]) [LOW[i] + 24, LOW[i] + 28].forEach((n) => sound.pluck(n, { ...instruments.tram, again: undefined }, { delay: k * B, vol: 0.022 })) }]),
        [STREET - 0.1, () => { bell(74); sound.pluck(74, instruments.tram, { delay: 0.3, vol: 0.07 }) }], [STREET + 1.2, () => bell(69)], [STREET + 2.3, () => bell(78)], [STREET + 3.2, () => bell(71)],
        [DIP + 0.3, () => { sound.hiss({ from: 1500, to: 260, dur: 1.1, vol: 0.3 }); sparks.burst(route.at(E1 + 1).setY(0.1), { n: 90, colors: ['#ffffff', '#dff4f7', '#9fdbe4'], up: 2.2, speed: 0.9, size: 0.035, gravity: 5 }) }], ...beat(DIP + 0.6, 0.32, 22, () => sound.hiss({ from: 800, to: 420, dur: 0.35, vol: 0.06 })),
        ...[0, 1].map((i): Cue => [DONE + 0.35 + i * 0.35, () => { sound.glide(300 + i * 90, 620 + i * 160, { dur: 0.16, vol: 0.09, type: 'triangle' }); sparks.burst(dotsAt[i].clone().setY(0.06), { n: 20, colors: ['#ffffff', '#cfeef2'], up: 1.1, speed: 0.4, size: 0.022 }) }]),
        [BLOW + 0.25, () => { sing(90, 240, 1.3, 0.15); sound.hiss({ from: 3000, to: 1400, dur: 1.6, vol: 0.2 }) }], [BLOW + 0.9, () => NAME.split('').forEach((_, i) => sound.pluck([62, 66, 69, 74, 78, 81, 74, 86][i], instruments.tram, { delay: i * 0.07, vol: 0.05 }))], chord(sound, BLOW + 1.5, [38, 50, 57, 62, 66], { dur: 2.1 }),
      ],
      shots: [
        { at: 0, turn: 24, pitch: 24, near: 0.062, target: [S.x + 0.06, S.y + 0.24, S.z] }, { at: UP, turn: 20, pitch: 22, near: 0.066, target: [S.x + 0.02, S.y + 0.3, S.z] },
        ...follow((t) => swim(t, V()), UP + 0.5, DIP + 0.1, (t) => { const k = ramp(t, UP + 0.5, STREET + 1.4); return { turn: lerp(18, 40, k) - 26 * ramp(t, DIP - 1.8, DIP), pitch: lerp(26, 33, k), near: lerp(0.075, 0.115, k) + 0.03 * ramp(t, DIP - 1.5, DIP), off: [0, -0.1, 0.1] } }),
        { at: WRITE - 0.1, turn: 31, pitch: 53, near: 0.285, target: middle }, { at: DONE, turn: 32, pitch: 58, near: 0.272, target: middle }, { at: DONE + 0.5, turn: 32, pitch: 57, near: 0.265, target: middle }, { at: BLOW + 0.1, turn: 30, pitch: 31, near: 0.085, target: [last.x, 0.2, last.z] }, { at: BLOW + 1.1, turn: 31, pitch: 33, near: 0.092, target: [last.x, 0.25, last.z] }, { at: BLOW + 2.3, turn: 32, pitch: 60, near: 0.28, target: middle }, { at: END, turn: 32, pitch: 59, near: 0.285, target: middle },
      ],
      light: (t) => ({ night: 0, sky: ['#6fa9d6', '#ffe3bd'], sun: '#ffe6bd', much: 0.7 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        const x = far(t); swim(t, p); whale.position.copy(p)
        route.way(x, 0.3, d); d.y *= x > E2 - 0.5 ? 1 : 0.6; d.normalize(); steer(q, d, Y); const k = ramp(t, UP + 0.2, STREET + 0.1); whale.quaternion.copy(turnAt).slerp(q, k)
        const go = ramp(t, UP, UP + 0.6), stroke = Math.sin(t * 5.2), rest = ramp(t, BLOW, BLOW + 0.6); body.rotation.z = (0.05 * stroke * go + 0.14 * hold(t, UP, UP + 0.5, UP + 0.7, STREET)) * (1 - 0.7 * rest) + 0.22 * hold(t, BLOW + 0.1, BLOW + 0.5, END, END + 1); body.position.y = -0.2 + 0.012 * boing(t, WAKE, 14, 3); tail.rotation.z = (0.42 * go * (1 - 0.6 * rest)) * Math.sin(t * 5.2 - 0.9); fins.forEach((f, i) => (f.rotation.x = (i ? 1 : -1) * (0.25 + 0.3 * go * Math.sin(t * 2.6))))
        jaw.rotation.z = 0.5 * hold(t, WAKE - 0.1, WAKE + 0.35, UP - 0.1, UP + 0.5) + 0.55 * hold(t, BLOW + 0.2, BLOW + 0.6, END + 1, END + 2) + 0.03 * go * (1 + stroke); eyes.forEach((l) => l.scale.set(1, lerp(1, 0.02, ramp(t, 0.75, WAKE)) + hold(t, UP + 0.1, UP + 0.16, UP + 0.2, UP + 0.28), 1))
        family.forEach((c, i) => c.arms.forEach((m, s) => { const j = hold(t, WAKE + 0.3, WAKE + 0.5, UP, UP + 0.3) + ramp(t, BLOW + 0.5, BLOW + 0.8); m.rotation.x = -0.9 - 1.9 * j; m.rotation.z = j * (s ? -1 : 1) * 0.4 * Math.sin(t * 11 + i) }))
        { const scrub = Math.sin(t * 10.5); keeper.g.position.set(-0.13 + 0.02 * scrub, 0.365, 0); keeper.g.rotation.set(0, Math.PI / 2 + 0.25, -0.12 * body.rotation.z); keeper.arms[1].rotation.x = -0.75 + 0.3 * scrub; keeper.arms[0].rotation.x = -0.9 + 0.3 * scrub; mop.rotation.x = 0.25 - 0.3 * scrub }

        // The one in front stays as close to him as a tram may.
        used.fill(0); const front = Math.min(x - 0.72, E3), lag = E3 - slots[slots.length - 1].d, first = join - 1.1
        for (const s of slots) { const at = Math.max(0, Math.max(front, first) - lag - (slots[slots.length - 1].d - s.d)); route.at(at, p); route.way(at, 0.11, d); const sea = ramp(at, E1, E1 + 1); p.y += lerp(0.004, -0.022, sea) + 0.012 * sea * Math.sin(t * 3.2 + s.d * 1.7) * (1 - 0.5 * ramp(t, DONE, DONE + 1)); steer(q, d, Y); const size = at > 0.05 ? 1 + 0.16 * sea : 0; for (let i = 0; i < 3; i++) if (i === s.end) cars[i].put(used[i]++, p, q, d.set(size, size, size * (1 + 0.12 * sea))) }
        cars.forEach((c, i) => { for (let j = used[i]; j < c.n; j++) c.put(j, p, q, 0); c.send() }); white.shown((front - E2) / scale)

        // Foam at his sides, and what comes out of the top of him.
        for (let i = 0; i < 60; i++) { const r = (i / 60 + t * 1.6) % 1, x0 = x - 0.9 * r + 0.25, on = x0 > E1 + 0.7 ? hold(t, DIP, DIP + 0.3, DONE + 0.9, BLOW + 0.5) : 0; route.at(x0, p); route.way(x0, 0.1, d); const o = (i % 2 ? 1 : -1) * (0.13 + 0.16 * r + 0.05 * dice(i, 2)); p.x -= d.z * o; p.z += d.x * o; p.y = Math.max(0.012, p.y * 0.4); spray.put(i, p, q.identity(), on * (1 - r) * (0.6 + 0.8 * dice(i, 3))) } spray.send()
        whale.updateMatrixWorld(true); body.localToWorld(u.set(0.06, 0.38, 0)); root.worldToLocal(u)
        for (let i = 0; i < 46; i++) { const r = (i / 46 + t * 0.85) % 1, born = t - r / 0.85, on = Math.max(hold(born, BLOW + 0.15, BLOW + 0.3, END - 0.9, END - 0.5), hold(born, UP + 0.1, UP + 0.2, UP + 0.5, UP + 0.6) * 0.5), g = dice(i, 1) * TAU, o = 0.3 * r * (0.4 + dice(i, 2)); spout.put(i, p.set(u.x + Math.cos(g) * o, u.y + 2.5 * r - 2.3 * r * r, u.z + Math.sin(g) * o), q, on * (0.6 + 0.9 * dice(i, 4)) * (1 - r * 0.5)) } spout.send()
        seals.forEach(({ s, o }, i) => { const at = DONE + 0.35 + i * 0.35, k = pop(part(t, at, at + 0.45)); s.visible = t > at; s.position.copy(dotsAt[i]); s.position.y = lerp(-0.25, 0.19, k) + 0.35 * hop(t, at, at + 0.45); s.rotation.y = 32 * (Math.PI / 180) + 0.25 * Math.sin(t * 1.7 + i * 2); o.position.y = 0.05 + 0.012 * Math.sin(t * 3.2 + i); o.rotation.z = 0.12 * Math.sin(t * 5 + i * 3) * ramp(t, BLOW + 2.2, BLOW + 2.6) })
      },
    }
  },
})

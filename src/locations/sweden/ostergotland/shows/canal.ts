import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould, pen } from '@/engine/stagecraft'
import type { Stroke } from '@/engine/letters'
import { limb, show } from '../../shared'
import { cruiser } from '../models'
import { NAME, V, etch, glsl, letters, over, person, quiet, reach, repaint, share, site, trace } from '../stage'

export const title = 'The canal is dug by hand'
/** Where each letter gets its water: how far from its left side. */
const TAP = [0.38, 0.3, 0.33, 0, 0, 0.38, 0.38, 0.33, 0, 0, 0], LOW = -0.8

export default defineFinale({
  text: 'Hans Brask, a bishop of Linköping, wanted a canal here in the early 1500s. Then ships could get past the Danes and the toll they took in the Sound. It was a good idea, and people thought about it carefully. The digging began in 1810.',
  source: 'https://en.wikipedia.org/wiki/G%C3%B6ta_Canal',

  // The man with the plan stands on the shore of the real lake Boren, where the canal is to go east, and points north. Twenty-four soldiers dig it through the forest of Kolmården, somebody opens the lock, the lake runs in, and the first holiday boat follows it to the end. The end is a D, and a D goes round and round.
  show(stage) {
    const { kit, root, sound, sparks } = stage, level = over()
    const GO = 2.7, DUG = 9.5, OPEN = 10.3, LAST = 12.9, SAIL = 11.1, TURN = 14.4, END = 18.9, at = site(stage, { at: [-0.32, -9.55], wide: 11, yaw: 5, level }), S = at.size
    const sides = [...NAME].map((_, i) => Math.min(...letters(at.strokes, i).flatMap((s) => Array.from({ length: 41 }, (_, k) => s.at(k / 40).x)))), start = (i: number, j: number) => GO + 0.12 * ((i * 5 + j) % 4), stop = (i: number, j: number) => DUG - 0.15 * ((i * 3 + j) % 4)

    // ---------- twelve letters, two men each ----------
    const men = [...NAME].flatMap((_, i) => share(letters(at.strokes, i), 2).map((strokes, j) => ({ strokes, line: pen(strokes, 0.02), i, j })))
    // From the lake to the name, along below it and into the D, and a tap for each of the others.
    const lake = V(-6.15, 0, -4.95), mid0 = at.on(0, 0), c = Math.cos(at.rad), n0 = Math.sin(at.rad), shore = new T.Vector2(((lake.x - mid0.x) * c - (lake.z - mid0.z) * n0) / S, -((lake.x - mid0.x) * n0 + (lake.z - mid0.z) * c) / S)
    const left = -at.wide / 2 - 0.12, dx = sides[11], v2 = (x: number, y: number) => new T.Vector2(x, y), curve = new T.CurvePath<T.Vector2>(); curve.add(new T.CubicBezierCurve(shore, v2(shore.x + 0.1, shore.y + 1.6), v2(left - 0.35, LOW - 1.2), v2(left + 0.1, LOW - 0.25))); curve.add(new T.QuadraticBezierCurve(v2(left + 0.1, LOW - 0.25), v2(left + 0.28, LOW), v2(left + 0.6, LOW))); curve.add(new T.LineCurve(v2(left + 0.6, LOW), v2(dx - 0.22, LOW))); curve.add(new T.QuadraticBezierCurve(v2(dx - 0.22, LOW), v2(dx, LOW), v2(dx, -0.5)))
    const ditch: Stroke = { letter: 99, long: curve.getLength(), at: (k) => curve.getPointAt(k)!, way: (k) => curve.getTangentAt(k)! }, bend = curve.curves[0].getLength() + curve.curves[1].getLength(), taps = TAP.map((a, i): Stroke => { const x = sides[i] + a; return { letter: i, long: -0.5 - LOW, at: (k) => v2(x, lerp(LOW, -0.5, k)), way: () => v2(0, 1) } })
    /** When the water gets to a spot on the long ditch, `x` letters from the middle. */
    const when = (x: number) => lerp(OPEN, LAST, Math.min(1, (bend + x - left - 0.6) / ditch.long))

    // ---------- the canal is painted on the ground itself, so it goes up and down with it: earth first, then water ----------
    const put = (x: number, y: number) => at.put(x, y), dug = men.flatMap(({ strokes, line, i, j }) => trace(strokes, put, (k, u) => [lerp(start(i, j), stop(i, j), (line.starts[k] + u * strokes[k].long) / line.long), 0])), whole = [...NAME].flatMap((_, i) => { const all = letters(at.strokes, i), line = pen(all, 0.02), from = i < 11 ? when(sides[i] + TAP[i]) + 0.2 : LAST; return trace(all, put, (k, u) => [0, from + (0.9 * (line.starts[k] + u * all[k].long)) / line.long]) })
    // The men and the water go different ways round the same letter.
    dug.forEach((d) => { let best = 9; for (const o of whole) { const e = Math.hypot(o.x - d.x, o.z - d.z); if (e < best) { best = e; d.b = o.b } } })
    const narrow = [...trace([ditch], put, (_, k) => [lerp(GO + 0.6, DUG, k), lerp(OPEN, LAST, k)]), ...taps.flatMap((s, i) => trace([s], put, (_, k) => [DUG - 0.9 + i * 0.05 + 0.6 * k, when(sides[i] + TAP[i]) + 0.2 * k]))]
    const wide = etch('name', dug, 0.3), thin = etch('ditch', narrow, 0.3), near = reach([...dug, ...narrow], 0.6), CAMP = V(-4.9, 0, -5.55), PIER = at.put(shore.x + 0.62, shore.y + 0.2), MUD = glsl('#6b4a34'), BANK = glsl('#8d6a48')
    const lay = (q: string, half: number) => `{vec3 q=${q};float e=q.x+.018*(ns(w.xz*14.)-.5),d=step(q.y,now)*there;c=mix(c,${BANK},d*(1.-smoothstep(${(half + 0.05).toFixed(3)},${(half + 0.07).toFixed(3)},e)));c=mix(c,${MUD},d*(1.-smoothstep(${half},${half + 0.012},e)));float f=step(q.z,now)*d*(1.-smoothstep(${half - 0.012},${half},q.x));vec3 blue=mix(${glsl('#2a97d4')},${glsl('#8fdcf0')},.45*smoothstep(.55,.8,ns(w.xz*7.+vec2(now*1.6,0.)))+smoothstep(.35,0.,now-q.z));c=mix(c,blue,f);glow+=blue*.3*f;}`
    const clock = repaint(stage, 'canal', { uniforms: { ...wide.uniforms, ...thin.uniforms }, head: wide.head + thin.head, color: lay('ink_ditch(w)', 0.06) + lay('ink_name(w)', 0.1), aside: (x, z) => { const q = near(x, z); return Math.hypot(x - CAMP.x, z - CAMP.z) < 1.35 || Math.hypot(x - PIER.x, z - PIER.z) < 0.8 ? 0 : q.far < 0.5 ? Math.max(0.5, q.a - 0.7) : -1 } })

    // ---------- the men and what they throw out ----------
    const body = crowd(root, mould((g) => { person(kit, g, '#f2ead8', { trousers: '#2f4f86', hat: '#26304a', hair: '#8a5a34' }, 1).arms.forEach((a) => { a.visible = false; a.removeFromParent() }) }), men.length), tool = crowd(root, mould((g) => {
      for (const s of [-1, 1]) { const a = limb(kit, g, '#f2ead8', s); a.position.y = 0; a.rotation.set(-0.95, 0, -s * 0.35) } kit.rod(g, '#b98a58', [0, 0.02, 0.1], [0, -0.3, 0.26], 0.014); kit.box(g, '#8d9498', 0.1, 0.12, 0.014, 0, -0.42, 0.29); kit.box(g, '#b98a58', 0.085, 0.07, 0.02, 0, -0.33, 0.27)
    }), men.length); body.mesh.castShadow = true
    const inside = (x: number, y: number) => { let d = 9; for (const s of at.strokes) for (let k = 0; k <= 24; k++) { const p = s.at(k / 24); d = Math.min(d, Math.hypot(p.x - x, p.y - y)) } return d }
    const lumps = men.flatMap((m, n) => m.strokes.flatMap((s, si) => Array.from({ length: Math.max(1, Math.round(s.long / 0.085)) }, (_, k) => { const u = (k + 0.5) / Math.max(1, Math.round(s.long / 0.085)), p = s.at(u), w = s.way(u), q = k % 2 ? 1 : -1, o = 0.14 + 0.03 * dice(k, n); return { x: p.x - w.y * o * q, y: p.y + w.x * o * q, from: p, d: m.line.starts[si] + u * s.long, m, big: 0.6 + 0.6 * dice(k, n + 9), n } }))).filter((l) => inside(l.x, l.y) > 0.115)
    const clods = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.05, 0, 0, 0, 0.032)), lumps.length), EARTH = new T.Color('#7d5a40'), GRASS = new T.Color('#79a84c'), hue = new T.Color()

    // ---------- the man with the plan, and the gate ----------
    const boss = person(kit, root, '#23335c', { trousers: '#efe7d2', hat: '#23232b', tall: true, hair: '#c9c2b6' }, 0.8), plan = kit.live(boss.g, 0, 0.27, 0.17); kit.box(plan, '#fbf3dc', 0.26, 0.19, 0.008, 0, -0.09, 0); kit.box(plan, '#2b86b4', 0.2, 0.014, 0.014, 0, -0.06, 0); kit.ring(plan, '#2b86b4', 0.034, 0.007, 0.06, -0.02, 0).scale.z = 1.6; boss.arms.forEach((a, i) => a.rotation.set(-1.3, 0, i ? -0.25 : 0.25))
    const lock = kit.live(root), sluice = at.put(shore.x + 0.02, shore.y + 0.3, 0.03), gate = [-1, 1].map((q) => { const o = kit.live(lock, 0, 0, q * 0.085); kit.box(o, '#37343b', 0.018, 0.15, 0.085, 0, 0, -q * 0.0425); kit.box(o, '#ffffff', 0.024, 0.016, 0.17, 0, 0.15, q * 0.01); return o }); lock.position.copy(sluice); lock.rotation.y = at.rad + Math.PI / 2; for (const q of [-1, 1]) kit.box(lock, '#b8ad97', 0.24, 0.1, 0.05, 0, -0.03, q * 0.115);
    const keeper = person(kit, root, '#f2ead8', { trousers: '#2f4f86', hair: '#6d4630', hat: '#26304a' }, 0.6)
    // ---------- the two of them ----------
    const boat = cruiser(kit, root), he = person(kit, boat, '#2f5f8a', { hair: '#6d4630', hat: '#f7f5ee', trousers: '#e9dfc8' }, 0.42), she = person(kit, boat, '#e2503c', { hair: '#e2c069', trousers: '#f4efe3' }, 0.42); he.g.position.set(-0.11, 0.068, 0); she.g.position.set(0.125, 0.068, 0)
    const cloud = kit.live(root); for (const [x, y, r] of [[-0.08, 0, 0.06], [0, 0.03, 0.08], [0.09, 0, 0.06], [0.02, -0.02, 0.06]]) kit.ball(cloud, '#4d4a5c', r, x, y, 0, r * 0.8); const bolt = kit.live(cloud); kit.cut(bolt, kit.lit('#ffd84a'), [[0.02, -0.03], [-0.03, -0.11], [0.0, -0.11], [-0.02, -0.18], [0.05, -0.09], [0.015, -0.09], [0.045, -0.03]], 0.012); cloud.rotation.y = at.rad
    const loop = pen(letters(at.strokes, 11), 0.02), p = V(), w = V(), e = new T.Euler(), q = new T.Quaternion(), a = V()
    /** How many letters the boat has come: along the ditch first, and then round the D for ever. */
    const way = (t: number) => (t < TURN ? lerp(-1, ditch.long, part(t, SAIL, TURN)) : ditch.long + (t - TURN) * 1.75), spot = (d: number, out: T.Vector3) => { if (d < ditch.long) { const v = ditch.at(Math.max(0, d) / ditch.long); return out.set(v.x, v.y + Math.min(0, d), 0) } return loop.at((d - ditch.long) % loop.long, out) }

    let calm = false; const dee = at.put(dx + 0.34, 0), mid = at.on(0, 1.15).toArray(), gateAt = sluice.toArray(), MARCH = '55:.5 60:1 60:.5 64:.5 62:.5 60:.5 67:1 64:.5 60:.5 62:1 59:.5 55:.5 60:1.5 55:.5 60:1 60:.5 64:.5 67:.5 69:.5 67:1 65:.5 62:.5 64:.5 62:.5 60:1.5'
    return {
      seconds: END,
      cues: [
        [0.7, () => sound.glide(1900, 2300, { dur: 0.22, vol: 0.06 })], [1.05, () => sound.glide(1900, 2500, { dur: 0.5, vol: 0.07 })],
        ...beat(GO + 0.3, 0.52, 14, (i) => { sound.hiss({ from: 900, to: 300, dur: 0.13, vol: 0.15 }); sound.note(i % 2 ? 40 : 43, { voice: 'wood', dur: 0.08, vol: 0.16 }) }), [GO + 0.3, () => sound.tune(MARCH, { bpm: 231, voice: 'brass', vol: 0.05 })],
        [DUG, () => sound.glide(1900, 2500, { dur: 0.4, vol: 0.06 })], [OPEN - 0.45, () => sound.glide(180, 120, { dur: 0.5, vol: 0.09, type: 'triangle' })], [OPEN, () => { sound.hiss({ from: 300, to: 1700, dur: 2.6, vol: 0.2 }); sparks.burst(sluice.clone().setY(sluice.y + 0.1), { n: 40, colors: ['#bfe6f0', '#ffffff'], up: 1.4, speed: 0.9, size: 0.035 }) }],
        ...TAP.map((_, i): Cue => [when(sides[i]) + 0.1, () => sound.note([60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84][i], { voice: 'glass', dur: 0.5, vol: 0.07 })]), [SAIL + 0.3, () => sound.tune('67:.4 67:.8', { bpm: 200, voice: 'brass', vol: 0.06 })],
        // Second time round.
        ...beat(TURN + 1.2, 0.3, 10, (i) => sound.glide(i % 2 ? 520 : 250, i % 2 ? 390 : 180, { dur: 0.17, vol: 0.055, type: 'triangle' })), [16.9, () => sound.tune('60:.5 59:.5 58:.5 57:1.5', { bpm: 190, voice: 'brass', vol: 0.06 })], chord(sound, 17.4, [48, 55, 60, 64, 67], { dur: 1.3 }),
      ],
      shots: [
        { at: 0, turn: at.turn - 16, pitch: 24, near: 0.088, target: [PIER.x + 0.45, PIER.y + 0.25, PIER.z] }, { at: 1.6, turn: at.turn - 12, pitch: 26, near: 0.1, target: [PIER.x + 0.5, PIER.y + 0.25, PIER.z - 0.1] }, { at: 4.4, turn: at.turn - 4, pitch: 38, near: 0.24, target: at.on(-3, 0.6, 0.1).toArray() }, { at: 7.6, turn: at.turn, pitch: 47, near: 0.37, target: mid }, { at: DUG - 0.1, turn: at.turn, pitch: 47, near: 0.37, target: mid },
        { at: OPEN - 0.1, turn: at.turn - 10, pitch: 32, near: 0.13, target: gateAt }, { at: SAIL + 0.3, turn: at.turn - 6, pitch: 36, near: 0.2, target: at.on(-5.2, 2.2, 0.1).toArray() }, { at: TURN - 0.5, turn: at.turn - 2, pitch: 38, near: 0.22, target: dee.clone().add(V(-1.4, 0.05, 0.4)).toArray() }, { at: 15.7, turn: at.turn + 4, pitch: 36, near: 0.125, target: dee.clone().add(V(0, 0.1, 0.1)).toArray() }, { at: 16.6, turn: at.turn + 4, pitch: 36, near: 0.125, target: dee.clone().add(V(0, 0.1, 0.1)).toArray() }, { at: 17.8, turn: at.turn, pitch: 47, near: 0.355, target: mid }, { at: END, turn: at.turn, pitch: 47, near: 0.36, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#6fb2e6', '#fdeec4'], sun: '#fff0c8', much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.4, END - 0.3, END); if (!calm) calm = quiet(stage, (x, z) => near(x, z).far < 0.5 || Math.hypot(x - CAMP.x, z - CAMP.z) < 1.4)
        const k = part(t, GO, DUG), rest = ramp(t, DUG, DUG + 0.6)
        men.forEach(({ line, i, j }, n) => {
          const own = part(t, start(i, j), stop(i, j)), d = own * line.long, swing = (t * 1.92 + n * 0.13) % 1, busy = k > 0 && own < 1 ? 1 : 0
          line.at(d, p); line.way(d, 0.12, w)
          const come = ramp(t, GO - 1.3 + 0.02 * (n % 8), GO - 0.1), running = come > 0 && come < 1 ? 1 : 0
          // When it is done they stand beside it, and look at what they did.
          const x = p.x, y = p.y, side = j ? 1 : -1; at.put(lerp(x, sides[i] + (j ? 0.5 : 0.1), rest), lerp(y, LOW - 0.24 - 0.06 * (n % 3), rest), 0, a); if (come < 1) { p.copy(a); a.set(CAMP.x + ((n % 8) - 3.5) * 0.24, 0, CAMP.z + (Math.floor(n / 8) - 1) * 0.26).lerp(p, come); a.y = at.floor(a.x, a.z) + 0.05 * running * Math.abs(Math.sin(t * 13 + n)) } a.y += 0.035 + 0.014 * busy * Math.abs(Math.sin(swing * Math.PI)) + 0.1 * hop((t * 1.9 + n * 0.23) % 1, 0, 1) * hold(t, OPEN + 0.4, OPEN + 0.8, 15, 15.6)
          const ahead = come < 1 ? at.rad + Math.PI + 0.25 * (sides[i] / at.wide) : at.face(w.x, w.y), to = busy || rest < 0.01 ? ahead : lerp(ahead, at.rad + Math.PI + 0.1 * side + 0.35 * Math.sin(t * 3.3) * ramp(t, 15.5, 16), rest), size = 0.6 * S
          body.put(n, a, q.setFromEuler(e.set(0.28 * busy * Math.sin(swing * Math.PI), to, 0, 'YXZ')), size)
          a.y += 0.325 * size; const lift = busy ? -0.9 * hop(swing, 0.35, 1) : 0; tool.put(n, a, q.setFromEuler(e.set(lift - 1.5 * rest * hold(t, OPEN + 0.4, OPEN + 0.8, 15, 15.6) + 0.1, to + busy * 0.9 * hop(swing, 0.5, 1) * side, 0, 'YXZ')), size)
        }); body.send(); tool.send()
        lumps.forEach(({ x, y, from, d, m, big, n }, i) => { const own = part(t, start(m.i, m.j), stop(m.i, m.j)), late = (own * m.line.long - d) / m.line.long * (DUG - GO), f = part(late, 0, 0.35); at.put(lerp(from.x, x, f), lerp(from.y, y, f), 0, a); a.y += 0.05 + 0.3 * hop(f, 0, 1); clods.put(i, a, q.identity(), late > 0 ? big : 0); const g = ramp(t, when(sides[m.i]) + 0.4 + 0.5 * dice(i, n), when(sides[m.i]) + 1.2 + 0.5 * dice(i, n)); clods.tint(i, hue.copy(EARTH).lerp(GRASS, g)) }); clods.send()
        const open = ramp(t, OPEN - 0.45, OPEN + 0.15); gate.forEach((o, i) => (o.rotation.y = (i ? 1 : -1) * 1.45 * open)); at.put(shore.x + 0.28, shore.y + 0.25, 0, p); keeper.g.position.copy(p); keeper.g.rotation.y = at.rad - Math.PI / 2; keeper.arms.forEach((o) => (o.rotation.x = -1.4 + 0.4 * Math.sin(t * 9) * hold(t, OPEN - 0.5, OPEN - 0.4, OPEN, OPEN + 0.2)))
        // He walks along with the plan, and in the end he turns it round.
        const walk = part(t, 3.2, 12.6), still = ramp(t, 12.5, 12.9), flip = ramp(t, 16, 16.5), v = ditch.at(walk), u = ditch.way(walk), end = ramp(walk, 0.93, 1); at.put(lerp(v.x + u.y * 0.36, dx + 0.95, end), lerp(v.y - u.x * 0.36 + (walk ? 0 : 0.35), LOW - 0.02, end), 0, p); if (walk < 0.04) p.lerp(PIER, 1 - walk / 0.04); boss.g.position.copy(p); boss.g.position.y += 0.025 * Math.abs(Math.sin(t * 9)) * (walk > 0 && walk < 1 ? 1 : 0); boss.g.rotation.y = lerp(lerp(at.rad + 0.5, at.face(u.x, u.y), hold(t, 3, 3.4, 12.6, 12.7)), at.rad - 0.6, still); plan.rotation.z = Math.PI * flip; boss.arms[1].rotation.x = -1.3 - 1.4 * hold(t, 0.5, 0.7, 1.5, 1.8); boss.g.rotation.z = 0.12 * hold(t, 16.6, 16.9, 18, 18.4)
        const d = way(t), row = hold(t, TURN + 1, TURN + 1.3, 18.3, 18.6); spot(d - 0.14, p); spot(d + 0.14, w); boat.visible = t > SAIL - 0.3; const size = pop(part(t, SAIL - 0.3, SAIL)); at.put((p.x + w.x) / 2, (p.y + w.y) / 2, 0.02, a); boat.position.copy(a); boat.position.y += 0.004 * Math.sin(t * 5); boat.rotation.y = at.along(w.x - p.x, w.y - p.y); boat.scale.setScalar(Math.max(0.01, 1.15 * size))
        he.g.rotation.y = Math.PI / 2 + 0.25 * Math.sin(t * 6) * row; she.g.rotation.y = lerp(Math.PI / 2, -Math.PI / 2, row); [...he.arms, ...she.arms].forEach((o, i) => { const mine = (Math.sin(t * 5) > 0) === i < 2; o.rotation.set(-0.3 - row * (mine ? 1.7 + 0.6 * Math.sin(t * 15 + i) : 0.3), 0, (i % 2 ? 1 : -1) * row * (mine ? 0.5 : 0)) })
        cloud.position.copy(a); cloud.position.y += 0.5; show(cloud, row * (1.1 + 0.1 * Math.sin(t * 9))); bolt.visible = Math.sin(t * 7) > 0.3
      },
    }
  },
})

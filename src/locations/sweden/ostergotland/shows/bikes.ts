import * as T from 'three'
import { hold, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale } from '@/engine/party'
import { band, beat, chord, crowd, mould, pace, pen } from '@/engine/stagecraft'
import type { Kit } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import { show } from '../../shared'
import { ground } from '../ground'
import { V, etch, glsl, letters, moment, over, person, piece, quiet, reach, repaint, site, trace } from '../stage'

export const title = 'Once round the lake, by night'
const BLACK = '#23252d'
/** A racing bicycle that points along +x, .46 long, and its rider without legs. */
function bicycle(kit: Kit, g: T.Object3D, frame: string) {
  for (const x of [-0.15, 0.15]) { kit.ring(g, BLACK, 0.085, 0.009, x, 0.092, 0); kit.ring(g, '#aeb4ba', 0.012, 0.007, x, 0.092, 0); for (let i = 0; i < 4; i++) { const a = i * 0.785; kit.rod(g, '#aeb4ba', [x - Math.cos(a) * 0.08, 0.092 - Math.sin(a) * 0.08, 0], [x + Math.cos(a) * 0.08, 0.092 + Math.sin(a) * 0.08, 0], 0.0025) } }
  const rod = (a: [number, number], b: [number, number]) => kit.rod(g, frame, [...a, 0], [...b, 0], 0.01); rod([-0.15, 0.092], [-0.01, 0.092]); rod([-0.15, 0.092], [-0.055, 0.225]); rod([-0.01, 0.092], [-0.065, 0.25]); rod([-0.055, 0.215], [0.105, 0.225]); rod([-0.01, 0.092], [0.108, 0.205]); rod([0.15, 0.092], [0.1, 0.25]); kit.box(g, BLACK, 0.09, 0.016, 0.035, -0.07, 0.25, 0); kit.rod(g, BLACK, [0.115, 0.255, -0.06], [0.115, 0.255, 0.06], 0.009); kit.disk(g, BLACK, 0.028, 0.008, -0.01, 0.092, 0.012, 0.028, 12).rotation.x = Math.PI / 2
}
const HIP = V(-0.065, 0.285, 0)
function rider(kit: Kit, g: T.Object3D, shirt: string) {
  kit.rod(g, shirt, [-0.065, 0.3, 0], [0.055, 0.42, 0], 0.052); kit.ball(g, shirt, 0.054, 0.055, 0.415, 0); kit.ball(g, BLACK, 0.056, -0.066, 0.295, 0); kit.ball(g, '#f0c09a', 0.05, 0.11, 0.485, 0); kit.ball(g, '#ffffff', 0.057, 0.1, 0.505, 0, 0.042, 0.05); for (const s of [-1, 1]) { kit.rod(g, shirt, [0.05, 0.4, s * 0.05], [0.115, 0.265, s * 0.05], 0.017); kit.ball(g, '#f0c09a', 0.018, 0.117, 0.265, s * 0.05) }
}

export default defineFinale({
  text: 'Vätternrundan is a bicycle ride round the whole of Lake Vättern, 315 kilometres, from Motala to Motala. The first riders set off on Friday evening, a new group follows every two minutes, until about six in the morning. In 1966, 334 people got all the way round.',
  source: 'https://sv.wikipedia.org/wiki/V%C3%A4tternrundan',

  // They leave Motala by night and ride down the real road along Vättern, past Vadstena. The first ones are shown on, round the lake. Then the man who shows the way nods off, and his arm with him, and everybody else follows the light in front of them into the forest. In the morning somebody finds them there, and one of them cannot stop.
  show(stage) {
    const { kit, root, sound } = stage, land = ground(), level = over()
    const GO = 1.5, NEXT = 2.5, NOD = 4.75, TURN = 6, WRITE = 7.3, HOME = 12.9, LIFT = 14.2, CARRY = 15.1, AWAY = 16.6, END = 19.3, at = site(stage, { at: [-1.4, 5.95], wide: 11.8, yaw: 5, level }), S = at.size, K = 0.62

    // ---------- the way: Motala, the road along the lake, and Ödeshög, where one has to know ----------
    const close = (w: { pts: { x: number; z: number }[] }, x: number, z: number) => w.pts.reduce((a, p, i) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(w.pts[a].x - x, w.pts[a].z - z) ? i : a), 0), r50 = land.way('r50'), e4 = land.way('e4'), from = close(r50, -8.8, -10.6), join = close(e4, r50.pts[0].x, r50.pts[0].z), fork = close(e4, -10.6, 3.3)
    const flat = (pts: { x: number; z: number }[]) => new T.CatmullRomCurve3(pts.map((p) => V(p.x, 0, p.z)), false, 'centripetal'), toFork = flat([...r50.pts.slice(0, from + 1).reverse(), ...e4.pts.slice(join + 2, fork + 1)].filter((_, i, all) => i % 3 === 0 || i === all.length - 1)), onward = flat(e4.pts.slice(fork).filter((_, i, all) => i % 3 === 0 || i === all.length - 1)), L = toFork.getLength(), M = onward.getLength(), J = toFork.getPointAt(1), /** Where the line is, in units: behind it they wait their turn. */ LINE = Array.from({ length: 200 }, (_, i) => (i / 199) * L).reduce((a, d) => { const f = (d: number) => { const p = toFork.getPointAt(d / L); return Math.hypot(p.x + 9.05, p.z + 4.2) }; return f(d) < f(a) ? d : a })
    const road = (c: T.Curve<T.Vector3>): Stroke => ({ letter: 0, long: c.getLength(), at: (k) => { const p = c.getPointAt(Math.min(1, Math.max(0, k))); return new T.Vector2(p.x, p.z) }, way: (k) => { const p = c.getTangentAt(Math.min(1, Math.max(0, k))); return new T.Vector2(p.x, p.z) } })
    const red = kit.lit('#ff4a2c') as T.Material; red.side = T.DoubleSide; const strip = band(root, [piece(road(toFork), LINE / L, 1), road(onward)], [LINE, L], red, { half: 0.024, step: 0.08, put: (x, y) => V(x, level(x, y) + 0.03, y) })

    // ---------- four groups of three, and three letters for each ----------
    const OUT = 1.7, teams = [0, 1, 2, 3].map((i) => {
      const strokes = letters(at.strokes, i * 3, i * 3 + 2), line = pen(strokes, 0.02), far = line.long + OUT, run = (t: number) => pace(t, WRITE + 0.2 * i, HOME - 0.2 * ((i * 3) % 4), 0.06), when = moment(run, WRITE, HOME), a = line.at(0), A = at.put(a.x, a.y), over = at.put(a.x - 0.75, a.y + 1.25)
      const cut = i ? flat([J, V(-8.6, 0, 4.35), V(-7.3, 0, 4.75), V(lerp(-7.3, over.x, 0.55), 0, 4.75), over, at.put(a.x - 0.55, a.y + 0.35), A]) : flat([J, V(-8.6, 0, 4.35), V(-7.5, 0, 4.9), at.put(a.x - 0.36, a.y + 0.5), A])
      return { i, line, far, run, cut, C: cut.getLength(), dots: trace(strokes, (x, y) => at.put(x, y), (k, u) => [when((line.starts[k] + u * strokes[k].long + 0.12) / far)]) }
    })
    const dots = teams.flatMap((o) => o.dots), ink = etch('name', dots, 0.5, 56), near = reach(dots), tracks = teams.flatMap((o) => o.cut.getSpacedPoints(40)), day = { value: 0 }
    const LAWN = at.on(at.wide / 2 - 0.75, 1.12), clock = repaint(stage, 'bikes', {
      uniforms: { ...ink.uniforms, day }, head: `${ink.head}uniform float day;`,
      color: `vec3 q=ink_name(w),hot=${glsl('#ff3d1f')};float d=step(q.y,now)*there,f=1.-smoothstep(.075,.09,q.x);c=mix(c,${glsl('#2c2f3c')},d*(1.-smoothstep(.12,.135,q.x)));c=mix(c,hot,d*f);glow=hot*d*mix(1.,.45,day)*(.95*f+(1.-day)*.34*exp(-q.x*7.)*(1.-smoothstep(.3,.48,q.x)));`,
      aside: (x, z) => (near(x, z).far < 0.5 || Math.hypot(x - LAWN.x, z - LAWN.z) < 1.15 || (Math.abs(x - LAWN.x) < 0.9 && z > LAWN.z && z < LAWN.z + 2) || tracks.some((p) => Math.hypot(p.x - x, p.z - z) < 0.27) || Math.hypot(x - J.x, z - J.z) < 0.75 || (Math.abs(x - J.x) < 0.7 && z > J.z && z < J.z + 1.6) ? 0 : -1),
    })

    // ---------- the riders: twelve who get lost, and six who do not ----------
    const SHIRTS = ['#f2c230', '#2f7fd0', '#e8563c', '#3fae6a'], N = 18, packs = SHIRTS.map((c) => crowd(root, mould((g) => { bicycle(kit, g, '#f4f4f0'); rider(kit, g, c) }), 5)), legs = crowd(root, mould((g) => { kit.rod(g, BLACK, [0, 0, 0], [0.012, -0.1, 0], 0.026); kit.rod(g, '#f0c09a', [0.012, -0.1, 0], [-0.005, -0.185, 0], 0.017); kit.box(g, '#ffffff', 0.05, 0.018, 0.026, 0.008, -0.2, 0) }), N * 2)
    const beams = crowd(root, new T.CircleGeometry(0.95, 12, -0.27, 0.54).rotateX(-Math.PI / 2).translate(0.14, 0.03, 0), N, new T.MeshBasicMaterial({ color: '#fff2c4', transparent: true, opacity: 0.34, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })), lamps = crowd(root, mould((g) => { kit.ball(g, '#fff8dc', 0.024, 0.135, 0.265, 0); kit.ball(g, '#ff3a24', 0.03, -0.135, 0.245, 0) }), N, new T.MeshBasicMaterial({ vertexColors: true }))

    // ---------- the start in Motala, and the man at the fork ----------
    const first = toFork.getPointAt(LINE / L), beside = toFork.getTangentAt(LINE / L), post = person(kit, root, '#f2c230', { trousers: '#2f3a4a', hat: '#2f7fd0', hair: '#c9a25a' }, 0.5), flag = kit.live(post.arms[1], 0.02, -0.19, 0); kit.rod(flag, '#8a6a4c', [0, 0, 0], [0, -0.3, 0], 0.01); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) kit.box(flag, (i + j) % 2 ? '#ffffff' : BLACK, 0.05, 0.05, 0.008, 0.03 + i * 0.05, -0.3 + j * 0.05, 0)
    post.g.position.set(first.x + beside.z * 0.34, 0, first.z - beside.x * 0.34); post.g.position.y = level(post.g.position.x, post.g.position.z)
    const guide = person(kit, root, '#f2c230', { trousers: '#2f3a4a', hat: '#f2c230', hair: '#6d4630' }, 0.62), wand = kit.live(guide.arms[1], 0.02, -0.19, 0); kit.rod(wand, kit.lit('#ff6a3c'), [0, 0, 0], [0, -0.26, 0], 0.022); const stool = kit.live(root); kit.disk(stool, '#8a6a4c', 0.075, 0.025, 0, 0.1, 0); for (const a of [0.5, 2.6, 4.7]) kit.rod(stool, '#6b4f38', [Math.cos(a) * 0.05, 0.1, Math.sin(a) * 0.05], [Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07], 0.01)
    const G = V(J.x + 0.3, 0, J.z + 0.42); G.y = level(G.x, G.z); stool.position.copy(G); guide.g.position.copy(G).setY(G.y + 0.02); const zs = [0, 1, 2].map((i) => { const z = kit.live(root); for (const [x, y, w, h, a] of [[0, 0.09, 0.09, 0.018, 0], [0, 0, 0.09, 0.018, 0], [0, 0.045, 0.115, 0.018, 0.82]]) { const b = kit.box(z, kit.lit('#ffffff'), w, h, 0.012, x, y, 0); b.rotation.z = a } return { z, i } })
    for (const p of [V(first.x - beside.z * 0.4, 0, first.z + beside.x * 0.4), V(G.x + 0.28, 0, G.z + 0.02)]) { const o = kit.live(root); o.position.copy(p).setY(level(p.x, p.z)); kit.rod(o, '#3a3f4c', [0, 0, 0], [0, 0.5, 0], 0.012); kit.ball(o, kit.lit('#ffe2a0'), 0.042, 0, 0.52, 0); kit.halo(o, '#ffc766', 1.5, 0, 0.5, 0, { always: true, strength: 0.6 }) }
    const fans = Array.from({ length: 7 }, (_, i) => { const d = person(kit, root, ['#e8563c', '#2f7fd0', '#f2ead8', '#3fae6a', '#8a5fa8', '#e2a93a'][i % 6], { hair: ['#e2c069', '#6d4630', '#23232b', '#d9d6cf'][i % 4], skin: i % 5 === 2 ? '#a8703f' : '#f0c09a', skirt: i % 3 === 1 ? '#4a5a7a' : undefined }, 0.42 + 0.05 * (i % 3)), u = (LINE - 0.5 + i * 0.22) / L, p = toFork.getPointAt(u), w = toFork.getTangentAt(u); d.g.position.set(p.x - w.z * -0.3, 0, p.z - w.x * 0.3); if (i > 1 && i < 4) d.g.position.set(p.x - w.z * 0.34, 0, p.z + w.x * 0.34); d.g.position.y = level(d.g.position.x, d.g.position.z); d.g.rotation.y = Math.atan2(p.x - d.g.position.x, p.z - d.g.position.z); return { ...d, y: d.g.position.y } })

    // ---------- the one who cannot stop ----------
    const bike = kit.live(root), hero = kit.live(root), torso = kit.group(hero), knees = [-1, 1].map((s) => { const l = kit.live(hero, HIP.x, HIP.y, s * 0.036); kit.rod(l, BLACK, [0, 0, 0], [0.012, -0.1, 0], 0.026); kit.rod(l, '#f0c09a', [0.012, -0.1, 0], [-0.005, -0.185, 0], 0.017); kit.box(l, '#ffffff', 0.05, 0.018, 0.026, 0.008, -0.21, 0); return l }); bicycle(kit, bike, '#f4f4f0'); rider(kit, torso, SHIRTS[3]); for (const s of [-1, 1]) { kit.ball(torso, '#241d2b', 0.007, 0.155, 0.492, s * 0.018) }
    const medal = kit.live(hero, 0.1, 0.38, 0); kit.disk(medal, '#f2c230', 0.034, 0.012, 0.03, -0.06, 0, 0.034, 14).rotation.z = Math.PI / 2; for (const s of [-1, 1]) kit.rod(medal, '#2f7fd0', [0.0, 0.04, s * 0.03], [0.032, -0.03, 0], 0.007)
    const helpers = ['#f2c230', '#f2c230'].map((c, i) => person(kit, root, c, { trousers: '#2f3a4a', hair: i ? '#6d4630' : '#e2c069', hat: i ? undefined : '#2f7fd0' }, 0.5))

    /** Where somebody is who has come `s` letters, also after the last line: they roll out to the front, off the letters. */
    const ride = (line: (typeof teams)[number]['line'], s: number, o: T.Vector3, i = 3) => { const c = Math.min(line.long, Math.max(0, s)), v = line.way(c, 0.12), over = s - c; line.at(c, o); o.x += (v.x - (over > 0 ? [1, 0, 1.9, 0][i] : 0)) * over; o.y = lerp(o.y + v.y * Math.min(over, 0.3), -0.76, ramp(over, 0, 0.9)); return o }
    /** The whole way of a group, in units from Motala. */
    const place = (o: (typeof teams)[number], s: number, out: T.Vector3) => { if (s < L) return toFork.getPointAt(Math.max(0, s) / L, out); if (s < L + o.C) return o.cut.getPointAt((s - L) / o.C, out); ride(o.line, (s - L - o.C) / S, out, o.i); return at.put(out.x, out.y, 0, out) }
    const gone = (o: (typeof teams)[number], t: number) => { const a = NEXT + 0.26 * o.i, b = TURN + 0.26 * o.i; return t < b ? lerp(LINE - 1.65 - 0.95 * o.i, L, part(t, a, b) ** 1.2) : t < WRITE + 0.2 * o.i ? L + o.C * part(t, b, WRITE + 0.2 * o.i) : L + o.C + o.run(t) * o.far * S }
    let calm = false; const p = V(), w = V(), e = new T.Euler(), q = new T.Quaternion(), a = V(), r = new T.Quaternion(), h = V(), mid = at.on(-0.3, -1.1).toArray(), FINISH = V(at.wide / 2 / S - 0.65, -0.95), done = at.put(FINISH.x, FINISH.y), spin = (d: number) => d * 7.2, tail = teams[3].line, z0 = ride(tail, tail.long + OUT, V())
    const put = (n: number, pack: number, no: number, k: number, x: number, z: number, dx: number, dz: number, far: number, lean: number, size: number, beam: number) => {
      a.set(x, level(x, z) + 0.012, z); q.setFromEuler(e.set(lean, Math.atan2(-dz, dx), 0, 'YXZ')); packs[pack].put(no, a, q, size); lamps.put(n, a, q, size); beams.put(n, a, q, size * beam); const turn = spin(far)
      for (const [j, side] of [[0, -1], [1, 1]] as const) { h.set(HIP.x, HIP.y, side * 0.036).multiplyScalar(K).applyQuaternion(q).add(a); r.setFromEuler(e.set(0, 0, 0.38 + 0.5 * Math.sin(turn + k + j * Math.PI))); legs.put(n * 2 + j, h, r.premultiply(q), size) }
    }
    const RIDE = '62:.5 69:.5 66:.5 69:.5 62:.5 69:.5 66:.5 69:.5 64:.5 71:.5 67:.5 71:.5 64:.5 71:.5 67:.5 71:.5 66:.5 73:.5 69:.5 73:.5 66:.5 74:.5 69:.5 74:.5 67:.5 74:.5 71:.5 74:.5 69:.5 76:.5 73:.5 76:.5 74:1'
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.4, 3, () => sound.note(69, { voice: 'bell', dur: 0.2, vol: 0.1 })), [GO, () => { sound.note(81, { voice: 'bell', dur: 0.8, vol: 0.14 }); sound.tune('62:.5 69:.5 66:.5 69:.5 62:.5 69:.5 66:.5 69:.5 64:.5 71:.5 67:.5 71:.5', { bpm: 113, voice: 'glass', vol: 0.06 }) }], ...beat(GO + 0.3, 0.09, 122, (i) => sound.note(98 + (i % 3), { voice: 'wood', dur: 0.015, vol: 0.022 })), ...beat(GO, 1.06, 3, (i) => [[38, 50], [38, 50], [40, 52]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: 1, vol: 0.04 }))),
        // He yawns, and the tune loses its way as well.
        [NOD - 0.35, () => sound.glide(420, 200, { dur: 0.7, vol: 0.07, type: 'triangle' })], [NOD + 0.6, () => sound.glide(90, 130, { dur: 0.35, vol: 0.06, type: 'sawtooth' })], [TURN - 0.1, () => sound.note(63, { voice: 'glass', dur: 0.7, vol: 0.08 })], [WRITE - 0.1, () => sound.tune(RIDE, { bpm: 170, voice: 'glass', vol: 0.06 })], ...beat(WRITE - 0.1, 0.706, 8, (i) => [[38, 50], [38, 50], [40, 52], [40, 52], [42, 54], [42, 54], [43, 55], [45, 57]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.7, vol: 0.04 }))),
        [HOME - 1, () => sound.tune('88:.25 91:.25 88:.5 r:1 88:.25 91:.25 93:.5', { bpm: 170, voice: 'glass', vol: 0.05 })],
        [HOME + 0.2, () => sound.tune('74:.5 78:.5 81:1.5', { bpm: 200, voice: 'brass', vol: 0.07 })],
        [LIFT, () => sound.glide(260, 520, { dur: 0.5, vol: 0.08, type: 'triangle' })], ...beat(LIFT + 0.3, 0.2, 15, (i) => sound.note([74, 78, 81, 78][i % 4], { voice: 'wood', dur: 0.05, vol: 0.12 })), [CARRY + 0.15, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.note(93, { voice: 'bell', dur: 0.5, vol: 0.08 }) }], [AWAY + 0.4, () => sound.tune('69:.5 74:.5 78:.5 81:2', { bpm: 200, voice: 'brass', vol: 0.08 })], chord(sound, AWAY + 1.15, [50, 57, 62, 66, 69], { dur: 1.5 }),
      ],
      shots: [
        { at: 0, turn: -16, pitch: 24, near: 0.088, target: [first.x + 0.15, 0.6, first.z + 0.1] }, { at: GO + 0.1, turn: -12, pitch: 26, near: 0.092, target: [first.x + 0.1, 0.6, first.z + 0.3] }, { at: 3.4, turn: -6, pitch: 38, near: 0.24, target: [-9.6, 0.4, 0.4] }, { at: NOD - 0.3, turn: 2, pitch: 27, near: 0.1, target: [G.x, G.y + 0.2, G.z - 0.2] }, { at: TURN + 0.1, turn: 4, pitch: 29, near: 0.105, target: [G.x + 0.15, G.y + 0.2, G.z - 0.2] }, { at: WRITE + 0.7, turn: 0, pitch: 42, near: 0.3, target: [-5.2, 0.4, 4.7] }, { at: 9.8, turn: 0, pitch: 47, near: 0.4, target: mid }, { at: HOME + 0.1, turn: 0, pitch: 48, near: 0.395, target: mid },
        { at: LIFT - 0.2, turn: 4, pitch: 26, near: 0.085, target: [done.x - 0.1, done.y + 0.22, done.z] }, { at: CARRY + 0.5, turn: 2, pitch: 26, near: 0.088, target: [done.x - 0.15, done.y + 0.24, done.z] }, { at: AWAY - 0.1, turn: 0, pitch: 29, near: 0.12, target: [done.x - 0.8, done.y + 0.2, done.z] }, { at: AWAY + 1.3, turn: 0, pitch: 47, near: 0.385, target: mid }, { at: END, turn: 0, pitch: 47, near: 0.395, target: mid },
      ],
      light: (t) => { const dawn = ramp(t, HOME - 1.4, LIFT); day.value = dawn; return { night: lerp(0.86, 0.12, dawn) * hold(t, 0, 0.4, END - 0.5, END), sky: dawn > 0.5 ? ['#6f86c8', '#ffc08a'] : ['#1c2a5c', '#6f6fa8'], sun: '#ffb884', much: 0.9 * hold(t, 0, 0.4, END - 0.8, END) } },
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.4, END - 0.3, END); if (!calm) calm = quiet(stage, (x, z) => near(x, z).far < 0.6 || (x > -13 && x < -7.5 && z > -6 && z < 5.5) || Math.hypot(x - LAWN.x, z - LAWN.z) < 1.2)
        const beam = 1 - day.value, lead = LINE + 0.1 + (L + M - LINE - 0.1) * part(t, GO, 6.9) ** 1.15; strip.shown(t > GO ? lead - 0.15 : -1)
        // The first six go where they should, out of the county and round the lake.
        for (let k = 0; k < 6; k++) { const s = lead - k * 0.3, on = (d: number, o: T.Vector3) => (d < L ? toFork.getPointAt(Math.max(0, d) / L, o) : onward.getPointAt(Math.min(1, (d - L) / M), o)); on(s - 0.06, w); on(s + 0.06, p); w.subVectors(p, w).normalize(); const side = k % 2 ? 0.045 : -0.045, there = 1 - ramp(s, L + M - 0.7, L + M - 0.1); put(12 + k, k % 4, 3 + (k >> 2), k, p.x - w.z * side, p.z + w.x * side, w.x, w.z, s * 1.4, 0, s > 0 ? K * there : 0, beam) }
        for (const o of teams) for (let k = 0; k < 3; k++) {
          // In a row behind each other, and at the end they roll out of the letter and stop.
          const n = o.i * 3 + k, d = gone(o, t), s = d - k * 0.33, lost = o.i === 3 && k === 0 && t > HOME - 0.5 ? 0 : 1; place(o, s - 0.07, w); place(o, s + 0.04, p); w.subVectors(p, w).setY(0).normalize(); if (s < 0.05) w.copy(toFork.getTangentAt(0))
          if (s < 0) p.addScaledVector(w, s); put(n, o.i, k, k, p.x, p.z, w.x, w.z, s * 1.4, o.run(t) < 1 && d > L ? 0.1 * Math.sin(t * 5 + n) : 0, K * lost, beam)
        }
        packs.forEach((c) => c.send()); legs.send(); lamps.send(); beams.send()
        // Off they go, every two minutes.
        post.g.rotation.y = Math.atan2(-beside.z, beside.x) + 0.2; post.arms[1].rotation.x = lerp(-2.9, -1.0, ramp(t, GO - 0.15, GO + 0.1)) - 1.6 * hold(t, NEXT - 0.6, NEXT - 0.4, NEXT - 0.15, NEXT + 0.05) + 0.05 * Math.sin(t * 6); flag.rotation.y = 0.3 * Math.sin(t * 5); fans.forEach(({ g, arms, y }, i) => { const joy = hold(t, GO - 0.2, GO, 4, 4.6); g.position.y = y + 0.05 * joy * Math.abs(Math.sin(t * 9 + i * 1.3)); arms.forEach((o, k) => (o.rotation.x = -0.4 - 1.9 * joy * (0.6 + 0.4 * Math.sin(t * 13 + i + k * 2)))) })
        // It is late, and it is every two minutes until the morning. His arm goes with him.
        const nod = ramp(t, NOD, NOD + 0.7), yawn = hold(t, NOD - 0.6, NOD - 0.4, NOD - 0.1, NOD + 0.1), on = onward.getTangentAt(0.1); guide.g.rotation.set(0.12 * nod + 0.03 * nod * Math.sin(t * 3), lerp(Math.atan2(on.x, on.z), Math.atan2(1, 0.25), nod), -0.14 * nod - 0.05 * yawn, 'YXZ'); guide.arms[1].rotation.x = -1.5 + 0.25 * Math.sin(t * 9) * (1 - nod) * (1 - yawn) + 0.12 * nod; guide.arms[0].rotation.x = -0.3 - 2 * yawn
        zs.forEach(({ z, i }) => { const k = (t * 0.75 + i / 3) % 1, big = nod >= 1 && t < HOME ? Math.sin(k * Math.PI) : 0; show(z, big * 0.9); z.position.set(G.x + 0.06 + 0.16 * k, G.y + 0.42 + 0.42 * k, G.z) })
        // Two friends take hold. The bicycle stays. The legs do not know yet.
        const roll = ramp(t, HOME - 0.55, LIFT - 0.7), up = ramp(t, LIFT, LIFT + 0.6), off = ramp(t, CARRY + 0.3, AWAY + 1.2), seen = t > HOME - 0.5; const x = lerp(z0.x, FINISH.x, roll), y = lerp(z0.y, FINISH.y, Math.sin((roll * Math.PI) / 2)), dir = at.along(1, -0.35 * (1 - roll)) + Math.PI * 1.0 * ramp(t, HOME - 0.5, LIFT - 0.8)
        at.put(x, y, 0.012, a); bike.position.copy(a); bike.visible = hero.visible = seen; bike.scale.setScalar(K * 1.12); hero.scale.setScalar(K * 1.12); bike.rotation.set(1.35 * ramp(t, CARRY - 0.1, CARRY + 0.15) + 0.06 * boingy(t, CARRY + 0.15), dir, 0, 'YXZ'); hero.position.copy(a); at.on(lerp(x * at.size, 3.9, off), lerp(-y * at.size, 1.25, ramp(off, 0, 0.35)), 0.012, w); hero.position.set(w.x, lerp(a.y, w.y, off) + 0.1 * up + 0.015 * Math.abs(Math.sin(t * 9)) * hold(t, CARRY, CARRY + 0.3, END, END + 1), w.z); hero.rotation.set(0, dir, 0.32 * up)
        knees.forEach((l, i) => { const v = t < LIFT - 0.7 ? spin(roll * 2.4 + 3) : (t - LIFT) * 11; l.rotation.z = 0.38 + 0.5 * Math.sin(v + i * Math.PI) * (t > LIFT - 0.7 && t < LIFT ? 0.25 : 1) })
        show(medal, pop(part(t, CARRY - 0.55, CARRY - 0.25)))
        helpers.forEach(({ g, arms }, i) => { const s = i ? 1 : -1, near = ramp(t, HOME + 0.2, LIFT - 0.2); at.on(lerp(x * at.size, 3.9, off) + s * lerp(0.95, 0.19, near), lerp(-y * at.size, 1.25, ramp(off, 0, 0.35)) - 0.06, 0.01, g.position); g.position.y += 0.02 * Math.abs(Math.sin(t * 9 + i)) * (hold(t, HOME + 0.2, HOME + 0.4, LIFT - 0.3, LIFT - 0.2) + hold(t, CARRY + 0.3, CARRY + 0.4, END, END + 1)); g.rotation.y = lerp(at.face(-s, 0), at.face(-1, 0), ramp(off, 0, 0.12)); arms.forEach((o, k) => (o.rotation.x = -0.4 - 1.5 * near + 0.1 * k)); g.visible = t > HOME - 0.5 })
      },
    }
  },
})
const boingy = (t: number, a: number) => (t < a ? 0 : Math.exp((a - t) * 6) * Math.sin((t - a) * 26))

import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould } from '@/engine/stagecraft'
import type { Kit } from '@/engine/kit'
import { show } from '../../shared'
import { ground } from '../ground'
import { cactus } from '../norrkoping/models'
import { V, etch, glsl, over, person, plain, quiet, reach, repaint, site, trace } from '../stage'

export const title = 'The cacti leave the greenhouse'
const GREEN = ['#2f8a4a', '#45a05a', '#2a7a48', '#5aa84c']
/** Three kinds, .24 tall or so. `big` ones have a longer trunk. */
const KINDS: ((kit: Kit, g: T.Object3D) => void)[] = [
  (kit, g) => { kit.ball(g, '#ffffff', 0.088, 0, 0.082, 0, 0.09); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; for (const [r, y] of [[0.085, 0.09], [0.066, 0.14]]) kit.ball(g, '#fff6c8', 0.013, Math.cos(a) * r, y, Math.sin(a) * r) } },
  (kit, g) => { kit.disk(g, '#ffffff', 0.046, 0.21, 0, 0, 0, 0.042, 9); kit.ball(g, '#ffffff', 0.043, 0, 0.21, 0); for (const [s, y] of [[-1, 0.09], [1, 0.13]]) { kit.rod(g, '#ffffff', [0, y, 0], [s * 0.085, y, 0], 0.025); kit.ball(g, '#ffffff', 0.025, s * 0.085, y, 0); kit.rod(g, '#ffffff', [s * 0.085, y, 0], [s * 0.085, y + 0.08, 0], 0.025); kit.ball(g, '#ffffff', 0.025, s * 0.085, y + 0.08, 0) } },
  (kit, g) => { for (const [x, y, r, t] of [[0, 0.07, 0.075, 0], [-0.055, 0.16, 0.055, 0.5], [0.06, 0.17, 0.05, -0.5]]) { const m = kit.ball(g, '#ffffff', r, x, y, 0, r * 1.15, 0.028); m.rotation.z = t } },
]

export default defineFinale({
  text: 'The cacti moved in slowly. When the park in Norrköping was laid out in 1887, the king on his pedestal got houseleeks round his feet, and flowers in the shape of the town’s coat of arms. Every year a few more prickly things were added, and in 1926 they took over.',
  source: 'https://sv.wikipedia.org/wiki/Karl_Johans_park',

  // While the gardeners of Norrköping water the picture, those who were not chosen for it leave through the back door. They hop over the river, the railway and the motorway, and where the plain lies hot and yellow in August they think they are home.
  show(stage) {
    const { kit, root, sound, sparks } = stage, C: [number, number] = [-2.45, 1.62]
    const PEEK = 0.9, OUT = 2.4, NOTICE = 4.3, SET = 11.3, POP = 14.3, END = 18.4, at = site(stage, { at: C, wide: 8.3, yaw: 5, level: over(), word: 'ÖSTER\nGÖTLAND' }), park = ground().spot('norrkoping'), door = V(park.x - 0.3, park.y + 0.02, park.z + 0.62), D = 12
    const spots = dots(at.strokes, 0.158).map((d) => ({ ...d, p: at.put(d.x, d.y) })), last = spots.reduce((a, s) => (s.letter === D && s.x - s.y > a.x - a.y ? s : a), spots.find((s) => s.letter === D)!), rest = spots.filter((s) => s !== last), hu = last.x * at.size, hv = -last.y * at.size
    // The ripe fields are a desert to a cactus, dunes and all.
    const marks = trace(at.strokes, (x, y) => at.put(x, y), () => [0]), near = reach(marks), ink = etch('name', marks, 0.5, 40), clock = repaint(stage, 'cacti', {
      uniforms: { ...ink.uniforms, fields: { value: plain() } }, head: `${ink.head}uniform sampler2D fields;`,
      color: `float far=ink_name(w).x,k=max(texture2D(fields,w.xz/40.+.5).r,1.-smoothstep(.3,.45,far)),n=ns(w.xz*1.6);vec3 sand=mix(${glsl('#eec466')},${glsl('#f7dc94')},smoothstep(.25,.75,n))*(.93+.09*smoothstep(-.4,.6,sin(w.z*21.+5.*n+3.*ns(w.xz*4.))));c=mix(c,sand,smoothstep(.42,.55,k+.2*(ns(w.xz*5.)-.5))*there);`,
      aside: (x, z) => (near(x, z).far < 0.55 || (Math.abs(x - C[0]) < 4.4 && Math.abs(z - C[1]) < 1.75) || Math.hypot(x - last.p.x, z - last.p.z - 0.4) < 1.2 ? 0 : -1),
    })
    const flights = rest.map((s, i) => { const kind = Math.floor(dice(i, 1) * 3), go = OUT + 0.7 + (i / rest.length) * 4.1 + 0.25 * dice(i, 2), long = SET - 0.5 - (OUT + 0.7) - 4.1 + 0.3 * dice(i, 3), hops = 7 + Math.floor(dice(i, 4) * 2), bend = (dice(i, 5) - 0.5) * 1.6; return { s, i, kind, go, long, hops, bend, size: 1 + 0.26 * dice(i, 6), turn: (dice(i, 7) - 0.5) * (kind ? 0.7 : 6), no: 0 } })
    const herds = KINDS.map((k, n) => { const mine = flights.filter((f) => f.kind === n); mine.forEach((f, i) => (f.no = i)); const c = crowd(root, mould((g) => k(kit, g)), mine.length); c.mesh.castShadow = true; mine.forEach((f) => c.tint(f.no, GREEN[f.i % 4])); return c })
    const blooms = crowd(root, mould((g) => { for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.ball(g, '#ffffff', 0.032, Math.cos(a) * 0.034, 0.012, Math.sin(a) * 0.034, 0.016) } kit.ball(g, '#ffe27a', 0.02, 0, 0.022, 0) }), flights.length); flights.forEach((f) => blooms.tint(f.i, ['#ff5f9e', '#ff8a3c', '#ffd23c', '#f23c5c', '#ffffff'][Math.floor(dice(f.i, 8) * 5)]))

    // ---------- the one who thought of it ----------
    const hero = kit.live(root), skin = '#3f9a55'; { kit.disk(hero, skin, 0.066, 0.24, 0, 0, 0, 0.06, 12); kit.ball(hero, skin, 0.06, 0, 0.24, 0); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3; for (const y of [0.06, 0.13, 0.2]) if (Math.sin(a) < 0.55) kit.ball(hero, '#fff6c8', 0.007, Math.cos(a) * 0.064, y, Math.sin(a) * 0.064) } for (const s of [-1, 1]) { kit.ball(hero, '#ffffff', 0.024, s * 0.027, 0.225, 0.047); kit.ball(hero, '#1d1a22', 0.011, s * 0.027, 0.225, 0.068) } }
    const arms = [-1, 1].map((s) => { const a = kit.live(hero, s * 0.055, 0.13, 0); kit.rod(a, skin, [0, 0, 0], [s * 0.06, 0, 0], 0.026); kit.ball(a, skin, 0.026, s * 0.06, 0, 0); kit.rod(a, skin, [s * 0.06, 0, 0], [s * 0.06, 0.08, 0], 0.026); kit.ball(a, skin, 0.026, s * 0.06, 0.08, 0); return a }), hat = kit.live(hero, 0, 0.29, 0); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; kit.ball(hat, '#ff5f9e', 0.036, Math.cos(a) * 0.036, 0.012, Math.sin(a) * 0.036, 0.016) } kit.ball(hat, '#ffe27a', 0.024, 0, 0.026, 0)

    // ---------- the gardeners, and somebody with a balloon ----------
    const crew = [['#3f7a4a', '#e2c069'], ['#3f7a4a', '#6d4630']].map(([c, hair]) => person(kit, root, c, { hair, trousers: '#3f5a7a', hat: '#d9c48a' }, 0.56)), can = kit.live(crew[0].arms[1], 0.02, -0.23, 0.02); kit.disk(can, '#d9742c', 0.05, 0.1, 0, -0.08, 0); kit.rod(can, '#d9742c', [0, -0.05, 0.03], [0, 0.03, 0.16], 0.012)
    for (const [i, x] of [0.04, 0.11, 0.18].entries()) cactus(kit, root, 0.07 + 0.03 * (i % 2), i).position.set(park.x + x, park.y, park.z + 0.93)
    const drops = crowd(root, mould((g) => kit.ball(g, '#8fd0ea', 0.012, 0, 0, 0, 0.02)), 14), girl = person(kit, root, '#f0c83c', { skirt: '#e0563f', hair: '#8a5a34' }, 0.5), balloon = kit.live(root), string = kit.live(root); kit.ball(balloon, '#e8303c', 0.12, 0, 0.14, 0, 0.145); kit.cone(balloon, '#e8303c', 0.022, 0.03, 0, -0.022, 0); kit.ball(balloon, '#ff9a94', 0.03, -0.045, 0.2, 0.085, 0.04, 0.012); kit.rod(string, '#ffffff', [0, 0, 0], [0, 1, 0], 0.005)
    let calm = false; const p = V(), a = V(), b = V(), e = new T.Euler(), q = new T.Quaternion(), size = V(), out = V(door.x - 0.02, door.y, door.z + 0.12), home = last.p
    /** A long way over the woods in hops. Gives back how squashed it is. */
    const leap = (from: T.Vector3, to: T.Vector3, k: number, hops: number, bend: number, high: number, o: T.Vector3) => { const u = part(k, 0, 1), h = (u * hops) % 1, x = lerp(from.x, to.x, u) + bend * Math.sin(u * Math.PI), z = lerp(from.z, to.z, u); o.set(x, u < 1 ? Math.max(at.floor(x, z), 0.1) + high * 4 * h * (1 - h) : to.y, z); return u > 0 && u < 1 ? 1 + 0.25 * Math.cos(h * TAU) * -1 : 1 }
    const mid = at.on(0.4, -0.35).toArray(), TUNE = '60:.5 67:.5 64:.5 67:.5 60:.5 67:.5 65:.5 64:.5 62:.5 69:.5 65:.5 69:.5 62:.5 71:.5 67:.5 65:.5 64:.5 72:.5 67:.5 72:.5 65:.5 74:.5 71:.5 67:.5 72:1 r:1 72:.5 71:.5 67:1'
    return {
      seconds: END,
      cues: [
        ...beat(0.2, 0.42, 5, () => sound.hiss({ from: 3200, to: 2600, dur: 0.3, vol: 0.05 })), [PEEK, () => sound.glide(220, 330, { dur: 0.35, vol: 0.05, type: 'triangle' })], [OUT - 0.45, () => sound.glide(1500, 2300, { dur: 0.15, vol: 0.05 })], [OUT - 0.2, () => sound.glide(2300, 1700, { dur: 0.2, vol: 0.05 })],
        [OUT + 0.5, () => sound.tune(TUNE, { bpm: 214, voice: 'wood', vol: 0.13 })], ...beat(OUT + 0.5, 0.28, 28, (i) => sound.note(i % 2 ? 48 : 41, { voice: 'wood', dur: 0.08, vol: 0.1 })), [NOTICE, () => { sound.glide(500, 1100, { dur: 0.25, vol: 0.08 }) }],
        ...beat(OUT + 3.2, 0.2, 27, (i) => sound.note([79, 81, 84, 86, 88][(i * 3) % 5], { voice: 'glass', dur: 0.12, vol: 0.03 })), [SET, () => sound.tune('67:.5 72:.5 76:1.5', { bpm: 200, voice: 'brass', vol: 0.07 })],
        ...beat(SET + 1.2, 0.36, 5, (i) => sound.note(76 + i, { voice: 'glass', dur: 0.2, vol: 0.05 })),
        [POP, () => { sound.hiss({ from: 5200, to: 500, dur: 0.09, vol: 0.5 }); sound.note(36, { voice: 'wood', dur: 0.12, vol: 0.4 }); sparks.burst(balloon.position.clone().add(V(0, 0.14, 0)), { n: 26, colors: ['#e8303c', '#ff7a74'], speed: 1.3, up: 0.6, size: 0.022 }) }],
        [POP + 0.12, () => sound.glide(380, 1500, { dur: 0.3, vol: 0.09 })], [POP + 0.62, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.35 })], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Cue => [POP + 0.95 + i * 0.09, () => sound.note([72, 76, 79, 84, 88, 91, 96, 100][i], { voice: 'glass', dur: 0.6, vol: 0.07 })]), chord(sound, POP + 1.6, [48, 55, 60, 64, 67, 72], { dur: 2.2 }), [POP + 2.3, () => sound.tune('76:.5 79:.5 84:1.5', { bpm: 210, voice: 'brass', vol: 0.07 })],
      ],
      shots: [
        { at: 0, turn: -14, pitch: 28, near: 0.09, target: [door.x + 0.2, door.y + 0.12, door.z + 0.3] }, { at: OUT, turn: -10, pitch: 28, near: 0.09, target: [door.x + 0.15, door.y + 0.14, door.z + 0.3] }, { at: NOTICE + 0.3, turn: -4, pitch: 40, near: 0.23, target: [door.x - 0.8, door.y + 0.2, door.z + 1.6] }, { at: 7.2, turn: 0, pitch: 46, near: 0.36, target: [0.6, 0.3, -1.4] }, { at: SET - 1, turn: 0, pitch: 47, near: 0.33, target: mid }, { at: SET + 0.4, turn: 0, pitch: 47, near: 0.32, target: mid },
        { at: SET + 1.9, turn: -4, pitch: 27, near: 0.095, target: [home.x + 0.1, home.y + 0.2, home.z + 0.1] }, { at: POP + 0.5, turn: -6, pitch: 28, near: 0.1, target: [home.x - 0.05, home.y + 0.24, home.z] }, { at: POP + 1.9, turn: 0, pitch: 54, near: 0.3, target: mid }, { at: END, turn: 0, pitch: 54, near: 0.305, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#4fa8e8', '#e6f6ff'], sun: '#ffffff', much: 0.5 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.4, END - 0.3, END); if (!calm) calm = quiet(stage, (x, z) => (Math.abs(x - C[0]) < 5 && Math.abs(z - C[1]) < 2) || Math.hypot(x - last.p.x, z - last.p.z) < 1.3)
        const all = hop(t, POP + 0.08, POP + 0.62), glad = (i: number) => hop(t, POP + 2.2 + 0.0035 * i, POP + 2.6 + 0.0035 * i)
        for (const { s, i, kind, go, long, hops, bend, size: big, turn, no } of flights) {
          const k = part(t, go, go + long), sq = leap(door, s.p, k, hops, bend, 0.62, p), n = pop(part(t, go - 0.1, go + 0.2)) * big, land = part(t, go + long, go + long + 0.4), puff = 1 + 0.35 * Math.sin(land * Math.PI * 3) * (1 - land)
          p.y += 0.42 * all * (0.7 + 0.5 * dice(i, 9)) + 0.13 * glad(i); size.set(n * (2 - sq) ** 0.5, n * sq * puff, n * (2 - sq) ** 0.5); if (n < 0.02) size.setScalar(1e-4)
          herds[kind].put(no, p, q.setFromEuler(e.set(0, turn, k > 0 && k < 1 ? 0.22 * Math.sin(k * hops * TAU) : 0.3 * all * (dice(i, 10) - 0.5), 'YXZ')), size)
          const o = pop(part(t, POP + 0.75 + 0.6 * (s.x / at.wide + 0.5) + 0.2 * dice(i, 11), POP + 1.15 + 0.6 * (s.x / at.wide + 0.5) + 0.2 * dice(i, 11))); a.copy(p); a.y += [0.172, 0.255, 0.225][kind] * big; blooms.put(i, a, q.setFromEuler(e.set(0.3, turn, 0)), o * 1.35)
        }
        herds.forEach((h) => h.send()); blooms.send()
        // He looks left, he looks right, he waves the others out.
        const k = part(t, OUT + 0.3, SET - 1.4), sq = k > 0 ? leap(out, home, k, 8, -0.5, 0.62, p) : 1, up = ramp(t, PEEK, PEEK + 0.35); if (!k) { p.lerpVectors(door, out, up) } p.y += 0.42 * all + 0.13 * glad(200); hero.position.copy(p); hero.scale.set(1.15 * (2 - sq) ** 0.5, 1.15 * sq * (0.3 + 0.7 * up), 1.15 * (2 - sq) ** 0.5); hero.visible = up > 0.02
        hero.rotation.set(0, 0.9 * Math.sin((t - PEEK - 0.3) * 5) * hold(t, PEEK + 0.3, PEEK + 0.4, OUT - 0.5, OUT - 0.4) + Math.PI * hold(k, 0.03, 0.08, 0.92, 0.98) + 0.5 * hold(t, SET + 0.6, SET + 1, POP - 0.4, POP - 0.1), 0.15 * Math.sin(t * 9) * hold(t, OUT - 0.4, OUT - 0.3, OUT + 0.2, OUT + 0.3)); arms.forEach((o, i) => (o.rotation.z = (i ? 1 : -1) * (0.7 * hold(t, OUT - 0.4, OUT - 0.2, OUT + 0.1, OUT + 0.3) * (0.5 + 0.5 * Math.sin(t * 22)) + 0.5 * hold(t, POP, POP + 0.1, POP + 1.2, POP + 1.6)))); show(hat, pop(part(t, POP + 1.1, POP + 1.5)))
        // They water. Then one of them turns round.
        crew.forEach(({ g, arms: [l, r] }, i) => {
          const see = ramp(t, NOTICE - 0.3 + i * 0.4, NOTICE + i * 0.4), run = part(t, NOTICE + 0.5 + i * 0.4, SET - 0.4 + i * 0.3), going = run > 0 && run < 1 ? 1 : 0; a.set(park.x + (i ? 0.42 : -0.02), 0, park.z + 0.7 + i * 0.05).setY(park.y + 0.02); at.on(i ? 0.4 : 2.0, 2.05, 0, b); p.lerpVectors(a, b, run); p.y = run ? Math.max(at.floor(p.x, p.z), 0.1) + 0.05 * going * Math.abs(Math.sin(t * 14 + i)) : a.y; p.y += 0.16 * hop(t, NOTICE + i * 0.4, NOTICE + 0.35 + i * 0.4) + 0.12 * all; g.position.copy(p)
          g.rotation.set(0.1 * going + 0.3 * hold(t, SET, SET + 0.3, SET + 1.6, SET + 2), lerp(lerp(0.2 - i * 0.4, Math.PI, see), Math.PI + (i ? -0.1 : 0.2), run), 0); l.rotation.x = -0.4 - 2.2 * going * (0.6 + 0.4 * Math.sin(t * 14)) - 2.4 * hold(t, POP + 0.05, POP + 0.2, END - 0.5, END - 0.1) * (0.8 + 0.2 * Math.sin(t * 12 + i)); r.rotation.x = i ? l.rotation.x : lerp(-1.1 + 0.08 * Math.sin(t * 5), -0.7 - 1.5 * going * (0.5 - 0.5 * Math.sin(t * 14)), see)
        })
        for (let i = 0; i < 14; i++) { const u = (t * 1.6 + i / 14) % 1; p.set(park.x + 0.09 + 0.05 * (dice(i, 3) - 0.5), park.y + 0.17 - 0.15 * u * u, park.z + 0.84 + 0.08 * u); drops.put(i, p, q.identity(), t < NOTICE - 0.3 ? 1 : 0) } drops.send()
        // She only wants to look.
        const come = ramp(t, SET - 1.6, SET + 1.9), nose = ramp(t, SET + 1.9, POP), ago = t > POP; at.on(hu + lerp(-0.6, 0.36, come), hv + lerp(1.5, 0.42, come), 0, p); p.y += 0.025 * Math.abs(Math.sin(t * 10)) * (come > 0 && come < 1 ? 1 : 0) + 0.2 * all; girl.g.position.copy(p); girl.g.visible = t > SET - 1.7; girl.g.scale.setScalar(0.5 * Math.max(0.02, ramp(t, SET - 1.7, SET - 1.4))); girl.g.rotation.y = lerp(Math.PI + 0.5, Math.PI + 0.75, come) + 1.4 * hold(t, POP + 0.9, POP + 1.3, END, END + 1); girl.arms[1].rotation.x = ago ? -0.4 : -1.5; girl.arms[0].rotation.x = -0.3 - 1.9 * hold(t, POP + 1.3, POP + 1.6, END, END + 1)
        a.copy(p).add(V(-0.02, 0.19, -0.09)); b.copy(p).add(V(lerp(0.05, home.x - p.x + 0.05, nose) + 0.03 * Math.sin(t * 2), lerp(0.62, 0.36, nose), lerp(-0.05, home.z - p.z + 0.02, nose))); balloon.position.copy(b); balloon.rotation.z = 0.12 * Math.sin(t * 2.3); balloon.visible = girl.g.visible && !ago; string.visible = balloon.visible; string.position.copy(a); size.subVectors(b, a); string.scale.set(1, size.length(), 1); string.quaternion.setFromUnitVectors(V(0, 1, 0), size.normalize())
      },
    }
  },
})

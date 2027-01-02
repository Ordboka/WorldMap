import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { SUNRISE, defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { dots } from '@/engine/letters'
import { doll, limb } from '../shared'
import { DRIFT, ground } from './ground'
import { HOUSE, NAME, TREE, county, draped, hand, hush, over, reachOf, repaint, step, type Hand, type Thing } from './stage'
import { RED, STRAW, goat } from './models'

const TONES = ['#dfc27c', '#ecd596', '#cfac62', '#d9b96f']

export default defineFinale({
  text: 'On 3 December 2005 a burning arrow was shot at the Gävle Goat, by somebody dressed as Santa Claus and somebody dressed as a gingerbread man. The goat burnt down. Two days later there was a new one. Here, for once, it is ready for them.',
  source: 'https://en.wikipedia.org/wiki/G%C3%A4vle_goat',

  // People from Gävle lay the name in sheaves of straw on the fields north of the town, across the railways and the E4. The goat smells it from its square, climbs over both fences and follows the real road up there. One G later it cannot get back in. And there are Santa Claus and a gingerbread man, with a bow and a burning arrow. But what went in has to come out again, and it takes the arrow along: this year the fire gets the name, and not the goat.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8, land = ground(), foot = over(), top = draped(foot); hush(stage)
    const LAID = 4.1, SNIFF = 4.3, OFF = 5, EAT = 7.4, FULL = 9.2, BACK = 10.9, PUSH = 11.3, CREEP = 10.5, FLINT = 12.1, SHOT = 12.75, OUT = 13.6, DONE = 14.65, ALL = 16.3, END = 19.9, AT: [number, number] = [2.35, 4.3], WIDE = 6.1, LONG = 0.74
    const sheet = onLand(stage, NAME, top, { at: AT, wide: WIDE }), S = sheet.size, last = NAME.length - 1, SQUARE = land.spot('gavle')
    // Its square: two fences, because one was not enough, and the camera. Tonight this stands where the town has its sign.
    const HOME = V(SQUARE.x - 0.04, SQUARE.y + 0.02, SQUARE.z), FACE = -0.42, yard = kit.live(root, SQUARE.x, SQUARE.y, SQUARE.z); for (const d of stage.doors) if (d.path.endsWith('/gavle')) away(root, d.group)
    for (const o of root.parent!.children) if (o.name === 'goat tree') away(root, o)
    kit.disk(yard, DRIFT, 1.24, 0.03, 0, -0.01, 0, 1.2, 40); for (const r of [0.6, 0.72]) { const n = Math.round(r * 40); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU; kit.rod(yard, '#e9e4da', [Math.cos(a) * r, 0.02, Math.sin(a) * r], [Math.cos(a) * r, 0.12, Math.sin(a) * r], 0.009); kit.rod(yard, '#e9e4da', [Math.cos(a) * r, 0.1, Math.sin(a) * r], [Math.cos(b) * r, 0.1, Math.sin(b) * r], 0.007) } }
    const camera = kit.group(yard, 0.42, 0, 1.03); kit.rod(camera, '#3d4454', [0, 0, 0], [0, 0.62, 0], 0.014); kit.box(camera, '#e6e9ee', 0.14, 0.06, 0.06, -0.03, 0.6, 0).rotation.y = -0.5; kit.ball(camera, kit.lit('#ff4a3c'), 0.013, -0.03, 0.67, 0.02)

    // ---------- sheaves, laid down one by one ----------
    const sheaf = mould((g) => { kit.rod(g, STRAW, [-0.15, 0, 0], [0.15, 0, 0], 0.045); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, r = 0.047, e = 0.02 * dice(i, 2); kit.rod(g, TONES[i % 4], [-0.18 - e, Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35], [0, Math.cos(a) * r, Math.sin(a) * r], 0.014); kit.rod(g, TONES[(i + 1) % 4], [0, Math.cos(a) * r, Math.sin(a) * r], [0.18 + e, Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35], 0.014) } kit.rod(g, RED, [-0.02, 0, 0], [0.02, 0, 0], 0.064) })
    const all = dots(sheet.strokes, 0.165).map((d, i) => { const long = 0.12, a = sheet.put(d.x - Math.cos(d.turn) * long, d.y - Math.sin(d.turn) * long), b = sheet.put(d.x + Math.cos(d.turn) * long, d.y + Math.sin(d.turn) * long); return { p: sheet.put(d.x, d.y, 0.04), q: new T.Quaternion().setFromUnitVectors(V(1, 0, 0), b.sub(a).normalize()), letter: d.letter, i, at: 0 } }), of = [...NAME].map((_, l) => all.filter((s) => s.letter === l)); of.forEach((list, l) => list.forEach((s, k) => { s.at = 0.25 + l * 0.15 + (k / list.length) * 2.4 }))
    const straw = crowd(root, sheaf, all.length), G = of[last]; straw.mesh.castShadow = true
    // From the tongue of the G and all the way round.
    const bite = (k: number) => EAT + 0.2 + ((G.length - 1 - k) / G.length) * (FULL - EAT - 0.4)

    // ---------- those who lay it ----------
    const COATS = ['#b8433a', '#3f6fa3', '#d99a35', '#4c7d62', '#7d5a93', '#c96f43', '#39506e', '#b8433a', '#3f6fa3'], crew = COATS.map((c, i) => { const d = hand(kit, root, i, c), hay = kit.live(d, 0, 0.27, 0.2), m = new T.Mesh(sheaf, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 })); m.userData.keep = true; m.castShadow = true; hay.add(m); d.scale.setScalar(0.56); return { d, hay } })

    // ---------- the goat ----------
    const guest = kit.live(root), beast = kit.live(guest), body = goat(kit, beast), belly = kit.live(beast, -0.03, 0.66, 0); body.scale.setScalar(0.84); body.position.set(0, 0, 0); guest.visible = false; const shine = kit.halo(guest, '#ffbe62', 2.3, 0.05, 0.75, 0, { strength: 0.42 }); shine.material.depthTest = false
    { const line = (a: number, r: number): [number, number, number][] => Array.from({ length: 9 }, (_, k) => { const u = k / 8, q = Math.sin(u * Math.PI) ** 0.6 * r; return [lerp(-0.36, 0.36, u), Math.cos(a) * q, Math.sin(a) * q] }); kit.ball(belly, STRAW, 0.33, 0, 0, 0, 0.2, 0.2); for (let i = 0; i < 26; i++) kit.tube(belly, TONES[i % 4], line((i / 26) * TAU, 0.2), 0.019); for (const x of [-0.2, 0, 0.2]) { const r = kit.ring(belly, RED, 0.2 * Math.sin(((x + 0.36) / 0.72) * Math.PI) ** 0.6 + 0.014, 0.014, x, 0, 0); r.rotation.y = Math.PI / 2; r.scale.z = 1.7 } }
    const wisp = kit.live(beast, 0.68, 0.85, 0); for (let i = 0; i < 4; i++) kit.rod(wisp, TONES[i], [0, 0, 0], [0.1 + 0.03 * i, -0.05 + 0.04 * i, 0.07 - 0.045 * i], 0.012)
    // Out over the fences, along the E4, and round to the open side of the G.
    const mid = G.reduce((a, s) => a.add(s.p), V()).divideScalar(G.length), STAND = V(mid.x + 0.72, 0, mid.z + 0.42), FENCE = V(HOME.x - 0.98, 0, HOME.z + 0.35)
    const walk = new T.CatmullRomCurve3([HOME.clone().setY(0), FENCE, V(HOME.x - 1.62, 0, HOME.z - 0.12), V(HOME.x - 1.72, 0, HOME.z - 0.9), V(5.12, 0, 7), V(5.2, 0, 6.2), STAND.clone().add(V(-0.12, 0, 0.62)), STAND], false, 'centripetal'), STUCK = Array.from({ length: 400 }, (_, i) => i / 400).find((u) => walk.getPointAt(u).distanceTo(walk.points[0]) > 1.14)!, track = walk.getSpacedPoints(80), under = (x: number, z: number) => Math.hypot(x - HOME.x, z - HOME.z) < 1.2 ? HOME.y : foot(x, z)
    const helpers = [0, 1].map((i) => { const d = hand(kit, root, i + 2, ['#d99a35', '#4c7d62'][i]); d.scale.setScalar(0.7); return d })

    // ---------- two old acquaintances ----------
    const santa = doll(kit, root, '#c8322b', { trousers: '#8f2420', hair: '#f4f1ea' }), ginger = doll(kit, root, '#a5652f', { trousers: '#a5652f', hair: '#a5652f', skin: '#b57238' }), RAGE = '#fff6ea'
    kit.ball(santa, RAGE, 0.075, 0, 0.375, 0.05, 0.08, 0.05); kit.cone(santa, '#c8322b', 0.092, 0.2, 0, 0.5, -0.02, 10); kit.ring(santa, RAGE, 0.088, 0.02, 0, 0.5, -0.02).rotation.x = Math.PI / 2; kit.ball(santa, RAGE, 0.03, 0, 0.705, -0.02); kit.ring(santa, RAGE, 0.104, 0.016, 0, 0.16, 0).rotation.x = Math.PI / 2; kit.ring(santa, '#2a2024', 0.092, 0.011, 0, 0.25, 0).rotation.x = Math.PI / 2
    for (const y of [0.2, 0.255, 0.31]) kit.ball(ginger, ['#d8503f', '#5b8f6c', '#d8503f'][Math.round((y - 0.2) / 0.055)], 0.014, 0, y, 0.096 - (y - 0.2) * 0.18); kit.ring(ginger, RAGE, 0.1, 0.008, 0, 0.17, 0).rotation.x = Math.PI / 2; kit.tube(ginger, RAGE, [[-0.035, 0.4, 0.083], [0, 0.383, 0.09], [0.035, 0.4, 0.083]], 0.006); kit.tube(ginger, RAGE, [-0.07, -0.045, -0.015, 0.015, 0.045, 0.07].map((x, i) => [x, 0.49 + 0.016 * (i % 2), 0.06 - Math.abs(x) * 0.5] as [number, number, number]), 0.007)
    const gang = [santa, ginger].map((d, i) => Object.assign(d, { l: limb(kit, d, i ? '#a5652f' : '#c8322b', -1, 0.17, i ? '#b57238' : '#f4f1ea'), r: limb(kit, d, i ? '#a5652f' : '#c8322b', 1, 0.17, i ? '#b57238' : '#f4f1ea') }))
    // The bow is held out in front, and the string follows the other hand.
    const bow = kit.live(santa, 0.03, 0.33, 0.2); kit.tube(bow, '#7a4a28', [[0, 0.23, -0.07], [0, 0.13, 0], [0, 0, 0.025], [0, -0.13, 0], [0, -0.23, -0.07]], 0.012); const strings = [1, -1].map((e) => { const q = kit.live(bow, 0, e * 0.23, -0.07); kit.rod(q, RAGE, [0, 0, 0], [0, 0, 1], 0.004); return q })
    const fire = (p: T.Object3D, size: number) => { const f = kit.live(p); f.scale.setScalar(size); kit.cone(f, kit.lit('#ff7a1f'), 0.12, 0.44, 0, 0, 0, 7); kit.cone(f, kit.lit('#ffdf78'), 0.075, 0.27, 0, 0.01, 0.045, 7); return f }, torch = kit.live(gang[1].r, 0.02, -0.19, 0.02); kit.rod(torch, '#7a4a28', [0, 0, -0.03], [0, 0, 0.13], 0.011); const match = fire(torch, 0.3); match.position.z = 0.13; match.rotation.x = Math.PI / 2
    const arrow = kit.live(root); kit.rod(arrow, '#c9a26a', [-0.34, 0, 0], [0, 0, 0], 0.011); for (const a of [0, 2.1, 4.2]) kit.box(arrow, '#d8503f', 0.07, 0.04, 0.005, -0.3, Math.cos(a) * 0.02 - 0.02, Math.sin(a) * 0.02); const tip = fire(arrow, 0.42), glare = kit.halo(arrow, '#ff8a34', 1, 0, 0.06, 0, { always: true, strength: 0.7 })
    // Lamps around the square, as every winter. They keep nobody away.
    for (const [x, z] of [[-0.5, 0.78], [0.5, 0.78], [0.66, -0.52], [-0.66, -0.52]]) { kit.box(yard, '#3d4454', 0.07, 0.04, 0.05, x, 0.02, z); kit.box(yard, kit.lit('#fff0c4'), 0.055, 0.03, 0.055, x, 0.035, z); kit.halo(yard, '#ffd68a', 0.9, x, 0.16, z, { strength: 0.55 }) }

    // ---------- fire, from straw to straw ----------
    const EDGE = Math.max(...all.map((s) => s.p.x)), BEGIN = Math.min(...all.map((s) => s.p.x)), hot = all.map((s) => DONE + 0.1 + ((EDGE - s.p.x) / (EDGE - BEGIN)) * (ALL - DONE - 0.35) + 0.16 * dice(s.i, 3)), plain = () => new T.MeshBasicMaterial({ vertexColors: true })
    const core = crowd(root, mould((g) => { kit.rod(g, '#ffffff', [-0.17, 0, 0], [0.17, 0, 0], 0.074) }), all.length, plain()), blaze = crowd(root, mould((g) => { kit.cone(g, '#ff6a14', 0.085, 0.34, 0, 0, 0, 6); kit.cone(g, '#ffd35c', 0.055, 0.2, 0, 0, 0.045, 6) }), all.length * 2, plain()), flecks = crowd(root, mould((g) => { kit.box(g, '#ffb347', 0.03, 0.03, 0.03) }), 110, plain())
    const glow = of.map((list) => { const a = list.reduce((v, s) => v.add(s.p), V()).divideScalar(list.length); return { at: Math.min(...list.map((s) => hot[s.i])), h: kit.halo(root, '#ff7a2a', 2.1, a.x, a.y + 0.25, a.z, { always: true }) } }), COAL = new T.Color('#4a2c20'), FRESH = new T.Color('#ffffff'), ORANGE = new T.Color('#ff6413'), YELLOW = new T.Color('#ffc545'), tone = new T.Color()

    const reach = reachOf(sheet.strokes, (x, y) => sheet.put(x, y)), c = county(stage)
    const gone = ({ x, z, kind }: Thing) => (reach(x, z) < (kind === TREE ? 0.42 : 0.62) || Math.hypot(x - STAND.x, z - STAND.z) < 0.8 || track.some((p) => Math.hypot(p.x - x, p.z - z) < 0.36) || (kind === TREE && z > AT[1] && z < AT[1] + 1.6 && x > -1 && x < 6.4) ? 0.3 : -1); c.aside(gone)
    // The star in the window goes with its house.
    const empty = c.things.filter((o) => o.kind === HOUSE && gone(o) > 0); for (const o of root.parent!.children) if (o.userData.live && o.children.some((q) => q instanceof T.Sprite) && empty.some((h) => Math.hypot(h.x - o.position.x, h.z - o.position.z) < 0.5)) away(root, o)
    const u = repaint(stage, c, 'gavleborg straw', {}, {})
    const p = V(), w = V(), q = new T.Quaternion(), e = new T.Euler(), e2 = new T.Quaternion(), E = V(), fly = (k: number) => OUT + (G.length - 1 - k) * 0.03, steps = beat(OFF, 0.2, 14, (i) => sound.note(i % 2 ? 40 : 43, { voice: 'wood', dur: 0.09, vol: 0.15 }))
    const wide = { turn: -8, pitch: 46, near: 0.25, target: [2.7, 0.2, 5.1] as [number, number, number] }, both = { turn: -8, pitch: 42, near: 0.25, target: [4.1, 0.3, 6.3] as [number, number, number] }, square: [number, number, number] = [HOME.x - 0.25, HOME.y + 0.45, HOME.z + 0.15]
    // Where it is stuck, where its mouth is then, and where two people stand who think that nobody sees them.
    walk.getPointAt(STUCK, p); walk.getPointAt(STUCK - 0.012, w).sub(walk.getPointAt(STUCK + 0.012, V())); const AIM = Math.atan2(-w.z, w.x), mouth = V(0.62, 0.86, 0).applyAxisAngle(V(0, 1, 0), AIM).add(V(p.x, under(p.x, p.z), p.z)), FLEE = OUT + 0.75, RING = 0.84, SPIN = 2.35, JOIN = FLEE + Math.PI / SPIN + 0.3
    const POST = [[0.84, -0.02], [0.98, 0.16]], SIDE = [[1.1, -0.62], [1.2, -0.5]], at = (i: number, out: T.Vector3) => out.set(HOME.x + POST[i][0], HOME.y, HOME.z + POST[i][1]), TARGET = mouth.clone().add(V(0.3, 0, 0)), START = V(HOME.x + POST[0][0] - 0.3, HOME.y + 0.3, HOME.z + POST[0][1] + 0.02), heart = mid.clone().setY(mid.y + 0.16)
    /** Round and round the goat. */
    const lap = (d: Hand, a: number, i: number, t: number) => { d.position.set(HOME.x + Math.cos(a) * RING, HOME.y + step(t * 1.8, i, 0.07), HOME.z + Math.sin(a) * RING); d.rotation.set(0.16, -a, 0, 'YXZ') }
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.19, 19, (i) => { sound.hiss({ from: 2400 + 300 * (i % 3), to: 1300, dur: 0.12, vol: 0.1 }); sound.note([48, 52, 55, 60, 64, 67, 72][i % 7], { voice: 'wood', dur: 0.14, vol: 0.12 }) }), [LAID - 0.2, () => sound.tune('60:.5 64:.5 67:1', { bpm: 230, voice: 'wood', vol: 0.12 })], [SNIFF + 0.2, () => { sound.hiss({ from: 700, to: 2200, dur: 0.25, vol: 0.1 }); sound.hiss({ from: 700, to: 2400, dur: 0.25, vol: 0.12, delay: 0.32 }) }], ...steps,
        ...G.filter((_, k) => k % 2 === 0).map((s): Cue => { const k = G.indexOf(s); return [bite(k), () => { sound.hiss({ from: 2400 + 400 * (k % 2), to: 1100, dur: 0.1, vol: 0.19 }); sound.note(43 + (k % 3), { voice: 'wood', dur: 0.07, vol: 0.13 }); sparks.burst(s.p.clone(), { n: 6, colors: TONES, up: 0.6, speed: 0.5, size: 0.03 }) }] }),
        [FULL + 0.05, () => sound.tune('60:1 55:1 51:2', { bpm: 210, voice: 'brass', vol: 0.06 })], ...beat(FULL + 0.6, 0.29, 7, (i) => sound.note(i % 2 ? 33 : 36, { voice: 'wood', dur: 0.14, vol: 0.2 })), [BACK, () => { sound.note(41, { voice: 'wood', dur: 0.2, vol: 0.22 }); sound.hiss({ from: 500, to: 300, dur: 0.2, vol: 0.12 }) }], ...[0, 1, 2, 3].map((i): Cue => [PUSH + i * 0.34, () => sound.glide(120 + i * 25, 170 + i * 40, { dur: 0.28, vol: 0.07, type: 'sawtooth' })]),
        // On tiptoe. A match. A bow that creaks. And then nothing at all, for as long as an arrow takes.
        ...beat(CREEP + 0.3, 0.19, 7, (i) => sound.note([76, 79, 77, 80, 78, 81, 79][i], { voice: 'wood', dur: 0.06, vol: 0.06 })), [FLINT, () => { sound.hiss({ from: 3200, to: 900, dur: 0.35, vol: 0.14 }); sparks.burst(at(1, V()).setY(HOME.y + 0.3), { n: 8, colors: ['#ffd35c', '#ff8a34'], up: 0.5, speed: 0.4, size: 0.018 }) }], [FLINT + 0.3, () => sound.glide(140, 260, { dur: 0.33, vol: 0.05, type: 'sawtooth' })], [SHOT, () => { sound.note(45, { voice: 'wood', dur: 0.12, vol: 0.24 }); sound.glide(1500, 420, { dur: OUT - SHOT, vol: 0.05 }) }],
        [OUT, () => { sound.glide(95, 42, { dur: 0.85, vol: 0.26, type: 'sawtooth' }); sound.glide(64, 38, { dur: 0.9, vol: 0.2, type: 'sawtooth' }); sound.hiss({ from: 500, to: 1900, dur: 0.8, vol: 0.24 }); sparks.burst(mouth.clone(), { n: 60, colors: TONES, up: 1.5, speed: 1.9, size: 0.04 }) }],
        [DONE, () => { sound.note(36, { voice: 'wood', dur: 0.5, vol: 0.28 }); sound.hiss({ from: 300, to: 2600, dur: 0.6, vol: 0.2 }); sparks.burst(mid.clone().setY(mid.y + 0.1), { n: 40, colors: ['#ffd35c', '#ff8a34', '#ff5a1c'], up: 2, speed: 1.3, size: 0.035 }) }],
        // Every letter that catches fire is a note higher.
        ...glow.slice(0, -1).reverse().map(({ at: a }, i): Cue => [a, () => { sound.hiss({ from: 400, to: 2000, dur: 0.35, vol: 0.13 }); sound.note([48, 52, 55, 60, 64, 67, 72, 76][i], { voice: 'brass', dur: 0.45, vol: 0.075 }) }]), chord(sound, ALL, [36, 48, 55, 60, 64, 67, 72], { dur: 2.6, vol: 0.05 }), [ALL, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 190, voice: 'brass', vol: 0.08 })], ...beat(DONE + 0.5, 0.31, 15, (i) => sound.hiss({ from: 2600 + 700 * dice(i, 1), to: 1200, dur: 0.05 + 0.08 * dice(i, 2), vol: 0.05 + 0.05 * dice(i, 3) })),
        ...beat(FLEE + 0.2, 0.16, 27, (i) => sound.note([67, 71, 74, 71][i % 4], { voice: 'wood', dur: 0.07, vol: 0.055 })), [END - 1.3, () => sound.glide(300, 210, { dur: 0.5, vol: 0.06, type: 'sawtooth' })],
      ],
      shots: [
        { at: 0, turn: -10, pitch: 33, near: 0.12, target: [AT[0] - 1.5, 0.5, AT[1]] }, { at: 1.4, turn: -9, pitch: 36, near: 0.14, target: [AT[0] - 1, 0.5, AT[1]] }, { at: 3.2, ...wide }, { at: LAID - 0.2, ...wide }, { at: SNIFF + 0.4, turn: -14, pitch: 19, near: 0.105, target: square }, { at: OFF + 0.1, turn: -12, pitch: 22, near: 0.12, target: square }, { at: OFF + 1.3, ...both, pitch: 36, near: 0.18, target: [5.1, 0.4, 6.6] }, { at: EAT, turn: -8, pitch: 27, near: 0.12, target: [mid.x + 0.3, 0.65, mid.z + 0.2] }, { at: FULL + 0.3, turn: -4, pitch: 24, near: 0.11, target: [mid.x + 0.4, 0.7, mid.z + 0.25] }, { at: FULL + 1.1, ...both, near: 0.19, target: [5.3, 0.4, 6.7] },
        // Goat on the left, trouble on the right, and nothing in between but a fence.
        { at: BACK + 0.2, turn: -8, pitch: 21, near: 0.118, target: [HOME.x - 0.25, HOME.y + 0.42, HOME.z + 0.1] }, { at: SHOT, turn: -7, pitch: 24, near: 0.1, target: [HOME.x - 0.1, HOME.y + 0.42, HOME.z + 0.1] }, { at: OUT - 0.1, turn: -7, pitch: 24, near: 0.1, target: [HOME.x - 0.4, HOME.y + 0.46, HOME.z + 0.1] }, { at: DONE - 0.1, ...both, pitch: 40, near: 0.22, target: [4.3, 0.4, 5.8] }, { at: ALL - 0.1, turn: -6, pitch: 54, near: tall ? 0.31 : 0.24, target: [3.5, 0.3, 5.75] }, { at: ALL + 0.6, turn: -5, pitch: 54, near: tall ? 0.31 : 0.235, target: [3.55, 0.3, 5.75] }, { at: END - 1, turn: 0, pitch: 46, near: tall ? 0.31 : 0.235, target: [3.75, 0.3, 6.1] }, { at: END, turn: 1, pitch: 45, near: tall ? 0.31 : 0.235, target: [3.75, 0.3, 6.1] },
      ],
      // From the last of the daylight to a proper December night, which is when these things happen.
      light: (t) => ({ night: lerp(0.15, 1, ramp(t, 3.5, BACK)), ...SUNRISE, much: 0.7 * hold(t, 0, 0.6, 4, BACK) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.3, END - 0.3, END)
        // ---------- where the goat is ----------
        const out = part(t, OFF, EAT - 0.1), back = part(t, FULL + 0.5, BACK), over1 = ramp(t, OUT + 0.45, OUT + 0.95), k0 = back > 0 ? lerp(1, STUCK, back) * (1 - over1) : out * out * (2.2 - 1.2 * out) > 1 ? 1 : out * (1.25 - 0.25 * out), along = Math.min(1, Math.max(0, k0)), moving = (out > 0 && out < 1) || (back > 0 && back < 1) || (over1 > 0 && over1 < 1), full = ramp(t, EAT + 0.3, FULL), thin = ramp(t, OUT - 0.05, OUT + 0.5), fat = full * (1 - thin)
        walk.getPointAt(along, p); walk.getPointAt(Math.min(1, along + 0.012), w); const far = walk.getPointAt(Math.max(0, along - 0.012), V()); w.sub(far); if (back > 0) w.negate(); guest.visible = true; guest.position.set(p.x, under(p.x, p.z), p.z)
        // Two fences, and later a belly that is wider than the gap.
        const near = Math.hypot(p.x - HOME.x, p.z - HOME.z); guest.position.y += 0.3 * Math.max(0, 1 - ((near - 0.66) / 0.42) ** 2) * (moving ? 1 : 0) + (moving ? (0.09 - 0.05 * fat) * Math.abs(Math.sin(t * (17 - 6 * fat))) : 0)
        const way = Math.atan2(-w.z, w.x), stand = Math.PI - 0.5, home = way + (Math.atan2(Math.sin(FACE - way), Math.cos(FACE - way))) * ramp(t, OUT + 0.7, OUT + 1.1), turning = (a: number, b: number, f: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * f
        guest.rotation.y = t < OFF ? FACE : t < OFF + 0.35 ? turning(FACE, way, part(t, OFF, OFF + 0.35)) : back <= 0 ? turning(way, stand, ramp(t, EAT - 0.35, EAT - 0.05)) + turning(0, Math.PI, ramp(t, FULL + 0.2, FULL + 0.5)) * 0.8 : back < 0.12 ? turning(stand + Math.PI * 0.8, way, back / 0.12) : home; if (t > OUT + 1.1) guest.rotation.y = FACE
        const strain = hold(t, PUSH, PUSH + 0.2, OUT - 0.1, OUT), chew = hold(t, EAT - 0.05, EAT + 0.1, FULL - 0.2, FULL), rate = TAU * 5, up = hold(t, SNIFF, SNIFF + 0.2, OFF - 0.1, OFF + 0.1), nod = hold(t, END - 1.7, END - 1.4, END, END + 1)
        beast.rotation.z = -chew * (0.13 + 0.09 * Math.sin((t - EAT) * rate)) + 0.13 * up * (0.6 + 0.4 * Math.sin(t * 19)) + (moving ? 0.07 * Math.sin(t * 17) : 0) + 0.1 * strain + strain * 0.03 * Math.sin(t * 40) - 0.16 * boing(t, OUT, 14, 3.4) - 0.1 * nod * Math.abs(Math.sin(t * 6)); if (strain > 0) guest.position.x += 0.04 * strain * Math.sin(t * 18)
        belly.visible = fat > 0.02; belly.scale.set(1 + 0.12 * fat, lerp(0.9, 1.75, fat) * (1 - 0.1 * strain * Math.abs(Math.sin(t * 8.3))), lerp(0.9, 2.1, fat)); belly.position.y = 0.6 - 0.06 * fat; wisp.visible = t > EAT + 0.3 && t < OUT || t > OUT + 0.8
        // ---------- the straw ----------
        const tilt = ramp(t, OUT + 0.5, DONE) * 0.13
        all.forEach((s) => {
          const mine = s.letter === last, n = mine ? G.indexOf(s) : 0, on = part(t, s.at, s.at + 0.28), gone = mine && t > bite(n) && t < OUT; let size = on > 0 && !gone ? 1 : 0; p.copy(s.p); q.copy(s.q); p.y += 0.3 * (1 - on * on) + 0.02 * boing(t, s.at + 0.28, 20, 8)
          if (mine && t >= OUT) { const f = part(t, fly(n), DONE - 0.05 + 0.01 * n); if (f <= 0) size = 0; else { p.sub(mid).applyAxisAngle(w.set(0, 1, 0), tilt).add(mid); p.x += 0.06; q.premultiply(e2.setFromAxisAngle(w.set(0, 1, 0), tilt)); p.lerpVectors(mouth, w.copy(p), f); p.y += 1.5 * hop(f, 0, 1); if (f < 1) q.multiply(e2.setFromEuler(e.set(0, (1 - f) * 7, (1 - f) * (9 + (n % 4))))); size = lerp(0.7, 1, f) } }
          straw.put(s.i, p, q, size * LONG)
          // It glows from the inside, and the flames stand on it.
          const h = hot[s.i], on2 = ramp(t, h, h + 0.3), lick = 0.5 + 0.5 * Math.sin(t * 11 + s.i * 2.3); straw.tint(s.i, tone.lerpColors(FRESH, COAL, ramp(t, h, h + 0.8))); core.tint(s.i, tone.lerpColors(ORANGE, YELLOW, 0.25 + 0.6 * lick)); core.put(s.i, p, q, on2 * LONG)
          for (const j of [0, 1]) { const o = s.i * 2 + j, wild = 0.5 + 0.5 * Math.sin(t * (13 + 5 * dice(o, 1)) + o * 1.9), high = on2 * (0.5 + 0.5 * wild) * (1 + 0.9 * hop(t, h, h + 0.7)) * (0.6 + 0.5 * dice(o, 4)); w.set((j - 0.5) * 0.14, 0, 0).applyQuaternion(s.q).add(p); blaze.put(o, w, e2.setFromEuler(e.set(0.18 * Math.sin(t * 7 + o), o * 1.3, 0.2 * Math.sin(t * 9 + o * 2))), E.set(on2 * 0.72, high * 0.56, on2 * 0.72)) }
        }); for (const c of [straw, core, blaze]) c.send()
        for (let i = 0; i < flecks.n; i++) { const s = all[Math.floor(dice(i, 5) * all.length)], life = 1.1 + 1.1 * dice(i, 6), a = t - hot[s.i] - dice(i, 7) * life, f = a < 0 ? 0 : (a % life) / life; p.copy(s.p); p.x += 0.35 * f * Math.sin(t * 2 + i) + 0.3 * f; p.y += 0.1 + 1.7 * f; flecks.put(i, p, e2.setFromEuler(e.set(t * 5 + i, t * 4, 0)), a > 0 ? 1 - f ** 2 : 0) } flecks.send()
        glow.forEach(({ at: a, h }, l) => { h.material.opacity = 0.42 * ramp(t, a, a + 0.5) * (0.88 + 0.12 * Math.sin(t * 9 + l * 2)) })
        // ---------- the arrow ----------
        const draw = ramp(t, FLINT + 0.3, SHOT - 0.05), flight = part(t, SHOT, OUT), home2 = part(t, OUT, DONE), lit = pop(part(t, FLINT + 0.05, FLINT + 0.3)); arrow.visible = t > CREEP && t < DONE + 0.1
        if (t >= OUT) { arrow.position.lerpVectors(TARGET, heart, home2); arrow.position.y += 1.6 * hop(home2, 0, 1); arrow.rotation.set(0, -2.2 * home2, -home2 * 15, 'YXZ') } else if (t >= SHOT) { arrow.position.lerpVectors(START, TARGET, flight); arrow.position.y += 0.05 * hop(flight, 0, 1); arrow.rotation.set(0, Math.PI, 0, 'YXZ') }
        tip.visible = glare.visible = lit > 0; tip.scale.set(0.42 * lit, 0.42 * lit * (1 + 0.25 * Math.sin(t * 31)), 0.42 * lit); tip.rotation.z = t < OUT && t > SHOT ? 1.25 : 0; glare.material.opacity = 0.7 * lit
        // ---------- and who shot it ----------
        gang.forEach((d, i) => {
          const come2 = part(t, CREEP + i * 0.15, CREEP + 1.25 + i * 0.15), a0 = Math.atan2(POST[i][1], POST[i][0]), flee = Math.max(0, t - FLEE - i * 0.16), shock = hold(t, OUT + 0.05, OUT + 0.15, FLEE, FLEE + 0.2); d.visible = t > CREEP; d.scale.setScalar(0.74)
          if (flee > 0) { lap(d, a0 + SPIN * flee - 0.1 * i * Math.min(1, flee), i, t); w.copy(d.position); d.position.lerpVectors(at(i, p), w, ramp(flee, 0, 0.25)); d.l.rotation.x = d.r.rotation.x = -2.8 + 0.4 * Math.sin(t * 22 + i) }
          else { at(i, d.position); d.position.x += (SIDE[i][0] - POST[i][0]) * (1 - come2); d.position.z += (SIDE[i][1] - POST[i][1]) * (1 - come2); d.position.y += (come2 < 1 ? 0.06 * Math.abs(Math.sin(t * 9 + i)) : 0) + 0.16 * hop(t, OUT + 0.05, OUT + 0.4); d.rotation.set(0, lerp(-0.45, -Math.PI / 2 - 0.1 * i, ramp(come2, 0.7, 1)), 0); d.l.rotation.x = lerp(lerp(-0.5, -1.55, come2), -2.8, shock); d.r.rotation.x = lerp(i ? -1.5 : lerp(-0.5, -1.45 + 0.1 * draw, come2), -2.8, shock) }
        })
        match.visible = t > CREEP + 1.2 && t < SHOT + 0.1; bow.visible = t < FLEE + 0.3; strings.forEach((q, i) => { const e1 = i ? 1 : -1, back3 = 0.01 + 0.13 * (t < SHOT ? draw : 0) + 0.02 * boing(t, SHOT, 60, 7), l = Math.hypot(0.23, back3); q.scale.z = l; q.rotation.x = Math.atan2(-e1 * 0.23, -back3) })
        if (t < SHOT) { bow.updateWorldMatrix(true, false); arrow.position.copy(START).add(w.set(0.1 * draw, 0, 0)); arrow.position.add(w.subVectors(santa.position, at(0, p))); arrow.rotation.set(0, Math.PI, 0, 'YXZ') }
        // ---------- a letter each ----------
        crew.forEach(({ d, hay }, l) => {
          const list = of[l], from = list[0].at, i = part(t, from - 0.12, from + 2.4), n = Math.min(list.length - 1, i * (list.length - 1)), a = list[Math.floor(n)].p, b = list[Math.min(list.length - 1, Math.floor(n) + 1)].p, f = n - Math.floor(n); p.lerpVectors(a, b, f); const rest = ramp(t, from + 2.45, from + 3), mid0 = (Math.min(...list.map((s) => s.p.x)) + Math.max(...list.map((s) => s.p.x))) / 2; p.x += 0.02; p.z += 0.2; p.lerp(w.set(mid0, 0, AT[1] + S * 0.5 + 0.32 + 0.08 * (l % 2)), rest)
          // Nobody who lays a G wants to stand beside that.
          const run = l === last ? ramp(t, EAT - 1.1, EAT - 0.4) : 0; p.x -= 0.8 * run; p.z += 0.15 * run
          const busy = (i > 0 && i < 1) || (rest > 0 && rest < 1) || (run > 0 && run < 1), caught = glow[l].at, warm = ramp(t, caught + 0.7, caught + 1.2), joy = hold(t, caught - 0.1, caught + 0.05, caught + 0.6, caught + 0.9); p.z += 0.06 * ramp(t, caught, caught + 0.25); d.position.set(p.x, foot(p.x, p.z) + (busy ? step(t, l, 0.035) : 0) + 0.12 * joy * Math.abs(Math.sin(t * 8 + l)), p.z); const looks = hold(t, EAT - 0.9, EAT - 0.5, END, END + 1); d.rotation.y = rest < 1 ? lerp(Math.PI, 0.1, rest) : lerp(0.1, l === last ? 0.9 : 1.35, looks) * (1 - joy) * (1 - warm) + Math.PI * warm; hay.visible = i < 0.98 && Math.sin(t * 13 + l) > -0.3; d.l.rotation.x = d.r.rotation.x = i < 1 ? -1.25 + 0.3 * Math.sin(t * 13 + l) : lerp(-0.2, -2.7, Math.max(joy, 0.75 * (l === last ? hold(t, EAT - 0.8, EAT - 0.5, FULL, FULL + 0.4) : 0))) * (1 - warm) - (1.45 + 0.12 * Math.sin(t * 5 + l)) * warm
        })
        // Two shoulders against a round behind.
        walk.getPointAt(STUCK, p); walk.getPointAt(STUCK + 0.02, w); w.sub(p).normalize(); const come = ramp(t, BACK - 0.3, PUSH - 0.05), after = ramp(t, OUT + 0.1, OUT + 0.6); helpers.forEach((d, i) => { const s = i ? 1 : -1, back2 = 0.66 + 0.9 * (1 - come) + 0.25 * after - 0.05 * strain * Math.abs(Math.sin(t * 8.3)), x = p.x + w.x * back2 - w.z * s * (0.17 + 0.12 * after), z = p.z + w.z * back2 + w.x * s * (0.17 + 0.12 * after); d.visible = t > BACK - 0.35; d.position.set(x, under(x, z) + (come < 1 ? step(t, i) : 0), z); d.rotation.set(0.25 * strain, Math.atan2(-w.x, -w.z), 0, 'YXZ'); d.l.rotation.x = d.r.rotation.x = lerp(lerp(-0.4, -1.5, come), -0.3, after); if (t > JOIN - 0.7) { const on = t - JOIN - i * 0.17; w.copy(d.position); lap(d, Math.PI + SPIN * Math.max(0, on), i, t); d.position.lerpVectors(w, d.position.clone(), ramp(on, -0.6, 0)); d.l.rotation.x = d.r.rotation.x = -1.5 + 0.25 * Math.sin(t * 20 + i) } })
      },
    }
  },
})

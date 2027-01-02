import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { away, beat, chord, crowd, pace } from '@/engine/stagecraft'
import { ground, isle } from '../ground'
import { spruce } from '../models'
import { V, floor, from, hush, joint, nameOn, repaint } from '../stage'

export const title = 'She will not get her feet wet'
const WIDE = 13, SKIN = '#e3ab84'

/** Somebody about four houses tall, in pieces that move. Faces +z. The arms are laid in from outside, because their hands have to be somewhere. */
function giant(kit: Kit, p: T.Object3D, { coat, legs, skirt, hair, beard, size }: { coat: string; legs: string; skirt?: string; hair: string; beard?: boolean; size: number }) {
  const g = kit.live(p), body = kit.live(g, 0, 0.95, 0), head = kit.live(body, 0, 1.12, 0.04); g.scale.setScalar(size)
  const feet = [-1, 1].map((s) => { const l = kit.live(g, s * 0.2, 1, 0); kit.disk(l, legs, 0.13, 0.9, 0, -0.95, 0, 0.17, 10); kit.ball(l, beard ? '#5b4030' : '#c23a3a', 0.16, 0, -0.93, 0.09, 0.1, 0.25); if (!beard) kit.box(l, '#f0c040', 0.12, 0.03, 0.05, 0, -0.86, 0.2); return l })
  kit.lathe(body, coat, [[0, -0.16], [0.4, -0.14], [0.45, 0.12], [0.4, 0.5], [0.3, 0.82], [0.14, 0.95], [0, 0.97]], 0, 0, 0, 16); if (skirt) kit.lathe(body, skirt, [[0.62, -0.62], [0.52, -0.3], [0.38, 0.12], [0.36, 0.14]], 0, 0, 0, 18); else kit.ring(body, '#4a3326', 0.44, 0.05, 0, 0.12, 0).rotation.x = Math.PI / 2
  kit.ball(head, SKIN, 0.3, 0, 0.12, 0, 0.32, 0.29); kit.ball(head, beard ? '#d9956c' : SKIN, beard ? 0.1 : 0.065, 0, 0.08, 0.31, beard ? 0.09 : 0.06, 0.1); for (const s of [-1, 1]) { kit.ball(head, '#fffaf0', 0.062, s * 0.115, 0.19, 0.25, 0.066, 0.04); kit.ball(head, '#241d2b', 0.032, s * 0.105, 0.185, 0.287); kit.rod(head, hair, [s * 0.05, 0.29, 0.28], [s * 0.18, 0.31, 0.24], 0.026); kit.ball(head, SKIN, 0.07, s * 0.3, 0.1, 0, 0.09, 0.05) }
  kit.ball(head, hair, 0.325, 0, 0.2, -0.07, 0.29, 0.3); const mouth = kit.live(head, 0, -0.07, 0.275); kit.ball(mouth, '#8c3b36', 0.07, 0, 0, 0, 0.028, 0.03)
  if (beard) { for (const [x, y, z, r] of [[0, -0.2, 0.17, 0.23], [-0.17, -0.08, 0.15, 0.15], [0.17, -0.08, 0.15, 0.15], [0, -0.38, 0.17, 0.15]]) kit.ball(head, hair, r, x, y, z, r * 1.05, r * 0.7) } else for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.ball(head, hair, 0.085 - i * 0.008, s * 0.32, 0 - i * 0.12, -0.02, 0.08)
  // He has been lying still for some time, so things grow on him.
  if (beard) for (const [x, z, h] of [[-0.12, 0.02, 0.36], [0.09, -0.08, 0.46], [0.02, 0.1, 0.28], [-0.05, -0.18, 0.4], [0.18, 0.06, 0.26]]) spruce(kit, head, x, z, h, 0.42 - Math.abs(x) * 0.3, Math.round(h * 50)); else { const b = kit.live(head, 0.1, 0.48, 0.05); for (const s of [-1, 1]) kit.ball(b, '#d8433c', 0.11, s * 0.1, 0, 0, 0.07, 0.05).rotation.z = s * 0.4; kit.ball(b, '#b8322a', 0.045) }
  const arms = [-1, 1].map((s) => { const set = joint(kit, p, coat, 0.12 * size, 0.52 * size, 0.52 * size), hand = kit.live(p); kit.ball(hand, SKIN, 0.13 * size, 0, 0, 0, 0.1 * size); for (let i = 0; i < 3; i++) kit.ball(hand, SKIN, 0.05 * size, (i - 1) * 0.07 * size, -0.04 * size, 0.1 * size); const from = V(), out = V()
    /** Where the hand goes, in the same space as `p`. */
    return (to: T.Vector3) => { g.updateMatrix(); body.updateMatrix(); from.set(s * 0.37, 0.76, 0).applyMatrix4(body.matrix).applyMatrix4(g.matrix); out.set(s * 0.8, -0.5, -0.35).applyQuaternion(g.quaternion); set(from, to, out); hand.position.copy(to); hand.rotation.y = g.rotation.y } })
  /** A point on them, in the space of `p`. */
  const at = (x: number, y: number, z: number, o = V()) => { g.updateMatrix(); body.updateMatrix(); return o.set(x, y, z).applyMatrix4(body.matrix).applyMatrix4(g.matrix) }
  return { g, body, head, feet, arms, mouth, at }
}

export default defineFinale({
  text: 'The giant Vist and his wife had been to a party in Västergötland, and had to cross all of Lake Vättern to get home. So he threw in a big tuft for them to step on. The hole that it left is said to be Landsjön, a small lake halfway between Huskvarna and Gränna.',
  source: 'https://sv.wikipedia.org/wiki/Jätten_Vist',

  // Today Visingsö is not there yet. Vist pulls tufts out of the woods of Småland and throws them over his shoulder into Vättern, and every one is too small. The holes they leave fill up and are the name. The last tuft has a lake under it, and lands as Visingsö. His wife gets home with dry feet, and he takes a bow.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), g = kit.live(root), GO = 1.5, DUG = 8.7, AT = 9.65, BIG = 10.4, HOME = 11.35, FILL = 11.55, FULL = 12.7, STEP = 13.5, OVER = 15.0, BOW = 15.35, SLIP = 16.3, END = 19.3
    const real = isle(), sea = land.lakes.find((l) => l.name === 'Vättern')!.y, ISLE = V(real.x, sea, real.z), [px, pz] = land.at(57.868, 14.336), PIT = V(px, floor(px, pz), pz)
    away(root, stage.target('oaks'), () => clock.value < HOME)
    const name = nameOn(stage, { at: [1.6, 1.5], wide: WIDE, deep: 1.3 }), line = name.line; hush(stage, (x, z) => z < -6.5 && x < 4, name); const far = (t: number) => line.long * pace(t, GO, DUG, 0.03), when = (d: number) => { let t = GO; while (far(t) < d - 1e-3 && t < DUG) t += 0.01; return t }
    // The island and everything on it waits at the bottom of the lake.
    const [ax, az, bx, bz] = [1.25, -13.45, -0.68, -11.0]
    const u = repaint(stage, 'giant', { ink: name.map, dug: { value: 0 }, fill: { value: 0 }, rise: { value: 0 } }, {
      shape: `vec2 e=vec2(${bx - ax},${bz - az}),f=(kind==0.?w.xz:home.xy)-vec2(${ax},${az});float k=clamp(dot(f,e)/dot(e,e),0.,1.);if(length(f-e*k)<.85&&w.y>${(sea + 0.02).toFixed(3)})w.y-=(1.-rise)*1.6;`,
      map: `if((kind==0.||kind==3.)&&up>.3){${name.glsl('ink')}
        float e=I.r+.03*(n-.5),open=step(I.g,dug)*step(.001,dug),wet=step(I.g,fill)*step(.001,fill);
        c=mix(c,mix(vec3(.17,.085,.045),vec3(.26,.15,.085),n),open*(1.-smoothstep(.118,.128,e)));
        c=mix(c,vec3(.10,.045,.022),open*smoothstep(.055,.09,e)*(1.-smoothstep(.1,.112,e)));
        float r=sin(w.x*5.+clock*1.6+sin(w.z*4.-clock)*1.5)*sin(w.z*6.-clock*1.3);vec3 blue=mix(vec3(.012,.085,.24),vec3(.13,.36,.56),.35+.2*r+.45*smoothstep(.75,.9,r));
        float in0=wet*(1.-smoothstep(.092,.1,e));c=mix(c,blue,in0);glow+=blue*.12*in0;}`,
    }, (x, z) => { const q = name.blocks(x, z, 0.34); return q ? when(q.pen) : -1 }, 0.3), clock = u.clock
    // What does not fit in his hand lies along the edge.
    const clods = crowd(g, new T.DodecahedronGeometry(1, 0), 330, new T.MeshStandardMaterial({ color: '#7a5840', roughness: 1, flatShading: true })), bits = name.strokes.flatMap((st, i) => Array.from({ length: Math.round(st.long / 0.085) }, (_, k) => { const f = (k + 0.5) / Math.round(st.long / 0.085), p = st.at(f), w = st.way(f), o = (dice(k, i) > 0.5 ? 1 : -1) * (0.125 + 0.03 * dice(k, i + 4)); return { p: name.put(p.x - w.y * o, p.y + w.x * o, 0.01), at: line.starts[i] + f * st.long, r: 0.04 + 0.045 * dice(k, i + 7) } })).slice(0, 330)

    // ---------- the lake, and what is thrown into it ----------
    const HER = V(-3.1, 0, -11.9), GRANNA = V(2.75, 0, -13.4), HILL = V(PIT.x + 1.15, 0, PIT.z + 0.35), SHORE = V(0.2, 0, -8.9), WET = V(-1.15, sea - 1.15, -8.75); for (const q of [HER, GRANNA, HILL, SHORE]) q.y = floor(q.x, q.z)
    const tuft = (r: number) => { const o = kit.live(g); kit.ball(o, '#6b4a34', r, 0, 0, 0, r * 0.7); kit.ball(o, '#7fa35c', r * 0.98, 0, r * 0.16, 0, r * 0.62); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, x = Math.cos(a) * r * 0.45, z = Math.sin(a) * r * 0.45; if (r > 0.5) spruce(kit, o, x, z, 0.5, r * 0.62, i); else kit.cone(o, i % 2 ? '#8fb566' : '#6f944e', r * 0.12, r * 0.5, x, r * 0.6, z, 5) } return o }
    const letters = Array.from({ length: 9 }, (_, i) => { const own = name.strokes.map((q, k) => ({ q, k })).filter(({ q }) => q.letter === i), last = own[own.length - 1]; return { a: line.starts[own[0].k], b: line.starts[last.k] + last.q.long } })
    const throws = [...letters.map((l) => when(l.b)), BIG], HIT = throws.map((t, i) => (i === 9 ? HOME : t + 0.95)), spot = Array.from({ length: 9 }, (_, i) => V(-1.35 + 0.55 * dice(i, 1) + 0.25 * i * 0.3, sea, -8.0 - 3.4 * dice(i, 2))), balls = throws.map((_, i) => tuft(i === 9 ? 0.72 : 0.3))
    const ringMat = new T.MeshBasicMaterial({ color: '#f4fbff', transparent: true, opacity: 0.65, depthWrite: false }), rings = crowd(g, new T.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2), 13, ringMat)
    // The big splashes, as a crown of water.
    const crown = Array.from({ length: 44 }, (_, i) => { const o = kit.live(g); kit.ball(o, i % 3 ? '#cfeaf8' : '#ffffff', 0.12 + 0.05 * dice(i, 1), 0, 0, 0); return o })

    // ---------- the two of them ----------
    const he = giant(kit, g, { coat: '#5f7f4a', legs: '#6b5442', hair: '#a8683a', beard: true, size: 1.3 }), she = giant(kit, g, { coat: '#3f6fae', legs: SKIN, skirt: '#e6c052', hair: '#d9a24a', size: 1.2 }), fish = kit.live(she.head, 0, 0.56, 0.02), drips = crowd(g, new T.SphereGeometry(1, 6, 5), 16, new T.MeshBasicMaterial({ color: '#cfeaf8' }))
    kit.ball(fish, '#8fa9b8', 0.19, 0, 0, 0, 0.08, 0.06); kit.cut(fish, '#7a94a6', [[-0.15, 0], [-0.32, 0.12], [-0.27, 0], [-0.32, -0.12]], 0.03); for (const z of [-1, 1]) kit.ball(fish, '#241d2b', 0.02, 0.12, 0.02, z * 0.045)
    const p = V(), q = V(), w = V(), hands = [V(), V()], sheHands = [V(), V()], turn = new T.Quaternion(), way = (a: T.Vector3, b: T.Vector3) => Math.atan2(b.x - a.x, b.z - a.z), onIsle = ISLE.clone().setY(real.y)
    /** One long step: from here to there, with the foot up in between. */
    const stride = (o: T.Vector3, a: T.Vector3, b: T.Vector3, k: number, up = 0.35) => o.lerpVectors(a, b, ramp(k, 0, 1)).add(V(0, up * hop(k, 0, 1), 0))
    const stand = (t: number, o = V()) => { let n = 0; o.set(0, 0, 0); for (let k = -5; k <= 5; k++) { const v = line.at(far(Math.min(DUG, Math.max(GO, t + k * 0.09)))); name.put(v.x, v.y, 0, w); o.add(w); n++ } o.divideScalar(n); o.x += 0.35; o.z = Math.min(o.z, 1.9) - 1.45; return o.setY(floor(o.x, o.z)) }, LAST = stand(DUG)
    const HUM = ['50:1 57:1 54:1', '55:1 59:1 57:1', '50:1 54:1 57:1', '45:1 49:1 52:1'], splash = (at: T.Vector3, n: number, up: number): (() => void) => () => sparks.burst(at.clone().setY(sea), { n, colors: ['#ffffff', '#bfe2f4', '#7fbfe4'], up, speed: up * 0.7, size: 0.075, life: 1.2 })
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.tune('72:.5 70:.5 72:1', { bpm: 230, voice: 'glass', vol: 0.12 })], [0.9, () => sound.tune('45:.5 48:.5 43:1', { bpm: 230, voice: 'brass', vol: 0.09 })],
        ...beat(GO, 0.93, 8, (i) => sound.tune(HUM[i % 4], { bpm: 194, voice: 'wood', vol: 0.16 })), ...letters.map((l): Cue => { const t = when(l.a), d = when(l.b) - t; return [t, () => sound.hiss({ from: 240, to: 620, dur: d + 0.1, vol: 0.2 })] }),
        ...throws.slice(0, 9).map((t): Cue => [t, () => sound.glide(230, 640, { dur: 0.8, vol: 0.06 })]), ...HIT.slice(0, 9).map((t, i): Cue => [t, () => { sound.hiss({ from: 1500, to: 420, dur: 0.4, vol: 0.2 }); sound.glide(300 - i * 9, 620, { dur: 0.13, vol: 0.12 }); splash(spot[i], 14, 1.9)() }]),
        ...beat(DUG + 0.2, 0.32, 3, () => sound.note(31, { voice: 'wood', dur: 0.25, vol: 0.3 })), [AT, () => sound.glide(70, 200, { dur: 0.7, vol: 0.2, type: 'triangle' })], [BIG, () => sound.glide(180, 760, { dur: 0.9, vol: 0.09 })], [HOME, () => { sound.hiss({ from: 1900, to: 130, dur: 1.4, vol: 0.4 }); sound.note(31, { voice: 'wood', dur: 0.7, vol: 0.4 }); splash(ISLE, 60, 3.2)() }], [FILL, () => sound.hiss({ from: 400, to: 1500, dur: FULL - FILL, vol: 0.15 })], ...beat(FILL, 0.15, 9, (i) => sound.note(62 + [0, 4, 7, 12, 14, 16, 19, 21, 24][i], { voice: 'glass', dur: 0.4, vol: 0.09 })), chord(sound, FULL, [38, 50, 57, 62, 66], { dur: 2 }),
        ...[STEP + 0.55, STEP + 1.3].map((t, i): Cue => [t, () => sound.tune(['74:1', '81:.5 86:1.5'][i], { bpm: 260, voice: 'glass', vol: 0.13 })]), [OVER, () => perform('polkagris')], [BOW, () => sound.tune('45:.5 50:.5 54:1', { bpm: 230, voice: 'brass', vol: 0.09 })],
        [SLIP - 0.35, () => sound.glide(700, 150, { dur: 0.45, vol: 0.13, type: 'triangle' })], [SLIP, () => { sound.hiss({ from: 2300, to: 110, dur: 1.7, vol: 0.45 }); sound.note(26, { voice: 'wood', dur: 0.9, vol: 0.45 }); splash(WET, 80, 4)() }], ...beat(SLIP + 1.3, 0.24, 6, (i) => sound.note([88, 93, 86, 91, 95, 89][i], { voice: 'glass', dur: 0.12, vol: 0.08 })), [SLIP + 2.1, () => sound.tune('57:1 54:1 50:3', { bpm: 190, voice: 'brass', vol: 0.09 })],
      ],
      shots: [{ at: 0, turn: from(8), pitch: 30, near: 0.55, target: [-1.6, 1, -5.2] }, { at: GO, turn: from(6), pitch: 34, near: 0.52, target: [-1.6, 1, -4.2] }, { at: 4.4, turn: from(4), pitch: 39, near: 0.55, target: [0.2, 0.8, -3.2] }, { at: 7.4, turn: from(1), pitch: 41, near: 0.6, target: [1.2, 0.8, -3.2] }, { at: DUG, turn: from(1), pitch: 41, near: 0.6, target: [1.2, 0.8, -3.6] }, { at: AT + 0.2, turn: from(12), pitch: 33, near: 0.4, target: [0.4, 1.2, -8.2] }, { at: HOME + 0.15, turn: from(14), pitch: 33, near: 0.4, target: [0.4, 1.2, -8.8] }, { at: FILL + 0.75, turn: from(2), pitch: 45, near: 0.58, target: [1.4, 0.8, -2.8] }, { at: STEP - 0.1, turn: from(1), pitch: 45, near: 0.58, target: [1.4, 0.8, -2.8] }, { at: STEP + 0.75, turn: from(12), pitch: 32, near: 0.4, target: [0.4, 1.2, -8.8] },
        { at: BOW, turn: from(14), pitch: 27, near: 0.3, target: [0.4, 1.4, -9.9] }, { at: SLIP + 0.8, turn: from(16), pitch: 26, near: 0.3, target: [0.4, 1.3, -9.9] }, { at: END, turn: from(16), pitch: 27, near: 0.33, target: [0.5, 1.1, -9.5] }],
      light: (t) => ({ night: 0, sky: ['#6fa9de', '#ffe2b0'], sun: '#ffe0a0', much: 0.9 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        const d = t < GO ? 0 : far(t); clock.value = t; u.dug.value = d; u.fill.value = line.long * part(t, FILL, FULL) * 1.01; u.rise.value = t < HOME ? 0 : lerp(0.75, 1, ramp(t, HOME, HOME + 0.35)) + 0.14 * hop(t, HOME + 0.3, HOME + 0.8); if (t <= 0) u.rise.value = 1
        bits.forEach((b, i) => clods.put(i, b.p, turn.identity(), d > b.at ? b.r * ramp(d, b.at, b.at + 0.1) : 0)); for (let i = bits.length; i < 330; i++) clods.put(i, p, turn, 0); clods.send()
        const now = Math.max(0, letters.findIndex((l) => d < l.b - 1e-3)), i0 = t >= DUG ? 9 : now
        // ---------- he digs with one hand and does not look where it goes ----------
        const v = line.at(d), a = name.put(v.x, v.y, 0, V()), go = part(t, DUG, AT), fling = Math.max(...throws.slice(0, 9).map((h) => hold(t, h - 0.12, h + 0.02, h + 0.1, h + 0.3))), lift = ramp(t, AT + 0.05, AT + 0.45) * (1 - ramp(t, BIG + 0.05, BIG + 0.45)), stoop = t < GO ? ramp(t, GO - 0.6, GO) : 1 - ramp(t, DUG, DUG + 0.3), grip = hold(t, AT - 0.25, AT - 0.02, AT + 0.02, AT + 0.35)
        const shore = ramp(t, STEP + 1.1, OVER + 0.25), slip = ramp(t, SLIP - 0.35, SLIP), at = he.g.position
        stand(t, at); at.x = lerp(at.x - 1.3, at.x, ramp(t, GO - 0.8, GO)); if (t > DUG) { at.lerpVectors(LAST, HILL, ramp(go, 0, 1)); at.y = floor(at.x, at.z) + 0.3 * Math.abs(Math.sin(go * Math.PI * 3)) } if (shore > 0) { stride(at, HILL, SHORE, shore, 0.25); if (slip > 0) { at.lerp(WET, slip); at.y += 0.5 * hop(slip, 0, 1) } }
        const PULL = way(HILL, PIT), AIM = way(HILL, ISLE), SEES = way(SHORE, GRANNA) - TAU, face = t < BIG ? lerp(PULL * ramp(t, DUG, DUG + 0.3), AIM, ramp(t, AT + 0.3, AT + 0.65)) : lerp(AIM, SEES - 0.3, ramp(t, STEP + 1.1, STEP + 1.6)); he.g.rotation.set(-0.45 * hold(t, SLIP - 0.35, SLIP - 0.1, SLIP, SLIP + 0.3), lerp(face, 0.45, slip), 0)
        const bow = hold(t, BOW, BOW + 0.3, BOW + 0.45, BOW + 0.7)
        he.body.rotation.x = 1.08 * Math.max(stoop * (1 - 0.7 * fling), grip) - 0.3 * fling - 0.3 * hold(t, BIG - 0.3, BIG - 0.08, BIG, BIG + 0.12) + 0.6 * hold(t, BIG, BIG + 0.15, BIG + 0.3, BIG + 0.6) + 0.95 * bow; he.head.rotation.x = -0.45 * stoop - 0.3 * lift; he.head.rotation.y = 0.5 * hold(t, 0.4, 0.7, 1, 1.3) + 0.25 * Math.sin(t * 4) * hold(t, SLIP + 0.9, SLIP + 1.1, END, END + 1); he.mouth.scale.y = 1 + 1.6 * hold(t, SLIP - 0.4, SLIP - 0.2, SLIP + 0.3, SLIP + 0.7)
        const step = t < DUG && t > GO ? 0.16 * Math.sin(at.x * 5) : go < 1 ? 0.6 * Math.sin(go * Math.PI * 6) : 0; he.feet.forEach((f, k) => { f.rotation.x = (k ? 1 : -1) * step - 1.45 * slip + (k ? -0.6 : 0.4) * hop(shore, 0, 1) })
        he.at(-0.62, 0.25, 0.25, hands[0]); he.at(0.62, 0.25, 0.25, hands[1]); const dig = ramp(t, GO - 0.35, GO) * (1 - ramp(t, DUG, DUG + 0.2)); a.y += 0.1; hands[0].lerp(a, dig); he.at(-0.35, 1.5, -0.35, q); hands[0].lerp(q, t < DUG + 0.3 ? fling : 0); he.at(0.18, 0.05, 0.5, q); hands[1].lerp(q, stoop * 0.8)
        const both = Math.max(grip, lift, hold(t, AT - 0.1, AT, BIG, BIG + 0.3)); if (both > 0) { const h = lift; p.set(PIT.x + 0.2, PIT.y + 0.1, PIT.z + 0.6); q.set(PIT.x + 0.2, PIT.y + 0.1, PIT.z - 0.55); he.at(-0.45, 1.58, 0.14, w); q.lerp(w, h); he.at(0.45, 1.58, 0.14, w); p.lerp(w, h); hands[1].lerp(p, both); hands[0].lerp(q, both) }
        if (bow > 0) { he.at(-0.2, 0.2, 0.45, q); hands[0].lerp(q, bow); he.at(0.9, 0.7, -0.2, q); hands[1].lerp(q, bow) } if (slip > 0) { he.at(-0.7, 0.05, -0.35, p); he.at(0.7, 0.05, -0.35, q); hands[0].lerp(p, slip); hands[1].lerp(q, slip); const sorry = hold(t, SLIP + 1.6, SLIP + 1.9, END, END + 1); he.at(0.62, 1.2 + 0.1 * Math.sin(t * 7), 0.35, q); hands[1].lerp(q, sorry) } he.arms.forEach((f, k) => f(hands[k]))
        // ---------- the tufts ----------
        balls.forEach((o, i) => { const T0 = throws[i], big = i === 9, start = big ? 0 : when(letters[i].a), k = part(t, T0, HIT[i]); o.visible = t > start && k < 1; const grow = big ? 1 : lerp(0.35, 1, part(t, start, T0)); o.scale.setScalar(Math.max(0.01, i < i0 && t < T0 ? 1 : grow)); if (k <= 0) { if (big) { o.position.set(PIT.x, PIT.y - 0.1, PIT.z); he.at(0, 1.85, 0.14, w); o.position.lerp(w, lift) } else { o.position.copy(hands[0]); o.position.y += 0.2 * grow } o.rotation.set(0, 0, 0) } else { if (big) p.set(HILL.x - 0.05, 3.5, HILL.z - 0.1); else { name.put(line.at(letters[i].b).x, 0, 0, p); p.y = 3; p.z = 0 } o.position.lerpVectors(p, big ? ISLE : spot[i], k); o.position.y += (big ? 2.2 : 3.4) * hop(k, 0, 1); o.rotation.set(-5 * k, 0, 2 * k) } })
        for (let i = 0; i < 13; i++) { const s0 = i < 9 ? HIT[i] : i === 9 ? HOME : i === 10 ? HOME + 0.25 : i === 11 ? SLIP : SLIP + 0.3, k = part(t, s0, s0 + (i < 9 ? 0.9 : 1.6)); p.copy(i < 9 ? spot[i] : i < 11 ? ISLE : WET).setY(sea + 0.05); rings.put(i, p, turn.identity(), k > 0 && k < 1 ? (i < 9 ? 0.6 : 1.7) * k ** 0.6 : 0) } rings.send()
        crown.forEach((o, i) => { const two = i % 2, s0 = t < SLIP - 0.5 ? HOME : SLIP, c = t < SLIP - 0.5 ? ISLE : WET, k = part(t, s0, s0 + 1.15), an = (i / 44) * TAU, r = (t < SLIP - 0.5 ? 1.0 : 0.8) + (1.0 + 0.7 * dice(i, 3)) * k; o.visible = k > 0 && k < 1; o.position.set(c.x + Math.cos(an) * r, sea + (1.6 + 0.8 * two + 1.1 * dice(i, 2)) * hop(k, 0, 1) - 0.3, c.z + Math.sin(an) * r); o.scale.setScalar(1.2 - 0.8 * k) })
        // ---------- she waits, she walks, she is dry ----------
        const no = Math.max(0, ...HIT.slice(0, 9).map((h) => hold(t, h + 0.1, h + 0.2, h + 0.45, h + 0.6))), k1 = part(t, STEP, STEP + 0.6), k2 = part(t, STEP + 0.75, STEP + 1.35), soaked = t > SLIP + 0.25, soak = ramp(t, SLIP + 0.2, SLIP + 0.5), s = she.g.position
        if (t < STEP + 0.62) stride(s, HER, onIsle, k1); else stride(s, onIsle, GRANNA, k2); const east = way(HER, GRANNA), look = t < STEP - 0.2 ? 0.75 + 0.2 * Math.sin(t) : t < STEP + 1.4 ? east : lerp(east, -0.35, ramp(t, STEP + 1.4, STEP + 1.8)); she.g.rotation.y = look; s.y += 0.05 * Math.abs(Math.sin(t * 7)) * hold(t, OVER, OVER + 0.2, SLIP - 0.4, SLIP - 0.1)
        she.feet.forEach((f, k) => { f.rotation.x = (k ? -0.95 : 0.55) * (hop(k1, 0, 1) - hop(k2, 0, 1)) - (k && t < GO ? 0.5 * hold(t, 0.2, 0.5, 1.2, 1.5) : 0) }); she.head.rotation.y = 0.45 * Math.sin(t * 15) * no; she.head.rotation.x = 0.25 * soak; fish.visible = t > SLIP + 0.55; fish.position.y = 0.47 + 0.5 * (1 - ramp(t, SLIP + 0.5, SLIP + 0.75)) + 0.06 * Math.abs(Math.sin(t * 11)); fish.rotation.z = 0.35 * Math.sin(t * 22) * hold(t, SLIP + 0.6, SLIP + 0.8, END - 1.2, END - 0.2); she.head.scale.set(1, 1 - 0.06 * soak, 1)
        const hitch = hold(t, STEP - 0.3, STEP, OVER - 0.1, OVER + 0.1), wave = hold(t, OVER, OVER + 0.3, SLIP - 0.4, SLIP - 0.1), hips = 1 - hitch; she.at(-0.62 + 0.12 * hips, 0.2, 0.1 + 0.1 * hips, sheHands[0]); she.at(0.62 - 0.12 * hips, 0.2, 0.1 + 0.1 * hips, sheHands[1]); she.at(-0.6 + 0.15 * Math.sin(t * 9), 1.6, 0.15, p); sheHands[0].lerp(p, wave); if (soak > 0) { she.at(-0.95, 0.45, 0.1, p); she.at(0.95, 0.45, 0.1, q); sheHands[0].lerp(p, soak); sheHands[1].lerp(q, soak) } she.arms.forEach((f, k) => f(sheHands[k]))
        for (let i = 0; i < 16; i++) { const k = (t * 1.3 + dice(i, 1)) % 1; she.at(-0.95 + 1.9 * dice(i, 2), 0.35 + 0.8 * dice(i, 4) * (Math.abs(dice(i, 2) - 0.5) < 0.2 ? 1 : 0.1), 0.35 * dice(i, 3), p); p.y -= 1.3 * k * k; drips.put(i, p, turn.identity(), soaked ? w.set(0.035, 0.06, 0.035) : 0) } drips.send()
      },
    }
  },
})

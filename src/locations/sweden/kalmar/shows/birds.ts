import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { away, beat, chord, crowd, ground as sheet, mould } from '@/engine/stagecraft'
import { ground } from '../ground'
import { lighthouse, wall } from '../models'
import { NAME, V, WIDER, folk, from, hush, plot } from '../stage'

export const title = 'Look behind you'
const YAW = 24, WIDE = 9.9

/** A young bull with nothing on his conscience. Looks along +z, 0.5 high. */
function calf(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), coat = '#a8623a'; kit.ball(g, coat, 0.13, 0, 0.27, -0.02, 0.12, 0.2); kit.ball(g, '#f4ede0', 0.09, 0.055, 0.29, -0.08, 0.08, 0.08); kit.ball(g, '#f4ede0', 0.08, 0, 0.2, 0.02, 0.06, 0.12)
  const legs = [[-0.07, 0.1], [0.07, 0.1], [-0.07, -0.13], [0.07, -0.13]].map(([x, z]) => { const l = kit.live(g, x, 0.2, z); kit.box(l, coat, 0.045, 0.14, 0.045, 0, -0.13, 0); kit.box(l, '#3a2c28', 0.05, 0.06, 0.05, 0, -0.19, 0); return l })
  const head = kit.live(g, 0, 0.36, 0.19); kit.ball(head, coat, 0.085, 0, 0.02, 0.02, 0.085, 0.09); kit.ball(head, '#f4ede0', 0.03, 0, 0.05, 0.085, 0.05, 0.03); kit.ball(head, '#e8b0a0', 0.058, 0, -0.025, 0.1, 0.042, 0.04); for (const s of [-1, 1]) { kit.ball(head, '#241d2b', 0.016, s * 0.052, 0.04, 0.08); kit.ball(head, '#5a3028', 0.01, s * 0.022, -0.02, 0.138); const e = kit.ball(head, coat, 0.055, s * 0.12, 0.045, 0, 0.022, 0.03); e.rotation.z = s * -0.25; kit.cone(head, '#e9dfca', 0.017, 0.045, s * 0.045, 0.085, 0, 6) } const jaw = kit.ball(head, '#e8b0a0', 0.045, 0, -0.055, 0.09, 0.02, 0.034)
  const tail = kit.live(g, 0, 0.32, -0.21); kit.rod(tail, coat, [0, 0, 0], [0, -0.17, -0.03], 0.011); kit.ball(tail, '#5a3028', 0.024, 0, -0.19, -0.032, 0.035)
  return { g, head, legs, jaw, tail }
}

export default defineFinale({
  text: 'In the summer of 1937 two bird people put up traps by the lighthouse at Ottenby. They were after wading birds, and by mistake they caught a young bull. It was a good spot for other birds as well, they decided, and nine years later it had a bird station.',
  source: 'https://en.wikipedia.org/wiki/Ottenby_Bird_Observatory',

  // Six people have been staring out to sea since before sunrise. The smallest one has looked the other way. Then the net shakes, and it must be something big.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, s = ground().spot('birds'), TUG = 1.3, SEE = 3.2, COME = 2.2, THERE = 9.6, CAUGHT = 12.6, BOOK = 15.4, BITE = 17.2, END = 19.2
    hush(stage); away(root, stage.target('birds'))
    const { g, out, aim } = plot(stage, s.x, s.y, s.z, YAW)
    kit.area(g, '#a9b462', Array.from({ length: 15 }, (_, i): [number, number] => { const a = (i / 15) * TAU, r = 0.93 * (0.9 + 0.12 * dice(i, 4)); return [Math.sin(a) * r, Math.cos(a) * r] }), { y: -0.02, h: 0.035 })
    lighthouse(kit, kit.group(g, -0.55, 0.01, -0.42), 1.35, '#26262c'); wall(kit, g, [[-0.86, 0.42], [-0.45, 0.7], [0.1, 0.8], [0.6, 0.62]], () => 0.01, 0.05); kit.house(g, '#f4efe2', 0.02, -0.72, { w: 0.24, d: 0.36, h: 0.17, y: 0.01, turn: Math.PI / 2, roof: '#a8553c', pitch: 0.42 })
    // The net, where something is bound to turn up.
    const NX = 0.58, NZ = -0.1; for (const a of [-1, 1]) kit.rod(g, '#5a5048', [NX + a * 0.31, 0, NZ], [NX + a * 0.31, 0.62, NZ], 0.012); const net = kit.live(g, NX, 0.3, NZ), pos: number[] = [], ix: number[] = [], NU = 22, NV = 16; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { pos.push((i / NU - 0.5) * 0.6, (j / NV - 0.5) * 0.54, 0); if (i < NU) ix.push(j * (NU + 1) + i, j * (NU + 1) + i + 1); if (j < NV) ix.push(j * (NU + 1) + i, (j + 1) * (NU + 1) + i) }
    const web = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix), lines = new T.LineSegments(web, new T.LineBasicMaterial({ color: '#4f5a50' })); lines.userData.keep = lines.userData.ghost = true; lines.frustumCulled = false; net.add(lines)

    // ---------- the people ----------
    const COATS = ['#2f6f5f', '#c9503f', '#4a5f8f', '#d9a23a', '#6b7a4a'], POSTS: [number, number][] = [[-0.62, 0.34], [-0.34, 0.5], [-0.05, 0.58], [0.24, 0.52], [0.5, 0.36]]
    const crew = COATS.map((c, i) => { const f = folk(kit, g, c, { hat: ['#8a7a4a', '#3a4660', '#e8792b', '#5f6a4a', '#d8d2c4'][i], trousers: ['#5a5648', '#3a4048'][i % 2], hair: ['#8a8078', '#6d4630', '#c9a562'][i % 3] }, 0.62), [x, z] = POSTS[i], tele = kit.live(g, x, 0.012, z + 0.19); for (let k = 0; k < 3; k++) kit.rod(tele, '#3f444a', [0, 0.2, 0], [Math.sin(k * 2.1) * 0.075, 0, Math.cos(k * 2.1) * 0.075], 0.007); kit.rod(tele, '#5d6b62', [0, 0.235, -0.09], [0, 0.215, 0.1], 0.021); kit.rod(tele, '#2f3438', [0, 0.215, 0.09], [0, 0.213, 0.13], 0.027); return { ...f, x, z } })
    const child = folk(kit, g, '#f0c23a', { hat: '#d8453a', trousers: '#3f5f8f' }, 0.44), CX = -0.19, CZ = 0.755, guide = kit.live(g), pages: T.Group[] = []; for (const a of [-1, 1]) { const l = kit.live(guide); pages.push(l); l.rotation.y = -a * 0.35; kit.box(l, '#2f6f5f', 0.12, 0.17, 0.012, a * 0.06, -0.085, 0); kit.box(l, '#fbf6e8', 0.11, 0.155, 0.014, a * 0.058, -0.078, 0.004); kit.ball(l, a < 0 ? '#3f4a55' : '#b5702c', 0.026, a * 0.06, 0.02, 0.014, 0.018, 0.004); kit.box(l, '#8a8780', 0.07, 0.008, 0.016, a * 0.058, -0.04, 0.005) }
    const bull = calf(kit, g), torn = kit.live(bull.head, 0, -0.045, 0.15)
    kit.box(torn, '#fbf6e8', 0.1, 0.012, 0.09, 0, 0, 0); kit.ball(torn, '#b5702c', 0.022, 0, 0.012, 0.015, 0.004)

    // ---------- the geese ----------
    // Big and dark with a white belly, so that they still read against the sunrise.
    const name = sheet(stage, NAME, { at: out(0.25, 3.3, -3.2), wide: WIDE, lean: 0.06, yaw: YAW, own: WIDER }), S = name.size, birds = name.strokes.flatMap((q) => dots([q], 0.09).map((d) => ({ x: d.x, y: d.y, l: d.letter }))), n = birds.length, SIZE = 0.15 * S
    const MAT = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), bodies = crowd(root, mould((o) => { kit.ball(o, '#4a5058', 0.36, 0, 0, 0, 0.15, 0.15); kit.ball(o, '#e9e6de', 0.24, -0.1, -0.05, 0, 0.12, 0.13); kit.rod(o, '#1f2226', [0.3, 0.02, 0], [0.62, 0.05, 0], 0.055); kit.ball(o, '#1f2226', 0.085, 0.66, 0.06, 0); kit.ball(o, '#f4f1e8', 0.06, 0.69, 0.06, 0, 0.05, 0.075) }), n, MAT), wings = [-1, 1].map((q) => crowd(root, mould((o) => { kit.area(o, '#3a4048', ([[0.18, 0.05], [0.1, 0.45], [-0.12, 0.86], [-0.2, 0.84], [-0.14, 0.4], [-0.2, 0.05]] as [number, number][]).map(([x, z]) => [x, z * q]), { y: 0, h: 0.03, soft: false }) }), n, MAT))
    // They come in six wedges, one for each letter, as geese do. Then they sort themselves out.
    const seats = birds.map((b, i) => { const of = birds.filter((o) => o.l === b.l), k = of.indexOf(b), arm = Math.ceil(k / 2), side = k % 2 ? 1 : -1; return { ...b, i, wedge: V(-arm * 0.12, side * arm * 0.046, side * arm * 0.12), go: COME + b.l * 0.42 } })
    const lead = (l: number, t: number) => { const k = part(t, COME + l * 0.42, 7.4 + l * 0.2), c = (l - 2.5) * 0.86; return V(lerp(-5.4 - l * 0.35, c + 0.35, 1 - (1 - k) ** 1.6), lerp(0.5, 0.05, k) + 0.12 * Math.sin(k * 6 + l), lerp(-3.4, 0, k)) }
    const p = V(), a = V(), b = V(), q = new T.Quaternion(), r = new T.Quaternion(), e = new T.Euler(), HEAD = new T.Quaternion(), beatAt = (i: number, t: number) => Math.sin(t * 11 + i * 0.9 + dice(i, 2) * 2)
    const honk = (at: number, v = 0.07): Cue => [at, () => { sound.glide(300, 420, { dur: 0.09, vol: v, type: 'sawtooth' }); sound.glide(430, 330, { dur: 0.14, vol: v, delay: 0.09, type: 'sawtooth' }) }]
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 300, to: 500, dur: 3, vol: 0.06 })], [0.5, () => sound.tune('88:.2 91:.2 86:.3', { bpm: 190, voice: 'glass', vol: 0.07 })], ...[0, 0.3, 0.6, 1.2, 1.4].map((d): Cue => [TUG + d, () => sound.note(79, { voice: 'wood', dur: 0.05, vol: 0.13 })]),
        ...[2.4, 2.8, 3.4, 3.7, 4.2, 4.5, 5.1, 5.6, 6.0, 6.5, 7.2, 7.9, 8.5, 9.1].map((x, i) => honk(x, 0.03 + 0.03 * dice(i))), [SEE, () => sound.tune('62:1 69:1 74:2', { bpm: 130, voice: 'brass', vol: 0.06 })], ...beat(SEE + 1, 1.2, 5, (i) => [[50, 57, 62, 66], [47, 54, 62, 66], [43, 55, 59, 67], [45, 57, 61, 64], [45, 57, 61, 67]][i].forEach((m) => sound.note(m, { voice: 'organ', dur: 1.3, vol: 0.035 }))),
        chord(sound, THERE, [38, 50, 57, 62, 66, 69], { dur: 2.2, vol: 0.05 }), [THERE, () => perform('mills')], ...beat(THERE + 0.2, 0.17, 10, (i) => { sound.hiss({ from: 5200, to: 2500, dur: 0.05, vol: 0.08 + 0.03 * (i % 2) }) }),
        [CAUGHT, () => { sound.glide(500, 140, { dur: 0.3, vol: 0.16 }); sound.hiss({ from: 700, to: 1700, dur: 0.6, vol: 0.12 }) }], [CAUGHT + 0.8, () => sound.glide(105, 150, { dur: 0.75, vol: 0.17, type: 'sawtooth' })], [BOOK + 0.3, () => sound.hiss({ from: 2500, to: 3800, dur: 0.15, vol: 0.09 })], [BOOK + 0.9, () => sound.hiss({ from: 2500, to: 3800, dur: 0.15, vol: 0.09 })], [BITE, () => { sound.hiss({ from: 3500, to: 900, dur: 0.18, vol: 0.18 }); sparks.burst(out(NX - 0.05, 0.4, NZ + 0.3), { n: 9, colors: ['#fbf6e8', '#e9dfca'], up: 0.6, speed: 0.35, size: 0.018 }) }], ...beat(BITE + 0.3, 0.24, 5, () => sound.hiss({ from: 1500, to: 800, dur: 0.08, vol: 0.09 })), [BITE + 0.6, () => sound.tune('66:.5 69:.5 74:1.5', { bpm: 190, voice: 'glass', vol: 0.13 })],
      ],
      shots: [{ at: 0, turn: from(YAW - 12), pitch: 14, near: 0.085, target: aim(0.0, 0.5, 0.2) }, { at: 2.2, turn: from(YAW - 6), pitch: 12, near: 0.08, target: aim(0.0, 0.5, 0.2) }, { at: 4, turn: from(YAW), pitch: 5, near: 0.11, target: aim(-0.1, 1.0, 0.2) }, { at: 7, turn: from(YAW), pitch: 5, near: 0.235, target: aim(0.2, 2.15, -1) }, { at: THERE - 0.3, turn: from(YAW), pitch: 5, near: 0.25, target: aim(0.25, 2.2, -1.6) }, { at: CAUGHT - 0.35, turn: from(YAW), pitch: 5, near: 0.245, target: aim(0.25, 2.2, -1.6) },
        { at: CAUGHT + 0.7, turn: from(YAW + 4), pitch: 15, near: 0.085, target: aim(0.34, 0.4, 0.05) }, { at: BOOK, turn: from(YAW + 12), pitch: 15, near: 0.075, target: aim(0.4, 0.38, 0.05) }, { at: END, turn: from(YAW + 16), pitch: 15, near: 0.066, target: aim(0.42, 0.37, 0.05) }],
      light: (t) => ({ night: 0.12 * (1 - ramp(t, 2, 9)) * ramp(t, 0, 0.6), sky: ['#7f8fc4', '#ffc08a'], sun: '#ffc79a', much: 0.9 * hold(t, 0, 0.7, END - 0.8, END) }),
      play(t) {
        HEAD.copy(name.group.quaternion); const leave = ramp(t, CAUGHT + 1.2, END)
        seats.forEach((o) => {
          const { i, l, wedge, go } = o, k = ramp(t, 7.0 + l * 0.2 + dice(i, 1) * 0.7, THERE - 0.9 + l * 0.1 + dice(i, 1) * 0.5), on = t > go; a.copy(lead(l, t)).add(wedge); b.set(o.x, o.y + 0.012 * Math.sin(t * 2.2 + i), 0); p.lerpVectors(a, b, k); p.x += 3.4 * leave ** 2; p.y += 0.9 * leave ** 2
          name.put(p.x, p.y, p.z, p); e.set(0.12 * Math.sin(t * 1.7 + i), 0.12, 0.05 * Math.sin(t * 1.3 + i) + 0.35 * Math.sin(k * Math.PI) * (b.y > a.y ? 1 : -1)); q.setFromEuler(e).premultiply(HEAD); const size = on ? SIZE * pop(part(t, go, go + 0.5)) : 0
          // Seen from the side, with the wings up and down where the audience can see them.
          r.setFromAxisAngle(a.set(1, 0, 0), 0.6); q.multiply(r); bodies.put(i, p, q, size); const f = 0.15 + 0.75 * beatAt(i, t); wings.forEach((w, s) => { r.setFromAxisAngle(a.set(1, 0, 0), s ? -f : f); w.put(i, p, r.premultiply(q), size) })
        }); bodies.send(); wings.forEach((w) => w.send())
        // ---------- everybody looks the wrong way ----------
        crew.forEach(({ g: d, arms, x, z }, i) => {
          const back = ramp(t, SEE + i * 0.16, SEE + 0.35 + i * 0.16), again = ramp(t, CAUGHT + 0.25 + i * 0.06, CAUGHT + 0.6 + i * 0.06), net = Math.atan2(NX - x, NZ - z), up = Math.PI * 0.93; let yaw = lerp(0.12 * Math.sin(t * 0.8 + i), i < 2 ? -up : up, back); if (again > 0) yaw = lerp(i < 2 ? up : up, net, again)
          d.position.set(x, 0.012 + 0.05 * hop(t, SEE + i * 0.16, SEE + 0.35 + i * 0.16) + 0.04 * Math.abs(Math.sin(t * 9 + i)) * hold(t, THERE, THERE + 0.3, CAUGHT - 0.4, CAUGHT), z); d.rotation.set(0.14 * (1 - back) - 0.3 * hold(t, SEE + 0.5, SEE + 1, CAUGHT - 0.1, CAUGHT + 0.3), yaw, 0, 'YXZ'); const look = 1 - back, point = hold(t, SEE + 0.5 + i * 0.1, SEE + 0.9 + i * 0.1, CAUGHT, CAUGHT + 0.3), gasp = hold(t, CAUGHT + 0.3 + i * 0.06, CAUGHT + 0.6 + i * 0.06, BOOK - 0.6, BOOK - 0.2); arms.forEach((o, k) => { o.rotation.x = -1.45 * look - (k || i % 2 ? 2.5 : 1.2) * point - 0.9 * gasp - 0.15; o.rotation.z = (k ? 1 : -1) * 0.5 * gasp })
          // The one in green has a book in which it must be.
          if (i === 4) { const go = ramp(t, CAUGHT + 1.2, CAUGHT + 1.9), sx = lerp(x, NX - 0.27, go), sz = lerp(z, NZ + 0.32, go); d.position.set(sx, 0.012 + 0.02 * Math.abs(Math.sin(t * 12)) * (go > 0 && go < 1 ? 1 : 0), sz); if (go > 0) d.rotation.set(0, lerp(net, 1.05, go) - 0.5 * hold(t, BOOK, BOOK + 0.2, BOOK + 0.8, BOOK + 1.0), 0); const read = ramp(t, BOOK - 0.8, BOOK - 0.4); arms.forEach((o) => { if (read > 0) { o.rotation.x = -1.35 * read - 0.5 * hop(t, BITE + 0.5, BITE + 1); o.rotation.z = 0 } }); guide.visible = read > 0.01; guide.scale.setScalar(Math.max(0.01, 0.82 * pop(read))); d.updateMatrix(); guide.position.copy(p.set(0, 0.33, 0.27).applyMatrix4(d.matrix)); guide.rotation.set(-0.5, d.rotation.y, 0, 'YXZ'); pages[1].visible = t < BITE; torn.visible = t >= BITE; torn.rotation.x = 0.3 * Math.sin(t * 13) }
        })
        { const tug = hold(t, TUG, TUG + 0.15, SEE - 0.2, SEE); child.g.position.set(CX, 0.06 + 0.05 * Math.abs(Math.sin(t * 8)) * (hold(t, TUG, TUG + 0.1, SEE, SEE + 0.2) + hold(t, THERE, THERE + 0.2, CAUGHT - 0.3, CAUGHT)), CZ); child.g.rotation.y = t < CAUGHT ? lerp(2.9, 0.4, hold(t, TUG - 0.2, TUG, SEE - 0.1, SEE + 0.1) * (0.6 + 0.4 * Math.sin(t * 5))) : Math.atan2(NX - CX, NZ - CZ); child.arms[1].rotation.x = -2.7 * hold(t, 0.4, 0.7, CAUGHT, CAUGHT + 0.3); child.arms[0].rotation.x = -1.5 * tug + 0.4 * Math.sin(t * 20) * tug - 0.2 }
        // ---------- the catch of the day ----------
        { const run = ramp(t, CAUGHT - 1.6, CAUGHT), shake = boing(t, CAUGHT, 15, 2) * 0.6 + 0.12 * hold(t, CAUGHT + 0.5, CAUGHT + 0.7, BOOK - 0.8, BOOK - 0.3) * Math.sin(t * 13), push = ramp(t, CAUGHT - 0.12, CAUGHT + 0.1); bull.g.visible = t > CAUGHT - 1.6; bull.g.position.set(NX + 0.0, 0.012 + 0.03 * Math.abs(Math.sin(t * 12)) * (run < 1 ? 1 : 0), lerp(-1.0, NZ - 0.08, run)); bull.g.rotation.y = 0.1 * shake - 0.25 * ramp(t, BOOK, BOOK + 0.4); bull.g.scale.setScalar(1.02 * pop(part(t, CAUGHT - 1.6, CAUGHT - 1.3))); bull.legs.forEach((l, i) => (l.rotation.x = run < 1 ? 0.6 * Math.sin(t * 14 + (i % 3 ? 3 : 0)) : 0)); bull.tail.rotation.x = 0.5 * Math.sin(t * 5); bull.tail.rotation.z = 0.5 * Math.sin(t * 4)
          const reach = hold(t, BITE - 0.35, BITE, BITE + 0.2, BITE + 0.5), moo = hold(t, CAUGHT + 0.75, CAUGHT + 0.9, CAUGHT + 1.4, CAUGHT + 1.6), chew = t > BITE + 0.2 ? Math.abs(Math.sin(t * 13)) : 0; bull.head.rotation.set(-0.35 * moo + 0.1 * shake, -0.75 * reach - 0.35 * ramp(t, BOOK - 0.4, BOOK), 0.3 * hold(t, BOOK, BOOK + 0.3, BITE - 0.4, BITE)); bull.head.position.set(-0.06 * reach, 0.36 + 0.02 * reach, 0.19 + 0.1 * reach); bull.jaw.position.y = -0.055 - 0.025 * Math.max(moo, chew)
          // The net hangs over whatever is in it.
          const at = web.attributes.position; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const x = (i / NU - 0.5) * 0.6, y = (j / NV - 0.5) * 0.54, k = Math.exp(-((x / 0.13) ** 2) - ((y - 0.07) / 0.13) ** 2), low = Math.exp(-((x / 0.17) ** 2) - ((y + 0.04) / 0.2) ** 2), edge = 1 - (2 * Math.abs(x) / 0.6) ** 4; at.setXYZ(j * (NU + 1) + i, x, y - 0.02 * edge * Math.cos(y * 5), edge * (push * Math.max(0.33 * k, 0.2 * low) + 0.05 * shake * Math.sin(i * 0.5 + t * 9) + 0.012 * Math.sin(t * 1.7 + i * 0.4))) } at.needsUpdate = true }
      },
    }
  },
})

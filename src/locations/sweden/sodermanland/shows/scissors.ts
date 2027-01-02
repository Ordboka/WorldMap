import * as T from 'three'
import { boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, follow, mould, pen } from '@/engine/stagecraft'
import { doll, face, home, limb } from '../../shared'
import { ground } from '../ground'
import { clear, floor, nameOn, repaint, seen } from '../stage'

export const title = 'Cut along the dotted line'
const YAW = 0, MID: [number, number] = [0.8, 0.7], STEEL = '#dfe6ec', GRIPS = ['#d8402f', '#2f6fb0', '#e8b030', '#4f9a5a']

export default defineFinale({
  text: 'In 1771 part of Eskilstuna became a free town, where people who worked in metal paid no tax. It grew into Sweden’s City of Steel, known for its chisels, cutlery, keys and scissors.',
  source: 'https://en.wikipedia.org/wiki/Eskilstuna',

  // New scissors in Eskilstuna see their first dotted line: the one down the middle of the real road to Nyköping. They cut along it, and then along the ones that three road painters are just putting in the fields. There is one more dotted line, on a pair of trousers.
  show(stage) {
    const { kit, root, sound } = stage, land = ground(), E = land.spot('eskilstuna'), WINK = 1.2, GO = 2.3, HERE = 6.3, CUT = 7.4, DONE = 11.6, SPY = 13.3, SNIP = 14.5, DROP = 14.7, END = 18.9
    clear(stage, 0, 0, 40)
    const name = nameOn(stage, { at: MID, wide: 15.8, yaw: YAW }), { strokes, put } = name, LETTERS = 12, each = Array.from({ length: LETTERS }, (_, l) => { const mine = strokes.filter((s) => s.letter === l); return { mine, p: pen(mine, 0.3) } })

    // ---------- the dotted lines: one that is there every day, and twelve new ones ----------
    const road = [...land.way('r53').pts].reverse(), way = new T.CatmullRomCurve3(road.filter((p, i) => i % 4 === 0 && p.z < -0.9).map((p) => V(p.x, p.y + 0.055, p.z)), false, 'centripetal'), LONG = way.getLength(), cutWay = { letter: 0, long: LONG, at: (k: number) => { const v = way.getPointAt(k); return new T.Vector2(v.x, v.z) }, way: (k: number) => { const v = way.getTangentAt(k); return new T.Vector2(v.x, v.z).normalize() } }
    const roadY = (x: number, z: number) => { let d = 9, y = 0; for (const p of road) { const e = Math.hypot(p.x - x, p.z - z); if (e < d) { d = e; y = p.y } } return y + 0.045 }, paper = new T.MeshStandardMaterial({ color: '#fffdf4', roughness: 0.8 }), under = new T.MeshStandardMaterial({ color: '#4d3423', roughness: 1 })
    const slit = band(root, [cutWay], [0], paper, { half: 0.035, step: 0.08, put: (x, z) => V(x, roadY(x, z), z) }), crews = [0, 1, 2].map((k) => { const mine = strokes.filter((s) => Math.floor(s.letter / 4) === k); return { mine, p: pen(mine, 0.3), k } })
    const dashes = crews.flatMap(({ mine, p, k }) => mine.flatMap((s, i) => dots([s], 0.1).map((d, j, all) => { const a = put(d.x - 0.02 * Math.cos(d.turn), d.y - 0.02 * Math.sin(d.turn)), b = put(d.x + 0.02 * Math.cos(d.turn), d.y + 0.02 * Math.sin(d.turn)); return { at: put(d.x, d.y, 0.02), q: new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(-(b.z - a.z), b.x - a.x)), when: (p.starts[i] + ((j + 0.5) / all.length) * s.long) / p.long, k } }))), marks = crowd(root, new T.BoxGeometry(0.1, 0.02, 0.055), dashes.length, new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7 }))
    const open = each.map(({ mine, p }) => ({ edge: band(root, mine, p.starts, paper, { half: 0.11, z: 0.03, put: (x, y, z) => put(x, y, z) }), deep: band(root, mine, p.starts, under, { half: 0.03, z: 0.042, put: (x, y, z) => put(x, y, z) }), long: p.long }))

    // ---------- twelve pairs of scissors. They walk on their points, and look out of their handles ----------
    const steel = (s: number) => mould((g) => { kit.cut(g, STEEL, [[-0.022 * s, 0.05], [0.026 * s, 0.05], [0.03 * s, -0.06], [0.004 * s, -0.4], [-0.012 * s, -0.36]], 0.014, 0, 0, s * 0.009); kit.ball(g, '#8d969c', 0.02, 0, 0, 0.016) }), grip = (s: number) => mould((g) => { kit.rod(g, '#ffffff', [0, 0.04, 0], [-s * 0.035, 0.12, 0], 0.017); const r = kit.ring(g, '#ffffff', 0.068, 0.019, -s * 0.07, 0.19, 0); r.scale.y = 1.25 }), eye = (s: number) => mould((g) => { kit.ball(g, '#fffdf4', 0.042, -s * 0.07, 0.19, 0); for (const f of [-1, 1]) kit.ball(g, '#1d1a1c', 0.02, -s * 0.07 + 0.006 * s, 0.192, f * 0.036)}), blades = [-1, 1].flatMap((s) => [steel, grip, eye].map((part3) => ({ s, dyed: part3 === grip, c: crowd(root, part3(s), LETTERS) }))); for (const { c, dyed } of blades) { c.mesh.castShadow = true; if (dyed) for (let i = 0; i < LETTERS; i++) c.tint(i, GRIPS[i % 4]) }
    const q = new T.Quaternion(), e = new T.Euler(0, 0, 0, 'YXZ'), p = V(), a = V(), b = V(), tip = V(), pose = (i: number, foot: T.Vector3, yaw: number, lean: number, gap: number, k: number) => { for (const { s, c } of blades) { q.setFromEuler(e.set(0, yaw, -lean)); const h = 0.385 * Math.cos(gap) * k; tip.set(0, h, 0).applyQuaternion(q).add(foot); c.put(i, tip, q.multiply(new T.Quaternion().setFromAxisAngle(a.set(0, 0, 1), s * gap)), k) } }

    // ---------- the workshop, on the south side of Eskilstuna ----------
    const W = V(E.x + 0.1, 0, E.z + 0.52), g = kit.live(root, W.x, floor(W.x, W.z), W.z); kit.disk(g, '#6b4a35', 0.12, 0.13, 0, 0, 0, 0.1, 10); kit.box(g, '#4a4f58', 0.26, 0.06, 0.12, 0, 0.13, 0); const T0 = V(W.x, g.position.y + 0.19, W.z)
    const shop = home(kit, root, 'falu', W.x - 0.85, W.z - 0.05, { y: floor(W.x - 0.85, W.z), w: 0.36, d: 0.4, h: 0.26, chimney: true }), gate = V(W.x - 0.85, 0, W.z + 0.2); void shop
    const master = doll(kit, root, '#6d7f94', { hair: '#d9d5cc', trousers: '#3a3436' }), hands = [-1, 1].map((s) => limb(kit, master, '#6d7f94', s)), girl = doll(kit, root, '#c8553c', { hair: '#6d4630', trousers: '#3a4a66' }), gh = [-1, 1].map((s) => limb(kit, girl, '#c8553c', s)), S = 0.66; master.scale.setScalar(S); girl.scale.setScalar(S * 0.85); kit.ball(master, '#d9d5cc', 0.07, 0, 0.355, 0.055, 0.1, 0.045); kit.box(master, '#7a5230', 0.15, 0.2, 0.02, 0, 0.1, 0.095); const cloth = kit.live(hands[1], 0.02, -0.21, 0); kit.ball(cloth, '#f6f1dc', 0.045, 0, 0, 0, 0.03, 0.045)

    // ---------- three road painters, each with a cart ----------
    const VEST = '#e9e23a', men = crews.map(({ k }) => { const d = doll(kit, root, VEST, { hair: ['#5a3a2a', '#d8a85a', '#8a4a2a'][k], hat: '#f4f2ea', trousers: k === 2 ? '#f0c09a' : '#3f5f9a' }), arms = [-1, 1].map((s) => limb(kit, d, VEST, s)), cart = kit.live(d, 0, 0, 0.27); kit.box(cart, '#d8402f', 0.16, 0.1, 0.18, 0, 0.05, 0); kit.disk(cart, '#ffffff', 0.05, 0.05, 0, 0.15, 0); for (const s of [-1, 1]) { kit.disk(cart, '#2b2830', 0.045, 0.02, s * 0.1, 0.045, 0).rotation.z = Math.PI / 2; kit.rod(cart, '#8d969c', [s * 0.06, 0.12, -0.08], [s * 0.08, 0.25, -0.16], 0.009) } return { d, arms, cart } })
    // The last one has mended his trousers himself, with big white stitches. Below them it is a different matter.
    const boss = men[2].d, slacks = kit.live(boss), pants = kit.live(boss); for (const s of [-1, 1]) { kit.box(slacks, '#3f5f9a', 0.078, 0.19, 0.096, s * 0.045, 0, 0); for (const f of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(slacks, '#ffffff', 0.014, 0.026, 0.005, s * 0.045, 0.012 + i * 0.046, f * 0.05) } kit.box(slacks, '#3f5f9a', 0.19, 0.05, 0.12, 0, 0.17, 0)
    kit.box(pants, '#ffffff', 0.186, 0.1, 0.118, 0, 0.06, 0); for (const f of [-1, 1]) for (const [x, y] of [[-0.065, 0.135], [-0.02, 0.11], [0.03, 0.135], [0.07, 0.105], [-0.06, 0.085], [0.03, 0.08]]) { const h = kit.ball(pants, '#e2304a', 0.013, x, y, f * 0.06, 0.013, 0.004); h.name = 'spot' }

    const cart = (k: number, t: number) => part(t, 3.2, HERE + 0.9 + k * 0.05), P = put(name.wide / 2 + 0.05, -0.72), X = V(P.x + 0.42, 0, P.z + 0.1); X.y = floor(X.x, X.z); P.y = floor(P.x, P.z)
    const clock = repaint(stage, 'scissors', {}, {}, (x, z) => (Math.hypot(x - W.x + 0.35, z - W.z - 0.1) < 0.72 || Math.hypot(x - W.x, z - W.z - 1.1) < 0.9 ? 0 : name.blocks(x, z, 0.32) ? 2.8 : Math.hypot(x - P.x - 0.2, z - P.z - 0.7) < 0.95 ? DONE : -1))
    const lead = (t: number) => { const k = part(t, GO + 0.5, HERE); return k * k * 0.35 + k * 0.65 }, joinK = 0.1, start = way.getPointAt(0), wide = { turn: YAW - 8, pitch: 48, near: 0.45, target: [MID[0], 0, MID[1] + 0.2] as [number, number, number] }, den: [number, number, number] = [W.x - 0.2, g.position.y + 0.3, W.z], close: [number, number, number] = [P.x + 0.2, P.y + 0.25, P.z]
    const snip = (at: number, vol = 0.1): Cue => [at, () => { sound.hiss({ from: 5200, to: 3000, dur: 0.06, vol }); sound.note(96, { voice: 'bell', dur: 0.05, vol: vol * 0.45, delay: 0.04 }) }]
    return {
      seconds: END,
      cues: [
        ...beat(0.2, 0.22, 4, (i) => sound.hiss({ from: 1800 + i * 200, to: 2400, dur: 0.12, vol: 0.05 })), snip(WINK, 0.14), snip(WINK + 0.25, 0.14), [WINK + 0.5, () => sound.tune('79:.5 84:.5 88:1', { bpm: 260, voice: 'glass', vol: 0.09 })], ...beat(GO, 0.2, 20, (i) => { sound.note([84, 88, 91, 88][i % 4], { voice: 'bell', dur: 0.05, vol: 0.035 }) }), ...Array.from({ length: 20 }, (_, i) => snip(GO + 0.1 + i * 0.2, 0.05)), ...beat(3.2, 0.4, 9, (i) => sound.note([48, 55, 52, 55, 53, 57, 55, 59, 55][i], { voice: 'wood', dur: 0.2, vol: 0.13 })),
        // Twelve at once, in time.
        ...Array.from({ length: 21 }, (_, i) => snip(CUT + i * 0.2, i % 4 ? 0.08 : 0.13)), ...beat(CUT, 0.2, 21, (i) => sound.note([72, 76, 79, 84, 83, 79, 76, 79, 74, 77, 81, 86, 84, 81, 77, 81, 76, 79, 83, 88, 91][i], { voice: 'glass', dur: 0.3, vol: 0.06 })), ...beat(CUT, 0.4, 11, (i) => sound.note([48, 55, 52, 55, 50, 57, 53, 57, 52, 59, 55][i], { voice: 'wood', dur: 0.18, vol: 0.15 })), chord(sound, DONE + 0.05, [48, 55, 60, 64, 67, 72], { dur: 1.3 }),
        snip(SPY, 0.12), [SPY + 0.4, () => sound.tune('67:.5 66:1', { bpm: 170, voice: 'brass', vol: 0.07 })], snip(SNIP, 0.2), [DROP, () => sound.glide(900, 190, { dur: 0.4, vol: 0.1 })], [DROP + 0.35, () => sound.note(41, { voice: 'wood', dur: 0.15, vol: 0.25 })], [DROP + 1, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 240, voice: 'brass', vol: 0.09 })], chord(sound, DROP + 1.8, [48, 55, 60, 64, 67, 72], { dur: 2 }),
      ],
      shots: seen([
        { at: 0, turn: -4, pitch: 31, near: 0.076, target: den }, { at: GO, turn: -8, pitch: 31, near: 0.08, target: den }, ...follow((t) => way.getPointAt(lead(t)).setY(0.2), GO + 0.5, HERE - 0.4, (t) => { const k = ramp(t, GO + 0.4, HERE - 0.6); return { turn: -8, pitch: lerp(31, 47, k), near: lerp(0.1, 0.4, k), off: [0, 0, 1.4 * k] } }),
        { at: HERE + 0.8, ...wide }, { at: DONE + 0.7, ...wide }, { at: SPY - 0.1, turn: -12, pitch: 19, near: 0.06, target: close }, { at: DROP + 1.1, turn: -6, pitch: 19, near: 0.056, target: close }, { at: END - 1.2, ...wide }, { at: END, ...wide },
      ]),
      light: (t) => ({ night: 0, sky: ['#7fb2e6', '#fff1d6'], sun: '#fff2d0', much: 0.7 * hold(t, 0, 1, END - 0.6, END) }),
      play(t) {
        clock.value = t; slit.shown(lead(t) * LONG)
        dashes.forEach(({ at, q: turn, when, k }, i) => { const l = part(cart(k, t), when, when + 0.012); marks.put(i, at, turn, l > 0 ? pop(l) : 0) }); marks.send()
        const c = part(t, CUT, DONE), snap = 0.06 + 0.3 * Math.abs(Math.sin((t - CUT) * Math.PI * 2.5)); open.forEach(({ edge, deep, long }) => { edge.shown(c * long); deep.shown(c * long) })
        for (let i = 0; i < LETTERS; i++) {
          const l = each[i].p, first = i === 0, lag = i * joinK, from = first ? T0 : gate, leave = GO + (first ? 0 : 0.1 + i * 0.05), on = GO + 0.5 + lag * 1.2
          l.at(0, a); const goal = put(a.x, a.y, 0, V()); let yaw = 0, lean = 0, gap = 0.1, big = 1
          if (t < leave) { p.copy(from); if (first) { gap = 0.05 + 0.3 * (hop(t, WINK, WINK + 0.2) + hop(t, WINK + 0.25, WINK + 0.45)); yaw = 0.5 * Math.sin((t - 1.7) * 6) * hold(t, 1.65, 1.8, 2.1, 2.2); p.y += 0.06 * hop(t, WINK, WINK + 0.2) } else { p.y = floor(p.x, p.z); big = t > 1.4 ? 1 : 0; p.x += 0.24 * i - 0.6; p.z += 0.12; p.z -= 0.3 * (1 - ramp(t, 1.4, 1.9)); big *= i < 4 ? 1 : 0 } }
          else if (t < on) { const k = part(t, leave, on); p.lerpVectors(from, start, k); if (!first && i < 4) p.x += (0.24 * i - 0.6) * (1 - k); p.y = lerp(first ? from.y : floor(from.x, from.z), start.y, k) + 0.25 * hop(k, 0, 1); yaw = -Math.PI / 2 * k; gap = 0.1 + 0.25 * Math.abs(Math.sin(t * 15 + i)) }
          else if (t < CUT) { const s = lead(t - lag * 0.6), v = way.getPointAt(s), w = way.getTangentAt(s), j = ramp(t, HERE - 0.4 - 0.03 * i, CUT - 0.1); p.lerpVectors(v, goal, j); if (j > 0) p.y = lerp(v.y, goal.y, j) + 0.9 * hop(j, 0, 1); yaw = lerp(Math.atan2(-w.z, w.x), 0, j); gap = 0.08 + 0.28 * Math.abs(Math.sin(t * 15 + i)); lean = 0.35 * (1 - j); p.y += 0.06 * Math.abs(Math.sin(t * 15 + i)); big = lerp(1, 1.5, ramp(t, GO + 0.6, HERE - 1)) }
          else { const d = c * l.long; l.at(d, a); put(a.x, a.y, 0, p); p.y += a.z * 1.3; l.way(d, 0.06, b); const w = put(a.x + b.x * 0.1, a.y + b.y * 0.1, 0, tip); yaw = Math.atan2(-(w.z - p.z), w.x - p.x); gap = c < 1 ? snap : 0.08; lean = 0.75 * (1 - ramp(t, DONE, DONE + 0.25)); big = 1.5; if (c >= 1) { yaw = lerp(yaw, 0, ramp(t, DONE, DONE + 0.3)); p.y += 0.25 * hop(t, DONE + 0.05 + i * 0.04, DONE + 0.4 + i * 0.04) + 0.12 * hop(t, END - 1.6 + i * 0.05, END - 1.3 + i * 0.05) } }
          if (i === 11 && t > DONE + 0.5) { // It has seen another one.
            const k = ramp(t, DONE + 0.5, SPY - 0.2), near = ramp(t, SPY + 0.5, SNIP - 0.15) * (1 - ramp(t, DROP, DROP + 0.4)); l.at(l.long, a); put(a.x, a.y, 0, p); p.lerp(X, k); p.y = floor(p.x, p.z) + 0.2 * hop(k, 0, 1); p.x -= 0.22 * near; yaw = 0.25 * Math.sin(t * 5) * hold(t, SPY, SPY + 0.1, SPY + 0.4, SPY + 0.5) + Math.PI * ramp(t, SPY + 0.4, SPY + 0.55) * 0.999 + Math.PI * ramp(t, DROP + 0.5, DROP + 0.7); lean = -0.5 * near; gap = 0.08 + 0.36 * hop(t, SPY, SPY + 0.2) + 0.4 * hold(t, SNIP - 0.4, SNIP - 0.15, SNIP - 0.03, SNIP + 0.03); big = lerp(1.5, 0.72, k); p.y += 0.07 * Math.abs(Math.sin(t * 9)) * hold(t, DROP + 0.7, DROP + 0.9, END, END + 1) }
          pose(i, p, yaw, lean, gap, big)
        } for (const { c: m } of blades) m.send()
        // Proud, then not so sure, then nobody asks them any more.
        const gone = ramp(t, GO, GO + 0.2); master.position.set(W.x - 0.3, floor(W.x - 0.3, W.z) + 0.1 * hop(t, WINK + 0.02, WINK + 0.35), W.z + 0.06); face(master, lerp(1, 0.4, gone), lerp(0.25, 1, gone)); hands[1].rotation.set(-1.5 + 0.25 * Math.sin(t * 14) * (t < WINK ? 1 : 0) - 1.1 * gone, 0, 0); hands[0].rotation.set(-0.3 - 2.3 * gone, 0, -0.3 * gone); cloth.visible = t < WINK + 0.1
        girl.position.set(W.x + 0.34, floor(W.x + 0.34, W.z) + 0.08 * Math.abs(Math.sin(t * 9)) * hold(t, GO, GO + 0.2, 4.5, 5), W.z + 0.08); face(girl, lerp(-1, -0.2, gone), lerp(0.35, 1, gone)); gh.forEach((o) => { o.rotation.x = -0.3 - 2.5 * hold(t, GO, GO + 0.2, 4.5, 5) })

        men.forEach(({ d, arms, cart: box }, k) => {
          const l = crews[k].p, u = cart(k, t), run = u > 0 && u < 1, far = u * l.long; l.at(far, a); put(a.x, a.y, 0, d.position); d.position.y += a.z * 0.9 + (run ? 0.04 * Math.abs(Math.sin(t * 17 + k)) : 0); l.way(Math.min(l.long - 0.01, far), 0.1, b); const w = put(a.x + b.x * 0.1, a.y + b.y * 0.1, 0, tip); if (run) face(d, w.x - d.position.x, w.z - d.position.z); d.visible = t > 3; d.scale.setScalar(k === 2 ? lerp(1.05, 0.72, ramp(t, DONE, SPY)) : 1.05); d.rotation.z = run ? 0.06 * Math.sin(t * 17) : 0; arms.forEach((o) => { o.rotation.x = -1.15 }); box.visible = true
          if (u >= 1) { // Out of the way, or somebody cuts them too.
            const off = ramp(t, HERE + 1, HERE + 1.5), at = k === 2 ? [name.wide / 2 + 0.05, -0.72] : [a.x + 0.05, -0.85]; put(lerp(a.x, at[0], off), lerp(a.y, at[1], off), 0, d.position); d.position.y += 0.03 * Math.abs(Math.sin(t * 16)) * (off < 1 ? 1 : 0); face(d, k === 2 ? 0.15 : 0, off < 1 ? 1 : k === 2 && t > DONE ? 1 : -1); box.visible = !(k === 2 && t > DONE + 0.3)
            if (k === 2 && t > DONE) { const eye = hold(t, SPY + 0.1, SPY + 0.3, DROP + 0.1, DROP + 0.2), shame = ramp(t, DROP + 0.35, DROP + 0.5); face(d, 0.15 + 0.9 * eye, 1); arms.forEach((o, s) => { o.rotation.set(-0.15 - 0.95 * shame - 2.6 * hold(t, DROP + 0.05, DROP + 0.2, DROP + 0.4, DROP + 0.55), 0, (s ? -1 : 1) * 0.5 * shame) }); d.position.y += 0.12 * hop(t, DROP + 0.05, DROP + 0.35); d.rotation.z = 0.05 * boing(t, DROP + 0.3, 20, 4) }
          }
        })
        const fall = part(t, DROP, DROP + 0.25) ** 2; slacks.scale.set(1 + 0.25 * fall, 1 - 0.76 * fall, 1 + 0.25 * fall); pants.visible = t > DROP - 0.02
      },
    }
  },
})

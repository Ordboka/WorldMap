import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, pen } from '@/engine/stagecraft'
import { doll, face, home, limb } from '../../shared'
import { ground } from '../ground'
import { chart, clear, county, floor, lapels, nameOn, reach, repaint, seen } from '../stage'

export const title = 'Nobody said anything about candles'
const YAW = 50, MID: [number, number] = [-1.6, -2.7]

export default defineFinale({
  text: 'From 1743 until about 1810, Sweden had a tax on windows. The more of them your house had, the more you paid. In a county full of manors, that must have made for some long evenings with a candle and a pencil.',
  source: 'https://sv.wikipedia.org/wiki/F%C3%B6nsterskatt',

  // The man from the tax office comes to count windows, starting at Gripsholm. The castle, the manors and every cottage go dark just before he gets there. Then they all go out into the fields, with candles. There is one lit window left in the county, and it is his own.
  show(stage) {
    const { kit, root, sound } = stage, land = ground(), G0 = land.spot('gripsholm'), COUNT = 0.9, GO = 2.4, HOME = 6.4, WRITE = 6.6, DONE = 12, TURN = 13.7, PAY = 14.7, BOOK = 15.6, ON = 16.5, END = 19
    clear(stage, 0, 0, 40)
    const name = nameOn(stage, { at: MID, wide: 15.8, yaw: YAW }), { strokes, put } = name, line = pen(strokes, 0.1), a0 = (YAW * Math.PI) / 180, side = V(Math.cos(a0), 0, -Math.sin(a0)), out = V(Math.sin(a0), 0, Math.cos(a0)), { manors } = county(stage)

    // ---------- his own house: the nearest level spot in front of the name ----------
    const H = (() => { const want = [MID[0] + out.x * 4.6 - side.x * 1.4, MID[1] + out.z * 4.6 - side.z * 1.4]; for (let i = 0; i < 900; i++) { const r = 0.09 * Math.sqrt(i), x = want[0] + r * Math.cos(i * 2.4), z = want[1] + r * Math.sin(i * 2.4); if (land.own(x, z) && land.clear(x, z) > 0.75 && land.dry(x, z, 0.8) && land.level(x, z, 0.5, 0.08)) return V(x, land.floor(x, z), z) } return V(want[0], floor(want[0], want[1]), want[1]) })()
    const cottage = kit.live(root, H.x, H.y - 0.01, H.z); cottage.rotation.y = a0 + 0.25; home(kit, cottage, 'ochre', 0, 0, { w: 0.5, d: 0.42, h: 0.34, chimney: true })
    const pane = kit.live(cottage, 0.13, 0.13, 0.215), shine = kit.lit('#ffd070'); kit.box(pane, '#fff8ea', 0.15, 0.17, 0.014); kit.box(pane, shine, 0.12, 0.14, 0.022, 0, 0.015, 0); kit.box(pane, '#fff8ea', 0.012, 0.14, 0.028, 0, 0.015, 0); kit.box(pane, '#fff8ea', 0.12, 0.012, 0.028, 0, 0.08, 0); const beam = kit.halo(pane, '#ffc45a', 1.1, 0, 0.09, 0.08, { always: true, strength: 0.75 })

    // ---------- the way round: from the castle past Harpsund and Stora Sundby, and home ----------
    const L = V(G0.x + 0.05, 0, G0.z + 0.98), way = new T.CatmullRomCurve3(([[L.x, L.z], [3.4, -4.9], [0.6, -5.4], [-2.2, -5.4], [-5.4, -4.4], [-7.1, -3.6], [-6.4, -0.4], [-3.6, 1], [-1, 1.4], [H.x - side.x * 0.7 + out.x * 0.4, H.z - side.z * 0.7 + out.z * 0.4]] as [number, number][]).map(([x, z]) => V(x, 0, z)), false, 'centripetal'), walk = (t: number) => ramp(t, GO, HOME)
    const steps = Array.from({ length: 80 }, (_, i) => { const t = lerp(GO, HOME, i / 79), p = way.getPointAt(walk(t)); return [p.x, p.z, t] }), lawn = (x: number, z: number) => Math.hypot(x - G0.x, z - G0.z) < 1.75
    // Each house goes dark a moment before he gets there. On the castle he can watch it happen, from left to right.
    const dark = chart((x, z) => { if (lawn(x, z)) return (COUNT + (part((x - G0.x) * 0.9 - (z - G0.z) * 0.3, -0.75, 1.25)) * 1.25) / 20; let k = 99; for (const [u, v, t] of steps) k = Math.min(k, t - 0.55 + 0.3 * Math.hypot(u - x, v - z)); return Math.min(HOME, k) / 20 }, 500)

    // ---------- people with candles ----------
    const first = (d: number) => lerp(WRITE + 1.2, DONE, d / line.long), spots = strokes.flatMap((s, i) => dots([s], 0.115).map((d, k, all) => { const p = put(d.x, d.y), when = first(line.starts[i] + ((k + 0.5) / all.length) * s.long), from = manors.length ? manors.reduce((a, b) => (Math.hypot(b[0] - p.x, b[1] - p.z) < Math.hypot(a[0] - p.x, a[1] - p.z) ? b : a)) : MID, far = Math.hypot(from[0] - p.x, from[1] - p.z); return { p, when, from: V(from[0], 0, from[1] + 0.3), go: when - Math.min(1.5, 0.5 + far * 0.4), i: k * 7 + i } })), N = spots.length
    const coats = ['#8a4a3a', '#4a6a8a', '#b98a3a', '#5a7a4a', '#7a5a8a', '#c9b48a'], folk = crowd(root, mould((g) => { kit.lathe(g, '#ffffff', [[0, 0], [0.055, 0], [0.035, 0.11], [0, 0.13]], 0, 0, 0, 7); kit.ball(g, '#f3cfae', 0.034, 0, 0.155, 0) }), N), wicks = crowd(root, new T.SphereGeometry(0.028, 7, 6).scale(1, 1.7, 1), N, new T.MeshBasicMaterial({ color: '#fff0b8' }))
    const glare = (() => { const n = 32, data = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) data.set([255, 255, 255, 255 * Math.max(0, 1 - Math.hypot((i % n) - 15.5, Math.floor(i / n) - 15.5) / 15.5) ** 2.2], i * 4); const t = new T.DataTexture(data, n, n); t.magFilter = T.LinearFilter; t.needsUpdate = true; return t })(), glow = crowd(root, new T.PlaneGeometry(0.5, 0.5), N, new T.MeshBasicMaterial({ map: glare, color: '#ff9a35', transparent: true, opacity: 0.5, depthWrite: false, blending: T.AdditiveBlending })), facing = new T.Quaternion().setFromEuler(new T.Euler(-0.8, a0, 0, 'YXZ')); folk.mesh.castShadow = false
    spots.forEach((_, i) => folk.tint(i, coats[i % 6]))
    // Where candles stand, the field is lit.
    const near = reach(strokes, line.starts, (x, y) => put(x, y)), warm = chart((x, z) => 1 - near(x, z).far / 0.6, 800), when = chart((x, z) => { const r = near(x, z); return r.far < 0.75 ? first(r.at) / 20 : 1 }, 800)
    const clock = repaint(stage, 'windows', { dark: { value: dark }, warm: { value: warm }, when: { value: when } }, {
      map: `vec2 q=w.xz/40.+.5;float lit=pow(texture2D(warm,q).r,1.6)*smoothstep(-.1,.4,clock-texture2D(when,q).r*20.);glow+=c*vec3(1.,.62,.2)*lit*1.5;`,
      panes: `float d=clock-texture2D(dark,at/40.+.5).r*20.,back=clock-${ON.toFixed(2)}-.5*fract(sin(dot(floor(at*3.),vec2(12.9,78.2)))*43758.5);on=max(1.-smoothstep(0.,.12,d),smoothstep(0.,.1,back));c*=mix(.25,1.,on);`,
    }, (x, z) => (Math.hypot(x - H.x, z - H.z) < 0.75 || Math.hypot(x - H.x - out.x * 1.3, z - H.z - out.z * 1.3) < 1.1 ? 0 : name.blocks(x, z, 0.32) ? WRITE - 0.4 : -1))

    // ---------- the man from the tax office ----------
    const tax = doll(kit, root, '#2f3340', { hat: '#1d2028', tall: true, trousers: '#1d2028', hair: '#8d8478' }), left = limb(kit, tax, '#2f3340', -1), right = limb(kit, tax, '#2f3340', 1), book = kit.live(left, -0.01, -0.21, 0.02), quill = kit.live(right, 0.02, -0.2, 0); lapels(kit, tax, '#c9b48a'); kit.box(book, '#7a3b30', 0.16, 0.014, 0.12, 0.05, 0, 0.03); kit.box(book, '#fbf6e8', 0.145, 0.012, 0.105, 0.05, 0.012, 0.03); kit.rod(quill, '#ffffff', [0, 0, 0], [0.02, 0.13, -0.03], 0.007)
    const lamp = kit.live(tax, 0.21, 0.3, 0.1); kit.rod(lamp, '#6b4a35', [0, -0.3, -0.06], [0, 0.22, -0.06], 0.01); kit.rod(lamp, '#6b4a35', [0, 0.21, -0.07], [0, 0.21, 0.01], 0.008); kit.rod(lamp, '#2b2f38', [0, 0.14, 0], [0, 0.21, 0], 0.005); kit.box(lamp, '#2b2f38', 0.07, 0.014, 0.07); kit.box(lamp, kit.lit('#ffe09a'), 0.05, 0.09, 0.05, 0, 0.014, 0); kit.cone(lamp, '#2b2f38', 0.055, 0.05, 0, 0.105, 0, 4).rotation.y = Math.PI / 4; const halo = kit.halo(lamp, '#ffc060', 1.5, 0, 0.06, 0, { always: true, strength: 0.7 })
    const coin = kit.live(root); kit.disk(coin, '#f2c23a', 0.034, 0.012, 0, -0.006, 0).rotation.x = Math.PI / 2
    const S = 0.66, DOOR = V(H.x + out.x * 0.62 - side.x * 0.06, 0, H.z + out.z * 0.62 - side.z * 0.06), p = V(), q = new T.Quaternion(), UP = V(0, 1, 0), big = V(), look = (u: number, v: number) => face(tax, side.x * u + out.x * v, side.z * u + out.z * v), at = (t: number, o = V()) => way.getPointAt(walk(t), o)
    const wide = { turn: YAW - 8, pitch: 46, near: 0.45, target: [MID[0] + 0.5, 0, MID[1] + 0.4] as [number, number, number] }, den: [number, number, number] = [H.x + out.x * 0.35, H.y + 0.27, H.z + out.z * 0.35]
    return {
      seconds: END,
      cues: [
        ...beat(COUNT, 0.16, 8, (i) => sound.note(76 - i, { voice: 'wood', dur: 0.05, vol: 0.13 })), [GO - 0.35, () => sound.tune('60:.5 59:.5 58:1', { bpm: 230, voice: 'brass', vol: 0.07 })], ...beat(GO, 0.2, 20, (i) => sound.note([48, 55, 51, 55, 46, 53, 50, 53][i % 8], { voice: 'wood', dur: 0.12, vol: 0.13 })), ...beat(GO + 0.1, 0.4, 10, (i) => sound.note(84 - i * 2, { voice: 'glass', dur: 0.15, vol: 0.05 })),
        ...beat(WRITE + 0.9, 0.225, 24, (i) => { sound.note([60, 64, 67, 72, 71, 67, 64, 67, 62, 65, 69, 74, 72, 69, 65, 69, 64, 67, 71, 76, 74, 71, 67, 71][i] + 12, { voice: 'glass', dur: 0.5, vol: 0.055 }) }), ...[48, 50, 52, 53, 55, 55].map((n, i): Cue => [WRITE + 0.9 + i * 0.9, () => [n, n + 7].forEach((k) => sound.note(k, { voice: 'organ', dur: 0.95, vol: 0.05 }))]), chord(sound, DONE + 0.2, [48, 55, 60, 64, 67], { dur: 1.3 }),
        [TURN, () => sound.tune('72:.5 71:1', { bpm: 200, voice: 'glass', vol: 0.11 })], [TURN + 0.55, () => sound.glide(300, 190, { dur: 0.45, vol: 0.09, type: 'triangle' })], [PAY + 0.5, () => { sound.note(91, { voice: 'bell', dur: 0.4, vol: 0.12 }); sound.note(96, { voice: 'bell', dur: 0.4, vol: 0.08, delay: 0.09 }) }], [BOOK, () => sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.25 })], ...beat(ON, 0.06, 9, (i) => sound.note(72 + [0, 4, 7, 12, 16, 19, 24, 28, 31][i], { voice: 'glass', dur: 0.4, vol: 0.06 })), chord(sound, ON + 0.5, [48, 55, 60, 64, 67, 72], { dur: 2 }),
      ],
      shots: seen([
        { at: 0, turn: 2, pitch: 17, near: 0.09, target: [L.x + 0.3, G0.y + 0.5, L.z - 0.5] }, { at: GO, turn: 6, pitch: 18, near: 0.09, target: [L.x + 0.3, G0.y + 0.48, L.z - 0.45] }, ...follow((t) => at(t).setY(0.3), GO + 0.2, HOME - 1.2, (t) => { const k = ramp(t, GO, HOME - 1.4); return { turn: lerp(6, YAW - 8, k), pitch: lerp(20, 44, k), near: lerp(0.1, 0.42, k), off: [1.8 * k, 0, 0] } }),
        { at: HOME + 0.4, ...wide }, { at: DONE + 0.5, ...wide }, { at: TURN - 0.3, turn: YAW - 2, pitch: 20, near: 0.075, target: den }, { at: BOOK + 0.25, turn: YAW - 6, pitch: 20, near: 0.075, target: den }, { at: ON + 0.9, ...wide, near: 0.46 }, { at: END, ...wide, near: 0.46 },
      ]),
      light: (t) => ({ night: hold(t, 0, 0.5, END - 0.2, END + 0.5) }),
      play(t) {
        clock.value = t
        // He counts, and there is less and less to count.
        const home1 = t > HOME, k = part(t, 0.1, 0.8), trot = t > GO && !home1; if (t < GO) { tax.position.set(L.x - 0.35 * (1 - k), 0, L.z + 0.15 * (1 - k)); face(tax, k < 1 ? 1 : 0.45 + 0.7 * part(t, COUNT, GO - 0.3), k < 1 ? -0.4 : -1) } else if (!home1) { at(t, tax.position); at(Math.min(HOME, t + 0.05), p); face(tax, p.x - tax.position.x, p.z - tax.position.z) } else { at(HOME, p); tax.position.lerpVectors(p, DOOR, ramp(t, HOME, HOME + 0.6)); look(0.1, 1) }
        const small = lerp(S, 1.25, hold(t, GO, GO + 1.2, DONE + 0.3, DONE + 1)); tax.scale.setScalar(small); tax.position.y = floor(tax.position.x, tax.position.z) + (trot ? 0.09 * Math.abs(Math.sin(t * 14)) : k < 1 ? 0.03 * Math.abs(Math.sin(t * 14)) : 0); tax.rotation.z = trot ? 0.09 * Math.sin(t * 14) : 0
        const nods = hold(t, COUNT, COUNT + 0.1, GO - 0.3, GO - 0.2), seen = ramp(t, TURN, TURN + 0.3), front = ramp(t, TURN + 0.75, TURN + 1), note = hold(t, PAY + 0.65, PAY + 0.8, BOOK - 0.25, BOOK - 0.1), shut = ramp(t, BOOK - 0.1, BOOK)
        if (t > HOME + 0.6) look(lerp(lerp(0.1, 0.45, seen), 0.05, front), lerp(lerp(1, -1, seen), 1, front)); tax.position.y += 0.08 * hop(t, TURN + 0.25, TURN + 0.5); tax.rotation.x = 0.1 * hold(t, TURN + 0.8, TURN + 1, PAY - 0.1, PAY)
        right.rotation.set(-0.3 - 1.5 * nods - 0.3 * nods * Math.sin(t * 20) - 1.0 * note - 1.7 * hold(t, PAY, PAY + 0.15, PAY + 0.45, PAY + 0.6), 0, note ? -0.45 + 0.12 * Math.sin(t * 24) : 0); left.rotation.x = -1.35 * (1 - 0.7 * shut); book.scale.x = 1 - 0.5 * shut
        // One window. That will be one coin, from his right hand to his left.
        { const c = part(t, PAY + 0.1, PAY + 0.5); coin.visible = t > PAY + 0.05 && c < 1; coin.position.set(tax.position.x + side.x * lerp(0.08, -0.07, c) + out.x * 0.16, tax.position.y + 0.3 + 0.24 * hop(c, 0, 1), tax.position.z + side.z * lerp(0.08, -0.07, c) + out.z * 0.16); coin.rotation.y = t * 14 }
        pane.visible = true; beam.visible = t > HOME - 1; halo.scale.setScalar(1.5 * (home1 ? 0.7 : 1) * (1 + 0.04 * Math.sin(t * 17)))
        spots.forEach(({ p: o, when: w, from, go: g, i: n }, i) => {
          const u = part(t, g, w), e = u * u * (3 - 2 * u), x = lerp(from.x, o.x, e), z = lerp(from.z, o.z, e), on = u > 0 ? Math.min(1, u * 6) : 0, y = (u < 1 && u > 0 ? floor(x, z) + 0.05 * Math.abs(Math.sin(t * 15 + n)) : o.y) + 0.08 * hop(t, ON + 0.3 + dice(n, 1) * 0.5, ON + 0.6 + dice(n, 1) * 0.5), fl = 1 + 0.16 * Math.sin(t * 9 + n * 2.3)
          p.set(x, y, z); folk.put(i, p, q.setFromAxisAngle(UP, a0 + 0.6 * (dice(n, 2) - 0.5)), on * 1.25); p.y += 0.27; p.addScaledVector(out, 0.04); wicks.put(i, p, q.identity(), on ? big.set(1, fl, 1).multiplyScalar(pop(on) * 1.25) : 0); glow.put(i, p, facing, on * fl * (u < 1 ? 1.3 : 1.05))
        }); folk.send(); wicks.send(); glow.send()
      },
    }
  },
})

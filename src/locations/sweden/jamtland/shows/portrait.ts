import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import { SUNRISE, defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { limb } from '../../shared'
import { birch, moose } from '../models'
import { HOUSE, TREE, bedding, clear, county, isTall, repaint, seen, spelt, trace } from '../stage'

export const title = 'A moose has its portrait made'
/** The name lies between the lakes north of Storsjön, and leans a little, as the valley does. `ART` is Glösa, `A` the size of the portrait, `K` that of everybody around it. */
const MID: P2 = [-1.3, -4.35], LEAN = 0.14, ART: P2 = [-3.3, -0.72], A = 0.5, K = 0.68

/** Somebody from the Stone Age, in a plain hide coat. Kneels, faces +z. */
function carver(kit: Kit, p: T.Object3D, coat: string, hair: string) {
  const g = kit.live(p), skin = '#d9a37c'
  for (const s of [-1, 1]) { kit.rod(g, coat, [s * 0.05, 0.05, 0.02], [s * 0.06, 0.04, 0.13], 0.045); kit.rod(g, skin, [s * 0.06, 0.03, 0.12], [s * 0.06, 0.02, -0.03], 0.03) }
  const top = kit.live(g, 0, 0.05, 0); kit.lathe(top, coat, [[0, 0], [0.12, 0], [0.105, 0.1], [0.075, 0.2], [0, 0.23]], 0, 0, 0, 10); kit.ring(top, '#7d5a3a', 0.085, 0.022, 0, 0.19, 0).rotation.x = Math.PI / 2
  const head = kit.live(top, 0, 0.29, 0); kit.ball(head, skin, 0.09); kit.ball(head, hair, 0.1, 0, 0.022, -0.025, 0.085); kit.ball(head, hair, 0.06, 0, -0.05, -0.05, 0.08); for (const s of [-1, 1]) kit.ball(head, '#241d2b', 0.012, s * 0.034, 0.01, 0.084)
  const arms = [-1, 1].map((s) => { const a = limb(kit, top, coat, s, 0.17, skin); a.position.y = 0.175; return a }); kit.ball(arms[1], '#5b5f66', 0.045, 0.02, -0.215, 0.015, 0.04, 0.055)
  return Object.assign(g, { top, head, arms })
}
/** Lines through points, as strokes. */
const strokes = (lines: [number, number][][]): Stroke[] => lines.map((pts, letter) => { const c = new T.SplineCurve(pts.map(([x, y]) => new T.Vector2(x, y))); return { letter, long: c.getLength(), at: (k) => c.getPointAt(k), way: (k) => c.getTangentAt(k) } })
// In the manner of the old ones: a line for the animal, and what may be its insides.
const LOOKS = strokes([
  [[-0.95, 0.42], [-0.72, 0.52], [-0.3, 0.5], [0.1, 0.66], [0.38, 0.66], [0.56, 0.74], [0.68, 0.72], [0.98, 0.5], [1.0, 0.38], [0.84, 0.38], [0.64, 0.44], [0.52, 0.36], [0.46, 0.12], [0.4, -0.02]],
  [[0.4, -0.02], [0.44, -0.4], [0.4, -0.75]], [[0.22, -0.06], [0.24, -0.4], [0.2, -0.75]], [[0.22, -0.06], [-0.1, -0.1], [-0.46, -0.02]], [[-0.46, -0.02], [-0.44, -0.4], [-0.52, -0.75]], [[-0.66, 0.02], [-0.68, -0.38], [-0.76, -0.75]], [[-0.66, 0.02], [-0.86, 0.18], [-0.95, 0.42]], [[0.56, 0.74], [0.5, 0.92], [0.42, 1.0]], [[0.66, 0.74], [0.66, 0.94], [0.6, 1.04]],
]), INSIDE = strokes([[[0.84, 0.46], [0.5, 0.52], [0.24, 0.36]], [[0.24, 0.36], [0.12, 0.44], [0.0, 0.3], [0.12, 0.14], [0.24, 0.24], [0.24, 0.36]], [[0.0, 0.3], [-0.2, 0.38], [-0.3, 0.12], [-0.46, 0.34], [-0.58, 0.14]]])

export default defineFinale({
  text: 'At Glösa, on flat rock beside a stream, people carved about 45 moose and other hoofed animals some 5,000 years ago. Many have lines inside them, which may be their insides. The first person to write about them did so in 1685, so the artists waited a while for a review.',
  source: 'https://sv.wikipedia.org/wiki/Gl%C3%B6sa',

  // At Glösa a moose sits for its portrait. The workshop is so pleased that it goes on up the valley, eight letters at once, tap by tap, down to the bare rock. Then the paint comes, and the model comes to see what they have made of it.
  show(stage) {
    const { kit, root, sound } = stage, tall = isTall(), DRAWN = 3.6, GO = 4.4, DONE = 10.6, RED = 11.1, WET = 13.2, LOOK = 14.6, FEE = 16.9, END = 19.3; clear(stage, [-8, -6.6, 4.4, 0.6]); const land = county(stage)
    const page = onLand(stage, spelt(tall), land.ground, { at: MID, wide: tall ? 5.4 : 10.2 }), S = page.size, HALF = 0.075 * S, W = (page.wide * S) / 2, lie = (x: number, y: number, out: T.Vector3) => { page.put(x, y, 0, out); out.z += LEAN * (out.x - MID[0]); return out }
    // The line break counts as a letter too.
    const groups = Array.from({ length: 8 }, (_, i) => { const own = page.strokes.filter((s) => s.letter === (tall && i > 3 ? i + 1 : i)); let sum = 0; const starts = own.map((s) => { const a = sum; sum += s.long; return a }); return { own, starts, long: sum } }), T0 = (i: number) => GO + 0.1 * i, T1 = (i: number) => DONE - 0.5 + 0.06 * i
    const all = [...LOOKS, ...INSIDE]; let sum = 0; const from = all.map((s) => { const a = sum; sum += s.long; return a }), ART_LONG = sum, v0 = V()
    // Both are cut into the ground itself: how far every spot is from the line, and when the stone comes by.
    const ink = trace(groups.flatMap(({ own, starts, long }, i) => own.flatMap((s, j) => { const n = Math.ceil(s.long / 0.02) + 1; return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const o = s.at(k / n); lie(o.x, o.y, v0); return [v0.x, v0.z, lerp(T0(i), T1(i), (starts[j] + (k / n) * s.long) / long)] }) })), 0.75)
    const line = trace(all.flatMap((s, j) => { const n = Math.ceil(s.long / 0.012); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const o = s.at(k / n); return [ART[0] + o.x * A, ART[1] - o.y * A, lerp(0.3, DRAWN - 0.25, (from[j] + (k / n) * s.long) / ART_LONG)] }) }), 0.2, 120)
    const slab = (x: number, z: number) => Math.hypot((x - ART[0] - 0.12) / 1.5, (z - ART[1]) / 0.8), { bed, floor } = bedding(land, (x, z) => Math.min(ink.near(x, z), slab(x, z) * 0.5), 0.92, 0.45, 0.75)
    land.aside((x, z, kind) => (kind === TREE || kind === HOUSE) && (ink.near(x, z) < (kind === HOUSE ? 0.6 : 0.4) || slab(x, z) < 1.4 || (z > ART[1] && z < ART[1] + 2 && Math.abs(x - ART[0] - 0.3) < 0.9)) ? 0 : -1)
    // A moose of the map stands in the way with its calf.
    for (const o of root.parent!.children) if (o !== root && !o.userData.live && o.position.x !== 0 && ink.near(o.position.x, o.position.z) < 0.6) away(root, o)
    const put = (x: number, y: number, z = 0, out = V()) => { lie(x, y, out); return out.setY(floor(out.x, out.z) + z) }, art = (x: number, y: number, z = 0, out = V()) => { out.set(ART[0] + x * A, 0, ART[1] - y * A); return out.setY(floor(out.x, out.z) + z) }
    const u = { ink: ink.map, box: ink.box, art: line.map, boxA: line.box, bed, now: { value: 0 }, there: { value: 0 }, front: { value: -99 }, coat: { value: 0 }, wide: { value: HALF }, mid: { value: new T.Vector2(ART[0] + 0.12, ART[1]) } }
    repaint(stage, land, 'jamtland portrait', u, {
      head: 'uniform sampler2D ink,art,bed;uniform vec4 box,boxA;uniform vec2 mid;uniform float now,there,front,coat,wide;', shape: 'vec2 at=home.z==1.||home.z==3.?home.xy:w.xz;w.y+=(texture2D(bed,uvOf(at)).r-.5)*2.*there;if(home.w>=0.)w.y-=1.4*there;',
      // Turf comes off, there is grey rock below it, a pale fresh groove in that, and in the end red paint.
      color: `if(home.z==0.){float g=ns(w.xz*7.)*.6+ns(w.xz*19.)*.4;vec3 rock=mix(vec3(.30,.30,.32),vec3(.44,.43,.44),g),pale=vec3(.86,.83,.76),red=vec3(.52,.035,.02);
        vec2 e=(w.xz-mid)/vec2(1.3,.72);c=mix(c,rock,(1.-smoothstep(.93,.99,length(e)+.28*(g-.5)))*there);vec2 a=rd(art,boxA,w.xz);if(a.x<.19){float s=(1.-smoothstep(.013,.02,a.x))*smoothstep(0.,.03,now-a.y)*there;c=mix(c,mix(pale,red,coat),s);}
        vec2 r=rd(ink,box,w.xz);if(r.x<.74){float on=smoothstep(-.12,.1,now-r.y)*there,wet=smoothstep(0.,.25,front-w.x);c=mix(c,rock,(1.-smoothstep(wide+.13,wide+.19,r.x+.16*(g-.5)))*on);c=mix(c,red,.75*wet*(1.-smoothstep(.2,1.5,front-w.x))*(1.-smoothstep(.3,.6,r.x+.2*(g-.5))));
          c=mix(c,mix(pale*(.9+.2*g),red,wet),(1.-smoothstep(wide-.012,wide+.012,r.x))*smoothstep(0.,.05,now-r.y)*there);}}`,
    })

    const COATS = ['#a9815a', '#8c6a4a', '#b8956a', '#7a5c44'], HAIR = ['#3b2a22', '#6d4630', '#a8763f', '#2a2226'], master = carver(kit, root, '#c09a6a', '#8d8a86'), beard = kit.ball(master.head, '#b9b4ac', 0.065, 0, -0.06, 0.055, 0.075); beard.name = 'beard'
    const team = groups.map((_, i) => { const g = carver(kit, root, COATS[i % 4], HAIR[(i * 3) % 4]); return g })
    const model = moose(kit, root, 1.12 * K), stick = kit.live(root); { const b = birch(kit, stick, 0, 0, 0, 0.4 * K, 1); b.rotation.x = 0.9 }
    // Two with the paint, in troughs of wood.
    const pots = [0, 1].map((i) => { const g = kit.live(root), d = carver(kit, g, ['#9a7450', '#b08a5e'][i], HAIR[i * 2]); for (const s of [-1, 1]) kit.rod(g, '#d9a37c', [s * 0.05, 0.06, 0], [s * 0.05, -0.16, 0], 0.036); const b = kit.live(g, 0, 0.16, 0.24); kit.lathe(b, '#6e4b33', [[0, 0], [0.1, 0], [0.14, 0.12], [0.12, 0.12], [0.09, 0.03]], 0, 0, 0, 14); const lid = kit.disk(b, '#b3261a', 0.115, 0.01, 0, 0.09, 0, 0.115, 14); return { g, d, b, lid } })
    const chips = crowd(root, mould((g) => kit.box(g, '#e6dfd4', 0.04, 0.028, 0.032)), 72), splash = crowd(root, mould((g) => kit.ball(g, '#b3261a', 0.045)), 60)

    const q = new T.Quaternion(), e = new T.Euler(), p = V(), w = V(), at = (own: Stroke[], starts: number[], d: number, out: T.Vector3) => { let i = starts.length - 1; while (i > 0 && starts[i] > d) i--; const v = own[i].at(Math.min(1, (d - starts[i]) / own[i].long)); return out.set(v.x, v.y, 0) }
    const hitAt = (t: number, i: number) => t * (2.6 + 0.35 * (i % 3)) + i * 0.37, knock = (t: number, i: number) => { const k = hitAt(t, i) % 1; return k < 0.7 ? Math.sin((k / 0.7) * Math.PI * 0.5) : 1 - (k - 0.7) / 0.3 }, share = (t: number, i: number) => part(t, T0(i), T1(i)), done = (t: number) => part(t, 0.3, DRAWN - 0.25) * ART_LONG
    // Everybody has a stone of a different size, so that together they play something.
    const STONES = [57, 60, 64, 67, 69, 72, 76, 79], taps: Cue[] = STONES.flatMap((n, i): Cue[] => { const out: Cue[] = [], v = 2.6 + 0.35 * (i % 3); for (let k = Math.ceil(hitAt(GO, i)); ; k++) { const t = (k - i * 0.37) / v; if (t > DONE - 0.45 + 0.06 * i) break; out.push([t, () => sound.note(n, { voice: 'wood', dur: 0.09, vol: 0.075 })]) } return out })
    const POSE = V(ART[0] + 1.98 * K, 0, ART[1] - 0.05), SEE = V(ART[0] + 1.62 * K, 0, ART[1] + 0.05), HOME = V(ART[0] - 0.95 * K, 0, ART[1] + 0.35 * K), sit = (v: T.Vector3) => v.setY(floor(v.x, v.z)); [POSE, SEE, HOME].forEach(sit)
    const SITE: [number, number, number] = [ART[0] + 0.45, floor(ART[0], ART[1]) + 0.22, ART[1]], WIDE = { turn: -6, pitch: 50, near: 0.33, high: 0.26, target: [MID[0], 0.9, MID[1] + 0.75] as [number, number, number] }
    return {
      seconds: END,
      cues: [
        ...beat(0.35, 0.26, 12, (i) => sound.note([64, 64, 67, 64, 69, 64, 67, 72, 64, 67, 69, 76][i], { voice: 'wood', dur: 0.1, vol: 0.15 })), [DRAWN, () => sound.tune('69:.5 76:1', { bpm: 210, voice: 'wood', vol: 0.12 })], ...taps, ...beat(GO, 1.6, 4, (i) => [[45, 52], [43, 50], [48, 55], [45, 52]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: 1.6, vol: 0.035 }))),
        [DONE + 0.2, () => sound.note(45, { voice: 'wood', dur: 0.4, vol: 0.3 })],
        [RED, () => { sound.hiss({ from: 1200, to: 350, dur: WET - RED, vol: 0.2 }); sound.glide(150, 420, { dur: WET - RED, vol: 0.05 }) }], ...beat(RED + 0.1, 0.24, 8, (i) => sound.note(STONES[i], { voice: 'glass', dur: 0.8, vol: 0.09 })), chord(sound, WET, [45, 57, 60, 64, 69], { dur: 1.6 }),
        ...beat(WET + 0.35, 0.3, 4, () => sound.note(40, { voice: 'wood', dur: 0.12, vol: 0.18 })), [LOOK + 0.3, () => sound.glide(190, 260, { dur: 0.35, vol: 0.09, type: 'sawtooth' })], [LOOK + 1.15, () => sound.tune('57:1 56:1', { bpm: 150, voice: 'brass', vol: 0.07 })], [LOOK + 1.95, () => { sound.hiss({ from: 700, to: 250, dur: 0.45, vol: 0.24 }); sound.glide(120, 65, { dur: 0.5, vol: 0.14, type: 'sawtooth' }) }],
        ...beat(FEE + 0.55, 0.2, 5, () => sound.hiss({ from: 2000, to: 1300, dur: 0.09, vol: 0.11 })), [FEE + 0.6, () => sound.tune('69:.5 72:.5 76:.5 81:2', { bpm: 210, voice: 'wood', vol: 0.12 })], chord(sound, FEE + 1.1, [45, 57, 61, 64, 69], { dur: 1.8 }),
      ],
      shots: seen(tall, [
        { at: 0, turn: 6, pitch: 27, near: 0.085, high: 0.09, target: SITE }, { at: DRAWN, turn: -4, pitch: 33, near: 0.1, high: 0.1, target: SITE }, { at: GO + 1.1, turn: -12, pitch: 34, near: 0.17, target: [MID[0] - W * 0.45, 0.9, MID[1] + 0.3] }, { at: 7.4, turn: -8, pitch: 38, near: 0.2, target: [MID[0] + W * 0.3, 0.9, MID[1] + 0.4] }, { at: DONE - 0.7, ...WIDE }, { at: WET + 0.3, ...WIDE },
        { at: LOOK, turn: 0, pitch: 29, near: 0.09, high: 0.09, target: SITE }, { at: FEE + 0.6, turn: -3, pitch: 29, near: 0.085, high: 0.09, target: SITE }, { at: FEE + 1.6, ...WIDE }, { at: END, ...WIDE },
      ]),
      light: (t) => ({ night: 0, ...SUNRISE, much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        const d = done(t), wash = lerp(-W - 0.4, W + 1.6, part(t, RED + 0.1, WET)); u.now.value = t; u.there.value = hold(t, 0, 0.3, END - 0.3, END); u.front.value = t > RED ? MID[0] + wash : -99; u.coat.value = ramp(t, RED + 0.7, WET)
        groups.forEach(({ own, starts, long }, i) => {
          const k = share(t, i), g = team[i], x = Math.min(long, k * long)
          // Each kneels below the point where the stone comes down. Finished, they step back and look.
          at(own, starts, x, p); put(p.x, p.y, 0, w); const back = ramp(t, DONE - 0.4 + 0.06 * i, DONE + 0.4 + 0.06 * i), mid = own.reduce((s, o) => s + o.at(0.5).x, 0) / own.length
          p.set(w.x - 0.05, 0, w.z + 0.25); put(mid, (tall && i < 4 ? page.strokes.filter((s) => s.letter < 4).reduce((m, s) => Math.min(m, s.at(0).y, s.at(1).y), 9) : -page.tall / 2) - 0.12, 0, w); p.lerp(w.setZ(w.z + 0.15).setY(0), back); g.position.set(p.x, floor(p.x, p.z), p.z); g.visible = t > 0 && t < END; g.scale.setScalar(0.85 * ramp(t, GO - 1, GO - 0.6) * (1 - ramp(t, END - 0.3, END)) + 0.001)
          const work = k > 0 && k < 1, h = work ? knock(t, i) : 0, joy = hold(t, WET, WET + 0.25, WET + 1, WET + 1.3) + hold(t, FEE + 1.1, FEE + 1.4, END, END + 1); g.rotation.y = Math.PI + 0.12 * Math.sin(i * 3 + t * 0.6); g.top.rotation.x = work ? 0.42 - 0.12 * h : 0.05; g.arms[1].rotation.x = work ? -0.75 - 1.2 * h : -0.3 - 2.4 * joy; g.arms[0].rotation.x = work ? -0.9 : -0.3 - 2.4 * joy; g.position.y += 0.07 * joy * Math.abs(Math.sin(t * 9 + i))
          for (let c = 0; c < 9; c++) { const n = i * 9 + c, f = ((hitAt(t, i) % 1) + c * 0.02) % 1; at(own, starts, x, p); put(p.x, p.y, 0.02, w); const a = c * 2.4 + i; w.x += Math.cos(a) * 0.34 * f; w.z += Math.sin(a) * 0.26 * f; w.y += 0.9 * f * (1 - f) * (0.5 + 0.5 * dice(c, i)); chips.put(n, w, q.setFromEuler(e.set(f * 7 + c, f * 5, 0)), work ? 1 - f : 0) }
        }); chips.send()

        // ---------- the master and his model ----------
        const busy = t < DRAWN - 0.25, tip = at(all, from, busy ? Math.max(0, d) : ART_LONG, p), hand = art(tip.x, tip.y, 0, w), rest = ramp(t, DRAWN - 0.25, DRAWN + 0.35); master.visible = t > 0 && t < END
        master.position.set(lerp(hand.x - 0.08 * K, HOME.x, rest), 0, lerp(hand.z + 0.3 * K, HOME.z, rest)); master.position.y = floor(master.position.x, master.position.z); const measure = hold(t, 1.2, 1.35, 1.75, 1.9), proud = hold(t, DRAWN, DRAWN + 0.3, GO + 0.6, GO + 1), offer = hold(t, FEE - 0.3, FEE, FEE + 1.5, FEE + 1.8), shrug = hold(t, LOOK + 2, LOOK + 2.2, FEE - 0.35, FEE - 0.1)
        master.scale.setScalar(K); master.rotation.y = lerp(Math.PI - 0.1, 1.45, Math.max(rest, measure)); master.top.rotation.x = busy ? 0.42 * (1 - measure) : 0; master.arms[1].rotation.x = busy && measure < 0.5 ? -0.75 - 1.1 * Math.abs(Math.sin(t * 12)) : -1.55 * measure - 2.6 * proud - 0.4 - 1.1 * offer; master.arms[0].rotation.x = -0.5 - 2.2 * proud * 0.6; master.arms.forEach((a, s) => { a.rotation.z = (s ? 1 : -1) * 0.9 * shrug }); master.top.position.y = 0.05 + 0.03 * shrug; master.head.rotation.z = 0.25 * shrug
        const walk = ramp(t, WET + 0.3, LOOK), belly = hold(t, LOOK + 0.95, LOOK + 1.25, LOOK + 1.7, LOOK + 1.95), glare = hold(t, LOOK + 1.95, LOOK + 2.1, FEE + 0.1, FEE + 0.4), eat = ramp(t, FEE + 0.4, FEE + 0.6)
        p.lerpVectors(POSE, SEE, walk); p.y = floor(p.x, p.z) + 0.02 * Math.abs(Math.sin(t * 10)) * (walk > 0 && walk < 1 ? 1 : 0); model.visible = t > 0 && t < END; model.position.copy(p)
        // It stands sideways as a model should, nose in the air. Afterwards it looks down at the work, back at its own belly, and up at the artist.
        const seen = ramp(t, LOOK - 0.3, LOOK + 0.1); model.rotation.y = lerp(0, Math.PI + 0.05, ramp(t, WET + 0.1, WET + 0.7)); model.head.rotation.set(0, 2.1 * belly, 0.28 * (1 - ramp(t, WET, WET + 0.4)) + 0.03 * Math.sin(t * 2) - 0.85 * seen * (1 - glare) * (1 - belly) * (1 - eat) - 0.35 * belly + 0.12 * eat * Math.sin(t * 16) + 0.12 * boing(t, LOOK + 1.95, 24, 5))
        const bite = ramp(t, FEE + 0.35, FEE + 0.65); stick.visible = t > FEE - 0.35 && t < END; w.set(0.2, 0.34, 0.03).multiplyScalar(K).add(master.position); p.set(SEE.x - 0.52 * K, floor(SEE.x, SEE.z) + 0.66 * K, SEE.z); stick.position.lerpVectors(w, p, bite); stick.position.y += 0.14 * hop(bite, 0, 1); stick.rotation.set(0.12 * Math.sin(t * 16) * bite, 1.2 * bite, -0.5 + 0.9 * bite); stick.scale.setScalar(pop(part(t, FEE - 0.35, FEE - 0.05)) * (1 - 0.35 * ramp(t, FEE + 0.9, FEE + 2)) + 0.001)

        // ---------- the paint goes over everything, and stays only where they carved ----------
        pots.forEach(({ g, d, b, lid }, i) => { const x = MID[0] + Math.min(W + 0.3, wash) + (i ? -0.55 : 0), z = MID[1] + LEAN * (x - MID[0]) - (page.tall * S) / 2 - 0.3 + (i ? 0.12 : 0), on = ramp(t, RED - 0.7, RED - 0.3) * (1 - ramp(t, WET + 0.6, WET + 0.9)); g.visible = on > 0.02; g.position.set(x, floor(x, z) + 0.14, z); g.rotation.set(0, 0.25, 0); g.scale.setScalar(on * 0.85 + 0.001); g.position.y += 0.04 * Math.abs(Math.sin(t * 12 + i)) * (t > RED && t < WET ? 1 : 0); d.arms.forEach((a) => (a.rotation.x = -1.35)); b.rotation.x = 1.0 * hold(t, RED, RED + 0.3, WET - 0.1, WET + 0.2); lid.visible = t < WET })
        for (let i = 0; i < splash.n; i++) { const k = (t * 1.6 + dice(i, 1)) % 1, x = MID[0] + wash + (dice(i, 2) - 0.5) * 0.9, z = MID[1] + LEAN * (x - MID[0]) - (page.tall * S) / 2 - 0.1 + page.tall * S * k; p.set(x, floor(x, z) + 0.05 + 0.5 * (1 - k) ** 3, z); splash.put(i, p, q.identity(), t > RED + 0.1 && t < WET && Math.abs(x - MID[0]) < W + 0.3 ? (1 - k) * (0.6 + dice(i, 4)) : 0) } splash.send()
      },
    }
  },
})

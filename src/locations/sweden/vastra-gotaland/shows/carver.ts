import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { ink } from '@/engine/landscape'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { NAME, county, glsl, isTall, quiet, repaint } from '../stage'

export const title = 'A stone ship sails off'

type P2 = [number, number]
const line = (...p: P2[]) => p, round = (x: number, y: number, r: number, from = 0, to = 360, k = 1): P2[] => Array.from({ length: 13 }, (_, i) => { const a = ((from + ((to - from) * i) / 12) * Math.PI) / 180; return [x + Math.cos(a) * r, y + Math.sin(a) * r * k] })
/** The pictures as they stand on the rocks of Tanum, in letters. What is after the bar moves by itself: arms, legs, crews. */
const SHIP = [line([-0.4, 0.19], [-0.37, 0.07], [-0.27, 0.0], [0.27, 0.0], [0.38, 0.07], [0.42, 0.21]), line([-0.31, 0.1], [0.32, 0.1]), ...[-0.18, -0.06, 0.06, 0.18].map((x) => line([x, 0], [x, 0.1]))], CREW = [-0.26, -0.17, -0.08, 0.01, 0.1, 0.19, 0.27].map((x) => line([x, 0.12], [x, 0.24]))
const BULL = [line([-0.2, 0.2], [0.18, 0.2], [0.24, 0.26]), line([0.24, 0.26], [0.33, 0.3], [0.31, 0.38]), line([0.24, 0.26], [0.22, 0.34], [0.27, 0.4]), line([-0.2, 0.2], [-0.27, 0.12])], LEGS = [-0.18, -0.12, 0.1, 0.16].map((x) => line([x, 0.2], [x, 0.0]))
const BODY = [line([0, 0.16], [0, 0.32]), round(0, 0.38, 0.03), line([0, 0.16], [-0.05, 0.08], [-0.05, 0]), line([0, 0.16], [0.05, 0.08], [0.05, 0])], ARMS = [line([0, 0.29], [-0.09, 0.33], [-0.11, 0.42]), line([0, 0.29], [0.09, 0.33], [0.11, 0.42])]
const WHEEL = [round(0, 0.2, 0.19)], SPOKES = [line([-0.19, 0.2], [0.19, 0.2]), line([0, 0.01], [0, 0.39])]

/** The rocks of Bohuslän, seen from the sea in the west, so that north is on the left. They run a little inland on the way south. */
const YAW = -74.6, SIZE = 0.83

export default defineFinale({
  text: 'The most common rock carving is no ship and no bull but a plain round hollow. Some are as big as half an apple, and there can be hundreds of them in one place. Nobody has yet worked out what they were for. We have a theory.',
  source: 'https://sv.wikipedia.org/wiki/H%C3%A4llristning',

  // A carver taps the last stroke of a ship beside the great rock of Tanum, and it sails off along the whole coast. Its keel scrapes the moss off the real rocks and leaves the name behind. Only the dots are missing, so he puts them in himself, and his daughter jumps the other two. She has the paint with her, and that is the mistake.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = isTall(), land = ground(), floor = (x: number, z: number) => Math.max(0.09, land.floor(x, z)), CARVED = 2.5, OFF = 3, MOORED = 10.2, DOT = 11.75, JUMP = 13.35, SPILL = 14.35, END = 18.2
    const word = tall ? NAME : NAME.replace('\n', ' '), wide = SIZE * (tall ? 7.22 : 13.1), a = (YAW * Math.PI) / 180, right = V(Math.cos(a), 0, -Math.sin(a)), up = V(-Math.sin(a), 0, -Math.cos(a)), C = V(-10.2, 0, -0.38).addScaledVector(up, tall ? 0.62 : 0)
    const name = onLand(stage, word, floor, { at: [C.x, C.z], wide, yaw: YAW }), W = name.wide, S = name.size, TOP = name.tall / 2, on = (x: number, y: number, z = 0, out = V()) => name.put(x, y, z, out), local = (x: number, z: number) => { const u = x - C.x, v = z - C.z; return [(u * right.x + v * right.z) / S, (u * up.x + v * up.z) / S] }, TURN = YAW - (tall ? 0 : 9), look = (x: number, y: number, h = 0): [number, number, number] => { const p = on(x, y); return [p.x, p.y + h, p.z] }

    // ---------- the rock itself: the ground of the county, with the moss scraped off and lines cut into it ----------
    const water = name.strokes.filter((s) => s.long > 0.1), dots = name.strokes.filter((s) => s.long <= 0.1), course = pen(water, 0.02), CUPS = 500, cut = ink([...water, ...dots], [...course.starts, ...dots.map((_, i) => CUPS + i)], W, name.tall + 0.5), map = county(stage)
    const uv = (c: string) => cut.uv(`(${c}).x`, `(${c}).y`), n = (v: number) => v.toFixed(4), u = { groove: { value: cut.map }, far: { value: 0 }, front: { value: 0 }, cups: { value: 0 }, red: { value: 0 } }, A = dots[0].at(0.5).lerp(dots[1].at(0.5), 0.5), O = dots[2].at(0.5).lerp(dots[3].at(0.5), 0.5), pour = V(O.x + 0.08, O.y + 0.02)
    map.aside((x, z) => { const [X, Y] = local(x, z); return Math.abs(X) < W / 2 + 0.9 && Y > -1.6 - TOP && Y < TOP + 0.95 ? 0 : -1 })
    const where = `vec2 o=w.xz-vec2(${n(C.x)},${n(C.z)}),l=vec2(dot(o,vec2(${n(right.x)},${n(right.z)})),dot(o,vec2(${n(up.x)},${n(up.z)})))/${n(S)};`
    // Two narrow inlets would cut a letter in half. The land rises here anyway.
    const clock = repaint(stage, map, 'gotaland carver', u, 'uniform sampler2D groove;uniform float far,front,cups,red;', `
      ${where}float g=ns(l*5.),g2=ns(l*17.);
      float bare=smoothstep(0.,.25,${n(W / 2 + 0.75)}+.3*g-abs(l.x))*smoothstep(0.,.2,${n(TOP + 0.62)}+.75*(g-.3)-l.y)*smoothstep(0.,.25,front+.35*g-l.x-${n(W / 2)});
      vec3 rock=mix(mix(${glsl('#94625a')},${glsl('#a87268')},g),${glsl('#82544e')},smoothstep(.6,.8,ns(l*vec2(1.2,3.)+4.)));c=mix(c,rock*(.8+.12*g2+.36*dot(c,vec3(.33))),bare*there);
      vec2 q=${uv('l+vec2(.012,.012)*(g2-.5)')};if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec2 k=texture2D(groove,q).rg;float cup=step(${CUPS - 10}.,k.g),mine=mix(step(k.g,far),step(k.g-${CUPS}.+.5,cups),cup)*there,half1=mix(.094,.112,cup)+.016*(g2-.5);
        c=mix(c,c*.6,mine*(1.-smoothstep(half1,half1+.035,k.r)));float wetness=smoothstep(0.,.25,red-length((l-vec2(${n(pour.x)},${n(pour.y)}))*vec2(1.,1.6)));c=mix(c,mix(${glsl('#fff0df')},${glsl('#ff3a14')},wetness),mine*(1.-smoothstep(half1-.018,half1,k.r)));}`, '', `${where}if(abs(l.x)<${n(W / 2 + 0.25)}&&l.y>${n(-TOP - 0.27)}+.09*sin(l.x*2.3)+.06*sin(l.x*5.9+1.)&&l.y<${n(TOP + 0.4)})transformed.y=max(transformed.y,mix(-.4,.085,there));`)

    { const pos: number[] = [], col: number[] = [], home: number[] = [], d = 0.1, hue = new T.Color(), shore = (x: number) => -TOP - 0.27 + 0.09 * Math.sin(x * 2.3) + 0.06 * Math.sin(x * 5.9 + 1), at = (x: number, z: number) => [x, Math.max(0.085, land.height(x, z)), z]
      for (let i = -58; i < 58; i++) for (let j = -9; j < 9; j++) { const q = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => { const x = ((i + a) * d) / S, o = on(x, lerp(shore(x) + 0.01, 0.9 / S + (tall ? 0.1 : 0), (j + b + 9) / 18)); return [o.x, o.z] }); if (q.every(([x, z]) => land.height(x, z) > 0.03)) continue; hue.set(['#d9a592', '#cf9a8a', '#e3b5a2'][Math.floor(dice(i, j) * 3)]); for (const k of [0, 1, 2, 1, 3, 2]) { pos.push(...at(q[k][0], q[k][1])); col.push(hue.r, hue.g, hue.b); home.push(0, 0, 0, -1) } }
      const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)).setAttribute('home', new T.Float32BufferAttribute(home, 4)); g.computeVertexNormals(); const m = new T.Mesh(g, clock.skin); m.userData.keep = m.userData.ghost = true; m.receiveShadow = true; root.add(m) }

    // ---------- the small pictures, which wake up ----------
    const sample = (ps: P2[][]) => ps.flatMap((p) => { const c = new T.Path(p.map(([x, y]) => new T.Vector2(x, y))), k = Math.max(2, Math.round(c.getLength() / 0.024)); return Array.from({ length: k + 1 }, (_, i) => c.getPointAt(i / k)) }), k0 = W / 13.1, DOCK = { x: -W / 2 - 0.5, y: TOP - 0.62 }
    const FIGS = [{ still: sample(SHIP), quick: sample(CREW), x: DOCK.x, y: DOCK.y, big: 0.95, kind: 'ship' }, ...([[BULL, LEGS, -4.75, 1.2, 'bull'], [BULL, LEGS, -3.95, 1, 'bull'], [BODY, ARMS, -2.9, 1.15, 'dance'], [BODY, ARMS, -2.5, 1.15, 'dance'], [BODY, ARMS, -2.1, 1.15, 'dance'], [WHEEL, SPOKES, 2.85, 1.1, 'wheel'], [BULL, LEGS, 4.2, 1.2, 'bull']] as const).map(([still, quick, x, big, kind]) => ({ still: sample([...still]), quick: sample([...quick]), x: x * k0, y: TOP + 0.14, big, kind: kind as string }))]
    const small = crowd(root, new T.SphereGeometry(1, 7, 4).scale(1, 0.3, 1), FIGS.reduce((s, f) => s + f.still.length + f.quick.length, 0), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1 })), PALE = new T.Color('#fff0df'), RED = new T.Color('#ff3a14'), hue = new T.Color(), run = (t: number) => 9 * part(t, SPILL + 0.3, SPILL + 1.9), red = (x: number, y: number, t: number) => hue.lerpColors(PALE, RED, ramp(run(t) - Math.hypot(x - pour.x, (y - pour.y) * 1.6), 0, 0.25))

    // ---------- the carver, and a daughter who is in charge of the paint ----------
    const SKIN = '#b07d4f', carver = doll(kit, root, '#9b7a4e', { skirt: '#9b7a4e', hair: '#5a3a26', skin: '#e8b48c' }), arms = [-1, 1].map((s) => limb(kit, carver, '#9b7a4e', s, 0.17, '#e8b48c')); kit.ball(carver, '#5a3a26', 0.055, 0, 0.385, 0.06, 0.06, 0.032); kit.box(carver, '#5a3a26', 0.19, 0.025, 0.19, 0, 0.17, 0); kit.ball(arms[1], '#6f7278', 0.045, 0.02, -0.2, 0.03, 0.035, 0.05); kit.ball(arms[0], '#8d9096', 0.026, -0.02, -0.2, 0.03, 0.05, 0.02)
    const girl = doll(kit, root, '#e8c98a', { skirt: '#e8c98a', hair: '#d9a441', skin: '#e8b48c' }), paws = [-1, 1].map((s) => limb(kit, girl, '#e8c98a', s, 0.17, '#e8b48c')); for (const s of [-1, 1]) kit.ball(girl, '#d9a441', 0.032, s * 0.09, 0.4, -0.03, 0.07); kit.box(girl, SKIN, 0.18, 0.022, 0.18, 0, 0.17, 0)
    const pail = kit.live(root); kit.lathe(pail, '#8a6238', [[0, 0], [0.075, 0], [0.095, 0.14], [0.085, 0.14], [0.08, 0.1], [0, 0.1]], 0, 0, 0, 12); const paint = kit.disk(pail, '#e0301a', 0.082, 0.012, 0, 0.1, 0, 0.084, 12); kit.ring(pail, '#5a3a26', 0.094, 0.007, 0, 0.11, 0).rotation.x = Math.PI / 2; const flood = kit.live(root); kit.ball(flood, '#e0301a', 0.17, 0, 0, 0, 0.02, 0.12); kit.ball(flood, '#e0301a', 0.1, 0.13, 0, 0.09, 0.018, 0.1); kit.ball(flood, '#e0301a', 0.09, -0.06, 0, -0.14, 0.018, 0.1)

    let cleared = false
    const p = V(), w = V(), q = new T.Quaternion(), first = water[0].at(0), last = water.at(-1)!.at(1), PORT = { x: last.x + 0.3, y: last.y + 1.16 }, /** The rotation.y of somebody who looks this way on the rock. */ to = (x: number, y: number) => Math.atan2(right.x * x + up.x * y, right.z * x + up.z * y)
    const far = (t: number) => pace(t, OFF + 0.9, MOORED - 0.8, 0.06) * course.long, sail = (t: number, out: T.Vector3) => { if (t < OFF + 0.9) { const k = ramp(t, OFF, OFF + 0.9); return out.set(lerp(DOCK.x, first.x, k), lerp(DOCK.y, first.y, k), 0) } if (t > MOORED - 0.8) { const k = ramp(t, MOORED - 0.8, MOORED); return out.set(lerp(last.x, PORT.x, k) + 0.75 * hop(k, 0, 1), lerp(last.y, PORT.y, k), 0) } return course.at(far(t), out) }
    const tok = (at: number, k: number, step = 0.21): Cue[] => beat(at, step, k, (i) => { sound.note(i % 2 ? 76 : 72, { voice: 'wood', dur: 0.06, vol: 0.2 }); sound.hiss({ from: 5200, to: 3000, dur: 0.05, vol: 0.09 }) })
    const chip = (at: number, where: T.Vector3, k: number, step = 0.21): Cue[] => beat(at, step, k, () => sparks.burst(where, { n: 5, colors: ['#f6e3d2', '#d9a592'], up: 0.7, speed: 0.35, size: 0.018 })), SONG = ['62:.5 65:.5 67:1', '69:.5 67:.5 65:1', '62:.5 65:.5 69:.5 72:.5', '70:.5 69:.5 67:1']
    const START = { x: DOCK.x - 0.08, y: DOCK.y - 0.3 }, WORK = { x: A.x, y: A.y - 0.3 }, HERS = { x: O.x, y: O.y + 0.05 }, WIDE = tall ? 0.235 : 0.31, mid = look(0.1, tall ? 0.6 : 0.75)
    return {
      seconds: END,
      cues: [
        ...tok(0.3, 10), ...chip(0.3, on(DOCK.x, DOCK.y, 0.05), 10), [CARVED + 0.05, () => sound.glide(180, 330, { dur: 0.5, type: 'triangle', vol: 0.12 })], [OFF, () => { sound.hiss({ from: 400, to: 1100, dur: 1, vol: 0.12 }); sound.note(50, { voice: 'brass', dur: 0.9, vol: 0.09 }) }],
        // Rowing music on a horn that only has a few notes, made up for this.
        ...beat(OFF + 0.8, 0.84, 8, (i) => { sound.tune(SONG[i % 4], { bpm: 143, voice: 'brass', vol: 0.06 }); sound.note([38, 38, 46, 45][i % 4], { voice: 'organ', dur: 0.8, vol: 0.06 }) }), ...beat(OFF + 0.8, 0.42, 15, (i) => { sound.note(i % 2 ? 45 : 38, { voice: 'wood', dur: 0.14, vol: 0.17 }); sound.hiss({ from: 900, to: 350, dur: 0.25, vol: 0.06 }) }),
        ...beat(OFF + 1, 0.12, 44, (i) => { sail(OFF + 1 + i * 0.12, w); sparks.burst(on(w.x, w.y, 0.05), { n: 3, colors: ['#f6e3d2', '#7f9a55'], up: 0.6, speed: 0.4, size: 0.022 }) }),
        [MOORED, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.25 })], [MOORED + 0.4, () => sound.tune('74:.7 71:1.2', { bpm: 220, voice: 'glass', vol: 0.09 })], ...beat(MOORED + 0.5, 0.12, 7, (i) => sound.note(60 + i * 2, { voice: 'wood', dur: 0.04, vol: 0.06 })),
        ...tok(DOT, 4, 0.17), ...chip(DOT, on(A.x, A.y, 0.05), 4, 0.17), ...[0, 0.4].flatMap((d, i): Cue[] => [[JUMP + d - 0.25, () => sound.glide(420 + i * 90, 700 + i * 90, { dur: 0.2, vol: 0.07 })], [JUMP + d, () => { sound.note(74 + i * 5, { voice: 'wood', dur: 0.1, vol: 0.26 }); sound.note(43, { voice: 'wood', dur: 0.12, vol: 0.2 }); sparks.burst(on(O.x, O.y, 0.05), { n: 8, colors: ['#f6e3d2', '#d9a592'], up: 0.8, speed: 0.5, size: 0.02 }) }]]),
        [SPILL - 0.05, () => sound.glide(900, 300, { dur: 0.35, vol: 0.09 })], [SPILL + 0.28, () => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.32 }); sound.hiss({ from: 700, to: 250, dur: 1.5, vol: 0.2 }); sparks.burst(on(pour.x, pour.y, 0.1), { n: 22, colors: ['#e0301a', '#e0452c'], up: 0.8, speed: 0.6, size: 0.03 }) }], ...beat(SPILL + 0.6, 0.12, 11, (i) => sound.note(86 - i * 2, { voice: 'glass', dur: 0.4, vol: 0.05 })),
        [SPILL + 2, () => sound.tune('62:.5 65:.5 69:.5 74:2', { bpm: 200, voice: 'brass', vol: 0.09 })], chord(sound, SPILL + 2.45, [38, 50, 57, 62, 65, 69], { dur: 1.4 }),
      ],
      shots: [
        { at: 0, turn: TURN - 6, pitch: 30, near: 0.075, target: look(DOCK.x + 0.25, DOCK.y, 0.12) }, { at: OFF - 0.1, turn: TURN - 4, pitch: 33, near: 0.085, target: look(DOCK.x + 0.45, DOCK.y, 0.1) }, { at: OFF + 1.7, turn: TURN, pitch: 44, near: 0.22, target: look(-W / 2 + 2, 0.2) }, { at: 6.6, turn: TURN, pitch: 49, near: WIDE, target: mid }, { at: MOORED + 0.3, turn: TURN, pitch: 49, near: WIDE, target: mid },
        { at: DOT - 0.1, turn: TURN - 3, pitch: 34, near: 0.09, target: look(A.x + 0.15, A.y - 0.2, 0.1) }, { at: DOT + 0.65, turn: TURN - 3, pitch: 34, near: 0.09, target: look(A.x + 0.3, A.y - 0.2, 0.1) }, { at: JUMP - 0.15, turn: TURN + 3, pitch: 32, near: 0.09, target: look(O.x, O.y - 0.15, 0.1) }, { at: SPILL + 0.4, turn: TURN + 3, pitch: 34, near: 0.09, target: look(O.x, O.y - 0.2, 0.08) }, { at: SPILL + 1.8, turn: TURN, pitch: 48, near: WIDE - 0.02, target: mid }, { at: END, turn: TURN, pitch: 47, near: WIDE - 0.03, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#6b86c4', '#ffc48e'], sun: '#ffd2a0', much: 0.6 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.3, END - 0.3, END); const d = far(t); u.far.value = t > OFF + 0.9 ? d - 0.05 : -1; sail(t, w); u.front.value = t < OFF ? 0.1 : Math.max(0.1, t > MOORED - 1.2 ? 99 : 0, ...[0, 0.2, 0.4, 0.7, 1].map((b) => sail(t - b, p).x + W / 2 + 0.3)); u.red.value = run(t); u.cups.value = [DOT + 0.18, DOT + 0.52, JUMP, JUMP + 0.4].filter((v) => t >= v).length
        // The pictures wake up when the ship has left.
        let i0 = 0; const awake = hold(t, MOORED - 1, MOORED - 0.4, END, END + 1), row = t * 7.5, shiver = 0.02 * Math.sin(t * 60) * hold(t, CARVED, CARVED + 0.15, OFF - 0.1, OFF + 0.1); sail(t, w)
        FIGS.forEach((f, k) => {
          const ship = f.kind === 'ship', born = ship ? 1 : ramp(u.front.value - W / 2 - f.x, 0, 0.5), x = ship ? w.x + shiver : f.x + (f.kind === 'bull' ? 0.1 * Math.sin(t * 0.9 + k) * awake : 0), y = (ship ? w.y + 0.02 * Math.sin(row) * (t > OFF ? 1 : 0) : f.y) + (f.kind === 'dance' ? 0.09 * Math.abs(Math.sin(t * 3.74 + k * 0.5)) * awake : 0), tilt = ship ? 0.1 * Math.sin(row * 0.5) * hold(t, OFF, OFF + 0.3, MOORED - 0.3, MOORED) : 0, c = Math.cos(tilt), sn = Math.sin(tilt), done = ship ? part(t, -0.6, CARVED) : 1
          const one = (v: T.Vector2, i: number, all: number, quick: boolean) => {
            let a = v.x * f.big, b = v.y * f.big
            if (quick) { if (ship) { const h = (v.y - 0.12) * f.big; a += h * 1.1 * Math.sin(row) * hold(t, OFF - 0.2, OFF, MOORED - 0.2, MOORED) + h * 0.7 * Math.sin(t * 8 + v.x * 9) * hold(t, SPILL + 1.6, SPILL + 2, END, END + 1) } else if (f.kind === 'bull') a += (0.2 - v.y) * 0.6 * Math.sin(t * 5 + (v.x > 0 ? 2 : 0) + k) * awake; else if (f.kind === 'dance') b += Math.max(0, Math.abs(v.x) - 0.08) * 3 * Math.sin(t * 7.5 + k * 1.5) * awake * 0.6; else if (f.kind === 'wheel') { const g = t * 0.9 * awake, h = (v.y - 0.2) * f.big; b = 0.2 * f.big + a * Math.sin(g) + h * Math.cos(g); a = a * Math.cos(g) - h * Math.sin(g) } }
            const gone = ship && i / all > done; on(x + a * c - b * sn, y + a * sn + b * c, ship ? 0.05 : 0.02, p); small.put(i0, p, q, gone ? 1e-4 : (0.019 + 0.005 * dice(i0)) * (ship ? 1.2 : 1) * born * S * 1.15); small.tint(i0++, ship && t < SPILL ? '#fff6e8' : red(x + a, y + b, t))
          }
          f.still.forEach((v, i) => one(v, i, f.still.length + f.quick.length, false)); f.quick.forEach((v, i) => one(v, f.still.length + i, f.still.length + f.quick.length, true))
        }); small.send()
        // The carver.
        const go = ramp(t, MOORED + 0.45, DOT - 0.1), hit = (t < CARVED - 0.1 ? Math.abs(Math.sin(((t - 0.3) / 0.21) * Math.PI)) : 0) + (t > DOT - 0.05 && t < DOT + 0.7 ? Math.abs(Math.sin(((t - DOT) / 0.17) * Math.PI)) : 0), right2 = 0.3 * ramp(t, DOT + 0.28, DOT + 0.36), arc = hop(go, 0, 1)
        on(lerp(START.x, WORK.x - 0.12, go) + right2 - 0.1 * arc, lerp(START.y, WORK.y, go) + 0.2 * arc, 0, carver.position); carver.position.y += 0.05 * Math.abs(Math.sin(t * 17)) * Math.min(1, arc * 2) + 0.07 * Math.abs(Math.sin((t - SPILL) * 7)) * hold(t, SPILL + 2, SPILL + 2.2, END, END + 1)
        const work = Math.max(1 - ramp(t, CARVED - 0.1, CARVED + 0.3), hold(t, DOT - 0.2, DOT, DOT + 0.7, DOT + 0.85)), gaze = hold(t, OFF, OFF + 0.4, MOORED + 0.3, MOORED + 0.5), scratch = hold(t, MOORED - 0.1, MOORED + 0.1, MOORED + 0.4, MOORED + 0.5), shock = hold(t, SPILL + 0.45, SPILL + 0.6, SPILL + 1.5, SPILL + 1.8), glad = ramp(t, SPILL + 1.9, SPILL + 2.2), away2 = ramp(t, DOT + 0.75, DOT + 1)
        const ahead = to(0.1, 1), side = to(1, 0.1); carver.rotation.set(0.35 * work, lerp(gaze > 0 && t > OFF + 0.5 ? side : go > 0 && go < 1 ? side : ahead, glad > 0 ? to(0.15, -1) : side, Math.max(away2, glad)), 0, 'YXZ'); carver.scale.setScalar(0.62); carver.scale.y *= 1 - 0.14 * work
        arms[1].rotation.set(-1.5 * work - 0.5 * hit - 2.7 * scratch - 2.6 * Math.max(shock, glad), 0, -0.5 * scratch - 0.35 * shock + 0.3 * glad); arms[0].rotation.set(-1.25 * work - 2.6 * Math.max(shock, glad) - 0.2, 0, 0.35 * shock - 0.3 * glad)
        // His daughter does hers with both feet.
        const jumps = hop(t, JUMP - 0.3, JUMP) + hop(t, JUMP + 0.1, JUMP + 0.4), over = ramp(t, JUMP + 0.12, JUMP + 0.38), gx = lerp(dots[2].at(0.5).x, dots[3].at(0.5).x, over) - 0.9 * (1 - ramp(t, MOORED + 0.6, JUMP - 0.35)) + 0.3 * ramp(t, SPILL + 0.1, SPILL + 0.35)
        on(gx, HERS.y - 0.03 + 0.1 * ramp(t, SPILL + 0.1, SPILL + 0.35), 0, girl.position); girl.position.y += 0.16 * jumps + 0.07 * Math.abs(Math.sin((t - SPILL) * 7 + 1)) * hold(t, SPILL + 2, SPILL + 2.2, END, END + 1); girl.scale.setScalar(0.5)
        girl.rotation.y = to(0.25, -1) + 0.3 * Math.sin(t * 1.3) * (1 - ramp(t, JUMP - 0.6, JUMP - 0.3)); const oops = hold(t, SPILL + 0.05, SPILL + 0.2, SPILL + 1.7, SPILL + 2), hip = ramp(t, SPILL + 2, SPILL + 2.3); paws.forEach((o, i) => o.rotation.set(-1.2 * (1 - ramp(t, SPILL - 0.05, SPILL + 0.05)) - 2.75 * Math.max(oops, hip), 0, (i ? -1 : 1) * (0.1 + 0.3 * oops - 0.5 * hip)))
        const tip = ramp(t, SPILL - 0.05, SPILL + 0.3), lying = on(pour.x + 0.02, pour.y - 0.02, 0.06, V()); w.set(0, 0.1, 0.13).applyAxisAngle(V(0, 1, 0), girl.rotation.y).add(girl.position); pail.position.lerpVectors(w, lying, tip); pail.position.y += 0.15 * hop(tip, 0, 1); pail.rotation.set(1.6 * tip, girl.rotation.y, 0.3 * tip, 'YXZ'); paint.visible = tip < 0.5; pail.scale.setScalar(0.62)
        flood.visible = t > SPILL + 0.28; const wet = ramp(t, SPILL + 0.28, SPILL + 0.7); on(pour.x, pour.y - 0.14, 0.02, flood.position); flood.scale.setScalar(wet * (1 - 0.5 * ramp(t, SPILL + 0.9, SPILL + 2)) + 0.01)
        if (!cleared) cleared = quiet(stage, (x, z) => { const [X, Y] = local(x, z); return Math.abs(X) < W / 2 + 0.8 && Y > -1.7 && Y < TOP + 0.7 })
      },
    }
  },
})

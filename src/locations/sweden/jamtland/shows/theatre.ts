import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Stroke } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, follow, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { HOUSE, ROUND_D, TREE, arch, bedding, clear, county, isTall, repaint, seen, spelt, trace } from '../stage'

export const title = 'The river gets away'
/** On the rocks beside the fall, between the road and the railway. */
const STAND = [12.25, 2.63] as const, SIZE = 0.5

export default defineFinale({
  text: 'The night the river took the wrong way is now a play, about Wild Huss, and it is acted at the dead waterfall itself. The audience sit on a big platform that turns to follow the story. It was built in 1993, and what turns it is the motor of a power shovel.',
  source: 'https://adventuresweden.com/?p=3321',

  // Seen from the east. Wild Huss digs a small ditch at the real Dead Fall. The river likes it, leaves its bed, and chases him over the road and northwards through the whole name. The audience turn with him, and the river leaves him one dry spot to bow on.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = isTall(), field = ground(), CUT = 2.7, GO = 3.6, DONE = 8.8, LEAP = 9.4, BOW = 10.8, END = 14.6
    clear(stage, [9.2, -9.5, 15.5, 2.5]); const land = county(stage)
    const page = onLand(stage, spelt(tall), land.ground, tall ? { at: [13, -2.6], wide: 4.7, yaw: 90, own: ROUND_D } : { at: [12.95, -3.6], wide: 10.2, yaw: 90, own: ROUND_D }), /** Taller than wide, because it is seen from low down. */ flat = { ...page, put: (x: number, y: number, z = 0, out = V()) => page.put(x, y * 1.28, z, out) }, S = flat.size, line = pen(flat.strokes, 0.4)
    // From the river in the Dead Fall to where the first letter begins.
    const j0 = flat.put(flat.strokes[0].at(0).x, flat.strokes[0].at(0).y), way = new T.CatmullRomCurve3([V(10.78, 0, 2.35), V(11.1, 0, 1.95), V((11.1 + j0.x) / 2 + 0.1, 0, (1.95 + j0.z) / 2 + 0.12), V(j0.x, 0, j0.z)]), LONG0 = way.getLength() / S, lead: Stroke = { letter: -1, long: LONG0, at: (k) => { const v = way.getPointAt(k); return new T.Vector2(v.x, v.z) }, way: (k) => { const v = way.getTangentAt(k); return new T.Vector2(v.x, v.z) } }
    const dry = trace([...flat.strokes.flatMap((s) => Array.from({ length: Math.ceil(s.long / 0.03) + 1 }, (_, k): [number, number, number] => { const o = s.at(Math.min(1, (k * 0.03) / s.long)), v = flat.put(o.x, o.y); return [v.x, v.z, 0] })), ...way.getSpacedPoints(60).map((v): [number, number, number] => [v.x, v.z, 0])], 0.75), { bed, floor } = bedding(land, dry.near, 0.85, 0.28, 0.7), u = { bed, there: { value: 0 } }
    const put = (x: number, y: number, z: number, out = V()) => { flat.put(x, y, 0, out); return out.setY(Math.max(floor(out.x, out.z), (field.near(out.x, out.z, 0.05)?.l.y ?? 0) + 0.01) + z * S) }, putLead = (x: number, y: number, z: number) => V(x, Math.max(floor(x, y), field.clear(x, y) < 0 ? floor(x, y) + 0.05 : 0) + z * S, y), name = { ...flat, put: (x: number, y: number, z = 0, out = V()) => put(x, y, z, out) }
    land.aside((x, z, kind) => (kind === TREE || kind === HOUSE) && (dry.near(x, z) < 0.45 || Math.hypot(x - STAND[0], z - STAND[1]) < 0.95) ? 0 : -1)
    repaint(stage, land, 'jamtland theatre', u, { head: 'uniform sampler2D bed;uniform float there;', shape: 'vec2 at=home.z==1.||home.z==3.?home.xy:w.xz;w.y+=(texture2D(bed,uvOf(at)).r-.5)*2.*there;if(home.w>=0.)w.y-=1.4*there;' })
    const time = { value: 0 }, wild = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { time }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: 'uniform float time;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float s=.6*n(vec2(w.x*7.-time*2.,w.z*6.+time*3.))+.4*n(vec2(w.x*15.,w.z*13.+time*7.));gl_FragColor=vec4(mix(mix(vec3(.05,.27,.50),vec3(.12,.44,.70),smoothstep(.2,.6,s)),vec3(.86,.96,1.),smoothstep(.68,.8,s)),1.);}' })
    const layer = (m: T.Material, half: number, z: number) => { const a = band(root, [lead], [0], m, { half: half * S, z, put: putLead, step: 0.03 }), b = band(root, flat.strokes, line.starts, m, { half, z, put }); return { shown(d: number) { a.shown(d); b.shown(d > LONG0 ? d - LONG0 : -1) } } }
    const bank = layer(new T.MeshStandardMaterial({ color: '#a98450', side: T.DoubleSide }), 0.12, 0.02), foam = layer(new T.MeshStandardMaterial({ color: '#e4f5fb', side: T.DoubleSide }), 0.09, 0.032), water = layer(wild, 0.073, 0.044)

    // ---------- Huss ----------
    const BIG = 0.85, huss = kit.live(root), man = doll(kit, huss, '#3d5a86', { hat: '#2b2a30', tall: true, trousers: '#e2d6b8', hair: '#8a4a2a', scarf: undefined }), arms = [-1, 1].map((s) => limb(kit, man, '#3d5a86', s)), legs = [-1, 1].map((s) => { const l = kit.live(man, s * 0.05, 0.17, 0); kit.rod(l, '#e2d6b8', [0, 0, 0], [0, -0.13, 0], 0.036); kit.box(l, '#2b2a30', 0.06, 0.05, 0.11, 0, -0.18, 0.02); return l }), tails = kit.live(man, 0, 0.24, -0.08); for (const s of [-1, 1]) kit.box(tails, '#33496e', 0.07, 0.19, 0.02, s * 0.045, -0.19, 0); kit.box(man, '#ffffff', 0.07, 0.07, 0.02, 0, 0.3, 0.075)
    const spade = kit.live(arms[1], 0.02, -0.18, 0); kit.rod(spade, '#a97b4c', [0, 0.14, 0], [0, -0.22, 0.04], 0.013); kit.box(spade, '#5d646b', 0.09, 0.12, 0.014, 0, -0.33, 0.05)
    const drops = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.07)), 84); for (let i = 0; i < drops.n; i++) drops.tint(i, ['#ffffff', '#cfeefa', '#5fb4e2'][i % 3])

    // ---------- the audience, on its big turntable ----------
    const base = kit.live(root, STAND[0], land.ground(...STAND) - 0.02, STAND[1]), y0 = 0.3; base.scale.setScalar(SIZE); kit.disk(base, '#6e6a68', 1.3, 0.55, 0, -0.33, 0, 1.25, 36); kit.ring(base, '#4a4a50', 1.24, 0.03, 0, y0 - 0.08, 0).rotation.x = Math.PI / 2
    const table = kit.live(base, 0, y0, 0); kit.disk(table, '#b98a58', 1.22, 0.06, 0, -0.05, 0, 1.22, 36); for (let i = 0; i < 3; i++) kit.box(table, ['#a5794b', '#97693f', '#8a5f3a'][i], 1.75, 0.1 + i * 0.16, 0.34, 0, 0, 0.02 + i * 0.36)
    const engine = kit.live(table, 1.0, 0.01, -0.35); kit.box(engine, '#f0b52a', 0.26, 0.2, 0.3); kit.disk(engine, '#33353c', 0.025, 0.16, 0.05, 0.2, -0.06)
    const COATS = ['#c8553c', '#3f78b5', '#e2a93a', '#4f8a5a', '#8a5a9a', '#e8e0d0'], seats = Array.from({ length: 24 }, (_, i) => ({ x: -0.77 + (i % 8) * 0.22, row: Math.floor(i / 8), hue: COATS[Math.floor(dice(i, 3) * 6)] })), folk = COATS.map((c, k) => crowd(base, mould((g) => { doll(kit, g, c, { hair: ['#6d4630', '#e2c069', '#c9c2b6', '#3a2a24'][k % 4], hat: k === 2 ? '#f4f1ea' : undefined }) }), 24)), hands = crowd(base, mould((g) => kit.ball(g, '#f0c09a', 0.034)), 48)
    // The one who has seen where the water went.
    const fish = kit.live(root); kit.ball(fish, '#c9d3dc', 0.13, 0, 0, 0, 0.055, 0.04); kit.ball(fish, '#e58a78', 0.1, 0, -0.022, 0, 0.04, 0.036); const fin = kit.cone(fish, '#8d9aa6', 0.065, 0.1, -0.19, 0, 0, 4); fin.rotation.z = -Math.PI / 2; fin.scale.z = 0.35; kit.ball(fish, '#1c1a20', 0.012, 0.09, 0.015, 0.034)

    const q = new T.Quaternion(), e = new T.Euler(), p = V(), w = V(), z = line.at(line.long, V()), last = name.put(z.x, z.y), D = name.strokes[name.strokes.length - 1], ISLE = (() => { const a = D.at(0.02), b = D.at(0.36); return name.put((a.x + b.x) / 2 + 0.03, 0) })()
    const ALL = LONG0 + line.long, flood = (t: number) => pace(t, GO, DONE, 0.05) * ALL, LEAD = (t: number) => 0.34 + 0.16 * Math.sin(t * 2.3), along = (d: number, out = V()) => { if (d < LONG0) { way.getPointAt(Math.max(0, d / LONG0), out); return out.setY(floor(out.x, out.z) + 0.03) } line.at(d - LONG0, out); return name.put(out.x, out.y, out.z, out) }, man3 = (t: number, out = V()) => along(Math.min(ALL, flood(t) + LEAD(t)), out)
    const START = along(LONG0 * 0.3), step = (x: T.Vector3, y: T.Vector3) => Math.atan2(y.x - x.x, y.z - x.z), dug = () => LONG0 * 0.26
    const hops = line.starts.slice(1).map((d) => { let t = GO; while (flood(t) + LEAD(t) < d + LONG0) t += 0.02; return t }), clap = (at: number, n: number): Cue[] => beat(at, 0.075, n, (i) => sound.hiss({ from: 2500 - (i % 3) * 300, to: 1500, dur: 0.06, vol: 0.055 })), DIG = [0.35, 0.95, 1.55, 2.15]
    const WIDE: [number, number, number] = tall ? [12.7, 0.5, -2.3] : [12.3, 0.6, -3.2]
    return {
      seconds: END,
      cues: [
        ...DIG.flatMap((t, i): Cue[] => [[t + 0.12, () => { sound.hiss({ from: 900, to: 300, dur: 0.16, vol: 0.16 }); sound.note(43 + i * 2, { voice: 'wood', dur: 0.12, vol: 0.12 }) }], [t + 0.35, () => sparks.burst(START.clone().add(V(-0.2, 0.2, 0.1)), { n: 9, colors: ['#e6cb8f', '#c9a663'], up: 1.5, speed: 0.8, size: 0.04 })]]),
        [CUT, () => { sound.glide(500, 900, { dur: 0.2, vol: 0.06 }); sound.hiss({ from: 1800, to: 900, dur: 0.9, vol: 0.07 }) }], [CUT + 0.55, () => sound.note(76, { voice: 'wood', dur: 0.1, vol: 0.12 })],
        [GO, () => { sound.hiss({ from: 200, to: 1300, dur: 2.2, vol: 0.3 }); sound.note(33, { voice: 'wood', dur: 0.6, vol: 0.4 }) }], ...beat(GO + 1.8, 1.3, 3, () => sound.hiss({ from: 500, to: 1100, dur: 1.5, vol: 0.16 })),
        // A chase, in quick feet.
        ...beat(GO + 0.1, 0.13, 39, (i) => sound.note([57, 60, 64, 60, 58, 61, 64, 61][i % 8] + (Math.floor(i / 16) % 2) * 2, { voice: 'wood', dur: 0.07, vol: i % 4 ? 0.08 : 0.15 })), ...hops.map((t): Cue => [t, () => sound.glide(320, 620, { dur: 0.16, vol: 0.05 })]),
        ...beat(GO + 0.8, 1.6, 3, () => sound.glide(82, 74, { dur: 0.9, vol: 0.05, type: 'sawtooth' })),
        [LEAP, () => sound.glide(300, 700, { dur: 0.4, vol: 0.08 })], [LEAP + 0.55, () => { sound.note(48, { voice: 'wood', dur: 0.2, vol: 0.25 }); sparks.burst(ISLE, { n: 12, colors: ['#e6cb8f'], up: 0.9, size: 0.04 }) }], [BOW - 0.4, () => sound.glide(82, 60, { dur: 0.8, vol: 0.06, type: 'sawtooth' })],
        ...clap(BOW + 0.2, 34), [BOW + 0.2, () => sound.tune('67:.5 72:.5 76:.5 79:1 77:.5 76:.5 74:.5 72:2', { bpm: 200, voice: 'brass', vol: 0.08 })], chord(sound, BOW + 2.2, [48, 55, 60, 64, 67], { dur: 1.6 }), [BOW + 1.35, () => sound.glide(700, 300, { dur: 0.3, vol: 0.07 })], [BOW + 1.75, () => { sound.note(55, { voice: 'wood', dur: 0.12, vol: 0.3 }); sound.hiss({ from: 1500, to: 700, dur: 0.15, vol: 0.12 }) }],
      ],
      shots: seen(tall, [
        { at: 0, turn: 66, pitch: 27, near: 0.12, target: [START.x + 0.3, START.y + 0.25, START.z] }, { at: CUT + 0.6, turn: 74, pitch: 27, near: 0.11, target: [START.x + 0.3, START.y + 0.2, START.z] },
        ...follow((t) => man3(t), GO + 0.4, 5.6, (t) => ({ turn: 84, pitch: lerp(29, 40, part(t, GO, 5.6)), near: lerp(0.12, 0.24, part(t, GO, 5.6)), off: [-0.1, 0.1, -0.2] })),
        { at: 6.9, turn: 84, pitch: 42, near: 0.305, high: 0.2, target: WIDE }, { at: DONE - 0.4, turn: 84, pitch: 42, near: 0.305, high: 0.2, target: WIDE }, { at: LEAP + 0.3, turn: 80, pitch: 30, near: 0.13, target: [ISLE.x, ISLE.y + 0.3, ISLE.z + 0.35] }, { at: BOW + 2, turn: 78, pitch: 29, near: 0.12, target: [ISLE.x, ISLE.y + 0.3, ISLE.z + 0.35] }, { at: BOW + 3, turn: 84, pitch: 42, near: 0.305, high: 0.2, target: WIDE }, { at: END, turn: 84, pitch: 41, near: 0.31, high: 0.2, target: WIDE },
      ]),
      light: (t) => ({ night: 0.12 * hold(t, 0, 1, END - 1, END), sky: ['#7a9fd0', '#ffd9a0'], sun: '#ffd8a0', much: 0.7 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        time.value = t; u.there.value = hold(t, 0, 0.5, END - 0.12, END); const d = t < GO ? dug() * part(t, CUT, GO) || -1 : Math.max(dug(), flood(t)); bank.shown(t < GO ? Math.max(0.01, dug() * part(t, 0.2, CUT - 0.2)) : d + 0.04); foam.shown(d); water.shown(d - 0.03)
        // The head of the river: it does not flow, it jumps.
        for (let i = 0; i < drops.n; i++) {
          const back = 0.5 * dice(i, 1) ** 1.5, x = d - back, spin = dice(i, 2) * TAU + t * 7, r = 0.05 + 0.05 * dice(i, 3)
          if (t < GO || x < dug() || t > DONE + 0.6) { drops.put(i, p.set(0, 0, 0), q.identity(), 0); continue }
          along(x, p); p.x += Math.cos(spin) * r * S; p.z += Math.sin(spin) * r * S; p.y += (0.04 + 0.13 * Math.abs(Math.sin(spin * 1.3)) * (1 - back)) * S; drops.put(i, p, q.identity(), (1.35 - back) * (1 - ramp(t, DONE, DONE + 0.6)))
        } drops.send()
        const runs = t > GO && t < DONE, dig = DIG.reduce((s, a) => s + hop(t, a, a + 0.5), 0), leap = part(t, LEAP, LEAP + 0.55)
        if (t < GO) { huss.position.copy(START); huss.position.x += 0.06 * Math.sin(part(t, CUT + 0.5, GO) * 30) * hold(t, CUT + 0.8, CUT + 0.9, GO, GO + 0.1); huss.rotation.y = lerp(-0.7, 1.5, hold(t, CUT + 0.35, CUT + 0.55, GO, GO + 0.2)) }
        else if (t < LEAP) { man3(t, p); if (t < GO + 0.4) p.lerpVectors(START, p.clone(), part(t, GO, GO + 0.4)); if (flood(t) + LEAD(t) >= ALL) p.lerp(w.copy(last).add(V(0.3, 0, -0.1)), ramp(t, DONE - 0.6, DONE)); huss.position.copy(p); if (runs) { man3(t + 0.05, w); if (w.distanceToSquared(p) > 1e-6) huss.rotation.y = step(p, w) } else huss.rotation.y = -0.6 }
        else { arch(w.copy(last).add(V(0.3, 0, -0.1)), ISLE, leap, 0.75, huss.position); huss.rotation.y = lerp(-0.6, Math.PI / 2, ramp(t, LEAP + 0.5, BOW - 0.4)) }
        if (t >= DONE && t < LEAP) huss.rotation.y = -0.6
        const beatNow = t * 21, bow = hold(t, BOW, BOW + 0.35, BOW + 0.75, BOW + 1.05) + hold(t, BOW + 2.2, BOW + 2.5, BOW + 2.9, BOW + 3.2), aghast = hold(t, CUT + 0.55, CUT + 0.75, GO, GO + 0.2), go = runs || (leap > 0 && leap < 1)
        man.position.y = runs ? 0.045 * Math.abs(Math.sin(beatNow)) : 0; man.rotation.x = 0.25 * dig + (runs ? 0.22 : 0) + 0.85 * bow; legs.forEach((l, i) => { l.rotation.x = go ? 1.1 * Math.sin(beatNow + i * Math.PI) : 0 }); tails.rotation.x = go ? -1.1 + 0.2 * Math.sin(t * 25) : -0.1 - 0.3 * bow
        arms[0].rotation.x = go ? -2.5 + 0.5 * Math.sin(beatNow) : -0.9 * dig - 1.9 * aghast - 0.4 * bow; arms[1].rotation.x = go ? -2.6 - 0.5 * Math.sin(beatNow) : -0.35 - 0.8 * dig + 0.35 * bow; spade.rotation.x = go ? 2.6 : 0.4; huss.scale.setScalar(BIG)
        // They follow him round, and the platform groans.
        const turn = t < DONE ? Math.atan2(huss.position.x - STAND[0], STAND[1] - huss.position.z) : lerp(Math.atan2(last.x - STAND[0], STAND[1] - last.z), Math.atan2(ISLE.x - STAND[0], STAND[1] - ISLE.z), ramp(t, LEAP, BOW)), yaw = -turn + 0.02 * boing(t, BOW, 12, 2); table.rotation.y = yaw; engine.position.y = 0.01 + 0.008 * Math.sin(t * 40); const cheer = hold(t, BOW + 0.1, BOW + 0.4, END - 0.3, END), gasp = hold(t, GO, GO + 0.15, GO + 0.6, GO + 0.9)
        const seen = COATS.map(() => 0), c = Math.cos(yaw), n = Math.sin(yaw)
        seats.forEach(({ x, row, hue }, i) => {
          const sz = 0.02 + row * 0.36 + 0.02, up = 0.1 + row * 0.16 - 0.03 + (0.1 + 0.03 * Math.sin(i)) * cheer * Math.abs(Math.sin(t * 8 + i * 0.9)) + 0.08 * gasp, k = COATS.indexOf(hue); p.set(x * c + sz * n, y0 + up, -x * n + sz * c); q.setFromEuler(e.set(0, yaw + Math.PI, 0)); folk[k].put(seen[k]++, p, q, 0.68)
          for (const s of [-1, 1]) { const apart = 0.03 + 0.035 * Math.abs(Math.sin(t * 19 + i)), hx = x + s * apart, hz = sz - 0.08; w.set(hx * c + hz * n, y0 + up + 0.36, -hx * n + hz * c); hands.put(i * 2 + (s + 1) / 2, w, q, cheer) }
        }); folk.forEach((f, k) => { for (let i = seen[k]; i < f.n; i++) f.put(i, p, q, 0); f.send() }); hands.send()
        // A salmon, for the leading man.
        const f = part(t, BOW + 1.2, BOW + 1.75), hat = w.copy(ISLE).add(V(0, 0.76 * BIG, 0)); fish.visible = f > 0 && t < END; if (f < 1) { arch(V(ISLE.x + 0.1, ISLE.y, ISLE.z + 0.75), hat, f, 0.6, fish.position); fish.rotation.set(0, Math.PI, f * 5) } else { fish.position.copy(hat).add(V(0, 0.01 * Math.sin(t * 30) - 0.34 * bow, 0.33 * bow)); fish.rotation.set(0.85 * bow, 0.3, 0.3 * Math.sin(t * 24) * (1 - 0.7 * ramp(t, BOW + 2, BOW + 3))) } fish.scale.setScalar(1.25 * BIG * pop(part(t, BOW + 1.2, BOW + 1.35)) || 0.01)
      },
    }
  },
})

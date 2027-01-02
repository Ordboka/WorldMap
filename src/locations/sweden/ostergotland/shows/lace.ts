import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale } from '@/engine/party'
import { beat, chord, crowd, mould, pace, pen } from '@/engine/stagecraft'
import { rowboat, show } from '../../shared'
import { ground } from '../ground'
import { V, letters, person, quiet, site } from '../stage'

export const title = 'Lace on Lake Vättern'

export default defineFinale({
  text: 'In the 1700s nearly every home in Vadstena and the country around it had a woman making lace. It was so fine that people called it Flanders style. Pedlars carried it all over Sweden, and people of every rank bought it.',
  source: 'https://ikfoundation.org/itextilis/lacemakers-and-handicraft-1750-1775.html',

  // Early in the morning four boats lie off the castle of Vadstena, on the real lake. In every stern somebody makes lace, and it is laid on the lake. A cat has come along for the bobbins, and gets something else.
  show(stage) {
    const { kit, root, sound, sparks } = stage
    const land = ground(), /** The boat with the cat in it, right in front of the castle. */ TOM = 1, LAKE = (land.near(-13.6, -3.2)?.l.y ?? 0.25) + 0.045, GO = 2.4, DONE = 10.6, BACK = 12.2, SNIP = 13.1, RUFF = 13.7, END = 18.4, at = site(stage, { at: [-13.55, -3.05], wide: 12.3, yaw: -110, level: LAKE }), UNIT = 0.145

    // ---------- the lace ----------
    const crews = [0, 1, 2, 3].map((i) => { const strokes = letters(at.strokes, i * 3, i * 3 + 2), line = pen(strokes, 0.02); return { i, strokes, line, bits: strokes.flatMap((s, k) => dots([s], UNIT).map((d, n, all) => ({ ...d, at: line.starts[k] + ((n + 0.5) / all.length) * s.long }))) } })
    const bits = crews.flatMap((c) => c.bits.map((b) => ({ ...b, c }))), white = '#ffffff', W = 0.092, L = UNIT / 2
    const motif = mould((g) => {
      const thread = (x: number, z: number, u: number, v: number, w: number) => { const d = Math.hypot(u - x, v - z), m = kit.box(g, white, d, 0.012, w, (x + u) / 2, 0, (z + v) / 2); m.rotation.y = -Math.atan2(v - z, u - x) }
      for (const s of [-1, 1]) { thread(-L * 1.15, s * W, L * 1.15, s * W, 0.022); thread(-L, -s * W, 0, 0, 0.016); thread(0, 0, L, s * W, 0.016); thread(-L, 0, 0, s * W, 0.012); thread(0, s * W, L, 0, 0.012); const p = kit.ring(g, white, 0.022, 0.006, 0, 0.006, s * (W + 0.026)); p.rotation.x = Math.PI / 2 }
      const o = kit.ring(g, white, 0.032, 0.01, 0, 0.008, 0); o.rotation.x = Math.PI / 2
    }), lace = crowd(root, motif, bits.length, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: '#ffffff', emissiveIntensity: 0.22 }))

    // ---------- the boats: one rows, one makes lace ----------
    const COATS = ['#c8553c', '#3f6f9f', '#4f7a5a', '#8a5fa8'], cloth = ['#2f4f86', '#6f3a4a', '#2f4f86', '#4a5a3c']
    const boats = crews.map((c, i) => {
      const b = rowboat(kit, root, ['#a8663c', '#7a8f9a', '#b5563c', '#6f8a5a'][i], 1.0), rower = person(kit, b, ['#f2ead8', '#5a7a9a', '#d9b45a', '#e8dfc8'][i], { hat: '#d9c48a', hair: '#8a5a34', trousers: '#3a4660' }, 0.62), maker = person(kit, b, COATS[i], { scarf: '#fbf6ea', skirt: cloth[i], hair: '#c9a25a' }, 0.62)
      rower.g.position.set(0.16, 0.05, 0); rower.g.rotation.y = -Math.PI / 2; maker.g.position.set(-0.12, 0.06, 0); maker.g.rotation.y = -Math.PI / 2
      const oars = [-1, 1].map((s) => { const o = kit.live(b, 0.05, 0.17, s * 0.17); kit.rod(o, '#c9a06a', [0, 0, -s * 0.12], [0, 0, s * 0.4], 0.011); kit.box(o, '#c9a06a', 0.05, 0.012, 0.13, 0, -0.006, s * 0.42); return o })
      // The cushion with its roll, the pattern, the pins, and a dozen bobbins on their threads.
      const pad = kit.live(b, -0.33, 0.17, 0); kit.box(pad, '#9a6f45', 0.2, 0.03, 0.25, 0, -0.03, 0); kit.ball(pad, '#2f5f9a', 0.1, 0, 0, 0, 0.055, 0.12); const roll = kit.live(pad, -0.02, 0.055, 0); kit.rod(roll, '#23497c', [0, 0, -0.105], [0, 0, 0.105], 0.042); for (let k = 0; k < 4; k++) kit.rod(roll, '#fff3d0', [Math.cos(k * 1.57) * 0.043, Math.sin(k * 1.57) * 0.043, -0.05], [Math.cos(k * 1.57) * 0.043, Math.sin(k * 1.57) * 0.043, 0.05], 0.008)
      const bobbins = Array.from({ length: 8 }, (_, k) => { const o = kit.live(pad, 0.03, 0.05, 0); kit.rod(o, '#ffffff', [0, 0, 0], [0.07, 0, 0], 0.003); kit.rod(o, '#c98f4c', [0.07, 0, 0], [0.13, 0, 0], 0.009); kit.ball(o, k % 2 ? '#e2503c' : '#f2c230', 0.014, 0.135, 0, 0); return o })
      const strip = kit.live(pad, -0.06, 0.045, 0); kit.rod(strip, '#ffffff', [0, 0, -0.045], [-0.2, -0.17, -0.045], 0.008); kit.rod(strip, '#ffffff', [0, 0, 0.045], [-0.2, -0.17, 0.045], 0.008); for (let k = 0; k < 6; k++) kit.rod(strip, '#ffffff', [-k * 0.036, -k * 0.031, k % 2 ? 0.045 : -0.045], [-(k + 1) * 0.036, -(k + 1) * 0.031, k % 2 ? -0.045 : 0.045], 0.007)
      b.scale.setScalar(0.72); return { ...c, b, rower, maker, oars, bobbins, roll, strip }
    })
    // ---------- the cat ----------
    const cat = kit.live(boats[TOM].b, -0.31, 0.2, -0.16), fur = '#e08a3c', cream = '#fbeeda'; kit.lathe(cat, fur, [[0, 0], [0.072, 0], [0.074, 0.05], [0.045, 0.13], [0, 0.15]], 0, 0, 0, 12); kit.ball(cat, cream, 0.04, 0, 0.07, 0.042, 0.055, 0.025); for (const s of [-1, 1]) kit.ball(cat, cream, 0.022, s * 0.03, 0.014, 0.062, 0.016, 0.03)
    const head = kit.live(cat, 0, 0.17, 0.012); kit.ball(head, fur, 0.062, 0, 0.02, 0, 0.054, 0.052); kit.ball(head, cream, 0.028, 0, 0.004, 0.04, 0.02, 0.02); kit.ball(head, '#c8553c', 0.008, 0, 0.014, 0.06); for (const s of [-1, 1]) { const e = kit.cone(head, fur, 0.024, 0.045, s * 0.036, 0.058, 0, 4); e.rotation.z = -s * 0.25; kit.ball(head, '#d9e86a', 0.013, s * 0.024, 0.03, 0.043); kit.ball(head, '#1d1a22', 0.007, s * 0.024, 0.03, 0.053); kit.rod(head, cream, [s * 0.02, 0.006, 0.055], [s * 0.075, 0.012, 0.045], 0.002) } for (const x of [-0.018, 0, 0.018]) kit.box(head, '#b5642a', 0.007, 0.03, 0.02, x, 0.052, 0.022)
    const lids = kit.live(head); for (const s of [-1, 1]) kit.ball(lids, fur, 0.017, s * 0.024, 0.036, 0.043, 0.012, 0.014); const paw = kit.live(cat, 0.035, 0.1, 0.04); kit.rod(paw, fur, [0, 0, 0], [0, 0, 0.09], 0.016); kit.ball(paw, cream, 0.02, 0, 0, 0.095); const tail = kit.live(cat, 0, 0.03, -0.06); kit.tube(tail, fur, [[0, 0, 0], [0.06, 0.0, -0.05], [0.09, 0.07, -0.05], [0.06, 0.13, -0.05]], 0.016)
    const ruff = kit.live(cat, 0, 0.14, 0.012); kit.disk(ruff, '#ffffff', 0.1, 0.012, 0, 0, 0, 0.1, 24); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU, r = kit.ring(ruff, '#ffffff', 0.02, 0.0065, Math.cos(a) * 0.105, 0.006, Math.sin(a) * 0.105); r.rotation.y = -a } for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; kit.rod(ruff, '#dfe6ee', [Math.cos(a) * 0.05, 0.014, Math.sin(a) * 0.05], [Math.cos(a) * 0.1, 0.014, Math.sin(a) * 0.1], 0.004) }

    let calm = false; const p = V(), w = V(), e = new T.Euler(), q = new T.Quaternion(), a = V(), start = at.put(crews[TOM].line.at(0).x, crews[TOM].line.at(0).y), REST = [-3.4, -0.6, 2.2, 4.7].map((x) => V(x, -1.02)), mid = at.on(0, -1.35).toArray(), berth = at.put(REST[TOM].x, REST[TOM].y)
    const rows = crews.map(({ line }, i) => { const from = line.at(line.long), way = line.way(line.long, 0.2), r = REST[i]; return new T.CubicBezierCurve3(from, from.clone().addScaledVector(way, 0.4), V(r.x - 1.1, r.y), r) })
    /** Bobbins go in pairs, as fast as she can. */
    const CLACK = beat(0.2, 0.105, 98, (i) => { if (dice(i, 4) > 0.18) sound.note([88, 91, 86, 93, 84][(i * 7) % 5], { voice: 'wood', dur: 0.03, vol: i < 22 ? 0.09 : 0.05 }) }), MORNING = '69:1.5 74:.5 76:1 78:1.5 76:.5 74:1 71:1.5 74:.5 76:1 69:3 69:1.5 74:.5 76:1 78:1.5 81:.5 79:1 78:1 76:1 73:1 74:3'
    return {
      seconds: END,
      cues: [
        ...CLACK, [0.4, () => sound.hiss({ from: 300, to: 420, dur: 2, vol: 0.05 })], [1.3, () => sound.glide(700, 950, { dur: 0.22, vol: 0.05, type: 'triangle' })], [GO, () => sound.tune(MORNING, { bpm: 214, voice: 'glass', vol: 0.075 })], ...beat(GO, 0.84, 10, (i) => { sound.hiss({ from: 500, to: 900, dur: 0.45, vol: 0.09 }); [[50, 57], [54, 57], [55, 59], [57, 61], [50, 57], [50, 54], [55, 59], [57, 61], [57, 64], [50, 57]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.8, vol: 0.03 })) }),
        [SNIP, () => { sound.glide(3200, 2400, { dur: 0.06, vol: 0.09, type: 'square' }); sound.hiss({ from: 5000, to: 3000, dur: 0.08, vol: 0.14 }) }], [RUFF, () => { sound.glide(500, 1000, { dur: 0.16, vol: 0.08 }); sparks.burst(a.copy(berth).setY(LAKE + 0.35), { n: 8, colors: ['#ffffff'], up: 0.5, speed: 0.35, size: 0.012 }) }],
        [RUFF + 0.75, () => sound.glide(620, 480, { dur: 0.4, vol: 0.07, type: 'triangle' })], [RUFF + 1.5, () => sound.tune('62:.5 62:.25 62:.25 69:1 66:.5 69:.5 74:2', { bpm: 190, voice: 'brass', vol: 0.08 })], chord(sound, RUFF + 2.75, [50, 57, 62, 66, 69, 74], { dur: 1.7 }),
      ],
      shots: [
        { at: 0, turn: at.turn - 24, pitch: 24, near: 0.072, target: start.clone().setY(LAKE + 0.32).toArray() }, { at: 1.7, turn: at.turn - 20, pitch: 25, near: 0.074, target: start.clone().setY(LAKE + 0.32).toArray() }, { at: 3.7, turn: at.turn - 8, pitch: 34, near: 0.19, target: at.on(-1.6, -0.6, 0.1).toArray() }, { at: 6.4, turn: at.turn, pitch: 43, near: 0.4, target: mid }, { at: DONE + 0.2, turn: at.turn - 4, pitch: 45, near: 0.39, target: mid },
        { at: SNIP - 0.4, turn: at.turn - 4, pitch: 24, near: 0.06, target: berth.clone().setY(LAKE + 0.3).toArray() }, { at: RUFF + 2, turn: at.turn - 9, pitch: 22, near: 0.052, target: berth.clone().setY(LAKE + 0.28).toArray() }, { at: RUFF + 3.2, turn: at.turn, pitch: 44, near: 0.38, target: mid }, { at: END, turn: at.turn + 3, pitch: 43, near: 0.39, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#7f8fd0', '#ffc9b4'], sun: '#ffc098', much: 0.85 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        if (!calm) calm = quiet(stage, (x) => x < -10)
        const work = (t > 0.1 && t < DONE ? 1 : 0) * (1 - ramp(t, DONE - 0.3, DONE)), trail = 0.42 * 0.72 / at.size
        const ds = boats.map(({ i, line, b, rower, maker, oars, bobbins, roll, strip }) => {
          const run = pace(t, GO + 0.1 * i, DONE - 0.2 * ((i * 3) % 4), 0.08), d = run * line.long + trail * ramp(run, 0, 0.05); line.at(Math.min(d, line.long), p); line.way(Math.min(d, line.long), 0.2, w); let x = p.x, y = p.y, wx = w.x, wy = w.y; if (d > line.long) { x += wx * (d - line.long); y += wy * (d - line.long) }
          // They all come to the front of the picture, so that nobody lies on the lace.
          const row = rows[i], home = ramp(t, DONE - 0.2 * ((i * 3) % 4), BACK); if (home > 0) { row.getPoint(home, p); row.getTangent(Math.min(0.999, home), a); x = p.x; y = p.y; wx = a.x; wy = a.y } const settle = ramp(t, BACK - 0.3, BACK + 0.2)
          at.put(x, y, 0, b.position); b.position.y = LAKE - 0.03 + 0.008 * Math.sin(t * 2.2 + i * 2); b.rotation.set(0.025 * Math.sin(t * 1.9 + i), at.along(wx, wy) + 0.25 * settle, 0)
          const rowing = hold(t, GO, GO + 0.2, BACK - 0.3, BACK), s = t * 7.48; oars.forEach((o, k) => { const u = k ? 1 : -1; o.rotation.set(u * (0.32 + 0.2 * Math.cos(s) * rowing), 0.55 * Math.sin(s) * rowing * u, 0, 'YXZ') }); rower.g.rotation.x = 0.22 * Math.sin(s) * rowing; rower.arms.forEach((o) => (o.rotation.x = -1.25 + 0.35 * Math.sin(s) * rowing))
          bobbins.forEach((o, k) => { const u = Math.floor(t * 4.75 + k * 0.37), f = ramp((t * 4.75 + k * 0.37) % 1, 0, 0.6), slot = (n: number) => ((k + (dice(n, k >> 1) > 0.4 ? 1 : 0) * (k % 2 ? -1 : 1)) - 3.5) * 0.155, v = work ? lerp(slot(u), slot(u + 1), f) : (k - 3.5) * 0.155; o.rotation.set(0, -v * 1.5, -0.28 + 0.55 * hop(f, 0, 1) * work * (k % 2)) }); roll.rotation.z = d * 1.6; strip.visible = i === TOM ? t < SNIP : run > 0 && run < 1
          maker.arms.forEach((o, k) => o.rotation.set(-1.15 + 0.28 * Math.sin(t * 30 + k * 2.4) * work, 0, (k ? -1 : 1) * (0.22 + 0.16 * Math.sin(t * 24 + k * 3) * work))); return d - trail
        })
        bits.forEach((b, i) => { const late = ds[b.c.i] - b.at, k = pop(part(late, -0.02, 0.18)), wave = 0.006 * Math.sin(t * 2.4 + b.x * 1.7 + b.y * 3); at.put(b.x, b.y, 0, p); p.y += 0.012 + wave + 0.0008 * (i % 7); lace.put(i, p, q.setFromEuler(e.set(0, at.along(Math.cos(b.turn), Math.sin(b.turn)), 0)), late > -0.02 ? at.size * k : 0) }); lace.send()
        // Bobbins first. Then she cuts the thread, there is a piece left over, and he is a duke.
        const play = hold(t, 0.4, 0.6, 2.2, 2.5) + hold(t, 4, 4.2, 9.5, 10), duke = ramp(t, RUFF + 0.9, RUFF + 1.6), hand = hold(t, SNIP + 0.15, SNIP + 0.4, RUFF + 0.1, RUFF + 0.4), one = boats[TOM]
        cat.rotation.y = 0.15 - 0.2 * ramp(t, BACK - 0.4, BACK + 0.2); paw.rotation.x = 0.9 - 1.1 * play * Math.max(0, Math.sin(t * 9)); paw.visible = play > 0.1; head.rotation.set(0.35 * play - 0.2 * duke + 0.28 * hold(t, RUFF + 0.35, RUFF + 0.5, RUFF + 0.8, RUFF + 1), 0.3 * Math.sin(t * 6) * play + 0.45 * Math.sin((t - RUFF) * 9) * hold(t, RUFF + 0.3, RUFF + 0.4, RUFF + 0.7, RUFF + 0.9), 0); lids.visible = duke > 0.4; tail.rotation.y = 0.4 * Math.sin(t * (2 + 6 * play))
        const on = part(t, SNIP + 0.3, RUFF); show(ruff, t > SNIP + 0.2 ? pop(on) : 0); ruff.position.y = 0.14 + 0.24 * (1 - ramp(on, 0.3, 1)); ruff.rotation.y = 0.1 * Math.sin(t * 2); one.maker.arms[1].rotation.x -= 0.75 * hand; one.maker.g.rotation.y = -Math.PI / 2 - 0.7 * hold(t, SNIP, SNIP + 0.3, END, END + 1)
      },
    }
  },
})

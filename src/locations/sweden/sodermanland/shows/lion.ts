import * as T from 'three'
import { TAU, boing, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, band, beat, chord, follow, pen } from '@/engine/stagecraft'
import { doll, face, limb } from '../../shared'
import { ground } from '../ground'
import { lion } from '../models'
import { clear, floor, nameOn, repaint, seen } from '../stage'

export const title = 'Leo has the night off'
const RED = '#e2281f', YAW = -40, MID: [number, number] = [-5.5, 2.1]

export default defineFinale({
  text: 'When Leo of Gripsholm was to be stuffed, he had been dead for some years, and only a skin and some bones were left. Things have looked up since. He has a page of his own online, and sends his fans greetings on holidays.',
  source: 'https://www.atlasobscura.com/places/the-lion-of-gripsholm-castle',

  // The night guard falls asleep over his knitting. The stuffed lion of Gripsholm turns out to be a cat, and a cat cannot leave a ball of wool alone.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, land = ground(), s = land.spot('gripsholm'), END = 19.5, L = V(s.x - 0.74, s.y + 0.02, s.z + 0.62)
    clear(stage, MID[0], MID[1], 10); clear(stage, L.x, L.z + 1, 2.9); away(root, target('lion'))
    const NOD = 1.3, DROP = 1.7, EYE = 2.3, LID = 2.9, JUMP = 3.5, POUNCE = 4.2, RUN = 4.6, WRITE = 7.2, DAWN = 13.3, HOME = 15, TUG = 16.4, KLONK = 16.75, UP = 17.2, STILL = 17.8

    // ---------- his corner of the castle ----------
    const g = kit.live(root, L.x, L.y, L.z), H = 0.13, REST = -Math.PI / 2 + 0.3; kit.disk(g, '#dccfae', 0.44, 0.012, 0, 0, 0, 0.44, 26); kit.disk(g, '#6b3f2c', 0.36, 0.035, 0, 0.005, 0, 0.36, 28); kit.disk(g, '#8a5638', 0.32, H - 0.03, 0, 0.03, 0, 0.32, 28); kit.disk(g, '#6f8a4c', 0.3, 0.012, 0, H - 0.008, 0, 0.3, 28)
    const glass = kit.live(g), pane = kit.glass('#dff2f6', 0.2); kit.disk(glass, pane, 0.345, 0.7, 0, 0.04, 0, 0.345, 8); kit.disk(glass, '#8a5638', 0.36, 0.025, 0, 0.74, 0, 0.36, 8); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) * TAU) / 8; kit.rod(glass, '#8a5638', [Math.sin(a) * 0.34, 0.03, Math.cos(a) * 0.34], [Math.sin(a) * 0.34, 0.75, Math.cos(a) * 0.34], 0.008) }
    const chair = kit.live(g, 0.78, 0, 0.12); chair.rotation.y = -0.45; kit.box(chair, '#8a5a3c', 0.24, 0.025, 0.22, 0, 0.17, 0); kit.box(chair, '#8a5a3c', 0.24, 0.26, 0.02, 0, 0.19, -0.11); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(chair, '#6b4431', 0.02, 0.17, 0.02, x * 0.1, 0, z * 0.09)
    const lamp = kit.live(g, 1.12, 0, 0.02); kit.rod(lamp, '#33394a', [0, 0, 0], [0, 0.6, 0], 0.012); kit.cone(lamp, '#5f8a7c', 0.09, 0.09, 0, 0.58, 0, 12); const glim = kit.halo(lamp, '#ffc46a', 1.7, 0, 0.55, 0, { always: true, strength: 0.6 })
    const guard = doll(kit, g, '#33507a', { hair: '#b9b2a6', trousers: '#2b3340', hat: '#24324a' }), arms = [-1, 1].map((q) => limb(kit, guard, '#33507a', q)); guard.scale.setScalar(0.66); kit.ball(guard, '#b9b2a6', 0.05, 0, 0.4, 0.075, 0.018, 0.02); for (const y of [0.18, 0.24, 0.3]) kit.ball(guard, '#e2b04a', 0.01, 0, y, 0.1 - (y - 0.18) * 0.2)
    // What it was going to be is hard to say. It has one leg already.
    const work = kit.live(guard, 0, 0.18, 0.18); for (let i = 0; i < 6; i++) kit.box(work, i % 2 ? RED : '#c02a26', 0.13, 0.022, 0.03, 0, -0.06 + i * 0.021, 0); for (const q of [-1, 1]) kit.rod(work, '#d9d2c0', [q * 0.12, 0.13, 0.02], [-q * 0.05, 0.05, 0.02], 0.006)
    const zs = [0, 1, 2].map(() => { const o = kit.live(g); kit.box(o, '#ffffff', 0.07, 0.014, 0.01, 0, 0.05, 0); kit.box(o, '#ffffff', 0.07, 0.014, 0.01, 0, -0.01, 0); kit.rod(o, '#ffffff', [-0.028, 0.0, 0], [0.028, 0.055, 0], 0.008); return o })

    // ---------- Leo, and the wool ----------
    const leo = kit.live(root), beast = lion(kit, leo); beast.position.x = 0.02; const ball = kit.live(root), R = 0.13; kit.ball(ball, RED, R); for (let i = 0; i < 7; i++) { const r = kit.ring(ball, i % 2 ? '#b92622' : '#ee5a50', R * 0.985, 0.009); r.rotation.set(i * 0.9, i * 1.7, 0) }
    const wool = new T.MeshStandardMaterial({ color: RED, roughness: 0.95 }), name = nameOn(stage, { at: MID, wide: 16.2, yaw: YAW }), { strokes, put } = name, line = pen(strokes, 0.45), sheet = kit.live(root), rope = band(sheet, strokes, line.starts, wool, { half: 0.062, z: 0.045, round: 8, put: (x, y, z) => put(x, y, z) })
    sheet.traverse((o) => { if (o instanceof T.Mesh && o.geometry.index) o.geometry.computeVertexNormals() })
    const lap = V(L.x + 0.72, L.y + 0.2, L.z + 0.27), S0 = strokes[0].at(0), first = put(S0.x, S0.y), base = V(L.x + 0.42, L.y + 0.07, L.z + 0.5)
    // From the castle right across the county, over the roofs. The thread shows afterwards which way he went.
    const track = new T.CatmullRomCurve3([[base.x, base.z], [4.4, -4.7], [2.2, -5.3], [-0.6, -5], [-3.2, -5.2], [-5.6, -4.3], [-8.4, -3.7], [-11, -4.1], [-12.3, -3.4], [first.x, first.z]].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), high = (x: number, z: number) => floor(x, z) + (land.own(x, z) && Math.hypot(x - L.x, z - L.z) > 2 ? 0.34 : 0.05)
    const string = (pts: T.Vector3[], r: number, n: number) => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, r, 6), wool); m.userData.keep = m.userData.ghost = true; m.frustumCulled = false; root.add(m); return { m, shown(k: number) { m.visible = k > 0.001; m.geometry.setDrawRange(0, Math.round(k * n) * 36) } } }
    const way = Array.from({ length: 160 }, (_, i) => { const v = track.getPointAt(i / 159), y = [-0.3, 0, 0.3].reduce((m, q) => Math.max(m, high(v.x + q, v.z), high(v.x, v.z + q)), 0); return v.setY(i > 156 ? floor(v.x, v.z) + 0.05 : i < 12 ? floor(v.x, v.z) + 0.025 : y) })
    // Thin where you see it from close by, thick where you see it from afar.
    const near = string([lap.clone(), V(lap.x - 0.08, base.y - 0.03, lap.z + 0.14), ...way.slice(0, 10)], 0.011, 60), trail = string(way.slice(9), 0.028, 900), slack = string([lap.clone(), V(lap.x - 0.1, base.y, lap.z + 0.12), V(base.x + 0.1, base.y - 0.05, base.z + 0.02), V(base.x, base.y, base.z)], 0.012, 30)

    // He runs over the roofs. Where he writes, houses and trees get out of his way.
    const clock = repaint(stage, 'lion', {}, {}, (x, z) => (name.blocks(x, z, 0.34) ? WRITE - 0.9 : -1))
    const at = V(), was = V(), w = V(), run = (t: number) => { const k = part(t, RUN, WRITE); return k * k * (3 - 2 * k) * 0.5 + k * 0.5 }, pos = (t: number, out = V()) => {
      if (t < RUN) return out.copy(base)
      if (t < WRITE) { const k = run(t); track.getPointAt(k, out); return out.setY(lerp(high(out.x, out.z) + 0.12, base.y, 1 - part(k, 0, 0.06)) + 0.3 * Math.abs(Math.sin(k * 26))) }
      line.at(line.long * lerp(0, 1, part(t, WRITE, DAWN - 0.2)), w); put(w.x, w.y, 0, out); return out.setY(out.y + R + w.z * 0.9 + 0.03 * Math.abs(Math.sin(t * 15)))
    }
    const wide = { turn: YAW - 8, pitch: 47, near: 0.46, target: [MID[0] + 0.2, 0.2, MID[1] - 0.2] as [number, number, number] }, den: [number, number, number] = [L.x + 0.36, L.y + 0.42, L.z + 0.2], PAWS: Cue[] = beat(RUN, 0.21, 40, (i) => sound.note([48, 55, 51, 55, 46, 53, 50, 53][i % 8] + (i > 23 ? 5 : 0), { voice: 'wood', dur: 0.14, vol: 0.16 }))
    return {
      seconds: END,
      cues: [
        ...beat(0.2, 0.19, 6, (i) => sound.note(i % 2 ? 91 : 88, { voice: 'wood', dur: 0.03, vol: 0.07 })), [NOD, () => sound.glide(180, 110, { dur: 0.7, vol: 0.08, type: 'triangle' })], [DROP + 0.35, () => sound.note(45, { voice: 'wood', dur: 0.12, vol: 0.18 })], [EYE + 0.35, () => sound.glide(110, 190, { dur: 0.6, vol: 0.08, type: 'triangle' })],
        [EYE, () => sound.tune('60:.5 63:.5 66:1', { bpm: 210, voice: 'glass', vol: 0.09 })], [LID, () => sound.glide(300, 700, { dur: 0.4, vol: 0.05 })], [JUMP + 0.35, () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.25 })], [POUNCE, () => sound.tune('60:.25 63:.25 67:.25 72:.5', { bpm: 180, voice: 'brass', vol: 0.08 })], ...PAWS,
        ...beat(RUN, 0.42, 20, (i) => sound.note([72, 75, 79, 75, 70, 74, 77, 74, 72, 75, 79, 84, 82, 79, 77, 74, 72, 75, 79, 84][i], { voice: 'glass', dur: 0.4, vol: 0.06 })),
        [DAWN, () => { sound.glide(520, 900, { dur: 0.22, vol: 0.09, type: 'triangle' }); sound.glide(900, 760, { dur: 0.6, vol: 0.09, type: 'triangle', delay: 0.24 }) }], chord(sound, DAWN + 0.1, [48, 55, 60, 63, 67], { dur: 1.6 }),
        [HOME + 0.5, () => sound.glide(260, 420, { dur: 0.5, vol: 0.06 })], [TUG, () => sound.glide(320, 380, { dur: 0.2, vol: 0.08 })], [KLONK + 0.18, () => { sound.note(33, { voice: 'wood', dur: 0.4, vol: 0.32 }); sound.note(57, { voice: 'wood', dur: 0.2, vol: 0.12 }); sparks.burst([L.x - 0.02, L.y + 0.2, L.z + 0.44], { n: 12, colors: ['#e6d3a8', '#d9b27c'], up: 0.8, speed: 0.7, size: 0.03 }) }],
        [UP + 0.35, () => sound.note(45, { voice: 'wood', dur: 0.12, vol: 0.2 })], [STILL + 0.2, () => sound.note(88, { voice: 'glass', dur: 0.4, vol: 0.09 })], [STILL + 0.45, () => sound.tune('72:.5 75:.5 79:.5 84:1.5', { bpm: 260, voice: 'glass', vol: 0.08 })],
      ],
      shots: seen([
        { at: 0, turn: -14, pitch: 17, near: 0.068, target: den }, { at: RUN - 0.4, turn: -8, pitch: 17, near: 0.068, target: den }, ...follow((t) => pos(t).setY(0.5), RUN, WRITE - 0.3, (t) => ({ turn: lerp(-8, YAW - 8, ramp(t, RUN + 0.2, WRITE - 0.4)), pitch: lerp(20, 44, ramp(t, RUN, WRITE - 0.6)), near: lerp(0.085, 0.38, ramp(t, RUN, WRITE - 0.6)) })),
        { at: WRITE + 0.9, ...wide }, { at: DAWN + 0.6, ...wide }, { at: HOME + 0.1, turn: -14, pitch: 17, near: 0.066, target: den }, { at: STILL + 0.05, turn: -14, pitch: 17, near: 0.066, target: den }, { at: END - 0.35, turn: YAW - 2, pitch: 42, near: 0.55, target: [MID[0] + 2.2, 0.2, MID[1] - 2.2] },
      ]),
      light: (t) => { const dawn = ramp(t, WRITE + 2, DAWN + 1); return { night: 0.6 * (1 - dawn) * hold(t, 0, 0.6, END, END + 1), sky: ['#8d8fd0', '#ffc6a0'], sun: '#ffc08c', much: 0.85 * dawn * (1 - ramp(t, END - 0.6, END)) } },
      play(t) {
        clock.value = t; glim.visible = t < DAWN
        // The guard. He has seen nothing.
        const sleep = hold(t, NOD, NOD + 0.4, HOME + 0.45, HOME + 0.75), walk = ramp(t, UP - 0.45, UP - 0.1), off = ramp(t, STILL + 0.0, STILL + 0.35), k = walk * (1 - off)
        guard.position.set(lerp(0.78, 0.44, k), lerp(0.09, 0, ramp(k, 0, 0.3)) + 0.03 * hop(k, 0, 1), lerp(0.14, 0.3, k)); guard.rotation.order = 'YXZ'; face(guard, lerp(-0.45, t > UP + 0.45 && k > 0.5 ? 0.9 : -0.8, k) + 0.5 * hold(t, TUG - 0.4, TUG - 0.2, UP - 0.5, UP - 0.4) * -1, lerp(1, t > UP + 0.45 && k > 0.5 ? 0.6 : 0.0, k)); guard.rotation.x = 0.4 * sleep + 0.03 * Math.sin(t * 2.4) * sleep
        const knit = 1 - Math.min(1, sleep + (t > HOME ? 1 : 0)), shove = hold(t, UP - 0.1, UP + 0.02, UP + 0.35, UP + 0.5), pull = hold(t, TUG - 0.1, TUG + 0.1, KLONK + 0.3, KLONK + 0.5), shock = hold(t, KLONK + 0.18, KLONK + 0.26, UP - 0.45, UP - 0.3); guard.position.y += 0.07 * hop(t, KLONK + 0.18, KLONK + 0.42)
        arms.forEach((a, i) => { a.rotation.set(-1.0 + 0.16 * Math.sin(t * 17 + i * 3) * knit + 0.3 * sleep - 0.6 * pull + 0.35 * Math.sin(t * 9) * pull * (i ? 1 : 0) - 1.9 * shock - 0.75 * shove - 1.3 * hold(t, STILL - 0.25, STILL - 0.1, STILL + 0.05, STILL + 0.2), 0, (i ? -1 : 1) * 0.35 * (1 - shock)) }); work.rotation.z = 0.08 * Math.sin(t * 17) * knit; work.visible = k < 0.2 && shock < 0.5
        zs.forEach((o, i) => { const f = (t * 0.55 + i / 3) % 1; o.visible = sleep > 0.9 && (t < RUN || t > HOME - 0.5); o.position.set(0.86 + 0.08 * Math.sin(f * 6) + f * 0.12, 0.48 + f * 0.4, 0.2); o.scale.setScalar(0.4 + 0.8 * f) })
        // The box lifts like the lid of a cheese dish. In the morning it is not quite where it was.
        const lid = ramp(t, LID, LID + 0.45), back = ramp(t, STILL - 0.15, STILL + 0.15), gone = lid * (1 - back); glass.position.set(-0.75 * ramp(gone, 0.4, 1), 0.5 * hop(gone, 0, 1), -0.18 * gone); glass.rotation.z = 0.5 * hop(gone, 0, 1)
        // The wool falls off his knee and rolls.
        const fall = part(t, DROP, DROP + 0.35), roll = ramp(t, DROP + 0.3, EYE + 0.1), bat = hop(t, POUNCE, POUNCE + 0.2)
        if (t < RUN) { ball.position.set(lerp(lap.x + 0.02, base.x, roll), lerp(lap.y + 0.02, base.y + R - 0.06, fall * fall), lerp(lap.z + 0.02, base.z, Math.max(roll, 0.35 * fall))); ball.position.y += 0.1 * bat; ball.scale.setScalar(0.62); ball.rotation.z = roll * 5 } else if (t < HOME - 0.4) { pos(t, ball.position); ball.scale.setScalar(lerp(0.62, 1, part(t, RUN, WRITE)) * lerp(1, 0.7, part(t, WRITE, DAWN))); ball.rotation.set(t * 13, 0, t * 11) }
        slack.shown(t > DROP && t < RUN + 0.05 ? 1 : 0); near.shown(t < RUN ? 0 : part(t, RUN, RUN + 0.3)); trail.shown(t < RUN ? 0 : t > WRITE ? 1 : (run(t) - 0.075) / 0.943); const d = line.long * part(t, WRITE, DAWN - 0.2); rope.shown(t < WRITE ? 0 : Math.max(0.001, d))
        // Leo. He has been standing still since the 1700s and is a little stiff.
        const spy = hold(t, EYE, EYE + 0.35, JUMP - 0.1, JUMP), leap = part(t, JUMP, JUMP + 0.4), size = 0.74; leo.scale.setScalar(size * lerp(1, 1.5, hold(t, RUN, WRITE, DAWN, DAWN + 0.4))); leo.rotation.order = 'YZX'; leo.rotation.x = leo.rotation.z = 0
        const stand = V(L.x, L.y + H, L.z), wait = V(base.x - 0.42, L.y + 0.01, base.z - 0.04), YAW0 = REST + 0.85 * ramp(t, EYE, EYE + 0.35)
        if (t < POUNCE) { leo.position.lerpVectors(stand, wait, leap); leo.position.y += 0.28 * hop(leap, 0, 1); leo.rotation.y = lerp(YAW0, -0.12, leap); leo.rotation.z = -0.14 * spy + 0.35 * hop(leap, 0, 0.6) - 0.35 * hop(leap, 0.4, 1) - 0.16 * hold(t, JUMP + 0.42, JUMP + 0.5, POUNCE - 0.1, POUNCE); leo.rotation.x = 0.05 * Math.sin(t * 26) * hold(t, JUMP + 0.45, JUMP + 0.5, POUNCE - 0.1, POUNCE) }
        else if (t < HOME - 0.4) {
          // Always a jump behind the ball.
          const late = 0.1 + 0.02 * Math.sin(t * 5); pos(t, at); if (t > WRITE + 0.15) { line.at(Math.max(0, d - 0.62), w); put(w.x, w.y, 0, was); was.y += w.z * 0.9 } else pos(Math.max(RUN, t - late), was); const hopAt = Math.abs(Math.sin(t * 12)), frozen = t > DAWN - 0.15
          const sit = part(t, POUNCE, RUN + 0.15); leo.position.lerpVectors(wait, was, sit); leo.position.y += 0.13 * (frozen ? 0 : hopAt) + 0.2 * hop(sit, 0, 1); const dx = at.x - was.x, dz = at.z - was.z; if (dx || dz) leo.rotation.y = Math.atan2(-dz, dx); if (frozen) { line.at(line.long, w); leo.position.copy(put(w.x + 0.62, w.y + 0.05)); leo.rotation.y = (YAW * Math.PI) / 180 - 0.15 } leo.rotation.z = frozen ? 0 : 0.22 * Math.cos(t * 12)
        } else {
          const tip = ramp(t, KLONK, KLONK + 0.2) ** 2 * (1 - ramp(t, UP, UP + 0.35)), a = -1.12 * tip + 0.05 * boing(t, KLONK + 0.2, 26, 7) * (t < UP ? 1 : 0) + 0.05 * boing(t, UP + 0.35, 22, 6); leo.position.copy(stand); leo.rotation.y = REST; const piv = V(0.17, 0, 0).applyAxisAngle(V(0, 1, 0), REST).multiplyScalar(size), rel = piv.clone().multiplyScalar(-1).applyAxisAngle(V(Math.sin(REST), 0, Math.cos(REST)), a); leo.position.add(piv).add(rel); leo.rotation.z = a
          leo.updateMatrix(); ball.position.set(0.41, 0.42, 0).applyMatrix4(leo.matrix); ball.scale.setScalar(0.62); ball.rotation.set(0.3, 0.5, 0)
        }
      },
    }
  },
})

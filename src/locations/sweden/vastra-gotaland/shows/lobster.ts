import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots, type Stroke } from '@/engine/letters'
import { SUNRISE, defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { lobster } from '../models'
import { NAME, nearby } from '../stage'

export const title = 'Too small a lobster'

export default defineFinale({
  text: 'A lobster has one thick claw for crushing and one thin one for cutting. About half of them have the thick one on the left, the others on the right. It depends on which claw they used the most when they were young.',
  source: 'https://sv.wikipedia.org/wiki/Hummer',

  // Seven o'clock: four boats race out and drop their pots, and the floats write the name. One float goes under. What comes up is too small and goes home again, and the family says thank you.
  show(stage) {
    const { kit, root, sound, sparks } = stage, sea = () => 0.02, name = onLand(stage, NAME, sea, { at: [-10.55, 10.75], wide: 6.8 })
    const GO = 2.3, SET = 9, BITE = 10.1, UP = 11.6, BACK = 13.3, THANKS = 14.2, END = 18.4, mid: [number, number, number] = [-10.5, 0.2, 11.1]
    let hidden = false // the sail that goes round and round right here
    // Four boats, each with a piece of the name that takes about as long as the others.
    const share = (a: number, b: number) => name.strokes.filter((s: Stroke) => s.letter >= a && s.letter <= b), DOCK = [V(-12.8, 0, 12.4), V(-7.5, 0, 13.0), V(-11.65, 0, 12.75), V(-9.35, 0, 13.45)]
    const boats = ([[0, 2], [3, 5], [7, 10], [11, 14]] as const).map(([a, b], i) => {
      const s = share(a, b), line = pen(s, 0.02), g = kit.live(root), hull = ['#f4f1e8', '#2f6fae', '#c8402f', '#f4f1e8'][i], rim = ['#2f6fae', '#f4f1e8', '#f4f1e8', '#c8402f'][i], shape = (k: number): [number, number][] => [[-0.42 * k, -0.15 * k], [0.12, -0.16 * k], [0.36, -0.08 * k], [0.46 * k, 0], [0.36, 0.08 * k], [0.12, 0.16 * k], [-0.42 * k, 0.15 * k]]
      kit.area(g, hull, shape(1), { y: -0.06, h: 0.17, soft: false }); kit.area(g, rim, shape(1.04), { y: 0.095, h: 0.025, soft: false }); kit.area(g, '#b98a5a', shape(0.86), { y: 0.1, h: 0.025, soft: false })
      kit.box(g, '#fdfbf4', 0.17, 0.2, 0.19, 0.12, 0.12, 0); kit.box(g, kit.window, 0.175, 0.07, 0.15, 0.123, 0.21, 0); kit.box(g, rim, 0.22, 0.02, 0.23, 0.12, 0.32, 0); kit.rod(g, '#8d969c', [0.12, 0.33, 0], [0.12, 0.52, 0], 0.007); kit.ball(g, kit.lit('#ffe9a0'), 0.017, 0.12, 0.53, 0)
      const pile = kit.live(g, -0.3, 0.12, 0); for (let k = 0; k < 5; k++) { const u = (k % 2) * 0.12 - 0.06, h = Math.floor(k / 2) * 0.075; kit.box(pile, '#8a6a4c', 0.085, 0.06, 0.1, 0, h, u); kit.box(pile, '#d9c59a', 0.09, 0.012, 0.102, 0, h + 0.024, u) }
      const man = doll(kit, g, '#f0b92e', { trousers: '#f0b92e', hat: i === 3 ? '#26303f' : '#f0b92e', hair: i === 3 ? '#e8e4da' : '#6d4630' }), arms = [-1, 1].map((k) => limb(kit, man, '#f0b92e', k)); man.scale.setScalar(0.62); man.position.set(-0.12, 0.12, 0.02); if (i === 3) kit.ball(man, '#e8e4da', 0.055, 0, 0.385, 0.062, 0.055, 0.03)
      const pot = trap(kit, g); g.scale.setScalar(0.92); return { g, s, line, man, arms, pot, pile, dock: DOCK[i], start: V(-11.9 + i * 0.92, 0, 13.85 - Math.abs(i - 1) * 0.12) }
    }), old = boats[3]
    const foam = new T.MeshBasicMaterial({ color: '#d9f0f7', transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false }), wakes = boats.map(({ s, line }) => band(root, s, line.starts, foam, { half: 0.055, z: 0.004, put: (x, y, z) => name.put(x, y, z) }))

    // ---------- the floats ----------
    const buoy = mould((g) => { kit.ball(g, '#ff6a2a', 0.062, 0, 0.018, 0, 0.055); kit.disk(g, '#fff6e0', 0.0635, 0.017, 0, 0.022, 0, 0.0625, 12); kit.rod(g, '#33394a', [0, 0.05, 0], [0, 0.115, 0], 0.007) }), floats = boats.flatMap(({ s, line }, b) => s.flatMap((q, i) => dots([q], 0.104).map((d, k, all) => ({ p: name.put(d.x, d.y), b, at: line.starts[i] + ((k + 0.5) / all.length) * q.long }))))
    const row = crowd(root, buoy, floats.length); row.mesh.castShadow = true
    /** The one that goes under: at the foot of the second A of GÖTALAND, right in front of the oldest of them. */
    const WANT = V(-10.05, 0, 12), odd = floats.reduce((a, f, i) => (f.p.distanceTo(WANT) < floats[a].p.distanceTo(WANT) ? i : a), 0), ODD = floats[odd].p.clone(); old.dock.set(ODD.x + 0.12, 0, ODD.z + 0.62)

    // ---------- those who live down there ----------
    const small = lobster(kit, root, '#23467c', '#5b8fd0', '#ff9a4a'), cage = trap(kit, root), rope = kit.live(root); kit.rod(rope, '#f2c230', [0, 0, 0], [0, 1, 0], 0.008); const stick = kit.live(root); kit.box(stick, '#f7d23e', 0.34, 0.012, 0.035); for (let i = 0; i < 9; i++) kit.box(stick, '#26303f', 0.006, 0.014, i % 4 ? 0.018 : 0.035, -0.16 + i * 0.04, 0, 0)
    const pose = (left: boolean, high: number) => mould((g) => { const l = lobster(kit, g, '#23467c', '#5b8fd0', '#ff9a4a'); l.rotation.set(-0.3, Math.PI, 0, 'YXZ'); l.position.y = 0.03; l.claws.forEach(({ c }, i) => { const mine = (i === 1) === left; c.scale.setScalar(mine ? 1.75 : 0.85); c.rotation.set(mine ? -0.25 : 0, (i ? 1 : -1) * (mine ? high : 0.1), 0) }) })
    const KIN = [[-14.35, 11.3], [-13.9, 9.9], [-12.2, 13.75], [-12.9, 8.9], [-11.05, 13.3], [-11.4, 14.5], [-8.55, 13.05], [-8.9, 14.35], [-7.4, 13.9], [-10.3, 14.85], [-7.45, 10.2], [-10.0, 13.75]].map(([x, z], i) => ({ x, z, left: i % 2 === 0, i })), family = [true, false].flatMap((l) => [0.7, -0.05].map((h) => crowd(root, pose(l, h), KIN.length / 2)))

    const p = V(), w = V(), z = V(), q = new T.Quaternion(), e = new T.Euler(), UPW = V(0, 1, 0)
    const far = (t: number, b: number) => pace(t, GO + 0.9, SET, 0.05) * boats[b].line.long, where = (t: number, b: number, out: T.Vector3) => {
      const { line, s, start, dock } = boats[b], a = s[0].at(0), z1 = s.at(-1)!.at(1)
      if (t < GO + 0.9) { const k = part(t, GO, GO + 0.9), u = k * k; name.put(a.x, a.y, 0, w); out.set(lerp(start.x, w.x, ramp(u, 0, 1)), 0, lerp(start.z, w.z, u)) } else if (t > SET) { const k = ramp(t, SET, SET + 1); name.put(z1.x, z1.y, 0, w); out.set(lerp(w.x, dock.x, k) + 0.5 * hop(k, 0, 1) * (b === 1 || b === 3 ? 1 : 0), 0, lerp(w.z, dock.z, k)) } else { line.at(far(t, b), z); name.put(z.x, z.y, 0, out) }
      return out.setY(0)
    }
    const REEL = ['62:.5 66:.5 69:.5 74:.5', '73:.5 69:.5 66:.5 69:.5', '67:.5 71:.5 74:.5 79:.5', '78:.5 74:.5 71:.5 69:.5'], TREAD = 0.4
    return {
      seconds: END,
      cues: [
        // The pips of the radio: five short ones, and then it is seven.
        ...beat(0.35, 0.39, 5, () => sound.glide(1000, 1000, { dur: 0.09, vol: 0.06 })), [GO, () => { sound.glide(1000, 1000, { dur: 0.5, vol: 0.07 }); sound.glide(150, 150, { dur: 0.9, type: 'sawtooth', vol: 0.07 }) }], ...beat(GO + 0.1, 0.09, 78, (i) => sound.glide(84 + (i % 4) * 9, 60, { dur: 0.07, type: 'square', vol: 0.02 })),
        ...beat(GO + 0.8, 4 * TREAD * 0.5, 7, (i) => { sound.tune(REEL[i % 4], { bpm: 150, voice: 'brass', vol: 0.06 }); sound.note([50, 45, 55, 45][i % 4], { voice: 'organ', dur: 0.75, vol: 0.06 }); sound.note([38, 45, 43, 45][i % 4], { voice: 'wood', dur: 0.12, vol: 0.14, delay: 0.4 }) }), ...beat(GO + 1, 0.16, 37, (i) => { sound.hiss({ from: 1500 + 500 * dice(i), to: 500, dur: 0.12, vol: 0.05 }); const f = floats[Math.floor((i / 37) * floats.length * 0.25) + Math.floor((i % 4) * floats.length * 0.25)]; if (f) sparks.burst(f.p.clone(), { n: 5, colors: ['#ffffff', '#bfe4ef'], up: 1.1, speed: 0.4, size: 0.035 }) }),
        ...[BITE, BITE + 0.4, BITE + 0.8].map((a): Cue => [a, () => { sound.glide(300, 150, { dur: 0.16, vol: 0.13 }); sparks.burst(ODD, { n: 7, colors: ['#ffffff', '#bfe4ef'], up: 0.8, speed: 0.4, size: 0.035 }) }]), ...beat(BITE + 1, 0.2, 3, (i) => sound.glide(200 + i * 40, 300 + i * 40, { dur: 0.15, type: 'sawtooth', vol: 0.03 })), [UP, () => { sound.hiss({ from: 1600, to: 400, dur: 0.4, vol: 0.18 }); sound.tune('62:.5 66:.5 69:.5 74:1', { bpm: 260, voice: 'brass', vol: 0.08 }) }], [UP + 1.05, () => sound.tune('66:.7 65:.7 64:1.4', { bpm: 230, voice: 'brass', vol: 0.08 })],
        [BACK, () => sound.glide(500, 1000, { dur: 0.3, vol: 0.05 })], [BACK + 0.5, () => { sound.hiss({ from: 2000, to: 400, dur: 0.3, vol: 0.16 }); sparks.burst(V(ODD.x - 0.35, 0.05, ODD.z + 0.35), { n: 16, colors: ['#ffffff', '#bfe4ef'], up: 1.4, speed: 0.6 }) }],
        ...KIN.map(({ x, z: v, i }): Cue => [THANKS + i * 0.055, () => { sound.note([62, 66, 69, 74, 78, 81][i % 6], { voice: 'wood', dur: 0.2, vol: 0.1 }); sparks.burst(V(x, 0.05, v), { n: 9, colors: ['#ffffff', '#bfe4ef'], up: 1.5, speed: 0.5 }) }]), ...beat(THANKS + 1.1, 0.4, 6, (i) => { for (const n of [84, 91]) sound.note(n + (i % 2), { voice: 'wood', dur: 0.04, vol: 0.09 }) }),
        [THANKS + 1.1, () => sound.tune('62:.5 66:.5 69:.5 74:1 71:.5 74:.5 73:.5 76:.5 74:2', { bpm: 170, voice: 'brass', vol: 0.09 })], chord(sound, THANKS + 1.1, [38, 50, 57, 62, 66], { dur: 1.4 }), chord(sound, THANKS + 2.7, [38, 50, 57, 62, 66, 69], { dur: 1.5 }),
      ],
      shots: [
        { at: 0, turn: -6, pitch: 17, near: 0.09, target: [-10.4, 0.3, 13.8] }, { at: GO, turn: -2, pitch: 18, near: 0.1, target: [-10.4, 0.3, 13.7] }, { at: GO + 1.6, turn: -6, pitch: 36, near: 0.22, target: [-10.4, 0.2, 11.8] }, { at: 5.8, turn: -7, pitch: 52, near: 0.275, target: mid }, { at: SET + 0.3, turn: -7, pitch: 52, near: 0.27, target: mid },
        { at: BITE + 0.3, turn: -10, pitch: 24, near: 0.1, target: [ODD.x, 0.25, ODD.z + 0.35] }, { at: BACK - 0.6, turn: -7, pitch: 20, near: 0.085, target: [ODD.x, 0.36, ODD.z + 0.4] }, { at: BACK + 0.6, turn: -8, pitch: 24, near: 0.1, target: [ODD.x - 0.1, 0.25, ODD.z + 0.4] }, { at: THANKS + 1.1, turn: -7, pitch: 42, near: 0.255, target: [-10.5, 0.2, 11.9] }, { at: END, turn: -7, pitch: 41, near: 0.25, target: [-10.5, 0.2, 11.9] },
      ],
      light: (t) => { const k = ramp(t, 4, 9.5); return { night: 0.42 * (1 - k) * ramp(t, 0, 0.5), sky: t < 6.5 ? ['#5f7fa8', '#c3cbd6'] : SUNRISE.sky, sun: t < 6.5 ? '#c9d6ea' : '#ffd0a0', much: t < 6.5 ? 0.8 * hold(t, 0, 0.5, 5, 6.5) : 0.55 * hold(t, 6.5, 8.5, END - 0.8, END) } },
      play(t) {
        if (!hidden) hidden = nearby(stage, -10.2, 10.2, 1.7)
        boats.forEach(({ g, man, arms, pot, pile }, b) => {
          where(t, b, p); g.position.copy(p); where(t + 0.06, b, z); const k = z.clone(); where(t - 0.06, b, z); k.sub(z); const moving = k.length(), ready = ramp(t, SET + 0.7, SET + 1.1); g.rotation.set(0, moving > 0.012 ? Math.atan2(-k.z, k.x) : t < GO + 0.5 ? Math.PI / 2 : 0, 0); if (ready > 0) g.rotation.y = lerp(g.rotation.y, b === 3 ? 0.1 : [0.25, 2.9, 0.4][b], ready)
          const fast = hold(t, GO + 0.2, GO + 0.8, SET - 0.2, SET + 0.4); g.position.y = 0.012 * Math.sin(t * 2.4 + b * 2) + 0.03 * fast; g.rotation.z = 0.12 * fast + 0.03 * Math.sin(t * 9 + b) * fast; g.rotation.x = 0.03 * Math.sin(t * 2 + b)
          // Over the side with it, again and again.
          const cast = (t * 3.3 + b * 0.3) % 1, busy = t > GO + 0.8 && t < SET, lean = t < GO ? 0.12 + 0.05 * Math.sin(t * 16) : 0; pot.visible = t < GO + 0.1 || (busy && cast < 0.55); if (busy) pot.position.set(-0.12, 0.36 + 0.14 * hop(cast, 0, 0.6) - 0.3 * cast, 0.16 + 0.3 * cast); else pot.position.set(-0.12, 0.34, 0.2); pile.scale.y = lerp(1, 0.4, part(t, GO + 0.8, SET))
          man.rotation.set(busy ? 0.3 * hop(cast, 0, 0.6) : lean, 0, 0); arms.forEach((a, i) => { a.rotation.set(busy ? -1.9 + 1.3 * hop(cast, 0.1, 0.8) : t < GO + 0.1 ? -1.55 : -0.25, 0, (i ? 1 : -1) * 0.1) })
          if (b !== 3 && t > SET + 1) arms[1].rotation.x = -0.25 - 1.5 * hold((t * 0.5 + b * 0.3) % 1, 0.2, 0.35, 0.6, 0.75) // coffee
        })
        wakes.forEach((o, b) => o.shown(far(t, b) - 0.12))
        floats.forEach((f, i) => {
          const d = far(t, f.b) - f.at, k = part(d, -0.05, 0.5); p.copy(f.p); p.y = 0.012 + 0.018 * Math.sin(t * 2.6 + f.p.x * 2 + f.p.z) + 0.22 * hop(k, 0, 0.75) - 0.08 * hop(k, 0.72, 1); let s = t > GO + 0.9 && k > 0 ? 0.92 * pop(Math.min(1, k * 2)) : 0
          if (i === odd) { p.y -= 0.17 * (hop(t, BITE, BITE + 0.3) + hop(t, BITE + 0.4, BITE + 0.7) + hop(t, BITE + 0.8, BITE + 1.1)); const pulled = hold(t, BITE + 1.1, BITE + 1.4, BACK + 0.9, BACK + 1.3); p.x += 0.3 * pulled; p.z += 0.12 * pulled; s *= 1.15 }
          row.put(i, p, q.setFromEuler(e.set(0.14 * Math.sin(t * 2.2 + i), 0, 0.14 * Math.cos(t * 2 + i * 1.3))), s)
        }); row.send()
        // Up comes the pot, and in it sits nobody much.
        const { man, arms, g } = old, lift = ramp(t, BITE + 1.1, UP + 0.1), work = hold(t, BITE + 0.9, BITE + 1.1, BACK + 0.5, BACK + 0.9), heave = Math.sin(t * 15) * hold(t, BITE + 1.1, BITE + 1.2, UP, UP + 0.1), sad = hold(t, UP + 1, UP + 1.2, BACK - 0.35, BACK - 0.1), throwing = hop(t, BACK - 0.35, BACK + 0.25)
        if (work > 0) { man.rotation.set(0.12 * heave, lerp(0, Math.PI, 0), 0.0); man.rotation.y = lerp(0, 0.75 - g.rotation.y, 0) }
        const hx = g.position.x - 0.12, hz = g.position.z; cage.visible = t > BITE + 1.2 && t < THANKS + 0.4; const down = ramp(t, UP + 0.5, UP + 0.9); cage.position.set(lerp(ODD.x + 0.02, hx - 0.26, down), lerp(-0.3, 0.36, lift) - 0.2 * down, lerp(ODD.z + 0.33, hz - 0.02, down)); cage.rotation.y = 0.2; cage.rotation.z = 0.1 * Math.sin(t * 9) * (1 - down) * lift
        man.position.z = lerp(0.02, -0.02, work); if (t > SET + 1) { man.rotation.y = lerp(0, 0, work); arms.forEach((a, i) => a.rotation.set(lerp(-0.25, -1.75 + 0.45 * heave * (i ? 1 : -1), hold(t, BITE + 0.7, BITE + 1, BACK + 0.2, BACK + 0.6)) - 0.8 * throwing, 0, (i ? 1 : -1) * 0.12)); man.rotation.z = 0.12 * Math.sin(t * 14) * sad; man.position.y = 0.12 }
        rope.visible = t > BITE + 1 && t < UP + 0.5; p.set(ODD.x + 0.02, Math.max(-0.05, cage.position.y + 0.11), ODD.z + 0.33); w.set(hx, 0.43, hz + 0.12).sub(p); rope.position.copy(p); rope.scale.set(1, Math.max(0.02, w.length()), 1); rope.quaternion.setFromUnitVectors(UPW, w.normalize())
        // Out of the pot and against the stick. Not even close.
        const out = ramp(t, UP + 0.25, UP + 0.7), fly = part(t, BACK, BACK + 0.5), HAND = V(hx - 0.02, 0.29, hz + 0.2), SPLASH = V(ODD.x - 0.35, -0.12, ODD.z + 0.35), again = ramp(t, THANKS + 0.1, THANKS + 0.5); small.visible = t > BITE + 1.2 && (fly < 1 || again > 0)
        if (again > 0) { small.position.set(ODD.x - 0.35, lerp(-0.25, 0.02, again) + 0.015 * Math.sin(t * 5), ODD.z + 0.35); small.rotation.set(-0.3, Math.PI, 0.1 * Math.sin(t * 6), 'YXZ'); small.claws.forEach(({ c }, i) => c.rotation.set(0.15, i ? 0.35 + 0.45 * Math.sin(t * 9) : -0.35, 0)); small.scale.setScalar(0.7) } else {
          p.copy(cage.position).setY(cage.position.y + 0.02); small.position.lerpVectors(p, HAND, out).lerp(SPLASH, fly); small.position.y += 0.35 * hop(fly, 0, 1); small.rotation.set(0.75 * out - 7 * fly, lerp(0.4, Math.PI / 2, out), 0, 'YXZ'); small.rotation.z = 0; small.scale.setScalar(0.46); small.tail.rotation.x = 0.4 * Math.sin(t * 13); small.claws.forEach(({ c }, i) => c.rotation.set(-0.2, (i ? 1 : -1) * (0.3 + 0.3 * Math.sin(t * 8 + i)), 0)) }
        stick.visible = t > UP + 0.7 && t < BACK - 0.1; stick.position.set(hx, 0.25, hz + 0.27); stick.scale.setScalar(pop(part(t, UP + 0.7, UP + 0.95)))
        // Half of them wave with the left, and half with the right.
        const used = [0, 0, 0, 0]; for (const { x, z: v, left, i } of KIN) { const k = part(t, THANKS + i * 0.055, THANKS + 0.45 + i * 0.055), wave = Math.sin(t * 7.8 + i * 0.4) > 0 ? 0 : 1, c = (left ? 0 : 2) + wave; for (const n of [c, (left ? 0 : 2) + 1 - wave]) family[n].put(used[n]++, p.set(x, lerp(-0.6, 0.0, pop(k)) + 0.025 * Math.sin(t * 3 + i), v), q.setFromEuler(e.set(0, 0.25 * Math.sin(i * 2) + 0.05, 0.05 * Math.sin(t * 7.8 + i))), n === c && k > 0 ? 1.5 : 0) } family.forEach((f) => f.send())
        man.position.y += 0.05 * Math.abs(Math.sin(t * 9)) * ramp(t, THANKS + 0.8, THANKS + 1); if (t > THANKS + 0.8) arms[1].rotation.set(-2.7, 0, 0.3 + 0.35 * Math.sin(t * 9))
        old.pot.visible = old.pot.visible && t < SET
      },
    }
  },
})

/** A pot: a cage of laths with a net over it. */
function trap(kit: Parameters<typeof lobster>[0], parent: T.Object3D) {
  const g = kit.live(parent), W = 0.11, D = 0.075, H = 0.12; for (const y of [0, H]) { for (const z of [-D, D]) kit.rod(g, '#8a6a4c', [-W, y, z], [W, y, z], 0.009); for (const x of [-W, 0, W]) kit.rod(g, '#8a6a4c', [x, y, -D], [x, y, D], 0.008) } for (const x of [-W, W]) for (const z of [-D, D]) kit.rod(g, '#8a6a4c', [x, 0, z], [x, H, z], 0.009); for (const y of [0.04, 0.08]) for (const z of [-D, D]) kit.rod(g, '#2f8f7a', [-W, y, z], [W, y, z], 0.005); return g
}

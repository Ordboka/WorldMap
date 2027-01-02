import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { smoke, steamer } from '../models'
import { SHIPS, along, heading, hush, ink, letters, lying, umlaut, waters } from '../stage'

export const title = 'The white boats sign the sea'
/** Out at sea, past the last rocks, as somebody who comes in from Finland reads it. */
const MID: [number, number] = [11.8, 8.9], YAW = 53, WIDE = 14

export default defineFinale({
  text: 'One evening every June, half a dozen old steamers and other archipelago boats blow their whistles in the city and set off together. They go out to Vaxholm, where there is a party in the harbour. Later the same evening they all come home again.',
  source: 'https://sv.wikipedia.org/wiki/Sk%C3%A4rg%C3%A5rdsb%C3%A5tens_dag',

  // The fleet whistles under the old town, steams out past Vaxholm and between the real islands, and writes the name with its wakes. Only the dots over the Ä are missing, and for those there are two boys on deck.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage, ...SHIPS)
    const GO = 1.7, SEA = 5.7, WRITTEN = 11.2, BERTH = 12.5, JUMPS = [13.5, 14.3], AWAY = 15.6, END = 19.4, sea = waters(stage), name = lying(stage, () => 0.02, { at: MID, wide: WIDE, yaw: YAW }), dip = umlaut(name.strokes), LONG = 0.86, HALF = LONG / 2 / name.size
    const deep = new T.MeshStandardMaterial({ color: '#8fd6df', roughness: 0.5, side: T.DoubleSide }), foam = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.18, side: T.DoubleSide }), put = (x: number, y: number, z: number) => name.put(x, y, z)

    // ---------- the fleet: two letters each, and a mahogany boat for the short ones ----------
    const mahogany = () => { const g = kit.live(root), o = kit.group(g, 0, 0, 0), hull = (k: number): [number, number][] => [[-0.5, -0.11 * k], [0.15, -0.12 * k], [0.52, 0], [0.15, 0.12 * k], [-0.5, 0.11 * k]]; o.scale.setScalar(0.72); kit.area(o, '#8a4a26', hull(1), { y: -0.05, h: 0.17, soft: false }); kit.area(o, '#c98f55', hull(0.85), { y: 0.115, h: 0.012, soft: false }); kit.box(o, '#fbf6ea', 0.34, 0.1, 0.15, 0, 0.12, 0); kit.box(o, kit.window, 0.35, 0.045, 0.155, 0, 0.155, 0); kit.box(o, '#8a4a26', 0.38, 0.016, 0.18, 0, 0.22, 0); return Object.assign(g, { funnel: [0, 0.2, 0] as [number, number, number] }) }
    /** Through the city and out to where the pen starts, already pointing the right way. */
    const ROUTE = (line: ReturnType<typeof pen>) => { const a = line.at(0, V()), b = line.way(0, 0.05, V()), s = name.put(a.x, a.y), e = name.put(a.x - b.x * 0.55, a.y - b.y * 0.55); return sea.way(-7.6, 3.1, sea.flow(e.x, e.z), e, s) }
    const ships = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [11, 11], [12, 12], [13, 13]].map(([a, b], i) => {
      const small = i === 5 || i === 7, g = small ? mahogany() : steamer(kit, root, LONG), strokes = letters(name.strokes, a, b), line = pen(strokes, 0.02), opts = { put, step: 0.015 }
      const wash = ink(root, strokes, line.starts, deep, { half: 0.1, z: 0.004, ...opts }), white = ink(root, strokes, line.starts, foam, { half: 0.055, z: 0.012, ...opts })
      return { g, line, wash, white, small, i, half: small ? 0.24 : HALF, puff: smoke(kit, g, g.funnel, small ? 1 : 4), specks: along(strokes, line.starts, 0.045), route: ROUTE(line) }
    })
    const mother = ships[6], lead = ships[0]
    // Passengers, and a captain who takes off the cap.
    const folk = [lead, mother].map((s, k) => Array.from({ length: k ? 5 : 7 }, (_, i) => { const d = doll(kit, s.g, ['#c8553c', '#3f78b5', '#f2efe6', '#e2a93a', '#4f8a5a'][i % 5], { hat: i % 3 ? undefined : '#e8d9a8', hair: ['#d9b05a', '#6d4630', '#c9c5bd'][i % 3] }), a = limb(kit, d, '#f0c09a', 1); d.scale.setScalar(0.24); d.position.set(-0.33 + i * 0.062, 0.176, (i % 2 ? 1 : -1) * 0.06); d.rotation.y = i % 2 ? 0 : Math.PI; return { d, a } }))
    const captain = doll(kit, lead.g, '#22315e', { trousers: '#22315e' }), salute = limb(kit, captain, '#22315e', 1), cap = kit.group(salute, 0.02, -0.2, 0); captain.scale.setScalar(0.3); captain.position.set(0.26, 0.165, 0.0); captain.rotation.y = 0.5; kit.disk(cap, '#ffffff', 0.085, 0.045); kit.disk(cap, '#22202b', 0.075, 0.02, 0, -0.01, 0.02)
    const boys = ['#d8402f', '#2f6fae'].map((c, i) => { const d = doll(kit, root, '#f0c09a', { trousers: c, hair: i ? '#6d4630' : '#e2c06a' }), arms = [-1, 1].map((s) => limb(kit, d, '#f0c09a', s)); d.scale.setScalar(0.36); return { d, arms } })

    // ---------- foam, spray and gulls ----------
    const bits = ships.flatMap((s) => s.specks.flatMap((d, i) => [-1, 1].map((k) => { const o = k * (0.058 + 0.05 * dice(i + s.i * 90, k)), n = V(d.x - Math.sin(d.turn) * o, d.y + Math.cos(d.turn) * o); return { p: name.put(n.x, n.y, 0.004), at: d.at, s, big: 0.3 + 0.55 * dice(i, k + 5) ** 2 } }))), froth = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.055, 0, 0, 0, 0.012)), bits.length)
    const rings = crowd(root, mould((g) => { const r = kit.ring(g, '#ffffff', 1, 0.09); r.rotation.x = Math.PI / 2; r.scale.z = 0.12 }), 6), blots = dip.map((d) => { const g = kit.live(root); g.position.copy(name.put(d.x, d.y, 0.006)); const a = new T.Mesh(new T.CircleGeometry(0.21, 28).rotateX(-Math.PI / 2), deep), b = new T.Mesh(new T.CircleGeometry(0.15, 28).rotateX(-Math.PI / 2), foam); b.position.y = 0.008; for (const m of [a, b]) { m.userData.keep = true; g.add(m) } return g })
    const gulls = Array.from({ length: 7 }, (_, i) => kit.gull(root, 0, 0, 0, 0.42 + 0.1 * (i % 3)))

    const w = V(), p = V(), v = V(), q = new T.Quaternion(), e = V()
    const LOW = [[43, 50, 59], [45, 52, 60], [47, 55, 62], [50, 57, 65], [52, 59, 67]], honk = (i: number, dur: number, delay = 0): void => LOW[i].forEach((n) => sound.note(n, { voice: 'brass', dur, vol: 0.055, delay }))
    const WALTZ = ['71:1 74:1 79:1', '78:2 76:1', '74:1 71:1 74:1', '72:3', '69:1 72:1 78:1', '76:2 74:1', '72:1 69:1 66:1', '67:3'], B = 60 / 192, BASS = [43, 43, 50, 45, 50, 50, 38, 43]
    const back: [number, number, number] = [MID[0] - 1.1, 0.2, MID[1] - 0.8], dips = name.put(0.1, dip[0].y)
    const place = ({ line }: (typeof ships)[number], d: number, out: T.Vector3) => { const k = Math.min(line.long, d); line.at(k, e); if (d > k) { line.way(k, 0.05, w); e.addScaledVector(w, d - k) } return name.put(e.x, e.y, 0, out) }
    const there = (i: number) => SEA + i * 0.09, run = (s: (typeof ships)[number], t: number) => pace(t, there(s.i), WRITTEN - (s.small ? 0.9 : 0) - (s.i === 6 ? 0.5 : 0), 0.06), pen2 = (s: (typeof ships)[number], t: number) => lerp(0, s.line.long + (s.i === 6 ? 0.02 : 0.3), run(s, t))
    /** One behind the other through the city, and out. */
    const cruise = (s: (typeof ships)[number], t: number, out: T.Vector3) => { const long = s.route.getLength(), k = (2.9 + (7 - s.i) * 0.68) / long; return s.route.getPointAt(Math.min(1, lerp(k, 1, pace(t, GO + s.i * 0.1, there(s.i), 0.16))), out).setY(0) }, pos = (s: (typeof ships)[number], t: number, out: T.Vector3) => (t < there(s.i) ? cruise(s, t, out) : place(s, pen2(s, t), out))
    const HARBOUR = cruise(lead, 0, V()), churn = crowd(root, mould((g) => kit.ball(g, '#eafafc', 0.06, 0, 0, 0, 0.012)), ships.length * 14)
    return {
      seconds: END,
      cues: [
        [0.05, () => sound.hiss({ from: 300, to: 420, dur: 2.2, vol: 0.06 })], [0.5, () => { honk(0, 0.8); sound.hiss({ from: 2400, to: 1600, dur: 0.8, vol: 0.07 }) }], ...[1, 2, 3, 4].map((i): Cue => [0.95 + i * 0.15, () => honk(i, 0.4)]), [1.6, () => { sound.glide(620, 640, { dur: 0.12, type: 'square', vol: 0.03 }); sound.glide(620, 640, { dur: 0.12, delay: 0.18, type: 'square', vol: 0.03 }) }],
        ...beat(GO + 0.2, B * 3, 10, (n) => { const i = n % 8; sound.tune(WALTZ[i], { bpm: 192, voice: 'brass', vol: 0.05 }); sound.note(BASS[i], { voice: 'organ', dur: B * 1.6, vol: 0.07 }); for (const k of [1, 2]) [BASS[i] + 12, BASS[i] + 16].forEach((m) => sound.note(m, { voice: 'organ', dur: B * 0.5, vol: 0.022, delay: k * B })) }),
        ...beat(GO, 0.9, 10, () => sound.hiss({ from: 700, to: 420, dur: 1, vol: 0.06 })), ...beat(4, 1.7, 5, (i) => sound.glide(1500 + i * 90, 900, { dur: 0.22, vol: 0.025 })),
        // Engines stop. Something is missing.
        [WRITTEN + 0.5, () => sound.note(50, { voice: 'bell', dur: 0.5, vol: 0.07 })], [WRITTEN + 0.75, () => sound.note(50, { voice: 'bell', dur: 0.5, vol: 0.07 })],
        ...JUMPS.flatMap((at, i): Cue[] => [[at - 0.1, () => sound.glide(420 + i * 90, 1300 + i * 200, { dur: 0.5, vol: 0.06 })], [at + 0.62, () => { sound.hiss({ from: 1600, to: 260, dur: 0.6, vol: 0.32 }); sound.note(38 + i * 5, { voice: 'wood', dur: 0.3, vol: 0.3 }); sparks.burst(name.put(dip[i].x, dip[i].y).setY(0.08), { n: 70, colors: ['#ffffff', '#dff4f7', '#9fdbe4'], up: 2.1, speed: 0.7, size: 0.026, gravity: 5 }) }]]),
        [AWAY + 0.2, () => { perform('boats', 'vaxholm'); LOW.forEach((_, i) => honk(i, 1.1, i * 0.07)); sound.hiss({ from: 2600, to: 1500, dur: 1, vol: 0.09 }) }], [AWAY + 1.3, () => sound.tune('74:.5 79:.5 83:.5 86:2', { bpm: 230, voice: 'brass', vol: 0.06 })], chord(sound, AWAY + 1.3, [43, 55, 59, 62, 67], { dur: 2 }),
      ],
      shots: [
        { at: 0, turn: 8, pitch: 27, near: 0.075, target: [HARBOUR.x - 0.1, 0.22, HARBOUR.z] }, { at: GO, turn: 10, pitch: 28, near: 0.095, target: [HARBOUR.x, 0.22, HARBOUR.z] }, ...follow((t) => cruise(lead, t - 0.35, V()), GO + 0.5, SEA - 0.4, (t) => { const k = ramp(t, GO + 0.5, SEA - 0.6); return { turn: lerp(12, 34, k), pitch: lerp(32, 44, k), near: lerp(0.13, 0.36, k) } }),
        { at: SEA + 1.6, turn: 40, pitch: 46, near: 0.46, target: back }, { at: WRITTEN + 0.1, turn: 40, pitch: 45, near: 0.47, target: back }, { at: BERTH + 0.5, turn: 34, pitch: 26, near: 0.105, target: [dips.x, 0.2, dips.z] }, { at: AWAY - 0.3, turn: 37, pitch: 27, near: 0.11, target: [dips.x, 0.2, dips.z] }, { at: AWAY + 1.5, turn: 39, pitch: 44, near: 0.46, target: back }, { at: END, turn: 34, pitch: 41, near: 0.52, target: [back[0] - 0.8, 0.2, back[2] - 0.6] },
      ],
      light: (t) => ({ night: 0, sky: ['#5fa6e0', '#dff0f8'], sun: '#fff3d6', much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        for (const s of ships) {
          const { g, line, i, half } = s, k0 = run(s, t), d = pen2(s, t), wet = Math.min(d - half * 0.8 + (half * 0.8 + 0.05) * ramp(k0, 0.96, 1), line.long)
          s.wash.shown(wet); s.white.shown(wet); pos(s, t, p); g.position.copy(p); line.way(Math.min(line.long, d), 0.16, w); let dir = heading(name.put, w); if (t < there(i)) { cruise(s, Math.max(GO + i * 0.1 + 0.3, t), v); cruise(s, Math.max(GO + i * 0.1 + 0.3, t) + 0.06, dir); dir.sub(v).normalize() }
          for (let n = 0; n < 14; n++) { const back = 0.05 + n * 0.045, on = t < there(i) + 0.4 && t - back > GO + i * 0.1 ? hold(t - back, GO + i * 0.1, GO + i * 0.1 + 0.5, there(i) - 0.2, there(i)) : 0; churn.put(i * 14 + n, pos(s, t - back, v).setY(0.02), q.identity(), on * (1.1 + n * 0.05) * (1 - n / 15)) }
          if (i === 6 && t > WRITTEN - 0.5) { // out of the crossbar, and up beside where the dots should be
            const k = ramp(t, WRITTEN - 0.5, BERTH), a = line.at(line.long, V()), x = lerp(a.x, 0.36, Math.sin((k * Math.PI) / 2)), y = lerp(a.y, dip[0].y + 0.02, 1 - Math.cos((k * Math.PI) / 2)), turn = (k * Math.PI) / 2
            name.put(x, y, 0, p); g.position.copy(p); dir = heading(name.put, V(Math.cos(turn), Math.sin(turn)))
          }
          g.rotation.set(0, Math.atan2(-dir.z, dir.x), 0); g.position.y = 0.012 * Math.sin(t * 2.4 + i); g.rotation.x = 0.03 * Math.sin(t * 1.9 + i * 2)
          s.puff(t * 1.2, t < GO ? 0.2 : 1)
        }
        bits.forEach(({ p: at, at: far, s, big }, i) => { const d = pen2(s, t) - s.half * 0.6, k = part(d - far, 0, 0.35); froth.put(i, at, q.identity(), k > 0 ? big * (1.9 - 0.9 * k) * (1 + 0.18 * Math.sin(t * 3 + i)) : 0) }); froth.send(); churn.send()
        const wave = hold(t, 0.4, 0.7, 2.2, 2.6); salute.rotation.x = -2.9 * wave; salute.rotation.z = 0.35 * wave * Math.sin(t * 9); 
        folk.forEach((f, k) => f.forEach(({ a }, i) => { const h = k ? hold(t, JUMPS[0] + 0.7, JUMPS[0] + 1, END - 1, END - 0.5) : hold(t, 0.8 + i * 0.05, 1.1 + i * 0.05, 2.5, 3); a.rotation.x = -2.7 * h; a.rotation.z = 0.5 * h * Math.sin(t * 10 + i) }))
        // One, two.
        boys.forEach(({ d, arms }, i) => {
          const at = JUMPS[i], from = mother.g.localToWorld(V(0.25 - i * 0.23, 0.185, 0.06)), to = name.put(dip[i].x, dip[i].y), k = part(t, at, at + 0.62), out = part(t, at + 1.1, at + 1.4), side = Math.atan2(to.x - from.x, to.z - from.z); root.worldToLocal(from)
          d.visible = t > 0.01; d.position.lerpVectors(from, to, k); if (k > 0) d.position.y = lerp(from.y, -0.02, k * k) + 0.42 * hop(k, 0, 1); if (k >= 1) d.position.y = -0.2 + 0.1 * pop(out) + 0.008 * Math.sin(t * 5 + i)
          const crouch = hold(t, at - 0.35, at - 0.1, at, at + 0.05), tuck = hold(k, 0.15, 0.4, 0.95, 1); d.rotation.set(k < 1 ? -k * Math.PI * 2 * (i ? -1 : 1) * (k > 0 ? 1 : 0) : 0, k >= 1 ? ((YAW - 12) * Math.PI) / 180 : side, 0, 'YXZ'); d.scale.set(0.36, 0.36 * (1 - 0.25 * crouch - 0.3 * tuck), 0.36)
          const joy = t > at + 1.1 ? hold(t, at + 1.1, at + 1.3, END - 0.6, END) : 0; arms.forEach((a, s) => { a.rotation.x = -1.2 * crouch - 2.2 * tuck - 2.8 * joy; a.rotation.z = joy * (s ? 1 : -1) * (0.3 + 0.3 * Math.sin(t * 9 + i)) })
          const open = part(t, at + 0.6, at + 1.1); blots[i].visible = open > 0; blots[i].scale.setScalar(Math.max(0.01, pop(open)))
          for (let n = 0; n < 3; n++) { const r = part(t, at + 0.62 + n * 0.22, at + 2 + n * 0.22); rings.put(i * 3 + n, name.put(dip[i].x, dip[i].y, 0.012), q.identity(), r > 0 && r < 1 ? p.set(0.12 + 0.42 * r, 0.5 * (1 - r) + 0.01, 0.12 + 0.42 * r) : 0) }
        }); rings.send()
        gulls.forEach((g, i) => { const s = ships[i % 5]; pos(s, t - 0.3, p); const a = t * 1.5 + i * 1.7; g.position.set(p.x + Math.cos(a) * 0.55, 0.85 + 0.12 * Math.sin(t * 1.3 + i), p.z + Math.sin(a) * 0.55); g.rotation.y = -a - Math.PI / 2; g.flap(t * 9 + i * 2) })
      },
    }
  },
})

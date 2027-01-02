import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, chord, crowd, mould } from '@/engine/stagecraft'
import { CRANE, G } from '../land'
import { bicycle, clear, quiet, tall } from '../revue'
import { cast } from '../stage'

export const title = 'One bicycle too many'
type Row = { line: [number, number][]; from: number; speed?: number; grey?: boolean }

export default defineFinale({
  text: 'The bicycle garage under Malmö Central Station has 1,500 free places and another 700 behind a lock. There are air pumps, a workshop, and screens that say when your train leaves. One floor down, where nothing can blow over.',
  source: 'https://malmo.se/Bo-och-leva/Stadsmiljo-och-trafik/Trafik/For-dig-som-cyklar/Bike--Ride.html',

  // Three hundred bicycles in a row, and one free place. He parks his with the greatest care. Then he turns round, with his rucksack on. It goes down the whole row, and up every side street of it, and there is nothing to be done but watch what it writes. And then it comes back along the other side, for his.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), Y0 = G + 0.006, SIZE = 0.47, B = 0.86, GAP = 0.036, BUMP = 3.75, FALL = 4.55, V0 = 0.56, END = 19.4
    quiet(stage, (x, z) => x > 0.5 && x < 3.5 && z > -9.6 && z < -7.25)
    clear(stage, (x, y, z) => y > G + 0.03 && x > 0.2 && x < 3.45 && z > -9.3 && z < -7.1 && !(z < -8.75 && y < G + 0.14))
    for (const d of stage.doors) if (Math.hypot(d.group.position.x - CRANE[0], d.group.position.z - CRANE[1]) < 2.2) away(root, d.group)
    kit.box(root, '#c6c0b4', 2.72, 0.008, 1.3, CRANE[0] - 0.02, G - 0.004, -8.32)

    // ---------- the rows ----------
    // In letters, from the foot of the M. The long row runs below the name, and every letter is a side street of it.
    const WIDE = 4.66, LEFT = CRANE[0] - (WIDE * SIZE) / 2, BASE = -8.17, LOW = -0.3, BACK = -0.66, at = (x: number, y: number) => V(LEFT + x * SIZE, Y0, BASE - y * SIZE), when = (x: number) => FALL + ((x + 0.3) * SIZE) / V0
    const round = (x: number, s: number): [number, number][] => Array.from({ length: 25 }, (_, i) => { const a = -Math.PI / 2 + (s * i * Math.PI) / 24.6; return [x + 0.4 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)] }), A = 1.1, L = 2.06, M = 2.84, O = 4.32, rows: Row[] = [
      { line: [[-0.3, LOW], [WIDE + 0.12, LOW], [WIDE + 0.26, LOW - 0.06], [WIDE + 0.32, (LOW + BACK) / 2], [WIDE + 0.26, BACK + 0.06], [WIDE + 0.12, BACK], [-0.2, BACK]], from: FALL, grey: true },
      ...[0, M].flatMap((x): Row[] => [{ line: [[x, 0], [x, 1], [x + 0.42, 0.34]], from: when(x) }, { line: [[x + 0.84, 0], [x + 0.84, 1], [x + 0.47, 0.42]], from: when(x + 0.84) }]),
      { line: [[A, 0], [A + 0.36, 1]], from: when(A) }, { line: [[A + 0.72, 0], [A + 0.39, 0.92]], from: when(A + 0.72) }, { line: [[A + 0.2, 0.33], [A + 0.52, 0.33]], from: when(A) + (0.33 * SIZE) / V0 + 0.1 },
      { line: [[L, 0], [L, 1]], from: when(L) }, { line: [[L + 0.12, 0.16], [L + 0.54, 0.16]], from: when(L) + 0.12 }, { line: round(O, 1), from: when(O) }, { line: round(O, -1), from: when(O) },
      ...[-0.2, 0.2].map((x): Row => ({ line: [[O + x - 0.05, 1.33], [O + x + 0.07, 1.33]], from: when(O) + (1.5 * SIZE) / V0 + 0.22 + (x > 0 ? 0.12 : 0) })),
    ]
    const spots = rows.flatMap(({ line, from, grey }, r) => { const pts = line.map(([x, y]) => at(x, y)), run = [0]; pts.slice(1).forEach((p, i) => run.push(run[i] + p.distanceTo(pts[i]))); const long = run[run.length - 1], n = Math.max(3, Math.round(long / GAP)), on = (d: number, out = V()) => { d = Math.min(long, Math.max(0, d)); let i = 0; while (i < run.length - 2 && d > run[i + 1]) i++; return out.lerpVectors(pts[i], pts[i + 1], part(d, run[i], run[i + 1])) }; return Array.from({ length: n + 1 }, (_, i) => { const d = (i / n) * long, way = on(d + 0.045).sub(on(d - 0.045)).normalize(); return { p: on(d), way, at: from + d / (grey && d > long * 0.52 ? V0 : V0), last: i === n, r, grey: !!grey, seed: r * 50 + i } }) })
    const first = spots.filter((s) => s.r === 0), HOME = first[first.length - 1], ARRIVE = HOME.at, LOOSE = ARRIVE + 1.35, HIT = LOOSE + 0.42
    const bikes = crowd(root, mould((g) => bicycle(kit, g)), spots.length), HUES = ['#e2352a', '#f0562a', '#f2872a', '#e2352a', '#d92f5a']; bikes.mesh.castShadow = true; const dull = spots.map((_, i) => new T.Color(['#aab3ba', '#8f9aa3', '#c2c8cc'][i % 3])), bright = spots.map((_, i) => new T.Color(HUES[Math.floor(dice(i, 4) * 5)])), hue = new T.Color(); bikes.tint(spots.indexOf(HOME), '#2f6fe0')
    const wheels = [-1, 1].map((s) => { const g = kit.live(root); kit.mesh(g, new T.TorusGeometry(0.031, 0.0065, 5, 16), '#2b2d34'); kit.disk(g, '#f2872a', 0.028, 0.004, 0, 0, -0.002, 0.028, 14).rotation.x = Math.PI / 2; return { g, s } })

    // ---------- the one who is careful ----------
    const man = cast(stage, root, '#4f8f6a', { trousers: '#3a3640', hair: '#c9a25a', hat: '#f1ede2' }, 0.37), pack = kit.live(man.g, 0, 0.17, -0.13); kit.ball(pack, '#e8a02f', 0.115, 0, 0.08, 0, 0.14, 0.1); kit.box(pack, '#b8702a', 0.15, 0.06, 0.05, 0, 0.0, -0.08); kit.rod(pack, '#3f6fa3', [-0.12, 0.23, 0], [0.12, 0.23, 0], 0.04)
    const START = first[0].p, H = HOME.p, STAND = V(H.x - 0.14, Y0, H.z - 0.01), p = V(), q = new T.Quaternion(), face = new T.Quaternion(), side = V(), m4 = new T.Matrix4(), UP = V(0, 1, 0), ax = V()
    const ding = (n: number, vol = 0.08) => sound.pluck(n, instruments.bicycle, { vol }), SCALE = [72, 74, 76, 79, 81, 84, 86, 88, 91], step = (t: number) => sound.hiss({ from: 1700, to: 900, dur: 0.05, vol: t })
    const middle: [number, number, number] = [CRANE[0], G, -8.33]
    return {
      seconds: END,
      cues: [
        ...Array.from({ length: 7 }, (_, i): Cue => [0.5 + i * 0.17, () => step(0.04)]), [1.8, () => sound.note(64, { voice: 'wood', dur: 0.06, vol: 0.14 })], [2.3, () => ding(84, 0.1)], [2.85, () => sound.tune('67:.5 71:.5 74:1', { bpm: 190, voice: 'glass', vol: 0.07 })],
        [BUMP, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }); ding(79, 0.05) }], [BUMP + 0.25, () => sound.glide(300, 360, { dur: 0.25, vol: 0.04, type: 'triangle' })], [BUMP + 0.52, () => sound.glide(360, 300, { dur: 0.3, vol: 0.04, type: 'triangle' })],
        // Each of them has a bell. The further it gets, the more of them there are.
        ...first.filter((_, i) => i % 3 === 0).map((s, i): Cue => [s.at + 0.1, () => { sound.note(52 + (i % 5), { voice: 'wood', dur: 0.03, vol: 0.1 }); sound.hiss({ from: 2400, to: 1300, dur: 0.05, vol: 0.05 }) }]), ...first.filter((_, i) => i % 7 === 3).map((s, i): Cue => [s.at + 0.12, () => ding(SCALE[(i * 2 + (i % 3)) % 9], 0.07)]),
        ...rows.slice(1).map((r, i): Cue => [r.from + 0.1, () => sound.note([60, 64, 62, 67, 67, 72, 69, 64, 67, 72, 76, 79, 84][i], { voice: 'glass', dur: 0.5, vol: 0.1 })]), chord(sound, spots[spots.length - 1].at + 0.2, [48, 55, 60, 64, 72], { dur: 1.6 }),
        [ARRIVE + 0.05, () => { sound.note(47, { voice: 'wood', dur: 0.12, vol: 0.2 }) }], [ARRIVE + 0.5, () => sound.glide(520, 330, { dur: 0.55, vol: 0.05 })], [HIT, () => { sound.note(41, { voice: 'wood', dur: 0.2, vol: 0.28 }); ding(91, 0.15); sparks.burst(H.clone().setY(Y0 + 0.04), { n: 12, colors: ['#e8e2d4', '#ffffff'], up: 0.4, speed: 0.4, size: 0.018 }) }], [HIT + 0.75, () => sound.tune('76:.5 72:.5 67:1', { bpm: 170, voice: 'brass', vol: 0.06 })], [HIT + 1.6, () => { ding(84); chord(sound, 0, [48, 60, 64, 67, 72], { dur: 2.2 })[1]() }],
      ],
      shots: [
        { at: 0, turn: -24, pitch: 17, near: 0.03, target: [H.x + 0.02, G + 0.11, H.z - 0.08] }, { at: BUMP + 0.3, turn: -20, pitch: 18, near: 0.029, target: [H.x + 0.04, G + 0.1, H.z - 0.1] }, { at: FALL + 0.5, turn: -16, pitch: 20, near: 0.036, target: [H.x + 0.2, G + 0.08, H.z - 0.12] }, { at: FALL + 2.2, turn: -6, pitch: 42, near: phone ? 0.05 : 0.062, target: [CRANE[0] - 0.35, G, -8.3] }, { at: FALL + 4.4, turn: 0, pitch: 58, near: phone ? 0.078 : 0.072, target: middle }, { at: FALL + 6.5, turn: 0, pitch: 60, near: phone ? 0.078 : 0.071, target: middle },
        { at: ARRIVE - 1.0, turn: -14, pitch: 24, near: 0.036, target: [H.x + 0.12, G + 0.1, H.z - 0.06] }, { at: HIT + 0.35, turn: -18, pitch: 20, near: 0.033, target: [H.x + 0.06, G + 0.1, H.z - 0.06] }, { at: HIT + 2.0, turn: 0, pitch: 58, near: phone ? 0.078 : 0.071, target: middle }, { at: END, turn: 0, pitch: 60, near: phone ? 0.077 : 0.069, target: middle },
      ],
      light: (t) => ({ night: 0, sky: ['#5fa4e0', '#ffe9c4'], sun: '#ffe6b8', much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        // Nobody falls alone: each one lies on the next, and only the last of a row lies flat.
        const lie = (from: number, flat: number) => { const k = part(t, from, from + 0.34); return flat * k * k + 0.1 * boing(t, from + 0.34, 24, 9) * -1 }, sway = 0.2 * Math.sin((t - BUMP) * 6.3) * hold(t, BUMP, BUMP + 0.1, FALL - 0.1, FALL)
        spots.forEach((s, i) => {
          side.crossVectors(s.way, UP).normalize(); face.setFromRotationMatrix(m4.makeBasis(side, UP, ax.crossVectors(side, UP))); ax.crossVectors(UP, s.way); let a = lie(s.at, s.last && !s.grey ? 1.5 : 1.2); if (i === 0) a += sway; p.copy(s.p)
          if (s === HOME) { const roll = ramp(t, 0.45, 1.75), set = 0.09 * Math.sin((t - 1.8) * 9) * hold(t, 1.8, 1.9, 2.3, 2.5); a = 0.28 * hold(t, ARRIVE, ARRIVE + 0.15, LOOSE - 0.5, LOOSE - 0.25) + 0.04 * Math.sin(t * 30) * hold(t, ARRIVE, ARRIVE + 0.1, LOOSE - 0.6, LOOSE - 0.5) + 1.52 * part(t, LOOSE, HIT) ** 2 - 0.12 * boing(t, HIT, 24, 8); p.z += 0.42 * (1 - roll); p.x += set * 0.05; q.setFromAxisAngle(UP, set * 0.6); face.premultiply(q) }
          // They show their colours lying down.
          if (s !== HOME) bikes.tint(i, s.grey ? dull[i] : hue.copy(dull[i]).lerp(bright[i], ramp(a, 0.1, 1)))
          q.setFromAxisAngle(ax, a).multiply(face); bikes.put(i, p, q, B)
        }); bikes.send()
        // Two front wheels have had enough, and roll on by themselves.
        wheels.forEach(({ g, s }) => { const from = when(O) + (1.5 * SIZE) / V0 - 0.05, k = part(t, from, from + 0.3 + (s > 0 ? 0.12 : 0)), a = at(O + s * 0.08, 0.98), b = at(O + s * 0.2, 1.28); g.visible = k > 0; g.position.lerpVectors(a, b, k); g.position.y = Y0 + lerp(0.036, 0.05, ramp(k, 0.9, 1)) + 0.05 * hop(k, 0, 0.5); g.rotation.set(0, Math.PI / 2 - s * 0.45, -k * 7, 'YXZ'); if (k >= 1) g.rotation.set(-Math.PI / 2, 0, 0) })

        // He rolls it in, sets it straight, rings the bell once, is pleased. And turns round.
        const roll = ramp(t, 0.45, 1.75), admire = hold(t, 2.5, 2.8, 3.3, 3.5), about = ramp(t, 3.4, BUMP + 0.04), oh = hold(t, BUMP + 0.35, BUMP + 0.55, ARRIVE - 1.1, ARRIVE - 0.9), grab = hold(t, ARRIVE - 0.5, ARRIVE - 0.2, LOOSE - 0.45, LOOSE - 0.25), wipe = hold(t, LOOSE - 0.3, LOOSE - 0.1, HIT - 0.05, HIT + 0.1), shrug = hold(t, HIT + 0.5, HIT + 0.75, END - 1, END - 0.6)
        man.g.position.copy(STAND); man.g.position.z += 0.42 * (1 - roll); man.g.position.x -= 0.05 * admire; man.g.position.lerp(p.set(START.x - 0.12, Y0, (START.z + H.z) / 2 + 0.01), 0.75 * about * (1 - ramp(t, ARRIVE - 1.0, ARRIVE - 0.5))); man.g.position.y = Y0 + 0.012 * Math.abs(Math.sin(t * 13)) * (roll > 0 && roll < 1 ? 1 : 0) + 0.03 * hop(t, BUMP + 0.3, BUMP + 0.6) + 0.04 * hop(t, HIT, HIT + 0.3)
        // Facing away from us he works, facing us he has noticed nothing yet, and then he follows it with his eyes.
        const look = lerp(lerp(lerp(2.3, 1.57, ramp(t, 1.65, 1.95)), -0.35, about), 1.9, ramp(t, BUMP + 0.5, BUMP + 0.8)), turned = lerp(look, 1.5, ramp(t, ARRIVE - 1.0, ARRIVE - 0.6)); man.g.rotation.set(0.05 * wipe, lerp(lerp(turned, 0.35, ramp(t, LOOSE - 0.35, LOOSE - 0.05)), 0.0, ramp(t, HIT + 0.35, HIT + 0.6)), -0.1 * grab)
        man.arms.forEach((m, i) => { const s = i ? 1 : -1, push = 1 - ramp(t, 2.3, 2.55); m.rotation.set(-0.12 - 1.25 * push - (i ? 0 : 0) - 2.6 * oh - 1.45 * grab - (i ? 2.5 * wipe : 0) - 0.5 * admire - 0.75 * shrug, 0, s * (0.25 * shrug * 3 - 0.45 * oh - 0.5 * admire)) })
      },
    }
  },
})

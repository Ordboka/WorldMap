import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, crowd, mould, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { clear, leap, name, stand, walk } from '../stage'

export const title = 'Out of the sauna, into the sea'

export default defineFinale({
  text: 'The cold bath house in Varberg stands on 383 wooden poles that go down into the sea bed. Salt water, wind and shipworm have been nibbling at it since 1903. Some of the poles had to be changed in 2010, and they will not have been the last.',
  source: 'https://www.svt.se/nyheter/lokalt/halland/da-stanger-varbergs-kallbadhus-for-renovering',

  // Early morning at the real bath house. Seven people come out of the sauna red-hot and swim off, and the sea is so cold that it freezes behind them. They come back with the ice still round their middles, and one of them does not fit through the door.
  show(stage) {
    const { kit, sound, sparks } = stage, { g, w, to } = stand(stage), spot = ground().spot('bath'); clear(stage, (o) => { const d = Math.hypot(o.position.x - spot.x, o.position.z - spot.z); return d > 0.1 && d < 1.6 })
    const OPEN = 1.2, SINK = 4.3, DONE = 10.4, OUT = 11.0, STUCK = 14.1, CRASH = 16.2, END = 18.8, ICE = 0.03

    // ---------- the bath house as it stands there; it only gets two doors that open ----------
    const S = 1, AT = [-7.92, 5.39], K = 0.52, deck = 0.194 * S, house = kit.live(g, AT[0], 0, AT[1])
    // Two doors that open outwards, with the heat behind them.
    const door = [-1, 1].map((s) => { const x = AT[0] + s * 0.6 * S, z = AT[1] - 0.135 * S; kit.box(g, kit.lit('#ff8a3a'), 0.13, 0.19, 0.012, x, deck, z); const d = kit.live(g, x - s * 0.065, deck, z + 0.01); kit.box(d, '#7a4a2c', 0.13, 0.19, 0.014, s * 0.065, 0, 0); kit.box(d, '#e9b56a', 0.055, 0.055, 0.018, s * 0.065, 0.11, 0); return { d, x, z, s } })
    const stair = (s: number, out = 0): [number, number] => [AT[0] + s * 0.61 * S, AT[1] + (0.42 + out) * S]

    // ---------- the name: ice, one swimmer to a letter ----------
    const word = name(stage, [1.1, 7.8], 11.7, () => 0), rime = new T.MeshStandardMaterial({ color: '#a9d8ea', roughness: 0.5 }), white = new T.MeshStandardMaterial({ color: '#f7fcff', roughness: 0.55, emissive: '#cfe6f2', emissiveIntensity: 0.25 })
    const SKIN = ['#f0c09a', '#e8b088', '#f3cba8', '#b57a50', '#f0c09a', '#d99c74', '#f3cba8'], HAIR = ['#6d4630', '#c9c5bd', '#e2c069', '#2b2430', '#a8623a', '#c9c5bd', '#6d4630']
    const HOT = new T.Color('#f0452c'), COLD = new T.Color('#8fb4e6')
    const team = [...'HALLAND'].map((_, i) => {
      const mine = word.strokes.filter((s) => s.letter === i), way = pen(mine, 0.32), wet = [band(g, mine, way.starts, rime, { half: 0.105, put: (x, y) => word.put(x, y).setY(0.016) }), band(g, mine, way.starts, white, { half: 0.074, put: (x, y) => word.put(x, y).setY(ICE) })]
      const o = kit.live(g), body = kit.live(o), skin = new T.MeshStandardMaterial({ roughness: 0.8 }), man = doll(kit, body, SKIN[i], { trousers: SKIN[i], skin: SKIN[i], hair: HAIR[i] }); man.traverse((m) => { if (m instanceof T.Mesh && (m.material as T.MeshStandardMaterial).color?.getHexString() === new T.Color(SKIN[i]).getHexString()) m.material = skin })
      const arms = [-1, 1].map((s) => { const a = limb(kit, man, SKIN[i], s, 0.17, SKIN[i]); a.traverse((m) => { if (m instanceof T.Mesh) m.material = skin }); return a })
      if (i % 2) kit.ball(man, HAIR[i], 0.045, 0, 0.55, -0.03) // a bun, for the ladies' side
      const towel = kit.live(man); kit.lathe(towel, ['#3f9fd0', '#f2c230', '#fbf8f0', '#4fae7a', '#d9709a', '#ef8a3a', '#e0503f'][i], [[0, 0.08], [0.12, 0.08], [0.125, 0.2], [0.115, 0.24], [0, 0.25]], 0, 0, 0, 12)
      const block = kit.live(man); kit.box(block, new T.MeshStandardMaterial({ color: '#c3e8f7', roughness: 0.15, transparent: true, opacity: 0.86 }), 0.35, 0.21, 0.3, 0, 0.05, 0); kit.box(block, '#f6fbfe', 0.36, 0.025, 0.31, 0, 0.255, 0); for (const [x, y] of [[-0.1, 0.05], [0.12, 0.16]]) kit.box(block, '#ffffff', 0.04, 0.015, 0.012, x, y, 0.151).rotation.z = 0.7
      const s = i < 3 ? -1 : 1, n = i < 3 ? 2 - i : i - 3
      return { i, o, body, arms, towel, block, skin, tone: new T.Color(SKIN[i]), way, wet, s, go: OPEN + 0.25 + n * 0.24 + (s > 0 ? 0 : 0.12), start: word.put(mine[0].at(0).x, mine[0].at(0).y).setY(-0.07), end: word.put(mine.at(-1)!.at(1).x, mine.at(-1)!.at(1).y).setY(ICE) }
    })
    // Who is home first, and who comes last: the one from the D has the longest way.
    const HOME = [0, 1, 2, 3, 4, 5, 6].map((i) => OUT + 1.35 + i * 0.22), puffs = crowd(g, new T.SphereGeometry(1, 8, 6), 90, new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, roughness: 1, depthWrite: false })), bits = V(), a = V(), b = V(), q = new T.Quaternion(), UP = V(0, 1, 0)
    // Loose floes along the edges, each when it gets that cold.
    const floes = team.flatMap((m) => m.way.starts.flatMap((from, k) => { const s = word.strokes.filter((q) => q.letter === m.i)[k], n = Math.round(s.long / 0.3); return Array.from({ length: n }, (_, i) => { const u = (i + 0.2 + 0.6 * dice(i, k + m.i * 3)) / n, p = s.at(u), v = s.way(u), e = (dice(i, m.i + 9) < 0.5 ? 1 : -1) * (0.09 + 0.11 * dice(i, k)); return { m, d: from + u * s.long, p: word.put(p.x - v.y * e, p.y + v.x * e).setY(0.004), turn: dice(k, i) * 6, big: 0.35 + 0.75 * dice(i, m.i) } }) })), slabs = crowd(g, mould((q) => { kit.disk(q, '#eef8fc', 0.12, 0.035, 0, 0, 0, 0.11, 6) }), floes.length)
    const gate = door[1]
    const POLKA = '67:.5 67:.5 72:1 72:.5 74:.5 76:1 72:.5 76:.5 79:.5 77:.5 76:.5 74:.5 77:1 74:.5 74:.5 71:1 71:.5 72:.5 74:1 71:.5 74:.5 77:.5 76:.5 74:.5 71:.5 72:2'
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 500, to: 900, dur: 1.4, vol: 0.06 })], ...beat(0.35, 0.3, 3, (i) => sound.note(40 + i, { voice: 'wood', dur: 0.1, vol: 0.12 })),
        [OPEN, () => { sound.hiss({ from: 900, to: 3200, dur: 1.2, vol: 0.2 }); sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.25 }) }], ...team.map(({ go, i }): Cue => [go + 0.5, () => sound.glide(520 + i * 50, 900 + i * 40, { dur: 0.35, vol: 0.05, type: 'triangle' })]),
        ...team.map(({ go, i }): Cue => [go + 1.05, () => { sound.note(52 + i * 2, { voice: 'wood', dur: 0.12, vol: 0.16 }); sound.hiss({ from: 2600, to: 1500, dur: 0.9, vol: 0.035 }) }]),
        [SINK - 0.1, () => { sound.hiss({ from: 5200, to: 1800, dur: 1.5, vol: 0.2 }); sound.glide(500, 160, { dur: 0.6, vol: 0.06 }) }], [SINK + 0.4, () => sound.tune(POLKA, { bpm: 250, voice: 'wood', vol: 0.13 })], ...beat(SINK + 0.4, 0.48, 12, (i) => { sound.note([48, 48, 48, 53, 43, 43, 43, 48, 48, 43, 48, 48][i], { voice: 'brass', dur: 0.18, vol: 0.05 }); sound.hiss({ from: 1700, to: 700, dur: 0.25, vol: 0.04 }) }),
        [DONE + 0.1, () => beat(0, 0.07, 9, () => {}).forEach(([d], i) => sound.note(84 + (i % 2), { delay: d, voice: 'wood', dur: 0.03, vol: 0.09 }))], [OUT, () => { sound.hiss({ from: 1500, to: 500, dur: 0.4, vol: 0.14 }); for (let i = 0; i < 7; i++) sound.note(88 + (i % 3) * 3, { delay: i * 0.04, voice: 'glass', dur: 0.2, vol: 0.05 }) }],
        ...beat(OUT + 0.4, 0.17, 14, (i) => sound.note(60 + (i % 2) * 5, { voice: 'wood', dur: 0.05, vol: 0.1 })),
        [STUCK, () => { sound.note(36, { voice: 'wood', dur: 0.25, vol: 0.3 }); sound.note(91, { voice: 'glass', dur: 0.3, vol: 0.09 }) }], [STUCK + 0.75, () => { sound.note(36, { voice: 'wood', dur: 0.25, vol: 0.3 }); sound.note(92, { voice: 'glass', dur: 0.3, vol: 0.09 }) }], [STUCK + 1.2, () => sound.glide(200, 500, { dur: 0.8, vol: 0.05, type: 'triangle' })],
        [CRASH, () => { sound.note(33, { voice: 'wood', dur: 0.4, vol: 0.35 }); for (let i = 0; i < 14; i++) sound.note(79 + ((i * 7) % 24), { delay: i * 0.03, voice: 'glass', dur: 0.35, vol: 0.06 }); sparks.burst(w(gate.x, deck + 0.18, gate.z + 0.1), { n: 44, colors: ['#ffffff', '#c3e8f7', '#9fd6ee'], up: 1.3, speed: 0.9, size: 0.02 }) }],
        [CRASH + 0.4, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.3 })], [CRASH + 0.75, () => { sound.hiss({ from: 700, to: 4200, dur: 1.4, vol: 0.16 }); sound.tune('60:.5 64:.5 67:.5 72:2', { bpm: 200, voice: 'brass', vol: 0.06 }) }],
      ],
      shots: [
        { at: 0, turn: -6, pitch: 28, near: 0.12, target: to(AT[0] + 0.1, 0.25, AT[1] + 0.2) }, { at: OPEN + 0.7, turn: 2, pitch: 27, near: 0.085, target: to(AT[0] + 0.1, 0.22, AT[1] + 0.35) }, { at: 2.9, turn: 2, pitch: 30, near: 0.11, target: to(AT[0] + 0.6, 0.1, AT[1] + 0.9) }, { at: SINK, turn: 2, pitch: 38, near: 0.24, target: to(-5.6, 0, 6.4) },
        { at: SINK + 1.8, turn: 2, pitch: 38, near: 0.2, target: to(-3.6, 0.1, 7.2) }, { at: 8.4, turn: 0, pitch: 51, near: 0.47, target: to(0.2, 0, 5.9) }, { at: OUT, turn: 0, pitch: 52, near: 0.48, target: to(0.3, 0, 5.9) },
        { at: OUT + 1.8, turn: 0, pitch: 38, near: 0.22, target: to(-6, 0.1, 6.1) }, { at: STUCK - 0.2, turn: 4, pitch: 26, near: 0.05, target: to(gate.x - 0.1, deck + 0.08, gate.z + 0.15) }, { at: CRASH + 0.4, turn: 4, pitch: 26, near: 0.05, target: to(gate.x - 0.1, deck + 0.08, gate.z + 0.15) }, { at: CRASH + 1.7, turn: 0, pitch: 51, near: 0.48, target: to(-0.3, 0, 5.8) }, { at: END, turn: 0, pitch: 51, near: 0.48, target: to(-0.3, 0, 5.8) },
      ],
      light: (t) => ({ night: 0.2, sky: ['#6f8fc8', '#ffd3c2'], sun: '#ffc7a6', much: 0.9 * hold(t, 0, 0.4, END - 0.5, END) }),
      play(t) {
        const heat = hold(t, OPEN - 0.05, OPEN + 0.15, 3.6, 4) + hold(t, OUT + 0.9, OUT + 1.2, STUCK - 0.4, STUCK - 0.1); door.forEach(({ d, s }) => { const open = s > 0 ? Math.min(1, heat + hold(t, OUT + 0.9, OUT + 1.2, CRASH + 0.25, CRASH + 0.42)) : Math.min(1, heat); d.rotation.y = -s * 2.1 * open }); house.position.y = 0.02 * Math.sin(t * 60) * hold(t, CRASH, CRASH + 0.02, CRASH + 0.1, CRASH + 0.3)
        for (const m of team) {
          const { o, body, arms, towel, block, skin, way, wet, s, go, start, end, i } = m, size = K, row = i < 3 ? 2 - i : i - 3, d = door[s < 0 ? 0 : 1], foot = stair(s), low = stair(s, 0.36)
          o.visible = t > go - 0.2; o.scale.setScalar(size); body.rotation.set(0, 0, 0); body.position.set(0, 0, 0); o.rotation.set(0, 0, 0)
          const swim = pace(t, SINK + 0.35, DONE, 0.06) * way.long, back = t > OUT; wet.forEach((l) => l.shown(t < SINK + 0.4 ? -1 : t > DONE ? way.long + 1 : swim - 0.22)); towel.visible = t < SINK; block.visible = back && !(i === 6 && t > CRASH) && t < END
          // As red as a lobster, then less and less.
          const cold = ramp(t, SINK + 0.5, DONE); skin.color.copy(HOT).lerp(m.tone, ramp(cold, 0, 0.55)).lerp(COLD, 0.75 * ramp(cold, 0.6, 1)); if (i === 6 && t > CRASH) skin.color.lerp(HOT, ramp(t, CRASH + 0.2, CRASH + 1))
          if (t < SINK) { // out of the door, off the stairs, and away in a cloud of steam
            const j = part(t, go + 0.42, go + 1.02), slide = 1 - (1 - part(t, go + 1.0, SINK - 0.15)) ** 2.4
            if (t < go + 0.42) { walk(o, t, [d.x, d.z - 0.05], foot, go, go + 0.42, () => deck, 22, 0.06); arms.forEach((r, k) => r.rotation.set(-2.7, 0, (k ? -1 : 1) * 0.3)) }
            else { a.set(foot[0], deck, foot[1]); b.set(low[0] + s * 0.05 * row, -0.07, low[1] + 0.25 + 0.05 * row); if (j < 1) leap(o, j, a, b, 0.24); else o.position.lerpVectors(b, start, slide); const dir = Math.atan2(start.x - b.x, start.z - b.z); o.rotation.y = lerp(0, dir, ramp(j, 0.3, 1)); body.rotation.x = 1.25 * ramp(j, 0.3, 1); body.position.y = 0; o.rotation.y += j >= 1 ? 0.25 * Math.sin(t * 5 + i) * (1 - slide) : 0; arms.forEach((r, k) => r.rotation.set(-2.9, 0, (k ? -1 : 1) * lerp(0.3, 1.0, Math.abs(Math.sin(t * 6 + i))) + 0.0)) }
          } else if (!back) { // in, and along the letter
            const k = ramp(t, SINK, SINK + 0.4), p = way.at(swim, bits), over = p.z, dir = way.way(swim, 0.04, a), lift = over > 0.01; word.put(p.x, p.y, 0, o.position); o.position.y = lerp(-0.07, -0.13, k) + over * 0.6 + (lift ? 0.06 : 0) + 0.012 * Math.sin(t * 9 + i); body.rotation.x = 1.5 * (1 - k) + (lift ? 1.3 * hop(part(over, 0, 0.3), 0, 2) : 0) + 0.12; o.rotation.y = swim > 0 && t < DONE ? Math.atan2(dir.x, -dir.y) : Math.atan2(dir.x, -dir.y) * (1 - ramp(t, DONE, DONE + 0.3))
            const stroke = t * 11 + i; arms.forEach((r, n) => r.rotation.set(-1.5 - 0.35 * Math.sin(stroke), 0, (n ? 1 : -1) * (0.55 + 0.55 * Math.sin(stroke)))); if (t > DONE) { o.position.x += 0.012 * Math.sin(t * 70 + i); arms.forEach((r, n) => r.rotation.set(-1.9, 0, (n ? -1 : 1) * 0.75)) }
          } else { // out again, with the ice round the middle
            const up = part(t, OUT, OUT + 0.4), leave = OUT + 0.4, home = HOME[i] - (i === 6 ? 0.25 : 0), stop: [number, number] = i === 6 ? [d.x, d.z + 0.1] : [d.x, d.z + 0.02], near = s < 0 ? [low[0] - 0.03, low[1] + 0.18] as [number, number] : [low[0] + 0.1, low[1] + 0.16] as [number, number], step = 18
            arms.forEach((r, n) => r.rotation.set(-1.3 + 0.12 * Math.sin(t * 40 + n * 2), 0, (n ? -1 : 1) * 0.7))
            if (t < leave) { leap(o, up, a.copy(end).setY(-0.13), b.copy(end).add(V(0, 0, end.z > 8.6 ? 0.18 : 0.12)).setY(-0.1), 0.35) }
            else if (t < home) { walk(o, t, [end.x, end.z + (end.z > 8.6 ? 0.18 : 0.12)], near, leave, home, () => -0.1, step, 0.02); body.rotation.z = 0.2 * Math.sin(t * 9 + i); arms.forEach((r, n) => r.rotation.set(-1.5 + 0.6 * Math.sin(t * 16 + n * 3), 0, (n ? -1 : 1) * 0.6)) }
            else if (t < home + 0.3) { const k = part(t, home, home + 0.3); leap(o, k, a.set(near[0], -0.1, near[1]), b.set(foot[0], deck, foot[1]), 0.2); o.rotation.y = Math.PI }
            else if (i !== 6) { walk(o, t, foot, [d.x, d.z - 0.02], home + 0.3, home + 0.62, () => deck, step, 0.05); o.rotation.y = Math.PI; body.rotation.y = 1.5 * ramp(t, home + 0.4, home + 0.58); o.visible = t < home + 0.62 }
            else {
              const bang = STUCK, again = STUCK + 0.75, run = CRASH - 0.28; o.rotation.y = Math.PI
              const z = t < bang ? lerp(foot[1], stop[1], part(t, home + 0.3, bang) ** 1.3) : t < again ? stop[1] + 0.14 * hop(t, bang, again) : t < run ? stop[1] + 0.3 * ramp(t, again, again + 0.5) : lerp(stop[1] + 0.3, d.z - 0.05, part(t, run, CRASH))
              o.position.set(d.x, deck + (t < run && t > again + 0.5 ? 0 : 0.05 * Math.abs(Math.sin(t * step))), z); if (t > again + 0.15 && t < run) { o.rotation.y = Math.PI * (1 - 0.88 * hold(t, again + 0.2, again + 0.42, run - 0.3, run - 0.12)); body.rotation.z = 0.06 * Math.sin(t * 50) } if (t > run) body.rotation.x = 0.35; o.visible = t < CRASH + 0.05
            }
          }
        }
        // Steam: out of the doors, off the heads, and out of the ice.
        for (let i = 0; i < 90; i++) {
          const u = (t * (0.7 + 0.3 * dice(i, 1)) + dice(i, 2)) % 1, side = Math.sin(i * 9.1); let r = 0
          if (i < 34) { const d = door[i % 2], h = Math.min(1, heat ) + 0.9 * hold(t, CRASH + 0.7, CRASH + 1, END - 0.4, END) * (i > 14 ? 1 : 0); if (t > CRASH + 0.6) bits.set(AT[0] + (i % 2 ? 1 : -1) * 0.72 * S + 0.06 * side, deck + 0.33 + 0.8 * u, AT[1] - 0.32 * S); else bits.set(d.x + 0.16 * side * (0.3 + u), deck + 0.07 + 0.3 * u + 0.08 * dice(i, 4), d.z + 0.05 + 0.45 * u); r = h * (0.04 + 0.07 * u) * (1 - u) ** 0.4 }
          else { const m = team[i % 7], hot = t < SINK ? hold(t, m.go, m.go + 0.2, SINK, SINK + 1) : hold(t, SINK - 0.1, SINK + 0.1, SINK + 0.9, DONE - 0.5) + 0.35 * hold(t, SINK, SINK + 0.2, 8, DONE); bits.copy(m.o.position).add(V(0.09 * side, 0.12 + 0.5 * u, 0.05 * dice(i, 6))); r = Math.min(1.1, hot) * (0.035 + 0.07 * u) * (1 - u) ** 0.5 }
          puffs.put(i, bits, q, r)
        }
        puffs.send()
        floes.forEach(({ m, d, p, turn, big }, i) => { const k = ramp((t < SINK + 0.4 ? -1 : pace(t, SINK + 0.35, DONE, 0.06) * m.way.long * 1.03) - d, 0.25, 0.7); slabs.put(i, a.copy(p).setY(p.y + 0.008 * Math.sin(t * 2 + i)), q.setFromAxisAngle(UP, turn), k * big) }); slabs.send()
      },
    }
  },
})

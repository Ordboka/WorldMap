import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, mould, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { FALU, WHITE } from '../shared'
import { ground } from './ground'
import { NAME, PAIRS, UP, YAW, county, folk, hush, letters, plot, repaint, umlaut } from './stage'

export default defineFinale({
  text: 'The Östrand mill, just north of Sundsvall, can make 900,000 tonnes of pulp a year out of softwood from the forests. It becomes paper, cardboard and hygiene products. That last word is a polite one. Some of the forest ends up in a very small room.',
  source: 'https://sv.wikipedia.org/wiki/%C3%96strands_massafabrik',

  // A hand comes out of an outhouse by the sea: there is no paper. So the forest along the real Indalsälven goes down the river and into the real mill, and seven people ride out on the rolls, as log drivers do, and leave the name on the water. The hand takes one sheet.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(); hush(stage)
    const HELP = 0.7, SHOUT = 1.7, CHOP = 2.3, EAT = 4.3, OUT = 5, WRITTEN = 12.6, WALK = 13, KNOCK = 14.9, GIVE = 15.6, SIGH = 16.8, END = 19.4
    const name = onLand(stage, NAME, () => 0.02, { at: [9.15, 9.7], wide: 9.7, yaw: YAW }), size = name.size, put = (x: number, y: number, z: number) => name.put(x, y, z)

    // ---------- a small room with a view ----------
    const HUT = [3.5, 9.02] as const, FLAT = Math.max(...[-0.16, 0, 0.16].flatMap((x) => [-0.16, 0, 0.16].map((z) => land.floor(HUT[0] + x, HUT[1] + z)))) + 0.01, yard = plot(stage, V(HUT[0], FLAT, HUT[1])), { g, aim, out } = yard, S = 0.78
    const hut = kit.live(g); hut.scale.setScalar(S); kit.box(hut, '#8d857a', 0.44, 0.2, 0.44, 0, -0.2, 0); kit.cut(hut, FALU, [[-0.21, 0], [0.21, 0], [0.21, 0.52], [0, 0.7], [-0.21, 0.52]], 0.42); for (const s of [-1, 1]) { const o = kit.box(hut, '#5b5560', 0.31, 0.025, 0.52, s * 0.125, 0.6, 0); o.rotation.z = -s * 0.71; for (const z of [-0.21, 0.21]) kit.box(hut, WHITE, 0.035, 0.52, 0.035, s * 0.21, 0, z) } kit.box(hut, WHITE, 0.3, 0.46, 0.012, 0, 0, 0.21); kit.box(hut, '#4a3526', 0.25, 0.42, 0.014, 0, 0.01, 0.212)
    const door = kit.live(hut, -0.125, 0.01, 0.225); kit.box(door, '#e8e0cc', 0.25, 0.42, 0.02, 0.125, 0, 0); kit.cut(door, '#7d2c22', Array.from({ length: 26 }, (_, i): [number, number] => { const u = (i / 26) * Math.PI * 2; return [0.0036 * 16 * Math.sin(u) ** 3, 0.0036 * (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u))] }), 0.012, 0.125, 0.29, 0.012); kit.rod(door, '#4a4f57', [0.22, 0.2, 0.012], [0.22, 0.2, 0.035], 0.008)
    const arm = kit.live(hut, -0.02, 0.25, 0.12); kit.rod(arm, '#3f78b5', [0, 0, 0], [0, 0, 0.22], 0.032); kit.ball(arm, '#f0c09a', 0.04, 0, 0, 0.25); const empty = kit.live(arm, 0, 0.03, 0.27); kit.disk(empty, '#b98a58', 0.035, 0.1, 0, -0.03, 0, 0.035, 12); kit.disk(empty, '#5a4028', 0.022, 0.002, 0, 0.07, 0, 0.022, 10); const sheet1 = kit.live(arm, 0, 0.035, 0.28); kit.box(sheet1, kit.lit('#f6f8ff'), 0.15, 0.14, 0.006)
    // Whoever happens to be fishing there.
    const friend = folk(kit, g, '#c8402f', { hat: '#e0a93a', trousers: '#3a4660', hair: '#8a5a34' }, 0.7), skiff = kit.boat(g, 0, 0, { len: 0.62, color: '#3f78b5', cabin: '' }), rod = kit.live(friend.g); kit.rod(rod, '#c9975c', [0.12, 0.28, 0.1], [0.2, 0.62, 0.62], 0.008)

    // ---------- the forest along the river ----------
    const river = land.way('indal'), mill = land.spot('mill'), mouth = river.pts.reduce((a, p, i) => (Math.hypot(p.x - mill.x, p.z - mill.z) < Math.hypot(river.pts[a].x - mill.x, river.pts[a].z - mill.z) ? i : a), 0), GATE = (mouth / (river.pts.length - 1)) * river.long, map = county(stage), clock = { value: 0 }
    const felled = map.things.filter((o) => o.kind === 1 && o.top - o.y > 0.3 && o.x < 0.6 && o.x > -9).flatMap((o) => { let best = 9, at = 0; river.pts.forEach((p, i) => { const d = Math.hypot(p.x - o.x, p.z - o.z); if (d < best) { best = d; at = i } }); return best < 0.75 ? [{ ...o, tall: o.top - o.y, d: (at / (river.pts.length - 1)) * river.long }] : [] }).sort((a, b) => b.d - a.d).slice(0, 60).map((o, i) => ({ ...o, i, falls: CHOP + 0.028 * i, side: 0.1 * (dice(i, 2) - 0.5) })), cut = new Map(felled.map((o) => [`${o.x},${o.z}`, o.falls]))
    repaint(stage, map, clock, { off: map.each((o) => (Math.hypot(o.x - HUT[0], o.z - HUT[1]) < 0.55 ? 0.01 : cut.get(`${o.x},${o.z}`) ?? -1)), shape: 'if(off>0.&&clock>off)p.y-=3.;' })
    const spruce = crowd(root, mould((q) => { kit.disk(q, '#6b4a35', 0.06, 0.25, 0, 0, 0, 0.05, 6); for (let i = 0; i < 3; i++) kit.cone(q, ['#2b5b47', '#33684a', '#3a6f4e'][i], 0.3 - i * 0.07, 0.45, 0, 0.16 + i * 0.2, 0, 7) }), felled.length), trunk = crowd(root, mould((q) => { kit.rod(q, '#a9794c', [-0.17, 0, 0], [0.17, 0, 0], 0.034); kit.rod(q, '#ecd2a2', [-0.175, 0, 0], [0.175, 0, 0], 0.024) }), felled.length)
    for (const o of felled) kit.disk(root, '#ecd2a2', 0.03, 0.03, o.x, o.y + 0.02, o.z, 0.03, 8)
    const puffs = [[0.14, 0.72, -0.18], [0.25, 0.62, -0.1]].flatMap(([x, y, z], k) => Array.from({ length: 6 }, (_, i) => { const q = kit.live(root); kit.ball(q, '#f4f2f6', 0.14); return { q, x: mill.x + x, y: mill.y + y, z: mill.z - 0.05 + z, k: (i + k * 0.5) / 6 } }))

    // ---------- seven rolls and seven people ----------
    const white = new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#dfe6f4', emissiveIntensity: 0.25, roughness: 0.9, side: T.DoubleSide }), perf = new T.MeshStandardMaterial({ color: '#9db3cf', roughness: 1, side: T.DoubleSide }), WIDE = 0.23
    const COATS = ['#e0a93a', '#c8402f', '#3f78b5', '#5f8f58', '#a45f8f', '#e07a3a', '#3f9a9a'], roller = () => { const o = kit.live(root), turn = kit.live(o); kit.disk(turn, white, 1, WIDE, 0, -WIDE / 2, 0, 1, 26); for (const s of [-1, 1]) { kit.disk(turn, '#d5dbe6', 0.72, 0.004, 0, s * (WIDE / 2 + 0.001) - 0.002, 0, 0.72, 22); kit.disk(turn, '#b98a58', 0.3, 0.006, 0, s * (WIDE / 2 + 0.003) - 0.003, 0, 0.3, 16); kit.box(turn, '#aab6c8', 0.7, 0.003, 0.07, 0.4, s * (WIDE / 2 + 0.005) - 0.0015, 0) } return { o, turn } }
    const START = V(mill.x + 0.25, mill.y, mill.z + 0.25), team = PAIRS.map(([a, b], i) => {
      const strokes = letters(name.strokes, a, b), line = pen(strokes, 0.2), f = folk(kit, root, COATS[i], { hat: i % 2 ? '#f4efe3' : '#e0a93a', trousers: '#3f4654', hair: ['#6d4630', '#d9b05a', '#3a2c26'][i % 3] }, 0.72)
      // The dotted line where you may tear it off.
      const cuts = strokes.flatMap((s, k) => { const n = Math.max(0, Math.floor(s.long / 0.24)); return Array.from({ length: n }, (_, j) => { const u = (j + 0.7) / (n + 0.4), p = s.at(u), w = s.way(u); return { at: line.starts[k] + u * s.long, m: [-1, 1].map((e) => name.put(p.x + e * w.y * 0.08, p.y - e * w.x * 0.08, 0.016)) } }) }), pos: number[] = []
      for (const { m: [u, v] } of cuts) { const d = V().subVectors(v, u).cross(UP).normalize().multiplyScalar(0.009); pos.push(...[u.clone().sub(d), v.clone().sub(d), u.clone().add(d), u.clone().add(d), v.clone().sub(d), v.clone().add(d)].flatMap((q) => q.toArray())) } const geo = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); const dash = new T.Mesh(geo, perf); dash.userData.keep = dash.userData.ghost = true; dash.frustumCulled = false; root.add(dash)
      const first = line.at(0), p0 = name.put(first.x, first.y), way = new T.CatmullRomCurve3([START, V(2.2, 0.12, 8.12), V(3.05, 0.05, 8.3), V(4.1, 0.02, 8.42), V(lerp(4.6, p0.x, 0.3), 0.02, lerp(8.5, p0.z, 0.35)), p0], false, 'centripetal')
      return { f, line, i, way, roll: roller(), sheet: band(root, strokes, line.starts, white, { half: WIDE / 2 / size, z: 0.012, put, step: 0.015 }), dash, cuts, born: OUT + i * 0.26, from: OUT + 1.7 + 0.24 * i, to: WRITTEN - 0.5 * dice(i, 3) }
    }), last = team[3]
    const dip = umlaut(name.strokes), squares = dip.map((d) => { const o = kit.live(root); kit.box(o, white, WIDE * 0.95, 0.012, WIDE * 0.95).userData.keep = true; return { o, home: name.put(d.x + Math.sign(d.x + 1.2) * 0.02, d.y + 0.03, 0.02) } })

    const p = V(), w = V(), q = V(), turn = new T.Quaternion(), flat = new T.Quaternion(), side = V(), ALL: [number, number, number] = [6, 0, 6.6], R0 = 0.23, radius = (k: number) => Math.sqrt(lerp(R0 ** 2, 0.09 ** 2, k)), far = (n: (typeof team)[number], t: number) => pace(t, n.from, n.to, 0.06) * n.line.long
    // The last bit of the last roll comes back to the door.
    const lineEnd = last.line.at(last.line.long), e0 = name.put(lineEnd.x, lineEnd.y), shore = out(0.3, 0, 0.62), back = new T.CatmullRomCurve3([e0, name.put(-3.2, -1.75), V(lerp(e0.x, shore.x, 0.85), 0.02, shore.z + 0.75), V(shore.x, 0.02, shore.z)], false, 'centripetal')
    const WORK = '60:.5 64:.5 67:.5 72:.5 71:.5 67:.5 69:1 65:.5 69:.5 72:.5 77:.5 76:.5 72:.5 74:1 67:.5 71:.5 74:.5 79:.5 77:.5 74:.5 76:1 72:.5 76:.5 74:.5 71:.5 72:1.5'
    return {
      seconds: END,
      cues: [
        [HELP - 0.1, () => sound.glide(700, 420, { dur: 0.25, type: 'triangle', vol: 0.05 })], [HELP + 0.25, () => sound.tune('67:.5 63:1', { bpm: 170, voice: 'brass', vol: 0.05 })], [SHOUT, () => sound.glide(520, 880, { dur: 0.35, type: 'triangle', vol: 0.09 })],
        ...beat(CHOP + 0.35, 0.17, 10, (i) => { const o = felled[Math.min(felled.length - 1, i * 6)]; if (!o) return; sound.note(33 + (i % 4), { voice: 'wood', dur: 0.35, vol: 0.28 }); sound.hiss({ from: 900, to: 300, dur: 0.3, vol: 0.12 }); sparks.burst(V(o.x, o.y + 0.1, o.z), { n: 10, colors: ['#326a4e', '#dff4f7'], up: 0.9, speed: 0.8, size: 0.03 }) }),
        [EAT, () => { sound.glide(60, 180, { dur: 0.9, type: 'sawtooth', vol: 0.07 }); sound.hiss({ from: 1200, to: 3800, dur: 0.9, vol: 0.13 }) }], ...beat(OUT, 0.26, 7, (i) => { sound.note(48 + i * 2, { voice: 'wood', dur: 0.1, vol: 0.17 }); sound.hiss({ from: 500, to: 900, dur: 0.1, vol: 0.08 }) }), [OUT + 0.1, () => sound.glide(520, 540, { dur: 0.5, type: 'square', vol: 0.03 })],
        [OUT + 1.2, () => sound.tune(WORK, { bpm: 226, voice: 'glass', vol: 0.075 })], ...beat(OUT + 1.2, 0.265, 23, (i) => { sound.note([36, 48, 43, 48, 41, 48, 43, 50][i % 8], { voice: 'wood', dur: 0.13, vol: 0.15 }); if (i % 2) sound.hiss({ from: 2600, to: 3800, dur: 0.12, vol: 0.035 }) }), ...beat(OUT + 1.5, 0.9, 6, () => sound.hiss({ from: 700, to: 1100, dur: 0.9, vol: 0.05 })),
        ...[0, 1].map((i): Cue => [WRITTEN + i * 0.2, () => { sound.hiss({ from: 4200, to: 2400, dur: 0.1, vol: 0.14 }); sound.note(79 + i * 5, { voice: 'glass', dur: 0.5, vol: 0.09 }) }]), chord(sound, WRITTEN + 0.25, [48, 55, 60, 64, 67], { dur: 1 }),
        ...beat(WALK + 0.2, 0.2, 8, (i) => sound.note(i % 2 ? 50 : 53, { voice: 'wood', dur: 0.05, vol: 0.09 })), [KNOCK, () => sound.tune('60:.5 60:.5 60:.5', { bpm: 230, voice: 'wood', vol: 0.25 })], [GIVE + 0.1, () => sound.hiss({ from: 5000, to: 2600, dur: 0.16, vol: 0.2 })], [SIGH - 0.25, () => sound.note(45, { voice: 'wood', dur: 0.12, vol: 0.25 })],
        [SIGH + 0.2, () => sound.tune('60:.5 r:.5 57:1', { bpm: 150, voice: 'brass', vol: 0.05 })], [SIGH + 1.2, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 210, voice: 'brass', vol: 0.065 })], chord(sound, SIGH + 1.2, [48, 55, 60, 64, 67], { dur: 1.8 }),
      ],
      shots: [
        { at: 0, turn: 4, pitch: 19, near: 0.085, target: aim(-0.2, 0.26, 0.2) }, { at: 1.6, turn: 2, pitch: 20, near: 0.087, target: aim(-0.2, 0.28, 0.2) }, { at: 2.75, turn: -4, pitch: 36, near: 0.24, target: [-1.5, 0.4, 4.4] }, { at: 4.1, turn: -2, pitch: 34, near: 0.21, target: [0.2, 0.4, 6.4] }, { at: OUT + 0.7, turn: 0, pitch: 34, near: 0.2, target: [2.5, 0.3, 8] }, { at: 8.4, turn: 0, pitch: 45, near: 0.5, target: ALL }, { at: WALK, turn: 0, pitch: 47, near: 0.5, target: ALL },
        { at: KNOCK - 0.4, turn: 4, pitch: 20, near: 0.095, target: aim(0.05, 0.3, 0.1) }, { at: SIGH + 0.9, turn: 3, pitch: 20, near: 0.09, target: aim(0.05, 0.3, 0.1) }, { at: SIGH + 2, turn: 0, pitch: 46, near: 0.5, target: ALL }, { at: END, turn: 0, pitch: 45, near: 0.51, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#4fa3dd', '#eef6f2'], sun: '#fff6df', much: 0.75 * hold(t, 0, 0.8, END - 0.9, END) }),
      play(t) {
        clock.value = t
        // ---------- the small room ----------
        const open = hold(t, HELP - 0.2, HELP + 0.1, 5, 5.6) * (1 - 0.55 * hold(t, 2.4, 2.7, 9, 9.1)) + hold(t, KNOCK + 0.35, KNOCK + 0.6, SIGH - 0.4, SIGH - 0.24), reach = hold(t, HELP + 0.05, HELP + 0.4, 2.7, 3) + hold(t, KNOCK + 0.45, KNOCK + 0.75, SIGH - 0.6, SIGH - 0.35), want = t > 8
        door.rotation.y = -1.9 * open; arm.visible = reach > 0.02; arm.position.z = -0.12 + 0.24 * reach + 0.12 * hold(t, GIVE + 0.3, GIVE + 0.5, SIGH - 0.5, SIGH - 0.4); arm.rotation.set(want ? -0.1 : -0.35, 0.25 + (want ? 0.2 : 0.35 * Math.sin(t * 13) * hold(t, HELP + 0.4, HELP + 0.5, 2.5, 2.7)), 0); empty.visible = !want; sheet1.visible = t > GIVE + 0.1; hut.rotation.z = 0.03 * boing(t, SIGH - 0.24, 24, 6)
        // He looks, puts his hands to his mouth and calls it up the river.
        const call = hold(t, SHOUT - 0.25, SHOUT, SHOUT + 0.6, SHOUT + 0.9), end = hold(t, SIGH + 0.3, SIGH + 0.6, END - 0.5, END); skiff.position.set(-0.62, 0.012 * Math.sin(t * 2) - FLAT, 0.5); skiff.rotation.set(0.03 * Math.sin(t * 1.7) + 0.08 * boing(t, SHOUT, 9, 3), 0.25, 0); friend.g.position.set(-0.62, skiff.position.y + 0.05 + 0.04 * hop(t, SHOUT, SHOUT + 0.3), 0.5); rod.visible = call < 0.05; friend.g.rotation.y = lerp(lerp(1.3, -2.4, ramp(t, SHOUT - 0.4, SHOUT - 0.15)), 1.2, ramp(t, 9, 9.5)); friend.arms.forEach((a, s) => { a.rotation.x = -2.3 * call - 0.5 * end; a.rotation.z = (s ? -1 : 1) * (0.5 * call - 0.9 * end) })

        // ---------- down the river and into the mill ----------
        felled.forEach((o, i) => {
          const fall = part(t, o.falls, o.falls + 0.45) ** 2, go = part(t, o.falls + 0.5, EAT + 0.2 + 0.03 * i), d = lerp(o.d, GATE, go), r = river.at(d), bank = river.at(o.d), into = V(bank.x - o.x, 0, bank.z - o.z).normalize(); p.set(o.x, o.y + 0.02, o.z); side.crossVectors(UP, into).normalize()
          spruce.put(i, p, turn.setFromAxisAngle(side, 1.5 * fall), t > o.falls && t < o.falls + 0.55 ? o.tall / 0.85 : 0)
          p.set(r.x - r.dz * o.side, r.y + 0.045 + 0.01 * Math.sin(t * 9 + i), r.z + r.dx * o.side); const eaten = part(t, EAT + 0.2 + 0.03 * i, EAT + 0.5 + 0.03 * i); if (eaten > 0) { p.lerp(q.set(mill.x, mill.y + 0.1, mill.z), eaten); p.y += 0.35 * hop(eaten, 0, 1) } w.set(r.dx, 0, r.dz); trunk.put(i, p, steer(flat, w), t > o.falls + 0.4 && eaten < 1 ? 1.15 * pop(part(t, o.falls + 0.4, o.falls + 0.6)) : 0)
        }); spruce.send(); trunk.send()
        const busy = hold(t, EAT, EAT + 0.3, WRITTEN - 1, WRITTEN); for (const { q: o, x, y, z, k } of puffs) { const u = (t * 0.55 + k) % 1; o.visible = busy > 0.01; o.position.set(x + 0.5 * u, y + 0.95 * u, z - 0.1 * u); o.scale.setScalar(Math.max(0.01, (0.35 + 1.5 * u) * (1 - part(u, 0.75, 1)) * busy)) }

        // ---------- out it comes ----------
        for (const n of team) {
          const { f, line, roll, sheet, dash, cuts, i, born, from, to, way } = n, d = far(n, t), k = part(t, born, from), done = t > to, home = n === last ? part(t, WALK, KNOCK - 0.2) : 0
          let r = radius(d / line.long); sheet.shown(t > from ? d : -1); dash.geometry.setDrawRange(0, t > from ? cuts.filter((a) => a.at < d - 0.1).length * 6 : 0)
          if (k < 1) { const u = 1 - (1 - k) ** 1.4; way.getPointAt(u, q); way.getTangentAt(u, w) } else if (home > 0) { back.getPointAt(home, q); back.getTangentAt(Math.min(0.999, home), w) } else { line.at(d, p); name.put(p.x, p.y, 0.6 * p.z, q); line.way(Math.min(line.long, Math.max(0.01, d)), 0.12, p); w.copy(name.put(p.x, p.y)).sub(name.put(0, 0)) } w.y = 0; w.normalize()
          const grown = pop(part(t, born, born + 0.25)), spin = k < 1 ? k * 14 : 14 + (d * size) / 0.25 + home * 20, yaw = Math.atan2(-w.z, w.x); r *= Math.max(0.01, grown); const y = q.y + r * (k < 1 ? 0.95 : 0.9)
          roll.o.visible = t > born; roll.o.position.set(q.x, y, q.z); roll.o.rotation.set(0, yaw, 0); roll.turn.rotation.order = 'ZXY'; roll.turn.rotation.set(Math.PI / 2, 0, -spin); roll.turn.scale.set(r, Math.max(0.01, grown), r)
          // On top of it, on quick feet, with both arms out.
          const still = done && !(home > 0 && home < 1), quick = still ? 0 : 1, cheer = hold(t, to + 0.1, to + 0.4, WALK + 0.6, WALK + 1) * (n === last ? 0 : 1) + (n === last ? 0 : hold(t, SIGH + 1, SIGH + 1.3, END - 0.4, END)); f.g.visible = t > born + 0.05
          f.g.position.set(q.x, y + r + 0.025 * Math.abs(Math.sin(t * 15 + i)) * quick + 0.05 * Math.abs(Math.sin(t * 9 + i)) * cheer, q.z); f.g.rotation.set(0.1 * quick, still ? 0.25 : Math.atan2(w.x, w.z), 0.14 * Math.sin(t * 7 + i * 2) * quick, 'YXZ')
          f.arms.forEach((a, s) => { a.rotation.x = -2.7 * cheer + 0.3 * Math.sin(t * 12 + s) * cheer; a.rotation.z = (s ? 1 : -1) * 1.35 * (1 - cheer) * (still ? 0.1 : 1) })
          if (n === last && home >= 1) {
            // Ashore, with the rest under one arm. One sheet, thank you.
            const land1 = ramp(t, KNOCK - 0.3, KNOCK - 0.05), stand = out(0.27, 0, 0.42), knock = hold(t, KNOCK - 0.12, KNOCK - 0.03, KNOCK + 0.35, KNOCK + 0.5), give = hold(t, KNOCK + 0.6, GIVE - 0.1, GIVE + 0.2, GIVE + 0.5); stand.y = Math.max(FLAT - 0.02, land.floor(stand.x, stand.z)) + 0.01
            f.g.position.lerp(stand, land1); f.g.position.y += 0.15 * hop(land1, 0, 1); f.g.rotation.set(0, lerp((YAW * Math.PI) / 180 - 2.3, (YAW * Math.PI) / 180 + 0.75, ramp(t, GIVE + 0.3, GIVE + 0.6)), 0); f.arms[0].rotation.set(-1.7 * knock + 0.25 * Math.sin(t * 26) * knock - 0.5 * end, 0, -0.8 * end); f.arms[1].rotation.set(-1.25 - 0.2 * give, 0, 0)
            f.g.updateMatrix(); const palm = V(0.1, 0.3 + 0.05 * give, 0.26).applyMatrix4(f.g.matrix); roll.o.position.lerpVectors(q.clone().setY(y), palm, land1); roll.turn.rotation.set(Math.PI / 2, 0, -spin - 2 * ramp(t, GIVE, GIVE + 0.3)); roll.o.rotation.y = f.g.rotation.y + Math.PI / 2
          }
        }
        squares.forEach(({ o, home: h }, i) => { const from = name.put(dip[i].x + 0.3, dip[i].y - 0.5, 0.5), k = part(t, WRITTEN - 0.85 + i * 0.2, WRITTEN + i * 0.2); o.visible = k > 0; o.position.lerpVectors(from, h, k); o.position.y += 0.7 * hop(k, 0, 1); o.rotation.set(0.7 * Math.sin(k * 9) * (1 - k), (YAW * Math.PI) / 180 + (1 - k) * 2, 0.6 * Math.cos(k * 8) * (1 - k)) })
      },
    }
  },
})

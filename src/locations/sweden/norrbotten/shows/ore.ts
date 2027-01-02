import * as T from 'three'
import { hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, onLand, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { nearest } from '../../land'
import { ground } from '../ground'
import { county, floor, hush, isTall, lay, reach, repaint, ribbon, spread, track } from '../stage'

export const title = 'A rather long train'

export default defineFinale({
  text: 'The trains with iron ore for the harbour in Luleå used to have 52 wagons. Now they have 68, and are 750 metres long. To make that possible, the sidings along the line, where a train can wait for another one, had to be made longer too.',
  source: 'https://www.railwaygazette.com/in-depth/2007/06/01/ihha-comes-to-kiruna/',

  // The ore train comes out of the mine at Kiruna and never stops coming. At Gällivare the track turns off and is laid through the forest just ahead of the engine, letter by letter. When the driver brakes at the end of the last N, the jolt goes back through the whole name and up to Kiruna, where a man is still waiting to wave the train off.
  show(stage) {
    const { kit, root, sound, sparks } = stage, GO = 1.5, STOP = 11.9, BUMP = 14.7, FLAG = 16.1, END = 19.2, tall = isTall(), GAP = 0.43
    hush(stage); const land = ground(), iron = land.way('malmbanan'), A = 10.9, B = nearest(iron, { x: -0.5, z: -1.7 }), up = (x: number, z: number) => floor(x, z) + 0.075
    const name = onLand(stage, tall ? 'NORR\nBOTTEN' : 'NORRBOTTEN', up, tall ? { at: [0.6, 3], wide: 12.4 } : { at: [0.6, 3.7], wide: 17 }), line = pen(name.strokes, -0.45), S = name.size

    // ---------- the way: out of the mine, down the real line, and then on where nobody has laid any track yet ----------
    const real = Array.from({ length: Math.round((B - A) / 0.1) + 1 }, (_, i) => { const p = iron.at(A + i * 0.1); return V(p.x, Math.max(p.y + 0.05, floor(p.x, p.z) + 0.045), p.z) }), a0 = name.strokes[0].at(0), first = name.put(a0.x, a0.y), end = real[real.length - 1]
    const link = lay(tall ? [[end.x, end.z], [-1.5, -1.1], [-4, -0.6], [-5.6, 0.6]] : [[end.x, end.z], [-1.1, -0.9], [-3.2, -0.2], [-5.6, 0.4], [-7.6, 1.3]], up).slice(1), pts = [...real, ...link], hid: boolean[] = pts.map(() => false)
    // Through a tunnel to the first letter, and from each letter to the next.
    { const a = link[link.length - 1], n = Math.round(a.distanceTo(first) / 0.1); for (let i = 1; i < n; i++) { const k = i / n; pts.push(V().lerpVectors(a, first, k).add(V(0, -0.9 * Math.sin(k * Math.PI), 0))); hid.push(true) } }
    const NAME = pts.length
    for (let d = 0.045; d < line.long; d += 0.045) { const p = line.at(d); pts.push(name.put(p.x, p.y, p.z)); hid.push(!line.down(d)) }
    const way = track(pts), n0 = way.far[NAME], far = (t: number) => lerp(3.2, way.long - 0.25, part(t, GO, STOP) ** 1.12 * 0.7 + ramp(t, GO, STOP) * 0.3), when = (d: number) => { let lo = GO, hi = STOP; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (far(m) < d) lo = m; else hi = m } return lo }
    const bed = new T.MeshStandardMaterial({ color: '#4b4149', roughness: 0.95, side: T.DoubleSide }), gravel = ribbon(root, way, 0.075 * S, bed, { from: way.far[real.length - 1], skip: (i) => !!hid[i], over: -0.012 })
    // The forest makes room just before the engine is there.
    const map = county(stage), clock = { value: 0 }, close = reach([...link.map((p, i): [number, number, number] => [p.x, p.z, when(way.far[real.length + i])]), ...spread(name.strokes, name.put, (i, k) => { const d = line.starts[i] + k * name.strokes[i].long; return when(lerp(n0, way.long, d / line.long)) })])
    repaint(stage, map, clock, {}, { gone: map.aside((x, z) => { const { far: f, at } = close(x, z); return f < 0.42 ? Math.max(0, at - 0.6) : -1 }) })

    // ---------- the train ----------
    const N = Math.ceil((way.long - 0.6) / GAP), cars = crowd(root, mould((g) => { kit.box(g, '#23232b', 0.4, 0.1, 0.17, 0, 0.05, 0); kit.box(g, '#3a3037', 0.41, 0.025, 0.18, 0, 0.135, 0); kit.box(g, '#8a5a4c', 0.36, 0.03, 0.13, 0, 0.15, 0); kit.ball(g, '#6b4238', 0.12, -0.08, 0.17, 0, 0.045, 0.055); kit.ball(g, '#7d5043', 0.1, 0.09, 0.17, 0, 0.05, 0.055); for (const x of [-0.13, 0.13]) kit.box(g, '#17171c', 0.1, 0.05, 0.14, x, 0.005, 0) }), N); cars.mesh.castShadow = true
    const loco = kit.live(root); kit.box(loco, '#3c4350', 0.5, 0.2, 0.19, 0, 0.045, 0); kit.box(loco, '#f0c92e', 0.505, 0.045, 0.195, 0, 0.07, 0); kit.box(loco, '#cfe0ea', 0.02, 0.07, 0.15, 0.245, 0.15, 0); kit.box(loco, '#59616d', 0.34, 0.03, 0.12, 0, 0.245, 0); kit.rod(loco, '#23222a', [-0.1, 0.27, 0], [0.02, 0.36, 0], 0.008); kit.box(loco, '#23222a', 0.03, 0.008, 0.14, 0.02, 0.36, 0); for (const z of [-0.06, 0.06]) kit.ball(loco, kit.lit('#fff6d0'), 0.02, 0.252, 0.1, z); loco.scale.setScalar(1.15)

    // ---------- the mine, and the man with the flag ----------
    const mine = kit.live(root), m0 = way.at(0.1); mine.position.copy(m0); mine.rotation.y = way.turn(0.2); kit.box(mine, '#6f8fa8', 0.5, 0.36, 0.42, -0.2, -0.06, 0); kit.box(mine, '#dfe7ec', 0.56, 0.03, 0.48, -0.2, 0.3, 0); kit.box(mine, '#16161c', 0.02, 0.24, 0.26, 0.055, -0.02, 0)
    const a1 = way.at(0.8), turn1 = way.turn(0.8), STAND = [0.27, 0.32, -0.3].map((o) => V(a1.x + Math.sin(turn1) * o, 0, a1.z + Math.cos(turn1) * o)).find((v) => land.dry(v.x, v.z, 0.06))!; STAND.y = floor(STAND.x, STAND.z); const man = kit.live(root), body = doll(kit, man, '#1f3f7a', { trousers: '#23304a', hat: '#c8372d' }), arms = [-1, 1].map((s) => limb(kit, body, '#1f3f7a', s)); man.position.copy(STAND); man.scale.setScalar(0.72); const flag = kit.live(arms[1], 0.02, -0.19, 0); kit.rod(flag, '#e9e2d2', [0, 0.05, 0], [0, -0.3, 0], 0.012); kit.box(flag, '#3fa45a', 0.012, 0.17, 0.22, 0, -0.3, 0.11)
    const cup = kit.live(root); kit.disk(cup, '#ffffff', 0.03, 0.06, 0, 0, 0, 0.036, 10); kit.disk(cup, '#5b3a26', 0.031, 0.004, 0, 0.058, 0, 0.031, 10)
    const p = V(), q = new T.Quaternion(), e = new T.Euler(), HOME: [number, number, number] = [STAND.x - 0.1, STAND.y + 0.25, STAND.z - 0.15], ALL: [number, number, number] = tall ? [0.6, 0.4, 2.6] : [0.7, 0.4, 2.3], WIDE = tall ? 0.62 : 0.48
    const RIFF = ['50:.5 57:.5 62:.5 57:.5', '50:.5 58:.5 62:.5 58:.5', '48:.5 55:.5 60:.5 55:.5', '45:.5 57:.5 61:.5 64:.5'], wave = (i: number) => STOP + ((i + 1) / N) ** 0.9 * (BUMP - STOP)
    return {
      seconds: END,
      cues: [
        [0.5, () => sound.tune('74:.5 78:.5 81:1', { bpm: 260, voice: 'bell', vol: 0.07 })], [GO - 0.1, () => sound.tune('57:.5 57:1.2', { bpm: 170, voice: 'brass', vol: 0.09 })], [GO, () => sound.glide(46, 120, { dur: 2.4, type: 'sawtooth', vol: 0.06 })],
        ...beat(GO + 0.3, 0.145, 70, (i) => sound.hiss({ from: i % 4 ? 520 : 900, to: 220, dur: 0.06, vol: i % 4 < 2 ? 0.12 : 0.05 })), ...beat(GO + 0.5, 0.58, 17, (i) => sound.tune(RIFF[(i >> 1) % 4], { bpm: 207, voice: 'wood', vol: 0.13 })), ...name.strokes.filter((s, i) => !i || s.letter !== name.strokes[i - 1].letter).map((s): Cue => [when(lerp(n0, way.long, line.starts[name.strokes.indexOf(s)] / line.long)), () => sound.note([74, 78, 81, 78, 83, 81, 86, 85, 88, 90][s.letter > 4 && tall ? s.letter - 1 : s.letter], { voice: 'glass', dur: 0.8, vol: 0.12 })]),
        [STOP - 1, () => sound.hiss({ from: 3200, to: 1200, dur: 1, vol: 0.11 })], ...Array.from({ length: 26 }, (_, k): Cue => [wave((k * N) / 26), () => { sound.note(62 - k, { voice: 'wood', dur: 0.12, vol: 0.2 }); sound.hiss({ from: 900, to: 300, dur: 0.05, vol: 0.12 }) }]),
        [BUMP, () => { sound.note(31, { voice: 'wood', dur: 0.4, vol: 0.35 }); sound.hiss({ from: 700, to: 200, dur: 0.3, vol: 0.2 }); sound.glide(300, 760, { dur: 0.2, type: 'triangle', vol: 0.1 }); sparks.burst(STAND.clone().add(V(0, 0.3, 0)), { n: 14, colors: ['#5b3a26', '#7a4a30'], up: 1.4, speed: 0.7, size: 0.035 }) }],
        [FLAG, () => { sound.note(93, { voice: 'glass', dur: 0.7, vol: 0.14 }); sound.note(92, { voice: 'glass', dur: 0.7, vol: 0.1 }) }], [FLAG + 0.75, () => sound.tune('57:.5 57:1.2', { bpm: 170, voice: 'brass', vol: 0.05 })], chord(sound, FLAG + 1, [38, 50, 57, 62, 66, 69], { dur: 2.2 }), [FLAG + 1, () => sound.tune('74:.5 78:.5 81:.5 86:1.5', { bpm: 220, voice: 'bell', vol: 0.1 })],
      ],
      shots: [
        { at: 0, pitch: 36, near: 0.115, target: [HOME[0] + 0.3, HOME[1], HOME[2]] }, { at: GO, pitch: 36, near: 0.115, target: [HOME[0] + 0.3, HOME[1], HOME[2]] },
        ...follow((t) => way.at(far(t)), GO + 0.7, 5.4, (t) => ({ pitch: lerp(32, 43, part(t, GO, 5)), near: lerp(0.2, 0.36, part(t, GO, 5)), off: [0, 0, 0] })), { at: 7.2, pitch: 46, near: WIDE, target: ALL }, { at: STOP + 1.3, pitch: 46, near: WIDE, target: ALL },
        { at: BUMP - 0.1, pitch: 36, near: 0.115, target: HOME }, { at: FLAG + 0.5, pitch: 36, near: 0.11, target: HOME }, { at: FLAG + 1.9, pitch: 47, near: WIDE + 0.02, target: ALL }, { at: END, pitch: 47, near: WIDE + 0.02, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#86b4e4', '#ffdcc0'], sun: '#ffe2c0', much: 0.7 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.value = t; const d = far(t), nose = Math.min(way.long, d + 0.35); gravel.shown(nose)
        way.at(d, loco.position); loco.rotation.set(0.02 * Math.sin(t * 19) * (t > GO && t < STOP ? 1 : 0), way.turn(d), way.tilt(d), 'YXZ')
        // Everybody gets the jolt, one after the other.
        for (let i = 0; i < N; i++) { const s = d - 0.52 - i * GAP, w = wave(i), j = t > w ? Math.exp((w - t) * 7) * Math.sin((t - w) * 24) : 0, h = hop(t, w, w + 0.22); way.at(s, p); p.y += 0.11 * h; cars.put(i, p, q.setFromEuler(e.set(0, way.turn(s), way.tilt(s) + 0.22 * j, 'YXZ')), s > 0.05 ? (t > w ? 1 + 0.12 * h : 1) : 0) } cars.send()
        // He waits. And waits. Then the last wagon arrives at his coffee.
        const late = hold(t, BUMP, BUMP + 0.08, BUMP + 0.5, BUMP + 0.8), wave2 = hold(t, FLAG - 0.25, FLAG, END - 0.3, END), look = ramp(t, GO + 0.3, GO + 1.4); man.position.y = STAND.y + 0.16 * hop(t, BUMP, BUMP + 0.3); man.rotation.set(0, lerp(lerp(-1.2, 0.2, look), 0.75, ramp(t, FLAG - 0.4, FLAG)), 0); body.rotation.x = -0.35 * late
        arms[0].rotation.x = -1.45 - 1.2 * late; arms[1].rotation.x = -0.5 - 2.3 * late - (2.35 + 0.3 * Math.sin(t * 9)) * wave2; arms[1].rotation.z = 0.4 * wave2 + 0.25 * Math.sin(t * 9) * wave2
        const fly = part(t, BUMP, BUMP + 0.6); p.set(-0.09, 0.3, 0.2).multiplyScalar(0.72).applyEuler(e.set(0, man.rotation.y, 0)).add(man.position); if (fly > 0) p.set(lerp(p.x, STAND.x - 0.35, fly), lerp(STAND.y + 0.22, STAND.y + 0.03, fly) + 0.45 * hop(fly, 0, 1), lerp(p.z, STAND.z + 0.3, fly)); cup.position.copy(p); cup.rotation.z = fly < 1 ? fly * 7 : Math.PI / 2; cup.scale.setScalar(0.8)
      },
    }
  },
})

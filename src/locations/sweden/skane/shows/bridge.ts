import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { train } from '../../vehicles'
import { ground } from '../ground'
import { ROUND, folk, quiet, stand } from '../stage'

export const title = 'The bridge takes the long way'
const MID: [number, number] = [0.5, 15.65], WIDE = 10.2, TOP = 0.4

export default defineFinale({
  text: 'Coming from Denmark, the Öresund Bridge starts as a tunnel. A tall bridge there would have stood in the way of the planes landing in Copenhagen. So the first four kilometres go under the sea, and only then does the train come up to look at the view.',
  source: 'https://sv.wikipedia.org/wiki/%C3%96resundsbron',

  // Two engineers stand on the real beach at Falsterbo with a drawing. The whole bridge comes up out of the sea at once and all its lamps go on. The train tries the first piece, dives under the sea as the real one does, and comes up in the Å. The ring of the Å has no way out.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, GO = 2, RISE = 2.7, LIGHT = 3.95, TRAIN = 4.3, JUMP = 6.4, RINGED = 7.4, TURNED = 11.2, END = 14.1, S = 0.62
    quiet(stage, (x, z) => z > 13.6 && Math.abs(x - MID[0]) < WIDE / 2 + 0.6)
    // Rails do not take corners, so these letters have bends.
    const name = onLand(stage, 'SKÅNE', () => 0, { at: MID, wide: WIDE, own: ROUND })
    const ring = name.strokes.findIndex((s) => s.letter === 2 && Math.hypot(s.at(0).x - s.at(1).x, s.at(0).y - s.at(1).y) < 0.02); name.strokes.push(...name.strokes.splice(ring, 1))
    const line = pen(name.strokes, 0), last = name.strokes.length - 1, loop = name.strokes[last], hub = loop.at(0).add(loop.at(0.5)).multiplyScalar(0.5), HUB = name.put(hub.x, hub.y), DIP = 0.13
    /** How high the deck is after a part of a stroke: it comes up out of the sea at one end and goes back in at the other. */
    const high = (i: number, d: number) => { const { long } = name.strokes[i]; return lerp(-0.2, TOP, ramp(d, 0, Math.min(DIP, long * 0.24)) * (i === last ? 1 : ramp(long - d, 0, Math.min(DIP, long * 0.24)))) }

    /** How far a letter has come up out of the sea. They all come together, but not quite: water is slow. */
    const up = (i: number, t: number) => { const a = RISE + 0.18 * dice(name.strokes[i].letter, 4); return ramp(t, a, a + 1) + 0.04 * hop(t, a + 0.75, a + 1.2) }

    // ---------- deck, pillars, lamps ----------
    const HALF = 0.062, concrete = new T.MeshStandardMaterial({ color: '#cfd4d6', roughness: 0.8, side: T.DoubleSide }), asphalt = new T.MeshStandardMaterial({ color: '#4b5058', roughness: 0.9, emissive: '#ffae45', emissiveIntensity: 0.12 }), rail = new T.MeshStandardMaterial({ color: '#dfe5e8', roughness: 0.4 })
    const deck = (s: (typeof name.strokes)[number], i: number, high: (i: number, d: number) => number) => {
      const n = Math.ceil(s.long / 0.02), strips: [T.Material, [number, number][]][] = [[asphalt, [[-HALF, 0], [HALF, 0]]], [concrete, [[-HALF, -0.05], [-HALF * 1.12, 0.018]]], [concrete, [[HALF * 1.12, 0.018], [HALF, -0.05]]], [rail, [[-0.018, 0.003], [-0.012, 0.003]]], [rail, [[0.012, 0.003], [0.018, 0.003]]]]
      return { n, meshes: strips.map(([mat, edge]) => { const pos: number[] = [], ix: number[] = []; for (let k = 0; k <= n; k++) { const p = s.at(k / n), w = s.way(k / n); for (const [o, h] of edge) { const v = name.put(p.x - w.y * o, p.y + w.x * o); pos.push(v.x, high(i, (k / n) * s.long) + h * name.size, v.z) } if (k < n) { const q = k * 2; ix.push(q, q + 2, q + 1, q + 1, q + 2, q + 3) } } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, mat === asphalt || mat === rail ? Object.assign(mat, { side: T.DoubleSide }) : mat); m.userData.keep = true; m.frustumCulled = false; root.add(m); return m }) }
    }, decks = name.strokes.map((s, i) => deck(s, i, high)), lid = deck(loop, last, () => TOP) // The way in closes behind the train.
    const along = (gap: number) => name.strokes.flatMap((s, i) => { const n = Math.max(1, Math.round(s.long / gap)); return Array.from({ length: n }, (_, k) => { const d = ((k + 0.5) / n) * s.long, p = s.at(d / s.long), w = s.way(d / s.long); return { at: line.starts[i] + d, y: high(i, d), p, w, i, k } }) })
    const posts = along(0.16).filter((o) => o.y > 0.1), pillar = crowd(root, mould((g) => { kit.box(g, '#d5dadb', 0.1, 1, 0.22, 0, -1, 0); kit.box(g, '#b9c0c3', 0.13, 0.12, 0.3, 0, -0.12, 0) }), posts.length)
    const spots = along(0.105).filter((o) => o.y > 0.05), glow = new T.MeshBasicMaterial({ color: '#ffd98a' }), lamps = crowd(root, new T.IcosahedronGeometry(0.036, 1), spots.length * 2, glow), masts = crowd(root, new T.CylinderGeometry(0.007, 0.007, 0.13, 5).translate(0, -0.065, 0), spots.length * 2, new T.MeshStandardMaterial({ color: '#cfd4d6' }))
    // The pylons with their cables, on the N, where the longest straight piece is.
    const N = name.strokes.findIndex((s) => s.letter === 3), at = name.strokes[N].at(0.5), dir = name.strokes[N].way(0.5), pylons = kit.live(root); { const v = name.put(at.x, at.y), u = name.put(at.x + dir.x, at.y + dir.y).sub(v).normalize(); pylons.position.copy(v); pylons.rotation.y = Math.atan2(-u.z, u.x); for (const e of [-0.36, 0.36]) for (const z of [-0.2, 0.2]) { kit.box(pylons, '#e4e8e8', 0.06, 1.35, 0.05, e, 0, z); for (const f of [-1, 1]) for (let k = 1; k < 5; k++) kit.rod(pylons, '#eef2f2', [e, 0.55 + k * 0.17, z], [e + f * k * 0.085, TOP + 0.01, z * 0.8], 0.006) } }

    // ---------- the train, and the two with the drawing ----------
    const cars = train(kit, root, 'oresund', 4); cars.forEach((c) => c.scale.setScalar(S)); const beam = kit.live(root); kit.halo(beam, '#fff1c0', 0.9, 0, 0, 0, { strength: 0.9, always: true })
    const PIER = V(-6.98, 0, 12.62); PIER.y = ground().floor(PIER.x, PIER.z)
    const boss = folk(kit, root, '#f29a2e', { hat: '#ffffff' }), mate = folk(kit, root, '#f29a2e', { hat: '#ffd23f', trousers: '#2f4a78' }), plan = kit.live(root), lantern = kit.live(root); for (const f of [boss.g, mate.g]) for (const y of [0.18, 0.25]) kit.disk(f, '#e8f4a0', 0.106, 0.02, 0, y, 0, 0.1, 10)
    kit.box(plan, '#3f74b8', 0.46, 0.3, 0.008); { const W = 0.09; for (const s of name.strokes) for (let k = 0; k < 14; k++) { const a = s.at(k / 13); kit.ball(plan, '#ffffff', 0.008, (a.x) * W, 0.13 + a.y * W, 0.006, 0.008, 0.003) } } kit.rod(lantern, '#3a3a44', [0, 0, 0], [0, 0.5, 0], 0.012); kit.ball(lantern, kit.lit('#ffd98a'), 0.045, 0, 0.52, 0); kit.halo(lantern, '#ffc060', 1.7, 0, 0.52, 0, { strength: 0.75, always: true })
    const isle = kit.live(root, HUB.x, 0, HUB.z); kit.disk(isle, '#8d938f', 0.27, 0.42, 0, -0.04, 0, 0.23, 14); kit.disk(isle, '#a9b27a', 0.22, 0.03, 0, 0.37, 0, 0.2, 14)
    const cup = kit.live(mate.r, 0.02, -0.21, 0.03); kit.disk(cup, '#ffffff', 0.035, 0.07)

    const q = new T.Quaternion(), UP = V(0, 1, 0), p = V(), w = V(), z = V(), far = (t: number) => (t < JUMP ? 0.02 + pace(t, TRAIN, JUMP - 0.4, 0.05) * (name.strokes[0].long + LEN * 4.6) : line.starts[last] + (t - JUMP) * 0.72)
    /** A place on the line. In between two strokes it is under water, and past the end it goes round and round. */
    const spot = (d: number, out = V()) => { if (d > line.starts[last]) d = line.starts[last] + ((d - line.starts[last]) % loop.long); const i = Math.max(0, line.starts.findLastIndex((s) => s <= d)), on = d >= 0 && d - line.starts[i] <= name.strokes[i].long; line.at(Math.max(0, d), w); name.put(w.x, w.y, 0, out); if (d < 0) { const u = name.strokes[0].way(0); out.x += u.x * d * name.size; out.z -= u.y * d * name.size } return out.setY(on ? (d > line.starts[last] ? high(last, Math.max(d - line.starts[last], far(now) > line.long ? 1 : 0)) : high(i, d - line.starts[i])) : -0.5) }
    let now = 0
    const mid: [number, number, number] = [MID[0], 0.2, MID[1] - 0.8], LEN = 0.47 * S / name.size
    const ends = [name.strokes[0].at(0.98), loop.at(0.02)].map((a) => name.put(a.x, a.y)), dives = [{ t: JUMP - 1, p: ends[0] }, { t: JUMP, p: ends[1] }]
    const rattle = (from: number, n: number, v: number): Cue[] => beat(from, 0.3, n, (i) => { sound.note(45, { voice: 'wood', dur: 0.05, vol: v }); sound.note(43, { voice: 'wood', dur: 0.05, vol: v * 0.8, delay: 0.08 }); if (i % 2) sound.hiss({ from: 700, to: 900, dur: 0.25, vol: 0.02 }) })
    const LINE = ['57:.5 60:.5 64:.5 69:.5 67:.5 64:.5 60:.5 64:.5', '55:.5 59:.5 62:.5 67:.5 66:.5 62:.5 59:.5 62:.5', '53:.5 57:.5 60:.5 65:.5 64:.5 60:.5 57:.5 60:.5', '52:.5 56:.5 59:.5 64:.5 68:.5 71:.5 68:.5 64:.5']
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.hiss({ from: 300, to: 500, dur: 2, vol: 0.06 })], [0.7, () => sound.hiss({ from: 2600, to: 1800, dur: 0.18, vol: 0.09 })], [1.4, () => sound.tune('76:.5 81:1', { bpm: 200, voice: 'brass', vol: 0.05 })],
        [GO, () => { sound.glide(60, 90, { dur: 0.8, type: 'sawtooth', vol: 0.06 }); sound.hiss({ from: 300, to: 1500, dur: 0.6, vol: 0.14 }) }], ...rattle(TRAIN, 6, 0.12), ...beat(GO + 0.4, 1.28, 4, (i) => { sound.tune(LINE[i % 4], { bpm: 188, voice: 'glass', vol: 0.05 }); sound.note([45, 43, 41, 40][i % 4], { voice: 'organ', dur: 1.2, vol: 0.05 }) }),
        [RISE, () => { sound.hiss({ from: 240, to: 2000, dur: 1, vol: 0.26 }); sound.glide(50, 130, { dur: 1, type: 'triangle', vol: 0.16 }); name.strokes.forEach((s) => { const a = s.at(0.5), v = name.put(a.x, a.y); sparks.burst([v.x, 0.05, v.z], { n: 9, colors: ['#dff2f7', '#ffffff', '#9fd4e2'], up: 1.1, speed: 0.7, size: 0.035 }) }) }], [LIGHT, () => { sound.note(40, { voice: 'wood', dur: 0.1, vol: 0.3 }); [69, 73, 76, 81, 85].forEach((n, i) => sound.note(n, { voice: 'glass', dur: 1.4, vol: 0.09, delay: i * 0.03 })) }], chord(sound, LIGHT, [45, 57, 61, 64], { dur: 1.4 }),
        ...dives.map(({ t, p: at }): Cue => [t - 0.05, () => { sound.hiss({ from: 1600, to: 300, dur: 0.35, vol: 0.09 }); sparks.burst([at.x, 0.05, at.z], { n: 12, colors: ['#dff2f7', '#ffffff', '#9fd4e2'], up: 1, speed: 0.7, size: 0.035 }) }]),
        [RINGED, () => { sound.tune('69:.5 73:.5 76:.5 81:1.5', { bpm: 230, voice: 'brass', vol: 0.08 }) }], chord(sound, RINGED, [45, 57, 61, 64], { dur: 1.6 }), ...rattle(RINGED + 0.3, 22, 0.08),
        // Round and round. The same four notes, and nobody gets off.
        ...beat(RINGED + 1.5, 0.52, 4, (i) => sound.tune('69:.5 71:.5 73:.5 71:.5', { bpm: 230, voice: 'wood', vol: 0.09 + i * 0.01 })), [10.4, () => sound.hiss({ from: 2600, to: 1800, dur: 0.2, vol: 0.1 })], [TURNED, () => sound.tune('76:.5 72:.5 69:1.5', { bpm: 170, voice: 'wood', vol: 0.12 })],
        [12, () => { perform(); sound.tune('76:.5 81:.5 85:2', { bpm: 220, voice: 'brass', vol: 0.07 }) }], chord(sound, 12.1, [45, 57, 61, 64, 69], { dur: 2 }),
      ],
      shots: [{ at: 0, turn: -12, pitch: 16, near: 0.085, target: [PIER.x + 0.1, 0.42, PIER.z] }, { at: GO - 0.2, turn: -8, pitch: 18, near: 0.09, target: [PIER.x + 0.5, 0.35, PIER.z + 0.3] }, { at: GO + 0.75, turn: -9, pitch: 55, near: 0.37, target: mid }, { at: TRAIN + 0.1, turn: -9, pitch: 55, near: 0.37, target: mid }, { at: TRAIN + 1, turn: -9, pitch: 42, near: 0.15, target: [ends[0].x + 0.4, 0.2, MID[1] - 0.2] }, { at: JUMP - 0.6, turn: -9, pitch: 42, near: 0.15, target: [ends[0].x + 0.6, 0.2, MID[1] - 0.2] }, { at: RINGED + 0.9, turn: -4, pitch: 33, near: 0.06, target: [HUB.x, 0.5, HUB.z] }, { at: 11.7, turn: 3, pitch: 34, near: 0.06, target: [HUB.x, 0.5, HUB.z] }, { at: 12.8, turn: -9, pitch: 57, near: 0.37, target: mid }, { at: END, turn: -9, pitch: 55, near: 0.4, target: mid }],
      light: (t) => ({ night: 0.9 * hold(t, 0, 0.8, END - 0.9, END), sky: ['#14204a', '#4a5f9a'], sun: '#a9bdf0', much: 0.75 * hold(t, 0, 0.8, END - 0.9, END) }),
      play(t) {
        now = t; const d = far(t)
        decks.forEach(({ meshes }, i) => { const k = up(i, t); meshes.forEach((m) => { m.visible = k > 0; m.position.y = -0.85 * (1 - k) }) })
        posts.forEach((o, i) => { const k = up(o.i, t), v = name.put(o.p.x, o.p.y, 0, p); v.y = o.y - 0.06 - 0.85 * (1 - k); pillar.put(i, v, q.setFromAxisAngle(UP, Math.atan2(o.w.y, o.w.x)), k > 0 && t > 0 ? 1 : 0) }); pillar.send()
        spots.forEach((o, i) => { const k = up(o.i, t), on = pop(part(t, LIGHT, LIGHT + 0.25)); for (const s of [-1, 1]) { name.put(o.p.x - o.w.y * HALF * 1.25 * s, o.p.y + o.w.x * HALF * 1.25 * s, 0, p).setY(o.y + 0.11 - 0.85 * (1 - k)); const n = i * 2 + (s > 0 ? 1 : 0), show = k > 0 && !(o.i === last && s > 0) ? 1 : 0; masts.put(n, p, q.identity(), show); lamps.put(n, p, q, t < LIGHT ? 0 : show * on * (1 + 0.7 * hold(t, LIGHT, LIGHT + 0.15, LIGHT + 0.25, LIGHT + 0.7))) } }); lamps.send(); masts.send(); { const k = part(d - line.starts[last], DIP + LEN * 4.2, DIP + LEN * 4.2 + 0.35), m = Math.ceil((DIP * 1.1) / loop.long * lid.n) * 6; lid.meshes.forEach((o) => { o.visible = k > 0; o.geometry.setDrawRange(0, m); o.position.y = -0.5 * (1 - ramp(k, 0, 1)) }) }
        const mast = up(N, t); pylons.visible = isle.visible = mast > 0; pylons.position.y = -0.02 - 1.9 * (1 - mast); isle.position.y = -0.5 * (1 - up(last, t))
        // Every carriage follows the one in front, also under water.
        cars.forEach((c, i) => { const x = d - (i + 0.5) * LEN; spot(x + LEN * 0.42, p); spot(x - LEN * 0.42, z); w.subVectors(p, z); c.visible = t > GO - 0.2 && Math.max(p.y, z.y) > -0.19 && x > -0.4; if (p.y < -0.4) p.y = -0.45; if (z.y < -0.4) z.y = -0.45; w.y = p.y - z.y; c.position.addVectors(p, z).multiplyScalar(0.5); c.position.y += 0.012; c.rotation.set(0, Math.atan2(-w.z, w.x), Math.atan2(w.y, Math.hypot(w.x, w.z)), 'YXZ'); if (!i) { beam.visible = c.visible; beam.position.copy(p).setY(p.y + 0.1) } })
        // Everything was done exactly as on the drawing. It was upside down.
        const there = t > RINGED + 0.6, base = there ? HUB : PIER, y = there ? 0.4 : PIER.y, k = there ? 0.62 : 1, look = spot(d, V()), on = hold(t, 0, 0.25, END, END + 1), turnPlan = ramp(t, TURNED - 0.5, TURNED);
        stand(boss.g, base.x - 0.17 * k, y, base.z, there ? undefined : { x: base.x + 0.4, z: base.z + 2 }); stand(mate.g, base.x + 0.17 * k, y + 0.05 * hop(t, 1.35, 1.6), base.z + 0.02, there ? undefined : { x: base.x - 0.6, z: base.z + 2 }); for (const f of [boss.g, mate.g]) { f.scale.setScalar((there ? 0.5 : 0.9) * on); f.visible = t < RINGED - 1 || there }
        if (there) { boss.g.rotation.y = 0.1 + 0.25 * Math.sin(t * 1.3); mate.g.rotation.y = t < 10.4 ? Math.atan2(look.x - mate.g.position.x, look.z - mate.g.position.z) : -0.6 }
        const ps = there ? 0.55 : 0.95; plan.visible = boss.g.visible; plan.scale.setScalar(ps); plan.position.set(0, 0.24, 0.23).applyQuaternion(boss.g.quaternion).multiplyScalar(there ? 0.5 : 0.9).add(boss.g.position); plan.rotation.set(-0.75, boss.g.rotation.y, 0, 'YXZ'); plan.translateY(-0.13 * ps); if (there) { plan.translateY(0.13 * ps); plan.rotateZ(Math.PI * (1 + turnPlan)); plan.translateY(-0.13 * ps) }
        boss.l.rotation.x = boss.r.rotation.x = -1.15; mate.l.rotation.x = there ? lerp(-0.2, -2.6, ramp(t, TURNED + 0.1, TURNED + 0.35)) : -1.2 * hold(t, 0.6, 0.8, 1.1, 1.3) - 2.8 * hold(t, 1.3, 1.5, 2.6, 2.9); mate.r.rotation.x = there ? -1.1 - 0.5 * hold(t, 9.4, 9.7, 10, 10.3) : -0.2; cup.visible = there
        lantern.visible = boss.g.visible; lantern.position.set(base.x + (there ? 0 : 0.42), y, base.z - (there ? 0.12 : 0.1)); lantern.scale.setScalar(there ? 0.75 : 1.1)
      },
    }
  },
})

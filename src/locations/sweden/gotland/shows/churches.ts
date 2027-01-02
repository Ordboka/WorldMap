import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, onLand } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { giantChoir } from '../models'
import { churches, clear, county, from, repaint, yieldTo } from '../stage'

export const title = 'Every church has a ship'
const YAW = 67

export default defineFinale({
  text: 'In Swedish the long room of a church, where the people sit, is called the ship: “skepp”. English had the same idea. “Nave” comes from navis, which is Latin for ship. And in many churches around the Baltic a model of a ship hangs in it.',
  source: 'https://en.wikipedia.org/wiki/Nave',

  // Evening in Källunge. The ringer rings, the lights go on in every parish, and all the churches of Gotland get up, hop down to the shore and put to sea. Only Källunge is late, because it is a village church with half a cathedral behind it. It is also exactly as long as what the A is still missing. The ringer has not let go of the rope.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, RING = [0.55, 1.35], UP = 2.5, LATE = 8.9, SEA = 10.9, FIT = 14.3, LAND = 15.1, AGAIN = 16.0, END = 19.3
    clear(stage); const land = ground(), floor = (x: number, z: number) => Math.max(0, land.floor(x, z)), name = onLand(stage, 'GOTLAND', () => 0, { at: [6.5, 3.1], wide: 13.8, yaw: YAW, own: { A: [0.7, (p) => [p([0, 0], [0.35, 1], [0.7, 0])]] } }), at = (x: number, y: number, out = V()) => name.put(x, y, 0, out), rad = (YAW * Math.PI) / 180, home = land.spot('churches'), K = V(home.x + 0.12, home.y, home.z - 0.1)
    const A = name.strokes.filter((s) => s.letter === 4)[0], foot = A.at(0), bar = V(foot.x + 0.35, foot.y + 0.33)

    // ---------- who goes where: nobody has to cross the way of another ----------
    const { all } = churches(stage), along = (x: number, z: number) => x * Math.cos(rad) - z * Math.sin(rad); let gap = 0.14, slots = dots(name.strokes, gap); while (slots.length > all.length) slots = dots(name.strokes, (gap += 0.0005))
    const places = slots.map((d) => ({ p: at(d.x, d.y), letter: d.letter })).sort((a, b) => along(a.p.x, a.p.z) - along(b.p.x, b.p.z)), order = all.map((o, i) => ({ o, i })).sort((a, b) => along(a.o.position.x, a.o.position.z) - along(b.o.position.x, b.o.position.z)), SMALL = 0.84
    const fleet = order.map(({ o, i }, n) => {
      const slot = places[n] ?? { p: at(bar.x + 1.7 + 0.2 * (n - places.length), -0.85), letter: 6 }, a = o.position.clone(), b = slot.p.clone(), dist = a.distanceTo(b), end = 8.0 + slot.letter * 0.36 + 0.5 * dice(i, 3), start = Math.max(UP + 0.4 * dice(i, 4), end - dist / 1.75), copy = o.clone(); copy.visible = true; root.add(copy)
      let shore = 1; for (let k = 1; k <= 60; k++) if (land.height(lerp(a.x, b.x, k / 60), lerp(a.z, b.z, k / 60)) < 0) { shore = k / 60; break }
      return { copy, i, a, b, end, start, shore, dist, wake: 1.55 + 0.13 * Math.hypot(a.x - K.x, a.z - K.z) + 0.2 * dice(i, 6), tall: 0.24 + 0.14 * dice(i, 1), turn: Math.atan2(-(b.z - a.z), b.x - a.x) }
    })
    const gold = new T.MeshBasicMaterial({ color: '#ffd98a' }), low = crowd(root, mould((g) => { for (const s of [-1, 1]) { for (const x of [-0.05, 0.045]) kit.box(g, '#ffffff', 0.03, 0.06, 0.008, x, 0.045, s * 0.077); kit.box(g, '#ffffff', 0.03, 0.05, 0.008, 0.15, 0.04, s * 0.057) } kit.box(g, '#ffffff', 0.008, 0.06, 0.03, 0.212, 0.035, 0) }), fleet.length, gold), high = crowd(root, mould((g) => { for (const s of [-1, 1]) kit.box(g, '#ffffff', 0.05, 0.055, 0.008, -0.15, -0.08, s * 0.066); kit.box(g, '#ffffff', 0.008, 0.055, 0.05, -0.216, -0.08, 0); kit.box(g, '#ffffff', 0.008, 0.055, 0.05, -0.084, -0.08, 0) }), fleet.length, gold)
    const round = new T.CircleGeometry(1, 20).rotateX(-Math.PI / 2), fade = round.attributes.position; round.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: fade.count }, (_, i) => (i ? [0, 0, 0] : [0.34, 0.17, 0.045])).flat(), 3)); const pool = crowd(root, round, fleet.length + 1, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); pool.mesh.renderOrder = 2
    const wash = crowd(root, new T.CircleGeometry(0.1, 9).rotateX(-Math.PI / 2), fleet.length * 3, new T.MeshStandardMaterial({ color: '#dff7ff', transparent: true, opacity: 0.6, roughness: 1, depthWrite: false }))

    // ---------- the one that is late ----------
    const tail = [at(bar.x - 0.72, 0.95), at(bar.x - 0.6, 0.25), at(bar.x - 0.62, -0.45), at(bar.x - 0.42, -0.86), at(bar.x + 0.02, -0.74), at(bar.x + 0.07, -0.42), at(bar.x + 0.01, bar.y - 0.04)], way = new T.CatmullRomCurve3([K.clone().setY(0), V(K.x + 1.1, 0, K.z - 0.05), V(K.x + 2.6, 0, K.z - 0.35), ...tail], false, 'centripetal'); way.arcLengthDivisions = 500; let coast = 0; for (let k = 0; k <= 200; k++) { const p = way.getPointAt(k / 200); if (land.height(p.x, p.z) > 0) coast = k / 200 } coast += 0.01
    const gone = (t: number) => (t < SEA ? coast * part(t, LATE, SEA) ** 1.3 : lerp(coast, 1, 1 - (1 - part(t, SEA, FIT)) ** 1.35)), map = county(stage), route = Array.from({ length: 40 }, (_, i) => way.getPointAt((i / 39) * coast)), yard = (x: number, z: number) => { const a = x - K.x, b = z - K.z, near = a * Math.sin(rad) + b * Math.cos(rad); return (b > -0.2 && b < 2.6 && Math.abs(a + 0.2 - b * 0.4) < 1.0) || route.some((p) => Math.hypot(p.x - x, p.z - z) < 0.62) || (near > 0 && near < 2.6 && Math.abs(along(a, b)) < 1.1) }
    map.aside((x, z) => (yard(x, z) ? 0 : -1)); yieldTo(stage, (x, z) => yard(x, z), 'churches'); for (const o of all) if (o.visible) Object.defineProperty(o, 'visible', { configurable: true, get: () => !root.visible, set: () => {} })
    const u = repaint(stage, map, 'gotland churches'), big = giantChoir(kit, root), flames = kit.live(big); for (const s of [-1, 1]) { for (const x of [-0.05, 0.05]) kit.box(flames, gold, 0.055, 0.12, 0.008, -0.74 + x, 0.5, s * 0.139); for (const x of [-0.53, -0.31]) kit.box(flames, gold, 0.05, 0.12, 0.008, x, 0.09, s * 0.173); for (const x of [-0.08, 0.34]) kit.box(flames, gold, 0.07, 0.26, 0.008, x + 0.02, 0.18, s * 0.306) } for (const z of [-0.13, 0.13]) kit.box(flames, gold, 0.008, 0.28, 0.075, 0.494, 0.17, z); kit.halo(flames, '#ffc766', 1.5, 0, 0.6, 0, { always: true, strength: 0.3 })
    const ringer = doll(kit, root, '#b0573f', { trousers: '#2b2e3c', hair: '#d9d4c8' }), arms = [limb(kit, ringer, '#b0573f', -1), limb(kit, ringer, '#b0573f', 1)], board = kit.live(ringer, 0, -0.03, 0); kit.box(board, '#6b4a35', 0.17, 0.022, 0.42, 0, 0, 0.02); for (let i = 0; i < 3; i++) kit.box(board, '#f7f3e6', 0.11, 0.006, 0.06, 0, 0.02, -0.1 + i * 0.1)
    const cord = kit.mesh(kit.live(root), new T.CylinderGeometry(0.009, 0.009, 1, 6).translate(0, 0.5, 0), '#f0e2b8'); cord.userData.keep = true

    const v = V(), w = V(), q = new T.Quaternion(), r = new T.Quaternion(), e = new T.Euler(), size = V(), UPW = V(0, 1, 0), hold1 = V(), eyelet = V(), course = (t: number) => { const k = Math.min(0.997, Math.max(0.003, gone(t))), d = way.getTangentAt(k, w); return Math.atan2(-d.z, d.x) }, final = Math.atan2(-(at(1, 0).z - at(0, 0).z), at(1, 0).x - at(0, 0).x)
    const bell = (n: number, vol: number): (() => void) => () => { sound.note(n, { dur: 3, vol }); sound.note(n + 12, { dur: 1.6, vol: vol * 0.35 }); sound.note(n - 12, { voice: 'organ', dur: 1.2, vol: vol * 0.25 }) }, WIDE: [number, number, number] = [4.9, 0.2, 2.4], TOWERS = [62, 65, 69, 72, 74, 69, 77, 72]
    return {
      seconds: END,
      cues: [
        ...RING.map((t): Cue => [t, bell(50, 0.22)]), ...beat(1.75, 0.13, 16, (i) => sound.note(TOWERS[i % 8] + (i % 3 === 2 ? 12 : 0), { dur: 1.5, vol: 0.045 })), [UP, () => sound.hiss({ from: 200, to: 600, dur: 0.6, vol: 0.12 })],
        ...beat(UP + 0.2, 0.17, 30, (i) => sound.note([38, 45, 41, 45][i % 4], { voice: 'wood', dur: 0.09, vol: 0.13 - i * 0.002 })), ...beat(UP + 0.2, 0.68, 11, (i) => { sound.note([62, 65, 69, 67, 65, 64, 62, 69, 72, 70, 69][i], { voice: 'brass', dur: 0.6, vol: 0.05 }); [[50, 57], [53, 60], [48, 55], [46, 53]][i % 4].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.66, vol: 0.035 })) }), ...beat(4.6, 0.33, 12, (i) => sound.hiss({ from: 1300 + 90 * (i % 4), to: 300, dur: 0.45, vol: 0.07 })),
        [LATE - 0.5, () => sound.tune('50:1 r:.5 50:.5', { bpm: 150, voice: 'brass', vol: 0.08 })], ...beat(LATE + 0.1, 0.36, 5, (i) => { sound.note(31 + i, { voice: 'wood', dur: 0.22, vol: 0.28 }) }), [SEA, () => { sound.hiss({ from: 1800, to: 160, dur: 1.1, vol: 0.3 }); sound.note(29, { voice: 'wood', dur: 0.4, vol: 0.3 }); const p = way.getPointAt(coast); sparks.burst(V(p.x + 0.3, 0.1, p.z), { n: 50, colors: ['#ffffff', '#bfeeee'], up: 1.6, speed: 1.1, size: 0.04 }) }], [SEA + 0.4, () => sound.hiss({ from: 900, to: 2400, dur: 2.6, vol: 0.1 })], [SEA + 0.5, () => sound.glide(520, 880, { dur: 0.9, vol: 0.06 })],
        [FIT, () => { sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.28 }); sound.note(55, { voice: 'wood', dur: 0.12, vol: 0.18 }) }], [LAND, () => { sound.note(60, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.note(52, { voice: 'wood', dur: 0.1, vol: 0.16, delay: 0.07 }) }], [AGAIN, bell(50, 0.24)], ...beat(AGAIN + 0.3, 0.09, 22, (i) => sound.note(TOWERS[i % 8] + (i % 3 === 2 ? 12 : 0), { dur: 1.8, vol: 0.05 })), chord(sound, AGAIN + 0.35, [50, 57, 62, 66, 69], { dur: 2.6 }), [AGAIN + 0.4, () => perform('russ')],
      ],
      shots: from([
        { at: 0, yaw: 22, pitch: 15, near: 0.062, target: [K.x - 0.35, 0.6, K.z + 0.2] }, { at: 1.5, yaw: 26, pitch: 17, near: 0.068, target: [K.x - 0.25, 0.6, K.z + 0.1] }, { at: 3.1, yaw: YAW + 4, pitch: 36, near: 0.3, target: [0, 0.3, 1.4] }, { at: 5.6, yaw: YAW, pitch: 42, near: 0.42, target: [3.6, 0.2, 2] }, { at: LATE - 0.7, yaw: YAW, pitch: 44, near: 0.42, high: 0.54, target: WIDE },
        ...follow((t) => { const p = way.getPointAt(Math.min(1, gone(t))); return p.setY(0.4) }, LATE + 0.35, SEA + 1.0, (t) => ({ yaw: 0, turn: 0, pitch: lerp(22, 30, ramp(t, LATE, SEA + 1)), near: lerp(0.12, 0.16, ramp(t, LATE, SEA + 1)), off: [-0.1, 0, 0] }), 0.35).map((s) => ({ ...s, yaw: YAW - 4 })),
        { at: FIT - 0.9, yaw: YAW, pitch: 44, near: 0.38, high: 0.54, target: WIDE }, { at: FIT + 0.1, yaw: YAW, pitch: 42, near: 0.3, target: [6, 0.2, 1.6] }, { at: LAND + 0.2, yaw: YAW - 2, pitch: 30, near: 0.12, target: [at(bar.x, 0).x - 0.2, 0.4, at(bar.x, 0).z] }, { at: AGAIN + 0.1, yaw: YAW - 2, pitch: 30, near: 0.11, target: [at(bar.x, 0).x - 0.2, 0.4, at(bar.x, 0).z] }, { at: AGAIN + 1.6, yaw: YAW, pitch: 46, near: 0.4, high: 0.46, target: WIDE }, { at: END, yaw: YAW, pitch: 47, near: 0.41, high: 0.46, target: WIDE },
      ]),
      light: (t) => ({ night: 0.8 * hold(t, 0, 1.2, END - 0.8, END), sky: ['#22336e', '#e59a7a'], sun: '#ffb48a', much: 0.7 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        u.now.value = 9; u.there.value = ramp(t, 0, 0.3) * (1 - ramp(t, END - 0.3, END))
        fleet.forEach((f, n) => {
          const k = part(t, f.start, f.end), s = k < 1 ? k * (1.12 - 0.12 * k) : 1, dry = Math.min(1, s / f.shore), wet = s >= f.shore && k > 0, afloat = part(t, f.start + (f.end - f.start) * Math.max(0, f.shore - 0.02), f.start + (f.end - f.start) * f.shore + 0.4), hops = Math.max(1, Math.round((f.dist * f.shore) / 0.62)), leap = k > 0 && !wet ? Math.abs(Math.sin(dry * hops * Math.PI)) : 0; v.lerpVectors(f.a, f.b, s)
          const ask = hold(t, AGAIN + 0.3, AGAIN + 0.4, AGAIN + 0.5, AGAIN + 0.7), far = Math.hypot(f.b.x - 6.5, f.b.z - 1.5), cheer = hop(t, AGAIN + 0.25 + far * 0.09, AGAIN + 0.65 + far * 0.09), pushed = 0.14 * Math.exp(-far * 0.9) * hop(t, FIT - 0.05, FIT + 0.5); void ask
          v.y = wet ? lerp(floor(v.x, v.z), -0.012, afloat) + 0.012 * Math.sin(t * 2.6 + f.i) + 0.13 * cheer : (k > 0 ? floor(v.x, v.z) - 0.015 : f.a.y) + 0.4 * leap; v.z += pushed * (n % 2 ? 1 : -1)
          const stretch = hold(t, f.start - 0.35, f.start - 0.1, f.start, f.start + 0.12), turn = lerp(lerp(0.1, f.turn, ramp(k, 0, 0.12)), 0.1, ramp(k, 0.86, 1)), sway = wet ? 0.05 * Math.sin(t * 2.1 + f.i * 1.7) * (1 - 0.5 * ramp(k, 0.95, 1)) : 0.16 * Math.cos(dry * hops * Math.PI) * (k > 0 ? 1 : 0), z = lerp(1.3, SMALL, ramp(k, 0.1, 0.8)); q.setFromEuler(e.set(sway * 0.6, turn, sway, 'YXZ')); size.set(z, z * (1 - 0.16 * stretch + 0.1 * leap), z); f.copy.position.copy(v); f.copy.quaternion.copy(q); f.copy.scale.copy(size)
          const lit = t > f.wake; low.put(n, v, q, lit ? size : 0); high.put(n, w.set(0, f.tall * size.y, 0).applyQuaternion(q).add(v), q, lit ? size : 0); pool.put(n, w.set(v.x + 0.12, 0.022, v.z + 0.03), r.identity(), wet && t < END - 0.2 ? 0.5 * afloat * (1 + 0.5 * cheer) : 0)
          for (let j = 0; j < 3; j++) { const m = wet && k < 1; w.set(v.x - Math.cos(f.turn) * (0.2 + 0.16 * j), 0.02 + j * 0.001, v.z + Math.sin(f.turn) * (0.2 + 0.16 * j)); wash.put(n * 3 + j, w, r.identity(), m ? (1.3 - 0.3 * j) * afloat : 0) }
        }); low.send(); high.send(); wash.send()

        // It has tried before. Then the front pulls and the choir follows.
        const k = gone(t), moving = t > LATE && t < FIT, wet = t > SEA, tries = hold(t, 3.4, 3.7, 3.75, 3.95) + hold(t, 4.6, 4.9, 4.95, 5.15) + 0.6 * hold(t, LATE - 0.6, LATE - 0.2, LATE - 0.1, LATE), step = moving && !wet ? Math.abs(Math.sin((t - LATE) * Math.PI / 0.36)) : 0, tuck = ramp(t, FIT - 0.75, FIT); way.getPointAt(k, v); const deep = ramp(t, SEA - 0.1, SEA + 0.5), z = lerp(0.98, 0.56, ramp(k, coast * 0.5, 0.85)); v.y = lerp(k > 0.001 ? floor(v.x, v.z) : K.y, -0.05, deep) + 0.13 * step + 0.02 * Math.sin(t * 3) * deep + 0.06 * hop(t, AGAIN, AGAIN + 0.4); let a = moving || t >= FIT ? course(t) * ramp(t, LATE, LATE + 0.4) : 0; a = a + Math.atan2(Math.sin(final - a), Math.cos(final - a)) * tuck
        big.position.copy(v); big.rotation.set(0, a, -0.07 * tries + 0.1 * Math.sin((t - LATE) * Math.PI / 0.36) * (moving && !wet ? 1 : 0) + 0.09 * deep * (1 - ramp(t, FIT, FIT + 0.4)) + 0.05 * Math.sin((t - FIT) * 14) * Math.exp(-(t - FIT) * 3) * (t > FIT ? 1 : 0), 'YXZ'); big.scale.set(z, z * (1 - 0.06 * step), z); flames.visible = t > RING[0] + 0.3; pool.put(fleet.length, w.set(v.x, 0.024, v.z), r.identity(), deep > 0 && t < END - 0.2 ? 0.85 * deep : 0); pool.send()

        // He has not let go. He is not going to.
        big.updateMatrixWorld(true); eyelet.copy(root.worldToLocal(big.localToWorld(V(-0.78, 0.52, 0.145)))); const pull = RING.reduce((m, x) => m + hold(t, x - 0.35, x - 0.05, x + 0.05, x + 0.4), 0) + hold(t, AGAIN - 0.35, AGAIN - 0.05, AGAIN + 0.05, AGAIN + 0.4), drag = moving ? 1 : 0, lag = way.getPointAt(Math.max(0, gone(t - (wet ? lerp(0.35, 0.55, ramp(t, SEA, SEA + 1)) : 0.5))), w), fly = part(t, FIT - 0.35, LAND), body = 0.68
        const start = V(K.x - 0.98, 0, K.z + 0.5); start.y = floor(start.x, start.z); if (t < LATE + 0.35) ringer.position.copy(start); else { const back = V(-1, 0, 0).applyAxisAngle(UPW, a), slalom = wet ? 0.32 * Math.sin((t - SEA) * 3.1) * ramp(t, SEA, SEA + 0.5) : 0; ringer.position.set(lag.x + back.x * 0.85 * lerp(1, 0.8, k) - back.z * slalom, 0, lag.z + back.z * 0.85 * lerp(1, 0.8, k) + back.x * slalom); ringer.position.y = wet && land.height(ringer.position.x, ringer.position.z) < 0 ? 0.04 + 0.05 * Math.abs(Math.sin(t * 7)) : floor(ringer.position.x, ringer.position.z) + 0.05 + 0.2 * Math.abs(Math.sin(t * 9)); ringer.position.lerpVectors(start, ringer.position.clone(), ramp(t, LATE + 0.35, LATE + 0.7)) }
        if (fly > 0) { const roof = root.worldToLocal(big.localToWorld(V(0.13, 1.1, 0))); if (fly < 1) { ringer.position.lerp(roof, ramp(fly, 0, 1)); ringer.position.y += 0.9 * hop(fly, 0, 1) } else ringer.position.copy(roof) }
        const facing = t < LATE + 0.3 ? 2.6 : fly >= 1 ? rad : Math.atan2(eyelet.x - ringer.position.x, eyelet.z - ringer.position.z); ringer.scale.setScalar(body); ringer.rotation.set(drag && fly <= 0 ? -0.35 * (wet ? 1 : 0.5) : -6.28 * fly * (fly < 1 ? 1 : 0), facing, 0, 'YXZ'); board.visible = wet && fly <= 0 && t > SEA + 0.25; const reach = t < LATE + 0.3 || fly >= 1 ? lerp(-2.6, -1.3, pull) : -1.6; arms.forEach((o) => o.rotation.set(reach, 0, 0)); ringer.position.y -= 0.03 * pull
        ringer.updateMatrixWorld(true); hold1.copy(root.worldToLocal(arms[1].localToWorld(V(0.02, -0.18, 0)))); w.subVectors(eyelet, hold1); const span = w.length(); cord.position.copy(hold1); cord.quaternion.setFromUnitVectors(UPW, w.normalize()); cord.scale.set(1, span, 1)
      },
    }
  },
})

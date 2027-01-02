import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale } from '@/engine/party'
import { away, beat, chord, crowd, follow, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { ground } from '../ground'
import { cherry, fredrik, ropewalk, townhouse, warship } from '../models'
import { lawn, man } from '../sights'
import { BAY, NAME, UP, V, along, heading, hush, strand } from '../stage'

export const title = 'Nobody untied the ropewalk'

export default defineFinale({
  text: 'Karlskrona had the only royal rope works in Sweden, since the one in Stockholm had burnt down. When somebody found a way to make rope much stronger, a machine was built here to do the same. It was a failure. They tried again, and in 1832 it worked.',
  source: 'https://en.wikipedia.org/wiki/Ropewalk_(Karlskrona)',

  // A ropemaker walks backwards, as he always does: out of the house, off the quay and into a boat. The rope becomes the name, a warship is tied to the end of it, and sets sail. The other end is still in the house.
  show(stage) {
    const { kit, root, sound, sparks } = stage, s = ground().spot('karlskrona'), HZ = s.z + 0.3, FL = s.y + 0.027
    hush(stage); for (const o of root.parent?.children ?? []) if (`${o.userData.door}`.endsWith('karlskrona') || o.name === 'streets') away(root, o)
    const name = onLand(stage, NAME, () => 0.02, BAY), line = pen(name.strokes, 0.02), K = name.size
    const OUT = 2.5, OFF = 3.15, GO = 3.5, DONE = 11.6, SAIL = 12.4, TAUT = 13.5, JERK = 14.0, END = 19

    // ---------- the city, and the house on its own, so that it can leave ----------
    const town = kit.group(root, s.x, s.y, s.z); lawn(kit, town, '#9ac65c', 1.12, 2); kit.box(town, '#b9b3a8', 1.86, 0.026, 0.16, 0, 0, 0.72); kit.box(town, '#b8a27c', 1.9, 0.014, 0.42, 0, 0.002, 0.3)
    for (const [x, z, i] of [[-0.86, -0.27, 0], [-0.55, -0.55, 1], [-0.26, -0.55, 2], [0.36, -0.55, 3], [0.66, -0.52, 4], [0.92, -0.3, 5], [-0.46, -0.86, 6], [-0.17, -0.93, 3], [0.4, -0.88, 0]] as const) townhouse(kit, town, x, z, i, 0.008, i % 2 ? 0 : Math.PI / 2, 0.24)
    fredrik(kit, town, 0.42).position.set(0.07, 0.01, -0.66); for (const [x, z, i] of [[-0.8, -0.56, 1], [0.86, -0.62, 2]] as const) cherry(kit, town, x, z, 0, 0.3, i)
    kit.box(town, '#b9b3a8', 0.36, 0.022, 0.2, -1.2, 0, 0.3)
    const home = kit.live(root, s.x, s.y, HZ), { lid, w } = ropewalk(kit, home, 2.02), F = 0.027, WX = w / 2 - 0.09, wheel = kit.live(home, WX, F + 0.125, 0), rim = kit.ring(wheel, '#5a3f2c', 0.1, 0.012); rim.rotation.y = Math.PI / 2; for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI; kit.rod(wheel, '#5a3f2c', [0, Math.sin(a) * 0.1, Math.cos(a) * 0.1], [0, -Math.sin(a) * 0.1, -Math.cos(a) * 0.1], 0.007) }
    for (const z of [-1, 1]) kit.box(home, '#6f523a', 0.022, 0.12, 0.022, WX, F, z * 0.1)
    const door = kit.group(home, -1.02, 0.02, 0); kit.box(door, '#33251d', 0.02, 0.17, 0.17); const turner = man(kit, home, '#a4503c', { trousers: '#3a4048', hair: '#d9c9a4' }, 0.36), mate = man(kit, home, '#4f7a9c', { trousers: '#5a4636', hat: '#7a4a34' }, 0.36)
    // He has never once looked behind him.
    const him = man(kit, root, '#e8e0cc', { trousers: '#4a5560', hat: '#3a4a5c' }, 0.42), boat = kit.live(root), hull = kit.boat(boat, 0, 0, { color: '#8f4f35', len: 0.95, cabin: '' }); kit.box(hull, '#c9a36c', 0.62, 0.02, 0.27, -0.12, 0.09, 0); kit.box(hull, '#6a3b28', 0.05, 0.035, 0.3, 0.12, 0.1, 0); const rower = man(kit, boat, '#1f3f78', { hat: '#1c1f2a', trousers: '#f2ead6' }, 0.42), oars = [-1, 1].map((q) => { const o = kit.live(boat, 0.14, 0.15, q * 0.15); kit.rod(o, '#d9b98a', [0, 0.03, -q * 0.1], [0, -0.08, q * 0.42], 0.012); kit.box(o, '#d9b98a', 0.05, 0.012, 0.13, 0, -0.1, q * 0.44); return o })

    // ---------- the rope: out of the west door, round the islands, and then letters ----------
    const DOOR = V(s.x - 1.02, FL + 0.09, HZ), lead = new T.CatmullRomCurve3([DOOR, V(s.x - 1.4, 0.13, HZ), V(5.6, 0.03, 4.45), V(6.0, 0.02, 5.3), V(6.2, 0.02, 6.4), V(5.0, 0.02, 6.75), V(3.06, 0.02, 6.2), V(-0.2, 0.02, 6.02), V(-3.26, 0.02, 5.47), V(-5, 0.02, 5.5), V(-6.4, 0.02, 5.4), V(-7.3, 0.02, 6.2), V(-7.5, 0.02, 7.2), V(-7.75, 0.02, 8.2), V(-7.1, 0.02, 9.6), V(-6.2, 0.02, 10.9), name.put(name.strokes[0].at(0).x, name.strokes[0].at(0).y)], false, 'centripetal'), L0 = lead.getLength(), LONG = L0 + line.long * K
    const R = 0.1, STEP = 0.2, PIECE = strand(STEP, R), bits: { p: T.Vector3; w: T.Vector3; at: number; k: number }[] = [], n0 = Math.round(L0 / STEP)
    for (let i = 0; i < n0; i++) { const k = (i + 0.5) / n0; bits.push({ p: lead.getPointAt(k), w: lead.getTangentAt(k), at: k * L0, k: 0 }) }
    for (const d of along(name.strokes, line.starts, STEP / K)) bits.push({ p: name.put(d.x, d.y), w: heading(name.put, { x: Math.cos(d.turn), y: Math.sin(d.turn) }), at: L0 + d.at * K, k: 1 })
    const INNER = Math.ceil(1.95 / STEP), TOW = 26, rope = crowd(root, PIECE, bits.length + INNER + TOW + 8); rope.mesh.castShadow = true
    const spot = (d: number, out = V()) => { if (d < L0) return lead.getPointAt(Math.max(0, d / L0), out); line.at((d - L0) / K, out); return name.put(out.x, out.y, 0, out) }
    // Quick around the islands, calmer in the letters.
    const far = (t: number) => (t < GO ? 0 : t < GO + 2.3 ? L0 * 0.98 * ((k) => k * k * (1.6 - 0.6 * k))(part(t, GO, GO + 2.3)) : lerp(L0 * 0.98, LONG, pace(t, GO + 2.3, DONE, 0.05)))

    // ---------- the ship that has waited for it ----------
    const { g: ship, sails } = warship(kit, kit.live(root), 1.9, true, -1), hold2 = ship.parent!, BERTH = V(10.35, -0.02, 8.7), GONE = V(12.7, -0.02, 7.5), sailor = man(kit, hold2, '#1f3f78', { hat: '#1c1f2a', trousers: '#f2ead6' }, 0.5)
    const p = V(), q = new T.Quaternion(), v = V(), a = V(), b = V(), last = name.strokes[name.strokes.length - 1].at(1), TAIL = name.put(last.x, last.y), drag = V(0.5, 0, -0.16), puffs = crowd(root, new T.IcosahedronGeometry(1, 1), 60, new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }))
    /** How far everything that hangs on the rope has been pulled, seconds after it went tight. */
    const pulled = (t: number, late: number) => ramp(t, TAUT + late, TAUT + late + 0.35) * 0.35 + 0.65 * ramp(t, TAUT + late, END + 0.6)
    const AFLOAT = V(7.2, -0.045, 5.35), house = (t: number, out = V()) => { const k = ramp(t, JERK, JERK + 1.5); out.lerpVectors(home0, AFLOAT, k); out.y += 0.12 * hop(t, JERK + 0.15, JERK + 0.75) + (k > 0.9 ? 0.014 * Math.sin(t * 2.6) : 0); return out }, home0 = V(s.x, s.y, HZ)
    const wide: [number, number, number] = [2.6, 0, 7.7], STEPS = 0.19
    return {
      seconds: END,
      cues: [
        ...beat(0.3, STEPS, 14, (i) => sound.note([50, 53][i % 2], { voice: 'wood', dur: 0.09, vol: 0.13 })), ...beat(0.3, 0.76, 4, (i) => sound.tune(['62:1 65:1 69:2', '67:1 65:1 62:2', '62:1 65:1 69:2', '72:1 69:3'][i], { bpm: 316, voice: 'wood', vol: 0.11 })),
        [OFF, () => { sound.note(38, { voice: 'wood', dur: 0.25, vol: 0.3 }); sound.hiss({ from: 900, to: 260, dur: 0.35, vol: 0.12 }) }],
        ...beat(GO + 0.1, 0.5, 16, (i) => { sound.hiss({ from: 420, to: 950, dur: 0.3, vol: 0.07 }); sound.tune(['62:1 69:1', '65:1 69:1', '60:1 67:1', '65:1 72:1'][Math.floor(i / 2) % 4], { bpm: 240, voice: 'wood', vol: 0.1 }); sound.note([38, 38, 41, 41, 36, 36, 43, 45][i % 8], { voice: 'organ', dur: 0.45, vol: 0.05 }) }),
        [DONE + 0.25, () => { sound.note(74, { voice: 'bell', vol: 0.14, dur: 0.8 }); sound.note(74, { voice: 'bell', vol: 0.14, dur: 1, delay: 0.22 }) }], ...beat(SAIL, 0.12, 6, (i) => sound.hiss({ from: 400 + i * 60, to: 1300, dur: 0.24, vol: 0.09 })), [SAIL + 0.1, () => sound.tune('62:.5 65:.5 69:.5 74:1.5', { bpm: 190, voice: 'brass', vol: 0.09 })],
        [TAUT, () => { sound.glide(70, 340, { dur: 0.5, vol: 0.14, type: 'triangle' }); sound.note(40, { voice: 'wood', dur: 0.5, vol: 0.25 }) }], [JERK, () => { sound.glide(210, 90, { dur: 0.7, vol: 0.12, type: 'sawtooth' }); sound.note(31, { voice: 'wood', dur: 0.8, vol: 0.35 }) }],
        [JERK + 0.75, () => { sound.hiss({ from: 1500, to: 160, dur: 1.1, vol: 0.26 }); sound.note(29, { voice: 'wood', dur: 0.7, vol: 0.34 }); for (const x of [-0.8, 0, 0.8]) sparks.burst([7.2 + x, 0.05, 5.1 - x * 0.4], { n: 22, colors: ['#ffffff', '#cfeef0', '#a5dfe0'], up: 1.4, speed: 0.7, size: 0.035 }) }],
        [JERK + 1.9, () => sound.tune('62:.5 r:.5 62:.5 65:.5 69:.5 65:.5 67:.5 64:.5 62:2', { bpm: 210, voice: 'wood', vol: 0.14 })], chord(sound, JERK + 3.6, [38, 50, 57, 62, 66], { dur: 1.3, vol: 0.04 }),
      ],
      shots: [{ at: 0, turn: -6, pitch: 24, near: 0.066, target: [s.x + 0.1, 0.24, HZ] }, { at: 1.5, turn: -10, pitch: 22, near: 0.066, target: [s.x - 0.55, 0.2, HZ + 0.05] }, { at: OFF, turn: -8, pitch: 22, near: 0.072, target: [s.x - 1.5, 0.15, HZ + 0.1] }, ...follow((t) => spot(far(t)), GO + 0.2, GO + 2.3, (t) => ({ turn: -4, pitch: lerp(26, 36, part(t, GO, GO + 2.3)), near: lerp(0.12, 0.24, part(t, GO, GO + 2.3)) })), { at: GO + 3.5, turn: 0, pitch: 46, near: 0.38, target: [-1.5, 0, 8.3] }, { at: 8.4, turn: 0, pitch: 50, near: 0.5, target: [1.6, 0, 8] }, { at: DONE - 0.4, turn: 0, pitch: 46, near: 0.42, target: [3.6, 0, 8.1] }, { at: SAIL + 0.5, turn: 2, pitch: 30, near: 0.24, target: [9.2, 0.5, 8.9] }, { at: TAUT + 0.15, turn: 2, pitch: 32, near: 0.27, target: [8.6, 0.4, 8.6] }, { at: JERK + 0.35, turn: -4, pitch: 26, near: 0.15, target: [7.1, 0.1, 4.6] }, { at: JERK + 1.9, turn: -3, pitch: 28, near: 0.12, target: [7.0, 0.15, 5.3] }, { at: JERK + 3.4, turn: 0, pitch: 50, near: 0.49, target: wide }, { at: END, turn: 0, pitch: 49, near: 0.5, target: wide }],
      light: () => ({ night: 0 }),
      play(t) {
        const d = far(t), jerk = JERK - TAUT
        // ---------- in the house ----------
        lid.rotation.x = -1.75 * (1 - ramp(t, 3.3, 4.1)); house(t, home.position); home.rotation.set(0.05 * boing(t, JERK + 0.75, 7, 1.2), 0.42 * ramp(t, JERK, JERK + 1.6), 0.09 * boing(t, JERK + 0.75, 6, 1) + 0.02 * Math.sin(t * 2.1) * part(t, JERK + 1, JERK + 2))
        wheel.rotation.x = 8 * t; turner.d.position.set(WX - 0.14, F, 0.1); turner.d.rotation.y = 1.9; turner.arms.forEach((m, i) => m.rotation.set(-1.3 + 0.5 * Math.sin(t * 8 + i * 1.5), 0, 0)); mate.d.position.set(WX - 0.55, F, -0.1); mate.d.rotation.y = -Math.PI / 2 + 0.3; mate.arms.forEach((m) => m.rotation.set(-1.1 + 0.15 * Math.sin(t * 8), 0, 0)); turner.d.visible = mate.d.visible = true
        if (t > 4.2) { // Then they are at sea, and come out on the roof to have a look at it.
          const up = ramp(t, JERK + 1.5, JERK + 2.0); for (const [m, x, i] of [[turner, 0.35, 0], [mate, -0.25, 1]] as const) { m.d.visible = up > 0.02; m.d.position.set(x, 0.42 + 0.07 * up + 0.05 * Math.abs(Math.sin(t * 8 + i)) * hold(t, JERK + 2.2, JERK + 2.4, END - 0.4, END), 0.0); m.d.rotation.y = i ? -0.3 : 0.25; m.d.scale.setScalar(0.42 * Math.max(0.05, up)); m.arms.forEach((r, k) => r.rotation.set(-2.6 - 0.4 * Math.sin(t * 12 + k * 2), 0, (k ? 1 : -1) * 0.35)) }
        }
        // ---------- backwards, and never mind where ----------
        const DECK = 0.115, x0 = s.x + 0.45, stern = V(s.x - 1.62, 0, HZ), way = V(-1, 0, 0), at = V()
        if (d > 0.4) { spot(d + 0.1, at); a.copy(at); spot(d + 0.7, b); way.subVectors(b, a).setY(0); if (way.lengthSq() < 1e-6) { spot(d - 0.4, b); way.subVectors(a, b).setY(0) } way.normalize() } else at.copy(stern)
        if (t < GO) at.copy(stern); else at.lerpVectors(stern, at, ramp(t, GO, GO + 0.35))
        // At the end the boat goes on to the ship.
        const over = ramp(t, DONE, DONE + 0.75); if (over > 0) { at.lerp(v.copy(BERTH).add(a.set(-1.1, 0, 1.45)), over); way.lerp(a.set(1, 0, -0.15), over).normalize() }
        boat.position.copy(at).setY(0.02 + 0.012 * Math.sin(t * 6)); steer(boat.quaternion, way); const row = t * 13; oars.forEach((o, i) => (o.rotation.set((i ? 1 : -1) * (0.18 + 0.16 * Math.sin(row)) * -1, 0.55 * Math.cos(row) * (i ? -1 : 1), 0))); rower.d.position.set(0.24, 0.09, 0); rower.d.rotation.y = -Math.PI / 2; rower.arms.forEach((m) => m.rotation.set(-1.3 + 0.4 * Math.cos(row), 0, 0)); rower.d.rotation.x = 0
        const walk = Math.abs(Math.sin((t / STEPS) * Math.PI / 2)) * 0.022, k = part(t, 0.2, OFF)
        if (t < OFF) { him.d.position.set(lerp(x0, s.x - 1.44, k), FL + walk - 0.02 * ramp(t, OUT, OFF), HZ); him.d.rotation.set(0, Math.PI / 2, 0) } else { const drop = ramp(t, OFF, OFF + 0.2); v.set(-0.17, DECK + walk, 0).applyMatrix4((boat.updateMatrix(), boat.matrix)); him.d.position.copy(v); if (drop < 1) him.d.position.lerpVectors(a.set(s.x - 1.44, FL, HZ), v, drop).setY(lerp(FL, v.y, drop) + 0.06 * hop(drop, 0, 1)); him.d.rotation.set(0, Math.atan2(way.x, way.z) + Math.PI, 0) }
        const cheer = hold(t, SAIL, SAIL + 0.2, END - 0.5, END), oh = ramp(t, JERK, JERK + 0.2); him.arms.forEach((m, i) => m.rotation.set(lerp(-1.25, -2.8 - 0.25 * Math.sin(t * 11 + i), cheer * (1 - oh)) + (oh ? -1.2 * oh : 0), 0, (i ? 1 : -1) * (0.3 * cheer - 0.5 * oh)))
        // ---------- the rope ----------
        const shift = (late: number, o: T.Vector3) => o.addScaledVector(drag, pulled(t, late)), seen = t < OFF ? 0 : Math.min(d - 0.05, LONG); let n = 0; house(t, a)
        const door = V(-1.02, 0.11, 0).applyMatrix4((home.updateMatrix(), home.matrix))
        for (const e of bits) {
          if (e.at > seen || (e.at > L0 - 2.6 && !e.k)) { // The last bit before the B is under water, or it looks like another letter.
            rope.put(n++, e.p, q, 0); continue }
          const late = jerk * (1 - e.at / LONG), wave = Math.exp(-Math.abs(t - TAUT - late) * 9); p.copy(e.p); shift(late, p); p.y += 0.008 * Math.sin(t * 2.4 + p.x * 1.3) + 0.2 * wave * (e.k ? 1 : 0.6); p.z += 0.09 * wave * Math.sin(e.at * 2.2)
          // The beginning of it follows the house out to sea.
          if (e.at < 4.5 && t > JERK) { const u = (1 - e.at / 4.5) ** 1.5; p.addScaledVector(v.subVectors(door, DOOR), u) }
          rope.put(n++, p, steer(q, e.w), e.k ? 1 : v.set(1.08, 0.82, 0.82))
        }
        // From the wheel to his hands, while he is in the house, and later from the wheel to the door.
        const hands = him.d.position.clone().setY(him.d.position.y + 0.105); if (t < OFF + 0.2) hands.x += 0.05
        const wh = V(WX, 0.12, 0).applyMatrix4(home.matrix), to = t < GO ? hands : door; for (let i = 0; i < INNER; i++) { const u = (i + 0.5) * STEP * 0.8, L = wh.distanceTo(to); v.subVectors(to, wh).normalize(); if (u > L) rope.put(n++, p, q, 0); else rope.put(n++, p.copy(wh).addScaledVector(v, u), steer(q, v), v.set(0.82, 0.5, 0.5)) }
        // From the last piece on the water to his hands.
        { const live = t > GO && t < DONE + 0.8, back = spot(Math.max(0, d - 0.1), a).clone(); if (t >= DONE) back.copy(TAIL); const L = back.distanceTo(hands); v.subVectors(hands, back).normalize(); const way2 = v.clone(); for (let i = 0; i < 8; i++) { const u = (i + 0.5) * STEP; rope.put(n++, p.copy(back).addScaledVector(way2, u), steer(q, way2), live && u < Math.min(L, 1.3) ? 0.7 : 0) } }
        // ---------- and the ship ----------
        const sail = ramp(t, SAIL + 0.5, END + 1), tug = ramp(t, TAUT, TAUT + 0.12) * (1 - ramp(t, TAUT + 0.1, TAUT + 0.6)); hold2.position.lerpVectors(BERTH, GONE, 0.35 * ramp(t, SAIL + 0.4, TAUT) + 0.65 * sail * ramp(t, TAUT, END)); hold2.position.y += 0.012 * Math.sin(t * 1.9); hold2.position.x -= 0.12 * tug; hold2.rotation.set(0.03 * Math.sin(t * 1.4), 0.42, 0.05 * tug, 'YXZ')
        sails.forEach((m, i) => (m.scale.y = 0.1 + 0.9 * Math.max(0, pop(part(t, SAIL + i * 0.1, SAIL + 0.45 + i * 0.1))))); sailor.d.position.set(-0.78, 0.36, 0); sailor.d.rotation.y = -Math.PI / 2 - 0.3; sailor.d.visible = true; const busy = hold(t, DONE, DONE + 0.2, SAIL, SAIL + 0.2); sailor.arms.forEach((m, i) => m.rotation.set(-1.4 * busy - 0.4 * Math.sin(t * 14) * busy - 2.7 * hold(t, SAIL + 0.2, SAIL + 0.4, TAUT, TAUT + 0.2), 0, (i ? 1 : -1) * 0.2))
        { const on = t > DONE + 0.75, from = shift(0, a.copy(TAIL)).clone(), aft = V(-0.93, 0.2, 0).applyMatrix4((hold2.updateMatrix(), hold2.matrix)), sag = 0.22 * (1 - ramp(t, TAUT - 0.5, TAUT)), curve = new T.QuadraticBezierCurve3(from, from.clone().lerp(aft, 0.5).setY(0.1 - sag), aft), L = curve.getLength(), many = Math.min(TOW, Math.ceil(L / STEP)); for (let i = 0; i < TOW; i++) { if (!on || i >= many) { rope.put(n++, p, q, 0); continue } const u = (i + 0.5) / many; curve.getPoint(u, p); p.y = Math.max(0.0, p.y); rope.put(n++, p, steer(q, curve.getTangent(u, v)), v.set(1.05, 0.85, 0.85)) } }
        while (n < rope.n) rope.put(n++, p, q, 0); rope.send()
        // Foam behind the boat, and all around a house that has just learnt to float.
        q.identity(); for (let i = 0; i < 60; i++) { if (i < 22) { const age = (t * 1.6 + i / 22) % 1, tt = t - age * 0.5; spot(far(tt), p); puffs.put(i, p.set(p.x + 0.3 * (dice(i, 1) - 0.5), 0.015, p.z + 0.3 * (dice(i, 2) - 0.5)), q, v.set(0.07, 0.02, 0.07).multiplyScalar(tt > GO + 0.4 && t < DONE ? 1 - age : 0.001)) } else { const ang = i * 1.7, k2 = part(t, JERK + 0.6, JERK + 1), fade = 1 - 0.5 * ramp(t, JERK + 1.5, END), u = Math.sign(Math.cos(ang)) * Math.min(1, Math.abs(Math.cos(ang)) * 1.6), z = Math.sign(Math.sin(ang)) * Math.min(1, Math.abs(Math.sin(ang)) * 1.6); p.set(u * 1.1, 0, z * 0.27).applyAxisAngle(UP, home.rotation.y).add(home.position).setY(0.015); puffs.put(i, p, q, v.set(0.11, 0.03, 0.07).multiplyScalar(Math.max(0.001, k2 * fade * (0.8 + 0.3 * Math.sin(t * 4 + i))))) } } puffs.send()
        him.d.visible = true
      },
    }
  },
})

import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, crowd, mould, pace } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { TOWELS, lawn, lookout, parasol, swimmer } from '../models'
import { SPLIT, clear, name, stand, walk } from '../stage'

export const title = 'No room on the beach'

export default defineFinale({
  text: 'When Tylösand first became famous for its beach, the road from Halmstad was so bad that it was easiest to go by sea. From 1913 boats ran several times a day. In 1929 they stopped: the road was better. Now the hard part is finding room for your towel.',
  source: 'https://sv.wikipedia.org/wiki/Tyl%C3%B6sand',

  // Tylösand in July is full, so a man blows up an air bed and lies down in the sea. Everybody thinks that is a good idea. In the end he has the beach to himself.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, { g, w, to, floor } = stand(stage), s0 = ground().spot('beach'); clear(stage); away(root, target('lost'))
    const PUFF = [1.9, 2.45, 3.0, 3.5], OFF = 4.1, THERE = 8.4, DONE = 10.2, GULL = 11.2, PECK = 12.1, LAND = 14.6, END = 18.4, SEA = 0.035
    // ---------- the real beach, with the tower that leans, and not a towel's width left ----------
    const BAR = [7.83, 5.32], sand = s0.y + 0.012, tower = kit.live(g, BAR[0] - 0.82, sand + 0.03, BAR[1] - 0.14), post = lookout(kit, tower), guard = doll(kit, tower, '#f4c61e', { trousers: '#d8342a', hair: '#a8623a', hat: '#d8342a' }), signs = [-1, 1].map((s) => limb(kit, guard, '#f4c61e', s)); guard.position.set(post.x, post.y, post.z); guard.scale.setScalar(0.5)
    lawn(kit, g, '#fbeecb', 1.1, 4, BAR[0], BAR[1], 1.15, s0.y - 0.02)
    const beds: [number, number][] = [-0.4, -0.12, 0.16, 0.44, 0.72, 0.98].flatMap((x) => [-0.66, -0.14, 0.36].filter((z) => (x + 0.05) ** 2 / 1.15 + z * z < 0.9).map((z): [number, number] => [BAR[0] + x + (dice(x, z) - 0.5) * 0.03, BAR[1] + z + (dice(z, x) - 0.5) * 0.05]))
    beds.forEach(([x, z], i) => { kit.box(g, TOWELS[i % 7], 0.23, 0.01, 0.46, x, sand, z); for (const s of [-1, 1]) kit.box(g, '#fbf8f0', 0.23, 0.012, 0.03, x, sand, z + s * 0.18); if (i % 3 === 1) parasol(kit, g, x + 0.16, sand, z - 0.28, TOWELS[(i * 2) % 7], 0.85, 0.12) })
    const HOME = beds[Math.floor(beds.length / 2)]

    // ---------- the name: an air bed for everybody ----------
    const word = name(stage, [0.6, 7.95], 12.6, () => SEA, SPLIT), spots = dots(word.strokes, 0.295).map((d) => ({ d, p: word.put(d.x, d.y), turn: d.turn })), gap = spots.reduce((b, s, i) => (s.p.x > spots[b].p.x ? i : b), 0), [hole] = spots.splice(gap, 1), n = spots.length
    const lilo = mould((m) => { for (let i = 0; i < 5; i++) kit.rod(m, i % 2 ? '#ffffff' : '#e9dcc0', [-0.29, 0.03, (i - 2) * 0.052], [0.29, 0.03, (i - 2) * 0.052], 0.032); kit.box(m, '#ffffff', 0.09, 0.05, 0.25, -0.25, 0.03, 0) })
    const lie = (skin: string, suit: string, hair: string) => mould((m) => { kit.ball(m, skin, 0.13, -0.05, 0.075, 0, 0.042, 0.064); kit.ball(m, suit, 0.07, 0.03, 0.075, 0, 0.046, 0.066); for (const s of [-1, 1]) { kit.rod(m, skin, [0.06, 0.07, s * 0.03], [0.25, 0.065, s * 0.05], 0.022); kit.rod(m, skin, [-0.13, 0.075, s * 0.05], [-0.2, 0.08, s * 0.12], 0.017); kit.rod(m, skin, [-0.2, 0.08, s * 0.12], [-0.25, 0.085, s * 0.04], 0.017) } kit.ball(m, skin, 0.055, -0.23, 0.1, 0); kit.ball(m, hair, 0.057, -0.247, 0.1, 0); kit.box(m, '#22222a', 0.018, 0.012, 0.08, -0.205, 0.14, 0) })
    const LOOK = [['#f0c09a', '#d9482f', '#e2c069'], ['#e8b088', '#2f7fc0', '#2b2430'], ['#a8704a', '#f2c230', '#241d2b'], ['#f3cba8', '#3f9f6a', '#a8623a']]
    const float = crowd(g, lilo, n), kinds = LOOK.map(([a, b, c], k) => crowd(g, lie(a, b, c), Math.ceil((n - k) / 4)))
    spots.forEach((_, i) => float.tint(i, TOWELS[[0, 1, 2, 4, 5, 6][(i * 5 + Math.floor(i / 6)) % 6]]))
    // Those on the sandbank take the places closest to it, the others come straight out from the shore behind them.
    const near = [...spots.keys()].sort((a, b) => spots[b].p.x - spots[a].p.x).slice(0, beds.length), order = [...near].sort((a, b) => spots[a].p.z - spots[b].p.z)
    const trips = spots.map(({ p, turn, d }, i) => {
      const k = order.indexOf(i), go = k < 0 ? 4.9 + 1.7 * (1 - (d.x / word.wide + 0.5)) + 0.9 * dice(i, 2) + (p.z < 7.7 ? 0.9 : 0) : 5.6 + (beds.length - k) * 0.12
      let z = 6.6; while (z > 2 && floor(p.x, z) < 0.03) z -= 0.05
      return { p, turn, go, bed: k < 0 ? undefined : beds[k], from: k < 0 ? V(p.x, SEA, z + 0.2) : V(lerp(7.4, 8.9, dice(i, 5)), SEA, lerp(6.75, 7.2, dice(i, 3))), long: k < 0 ? 2.6 : 2.7 }
    })
    // ---------- the man who had the idea ----------
    const dad = kit.live(g), man = swimmer(kit, dad, 0, 1), arms = [-1, 1].map((s) => limb(kit, man, '#f0c09a', s)), hat = kit.live(man, 0, 0.5, -0.01); kit.disk(hat, '#fff3c9', 0.17, 0.014); kit.disk(hat, '#fff3c9', 0.09, 0.07, 0, 0, 0, 0.08); kit.disk(hat, '#d9482f', 0.092, 0.02)
    dad.scale.setScalar(0.85); const cheeks = [-1, 1].map((s) => { const c = kit.live(man, s * 0.055, 0.41, 0.06); kit.ball(c, '#ef8f74', 0.045); return c }), mine = kit.live(g), rib = kit.live(mine); { for (let i = 0; i < 5; i++) kit.rod(rib, i % 2 ? '#fffdf6' : '#e0402f', [-0.33, 0.035, (i - 2) * 0.062], [0.33, 0.035, (i - 2) * 0.062], 0.038); kit.box(rib, '#e0402f', 0.11, 0.065, 0.31, -0.28, 0.03, 0); kit.rod(rib, '#fffdf6', [0.33, 0.04, 0.1], [0.38, 0.05, 0.1], 0.016) }
    const bag = kit.live(man, -0.13, 0.12, 0.05); kit.box(bag, '#3f9fd0', 0.09, 0.11, 0.16); const pack = kit.live(man, 0.14, 0.17, 0.03); kit.rod(pack, '#e0402f', [0, 0, -0.12], [0, 0, 0.14], 0.05)
    // The child with the ring, who gets the best place.
    const kid = kit.live(g), boy = swimmer(kit, kid, 3, 0.62), ring = kit.live(kid); { const r = kit.ring(ring, '#ffd23a', 0.115, 0.05, 0, 0, 0); r.rotation.x = Math.PI / 2;  kit.ball(ring, '#ffd23a', 0.05, 0, 0.09, 0.14); kit.ball(ring, '#ff7a2a', 0.022, 0, 0.085, 0.19, 0.012); for (const s of [-1, 1]) kit.ball(ring, '#22222a', 0.009, s * 0.025, 0.105, 0.18) } const paddle = [-1, 1].map((s) => limb(kit, boy, '#e8b088', s))
    const bird = kit.gull(g, 0, 0, 0, 0.85)
    const B = [BAR[0] - 0.2, BAR[1] + 0.68] as const, SLOT = hole.p.clone().setY(SEA), RIDE = new T.CatmullRomCurve3([SLOT, V(7.4, 0.12, 8.6), V(5.6, 0.16, 9.7), V(3.2, 0.5, 9.9), V(2.6, 1.5, 9.2), V(3.8, 2.3, 8.6), V(5.2, 1.5, 9.1), V(6.6, 1.7, 8.8), V(8.4, 2.1, 7.6), V(HOME[0] - 0.4, 1.0, HOME[1]), V(HOME[0], sand + 0.03, HOME[1])], false, 'centripetal')
    const q = new T.Quaternion(), e = new T.Euler(), p = V(), a = V(), b = V()
    const WALTZ = '67:1 72:.5 76:.5 79:1 76:1 74:.5 77:.5 81:1 79:1 76:.5 72:.5 74:1 71:.5 74:.5 77:1 76:1 72:1 67:1 72:.5 76:.5 79:1 84:1 81:1 79:.5 77:.5 76:1 74:1 72:2'
    return {
      seconds: END,
      cues: [
        [0.2, () => sound.hiss({ from: 700, to: 300, dur: 1.4, vol: 0.05 })], ...beat(0.25, 0.24, 4, () => sound.note(50, { voice: 'wood', dur: 0.06, vol: 0.06 })), [1.35, () => sound.tune('67:.5 66:.5 65:1', { bpm: 260, voice: 'brass', vol: 0.05 })],
        ...PUFF.flatMap((at, i): Cue[] => [[at - 0.3, () => sound.hiss({ from: 500, to: 900, dur: 0.22, vol: 0.05 })], [at, () => { sound.hiss({ from: 1500, to: 600, dur: 0.3, vol: 0.12 }); sound.glide(180 + i * 60, 260 + i * 80, { dur: 0.3, vol: 0.05, type: 'triangle' }) }]]),
        [OFF + 0.4, () => { sound.hiss({ from: 2200, to: 500, dur: 0.4, vol: 0.12 }); sparks.burst(w(B[0] - 0.1, 0.05, B[1] + 0.75), { n: 16, colors: ['#ffffff', '#bfeaf2'], up: 1.1, speed: 0.8, size: 0.04 }) }],
        [5.0, () => sound.tune(WALTZ, { bpm: 232, voice: 'glass', vol: 0.085 })], ...beat(5.0, 60 / 232 * 3, 8, (i) => { const r = [48, 48, 53, 55, 55, 48, 53, 55][i]; sound.note(r, { voice: 'wood', dur: 0.4, vol: 0.13 }); for (const k of [1, 2]) sound.note(r + 16, { delay: (k * 60) / 232, voice: 'wood', dur: 0.15, vol: 0.05 }) }),
        ...beat(5.4, 0.23, 20, (i) => { const s = trips[(i * 7) % n]; sound.hiss({ from: 1900, to: 700, dur: 0.16, vol: 0.035 }); sparks.burst(w(s.from.x, 0.04, s.from.z), { n: 5, colors: ['#ffffff', '#bfeaf2'], up: 0.7, speed: 0.4, size: 0.03 }) }),
        [DONE + 0.35, () => sound.glide(900, 620, { dur: 0.7, vol: 0.05, type: 'triangle' })], // a long, happy sigh
        [GULL - 0.2, () => { sound.glide(1500, 900, { dur: 0.18, vol: 0.05 }); sound.glide(1500, 850, { dur: 0.25, vol: 0.05, delay: 0.25 }) }], [PECK, () => { sound.note(96, { voice: 'wood', dur: 0.05, vol: 0.25 }); sound.note(100, { voice: 'glass', dur: 0.08, vol: 0.1, delay: 0.02 }) }],
        [PECK + 0.35, () => { sound.hiss({ from: 3200, to: 700, dur: 2.0, vol: 0.2 }); for (let i = 0; i < 11; i++) sound.glide(330 - i * 17 + (i % 2) * 40, 250 - i * 14, { dur: 0.19, vol: 0.075, delay: i * 0.17, type: 'sawtooth' }) }],
        ...beat(PECK + 0.4, 0.12, 15, (i) => { RIDE.getPointAt(Math.min(1, (i * 0.12) / (LAND - PECK - 0.35)), p); sparks.burst(w(p.x, p.y + 0.05, p.z), { n: 6, colors: ['#ffffff', '#dff4f7'], up: 0.5, speed: 0.5, gravity: 2, size: 0.045 }) }),
        [LAND, () => { sound.note(38, { voice: 'wood', dur: 0.3, vol: 0.3 }); sound.hiss({ from: 700, to: 200, dur: 0.25, vol: 0.15 }); sparks.burst(w(HOME[0], sand + 0.05, HOME[1]), { n: 26, colors: ['#fbeecb', '#e6cf98'], up: 1.6, speed: 1, size: 0.035 }) }],
        [LAND + 0.9, () => sound.note(60, { voice: 'brass', dur: 0.2, vol: 0.05 })], [LAND + 1.55, () => { sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 210, voice: 'glass', vol: 0.12 }); for (const m of [48, 55, 64, 72]) sound.note(m, { voice: 'organ', dur: 2, vol: 0.035 }) }],
      ],
      shots: [
        { at: 0, turn: -4, pitch: 30, near: 0.115, target: to(BAR[0] - 0.1, 0.1, BAR[1]) }, { at: 1.5, turn: 2, pitch: 18, near: 0.062, target: to(B[0] + 0.12, 0.26, B[1]) }, { at: OFF, turn: 4, pitch: 20, near: 0.07, target: to(B[0] - 0.1, 0.22, B[1]) }, { at: 5.7, turn: 0, pitch: 36, near: 0.19, target: to(7.6, 0, 6.6) },
        { at: 8, turn: -2, pitch: 54, near: 0.49, target: to(1.2, 0, 7.2) }, { at: DONE + 0.2, turn: 0, pitch: 56, near: 0.49, target: to(0.8, 0, 7.3) }, { at: GULL + 0.1, turn: 3, pitch: 26, near: 0.075, target: to(SLOT.x + 0.1, 0.12, SLOT.z) }, { at: PECK + 0.3, turn: 3, pitch: 26, near: 0.075, target: to(SLOT.x + 0.1, 0.12, SLOT.z) },
        { at: PECK + 1.3, turn: 0, pitch: 46, near: 0.4, target: to(3.2, 0.4, 7.6) }, { at: LAND - 0.3, turn: 0, pitch: 36, near: 0.16, target: to(HOME[0] - 0.2, 0.2, HOME[1]) }, { at: LAND + 1.5, turn: 2, pitch: 30, near: 0.115, target: to(HOME[0], 0.15, HOME[1]) }, { at: LAND + 2.6, turn: 0, pitch: 55, near: 0.49, target: to(1.2, 0, 7.2) }, { at: END, turn: 0, pitch: 55, near: 0.5, target: to(1.2, 0, 7.2) },
      ],
      light: () => ({ night: 0, sky: ['#58b6ee', '#fdf6e2'], sun: '#fff1cf', much: 0.6 }),
      play(t) {
        // Everybody else.
        trips.forEach(({ p: home, turn, go, from, long, bed }, i) => {
          const k = pace(t, go, go + long, 0.3), h = part(t, go - 0.75, go), bob = 0.012 * Math.sin(t * 2.4 + i * 1.7), kind = kinds[i % 4], j = Math.floor(i / 4), blow = pop(part(t, go - 0.5, go - 0.2))
          p.lerpVectors(from, home, k); p.y = SEA + bob; const swing = bed ? (1 - ramp(k, 0.55, 1)) : 1 - ramp(k, 0.5, 1), yaw = lerp(turn, bed ? Math.PI : -Math.PI / 2, swing)
          q.setFromEuler(e.set(0.05 * Math.sin(t * 2 + i), yaw, 0.04 * Math.sin(t * 2.4 + i * 2), 'YXZ'))
          float.put(i, p, q, t < go - 0.5 ? 0 : blow)
          if (bed && t < go) { const u = ramp(h, 0.25, 1); a.set(bed[0], sand - 0.02, bed[1]); b.copy(from); p.lerpVectors(a, b, u); p.y += 0.3 * hop(u, 0, 1); e.set(0, lerp(-Math.PI / 2 + Math.PI, yaw, u), 0.5 * hop(u, 0, 1)); q.setFromEuler(e); kind.put(j, p, q, 1) } else kind.put(j, p, q, bed || t > go - 0.45 ? Math.min(1, pop(part(t, go - 0.45, go - 0.15)) + (bed ? 1 : 0)) : 0)
        })
        float.send(); kinds.forEach((k) => k.send())
        // He looks for a place, left and right, and there is none.
        const air = PUFF.reduce((s, at) => s + 0.25 * ramp(t, at, at + 0.25), 0), blow = PUFF.reduce((s, at) => Math.max(s, hold(t, at - 0.32, at - 0.05, at + 0.02, at + 0.2)), 0), lies = ramp(t, OFF, OFF + 0.4), fly = part(t, PECK + 0.35, LAND), down = t >= LAND
        const go = walk(dad, t, [BAR[0] + 0.75, BAR[1] + 0.66], B, 0, 1.0, () => sand); if (!go) dad.rotation.y = lerp(-1.1, 0.35, ramp(t, 1.0, 1.2)); man.rotation.set(0, 0.7 * Math.sin((t - 1) * 8) * hold(t, 1.0, 1.1, 1.6, 1.75), 0)
        const crouch = hold(t, 1.65, 1.85, OFF - 0.2, OFF); man.rotation.x = 0.28 * crouch; man.position.set(0, 0, 0); man.scale.set(1, 1 - 0.14 * crouch, 1); bag.visible = pack.visible = t < 1.7; hat.position.y = 0.5
        cheeks.forEach((c) => c.scale.setScalar(Math.max(0.01, 1.15 * blow))); arms.forEach((o, s) => o.rotation.set(t < 1.65 ? -0.3 : lerp(-1.25 * crouch, -2.9, lies), 0, t < 1.65 ? 0 : lies * (s ? -0.35 : 0.35) + 0.25 * lies * Math.sin(t * 7 + s * Math.PI) * (t < THERE ? 1 : 0)))
        // His air bed: flat on the sand, in the sea, and off.
        const u = pace(t, OFF + 0.4, THERE, 0.2), slot = ramp(t, OFF, OFF + 0.4); mine.visible = t > 1.65; rib.scale.set(1, Math.max(0.08, air * (1 - 0.85 * ramp(fly, 0.4, 1))), lerp(0.75, 1, air))
        if (fly <= 0) { p.set(B[0] + 0.1, sand + 0.015, B[1] + 0.22); a.set(B[0] - 0.1, SEA, B[1] + 0.75); if (t > OFF + 0.4) p.lerpVectors(a, SLOT, u); else { p.lerp(a, slot); p.y += 0.25 * hop(slot, 0, 1) } if (slot >= 1) p.y = SEA + 0.012 * Math.sin(t * 2.4); mine.position.copy(p); mine.rotation.set(0, lerp(0.15, hole.turn, ramp(u, 0.6, 1)), 0) }
        else { RIDE.getPointAt(fly, p); RIDE.getTangentAt(Math.min(0.999, fly), a); mine.position.copy(p); const still = ramp(fly, 0.93, 1); mine.rotation.set(1 * Math.sin(t * 16) * 0.5 * (1 - still) * ramp(fly, 0, 0.1), lerp(Math.atan2(-a.z, a.x) + Math.PI, Math.PI / 2, still), -Math.asin(a.y) * (1 - still), 'YXZ') }
        // Lying on it: head on the pillow, feet out.
        if (lies > 0) { mine.updateMatrix(); p.set(-0.26, 0.1 * (down ? 0.6 : 1) + 0.03, 0).applyMatrix4(mine.matrix); a.set(0.24, 0.1 * (down ? 0.6 : 1) + 0.0, 0).applyMatrix4(mine.matrix); const from = dad.position.clone(); dad.position.lerpVectors(from, a, lies); dad.position.y += 0.35 * hop(lies, 0, 1); q.copy(mine.quaternion); q.multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(-1, 0, 0), V(0, 1, 0)))); dad.quaternion.slerp(q, lies); man.rotation.set(0, 0, 0); man.scale.setScalar(1)
          if (t > PECK + 0.35) { const wild = 1 - ramp(t, LAND, LAND + 0.3); arms.forEach((o, s) => o.rotation.set(-2.9 + 0.8 * Math.sin(t * 25 + s) * wild, 0, (s ? -1 : 1) * lerp(0.35, 1.9, ramp(t, LAND + 0.9, LAND + 1.5)))) } }
        hat.position.set(0, 0.5 + 0.2 * hold(fly, 0.02, 0.1, 0.9, 1), lerp(-0.01, 0.075, ramp(t, LAND + 1, LAND + 1.4))); hat.rotation.x = -0.42 * hold(t, 1.2, 1.6, OFF, OFF + 0.4) + 1.3 * ramp(t, LAND + 1, LAND + 1.4)
        // The guard has nobody left to guard.
        guard.rotation.y = 0.5 + 0.6 * Math.sin(t * 1.3) * (1 - ramp(t, LAND, LAND + 0.3)); signs.forEach((o, i) => o.rotation.set(lerp(-2.3, -2.8, ramp(t, LAND + 0.3, LAND + 0.6)), 0, (i ? -0.35 : 0.35) + 0.4 * Math.sin(t * 9) * hold(t, LAND + 0.4, LAND + 0.6, LAND + 1.8, LAND + 2.1)))
        // The gull, the hole, and the child who drifts into the place he left.
        const c = part(t, GULL - 1, GULL), f = part(t, PECK + 0.4, PECK + 2.4); bird.visible = t > GULL - 1 && f < 1; mine.updateMatrix(); a.set(SLOT.x + 0.05, SEA + 0.13, SLOT.z).add(b.set(Math.cos(hole.turn) * 0.27, 0, -Math.sin(hole.turn) * 0.27)); bird.position.set(a.x + 3 * (1 - c) ** 1.6 - 3 * f, a.y + 1.6 * (1 - c) ** 1.4 + 2.2 * f, a.z + 0.5 * (1 - c) - 1.2 * f); const nod = hop(t, PECK - 0.18, PECK + 0.1) + 0.5 * hop(t, PECK - 0.7, PECK - 0.45); bird.rotation.set(0, lerp(Math.PI, Math.PI * 0.8, c), f > 0 ? 0 : -1.1 * nod, 'YXZ'); bird.flap(c < 1 || f > 0 ? t * 20 : Math.PI / 2 * 3)
        const k = pace(t, PECK + 0.9, LAND + 2.4, 0.3); kid.position.set(lerp(5.1, SLOT.x, k), SEA + 0.02 + 0.012 * Math.sin(t * 2.6), lerp(6.3, SLOT.z, k)); kid.rotation.y = lerp(-1.3, 0.2, ramp(k, 0.8, 1)); boy.position.y = -0.13; paddle.forEach((o, s) => o.rotation.set(-1.2 + 0.7 * Math.sin(t * 8 + s * 3) * (k > 0 && k < 1 ? 1 : 0), 0, (s ? 1 : -1) * 0.7))
      },
    }
  },
})

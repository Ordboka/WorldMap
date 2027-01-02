import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { defineFinale, type Cue } from '@/engine/party'
import { V, chord, crowd, onLand } from '@/engine/stagecraft'
import { G, PLATTAN } from '../land'
import { ROWS, quiet, tall, townsfolk } from '../revue'
import { cast } from '../stage'

export const title = 'Excuse me, you are standing on it'
/** The square has 12 by 7 big squares of two triangles each, and every one of those is laid with small ones. */
const [X, Z] = PLATTAN, S = 0.138, NX = 12, NZ = 7, K = 4, U = S / K, Y = G + 0.03

export default defineFinale({
  text: 'The black and white triangles on the square that everybody calls Plattan, “the Slab”, became so well known that people put them on ties, blankets and trays. The architect who had drawn them, Jörgen Kjærgaard, was not amused.',
  source: 'https://sv.wikipedia.org/wiki/Sergels_torg',

  // A boy finds out that the triangles of the big square turn over when he steps on them, and that each of them has a note. Soon everybody coming up from the metro dances on them, and nobody is in a hurry any more. At the last jump all the triangles turn over together and are the name. Nearly. In one place somebody is standing, and he has been looking at his phone all the time.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), B = 0.36, KID = 1.1, CROWD = 4.3, DANCE = 5.1, JUMP = DANCE + 14 * B, DONE = JUMP + 1.5, TUG = DONE + 1.35, LOOK = TUG + 0.55, OFF = LOOK + 0.65, CLICK = OFF + 0.45, TRY = CLICK + 1.7, END = 18.2
    quiet(stage, (x, z, n) => (n === '' && Math.hypot(x - X, z - Z) < 0.5) || (n.startsWith('vehicle') && Math.hypot(x - X, z - Z) < 1.35))

    // ---------- small triangles, and what each of them is at the end ----------
    const SPREAD: Record<number, number> = { 6: -0.27, 7: -0.13, 8: 0.1, 9: 0.27 }, name = onLand(stage, ROWS, () => Y, { at: [X, Z + 0.003], wide: NX * S * 0.885 }), ink = name.strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.02); return Array.from({ length: n + 1 }, (_, i) => { const p = s.at(i / n); return { x: (p.x + (SPREAD[s.letter] ?? 0)) * name.size + X, z: -p.y * name.size + Z, letter: s.letter } }) }), foot = ink.filter((d) => d.letter === 8), L0 = Math.min(...foot.map((d) => d.x)), L1 = Math.max(...foot.map((d) => d.x)), LZ = Math.max(...foot.map((d) => d.z)), SPOT = V(lerp(L0, L1, 0.66), Y, LZ - 0.01)
    const half = 0.1 * name.size, tiles = Array.from({ length: NX * K * NZ * K * 2 }, (_, n) => { const k = n >> 1, i = k % (NX * K), j = Math.floor(k / (NX * K)), low = n & 1, x = X + (i + (low ? 2 / 3 : 1 / 3) - (NX * K) / 2) * U, z = Z + (j + (low ? 2 / 3 : 1 / 3) - (NZ * K) / 2) * U, bi = Math.floor(i / K), bj = Math.floor(j / K), fu = (x - X) / S + NX / 2 - bi, fv = (z - Z) / S + NZ / 2 - bj, upper = fu + fv < 1 ? 0 : 1, big = (bj * NX + bi) * 2 + upper; let d = 9; for (const q of ink) d = Math.min(d, Math.hypot(q.x - x, q.z - z)); return { x, z, low, big, was: (bi + bj) % 2 === (upper ? 1 : 0) ? 1 : 0, is: d < half ? 1 : 0, held: d < half * 1.5 && x > L0 + half * 1.4 && x < L1 + half * 1.6 && z > LZ - half * 1.5 && z < LZ + half * 1.5 } })
    const shape = (low: number) => { const a = U * 0.485, c = low ? [[a, -a], [a, a], [-a, a]] : [[-a, -a], [a, -a], [-a, a]], m = low ? U / 6 : -U / 6, s = new T.Shape(c.map(([x, z]) => new T.Vector2(x - m, -(z - m)))); const g = new T.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -0.004, 0); g.deleteAttribute('uv'); return g }, stone = new T.MeshStandardMaterial({ roughness: 0.75 }), sets = [0, 1].map((l) => crowd(root, shape(l), tiles.length / 2, stone)); sets.forEach((s) => (s.mesh.receiveShadow = true))
    kit.box(root, '#b9b4a8', NX * S + 0.05, 0.02, NZ * S + 0.05, X, Y - 0.028, Z)

    // ---------- who dances where: from triangle to triangle, never two on the same one ----------
    const N = 15, spotOf = (big: number, out = V()) => { const k = big >> 1, u = big & 1; return out.set(X + ((k % NX) + (u ? 2 / 3 : 1 / 3) - NX / 2) * S, Y, Z + (Math.floor(k / NX) + (u ? 2 / 3 : 1 / 3) - NZ / 2) * S) }, STEPS = 15, clear = (b: number) => { const p = spotOf(b); return Math.hypot(p.x - SPOT.x, p.z - SPOT.z) > 0.15 }
    const steps: number[][] = Array.from({ length: N }, () => []); for (let s = 0; s < STEPS; s++) { const taken: T.Vector3[] = []; for (let i = 0; i < N; i++) { const last = s ? spotOf(steps[i][s - 1]) : V(X + (i % 5 - 2) * 0.3, Y, Z + (Math.floor(i / 5) - 1) * 0.3); let best = 0, score = 1e9; for (let b = 0; b < NX * NZ * 2; b++) { if (!clear(b)) continue; const p = spotOf(b), d = p.distanceTo(last); if (s && (d < 0.05 || d > 0.3)) continue; const near = taken.reduce((m, q) => Math.min(m, q.distanceTo(p)), 9), cost = (near < 0.13 ? 50 - near * 100 : 0) + d * (s ? 1 : 3) + 0.35 * dice(b + i * 7, s + 3); if (cost < score) { score = cost; best = b } } steps[i].push(best); taken.push(spotOf(best)) } }
    const walkTo = spotOf((2 * NX + 4) * 2), boyAt = [0, 1, 2, 3, 4, 5].map((i) => (2 * NX + 4) * 2 + [0, 1, 2, 3, 4, 5][i]), hits = [KID, KID + 0.62, KID + 1.3, KID + 1.65, KID + 2.0, KID + 2.35]
    const flips: [number, number][][] = Array.from({ length: NX * NZ * 2 }, () => []); boyAt.forEach((b, i) => flips[b].push([hits[i], i])); steps.forEach((list, i) => list.forEach((b, s) => { if (s < STEPS - 1) flips[b].push([DANCE + s * B + 0.02 * (i % 3), i]) })); flips.forEach((f) => f.sort((a, b) => a[0] - b[0]))

    const folk = townsfolk(kit, root, N, 0.37), boy = cast(stage, root, '#f2c23a', { trousers: '#2f6fa8', hair: '#6d4630', hat: '#c8402f' }, 0.34), him = cast(stage, root, '#3c4250', { trousers: '#2a2d36', hair: '#8a5a3a' }, 0.45), tel = kit.live(him.g, 0.01, 0.255, 0.14); kit.box(tel, '#15171d', 0.055, 0.1, 0.01); kit.box(tel, kit.lit('#bfe4ff'), 0.045, 0.084, 0.004, 0, 0.008, -0.006); tel.rotation.x = -0.35; const bag = kit.group(him.g, 0.13, 0.05, 0); kit.box(bag, '#6b4630', 0.035, 0.11, 0.15); him.arms.forEach((a) => a.rotation.set(-1.15, 0, 0))
    // Where they stand when it says what it says: round the edge, and not in front of it.
    const W = (NX * S) / 2 + 0.1, D = (NZ * S) / 2 + 0.1, rim = Array.from({ length: N }, (_, i) => (i < 9 ? V(X + lerp(-W, W, i / 8), Y - 0.02, Z - D) : V(X + (i % 2 ? -W : W), Y - 0.02, Z + lerp(-D * 0.55, D * 0.75, Math.floor((i - 9) / 2) / 2)))), used = new Set<number>(), place = steps.map((l) => { const p = spotOf(l[STEPS - 1]); let b = 0, m = 9; rim.forEach((r, k) => { const d = r.distanceTo(p); if (!used.has(k) && d < m) { m = d; b = k } }); used.add(b); return rim[b] }), door = V(-6.25, Y - 0.02, -7.16)
    const SCALE = [60, 62, 64, 67, 69, 72, 74, 76], ring = (n: number, vol = 0.07) => sound.pluck(n, instruments.zither, { vol }), BASS = [48, 48, 45, 45, 53, 53, 55, 55, 48, 48, 45, 45, 53, 55], TUNE = [72, 76, 74, 72, 69, 72, 67, 64, 65, 69, 72, 74, 76, 79]
    const p = V(), q = new T.Quaternion(), e = new T.Euler(), a = V(), b = V(), size = V(), DARK = new T.Color('#2b2d35'), PALE = new T.Color('#f3f1ea'), paint = new T.Color(), home = V(X - 0.95, Y - 0.02, Z + 0.52), in0 = V(X + 1.02, Y - 0.02, Z + 0.56), away = V(SPOT.x + 0.06, Y - 0.02, Z + D + 0.02)
    const mid: [number, number, number] = [X, Y, Z + 0.02], far = phone ? 0.046 : 0.041
    return {
      seconds: END,
      cues: [
        ...hits.map((t, i): Cue => [t, () => { ring([67, 69, 72, 74, 76, 79][i], 0.12); sound.note(55, { voice: 'wood', dur: 0.05, vol: 0.06 }) }]),
        ...[0, 1, 2, 3, 4].map((i): Cue => [CROWD - 0.55 + i * 0.19, () => sound.note(50 + i, { voice: 'wood', dur: 0.04, vol: 0.05 })]), ...[0, 0.2, 0.38].map((d, i): Cue => [CROWD + 0.3 + d, () => ring([64, 67, 71][i], 0.08)]),
        ...TUNE.map((n, s): Cue => [DANCE + s * B, () => { ring(n, 0.1); ring(n - 12, 0.05); for (let i = 0; i < 4; i++) sound.pluck(SCALE[(s * 3 + i * 2) % 8], instruments.zither, { delay: 0.02 * i + (i % 2) * B * 0.5, vol: 0.022 }); sound.note(BASS[s] - 12, { voice: 'organ', dur: B * 0.9, vol: 0.09 }); sound.note(36, { voice: 'wood', dur: 0.08, vol: 0.14 }); sound.hiss({ from: 5200, to: 3600, dur: 0.05, vol: 0.05, delay: B / 2 }); if (s % 2) sound.hiss({ from: 1800, to: 1300, dur: 0.07, vol: 0.09 }) }]),
        [JUMP, () => { sound.note(31, { voice: 'wood', dur: 0.3, vol: 0.28 }); [60, 64, 67, 72].forEach((n) => ring(n, 0.07)) }], ...Array.from({ length: 22 }, (_, i): Cue => [JUMP + 0.25 + i * 0.045, () => sound.pluck(SCALE[i % 8] + 12 * Math.floor(i / 8), instruments.zither, { vol: 0.045 })]), [DONE + 0.3, () => sound.hiss({ from: 700, to: 400, dur: 0.2, vol: 0.03 })],
        ...[0, 0.2].map((d): Cue => [TUG + d, () => sound.note(79, { voice: 'wood', dur: 0.05, vol: 0.1 })]), [LOOK, () => sound.glide(330, 470, { dur: 0.22, vol: 0.09, type: 'triangle' })], [OFF, () => sound.glide(420, 250, { dur: 0.28, vol: 0.08, type: 'triangle' })],
        ...[0, 1, 2, 3, 4].map((i): Cue => [CLICK + i * 0.07, () => ring([67, 72, 76, 79, 84][i], 0.11)]), chord(sound, CLICK + 0.42, [48, 55, 60, 64, 67, 76], { dur: 1.5, vol: 0.05 }), [CLICK + 0.42, () => { for (let i = 0; i < 20; i++) sound.hiss({ from: 2200 + 900 * dice(i), to: 1500, dur: 0.05, vol: 0.045, delay: i * 0.055 }); sparks.burst(V(SPOT.x, Y + 0.05, SPOT.z), { n: 14, colors: ['#ffffff', '#2b2d35'], up: 0.6, speed: 0.35, size: 0.014 }) }], [TRY, () => ring(72, 0.1)], [TRY + 0.5, () => { ring(76, 0.1); ring(84, 0.06) }],
      ],
      shots: [
        { at: 0, turn: -14, pitch: 33, near: phone ? 0.034 : 0.026, target: [walkTo.x + 0.1, Y + 0.1, walkTo.z + 0.02] }, { at: CROWD - 0.9, turn: -8, pitch: 36, near: phone ? 0.036 : 0.028, target: [walkTo.x + 0.22, Y + 0.08, walkTo.z + 0.06] }, { at: DANCE + 0.4, turn: -5, pitch: 43, near: phone ? 0.046 : 0.038, target: [X, Y + 0.05, Z + 0.02] }, { at: JUMP - 1.2, turn: 4, pitch: 46, near: phone ? 0.047 : 0.039, target: [X, Y + 0.05, Z] },
        { at: JUMP + 0.5, turn: 0, pitch: 63, near: far, target: mid }, { at: TUG - 0.55, turn: 0, pitch: 62, near: far, target: mid }, { at: TUG + 0.1, turn: -6, pitch: 40, near: 0.027, target: [SPOT.x, Y + 0.08, SPOT.z - 0.02] }, { at: CLICK + 0.1, turn: -5, pitch: 43, near: 0.029, target: [SPOT.x, Y + 0.06, SPOT.z] }, { at: CLICK + 1.4, turn: 0, pitch: 62, near: far, target: mid }, { at: END, turn: 0, pitch: 61, near: far * 1.03, target: mid },
      ],
      light: () => ({ night: 0, sky: ['#78a8dc', '#ffe4c8'], sun: '#fff0d6', much: 0.75 }),
      play(t) {
        const taps = [TRY, TRY + 0.5]
        tiles.forEach((o, n) => {
          const f = flips[o.big], r = Math.hypot(o.x - X, o.z - Z); let side = o.was, since = 9
          for (const [at] of f) { if (at > t) break; side ^= 1; since = t - at }
          // The last jump goes through the square as a ring, and everything comes out right. Under somebody's shoes it cannot.
          const turn = o.held ? CLICK + 0.22 * part(o.x, L0, L1) + 0.1 * dice(n) : JUMP + 0.12 + 0.95 * r + 0.12 * dice(n); let flip = since < 0.3 ? part(since, 0, 0.26) : 1, lift = 0
          if (o.held && t > JUMP + 0.12 + 0.95 * r) side = 0
          if (t > turn) { const k = part(t, turn, turn + 0.3), old = side; side = o.is; flip = old === side && !o.held ? (k < 1 ? k : 1) : k }
          if (flip < 1) lift = 0.035 * Math.sin(flip * Math.PI)
          const shown = flip < 0.5 ? (t > turn ? (o.held ? 0 : 1 - side) : 1 - side) : side; paint.copy(shown ? DARK : PALE); q.setFromEuler(e.set(flip < 1 ? (flip - (flip < 0.5 ? 0 : 1)) * Math.PI : 0, 0, 0)); p.set(o.x, Y + lift - 0.004, o.z); const set = sets[o.low]; set.put(n >> 1, p, q, 1); set.mesh.instanceColor!.setXYZ(n >> 1, paint.r, paint.g, paint.b)
        }); sets.forEach((s) => s.send()); void taps

        // The boy: one careful step, another one, and then he knows.
        const at = hits.findLastIndex((h) => h <= t), to = LOOK < t; if (at < 0) { boy.g.position.lerpVectors(V(walkTo.x - 0.42, Y, walkTo.z + 0.12), walkTo, part(t, 0.2, KID)); boy.g.rotation.y = 1.4; boy.g.position.y += 0.012 * Math.abs(Math.sin(t * 9)) }
        else if (t < DANCE) { const i = Math.min(at, 5), nx = Math.min(5, i + 1), wait = hits[nx] - 0.26, k = nx > i ? part(t, wait, hits[nx]) : 0; boy.g.position.lerpVectors(spotOf(boyAt[i], a), spotOf(boyAt[nx], b), k); boy.g.position.y += 0.09 * 4 * k * (1 - k) + 0.1 * hop(t, CROWD - 0.3, CROWD + 0.05) + 0.1 * hop(t, CROWD + 0.2, CROWD + 0.55); boy.g.rotation.y = lerp(1.4, 0.2, hold(t, hits[i] + 0.05, hits[i] + 0.15, hits[i] + 0.3, hits[i] + 0.36) + ramp(t, hits[5] + 0.1, hits[5] + 0.3)) }
        else { const from = spotOf(boyAt[5], a), party = part(t, DANCE, JUMP), k = ramp(t, DONE + 0.2, TUG - 0.1), side = b.set(SPOT.x - 0.17, Y, SPOT.z + 0.02); boy.g.position.lerpVectors(from, V(X - 0.3, Y - 0.02, Z + D), ramp(t, JUMP - 0.3, JUMP + 0.35)).lerp(side, k).lerp(b.set(SPOT.x - 0.22, Y - 0.02, Z + D + 0.02), ramp(t, CLICK - 0.1, CLICK + 0.3)); boy.g.position.y += (party < 1 ? 0.07 * Math.abs(Math.sin(((t - DANCE) / B) * Math.PI)) : 0) + 0.16 * hop(t, JUMP - 0.3, JUMP + 0.35) + (k > 0 && k < 1 ? 0.012 * Math.abs(Math.sin(t * 15)) : 0) + 0.09 * hop(t, CLICK + 0.45, CLICK + 0.8) + 0.09 * hop(t, CLICK + 0.85, CLICK + 1.2); boy.g.rotation.y = t < JUMP ? 0.2 + Math.floor((t - DANCE) / B) * 0.8 : lerp(0, 1.5, k) }
        const tug = hold(t, TUG - 0.1, TUG, TUG + 0.35, TUG + 0.5), yes = hold(t, hits[5], hits[5] + 0.15, JUMP, JUMP + 0.3) + ramp(t, CLICK + 0.35, CLICK + 0.5); boy.arms.forEach((m, i) => m.rotation.set(-0.2 - 2.4 * yes - (i ? 1.5 + 0.35 * Math.sin(t * 30) : 0) * tug, 0, (i ? 1 : -1) * 0.35 * yes)); void to

        // Commuters come up in a hurry. Then the ground says something.
        for (let i = 0; i < N; i++) {
          const first = spotOf(steps[i][0], a), born = CROWD - 1.1 + 0.055 * i; if (t < born) { folk.put(i, door, 0, 0, 0, 0); continue }
          if (t < DANCE) { const k = part(t, born, Math.min(DANCE - 0.12, born + 0.9 + 0.35 * dice(i))); p.lerpVectors(door, first, k); folk.put(i, p, k < 1 ? Math.atan2(first.x - door.x, first.z - door.z) : 0.3, 0, k < 1 ? 0.012 * Math.abs(Math.sin(t * 15 + i)) : 0.03 * hop(t, DANCE - 0.3, DANCE), ramp(t, born, born + 0.1)); continue }
          const s = Math.min(STEPS - 1, Math.floor((t - DANCE) / B)), k = ramp((t - DANCE) / B - s, 0.35, 0.98), next = Math.min(STEPS - 1, s + 1), out = ramp(t, JUMP + 0.02 * (i % 4), JUMP + 0.55 + 0.02 * (i % 4)); p.lerpVectors(spotOf(steps[i][s], a), spotOf(steps[i][next], b), k); let up = s < STEPS - 1 ? 0.075 * 4 * k * (1 - k) : 0; if (t > JUMP) { p.lerp(place[i], out); up = 0.2 * 4 * out * (1 - out) }
          const calm = ramp(t, JUMP, JUMP + 0.5), stare = Math.atan2(SPOT.x - p.x, SPOT.z - p.z), yay = ramp(t, CLICK + 0.3 + 0.015 * i, CLICK + 0.42 + 0.015 * i); up += 0.05 * yay * Math.abs(Math.sin(t * 8 + i)) * (1 - ramp(t, END - 1, END)); folk.put(i, p, lerp(lerp(s % 4 < 2 ? 0.4 : -0.5, 0, calm), stare, hold(t, DONE, DONE + 0.3, CLICK + 0.2, CLICK + 0.5)), t < JUMP ? (s % 2 === i % 2 ? 1 : 0) : t < DONE - 0.3 ? 1 : yay, up, 1, t < JUMP ? 0.12 * Math.sin(((t - DANCE) / B) * Math.PI + i) : 0)
        } folk.send()

        // He walks in during the first steps, stops in the middle of everything, and has a message to answer.
        const arrive = part(t, 2.1, 4.2), leave = ramp(t, OFF, OFF + 0.45), look = ramp(t, LOOK, LOOK + 0.18), down = hold(t, LOOK + 0.28, LOOK + 0.42, OFF + 0.5, OFF + 0.7), toe = hop(t, TRY - 0.2, TRY + 0.1) + hop(t, TRY + 0.3, TRY + 0.6); him.g.position.lerpVectors(in0, SPOT, arrive).lerp(away, leave); him.g.position.y += (arrive > 0 && arrive < 1 ? 0.012 * Math.abs(Math.sin(t * 10)) : 0) + 0.07 * hop(t, OFF, OFF + 0.45) + 0.05 * hop(t, LOOK, LOOK + 0.22) + 0.06 * toe; him.g.rotation.set(0.12 * (1 - look) + 0.3 * down, arrive < 1 ? Math.atan2(SPOT.x - in0.x, SPOT.z - in0.z) : lerp(0.15, Math.PI, ramp(t, OFF + 0.45, OFF + 0.7)) - 1.0 * look * (1 - leave), 0.02 * boing(t, TUG, 24, 3)); tel.visible = t < OFF + 0.6; him.arms.forEach((m, i) => m.rotation.set(t > OFF + 0.6 ? -0.2 - 2.4 * ramp(t, CLICK + 0.5, CLICK + 0.7) : -1.15 + (i ? 0.06 * Math.sin(t * 17) * (1 - look) : 0), 0, 0)); him.g.visible = t > 1.9; size.set(1, 1, 1); void home
      },
    }
  },
})

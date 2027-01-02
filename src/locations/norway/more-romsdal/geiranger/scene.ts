import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2, P3 } from '@/engine/kit'
import { doll, face, ground, limb, rowboat, show, type Dress } from '../parts'
import { FARM, HS, N1, O1, P, R, T1, along, at, blom, brook, eagle as nest, fairway, farms, height, hellesylt, knivs, land, orn, r63, river, shore, skage, skin, slope, stor, summit, tarns } from './land'
import place from './location'
import { board, church, coach, eagle, fall, goat, liner, lineBus, sheep, tourer, track } from './models'
import * as ships from '../../ships'

type Cue = [number, () => void]

export default defineScene(place, {
  // From above Dalsnibba in the south-east, as in every photograph: the village at the inner end, the fjord winding away behind it.
  view: { yaw: 22, pitch: 42, distance: 34, target: [3.6, 0.3, -2.2], portrait: { yaw: 24, pitch: 52, distance: 50, target: [4, 0, -0.6] } },
  outside: {},
  sky: { day: ['#5fa9d6', '#e6f1f2'] },
  build({ kit, root, sound, sparks, secret, act, every }) {
    kit.island(root, { r: R, top: kit.water('#1f6f8f', '#74c4cf'), soil: '#2c6d92', rock: '#69707c' })
    const floor = skin(land.build(kit, root, ground({ fields: 90, trees: 620, snow: 1330, cliff: 1.35 })))
    const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
    const W = (o: T.Object3D, x = 0, y = 0, z = 0) => o.localToWorld(V(x, y, z))
    const splash = (p: T.Vector3 | P3, n = 26) => { sound.hiss({ from: 1700, to: 350, dur: 0.5, vol: 0.16 }); sparks.burst(p, { n, colors: ['#ffffff', '#a9ddec'], up: 1.9, speed: 1 }) }
    /** Turns something that faces +x, as boats, cars and animals do. */
    const head = (o: T.Object3D, dx: number, dz: number) => { if (dx || dz) o.rotation.y = Math.atan2(-dz, dx) }
    const silver = kit.lit('#f2fafd'), pale = kit.lit('#cfeaf4')
    /** Shows that need the fjord to themselves for a moment: the ferry waits. */
    const busy = new Set<string>(), claim = (id: string, t: number) => (t > 0 ? busy.add(id) : busy.delete(id))

    // ---------- the wall with the Sisters, measured from the middle of the fjord ----------
    const bank = (s: number, side: number) => shore(P(s), [N1[0] * side, N1[1] * side])
    const wet = (s: number, d: number, lift = 0.055): P3 => { const [x, z] = P(s, d), h = Math.max(...[[0, 0], [0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.08]].map(([a, b]) => floor(x + a, z + b))); return [x, Math.max(0.02, h + lift), z] }
    const falls = kit.live(root), spring = [-0.95, -0.65, -0.35, -0.05, 0.25, 0.55, 0.85]
    spring.forEach((s, i) => { const d = bank(s, -1), far = 0.95 + 0.4 * dice(i, 5); fall(kit, falls, i % 2 ? pale : silver, Array.from({ length: 11 }, (_, k): P3 => wet(s, -(d - 0.06 + (far * k) / 10))), 0.05 + 0.025 * dice(i, 2), true); const [x, , z] = wet(s, -d + 0.05); kit.ball(falls, silver, 0.15, x, 0.03, z, 0.06) })
    const his = bank(HS, 1)
    // He splits around a rock, and the rock looks like a bottle.
    for (const s of [-1, 1]) fall(kit, falls, silver, [[0, 0.86], [0.02, 0.78], [0.05, 0.7], [0.09, 0.6], [0.19, 0.5], [0.22, 0.34], [0.18, 0.18], [0.11, 0.06], [0.07, -0.05]].map(([a, d]): P3 => wet(HS + s * a, his + d)), 0.055, true)
    const across = Math.atan2(N1[0], N1[1])
    const ladies = spring.map((s, i) => {
      const [x, z] = P(s * 1.12, -0.62), g = kit.live(falls, x, 0.02, z), c = i % 2 ? '#bfe3f0' : '#e8f6fb', curl = ['#e0b04a', '#b5532e', '#6d4630', '#f0d27a', '#2b2024', '#c8702e', '#e0b04a'][i]
      kit.lathe(g, c, [[0, 0], [0.18, 0], [0.12, 0.16], [0.07, 0.3], [0.08, 0.38], [0, 0.42]], 0, 0, 0, 12); kit.ball(g, '#f6d7bd', 0.085, 0, 0.5, 0); kit.ball(g, curl, 0.1, 0, 0.53, -0.03, 0.09); kit.cone(g, curl, 0.12, 0.42, 0, 0.12, -0.08, 8)
      for (const k of [-1, 1]) { kit.ball(g, '#241d2b', 0.012, k * 0.033, 0.51, 0.08); kit.rod(g, c, [k * 0.07, 0.36, 0], [k * 0.13, 0.2, 0.05], 0.025) }
      return g
    })
    const suitor = rowboat(kit, falls, '#8c4a34', 0.9), stand = kit.live(suitor, 0, 0.1, 0), him = doll(kit, stand, '#1f2a44', { hat: '#1b1a22', tall: true, trousers: '#1b1a22' }), gift = kit.live(him, 0.06, 0.3, 0.14); him.scale.setScalar(1.3); stand.rotation.y = Math.PI / 2
    kit.cone(gift, '#4f8f4a', 0.05, 0.16, 0, 0, 0, 6).rotation.x = Math.PI; for (const [x, y, c] of [[0, 0.06, '#e8402f'], [0.05, 0.03, '#ffd24a'], [-0.05, 0.03, '#ff8fb0']] as [number, number, string][]) kit.ball(gift, c, 0.04, x, y, 0.02)
    const bottle = kit.live(falls, P(-0.4, 0.5)[0], 0, P(-0.4, 0.5)[1]); kit.lathe(bottle, '#2f7f4f', [[0, 0], [0.24, 0], [0.25, 0.6], [0.09, 0.84], [0.08, 1.12], [0, 1.12]]); for (const s of [-1, 1]) { kit.box(bottle, '#fff6df', 0.3, 0.3, 0.04, 0, 0.18, s * 0.235); kit.ball(bottle, '#c8372d', 0.07, 0, 0.33, s * 0.25, 0.07, 0.03) } kit.disk(bottle, '#c9a06a', 0.07, 0.1, 0, 1.12)
    const dockA = P(HS, 0.46), dockB = P(HS - 0.2, 0.02)
    act('sisters', falls, {
      seconds: 10.5,
      cues: [[0.3, () => { sound.hiss({ from: 2200, to: 1200, dur: 1, vol: 0.12 }); sound.tune('72:.5 74:.5 76:.5 79:.5 81:.5 84:.5 88', { bpm: 300, voice: 'glass' }) }], [2.8, () => sound.tune('60:.5 64:.5 67:1.5', { bpm: 170, voice: 'brass', vol: 0.07 })], ...ladies.map((_, i): Cue => [3.7 + i * 0.36, () => sound.note(79 - i * 2, { voice: 'wood', vol: 0.16, dur: 0.2 })]), [6.5, () => sound.glide(420, 150, { dur: 0.9, vol: 0.09 })], [8.5, () => { splash(W(bottle)); sound.tune('55:.5 53:.5 50:.5 46:1.5', { bpm: 190, voice: 'brass', vol: 0.08 }) }]],
      play(t) {
        claim('sisters', t)
        ladies.forEach((l, i) => { const k = part(t, 0.3 + i * 0.1, 0.8 + i * 0.1); show(l, pop(k) * (1 - ramp(t, 9.4, 10)), 1.15); l.rotation.y = across - Math.PI * ramp(t, 3.7 + i * 0.36, 4 + i * 0.36) + 0.12 * Math.sin(t * 5 + i) * (t < 3.7 ? 1 : 0) })
        const k = ramp(t, 0.8, 2.6) - ramp(t, 6.8, 8.4)
        suitor.visible = t > 0.6 && t < 10; suitor.scale.setScalar(Math.max(0.01, pop(part(t, 0.6, 0.9)) * (1 - ramp(t, 9.5, 10)))); suitor.position.set(lerp(dockA[0], dockB[0], k), 0.02 * Math.sin(t * 4), lerp(dockA[1], dockB[1], k)); suitor.rotation.y = Math.atan2(N1[1], -N1[0]) + Math.PI * ramp(t, 6.4, 6.9)
        him.rotation.x = 0.45 * hold(t, 2.7, 3, 6, 6.2) + 0.5 * ramp(t, 6.3, 6.7); gift.position.y = 0.3 + 0.12 * hold(t, 2.7, 3, 5.9, 6.2)
        show(bottle, pop(part(t, 8.5, 8.9)) * (1 - ramp(t, 10, 10.4)), 1); bottle.rotation.z = 0.12 * boing(t, 8.5, 9, 2)
      },
      focus: 0.212, look: [O1[0] - 0.15, 0.95, O1[1] - 0.1], walk: [[0, -14, 48], [10, -4, 44]], photo: 5,
    })
    // Spray where the water lands.
    const feet = spring.map((s) => wet(s, -bank(s, -1) + 0.1))
    every((_, dt) => { if (dt && Math.random() < dt * 5) sparks.burst(feet[Math.floor(Math.random() * 7)], { n: 1, colors: ['#ffffff'], up: 0.5, speed: 0.2, gravity: -0.1, size: 0.06, life: 1.3 }) })
    // Other falls along the fjord: the Bridal Veil, and the ones nobody has named after a relative.
    for (const [lat, lon, wide] of [[62.0905, 7.056, 0.045], [62.0945, 7.069, 0.055], [62.119, 7.147, 0.04]] as P3[]) { const p = at(lat, lon), [, k] = along(fairway, ...p), i = Math.min(fairway.length - 2, Math.floor(k)), a = fairway[i], b = fairway[i + 1], q: P2 = [lerp(a[0], b[0], k - i), lerp(a[1], b[1], k - i)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = lat > 62.1 ? [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] : [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], d = shore(q, n); fall(kit, root, pale, Array.from({ length: 10 }, (_, j): P3 => { const e = d - 0.05 + j * 0.11, x = q[0] + n[0] * e, z = q[1] + n[1] * e; return [x, Math.max(0.02, floor(x, z) + 0.05), z] }), wide, true) }

    // ---------- farms on ledges ----------
    /** A spot on a ledge: `out` towards the fjord, `s` along it. */
    const shelf = (l: { at: P2 }, w: P2) => (out: number, s: number): P2 => [l.at[0] + w[0] * out - w[1] * s, l.at[1] + w[1] * out + w[0] * s]
    /** Where a ledge ends, and where the water below it starts. */
    const brink = (spot: (o: number, s: number) => P2, F: number, s = 0) => { let lip = V(0, 0, 0), sea = lip; for (let d = 0.2; d < 3; d += 0.03) { const [x, z] = spot(d, s), h = height(x, z); if (h > F - 0.1) lip = V(x, F, z); if (h > 0) sea = V(x, 0.02, z); else break } return { lip, sea } }
    // Houses on a slope stand on a stone foot that reaches down to the lowest corner.
    const homes: P2[] = [], foot = (p: T.Object3D, x: number, z: number, w: number, d: number, y: number, turn: number) => {
      const c = Math.cos(turn), n = Math.sin(turn), low = Math.min(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => height(x + (a * w * c + b * d * n) / 2, z + (b * d * c - a * w * n) / 2))), deep = Math.min(0.9, Math.max(0.12, y - low + 0.08))
      homes.push([x, z]); kit.box(p, '#8d9290', w + 0.04, deep + 0.03, d + 0.04, x, y - deep, z).rotation.y = turn
    }
    const cabin = (p: T.Object3D, [x, z]: P2, y: number, turn: number, w = 0.42, c = '#8a6a4c') => { foot(p, x, z, w, w + 0.06, y, turn); kit.house(p, c, x, z, { w, d: w + 0.06, h: w * 0.58, roof: '#7ba35a', turn, y: y + 0.02, chimney: w > 0.4 }) }
    const home = (c: string, x: number, z: number, turn: number, w: number, roof?: string, h = 0.28) => { const y = Math.max(height(x, z), Math.min(height(x + 0.1, z + 0.1), height(x - 0.1, z - 0.1))); foot(root, x, z, w, w + 0.07, y, turn); kit.house(root, c, x, z, { w, d: w + 0.07, h, y: y + 0.02, turn, roof }) }

    // ---------- Skageflå ----------
    const ledge = kit.live(root), F = skage.y, way: P2 = [-N1[0], -N1[1]], S = shelf(skage, way), out = V(way[0], 0, way[1]), front = Math.atan2(way[0], way[1])
    cabin(ledge, S(-0.5, -0.08), F, front + 0.1); cabin(ledge, S(-0.58, 0.62), F, front - 0.1, 0.32, '#6f5540')
    const nibbler = goat(kit, ledge, '#f4f1ea', 1.1), brown = goat(kit, ledge, '#9a7a5c', 1.1); { const [a, b] = S(0.06, -0.46), [c, d] = S(-0.3, -0.72); nibbler.position.set(a, F, b); nibbler.rotation.y = 0.6; brown.position.set(c, F, d); brown.rotation.y = 2.2 }
    const { lip, sea } = brink(S, F); sea.addScaledVector(out, 0.1); lip.y += 0.12
    const rungs = kit.live(ledge), rail = lip.clone().sub(sea), side = V(-way[1], 0, way[0]).multiplyScalar(0.12)
    for (const s of [-1, 1]) kit.rod(rungs, '#c99a5c', sea.clone().addScaledVector(side, s).toArray(), lip.clone().addScaledVector(side, s).toArray(), 0.026)
    for (let i = 1; i < 14; i++) { const v = sea.clone().addScaledVector(rail, i / 14); kit.rod(rungs, '#e0b87a', v.clone().add(side).toArray(), v.clone().sub(side).toArray(), 0.02) }
    const post = S(0, 0.66); kit.rod(ledge, '#6b4a35', [post[0], F, post[1]], [post[0], F + 0.35, post[1]], 0.03)
    const kids = ['#e2453a', '#e9b23b'].map((c, i) => { const k = doll(kit, ledge, c, { hair: i ? '#e0b04a' : '#8c5a34' }), r = kit.live(ledge, post[0], F + 0.2, post[1]); k.scale.setScalar(0.72); kit.box(r, '#f0e2bf', 0.022, 0.022, 1, 0, 0, 0.5); return { k, r } })
    const playing = (t: number, joy: number) => kids.forEach(({ k, r }, i) => { const a = t * 1.1 + i * Math.PI, l = 0.21; k.position.set(post[0] + Math.cos(a) * l, F + (0.03 + joy * 0.1) * Math.abs(Math.sin(t * 7 + i)), post[1] + Math.sin(a) * l); k.rotation.y = joy > 0.3 ? front : -a; face(r, Math.cos(a), Math.sin(a)); r.scale.z = l })
    const farmer = doll(kit, ledge, '#4f7a52', { hat: '#8a6a3c', hair: '#8c5a34' }), taxman = doll(kit, ledge, '#23212c', { hat: '#17161d', tall: true, trousers: '#17161d', hair: '#8b8794' }), bill = kit.live(ledge), taxboat = rowboat(kit, ledge, '#5a5f6e', 0.85)
    const arms = [-1, 1].map((s) => limb(kit, taxman, '#23212c', s)); kit.box(bill, '#fffaf0', 0.24, 0.32, 0.015, 0, -0.16, 0); for (let i = 0; i < 3; i++) kit.box(bill, '#8b8794', 0.16, 0.018, 0.02, 0, -0.1 - i * 0.06, 0); kit.ball(bill, '#c8372d', 0.03, 0.05, -0.27, 0.01, 0.03, 0.012)
    secret('ladder', ledge, {
      seconds: 9.5,
      cues: [...[0.3, 0.9].map((s): Cue => [s, () => sound.hiss({ from: 700, to: 400, dur: 0.3, vol: 0.1 })]), ...[1.9, 2.2, 2.5, 2.8, 3.1, 3.4].map((s, i): Cue => [s, () => sound.note(48 + i * 2, { voice: 'wood', vol: 0.14, dur: 0.15 })]), [3.9, () => sound.tune('76:.5 72:.5', { bpm: 240, voice: 'glass' })], [4.4, () => sound.glide(180, 520, { dur: 1.6, vol: 0.09, type: 'triangle' })], [5.6, () => sound.glide(900, 200, { dur: 0.5, vol: 0.1 })], [6.05, () => splash(sea.clone().addScaledVector(out, 0.35), 40)], [6.6, () => sound.tune('67:.5 67:.5 72:.5 76:1', { bpm: 230, voice: 'wood', vol: 0.14 })], ...[7.4, 7.7, 8].map((s): Cue => [s, () => sound.note(58, { voice: 'wood', vol: 0.12, dur: 0.1 })])],
      play(t) {
        claim('ladder', t)
        const gone = 1 - ramp(t, 8.9, 9.4), pull = ramp(t, 4.4, 5.8), drop = part(t, 5.6, 6.05), k = 0.62 * part(t, 1.8, 3.7), back = Math.atan2(-out.x, -out.z)
        rungs.position.copy(rail).multiplyScalar(pull * gone)
        const from = sea.clone().addScaledVector(out, 0.75).addScaledVector(side, -9), moor = sea.clone().addScaledVector(out, 0.3).addScaledVector(side, -2.6)
        taxboat.visible = t > 0 && gone > 0.02; taxboat.position.lerpVectors(from, moor, ramp(t, 0, 1.5)).setY(0); head(taxboat, side.x, side.z); taxboat.scale.setScalar(Math.max(0.01, gone))
        const on = sea.clone().addScaledVector(rail, k + pull * 0.35).addScaledVector(out, 0.13), wetspot = sea.clone().addScaledVector(out, 0.42).setY(-0.22 + 0.04 * Math.sin(t * 5))
        show(taxman, t > 0 ? gone : 0, 1.25)
        if (t < 1.65) taxman.position.copy(taxboat.position).setY(0.1); else if (drop <= 0) taxman.position.copy(on); else taxman.position.lerpVectors(on, wetspot, drop ** 1.6)
        taxman.rotation.y = drop > 0 ? back + Math.PI : back; taxman.rotation.z = drop > 0 && drop < 1 ? 0.6 * Math.sin(t * 20) : 0
        arms.forEach((a, i) => (a.rotation.x = t > 1.65 && drop < 1 ? -2.4 + 0.5 * Math.sin(t * 10 + i * Math.PI) : t > 6.1 ? -2.7 + 0.4 * Math.sin(t * 13) : 0))
        show(farmer, hold(t, 3.6, 4, 8.8, 9.2), 1.25); farmer.position.copy(lip).addScaledVector(side, 2.2).addScaledVector(out, -0.16).setY(F); farmer.rotation.y = front; farmer.rotation.x = 0.25 * hold(t, 3.8, 4, 4.3, 4.5) - 0.25 * hold(t, 4.4, 4.7, 5.6, 5.9) * Math.abs(Math.sin(t * 7))
        // The demand for money flutters up instead, and the goat eats it.
        const fly = ramp(t, 5.7, 7); bill.visible = t > 5.6 && t < 8.2; bill.position.lerpVectors(sea.clone().addScaledVector(rail, 0.9), W(nibbler, 0.2, 0.42, 0), fly); bill.position.y += 0.7 * hop(fly, 0, 1); bill.rotation.set(0, front, 0.5 * Math.sin(t * 5) * (1 - fly)); bill.scale.setScalar(1.1 * (1 - 0.33 * (part(t, 7.4, 7.45) + part(t, 7.7, 7.75) + part(t, 8, 8.05))) + 0.01)
        nibbler.head.rotation.z = t > 7.2 && t < 8.3 ? 0.35 * Math.sin(t * 22) : 0
        if (t > 0) playing(t, hold(t, 5.8, 6.2, 8.6, 9))
      },
      idle: (t) => playing(t, 0),
      focus: 0.205, look: [(lip.x + sea.x) / 2, 1.35, (lip.z + sea.z) / 2], walk: [[0, 180, 41], [10, 164, 41]], photo: 5.3,
    })

    // ---------- Knivsflå: hay on a wire ----------
    const farm = kit.live(root), K = knivs.y, kway: P2 = N1, Q = shelf(knivs, kway), kout = V(kway[0], 0, kway[1])
    cabin(farm, Q(-0.36, 0.36), K, across + 0.1); cabin(farm, Q(-0.4, -0.32), K, across - 0.1, 0.34, '#6f5540')
    kit.box(farm, '#d9c15a', 0.5, 0.012, 0.34, Q(0.06, -0.36)[0], K - 0.002, Q(0.06, -0.36)[1]).rotation.y = across
    // Hay dries on fences of wire, called hesjer.
    for (const o of [0, 0.22]) { const [a, b] = Q(o, -0.36), h = kit.group(farm, a, K, b); h.rotation.y = across; for (const x of [-0.22, 0, 0.22]) kit.rod(h, '#7a5a42', [x, 0, 0], [x, 0.25, 0], 0.012); kit.box(h, '#c9b04e', 0.46, 0.17, 0.05, 0, 0.06, 0) }
    const edge = brink(Q, K), pier = edge.sea.clone().addScaledVector(kout, 0.12), jetty = kit.group(farm, pier.x, 0.04, pier.z); jetty.rotation.y = across; kit.box(jetty, '#8a6a4c', 1, 0.05, 0.2); for (const x of [-0.42, 0, 0.42]) kit.rod(jetty, '#5f4632', [x, -0.3, 0.05], [x, 0.03, 0.05], 0.025)
    const wires = [-3, -2, -1, 0, 1, 2, 3].map((i) => { const a = brink((o, d) => Q(o, d - i * 0.13), K).lip.setY(K + 0.3), b = W(jetty, i * 0.13, 0.24, -0.02); kit.rod(farm, '#4a4a52', a.toArray(), b.toArray(), 0.008); kit.rod(farm, '#7a5a42', [a.x, K - 0.1, a.z], a.toArray(), 0.014); return { a, b } })
    const bales = wires.map((_, i) => { const g = kit.live(farm); kit.ball(g, ['#d9c15a', '#c9b04e', '#e3cf74'][i % 3], 0.12, 0, -0.13, 0, 0.1, 0.1); kit.rod(g, '#4a4a52', [0, 0.01, 0], [0, -0.06, 0], 0.012); return g })
    const hen = kit.live(bales[6]); kit.ball(hen, '#f7f4ea', 0.075, 0, 0.02, 0, 0.065, 0.06); kit.ball(hen, '#f7f4ea', 0.042, 0.06, 0.1, 0); kit.cone(hen, '#f0a63a', 0.015, 0.04, 0.1, 0.095, 0, 5).rotation.z = -Math.PI / 2; kit.ball(hen, '#d8372d', 0.02, 0.055, 0.145, 0); kit.cone(hen, '#f7f4ea', 0.04, 0.1, -0.06, 0.03, 0, 5).rotation.z = 0.8
    const barge = kit.live(farm), load = kit.live(barge, -0.05, 0.08, 0), boatman = doll(kit, barge, '#4a6b8a', { hat: '#8a6a3c' }); rowboat(kit, barge, '#7a5236', 1); kit.ball(load, '#d9c15a', 0.24, 0, 0.05, 0, 0.18, 0.15); boatman.position.set(0.33, 0.1, 0); boatman.scale.setScalar(1.15); const wave = [-1, 1].map((s) => limb(kit, boatman, '#4a6b8a', s))
    const sender = doll(kit, farm, '#b8433a', { skirt: '#5a4a6a', scarf: '#f0e2bf' }); sender.position.set(Q(0.2, 0.12)[0], K, Q(0.2, 0.12)[1]); sender.scale.setScalar(1.15); sender.rotation.y = across
    const berth = pier.clone().addScaledVector(kout, 0.32).setY(0), up = V(T1[0], 0, T1[1]), ride = (t: number, i: number) => part(t, 0.9 + i * 0.75, 1.75 + i * 0.75)
    secret('hay', farm, {
      seconds: 10.4,
      cues: [...bales.map((_, i): Cue => [0.9 + i * 0.75, () => sound.glide(320 + i * 45, 900 + i * 60, { dur: 0.8, vol: 0.07, type: 'triangle' })]), ...bales.map((_, i): Cue => [1.75 + i * 0.75, () => { sound.note(40, { voice: 'wood', vol: 0.2, dur: 0.15 }); sparks.burst(berth.clone().setY(0.3), { n: 9, colors: ['#e3cf74', '#c9b04e'], up: 1, speed: 0.5, size: 0.035 }) }]), [5.6, () => { for (const d of [0, 0.18, 0.36]) sound.glide(700, 1300, { dur: 0.12, vol: 0.09, delay: d, type: 'triangle' }) }], [7.2, () => sound.tune('67:.5 71:.5 74:1', { bpm: 220, voice: 'wood', vol: 0.13 })]],
      play(t) {
        claim('hay', t)
        const gone = ramp(t, 8, 9.7), here = t > 0 ? pop(part(t, 0.1, 0.6)) * (1 - ramp(t, 9.5, 9.9)) : 0, full = bales.reduce((n, _, i) => n + ride(t, i), 0) / 7
        bales.forEach((b, i) => {
          const k = t > 10 ? 0 : ride(t, i), { a, b: end } = wires[i]
          b.visible = t < 0.05 || t > 10 || k < 1 || (i === 6 && t < 9.7); b.position.lerpVectors(a, end, k ** 1.5); b.rotation.set(0, 0, k > 0 && k < 1 ? 0.35 * Math.sin(t * 16) : 0)
          b.scale.setScalar(t > 10 ? 0.01 + 0.99 * ramp(t, 10, 10.35) : 1); if (i === 6 && k >= 1) { b.position.copy(W(barge, -0.05, 0.42, 0)); b.rotation.set(0, barge.rotation.y, 0) }
        })
        hen.position.y = 0.05 + 0.1 * hop(t, 6.3, 6.6); hen.rotation.y = 0.4 * Math.sin(t * 9) * hold(t, 5.4, 5.6, 9, 9.6)
        show(barge, here); barge.position.copy(berth).addScaledVector(up, gone * 1.7).setY(-0.03 * full + 0.012 * Math.sin(t * 4)); head(barge, up.x, up.z)
        show(load, full, 1.1); wave.forEach((a, i) => (a.rotation.x = t > 0.6 && t < 8 ? -2.5 + 0.4 * Math.sin(t * 8 + i) : -1 + 0.5 * Math.sin(t * 9)))
        sender.rotation.x = 0.25 * Math.max(0, Math.sin((t - 0.7) * 8.4)) * hold(t, 0.6, 0.8, 5.6, 5.8)
      },
      focus: 0.181, look: [(edge.lip.x + pier.x) / 2 + 0.15, 1.3, (edge.lip.z + pier.z) / 2], walk: [[0, -14, 41], [10, -4, 38]], photo: 5.8,
    })
    // Blomberg, higher up and further out.
    { const [x, z] = blom.at; cabin(root, [x - 0.32, z + 0.1], blom.y, 0.5, 0.4); cabin(root, [x + 0.34, z + 0.06], blom.y, 0.2, 0.3, '#6f5540') }

    // ---------- roads ----------
    const { hill, bends, EL, eu } = slope, asphalt = '#5a5d66', main = track(kit, root, asphalt, r63, 0.2, floor, { side: '#8d9290' }), winding = track(kit, root, asphalt, orn, 0.14, floor, { side: '#8d9290' })
    { const [x, z] = hill(EL + 1.3, -0.75), g = kit.group(root, x, height(x, z), z); face(g, ...([hill(EL + 0.75, -0.5)].map(([a, b]): P2 => [a - x, b - z])[0])); kit.box(g, '#8d9290', 0.5, 0.42, 0.35, 0, -0.1, -0.12); kit.box(g, '#23212c', 0.22, 0.2, 0.02, 0, 0, 0.06) }
    /** Puts something that faces +x on a road. */
    const drive = (o: T.Object3D, c: typeof main, k: number, turn = 0) => { const q = Math.min(1, Math.max(0, k)), v = c.getPointAt(q), d = c.getTangentAt(q), s = 0.14 / c.getLength(), a = c.at(q - s), b = c.at(q + s); o.position.set(v.x, Math.max((a + b) / 2, c.at(q)), v.z); o.rotation.order = 'YZX'; head(o, d.x, d.z); o.rotation.y += turn; o.rotation.z = Math.atan2(b - a, 0.28) * Math.cos(turn) }
    // The river comes down Flydalen, past the hotel and into the fjord. The one from Storseterfossen runs under the road.
    const stream = kit.water('#3f9db0', '#dff4f5'); track(kit, root, stream, river, 0.17, floor, { over: 0.012, thin: 0.25 }); track(kit, root, stream, brook, 0.12, floor, { over: 0.008 })
    { const v = main.getPointAt(0.005), d = main.getTangentAt(0.005), g = kit.group(root, v.x, main.at(0.005) - 0.02, v.z); face(g, d.x, d.z); for (const s of [-1, 1]) kit.box(g, '#8d9290', 0.035, 0.1, 0.36, s * 0.115, 0, 0.02) }

    // ---------- the village ----------
    const VG = (x: number, z: number) => height(x, z) - 0.02
    { const g = church(kit, root); g.position.set(12.3, VG(12.3, -0.02), -0.02); g.rotation.y = 0.1; g.scale.setScalar(0.8) }
    kit.block(root, '#f2e6cf', 1.25, 0.6, 0.42, 11.15, 1.12, { y: VG(11.15, 1.12) - 0.02, roof: '#8a5648', floors: 4, turn: 0.1 })
    for (const [c, roof, x, z, t] of [['#e6c36a', '#8a5648', 12.98, 0.5, -0.2], ['#f4efe2', '#4c4f57', 13.08, 1.2, -0.1], ['#b8433a', '#5a4a4a', 12.95, 1.9, -0.2], ['#c9d3c4', '#5f676d', 12.82, 2.62, -0.3]] as [string, string, number, number, number][]) home(c, x, z, t, 0.32, roof)
    // Vesterås and the farms up the valley, with hay on fences.
    for (const [c, lat, lon, t] of [['#f4efe2', 62.1085, 7.168, 0.4], ['#b8433a', 62.1072, 7.174, 0.2]] as [string, number, number, number][]) { const [x, z] = at(lat, lon); if (land.level(x, z, 0.25, 0.5)) home(c, x, z, t, 0.36) }
    // Tents and caravans at the mouth of the river, where the camp site has the best view in the village.
    for (const [x, z, c, t] of [[10.26, 0.86, '#e8873a', 0.3], [10.24, 1.2, '#4f8fc0', -0.2], [10.26, 1.54, '#d8433a', 0.2]] as [number, number, string, number][]) { const g = kit.group(root, x, VG(x, z), z); g.rotation.y = t; kit.cut(g, c, [[-0.13, 0], [0.13, 0], [0, 0.2]], 0.28) }
    for (const [x, z] of [[12, -0.32], [12.7, 1.55], [11.9, 1.55], [10.56, -0.3]]) kit.lamp(root, x, z, VG(x, z), 0.42)
    kit.flag(root, 12.72, VG(12.72, 0.02), 0.02, { h: 0.95 })
    const C: P2 = fairway[fairway.length - 1], rim = (deg: number, r: number): P2 => [C[0] + r * Math.cos((deg * Math.PI) / 180), C[1] + r * Math.sin((deg * Math.PI) / 180)]
    kit.path(root, '#b7ac98', [-32, -12, 8, 24].map((d) => rim(d, 1.12)), 0.2, { y: 0.215 })

    // ---------- the big guest, and the pier with elbows ----------
    const port = kit.live(root), ship = liner(kit, port), dirX = 0.79, dirZ = 0.61; ship.position.set(8.8, 0, -2.2); head(ship, dirX, dirZ)
    const A = rim(14, 1.03), gate: P2 = [8.8 + dirX * 0.45 - dirZ * 0.27, -2.2 + dirZ * 0.45 + dirX * 0.27], reach = Math.hypot(gate[0] - A[0], gate[1] - A[1]), SEG = reach / 4, straight = Math.atan2(-(gate[1] - A[1]), gate[0] - A[0])
    const arm: T.Group[] = []; for (let i = 0; i < 4; i++) { const g = kit.live(i ? arm[i - 1] : port, i ? SEG : A[0], i ? 0 : 0.03, i ? 0 : A[1]); kit.box(g, '#d9dee0', SEG, 0.045, 0.11, SEG / 2, 0, 0); for (const s of [-1, 1]) kit.box(g, '#e8873a', SEG * 0.96, 0.05, 0.012, SEG / 2, 0.045, s * 0.05); kit.ball(g, '#4c5a68', 0.07, SEG, 0, 0, 0.05); arm.push(g) }
    const crowd = Array.from({ length: 26 }, (_, i) => { const g = kit.live(port), c = ['#e2453a', '#2f7fc0', '#e9b23b', '#5b9a63', '#8a5fae', '#f4efe2', '#e8873a'][i % 7]; kit.cone(g, c, 0.055, 0.15, 0, 0, 0, 7); kit.ball(g, ['#f0c09a', '#c98f64', '#8a5a3c'][i % 3], 0.038, 0, 0.165, 0); return g })
    const locals = ['#4f7a52', '#5a4a6a'].map((c, i) => { const g = doll(kit, port, c, { skirt: i ? c : undefined, hair: i ? '#e0b04a' : '#8b8794' }), [x, z] = [11.04 - i * 0.19, -0.26 - i * 0.02]; g.position.set(x, VG(x, z), z); g.scale.setScalar(0.85); g.rotation.y = -2.3; return g })
    const small = board(kit, port, '200', 0.3, 1.05, { ink: '#2f7f4f' }), big = board(kit, port, '6 000', 0.36, 1.6, { ink: '#b8332a' }); small.position.set(10.95, 1.0, -0.2); big.position.set(8.8, 1.5, -2.2)
    const tender = kit.live(port); kit.boat(tender, 0, 0, { color: '#5fbf8a', len: 0.62, cabin: '#ffffff' }); const bolt = kit.live(tender, 0, 0.42, 0); for (const s of [-1, 1]) kit.cut(bolt, '#ffd24a', [[0.03, 0.16], [-0.06, -0.01], [0, -0.01], [-0.03, -0.15], [0.07, 0.03], [0.01, 0.03]], 0.02, 0, 0, s * 0.011)
    const plank = new T.CatmullRomCurve3([V(gate[0], 0.1, gate[1]), V(lerp(gate[0], A[0], 0.5), 0.1, lerp(gate[1], A[1], 0.5)), V(A[0], 0.14, A[1]), V(11, 0.23, -0.87), V(11.25, 0.24, -0.9), V(11.68, 0.21, -1)])
    const quiet = P2curve([[7.2, -2.55], [7.9, -1.95], [8.6, -1.25], [9.1, -0.85], [9.55, -0.75]])
    act('village', port, {
      seconds: 11,
      cues: [[0.2, () => sound.note(41, { voice: 'brass', dur: 1.1, vol: 0.12 })], [0.5, () => sound.note(34, { voice: 'brass', dur: 1, vol: 0.1 })], ...[1.2, 1.7, 2.2, 2.7].map((s, i): Cue => [s, () => sound.note(50 + i * 3, { voice: 'wood', vol: 0.16, dur: 0.2 })]), ...Array.from({ length: 13 }, (_, i): Cue => [3.3 + i * 0.34, () => sound.note(64 + ((i * 5) % 12), { voice: 'wood', vol: 0.07, dur: 0.1 })]), [8, () => sound.tune('76:.5 79:.5 83:1', { bpm: 260, voice: 'glass', vol: 0.08 })]],
      play(t, dt) {
        claim('village', t)
        const fold = 1 - ramp(t, 0.9, 3) + ramp(t, 9.6, 10.9)
        arm.forEach((g, i) => (g.rotation.y = i ? (i % 2 ? 1 : -1) * 3 * fold : straight - 1.15 * fold))
        crowd.forEach((g, i) => { const k = part(t, 3 + i * 0.19, 5.6 + i * 0.19); g.visible = k > 0 && t < 10.4; const v = plank.getPointAt(k), o = (i % 2 ? 0.03 : -0.03) * (1 - k ** 4), r = 0.4 * Math.sqrt((i + 0.5) / 26); g.position.set(v.x + o + k ** 4 * r * Math.cos(i * 2.4), v.y + 0.03 * Math.abs(Math.sin(t * 9 + i)), v.z + o + k ** 4 * r * Math.sin(i * 2.4)); g.scale.setScalar(Math.max(0.01, Math.min(1, k * 12) * (1 - ramp(t, 9.8, 10.3)))) })
        locals.forEach((l, i) => { l.rotation.z = 0.1 * Math.sin(t * 6 + i) * hold(t, 3.5, 4, 9, 9.5); l.position.y = 0.2 + 0.07 * hop(t, 3.6 + i * 0.2, 3.95 + i * 0.2) })
        show(small, pop(part(t, 0.5, 0.9)) * (1 - ramp(t, 9.4, 9.9))); show(big, pop(part(t, 3.2, 3.6)) * (1 - ramp(t, 9.4, 9.9)) * (1 + 0.08 * Math.sin(t * 9) * hold(t, 3.4, 3.6, 7, 7.4))); small.rotation.y = big.rotation.y = 0.65
        // The big one still smokes. The small one already runs on batteries.
        if (dt && t > 0 && t < 7.5 && Math.random() < dt * 9) sparks.burst(W(ship, -0.55, 1.05, 0), { n: 1, colors: ['#8b8794', '#6a6872'], up: 0.6, speed: 0.12, gravity: -0.15, size: 0.09, life: 1.8 })
        const k = ramp(t, 6.6, 9.4); tender.visible = t > 6.6 && t < 10.4; quiet.getPointAt(k, tender.position); { const d = quiet.getTangentAt(k); head(tender, d.x, d.z) } tender.scale.setScalar(Math.max(0.01, pop(part(t, 6.6, 7)) * (1 - ramp(t, 9.9, 10.4)))); bolt.rotation.y = t * 2.5
      },
      focus: 0.205, look: [9.9, 0.95, -1.4], walk: [[0, -4, 40], [10, 10, 36]], photo: 6.6,
    })

    // ---------- chocolate in a boathouse ----------
    const hut = kit.live(root), [hx, hz] = rim(66, 1.5); hut.position.set(hx, VG(hx, hz) - 0.02, hz); hut.rotation.y = 1.15
    kit.house(hut, '#b8433a', 0, 0, { w: 0.52, d: 0.58, h: 0.32, roof: '#4c4f57', door: false, chimney: false }); kit.box(hut, '#3a2420', 0.3, 0.3, 0.02, 0, 0, 0.29); const doors = [-1, 1].map((s) => { const d = kit.live(hut, s * 0.15, 0, 0.305); kit.box(d, '#f4efe2', 0.15, 0.3, 0.02, -s * 0.075, 0, 0); kit.box(d, '#b8433a', 0.11, 0.24, 0.025, -s * 0.075, 0.03, 0); return d })
    { const s = kit.group(hut, 0, 0.42, 0.3); kit.box(s, '#5a3222', 0.24, 0.1, 0.03); for (const x of [-0.075, 0, 0.075]) kit.box(s, '#7a4a35', 0.06, 0.07, 0.04, x, 0.015, 0) }
    const maker = doll(kit, hut, '#ffffff', { hat: '#ffffff', tall: true, trousers: '#4a4a52', hair: '#e0b04a' }), taster = doll(kit, hut, '#e9b23b', { skirt: '#2f7fc0', hair: '#b5532e' }), tray = kit.live(hut); maker.scale.setScalar(1.1); taster.scale.setScalar(1.1)
    kit.box(tray, '#d9dee0', 0.26, 0.015, 0.14); const pieces = [['#c98a4a', -0.07], ['#4a2a1e', 0.07]].map(([c, x], i) => { const g = kit.live(tray, x as number, 0.015, 0); kit.box(g, '#4a2a1e', 0.085, 0.05, 0.085); kit.box(g, i ? '#5f8fd0' : (c as string), 0.05, 0.015, 0.05, 0, 0.05, 0); return g })
    const heart = kit.live(hut); for (const s of [-1, 1]) kit.ball(heart, '#e2453a', 0.06, s * 0.045, 0.05, 0); { const c = kit.cone(heart, '#e2453a', 0.098, 0.14, 0, -0.1, 0, 12); c.rotation.x = Math.PI; c.position.y = 0.035; c.scale.z = 0.6 }
    const thief = kit.gull(hut, 0.04, 0, 1.08, 1.05), green = kit.live(thief); kit.ball(green, '#7fae5f', 0.05, 0.14, 0.035, 0); const stench = kit.live(thief, 0.14, 0.12, 0); for (let i = 0; i < 3; i++) kit.tube(stench, '#6f9fd8', [[(i - 1) * 0.06, 0, 0], [(i - 1) * 0.06 + 0.02, 0.05, 0], [(i - 1) * 0.06 - 0.02, 0.1, 0], [(i - 1) * 0.06, 0.15, 0]], 0.008)
    secret('choc', hut, {
      seconds: 9.4,
      cues: [[0.2, () => sound.tune('72:.5 76:.5', { bpm: 260, voice: 'wood', vol: 0.12 })], [1.9, () => sound.tune('76:.5 79:.5 84:1', { bpm: 230, voice: 'glass' })], [3.9, () => sound.glide(700, 1100, { dur: 0.25, vol: 0.09 })], [4.6, () => sound.note(50, { voice: 'wood', vol: 0.18, dur: 0.1 })], [5.4, () => sound.glide(900, 180, { dur: 0.9, vol: 0.1, type: 'triangle' })], [6.6, () => { sound.glide(1200, 700, { dur: 0.2, vol: 0.08 }); sound.glide(1200, 600, { dur: 0.25, vol: 0.08, delay: 0.25 }) }], [7.4, () => sound.tune('60:.4 64:.4 67:.4 72:.8', { bpm: 260, voice: 'wood', vol: 0.12 })]],
      play(t) {
        const open = hold(t, 0.1, 0.6, 8.7, 9.2), here = hold(t, 0.4, 0.8, 8.4, 8.8), love = hold(t, 1.9, 2.2, 3.4, 3.7), ate = t > 4.6 && t < 9
        doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * 2 * open)); show(maker, here, 1.1); maker.position.set(-0.08, 0, lerp(0.2, 0.5, ramp(t, 0.5, 1))); maker.rotation.y = 0.5; show(taster, here, 1.1); taster.position.set(0.34, 0, 0.8); taster.rotation.y = -Math.PI / 2 + 0.7 * ramp(t, 4.6, 5) * (1 - ramp(t, 8.2, 8.5)); taster.position.y = 0.05 * Math.abs(Math.sin(t * 9)) * love + 0.05 * Math.abs(Math.sin(t * 13)) * hold(t, 6.8, 7, 8, 8.3)
        show(tray, here); tray.position.set(0.02, 0.3, 0.74); pieces[0].visible = t < 1.8 || t > 9; pieces[1].visible = !ate; show(heart, pop(part(t, 1.9, 2.3)) * (1 - ramp(t, 3.4, 3.8))); heart.position.set(0.34, 0.72 + 0.1 * love, 0.8)
        // The gull takes the blue one, and wishes it had not.
        const dive = ramp(t, 3.7, 4.6), off = ramp(t, 4.7, 5.2), home = ramp(t, 8.2, 9.2), sick = hold(t, 5.3, 5.8, 8, 8.5)
        thief.position.set(lerp(lerp(lerp(0.04, 0.08, dive), 0.02, off), 0.04, home), 0.07 + 0.32 * dive * (1 - off) + 0.3 * hop(t, 4.6, 5.2) + 0.25 * hop(t, 8.2, 9.2), lerp(lerp(lerp(1.08, 0.9, dive), 1, off), 1.08, home)); thief.rotation.set(0, Math.PI / 2 - 3.3 * off * (1 - home), 0.25 * Math.sin(t * 16) * sick)
        thief.flap(hold(t, 3.6, 3.7, 5.1, 5.2) + hold(t, 8.2, 8.3, 9.1, 9.2) > 0.1 ? t * 26 : -1); green.visible = stench.visible = sick > 0.1; stench.scale.y = 1 + 0.25 * Math.sin(t * 9); stench.position.y = 0.1 + 0.03 * Math.sin(t * 4)
      },
      focus: 0.121, look: [0.1, 0.45, 0.6], walk: [[0, 50, 50], [9, 62, 46]], photo: 6.3,
    })

    // ---------- 1869: hold very still ----------
    const studio = kit.live(root, 9.2, VG(9.2, 0.45) + 0.02, 0.45); studio.rotation.y = 0.35; studio.scale.setScalar(0.82)
    kit.box(studio, '#8a6a4c', 1.15, 0.03, 0.3, 0, 0, -0.14)
    const best: [string, Dress][] = [['#3a3f4a', { hat: '#23212c', hair: '#8b8794' }], ['#7a3f4a', { skirt: '#3a2f3a', scarf: '#f0e2bf' }], ['#4a6b5a', { hair: '#c9803a' }], ['#4f5f8a', { skirt: '#4f5f8a', hair: '#e0b04a' }]]
    const pose = (p: T.Object3D, sepia = false) => best.map(([c, d], i) => { const g = doll(kit, p, sepia ? ['#6b5138', '#7d6244', '#8a6f50', '#75593c'][i] : c, sepia ? { ...d, hair: '#5a4430', hat: d.hat && '#4a3828', skirt: d.skirt && '#6b5138', scarf: d.scarf && '#cdb48c', skin: '#d9c09a', trousers: '#5a4430' } : d); g.position.set([-0.46, -0.13, 0.14, 0.41][i], 0.03, -0.14); g.scale.setScalar([1.15, 1.1, 0.8, 0.7][i]); return g })
    const family = pose(studio), billy = goat(kit, studio, '#e9e1d2', 0.95), lens = kit.live(studio, 0.3, 0, 0.7)
    for (const a of [0.5, 2.6, 4.7]) kit.rod(lens, '#6b4a35', [Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14], [0, 0.36, 0], 0.014); kit.box(lens, '#7a4a35', 0.18, 0.17, 0.13, 0, 0.35, 0); kit.disk(lens, '#c9a24a', 0.045, 0.07, 0, 0.435, -0.13, 0.05, 12).rotation.x = Math.PI / 2
    lens.rotation.y = 0.34; const artist = kit.live(studio, 0.385, 0, 0.94), hand = kit.live(artist, 0.12, 0.33, -0.05); kit.box(artist, '#2f3a4a', 0.07, 0.2, 0.08, -0.05, 0, 0); kit.box(artist, '#2f3a4a', 0.07, 0.2, 0.08, 0.05, 0, 0); kit.lathe(artist, '#2f3a4a', [[0, 0], [0.11, 0], [0.09, 0.2], [0, 0.22]], 0, 0.16, 0, 10); kit.ball(artist, '#1d1b22', 0.15, 0, 0.42, -0.08, 0.13, 0.19); kit.rod(hand, '#2f3a4a', [0, 0, 0], [0.03, 0.2, -0.02], 0.028); kit.ball(hand, '#f0c09a', 0.032, 0.03, 0.22, -0.02)
    const print = kit.live(studio, 0, 1.05, -0.34), art = kit.live(print, 0, -0.27, 0.05); kit.box(print, '#efe4c9', 1.3, 0.88, 0.05, 0, -0.42, 0); kit.box(print, '#c9ae82', 1.14, 0.72, 0.02, 0, -0.34, 0.025); kit.box(print, '#b0946a', 1.14, 0.18, 0.02, 0, -0.34, 0.028); pose(art, true).forEach((g) => (g.scale.z *= 0.12)); for (let i = 0; i < 4; i++) { const g = goat(kit, art, ['#e3d2ae', '#dcc9a2', '#d6c196', '#cfb98c'][i], 0.85); g.position.set(-0.32 + i * 0.17, 0, 0.02 + i * 0.004); g.scale.z = 0.08; g.scale.y *= 0.95 }
    const yacht = kit.live(root); kit.boat(yacht, 0, 0, { color: '#f4efe2', len: 0.95, cabin: '' }); kit.box(yacht, '#8a6a4c', 0.35, 0.06, 0.12, -0.08, 0.1, 0); for (const [x, h] of [[0.12, 0.85], [-0.22, 0.68]]) { kit.rod(yacht, '#c99a5c', [x, 0.08, 0], [x, h, 0], 0.013); kit.rod(yacht, '#c99a5c', [x, 0.24, 0], [x - 0.27, 0.27, 0], 0.01); kit.cut(yacht, '#fffaf0', [[x - 0.01, 0.28], [x - 0.26, 0.3], [x - 0.01, h - 0.05]], 0.012) } kit.rod(yacht, '#c99a5c', [0.45, 0.1, 0], [0.66, 0.17, 0], 0.01)
    secret('photo', studio, {
      seconds: 9.6,
      cues: [[0.3, () => sound.tune('67:.5 72:.5', { bpm: 200, voice: 'wood', vol: 0.12 })], ...[1.6, 2.2, 2.8, 3.4, 4, 4.6].map((s): Cue => [s, () => sound.note(84, { voice: 'wood', vol: 0.07, dur: 0.06 })]), [2.4, () => sound.glide(380, 330, { dur: 0.4, vol: 0.08, type: 'sawtooth' })], [5.1, () => { sound.note(90, { voice: 'glass', vol: 0.14 }); sound.hiss({ from: 3000, to: 900, dur: 0.15, vol: 0.12 }) }], [5.8, () => sound.tune('72:.5 71:.5 67:.5 72:1', { bpm: 230, voice: 'glass' })]],
      play(t) {
        claim('photo', t)
        const still = hold(t, 1.2, 1.4, 5, 5.2), laugh = hold(t, 6.2, 6.5, 8.6, 9)
        show(yacht, hold(t, 0.1, 0.7, 9, 9.5), 0.72); yacht.position.set(8.75, 0.01 * Math.sin(t * 3), -0.98); yacht.rotation.y = -0.5
        family.forEach((g, i) => { g.rotation.z = t > 0 ? (1 - still) * 0.07 * Math.sin(t * 7 + i * 2) : 0; g.position.y = 0.03 + 0.07 * laugh * Math.abs(Math.sin(t * 10 + i)) })
        hand.rotation.x = -0.9 * hold(t, 0.8, 1.1, 5, 5.2); hand.position.y = 0.33 + 0.12 * hold(t, 0.8, 1.1, 5, 5.2); artist.rotation.y = 0.34 + 0.35 * Math.sin(t * 5) * laugh
        // The goat walks through all six seconds of it.
        const k = part(t, 1.6, 5), x = lerp(-0.85, 0.42, k), going = k > 0 && k < 1; billy.position.set(t >= 9.2 ? -0.85 : x, 0.04 * Math.abs(Math.sin(t * 12)) * +going, 0.16); billy.rotation.y = 0; billy.head.rotation.z = going ? 0.2 * Math.sin(t * 9) : -0.35 * hold(t, 5.4, 5.7, 8.8, 9.1) * (0.8 + 0.2 * Math.sin(t * 14)); billy.scale.setScalar(0.95 * Math.max(0.01, 1 - hold(t, 9, 9.15, 9.25, 9.5)))
        show(print, pop(part(t, 5.6, 6.1)) * (1 - ramp(t, 8.9, 9.3)), 1.05); print.position.y = 1.05 + 0.02 * Math.sin(t * 3); print.rotation.z = 0.06 * boing(t, 5.6, 10, 2)
      },
      idle: (t) => { billy.head.rotation.z = -0.3 + 0.25 * Math.sin(t * 2) },
      focus: 0.121, look: [0.05, 0.72, 0.1], walk: [[0, 16, 45], [9, 26, 42]], photo: 7,
    })

    // ---------- the garage behind the hotel ----------
    const yard = kit.live(root, 11.2, VG(11.2, 1.9) + 0.01, 1.9); kit.disk(yard, '#c9bda6', 0.44, 0.03)
    const shed = kit.live(yard, -0.72, 0, 0.12); kit.box(shed, '#8a6a4c', 0.42, 0.33, 0.6); kit.box(shed, '#4c4f57', 0.5, 0.05, 0.68, 0, 0.33, 0); kit.box(shed, '#2b2430', 0.02, 0.26, 0.48, 0.21, 0, 0); const shut = kit.live(shed, 0.225, 0, 0); kit.box(shut, '#f0e2bf', 0.02, 0.27, 0.5); for (let i = 0; i < 4; i++) kit.box(shut, '#b99a6a', 0.025, 0.012, 0.5, 0, 0.05 + i * 0.06, 0)
    const fleet = ['#7a2f35', '#2f5f4a', '#35466f'].map((c) => { const g = tourer(kit, yard, c); g.scale.setScalar(0.62); return g })
    const guests = fleet.map((car, i) => [[-0.02, 0.05], [-0.22, -0.05], [-0.22, 0.06]].map(([x, z], j) => { const g = kit.live(car, x, 0.2, z), c = j ? ['#f4efe2', '#d8a0b0', '#a9c4d8', '#e6c36a'][(i + j) % 4] : '#4a4a52'; kit.cone(g, c, 0.07, 0.15, 0, 0, 0, 8); kit.ball(g, '#f0c09a', 0.05, 0, 0.18, 0); const hat = kit.live(g, 0, 0.21, 0); kit.disk(hat, j ? c : '#23212c', j ? 0.095 : 0.065, 0.015, 0, 0, 0, undefined, 12); kit.disk(hat, j ? '#e2453a' : '#23212c', 0.045, 0.045, 0, 0.012, 0, undefined, 10); return hat }))
    const lap = (a: number): P2 => [0.3 * Math.cos(a), 0.3 * Math.sin(a)]
    const honk = (n: number) => { sound.note(n, { voice: 'brass', dur: 0.14, vol: 0.09 }); sound.note(n + 4, { voice: 'brass', dur: 0.2, vol: 0.09, delay: 0.18 }) }
    secret('cars', yard, {
      seconds: 10,
      cues: [[0.2, () => sound.hiss({ from: 300, to: 700, dur: 0.6, vol: 0.1 })], ...[1, 1.8, 2.6].map((s, i): Cue => [s, () => honk(55 + i * 4)]), ...Array.from({ length: 16 }, (_, i): Cue => [1 + i * 0.45, () => sound.note(36 + (i % 2) * 2, { voice: 'wood', vol: 0.12, dur: 0.08 })]), [4.6, () => sound.glide(500, 1300, { dur: 0.5, vol: 0.08 })], [5, () => { sound.note(30, { voice: 'wood', vol: 0.3 }); sparks.burst(W(fleet[1], -0.4, 0.15, 0), { n: 14, colors: ['#8b8794', '#c9c4cc'], up: 0.7, speed: 0.5, gravity: -0.2, size: 0.06 }) }], [8.2, () => honk(67)]],
      play(t) {
        shut.position.y = 0.27 * hold(t, 0.1, 0.8, 9.3, 9.9); shut.scale.y = 1 - 0.95 * hold(t, 0.1, 0.8, 9.3, 9.9)
        fleet.forEach((car, i) => {
          const s = t - 0.9 - i * 0.8, turn = part(s, 0.6, 6), a = Math.PI + turn * TAU * 2, [x, z] = lap(a), out2 = ramp(s, 0, 0.6), home = ramp(s, 6, 6.4), away = out2 * (1 - home)
          car.visible = s > 0 && home < 1; car.position.set(lerp(-0.6, x, away), 0.03 + 0.008 * Math.abs(Math.sin(t * 23 + i)), lerp(0.12, z, away)); car.rotation.y = away >= 1 ? Math.atan2(-Math.cos(a), -Math.sin(a)) : home > 0 ? -Math.PI / 2 - Math.PI / 2 * home : -Math.PI / 2 * ramp(s, 0.3, 0.6)
          guests[i].forEach((hat, j) => { const f = j === i ? part(t, 4.6 + i * 0.4, 6.4 + i * 0.4) : 0; hat.position.set(-0.55 * f * (1 - f) * 2, 0.21 + 2.6 * f * (1 - f), 0.4 * Math.sin(f * TAU)); hat.rotation.y = f * 20 })
        })
      },
      focus: 0.133, look: [-0.05, 0.2, 0], walk: [[0, 14, 52], [9, 6, 48]], photo: 5.4,
    })

    // ---------- the Eagle Road ----------
    const eyrie = kit.live(root), lookout = hill(EL - 0.02, 1.0), LY = Math.max(height(...lookout), nest.y - 0.05), look = kit.group(eyrie, lookout[0], LY, lookout[1]); face(look, ...([eu[1], -eu[0]] as P2))
    kit.box(look, '#b9bfc2', 0.62, 0.05, 0.4, 0, 0, 0); for (const s of [-1, 1]) kit.rod(look, '#7d8790', [s * 0.24, -0.6, 0.1], [s * 0.24, 0, 0.1], 0.03); kit.box(look, kit.glass('#cdeaf2', 0.5), 0.62, 0.2, 0.02, 0, 0.05, 0.19); kit.box(look, '#e8f3f6', 0.62, 0.015, 0.03, 0, 0.25, 0.19); kit.box(look, silver, 0.2, 0.62, 0.03, 0.14, -0.57, 0.215)
    for (const [x, c] of [[-0.09, '#e2453a'], [0.13, '#2f7fc0']] as [number, string][]) { const d = doll(kit, look, c, {}); d.position.set(x, 0.05, 0.04); d.scale.setScalar(0.72) }
    const bird = eagle(kit, eyrie), perch = W(look, -0.27, 0.34, 0.19), plough = kit.live(eyrie), bus = lineBus(kit, eyrie)
    kit.box(plough, '#e8772a', 0.4, 0.17, 0.22, -0.05, 0.07, 0); kit.box(plough, kit.window, 0.13, 0.1, 0.21, 0.06, 0.24, 0); kit.box(plough, '#e8772a', 0.15, 0.03, 0.22, 0.06, 0.34, 0); for (const x of [-0.17, 0.08]) for (const s of [-1, 1]) kit.disk(plough, '#22202b', 0.06, 0.03, x, 0.06, s * 0.11 - 0.015, 0.06, 10).rotation.x = Math.PI / 2; { const b = kit.box(plough, '#f2c14a', 0.05, 0.17, 0.36, 0.23, 0.01, 0); b.rotation.y = 0.35 } kit.ball(plough, kit.lit('#ffb02e'), 0.03, 0.06, 0.39, 0)
    // How far along the road each bend is.
    const roadLength = 600, turns = bends.map(({ u, v }) => { const [x, z] = hill(u, v); let best = 9, k = 0; for (let i = 0; i <= roadLength; i++) { const p = winding.getPointAt(i / roadLength), d = Math.hypot(p.x - x, p.z - z); if (d < best) { best = d; k = i / roadLength } } return k })
    const counts = bends.map(({ u, v }, i) => { const [x, z] = hill(u, v * 1.12), b = board(kit, eyrie, String(i + 1), 0.24, 0, { bg: '#2f6f9e', ink: '#ffffff' }); b.position.set(x, floor(x, z) + (i === 10 ? 0.8 : 0.46), z); return b })
    const K0 = turns[0] - 0.05, K1 = turns[10] + 0.012, climb = (t: number) => lerp(K0, K1, part(t, 0.7, 7.2)), reached = turns.map((k) => 0.7 + (6.5 * (k - K0)) / (K1 - K0))
    const snowed = kit.live(eyrie), drift = bends.slice(0, 10).map((b, i) => { const c = bends[i + 1], [x, z] = hill((b.u + c.u) / 2, (b.v + c.v) / 2), g = kit.live(snowed, x, floor(x, z) - 0.01, z); g.rotation.y = Math.atan2(-(hill(0, 1)[1] - hill(0, 0)[1]), hill(0, 1)[0] - hill(0, 0)[0]); kit.ball(g, '#f7fafc', Math.abs(b.v - c.v) * 0.42, 0, 0, 0, 0.09, 0.07); return g })
    act('eagleroad', eyrie, {
      seconds: 11,
      cues: [[0.3, () => sound.hiss({ from: 400, to: 800, dur: 2, vol: 0.09 })], ...reached.map((s, i): Cue => [s, () => sound.note(60 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 19][i], { voice: 'glass', vol: 0.12, dur: 0.3 })]), [7.5, () => { sound.glide(1500, 2300, { dur: 0.18, vol: 0.08 }); sound.glide(1700, 1100, { dur: 0.4, vol: 0.08, delay: 0.2 }) }], [8.3, () => sound.tune('67:.5 72:.5 76:1', { bpm: 210, voice: 'brass', vol: 0.07 })]],
      play(t, dt) {
        const k = climb(t), on = hold(t, 0.2, 0.7, 10, 10.6)
        show(plough, on, 0.62); show(bus, on, 0.52); drive(plough, winding, k + 0.012); drive(bus, winding, k - 0.022)
        drift.forEach((d, i) => { d.scale.set(1, Math.max(0.01, hold(t, 0.1, 0.6, reached[i] ?? 7, (reached[i] ?? 7) + 0.5)), 1); d.visible = t > 0.1 && t < (reached[i] ?? 7) + 0.5 })
        counts.forEach((c, i) => { show(c, pop(part(t, reached[i], reached[i] + 0.3)) * (1 - ramp(t, i === 10 ? 9.4 : 8.4 + i * 0.05, i === 10 ? 9.9 : 8.9 + i * 0.05)), i === 10 ? 1.7 : 1); c.rotation.y = 0.65 })
        if (dt && t > 0.7 && t < 7.2 && Math.random() < dt * 22) sparks.burst(W(plough, 0.3, 0.1, -0.1), { n: 2, colors: ['#ffffff'], up: 1, speed: 0.6, size: 0.05, life: 0.7 })
        if (dt && t > 0 && t < 7 && Math.random() < dt * 14) { const [x, z] = hill(EL * Math.random(), 2 * Math.random() - 1); sparks.burst([x, height(x, z) + 1.3, z], { n: 1, colors: ['#ffffff'], up: 0, speed: 0.15, gravity: 0.6, size: 0.035, life: 1.7 }) }
        // The one who lived here first goes up to have a look at them.
        const f = part(t, 7.3, 10.6), a = f * TAU, w = Math.sin(f * Math.PI); bird.position.set(perch.x + eu[1] * 1.3 * w + Math.sin(a) * 0.5, perch.y + 0.12 * w, perch.z - eu[0] * 1.3 * w + 0.5 * (Math.cos(a) - 1) * w); const sit = 1 - ramp(f, 0, 0.05) + ramp(f, 0.95, 1); bird.rotation.order = 'YZX'; bird.rotation.z = 0.75 * sit; bird.rotation.y = f > 0 && f < 1 ? Math.atan2(eu[0], eu[1]) - a : -0.4; bird.flap(f > 0 && f < 1 ? Math.sin(t * 9) * (0.4 + 0.6 * Math.abs(Math.cos(f * Math.PI))) : 0, sit)
      },
      focus: 0.229, look: [hill(EL * 0.7, 0.1)[0], nest.y * 0.92, hill(EL * 0.7, 0.1)[1]], walk: [[0, -10, 42], [10, 6, 36]], photo: 8,
    })

    // ---------- Dalsnibba ----------
    const crown = kit.live(root, summit[0], 3.35, summit[1]), deck = kit.group(crown, -0.42, 0, -0.62), view = Math.atan2(-0.62, -0.78); deck.rotation.y = view
    kit.box(deck, '#8b9399', 0.95, 0.04, 0.7, 0, 0.03, 0.15); for (let i = 0; i < 9; i++) kit.box(deck, '#6a7278', 0.02, 0.045, 0.68, -0.44 + i * 0.11, 0.032, 0.15); kit.box(deck, kit.glass('#cdeaf2', 0.5), 0.95, 0.2, 0.02, 0, 0.07, 0.5); for (const s of [-1, 1]) { kit.box(deck, kit.glass('#cdeaf2', 0.5), 0.02, 0.2, 0.6, s * 0.47, 0.07, 0.2); kit.rod(deck, '#5f676d', [s * 0.4, -0.9, 0.1], [s * 0.4, 0.04, 0.42], 0.03) }
    const parked = coach(kit, crown); parked.position.set(0.5, 0.02, -0.02); parked.rotation.y = 0.5; parked.scale.setScalar(0.95); kit.box(crown, '#7a6a5a', 0.36, 0.2, 0.26, 0.45, 0, -0.62); kit.box(crown, '#4c4f57', 0.42, 0.04, 0.32, 0.45, 0.2, -0.62)
    const chilly: [string, Dress][] = [['#e9b23b', {}], ['#e2453a', { hair: '#e0b04a' }], ['#5fbf8a', { hair: '#2b2024' }]], trip = chilly.map(([c, d]) => { const g = doll(kit, crown, c, { ...d, trousers: '#f0c09a' }), arms = [-1, 1].map((s) => limb(kit, g, '#f0c09a', s)); kit.box(g, '#2f7fc0', 0.17, 0.07, 0.12, 0, 0.13, 0); kit.box(g, '#1d1b22', 0.13, 0.03, 0.02, 0, 0.42, 0.085); const blue = kit.live(g); kit.ball(blue, '#8fb8e8', 0.093, 0, 0.43, 0.003); return { g, arms, blue } })
    const man = kit.live(crown, -0.42, 0.02, 0.2), balls = [[0.15, 0.12], [0.115, 0.32], [0.085, 0.48]].map(([r, y]) => { const b = kit.live(man, 0, y, 0); kit.ball(b, '#ffffff', r, 0, 0, 0); return b }); { const h = balls[2]; kit.cone(h, '#e8772a', 0.02, 0.1, 0, 0, 0.08, 6).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.ball(h, '#241d2b', 0.013, s * 0.03, 0.025, 0.078); kit.disk(h, '#e9b23b', 0.12, 0.015, 0, 0.055, 0, undefined, 14); kit.disk(h, '#e9b23b', 0.065, 0.05, 0, 0.06, 0, undefined, 12) }; man.rotation.y = 0.65
    const cold = board(kit, crown, '3 °C', 0.32, 1.25, { ink: '#2f6fb8' }); cold.position.set(-0.1, 1.25, -0.1); cold.rotation.y = 0.65
    act('dalsnibba', crown, {
      seconds: 10.5,
      cues: [[0.2, () => sound.hiss({ from: 900, to: 300, dur: 0.5, vol: 0.12 })], [0.8, () => sound.tune('72:.5 76:.5 79:.5', { bpm: 260, voice: 'wood', vol: 0.13 })], [2.2, () => sound.hiss({ from: 350, to: 900, dur: 1.6, vol: 0.14 })], ...Array.from({ length: 10 }, (_, i): Cue => [2.7 + i * 0.13, () => sound.note(88 + (i % 2), { voice: 'wood', vol: 0.06, dur: 0.05 })]), ...[4.8, 5.6, 6.4].map((s, i): Cue => [s, () => { sound.note(52 + i * 5, { voice: 'wood', vol: 0.18, dur: 0.15 }); sparks.burst(W(man, 0, 0.1 + i * 0.18, 0), { n: 10, colors: ['#ffffff'], up: 0.7, speed: 0.5, size: 0.035 }) }]), [7.2, () => sound.tune('72:.5 76:.5 79:.5 84:1', { bpm: 240, voice: 'glass' })]],
      play(t, dt) {
        const shiver = hold(t, 2.4, 2.7, 4.2, 4.5), joy = hold(t, 7.1, 7.4, 9, 9.4)
        trip.forEach(({ g, arms, blue }, i) => { const k = ramp(t, 0.5 + i * 0.3, 1.9 + i * 0.3), m = ramp(t, 4.2, 4.7), a = [2.85, -1.57, 0.2][i]; show(g, hold(t, 0.4 + i * 0.3, 0.7 + i * 0.3, 9.5, 10), 1.1); g.position.set(lerp(lerp(-0.05, -0.62 + i * 0.27, k), man.position.x + Math.cos(a) * 0.36, m) + 0.012 * Math.sin(t * 55 + i) * shiver, 0.03 + 0.05 * Math.abs(Math.sin(t * 11 + i)) * (k > 0 && k < 1 ? 1 : 0) + 0.12 * Math.abs(Math.sin(t * 8 + i)) * joy, lerp(lerp(0.22, -0.18 - i * 0.05, k), man.position.z + Math.sin(a) * 0.36, m)); g.rotation.y = m > 0.5 ? (joy > 0.3 ? 0.65 : Math.atan2(-Math.cos(a), -Math.sin(a))) : 0.5; blue.visible = shiver > 0.3; arms.forEach((r, j) => { r.rotation.x = -1.4 * shiver - 1.1 * hold(t, 4.6, 4.8, 6.8, 7) * (0.7 + 0.3 * Math.sin(t * 12 + j)) - 2.7 * joy; r.rotation.z = (j ? -1 : 1) * 0.7 * shiver }) })
        balls.forEach((b, i) => { show(b, pop(part(t, 4.6 + i * 0.8, 5 + i * 0.8)) * (1 - ramp(t, 9.8, 10.3))) }); show(cold, pop(part(t, 2.3, 2.7)) * (1 - ramp(t, 9.3, 9.8)))
        if (dt && t > 2 && t < 7 && Math.random() < dt * 26) sparks.burst(W(crown, 1.8 * Math.random() - 1.1, 1.2, 1.4 * Math.random() - 0.7), { n: 1, colors: ['#ffffff'], up: 0, speed: 0.35, gravity: 0.7, size: 0.03, life: 1.5 })
      },
      focus: 0.157, look: [-0.25, 0.5, 0], walk: [[0, -26, 32], [10, -12, 28]], photo: 8,
    })

    // ---------- the race ----------
    const field = kit.live(root), LINE = 0.105, start = kit.group(field), goal = kit.live(field), FIN = 0.975
    for (const [g, k] of [[start, LINE], [goal, FIN]] as [T.Object3D, number][]) { const v = main.getPointAt(k), d = main.getTangentAt(k); g.position.set(v.x, main.at(k), v.z); face(g, d.x, d.z) }
    for (const s of [-1, 1]) kit.rod(start, '#e2453a', [s * 0.2, 0, 0], [s * 0.2, 0.75, 0], 0.02); for (const s of [0, Math.PI]) { const b = kit.sign(start, 'START 0 m', 0.13, 0, 0.72, s ? -0.012 : 0.012, { bg: '#e2453a', ink: '#ffffff', font: '800 84px system-ui, sans-serif' }); b.rotation.y = s; b.scale.x = 0.62 }
    const runners = ['#e2453a', '#2f7fc0', '#e9b23b', '#8a5fae', '#5b9a63'].map((c, i) => { const p = kit.person(field, 0, 0, 0, { coat: c, trousers: '#2b2430', size: 0.92, hair: ['#2b2024', '#e0b04a', '#8c5a34', '#6d4630', '#c9803a'][i] }); for (const s of [-1, 1]) kit.box(p.g, '#ffffff', 0.09, 0.08, 0.01, 0, 0.21, s * 0.088); return p })
    for (const s of [-1, 1]) kit.rod(goal, '#2f7fc0', [s * 0.24, -0.05, 0], [s * 0.24, 0.8, 0], 0.02); for (const s of [0, Math.PI]) { const b = kit.sign(goal, '1500 m', 0.17, 0, 0.78, s ? -0.012 : 0.012, { bg: '#2f7fc0', ink: '#ffffff', font: '800 84px system-ui, sans-serif' }); b.rotation.y = s; b.scale.x = 0.72 } const tape = kit.live(goal, 0, 0.32, 0); kit.box(tape, '#ffffff', 0.46, 0.03, 0.01)
    // The first one alone in front, then two and two, with room for their elbows.
    const grid = [[0.093, 0], [0.08, 0.11], [0.08, -0.11], [0.066, 0.11], [0.066, -0.11]], SIZE = 0.8, finish: P2[] = [[-0.2, -0.42], [0.3, -0.22], [-0.62, -0.06], [0.5, 0.26], [-0.2, 0.22]]
    const jog = (t: number) => runners.forEach((p, i) => { const [k, o] = grid[i], v = main.getPointAt(k), d = main.getTangentAt(k); p.g.position.set(v.x - d.z * o, main.at(k) + 0.03 * Math.abs(Math.sin(t * 6 + i)), v.z + d.x * o); p.g.rotation.set(0, 0, 0); face(p.g, d.x, d.z); p.armL.rotation.x = p.armR.rotation.x = 0; p.walk(t * 6 + i, 0.6); p.g.scale.setScalar(SIZE) })
    jog(0)
    secret('race', field, {
      seconds: 11.9,
      cues: [[0.4, () => { sound.note(33, { voice: 'wood', vol: 0.35 }); sound.hiss({ from: 2500, to: 500, dur: 0.25, vol: 0.2 }) }], ...Array.from({ length: 24 }, (_, i): Cue => [0.7 + i * 0.32, () => sound.note(43 + (i % 2) * 3 + Math.floor(i / 6) * 2, { voice: 'wood', vol: 0.1, dur: 0.08 })]), [8.5, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 230, voice: 'brass', vol: 0.09 }); sparks.burst(W(goal, 0, 0.7, 0), { n: 40, colors: ['#e2453a', '#ffd24a', '#2f7fc0', '#ffffff'], up: 1.8 }) }], [10, () => sound.glide(500, 160, { dur: 0.8, vol: 0.09 })]],
      play(t) {
        claim('race', t)
        if (t === 0) jog(0)
        else runners.forEach((p, i) => {
          const [k0, o0] = grid[i], k = lerp(k0, 1, part(t, 0.5 + i * 0.12, 8.7 + i * 0.32) ** 0.94), v = main.getPointAt(k), d = main.getTangentAt(k), done = k > 1 - 1e-6, o = lerp(o0, o0 * 0.5, ramp(t, 0.6, 2)), rest = done ? ramp(t, 8.7 + i * 0.32, 9.2 + i * 0.32) : 0
          const x = v.x - d.z * o * (1 - rest) + rest * finish[i][0], z = v.z + d.x * o * (1 - rest) + rest * finish[i][1]
          p.g.position.set(x, lerp(main.at(k), Math.max(0, floor(x, z)), rest) + (rest === 1 ? 0 : 0.045 * Math.abs(Math.sin(t * 13 + i))), z); face(p.g, d.x, d.z)
          if (rest === 1) { p.walk(0); p.g.rotation.y = 0.65; p.g.rotation.x = i ? -1.45 * ramp(t, 9.9 + i * 0.12, 10.3 + i * 0.12) : 0; p.g.position.y += i ? 0.06 * ramp(t, 9.9 + i * 0.12, 10.3 + i * 0.12) : 0; p.armL.rotation.x = p.armR.rotation.x = i ? 0 : -2.8 + 0.3 * Math.sin(t * 9) } else { p.g.rotation.x = 0.12; p.walk(t * 14 + i, 0.95) }
          p.g.scale.setScalar(SIZE * Math.max(0.01, 1 - ramp(t, 11.3, 11.6)))
        })
        if (t > 11.6) { jog(0); runners.forEach((p) => p.g.scale.setScalar(SIZE * Math.max(0.01, ramp(t, 11.6, 11.9)))) }
        tape.visible = t < 8.45 || t > 11.6
      },
      idle: jog,
      focus: 0.205, look: runners[0].g, walk: [[0, 8, 46], [4, -16, 42], [10, 4, 38]], photo: 9.3,
    })

    // ---------- Storseterfossen ----------
    const cliff = kit.live(root, stor.at[0], stor.y - 0.02, stor.at[1]); cliff.rotation.y = 0.1
    const stone = ['#7b828a', '#8d9290', '#6f767e'], boulder = (p: T.Object3D, x: number, y: number, z: number, a: number, b: number, c: number, i = 0) => { const m = kit.mesh(p, new T.IcosahedronGeometry(1, 0), stone[i % 3], x, y, z); m.scale.set(a, b, c); m.rotation.y = i * 1.7; return m }
    kit.box(cliff, stone[2], 1.7, 1.15, 0.3, 0, -0.1, -0.42)
    for (const [i, [x, y, z, a, b, c]] of ([[-1.08, 0.3, -0.18, 0.34, 0.6, 0.36], [-0.72, 0.95, -0.2, 0.42, 0.34, 0.4], [1.12, 0.3, -0.15, 0.44, 0.7, 0.42], [0.84, 0.93, -0.2, 0.44, 0.34, 0.38], [-0.36, 1.08, -0.12, 0.36, 0.18, 0.36], [0.4, 1.08, -0.12, 0.36, 0.18, 0.36], [0.02, 1.08, -0.2, 0.4, 0.13, 0.4], [-0.62, 0.02, 0.38, 0.17, 0.13, 0.15], [0.56, 0.02, 0.42, 0.19, 0.14, 0.16], [0.86, 0, 0.3, 0.14, 0.1, 0.12], [-0.42, 0, 0.55, 0.1, 0.07, 0.1]] as number[][]).entries()) boulder(cliff, x, y, z, a, b, c, i)
    track(kit, root, kit.water('#5fb3c4', '#e8f8fa'), [[13.5, -4.7], [13.75, -4], [13.55, -3.3], [13.2, -2.7], [13.13, -2.2], [13.12, -1.85]], 0.28, floor, { thin: 0.5 })
    kit.box(cliff, '#b3aa9b', 1.9, 0.07, 0.24, 0, 0.27, -0.13); kit.box(cliff, stone[2], 1.8, 0.5, 0.18, 0, -0.2, -0.15); for (let i = 0; i < 8; i++) kit.rod(cliff, '#4a4a52', [-0.95 + i * 0.27, 0.33, -0.02], [-0.95 + i * 0.27, 0.52, -0.02], 0.009); kit.rod(cliff, '#4a4a52', [-0.98, 0.5, -0.02], [0.98, 0.5, -0.02], 0.009)
    kit.box(cliff, kit.water('#5fb3c4', '#e8f8fa'), 0.36, 0.04, 0.55, 0.02, 1.215, -0.07); const veil = kit.live(cliff, 0.02, 0, 0.2); kit.box(veil, kit.glass('#dff2f8', 0.5), 0.42, 1.24, 0.03, 0, 0.02, 0); for (let i = 0; i < 5; i++) kit.rod(veil, i % 2 ? pale : silver, [-0.17 + i * 0.085, 1.25, -0.02], [-0.2 + i * 0.1, 0, 0.03], 0.022)
    kit.disk(cliff, kit.water('#3f9db0', '#dff4f5'), 0.38, 0.04, 0.02, 0, 0.42); for (const x of [-0.16, 0, 0.16]) kit.ball(cliff, silver, 0.11, x, 0.05, 0.26, 0.07)
    const walkers = [['#e2453a', {}], ['#e9b23b', { hair: '#e0b04a' }]].map(([c, d]) => { const g = doll(kit, cliff, c as string, d as Dress); kit.box(g, '#4f7a52', 0.16, 0.2, 0.09, 0, 0.17, -0.12); return g }), dog = kit.live(cliff); kit.ball(dog, '#f4efe2', 0.1, 0, 0.15, 0, 0.07, 0.06); kit.ball(dog, '#c9803a', 0.055, 0.11, 0.22, 0); kit.rod(dog, '#c9803a', [-0.08, 0.17, 0], [-0.15, 0.27, 0], 0.016); for (const u of [-0.06, 0.06]) for (const s of [-1, 1]) kit.rod(dog, '#f4efe2', [u, 0.1, s * 0.035], [u, 0, s * 0.035], 0.015)
    act('storseter', cliff, {
      seconds: 10,
      cues: [[0.2, () => sound.hiss({ from: 900, to: 700, dur: 9, vol: 0.09 })], ...[1, 1.5, 2, 2.5].map((s): Cue => [s, () => sound.note(55, { voice: 'wood', vol: 0.1, dur: 0.08 })]), [3.3, () => sound.hiss({ from: 2600, to: 1400, dur: 2.4, vol: 0.12 })], [4.1, () => sound.tune('79:.5 83:.5', { bpm: 240, voice: 'glass' })], [6.7, () => { sound.hiss({ from: 3000, to: 800, dur: 0.5, vol: 0.16 }); sparks.burst(W(cliff, 0.5, 0.55, -0.1), { n: 40, colors: ['#ffffff', '#a9ddec'], up: 1, speed: 1.3, size: 0.035 }) }], [7.4, () => sound.tune('72:.4 72:.4 76:.4 79:.8', { bpm: 250, voice: 'wood', vol: 0.13 })]],
      play(t, dt) {
        const go = (d: number) => { const s = t - d; return lerp(-0.72, 0.02, ramp(s, 0.5, 3.3)) + 0.52 * ramp(s, 4.9, 6.4) }, away = 1 - ramp(t, 9.2, 9.7), stepping = (d: number) => (t - d > 0.5 && t - d < 3.3) || (t - d > 4.9 && t - d < 6.4)
        walkers.forEach((w, i) => { const d = i * 0.45; show(w, t > 0 ? pop(part(t, 0.1 + d, 0.5 + d)) * away : 0, 0.98); w.position.set(go(d) - i * 0.2, 0.34 + 0.03 * Math.abs(Math.sin(t * 10 + i)) * +stepping(d) + 0.08 * hold(t, 7.3, 7.6, 8.8, 9.1) * Math.abs(Math.sin(t * 8 + i)), -0.13); w.rotation.y = stepping(d) ? Math.PI / 2 : t - d > 3.2 ? 0.15 : 1; w.rotation.z = 0.12 * Math.sin(t * 24) * hold(t, 6.6, 6.7, 7.1, 7.2) })
        const x = go(-0.25) + 0.15; show(dog, t > 0 ? pop(part(t, 0.1, 0.5)) * away : 0, 1); dog.position.set(Math.min(0.68, x), 0.34 + 0.02 * Math.abs(Math.sin(t * 14)) * +stepping(-0.25), -0.12); dog.rotation.set(0.5 * Math.sin(t * 40) * hold(t, 6.6, 6.7, 7.2, 7.3), 0, 0)
        veil.scale.x = 1 + 0.03 * Math.sin(t * 11); if (dt && t > 0 && Math.random() < dt * 12) sparks.burst(W(cliff, 0.3 * Math.random() - 0.13, 0.05, 0.34), { n: 1, colors: ['#ffffff'], up: 0.7, speed: 0.35, gravity: 0.6, size: 0.05, life: 0.9 })
      },
      focus: 0.145, look: [0, 0.6, 0], walk: [[0, -36, 32], [9, -25, 28]], photo: 4.3,
    })

    // ---------- Hellesylt ----------
    const HX = hellesylt[0], HZ = hellesylt[1], split = kit.live(root, HX, 0.14, HZ - 0.15); split.rotation.y = Math.PI / 2 // local +z is east, out to the fjord
    const rock = (w: number, h: number, d: number, z: number, i: number) => kit.box(split, stone[i % 3], w, h + 0.1, d, 0, -0.1, z)
    rock(1.05, 0.74, 0.4, -0.8, 0); rock(1.05, 0.48, 0.5, -0.4, 1); rock(1.05, 0.22, 0.42, 0, 2)
    for (const s of [-1, 1]) for (const [i, [x, y, z, a, b, c]] of [[0.66, 0.4, -0.5, 0.3, 0.42, 0.3], [0.6, 0.16, -0.12, 0.25, 0.36, 0.27], [0.58, 0.04, 0.2, 0.22, 0.24, 0.22], [0.84, 0.1, -0.2, 0.25, 0.3, 0.3], [0.5, 0.52, -0.28, 0.11, 0.09, 0.1]].entries()) boulder(split, s * (x + 0.03 * dice(i, s)), y, z + 0.05 * s, a, b, c, i + s + 1)
    for (const [x, y, z] of [[0.13, 0.52, -0.33], [-0.2, 0.26, 0.06]]) boulder(split, x, y, z, 0.07, 0.08, 0.06)
    const torrent = kit.live(split); for (let i = 0; i < 7; i++) { const x = -0.33 + i * 0.11, j = 0.03 * (dice(i, 3) - 0.5); kit.tube(torrent, i % 2 ? pale : silver, [[x, 0.785, -1.1], [x + j, 0.785, -0.7], [x, 0.76, -0.6], [x - j, 0.54, -0.52], [x + j, 0.51, -0.22], [x, 0.48, -0.13], [x + j, 0.28, -0.06], [x - j, 0.25, 0.16], [x, 0.2, 0.24], [x, 0.05, 0.33], [x * 1.1, 0.02, 0.6], [x * 1.25, 0, 0.9]], 0.06) }
    // It comes down the valley from the lakes in the west.
    track(kit, root, kit.water('#5fb3c4', '#e8f8fa'), [[-21.62, HZ + 0.1], [-21.3, HZ - 0.05], [-20.95, HZ - 0.15], [-20.55, HZ - 0.15]], 0.74, floor, { over: 0.012 })
    /** The bridges are humps of stone: how high the road over them is. */
    const hump = (x: number) => 0.02 + 0.24 * Math.cos(Math.min(1, Math.abs(x) / 0.8) * (Math.PI / 2)) ** 1.2, HUMP = Array.from({ length: 13 }, (_, i) => -0.8 + (i * 1.6) / 12), UP = -0.85
    const span = (y: number, z: number, arch: number) => { const g = kit.group(split, 0, y, z), under: [number, number][] = Array.from({ length: 9 }, (_, i) => { const k = (i / 8) * Math.PI; return [-Math.cos(k) * arch, -0.03 + Math.sin(k) * 0.18] }); kit.cut(g, '#a39a8c', [[-0.8, -0.16], [-arch, -0.16], ...under, [arch, -0.16], [0.8, -0.16], ...[...HUMP].reverse().map((x): [number, number] => [x, hump(x)])], 0.34); for (const [s, h] of [[-1, 0.09], [1, 0.05]]) kit.cut(g, '#8d857a', [...HUMP.map((x): [number, number] => [x, hump(x) - 0.02]), ...[...HUMP].reverse().map((x): [number, number] => [x, hump(x) + h])], 0.035, 0, 0, s * 0.165) }
    span(0.76, UP, 0.46); span(0.02, 0.52, 0.5)
    for (const [c, x, z, t, w] of [['#b8433a', -19.68, 0.6, 1.5, 0.4], ['#e8c04f', -20.45, 0.42, 1.2, 0.34], ['#c9d3c4', -21.02, 3.42, 1.4, 0.38], ['#f4efe2', -20.3, 3.38, 1.6, 0.36], ['#b8433a', -20.76, 4.08, 1.4, 0.36], ['#f4efe2', -20.25, 4.82, 1.3, 0.34]] as [string, number, number, number, number][]) home(c, x, z, t, w, undefined, 0.34)
    const pals = [['#e2453a', -1], ['#2f7fc0', 1]].map(([c, s]) => { const g = doll(kit, split, c as string, { hat: s === 1 ? '#8a6a3c' : undefined, hair: '#8b8794', skirt: s === 1 ? undefined : '#5a4a6a' }), arms = [-1, 1].map((k) => limb(kit, g, c as string, k)); g.scale.setScalar(1.1); return { g, arms, s: s as number } })
    const what = pals.map(({ s }, i) => { const b = board(kit, split, i ? 'WHAT?' : 'HELLO!', 0.26, 0, { ink: i ? '#2f7fc0' : '#c8372d' }); b.position.set(s * 0.66, 1.78, UP + 0.35); b.rotation.y = -0.45; return b })
    const bow = kit.live(split, 0, 0.1, 0.75); ['#e2453a', '#f0a63a', '#f7e05a', '#6fbf6a', '#5f9fd8', '#8a6fc0'].forEach((c, i) => kit.mesh(bow, new T.TorusGeometry(0.98 - i * 0.055, 0.028, 6, 30, Math.PI), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.6, depthWrite: false })))
    act('hellesylt', split, {
      seconds: 10.5,
      cues: [[0.2, () => sound.hiss({ from: 500, to: 900, dur: 5.5, vol: 0.2 })], [0.9, () => sound.tune('67:.5 72:.5', { bpm: 220, voice: 'brass', vol: 0.08 })], [2.2, () => sound.glide(300, 620, { dur: 0.35, vol: 0.09, type: 'triangle' })], [3.4, () => sound.tune('69:.5 74:.7', { bpm: 220, voice: 'brass', vol: 0.11 })], [4.5, () => sound.glide(330, 760, { dur: 0.4, vol: 0.11, type: 'triangle' })], ...[5.7, 6, 6.3, 6.6].map((s): Cue => [s, () => sound.note(52, { voice: 'wood', vol: 0.12, dur: 0.08 })]), [7.3, () => sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 220, voice: 'glass' })]],
      play(t, dt) {
        const flood = hold(t, 0.2, 1.2, 8.8, 10), meet = ramp(t, 5.5, 7), back = ramp(t, 9, 9.9), k = meet * (1 - back)
        torrent.scale.set(1 + 0.12 * flood + 0.02 * Math.sin(t * 13) * flood, 1 + 0.05 * flood, 1)
        pals.forEach(({ g, arms, s }, i) => { const yell = i ? hold(t, 2.1, 2.3, 2.9, 3.1) + hold(t, 4.4, 4.6, 5.2, 5.4) : hold(t, 0.8, 1, 1.7, 1.9) + hold(t, 3.3, 3.5, 4.1, 4.3); const x = lerp(0.78, 0.14, k); g.position.set(s * x, 0.76 + hump(x) + 0.07 * yell * Math.abs(Math.sin(t * 13)) + 0.04 * Math.abs(Math.sin(t * 11)) * (k > 0 && k < 1 ? 1 : 0), UP); g.rotation.y = -s * lerp(1.1, k > 0.99 ? 0.9 : 1.5, k); arms.forEach((a, j) => (a.rotation.x = -2.4 * yell - (1.5 + 0.2 * Math.sin(t * 8)) * hold(t, 6.9, 7.2, 8.8, 9) - (j ? 0 : 0))) })
        what.forEach((b, i) => { const a = i ? hold(t, 2.1, 2.4, 3, 3.2) : hold(t, 0.8, 1.1, 1.8, 2), c = i ? hold(t, 4.4, 4.7, 5.3, 5.5) : hold(t, 3.3, 3.6, 4.2, 4.4); show(b, a + c * 1.45) })
        show(bow, ramp(t, 7.2, 7.9) * (1 - ramp(t, 9, 9.6)))
        if (dt && t > 0 && t < 9.5 && Math.random() < dt * 26) sparks.burst(W(split, 0.7 * Math.random() - 0.35, [0.5, 0.25, 0.05][Math.floor(Math.random() * 3)], 0.4 * Math.random()), { n: 1, colors: ['#ffffff', '#d7eef5'], up: 1.1, speed: 0.5, gravity: 1.6, size: 0.05, life: 0.9 })
      },
      focus: 0.169, look: [0, 1.1, 0], walk: [[0, 54, 32], [10, 38, 28]], photo: 4.7,
    })

    // ---------- the priest and the playwright ----------
    const yardH = kit.live(root, -19.55, 0.14, 4.1); yardH.rotation.y = 1.7
    kit.house(yardH, '#fbf9f2', 0, -0.3, { w: 0.5, d: 0.75, h: 0.44, roof: '#4c4f57', pitch: 0.7, chimney: false }); kit.box(yardH, '#fbf9f2', 0.2, 0.95, 0.2, 0, 0, 0.12); kit.cone(yardH, '#4c4f57', 0.16, 0.45, 0, 0.95, 0.12, 4).rotation.y = Math.PI / 4; kit.box(yardH, '#b7ac98', 0.4, 0.07, 0.24, 0, 0, 0.3)
    const priest = doll(kit, yardH, '#1d1b22', { skirt: '#1d1b22', hair: '#8b8794' }), fists = [-1, 1].map((s) => limb(kit, priest, '#1d1b22', s)); kit.disk(priest, '#ffffff', 0.12, 0.035, 0, 0.345, 0, undefined, 14); priest.position.set(0, 0.07, 0.34); priest.scale.setScalar(1.15)
    const poet = doll(kit, yardH, '#3a3f5a', { hat: '#23212c', tall: true, hair: '#2b2024' }), quill = limb(kit, poet, '#3a3f5a', 1); for (const s of [-1, 1]) kit.ball(poet, '#2b2024', 0.045, s * 0.07, 0.385, 0.035, 0.06, 0.035); kit.box(poet, '#fffaf0', 0.13, 0.015, 0.1, 0, 0.24, 0.14); kit.rod(quill, '#fffaf0', [0.02, -0.18, 0], [0.05, -0.32, -0.04], 0.012); poet.position.set(0.38, 0, 0.72); poet.scale.setScalar(1.1); poet.rotation.y = -2.5; kit.ball(yardH, '#8d9290', 0.13, 0.5, 0.04, 0.88, 0.1)
    const pages = Array.from({ length: 6 }, () => { const g = kit.live(yardH); kit.box(g, '#fffaf0', 0.13, 0.012, 0.17); for (const z of [-0.04, 0, 0.04]) kit.box(g, '#4a4a52', 0.09, 0.015, 0.01, 0, 0, z); return g }), book = kit.live(yardH, 0.44, 1.22, 0.35); kit.box(book, '#7a2f2a', 0.62, 0.82, 0.12, 0, -0.41, 0); kit.box(book, '#fffaf0', 0.58, 0.77, 0.1, 0.03, -0.385, 0); for (const s of [0, Math.PI]) { const g = kit.group(book); g.rotation.y = s; kit.sign(g, 'BRAND', 0.15, 0, 0.12, 0.065, { bg: '#7a2f2a', ink: '#f2c14a' }); kit.cone(g, '#f2c14a', 0.13, 0.26, 0, -0.27, 0.05, 3).scale.z = 0.15 }
    const oath = board(kit, yardH, 'ALL OR NOTHING!', 0.2, 1.5, { bg: '#1d1b22', ink: '#ffffff' }); oath.position.set(0, 1.42, 0.3)
    secret('brand', yardH, {
      seconds: 9.8,
      cues: [[0.3, () => sound.tune('48:.5 48:.5 55:1', { bpm: 170, voice: 'organ', vol: 0.12 })], ...[1.2, 1.9, 2.6, 3.3].map((s, i): Cue => [s, () => sound.note(41 + i * 2, { voice: 'brass', vol: 0.11, dur: 0.35 })]), ...Array.from({ length: 12 }, (_, i): Cue => [1.4 + i * 0.36, () => sound.hiss({ from: 4200, to: 3200, dur: 0.12, vol: 0.05 })]), [4.2, () => { sound.note(36, { voice: 'organ', vol: 0.16, dur: 1.2 }); sound.note(43, { voice: 'organ', vol: 0.12, dur: 1.2 }) }], [6.5, () => sound.tune('60:.5 67:.5 72:1.5', { bpm: 170, voice: 'brass', vol: 0.1 })]],
      play(t) {
        const rage = hold(t, 0.6, 1, 5.6, 6), hurry = hold(t, 1.2, 1.5, 5.8, 6.2)
        priest.position.y = 0.07 + 0.08 * rage * Math.abs(Math.sin(t * 4.5)); priest.rotation.y = 0.45 * Math.sin(t * 2.2) * rage; priest.rotation.x = 0.2 * rage; fists.forEach((f, i) => { f.rotation.x = -2.6 * rage * (0.75 + 0.25 * Math.sin(t * 9 + i * 2)); f.rotation.z = (i ? 1 : -1) * 0.4 * rage })
        quill.rotation.x = -1.15 * hurry - 0.25 * Math.sin(t * 30) * hurry; quill.rotation.z = -0.35 * hurry; poet.rotation.x = 0.12 * hurry; poet.position.y = 0.03 * hurry * Math.abs(Math.sin(t * 15))
        pages.forEach((p, i) => { const k = part(t, 2 + i * 0.6, 6.4); p.visible = k > 0 && k < 1; const a = i * 1.9 + k * 7, r = 0.42 * Math.sin(Math.PI * k); p.position.set(lerp(0.36, 0.44, k) + Math.cos(a) * r, lerp(0.35, 1.3, k ** 0.7), lerp(0.75, 0.35, k) + Math.sin(a) * r); p.rotation.set(k * 9 + i, a, 0.4) })
        show(oath, pop(part(t, 4, 4.4)) * (1 - ramp(t, 5.7, 6.1))); show(book, pop(part(t, 6.4, 6.9)) * (1 - ramp(t, 9, 9.5)), 1.05); book.rotation.y = 0.35 * Math.sin((t - 6.4) * 1.5); book.position.y = 1.22
      },
      focus: 0.14, look: [0.15, 0.85, 0.35], walk: [[0, 62, 34], [9, 46, 30]], photo: 7.6,
    })

    // ---------- the mountain with a pulse ----------
    const CZ = at(62.181, 7.0), down = V(0.93, 0, 0.37), over = V(-0.37, 0, 0.93), on = (u: number, v: number, lift = 0) => { const x = CZ[0] + over.x * u + down.x * v, z = CZ[1] + over.z * u + down.z * v; return V(x, floor(x, z) + lift, z) }
    const fell = kit.live(root), gash = Array.from({ length: 11 }, (_, i) => on((i - 5) * 0.2, [0.02, 0.06, -0.03, -0.01, 0.07, 0.04, -0.04, 0.03, 0.05, -0.02, 0][i], -0.005)), crackA = kit.live(fell), pulse = kit.live(fell)
    for (let i = 1; i < 11; i++) { const w = Math.sin((i / 11) * Math.PI); kit.rod(crackA, '#1f1c22', gash[i - 1].toArray(), gash[i].toArray(), 0.035 + 0.035 * w); kit.rod(pulse, kit.lit('#ff5a3c'), gash[i - 1].clone().add(V(0.02, 0.05, 0.02)).toArray(), gash[i].clone().add(V(0.02, 0.05, 0.02)).toArray(), 0.055) }
    for (const [i, dv] of [[3, 0.25], [7, 0.3]]) kit.rod(crackA, '#1f1c22', gash[i].toArray(), on((i - 5) * 0.2 + 0.1, dv, 0.02).toArray(), 0.028)
    const eye = on(-0.95, 0.75), dishy = kit.live(fell, eye.x, eye.y, eye.z), dish = kit.live(dishy, 0, 0.42, 0), toCrack = Math.atan2(gash[5].x - eye.x, gash[5].z - eye.z)
    kit.rod(dishy, '#e8ecee', [0, -0.1, 0], [0, 0.42, 0], 0.03); kit.box(dishy, '#e2703a', 0.24, 0.26, 0.2, -0.24, -0.08, 0); kit.lathe(dish, '#ffffff', [[0, 0], [0.12, 0.03], [0.2, 0.1], [0.19, 0.11], [0.1, 0.05], [0, 0.02]]).rotation.x = 1; kit.ball(dish, '#e2453a', 0.03, 0, 0.08, 0.14)
    const pins = [2, 5, 8].map((i) => { const v = gash[i], g = kit.live(fell, v.x - down.x * 0.2, on((i - 5) * 0.2, -0.2).y, v.z - down.z * 0.2); kit.rod(g, '#f4f1ea', [0, -0.05, 0], [0, 0.28, 0], 0.02); kit.ball(g, kit.glow('#ff5a3c', '#ff7a5c'), 0.045, 0, 0.3, 0); return g })
    const beams = pins.map((p) => { const b = kit.live(fell, eye.x, eye.y + 0.44, eye.z); kit.rod(b, kit.lit('#ff3a2e'), [0, 0, 0], p.position.clone().add(V(0, 0.3, 0)).sub(b.position).toArray(), 0.014); return b })
    home('#c8553d', -7.17, -14.44, 1.1, 0.36); home('#f4efe2', -6.75, -15, 1.4, 0.36)
    const flee = (['#e2453a', '#2f7fc0', '#e9b23b', '#5b9a63'] as const).map((c, i) => doll(kit, fell, c, { skirt: i % 2 ? undefined : c })), note = board(kit, fell, 'ONLY A DRILL', 0.3, 0, { ink: '#2f7f4f' }), cat = kit.live(fell); { const p = on(0.9, 0.2); note.position.set(p.x, p.y + 1, p.z); note.rotation.y = 0.8 }
    kit.ball(cat, '#e08a3c', 0.11, 0, 0.12, 0, 0.07, 0.06); kit.ball(cat, '#e08a3c', 0.06, 0.12, 0.2, 0); for (const s of [-1, 1]) kit.cone(cat, '#e08a3c', 0.02, 0.05, 0.12, 0.24, s * 0.03, 4); kit.rod(cat, '#e08a3c', [-0.1, 0.14, 0], [-0.17, 0.32, 0], 0.016)
    const outside: P2[] = [[1.1, 0.5], [1.1, 0.8], [1.38, 0.46], [1.38, 0.76], [1.62, 0.42]] // beside the red house
    const uphill = (k: number, i: number) => on(outside[i][0] + 0.36 * k, outside[i][1] - 0.44 * k, 0.02)
    secret('crack', fell, {
      seconds: 10,
      solo: true, // a real danger that people here live with: a story for a quiet moment, not for a party
      cues: [...[0.4, 0.8, 1.2].map((s, i): Cue => [s, () => sound.note(84 + i * 3, { voice: 'glass', vol: 0.12, dur: 0.15 })]), ...[1.7, 2.3, 2.9].map((s): Cue => [s, () => { sound.note(34, { voice: 'wood', vol: 0.3 }); sound.note(33, { voice: 'wood', vol: 0.2, delay: 0.16 }) }]), ...[3.4, 4.5, 5.6].map((s): Cue => [s, () => { sound.glide(420, 720, { dur: 0.5, vol: 0.08, type: 'triangle' }); sound.glide(720, 420, { dur: 0.5, vol: 0.08, type: 'triangle', delay: 0.5 }) }]), [7.4, () => sound.tune('72:.5 76:.5 79:.5 84', { bpm: 220, voice: 'glass' })]],
      play(t) {
        dish.rotation.y = toCrack + (t > 0 ? 0.6 * Math.sin(t * 1.6) : 0)
        beams.forEach((b, i) => (b.visible = t > 0.4 + i * 0.4 && t < 3.4 && Math.sin(t * 24) > -0.6))
        pulse.visible = t > 1.5 && t < 7.2; const beat = Math.max(0, Math.sin((t - 1.6) * 10.5)); pulse.position.y = 0.025 * beat
        flee.forEach((f, i) => { const k = ramp(t, 3.6 + [0, 0.45, 0.15, 0.6][i], 6.4 + [0, 0.45, 0.15, 0.6][i]), run = k > 0 && k < 1, v = uphill(k, i); show(f, hold(t, 3.3, 3.6, 9.2, 9.7), 1.1); f.position.copy(v); f.position.y += run ? 0.07 * Math.abs(Math.sin(t * 13 + i)) : t > 7.4 ? 0.12 * Math.abs(Math.sin(t * 7 + i)) : 0; f.rotation.y = run ? Math.atan2(-down.x, -down.z) + 0.6 : Math.atan2(down.x, down.z) - 0.3 })
        // The cat is first, as always.
        const ck = ramp(t, 3.4, 5.4); show(cat, hold(t, 3.3, 3.5, 9.2, 9.7), 1.3); cat.position.copy(uphill(ck, 4)); cat.rotation.y = ck < 1 ? 2.4 : -0.6
        show(note, pop(part(t, 7.3, 7.7)) * (1 - ramp(t, 9.2, 9.7)))
      },
      focus: 0.193, look: [CZ[0] + down.x * 0.5 + over.x * 0.35, 1.45, CZ[1] + down.z * 0.5 + over.z * 0.35], walk: [[0, 44, 38], [9, 24, 32]], photo: 2.2,
    })

    // High up: tarns, and summer farms.
    for (const { x, z, w, y } of tarns) kit.area(root, kit.water('#3a86a8', '#a9dde8'), Array.from({ length: 7 }, (_, i): P2 => [x + w * (0.85 + 0.3 * dice(i, w)) * Math.cos((i * TAU) / 7), z + w * 0.7 * (0.85 + 0.3 * dice(w, i)) * Math.sin((i * TAU) / 7)]), { y: y - 0.005, h: 0.02 })
    for (const [x, z] of farms) for (const [dx, w] of [[0, 0.32], [FARM, 0.24]]) cabin(root, [x + dx, z], height(x + dx, z), 0.2 + dx, w)

    // ---------- woods ----------
    const lanes = [...main.getSpacedPoints(150), ...winding.getSpacedPoints(120), ...new T.CatmullRomCurve3(river.map(([x, z]) => V(x, 0, z))).getSpacedPoints(80)], stages: P3[] = [[skage.at[0], skage.at[1], 1.25], [knivs.at[0], knivs.at[1], 1.2], [blom.at[0], blom.at[1], 0.9], [11.2, 0.6, 2.2], [13.1, -1.4, 1.6], [summit[0], summit[1], 1.4], [CZ[0], CZ[1], 2.3], [HX, HZ + 0.8, 2.7], [13, 1.2, 1], [P(HS, 1.4)[0], P(HS, 1.4)[1], 0.75], [P(0, -1.5)[0], P(0, -1.5)[1], 1.35], [lookout[0], lookout[1], 0.6], [9.35, 0.75, 1], [9.75, 1.9, 0.75], [3.9, -5.6, 1.1]]
    const bare = (x: number, z: number) => { const h = height(x, z), m = land.metres(x, z); return h < 0.13 || m > 720 || Math.hypot(x, z) > R - 0.7 || stages.some(([a, b, r]) => Math.hypot(x - a, z - b) < r) || homes.some(([a, b]) => Math.hypot(x - a, z - b) < 0.42) || lanes.some((v) => Math.hypot(v.x - x, v.z - z) < 0.24) || Math.abs(height(x + 0.15, z) - height(x - 0.15, z)) + Math.abs(height(x, z + 0.15) - height(x, z - 0.15)) > 0.62 }
    for (const [x, z, r, n, seed] of [[11, 3.6, 3.4, 90, 3], [8, -4.8, 3, 80, 4], [6, -0.6, 3.6, 80, 5], [-3.5, 0, 4, 80, 6], [-8, 2.5, 4.5, 110, 7], [-15.5, 6, 4.6, 130, 8], [-12, -3, 5, 110, 9], [-7, -9.5, 5, 100, 10], [-1, -13, 5, 80, 11], [3, -9, 4, 70, 12], [-9, 12, 5.5, 110, 13], [6.5, 9, 5, 70, 14]] as [number, number, number, number, number][]) { kit.forest(root, x, z, r, n, { height, skip: bare, size: 0.42, seed }); kit.forest(root, x, z, r, Math.round(n / 7), { height, skip: bare, size: 0.42, seed: seed + 40, kind: (p, a, b, h, y) => kit.tree(p, a, b, h, y, dice(a, b) > 0.5 ? '#83b45a' : '#6fa653') }) }
    for (const [x, z, t] of [[10.35, 3.4, 0.5], [10.95, 3.35, 2], [11.3, 3.45, 1.2], [-7.97, 10.72, 0.8], [-7.53, 11.1, 2.6]]) { const s = sheep(kit, root, 0.75); s.position.set(x, floor(x, z), z); s.rotation.y = t }

    // ---------- everyday life ----------
    // The ferry between Hellesylt and Geiranger, turning round at both ends. It waits when somebody else needs the fjord.
    const route = P2curve([[-18.3, 1.15], [-16.5, -0.2], [-13.6, -2.1], [-10.3, -1.2], [-7.4, 1.2], ...fairway.slice(0, 11), [7.75, -2.35], [8.5, -1.5], [9.15, -1.08], [9.68, -0.9]]), mv = ships.carFerry(kit, kit.live(root), 'Geiranger–Hellesylt', 1.16), LAP = 150; let sail = 40, seen = 1
    // Kayaks and a fast boat in the bay below Homlong, a camper on the road, gulls behind the ship.
    const paddlers = ['#e8873a', '#5fbf8a', '#e2453a'].map((c, i) => { const g = kit.live(root); kit.ball(g, c, 0.24, 0, 0.02, 0, 0.035, 0.045); kit.cone(g, '#e9b23b', 0.045, 0.1, 0, 0.03, 0, 7); kit.ball(g, '#f0c09a', 0.032, 0, 0.15, 0); const blade = kit.live(g, 0.05, 0.1, 0); kit.rod(blade, '#f4efe2', [0, 0, -0.17], [0, 0, 0.17], 0.008); return { g, blade, i } })
    const camper = kit.live(root); kit.box(camper, '#f7f8f8', 0.36, 0.2, 0.18, -0.03, 0.05, 0); kit.box(camper, '#f7f8f8', 0.1, 0.1, 0.17, 0.19, 0.05, 0); kit.box(camper, kit.window, 0.05, 0.08, 0.17, 0.17, 0.13, 0); kit.box(camper, '#e8873a', 0.37, 0.025, 0.185, -0.03, 0.12, 0); let road = 0.15, gone = 0
    const gulls = [0, 1, 2].map((i) => kit.gull(root, 0, 0, 0, 0.75 - i * 0.08)), clouds = [[-3, 6.6, -15, 1.2], [10, 7, -14.5, 1], [-15.5, 7.5, -9.5, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s))
    every((t, dt) => {
      const where = (sail % LAP) / LAP, back = where > 0.5, raw = back ? 2 - where * 2 : where * 2, k = ramp(raw, 0, 1), v = route.getPointAt(k), d = route.getTangentAt(k), wait = busy.has('sisters') || busy.has('ladder') || busy.has('hay') || busy.has('village') || busy.has('photo')
      if (!wait) sail += dt; seen += (+!(wait && v.x > -2.5) - seen) * Math.min(1, dt * 5); mv.visible = seen > 0.03; mv.scale.setScalar(0.95 * Math.max(0.01, seen)); mv.position.set(v.x, 0.008 * Math.sin(t * 2), v.z); head(mv, d.x, d.z) // both ends are the bow
      paddlers.forEach(({ g, blade, i }) => { const a = t * 0.12 + (i * TAU) / 3, u = 0.78 * Math.cos(a), v = 0.17 * Math.sin(a), du = -0.78 * Math.sin(a), dv = 0.17 * Math.cos(a); g.position.set(6.02 + 0.89 * u - 0.46 * v, 0.01, -3.1 + 0.46 * u + 0.89 * v); head(g, 0.89 * du - 0.46 * dv, 0.46 * du + 0.89 * dv); // clear of the ferry
        blade.rotation.x = 0.5 * Math.sin(t * 3 + i) })
      if (!busy.has('race')) road = (road + dt * 0.006) % 2; gone += (+busy.has('race') - gone) * Math.min(1, dt * 6); const k2 = road % 1, going = part(k2, 0, 0.98); drive(camper, main, 0.14 + 0.8 * (road > 1 ? 1 - going : going), Math.PI * (+(road > 1) + ramp(k2, 0.98, 1))); camper.visible = gone < 0.97; camper.scale.setScalar(Math.max(0.01, 1 - gone))
      gulls.forEach((g, i) => { const a = t * (0.5 + i * 0.07) + i * 2.1, r = 1 + i * 0.25; g.position.set(9 + Math.cos(a) * r, 1.6 + i * 0.25 + 0.1 * Math.sin(t + i), -1.9 + Math.sin(a) * r); g.rotation.y = -a - Math.PI / 2; g.flap(t * 7 + i) })
      clouds.forEach((c, i) => (c.position.x += dt * 0.05 * (i % 2 ? 1 : -1) * Math.cos(t * 0.05)))
    })
  },
})
/** A smooth line over flat water. */
function P2curve(points: P2[]) { return new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z))) }

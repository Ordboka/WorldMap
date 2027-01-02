import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, follow, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ICE, county, hush, lay, season, track } from '../stage'

export const title = 'One spoonful'
const AT: [number, number] = [8.25, 13.35], WIDE = 7.1, SEA = 0.05

export default defineFinale({
  text: 'The small fish with the famous orange roe may be caught here for five weeks each autumn, by boats that trawl in pairs, from Sunday to Thursday and only between six and four. There are 35 licences. After that the sea has the rest of the year off.',
  source: 'https://www.msc.org/media-centre/news-opinion/news/2020/02/25/traditional-and-sustainable-sweden-s-caviar-of-kalix',

  // Autumn off Kalix. A woman stands on the jetty with a slice of fried bread and waits. The fleet comes out between the islands and lays its nets, and there is nothing to see. Then everybody pulls at once, up come the orange floats, and they are the name. Out of the whole bay comes one spoonful. A gull takes it. And from above, the rest of the name looks exactly like more of the same.
  show(stage) {
    const { kit, root, sound, target } = stage, GO = 1.5, LAID = 6, CATCH = 6.5, LAND = 8.2, SPOON = 9.6, THIEF = 10.6, FLOCK = 11.6, END = 15.9
    hush(stage); away(root, target('icehotel')); const map = county(stage), clock = { value: 0 }, turn = { value: 0 }
    const leaves = season(stage, map, clock, turn, ['#a8862f', '#b5602c', '#d0a048', '#f0b020'], { gone: map.aside((x, z, kind) => (kind === ICE ? 0.05 * z - 0.4 : Math.hypot(x - 8.1, z - 10.5) < 0.75 ? 0 : -1)) })
    const name = onLand(stage, 'NORR\nBOTTEN', () => SEA, { at: AT, wide: WIDE }), S = name.size

    // ---------- the jetty ----------
    const DECK = 0.2, J = V(8.1, DECK, 10.95), jetty = kit.group(root, J.x, 0, J.z); for (let i = 0; i < 13; i++) kit.box(jetty, ['#a88a68', '#b59773', '#9c7f5f'][i % 3], 0.085, 0.03, 0.5, -0.55 + i * 0.092, DECK - 0.03, -0.16); for (const x of [-0.5, 0, 0.5]) for (const z of [-0.36, 0.05]) kit.disk(jetty, '#6f5844', 0.03, 0.34, x, -0.12, z, 0.03, 8); for (let i = 0; i < 9; i++) kit.box(jetty, ['#a88a68', '#9c7f5f'][i % 2], 0.26, 0.03, 0.085, -0.1, DECK - 0.03, -0.46 - i * 0.092)
    const cook = kit.live(root), c0 = doll(kit, cook, '#3f78b5', { trousers: '#2f3a4a', scarf: '#f4f1ea', skirt: '#2f5a86' }), arms = [-1, 1].map((s) => limb(kit, c0, '#3f78b5', s)); kit.box(c0, '#ffffff', 0.13, 0.22, 0.02, 0, 0.1, 0.1); cook.position.set(J.x - 0.02, DECK, J.z - 0.18); cook.scale.setScalar(0.72)
    const table = kit.group(root, J.x + 0.36, DECK, J.z - 0.2); kit.box(table, '#8a6a4c', 0.26, 0.17, 0.2); kit.box(table, '#e9ecee', 0.28, 0.015, 0.22, 0, 0.17, 0); const bowl = kit.live(table, 0, 0.185, 0); kit.lathe(bowl, '#b9743c', [[0, 0], [0.06, 0], [0.1, 0.06], [0.092, 0.06], [0.055, 0.012]], 0, 0, 0, 16)
    const toast = kit.live(root); kit.box(toast, '#b06d2f', 0.2, 0.028, 0.16); kit.box(toast, '#e6b36a', 0.175, 0.012, 0.135, 0, 0.022, 0); kit.ball(toast, '#fffaf0', 0.05, 0, 0.036, 0, 0.016); const roe = new T.MeshStandardMaterial({ color: '#ff6f0a', roughness: 0.25, emissive: '#d23c00', emissiveIntensity: 0.3 }), heap = kit.live(toast, 0, 0.05, 0); for (let i = 0; i < 16; i++) kit.ball(heap, roe, 0.017, 0.035 * Math.cos(i * 2.4) * Math.sqrt(i / 16), 0.022 * (1 - i / 16), 0.035 * Math.sin(i * 2.4) * Math.sqrt(i / 16));
    const spoon = kit.live(root); kit.rod(spoon, '#c9cdd0', [0, 0, 0], [0.13, 0.03, 0], 0.008); kit.ball(spoon, '#c9cdd0', 0.028, -0.015, 0, 0, 0.012); const load = kit.ball(kit.live(spoon), roe, 0.022, -0.015, 0.012, 0)

    // ---------- the fleet ----------
    const HULL = ['#2f6fae', '#c8402f', '#3f7a5c', '#e2a93a', '#33508a', '#8a3a3a'], teams = [[0, 1], [2, 3], [5], [6], [7, 8], [9, 10]], homes: [number, number][] = [[5.9, 11.3], [6.9, 10.9], [5.0, 12.2], [9.4, 10.8], [10.4, 10.75], [11.9, 10.6]]
    const boats = teams.map((ls, i) => {
      const g = kit.live(root), hull = kit.boat(g, 0, 0, { color: HULL[i], len: 0.62, cabin: '' }); kit.box(hull, '#f4f1ea', 0.13, 0.13, 0.13, 0.07, 0.06, 0); kit.box(hull, kit.window, 0.135, 0.045, 0.11, 0.075, 0.125, 0); kit.box(hull, HULL[i], 0.16, 0.015, 0.15, 0.07, 0.19, 0); kit.rod(hull, '#e9ecee', [-0.12, 0.05, 0], [-0.12, 0.34, 0], 0.008); kit.rod(hull, '#e9ecee', [-0.12, 0.32, 0], [-0.27, 0.2, 0], 0.006); kit.ball(hull, kit.lit('#fff3c0'), 0.016, -0.12, 0.35, 0)
      const d = doll(kit, g, '#f2c21f', { hat: '#f2c21f', trousers: '#e0a818' }); d.position.set(-0.14, 0.05, 0); d.scale.setScalar(0.42); d.rotation.y = -Math.PI / 2; const a = limb(kit, d, '#f2c21f', 1)
      const own = name.strokes.filter((s) => ls.includes(s.letter)), line = pen(own, 0), f = own[0].at(0), first = name.put(f.x, f.y), h = homes[i], out = lay([[h[0], h[1]], [lerp(h[0], first.x, 0.5) + (i % 2 ? 0.35 : -0.3), lerp(h[1], first.z, 0.5)], [first.x, first.z]], () => SEA), pts = [...out]; for (let k = 0.05; k < line.long; k += 0.05) { const p = line.at(k); pts.push(name.put(p.x, p.y).setY(SEA)) }
      const way = track(pts), n = way.far[out.length - 1], from = GO + 0.18 * i, to = LAID - 0.22 * ((i * 5) % 6), when = (q: number) => { let lo = from, hi = to; for (let e = 0; e < 22; e++) { const m = (lo + hi) / 2; if (far(m) < q) lo = m; else hi = m } return lo }, far = (t: number) => way.long * pace(t, from, to, 0.08); return { g, d, a, own, line, way, n, far, when, i }
    })
    // Whoever has finished gets off the writing.
    const CLEAR = [[0, 0.24], [0, 0], [-0.1, 0.32], [0, 0.32], [0, 0.34], [0.36, 0.1]].map(([x, z], i) => [x, z, LAID - 0.22 * ((i * 5) % 6)])
    // The one with the catch comes in.
    const last = boats[1], e1 = last.way.at(last.way.long), home2 = track(lay([[e1.x, e1.z], [e1.x + 0.35, e1.z - 0.7], [9.6, 11.15], [8.85, 11.17], [8.35, 11.2]], () => SEA))

    // ---------- floats, as round and as orange as what everybody is after ----------
    const floats = boats.flatMap(({ own, i }) => own.flatMap((s, k) => dots([s], 0.058).flatMap((d, j, all) => [-1, 0, 1].map((o) => ({ p: name.put(d.x - Math.sin(d.turn) * o * 0.05, d.y + Math.cos(d.turn) * o * 0.05).setY(SEA + (o ? 0 : 0.02)), at: CATCH + 0.02 * ((j * 7) % 12), i }))))), beads = crowd(root, new T.IcosahedronGeometry(0.036 * S, 2), floats.length, roe); beads.mesh.castShadow = true
    const fish = crowd(root, mould((g) => { kit.ball(g, '#dfe9ee', 0.12, 0, 0, 0, 0.036, 0.022); kit.ball(g, '#7f97a8', 0.1, 0, 0.014, 0, 0.026, 0.018); kit.cone(g, '#a9bac6', 0.035, 0.06, -0.15, 0, 0, 4).rotation.z = -Math.PI / 2 }), 150), shoal = Array.from({ length: 150 }, (_, i) => { const f = floats[Math.floor(dice(i, 1) * floats.length)]; return { p: f.p, i } })
    const wakes = crowd(root, mould((g) => { for (const s of [-1, 1]) { const b = kit.box(g, '#ffffff', 0.3, 0.004, 0.022, -0.38, 0, s * 0.09); b.rotation.y = s * 0.3 } }), 7, new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.75, depthWrite: false }))

    // ---------- those who were not invited ----------
    const flock = Array.from({ length: 24 }, (_, i) => { const g = kit.live(root), b = kit.gull(g, 0, 0, 0, 1); kit.ball(g, '#ffffff', 0.12, 0, -0.01, 0, 0.08, 0.09); const f = floats[Math.floor(((i + 0.5) / 24) * floats.length)]; g.scale.setScalar(i ? 0.72 : 0.95); return { g, b, to: f.p.clone().setY(SEA + 0.13), i } }), O = name.strokes.find((s) => s.letter === 1)!.at(0.5), perch = name.put(O.x, O.y).setY(SEA + 0.17)

    const p = V(), w = V(), q = new T.Quaternion(), e = new T.Euler(), ALL: [number, number, number] = [AT[0] + 0.1, 0.2, AT[1] - 1.5], quay: [number, number, number] = [J.x + 0.08, DECK + 0.24, J.z - 0.38]
    const RUN = ['72:.5 76:.5 79:.5 76:.5', '74:.5 77:.5 81:.5 77:.5', '76:.5 79:.5 84:.5 79:.5', '74:.5 79:.5 83:.5 79:.5'], cry = (at: number, hi = 1250): Cue => [at, () => { sound.glide(hi, hi * 0.6, { dur: 0.22, type: 'triangle', vol: 0.08 }); sound.glide(hi, hi * 0.6, { dur: 0.22, delay: 0.27, type: 'triangle', vol: 0.06 }) }]
    return {
      seconds: END,
      cues: [
        ...beat(0.1, 0.12, 12, () => sound.hiss({ from: 3000, to: 2200, dur: 0.08, vol: 0.03 })), [0.7, () => sound.tune('57:1 57:.5', { bpm: 170, voice: 'brass', vol: 0.05 })], ...beat(GO, 0.17, 27, (i) => sound.note(i % 2 ? 36 : 40, { voice: 'wood', dur: 0.07, vol: 0.1 })), ...beat(GO + 0.4, 0.95, 5, (i) => { sound.tune(RUN[i % 4], { bpm: 126, voice: 'glass', vol: 0.07 }); sound.tune(['48:1 55:1', '50:1 57:1', '48:1 55:1', '43:1 55:1'][i % 4], { bpm: 126, voice: 'wood', vol: 0.12 }) }),
        [CATCH, () => { sound.hiss({ from: 900, to: 2600, dur: 0.7, vol: 0.17 }); sound.tune('79:.5 84:.5 88:1', { bpm: 280, voice: 'glass', vol: 0.09 }) }], ...beat(CATCH + 0.1, 0.07, 12, (i) => sound.note(76 + ((i * 7) % 12), { voice: 'glass', dur: 0.06, vol: 0.04 })), [CATCH + 1, () => sound.tune('57:1 57:.5', { bpm: 170, voice: 'brass', vol: 0.05 })], ...beat(LAND, 0.09, 9, (i) => sound.note(50 - i, { voice: 'wood', dur: 0.06, vol: 0.12 })),
        [SPOON, () => sound.note(95, { voice: 'bell', dur: 1.3, vol: 0.14 })], cry(THIEF - 0.75), [THIEF, () => { sound.hiss({ from: 1800, to: 700, dur: 0.25, vol: 0.18 }); sound.glide(700, 320, { dur: 0.35, type: 'triangle', vol: 0.1 }) }], cry(FLOCK, 1350), cry(FLOCK + 0.7, 1100), cry(FLOCK + 1.2, 1400), cry(FLOCK + 1.7, 1200), ...beat(FLOCK + 1.6, 0.11, 22, (i) => sound.note(60 + ((i * 5) % 9), { voice: 'wood', dur: 0.04, vol: 0.09 })), chord(sound, FLOCK + 1.5, [48, 60, 64, 67, 72], { dur: 2.8 }), [FLOCK + 1.5, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 240, voice: 'brass', vol: 0.06 })],
      ],
      shots: [
        { at: 0, pitch: 27, near: 0.095, target: quay }, { at: GO, pitch: 27, near: 0.1, target: quay }, ...follow((t) => boats[0].way.at(boats[0].far(t)), GO + 0.9, 3.7, (t) => ({ pitch: lerp(30, 40, part(t, GO, 3.7)), near: lerp(0.16, 0.24, part(t, GO, 3.7)), off: [lerp(0.6, 1.6, part(t, GO, 3.7)), 0, 0] })), { at: 5.1, pitch: 46, near: 0.35, target: ALL }, { at: CATCH + 0.7, pitch: 46, near: 0.35, target: ALL },
        { at: LAND, pitch: 27, near: 0.095, target: quay }, { at: THIEF + 0.15, pitch: 26, near: 0.085, target: quay }, { at: FLOCK + 0.4, pitch: 38, near: 0.2, target: [perch.x + 0.5, 0.2, perch.z - 0.3] }, { at: FLOCK + 1.9, pitch: 46, near: 0.34, target: ALL }, { at: END, pitch: 45, near: 0.35, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#86aed0', '#ffd49a'], sun: '#ffd08c', much: 0.75 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.value = t; turn.value = ramp(t, 0, 0.9); leaves(t)
        boats.forEach(({ g, d, a, way, far, i }) => { let s = far(t), r = way.turn(s, 0.2); way.at(s, p); if (i === 1 && t > CATCH + 0.4) { const k = ramp(t, CATCH + 0.4, LAND - 0.1); s = home2.long * k; home2.at(s, p); r = home2.turn(s, 0.25) } else if (i !== 1) { const k = ramp(t, far(t) > way.long - 0.01 ? CLEAR[i][2] : 99, CLEAR[i][2] + 0.9); p.x += CLEAR[i][0] * k; p.z += CLEAR[i][1] * k } g.position.copy(p); g.position.y = 0.07 + 0.012 * Math.sin(t * 2.6 + i); g.rotation.set(0.05 * Math.sin(t * 2 + i), r, 0.03 * Math.sin(t * 2.4 + i)); const joy = hold(t, CATCH, CATCH + 0.2, CATCH + 1.2, CATCH + 1.5) + 0.8 * hold(t, FLOCK + 0.5, FLOCK + 0.8, END, END + 1); a.rotation.x = -0.6 - 0.5 * Math.sin(t * 9 + i) * (t < LAID ? 1 : 0) - 1.9 * Math.min(1, joy) + 0.3 * joy * Math.sin(t * 12); d.position.y = 0.05; const moving = i === 1 && t > CATCH + 0.4 ? hold(t, CATCH + 0.4, CATCH + 0.7, LAND - 0.4, LAND - 0.1) : hold(t, GO + 0.18 * i, GO + 0.18 * i + 0.4, LAID - 1.2, LAID - 0.9); wakes.put(i, w.copy(p).setY(0.035), q.setFromAxisAngle(V(0, 1, 0), r), 0.8 * moving) }); wakes.put(6, w, q, 0); wakes.send()
        floats.forEach(({ p: at, at: when }, k) => { const b = part(t, when, when + 0.2); w.copy(at); w.y += 0.012 * Math.sin(t * 2.2 + at.x * 2 + at.z * 1.3) + 0.05 * hop(t, when, when + 0.25) + 0.05 * hop(t, CATCH + 0.02 * (k % 12), CATCH + 0.35 + 0.02 * (k % 12)); beads.put(k, w, q.identity(), pop(b) * (b > 0 ? 1 : 0)) }); beads.send()
        // Everything the sea has.
        shoal.forEach(({ p: at, i }) => { const go = CATCH + 0.5 * dice(i, 2), f = part(t, go, go + 0.65), to = last.g.position, late = i < 26, f2 = part(t, LAND + 0.02 * i, LAND + 0.35 + 0.02 * i); if (late && t > LAND) { p.lerpVectors(w.copy(to).add(V(0, 0.12, 0)), V(J.x + 0.36 + 0.05 * (dice(i, 5) - 0.5), DECK + 0.23, J.z - 0.2), f2); p.y += 0.3 * hop(f2, 0, 1); fish.put(i, p, q.setFromEuler(e.set(0, i, f2 * 6)), f2 < 1 ? 0.75 : 0); return } p.copy(at); p.x += (dice(i, 3) - 0.5) * 0.3 * f; p.y = SEA - 0.05 + 0.5 * (0.6 + 0.6 * dice(i, 4)) * hop(f, 0, 1); fish.put(i, p, q.setFromEuler(e.set(0, i * 2.4, 1.2 - 2.4 * f)), f > 0 && f < 1 ? 1 : 0) }); fish.send()
        // All that, for this.
        const dip = hold(t, SPOON - 0.9, SPOON - 0.7, SPOON - 0.55, SPOON - 0.35), rob = part(t, THIEF, THIEF + 0.01), proud = hold(t, SPOON + 0.1, SPOON + 0.3, THIEF, THIEF + 0.05), mad = hold(t, THIEF + 0.1, THIEF + 0.3, FLOCK + 1.4, FLOCK + 1.8); cook.rotation.y = lerp(lerp(0.25, 0.75, ramp(t, LAND - 0.4, LAND)), -0.5, ramp(t, THIEF, THIEF + 0.25)); cook.position.y = DECK + 0.07 * Math.abs(Math.sin(t * 13)) * mad; c0.rotation.x = 0.12 * dip
        arms[0].rotation.x = -1.35 - 0.5 * proud - 1.5 * mad + 0.5 * mad * Math.sin(t * 17); arms[1].rotation.x = -0.4 - 1.0 * ramp(t, SPOON - 1.2, SPOON - 0.9) * (1 - ramp(t, SPOON + 0.2, SPOON + 0.5)) - 2.1 * mad + 0.5 * mad * Math.sin(t * 17 + 2)
        p.set(-0.1, 0.27 + 0.09 * proud, 0.23).multiplyScalar(0.72).applyEuler(e.set(0, cook.rotation.y, 0)).add(cook.position); heap.visible = t > SPOON - 0.02; heap.scale.setScalar(pop(part(t, SPOON - 0.02, SPOON + 0.2))); spoon.visible = t > SPOON - 1.1 && t < SPOON + 0.45; w.copy(table.position).add(V(0, 0.24, 0)); spoon.position.lerpVectors(w, p, ramp(t, SPOON - 0.5, SPOON - 0.08)); spoon.position.y += 0.07 + 0.08 * hop(t, SPOON - 0.5, SPOON - 0.08) - 0.03 * dip; load.visible = t > SPOON - 0.65 && t < SPOON
        flock.forEach(({ g, b, to, i }) => {
          if (!i) { const come = ramp(t, THIEF - 1, THIEF), go = ramp(t, THIEF, FLOCK + 0.3); if (t < THIEF) g.position.lerpVectors(V(J.x - 3, 2.2, J.z - 1.6), V(p.x - 0.12, p.y + 0.1, p.z), come); else { g.position.lerpVectors(V(p.x - 0.12, p.y + 0.1, p.z), perch, go); g.position.y += 0.9 * hop(go, 0, 1) } g.visible = t > THIEF - 1; g.rotation.y = t < THIEF ? -0.4 : lerp(0.4, -1.1, go); b.flap(go < 1 ? t * 17 : Math.PI + 0.001); g.rotation.z = go >= 1 ? -0.4 * Math.abs(Math.sin(t * 12)) : 0; if (rob) { toast.position.copy(g.position).add(V(0.16 * Math.cos(g.rotation.y), go < 1 ? -0.05 : -0.1, -0.16 * Math.sin(g.rotation.y))); toast.rotation.set(0, g.rotation.y, 0) } return }
          const from = FLOCK - 0.3 + 1.1 * dice(i, 1), k = ramp(t, from, from + 1.1), a = dice(i, 2) * 6.3; g.visible = t > from; g.position.set(to.x + 5 * Math.cos(a) * (1 - k), to.y + 3.2 * (1 - k), to.z - Math.abs(4 * Math.sin(a)) * (1 - k)); g.rotation.set(0, k < 1 ? a + Math.PI * (Math.sin(a) > 0 ? 0 : 1) : a, k >= 1 ? -0.55 * Math.max(0, Math.sin(t * 11 + i * 2)) : 0); b.flap(k < 1 ? t * 16 + i : Math.PI + 0.001)
        })
        if (!rob) { toast.position.copy(p); toast.rotation.set(0, cook.rotation.y, 0) }
      },
    }
  },
})

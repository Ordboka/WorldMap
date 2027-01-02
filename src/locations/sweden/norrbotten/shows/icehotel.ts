import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, follow, mould, onLand } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { nearest } from '../../land'
import { ground } from '../ground'
import { ICE, county, hush, repaint, ribbon, track } from '../stage'

export const title = 'The bed has left the hotel'
const AT: [number, number] = [9.2, 14.05], YAW = 32, WIDE = 10.7

export default defineFinale({
  text: 'In 1693 a merchant called Olof Ahlbom wrote down on which spring day the ice on the Torne broke up. Others have gone on doing it ever since. So we know that the river wakes up earlier and earlier, and the people who study the climate are very grateful to him.',
  source: 'https://physicstoday.aip.org/news/ancient-japanese-and-finnish-ice-records-yield-insights-into-climate-change',

  // Spring comes to the Icehotel while the last guest is still asleep. The hotel melts, the ice on the real Torne breaks up from the hotel to the sea, and all of it floats down through the county and becomes the name in the bay. The O has a gap. The bed fits exactly.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, CRACK = 1.7, FLOW = 2.5, WRITTEN = 10, DOCK = 10.9, WAKE = 12, SERVE = 13.6, BACK = 15.7, END = 19
    hush(stage); const land = ground(), river = land.way('torne'), H = land.spot('icehotel'), D0 = 8.6, BED = nearest(river, { x: 1.55, z: -6.6 }), MOUTH = river.long - 0.35, RAD = (YAW * Math.PI) / 180
    const map = county(stage), clock = { value: 0 }; repaint(stage, map, clock, {}, { gone: map.aside((x, _, kind) => (kind === ICE ? FLOW + 0.4 + (19 - x) * 0.12 : -1)) })
    const hotel = target('icehotel'), copy = hotel.clone(true); away(root, hotel); copy.userData.live = true; copy.name = 'the hotel'; root.add(copy)

    // ---------- the river, wide with melted snow ----------
    const stream = track(Array.from({ length: Math.round((river.long - 1.05 - D0) / 0.1) }, (_, i) => { const p = river.at(D0 + i * 0.1); return V(p.x, Math.max(0.04, p.y + 0.055), p.z) })), flood = ribbon(root, stream, 0.2, new T.MeshStandardMaterial({ color: '#2a6f94', roughness: 0.3, side: T.DoubleSide }))
    const name = onLand(stage, 'NORRBOTTEN', () => 0.05, { at: AT, wide: WIDE, yaw: YAW }), S = name.size, O = name.strokes.find((s) => s.letter === 5)!, gapAt = O.at(0)
    // Between the floes and all around them the sea is open and dark.
    const open = new T.MeshStandardMaterial({ color: '#1f6890', roughness: 0.35, side: T.DoubleSide }), leads = name.strokes.map((s) => { const n = Math.ceil(s.long / 0.03), w = track(Array.from({ length: n + 1 }, (_, k) => { const p = s.at(k / n); return name.put(p.x, p.y, -0.012) })), r = ribbon(root, w, 0.165 * S, open), caps = [0, 1].map((k) => { const p = s.at(k), c = new T.Mesh(new T.CircleGeometry(0.165 * S, 18).rotateX(-Math.PI / 2), open); c.position.copy(name.put(p.x, p.y, -0.0125)); c.userData.keep = c.userData.ghost = true; root.add(c); return c }); return { r, w, caps, s } })

    // ---------- every floe has a place on the frozen river, and later one in the name ----------
    const goals = name.strokes.flatMap((s) => { const n = Math.max(1, Math.round(s.long / 0.105)); return Array.from({ length: n }, (_, k) => { const f = (k + 0.5) / n, p = s.at(f), w = s.way(f); return [-1, 1].map((o) => ({ x: p.x - w.y * o * 0.045, y: p.y + w.x * o * 0.045, letter: s.letter })) }).flat() }).filter((g) => g.letter !== 5 || Math.hypot(g.x - gapAt.x, g.y - gapAt.y) > 0.17).sort((a, b) => a.x + 0.12 * a.y - b.x - 0.12 * b.y)
    const N = goals.length, LONG = MOUTH - D0, p = V(), w = V(), floes = goals.map((g, i) => { const d = LONG * (1 - (i + 0.5) / N), side = ((i % 3) - 1) * 0.115 + 0.03 * (dice(i, 1) - 0.5), to = name.put(g.x, g.y, 0.01).clone(), sea = to.distanceTo(V(river.at(MOUTH).x, 0.05, river.at(MOUTH).z)), start = FLOW - 0.5 + (i / N) * 1.4 + 0.2 * dice(i, 2); return { d, side, to, sea, start, stop: 0, spin: (dice(i, 3) - 0.5) * 9, size: 0.94 + 0.3 * dice(i, 4), i } })
    for (const f of floes) f.stop = lerp(5.6, WRITTEN, (f.i / N) ** 0.9) + 0.25 * dice(f.i, 5)
    const pans = crowd(root, mould((g) => { kit.disk(g, '#8fc9e2', 0.088 * S, 0.05, 0, -0.03, 0, 0.084 * S, 7); kit.disk(g, '#ffffff', 0.084 * S, 0.016, 0, 0.02, 0, 0.079 * S, 7) }), N); pans.mesh.castShadow = true
    /** Where something is that has come `m` far, from its place on the river to its place in the sea. */
    const drift = (d: number, side: number, to: T.Vector3, sea: number, m: number, out: T.Vector3) => { const r = LONG - d; if (m < r) { const a = river.at(D0 + d + m); return out.set(a.x - a.dz * side, Math.max(0.05, a.y + 0.075), a.z + a.dx * side) } const a = river.at(MOUTH), k = Math.min(1, (m - r) / sea); out.set(a.x - a.dz * side, 0.06, a.z + a.dx * side).lerp(to, k); const bow = Math.sin(k * Math.PI) * 0.1 * sea; out.x += bow * Math.sin(RAD) * 0.6; out.z += bow * Math.cos(RAD) * 0.6; return out }

    // ---------- the guest ----------
    const raft = kit.live(root), R = 0.27; kit.disk(raft, '#8fc9e2', R, 0.06, 0, -0.03, 0, R * 0.96, 9); kit.disk(raft, '#ffffff', R * 0.97, 0.014, 0, 0.028, 0, R * 0.93, 9); kit.box(raft, '#a9dcf2', 0.46, 0.07, 0.24, 0, 0.035, 0); kit.box(raft, '#d8f1fa', 0.05, 0.17, 0.26, -0.235, 0.035, 0); kit.ball(raft, '#a99680', 0.2, 0.01, 0.105, 0, 0.022, 0.12); kit.ball(raft, '#ffffff', 0.06, -0.16, 0.125, 0, 0.03, 0.08)
    const guest = kit.live(raft); kit.lathe(guest, '#d8402f', [[0, 0], [0.085, 0.015], [0.11, 0.13], [0.115, 0.3], [0.08, 0.4]], 0, 0, 0, 14); kit.ring(guest, '#f4efe3', 0.095, 0.022, 0, 0.375, 0).rotation.x = Math.PI / 2; const head = kit.live(guest, 0, 0.45, 0), lids = kit.live(head), eyes = kit.live(head); kit.ball(head, '#f0c09a', 0.09); for (const s of [-1, 1]) { kit.ball(eyes, '#241d2b', 0.014, s * 0.034, 0.005, 0.084); kit.box(lids, '#7a4a3c', 0.034, 0.008, 0.01, s * 0.034, 0, 0.087) } kit.cone(head, '#3f78b5', 0.092, 0.17, 0, 0.03, -0.012, 12).rotation.x = -0.35; kit.ball(head, '#ffffff', 0.03, 0, 0.19, -0.075); guest.scale.setScalar(0.8)
    const zz = [0, 1, 2].map((i) => { const g = kit.live(root), u = 0.035 + i * 0.01, ink = '#3f78b5'; for (const y of [0, u * 1.6]) kit.box(g, ink, u * 2, 0.014, 0.01, 0, y, 0); kit.box(g, ink, u * 2.4, 0.014, 0.01, 0, u * 0.8, 0).rotation.z = 0.68; return g })
    const boat = kit.live(root); kit.disk(boat, '#8fc9e2', 0.17, 0.06, 0, -0.03, 0, 0.16, 8); kit.disk(boat, '#ffffff', 0.165, 0.014, 0, 0.028, 0, 0.155, 8); const host = doll(kit, boat, '#23406e', { trousers: '#3f7a5c', hat: '#23406e', hair: '#c9a05a' }), hands = [-1, 1].map((s) => limb(kit, host, '#23406e', s)); host.position.y = 0.04; host.scale.setScalar(0.62); kit.disk(host, '#c9cdd0', 0.12, 0.01, 0, 0.2, 0.2); hands[0].rotation.x = -1.2
    const cup = kit.live(root); kit.disk(cup, '#ffffff', 0.032, 0.06, 0, 0, 0, 0.04, 10); kit.disk(cup, '#c0283c', 0.034, 0.005, 0, 0.058, 0, 0.036, 10); cup.scale.setScalar(0.8)
    const pole = kit.live(boat); kit.rod(pole, '#8a5a34', [0, -0.12, 0], [0, 0.5, 0], 0.01)

    const bedTo = name.put(gapAt.x, gapAt.y + 0.01, 0.01).clone(), bedD = BED - D0, bedSea = bedTo.distanceTo(V(river.at(MOUTH).x, 0.05, river.at(MOUTH).z)), bedLong = LONG - bedD + bedSea, bedGo = (t: number) => bedLong * (0.75 * part(t, FLOW, DOCK) + 0.25 * ramp(t, FLOW + 1, DOCK)), bedAt = (t: number, out = V()) => drift(bedD, 0, bedTo, bedSea, bedGo(t), out)
    const hostTo = bedTo.clone().add(V(0.42 * Math.cos(RAD) + 0.2 * Math.sin(RAD), 0, -0.42 * Math.sin(RAD) + 0.2 * Math.cos(RAD))), hostSea = hostTo.distanceTo(V(river.at(MOUTH).x, 0.05, river.at(MOUTH).z)), hostLong = LONG - bedD + 0.75 + hostSea, hostAt = (t: number, out = V()) => drift(bedD - 0.75, 0.02, hostTo, hostSea, hostLong * (0.8 * part(t, FLOW + 0.35, SERVE - 0.3) + 0.2 * ramp(t, FLOW + 0.35, SERVE - 0.3)), out)
    const q = new T.Quaternion(), e = new T.Euler(), first = bedAt(0), CLOSE: [number, number, number] = [first.x - 0.05, first.y + 0.22, first.z - 0.2], ALL: [number, number, number] = [AT[0] - 0.75, 0.2, AT[1] - 1.3], berth: [number, number, number] = [bedTo.x + 0.1, bedTo.y + 0.24, bedTo.z], SEEN = RAD
    const TUNE = ['76:1 79:.5 83:.5 81:1 79:.5 76:.5', '74:1 76:.5 79:.5 76:2', '72:1 76:.5 79:.5 78:1 76:.5 74:.5', '71:1 74:.5 79:.5 76:2']
    const crunch = (at: number, much = 1): Cue => [at, () => { sound.hiss({ from: 1800, to: 260, dur: 0.35, vol: 0.2 * much }); sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.28 * much }) }]
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.38, 4, (i) => sound.glide(1100 + 160 * (i % 3), 1500, { dur: 0.06, vol: 0.07 })), ...beat(0.35, 1, 2, () => sound.glide(95, 70, { dur: 0.4, type: 'sawtooth', vol: 0.05 })), crunch(CRACK), crunch(CRACK + 0.35, 0.7), crunch(CRACK + 0.7, 1.1), [CRACK + 0.1, () => sparks.burst(V(H.x, H.y + 0.2, H.z + 0.3), { n: 40, colors: ['#dff3fb', '#8fcfea', '#ffffff'], up: 1.6, speed: 1.1, size: 0.05 })],
        [FLOW, () => sound.hiss({ from: 500, to: 1500, dur: WRITTEN - FLOW, vol: 0.12 })], ...[0, 1, 2, 3].map((i): Cue => [FLOW + 0.4 + i * 1.95, () => sound.tune(TUNE[i], { bpm: 155, voice: 'glass', vol: 0.09 })]), ...[0, 1, 2, 3].map((i) => chord(sound, FLOW + 0.4 + i * 1.95, [[40, 47, 55], [43, 50, 59], [45, 52, 60], [38, 47, 54]][i], { dur: 2, vol: 0.04 })), ...beat(5.7, 0.21, 21, (i) => { sound.note(45 + (i * 5) % 7, { voice: 'wood', dur: 0.08, vol: 0.12 }) }),
        [DOCK, () => { sound.note(40, { voice: 'wood', dur: 0.25, vol: 0.3 }); sound.note(83, { voice: 'bell', dur: 1.2, vol: 0.12 }) }], [WAKE, () => sound.glide(300, 620, { dur: 0.22, type: 'triangle', vol: 0.09 })], [SERVE, () => sound.tune('79:.5 83:.5 88:1', { bpm: 260, voice: 'bell', vol: 0.09 })], [SERVE + 0.9, () => sound.glide(420, 300, { dur: 0.3, type: 'triangle', vol: 0.06 })], [BACK, () => sound.hiss({ from: 700, to: 350, dur: 0.4, vol: 0.1 })], ...beat(BACK + 0.6, 1, 2, () => sound.glide(95, 70, { dur: 0.4, type: 'sawtooth', vol: 0.05 })), chord(sound, BACK + 0.8, [40, 52, 59, 64, 67, 71], { dur: 2.6 }),
      ],
      shots: [
        { at: 0, turn: 0, pitch: 26, near: 0.095, target: CLOSE }, { at: FLOW, turn: 0, pitch: 28, near: 0.105, target: CLOSE },
        ...follow((t) => bedAt(t), FLOW + 0.7, 7.4, (t) => ({ turn: lerp(0, YAW, ramp(t, 3.5, 7.4)), pitch: lerp(30, 40, part(t, FLOW, 6)), near: lerp(0.13, 0.27, part(t, FLOW, 6)), off: [0, 0, 0] })), { at: 9, turn: YAW, pitch: 43, near: 0.37, target: ALL }, { at: DOCK + 0.1, turn: YAW, pitch: 43, near: 0.37, target: ALL },
        { at: WAKE + 0.1, turn: YAW - 4, pitch: 27, near: 0.1, target: berth }, { at: BACK + 0.4, turn: YAW - 4, pitch: 27, near: 0.095, target: berth }, { at: BACK + 1.7, turn: YAW, pitch: 41, near: 0.38, target: ALL }, { at: END, turn: YAW, pitch: 41, near: 0.38, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#79b4e6', '#ffe9c4'], sun: '#fff0cc', much: 0.7 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.value = t; const melt = ramp(t, CRACK, FLOW + 1.2), shake = hold(t, CRACK - 0.2, CRACK, FLOW, FLOW + 0.4); copy.scale.set(1 + 0.12 * melt, Math.max(0.03, 1 - melt), 1 + 0.12 * melt); copy.position.x = H.x + 0.012 * Math.sin(t * 60) * shake; copy.visible = melt < 1; flood.shown(99)
        // Two hundred kilometres of ice, all at once.
        for (const f of floes) {
          const { d, side, to, sea, start, stop, spin, size, i } = f, k = part(t, start, stop), m = (LONG - d + sea) * (0.7 * k + 0.3 * k * k * (3 - 2 * k)); drift(d, side, to, sea, m, p); const free = hold(t, start, start + 0.3, stop - 0.5, stop), jolt = t < start ? 0.012 * Math.sin(t * 50 + i) * shake : 0
          p.y += jolt + 0.012 * Math.sin(t * 2.6 + i * 1.7) * (0.3 + free) + 0.05 * Math.max(0, boing(t, stop, 22, 6)); pans.put(i, p, q.setFromEuler(e.set(0.1 * free * Math.sin(t * 6 + i), dice(i, 6) * 6 + spin * k, 0.1 * free * Math.cos(t * 5 + i))), lerp(0.95, size, k))
        } pans.send()
        leads.forEach(({ r, w: wt, caps, s }) => { const at = lerp(5.4, WRITTEN - 0.1, Math.min(1, Math.max(0, (s.at(0).x + 4) / 8)) ** 0.9), k = ramp(t, at - 0.2, at + 0.7); r.shown(wt.long * k); caps[0].visible = k > 0; caps[1].visible = k >= 1 })
        // Do not disturb.
        bedAt(t, raft.position); raft.position.y += 0.015 + 0.012 * Math.sin(t * 2.4) + 0.05 * boing(t, DOCK, 18, 4); const slow = ramp(t, DOCK - 1.6, DOCK); raft.rotation.set(0.05 * Math.sin(t * 2.1), lerp(0.1 + 1.5 * Math.sin((t - FLOW) * 0.7) * ramp(t, FLOW, FLOW + 1.5), SEEN, slow), 0.05 * Math.sin(t * 2.7)); raft.scale.setScalar(1.05)
        const up = hold(t, WAKE, WAKE + 0.35, BACK, BACK + 0.35), asleep = up < 0.5; guest.position.set(lerp(-0.17, -0.03, up), lerp(0.15, 0.1, up), 0); guest.position.x += lerp(0.36, 0, up); guest.rotation.set(0, 0, (Math.PI / 2) * (1 - up)); head.rotation.y = 0.95 * Math.sin((t - WAKE - 0.4) * 4.4) * hold(t, WAKE + 0.4, WAKE + 0.5, SERVE - 0.4, SERVE - 0.2) + 0.7 * hold(t, SERVE - 0.3, SERVE - 0.1, SERVE + 0.6, SERVE + 0.8); head.rotation.x = -0.4 * hold(t, SERVE + 0.8, SERVE + 1, BACK - 0.7, BACK - 0.5); lids.visible = asleep; eyes.visible = !asleep
        zz.forEach((g, i) => { const k = (((t * 0.6 + i / 3) % 1) + 1) % 1; g.visible = asleep && (t < WAKE || t > BACK + 0.3); p.set(-0.2, 0.3 + 0.35 * k, 0).applyEuler(e.set(0, raft.rotation.y, 0)).add(raft.position); g.position.copy(p); g.position.x += 0.1 * k; g.rotation.y = SEEN * ramp(t, 3.5, 7.4); g.scale.setScalar(Math.max(0.01, Math.sin(k * Math.PI))) })
        // Room service.
        hostAt(t, boat.position); boat.position.y += 0.012 * Math.sin(t * 2.9 + 1); const h1 = hostAt(t + 0.1, V()).sub(boat.position), there = ramp(t, SERVE - 0.8, SERVE - 0.3); boat.rotation.y = lerp(Math.atan2(h1.x, h1.z || 0.001), SEEN - 1.1, there); const row = hold(t, FLOW, FLOW + 0.4, SERVE - 0.6, SERVE - 0.3); hands[1].rotation.x = -1.1 - 0.5 * Math.sin(t * 7) * row; pole.position.set(0.14, 0.12, 0.12 + 0.05 * Math.sin(t * 7) * row); pole.rotation.x = 0.35 * Math.sin(t * 7) * row
        p.set(0, 0.215, 0.2).multiplyScalar(0.62).applyEuler(e.set(0, boat.rotation.y, 0)).add(boat.position); p.y += 0.04; const take = ramp(t, SERVE, SERVE + 0.35) * (1 - ramp(t, BACK - 0.45, BACK - 0.1)), sip = hold(t, SERVE + 0.75, SERVE + 0.95, BACK - 0.75, BACK - 0.5); w.set(0.02, 0.36 + 0.06 * sip, 0.13).multiplyScalar(0.84).applyEuler(e.set(0, raft.rotation.y, 0)).add(raft.position); w.y += 0.07; cup.position.lerpVectors(p, w, take); cup.position.y += 0.08 * hop(take, 0, 1); cup.rotation.set(-0.8 * sip, raft.rotation.y, 0)
      },
    }
  },
})

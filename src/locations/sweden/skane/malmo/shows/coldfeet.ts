import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import type { P2 } from '@/engine/kit'
import { G, KALLIS } from '../land'
import { bathHouse, poles } from '../models'
import { NAME, bathers, clear, quiet, tall } from '../revue'
import { cast } from '../stage'

export const title = 'Everybody is in except one'
const SEA: P2 = [-6.35, -8.42], WIDE = 4.5, D = 0.12

export default defineFinale({
  text: 'In the 1940s some 5,000 people came to Ribersborgs kallbadhus on a fine summer day. The first sauna with a wood fire was not built until 1962. Before that the cold bath house was mostly, well, cold.',
  source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Platser-och-byggnader/Byggnader-A-O/Ribersborgs-kallbadhus.html',

  // Hot from the sauna they stand in line for the stairs to the Sound, and the one in front puts a toe in. Brr. Once more. Then they have waited long enough, and all of Malmö jumps in over his head. They lie down on the water and write where they are. Something is missing. They look at him, all ninety of them.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), [KX, KZ] = KALLIS, TOE = 1.3, TOE2 = 2.9, JUMP = 4.1, FULL = 9.6, STARE = 10.6, DARE = 13.0, WET = 13.55, THERE = 15.3, END = 19.5
    quiet(stage, (x, z, y) => x > -10.4 && x < -3.2 && z < -4.95 && z > -12.5 && y < 2.4)
    clear(stage, (x, y, z) => Math.abs(x - KX) < 0.85 && z < KZ + 1.3 && z > KZ - 0.9 && y > 0.02)
    const house = kit.group(root, KX, 0, KZ); bathHouse(kit, house); poles(kit, house, [[-0.7, 0.05], [-0.35, 0.05], [0, 0.05], [0.35, 0.05], [0.7, 0.05], [-0.7, -0.35], [0.7, -0.35], [-0.7, -0.62], [0.7, -0.62], [-0.34, -0.62], [0.34, -0.62], [0, -0.35]]); kit.box(house, '#c2a67e', 0.13, 0.02, 1.24, 0, D - 0.02, 0.95); for (const s of [-1, 1]) { kit.box(house, '#efe9dc', 0.008, 0.008, 1.24, s * 0.06, D + 0.06, 0.95); for (let i = 0; i < 9; i++) kit.box(house, '#efe9dc', 0.009, 0.06, 0.009, s * 0.06, D, 0.4 + i * 0.145) }

    // ---------- the name, lying on the Sound ----------
    const sheet = onLand(stage, NAME, () => 0.012, { at: SEA, wide: WIDE, yaw: 180 }), solid = sheet.strokes.filter((s) => s.long > 0.1), dot = sheet.strokes.filter((s) => s.long <= 0.1).map((s) => { const m = s.at(0.5); return sheet.put(m.x, m.y + 0.03) }).sort((a, b) => b.x - a.x), goals = solid.flatMap((s) => { const n = Math.max(2, Math.round((s.long * sheet.size) / 0.168)); return Array.from({ length: n }, (_, i) => { const k = (i + 0.5) / n, a = s.at(k), w = s.way(k), to = sheet.put(a.x, a.y), on = sheet.put(a.x + w.x * 0.1, a.y + w.y * 0.1).sub(to); return { to, turn: Math.atan2(on.x, on.z) } }) })
    const foam = new T.MeshStandardMaterial({ color: '#2a7fa6', roughness: 0.6, side: T.DoubleSide, transparent: true }), halo = band(root, solid, solid.map(() => 0), foam, { half: 0.125, z: 0.001, put: (x, y, z) => sheet.put(x, y, z) })

    // ---------- where they stand before ----------
    const line = (a: P2, b: P2, n: number, y: number, dx: number, dz: number) => Array.from({ length: n }, (_, i) => { const k = n > 1 ? i / (n - 1) : 0; return { from: V(lerp(a[0], b[0], k), y, lerp(a[1], b[1], k)), out: V(dx, 0, dz) } })
    const queue = [...line([KX - 0.33, KZ - 0.56], [KX - 0.33, KZ - 0.56], 1, D, -0.1, -0.5), ...line([KX - 0.47, KZ - 0.6], [KX - 0.57, KZ - 0.62], 2, D, -0.1, -0.5), ...line([KX - 0.7, KZ - 0.56], [KX - 0.7, KZ - 0.06], 6, D, -0.5, -0.25)], ladies = [...line([KX + 0.14, KZ - 0.6], [KX + 0.56, KZ - 0.62], 5, D, 0.05, -0.5), ...line([KX + 0.7, KZ - 0.56], [KX + 0.7, KZ - 0.06], 6, D, 0.5, -0.25)]
    const wood = [[-3.06, -7.12], [-2.48, -7.94], [-1.9, -8.54]] as P2[], left = goals.length - queue.length - ladies.length, west = Math.ceil(left * 0.42), prom = [...line(wood[0], wood[1], Math.ceil((left - west) * 0.6), G + 0.06, -0.55, -0.35), ...line(wood[1], wood[2], left - west - Math.ceil((left - west) * 0.6), G + 0.06, -0.4, -0.45)], pier = line([-8.82, -5.0], [-9.06, -6.06], west, 0.225, -0.05, -0.4).map((s, i) => { s.from.x += i % 2 ? 0.05 : -0.05; s.out.set(i % 2 ? 0.5 : -0.5, 0, -0.15); return s })
    // From left to right here is from left to right there, and whoever swims furthest goes first: so nobody gets in anybody's way.
    const starts = [...queue, ...ladies, ...prom, ...pier].map((s, i) => ({ ...s, seed: i, near: i < queue.length + ladies.length })).sort((a, b) => b.from.x - a.from.x), ends = goals.map((g, i) => ({ ...g, i })).sort((a, b) => b.to.x - a.to.x), folk = starts.map((s, i) => { const e = ends[i], off = JUMP + (s.near ? 0.05 + 0.35 * dice(s.seed, 1) : 0.25 + 0.75 * dice(s.seed, 1)), lands = off + 0.62 + 0.12 * dice(s.seed, 2), sea = s.from.clone().add(s.out).setY(0), north = part(-e.to.z, 7.8, 9.0); return { ...s, ...e, off, lands, sea, there: lerp(FULL - 0.3, FULL - 1.5, north) + 0.25 * dice(s.seed, 4), swim: lands + 0.35 + 0.3 * (1 - north) } })
    const crew = bathers(kit, root, folk.length), splash = crowd(root, mould((g) => kit.ball(g, '#f4fcff', 1)), folk.length * 7 + 60), puff = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.04)), 70, new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, roughness: 1 }))

    // ---------- one, and a duck ----------
    const ring = (g: T.Object3D, c: string, duck: boolean) => { const r = kit.ring(g, c, 0.16, 0.062, 0, 0.24, 0); r.rotation.x = Math.PI / 2; if (duck) { kit.ball(g, c, 0.07, 0, 0.35, 0.2); kit.ball(g, c, 0.045, 0, 0.29, 0.2); kit.cone(g, '#f07a1f', 0.034, 0.07, 0, 0.345, 0.255, 10).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.ball(g, '#1c1a22', 0.012, s * 0.04, 0.375, 0.255) } else for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.ball(g, '#ffffff', 0.034, Math.sin(a) * 0.19, 0.285, Math.cos(a) * 0.19) } }
    const suit = (c: string, cap: string, skin: string) => { const w = cast(stage, root, c, { trousers: skin, hair: cap, skin }, 0.4); w.arms.forEach((a, i) => { kit.rod(a, skin, [0, 0, 0], [(i ? 1 : -1) * 0.02, -0.17, 0], 0.033); kit.ball(a, skin, 0.036, (i ? 1 : -1) * 0.02, -0.185, 0) }); return w }
    const man = suit('#2f4fa8', '#e2352a', '#f3cdab'), lady = suit('#e2352a', '#fff6e8', '#b97a52'); for (const y of [0.17, 0.3]) kit.disk(man.g, '#ffffff', 0.107 - (y - 0.17) * 0.16, 0.03, 0, y, 0, 0.103 - (y - 0.17) * 0.16, 14); kit.ball(man.g, '#7a4a2c', 0.045, 0, 0.405, 0.075, 0.016, 0.02); ring(man.g, '#ffd21f', true); ring(lady.g, '#ff5fa2', false)
    const STEP = V(KX - 0.33, D - 0.028, KZ - 0.675), FOOT = V(KX - 0.33, D - 0.1, KZ - 0.735), IN = V(KX - 0.52, -0.065, KZ - 1.05), waves = Array.from({ length: 3 }, () => { const r = kit.live(root); kit.ring(r, '#eefbff', 0.1, 0.008).rotation.x = Math.PI / 2; return r }), ladyFrom = V(KX + 0.33, D, KZ - 0.62)

    const p = V(), q = new T.Quaternion(), e = new T.Euler(0, 0, 0, 'YXZ'), a = V(), s3 = V(), SCALE = [60, 62, 64, 67, 69, 72, 74, 76]
    const plop = (n: number, vol = 0.1) => sound.pluck(n, instruments.drop, { vol }), sea = (x: number, z: number): [number, number, number] => [x, 0, z]
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.hiss({ from: 3600, to: 2400, dur: 0.9, vol: 0.05 })], ...[TOE, TOE2].flatMap((t, i): Cue[] => [[t, () => plop(79 - i * 3, 0.14)], [t + 0.12, () => sound.glide(500, 1250 + i * 200, { dur: 0.22, vol: 0.06 })], ...beat(t + 0.35, 0.06, 10, () => sound.note(84, { voice: 'wood', dur: 0.02, vol: 0.05 }))]), ...beat(2.0, 0.24, 9, (i) => { if (i !== 4 && i !== 5) sound.note(45, { voice: 'wood', dur: 0.05, vol: 0.13 }) }),
        [JUMP - 0.15, () => sound.tune('67:.4 72:.4 76:.4 79:1', { bpm: 260, voice: 'brass', vol: 0.09 })], ...folk.filter((_, i) => i % 3 === 0).map((f, i): Cue => [f.lands, () => { sound.hiss({ from: 2200, to: 400, dur: 0.35, vol: 0.06 }); plop(50 + (i * 5) % 17, 0.09) }]), [JUMP + 0.75, () => { sound.note(33, { voice: 'wood', dur: 0.5, vol: 0.26 }); sound.hiss({ from: 1500, to: 250, dur: 1.5, vol: 0.2 }) }],
        ...['60:.5 64:.5 67:.5 64:.5 69:1 67:1', '62:.5 65:.5 69:.5 65:.5 71:1 69:1', '64:.5 67:.5 72:.5 67:.5 74:1 76:1'].map((m, i): Cue => [5.9 + i * 1.2, () => sound.tune(m, { bpm: 200, voice: 'glass', vol: 0.09 })]), ...beat(5.9, 0.3, 12, (i) => { sound.note([48, 55][i % 2], { voice: 'brass', dur: 0.1, vol: 0.05 }); sound.hiss({ from: 900, to: 500, dur: 0.16, vol: 0.05 }) }),
        // And there it stops, on the wrong note.
        [FULL, () => [48, 60, 64, 67, 71].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.7, vol: 0.045 }))], [STARE + 0.5, () => plop(84)], [STARE + 1.3, () => plop(81)], [STARE + 1.75, () => sound.note(55, { voice: 'wood', dur: 0.06, vol: 0.12 })], [DARE - 0.45, () => sound.hiss({ from: 900, to: 2400, dur: 0.4, vol: 0.06 })], [WET, () => { plop(72, 0.2); sound.hiss({ from: 2600, to: 500, dur: 0.5, vol: 0.16 }); sparks.burst(IN.clone().setY(0.05), { n: 26, colors: ['#ffffff', '#bfe4f2'], up: 1, speed: 0.6, size: 0.024 }) }], [WET + 0.3, () => sound.tune('79:.3 84:.8', { bpm: 220, voice: 'glass', vol: 0.12 })],
        ...beat(WET + 0.6, 0.11, 11, (i) => plop(60 + SCALE[i % 8] - 60 + 12, 0.07)), [THERE, () => { sound.pluck(84, instruments.ship, { vol: 0.14 }); sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 210, voice: 'brass', vol: 0.09 }); sound.hiss({ from: 1800, to: 500, dur: 1.6, vol: 0.14 }) }], chord(sound, THERE, [48, 55, 60, 64, 67, 72], { dur: 2.8 }), ...beat(THERE + 0.5, 0.16, 10, () => sound.hiss({ from: 1700, to: 800, dur: 0.1, vol: 0.05 })),
      ],
      shots: [
        { at: 0, turn: 196, pitch: 15, near: 0.039, target: [KX - 0.36, 0.21, KZ - 0.58] }, { at: TOE2 + 0.6, turn: 192, pitch: 15, near: 0.034, target: [KX - 0.36, 0.2, KZ - 0.6] }, { at: JUMP + 0.55, turn: 188, pitch: 17, near: 0.07, target: [KX - 0.1, 0.25, KZ - 0.75] }, { at: JUMP + 2.2, turn: 182, pitch: 34, near: 0.15, target: [SEA[0], 0, -7.9] }, { at: FULL - 1.2, turn: 180, pitch: 56, near: phone ? 0.155 : 0.126, target: sea(SEA[0], SEA[1] + 0.1) }, { at: STARE - 0.1, turn: 180, pitch: 57, near: phone ? 0.15 : 0.122, target: sea(SEA[0], SEA[1] + 0.1) },
        { at: STARE + 1.4, turn: 184, pitch: 19, near: 0.042, target: [KX - 0.36, 0.17, KZ - 0.66] }, { at: WET + 0.25, turn: 184, pitch: 21, near: 0.046, target: [KX - 0.42, 0.14, KZ - 0.8] }, { at: THERE - 0.1, turn: 180, pitch: 52, near: phone ? 0.15 : 0.122, target: sea(SEA[0], SEA[1] + 0.1) }, { at: END, turn: 180, pitch: 56, near: phone ? 0.148 : 0.118, target: sea(SEA[0], SEA[1] + 0.08) },
      ],
      light: (t) => ({ night: 0, sky: ['#5c9fe0', '#ffe3b8'], sun: '#ffe2b0', much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        foam.opacity = 0.9 * ramp(t, FULL - 1.6, FULL); halo.shown(t > FULL - 1.6 ? 9 : 0)
        const kick = hold(t, THERE, THERE + 0.3, END - 1.6, END - 0.8); let drop = 0; const fleck = (x: number, y: number, z: number, r: number) => { if (drop < splash.n) splash.put(drop++, p.set(x, y, z), q, r) }
        folk.forEach((f, i) => {
          const fly = part(t, f.off, f.lands), go = part(t, f.swim, f.there), k = go * go * (3 - 2 * go), lie = ramp(t, f.there - 0.15, f.there + 0.35), tap = f.near && t < JUMP ? Math.max(0, Math.sin((t - 2.0) * 13.1)) * hold(t, 2, 2.1, 3.9, 4.1) : 0, heading = Math.atan2(f.to.x - f.sea.x, f.to.z - f.sea.z), out = Math.atan2(f.out.x, f.out.z)
          if (t < f.off) { a.copy(f.from); a.y += 0.014 * tap; q.setFromEuler(e.set(f.near ? 0.05 * Math.sin(t * 2 + i) : 0, out + (f.near && f.from.x < KX ? 0.5 * Math.sin(t * 1.3 + i) * (1 - ramp(t, 3.4, 3.8)) : 0), 0.05 * tap)); crew.put(i, 0, a, q, 0.36); return }
          if (fly < 1) { a.lerpVectors(f.from, f.sea, fly); a.y = lerp(f.from.y, -0.1, fly) + (0.34 + 0.2 * dice(f.seed, 7)) * hop(fly, 0, 1); q.setFromEuler(e.set(f.seed % 3 === 0 ? fly * TAU : 0.25 * Math.sin(fly * 5), out, 0)); crew.put(i, 1, a, q, 0.36); return }
          // In with a splash, up again, off in a crawl, and over on the back.
          for (let j = 0; j < 7; j++) { const s = part(t, f.lands, f.lands + 0.6), g = (j / 7) * TAU + i; if (s < 1) fleck(f.sea.x + Math.sin(g) * 0.17 * s, 0.42 * (0.6 + 0.6 * dice(i, j)) * s * (1 - s) * 2.4, f.sea.z + Math.cos(g) * 0.17 * s, 0.026 * (1 - s * 0.7)) }
          a.lerpVectors(f.sea, f.to, k); const up = ramp(t, f.lands + 0.1, f.lands + 0.4)
          if (lie < 0.5) { const flat = ramp(t, f.lands + 0.1, f.swim + 0.1); a.y = lerp(-0.14, -0.005, up) + 0.006 * Math.sin(t * 9 + i); q.setFromEuler(e.set(1.5 * flat, heading, 0.45 * Math.sin(t * 11 + i) * flat)); a.x -= Math.sin(heading) * 0.08 * flat; a.z -= Math.cos(heading) * 0.08 * flat; crew.put(i, 1, a, q, 0.36); if (go > 0 && go < 1) for (const o of [0, 1]) fleck(a.x - Math.sin(heading) * 0.03 + 0.03 * Math.sin(t * 20 + i + o * 3), 0.015 + 0.025 * Math.abs(Math.sin(t * 15 + i + o)), a.z - Math.cos(heading) * 0.03, 0.013) }
          else { const bob = 0.008 * Math.sin(t * 2.2 + f.to.x * 2), wave = Math.max(0, Math.sin((t - THERE) * 6 - Math.hypot(f.to.x - dot[1].x, f.to.z - dot[1].z) * 2.2)) * kick; q.setFromEuler(e.set(-Math.PI / 2 + 0.25 * wave, f.turn, 0.0)); a.y = 0.018 + bob + 0.045 * wave; a.x += Math.sin(f.turn) * 0.09; a.z += Math.cos(f.turn) * 0.09; crew.put(i, wave > 0.45 ? 1 : 2, a, q, 0.42 * (0.9 + 0.1 * pop(part(lie, 0.5, 1)))); if (wave > 0.1) for (const o of [-1, 1]) fleck(a.x - Math.sin(f.turn) * 0.16 + o * 0.03, 0.03 + 0.12 * wave, a.z - Math.cos(f.turn) * 0.16, 0.014 * wave) }
        }); crew.send()

        // The other dot needs no persuading.
        const jump = part(t, JUMP + 0.1, JUMP + 0.75), swim = ramp(t, JUMP + 1.2, FULL - 0.4); lady.g.visible = true; if (jump < 1) { lady.g.position.lerpVectors(ladyFrom, a.set(KX + 0.4, -0.06, KZ - 1.15), jump); lady.g.position.y += 0.4 * hop(jump, 0, 1) } else { lady.g.position.lerpVectors(a.set(KX + 0.4, -0.06, KZ - 1.15), s3.copy(dot[0]).setY(-0.06), swim); lady.g.position.y += 0.008 * Math.sin(t * 3) } lady.g.rotation.y = Math.PI + 0.3 * Math.sin(t * 1.4); lady.arms.forEach((m, i) => m.rotation.set(-0.3 - 2.4 * Math.max(hold(jump, 0, 0.2, 0.9, 1), kick), 0, (i ? 1 : -1) * (0.7 + 0.5 * Math.sin(t * 9) * (swim > 0 && swim < 1 ? 1 : 0) - 0.5 * kick)))
        // He does.
        const dip = hold(t, TOE - 0.35, TOE, TOE + 0.1, TOE + 0.26) + hold(t, TOE2 - 0.5, TOE2, TOE2 + 0.1, TOE2 + 0.24), brr = hold(t, TOE + 0.2, TOE + 0.35, TOE + 0.9, TOE + 1.1) + hold(t, TOE2 + 0.2, TOE2 + 0.35, JUMP - 0.2, JUMP), duck = hold(t, JUMP + 0.05, JUMP + 0.2, JUMP + 1.5, JUMP + 1.9), sigh = hold(t, STARE + 1.6, STARE + 1.8, DARE - 0.4, DARE - 0.2), leap = part(t, DARE, WET), off = ramp(t, WET + 0.5, THERE), glad = hold(t, WET + 0.15, WET + 0.3, WET + 0.6, WET + 0.8)
        if (leap <= 0) { man.g.position.lerpVectors(STEP, FOOT, dip); man.g.position.x += 0.006 * Math.sin(t * 46) * brr; man.g.position.y += 0.05 * (hop(t, TOE + 0.1, TOE + 0.34) + hop(t, TOE2 + 0.1, TOE2 + 0.34)) - 0.012 * duck } else if (leap < 1) { man.g.position.lerpVectors(STEP, IN, leap); man.g.position.y += 0.3 * hop(leap, 0, 1) } else { man.g.position.lerpVectors(IN, s3.copy(dot[1]).setY(-0.06), off); man.g.position.y += -0.14 * Math.exp(-(t - WET) * 6) * Math.cos((t - WET) * 9) + 0.01 * Math.sin(t * 3.1) }
        const way = Math.atan2(dot[1].x - IN.x, dot[1].z - IN.z), glance = Math.sin((t - STARE) * 3.2) * hold(t, STARE + 0.3, STARE + 0.5, STARE + 1.5, STARE + 1.7); man.g.rotation.set(0.14 * dip + 0.18 * duck + 0.08 * boing(t, WET, 14, 3), lerp(Math.PI + 0.75 * glance, t > THERE - 0.3 ? lerp(way + TAU * (way < 0 ? 1 : 0), Math.PI, ramp(t, THERE - 0.3, THERE + 0.1)) : way + TAU * (way < 0 ? 1 : 0), ramp(t, WET + 0.45, WET + 0.7)), 0.05 * Math.sin(t * 40) * brr + 0.16 * Math.sin(t * 17) * (off > 0 && off < 1 ? 1 : 0), 'YXZ'); man.g.scale.set(0.47, 0.42 * (1 - 0.14 * duck), 0.47)
        man.arms.forEach((m, i) => { const s = i ? 1 : -1, hug = Math.max(brr, 0), nose = ramp(t, DARE - 0.3, DARE - 0.05) * (1 - ramp(t, WET, WET + 0.15)), row = off > 0 && off < 1 ? 1 : 0; m.rotation.set(-0.25 - 1.1 * hug - 2.3 * duck - (i ? 2.35 : 2.9) * nose - 2.6 * Math.max(glad, kick) - 0.5 * sigh * 0 - row * (1.2 + 0.8 * Math.sin(t * 20 + i * Math.PI)), 0, s * (0.55 - 1.0 * hug - 0.6 * duck * 0.5 - (i ? 0.9 : 0.5) * nose + 0.4 * sigh + 0.3 * Math.sin(t * 9) * kick)) })
        waves.forEach((r, i) => { const from = [TOE, TOE2, WET][i], k = part(t, from, from + 1.1); r.visible = k > 0 && k < 1; r.position.set(i < 2 ? FOOT.x : IN.x, 0.012, i < 2 ? FOOT.z - 0.02 : IN.z); r.scale.set(0.3 + (i < 2 ? 1.4 : 3) * k, 1, 0.3 + (i < 2 ? 1.4 : 3) * k); r.scale.multiplyScalar(1); r.children.forEach((m) => (m.scale.z = 1 - k)) }); if (off > 0 && off < 1) for (let j = 0; j < 8; j++) { const s = (t * 2.4 + j / 8) % 1; fleck(man.g.position.x - Math.sin(way) * (0.09 + 0.25 * s) + 0.05 * (dice(j) - 0.5), 0.01 + 0.15 * s * (1 - s) * 2, man.g.position.z - Math.cos(way) * (0.09 + 0.25 * s), 0.018 * (1 - s)) }
        q.identity(); for (let i = drop; i < splash.n; i++) splash.put(i, p, q, 0); splash.send()

        // You can see that they have been in the sauna.
        for (let i = 0; i < 70; i++) { const s = (t * 0.55 + dice(i, 1)) % 1, warm = i < 46 ? 1 - ramp(t, JUMP, JUMP + 0.4) : 1, w = [...queue, ...ladies][i % 20]; if (i < 46) p.set(w.from.x + 0.05 * (dice(i, 2) - 0.5) + 0.03 * Math.sin(t * 2 + i), D + 0.17 + 0.16 * s, w.from.z + 0.02); else p.set(KX + (i % 2 ? 0.5 : -0.5) + 0.2 * s, D + 0.3 + 0.6 * s, KZ); puff.put(i, p, q, Math.sin(s * Math.PI) * warm * (i < 46 ? 0.34 : 1 + s)) } puff.send()
      },
    }
  },
})

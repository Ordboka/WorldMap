// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp, smooth } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { patch } from '../jamtland/models'
import { doll, face, home, limb, rowboat, show } from '../shared'
import { NORTH, SOUTH, ground } from './ground'
import { BEACH, bellows, birch, pylon, skule } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

/** The road over the bridge, from the south: where it is at `k` (0 to 1), and how high. */
export function deck() {
  const land = ground(), [ax, az] = land.at(...SOUTH), [bx, bz] = land.at(...NORTH), a = land.way('e4south').pts.at(-1)!.y + 0.034, b = land.way('e4north').pts[0].y + 0.034
  return { ax, az, bx, bz, long: Math.hypot(bx - ax, bz - az), y: (k: number) => lerp(a, b, k) + 0.24 * 4 * k * (1 - k) }
}

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot } = land

  // ---------- Skuleberget: up it comes ----------
  {
    const s = spot('uplift'), g = kit.live(root, s.x, s.y, s.z), mount = kit.live(g), red = ['#b4705c', '#c07e68', '#a5695a', '#c98d76']
    patch(kit, mount, 1.27, 0.085, (x, z) => skule(x, z), (y, steep, w) => y > BEACH - 0.02 ? ['#5f8a4a', '#6f9850'][Math.floor(w * 2)] : steep > 0.95 ? red[Math.floor(w * 4)] : y > 0.75 ? ['#c3a596', '#b39384'][Math.floor(w * 2)] : y > 0.05 ? ['#7f9a56', '#6d8f4e', '#94a660'][Math.floor(w * 3)] : ['#9dbb5c', '#b3bf69', '#8fb055'][Math.floor(w * 3)], { lift: 0.012 })
    // The cap: forest where the waves never came. Below it bare rock, and trees again where the slope lets them.
    for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.4 * Math.sqrt((i + 0.5) / 34), x = Math.cos(a) * r, z = Math.sin(a) * r * 0.95; if (skule(x, z) > BEACH + 0.03) kit.spruce(mount, x, z, 0.2 + 0.09 * dice(i, 2), skule(x, z) - 0.01, { color: ['#2c5f48', '#356a48', '#27543e'][i % 3] }) }
    for (let i = 0, n = 0; i < 260 && n < 42; i++) { const a = dice(i, 11) * TAU, r = 0.62 + 0.6 * dice(i, 12), x = Math.cos(a) * r, z = Math.sin(a) * r, y = skule(x, z), e = 0.05, steep = Math.hypot(skule(x + e, z) - skule(x - e, z), skule(x, z + e) - skule(x, z - e)) / 0.1; if (steep > 0.9 || y > 0.8 || (z > 0.45 && Math.abs(x) < 0.75) || land.floor(s.x + x, s.z + z) > s.y + y + 0.03) continue; n++; if (i % 3) kit.spruce(mount, x, z, 0.24 + 0.1 * dice(i, 3), y, { color: ['#2c5f48', '#356a48'][i % 2] }); else birch(kit, mount, x, y, z, 0.27, i) }
    // Two farms at the foot, and the blue lights that show where the beach was.
    const farms = kit.live(mount); home(kit, farms, 'falu', -0.46, 0.97, { w: 0.15, d: 0.22, h: 0.12, turn: 1.2, y: 0.01 }); home(kit, farms, 'shed', -0.06, 1.07, { w: 0.13, d: 0.17, h: 0.09, turn: 1.5, y: 0.01, i: 1 }); home(kit, farms, 'ochre', 0.5, 0.97, { w: 0.15, d: 0.2, h: 0.13, turn: -0.4, y: 0.01 })
    const shore = Array.from({ length: 46 }, (_, i): P3 => { const a = (i / 46) * TAU; let r = 0.2; while (r < 0.8 && skule(Math.cos(a) * r, Math.sin(a) * r) > BEACH - 0.03) r += 0.01; return [Math.cos(a) * r, BEACH - 0.015, Math.sin(a) * r] })
    shore.forEach(([x, y, z], i) => { kit.ball(mount, i % 3 ? '#d9cbbd' : '#c4b2a4', 0.024 + 0.012 * dice(i, 1), x * 1.02, y - 0.012, z * 1.02, 0.018); if (i % 2 === 0 && z > -0.2) kit.ball(mount, kit.glow('#3f8fff', '#a9c4dc', 2), 0.013, x * 1.05, y + 0.012, z * 1.05) })
    const cast = kit.live(g), sea = kit.live(cast), foam = kit.live(cast), ice = kit.live(cast), blue = kit.water('#2f7fa0', '#a5dbe2'), LOW = -(BEACH - 0.05), R = 1.3
    kit.disk(sea, blue, 1, 0.05, 0, 0, 0, 1, 48); shore.forEach(([x, , z]) => kit.ball(foam, '#f2fafb', 0.035, x * 1.07, 0, z * 1.07, 0.012))
    // Three kilometres of ice, somewhat simplified.
    kit.lathe(ice, '#e9f4f8', [[1.24, 0], [1.2, 0.5], [1.02, 1.0], [0.72, 1.4], [0.3, 1.58], [0, 1.6]], 0, 0, 0, 13); for (let i = 0; i < 13; i++) { const [a, r] = [i * 2.4, 0.9 + 0.2 * dice(i, 2)], q = kit.box(ice, ['#d3e9f2', '#f8fcfd', '#bfdeeb'][i % 3], 0.34, 0.7 + 0.5 * dice(i, 3), 0.34, Math.cos(a) * r, 0, Math.sin(a) * r); q.rotation.y = a }
    const floes = Array.from({ length: 12 }, (_, i) => { const q = kit.live(cast); kit.disk(q, i % 2 ? '#f4fafc' : '#dcedf4', 0.09 + 0.07 * dice(i, 4), 0.045, 0, 0, 0, undefined, 6); return { q, a: i * 2.4, r: 0.75 + 0.42 * dice(i, 5) } })
    const boat = rowboat(kit, cast, '#7a5236', 0.42), crew = [0, 1].map((i) => { const d = doll(kit, boat, ['#9a7550', '#7d5b40'][i], { trousers: '#6b513c', hair: ['#4a3526', '#b98a4a'][i] }); d.scale.setScalar(0.42); d.position.set(0.07 - i * 0.16, 0.02, 0); d.rotation.y = Math.PI / 2; const arm = limb(kit, d, '#9a7550', 1); return { d, arm } })
    const seal = kit.live(cast); kit.ball(seal, '#6f7780', 0.1, 0, 0.045, 0, 0.045, 0.052); const head = kit.live(seal, 0.09, 0.075, 0); kit.ball(head, '#6f7780', 0.042, 0, 0, 0); kit.ball(head, '#8f979f', 0.022, 0.035, -0.008, 0); kit.ball(head, '#1d1a22', 0.009, 0.056, 0, 0); for (const k of [-1, 1]) { kit.ball(head, '#1d1a22', 0.008, 0.028, 0.016, k * 0.022); kit.ball(seal, '#5b636c', 0.035, 0.03, 0.015, k * 0.055, 0.01, 0.02); kit.ball(seal, '#5b636c', 0.035, -0.11, 0.03, k * 0.018, 0.01, 0.018) }
    // The beach in front, where everybody lands: at the brow, a little to the right.
    const on = (a: number) => shore[Math.round((a / TAU) * 46) % 46], [px, , pz] = on(1.25), [bx, , bz] = on(1.95), STEPS = [6.6, 7.7, 8.8, 9.9, 11, 12.1], up = (t: number) => STEPS.reduce((m, q) => m + ramp(t, q, q + 0.75) / STEPS.length, 0)
    act('uplift', g, {
      seconds: 16.5, solo: true,
      cues: [[0.4, () => sound.hiss({ from: 2400, to: 700, dur: 1.4, vol: 0.12 })], [1.7, () => { sound.note(23, { voice: 'organ', dur: 1.8, vol: 0.28 }); sound.glide(120, 50, { dur: 1.5, vol: 0.12 }) }], [3.4, () => { sound.hiss({ from: 500, to: 1800, dur: 1.4, vol: 0.14 }); sound.tune('84:.5 79:.5 86:.5 81:.5', { bpm: 210, voice: 'glass', vol: 0.09 }) }], [4.9, () => sound.tune('57:.5 60:.5 62 57:.5 60:.5 62', { bpm: 150, voice: 'wood', vol: 0.13 })], ...STEPS.map((q, i): Cue => [q, () => { sound.note(36 + [0, 2, 4, 7, 9, 12][i], { voice: 'organ', dur: 0.9, vol: 0.2 }); sound.note(60 + [0, 2, 4, 7, 9, 12][i], { voice: 'glass', dur: 0.7, vol: 0.09 }) }]), [10.55, () => sound.glide(700, 200, { dur: 0.6, vol: 0.07 })], [11.15, () => { sound.hiss({ from: 1600, to: 500, dur: 0.5, vol: 0.2 }); sparks.burst(V(s.x + px * 2.6, s.y + 0.1, s.z + 1.12), { n: 26, colors: ['#ffffff', '#a5dbe2'], up: 1.1, speed: 0.7 }) }], [13.2, () => sound.tune('72:.5 76:.5 79:.5 84', { bpm: 220, voice: 'glass', vol: 0.11 })]],
      play(t) {
        // The ice presses the mountain into the ground. It goes, and all that shows is the cap, with a beach round it. Then the land comes up, and takes the beach along.
        cast.visible = t > 0; const down = ramp(t, 1.7, 3.2), rise = up(t), my = t > 0 ? LOW * down * (1 - rise) : 0; mount.position.y = my + 0.008 * Math.sin(t * 50) * hold(t, 1.6, 1.8, 3, 3.3)
        show(farms, t > 0 ? 1 - hold(t, 0.05, 0.6, 12.9, 13.6) : 1); const cover = ramp(t, 0.2, 1.3), melt = part(t, 3.4, 4.7); ice.visible = cover > 0.01 && melt < 1; ice.position.y = lerp(0, -0.95, down) - 0.62 * melt; ice.scale.set(1 - 0.1 * melt, Math.max(0.01, cover), 1 - 0.1 * melt)
        const wet = hold(t, 2.6, 3.4, 11.9, 12.8); show(sea, wet, R); sea.scale.y = 1; sea.position.y = 0.01 + 0.004 * Math.sin(t * 2.2)
        const surf = hold(t, 4.2, 4.6, 6.5, 6.9); show(foam, surf); foam.scale.setScalar(Math.max(0.01, surf * (1 + 0.035 * Math.sin(t * 3)))); foam.position.y = 0.062
        floes.forEach(({ q, a, r }, i) => { show(q, hold(t, 3.5 + i * 0.05, 3.9 + i * 0.05, 6 + i * 0.12, 7.2 + i * 0.12)); const w = a + t * 0.09; q.position.set(Math.cos(w) * r, 0.03 + 0.008 * Math.sin(t * 2 + i), Math.sin(w) * r); q.rotation.y = w })
        // They paddle in and pull up on the beach. It turns out to be a lift.
        const come = ramp(t, 4.3, 6.1), a = lerp(3.4, 1.95, come), r = lerp(1.12, Math.hypot(bx, bz) + 0.06, come), land = my + BEACH; show(boat, hold(t, 4.2, 4.6, 14.6, 15.4)); boat.position.set(Math.cos(a) * r, come < 1 ? lerp(0.07, 0.085, come) : land + 0.035, Math.sin(a) * r); boat.rotation.set(0, lerp(Math.atan2(-Math.cos(a), -Math.sin(a)) + Math.PI, 0.15, ramp(come, 0.7, 1)), 0.03 * Math.sin(t * 3) * (1 - come))
        crew.forEach(({ d, arm }, i) => { const look = hold(t, 7.2 + i * 0.4, 7.6 + i * 0.4, 9.4, 9.8); arm.rotation.x = come < 1 ? -1 + 0.6 * Math.sin(t * 6 + i) : -2.7 * hold(t, 9.8, 10.2, 14.4, 14.8) + 0.3 * Math.sin(t * 9 + i) * hold(t, 10, 10.2, 14.2, 14.5); d.rotation.y = Math.PI / 2 - (come < 1 ? 0 : (Math.PI / 2) * ramp(t, 6.3, 6.7)); d.rotation.x = 0.45 * look })
        // The seal had only wanted some sun.
        const slide = part(t, 10.4, 11.15) ** 1.6, sx = lerp(px, px * 2.6, slide), sz = lerp(pz + 0.03, 1.12, slide), arrive = ramp(t, 5, 5.9), sy = slide > 0 ? lerp(land + 0.03, 0.02, slide) + 0.1 * hop(t, 10.4, 10.8) : land + 0.028
        show(seal, hold(t, 5, 5.4, 11.1, 11.3), 1.25); seal.position.set(arrive < 1 ? lerp(px * 1.9, px, arrive) : sx, arrive < 1 ? 0.045 : sy, arrive < 1 ? lerp(1.0, pz + 0.03, arrive) : sz); seal.rotation.set(0, -0.5 - 0.6 * ramp(t, 10, 10.3), -0.9 * hold(t, 10.4, 10.6, 11.2, 11.3), 'YXZ'); head.rotation.set(0, 0.8 * Math.sin(t * 2.6) * hold(t, 7, 7.3, 9.5, 9.8), -0.6 * hold(t, 9.6, 9.9, 10.4, 10.6))
      },
      focus: 0.115, look: [0, 0.98, 0.1], walk: [[0, 4, 26]], photo: 9.6,
    })
  }

  // ---------- the High Coast Bridge: winter, summer and an accordion ----------
  {
    const s = spot('bridge'), d = deck(), mid = V((d.ax + d.bx) / 2, 0, (d.az + d.bz) / 2), turn = Math.atan2(-(d.bz - d.az), d.bx - d.ax), g = kit.live(root, mid.x, 0, mid.z), W = 0.28, H = 1.12, half = d.long / 2, L = half * 0.93, TOWER = half * 0.63, y = (x: number) => d.y((x / half + 1) / 2); g.rotation.y = turn
    for (const e of [-1, 1]) {
      const t = kit.group(g, e * TOWER, 0, 0); pylon(kit, t, H, W, y(e * TOWER)); kit.box(g, '#b9b5ac', 0.12, y(e * half) - 0.015, W * 1.15, e * (half + 0.0), 0, 0).position.y = 0
      // The cables: down to the ground at the ends, and nearly down to the road in the middle.
      for (const v of [-1, 1]) { const low = y(0) + 0.06, pts: P3[] = []; for (let i = 0; i <= 12; i++) { const x = e * TOWER * (i / 12); pts.push([x, lerp(low, H - 0.03, (i / 12) ** 2), v * W * lerp(0.5, 0.42, (i / 12) ** 2)]) } kit.tube(g, '#eceae2', pts, 0.0085); kit.tube(g, '#eceae2', Array.from({ length: 6 }, (_, i): P3 => { const k = i / 5; return [lerp(e * TOWER, e * half, k), lerp(H - 0.03, y(e * half) + 0.02, k) - 0.09 * 4 * k * (1 - k), v * W * lerp(0.42, 0.52, k)] }), 0.0085) }
    }
    const road = kit.live(g), snow = kit.live(g), N = 22, cable = (x: number) => { const a = Math.abs(x); return a < TOWER ? lerp(y(0) + 0.06, H - 0.03, (a / TOWER) ** 2) : (() => { const k = (a - TOWER) / (half - TOWER); return lerp(H - 0.03, y(Math.sign(x) * half) + 0.02, k) - 0.36 * k * (1 - k) })() }
    for (let i = 0; i < N; i++) {
      const x0 = lerp(-L, L, i / N), x1 = lerp(-L, L, (i + 1) / N), slab = (p: T.Object3D, c: string, h: number, w: number, up: number, z = 0) => { const m = kit.box(p, c, Math.hypot(x1 - x0, y(x1) - y(x0)) + 0.004, h, w, (x0 + x1) / 2, (y(x0) + y(x1)) / 2 + up, z); m.rotation.z = Math.atan2(y(x1) - y(x0), x1 - x0) }
      slab(road, '#c9ccc8', 0.032, W * 0.92, -0.046); slab(road, '#6f6e72', 0.012, W * 0.8, -0.012); if (i % 2) slab(road, '#f2efe6', 0.003, 0.008, 0.0); for (const v of [-1, 1]) { slab(road, '#e6e6e0', 0.012, 0.008, 0.02, v * W * 0.45); slab(snow, '#f7fbfd', 0.016, 0.03, 0.0, v * W * 0.36) }
      if (i && Math.abs(Math.abs(x0) - TOWER) > 0.04) for (const v of [-1, 1]) kit.rod(road, '#dcdcd6', [x0, y(x0), v * W * 0.45], [x0, Math.max(y(x0) + 0.01, cable(x0)), v * W * 0.46], 0.0035)
    }
    const cast = kit.live(g), joints = [-1, 1].map((e) => { const o = kit.live(g, 0, 0, 0), grey = bellows(kit, o, 0.03, W * 0.8, '#8b9096'), big = bellows(kit, o, 0.34, W * 1.5, '#b8322c'), keys = kit.live(cast, e * (half + 0.045), y(e * half) - 0.14, 0); kit.box(keys, '#23232b', 0.07, 0.36, W * 1.6); for (let i = 0; i < 6; i++) kit.box(keys, '#fffdf4', 0.05, 0.02, 0.05, 0, 0.36, (i - 2.5) * 0.052); return { e, o, grey, big, keys } })
    const flakes = Array.from({ length: 60 }, (_, i) => { const q = kit.live(cast); kit.ball(q, '#ffffff', 0.014 + 0.008 * dice(i, 1)); return q }), frost = kit.live(cast), sun = kit.live(cast), glow = kit.lit('#ffd84a'); kit.disk(frost, '#eaf4f8', 0.78, 0.02, 0, 0, 0, 0.78, 14); for (let i = 0; i < 7; i++) kit.disk(frost, '#d6e8f0', 0.12, 0.03, Math.cos(i * 2.4) * 0.5, 0, Math.sin(i * 2.4) * 0.5, 0.1, 5)
    kit.ball(sun, glow, 0.2); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, r = kit.box(sun, glow, 0.035, 0.1, 0.035, Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0); r.rotation.z = a - Math.PI / 2 } kit.halo(sun, '#ffe08a', 1.7, 0, 0, 0, { always: true, strength: 0.5 })
    const caps = [-1, 1].flatMap((e) => [-1, 1].map((v) => { const q = kit.live(cast, e * TOWER, H, v * W * 0.42); kit.ball(q, '#ffffff', 0.045, 0, 0.03, 0, 0.035); return q })), yacht = kit.boat(cast, 0, 0, { len: 0.3, color: '#f7f5ee', cabin: '' }); kit.rod(yacht, '#8a6a4c', [0.02, 0, 0], [0.02, 0.3, 0], 0.006); kit.cut(yacht, '#ffffff', [[0, 0.05], [-0.12, 0.05], [0, 0.28]], 0.008); kit.cut(yacht, '#e0705a', [[0.03, 0.05], [0.12, 0.045], [0.03, 0.25]], 0.008)
    const PUMP = [8.1, 8.9, 9.7, 10.5], squeeze = (t: number) => PUMP.reduce((m, q) => m + hold(t, q, q + 0.3, q + 0.4, q + 0.75), 0), chord = (a: number[], dur: number, vol: number) => a.forEach((n) => sound.note(n, { voice: 'brass', dur, vol }))
    act('bridge', g, {
      seconds: 12.5,
      cues: [[0.3, () => sound.hiss({ from: 900, to: 2600, dur: 2.4, vol: 0.08 })], [1.2, () => sound.tune('88:.5 86:.5 83:.5 81:.5', { bpm: 170, voice: 'glass', vol: 0.07 })], [2.2, () => { sound.glide(190, 110, { dur: 1.6, vol: 0.09 }); chord([45, 52, 57], 1.6, 0.05) }], [4.8, () => sound.hiss({ from: 700, to: 1500, dur: 1, vol: 0.07 })], [5.6, () => { sound.glide(110, 240, { dur: 1.8, vol: 0.08 }); chord([48, 55, 60, 64], 1.8, 0.06) }], ...PUMP.flatMap((q, i): Cue[] => [[q, () => chord([[48, 60, 64, 67], [43, 59, 62, 67], [41, 60, 65, 69], [48, 60, 64, 72]][i], 0.55, 0.06)]]), [8.1, () => sound.tune('76:.5 77:.5 79 74:.5 76:.5 77 72:.5 74:.5 76:.5 77:.5 76:2', { bpm: 150, voice: 'brass', vol: 0.09 })]],
      play(t) {
        // Cold: the road shrinks, and the joints have to stretch. Warm: it grows and squeezes them. Which is how you play an accordion.
        const cold = hold(t, 1.4, 3.6, 5.3, 7.2), warm = hold(t, 5.4, 7.5, 11.2, 12.2), k = 1 - 0.15 * cold + 0.052 * warm - 0.05 * squeeze(t), big = hold(t, 0.5, 1.2, 11.5, 12.2); road.scale.x = k
        joints.forEach(({ e, o, grey, big: b, keys }) => { const from = e * L * k, gap = half - L * k; o.position.set(e < 0 ? -half : from, y(e * L), 0); grey.visible = big < 0.5; grey.position.y = -0.036; grey.scale.x = gap; b.visible = big > 0.02; b.position.y = -0.19 * big; b.scale.set(gap, Math.max(0.01, big), 1); show(keys, big) })
        cast.visible = t > 0; const white = hold(t, 0.6, 1.8, 4.6, 5.6); snow.visible = white > 0.02; snow.scale.set(k, 1, 1); snow.position.y = 0.012 * white - 0.012; caps.forEach((q) => show(q, white)); show(frost, hold(t, 0.8, 2, 4.7, 5.8)); frost.position.set(0.05, 0.012, 0.0)
        flakes.forEach((q, i) => { const w = (t * 0.45 + dice(i, 2)) % 1; show(q, hold(t, 0.2 + dice(i, 3) * 0.6, 0.6 + dice(i, 3) * 0.6, 4, 4.7)); q.position.set((dice(i, 4) - 0.5) * 2.5 + 0.1 * Math.sin(t * 2 + i), 1.7 * (1 - w), (dice(i, 5) - 0.5) * 1.1) })
        show(sun, hold(t, 4.5, 5.2, 11.4, 12.2)); sun.position.set(0.12, lerp(0.3, 1.0, ramp(t, 4.5, 6.4)) - 1.0 * ramp(t, 11.3, 12.2), -0.75); sun.rotation.z = t * 0.5
        const sail = part(t, 5.8, 11.8); show(yacht, hold(t, 5.9, 6.4, 11.2, 11.8)); yacht.position.set(lerp(-0.2, 0.2, sail), 0.02 + 0.006 * Math.sin(t * 3), lerp(-0.62, 0.72, sail)); yacht.rotation.set(0.1, -Math.PI / 2 + 0.25, 0, 'YXZ')
      },
      focus: 0.092, look: [0, 0.78, 0], walk: [[0, 38, 20]], photo: 9.0,
    })
    void s
  }
  void smooth; void face
}

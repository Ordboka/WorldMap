// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll, face, limb, show } from '../shared'
import { INTO, OUT, ground } from './ground'
import { band, birch, patch, pavilion } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot } = land

  // ---------- Döda fallet ----------
  {
    const s = spot('deadfall'), g = kit.live(root, s.x, s.y, s.z), R = 1.3, local = ([a, b]: readonly [number, number]) => { const [x, z] = land.at(a, b); return [x - s.x, z - s.z] as const }, [inX, inZ] = local(INTO), [outX, outZ] = local(OUT)
    const FALL = -0.42, cutAt = (z: number) => 0.46 + 0.05 * Math.sin(z * 4 + 1), rim = (x: number, z: number) => ramp(R - Math.hypot(x, z), 0, 0.26)
    /** 1796: a ridge of sand holds back a lake, and the only way out is over the rocks on the left. */
    const then = (x: number, z: number) => {
      const top = lerp(0.6, 0.03, ramp(z, 0.02, 0.62)) + 0.035 * Math.sin(x * 7 + z * 3) * ramp(0.5 - z, 0, 0.4), k = Math.hypot((x - 0.02) / 0.98, (z + 0.52) / 0.42)
      let y = lerp(0.03, top, ramp(k, 0.68, 1))
      const side = Math.abs(x - FALL + 0.04 * Math.sin(z * 9)); if (z > -0.34 && z < 0.75) { const bed = z < -0.05 ? 0.42 : lerp(0.42, 0.03, part(Math.floor((z + 0.05) * 9) / 9 + 0.4 * Math.max(0, ((z + 0.05) * 9) % 1 - 0.6) / 4, 0, 0.5)); y = lerp(Math.min(y, bed), y, ramp(side, 0.17, 0.3)) }
      return y * rim(x, z) - 0.02 * (1 - rim(x, z))
    }
    /** How it has looked ever since: the river runs through the ridge, at the bottom. */
    const RIVER: P3[] = [[inX, 0.05, inZ], [-0.62, 0.05, -0.68], [-0.2, 0.05, -0.52], [0.24, 0.05, -0.48], [cutAt(-0.2), 0.05, -0.18], [cutAt(0.2), 0.05, 0.2], [cutAt(0.6), 0.05, 0.6], [0.52, 0.045, 1], [outX, 0.04, outZ]], line = new T.CatmullRomCurve3(RIVER.map((v) => V(...v))), flow = line.getSpacedPoints(60)
    const now = (x: number, z: number) => { const d = flow.reduce((m, v) => Math.min(m, Math.hypot(v.x - x, v.z - z)), 9), y = then(x, z); return lerp(Math.min(y, 0.012), y, ramp(d, 0.09, 0.27)) }
    const rock = (x: number, z: number) => Math.abs(x - FALL) < 0.27 && z > -0.36 && z < 0.72
    const soil = patch(kit, g, R, 0.075, now, (y, steep, w, x, z) => rock(x, z) ? ['#a59a94', '#b7aca2', '#958b88', '#c2b8ab'][Math.floor(w * 4)] : steep > 0.75 && Math.hypot(x - 0.46, (z - 0.1) / 2.4) < 0.36 ? ['#d3b274', '#c6a263', '#dcc08a'][Math.floor(w * 3)] : z < -0.12 && y < 0.3 ? ['#a9b45c', '#c2b862', '#97a854'][Math.floor(w * 3)] : ['#748a49', '#82904a', '#a39548', '#6d8547'][Math.floor(w * 4)], { then })
    const blue = kit.water('#2b78a6', '#8fd0de'), white = '#eaf5f8'
    band(kit, g, blue, flow.map((v): P3 => [v.x, v.y, v.z]), () => 0.17)
    for (const [x, z, h, i] of [[-1.02, -0.1, 0.5, 0], [-0.86, 0.12, 0.42, 1], [-1.08, -0.42, 0.44, 2], [0.86, -0.02, 0.5, 3], [1.04, -0.24, 0.46, 4], [0.84, 0.3, 0.4, 5], [-0.95, 0.42, 0.34, 6], [1.06, 0.1, 0.4, 7], [0.98, 0.52, 0.36, 8], [-0.06, 0.2, 0.32, 9]] as const) { const y = then(x, z) - 0.03; if (i % 3 === 1) birch(kit, g, x, y, z, h, i); else kit.spruce(g, x, z, h, y, { color: ['#2c5f48', '#356a48'][i % 2] }) }
    // A walk of boards over the lip, and people who came to look at no water.
    const today = kit.live(g), LIP = 0.5; kit.box(today, '#b08a5c', 0.68, 0.022, 0.11, FALL, LIP, 0.02); for (let i = 0; i < 5; i++) { const x = FALL - 0.32 + i * 0.16; kit.box(today, '#8a6a4c', 0.018, 0.13, 0.018, x, LIP, 0.07); kit.box(today, '#8a6a4c', 0.022, 0.12, 0.022, x, LIP - 0.11, 0.02) } kit.box(today, '#8a6a4c', 0.68, 0.016, 0.02, FALL, LIP + 0.12, 0.07)
    ;[-0.12, 0.08].forEach((x, i) => { const d = doll(kit, today, ['#d8573c', '#3f78b5'][i], { hair: ['#c9a25a', '#5a3524'][i], hat: i ? '#e0b84c' : undefined }); d.scale.setScalar(0.38); d.position.set(FALL + x, LIP + 0.02, 0.01); d.rotation.y = 0.3 - i * 0.5 })
    // What there was: the lake, the water over the rocks, and the stream below.
    const cast = kit.live(g), lake = kit.live(cast), over = kit.live(cast), below = kit.live(cast), disc = kit.disk(lake, blue, 1, 0.012, 0.02, 0, -0.5, 1, 40); disc.scale.set(0.98, 1, 0.47)
    const drop: P3[] = [-0.3, -0.18, -0.06, 0.04, 0.14, 0.24, 0.34, 0.44, 0.54, 0.64].map((z) => [FALL - 0.02 * Math.sin(z * 9), Math.max(0.055, then(FALL, z - 0.03), then(FALL, z)) + 0.035, z]); band(kit, over, white, drop, (k) => 0.36 - 0.06 * k); for (const [o, w, c] of [[-0.09, 0.07, '#9ccfe2'], [0.08, 0.06, '#b9e0ec'], [0, 0.035, '#8cc4dc']] as const) band(kit, over, c, drop.map(([x, y, z]) => [x + o, y + 0.012, z]), () => w)
    band(kit, below, blue, new T.CatmullRomCurve3([V(FALL, 0.066, 0.58), V(FALL + 0.12, 0.06, 0.82), V(-0.02, 0.055, 1.02), V(0.28, 0.05, 1.14), V(outX, 0.045, outZ)]).getPoints(30).map((v): P3 => [v.x, v.y, v.z]), () => 0.2)
    const spray = Array.from({ length: 16 }, (_, i) => { const q = kit.live(over); kit.ball(q, '#ffffff', 0.018 + 0.016 * dice(i, 2)); return q }), rush = Array.from({ length: 34 }, (_, i) => { const q = kit.live(cast); kit.ball(q, i % 3 ? '#ffffff' : '#a9d6e6', 0.05 + 0.04 * dice(i, 3), 0, 0, 0, 0.04 + 0.03 * dice(i, 4)); return q })
    const logs = [0, 1].map((i) => { const o = kit.live(cast), halves = [-1, 1].map((e) => { const h = kit.live(o); kit.rod(h, '#a9794c', [0, 0, 0], [e * 0.13, 0, 0], 0.024); kit.ball(h, '#e6c896', 0.02, e * 0.13, 0, 0, 0.02, 0.02); return h }); return { o, halves, at: 1.7 + i * 1.3 } })
    const huss = doll(kit, cast, '#2f3f6a', { hat: '#23232b', tall: true, trousers: '#d9cdb0' }), point = limb(kit, huss, '#2f3f6a', 1), men = [0, 1, 2].map((i) => { const d = doll(kit, cast, ['#8a5a3c', '#6f7a4a', '#a8483a'][i], { hat: ['#5a4634', '#3a3230', '#6b5a44'][i], trousers: '#4a4038' }), arm = limb(kit, d, ['#8a5a3c', '#6f7a4a', '#a8483a'][i], 1); kit.rod(arm, '#b08a5c', [0.02, -0.03, 0.02], [0.02, -0.24, 0.16], 0.012); kit.box(arm, '#6b6f78', 0.07, 0.09, 0.015, 0.02, -0.32, 0.18); return { d, arm } })
    const salmon = [0, 1, 2].map(() => { const q = kit.live(cast); kit.ball(q, '#c9cfd6', 0.085, 0, 0, 0, 0.032, 0.022); kit.ball(q, '#e59a86', 0.07, 0, -0.012, 0, 0.022, 0.02); kit.cut(q, '#9aa4ae', [[-0.07, 0], [-0.13, 0.04], [-0.13, -0.04]], 0.012); return q }), perch: P3[] = [[0.86, 0.95, 0.03], [0.84, 0.57, 0.38], [1.02, 0.92, -0.16]]
    const LAKE = 0.475
    act('deadfall', g, {
      seconds: 14,
      cues: [[0.3, () => sound.hiss({ from: 300, to: 1500, dur: 1.2, vol: 0.1 })], [1.2, () => sound.hiss({ from: 1100, to: 900, dur: 4.6, vol: 0.14 })], ...[2.75, 4.05].map((q): Cue => [q, () => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.26 }); sparks.burst(V(s.x + FALL, s.y + 0.15, s.z + 0.62), { n: 12, colors: ['#ffffff', '#e6c896'], up: 1, speed: 0.8 }) }]), ...[2.4, 3, 3.6, 4.2, 4.8].map((q): Cue => [q, () => sound.hiss({ from: 1900, to: 700, dur: 0.16, vol: 0.07 })]), [5.4, () => { sound.hiss({ from: 200, to: 900, dur: 3.4, vol: 0.42 }); sound.note(24, { voice: 'organ', dur: 3, vol: 0.26 }) }], [6, () => sparks.burst(V(s.x + 0.48, s.y + 0.4, s.z + 0.3), { n: 60, colors: ['#ffffff', '#d3b274', '#a9d6e6'], up: 1.8, speed: 1.6 })], [9.4, () => sound.tune('67:1 66:1 65:1 64:3', { bpm: 150, voice: 'wood', vol: 0.13 })]],
      play(t) {
        // A lake, a waterfall that breaks timber, and a clever plan. Then the river likes the plan better than anybody had hoped.
        cast.visible = t > 0; const back = ramp(t, 0.2, 1.2), burst = 1 - (1 - part(t, 5.3, 7.4)) ** 2, dig = ramp(t, 2.2, 5)
        soil.morph((x, z) => { const way = Math.abs(x - cutAt(z)), ditch = z > -0.3 && way < 0.1 ? 0.22 * dig * ramp(0.62 - z, 0, 0.2) : 0; return Math.min(back, 1 - ditch) * (1 - burst) }, t > 0 && burst < 1 ? 1 + Math.round(back * 400) + Math.round(dig * 200) * 1000 + Math.round(burst * 400) * 1e6 : 0)
        const level = t < 5.4 ? lerp(0, LAKE, back) : LAKE * (1 - part(t, 5.6, 8.6) ** 0.8); lake.visible = level > 0.03; lake.position.y = level + 0.004 * Math.sin(t * 5)
        const falls = ramp(t, 0.9, 1.6) * (1 - ramp(t, 6.1, 7.3)); over.visible = falls > 0.01; over.position.y = -0.09 * (1 - falls); below.visible = falls > 0.01; below.position.y = -0.07 * (1 - falls)
        spray.forEach((q, i) => { const k = (t * 1.1 + i / 16) % 1, z = lerp(-0.1, 0.6, k); q.position.set(FALL + (dice(i, 5) - 0.5) * 0.28, Math.max(0.05, then(FALL, z)) + 0.06 + 0.03 * Math.sin(k * 30 + i), z) })
        logs.forEach(({ o, halves, at }) => { const k = part(t, at, at + 1.05), z = lerp(-0.62, 0.62, k), hit = part(t, at + 1.05, at + 1.5); show(o, hold(t, at - 0.2, at, at + 1.7, at + 2)); o.position.set(FALL + 0.02, (z < -0.1 ? LAKE : Math.max(0.05, then(FALL, z))) + 0.06, z + 0.22 * hit); o.rotation.set(0, 0.4 + 0.9 * k, 0); halves.forEach((h, i) => { h.position.set((i ? 1 : -1) * 0.09 * hit, 0.12 * hop(t, at + 1.05, at + 1.4), 0); h.rotation.z = (i ? 1 : -1) * 0.8 * hit; h.rotation.y = 0.9 * hit * (i ? 1 : -0.4) }) })
        rush.forEach((q, i) => { const from = 5.5 + 2.6 * (i / 34), k = part(t, from, from + 1.1), p = line.getPoint(lerp(0.36, 0.97, k)), wild = 0.16 * (1 - part(t, 7.4, 8.8)); show(q, hold(t, from, from + 0.1, from + 1, from + 1.15) * 1.25); q.position.set(p.x + (dice(i, 6) - 0.5) * 0.24, 0.09 + wild * dice(i, 7) + 0.06 * Math.abs(Math.sin(t * 14 + i)) + 0.22 * (1 - k) * (1 - part(t, 5.5, 6.6)), p.z) })
        const shock = hold(t, 5.5, 5.7, 12.6, 13); show(huss, hold(t, 1.4, 1.8, 12.9, 13.5), 0.52); huss.position.set(0.05, then(0.05, 0.12), 0.12); face(huss, t < 8.4 ? 0.8 : -0.9, 0.55); point.rotation.x = -1.6 * hold(t, 1.9, 2.2, 5.4, 5.7) - 2.7 * hold(t, 8.6, 9, 12.6, 13) + 0.12 * Math.sin(t * 9) * hold(t, 9, 9.2, 12.4, 12.6); huss.rotation.z = 0.1 * boing(t, 5.6, 14, 2)
        men.forEach(({ d, arm }, i) => {
          const run = ramp(t, 5.35 + i * 0.08, 6 + i * 0.08), z0 = [0.02, 0.2, 0.4][i], x = lerp(cutAt(z0) + (i === 1 ? -0.02 : 0.03), [0.72, 0.76, 0.72][i], run), z = lerp(z0, [-0.06, 0.13, 0.32][i], run), y = then(x, z) - (1 - run) * 0.1 * dig
          show(d, hold(t, 1.6 + i * 0.15, 2 + i * 0.15, 12.9, 13.5), 0.46); d.position.set(x, y + 0.12 * hop(t, 5.35 + i * 0.08, 6 + i * 0.08), z); face(d, run > 0.5 ? -1 : 0.25, run > 0.5 ? 0.35 : 1); arm.rotation.x = -0.75 - 0.6 * Math.sin(t * 10.5 + i * 2) * hold(t, 2, 2.2, 5.1, 5.3) - 0.5 * shock; 
        })
        salmon.forEach((q, i) => { const a = 6 + i * 0.35, k = part(t, a, a + 0.8), from = line.getPoint(0.62), [x, y, z] = perch[i]; show(q, hold(t, a, a + 0.1, 12.6 + i * 0.1, 13.1 + i * 0.1), 1.25); q.position.set(lerp(from.x, x, k), lerp(0.15, y, k) + 0.5 * 4 * k * (1 - k), lerp(from.z, z, k)); q.rotation.set(0, 0.3, k < 1 ? -t * 9 : -0.5 + 0.35 * boing(t, a + 0.8, 16, 1.2)) })
        show(today, 1 - hold(t, 0.1, 0.6, 13.3, 13.8))
      },
      focus: 0.11, look: [0.02, 0.5, 0.1], walk: [[0, 0, 42]], photo: 6.5,
    })
  }

  // ---------- the Thai pavilion ----------
  {
    const s = spot('pavilion'), g = kit.live(root, s.x, s.y, s.z), deep = kit.live(g), temple = pavilion(kit, deep), DOWN = 1.62; temple.scale.setScalar(0.88)
    kit.disk(g, '#8fae58', 0.84, 0.014, 0, 0, 0, 0.82, 30)
    // A pond with a small bridge, as there is, and birches all around.
    const pond = kit.disk(g, kit.water('#3f7f94', '#a5d3d6'), 0.17, 0.012, 0.5, 0.012, 0.5, 0.17, 20); pond.scale.x = 1.5; kit.tube(g, '#a8483a', [[0.5, 0.03, 0.34], [0.5, 0.09, 0.5], [0.5, 0.03, 0.67]], 0.022); for (const e of [-0.045, 0.045]) kit.tube(g, '#8a3a30', [[0.5 + e, 0.09, 0.34], [0.5 + e, 0.15, 0.5], [0.5 + e, 0.09, 0.67]], 0.009)
    for (const [x, z, h, i] of [[-0.72, 0.1, 0.5, 0], [-0.7, -0.3, 0.58, 1], [-0.4, -0.7, 0.55, 2], [0.42, -0.7, 0.56, 3], [0.72, -0.28, 0.52, 4], [0.05, -0.78, 0.5, 5]] as const) birch(kit, g, x, 0, z, h, i)
    const cast = kit.live(g), mud = kit.live(cast); kit.disk(mud, '#6f543c', 0.58, 0.02, 0, 0.006, 0, 0.55, 26); for (const [x, z, r] of [[-0.2, 0.15, 0.12], [0.22, -0.1, 0.15], [0.05, 0.32, 0.09], [-0.25, -0.24, 0.1]]) kit.disk(mud, '#5c4431', r, 0.008, x, 0.024, z, r * 0.95, 14)
    const monks = [0, 1, 2].map((i) => { const d = doll(kit, cast, '#e08a2c', { skirt: '#d67c22', hair: '#d9ab84', skin: '#d9ab84' }); d.rotation.order = 'YXZ'; kit.rod(d, '#c96a1c', [-0.075, 0.33, 0.05], [0.07, 0.19, 0.085], 0.025); const arms = [-1, 1].map((e) => { const a = limb(kit, d, '#d9ab84', e, 0.13, '#d9ab84'); a.rotation.set(-1.75, 0, e * 0.45); return a }); void arms; return d })
    const petals = Array.from({ length: 12 }, (_, i) => { const q = kit.live(cast); kit.ball(q, ['#fff6da', '#f2c230', '#e58fb0'][i % 3], 0.018); return q })
    const builder = doll(kit, cast, '#f2a13a', { hat: '#f4d23a', trousers: '#33507a' }), hands = [-1, 1].map((e) => limb(kit, builder, '#f2a13a', e)), pole = kit.live(cast); for (let i = 0; i < 9; i++) kit.disk(pole, i % 2 ? '#d8402f' : '#ffffff', 0.017, 0.13, 0, -1.17 + i * 0.13, 0, 0.017, 8)
    const PILES = [[-0.28, -0.12], [0.02, -0.28], [0.3, -0.06], [-0.12, 0.2], [0.2, 0.24]].map(([x, z], i) => { const o = kit.live(cast), w = kit.live(cast); for (let k = 0; k < 3; k++) kit.box(o, k % 2 ? '#b9b4aa' : '#cfcabf', 0.075, 0.4, 0.075, 0, k * 0.4, 0).scale.y = 0.4; kit.box(w, '#f2b21f', 0.13, 0.13, 0.13); kit.box(w, '#33363e', 0.135, 0.03, 0.135, 0, 0.05, 0); return { o, w, x, z, at: 5.1 + i * 0.32 } }), BLOWS = 5, GAP = 0.42
    const guests = [0, 1, 2, 3].map((i) => { const d = doll(kit, cast, ['#c8507a', '#f4efe3', '#3f78b5', '#e0b84c'][i], { skirt: i % 2 ? undefined : ['#5a3a6a', '', '#2f4a6a'][i], hair: ['#23202a', '#e2c069', '#23202a', '#8a5a34'][i], skin: ['#d9ab84', '#f0c09a', '#d9ab84', '#f0c09a'][i] }), bunch = kit.group(d, 0, 0.27, 0.15); for (let k = 0; k < 6; k++) kit.ball(bunch, ['#f2c230', '#ffffff', '#e0679a'][k % 3], 0.035, 0.045 * Math.cos(k), 0.035 * Math.sin(k * 1.4), 0.02 * Math.sin(k)); kit.cone(bunch, '#4f8f4c', 0.03, 0.09, 0, -0.1, 0, 6); for (const e of [-1, 1]) limb(kit, d, ['#c8507a', '#f4efe3', '#3f78b5', '#e0b84c'][i], e, 0.14).rotation.set(-1.4, 0, e * 0.4); return d })
    act('pavilion', g, {
      seconds: 14,
      cues: [[0.3, () => sound.hiss({ from: 700, to: 150, dur: 1.2, vol: 0.12 })], [1.6, () => { for (const [n, d] of [[62, 0], [69, 0.5], [74, 1]] as const) sound.note(n, { voice: 'bell', dur: 1.8, vol: 0.12, delay: d }) }], [4, () => sound.glide(500, 90, { dur: 0.9, vol: 0.09 })], [4.85, () => sound.tune('55:.5 54:1', { bpm: 200, voice: 'wood', vol: 0.14 })], ...PILES.flatMap(({ at }, i) => Array.from({ length: BLOWS }, (_, k): Cue => [at + GAP * (k + 0.8), () => sound.note(33 + i, { voice: 'wood', dur: 0.12, vol: 0.13 })])), [8.9, () => sound.tune('62:.5 64:.5 67:.5 69:.5 72:.5 74:.5 76:.5 79:2', { bpm: 280, voice: 'glass', vol: 0.12 })], [10.2, () => { sparks.burst(V(s.x, s.y + 1.4, s.z), { n: 40, colors: ['#e0ae3c', '#fff0b8'], up: 1.2, speed: 1 }); sound.note(50, { voice: 'bell', dur: 2.4, vol: 0.14 }) }]],
      play(t) {
        // Back to before it was built: a blessing, a stick that finds no bottom, very long legs, and then the pavilion stands on them.
        cast.visible = t > 0; builder.rotation.order = 'YXZ'; const gone = hold(t, 0.2, 1.4, 8.8, 10.2); deep.position.y = -DOWN * gone; deep.visible = gone < 0.999; mud.position.y = -0.04 * (1 - hold(t, 0.1, 0.5, 9.8, 10.4)); mud.visible = t > 0.1 && t < 10.5
        monks.forEach((d, i) => { const off = ramp(t, 3.3, 4.2); show(d, hold(t, 1.1 + i * 0.12, 1.5 + i * 0.12, 3.8, 4.3), 0.62); const a = 2.6 + i * 0.42 - 0; d.position.set(Math.cos(a) * 0.62 - 0.12 * off, 0.02 + 0.015 * Math.abs(Math.sin(t * 9 + i)) * (off > 0 && off < 1 ? 1 : 0), Math.sin(a) * 0.5 + 0.12 * off); face(d, off > 0.05 ? -1 : -d.position.x, off > 0.05 ? 0.5 : -d.position.z + 0.1); d.rotation.x = 0.28 * hold(t, 2, 2.3, 2.9, 3.2) })
        petals.forEach((q, i) => { const k = part(t, 1.9 + i * 0.07, 2.9 + i * 0.07), a = i * 2.4; show(q, k > 0 ? hold(t, 1.9, 1.95, 4.6, 5) : 0, 1.3); q.position.set(lerp(-0.4, 0.34 * Math.cos(a), k), 0.03 + 0.28 * (1 - k) + 0.5 * k * (1 - k), lerp(0.12, 0.3 * Math.sin(a), k)) })
        const sink = ramp(t, 4, 4.9), stare = hold(t, 4.8, 5, 5.6, 5.8); show(builder, hold(t, 3.3, 3.7, 9.6, 10.1), 0.62); builder.position.set(lerp(0.36, 0.74, ramp(t, 5.5, 6)), 0.02, lerp(0.4, 0.12, ramp(t, 5.5, 6))); face(builder, -0.6, t < 5.5 ? 0.35 : 0.1); builder.rotation.x = 0.4 * stare; hands.forEach((h) => { h.rotation.x = -1.3 - 0.9 * (1 - sink) * hold(t, 3.6, 3.8, 6, 6.2) + 0.4 * stare + (t > 5.8 ? -1.2 + 0.25 * Math.sin(t * 15) : 0) })
        show(pole, hold(t, 3.5, 3.8, 5, 5.05)); pole.position.set(0.24, lerp(1.22, 0, sink) + 0.05 * Math.sin(t * 12) * (1 - part(t, 3.8, 4)), 0.47)
        PILES.forEach(({ o, w, x, z, at }) => { const k = part(t, at, at + BLOWS * GAP) * BLOWS, n = Math.floor(k), f = k - n, down = Math.min(BLOWS, n + ramp(f, 0.75, 0.95)) / BLOWS, top = 1.2 * (1 - down) + 0.02; show(o, t > at - 0.35 && t < 9.6 ? ramp(t, at - 0.35, at) : 0); o.position.set(x, top - 1.2, z); show(w, hold(t, at - 0.3, at, at + BLOWS * GAP, at + BLOWS * GAP + 0.25)); w.position.set(x, top + 0.02 + (f < 0.75 ? 0.3 * Math.sin((f / 0.75) * Math.PI * 0.5) : 0.3 * (1 - ramp(f, 0.75, 0.95))), z) })
        guests.forEach((d, i) => { const k = ramp(t, 10 + i * 0.15, 11.3 + i * 0.15), x = -0.24 + i * 0.16, bow = hold(t, 11.7, 12, 12.4, 12.8); show(d, hold(t, 9.9 + i * 0.15, 10.3 + i * 0.15, 13.1, 13.7), 0.5); d.position.set(x, 0.02 + 0.02 * Math.abs(Math.sin(t * 9 + i)) * (k > 0 && k < 1 ? 1 : 0), lerp(1.0, 0.72, k)); d.rotation.set(-0 + 0, Math.PI + 0.15 * (i - 1.5), 0); d.rotation.x = -0.35 * bow })
      },
      focus: 0.095, look: [0, 0.68, 0.05], walk: [[0, -18, 32]], photo: 12.1,
    })
  }

}

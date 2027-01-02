// The small things: a ball on a ball, a man in an armchair, and in the forest a door and a light.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2, P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { globe } from '../models'
import { ground } from './ground'
import { WHITE, around, lump } from './models'
import { at, here, spot } from './sights'
import { aside } from './sun'

type Stage = World3D
export function secrets(s: Stage) { skyview(s); girl(s); song(s); garden(s); snow(s); nisse(s); angel(s); candles(s) }

/** Globen itself, with the lift on its outside. When it is the Sun, in sun.ts, it does not move either. */
function skyview({ kit, root }: Stage) {
  const X = -0.34, Z = -8.72, R = 0.78, y = ground(X, Z) - 0.01, stand = kit.group(root, X, y, Z); globe(kit, stand, R); kit.disk(root, '#cfcabf', 1.0, 0.015, X, y, Z, 1.0, 40)
  const g = kit.group(root, X, y + R * 0.82, Z), LOW = 1.72, HIGH = 0.16; g.rotation.y = -0.62 // the rails run up towards the south-west
  const on = (a: number, r: number, x = 0): P3 => [x, Math.cos(a) * r, Math.sin(a) * r]
  for (const s of [-0.075, 0.075]) for (const u of [-0.028, 0.028]) kit.tube(g, '#8f99a3', Array.from({ length: 14 }, (_, i) => on(lerp(LOW, HIGH, i / 13), R + 0.03, s + u)), 0.007); for (let i = 0; i < 12; i++) { const a = lerp(LOW, HIGH, i / 11), o = kit.group(g, ...on(a, R + 0.008)); o.rotation.x = a; kit.box(o, '#b4bcc2', 0.24, 0.016, 0.012) }
  for (const [a, x] of [[1.72, -0.075], [0.9, 0.075]]) { const o = kit.group(g, ...on(a, R + 0.13, x)); kit.mesh(o, new T.SphereGeometry(0.1, 16, 12), kit.glass('#8fd0ee', 0.5)); kit.ring(o, '#2f6f96', 0.101, 0.008).rotation.x = Math.PI / 2; kit.disk(o, '#6a7480', 0.07, 0.012, 0, -0.056, 0) }
}

/** She starts alone. Then the others come in, and the lights. The tune is our own. */
function girl({ kit, root, sound, secret }: Stage) {
  const g = at(kit, root, -0.5, -7.62, -0.2); aside.length = 0; aside.push(g); kit.disk(g, '#4a5260', 0.34, 0.05, 0, 0, -0.02, 0.33, 28); kit.disk(g, '#5a6472', 0.3, 0.006, 0, 0.05, -0.02, 0.3, 28)
  const her = actor(kit, g, '#f4efe4', { skirt: '#f4efe4', hair: '#a5713f', size: 0.6 }); her.at(0, 0.055, 0.02, 0); kit.ball(her.d, '#a5713f', 0.07, 0, 0.39, -0.055, 0.1, 0.05); kit.rod(g, '#26262e', [0.07, 0.05, 0.12], [0.02, 0.26, 0.1], 0.006); kit.ball(g, '#26262e', 0.02, 0.02, 0.265, 0.1)
  const band = ([[-0.5, 0.04], [-0.38, -0.24], [-0.14, -0.34], [0.14, -0.34], [0.38, -0.24], [0.5, 0.04]] as P2[]).map(([x, z], i) => { const a = actor(kit, g, '#26272c', { hair: ['#6d4630', '#e2c07a', '#4a3528'][i % 3], skirt: i % 2 ? '#26272c' : undefined, size: 0.52 }); a.at(x, 0, z, Math.atan2(-x, 0.5 - z)); const v = kit.live(a.d, -0.09, 0.35, 0.09); v.rotation.set(0.2, 0.5, 0.1); kit.ball(v, '#9c5a2c', 0.035, 0, 0, 0, 0.014, 0.055); kit.box(v, '#3a2a22', 0.012, 0.01, 0.13, 0, 0.012, 0.07); const bow = kit.live(a.R, 0.02, -0.18, 0); kit.rod(bow, '#e9dcc0', [0, 0, 0], [-0.19, 0.03, 0.02], 0.005); return a })
  const lamps = Array.from({ length: 5 }, (_, n) => { const o = kit.live(g); for (let i = 0; i < 14; i++) { const k = n * 14 + i; if (i % 2) { const u = -1.7 + 2.1 * dice(k, 5), v = -0.45 + 1.1 * dice(k, 6), q = g.worldToLocal(new T.Vector3(-0.34 + 0.8 * Math.cos(v) * Math.sin(u), ground(-0.34, -8.72) + 0.63 + 0.8 * Math.sin(v), -8.72 + 0.8 * Math.cos(v) * Math.cos(u))); kit.ball(o, kit.lit(['#ffe09a', '#ffcf70'][k % 2]), 0.024, q.x, q.y, q.z); continue } const a = 0.3 + dice(k, 1) * 2.5, r = 0.62 + 0.5 * dice(k, 2); kit.ball(o, kit.lit(['#fff2c4', '#ffe09a', '#ffffff'][k % 3]), 0.014, Math.cos(a) * r, 0.1 + 0.16 * dice(k, 3), Math.sin(a) * r * 0.55 + 0.12) } return o }), beams = [-1, 1].map((s) => { const o = kit.live(g, s * 0.1, 0.3, 0); kit.halo(o, '#ffe9b8', 0.7, 0, 0, 0.05, { always: true, strength: 0.3 }); return o })
  const pose = (t: number) => {
    const sing = hold(t, 0.8, 1.6, 14, 15); her.d.rotation.z = 0.05 * Math.sin(t * 1.3) * sing; her.arms(0.3 + 0.5 * sing + 1.1 * hold(t, 9, 10, 12.6, 13.6), 1.5 * sing + 0.3)
    band.forEach((a, i) => { const k = here(t, 3.6 + i * 0.3, 15.6); a.seen(k); a.L.rotation.x = -1.7; a.R.rotation.x = -1.35; a.R.rotation.z = -0.45 + 0.3 * Math.sin(t * 2.6 + (i % 2) * 0.4) })
    lamps.forEach((o, i) => { const k = hold(t, 6.4 + i * 0.9, 7.2 + i * 0.9, 14.6, 15.6); o.visible = k > 0.02; o.position.y = -0.1 * (1 - k) + 0.008 * Math.sin(t * 1.3 + i) }); beams.forEach((o, i) => { const k = hold(t, 0.6, 1.8, 14.4, 15.6); o.visible = k > 0.02; o.scale.setScalar(Math.max(0.01, k * (1 + 0.05 * Math.sin(t + i)))) })
  }
  const TUNE: [number, number][] = [[1.2, 64], [1.9, 67], [2.6, 71], [3.3, 69], [4.4, 67], [5.1, 64], [5.8, 62], [6.9, 64], [7.6, 67], [8.3, 72], [9, 71], [10.1, 74], [10.8, 72], [11.5, 67], [12.6, 69], [13.3, 67]]
  secret('betterday', g, {
    seconds: 16, solo: true,
    cues: [...TUNE.map(([t, n]) => cue(t, () => sound.note(n, { voice: 'glass', dur: 1.1, vol: 0.09 }))), ...([[4.4, [48, 55]], [6.9, [45, 52]], [9, [43, 55]], [10.1, [41, 53]], [12.6, [43, 50]], [13.9, [48, 55, 64]]] as [number, number[]][]).map(([t, ns]) => cue(t, () => ns.forEach((n) => sound.note(n, { voice: 'organ', dur: 2.1, vol: 0.035 }))))],
    play: pose, idle(t) { her.d.rotation.z = 0.02 * Math.sin(t) }, focus: 0.075, look: [0, 0.46, 0], walk: [[0, -46, 22, 0.8], [7, -48, 24, 1], [16, -46, 24, 1.1]], photo: 11,
  })
  pose(0)
}

/** One man sings. Nobody sings that song alone for long. */
function song({ kit, root, sound, sparks, secret }: Stage) {
  const g = at(kit, root, -0.6, -4.95, 0.1), GREEN = '#2f9a5a'; kit.box(g, '#c9c3b4', 1.3, 0.012, 0.7)
  const scarf = (p: T.Object3D, wide: number) => { for (let i = 0; i < 7; i++) kit.box(p, i % 2 ? WHITE : GREEN, wide / 7 + 0.001, 0.05, 0.014, ((i + 0.5) / 7 - 0.5) * wide, 0, 0) }
  const man = actor(kit, g, GREEN, { hair: '#8a5a3a', trousers: '#3a4a6a', size: 0.64 }), his = kit.live(man.d); scarf(his, 0.34); kit.ball(man.d, '#8a5a3a', 0.05, 0, 0.4, 0.06, 0.04)
  const all = Array.from({ length: 12 }, (_, i) => { const a = actor(kit, g, i % 3 ? GREEN : WHITE, { hair: ['#6d4630', '#e2c07a', '#2b2430', '#d9a85a'][i % 4], skirt: i % 4 === 1 ? '#3a4a6a' : undefined, hat: i % 5 === 2 ? GREEN : undefined, size: i % 5 === 4 ? 0.42 : 0.56 }); if (i % 2) { const s = kit.live(a.d); scarf(s, 0.3); return { a, s } } return { a, s: undefined } })
  const flags = [-0.52, 0.52].map((x) => { const o = kit.live(g, x, 0.012, -0.22); kit.rod(o, '#e9e2d0', [0, 0, 0], [0, 0.72, 0], 0.01); for (let i = 0; i < 4; i++) kit.box(o, i % 2 ? WHITE : GREEN, 0.3, 0.055, 0.012, 0.16, 0.46 + i * 0.055, 0); return o })
  const TO: P2[] = [[-0.16, -0.02], [0.17, -0.04], [-0.32, 0.06], [0.33, 0.05], [-0.08, -0.17], [0.09, -0.18], [-0.26, -0.14], [0.27, -0.15], [-0.44, -0.08], [0.45, -0.09], [-0.18, -0.29], [0.19, -0.29]], NOTES = [55, 60, 60, 62, 64, 64, 62, 60, 57, 60, 62, 55]
  const pose = (t: number) => {
    const sway = 0.14 * Math.sin(t * 3.1) * hold(t, 1, 1.6, 12.2, 13), high = hold(t, 0.9, 1.5, 12.4, 13.2); man.at(0, 0.012, 0.14, 0); man.d.rotation.z = sway; man.arms(0.5 + 2.3 * high); his.position.set(0, lerp(0.33, 0.535, high), lerp(0.1, 0.03, high)); his.scale.x = lerp(0.6, 1, high)
    all.forEach(({ a, s }, i) => { const from = 3 + i * 0.32, k = ramp(t, from, from + 1.3), [x, z] = TO[i]; a.seen(here(t, from - 0.1, 13.9)); a.walk([(x < 0 ? -1 : 1) * 0.72, z + 0.1], [x, z], k, 0.012); if (k >= 1) { a.d.rotation.y = 0; a.d.rotation.z = sway } const up = hold(t, from + 1.3, from + 1.7, 12.8, 13.3); a.arms(0.3 + 2.5 * up); if (s) { s.position.set(0, lerp(0.33, 0.535, up), lerp(0.1, 0.03, up)); s.scale.x = lerp(0.6, 1, up) } })
    flags.forEach((f, i) => { const k = hold(t, 6.6 + i * 0.3, 7.1 + i * 0.3, 13.2, 13.7); show(f, k); f.rotation.z = 0.28 * Math.sin(t * 3.1 + 0.4); f.rotation.y = i ? 0 : 0.2 })
  }
  secret('song', g, {
    seconds: 14,
    cues: [...NOTES.map((n, i) => cue(1.4 + i * 0.92, () => { sound.note(n, { voice: 'organ', dur: 0.9, vol: 0.07 }); if (i > 3) sound.note(n - 12, { voice: 'organ', dur: 0.9, vol: 0.05 + 0.005 * i }); if (i > 6) sound.note(n + 4, { voice: 'brass', dur: 0.8, vol: 0.025 }) })), ...Array.from({ length: 7 }, (_, i) => cue(6 + i * 0.92, () => sound.note(38, { voice: 'wood', dur: 0.12, vol: 0.22 }))), cue(12.5, () => { sound.hiss({ from: 500, to: 1100, dur: 1.3, vol: 0.09 }); sparks.burst(spot(g, 0, 0.8, 0), { n: 24, colors: [GREEN, '#ffffff'], up: 0.6 }) })],
    play: pose, idle(t) { man.arms(0.5 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.4))); man.d.rotation.z = 0.05 * Math.sin(t * 1.4) },
    focus: 0.07, look: [0, 0.4, 0], walk: [[0, -18, 26]], photo: 9.5,
  })
  pose(0)
}

/** One garden seen from close by, with a swing in the oak. */
function garden({ kit, root }: Stage) {
  const g = at(kit, root, 1, 0.95, 0.12); kit.box(g, '#9ccb63', 1.3, 0.012, 0.95, 0, 0, 0)
  kit.house(g, '#e9c46e', -0.3, -0.2, { w: 0.4, d: 0.42, h: 0.28, roof: '#a5523a', pitch: 0.75, trim: WHITE, chimney: true })
  const oak = kit.group(g, 0.38, 0, -0.06); kit.disk(oak, '#7a5a42', 0.06, 0.5, 0, 0, 0, 0.042, 8); kit.rod(oak, '#7a5a42', [0, 0.4, 0], [0.22, 0.52, 0.06], 0.022); const crown = kit.group(oak, 0, 0.42, 0); for (const [x, y, z, r] of [[0, 0.3, 0, 0.27], [0.22, 0.2, 0.02, 0.19], [-0.19, 0.2, 0.03, 0.18], [0.02, 0.22, -0.16, 0.18], [0.04, 0.48, 0, 0.17]]) lump(kit, crown, ['#7fb553', '#8fc05a', '#6fa54b'][Math.round(r * 50) % 3], r, x, y, z)
  for (let i = 0; i < 13; i++) { lump(kit, g, i % 2 ? '#5f9444' : '#6a9f4c', 0.06, -0.62 + i * 0.104, 0.06, 0.43, 0.075, 0.05) }
  const swing = kit.group(g, 0.56, 0.49, 0.0); for (const s of [-0.05, 0.05]) kit.rod(swing, '#d9c9a0', [s, 0, 0], [s, -0.34, 0], 0.005); kit.box(swing, '#9b3a2c', 0.14, 0.014, 0.06, 0, -0.35, 0)
}

/** Snow from the north, up the ramp by hand, and one short flight. */
function snow({ kit, root, sound, sparks, secret }: Stage) {
  const g = at(kit, root, 4.6, -10.85, 1.45), ramp_: P3[] = [[0, 0.86, -0.62], [0, 0.62, -0.38], [0, 0.42, -0.14], [0, 0.33, 0.06], [0, 0.33, 0.14]], wood = '#8a6a4c', curve = new T.CatmullRomCurve3(ramp_.map((p) => new T.Vector3(...p))), v = new T.Vector3()
  const N = 12, white = Array.from({ length: N }, (_, i) => { const a = curve.getPointAt(i / N), b = curve.getPointAt((i + 1) / N), turn = Math.atan2(a.y - b.y, b.z - a.z), put = (c: string, off: number, p: T.Object3D, w: number) => { const m = kit.box(p, c, w, 0.016, a.distanceTo(b) + 0.012, 0, (a.y + b.y) / 2 + off, (a.z + b.z) / 2); m.rotation.x = turn }; put(wood, 0, g, 0.24); if (i % 3 === 0) for (const s of [-0.1, 0.1]) kit.rod(g, wood, [s, 0, a.z], [s, a.y, a.z], 0.014); const o = kit.live(g); put('#f8fbfd', 0.014, o, 0.2); return o }); for (const s of [-0.1, 0.1]) kit.rod(g, wood, [s, 0, 0.12], [s, 0.33, 0.12], 0.014)
  for (let i = 0; i < 3; i++) kit.rod(g, wood, [-0.1, 0.1 + i * 0.22, -0.62 + 0.0 * i], [0.1, 0.28 + i * 0.22, -0.62], 0.009); kit.box(g, wood, 0.3, 0.02, 0.16, 0, 0.86, -0.68)
  const stairs = (k: number): P3 => [0.2, lerp(0, 0.86, k), lerp(0.16, -0.64, k)]; for (let i = 0; i < 12; i++) { const [x, y, z] = stairs((i + 0.5) / 12); kit.box(g, '#a5825c', 0.13, 0.016, 0.07, x, y, z) } for (const s of [0.14, 0.26]) kit.rod(g, wood, [s, -0.02, 0.18], [s, 0.84, -0.66], 0.01)
  const wagon = kit.group(g, 0.34, 0, 0.46); wagon.rotation.y = 0.5; kit.box(wagon, '#7a4a38', 0.34, 0.12, 0.17, 0, 0.05, 0); for (const x of [-0.11, 0.11]) for (const z of [-0.07, 0.07]) kit.disk(wagon, '#2b2b30', 0.035, 0.02, x, 0.035, z - 0.01, 0.035, 10).rotation.x = Math.PI / 2; for (const s of [-0.05, 0.05]) kit.box(wagon, '#9aa0a8', 0.5, 0.01, 0.014, 0, 0.0, s); const load = kit.live(wagon, 0, 0.17, 0); for (const [x, r] of [[-0.09, 0.075], [0.02, 0.09], [0.11, 0.065]]) lump(kit, load, '#f8fbfd', r, x, 0, 0, r * 0.8, 0.07)
  const men = [0, 1, 2].map((i) => { const a = actor(kit, g, '#2b3350', { trousers: '#2b3350', size: 0.44, hair: ['#6d4630', '#e2c07a', '#4a3528'][i] }); kit.ball(a.d, '#e2b04a', 0.105, 0, 0.47, -0.01, 0.075); kit.box(a.d, '#e2b04a', 0.02, 0.045, 0.16, 0, 0.53, -0.01); const b = kit.live(a.d, 0, 0.22, 0.15); kit.disk(b, '#b98a55', 0.07, 0.09, 0, 0, 0, 0.095, 10); const s = kit.live(b, 0, 0.1, 0); lump(kit, s, '#f8fbfd', 0.085, 0, 0, 0, 0.055); return { a, b, s } })
  const jumper = actor(kit, g, '#c9302f', { trousers: '#26272c', hat: '#c9302f', size: 0.46 }); for (const s of [-1, 1]) kit.box(jumper.d, '#8a5a34', 0.04, 0.012, 0.5, s * 0.05, -0.012, 0.04)
  const heap = kit.live(g, -0.1, 0, 0.72); lump(kit, heap, '#f8fbfd', 0.2, 0, 0, 0, 0.1); lump(kit, heap, '#eef4f8', 0.13, 0.15, 0, 0.05, 0.07)
  const LAY = [[-0.38, 0.52], [-0.3, 1], [0.1, 1.04]].map(([x, z]) => { const q = new T.Vector3(x, 0, z).applyAxisAngle(new T.Vector3(0, 1, 0), 1.45); return ground(4.6 + q.x, -10.85 + q.z) - ground(4.6, -10.85) })
  const LAPS = 2, LEN = 2.5, pose = (t: number) => {
    men.forEach(({ a, s }, i) => { const u = t - 0.9 - i * 0.8, lap = Math.floor(u / LEN), k = u < 0 ? 0 : lap >= LAPS ? 0 : (u % LEN) / LEN, up = k < 0.62 ? k / 0.62 : 1 - (k - 0.62) / 0.38, [x, y, z] = stairs(Math.min(1, Math.max(0, up))), w = u < 0 ? 1 - ramp(u, -0.5, 0) : lap >= LAPS ? 1 : 0, away = ramp(u, LAPS * LEN, LAPS * LEN + 1.1) * (1 - ramp(t, 13.2, 14.1)), A = [[0.2, 0.26], [0.14, 0.42], [0.2, 0.6]][i], B = [[-0.38, 0.52], [-0.3, 1], [0.1, 1.04]][i], st = [lerp(A[0], B[0], away), lerp(A[1], B[1], away)]; a.at(lerp(x, st[0], w), lerp(y + 0.012 + 0.014 * Math.abs(Math.sin(t * 10 + i)), LAY[i] * away, w), lerp(z, st[1], w), w ? (t > 8.3 && t < 13.2 ? 1.2 : u < 0 ? lerp(Math.PI, 1.1, w) : -1.4) : k < 0.62 ? Math.PI : 0); a.arms(1.2 + 1.5 * hold(t, 11.3, 11.6, 12.8, 13.2)); show(s, k < 0.62 ? 1 : 0); if (t > 7.6) show(s, t > 13.4 ? part(t, 13.4, 13.9) : 0) })
    white.forEach((o, i) => { const on = ramp(t, 2.3 + i * 0.4, 2.8 + i * 0.4) * (1 - ramp(t, 13.2, 14)); o.visible = on > 0.02; o.scale.x = Math.max(0.01, on) }); load.scale.setScalar(1 - 0.75 * ramp(t, 1, 7) + 0.75 * ramp(t, 13.2, 14)); show(heap, hold(t, 7.4, 8, 13.2, 14))
    const go = part(t, 9, 10.5) ** 1.8, fly = part(t, 10.5, 11.3); jumper.seen(here(t, 7.8, 13.8)); if (fly <= 0) { curve.getPointAt(go, v); const d = curve.getTangentAt(go); jumper.at(0, v.y + 0.03, v.z - 0.02, 0); jumper.d.rotation.x = Math.atan2(-d.y, d.z); jumper.arms(go > 0 ? -0.9 : 0.2) } else { jumper.at(lerp(0, -0.1, fly), lerp(0.36, 0.06, fly * fly) + 0.5 * fly * (1 - fly), lerp(0.12, 0.72, fly), 0); jumper.d.rotation.x = 0.7 * hold(fly, 0, 0.2, 0.7, 1); jumper.arms(fly < 1 ? -0.5 : 2.7 * hold(t, 11.5, 11.8, 13, 13.3)) }
  }
  secret('snow', g, {
    seconds: 14.2,
    cues: [cue(0.3, () => sound.tune('76:.4 72:.8', { bpm: 160, voice: 'brass', vol: 0.07 })), ...Array.from({ length: 16 }, (_, i) => cue(1 + i * 0.36, () => sound.note(50 + (i % 4) * 2, { voice: 'wood', dur: 0.07, vol: 0.13 }))), ...[2.5, 3.3, 4.1, 5, 5.8, 6.6].map((t) => cue(t, () => sound.hiss({ from: 2400, to: 1200, dur: 0.35, vol: 0.07 }))), cue(9, () => sound.hiss({ from: 700, to: 2200, dur: 1.5, vol: 0.08 })), cue(10.5, () => sound.glide(420, 260, { dur: 0.8, vol: 0.06 })), cue(11.3, () => { sound.hiss({ from: 900, to: 300, dur: 0.4, vol: 0.16 }); sparks.burst(spot(g, -0.1, 0.15, 0.72), { n: 24, colors: ['#ffffff', '#dcebf4'], up: 0.5 }) }), cue(11.7, () => sound.tune('67:.5 72:.5 76:1', { bpm: 180, voice: 'brass', vol: 0.07 }))],
    play: pose, idle(t) { men.forEach(({ a }, i) => a.arms(1.2 + 0.06 * Math.sin(t * 2 + i))) }, focus: 0.085, look: [0.05, 0.5, 0.15], walk: [[0, 128, 24]], photo: 5.2,
  })
  pose(0)
}

/** The evening news, before and after somebody has thought of him. */
function nisse({ kit, root, sound, sparks, secret }: Stage) {
  const g = at(kit, root, -1.8, 13.95, 0.25); kit.box(g, '#a8814f', 1.25, 0.03, 0.95); for (let i = 0; i < 6; i++) kit.box(g, '#96713f', 1.25, 0.032, 0.008, 0, 0, -0.4 + i * 0.16); kit.disk(g, '#b5523a', 0.28, 0.006, -0.28, 0.031, 0.08, 0.28, 24).scale.x = 1.2; kit.disk(g, '#e9b53e', 0.19, 0.007, -0.28, 0.032, 0.08, 0.19, 24)
  const Y = 0.03, chair = kit.group(g, -0.36, Y, -0.05); chair.rotation.y = 0.95; kit.box(chair, '#7a8a4a', 0.28, 0.12, 0.26, 0, 0.03, 0); kit.box(chair, '#86964f', 0.28, 0.26, 0.07, 0, 0.1, -0.13); for (const s of [-1, 1]) kit.box(chair, '#6f7f42', 0.06, 0.15, 0.25, s * 0.15, 0.06, 0.01)
  const him = actor(kit, g, '#b98a55', { trousers: '#4a5a6a', hair: '#8a6a4a', size: 0.62 }); for (const s of [-1, 1]) kit.box(him.d, '#4a5a6a', 0.065, 0.07, 0.17, s * 0.045, 0.1, 0.09); kit.box(g, '#8a5a34', 0.16, 0.02, 0.16, -0.5, 0.17, 0.26); kit.rod(g, '#8a5a34', [-0.5, 0.03, 0.26], [-0.5, 0.17, 0.26], 0.014); const cup = kit.live(g, -0.5, 0.19, 0.26); kit.disk(cup, '#f4efe2', 0.025, 0.035, 0, 0, 0, 0.03, 10); kit.rod(g, '#5a4a3a', [-0.56, 0.03, -0.34], [-0.56, 0.5, -0.34], 0.01); kit.cone(g, kit.glow('#ffd58a', '#f0a050'), 0.1, 0.12, -0.56, 0.48, -0.34, 12)
  const tv = kit.group(g, 0.2, Y, 0.12); tv.rotation.y = -1.3; kit.box(tv, '#7a4f30', 0.34, 0.25, 0.18, 0, 0.1, 0); for (const x of [-0.13, 0.13]) kit.rod(tv, '#3a2c24', [x, 0, 0], [x * 0.85, 0.1, 0], 0.01); kit.box(tv, kit.lit('#bfd8e6'), 0.22, 0.17, 0.012, -0.035, 0.14, 0.09); for (const y of [0.16, 0.22, 0.28]) kit.ball(tv, '#e9d9a8', 0.014, 0.125, y, 0.092); for (const s of [-1, 1]) kit.rod(tv, '#9aa0a8', [0, 0.35, 0], [s * 0.1, 0.52, 0], 0.005)
  const news = [0, 1].map((n) => { const o = kit.live(g, 0.02, 0.62, 0.02); kit.box(o, '#fffaf0', 0.52, 0.36, 0.014); kit.box(o, '#26324a', 0.52, 0.045, 0.018, 0, 0.315, 0); if (!n) { for (let i = 0; i < 4; i++) { const c = ['#d9583c', '#3f7fa8', '#5a9a72', '#8a4a8a'][i]; kit.tube(o, c, Array.from({ length: 7 }, (_, k): P3 => [-0.22 + k * 0.073, 0.05 + 0.23 * dice(i * 9 + k, 3), 0.014]), 0.008) } for (let i = 0; i < 9; i++) kit.box(o, '#5a5a60', 0.03 + 0.05 * dice(i, 2), 0.01, 0.018, -0.2 + 0.4 * dice(i, 4), 0.03 + 0.24 * dice(i, 5), 0) } else { kit.box(o, '#8a5a34', 0.14, 0.12, 0.022, -0.1, 0.08, 0); kit.ring(o, '#8a5a34', 0.035, 0.012, -0.015, 0.14, 0.004); kit.box(o, '#e9dcc0', 0.15, 0.02, 0.024, -0.1, 0.2, 0); kit.box(o, '#d9402f', 0.04, 0.12, 0.022, 0.13, 0.06, 0); kit.cut(o, '#d9402f', [[-0.06, 0], [0.06, 0], [0, 0.08]], 0.022, 0.13, 0.18, 0) } return o })
  const team = ['#3a5a8a', '#c9a04a'].map((c, i) => { const a = actor(kit, g, c, { hair: ['#4a3528', '#d9a85a'][i], skirt: i ? '#7a4a5a' : undefined, trousers: '#4a4a52', size: 0.54 }); if (!i) kit.box(a.d, '#e9b53e', 0.03, 0.12, 0.014, 0, 0.2, 0.1); return a }), sheets = Array.from({ length: 4 }, (_, i) => { const o = kit.live(g); lump(kit, o, i % 2 ? '#ffffff' : '#f2ecdc', 0.032); return o }), ask = kit.live(g, -0.36, 0.52, -0.02); kit.sign(ask, '?', 0.17, 0, 0, 0, { bg: '#fffaf0', ink: '#c9302f' })
  const pose = (t: number) => {
    const puzzled = hold(t, 2.6, 3, 5.4, 5.8), glad = hold(t, 9.2, 9.6, 12.2, 12.8); him.at(-0.34, Y + 0.075, -0.03, 0.95); him.d.rotation.z = 0.28 * puzzled + 0.02 * Math.sin(t * 1.3); him.d.position.y += 0.03 * hop(t, 9.3, 9.6) + 0.03 * hop(t, 9.7, 10); him.arms(0.9, 0.9 + 1.2 * puzzled + 1.5 * hold(t, 9.8, 10.2, 11.8, 12.2)); show(ask, pop(part(t, 3, 3.3)) * (1 - ramp(t, 5.3, 5.6)))
    show(news[0], pop(part(t, 1, 1.4)) * (1 - ramp(t, 5.6, 5.9))); show(news[1], pop(part(t, 8.1, 8.5)) * (1 - ramp(t, 12.9, 13.3)))
    team.forEach((a, i) => { a.seen(here(t, 0.7 + i * 0.2, 13.4)); a.at(i ? 0.52 : 0.44, Y, i ? 0.3 : -0.3, i ? -1.9 : -1.2); if (t > 5.8 && t < 8) a.d.rotation.y = i ? 2.6 : 0.3; a.arms(0.4 + 1 * hold(t, 5.8, 6, 7.7, 8) + 0.3 * Math.sin(t * 14 + i) * hold(t, 5.9, 6.1, 7.6, 7.8) + 2.2 * glad * (i ? 1 : 0.9), 0.4 + 1.6 * hold(t, 1, 1.4, 2.6, 3) + 1 * hold(t, 5.8, 6, 7.7, 8) + 2.2 * glad); a.d.position.y += 0.03 * Math.abs(Math.sin(t * 7 + i)) * glad })
    sheets.forEach((o, i) => { const k = part(t, 5.9 + i * 0.45, 6.5 + i * 0.45); show(o, k > 0 ? 1 - ramp(t, 12.6, 13.2) : 0); o.position.set(lerp(0.44, 0.1 + 0.13 * i, k), lerp(0.25, Y + 0.03, k) + 0.9 * k * (1 - k), lerp(0, 0.36 + 0.04 * (i % 2), k)); o.rotation.set(k * 6, i, 0) })
  }
  secret('nisse', g, {
    seconds: 13.8,
    cues: [cue(0.4, () => sound.tune('67:.5 71:.5 74:.5 79:1', { bpm: 190, voice: 'brass', vol: 0.07 })), ...Array.from({ length: 9 }, (_, i) => cue(1.5 + i * 0.13, () => sound.note(58 + ((i * 7) % 11), { voice: 'wood', dur: 0.06, vol: 0.1 }))), cue(3, () => sound.glide(260, 420, { dur: 0.45, vol: 0.08 })), ...Array.from({ length: 12 }, (_, i) => cue(5.9 + i * 0.16, () => sound.note(84 + (i % 2), { voice: 'wood', dur: 0.03, vol: 0.09 }))), cue(8.2, () => sound.note(72, { voice: 'bell', dur: 0.6, vol: 0.1 })), cue(9.3, () => { sound.tune('64:.5 67:.5 72:1', { bpm: 170, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, -0.3, 0.6, 0), { n: 14, colors: ['#e9b53e', '#ffffff', '#3f7fa8'], up: 0.4 }) })],
    play: pose, idle(t) { him.d.rotation.z = 0.04 * Math.sin(t * 0.8); him.arms(0.9, 0.9) }, focus: 0.075, look: [-0.02, 0.54, 0], walk: [[0, -14, 22]], photo: 3.9,
  })
  pose(0)
}

/** The Woodland Chapel: a key, an eye, and the light that one does not see from outside. */
function angel({ kit, root, sound, secret }: Stage) {
  const g = at(kit, root, 8.1, 7.3, -0.5), W = 0.92, D = 1.05; kit.box(g, '#cfc8b8', W + 0.08, 0.025, D + 0.08)
  const H = 0.3, white = '#f6f2e8', zb = -0.16; for (const s of [-1, 1]) kit.box(g, white, 0.03, H, 0.66, s * 0.36, 0.025, zb); kit.box(g, white, 0.75, H, 0.03, 0, 0.025, zb - 0.33); for (const s of [-1, 1]) kit.box(g, white, 0.28, H, 0.03, s * 0.235, 0.025, zb + 0.33); kit.box(g, white, 0.2, 0.06, 0.03, 0, 0.265, zb + 0.33)
  for (const x of [-0.38, -0.13, 0.13, 0.38]) for (const z of [0.3, 0.46]) kit.disk(g, white, 0.02, H, x, 0.025, z, 0.017, 10)
  const roof = kit.live(g, 0, 0.325, 0); { const a = W / 2 + 0.05, b = D / 2 + 0.05, top = 0.62, r = 0.14, pos: number[] = [], P: P3[] = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b]], Q: P3[] = [[0, top, r], [0, top, r], [0, top, -r], [0, top, -r]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; pos.push(...P[i], ...P[j], ...Q[j]); if (i % 2) pos.push(...P[i], ...Q[j], ...Q[i]) } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); kit.mesh(roof, q, '#3b3637'); kit.box(roof, '#4a4344', a * 2, 0.02, b * 2, 0, -0.015, 0); for (let i = 1; i < 6; i++) { const k = i / 6; for (const s of [-1, 1]) { kit.rod(roof, '#2f2b2c', [-a * (1 - k), top * k + 0.004, s * lerp(b, r, k)], [a * (1 - k), top * k + 0.004, s * lerp(b, r, k)], 0.004); kit.rod(roof, '#2f2b2c', [s * a * (1 - k), top * k + 0.004, -lerp(b, r, k)], [s * a * (1 - k), top * k + 0.004, lerp(b, r, k)], 0.004) } } }
  { const o = kit.group(roof, 0, 0.1, 0.545); kit.box(o, '#5a5456', 0.07, 0.02, 0.05, 0, -0.03, 0); kit.cone(o, '#d8b25a', 0.026, 0.07, 0, -0.01, 0, 8); kit.ball(o, '#d8b25a', 0.016, 0, 0.07, 0); for (const s of [-1, 1]) kit.cut(o, '#d8b25a', [[0, 0.04], [s * 0.07, 0.095], [s * 0.06, 0.03]], 0.008) }
  const dome = kit.live(g); kit.mesh(dome, new T.SphereGeometry(0.31, 20, 10, 0, TAU, 0, Math.PI / 2), '#fbf9f2', 0, 0.33, zb); kit.disk(dome, kit.lit('#fff6d8'), 0.07, 0.012, 0, 0.636, zb, 0.06, 16); kit.ring(dome, '#e6dfcf', 0.31, 0.012, 0, 0.335, zb).rotation.x = Math.PI / 2; for (const [x, z] of around(8, 0.27, 0.39)) kit.disk(dome, white, 0.014, 0.3, x, 0.03, z + zb, 0.012, 8); dome.visible = false
  const light = kit.live(g, 0, 0.22, 0.1); kit.halo(light, '#ffe7b0', 1, 0, 0, 0, { always: true, strength: 0.5 })
  // The door has a face, and one of its eyes is the keyhole.
  const doors = [-1, 1].map((s) => { const o = kit.live(g, s * 0.1, 0.025, zb + 0.345); kit.box(o, '#54616a', 0.098, 0.24, 0.014, -s * 0.05, 0, 0); for (let i = 0; i < 4; i++) kit.box(o, '#3f4a52', 0.1, 0.006, 0.018, -s * 0.05, 0.03 + i * 0.06, 0); return o }); { const m = kit.group(doors[1], -0.05, 0.13, 0.012); kit.ball(m, '#d9d2c0', 0.032, 0, 0.008, 0, 0.034, 0.01); kit.box(m, '#d9d2c0', 0.032, 0.022, 0.014, 0, -0.036, 0); for (const s of [-1, 1]) kit.ball(m, '#1d1a20', 0.0095, s * 0.0125, 0.008, 0.009, 0.0095, 0.004); kit.box(m, '#1d1a20', 0.005, 0.01, 0.014, 0, -0.01, 0.003); for (const x of [-0.008, 0, 0.008]) kit.box(m, '#1d1a20', 0.002, 0.014, 0.016, x, -0.034, 0) }
  const man = actor(kit, g, '#3a3e46', { trousers: '#2f3238', hair: '#b9b4ab', size: 0.44 }), key = kit.live(man.R, 0.02, -0.19, 0.02); kit.rod(key, '#c9a04a', [0, 0, 0], [0, 0, 0.11], 0.008); kit.ring(key, '#c9a04a', 0.022, 0.007, 0, 0, -0.01); kit.box(key, '#c9a04a', 0.01, 0.03, 0.02, 0, -0.03, 0.095)
  const pose = (t: number) => {
    man.seen(here(t, 0.3, 16.6)); const k = ramp(t, 0.7, 3); man.walk([0.02, 0.72], [0.115, 0.3], k, 0.025); if (k >= 1) man.d.rotation.y = lerp(Math.PI, Math.PI, 1); if (t > 6.6) { const b = ramp(t, 6.6, 7.6); man.at(lerp(0.115, 0.25, b), 0.025, lerp(0.3, 0.36, b), lerp(Math.PI, Math.PI * 1.25, b)) } const hand = hold(t, 2.8, 3.5, 5.9, 6.5); man.arms(0.1, 1.35 * hand + 0.1); man.R.rotation.z = 0.1 * hand; key.visible = t > 0.2 && t < 7; key.rotation.z = 1.5 * ramp(t, 4.3, 5)
    const open = hold(t, 5.6, 7, 15, 16.4); doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.35 * open)); const lit = hold(t, 5.8, 8, 14.6, 16); light.visible = lit > 0.02; light.scale.setScalar(Math.max(0.01, lit))
    const lift = hold(t, 8.6, 10.6, 13.4, 15.2); roof.position.y = 0.325 + 0.85 * lift; dome.visible = lift > 0.003
  }
  secret('angel', g, {
    seconds: 17, solo: true,
    cues: [...[1, 1.6, 2.2, 2.8].map((t) => cue(t, () => sound.note(45, { voice: 'wood', dur: 0.08, vol: 0.07 }))), cue(4.4, () => sound.note(70, { voice: 'wood', dur: 0.06, vol: 0.14 })), cue(4.9, () => sound.note(58, { voice: 'wood', dur: 0.1, vol: 0.16 })), cue(5.7, () => sound.glide(150, 120, { dur: 1.1, vol: 0.03 })), ...([[6.4, 48], [7.4, 55], [8.6, 60], [9.6, 64], [10.6, 67], [11.6, 72]] as [number, number][]).map(([t, n]) => cue(t, () => sound.note(n, { voice: 'organ', dur: 3, vol: 0.04 })))],
    play: pose, focus: 0.07, look: [0.05, 0.3, 0.15], walk: [[0, -58, 12, 0.62], [6, -56, 12, 0.62], [9, -58, 24, 1.3], [17, -58, 24, 1.3]], photo: 11.8,
  })
  pose(0)
}

/** All Saints: one candle, and then one sees all the others. */
function candles({ kit, root, sound, secret }: Stage) {
  const X = 8.5, Z = 4.45, y0 = ground(X, Z), g = kit.live(root, X, y0, Z), stones: P2[] = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) stones.push([-0.5 + i * 0.25, -0.22 + j * 0.36])
  stones.forEach(([x, z], i) => { kit.box(g, ['#9a9b9f', '#85878c', '#a9a39b'][i % 3], 0.1, 0.1 + 0.02 * (i % 2), 0.026, x, -0.01, z); kit.box(g, '#6f9a4c', 0.1, 0.01, 0.06, x, 0, z + 0.05) })
  const flame = (p: T.Object3D, x: number, y: number, z: number, s = 1) => { kit.disk(p, '#f4efe2', 0.013 * s, 0.03 * s, x, y, z, 0.013 * s, 8); kit.ball(p, kit.lit('#ffd27a'), 0.011 * s, x, y + 0.042 * s, z, 0.018 * s) }
  const ours = kit.live(g, 0, 0.005, -0.1); flame(ours, 0, 0, 0, 1.4); kit.halo(ours, '#ffb04a', 0.5, 0, 0.06, 0, { always: true, strength: 0.6 })
  const near = stones.filter((_, i) => i !== 4).map(([x, z], i) => { const o = kit.live(g, x + 0.03 * (i % 3 - 1), 0.005, z + 0.06); flame(o, 0, 0, 0, 1.15); if (i % 2) kit.halo(o, '#ffb04a', 0.34, 0, 0.05, 0, { always: true, strength: 0.45 }); return o })
  // The whole forest, in rings further and further out.
  const rings = Array.from({ length: 9 }, () => kit.live(g)); for (let i = 0, k = 0; i < 2600 && k < 340; i++) { const a = dice(i, 71) * TAU, r = 0.75 + 4.6 * Math.sqrt(dice(i, 72)), x = Math.cos(a) * r, z = Math.sin(a) * r, [u, v] = [X + x, Z + z]; if (u < 5.3 || u > 9.6 || v < 3.2 || v > 9.6 || (u < 7.9 && v < 6.9 && dice(i, 73) > 0.12) || Math.hypot(u - 8.1, v - 7.3) < 0.82 || Math.hypot(u - 7.4, v - 5.5) < 0.95 || Math.hypot(u - 6.2, v - 9.65) < 0.55) continue; k++; const o = rings[Math.min(8, Math.floor((r - 0.75) / 0.52))]; kit.ball(o, kit.lit(['#ffd27a', '#ffc05a', '#ffe2a4', '#ff9a6a'][i % 4]), 0.026, x, ground(u, v) - y0 + 0.04, z, 0.034) }
  const mist = [[-0.8, 0.9], [0.6, 1.1], [-0.3, 2.4], [-2.2, 0.3]].map(([x, z]) => { const o = kit.live(g, x, 0.15, z); kit.halo(o, '#ffae55', 1.5, 0, 0, 0, { always: true, strength: 0.32 }); return o })
  const family = [['#3f4656', '#3f4656', 0.6], ['#5a4a44', undefined, 0.62], ['#a8503a', undefined, 0.4]].map(([c, s, size], i) => actor(kit, g, c as string, { skirt: s as string | undefined, size: size as number, hair: ['#8a5a3a', '#b9b4ab', '#e2c07a'][i] })), held = kit.live(family[2].R, 0.02, -0.19, 0.03); flame(held, 0, 0, 0, 1.6); kit.halo(held, '#ffb04a', 0.5, 0, 0.06, 0, { always: true, strength: 0.5 })
  const HOME: P2[] = [[-0.17, 0.34], [0.17, 0.36], [0, 0.32]], pose = (t: number) => {
    const live = t > 0.05 && t < 17.9; family.forEach((f, i) => { const k = ramp(t, 0.6, 2.4) * (1 - ramp(t, 16.8, 17.8)), [x, z] = HOME[i]; f.walk([x, z + 0.12], [x * 0.9, i === 2 ? 0.02 : 0.12], k); f.d.rotation.y = Math.PI + (i === 2 ? 0 : i ? 0.2 : -0.2); const bend = i === 2 ? hold(t, 2.6, 3.3, 4.2, 5) : 0; f.d.rotation.x = -0 + 0.45 * bend; f.arms(i === 2 ? 0.9 : 0.15 + (i ? 0 : 0.7 * hold(t, 5.2, 6, 16, 16.8)), i === 2 ? 1 : 0.15) })
    held.visible = live && t < 4; const mine = live && t >= 4; show(ours, mine ? 1 - ramp(t, 17, 17.8) : 0)
    near.forEach((o, i) => { const k = hold(t, 5 + i * 0.25, 5.5 + i * 0.25, 16.8, 17.7); show(o, k) }); rings.forEach((o, i) => { const k = hold(t, 6.6 + i * 0.62, 7.6 + i * 0.62, 16.6, 17.7); o.visible = k > 0.02; o.position.y = -0.06 * (1 - k) }); mist.forEach((o, i) => { const k = hold(t, 7 + i, 9 + i, 16.4, 17.6); o.visible = k > 0.02; o.scale.setScalar(Math.max(0.01, k)) })
  }
  secret('candles', g, {
    seconds: 18, when: 'night', solo: true, otherwise: 'By day there are only pines and stones here, and a family that is early. They are waiting for the evening.',
    cues: [cue(1, () => sound.hiss({ from: 300, to: 400, dur: 4, vol: 0.02 })), cue(4, () => sound.note(67, { voice: 'glass', dur: 2.5, vol: 0.07 })), ...([[5.4, 48], [7, 55], [8.6, 60], [10.2, 64], [11.8, 67], [13.4, 60], [13.4, 72]] as [number, number][]).map(([t, n]) => cue(t, () => sound.note(n, { voice: 'organ', dur: 3.6, vol: 0.035 })))],
    play: pose, idle() { held.visible = false }, focus: 0.14, look: [-0.1, 0.35, 0.35], walk: [[0, 150, 22, 0.5], [5, 152, 24, 0.55], [11, 158, 33, 1], [16, 160, 33, 1], [18, 158, 30, 0.9]], photo: 13.5,
  })
  pose(0)
}

// The sights of Norrmalm west of the King's Garden, and what happens there when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { show } from '../../../shared'
import { actor, cue } from '../gamla-stan/cast'
import { GOLD, WHITE, old, trumpet } from '../models'
import { HUB, ground, oval } from './ground'
import { SIZE, type Stage, board, bronze, jets, pad, prop, spot, tick } from './stage'

export function sights(s: Stage) { sergel(s); towers(s); concert(s); station(s); kungsan(s) }

/** What shape is a roundabout? Three tries. */
function sergel({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, HUB.x, ground(HUB.x, HUB.z) + 0.1, HUB.z); g.rotation.y = HUB.turn
  // Kristallvertikalaccent: prisms of glass on a stalk of steel.
  kit.disk(g, '#8f999c', 0.05, 0.03); for (let i = 0; i < 13; i++) { const b = kit.box(g, i % 2 ? kit.glow('#e8f6ff', '#dcecf2', 0.9) : kit.glow('#bfe2ff', '#b4cfdb', 0.9), 0.066, 0.05, 0.066, 0, 0.03 + i * 0.05, 0); b.rotation.y = i * 0.5 }
  const spray = jets(kit, g, 14, 0.2, 0.12)
  // The road that cannot make up its mind: a ribbon whose points are moved.
  const N = 96, ribbon = new T.BufferGeometry(), pos = new Float32Array((N + 1) * 2 * 3), idx: number[] = []; for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3)
  ribbon.setAttribute('position', new T.BufferAttribute(pos, 3)); ribbon.setIndex(idx)
  const road = kit.live(g, 0, 0.42, 0), m = new T.Mesh(ribbon, new T.MeshBasicMaterial({ color: '#ffd84a', side: T.DoubleSide })); m.userData.keep = true; m.frustumCulled = false; road.add(m)
  const cars = ['#e0503c', '#3f7fc0', '#ffffff', '#5a9a6c'].map((c) => { const o = kit.live(road); kit.car(o, c).scale.setScalar(0.34); return o })
  const poet = actor(kit, g, '#6a5a4a', { hair: '#c9c2b6', trousers: '#3a3a44', size: 0.46 }), pencil = kit.live(poet.R, 0.02, -0.18, 0.02); kit.rod(pencil, '#f2b632', [0, 0, 0], [0, -0.02, 0.26], 0.016); kit.cone(pencil, '#3a2f2c', 0.016, 0.04, 0, -0.022, 0.26, 8).rotation.x = Math.PI / 2
  const names = [['○', '#3f78b5'], ['▭', '#c0392f'], ['n = 2½', '#2f7a55']].map(([n, c]) => board(kit, g, n, 0.17, 0, 1.0, 0, c, '#ffffff'))
  // Half widths, half depths and the number in the exponent: a circle that leaves the ends empty, a rectangle with corners, and the answer.
  const form = (t: number) => { const a = ramp(t, 4.3, 5.1), b = ramp(t, 8.2, 9.4), n = lerp(lerp(2, 16, a * a), 2.5, b); return { a: lerp(lerp(0.44, 0.66, a), 0.64, b), b: lerp(lerp(0.44, 0.54, a), 0.54, b), n } }
  const draw = (t: number) => { const f = form(t); for (let i = 0; i <= N; i++) { const u = (i / N) * TAU; ;[-0.05, 0.05].forEach((w, k) => { const [x, z] = oval(u, f.a + w, f.b + w, f.n); pos.set([x, 0, z], (i * 2 + k) * 3) }) } ribbon.attributes.position.needsUpdate = true }
  const bumps = [5.5, 6.1, 6.7, 7.3, 7.9]
  act('sergel', g, {
    seconds: 15,
    cues: [cue(0.9, () => sound.hiss({ from: 2200, to: 3000, dur: 0.9, vol: 0.05 })), tick(sound, 2.1, 64, 0.1, 'bell', 0.5), ...bumps.map((b, i) => cue(b, () => sound.glide(i % 2 ? 330 : 420, 300, { dur: 0.16, vol: 0.07, type: 'square' }))), cue(8.3, () => sound.glide(300, 620, { dur: 1, vol: 0.06 })), cue(9.5, () => { sound.tune('67:.5 71:.5 74:.5 79:1 78:.5 79:1.5', { bpm: 170, voice: 'glass', vol: 0.1 }); sparks.burst(spot(g, 0, 0.8, 0), { n: 26, colors: ['#dff3f8', '#ffffff', '#ffd84a'], up: 0.8 }) })],
    play(t) {
      const on = hold(t, 0.7, 1.3, 13.8, 14.5); show(road, on); if (on > 0) draw(t)
      const f = form(t), corner = t > 5.2 && t < 8.4 ? 1 : 0
      cars.forEach((c, i) => { const u = -(t * lerp(0.95, 1.25, ramp(t, 9, 10)) + (i * TAU) / 4), [x, z] = oval(u, f.a, f.b, f.n), [x2, z2] = oval(u - 0.06, f.a, f.b, f.n), stop = corner * 0.05 * Math.abs(Math.sin(t * 18 + i)); c.visible = on > 0.6; c.position.set(x, 0.008 + stop, z); c.rotation.y = Math.atan2(-(z2 - z), x2 - x); c.rotation.z = corner * 0.16 * Math.sin(t * 18 + i) })
      const here = hold(t, 0.4, 0.9, 14, 14.6); poet.seen(here); poet.at(0.02, 0.005, 0.25, 0.1 * Math.sin(t)); const write = hold(t, 0.9, 1.3, 2.2, 2.5) + hold(t, 8, 8.3, 9.4, 9.7); poet.arms(0.2 + 2.4 * hold(t, 9.8, 10.3, 13, 13.5), 0.5 + 1.3 * write + 0.25 * write * Math.sin(t * 11) + 2 * hold(t, 9.8, 10.3, 13, 13.5))
      names.forEach((o, i) => show(o, pop(part(t, [1.6, 5, 9.2][i], [2, 5.4, 9.6][i])) * (1 - ramp(t, [4, 8, 13.4][i], [4.3, 8.3, 13.9][i]))))
      spray(t, 0.5 + 0.9 * ramp(t, 9.3, 10.2) * (1 - ramp(t, 13.6, 14.6)))
    },
    idle(t) { spray(t, 0.5) },
    focus: 0.125, look: [0, 0.35, 0.05], walk: [[0, 0, 48], [14, 20, 42]], photo: 10.8,
  })
}

/** Hötorgsskraporna: the old quarter goes down, and five towers come up to a trumpet. */
function towers({ kit, root, sound, sparks, act }: Stage) {
  const at = (k: number): [number, number] => [lerp(-1.83, -1.07, k), lerp(-3.75, -1.3, k)], turn = 0.3, [mx, mz] = at(0.5), g = kit.live(root, mx, ground(mx, mz), mz)
  const set = [0, 1, 2, 3, 4].map((i) => { const [x, z] = at(i / 4), o = kit.live(g, x - mx, 0, z - mz); o.rotation.y = turn; trumpet(kit, o, i); return o })
  const low = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const [x, z] = at(i / 8), o = kit.live(g, x - mx + (i % 2 ? 0.1 : -0.12), 0.16, z - mz); o.rotation.y = turn + (i % 2 ? 1.57 : 0); old(kit, o, ['#d9a050', '#c9785a', '#efdcb0', '#b86a4c'][i % 4], ['#8c4a38', '#4b5058'][i % 2], 0.26, 0.3 + 0.08 * (i % 3), 0.3, i); return o })
  const horn = kit.live(g, 0.75, 1.3, 1.1); { const b = kit.group(horn); b.rotation.z = Math.PI / 2; kit.lathe(b, GOLD, [[0.014, -0.5], [0.014, 0.02], [0.026, 0.1], [0.055, 0.17], [0.12, 0.22], [0.125, 0.225]], 0, 0, 0, 18); kit.disk(b, GOLD, 0.025, 0.03, 0, -0.52, 0, 0.02, 12); kit.tube(b, GOLD, [[0, -0.35, 0], [0.09, -0.33, 0], [0.1, -0.2, 0], [0.09, -0.06, 0], [0, -0.04, 0]], 0.012); for (const y of [-0.24, -0.19, -0.14]) kit.rod(b, WHITE, [0.04, y, 0.02], [0.04, y, 0.08], 0.011) }
  const roses = set.map((o) => prop(kit, o, 0, 1.28, 0, (r) => { kit.rod(r, '#4f8a4a', [0, 0, 0], [0, 0.24, 0], 0.014); kit.ball(r, '#4f8a4a', 0.04, 0.045, 0.12, 0, 0.012, 0.022); kit.ball(r, '#d9304a', 0.07, 0, 0.28, 0, 0.06); kit.ball(r, '#f0566a', 0.045, 0, 0.32, 0.01, 0.03) }))
  const puffs = Array.from({ length: 10 }, (_, i) => { const o = kit.live(g); kit.ball(o, ['#cfc4b2', '#b8ab98'][i % 2], 0.13); return o }), note = [60, 64, 67, 72, 76], go = (i: number) => 5 + i * 1.1
  act('towers', g, {
    seconds: 16,
    cues: [cue(0.4, () => sound.glide(300, 90, { dur: 1, vol: 0.05 })), cue(1.6, () => sound.tune('57:1 60:.5 62:1 57:1', { bpm: 130, voice: 'wood', vol: 0.09 })), cue(3.3, () => sound.hiss({ from: 700, to: 150, dur: 1.3, vol: 0.13 })), ...note.map((n, i) => cue(go(i), () => { sound.note(n, { voice: 'brass', dur: 0.75, vol: 0.13 }); sound.note(n - 12, { voice: 'brass', dur: 0.75, vol: 0.07 }) })), cue(11.2, () => { sound.tune('76:.5 79:.5 84:2', { bpm: 140, voice: 'brass', vol: 0.1 }); sparks.burst(spot(g, 0, 1.6, 0), { n: 30, colors: ['#d9304a', '#ffe27a', '#ffffff'], up: 0.7 }) })],
    play(t) {
      const down = ramp(t, 0.3, 1.3); set.forEach((o, i) => { const k = part(t, go(i), go(i) + 0.55); o.position.y = t < go(i) ? -1.42 * down : -1.42 * (1 - pop(k)); o.visible = o.position.y > -1.4; o.scale.y = 1 + 0.06 * boing(t, go(i) + 0.5, 22, 4) })
      low.forEach((o, i) => { const k = pop(part(t, 0.9 + i * 0.07, 1.35 + i * 0.07)) * (1 - ramp(t, 3.2 + (i % 4) * 0.22, 3.9 + (i % 4) * 0.22)); o.visible = k > 0.02; o.scale.set(1, Math.max(0.01, k), 1) })
      puffs.forEach((o, i) => { const k = part(t, 3.3 + i * 0.1, 4.8 + i * 0.1), [x, z] = at(i / 9); o.position.set(x - mx + 0.2 * Math.sin(i * 5), 0.25 + 0.4 * k, z - mz + 0.15 * Math.cos(i * 3)); show(o, Math.sin(k * Math.PI) * 1.2) })
      const near = Math.max(0, ...note.map((_, i) => hold(t, go(i) - 0.15, go(i), go(i) + 0.5, go(i) + 0.8))); show(horn, pop(part(t, 4.2, 4.6)) * (1 - ramp(t, 13.6, 14.1))); horn.rotation.set(0, 2.5, 0.25 + 0.3 * near); horn.position.y = 1.35 + 0.05 * near; horn.scale.multiplyScalar(1.5 * (1 + 0.08 * near))
      roses.forEach((r, i) => { show(r, pop(part(t, 11 + i * 0.25, 11.4 + i * 0.25)) * (1 - ramp(t, 14.8, 15.5))); r.rotation.z = 0.12 * Math.sin(t * 3 + i) })
    },
    focus: 0.21, look: [0.05, 0.75, 0], walk: [[0, 22, 32], [10, -14, 34]], photo: 12.9,
  })
}

/** The Concert Hall with its columns, and the fountain that won by one sleepy hand. */
function concert({ kit, root, sound, sparks, act }: Stage) {
  const X = -2.1, Z = -4.49, t0 = 0.46, h = kit.group(root, X, ground(X, Z) - 0.01, Z), blue = '#5f86ad'; h.rotation.y = t0
  kit.box(h, blue, 0.92, 0.6, 0.86); kit.box(h, '#486a8c', 0.95, 0.03, 0.89, 0, 0.58, 0); kit.box(h, blue, 0.6, 0.12, 0.6, 0.1, 0.6, 0); for (let i = 0; i < 7; i++) for (const y of [0.1, 0.34]) kit.box(h, kit.window, 0.94 - 0.14 * 0, 0.12, 0.05, 0.02, y, -0.36 + i * 0.12)
  for (let i = 0; i < 6; i++) for (const y of [0.1, 0.34]) kit.box(h, kit.window, 0.05, 0.12, 0.87, -0.2 + i * 0.12, y, 0); kit.box(h, '#dfe0da', 0.16, 0.05, 0.9, -0.52, 0, 0); kit.box(h, '#dfe0da', 0.1, 0.03, 0.9, -0.62, 0, 0); for (let i = 0; i < 10; i++) { kit.disk(h, '#8fa9c2', 0.02, 0.5, -0.5, 0.05, -0.37 + i * 0.0822, 0.017, 10); kit.box(h, '#dfe0da', 0.05, 0.03, 0.05, -0.5, 0.54, -0.37 + i * 0.0822) } kit.box(h, blue, 0.12, 0.05, 0.88, -0.5, 0.56, 0)
  const g = pad(kit, root, -2.95, -4.09, 0.84, 0.76, -0.62, '#cfc7b8'), B = '#557f6c'
  kit.disk(g, '#8f887a', 0.3, 0.05, 0, 0, 0, 0.3, 32); kit.disk(g, kit.water('#4f8fa6', '#bfe6ee'), 0.27, 0.053, 0, 0, 0, 0.27, 32)
  const orfeus = kit.live(g, 0, 0.05, 0); kit.cone(orfeus, B, 0.06, 0.14, 0, 0, 0, 8); bronze(kit, orfeus, 0.5, B, 0.45, 0, 0.1, 0); { const l = kit.group(orfeus, 0.16, 0.47, 0.04); kit.tube(l, GOLD, [[-0.05, 0.1, 0], [-0.045, 0.02, 0], [0, -0.03, 0], [0.045, 0.02, 0], [0.05, 0.1, 0]], 0.008); for (const x of [-0.02, 0, 0.02]) kit.rod(l, GOLD, [x, -0.02, 0], [x, 0.08, 0], 0.003); kit.rod(l, GOLD, [-0.05, 0.08, 0], [0.05, 0.08, 0], 0.006) }
  const ring = Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * TAU, o = kit.live(g, Math.cos(a) * 0.2, 0.09, Math.sin(a) * 0.2); bronze(kit, o, 0.25, B, i === 1 ? 1 : 0.35 + 0.35 * dice(i), 0, 0, 0, Math.PI / 2 - a); if (i === 1) kit.ball(o, B, 0.027, 0, 0.245, -0.006, 0.02); return o })
  const spray = jets(kit, g, 12, 0.24, 0.09, 0.01)
  const model = prop(kit, g, 0, 0.05, 0, (o) => { kit.box(o, '#efe9dc', 0.1, 0.06, 0.1); bronze(kit, o, 0.2, '#fbf8ef', 0.2, 0, 0.06, 0) })
  const council = [0, 1, 2, 3, 4].map((i) => { const a = actor(kit, g, ['#33405a', '#5a3a3a', '#3f4a44', '#4a4050', '#2f3a4a'][i], { hair: ['#8a8378', '#5a4030', '#c9c2b6', '#4a3528', '#b9b0a2'][i], trousers: '#26262e', size: 0.44, hat: i === 3 ? '#26262e' : undefined }); return a }), place = (i: number) => (i - 2) * 0.17
  const fly = prop(kit, g, 0, 0, 0, (o) => { kit.ball(o, '#26262e', 0.012); for (const s of [-1, 1]) kit.ball(o, '#dfeaf0', 0.01, s * 0.012, 0.006, 0, 0.003) }), yes = board(kit, g, '+1', 0.16, 0, 0.72, 0.3, '#2f7a55', '#ffffff'), zz = board(kit, g, 'z z z', 0.09, 0.06, 0.42, 0.33, '#3f4a6a', '#ffffff')
  act('concert', g, {
    seconds: 15.5,
    cues: [...[1.5, 1.8].map((t, i) => tick(sound, t, 60 + i * 4)), cue(2.6, () => sound.glide(700, 760, { dur: 1.4, vol: 0.02, type: 'sawtooth' })), tick(sound, 4.2, 48, 0.2, 'wood', 0.25), tick(sound, 4.35, 48, 0.2, 'wood', 0.25), cue(7.2, () => sound.glide(160, 420, { dur: 0.9, vol: 0.07 })), cue(8.6, () => { sound.tune('60:.5 64:.5 67:.5 71:.5 72:1 71:.5 67:.5 69:1 64:1.5', { bpm: 150, voice: 'glass', vol: 0.12 }); sparks.burst(spot(g, 0, 0.6, 0), { n: 20, colors: ['#dff3f8', '#ffe27a'], up: 0.6 }) })],
    play(t) {
      const off = ramp(t, 0.3, 0.9), on = part(t, 7.1, 7.9); show(orfeus, t < 2 ? 1 - off : pop(on)); ring.forEach((o, i) => { show(o, t < 2 ? 1 - off : pop(part(t, 8.3 + i * 0.16, 8.7 + i * 0.16))); o.position.y = 0.09 + 0.02 * ramp(t, 9.5, 10) * Math.sin(t * 2.2 + i) })
      show(model, pop(part(t, 0.9, 1.3)) * (1 - ramp(t, 6.6, 7.1))); spray(t, t < 1 ? 1 - off : ramp(t, 8.2, 9))
      const here = hold(t, 0.6, 1.1, 13.9, 14.6), shock = hold(t, 7.3, 7.6, 10.6, 11); council.forEach((a, i) => { a.seen(here); a.at(place(i), 0.03 * hop(t, 7.3, 7.6), 0.33, lerp(0, Math.PI, ramp(t, 6.2, 6.7)) + (i - 2) * 0.06)
        const hand = i < 2 ? hold(t, 1.4 + i * 0.3, 1.7 + i * 0.3, 5.9, 6.3) : i === 2 ? hold(t, 3.9, 4.15, 5.9, 6.3) : 0; a.arms(0.15 + 1.6 * shock, 0.15 + 2.9 * hand + 1.6 * shock * (1 - hand)); a.d.rotation.x = i === 2 ? 0.22 * hold(t, 1, 1.5, 3.7, 3.9) : 0 })
      fly.visible = t > 1.8 && t < 4.3; const c = part(t, 1.8, 3.8); fly.position.set(0.3 * (1 - c) * Math.cos(t * 7), 0.3 + 0.06 * Math.sin(t * 9) * (1 - c), 0.4 + 0.1 * (1 - c) * Math.sin(t * 5)); show(zz, pop(part(t, 1.2, 1.6)) * (1 - ramp(t, 3.6, 3.8))); show(yes, pop(part(t, 4.2, 4.5)) * (1 - ramp(t, 5.9, 6.2)))
    },
    idle(t) { spray(t, 1) },
    focus: 0.085, look: [0, 0.4, 0.1], walk: [[0, -14, 50], [7, -24, 52]], photo: 10.4,
  })
}

/** The Central Station, open at the front, and the office across the tracks that lives on warm travellers. */
function station({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, -7.0, 3.65, 1.5, 0.95, 0.45, '#e3dcc9'), y0 = '#e2bd76'
  for (const s of [-1, 1]) { kit.box(g, y0, 0.05, 0.5, 0.6, s * 0.71, 0, -0.14); kit.box(g, WHITE, 0.07, 0.02, 0.62, s * 0.71, 0.5, -0.14) } kit.box(g, y0, 1.46, 0.5, 0.05, 0, 0, -0.43); for (let i = 0; i < 7; i++) { kit.box(g, kit.window, 0.11, 0.2, 0.06, -0.57 + i * 0.19, 0.2, -0.428); kit.disk(g, kit.window, 0.055, 0.06, -0.57 + i * 0.19, 0.4, -0.458, 0.055, 14).rotation.x = Math.PI / 2 }
  for (let i = 0; i < 6; i++) { const z = -0.4 + i * 0.105; kit.tube(g, '#f4efe2', Array.from({ length: 9 }, (_, k): [number, number, number] => { const a = (k / 8) * Math.PI; return [-Math.cos(a) * 0.71, 0.5 + Math.sin(a) * 0.3, z] }), 0.012) } kit.disk(g, '#fffaf0', 0.07, 0.02, 0, 0.58, -0.4, 0.07, 18).rotation.x = Math.PI / 2; kit.rod(g, '#26262e', [0, 0.58, -0.375], [0, 0.63, -0.375], 0.006); kit.rod(g, '#26262e', [0, 0.58, -0.375], [0.035, 0.57, -0.375], 0.006)
  kit.ring(g, '#b98a3c', 0.1, 0.012, 0.28, 0.11, 0.1).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(g, '#b98a3c', [0.28 + Math.cos(a) * 0.1, 0, 0.1 + Math.sin(a) * 0.1], [0.28 + Math.cos(a) * 0.1, 0.11, 0.1 + Math.sin(a) * 0.1], 0.006) } kit.disk(g, '#4a4650', 0.09, 0.006, 0.28, 0, 0.1)
  // Kungsbrohuset: glass outside glass.
  const k0 = kit.group(root, -11.48, ground(-11.48, 0.8) - 0.01, 0.8); k0.rotation.y = -1.1; kit.box(k0, '#dfe6e6', 1.9, 0.6, 0.34); for (let f = 0; f < 7; f++) kit.box(k0, f % 3 === 1 ? kit.windowOff : kit.window, 1.92, 0.05, 0.36, 0, 0.04 + f * 0.08, 0); for (let i = 0; i < 20; i++) kit.box(k0, '#b4c6cc', 0.012, 0.6, 0.375, -0.93 + i * 0.098, 0, 0)
  const office = kit.live(root, k0.position.x + 0.28, k0.position.y + 0.61, k0.position.z + 0.56); office.rotation.y = 0.45; kit.box(office, '#c9b28a', 0.84, 0.02, 0.5); kit.box(office, '#eef2f0', 0.84, 0.34, 0.03, 0, 0, -0.24); kit.box(office, kit.window, 0.3, 0.16, 0.035, -0.18, 0.13, -0.24); kit.box(office, '#a87a4a', 0.3, 0.015, 0.14, -0.12, 0.12, 0.08); for (const x of [-0.25, 0.01]) kit.rod(office, '#8a7a68', [x, 0, 0.08], [x, 0.12, 0.08], 0.01); kit.box(office, '#26303f', 0.13, 0.09, 0.012, -0.12, 0.135, 0.1)
  const heater = kit.live(office, 0.27, 0.02, -0.17); for (let i = 0; i < 6; i++) kit.box(heater, '#f4f1e6', 0.032, 0.17, 0.04, -0.1 + i * 0.04, 0.01, 0); const hot = kit.live(heater); for (let i = 0; i < 6; i++) kit.box(hot, kit.lit('#ff9a4a'), 0.034, 0.172, 0.042, -0.1 + i * 0.04, 0.01, 0); kit.halo(hot, '#ffb060', 0.7, 0, 0.1, 0.05, { always: true, strength: 0.5 })
  const clerk = actor(kit, office, '#4a78b5', { hair: '#8a5a3a', scarf: '#e0503c', size: 0.48 }), coat = kit.live(clerk.d); kit.lathe(coat, '#3f5f8a', [[0.15, 0.06], [0.135, 0.22], [0.09, 0.37], [0, 0.38]], 0, 0, 0, 12); kit.ball(coat, '#e0503c', 0.1, 0, 0.5, -0.005, 0.07)
  // The pipe, and the warmth that runs through it. It is given in the room of the whole scene.
  const a0 = spot(g, -0.5, 0.78, -0.36), b0 = spot(office, 0.27, 0.3, -0.22), line = new T.CatmullRomCurve3([a0, new T.Vector3(-7.9, 1.25, 2.9), new T.Vector3(-9.1, 1.3, 2.2), new T.Vector3(-10.2, 1.25, 1.5), b0], false, 'centripetal'), M = 22, pipe = Array.from({ length: M }, (_, i) => { const o = kit.live(root), q = line.getPointAt((i + 0.5) / M), d = line.getTangentAt((i + 0.5) / M), l = line.getLength() / M; o.position.copy(q); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); kit.disk(o, '#c3ccd0', 0.035, l * 1.03, 0, -l / 2, 0, 0.035, 10); kit.disk(o, '#8f999c', 0.045, 0.02, 0, l / 2 - 0.01, 0, 0.045, 10); o.visible = false; return o })
  const warm = Array.from({ length: 12 }, () => { const o = kit.live(root); kit.ball(o, kit.lit('#ff9a3c'), 0.06); kit.halo(o, '#ffb060', 0.35, 0, 0, 0, { always: true, strength: 0.6 }); o.visible = false; return o }), eye = new T.Object3D(); root.add(eye)
  const crowd = Array.from({ length: 8 }, (_, i) => { const a = actor(kit, g, ['#e0503c', '#3f7fc0', '#f2c23a', '#5a9a6c', '#c97aa0', '#2f4a66', '#e88a4a', '#8a5a9a'][i], { hair: ['#e2c07a', '#5a4030', '#2f2a2a'][i % 3], skirt: i % 3 === 1 ? '#4a4650' : undefined, size: 0.42 }); if (i % 2) kit.box(a.d, ['#8a5a34', '#3a4660'][i % 4 === 1 ? 0 : 1], 0.07, 0.15, 0.13, 0.17, 0.02, 0); return a }), puff = Array.from({ length: 10 }, () => { const o = kit.live(g); kit.ball(o, kit.lit('#ffb45c'), 0.035); return o })
  const walk = (t: number, hurry: number) => crowd.forEach((a, i) => { const w = ((t * 0.16 * hurry + i * 0.31) % 1), dir = i % 2 ? 1 : -1, z = -0.3 + (i / 8) * 0.68, x = lerp(-0.64, 0.64, dir > 0 ? w : 1 - w); a.at(x, 0.015 * Math.abs(Math.sin(t * 9 + i)), z + (Math.abs(x - 0.28) < 0.2 && Math.abs(z - 0.1) < 0.16 ? (z > 0.1 ? 0.1 : -0.1) : 0), dir * 1.57); a.d.scale.setScalar(0.42 * ramp(Math.min(w, 1 - w), 0, 0.07) + 0.001); a.arms(0.6 * Math.sin(t * 9 + i), -0.6 * Math.sin(t * 9 + i)) })
  const mid = new T.Vector3()
  act('station', g, {
    seconds: 16,
    cues: [cue(0.4, () => sound.tune('76:.5 72:.5 67:1', { bpm: 150, voice: 'bell', vol: 0.08 })), ...Array.from({ length: 12 }, (_, i) => tick(sound, 1.2 + i * 0.25, 46 + (i % 3) * 2, 0.05)), cue(3.4, () => sound.hiss({ from: 300, to: 900, dur: 2, vol: 0.07 })), cue(5.8, () => sound.glide(200, 420, { dur: 3.4, vol: 0.04 })), ...[6, 6.6, 7.2, 7.8, 8.4, 9].map((t, i) => tick(sound, t, 60 + i * 2, 0.07, 'glass', 0.3)), tick(sound, 10.2, 67, 0.12, 'glass', 0.6), cue(11.4, () => { sound.tune('67:.5 69:.5 71:.5 74:1.5', { bpm: 160, voice: 'wood', vol: 0.13 }); sparks.burst(spot(office, 0, 0.4, 0), { n: 14, colors: ['#ffb45c', '#ffe27a'], up: 0.5 }) })],
    play(t) {
      walk(t, 1.25); const fog = hold(t, 1, 1.6, 6, 7); puff.forEach((o, i) => { const k = (t * 0.55 + i * 0.1) % 1, a = crowd[i % 8].d.position; o.position.set(lerp(a.x, -0.5, k * k), 0.28 + 0.5 * k, lerp(a.z, -0.36, k * k)); show(o, fog * Math.sin(k * Math.PI)) })
      const gone = ramp(t, 14.6, 15.4); pipe.forEach((o, i) => show(o, pop(part(t, 3.2 + i * 0.07, 3.6 + i * 0.07)) * (1 - gone))); warm.forEach((o, i) => { const k = part(t, 5.6 + i * 0.5, 9.9 + i * 0.5); show(o, t < 14.6 ? Math.min(1, Math.sin(k * Math.PI) * 4) : 0); line.getPointAt(k, o.position) })
      line.getPointAt(ramp(t, 5.8, 9.8), eye.position); eye.position.y -= 0.25; mid.copy(g.position); mid.y += 0.3; eye.position.lerp(mid, 1 - ramp(t, 4.6, 6)); mid.copy(office.position); mid.y += 0.2; eye.position.lerp(mid, ramp(t, 9, 10))
      show(hot, ramp(t, 10, 10.8) * (1 - gone)); const ok = ramp(t, 10.9, 11.5) * (1 - ramp(t, 15, 15.6)); clerk.seen(1); clerk.at(0.13 + (1 - ok) * 0.008 * Math.sin(t * 40), 0.02, 0.1, lerp(0.1, 0.35, ok)); clerk.arms(lerp(1.5, 0.3, ok) + 2.4 * hold(t, 11.5, 11.9, 14, 14.4), lerp(1.5, 0.3, ok) + 2.4 * hold(t, 11.5, 11.9, 14, 14.4)); show(coat, 1 - ok)
    },
    idle(t) { walk(t, 1) },
    focus: 0.095, look: eye, walk: [[0, 0, 30], [4.4, 0, 32], [6.2, 16, 56], [8.6, 16, 54], [10.4, 20, 28]], photo: 2.6,
  })
  eye.position.set(g.position.x, g.position.y + 0.3, g.position.z)
}

/** Six hundred years of a garden, one after the other on the same spot. */
function kungsan({ kit, root, sound, sparks, act }: Stage) {
  const g = pad(kit, root, 5.0, 0.95, 1.16, 0.94, 0.12, '#cdbf9f'), pink = ['#f7b9cf', '#f3a3c0', '#fbd0de']
  const pool = kit.live(g); kit.box(pool, '#a39b8c', 0.5, 0.035, 0.26); kit.box(pool, kit.water('#4f93ad', '#bfe6ee'), 0.46, 0.04, 0.22)
  const trees = Array.from({ length: 10 }, (_, i) => prop(kit, g, (i % 5 - 2) * 0.22, 0, i < 5 ? -0.3 : 0.3, (o) => { kit.rod(o, '#5d4438', [0, 0, 0], [0.01, 0.2, 0], 0.015); for (let k = 0; k < 6; k++) kit.ball(o, pink[(k + i) % 3], 0.08 + 0.02 * dice(i, k), 0.07 * Math.cos(k * 1.3 + i), 0.24 + 0.04 * (k % 3), 0.07 * Math.sin(k * 1.3 + i), 0.065) }))
  const cabbage = Array.from({ length: 15 }, (_, i) => prop(kit, g, (i % 5 - 2) * 0.2, 0, (Math.floor(i / 5) - 1) * 0.2 + 0.05, (o) => { for (let k = 0; k < 5; k++) kit.ball(o, ['#7fb553', '#9acb66'][k % 2], 0.045, 0.035 * Math.cos(k * 1.26), 0.03, 0.035 * Math.sin(k * 1.26), 0.032); kit.ball(o, '#c5e08f', 0.04, 0, 0.05, 0) }))
  const soil = prop(kit, g, 0, 0, 0.05, (o) => { for (const z of [-1, 0, 1]) kit.box(o, '#7a5a3c', 1.04, 0.022, 0.13, 0, 0, z * 0.2) })
  const king = actor(kit, g, '#8a2f4a', { trousers: '#8a2f4a', hair: '#8a5a3a', size: SIZE }); kit.lathe(king.d, '#b8324a', [[0.16, 0.03], [0.13, 0.22], [0.08, 0.37], [0, 0.38]], 0, 0, 0, 12); kit.ring(king.d, WHITE, 0.15, 0.02, 0, 0.05, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) kit.cone(king.d, GOLD, 0.022, 0.07, 0.06 * Math.cos(i), 0.5, 0.06 * Math.sin(i), 6); kit.disk(king.d, GOLD, 0.075, 0.03, 0, 0.49, 0); const can = kit.live(king.R, 0.02, -0.19, 0.05); kit.disk(can, '#8f9aa3', 0.035, 0.06); kit.rod(can, '#8f9aa3', [0, 0.02, 0.02], [0, 0.06, 0.1], 0.008)
  const wall = prop(kit, g, 0, 0, 0, (o) => { for (const [w, d, x, z] of [[1.1, 0.03, 0, -0.42], [0.42, 0.03, -0.34, 0.42], [0.42, 0.03, 0.34, 0.42], [0.03, 0.84, -0.54, 0], [0.03, 0.84, 0.54, 0]]) { kit.box(o, '#c9a58c', w, 0.16, d, x, 0, z); kit.box(o, '#8c8f8d', w + 0.02, 0.016, d + 0.02, x, 0.16, z) } for (const s of [-1, 1]) { kit.box(o, '#d9cfbd', 0.05, 0.24, 0.05, s * 0.12, 0, 0.42); kit.ball(o, '#d9cfbd', 0.03, s * 0.12, 0.27, 0.42) } })
  const lace = prop(kit, g, 0, 0, 0, (o) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { kit.box(o, '#5f9a4a', 0.16, 0.06, 0.05, s * (0.14 + i * 0.13), 0, -0.2 + i * 0.13); kit.cone(o, '#4f8a42', 0.045, 0.16, s * 0.42, 0, -0.25 + i * 0.24, 8) } kit.disk(o, '#b8ab98', 0.11, 0.04, 0, 0, 0); kit.disk(o, kit.water('#4f93ad', '#bfe6ee'), 0.09, 0.045) })
  const guard = actor(kit, g, '#2f4f8a', { trousers: '#f1ede2', hat: '#26262e', size: SIZE }); kit.rod(guard.R, '#8a6a4c', [0.03, -0.25, 0.04], [0.03, 0.25, 0.04], 0.01); const child = actor(kit, g, '#e0a03c', { hair: '#e2c07a', size: 0.38 })
  const troop = [0, 1, 2, 3].map(() => { const a = actor(kit, g, '#2f4f8a', { trousers: '#e9e2d2', hat: '#26262e', size: 0.44 }); kit.rod(a.R, '#6a4a34', [0.02, -0.2, 0.02], [0.02, 0.2, 0.02], 0.01); return a })
  const ice = prop(kit, g, 0, 0, 0, (o) => { kit.box(o, '#f4f8fb', 1.1, 0.03, 0.86); kit.disk(o, kit.water('#bfdcea', '#f2fbff'), 0.4, 0.035, 0, 0, 0, 0.4, 32) }), skaters = [0, 1].map((i) => actor(kit, g, ['#e0503c', '#3f7fc0'][i], { hat: ['#ffffff', '#f2c23a'][i], scarf: '#f2c23a', size: 0.46 })), flakes = Array.from({ length: 14 }, () => prop(kit, g, 0, 0, 0, (o) => kit.ball(o, '#ffffff', 0.014)))
  const fans = [0, 1, 2].map((i) => { const a = actor(kit, g, ['#3f7fc0', '#f2c23a', '#5a9a6c'][i], { hair: ['#e2c07a', '#2f2a2a', '#8a5a3a'][i], skirt: i === 1 ? '#e0503c' : undefined, size: 0.46 }); kit.box(a.R, '#26262e', 0.05, 0.03, 0.09, 0, -0.2, 0.02); return a }), petals = Array.from({ length: 16 }, (_, i) => prop(kit, g, 0, 0, 0, (o) => kit.ball(o, pink[i % 3], 0.014, 0, 0, 0, 0.005))), year = ['1430', '1650', '1850', '1962', '1998'].map((n) => board(kit, g, n, 0.13, 0, 0.72, -0.1))
  const S = [0.8, 3.9, 6.7, 9.4, 12.2, 16.2]
  act('kungsan', g, {
    seconds: 17,
    cues: [...Array.from({ length: 8 }, (_, i) => tick(sound, 1.1 + i * 0.16, 55 + (i % 4) * 2, 0.1)), cue(4, () => sound.tune('72:.5 74:.25 76:.25 77:.5 76:.5 74:.5 72:1', { bpm: 130, voice: 'glass', vol: 0.09 })), ...Array.from({ length: 9 }, (_, i) => cue(6.9 + i * 0.25, () => sound.hiss({ from: i % 4 ? 900 : 1500, to: 600, dur: 0.07, vol: 0.09 }))), cue(9.6, () => sound.hiss({ from: 3000, to: 1800, dur: 0.7, vol: 0.04 })), cue(10.6, () => sound.hiss({ from: 3000, to: 1800, dur: 0.7, vol: 0.04 })), cue(12.4, () => { sound.tune('69:.5 71:.5 76:1 74:.5 71:.5 69:1.5', { bpm: 120, voice: 'glass', vol: 0.1 }); sparks.burst(spot(g, 0, 0.5, 0), { n: 26, colors: pink, up: 0.5 }) })],
    play(t) {
      const in_ = (i: number, d = 0) => hold(t, S[i] + d, S[i] + 0.4 + d, S[i + 1] - 0.45, S[i + 1] - 0.05), bloom = (i: number) => (t < 3 ? 1 - ramp(t, 0.2, 0.7) : pop(part(t, 12.2 + i * 0.1, 12.7 + i * 0.1)))
      trees.forEach((o, i) => { show(o, bloom(i)); o.rotation.z = 0.03 * Math.sin(t * 1.6 + i) }); show(pool, t < 3 ? 1 - ramp(t, 0.2, 0.7) : ramp(t, 12, 12.4)); year.forEach((o, i) => show(o, pop(in_(i, 0.1))))
      cabbage.forEach((o, i) => { const k = pop(part(t, 1.0 + i * 0.07, 1.4 + i * 0.07)) * (1 - ramp(t, 3.45, 3.85)); show(o, k) }); show(soil, in_(0)); king.seen(in_(0)); king.walk([-0.48, 0.33], [0.3, 0.33], part(t, 1.2, 3.4)); king.arms(0.2, 1.1 + 0.2 * Math.sin(t * 7))
      show(wall, in_(1)); show(lace, in_(1, 0.2)); guard.seen(in_(1)); guard.at(0.2, 0, 0.5 - 0.1, 0); guard.arms(0.2 + 1.3 * hold(t, 4.8, 5.1, 5.9, 6.2), 0.9); child.seen(in_(1)); child.at(-0.02, 0.05 * hop(t, 4.9, 5.1), 0.45 - 0.08, t < 5.1 ? Math.PI : 0.6); child.arms(0.3 + 1.2 * hold(t, 5, 5.3, 6, 6.2))
      troop.forEach((a, i) => { a.seen(in_(2)); const k = part(t, 6.7, 9.3); a.at(lerp(-0.62, 0.34, k) + (i % 2) * 0.24 - 0.04, 0.012 * Math.abs(Math.sin(t * 12.6)), i < 2 ? -0.12 : 0.16, 1.57); a.arms(0.7 * Math.sin(t * 12.6), 1.4) })
      show(ice, in_(3)); skaters.forEach((a, i) => { a.seen(in_(3)); const b = t * 1.7 + i * Math.PI; a.at(Math.cos(b) * 0.3, 0.03, Math.sin(b) * 0.26, -b); a.d.rotation.z = -0.16; a.arms(0.9, 0.9) }); flakes.forEach((o, i) => { const k = (t * 0.4 + dice(i, 3)) % 1; o.position.set((dice(i, 1) - 0.5) * 1.1, 0.8 * (1 - k), (dice(i, 2) - 0.5) * 0.85); show(o, in_(3)) })
      fans.forEach((a, i) => { a.seen(hold(t, 12.9 + i * 0.2, 13.3 + i * 0.2, 16, 16.5)); a.at([-0.33, 0.0, 0.33][i], 0, 0.42 - 0.0, [0.3, Math.PI, -0.4][i]); a.arms(0.3, 2.2 + 0.1 * Math.sin(t * 3 + i)) }); petals.forEach((o, i) => { const k = (t * 0.25 + dice(i, 7)) % 1; o.position.set((dice(i, 5) - 0.5) * 1.1 + 0.08 * Math.sin(t * 2 + i), 0.42 * (1 - k), (dice(i, 6) - 0.5) * 0.85); show(o, hold(t, 13, 13.6, 16, 16.6)) })
    },
    idle(t) { trees.forEach((o, i) => { o.rotation.z = 0.03 * Math.sin(t * 1.6 + i) }) },
    focus: 0.095, look: [0, 0.25, 0.05], walk: [[0, 26, 50], [16, 14, 46]], photo: 14.4,
  })
}

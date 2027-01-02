// The small things of Södermanland that wait to be found.
import * as T from 'three'
import { TAU, boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import { doll, face, flag, limb, show } from '../shared'
import { jetty } from '../stockholm/models'
import { ground } from './ground'
import { blossom, lilac, lion, manor, oak } from './models'
import { V, crown, stroll, type Cue, type Stage } from './sights'

export function secrets({ kit, root, sound, sparks, secret }: Stage) {
  const { spot } = ground()

  // ---------- Leo ----------
  {
    const s = spot('gripsholm'), g = kit.live(root, s.x - 0.74, s.y + 0.02, s.z + 0.62), K = 0.74, H = 0.13
    kit.disk(g, '#dccfae', 0.44, 0.012, 0, 0, 0, 0.44, 26)
    const stand = kit.live(g); kit.disk(stand, '#6b3f2c', 0.36, 0.035, 0, 0.005, 0, 0.36, 28); kit.disk(stand, '#8a5638', 0.32, H - 0.03, 0, 0.03, 0, 0.32, 28); kit.disk(stand, '#6f8a4c', 0.3, 0.012, 0, H - 0.008, 0, 0.3, 28)
    const beast = lion(kit, stand); beast.position.set(0.02, H, 0); beast.scale.setScalar(K)
    const glass = kit.live(g), pane = kit.glass('#dff2f6', 0.2); kit.disk(glass, pane, 0.345, 0.7, 0, 0.04, 0, 0.345, 8); kit.disk(glass, '#8a5638', 0.36, 0.025, 0, 0.74, 0, 0.36, 8); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * TAU / 8; kit.rod(glass, '#8a5638', [Math.sin(a) * 0.34, 0.03, Math.cos(a) * 0.34], [Math.sin(a) * 0.34, 0.75, Math.cos(a) * 0.34], 0.008) }
    const cast = kit.live(g), cloth = kit.live(cast); kit.lathe(cloth, '#9c2430', [[0.4, 0], [0.37, 0.12], [0.36, 0.5], [0.32, 0.76], [0, 0.84]], 0, 0.01, 0, 14); for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; kit.rod(cloth, '#7d1a26', [Math.sin(a) * 0.4, 0.01, Math.cos(a) * 0.4], [Math.sin(a) * 0.35, 0.56, Math.cos(a) * 0.35], 0.014) } kit.disk(cloth, '#e2b04a', 0.405, 0.03, 0, 0.0, 0, 0.4, 14)
    const wig = '#f1ede4', king = doll(kit, cast, '#2f4f9a', { hair: wig, trousers: '#f4efe2' }), hat = crown(kit, king); hat.position.y = 0.5; kit.box(king, '#e2b04a', 0.05, 0.12, 0.02, 0, 0.17, 0.09)
    const court = ([['#e8b6c6', 1], ['#7fae8a', 0], ['#e2c069', 1], ['#8a6fb0', 0]] as const).map(([c, lady]) => { const d = doll(kit, cast, c, { hair: wig, ...(lady ? { skirt: c } : { trousers: '#f4efe2' }) }); if (lady) kit.ball(d, wig, 0.07, 0, 0.55, -0.03, 0.09); return { d, arms: [-1, 1].map((k) => limb(kit, d, c, k)) } })
    const maker = doll(kit, cast, '#7a5a3c', { hair: '#4a3a30', trousers: '#4a4650' }), hands = [-1, 1].map((k) => limb(kit, maker, '#7a5a3c', k)); kit.box(maker, '#efe6d0', 0.13, 0.17, 0.02, 0, 0.13, 0.095); const wave = limb(kit, king, '#2f4f9a', 1), kid = doll(kit, cast, '#d9573c', { hair: '#e8cf80' }), hug = [-1, 1].map((k) => limb(kit, kid, '#d9573c', k))
    const REST = -Math.PI / 2 + 0.3, SIDE = 0.02, PLACE = [[-0.72, 0.1], [-0.6, 0.38], [0.6, 0.42], [0.74, 0.12]]
    const cast0 = [king, maker, kid, ...court.map((c) => c.d)]
    secret('lion', g, {
      seconds: 14,
      cues: [[0.7, () => sound.hiss({ from: 900, to: 300, dur: 0.5, vol: 0.1 })], [2.6, () => { for (let i = 0; i < 8; i++) sound.note(50, { voice: 'wood', dur: 0.06, vol: 0.14, delay: i * 0.07 }) }], [3.3, () => { sound.hiss({ from: 400, to: 1600, dur: 0.4, vol: 0.12 }); sound.tune('60:.5 60:.25 60:.25 65:1 69:.5 72:2', { bpm: 210, voice: 'brass', vol: 0.12 }) }], [6, () => sound.glide(240, 330, { dur: 1.1, vol: 0.04 })], [7.3, () => { sound.note(88, { voice: 'wood', dur: 0.05, vol: 0.05 }); sound.note(88, { voice: 'wood', dur: 0.05, vol: 0.05, delay: 0.3 }) }], [8.1, () => sound.tune('79:.25 76:.25 79:.25 76:.5', { bpm: 170, voice: 'glass', vol: 0.09 })], [8.8, () => sound.tune('67:.25 64:.25 67:.25 64:.25 72:.25 69:.25 72:.25 69:.25 76:.25 72:.25 76:.25 72:.25', { bpm: 150, voice: 'wood', vol: 0.12 })], [11.2, () => sound.tune('65:.5 69:.5 72:1.5', { bpm: 170, voice: 'glass', vol: 0.1 })]],
      play(t) {
        // Unveiled from his good side. Then the king has him turned round.
        cast.visible = t > 0; const turned = t < 1.5 ? 0 : t < 6 ? 1 : 1 - ramp(t, 6, 7.1); stand.rotation.y = lerp(REST, SIDE, turned)
        const on = ramp(t, 0.6, 1.2), off = part(t, 3.3, 4.0); cloth.visible = on > 0.02 && off < 1; cloth.scale.set(1, Math.max(0.02, on), 1); cloth.position.set(0.9 * off, 0.55 * hop(off, 0, 1) - 0.4 * off * off, -0.7 * off); cloth.rotation.z = -1.3 * off; if (off > 0) cloth.scale.setScalar(1 - 0.6 * off)
        glass.visible = t < 1.15 || t > 13.2; glass.scale.y = t > 13.2 ? pop(part(t, 13.2, 13.6)) : 1
        const go = hold(t, 1, 1.4, 13, 13.6), laugh = hold(t, 8.8, 9, 10.7, 11), awe = hold(t, 3.8, 4.1, 5.4, 5.8), odd = hold(t, 7.1, 7.4, 8.6, 8.8)
        court.forEach(({ d, arms }, i) => { const [x, z] = PLACE[i], side = Math.sign(x); show(d, go, 0.6); stroll(d, t, [[1.1 + i * 0.1, side * 0.95, 0.5 + i * 0.03], [2.4 + i * 0.1, x, z], [12.6, x, z], [13.6, side * 0.95, 0.5 + i * 0.03]], 0); if (t > 2.4 && t < 12.6) face(d, -x + 0.25 * side, -z + 0.25); d.position.y += 0.05 * Math.abs(Math.sin(t * 13 + i * 1.3)) * laugh; d.rotation.z = 0.3 * odd * (i % 2 ? 1 : -1); d.rotation.x = -0.28 * laugh * Math.abs(Math.sin(t * 6.5 + i)); arms.forEach((a, k) => { a.rotation.x = -2.3 * awe - (1.2 + 0.4 * Math.sin(t * 13 + k)) * laugh }) })
        show(king, go, 0.68); stroll(king, t, [[1, -0.95, 0.8], [2.3, -0.3, 0.6], [6, -0.3, 0.6], [6.9, -0.36, 0.62], [12.6, -0.36, 0.62], [13.6, -0.95, 0.75]], 0); if (t > 2.3 && t < 12.6) face(king, 0.35, t > 5.8 && t < 6.6 ? -0.2 : -0.6); king.position.y += 0.05 * Math.abs(Math.sin(t * 12)) * laugh; king.rotation.x = -0.25 * laugh * Math.abs(Math.sin(t * 6)); hat.position.y = 0.5 + 0.12 * Math.abs(Math.sin(t * 12 - 0.6)) * laugh; hat.rotation.z = 0.35 * hold(t, 8.9, 9.2, 11.5, 12); wave.rotation.x = -1.6 * hold(t, 5.5, 5.8, 6.8, 7.1) - 2.2 * awe
        show(maker, go, 0.6); stroll(maker, t, [[0.9, 0.9, 0.66], [2.1, 0.36, 0.62], [12.6, 0.36, 0.62], [13.6, 0.9, 0.66]], 0); if (t > 2.1 && t < 12.6) face(maker, t > 7 ? 0.1 : -0.3, t < 3.9 && t > 2.2 ? -0.6 : 1); const shame = hold(t, 7.7, 8.2, 11, 11.6); hands.forEach((a, k) => { a.rotation.set(-1.5 * hold(t, 2.9, 3.2, 3.6, 3.9) - 2.5 * shame, 0, (k ? -1 : 1) * 0.5 * shame) }); maker.rotation.x = 0.28 * shame + 0.5 * hold(t, 4.2, 4.5, 5, 5.3) + 0.5 * hold(t, 11.9, 12.1, 12.3, 12.6)
        show(kid, go, 0.44); stroll(kid, t, [[1.3, -1, 0.92], [2.7, 0.0, 0.76], [10.4, 0.0, 0.76], [11, 0.0, 0.44], [12.4, 0.0, 0.44], [13.6, -0.7, 0.95]], 0); if (t > 2.7 && t < 10.4) face(kid, 0, -1); if (t > 11 && t < 12.4) face(kid, 0, -1); kid.position.y += 0.07 * Math.abs(Math.sin(t * 12)) * hold(t, 8, 8.15, 10, 10.3); hug.forEach((a, k) => { a.rotation.set(-1.6 * hold(t, 10.9, 11.2, 12.2, 12.5) - 2.4 * hold(t, 8, 8.2, 8.6, 8.8), 0, (k ? 1 : -1) * 0.5 * hold(t, 10.9, 11.2, 12.2, 12.5)) })
        beast.rotation.z = 0.03 * boing(t, 11.1, 14, 3); void cast0
      },
      focus: 0.074, look: [0, 0.34, 0.1], walk: [[0, 0, 26]], photo: 9.3,
    })
  }

  // ---------- Harpsund: three men in a boat ----------
  {
    const s = spot('harpsund'), g = kit.live(root, s.x, s.y, s.z), PZ = 0.22, A = 0.98, B = 0.6
    kit.disk(g, '#8cc05a', 1.14, 0.04, 0, -0.02, 0, 1.12, 40); for (const [c, k, h] of [['#c9bb96', 1.05, 0.024], [kit.water('#2f7fa6', '#8fd0de'), 1, 0.03]] as const) { const m = kit.disk(g, c, 1, h, 0, 0, PZ, 1, 48); m.scale.set(A * k, 1, B * (k === 1 ? 1 : 1.08)) }
    manor(kit, g, 0.1, -0.74, 0.02, { wall: '#ecc56a', size: 0.98 }); flag(kit, g, -0.62, 0.02, -0.72, 0.62).scale.setScalar(0.8); oak(kit, g, 0.92, -0.56, 0.02, 0.44, 1); oak(kit, g, -0.96, -0.42, 0.02, 0.4, 2); blossom(kit, g, -0.42, -0.98, 0.02, 0.34, 0); lilac(kit, g, 0.72, -0.44, 0.02, 0.13); lilac(kit, g, -0.72, -0.5, 0.02, 0.13)
    for (let i = 0; i < 26; i++) { const a = i * 0.2417, k = 1.03 + 0.03 * (i % 3); if (Math.abs(Math.cos(a) * A + 0.1) < 0.22 && Math.sin(a) < 0) continue; kit.cone(g, i % 2 ? '#7fae4c' : '#94bf5a', 0.018, 0.1, Math.cos(a) * A * k, 0.01, PZ + Math.sin(a) * B * k, 4) }
    const JX = -0.1, JZ = PZ - B - 0.02, pier = jetty(kit, g, 0.32, 0.12); pier.position.set(JX, 0.0, JZ)
    const boat = kit.live(g), wood = '#b98a56'; kit.area(boat, '#8a5f38', [[-0.27, -0.09], [-0.1, -0.12], [0.12, -0.115], [0.31, 0], [0.12, 0.115], [-0.1, 0.12], [-0.27, 0.09]], { y: -0.02, h: 0.05, soft: false }); for (const q of [-1, 1]) kit.tube(boat, wood, [[-0.27, 0.075, q * 0.095], [-0.1, 0.068, q * 0.125], [0.12, 0.072, q * 0.12], [0.33, 0.105, 0]], 0.02); kit.box(boat, wood, 0.025, 0.075, 0.19, -0.27, 0, 0); for (const x of [-0.19, 0.02, 0.17]) kit.box(boat, '#d9b27c', 0.05, 0.014, 0.21 - Math.abs(x) * 0.25, x, 0.055, 0)
    const oars = [-1, 1].map((q) => { const o = kit.live(boat, 0.0, 0.095, q * 0.125); kit.rod(o, '#e2c48e', [0, 0, -q * 0.08], [0, 0, q * 0.25], 0.0085); kit.box(o, '#e2c48e', 0.034, 0.008, 0.1, 0, -0.004, q * 0.28); return { o, q } })
    const S = 0.5, cast = kit.live(g), guest = doll(kit, cast, '#e9e2d0', { hair: '#f0c09a', trousers: '#cfc6b0' }), host = doll(kit, cast, '#4a5a72', { hair: '#5a4636', trousers: '#4a5a72' }), clerk = doll(kit, cast, '#5f6b4c', { hair: '#2b2624', trousers: '#4a4650' }), pull = [-1, 1].map((k) => limb(kit, guest, '#e9e2d0', k)), hello = limb(kit, host, '#4a5a72', 1), pen = limb(kit, clerk, '#5f6b4c', 1), pad = kit.live(clerk, -0.02, 0.27, 0.12); kit.box(pad, '#ffffff', 0.13, 0.012, 0.1); pad.rotation.x = 0.4; kit.ball(guest, '#f0c09a', 0.088, 0, 0.45, -0.01, 0.075); kit.ball(guest, '#e9e2d0', 0.12, 0, 0.23, 0.035, 0.1, 0.1); kit.box(host, '#a8322a', 0.03, 0.12, 0.012, 0, 0.21, 0.092)
    // Two gentlemen who do not enjoy this.
    const guards = [0, 1].map((i) => { const d = doll(kit, g, '#23262e', { hair: ['#3a2f2a', '#c9a25a'][i], trousers: '#23262e' }); kit.box(d, '#0f1014', 0.13, 0.035, 0.03, 0, 0.42, 0.078); d.scale.setScalar(0.52); const a = limb(kit, d, '#23262e', 1); if (i) { const r = kit.ring(d, '#e8e4da', 0.085, 0.026, -0.15, 0.2, 0.03); r.rotation.y = 0.4; const r2 = kit.ring(d, '#d8402f', 0.085, 0.0265, -0.15, 0.2, 0.031); r2.rotation.y = 0.4; r2.scale.set(1, 1, 0.5) } return { d, a } })
    const rings = Array.from({ length: 5 }, () => { const o = kit.live(cast), m = kit.ring(o, '#dff2f6', 0.09, 0.006); m.rotation.x = Math.PI / 2; return o }), drops = Array.from({ length: 9 }, () => { const o = kit.live(cast); kit.ball(o, '#dff2f6', 0.018); return o })
    const DOCK: P3 = [JX + 0.2, 0.035, JZ + 0.32], T1 = 3.4, T2 = 11.4, E = 0.58, F = 0.27
    /** Twice round the lake. The second lap is a good deal faster. */
    const lap = (t: number) => { const k = part(t, T1, T2); return (0.32 * k + 0.68 * k * k * (1.9 - 0.9 * k)) }, course = (k: number): [number, number] => { const a = -Math.PI / 2 - k * 2 * TAU, e = Math.min(1, Math.min(k, 1 - k) * 9), x = Math.cos(a) * E, z = PZ + 0.06 + Math.sin(a) * F; return [lerp(DOCK[0], x, e), lerp(DOCK[2], z, e)] }
    const pose = (t: number) => { const k = lap(t), [x, z] = course(k), [a, b] = course(Math.max(0, k - 0.004)), [c, d] = course(Math.min(1, k + 0.004)), far = Math.hypot(c - a, d - b); return { x, z, k, turn: k > 0.0001 && k < 0.9999 && far > 0.001 ? Math.atan2(-(d - b), c - a) : Math.PI } }
    secret('harpsund', g, {
      seconds: 15,
      cues: [[1, () => sound.tune('64:.5 67:.5 72:1', { bpm: 170, voice: 'wood', vol: 0.1 })], ...[2.1, 2.45, 2.8].map((q): Cue => [q, () => sound.note(45, { voice: 'wood', dur: 0.15, vol: 0.2 })]), ...Array.from({ length: 13 }, (_, i): Cue => [T1 + 0.3 + i * 0.62 - i * i * 0.004, () => { sound.hiss({ from: 900, to: 400, dur: 0.3, vol: 0.09 }); if (i > 5) sound.note(60 + (i % 4) * 2, { voice: 'wood', dur: 0.12, vol: 0.09 }) }]), [8.2, () => sound.hiss({ from: 1600, to: 500, dur: 0.6, vol: 0.16 })], [12.7, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 200, voice: 'brass', vol: 0.1 })]],
      play(t) {
        // The guest rows. The prime minister sits back, the interpreter writes, and two men run.
        cast.visible = t > 0; const p = pose(t), row = hold(t, T1 - 0.2, T1 + 0.3, T2 - 0.5, T2 - 0.1), beat = t * (t > 7 ? 10 : 8.2); boat.position.set(p.x, DOCK[1] + 0.006 * Math.sin(t * 2.4), p.z); boat.rotation.set(0.05 * Math.sin(t * 4) * row, p.turn, 0, 'YXZ')
        oars.forEach(({ o, q }) => { o.rotation.set(q * (0.1 + 0.2 * Math.cos(beat) * row), lerp(q * 1.35, 0.55 * Math.sin(beat) * q, row), 0) })
        boat.updateMatrix(); const seat = (x: number) => V(x, 0.0, 0).applyMatrix4(boat.matrix), go = hold(t, 0.5, 0.9, 14.1, 14.7)
        ;[[guest, 2.1, 0.03, -Math.PI / 2, 11.9], [host, 2.45, -0.19, Math.PI / 2, 12.15], [clerk, 2.8, 0.18, -Math.PI / 2, 12.4]].forEach((v, i) => { const [d, at, x, a, out] = v as [T.Object3D, number, number, number, number], big = [S, S * 1.12, S * 0.92][i], LX = [0.06, -0.06, 0.0][i]
          show(d, go, big); d.rotation.set(0, 0, 0); if (t < at) stroll(d, t, [[0.7 + i * 0.12, 0.1 + LX, -0.5 - i * 0.05], [at - 0.12, JX + LX * 0.5, JZ + 0.25 - i * 0.07]], t > 1.1 ? 0.09 : 0.03)
          else if (t < out + 0.35) { const w = seat(x), k = ramp(t, at, at + 0.35) * (1 - ramp(t, out, out + 0.35)); d.position.set(lerp(JX + LX * 0.5, w.x, k), lerp(0.1, w.y - 0.02, k) + 0.12 * hop(k, 0, 1), lerp(JZ + 0.25 - i * 0.07, w.z, k)); d.rotation.y = boat.rotation.y - Math.PI / 2 + a + Math.PI / 2 }
          else { stroll(d, t, [[out + 0.35, JX + LX * 0.5, JZ + 0.25 - i * 0.07], [out + 1, [0.14, -0.12, 0.34][i], -0.43], [14.05, [0.14, -0.12, 0.34][i], -0.43], [14.7, [0.12, 0.05, 0.16][i], -0.6]], 0.03); if (t > out + 1 && t < 14.05) face(d, i < 2 ? (i ? 1 : -1) : -0.3, 0.7) } })
        guest.rotation.x = 0; pull.forEach((a) => { a.rotation.x = -1.35 + 0.35 * Math.sin(beat + 1.5) * row }); if (t > 12.9) pull.forEach((a, i) => { a.rotation.x = -(i ? 1.4 : 2.7) * hold(t, 13, 13.3, 13.9, 14.1) - 0.1 }); hello.rotation.x = -1.5 * hold(t, 13, 13.3, 13.9, 14.1) - 2.7 * hold(t, 5.2, 5.5, 7.4, 7.8); hello.rotation.z = 0.3 * Math.sin(t * 9) * hold(t, 5.2, 5.5, 7.4, 7.8); pen.rotation.x = -1.3 + 0.12 * Math.sin(t * 21)
        // They run along the shore, always half a step behind.
        const lagged = lap(Math.max(0, t - 0.35)) * 2; guards.forEach(({ d, a }, i) => { const run = part(t, T1, T1 + 0.3) * (1 - part(t, T2, T2 + 0.4)), base = i ? 0.72 : -0.5, sweep = Math.sin(lagged * TAU) * 0.78, x = i ? 0.52 + 0.3 * Math.sin(lagged * TAU + 0.4) : -0.62 + 0.2 * Math.sin(lagged * TAU + 0.4); void sweep; void base; d.position.set(x, 0.02 + 0.03 * Math.abs(Math.sin(t * 13 + i)) * run, -0.36 - 0.02 * i + (Math.abs(x) > 0.75 ? 0.08 : 0)); const v = Math.cos(lagged * TAU + 0.4); face(d, run > 0.5 ? Math.sign(v) * 0.9 : i ? -0.3 : 0.3, 1); a.rotation.x = -1.2 - 1.1 * hold(t, 7.9, 8.1, 9, 9.4) * (i ? 1 : 0.4); a.rotation.x *= run })
        const back = seat(-0.3); rings.forEach((r, i) => { const born = T1 + 0.5 + i * 1.5 + (t > 7.5 ? 0 : 0), q = part(t, born, born + 1.4), at = pose(born); r.visible = q > 0 && q < 1; r.position.set(at.x, 0.034, at.z); r.scale.setScalar(0.4 + 1.5 * q); r.scale.y = 1 }); void back
        // One wave for the interpreter.
        const hit = clerk.position; drops.forEach((o, i) => { const q = part(t, 8.15 + i * 0.03, 8.85 + i * 0.03); o.visible = q > 0 && q < 1; o.position.set(hit.x + 0.2 * (q - 0.8) * Math.cos(i * 2.4), 0.05 + 0.38 * hop(q, 0, 1) + 0.05 * (i % 3), hit.z + 0.2 * (1 - q) * Math.sin(i * 2.4) + 0.04) }); pad.position.y = 0.27 + 0.16 * hold(t, 8.3, 8.5, 9.4, 9.8)
      },
      idle(t) { boat.position.y = DOCK[1] + 0.006 * Math.sin(t * 2.4); boat.rotation.x = 0.03 * Math.sin(t * 1.7); guards.forEach(({ d }, i) => { d.rotation.y = 0.5 * Math.sin(t * 0.6 + i * 2.4) }) },
      focus: 0.086, look: [0, 0.36, 0.0], walk: [[0, 0, 34]], photo: 8.5,
    })
  }

  // ---------- Sigurd: read it like a comic ----------
  {
    const s = spot('sigurd'), g = kit.live(root, s.x, s.y, s.z), red = '#b8321f', rock = ['#b9a498', '#ab988e', '#c6b2a4']
    kit.disk(g, '#8cc05a', 0.94, 0.04, 0, -0.02, 0, 0.92, 34)
    // The rock leans back, smooth from the ice. What is cut into it lies in its own plane.
    const slab = kit.group(g, 0, 0.0, -0.22); slab.rotation.x = -0.3; kit.cut(slab, rock[0], [[-0.86, -0.12], [0.88, -0.12], [0.86, 0.36], [0.62, 0.6], [0.16, 0.68], [-0.4, 0.66], [-0.76, 0.48]], 0.2); for (const [x, y, r] of [[-0.8, 0.02, 0.17], [0.86, 0.02, 0.19], [0.3, 0.52, 0.16], [-0.42, 0.5, 0.17]]) kit.ball(slab, rock[1], r, x, y, -0.1, r * 0.8, 0.12); for (const [x, z, r] of [[-0.72, 0.12, 0.09], [0.76, 0.08, 0.08], [0.84, 0.28, 0.05]]) kit.ball(g, rock[2], r, x, 0.02, z, r * 0.6)
    const Z = 0.104, line = (pts: [number, number][], r = 0.0085) => kit.tube(slab, red, pts.map(([x, y]): P3 => [x, y, Z]), r)
    // Fafnir goes all the way round, with runes on him. His head is bottom left, and a sword comes up from below.
    const body: [number, number][] = [[-0.56, 0.1], [-0.7, 0.2], [-0.66, 0.42], [-0.44, 0.55], [0, 0.585], [0.44, 0.52], [0.7, 0.36], [0.72, 0.16], [0.52, 0.06], [0.1, 0.045], [-0.3, 0.05]], inn = body.map(([x, y]): [number, number] => [x * 0.88, 0.3 + (y - 0.3) * 0.76]); line(body); line(inn); const c1 = new T.CatmullRomCurve3(body.map(([x, y]) => new T.Vector3(x, y, Z))), c2 = new T.CatmullRomCurve3(inn.map(([x, y]) => new T.Vector3(x, y, Z)))
    for (let i = 1; i < 34; i++) { const a = c1.getPoint(i / 34), b = c2.getPoint(i / 34), q = c2.getPoint((i + 0.4) / 34); kit.rod(slab, red, [a.x, a.y, Z], [b.x, b.y, Z], 0.005); if (i % 3) kit.rod(slab, red, [(a.x + b.x) / 2, (a.y + b.y) / 2, Z], [q.x, q.y, Z], 0.0045) } line([[-0.56, 0.1], [-0.47, 0.08], [-0.42, 0.12], [-0.49, 0.15], [-0.52, 0.14]]); kit.ball(slab, red, 0.012, -0.49, 0.118, Z); line([[0.18, -0.09], [0.2, 0.06], [0.215, 0.13]], 0.011)
    // Inside: a tree with birds, the horse, the smith and his head, and Sigurd at the fire.
    line([[0.02, 0.14], [0.03, 0.3], [0.02, 0.44]]); for (const [x, y] of [[-0.09, 0.42], [0.13, 0.42], [-0.07, 0.34], [0.12, 0.34]]) line([[0.03, y - 0.08], [x * 0.6, y - 0.02], [x, y]], 0.007); for (const x of [-0.06, 0.1]) { const b = kit.ball(slab, red, 0.024, x, 0.47, Z, 0.013, 0.008); b.rotation.z = x > 0 ? 0.3 : -0.3 }
    line([[0.17, 0.27], [0.34, 0.28], [0.4, 0.35], [0.45, 0.33]]); for (const x of [0.18, 0.22, 0.31, 0.35]) kit.rod(slab, red, [x, 0.27, Z], [x - 0.01, 0.15, Z], 0.0075); kit.box(slab, red, 0.07, 0.035, 0.012, 0.25, 0.285, Z)
    kit.ball(slab, red, 0.02, -0.14, 0.17, Z, 0.02, 0.008); line([[-0.24, 0.32], [-0.23, 0.24], [-0.27, 0.17]]); line([[-0.23, 0.24], [-0.19, 0.17]]); kit.ball(slab, red, 0.022, -0.42, 0.4, Z, 0.022, 0.008); line([[-0.42, 0.38], [-0.44, 0.27], [-0.36, 0.25], [-0.36, 0.18]]); line([[-0.43, 0.33], [-0.36, 0.32], [-0.4, 0.38]])
    // In front of it the same thing again, with people. At rest there is only a cold hearth.
    const FX = -0.22, FZ = 0.42; for (let i = 0; i < 8; i++) kit.ball(g, '#8f8a86', 0.032, FX + 0.12 * Math.cos(i * 0.785), 0.025, FZ + 0.09 * Math.sin(i * 0.785), 0.022); for (const a of [0.3, -0.5, 1.6]) { const m = kit.rod(g, '#5a4232', [FX - 0.07 * Math.cos(a), 0.035, FZ - 0.05 * Math.sin(a)], [FX + 0.07 * Math.cos(a), 0.045, FZ + 0.05 * Math.sin(a)], 0.014); m.name = 'log' }
    const TX = 0.66, TZ = 0.12; const trunk = kit.group(g, TX, 0.01, TZ); kit.disk(trunk, '#6f5c4a', 0.035, 0.4, 0, 0, 0, 0.022, 7); for (const [a, b, h] of [[-0.17, 0.05, 0.5], [0.17, 0.03, 0.46], [0.05, -0.05, 0.6]]) kit.rod(trunk, '#6f5c4a', [0, 0.32, 0], [a, h, b], 0.013); for (const [x, y, z, r] of [[0.04, 0.66, -0.06, 0.11], [0.2, 0.52, -0.02, 0.075], [-0.12, 0.6, -0.06, 0.08]]) kit.ball(trunk, '#9cc456', r, x, y, z, r * 0.8)
    const birds = [0, 1].map((i) => { const b = kit.live(g, TX + (i ? 0.17 : -0.17), 0.51 - i * 0.04, TZ + 0.05), c = i ? '#d9a03c' : '#3f7fb8'; kit.ball(b, c, 0.05, 0, 0.035, 0, 0.04, 0.036); kit.ball(b, c, 0.032, 0.045, 0.07, 0); kit.cone(b, '#f0a63a', 0.012, 0.035, 0.072, 0.068, 0, 5).rotation.z = -Math.PI / 2; kit.ball(b, '#1d1a1c', 0.007, 0.062, 0.08, 0.022); kit.box(b, c, 0.06, 0.012, 0.03, -0.065, 0.035, 0); const w = kit.live(b, 0, 0.045, 0.034); kit.ball(w, i ? '#b9822a' : '#2f6394', 0.036, -0.01, 0, 0, 0.022, 0.008); return { b, w, i, x: b.position.x, y: b.position.y } })
    const cast = kit.live(g), fire = kit.live(cast, FX, 0.03, FZ), flames = [0, 1, 2].map((i) => { const o = kit.live(fire, (i - 1) * 0.045, 0, (i % 2) * 0.03); kit.cone(o, kit.lit(['#ff9a2e', '#ffd257', '#ff7a2e'][i]), 0.035, 0.13, 0, 0, 0, 7); return o }); kit.halo(fire, '#ffb050', 0.5, 0, 0.08, 0, { always: true, strength: 0.5 })
    const hero = doll(kit, cast, '#3f6f58', { hair: '#e2b84c', trousers: '#6b5138' }), right = limb(kit, hero, '#3f6f58', -1, 0.19), left = limb(kit, hero, '#3f6f58', 1, 0.17), spit = kit.live(right, -0.02, -0.2, 0); kit.rod(spit, '#8a6a4c', [0, 0, -0.04], [0, 0, 0.42], 0.009); const heart = kit.live(spit, 0, 0, 0.38); for (const q of [-1, 1]) kit.ball(heart, '#c2263a', 0.042, q * 0.026, 0.014, 0, 0.045, 0.034); kit.cone(heart, '#c2263a', 0.056, 0.08, 0, 0.0, 0, 10).rotation.x = Math.PI; const thumb = kit.live(left, 0.02, -0.19, 0); kit.halo(thumb, '#ff5a3a', 0.16, 0, 0, 0, { always: true, strength: 0.9 }); kit.ball(thumb, '#e8492e', 0.03)
    const smith = doll(kit, cast, '#6b4a3a', { hair: '#3a2f2a', trousers: '#3a3436' }), beard = kit.ball(smith, '#3a2f2a', 0.07, 0, 0.37, 0.06, 0.07, 0.04), fist = limb(kit, smith, '#6b4a3a', 1), hammer = kit.live(fist, 0.02, -0.19, 0); beard.name = 'beard'; kit.rod(hammer, '#8a6a4c', [0, 0, -0.03], [0, 0, 0.22], 0.012); kit.box(hammer, '#5a5f68', 0.055, 0.12, 0.06, 0, -0.06, 0.22)
    // What a bird says before and after dragon blood.
    const bubble = (x: number, y: number) => { const o = kit.live(cast, x, y, TZ + 0.12), disc = (r: number, u: number, v: number, z = 0) => { const m = kit.disk(o, '#fffdf4', r, 0.02, u, v, z, r, 24); m.rotation.x = Math.PI / 2; m.scale.x = 1.15 }; disc(0.15, 0, 0); disc(0.03, -0.1, -0.17); disc(0.018, -0.12, -0.22); return o }, tweet = bubble(TX - 0.04, 0.9), word = bubble(TX - 0.04, 0.9)
    for (const [x, y] of [[-0.06, -0.03], [0.05, 0.0]]) { kit.ball(tweet, '#2b2624', 0.024, x, y - 0.03, 0.026, 0.018, 0.008); kit.box(tweet, '#2b2624', 0.009, 0.1, 0.009, x + 0.02, y - 0.03, 0.026) } kit.box(tweet, '#2b2624', 0.118, 0.018, 0.009, 0.015, 0.055, 0.026).rotation.z = 0.27
    kit.ball(word, '#f0c09a', 0.05, -0.045, 0.0, 0.028, 0.055, 0.014); kit.ball(word, '#3a2f2a', 0.053, -0.045, 0.04, 0.03, 0.028, 0.014); kit.ball(word, '#3a2f2a', 0.045, -0.045, -0.04, 0.034, 0.034, 0.014); for (const q of [-1, 1]) { kit.ball(word, '#1d1a1c', 0.008, -0.045 + q * 0.018, 0.004, 0.045); const b = kit.box(word, '#1d1a1c', 0.026, 0.007, 0.006, -0.045 + q * 0.019, 0.016, 0.046); b.rotation.z = q * 0.5 } kit.box(word, '#c8281e', 0.028, 0.095, 0.012, 0.075, -0.02, 0.026); kit.ball(word, '#c8281e', 0.017, 0.075, -0.055, 0.028, 0.017, 0.01)
    const S = 0.68, HX = -0.52
    secret('sigurd', g, {
      seconds: 14.5,
      cues: [[0.8, () => sound.hiss({ from: 700, to: 1500, dur: 0.7, vol: 0.1 })], ...[1.8, 2.3, 2.8, 7.3, 7.7].map((q, i): Cue => [q, () => { sound.glide(2100 + 200 * (i % 2), 2800, { dur: 0.09, vol: 0.05 }); sound.glide(2500, 1900, { dur: 0.1, vol: 0.05, delay: 0.14 }) }]), [4, () => { sound.hiss({ from: 2600, to: 1500, dur: 0.35, vol: 0.13 }); sound.glide(500, 1050, { dur: 0.25, vol: 0.09 }) }], [5.5, () => sound.tune('64:.5 71:.5 76:1.5', { bpm: 150, voice: 'glass', vol: 0.12 })], ...[8.3, 8.9, 9.5].map((q): Cue => [q, () => sound.note(36, { voice: 'wood', dur: 0.12, vol: 0.2 })]), [10.4, () => sound.tune('55:.5 54:.5 53:1', { bpm: 230, voice: 'brass', vol: 0.12 })], [11.3, () => { for (let i = 0; i < 6; i++) sound.glide(2300, 2900, { dur: 0.08, vol: 0.05, delay: i * 0.2 }) }]],
      play(t) {
        // He fries, he burns himself, he sucks his thumb, and the birds stop singing and start talking.
        cast.visible = t > 0; const go = hold(t, 0.6, 1.1, 13.5, 14.1); show(fire, go); flames.forEach((o, i) => { o.scale.y = 0.8 + 0.35 * Math.sin(t * 11 + i * 2) })
        show(hero, go, S); const ouch = hold(t, 4, 4.1, 5, 5.2); hero.position.set(HX, 0.02 + 0.09 * Math.abs(Math.sin((t - 4) * 9)) * ouch, FZ - 0.1); const listens = ramp(t, 5.6, 6), spots = hold(t, 10, 10.3, 13.4, 13.9); hero.rotation.set(0, lerp(lerp(1.3, 1.05, listens), 1.55, spots), 0)
        right.rotation.x = -1.35 + 0.08 * Math.sin(t * 3) * (1 - ouch) + 0.35 * listens; spit.rotation.x = 1.2; spit.rotation.z = 0
        const touch = hold(t, 3.4, 3.9, 4, 4.15), suck = hold(t, 4.9, 5.3, 9.6, 10), point = hold(t, 10.1, 10.4, 12.8, 13.2); left.rotation.set(-1.45 * touch - 2.45 * suck - 1.5 * point - 2.9 * ouch * (1 - suck), 0, -0.55 * suck + 0.5 * ouch * Math.sin(t * 24) * (1 - suck)); thumb.visible = t > 3.95 && t < 13.4
        show(tweet, pop(ramp(t, 1.6, 2)) * (1 - ramp(t, 5.3, 5.6))); tweet.rotation.z = 0.12 * Math.sin(t * 7); show(word, pop(part(t, 5.8, 6.2)) * (1 - ramp(t, 11.6, 12))); word.scale.multiplyScalar(1.15 + 0.12 * Math.sin(t * 8) * hold(t, 7.2, 7.4, 9.6, 9.9))
        // The smith, on tiptoe, with his best hammer. Until everybody looks at him.
        const flee = part(t, 11.2, 13.2); show(smith, hold(t, 7.4, 7.7, 13, 13.3), S * 0.9); const step = part(t, 7.7, 10), x = lerp(lerp(0.82, 0.18, step), 0.86, flee), z = lerp(0.62, 0.5, step) + 0.14 * flee; smith.position.set(x, 0.02 + 0.035 * Math.abs(Math.sin(t * (flee > 0 ? 14 : 5.2))) * (t < 10 || flee > 0 ? 1 : 0) + 0.1 * hop(t, 10.4, 10.75), z); face(smith, flee > 0 ? 1 : -1, flee > 0 ? 0.25 : 0.25 + 0.6 * hold(t, 10.6, 10.8, 11.1, 11.2)); fist.rotation.x = -2.7 * hold(t, 7.7, 8, 10.4, 10.7) - 0.3; hammer.rotation.x = 0.5
        birds.forEach(({ b, w, i, x: bx, y }) => { const k = hold(t, 11 + i * 0.15, 11.5 + i * 0.15, 13, 13.8), say = hold(t, 1.6, 1.8, 10, 10.4); b.position.set(lerp(bx, smith.position.x - 0.12 + i * 0.16, k), lerp(y, 0.5 + 0.05 * Math.sin(t * 9 + i * 2), k) + 0.012 * Math.abs(Math.sin(t * 9 + i * 1.6)) * say * (1 - k), lerp(TZ + 0.05, smith.position.z + 0.02, k)); b.rotation.y = lerp(i ? Math.PI : 0, 0, i ? k : 0); b.rotation.z = -0.3 * k; w.rotation.x = -1.3 * Math.abs(Math.sin(t * 16)) * k })
      },
      idle(t) { birds.forEach(({ b, i, y }) => { b.position.y = y + 0.014 * Math.max(0, Math.sin(t * 5 + i * 2)) * (Math.sin(t * 0.8 + i) > 0.4 ? 1 : 0) }) },
      focus: 0.08, look: [0.04, 0.66, 0.15], walk: [[0, 0, 23]], photo: 9.6,
    })
  }
  void sparks
}

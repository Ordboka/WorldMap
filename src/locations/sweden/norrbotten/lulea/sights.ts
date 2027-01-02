// What the big things do when somebody reads about them.
import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp, smooth } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import type { P2, P3 } from '@/engine/kit'
import { doll, face, limb, show } from '../../shared'
import { sleeper } from '../models'
import { G, spots, type Land } from './land'
import { cathedral, icebreaker, oldChurch, shopping } from './models'
import { TURN } from './town'

type Cue = [number, () => void]
const bob = (t: number, a: number, b: number, i = 0) => (t > a && t < b ? 0.014 * Math.abs(Math.sin(t * 11 + i)) : 0)
/** Along corners, 0 to 1, at one speed. */
const along = (pts: P2[], k: number): [x: number, z: number, dx: number, dz: number] => { const l = pts.slice(1).map(([x, z], i) => Math.hypot(x - pts[i][0], z - pts[i][1])), all = l.reduce((a, b) => a + b, 0); let s = k * all, i = 0; while (i < l.length - 1 && s > l[i]) s -= l[i++]; const [a, b] = [pts[i], pts[i + 1]], f = Math.min(1, s / l[i]); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), b[0] - a[0], b[1] - a[1]] }

export function sights({ kit, root, sound, sparks, act }: World3D, land: Land) {
  const { height } = land

  // ---------- Gammelstad: a song at the right window ----------
  {
    const church = oldChurch(kit, root), [cx, cz] = spots.church; church.position.set(cx + 0.12, height(cx, cz), cz); church.rotation.y = -0.12; kit.path(root, '#cdbf96', [[cx - 0.1, cz + 0.45], [cx + 0.1, cz + 0.75], [spots.stage[0] + 0.03, spots.stage[1] - 0.36]], 0.12, { y: height(cx, cz) + 0.012 })
    const [x0, z0] = spots.stage, g = kit.live(root, x0, height(x0, z0), z0), N = 5, X = (i: number) => (i - 2) * 0.53, FRONT = 0.2, LANE = 0.5
    kit.path(g, '#cdbf96', [[-1.35, LANE], [-0.5, LANE + 0.02], [0.5, LANE - 0.02], [1.35, LANE]], 0.34, { y: 0.012 })
    const rooms = Array.from({ length: N }, (_, i) => { const c = [kit.live(g), kit.live(g), kit.live(g)] as const; sleeper(kit, g, c[0], c[1], X(i), 0, 0, i + 2, 1.42); return c })
    const cast = kit.live(g), COATS = ['#7a2f38', '#2f4a6b', '#5a4a40', '#3f5a4c', '#8a6a3c'], folk = COATS.map((c, i) => doll(kit, cast, c, i % 2 ? { hat: '#2b2430', trousers: '#3a3230' } : { skirt: ['#5a2430', '#2f4a6b', '#4a3a30'][i / 2], scarf: ['#f4efe3', '#e8b63e', '#c9d6dd'][i / 2] }))
    const boy = doll(kit, cast, '#2f5a86', { trousers: '#3a3230', hair: '#e2c069' }), arms = [-1, 1].map((k) => limb(kit, boy, '#2f5a86', k)), posy = kit.live(arms[0], -0.02, -0.19, 0.02); for (let i = 0; i < 5; i++) kit.ball(posy, ['#f2c230', '#ffffff', '#3f6fc0', '#f2c230', '#d8573c'][i], 0.028, 0.025 * (i - 2), 0.05 + 0.012 * (i % 2), 0.02 * (i % 3)); kit.rod(posy, '#4f8f3f', [0, -0.05, 0], [0, 0.04, 0], 0.012)
    const girl = doll(kit, cast, '#b8322c', { skirt: '#3a4660', hair: '#8a5a34' }), hand = limb(kit, girl, '#b8322c', -1), pot = kit.live(hand, -0.02, -0.19, 0.03); kit.disk(pot, '#c8773c', 0.055, 0.085, 0, 0, 0, 0.034, 10); kit.rod(pot, '#c8773c', [0.03, 0.03, 0], [0.1, 0.09, 0], 0.011); kit.rod(pot, '#4a3a30', [-0.02, 0.09, 0], [0.03, 0.11, 0], 0.008)
    const other = doll(kit, cast, '#e9b23b', { skirt: '#5b8a5a', hair: '#e2c069' }), knock2 = limb(kit, other, '#e9b23b', 1)
    const notes = Array.from({ length: 7 }, (_, i) => { const q = kit.live(cast), c = i < 2 ? '#7a2f38' : '#2f4a6b'; kit.ball(q, c, 0.03, 0, 0, 0, 0.022, 0.014); kit.rod(q, c, [0.025, 0, 0], [0.025, 0.12, 0], 0.007); kit.box(q, c, 0.045, 0.02, 0.01, 0.045, 0.1, 0); return q })
    const A = 1, B = 3, win = (i: number): P2 => [X(i) + 0.25, FRONT + 0.15], door = (i: number): P2 => [X(i) - 0.085, FRONT + 0.03], SIZE = 0.58
    // The windows that have somebody in them. Only for the good song they all open.
    const opens = (i: number, t: number) => (i === A ? (t > 3.9 && t < 5.75) || (t > 9.1 && t < 12) : i === B ? t > 8.6 && t < 12.4 : t > 7.6 + 0.24 * i && t < 12.1 + 0.15 * i)
    act('gammelstad', g, {
      seconds: 13,
      cues: [[0.2, () => sound.note(60, { voice: 'bell', dur: 1.5, vol: 0.13 })], [1, () => sound.note(60, { voice: 'bell', dur: 1.5, vol: 0.1 })], ...[3.35, 3.5, 3.65, 7.0, 7.15, 7.3, 11.35, 11.5].map((q): Cue => [q, () => sound.note(62, { voice: 'wood', dur: 0.07, vol: 0.22 })]), [4.15, () => sound.tune('58:.7 61:.5 57:.8 63:.6 56:1', { bpm: 200, voice: 'brass', vol: 0.09 })], [5.75, () => { sound.note(36, { voice: 'wood', dur: 0.15, vol: 0.4 }); sound.hiss({ from: 500, to: 150, dur: 0.15, vol: 0.16 }) }], [7.6, () => sound.tune('67:.5 69:.5 71 74 71:.5 69:.5 67 69 71:.5 67:1.5', { bpm: 200, voice: 'brass', vol: 0.09 })], [9.4, () => sound.tune('79:.5 83:.5 86', { bpm: 210, voice: 'glass', vol: 0.12 })], [9.6, () => sparks.burst(g.localToWorld(new T.Vector3(X(B), 0.55, 0.3)), { n: 14, colors: ['#f2c230', '#ffffff', '#3f6fc0'], up: 0.5, speed: 0.35, life: 0.9, size: 0.035 })], ...[12.0, 12.15, 12.3, 12.4, 12.55, 12.7].map((q, i): Cue => [q, () => sound.note(52 - i, { voice: 'wood', dur: 0.08, vol: 0.18 })])],
      play(t) {
        cast.visible = t > 0; rooms.forEach(([a, b], i) => { const o = t > 0 && opens(i, t); a.visible = !o; b.visible = o })
        folk.forEach((d, i) => { const room = [0, 0, 2, 4, 4][i], left = i < 3, go = 0.15 + (i % 3) * 0.5, k = part(t, go, go + 2.3), [x, z, dx, dz] = along([[left ? -1.35 : 1.35, LANE + 0.06 * (i % 2)], [door(room)[0], LANE], door(room)], k); show(d, t > 0 ? hold(t, 0, 0.2, go + 2.1, go + 2.35) : 0, SIZE); d.position.set(x, 0.014 + bob(t, go, go + 2.3, i), z); face(d, dx, dz) })
        // First the wrong window, then the right one, and in with him.
        const a = win(A), b = win(B), k1 = part(t, 2.0, 3.2), k2 = part(t, 5.95, 6.85), k3 = part(t, 10, 10.6), [x, z, dx, dz] = t < 5.9 ? along([[-1.3, LANE + 0.05], [a[0], LANE + 0.05], a], k1) : t < 9.9 ? along([a, [a[0], LANE + 0.02], [b[0], LANE + 0.02], b], k2) : along([b, [door(B)[0], b[1] + 0.03], door(B)], k3)
        const walking = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (k3 > 0 && k3 < 1), knock = hold(t, 3.3, 3.35, 3.7, 3.8) + hold(t, 6.95, 7, 7.35, 7.45), bad = hold(t, 4.05, 4.2, 5.6, 5.8), good = hold(t, 7.5, 7.7, 9.3, 9.6), sing = bad + good, hit = hop(t, 5.75, 6)
        show(boy, hold(t, 1.8, 2.1, 10.5, 10.7), SIZE); boy.position.set(x, 0.014 + (walking ? 0.014 * Math.abs(Math.sin(t * 11)) : 0) + 0.05 * hop(t, 9.5, 9.8), z + 0.05 * hit); if (walking) face(boy, dx, dz); else boy.rotation.y = lerp(3.7, 4.9, sing * 0.7); boy.rotation.x = -0.25 * hit; boy.rotation.z = 0.09 * Math.sin(t * (bad > 0.1 ? 9 : 4)) * sing
        arms[1].rotation.set(-(1.7 + 0.35 * Math.sin(t * 40)) * knock - 0.8 * sing, 0, 0.9 * sing); arms[0].rotation.set(-1.0 - 0.6 * hold(t, 9.3, 9.6, 10.6, 10.8), 0, 0)
        notes.forEach((q, i) => { const at = i < 2 ? 4.2 + i * 0.5 : 7.65 + (i - 2) * 0.36, k = part(t, at, at + 1.5), sour = i < 2; show(q, k > 0 && k < 1 ? Math.min(1, 6 * k, 5 * (1 - k)) : 0, 1.1); q.position.set(x + 0.06 + 0.12 * Math.sin(k * 5 + i), 0.3 + (sour ? 0.18 * k - 0.25 * k * k : 0.55 * k), z + 0.06); q.rotation.z = sour ? 1.5 * k : 0.25 * Math.sin(k * 7) })
        const gd = door(B); show(girl, hold(t, 9.2, 9.45, 10.7, 10.9), SIZE); girl.position.set(gd[0] - 0.1, 0.014 + 0.05 * hop(t, 9.5, 9.8), gd[1] + 0.07); girl.rotation.y = lerp(0.9, 2.5, ramp(t, 10.3, 10.7)); hand.rotation.x = -1.5 - 0.2 * Math.sin(t * 6)
        // She who shut the window has changed her mind.
        const od = door(A), [ox, oz, ox2, oz2] = along([od, [od[0], LANE], [b[0], LANE], b], part(t, 9.9, 11.2)); show(other, hold(t, 9.7, 9.95, 12.7, 12.95), SIZE); other.position.set(ox, 0.014 + bob(t, 9.9, 11.2), oz); if (t < 11.2) face(other, ox2, oz2); else other.rotation.y = lerp(Math.PI, 0.2, ramp(t, 12.35, 12.6)); knock2.rotation.x = -(1.7 + 0.35 * Math.sin(t * 40)) * hold(t, 11.25, 11.35, 11.6, 11.7)
      },
      focus: 0.077, look: [0, 0.2, 0.75], walk: [[0, 0, 30], [13, 0, 26]], photo: 8.7,
    })
  }

  // ---------- the icebreakers ----------
  {
    const [x0, z0] = spots.ships, g = kit.live(root, x0, 0, z0), AIM = -1.508, quay = kit.group(root); quay.position.set(x0, 0, z0)
    kit.box(quay, '#b4aea2', 1.0, 0.6, 3.5, 0.76, -0.36, -0.06).rotation.y = AIM + Math.PI / 2; for (let i = 0; i < 8; i++) kit.disk(quay, '#33343c', 0.022, 0.05, 0.21 + 0.028 * i, 0.24, -1.55 + i * 0.43, 0.027, 8)
    const fleet = [[-0.16, 0.05, 1, 0], [-0.78, 0.26, 1, 0.9], [-0.05, -1.75, 0, 2.1]].map(([x, z, big, off]) => { const s = icebreaker(kit, g, !big); s.position.set(x, 0.02, z); s.rotation.y = AIM; s.scale.setScalar(big ? 0.86 : 0.8); return { s, off } })
    for (const [a, b] of [[[0.24, 0.3, -0.6], [0.02, 0.22, -0.7]], [[0.36, 0.3, 0.9], [0.05, 0.27, 0.75]]] as [P3, P3][]) kit.rod(g, '#e9e2d2', a, b, 0.006)
    // The one who has always walked like this.
    const quack = kit.live(g), duck = (size: number, small: boolean) => { const d = kit.live(quack), b = kit.live(d), c = small ? '#f0cf52' : '#9a7650'; d.scale.setScalar(size); kit.ball(b, c, 0.1, 0, 0.1, 0, 0.07, 0.07); if (!small) { kit.ball(b, '#7a5c3e', 0.075, -0.02, 0.12, 0, 0.055, 0.078); kit.cone(b, c, 0.035, 0.08, -0.09, 0.11, 0, 6).rotation.z = 1.1 } kit.ball(b, c, 0.05, 0.1, 0.19, 0); kit.cone(b, '#e58a2e', 0.022, 0.07, 0.14, 0.185, 0, 6).rotation.z = -1.571; for (const s of [-1, 1]) { kit.ball(b, '#241d2b', 0.009, 0.128, 0.205, s * 0.032); kit.box(d, '#e58a2e', 0.05, 0.014, 0.035, 0.01, 0, s * 0.035) } return { d, b } }
    const ducks = [duck(1.8, false), ...Array.from({ length: 5 }, () => duck(1.05, true))], mate = doll(kit, g, '#2f4a6b', { hat: '#f4efe3' }), cup = limb(kit, mate, '#2f4a6b', 1); mate.scale.setScalar(0.62); kit.disk(cup, '#ffffff', 0.03, 0.05, 0.02, -0.22, 0.02, 0.034, 10); mate.position.set(0.95, 0.24, 0.1); mate.rotation.y = -0.9
    const walk = (k: number): [number, number] => [lerp(0.29, 0.44, k), lerp(-1.3, 1.25, k)]
    act('icebreakers', g, {
      seconds: 11,
      cues: [...[0.4, 0.75, 1.1, 9.5, 9.8].map((q): Cue => [q, () => sound.glide(420, 300, { dur: 0.13, type: 'sawtooth', vol: 0.05 })]), [1.6, () => sound.glide(50, 85, { dur: 1.6, type: 'triangle', vol: 0.16 })], ...Array.from({ length: 7 }, (_, i): Cue => [2.6 + i * 0.9, () => { sound.note(i % 2 ? 36 : 41, { voice: 'brass', dur: 0.4, vol: 0.13 }); sound.hiss({ from: i % 2 ? 300 : 500, to: i % 2 ? 500 : 300, dur: 0.7, vol: 0.09 }) }]), ...Array.from({ length: 7 }, (_, i): Cue => [3.05 + i * 0.9, () => sound.note([72, 74, 76, 77, 76, 74, 72][i], { voice: 'wood', dur: 0.12, vol: 0.12 })]), [9.0, () => { sound.glide(98, 96, { dur: 1.1, type: 'sawtooth', vol: 0.09 }); sound.glide(147, 145, { dur: 1.1, type: 'sawtooth', vol: 0.06 }) }]],
      play(t) {
        // Six ducks out for a walk. The ships have a look at how it is done.
        const beat = ((t - 2.6) / 0.9) * Math.PI; fleet.forEach(({ s, off }, i) => { const m = hold(t, 2 + i * 0.7, 3.2 + i * 0.7, 8.2, 9.3); s.ship.rotation.set(0.27 * m * Math.sin(beat), 0.06 * m * Math.cos(beat), 0.012 * Math.sin(t * 1.2 + off)); s.ship.position.y = 0.03 * m * Math.abs(Math.sin(beat)) + 0.008 * Math.sin(t * 1.1 + off) })
        ducks.forEach(({ d, b }, i) => { const k = t > 0 ? lerp(0, 1, smooth(part(t - i * 0.12, 0.2, 9.6))) : 0, [x, z] = walk(Math.max(-0.1, k * 0.62 + 0.38 - i * 0.078 + (i ? -0.02 : 0))); d.position.set(x, 0.243, z); d.rotation.y = -1.5 + 0.5 * hold(t, 9.3, 9.6, 10.6, 10.9); b.rotation.x = 0.33 * Math.sin(beat + i * 0.5) * hold(t, 0.2, 0.5, 9.2, 9.6); b.position.y = 0.012 * Math.abs(Math.sin(beat + i * 0.5)) })
        mate.rotation.z = -0.24 * Math.sin(beat) * hold(t, 3.8, 4.8, 8.4, 9.2); cup.rotation.x = -1.3 - 0.5 * hold(t, 0.4, 0.8, 1.6, 2)
      },
      idle(t) { fleet.forEach(({ s, off }) => { s.ship.rotation.set(0.012 * Math.sin(t * 0.8 + off), 0, 0); s.ship.position.y = 0.008 * Math.sin(t * 1.1 + off) }); ducks.forEach(({ b }, i) => { b.rotation.x = 0.06 * Math.sin(t * 2 + i) }) },
      focus: 0.095, look: [0.2, 0.15, 0.75], walk: [[0, 42, 26], [11, 34, 24]], photo: 5.3,
    })
  }

  // ---------- Shopping ----------
  {
    const [x0, z0] = spots.shopping, s = kit.live(root, x0, Math.max(G, height(x0, z0)) + 0.01, z0), m = shopping(kit, s); s.rotation.y = TURN; const cast = kit.live(s), frost = kit.live(s), clouds = [[-0.4, 0.1, 0.62], [0.35, -0.1, 0.7]].map(([x, z, k]) => kit.cloud(frost, x, 1.72, z, k, '#dfe6ee')), flakes = Array.from({ length: 40 }, () => { const f = kit.live(frost); kit.ball(f, '#ffffff', 0.014); return f }), drift = kit.live(frost); for (let i = 0; i < 60; i++) { const k = (i / 60) * 4, e = k % 1 - 0.5, [x, z] = [[e * 1.7, 0.63], [0.83, -e * 1.3], [-e * 1.7, -0.63], [-0.77, e * 1.3]][Math.floor(k)]; if (z < 0.5 || Math.abs(x) > 0.2) kit.ball(drift, ['#f7fbfd', '#e9f2f8'][i % 2], 0.08 + 0.05 * dice(i, 4), x, 0, z, 0.05 + 0.05 * dice(i, 5), 0.075) }
    const lost = [['#7a4a8a', '#c8372d'], ['#3f6fb0', undefined], ['#e9b23b', undefined]].map(([c, k], i) => { const d = doll(kit, cast, c!, k ? { skirt: k, hair: '#8a5a34' } : { trousers: '#3a4660', hair: '#e2c069' }), hat = kit.live(d); kit.ball(hat, '#6a4a34', 0.105, 0, 0.5, -0.01, 0.07); d.scale.setScalar(i ? (i > 1 ? 0.25 : 0.36) : 0.35); return { d, hat } }), host = doll(kit, cast, '#c8372d', { skirt: '#2b3a5a', hair: '#3a2a22', hat: '#c8372d' }), point = limb(kit, host, '#c8372d', 1); host.scale.setScalar(0.37)
    const folk = [[0.24, 0.31, 0.16, 3.1], [0.33, 0.2, 0.16, -1.6], [0.5, 0.29, 0.16, 3.1], [0.3, -0.33, 0.43, 3.1], [0.52, -0.32, 0.43, 2.8], [-0.5, -0.33, 0.3, 3.1], [-0.46, 0.17, 0.04, Math.PI], [-0.42, 0.23, 0.04, Math.PI]].map(([x, z, y, turn], i) => { const d = doll(kit, cast, ['#5b8a5a', '#f4efe3', '#8a4a7a', '#3f78b5', '#e58a4a', '#2f4a6b', '#d8573c', '#5b8a5a'][i], i % 2 ? { skirt: '#6a5a78' } : {}); d.scale.setScalar(0.3); d.position.set(x, y, z); d.rotation.y = turn; return d })
    // In at the door, up the first stairs, up the second, up the third, and there is the first floor again.
    const TOUR: P3[] = [[0.0, 0.02, 0.95], [0.0, 0.03, 0.4], [-0.24, 0.03, 0.12], [0.06, 0.17, 0.12], [0.06, 0.17, -0.02], [-0.19, 0.31, -0.22], [-0.24, 0.31, -0.34], [0.07, 0.44, -0.34], [0.2, 0.44, -0.26]], leg = TOUR.slice(1).map((b, i) => Math.hypot(b[0] - TOUR[i][0], b[2] - TOUR[i][2]) + Math.abs(b[1] - TOUR[i][1])), all = leg.reduce((a, b) => a + b, 0)
    const stroll = (k: number): [P3, number, number] => { let d = Math.min(1, Math.max(0, k)) * all, i = 0; while (i < leg.length - 1 && d > leg[i]) d -= leg[i++]; const [a, b] = [TOUR[i], TOUR[i + 1]], f = Math.min(1, d / leg[i]); return [[lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)], b[0] - a[0], b[2] - a[2]] }
    act('shopping', s, {
      seconds: 13,
      cues: [[0.2, () => sound.hiss({ from: 500, to: 1100, dur: 2.4, vol: 0.09 })], [1.7, () => sound.glide(130, 330, { dur: 1.1, type: 'triangle', vol: 0.09 })], [2.8, () => sound.tune('72:.5 76:.5 79:.5 81:.5 79:.5 76:.5 74:1 r:.5 71:.5 74:.5 77:.5 79:.5 77:.5 74:.5 72:1 r:.5 72:.5 76:.5 79:.5 84:1.5', { bpm: 168, voice: 'glass', vol: 0.08 })], ...[3.6, 4.7, 5.8].map((q): Cue => [q, () => sound.glide(200, 260, { dur: 0.8, vol: 0.04 })]), [8, () => sound.tune('67:.5 64:.5', { bpm: 160, voice: 'brass', vol: 0.09 })], [8.6, () => sound.tune('72:.4 76:.4 79:.8', { bpm: 190, voice: 'bell', vol: 0.12 })], [11.7, () => sound.glide(330, 130, { dur: 1, type: 'triangle', vol: 0.08 })]],
      play(t) {
        const winter = hold(t, 0.1, 0.9, 11.9, 12.8), up = smooth(hold(t, 1.5, 2.6, 11.3, 12.4)); frost.visible = winter > 0.01; m.lid.position.set(0, 1.25 * up, -1.05 * up); m.lid.rotation.x = -0.35 * up; cast.visible = t > 0
        clouds.forEach((c, i) => { c.scale.setScalar(Math.max(0.01, winter * (i ? 0.5 : 0.45))); c.position.set((i ? 0.95 : -0.95) + 0.06 * Math.sin(t + i), 1.55, i ? 0.15 : 0.3) }); drift.scale.set(1, Math.max(0.01, winter), 1)
        // It snows around the house and never into it.
        flakes.forEach((f, i) => { const k = (t * 0.42 + dice(i, 1)) % 1, a = dice(i, 2) * TAU, r = 1 + 0.25 * dice(i, 3); f.position.set(Math.cos(a) * 0.92 * r + 0.05 * Math.sin(t * 2 + i), 1.5 * (1 - k), Math.sin(a) * 0.74 * r); f.scale.setScalar(Math.max(0.01, winter)) })
        const k = 0.9 * part(t, 2.0, 7.4), found = part(t, 9, 11.2)
        lost.forEach(({ d, hat }, i) => { const q = Math.max(0, k - i * 0.055), [p, dx, dz] = stroll(q); show(d, t > 0 ? hold(t, 0.6 + i * 0.1, 0.9 + i * 0.1, 11.2, 11.6) : 0, [0.35, 0.36, 0.25][i]); const [w, ex, ez] = found > 0 ? stroll(q - found * 0.38) : [p, dx, dz]; d.position.set(w[0], w[1] + (t < 7.4 || found > 0 ? 0.012 * Math.abs(Math.sin(t * 11 + i)) : 0), w[2]); if (t > 7.4 && t < 9) d.rotation.y = 0.2 + 1.1 * Math.sin(t * 5 + i * 2) * hold(t, 7.4, 7.6, 8.1, 8.4); else face(d, found > 0 ? -ex : dx, found > 0 ? -ez : dz); hat.scale.setScalar(Math.max(0.01, 1 - ramp(t, 3.0 + i * 0.15, 3.3 + i * 0.15))) })
        show(host, hold(t, 7.7, 8, 11.2, 11.6), 0.37); host.position.set(0.42, 0.44 + 0.03 * hop(t, 7.9, 8.2), -0.2); host.rotation.y = -1.1; point.rotation.set(-1.5 * hold(t, 8.4, 8.7, 10.6, 11), 0, 0.4 * Math.sin(t * 6) * hold(t, 8.7, 8.9, 10.4, 10.6)); folk.forEach((d, i) => { show(d, up, 0.3); d.rotation.z = 0.05 * Math.sin(t * 3 + i) })
      },
      focus: 0.09, look: [0, 0.25, 0.4], walk: [[0, -15, 40], [2.6, -15, 45], [11.4, -9, 45], [13, -12, 40]], photo: 8.8, solo: true,
    })
    cast.visible = false; frost.visible = false
  }

  // ---------- the cathedral ----------
  {
    const [x0, z0] = spots.cathedral, g = kit.live(root, x0, Math.max(G, height(x0, z0)) + 0.01, z0), c = cathedral(kit, g); g.rotation.y = TURN; const cast = kit.live(g)
    kit.disk(g, '#cbc3b1', 0.42, 0.014, -1.02, -0.004, 0.06, 0.42, 24).scale.z = 0.8
    const lamp = kit.live(cast), brass = '#e0ac3c', arms = 8; kit.ball(lamp, brass, 0.032, 0, 0, 0); kit.rod(lamp, brass, [0, 0, 0], [0, 0.16, 0], 0.009); kit.ring(lamp, brass, 0.018, 0.005, 0, 0.175, 0); for (let i = 0; i < arms; i++) { const a = (i / arms) * TAU, x = Math.cos(a), z = Math.sin(a); kit.tube(lamp, brass, [[0, 0.02, 0], [x * 0.06, -0.035, z * 0.06], [x * 0.125, 0.0, z * 0.125], [x * 0.13, 0.03, z * 0.13]], 0.007); kit.disk(lamp, '#fbf6e6', 0.009, 0.05, x * 0.13, 0.03, z * 0.13, 0.009, 6) } kit.ring(lamp, brass, 0.09, 0.006, 0, 0.03, 0).rotation.x = Math.PI / 2
    const fires = kit.live(lamp); for (let i = 0; i < arms; i++) { const a = (i / arms) * TAU; kit.ball(fires, kit.lit('#ffd87a'), 0.013, Math.cos(a) * 0.13, 0.095, Math.sin(a) * 0.13, 0.022) } kit.halo(fires, '#ffcf7a', 0.8, 0, 0.08, 0, { always: true, strength: 0.55 })
    const sheet = kit.live(cast); kit.lathe(sheet, '#efeae0', [[0.17, 0], [0.155, 0.06], [0.1, 0.13], [0.03, 0.19], [0, 0.2]], 0, -0.06, 0, 14);
    const men = [0, 1].map((i) => { const d = doll(kit, cast, i ? '#5b7a9a' : '#7a6a4a', { trousers: '#4a4438', hair: i ? '#6d4630' : '#c9803a' }), beard = kit.live(d); kit.ball(beard, '#f1ede4', 0.075, 0, 0.375, 0.055, 0.075, 0.035); kit.ball(beard, '#f1ede4', 0.099, 0, 0.462, -0.024, 0.082); const hands = [-1, 1].map((s) => limb(kit, d, i ? '#5b7a9a' : '#7a6a4a', s)); return { d, beard, hands } })
    const priest = doll(kit, cast, '#23222a', { trousers: '#23222a', hair: '#d9d2c4' }), wave = limb(kit, priest, '#23222a', 1); kit.box(priest, '#ffffff', 0.05, 0.05, 0.012, 0, 0.32, 0.075)
    const pails = [0, 1].map((i) => { const b = kit.live(cast); kit.disk(b, '#c9cdd0', 0.042, 0.07, 0, 0, 0, 0.052, 12); kit.disk(b, '#ffffff', 0.045, 0.01, 0, 0.064, 0, 0.045, 12); return b })
    const DOOR = -0.72, OUT = -1.12
    act('cathedral', g, {
      seconds: 13.5,
      cues: [[0.3, () => sound.glide(90, 140, { dur: 0.5, type: 'sawtooth', vol: 0.04 })], ...Array.from({ length: 6 }, (_, i): Cue => [1.0 + i * 0.32, () => { sound.note(50 - (i % 2) * 3, { voice: 'wood', dur: 0.1, vol: 0.16 }); sound.note([93, 96, 91, 98, 95, 100][i], { voice: 'glass', dur: 0.3, vol: 0.045 }) }]), [3.2, () => sound.hiss({ from: 700, to: 300, dur: 0.5, vol: 0.13 })], [4.3, () => sound.note(45, { voice: 'wood', dur: 0.2, vol: 0.25 })], ...[4.9, 5.45, 6.0].map((q, i): Cue => [q, () => sound.note([72, 74, 76][i], { voice: 'bell', dur: 0.6, vol: 0.09 })]), [7.1, () => sound.tune('67:.5 72:.5 76:1', { bpm: 200, voice: 'brass', vol: 0.09 })], [7.7, () => sound.hiss({ from: 400, to: 1200, dur: 0.4, vol: 0.12 })], ...Array.from({ length: 6 }, (_, i): Cue => [8.7 + i * 0.32, () => { sound.note(50 - (i % 2) * 3, { voice: 'wood', dur: 0.1, vol: 0.16 }); sound.note([91, 95, 93, 98, 96, 100][i], { voice: 'glass', dur: 0.3, vol: 0.045 }) }]), [11.2, () => { sound.tune('60:1 64:1 67:1 72:3', { bpm: 170, voice: 'organ', vol: 0.09 }); sound.tune('48:3 48:3', { bpm: 170, voice: 'organ', vol: 0.07 }) }], [11.6, () => sparks.burst(g.localToWorld(new T.Vector3(-0.9, 0.25, 0)), { n: 20, colors: ['#ffe08a', '#fff3c9'], up: 0.6, speed: 0.4, life: 1, size: 0.035 })]],
      play(t) {
        cast.visible = t > 0; const ajar = hold(t, 0.2, 0.7, 4.3, 4.6) + hold(t, 7.6, 8, 12.8, 13.3); c.doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * 1.9 * ajar))
        // Out it goes. White paint goes in. The men wait on the step until they are old, and carry it back.
        const out = smooth(part(t, 0.8, 2.9)), back = smooth(part(t, 8.5, 10.8)), k = out - back, lx = lerp(DOOR + 0.12, OUT, k), sway = Math.sin(t * 9) * (k > 0.02 && k < 0.98 ? 1 : 0), old = ramp(t, 4.9, 6.2), tired = hold(t, 3.4, 3.8, 7.2, 7.6)
        show(lamp, t > 0 ? 1 : 0, 1 - 0.25 * (1 - k)); lamp.position.set(lx, lerp(0.2, 0.065, hold(t, 3, 3.4, 7.7, 8.2)) + 0.01 * Math.abs(sway), 0.0); lamp.rotation.z = 0.12 * sway; lamp.visible = t > 0.75 && t < 10.75
        men.forEach(({ d, beard, hands }, i) => { const s = i ? -1 : 1, side = s * lerp(0.09, 0.19, Math.min(1, k * 2.2)); show(d, t > 0 ? hold(t, 0.6, 0.8, 10.7, 10.9) : 0, 0.5); d.position.set(lx + (i ? 0.02 : -0.02) - 0.03 * tired, 0.012 + 0.012 * Math.abs(Math.sin(t * 10 + i)) * (k > 0.02 && k < 0.98 ? 1 : 0), side + s * 0.03 * tired); d.rotation.y = (i ? 0 : Math.PI) + (i ? -1 : 1) * 1.3 * tired; hands.forEach((h) => (h.rotation.x = -1.35 + 1.1 * tired)); d.rotation.x = 0.13 * old * (t < 8.5 ? 1 : 0.4); show(beard, old) })
        sheet.visible = t > 3 && t < 8.3; const lift = ramp(t, 7.6, 8.2); sheet.scale.setScalar(Math.max(0.01, ramp(t, 3.0, 3.4))); sheet.scale.y *= 1 - 0.75 * lift; sheet.position.set(OUT - 0.22 * lift, 0.065 + 0.3 * hop(lift, 0, 1), 0.1 * lift); sheet.rotation.z = 0.6 * hop(lift, 0, 1); if (lift > 0.98) sheet.visible = false
        pails.forEach((b, i) => { const q = part(t, 3.2 + i * 0.25, 4.3 + i * 0.1); b.visible = q > 0 && q < 1; b.position.set(lerp(-1.32, DOOR + 0.1, q), 0.012, (i ? -1 : 1) * lerp(0.2, 0.05, ramp(q, 0.3, 0.9))) })
        show(priest, hold(t, 6.8, 7.1, 11.0, 11.3) + hold(t, 11.3, 11.5, 13, 13.3), 0.44); const away = t < 11.2; priest.position.set(away ? DOOR - 0.03 - 0.12 * hold(t, 7.4, 7.9, 10.2, 10.6) : DOOR - 0.06, 0.02, away ? 0.17 * hold(t, 7.5, 8, 10.4, 10.9) : 0); priest.rotation.y = -Math.PI / 2; wave.rotation.set(-2.4 * hold(t, 7, 7.3, 8, 8.3), 0, 0.5 * Math.sin(t * 10) * hold(t, 7, 7.3, 8, 8.3))
        fires.visible = false; glow.visible = t > 11 && t < 13.2; glow.scale.setScalar(Math.max(0.01, hold(t, 11, 11.6, 12.7, 13.2)))
      },
      focus: 0.075, look: [-1.4, 0.15, 0.4], walk: [[0, -56, 20], [13.5, -46, 20]], photo: 2.9,
    })
    const glow = kit.live(g, -0.6, 0.12, 0); kit.halo(glow, '#ffcf7a', 1.3, -0.12, 0.05, 0, { always: true, strength: 0.8 }); kit.ball(glow, kit.lit('#ffe2a0'), 0.03, 0.02, 0.05, 0); glow.visible = false; cast.visible = false
  }
}

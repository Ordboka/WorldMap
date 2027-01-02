// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { within } from '@/engine/border'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, face, home, limb, show } from '../shared'
import { ground, isle, vattern } from './ground'
import { RED, faint, front, horse, oak, pole, polkagris, western } from './models'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const land = ground(), { spot } = land

  // ---------- Gränna: a stick of peppermint ----------
  {
    const s = spot('polkagris'), g = kit.live(root, s.x, s.y, s.z), C = 0.62
    kit.disk(g, '#c9c2b8', 1.12, 0.03, 0, -0.015, 0, 1.1, 34); kit.box(g, '#dcd6cc', 2.0, 0.02, 0.1, 0, 0.005, -0.33)
    // The main street, low and wooden, with the shop in the middle.
    for (const [x, w, c, i] of [[-0.96, 0.3, '#e9c877', 0], [-0.565, 0.3, '#f6f1e4', 1], [0.565, 0.3, '#b9cdb8', 2], [0.96, 0.3, '#a8473a', 3]] as const) home(kit, g, 'bohus', x, -0.58 + 0.012 * (i % 2), { w: 0.21, d: w, h: 0.26, wall: c, i, chimney: i % 2 === 0 })
    const shop = home(kit, g, 'bohus', 0, -0.62, { w: 0.54, d: 0.4, h: 0.34, wall: '#f7e6c8' }); kit.sign(g, 'POLKAGRISAR', 0.1, 0, 0.35, -0.37, { bg: RED, ink: '#ffffff', font: '700 84px Georgia, serif' }); void shop
    for (let i = 0; i < 8; i++) kit.box(g, i % 2 ? RED : '#ffffff', 0.07, 0.015, 0.17, (i - 3.5) * 0.07, 0.25, -0.34).rotation.x = 0.45
    for (const x of [-0.39, 0.39]) { const q = kit.group(g, x, 0, -0.3); kit.disk(q, '#8d857a', 0.07, 0.04); q.rotation.y = x; polkagris(kit, q, 0.042, 0.6, 2.4) }
    // The marble table.
    kit.box(g, '#6b4a35', 0.96, 0.14, 0.24, 0, 0, 0.1); kit.box(g, '#eef0f0', 1.06, 0.03, 0.34, 0, 0.14, 0.1); const Y = 0.17, Z = 0.12
    const dress = '#3d3a4c', amalia = doll(kit, g, dress, { skirt: dress, hair: '#8a7a6c' }), helper = doll(kit, g, '#f4f1ea', { trousers: '#4a4650', hair: '#c9a25a' }), arms = [amalia, helper].map((d, i) => [-1, 1].map((k) => limb(kit, d, i ? '#f4f1ea' : dress, k)))
    kit.box(amalia, '#ffffff', 0.13, 0.17, 0.02, 0, 0.05, 0.118); kit.ball(amalia, '#ffffff', 0.1, 0, 0.475, -0.02, 0.075); kit.disk(helper, '#ffffff', 0.09, 0.07, 0, 0.5, -0.01, 0.1, 10); amalia.scale.setScalar(C); helper.scale.setScalar(C)
    const cast = kit.live(g), pot = kit.live(cast), lumps = ['#c97f22', '#e8b45c', '#f8e2b8', '#fffaf2'].map((c) => { const q = kit.live(cast), m = kit.disk(q, c, 0.07, 1, 0, -0.5, 0, 0.07, 12); m.rotation.z = Math.PI / 2; m.position.set(0.5, 0, 0); for (const x of [-0.5, 0.5]) kit.ball(q, c, 0.07, x, 0, 0, 0.07); return q }), strip = kit.live(cast), rope = kit.live(cast)
    kit.disk(pot, '#b5673a', 0.09, 0.12, 0, -0.06, 0, 0.1, 14); kit.disk(pot, '#c97f22', 0.085, 0.01, 0, 0.055, 0, 0.085, 14); kit.rod(pot, '#4a3326', [0.09, 0.03, 0], [0.24, 0.05, 0], 0.012)
    kit.rod(strip, RED, [-0.36, 0, 0], [0.36, 0, 0], 0.028)
    const stick = polkagris(kit, rope, 1, 1, 7); stick.rotation.z = Math.PI / 2; stick.position.x = 0.5
    const N = 7, kids = Array.from({ length: N }, (_, i) => { const c = ['#3f78b5', '#e0b84c', '#5f8a5a', '#c9503f', '#8a5fa8', '#e58a2e', '#4a9aa0'][i], d = doll(kit, cast, c, { hair: ['#6d4630', '#e2c069', '#23232b', '#a8623a'][i % 4], hat: i % 3 === 1 ? '#8a3a34' : undefined, skirt: i % 2 ? c : undefined }), a = limb(kit, d, c, 1), sweet = kit.live(cast); polkagris(kit, sweet, 0.034, 0.34, 1.5); return { d, a, sweet, x: (i - 3) * 0.31 } })
    const PULL = [2.2, 3.2, 4.2]
    act('polkagris', g, {
      seconds: 14,
      cues: [[1, () => sound.hiss({ from: 500, to: 900, dur: 0.8, vol: 0.07 })], ...PULL.map((q, i): Cue => [q, () => sound.glide(240 + i * 60, 420 + i * 90, { dur: 0.7, vol: 0.06 })]), [5.4, () => sound.note(76, { voice: 'glass', dur: 0.4, vol: 0.12 })], [6, () => sound.tune('67:.5 67:.5 72:.5 r:.5 71:.5 71:.5 74:.5 r:.5 72:.5 76:.5 74:.5 71:.5 72:1', { bpm: 250, voice: 'wood', vol: 0.15 })], ...[0, 1, 2, 3, 4, 5].map((i): Cue => [9.1 + i * 0.09, () => sound.note(84 + (i % 3) * 2, { voice: 'wood', dur: 0.05, vol: 0.15 })]), [10, () => { sound.tune('72 76 79 84:2', { bpm: 280, voice: 'glass', vol: 0.13 }); sparks.burst(V(s.x, s.y + 0.5, s.z + 0.2), { n: 34, colors: [RED, '#ffffff', '#f7c6c8'], up: 1.4, speed: 1.1 }) }]],
      play(t) {
        // Boiled sugar is brown. Pull it and it turns white; lay a red strip on it, and roll.
        cast.visible = t > 0
        const pulling = t > 1.9 && t < 5.3, at = pulling ? PULL.reduce((m, q) => m + hold(t, q - 0.1, q + 0.45, q + 0.5, q + 0.85), 0) : 0, long = lerp(0.2, 0.78, at), roll = ramp(t, 5.9, 8.7), y = Y + 0.05 + 0.13 * hold(t, 1.9, 2.2, 5, 5.3)
        lumps.forEach((q, i) => { q.visible = t > 1.1 && t < 6 && (t < 2.4 ? 0 : t < 3.4 ? 1 : t < 4.4 ? 2 : 3) === i; const k = pop(part(t, 1.1, 1.8)), l = t > 5.2 ? lerp(0.2, 0.7, ramp(t, 5.1, 5.6)) : long * Math.max(0.1, k), w = Math.sqrt(0.24 / Math.max(0.2, l)) * 1.0; q.scale.set(l, w * Math.max(0.1, k), w * Math.max(0.1, k)); q.position.set(0, y, Z) })
        show(pot, hold(t, 0.4, 0.8, 2, 2.4)); pot.position.set(0.12, 0.46, Z); pot.rotation.z = 1.7 * hold(t, 0.9, 1.2, 1.7, 2)
        show(strip, t < 6 ? ramp(t, 4.9, 5.2) : 0); strip.position.set(0, lerp(0.5, Y + 0.11, ramp(t, 5.2, 5.6)), Z + 0.02)
        rope.visible = t > 5.95 && t < 9.1; const l = lerp(0.7, 2.24, roll), r = lerp(0.085, 0.045, roll); rope.scale.set(l, r, r); rope.position.set(0, lerp(Y + 0.08, 0.27, ramp(t, 6.6, 7.6)), Z + 0.02); rope.rotation.x = 9 * (t - 5.9)
        // A rope of that length needs help, and help knows what it is waiting for.
        kids.forEach(({ d, a, sweet, x }, i) => {
          const k = hold(t, 6.2 + Math.abs(i - 3) * 0.12, 6.7 + Math.abs(i - 3) * 0.12, 12.7, 13.4), got = ramp(t, 9.3 + i * 0.06, 9.8 + i * 0.06), jump = 0.07 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 10, 10.2, 12.2, 12.5)
          show(d, k, C * 0.86); d.position.set(x * 1.04, 0.01 + jump, 0.4 + 0.03 * (i % 2)); d.rotation.y = t < 9.3 ? Math.PI + 0.3 * (3 - i) / 3 : lerp(Math.PI, 0, ramp(t, 9.5, 9.9)); a.rotation.set(-1.9 * hold(t, 6.8, 7.1, 12.4, 12.8), 0, 0)
          sweet.visible = t > 9.05 && k > 0.01; const hx = x * 1.04 + 0.1 * Math.cos(d.rotation.y), hz = 0.42 + 0.12 * Math.cos(d.rotation.y); sweet.position.set(lerp(x + 0.17, hx, got), lerp(0.27, 0.15 + jump, got) + 0.35 * hop(got, 0, 1), lerp(Z, hz, got)); sweet.rotation.z = lerp(Math.PI / 2, -0.12, got); sweet.scale.setScalar(Math.max(0.01, k))
        })
        const reach = pulling ? long / 2 : t < 5.9 ? 0.2 : lerp(0.3, 0.42, roll); [amalia, helper].forEach((d, i) => { const k = i ? 1 : -1, busy = hold(t, 0.4, 0.9, 9, 9.5); d.position.set(k * lerp(0.22, Math.min(0.42, reach + 0.03), busy), 0.01 + 0.03 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 10, 10.2, 12.2, 12.5), -0.13); d.rotation.set(0, -k * 0.35 * at, 0); arms[i].forEach((a, j) => { a.rotation.x = -1.35 * busy + 0.25 * Math.sin(t * 10 + j * 3) * hold(t, 6, 6.3, 8.6, 9) - 1.2 * hold(t, 10, 10.3, 12.1, 12.5) }) })
        if (t > 0.4 && t < 2.2) helper.position.x = 0.32
      },
      focus: 0.084, look: [0, 0.18, 0.05], walk: [[0, 0, 36]], photo: 8.3,
    })
  }

  // ---------- Visingsö: ready for collection ----------
  {
    const v = isle(), g = kit.live(root, v.x, v.y, v.z), sea = vattern() - v.y, L = (lat: number, lon: number) => { const [x, z] = land.at(lat, lon); return V(x - v.x, 0, z - v.z) }, wood = kit.live(g), ring = v.ring, inside = (x: number, z: number, m: number) => [0, 1, 2, 3, 4, 5, 6, 7].every((k) => within(ring, v.x + x + m * Math.cos(k * 0.785), v.z + z + m * Math.sin(k * 0.785)))
    const stand = L(57.994, 14.24)
    // The show wants the shore on the west side free, for the people.
    const trees: T.Object3D[] = []
    for (let i = 0; i < 900 && trees.length < 36; i++) { const x = (dice(i, 31) - 0.5) * 2.2, z = (dice(i, 32) - 0.5) * 2.2; if (z < -0.5 || Math.hypot(x - stand.x - 0.18, z - stand.z - 0.08) < 0.36 || !inside(x, z, 0.07) || !inside(x - 0.17, z + 0.1, 0.02) || trees.some((c) => Math.hypot(c.position.x - x, c.position.z - z) < 0.165)) continue; const q = kit.live(wood, x, -0.01, z); oak(kit, q, 0, 0, 0.54 + 0.1 * dice(i, 3), 0, trees.length); trees.push(q) }
    const cast = kit.live(g), ship = (hull: string) => { const o = kit.live(cast), h = kit.cut(o, hull, [[-0.42, 0.14], [-0.36, 0], [0.34, 0], [0.5, 0.16]], 0.16); h.name = 'hull'; return o }
    const frigate = ship('#3a2c26'), steamer = ship('#2b2f38'), grey = ship('#9aa5ad')
    kit.box(frigate, '#e6c987', 0.82, 0.03, 0.165, 0.02, 0.08, 0); for (let i = 0; i < 7; i++) kit.box(frigate, '#1d1a1c', 0.035, 0.022, 0.17, -0.27 + i * 0.09, 0.084, 0); for (const [x, h] of [[-0.24, 0.55], [0.04, 0.68], [0.28, 0.55]]) { kit.rod(frigate, '#7a5638', [x, 0.12, 0], [x, 0.12 + h, 0], 0.011); for (const [y, w] of [[0.2, 0.24], [0.42, 0.19], [0.58, 0.14]]) { if (y > h) continue; const sail = kit.lathe(frigate, '#fbf6e8', [[w * 0.62, 0], [w * 0.66, 0.08], [w * 0.55, 0.16]], x - w * 0.5, 0.06 + y, 0, 14); sail.scale.set(0.28, 1, 0.75) } } kit.rod(frigate, '#7a5638', [0.46, 0.14, 0], [0.64, 0.24, 0], 0.009)
    kit.box(steamer, '#e9e2d2', 0.5, 0.07, 0.12, -0.02, 0.15, 0); kit.disk(steamer, '#1f2026', 0.035, 0.26, 0, 0.2, 0, 0.032, 10); kit.disk(steamer, '#c23b2a', 0.0345, 0.05, 0, 0.38, 0, 0.034, 10); for (const x of [-0.26, 0.28]) kit.rod(steamer, '#7a5638', [x, 0.14, 0], [x, 0.5, 0], 0.009); for (const k of [-1, 1]) { const w = kit.disk(steamer, '#e2b04a', 0.11, 0.035, 0, 0.09, k * 0.1 - 0.017, 0.11, 14); w.rotation.x = Math.PI / 2 }
    kit.box(grey, '#aeb8bf', 0.36, 0.09, 0.13, -0.06, 0.15, 0); kit.box(grey, '#b9c2c8', 0.18, 0.09, 0.1, 0.01, 0.24, 0); kit.box(grey, '#2f3a44', 0.184, 0.025, 0.104, 0.012, 0.285, 0); kit.rod(grey, '#7f8a92', [-0.02, 0.33, 0], [-0.02, 0.56, 0], 0.012); kit.box(grey, '#7f8a92', 0.1, 0.014, 0.014, -0.02, 0.48, 0); kit.disk(grey, '#8f9aa2', 0.05, 0.05, 0.27, 0.15, 0, 0.045, 10); kit.rod(grey, '#7f8a92', [0.29, 0.185, 0], [0.42, 0.21, 0], 0.01)
    const board = (p: T.Object3D, text: string, bg: string, ink: string, h: number, y: number) => { const o = kit.live(p), w = h * (0.7 + text.length * 0.5); kit.rod(o, '#8a6a4c', [0, 0, -0.012], [0, y, -0.012], 0.013); kit.box(o, '#8a6a4c', w + 0.03, h + 0.03, 0.02, 0, y - 0.015, -0.013); kit.sign(o, text, h, 0, y + h / 2, 0, { bg, ink, font: '800 84px system-ui, sans-serif' }); return o }
    const years = ['1831', '1900', '1975'].map((y) => board(cast, y, '#fff6df', '#3a2a20', 0.15, 0.3)), ready = board(cast, 'KLART!', '#2f7a4a', '#ffffff', 0.15, 0.36), no = board(grey, 'NEJ TACK', '#ffffff', '#1c3f77', 0.16, 0.42), smoke = [0, 1, 2, 3].map(() => { const q = kit.live(cast); kit.ball(q, '#e9e4e4', 0.06); return faint(q) })
    const planter = doll(kit, cast, '#5b4a3c', { hat: '#2f2a2c', tall: true, trousers: '#4a4038' }), dig = limb(kit, planter, '#5b4a3c', 1), forester = doll(kit, cast, '#3f6a45', { hat: '#355a3c', trousers: '#5a4a38', hair: '#d9d6cf' }), hands = [-1, 1].map((k) => limb(kit, forester, '#3f6a45', k)), captain = doll(kit, grey, '#23304c', { hat: '#ffffff', trousers: '#23304c' }), shake = limb(kit, captain, '#23304c', -1); captain.scale.setScalar(0.42); captain.position.set(-0.3, 0.13, 0.05)
    const beds = [[57.993, 14.253], [58.003, 14.262], [58.013, 14.274], [58.023, 14.286], [58.033, 14.297]].map(([a, b]) => L(a, b)), sprouts = beds.map((b) => { const q = kit.live(cast, b.x, 0, b.z); kit.rod(q, '#6d5a4a', [0, 0, 0], [0, 0.07, 0], 0.007); for (const k of [-1, 1]) kit.ball(q, '#8fb04c', 0.028, k * 0.024, 0.075, 0, 0.012, 0.018); return q })
    const lane = new T.CatmullRomCurve3([L(58.2, 14.33), L(58.1, 14.235), L(58.02, 14.18), L(57.972, 14.162), L(57.9, 14.165), L(57.86, 14.19)]), sail = (o: T.Object3D, k: number, t: number) => { const p = lane.getPointAt(Math.min(1, Math.max(0, k))), d = lane.getTangentAt(Math.min(0.999, Math.max(0, k))); o.position.set(p.x, sea - 0.02 + 0.006 * Math.sin(t * 3), p.z); o.rotation.set(0.02 * Math.sin(t * 2.2), Math.atan2(-d.z, d.x), 0) }, STOP = 0.585, post = L(57.966, 14.288)
    act('oaks', g, {
      seconds: 15.5,
      cues: [[0.5, () => sound.hiss({ from: 900, to: 300, dur: 0.7, vol: 0.08 })], ...[0, 1, 2, 3, 4].map((i): Cue => [1.5 + i * 0.45, () => sound.note(60 + i * 2, { voice: 'wood', dur: 0.1, vol: 0.14 })]), [4.2, () => sound.tune('55:2 59:2 62:2 67:3', { bpm: 170, voice: 'organ', vol: 0.05 })], [5.6, () => sound.note(50, { voice: 'brass', dur: 0.6, vol: 0.09 })], [9.4, () => sound.tune('67:.5 72:.5 76:1', { bpm: 220, voice: 'brass', vol: 0.12 })], [11, () => { sound.note(38, { voice: 'brass', dur: 0.5, vol: 0.14 }); sound.note(38, { voice: 'brass', dur: 0.9, vol: 0.14, delay: 0.65 }) }], [12.4, () => sound.glide(330, 200, { dur: 0.6, vol: 0.05 })]],
      play(t) {
        // Planted for ships with sails. While the trees take their time, the ships go by and change.
        cast.visible = t > 0
        trees.forEach((q, i) => { const late = dice(i, 9); show(q, t < 2 ? 1 - ramp(t, 0.2 + late * 0.3, 0.7 + late * 0.3) : ramp(t, 3.7 + late * 1.6, 7 + late * 1.6)) })
        sprouts.forEach((q, i) => show(q, hold(t, 1.6 + i * 0.45, 1.9 + i * 0.45, 4.6, 5.4), 1.3))
        const walk = part(t, 1.1, 3.7) * 5 - 0.5, i0 = Math.min(3, Math.max(0, Math.floor(walk))), f = ramp(walk - i0, 0.35, 1), a = beds[i0], b = beds[i0 + 1]; show(planter, hold(t, 0.6, 1, 3.9, 4.4), 0.62); planter.position.set(lerp(a.x, b.x, f) - 0.02, 0.0, lerp(a.z, b.z, f) + 0.12); planter.rotation.set(0.25 * Math.abs(Math.sin(t * 7)), 2.7, 0); dig.rotation.x = -0.9 - 0.7 * Math.sin(t * 14)
        show(frigate, hold(t, 0.4, 0.8, 4.4, 4.9), 1.05); sail(frigate, lerp(0.2, 0.86, part(t, 0.3, 4.9)), t); show(steamer, hold(t, 4.5, 4.9, 7.7, 8.2)); sail(steamer, lerp(0.16, 0.86, part(t, 4.4, 8.2)), t)
        smoke.forEach((q, i) => { const k = (t * 0.7 + i / 4) % 1, on = t > 4.9 && t < 7.7; q.visible = on; q.position.copy(steamer.position); q.position.y += 0.46 + 0.35 * k; q.position.z -= 0.3 * k; q.scale.setScalar(0.4 + 1.2 * k * (1 - k * 0.6)) })
        years.forEach((q, i) => { const [from, to] = [[0.7, 4.3], [4.6, 7.6], [7.9, 14.4]][i]; show(q, hold(t, from, from + 0.35, to, to + 0.3)); q.position.copy(post); q.position.y = sea - 0.04 })
        show(grey, hold(t, 8, 8.4, 14.2, 14.9), 1.12); sail(grey, t < 12.8 ? lerp(0.16, STOP, 1 - (1 - part(t, 7.9, 10.3)) ** 2) : lerp(STOP, 0.9, part(t, 12.8, 15) ** 1.6), t)
        show(no, hold(t, 10.8, 11.15, 13, 13.4)); no.rotation.y = -grey.rotation.y + 0.1; no.position.set(0.04, 0.12 + 0.05 * boing(t, 11, 14, 3), 0.1); captain.rotation.y = -grey.rotation.y + 0.9 + 0.5 * Math.sin(t * 8) * hold(t, 11, 11.2, 12.2, 12.5); shake.rotation.set(-2.6 * hold(t, 10.8, 11.1, 12.6, 12.9), 0, 0.4 * Math.sin(t * 10) * hold(t, 11, 11.2, 12.4, 12.6))
        const sad = ramp(t, 11.8, 12.4); show(forester, hold(t, 8.6, 9, 14.4, 15), 0.66); forester.position.set(stand.x, 0.06 * Math.abs(Math.sin(t * 7)) * hold(t, 9.2, 9.4, 10.6, 10.8), stand.z + 0.1); forester.rotation.set(0.22 * hold(t, 11.8, 12.3, 13.2, 13.7), -0.35, 0); hands.forEach((h, i) => { h.rotation.x = -2.5 * hold(t, 9, 9.3, 11.6, 12.1) * (i ? 1 : 0.9) - 2.4 * hold(t, 13.3, 13.6, 14.1, 14.4) * i })
        show(ready, hold(t, 9.1, 9.45, 11.9, 12.4)); ready.position.set(stand.x + 0.13, 0.02 + forester.position.y - 0.12 * sad, stand.z + 0.13)
      },
      focus: 0.092, look: [-0.8, 0.15, 0.42], walk: [[0, -12, 36]], photo: 11.4,
    })
  }

  // ---------- the wild west, made of telephone poles ----------
  {
    const s = spot('chaparral'), g = kit.live(root, s.x, s.y, s.z), N = 27, H = 0.46
    kit.disk(g, '#cdb48c', 1.16, 0.03, 0, -0.015, 0, 1.13, 36); kit.disk(g, '#dcc6a0', 0.8, 0.012, 0, 0.012, 0.22, 0.8, 30).scale.z = 0.5
    // The track goes all the way round.
    const RX = 1.05, RZ = 0.96, track = (a: number) => V(Math.cos(a) * RX, 0.022, Math.sin(a) * RZ); for (const o of [-0.025, 0.025]) { const q = kit.ring(g, '#5b5560', 1, 0.007, 0, 0.026, 0); q.rotation.x = Math.PI / 2; q.scale.set(RX + o, RZ + o, 1) } for (let i = 0; i < 70; i++) { const a = (i / 70) * TAU, p = track(a), q = kit.box(g, '#7a5a40', 0.09, 0.01, 0.028, p.x, 0.012, p.z); q.rotation.y = -a }
    const slots = Array.from({ length: N }, (_, i) => { const a = Math.PI * (1.08 + (0.84 * i) / (N - 1)); return V(Math.cos(a) * 0.88, 0, Math.sin(a) * 0.83) })
    const logs = slots.map((q, i) => { const o = kit.live(g, q.x, 0, q.z); kit.rod(o, ['#7a5638', '#8a6242', '#6e4c32'][i % 3], [0, 0, 0], [0, H, 0], 0.038); kit.cone(o, '#a87c52', 0.04, 0.07, 0, H, 0, 8); return o })
    const gate = kit.live(g); kit.sign(gate, 'HIGH CHAPARRAL', 0.13, 0, 0.67, -0.76, { bg: '#5d3f2a', ink: '#ffe9b8', font: '700 84px "Rockwell", Georgia, serif' }); for (const x of [-0.5, 0.5]) kit.rod(gate, '#6e4c32', [x, 0, -0.78], [x, 0.76, -0.78], 0.032)
    const fronts = ([[-0.49, -0.22, 0.44, 0.46, '#a8503c', 'SHERIFF', 0.22], [0.0, -0.32, 0.52, 0.54, '#d9a24a', 'SALOON', 0], [0.49, -0.22, 0.4, 0.46, '#5f8a94', 'BANK', -0.22]] as const).map(([x, z, w, h, c, name, turn], i) => { const q = front(kit, g, w, h, c, name, { porch: i === 1 }); q.position.set(x, 0.01, z); q.rotation.order = 'YXZ'; q.rotation.y = turn; return q })
    const cars = western(kit, g), train = (a: number) => cars.forEach((c, i) => { const b = a + i * 0.29, p = track(b), d = track(b - 0.05); c.position.copy(p); c.rotation.y = Math.atan2(-(d.z - p.z), d.x - p.x) }), A0 = 1.02; train(A0)
    const flag = kit.group(g, 0.82, 0, 0.1); kit.rod(flag, '#8a6242', [0, 0, 0], [0, 0.18, 0], 0.012); kit.rod(flag, '#8a6242', [-0.12, 0.16, 0], [0.12, 0.16, 0], 0.012); kit.box(flag, '#7a5638', 0.2, 0.06, 0.08, 0, 0, 0.1)
    const cast = kit.live(g), line = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const o = pole(kit, cast, 0.62); return { o, x: -0.98 + (i % 5) * 0.49, i } }), wires = kit.live(cast), bird = kit.live(cast), bengt = doll(kit, cast, '#7a4a30', { hat: '#c9a66c', trousers: '#34507a', hair: '#6d4630' }), arm = limb(kit, bengt, '#7a4a30', 1), rider = horse(kit, cast, '#8a5a36', '#b8322c'), chaser = horse(kit, cast, '#e8dfd0', '#2f4a6e')
    kit.disk(bengt, '#c9a66c', 0.15, 0.015, 0, 0.485, 0, 0.17, 14); kit.ball(bengt, '#f2c230', 0.022, 0.045, 0.27, 0.1, 0.022, 0.01)
    for (let k = 0; k < 4; k++) for (const [y, x] of [[0.58, 0.05], [0.505, -0.05]]) kit.tube(wires, '#3a3a42', [[-0.98 + k * 0.49, y, 0.5 + x], [-0.735 + k * 0.49, y - 0.05, 0.5 + x], [-0.49 + k * 0.49, y, 0.5 + x]], 0.006); for (const x of [-0.2, 0.1, 0.22]) { kit.ball(bird, '#23232b', 0.03, x, 0.575, 0.55, 0.026, 0.045); kit.ball(bird, '#23232b', 0.018, x, 0.6, 0.58) }
    const guests = Array.from({ length: 6 }, (_, i) => doll(kit, cast, ['#3f78b5', '#e0b84c', '#5f8a5a', '#c9503f', '#8a5fa8', '#e58a2e'][i], { hair: ['#6d4630', '#e2c069', '#23232b'][i % 3], hat: i % 2 ? '#d9b880' : undefined }))
    // Five stand in a line along the road. The others come out of the woods, for as long as anybody has poles.
    const leave = (i: number) => 3 + i * 0.13, from = (i: number) => (i < 5 ? V(-0.98 + i * 0.49, 0, 0.5) : V(i % 2 ? 1.32 : -1.32, 0, 0.35 + 0.3 * dice(i, 3)))
    act('chaparral', g, {
      seconds: 15,
      cues: [[0.5, () => sound.hiss({ from: 700, to: 200, dur: 0.7, vol: 0.12 })], [2.5, () => sound.tune('81:.5 74:.5 81:1', { bpm: 240, voice: 'glass', vol: 0.08 })], ...Array.from({ length: 14 }, (_, i): Cue => [3.9 + i * 0.25, () => sound.note(48 + (i % 3) * 3, { voice: 'wood', dur: 0.08, vol: 0.18 })]), ...[7.75, 8.25, 8.75].map((q, i): Cue => [q, () => { sound.note(36 + i * 3, { voice: 'organ', dur: 0.3, vol: 0.2 }); sound.hiss({ from: 900, to: 200, dur: 0.3, vol: 0.14 }); sparks.burst(V(s.x - 0.5 + i * 0.5, s.y + 0.1, s.z - 0.15), { n: 12, colors: ['#dcc6a0', '#cdb48c'], up: 0.6, speed: 0.8 }) }]), [9.4, () => { sound.note(79, { voice: 'organ', dur: 0.5, vol: 0.06 }); sound.note(83, { voice: 'organ', dur: 0.5, vol: 0.06 }) }], [9.6, () => sound.tune('55:.5 r:.25 55:.25 59:.5 55:.5 r:.25 55:.25 62:.5 55:.5 r:.25 55:.25 59:.5 67:1', { bpm: 230, voice: 'wood', vol: 0.15 })]],
      play(t) {
        // First there is nothing but a telephone line. Then the poles are free to do what they like.
        cast.visible = t > 0; const down = ramp(t, 0.15, 0.8)
        logs.forEach((o, i) => { const j = (i * 5) % N, set = t > leave(j) + 0.98; o.visible = t < 1 || set; o.position.y = t < 1.2 ? -0.6 * down : 0; o.scale.y = t < 1.2 ? 1 : 1 + 0.12 * boing(t, leave(j) + 0.98, 26, 7) })
        fronts.forEach((q, i) => { const k = t < 1.2 ? 1 - ramp(t, 0.15, 0.7) : part(t, 7.4 + i * 0.5, 7.75 + i * 0.5) ** 2, up = t < 1.2 ? k : k; q.visible = up > 0.01; q.rotation.x = -1.5 * (1 - up) + 0.1 * (t > 7 ? boing(t, 7.75 + i * 0.5, 22, 6) : 0); q.scale.setScalar(t < 1.2 ? Math.max(0.01, k) : 1) })
        gate.position.y = t < 1.2 ? -0.9 * down : lerp(-0.9, 0, pop(part(t, 7, 7.4))); gate.visible = t < 0.8 || t > 7
        const alone = hold(t, 0.5, 1, 2.55, 2.75); wires.visible = alone > 0.01; wires.scale.y = Math.max(0.01, alone); wires.position.y = 0; const fly = part(t, 2.4, 3.4); bird.visible = t > 0.9 && fly < 1; bird.position.set(fly * 0.9, 1.1 * fly, -0.3 * fly); bird.rotation.z = 0
        // Eight poles do all the walking: when one is in its place it turns into a post, and the next one hops out.
        line.forEach(({ o, i }) => {
          let j = i; while (j + 8 < N && t > leave(j) + 1.0) j += 8
          const go = part(t, leave(j), leave(j) + 0.98), a = from(j), b = slots[slotOf(j)], k = ramp(go, 0, 1), born = j < 5 ? ramp(t, 0.5, 1) : ramp(t, leave(j) - 0.3, leave(j)); o.visible = born > 0.01 && go < 1
          o.position.set(lerp(a.x, b.x, k), 0.22 * Math.abs(Math.sin(go * Math.PI * 3)) + 0.5 * hop(go, 0.66, 1), lerp(a.z, b.z, k)); o.rotation.set(0, 0, 0.16 * Math.sin(go * Math.PI * 6) * (go < 1 ? 1 : 0)); o.scale.set(born, born * (1 - 0.2 * k), born); o.arms.scale.setScalar(Math.max(0.01, 1 - ramp(go, 0.7, 1)))
        })
        show(bengt, hold(t, 0.9, 1.3, 14, 14.6), 0.72); const aside = ramp(t, 6.6, 7.4); bengt.position.set(lerp(0.0, -0.78, aside), 0.01 + 0.05 * hop(t, 2.45, 2.75) + 0.02 * Math.abs(Math.sin(t * 9)) * (aside > 0 && aside < 1 ? 1 : 0), lerp(0.78, 0.36, aside)); bengt.rotation.y = t < 2.6 ? 0.1 : lerp(Math.PI, 0.5, ramp(t, 7.4, 7.9)) ; arm.rotation.set(-2.7 * hold(t, 2.1, 2.45, 6.3, 6.7) - 2.7 * hold(t, 9.2, 9.5, 13.4, 13.8), 0, 0.35 * Math.sin(t * 9))
        // And there comes the sheriff, after a man in a hurry.
        ;[rider, chaser].forEach((h, i) => { const k = part(t, 9.4 + i * 0.75, 11.6 + i * 0.75), a = lerp(2.95, 0.2, k); show(h, hold(k, 0.0, 0.08, 0.93, 1), 1.0); h.position.set(Math.cos(a) * 0.86, 0.012, 0.12 + Math.sin(a) * 0.4); h.rotation.y = Math.atan2(-Math.cos(a) * 0.4 * -1, Math.sin(a) * 0.86); h.gallop(t + i * 0.3) })
        train(A0 - TAU * ramp(t, 9, 14.2)); guests.forEach((d, i) => { show(d, hold(t, 11 + i * 0.15, 11.4 + i * 0.15, 13.9, 14.5), 0.55); d.position.set(-0.32 + i * 0.15, 0.01 + 0.06 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 11.9, 12.1, 13.6, 13.9), 0.62 + 0.07 * (i % 2)); face(d, 0.1 * (2.5 - i), i % 2 ? 1 : 0.8) })
      },
      focus: 0.094, look: [0, 0.2, 0], walk: [[0, 0, 36]], photo: 10.6,
    })
    /** Which slot pole `j` ends in: the other way round of (i * 5) % N above. */
    function slotOf(j: number) { for (let i = 0; i < N; i++) if ((i * 5) % N === j) return i; return 0 }
  }
}

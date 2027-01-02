import * as T from 'three'
import { hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { bends } from '@/engine/letters'
import { defineFinale } from '@/engine/party'
import { V, beat, crowd, follow, mould, pace } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { HOUSE, clear, close, repaint, stand, still } from '../stage'

export const title = 'She only needs one thing'

/** The name without lifting the pen, and without a line that crosses another: nobody can walk through a row of trolleys. */
const LINE = (() => {
  const g = 0.11, low = -0.15, out: [number, number][] = [], bowl = Array.from({ length: 13 }, (_, i): [number, number] => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [0.24 + Math.cos(a) * 0.46, 0.5 + Math.sin(a) * 0.5] })
  const A: [number, number][] = [[0, low], [0, 0], [0.32, 1.02], [0.44, 1.02], [0.63, 0.44], [0.25, 0.44], [0.22, 0.33], [0.665, 0.33], [0.78, 0], [0.78, low]], L: [number, number][] = [[0, low], [0, 1], [g, 1], [g, 0], [0.54, 0], [0.54, low]]
  const all: [number, [number, number][]][] = [[0.62, [[0, low], [0, 1], [g, 1], [g, 0.5], [0.51, 0.5], [0.51, 1], [0.62, 1], [0.62, low]]], [0.78, A], [0.54, L], [0.54, L], [0.78, A], [0.66, [[0, low], [0, 1.03], [0.66, -0.03], [0.66, 1.16]]], [0.7, [[0, 1.16], [0, 0], ...bowl, [0.13, 1]]]]
  let x = 0; for (const [wide, pts] of all) { for (const [a, b] of pts) out.push([a + x, b]); x += wide + 0.28 }
  return { path: bends(0.05, ...out), wide: x - 0.28 }
})()

export default defineFinale({
  text: 'The shop in Ullared began in 1963. In 1967 it moved into the old railway station, and in 1971 across the road, into an old factory. There it has stayed, and grown. Trains no longer stop in Ullared. Everybody else does.',
  source: 'https://sv.wikipedia.org/wiki/Gek%C3%A5s',

  // A lady comes out of the shop with one pair of socks in her trolley. All the other trolleys still hang on to it. She pulls them down the road and through the county, and does not look round until she is home.
  show(stage) {
    const { kit, sound, sparks } = stage, land = ground(), { g, w, to } = stand(stage), shop = [-1.97, -3.52]
    const GO = 0.5, THERE = 11.6, SOCKS = 12.3, COIN = 13.5, FALL = 15.2, END = 19.2, SIZE = 1.25, GAP = 0.2
    // ---------- the way: out of the door, over the yard, down the real road, and off it into the fields ----------
    const flat = (x: number, z: number) => { const p = w(x, 0, z); return [p.x, p.z] as const }, road = land.way('r153').pts.map((p): [number, number] => { const o = w(1, 0, 0), a = w(0, 0, 1); return [p.x * o.x + p.z * o.z, p.x * a.x + p.z * a.z] }).filter(([, z]) => z > -2.5 && z < 0.75).reverse(); if (road[0][1] > road.at(-1)![1]) road.reverse()
    const WIDE = 11.5, size = WIDE / LINE.wide, X0 = -1.62, Z0 = 1.6, put = (x: number, y: number): [number, number] => [X0 + x * size, Z0 - y * size * 1.24], first = LINE.path.getPointAt(0), start = put(first.x, first.y)
    const lead = new T.CatmullRomCurve3([[shop[0] + 0.46, shop[1] - 0.12], [shop[0] + 0.46, shop[1] + 0.12], [shop[0] + 0.56, shop[1] + 0.42], [shop[0] + 0.95, shop[1] + 0.62], ...road.filter((_, i) => i % 5 === 0), [-2.86, 1.12], [-2.75, 1.7], [-2.2, 1.98], [start[0] - 0.12, start[1] + 0.05], [start[0], start[1] - 0.12]].map(([x, z]) => V(x, 0, z)), false, 'centripetal')
    const STEP = 0.05, raw: [number, number][] = lead.getSpacedPoints(Math.round(lead.getLength() / STEP)).map((p): [number, number] => [p.x, p.z]), IN = raw.length; { const n = Math.round((LINE.path.getLength() * size * 1.12) / STEP); for (let i = 4; i <= n; i++) { const p = LINE.path.getPointAt(i / n); raw.push(put(p.x, p.y)) } }
    const high = raw.map(([x, z]) => { const [a, b] = flat(x, z); return Math.max(0.03, land.floor(a, b)) + (land.clear(a, b) < 0.03 ? 0.055 : 0.012) }), way = raw.map(([x, z], i) => { let s = 0; for (let k = -5; k <= 5; k++) s += high[Math.min(raw.length - 1, Math.max(0, i + k))]; return V(x, Math.max(high[i], s / 11), z) })
    const far = [0]; for (let i = 1; i < way.length; i++) far.push(far[i - 1] + way[i].distanceTo(way[i - 1])); const all = far.at(-1)!, letters = all - far[IN]
    const at = (d: number, out: T.Vector3) => { const x = Math.min(all, Math.max(0, d)); let lo = 0, hi = far.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (far[m] <= x) lo = m; else hi = m } return out.lerpVectors(way[lo], way[hi], (x - far[lo]) / Math.max(1e-6, far[hi] - far[lo])) }
    // At first she walks like anybody does. Then she is in a hurry.
    const go = (t: number) => { const a = part(t, GO, 3.0), b = pace(t, 2.5, THERE, 0.2); return 0.42 + 0.95 * a + (all - 1.37) * b }, N = Math.round((letters + 0.1) / GAP)

    // ---------- the county makes way: whatever stands on her line goes when she gets there ----------
    const map = way.map((p) => w(p.x, 0, p.z)), near = close(map), when = way.map(() => 0); { let i = 0; for (let t = 0; t < THERE; t += 0.05) { const d = go(t) + 1.6; while (i < way.length && far[i] < d) when[i++] = t } while (i < way.length) when[i++] = THERE - 1 }
    const now = { value: 0 }, blocks = (x: number, z: number, r: number) => { let best = { far: 9, at: 0 }; for (const [k, q] of [[0, 1], [0.2, 0.85], [0.42, 0.7]]) { const o = w(0, 0, -k), n = near(x + o.x, z + o.z); if (n.far < r * q && n.far < best.far) best = n } return best.far < 9 ? Math.max(0.05, when[best.at]) : -1 }
    repaint(stage, 'trolleys', { now }, (x, z, kind) => blocks(x, z, kind === HOUSE ? 0.44 : 0.5), { head: 'uniform float now;' })
    const taken = (x: number, z: number) => near(x, z).far < 0.55; clear(stage, (o) => taken(o.position.x, o.position.z) && Math.hypot(o.position.x - land.spot('ullared').x, o.position.z - land.spot('ullared').z) > 0.1); still(stage, (x, z) => near(x, z).far < 0.52)

    // ---------- the trolleys, the lady, and the man whose job they are ----------
    const cart = mould((m) => { const c = '#f1f5f7', dark = '#b4bec5'; kit.box(m, dark, 0.15, 0.01, 0.22, 0, 0.075, 0.02); for (const s of [-1, 1]) { for (const y of [0.1, 0.165]) kit.box(m, c, 0.01, 0.014, 0.23, s * 0.077, y, 0.02); for (const z of [-0.08, 0.02, 0.12]) kit.box(m, c, 0.01, 0.09, 0.012, s * 0.077, 0.085, z); for (const z of [-0.07, 0.11]) kit.box(m, '#2f3440', 0.018, 0.035, 0.035, s * 0.06, 0, z); kit.box(m, dark, 0.01, 0.06, 0.2, s * 0.062, 0.025, 0.02); kit.box(m, c, 0.012, 0.13, 0.012, s * 0.07, 0.1, -0.1) } for (const z of [-0.09, 0.135]) kit.box(m, c, 0.155, 0.014, 0.01, 0, 0.165, z); kit.box(m, '#e33b2e', 0.18, 0.032, 0.034, 0, 0.22, -0.105) })
    const carts = crowd(g, cart, N, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, emissive: '#6d7a86', emissiveIntensity: 0.4 })); carts.mesh.castShadow = true
    const lady = kit.live(g), her = doll(kit, lady, '#8a4a9a', { skirt: '#5a3468', hair: '#e9e6e0' }), arms = [-1, 1].map((s) => limb(kit, her, '#8a4a9a', s)); kit.ball(her, '#e9e6e0', 0.05, 0, 0.55, -0.04); kit.disk(her, '#e0709a', 0.1, 0.035, 0, 0.505, 0.0); for (const s of [-1, 1]) kit.ring(her, '#3a3040', 0.026, 0.005, s * 0.034, 0.437, 0.092)
    const socks = kit.live(g); for (const s of [-1, 1]) { kit.cut(socks, '#d8342a', [[-0.03, 0.2], [0.03, 0.2], [0.03, 0.07], [0.1, 0.05], [0.1, 0], [-0.03, 0]], 0.03, s * 0.065 - 0.02, -0.19, 0); kit.box(socks, '#fbf8f0', 0.064, 0.03, 0.034, s * 0.065 - 0.02, -0.02, 0) }
    const coin = kit.live(g); { const c = kit.disk(coin, '#f2c230', 0.05, 0.014, 0, -0.007, 0); c.rotation.x = Math.PI / 2 }
    const man = kit.live(g), him = doll(kit, man, '#f5e02a', { trousers: '#2f3a52', hair: '#6d4630', hat: '#c43d35' }), grip = [-1, 1].map((s) => limb(kit, him, '#f5e02a', s)); kit.lathe(him, '#e8edf0', [[0.1, 0], [0.108, 0], [0.104, 0.035], [0.096, 0.035]], 0, 0.2, 0, 10)
    const p = V(), a = V(), b = V(), q = new T.Quaternion(), e = new T.Euler(), H = V(...start), last = at(all, V()), tilt = (d: number) => { at(d + 0.09, a); at(d - 0.09, b); a.sub(b); return e.set(-Math.atan2(a.y, Math.hypot(a.x, a.z)), Math.atan2(a.x, a.z), 0, 'YXZ') }
    const hike = (t: number) => at(go(t), V()), mid = X0 + WIDE / 2, wide = to(mid - 0.4, 0.3, 0.75)
    const RAG = '67:.5 71:.5 74:1 71:.5 74:1 71:.5 72:.5 76:.5 79:1 76:.5 74:1.5 69:.5 72:.5 76:1 72:.5 74:.5 71:.5 67:1 71:.5 69:.5 66:.5 62:.5 66:.5 69:1 67:.5 71:.5 74:1 79:1 78:.5 76:.5 74:.5 71:.5 67:1.5'
    return {
      seconds: END,
      cues: [
        [0.15, () => { sound.note(84, { voice: 'bell', dur: 0.8, vol: 0.1 }); sound.note(79, { voice: 'bell', dur: 0.8, vol: 0.1, delay: 0.18 }) }], ...beat(GO + 0.1, 0.24, 9, (i) => sound.note(67 + (i % 2) * 3, { voice: 'wood', dur: 0.05, vol: 0.1 })), ...beat(1.0, 0.32, 5, () => { sound.note(92, { voice: 'glass', dur: 0.05, vol: 0.09 }); sound.hiss({ from: 3200, to: 2200, dur: 0.08, vol: 0.07 }) }),
        [2.7, () => sound.tune(RAG, { bpm: 218, voice: 'wood', vol: 0.13 })], ...beat(2.7, 0.55, 16, (i) => { sound.note([43, 50, 43, 50, 48, 55, 43, 50, 45, 52, 50, 57, 43, 50, 43, 43][i], { voice: 'brass', dur: 0.18, vol: 0.045 }) }), ...beat(2.7, 0.09, 96, (i) => { sound.note(93 + ((i * 5) % 7), { voice: 'glass', dur: 0.03, vol: 0.022 }); if (i % 4 === 0) sound.hiss({ from: 2800, to: 1900, dur: 0.07, vol: 0.03 }) }),
        [THERE, () => { for (let i = 0; i < 12; i++) sound.note(90 - i, { delay: i * 0.045, voice: 'glass', dur: 0.05, vol: 0.05 }) }], [SOCKS + 0.15, () => sound.tune('74:.5 79:.5 83:1.5', { bpm: 230, voice: 'glass', vol: 0.12 })], [COIN, () => { sound.note(48, { voice: 'wood', dur: 0.08, vol: 0.22 }); sound.note(100, { voice: 'bell', dur: 0.5, vol: 0.1, delay: 0.05 }) }],
        [FALL, () => { sound.glide(500, 150, { dur: 0.35, vol: 0.06, type: 'triangle' }); sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.28, delay: 0.33 }) }], [FALL + 0.35, () => sparks.burst(w(H.x - 0.25, way[IN].y + 0.05, H.z + 0.1), { n: 14, colors: ['#e6dca2', '#b8cc74'], up: 0.9, speed: 0.6, size: 0.03 })], [FALL + 1.25, () => sound.glide(480, 280, { dur: 0.6, vol: 0.05, type: 'triangle' })],
        [END - 2.0, () => { sound.tune('67:.5 71:.5 74:.5 79:2', { bpm: 230, voice: 'brass', vol: 0.06 }); for (const n of [43, 55, 59, 62]) sound.note(n, { voice: 'organ', dur: 1.7, vol: 0.035 }) }],
      ],
      shots: [
        { at: 0, turn: 8, pitch: 26, near: 0.105, target: to(shop[0] + 0.5, 0.68, shop[1] + 0.2) }, { at: 2.1, turn: 8, pitch: 28, near: 0.115, target: to(shop[0] + 0.7, 0.66, shop[1] + 0.35) },
        ...follow((t) => { const v = hike(t); return w(v.x, v.y, v.z) }, 2.9, 5.1, (t) => { const k = ramp(t, 2.9, 5.1); return { turn: 8 * (1 - k), pitch: lerp(32, 46, k), near: lerp(0.17, 0.33, k) } }),
        { at: 7.6, turn: 0, pitch: 50, near: 0.44, target: to(mid - 1.8, 0.3, 0.7) }, { at: 10.2, turn: 0, pitch: 54, near: 0.45, target: wide }, { at: THERE + 0.1, turn: 0, pitch: 46, near: 0.34, target: to(last.x - 1.4, last.y, last.z + 0.9) },
        { at: SOCKS + 0.1, turn: -6, pitch: 30, near: 0.082, target: to(last.x, last.y + 0.33, last.z - 0.05) }, { at: COIN + 0.45, turn: -6, pitch: 30, near: 0.082, target: to(last.x, last.y + 0.33, last.z - 0.05) }, { at: FALL - 0.35, turn: 6, pitch: 32, near: 0.105, target: to(H.x + 0.1, way[IN].y + 0.05, H.z + 0.3) }, { at: FALL + 1.5, turn: 6, pitch: 32, near: 0.105, target: to(H.x + 0.1, way[IN].y + 0.05, H.z + 0.3) },
        { at: END - 1.2, turn: 0, pitch: 54, near: 0.43, target: wide }, { at: END, turn: 0, pitch: 54, near: 0.43, target: wide },
      ],
      light: (t) => ({ night: 0, sky: ['#6fb1e0', '#ffe6bd'], sun: '#ffdc9f', much: 0.7 * hold(t, 0, 0.8, END - 0.6, END) }),
      play(t) {
        now.value = t; const d = go(t), moves = t > GO && t < THERE
        for (let k = 0; k < N; k++) { const s = d - 0.3 - k * GAP; at(s, p); if (moves) p.y += 0.01 * Math.abs(Math.sin(t * 40 + k)); tilt(s); e.x *= -1; e.y += Math.PI; carts.put(k, p, q.setFromEuler(e), s > 0.02 ? SIZE : 0) } carts.send()
        // She pulls, and looks straight ahead.
        at(d, p); tilt(d); const step = 14 + 6 * ramp(t, 3, 4); lady.scale.setScalar(0.72); lady.position.copy(p); lady.position.y += moves ? 0.04 * Math.abs(Math.sin(t * step)) : 0; lady.visible = d > 0.05; const face = e.y; her.rotation.set(moves ? 0.2 : 0, 0, 0); arms.forEach((l, s) => l.rotation.set(moves ? 1.0 : 0.1, 0, (s ? -1 : 1) * 0.15))
        const turned = ramp(t, SOCKS - 0.5, SOCKS - 0.2), proud = hold(t, SOCKS, SOCKS + 0.25, COIN - 0.35, COIN - 0.1), hand = hold(t, COIN - 0.1, COIN + 0.1, END, END + 1); lady.rotation.y = lerp(face, 0.15, turned); arms[1].rotation.x = lerp(arms[1].rotation.x, -2.75, proud); arms[0].rotation.x = lerp(arms[0].rotation.x, -1.5, hand); lady.position.y += 0.05 * Math.abs(Math.sin((t - SOCKS) * 9)) * hold(t, SOCKS + 0.1, SOCKS + 0.2, SOCKS + 0.9, SOCKS + 1)
        // One pair, in the first trolley, and then in the air.
        at(d - 0.3, a); const out = part(t, SOCKS - 0.05, SOCKS + 0.2), held = b.copy(lady.position).add(V(0.12, lerp(0.22, 0.5, Math.max(proud, t < SOCKS + 0.2 ? 1 : 0)), 0.07)); socks.visible = d > 0.35; socks.position.copy(a).setY(a.y + 0.33).lerp(held, out); socks.scale.setScalar(lerp(0.75, 0.95, out)); socks.rotation.set(0, lerp(face - 1.2, 0.1, out), 0.1 * Math.sin(t * 9) * out)
        const c = part(t, COIN, COIN + 0.45); coin.visible = c > 0; coin.position.copy(a).setY(a.y + 0.3).lerp(b.copy(lady.position).add(V(-0.1, 0.27, 0.13)), c); coin.position.y += 0.3 * hop(c, 0, 1); coin.rotation.y = c < 1 ? t * 16 : 0.2; coin.scale.setScalar(Math.max(0.01, pop(Math.min(1, c * 3))))
        // He held on to the last one. All the way.
        const s = d - 0.3 - (N - 1) * GAP - 0.2; man.visible = s > 0.05; man.scale.setScalar(0.72); at(s, p); tilt(s); const land2 = part(t, FALL, FALL + 0.35), up = ramp(t, FALL + 0.7, FALL + 0.95), wave = 0.5 * Math.sin(t * 13)
        man.position.set(p.x - 0.12 * land2 * (1 - up), p.y + lerp(moves ? 0.14 + 0.03 * Math.sin(t * 17) : 0.14, 0.02, land2 ** 2), p.z + 0.1 * land2); man.rotation.set(lerp(lerp(1.25, 1.5, land2), 0, up), lerp(lerp(e.y, e.y, land2), 0.9, up), moves ? 0.15 * wave : 0, 'YXZ'); grip.forEach((l, i) => { const shock = ramp(t, FALL + 1.2, FALL + 1.4); l.rotation.set(lerp(lerp(-2.9, -0.2, up), -2.6, shock), 0, (i ? 1 : -1) * lerp(0.12, -0.5, shock)) }); him.rotation.y = up * 0.5 * Math.sin((t - FALL) * 5) * (1 - ramp(t, FALL + 1.1, FALL + 1.3))
      },
    }
  },
})

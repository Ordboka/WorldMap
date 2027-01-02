// The mine from the side: a wall of rock where the hill has been cut open, with everything in it that nobody sees from the lawn.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll } from '../../shared'
import { CUT, M, WHEEL } from './land'
import { DARK, LOG, SILVER } from './models'

/** How far the front of the rock is from its back wall, and where the middle of the rooms is. */
const BACK = CUT.z - CUT.deep + 0.07, MID = CUT.z - 0.42
/** The three shafts, east of the middle of the wall. */
export const SHAFT = { queen: -1.8, peerless: 1.0, knekt: 3.6 }
type Room = [x0: number, x1: number, y0: number, y1: number, arch?: number]
export const ROOMS = {
  queen: [SHAFT.queen - 0.27, SHAFT.queen + 0.27, 1.5, M] as Room, hall: [-4.4, SHAFT.queen + 0.32, 0.74, 1.66, 0.24] as Room, walk: [-4.5, SHAFT.queen - 0.2, 2.04, 2.5, 0.1] as Room,
  peerless: [SHAFT.peerless - 0.3, SHAFT.peerless + 0.3, 1.4, M] as Room, stable: [-0.95, SHAFT.peerless + 0.36, 0.86, 1.6, 0.16] as Room,
  suite: [1.86, 3.02, 0.98, 1.5, 0.04] as Room, bats: [1.62, SHAFT.knekt - 0.2, 1.96, 2.44, 0.16] as Room, knekt: [SHAFT.knekt - 0.25, SHAFT.knekt + 0.25, 0.2, M] as Room, sump: [SHAFT.knekt + 0.2, 4.62, 0.72, 1.24, 0.06] as Room, lake: [-4.55, 4.5, 0.12, 0.56, 0.07] as Room,
}
const open = (x: number, y: number) => Object.values(ROOMS).some(([a, b, c, d]) => x > a && x < b && y > c && y < d)
export function cut({ kit, root, every, night }: Pick<World3D, 'kit' | 'root' | 'every' | 'night'>) {
  const g = kit.group(root, CUT.x, 0, 0), all = Object.values(ROOMS), z = (BACK + CUT.z) / 2, deep = CUT.z - BACK
  // Rock between the rooms, in blocks as it broke. All lines of all rooms are joints, so that nothing sticks out.
  const lines = (v: number[], gap: number) => { const s = [...new Set(v.map((q) => +q.toFixed(3)))].sort((a, b) => a - b), out = [s[0]]; for (const q of s.slice(1)) { const from = out[out.length - 1], n = Math.max(1, Math.round((q - from) / gap)); for (let i = 1; i <= n; i++) out.push(from + ((q - from) * i) / n) } return out }
  const xs = lines([-CUT.half - 0.05, CUT.half + 0.05, ...all.flatMap(([a, b]) => [a, b])], 0.34), ys = lines([0, M, ...all.flatMap(([, , c, d]) => [c, d])], 0.24), ROCK = [['#b3aca1', '#a8a197', '#bdb6aa'], ['#a39b93', '#968f88', '#aba39a'], ['#8d8783', '#847e7b', '#97908a']]
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) { const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; if (open(x, y)) continue; const k = 0.045 * dice(i, j + 9), band = y > 1.95 ? 0 : y > 0.95 ? 1 : 2; kit.box(g, ROCK[band][Math.floor(dice(i * 3, j) * 3)], xs[i + 1] - xs[i] + 0.002, ys[j + 1] - ys[j] + 0.002, deep - k, x, ys[j], BACK + (deep - k) / 2) }
  kit.box(g, kit.lit('#4b4048'), CUT.half * 2 + 0.1, M, 0.05, 0, 0, BACK - 0.02)
  // Turf over the rock, but not over the holes.
  const edge = [-CUT.half - 0.05, ...[ROOMS.queen, ROOMS.peerless, ROOMS.knekt].flatMap(([a, b]) => [a, b]), CUT.half + 0.05]; for (let i = 0; i < edge.length; i += 2) { const w = edge[i + 1] - edge[i], x = (edge[i] + edge[i + 1]) / 2; kit.box(g, '#7d6248', w, 0.07, deep + 0.03, x, M - 0.08, z + 0.02); kit.box(g, '#a3ae5c', w, 0.022, deep + 0.1, x, M - 0.012, z + 0.02); for (let k = 0; k < w / 0.24; k++) kit.box(g, k % 2 ? '#a3ae5c' : '#99a656', 0.12, 0.05 + 0.05 * dice(k, i), 0.02, edge[i] + 0.12 + k * 0.24, M - 0.05 - 0.05 * dice(k, i), CUT.z + 0.062) }
  // Round corners up under the roofs.
  for (const [a, b, , d, r = 0] of all) if (r) for (const [x, s] of [[a, 1], [b, -1]]) if (!open(x - s * 0.05, d - 0.05)) kit.cut(g, '#847e7b', [[0, 0], [s * r * 1.3, 0], [s * r * 0.4, -r * 0.4], [0, -r]], deep - 0.08, x, d, z - 0.02)
  // What it was all about.
  for (let i = 0; i < 46; i++) { const x = -4.6 + 9.2 * dice(i, 4), y = 0.62 + 2.1 * dice(i, 6), l = 0.05 + 0.09 * dice(i, 5); if ([-1, 0, 1].some((s) => open(x + s * l, y + 0.05) || open(x + s * l, y - 0.05))) continue; for (let k = 0; k < 3; k++) kit.box(g, k % 2 ? kit.lit('#f6fbff') : SILVER, l * 0.5, 0.011, 0.02, x + (k - 1) * l * 0.5, y + 0.02 * (k % 2), CUT.z - 0.004).rotation.z = 0.5 * (dice(i, k) - 0.5) }
  const glow = (x: number, y: number, size = 0.7, zz = MID + 0.1) => { kit.rod(g, DARK, [x, y + 0.03, zz], [x, y + 0.09, zz], 0.005); kit.ball(g, kit.lit('#ffd77e'), 0.024, x, y, zz); kit.halo(g, '#ffb04a', size, x, y, zz + 0.05, { strength: 0.5, always: true }) }
  const props = (x: number, [, , a, b]: Room) => { for (const q of [BACK + 0.2, CUT.z - 0.12]) kit.rod(g, LOG, [x, a, q], [x, b - 0.03, q], 0.022); kit.rod(g, LOG, [x, b - 0.03, BACK + 0.1], [x, b - 0.03, CUT.z - 0.06], 0.022) }

  // ---------- the galleries of today: visitors with helmets, and a guide who has counted them ----------
  for (const x of [-4.1, -3.2, -2.4]) props(x, ROOMS.walk); glow(-3.65, 2.38); glow(-2.75, 2.38); kit.box(g, '#6d6058', 2.5, 0.012, deep - 0.1, -3.25, ROOMS.walk[2], z)
  const party = Array.from({ length: 5 }, (_, i) => { const d = doll(kit, g, ['#e0603a', '#3f7fb8', '#f0c040', '#5a9a6c', '#b0608a'][i], { hat: '' }); kit.ball(d, i ? '#f4f1e8' : '#ffcf3a', 0.1, 0, 0.47, -0.004, 0.075); kit.ball(d, kit.lit('#fff6c8'), 0.02, 0, 0.485, 0.095); d.scale.setScalar(0.4); return d }), lamp = kit.live(g); kit.halo(lamp, '#ffe9a8', 0.5, 0, 0, 0, { strength: 0.4, always: true })
  // ---------- the only bedroom, with a telephone to the rest of the world ----------
  { const [a, b, y] = ROOMS.suite, m = (a + b) / 2; kit.box(g, '#7a3f4a', b - a, 0.014, deep - 0.12, m, y, z); kit.box(g, '#c9b18a', b - a, b - a > 0 ? 0.48 : 0, 0.02, m, y, BACK + 0.12); kit.box(g, '#5d4a42', 0.42, 0.07, 0.34, m - 0.16, y + 0.01, MID - 0.02); kit.box(g, '#f8f4ea', 0.4, 0.05, 0.32, m - 0.16, y + 0.08, MID - 0.02); kit.box(g, '#5d7f9f', 0.412, 0.02, 0.21, m - 0.16, y + 0.12, MID + 0.045); for (const s of [-1, 1]) kit.box(g, '#ffffff', 0.13, 0.035, 0.08, m - 0.16 + s * 0.09, y + 0.125, MID - 0.12); kit.box(g, SILVER, 0.44, 0.24, 0.02, m - 0.16, y + 0.01, MID - 0.2); for (const s of [-1, 1]) { kit.rod(g, SILVER, [m - 0.16 + s * 0.28, y, MID - 0.12], [m - 0.16 + s * 0.28, y + 0.17, MID - 0.12], 0.012); kit.ball(g, kit.lit('#ffe2a0'), 0.022, m - 0.16 + s * 0.28, y + 0.19, MID - 0.12) } kit.halo(g, '#ffc97a', 1, m - 0.1, y + 0.24, MID + 0.1, { strength: 0.5, always: true }); kit.box(g, '#e8e2d4', 0.07, 0.1, 0.02, b - 0.2, y + 0.2, BACK + 0.14); kit.box(g, '#d8402f', 0.05, 0.02, 0.03, b - 0.2, y + 0.27, BACK + 0.15) }
  // ---------- the tenants in winter ----------
  for (const x of [1.95, 2.9]) props(x, ROOMS.bats); glow(2.42, 2.26, 0.6)
  const bat = () => { const b = kit.live(g), w = [-1, 1].map((s) => { const q = kit.live(b, s * 0.012, 0, 0); kit.cut(q, '#5a4a52', [[0, 0.012], [s * 0.05, 0.03], [s * 0.085, 0], [s * 0.05, -0.008], [s * 0.028, -0.02], [0, -0.014]], 0.006); return q }); kit.ball(b, '#6b5860', 0.016, 0, 0, 0, 0.024); for (const s of [-1, 1]) kit.cone(b, '#6b5860', 0.006, 0.016, s * 0.008, 0.02, 0, 4); return { b, w } }, bats = Array.from({ length: 7 }, bat)
  for (let i = 0; i < 9; i++) kit.ball(g, '#6b5860', 0.014, 1.85 + i * 0.16, 2.4, MID + 0.12 * Math.sin(i * 3), 0.03)
  // ---------- the lower half, which belongs to the water ----------
  const pool = kit.water('#1f5f86', '#5fb4cf'); { const [a, b, y] = ROOMS.lake; kit.box(g, '#24485c', b - a, 0.36, 0.03, (a + b) / 2, y, BACK + 0.1); kit.box(g, '#4d5f66', b - a, 0.03, deep - 0.1, (a + b) / 2, y - 0.01, z) } void pool
  const diver = kit.live(g); kit.ball(diver, '#2b3038', 0.1, 0, 0, 0, 0.036, 0.038); kit.ball(diver, '#2b3038', 0.036, 0.12, 0.012, 0); kit.ball(diver, '#9fe0ef', 0.022, 0.145, 0.014, 0, 0.018, 0.026); for (const s of [-1, 1]) kit.disk(diver, '#f0b83a', 0.02, 0.12, -0.05, 0.03, s * 0.02, 0.02, 8).rotation.z = -Math.PI / 2; kit.box(diver, kit.lit('#fff6c8'), 0.03, 0.02, 0.02, 0.17, -0.01, 0.03); const beam = kit.cone(diver, new T.MeshBasicMaterial({ color: '#fff3b8', transparent: true, opacity: 0.22, depthWrite: false }), 0.09, 0.5, 0.66, -0.03, 0.03, 12); beam.rotation.z = Math.PI / 2
  const fins = [-1, 1].map((s) => { const f = kit.live(diver, -0.09, 0, s * 0.022); kit.box(f, '#2b3038', 0.1, 0.018, 0.02, -0.05, -0.009, 0); kit.box(f, '#f0b83a', 0.06, 0.01, 0.034, -0.12, -0.005, 0); return f }), air = Array.from({ length: 6 }, () => { const q = kit.live(g); kit.ball(q, '#dff4fa', 0.014); return q })
  // Beer bottles, hoofprints, and a horseshoe. No seal.
  for (const [x, a] of [[-1.7, 1.4], [-1.58, 0.1], [2.1, 1.5]]) { const b = kit.group(g, x, ROOMS.lake[2] + 0.03, CUT.z - 0.2); b.rotation.z = a; kit.disk(b, '#4f7a3a', 0.018, 0.05, 0, 0, 0, 0.018, 8); kit.disk(b, '#4f7a3a', 0.008, 0.03, 0, 0.05, 0, 0.008, 6) } for (let i = 0; i < 6; i++) kit.disk(g, '#33424a', 0.02, 0.004, 0.1 + i * 0.13, ROOMS.lake[2] + 0.02, CUT.z - 0.2 - 0.07 * (i % 2), 0.02, 8)
  kit.box(g, new T.MeshStandardMaterial({ color: '#3f9cc0', transparent: true, opacity: 0.34, roughness: 0.15, depthWrite: false }), ROOMS.lake[1] - ROOMS.lake[0], 0.36, deep - 0.12, 0, ROOMS.lake[2], z + 0.02)

  // Heaps of waste rock out on the floor, and what grows on them.
  for (const [x, zz, r] of [[-3.6, 7.9, 0.5], [-2.5, 7.75, 0.3], [2.4, 7.85, 0.45], [3.9, 7.8, 0.36], [0.4, 7.65, 0.22]]) for (let i = 0; i < 24; i++) { const a = i * 2.4, d = r * Math.sqrt(i / 24), o = kit.mesh(g, new T.IcosahedronGeometry(0.07 + 0.06 * dice(i, x), 0), ['#c9c3b8', '#a9a39a', '#dcd6ca', '#8f8982'][i % 4], x + Math.cos(a) * d, 0.12 + (r - d) * 0.5, zz + Math.sin(a) * d * 0.8); o.rotation.set(i, i * 1.7, 0) }

  every((t) => {
    // The guide walks ahead and the party follows, there and back.
    const lead = -2.35 - 1.7 * (0.5 - 0.5 * Math.cos(t * 0.16)), way = Math.sin(t * 0.16) > 0 ? -1 : 1; party.forEach((d, i) => { const x = lead + (i ? 0.13 + i * 0.17 : 0) * 1 - 0.35, go = Math.min(1, Math.abs(Math.sin(t * 0.16)) * 3); d.position.set(Math.min(-2.2, x), ROOMS.walk[2] + 0.012 + 0.01 * go * Math.abs(Math.sin(t * 7 + i)), MID + 0.16 - 0.12 * (i % 2)); d.rotation.y = lerp(i ? -0.9 : 0.9, (way * Math.PI) / 2, ramp(go, 0.4, 0.9)) }); lamp.position.set(lead - 0.35, ROOMS.walk[2] + 0.2, MID + 0.3)
    bats.forEach(({ b, w }, i) => { const a = t * (0.7 + 0.12 * i) + i * 1.7, r = 0.5 + 0.12 * Math.sin(t * 0.3 + i); b.position.set(2.45 + Math.cos(a) * r, 2.2 + 0.1 * Math.sin(a * 2.3 + i), MID + 0.05 + 0.18 * Math.sin(a)); b.rotation.y = 0.5 * Math.sin(a); w.forEach((q, k) => (q.rotation.y = (k ? -1 : 1) * 0.8 * Math.sin(t * 17 + i))) })
    const k = (t * 0.035) % 1, out = k < 0.5, x = out ? lerp(-3.6, 2.9, ramp(k, 0, 0.47)) : lerp(2.9, -3.6, ramp(k, 0.5, 0.97)); diver.position.set(x, 0.33 + 0.03 * Math.sin(t * 0.8), MID + 0.12); diver.rotation.set(0, lerp(0, Math.PI, out ? ramp(k, 0.46, 0.5) : 1 - ramp(k, 0.96, 1)), -0.1); fins.forEach((f, i) => (f.rotation.z = 0.35 * Math.sin(t * 4 + i * Math.PI)))
    air.forEach((q, i) => { const u = (t * 0.5 + i / 6) % 1; q.position.set(x + 0.03 * Math.sin(u * 9 + i), 0.34 + 0.13 * u, MID + 0.14); q.scale.setScalar(0.5 + u * 0.8) })
  }); void night; void TAU; void WHEEL
  return g
}
export type Hill = Kit

// What the big things on the map do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, face, limb, show } from '../shared'
import { ground } from './ground'

export type Cue = [number, () => void]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)

export function sights({ kit, root, sound, sparks, act }: Stage) {
  const { spot } = ground()

  // ---------- Ales stenar: fifty-nine stones that go for a sail ----------
  {
    const s = spot('ales'), g = kit.live(root, s.x, s.y, s.z), A = 0.86, B = 0.27, HEAD = -0.62, X = -0.05, Z = -0.12
    kit.disk(g, '#8fb551', 1.12, 0.04, 0, -0.02, 0, 1.1, 36)
    const ship = kit.live(g, X, 0.02, Z), N = 59, inner = kit.group(ship)
    for (let i = 0; i < N; i++) { // two stems, and 57 along the sides
      const end = i < 2, side = i % 2 ? 1 : -1, u = end ? side : -0.94 + (1.88 * (Math.floor((i - 2) / 2) + 0.25 + (i % 2) * 0.5)) / 28.5, x = end ? side * A : u * A, z = end ? 0 : side * B * (1 - Math.abs(u) ** 2.4) ** 0.8, h = end ? 0.27 : 0.12 + 0.045 * Math.abs(u) + 0.03 * dice(i, 2)
      const m = kit.disk(inner, ['#a3a09a', '#8f8d8a', '#b2ada3', '#99928a'][i % 4], 0.034 + (end ? 0.014 : 0), h, x, -0.03, z, 0.022, 5); m.rotation.set(0.12 * (dice(i, 5) - 0.5), dice(i, 6) * 6, 0.12 * (dice(i, 7) - 0.5))
    }
    const ghost = kit.live(ship), wood = kit.glass('#cfe9f5', 0.62), hull: number[] = [], M = 20
    // The planks that nobody has ever seen, between the stones.
    for (let i = 0; i < M; i++) for (const q of [-1, 1]) { const at = (k: number, low: number) => { const u = -1 + (2 * k) / M, f = Math.max(0, 1 - Math.abs(u) ** 2.4) ** 0.8; return [u * A * (low ? 0.86 : 1.02), low ? -0.13 : 0.06 + 0.13 * u ** 4, q * B * f * (low ? 0.45 : 1.06)] }, [a, b, c, d] = [at(i, 0), at(i + 1, 0), at(i, 1), at(i + 1, 1)]; hull.push(...a, ...b, ...c, ...b, ...d, ...c) }
    wood.side = T.DoubleSide; const skin = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(hull, 3)); skin.computeVertexNormals(); kit.mesh(ghost, skin, wood)
    const rig = kit.live(ghost); kit.rod(rig, '#d9c7a5', [0, -0.05, 0], [0, 0.95, 0], 0.02); const yard = kit.live(rig, 0, 0.9, 0); kit.rod(yard, '#d9c7a5', [0, 0, -0.36], [0, 0, 0.36], 0.014)
    const red: number[] = [], pale: number[] = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const at = (a: number, b: number) => [0.02 + 0.13 * Math.sin((b / 6) * Math.PI) * (1 - ((a - 3) / 3) ** 2 * 0.5), (-b / 6) * 0.62, ((a - 3) / 3) * 0.35], [a, b, c, d] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)]; (i % 2 ? red : pale).push(...a, ...b, ...c, ...b, ...d, ...c) }
    for (const [pts, c] of [[red, '#c8493a'], [pale, '#fbf5e6']] as const) { const q = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pts, 3)); q.computeVertexNormals(); const m = new T.MeshStandardMaterial({ color: c, side: T.DoubleSide, roughness: 0.9 }); kit.mesh(yard, q, m) }
    const oars = [-1, 1].map((q) => { const o = kit.live(ghost, 0, 0.05, q * B * 0.9); for (let i = 0; i < 6; i++) kit.rod(o, '#d9c7a5', [-0.5 + i * 0.19, 0.05, -q * 0.08], [-0.5 + i * 0.19, -0.14, q * 0.3], 0.01); return { o, q } })
    const crew = Array.from({ length: 6 }, (_, i) => { const d = doll(kit, ghost, ['#7a5a3c', '#54708a', '#8f4a3a'][i % 3], { hair: ['#c9a25a', '#8a5a34', '#e2c069'][i % 3], trousers: '#4a4650' }); d.scale.setScalar(0.42); d.position.set(-0.45 + Math.floor(i / 2) * 0.36, -0.1, i % 2 ? 0.1 : -0.1); d.rotation.y = -Math.PI / 2; return d })
    const boss = doll(kit, ghost, '#3f6f58', { hair: '#d9a441', hat: '#9aa3ab' }), arms = [-1, 1].map((k) => limb(kit, boss, '#3f6f58', k)); boss.scale.setScalar(0.52); boss.position.set(0.62, -0.06, 0)
    // Cows keep the grass short. They have seen it all before.
    const cows = [[-0.72, 0.62, 0.5], [0.72, -0.62, 2.6], [-0.95, 0.12, 1.4]].map(([x, z, a], i) => { const c = kit.live(g, x, 0.02, z), coat = i === 1 ? '#8a4b32' : '#f4f0e8'; c.rotation.y = a; kit.ball(c, coat, 0.11, 0, 0.13, 0, 0.06, 0.06); if (i !== 1) kit.ball(c, '#2b2830', 0.05, -0.02, 0.15, 0.025, 0.045, 0.04); for (const u of [-0.07, 0.07]) for (const v of [-0.03, 0.03]) kit.rod(c, coat, [u, 0.11, v], [u, 0, v], 0.013); const head = kit.live(c, 0.1, 0.15, 0); kit.ball(head, i === 1 ? '#8a4b32' : '#2b2830', 0.045, 0.045, 0, 0, 0.034, 0.03); kit.ball(head, '#e6b8a8', 0.02, 0.085, -0.008, 0, 0.018, 0.022); return head })
    const R = 0.98
    act('ales', g, {
      seconds: 13.5,
      cues: [[0.9, () => { sound.note(31, { voice: 'organ', dur: 2.2, vol: 0.2 }); sound.hiss({ from: 200, to: 700, dur: 1.6, vol: 0.12 }) }], [2.5, () => sound.hiss({ from: 500, to: 1400, dur: 0.5, vol: 0.16 })], ...[3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 10].map((q, i): Cue => [q, () => { sound.note([45, 52, 50, 48, 45, 52, 45][i], { voice: 'brass', dur: 0.9, vol: 0.08 }); sound.hiss({ from: 900, to: 350, dur: 0.6, vol: 0.09 }) }]), [11.5, () => { sound.note(26, { voice: 'wood', dur: 0.8, vol: 0.3 }); sound.hiss({ from: 500, to: 90, dur: 0.6, vol: 0.2 }); sparks.burst(V(s.x + X, s.y + 0.05, s.z + Z), { n: 34, colors: ['#b7a888', '#8fb551', '#d8ceb4'], up: 0.6, speed: 1.1 }) }]],
      play(t) {
        // The stones lift, a ship grows around them, they go once round over the sea, find nothing better, and come home.
        const up = hold(t, 0.8, 2.2, 10.6, 11.5), k = ramp(t, 2.8, 10.6), a = k * TAU, dx = Math.cos(HEAD), dz = -Math.sin(HEAD) // where the stem points
        const rx = -dz, rz = dx // to starboard, over the sea
        ship.position.set(X + rx * R * (1 - Math.cos(a)) + dx * R * Math.sin(a), 0.02 + 0.3 * up + 0.03 * Math.sin(t * 2.6) * up, Z + rz * R * (1 - Math.cos(a)) + dz * R * Math.sin(a)); ship.rotation.set(0.07 * Math.sin(t * 2.1) * up, HEAD - a, 0.05 * Math.sin(t * 2.6 + 1) * up, 'YXZ')
        inner.position.y = 0; ghost.visible = t > 1.2 && t < 11.45; const g1 = hold(t, 1.3, 2.3, 10.7, 11.4); ghost.scale.set(1, Math.max(0.01, g1), 1); yard.scale.y = Math.max(0.05, hold(t, 2.4, 3.1, 10, 10.6))
        oars.forEach(({ o, q }) => { o.rotation.set(q * 0.22 * Math.cos(t * 4.2), 0.4 * Math.sin(t * 4.2) * q, 0) }); crew.forEach((d, i) => { d.rotation.x = 0.25 * Math.sin(t * 4.2) * (i % 2 ? 1 : 1) })
        boss.rotation.y = Math.PI / 2 + 0.9 * Math.sin((t - 3) * 1.5) * hold(t, 3, 3.4, 8, 8.6) ; arms[1].rotation.x = -2.2 * hold(t, 3.2, 3.6, 7.6, 8.2); arms.forEach((m, i) => { m.rotation.z = (i ? 1 : -1) * (0.15 + 1.2 * hold(t, 8.4, 8.8, 9.6, 10)) })
        cows.forEach((h, i) => { h.rotation.z = -0.9 + 1.2 * hold(t, 1.1 + i * 0.2, 1.4 + i * 0.2, 11.6 + i * 0.3, 12.3 + i * 0.3) })
      },
      idle(t) { cows.forEach((h, i) => { h.rotation.z = -0.9 + 0.12 * Math.sin(t * 2 + i * 2) }) }, focus: 0.135, look: [-0.1, 0.25, 0.3], walk: [[0, 0, 36]], photo: 5.4,
    })
  }

  // ---------- Uraniborg: a night with Tycho ----------
  {
    const s = spot('ven'), g = kit.live(root, s.x, s.y, s.z), earth = kit.group(g, 0, 0, -0.32)
    kit.disk(g, '#8fb957', 0.93, 0.04, 0, -0.02, 0, 0.9, 30)
    // What is left: an earth wall with its corners to the four winds, a garden that has been planted again, and Tycho in stone.
    for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4 + TAU / 8, m = kit.box(earth, '#6f9c42', 0.76, 0.1, 0.13, Math.cos(a) * 0.38, -0.01, -Math.sin(a) * 0.38); m.rotation.y = a + Math.PI / 2; kit.disk(earth, '#6f9c42', 0.13, 0.1, Math.cos(a) * 0.4, -0.01, -Math.sin(a) * 0.4, 0.11, 12) }
    for (let i = 0; i < 9; i++) { const u = (i % 3) - 1, v = Math.floor(i / 3) - 1; if (!u && !v) continue; const q = kit.group(earth, (u + v) * 0.125, 0.02, (v - u) * 0.125); q.rotation.y = Math.PI / 4; kit.box(q, '#d9c9a0', 0.16, 0.012, 0.16); kit.box(q, ['#6f9f45', '#8db95a'][i % 2], 0.12, 0.03, 0.12); kit.ball(q, ['#d9577a', '#f2c230', '#8a6fc0'][i % 3], 0.022, 0, 0.04, 0) }
    const castle = kit.live(earth, 0, 0.02, 0), brick = '#b0573f', sand = '#e4d3ac', copper = '#6fa596'
    kit.box(castle, brick, 0.38, 0.4, 0.34); for (const h of [0.02, 0.2, 0.38]) kit.box(castle, sand, 0.4, 0.022, 0.36, 0, h, 0)
    for (const x of [-0.12, 0, 0.12]) for (const h of [0.08, 0.25]) { kit.box(castle, sand, 0.062, 0.1, 0.012, x, h, 0.172); kit.box(castle, kit.lit('#ffd98a'), 0.042, 0.08, 0.02, x, h + 0.01, 0.172) }
    for (const k of [-1, 1]) { kit.disk(castle, brick, 0.13, 0.3, k * 0.27, 0, 0, 0.13, 16); kit.disk(castle, sand, 0.137, 0.02, k * 0.27, 0.29, 0, 0.137, 16); kit.cone(castle, copper, 0.14, 0.2, k * 0.27, 0.31, 0, 16); const f = kit.cut(castle, sand, [[-0.1, 0], [0.1, 0], [0.06, 0.05], [0.06, 0.09], [0, 0.15], [-0.06, 0.09], [-0.06, 0.05]], 0.03, 0, 0.4, k * 0.155); f.name = 'gable' }
    kit.disk(castle, copper, 0.15, 0.05, 0, 0.4, 0, 0.12, 8); kit.disk(castle, sand, 0.09, 0.12, 0, 0.45, 0, 0.09, 8); kit.lathe(castle, copper, [[0.11, 0], [0.125, 0.04], [0.07, 0.1], [0.02, 0.13], [0, 0.14]], 0, 0.57, 0, 14); kit.rod(castle, '#e2b04a', [0, 0.7, 0], [0, 0.86, 0], 0.008); kit.ball(castle, '#e2b04a', 0.02, 0, 0.8, 0)
    const statue = kit.group(g, 0.62, 0, 0.2); kit.box(statue, '#cfc9bd', 0.13, 0.09, 0.13); kit.lathe(statue, '#b9b4aa', [[0.07, 0], [0.055, 0.12], [0.03, 0.26], [0, 0.28]], 0, 0.09, 0, 10); kit.ball(statue, '#b9b4aa', 0.036, 0, 0.39, 0)
    const cast = kit.live(g), R = 1.5, dome = kit.live(cast, 0, -0.02, -0.25); kit.mesh(dome, new T.SphereGeometry(R, 40, 18, Math.PI, Math.PI, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: '#16204d', side: T.DoubleSide }))
    const sky = (az: number, el: number, r = R * 0.95): [number, number, number] => [Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, -Math.cos(az) * Math.cos(el) * r]
    const dust = kit.live(dome), white = kit.lit('#dfe8ff'), gold = kit.lit('#ffe08a'); for (let i = 0; i < 70; i++) kit.ball(dust, white, 0.007 + 0.008 * dice(i, 3), ...sky((dice(i, 1) - 0.5) * 2.9, 0.12 + 1.25 * dice(i, 2)))
    // Cassiopeia, a W in the northern sky. He knew it well.
    const W = [[-0.5, 0.86], [-0.24, 0.62], [0.02, 0.78], [0.26, 0.52], [0.5, 0.74]].map(([a, e]) => sky(a, e)), SEEN = [2.7, 3.7, 4.7, 5.7, 6.7], stars = W.map((p) => { const q = kit.live(dome, ...p); kit.ball(q, gold, 0.034); kit.halo(q, '#ffe08a', 0.3, 0, 0, 0, { always: true, strength: 0.7 }); return q }), links = W.slice(1).map((p, i) => { const q = kit.live(dome, ...W[i]); kit.rod(q, gold, [0, 0, 0], [p[0] - W[i][0], p[1] - W[i][1], p[2] - W[i][2]], 0.007); return q })
    const comet = kit.live(dome); kit.ball(comet, kit.lit('#ffffff'), 0.045); for (let i = 1; i < 9; i++) kit.ball(comet, kit.lit(['#fff3cf', '#ffd98a', '#c9d4ff'][i % 3]), 0.036 - i * 0.0036, -i * 0.05, i * 0.022, 0)
    // The great quadrant, and the man behind it.
    const E = [-0.02, 0.34, 0.42] as const, quad = kit.live(cast, ...E), brass = '#dba63c', arc = kit.mesh(quad, new T.TorusGeometry(0.5, 0.022, 6, 24, Math.PI / 2), brass); arc.name = 'arc'; kit.rod(quad, '#8a5a34', [0, 0, 0], [0.5, 0, 0], 0.018); kit.rod(quad, '#8a5a34', [0, 0, 0], [0, 0.5, 0], 0.018); for (let i = 1; i < 9; i++) { const a = (i / 9) * Math.PI / 2; kit.rod(quad, '#6b4a24', [Math.cos(a) * 0.47, Math.sin(a) * 0.47, 0.02], [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.02], 0.005) }
    kit.rod(quad, '#8a5a34', [0.2, -0.34, 0], [0.2, 0.02, 0], 0.028); kit.box(quad, '#6b4a35', 0.34, 0.03, 0.2, 0.2, -0.35, 0)
    const rule = kit.live(quad, 0, 0, 0.03); kit.rod(rule, '#f3e2b0', [-0.04, 0, 0], [0.56, 0, 0], 0.012); for (const x of [0.02, 0.5]) kit.box(rule, brass, 0.02, 0.07, 0.03, x, -0.02, 0)
    const ray = kit.live(cast); kit.rod(ray, kit.lit('#fff0b8'), [0, 0, 0], [0, 1, 0], 0.005)
    const tycho = doll(kit, cast, '#3b2a55', { trousers: '#3b2a55', hair: '#b8763a', hat: '#23232b' }), hand = limb(kit, tycho, '#3b2a55', 1); kit.ring(tycho, '#f8f4ea', 0.07, 0.022, 0, 0.35, 0).rotation.x = Math.PI / 2; kit.ball(tycho, '#b8763a', 0.055, 0, 0.385, 0.06, 0.03, 0.035)
    const nose = kit.live(tycho, 0, 0.425, 0.1); kit.ball(nose, '#f0b93a', 0.024, 0, 0, 0, 0.03, 0.028)
    const clerks = [0, 1].map((i) => { const d = doll(kit, cast, ['#5f7a4c', '#8a4a3a'][i], { hair: ['#6d4630', '#e2c069'][i] }), book = kit.live(d, 0, 0.27, 0.13); kit.box(book, '#fbf5e6', 0.15, 0.012, 0.11); book.rotation.x = 0.35; const arm = limb(kit, d, ['#5f7a4c', '#8a4a3a'][i], 1); return { d, arm } })
    const aim = (i: number) => { const p = W[i]; return Math.atan2(p[1] - 0.02 - E[1], p[0] - E[0]) > 1.45 ? 1.45 : 0.55 + 0.2 * i }
    act('ven', g, {
      seconds: 13.5,
      cues: [[0.4, () => sound.glide(520, 180, { dur: 1.2, vol: 0.05 })], ...SEEN.map((q, i): Cue => [q, () => { sound.note([69, 74, 72, 77, 81][i], { voice: 'glass', dur: 1.4, vol: 0.12 }); sound.note(57, { voice: 'wood', dur: 0.08, vol: 0.08, delay: 0.25 }) }]), [8, () => sound.glide(1500, 500, { dur: 1.8, vol: 0.05 })], [9.55, () => sound.note(88, { voice: 'bell', dur: 0.5, vol: 0.12 })], [9.85, () => sound.note(91, { voice: 'bell', dur: 0.3, vol: 0.08 })], [11, () => sound.tune('69:.5 74:.5 77:.5 81:1.5', { bpm: 200, voice: 'glass', vol: 0.1 })]],
      play(t) {
        // Night falls over the island, the castle stands again, and he measures five stars. Then a comet comes, and he loses his nose.
        cast.visible = t > 0; const night = hold(t, 0.2, 1.3, 12.2, 13.3), rise = hold(t, 0.5, 1.8, 12, 13); show(dome, night); castle.visible = rise > 0.01; castle.scale.set(1, Math.max(0.01, rise), 1)
        const i = SEEN.reduce((m, q, k) => (t > q - 0.55 ? k : m), 0), was = i ? aim(i - 1) : 0.2, at = lerp(was, aim(i), ramp(t, SEEN[i] - 0.55, SEEN[i] - 0.1)); show(quad, hold(t, 0.9, 1.5, 12, 12.7)); quad.rotation.y = 0.5; rule.rotation.z = at
        stars.forEach((q, k) => { q.scale.setScalar(t > SEEN[k] ? 1 + 0.9 * hop(t, SEEN[k], SEEN[k] + 0.5) : 0.35) }); links.forEach((q, k) => { const f = part(t, SEEN[k + 1], SEEN[k + 1] + 0.35); q.visible = f > 0; q.scale.setScalar(Math.max(0.01, f)) })
        const on = t < 7.3 ? hold(t, SEEN[i] - 0.1, SEEN[i], SEEN[i] + 0.25, SEEN[i] + 0.4) : 0, from = V(E[0], E[1], E[2]), to = V(W[i][0], W[i][1] - 0.02, W[i][2] - 0.25).sub(from); ray.visible = on > 0.02; ray.position.copy(from); ray.scale.set(on, Math.max(0.01, to.length()), on); ray.quaternion.setFromUnitVectors(V(0, 1, 0), to.normalize())
        const c = part(t, 7.8, 10); comet.visible = c > 0 && c < 1; comet.position.set(...sky(lerp(-1.2, 1.2, c), 0.55 + 0.35 * Math.sin(c * Math.PI), R * 0.93)); comet.rotation.z = lerp(0.5, -0.5, c)
        const drop = hold(t, 9.2, 9.21, 10.6, 11), fall = part(t, 9.2, 9.55) ** 2; show(tycho, hold(t, 1, 1.5, 12.2, 12.8), 0.8); tycho.position.set(-0.24, 0.02, 0.5); tycho.rotation.set(0.55 * hold(t, 9.9, 10.2, 10.5, 10.9), lerp(1.75, 0.5, ramp(t, 9, 9.4) * (1 - ramp(t, 11.4, 12))), 0); hand.rotation.set(-1.5 + 0.7 * hold(t, 9.7, 10.1, 10.4, 10.8) - 1.1 * hold(t, 10.7, 11, 11.6, 12), 0, 0)
        nose.position.set(0, 0.425 - 0.405 * fall * drop + (t > 9.55 && t < 9.95 ? 0.08 * hop(t, 9.55, 9.95) : 0), 0.1 + 0.12 * fall * drop); nose.scale.setScalar(1.15 + 0.7 * drop)
        clerks.forEach(({ d, arm }, k) => { show(d, hold(t, 1.3 + k * 0.2, 1.7 + k * 0.2, 12, 12.6), 0.62); d.position.set(k ? 0.72 : -0.66, 0.02, k ? 0.42 : 0.4); face(d, k ? -0.6 : 0.6, t > 7.7 && t < 10.2 ? -1 : 0.6); arm.rotation.x = t > 7.8 && t < 9.4 ? -2.6 : -1.1 + 0.15 * Math.sin(t * 16) })
      },
      focus: 0.115, look: [0, 0.62, 0.05], walk: [[0, 0, 22]], photo: 7,
    })
  }

  // ---------- Nimis: too much ----------
  {
    const s = spot('nimis'), g = kit.live(root, s.x, s.y, s.z), greys = ['#a59a8c', '#8d8173', '#bdb2a2', '#7a6e61', '#9c8f7e']
    kit.disk(g, '#b7aa96', 0.93, 0.05, 0, -0.03, 0, 0.88, 26); for (let i = 0; i < 40; i++) { const a = dice(i, 1) * TAU, r = 0.35 + 0.52 * dice(i, 2); kit.ball(g, ['#9a9289', '#847c76', '#b0a89c'][i % 3], 0.03 + 0.035 * dice(i, 3), Math.cos(a) * r, 0.02, Math.sin(a) * r, 0.03) }
    // The cliff at the back, seen from the sea. That is how everybody meets it.
    for (let i = 0; i < 15; i++) { const u = i / 14 - 0.5, x = u * 1.7, z = 0.66 - 1.0 * u * u; kit.disk(g, ['#8b7f76', '#9c8f84', '#7c716b'][i % 3], 0.17, 0.32 + 0.14 * dice(i, 4), x, -0.04, z, 0.13, 6).rotation.y = i; kit.ball(g, ['#6f9f45', '#7fae4c'][i % 2], 0.13, x, 0.33 + 0.14 * dice(i, 4), z + 0.04, 0.07) }
    // Planks nailed to planks nailed to planks.
    const stage = (p: T.Object3D, w0: number, w1: number, h: number, n: number, seed: number) => { const o = kit.live(p), at = (a: number, y: number): [number, number, number] => { const w = lerp(w0, w1, y / h) * (0.9 + 0.2 * dice(a * 9, seed)); return [Math.cos(a) * w, y, Math.sin(a) * w] }
      for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.5 * dice(i, seed); kit.rod(o, greys[i % 5], at(a, -0.03), at(a + 0.35 * (dice(i, seed + 1) - 0.5), h * (0.96 + 0.16 * dice(i, seed + 2))), 0.011) }
      for (let i = 0; i < n * 1.5; i++) { const a = dice(i, seed + 3) * TAU, y = h * (0.08 + 0.86 * dice(i, seed + 4)); kit.rod(o, greys[(i + 2) % 5], at(a, y), at(a + 1.1 + 0.8 * dice(i, seed + 5), Math.min(h, y + 0.09 * (dice(i, seed + 6) - 0.3))), 0.009) } return o }
    const towers = [[0.02, 0.02, 1.15, 1], [-0.42, 0.1, 0.85, 0.85], [0.46, 0.16, 0.7, 0.8]].map(([x, z, H, w], k) => { const o = kit.live(g, x, 0, z), parts = [0, 1, 2].map((j) => { const q = stage(o, (0.17 - j * 0.035) * w, (0.135 - j * 0.035) * w, H / 3, 11 - j * 2, k * 20 + j * 5); q.position.y = (j * H) / 3; return q }); return { o, parts, H } })
    const alley = kit.live(g); for (let i = 0; i < 26; i++) { const u = i / 25, x = lerp(-0.72, 0.74, u), z = -0.14 + 0.12 * Math.sin(u * 9) , y = 0.17 + 0.05 * dice(i, 6); for (const k of [-0.06, 0.06]) kit.rod(alley, greys[(i + (k > 0 ? 2 : 0)) % 5], [x, 0, z + k], [x + 0.05 * (dice(i, 7) - 0.5), y, z + k * 0.7], 0.009); kit.rod(alley, greys[i % 5], [x - 0.02, y - 0.01, z - 0.07], [x + 0.05, y, z + 0.07], 0.009); if (i % 2) kit.rod(alley, greys[(i + 1) % 5], [x - 0.04, 0.09, z - 0.06], [x + 0.07, 0.12, z - 0.06], 0.008) }
    // Seen from the north: towards the camera is -z.
    const cast = kit.live(g), artist = doll(kit, cast, '#5f6f86', { hair: '#8d8a86', trousers: '#4a4034' }), swing = limb(kit, artist, '#5f6f86', 1), hammer = kit.live(swing, 0.02, -0.18, 0); kit.rod(hammer, '#8a5a34', [0, 0, 0], [0, 0, 0.17], 0.013); kit.box(hammer, '#4c5058', 0.035, 0.09, 0.045, 0, -0.045, 0.17)
    const law = [0, 1].map((i) => { const d = doll(kit, cast, '#2c3344', { hair: ['#8a5a34', '#c9c5bd'][i], trousers: '#2c3344', hat: '#2c3344' }), arms = [-1, 1].map((k) => limb(kit, d, '#2c3344', k)); const paper = kit.live(arms[1], 0.02, -0.2, 0); kit.box(paper, '#ffffff', 0.12, 0.012, 0.16); return { d, arms, paper } })
    const flag = kit.live(cast); kit.rod(flag, '#efe9dc', [0, 0, 0], [0, 0.86, 0], 0.013); const cloth = kit.live(flag, 0, 0.7, 0); kit.box(cloth, '#1f9a4a', 0.42, 0.28, 0.014, -0.21, -0.14, 0); kit.box(cloth, '#17733a', 0.42, 0.05, 0.02, -0.21, -0.02, 0); kit.box(cloth, '#17733a', 0.055, 0.28, 0.02, -0.15, -0.14, 0)
    const folk = Array.from({ length: 6 }, (_, i) => { const d = doll(kit, cast, ['#e0b84c', '#c9503f', '#3f78b5', '#8a5fa8', '#e58a2e', '#4f9a6a'][i], { hair: ['#23232b', '#e2c069', '#6d4630'][i % 3], skin: ['#f0c09a', '#a8703f', '#e0a878'][i % 3], ...(i ? {} : { skirt: '#f4efe3' }) }); if (!i) { kit.disk(d, '#f2c230', 0.085, 0.045, 0, 0.51, 0); for (let k = 0; k < 6; k++) kit.cone(d, '#f2c230', 0.026, 0.07, Math.cos(k * 1.05) * 0.074, 0.55, Math.sin(k * 1.05) * 0.074, 4) } return { d, arm: limb(kit, d, ['#e0b84c', '#c9503f', '#3f78b5', '#8a5fa8', '#e58a2e', '#4f9a6a'][i], 1) } })
    const BANG = [1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5], where = [[-0.12, -0.3], [0.32, -0.12], [-0.3, -0.22]]
    act('nimis', g, {
      seconds: 14,
      cues: [[0.3, () => sound.hiss({ from: 900, to: 200, dur: 0.9, vol: 0.14 })], ...BANG.flatMap((q, i): Cue[] => [[q, () => { sound.note(62 + (i % 3) * 2, { voice: 'wood', dur: 0.09, vol: 0.24 }); sparks.burst(V(s.x + [0.02, 0.46, -0.42][i % 3], s.y + 0.3 + 0.25 * Math.floor(i / 3), s.z), { n: 7, colors: ['#bdb2a2', '#e6dccb'], up: 0.7, speed: 0.6 }) }], [q + 0.2, () => sound.note(62 + (i % 3) * 2, { voice: 'wood', dur: 0.07, vol: 0.16 })]]), [6.3, () => sound.tune('55:.5 54:.5 53:.5 52:1', { bpm: 240, voice: 'brass', vol: 0.11 })], [8.5, () => { sound.note(38, { voice: 'wood', dur: 0.3, vol: 0.25 }); sound.tune('67:.5 67:.25 67:.25 72:1 71:.5 72:.5 76:2', { bpm: 190, voice: 'brass', vol: 0.12 }) }], [10.2, () => sound.hiss({ from: 1500, to: 1300, dur: 1.4, vol: 0.09 })]],
      play(t) {
        // The beach is empty. One man, a hammer, and what the sea brings in. Two years later somebody finds out.
        cast.visible = t > 0; const gone = ramp(t, 0.2, 0.9)
        BANG.forEach((q, i) => { const k = t < 0.95 ? 1 - gone : pop(part(t, q, q + 0.35)), o = towers[[0, 2, 1][i % 3]].parts[Math.floor(i / 3)]; o.visible = k > 0.01; o.scale.set(Math.max(0.01, k), Math.max(0.01, k), Math.max(0.01, k)) }); const a = t < 0.95 ? 1 - gone : ramp(t, 1.3, 5.6); alley.scale.set(1, Math.max(0.01, a), 1); alley.visible = a > 0.01
        const n = Math.min(8, BANG.reduce((m, q, i) => (t > q - 0.2 ? i : m), 0)), p = where[n % 3], q0 = where[(n + 2) % 3], go = n ? ramp(t, BANG[n] - 0.3, BANG[n] - 0.05) : 1, done = ramp(t, 7.2, 8), hit = t < 6 ? Math.abs(Math.sin((t - 1.5) * 7.85)) : 0
        show(artist, hold(t, 0.7, 1.2, 13, 13.6), 0.7); artist.position.set(lerp(lerp(q0[0], p[0], go), 0.02, done), 0.02 + 0.05 * hop(go, 0, 1) * (n ? 1 : 0), lerp(lerp(q0[1], p[1], go), -0.42, done)); face(artist, 0, t > 6 ? -1 : 1); swing.rotation.x = t > 7.9 ? -2.6 * hold(t, 7.9, 8.4, 12.8, 13.2) : -0.6 - 1.6 * hit * hold(t, 1.2, 1.4, 5.8, 6)
        law.forEach(({ d, arms, paper }, i) => { const k = ramp(t, 5.5, 6.7), off = ramp(t, 10.8, 12.3), x = lerp(lerp(-1.0, -0.36 - i * 0.2, k), -1.0, off), z = -0.52 + i * 0.13; show(d, hold(t, 5.4, 5.7, 12, 12.5), 0.66); d.position.set(x, 0.02 + 0.03 * Math.abs(Math.sin(t * 9 + i)) * (k < 1 || (off > 0 && off < 1) ? 1 : 0) + 0.09 * hop(t, 6.75, 7.05) + 0.08 * hop(t, 8.55, 8.85), z); face(d, off > 0.02 ? -1 : 1, off > 0.02 ? 0 : -0.7); arms[1].rotation.x = -1.5 - 0.35 * Math.sin(t * 13) * hold(t, 6.8, 7, 8, 8.3); arms[0].rotation.x = -2.6 * hold(t, 8.6, 8.8, 10.4, 10.8); paper.visible = true })
        const f = ramp(t, 8.2, 8.55); show(flag, hold(t, 8.0, 8.2, 13, 13.5)); flag.position.set(0.24, 0.02 + 0.5 * (1 - f), -0.5); cloth.rotation.y = 0.25 * Math.sin(t * 4); cloth.scale.x = 0.9 + 0.08 * Math.sin(t * 5)
        folk.forEach(({ d, arm }, i) => { const k = hold(t, 9.1 + i * 0.16, 9.5 + i * 0.16, 12.8, 13.4); show(d, k, i ? 0.55 : 0.68); d.position.set(i ? 0.36 + ((i - 1) % 3) * 0.17 : 0.06, 0.02 + 0.06 * Math.abs(Math.sin(t * 7 + i)) * hold(t, 10, 10.2, 12.2, 12.6), i ? (i > 3 ? -0.18 : -0.36) : -0.56); face(d, 0.15 - i * 0.05, -1); arm.rotation.set(-2.7, 0, 0.45 * Math.sin(t * 8 + i)) }); if (folk[0].d.visible) artist.position.x = lerp(artist.position.x, -0.12, ramp(t, 9, 9.4))
      },
      focus: 0.105, look: [0, 0.46, -0.1], walk: [[0, 180, 27]], photo: 10.6,
    })
  }
  void boing
}

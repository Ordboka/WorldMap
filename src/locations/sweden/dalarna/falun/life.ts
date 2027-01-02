// An ordinary day in October: school buses, the last boat of the year, visitors in borrowed helmets, and geese who have seen enough.
import * as T from 'three'
import { dice, lerp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { northSwedish } from '../../animals'
import { moose } from '../../jamtland/models'
import { oval } from '../../norrbotten/kiruna/models'
import { doll, limb, rowboat } from '../../shared'
import { manners, type Mover } from '../../manners'
import { bus, says, turns } from '../../vehicles'
import { LAKE, OFFICE, leg, ways } from './land'
import { coat, local } from './models'
import type { Stage } from './stage'

export function life({ kit, root, every, ground, town }: Stage) {
  const v = new T.Vector3(), w = new T.Vector3()
  // ---------- rails and roads ----------
  const rail = journey(ways.way('rail').dots), day = turns(kit, root, every, 4, ['ic', 'bergslagen'], { len: 0.6, h: 0.19, w: 0.16 })
  const e16 = journey(ways.way('gruv').dots), ring = journey(ways.way('ring').dots), east = journey(ways.way('svard').dots), up = journey(leg('trotz')), west = journey([...leg('nybro', [-1.3, -2.3], [-9.4, 0.3]), ...leg('slatta', [-9.4, 0.3], [-8.4, -5.8])]), lake = journey(leg('dag')), hills = journey(leg('hos'))
  const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#8b93a8', '#e2a93a', '#2f3440', '#b8502f', '#dfe5ea', '#2f5490', '#8a2f3a', '#e9e4d6'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.35); return g }), routes = [e16, e16, e16, ring, ring, east, east, up, west, lake, hills, e16]
  const coaches = ([['350 Falun C', '350 Mora'], ['13 Gullnäsgården', '13 Runnvägen']] as [string, string][]).map((to) => { const g = kit.live(root); bus(kit, g, 'dala', { len: 0.5, h: 0.16, w: 0.108, y: 0.03, to }); return g })
  const drive = (g: T.Object3D, j: ReturnType<typeof journey>, s: number, lane: number, axle = 0.1) => { const L = j.long, k = ((s % (L * 2)) + L * 2) % (L * 2), back = k > L, d = back ? L * 2 - k : k; g.visible = d > 0.35 && d < L - 0.35; j.put(g, d, back ? -lane : lane, 0.004, axle); says(g, back ? 1 : 0); if (back) g.rotateY(Math.PI) }
  // ---------- horse and carriage, round the back of the pit ----------
  const kron = journey(leg('kron')), rig = kit.live(root), horse = northSwedish(kit, rig, 0.24, 0.0, 0, { size: 0.42 }), wheels = [-0.24, -0.02].flatMap((x) => [-1, 1].map((s) => { const q = kit.live(rig, x, 0.065, s * 0.075); kit.ring(q, '#5a3a2a', 0.055, 0.01); for (const a of [0, 1.05, 2.1]) kit.rod(q, '#5a3a2a', [Math.cos(a) * -0.05, Math.sin(a) * -0.05, 0], [Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0], 0.006); return q }))
  kit.box(rig, '#8a2f2a', 0.34, 0.06, 0.13, -0.13, 0.08, 0); kit.box(rig, '#5a3a2a', 0.02, 0.09, 0.13, -0.3, 0.13, 0); for (const s of [-1, 1]) kit.rod(rig, '#8a5f3c', [0.03, 0.1, s * 0.05], [0.3, 0.17, s * 0.085], 0.007); for (const [x, i] of [[0.0, 2], [-0.12, 5], [-0.23, 8]] as const) { const d = local(kit, rig, i, 0.36); d.position.set(x, 0.1, x ? 0.03 * (i - 6) : 0); d.rotation.y = Math.PI / 2 }
  // ---------- down into the pit, with a guide ----------
  const party = Array.from({ length: 7 }, (_, i) => { const d = doll(kit, town.guests, i ? coat(i * 3) : '#c8402f', { trousers: ['#333a52', '#4a4238'][i % 2], hair: ['#6d4630', '#e2c069', '#3a2a22'][i % 3] }); kit.ball(d, i ? '#f2d21f' : '#ffffff', 0.1, 0, 0.475, -0.005, 0.075); kit.disk(d, i ? '#f2d21f' : '#ffffff', 0.115, 0.014, 0, 0.465, 0.01); d.scale.setScalar(0.4); return d }), track = journey(town.path)
  // ---------- on the water ----------
  const BOAT: P2[] = [[6.95, 8.05], [8, 8.15], [9.1, 8.65], [10.1, 9.25], [11.05, 10.1], [11.3, 11.1], [10.85, 11.1], [10.7, 10.35], [9.9, 9.65], [9.0, 9.05], [8, 8.6], [7, 8.5]], tour = journey(BOAT.map(([x, z]) => ({ x, y: LAKE + 0.005, z })), true), boat = kit.live(root)
  kit.cut(boat, '#f7f5ee', [[-0.3, 0], [0.24, 0], [0.36, 0.09], [-0.31, 0.09]], 0.17); kit.box(boat, '#9b3a2c', 0.52, 0.018, 0.176, -0.03, 0.03, 0); kit.box(boat, '#f7f5ee', 0.36, 0.09, 0.13, -0.05, 0.09, 0); kit.box(boat, kit.window, 0.32, 0.045, 0.136, -0.05, 0.115, 0); kit.box(boat, '#c99a62', 0.4, 0.012, 0.15, -0.05, 0.18, 0); kit.box(boat, '#f7f5ee', 0.1, 0.08, 0.1, 0.06, 0.19, 0); kit.rod(boat, '#e8b63e', [-0.12, 0.19, 0], [-0.12, 0.28, 0], 0.022); kit.rod(boat, '#8a93a0', [-0.29, 0.09, 0], [-0.33, 0.22, 0], 0.005); kit.box(boat, '#1267a8', 0.07, 0.045, 0.006, -0.36, 0.185, 0)
  const pond = journey(oval([1.95, 4.1], 0.75, 0.22, LAKE + 0.004), true), canoes = ['#c8402f', '#4f7a5c'].map((c, i) => { const g = kit.live(root); kit.ball(g, c, 0.21, 0, 0.022, 0, 0.034, 0.045); kit.ball(g, '#e9d9b0', 0.17, 0, 0.034, 0, 0.026, 0.03); const d = local(kit, g, i * 3 + 1, 0.36), arm = limb(kit, d, coat(i * 3 + 1), 1); d.position.set(-0.02, -0.03, 0); d.rotation.y = Math.PI / 2; kit.rod(arm, '#a5744a', [0, -0.05, 0.06], [0.06, -0.42, 0.1], 0.01); return { g, arm } })
  const punt = kit.live(root, 4.1, LAKE + 0.005, 14.85); rowboat(kit, punt, '#4a7ab0', 0.46); const angler = local(kit, punt, 9, 0.42), rod = limb(kit, angler, coat(9), 1); angler.position.set(0, 0.03, 0); kit.rod(rod, '#8a5f3c', [0, -0.17, 0], [0, -0.5, 0.42], 0.007)
  // ---------- on wheels, and longing for snow ----------
  const roll = journey(leg('ring', [2.7, -9.2], [6.8, -2])), team = ['#1267a8', '#c8402f', '#e2a93a'].map((c) => { const d = doll(kit, root, c, { trousers: '#23262f', hat: '#f4f1ea' }), arms = [1, -1].map((s) => { const a = limb(kit, d, c, s); kit.rod(a, '#dfe5ea', [0, -0.17, 0], [0, -0.42, -0.14], 0.006); return a }); for (const s of [-1, 1]) kit.box(d, '#3a3a44', 0.03, 0.016, 0.3, s * 0.05, -0.012, 0.02); d.scale.setScalar(0.42); return { d, arms } })
  // ---------- somebody rakes, somebody else jumps ----------
  const RX = OFFICE[0] - 1.45, RZ = OFFICE[1] - 1.15, RY = ground(RX, RZ), pile = kit.live(root, RX, RY, RZ); for (let i = 0; i < 16; i++) kit.ball(pile, ['#eab433', '#dc9527', '#d9632c', '#f0c64c'][i % 4], 0.06, Math.cos(i * 2.4) * 0.12 * dice(i, 1), 0.02 + 0.05 * dice(i, 2), Math.sin(i * 2.4) * 0.12 * dice(i, 1), 0.035)
  const raker = local(kit, root, 13, 0.48), rake = limb(kit, raker, coat(13), 1), jumper = local(kit, root, 6, 0.34); raker.position.set(RX - 0.3, RY, RZ + 0.05); raker.rotation.y = Math.PI / 2; kit.rod(rake, '#a5744a', [0, -0.12, -0.02], [0.02, -0.34, 0.26], 0.009); kit.box(rake, '#a5744a', 0.13, 0.012, 0.03, 0.02, -0.35, 0.27)
  // ---------- air ----------
  const geese = Array.from({ length: 11 }, (_, i) => kit.gull(root, 0, -9, 0, 0.72, i % 4 ? '#8a7d6e' : '#7a6e60')), clouds = [[-9, 7.6, -12, 1], [9, 7.2, -12, 0.8], [1, 8.2, -14, 0.9]].map(([x, y, z, s]) => ({ g: kit.cloud(root, x, y, z, s, '#fff6ea'), x }))
  const CHIMNEYS: [number, number, number][] = [[-5.4, 1.95, -1.4], [-6.2, 1.9, -3.4], [-4.2, 1.5, 1.6], [4.3, 1.25, 8.4], [12.1, 1.6, -7.05]], puffs = CHIMNEYS.flatMap((c, i) => [0, 1, 2].map((k) => { const g = kit.live(root); kit.ball(g, '#efe9e0', 0.07 + 0.02 * k).castShadow = false; return { g, c, late: k / 3 + i * 0.21 } }))
  const drift = Array.from({ length: 40 }, (_, i) => { const g = kit.live(root); kit.box(g, ['#eab433', '#dc9527', '#f0c64c', '#d9632c'][i % 4], 0.055, 0.006, 0.04).castShadow = false; return g })
  // ---------- on foot ----------
  const beats = [journey(leg('els')), journey(leg('herr')), journey(leg('trotz', [-0.45, -1.4], [-2.75, -5])), journey(leg('svard', [0.15, -1.1], [4.6, -3.15]))], walkers = Array.from({ length: 16 }, (_, i) => ({ d: local(kit, root, i * 2 + 1, (i % 4 > 1 ? 0.42 : 0.35) - 0.07 * (i % 5 === 3 ? 1 : 0)), j: beats[i % 4], side: i % 4 > 1 ? 0.176 : 0.046 }))
  { const m = moose(kit, root, 0.62); m.position.set(-12.35, ground(-12.35, 6.9), 6.9); m.rotation.y = -0.5; every((t) => { m.head.rotation.z = -0.35 * Math.max(0, Math.sin(t * 0.4)) }) }

  every(manners([
    { on: day, size: [0.31, 0.09], first: true, place: (t) => { const L = rail.long, C = 0.62, go = L + C * 3 + 8, k = (t * 0.8 + 9) % (go * 2), back = k > go, s = back ? k - go : k; day.forEach((c, i) => { const d = s - i * C, at = back ? L - d : d; c.visible = at > 0.3 && at < L - 0.3; rail.put(c, at, 0, 0.034, 0.2); if (back) c.rotateY(Math.PI) }) } },
    ...[{ j: e16, v: 0.7, from: 34, lane: 0.066 }, { j: up, v: 0.45, from: 3, lane: 0.057 }].map(({ j, v, from, lane }, i): Mover => ({ on: coaches[i], size: [0.27, 0.065], place: (t) => drive(coaches[i], j, t * v + from, lane, 0.14) })),
    ...cars.map((g, i): Mover => ({ on: g, size: [0.11, 0.05], place: (t) => drive(g, routes[i], t * (i < 5 || i > 10 ? 0.7 : 0.45) + i * 7.3 + (i % 2) * routes[i].long, i > 4 && i < 11 && routes[i] !== east && routes[i] !== up ? 0.05 : 0.064) })),
    { on: rig, size: [0.36, 0.08], place: (t) => drive(rig, kron, t * 0.26 + 4, 0, 0.12) },
    ...team.map(({ d, arms }, i): Mover => ({ on: d, size: [0.07, 0.06], place: (t) => { const L = roll.long, k = (t * 0.55 + i * 0.5) % (L * 2), back = k > L, at = back ? L * 2 - k : k, q = back ? -1 : 1; roll.at(at - 0.06, v); roll.at(at + 0.06, w); const dx = (w.x - v.x) * q, dz = (w.z - v.z) * q, l = Math.hypot(dx, dz) || 1; d.position.set((v.x + w.x) / 2 - (dz / l) * 0.18, (v.y + w.y) / 2 + 0.018, (v.z + w.z) / 2 + (dx / l) * 0.18); d.rotation.set(0.16 + 0.14 * Math.sin(t * 5 + i), Math.atan2(dx, dz), 0, 'YXZ'); d.visible = at > 0.25 && at < L - 0.25; arms.forEach((a) => (a.rotation.x = -0.6 + 0.9 * Math.sin(t * 5 + i))) } })),
    ...walkers.map(({ d, j, side }, i): Mover => ({ on: d, size: [0.045, 0.045], place: (t) => { const L = j.long - 0.3, k = (t * 0.16 + (i / 16) * L * 6) % (L * 2), back = k > L, s = 0.15 + (back ? L * 2 - k : k), q = back ? -1 : 1; j.at(s - 0.04, v); j.at(s + 0.04, w); const dx = (w.x - v.x) * q, dz = (w.z - v.z) * q, l = Math.hypot(dx, dz) || 1; d.position.set(v.x - (dz / l) * side, Math.max(v.y, side > 0.1 ? ground(v.x - (dz / l) * side, v.z + (dx / l) * side) : -9) + 0.012 + 0.01 * Math.abs(Math.sin(t * 6 + i)), v.z + (dx / l) * side); d.rotation.y = Math.atan2(dx, dz) } })),
  ]))
  every((t) => {
    horse.trot(t * 6, 0.35); horse.head.rotation.z = 0.06 * Math.sin(t * 6); wheels.forEach((q) => (q.rotation.z = -t * 4))
    { const L = track.long, k = (t * 0.12 + 1.2) % (L * 2); party.forEach((d, i) => { const s = (k - i * 0.15 + L * 2) % (L * 2), back = s > L, at = back ? L * 2 - s : s, q = back ? -1 : 1; track.at(at - 0.03, v); track.at(at + 0.03, w); d.visible = at > 0.06 && at < L - 0.06; d.position.set((v.x + w.x) / 2, (v.y + w.y) / 2 + 0.008 * Math.abs(Math.sin(t * 6 + i)), (v.z + w.z) / 2); d.rotation.y = Math.atan2((w.x - v.x) * q, (w.z - v.z) * q) }) }
    tour.put(boat, t * 0.3, 0, 0.004 * Math.sin(t * 1.3), 0.12); canoes.forEach(({ g, arm }, i) => { pond.put(g, t * 0.17 + i * pond.long * 0.5, 0, 0, 0.08); arm.rotation.x = -0.7 + 0.6 * Math.sin(t * 2.6 + i * 2) }); punt.rotation.set(0.03 * Math.sin(t), 0.4 + 0.1 * Math.sin(t * 0.2), 0); rod.rotation.x = -0.9 - 0.15 * Math.max(0, Math.sin(t * 0.9))
    rake.rotation.x = -0.35 + 0.35 * Math.sin(t * 2.2); { const k = (t * 0.17) % 1, run = Math.min(1, k / 0.25), leap = Math.min(1, Math.max(0, (k - 0.25) / 0.1)), out = Math.max(0, (k - 0.7) / 0.3); jumper.position.set(RX + lerp(0.62, 0.24, run) - 0.24 * leap + 0.62 * out, RY + 0.28 * leap * (1 - leap) * 4 * 0.5 + 0.02 * Math.abs(Math.sin(t * 12)) * (run < 1 || out > 0 ? 1 : 0) + 0.02 * leap * (1 - out), RZ + 0.25 * Math.sin(out * Math.PI)); jumper.rotation.y = out > 0 ? Math.PI / 2 : -Math.PI / 2; pile.scale.set(1 + 0.25 * leap * (1 - out), 1 - 0.35 * leap * (1 - out), 1 + 0.25 * leap * (1 - out)) }
    { const k = (t * 0.021 + 0.18) % 1; geese.forEach((g, i) => { const row = Math.ceil(i / 2), s = i % 2 ? 1 : -1, x = lerp(20, -24, k) + row * 0.42, z = lerp(-9, 9, k) + s * row * 0.36 - row * 0.17; g.position.set(x, 4.9 + 0.08 * Math.sin(t * 1.1 + i), z); g.rotation.y = Math.PI + 0.39; g.visible = Math.hypot(x, z) < 21; g.flap(t * 6 + i * 0.7) }) }
    clouds.forEach(({ g, x }, i) => (g.position.x = x + 0.7 * Math.sin(t * 0.05 + i * 3)))
    puffs.forEach(({ g, c, late }) => { const k = (t * 0.16 + late) % 1; g.scale.setScalar(Math.max(0.01, Math.sin(k * Math.PI) * (0.6 + k))); g.position.set(c[0] + 0.4 * k * k, c[1] + 0.8 * k, c[2]) })
    drift.forEach((g, i) => { const k = (t * 0.05 + dice(i, 1)) % 1, x = -13 + 24 * dice(i, 2) + 2.4 * k, z = -11 + 20 * dice(i, 3) + 0.4 * Math.sin(t + i), y = 0.3 + 1.9 * (1 - k) + 0.5 * dice(i, 4); g.visible = Math.hypot(x, z) < 15.5; g.position.set(x, y + 0.6, z); g.rotation.set(t * 2 + i, i, Math.sin(t * 2.3 + i)); g.scale.setScalar(Math.max(0.01, Math.min(1, 6 * k, 6 * (1 - k)))) })
  })
}

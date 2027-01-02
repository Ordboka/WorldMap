// An ordinary short day in Kiruna: the long trains, cars on snow, kick sledges, skiers, and somebody with a hole in the ice.
import { curved, onRails } from '@/engine/lane'
import * as T from 'three'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { skier } from '@/locations/norway/telemark/cast'
import { reindeer } from '@/locations/norway/trondelag/parts'
import { snowmobile } from '../../gavleborg/models'
import { doll, limb } from '../../shared'
import { manners } from '../../manners'
import { bus, turns } from '../../vehicles'
import { HALL, ICE, LUOSSA, SQUARE, STATION, leg, level, ways } from './land'
import { kicksled, ore, oval } from './models'
import type { Stage } from './sights'

export function life({ kit, root, every, ground, waters }: Stage) {
  // ---------- rails ----------
  const iron = journey(ways.way('iron').dots), GAP = 0.47, long = Array.from({ length: 15 }, (_, i) => ore(kit, root, i < 2, 0.92)), spur = journey(ways.way('spur').dots), day = turns(kit, root, every, 3, ['night', 'norrtag'], { len: 0.62, h: 0.2, w: 0.17, to: { norrtag: ['Luleå C', 'Narvik'] } }), HALT = leg('spur', undefined, STATION).reduce((n, p, i, l) => (i ? n + Math.hypot(p.x - l[i - 1].x, p.z - l[i - 1].z) : 0), 0)
  { const { dots } = ways.way('spur'), line = new T.CatmullRomCurve3(dots.map((p) => new T.Vector3(p.x, p.y, p.z)).reverse()); waters('night', { lane: onRails([[curved(line, 0.034)]], [[...STATION, 'Kiruna']]), size: 2, far: 2 }) }
  // The mouth of the tunnel for the ore.
  { const e = ways.way('iron').dots.at(-1)!, d = ways.way('iron').dots.at(-14)!, g = kit.group(root, d.x, d.y - 0.03, d.z); g.rotation.y = Math.atan2(-(e.z - d.z), e.x - d.x); for (const s of [-1, 1]) kit.box(g, '#8b8a9a', 1.5, 0.4, 0.1, 0.6, 0, s * 0.2); kit.box(g, '#8b8a9a', 1.5, 0.08, 0.5, 0.6, 0.4, 0); kit.box(g, '#e6ecfa', 1.52, 0.05, 0.54, 0.6, 0.48, 0); kit.box(g, '#23222a', 0.02, 0.4, 0.3, 0.5, 0, 0) }
  // ---------- roads ----------
  const e10 = journey(ways.way('e10').dots), rim = journey([...leg('soder').reverse(), ...leg('e10', [12.65, 2.96])]), round = journey([...leg('kurra', [5.57, -3.39], [5.05, 0.95]), ...leg('rak'), ...leg('e10', [12.1, 0.95], [5.57, -3.39])], true), line = journey([...leg('brom'), ...leg('hl', [-7.38, -3.56], [-10.4, -6.1]), ...leg('malm', [-10.4, -6.1], [-11.7, -11.2]), ...leg('e10', [-11.7, -11.2], [-7.16, -8.98])], true)
  const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#8b93a8', '#e2a93a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.37); return g }), coach = kit.live(root); bus(kit, coach, 'kiruna', { len: 0.5, h: 0.16, w: 0.14, y: 0.03, to: 'Lila Raketen' })
  // ---------- people ----------
  const COATS = ['#d8402f', '#2f6fae', '#e8b63e', '#3f7a5c', '#7a4a94', '#e0679a'], hall = level(SQUARE) + 0.02, walkers = COATS.slice(0, 3).map((c, i) => { const d = doll(kit, root, c, { hat: ['#f4f1ea', '#d8402f', '#2f5a86'][i % 3], trousers: '#333a52' }); d.scale.setScalar(0.46); return d })
  const sleds = [['jag', 0], ['berg', 3], ['lomb', 9]].map(([n, s], i) => { const g = kicksled(kit, root, COATS[(i * 2 + 1) % 6], { hat: ['#f4f1ea', '#e8b63e', '#d8402f'][i], trousers: '#333a52' }); g.scale.setScalar(0.5); const w = ways.way(n as string), d = n === 'lomb' ? w.dots.slice(20, 68) : w.dots.slice(5, -5); return { g, j: journey(d), s: s as number } })
  // Down Luossavaara, where the mine used to be. The lift goes up beside them.
  const run = (k: number): [number, number] => [LUOSSA[0] - 0.15 + 0.45 * Math.sin(k * 17) * (0.4 + 0.6 * k), LUOSSA[1] + 0.35 + 3.1 * k], skiers = ['#e8b63e', '#d8402f', '#5fb0d8', '#e0679a'].map((c) => { const s = skier(kit, root, c, { size: 0.5 }); s.g.scale.setScalar(0.5); return s }), LX = LUOSSA[0] - 0.95, za = LUOSSA[1] + 0.2, zb = LUOSSA[1] + 3.45
  const pole: [number, number][] = [0, 0.33, 0.66, 1].map((k) => [lerp(zb, za, k), ground(LX, lerp(zb, za, k))]); for (const [z, y] of pole) { kit.rod(root, '#59617a', [LX, y - 0.05, z], [LX, y + 0.62, z], 0.022); kit.box(root, '#59617a', 0.26, 0.025, 0.03, LX, y + 0.6, z) } for (let i = 1; i < 4; i++) for (const s of [-0.12, 0.12]) kit.rod(root, '#33384a', [LX + s, pole[i - 1][1] + 0.6, pole[i - 1][0]], [LX + s, pole[i][1] + 0.6, pole[i][0]], 0.006)
  const wire = (k: number) => { const q = k * 3, i = Math.min(2, Math.floor(q)); return [lerp(pole[i][1], pole[i + 1][1], q - i) + 0.6, lerp(pole[i][0], pole[i + 1][0], q - i)] }, tows = Array.from({ length: 8 }, (_, i) => { const g = kit.live(root); kit.rod(g, '#33384a', [0, 0, 0], [0, -0.36, 0], 0.006); kit.box(g, '#d8402f', 0.1, 0.02, 0.03, 0, -0.37, 0); if (i % 3 === 0) { const d = doll(kit, g, COATS[i % 6], { hat: '#f4f1ea' }); d.scale.setScalar(0.45); d.position.set(0, -0.56, 0.04); d.rotation.y = Math.PI } return g })
  // On the ice: one who waits, and one who does not.
  const angler = kit.group(root, -13.1, ICE + 0.03, -6.5), fisher = doll(kit, angler, '#5b7a4a', { hat: '#d8402f' }), rod = limb(kit, fisher, '#5b7a4a', 1); fisher.scale.setScalar(0.55); fisher.position.y = 0.03; fisher.rotation.y = 0.5; kit.box(angler, '#8a5a3a', 0.12, 0.09, 0.12, 0, 0, 0); rod.rotation.x = -1.15; kit.disk(angler, '#2f4a78', 0.055, 0.008, 0.14, 0, 0.23, 0.055, 14); kit.rod(rod, '#c99a62', [0.02, -0.17, 0], [0.02, -0.3, 0.14], 0.009)
  const sprint = snowmobile(kit, root), rider = doll(kit, sprint, '#2f6fae', { hat: '#f0b428', trousers: '#23262f' }), track = journey(oval([-13.35, -7.3], 0.85, 1.35, ICE + 0.03), true); rider.position.set(-0.06, 0.06, 0); rider.rotation.y = Math.PI / 2; rider.scale.setScalar(0.5); sprint.scale.setScalar(0.85)
  // A few reindeer that have come in from the forest, because the road is easier to walk on.
  const herd = [[5.35, -8.4, 0.4], [5.75, -8.9, 1.4], [5.2, -9.3, -0.5], [6.55, -8.1, 2.6], [5.0, -7.7, 0.9]].map(([x, z, r], i) => { const d = reindeer(kit, root, 0.5 + 0.06 * dice(i, 1), ['#a3917c', '#8f7a66', '#d9d0c2', '#7d6b5a'][i % 4]); d.position.set(x, ground(x, z), z); d.rotation.y = r; return d })
  const clouds = [[-9, 7.4, -12, 0.9], [10, 7, -11, 1]].map(([x, y, z, s]) => ({ g: kit.cloud(root, x, y, z, s, '#f3c9c4'), x })), v = new T.Vector3(), w = new T.Vector3()

  // The night train or the day train: in over the rim, a stop at the station, through the town and out on the other side, and back again. Everybody else waits for it, and for each other.
  const traffic = manners([
    { on: day, size: [0.33, 0.1], first: true, place: (t) => { const half = 6 + HALT / 0.6 + (spur.long - HALT) / 0.75 + 8, k = (t + 7) % (half * 2), back = k > half, f = back ? half * 2 - k : k, near = HALT / 0.6 + 2, d = f < near ? HALT * ramp(f, 1, near) : f < near + 5 ? HALT : lerp(HALT, spur.long + 1, ramp(f, near + 5, half - 1)); day.forEach((c, i) => { const s = d + (1 - i) * 0.66; c.visible = s > 0.3 && s < spur.long - 0.3; spur.put(c, s, 0, 0.034, 0.2) }) } },
    { on: coach, size: [0.27, 0.08], place: (t) => line.put(coach, t * 0.38, 0.06, 0.004, 0.14) },
    ...cars.map((g, i) => ({ on: g, size: [0.11, 0.05] as [number, number], place: (t: number) => { const sp = 0.5, far = i < 3; if (i === 3 || i === 4) return round.put(g, t * 0.4 + ((i - 3) * round.long) / 2, 0.06, 0.004); const j = far ? e10 : rim, L = j.long, back = i === 1 || i === 6, s = (t * sp + (far ? (i * L) / 2.2 : i * 5)) % L; g.visible = s > 0.3 && s < L - 0.3; j.put(g, back ? L - s : s, back ? -0.08 : 0.08, 0.004); if (back) g.rotateY(Math.PI) } })),
  ])

  every((t) => {
    // Full down to the harbour, empty back again: out of the mountain, away over the rim, and a while later the other way.
    { const tail = GAP * 14, go = iron.long + tail + 5, k = (t * 0.55 + 9) % (go * 2), back = k > go, d = back ? k - go : k; long.forEach((c, i) => { const s = d - i * GAP, at = back ? s : iron.long - s; c.visible = at > 0.25 && at < iron.long - 0.9 && s > 0; iron.put(c, at, 0, 0.034, 0.16); if (!back) c.rotateY(Math.PI) }) }
    traffic(t)
    // Round the town hall and back again: the side towards the square belongs to the clock and its crane.
    walkers.forEach((d, i) => { const k = (i / 3 + t * 0.036) % 1, back = k > 0.5, a = 5.2 + 1.95 * (back ? 2 - 2 * k : 2 * k), r = 0.685 - 0.065 * Math.max(-1, Math.min(1, 5 * Math.sin(k * TAU))); d.position.set(HALL[0] + r * Math.cos(a), hall + 0.012 * Math.abs(Math.sin(t * 6 + i)), HALL[1] + r * Math.sin(a)); d.rotation.y = -a + (back ? Math.PI : 0) })
    sleds.forEach(({ g, j, s }) => { const k = (t * 0.2 + s) % (j.long * 2), back = k > j.long, d = back ? j.long * 2 - k : k, side = back ? 0.06 : -0.06; j.at(d, v); j.at(d + 0.06, w); const dx = w.x - v.x || 1e-4, dz = w.z - v.z, l = Math.hypot(dx, dz) || 1; g.position.set(v.x + (dz / l) * side * -1, v.y + 0.006, v.z + (dx / l) * side); g.rotation.y = Math.atan2(dx, dz) + (back ? Math.PI : 0); g.children[0].rotation.x = 0.08 * Math.sin(t * 5 + s) })
    skiers.forEach((s, i) => { const k = (t * 0.085 + i / 4) % 1, [x, z] = run(k), [u, q] = run(k + 0.02); s.g.position.set(x, ground(x, z) + 0.015, z); s.g.rotation.y = Math.atan2(u - x, q - z); s.g.visible = k > 0.01 && k < 0.985; s.body.rotation.x = 0.25 })
    tows.forEach((g, i) => { const k = (t * 0.045 + i / 8) % 1, [y, z] = wire(k); g.position.set(LX + 0.12, y, z) })
    rod.rotation.x = -1.15 - 0.12 * Math.max(0, Math.sin(t * 1.3)) * part(Math.sin(t * 0.23), 0.4, 0.6); track.put(sprint, t * 0.7, 0, 0.004, 0.1)
    herd.forEach((d, i) => { d.rotation.z = -0.1 * Math.max(0, Math.sin(t * 0.5 + i * 1.7)) }); clouds.forEach(({ g, x }, i) => (g.position.x = x + 0.6 * Math.sin(t * 0.06 + i * 3)))
  })
}

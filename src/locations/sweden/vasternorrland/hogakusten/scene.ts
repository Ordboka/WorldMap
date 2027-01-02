import * as T from 'three'
import { defineScene } from '@/core/types'
import { dice, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { camper, smallCar } from '@/locations/norway/finnmark/shared'
import { type Lane, type Road, drive, type network } from '@/locations/norway/finnmark/alta/ways'
import { eaves } from '../../eaves'
import { flag, home, rowboat } from '../../shared'
import { jetty, yacht } from '../../stockholm/models'
import { AWAY, R, at, makeLand, pine, spruce, type Site } from './land'
import place from './location'
import { boathouse, ferry } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { SPOT, V, type Stage } from './stage'

// The real roads: the E4 behind the mountains, and the small ones that end at the sea.
const ROADS = {
  e4: [[-18.45, -1.3], [-16.8, -0.8], [-15.4, -0.35], [-14.3, -0.55], [-13.7, -0.95], [-13.2, -1.83], [-12.34, -2.67], [-12.1, -3.47], [-12.3, -4.3], [-13.2, -5.6], [-13.3, -6.5], [-12.86, -6.85], [-12.4, -6.5], [-12.0, -5.75], [-11.5, -5.1], [-11.1, -4.5], [-10.49, -4.3], [-9.79, -4.05], [-8.41, -5.0], [-6.92, -5.3], [-5.78, -6.3], [-4.75, -6.25], [-3.5, -5.95], [-2.45, -6.5], [-1.75, -8.3], [-0.96, -9.75], [0.61, -10.4], [1.6, -11.3], [2.6, -11.85], [3.35, -12.67], [4.29, -13.3], [5.4, -13.75], [7.62, -14.39], [10, -15.45]],
  nord: [[-14.3, -0.55], [-14.75, 0.34], [-14.9, 1.4], [-14.74, 2.1], [-14.38, 2.54], [-13.94, 2.62], [-13.9, 3.0], [-14.35, 3.7], [-14.0, 4.6], [-13.61, 6.2], [-13.05, 6.8], [-13.2, 7.4], [-12.89, 9.2], [-12.48, 9.95], [-11.9, 10.2], [-11.62, 10.5]],
  norr: [[-14.38, 2.54], [-13.44, 2.4], [-12.3, 1.35], [-11.4, 1.9], [-10.31, 2.85], [-9.72, 2.85], [-9.19, 2.55], [-8.49, 2.55], [-7.7, 2.35], [-6.96, 1.8], [-5.92, 1.7], [-4.32, 2.85], [-3.25, 4.3], [-3.1, 4.75]],
  kop: [[5.4, -13.75], [5.15, -12.6], [5.63, -11.35], [6.65, -10.9], [7.4, -10.55], [8.3, -10.3], [9.05, -9.95]],
} satisfies Record<string, P2[]>
const site = ([x, z]: readonly [number, number], r: number, y: number, soft?: number): Site => ({ x, z, r, y, soft })
/** The harbour of Trysunda lies in the middle of its village, like the hole in a horseshoe. */
const [TX, TZ] = at(63.1378, 18.7895)

export default defineScene(place, {
  // From the open sea, as the fishermen saw it when they came sailing from Gävle.
  view: { yaw: 5, pitch: 33, distance: 32.5, target: [-0.5, 0.3, 0.5], portrait: { yaw: 2, pitch: 40, distance: 54, target: [0, 0.4, -0.6] } },
  outside: { woods: 0.8 },
  north: 360 - AWAY,
  sky: { day: ['#3f93d8', '#e3f2f2'], night: ['#122348', '#7f7fa6'] },
  build(world) {
    const { kit, root, every, night, locate } = world
    kit.island(root, { r: R, top: kit.water('#1c66a6', '#6fc3e4'), soil: '#8a5a48', rock: '#7d6a66' })
    let net!: ReturnType<typeof network>, e4!: Road, nord!: Road, norr!: Road, kop!: Road
    const land = makeLand(kit, root, [site(SPOT.crack, 0.95, 1.02, 0.7), site(SPOT.cave, 1.15, 0.34, 0.55), site(SPOT.chapel, 0.72, 0.3, 0.35), site([SPOT.light[0], SPOT.light[1] + 0.05], 0.68, 0.8, 0.2), site([SPOT.moving[0] - 0.12, SPOT.moving[1] - 0.2], 0.72, 0.1, 0.3), site([SPOT.chapel[0] - 1.4, SPOT.chapel[1] + 0.12], 0.62, 0.17, 0.25), site([SPOT.chapel[0] + 1.45, SPOT.chapel[1] - 0.12], 0.6, 0.17, 0.25), site(SPOT.trysunda, 0.8, 0.22, 0.35), site([TX + 0.66, TZ + 0.0], 0.36, 0.16, 0.2), site([TX - 0.72, TZ - 0.05], 0.42, 0.16, 0.25), site([SPOT.beard[0], SPOT.beard[1] + 1], 0.6, 0.9, 0.6), site(SPOT.beard, 0.8, 1.0, 0.6)], (n) => { net = n; e4 = n.lay(ROADS.e4, 0.11); nord = n.lay(ROADS.nord, 0.085, e4); norr = n.lay(ROADS.norr, 0.08, nord); kop = n.lay(ROADS.kop, 0.08, e4) })
    const { height, free, under } = land
    locate((lat, lon) => { const [x, z] = at(lat, lon); return V(x, Math.max(0, height(x, z)), z) })
    for (const r of [e4, nord, norr, kop]) net.draw(kit, root, r, r === e4 ? '#66686f' : '#7a7774')
    const stage: Stage = { ...world, land }; sights(stage); secrets(stage)

    // ---------- what is taken already ----------
    const taken: [x: number, z: number, r: number][] = [[...SPOT.crack, 1.25], [SPOT.crack[0], SPOT.crack[1] + 1.35, 0.6], [...SPOT.cave, 1.3], [SPOT.cave[0] + 0.75, SPOT.cave[1] + 1.35, 0.8], [...SPOT.chapel, 0.84], [SPOT.chapel[0] - 0.2, SPOT.chapel[1] + 0.7, 0.4], [...SPOT.light, 0.62], [...SPOT.trysunda, 0.95], [...SPOT.moving, 1.15], [...SPOT.beard, 0.95], [SPOT.beard[0], SPOT.beard[1] + 1, 0.95], [SPOT.beard[0], SPOT.beard[1] + 1.9, 0.6], [SPOT.cave[0] + 1.2, SPOT.cave[1] + 1.9, 0.7]]
    const clear = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.35 && height(x, z) > 0.085 && free(x, z) > r + 0.03 && taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
    const sea = (x: number, z: number, r: number) => { for (let a = 0; a < 6; a++) if (height(x + Math.cos(a) * r, z + Math.sin(a) * r) > -0.02) return false; return height(x, z) < -0.02 }
    const roofs = eaves(), house = (x: number, z: number, turn: number, i: number, wall?: string) => { const [y, low] = under(x, z, 0.3, 0.4, turn); if (y - low > 0.13 || low < 0.05 || !roofs(x, z, 0.24, 0.34, turn)) return false; kit.box(root, '#a39a8f', 0.25, y - low + 0.05, 0.35, x, low - 0.045, z).rotation.y = turn; home(kit, root, wall ? 'ochre' : i % 9 === 4 ? 'ochre' : i % 7 === 5 ? 'shed' : 'falu', x, z, { y: y + 0.005, turn, i, chimney: i % 3 === 0, ...(wall ? { wall } : {}) }); taken.push([x, z, 0.29]); if (i % 2 === 0) kit.halo(root, '#ffc070', 0.62, x + 0.16, y + 0.12, z + 0.2, { strength: 0.85 }); return true }
    /** `n` houses around a spot, the nearest first; along the shore they look at the water. */
    const village = ([x0, z0]: P2, n: number, r: number, turn: number, seed: number, flat = 1) => { let k = 0; for (let i = 0; i < 300 && k < n; i++) { const a = i * 2.4 + seed, d = r * Math.sqrt(i / 300), x = x0 + Math.cos(a) * d, z = z0 + Math.sin(a) * d * flat; if (clear(x, z, 0.28) && house(x, z, turn + (dice(i, seed) > 0.7 ? Math.PI / 2 : 0) + 0.15 * (dice(i, 4) - 0.5), i + seed, i % 11 === 3 ? '#f3efe2' : undefined)) k++ } }
    /** Boathouses with their feet in the water, and here and there a jetty with a boat. */
    const quay = ([x0, z0]: P2, n: number, r: number, seed: number, red = 0.5) => {
      const put: P2[] = []; for (let i = 0; i < 900 && put.length < n; i++) {
        const x = x0 + (dice(i, seed) - 0.5) * 2 * r, z = z0 + (dice(i, seed + 1) - 0.5) * 2 * r, y = height(x, z); if (y < 0.06 || y > 0.3 || Math.hypot(x, z) > R - 0.5 || free(x, z) < 0.15 || put.some(([a, b]) => Math.hypot(a - x, b - z) < 0.48) || taken.some(([a, b, c]) => Math.hypot(a - x, b - z) < c + 0.12)) continue
        let turn = 0, best = 0.2; for (let a = 0; a < 16; a++) { const q = (a / 16) * Math.PI * 2, d = [0.15, 0.2, 0.25, 0.3].find((d) => height(x + Math.sin(q) * d, z + Math.cos(q) * d) < 0); if (d && d < best + 0.06 && height(x + Math.sin(q) * 0.8, z + Math.cos(q) * 0.8) < -0.02 && height(x - Math.sin(q) * 0.2, z - Math.cos(q) * 0.2) > 0.05) { best = d; turn = q } } const [hi, lo] = under(x, z, 0.2, 0.3, turn); if ((best === 0.2 && !turn) || hi - lo > 0.16 || !roofs(x, z, 0.2, 0.28, turn)) continue
        put.push([x, z]); taken.push([x, z, 0.2]); const top = Math.max(0.075, hi - 0.03)
        if (dice(i, seed + 2) < red) home(kit, root, 'shed', x, z, { y: top, turn, i, w: 0.2, d: 0.28, h: 0.15 }); else boathouse(kit, root, x, top, z, turn, i, 0.78)
        kit.box(root, '#8b857c', 0.2, top + 0.1, 0.28, x, -0.1, z).rotation.y = turn
        if (put.length % 2) { // and on it somebody who has no plans
          { const g = kit.group(root, x + Math.sin(turn) * 0.16, 0, z + Math.cos(turn) * 0.16); g.rotation.y = turn; if (put.length % 3 !== 0) { const p = kit.person(g, -0.01, 0.1, 0.27, { coat: ['#e8c23c', '#3f78b5', '#d8573c', '#f2efe6'][i % 4], size: 0.34, hat: i % 2 ? '#e6c25a' : undefined, turn: 0.4 - dice(i, 9) }), rod = kit.live(p.armR, 0.02, -0.14, 0); kit.rod(rod, '#5a4632', [0, 0, 0], [0.02, -0.16, 0.5], 0.006); p.armR.rotation.x = -1.4; every((t) => { p.armR.rotation.x = -1.4 - 0.1 * Math.max(0, Math.sin(t * 0.8 + i)); p.head.rotation.y = 0.5 * Math.sin(t * 0.4 + i) }) } }
          const g = kit.group(root, x + Math.sin(turn) * 0.16, 0, z + Math.cos(turn) * 0.16); g.rotation.y = turn; jetty(kit, g, 0.36, 0.08); if (sea(x + Math.sin(turn) * 0.42 + Math.cos(turn) * 0.14, z + Math.cos(turn) * 0.42 - Math.sin(turn) * 0.14, 0.1)) { const b = put.length % 4 === 1 ? yacht(kit, g, 0.3, '#ffffff', true) : rowboat(kit, g, ['#c8402f', '#f2efe6', '#3f78b5'][i % 3], 0.3); b.position.set(0.13, put.length % 4 === 1 ? 0.01 : -0.005, 0.24); b.rotation.y = -Math.PI / 2; every((t) => { b.rotation.x = 0.04 * Math.sin(t * 1.3 + i); b.position.y = 0.006 * Math.sin(t * 1.6 + i) }) } }
      } }

    // ---------- the villages ----------
    // The street of Ulvöhamn, all of it along the water, and the gardens of Trysunda around the bay.
    quay([SPOT.chapel[0] + 0.1, 4.3], 7, 2.1, 5, 0.65)
    for (const [dx, dz, t] of [[-1.05, 0.34, 0.1], [-1.48, 0.42, 0], [-1.9, 0.36, -0.1], [-1.12, -0.12, 0.2], [-1.56, -0.04, 0], [-1.96, -0.08, 0.1], [1.22, 0.1, 0], [1.7, 0.04, 0.2], [1.88, -0.06, 0.3], [1.3, -0.38, 0.1], [1.78, -0.42, 0.2], [1.95, -0.5, 0.3]]) { const [x, z] = [SPOT.chapel[0] + dx, SPOT.chapel[1] + dz]; if (clear(x, z, 0.17)) house(x, z, t, Math.round(dx * 10 + 40), dx === -1.48 || dx === 1.7 ? '#e9c46a' : undefined) }
        for (const [dx, dz, t] of [[0.62, -0.2, -1.4], [0.64, 0.2, -1.6], [-0.62, -0.24, 1.5], [-0.62, 0.14, 1.6], [0.95, 0.0, -1.5], [-1.02, 0, 1.5]]) if (clear(TX + dx, TZ + dz, 0.1)) house(TX + dx, TZ + dz, t, Math.round(dx * 13 + 21), dx > 0.9 ? '#f3efe2' : undefined)
    quay([TX, TZ], 9, 1, 21, 0.9)
    { // The church of Nordingrå, white, in the middle of the fields.
      const [x, z] = [-14.1, 2.05], y = under(x, z, 0.4, 0.7, 0.4)[0], g = kit.group(root, x, y - 0.02, z); g.rotation.y = 0.4; kit.box(g, '#a39a8f', 0.38, 0.12, 0.72, 0, -0.1, 0.03); kit.box(g, '#fbf8ee', 0.34, 0.26, 0.56, 0, 0, -0.06); const loft = kit.group(g, 0, 0.26, -0.06); kit.cut(loft, '#fbf8ee', [[-0.17, 0], [0.17, 0], [0, 0.17]], 0.56); for (const s of [-1, 1]) { const r = kit.box(loft, '#3f4248', 0.27, 0.02, 0.62, s * 0.098, 0.078, 0); r.rotation.z = -s * 0.785 } for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { kit.box(g, kit.window, 0.012, 0.12, 0.05, s * 0.171, 0.07, -0.24 + i * 0.17) } kit.box(g, '#fbf8ee', 0.2, 0.46, 0.2, 0, 0, 0.31); kit.lathe(g, '#3f4248', [[0.15, 0], [0.12, 0.05], [0.05, 0.09], [0.05, 0.13], [0.06, 0.13], [0.025, 0.2], [0, 0.34]], 0, 0.46, 0.31, 8); kit.box(g, '#3a2c26', 0.08, 0.13, 0.01, 0, 0, 0.412); taken.push([x, z, 0.5])
    }
    village([-14.5, 2.9], 8, 1.4, 0.4, 3); village([-5.75, -6.75], 9, 1.25, 0.2, 7); village([-13.55, -6.75], 9, 1.3, 0.7, 11); village([8.9, -10.2], 12, 1.4, 0.3, 17); village([-5.9, 1.5], 8, 1.4, 0.5, 29); village([-11.6, 10.4], 6, 0.9, 0.5, 37); village([-3.1, 4.7], 6, 0.9, 0.3, 41); village([-14.2, 9.8], 5, 0.9, 0.2, 43)
    quay([-11.29, 10.75], 7, 0.7, 51, 0.8); quay([-3.0, 5.0], 7, 0.8, 57, 0.85); quay([-14.2, 10.2], 5, 0.8, 61, 0.6); quay([9.4, -9.9], 5, 0.9, 67, 0.5); quay([-5.3, 1.3], 5, 1.2, 71, 0.7)
    // Farms where the ground is low and level.
    for (let i = 0, k = 0; i < 900 && k < 26; i++) { const x = (dice(i, 61) - 0.5) * 2 * R, z = (dice(i, 62) - 0.5) * 2 * R; if (Math.hypot(x, z) < R - 0.8 && height(x, z) < 0.42 && free(x, z) < 1 && clear(x, z, 0.45) && house(x, z, dice(i, 63) * 3, i)) { k++; const [a, b] = [x + 0.38, z + 0.1]; if (clear(a, b, 0.14)) house(a, b, dice(i, 63) * 3 + 1.5, 5) } }
    // Hay on racks, as it still hangs here and there.
    for (let i = 0, k = 0; i < 1500 && k < 22; i++) { const x = (dice(i, 71) - 0.5) * 2 * R, z = (dice(i, 72) - 0.5) * 2 * R, y = height(x, z); if (y > 0.45 || !clear(x, z, 0.24) || !land.level(x, z, 0.2, 0.1)) continue; const g = kit.group(root, x, y - 0.01, z); g.rotation.y = 0.4 + dice(i, 3); for (const s of [-1, 0, 1]) kit.rod(g, '#8a6a4c', [s * 0.17, 0, 0], [s * 0.17, 0.17, 0], 0.008); kit.box(g, ['#c9bd62', '#b8b456', '#d6c878'][i % 3], 0.4, 0.11, 0.05, 0, 0.045, 0); kit.box(g, '#d9cd84', 0.41, 0.03, 0.035, 0, 0.145, 0); taken.push([x, z, 0.24]); k++ }

    // ---------- forest: dark spruce where there is soil, pines where there is none ----------
    const FLEET: [P2[], string, number][] = [[[[-8, 7.4], [-5.5, 9.4], [-2.5, 9], [-3.6, 6.9]], '#ffffff', 0.62], [[[0, 7.2], [2.6, 8.6], [5.4, 7.6], [2.4, 6.6]], '#24507f', 0.58], [[[8, 7], [11.5, 8], [12.6, 5.6], [9.4, 5.4]], '#ffffff', 0.66], [[[-7.6, 13.4], [-4.6, 14.6], [-2.6, 12.6], [-5.6, 11.4]], '#a8322a', 0.6], [[[8.4, 11.6], [11, 12], [12.4, 9.8], [9.4, 9.6]], '#ffffff', 0.6], [[[-0.6, -3.4], [0.2, -0.2], [2.4, 1.6], [2.2, -1.2], [1.8, -3.8]], '#ffffff', 0.5], [[[14.2, 2], [15.8, 3.6], [16.2, 1.4]], '#ffffff', 0.56], [[[-3, 1.2], [-1.2, 3], [0.6, 3.6], [-0.6, 0.6]], '#ffffff', 0.5], [[[9.4, -4.6], [10.4, -2.8], [12, -2.6], [11.2, -4.8]], '#ffffff', 0.52], [[[6.2, 15.9], [9.4, 15], [11, 13.2], [8.2, 13.6]], '#ffffff', 0.62]]
    // No branches out over the water where somebody comes sailing.
    const wakes = FLEET.flatMap(([l]) => new T.CatmullRomCurve3(l.map(([x, z]) => V(x, 0, z)), true, 'centripetal').getSpacedPoints(60))
    const cells = new Map<string, P2[]>(), near = (x: number, z: number, r: number) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [a, b] of cells.get(`${Math.floor(x * 3) + i},${Math.floor(z * 3) + j}`) ?? []) if (Math.hypot(a - x, b - z) < r) return true; return false }
    let n = 0; for (let i = 0; i < 24000 && n < 2300; i++) {
      const x = (dice(i, 3) - 0.5) * 2 * R, z = (dice(i, 8) - 0.5) * 2 * R, y = height(x, z); if (y < 0.12 || !clear(x, z, 0.08) || free(x, z) < 0.21 || wakes.some((p) => Math.abs(p.x - x) < 0.34 && Math.abs(p.z - z) < 0.34)) continue
      const steep = land.level(x, z, 0.12, 0.16) ? 0 : land.level(x, z, 0.12, 0.3) ? 1 : 2; if (steep === 2 || (steep === 1 && dice(i, 5) > 0.45)) continue
      const wood = 0.55 + 0.3 * Math.sin(x * 1.1 + 1.3 * Math.sin(z * 0.8)) + 0.25 * Math.sin(z * 1.5 - x * 0.5); if (y < 0.42 && dice(i, 6) > wood * 0.45) continue; if (y > 1.55 && dice(i, 6) > 0.62) continue
      if (near(x, z, 0.21)) continue; const key = `${Math.floor(x * 3)},${Math.floor(z * 3)}`, l = cells.get(key); if (l) l.push([x, z]); else cells.set(key, [[x, z]])
      const h = 0.36 + 0.2 * dice(i, 7); if (y < 0.2 || (y > 1.3 && i % 3) || steep === 1) pine(kit, root, x, z, h * 0.95, y - 0.02, i); else spruce(kit, root, x, z, h * 1.05, y - 0.03, i); n++
    }
    // Högbonden has a wood of its own, behind the house.
    for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.22 + 0.42 * Math.sqrt(i / 34), x = SPOT.light[0] + Math.cos(a) * r * 1.1, z = SPOT.light[1] - 0.3 + Math.sin(a) * r * 0.75; if (z < SPOT.light[1] - 0.24 && height(x, z) > 0.4) pine(kit, root, x, z, 0.24 + 0.08 * dice(i, 1), height(x, z) - 0.02, i) }
    const stone = new T.IcosahedronGeometry(1, 0); for (let i = 0, k = 0; i < 6000 && k < 260; i++) { const x = (dice(i, 13) - 0.5) * 2 * R, z = (dice(i, 18) - 0.5) * 2 * R, y = height(x, z); if (y < 0.07 || (y > 0.16 && y < 1.4) || !clear(x, z, 0.05)) continue; const s = 0.035 + 0.06 * dice(i, 14), m = kit.mesh(root, stone, ['#c98872', '#b9705a', '#dcae97'][i % 3], x, y + s * 0.15, z); m.scale.set(s, s * 0.65, s * 0.85); m.rotation.y = i; k++ }

    // ---------- the road ----------
    const inn = net.lane([e4, 0, 1]), out = net.lane([e4, 1, 0]), down = net.lane([nord, 0, 1]), up = net.lane([nord, 1, 0]), EVERY = 84
    const lorry = (color: string) => { const g = kit.live(root); g.name = 'vehicle lorry'; kit.box(g, color, 0.09, 0.13, 0.11, 0.2, 0.03, 0); kit.box(g, '#33405a', 0.02, 0.045, 0.1, 0.238, 0.095, 0); kit.box(g, '#4a4f57', 0.42, 0.025, 0.08, 0, 0.025, 0); for (const y of [0, 1]) for (const z of [-1, 0, 1]) if (!(y && z)) kit.rod(g, '#b98a5c', [-0.2, 0.072 + y * 0.036, z * 0.034], [0.12, 0.072 + y * 0.036, z * 0.034], 0.019); for (const x of [-0.15, -0.07, 0.18]) for (const z of [-0.045, 0.045]) kit.ball(g, '#22202b', 0.024, x, 0.024, z, 0.024, 0.012); return g }
    const cars = ([[inn, '#d8573c', 0], [inn, '#e9ebec', 9], [inn, 'camper', 19], [inn, '#3b4a5c', 28], [inn, 'lorry', 41], [inn, '#f0c24a', 55], [inn, '#6f9a6b', 68], [out, '#4f7fa8', 5], [out, 'camper', 17], [out, '#c9ccd0', 26], [out, '#a8402f', 39], [out, '#eef0ee', 52], [out, 'lorry', 62], [out, '#2f3440', 75], [down, '#c8402f', 3], [down, 'camper', 44], [up, '#e9ebec', 20], [up, '#3f78b5', 60]] as [Lane, string, number][]).map(([l, c, from]) => ({ g: c === 'camper' ? camper(kit, root) : c === 'lorry' ? lorry('#3f7a5c') : smallCar(kit, root, c, 0.42), l, from, size: c === 'camper' ? 0.68 : 1 }))
    every((t) => { for (const { g, l, from, size } of cars) { const s = ((t + from) % EVERY) * 0.62, end = l.at(-1)!.s; g.visible = s < end; if (g.visible) { drive(g, l, s); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, end - s), 0, 0.3))); /* Room for two on a narrow road. */ g.scale.z *= 0.84 } } })

    // ---------- the sea, which is the real main road here ----------
    const sail = (b: T.Object3D, pts: P2[], v: number, k0: number, roll = 0.05, y0 = 0.015) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)), true, 'centripetal'); b.userData.route = c; every((t) => { const k = (k0 + t * v) % 1, p = c.getPointAt(k), d = c.getTangentAt(k); b.position.set(p.x, y0 + 0.008 * Math.sin(t * 1.7 + k0 * 20), p.z); b.rotation.set(roll * Math.sin(t * 0.9 + k0 * 9) + (roll > 0.05 ? 0.1 : 0), -Math.atan2(d.z, d.x), 0, 'YXZ') }) }
    sail(ferry(kit, root, 0.66), [[9.9, -8.9], [11.6, -6.6], [13.6, -4.4], [14.3, -2.2], [14.9, -0.2], [13, 2.4], [9.6, 3.9], [7.2, 4.75], [5.6, 4.9], [4.4, 4.85], [3.1, 5.2], [2, 4.4], [2.1, 2], [4, -1.2], [6.2, -3.6], [8.6, -6.4]], 0.0085, 0.42, 0.02)
    sail(kit.boat(root, 0, 0, { color: '#2f6fae', len: 0.46, cabin: '#ffffff' }), [[-10.7, 11], [-9.9, 11], [-9.55, 12.1], [-9.8, 13.3], [-10.9, 13.85], [-11.95, 13.3], [-12.1, 12.4], [-11.5, 11.5]], 0.012, 0.1)
    FLEET.forEach(([pts, hull, len], i) => sail(yacht(kit, root, len, hull), pts, 0.009 + 0.003 * dice(i, 1), dice(i, 2), 0.07))
    // Kayaks, one behind the other, all looking at the same thing.
    for (let i = 0; i < 4; i++) { const c = ['#e8c23c', '#e0452f', '#e8c23c', '#3f9a8a'][i], b = kit.live(root); kit.ball(b, c, 0.17, 0, 0.012, 0, 0.026, 0.032); const p = kit.person(b, -0.01, -0.03, 0, { coat: ['#d8573c', '#3f78b5', '#e2a93a', '#c8402f'][i], size: 0.36, turn: Math.PI / 2 }); p.legL.visible = p.legR.visible = false; const oar = kit.live(b, 0.035, 0.075, 0); kit.rod(oar, '#3a3036', [0, 0, -0.12], [0, 0, 0.12], 0.004); for (const s of [-1, 1]) kit.box(oar, '#ffffff', 0.024, 0.004, 0.05, 0, 0, s * 0.13); p.armL.rotation.x = p.armR.rotation.x = -1.1; every((t) => { oar.rotation.x = 0.5 * Math.sin(t * 3 + i * 0.7) }); sail(b, [[5.6, 6.1], [6.8, 5.7], [7.8, 4.5], [8.6, 3.6], [9.6, 3.5], [9.6, 4.6], [8.2, 6], [6.6, 6.8]], 0.006, 0.36 - i * 0.026, 0.03, 0.01) }
    // A fishing boat, with everybody who hopes for something behind it.
    { const b = kit.boat(root, 0, 0, { color: '#f2efe6', len: 0.6, cabin: '#c8402f' }), pts: P2[] = [[-7.4, 10], [-6.4, 11], [-8, 12.4], [-9.1, 14.4], [-8.4, 15.2], [-6.4, 13], [-5, 10.4], [-6.2, 9.4]]; sail(b, pts, 0.011, 0.3); const gulls = Array.from({ length: 5 }, () => kit.gull(root, 0, 0, 0, 0.42)); every((t) => gulls.forEach((g, i) => { const a = t * 1.1 + i * 1.3; g.position.set(b.position.x - Math.cos(b.rotation.y) * 0.45 + 0.3 * Math.cos(a), 0.42 + 0.13 * Math.sin(t * 1.4 + i), b.position.z + Math.sin(b.rotation.y) * 0.45 + 0.3 * Math.sin(a)); g.rotation.y = -a - Math.PI / 2; g.flap(t * 8 + i) })) }
    // The sea eagle has been here longer than any of them.
    { const e = kit.gull(root, 0, 0, 0, 1.15, '#6b5442'); every((t) => { const a = t * 0.17; e.position.set(1.2 + 2.6 * Math.cos(a), 3.3 + 0.2 * Math.sin(t * 0.3), -3.6 + 1.9 * Math.sin(a)); e.rotation.set(0, -a - Math.PI / 2, 0); e.flap(Math.sin(t * 0.5) > 0.6 ? t * 5 : 0.4) }) }
    // Seals.
    for (const [x, z, k] of [[13.2, 11.2, 0], [12.7, 11.6, 2], [-1, 11.2, 4]]) { const s = kit.live(root); kit.ball(s, '#5f666e', 0.06, 0, 0.02, 0, 0.055, 0.05); kit.ball(s, '#79818a', 0.03, 0.045, 0.012, 0, 0.022, 0.028); for (const q of [-1, 1]) kit.ball(s, '#15161b', 0.008, 0.045, 0.04, q * 0.022); every((t) => { const u = Math.sin(t * 0.5 + k); s.position.set(x, -0.09 + 0.1 * ramp(u, -0.2, 0.2), z); s.rotation.y = 1.2 * Math.sin(t * 0.23 + k) - 1.2; s.visible = u > -0.2 }) }
    for (const [x0, z0] of [[TX + 0.9, TZ - 0.4], [SPOT.chapel[0] + 1.5, SPOT.chapel[1]]]) for (let i = 0; i < 200; i++) { const x = x0 + Math.cos(i * 2.4) * 0.05 * Math.sqrt(i), z = z0 + Math.sin(i * 2.4) * 0.05 * Math.sqrt(i); if (clear(x, z, 0.02) && height(x, z) > 0.12) { flag(kit, root, x, height(x, z) - 0.01, z, 0.55); taken.push([x, z, 0.1]); break } }
    flag(kit, root, SPOT.light[0] - 0.62, height(SPOT.light[0] - 0.62, SPOT.light[1] - 0.12), SPOT.light[1] - 0.12, 0.42).rotation.y = Math.PI
    // By night the lighthouse goes round.
    { const [lx, lz] = SPOT.light, g = kit.live(root, lx + 0.42, 0.8 + 0.03 + 0.66, lz - 0.13), m = new T.MeshBasicMaterial({ color: '#ffffff', vertexColors: true, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending }), cone = new T.ConeGeometry(0.42, 4.2, 18, 8, true).rotateZ(Math.PI / 2).translate(2.1, 0, 0), far = cone.getAttribute('position'), c = kit.mesh(g, cone.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: far.count }, (_, i) => { const k = Math.max(0, 1 - far.getX(i) / 4.2) ** 1.4; return [k, 0.9 * k, 0.66 * k] }).flat(), 3)), m); c.castShadow = false; c.userData.keep = true; every((t) => { const k = night(); g.visible = k > 0.02; m.opacity = 0.35 * k; g.rotation.y = t * 0.5 }) }
    for (const [x, y, z, s] of [[-13, 6.2, -11.5, 1.3], [-6, 7, -15.5, 1.1], [9.5, 6.4, -14.5, 1.25], [15.5, 5.4, -8.5, 0.9]]) { const c = kit.cloud(root, x, y, z, s, '#ffffff'); every((t) => { c.position.x = x + 0.6 * Math.sin(t * 0.04 + z) }) }
  },
})

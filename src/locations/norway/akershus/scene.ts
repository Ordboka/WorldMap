import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import type { P2, P3 } from '@/engine/kit'
import type { Cue } from '@/engine/party'
import { onRails, type Rail } from '@/engine/lane'
import * as vehicles from '@/locations/norway/vehicles'
import { home as flats } from '../home'
import { BOOM_TURN, ground, RIM, type Site } from './land'
import place from './location'
import { artHouse, capital, carriage, manor, maudHull, steamer, stove, terminal, timber } from './models'
import { doll, face, limb, show } from './parts'
import { drive } from './ways'
import * as ships from '../ships'
import { airliner } from '@/locations/norway/air'

/** What needs level ground: where, and how many units around it. */
const SITES: Record<string, Site> = {
  acre: [59.985, 11.412, 1.05], drobak: [59.66, 10.675, 0.6], lawn: [59.9293, 10.594, 0.62],
  eidsvoll: [60.296, 11.175, 1.35, 1.65], airport: [60.196, 11.08, 1.9, 2.3],mound: [60.108, 11.11, 0.8], kjeller: [59.995, 10.995, 1], fetsund: [59.945, 11.23, 0.6, 0.8], boom: [59.922, 11.168, 0.95], ski: [59.72, 10.905, 0, 0.7],
  park: [59.737, 10.773, 1.25], works: [59.945, 10.475, 1, 1.3], henie: [59.893, 10.545, 0.65], villa: [59.79, 10.768, 0.6, 0.9], den: [59.862, 10.975, 0.7], vollen: [59.802, 10.45, 0.7, 0.8],lillestrom: [59.95, 11.09, 0, 0.6],
  jessheim: [60.145, 11.31, 0, 0.4], asker: [59.835, 10.41, 0, 0.5], arnes: [60.115, 11.52, 0, 0.5], bjork: [59.88, 11.56, 0, 0.5], sandvika: [59.905, 10.49, 0, 0.3],
}
/** Where nothing is built or planted, in units: x, z, how wide. The delta, the elks, a flat with a view, golf, the runways' ends, and last the people who watch the parade. */
const KEEP: [x: number, z: number, r: number][] = [[1.86, 4.82, 1.2], [2.24, 5.93, 1.15], [-5.59, -7.4, 0.3], [-4.94, -7.04, 0.3], [11.74, 0.74, 0.3], [0.05, 3.5, 0.45], [-10.8, 0.1, 0.75], [1.75, -5.0, 0.3], [2.35, -4.3, 0.3], [-0.95, -9.9, 0.3], [-1.1, -10.7, 0.3], [-1.25, -11.6, 0.3], [-0.88, -5.46, 0.4], [-0.06, -9.47, 0.4], [1.74, -4.93, 0.4], [4.25, -11.8, 0.5], [0.6, -5.0, 0.2], [2.35, -8.85, 0.6], [-1.0, 1.25, 0.4], [4.15, -1.6, 0.75], [4.4, -2.5, 0.75], [4.65, -3.4, 0.7], [4.85, -4.3, 0.65], [5.0, -5.2, 0.6], [1.55, -3.05, 0.45]]
const WHITE = '#fbf6ea', BARN = '#b5402f', ROOFS = ['#a8604a', '#7d828c', '#b8705a']

export default defineScene(place, {
  view: { yaw: -7, pitch: 49, distance: 57, target: [-0.6, 0, 1.2], portrait: { yaw: -4, pitch: 56, distance: 74, target: [-0.6, 0, 0] } },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    kit.island(root, { ...RIM, top: kit.water('#256f97', '#7cc6d6'), soil: '#2c6d92', rock: '#69707c' })
    const land = ground(kit, root, SITES, KEEP), { height, ways } = land, V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
    // The trains come out of the tunnel under Oslo, on the side of the capital where they are going.
    { const north: [Rail, P2?, P2?] = [ways.main, [-2.35, 2.72], [4.75, -19.6]], west: [Rail, P2?, P2?] = [ways.main, [-7.2, 3.1], [-14, 8.4]]; for (const id of ['bergen', 'sorland']) waters(id, { lane: onRails([west]), size: 1.8, far: 1.5 }); for (const id of ['dovre', 'roros']) waters(id, { lane: onRails([north]), size: 1.8, far: 1.5 }); waters('stockholm', { lane: onRails([[ways.main, [-2.35, 2.72], [-0.95, 2.15]], [ways.east]]), size: 1.8, far: 1.5 }); waters('gothenburg', { lane: onRails([[ways.ski]]), size: 1.8, far: 1.5 }) }
    locate(land.locate); beyond({ own: land.ours, height: land.height })
    const spot = (lat: number, lon: number) => land.locate(lat, lon), at = (id: keyof typeof SITES) => spot(SITES[id][0], SITES[id][1])
    const stand = (id: keyof typeof SITES) => { const p = at(id); return kit.live(root, p.x, p.y, p.z) }
    const splash = (p: T.Vector3, n = 40) => { sound.hiss({ from: 1500, to: 250, dur: 0.6, vol: 0.2 }); sparks.burst(p, { n, colors: ['#ffffff', '#a9ddec'], up: 2, speed: 1, life: 1 }) }
    const step = (from: number, every: number, n: number, note: number, voice: 'wood' | 'bell' | 'brass' = 'wood', vol = 0.1): Cue[] => Array.from({ length: n }, (_, i) => [from + i * every, () => sound.note(note + (i % 2) * 2, { voice, vol, dur: 0.12 })])

    // ---------- the capital, which is a county of its own ----------
    const oslo = spot(59.913, 10.745), city = kit.group(root, oslo.x, 0, oslo.z)
    const hill = spot(59.964, 10.667); capital(kit, city, (x, z) =>Math.max(0, land.footing(oslo.x + x, oslo.z + z, 0.28, 0.28).low), (x, z) => [[0, 0], [0.12, 0], [-0.12, 0], [0, 0.14], [0, -0.12]].every(([a, b]) => { const u = oslo.x + x + a, v = oslo.z + z + b; return height(u, v) > 0.05 && u < -3.9 && !land.own(u, v) && land.free(u, v) > 0.14 && Math.hypot(u - hill.x, v - hill.z) > 0.6 }))
    const jump =kit.group(root, hill.x, hill.y, hill.z); jump.rotation.y = -0.5
    kit.tube(jump, '#e9e7e1', [[0, 0.95, -0.35], [0, 0.6, -0.15], [0, 0.36, 0.08], [0, 0.3, 0.26]], 0.05); for (const [y, z] of [[0.76, -0.32], [0.38, 0]]) kit.rod(jump, '#cdccc6', [0, -0.05, z], [0, y, z], 0.03)

    // The railways, the E6 and the rivers are in ways.ts. This is the platform in Lillestrøm, between the main line and the one to Kongsvinger.
    { const p = ways.east.at(0.62), g = kit.group(root, p.x + 0.02, p.y - 0.08, p.z - 0.262); g.rotation.y = 0.5; kit.box(g, '#c9c3b7', 0.72, 0.12, 0.09, 0, 0, 0); for (const x of [-0.18, 0.18]) kit.rod(g, '#8b939d', [x, 0.1, 0], [x, 0.29, 0], 0.012); kit.box(g, '#5b6470', 0.56, 0.02, 0.15, 0, 0.29, 0); const stop = kit.group(root); drive(stop, ways.east, 0.06); for (const s of [-1, 1]) kit.rod(stop, '#8b939d', [0, 0, s * 0.08], [0, 0.12, s * 0.08], 0.013); kit.box(stop, '#e2453a', 0.03, 0.05, 0.24, 0, 0.08, 0) }

    // ---------- towns, farms and woods ----------
    // Everybody stands level: on the highest corner of the plot, with a foundation down to the lowest.
    const tints = [WHITE, '#e8c36a', BARN, '#f1e4c8', '#c9d6d2', '#d98a5b', WHITE], { room } = land, level = (x: number, z: number, w: number, d: number, turn: number) => { const { y, low } = land.footing(x, z, w, d, turn); if (y - low > 0.008) kit.box(root, '#a39d92', w, y - low + 0.03, d, x, low - 0.03, z).rotation.y = turn; return y - 0.004 }
    for (const { x, z, turn, i, town, n, big } of land.homes) if (town >= 0) big
      ? kit.block(root, ['#e9dfcc', '#c98c6a', '#d8dcdd', '#b9c7cf'][n], 0.3, 0.3 + 0.16 * dice(i, 4), 0.26, x, z, { y: level(x, z, 0.3, 0.26, 0.2), turn: 0.2 })
      : kit.house(root, tints[Math.floor(dice(i, town + 9) * 6.99)], x, z, { w: 0.24, d: 0.3, h: 0.2, y: level(x, z, 0.24, 0.3, turn), turn, roof: ROOFS[i % 3], chimney: false, door: false })
    // Farms: a red barn, a white house, a flagpole and a tree in the yard.
    for (const { x, z, turn, i, town } of land.homes) if (town < 0) {
      const g = kit.group(root, x, level(x, z, 0.8, 0.7, turn), z); g.rotation.y = turn
      kit.house(g, BARN, -0.25, -0.05, { w: 0.28, d: 0.52, h: 0.22, roof: ROOFS[i % 3], chimney: false, door: false }); kit.box(g, WHITE, 0.12, 0.15, 0.02, -0.25, 0, 0.22); kit.house(g, i % 4 ? WHITE : '#f0d9a0', 0.27, 0.06, { w: 0.22, d: 0.26, h: 0.2, roof: ROOFS[(i + 1) % 3], chimney: false }); kit.tree(g, 0.22, -0.29, 0.36, 0, i % 3 ? '#8fc46a' : '#f3dbe2'); if (i % 2) kit.flag(g, 0.02, 0, 0.34, { h: 0.6 }).scale.setScalar(0.72)
    }
    const START = ways.main.near(4.15, -11.2), stage = ways.main.pts.filter((_, i, all) => { const d = (i / (all.length - 1)) * ways.main.long; return i % 5 === 0 && d > START - 2 && d < START + 9 }), onStage = (x: number, z: number) => stage.some((p) => Math.abs(p.x - x) < 0.8 && z > p.z - 0.3 && z < p.z + 1.5 && Math.abs(p.z + 0.5 - z) < 1.1) // nothing between the old train and its audience
    let trees = 0; const crowns: P2[] = [], roomy = (x: number, z: number) => crowns.every(([a, b]) => Math.hypot(a - x, b - z) > 0.36)
    for (let i = 0; i < 4200 && trees < 520; i++) {
      const x = (dice(i, 21) - 0.5) * 38, z = (dice(i, 22) - 0.5) * 46; if (land.out(x, z) > 23.2 || !land.inner(x, z, 0.26) || land.wet(x, z) || !land.woods(land.metres(x, z), x, z) || !room(x, z, 0.25, 0.2) || onStage(x, z) || !roomy(x, z)) continue
      trees++; crowns.push([x, z]);dice(i, 23) > 0.86 ? kit.tree(root, x, z, 0.42 + 0.2 * dice(i, 24), height(x, z) - 0.03, '#a6d076') : kit.spruce(root, x, z, 0.42 + 0.34 * dice(i, 24), height(x, z) - 0.04, { color: ['#2f6b4a', '#38774f', '#2b6145'][i % 3] })
    }
    for (let i = 0, n = 0; i < 700 && n < 46; i++) { const x = (dice(i, 31) - 0.5) * 36, z = (dice(i, 32) - 0.5) * 44; if (land.out(x, z) > 23 || !land.inner(x, z, 0.24) || land.wet(x, z) || land.woods(land.metres(x, z), x, z) || !room(x, z, 0.24, 0.22) || onStage(x, z) || !roomy(x, z)) continue; n++; crowns.push([x, z]);kit.tree(root, x, z, 0.36 + 0.16 * dice(i, 33), height(x, z) - 0.02, ['#a6d076', '#8fc46a', '#f6e3e6'][n % 3]) } // birches in new leaf, and fruit trees in flower

    // ---------- everyday traffic ----------
    const set = (to?: vehicles.To, name?: vehicles.Rail) => ([1, -1] as const).map((f) => carriage(kit, root, f, to, name)), size = { len: 0.55, h: 0.15, w: 0.15, y: 0.04 }, train = vehicles.turns(kit, root, every, 3, (['bergen', 'dovre', 'vy', 'sorlandet'] as const).map((name) => vehicles.consist(kit, name, { ...size, to: ['RE11 Skien', 'RE11 Eidsvoll'] })), () => turned), locals = [{ cars: set(['RE20 Malmö C', 'RE20 Oslo S']).map((g) => carries(g, 'gothenburg')), way: ways.ski, from: 0.65, to: ways.ski.long, wait: 9, time: 24 }, { cars: set(undefined, 'sj3000'), way: ways.east, from: 1.05, to: ways.east.long, wait: 31, time: 26 }]
    let turned = false // whether the long train is at one of its ends, and not just in a tunnel
    let steam = false, marching: { parade?: number } = {}, closed = false // the track is busy with something older, or the children of 17 May are on the road
    every(() => { closed = steam || !!marching.parade; marching.parade = Math.max(0, (marching.parade ?? 0) - 1) })
    const shuttle = (t: number, period: number) => { const k = (t / period) % 2; return { k: ramp(k < 1 ? k : 2 - k, 0.03, 0.97), back: k >= 1 } }
    // They turn round inside the hills, or at the platform in Lillestrøm.
    every((t) => {
      const { k } = shuttle(t + 20, 46); turned = k < 0.02 || k > 0.98; train.forEach((c, i) => { drive(c, ways.main, lerp(1.2, ways.main.long, k) - i * 0.58, 0.014); if (closed) c.visible = false })
      for (const { cars, way, from, to, wait, time } of locals) { const s = shuttle(t + wait, time); cars.forEach((c, i) => { drive(c, way, lerp(from, to, s.k) - i * 0.58, 0.014); if (marching.parade) c.visible = false }) }
    })
    const cars = ['#e2453a', '#3fa9e0', '#fbf6ea', '#ffc93c', '#5b7a4a', '#22242e'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    every((t) => cars.forEach((c, i) => { const k = (t * 0.016 + i / 6 + 0.02 * i) % 1, back = i % 2 === 1; drive(c, ways.e6, (back ? 1 - k : k) * ways.e6.long, 0.002, back, 0.08); if (closed) c.visible = false }))
    // The ferry between the city and Nesodden, electric since 2019, and boats for fun.
    const quay = [land.at(59.897, 10.712), land.at(59.878, 10.655)], ferry = ships.nesoddenBoat(kit, kit.live(root), 0.66)
    every((t) => { const { k, back } = shuttle(t, 13); ferry.position.set(lerp(quay[0][0], quay[1][0], k), 0.02, lerp(quay[0][1], quay[1][1], k)); ferry.rotation.y = Math.atan2(-(quay[1][1] - quay[0][1]), quay[1][0] - quay[0][0]) + (back ? Math.PI : 0) })
    const busy: P3[] = [[-9.6, 7.6, 1.9], [-8.76, 6.08, 1.7], [-6.9, 4.1, 1.4]] // the tug with its tow, the ice, the ferry
    const open = (p: T.Vector3) => { for (let i = 0; i < 900; i++) { const x = p.x + Math.cos(i * 2.4) * 0.09 * Math.sqrt(i), z = p.z + Math.sin(i * 2.4) * 0.09 * Math.sqrt(i); if (busy.every(([a, b, r]) => Math.hypot(a - x, b - z) > r) &&[0, 1, 2, 3, 4, 5, 6, 7, 8].every((k) => height(x + 0.55 * Math.cos(k * 0.785) * +(k < 8), z + 0.72 * Math.sin(k * 0.785) * +(k < 8)) < -0.01)) { busy.push([x, z, 1.3]); return V(x, 0, z) } } return p } // the nearest spot with room to sail
    const sails = [[59.72, 10.535], [59.5, 10.545], [59.498, 10.44]].map(([a, b], i) => { const p = open(spot(a, b)), g = kit.boat(root, p.x, p.z, { len: 0.45, cabin: '', color: WHITE }); kit.rod(g, '#8a6a4c', [0.02, 0, 0], [0.02, 0.62, 0], 0.012); kit.cut(g, ['#ffffff', '#ffe3a0', '#ffffff'][i], [[0, 0.1], [0, 0.58], [-0.24, 0.12]], 0.01); kit.cut(g, '#f4f1ea', [[0.04, 0.1], [0.04, 0.5], [0.2, 0.1]], 0.01); return { g, x: p.x, z: p.z } })
    every((t) => sails.forEach(({ g, x, z }, i) => { const a = t * 0.22 + i * 2; g.position.set(x + 0.32 * Math.cos(a), 0.01, z + 0.5 * Math.sin(a)); g.rotation.set(0.12, -a - Math.PI / 2, 0, 'YXZ') }))
    // A tractor on its field, with gulls behind it.
    const acre = at('acre'), tractor = kit.live(root); kit.box(tractor, '#3f8a45', 0.2, 0.09, 0.1, 0.03, 0.07, 0); kit.box(tractor, '#d7eef5', 0.09, 0.1, 0.1, -0.06, 0.14, 0); kit.box(tractor, '#3f8a45', 0.11, 0.015, 0.12, -0.06, 0.24, 0); for (const s of [-1, 1]) { for (const [x, r] of [[-0.07, 0.075], [0.1, 0.045]]) kit.disk(tractor, '#22242e', r, 0.03, x, r, s * 0.075 - 0.015, r, 12).rotation.x = Math.PI / 2 } kit.box(tractor, '#c8553d', 0.06, 0.03, 0.34, -0.2, 0.03, 0)
    const chasers = [0, 1, 2, 3].map(() => kit.gull(root, 0, 0, 0, 0.5))
    // Up one row and down the next, with a half circle at the end of each.
    every((t) => { const go = (v: number, o: T.Object3D, up: number, w = 0) => { const u = v + 60, row = Math.floor(u / 5), k = u % 5, dir = row % 2 ? 1 : -1, lane = (n: number) => (n % 6 < 3 ? n % 6 : 6 - (n % 6)) * 0.3, a = part(k, 4, 5) * Math.PI, over = lane(row + 1) - lane(row), x = acre.x + dir * (k < 4 ? k * 0.4 - 0.8 : 0.8 + 0.15 * Math.sin(a)) + w, z = acre.z - 0.5 + lane(row) + (over * (1 - Math.cos(a))) / 2; o.position.set(x, land.skin(x, z) + up, z); o.rotation.y = Math.atan2(-over * Math.sin(a), 0.3 * dir * Math.cos(a)) }; go(t * 0.8, tractor, 0.02); chasers.forEach((c, i) => { go(t * 0.8 - 0.8 - i * 0.6, c, 0.36 + 0.1 * Math.sin(t * 2 + i), 0.06 * Math.sin(t + i * 2)); c.flap(t * 9 + i * 2) }) })
    // Two elks who own the forest in the north.
    const elks = [[60.2, 10.75, 1], [60.19, 10.785, 0.75], [59.98, 11.68, 1]].map(([a, b, s], i) => {
      const p = spot(a, b), g = kit.live(root, p.x, p.y, p.z), neck = kit.live(g, 0.13, 0.27, 0); g.scale.setScalar(1.1 * s); g.rotation.y = i * 2.1
      kit.ball(g, '#6b4e3a', 0.17, 0, 0.26, 0, 0.09, 0.075); kit.ball(g, '#5b4130', 0.09, 0.09, 0.3, 0, 0.09, 0.07); for (const x of [-0.11, 0.1]) for (const z of [-0.04, 0.04]) kit.rod(g, '#cbbba6', [x, 0, z], [x, 0.22, z], 0.013)
      kit.rod(neck, '#5b4130', [0, 0, 0], [0.09, 0.08, 0], 0.045); kit.ball(neck, '#6b4e3a', 0.075, 0.15, 0.08, 0, 0.038, 0.035); if (!i) for (const s of [-1, 1]) { const h = kit.box(neck, '#d8c39c', 0.09, 0.015, 0.1, 0.09, 0.15, s * 0.1); h.rotation.x = s * -0.5 } return neck
    })
    every((t) => elks.forEach((n, i) => (n.rotation.z = -0.75 * Math.max(0, Math.sin(t * 0.35 + i * 2)))))

    // ---------- small lives: nobody counts these, they are just there ----------
    // A man in Bærum, in the blue stripes of Stabæk, takes the ball around the cones and shoots. In goal stands a woman with a baby on the way: she saves one in three, and claps for the others.
    const lawn: P2 = [-8.75, 2.62], turf = (x: number, z: number) => Math.max(0, height(lawn[0] + x, lawn[1] + z)), player = kit.person(root, 0, 0, 0, { coat: '#1f5fc4', trousers: '#1f5fc4', hair: '#6d4630', size: 0.64 }), ball = kit.live(root)
    for (const l of [player.legL, player.legR]) kit.box(l, '#f0c09a', 0.069, 0.045, 0.079, 0, -0.09, 0) // shorts and long socks
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(player.g, '#14284f', [Math.cos(a) * 0.106, 0.15, Math.sin(a) * 0.106], [Math.cos(a) * 0.08, 0.33, Math.sin(a) * 0.08], 0.013) } // navy stripes
    kit.ball(ball, '#ffffff', 0.03); for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) kit.ball(ball, '#22242e', 0.012, x * 0.022, y * 0.022, z * 0.022)
    for (const x of [-0.24, -0.04, 0.16]) kit.cone(root, '#ff8a2f', 0.022, 0.055, lawn[0] + x, turf(x, 0) - 0.005, lawn[1], 8)
    const GOAL = 0.66, MOUTH = 0.25, BAR = 0.33
    { const x = lawn[0] + GOAL, z = lawn[1], y = Math.max(turf(GOAL, -MOUTH), turf(GOAL, MOUTH)), deep = 0.13, net = '#e9eef0', foot = (s: number): P3 => [x + deep, turf(GOAL + deep, s * MOUTH), z + s * MOUTH]
      for (const s of [-1, 1]) { kit.rod(root, '#ffffff', [x, turf(GOAL, s * MOUTH) - 0.03, z + s * MOUTH], [x, y + BAR, z + s * MOUTH], 0.01); kit.rod(root, '#ffffff', [x, y + BAR, z + s * MOUTH], foot(s), 0.006) }
      kit.rod(root, '#ffffff', [x, y + BAR, z - MOUTH], [x, y + BAR, z + MOUTH], 0.01); kit.rod(root, '#ffffff', foot(-1), foot(1), 0.006)
      const [a, b] = [foot(-1), foot(1)]
      for (let i = 1; i < 8; i++) kit.rod(root, net, [x, y + BAR, z + lerp(-MOUTH, MOUTH, i / 8)], [x + deep, lerp(a[1], b[1], i / 8), z + lerp(-MOUTH, MOUTH, i / 8)], 0.0025)
      for (let i = 1; i < 5; i++) { const k = i / 5; kit.rod(root, net, [x + deep * k, lerp(y + BAR, a[1], k), z - MOUTH], [x + deep * k, lerp(y + BAR, b[1], k), z + MOUTH], 0.0025) } }
    const keeper = kit.person(root, 0, 0, 0, { coat: '#e4577f', trousers: '#2f3550', hair: '#5a3826', size: 0.6, turn: -Math.PI / 2 }), POST = GOAL - 0.07
    kit.ball(keeper.g, '#e4577f', 0.09, 0, 0.215, 0.068, 0.088, 0.092) // the baby
    kit.ball(keeper.head, '#5a3826', 0.034, 0, 0.1, -0.105); kit.rod(keeper.head, '#5a3826', [0, 0.09, -0.115], [0, -0.05, -0.125], 0.026) // a ponytail
    for (const [a, s] of [[keeper.armL, -1], [keeper.armR, 1]] as const) kit.ball(a, '#f7f4e8', 0.037, s * 0.028, -0.15, 0) // gloves
    const slalom = (k: number): P2 => [lerp(-0.42, 0.3, k), 0.085 * Math.sin((k - 0.115) * Math.PI * 3.6) * hold(k, 0, 0.12, 0.88, 1)]
    every((t) => {
      const u = t % 11, n = Math.floor(t / 11) % 3, saved = n === 1, side = n ? 1 : -1, k = part(u, 0.4, 5.6), shot = part(u, 5.7, 6.2), back = ramp(u, 7.4, 10.6), [x, z] = slalom(k), [bx, bz] = slalom(Math.min(1, k + 0.06)), cheer = saved ? 0 : hold(u, 6.2, 6.4, 7.1, 7.4), px = lerp(x, -0.42, back), pz = z + 0.17 * hop(back, 0, 1)
      player.g.position.set(lawn[0] + px, turf(px, pz) + 0.035 * cheer * Math.abs(Math.sin(u * 9)), lawn[1] + pz)
      player.g.rotation.y = u < 5.7 ? Math.atan2(bx - x || 0.01, bz - z) : lerp(Math.PI / 2, -Math.PI / 2, ramp(u, 7.2, 7.5)) + Math.PI * ramp(u, 10.6, 11)
      player.walk(u * 13, (k > 0 && k < 1) || (back > 0 && back < 1) ? 0.75 : 0); if (shot > 0 && shot < 1) player.legR.rotation.x = -1.1 * hop(shot, 0, 1)
      player.armL.rotation.z = -2.6 * cheer; player.armR.rotation.z = 2.6 * cheer
      // The ball runs a little ahead of the feet, into the net or the gloves, back out again, and home under the arm.
      const touch = 0.07 + 0.02 * Math.sin(u * 13), way = player.g.rotation.y, carry = hold(u, 7.3, 7.55, 10.5, 10.75), out = saved ? part(u, 6.85, 7.3) : ramp(u, 6.3, 7.3), end: P3 = saved ? [POST - 0.105, 0.2, 0] : [GOAL + 0.05, 0.03, side * 0.17]
      const [fx, fy, fz] = u >= 10 ? [-0.42 + touch, 0.028, 0] : shot > 0 ? [lerp(lerp(0.37, end[0], shot), 0.38, out), lerp(lerp(0.028, end[1], shot), 0.028, out) + (saved ? 0 : 0.07 * hop(shot, 0, 1)), lerp(end[2] * shot, 0, out)] : [x + touch * Math.sin(way), 0.028, z + touch * Math.cos(way)]
      const qx = lerp(fx, px, carry), qz = lerp(fz, pz - 0.07, carry)
      ball.position.set(lawn[0] + qx, turf(qx, qz) + lerp(fy, 0.14, carry), lawn[1] + qz); ball.rotation.z = -qx * 30
      // She keeps a hand on the baby until it gets serious, and when it is a goal she went the wrong way.
      const ready = hold(u, 4.2, 4.8, 7.4, 8), miss = saved ? 0 : hold(u, 5.75, 6.1, 6.4, 6.8), grab = saved ? hold(u, 5.8, 6.15, 7.1, 7.5) : 0, clap = saved ? 0 : hold(u, 6.7, 6.9, 8.6, 8.9), calm = 1 - Math.max(ready, clap), kz = 0.02 * Math.sin(t * 2.4) * (1 - Math.max(grab, miss)) - side * 0.06 * miss
      keeper.g.position.set(lawn[0] + POST, turf(POST, kz), lawn[1] + kz); keeper.head.rotation.x = 0.12 * ready * (1 - clap)
      const open = ready * (1 - Math.max(grab, clap)), front = Math.max(grab, clap), beat = clap * 0.2 * Math.sin(u * 16)
      keeper.armL.rotation.set(-0.5 * open - 1.5 * front, 0, -0.7 * open * (1 - miss) - (side > 0 ? 1.7 : 0.5) * miss + 0.3 * front + beat - 0.12 * calm)
      keeper.armR.rotation.set(-0.5 * open - 1.5 * front - 1.25 * calm, 0, 0.7 * open * (1 - miss) + (side > 0 ? 0.5 : 1.7) * miss - 0.3 * front - beat - 0.5 * calm)
      keeper.legL.rotation.z = -0.16 * ready; keeper.legR.rotation.z = 0.16 * ready
    })
    // Up in Lommedalen somebody plays golf. Two balls out of three stop right beside the hole.
    { const TEE: P2 = [-10.74, 0.55], HOLE: P2 = [-10.86, -0.32], h = (x: number, z: number) => Math.max(height(x, z), 0), gy = Math.max(...[[0, 0], [0.14, 0], [-0.14, 0], [0, 0.14], [0, -0.14]].map(([a, b]) => h(HOLE[0] + a, HOLE[1] + b))) + 0.012, ty = h(...TEE) + 0.012, way = Math.atan2(HOLE[0] - TEE[0], HOLE[1] - TEE[1])
      kit.disk(root, '#b5e07f', 0.2, 0.06, HOLE[0], gy - 0.06, HOLE[1], 0.19, 20); kit.disk(root, '#2b2f33', 0.02, 0.004, HOLE[0], gy, HOLE[1], 0.02, 12); kit.rod(root, '#fbf6ea', [HOLE[0], gy, HOLE[1]], [HOLE[0], gy + 0.3, HOLE[1]], 0.007); kit.cut(root, '#e2453a', [[0, 0], [0, 0.09], [0.12, 0.045]], 0.006, HOLE[0], gy + 0.205, HOLE[1])
      kit.box(root, '#a9d873', 0.3, 0.05, 0.24, TEE[0], ty - 0.05, TEE[1]).rotation.y = way
      // Stands with the side towards the hole, as golfers do. The club swings across the body.
      const spot0 = kit.group(root, TEE[0], ty, TEE[1]); spot0.rotation.y = way; const golfer = kit.person(spot0, 0.085, 0, 0, { coat: '#4f9ad0', trousers: '#e9dcc0', hair: '#ecc85a', size: 0.48, turn: -Math.PI / 2 }), club = kit.live(golfer.g, 0, 0.3, 0.06); kit.rod(club, '#8b939d', [0, -0.08, 0.02], [0, -0.27, 0.11], 0.008); kit.box(club, '#33394a', 0.05, 0.025, 0.025, 0, -0.285, 0.115)
      // T-shirt and shorts: bare from the elbows and the knees.
      for (const [arm, leg, s] of [[golfer.armL, golfer.legL, -1], [golfer.armR, golfer.legR, 1]] as const) { kit.rod(arm, '#f0c09a', [s * 0.011, -0.058, 0], [s * 0.025, -0.13, 0], 0.031); kit.box(leg, '#f0c09a', 0.069, 0.05, 0.079, 0, -0.135, 0) }
      { const g = kit.group(spot0, 0.2, 0, -0.1); kit.disk(g, '#2f6fa0', 0.028, 0.13, 0, 0, 0, 0.032, 10); for (const x of [-0.012, 0.012]) kit.rod(g, '#c3c9ce', [x, 0.1, 0], [x * 1.6, 0.18, 0], 0.005) } // the bag
      const shot = kit.live(root); kit.ball(shot, '#ffffff', 0.016)
      every((t) => { const n = Math.floor(t / 12), u = t % 12, fly = part(u, 3, 4.5), roll = ramp(u, 4.5, 5.6), good = n % 3 === 2, miss = [0.055, -0.05][n % 2], end = good ? [0, 0] : [miss, 0.035], lx = HOLE[0] - 0.09, lz = HOLE[1] + 0.13
        const back = ramp(u, 1.6, 2.6), through = part(u, 2.8, 3.15), rest = ramp(u, 5.6, 6.6), turn = 1.9 * back - 3.9 * through + 2 * rest // over the shoulder, and through
        club.rotation.z = -turn; golfer.armL.rotation.set(-0.75, 0, 0.35 - 0.6 * turn); golfer.armR.rotation.set(-0.75, 0, -0.35 - 0.6 * turn); golfer.g.rotation.y = -Math.PI / 2 + 0.25 * turn
        const joy = good ? hold(u, 5.8, 6.1, 8, 8.4) : 0, oh = good ? 0 : hold(u, 5.8, 6.3, 8.6, 9.2); golfer.g.position.y = 0.05 * joy * Math.abs(Math.sin(u * 8)); golfer.head.rotation.x = 0.25 * (1 - part(u, 3, 3.3)) + 0.6 * oh
        if (u < 3) shot.position.set(TEE[0], ty + 0.016, TEE[1]); else if (u < 4.5) shot.position.set(lerp(TEE[0], lx, fly), lerp(ty, gy, fly) + 0.016 + 0.5 * hop(fly, 0, 1), lerp(TEE[1], lz, fly)); else shot.position.set(lerp(lx, HOLE[0] + end[0], roll), gy + 0.016 - (good ? 0.05 * part(u, 5.45, 5.6) : 0), lerp(lz, HOLE[1] + end[1], roll))
        shot.visible = (u > 0.5 && u < 9.5) && !(good && u > 5.6) }) }
    // Lillestrøm: up on the first floor two children are deep in a board game, and it takes as long as it takes. The window is at the back: turn the map to find them.
    { const x = 0.05, z = 3.5, { room } = flats(kit, root, '#d9a06a', x, z, { w: 0.6, h: 0.56, d: 0.36, floors: 2, bays: 3, y: height(x, z) - 0.02, turn: Math.PI + 0.1, roof: '#7d828c', floor: 1, view: 0.36, paper: kit.glow('#ffd9a0', '#f3e3c0') })
      kit.box(room, '#8a5f3e', 0.13, 0.012, 0.11, 0, 0.075, -0.075); kit.box(room, '#8a5f3e', 0.03, 0.075, 0.03, 0, 0, -0.075); kit.box(room, '#f7f1dc', 0.1, 0.006, 0.09, 0, 0.087, -0.075)
      for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.box(room, ['#d8432f', '#2f7fc0', '#e9b23b', '#4d9a55'][i % 4], 0.016, 0.003, 0.016, 0.036 * Math.cos(a), 0.093, -0.075 + 0.032 * Math.sin(a)) }
      kit.halo(room, '#ffb85c', 0.5, 0, 0.14, -0.03, { strength: 0.4 })
      const players = [-1, 1].map((s) => { kit.box(room, '#5b7a9a', 0.05, 0.055, 0.06, s * 0.115, 0, -0.075); const q = kit.person(room, s * 0.108, 0.022, -0.066, { coat: s < 0 ? '#e2453a' : '#4d9a55', hair: s < 0 ? '#6d4630' : '#e0b04a', size: 0.31, turn: (-s * Math.PI) / 2 }); q.legL.rotation.x = q.legR.rotation.x = -1.5; return q })
      const pawns = ['#d8432f', '#4d9a55'].map((c) => { const q = kit.live(room); kit.cone(q, c, 0.009, 0.022, 0, 0, 0, 8); kit.ball(q, c, 0.007, 0, 0.022, 0); return q }), die = kit.live(room); kit.box(die, '#ffffff', 0.012, 0.012, 0.012, 0, -0.006, 0)
      every((t) => { const u = t % 5, n = Math.floor(t / 5), who = n % 2, k = ramp(u, 2.2, 3.4), steps = (i: number) => Math.floor((n + 1 - i) / 2) * 3 + (i === who ? 3 * k : 0)
        pawns.forEach((q, i) => { const a = ((steps(i) + i * 5) / 10) * TAU, r = i ? 0.027 : 0.039; q.position.set(r * Math.cos(a), 0.095 + (i === who ? 0.012 * Math.abs(Math.sin(k * Math.PI * 3)) : 0), -0.075 + r * Math.sin(a)) })
        const roll = part(u, 0.6, 1.3); die.position.set((who ? 1 : -1) * lerp(0.05, 0.004, roll), 0.101 + 0.03 * Math.abs(Math.sin(roll * Math.PI * 2)) * (1 - roll), -0.07); die.rotation.set(roll * TAU, 0, roll * TAU)
        players.forEach((q, i) => { const on = i === who ? hold(u, 0.2, 0.6, 3.4, 3.8) : 0; q.armL.rotation.x = -0.5 - 0.8 * on; q.armR.rotation.x = -0.5; q.head.rotation.x = 0.3 + 0.1 * Math.sin(t * 1.3 + i * 2) }) })
    }

    // ---------- Eidsvoll House ----------
    const home = stand('eidsvoll'), house = manor(kit, home); home.rotation.y = 0.12; marching = home.userData
    kit.disk(home, '#d9cdb4', 0.62, 0.02, 0, 0, 1.25, 0.62, 28); kit.disk(home, '#9ccb6b', 0.36, 0.03, 0, 0, 1.25, 0.36, 24); kit.flag(home, -1.32, 0, 1.8, { h: 0.9 }) // the round lawn in front of the door
    for (const [x, z] of [[-1.55, 0.25], [-1.5, -0.5], [-1.68, 0.95]]) kit.tree(home, x, z, 0.75, 0, '#8fc46a')
    const COATS = ['#2f3a5c', '#5a3a34', '#33473a', '#22242e', '#6a5a3c', '#44305a'], hall = kit.live(home), men = Array.from({ length: 13 }, (_, i) => { const g = doll(kit, hall, COATS[i % 6], { trousers: i % 2 ? '#e9e2d0' : '#4a4658', hair: ['#8a8f98', '#6d4630', '#d9c9a0', '#3a2a24'][i % 4] }); kit.box(g, '#f7f3ea', 0.05, 0.08, 0.02, 0, 0.27, 0.085); return g })
    const cook = doll(kit, hall, '#7a8fa8', { skirt: '#5a6a80', hair: '#fbf6ea' }), pot = kit.live(cook, 0, 0.24, 0.17); kit.disk(pot, '#3a3c44', 0.09, 0.08, 0, 0, 0, 0.1, 12); kit.ball(pot, '#c9a56a', 0.09, 0, 0.08, 0, 0.03); kit.box(cook, '#fbf6ea', 0.12, 0.14, 0.02, 0, 0.1, 0.11)
    const seatAt = (i: number): P3 => { const row = i < 6 ? 0 : 1, n = row ? 7 : 6, k = row ? i - 6 : i; return [(k - (n - 1) / 2) * 0.27, 0.1, row ? -0.33 : -0.05] }
    for (const z of [-0.1, -0.38]) kit.box(home, '#8a5f3e', 1.8, 0.05, 0.07, 0, 0.1, z)
    const roll = kit.live(hall); kit.box(roll, '#fff4d6', 0.34, 0.42, 0.02, 0, 0, 0)
    for (let i = 0; i < 6; i++) kit.box(roll, '#6a6470', i === 5 ? 0.12 : 0.26, 0.012, 0.024, i === 5 ? -0.06 : 0, 0.34 - i * 0.045, 0); for (let i = 0; i < 4; i++) kit.disk(roll, '#c8372d', 0.022, 0.026, -0.11 + i * 0.075, 0.05, 0, 0.022, 10).rotation.x = Math.PI / 2
    const MEALS = [1.5, 3.2, 4.9]
    act('eidsvoll', home, {
      seconds: 10.5, focus: 0.088, look: [0, 0.6, 0.4], photo: 7.8, walk: [[0, 7, 21, 1], [6.4, 7, 21, 1], [7.6, 4, 22, 0.94], [10.5, 7, 21, 1]],
      cues: [[0.3, () => sound.glide(260, 420, { dur: 0.7, vol: 0.05, type: 'sawtooth' })], ...MEALS.flatMap((s, i): Cue[] => [[s, () => sound.tune('67:.4 71:.4 74', { bpm: 260, voice: 'bell', vol: 0.09 })], [s + 0.75, () => sound.glide(190 - i * 20, 110 - i * 15, { dur: 0.6, vol: 0.05 + i * 0.02, type: 'sawtooth' })]]), [6.7, () => sound.hiss({ from: 3000, to: 1800, dur: 0.5, vol: 0.1 })], [7.3, () => sound.note(43, { voice: 'wood', vol: 0.25 })], [7.6, () => sound.tune('67:.5 72:.5 76:.5 79:2', { bpm: 220, voice: 'brass', vol: 0.1 })], [9.7, () => sound.glide(420, 260, { dur: 0.6, vol: 0.05, type: 'sawtooth' })]],
      play(t) {
        // Six weeks in one house. Every day the same dinner. And then, on 17 May, it is done.
        house.open(hold(t, 0.2, 1.1, 9.6, 10.4)); hall.visible = t > 0
        const meal = MEALS.findIndex((s) => t > s && t < s + 1.6), k = meal < 0 ? 0 : part(t, MEALS[meal], MEALS[meal] + 1.6), cheer = hold(t, 7.5, 7.8, 9.2, 9.5)
        cook.visible = meal >= 0; cook.scale.setScalar(0.6); cook.position.set(lerp(-1.25, 1.25, k), 0.1 + 0.02 * Math.abs(Math.sin(t * 14)), 0.32); face(cook, 1, k > 0.3 && k < 0.7 ? 1.4 : 0.4)
        men.forEach((m, i) => {
          const [x, y, z] = seatAt(i), bored = meal < 0 ? 0 : (meal + 1) * 0.16 * Math.sin(Math.PI * ramp(k, 0.3 + x * 0.12, 1)), up = cheer * Math.abs(Math.sin(t * 8 + i * 1.3)); show(m, 1, 0.62); m.position.set(x, y + (i > 5 ? 0.06 : 0) + 0.1 * up, z); m.rotation.set(bored, meal < 0 ? 0.3 * Math.sin(t * 1.5 + i * 2) * (1 - cheer) : Math.atan2(cook.position.x - x, cook.position.z - z) * (1 - bored) * 0.8, bored * (i % 2 ? 0.5 : -0.5) + 0.12 * cheer * Math.sin(t * 9 + i))
        })
        show(roll, hold(t, 6.5, 6.9, 9.4, 9.8), 1.25); roll.position.set(0, 0.12 + 0.1 * pop(part(t, 6.5, 7.1)), 0.42); roll.rotation.z = 0.06 * boing(t, 7.3, 18, 4)
      },
      idle() { house.open(home.userData.wide ?? 0); hall.visible = false; home.userData.wide = 0 }, // the celebration borrows the doors
    })

    // ---------- the airport ----------
    const field = stand('airport'); field.rotation.y = -0.2; const CENTRE = 0.25
    kit.box(field, '#b9bfc2', 3.0, 0.02, 1.5, CENTRE - 0.05, 0.0, 0.15); const hallAt = kit.group(field, CENTRE, 0.02, 0.05); hallAt.scale.setScalar(0.72); terminal(kit, hallAt)
    for (const x of [-1.05, 1.62]) { kit.box(field, '#5c606c', 0.24, 0.03, 4.1, x, 0.0, 0); for (let i = -7; i <= 7; i++) kit.box(field, '#f4f1ea', 0.02, 0.034, 0.14, x, 0, i * 0.26); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) kit.ball(field, kit.glow('#fff0b0', '#e9ead8'), 0.016, x + s * 0.14, 0.03, -2 + i * 0.5) }
    const fleet = (['norwegian', 'sas', 'wideroe'] as const).map((n) => airliner(kit, kit.live(field), n, n === 'wideroe' ? 0.84 : 1.04, { wheels: true })), parked = airliner(kit, kit.live(field), 'klm', 1, { wheels: true }); parked.scale.setScalar(0.72); parked.position.set(0.66, 0.02, -0.64); parked.rotation.y = Math.PI + 0.25
    /** Lands on the eastern runway from the south, waits at the gate, and leaves from the western one to the north, clear of Eidsvoll House. */
    const flight = (p: T.Object3D, k: number) => {
      const s = 0.78; p.scale.setScalar(s)
      if (k < 0.3) { const u = 1 - part(k, 0, 0.3), f = u * u * 0.85 + u * 0.15; const q = part(f, 0.03, 0.4); p.position.set(1.62 + 2.4 * smooth(q), 0.03 + 3.4 * f ** 1.1, 1.5 + 11 * f); p.rotation.set(0, Math.PI / 2 + Math.atan((2.4 * 6 * q * (1 - q)) / (0.37 * 11)), 0.1 * ramp(u, 0, 0.2)); p.scale.setScalar(s * Math.max(0.01, ramp(k, 0, 0.05))) }
      else if (k < 0.42) { const u = part(k, 0.3, 0.42); p.position.set(1.62, 0.03, lerp(1.5, -1.6, 1 - (1 - u) ** 2)); p.rotation.set(0, Math.PI / 2, 0) }
      else if (k < 0.54) { const u = ramp(k, 0.42, 0.54); p.position.set(lerp(1.62, -0.55, u), 0.03, lerp(-1.6, -0.5, u ** 4)); p.rotation.set(0, u < 0.5 ? lerp(Math.PI / 2, Math.PI, ramp(u, 0, 0.3)) : lerp(Math.PI, TAU - 0.3, ramp(u, 0.6, 1)), 0) }
      else if (k < 0.64) { p.position.set(-0.55, 0.03, -0.5); p.rotation.set(0, -0.3, 0) }
      else if (k < 0.74) { const u = part(k, 0.64, 0.74); p.position.set(lerp(-0.55, -1.05, ramp(u, 0, 0.35)), 0.03, lerp(-0.5, 0.75, ramp(u, 0.2, 0.9))); p.rotation.set(0, lerp(-0.3, -Math.PI / 2, ramp(u, 0.1, 0.4)) - Math.PI * ramp(u, 0.8, 1), 0) }
      else { const u = part(k, 0.74, 1), f = Math.max(0, u - 0.3) / 0.7; p.position.set(-1.05, 0.03 + 5 * f ** 1.7, 0.75 - 2.4 * Math.min(1, (u / 0.3) ** 2) - 12 * f); p.rotation.set(0, Math.PI / 2, 0.28 * ramp(f, 0, 0.2)); p.scale.setScalar(s * Math.max(0.01, 1 - ramp(k, 0.95, 1))) }
    }
    every((t) => fleet.forEach((p, i) => { flight(p, (t / 30 + i / 3 + 0.05) % 1); p.visible = !steam }))
    // All of it between the runways: the planes go on landing.
    const SNOW = -0.4, HEAP = 0.68, winter = kit.live(field), snows = Array.from({ length: 5 }, (_, i) => { const s = kit.live(winter, SNOW + i * 0.3, 0.02, 1.3); kit.ball(s, '#ffffff', 0.34, 0, 0, 0, 0.09, 0.42); kit.ball(s, '#f1f7fb', 0.2, 0.12, 0.04, 0.12, 0.09, 0.2); return s })
    const heap = kit.live(winter, HEAP, 0.02, 1.6), dust = kit.live(heap); kit.disk(field, '#8b8378', 0.5, 0.05, HEAP, 0, 1.6, 0.56, 20); kit.ball(heap, '#ffffff', 0.44, 0, 0, 0, 0.4); kit.ball(dust, '#c79a62', 0.47, 0, 0, 0, 0.43)
    const plough = [0, 1].map((i) => { const g = kit.live(winter), c = kit.car(g, '#ffb020', 0, 0, 0, 'plain'); c.scale.setScalar(0.85); kit.box(g, '#e07a3a', 0.04, 0.12, 0.36, 0.26, 0.02, 0).rotation.y = i ? 0.3 : -0.3; return g }), sun = kit.live(winter); kit.ball(sun, kit.lit('#ffd24a'), 0.26); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.rod(sun, kit.lit('#ffd24a'), [Math.cos(a) * 0.33, Math.sin(a) * 0.33, 0], [Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0], 0.02) }
    const pipe = Array.from({ length: 9 }, (_, i) => { const b = kit.live(winter); kit.ball(b, kit.lit('#7fd4ff'), 0.055); return [b, i] as const }), crowd = ['#e2453a', '#ffc93c', '#5fbf6a', '#ff7fa6'].map((c, i) => { const g = doll(kit, winter, c, { trousers: '#f1e4c8', skin: i % 2 ? '#8a5a3c' : '#f0c09a' }), cape = kit.live(g); kit.ring(cape, '#2f7fc0', 0.075, 0.03, 0, 0.36, 0).rotation.x = Math.PI / 2; kit.box(cape, '#2f7fc0', 0.05, 0.14, 0.02, 0.05, 0.2, 0.1); kit.box(g, '#6b4a3a', 0.12, 0.16, 0.07, 0.17, 0, 0); return { g, cape } })
    act('gardermoen', field, {
      seconds: 11, focus: 0.105, look: [0.35, 0.5, 0.9], photo: 8.8,
      cues: [[0.3, () => sound.hiss({ from: 700, to: 300, dur: 1.4, vol: 0.1 })], ...[1.6, 2.3, 3].map((s): Cue => [s, () => sound.hiss({ from: 300, to: 900, dur: 0.5, vol: 0.18 })]), [4.1, () => sound.hiss({ from: 2400, to: 1600, dur: 0.7, vol: 0.09 })], [5.3, () => sound.tune('72:.5 76:.5 79', { bpm: 200, voice: 'glass', vol: 0.09 })], [6.2, () => sound.glide(420, 240, { dur: 0.9, vol: 0.07 })], [7.2, () => sound.tune('84:.3 83:.3 81:.3 79:.3 77:.3 76', { bpm: 220, voice: 'glass', vol: 0.07 })], [8.4, () => sound.tune('67:.5 72:.5 76:1', { bpm: 220, voice: 'wood', vol: 0.14 })]],
      play(t) {
        winter.visible = t > 0
        snows.forEach((s, i) => { const push = ramp(t, 1.5 + i * 0.12, 3.6), fall = pop(part(t, 0.2 + i * 0.12, 0.9 + i * 0.12)); show(s, t < 3.65 ? fall * (1 - 0.5 * push) : 0); s.position.x = lerp(SNOW + i * 0.3, HEAP - 0.1, push); s.position.z = lerp(1.3, 1.55, push) })
        plough.forEach((p, i) => { const k = ramp(t, 1.3, 3.5); show(p, hold(t, 0.9, 1.3, 4, 4.4), 0.8); p.position.set(lerp(-1.1, 0.12, k) - 0.8 * ramp(t, 3.5, 4.2), 0.03, 1.22 + i * 0.36 + 0.12 * k) })
        const full = ramp(t, 2.6, 3.8), melt = 0.3 * ramp(t, 6.6, 9.4), gone = 1 - ramp(t, 10.2, 10.8); show(heap, full * gone); heap.scale.set(Math.max(0.01, full * gone), Math.max(0.01, full * gone * (1 - melt)), Math.max(0.01, full * gone)); show(dust, ramp(t, 3.9, 4.8)); dust.position.y = 1.2 * (1 - ramp(t, 3.9, 4.7))
        const high = hold(t, 4.9, 6, 9.6, 10.4); show(sun, high, 1.2); sun.position.set(-0.9, 1 + 0.75 * high, 0.1); sun.rotation.z = t * 0.6
        pipe.forEach(([b, i]) => { const k = (t * 0.55 + i / 9) % 1; show(b, t > 6.6 && t < 9.8 ? Math.sin(Math.PI * k) : 0); b.position.set(lerp(HEAP + 0.05, HEAP + 0.15, k), 0.12 + 0.3 * Math.sin(Math.PI * k), lerp(1.3, 0.35, k)) })
        crowd.forEach(({ g, cape }, i) => { const k = ramp(t, 5 + i * 0.15, 5.9 + i * 0.15), hot = hold(t, 5.9, 6.4, 7.2, 7.8), cool = ramp(t, 7.7, 8.1); show(g, k * (1 - ramp(t, 10, 10.5)), 0.85); g.position.set(-0.52 + i * 0.32, 0.03 + (t > 8.3 && t < 9.8 ? 0.08 * Math.abs(Math.sin(t * 8 + i)) : 0), lerp(0.5, 0.95, k)); g.rotation.set(0.25 * hot, 0.2, 0.18 * hot * Math.sin(t * 6 + i)); show(cape, cool) })
      },
    })

    // ---------- the first train ----------
    const old = kit.live(root), loco = steamer(kit, old), load = [0, 1, 2].map(() => timber(kit, old)), horse = kit.live(old), BIG = 1.35
    kit.ball(horse, '#8a5a3c', 0.17, 0, 0.27, 0, 0.09, 0.08); kit.rod(horse, '#8a5a3c', [0.12, 0.3, 0], [0.23, 0.46, 0], 0.045); kit.ball(horse, '#8a5a3c', 0.075, 0.27, 0.46, 0, 0.04, 0.035); kit.cut(horse, '#e9d6a8', [[0.1, 0.36], [0.2, 0.52], [0.17, 0.52], [0.05, 0.38]], 0.03); kit.rod(horse, '#e9d6a8', [-0.16, 0.3, 0], [-0.25, 0.14, 0], 0.022)
    const hooves = [[-0.1, -0.04], [-0.1, 0.04], [0.1, -0.04], [0.1, 0.04]].map(([x, z]) => { const l = kit.live(horse, x, 0.22, z); kit.rod(l, '#6d4630', [0, 0, 0], [0, -0.22, 0], 0.02); return l }), rider = doll(kit, horse, '#33473a', { hat: '#22242e', tall: true }); rider.position.set(-0.02, 0.26, 0); rider.rotation.y = Math.PI / 2; rider.scale.setScalar(0.62)
    const far = (t: number) => START + 6.4 * (part(t, 1.4, 9.4) * 0.55 + 0.45 * part(t, 1.4, 9.4) ** 1.8), track = (o: T.Object3D, d: number) => { const on = o.visible; drive(o, ways.main, d, 0.012); o.visible &&= on }
    const eye = kit.live(old)
    const chuffs = Array.from({ length: 22 }, (_, i) => 1.5 + 7.9 * (1 - (1 - i / 22) ** 1.5))
    act('firsttrain', old, {
      seconds: 10.8, focus: 0.09, look: eye, photo: 5, walk: [[0, 48, 24, 1], [10.8, 26, 26, 1]],
      cues: [[0.3, () => sound.tune('60:.6 60:.6 67:1', { bpm: 240, voice: 'brass', vol: 0.07 })], [1.1, () => { sound.glide(900, 1250, { dur: 0.7, vol: 0.09, type: 'triangle' }); sound.glide(1140, 1580, { dur: 0.7, vol: 0.06, type: 'triangle' }) }], ...chuffs.map((s): Cue => [s, () => { sound.hiss({ from: 700, to: 250, dur: 0.16, vol: 0.16 }); sparks.burst(loco.localToWorld(V(0.25, 0.55, 0)), { n: 3, colors: ['#ffffff', '#e4e8ec', '#cfd5da'], up: 1, speed: 0.25, gravity: -0.4, size: 0.13, life: 1.5 }) }]), ...step(1.6, 0.17, 26, 76, 'wood', 0.05), [6.6, () => sound.glide(700, 260, { dur: 0.7, vol: 0.07 })], [9.2, () => sound.glide(1250, 1600, { dur: 0.5, vol: 0.08, type: 'triangle' })]],
      play(t) {
        steam = t > 0 && t < 10.7; old.visible = t > 0
        const k = far(t), size = hold(t, 0.05, 0.4, 10, 10.6); show(loco, size, BIG); track(loco, k); loco.roll((k - START) * 7); load.forEach((w, i) => { show(w, size, BIG); track(w, k - (0.66 + i * 0.6) * BIG - 0.16) })
        // At first the horse is well ahead. Then it is not.
        const h = START + 6.4 * (0.25 + 0.47 * ramp(t, 1, 6.6)), p = ways.main.at(h), run = hold(t, 1, 1.5, 6.2, 6.9), d = { x: p.dx, z: p.dz }; show(horse, hold(t, 0.1, 0.5, 9.4, 9.9), 1.15); const x = p.x + d.z * 0.66, z = p.z - d.x * 0.66
        horse.position.set(x, land.skin(x, z) + 0.05 * run * Math.abs(Math.sin(t * 13)), z); horse.rotation.set(0, Math.atan2(-d.z, d.x), 0.07 * run * Math.sin(t * 13), 'YXZ'); hooves.forEach((l, i) => (l.rotation.z = 0.7 * run * Math.sin(t * 13 + (i % 2 ? 0.6 : 0) + (i > 1 ? 2.6 : 0)))); rider.rotation.x = 0; rider.position.y = 0.26 + 0.03 * run * Math.abs(Math.sin(t * 13)); rider.rotation.y = Math.PI / 2 + 0.7 * hold(t, 6.6, 7, 9.2, 9.6)
        const m = ways.main.at(lerp(h, k, 0.62)); eye.position.set(m.x, m.y + 0.3, m.z)
      },
    })

    // ---------- the bird delta ----------
    const deltaAt = spot(59.87, 11.15), delta = kit.live(root, deltaAt.x, 0.12 + 0.101 * 1.7, deltaAt.z); delta.scale.setScalar(1.3)
    for (const [x, z, a, b, r] of [[-0.18, -0.42, 0.13, 0.36, 0.3], [0.14, -0.2, 0.11, 0.34, 0.1], [-0.24, 0.12, 0.1, 0.24, -0.2], [0.2, 0.3, 0.1, 0.2, 0.5]]) { const g = kit.group(delta, x, 0, z); g.rotation.y = r; const e = (k: number): P2[] => Array.from({ length: 9 }, (_, i) => { const q = (i / 9) * TAU; return [Math.cos(q) * a * k, Math.sin(q) * b * k] }); kit.area(g, '#c9b98a', e(1.15), { y: 0, h: 0.02 }); kit.area(g, '#9ccb6b', e(0.9), { y: 0, h: 0.04 }); for (let i = 0; i < 2; i++) kit.tree(g, (i - 0.5) * a * 0.6, (i ? -0.5 : 0.3) * b, 0.17, 0.03, '#a6d076') }
    const mud = [[-0.02, -0.38, 0.17, 0.3], [-0.05, 0.08, 0.16, 0.36], [0.42, -0.02, 0.17, 0.34], [0.02, 0.64, 0.24, 0.24]].map(([x, z, a, b]) => { const m = kit.live(delta, x, 0, z); kit.ball(m, '#75604a', a, 0, 0, 0, 0.05, b); kit.ball(m, '#8a7258', a * 0.6, 0.02, 0.02, 0.03, 0.042, b * 0.6); return m })
    const swan = (body: string, neck: string, beak: string, s: number) => { const g = kit.live(delta); g.scale.setScalar(s); kit.ball(g, body, 0.13, 0, 0.07, 0, 0.07, 0.075); kit.cone(g, body, 0.05, 0.1, -0.12, 0.06, 0, 6).rotation.z = 1; const n = kit.live(g, 0.1, 0.09, 0); kit.tube(n, neck, [[0, 0, 0], [0.05, 0.06, 0], [0.04, 0.14, 0], [0.07, 0.19, 0]], 0.022); kit.ball(n, neck, 0.036, 0.085, 0.2, 0, 0.03, 0.03); kit.cone(n, beak, 0.016, 0.06, 0.11, 0.197, 0, 6).rotation.z = -Math.PI / 2; const w = [-1, 1].map((q) => { const o = kit.live(g, 0, 0.1, q * 0.05); kit.ball(o, body, 0.07, -0.01, 0, q * 0.13, 0.014, 0.15); return o }); return { g, n, s, wing(k: number, t: number) { w.forEach((o, i) => { o.rotation.set((i ? -1 : 1) * (k ? 0.65 * Math.sin(t * 11) : 0), k ? 0 : (i ? -1 : 1) * 1.45, 0); o.scale.setScalar(k ? 1 : 0.72) }) } } }
    const birds = Array.from({ length: 11 }, (_, i) => (i < 6 ? swan('#ffffff', '#ffffff', '#ffc93c', 0.78) : swan('#e0bf8e', '#b07a48', '#e2603a', 0.55))), PERCH: P2[] = [[-0.02, -0.56], [-0.02, -0.28], [-0.05, 0.02], [-0.03, 0.3], [0.43, -0.2], [0.44, 0.1], [0, 0.6], [0.14, 0.7], [-0.13, 0.66], [0.03, 0.8], [-0.02, 0.47]]
    act('delta', delta, {
      seconds: 11, focus: 0.09, look: [0, 0.35, 0.15], photo: 5.6, walk: [[0, 14, 44, 1], [11, -8, 38, 1]],
      cues: [[0.3, () => sound.glide(500, 180, { dur: 1.4, vol: 0.07 })], ...[1.6, 2.2, 2.7].map((s, i): Cue => [s, () => { sound.glide(520 + i * 60, 440, { dur: 0.22, vol: 0.07, type: 'triangle' }); sound.glide(560 + i * 60, 660, { dur: 0.3, vol: 0.07, type: 'triangle', delay: 0.25 }) }]), ...step(4.2, 0.23, 15, 79, 'wood', 0.05), [7.6, () => sound.glide(180, 500, { dur: 1.2, vol: 0.08 })], [8.4, () => { for (let i = 0; i < 5; i++) { sound.glide(500 + i * 40, 640 + i * 30, { dur: 0.3, vol: 0.06, type: 'triangle', delay: i * 0.17 }); sound.hiss({ from: 900, to: 500, dur: 0.12, vol: 0.08, delay: i * 0.13 }) } }]],
      play(t) {
        // The water sinks, the table is laid. The water rises, and everybody leaves.
        const low = hold(t, 0.3, 1.8, 7.5, 8.7); mud.forEach((m) => { m.visible = low > 0.01; m.position.y = -0.09 + 0.09 * low })
        birds.forEach(({ g, n, s, wing }, i) => {
          const [x, z] = PERCH[i], side = i % 2 ? 1 : -1, row = Math.ceil(i / 2), a = 1.5 + 0.12 * i, b = 3.7 + 0.1 * i, c = 8.2 + 0.09 * i, d = 10.4 + 0.04 * i
          if (t < b || t > c) { const down = t < b, k = down ? 1 - ramp(t, a, b) : ramp(t, c, d), far = V(-row * 0.32 + (down ? -2.6 : 2.8), 1.9, side * row * 0.24 + (down ? 2.2 : -2.4)); g.position.set(lerp(x, far.x, k), 0.03 + far.y * k ** 0.8, lerp(z, far.z, k)); g.rotation.y = down ? 0.7 : 0.72; wing(1, t + i * 0.2); n.rotation.z = -1.05 * ramp(k, 0, 0.15); g.visible = t > 0 && k < 0.995; g.scale.setScalar(s * Math.max(0.01, 1 - ramp(k, 0.75, 1))) }
          else { g.visible = true; g.scale.setScalar(s); g.position.set(x, 0.035, z); g.rotation.y = i * 1.9; wing(0, t); n.rotation.z = -1.7 * Math.max(0, Math.sin(t * 5 + i * 1.7)) * hold(t, b, b + 0.3, c - 0.7, c - 0.4) }
        })
      },
      idle(t) { mud.forEach((m) => (m.visible = false)); birds.forEach(({ g, n, s, wing }, i) => { g.visible = i < 3; g.scale.setScalar(s); g.position.set(0.58 + 0.17 * Math.cos(t * 0.13 + i * 2.1), 0.01, 0.58 + 0.34 *Math.sin(t * 0.13 + i * 2.1)); g.rotation.y = -(t * 0.13 + i * 2.1) - Math.PI / 2; wing(0, t); n.rotation.z = -1.2 * Math.max(0, Math.sin(t * 0.8 + i * 2) - 0.7) }) },
    })

    // ---------- the art centre ----------
    const art = stand('henie'), gallery = kit.group(art, 0, 0, 0); gallery.rotation.y = 2.4; gallery.scale.setScalar(0.85); artHouse(kit, gallery)
    kit.ball(art, '#c8372d', 0.05, 0.5, 0.35, 0.42, 0.13, 0.05); kit.rod(art, '#ffc93c', [0.5, 0, 0.42], [0.5, 0.25, 0.42], 0.02)
    const iceAt = V(-8.76, 0, 6.08), rink = kit.live(art, iceAt.x - art.position.x, 0.02 - art.position.y, iceAt.z - art.position.z), ice = kit.live(rink); kit.disk(ice, '#e3f3fa', 0.89, 0.03, 0, 0, 0, 0.86, 26); kit.disk(ice, '#f2fafd', 0.62, 0.034, -0.05, 0, 0.05, 0.6, 22)
    const eight = (k: number) => { const a = k * TAU; return V(0.62 * Math.sin(a), 0, 0.42 * Math.sin(2 * a)) }, canvas = kit.live(rink), curve = new T.CatmullRomCurve3(Array.from({ length: 41 }, (_, i) => { const p = eight(i / 40); return V(p.x, 0, p.z) }), false), trace = new T.Mesh(new T.TubeGeometry(curve, 160, 0.02, 5), kit.lit('#2f6fb0')); trace.userData.keep = trace.userData.live = true; canvas.add(trace)
    const COL = 160 * 5 * 6, fills = [[0.31, 0, '#e2453a'], [-0.31, 0, '#ffc93c'], [0, 0, '#2f7fc0']].map(([x, z, c], i) => { const f = kit.live(canvas, x as number, -0.012, z as number); kit.ball(f, c as string, i === 2 ? 0.14 : 0.24, 0, 0, 0, 0.008, i === 2 ? 0.14 : 0.2); return f }), frame = kit.live(canvas); for (const s of [-1, 1]) { kit.box(frame, '#d9a441', 1.62, 0.05, 0.06, 0, -0.03, s * 0.58); kit.box(frame, '#d9a441', 0.06, 0.05, 1.16, s * 0.8, -0.03, 0) } kit.box(frame, '#fbf6ea', 1.56, 0.02, 1.12, 0, -0.045, 0)
    const sonja = doll(kit, rink, '#ffffff', { hair: '#f0d58a', trousers: '#f0c09a' }); kit.lathe(sonja, '#ffffff', [[0.17, 0], [0.09, 0.09], [0, 0.1]], 0, 0.13, 0, 14); for (const s of [-1, 1]) { kit.box(sonja, '#ffffff', 0.07, 0.07, 0.09, s * 0.045, 0, 0.005); kit.box(sonja, '#9aa3a8', 0.015, 0.03, 0.14, s * 0.045, -0.03, 0) } const wave = [-1, 1].map((s) => limb(kit, sonja, '#ffffff', s))
    act('henie', art, {
      seconds: 11, focus: 0.092, look: [rink.position.x * 0.85, 0.45, rink.position.z * 0.85], photo: 8.4, walk: [[0, 0, 40]],
      cues: [[0.2, () => sound.tune('79:.5 84:.5 91', { bpm: 280, voice: 'glass', vol: 0.06 })], ...Array.from({ length: 5 }, (_, i): Cue => [1.2 + i * 0.9, () => { sound.tune(['67:1 76:.5 76:.5', '65:1 74:.5 74:.5', '64:1 72:.5 72:.5', '62:1 71:.5 74:.5', '60:1 72:1'][i], { bpm: 133, voice: 'glass', vol: 0.09 }); sound.hiss({ from: 2600, to: 1500, dur: 0.3, vol: 0.05 }) }]), [6, () => sound.glide(500, 1300, { dur: 0.7, vol: 0.05 })], [7.3, () => sound.glide(200, 420, { dur: 0.7, vol: 0.06 })], [8.1, () => sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 240, voice: 'brass', vol: 0.09 })]],
      play(t) {
        rink.visible = t > 0; const cold = hold(t, 0.1, 1, 10, 10.8); show(ice, cold)
        const k = lerp(ramp(t, 1.1, 5.7), part(t, 1.1, 5.7), 0.6), p = eight(k), q = eight(Math.min(1, k + 0.01)), spin = ramp(t, 5.7, 7.3); trace.visible = k > 0.005; trace.geometry.setDrawRange(0, Math.floor(COL * k / 30) * 30)
        show(sonja, hold(t, 0.8, 1.2, 10, 10.5), 1.15); sonja.position.set(p.x, 0.06, p.z + 0.3 * ramp(t, 7.2, 7.8)); sonja.rotation.set(0, t < 5.7 ? Math.atan2(q.x - p.x, q.z - p.z) : 1 + TAU * 5 * spin * (2 - spin) - 1, 0); if (t < 5.7) sonja.rotateX(0.25); wave.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (t < 5.7 ? 1.4 : lerp(1.4, 2.9, hold(t, 5.8, 6.2, 7, 7.3)) - 0.3 * ramp(t, 7.4, 7.8)) })
        // What she wrote on the ice gets up, and turns out to be modern art.
        const up = ramp(t, 7.2, 8.1); canvas.position.set(0, 0.045 + 0.62 * up, -0.35 * up); canvas.rotation.x = (Math.PI / 2 - 0.12) * up; canvas.scale.setScalar(Math.max(0.01, 1 - ramp(t, 10, 10.6))); show(frame, ramp(t, 7.4, 8)); frame.position.y = 0; fills.forEach((f, i) => show(f, pop(part(t, 7.9 + i * 0.15, 8.3 + i * 0.15))))
      },
    })

    // ---------- the amusement park ----------
    const park = stand('park'); park.rotation.y = -0.25; park.scale.setScalar(0.86)
    const RAIL: [P3, P3][] = [ // where the track goes, and which way is up there
      [[-1.15, 0.16, 0.62], [0, 1, 0]], [[-0.4, 0.16, 0.66], [0, 1, 0]], [[0.45, 0.2, 0.6], [0, 1, 0]], [[0.92, 0.75, 0.4], [-0.9, 0.4, 0]], [[1.0, 1.3, 0.12], [-0.2, 1, 0]], [[0.98, 0.95, -0.16], [0, 0.5, -0.9]], [[0.85, 0.32, -0.45], [-0.3, 1, -0.3]], [[0.35, 0.2, -0.55], [0, 1, 0]],
      [[-0.2, 0.24, -0.5], [0.2, 1, 0]], [[-0.46, 0.66, -0.42], [1, 0, 0]], [[-0.05, 1.08, -0.32], [0, -1, 0]], [[0.38, 0.66, -0.22], [-1, 0, 0]], [[0.02, 0.24, -0.1], [0, 1, 0]], [[-0.44, 0.66, 0.0], [1, 0, 0]], [[-0.04, 1.06, 0.1], [0, -1, 0]], [[0.36, 0.64, 0.17], [-1, 0, 0]], [[-0.05, 0.22, 0.24], [0, 1, 0]], [[-0.7, 0.22, 0.2], [0, 1, 0]], [[-1.2, 0.26, 0.24], [0.2, 1, 0]], [[-1.38, 0.22, 0.45], [0.4, 1, 0]],
    ]
    const loop = new T.CatmullRomCurve3(RAIL.map(([p]) => V(...p)), true, 'centripetal'), M = 260, frames = Array.from({ length: M }, (_, i) => { const u = i / M, k = loop.getUtoTmapping(u, 0) * RAIL.length, a = Math.floor(k), f = ramp(k - a, 0, 1), p = loop.getPointAt(u), w = loop.getTangentAt(u), up = V(...RAIL[a % RAIL.length][1]).normalize().lerp(V(...RAIL[(a + 1) % RAIL.length][1]).normalize(), f); up.addScaledVector(w, -up.dot(w)).normalize(); return { p, w, up, side: w.clone().cross(up) } })
    for (const s of [-1, 1]) kit.tube(park, '#e8453c', frames.filter((_, i) => i % 3 === 0).map(({ p, side }): P3 => [p.x + side.x * 0.035 * s, p.y + side.y * 0.035 * s, p.z + side.z * 0.035 * s]), 0.014, true); kit.tube(park, '#ffd24a', frames.filter((_, i) => i % 3 === 0).map(({ p, up }): P3 => [p.x - up.x * 0.045, p.y - up.y * 0.045, p.z - up.z * 0.045]), 0.016, true)
    for (const [x, y, z] of [[1.06, 1.24, 0.12], [0.94, 0.72, 0.5], [-0.55, 0.66, -0.42], [-0.54, 0.66, 0], [0.47, 0.64, -0.22], [0.46, 0.62, 0.17], [-1.38, 0.18, 0.45], [-1.15, 0.12, 0.62], [0.35, 0.15, -0.55]]) kit.rod(park, '#eef1f3', [x, 0, z], [x, y, z], 0.018)
    kit.rod(park, '#9aa6b0', [0, 0.32, 0.5], [0, 0.72, -0.7], 0.07); kit.rod(park, kit.glow('#ffd58a', '#cfe4ee'), [0, 0.4, 0.5], [0, 0.8, -0.7], 0.05); kit.box(park, '#6fa84f', 0.6, 0.62, 0.3, 0, 0, -0.85); for (const z of [0.4, -0.3]) kit.rod(park, '#9aa6b0', [0, 0, z], [0, 0.4 - (z - 0.4) * 0.3, z], 0.02); kit.house(park, '#ffc93c', 0.02, 1.0, { w: 0.4, d: 0.24, h: 0.2, roof: '#e2453a', chimney: false }) // the escalator, and the gate at its foot
    const cars3 = [0, 1, 2].map((i) => { const g = kit.live(park); kit.box(g, i ? '#3a2f8f' : '#ffd24a', 0.17, 0.06, 0.1, 0, 0.0, 0); if (!i) kit.cone(g, '#ffd24a', 0.05, 0.1, 0.08, 0.03, 0, 8).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { kit.ball(g, ['#f0c09a', '#8a5a3c', '#f0c09a'][i], 0.03, -0.01, 0.12, s * 0.028); kit.box(g, ['#5fbf6a', '#ff7fa6', '#3fa9e0'][i], 0.04, 0.05, 0.04, -0.01, 0.05, s * 0.028); for (const q of [-1, 1]) kit.rod(g, '#f0c09a', [0, 0.09, s * 0.03 + q * 0.012], [0.01, 0.19, s * 0.03 + q * 0.025], 0.008) } return g })
    const mat = new T.Matrix4(), onTrack = (o: T.Object3D, k: number) => { const f = frames[Math.floor((((k % 1) + 1) % 1) * M) % M]; o.position.copy(f.p).addScaledVector(f.up, 0.02); o.quaternion.setFromRotationMatrix(mat.makeBasis(f.w, f.up, f.side)) }
    const hats = ['#c8372d', '#ffffff'].map((c, i) => { const h = kit.live(park); kit.disk(h, c, 0.05, 0.05, 0, 0, 0, 0.04, 10); kit.disk(h, c, 0.08, 0.012, 0, 0, 0, 0.08, 12); return { h, i } }), wheel = kit.live(park, 0.95, 0.52, -0.95); kit.ring(wheel, '#ffffff', 0.4, 0.018); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(wheel, '#ffffff', [0, 0, 0], [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0], 0.009); kit.box(wheel, ['#e2453a', '#ffc93c', '#3fa9e0', '#5fbf6a'][i % 4], 0.09, 0.09, 0.09, Math.cos(a) * 0.42, Math.sin(a) * 0.42 - 0.045, 0) } for (const s of [-1, 1]) kit.rod(park, '#dfe4e8', [0.95 + s * 0.2, 0, -0.95], [0.95, 0.52, -0.95], 0.02)
    const LOOPS = [4.0, 4.7]
    act('tusenfryd', park, {
      seconds: 9, focus: 0.09, look: [0, 0.82, 0], photo: 4.2, walk: [[0, 10, 28, 1], [4.4, -14, 25, 0.95], [9, 10, 28, 1]],
      cues: [...[0.4, 0.9, 1.4].map((s): Cue => [s, () => sound.note(60, { voice: 'wood', vol: 0.18, dur: 0.1 })]), [1.9, () => { sound.note(72, { voice: 'wood', vol: 0.22 }); sound.hiss({ from: 400, to: 2600, dur: 0.8, vol: 0.26 }); sound.glide(120, 700, { dur: 0.9, vol: 0.08, type: 'sawtooth' }) }], [3.2, () => sound.glide(700, 1300, { dur: 0.8, vol: 0.09, type: 'triangle' })], ...LOOPS.map((s): Cue => [s, () => { sound.glide(1300, 800, { dur: 0.55, vol: 0.1, type: 'triangle' }); sound.glide(1050, 640, { dur: 0.6, vol: 0.08, type: 'triangle', delay: 0.05 }) }]), [6.4, () => sound.hiss({ from: 1800, to: 500, dur: 0.7, vol: 0.14 })], [7.4, () => sound.tune('72:.5 72:.5 79', { bpm: 260, voice: 'bell', vol: 0.1 })]],
      play(t) {
        const k = t < 1.9 ? 0 : t < 2.9 ? 0.16 * part(t, 1.9, 2.9) ** 1.6 : 0.16 + 0.84 * lerp(part(t, 2.9, 6.9), 1 - (1 - part(t, 2.9, 6.9)) ** 1.5, 0.6); cars3.forEach((c, i) => { onTrack(c, 0.02 + k - i * 0.026); c.visible = true })
        hats.forEach(({ h, i }) => { const s = 4.15 + i * 0.65, q = part(t, s, 8.3); h.visible = t > s && t < 8.8; h.position.set(-0.05 + 0.3 * Math.sin(q * 9 + i * 3) * q - 0.6 * q, 1.3 + 0.5 * hop(q, 0, 0.5) - 1.27 * ramp(q, 0.3, 1), 0.3 + i * 0.2 + 0.6 * q); h.rotation.set(q * 9, q * 5, 0); if (q >= 1) h.rotation.set(0, 0, 0) })
      },
      idle(t) { cars3.forEach((c, i) => onTrack(c, 0.02 - i * 0.026)); hats.forEach(({ h }) => (h.visible = false)); wheel.rotation.z = t * 0.25 },
    })

    // ---------- Maud ----------
    const vollen = at('vollen'), shore = spot(59.803, 10.52), port = kit.live(root, shore.x, 0, shore.z), tow = kit.live(port), hulk = kit.live(tow); maudHull(kit, hulk); hulk.scale.setScalar(0.62)
    const tug = kit.boat(tow, 1.05, 0, { len: 0.42, color: '#c8372d', cabin: WHITE }); kit.rod(tow, '#e9e2d0', [0.46, 0.08, 0], [0.88, 0.1, 0], 0.008); kit.disk(tug, '#22242e', 0.025, 0.12, -0.05, 0.16, 0)
    const ghost = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false, side: T.DoubleSide }), rig = kit.live(hulk); for (const [x, h] of [[0.32, 1.05], [-0.1, 1.2], [-0.45, 0.85]]) { kit.box(rig, ghost, 0.03, h, 0.03, x, 0.45, 0); kit.cut(rig, ghost, [[x - 0.02, 0.6], [x - 0.02, 0.4 + h], [x - 0.32, 0.62]], 0.01) } kit.cut(rig, ghost, [[0.36, 1.45], [0.36, 0.6], [0.85, 0.58]], 0.01)
    kit.house(root, BARN, vollen.x, vollen.z - 0.1, { w: 0.42, d: 0.6, h: 0.26, y: level(vollen.x, vollen.z - 0.1, 0.42, 0.6, 0), chimney: false, roof: ROOFS[1] }); kit.house(root, WHITE, vollen.x - 0.6, vollen.z + 0.29, { w: 0.28, d: 0.32, h: 0.22, y: level(vollen.x - 0.6, vollen.z + 0.29, 0.28, 0.32, 0), roof: ROOFS[0] })
    const welcome = [['#2f3a5c', '#dfe3e6'], ['#e2453a', '#6d4630'], ['#e9b23b', '#d9c9a0']].map(([c, h]) => { const g = doll(kit, port, c, { hair: h }), f = kit.live(g, 0.1, 0.25, 0.06); kit.flag(f, 0, 0, 0, { h: 0.6 }).scale.setScalar(0.45); return { g, f } }), pier = kit.group(port); kit.box(pier, '#a58a68', 0.9, 0.04, 0.22, -0.55, 0.06, -0.5); for (const x of [-0.9, -0.5, -0.15]) kit.rod(pier, '#7a5f45', [x, -0.1, -0.42], [x, 0.08, -0.42], 0.025)
    secret('maud', port, {
      seconds: 10.5, focus: 0.082, look: [-0.05, 0.5, 0], photo: 6.6,
      cues: [[0.3, () => sound.note(41, { voice: 'brass', dur: 1.1, vol: 0.12 })], [3.6, () => sound.hiss({ from: 400, to: 800, dur: 1, vol: 0.1 })], [4.7, () => sound.note(43, { voice: 'wood', vol: 0.3 })], [5.3, () => sound.tune('60:1 67:1 72:1.5 71:.5 69:1 67:2', { bpm: 170, voice: 'organ', vol: 0.07 })], [7.6, () => sound.tune('72:.3 76:.3 79:1', { bpm: 220, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const k = ramp(t, 0.3, 4.8), away = 1 - k; tow.position.set(0.25 * away - 0.1 + 0.32 * hop(k, 0, 1),0.015 * Math.sin(t * 2), lerp(0, 1.7, away) * hold(t, 0, 0.3, 11, 12)); tow.rotation.y = lerp(0, 1.35, away) * hold(t, 0, 0.3, 11, 12); if (t === 0) { tow.position.set(-0.1, 0, 0); tow.rotation.y = 0 }
        rig.visible = t > 5.2 && t < 9.9; ghost.opacity = 0.62 * hold(t, 5.2, 6.4, 8.6, 9.8); welcome.forEach(({ g, f }, i) => { show(g, hold(t, 2.4 + i * 0.25, 2.8 + i * 0.25, 9.6, 10.1), 0.85); g.position.set(-0.76 + i * 0.28, 0.1 + (t > 4.8 && t < 9.4 ? 0.07 * Math.abs(Math.sin(t * 7 + i)) : 0), -0.5); g.rotation.y = 0.5; f.rotation.z = 0.35 * Math.sin(t * 8 + i) })
      },
      idle(t) { tow.position.set(-0.1, 0.012 * Math.sin(t * 1.6), 0); tow.rotation.set(0.02 * Math.sin(t * 1.2), 0.04 * Math.sin(t * 0.7), 0); tug.position.y = 0.02 * Math.sin(t * 2.1 + 1) },
    })

    // ---------- the mound with nobody in it ----------
    const mound = stand('mound'), hump = kit.live(mound); kit.ball(hump, '#86b659', 0.62, 0, -0.03, 0, 0.42); kit.ball(hump, '#97c463', 0.4, 0.06, 0.12, 0.1, 0.27)
    for (const [x, z] of [[-0.62, -0.4], [-0.22, -0.7], [-0.75, 0.05]]) kit.tree(mound, x, z, 0.5, 0, '#8fc46a'); const cut = kit.live(mound, 0.02, 0.02, 0.46); kit.ball(cut, '#6b4e38', 0.26, 0, 0.1, 0, 0.2, 0.16); kit.ball(cut, '#3a2c24', 0.18, 0, 0.1, 0.06, 0.15, 0.13)
    const diggers = ['#e07a3a', '#3f8fae'].map((c, i) => { const g = doll(kit, mound, c, { hat: '#f1e4c8', skin: i ? '#8a5a3c' : '#f0c09a' }), a = limb(kit, g, c, 1); kit.rod(a, '#8a6a4c', [0.02, -0.28, 0.04], [0.02, 0.04, -0.04], 0.012); kit.box(a, '#7d8794', 0.07, 0.09, 0.015, 0.02, -0.36, 0.06); return { g, a } }), logs = Array.from({ length: 14 }, () => { const l = kit.live(mound); kit.disk(l, '#a67a4c', 0.04, 0.42, -0.21, 0, 0, 0.04, 8).rotation.z = -Math.PI / 2; return l })
    const king = kit.live(mound), pale = new T.MeshBasicMaterial({ color: '#eef6ff', transparent: true, opacity: 0.75, depthWrite: false }); kit.lathe(king, pale, [[0, 0.5], [0.09, 0.47], [0.12, 0.35], [0.16, 0.1], [0.1, 0.02], [0, 0.05]], 0, 0, 0, 12); kit.ball(king, pale, 0.09, 0, 0.5, 0); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; kit.cone(king, kit.lit('#ffd24a'), 0.025, 0.1, Math.cos(a) * 0.07, 0.56, Math.sin(a) * 0.07, 5) } for (const s of [-1, 1]) kit.ball(king, '#22242e', 0.014, s * 0.032, 0.51, 0.083)
    secret('mound', mound, {
      seconds: 11, focus: 0.076, look: [0, 0.42, 0.1], photo: 7.6,
      cues: [...step(0.6, 0.4, 5, 45, 'wood', 0.18), ...logs.map((_, i): Cue => [2.6 + i * 0.22, () => sound.note(52 + (i % 5) * 2, { voice: 'wood', vol: 0.14, dur: 0.12 })]), [6.2, () => sound.glide(300, 180, { dur: 0.6, vol: 0.08 })], [6.9, () => sound.tune('55:1 54:1 53:2', { bpm: 170, voice: 'brass', vol: 0.08 })], [8, () => { sound.glide(420, 640, { dur: 0.6, vol: 0.06 }); sound.glide(640, 460, { dur: 0.6, vol: 0.06, delay: 0.6 }) }]],
      play(t) {
        show(cut, hold(t, 0.8, 2.4, 9.8, 10.5)); const out = 1 - ramp(t, 9.8, 10.3), shrug = hold(t, 6.8, 7.1, 7.9, 8.3)
        diggers.forEach(({ g, a }, i) => { show(g, hold(t, 0.1, 0.4, 9.8, 10.3), 0.9); g.position.set(i ? 0.42 : -0.4, 0.02 + 0.03 * shrug, 0.68); face(g, i ? -1 : 1, lerp(-0.6, 1.4, shrug)); g.rotation.x = 0.2 * hold(t, 6, 6.3, 6.7, 6.9); a.rotation.x = t < 5.8 ? -0.6 - 0.7 * Math.abs(Math.sin(t * 4 + i)) : lerp(-0.6, -1.5, shrug); a.rotation.z = shrug * 0.7 })
        logs.forEach((l, i) => { const s = 2.5 + i * 0.22, k = part(t, s, s + 0.7), row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3, n = i - [0, 5, 9, 12][row]; l.visible = k > 0 && out > 0.02; l.scale.setScalar(Math.max(0.01, out)); l.position.set(lerp(0, 0.82, k), lerp(0.15, 0.05 + row * 0.075, k) + 0.7 * hop(k, 0, 1), lerp(0.5, 0.12 + row * 0.045 + n * 0.09, k)); l.rotation.set(0, 0, (1 - k) * 6) })
        // The king himself is behind the tree. He does not want to make a fuss.
        const peek = hold(t, 7.7, 8.2, 9.3, 9.7); show(king, peek > 0.01 ? 1 : 0, 0.9); king.position.set(-0.62 - 0.2 * (1 - peek), 0.42 * peek - 0.35, -0.12); king.rotation.set(0, 0.5, 0.2 * peek); king.position.y = 0.1 + 0.25 * peek
      },
    })

    // ---------- wolves ----------
    const den = stand('den'), rock = kit.group(den); kit.ball(rock, '#6f7674', 0.5, 0.05, -0.02, 0, 0.26, 0.38); kit.ball(rock, '#7f8684', 0.3, 0.16, 0.12, -0.04, 0.2, 0.26); for (const [x, z, h] of [[-0.55, -0.4, 0.8], [0.62, -0.42, 0.9], [-0.86, 0.02, 0.62], [0.1, -0.62, 0.75]]) kit.spruce(den, x, z, h)
    const wolf = (x: number, y: number, z: number, s: number, turn: number, fur: string) => { const g = kit.live(den, x, y, z), body = kit.live(g), head = kit.live(g, 0.1, 0.22, 0); g.scale.setScalar(s); g.rotation.y = turn; kit.ball(body, fur, 0.15, 0, 0.13, 0, 0.075, 0.065); kit.ball(body, '#e4e0d6', 0.05, 0.12, 0.13, 0, 0.06, 0.05); kit.cone(body, fur, 0.04, 0.18, -0.14, 0.1, 0, 7).rotation.z = 1.9; for (const u of [-0.09, 0.1]) for (const v of [-0.035, 0.035]) kit.rod(body, fur, [u, 0, v], [u, 0.12, v], 0.017); kit.ball(head, fur, 0.055, 0.02, 0, 0, 0.05, 0.048); kit.cone(head, '#d9d4c8', 0.03, 0.09, 0.05, -0.012, 0, 7).rotation.z = -Math.PI / 2; for (const v of [-1, 1]) { kit.cone(head, fur, 0.018, 0.05, 0, 0.035, v * 0.028, 5); kit.ball(head, kit.glow('#ffd24a', '#5b4a2a'), 0.008, 0.058, 0.012, v * 0.022) } return { g, head, y, turn } }
    const pack = [wolf(0.1, 0.27, 0.02, 1.6, -0.5, '#b9b4ae'), wolf(-0.42, 0.02, 0.3, 1.4, -0.9, '#d3c3ab'), wolf(0.55, 0.02, 0.4, 0.85, -1.2, '#c4b8aa'), wolf(0.2, 0.02, 0.58, 0.8, -0.6, '#b9b4ae'), wolf(-0.08, 0.02, 0.6, 0.85, -0.3, '#d3c3ab')], moon = kit.live(den, -0.6, 1, -0.9); kit.ball(moon, kit.lit('#fff3c8'), 0.24); kit.halo(moon, '#fff0c0', 1.2, 0, 0, 0, { strength: 0.35 })
    const HOWL = [1.2, 2.4, 3.5, 4, 4.4]
    secret('wolf', den, {
      seconds: 9.5, focus: 0.084, look: [0, 0.75, 0.1], photo: 5.2, walk: [[0, 8, 13, 0.7], [9.5, 0, 13, 0.7]], when: 'night', otherwise: 'Something is asleep behind the rock. Several somethings. Try after dark.',
      cues: [...HOWL.map((s, i): Cue => [s, () => { const f = i < 2 ? 260 + i * 70 : 620 + i * 60, l = i < 2 ? 1.6 : 0.6; sound.glide(f, f * 1.6, { dur: l * 0.5, vol: 0.1 }); sound.glide(f * 1.6, f * 1.25, { dur: l, vol: 0.1, delay: l * 0.4 }) }]), [6.4, () => sound.glide(900, 1200, { dur: 0.15, vol: 0.08 })], [7, () => { for (let i = 0; i < 5; i++) sound.glide(300 + i * 90, 480 + i * 130, { dur: 0.9, vol: 0.05, delay: i * 0.07 }) }]],
      play(t) { show(moon, hold(t, 0.1, 0.9, 8.8, 9.3)); pack.forEach(({ g, head, y, turn }, i) => { const a = HOWL[i], up = hold(t, a - 0.3, a, a + (i < 2 ? 1.8 : 0.7), a + (i < 2 ? 2.2 : 1)) + hold(t, 6.9, 7.2, 8.4, 8.8); head.rotation.z = 1.05 * up; g.position.y = y + (i > 1 ? 0.05 * Math.abs(Math.sin(t * 9 + i)) * hold(t, 5.6, 5.9, 6.6, 6.8) : 0); g.rotation.y = turn; head.rotation.y = 0.5 * hold(t, 5.6, 5.9, 6.5, 6.8) * (i % 2 ? 1 : -1) }) },
      idle(t) { moon.visible = false; pack.forEach(({ head }, i) => (head.rotation.y = 0.4 * Math.sin(t * 0.7 + i * 1.7))) },
    })

    // ---------- the reactor ----------
    const lab = stand('kjeller'), dome = kit.live(lab, 0, 0, -0.1), lid = kit.live(dome, 0, 0.36, 0); kit.disk(dome, '#e6e1d3', 0.34, 0.36, 0, 0, 0, 0.34, 20); kit.disk(dome, kit.window, 0.345, 0.06, 0, 0.2, 0, 0.345, 20); kit.mesh(lid, new T.SphereGeometry(0.35, 20, 8, 0, TAU, 0, Math.PI / 2), '#9fb3bd'); kit.block(lab, '#d9c3a0', 0.5, 0.26, 0.24, 0.68, -0.3, { turn: 0.2 }); kit.disk(lab, '#c9b49a', 0.05, 0.6, -0.42, 0, -0.35, 0.035, 10); kit.box(lab, '#8c919a', 1.4, 0.02, 0.16, 0, 0, 0.76); const biplane = kit.live(lab, -0.45, 0.03, 0.76); kit.ball(biplane, '#e9b23b', 0.16, 0, 0.09, 0, 0.035, 0.035); for (const y of [0.07, 0.17]) kit.box(biplane, '#f1e4c8', 0.08, 0.01, 0.4, 0.05, y, 0); kit.box(biplane, '#f1e4c8', 0.05, 0.08, 0.01, -0.14, 0.09, 0)
    const people = [['#2f3a5c', '#5b8fd0'], ['#e8782a', '#ffd24a']].map(([c, barrel], i) => { const g = doll(kit, lab, c, { hair: i ? '#d9c9a0' : '#6d4630', trousers: i ? '#3a4660' : '#4a4658' }), b = kit.live(g, 0, 0.18, 0.17); kit.disk(b, barrel, 0.075, 0.16, 0, 0, 0, 0.075, 12); kit.ring(b, '#22242e', 0.077, 0.008, 0, 0.08, 0).rotation.x = Math.PI / 2; if (i) { kit.disk(b, '#ffb020', 0.075, 0.05, 0, 0.165, 0, 0.075, 14); for (const s of [-1, 1]) kit.ball(g, '#e9c98a', 0.05, s * 0.05, 0.03, 0.04, 0.035, 0.075) } else for (const s of [-1, 1]) kit.box(g, '#c98a4a', 0.03, 0.015, 0.36, s * 0.05, 0, 0.03); return { g, b } })
    const spark = kit.live(lab, 0, 0.75, -0.1), core = kit.lit('#7fe8ff'); kit.ball(spark, core, 0.07); const orbits = [0, 1, 2].map((i) => { const o = kit.live(spark); o.rotation.set(i * 1.05, 0.4, i * 1.05); kit.ring(o, core, 0.3, 0.009); const e = kit.live(o); kit.ball(e, kit.lit('#ffffff'), 0.035, 0.3, 0, 0); return e }); kit.halo(spark, '#7fe8ff', 1.4, 0, 0, 0, { strength: 0.5, always: true })
    secret('atom', lab, {
      seconds: 10, focus: 0.08, look: [0, 0.75, 0.1], photo: 7,
      cues: [...step(0.5, 0.28, 8, 55, 'wood', 0.1), [2.9, () => sound.tune('60:.5 64:.5 67', { bpm: 220, voice: 'wood', vol: 0.12 })], [3.7, () => sound.glide(200, 380, { dur: 0.6, vol: 0.07, type: 'sawtooth' })], [4.6, () => splash(lab.localToWorld(V(0, 0.45, -0.1)), 14)], [5.6, () => sound.note(43, { voice: 'wood', vol: 0.25 })], [6, () => { [48, 55, 60, 64, 67].forEach((n, i) => sound.note(n, { voice: 'organ', dur: 2.6, vol: 0.06, delay: i * 0.12 })) }], [8, () => sound.tune('79:.5 84', { bpm: 240, voice: 'glass', vol: 0.09 })]],
      play(t) {
        const lift = hold(t, 3.6, 4.1, 5.1, 5.6); lid.position.set(0, 0.36 + 0.5 * lift, -0.12 * lift); lid.rotation.x = -0.5 * lift
        people.forEach(({ g, b }, i) => { const s = i ? 1 : -1, k = ramp(t, 0.4, 2.7), give = part(t, 4, 4.6), joy = hold(t, 6.3, 6.6, 9, 9.3); show(g, hold(t, 0.1, 0.5, 9.3, 9.8), 0.95); g.position.set(s * lerp(0.9, 0.42, k), 0.02 + 0.02 * Math.abs(Math.sin(t * 11)) * hold(t, 0.4, 0.6, 2.5, 2.8) + 0.08 * joy * Math.abs(Math.sin(t * 8 + i)), 0.38); face(g, -s, lerp(0.2, -0.6, ramp(t, 3.4, 3.8)) + 1.3 * joy); b.visible = give < 1; b.position.set(0, 0.18 + 0.32 * give + 0.35 * hop(give, 0, 1), 0.17 + 0.36 * give); b.rotation.x = give * 2.5 })
        const on = hold(t, 5.8, 6.4, 8.9, 9.5); show(spark, on, 1.1); spark.position.y = 0.55 + 0.55 * on; orbits.forEach((o, i) => (o.rotation.z = t * (3 + i)))
      },
    })

    // ---------- the ironworks ----------
    const works = stand('works'), mill = kit.live(works, -0.15, 0, -0.25); works.rotation.y = 0.35; kit.house(mill, '#b8604a', 0, 0, { w: 0.62, d: 0.8, h: 0.36, turn: Math.PI / 2, chimney: false, roof: '#54505a' }); kit.box(mill, kit.glow('#ff8a3a', '#7a3f2a', 1.6), 0.2, 0.24, 0.03, 0.05, 0, 0.32); const stack = kit.group(mill, -0.32, 0, 0.0); kit.disk(stack, '#a5533f', 0.09, 0.95, 0, 0, 0, 0.065, 12); kit.disk(stack, '#6b3a30', 0.08, 0.05, 0, 0.92, 0, 0.08, 12)
    for (const [x, z, c] of [[0.62, -0.5, '#e8c36a'], [1.24, -0.24, BARN]] as const) kit.house(works, c, x, z, { w: 0.26, d: 0.36, h: 0.2, turn: 0.2, roof: ROOFS[0] })
    const flames = kit.live(works, -0.15, 0.2, -0.05), tongues = [0, 1, 2, 3, 4].map((i) => { const f = kit.live(flames, -0.3 + i * 0.15, 0, 0); kit.cone(f, kit.lit(i % 2 ? '#ffb020' : '#ff6a2a'), 0.1, 0.42, 0, 0, 0, 7); return f }), anna = doll(kit, works, '#22242e', { skirt: '#22242e', hair: '#22242e' }), point = limb(kit, anna, '#22242e', 1); kit.ball(anna, '#ffffff', 0.06, 0, 0.36, 0.03, 0.02, 0.06); anna.position.set(0.44, 0, 0.36); anna.rotation.y = -0.5; anna.scale.setScalar(0.95)
    const stoves = Array.from({ length: 5 }, () => stove(kit, works)), smokes = [0, 1, 2].map(() => kit.cloud(works, 0, 0, 0, 0.2, '#9a9aa2'))
    every((t) => smokes.forEach((s, i) => { const k = (t * 0.22 + i / 3) % 1; s.position.set(-0.47 + 0.4 * k * k, 1 + 0.8 * k, -0.25); s.scale.setScalar(0.09 + 0.16 * Math.sin(Math.PI * Math.min(1, k * 1.05))) }))
    secret('anna', works, {
      seconds: 11, focus: 0.084, look: [0, 0.45, 0.1], photo: 9,
      cues: [[0.3, () => sound.tune('67 67', { bpm: 260, voice: 'wood', vol: 0.15 })], ...step(1, 0.35, 8, 50, 'bell', 0.09), [4, () => { sound.hiss({ from: 500, to: 1600, dur: 1.6, vol: 0.2 }); sound.tune('74:.3 74:.3 74:.3 74:.3 74:.3', { bpm: 200, vol: 0.1 }) }], [5.8, () => sound.note(36, { voice: 'wood', vol: 0.35, dur: 0.6 })], [6.6, () => sound.note(48, { voice: 'wood', vol: 0.3 })], [6.9, () => sound.note(48, { voice: 'wood', vol: 0.3 })], ...step(7.2, 0.16, 7, 62, 'wood', 0.16), [8.6, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 220, voice: 'brass', vol: 0.09 })]],
      play(t) {
        // Stoves go out, the works burn down, she stamps her foot, the works get up again, and stoves go out.
        const down = ramp(t, 5.2, 6) * (1 - pop(part(t, 7.2, 8.4))); mill.scale.set(1, Math.max(0.14, 1 - 0.86 * down), 1); show(flames, hold(t, 3.9, 4.5, 5.6, 6.3)); flames.position.y = 0.46 - 0.38 * down; tongues.forEach((f, i) => f.scale.set(1, 0.7 + 0.5 * Math.sin(t * 13 + i * 2), 1))
        const stamp = hop(t, 6.4, 6.65) + hop(t, 6.7, 6.95); anna.position.y = 0.1 * stamp; point.rotation.x = -1.5 * (hold(t, 0.4, 0.7, 3.4, 3.8) + hold(t, 7, 7.2, 9.8, 10.2)) - 0.3 * Math.sin(t * 9) * hold(t, 0.6, 0.8, 3, 3.4)
        stoves.forEach((s, i) => { const a = i < 2 ? 1 + i * 1.1 : 8.2 + (i - 2) * 0.45, k = part(t, a, a + (i < 2 ? 2.4 : 2)); show(s, k > 0 && k < 1 ? Math.min(ramp(k, 0, 0.12), 1 - ramp(k, 0.88, 1)) : 0, 1.05); s.position.set(lerp(-0.1, i < 2 ? -0.28 : -0.6 + (i - 2) * 0.26, ramp(k, 0.05, 0.8)),0.03 + 0.05 * Math.abs(Math.sin(t * 9 + i)), lerp(0.1, 0.95, k)); s.rotation.set(0, 0.2, 0.12 * Math.sin(t * 9 + i)) })
      },
    })

    // ---------- the timber booms ----------
    const fet = spot(59.922, 11.168), boom = kit.live(root, fet.x, land.water + 0.005, fet.z), yard = kit.group(boom), hut = at('fetsund'); boom.rotation.y = BOOM_TURN
    for (const x of [-0.6, -0.2, 0.2, 0.6]) kit.box(yard, '#b9a07c', 0.06, 0.04, 0.72, x, 0, 0.22); kit.box(yard, '#b9a07c', 1.3, 0.045, 0.08, 0, 0, -0.17); kit.house(yard, BARN, 0.62, -0.22, { w: 0.18, d: 0.22, h: 0.15, chimney: false, y: 0.03, roof: ROOFS[1] }); kit.house(root, BARN, hut.x, hut.z, { w: 0.3, d: 0.5, h: 0.24, y: level(hut.x, hut.z, 0.3, 0.5, 0.6), turn: 0.6, roof: ROOFS[1] }); kit.house(root, WHITE, hut.x + 0.64, hut.z + 0.1, { w: 0.26, d: 0.3, h: 0.22, y: level(hut.x + 0.64,hut.z + 0.1, 0.26, 0.3, 0), roof: ROOFS[0] })
    const COLS = ['#e2453a', '#ffc93c', '#3fa9e0'], woods = Array.from({ length: 12 }, (_, i) => { const l = kit.live(boom); kit.disk(l, i % 2 ? '#a67a4c' : '#9a6e44', 0.036, 0.44, 0, 0, -0.22, 0.036, 8).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.disk(l, COLS[i % 3], 0.037, 0.03, 0, 0, s * 0.215 - 0.015, 0.037, 8).rotation.x = Math.PI / 2; return l }), hook = doll(kit, boom, '#33638c', { hat: '#6b4a35' }), arms = [-1, 1].map((s) => limb(kit, hook, '#33638c', s)); kit.rod(arms[1], '#c9a56a', [0, -0.05, -0.1], [0, -0.42, 0.62], 0.012)
    const LANE = [-0.4, 0, 0.4], drift = (i: number, t: number) => { const s = 0.6 + i * 0.58, k = part(t, s, s + 0.9), q = part(t, s + 0.9, s + 1.7), lane = LANE[i % 3], n = Math.floor(i / 3); return { on: t > s - 0.3, x: lerp(0, lane + (n % 2 ? 0.05 : -0.05), ramp(q, 0, 0.5)), z: lerp(lerp(-1.3, -0.42, k), 0.5 - n * 0.02 - (n > 1 ? 0.42 : 0), ramp(q, 0.3, 1)) } }
    secret('booms', boom, {
      seconds: 10.5, focus: 0.078, look: [0, 0.25, 0.1], photo: 6, walk: [[0, 14, 34, 1]],
      cues: [[0.2, () => sound.hiss({ from: 500, to: 900, dur: 1.5, vol: 0.06 })], ...woods.map((_, i): Cue => [1.5 + i * 0.58, () => sound.note([60, 64, 67][i % 3], { voice: 'wood', vol: 0.18, dur: 0.2 })]), [8.9, () => sound.glide(500, 900, { dur: 0.4, vol: 0.07 })], [9.25, () => splash(boom.localToWorld(V(0, 0.05, 0.1)), 36)]],
      play(t) {
        woods.forEach((l, i) => { const p = drift(i, t), w = V(p.x, 0, p.z).applyAxisAngle(V(0, 1, 0), BOOM_TURN), river = ways.glomma.at(ways.glomma.near(boom.position.x + w.x, boom.position.z + w.z)); show(l, p.on ? 1 - ramp(t, 9.7, 10.3) : 0); l.position.set(p.x, 0.012 + Math.max(0, river.y - boom.position.y) * ramp(p.z, -0.55, -0.9) + 0.008 * Math.sin(t * 3 + i), p.z); l.rotation.y = 0.06 * Math.sin(i * 5) }) // down with the river first
        const i = Math.min(11, Math.max(0, Math.floor((t - 1.2) / 0.58))), lane = LANE[i % 3], fall = ramp(t, 8.9, 9.3); show(hook, hold(t, 0.1, 0.4, 9.28, 9.4), 0.85); hook.position.set(0.1 * Math.sin(t * 3), 0.045 + 0.03 * Math.abs(Math.sin(t * 5.4)) + 0.3 * hop(fall, 0, 1) - 0.1 * fall, -0.17 + 0.3 * fall); hook.rotation.set(-fall * 1.4, lane * 1.4, 0.25 * Math.sin(t * 22) * hold(t, 8.3, 8.5, 8.9, 9)); arms.forEach((a) => (a.rotation.x = -0.9 - 0.4 * Math.sin(t * 10.8)))
        if (t === 0) hook.visible = false
      },
      idle(t) { woods.forEach((l, i) => { l.visible = i < 6; const p = drift(i, 30); l.scale.setScalar(1); l.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 2 + i), p.z) }); show(hook, 1, 0.85); hook.position.set(0.3 * Math.sin(t * 0.4), 0.045, -0.17); hook.rotation.set(0, Math.cos(t * 0.4) > 0 ? 1.2 : -1.2, 0); arms.forEach((a) => (a.rotation.x = -0.9 + 0.1 * Math.sin(t * 2))) },
    })

    // ---------- the bear in the bush ----------
    // Seen at rest: a ladder up to an open window, a small white face in it, and two striped men behind a bush.
    const villa = stand('villa'); villa.rotation.y = -0.6; kit.house(villa, '#f4efe2', 0, -0.15, { w: 0.5, d: 0.66, h: 0.5, floors: 2, roof: '#4a5560', turn: Math.PI / 2 }); kit.box(villa, '#f4efe2', 0.24, 0.24, 0.16, 0.17, 0, 0.16); kit.flag(villa, 0.5, 0, 0.1, { h: 0.8 }); kit.tree(villa, -0.62, -0.34, 0.5)
    kit.box(villa, '#fff8ec', 0.2, 0.22, 0.03, -0.16, 0.29, 0.1); kit.box(villa, kit.glow('#ffd58a', '#2b3140'), 0.16, 0.18, 0.03, -0.16, 0.31, 0.105); for (const s of [-1, 1]) kit.box(villa, '#fff8ec', 0.02, 0.18, 0.09, -0.16 + s * 0.1, 0.31, 0.15)
    for (const s of [-1, 1]) kit.rod(villa, '#c98a3a', [-0.16 + s * 0.055, 0, 0.34], [-0.16 + s * 0.055, 0.36, 0.13], 0.011); for (let i = 1; i < 7; i++) kit.rod(villa, '#c98a3a', [-0.215, i * 0.05, 0.34 - i * 0.029], [-0.105, i * 0.05, 0.34 - i * 0.029], 0.009)
    const bush = kit.live(villa, -0.5, 0, 0.68); for (const [x, y, z, r] of [[0, 0.1, 0, 0.17], [-0.14, 0.08, 0.08, 0.12], [0.13, 0.08, -0.06, 0.13]]) kit.ball(bush, '#4f8f4a', r, x, y, z)
    const crooks = [0, 1].map(() => { const g = doll(kit, villa, '#e9e6de', { trousers: '#22242e', hair: '#22242e' }); for (const y of [0.17, 0.23, 0.29]) kit.disk(g, '#22242e', 0.1 - (y - 0.17) * 0.12, 0.025, 0, y, 0, 0.098 - (y - 0.17) * 0.14, 10); kit.box(g, '#22242e', 0.15, 0.035, 0.03, 0, 0.42, 0.075); return g }), marie = kit.live(villa); kit.ball(marie, '#fdfcf6', 0.1, 0, 0.09, 0, 0.065, 0.06); kit.ball(marie, '#fdfcf6', 0.055, 0.1, 0.14, 0, 0.05, 0.05); kit.ball(marie, '#e9e2d0', 0.028, 0.145, 0.13, 0, 0.022, 0.025); kit.ball(marie, '#22242e', 0.01, 0.17, 0.135, 0); for (const s of [-1, 1]) { kit.ball(marie, '#fdfcf6', 0.018, 0.09, 0.19, s * 0.035); kit.ball(marie, '#22242e', 0.008, 0.142, 0.155, s * 0.022); for (const x of [-0.06, 0.06]) kit.rod(marie, '#fdfcf6', [x, 0, s * 0.035], [x, 0.08, s * 0.035], 0.02) }
    const police = doll(kit, villa, '#22305a', { hat: '#22305a', trousers: '#22305a' }), torch = kit.live(police, 0.09, 0.28, 0.08), beam = new T.MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: 0.4, depthWrite: false }); kit.box(torch, '#22242e', 0.03, 0.03, 0.09); kit.cone(torch, beam, 0.13, 0.5, 0, -0.5, 0, 12).position.set(0, 0.015, 0.05); torch.children[1].rotation.x = -Math.PI / 2; torch.children[1].position.set(0, 0.015, 0.55)
    const LAIR = [V(-0.43, 0, 0.33), V(-0.62, 0, 0.45)], AWAY = [V(0.6, 0, 0.42), V(0.5, 0, 0.8)], DUCK = -0.2, tiptoe = new T.CatmullRomCurve3([V(-0.16, 0, 0.4), V(0.04, 0, 0.56), V(-0.02, 0, 0.78), V(-0.24, 0, 0.82)])
    const lurk = (g: T.Object3D, i: number, up: number, turn: number) => { show(g, 1, 0.8); g.position.copy(LAIR[i]).setY(lerp(DUCK, 0.02, up)); g.rotation.set(0, turn, 0) }
    const indoors = (k = 1) => { show(marie, k, 1.1); marie.position.set(-0.16, 0.32, 0.09); marie.rotation.set(0, -1.25, 0) }
    secret('marie', villa, {
      seconds: 12.4, focus: 0.074, look: [-0.2, 0.32, 0.35], photo: 10,
      cues: [...step(0.4, 0.3, 4, 43, 'wood', 0.12), ...step(1.6, 0.2, 4, 55, 'wood', 0.1), ...step(3.3, 0.36, 5, 43, 'wood', 0.12), [5.2, () => sound.tune('74 74', { bpm: 300, voice: 'bell', vol: 0.1 })], [5.5, () => sound.glide(700, 300, { dur: 0.35, vol: 0.08 })], [6, () => sound.hiss({ from: 900, to: 500, dur: 0.3, vol: 0.14 })], ...step(7.2, 0.35, 5, 50, 'wood', 0.12), [9.4, () => sound.tune('72:.5 76:.5 79:1.5', { bpm: 220, voice: 'glass', vol: 0.1 })]],
      play(t) {
        const flee = ramp(t, 5.7, 7), k = ramp(t, 3.2, 5.2), out = ramp(t, 9.2, 9.7), climb = hold(t, 1.6, 2.3, 2.5, 3.1), back = t > 11.9
        crooks.forEach((g, i) => {
          if (t <= 0 || back) return lurk(g, i, 0, 0)
          show(g, 1 - ramp(t, 6.7, 7.1), 0.8)
          const go = ramp(t, 0.3, 1.5), u = Math.max(0, k - i * 0.42 * ramp(k, 0, 0.4)), p = tiptoe.getPoint(u), q = tiptoe.getPoint(Math.min(1, u + 0.02)), wait = i ? V(-0.34, 0, 0.42) : V(-0.16, 0, 0.4)
          if (i) p.lerp(wait, 1 - ramp(t, 3.6, 4.4))
          const x = t < 3.2 ? lerp(LAIR[i].x, wait.x, go) : lerp(p.x, AWAY[i].x, flee), z = t < 3.2 ? lerp(LAIR[i].z, wait.z, go) - (i ? 0 : 0.17 * climb) : lerp(p.z, AWAY[i].z, flee), walking = t < 1.5 || (t > 3.2 && t < 5.2) || t > 5.7
          g.position.set(x, lerp(DUCK, 0.02, ramp(t, 0, 0.4)) + (i ? 0 : 0.2 * climb) + (walking ? (0.03 + 0.05 * flee) * Math.abs(Math.sin(t * (flee > 0 ? 16 : 7.5) + i * 1.5)) : 0), z)
          if (flee > 0) face(g, AWAY[i].x - p.x, AWAY[i].z - p.z); else if (t < 1.5) face(g, 1, 0.25); else if (t < 3.2) face(g, i ? 0.3 : 0, i ? 1 : -1); else face(g, q.x - p.x || -1, q.z - p.z)
          g.rotation.x = walking ? 0.15 : 0
        })
        if (t < 2.3) indoors(); else if (back) indoors(ramp(t, 11.9, 12.3)); else {
          const take = ramp(t, 2.3, 2.6), drop = part(t, 5.6, 6.05), c = crooks[0].position; show(marie, 1 - ramp(t, 11.4, 11.8), 1.1)
          if (t < 5.6) marie.position.set(-0.16, 0.32, 0.09).lerp(V(c.x, c.y + 0.4, c.z), take); else marie.position.set(lerp(-0.24, -0.5, drop) + 0.12 * out, lerp(0.42, 0.04, drop) + 0.3 * hop(drop, 0, 1) + 0.24 * out, lerp(0.82, 0.68, drop) + 0.16 * out)
          marie.rotation.set(0, t < 5.6 ? lerp(-1.25, -0.3, take) : -0.95, 0.1 * Math.sin(t * 9) * out * (1 - ramp(t, 10.6, 11.2)))
        }
        bush.rotation.z = 0.12 * boing(t, 6, 20, 4) + 0.08 * boing(t, 9.2, 20, 4)
        show(police, hold(t, 6.9, 7.3, 11.4, 11.8), 0.85); const w = ramp(t, 7.1, 8.9); police.position.set(lerp(0.55, 0.02, w), 0.02 + 0.02 * Math.abs(Math.sin(t * 9)) * (1 - ramp(t, 8.8, 9)) + 0.06 * hold(t, 9.5, 9.7, 10.8, 11) * Math.abs(Math.sin(t * 8)), lerp(0.5, 0.66, w)); face(police, -1, lerp(0.3, -0.15, w)); torch.rotation.y = 0.4 * Math.sin(t * 3) * (1 - w)
      },
      // They come up to look at the house, and duck again. The bear looks back.
      idle(t) { crooks.forEach((g, i) => { const c = (t + i * 0.5) % 5; lurk(g, i, hold(c, 0.6, 1, 3.8, 4.1), 0.9 + 0.8 * Math.sin(t * 1.3 + i * 2)) }); marie.rotation.y = -1.25 + 0.3 * Math.sin(t * 0.9) },
    })
  },
})

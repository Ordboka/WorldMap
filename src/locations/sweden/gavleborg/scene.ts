import type * as T from 'three'
import { defineScene } from '@/core/types'
import type { Roof } from '@/engine/cars'
import { dice, lerp } from '@/engine/ease'
import { dress, journey, shuttle } from '../land'
import { eaves } from '../eaves'
import { train, turns } from '../vehicles'
import { DRIFT, GREY, SNOW, dusk, field, ground } from './ground'
import place from './location'
import { WARM, block, church, cottage, spruce, star } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south: Gävle in front, the open sea on the right, and forest all the way to the top.
  view: { yaw: 8, pitch: 47, distance: 40, target: [1.4, 0, 1.3], portrait: { yaw: 0, pitch: 52, distance: 50, target: [0.4, 0, 0] } },
  // Three in the afternoon, the week before Christmas.
  sky: { day: ['#22386e', '#e9a68f'], night: ['#070c24', '#2c3c6c'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, squeeze: 0.82, top: kit.water('#1d4469', '#4d7ea6'), soil: '#6f5a58', rock: '#5f6170' })
    const lines = dress(kit, root, land, { tint: dusk, ice: kit.paint('#a3c4e4'), pale: GREY, road: '#7f8ba0' })
    waters('night', journey(land, [[lines.stam, undefined, [60.8, 17.12]], [lines.kust]], [[60.68, 17.31, 'Gävle']]))
    // Västmanland meets this county in one single point, at the river. That is not next door, so it gets no sign.
    const corner = land.at(60.195, 16.705); locate(land.locate); beyond({ ...land, taken: (x, z) => x > corner[0] - 9 && x < corner[0] + 1.5 && z > corner[1] - 0.5 })
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['gavle', 0.8], ['snow', 0.7], ['cars', 0.7], ['farm', 0.9], ['bandy', 0.8], ['staffan', 0.7]] as const) { const s = land.spot(k); for (const x of [-0.7, 0, 0.7]) land.keep(s.x + x, s.z + s.r + r * 0.6, r) }

    // ---------- churches, towns and villages, all with the lights on ----------
    for (const [lat, lon] of [[61.35, 16.45], [61.73, 17.0], [61.83, 16.16], [61.38, 15.88], [60.9, 16.75], [60.56, 16.35], [61.27, 16.97], [61.99, 16.65], [61.98, 17.35], [61.8, 15.75]]) { const [x, z] = land.clearing(lat, lon, 0.33), [u, v] = land.at(lat, lon); if (x !== u || z !== v || land.free(x, z, 0.2)) church(kit, root, x, z, land.floor(x, z) - 0.01, 0.95) }
    const towns = [[60.66, 17.2, 2.1], [61.73, 17.1, 1.2], [61.3, 17.06, 1.1], [60.61, 16.78, 0.9]].map(([a, b, r]) => [...land.at(a, b), r])
    const roofs = eaves(0.24)
    for (const h of land.homes) {
      const town = towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r), y = h.y - 0.02, tight = land.clear(h.x, h.z) < 0.42
      if (!(town ? roofs(h.x, h.z, 0.27, tight ? 0.2 : 0.34, h.turn) : roofs(h.x, h.z, 0.24, tight ? 0.24 : 0.36, h.turn))) continue
      if (town) cottage(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.27, d: tight ? 0.2 : 0.34, h: 0.27, floors: 2, wall: ['#d9a05f', '#c97a55', '#d9cdb4', '#a85445', '#cbb078', '#8f9db3'][h.i % 6] })
      else cottage(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 7 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d: tight ? 0.24 : 0.36, h: h.i % 5 === 1 && !tight ? 0.3 : 0.19, floors: h.i % 5 === 1 && !tight ? 2 : 1 })
      if (h.i % 4 === 0) { const g = kit.group(root, h.x, y, h.z); g.rotation.y = h.turn; star(kit, g, 0.05, 0, (town || h.i % 5 === 1 ? 0.24 : 0.16), (tight ? 0.13 : 0.19)) }
    }
    // The middle of Gävle, around its own page.
    const m = land.spot('gavle'), town = kit.live(root, m.x, m.y, m.z); block(kit, town, '#d9a55c', 0.62, 0.52, 0.3, -0.5, -0.98); block(kit, town, '#c98062', 0.5, 0.62, 0.3, 0.12, -1.02); block(kit, town, '#dccfae', 0.44, 0.48, 0.28, 0.67, -0.9, 0, -0.35); block(kit, town, '#a9584a', 0.3, 0.44, 0.44, -1.06, -0.42, 0, 0.2)
    const tree = kit.live(root, m.x - 0.95, m.y, m.z + 0.12); tree.name = 'goat tree'; spruce(kit, tree, 0, 0, 0.8, 0, 1, true); star(kit, tree, 0.07, 0, 0.8, 0, '#ffe08a')
    // Sandviken makes steel, day and night.
    const w = land.spot('sandviken'), works = kit.group(root, w.x, w.y - 0.01, w.z)
    for (const [x, z, a, h, d] of [[-0.12, 0.05, 0.9, 0.24, 0.3], [0.1, -0.28, 0.7, 0.3, 0.26]] as const) { kit.box(works, '#8a4a3e', a, h, d, x, 0, z); for (let i = 0; i < 4; i++) { const r = kit.cut(works, SNOW, [[-a / 8, 0], [a / 8, 0], [a / 8, 0.1]], d + 0.02, x - a / 2 + ((i + 0.5) * a) / 4, h, z); r.name = 'roof'; kit.box(works, kit.lit('#ff9a3d'), a / 6, h * 0.4, 0.01, x - a / 2 + ((i + 0.5) * a) / 4, h * 0.25, z + d / 2) } }
    const stacks = [[0.42, 0.1], [-0.42, -0.24]].map(([x, z]) => { kit.disk(works, '#7a4138', 0.05, 0.75, x, 0, z, 0.035, 10); return [w.x + x, w.y + 0.78, w.z + z] })

    // ---------- the forest, white from top to toe ----------
    land.plant(1500, (x, z, m, i) => {
      if (field(x, z, m) ? dice(i, 1) > 0.1 : dice(i, 1) > 0.9) return
      const size = 0.42 + 0.26 * dice(i, 2); return (a, b, y) => spruce(kit, root, a, b, size, y, i)
    }, { room: 0.26 })
    // Ski tracks over the fields, two by two.
    for (const pts of [[[61.63, 16.5], [61.58, 16.62], [61.6, 16.8], [61.68, 16.9]], [[61.25, 16.1], [61.18, 16.3], [61.2, 16.55]], [[61.75, 15.4], [61.68, 15.6], [61.7, 15.85]]] as [number, number][][]) for (const s of [-0.02, 0.02]) for (let i = 1; i < pts.length; i++) { const [x, z] = land.at(...pts[i - 1]), [u, v] = land.at(...pts[i]), n = Math.ceil(Math.hypot(u - x, v - z) / 0.12); for (let k = 0; k < n; k++) { const [a, b, c, d] = [lerp(x, u, k / n), lerp(z, v, k / n) + s, lerp(x, u, (k + 1) / n), lerp(z, v, (k + 1) / n) + s]; if (land.free(a, b, 0.02) && land.free(c, d, 0.02)) kit.rod(root, '#7f97bd', [a, land.floor(a, b) + 0.004, b], [c, land.floor(c, d) + 0.004, d], 0.007) } }
    // Two moose, who do not mind.
    for (const [lat, lon, turn] of [[61.05, 16.05, 0.5], [61.66, 15.2, -0.4]]) { const [x, z] = land.clearing(lat, lon, 0.3), g = kit.group(root, x, land.floor(x, z), z), c = '#4b3a36'; g.rotation.y = turn; kit.ball(g, c, 0.15, 0, 0.27, 0, 0.09, 0.07); kit.ball(g, c, 0.07, 0.09, 0.33, 0, 0.07, 0.06); for (const u of [-0.1, 0.1]) for (const s of [-1, 1]) kit.rod(g, '#8d8480', [u, 0, s * 0.035], [u, 0.24, s * 0.035], 0.014); kit.ball(g, c, 0.09, 0.22, 0.34, 0, 0.035, 0.035).rotation.z = -0.5; for (const s of [-1, 1]) kit.ball(g, '#b8a389', 0.06, 0.16, 0.42, s * 0.09, 0.014, 0.06) }

    // ---------- trains, a snowplough with everybody behind it, smoke, and a ship on its way home ----------
    const express = train(kit, root, 'sj3000', 4), coast = turns(kit, root, every, 3, ['night', 'xtag']), inland = train(kit, root, 'xtag', 2), west = train(kit, root, 'bergslagen', 3)
    const plough = kit.live(root); kit.box(plough, '#e58a2a', 0.13, 0.12, 0.12, 0.1, 0.04, 0); kit.box(plough, '#33405a', 0.1, 0.045, 0.125, 0.12, 0.11, 0); kit.box(plough, '#d97c22', 0.2, 0.1, 0.12, -0.07, 0.04, 0); kit.box(plough, '#8d8f96', 0.18, 0.03, 0.1, -0.07, 0.135, 0); kit.box(plough, '#2a2730', 0.34, 0.04, 0.1, 0, 0.01, 0); const blade = kit.box(plough, '#f0b23a', 0.02, 0.09, 0.2, 0.21, 0.005, 0); blade.rotation.y = 0.45; kit.ball(plough, kit.lit('#ffb52e'), 0.022, 0.12, 0.175, 0)
    const spray = kit.live(plough, 0.24, 0.04, 0.09); for (let i = 0; i < 6; i++) kit.ball(spray, DRIFT, 0.03 + 0.015 * dice(i, 1), -0.05 * i, 0.03 + 0.03 * dice(i, 2), 0.013 * i, 0.03)
    const cars = ['#c8402f', '#e9e3d6', '#3f78b5', '#4f8a5a', '#e2a93a', '#2f3440', '#c96f43', '#d8dbe0'].map((c) => { const g = kit.car(root, c); const { y, x, long } = g.userData.roof as Roof; kit.box(g, DRIFT, long - 0.01, 0.035, 0.19, x, y - 0.005, 0); g.scale.setScalar(0.42); return g })
    const smoke = stacks.map(([x, y, z]) => { const g = kit.live(root, x, y, z), k = 1.5; for (let n = 0; n < 4; n++) kit.ball(g, '#c5b6bf', (0.035 + n * 0.018) * k, (0.03 * n + 0.02 * n * n) * k, (0.05 + n * 0.11) * k, 0); return g })
    const ship = kit.live(root); { const hull = kit.cut(ship, '#7f2f2c', [[-0.42, 0], [0.38, 0], [0.48, 0.12], [-0.42, 0.12]], 0.2); hull.name = 'hull'; kit.box(ship, '#e9e6df', 0.12, 0.2, 0.18, -0.33, 0.12, 0); kit.box(ship, kit.lit(WARM), 0.125, 0.03, 0.185, -0.33, 0.25, 0); for (let i = 0; i < 4; i++) kit.box(ship, ['#4f7a92', '#b8763c', '#5f8a5c', '#a84a3c'][i], 0.13, 0.08, 0.17, -0.17 + i * 0.14, 0.12, 0); kit.box(ship, SNOW, 0.56, 0.015, 0.17, 0.04, 0.2, 0); star(kit, ship, 0.05, -0.26, 0.4, 0) }
    const [ax, az] = land.at(60.72, 17.62), [bx, bz] = land.at(61.9, 18.3), L = lines.stam.way.long, q = nearestTo(lines.stam.way.pts, land.at(60.7, 17.32)) * L
    const trip = (o: T.Object3D, k: number) => { o.position.set(lerp(ax, bx, k), 0.01, lerp(az, bz, k)); o.rotation.y = Math.atan2(-(bz - az), bx - ax) }
    every((t) => {
      shuttle(express, lines.stam, t + 6, 0.7, [q + 1, L - 0.4]); shuttle(inland, lines.kust, t + 31, 0.5, [0.9, lines.kust.way.long * 0.42]); shuttle(coast, lines.kust, t + 3, 0.6, [lines.kust.way.long * 0.52, lines.kust.way.long - 0.4]); shuttle(west, lines.bergslag, t + 11, 0.55, [0.9, lines.bergslag.way.long - 0.4])
      // Nobody overtakes the plough. They all come back the other way, when it does.
      shuttle([plough, ...cars.slice(0, 4)], lines.e4, t + 20, 0.32, [2.2, lines.e4.way.long - 0.4], 0.42, 0.02); spray.scale.setScalar(0.85 + 0.2 * Math.sin(t * 13))
      ;[lines.r83, lines.r84w, lines.r50].forEach((l, i) => shuttle([cars[4 + i]], l, t + i * 9, 0.42, undefined, 0.48, 0.03)); shuttle([cars[7]], lines.r83, t + 40, 0.38, undefined, 0.48, 0.03)
      smoke.forEach((g, i) => { g.scale.set(1 + 0.1 * Math.sin(t * 0.9 + i), 1 + 0.13 * Math.sin(t * 0.7 + i * 2), 1); g.rotation.z = -0.08 * Math.sin(t * 0.5 + i) })
      const k = (t * 0.012) % 1; trip(ship, k < 0.5 ? k * 2 : 2 - k * 2); if (k >= 0.5) ship.rotation.y += Math.PI
    })
        const world = { kit, root, sound, sparks, secret, act, every }
    sights(world); secrets(world)
  },
})
/** How far along a line a spot is, from 0 to 1. */
function nearestTo(pts: { x: number; z: number }[], [x, z]: [number, number]) { let best = 0, d = 1e9; pts.forEach((p, i) => { const e = Math.hypot(p.x - x, p.z - z); if (e < d) { d = e; best = i } }); return best / (pts.length - 1) }

import type * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice } from '@/engine/ease'
import { dress, journey, nearest, shuttle, type Line } from '../land'
import { home } from '../shared'
import { train, turns } from '../vehicles'
import { AHEAD, FACE, ISLE, RIGHT, YAW, ground, heath, july, wooded } from './ground'
import place from './location'
import { TOWELS, bathhouse, caravan, faint, leafy, lighthouse, parasol, pine, plot, spare, turbine } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the sea, over the beaches, with the forest behind: the county is long and thin, and lies across the picture like this.
  view: { yaw: YAW, pitch: 45, distance: 42, target: [-0.7, 0, -0.7], portrait: { yaw: YAW, pitch: 52, distance: 66, target: [0.4, 0, 0] } },
  // The middle of July. No clouds to speak of, and a sky that is nearly white from the heat.
  sky: { day: ['#74bff0', '#f7fbfb'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { ...ISLE, top: kit.water('#2384ba', '#93d8e2'), soil: '#b39066', rock: '#7d756f' })
    const lines = dress(kit, root, land, { tint: july, step: 0.2, sea: ['#2384ba', '#93d8e2'] })
    waters('gothenburg', journey(land, [[lines.vastkust]], [[57.11, 12.35, 'Varberg']]))
    locate(land.locate); beyond(land)

    // Nothing tall between a find and the camera, which is out at sea.
    for (const [k, far] of [['grimeton', 1.2], ['ullared', 1.4], ['laholm', 1.2], ['onsala', 0.5], ['beach', 0.5], ['halmstad', 0.7], ['varberg', 0.7]] as const) { const s = land.spot(k); for (let n = 0.4; n < far; n += 0.6) for (const w of [-0.8, 0, 0.8]) land.keep(s.x + AHEAD[0] * (s.r + n) + RIGHT[0] * w, s.z + AHEAD[1] * (s.r + n) + RIGHT[1] * w, 0.55) }

    // ---------- what stands alone ----------
    // The bath house of Varberg on its poles, and its footbridge. The people in it are on the page of the town.
    { const { g } = plot({ kit, root }, 'bath', true), { deck } = bathhouse(kit, g); kit.box(g, '#c9ae86', 0.13, 0.025, 1.3, 0, deck - 0.03, -1.05); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { kit.rod(g, '#5c4a3c', [s * 0.05, -0.1, -0.52 - i * 0.22], [s * 0.05, deck, -0.52 - i * 0.22], 0.011); kit.rod(g, '#f7f4ec', [s * 0.062, deck, -0.52 - i * 0.22], [s * 0.062, deck + 0.075, -0.52 - i * 0.22], 0.006) } for (const s of [-1, 1]) kit.rod(g, '#f7f4ec', [s * 0.062, deck + 0.075, -0.45], [s * 0.062, deck + 0.075, -1.68], 0.007) }
    { const s = land.spot('tange'), g = kit.group(root, s.x, s.y, s.z); lighthouse(kit, g) }
    const spin: T.Object3D[] = []
    for (const [lat, lon] of [[56.86, 12.7], [56.875, 12.735], [56.89, 12.77], [57.0, 12.52], [57.015, 12.56], [56.61, 13.1], [56.6, 13.14], [56.59, 13.18], [57.3, 12.5], [57.29, 12.54], [56.78, 12.9], [56.79, 12.94], [56.43, 13.15], [56.42, 13.2]]) { const [x, z] = land.clearing(lat, lon, 0.14); if (land.reserved(x, z, 0)) spin.push(turbine(kit, root, x, land.floor(x, z) - 0.01, z, 0.9)) }
    for (const [lat, lon] of [[57.44, 12.0], [57.22, 12.42], [57.03, 12.42], [56.84, 12.82], [56.63, 12.93], [56.55, 13.2], [57.1, 13.1], [56.9, 13.17], [57.33, 12.4], [57.0, 12.9]]) { const [x, z] = land.clearing(lat, lon, 0.42, 0.36); if (!land.reserved(x, z, 0)) continue; const g = kit.group(root, x, land.floor(x, z) - 0.01, z); g.rotation.y = 0.2; const n = home(kit, g, 'skane', 0.1, 0, { w: 0.18, d: 0.24, h: 0.19, i: 1 }); n.rotation.y = Math.PI / 2; kit.box(g, '#f6f1e6', 0.16, 0.38, 0.16, -0.15, 0, 0); kit.cone(g, '#4b4a50', 0.125, 0.3, -0.15, 0.38, 0, 4).rotation.y = Math.PI / 4 }

    // ---------- houses: red inland, pale wood by the sea, stone and plaster in the towns ----------
    const towns = ([[57.49, 12.08, 1.0, 1], [57.12, 12.31, 1.2, 0], [56.9, 12.52, 1.2, 1], [56.68, 12.92, 1.5, 0], [56.52, 13.03, 0.7, 1]] as const).map(([a, b, r, wood]) => [...land.at(a, b), r, wood] as const)
    for (const h of land.homes) {
      if (land.reserved(h.x, h.z, 0.12) || land.clear(h.x, h.z) < 0.3) continue
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.36 ? 0.2 : 0.32, town = towns.find(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r), low = land.metres(h.x, h.z) < 28
      if (town) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.26, d, h: town[3] ? 0.2 : 0.28, floors: town[3] ? 1 : 2, wall: (town[3] ? ['#f3ead6', '#ecd48e', '#c9d8cf', '#f7f4ec', '#dfb49a', '#b9cbd8'] : ['#ecd9a8', '#d89b6a', '#f3ead6', '#c77f62', '#e3bd84', '#b8c0a4'])[h.i % 6] })
      else if (low && h.i % 5 < 3) home(kit, root, h.i % 2 ? 'town' : 'bohus', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.23, d, wall: ['#fbfaf5', '#f3e6c4', '#dfe9ea'][h.i % 3] })
      else home(kit, root, h.i % 7 === 3 ? 'ochre' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d, chimney: h.i % 2 === 0 })
    }

    // ---------- 150 kilometres of beach: huts in a row, and a parasol for everybody ----------
    const shore: { x: number; z: number; lat: number }[] = []; for (let lat = 56.5; lat < 57.36; lat += 0.0125) for (let lon = 11.95; lon < 13; lon += 0.004) { const [x, z] = land.at(lat, lon); if (land.height(x, z) > 0.03 && land.height(x + AHEAD[0] * 0.3, z + AHEAD[1] * 0.3) <= 0) { if (land.own(x, z)) shore.push({ x, z, lat }); break } }
    const cabins: [number, number][] = [], huts = (lat: number, n: number) => { const s = shore.reduce((a, b) => (Math.abs(b.lat - lat) < Math.abs(a.lat - lat) ? b : a)); let first: number | undefined; for (let i = 0; i < n; i++) { const u = (i - n / 2) * 0.235; for (let b = first ?? 0.5; b > -0.1; b -= 0.04) { const x = s.x + RIGHT[0] * u - AHEAD[0] * (0.62 - b), z = s.z + RIGHT[1] * u - AHEAD[1] * (0.62 - b), front = land.floor(x + AHEAD[0] * 0.2, z + AHEAD[1] * 0.2); if (front > 0.05 || !land.free(x, z, 0.07) || !land.own(x, z) || !land.level(x, z, 0.09, 0.07) || land.homes.some((h) => Math.hypot(h.x - x, h.z - z) < 0.46) || cabins.some(([a, c]) => Math.hypot(a - x, c - z) < 0.215)) continue; const y = land.floor(x, z), c = ['#4f9fc9', '#f0c93a', '#e0705a', '#6fb98a', '#ef8fa8', '#5b7fc0'][i % 6], g = kit.group(root, x, y - 0.005, z); g.rotation.y = FACE; g.scale.setScalar(0.65); kit.house(g, '#fbf8f0', 0, 0, { w: 0.165, d: 0.2, h: 0.17, roof: c, chimney: false, door: false }); kit.box(g, c, 0.07, 0.13, 0.018, 0, 0, 0.101); cabins.push([x, z]); land.keep(x, z, 0.09); first ??= b + 0.04; break } } }
    huts(57.03, 7); huts(56.88, 9); huts(56.76, 6); huts(56.6, 7); huts(57.2, 5)
    shore.forEach(({ x, z }, i) => { for (let k = 0; k < 3; k++) { const u = (dice(i, k) - 0.5) * 0.3, v = -0.05 - 0.2 * dice(i, k + 4), a = x + RIGHT[0] * u + AHEAD[0] * v, b = z + RIGHT[1] * u + AHEAD[1] * v; if (dice(i, k + 9) < 0.62 && land.floor(a, b) > 0.03 && land.floor(a, b) < 0.32 && land.free(a, b, 0.07)) { parasol(kit, root, a, land.floor(a, b), b, TOWELS[(i * 3 + k * 2) % 7], 0.4); land.keep(a, b, 0.09) } } })

    // ---------- beech and oak near the coast, pine and spruce inland, heather where the cows go ----------
    land.plant(1050, (x, z, metres, i) => {
      if (metres < 6) return false
      const s = 0.36 + 0.18 * dice(i, 2)
      if (!wooded(x, z, metres)) return dice(i, 1) < (heath(x, z, metres) ? 0.04 : 0.05) && ((a, b, y) => leafy(kit, root, a, b, y, s * 0.9, i))
      const deep = 0.25 + metres / 260 + 0.25 * Math.sin(x * 0.9 + z * 0.6)
      return dice(i, 6) > deep ? (a, b, y) => leafy(kit, root, a, b, y, s, i) : dice(i, 7) < 0.4 ? (a, b, y) => pine(kit, root, a, b, y, s, i) : (a, b, y) => kit.spruce(root, a, b, s * 1.45, y, { color: ['#356b4b', '#40794f'][i % 2] })
    }, { room: 0.29 })

    // ---------- traffic: half of Sweden is on its way to the beach, with everything it owns ----------
    const small = <O extends T.Object3D>(o: O, k: number) => { o.scale.setScalar(k); return o }, cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#d9dde0', '#b5462f'].map((c) => small(kit.car(root, c), 0.42)), vans = ['#3f9fd0', '#e0503f', '#4fae7a', '#ef8a3a'].map((c) => { const g = kit.live(root); small(caravan(kit, g, c), 0.55); return g }), drive = (o: T.Object3D[], l: Line, t: number, v: number) => shuttle(o, l, t, v, undefined, 0.27, o.length > 1 ? 0.042 : 0.03)
    const north = turns(kit, root, every, 3, [['vy', 'gothenburg'], 'oresund']), fast = turns(kit, root, every, 4, [['vy', 'gothenburg'], 'sj']), boras = train(kit, root, 'vast', 2), hylte = train(kit, root, 'krosa', 1, { to: ['Värnamo', 'Halmstad'] }), split = nearest(lines.vastkust.way, land.locate(56.93, 12.53)), far = lines.vastkust.way.long
    const sail = (c: string, h: number) => { const b = kit.live(root); kit.box(b, '#f7f4ec', 0.2, 0.012, 0.05, 0, 0, 0); kit.cut(b, c, [[0.03, 0.03], [-0.13, 0.07], [-0.09, 0.2], [0.0, h]], 0.008); kit.rod(b, '#23304a', [-0.03, 0.01, 0.03], [-0.02, 0.11, 0.05], 0.014); kit.ball(b, '#f0c09a', 0.02, -0.015, 0.135, 0.05); return b }
    /** How far out each of them sails: nobody shares a lane. */
    const OUT = [-0.3, -0.16, -0.14, 0.27, 0.06, 0.2, 0.22, 0.63, 0.42]
    const boards = Array.from({ length: 9 }, (_, i) => faint(sail(['#ff5a4a', '#ffd23a', '#3fc0d8', '#ff8a2a', '#9ad84a'][i % 5], 0.3))), yachts = Array.from({ length: 7 }, (_, i) => { const b = kit.boat(root, 0, 0, { len: 0.3, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [0.02, 0, 0], [0.02, 0.44, 0], 0.007); kit.cut(b, '#ffffff', [[0, 0.06], [-0.14, 0.06], [0, 0.42]], 0.008); kit.cut(b, i % 3 ? '#ffffff' : '#3f78b5', [[0.03, 0.06], [0.14, 0.05], [0.03, 0.35]], 0.008); return b })
    // Kites off the windiest beaches, each with somebody small on the other end.
    const kites = Array.from({ length: 4 }, (_, i) => { const g = faint(kit.live(root)), c = ['#ff5a4a', '#8a5fd0', '#ffd23a', '#2fb0c8'][i]; kit.tube(g, c, [[-0.17, 0.62, 0.02], [-0.1, 0.72, 0], [0, 0.755, 0], [0.1, 0.72, 0], [0.17, 0.62, 0.02]], 0.026).scale.z = 1.6; for (const s of [-1, 1]) kit.rod(g, '#eef1f1', [s * 0.15, 0.64, 0], [0, 0.1, 0.12], 0.0025); kit.box(g, '#f7f4ec', 0.12, 0.01, 0.04, 0, 0, 0.13); kit.rod(g, '#23304a', [0, 0.01, 0.13], [0, 0.1, 0.12], 0.015); kit.ball(g, '#f0c09a', 0.02, 0, 0.125, 0.12); return g })
    const surf = Array.from({ length: 11 }, (_, i) => { const w = faint(kit.live(root)); kit.ball(w, '#eefafa', 0.2 + 0.12 * dice(i, 3), 0, 0, 0, 0.018, 0.022); return { w, s: shore[Math.floor((i + 0.5) * (shore.length / 11))] } })
    const gulls = Array.from({ length: 6 }, () => kit.gull(root, 0, 0, 0, 0.5)), clouds = [[9, 6.8, -13, 0.8]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s)), off = (lat: number, lon: number) => land.locate(lat, lon), B = [[57.0, 12.27], [56.985, 12.29], [56.83, 12.44], [56.81, 12.49]].map(([a, b]) => off(a, b)), Y = [[57.24, 11.93], [57.18, 11.98], [56.98, 12.12], [56.8, 12.3], [56.7, 12.5], [56.57, 12.68], [56.9, 12.0]].map(([a, b]) => off(a, b)), K = [[57.02, 12.2], [56.965, 12.24], [56.76, 12.54], [56.59, 12.82]].map(([a, b]) => off(a, b)), G = [off(56.86, 12.4), off(57.1, 12.15)]
    let spared = false
    every((t) => {
      if (!spared) { spare(root); spared = true }
      shuttle(fast, lines.vastkust, t + 5, 0.8, [1.7, split - 0.5]); shuttle(north, lines.vastkust, t + 2, 0.65, [split + 1.4, far - 1.2]); shuttle(boras, lines.viskadal, t + 8, 0.5, [0.7, lines.viskadal.way.long - 0.7]); shuttle(hylte, lines.hnj, t, 0.45)
      vans.forEach((v, i) => { const l = [lines.e6, lines.e6, lines.r153, lines.r154][i], s = t + i * 17 + (i % 2) * l.way.long; drive([cars[i], v], l, s, 0.46) }); cars.slice(4).forEach((c, i) => { const l = [lines.e6, lines.e4, lines.e6, lines.r153][i]; drive([c], l, t + 11 + i * 13 + (i % 2) * l.way.long, 0.46) })
      boards.forEach((b, i) => { const p = B[i % 4], k = t * (0.32 + 0.03 * (i % 3)) + i * 2.1, u = Math.sin(k) * 0.75, right = Math.cos(k) > 0; b.position.set(p.x + RIGHT[0] * u + AHEAD[0] * OUT[i], 0.012 + 0.012 * Math.sin(t * 5 + i), p.z + RIGHT[1] * u + AHEAD[1] * OUT[i]); b.rotation.set(0, FACE + (right ? 0 : Math.PI), 0.06 * Math.sin(t * 4 + i), 'YXZ'); b.rotateX(right ? 0.25 : -0.25); b.scale.x = Math.max(0.15, Math.min(1, Math.abs(Math.cos(k)) * 3)) })
      yachts.forEach((b, i) => { const c = Y[i], a = t * 0.06 + i * 2; b.position.set(c.x + Math.cos(a) * 0.6, 0.006 * Math.sin(t * 2 + i), c.z + Math.sin(a) * 0.6); b.rotation.set(0.14, -a - Math.PI / 2, 0, 'YXZ') })
      kites.forEach((g, i) => { const p = K[i], u = 0.5 * Math.sin(t * 0.3 + i * 2); g.position.set(p.x + RIGHT[0] * u, 0.008, p.z + RIGHT[1] * u); g.rotation.set(0, FACE, 0.28 * Math.sin(t * 0.9 + i), 'YXZ') })
      surf.forEach(({ w, s }, i) => { const k = (t * 0.22 + dice(i, 1)) % 1; w.position.set(s.x + AHEAD[0] * (0.75 - 0.55 * k), 0.006, s.z + AHEAD[1] * (0.75 - 0.55 * k)); w.rotation.y = FACE; w.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * k))) })
      spin.forEach((r, i) => { r.rotation.z = -t * 1.7 - i * 1.3 })
      gulls.forEach((b, i) => { const c = G[i % 2], a = t * 0.35 + i * 1.2; b.position.set(c.x + Math.cos(a) * (0.9 + i * 0.1), 1.15 + 0.2 * Math.sin(t * 0.6 + i), c.z + Math.sin(a) * 0.8); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) }); clouds.forEach((q) => { q.position.x += 0.0012 * Math.sin(t * 0.05) })
    })
    void TAU

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})

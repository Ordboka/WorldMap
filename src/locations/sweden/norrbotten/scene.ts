import { defineScene } from '@/core/types'
import { dice } from '@/engine/ease'
import { reindeer } from '@/locations/norway/trondelag/parts'
import { dress, halt, journey, nearest, shuttle } from '../land'
import { home } from '../shared'
import { bus, train, turns } from '../vehicles'
import { april, ground, wet } from './ground'
import place from './location'
import { birch } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over the bay that is still half ice, up along the rivers to the mountains.
  view: { yaw: 0, pitch: 49, distance: 44, target: [0.3, 0, 2], portrait: { yaw: 0, pitch: 54, distance: 60, target: [0, 0, 0.4] } },
  // The sun is low and stays long, and everything that is white turns a little pink.
  sky: { day: ['#8db9e2', '#ffe0c0'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: kit.water('#8fc0d8', '#dcedf4'), soil: '#5f8ba3', rock: '#707886' })
    const lines = dress(kit, root, land, { tint: april, lake: ['#bcd9e6', '#f1f8fb'], river: ['#2b7598', '#8cc7d8'], abroad: [['NORGE', 67.6, 15.6, 0.9, 62], ['SUOMI', 67.3, 25.2, 0.9, -78]] })
    halt(kit, root, land, lines.inlandsbanan, [66.6, 19.85], 'inland', 'JOKKMOKK')
    waters('inland', journey(land, [[lines.inlandsbanan, [65.1, 17.1], [67.09, 20.4]]], [[66.6, 19.85, 'Jokkmokk'], [67.09, 20.4, 'Gällivare']])); waters('night', journey(land, [[lines.malmbanan, [65.9, 22.36], [68.33, 18.9]]], [[67.868, 20.2, 'Kiruna']]))
    locate(land.locate); beyond(land)

    // ---------- few houses, thin forest, a lot of marsh ----------
    const roads = [lines.e4, lines.e10, lines.e45, lines.r95], mk = land.spot('market')
    // None with a corner in the road.
    for (const h of land.homes) if (!roads.some((l) => l.way.pts.some((p) => Math.hypot(p.x - h.x, p.z - h.z) < 0.34)) && Math.hypot(h.x - mk.x, h.z - mk.z - 1.4) > 0.75) home(kit, root, h.i % 7 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i })
    // Kiruna and its landmark stand by the mine, and these are the first who moved.
    const kiruna = land.spot('kiruna'); for (const [x, z, t, i] of [[-0.86, 0.42, 0.5, 0], [-0.92, -0.16, 0.2, 1], [-1.46, 0.16, 0.3, 2], [-0.56, -0.7, 0.1, 3]] as const) home(kit, root, i === 1 ? 'ochre' : 'falu', kiruna.x + x, kiruna.z + z, { y: kiruna.y - 0.01, turn: t, i })
    // Nothing tall between a show and those who watch it from the south.
    for (const k of ['market', 'icehotel', 'cars', 'mirror', 'golf', 'palt'] as const) { const s = land.spot(k); land.keep(s.x, s.z + s.r + 0.3, 0.6) }
    // The herd has a marsh to itself.
    const walk: [number, number][] = [[-1.35, 0.1], [-0.2, -1.1], [1.3, -0.2], [0.3, 0.95]].map(([a, b]) => [4 + a, b - 1.2]); for (let k = 0; k < 40; k++) { const [x, z] = around(k / 40); land.keep(x, z, 0.34) }
    land.plant(1350, (x, z, m, i) => {
      const bog = wet(x, z) > 0.76
      if (m > 720 || (bog && dice(i, 5) > 0.16) || dice(i, 1) > 0.86) return
      // Birch is what grows highest up. Below it stand the thin spruces of the north, which hardly have branches so that the snow slides off.
      if (m > 480 ? dice(i, 6) < 0.85 : dice(i, 6) > 0.84) return (a, b, y) => birch(kit, root, a, b, 0.34 + 0.16 * dice(i, 2), y)
      return (a, b, y) => { const t = kit.spruce(root, a, b, (bog ? 0.26 : 0.4) + 0.2 * dice(i, 2), y, { snow: z < 3 && dice(i, 8) > 0.45, color: ['#3a6152', '#31564b', '#44695a'][i % 3] }); t.scale.x = t.scale.z = t.scale.y * 0.72 }
    }, { room: 0.25 })
    // Ice that has broken off and drifts about in the bay.
    const bay = Array.from({ length: 900 }, (_, i): [number, number, number] => [19 * dice(i, 41), 6 + 13 * dice(i, 42), i]).filter(([x, z]) => Math.hypot(x, z) < 18.4 && land.height(x, z) < -0.1).slice(0, 34); for (const [x, z, i] of bay) { const r = 0.12 + 0.24 * dice(i, 43); kit.disk(root, ['#eef6fa', '#dfeef5', '#f8fcfd'][i % 3], r, 0.035, x, 0.002 * (i % 3), z, r * 0.94, 5 + (i % 3)).rotation.y = i }

    // ---------- ore trains, the night train, and those who own the road ----------
    const norr = turns(kit, root, every, 3, ['night', 'norr'], { to: { norr: ['Luleå', 'Kiruna'] } }), old = train(kit, root, 'inland', 1), coast = train(kit, root, 'norr', 2, { to: ['Haparanda', 'Boden'] }), ore = Array.from({ length: 11 }, (_, i) => {
      const g = kit.live(root); g.name = 'vehicle ore'; g.userData.train = true
      if (!i) { kit.box(g, '#3c4350', 0.44, 0.15, 0.15, 0, 0.045, 0); kit.box(g, '#f0c92e', 0.445, 0.03, 0.155, 0, 0.06, 0); kit.box(g, '#cfe0ea', 0.02, 0.05, 0.12, 0.215, 0.125, 0); kit.box(g, '#59616d', 0.3, 0.02, 0.1, 0, 0.195, 0) }
      else { kit.box(g, '#2f3138', 0.4, 0.09, 0.14, 0, 0.05, 0); kit.box(g, '#5d4a48', 0.36, 0.025, 0.11, 0, 0.13, 0) }
      for (const x of [-0.14, 0.14]) kit.box(g, '#23222a', 0.1, 0.045, 0.12, x, 0.008, 0); return g
    })
    const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#2f3440', '#e2a93a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g }), coach = kit.live(root); bus(kit, coach, 'granberg', { len: 0.42, h: 0.15, w: 0.13, y: 0.03, to: ['26 Skellefteå', '26 Arjeplog'] })
    const iron = lines.malmbanan, mine = nearest(iron.way, land.locate(67.95, 20.3))
    const herd = Array.from({ length: 13 }, (_, i) => reindeer(kit, root, 0.42 + 0.08 * dice(i, 2), ['#a3917c', '#8f7a66', '#d9d0c2', '#7d6b5a'][i % 4]))
    /** A slow round over one marsh, 0 to 1. */
    function around(k: number): [number, number] { const q = (((k % 1) + 1) % 1) * 4, i = Math.floor(q), f = q - i, p = [-1, 0, 1, 2].map((d) => walk[(i + d + 4) % 4]), mix = (n: 0 | 1) => 0.5 * (2 * p[1][n] + (p[2][n] - p[0][n]) * f + (2 * p[0][n] - 5 * p[1][n] + 4 * p[2][n] - p[3][n]) * f * f + (3 * p[1][n] - p[0][n] - 3 * p[2][n] + p[3][n]) * f ** 3); return [mix(0), mix(1)] }
    const clouds = [[-11, 7, -9, 1.2], [8, 6.6, -14, 1.1], [15, 6, 4, 1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s))
    every((t) => {
      shuttle(ore, iron, t, 0.5, [0.4, mine - 0.3], 0.44); shuttle(norr, iron, t + 9, 0.65, [mine + 1, iron.way.long - 0.4]); shuttle(old, lines.inlandsbanan, t, 0.4); shuttle(coast, lines.haparandabanan, t + 5, 0.5)
      ;[lines.e4, lines.e10, lines.e45].forEach((l, i) => { shuttle([cars[i * 2]], l, t + i * 9, 0.55, undefined, 0.48, 0.03); shuttle([cars[i * 2 + 1]], l, t + i * 7 + l.way.long, 0.5, undefined, 0.48, 0.03) }); shuttle([coach], lines.r95, t + 3, 0.42, undefined, 0.48, 0.03)
      herd.forEach((d, i) => { const k = t * 0.006 - i * 0.045, [x, z] = around(k), [u, v] = around(k + 0.004), side = 0.13 * Math.sin(i * 2.6), l = Math.hypot(u - x, v - z) || 1, px = x - ((v - z) / l) * side, pz = z + ((u - x) / l) * side; d.position.set(px, land.floor(px, pz) + 0.012 * Math.abs(Math.sin(t * 5 + i)), pz); d.rotation.y = Math.atan2(-(v - z), u - x) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act, every }
    sights(world); secrets(world)
  },
})

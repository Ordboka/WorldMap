import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice, lerp } from '@/engine/ease'
import { clock } from '@/engine/kit'
import { aurora } from '@/locations/norway/finnmark/shared'
import { dog } from '@/locations/norway/troms/tromso/polar-harbour/parts'
import { dress, halt, journey, shuttle } from '../land'
import { eaves } from '../eaves'
import { train, turns } from '../vehicles'
import { GREY, ground, midwinter, mire } from './ground'
import place from './location'
import { birch, brickChurch, cottage, pillar, spruce, warm } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over the ice, with the mountains far off in the north-west.
  view: { yaw: 0, pitch: 47, distance: 45, target: [0.6, 0, 1.4], portrait: { yaw: 0, pitch: 53, distance: 58, target: [0.2, 0, 0.4] } },
  // Noon in midwinter: the sun only just looks over the edge, so half the sky is pink and the other half has already gone to bed.
  sky: { day: ['#4a5fc0', '#ffb4bd'], night: ['#060a26', '#23306a'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), { spot, floor } = land
    kit.island(root, { r: land.rim, top: kit.water('#2c4f96', '#7f9fe0'), soil: '#54629a', rock: '#6b6488' })
    const lines = dress(kit, root, land, { tint: midwinter, pale: GREY, lake: ['#8fd3ea', '#d9f3fb'], river: ['#4fa9d6', '#b5e6f5'], road: '#69648a', soil: '#6d6596', rock: '#7a7098', abroad: [['NORGE', 65.35, 14.0, 0.85, 58]] })
    halt(kit, root, land, lines.inlandsbanan, [64.62, 16.65], 'inland', 'VILHELMINA')
    waters('inland', journey(land, [[lines.inlandsbanan]], [[64.62, 16.65, 'Vilhelmina']])); waters('night', journey(land, [[lines.botnia], [lines.stambanan, [63.93, 19.75], [65.9, 21.7]]], [[63.8, 20, 'Umeå']]))
    locate(land.locate); beyond(land)

    // ---------- the ice along the coast: whole near the land, broken further out ----------
    for (let i = 0, n = 0; i < 2600 && n < 330; i++) {
      const x = 19 * dice(i, 41), z = lerp(-9, 19, dice(i, 42)), r = 0.2 + 0.24 * dice(i, 43); if (!land.inside(x, z) || land.height(x, z) > -0.02) continue
      const close = [0.5, 1.0, 1.6].findIndex((q) => [0, 1, 2, 3, 4, 5, 6, 7].some((k) => land.height(x + q * Math.cos(k * 0.785), z + q * Math.sin(k * 0.785)) > 0)); if (close < 0 ? dice(i, 44) > 0.12 : close === 2 && dice(i, 44) > 0.6) continue
      n++; if (close === 0) { const m = kit.mesh(root, new T.CircleGeometry(r * 1.35, 7).rotateX(-Math.PI / 2), '#e8f0fd'); m.position.set(x, 0.022, z); m.rotation.y = i } // flat, as edges would draw lines in whole ice
      else kit.disk(root, ['#f6f0fb', '#dfeafb', '#fbeef2'][i % 3], r, 0.03, x, 0.0015 * (i % 3), z, r * 0.95, 6 + (i % 3)).rotation.y = i
    }
    for (const [lat, lon, r] of [[63.5, 20.46, 0.42], [63.52, 20.42, 0.3], [63.622, 20.315, 0.32]]) { const [x, z] = land.at(lat, lon); kit.disk(root, '#f6f0fb', r, 0.05, x, 0.01, z, r * 0.95, 7).rotation.y = lat * 90 } // the river goes in under the ice

    // ---------- the ropeway, all the way from Kristineberg to Boliden ----------
    const from = land.at(65.06, 18.5), to = land.at(64.84, 20.62), way = Math.atan2(to[1] - from[1], to[0] - from[0]), rs = spot('ropeway')
    for (let i = 0; i < 19; i++) { const k = i / 18, x = lerp(from[0], to[0], k), z = lerp(from[1], to[1], k); land.keep(x, z, 0.24); if (Math.hypot(x - rs.x, z - rs.z) > rs.r + 0.05 && land.clear(x, z) > 0.12) pillar(kit, root, x, floor(x, z), z, 0.78, Math.PI / 2 - way) }

    // ---------- houses with somebody at home, and a forest that is up to its neck in snow ----------
    // The two towns have a page each. Their landmarks stand in the middle, and some of the streets around them.
    const umea = spot('umea'), skelleftea = spot('skelleftea')
    const roofs = eaves(0.24)
    for (const [o, x, z, t, w, i] of [[umea, -0.95, -0.42, 0, '#f0cf86', 0], [umea, -0.98, 0.02, 0, '#d98a7a', 1], [umea, 0.97, -0.42, 0, '#a9c4a0', 2], [umea, 1, 0.02, 0, '#f7efdf', 3], [umea, -0.42, -0.82, 0.2, '#e8b06a', 4], [umea, 0.42, -0.84, -0.2, '#c9d8e6', 5], [skelleftea, -0.76, 0.36, 0.3, '#e3bd84', 0], [skelleftea, -0.25, 0.78, 0, '#d98a6a', 1], [skelleftea, 0.25, 0.79, 0, '#f0d9b0', 2], [skelleftea, 0.76, 0.6, -0.3, '#9fc0c8', 1], [skelleftea, -0.8, -0.18, 0.5, '#c98a6c', 1]] as const) if (roofs(o.x + x, o.z + z, 0.24, 0.26, t)) cottage(kit, root, 'town', o.x + x, o.z + z, { w: 0.24, d: 0.26, h: 0.24, y: o.y - 0.01, turn: t, wall: w, floors: 2, i })
    const roads = [lines.e4, lines.e12, lines.e45, lines.r95, lines.r92], shows = (['ropeway', 'vindel', 'tarnaby', 'cheese', 'yes'] as const).map((k) => spot(k)), south = shows.map((s, i) => [s.x, s.z + s.r + 0.35, i === 2 ? 1.25 : 0.62] as const)
    const level = (x: number, z: number) => [-0.21, 0.21].every((a) => [-0.21, 0.21].every((b) => { const y = land.height(x + a, z + b); return y > 0 && Math.abs(y - land.height(x, z)) < 0.12 }))
    for (const h of land.homes) if (level(h.x, h.z) && !roads.some((l) => l.way.pts.some((p) => Math.hypot(p.x - h.x, p.z - h.z) < 0.34)) && south.every(([x, z, r]) => Math.hypot(h.x - x, h.z - z) > r) && roofs(h.x, h.z, 0.24, 0.34, h.turn)) cottage(kit, root, h.i % 7 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i, wall: h.i % 7 === 5 ? '#f3e2c0' : undefined })
    for (const [x, z, r] of south) land.keep(x, z, r)
    for (const [i, [lat, lon]] of ([[64.62, 18.8], [64.33, 21.2], [65.12, 16.9], [64.66, 16.5]] as const).entries()) { const [x, z] = land.clearing(lat, lon, 0.28), g = kit.group(root, x, floor(x, z) - 0.02, z); brickChurch(kit, g, i ? 0.6 : 0.7) }
    // A team of dogs has a mire to itself.
    const trail: [number, number] = land.at(65.33, 18.35) as [number, number], R = 0.85; for (let k = 0; k < 20; k++) land.keep(trail[0] + Math.cos((k / 20) * TAU) * R * 1.3, trail[1] + Math.sin((k / 20) * TAU) * R * 0.8, 0.22)
    land.plant(1900, (x, z, m, i) => {
      const open = mire(x, z) > 0.72; if (m > 700 || (open && dice(i, 5) > 0.14) || dice(i, 1) > 0.9) return
      if (m > 520 || dice(i, 6) > 0.86) return (a, b, y) => birch(kit, root, a, b, (m > 520 ? 0.3 : 0.42) + 0.14 * dice(i, 2), y, i)
      return (a, b, y) => spruce(kit, root, a, b, (open ? 0.3 : 0.46) + 0.24 * dice(i, 2), y, i)
    }, { room: 0.24, tries: 40000 })

    // ---------- the train up the coast, timber on the main line and on the roads ----------
    const coast = turns(kit, root, every, 3, ['night', 'norrtag'], { to: { norrtag: ['Umeå', 'Sundsvall'] } }), inland = train(kit, root, 'norrtag', 2, { to: ['Lycksele', 'Umeå'] }), berry = train(kit, root, 'inland', 1), timber = Array.from({ length: 8 }, (_, i) => {
      const g = kit.live(root); g.name = 'vehicle timber'; g.userData.train = true
      if (!i) { kit.box(g, '#2f7f5a', 0.42, 0.15, 0.15, 0, 0.045, 0); kit.box(g, '#f0c92e', 0.425, 0.03, 0.155, 0, 0.06, 0); kit.box(g, '#cfe0ea', 0.02, 0.05, 0.12, 0.205, 0.125, 0) }
      else { kit.box(g, '#3a3744', 0.42, 0.03, 0.13, 0, 0.045, 0); for (const [y, z] of [[0.095, -0.04], [0.095, 0], [0.095, 0.04], [0.13, -0.02], [0.13, 0.02]]) kit.rod(g, z ? '#c98a55' : '#b5764a', [-0.19, y, z], [0.19, y, z], 0.021); for (const x of [-0.15, 0.15]) for (const z of [-0.066, 0.066]) kit.rod(g, '#3a3744', [x, 0.05, z], [x, 0.16, z], 0.006) }
      for (const x of [-0.14, 0.14]) kit.box(g, '#23222a', 0.1, 0.045, 0.12, x, 0.008, 0); return g
    })
    const cars = ['#e0483c', '#ffd23f', '#3f8fe0', '#f6f2ec', '#38b28a', '#ff8a3c', '#a95fd0', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    const main = lines.stambanan
    const team = Array.from({ length: 6 }, (_, i) => { const d = dog(kit, root, ['#6d6a72', '#9a7a5c', '#4a4654'][i % 3]); d.g.scale.setScalar(0.42); return d }), sled = kit.live(root), musher = warm(kit, sled, '#e8402f', '#ffd23f', '#2f3f8f'); musher.scale.setScalar(0.45); musher.position.set(-0.12, 0.04, 0); musher.rotation.y = Math.PI / 2; kit.box(sled, '#b9743f', 0.3, 0.02, 0.1, 0.02, 0.03, 0); kit.box(sled, '#3f7fd0', 0.16, 0.05, 0.09, 0.06, 0.05, 0); kit.rod(sled, '#7a4a2f', [-0.1, 0.04, 0], [-0.1, 0.17, 0], 0.01)
    const onTrail = (o: { position: { set(x: number, y: number, z: number): unknown }; rotation: { y: number } }, a: number, off = 0, up = 0) => { const x = trail[0] + Math.cos(a) * (R * 1.3 + off), z = trail[1] + Math.sin(a) * (R * 0.8 + off); o.position.set(x, floor(x, z) + up, z); o.rotation.y = Math.atan2(-Math.cos(a) * 0.8, -Math.sin(a) * 1.3) }
    const clouds = [[-9, 7.4, -12, 1.2], [9, 6.8, -14, 1.1], [15, 6.4, 3, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#ffd0d2'))
    every((t) => {
      shuttle(timber, main, t, 0.45, undefined, 0.46); shuttle(coast, lines.botnia, t + 8, 0.6); shuttle(berry, lines.inlandsbanan, t + 2, 0.38); shuttle(inland, lines.lyckselebanan, t + 4, 0.5)
      roads.slice(0, 4).forEach((l, i) => { shuttle([cars[i * 2]], l, t + i * 9, 0.55, undefined, 0.48, 0.03); shuttle([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5, undefined, 0.48, 0.03) })
      const a = t * 0.33; onTrail(sled, a); team.forEach((d, i) => { onTrail(d.g, a + 0.32 + Math.floor(i / 2) * 0.2, i % 2 ? 0.08 : -0.08); d.run(t * 13 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })
    aurora(kit, root, every, () => clock.night.value, [-3, 6.2, -6, 27, 4.8, 0], [4, 8.2, -12, 28, 5.6, 2])

    const world = { kit, root, sound, sparks, secret, act, every }
    sights(world); secrets(world)
  },
})

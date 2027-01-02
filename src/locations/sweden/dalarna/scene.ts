import { defineScene } from '@/core/types'
import { dice, lerp, ramp } from '@/engine/ease'
import { dress, halt, journey, run, shuttle } from '../land'
import { home } from '../shared'
import { train } from '../vehicles'
import { COURSE, ground, june } from './ground'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over the farmland to the lakes, with the bare mountains far off at the back.
  view: { yaw: 8, pitch: 47, distance: 40, target: [1.3, 0, 1.6], portrait: { yaw: 0, pitch: 52, distance: 55, target: [0.6, 0, -0.4] } },
  // It is Midsummer, and the sun has no plans to go down.
  sky: { day: ['#7fb2dc', '#fbe9c4'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: '#aeb5a2', soil: '#8a5a42', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: june, abroad: [['NORGE', 61.15, 12.25, 0.9, 72]] })
    halt(kit, root, land, lines.dalabanan, [60.48, 15.42], 'dala', 'BORLÄNGE')
    waters('dala', journey(land, [[lines.dalabanan, [59.9, 16.6], [60.48, 15.42]], [lines.bergslag, [60.49, 15.44], [60.725, 15.6]]], [[60.48, 15.42, 'Borlänge'], [60.725, 15.6, 'Falun']])); waters('inland', journey(land, [[lines.dalabanan, [61.03, 14.56], [62.3, 14.3]]], [[61.03, 14.56, 'Mora']]))
    locate(land.locate); beyond(land)
    // The ski track needs its own way through the forest.
    COURSE.forEach(([a, b], i) => { if (!i) return; const [x, z] = land.at(...COURSE[i - 1]), [u, v] = land.at(a, b), n = Math.ceil(Math.hypot(u - x, v - z) / 0.25); for (let k = 0; k <= n; k++) land.keep(lerp(x, u, k / n), lerp(z, v, k / n), 0.2) })

    // ---------- villages, forest and meadows ----------
    for (const h of land.homes) home(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i })
    land.plant(1300, (x, z, m, i) => {
      if (m > 790 || (m < 230 && z > 1 && dice(i, 5) > 0.42) || dice(i, 1) > 0.78 + 0.2 * Math.sin(x * 1.3) * Math.sin(z * 1.1)) return
      const size = 0.36 + 0.22 * dice(i, 2)
      if (dice(i, 6) > (m < 250 ? 0.6 : 0.9)) return (a, b, y) => birch(a, b, size * 0.95, y)
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2c6046', '#27543e', '#356a48'][i % 3] })
    })
    /** White trunks: this is what grows around every village in Dalarna. */
    function birch(x: number, z: number, h: number, y: number) { const g = kit.group(root, x, y, z); g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.045, 0.5, 0, 0, 0, 0.03, 6); kit.ball(g, '#8fbf5a', 0.24, 0, 0.72, 0, 0.36); kit.ball(g, '#9fcb66', 0.15, 0.14, 0.55, 0.05, 0.2) }
    // Flowers in the meadows. Seven kinds under your pillow, and you dream of the one you will marry.
    for (let i = 0, n = 0; i < 1500 && n < 260; i++) { const x = lerp(-3, 16, dice(i, 21)), z = lerp(-1, 15, dice(i, 22)); if (land.metres(x, z) > 330 || !land.own(x, z) || !land.free(x, z, 0.05)) continue; n++; kit.ball(root, ['#ffffff', '#f2c230', '#7f8fd8', '#e58fb0'][i % 4], 0.024, x, land.floor(x, z) + 0.02, z, 0.02) }

    // ---------- trains on their real lines, and the river of timber that used to be ----------
    const express = train(kit, root, 'ic', 4), local = train(kit, root, 'bergslagen', 3), old = train(kit, root, 'inland', 1), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    const main = lines.dalabanan, side = lines.bergslag, mora = main.way.long * 0.68
    const clouds = [[-10, 6.8, -10, 1.3], [9, 6.4, -13, 1.1], [15, 6, 3, 1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s)), birds = Array.from({ length: 5 }, (_, i) => kit.gull(root, 0, 0, 0, 0.6, i ? '#f4f4f0' : '#dfe3e4'))
    every((t) => {
      shuttle(express, main, t + 4, 0.7, [0.5, mora - 0.6]); shuttle(local, side, t + 11, 0.6, [0.5, side.way.long - 0.4]); shuttle(old, main, t, 0.4, [mora + 0.8, main.way.long - 0.4])
      ;[lines.r70, lines.e45, lines.e16].forEach((l, i) => { shuttle([cars[i * 2]], l, t + i * 9, 0.55, undefined, 0.48, 0.03); shuttle([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5, undefined, 0.48, 0.03) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
      const [sx, sz] = land.at(60.86, 14.8); birds.forEach((b, i) => { const a = t * 0.35 + i * 1.3; b.position.set(sx + Math.cos(a) * (1.1 + i * 0.12), 1.5 + 0.2 * Math.sin(t * 0.6 + i), sz + Math.sin(a) * 0.9); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
    })
    void run; void ramp

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})

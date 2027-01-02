import { carries } from '@/core/voyage'
import { defineScene } from '@/core/types'
import { dice, lerp } from '@/engine/ease'
import { dress, journey, shuttle } from '../land'
import { flag, home } from '../shared'
import { train } from '../vehicles'
import { ISLE, autumn, ground } from './ground'
import place from './location'
import { birch, moose, woodenBear } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, with the lake in the middle and Norway's mountains along the left.
  view: { yaw: 6, pitch: 47, distance: 45, target: [0.4, 0, 2], portrait: { yaw: 2, pitch: 52, distance: 56, target: [0.2, 0, 0.8] } },
  // A clear day in September: high blue sky and a low, warm sun.
  sky: { day: ['#5f9fd8', '#fbe3b8'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { ...ISLE, top: '#aeb5a2', soil: '#7d5540', rock: '#6f6d70' })
    const lines = dress(kit, root, land, { tint: autumn, lake: ['#1f5f8f', '#8fc4d6'], abroad: [['NORGE', 63.95, 12.35, 0.95, 62]] })
    waters('inland', journey(land, [[lines.south], [lines.mittbanan, [63.055, 14.955], [63.27, 14.74]], [lines.north]], [[63.18, 14.77, 'Östersund']])); waters('jamtland', journey(land, [[lines.mittbanan, undefined, [63.18, 14.77]]], [[63.399, 13.08, 'Åre'], [63.18, 14.77, 'Östersund']]))
    locate(land.locate); beyond(land)

    // ---------- the big bear of Sveg ----------
    const sveg = land.spot('sveg'), big = kit.group(root, sveg.x, sveg.y - 0.01, sveg.z); big.rotation.y = -0.75; big.scale.setScalar(1.05); woodenBear(kit, big)

    // ---------- villages, forest and fields ----------
    for (const h of land.homes) home(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 5 === 3 ? 'shed' : 'falu', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i })
    const [lx, lz] = land.at(63.2, 14.4)
    // Around the lake there are fields, and a strip of birches here and there. Up to about 700 metres it is spruce, and above that only birch.
    land.plant(1500, (x, z, m, i) => {
      if (m > 860 || (m > 690 && dice(i, 5) > 0.42) || (Math.hypot(x - lx, (z - lz) * 0.9) < 3.4 && dice(i, 5) > 0.3) || dice(i, 1) > 0.76 + 0.22 * Math.sin(x * 1.1 + 1) * Math.sin(z * 0.9)) return
      const size = 0.35 + 0.22 * dice(i, 2)
      if (m > 690 || dice(i, 6) > (m < 330 ? 0.66 : 0.84)) return (a, b, y) => birch(kit, root, a, y, b, size * (m > 690 ? 0.66 : 0.95), i)
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2a5a45', '#254f3c', '#336449'][i % 3] })
    })
    // Moose, on the bogs, where one would stand.
    for (const [lat, lon, turn] of [[63.72, 15.0, 0.6], [62.72, 13.75, 2.6], [64.3, 15.15, -0.5]]) { const [x, z] = land.clearing(lat, lon, 0.24); const g = kit.group(root, x, land.floor(x, z), z); g.rotation.y = turn; moose(kit, g, 0.6); const calf = moose(kit, g, 0.36, false); calf.position.set(-0.28, 0, 0.16) }
    const [fx, fz] = land.clearing(63.3, 14.62, 0.16); flag(kit, root, fx, land.floor(fx, fz), fz, 0.7).rotation.y = Math.PI

    // ---------- trains on their real lines, cars, and the old steamer on the lake ----------
    const north = train(kit, root, 'norrtag', 4, { to: ['Sundsvall', 'Storlien'] }).map((g) => carries(g, 'jamtland')), express = train(kit, root, 'sj3000', 4), berry = train(kit, root, 'inland', 1), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#2f3440', '#e2a93a', '#8f9aa3', '#a8483a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    const steamer = kit.live(root), [px, pz] = land.at(63.155, 14.33), sy = land.near(px, pz, 9)?.l.y ?? 0.3; const hull = kit.boat(steamer, 0, 0, { color: '#f6f4ec', len: 0.5, cabin: '' }); kit.box(hull, '#f6f4ec', 0.36, 0.07, 0.13, -0.03, 0.06, 0); kit.box(hull, kit.window, 0.32, 0.028, 0.135, -0.03, 0.085, 0); kit.box(hull, '#b08a5c', 0.4, 0.012, 0.15, -0.03, 0.13, 0); kit.disk(hull, '#23232b', 0.028, 0.15, 0.0, 0.14, 0, 0.028, 12); kit.disk(hull, '#e0b84c', 0.03, 0.03, 0, 0.21, 0, 0.03, 12)
    const clouds = [[-9, 7, -11, 1.3], [8, 6.6, -14, 1.1], [13, 6.2, 5, 1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s)), cranes = Array.from({ length: 9 }, () => kit.gull(root, 0, 0, 0, 0.6, '#8f979d'))
    every((t) => {
      shuttle(north, lines.mittbanan, t + 6, 0.65, [0.5, lines.mittbanan.way.long - 0.4]); shuttle(express, lines.stambanan, t + 3, 0.8, [0.5, lines.stambanan.way.long - 0.4]); shuttle(berry, lines.north, t, 0.38, [0.6, lines.north.way.long - 0.4])
      ;[lines.e14, lines.e45n, lines.r84, lines.r87].forEach((l, i) => { const ends: [number, number] = [0.4, l.way.long - (l === lines.r87 ? 1.5 : 0.4)] /* it turns before the railway */; shuttle([cars[i * 2]], l, t + i * 9, 0.55, ends, 0.48, 0.03); shuttle([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5, ends, 0.48, 0.03) })
      const a = t * 0.11; steamer.position.set(px + 0.16 + 0.1 * Math.cos(a), sy + 0.01, pz + 0.15 * Math.sin(a)); steamer.rotation.y = Math.atan2(-Math.cos(a) * 0.15, -Math.sin(a) * 0.1)
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
      // The cranes have started to leave, in a wedge.
      const k = (t * 0.02) % 1, cx = lerp(7, -3, k), cz = lerp(-13, 14, k), dx = -10, dz = 27, l = Math.hypot(dx, dz); cranes.forEach((b, i) => { const row = Math.ceil(i / 2), s = i % 2 ? 1 : -1; b.position.set(cx - (dx / l) * row * 0.34 - (dz / l) * s * row * 0.24, 3.6 + 0.05 * Math.sin(t + i), cz - (dz / l) * row * 0.34 + (dx / l) * s * row * 0.24); b.rotation.y = Math.atan2(-dz, dx); b.scale.setScalar(0.6 * Math.min(1, k * 12, (1 - k) * 12) + 0.001); b.flap(t * 5 + i * 0.6) })
    })
    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world, lines)
  },
})

import * as T from 'three'
import { defineScene } from '@/core/types'
import { elevator } from './elevator'
import { G, R, SQ, at, fresh, ground, out, soder, terrain } from './ground'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { green, town } from './town'

export default defineScene(place, {
  // From the water in the north, which is how most people first see it: a cliff with a town on top.
  north: 180,
  view: { yaw: -8, pitch: 36, distance: 38, target: [-0.5, 0, 2.6], portrait: { yaw: -8, pitch: 50, distance: 52, target: [-1, 0, 3] } },
  outside: { houses: 0.35, woods: 0.5, next: { 'gamla-stan': [338, 18], djurgarden: [22, 62], enskede: [150, 215] } },
  sky: { day: ['#7fbce6', '#ffe6c4'], night: ['#1b2550', '#7a5a8a'] },
  build(world) {
    const { kit, root, locate } = world; fresh()
    kit.island(root, { r: R, squeeze: SQ, top: kit.water('#33739c', '#8fcbd6') })
    terrain(kit, root, (y, steep, k, x, z) => {
      if (steep > 1.3) return ['#9a8f8c', '#8b807e', '#a59a95'][Math.floor(k * 3)]
      if (Math.hypot(x - 13.3, (z - 7.8) * 1.2) < 1.1) return ['#b0a59c', '#a89c94', '#b8ada3'][Math.floor(k * 3)] // bare rock
      if (green(x, z)) return ['#8fbd5c', '#9ac766', '#84b355', '#a3cc70'][Math.floor(k * 4)]
      return soder(x, z) && y > G + 0.05 ? ['#c9bca0', '#c2b498', '#cfc3a8'][Math.floor(k * 3)] : ['#cfc2a9', '#d3c7ae', '#cbbea5'][Math.floor(k * 3)]
    })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, out(x, z) < 1 ? ground(x, z) : G, z) })
    sights(world); elevator(world); secrets(world); town(world)
  },
})

import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, ground, out, terrain } from './ground'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { sights2 } from './sights2'
import { sun } from './sun'
import { lawn, town, wood } from './town'

export default defineScene(place, {
  view: { yaw: 24, pitch: 44, distance: 40, target: [0.3, 0, 0.2], portrait: { yaw: 24, pitch: 56, distance: 56, target: [0.2, 0, 0] } },
  outside: { houses: 0.5, woods: 0.6, next: { sodermalm: [330, 62] } },
  sky: { day: ['#7fbce6', '#eaf3d8'], night: ['#16213f', '#4f5a78'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#33739c', '#8fcbd6') })
    terrain(kit, root, (y, steep, k, x, z) => {
      if (y < G - 0.02 || steep > 1.9) return '#b9ac92'
      if (lawn(x, z)) return ['#9ccb63', '#a5d16c', '#96c55e'][Math.floor(k * 3)]
      if (wood(x, z)) return ['#7c9f58', '#87a95f', '#739652', '#93a864'][Math.floor(k * 4)]
      if (x > -4.9 && x < -1.3 && z > -7.7 && z < -4.5) return ['#c2b8a6', '#bcb29f', '#c9bfad'][Math.floor(k * 3)]
      if (Math.hypot(x + 0.1, z + 7.2) < 1.9) return ['#cdc8bd', '#c8c3b8', '#d2cdc2'][Math.floor(k * 3)]
      return ['#8fbd5c', '#9ac766', '#84b355', '#a3cc70'][Math.floor(k * 4)]
    })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, out(x, z) < 1 ? ground(x, z) : G, z) })
    sights(world); sights2(world); sun(world); secrets(world); town(world)
  },
})

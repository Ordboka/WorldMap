import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, R, at, height, pour, terrain } from './land'
import { cut } from './cut'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south: first the cut through the mine, then the village on top of it, and behind it the town that was told to move away from the smoke.
  view: { yaw: 0, pitch: 40, distance: 35, target: [-0.8, 0.6, 0.6], portrait: { yaw: 0, pitch: 47, distance: 48, target: [-0.6, 0.4, 0] } },
  outside: { houses: 0.05, woods: 0.8 },
  north: 360 - AWAY,
  // Ten in the morning in the first week of October. It has been cold in the night, and now everything can be seen.
  sky: { day: ['#5fa9e0', '#fdeccb'], night: ['#101a3c', '#4a4f86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#8f8a50', soil: '#8a6f52', rock: '#857f7a' })
    const ground = terrain(kit, root)
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, height(x, z), z) })
    pour(kit, root); cut(world); town(world, ground);
    sights(world, ground); secrets(world, ground)
  },
})

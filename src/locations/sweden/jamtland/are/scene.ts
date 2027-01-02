import { defineScene } from '@/core/types'
import * as T from 'three'
import { R, height, pave, spot, terrain } from './land'
import place from './location'
import { life } from './life'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south, over the ice: the village at the foot, and the mountain over everything.
  view: { yaw: -7, pitch: 27, distance: 35, target: [-0.4, 2.2, 0.4], portrait: { yaw: -7, pitch: 36, distance: 56, target: [-0.6, 1.6, 0.6] } },
  outside: { snow: true, houses: 0.02, woods: 0.6 },
  // Half past two in February: the sun is on its way down, and gold from the side.
  sky: { day: ['#4f86cc', '#ffd9b0'], night: ['#070c26', '#2b3a6a'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#d3deee', soil: '#6f6470', rock: '#5f6076' })
    const ground = terrain(kit, root); pave(kit, root, ground); locate((lat, lon) => { const [x, z] = spot(lat, lon); return new T.Vector3(x, height(x, z), z) })
    town(kit, root, ground); const cast = { ...world, ground }; life(cast); const falls = sights(cast); secrets(cast, falls)
  },
})

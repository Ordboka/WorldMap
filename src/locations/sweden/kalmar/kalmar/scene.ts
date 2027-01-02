import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south-south-east, over the harbour: the castle on the left, the town that moved away from it in the middle, and the bridge to Öland on the right.
  view: { yaw: 0, pitch: 40, distance: 32, target: [-0.6, 0.2, 0], portrait: { yaw: 0, pitch: 48, distance: 47, target: [-0.6, 0.2, 0] } },
  outside: { houses: 0.05, woods: 0.25, coast: [[55, 150, 0.5]] },
  north: 360 - AWAY,
  // Ten in the morning in the middle of July. Nobody has a plan.
  sky: { day: ['#2f9be6', '#e9f7f2'], night: ['#24346e', '#8a86b8'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#1f8fae', '#a8e6dc'), soil: '#96765a', rock: '#8f8a80' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); sights(world); secrets(world); life(world)
  },
})

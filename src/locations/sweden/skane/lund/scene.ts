import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south-west, over the park and the old town and up the long slope to where the laboratories are.
  view: { yaw: 0, pitch: 40, distance: 27, target: [-0.1, 0.2, -1.2], portrait: { yaw: 0, pitch: 48, distance: 41, target: [0, 0.2, -1.0] } },
  outside: { houses: 0.06, woods: 0.06 },
  north: 360 - AWAY,
  // Half past six in the evening, in the last week of April. The magnolias have opened, and the light is nearly as pink as they are.
  sky: { day: ['#86a9e6', '#ffd3cb'], night: ['#171c44', '#6a5688'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#97c264', soil: '#7d5c44', rock: '#857d74' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); secrets(world, sights(world)); life(world)
  },
})

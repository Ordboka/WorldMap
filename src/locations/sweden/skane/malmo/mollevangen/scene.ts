import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { square } from './square'
import { town } from './town'

export default defineScene(place, {
  // From the south: the blocks of Möllevången to the right, the hospital in the middle, and the big park with its pond to the left.
  view: { yaw: 0, pitch: 44, distance: 35, target: [0, 0.2, 0.4], portrait: { yaw: 0, pitch: 52, distance: 44, target: [0.4, 0.2, -0.6] } },
  outside: { houses: 0.6, woods: 0.05, next: { 'gamla-staden': [310, 10] } },
  north: 0,
  // A warm evening in May, when everybody is out.
  sky: { day: ['#69aadb', '#ffe0bd'], night: ['#141a3e', '#6a4a80'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#3f7f8f', '#a9cfd2'), soil: '#8a6a52', rock: '#8b867c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); sights(world); secrets(world); square(world); life(world)
  },
})

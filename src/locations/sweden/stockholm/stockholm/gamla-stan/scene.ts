import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, H, R, ground } from './ground'
import { boy, guard } from './guard'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south: Söder in front, the palace at the back, and the whole crooked town in between.
  view: { yaw: 14, pitch: 42, distance: 42, target: [0.6, 0, 0.4], portrait: { yaw: 10, pitch: 52, distance: 60, target: [0.6, 0, -4] } },
  // Skeppsholmen is the next island to the east.
  outside: { houses: 0.5, woods: 0.3, coast: [[74, 106, 0.7]], next: { djurgarden: [74, 106], norrmalm: [318, 22], sodermalm: [150, 215] } },
  sky: { day: ['#8cc4e8', '#fdeccb'], night: ['#1a2450', '#5f5a8a'] },
  build(world) {
    const { kit, root, locate } = world, ways = ground(kit, root)
    // Forty units to the kilometre, like the plan.
    locate((lat, lon) => { const x = (lon - 18.069) * 111.32 * Math.cos((59.325 * Math.PI) / 180) * 40, z = (59.325 - lat) * 111.2 * 40; return new T.Vector3(x, Math.hypot(x, z) < R ? Math.max(G, H(x, z)) : G, z) })
    sights(world); guard(world); secrets(world); boy(world); life(world, ways)
  },
})

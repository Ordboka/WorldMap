import * as T from 'three'
import { defineScene } from '@/core/types'
import { prisoner } from './castle'
import { G, R, at } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south, over the canal: the squares in the middle, the harbour behind, and the castle in its park on the left.
  view: { yaw: 0, pitch: 42, distance: 31, target: [-0.6, 0.2, -0.2], portrait: { yaw: 0, pitch: 50, distance: 44, target: [-0.8, 0.2, -0.6] } },
  outside: { houses: 0.5, woods: 0.1, next: { 'vastra-hamnen': [290, 340], mollevangen: [135, 200] } },
  north: 0,
  // The middle of August: still warm, and the light has begun to turn yellow.
  sky: { day: ['#5f9fd6', '#ffe3b0'], night: ['#121a3c', '#5a4f86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#3a7590', '#a9cfd2'), soil: '#8a6a52', rock: '#8b867c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); sights(world); prisoner(world); secrets(world); life(world)
  },
})

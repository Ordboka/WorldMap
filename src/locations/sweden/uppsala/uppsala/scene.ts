import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at, october, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the plain in the south-east: castle to the left, cathedral in the middle, the river between learning and shopping.
  view: { yaw: 0, pitch: 38, distance: 23, target: [-0.3, 0.3, -0.5], portrait: { yaw: 0, pitch: 46, distance: 37, target: [-0.4, 0.2, -0.6] } },
  outside: { houses: 0.08, woods: 0.3, gap: 0.3 },
  north: 360 - AWAY,
  // A clear morning in October. Term has begun, and so have the leaves.
  sky: { day: ['#6fa9df', '#ffe9c9'], night: ['#131a42', '#51568c'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#35748a', '#a3c9cc'), soil: '#8a6a4c', rock: '#7a716c' })
    const ground = terrain(kit, root, (y, _, k, x, z) => (y < 0.2 && wet(x, z) < 0.16 ? (k > 0.5 ? '#9a8d78' : '#8f826e') : october(x, z, k)))
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

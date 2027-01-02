import * as T from 'three'
import { defineScene } from '@/core/types'
import { R, WATER, height, spot, terrain } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south-east, over the farms and the river: the church on its island, the village behind it, and the hill over everything.
  view: { yaw: 58, pitch: 31, distance: 31, target: [0.6, 0.6, 0.3], portrait: { yaw: 58, pitch: 42, distance: 43, target: [0.9, 0.4, 0.4] } },
  outside: { houses: 0.03, woods: 0.6 },
  // A morning early in July, when the flax has opened.
  sky: { day: ['#5aa5dc', '#fdf1cf'], night: ['#1a2350', '#6a6f9e'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#93b862', soil: '#8a6248', rock: '#76706c' })
    const ground = terrain(kit, root); locate((lat, lon) => { const [x, z] = spot(lat, lon); return new T.Vector3(x, Math.max(WATER, height(x, z)), z) })
    const cast = { ...world, ground }; town(cast); life(cast); sights(cast); secrets(cast)
  },
})

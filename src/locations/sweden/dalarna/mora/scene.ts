import { defineScene } from '@/core/types'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { LAKE, R, at, height, terrain, ways } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'
import * as T from 'three'

export default defineScene(place, {
  // From the south, over Sollerön and the lake, with the town on its neck of land and the next lake behind it.
  view: { yaw: 6, pitch: 41, distance: 35, target: [0.4, 0, -0.1], portrait: { yaw: 4, pitch: 49, distance: 56, target: [0.4, 0, 0.6] } },
  outside: { houses: 0.03, woods: 0.7 },
  // An evening late in August. The light is long and yellow, and somebody has already lit the sauna.
  sky: { day: ['#6f93cf', '#ffd6a0'], night: ['#1a2350', '#a06a86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#7d9a4e', soil: '#7d6048', rock: '#746c69' })
    kit.disk(root, kit.water('#245a86', '#9cc3d2'), R - 0.03, 0.02, 0, LAKE - 0.02, 0, R - 0.03, 96)
    const ground = terrain(kit, root); locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, height(x, z), z) })
    pave(kit, root, ways, ground)
    town(kit, root, ground)
    const cast = { ...world, ground }; sights(cast); secrets(cast); life(cast)
  },
})

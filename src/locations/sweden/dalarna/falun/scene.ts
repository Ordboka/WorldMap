import { defineScene } from '@/core/types'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { LAKE, R, at, height, terrain, ways } from './land'
import place from './location'
import { life } from './life'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south: the pit on the left, the town along the river, the ski jumps on the right behind it and the lake in front.
  view: { yaw: -6, pitch: 38, distance: 34, target: [-0.4, 0.4, 0.2], portrait: { yaw: -6, pitch: 47, distance: 58, target: [-0.4, 0, 0.8] } },
  outside: { houses: 0.12, woods: 0.6 },
  sky: { day: ['#6fb2e0', '#ffe2b8'], night: ['#101638', '#4a4a80'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#a9b05a', soil: '#9c5f42', rock: '#6d5a58' })
    const lake = kit.disk(root, kit.water('#2f6f9c', '#8cc0cf'), R - 0.03, 0.02, 0, LAKE - 0.02, 0, R - 0.03, 90); lake.name = 'lake'
    const ground = terrain(kit, root); locate(at.spot(height)); pave(kit, root, ways, ground)
    const cast = { ...world, ground, town: town(kit, root, ground) }; sights(cast); secrets(cast); life(cast)
  },
})

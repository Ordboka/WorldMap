import * as T from 'three'
import { defineScene } from '@/core/types'
import { dragons } from './dragons'
import { AWAY, G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the slope of Södra berget: the stone palaces in front of their river, the bay with its bridge to the right, and Alnön behind.
  view: { yaw: 0, pitch: 38, distance: 27, target: [2.6, 0.2, -1], portrait: { yaw: 0, pitch: 47, distance: 38, target: [2.2, 0.2, -1.6] } },
  outside: { woods: 0.9, water: [{ line: [[-17.4, -2.15], [-19.3, -2.8]], width: 0.4 }] },
  north: 360 - AWAY,
  // A dry and windy day at the end of July, like the one in June when the town burnt down.
  sky: { day: ['#3f95dc', '#d3ecf5'], night: ['#16245a', '#6a6fb0'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#1f6a9c', '#9fd3e6'), soil: '#7d6350', rock: '#6f6b70' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const off = wet(x, z); if (y < 0.2 && off < 0.3) return k > 0.5 ? '#b3a78a' : '#a3977a'; if (steep > 1.5) return k > 0.5 ? '#8d8a80' : '#7d7a72'; return k > 0.7 ? '#8fc05a' : k > 0.3 ? '#82b552' : '#76aa4c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground); dragons(world)
  },
})

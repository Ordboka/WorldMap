import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south-west, over the harbour and the coffee: the square and the cathedral in the middle, and behind them the point where the river makes up its mind.
  view: { yaw: -30, pitch: 40, distance: 23.5, target: [0.5, 0.2, 0.7], portrait: { yaw: -26, pitch: 47, distance: 29, target: [0.2, 0.2, 0] } },
  outside: { houses: 0.05, woods: 0.7 },
  // July, late in the morning, and not a cloud that means it.
  sky: { day: ['#2f8fe0', '#fff0b8'], night: ['#1a2a63', '#c98f9a'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#1f77a8', '#7fd0e0'), soil: '#8d6a4a', rock: '#7a7570' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const d = wet(x, z); if (y < 0.2 && d < 0.2) return k > 0.5 ? '#e0cd98' : '#d3bf88'; if (Math.hypot(x - 0.3, z - 0.6) < 7 && d > 0.2) return k > 0.66 ? '#a3c86a' : k > 0.3 ? '#97bf60' : '#8cb558'; if (steep > 1.6) return k > 0.5 ? '#8a9a5c' : '#7f9054'; const f = Math.sin(x * 0.9 + 1) * Math.sin(z * 1.1 - 0.6); if (f > 0.55 && Math.hypot(x, z) > 9) return k > 0.5 ? '#d9cf72' : '#cfc566'; return k > 0.7 ? '#8fbb5a' : k > 0.3 ? '#84b153' : '#78a54c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

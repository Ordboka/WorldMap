import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at, sandy, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the sea, where the wind comes from: the fortress in the middle, the harbour on its left and the bay of the surfers on its right.
  view: { yaw: 0, pitch: 38, distance: 27, target: [0.2, 0.2, 0.6], portrait: { yaw: 0, pitch: 46, distance: 39, target: [0, 0.2, 0.6] } },
  north: 360 - AWAY,
  outside: { houses: 0.05, woods: 0.3, sea: [[182, 363]] },
  // The second week of April, and a gale. The sun comes and goes, and takes your hat with it.
  sky: { day: ['#6f9dbd', '#eef0e2'], night: ['#0f1a36', '#3d4f78'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2a6a84', '#a7cfd0'), soil: '#8a6248', rock: '#77706c' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const d = wet(x, z); if (sandy(x, z) && d < 1.05) return k > 0.5 ? '#ecdcb0' : '#e4d2a2'; if (z > 3.3 && d < 0.5 || steep > 2) return ['#a19086', '#94867f', '#ad9c8f', '#897c78'][Math.floor(k * 4)]; if (y < 0.2 && d < 0.2) return k > 0.5 ? '#b0a898' : '#a59d8e'; if (x < -9.6 && z > 3 && k > 0.72) return '#b3a58a'; if (Math.hypot(x, z) > 11 && k > 0.88) return '#a98f68'; return k > 0.7 ? '#a7bd68' : k > 0.3 ? '#98b45e' : '#8fab58' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

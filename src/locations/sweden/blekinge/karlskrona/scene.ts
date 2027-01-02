import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south, where the enemy was expected: the ropewalk and the navy first, then the town, and behind it the causeway to the rest of Sweden.
  view: { yaw: 8, pitch: 41, distance: 25, target: [0.3, 0.2, 0.6], portrait: { yaw: 6, pitch: 48, distance: 33, target: [0.2, 0.2, 0.4] } },
  outside: { snow: true, houses: 0.05, woods: 0.5 },
  // A clear morning in January, a little snow and a low sun. The sea is open, which is the reason for all of it.
  sky: { day: ['#6fb3e6', '#ffe2c2'], night: ['#101c42', '#5a6fa8'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#22618c', '#9ccbdc'), soil: '#8a7468', rock: '#7d7672' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const d = wet(x, z); if (y < 0.2 && d < 0.2 && Math.hypot(x + 0.6, z + 1.4) < 7 && Math.abs(x) < 6.4) return k > 0.6 ? '#b8b2aa' : k > 0.25 ? '#a9a39c' : '#c2bcb3'; if (y < 0.2 && d < 0.2) return k > 0.6 ? '#c9aa9d' : k > 0.25 ? '#b89a90' : '#d3bcb0'; if (steep > 1.6) return k > 0.5 ? '#b3a29a' : '#a3958f'; const f = Math.sin(x * 1.3 + 1.6 * Math.sin(z * 0.9)) + Math.sin(z * 1.7 - x * 0.6), out = Math.hypot(x, z) > 8.6; if (f > (out ? 1.0 : 1.35)) return k > 0.6 ? '#cfc6a0' : k > 0.3 ? '#dcd8c4' : '#e6e6dc'; return k > 0.7 ? '#f1f5f8' : k > 0.3 ? '#e8eef3' : '#dfe7ee' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at, level, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // Straight up the river, with the big fall in the middle and the tram all the way round.
  view: { yaw: 0, pitch: 41, distance: 23, target: [-1, 0.2, 0.9], portrait: { yaw: 0, pitch: 48, distance: 33, target: [-1.2, 0.2, 0.6] } },
  outside: { houses: 0.06, woods: 0.5, water: [{ line: [[13.2, 4.2], [19, 5.8]], width: 1.8 }] },
  north: 360 - AWAY,
  // An evening in June, when the light comes in low under the last clouds and every yellow wall has its turn.
  sky: { day: ['#7fb4dd', '#ffe3ab'], night: ['#171a45', '#5b4f8c'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2b6f8f', '#9fd2d8'), soil: '#8a6a4c', rock: '#77706c' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const d = wet(x, z); if (d < 0.16) return k > 0.5 ? '#b3a68d' : '#a4977f'; if (steep > 2.4) return k > 0.5 ? '#a89a80' : '#9a8d74'; const middle = Math.hypot(x - 0.2, z - 0.8); if (middle < 5.6 && y < level(x, z) + 0.75) return k > 0.6 ? '#cfc3a6' : k > 0.3 ? '#c8bb9c' : '#d5cab0'; return k > 0.7 ? '#9dbd62' : k > 0.3 ? '#90b359' : '#86aa53' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    const t = town(world, ground); sights(world, t); secrets(world, ground)
  },
})

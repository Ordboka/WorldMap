import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the lake, as the coal came: the harbours in front, the river up through the town, and the spire where it ends.
  view: { yaw: 0, pitch: 40, distance: 26, target: [0.3, 0.2, 0.6], portrait: { yaw: 0, pitch: 47, distance: 38, target: [0, 0.2, 0.6] } },
  outside: { houses: 0.04, woods: 0.6, sea: [[134, 194]] },
  // Noon in the second week of October. It is cold in the shade, and everybody is cycling in the sun.
  sky: { day: ['#5aa6e2', '#fdeccb'], night: ['#10173a', '#4a4a86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2f6f9c', '#a9d0dd'), soil: '#8a6248', rock: '#77706c' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const d = wet(x, z); if (y < 0.17 && d < 0.25) return z < 7.4 && x < 4 ? (k > 0.5 ? '#97995a' : '#8b8e54') : k > 0.5 ? '#c9bb94' : '#bcae88'; if (steep > 2.6) return k > 0.5 ? '#a9a49b' : '#98948d'; if (Math.hypot(x, z) > 11.5 && k > 0.86) return '#c9b06a'; return k > 0.7 ? '#bfb86c' : k > 0.3 ? '#b2b264' : '#a6a95c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

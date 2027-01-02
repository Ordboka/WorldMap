import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, R, TOWN, at, inside, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From a boat, as the merchants saw it: the wall, the red roofs behind it, the white cathedral with its black hats, and the klint on top.
  view: { yaw: 0, pitch: 37, distance: 21, target: [-0.3, 0.3, -0.7], portrait: { yaw: 0, pitch: 46, distance: 28, target: [-0.5, 0.3, 0.3] } },
  outside: { houses: 0.05, woods: 0.7 },
  north: 360 - AWAY,
  // The last week of August: the guests have gone home, the grass is dry, the roses are not finished, and the sun stands low over the sea.
  sky: { day: ['#6f9fdc', '#ffd3a1'], night: ['#1b2352', '#8a5f86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2f7391', '#8fb6c2'), soil: '#d8cdb2', rock: '#b3a98f' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const off = wet(x, z); if (off < 0.32) return k > 0.5 ? '#ddd3bb' : '#cfc4a9'; if (steep > 0.95) return k > 0.6 ? '#cbc1a8' : k > 0.3 ? '#bdb298' : '#d6cdb6'; if (Math.hypot(x + 1.55, z + 1.2) < 0.62) return k > 0.5 ? '#cfc6b2' : k > 0.25 ? '#c2b8a3' : '#d8d0be'; if (inside(TOWN, x, z)) return k > 0.6 ? '#b9b07c' : k > 0.3 ? '#a9ab6c' : '#c4b78c'; return k > 0.7 ? '#b9b468' : k > 0.4 ? '#a9ae62' : k > 0.2 ? '#9aa85c' : '#c7ba72' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, ground(x, z), z) })
    const { ring } = town(world, ground); sights(world, ground, ring); secrets(world, ground)
  },
})

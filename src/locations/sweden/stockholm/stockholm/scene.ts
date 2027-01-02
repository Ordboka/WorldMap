import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { green, town } from './town'
import { under } from './under'

export default defineScene(place, {
  // From the south: the cliffs of Söder in front, the old town in the middle of the water, and the City Hall and Djurgården on either side.
  view: { yaw: 0, pitch: 38, distance: 40, target: [0.8, 0, 3.9], portrait: { yaw: 0, pitch: 48, distance: 50, target: [-0.6, 0, 1.4] } },
  outside: { houses: 0.12, woods: 0.6 },
  // Half past nine in the evening, early in June. The sun is in no hurry, and nobody has gone home.
  sky: { day: ['#7f8fd6', '#ffd0b4'], night: ['#1b2358', '#a06a9c'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#3a6fa6', '#e9b9c4'), soil: '#8d7a78', rock: '#77707c' })
    // The city stands on a sheet of its own, which folds flat when somebody goes under it.
    const city = kit.live(root), above = { ...world, root: city }
    const ground = terrain(kit, city, (y, steep, k, x, z) => {
      if (steep > 1.15 && !(x > 10 && z < 3)) return k > 0.5 ? '#a08e84' : '#8f7f78'
      if (green(x, z)) return ['#8fbd5c', '#9ac766', '#84b355', '#a3cc70'][Math.floor(k * 4)]
      return y > G + 0.05 ? ['#c9bca0', '#c2b498', '#cfc3a8'][Math.floor(k * 3)] : ['#cfc2a9', '#d3c7ae', '#cbbea5'][Math.floor(k * 3)]
    }, () => '#cbbda4')
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, Math.max(G, ground(x, z)), z) })
    town(above, ground); sights(above, ground); secrets(above, ground); under(world, city, ground)
  },
})
void wet

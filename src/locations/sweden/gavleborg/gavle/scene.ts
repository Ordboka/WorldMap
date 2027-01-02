import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south: the castle and its goat in the middle, the old town to the right of them, and behind the river everything that was built after the fire.
  view: { yaw: 0, pitch: 40, distance: 25.5, target: [0.7, 0.2, 1.5], portrait: { yaw: 0, pitch: 47, distance: 37, target: [0.4, 0.2, 1] } },
  outside: { snow: true, houses: 0.05, woods: 0.8, water: [{ line: [[-16.3, -4.4], [-20, -2.6]], width: 0.4 }] },
  north: 360 - AWAY,
  // A clear day before Christmas. The sun is up, but it does not mean to stay.
  sky: { day: ['#74b6e8', '#ffe6cf'], night: ['#0d1638', '#3d5590'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2d6488', '#a9cfe2'), soil: '#8a7f78', rock: '#6b7580' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { if (y < 0.17 && wet(x, z) < 0.25) return k > 0.5 ? '#cfdbe8' : '#c2cfde'; if (steep > 2.4) return k > 0.5 ? '#bcc7d6' : '#adb9ca'; return k > 0.7 ? '#e4ecf7' : k > 0.3 ? '#dae5f2' : '#cfdcec' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

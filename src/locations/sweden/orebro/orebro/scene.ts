import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south: the castle in the middle with the square in front of it, the river on its way to the lake on the right, and behind everything a mushroom.
  view: { yaw: 0, pitch: 40, distance: 26, target: [0.9, 0.2, -0.2], portrait: { yaw: 0, pitch: 47, distance: 38, target: [0.6, 0.2, -0.4] } },
  outside: { woods: 0.35, houses: 0.05 },
  // An evening in August that has forgotten to become one: warm, and in no hurry.
  sky: { day: ['#58a7dd', '#ffe3b0'], night: ['#1a2354', '#b07a86'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#2f7391', '#a6d3cf'), soil: '#8a6b4c', rock: '#7a736c' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const off = wet(x, z); if (y < 0.12 && off < 0.2) return k > 0.5 ? '#b5a67c' : '#a6976e'; if (steep > 1.7) return k > 0.5 ? '#a89a7c' : '#998b6e'; if (x > 11 && z > -8.5 && z < 3.5) return k > 0.6 ? '#a3bd5c' : '#93b052'; return k > 0.7 ? '#93b957' : k > 0.3 ? '#87ae4e' : '#7ca547' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); secrets(world, ground)
  },
})

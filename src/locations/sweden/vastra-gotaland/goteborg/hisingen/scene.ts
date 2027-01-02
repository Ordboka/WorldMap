import * as T from 'three'
import { defineScene } from '@/core/types'
import { east } from './east'
import { G, R, at, green, keiller, lay, road, terrain, wet } from './land'
import place from './location'
import { middle } from './middle'
import { north } from './north'
import { busy } from './stage'
import { town } from './town'
import { volvo } from './volvo'
import { west } from './west'

export default defineScene(place, {
  // From Masthugget, across the river: the crane to the left, the tower in the middle with the raven's rock behind it, and the bridge to the right.
  view: { yaw: 0, pitch: 36, distance: 33, target: [-0.9, 0.5, 1.6], portrait: { yaw: 0, pitch: 42, distance: 45, target: [0, 0.5, -0.6] } },
  outside: { houses: 0.34, woods: 0.3, next: { 'inom-vallgraven': [74, 112], haga: [112, 176] } },
  north: 0,
  // The last week of August: the apples are ripe, school has begun, and the water is as warm as it gets.
  sky: { day: ['#8fc6e6', '#fdeed2'], night: ['#131f42', '#5f5a86'] },
  build(world) {
    const { kit, root, locate } = world; lay(); busy.bridge = 0
    kit.island(root, { r: R, top: kit.water('#4d8096', '#a9cdd2'), soil: '#7d7466', rock: '#75737a' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { if (y < 0.17 && wet(x, z) < 0.25) return k > 0.5 ? '#a8a297' : '#9b958c'; if (steep > 0.95 && (keiller(x, z) || k > 0.4)) return k > 0.66 ? '#a9a09c' : k > 0.33 ? '#9c938f' : '#b3aaa4'; if (green(x, z)) return k > 0.66 ? '#84b04e' : k > 0.33 ? '#7aa647' : '#8cb656'; if (Math.hypot(x, z) > 13 && road(x, z).d > 0.8) return k > 0.5 ? '#93b25c' : '#8aaa55'; return k > 0.66 ? '#cbc3b3' : k > 0.33 ? '#c3bbab' : '#bcb4a5' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground)
    const stage = { ...world, ground }; west(stage); middle(stage); north(stage); east(stage); volvo(stage)
  },
})

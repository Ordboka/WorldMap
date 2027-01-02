import * as T from 'three'
import { defineScene } from '@/core/types'
import { east } from './east'
import { finger } from './king'
import { G, R, at, garden, green, heden, lay, road, terrain, wet } from './land'
import place from './location'
import { north } from './north'
import { south } from './south'
import { busy } from './stage'
import { town } from './town'
import { fish, slicer } from './water'
import { west } from './west'

export default defineScene(place, {
  // From Avenyn, looking north: the moat with its corners in front, the canal straight through the middle, and the river with the opera and the Lipstick behind.
  view: { yaw: 0, pitch: 42, distance: 31, target: [0.3, 0.2, 0.4], portrait: { yaw: 0, pitch: 47, distance: 43, target: [0.3, 0.2, -2.6] } },
  outside: { houses: 0.34, woods: 0.25, next: { haga: [190, 262], hisingen: [285, 340] } },
  north: 0,
  // Early July, between two showers. The roses are out and so is everybody else.
  sky: { day: ['#86c5ea', '#fbf1d6'], night: ['#111f42', '#56588a'] },
  build(world) {
    const { kit, root, locate } = world; lay(); busy.fish = 0
    kit.island(root, { r: R, top: kit.water('#4f86a0', '#aed3d8'), soil: '#7d7466', rock: '#74747a' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { if (y < 0.17 && wet(x, z) < 0.25) return k > 0.5 ? '#a8a297' : '#9b958c'; if (steep > 1 && k > 0.6) return k > 0.8 ? '#a7a29b' : '#9f9a92'; if (heden(x, z)) return k > 0.5 ? '#b9b88a' : '#b0b27f'; if (garden(x, z)) return k > 0.66 ? '#84bb52' : k > 0.33 ? '#7bb34c' : '#8dc35a'; if (green(x, z) || (Math.hypot(x, z) > 12 && road(x, z).d > 0.8)) return k > 0.5 ? '#8cb657' : '#82ae52'; return k > 0.66 ? '#cdc4b2' : k > 0.33 ? '#c5bcaa' : '#bfb8a4' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground)
    const stage = { ...world, ground }; north(stage); west(stage); south(stage); east(stage); finger(stage); slicer(stage); fish(stage)
  },
})

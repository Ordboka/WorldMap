import * as T from 'three'
import { defineScene } from '@/core/types'
import { known } from '@/engine/answers'
import { governors } from './governors'
import { G, R, at, fresh, green, park, terrain, ways, wet } from './land'
import place from './location'
import { slottsskogen } from './park'
import { square } from './square'
import { suburb } from './suburb'
import { town } from './town'

export default defineScene(place, {
  // From the river, looking south: Järntorget in front with Haga to the left of it, the fort in its crown above them, Linnégatan, and the park at the end of the street.
  view: { yaw: 0, pitch: 42, distance: 31, target: [0.5, 0.2, 0.9], portrait: { yaw: 0, pitch: 47, distance: 42, target: [0.6, 0.2, 0.9] } },
  outside: { houses: 0.3, woods: 0.35, next: { hisingen: [300, 360], 'inom-vallgraven': [10, 82] } },
  north: 180,
  // A Saturday in May. Everybody in the city has had the same idea.
  sky: { day: ['#8cc4e6', '#fdf0d2'], night: ['#111f42', '#56588a'] },
  build(world) {
    const { kit, root, locate } = world; fresh()
    kit.island(root, { r: R, top: kit.water('#4f86a0', '#aed3d8'), soil: '#7d7466', rock: '#74747a' })
    const grassy = known((x: number, z: number) => green(x, z) || (z < -1.5 && x < -3.4 && ways.near(x, z).d > 0.9))
    const ground = terrain(kit, root, (y, steep, k, x, z) => { if (y < 0.17 && wet(x, z) < 0.25) return k > 0.5 ? '#a8a297' : '#9b958c'; if (steep > 1 && k > 0.72) return k > 0.86 ? '#a7a29b' : '#9f9a92'; if (park(x, z)) return k > 0.66 ? '#93c456' : k > 0.33 ? '#8abc50' : '#9ccb5e'; if (y > G + 0.95 || steep > 1 || grassy(x, z)) return k > 0.5 ? '#93bb5a' : '#88b255'; return k > 0.66 ? '#cdc4b2' : k > 0.33 ? '#c5bcaa' : '#bfb8a4' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); square(world); suburb(world); governors(world); slottsskogen(world)
  },
})

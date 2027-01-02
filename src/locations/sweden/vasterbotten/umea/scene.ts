import * as T from 'three'
import { defineScene } from '@/core/types'
import type { P2 } from '@/engine/kit'
import { AWAY, G, LAKE, R, at, terrain, wet } from './land'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the river, as one arrives from the south: Teg in front, the town behind its avenues, and the forest behind that.
  view: { yaw: 0, pitch: 38, distance: 35, target: [-0.6, 0.2, 0.9], portrait: { yaw: 0, pitch: 47, distance: 45, target: [-0.6, 0.2, 0.4] } },
  outside: { woods: 0.8 },
  north: 360 - AWAY,
  // Ten in the evening in the first week of June, and the sun is still looking in between the houses.
  sky: { day: ['#8fa8e6', '#ffd9a0'], night: ['#3a4a86', '#e8a58c'] },
  build(world) {
    const { kit, root, every, locate } = world
    kit.island(root, { r: R, top: kit.water('#2f6f96', '#9cc8d6'), soil: '#7d6350', rock: '#6f6b70' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { const off = wet(x, z); if (y < 0.4 && off < 0.45) return k > 0.5 ? '#b7aa8a' : '#a99d7e'; if (steep > 1.4) return k > 0.5 ? '#93a56b' : '#87985f'; return Math.hypot(x, z) < 5.5 && z < 2.6 && Math.abs(x + 0.5) < 3.4 ? (k > 0.5 ? '#a9bf7c' : '#b2c585') : k > 0.72 ? '#a3cd62' : k > 0.3 ? '#97c45a' : '#8bb953' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    kit.path(root, kit.water('#2f6f96', '#9cc8d6'), Array.from({ length: 8 }, (_, i): P2 => [-R + 0.05 + ((LAKE.from + R - 0.05) * i) / 7, LAKE.z]), LAKE.half * 2 + 0.24, { y: LAKE.y })
    town(world, ground); sights(world, ground); secrets(world)
    for (const [x, y, z, s] of [[-12, 7.5, -9, 1.2], [9, 8.2, -13, 1.4], [14, 7.2, 4, 0.9]]) { const c = kit.cloud(root, x, y, z, s, '#fff0e2'); every((t) => { c.position.x = x + 0.8 * Math.sin(t * 0.05 + z) }) }
  },
})

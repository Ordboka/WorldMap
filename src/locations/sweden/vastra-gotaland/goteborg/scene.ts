import * as T from 'three'
import { defineScene } from '@/core/types'
import { habits } from './habits'
import { jokes } from './jokes'
import { AWAY, G, R, at, fresh, terrain, wet } from './land'
import place from './location'
import { green, town } from './town'
import { sights } from './sights'
import { secrets } from './secrets'

export default defineScene(place, {
  // From Hisingen, over the river: the old town inside its zigzag moat, and behind it Avenyn, straight as a ruler, with Poseidon at the end.
  view: { yaw: 0, pitch: 41, distance: 28, target: [0.9, 0.2, -0.6], portrait: { yaw: 0, pitch: 47, distance: 40, target: [0.4, 0.2, -0.6] } },
  outside: { houses: 0.12, woods: 0.45 },
  north: 360 - AWAY,
  // The sun has come out between two showers, low and yellow, and does not promise anything.
  sky: { day: ['#7fa6c4', '#ffe2bd'], night: ['#101c3a', '#4a5480'] },
  build(world) {
    const { kit, root, locate } = world; fresh()
    kit.island(root, { r: R, top: kit.water('#4a7383', '#a9cbcb'), soil: '#7d7466', rock: '#74747a' })
    const ground = terrain(kit, root, (y, steep, k, x, z) => { if (y < 0.17 && wet(x, z) < 0.25) return k > 0.5 ? '#a8a297' : '#9b958c'; if (steep > 1.3) return k > 0.5 ? '#a7a29b' : '#97938e'; if (green(x, z)) return k > 0.66 ? '#a3a653' : k > 0.33 ? '#93a052' : '#b0a558'; if (y > G + 0.3) return k > 0.6 ? '#a9a27a' : '#98a062'; return Math.hypot(x + 0.5, z) < 7.4 ? (k > 0.5 ? '#c3bcae' : '#bbb4a7') : k > 0.7 ? '#b3ac86' : k > 0.3 ? '#a5a672' : '#9aa067' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world, ground); sights(world, ground); habits(world, ground); jokes(world); secrets(world, ground)
  },
})

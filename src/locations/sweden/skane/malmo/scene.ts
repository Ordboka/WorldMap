import * as T from 'three'
import { defineScene } from '@/core/types'
import { daily } from './daily'
import { AWAY, G, R, at } from './land'
import { life } from './life'
import place from './location'
import { old } from './old'
import { court } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south-east, over the roofs of Möllan and the old town to the Sound, with the tower against the sea and the bridge on the left.
  view: { yaw: 0, pitch: 39, distance: 28, target: [-1.1, 0.2, 0.7], portrait: { yaw: 0, pitch: 47, distance: 42, target: [-0.8, 0.2, 0.6] } },
  outside: { houses: 0.05, woods: 0.1, keep: [[-18.5, -11.5, 3.6]], coast: [[262, 318, 0.55]] },
  north: 360 - AWAY,
  // Four in the afternoon, in the middle of October, and it is blowing. It nearly always is.
  sky: { day: ['#4f97dc', '#ffe6c2'], night: ['#0f1a3c', '#4a5488'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#256d93', '#a5d3de'), soil: '#8a6a52', rock: '#8b867c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); sights(world); court(world); daily(world); old(world); life(world)
  },
})

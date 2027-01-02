import * as T from 'three'
import { defineScene } from '@/core/types'
import { AWAY, G, R, at } from './land'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'
import { crane } from './yard'

export default defineScene(place, {
  // From the east, over the marina and the old yard: the tower in the middle, the sea behind it, and then Denmark.
  view: { yaw: 0, pitch: 38, distance: 29, target: [-0.6, 0.2, 0.9], portrait: { yaw: 0, pitch: 47, distance: 41, target: [-0.8, 0.2, -0.8] } },
  outside: { next: { 'gamla-staden': [110, 170] }, houses: 0.05, woods: 0.1 },
  north: 360 - AWAY,
  // A summer evening that has not decided to end, and a breeze from the Sound.
  sky: { day: ['#5aa5e0', '#ffe9c9'], night: ['#101c40', '#4d5a90'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#256f97', '#a5d3de'), soil: '#8a6a52', rock: '#8b867c' })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, G, z) })
    town(world); sights(world); secrets(world); crane(world); life(world)
  },
})

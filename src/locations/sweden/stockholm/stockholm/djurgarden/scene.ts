import * as T from 'three'
import { defineScene } from '@/core/types'
import { country } from './country'
import { G, R, SQ, at, ground, land, out, start, terrain } from './ground'
import { life } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { more } from './more'
import { bare, town } from './town'
import { vasa } from './vasa'

export default defineScene(place, {
  // From the water in the south-west, where the ferry comes from: the funfair first, then the hill of Skansen, and then only green.
  view: { yaw: -16, pitch: 38, distance: 41, target: [-1.2, 0, 0.2], portrait: { yaw: -22, pitch: 50, distance: 54, target: [-4.5, 0, 0] } },
  outside: { houses: 0.4, woods: 0.6, next: { 'gamla-stan': [250, 268], norrmalm: [268, 305], sodermalm: [188, 243] } },
  sky: { day: ['#86c5e8', '#fdf0cf'], night: ['#182450', '#5f5a8c'] },
  build(world) {
    const { kit, root, locate } = world; start()
    kit.island(root, { r: R, squeeze: SQ, top: kit.water('#2f7396', '#8fd0d4') })
    terrain(kit, root, (y, steep, k, x, z) => {
      if (steep > 1.5) return ['#9a938c', '#8b857e', '#a59d95'][Math.floor(k * 3)]
      if (bare(x, z, land(x, z))) return ['#cfc2a9', '#d3c7ae', '#cbbea5'][Math.floor(k * 3)]
      return ['#8fc05a', '#9aca64', '#84b753', '#a5d070'][Math.floor(k * 4)]
    })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, out(x, z) < 1 ? ground(x, z) : G, z) })
    sights(world); vasa(world); country(world); more(world); secrets(world); town(world); life(world)
  },
})

import * as T from 'three'
import { defineScene } from '@/core/types'
import { G, R, SQ, at, fresh, green, ground, out, terrain } from './ground'
import place from './location'
import { metro, salmon, wires } from './moved'
import { secrets } from './secrets'
import { moreSecrets } from './secrets2'
import { sights } from './sights'
import { moreSights } from './sights2'
import { town } from './town'

export default defineScene(place, {
  // From the water in the south, where the old town and the king are, looking up at everything that came later.
  view: { yaw: -8, pitch: 44, distance: 33, target: [0.4, 0, 0.6], portrait: { yaw: -8, pitch: 54, distance: 50, target: [0, 0, 0.6] } },
  outside: { houses: 0.9, woods: 0.1, next: { 'gamla-stan': [140, 200], djurgarden: [85, 125] } },
  sky: { day: ['#7fbce6', '#ffe9cf'], night: ['#182248', '#6a5590'] },
  build(world) {
    const { kit, root, locate } = world; fresh()
    kit.island(root, { r: R, squeeze: SQ, top: kit.water('#33739c', '#8fcbd6') })
    terrain(kit, root, (k, x, z) => (green(x, z) ? ['#8fbd5c', '#9ac766', '#84b355', '#a3cc70'][Math.floor(k * 4)] : ['#cfc2a9', '#d3c7ae', '#cbbea5'][Math.floor(k * 3)]))
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, out(x, z) < 1 ? ground(x, z) : G, z) })
    sights(world); moreSights(world); metro(world); secrets(world); moreSecrets(world); wires(world); salmon(world); town(world)
  },
})

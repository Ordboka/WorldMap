import { defineScene } from '@/core/types'
import type * as T from 'three'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { CHURCH, R, TOWER, at, height, ice, level, terrain, ways } from './land'
import place from './location'
import { life } from './life'
import { bellTower, frosoChurch } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

/** What the streets are made of elsewhere, and in March: wet asphalt between banks of snow. */
const MARCH: Record<string, string> = { '#a9a59d': '#8d929c', '#bdb6a8': '#f4f7f8', '#8d857b': '#a39c94', '#7d766c': '#e6ebee' }

export default defineScene(place, {
  // From the south, over the ice: the town on the right, Frösön on the left, and everybody in between.
  view: { yaw: 8, pitch: 38, distance: 35, target: [-0.3, 0.3, 0.3], portrait: { yaw: 8, pitch: 47, distance: 57, target: [-0.3, 0, 0.8] } },
  outside: { snow: true, houses: 0.03, woods: 0.6 },
  sky: { day: ['#7cc0ee', '#ffe9c9'], night: ['#0b1433', '#34508a'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: '#a4cbe2', soil: '#8a7f78', rock: '#6b7580' })
    ice(kit, root); const ground = terrain(kit, root); locate(at.spot(height))
    pave(kit, root, ways, ground).traverse((o) => { const m = o as T.Mesh, c = m.isMesh && `#${(m.material as T.MeshStandardMaterial).color.getHexString()}`; if (c && MARCH[c]) m.material = kit.paint(MARCH[c]) })
    town(kit, root, ground)
    const church = frosoChurch(kit, root), tower = bellTower(kit, root); church.position.set(CHURCH[0], level(CHURCH), CHURCH[1]); tower.g.position.set(TOWER[0], level(TOWER), TOWER[1])
    const cast = { ...world, ground, church, tower }; sights(cast); secrets(cast); life(cast)
  },
})

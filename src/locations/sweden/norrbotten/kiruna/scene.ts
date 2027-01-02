import { defineScene } from '@/core/types'
import { aurora } from '@/locations/norway/finnmark/shared'
import * as T from 'three'
import { R, WALLAT, at, height, pave, terrain } from './land'
import place from './location'
import { life } from './life'
import { WALL, face } from './mountain'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south: the new town low on the right, the old one up on the left, and the mountain that is to blame for it all, cut open.
  view: { yaw: 13, pitch: 37, distance: 35.5, target: [-0.6, 0.3, -0.2], portrait: { yaw: 13, pitch: 46, distance: 58, target: [-0.4, 0, 0.6] } },
  outside: { snow: true, houses: 0.03, woods: 0.55 },
  // The middle of the day in December. That is as light as it gets.
  sky: { day: ['#30508f', '#ffbf86'], night: ['#050922', '#1f3560'] },
  build(world) {
    const { kit, root, every, night, locate } = world
    // The lamps are on all day.
    ;(kit.window.userData.day as T.Color).set('#ffc65e')
    kit.island(root, { r: R, top: '#c3d1ee', soil: '#6b6170', rock: '#5c6078' })
    const ground = terrain(kit, root); pave(kit, root, ground); locate(at.spot(height))
    const hill = kit.group(root, WALL.x, WALLAT, WALL.z), stage = kit.live(root, WALL.x, WALLAT, WALL.z); hill.rotation.y = stage.rotation.y = WALL.turn; face(kit, hill)
    town(kit, root, ground)
    const cast = { ...world, ground, stage }; sights(cast); secrets(cast); life(cast)
    aurora(kit, root, every, night, [-3, 6.4, -9, 26, 4.4, 1], [6, 7.6, -13, 22, 3.8, 4])
  },
})

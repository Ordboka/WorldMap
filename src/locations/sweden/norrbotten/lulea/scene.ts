import { defineScene } from '@/core/types'
import { Vector3 } from 'three'
import { R, RAIL, TURNS, at, lines, makeLand } from './land'
import { life, type Roads } from './life'
import place from './location'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south, over the bay: the icebreakers and the harbour in front, the town on its peninsula, and the old town far up to the left.
  view: { yaw: 0, pitch: 40, distance: 36, target: [-0.4, 0, 0.4], portrait: { yaw: 0, pitch: 50, distance: 50, target: [-0.8, 0, 0] } },
  outside: {},
  // Just before midnight in June. The sun only goes behind the trees to turn round.
  sky: { day: ['#8fa9d8', '#ffd2a1'], night: ['#5b6cb2', '#ffb48c'] },
  build(world) {
    const { kit, root, locate } = world
    kit.island(root, { r: R, top: kit.water('#4d86a6', '#ffdcae'), soil: '#7a6450', rock: '#6f7078' })
    const roads = {} as Roads
    const land = makeLand(kit, root, (n) => {
      roads.south = n.lay(lines.south, 0.13); roads.e4 = n.lay(lines.e4, 0.15); roads.r97 = n.lay(lines.r97, 0.13); roads.rail = n.lay(RAIL, 0.07); roads.hertso = n.lay(lines.hertso, 0.12, roads.r97)
      roads.link = n.lay(lines.link, 0.11, roads.r97); roads.east = n.lay(lines.east, 0.11, roads.south); roads.gammel = n.lay(lines.gammel, 0.11, roads.r97); roads.porson = n.lay(lines.porson, 0.11, roads.gammel); roads.kallax = n.lay(lines.kallax, 0.11, roads.south); roads.air = n.lay(lines.air, 0.1, roads.kallax)
    })
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new Vector3(x, Math.max(0, land.height(x, z)), z) })
    for (const [k, r] of Object.entries(roads)) land.net.draw(kit, root, r, k === 'rail' ? '#9a8f80' : k === 'e4' ? '#6b6e75' : '#7d7c7e')
    for (const [r, [x, z]] of [[roads.hertso, TURNS.works], [roads.east, TURNS.east]] as const) kit.disk(root, '#7d7c7e', 0.32, 0.12, x, r.pts.at(-1)!.y - 0.118, z, 0.36, 24)
    sights(world, land); secrets(world, land); town(world, land, roads.south); life(world, land, roads)

  },
})

// Whoever comes back to a place finds what was there the first time: nothing that one visit puts on the map may be in the way on the next.
import { expect, it } from 'vitest'
import { around, places, touched } from '@/core/registry'
import type { Sound } from '@/engine/sound'
import { World } from '@/engine/world'

it.each(['norway/troms', 'norway/innlandet', 'sweden/dalarna', 'sweden/orebro', 'sweden/skane/malmo/vastra-hamnen', 'sweden/stockholm/stockholm', 'sweden/stockholm/stockholm/gamla-stan', 'sweden/stockholm/stockholm/sodermalm', 'sweden/stockholm/stockholm/norrmalm', 'sweden/vastra-gotaland/goteborg', 'sweden/vastra-gotaland/goteborg/haga'])('%s is complete on the second visit', async (path) => {
  const place = places.get(path)!, sound = new Proxy({}, { get: () => () => 0 }) as Sound, [def, next, touches, children] = await Promise.all([place.scene(), around(place), touched(place), Promise.all(place.children.map(async (c) => ({ path: c.path, info: c.info, landmark: await c.landmark?.() })))])
  const visit = () => { const world = new World(place.info, def, children, sound, next, touches); let n = 0; world.root.traverse(() => n++); world.dispose(); return n }
  const first = visit(); expect(visit()).toBe(first)
}, 60_000)

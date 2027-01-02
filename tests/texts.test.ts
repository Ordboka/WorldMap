import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { legible, places, read } from '@/core/registry'
import type { LocationInfo } from '@/core/types'

const whole = import.meta.glob<LocationInfo>('/src/locations/**/location.ts', { query: '?whole', import: 'default' })

it('leaves the long texts out until somebody asks, and then has all of them', async () => {
  const LONG = /"(clue|fact|more|source|topics)":/
  for (const p of places.values()) { expect(JSON.stringify(p.info), p.path).not.toMatch(LONG); expect(legible(p), p.path).toBe(false) }
  const oslo = places.get('norway/oslo')!
  await read(places.get('norway/oslo/sagene')!)
  expect(legible(oslo), 'the places around it, for their topics').toBe(true)
  expect(legible(places.get('sweden')!)).toBe(false)
  expect(legible(places.get('norway/vestland/bergen')!)).toBe(false)
  await Promise.all([...places.values()].map(read))
  for (const p of places.values()) expect(p.info, p.path).toEqual((await whole[`/src/locations/${p.path}/location.ts`]()))
  expect(readFileSync('src/locations/norway/oslo/location.ts', 'utf8')).toContain(oslo.info.secrets.tiger.clue)
}, 60_000)

import { expect, it } from 'vitest'
import { places, trail } from '@/core/registry'
import { mentions, named } from '@/ui/mentions'

const at = (path: string) => places.get(path)!
const found = (from: string, text: string) => mentions(at(from), text).map(({ name, to }) => `${name} → ${to.path}`)

it('finds the places a text talks about, each once', () => {
  expect(found('norway/more-romsdal/alesund', 'The first, in Bergen, was a Swan. Oslo’s was too, and Bergen–Trondheim is far.')).toEqual(['Bergen → norway/vestland/bergen', 'Oslo → norway/oslo', 'Trondheim → norway/trondelag/trondheim'])
  expect(found('norway', 'Go to Nordkapp & Hammerfest, to Hammerfest, or to Skien.')).toEqual(['Nordkapp & Hammerfest → norway/finnmark/nordkapp', 'Skien → norway/telemark/skien'])
  expect(found('norway', 'From Stockholm to Kirkenes')).toEqual(['Stockholm → sweden/stockholm/stockholm', 'Kirkenes → norway/finnmark/kirkenes'])
})
it('remembers what an earlier paragraph has mentioned', () => {
  const seen = new Set([at('norway/oslo')])
  expect(mentions(at('norway/agder'), 'Oslo and Bergen', seen).map((m) => m.name)).toEqual(['Bergen'])
  expect(mentions(at('norway/agder'), 'Bergen again', seen)).toEqual([])
})
it('leaves out where the reader is already', () => {
  expect(found('norway/vestland/bergen/bryggen', 'Bryggen in Bergen, in Vestland, in Norway, in Europe')).toEqual([])
  for (const p of places.values()) for (const q of trail(p)) expect(named(p, q.info.name), p.path).toBeUndefined()
})
it('knows words that only look like a place', () => {
  expect(found('norway', 'Bergensbanen, Osloer, Sør-Varanger and Voss-like')).toEqual([])
  expect(found('norway/oslo/bygdoy', 'the soldiers in Akershus fortress')).toEqual([])
  expect(found('norway/more-romsdal/kristiansund', 'The island of Innlandet')).toEqual([])
  expect(found('norway/vestfold', 'the old wharf, Bryggen'), 'the one in Tønsberg').toEqual([])
  expect(found('norway/vestland/bergen', 'the old wharf, Bryggen')).toEqual(['Bryggen → norway/vestland/bergen/bryggen'])
})

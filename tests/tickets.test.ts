import { describe, expect, test } from 'vitest'
import { decode, encode, Progress, type Found } from '@/core/progress'
import { journeys, region } from '@/core/registry'
import { JOURNEYS, earned, legs, punch, travelled } from '@/core/tickets'
import { homeward } from '@/core/voyage'

const store = () => { let kept: Found = new Map(); return { load: async () => kept, save: async (found: Found) => void (kept = new Map(found)) } }
const pick = (id: string) => journeys().find(({ voyage }) => voyage.id === id)!.voyage

describe('tickets', () => {
  test('they are kept by country, or by continent when they cross a border', () => {
    const where = Object.fromEntries(journeys().map((j) => [j.voyage.id, region(j).path]))
    expect(where).toMatchObject({ coast: 'norway', gotland: 'sweden', night: 'europe' })
  })
  test('every leg has a name of its own that a cookie can hold, and it is the same both ways', () => {
    for (const { voyage } of journeys()) {
      const all = legs(voyage)
      expect(all).toHaveLength(voyage.stops.length - 1)
      expect(new Set(all).size).toBe(all.length)
      for (const leg of all) expect(leg).toMatch(/^[a-z]{2,}-[a-z]{2,}$/)
      expect(legs(homeward(voyage))).toEqual(all)
    }
  })
  test('one for whoever has done every leg, in any order and either way, and only once', () => {
    const progress = new Progress(store()), out = pick('bergen'), home = homeward(out), last = out.stops.length - 1
    expect(punch(progress, home, last)).toBe(false) // the first leg, on the way home
    expect(travelled(progress, out)).toEqual([true, ...Array(last - 1).fill(false)])
    for (let stop = last; stop > 2; stop--) expect(punch(progress, out, stop)).toBe(false)
    expect(earned(progress, out)).toBeUndefined()
    expect(punch(progress, out, 2)).toBe(true)
    expect(earned(progress, home)).toBeInstanceOf(Date)
    expect(punch(progress, out, 1)).toBe(false)
  })
  test('a ticket stays when the journey gets another stop', () => {
    const progress = new Progress(store()), night = pick('night')
    night.stops.slice(1).forEach((_, i) => punch(progress, night, i + 1))
    const longer = { ...night, stops: [...night.stops.slice(0, 1), { ...night.stops[1], port: 'Boden' }, ...night.stops.slice(1)] }
    expect(travelled(progress, longer).every(Boolean)).toBe(true)
  })
  test('they survive the cookies, and all of them fit in two', () => {
    const progress = new Progress(store())
    for (const { voyage } of journeys()) voyage.stops.slice(1).forEach((_, i) => punch(progress, voyage, i + 1))
    const jar = encode(progress.all())
    const name = `wb_${JOURNEYS.slice(0, -1)}`
    expect([...jar.keys()]).toEqual([name, `${name}.2`])
    expect(decode([...jar].map(([k, v]) => `${k}=${v}`).join('; '))).toEqual(progress.all())
  })
})

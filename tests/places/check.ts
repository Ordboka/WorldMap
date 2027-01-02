// Every check that needs a place to be built. Building is what takes time (seconds, where playing all the shows takes
// less than one), so each place is built once and all the checks share it. The places are dealt out over the files next
// to this one, which run side by side. A new place is covered the moment its folder exists.
//   npm run test:place norway/oslo/sagene     only that place, while you work on it
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import * as T from 'three'
import { around, overview, places, read, touched, type Place } from '@/core/registry'
import type { Finale } from '@/engine/party'
import type { Sound } from '@/engine/sound'
import { World } from '@/engine/world'
import { TERM, topic } from '@/ui/story'

/** Shows that a place can still choose between. Nobody sees them yet, but they have to work. */
const options = import.meta.glob<{ default: Finale; title: string }>('/src/locations/**/shows/*.ts')

/** How many files there are: 1.test.ts, 2.test.ts and so on. */
const FILES = 8

/** What the trains of each journey look like (the names in vehicles.ts). To Östersund you change trains on the border. */
/** The ship of every journey over the sea, from LINERS in norway/ships.ts. */
export const SHIPS: Record<string, string> = { coast: 'hurtigruten', fjord: 'fjordline', gotland: 'gotland', juno: 'juno', oskarshamn: 'gotland', mariefred: 'mariefred' }
export const TRAINS: Record<string, string[]> = { bergen: ['bergen'], nordland: ['nordland'], dovre: ['dovre'], roros: ['roros'], rauma: ['rauma'], sorland: ['sorlandet'], gothenburg: ['vy'], stockholm: ['sj3000'], malmo: ['snall'], night: ['night'], jamtland: ['roros', 'norrtag'], west: ['sj'], dala: ['ic'], kust: ['ic'], inland: ['inland'], karlskrona: ['oresund'] }

let notes = 0
const sound = new Proxy({}, { get: () => () => void notes++ }) as Sound
const heights = (w: World) => w.doors.map((d) => d.group.position.y)
const plain = (text: string) => text.replace(TERM, '$1')

const broken = (root: T.Object3D) => {
  const bad: string[] = []
  // A sum is only finite if every part is. This runs millions of times, so no arrays here.
  root.traverse(({ position: p, quaternion: q, scale: s, name, type }) => { if (!Number.isFinite(p.x + p.y + p.z + q.x + q.y + q.z + q.w + s.x + s.y + s.z)) bad.push(name || type) })
  return bad
}
const pose = (o: T.Object3D) => {
  const out: number[] = []
  o.traverse((c) => { out.push(...c.position.toArray(), ...c.quaternion.toArray().map(Math.abs), ...c.scale.toArray(), c.visible ? 1 : 0) })
  return out.map((n) => Math.round(n * 1e4) / 1e4 + 0)
}

/** The county maps show the counties next door. Tapping those goes there. Only the ones that have a page yet, of course. */
const NEXT: Record<string, Record<string, string[]>> = {
  norway: {
  agder: ['rogaland', 'telemark'], telemark: ['agder', 'buskerud', 'vestfold'], buskerud: ['akershus', 'innlandet', 'telemark', 'vestfold', 'vestland'],
  akershus: ['buskerud', 'innlandet', 'oslo', 'ostfold', 'vestfold'], innlandet: ['akershus', 'buskerud', 'more-romsdal', 'trondelag', 'vestland'], rogaland: ['agder', 'vestland'],
  oslo: ['akershus', 'buskerud'], 'more-romsdal': ['innlandet', 'trondelag', 'vestland'],
  vestland: ['buskerud', 'innlandet', 'more-romsdal', 'rogaland', 'telemark'], trondelag: ['innlandet', 'more-romsdal', 'nordland'],
  ostfold: ['akershus'], vestfold: ['akershus', 'buskerud', 'telemark'],
  nordland: ['troms', 'trondelag'], troms: ['finnmark', 'nordland'], finnmark: ['troms'],
  },
  // Uppsala län meets Södermanland out in the middle of Mälaren, and its map ends before the other shore.
  sweden: { blekinge: ['kalmar', 'kronoberg', 'skane'], dalarna: ['gavleborg', 'jamtland', 'orebro', 'varmland', 'vastmanland'], gavleborg: ['dalarna', 'jamtland', 'uppsala', 'vasternorrland'], halland: ['jonkoping', 'kronoberg', 'skane', 'vastra-gotaland'], jamtland: ['dalarna', 'gavleborg', 'vasterbotten', 'vasternorrland'], jonkoping: ['halland', 'kalmar', 'kronoberg', 'ostergotland', 'vastra-gotaland'], kalmar: ['blekinge', 'jonkoping', 'kronoberg', 'ostergotland'], kronoberg: ['blekinge', 'halland', 'jonkoping', 'kalmar', 'skane'], norrbotten: ['vasterbotten'], orebro: ['dalarna', 'ostergotland', 'sodermanland', 'varmland', 'vastmanland', 'vastra-gotaland'], ostergotland: ['jonkoping', 'kalmar', 'orebro', 'sodermanland', 'vastra-gotaland'], skane: ['blekinge', 'halland', 'kronoberg'], sodermanland: ['orebro', 'ostergotland', 'stockholm', 'uppsala', 'vastmanland'], stockholm: ['sodermanland', 'uppsala'], uppsala: ['gavleborg', 'stockholm', 'vastmanland'], varmland: ['dalarna', 'orebro', 'vastra-gotaland'], vasterbotten: ['jamtland', 'norrbotten', 'vasternorrland'], vasternorrland: ['gavleborg', 'jamtland', 'vasterbotten'], vastmanland: ['dalarna', 'orebro', 'sodermanland', 'uppsala'], 'vastra-gotaland': ['halland', 'jonkoping', 'orebro', 'ostergotland', 'varmland'], gotland: [] },
}
/** Who a map of a country or a continent leads to: the map it is on, and the countries next door that have one too. */
const ABROAD: Record<string, string[]> = { europe: ['world'], norway: ['europe', 'sweden'], sweden: ['europe', 'norway'] }
/** The counties across the border between Norway and Sweden, where a sign leads straight to them. Trøndelag and Västerbotten only meet in a corner, but there is plenty of it on the map. */
const OVER: Record<string, string[]> = {
  'norway/akershus': ['varmland'], 'norway/innlandet': ['dalarna', 'jamtland', 'varmland'], 'norway/nordland': ['norrbotten', 'vasterbotten'], 'norway/ostfold': ['varmland', 'vastra-gotaland'], 'norway/troms': ['norrbotten'], 'norway/trondelag': ['jamtland'],
  'sweden/dalarna': ['innlandet'], 'sweden/jamtland': ['trondelag'], 'sweden/norrbotten': ['nordland', 'troms'], 'sweden/varmland': ['akershus', 'innlandet', 'ostfold'], 'sweden/vasterbotten': ['nordland', 'trondelag'], 'sweden/vastra-gotaland': ['ostfold'],
}
/** Neighbourhoods have no borders on file: their scenes name the places around them. Grey land that is nobody's leads back to the city. */
const AROUND: Record<string, string[]> = {
  'oslo/bjorvika': ['ekeberg', 'gronland', 'sentrum'], 'oslo/bygdoy': ['frogner', 'islands', 'sentrum'], 'oslo/ekeberg': ['bjorvika', 'gronland', 'islands'],
  'oslo/gronland': ['bjorvika', 'grunerlokka', 'sentrum', 'toyen'], 'oslo/holmenkollen': ['frogner'], 'oslo/islands': ['bjorvika', 'bygdoy', 'ekeberg', 'sentrum'],
  'oslo/sentrum': ['bjorvika', 'frogner', 'gronland', 'st-hanshaugen'], 'oslo/st-hanshaugen': ['frogner', 'grunerlokka', 'sagene', 'sentrum'], 'oslo/toyen': ['gronland', 'grunerlokka'],
  'skane/malmo/gamla-staden': ['mollevangen', 'vastra-hamnen'], 'skane/malmo/mollevangen': ['gamla-staden'], 'skane/malmo/vastra-hamnen': ['gamla-staden'],
  'vastra-gotaland/goteborg/haga': ['hisingen', 'inom-vallgraven'], 'vastra-gotaland/goteborg/inom-vallgraven': ['haga', 'hisingen'], 'vastra-gotaland/goteborg/hisingen': ['haga', 'inom-vallgraven'],
  'stockholm/stockholm/gamla-stan': ['djurgarden', 'norrmalm', 'sodermalm'], 'stockholm/stockholm/sodermalm': ['djurgarden', 'enskede', 'gamla-stan'], 'stockholm/stockholm/enskede': ['sodermalm'], 'stockholm/stockholm/djurgarden': ['gamla-stan', 'norrmalm', 'sodermalm'], 'stockholm/stockholm/norrmalm': ['djurgarden', 'gamla-stan'],
  'trondelag/trondheim/midtbyen': ['bakklandet', 'gloshaugen'], 'trondelag/trondheim/bakklandet': ['gloshaugen', 'midtbyen'], 'trondelag/trondheim/gloshaugen': ['bakklandet', 'midtbyen'],
  'oslo/frogner': ['bygdoy', 'holmenkollen', 'sentrum', 'st-hanshaugen'], 'oslo/grunerlokka': ['gronland', 'sagene', 'st-hanshaugen', 'toyen'], 'oslo/sagene': ['grunerlokka', 'st-hanshaugen'],
}

/** The places for file `n`: the big maps come first, so that every file gets its share of them. */
function share(n: number): Place[] {
  const only = process.env.PLACE?.split(' ').filter(Boolean)
  if (only) return only.filter((_, i) => i % Number(process.env.PLACE_FILES ?? 1) === n - 1).map((path) => { const place = places.get(path); if (!place) throw new Error(`There is no place called "${path}"`); return place })
  const all = [...places.values()].sort((a, b) => a.path.split('/').length - b.path.split('/').length || (a.path < b.path ? -1 : 1))
  return all.filter((_, i) => i % FILES === n - 1)
}

export const check = (n: number) => describe.each(share(n).map((p) => [p.path, p] as const))('%s', (path, place) => {
  let built: Promise<World> | undefined
  const build = async () => {
    const children = await Promise.all(place.children.map(async (c) => ({ path: c.path, info: c.info, landmark: await c.landmark?.() })))
    return new World(place.info, await place.scene(), children, sound, await around(place), await touched(place))
  }
  const tidy = async () => { const old = built; built = undefined; await old?.then((w) => w.dispose(), () => {}) }
  // What failed halfway leaves a mess: the next check gets a new one.
  afterEach(async ({ task }) => { if (task.result?.state === 'fail') await tidy() })
  afterAll(tidy)
  beforeAll(() => read(place))

  const secrets = Object.entries(place.info.secrets)

  it('has a valid location.ts', () => {
    expect(path).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/)
    expect(place.scene, 'scene.ts is missing').toBeTypeOf('function')
    if (overview(place)) return void expect({ secrets, sights: place.info.sights }, 'the world and the continents only show the way').toEqual({ secrets: [], sights: undefined })
    expect(secrets.length).toBeGreaterThanOrEqual(2) // a village may be small, but not empty
    expect(secrets.some(([, s]) => s.difficulty === 'easy'), 'at least one easy secret').toBe(true)
    for (const [id, s] of secrets) {
      expect(id, 'ids end up in cookies: short, lower case').toMatch(/^[a-z0-9]{2,16}$/)
      for (const text of [s.name, s.icon, s.clue, s.fact]) expect(text.trim(), id).not.toBe('')
      expect(plain(s.fact).length, `${id}: keep the fact short, and put the rest in "more"`).toBeLessThanOrEqual(270)
      if (s.source) expect(s.source, id).toMatch(/^https:\/\//)
    }
  })

  it('explains its sights and every tappable word', () => {
    const sights = Object.entries({ ...place.info.sights, ...place.info.rewards }), topics = Object.entries(place.info.topics ?? {})
    for (const [id, s] of sights) {
      expect(id).toMatch(/^[a-z0-9]{2,16}$/)
      expect(place.info.secrets, `${id} is both a sight and a secret`).not.toHaveProperty(id)
      expect(plain(s.fact).length, id).toBeLessThanOrEqual(270)
    }
    for (const [id, t] of topics) { expect(id).toMatch(/^[a-z0-9]+$/); expect(t.text.length, id).toBeLessThanOrEqual(600) }
    for (const [id, text] of [...secrets, ...sights].flatMap(([id, s]) => [[id, s.fact], [id, s.more ?? '']]).concat(topics.map(([id, t]) => [id, t.text]))) {
      expect(text.length, `${id}: nobody reads that much on a card`).toBeLessThanOrEqual(1200)
      for (const m of text.matchAll(TERM)) expect(topic(place, m[2]), `${id} mentions an unknown topic: ${m[2]}`).toBeDefined()
      expect(plain(text), `${id} has a broken link`).not.toMatch(/\]\(|\[\w/)
    }
  })

  it('knows whose land it is', async () => {
    const world = await (built ??= build()), found = world.neighbours.map((n) => n.path), country = path.split('/')[0], name = path.slice(country.length + 1), up = place.parent?.path, next = NEXT[country]?.[name]
    if (next) expect(found.filter((p) => p.startsWith(`${country}/`)).sort()).toEqual(next.map((n) => `${country}/${n}`).filter((p) => places.has(p)).sort())
    if (country === 'sweden' && name && !name.includes('/')) expect(next, 'a county of Sweden').toBeDefined()
    if (next) expect(found.filter((p) => !p.startsWith(`${country}/`)).sort(), 'across the border').toEqual((OVER[path] ?? []).map((n) => `${country === 'norway' ? 'sweden' : 'norway'}/${n}`))
    if (ABROAD[path]) expect(found.sort()).toEqual(ABROAD[path])
    if (AROUND[name]) expect(found.filter((p) => p !== up).sort()).toEqual(AROUND[name].map((n) => `${up}/${n}`))
    // Every other place stands in the grey land of the place it is a part of, and that is the way back.
    if (path.split('/').length > 2 && !path.startsWith('norway/oslo/')) {
      expect((await place.scene()).outside, 'outside').toBeDefined()
      expect(world.neighbours.find((n) => n.path === up)?.spots.length, 'grey land').toBeGreaterThan(0)
    }
    for (const n of world.neighbours) for (const { x, z } of n.spots) expect(world.whose(x, z)).toBe(n.path)
    // Nothing of our own sends anybody away. One of Norway's sights is the border itself: a tap there finds the sight first.
    if (found.length && place.children.some((c) => c.info.coords) && (next || ABROAD[path])) for (const child of place.children) if (child.info.coords) { const { x, z } = world.where(...child.info.coords); expect(world.whose(x, z), child.path).toBeUndefined() }
    // Whoever points at a country on its own map knows where they are. Only the land across the border says its name.
    if (place.info.code) for (const s of world.sights) expect(world.country(s.at.x, s.at.z), s.id).not.toBe(place.info.code)
    for (const s of world.sights) if (!s.on && !(path === 'norway' && s.id === 'border')) expect(world.whose(s.at.x, s.at.z), s.id).toBeUndefined()
  }, 60_000)

  // Before anything else that plays: a show has to come back to the pose it was built in.
  it('hides every secret, and every show plays through', async () => {
    const world = await (built ??= build())
    if (/^sweden\/[^/]+$/.test(path)) { let stops = 0; world.root.traverse((o) => void (o.name === 'bus stop' && stops++)); expect(stops, 'bus stops with the sign of the county, from sweden/busstops.ts').toBeGreaterThan(2) }
    const wrong = new Set<string>(); world.root.traverse((o) => { if (o.name.startsWith('vehicle ') && o.userData.train && o.userData.voyage) for (const id of String(o.userData.voyage).split(' ')) if (TRAINS[id] && !TRAINS[id].includes(o.name.replace('vehicle ', ''))) wrong.add(`${o.name} to ${id}`) }); expect([...wrong], 'trains that offer a journey they do not run').toEqual([])
    const other = new Set<string>(); world.root.traverse((o) => { for (const id of String(o.userData.voyage ?? '').split(' ')) if (SHIPS[id]) o.traverse((c) => { if (c.name.startsWith('vehicle ') && c.name !== `vehicle ${SHIPS[id]}`) other.add(`${c.name} to ${id}`) }); }); world.root.traverse((o) => { for (const id of String(o.userData.voyage ?? '').split(' ')) if (SHIPS[id] && !world.root.getObjectByName(`vehicle ${SHIPS[id]}`)) other.add(`no ship of the right company to ${id}`) }); expect([...other], 'ships that offer a journey they do not sail').toEqual([])
    expect([...world.shows.keys()].sort()).toEqual(secrets.map(([id]) => id).sort())
    expect(world.doors.map((d) => d.path).sort()).toEqual(place.children.map((c) => c.path).sort())

    expect(world.sights.map((s) => s.id).sort()).toEqual(Object.keys({ ...place.info.sights, ...place.info.rewards }).sort())

    expect([...world.acts.keys()].sort(), 'every sight does something: give it an act() in scene.ts').toEqual(Object.keys({ ...place.info.sights, ...place.info.rewards }).sort())

    for (const [id, { show, target }] of [...world.shows, ...world.acts]) {
      expect(new T.Box3().setFromObject(target).isEmpty(), `${id} has nothing to tap`).toBe(false)
      // Without world.update(), so that scenery moving on its own does not count.
      show.play(0, 0)
      const rest = pose(target)
      for (let t = 0; t < show.seconds; t += 0.1) show.play(t, 0.1)
      show.play(0, 0)
      if (!show.idle) expect(pose(target), `${id} does not return to its resting pose`).toEqual(rest)
      world.night = show.when === 'night' ? 1 : 0
      const cues = show.cues ?? []
      for (const [at] of cues) expect(at, `${id}: cue after the show has ended`).toBeLessThanOrEqual(show.seconds)
      world.acts.has(id) ? expect(world.perform(id)).toBeDefined() : expect(world.start(id)).toBeNull()
      for (let t = 0; t < show.seconds + 0.3; t += 0.1) { world.update(0.1); expect(broken(world.root), `${id} at ${t.toFixed(1)}s`).toEqual([]) }
      expect(world.running).toHaveLength(0)
    }
    world.night = 0
  }, 60_000)

  // When a place is complete, everything in it plays at once. This finds the shows that are too big for company.
  it.skipIf(overview(place))('has nobody who covers or empties the island', async () => {
    const world = await (built ??= build()), live: T.Mesh[] = [], size = new T.Vector3(), box = new T.Box3()
    const find = (o: T.Object3D, moves: boolean) => { moves ||= !!o.userData.live; if (moves && o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && !(o.material as T.Material).transparent && o.geometry.attributes.position?.count) { o.geometry.computeBoundingBox(); live.push(o) } for (const c of o.children) find(c, moves) }
    find(world.root, false)
    const shown = (o: T.Object3D | null): boolean => !o || (o.visible && shown(o.parent))
    // How much ground everything solid that can move covers, one by one. What is flatter than a doorstep hides nobody.
    const ground = () => { world.root.updateMatrixWorld(true); return live.map((m) => { if (!shown(m)) return 0; box.copy(m.geometry.boundingBox!).applyMatrix4(m.matrixWorld).getSize(size); return size.y < 0.3 ? 0 : size.x * size.z }) }
    const rest = ground(), most = 0.25 * world.kit.land.reach ** 2
    expect(world.cast.length).toBeGreaterThanOrEqual(Math.min(3, world.shows.size + world.acts.size)) // a country that is still being built has few
    for (const id of world.cast) {
      const { show } = (world.shows.get(id) ?? world.acts.get(id))!
      for (let t = 0.5; t < show.seconds; t++) {
        world.rehearse(show, t)
        const change = Math.max(...ground().map((n, i) => Math.abs(n - rest[i])))
        expect(change, `${id} at ${t}s is too big to play together with the others: give it solo: true`).toBeLessThan(most)
      }
      world.rehearse(show, 0)
    }
  }, 60_000)

  const celebrate = async (finale?: Finale) => {
    const world = await (built ??= build())
    world.recast()
    const party = world.celebrate(finale), before = heights(world)
    for (const round of [1, 2]) {
      party.start()
      expect(party.over).toBe(false)
      // The bigger the place, the bigger the show.
      const [least, most] = !finale ? [7, 14] : place.info.kind === 'country' ? [22, 75] : [14, 20]
      expect(party.seconds).toBeGreaterThan(least)
      expect(party.seconds).toBeLessThan(most)
      notes = 0
      for (let t = 0; t < party.seconds + 0.5; t += 0.1) {
        world.update(0.05, 0.1)
        if (round === 2 && t > party.seconds / 3) break
        if (Math.round(t * 10) % 4 === 0) party.root.traverse(({ position: p, quaternion: q, scale: s, name, type }) => { if (!Number.isFinite(p.x + p.y + p.z + q.x + q.y + q.z + q.w + s.x + s.y + s.z)) throw new Error(`${name || type} is nowhere at ${t.toFixed(1)}s`) })
        expect(Number.isFinite(party.shot.near + party.shot.turn + party.shot.pitch)).toBe(true)
      }
      expect(notes).toBeGreaterThan(round === 1 ? 5 : 0)
      if (round === 2) party.stop() // skipped halfway
      expect(party.over).toBe(true)
      expect(party.root.visible).toBe(false)
      expect(heights(world)).toEqual(before)
      world.rest()
      expect(world.running).toHaveLength(0)
    }
    for (const m of (finale?.text ?? '').matchAll(TERM)) expect(topic(place, m[2]), m[2]).toBeDefined()
    if (finale?.text) expect(finale.text.replace(TERM, '$1').length).toBeLessThanOrEqual(270)
    expect(new T.Box3().setFromObject(world.root).isEmpty()).toBe(false)
  }
  it('has a show for when it is complete, which plays, tidies up, and can be played again', async () => celebrate(await place.finale?.()), 60_000)

  const songs = Object.entries(place.songs)
  if (songs.length) it.each(songs)('has a sight with a song: %s', async (id, load) => {
    expect({ ...place.info.sights, ...place.info.rewards }, 'songs/<id of a sight>.ts').toHaveProperty(id)
    await celebrate(await load())
  }, 60_000)

  const waiting = Object.keys(options).filter((f) => f.startsWith(`/src/locations/${path}/shows/`))
  if (waiting.length) it.each(waiting)('has another one to choose: %s', async (file) => {
    const { default: finale, title } = await options[file]()
    expect(title.trim()).not.toBe('')
    expect(finale.text, 'the card afterwards').toBeTruthy()
    expect(finale.source, 'where that is from').toMatch(/^https:\/\//)
    await celebrate(finale)
  }, 60_000)
})

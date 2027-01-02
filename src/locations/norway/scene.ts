import * as T from 'three'
import { defineScene } from '@/core/types'
import { PARENT } from '@/engine/beyond'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { carries } from '@/core/voyage'
import { channel, cutting, distance, legs, rails } from '@/engine/journey'
import { drive, layer, shuttle } from '@/engine/railway'
import { readTerrain, type TerrainData } from '@/engine/terrain'
import { fairway, round } from '@/engine/lane'
import { counties } from './counties'
import { POLE, flagpole } from './flagpole'
import place from './location'
import { dress, ground as soil, plots, waters } from './nature'
import { PLAIN, nextDoor } from './nextdoor'
import seaways from './seaways.json'
import { reindeer } from './shared'
import data from './terrain.json'
import { bergenTrain, dovreTrain, fjordLine, multiple, nordlandTrain, raumaTrain, sorlandTrain } from './vehicles'
import voyages from './voyages'
import { liner } from './ships'

const FAR = new T.Vector3(99, 0, 99), SIZE = 1.4, RIM = { r: 26, squeeze: 0.48, turn: -0.62, x: -3.75, z: -2.5 }


export default defineScene(place, {
  view: { yaw: 6, pitch: 43.5, distance: 48, target: [-7.6, 0, 2.4], portrait: { yaw: -36, pitch: 43, distance: 43, target: [-2.2, 0, -5.4] } },
  build({ kit, root, sound, sparks, secret, act, every, locate, country, beyond, night, pages, routes, won, awake }) {
    // The coastal ship sails inside the islands, through sounds that are too narrow for this map. They are opened for her, and the railways get a level bed.
    const look = { rise: 0.74, size: SIZE }, raw = readTerrain(data as TerrainData, look), ways = Object.fromEntries(voyages.map((v) => [v.id, v.kind === 'ship' ? legs(v, raw.locate) : rails(v, raw.locate, raw.height)]))
    let bare: typeof raw | undefined // only whoever works out the rivers needs it
    const sounds = [ways.coast, ways.fjord].map(channel), open: typeof sounds[number] = (y, x, z) => sounds.reduce((h, f) => f(h, x, z), y), tracks = voyages.filter((v) => v.kind === 'train').map((v) => ways[v.id]), beds = tracks.map(cutting), offRail = tracks.map(distance), flat = plots(raw.height, ['rogaland', 'vestland', 'more-romsdal', 'nordland', 'troms', 'vestfold'].flatMap((n): [number, number][] => { const c = pages.get(n); if (!c) return []; const v = raw.locate(...c); return [[v.x, v.z]] })), level = (y: number, x: number, z: number) => beds.reduce((h, bed) => bed(h, x, z), flat(y, x, z)), inland = waters(raw.locate, (x, z) => (bare ??= readTerrain(data as TerrainData, { ...look, shape: level })).height(x, z), (x, z) => Math.min(...offRail.map((far) => far(x, z))), [...pages.values()].flatMap((c): [number, number][] => { if (!c) return []; const v = raw.locate(...c); return [[v.x, v.z]] }).concat([[POLE.x, POLE.z]])), land = readTerrain(data as TerrainData, { ...look, shape: (y, x, z) => open(inland.shape(level(y, x, z), x, z), x, z) })
    routes(ways)
    locate(land.locate)
    kit.island(root, { ...RIM, top: kit.water('#2d7ea8', '#79c7d6'), soil: '#2c6d92', rock: '#69707c' })
    const shires = counties(land.locate, land.height), earth = soil(land.locate)
    land.build(kit, root, (m, z, wobble, x) => {
      const own = earth.paint(m, z, wobble, x)
      if (own) return own
      const snow = 1180 + z * 24 + wobble * 260 // the snow line drops as you go north
      if (m > snow) return '#f4f8fa'
      if (m > snow - 380) return shires.tint(wobble > 0.5 ? '#a7a795' : '#98a08a', x, z, 0.22)
      return shires.tint(m > 420 ? '#86a56b' : wobble > 0.5 ? '#7fb35f' : '#76aa59', x, z, 0.55)
    })
    const borders = kit.live(root)
    borders.userData.ashore = true // from the deck of a ship they look like logs in the grass
    shires.draw(kit, borders)
    const spot = (lat: number, lon: number) => land.locate(lat, lon)
    const { country: abroad, sail } = nextDoor(kit, root, { size: SIZE, rim: RIM, spot, height: land.height })
    every(sail)
    /** The ground on either side of the border. */
    const ground = (x: number, z: number) => Math.max(land.height(x, z), abroad(x, z) ? PLAIN : 0)
    country((x, z) => (land.height(x, z) > 0 ? undefined : abroad(x, z)))
    // Sweden has a map of its own. Finland has no page yet, so it leads back to Europe.
    beyond({ height: ground, own: (x, z) => land.height(x, z) > 0 || !abroad(x, z), whose: (x, z) => (abroad(x, z) === 'SE' ? 'sweden' : PARENT) })
    inland.draw(kit, root)

    // ---------- the coastal express ----------
    // From Bergen to Kirkenes and back, by the ports of the real one, but outside the landmarks and stories that stand in the sea. Honningsvåg lies behind the North Cape here, where there is no room for her.
    const course = fairway(seaways.coast)
    // How much room the landmark of each county needs. Where it stands, its own page says.
    const ROOM: Record<string, number> = { agder: 0.6, akershus: 0.8, buskerud: 0.8, innlandet: 0.65, trondelag: 0.72, finnmark: 0.65, ostfold: 0.65, vestland: 0.6 }
    const taken: [x: number, z: number, r: number][] = [...pages].flatMap(([name, at]) => { if (!at) return []; const v = spot(...at); return [[v.x, v.z, ROOM[name] ?? 0.75]] })
    // The sights and the secrets.
    for (const [lat, lon, r] of [[60.12, 7.6, 0.95], [61.6365, 8.3125, 1], [62.5, 8.9, 0.7], [63.1, 11.4, 0.35], [68.05, 16.35, 0.6], [69.02, 23.9, 1.35], [67.52, 12.1, 1.1], [59.13, 11.3, 0.35]]) { const v = spot(lat, lon); taken.push([v.x, v.z, r]) }
    taken.push([7.75, -20.05, 0.95], [-13, -3.7, 0.6], [-5.4, -0.8, 0.75], [-9.75, 16.3, 0.3], [POLE.x, POLE.z, 0.6], [POLE.x + 0.8, POLE.z, 0.55]) // the flag blows to the east
    const villages = dress(kit, root, { spot, height: land.height, county: shires.of, ways: [...Object.values(ways), course.legs].map(distance), sea: distance(course.legs), stops: voyages.flatMap((v) => v.stops.map((s) => spot(...s.at))), taken, lake: inland.far, farmed: earth.farmed })
    every(() => villages(night(), awake))
    const ship = carries(kit.live(root), 'coast'), hull = kit.live(ship)
    liner(kit, hull, 'hurtigruten', 1.06)
    const busy: T.Vector3[] = [] // where a sight needs the water for itself
    const sails = round(ship, course, { speed: 0.5, wait: 4, size: 0.75, late: 40 })
    const gulls = [0, 1, 2].map((i) => kit.gull(ship, 0, 0.7, 0, 0.62 + i * 0.08))
    every((t) => {
      sails(t)
      ship.visible &&= busy.every((v) => v.distanceTo(ship.position) > 2.8)
      gulls.forEach((g, i) => { const a = t * 0.9 + i * 2.1; g.position.set(Math.cos(a) * 0.6, 0.85 + 0.1 * Math.sin(t + i), Math.sin(a) * 0.4); g.rotation.y = -a - Math.PI / 2; g.flap(t * 9 + i) })
    })
    const funnel = new T.Vector3()
    const puff = () => { sparks.burst(hull.localToWorld(funnel.set(-0.14, 0.52, 0)), { n: 14, colors: ['#ffffff', '#dfe5ea'], speed: 0.25, up: 1, gravity: -0.4, life: 1.3, size: 0.08 }) }
    const horn = () => { sound.note(46, { dur: 1.1, voice: 'brass', vol: 0.16 }); sound.note(53, { dur: 1.1, voice: 'brass', vol: 0.12 }); puff() }
    secret('ship', ship, {
      seconds: 5,
      cues: [[0.2, horn], [1.9, horn], [3.1, () => sparks.burst(ship.position, { n: 30, colors: ['#ffffff', '#bfe6f2'], up: 1.5, speed: 1 })]],
      play(t) { hull.position.y = 0.55 * hop(t, 2.2, 3.1); hull.rotation.set(0.12 * boing(t, 3.1, 12, 3), 0, 0.25 * hop(t, 2.2, 2.65) - 0.25 * hop(t, 2.65, 3.1)) },
      idle(t) { hull.position.y = 0.02 * Math.sin(t * 2) },
      focus: 0.38, photo: 2.6,
    })

    // ---------- reindeer ----------
    const plain = spot(69.02, 23.9), herd = kit.live(root, plain.x, 0, plain.z), deer = Array.from({ length: 8 }, (_, i) => reindeer(kit, herd, 0, 0, 0, { size: 0.95 + 0.25 * dice(i), coat: i % 3 ? '#8a6549' : '#c9b49a' }))
    const graze = deer.map((_, i) => [Math.cos(i * 2.4) * (0.25 + i * 0.11), Math.sin(i * 2.4) * (0.2 + i * 0.09), dice(i, 4) * TAU])
    const pose = (t: number, bob: number) => deer.forEach((d, i) => {
      const run = hold(t, 0.2, 1.2, 4.8, 5.8), a = i * (TAU / 8) + t * 1.9, [x, z, turn] = graze[i]
      d.position.x = lerp(x, Math.cos(a) * 1.05, run)
      d.position.z = lerp(z, Math.sin(a) * 0.85, run)
      d.position.y = ground(plain.x + d.position.x, plain.z + d.position.z) + run * 0.09 * Math.abs(Math.sin(t * 9 + i))
      d.rotation.y = run > 0.01 ? -a - Math.PI / 2 : turn
      d.trot(t * 14 + i, run * 0.8)
      d.head.rotation.z = run ? 0 : -0.9 * Math.max(0, Math.sin(bob + i * 1.7))
    })
    secret('reindeer', herd, { seconds: 6, cues: [0.3, 0.9, 1.5, 2.1, 2.7, 3.3, 3.9, 4.5].map((s) => [s, () => sound.tune('48:.5 48:.5 50:.5', { bpm: 330, voice: 'wood', vol: 0.12 })]), play: (t) => pose(t, 0), idle: (t) => pose(0, t * 0.8), focus: 0.38, photo: 3 })

    // ---------- stockfish ----------
    // On Røst, the last island of Lofoten, where the wind never stops.
    const wharf = spot(67.52, 12.1)
    kit.area(root, '#8d9088', [[-0.95, 0.1], [-0.6, -0.5], [0.2, -0.75], [0.85, -0.45], [0.95, 0.05], [0.5, 0.4], [-0.4, 0.5]].map(([x, z]): [number, number] => [wharf.x + x, wharf.z + z]), { h: 0.05, y: -0.02 })
    const rack = kit.live(root, wharf.x, 0.03, wharf.z), wood = '#9b7a58'
    rack.rotation.y = 0.5
    kit.box(rack, wood, 1.25, 0.05, 0.5, 0, 0, 0)
    for (const x of [-0.55, 0, 0.55]) { kit.rod(rack, wood, [x, 0, -0.22], [x, 0.56, 0.02], 0.02); kit.rod(rack, wood, [x, 0, 0.22], [x, 0.56, -0.02], 0.02) }
    const dry = [0.18, 0.02, -0.14].flatMap((z, row) => {
      const y = 0.36 + (row === 1 ? 0.18 : 0)
      kit.rod(rack, wood, [-0.62, y, z], [0.62, y, z], 0.012)
      return Array.from({ length: 9 }, (_, i) => { const f = kit.live(rack, -0.53 + i * 0.132, y, z); kit.ball(f, i % 2 ? '#e8d5a4' : '#d9c18a', 0.035, 0, -0.1, 0, 0.1, 0.02); kit.cone(f, '#cdb27a', 0.035, 0.05, 0, -0.02, 0, 4); return f })
    })
    const cod = kit.live(rack, 0, -1, 0.9), tail = kit.live(cod, -0.42, 0, 0)
    kit.ball(cod, '#8d9a6b', 0.45, 0, 0, 0, 0.2, 0.15); kit.ball(cod, '#f2ecd2', 0.4, 0.02, -0.06, 0, 0.16, 0.13)
    kit.cone(cod, '#7c8a5c', 0.1, 0.18, -0.05, 0.15, 0, 4); kit.rod(cod, '#e9dfc0', [0.36, -0.12, 0], [0.4, -0.24, 0], 0.012)
    for (const s of [-1, 1]) { kit.ball(cod, '#fff', 0.045, 0.3, 0.06, s * 0.1); kit.ball(cod, '#1c1b26', 0.026, 0.315, 0.065, s * 0.13) }
    kit.cone(tail, '#7c8a5c', 0.17, 0.26, -0.05, -0.13, 0, 4).scale.z = 0.25
    const splash = () => { sound.hiss({ from: 1800, to: 350, dur: 0.6, vol: 0.2 }); sparks.burst(cod.getWorldPosition(new T.Vector3()).setY(0.05), { n: 34, colors: ['#ffffff', '#a9ddec'], up: 2.4, speed: 1 }) }
    secret('cod', rack, {
      seconds: 5,
      cues: [[0.5, splash], [2.5, splash], [2.8, () => sound.tune('55 52', { bpm: 200, voice: 'wood' })]],
      play(t) {
        const k = part(t, 0.5, 2.5)
        cod.position.set(lerp(-1.1, 1.1, k), -0.4 + 2.1 * 4 * k * (1 - k), 0.75)
        cod.visible = k > 0 && k < 1
        cod.rotation.z = lerp(1.1, -1.1, k)
        tail.rotation.y = Math.sin(t * 22) * 0.6
        dry.forEach((f, i) => (f.rotation.x = 0.9 * boing(t, 0.7 + (i % 9) * 0.09, 11, 1.4)))
      },
      idle(t) { dry.forEach((f, i) => (f.rotation.x = 0.13 * Math.sin(t * 2.2 + i * 0.4))) },
      focus: 0.38, photo: 1.5,
    })

    // ---------- the railways ----------
    // Each train keeps to its own part of the rails that several lines share. The one to Røros starts in Hamar here, as it really does.
    const wake = distance(course.legs), lay = layer(kit, root, land.height, (x, z) => wake(x, z) > 0.5), railways = Object.fromEntries(voyages.filter((v) => v.kind === 'train').map((v) => [v.id, lay(ways[v.id])]))
    const train = kit.live(root), wagons = (p: T.Object3D, n: number, draw: typeof bergenTrain) => Array.from({ length: n }, (_, i) => { const g = kit.live(p); draw(kit, g, i); return g }), cars = wagons(train, 4, bergenTrain)
    const others = ([['nordland', wagons(root, 4, nordlandTrain), 0.05, 0.95, 0.0154, 0.32], ['dovre', wagons(root, 4, dovreTrain), 0.2, 0.84, 0.017, 0.1], ['roros', wagons(root, 2, multiple('roros', 2)), 0.24, 0.8, 0.0165, 0.6], ['rauma', wagons(root, 2, raumaTrain), 0.24, 0.82, 0.05, 0.3], ['sorland', wagons(root, 4, sorlandTrain), 0.22, 0.95, 0.016, 0.75]] as const)
    const ferry = kit.live(root), [strait] = ways.fjord; fjordLine(kit, ferry)
    const set = kit.live(train)
    for (const [w, h, x, y] of [[1.3, 0.1, 0, -0.42], [1.3, 0.1, 0, 0.42], [0.1, 0.94, -0.6, -0.42], [0.1, 0.94, 0.6, -0.42]]) kit.box(set, '#7a4f35', w, h, 0.16, x, y, 0)
    for (const s of [-1, 1]) kit.rod(set, '#2b2a33', [0, 0.5, 0], [s * 0.3, 0.95, 0], 0.014)
    kit.box(set, '#e2b04a', 0.06, 0.06, 0.05, 0.6, -0.1, 0.08)
    const ride = { k: 0 }
    every((t, dt) => {
      ride.k += dt * 0.022
      drive(cars, railways.bergen, shuttle(0.12, 0.93, ride.k))
      { const k = 0.5 - 0.5 * Math.cos(t * 0.05), p = strait.getPointAt(k), d = strait.getTangentAt(k).multiplyScalar(Math.sin(t * 0.05) < 0 ? -1 : 1); ferry.position.copy(p); ferry.rotation.y = Math.atan2(-d.z, d.x) }
      for (const [id, cars, from, to, pace, start] of others) drive(cars, railways[id], shuttle(from, to, t * pace + start))
      set.position.copy(cars[1].position).lerp(cars[2].position, 0.5); set.position.y += 0.35
      set.rotation.y = 0.2 + 0.03 * Math.sin(t)
    })
    secret('slowtv', train, {
      seconds: 7,
      cues: [[0.3, () => sound.glide(240, 900, { dur: 0.25, type: 'triangle' })], [1, () => sound.tune('60 64 67 72:3', { bpm: 170, voice: 'glass' })], ...[1.5, 2.5, 3.5, 4.5, 5.5].map((s): [number, () => void] => [s, () => sound.tune('45:.5 45:.8 45:.5 45', { bpm: 300, voice: 'wood', vol: 0.1 })])],
      play(t) { const k = pop(part(t, 0.3, 0.7)) * (1 - ramp(t, 6.4, 6.9)); set.visible = t > 0.3; set.scale.setScalar(Math.max(0.01, k)) },
      focus: 0.45, look: set, photo: 3,
    })

    // ---------- Troll A ----------
    const field = spot(60.6457, 3.7264), rig = kit.live(root, field.x, 0, field.z), body = kit.live(rig)
    for (const x of [-0.2, 0.2]) for (const z of [-0.17, 0.17]) kit.disk(body, '#c9c3b5', 0.12, 3.6, x, -3.35, z, 0.07, 14)
    kit.box(body, '#c9c3b5', 0.75, 0.22, 0.65, 0, -3.5, 0)
    kit.box(body, '#e8b23a', 0.72, 0.09, 0.6, 0, 0.25, 0)
    kit.box(body, '#d8dce0', 0.5, 0.17, 0.42, -0.08, 0.34, 0); kit.box(body, '#c8372d', 0.16, 0.24, 0.2, 0.24, 0.34, 0.12)
    kit.rod(body, '#c8372d', [0.28, 0.34, -0.2], [0.62, 0.95, -0.3], 0.02); kit.rod(body, '#59606c', [-0.26, 0.5, 0.1], [-0.26, 1.05, 0.1], 0.03)
    const flame = kit.live(body, -0.26, 1.05, 0.1); kit.cone(flame, kit.lit('#ff9a3c'), 0.05, 0.2)
    const singer = kit.person(body, -0.05, 0.34, 0.27, { coat: '#1f2438', hair: '#2b2024', size: 0.95 })
    act('platform', rig, {
      seconds: 8,
      cues: [[0.3, () => sound.hiss({ from: 300, to: 900, dur: 2, vol: 0.16 })], [0.6, () => sparks.burst(rig.position, { n: 50, colors: ['#ffffff', '#a9ddec'], up: 2, speed: 1.6, spread: 0.4 })], [2.6, () => sound.tune('64 67 71 74:2 72 71 67:3', { bpm: 150, voice: 'organ', vol: 0.09 })], [6.9, () => sparks.burst(rig.position, { n: 40, colors: ['#ffffff', '#a9ddec'], up: 1.4, speed: 1.4, spread: 0.4 })]],
      play(t) {
        const up = hold(t, 0.4, 2.4, 5.8, 7)
        body.position.y = up * 3.2
        singer.g.visible = up > 0.5
        singer.armR.rotation.x = -2.2; singer.armL.rotation.z = -0.8 - 0.4 * Math.sin(t * 4)
        singer.g.rotation.z = 0.12 * Math.sin(t * 4)
      },
      idle(t) { flame.scale.y = 1 + 0.3 * Math.sin(t * 11) },
      focus: 0.45, photo: 4,
    })

    // ---------- the troll ----------
    const lair = spot(62.5, 8.9), troll = kit.live(root, lair.x, lair.y - 0.04, lair.z), stone = new T.MeshStandardMaterial({ color: '#8d9088', roughness: 1 })
    const skin = new T.MeshStandardMaterial({ color: '#8d9088', roughness: 1 }), mossy = new T.MeshStandardMaterial({ color: '#7e8a72', roughness: 1 })
    kit.ball(troll, skin, 0.3, 0, 0.36, 0, 0.33, 0.25)
    const mug = kit.live(troll, 0, 0.72, 0.06)
    kit.ball(mug, skin, 0.21, 0, 0, 0, 0.18, 0.19); kit.ball(mug, skin, 0.06, 0, -0.03, 0.22, 0.06, 0.13)
    for (const s of [-1, 1]) { kit.ball(mug, skin, 0.05, s * 0.22, 0.03, 0, 0.08, 0.03); kit.ball(mug, kit.glow('#ffe27a', '#6f726b'), 0.028, s * 0.08, 0.05, 0.17) }
    for (let i = 0; i < 9; i++) kit.cone(mug, mossy, 0.06, 0.17, Math.cos(i * 2.4) * 0.11, 0.11, Math.sin(i * 2.4) * 0.1 - 0.03, 5).rotation.set(Math.sin(i * 2.4) * 0.5, 0, -Math.cos(i * 2.4) * 0.5)
    const limbs = [-1, 1].map((s) => { const a = kit.live(troll, s * 0.26, 0.5, 0); kit.rod(a, skin, [0, 0, 0], [s * 0.12, -0.36, 0.05], 0.075); kit.ball(a, skin, 0.095, s * 0.13, -0.38, 0.06); return a })
    const feet = [-1, 1].map((s) => { const a = kit.live(troll, s * 0.13, 0.12, 0); kit.ball(a, skin, 0.12, 0, -0.03, 0.07, 0.1, 0.17); return a })
    kit.tube(troll, mossy, [[0, 0.15, -0.2], [0.1, 0.05, -0.42], [0.3, 0.12, -0.5]], 0.025); kit.ball(troll, mossy, 0.06, 0.32, 0.13, -0.5)
    const grey = new T.Color('#8d9088'), alive = new T.Color('#7da35a'), moss = new T.Color('#7e8a72'), hair = new T.Color('#c0562e')
    every(() => { const k = night(); skin.color.lerpColors(grey, alive, k); mossy.color.lerpColors(moss, hair, k) })
    kit.ball(root, stone, 0.2, lair.x + 0.7, lair.y, lair.z + 0.3, 0.13); kit.ball(root, stone, 0.13, lair.x - 0.6, lair.y, lair.z + 0.4, 0.1)
    secret('troll', troll, {
      seconds: 6, when: 'night', otherwise: 'A rock. A rock with a nose. It seems to be waiting for the sun to go down.',
      cues: [[0.3, () => sound.glide(90, 60, { dur: 0.7, type: 'sawtooth', vol: 0.12 })], ...[1.2, 1.9, 2.6, 3.3, 4].map((s): [number, () => void] => [s, () => { sound.note(33, { voice: 'wood', vol: 0.3, dur: 0.3 }); sparks.burst([lair.x, lair.y + 0.05, lair.z], { n: 12, colors: ['#a49a86', '#7e8a72'], up: 0.9, speed: 1.4 }) }])],
      play(t) {
        const dance = hold(t, 0.7, 1, 4.6, 5.2), beat = (t - 0.85) * (Math.PI / 0.7)
        troll.position.y = lair.y - 0.04 + dance * 0.22 * Math.abs(Math.sin(beat))
        troll.rotation.z = dance * 0.2 * Math.cos(beat)
        limbs.forEach((l, i) => (l.rotation.z = dance * (i ? 1 : -1) * (1.7 + 0.5 * Math.sin(beat * 2))))
        feet.forEach((f, i) => (f.position.y = 0.12 + dance * 0.13 * Math.max(0, Math.sin(beat + i * Math.PI))))
        mug.rotation.y = dance * 0.4 * Math.sin(beat)
      },
      idle(t) { const k = night(); mug.rotation.y = k * 0.6 * Math.sin(t * 0.8); limbs.forEach((l, i) => (l.rotation.x = k * 0.35 * Math.sin(t * 1.6 + i * Math.PI))) },
      focus: 0.34, photo: 2.2,
    })

    // ---------- harryhandel ----------
    const gate = spot(59.13, 11.3), east = kit.live(root, gate.x + 1.35, 0, gate.z + 0.42)
    kit.area(east, '#8b8d90', [[-0.55, -0.45], [0.62, -0.45], [0.62, 0.55], [-0.55, 0.55]], { h: 0.02, y: PLAIN, soft: false })
    // Early birds: the car park is never empty.
    for (const [i, c] of ['#d8573c', '#f2efe8', '#5b9a63'].entries()) { const early = kit.car(east, c, 0.2 + i * 0.17, PLAIN + 0.02, 0.4); early.scale.setScalar(0.5); early.rotation.y = Math.PI / 2 }
    kit.box(east, '#f4c72f', 0.7, 0.4, 0.42, 0.15, 0.06, -0.15); kit.box(east, '#1f62a8', 0.74, 0.07, 0.46, 0.15, 0.46, -0.15)
    kit.sign(east, 'GODIS', 0.16, 0.15, 0.33, 0.065, { bg: '#1f62a8', ink: '#ffe04a', font: '800 92px system-ui, sans-serif' })
    kit.flag(east, 0.58, 0.05, 0.25, { h: 0.75, field: '#1f62a8', edge: '#1f62a8', cross: '#f4c72f' })
    const from = new T.Vector3(gate.x - 0.1, gate.y + 0.03, gate.z), to = new T.Vector3(east.position.x - 0.15, 0.07, east.position.z + 0.2)
    // The road goes over the last hill in Norway, not through it.
    const way = (k: number) => { const v = from.clone().lerp(to, k); v.y = 0.06 + Math.max(...[-0.08, -0.04, 0, 0.04, 0.08].map((d) => { const q = from.clone().lerp(to, Math.min(1, Math.max(0, k + d))); return ground(q.x, q.z) })); return v }
    kit.tube(root, '#b9b2a6', Array.from({ length: 13 }, (_, i) => { const v = way(i / 12); return [v.x, v.y - 0.045, v.z] as [number, number, number] }), 0.05)
    const shopper = kit.live(root), car = kit.car(shopper, '#3f78b5', 0, 0, 0, 'plain'), loot = kit.live(car, 0, 0.26, 0)
    shopper.position.copy(way(0))
    ;['#ff7fa8', '#ffd447', '#7ccf5f', '#e8463a', '#b98ae0', '#ff9a4a'].forEach((c, i) => kit.box(loot, c, 0.16, 0.12, 0.14, ((i % 3) - 1) * 0.15, Math.floor(i / 3) * 0.12, 0))
    kit.tube(loot, '#f2a497', [[-0.25, 0.26, 0], [-0.1, 0.32, 0.03], [0.05, 0.26, 0], [0.2, 0.32, 0.03]], 0.035)
    const heading = Math.atan2(-(to.z - from.z), to.x - from.x)
    secret('harry', shopper, {
      seconds: 7,
      cues: [[0.1, () => sound.glide(110, 260, { dur: 1.3, type: 'sawtooth', vol: 0.05 })], [2.2, () => { sound.tune('84:.5 84:.5 84:.5 91:2', { bpm: 420, voice: 'glass' }); sparks.burst(to, { n: 34, colors: ['#ff7fa8', '#ffd447', '#7ccf5f', '#e8463a'], up: 2.2 }) }], [3.6, () => sound.glide(90, 180, { dur: 2, type: 'sawtooth', vol: 0.05 })]],
      play(t) {
        const k = ramp(t, 0.1, 1.9) - ramp(t, 3.6, 6)
        shopper.position.copy(way(k))
        shopper.rotation.y = heading + Math.PI * ramp(t, 2.6, 3.4)
        loot.visible = t > 2.2
        loot.scale.setScalar(Math.max(0.01, pop(part(t, 2.2, 2.6)) * (1 - ramp(t, 6.4, 6.9))))
        car.position.y = t > 3.5 && t < 6 ? 0.012 * Math.abs(Math.sin(t * 16)) : 0
        car.rotation.z = t > 2.4 && t < 6.6 ? 0.06 : 0
      },
      focus: 0.38, photo: 4.6,
    })

    // ---------- the cheese fire ----------
    const hole = spot(68.05, 16.35), cave = kit.live(root, hole.x, 0.32, hole.z)
    cave.rotation.y = -0.2
    kit.disk(cave, '#7d837c', 0.5, 0.42, 0, -0.42, 0.22, 0.44, 9); kit.box(cave, '#55585e', 0.26, 0.012, 0.62, 0, 0, 0.32) // a shelf of rock, above the bumps, with the road on it
    kit.ball(cave, '#7d837c', 0.42, 0, 0.05, -0.18, 0.34, 0.3)
    const arch = (r: number): [number, number][] => [[-r, 0], ...Array.from({ length: 9 }, (_, i): [number, number] => [-Math.cos((i / 8) * Math.PI) * r, 0.1 + Math.sin((i / 8) * Math.PI) * r]), [r, 0]]
    kit.cut(cave, '#c3bdb0', arch(0.2), 0.1, 0, 0, 0.1); kit.cut(cave, '#1b1820', arch(0.155), 0.1, 0, 0, 0.115)
    const block = kit.live(cave, 0, 0, 0.1)
    kit.box(block, '#b3692e', 0.2, 0.15, 0.24, 0, 0.02, 0); kit.box(block, '#c8372d', 0.205, 0.07, 0.245, 0, 0.06, 0)
    const fires = [-0.07, 0, 0.07].map((x, i) => { const f = kit.live(block, x, 0.16, (i - 1) * 0.05); kit.cone(f, kit.lit(i === 1 ? '#ffd24a' : '#ff7a2e'), 0.05, 0.2); return f })
    const goo = kit.live(cave, 0, 0, 0.4); kit.ball(goo, '#c37a35', 0.24, 0, 0, 0, 0.05, 0.2)
    let wisp = 0
    secret('cheese', cave, {
      seconds: 6.5,
      cues: [[0.2, () => sound.hiss({ from: 500, to: 1600, dur: 1.2, vol: 0.16 })], [1.2, () => sound.tune('76 72 69 65:2', { bpm: 190, voice: 'wood' })], [3, () => sound.hiss({ from: 1200, to: 200, dur: 2, vol: 0.12 })]],
      play(t, dt) {
        const out = ramp(t, 0.3, 1.2) * (1 - ramp(t, 5.4, 6.2)), melt = hold(t, 2.4, 4.6, 5.6, 6.2)
        block.position.z = 0.1 + out * 0.32
        block.visible = out > 0.02
        block.scale.set(1 + melt * 0.3, 1 - melt * 0.75, 1 + melt * 0.3)
        fires.forEach((f, i) => f.scale.setScalar(out * (0.8 + 0.4 * Math.sin(t * 17 + i * 2))))
        goo.scale.setScalar(Math.max(0.01, melt))
        if (dt && out > 0.4 && Math.random() < 0.3) sparks.burst(block.localToWorld(new T.Vector3(0, 0.35, 0)), { n: 1, colors: ['#8b8794'], up: 0.9, speed: 0.15, gravity: -0.3, size: 0.09, life: 1.4 })
      },
      idle(_, dt) { if ((wisp += dt) > 1.1) { wisp = 0; sparks.burst(cave.localToWorld(new T.Vector3(0, 0.3, 0.2)), { n: 2, colors: ['#b5b2ba'], up: 0.6, speed: 0.08, gravity: -0.2, size: 0.055, life: 1.7 }) } },
      focus: 0.27, photo: 2.2,
    })

    // ---------- the Hessdalen lights ----------
    const vale = spot(63.1, 11.4), lights = kit.live(root, vale.x, vale.y + 0.55, vale.z)
    const orbs = ['#fff3c4', '#ffd98a', '#d9f3ff'].map((c) => { const o = kit.live(lights); kit.ball(o, kit.lit(c), 0.07); kit.halo(o, c, 0.75, 0, 0, 0, { strength: 0.8 }); return o })
    const drift = (t: number, wild: number) => orbs.forEach((o, i) => {
      const a = t * (0.5 + wild * 2.6) + (i * TAU) / 3, r = 0.24 + wild * 0.42
      o.position.set(Math.cos(a) * r, 0.12 * Math.sin(t * 1.3 + i * 2) + wild * 0.5 * (1 + Math.sin(a * 2)), Math.sin(a) * r)
      o.visible = night() > 0.6 && (wild > 0.05 || Math.sin(t * 0.7 + i * 1.3) > -0.55)
    })
    secret('hessdalen', lights, {
      seconds: 6.5, when: 'night',
      cues: [[0.1, () => sound.glide(300, 1200, { dur: 1.6, vol: 0.05 })], [2, () => sound.tune('74 76 72 60 67:3', { bpm: 130, voice: 'glass' })], [5, () => sound.glide(1200, 200, { dur: 1.2, vol: 0.05 })]],
      play: (t) => drift(t, hold(t, 0.1, 1.4, 5, 6.3)), idle: (t) => drift(t, 0), focus: 0.36, photo: 3,
    })

    // ---------- Svalbard ----------
    // Really 800 km further north. Here it floats just off the coast, with a flat shore for its landmark.
    const ice = kit.group(root, -2.2, 0, -18.4)
    kit.area(ice, '#dfeef4', [[-1.55, 0.1], [-1.2, -0.75], [-0.2, -1.05], [0.9, -0.9], [1.45, -0.1], [1.1, 0.7], [0.1, 0.95], [-1, 0.8]], { h: 0.06 })
    kit.area(ice, '#f6fafc', [[-1.35, 0.05], [-1.05, -0.65], [-0.2, -0.92], [0.8, -0.78], [1.25, -0.1], [0.9, 0.55], [0.1, 0.78], [-0.85, 0.65]], { h: 0.1 })
    for (const [x, z, a, h] of [[-0.95, -0.3, 0.55, 0.5], [-0.45, -0.6, 0.6, 0.85], [0.25, -0.65, 0.6, 0.62], [0.85, -0.4, 0.6, 0.72]]) kit.hill(ice, x, z, a, h, { colors: ['#dfe8ee', '#8e939b', '#a4acb4', '#f8fbfd'], peak: 1.15, rough: 0.35, seed: x * 9 })
    for (const [x, z, a] of [[1.9, 0.3, 0.2], [1.75, -0.6, 0.13], [-1.9, 0.6, 0.17], [0.7, 1.35, 0.15], [-0.6, 1.4, 0.1]]) kit.disk(ice, '#eef6fa', a, 0.05, x, 0, z, a * 0.9, 7)

    // ---------- Galdhøpiggen ----------
    const top = spot(61.6365, 8.3125).setY(0.85), piggen = kit.live(root, top.x, top.y, top.z)
    const crag = kit.hill(piggen, 0, 0, 1.05, 1.15, { colors: ['#83917a', '#8f8f88', '#a9aaa8', '#f4f8fa', '#ffffff'], peak: 1.15, seed: 3, rough: 0.2 })
    const lodge = kit.group(piggen, -0.03, 0.98, -0.1)
    kit.disk(lodge, '#f8fbfd', 0.36, 0.2, 0.04, -0.17, 0.05, 0.27, 12)
    kit.house(lodge, '#8a5a3a', -0.08, 0, { w: 0.3, d: 0.24, h: 0.17, roof: '#3f3a40', y: 0.03, chimney: false, door: false })
    const steps = (k: number, i: number) => { const a = lerp(-0.35, [1.15, 0.2, 2][i], k), d = lerp(1.02, [0.42, 0.44, 0.42][i], k); return new T.Vector3(Math.cos(a) * d, 0, Math.sin(a) * d) }
    const rope = [['#e0342f', '#ffd24a'], ['#2f7fc0', '#f4f1ea'], ['#e9b23b', '#1d3a72']].map(([coat, hat]) => kit.person(piggen, 0, 0, 0, { coat, hat, size: 0.85 }))
    const lines = [0, 1].map(() => { const g = kit.live(piggen); kit.box(g, '#ff7a2e', 0.018, 0.018, 1, 0, 0, 0.5); return g })
    const banner = kit.live(piggen, 0.2, 1, 0.06); kit.flag(banner, 0, 0, 0, { h: 0.8 })
    const keeper = kit.person(piggen, -0.32, 0.98, 0.05, { coat: '#3f7a4d', hair: '#e8e4dc', size: 0.85, turn: 0.5 })
    const bottle = kit.live(keeper.g, 0.12, 0.38, 0.12); kit.disk(bottle, '#2f6b3f', 0.035, 0.13); kit.disk(bottle, '#e2b04a', 0.016, 0.08, 0, 0.12)
    const cork = kit.live(piggen); kit.ball(cork, '#d9b98a', 0.045)
    act('galdhopiggen', piggen, {
      seconds: 9.5,
      cues: [...[0.5, 1.1, 1.7, 2.3, 2.9, 3.5].map((s, i): [number, () => void] => [s, () => sound.note(50 + i * 2, { voice: 'wood', vol: 0.12, dur: 0.2 })]), [4.5, () => { sound.tune('67:.5 72:.5 76', { bpm: 240, voice: 'brass', vol: 0.08 }); sparks.burst(piggen.localToWorld(new T.Vector3(0.2, 1.05, 0.06)), { n: 14, colors: ['#ffffff'], up: 0.8, speed: 0.7 }) }],
        [6, () => { sound.glide(400, 1500, { dur: 0.12, vol: 0.14 }); sound.hiss({ from: 3000, to: 900, dur: 1, vol: 0.14 }); sparks.burst(bottle.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, 0.2, 0)), { n: 46, colors: ['#fff3c4', '#ffffff', '#ffe08a'], up: 2, speed: 0.8, gravity: 3, size: 0.045 }) }], [7, () => sound.tune('84:.5 88:.5 91', { bpm: 300, voice: 'glass' })]],
      play(t) {
        const out = 1 - ramp(t, 8.8, 9.4)
        rope.forEach((p, i) => {
          const k = part(t, 0.2 + i * 0.25, 4 + i * 0.12), at = steps(k, i), next = steps(k + 0.02, i), walk = k > 0 && t < 4 + i * 0.12
          p.g.visible = t > 0.05 && out > 0.02
          p.g.position.copy(at).setY(crag(at.x, at.z) - 0.02 + (t > 6.6 ? 0.08 * Math.abs(Math.sin((t - 6.6) * 7 + i)) * out : 0))
          p.g.rotation.y = walk ? Math.atan2(next.x - at.x, next.z - at.z) : 0.5
          p.g.scale.setScalar(0.85 * Math.max(0.01, out * ramp(t, 0, 0.25)))
          p.walk(walk ? t * 9 + i : 0)
          if (t > 6.4) p.armR.rotation.x = -2.6
        })
        lines.forEach((l, i) => {
          const a = rope[i].g.position, b = rope[i + 1].g.position
          l.visible = t > 0.3 && t < 8.8
          l.position.copy(a); l.position.y += 0.2
          l.rotation.set(Math.asin((a.y - b.y) / Math.max(0.01, a.distanceTo(b))), Math.atan2(b.x - a.x, b.z - a.z), 0, 'YXZ')
          l.scale.z = Math.max(0.01, a.distanceTo(b))
        })
        banner.visible = t > 4.2 && out > 0.02
        banner.scale.setScalar(Math.max(0.01, pop(part(t, 4.2, 4.6)) * out))
        keeper.g.visible = t > 5 && out > 0.02
        keeper.g.scale.setScalar(Math.max(0.01, 0.95 * pop(part(t, 5, 5.4)) * out))
        keeper.armL.rotation.x = keeper.armR.rotation.x = -1.5 - 0.7 * ramp(t, 5.5, 6)
        const fly = part(t, 6, 7.4)
        cork.visible = fly > 0 && fly < 1
        cork.position.set(-0.25 + fly * 1.7, 1.5 + 4 * fly * (1 - fly) * 0.9 - fly * 0.9, 0.2 + fly * 0.5)
      },
      focus: 0.2, look: [0, 1.05, 0.15],
    })

    // ---------- Sognefjorden ----------
    // A slice through the fjord. In the slice 1,000 metres are 1.45 units, so an Eiffel Tower is 0.48.
    const mouth = spot(61.4, 4.1), slice = kit.live(root, mouth.x, 0, mouth.z), DEEP = 1.9, EIFFEL = 0.4795, bed = 0.35, sea = bed + DEEP
    slice.rotation.y = 0.36
    const wall: [number, number][] = [[1.3, 0], [1.3, sea + 0.35], [1.12, sea + 0.75], [0.95, sea + 0.4], [0.72, sea], [0.62, 1.2], [0.42, 0.5], [0.15, bed], [-0.15, bed], [-0.42, 0.5], [-0.62, 1.2], [-0.72, sea], [-0.9, sea + 0.5], [-1.08, sea + 0.95], [-1.3, sea + 0.5], [-1.3, 0]]
    kit.cut(slice, '#7d7a78', wall, 0.55)
    kit.cut(slice, '#86ad62', [[0.74, sea + 0.02], [0.95, sea + 0.42], [1.05, sea + 0.62], [1.18, sea + 0.62], [1.3, sea + 0.37], [1.3, sea - 0.1], [0.72, sea - 0.1]], 0.58)
    kit.cut(slice, '#86ad62', [[-0.74, sea + 0.02], [-0.9, sea + 0.52], [-1.02, sea + 0.8], [-1.16, sea + 0.8], [-1.3, sea + 0.52], [-1.3, sea - 0.1], [-0.72, sea - 0.1]], 0.58)
    kit.cut(slice, '#ffffff', [[-1.01, sea + 0.78], [-1.08, sea + 0.98], [-1.18, sea + 0.76]], 0.6); kit.cut(slice, '#ffffff', [[1.05, sea + 0.6], [1.12, sea + 0.78], [1.2, sea + 0.58]], 0.6)
    kit.cut(slice, '#2a6f9c', [[0.72, sea], [0.62, 1.2], [0.42, 0.5], [0.15, bed], [-0.15, bed], [-0.42, 0.5], [-0.62, 1.2], [-0.72, sea]], 0.02, 0, 0, -0.22)
    kit.cut(slice, kit.glass('#6fc4e0', 0.28), [[0.72, sea], [0.62, 1.2], [0.42, 0.5], [0.15, bed], [-0.15, bed], [-0.42, 0.5], [-0.62, 1.2], [-0.72, sea]], 0.42, 0, 0, 0.02)
    kit.rod(slice, '#ffffff', [1, bed, 0.3], [1, sea, 0.3], 0.014); for (const y of [bed, sea]) kit.rod(slice, '#ffffff', [0.9, y, 0.3], [1.1, y, 0.3], 0.014)
    const depth = kit.sign(slice, '1308 m', 0.2, 0.98, 1.35, 0.32, { font: '800 80px system-ui, sans-serif' }); depth.rotation.z = Math.PI / 2
    const eiffels = [0, 1, 2, 3].map(() => {
      const g = kit.live(slice, 0, 0, 0.05), c = kit.lit('#ffb56b')
      for (const turn of [0, Math.PI / 2]) {
        const f = kit.group(g); f.rotation.y = turn
        for (const s of [-1, 1]) kit.cut(f, c, [[s * 0.15, 0], [s * 0.09, 0], [s * 0.045, 0.1], [0, 0.125], [0, EIFFEL], [s * 0.012, EIFFEL - 0.08], [s * 0.03, 0.27], [s * 0.075, 0.12]], 0.035)
      }
      kit.box(g, '#b5733a', 0.17, 0.02, 0.17, 0, 0.12, 0); kit.box(g, '#b5733a', 0.09, 0.018, 0.09, 0, 0.25, 0)
      return g
    })
    const cruiser = kit.boat(slice, 0, 0, { len: 0.62, color: '#ffffff' }); kit.disk(cruiser, '#c8372d', 0.04, 0.1, -0.12, 0.2, 0)
    const lander = kit.gull(slice, 0, 3, 0, 1.15)
    act('sognefjord', slice, {
      seconds: 10,
      cues: [[0.1, () => { sound.hiss({ from: 250, to: 800, dur: 1.4, vol: 0.18 }); sparks.burst([mouth.x, 0.1, mouth.z + 0.2], { n: 50, colors: ['#ffffff', '#a9ddec'], up: 2, speed: 1.8, spread: 0.7 }) }],
        ...[0, 1, 2, 3].flatMap((i): [number, () => void][] => [[1.9 + i * 0.95, () => { sound.hiss({ from: 1500, to: 300, dur: 0.4, vol: 0.16 }); sparks.burst(slice.localToWorld(new T.Vector3(0, sea, 0.1)), { n: 20, colors: ['#ffffff', '#bfe6f2'], up: 1.8, speed: 0.6 }) }], [2.35 + i * 0.95, () => sound.note(48 + i * 5, { voice: 'bell', vol: 0.14 })]]),
        [6.9, () => sound.tune('91:.4 88:.6', { bpm: 300, voice: 'glass' })], [8.9, () => sound.hiss({ from: 800, to: 250, dur: 1, vol: 0.14 })]],
      play(t) {
        const up = hold(t, 0.1, 1.4, 8.9, 9.9)
        slice.visible = t > 0
        busy[0] = t > 0 ? slice.position : FAR
        slice.position.y = (up - 1) * 3.4
        eiffels.forEach((e, i) => { const k = part(t, 1.55 + i * 0.95, 2.35 + i * 0.95); e.visible = k > 0; e.position.y = lerp(sea + 1.7, bed + i * EIFFEL, k); e.rotation.z = 0.5 * (1 - k) * Math.sin(k * 7) })
        cruiser.position.set(lerp(-0.4, -0.36, ramp(t, 5, 6)), sea - 0.01 + 0.015 * Math.sin(t * 3), 0.02)
        cruiser.rotation.z = 0.05 * Math.sin(t * 2.3) + 0.2 * boing(t, 4.8, 9, 2)
        const land = ramp(t, 5.6, 6.9)
        lander.visible = t > 5.5
        lander.position.set(lerp(2, 0, land), lerp(4.2, bed + 4 * EIFFEL + 0.05, land), lerp(1, 0.05, land))
        lander.rotation.y = Math.PI
        lander.flap(land < 1 ? t * 14 : t > 7.4 && t < 8 ? t * 20 : 0)
      },
      focus: 0.31, look: [0.1, 2, 0],
    })

    // ---------- the North Cape ----------
    const cape = kit.live(root, 7.75, 0, -20.05), cliff: [number, number][] = [[-0.8, 0.35], [-0.75, -0.3], [-0.2, -0.65], [0.45, -0.6], [0.8, -0.1], [0.65, 0.45], [0, 0.6]]
    cape.userData.ashore = true // from the deck it stands in front of the harbour
    kit.area(cape, '#6f6a68', cliff, { h: 0.42, y: -0.02, soft: false }); kit.area(cape, '#a3a77c', cliff.map(([x, z]): [number, number] => [x * 0.97, z * 0.97]), { h: 0.05, y: 0.39, soft: false })
    const iron = '#3d4650', globe = kit.group(cape, 0, 0.44, -0.15)
    kit.disk(globe, '#b9b2a6', 0.26, 0.09); kit.disk(globe, '#a59d90', 0.16, 0.12, 0, 0.09); kit.rod(globe, iron, [0, 0.2, 0], [0, 0.3, 0], 0.03)
    for (let i = 0; i < 5; i++) kit.ring(globe, iron, 0.3, 0.016, 0, 0.6, 0).rotation.y = (i / 5) * Math.PI
    for (const [y, a] of [[0.6, 0.3], [0.75, 0.26], [0.45, 0.26]]) kit.ring(globe, iron, a, 0.013, 0, y, 0).rotation.x = Math.PI / 2
    const guests = [['#e0342f', '#ffd24a', -0.5, 0.3], ['#2f7fc0', '#ffffff', 0.42, 0.3], ['#e9b23b', '#c8372d', 0.02, 0.42], ['#7a5aa0', '#7ccf5f', -0.44, -0.1]].map(([coat, hat, x, z]) => kit.person(cape, x as number, 0.44, z as number, { coat: coat as string, hat: hat as string, size: 0.95, turn: Math.PI + 0.4 }))
    const sun = kit.live(cape), disc = kit.live(sun); kit.ball(disc, kit.lit('#ffb43c'), 0.42); kit.halo(sun, '#ff9a3c', 2.4, 0, 0, 0, { always: true, strength: 0.75 })
    const shine = kit.live(cape, 0, 0.03, -1.15); kit.disk(shine, kit.lit('#ffd98a'), 0.5, 0.012)
    const clockface = kit.live(cape, 0.62, 1.1, -0.35); clockface.rotation.y = 0.37; kit.sign(clockface, '00:00', 0.3, 0, 0, 0, { bg: '#1f2438', ink: '#ffd76a', font: '800 92px system-ui, sans-serif' })
    act('northcape', cape, {
      seconds: 9,
      cues: [[0.4, () => sound.tune('76 72 67 64 60:2', { bpm: 110, voice: 'glass', vol: 0.08 })], [3.9, () => { sound.glide(140, 700, { dur: 0.5, vol: 0.16, type: 'triangle' }); sparks.burst(cape.localToWorld(new T.Vector3(-0.35, 0.1, -1.2)), { n: 40, colors: ['#ffd76a', '#ffffff', '#ff9a3c'], up: 2, speed: 1.4 }) }], [4.4, () => sound.tune('60:.5 64:.5 67:.5 72:.5 76:2', { bpm: 230, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const here = hold(t, 0.05, 0.5, 8.3, 8.9), s = part(t, 0.3, 7.6), fall = part(t, 0.3, 3.9), rise = part(t, 4.1, 7.6)
        // West to east along the northern horizon, and never under it.
        const side = lerp(-1.7, 1.7, s), y = t < 4 ? lerp(2.3, 0.34, fall * fall) : lerp(0.34, 2.3, 1 - (1 - rise) ** 2), squash = hop(t, 3.8, 4.25)
        sun.visible = shine.visible = here > 0.01
        sun.position.set(side * 0.93 - 0.35, y, -side * 0.36 - 1.2)
        sun.scale.setScalar(Math.max(0.01, here))
        disc.scale.set(1 + squash * 0.35, 1 - squash * 0.4, 1 + squash * 0.35)
        shine.position.x = sun.position.x; shine.position.z = Math.max(-1.45, sun.position.z)
        shine.scale.set(Math.max(0.01, here * (1.5 - y * 0.55)), 1, Math.max(0.01, here * (0.8 - y * 0.25)))
        clockface.visible = t > 3.9 && t < 6.4
        clockface.scale.setScalar(Math.max(0.01, pop(part(t, 3.9, 4.3)) * (1 - ramp(t, 6, 6.4))))
        guests.forEach((g, i) => {
          const cheer = hold(t, 4.1, 4.4, 7.6, 8), bye = hold(t, 1.2, 1.6, 3.4, 3.9), nap = i === 2 ? hold(t, 1.8, 2.5, 3.95, 4.15) : 0
          g.g.visible = here > 0.01
          g.g.scale.setScalar(0.95 * Math.max(0.01, here))
          g.g.position.y = 0.44 + nap * 0.09 + cheer * 0.22 * Math.abs(Math.sin(t * 6 + i))
          g.g.rotation.x = -nap * 1.5
          g.armR.rotation.z = nap ? 0 : bye * (2.2 + 0.4 * Math.sin(t * 9 + i)) + cheer * 2.6
          g.armL.rotation.z = -cheer * 2.6
        })
      },
      focus: 0.24, look: [0, 1.05, -0.6],
    })

    // ---------- the Arctic Circle ----------
    for (let i = 0; i < 26; i++) { const a = spot(66.56, 9.6 + i * 0.27), b = spot(66.56, 9.73 + i * 0.27); kit.rod(root, '#ffffff', [a.x, ground(a.x, a.z) + 0.05, a.z], [b.x, ground(b.x, b.z) + 0.05, b.z], 0.026) }
    const line = spot(66.56, 11.2), crossing = kit.live(root, line.x, 0, line.z), vessel = kit.live(crossing)
    vessel.rotation.y = 0.75
    kit.area(vessel, '#22242e', [[-1.25, -0.42], [0.6, -0.42], [1.3, 0], [0.6, 0.42], [-1.25, 0.42]], { h: 0.26, soft: false, y: -0.03 })
    kit.area(vessel, '#c8372d', [[-1.27, -0.43], [0.6, -0.43], [1.33, 0], [0.6, 0.43], [-1.27, 0.43]], { h: 0.06, soft: false, y: 0.2 })
    kit.area(vessel, '#c9a26f', [[-1.2, -0.38], [0.6, -0.38], [1.2, 0], [0.6, 0.38], [-1.2, 0.38]], { h: 0.02, soft: false, y: 0.26 })
    kit.box(vessel, '#ffffff', 0.72, 0.3, 0.66, 0.35, 0.27, 0); kit.box(vessel, kit.window, 0.62, 0.09, 0.68, 0.35, 0.37, 0); kit.box(vessel, '#ffffff', 0.45, 0.2, 0.5, 0.42, 0.57, 0); kit.box(vessel, kit.window, 0.46, 0.07, 0.44, 0.43, 0.64, 0)
    kit.disk(vessel, '#c8372d', 0.11, 0.28, 0.32, 0.77, 0)
    for (const z of [-0.4, 0.4]) kit.rod(vessel, '#ffffff', [-1.22, 0.42, z], [0, 0.42, z], 0.012)
    const brave = kit.person(vessel, -0.42, 0.28, 0.02, { coat: '#ffd24a', trousers: '#3b7ea1', hair: '#8a4a2c', size: 1.25, turn: -0.4 }), mate = kit.person(vessel, -0.95, 0.28, 0.12, { coat: '#e0342f', hat: '#f4f1ea', size: 1.2, turn: 0.5 })
    const cup = kit.live(brave.armR, 0.03, -0.19, 0.03); kit.disk(cup, '#ffffff', 0.04, 0.06); kit.disk(cup, '#ff9a3c', 0.034, 0.064)
    const king = kit.live(vessel, -0.5, -2, -0.72), teal = '#3f9c93', beard = '#eef5f3'
    king.rotation.y = -0.4
    kit.lathe(king, teal, [[0, -0.4], [0.32, -0.4], [0.33, 0.1], [0.3, 0.42], [0.15, 0.62], [0, 0.66]]); kit.ball(king, '#8fcabb', 0.21, 0, 0.82, 0)
    kit.ball(king, beard, 0.2, 0, 0.66, 0.11, 0.24, 0.12); kit.ball(king, beard, 0.22, 0, 0.88, -0.05, 0.19, 0.2)
    for (const s of [-1, 1]) { kit.ball(king, '#1f1a22', 0.028, s * 0.08, 0.86, 0.185); kit.ball(king, beard, 0.09, s * 0.07, 0.75, 0.19, 0.035, 0.04) }
    kit.disk(king, '#f0be3c', 0.17, 0.09, 0, 1, -0.02, 0.19, 12); for (let i = 0; i < 6; i++) kit.cone(king, '#f0be3c', 0.05, 0.13, Math.cos(i * 1.047) * 0.16, 1.08, Math.sin(i * 1.047) * 0.16 - 0.02, 5)
    kit.rod(king, teal, [-0.28, 0.45, 0], [-0.5, 0.35, 0.12], 0.075); kit.rod(king, '#f0be3c', [-0.52, -0.3, 0.13], [-0.52, 1.25, 0.13], 0.025)
    kit.rod(king, '#f0be3c', [-0.68, 1.02, 0.13], [-0.36, 1.02, 0.13], 0.022); for (const x of [-0.68, -0.36]) kit.rod(king, '#f0be3c', [x, 1.02, 0.13], [x, 1.25, 0.13], 0.022)
    const ladle = kit.live(king, 0.27, 0.5, 0.05); kit.rod(ladle, teal, [0, 0, 0], [0.08, 0.42, 0.42], 0.07); kit.ball(ladle, '#8fcabb', 0.08, 0.08, 0.44, 0.44)
    const pail = kit.live(ladle, 0.08, 0.44, 0.52); kit.disk(pail, '#c3cbd3', 0.11, 0.2, 0, -0.08, 0, 0.15, 14); kit.disk(pail, '#d9f3ff', 0.13, 0.02, 0, 0.115, 0)
    const cubes = Array.from({ length: 7 }, (_, i) => { const g = kit.live(vessel); kit.box(g, i % 2 ? '#d9f3ff' : '#aee3f5', 0.075, 0.075, 0.075); return g })
    act('arctic', crossing, {
      seconds: 9.5,
      cues: [[0.3, () => { sound.note(46, { dur: 1.3, voice: 'brass', vol: 0.16 }); sound.note(53, { dur: 1.3, voice: 'brass', vol: 0.12 }) }], [2.2, () => { sound.hiss({ from: 300, to: 1200, dur: 1, vol: 0.2 }); sparks.burst(vessel.localToWorld(new T.Vector3(-0.5, 0.1, -0.72)), { n: 46, colors: ['#ffffff', '#a9ddec'], up: 2.4, speed: 1.3, spread: 0.3 }) }], [3.1, () => sound.tune('48 55 60:2', { bpm: 200, voice: 'brass', vol: 0.13 })],
        [4.5, () => { sound.tune('91:.3 88:.3 93:.3 86:.3 90:.3', { bpm: 300, voice: 'glass' }); sparks.burst(brave.g.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, 0.75, 0)), { n: 34, colors: ['#d9f3ff', '#ffffff', '#7fd0ea'], up: 1, speed: 0.8, gravity: 5 }) }], [4.7, () => sound.glide(700, 1900, { dur: 0.7, vol: 0.1, type: 'triangle' })], [6.6, () => sound.tune('60:.5 64:.5 67:.5 72:1.5', { bpm: 260, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const come = ramp(t, 0, 2.2), go = ramp(t, 8.1, 9.4), run = lerp(-2, 0.35, come) + go * 1.4, gone = 1 - part(t, 8.9, 9.4)
        crossing.visible = t > 0
        busy[1] = t > 0 ? crossing.position : FAR
        vessel.position.set(run * 0.73, 0.02 * Math.sin(t * 2.4), -run * 0.68)
        vessel.scale.setScalar(Math.max(0.01, ramp(t, 0, 0.4) * gone))
        king.visible = t > 2.1 && t < 8.6
        king.position.y = lerp(-1.6, 0.15, pop(part(t, 2.2, 3))) - 1.9 * ramp(t, 7.7, 8.5)
        king.rotation.z = 0.05 * Math.sin(t * 3)
        const tip = hold(t, 4.05, 4.45, 5.6, 6.1)
        ladle.rotation.x = -0.5 + 0.55 * ramp(t, 3.4, 4) - 0.55 * ramp(t, 5.7, 6.2)
        pail.rotation.x = tip * 2.1
        cubes.forEach((c, i) => {
          const k = part(t, 4.35 + i * 0.07, 5.3 + i * 0.07), a = i * 2.4
          c.visible = k > 0 && k < 1
          c.position.set(-0.42 + Math.cos(a) * 0.38 * k, 1.25 - 0.95 * k * k + 0.25 * hop(k, 0.4, 1), 0.02 + Math.sin(a) * 0.3 * k)
          c.rotation.set(k * 5 + i, k * 4, 0)
        })
        const cold = hold(t, 4.5, 4.6, 5.9, 6.4), cheer = hold(t, 6.5, 6.8, 7.9, 8.2)
        brave.g.position.y = 0.28 + 0.42 * hop(t, 4.55, 5.1) + 0.1 * cheer * Math.abs(Math.sin(t * 6))
        brave.g.rotation.z = cold * 0.14 * Math.sin(t * 38)
        brave.armL.rotation.z = -(hold(t, 4.5, 4.65, 5.1, 5.4) + cheer) * 2.5; brave.armR.rotation.z = (hold(t, 4.5, 4.65, 5.1, 5.4) + cheer) * 2.5
        brave.head.rotation.x = 0.35 * hold(t, 3.5, 4, 4.5, 4.6)
        cup.visible = t > 6.3
        mate.armL.rotation.z = -hold(t, 4.8, 5.1, 7.8, 8.2) * (2.2 + 0.4 * Math.sin(t * 11)); mate.armR.rotation.z = -mate.armL.rotation.z
      },
      focus: 0.25, look: [0.1, 0.7, 0],
    })

    // ---------- the giant flag, when everything is found ----------
    const pole = flagpole(kit, root, sound, land.height(POLE.x, POLE.z), won)
    act('anthem', pole.target, pole.act)

    // ---------- the border ----------
    // East of Namsos, halfway up the country: a cleared strip with a row of cairns.
    const stones = [[65.2, 14.75], [64.75, 14.35], [64.35, 14.5]].map(([a, b]) => spot(a, b)), mark = stones[1], frontier = kit.live(root, mark.x, PLAIN, mark.z)
    kit.path(root, '#cbbd8d', stones.map((v): [number, number] => [v.x, v.z]), 0.42, { y: PLAIN + 0.008 })
    const cairn = (x: number, z: number, k: number) => { const g = kit.group(frontier, x, 0, z); g.scale.setScalar(k); for (let i = 0; i < 5; i++) kit.disk(g, ['#8d9095', '#a3a5a8', '#7f8288'][i % 3], 0.2 - i * 0.032, 0.1, 0.012 * (i % 2 ? 1 : -1), i * 0.095, 0, 0.18 - i * 0.032, 7).rotation.y = i * 1.3; kit.box(g, '#b9bcc0', 0.07, 0.2, 0.05, 0, 0.46, 0) }
    stones.forEach((v, i) => cairn(v.x - mark.x, v.z - mark.z, i === 1 ? 1 : 0.7))
    // Spruces on the Swedish side, so that the strip looks cleared.
    for (let i = 0; i < 16; i++) { const v = stones[0].clone().lerp(mark, 0.62 * dice(i, 2)); kit.spruce(root, v.x + 0.36 + 0.7 * dice(i), v.z, 0.32 + 0.12 * dice(i, 5), PLAIN - 0.01, { color: '#7d9a7c' }) }
    const nils = kit.person(frontier, 0, 0, 0, { coat: '#c8372d', hat: '#1d3a72', size: 0.9 }), stina = kit.person(frontier, 0, 0, 0, { coat: '#f4c72f', hat: '#1f62a8', size: 0.9 })
    const flask = kit.live(nils.armR, 0.02, -0.2, 0.03); kit.disk(flask, '#3f7a4d', 0.03, 0.1)
    const bun = kit.live(stina.armR, 0.02, -0.2, 0.03); kit.ball(bun, '#b9743a', 0.055, 0, 0, 0, 0.035)
    const crossers = [0, 1, 2, 3].map((i) => reindeer(kit, frontier, 0, 0, 0, { size: 0.6 + 0.12 * dice(i, 3), coat: i % 2 ? '#8a6549' : '#c9b49a' }))
    const stand = (o: T.Object3D, x: number, z: number) => o.position.set(x, ground(mark.x + x, mark.z + z) - PLAIN, z)
    act('border', frontier, {
      seconds: 11,
      cues: [[2.5, () => sound.tune('67:.5 72', { bpm: 220, voice: 'glass' })], [2.9, () => sound.tune('64:.5 69', { bpm: 220, voice: 'glass' })], ...[3.6, 4.3, 5, 5.7, 6.4, 7.1].map((s): [number, () => void] => [s, () => sound.tune('48:.5 48:.5 50:.5', { bpm: 330, voice: 'wood', vol: 0.12 })]), [8, () => sound.tune('60 64 67 72:2', { bpm: 230, voice: 'glass' })]],
      play(t) {
        const here = hold(t, 0.05, 0.5, 10.2, 10.9), come = ramp(t, 0.3, 2.4) - ramp(t, 8.8, 10.8), walk = (t > 0.3 && t < 2.4) || t > 8.8, hi = hold(t, 2.4, 2.7, 3.3, 3.6), gift = hold(t, 7.4, 7.9, 8.4, 8.8), swapped = t > 8
        for (const [p, s] of [[nils, -1], [stina, 1]] as const) {
          p.g.visible = here > 0.01
          p.g.scale.setScalar(0.9 * Math.max(0.01, here))
          stand(p.g, s * lerp(1, 0.3, come), 0.22)
          p.g.rotation.y = (t > 8.8 ? s : -s) * (Math.PI / 2 - 0.5)
          p.walk(walk ? t * 9 : 0)
          p.armL.rotation.z = -2.4 * hi
          if (gift) p.armR.rotation.x = -1.5 * gift
          p.head.rotation.y = s * 0.5 * hold(t, 3.8, 4.4, 6.8, 7.3) // they watch the traffic
        }
        // Each goes home with what the other one brought.
        ;(swapped ? stina : nils).armR.add(flask); (swapped ? nils : stina).armR.add(bun)
        crossers.forEach((d, i) => {
          const k = part(t, 2.8 + i * 0.45, 7 + i * 0.45), size = Math.min(1, k * 8, (1 - k) * 8)
          d.visible = k > 0 && k < 1
          d.scale.setScalar((0.6 + 0.12 * dice(i, 3)) * Math.max(0.01, size))
          stand(d, lerp(1.5, -1, k), -0.34 - 0.16 * (i % 2))
          d.rotation.y = Math.PI
          d.trot(t * 10 + i, 0.5)
        })
      },
      focus: 0.24, look: [0, 0.35, 0],
    })

    // ---------- the Viking short cut ----------
    // Stad: a stormy headland, and a low neck of land behind it.
    kit.area(root, '#86a56b', [[-17.3, 6.0], [-17.85, 6.05], [-18.35, 5.65], [-18.7, 5.2], [-18.9, 4.7], [-18.6, 4.5], [-18.25, 4.8], [-17.8, 5.25]], { h: 0.1, y: -0.02 })
    kit.hill(root, -18.58, 4.85, 0.4, 0.36, { colors: ['#86a56b', '#8f9a80', '#8b8d88'], seed: 6, rough: 0.35 })
    const knarr = kit.live(root)
    knarr.userData.ashore = true // she would sail right in front of us
    const wooden = '#a8703f', ride2 = kit.live(knarr)
    kit.area(ride2, '#7c4c2b', [[-0.62, 0], [-0.35, -0.15], [0.3, -0.15], [0.62, 0], [0.3, 0.15], [-0.35, 0.15]], { h: 0.12, y: -0.03, soft: false }); kit.area(ride2, wooden, [[-0.66, 0], [-0.35, -0.18], [0.3, -0.18], [0.66, 0], [0.3, 0.18], [-0.35, 0.18]], { h: 0.05, y: 0.08, soft: false })
    kit.tube(ride2, wooden, [[0.56, 0.08, 0], [0.72, 0.22, 0], [0.7, 0.42, 0], [0.8, 0.46, 0]], 0.035); kit.ball(ride2, wooden, 0.065, 0.79, 0.47, 0, 0.05, 0.05); kit.tube(ride2, wooden, [[-0.56, 0.08, 0], [-0.74, 0.24, 0], [-0.68, 0.4, 0], [-0.6, 0.36, 0]], 0.03)
    kit.rod(ride2, '#6b4a35', [0, 0.1, 0], [0, 0.95, 0], 0.022); kit.rod(ride2, '#6b4a35', [0, 0.88, -0.36], [0, 0.88, 0.36], 0.016)
    for (let i = 0; i < 6; i++) kit.box(ride2, i % 2 ? '#f6eedd' : '#c0392b', 0.025, 0.5, 0.115, 0.03, 0.36, -0.29 + i * 0.116)
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const d = kit.disk(ride2, ['#e2b04a', '#3b7ea1', '#c0392b'][i % 3], 0.075, 0.025, -0.36 + i * 0.17, 0.1, s * 0.18); d.rotation.x = (s * Math.PI) / 2 }
    const oars = kit.live(ride2); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.rod(oars, '#d3a56b', [-0.28 + i * 0.17, 0.12, s * 0.15], [-0.36 + i * 0.17, -0.02, s * 0.45], 0.012)
    const crew = ['#6d8a4f', '#8a5a9e', '#b5533c', '#3b6f8f'].map((coat, i) => kit.person(knarr, i < 2 ? 0.27 : -0.27, 0, i % 2 ? 0.14 : -0.14, { coat, trousers: '#5a4636', hair: ['#e0b04a', '#b8602c', '#6d4630', '#e8d29a'][i], size: 1.05, turn: Math.PI / 2 }))
    const seaway = new T.CatmullRomCurve3([[-19.15, 5.7], [-18.7, 5.65], [-18.2, 5.4], [-17.85, 4.85], [-18.1, 4.3], [-18.9, 4.0], [-19.5, 4.5], [-19.5, 5.35]].map(([x, z]) => new T.Vector3(x, 0, z)), true)
    const storm = kit.cloud(root, -18.95, 1.7, 4.35, 0.75, '#5d6675'), bolt = kit.live(storm); kit.cut(bolt, kit.lit('#ffe27a'), [[0.05, -0.3], [-0.2, -0.85], [-0.02, -0.8], [-0.15, -1.35], [0.25, -0.68], [0.06, -0.72], [0.25, -0.3]], 0.04); bolt.rotation.y = 0.35
    const at = (k: number) => seaway.getPointAt(((k % 1) + 1) % 1), wet = () => sparks.burst(knarr.position, { n: 32, colors: ['#ffffff', '#a9ddec'], up: 1.7, speed: 1.2 })
    const bend = (k: number) => { const d = seaway.getTangentAt(((k % 1) + 1) % 1); knarr.rotation.y = Math.atan2(-d.z, d.x) }
    secret('longship', knarr, {
      seconds: 10,
      cues: [[0.4, () => { sound.note(30, { voice: 'wood', vol: 0.35, dur: 1.2 }); sound.hiss({ from: 300, to: 90, dur: 1.4, vol: 0.25 }) }], [1.5, () => sound.tune('55:.5 55:.5 60', { bpm: 240, voice: 'brass', vol: 0.1 })], ...[2.2, 2.7, 3.2, 3.7, 4.2, 4.7].map((s, i): [number, () => void] => [s, () => sound.note(i % 2 ? 41 : 36, { voice: 'wood', vol: 0.25, dur: 0.25 })]), [5.5, () => { wet(); sound.hiss({ from: 1600, to: 300, dur: 0.6, vol: 0.2 }) }], [6, () => sound.tune('60 67 65 64 60:2', { bpm: 170, voice: 'brass', vol: 0.08 })]],
      play(t) {
        const lift = hold(t, 1.5, 1.9, 5.1, 5.5), k = 0.05 * ramp(t, 1.1, 1.6) + 0.26 * part(t, 1.9, 5.1) + 0.05 * part(t, 5.1, 5.7) + 0.64 * ramp(t, 5.7, 9.8)
        knarr.position.copy(at(k)); bend(k)
        ride2.position.y = lift * 0.5 + 0.03 * Math.abs(Math.sin(t * 8)) * lift
        ride2.rotation.set(0.25 * hold(t, 0.2, 0.5, 1.1, 1.5) * Math.sin(t * 7), 0, 0)
        oars.visible = lift < 0.05; oars.rotation.x = 0.12 * Math.sin(t * 6)
        crew.forEach((c, i) => { c.g.visible = lift > 0.3; c.g.position.y = 0.09; c.armL.rotation.x = c.armR.rotation.x = 0; c.walk(t * 9 + i, 0.6); c.armL.rotation.set(0, 0, -2.9); c.armR.rotation.set(0, 0, 2.9) })
        const grim = hold(t, 0.05, 0.4, 5.4, 6.2)
        storm.visible = grim > 0.01; storm.scale.setScalar(0.75 * Math.max(0.01, grim)); bolt.visible = (t > 0.4 && t < 0.65) || (t > 0.8 && t < 0.95) || (t > 3 && t < 3.2)
      },
      idle(t) { ride2.position.y = 0.025 * Math.sin(t * 1.7); ride2.rotation.x = 0.05 * Math.sin(t * 1.3) },
      focus: 0.28, look: ride2, photo: 3.6,
    })

    // ---------- the cabin ----------
    // On the Hardangervidda plateau, just south of the Bergen Line.
    const plot = spot(60.12, 7.6), hytte = kit.live(root, plot.x, plot.y + 0.1, plot.z), W = 0.92, D = 0.78
    hytte.rotation.y = -0.4
    hytte.scale.setScalar(0.75); kit.ball(hytte, '#f7fafc', 1.02, 0.08, -0.06, 0.05, 0.14, 0.88)
    const cosy = kit.group(hytte, -0.08, 0.05, -0.12)
    kit.house(cosy, '#6e4a34', 0, 0, { w: W, d: D, h: 0.42, roof: '#6f8f45', trim: '#c8372d', pitch: 0.4 })
    const loo = kit.group(hytte, -0.82, 0.02, 0.25); loo.rotation.y = 0.35; kit.box(loo, '#a5402f', 0.22, 0.42, 0.22); const lid = kit.box(loo, '#f2f7fa', 0.3, 0.04, 0.3, 0, 0.42, 0); lid.rotation.x = 0.15
    for (const s of [-1, 1]) kit.ball(loo, '#ffffff', 0.026, s * 0.018, 0.31, 0.11, 0.026, 0.01); kit.cone(loo, '#ffffff', 0.04, 0.05, 0, 0.255, 0.112, 4).rotation.z = Math.PI
    kit.spruce(hytte, 0.85, -0.45, 0.5, 0, { snow: true }); kit.spruce(hytte, -0.75, -0.5, 0.6, 0, { snow: true })
    const family = [['#e0342f', 1], ['#2f7fc0', 0.95], ['#ffd24a', 0.75], ['#5b9a63', 0.68]].map(([coat, size], i) => kit.person(hytte, 0, 0, 0, { coat: coat as string, size: size as number, hair: ['#6d4630', '#e0b04a', '#e0b04a', '#8a4a2c'][i] }))
    family.forEach((f) => kit.ball(f.armR, '#ff8a1f', 0.045, 0.035, -0.19, 0.03))
    const sol = kit.live(hytte); kit.ball(sol, kit.lit('#ffd447'), 0.2); kit.halo(sol, '#ffc63c', 1.1, 0, 0, 0, { always: true, strength: 0.6 })
    const chimney = () => cosy.localToWorld(new T.Vector3(W * 0.22, 0.95, -D * 0.2))
    const smoke = (n: number) => hytte.visible && sparks.burst(chimney(), { n, colors: ['#ffffff', '#dfe5ea'], up: 0.7, speed: 0.12, gravity: -0.25, size: 0.07, life: 1.7 })
    let puffs = 0
    /** Along the sunny walls: `s` runs down the east wall, round the corner and along the south wall. */
    const bench = (s: number) => { const e = D * 0.94, x0 = W / 2 + 0.07 - 0.08, z0 = D / 2 + 0.07 - 0.12, turn = ramp(s, e - 0.09, e + 0.09); return { x: s < e ? x0 : x0 - (s - e), z: s < e ? z0 - (e - s) : z0, turn: lerp(Math.PI / 2, 0, turn) } }
    hytte.userData.ashore = true // it is half as big as the mountain, and right in front of the train
    secret('cabin', hytte, {
      seconds: 10,
      cues: [[0.2, () => sound.tune('60 64 67:2', { bpm: 200, voice: 'glass' })], ...[2.2, 3.4, 4.6, 5.8].map((s): [number, () => void] => [s, () => sound.tune('48:.4 50:.4 48:.4 50:.4', { bpm: 330, voice: 'wood', vol: 0.18 })]), [7.4, () => sound.glide(700, 160, { dur: 0.7, vol: 0.09, type: 'triangle' })], [8.6, () => { smoke(16); sound.note(40, { voice: 'wood', vol: 0.3 }) }]],
      play(t) {
        // The sun creeps along, and every little while the whole row shuffles after it.
        const hops = [2.2, 3.4, 4.6, 5.8].reduce((k, s) => k + ramp(t, s, s + 0.6), 0) / 4, a = lerp(-0.25, 1.9, part(t, 0.2, 7)), dusk = ramp(t, 6.9, 7.7)
        sol.visible = t > 0.02 && dusk < 0.99
        sol.position.set(Math.cos(a) * 1.05, 2.05 - dusk * 0.9, Math.sin(a) * 0.95)
        sol.scale.setScalar(Math.max(0.01, pop(part(t, 0, 0.4)) * (1 - dusk)))
        family.forEach((f, i) => {
          const b = bench(0.62 - i * 0.185 + hops * 0.72), arrive = ramp(t, 0.2 + i * 0.12, 0.9 + i * 0.12), home = ramp(t, 7.5 + i * 0.16, 8.2 + i * 0.16), sit = arrive * (1 - ramp(t, 7.3, 7.6)), shuffle = [2.2, 3.4, 4.6, 5.8].reduce((k, s) => k + hop(t, s, s + 0.3) + hop(t, s + 0.3, s + 0.6), 0)
          f.g.visible = arrive > 0 && home < 1
          f.g.position.set(lerp(lerp(b.x + 0.5, b.x, arrive), -0.3, home), 0.07 - sit * 0.07 + shuffle * 0.07 + 0.12 * Math.abs(Math.sin(home * 9)), lerp(b.z, D / 2 - 0.12, home))
          f.g.rotation.y = home > 0 ? -2.2 : b.turn
          f.legL.rotation.x = f.legR.rotation.x = -1.35 * sit
          f.head.rotation.x = -0.45 * sit
          f.armR.rotation.x = -1.4 * sit - 0.6 * sit * Math.max(0, Math.sin(t * 2.5 + i))
        })
      },
      idle(_, dt) { if ((puffs += dt) > 1.3) { puffs = 0; smoke(1) } },
      focus: 0.23, look: [0, 0.95, 0.1], photo: 3.1,
    })

    // ---------- the coast on a ball of string ----------
    const skerry = kit.live(root, -13, 0, -3.7), red = '#d8382f'
    kit.area(skerry, '#8d9088', [[-0.45, -0.2], [0, -0.42], [0.42, -0.15], [0.35, 0.3], [-0.2, 0.38]], { h: 0.09, y: -0.02 })
    const ball = kit.live(skerry, 0, 0.36, 0); kit.ball(ball, red, 0.31)
    for (let i = 0; i < 9; i++) { const g = kit.ring(ball, i % 3 ? '#ee5a4c' : '#a82822', 0.303, 0.018); g.rotation.set(i * 0.5, i * 0.9, 0) }
    for (const s of [-1, 1]) { kit.rod(skerry, '#e8c98f', [s * -0.12, 0.3, 0], [s * 0.3, 0.95, -0.1], 0.018); kit.ball(skerry, '#3b7ea1', 0.04, s * 0.3, 0.95, -0.1) }
    const world = kit.live(skerry, 1.35, 0.8, 0.1), spin = kit.live(world), G = 0.78
    kit.ball(spin, '#3f8fc4', G)
    for (const [a, b, w, h, d] of [[0.2, 0.55, 0.36, 0.2, 0.28], [0.5, -0.15, 0.24, 0.34, 0.24], [2.1, 0.45, 0.42, 0.24, 0.3], [2.7, -0.35, 0.22, 0.17, 0.2], [4.2, 0.5, 0.34, 0.26, 0.3], [4.6, -0.3, 0.22, 0.34, 0.2]]) { const r2 = G * 0.86; kit.ball(spin, '#7fb35f', w * 0.8, Math.cos(a) * Math.cos(b) * r2, Math.sin(b) * r2, Math.sin(a) * Math.cos(b) * r2, h * 0.8, d * 0.8) }
    kit.ball(spin, '#f4f8fa', 0.32, 0, 0.6, 0, 0.19); kit.ball(spin, '#f4f8fa', 0.32, 0, -0.6, 0, 0.19)
    const TURNS = 2.5, PARTS = 20, loop = (k: number): [number, number, number] => { const a = k * TURNS * TAU, y = lerp(-0.2, 0.2, k), q = Math.sqrt((G + 0.03) ** 2 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q] }
    const wound = Array.from({ length: PARTS }, (_, i) => { const g = kit.live(spin); kit.tube(g, red, [0, 0.25, 0.5, 0.75, 1.02].map((s) => loop((i + s) / PARTS)), 0.034); return g })
    const thread = kit.live(skerry); kit.box(thread, red, 0.035, 0.035, 1, 0, 0, 0.5)
    const counts = ['1 ×', '2 ×', '2½ ×'].map((s) => { const g = kit.live(skerry, 1.35, 1.95, 0.2); g.rotation.y = 0.37; kit.sign(g, s, 0.36, 0, 0, 0, { font: '800 92px system-ui, sans-serif' }); return g })
    const beanie = kit.live(world); kit.lathe(beanie, '#f4f1ea', [[0.6, 0.42], [0.65, 0.42], [0.65, 0.6], [0.58, 0.62]]); kit.lathe(beanie, red, [[0.61, 0.58], [0.5, 0.82], [0.28, 0.98], [0, 1.04]]); kit.ball(beanie, '#f4f1ea', 0.15, 0, 1.12, 0)
    const wind = (t: number) => part(t, 1.6, 6.4), when = (k: number) => 1.6 + 4.8 * k
    secret('string', skerry, {
      seconds: 10,
      cues: [[0.3, () => { sound.hiss({ from: 300, to: 1100, dur: 0.9, vol: 0.18 }); sparks.burst(skerry.localToWorld(new T.Vector3(1.35, 0.05, 0.1)), { n: 46, colors: ['#ffffff', '#a9ddec'], up: 2.2, speed: 1.4, spread: 0.4 }) }], [1.6, () => sound.glide(200, 620, { dur: 4.7, vol: 0.05, type: 'triangle' })],
        [when(0.4), () => sound.note(72, { voice: 'bell' })], [when(0.8), () => sound.note(76, { voice: 'bell' })], [when(1), () => sound.tune('79:.5 84', { bpm: 220 })], [7.4, () => sound.tune('55 60:.5 64:.5 67:2', { bpm: 220, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const up = pop(part(t, 0.3, 1.2)) * (1 - ramp(t, 9.1, 9.8)), k = wind(t), n = t < when(0.4) ? -1 : t < when(0.8) ? 0 : t < when(1) ? 1 : 2, left = Math.max(0.05, 1 - 0.95 * k), back = part(t, 9.4, 9.9)
        world.visible = t > 0.3
        world.position.y = lerp(-1.4, 0.8, up)
        spin.rotation.y = k * TURNS * TAU - Math.PI / 2
        wound.forEach((w, i) => (w.visible = k * PARTS >= i + 0.6))
        ball.scale.setScalar(Math.max(left, pop(back) * (back > 0 ? 1 : 0)))
        ball.position.y = 0.05 + 0.31 * ball.scale.x
        ball.rotation.x = k * 40
        const a = new T.Vector3(0, ball.position.y, 0.1), b = new T.Vector3(1.35, world.position.y + lerp(-0.2, 0.2, k), 0.1 + G + 0.03), d = b.clone().sub(a), len = d.length()
        thread.visible = t > 1.5 && k < 1
        thread.position.copy(a); thread.scale.z = len; thread.rotation.set(-Math.asin(d.y / len), Math.atan2(d.x, d.z), 0, 'YXZ')
        counts.forEach((c, i) => { c.visible = i === n && t < 7.3; c.scale.setScalar(pop(part(t, when([0.4, 0.8, 1][i]), when([0.4, 0.8, 1][i]) + 0.3))) })
        const drop = part(t, 6.9, 7.4)
        beanie.visible = drop > 0
        beanie.position.y = 1.6 * (1 - drop * drop)
        beanie.rotation.z = 0.1 * boing(t, 7.4, 12, 2.5)
        world.rotation.z = 0.12 * boing(t, 7.4, 10, 2.5)
      },
      idle(t) { ball.rotation.x = 0.12 * Math.sin(t * 1.5) },
      focus: 0.27, look: [0.8, 1, 0], photo: 7.9,
    })
  },
})

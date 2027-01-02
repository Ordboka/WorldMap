// Norway and Sweden are in full colour. The rest of Europe is flat and pale, as Finland is on the map of Norway.
import * as T from 'three'
import { defineScene } from '@/core/types'
import { PARENT } from '@/engine/beyond'
import { within } from '@/engine/border'
import { clipper } from '@/engine/clip'
import { TAU, dice } from '@/engine/ease'
import { azimuthal } from '@/engine/geo'
import type { P2 } from '@/engine/kit'
import { groundName } from '@/engine/names'
import { readTerrain, type TerrainData } from '@/engine/terrain'
import norway from '../norway/terrain.json'
import sweden from '../sweden/terrain.json'
import data from './countries.json'
import place from './location'

const R = 25, UNIT = R / 2640, PLAIN = 0.035
const SHADES = ['#a9b68f', '#b2b595', '#9dae8c', '#b0ba9c', '#a5ae8b']
const RANGES: [high: number, line: [lat: number, lon: number][]][] = [[0.44, [[44.6, 6.8], [46, 7.5], [46.6, 9.5], [47, 12], [47.3, 14]]], [0.42, [[43, -1], [42.6, 0.6], [42.5, 2]]], [0.36, [[49.2, 19.8], [48.4, 24], [47.3, 25.4]]], [0.55, [[43.5, 40.8], [43, 43.4]]], [0.34, [[44.6, 16], [43, 18.6], [41.8, 20.4]]]]
const WOODS: [lat: number, lon: number, wide: number, n: number][] = [[59.7, 14, 0.9, 12], [64.5, 18.5, 1.4, 24], [65.6, 27, 1.7, 26], [62, 35, 2.2, 36], [59.5, 46, 2.6, 40], [48.4, 8.6, 0.7, 10], [50.7, 14.6, 0.9, 14], [53.7, 23.6, 0.9, 14], [54.8, 33, 1.7, 24]]

const names = data.names as [code: string, text: string, x: number, z: number, h: number, turn: number, sea?: number][]
/** The name that is written here. Nothing may stand on it. */
const written = (x: number, z: number, room: number) => names.find(([, text, nx, nz, h, turn]) => {
  const a = (turn * Math.PI) / 180, dx = x - nx * UNIT, dz = z - nz * UNIT, lines = text.split('\n'), wide = Math.max(...lines.map((l) => l.length)) * 0.27 + 0.1
  return Math.abs(dx * Math.cos(a) - dz * Math.sin(a)) < wide * h * UNIT + room && Math.abs(dx * Math.sin(a) + dz * Math.cos(a)) < 0.45 * lines.length * h * UNIT + room
})

export default defineScene(place, {
  view: { yaw: 0, pitch: 50, distance: 68, target: [0, 0, 1.4], portrait: { yaw: 0, pitch: 52, distance: 58, target: [0, 0, -1] } },
  build({ kit, root, every, locate, country, beyond }) {
    kit.island(root, { r: R, top: kit.water('#2d7ea8', '#79c7d6'), soil: '#2c6d92', rock: '#69707c' })
    const km = azimuthal(data.lat, data.lon), at = (lat: number, lon: number): P2 => { const [x, z] = km(lat, lon); return [x * UNIT, z * UNIT] }

    // The countries, cut off a hair outside the rim, so that you see the land in the cut.
    const clip = clipper(Array.from({ length: 72 }, (_, i): P2 => [Math.cos((i / 72) * TAU) * R * 1.004, Math.sin((i / 72) * TAU) * R * 1.004]))
    const lands: { ring: P2[]; box: number[]; ours: boolean; code?: string }[] = []
    for (const { shade, ours, code, rings } of data.countries) for (const flat of rings) {
      const ring = clip(Array.from({ length: flat.length / 2 }, (_, i): P2 => [flat[i * 2] * UNIT, flat[i * 2 + 1] * UNIT]))
      if (ring.length < 3) continue
      const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1])
      lands.push({ ring, ours, code, box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)] })
      kit.area(root, SHADES[shade], ring, { soft: false, y: -0.1, h: 0.1 + PLAIN - shade * 0.0015 })
      if (ring.some(([x, z]) => Math.hypot(x, z) > R * 0.99)) kit.area(root, '#8a7560', ring, { soft: false, y: -0.75, h: 0.65 })
    }
    const land = (x: number, z: number) => lands.find(({ ring, box: [l, r, t, b] }) => x >= l && x <= r && z >= t && z <= b && within(ring, x, z))

    // A country with a page is the same ground as on its own map, turned and laid where it belongs on this one. Two real places far apart say how it lies.
    const open = ([['norway', norway, [58.5, 7.5], [70, 25]], ['sweden', sweden, [55.6, 13.2], [68, 21]]] as [path: string, terrain: { unit: number }, south: [number, number], north: [number, number]][]).map(([path, terrain, south, north]) => {
      const own = readTerrain(terrain as unknown as TerrainData, { rise: 0.5, size: UNIT / terrain.unit }), spot = (lat: number, lon: number) => { const v = own.locate(lat, lon); return new T.Vector2(v.x, v.z) }
      const a = new T.Vector2(...at(...south)), b = new T.Vector2(...at(...north)), c = spot(...south), turn = b.clone().sub(a).angle() - spot(...north).sub(c).angle()
      const shift = a.clone().sub(c.clone().rotateAround(new T.Vector2(), turn)), g = kit.live(root, shift.x, 0, shift.y)
      g.rotation.y = -turn
      g.userData.door = path
      own.build(kit, g, (m, z, wobble) => {
        const snow = (path === 'sweden' ? 1420 : 1180) + z * 57 + wobble * 260 // lower and lower towards the north
        if (m > snow) return '#f4f8fa'
        if (m > snow - 380) return wobble > 0.5 ? '#a7a795' : '#98a08a'
        return path === 'sweden' ? (m > 420 ? '#7d9f5f' : wobble > 0.5 ? '#86ad57' : '#7da552') : m > 420 ? '#86a56b' : wobble > 0.5 ? '#7fb35f' : '#76aa59'
      })
      return { height: (x: number, z: number) => { const v = new T.Vector2(x, z).sub(shift).rotateAround(new T.Vector2(), -turn); return own.height(v.x, v.y) } }
    })
    // The coarse ground of two open countries does not quite meet: a strip under the border closes the gap.
    for (const seam of data.seams) kit.path(root, '#7ea75a', Array.from({ length: seam.length / 2 }, (_, i): P2 => [seam[i * 2] * UNIT, seam[i * 2 + 1] * UNIT]), 0.3, { y: PLAIN + 0.004 })
    const height = (x: number, z: number) => Math.max(...open.map((o) => o.height(x, z)), land(x, z) ? PLAIN : -0.1)
    locate((lat, lon) => { const [x, z] = at(lat, lon); return new T.Vector3(x, Math.max(0, height(x, z)), z) })
    // The smallest names lie outside their country, so a name goes before the land under it.
    country((x, z) => (written(x, z, 0) ?? [land(x, z)?.code])[0])
    // Africa and Asia lead back to the globe.
    beyond({ height, own: (x, z) => land(x, z)?.ours !== false, whose: () => PARENT, taken: (x, z) => !!written(x, z, 0.5) })

    for (const [lat, lon, wide, n] of WOODS) { const [x, z] = at(lat, lon); kit.forest(root, x, z, wide, n, { size: 0.34, seed: lat, height: () => PLAIN, skip: (px, pz) => !land(px, pz) || height(px, pz) > PLAIN || !!written(px, pz, 0.12), kind: (p, px, pz, h, y) => kit.spruce(p, px, pz, h, y, { color: dice(px, pz) > 0.5 ? '#7d9a7c' : '#8aa585' }) }) }
    for (const [high, line] of RANGES) for (let i = 1, n = 0; i < line.length; i++) {
      const [x, z] = at(...line[i - 1]), [u, v] = at(...line[i]), m = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 0.55))
      for (let k = i > 1 ? 1 : 0; k <= m; k++, n++) {
        const full = high * (0.65 + 0.6 * dice(n, high)), px = x + ((u - x) * k) / m + 0.3 * (dice(n, 1) - 0.5), pz = z + ((v - z) * k) / m + 0.3 * (dice(n, 2) - 0.5)
        // Not on a name or in front of one. A lower one may still fit.
        const h = [1, 0.75, 0.5].map((k) => k * full).find((h) => !written(px, pz, h * 0.45) && !written(px, pz - h * 0.8, h * 0.3))
        if (!h) continue
        const g = kit.group(root, px, PLAIN - 0.02, pz)
        g.rotation.y = dice(n, 3) * TAU
        kit.cone(g, '#98a18a', h * 0.7, h, 0, 0, 0, 6)
        kit.cone(g, '#dadccf', h * 0.3, h * 0.42, 0, h * 0.6, 0, 6)
      }
    }
    // Every country has the name it has at home. The smallest are there for those who zoom in, and six countries are so small that they are dots.
    for (const [x, z] of data.dots) { kit.disk(root, '#7f8a69', 0.085, 0.02, x * UNIT, PLAIN - 0.005, z * UNIT, 0.085, 20); kit.disk(root, '#cdd3b8', 0.066, 0.02, x * UNIT, PLAIN, z * UNIT, 0.066, 20) }
    for (const [, text, x, z, h, turn, sea] of names) groundName(kit, root, text, h * UNIT, [x * UNIT, PLAIN + 0.022, z * UNIT], turn, sea ? '#dcefee' : undefined)

    // Two ships to and fro: across the North Sea, and from Marseille towards Sardinia.
    const ships = [[[57.6, 5.6], [54.6, 5.4]], [[42.6, 5.6], [40, 5.2]]].map((ends, i) => ({ boat: kit.boat(kit.live(root), 0, 0, { len: 0.62, color: '#f4f8fa' }), ends: ends.map(([p, q]) => at(p, q)), i }))
    every((t) => ships.forEach(({ boat, ends: [p, q], i }) => {
      const w = t * 0.1 + i * 2, k = 0.5 - 0.5 * Math.cos(w)
      boat.position.set(p[0] + (q[0] - p[0]) * k, 0, p[1] + (q[1] - p[1]) * k)
      boat.rotation.y = Math.atan2(p[1] - q[1], q[0] - p[0]) + (Math.sin(w) < 0 ? Math.PI : 0)
    }))
  },
})

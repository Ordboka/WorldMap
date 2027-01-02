// Who drives where, and when. It is all worked out before the first house stands, so that nobody builds, plants or waits in anybody's way.
import * as T from 'three'
import type { P2 } from '@/engine/kit'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { R, TRAMLINE, TRAM_SIDE, route, ways } from './land'

/** One round of everyday life in seconds, and how fast anything with a steering wheel goes. All at the same speed: then nobody has to overtake. */
export const ROUND = 96, SPEED = 0.6
/** The lane of whoever drives, from the middle of the street, and where along its line the tram stops. */
export const LANE = 0.074, STOP = 0.62
/** A bus says its line and where that ends, as SL's timetable has it on these streets. */
export const DRIVES: [string[], string][] = [
  [['-svea', '-kungsg', '-vasag', 'centralbron'], 'red 53 Henriksdalsberget'], [['-centralbron', '-skepps', '-svea'], 'blue 2 Ynglingagatan'], [['-centralbron', 'vasag'], 'red 53 Karolinska inst'], [['hant'], 'blue 3 Karolinska sjh'], [['-hant'], 'blue 3 Södersjukhuset'], [['vaster', '-ring'], 'blue 4 Gullmarsplan'], [['folk'], 'red 55 Henriksdalsberget'], [['-folk', '-stads'], 'red 55 Tanto'], [['-birger', 'kungsg'], 'red 69 Stockholm C'], [['hornsg', 'stads'], 'red 74 Sickla udde'], [['valha'], 'blue 4 Radiohuset'],
  [['-centralbron', '-skepps'], 'party'], [['-valha', 'svea'], 'party'], [['ring', 'folk'], 'party'],
  [['centralbron'], '#e0503c'], [['-centralbron'], '#f1ede2'], [['-centralbron', 'vasag'], '#3f7fc0'], [['centralbron', 'nynas'], '#e9b63e'], [['-nynas', '-centralbron'], '#5a9a6c'], [['skepps'], '#8a2f3a'], [['-skepps'], '#c9ccd0'], [['svea'], '#2f4a66'], [['-svea'], '#e88a4a'], [['valha'], '#4f8a8a'], [['-valha'], '#f1ede2'], [['birger'], '#3f78b5'], [['hant'], '#d9a83e'], [['mal'], '#e0503c'], [['-mal'], '#8b93a8'], [['vaster'], '#f1ede2'], [['-vaster'], '#2f5490'], [['ring'], '#5a9a6c'], [['hornsg'], '#c8402f'], [['-arsta', '-centralbron'], '#e9e4d8'], [['arsta'], '#7a4a8a'], [['-kungsg'], '#3a3f49']]
/** Half as long as it is, for each kind. */
const HALF: Record<string, number> = { red: 0.23, blue: 0.28, party: 0.24 }, WIDE: Record<string, number> = { red: 0.055, blue: 0.055, party: 0.1 }
/** The walks: through the king's garden, and round Skeppsholmen. */
export const WALKS = ([[[-2.16, -6.95], [-2.16, -5.7], [-1.84, -5.7], [-1.84, -6.95]], [[4.7, -0.6], [6.2, -0.7], [6.9, -0.2], [7.0, 0.7], [6.1, 1.7], [4.7, 1.6], [4.3, 0.4]]] as P2[][]).map((p) => new T.CatmullRomCurve3(p.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'))

const CELL = 0.1, used = new Map<number, number>(), key = (i: number, j: number) => (i + 500) * 1000 + j + 500
/** Marks the ground that something with this half width needs. */
const mark = (x: number, z: number, half: number) => { const n = Math.ceil(half / CELL), i = Math.round(x / CELL), j = Math.round(z / CELL); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) if (Math.hypot((i + a) * CELL - x, (j + b) * CELL - z) < half + CELL * 0.5) used.set(key(i + a, j + b), 1) }
/** Does anything come past within `r` of this spot? */
export const driven = (x: number, z: number, r = 0) => { const n = Math.ceil(r / CELL), i = Math.round(x / CELL), j = Math.round(z / CELL); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) if (Math.hypot(a, b) * CELL <= r + 0.001 && used.has(key(i + a, j + b))) return true; return false }

/** The road to Kungsholmen goes under the railway. Cars are first seen on the far side. */
const path = (names: string[]) => { const dots = route(...names).filter((p) => Math.hypot(p.x, p.z) < R - 0.8); return names[0].endsWith('hant') ? dots.filter((p) => p.x < -9.75) : dots }
const o = new T.Object3D(), run = (way: ReturnType<typeof journey>, lane: number, half: number) => { for (let d = 0; d <= way.long; d += 0.08) { way.put(o, d, lane, 0, 0.1); mark(o.position.x, o.position.z, half) } }
const TICKS = ROUND * 4, DOTS = 5
type Track = Float32Array // [x, z] of five dots along the vehicle for each tick; 99 is nowhere
const track = (place: (t: number) => boolean, half: number): Track => { const f = new Float32Array(TICKS * DOTS * 2).fill(99); for (let k = 0; k < TICKS; k++) if (place(k / 4)) { const c = Math.cos(o.rotation.y), s = Math.sin(o.rotation.y); for (let i = 0; i < DOTS; i++) { const u = (i / 2 - 1) * Math.max(0.02, half - 0.05); f[(k * DOTS + i) * 2] = o.position.x + c * u; f[(k * DOTS + i) * 2 + 1] = o.position.z - s * u } } return f }
/** The corner by the lock is so tight that two buses do not get round it at the same time. */
const meet = (a: Track, b: Track, late: number, apart: number) => { for (let k = 0; k < TICKS; k++) { const q = ((k + late) % TICKS) * DOTS * 2; if (a[q] > 90) continue; for (let i = 0; i < DOTS; i++) for (let j = 0; j < DOTS; j++) { const x = a[q + i * 2] - b[(k * DOTS + j) * 2], z = a[q + i * 2 + 1] - b[(k * DOTS + j) * 2 + 1]; const need = Math.hypot(b[(k * DOTS + j) * 2] + 3.75, b[(k * DOTS + j) * 2 + 1] - 5.0) < 1.35 ? apart + 0.12 : apart; if (x * x + z * z < need * need) return true } } return false }

const line = journey(TRAMLINE); run(line, 0, 0.075); run(line, -2 * TRAM_SIDE, 0.075); for (const d of [STOP, line.long - STOP]) for (let k = -5; k <= 5; k++) { line.put(o, d + k * 0.1, 0.16, 0, 0.1); mark(o.position.x, o.position.z, 0.06) }
for (const n of ['north', 'south']) run(journey(ways.way(n).dots), 0, 0.12)
for (const c of WALKS) for (const p of c.getSpacedPoints(80)) mark(p.x, p.z, 0.12)
const planned: { f: Track; wide: number }[] = []
/** Everybody who drives, with the second at which they set out. Whoever cannot find a gap stays at home today. */
export const cars = DRIVES.flatMap(([names, what], n) => {
  const way = journey(path(names)), half = HALF[what.split(' ')[0]] ?? 0.12, wide = WIDE[what.split(' ')[0]] ?? 0.04, own = track((t) => { const s = t * SPEED; if (s > way.long) return false; way.put(o, s, LANE, 0, half * 0.5); return true }, half)
  for (let i = 0; i < 96; i++) { const from = (n * 37 + i * 5) % ROUND; if (planned.some((b) => meet(own, b.f, from * 4, Math.max(0.112, wide + b.wide + 0.03)))) continue; planned.push({ f: own.map((_, k) => own[(k + from * 4 * DOTS * 2) % own.length]), wide }); run(way, LANE, 0.075); return [{ way, what, from, half }] }
  return []
})

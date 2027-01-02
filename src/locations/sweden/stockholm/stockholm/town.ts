// The city around the finds: rows of plaster and copper, parks, bridges, and everybody who is out because the evening is so long.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { first, known } from '@/engine/answers'
import { TAU, dice, hold, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { onRails } from '@/engine/lane'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { leafy } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import { juno } from '../../canal'
import { mariefred, steaming } from '../../mariefred'
import { doll, flag, home } from '../../shared'
import { bus, turns } from '../../vehicles'
import { steamer, yacht } from '../models'
import { BALL, G, LIFT, PALACE, PLATTAN, R, SKANSEN, VASA, TRAMLINE, TRAM_SIDE, kept, street, track, ways, wet, type Ground } from './land'
import { LANE, ROUND, SPEED, STOP, WALKS, cars, driven } from './lanes'
import { COPPER, WHITE, balloon, belfry, central, chapman, domed, dramaten, farm, ferry, german, globe, grand, hogalid, kaknas, kastell, klara, library, lift, lilac, liner, museum, nobles, nordic, old, opera, palace, parliament, riddarholm, seglora, sofia, stadium, stone, storkyrkan, tramcar, triangles, trumpet, vasaMuseum, windmill } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every' | 'waters'>
/** Parks and woods: [x, z, half the width, half the depth]. The rest of the inner city is paved. */
const PARKS: [number, number, number, number][] = [[-2.0, -6.6, 0.42, 1.1], [-0.6, -12.6, 0.75, 0.8], [-9.6, -12.9, 0.5, 0.6], [-14.3, -4.9, 0.9, 0.8], [-13.3, -11.8, 0.9, 0.55], [-18.6, -0.4, 1.3, 1.1], [-12.6, 10.6, 1.5, 0.8], [6.3, 11.9, 1.7, 1.45], [5.6, 0.3, 2.6, 2.8], [8.1, 3.6, 0.8, 1], [-18, 3.3, 2.7, 1.6], [2.2, 9.6, 0.9, 0.7], [3.2, -11.6, 0.5, 0.5], [-7.2, 6.3, 6.5, 0.75], [-12.6, 5.2, 3.2, 1.0]]
export const green = (x: number, z: number) => (x > 7.4 && z > -5.4 && z < 5.6) || (x > 8.6 && z < -7.2 && z > -17) || Math.hypot(x, z) > 17.6 + 1.3 * Math.sin(Math.atan2(z, x) * 7) || PARKS.some(([a, b, w, d]) => ((x - a) / w) ** 2 + ((z - b) / d) ** 2 < 1.1)

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    // The new bridge over the lock came from China in one piece, and it is gold.
    const gold = w.name === 'skepps' && p.z > 5, turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { if (ways.near((p.x + n.x) / 2 - p.dz * s * (w.half + 0.065), (p.z + n.z) / 2 + p.dx * s * (w.half + 0.065), (o) => o !== w).d < 0.17) continue; const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.065), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.065)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, gold ? '#e2b13c' : '#bdb3a2', 0.106, 0.1, 0.08, 0, -0.085, -s * 0.025); kit.box(g, gold ? '#e2b13c' : '#4a5a66', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, gold ? '#e2b13c' : '#4a5a66', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.6 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#b9ad9b', 0.09, p.y + 0.02, w.half * 1.6) } }) }
}

/** The colours of each part of town, from old earth to pale stone. */
const EARTH = ['#e3a64a', '#d98a4a', '#c9683f', '#eebf62', '#b95a3c', '#e8b456', '#d4774a', '#f0cf8a', '#cf8f5a', '#a94f38'], PALE = ['#efe0bd', '#e6c99a', '#dcb98e', '#f3ead2', '#d9c7b0', '#e9d3a2', '#d8a988', '#cfc9b8', '#e2bfa0'], WARM = ['#e9c078', '#d99a62', '#efdcb0', '#c9785a', '#e6b98c', '#f0e3c4', '#dba86a', '#b86a4c', '#d9cdb2'], FLATS = ['#e8dcc0', '#d9b48e', '#cfd3cc', '#e6c98e', '#c98a6a', '#f1ebda']
const TILES = ['#5a5550', '#4d5258', '#a35a40', '#8c4a38', '#5f6a66', '#6fa08c'], BLACK = ['#4b5058', '#55524f', '#6fa08c', '#4b5058', '#7a4a3c', '#62696c']

export function town(env: Env, ground: Ground) {
  const { kit, root, every } = env
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = ground(x, z)) => { o.position.set(x, y - 0.008, z); o.rotation.y = turn; o.scale.multiplyScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, turn = 0) => { const m = kit.box(root, c, w, 0.03, d, x, G - 0.004, z); m.rotation.y = turn; return m }

  // ---------- what everybody would look for ----------
  plaza('#cdbfa6', PALACE[0] - 1.65, PALACE[1] + 0.12, 1.5, 1.15); plaza('#c9b99c', -3.0, 0.42, 1.2, 0.5) // the outer court, and Stortorget
  put(palace(kit, root), PALACE); put(storkyrkan(kit, root), [-3.05, -0.05]); put(german(kit, root), [-1.85, 1.75]); put(riddarholm(kit, root), [-6.8, 1.2], 1.45); put(nobles(kit, root), [-5.3, -0.1], 0.1); put(parliament(kit, root), [-4.55, -3.0], 0.62)
  put(carries(central(kit, root), 'stockholm', 'malmo', 'night', 'west', 'dala'), [-9.25, -5.05], 0.27, 0.68); put(klara(kit, root), [-6.75, -5.75], 0.3, 0.9); put(opera(kit, root), [-3.0, -5.2], 0.05); put(museum(kit, root), [2.3, -4.0], -0.35, 0.85); put(grand(kit, root), [0.85, -5.15], -0.12, 0.85); put(dramaten(kit, root), [1.6, -8.85], -0.1, 0.95)
  put(nordic(kit, root), [9.35, -3.7], 0.05); put(vasaMuseum(kit, root), VASA, 0.25); put(domed(kit, root, '#e5b95a', '#5f6b6a'), [1.65, 9.35], 0.1); put(sofia(kit, root), [6.3, 12.5]); put(hogalid(kit, root), [-15.2, 6.6], 0.4); put(domed(kit, root, '#e8c06a', COPPER, 0.85), [2.95, -9.8], -0.2); put(domed(kit, root, '#f0ead8', '#d9d2bf', 0.9), [-10.8, -12.95], 0.4)
  put(library(kit, root), [-7.15, -13.1], 0.3); put(stadium(kit, root), [2.9, -15.35], -0.35); put(kaknas(kit, root), [18.65, -6.2]); put(kastell(kit, root), [8.1, 3.55]); put(chapman(kit, root), [2.98, 1.55], -1.62, 1, 0.01)
  { const g = put(kit.group(root), [5.9, -1.25], 0.2); kit.box(g, '#d98a5a', 1.3, 0.2, 0.34); for (let i = 0; i < 6; i++) { kit.cone(g, '#8f9a9c', 0.16, 0.1, -0.5 + i * 0.2, 0.2, 0, 4); kit.box(g, kit.window, 0.05, 0.05, 0.05, -0.5 + i * 0.2, 0.27, 0) } } // Moderna museet, with its lanterns
  { const g = put(kit.group(root), [3.65, 8.4], 0.05); kit.box(g, '#a5523a', 1.25, 0.3, 0.3); for (let i = 0; i < 11; i++) for (const y of [0.05, 0.17]) kit.box(g, kit.window, 0.055, 0.08, 0.31, -0.55 + i * 0.11, y, 0); kit.box(g, '#5a4a44', 1.28, 0.03, 0.33, 0, 0.3, 0) } // Fotografiska, once the customs house
  // The lift at Slussen: a black tower, and a footbridge to the top of the cliff.
  { const base = ground(...LIFT), top = Math.max(ground(LIFT[0], LIFT[1] + 0.95), ground(LIFT[0], LIFT[1] + 0.8)) + 0.02; lift(kit, put(kit.group(root), LIFT, Math.PI), top - base, 0.74) }
  // Globen, white and round, in a ring of trees.
  { const g = put(kit.group(root), BALL, 0, 1, G + 0.233); globe(kit, g, 1.35).g.position.y = 0.006; kit.disk(g, '#cfc3ad', 2.5, 0.012, 0, -0.004, 0, 2.55, 48); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; if (Math.sin(a) < 0.62) kit.tree(g, Math.cos(a) * 2.42, Math.sin(a) * 2.42, 0.3 + 0.08 * dice(i, 1), 0, i % 3 ? '#8fc05a' : '#7fb553') } }
  // Sergels torg: glass by night, black and white by day. The square can be rolled up, for whoever plays on it.
  { const g = kit.live(root, PLATTAN[0], G + 0.016, PLATTAN[1]); g.scale.setScalar(0.68); triangles(kit, g, 2.3, 1.5, 12) }
  { const g = put(kit.group(root), [-5.35, -7.55]); kit.disk(g, '#8fb4bf', 0.28, 0.03, 0, 0, 0, 0.28, 28); kit.disk(g, kit.water('#5f9db5', '#bfe6ee'), 0.24, 0.032, 0, 0, 0, 0.24, 28); kit.disk(g, kit.glow('#cfe9ff', '#b7d3dc'), 0.062, 1.0, 0, 0, 0, 0.062, 12); for (let i = 0; i < 9; i++) kit.disk(g, '#eef6f7', 0.07, 0.012, 0, 0.1 + i * 0.105, 0, 0.07, 12) }
  { const g = put(kit.group(root), [-6.6, -6.42], 0.02); kit.box(g, '#c9cfcd', 2.0, 0.42, 0.24); for (let f = 0; f < 4; f++) kit.box(g, kit.window, 1.96, 0.06, 0.25, 0, 0.04 + f * 0.1, 0); for (let i = 0; i < 14; i++) kit.box(g, '#dfe3e0', 0.02, 0.435, 0.26, -0.95 + i * 0.146, 0, 0) } // Kulturhuset
  for (let i = 0; i < 5; i++) put(trumpet(kit, root, i), [-8.55, -8.95 - i * 0.6], 0.08)
  // The clock that hung in the telephone tower turns on the roof of a department store now: green on one side, red on the other.
  { const g = put(kit.group(root), [-3.35, -8.5], 0.1); kit.box(g, '#e6d5b0', 0.8, 0.5, 0.42); for (let i = 0; i < 7; i++) for (const y of [0.05, 0.19, 0.33]) kit.box(g, kit.window, 0.07, 0.1, 0.43, -0.33 + i * 0.11, y, 0); kit.box(g, COPPER, 0.8, 0.03, 0.42, 0, 0.5, 0); kit.rod(g, '#4a4f58', [0, 0.5, 0], [0, 0.72, 0], 0.02); const c = kit.live(g, 0, 0.86, 0); for (const [s, w] of [[1, '#39b36a'], [-1, '#e0402f']] as const) { const f = kit.group(c); f.rotation.y = s > 0 ? 0 : Math.PI; kit.ring(f, kit.lit(w), 0.15, 0.014, 0, 0, 0.02); kit.disk(f, '#22303a', 0.145, 0.02, 0, 0, 0, 0.145, 22).rotation.x = Math.PI / 2; kit.box(f, kit.lit(w), 0.014, 0.1, 0.01, 0, 0, 0.025); kit.box(f, kit.lit(w), 0.07, 0.014, 0.01, 0.03, 0, 0.025) } every((t) => (c.rotation.y = t * 0.5)) }
  gronaLund(env, ground)

  // ---------- rows of houses ----------
  const FINE = 0.09, taken = new Set<number>(), key = (x: number, z: number) => Math.round(x / FINE) * 1000 + Math.round(z / FINE)
  const homes: { x: number; z: number; r: number; top: number }[] = []
  /** The ground a house would stand on, if nobody else has it. `gap` is how much air it wants around it. */
  const site = (x: number, z: number, w: number, d: number, turn: number, gap: number, road = 0.035) => {
    const c = Math.cos(turn), s = Math.sin(turn), spots: P2[] = [], nu = Math.ceil((w + gap) / FINE), nv = Math.ceil((d + gap) / FINE); let low = 9, high = -9
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu - 0.5) * (w + gap), v = (j / nv - 0.5) * (d + gap), a = x + u * c + v * s, b = z - u * s + v * c; if (taken.has(key(a, b)) || street(a, b) < road || track(a, b) < 0.1 || wet(a, b) < 0.13 || kept(a, b, 0) || driven(a, b, 0.1) || Math.hypot(a, b) > R - 0.45) return; const y = ground(a, b); low = Math.min(low, y); high = Math.max(high, y); if (high - low > 0.17) return; spots.push([a, b]) }
    return { spots, low }
  }
  /** Takes it. */
  const claim = (x: number, z: number, w: number, d: number, turn: number, gap: number, road?: number) => { const s = site(x, z, w, d, turn, gap, road); if (!s) return; for (const [a, b] of s.spots) taken.add(key(a, b)); homes.push({ x, z, r: Math.hypot(w, d) / 2, top: s.low }); return s.low }
  let nr = 0
  const fill = ([x0, x1, z0, z1]: [number, number, number, number], turn: number, sizes: [number, number][], build: (x: number, z: number, w: number, d: number, y: number, i: number, turn: number) => void, { gap = 0.06, share = 1, step = 0.12, zone = () => true }: { gap?: number; share?: number; step?: number; zone?: (x: number, z: number) => boolean } = {}) => {
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = Math.hypot(x1 - x0, z1 - z0) / 2, c = Math.cos(turn), s = Math.sin(turn)
    const at = (u: number, v: number): P2 => [mx + u * c + v * s, mz - u * s + v * c]
    /** How many steps it is to the next place where a house fits. */
    const ahead = known((u: number, v: number, w: number, d: number) => { let n = 0; for (; u < L; u += step, n++) { const [x, z] = at(u, v); if (!(x < x0 || x > x1 || z < z0 || z > z1 || green(x, z) || !zone(x, z) || (share < 1 && dice(Math.round(x * 2.2), Math.round(z * 2.2)) > share)) && site(x, z, w, d, turn, gap)) break } return n })
    for (const [w, d] of sizes) for (let v = -L; v < L; v += step) for (let u = -L; u < L; u += step) { for (let n = ahead(u, v, w, d); n > 0; n--) u += step; if (u >= L) break; const [x, z] = at(u, v); build(x, z, w, d, claim(x, z, w, d, turn, gap)! - 0.015, nr++, turn); u += w }
  }
  const row = (walls: string[], roofs: string[], tall: number, floors = 4, rich = true) => (x: number, z: number, w: number, d: number, y: number, i: number, turn: number) => put(stone(kit, root, walls[Math.floor(dice(i, 2) * walls.length)], roofs[Math.floor(dice(i, 3) * roofs.length)], w, tall * (0.85 + 0.3 * dice(i, 4)), d, floors, rich), [x, z], turn, 1, y)
  // Strandvägen, where the richest merchants tried to outdo each other in turrets.
  { const w = ways.way('hamng'); let since = 0; w.dots.forEach((p) => { if (p.x < 2.0 || p.x > 9.2) return; since += 0.1; if (since < 0.68) return; const x = p.x + p.dz * 0.44, z = p.z - p.dx * 0.44, turn = Math.atan2(-p.dz, p.dx), y = claim(x, z, 0.62, 0.42, turn, 0); if (y === undefined) return; since = 0; const i = nr++, g = put(stone(kit, root, PALE[i % 9], BLACK[(i * 5) % 6], 0.64, 0.52, 0.42, 5), [x, z], turn, 1, y - 0.01); const s = i % 2 ? 1 : -1; kit.disk(g, PALE[i % 9], 0.075, 0.6, s * 0.27, 0, 0.18, 0.075, 12); kit.lathe(g, COPPER, [[0.085, 0], [0.075, 0.05], [0.03, 0.11], [0, 0.2]], s * 0.27, 0.6, 0.18, 10) }) }
  // Gamla stan: narrow, crooked and the colour of the earth.
  const lane = (x: number, z: number, w: number, d: number, y: number, i: number, turn: number) => put(old(kit, root, EARTH[Math.floor(dice(i, 2) * 10)], TILES[Math.floor(dice(i, 3) * 5)], w, 0.42 + 0.13 * dice(i, 4), d, i), [x, z], turn + (i % 2 ? 0 : Math.PI), 1, y)
  fill([-5.6, 0.9, -2.6, 6.2], 0.16, [[0.36, 0.3], [0.28, 0.28], [0.22, 0.24]], lane, { gap: 0.05, step: 0.07 })
  fill([-8.6, -5.7, -0.8, 2.8], -0.25, [[0.5, 0.36], [0.34, 0.3]], row(['#f1e6cd', '#e9d2a0', '#e8dfd0', '#dcb18a'], BLACK, 0.36), { gap: 0.12 })
  // The city: straight streets north of the water, laid out when the king had seen enough of crooked ones.
  fill([-10.6, 4, -13.6, -3.4], 0.3, [[0.82, 0.62], [0.56, 0.46], [0.36, 0.34]], row(PALE, BLACK, 0.46), { gap: 0.09, step: 0.1 })
  fill([-1.5, 10.6, -17, -7], -0.28, [[0.8, 0.6], [0.52, 0.46], [0.36, 0.34]], row(PALE, BLACK, 0.44), { gap: 0.09, step: 0.1 })
  fill([-18, -1, -19, -9.5], 0.5, [[0.8, 0.6], [0.5, 0.44]], row(WARM, BLACK, 0.42, 4, false), { gap: 0.11 })
  fill([-22.5, -10, -9.4, -0.3], -0.06, [[0.78, 0.6], [0.5, 0.44], [0.36, 0.34]], row(WARM, BLACK, 0.42, 4, false), { gap: 0.1 })
  // Söder: first the little red and yellow houses at the edge of the cliff, then everything else.
  for (const [x, z, t] of [[3.0, 8.75, 0.1], [3.5, 8.85, -0.1], [4.0, 8.8, 0.05], [4.6, 8.95, 0.1], [5.2, 9.0, -0.05], [5.8, 9.1, 0.1], [4.3, 9.4, 1.6], [5.0, 9.5, 1.5], [6.6, 11.3, 0.2], [5.4, 11.5, -0.2], [7.2, 12.1, 1.4], [5.2, 12.9, 0.1], [6.8, 13.0, 0.3], [-3.2, 7.4, 0.1], [-3.8, 7.45, 0], [-4.4, 7.4, -0.1]] as [number, number, number][]) { const y = claim(x, z, 0.3, 0.36, t, 0.04, 0.0); if (y !== undefined) home(kit, root, nr++ % 3 === 1 ? 'ochre' : 'falu', x, z, { w: 0.26, d: 0.34, h: 0.2, y: y - 0.02, turn: t, i: nr, chimney: true }) }
  fill([-17, 12.5, 6.9, 17], -0.05, [[0.8, 0.6], [0.52, 0.46], [0.36, 0.34]], row(WARM, TILES, 0.42, 4, false), { gap: 0.05, step: 0.08 })
  // Further out: flats among the trees.
  fill([-22, 22, -22, 22], 0.35, [[0.8, 0.3]], (x, z, w, d, y, i, turn) => put(stone(kit, root, FLATS[i % 6], TILES[i % 6], w, 0.3 + 0.2 * dice(i, 4), d, 3, false), [x, z], turn, 1, y), { gap: 0.3, share: 0.45, step: 0.3 })
  for (let i = 0, k = 0; i < 700 && k < 70; i++) { const a = dice(i, 21) * TAU, d = 17 + 5.4 * dice(i, 22), x = Math.cos(a) * d, z = Math.sin(a) * d; if (x > 8 && z < 3 && z > -17 && dice(i, 23) > 0.2) continue; const y = claim(x, z, 0.3, 0.36, 0, 0.12); if (y === undefined || ground(x, z) - y > 0.06) continue; k++; home(kit, root, i % 3 === 1 ? 'ochre' : i % 3 ? 'town' : 'falu', x, z, { w: 0.26, d: 0.34, h: 0.19, y: y - 0.02, turn: dice(i, 24) * 3, i }) }

  skansen(env, ground)
  // ---------- green ----------
  const leaves = ['#7fb553', '#8fc05a', '#6fa54b', '#9acb66'], planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.abs(a - x) > r || Math.abs(b - z) > r)
  const free = known((x: number, z: number, r: number) => ![[0, 0], [0.12, 0], [-0.12, 0], [0, 0.12], [0, -0.12]].some(([a, b]) => taken.has(key(x + a, z + b))) && !kept(x, z, r) && !driven(x, z, 0.2) && street(x, z) > 0.09 && track(x, z) > 0.14 && wet(x, z) > 0.12 && Math.hypot(x, z) < R - 0.35 && room(x, z, 0.24))
  const plant = (x: number, z: number, i: number, h = 0.36 + 0.2 * dice(i, 5)) => { planted.push([x, z]); const y = ground(x, z) - 0.012; if (i % 9 === 4) lilac(kit, root, x, z, h * 0.95, y, i); else if (i % 5 === 1 && Math.hypot(x, z) > 10) kit.spruce(root, x, z, h * 1.15, y, { color: '#4f8a55' }); else leafy(kit.tree(root, x, z, h, y, leaves[i % 4])) }
  for (const [name, gap] of [['valha', 5], ['hamng', 6], ['mal', 5], ['djurg', 5], ['ring', 8], ['svea', 7]] as const) { const w = ways.way(name); for (let i = 2; i < w.dots.length; i += gap) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.15), z = p.z + p.dx * s * (w.half + 0.15); if (!p.open && free(x, z, 0)) plant(x, z, i * 4, 0.34) } }
  for (let i = 0; i < 26; i++) { const x = -2.0 + (i % 2 ? 0.33 : -0.33), z = -7.2 + Math.floor(i / 2) * 0.17; if (z > -5.6 || driven(x, z, 0.04)) continue; planted.push([x, z]); leafy(kit.tree(root, x, z, 0.32, G, leaves[i % 4])) } // Kungsträdgården, in rows
  const spot = (i: number): P2 => { const a = dice(i, 1) * TAU, d = Math.sqrt(dice(i, 2)) * R; return [Math.cos(a) * d, Math.sin(a) * d] }
  for (let i = 0, k = 0; k < 850 && (i = first(i, 9000, (n) => { const [x, z] = spot(n); return (green(x, z) || dice(n, 3) < 0.04) && free(x, z, 0.1) && !(x > 11 && z < -7.4 && z > -13 && x < 18 && dice(n, 4) > 0.12) })) < 9000; i++) { const [x, z] = spot(i); k++; plant(x, z, i) }
  plaza('#d8c9a8', -2.0, -6.6, 0.3, 2.2)

  traffic(env, ground); water(env); people(env, ground)
  // Flags along the bridge to the palace, and on the quay.
  for (const [x, z] of [[-2.55, -4.4], [9.2, -5.2]] as P2[]) if (wet(x, z) > 0.05) flag(kit, root, x, G, z, 0.62).scale.setScalar(0.85)
  const up = [['#e0402f', '#f6e7c4', -6, -14, 3.7], ['#2f6fb0', '#f2c23a', 7.5, -11, 4.6], ['#f2c23a', '#c8503c', 12, 9, 3.9]].map(([a, b, x, z, y]) => ({ g: balloon(kit, root, a as string, b as string), x: x as number, z: z as number, y: y as number })); every((t) => up.forEach(({ g, x, z, y }, i) => { g.position.set(x + 2.2 * Math.sin(t * 0.021 + i * 2), y + 0.22 * Math.sin(t * 0.13 + i), z + 1.6 * Math.cos(t * 0.017 + i)); g.rotation.y = t * 0.05 + i }))
}

/** Djurgården at its loudest: a park for rides between old houses, so small that everything has to go up. */
function gronaLund({ kit, root, every }: Env, ground: Ground) {
  const g = kit.group(root, 11.35, ground(11.35, 2.5), 2.5), steel = '#d8433a'
  kit.box(g, '#d9c8a4', 1.75, 0.012, 1.5, 0.12, 0.004, -0.05)
  // The free fall, eighty metres of it.
  kit.box(g, '#e9ecec', 0.1, 1.85, 0.1, -0.75, 0, 0.35); kit.cone(g, steel, 0.09, 0.2, -0.75, 1.85, 0.35, 8); const fall = kit.live(g, -0.75, 0.2, 0.35); kit.disk(fall, '#f2c23a', 0.17, 0.05, 0, 0, 0, 0.17, 14); for (let i = 0; i < 8; i++) kit.ball(fall, ['#3f7fc0', '#d8433a', '#4f9a6a'][i % 3], 0.024, Math.cos(i * 0.785) * 0.17, 0.05, Math.sin(i * 0.785) * 0.17)
  // A roller coaster that climbs over its own back.
  const loop = new T.CatmullRomCurve3([[-0.5, 0.75, -0.6], [0.1, 0.62, -0.72], [0.75, 0.95, -0.55], [0.95, 0.35, 0.05], [0.7, 0.2, 0.55], [0.15, 0.6, 0.62], [-0.3, 0.3, 0.3], [0.1, 0.2, -0.15], [0.55, 0.5, -0.1], [0.45, 0.72, 0.3], [-0.1, 0.45, 0.1], [-0.55, 0.2, -0.25]].map(([x, y, z]) => new T.Vector3(x, y, z)), true), dots = loop.getSpacedPoints(110)
  for (const s of [-0.03, 0.03]) kit.tube(g, steel, loop.getSpacedPoints(60).slice(0, -1).map((v, i) => { const d = loop.getTangentAt(i / 60); return [v.x - d.z * s, v.y, v.z + d.x * s] }), 0.009, true); dots.forEach((v, i) => { if (i % 5 === 0) kit.rod(g, '#f4f1e8', [v.x, 0, v.z], [v.x, v.y - 0.01, v.z], 0.008) })
  const cars = [0, 1, 2, 3].map((i) => { const q = kit.live(g); kit.box(q, i ? '#2f6fb0' : '#f2c23a', 0.09, 0.05, 0.07); kit.ball(q, '#f0c09a', 0.02, 0, 0.065, 0); return q })
  const wheel = kit.live(g, 1.32, 0, 0.45); kit.disk(wheel, '#c8503c', 0.03, 0.42, 0, 0, 0, 0.03, 8); const top = kit.live(wheel, 0, 0.42, 0); kit.cone(top, '#f2c23a', 0.2, 0.1, 0, 0, 0, 12); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.rod(top, '#59616a', [Math.cos(a) * 0.17, 0.02, Math.sin(a) * 0.17], [Math.cos(a) * 0.3, -0.2, Math.sin(a) * 0.3], 0.004); kit.box(top, ['#3f7fc0', '#d8433a', '#4f9a6a', '#ffffff'][i % 4], 0.035, 0.035, 0.035, Math.cos(a) * 0.3, -0.24, Math.sin(a) * 0.3) }
  for (const [x, z, c] of [[-0.72, -0.62, '#dfb45c'], [1.3, -0.15, '#9b3a2c'], [-0.42, 0.7, '#e9c078'], [0.95, 0.72, '#9b3a2c']] as [number, number, string][]) home(kit, g, 'falu', x, z, { w: 0.24, d: 0.25, h: 0.2, wall: c, y: 0, turn: x < -0.7 ? 1.57 : 0 })
  every((t) => { const k = (t * 0.075) % 1; cars.forEach((q, i) => { const u = (((k * k * (3 - 2 * k) * 0.35 + k * 0.65 - i * 0.017) % 1) + 1) % 1, p = loop.getPointAt(u), d = loop.getTangentAt(u); q.position.copy(p).y += 0.012; q.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(d.y), 'YXZ') }); const w = (t % 11) / 11; fall.position.y = w < 0.6 ? 0.15 + 1.55 * ramp(w, 0.05, 0.55) : w < 0.72 ? 1.7 : 0.15 + 1.55 * (1 - ramp(w, 0.72, 0.8) ** 1.5); top.rotation.y = t * 1.3 })
}

/** Skansen: Sweden on one hill, piece by piece. */
function skansen({ kit, root, every }: Env, ground: Ground) {
  const [X, Z] = SKANSEN, at = <O extends T.Object3D>(o: O, x: number, z: number, turn = 0, s = 1) => { o.position.set(X + x, ground(X + x, Z + z) - 0.012, Z + z); o.rotation.y = turn; o.scale.setScalar(s); return o }
  const still = <O extends T.Object3D>(o: O) => { o.userData.live = false; return o }
  still(at(seglora(kit, root), -0.35, -1.25, 0.2, 1)); home(kit, root, 'falu', X + 0.1, Z + 0.25, { w: 0.66, d: 0.44, h: 0.3, y: ground(X + 0.1, Z + 0.25) - 0.02, turn: 0, i: 2, chimney: true }); still(at(belfry(kit, root), 0.55, -1.2, 0, 1)); const mill = at(windmill(kit, root), 1.3, -0.95, 0.2, 1); every((t) => (mill.sails.rotation.z = t * 0.5))
  for (const [x, z, t, i] of [[-1.4, -0.85, 0.4, 0], [-1.65, -0.3, 1.3, 1], [-1.1, -1.35, -0.2, 2], [1.7, -0.35, -1.2, 3], [1.75, 0.3, -1.4, 4]]) still(at(farm(kit, root, i), x, z, t, 0.95))
  { const g = at(kit.group(root), 0.1, -1.75, 0); kit.box(g, '#a5523a', 0.15, 0.75, 0.15); kit.box(g, WHITE, 0.18, 0.03, 0.18, 0, 0.75, 0); kit.lathe(g, '#8a4a34', [[0.12, 0], [0.07, 0.07], [0.03, 0.12], [0, 0.26]], 0, 0.78, 0, 8) } // Bredablick
}

/** Three years of school are over: a lorry with birch leaves on its sides, white caps, and far too much music. It is June, so there is one in every street. */
export function lorry(kit: Kit, g: T.Object3D) {
  kit.box(g, '#2f6fb0', 0.13, 0.15, 0.14, 0.17, 0.045, 0); kit.box(g, '#22303a', 0.02, 0.06, 0.12, 0.231, 0.115, 0); kit.box(g, '#8a7a68', 0.32, 0.03, 0.15, -0.07, 0.06, 0); for (const s of [-1, 1]) { kit.box(g, '#e9e4d8', 0.32, 0.075, 0.012, -0.07, 0.08, s * 0.078); for (let i = 0; i < 5; i++) kit.ball(g, i % 2 ? '#8fc05a' : '#6fa54b', 0.036, -0.2 + i * 0.066, 0.145, s * 0.08) } for (let i = 0; i < 2; i++) kit.ball(g, '#7fb553', 0.045, -0.235, 0.14, i ? 0.05 : -0.05)
  for (const x of [0.16, -0.15]) for (const s of [-1, 1]) kit.disk(g, '#22202b', 0.036, 0.024, x, 0.036, s * 0.06, 0.036, 10).rotation.x = Math.PI / 2
}
function party(kit: Kit, g: T.Object3D, every: World3D['every']) {
  lorry(kit, g)
  const kids = Array.from({ length: 6 }, (_, i) => { const q = kit.live(g, -0.17 + (i % 3) * 0.085, 0.09, i < 3 ? -0.035 : 0.035); kit.disk(q, i % 2 ? '#24305a' : '#ffffff', 0.02, 0.075, 0, 0, 0, 0.016, 8); kit.ball(q, '#f0c09a', 0.021, 0, 0.09, 0); kit.disk(q, '#ffffff', 0.026, 0.012, 0, 0.102, 0, 0.028, 10); return q }); every((t) => kids.forEach((q, i) => (q.position.y = 0.09 + 0.045 * Math.abs(Math.sin(t * 5.5 + i * 1.7)))))
}
function traffic({ kit, root, every, waters }: Env, ground: Ground) {
  const fleet = cars.map(({ way, what, from }) => { const [kind, ...line] = what.split(' '), g = what[0] === '#' ? kit.car(root, what) : kit.live(root); let size = 0.36, axle = 0.055
    if (kind === 'red') { bus(kit, g, 'sl', { len: 0.46, h: 0.15, w: 0.11, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.12 } else if (kind === 'blue') { bus(kit, g, 'slBlue', { len: 0.56, h: 0.15, w: 0.11, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.13 } else if (what === 'party') { g.name = 'vehicle lorry'; party(kit, g, every); axle = 0.12; size = 0.86 }
    return { way, g, from, size, axle } })
  /** A train that comes, stops and goes, and does not exist beyond the ends of its line. */
  const line = (name: string, set: T.Object3D[], v: number, off: number, back: boolean, rest: number, stop: number) => { const w = ways.way(name), way = journey(back ? [...w.dots].reverse() : w.dots), GAP = 0.47, long = way.long + set.length * GAP, trip = long / v + rest, all = trip + 9, halt = stop * way.long + (set.length * GAP) / 2; return (t: number) => { const q = (t + off) % all, h = halt / v, s = q < h ? halt * Math.sin(Math.min(1, q / h) * Math.PI / 2) : q < h + rest ? halt : halt + (long - halt) * (1 - Math.cos((Math.min(1, (q - h - rest) / ((long - halt) / v)) * Math.PI) / 2)); set.forEach((g, i) => { const d = s - i * GAP; g.visible = d > 0.1 && d < way.long - 0.1; if (g.visible) way.put(g, d, 0.0, 0.05, 0.14) }) } }
  const trains = [line('north', turns(kit, root, every, 4, ['night', 'pendel'], { to: { pendel: '43 Nynäshamn' } }), 1.5, 8, false, 6, 0.6), line('south', turns(kit, root, every, 4, ['snall', ['sj3000', 'stockholm'], 'malar'], { to: { malar: 'Uppsala C' } }), 1.4, 5, true, 1, 0.5)]
  // The blue trams to Djurgården. Most lines went on the scrap heap in 1967; this one came back.
  const way = journey(TRAMLINE), last = way.long; { const g = kit.group(root), v = new T.Vector3(), w = new T.Vector3(); for (const lane of [0, -2 * TRAM_SIDE]) for (const s of [-0.028, 0.028]) { const n = Math.round(last / 0.1), pts = Array.from({ length: n + 1 }, (_, i) => { way.at((i / n) * last, v); way.at(Math.min(last, (i / n) * last + 0.05), w); if (i === n) { w.copy(v); way.at(last - 0.05, v); w.sub(v); way.at(last, v); w.add(v) } const l = Math.hypot(w.x - v.x, w.z - v.z) || 1, q = lane + s; return [v.x - ((w.z - v.z) / l) * q, v.y + 0.002, v.z + ((w.x - v.x) / l) * q] as const }); for (let i = 0; i < n; i++) { const [a, y, c] = pts[i], [b, z, d] = pts[i + 1], l = Math.hypot(b - a, d - c), m = kit.box(g, '#74777c', l + 0.01, 0.004, 0.008, (a + b) / 2, (y + z) / 2, (c + d) / 2); m.rotation.set(0, Math.atan2(c - d, b - a), Math.atan2(z - y, l), 'YXZ') } } }
  // A stop at either end: a raised platform, a shelter of glass, a sign with a T, and somebody who has just missed it.
  for (const d of [STOP, last - STOP]) { const g = kit.group(root); way.put(g, d, 0.16, 0, 0.3); g.name = 'tram stop'; kit.box(g, '#b9b2a6', 1.0, 0.03, 0.12, 0, -0.01, 0); kit.box(g, '#f4f1e6', 1.0, 0.004, 0.012, 0, 0.02, -0.05); const h = kit.group(g, -0.12, 0.02, 0.025); kit.box(h, kit.glass(), 0.34, 0.15, 0.008, 0, 0, 0.03); kit.box(h, '#2f5a8a', 0.4, 0.014, 0.1, 0, 0.17, 0); for (const x of [-0.17, 0.17]) kit.box(h, '#3a4450', 0.01, 0.17, 0.01, x, 0, 0.03); kit.box(h, '#8a6a4a', 0.2, 0.03, 0.03, 0, 0, 0.01); kit.rod(g, '#3a4450', [0.34, 0.02, 0.03], [0.34, 0.26, 0.03], 0.006); const t = kit.disk(g, '#1f6fb8', 0.038, 0.012, 0.34, 0.27, 0.024, 0.038, 16); t.rotation.x = Math.PI / 2; for (const [x, c] of [[0.1, '#e0503c'], [0.22, '#f2c23a']] as const) { const q = doll(kit, g, c, { hair: '#8a5a3a', skirt: x > 0.2 ? c : undefined }); q.position.set(x, 0.02, 0.01); q.rotation.y = Math.PI; q.scale.setScalar(0.34); q.userData.live = false } }
  const tram = (body: string, n: number) => { const all = carries(kit.live(root), 'tram-stockholm'); all.name = 'vehicle tram'; return Array.from({ length: n }, (_, i) => { const g = kit.live(all); tramcar(kit, g, i, n, body, ['7 Waldemarsudde', '7 T-Centralen']); return g }) }, trams = [{ s: tram('#1f6fb8', 3), off: 0 }, { s: tram('#2c5fa0', 1), off: 0.5 }]
  { const o = new T.Object3D(); waters('tram-stockholm', { lane: onRails([[{ long: last - 2 * STOP, at: (d) => { way.put(o, d + STOP, 0, 0.004, 0.11); return o.position } }]], [[-4.6, -7.57, 'T-Centralen'], [-2.56, -8.06, 'Kungsträdgården'], [0.99, -8.18, 'Nybroplan'], [10.3, -3.5, 'Nordiska museet/Vasamuseet'], [11.56, 0.49, 'Liljevalchs/Gröna Lund'], [15.46, 1.58, 'Waldemarsudde']]), far: 1.5, hills: ground }) }
  every((t) => {
    for (const { way, g, from, size, axle } of fleet) { const s = ((t + from) % ROUND) * SPEED; g.visible = s < way.long; if (g.visible) { way.put(g, s, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    for (const f of trains) f(t)
    // Out on the right, over the points at the end, and home on the other track.
    trams.forEach(({ s: set, off }) => { const half = 0.19 * (set.length - 1), k = (t / ROUND + off) % 1, d = lerp(STOP, last - STOP, (k < 0.5 ? ramp(k, 0.04, 0.46) : 1 - ramp(k, 0.54, 0.96)) ** 1.35); set.forEach((g, i) => { const at = d + half - i * 0.38, cross = 1 - hold(at, STOP + 0.5, STOP + 1.5, last - STOP - 1.5, last - STOP - 0.5); way.put(g, at, k < 0.5 ? 0 : -2 * TRAM_SIDE * (1 - cross), 0.004, 0.11) }) })
  })
  // The hole in the cliff, where the trains go under Söder.
  for (const [name, end] of [['north', -1], ['south', 0]] as const) { const d = ways.way(name).dots, p = d.at(end)!, q = d.at(end ? -4 : 3)!, g = kit.group(root, p.x, p.y, p.z); g.rotation.y = Math.atan2(q.x - p.x, q.z - p.z); kit.box(g, '#8f8577', 0.62, 0.42, 0.14, 0, -0.04, 0); kit.cut(g, '#1d1a20', [[-0.15, 0], [0.15, 0], [0.15, 0.17], [0.09, 0.25], [-0.09, 0.25], [-0.15, 0.17]], 0.15, 0, 0, 0.004); kit.box(g, '#a99e8d', 0.66, 0.04, 0.17, 0, 0.36, 0) } void ground
}

function water({ kit, root, every }: Env) {
  const loop = (...p: P2[]) => new T.CatmullRomCurve3(p.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), SEA = loop([1.65, -2.5], [2.0, -0.6], [2.3, 2.6], [3.4, 4.9], [6.4, 6.7], [10, 6.8], [12.2, 6.9], [14.4, 6.4], [16.6, 5.9], [18.4, 5.4], [19.6, 4.7], [19.4, 4.2], [18.4, 4.6], [16.6, 5.2], [14.4, 5.7], [12.2, 6.2], [10, 5.9], [6.2, 5.2], [3.6, 3.8], [1.75, 1.4], [1.4, -1.6]), LAKE = loop([-10, 1.3], [-13, 0.75], [-15.8, 0.8], [-17, 1.15], [-15.6, 1.75], [-12.6, 3.1], [-9.6, 3.6], [-8.9, 2.4]), HOP = loop([0.95, 5.5], [3.6, 4.7], [6.4, 5.2], [8.4, 5.5], [9.6, 4.6], [9.95, 4.4], [9.9, 5.0], [8.6, 5.9], [6.4, 5.7], [3.4, 5.4]), BAY = loop([12.9, -4.85], [13.8, -4.55], [14.8, -4.25], [15.6, -4.2], [14.9, -4.5], [13.9, -4.85]), NORTH = loop([4.6, -3.4], [5.8, -4.6], [6.7, -4.8], [6.6, -4.4], [5.8, -3.6])
  /** Boats that keep to their round, all at one speed, so that nobody runs anybody down. The Djurgården ferry crosses the fairway, and goes when there is room. */
  type Boat = { g: T.Object3D; c: T.CatmullRomCurve3; off: number; rounds: number; r: number; lean: number }
  const fleet: Boat[] = [], TIME = SEA.getLength() / 0.26, p = new T.Vector3(), q = new T.Vector3(), spot = (b: Boat, t: number, into: T.Vector3) => b.c.getPointAt((b.off + (t * b.rounds) / TIME) % 1, into)
  /** Where on its round there is most room for one more, in fortieths. */
  const gap = known((me: Boat) => { const { r } = me; let best = -9, at = 0; for (let i = 0; i < 40; i++) { me.off = ((i * 7) % 40) / 40; let least = 9; for (let k = 0; k < 170 && least > best; k++) for (const o of fleet) { const t = (k / 170) * TIME; least = Math.min(least, spot(me, t, p).distanceTo(spot(o, t, q)) - o.r - r) } if (least > best) { best = least; at = (i * 7) % 40 } if (least > 0.5) break } return at })
  const add = (g: T.Object3D, c: T.CatmullRomCurve3, r: number, lean = 0, rounds = Math.max(1, Math.round((TIME * 0.24) / c.getLength()))) => { const off = gap({ g, c, off: 0, rounds, r, lean }) / 40; fleet.push({ g, c, off, rounds, r, lean }) }
  add(steamer(kit, root, 1.05), SEA, 0.55); add(steamer(kit, root, 0.9), SEA, 0.5); add(ferry(kit, root), HOP, 0.34); add(ferry(kit, root), HOP, 0.34); add(yacht(kit, root, 0.55), SEA, 0.3, 0.08); add(kit.boat(root, 0, 0, { color: '#9c5a32', len: 0.38 }), SEA, 0.22)
  add(steamer(kit, root, 0.95), LAKE, 0.5); add(yacht(kit, root, 0.5), LAKE, 0.28, 0.08); add(yacht(kit, root, 0.45, '#24466e'), LAKE, 0.26, 0.08); add(kit.boat(root, 0, 0, { color: '#ffffff', len: 0.38 }), LAKE, 0.22); add(yacht(kit, root, 0.42, '#8a2f2a'), NORTH, 0.24, 0.06, 2); add(kit.boat(root, 0, 0, { color: '#2f5f8f', len: 0.38 }), NORTH, 0.22, 0, 2)
  for (let i = 0; i < 4; i++) { const g = kit.live(root); kit.area(g, ['#e0503c', '#f2c23a', '#3f9a8a'][i % 3], [[-0.15, 0], [0, -0.03], [0.15, 0], [0, 0.03]], { y: 0, h: 0.03 }); kit.disk(g, '#3f5a8a', 0.02, 0.06, 0, 0.02, 0, 0.018, 8); kit.ball(g, '#f0c09a', 0.021, 0, 0.1, 0); const oar = kit.live(g, 0.02, 0.07, 0); kit.rod(oar, '#f4f1e6', [0, 0, -0.1], [0, 0, 0.1], 0.004); every((t) => (oar.rotation.x = 0.5 * Math.sin(t * 4 + i))); add(g, BAY, 0.17, 0, 3) }
  every((t) => fleet.forEach((b, i) => { const { g, c, lean } = b; spot(b, t, p); c.getTangentAt((b.off + (t * b.rounds) / TIME) % 1, q); g.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 1.7 + i), p.z); g.rotation.set(lean, Math.atan2(-q.z, q.x), 0, 'YXZ') }))
  // At the quays: the white boats in a row, a ferry to Finland, and small ones wherever there is a ring in the wall.
  for (const [x, z, t, len] of [[0.55, -4.32, -0.12, 0.8], [6.4, -5.86, 0.02, 0.9], [7.7, -5.82, -0.04, 0.75]]) if (wet(x, z) < 0) { const g = steamer(kit, root, len); g.position.set(x, 0.01, z); g.rotation.y = t; g.userData.live = false }
  { const g = juno(kit, root, 0.62); g.position.set(1.47, 0.01, 2.4); g.rotation.y = 1.338 } // at Skeppsbrokajen
  { const g = mariefred(kit, root, 0.58), reek = steaming(kit, g, 0.58); g.position.set(-8.93, 0.01, -1.9); g.rotation.y = Math.PI + 0.36; every((t) => reek(t, 0.3)) } // at Klara Mälarstrand, beside the bridge to the City Hall
  { const g = liner(kit, root, 2.7); g.position.set(10.35, 0.01, 7.4); g.rotation.y = -0.1; g.userData.live = false }
  for (let i = 0, k = 0; i < 500 && k < 46; i++) { const x = -19 + 34 * dice(i, 31), z = -6 + 13 * dice(i, 32), d = wet(x, z); if (d > -0.1 || d < -0.2 || [SEA, LAKE, HOP, NORTH, BAY].some((c) => c.getSpacedPoints(60).some((o) => Math.hypot(o.x - x, o.z - z) < 0.5)) || Math.hypot(x + 10.8, z - 0.2) < 2 || kept(x, z, 0.15) || driven(x, z, 0.2)) continue; k++; const e = 0.1, a = Math.atan2(wet(x + e, z) - wet(x - e, z), wet(x, z + e) - wet(x, z - e)), g = i % 3 ? kit.boat(root, x, z, { color: ['#ffffff', '#9c5a32', '#e8e2d2', '#2f5f8f'][k % 4], len: 0.3, turn: a }) : yacht(kit, root, 0.36, ['#ffffff', '#24466e'][k % 2], true); g.position.set(x, 0.01, z); g.rotation.y = a; g.userData.live = false }
  const gulls = Array.from({ length: 8 }, (_, i) => ({ g: kit.gull(root, 0, 0, 0, 0.36), x: [1.2, -11, 7][i % 3], z: [-1.8, 1.2, 5][i % 3] })); every((t) => gulls.forEach(({ g, x, z }, i) => { const a = t * 0.45 + i * 1.3; g.position.set(x + Math.cos(a) * (0.9 + i * 0.08), 1.3 + 0.14 * Math.sin(t * 0.8 + i) + i * 0.05, z + Math.sin(a) * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 8 + i) }))
}

function people({ kit, root, every }: Env, ground: Ground) {
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#f1ede2', '#2f4a66', '#e88a4a'], spots: P2[] = []
  const stand = (x: number, z: number, i: number, turn = dice(i, 41) * TAU) => { if (wet(x, z) < 0.05 || street(x, z) < 0.03 || driven(x, z, 0.12) || kept(x, z, -0.02)) return; const g = doll(kit, root, COATS[i % 9], { skirt: i % 3 === 1 ? COATS[(i * 4) % 9] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4], trousers: ['#3a4660', '#8a7a68', '#2f3440'][i % 3] }); g.position.set(x, ground(x, z) - 0.002, z); g.rotation.y = turn; g.scale.setScalar(0.36); g.userData.live = false; spots.push([x, z]) }
  // On the quays, with their feet towards the sun.
  for (let i = 0, k = 0; i < 6000 && k < 170; i++) { const x = -13 + 26 * dice(i, 43), z = -9 + 17 * dice(i, 44), d = wet(x, z); if (!(d > 0.06 && d < 0.17) && !(green(x, z) && dice(i, 45) < 0.05)) continue; if (spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.1)) continue; k++; const e = 0.1; stand(x, z, i, d < 0.17 ? Math.atan2(wet(x - e, z) - wet(x + e, z), wet(x, z - e) - wet(x, z + e)) + 0.5 * (dice(i, 46) - 0.5) : undefined) }
  // Two rounds for those who walk: along the water of the old town, and through the king's garden.
  WALKS.forEach((c, r) => { const long = c.getLength(); for (let i = 0; i < 6; i++) { const g = doll(kit, root, COATS[(i * 2 + r) % 9], { skirt: i % 2 ? COATS[(i + 4) % 9] : undefined, hair: '#d9a85a' }); g.scale.setScalar(0.36); every((t) => { const k = (t * 0.16) / long + i / 6, u = i % 2 ? k % 1 : 1 - (k % 1), v = c.getPointAt(u), d = c.getTangentAt(u).multiplyScalar(i % 2 ? 1 : -1); g.position.set(v.x + d.z * 0.065, ground(v.x, v.z) + 0.007 * Math.abs(Math.sin(t * 6 + i)), v.z - d.x * 0.065); g.rotation.y = Math.atan2(d.x, d.z) }) } })
}

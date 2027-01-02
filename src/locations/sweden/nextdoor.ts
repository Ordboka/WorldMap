// The countries around: flat and pale, so that it is clear whose map this is. Norway leads to its own map.
import * as T from 'three'
import { within } from '@/engine/border'
import { clipper } from '@/engine/clip'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { groundName } from '@/engine/names'
import data from './terrain.json'

/** How high the countries next door are. */
export const PLAIN = 0.035
const LOOK: Record<string, [code: string, colour: string]> = { Norway: ['NO', '#a3b18f'], Finland: ['FI', '#9dae8c'], Denmark: ['DK', '#b4b799'], Russia: ['RU', '#b1b59a'], Estonia: ['EE', '#b4b799'], Latvia: ['LV', '#a6b193'], Lithuania: ['LT', '#b1b59a'], Poland: ['PL', '#a6b193'], Germany: ['DE', '#b1b59a'] }
const WOODS: [lat: number, lon: number, r: number, n: number][] = [[60.9, 11.6, 0.8, 16], [63.9, 12.2, 0.8, 14], [65.8, 13.6, 0.6, 8], [66.3, 25.2, 1, 16], [61.8, 23.3, 1.2, 20], [64.3, 25.4, 1.1, 18]]

/** `rim` is the ellipse of the island. `country` tells whose land it is at a spot, if it is next door. */
export function nextDoor(kit: Kit, root: T.Object3D, { size, rim: { r, squeeze, turn, x, z }, spot, height }: { size: number; height: (x: number, z: number) => number; rim: { r: number; squeeze: number; turn: number; x: number; z: number }; spot: (lat: number, lon: number) => T.Vector3 }) {
  // The edge of the island, corner by corner, a hair wider so that you see the land in the cut.
  const edge = Array.from({ length: 72 }, (_, i): P2 => { const a = (i / 72) * TAU, u = Math.cos(a) * r * squeeze * 1.004, v = Math.sin(a) * r * 1.004; return [x + u * Math.cos(turn) + v * Math.sin(turn), z - u * Math.sin(turn) + v * Math.cos(turn)] })
  const clip = clipper(edge), flat = { soft: false }, lands: { code: string; land: P2[] }[] = []
  for (const [i, { name, rings }] of data.neighbours.entries()) for (const ring of rings) {
    const land = clip(ring.map(([a, b]): P2 => [a * data.unit * size, b * data.unit * size])); if (land.length < 3) continue
    const [code, colour] = LOOK[name]; lands.push({ code, land })
    kit.area(root, colour, land, { ...flat, y: -0.1, h: 0.1 + PLAIN - i * 0.003 }); kit.area(root, '#8a7560', land, { ...flat, y: -0.75, h: 0.65 })
  }
  const country = (px: number, pz: number) => lands.find(({ land }) => within(land, px, pz))?.code
  WOODS.forEach(([lat, lon, wide, n], k) => { const c = spot(lat, lon); kit.forest(root, c.x, c.z, wide, n * 2, { size: 0.3, seed: lat, height: () => PLAIN + 0.02, skip: (px, pz) => !country(px, pz) || height(px, pz) > 0, kind: (p, px, pz, h, y) => kit.spruce(p, px, pz, h, y, { color: dice(px, k) > 0.5 ? '#7d9a7c' : '#8aa585' }) }) })
  for (const [text, lat, lon, h, turn] of [['NORGE', 61.3, 10.4, 0.62, 62], ['SUOMI', 62.6, 22.9, 0.6, 70], ['DANMARK', 55.95, 9.9, 0.42, 60]] as const) { const c = spot(lat, lon); groundName(kit, root, text, h, [c.x, PLAIN + 0.01, c.z], turn) }
  return { country }
}

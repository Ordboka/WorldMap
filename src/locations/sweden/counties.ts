// The counties on the map of the country. One that has a page is in colour, with a dashed line around it. The rest is pale and flat, and waits.
import * as T from 'three'
import { dashes, readBorder, rings, within, type LineData } from '@/engine/border'
import { TAU } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import data from './counties.json'
import borders from './lines.json'

type County = keyof typeof data
/** Roughly the colour of the county on its own map. Neighbours have to differ. */
const LOOK: Record<County, string> = {
  norrbotten: '#d9e4e4', vasterbotten: '#e3d3e2', jamtland: '#c09a3e', vasternorrland: '#4a8f6d', gavleborg: '#c4d8ea', dalarna: '#5f9a46', varmland: '#a8803a', uppsala: '#cdbd5c', stockholm: '#6fa88a', vastmanland: '#86b050', orebro: '#7fb58a',
  sodermanland: '#a99fc4', ostergotland: '#cdc264', 'vastra-gotaland': '#7db356', jonkoping: '#8fb0a4', kronoberg: '#5f9450', kalmar: '#c2bd5e', gotland: '#cfc387', blekinge: '#5a9f6c', halland: '#dcc493', skane: '#e2cd5a',
}
const NAMES = Object.keys(data) as County[]

/** `built` are the counties that have a page: the folders, not a list. */
export function counties(spot: (lat: number, lon: number) => T.Vector3, built: { has(name: string): boolean }) {
  const at = (lat: number, lon: number): P2 => { const v = spot(lat, lon); return [v.x, v.z] }
  const all = NAMES.map((name) => rings(data[name], at).map((ring) => { const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]); return { ring, box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)] } }))
  const inside = (x: number, z: number) => all.findIndex((c) => c.some(({ ring, box: b }) => x > b[0] && x < b[1] && z > b[2] && z < b[3] && within(ring, x, z)))
  const known = new Map<string, County | undefined>()
  /** Which county a spot is in. What the coarse map has too much belongs to whoever is nearest. */
  const of = (x: number, z: number) => {
    const key = `${x.toFixed(2)},${z.toFixed(2)}`; if (known.has(key)) return known.get(key)
    let i = inside(x, z)
    for (let r = 0.08; i < 0 && r < 1; r += 0.12) for (let k = 0; i < 0 && k < 10; k++) i = inside(x + Math.cos((k / 10) * TAU) * r, z + Math.sin((k / 10) * TAU) * r)
    const c = i < 0 ? undefined : NAMES[i]; known.set(key, c); return c
  }
  const open = (x: number, z: number) => { const c = of(x, z); return !!c && built.has(c) }, paint = new T.Color(), mix = new T.Color()
  return {
    of, /** Is this spot in colour? */ open,
    tint(ground: string, x: number, z: number, much: number) { const c = of(x, z); return c ? `#${paint.set(ground).lerp(mix.set(LOOK[c]), much).getHexString()}` : ground },
    draw(kit: Kit, parent: T.Object3D, height: (x: number, z: number) => number) {
      const line = (p: number[]) => Array.from({ length: p.length / 2 }, (_, i) => at(p[i * 2], p[i * 2 + 1])), dry = (x: number, z: number) => height(x, z) > 0
      const lines = (borders as LineData).filter(([, b]) => b !== 'abroad'), lit = ([a, b]: LineData[number]) => built.has(a) || built.has(b)
      dashes(kit, parent, lines.filter((l) => !lit(l)).map((l) => line(l[2])), height, { color: '#939884', wide: 0.035, dash: 0.14, gap: 0.16, lift: 0.02, inside: dry })
      dashes(kit, parent, lines.filter(lit).map((l) => line(l[2])), height, { dash: 0.2, gap: 0.15, wide: 0.05, lift: 0.04, inside: dry })
      // Towards Norway and Finland a county draws its own line.
      for (const name of NAMES) if (built.has(name)) readBorder(data[name], { at, height }, 0.16).draw(kit, parent, { dash: 0.2, gap: 0.15, wide: 0.05, lift: 0.04, inside: (x, z) => { for (let k = 0; k < 8; k++) { const j = inside(x + Math.cos((k / 8) * TAU) * 0.2, z + Math.sin((k / 8) * TAU) * 0.2); if (j >= 0 && NAMES[j] !== name) return false } return true } })
    },
  }
}

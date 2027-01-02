// What the shows inside the moat share: the people of the city and of Haga, and a few ways of putting things down.
import type { Kit } from '@/engine/kit'
import type * as T from 'three'
import type { Stage as City } from '../stage'
import type { Ground } from './land'

export { P, V, calm, cast, cheer, reach, show, steps, stroll, swing, type Cast, type Cue, type Key } from '../haga/stage'
export type Stage = City & { ground: Ground }
/** The highest ground under something this wide, so that no corner of it is buried. */
export const level = (ground: Ground, x: number, z: number, w = 0, d = 0) => Math.max(...[[0, 0], [w, d], [-w, d], [w, -d], [-w, -d]].map(([a, b]) => ground(x + a, z + b)))
/** A wall that looks along +z, with windows in rows: [how high up, how high they are]. */
export const panes = (kit: Kit, p: T.Object3D, w: number, z: number, rows: [y: number, h: number][], n: number, wide: number, trim: string) => { for (const [j, [y, h]] of rows.entries()) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w; kit.box(p, trim, wide + 0.022, h + 0.024, 0.012, x, y - 0.012, z); kit.box(p, (i * 7 + j * 3) % 5 < 3 ? kit.window : kit.windowOff, wide, h, 0.02, x, y, z) } }
/** The boats in the moat keep away while somebody jumps out of it: 0 is as usual, 1 is gone. */
export const busy = { fish: 0 }

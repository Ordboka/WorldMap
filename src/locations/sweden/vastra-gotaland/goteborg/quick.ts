// What makes the big cities quick: streets and plots that answer at once, and trees with fewer corners.
import * as T from 'three'
import { lerp, ramp } from '@/engine/ease'
import type { Ways } from '@/locations/norway/buskerud/kongsberg/ways'

/** Points in squares of half a unit, so that whoever looks for the nearest one need not ask all of them. `visit` gets the squares around a spot, ring after ring, until it says how far is far enough. */
export function nearby<Q extends { x: number; z: number }>(all: Q[]) {
  const S = 0.5, WIDE = 400, key = (i: number, j: number) => (i + WIDE / 2) * WIDE + j + WIDE / 2, cells: (Q[] | undefined)[] = new Array(WIDE * WIDE).fill(undefined); for (const q of all) (cells[key(Math.floor(q.x / S), Math.floor(q.z / S))] ??= []).push(q)
  return (x: number, z: number, visit: (q: Q) => void, enough: () => number) => { const u = Math.floor(x / S), v = Math.floor(z / S); for (let k = 0; k < 90 && (k - 1) * S <= enough(); k++) for (let i = u - k; i <= u + k; i++) for (let j = v - k; j <= v + k; j += i === u - k || i === u + k ? 1 : 2 * k) { const own = cells[key(i, j)]; if (own) for (const q of own) visit(q) } }
}

/** The same answers from the streets, sooner: there can be four thousand points in them. */
export function quick(w: Ways): Ways {
  const HALF = Math.max(...w.all.map((o) => o.half)), look = nearby(w.all.flatMap((way, nr) => way.dots.map((q, i) => ({ x: q.x, z: q.z, q, way, nr, i }))))
  const near: Ways['near'] = (x, z, only = () => true) => { let d = 99, dir = 0; look(x, z, ({ q, way }) => { const e = Math.hypot(q.x - x, q.z - z) - way.half; if (e < d && only(way)) { d = e; dir = Math.atan2(q.x - x, q.z - z) } }, () => d + HALF); return { d, dir } }
  const bed: Ways['bed'] = (x, z, y) => {
    const best = new Map<number, { e: number; i: number; to: number; half: number }>(); look(x, z, ({ q, way, nr, i }) => { const e = Math.hypot(q.x - x, q.z - z), b = best.get(nr); if (!q.open && e < (b?.e ?? way.half + 1.05) + (b && i < b.i ? 1e-12 : 0)) best.set(nr, { e, i, to: q.y, half: way.half }) }, () => HALF + 1.05)
    for (const { d, to } of [...best].sort((a, b) => a[0] - b[0]).map(([, b]) => ({ d: b.e - b.half, to: b.to })).sort((a, b) => b.d - a.d)) y = lerp(to - 0.05, y, ramp(d, 0.33, 1.05))
    return y
  }
  return { ...w, near, bed }
}

/** `pave` lifts the streets a little where the ground is in the way. This puts them back as they were, so that the next visit finds the same ground as the first. */
export function laid(w: Ways) { const was = w.all.map((o) => o.dots.map((q) => q.y)); return () => w.all.forEach((o, i) => o.dots.forEach((q, k) => { q.y = was[i][k] })) }

type Plot = [x: number, z: number, halfWidth: number, halfDepth: number]
/** Is this spot, or anything within `r` of it, on one of the plots? Only the ones in the same square are asked. */
export function plots(all: Plot[]) {
  const FAR = 0.3, cells = new Map<number, Plot[]>(), key = (i: number, j: number) => (i + 500) * 1000 + j + 500
  for (const p of all) for (let i = Math.floor(p[0] - p[2] - FAR); i <= Math.floor(p[0] + p[2] + FAR); i++) for (let j = Math.floor(p[1] - p[3] - FAR); j <= Math.floor(p[1] + p[3] + FAR); j++) { const k = key(i, j); cells.get(k)?.push(p) ?? cells.set(k, [p]) }
  return (x: number, z: number, r: number) => { for (const [a, b, w, d] of r > FAR ? all : cells.get(key(Math.floor(x), Math.floor(z))) ?? []) if (Math.abs(x - a) < w + r && Math.abs(z - b) < d + r) return true; return false }
}

const CROWN = new T.SphereGeometry(1, 12, 9)
/** A tree as small as a fingernail needs no more corners than this. */
export const leafy = <O extends T.Object3D>(tree: O) => { for (const o of tree.children) if (o instanceof T.Mesh && o.geometry.attributes.position.count > 200) o.geometry = CROWN; return tree }

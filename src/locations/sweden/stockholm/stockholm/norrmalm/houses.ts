// Nine hundred real houses, drawn from their outlines on the map. Each is a wall, a roof and some windows, and all of them together are six meshes.
import * as T from 'three'
import { dice, lerp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { ground } from './ground'
import plan from './plan.json'

const WALLS = ['#ecd9ac', '#e0b680', '#f0e6cf', '#d9a07c', '#e7c79a', '#d8cfbd', '#c98f6e', '#eddcc0', '#cdb79a', '#e4bf74'], TIN = ['#4b5058', '#5c6660', '#7c8a84', '#6a5a55', '#6fa08c', '#84503f'], BARE = ['#dfe3e2', '#cfd6d8', '#e6e0d4', '#c4ccd0']
type V = [number, number]

export function houses(kit: Kit, root: T.Object3D) {
  const wall = { p: [] as number[], c: [] as number[] }, roof = { p: [] as number[], c: [] as number[] }, bright: number[] = [], dark: number[] = [], c = new T.Color()
  const quad = (to: number[], a: V, b: V, y0: number, y1: number, a2 = a, b2 = b) => to.push(a[0], y0, a[1], b[0], y0, b[1], a2[0], y1, a2[1], a2[0], y1, a2[1], b[0], y0, b[1], b2[0], y1, b2[1])
  const dye = (to: { p: number[]; c: number[] }, color: string, k = 1) => { c.set(color).multiplyScalar(k); while (to.c.length < to.p.length) to.c.push(c.r, c.g, c.b) }
  ;(plan.houses as (number | string)[][]).forEach(([levels, open, ...flat], nr) => {
    let p = Array.from({ length: flat.length / 2 }, (_, i): V => [(flat[i * 2] as number) / 100, (flat[i * 2 + 1] as number) / 100]), sees = [...(open as string)]
    let A = 0, round = 0, low = 9; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % p.length]; A += (x * v - u * z) / 2; round += Math.hypot(u - x, v - z); low = Math.min(low, ground(x, z)) })
    // Anticlockwise from above, so that a wall faces the street.
    if (A > 0) { p.reverse(); sees.reverse(); sees.push(sees.shift()!) ; A = -A }
    A = -A
    const d = dice(nr, 7), floors = Math.min(11, (levels as number) || (A < 0.12 ? 4 : 5) + Math.round(d * 1.6)), modern = A > 0.95 || floors > 7, step = 0.073, h = floors * step + 0.03 + 0.02 * dice(nr, 8), base = low - 0.06, top = low + h, n = p.length
    const paint = modern ? BARE[Math.floor(d * 4)] : WALLS[Math.floor(dice(nr, 2) * 10)]
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n]; quad(wall.p, a, b, base, top)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (sees[i] !== '1' || l < 0.11) continue
      const gap = modern ? 0.15 : 0.118, m = Math.max(1, Math.floor((l - 0.03) / gap)), nx = -(b[1] - a[1]) / l * 0.006, nz = (b[0] - a[0]) / l * 0.006, w = (modern ? 0.115 : 0.055) / l / 2
      for (let f = 0; f < floors; f++) for (let k = 0; k < m; k++) { const u = (k + 0.5) / m, y = low + 0.03 + f * step, at = (q: number): V => [lerp(a[0], b[0], q) + nx, lerp(a[1], b[1], q) + nz]; quad(dice(nr * 31 + f * 7 + i, k) > 0.4 ? bright : dark, at(u - w), at(u + w), y, y + (modern ? 0.032 : f ? 0.045 : 0.052)) }
    }
    dye(wall, paint)
    // The roof leans in a little, and is flat on top.
    const inn = modern ? 0.02 : Math.min(0.1, (A / round) * 0.75), up = modern ? 0.02 : 0.05 + 0.03 * d, q = p.map((b, i): V => {
      const a = p[(i + n - 1) % n], e = p[(i + 1) % n], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1, n1: V = [(b[1] - a[1]) / l1, -(b[0] - a[0]) / l1], n2: V = [(e[1] - b[1]) / l2, -(e[0] - b[0]) / l2], k = inn / Math.max(0.45, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k] })
    const tin = modern ? ['#b9bec0', '#a7adb0', '#c9c4b8'][Math.floor(d * 3)] : TIN[Math.floor(dice(nr, 3) * 6)]
    for (let i = 0; i < n; i++) quad(roof.p, p[i], p[(i + 1) % n], top, top + up, q[i], q[(i + 1) % n])
    dye(roof, tin)
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(q.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, e] = [q[i], q[j], q[k]], s = (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]); for (const v of s > 0 ? [a, e, b] : [a, b, e]) roof.p.push(v[0], top + up, v[1]) }
    dye(roof, tin, 1.13)
    // A chimney, or what hums on top of an office.
    if (A > 0.1 && dice(nr, 11) > 0.35) { const x = q.reduce((s, v) => s + v[0], 0) / n, z = q.reduce((s, v) => s + v[1], 0) / n, w = modern ? 0.1 : 0.03, t = modern ? 0.05 : 0.07, g: V[] = [[x - w, z - w], [x - w, z + w], [x + w, z + w], [x + w, z - w]]; if (within(q, x, z)) { for (let i = 0; i < 4; i++) quad(wall.p, g[i], g[(i + 1) % 4], top + up - 0.01, top + up + t); wall.p.push(g[0][0], top + up + t, g[0][1], g[1][0], top + up + t, g[1][1], g[2][0], top + up + t, g[2][1], g[0][0], top + up + t, g[0][1], g[2][0], top + up + t, g[2][1], g[3][0], top + up + t, g[3][1]); dye(wall, modern ? '#aab0b2' : '#a9644c') } }
  })
  kit.mesh(root, kit.colored(wall.p, wall.c), '#ffffff'); kit.mesh(root, kit.colored(roof.p, roof.c), '#ffffff')
  for (const [pos, c] of [[bright, kit.window], [dark, kit.windowOff]] as const) { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); kit.mesh(root, b, c) }
}
const within = (p: V[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
/** Is there a house here, or within `r`? */
export const housed = (x: number, z: number, r = 0.07) => (plan.houses as (number | string)[][]).some(([, , ...f]) => {
  const q = f as number[]; if (Math.abs(q[0] / 100 - x) > 3 || Math.abs(q[1] / 100 - z) > 3) return false
  const p = Array.from({ length: q.length / 2 }, (_, i): V => [q[i * 2] / 100, q[i * 2 + 1] / 100]); return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([a, b]) => within(p, x + a, z + b))
})

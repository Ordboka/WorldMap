// A roof is wider than its house. This keeps the roofs of neighbours out of each other.

/** Middle, half length and width, and which way it is turned: along +x of the house, and along +z. */
interface Roof { x: number; z: number; w: number; d: number; c: number; s: number }
const reach = (r: Roof, a: number, b: number) => Math.abs(r.c * a - r.s * b) * r.w + Math.abs(r.s * a + r.c * b) * r.d
const apart = (p: Roof, q: Roof) => [[p.c, -p.s], [p.s, p.c], [q.c, -q.s], [q.s, q.c]].some(([a, b]) => Math.abs((p.x - q.x) * a + (p.z - q.z) * b) > reach(p, a, b) + reach(q, a, b) - 0.005)
/** Ask with the same `w`, `d` and `turn` that `kit.house` or `home` will get, or `kit.block` with `flat`. Snow makes roofs thicker, so then `over` is about 0.24. If there is room, the place is taken from then on. */
export function eaves(over = 0.18) {
  const all: Roof[] = []
  return (x: number, z: number, w: number, d: number, turn: number, flat = false) => {
    const r: Roof = { x, z, w: (w + (flat ? 0.07 : over)) / 2, d: (d + (flat ? 0.07 : 0.14)) / 2, c: Math.cos(turn), s: Math.sin(turn) }
    return all.every((o) => apart(r, o)) && !!all.push(r)
  }
}

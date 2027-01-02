// The things of Mora: a church and its belfry, a painter's house, a finish line, long boats, clocks with a figure, and white cows.
// Church, belfry, Zorngården, the Zorn museum, the finish and a Mora clock were drawn from photographs. The boat follows the sizes in https://sv.wikipedia.org/wiki/Kyrkbåt.
import * as T from 'three'
import { TAU, lerp, part, ramp } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import { BLUE, FALU, WHITE, YELLOW, doll, limb } from '../../shared'

type P = T.Object3D
export const TAR = '#46332a', COPPER = '#6f9f94', WOOD = '#d9b483', BRICK = '#b4573d'
/** A pitched roof along x, `w` long and `d` deep, `up` high, that starts at `y`. */
export function roof(kit: Kit, g: P, c: string, w: number, d: number, y: number, up: number, x = 0, z = 0) { const m = kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [0, up]], w, x, y, z); m.rotation.y = Math.PI / 2; return m }

/** Mora church. The tower is in the west (-x): plaster below, brick above, and a spire like a needle. */
export function church(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#efcda6', dark = '#4b5355'
  kit.box(g, '#a59d90', 1.36, 0.06, 0.6, 0.14, -0.03, 0); kit.box(g, wall, 1.3, 0.42, 0.54, 0.14, 0, 0); roof(kit, g, COPPER, 1.36, 0.64, 0.42, 0.34, 0.14)
  // The end of the choir has three sides.
  { const e = kit.disk(g, wall, 0.27, 0.42, 0.79, 0, 0, 0.27, 8); e.rotation.y = TAU / 16; const r = kit.cone(g, COPPER, 0.35, 0.33, 0.79, 0.42, 0, 8); r.rotation.y = TAU / 16 }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { kit.box(g, WHITE, 0.13, 0.27, 0.02, -0.22 + i * 0.26, 0.09, s * 0.272); kit.box(g, kit.window, 0.09, 0.2, 0.03, -0.22 + i * 0.26, 0.11, s * 0.274); kit.ball(g, kit.window, 0.045, -0.22 + i * 0.26, 0.31, s * 0.274, 0.05, 0.014) }
  { const e = kit.group(g, 0.32, 0, 0.36); kit.box(e, wall, 0.24, 0.24, 0.24); const r = kit.cut(e, COPPER, [[-0.16, 0], [0.16, 0], [0, 0.15]], 0.28, 0, 0.24, 0); r.name = 'porch'; kit.box(e, '#5b3a2a', 0.1, 0.16, 0.02, 0, 0, 0.122) }
  const t = kit.group(g, -0.68, 0, 0)
  kit.box(t, '#a59d90', 0.46, 0.06, 0.46, 0, -0.03, 0); kit.box(t, wall, 0.42, 0.5, 0.42); kit.box(t, BRICK, 0.4, 0.4, 0.4, 0, 0.5, 0); kit.box(t, WHITE, 0.43, 0.035, 0.43, 0, 0.88, 0); kit.box(t, WHITE, 0.415, 0.02, 0.415, 0, 0.66, 0)
  for (const a of [0, 1, 2, 3]) { const s = kit.group(t); s.rotation.y = (a * Math.PI) / 2; for (const x of [-0.08, 0.08]) kit.box(s, '#2b2420', 0.07, 0.14, 0.02, x, 0.71, 0.2) }
  kit.box(t, '#5b3a2a', 0.02, 0.2, 0.13, -0.212, 0, 0)
  const cap = kit.disk(t, dark, 0.31, 0.14, 0, 0.91, 0, 0.15, 4); cap.rotation.y = Math.PI / 4
  kit.disk(t, dark, 0.14, 0.22, 0, 1.04, 0, 0.13, 8)
  for (const a of [0, 1, 2, 3]) { const s = kit.group(t); s.rotation.y = (a * Math.PI) / 2; const f = kit.disk(s, '#fff8e6', 0.062, 0.014, 0, 1.15, 0.125, 0.062, 16); f.rotation.x = Math.PI / 2; kit.box(s, '#1d2026', 0.009, 0.045, 0.006, 0, 1.15, 0.142); const h = kit.box(s, '#1d2026', 0.009, 0.035, 0.006, 0, 1.15, 0.142); h.rotation.z = -1.9 }
  kit.disk(t, dark, 0.17, 0.03, 0, 1.26, 0, 0.17, 8); kit.disk(t, dark, 0.085, 0.12, 0, 1.29, 0, 0.085, 8); kit.disk(t, dark, 0.13, 0.05, 0, 1.4, 0, 0.09, 8); kit.cone(t, dark, 0.09, 0.78, 0, 1.44, 0, 8); kit.ball(t, YELLOW, 0.02, 0, 2.22, 0); kit.rod(t, YELLOW, [0, 2.22, 0], [0, 2.33, 0], 0.006); kit.rod(t, YELLOW, [-0.035, 2.29, 0], [0.035, 2.29, 0], 0.006)
  return g
}
/** The belfry of 1673: dark red shingles, wide at the foot, propped up on all sides, with a green hat. */
export function belfry(kit: Kit, p: P) {
  const g = kit.group(p), red = '#7f3029', deep = '#6a2722', box4 = (c: string, r: number, h: number, y: number, top: number) => { const m = kit.disk(g, c, r * Math.SQRT2, h, 0, y, 0, top * Math.SQRT2, 4); m.rotation.y = Math.PI / 4; return m }
  box4('#9a948a', 0.31, 0.04, -0.01, 0.31); box4(red, 0.27, 0.56, 0.03, 0.19); box4(deep, 0.24, 0.035, 0.57, 0.24); box4(red, 0.16, 0.05, 0.6, 0.16)
  for (const a of [0, 1, 2, 3]) { const s = kit.group(g); s.rotation.y = (a * Math.PI) / 2; for (const x of [-0.17, 0.17]) kit.rod(s, deep, [x * 1.1, 0, 0.35], [x * 0.95, 0.4, 0.215], 0.028); for (const x of [-0.13, 0, 0.13]) kit.box(s, deep, 0.03, 0.17, 0.03, x, 0.64, 0.13); kit.box(s, '#3a2622', 0.1, 0.16, 0.02, 0, 0.03, 0.262) }
  kit.lathe(g, '#8f7a3e', [[0.07, 0], [0.055, 0.03], [0.04, 0.1], [0, 0.12]], 0, 0.66, 0, 12)
  box4('#4f7f74', 0.23, 0.14, 0.8, 0.08); box4(deep, 0.065, 0.1, 0.93, 0.065); box4('#4f7f74', 0.12, 0.26, 1.02, 0.006); kit.rod(g, YELLOW, [0, 1.26, 0], [0, 1.38, 0], 0.007); kit.box(g, YELLOW, 0.06, 0.03, 0.006, 0.02, 1.35, 0)
  return g
}
/** Zorngården: tarred timber under shingles, and one yellow gable in the middle. The garden is on its long side (+z). */
export function zornHouse(kit: Kit, p: P) {
  const g = kit.group(p), dark = '#4c382c', shingle = '#6d6258', ochre = '#dfb652'
  kit.box(g, '#8f8a80', 1.56, 0.06, 0.56, 0, -0.03, 0)
  for (let i = 0; i < 6; i++) kit.box(g, i % 2 ? dark : '#543f31', 1.5, 0.073, 0.5, 0, 0.03 + i * 0.072, 0)
  roof(kit, g, shingle, 1.66, 0.66, 0.46, 0.34); kit.box(g, '#7d7166', 1.68, 0.03, 0.04, 0, 0.79, 0)
  // The gable: yellow boards, a brown window and dark barge boards.
  { const y = kit.group(g, 0.02, 0, 0.14); kit.cut(y, ochre, [[-0.22, 0], [0.22, 0], [0.22, 0.52], [0, 0.84], [-0.22, 0.52]], 0.34); for (const s of [-1, 1]) { const b = kit.box(y, shingle, 0.44, 0.04, 0.4, s * 0.125, 0.665, 0); b.rotation.z = -s * 0.97 } kit.box(y, '#5b3a22', 0.17, 0.17, 0.03, 0, 0.42, 0.166); kit.box(y, kit.window, 0.13, 0.13, 0.04, 0, 0.44, 0.166); const awn = kit.box(y, shingle, 0.34, 0.025, 0.16, 0, 0.3, 0.23); awn.rotation.x = 0.35; for (const s of [-1, 1]) kit.rod(y, '#5b3a22', [s * 0.14, 0, 0.28], [s * 0.14, 0.28, 0.28], 0.012); kit.box(y, '#5b3a22', 0.12, 0.22, 0.03, 0, 0.02, 0.166) }
  for (const x of [-0.62, -0.38, 0.44, 0.66]) { kit.box(g, ochre, 0.15, 0.17, 0.02, x, 0.15, 0.252); kit.box(g, kit.window, 0.11, 0.13, 0.03, x, 0.17, 0.252); kit.box(g, ochre, 0.15, 0.17, 0.02, x, 0.15, -0.252); kit.box(g, kit.window, 0.11, 0.13, 0.03, x, 0.17, -0.252) }
  for (const x of [-0.5, 0.52]) kit.box(g, '#8f5a48', 0.12, 0.24, 0.12, x, 0.66, -0.05)
  // The hall to the west stands across, higher than the rest.
  { const h = kit.group(g, -0.98, 0, -0.03); kit.box(h, '#8f8a80', 0.54, 0.05, 0.84, 0, -0.03, 0); for (let i = 0; i < 7; i++) kit.box(h, i % 2 ? '#3f2e25' : dark, 0.5, 0.073, 0.8, 0, 0.02 + i * 0.072, 0); kit.cut(h, '#3f2e25', [[-0.25, 0], [0.25, 0], [0, 0.36]], 0.8, 0, 0.52, 0); for (const s of [-1, 1]) { const b = kit.box(h, shingle, 0.5, 0.045, 0.92, s * 0.155, 0.69, 0); b.rotation.z = -s * 0.95 } kit.box(h, ochre, 0.18, 0.28, 0.02, 0, 0.2, 0.402); kit.box(h, kit.window, 0.14, 0.24, 0.03, 0, 0.22, 0.402) }
  return g
}
/** An old log house of the parish: grey or tarred logs that cross at the corners, and turf or shingles on top. */
export function logHouse(kit: Kit, p: P, w = 0.5, d = 0.4, h = 0.22, { wall = '#6e5140', top = '#7d7166', high = false } = {}) {
  const g = kit.group(p), n = Math.round(h / 0.055), y = high ? 0.12 : 0
  if (high) for (const a of [-1, 1]) for (const b of [-1, 1]) { kit.disk(g, '#5a4234', 0.022, 0.1, a * w * 0.38, 0, b * d * 0.36, 0.022, 6); kit.disk(g, '#a59d90', 0.05, 0.02, a * w * 0.38, 0.1, b * d * 0.36, 0.05, 8) }
  for (let i = 0; i < n; i++) { const c = i % 2 ? wall : '#5f4536'; kit.box(g, c, w, 0.056, d, 0, y + i * 0.055, 0); for (const s of [-1, 1]) kit.box(g, '#8a6a50', w + 0.07, 0.034, 0.034, 0, y + 0.01 + i * 0.055, s * (d / 2 - 0.03)) }
  roof(kit, g, top, w + 0.14, d + 0.18, y + n * 0.055, d * 0.52); kit.box(g, '#3a2a22', 0.09, Math.min(0.17, h * 0.8), 0.02, -w * 0.2, y, d / 2); kit.box(g, kit.window, 0.08, 0.07, 0.02, w * 0.22, y + h * 0.4, d / 2)
  return g
}
/** The Zorn Museum: brick of 1939, long and calm, with white windows and tiles. */
export function museum(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#b7afa2', 0.98, 0.05, 0.46, 0, -0.02, 0); kit.box(g, BRICK, 0.94, 0.38, 0.42); roof(kit, g, '#b65a3a', 1, 0.5, 0.38, 0.2); kit.disk(g, '#4f7f74', 0.05, 0.1, 0, 0.55, 0, 0.04, 8)
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) for (const [y, h] of [[0.06, 0.08], [0.21, 0.12]]) { kit.box(g, WHITE, 0.075, h + 0.02, 0.015, -0.39 + i * 0.13, y - 0.01, s * 0.212); kit.box(g, kit.window, 0.055, h, 0.022, -0.39 + i * 0.13, y, s * 0.212) }
  kit.box(g, '#5b4a3a', 0.09, 0.17, 0.02, -0.39, 0, 0.214); return g
}
/** The finish of Vasaloppet. Whoever comes home reads it from the front (+z). */
export function portal(kit: Kit, p: P) {
  const g = kit.group(p), red = '#a8362c'
  for (const s of [-1, 1]) { kit.box(g, '#8f8a80', 0.2, 0.03, 0.2, s * 0.62, 0, 0); kit.box(g, red, 0.15, 0.8, 0.15, s * 0.62, 0.02, 0); kit.box(g, '#7a261f', 0.19, 0.03, 0.19, s * 0.62, 0.82, 0); const h = kit.cone(g, '#4b4340', 0.15, 0.09, s * 0.62, 0.85, 0, 4); h.rotation.y = Math.PI / 4 }
  kit.box(g, WHITE, 1.14, 0.26, 0.05, 0, 0.54, 0); kit.box(g, red, 1.14, 0.022, 0.06, 0, 0.8, 0); kit.box(g, red, 1.14, 0.022, 0.06, 0, 0.52, 0)
  for (const s of [-1, 1]) {
    const f = kit.group(g, 0, 0, 0); if (s < 0) f.rotation.y = Math.PI
    kit.sign(f, 'I fäders spår', 0.092, 0, 0.725, 0.028, { bg: WHITE, ink: '#a8362c', font: '700 104px "IM Fell English", Georgia, serif' }); kit.sign(f, 'för framtids segrar', 0.076, 0, 0.61, 0.028, { bg: WHITE, ink: '#a8362c', font: '700 104px "IM Fell English", Georgia, serif' })
    for (const x of [-0.47, 0.47]) { const w = kit.ring(f, '#3f7a45', 0.062, 0.016, x, 0.67, 0.034); w.name = 'wreath'; kit.ball(f, YELLOW, 0.014, x, 0.612, 0.05) }
  }
  return g
}
/** Slim, sharp at both ends, and as long as a bus: a church boat. Points along +x, and is rowed by `pairs` of people who see where they have been. */
export function churchBoat(kit: Kit, p: P, pairs: number, len: number, coats: string[], { seats = pairs, tar = '#5b3d2a' } = {}) {
  const g = kit.live(p), a = len / 2, b = 0.075 + len * 0.018, out = (k: number, up: number): P2[] => [[-a * up, 0], [-a * 0.72, -b * 0.72 * k], [0, -b * k], [a * 0.72, -b * 0.72 * k], [a * up, 0], [a * 0.72, b * 0.72 * k], [0, b * k], [-a * 0.72, b * 0.72 * k]]
  kit.area(g, tar, out(0.7, 0.9), { y: -0.06, h: 0.07 }).name = 'hull'; kit.area(g, '#6f4b33', out(0.92, 0.97), { y: 0, h: 0.045 }); kit.area(g, '#3a2920', out(0.74, 0.9), { y: 0.04, h: 0.008 })
  for (const s of [-1, 1]) { kit.tube(g, '#7d583c', [[-a * 1.04, 0.17, 0], [-a * 0.7, 0.075, s * b * 0.68], [0, 0.055, s * b * 0.95], [a * 0.7, 0.075, s * b * 0.68], [a * 1.04, 0.17, 0]], 0.014); kit.tube(g, tar, [[s * a * 0.88, 0.0, 0], [s * a * 1.0, 0.1, 0], [s * a * 1.05, 0.2, 0]], 0.018) }
  const crew = kit.live(g), oars = [-1, 1].map((s) => kit.live(g, 0, 0.09, s * b * 0.9)), gap = (len * 0.78) / pairs
  for (let i = 0; i < pairs; i++) {
    const x = -len * 0.36 + gap * (i + 0.5); kit.box(g, '#8a6446', 0.035, 0.014, b * 1.6, x, 0.055, 0)
    for (const [k, s] of [-1, 1].entries()) {
      if (i < seats) { const c = coats[(i * 2 + k) % coats.length], m = kit.group(crew, x, 0.02, s * b * 0.42); m.rotation.y = -Math.PI / 2; m.scale.setScalar(0.34); kit.lathe(m, c, [[0, 0], [0.105, 0], [0.1, 0.11], [0.075, 0.21], [0, 0.24]], 0, 0.1, 0, 8); kit.ball(m, '#f0c09a', 0.09, 0, 0.43, 0); (i + k) % 3 === 1 ? kit.ball(m, WHITE, 0.1, 0, 0.455, -0.02, 0.085) : (kit.disk(m, '#23232b', 0.085, 0.07, 0, 0.485, 0), kit.disk(m, '#23232b', 0.13, 0.018, 0, 0.485, 0)); for (const q of [-1, 1]) kit.rod(m, c, [q * 0.085, 0.32, 0], [q * 0.05, 0.24, 0.17], 0.03) }
      kit.rod(oars[k], '#d9b483', [x - 0.03, 0.015, -s * b * 0.5], [x + 0.02, -0.075, s * (0.24 + b * 0.6)], 0.006); kit.box(oars[k], '#e6c698', 0.026, 0.05, 0.09, x + 0.017, -0.115, s * (0.24 + b * 0.55))
    }
  }
  /** One stroke for every 2π: in the water on the way back, in the air on the way forward. */
  const row = (k: number) => { const u = Math.cos(k), lift = Math.max(0, Math.sin(k)); oars.forEach((o, i) => { o.position.x = 0.055 * u; o.rotation.x = (i ? -1 : 1) * 0.2 * lift }); crew.position.x = 0.028 * u }
  row(0); return Object.assign(g, { row, crew, wide: b })
}
/** The Gustaf Wasa, white, on Siljan since 1876. Points along +x. */
export function lakeSteamer(kit: Kit, p: P) {
  const g = kit.live(p); g.name = 'vehicle gustaf wasa'; const o = kit.group(g), S: P2[] = [[-0.55, -0.06], [-0.45, -0.115], [0.2, -0.115], [0.42, -0.06], [0.58, 0], [0.42, 0.06], [0.2, 0.115], [-0.45, 0.115], [-0.55, 0.06]]
  kit.area(o, '#2b3440', S.map(([x, z]) => [x * 0.97, z * 0.93]), { y: -0.06, h: 0.06, soft: false }).name = 'hull'; kit.area(o, WHITE, S, { y: 0, h: 0.09, soft: false }); kit.area(o, '#c9995c', S.map(([x, z]) => [x * 0.95, z * 0.9]), { y: 0.09, h: 0.006, soft: false })
  kit.box(o, WHITE, 0.62, 0.095, 0.17, -0.08, 0.09, 0); for (let i = 0; i < 7; i++) kit.box(o, kit.window, 0.05, 0.045, 0.176, -0.34 + i * 0.085, 0.12, 0); kit.box(o, '#b98a52', 0.78, 0.012, 0.205, -0.1, 0.185, 0)
  kit.box(o, '#8a5a34', 0.12, 0.09, 0.12, 0.17, 0.197, 0); kit.box(o, kit.window, 0.124, 0.04, 0.1, 0.17, 0.23, 0); kit.box(o, WHITE, 0.15, 0.012, 0.15, 0.17, 0.287, 0); kit.box(o, '#f4efe0', 0.34, 0.01, 0.17, -0.27, 0.29, 0); for (const x of [-0.42, -0.12]) for (const z of [-0.075, 0.075]) kit.rod(o, WHITE, [x, 0.195, z], [x, 0.29, z], 0.005)
  kit.disk(o, '#e8d9b0', 0.034, 0.2, 0.03, 0.19, 0, 0.032, 12); kit.disk(o, '#23262e', 0.034, 0.04, 0.03, 0.385, 0, 0.034, 12); kit.rod(o, '#b98a52', [0.36, 0.09, 0], [0.35, 0.44, 0], 0.007)
  kit.rod(o, '#e8e2d4', [-0.52, 0.09, 0], [-0.57, 0.27, 0], 0.005); kit.box(o, BLUE, 0.1, 0.062, 0.005, -0.62, 0.2, 0); kit.box(o, YELLOW, 0.1, 0.013, 0.007, -0.62, 0.224, 0); kit.box(o, YELLOW, 0.013, 0.062, 0.007, -0.6, 0.2, 0)
  return g
}
const FIGURES: { w: number; h: number; paint: string; edge: string; line: [number, number][] }[] = [
  // Straight and thin.
  { w: 0.07, h: 0.62, paint: '#7f97a3', edge: '#e9e4d2', line: [[0.075, 0], [0.075, 0.05], [0.05, 0.07], [0.05, 0.44], [0.07, 0.46]] },
  // The one they call the bride.
  { w: 0.1, h: 0.6, paint: '#f1ecdc', edge: '#c9a24a', line: [[0.1, 0], [0.1, 0.05], [0.075, 0.07], [0.1, 0.14], [0.115, 0.22], [0.095, 0.31], [0.055, 0.385], [0.05, 0.41], [0.08, 0.44]] },
  // Short, square and very pleased with itself.
  { w: 0.1, h: 0.44, paint: '#b8402c', edge: '#f2c230', line: [[0.12, 0], [0.12, 0.05], [0.105, 0.06], [0.105, 0.24], [0.11, 0.29]] },
]
/** What the pedlar carries: a dial, a pendulum and two weights, with nothing on. The dial faces +z. */
export function clockworks(kit: Kit, p: P, size = 1) {
  const g = kit.live(p); g.scale.setScalar(size); kit.box(g, '#8f7a3e', 0.09, 0.09, 0.06, 0, -0.045, -0.04)
  const f = kit.disk(g, '#fffaf0', 0.075, 0.012, 0, 0, 0, 0.075, 20); f.rotation.x = Math.PI / 2; kit.ring(g, '#c9a24a', 0.075, 0.008, 0, 0, 0.012); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.box(g, '#23262e', 0.006, 0.014, 0.004, Math.sin(a) * 0.058, Math.cos(a) * 0.058 - 0.007, 0.013) }
  const hand = [0.045, 0.034].map((l, i) => { const h = kit.live(g, 0, 0, 0.017 + i * 0.003); kit.box(h, '#23262e', 0.008, l, 0.003); return h })
  const swing = kit.live(g, 0, -0.04, -0.012); kit.rod(swing, '#c9a24a', [0, 0, 0], [0, -0.2, 0], 0.004); const bob = kit.disk(swing, '#e2b04a', 0.026, 0.01, 0, -0.21, -0.004, 0.026, 14); bob.rotation.x = Math.PI / 2
  for (const x of [-0.03, 0.03]) { kit.rod(g, '#6b6f78', [x, -0.04, -0.04], [x, -0.12 - (x > 0 ? 0.05 : 0), -0.04], 0.003); kit.disk(g, '#59626f', 0.014, 0.05, x, -0.17 - (x > 0 ? 0.05 : 0), -0.04, 0.014, 8) }
  return Object.assign(g, { hands: (big: number, small: number) => { hand[0].rotation.z = -big; hand[1].rotation.z = -small }, swing: (k: number) => (swing.rotation.z = k) })
}
/** A case for it, made at home: 0 is thin, 1 has a figure, 2 is as wide as it is content. Where the dial goes is `dial` high. */
export function clockCase(kit: Kit, p: P, kind: number, size = 1) {
  const { w, h, paint, edge, line } = FIGURES[kind], g = kit.live(p), D = 0.09; g.scale.setScalar(size)
  const all: [number, number][] = [...line, ...[...line].reverse().map(([x, y]): [number, number] => [-x, y])], smooth = kind === 1 ? new T.SplineCurve(line.slice(2).map(([x, y]) => new T.Vector2(x, y))).getPoints(18).map((v): [number, number] => [v.x, v.y]) : line.slice(2), side = [...line.slice(0, 2), ...smooth], body = kind === 1 ? [...side, ...[...side].reverse().map(([x, y]): [number, number] => [-x, y])] : all
  kit.cut(g, paint, body, D, 0, 0, -0.02); kit.box(g, edge, line[0][0] * 2 + 0.012, 0.018, D + 0.012, 0, 0.045, -0.02)
  // The head is a drum around the dial.
  const y = h - 0.09, head = kit.disk(g, paint, 0.1, D, 0, y, -0.065, 0.1, 24); head.rotation.x = Math.PI / 2; const rim = kit.ring(g, edge, 0.09, 0.012, 0, y, 0.026); rim.name = 'rim'
  if (kind === 1) { for (const [x, u, r] of [[0, 0.115, 0.022], [-0.035, 0.1, 0.017], [0.035, 0.1, 0.017], [0, 0.145, 0.014]]) kit.ball(g, edge, r, x, y + u, -0.02); kit.ring(g, edge, 0.028, 0.006, 0, 0.21, 0.028) } else kit.box(g, edge, kind ? 0.17 : 0.13, 0.022, D + 0.01, 0, y + 0.095, -0.02)
  if (kind === 2) for (const [x, u, c] of [[0, 0.16, '#fff8ea'], [-0.045, 0.12, '#3c8b4c'], [0.045, 0.12, '#3c8b4c'], [-0.045, 0.2, '#2f5a9a'], [0.045, 0.2, '#2f5a9a'], [0, 0.23, '#f2c230'], [0, 0.09, '#f2c230']] as const) { kit.ball(g, c, 0.022, x, u, 0.027, 0.03, 0.008) }
  if (kind === 0) kit.box(g, edge, 0.05, 0.24, 0.006, 0, 0.13, 0.026)
  return Object.assign(g, { dial: y * size, wide: w * size })
}
/** A Swedish Mountain cow: small, white with dark freckles and dark ears, and born without horns. Looks along +x. Drawn after https://www.nordgen.org/our-work/farm-animals/nordic-native-breeds/ */
export function mountainCow(kit: Kit, p: P, i: number, size = 0.62) {
  const g = kit.live(p), dark = i % 3 === 1 ? '#8a4a30' : '#2d2629', coat = '#f7f3ea'; g.scale.setScalar(size)
  kit.ball(g, coat, 0.17, 0.13, 0.4, 0, 0.145, 0.13); kit.ball(g, coat, 0.18, -0.12, 0.4, 0, 0.15, 0.14); kit.ball(g, coat, 0.17, 0, 0.385, 0, 0.14, 0.135); kit.ball(g, '#eeb5a6', 0.06, -0.13, 0.27, 0)
  for (let k = 0; k < 9; k++) { const s = k % 2 ? 1 : -1, u = -0.24 + ((k * 7 + i * 3) % 9) * 0.05, v = 0.36 + ((k * 5 + i) % 4) * 0.035; kit.ball(g, dark, 0.024 + 0.012 * (k % 3), u, v, s * 0.13 * Math.sqrt(Math.max(0.1, 1 - ((v - 0.4) / 0.15) ** 2)), 0.024, 0.014) }
  kit.tube(g, coat, [[-0.29, 0.47, 0], [-0.34, 0.38, 0], [-0.33, 0.2, 0]], 0.012); kit.ball(g, dark, 0.024, -0.33, 0.18, 0, 0.04, 0.024)
  const head = kit.live(g, 0.27, 0.5, 0); kit.rod(head, coat, [-0.08, -0.05, 0], [0.02, 0.02, 0], 0.075); kit.ball(head, coat, 0.1, 0.09, -0.03, 0, 0.07, 0.065).rotation.z = -0.5; kit.ball(head, dark, 0.042, 0.165, -0.075, 0, 0.036, 0.046); for (const s of [-1, 1]) { kit.ball(head, dark, 0.026, 0.02, 0.035, s * 0.09, 0.022, 0.05); kit.ball(head, '#1f1a22', 0.013, 0.1, 0.015, s * 0.055) }
  kit.ring(g, '#7a4a2c', 0.078, 0.01, 0.215, 0.44, 0).rotation.y = Math.PI / 2; kit.disk(g, '#c9a24a', 0.034, 0.05, 0.235, 0.31, 0, 0.022, 8)
  const legs = [[-0.2, -1], [-0.2, 1], [0.17, -1], [0.17, 1]].map(([u, s]) => { const l = kit.live(g, u, 0.29, s * 0.075); kit.rod(l, coat, [0, 0, 0], [0, -0.25, 0], 0.032); kit.box(l, '#3a2f2c', 0.06, 0.035, 0.055, 0.005, -0.29, 0); return l })
  return Object.assign(g, { head, trot: (k: number, amount = 0.45) => legs.forEach((l, n) => (l.rotation.z = Math.sin(k + (n % 3 ? Math.PI : 0)) * amount)) })
}
/** The workshop in Nusnäs: a long yellow and red wooden house. The horse in front of it is from memory. */
export function workshop(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#8f8a80', 1.3, 0.05, 0.5, 0, -0.02, 0); kit.box(g, FALU, 1.26, 0.27, 0.46); roof(kit, g, '#5b5560', 1.36, 0.6, 0.27, 0.24)
  for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(g, WHITE, 0.03, 0.27, 0.03, a * 0.63, 0, b * 0.23); for (let i = 0; i < 5; i++) if (i !== 2) for (const s of [-1, 1]) { kit.box(g, WHITE, 0.15, 0.15, 0.015, -0.46 + i * 0.23, 0.08, s * 0.232); kit.box(g, kit.window, 0.11, 0.11, 0.022, -0.46 + i * 0.23, 0.1, s * 0.232) }
  kit.box(g, WHITE, 0.17, 0.22, 0.015, 0, 0, 0.232); kit.box(g, '#2f5a80', 0.13, 0.2, 0.025, 0, 0, 0.232); return g
}
/** The church on Sollerön: white, with a small tower. From the map and from memory. */
export function islandChurch(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#f6f1e4', 0.62, 0.24, 0.32); roof(kit, g, '#5b5f66', 0.66, 0.4, 0.24, 0.17); kit.box(g, '#f6f1e4', 0.2, 0.46, 0.2, -0.38, 0, 0); kit.box(g, '#e6dcc4', 0.22, 0.02, 0.22, -0.38, 0.45, 0); const r = kit.disk(g, '#4b5355', 0.16, 0.09, -0.38, 0.47, 0, 0.08, 4); r.rotation.y = Math.PI / 4; kit.box(g, '#f6f1e4', 0.09, 0.09, 0.09, -0.38, 0.56, 0); const c = kit.cone(g, '#4b5355', 0.08, 0.14, -0.38, 0.65, 0, 4); c.rotation.y = Math.PI / 4; kit.rod(g, YELLOW, [-0.38, 0.79, 0], [-0.38, 0.87, 0], 0.005)
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) kit.box(g, kit.window, 0.06, 0.13, 0.02, -0.14 + i * 0.18, 0.06, s * 0.16); return g
}
/** Hay on a rack, the way it dries here. Runs along x. */
export function hay(kit: Kit, p: P, len = 0.7) { const g = kit.group(p); for (const x of [-1, 0, 1]) kit.rod(g, '#8a6a4c', [x * len * 0.45, 0, 0], [x * len * 0.45, 0.24, 0], 0.012); for (let i = 0; i < 3; i++) { const b = kit.box(g, ['#a9a55a', '#b7b066', '#9c9a52'][i], len, 0.075, 0.09 - i * 0.012, 0, 0.03 + i * 0.066, 0); b.rotation.y = 0.02 * i } return g }
/** Horses in a row, for a shelf or a lawn. They are the small ones from ../models, drawn simply enough to stand in dozens. */
export const birch = (kit: Kit, p: P, x: number, y: number, z: number, h: number, i: number) => { const g = kit.group(p, x, y, z), c = i % 7 === 0 ? '#e3bb45' : ['#86ad4e', '#94b957', '#7da349', '#a3bd57'][i % 4]; g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.045, 0.5, 0, 0, 0, 0.03, 5); kit.ball(g, c, 0.23, 0, 0.7, 0, 0.36); kit.ball(g, i % 5 === 0 ? '#e3bb45' : c, 0.14, 0.13, 0.52, 0.06, 0.19); return g }
/** A rowan, red with berries. */
export const rowan = (kit: Kit, p: P, x: number, y: number, z: number, h: number) => { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#8a7a68', 0.035, 0.4, 0, 0, 0, 0.025, 5); kit.ball(g, '#6f9a45', 0.26, 0, 0.62, 0, 0.27); for (let i = 0; i < 9; i++) { const a = i * 2.4, v = Math.cos(i * 1.1) * 0.7; kit.ball(g, '#d8402f', 0.055, Math.cos(a) * 0.25 * Math.sqrt(1 - v * v), 0.62 + v * 0.26, Math.sin(a) * 0.25 * Math.sqrt(1 - v * v)) } return g }

const COATS = ['#c8503a', '#3f6fae', '#e8b63e', '#f4efe3', '#4f8a6a', '#8a5a9a', '#e2834a', '#5fa0c0', '#d98aa0', '#37456a']
export const coat = (i: number) => COATS[i % 10]
/** Somebody from here, in a summer jacket. */
export const local = (kit: Kit, p: P, i: number, size = 0.46) => { const d = doll(kit, p, coat(i), { hair: ['#e2c069', '#6d4630', '#c9c5bd', '#3a2a22', '#a86a3c'][i % 5], hat: i % 6 === 4 ? '#e9dcc0' : undefined, skirt: i % 5 === 2 ? '#3a4660' : undefined, trousers: ['#3a4660', '#6b5a48', '#59626f'][i % 3] }); d.scale.setScalar(size); return d }
/** Blueberries, much too big, so that they can be seen. Some of the leaves are red already. */
export function berryBush(kit: Kit, p: P, x: number, y: number, z: number, size: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); g.rotation.y = i * 1.9
  for (const [u, v, r, c] of [[0, 0, 0.07, '#4f8a3e'], [0.055, 0.03, 0.05, '#5f9a48'], [-0.045, 0.04, 0.05, i % 3 ? '#467d3a' : '#b0563c']] as const) kit.ball(g, c, r, u, 0.02, v, r * 0.85)
  for (let k = 0; k < 10; k++) { const a = k * 2.4, d = 0.025 + 0.007 * k; kit.ball(g, k % 3 ? '#3a4cae' : '#6478d6', 0.0155, Math.cos(a) * d, 0.088 - 0.0055 * k, Math.sin(a) * d + 0.01) }
  return g
}
/** Somebody who can bend at the hips, with a white bucket full of blueberries. Same size and clothes as `local`. Faces +z. `pose` is how far down, which handful (0 for none), and the swing of the free arm. */
export function berryPicker(kit: Kit, p: P, i: number) {
  const g = kit.live(p), c = coat(i), hair = ['#e2c069', '#6d4630', '#c9c5bd', '#3a2a22', '#a86a3c'][i % 5]; g.scale.setScalar(0.46)
  for (const s of [-1, 1]) { kit.box(g, ['#3a4660', '#6b5a48', '#59626f'][i % 3], 0.065, 0.18, 0.08, s * 0.045, 0, 0); kit.box(g, '#3d5a48', 0.072, 0.07, 0.1, s * 0.045, 0, 0.008) }
  const body = kit.live(g, 0, 0.16, 0); kit.lathe(body, c, [[0, -0.02], [0.105, -0.02], [0.1, 0.07], [0.075, 0.17], [0, 0.2]], 0, 0, 0, 10)
  kit.ball(body, '#f0c09a', 0.09, 0, 0.27, 0); kit.ball(body, hair, 0.095, 0, 0.295, -0.022, 0.08); for (const s of [-1, 1]) kit.ball(body, '#241d2b', 0.012, s * 0.034, 0.275, 0.084)
  if (i % 2) { kit.disk(body, '#e9dcc0', 0.085, 0.07, 0, 0.32, -0.005); kit.disk(body, '#e9dcc0', 0.13, 0.02, 0, 0.32, 0.01) }
  const arms = [1, -1].map((s) => { const a = limb(kit, body, c, s); a.position.y -= 0.16; return a })
  const pail = kit.live(g); kit.lathe(pail, '#f7f4ec', [[0, 0], [0.075, 0], [0.1, 0.1], [0.108, 0.104], [0.098, 0.108], [0.09, 0.09]], 0, 0, 0, 14); const heap = kit.live(pail); kit.ball(heap, '#2f3f92', 0.088, 0, 0.088, 0, 0.03)
  for (let k = 0; k < 16; k++) { const a = k * 2.4, d = 0.02 * Math.sqrt(k); kit.ball(heap, ['#3a4cae', '#6478d6', '#31409a'][k % 3], 0.022, Math.cos(a) * d, 0.125 - 0.0012 * k, Math.sin(a) * d) }
  const bail = kit.ring(pail, '#8b93a0', 0.1, 0.006, 0, 0.1, 0); bail.scale.y = 0.95
  const berry = kit.live(g); kit.ball(berry, '#4a5cc4', 0.026)
  const v = new T.Vector3(), X = new T.Vector3(1, 0, 0), DOWN = new T.Vector3(0, -1, 0), aim = (arm: T.Object3D, x: number, y: number, z: number) => { v.set(x, y - body.position.y, z).applyAxisAngle(X, -body.rotation.x).sub(arm.position); arm.scale.y = Math.min(1.3, Math.max(0.7, v.length() / 0.19)); arm.quaternion.setFromUnitVectors(DOWN, v.normalize()) }
  const pose = (low: number, u = 0, swing = 0) => {
    const h = u % 1, over = u > 0 ? ramp(h, 0.4, 0.62) * (1 - ramp(h, 0.8, 1)) : 0, pick = u > 0 && h < 0.4 ? 0.02 * Math.sin(h * 50) : 0, [x, y, z] = [lerp(0.22, 0.27, low), lerp(0.03, 0, low), lerp(0.02, 0.15, low)]
    body.rotation.x = 1.05 * low; pail.position.set(x, y, z); pail.rotation.set(0, 0, 0)
    const hand = [lerp(0.05, x - 0.02, over), lerp(0.13, 0.22, over) + 0.05 * Math.sin(Math.PI * over) + pick, lerp(0.3, z, over)]
    aim(arms[0], lerp(x, hand[0], low), lerp(y + 0.195, hand[1], low), lerp(z, hand[2], low)); aim(arms[1], lerp(-0.12, -0.05, low), lerp(0.14, 0.13 - pick, low), lerp(0.04 * swing, 0.3, low))
    berry.visible = u > 0 && h > 0.3 && h < 0.76; berry.position.set(hand[0], hand[1] - 0.03 - part(h, 0.64, 0.76) * 0.07, hand[2])
  }
  return { g, body, arms, pail, heap, pose }
}
/** Somebody from long ago: a red or a dark skirt, or leather breeches and a hat. */
export const old = (kit: Kit, p: P, i: number) => i % 2 ? doll(kit, p, ['#3a3f52', '#5a4a3a', '#2f4a44'][i % 3], { trousers: '#c9ab6a', hair: '#8a5a34', hat: '#2b2529' }) : doll(kit, p, '#f4efe3', { skirt: ['#b03a2e', '#26283a', '#3b4a3a'][(i / 2) % 3], scarf: ['#f4efe3', '#b03a2e'][(i / 2) % 2], hair: '#e2c069' })
export const actor = (kit: Kit, p: P, d: T.Group, c: string) => ({ d, arm: limb(kit, d, c, 1), other: limb(kit, d, c, -1) })
/** A knife with the red handle. The point looks along -y. */
export function knife(kit: Kit, p: P, size = 1) { const g = kit.live(p); g.scale.setScalar(size); kit.disk(g, '#c8302a', 0.016, 0.1, 0, 0, 0, 0.02, 10); kit.cut(g, '#dfe6ea', [[-0.013, 0], [0.013, 0], [0.013, -0.07], [-0.013, -0.11]], 0.006); return g }
export const rope = (kit: Kit, p: P, a: P3, b: P3) => kit.rod(p, '#cbb48a', a, b, 0.005)

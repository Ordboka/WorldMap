// The things of Sundsvall: two houses that would not give in, a hotel that opens like a doll's house, a tower that looks at another town, and what a hare and a grouse had together.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import { bus as anyBus } from '../../vehicles'

type P = T.Object3D
export const TRIM = '#f6ecd6', SLATE = '#4a525c', COPPER = '#5f9a86', BRICK = '#a8503c', GOLD = '#e2b04a', LOG = '#7a5236'

/** A birch in full summer: `h` high. */
export function birch(kit: Kit, p: P, x: number, z: number, h: number, y: number) {
  const g = kit.group(p, x, y, z), i = Math.abs(Math.floor(x * 7 + z * 13)), c = ['#6fae45', '#7fbb50', '#62a03f'][i % 3]; g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU
  kit.disk(g, '#f4f1e8', 0.03, 0.7, 0, 0, 0, 0.016, 6)
  for (const [u, v, w, r] of [[0, 0.76, 0, 0.18], [0.12, 0.58, 0.05, 0.13], [-0.11, 0.61, -0.06, 0.13], [0.02, 0.52, 0.12, 0.11]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), w > 0.1 ? '#8cc65c' : c, u, v, w).scale.y = 1.3
  return g
}
/** Rows of windows on a wall that looks along +z, `w` wide. */
const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, size: P2, trim: string, x0 = 0) => { for (const y of ys) for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, size[0] + 0.02, size[1] + 0.022, 0.012, x, y - 0.011, z); kit.box(g, dice(i, y * 9 + w) > 0.35 ? kit.window : kit.windowOff, size[0], size[1], 0.02, x, y, z) } }
const roof = (kit: Kit, g: P, c: string, w: number, d: number, h: number, y: number, top = 0.62) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, 0, y, 0); m.scale.set(w, 1, d); return m }

/** One of the two houses on the north side of Stora torget, in loose parts, so that it can grow: storeys that sit on each other, a roof, a corner tower and what is on top of that. The front looks along +z, and `side` is the corner of the tower. */
export function rival(kit: Kit, p: P, wall: string, side: -1 | 1, dome: boolean) {
  const g = kit.live(p), W = 0.6, D = 0.44, EACH = 0.165, storeys = [0, 1, 2, 3].map((f) => {
    const s = kit.live(g, 0, f * EACH, 0); kit.box(s, f ? wall : '#8d857a', W, EACH, D); kit.box(s, TRIM, W + 0.03, 0.016, D + 0.03, 0, EACH - 0.016, 0)
    for (const turn of [0, Math.PI]) { const q = kit.group(s); q.rotation.y = turn; rows(kit, q, W * 0.94, D / 2, [0.035], 6, f ? [0.045, 0.092] : [0.06, 0.1], TRIM); if (f === 1 || f === 3) for (const x of [-0.147, 0.147]) { kit.box(q, TRIM, 0.13, 0.03, 0.045, x, 0, D / 2 + 0.02) } }
    for (const k of [-1, 1]) { const q = kit.group(s); q.rotation.y = (k * Math.PI) / 2; rows(kit, q, D * 0.9, W / 2, [0.035], 4, [0.045, 0.092], TRIM) } return s
  })
  const hat = kit.live(g); roof(kit, hat, SLATE, W + 0.02, D + 0.02, 0.14, 0, 0.7); for (const x of [-0.15, 0, 0.15]) { kit.box(hat, TRIM, 0.07, 0.08, 0.06, x, 0.01, D / 2 - 0.045); kit.box(hat, kit.window, 0.035, 0.05, 0.065, x, 0.022, D / 2 - 0.044); kit.cone(hat, SLATE, 0.056, 0.04, x, 0.09, D / 2 - 0.045, 4).rotation.y = Math.PI / 4 }
  { const q = kit.cut(hat, wall, [[-0.09, 0], [0.09, 0], [0.09, 0.1], [0, 0.2], [-0.09, 0.1]], 0.05, -side * 0.19, 0, D / 2 - 0.01); void q; kit.box(hat, kit.window, 0.05, 0.07, 0.06, -side * 0.19, 0.03, D / 2 - 0.01) }
  // The tower stands on the corner, and its shaft is drawn 1 high: `scale.y` makes it grow.
  const tower = kit.live(g, side * (W / 2 - 0.02), 0, D / 2 - 0.02), shaft = kit.live(tower), r = 0.105; kit.disk(shaft, wall, r, 1, 0, 0, 0, r, 12); for (let f = 0; f < 6; f++) { kit.disk(shaft, TRIM, r + 0.008, 0.013, 0, f / 6 + 0.15, 0, r + 0.008, 12); for (const a of [-0.9, 0, 0.9]) kit.box(shaft, kit.window, 0.032, 0.095, 0.02, Math.sin(a) * (r - 0.004), f / 6 + 0.028, Math.cos(a) * (r - 0.004)).rotation.y = a }
  const crown = kit.live(tower); kit.disk(crown, TRIM, r * 1.2, 0.02, 0, 0, 0, r * 1.2, 12)
  if (dome) kit.lathe(crown, COPPER, [[r * 1.1, 0.02], [r * 1.25, 0.075], [r * 0.95, 0.15], [r * 0.4, 0.2], [r * 0.26, 0.24], [r * 0.3, 0.27], [0, 0.34]], 0, 0, 0, 14); else kit.cone(crown, SLATE, r * 1.25, 0.34, 0, 0.02, 0, 12)
  const spire = kit.live(crown, 0, dome ? 0.32 : 0.34, 0); kit.rod(spire, GOLD, [0, 0, 0], [0, 0.1, 0], 0.007); kit.ball(spire, GOLD, 0.017, 0, 0.03, 0)
  return Object.assign(g, { storeys, hat, tower, shaft, crown, spire, EACH, /** The way it stands today. */ build(floors: number, high: number) { storeys.forEach((s, f) => { const k = Math.min(1, Math.max(0, floors - f)); s.visible = k > 0.02; s.scale.y = Math.max(0.01, k) }); hat.position.y = Math.max(0, floors) * EACH; hat.visible = floors > 0.5; const on = high > 0.03; tower.visible = on; shaft.scale.y = Math.max(0.01, high); crown.position.y = high } })
}

/** Hotell Knaust from the back, with the wall that comes down. The stairs begin on the left and end on the first floor, at the lift. Returns where the horse walks. */
export function knaust(kit: Kit, p: P) {
  const g = kit.group(p), W = 1.3, D = 0.52, H = 0.92, wall = '#dcd8cd', marble = '#f2ede2', red = '#a8283a', FLOOR = 0.03, UP = 0.42
  // The street side, towards the north, is what guests see first: its name in gold over the door.
  kit.box(g, wall, W, H, 0.04, 0, 0, -D / 2 + 0.02); kit.box(g, '#8d857a', W + 0.02, 0.12, 0.043, 0, 0, -D / 2 + 0.018); for (const s of [-1, 1]) kit.box(g, wall, 0.04, H, D, s * (W / 2 - 0.02), 0, 0)
  { const q = kit.group(g); q.rotation.y = Math.PI; rows(kit, q, W * 0.95, D / 2, [0.15, 0.36, 0.56, 0.76], 9, [0.055, 0.11], TRIM); kit.box(q, '#5b3a2c', 0.14, 0.2, 0.02, 0, 0, D / 2 + 0.005); kit.box(q, '#8d857a', 0.4, 0.02, 0.09, 0, 0.27, D / 2 + 0.04); kit.sign(q, 'KNAUST', 0.07, 0, 0.32, D / 2 + 0.022, { bg: '#dcd8cd', ink: '#a87a1e' }) }
  for (const s of [-1, 1]) { const q = kit.group(g); q.rotation.y = (s * Math.PI) / 2; rows(kit, q, D * 0.85, W / 2, [0.15, 0.36, 0.56, 0.76], 3, [0.055, 0.11], TRIM) }
  const top = kit.group(g, 0, H, 0); kit.box(top, TRIM, W + 0.05, 0.025, D + 0.05); roof(kit, top, SLATE, W + 0.03, D + 0.03, 0.17, 0.025, 0.8); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const x = -0.44 + i * 0.22; kit.box(top, TRIM, 0.075, 0.09, 0.06, x, 0.04, s * (D / 2 - 0.05)); kit.box(top, kit.window, 0.04, 0.055, 0.066, x, 0.055, s * (D / 2 - 0.05)) } for (const s of [-1, 1]) { kit.disk(top, wall, 0.085, 0.12, s * (W / 2 - 0.05), 0, -D / 2 + 0.05, 0.085, 10); kit.lathe(top, COPPER, [[0.095, 0], [0.1, 0.04], [0.06, 0.1], [0.02, 0.13], [0, 0.2]], s * (W / 2 - 0.05), 0.12, -D / 2 + 0.05, 10) }
  // Inside: a hall in cream and gold, and a staircase that takes up most of it.
  kit.box(g, '#e9d2a6', W - 0.08, H - 0.02, 0.012, 0, 0.01, -D / 2 + 0.046); kit.box(g, '#5f5148', W - 0.08, FLOOR, D - 0.05, 0, 0, 0); kit.box(g, marble, 0.86, 0.02, D - 0.06, -0.2, FLOOR - 0.012, 0.0); kit.box(g, '#f7efdc', W - 0.08, 0.02, D - 0.05, 0, H - 0.02, 0)
  const N = 9, X0 = -0.36, X1 = 0.16; for (let i = 0; i < N; i++) { const x = X0 + ((i + 0.5) / N) * (X1 - X0), y = ((i + 1) / N) * (UP - FLOOR), wide = 0.4 - 0.012 * i; kit.box(g, marble, (X1 - X0) / N + 0.002, y, wide, x, FLOOR, -0.03 - 0.006 * i); kit.box(g, '#d8cfbf', 0.006, 0.02, wide + 0.004, x - (X1 - X0) / N / 2, FLOOR + y - 0.02, -0.03 - 0.006 * i); kit.box(g, red, (X1 - X0) / N + 0.004, 0.006, 0.19, x, FLOOR + y, -0.04) }
  kit.box(g, marble, 0.2, 0.04, D - 0.07, X1 + 0.1, UP - 0.04, -0.01); kit.box(g, red, 0.2, 0.006, 0.19, X1 + 0.1, UP, -0.04); for (const z of [-0.2, 0.2]) { kit.disk(g, '#b98a6a', 0.02, UP - 0.07, X1 + 0.17, FLOOR, z, 0.018, 10) }
  for (const s of [-1]) { for (let i = 0; i <= 6; i++) { const u = i / 6, x = X0 + u * (X1 - X0); kit.rod(g, '#33313a', [x, FLOOR + u * (UP - FLOOR), s * 0.21], [x, FLOOR + 0.1 + u * (UP - FLOOR), s * 0.21], 0.005) } kit.rod(g, GOLD, [X0, FLOOR + 0.1, s * 0.21], [X1, UP + 0.1, s * 0.21], 0.009) }
  for (const x of [-0.56, -0.42]) { for (let i = 0; i < 6; i++) kit.disk(g, i % 2 ? '#d8b9a0' : '#c9a488', 0.026, 0.11, x, FLOOR + 0.02 + i * 0.11, -0.19, 0.026, 8); kit.box(g, GOLD, 0.075, 0.03, 0.075, x, FLOOR + 0.68, -0.19) }
  for (const [x, y] of [[-0.2, 0.55], [0.02, 0.6]]) { kit.box(g, GOLD, 0.13, 0.19, 0.01, x, y, -D / 2 + 0.055); kit.box(g, ['#6f8fa8', '#8a9a6a'][x > 0 ? 1 : 0], 0.1, 0.16, 0.012, x, y + 0.015, -D / 2 + 0.057) }
  { const l = kit.group(g, -0.1, H - 0.02, 0.08); kit.rod(l, GOLD, [0, 0, 0], [0, -0.09, 0], 0.005); kit.ring(l, GOLD, 0.075, 0.007, 0, -0.1, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) kit.ball(l, kit.lit('#fff0b8'), 0.014, 0.075 * Math.cos((i * TAU) / 8), -0.085, 0.075 * Math.sin((i * TAU) / 8)); kit.cone(l, '#dff0f4', 0.05, -0.06, 0, -0.1, 0, 8) }
  // The lift: a cage of brass with a dial over the door.
  const LX = 0.45, w = 0.34; for (const x of [LX - w / 2 + 0.008, LX + w / 2 - 0.008]) for (const z of [-0.2, 0.17]) kit.box(g, GOLD, 0.014, H - 0.05, 0.014, x, FLOOR, z); for (const y of [UP - 0.012, UP + 0.4]) kit.box(g, GOLD, w, 0.014, 0.014, LX, y, 0.17); for (let i = 0; i < 6; i++) kit.box(g, '#c9a24a', 0.005, H - 0.05, 0.005, LX - 0.14 + i * 0.056, FLOOR, -0.2)
  const dial = kit.group(g, LX, UP + 0.44, 0.18), hand = kit.live(dial, 0, 0, 0.012), face = kit.disk(dial, '#fffaf0', 0.045, 0.012, 0, 0, 0, 0.045, 16); face.rotation.x = Math.PI / 2; kit.ring(dial, GOLD, 0.045, 0.006, 0, 0, 0.012); kit.box(hand, red, 0.007, 0.036, 0.006)
  const cage = kit.live(g, LX, FLOOR, -0.015); kit.box(cage, '#8a5a3a', w - 0.035, 0.012, 0.34); kit.box(cage, '#8a5a3a', w - 0.035, 0.014, 0.34, 0, 0.36, 0); kit.box(cage, '#f3dca8', w - 0.05, 0.35, 0.01, 0, 0.01, -0.165); kit.rod(cage, '#33313a', [0, 0.37, 0], [0, 0.45, 0], 0.005)
  // The south wall, on the yard. It slides into the ground, and there is the hotel.
  const back = kit.live(g, 0, 0, D / 2 - 0.02); kit.box(back, wall, W, H, 0.03); kit.box(back, '#8d857a', W + 0.02, 0.12, 0.035); rows(kit, back, W * 0.95, 0.016, [0.15, 0.36, 0.56, 0.76], 9, [0.055, 0.11], TRIM); kit.box(back, '#5b3a2c', 0.1, 0.15, 0.02, 0.42, 0, 0.014)
  return { g, back, cage, hand, H, FLOOR, UP, X0, X1, LX }
}

/** A trotter with four loose legs, .3 long, looking along +x. */
export function trotter(kit: Kit, p: P) {
  const g = kit.live(p), coat = '#7a4a2c', dark = '#2f2220', body = kit.live(g, 0, 0.135, 0); kit.ball(body, coat, 0.095, -0.005, 0.015, 0, 0.05, 0.044); kit.ball(body, coat, 0.052, 0.07, 0.02, 0, 0.052, 0.042); kit.ball(body, coat, 0.056, -0.07, 0.024, 0, 0.052, 0.044)
  const neck = kit.live(body, 0.095, 0.035, 0); kit.rod(neck, coat, [-0.01, -0.01, 0], [0.055, 0.1, 0], 0.028); kit.rod(neck, dark, [-0.03, 0.02, 0], [0.032, 0.125, 0], 0.012); const head = kit.live(neck, 0.055, 0.11, 0); kit.ball(head, coat, 0.03, 0, 0, 0, 0.028, 0.022); kit.rod(head, coat, [0, 0, 0], [0.066, -0.035, 0], 0.018); kit.ball(head, '#e9d9c8', 0.018, 0.068, -0.037, 0, 0.015, 0.016); for (const s of [-1, 1]) { kit.cone(head, coat, 0.009, 0.03, -0.012, 0.02, s * 0.013, 5); kit.ball(head, '#ffffff', 0.009, 0.014, 0.01, s * 0.018); kit.ball(head, '#17131a', 0.006, 0.018, 0.01, s * 0.023) } kit.box(head, '#ffffff', 0.03, 0.006, 0.01, 0.03, 0.006, 0).rotation.z = -0.48
  const tail = kit.live(body, -0.12, 0.045, 0); kit.tube(tail, dark, [[0, 0, 0], [-0.03, -0.01, 0], [-0.045, -0.06, 0], [-0.042, -0.11, 0]], 0.012)
  const legs = [[0.07, 1], [0.07, -1], [-0.075, 1], [-0.075, -1]].map(([x, s]) => { const l = kit.live(g, x, 0.13, s * 0.025); kit.rod(l, coat, [0, 0.01, 0], [0, -0.075, 0], 0.013); kit.rod(l, dark, [0, -0.07, 0], [0, -0.115, 0], 0.01); kit.box(l, '#26201f', 0.022, 0.018, 0.018, 0.003, -0.13, 0); return l })
  kit.box(body, '#c8453a', 0.07, 0.012, 0.09, -0.005, 0.062, 0)
  return Object.assign(g, { body, neck, head, tail, legs, trot(k: number, much = 0.5) { legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i === 0 || i === 3 ? 0 : Math.PI)) * much)) } })
}

/** A hare that sits up, .3 high, looking along +x. */
export function hare(kit: Kit, p: P, grouse = false) {
  const g = kit.live(p), fur = '#a98560', pale = '#e9dcc4', body = kit.live(g, 0, 0.09, 0); kit.ball(body, fur, 0.085, 0.01, 0, 0, 0.06, 0.05); kit.ball(body, pale, 0.05, 0.05, -0.012, 0, 0.045, 0.036)
  if (!grouse) { kit.ball(body, fur, 0.062, -0.06, 0.005, 0, 0.062, 0.055); kit.ball(body, '#ffffff', 0.024, -0.125, 0.02, 0) }
  const head = kit.live(body, 0.085, 0.075, 0); kit.ball(head, fur, 0.044, 0, 0, 0, 0.04, 0.036); kit.ball(head, pale, 0.024, 0.032, -0.012, 0, 0.02, 0.022); kit.ball(head, '#d98a8a', 0.007, 0.056, -0.006, 0); for (const s of [-1, 1]) { kit.ball(head, '#17131a', 0.009, 0.022, 0.014, s * 0.029); kit.ball(head, '#ffffff', 0.003, 0.028, 0.018, s * 0.034) }
  const ears = [-1, 1].map((s) => { const e = kit.live(head, -0.012, 0.03, s * 0.016); kit.ball(e, fur, 0.013, 0, 0.055, 0, 0.06, 0.017); kit.ball(e, '#e8b8a8', 0.007, 0.009, 0.052, 0, 0.045, 0.01); kit.ball(e, '#2f2622', 0.009, 0, 0.108, 0, 0.014, 0.01); return e })
  for (const s of [-1, 1]) { kit.rod(g, fur, [0.075, 0.075, s * 0.026], [0.085, 0.012, s * 0.028], 0.013); kit.ball(g, pale, 0.018, 0.093, 0.01, s * 0.028, 0.01, 0.013); kit.ball(g, fur, 0.05, -0.05, 0.05, s * 0.04, 0.045, 0.024); kit.ball(g, fur, 0.048, -0.03, 0.013, s * 0.046, 0.013, 0.017) }
  return Object.assign(g, { body, head, ears, wings: grouse ? plumage(kit, body) : [] })
}
/** What the bird brought: wings, and a tail like a hand of cards. */
function plumage(kit: Kit, body: P) {
  const dark = '#4a3830', rust = '#8a5434'; kit.ball(body, dark, 0.075, -0.07, 0.01, 0, 0.055, 0.052)
  for (let i = -3; i <= 3; i++) { const f = kit.group(body, -0.12, 0.03, 0); f.rotation.set(i * 0.27, 0, 0.62, 'XZY'); kit.ball(f, i % 2 ? rust : dark, 0.012, -0.002, 0.08, 0, 0.085, 0.024); kit.ball(f, '#f1e8d6', 0.013, 0, 0.158, 0, 0.012, 0.022) }
  return [-1, 1].map((s) => { const w = kit.live(body, -0.02, 0.035, s * 0.04); kit.ball(w, rust, 0.055, -0.01, 0, s * 0.045, 0.012, 0.055); for (let i = 0; i < 4; i++) kit.ball(w, i % 2 ? '#6b4632' : dark, 0.02, 0.03 - i * 0.028, 0, s * (0.11 - i * 0.008), 0.008, 0.055); kit.ball(w, '#f1e8d6', 0.012, 0.035, 0.008, s * 0.06, 0.007, 0.02); return w })
}
/** A capercaillie hen, looking along +x. */
export function grouse(kit: Kit, p: P) {
  const g = kit.live(p), body = kit.live(g, 0, 0.09, 0), wings = plumage(kit, body); kit.ball(body, '#9a6238', 0.08, 0, 0.005, 0, 0.06, 0.052); kit.ball(body, '#c98a52', 0.05, 0.045, 0.005, 0, 0.048, 0.044); const head = kit.live(body, 0.085, 0.075, 0); kit.rod(head, '#9a6238', [-0.03, -0.05, 0], [0, 0, 0], 0.026); kit.ball(head, '#9a6238', 0.032); kit.cone(head, '#e9dcc0', 0.012, 0.035, 0.026, 0, 0, 6).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { kit.ball(head, '#17131a', 0.007, 0.014, 0.008, s * 0.027); kit.ball(head, '#d8402f', 0.009, 0.01, 0.022, s * 0.023, 0.004) }
  for (const s of [-1, 1]) { kit.rod(g, '#b8a488', [0, 0.05, s * 0.022], [0.005, 0.008, s * 0.024], 0.007); kit.box(g, '#b8a488', 0.035, 0.008, 0.02, 0.01, 0, s * 0.024) } return Object.assign(g, { body, head, wings, ears: [] as T.Group[] })
}

/** An old house of logs with grass on its roof. The door looks along +z. */
export function cabin(kit: Kit, p: P, x: number, z: number, y: number, turn = 0, w = 0.42, d = 0.3, h = 0.16, wall = LOG) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; const n = kit.group(g); n.rotation.y = Math.PI / 2; const a = d / 2, up = d * 0.36; kit.box(g, '#8d857a', w + 0.02, 0.02, d + 0.02); kit.cut(n, wall, [[-a, 0.01], [a, 0.01], [a, h], [0, h + up], [-a, h]], w)
  for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { kit.box(g, '#5d3d28', w + 0.05, 0.006, 0.01, 0, (i * h) / 5, s * (a + 0.001)); kit.box(g, '#5d3d28', 0.01, 0.006, d + 0.05, (s * w) / 2, (i * h) / 5, 0) } const slope = Math.atan2(up, a), len = Math.hypot(up, a) + 0.05; for (const s of [-1, 1]) { const r = kit.box(g, '#7f9a4c', w + 0.08, 0.026, len, 0, h + up / 2 - 0.008, (s * a) / 2 + s * 0.012); r.rotation.x = s * slope }
  kit.box(g, '#8a857c', 0.055, 0.12, 0.055, w * 0.2, h + up * 0.6, 0); kit.box(g, '#4a3324', 0.07, 0.11, 0.012, -w * 0.18, 0.01, a + 0.002); kit.box(g, '#f4eee0', 0.075, 0.06, 0.011, w * 0.16, 0.06, a + 0.002); kit.box(g, kit.window, 0.055, 0.042, 0.014, w * 0.16, 0.069, a + 0.002); return g
}
/** The view tower on Norra berget: a white shaft with a room at the top. */
export function lookout(kit: Kit, p: P) {
  const g = kit.group(p), pale = '#ece7da'; kit.box(g, '#a49c8f', 0.42, 0.05, 0.42); kit.box(g, pale, 0.24, 0.72, 0.24, 0, 0.04, 0); for (const y of [0.18, 0.36, 0.54]) for (const s of [-1, 1]) { kit.box(g, kit.window, 0.05, 0.07, 0.25, 0, y, 0); kit.box(g, kit.window, 0.25, 0.07, 0.05, 0, y, 0); void s }
  kit.box(g, '#c9c2b2', 0.38, 0.035, 0.38, 0, 0.74, 0); for (const s of [-1, 1]) { kit.box(g, '#5b636b', 0.38, 0.012, 0.012, 0, 0.84, s * 0.184); kit.box(g, '#5b636b', 0.012, 0.012, 0.38, s * 0.184, 0.84, 0); for (const u of [-0.184, -0.09, 0, 0.09, 0.184]) { kit.box(g, '#5b636b', 0.008, 0.075, 0.008, u, 0.77, s * 0.184); kit.box(g, '#5b636b', 0.008, 0.075, 0.008, s * 0.184, 0.77, u) } }
  kit.box(g, kit.glow('#ffe2a0', '#8fb4c4'), 0.2, 0.12, 0.2, 0, 0.775, 0); kit.box(g, '#4d5359', 0.27, 0.03, 0.27, 0, 0.895, 0); return g
}
/** Kulturmagasinet: four old warehouses of brick, and the street between them under one roof of glass. */
export function warehouses(kit: Kit, p: P) {
  const g = kit.group(p); for (const [x, z, c] of [[-0.32, 0.17, '#b8674a'], [0.32, 0.17, '#d9b98a'], [-0.32, -0.17, '#c98a5c'], [0.32, -0.17, '#a8553f']] as const) { const h = kit.group(g, x, 0, z); kit.box(h, c, 0.44, 0.36, 0.27); kit.box(h, TRIM, 0.46, 0.016, 0.29, 0, 0.35, 0); for (const s of [0, Math.PI]) { const q = kit.group(h); q.rotation.y = s; rows(kit, q, 0.42, 0.135, [0.05, 0.16, 0.265], 5, [0.04, 0.06], TRIM) } for (const s of [-1, 1]) { const q = kit.group(h); q.rotation.y = (s * Math.PI) / 2; rows(kit, q, 0.25, 0.22, [0.05, 0.16, 0.265], 3, [0.04, 0.06], TRIM) } roof(kit, h, '#6b5a56', 0.45, 0.28, 0.09, 0.366, 0.6) }
  const glass = kit.glow('#ffd98a', '#a9d3dc'), v = kit.cut(g, glass, [[-0.105, 0], [0.105, 0], [0.105, 0.3], [0, 0.42], [-0.105, 0.3]], 0.58, 0, 0, 0); void v; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const b = kit.box(g, '#f4f4f0', 0.15, 0.008, 0.012, s * 0.05, 0.36, -0.27 + i * 0.108); b.rotation.z = -s * 0.85 } return g
}
/** The railway station, yellow, with a middle part that is taller. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e2c07c'; kit.box(g, wall, 1.05, 0.22, 0.26); rows(kit, g, 1, 0.13, [0.06], 10, [0.05, 0.1], TRIM); const b = kit.group(g); b.rotation.y = Math.PI; rows(kit, b, 1, 0.13, [0.06], 10, [0.05, 0.1], TRIM); roof(kit, g, '#7a4a3c', 1.1, 0.31, 0.1, 0.22, 0.8); kit.box(g, wall, 0.32, 0.34, 0.31); for (const s of [0, Math.PI]) { const q = kit.group(g); q.rotation.y = s; rows(kit, q, 0.3, 0.155, [0.05, 0.21], 3, [0.05, 0.09], TRIM); const f = kit.disk(q, '#fffdf4', 0.034, 0.012, 0, 0.375, 0.13, 0.034, 14); f.rotation.x = Math.PI / 2 } roof(kit, g, '#7a4a3c', 0.36, 0.35, 0.13, 0.34, 0.5); return g
}
/** The fountain in the park Vängåvan: three bowls of cast iron. */
export function fountain(kit: Kit, p: P) {
  const g = kit.group(p), iron = '#4d6a5e', sea = kit.water('#4f9ab8', '#dff4f6'); kit.disk(g, '#b9b0a0', 0.2, 0.045, 0, 0, 0, 0.2, 24); kit.disk(g, sea, 0.175, 0.012, 0, 0.036, 0, 0.175, 24); kit.disk(g, iron, 0.03, 0.3, 0, 0.03, 0, 0.014, 10); for (const [r, y] of [[0.1, 0.14], [0.065, 0.23], [0.035, 0.3]]) { kit.lathe(g, iron, [[0.01, -0.02], [r, 0.008], [r * 1.04, 0.014], [r * 0.9, 0.012], [0, 0.006]], 0, y, 0, 16); kit.disk(g, sea, r * 0.88, 0.006, 0, y + 0.007, 0, r * 0.88, 16) } return g
}
/** The buses of the town and around it: Din Tur. */
export const townBus = (kit: Kit, p: P, to?: string, len = 0.56) => { const g = kit.live(p); anyBus(kit, g, 'dintur', { len, h: 0.16, w: 0.14, y: 0.035, to }); return g }
/** A sailing boat that leans over, looking along +x. */
export function sloop(kit: Kit, p: P, hull: Paint = '#ffffff', mast = 0.62) {
  const g = kit.live(p), lean = kit.live(g), o = new T.Shape([[-0.2, -0.045], [0.05, -0.055], [0.23, 0], [0.05, 0.055], [-0.2, 0.045]].map(([u, v]) => new T.Vector2(u, v))); kit.mesh(lean, new T.ExtrudeGeometry(o, { depth: 0.07, bevelEnabled: false }).rotateX(-Math.PI / 2), hull, 0, -0.025, 0); kit.box(lean, '#b98a55', 0.2, 0.012, 0.06, -0.06, 0.045, 0); kit.box(lean, '#ffffff', 0.09, 0.03, 0.05, 0.03, 0.045, 0); kit.rod(lean, '#e9e4d8', [0.04, 0.04, 0], [0.04, mast, 0], 0.006); kit.rod(lean, '#e9e4d8', [0.04, 0.1, 0], [-0.17, 0.1, 0.012], 0.005)
  const sail = (pts: P2[], z: number) => { const s = new T.Shape(pts.map(([a, b]) => new T.Vector2(a, b))), q = new T.ShapeGeometry(s, 6), v = q.attributes.position; for (let i = 0; i < v.count; i++) v.setZ(i, z); return kit.mesh(lean, q, new T.MeshStandardMaterial({ color: '#fffdf6', roughness: 0.9, side: T.DoubleSide })) }; sail([[0.032, 0.11], [0.032, mast - 0.02], [-0.02, mast * 0.66], [-0.16, 0.11]], 0.006); sail([[0.055, mast * 0.86], [0.215, 0.07], [0.06, 0.1]], -0.004); return Object.assign(g, { lean })
}
/** The gunboats of 1879: iron, low, with a tall funnel. Looking along +x. */
export function gunboat(kit: Kit, p: P) {
  const g = kit.live(p), hull = new T.Shape([[-0.3, -0.05], [0.1, -0.065], [0.33, 0], [0.1, 0.065], [-0.3, 0.05]].map(([u, v]) => new T.Vector2(u, v))); kit.mesh(g, new T.ExtrudeGeometry(hull, { depth: 0.09, bevelEnabled: false }).rotateX(-Math.PI / 2), '#2f3439', 0, -0.02, 0); kit.box(g, '#b9a27a', 0.46, 0.01, 0.09, -0.02, 0.068, 0); kit.box(g, '#d9d3c2', 0.12, 0.06, 0.07, -0.08, 0.075, 0); kit.disk(g, '#1f2226', 0.025, 0.2, -0.02, 0.07, 0, 0.022, 10); kit.rod(g, '#6b4a35', [0.1, 0.07, 0], [0.1, 0.42, 0], 0.007); kit.rod(g, '#6b4a35', [-0.2, 0.07, 0], [-0.2, 0.36, 0], 0.006); kit.disk(g, '#4a4f55', 0.028, 0.03, 0.17, 0.07, 0, 0.028, 10); kit.rod(g, '#4a4f55', [0.15, 0.108, 0], [0.26, 0.112, 0], 0.013)
  kit.box(g, '#1267a8', 0.07, 0.045, 0.004, -0.31, 0.12, 0); kit.box(g, '#fbcb16', 0.07, 0.01, 0.006, -0.31, 0.138, 0); kit.box(g, '#fbcb16', 0.011, 0.045, 0.006, -0.3, 0.12, 0); kit.rod(g, '#6b4a35', [-0.27, 0.07, 0], [-0.275, 0.18, 0], 0.005); return g
}
/** Sawn boards, stacked with air between the layers so that they dry. */
export function boards(kit: Kit, p: P, x: number, y: number, z: number, n: number, long = 0.3, wide = 0.16) { const g = kit.group(p, x, y, z); for (let i = 0; i < n; i++) { kit.box(g, ['#e6c58c', '#dcb87c', '#efd3a0'][i % 3], long, 0.024, wide, 0, i * 0.033 + 0.008, 0); for (const u of [-0.4, 0, 0.4]) kit.box(g, '#b58d58', 0.02, 0.009, wide, u * long, i * 0.033, 0) } return g }
/** One line of paint that is always bright: for screens. */
export const line = (kit: Kit, p: P, c: string, a: P3, b: P3, r = 0.004) => kit.rod(p, kit.lit(c), a, b, r)

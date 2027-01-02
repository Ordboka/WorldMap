// The things of Västmanland: mine horses, workers on bicycles, cars with fins, a robot, two fish, and what stands about.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'
import { FALU, home } from '../shared'

type P = T.Object3D
export const BRICK = '#a4523c', TILE = '#8f4f3c', IRON = '#3b3a42', ROBOT = '#f0701e'
/** A small horse from Gotland, .36 tall, that looks along +x. */
export function horse(kit: Kit, p: P, coat: string, mane: string) {
  const g = kit.live(p), body = kit.live(g, 0, 0.2, 0); kit.ball(body, coat, 0.135, 0, 0, 0, 0.075, 0.07); kit.ball(body, coat, 0.08, -0.08, 0.012, 0, 0.075, 0.07)
  const tail = kit.live(body, -0.14, 0.04, 0); kit.tube(tail, mane, [[0, 0, 0], [-0.05, -0.02, 0], [-0.06, -0.12, 0]], 0.021)
  const neck = kit.live(body, 0.1, 0.03, 0); kit.rod(neck, coat, [-0.015, -0.02, 0], [0.085, 0.125, 0], 0.042); kit.ball(neck, coat, 0.075, 0.125, 0.125, 0, 0.037, 0.036).rotation.z = -0.55; kit.ball(neck, mane, 0.03, 0.17, 0.09, 0, 0.026, 0.03); for (const s of [-1, 1]) { kit.cone(neck, coat, 0.014, 0.045, 0.085, 0.155, s * 0.022, 5); kit.ball(neck, '#1f1b20', 0.009, 0.13, 0.14, s * 0.033) } kit.tube(neck, mane, [[-0.04, 0.045, 0], [0.02, 0.12, 0], [0.075, 0.178, 0], [0.11, 0.165, 0]], 0.022)
  const legs = [[0.085, 0.04], [0.085, -0.04], [-0.1, 0.04], [-0.1, -0.04]].map(([x, z]) => { const l = kit.live(g, x, 0.17, z); kit.rod(l, coat, [0, 0, 0], [0, -0.13, 0], 0.021); kit.box(l, '#2c262a', 0.045, 0.04, 0.042, 0.004, -0.17, 0); return l })
  return Object.assign(g, {
    /** `k` 0 stands, .4 walks, 1 gallops; `t` keeps the time. */
    trot(k: number, t: number) { const s = 6 + 7 * k; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * s + (k > 0.7 ? (i < 2 ? 0 : 2.4) + (i % 2) * 0.5 : i % 3 ? Math.PI : 0)) * 0.75 * Math.min(1, k * 1.6) }); body.rotation.z = k > 0.7 ? 0.1 * Math.sin(t * s + 1) : 0; body.position.y = 0.2 + 0.025 * k * Math.abs(Math.sin(t * s)); tail.rotation.z = -0.8 * k },
    /** Legs hanging in the harness. */
    hang(k: number, t: number) { legs.forEach((l, i) => { l.rotation.z = k * ((i < 2 ? 0.55 : -0.45) + 0.12 * Math.sin(t * 3 + i)) }) },
    /** 0 looks ahead, -1 grazes, 1 looks up. */
    nod(k: number) { neck.rotation.z = k < 0 ? k * 1.35 : k * 0.35 },
  })
}
/** Somebody on a bicycle, .37 tall, who rides along +x. In bronze if asked, and then the legs keep still. */
export function cyclist(kit: Kit, p: P, coat: string, { cap = '#5b5148', legs = '#3a3f4c', skin = '#f0c09a', skirt = '', bronze = '' as string, moving = true } = {}) {
  const g = kit.live(p), c = (x: string) => bronze || x, dark = c('#26262c')
  for (const x of [-0.1, 0.1]) { kit.ring(g, dark, 0.066, 0.009, x, 0.073, 0); kit.ball(g, dark, 0.012, x, 0.073, 0) }
  const f = c('#2f3a44'); kit.rod(g, f, [-0.1, 0.073, 0], [-0.03, 0.17, 0], 0.008); kit.rod(g, f, [-0.03, 0.17, 0], [0.075, 0.165, 0], 0.008); kit.rod(g, f, [0.1, 0.073, 0], [0.07, 0.2, 0], 0.008); kit.rod(g, f, [0, 0.07, 0], [-0.035, 0.18, 0], 0.008); kit.rod(g, f, [0, 0.07, 0], [0.075, 0.165, 0], 0.008); kit.rod(g, f, [-0.1, 0.073, 0], [0, 0.07, 0], 0.008); kit.rod(g, dark, [0.06, 0.205, -0.045], [0.06, 0.205, 0.045], 0.008); kit.box(g, dark, 0.055, 0.014, 0.035, -0.035, 0.18, 0)
  const body = kit.group(g, -0.03, 0.19, 0); body.rotation.z = -0.32; kit.lathe(body, c(skirt || coat), [[0, 0], [skirt ? 0.062 : 0.048, 0], [0.045, 0.03]], 0, 0, 0, 9); kit.lathe(body, c(coat), [[0, 0.01], [0.046, 0.01], [0.055, 0.085], [0.028, 0.12], [0, 0.125]], 0, 0, 0, 9); kit.ball(body, c(skin), 0.042, 0.012, 0.162, 0); kit.ball(body, c(cap), 0.044, 0.004, 0.176, 0, 0.032); if (!skirt) kit.box(body, c(cap), 0.04, 0.008, 0.05, 0.045, 0.176, 0)
  for (const s of [-1, 1]) kit.rod(g, c(coat), [0.003, 0.29, s * 0.047], [0.056, 0.212, s * 0.042], 0.014)
  const shins = [-1, 1].map((s) => { const l = moving ? kit.live(g) : kit.group(g); kit.rod(l, c(legs), [-0.02, 0.19, s * 0.024], [0.045, 0.13, s * 0.03], 0.017); kit.rod(l, c(legs), [0.045, 0.13, s * 0.03], [0.012, s > 0 ? 0.05 : 0.075, s * 0.03], 0.014); return l })
  return Object.assign(g, { /** Up and down with the pedals. */ pedal(k: number) { shins.forEach((l, i) => { l.position.y = 0.016 * Math.sin(k + i * Math.PI); l.position.x = 0.012 * Math.cos(k + i * Math.PI) }) } })
}
/** An American car of about 1959, .64 long, that drives along +x: chrome in front, fins behind. `open` has no roof. */
export function cruiser(kit: Kit, p: P, paint: string, { open = false, roof = paint, seats = '#fbf6ea' } = {}) {
  const g = kit.live(p), chrome = '#dfe5ea'
  kit.cut(g, paint, [[-0.33, 0.05], [0.31, 0.05], [0.325, 0.085], [0.31, 0.125], [0.1, 0.135], [-0.13, 0.135], [-0.22, 0.13], [-0.33, 0.115]], 0.245)
  for (const s of [-1, 1]) {
    kit.cut(g, paint, [[-0.05, 0.12], [-0.345, 0.12], [-0.365, 0.2], [-0.33, 0.193]], 0.022, 0, 0, s * 0.112); kit.cone(g, kit.lit('#ff4a34'), 0.012, 0.04, -0.342, 0.142, s * 0.112, 6).rotation.z = Math.PI / 2
    kit.box(g, chrome, 0.5, 0.009, 0.004, -0.02, 0.09, s * 0.124); kit.ball(g, kit.glow('#fff2b8', '#fffbe6'), 0.02, 0.317, 0.1, s * 0.085); kit.ball(g, kit.glow('#fff2b8', '#fffbe6'), 0.016, 0.317, 0.1, s * 0.05)
    for (const x of [-0.21, 0.2]) { const w = kit.disk(g, '#24222a', 0.052, 0.03, x, 0.052, s * 0.112 - 0.015, 0.052, 14); w.rotation.x = Math.PI / 2; w.position.z = s * 0.112 - 0.015; const v = kit.disk(g, '#fdfdf8', 0.034, 0.032, x, 0.052, s * 0.112 - 0.016, 0.034, 12); v.rotation.x = Math.PI / 2; const h = kit.disk(g, chrome, 0.018, 0.036, x, 0.052, s * 0.112 - 0.018, 0.018, 8); h.rotation.x = Math.PI / 2 }
  }
  kit.box(g, chrome, 0.022, 0.026, 0.25, 0.328, 0.05, 0); kit.box(g, chrome, 0.022, 0.026, 0.25, -0.338, 0.055, 0); kit.box(g, chrome, 0.01, 0.022, 0.12, 0.32, 0.084, 0)
  const glass = '#9cc9d8'; const screen = kit.box(g, glass, 0.01, 0.075, 0.2, 0.115, 0.13, 0); screen.rotation.z = 0.5
  if (open) { kit.box(g, seats, 0.235, 0.006, 0.19, -0.02, 0.134, 0); for (const x of [-0.13, -0.01]) kit.box(g, seats, 0.028, 0.055, 0.19, x, 0.134, 0) }
  else { kit.cut(g, glass, [[-0.14, 0.13], [0.115, 0.13], [0.07, 0.2], [-0.1, 0.2]], 0.19); kit.box(g, roof, 0.185, 0.014, 0.2, -0.015, 0.198, 0) }
  return g
}
/** The orange arm from Västerås. `reach` puts its hand at a spot beside its foot, and `grip` opens its two fingers. */
export function robot(kit: Kit, p: P, moves = false) {
  const g = kit.group(p), A = 0.34, B = 0.32, H = 0.3; kit.disk(g, IRON, 0.13, 0.03); kit.disk(g, ROBOT, 0.1, 0.12, 0, 0.03, 0, 0.085, 16)
  const base = kit.live(g, 0, 0.15, 0); kit.box(base, ROBOT, 0.15, 0.11, 0.16); kit.box(base, '#fbf6ea', 0.06, 0.06, 0.165, -0.03, 0.03, 0); for (const s of [-1, 1]) { const d = kit.disk(base, IRON, 0.048, 0.02, 0, 0.15, s * 0.055 - 0.01, 0.048, 14); d.rotation.x = Math.PI / 2 }
  const shoulder = kit.live(base, 0, H - 0.15, 0); kit.box(shoulder, ROBOT, A, 0.07, 0.07, A / 2, -0.035, 0); kit.ball(shoulder, ROBOT, 0.055, 0, 0, 0)
  // The cable, along the back of the arm.
  for (const [a, b] of [[[-0.05, 0.02, 0.02], [0.03, 0.065, 0.02]], [[0.03, 0.065, 0.02], [0.24, 0.06, 0.02]], [[0.24, 0.06, 0.02], [0.33, 0.045, 0.02]]] as [P3, P3][]) kit.rod(shoulder, IRON, a, b, 0.009)
  const elbow = kit.live(shoulder, A, 0, 0); { const d = kit.disk(elbow, IRON, 0.05, 0.1, 0, 0, -0.05, 0.05, 14); d.rotation.x = Math.PI / 2 } kit.box(elbow, ROBOT, B - 0.03, 0.052, 0.052, B / 2, -0.026, 0); kit.box(elbow, '#fbf6ea', 0.12, 0.03, 0.056, B * 0.42, -0.015, 0)
  const wrist = kit.live(elbow, B, 0, 0); kit.ball(wrist, IRON, 0.036); const fingers = [-1, 1].map((s) => { const f = moves ? kit.live(wrist) : kit.group(wrist); kit.box(f, '#c9d0d6', 0.075, 0.03, 0.014, 0.045, -0.015, 0); f.position.z = s * 0.026; return f })
  return { g, base, elbow, wrist, grip(open: number) { fingers.forEach((f, i) => { f.position.z = (i ? 1 : -1) * open }) }, reach(x: number, y: number, z: number, tip = 0) {
    const r = Math.max(0.12, Math.hypot(x, z) - 0.08), dy = y - H, d = Math.min(A + B - 0.005, Math.hypot(r, dy)), a = Math.atan2(dy, r) + Math.acos((A * A + d * d - B * B) / (2 * A * d)), b = -(Math.PI - Math.acos((A * A + B * B - d * d) / (2 * A * B)))
    base.rotation.y = Math.atan2(-z, x); shoulder.rotation.z = a; elbow.rotation.z = b; wrist.rotation.z = -a - b + tip
  } }
}
/** A pike: long, green, and in no hurry. Swims along +x. */
export function pike(kit: Kit, p: P, size = 1) {
  const g = kit.live(p), o = kit.group(g); o.scale.setScalar(size); kit.ball(o, '#6f8a3e', 0.17, 0, 0, 0, 0.042, 0.032); kit.ball(o, '#e3dcae', 0.15, 0.01, -0.014, 0, 0.032, 0.027); kit.ball(o, '#7c9645', 0.08, 0.17, 0.0, 0, 0.018, 0.024)
  for (const s of [-1, 1]) { kit.ball(o, '#f7e27a', 0.012, 0.125, 0.026, s * 0.02); kit.ball(o, '#17161a', 0.007, 0.13, 0.028, s * 0.027); for (let i = 0; i < 5; i++) kit.ball(o, '#dfe08a', 0.009, -0.1 + i * 0.045, 0.012 - (i % 2) * 0.014, s * 0.031, 0.007, 0.004) }
  for (const v of [-1, 1]) kit.cut(o, '#a8622f', [[0, 0], [-0.06, 0.05 * v], [-0.05, 0]], 0.006, -0.09, 0.03 * v, 0)
  const tail = kit.live(o, -0.16, 0, 0); kit.cut(tail, '#a8622f', [[0.01, 0], [-0.075, 0.055], [-0.05, 0], [-0.075, -0.055]], 0.007); return Object.assign(g, { swim(t: number) { tail.rotation.y = 0.5 * Math.sin(t) } })
}
/** A perch: a hump, stripes and red fins. Swims along +x. */
export function perch(kit: Kit, p: P, size = 1) {
  const g = kit.live(p), o = kit.group(g); o.scale.setScalar(size); kit.ball(o, '#94a04a', 0.09, 0, 0, 0, 0.048, 0.028); kit.ball(o, '#e9e0b0', 0.075, 0.008, -0.016, 0, 0.034, 0.025)
  for (let i = 0; i < 4; i++) kit.ball(o, '#3f4a2a', 0.008, -0.045 + i * 0.027, 0.012, 0, 0.034, 0.029); for (const s of [-1, 1]) { kit.ball(o, '#f3b13a', 0.011, 0.06, 0.012, s * 0.018); kit.ball(o, '#17161a', 0.006, 0.064, 0.012, s * 0.026) }
  kit.cut(o, '#5b6634', [[0.03, 0], [0.01, 0.05], [-0.05, 0.02], [-0.05, 0]], 0.006, 0, 0.04, 0); kit.cut(o, '#e0482c', [[0.02, 0], [-0.03, -0.045], [-0.03, 0]], 0.006, 0, -0.038, 0)
  const tail = kit.live(o, -0.08, 0, 0); kit.cut(tail, '#e0482c', [[0.01, 0], [-0.045, 0.036], [-0.03, 0], [-0.045, -0.036]], 0.006); return Object.assign(g, { swim(t: number) { tail.rotation.y = 0.6 * Math.sin(t) } })
}

// ---------- what stands still ----------
/** A white country church with a dark shingle roof, and a tower with a spire in the west (-x). */
export function church(kit: Kit, p: P, x: number, z: number, y: number, size = 1, wall = '#f6f1e4', spire = 0.34) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); kit.box(g, wall, 0.36, 0.17, 0.2, 0.1, 0, 0); const r = kit.cut(g, IRON, [[-0.125, 0], [0.125, 0], [0, 0.17]], 0.38, 0.1, 0.17, 0); r.rotation.y = Math.PI / 2
  kit.box(g, wall, 0.17, 0.36, 0.17, -0.15, 0, 0); kit.cone(g, '#5a6f66', 0.13, spire, -0.15, 0.36, 0, 4).rotation.y = Math.PI / 4; kit.ball(g, '#e2b04a', 0.012, -0.15, 0.37 + spire, 0); for (const s of [-1, 1]) { for (const u of [0.02, 0.12, 0.22]) kit.box(g, kit.window, 0.03, 0.08, 0.01, u, 0.05, s * 0.1); kit.box(g, IRON, 0.04, 0.06, 0.01, -0.15, 0.25, s * 0.085) }
  return g
}
/** Strömsholm Palace: yellow, square, and a tower on every corner. There are always horses outside. */
export function palace(kit: Kit, p: P) {
  const g = kit.group(p), w = '#f0dca6', roof = '#4b484f'; kit.box(g, w, 0.42, 0.3, 0.34); kit.cone(g, roof, 0.33, 0.2, 0, 0.3, 0, 4).rotation.y = Math.PI / 4; kit.box(g, w, 0.09, 0.1, 0.09, 0, 0.45, 0); kit.cone(g, roof, 0.08, 0.09, 0, 0.55, 0, 4).rotation.y = Math.PI / 4
  for (const x of [-1, 1]) for (const z of [-1, 1]) { kit.box(g, w, 0.13, 0.33, 0.13, x * 0.2, 0, z * 0.16); kit.cone(g, roof, 0.105, 0.17, x * 0.2, 0.33, z * 0.16, 4).rotation.y = Math.PI / 4; for (const y of [0.06, 0.2]) kit.box(g, kit.window, 0.035, 0.07, 0.01, x * 0.2, y, z * 0.226) }
  for (const x of [-0.08, 0, 0.08]) for (const y of [0.06, 0.2]) kit.box(g, kit.window, 0.032, 0.07, 0.346, x, y, 0); return g
}
/** Engelsberg: the blast furnace in its tall red house, the barn for charcoal, and the hammer by the stream. */
export function ironworks(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#d9d3c6', 0.3, 0.13, 0.28); kit.box(g, FALU, 0.28, 0.24, 0.26, 0, 0.13, 0); const r = kit.cut(g, IRON, [[-0.18, 0], [0.18, 0], [0, 0.12]], 0.3, 0, 0.37, 0); r.rotation.y = 0; kit.box(g, '#8d8a88', 0.12, 0.62, 0.12, 0.02, 0, -0.02); kit.box(g, '#241f24', 0.13, 0.03, 0.13, 0.02, 0.6, -0.02)
  home(kit, g, 'shed', -0.4, 0.02, { w: 0.22, d: 0.4, h: 0.15 }); home(kit, g, 'shed', 0.36, 0.08, { w: 0.2, d: 0.26, h: 0.14, turn: 1.57 }); return g
}
/** A round bale of straw. */
export function bale(kit: Kit, p: P, x: number, z: number, y: number, a: number) { const g = kit.group(p, x, y + 0.045, z); g.rotation.y = a; const b = kit.disk(g, '#e9c667', 0.05, 0.075, 0, 0, -0.037, 0.05, 10); b.rotation.x = Math.PI / 2; const c = kit.disk(g, '#c99a3e', 0.03, 0.08, 0, 0, -0.04, 0.03, 8); c.rotation.x = Math.PI / 2 }
/** Points along +x and eats wheat. */
export function combine(kit: Kit, p: P) {
  const g = kit.live(p), c = '#4f9a3c'; kit.box(g, c, 0.24, 0.11, 0.14, -0.03, 0.06, 0); kit.box(g, '#f0ead8', 0.1, 0.05, 0.12, -0.08, 0.17, 0); kit.box(g, '#8fb7c4', 0.06, 0.08, 0.1, 0.075, 0.16, 0); kit.box(g, c, 0.075, 0.012, 0.115, 0.075, 0.24, 0); kit.box(g, '#d8b03a', 0.05, 0.05, 0.3, 0.155, 0.01, 0); for (const [x, r] of [[0.05, 0.055], [-0.11, 0.036]]) for (const s of [-1, 1]) { const w = kit.disk(g, '#26262c', r, 0.03, x, r, s * 0.075 - 0.015, r, 12); w.rotation.x = Math.PI / 2 }
  const reel = kit.live(g, 0.175, 0.06, 0); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; kit.box(reel, '#c8402f', 0.01, 0.01, 0.29, Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0) } return Object.assign(g, { reel })
}
export function balloon(kit: Kit, p: P, a: string, b: string) {
  const g = kit.live(p); const cloth = [[0.05, -0.27], [0.16, -0.14], [0.25, 0.04], [0.26, 0.16], [0.18, 0.3], [0, 0.36]].map(([r, y]) => new T.Vector2(r, y)); for (let i = 0; i < 8; i++) kit.mesh(g, new T.LatheGeometry(cloth, 3, (i / 8) * TAU, TAU / 8), i % 2 ? a : b); kit.box(g, '#8a5f38', 0.09, 0.08, 0.09, 0, -0.46, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.rod(g, '#4a4038', [x * 0.04, -0.38, z * 0.04], [x * 0.06, -0.25, z * 0.06], 0.004); return g
}
export function birch(kit: Kit, p: P, x: number, z: number, h: number, y: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h * 2.6); kit.disk(g, '#f2efe6', 0.017, 0.2, 0, 0, 0, 0.012, 5); kit.ball(g, dice(x, z) > 0.5 ? '#8fc05a' : '#7fb350', 0.095, 0, 0.27, 0, 0.13) }
export function oak(kit: Kit, p: P, x: number, z: number, h: number, y: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h * 2.6); kit.disk(g, '#6a5442', 0.022, 0.13, 0, 0, 0, 0.018, 5); kit.ball(g, '#5f8f3e', 0.125, 0, 0.215, 0, 0.09); kit.ball(g, '#6d9d47', 0.085, 0.07, 0.2, 0.03, 0.06) }

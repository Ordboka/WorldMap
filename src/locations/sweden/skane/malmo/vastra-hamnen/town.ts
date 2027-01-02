// What stands here besides the houses: the halls of the shipyard, the marina, the trees, and the neighbours across the Sound.
import * as T from 'three'
import { dice, lerp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { leafy, ridge } from '../models'
import { G, R, dry, lay, pile, taken } from './land'

/** The old slipway: a slab of concrete that has lost its ships. It slopes down towards the skate park. */
export const SLIP = { x: -3.16, z: 4.14, turn: 0.707, long: 2.65, wide: 0.72, high: 0.26 }
/** The marina: a long basin between two rows of houses. */
export const MARINA: [P2, P2] = [[2.75, 8.25], [9.7, 5.62]]

export function town(world: World3D) {
  const { kit, root } = world, roads = lay(kit, root)
  // ---------- the yard ----------
  const slip = kit.group(root, SLIP.x, G, SLIP.z), { long: L, wide: W, high: H } = SLIP; slip.rotation.y = SLIP.turn
  kit.cut(slip, '#b9b6ae', [[-L / 2, 0], [L / 2, 0], [L / 2, 0.03], [-L / 2, H]], W); for (const s of [-1, 1]) kit.rod(slip, '#7f8488', [-L / 2, H + 0.012, s * 0.16], [L / 2, 0.042, s * 0.16], 0.014)
  for (let i = 0; i < 6; i++) { const u = -1.15 + (i % 3) * 0.24, y = lerp(H, 0.03, (u + L / 2) / L), b = kit.group(slip, u, y, (i < 3 ? -1 : 1) * 0.27); kit.box(b, '#9a6b42', 0.17, 0.05, 0.12, 0, -0.02, 0); for (let k = 0; k < 5; k++) kit.ball(b, ['#5f9440', '#86b24a', '#4f7f3a', '#d8503c', '#e9a63a'][(i + k) % 5], 0.02, -0.06 + k * 0.03, 0.045, (k % 2) * 0.04 - 0.02) }
  const arch = kit.group(root, 5.24, G, 3.6); arch.rotation.y = 0.372
  for (const s of [-1, 0, 1]) { const curve = Array.from({ length: 13 }, (_, i): P2 => [Math.cos((i / 12) * Math.PI) * 0.235, 0.17 + Math.sin((i / 12) * Math.PI) * 0.2]); kit.cut(arch, '#a5573f', [[0.235, 0], ...curve, [-0.235, 0]], 2.3, s * 0.48, 0, 0); kit.cut(arch, '#8d9297', [...curve.map(([x, y]): P2 => [x * 1.03, y + 0.012]), ...[...curve].reverse().map(([x, y]): P2 => [x, y - 0.004])], 2.34, s * 0.48, 0, 0); for (const e of [-1, 1]) { kit.cut(arch, kit.window, curve.map(([x, y]): P2 => [x * 0.72, 0.18 + (y - 0.17) * 0.72]), 0.012, s * 0.48, 0, e * 1.152); kit.box(arch, '#5d4a42', 0.2, 0.15, 0.012, s * 0.48, 0, e * 1.152) } }
  const hall = kit.group(root, 2.55, G, 4.62); hall.rotation.y = 0.366; kit.box(hall, '#8f4b3a', 0.62, 0.46, 1.84); ridge(kit, hall, '#70757b', 1.86, 0.64, 0.09, 0.46).rotation.y = 0
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) for (const y of [0.06, 0.2, 0.33]) kit.box(hall, dice(i, y * 90 + s) > 0.5 ? kit.window : kit.windowOff, 0.012, 0.085, 0.17, s * 0.312, y, -0.75 + i * 0.25)
  for (const s of [-1, 1]) { kit.box(hall, '#3f5b6e', 0.4, 0.34, 0.012, 0, 0, s * 0.922); for (const x of [-0.1, 0, 0.1]) kit.box(hall, '#2c4150', 0.008, 0.34, 0.016, x, 0, s * 0.922) }
  // ---------- the bubble of glass, with a warm garden in it ----------
  const b = kit.group(root, -4.4, G, -9.9); b.scale.setScalar(1.25); for (const [x, z, h] of [[0, 0, 0.17], [0.05, 0.05, 0.12], [-0.05, 0.03, 0.14]]) { kit.rod(b, '#7a5a42', [x, 0, z], [x, h * 0.6, z], 0.005); kit.ball(b, '#4f8f4a', 0.045, x, h * 0.75, z, 0.04) } kit.ball(b, kit.glass('#d5eef0', 0.35), 0.13, 0, 0.1, 0, 0.14, 0.17); kit.ring(b, '#e9eef0', 0.13, 0.006, 0, 0.01, 0).rotation.x = Math.PI / 2
  // ---------- lights for ships ----------
  for (const [x, z, k] of [[6.21, 9.75, 1], [-0.62, 15.6, 1.25]]) { const g = kit.group(root, x, dry(x, z) ? G : 0, z); g.scale.setScalar(k); kit.disk(g, '#9b958a', 0.14, 0.14, 0, 0, 0, 0.12, 12); kit.disk(g, '#f6f3ea', 0.075, 0.5, 0, 0.14, 0, 0.052, 14); kit.disk(g, '#b9b4a9', 0.09, 0.025, 0, 0.62, 0, 0.09, 14); kit.disk(g, kit.glow('#dfeef2', '#fff0c0'), 0.045, 0.085, 0, 0.645, 0, 0.045, 10); kit.cone(g, '#3f6f5a', 0.065, 0.06, 0, 0.73, 0, 12) }
  // ---------- the marina ----------
  const [a, c] = MARINA, dx = c[0] - a[0], dz = c[1] - a[1], ML = Math.hypot(dx, dz), ux = dx / ML, uz = dz / ML, HULL = ['#ffffff', '#f4f1e6', '#2f4f7a', '#ffffff', '#a8452f', '#e9eef0', '#3f6f5a']
  for (let i = 0; i < 15; i++) { const d = 1.7 + i * 0.36, side = i % 2 ? 1 : -1, x = a[0] + ux * d - uz * side * 0.3, z = a[1] + uz * d + ux * side * 0.3; if (d > ML - 0.5 || dry(x, z)) continue; const g = kit.boat(root, x, z, { color: HULL[i % 7], len: 0.4 + 0.1 * dice(i), y: 0.02, turn: Math.atan2(-uz, ux) + Math.PI / 2 + (side > 0 ? 0 : Math.PI) }); g.userData.live = false; if (i % 3) kit.rod(g, '#e6e8e6', [0.03, 0.06, 0], [0.03, 0.55 + 0.15 * dice(i, 2), 0], 0.006) }
  // ---------- trees: in the parks, along the streets, and hardly any in the north, where the wind is ----------
  let n = 0; for (let i = 0; i < 1500 && n < 210; i++) { const r = Math.sqrt(dice(i, 1)) * (R - 0.6), q = dice(i, 2) * 6.283, x = Math.cos(q) * r, z = Math.sin(q) * r, windy = z < -5.5 && x > 0 || x > 5 && z < 2; if ((windy && dice(i, 5) > 0.06) || taken(x, z, 0.14)) continue; n++; leafy(kit, root, x, z, 0.3 + 0.16 * dice(i, 3), G, i, 0) }
  for (let i = 0; i < 24; i++) { const q = (i / 24) * 6.283, x = 0.1 + Math.cos(q) * 1.5, z = -3 + Math.sin(q) * 1.5; if (!taken(x, z, 0.1)) leafy(kit, root, x, z, 0.36 + 0.1 * dice(i), G, i, 0) }
  // ---------- the other side: Copenhagen behind, and the bridge to it on the left ----------
  const far = pile(kit), PALE = ['#a9c0cf', '#b4c8d5', '#9fb8c9'], D = 20.3, on = (deg: number, r = D): P2 => [Math.sin((deg * Math.PI) / 180) * r, -Math.cos((deg * Math.PI) / 180) * r]
  for (let i = 0; i < 46; i++) { const d = -4 + i * 0.52, [x, z] = on(d, D + 0.5 * dice(i)); far.box(PALE[i % 3], x, 0, z, 0.2, 0.09 + 0.14 * dice(i, 4), 0.16, 0) }
  for (const [d, h] of [[3.5, 0.5], [6, 0.62], [7.4, 0.44], [10.4, 0.56]]) { const [x, z] = on(d); far.box(PALE[2], x, 0, z, 0.075, h * 0.72, 0.075); const m = kit.cone(root, PALE[2], 0.045, h * 0.5, x, h * 0.72, z, 6); m.castShadow = false }
  far.done(root)
  const deck = Array.from({ length: 30 }, (_, i) => { const k = i / 29, [x, z] = on(lerp(-57, -25, k), 20.4); return new T.Vector3(x, 0.1 + 0.34 * Math.sin(k * Math.PI), z) }); kit.mesh(root, new T.TubeGeometry(new T.CatmullRomCurve3(deck), 60, 0.022, 5), '#a9bdca')
  deck.forEach((v, i) => { if (i % 2 === 0) kit.box(root, '#a9bdca', 0.035, v.y, 0.035, v.x, 0, v.z) })
  for (const k of [13, 17]) for (const s of [-0.05, 0.05]) { const v = deck[k]; kit.rod(root, '#9db4c3', [v.x + s, 0, v.z], [v.x + s * 0.8, 1.25, v.z], 0.016); for (const e of [-1, 1]) for (const q of [1, 2, 3]) { const u = deck[Math.round(k + e * q * 0.66)] ?? v; kit.rod(root, '#b7c8d3', [v.x, 1.25 - q * 0.05 + 0.1 - q * 0.05, v.z], [u.x, u.y, u.z], 0.004) } }
  return roads
}

// Djurgården around the finds: the houses of the old shipyard village, Skansen's farms, the villas, the fine street over the water, and oaks.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { leafy } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import { doll, flag, home } from '../../../shared'
import { COPPER, GOLD, SLATE, WHITE, chapman, domed, farm, hip, kastell, panes, ridge, seglora, stone, vasaMuseum, windmill } from '../models'
import { fair } from './fair'
import { R, SQ, ground, land, out, plot, street, ways, wet } from './ground'

/** Where there is paving, not grass. */
export const bare = (x: number, z: number, isle: number) => isle === 2 ? (x < -9.6 && z > 2.6) || (x < -5.4 && z > 3.2 && z < 5.9) || (x < -13.7 && z < -2 && z > -6.2) || (x < -11.6 && z > -2.6 && z < 1.2) : isle === 1 ? (x < -8 && z < -6) || (x > -20 && z > 12) || x < -19 : isle === 5
/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
const KEEP: [number, number, number, number][] = [
  [-12.85, -5.1, 1.15, 1.2], [-12.0, -5.7, 0.75, 0.7], [-14.5, -3.4, 0.9, 1.5], [-15, -5.55, 0.9, 0.75], [-9.5, -1.95, 0.65, 0.65], [-9.5, -0.9, 0.7, 0.7], [-11.25, 0.55, 0.5, 0.55], [-10.9, 1.75, 0.8, 0.7], [-10.8, 4.4, 2.1, 1.75], [-8.4, 1.0, 0.75, 0.75], [-7.3, 2.1, 0.75, 0.7], [-5.7, 0.35, 1.05, 1.25], [-4.3, 2.75, 0.85, 0.75],
  [-3.4, -0.5, 1.0, 1.0], [-2.05, -0.55, 0.5, 0.45], [-1.6, 1.5, 0.95, 0.75], [-0.7, -2.2, 0.35, 0.35], [-1.4, 5.55, 1.1, 0.7], [5.9, -4.2, 1.1, 0.95], [3.1, -2.2, 1.0, 1.05], [7.7, 1.3, 1.05, 1.05], [10.6, 1.6, 1.1, 0.95], [14.2, 1.35, 1.35, 1.35], [17.4, 3.9, 1.1, 0.9], [4.0, 7.9, 1.05, 0.85], [6.3, 6.45, 0.8, 0.9], [2.2, 4.45, 0.5, 0.4], [5.35, 7.35, 0.3, 0.3], [2.85, 8.75, 0.3, 0.3],
  [-12.9, -1.9, 0.9, 0.45], [-8.25, 3.7, 0.35, 0.35], [-2.5, 0.75, 0.3, 0.3], [-3.9, -1.65, 0.4, 0.3], [-1.8, -2.1, 0.5, 0.45], [-11.5, -10.15, 0.5, 0.5], [-13.5, -2.65, 0.3, 0.3], [-7.2, 8.6, 1.6, 1.0], [-15.55, 5.5, 0.5, 0.5], [-17.9, 0.4, 0.4, 0.4], [-12.4, 3.2, 0.4, 0.35],
]
const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)
const PLASTER = ['#e9c99a', '#dcb08a', '#efe0c0', '#c98a6c', '#e4d3b4', '#d9a57c'], ROOFS = ['#4b5058', '#6fa08c', '#5f6a66', '#8c4a38', '#55524f'], WOOD = ['#e8c56a', '#f0e6cc', '#9b3a2c', '#d99a62', '#c9d3c0', '#e3b06a', '#b8603f']

export function town(world: World3D) {
  const { kit, root, every } = world; pave(kit, root, ways, ground); bridges(kit, root); rails(kit, root); fair(world)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = ground(x, z)) => { o.position.set(x, y - 0.008, z); o.rotation.y = turn; o.scale.multiplyScalar(size); return o }

  // ---------- what somebody from here would look for ----------
  put(vasaMuseum(kit, root), [-14.5, -3.4], -1.98, 1.75)
  for (const i of [0, 1, 2]) { const g = put(kit.group(root), [-13.3 + i * 0.42, -2.0 + i * 0.13], -0.3); kit.box(g, '#8f4a36', 0.36, 0.2, 0.5); ridge(kit, g, '#55524f', 0.38, 0.56, 0.16, 0.2); kit.box(g, '#26303f', 0.2, 0.13, 0.51); if (i === 2) kit.box(g, WHITE, 0.24, 0.05, 0.52, 0, 0.15, 0) } // the sheds of the galleys, now full of spirits and Vikings
  { const g = put(kit.group(root), [-13.5, -2.65], 0.5); for (let i = 0; i < 3; i++) { const o = kit.group(g); o.rotation.y = (i / 3) * TAU; if (i !== 1) kit.box(o, '#8d8a88', 0.4, 0.11, 0.02, 0, 0, 0.115) } kit.tree(g, 0, 0, 0.26, 0, '#9acb66') } // the memorial to the Estonia. It is not a find, and there is nothing to tap.
  { const g = put(kit.group(root), [-11.25, 0.55], 1.98), c = '#e3b886'; kit.box(g, c, 0.72, 0.28, 0.62); kit.box(g, '#4b5058', 0.5, 0.1, 0.4, 0, 0.28, 0); kit.box(g, kit.window, 0.46, 0.06, 0.41, 0, 0.3, 0); kit.box(g, WHITE, 0.74, 0.02, 0.64, 0, 0.27, 0); for (let i = 0; i < 4; i++) kit.disk(g, WHITE, 0.018, 0.26, -0.24 + i * 0.16, 0, 0.35); kit.box(g, c, 0.6, 0.03, 0.12, 0, 0.25, 0.33); kit.disk(g, '#a89f90', 0.022, 0.5, 0.5, 0, 0.3); kit.cut(g, '#5f8f7a', [[-0.05, 0], [0.05, 0], [0.03, 0.1], [0.06, 0.16], [0, 0.13], [-0.04, 0.15]], 0.02, 0.5, 0.5, 0.3) } // Liljevalchs, with the archer on his column
  { const g = put(kit.group(root), [-7.3, 2.1], 0.35), c = '#e9cf9a'; kit.disk(g, c, 0.46, 0.34, 0, 0, 0, 0.46, 16); for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * TAU, w = kit.box(g, kit.window, 0.06, 0.12, 0.02, Math.cos(a) * 0.455, 0.14, Math.sin(a) * 0.455); w.rotation.y = Math.PI / 2 - a } kit.disk(g, '#b9473a', 0.49, 0.03, 0, 0.33, 0, 0.49, 16); kit.cone(g, '#6f7a80', 0.49, 0.24, 0, 0.36, 0, 16); kit.disk(g, c, 0.1, 0.1, 0, 0.53, 0, 0.1, 10); kit.cone(g, '#6f7a80', 0.13, 0.12, 0, 0.63, 0, 10); kit.box(g, c, 0.4, 0.3, 0.2, 0, 0, 0.44); ridge(kit, g, '#6f7a80', 0.42, 0.24, 0.1, 0.3, 0, 0.44); kit.sign(g, 'CIRKUS', 0.085, 0, 0.25, 0.55, { bg: '#b9473a', ink: '#fff6df' }); for (const x of [-0.1, 0, 0.1]) kit.box(g, '#6b4632', 0.06, 0.13, 0.21, x, 0, 0.44) } // Cirkus
  { const g = put(kit.group(root), [-8.25, 3.7], 0.2); kit.disk(g, '#f0e2b8', 0.2, 0.22, 0, 0, 0, 0.2, 8); kit.cone(g, SLATE, 0.24, 0.17, 0, 0.22, 0, 8); kit.disk(g, '#f0e2b8', 0.05, 0.08, 0, 0.36, 0, 0.05, 8); kit.cone(g, SLATE, 0.07, 0.12, 0, 0.44, 0, 8); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, w = kit.box(g, kit.window, 0.05, 0.1, 0.02, Math.cos(a) * 0.187, 0.07, Math.sin(a) * 0.187); w.rotation.y = Math.PI / 2 - a } } // the church of the shipyard village
  put(seglora(kit, root), [-2.05, -0.55], 0.26, 1.25).userData.live = false
  { const g = put(kit.group(root), [-0.7, -2.2], 0.2), c = '#a8503a'; kit.disk(g, c, 0.19, 0.95, 0, 0, 0, 0.17, 14); for (let f = 0; f < 3; f++) for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, w = kit.box(g, kit.window, 0.035, 0.09, 0.02, Math.cos(a) * 0.178, 0.2 + f * 0.25, Math.sin(a) * 0.178); w.rotation.y = Math.PI / 2 - a } kit.disk(g, c, 0.17, 0.08, 0, 0.95, 0, 0.23, 14); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; kit.box(g, c, 0.05, 0.06, 0.05, Math.cos(a) * 0.205, 1.03, Math.sin(a) * 0.205) } kit.disk(g, c, 0.07, 0.24, 0, 1.0, 0, 0.065, 10); kit.cone(g, '#55524f', 0.09, 0.14, 0, 1.24, 0, 10); flag(kit, g, 0, 1.36, 0, 0.3).scale.setScalar(0.7) } // Bredablick
  const mills = [put(windmill(kit, root), [-2.5, 0.75], 0.3, 1.25), put(windmill(kit, root), [5.35, 7.35], -0.3, 1.5)]; every((t) => mills.forEach((m, i) => { m.sails.rotation.z = t * (0.5 + i * 0.12) }))
  { const g = put(kit.group(root), [2.2, 4.45], -0.05), c = '#e6c98e'; kit.box(g, c, 0.62, 0.3, 0.34); panes(kit, g, 0.62, 0.34, [0.05, 0.17], 6, 3, [0.045, 0.07]); hip(kit, g, SLATE, 0.66, 0.38, 0.13, 0.3, 0.5); kit.box(g, WHITE, 0.2, 0.015, 0.16, 0, 0.14, 0.24); for (const x of [-0.08, 0.08]) kit.disk(g, WHITE, 0.012, 0.14, x, 0, 0.3) } // Oakhill, inside the loop of the tram
  put(home(kit, root, 'ochre', 0, 0, { w: 0.26, d: 0.4, h: 0.2, turn: 0, chimney: true }), [2.85, 8.75], 1.2)
  { const g = put(kit.group(root), [-11.5, -10.15], -0.3), c = '#e8e0d0'; kit.box(g, c, 0.3, 0.42, 0.66); kit.cut(g, '#6f9f8c', [[-0.17, 0], [0.17, 0], [0, 0.22]], 0.68, 0, 0.42, 0); kit.box(g, c, 0.2, 0.8, 0.2, -0.2, 0, 0.3); kit.cone(g, '#6f9f8c', 0.15, 0.42, -0.2, 0.8, 0.3, 4); panes(kit, g, 0.3, 0.66, [0.12], 2, 5, [0.06, 0.2]) } // Oscar's Church
  put(kastell(kit, root), [-15.55, 5.5], 0.3, 1.25)
  put(domed(kit, root, '#f0dcae', '#5f6a66', 0.55), [-17.9, 0.4], 0.3)
  { const g = chapman(kit, root); g.position.set(-20.0, 0.02, 1.0); g.rotation.y = Math.PI / 2 - 0.1; g.scale.setScalar(0.85) }
  // Two dry docks and a crane on Beckholmen.
  { const g = put(kit.group(root), [-7.2, 8.6], 0.15), y = 0; for (const [x, l] of [[-0.75, 1.3], [0.35, 1.5]]) { kit.box(g, '#8f8a80', 0.5, 0.03, l, x, y, 0.1); kit.box(g, '#3f6f84', 0.36, 0.034, l - 0.12, x, y, 0.14); const b = kit.group(g, x, 0.05, 0.12); b.rotation.y = -Math.PI / 2; kit.boat(b, 0, 0, { color: x < 0 ? '#f4f1e6' : '#26303f', len: 1.05 }).userData.live = false } for (const x of [-0.18]) { kit.rod(g, '#d98a2c', [x, 0, -0.3], [x, 0.85, -0.3], 0.03); kit.rod(g, '#d98a2c', [x - 0.25, 0.72, -0.3], [x + 0.75, 0.95, -0.3], 0.018); kit.rod(g, '#4a4f58', [x + 0.68, 0.93, -0.3], [x + 0.68, 0.5, -0.3], 0.005); kit.box(g, '#d98a2c', 0.1, 0.1, 0.1, x, 0.66, -0.3) } for (const [x, z] of [[-1.15, -0.75], [0.2, -0.85]]) kit.house(kit.group(g, 0, ground(-7.2 + x + z * 0.15, 8.6 + z - x * 0.15) - ground(-7.2, 8.6) - 0.02, 0), '#9b3a2c', x, z, { w: 0.3, d: 0.4, h: 0.2, roof: '#55524f', chimney: false, turn: 1.5 }) }

  // ---------- rows of houses ----------
  const FINE = 0.09, taken = new Set<number>(), key = (x: number, z: number) => Math.round(x / FINE) * 1000 + Math.round(z / FINE)
  /** Takes a piece of ground, if nobody else has it. */
  const claim = (x: number, z: number, w: number, d: number, turn: number, gap: number, most: number) => {
    const c = Math.cos(turn), s = Math.sin(turn), a = (w + gap) / 2, b = (d + gap) / 2, ex = Math.abs(a * c) + Math.abs(b * s), ez = Math.abs(a * s) + Math.abs(b * c)
    if (KEEP.some(([p, q, u, v]) => Math.abs(x - p) < u + ex && Math.abs(z - q) < v + ez)) return
    const spots: number[] = [], nu = Math.ceil((w + gap) / FINE), nv = Math.ceil((d + gap) / FINE)
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu - 0.5) * (w + gap), v = (j / nv - 0.5) * (d + gap), k = key(x + u * c + v * s, z - u * s + v * c); if (taken.has(k)) return; spots.push(k) }
    const y = plot(x, z, w + gap, d + gap, turn, most); if (y < 0) return
    for (const k of spots) taken.add(k); const low = Math.floor(y); return { low: low / 1000, high: (y - low) * 10 }
  }
  let nr = 0
  const foot = (x: number, z: number, w: number, d: number, turn: number, low: number, high: number) => { if (high - low > 0.03) put(kit.box(root, '#8f867a', w + 0.035, high - low + 0.05, d + 0.035), [x, z], turn, 1, low - 0.03) }
  const fill = ([x0, x1, z0, z1]: number[], turn: number, sizes: P2[], build: (w: number, d: number, i: number) => T.Object3D, { gap = 0.07, share = 1, step = 0.13, isle = 2, most = 0.25, deep = 9 } = {}) => {
    for (const [w, d] of sizes) for (let z = z0; z < z1; z += step) for (let x = x0; x < x1; x += step) { if ((share < 1 && dice(Math.round(x * 2.2), Math.round(z * 2.2)) > share) || out(x, z) > 0.96 || (deep < 9 && street(x, z) > deep) || land(x, z) !== isle) continue; const y = claim(x, z, w, d, turn, gap, most); if (!y) continue; foot(x, z, w, d, turn, y.low, y.high); put(build(w, d, nr++), [x, z], turn, 1, y.high) }
  }
  const row = (walls: string[], tall: number) => (w: number, d: number, i: number) => stone(kit, root, walls[Math.floor(dice(i, 2) * walls.length)], ROOFS[Math.floor(dice(i, 3) * 5)], w, tall * (0.9 + 0.2 * dice(i, 4)), d, 4, false)
  const cottage = (w: number, d: number, i: number) => { const g = kit.group(root); kit.house(g, WOOD[i % 7], 0, 0, { w: w * 0.9, d, h: 0.22, roof: ['#a4533d', '#5b5560', '#8c4a38'][i % 3], chimney: i % 2 === 0, pitch: 0.45, floors: 1 }); return g }
  // The finest address in town, along the water, with a tower at every other corner.
  for (let i = 0; i < 12; i++) { const k = i / 11, x = -18.0 + 5.1 * k, z = -7.42 - 1.85 * k ** 1.15 - 0.05, turn = 0.33; const y = claim(x, z, 0.42, 0.4, turn, 0, 0.3); if (!y) continue; const g = put(row(PLASTER, 0.62)(0.42, 0.4, nr++), [x, z], turn, 1, y.high); foot(x, z, 0.42, 0.4, turn, y.low, y.high); if (i % 3 === 1) { kit.disk(g, '#e4d3b4', 0.08, 0.72, 0.16, 0, 0.17, 0.08, 10); kit.cone(g, COPPER, 0.1, 0.24, 0.16, 0.72, 0.17, 10); kit.ball(g, GOLD, 0.014, 0.16, 0.97, 0.17) } }
  fill([-18, -5, -13, -8.8], 0.1, [[0.7, 0.46], [0.42, 0.4]], row(PLASTER, 0.55), { isle: 1, gap: 0.1 })
  fill([-7.6, 1, -12.5, -9.1], 0.1, [[0.42, 0.34]], row(['#e8dcc0', '#d9b48e', '#c98a6a', '#a8553e'], 0.34), { isle: 1, gap: 0.3, share: 0.5 }) // embassies
  fill([-21.6, -17.2, -6.6, -1.5], 0.5, [[0.5, 0.36], [0.3, 0.3]], row(PLASTER, 0.5), { isle: 1, gap: 0.12 })
  fill([-21.6, -15, -1.4, 11], 1.25, [[0.44, 0.3], [0.26, 0.24]], row(['#e3a64a', '#d98a4a', '#eebf62', '#e9c99a'], 0.44), { isle: 1, gap: 0.1, share: 0.8 })
  fill([-19.3, -16.5, -2.2, 3], 0.35, [[0.62, 0.24]], row(['#eccb82', '#f0dcae'], 0.28), { isle: 3, gap: 0.25 })
  // The shipyard village: 1700s, wood, and everybody's favourite colour.
  for (const [x, z, t] of [[-9.0, 3.5, 0.5], [-8.75, 4.2, 0.4], [-8.4, 4.75, 0.4], [-7.75, 4.35, 0.4], [-7.5, 4.95, 0.2], [-7.85, 5.35, 0.2], [-7.1, 4.35, 1.9], [-7.1, 5.4, 0.1], [-5.75, 4.55, 1.7], [-5.7, 5.05, 1.7], [-5.4, 5.5, 0.1], [-4.9, 5.0, 0.2], [-4.45, 5.3, 0.2], [-8.5, 5.4, 0.3]]) { const y = claim(x, z, 0.28, 0.4, t, 0.03, 0.3); if (y) { foot(x, z, 0.26, 0.4, t, y.low, y.high); put(cottage(0.28, 0.4, nr++), [x, z], t, 1, y.high) } }
  fill([-8.9, -4.2, 3.9, 5.7], 0.3, [[0.26, 0.34]], cottage, { gap: 0.06 })
  // Skansen's farms, around the green.
  for (const [x, z, t] of [[-4.55, -0.6, 1.5], [-4.5, -1.15, 1.2], [-3.3, -1.75, 0.1], [-2.75, -1.55, -0.3], [-2.3, -1.3, 0.2], [-2.3, 0.15, 1.6], [-4.3, 0.75, 0.3], [-3.7, 1.0, -0.1], [-3.1, 1.2, 0.2], [-0.5, -1.0, 0.8], [-0.1, -1.5, 0.3], [-6.9, -0.7, 0.4], [-6.4, -1.1, 0.2], [-0.3, 0.3, 1.4], [0.2, -0.2, 0.9], [-2.6, 1.7, 1.2]]) { const y = claim(x, z, 0.28, 0.38, t, 0.03, 0.4); if (y) { foot(x, z, 0.26, 0.36, t, y.low, y.high); put(farm(kit, root, nr++), [x, z], t, 1, y.high).userData.live = false } }
  // Villas along the roads in the east.
  fill([0, 15.5, 2.4, 6.6], 0.2, [[0.34, 0.3]], (w, d, i) => { const g = kit.group(root), c = ['#f0e2b8', '#f4f1e6', '#e6b98c', '#d9c8a0'][i % 4]; kit.box(g, c, w, 0.24, d); panes(kit, g, w, d, [0.04, 0.14], 3, 3, [0.045, 0.06]); hip(kit, g, ['#8c4a38', '#4b5058', '#6fa08c'][i % 3], w + 0.04, d + 0.04, 0.13, 0.24, 0.35); kit.box(g, WHITE, 0.14, 0.13, 0.07, 0, 0, d / 2 + 0.03); return g }, { gap: 0.5, share: 0.4, deep: 0.75 })
  fill([4, 15, -11, -4], 0.5, [[0.44, 0.3]], row(['#e8dcc0', '#d9b48e', '#e6c98e'], 0.3), { isle: 1, gap: 0.6, share: 0.22 })
  // The far shore: old mills on the rocks in Nacka, and the quay of Söder.
  fill([5, 15.5, 8.8, 13.4], 0.45, [[0.5, 0.3], [0.3, 0.26]], row(['#b8603f', '#e8dcc0', '#d9a57c', '#c9b79a'], 0.32), { isle: 7, gap: 0.22, share: 0.5 })
  fill([-18, 4, 9, 14.9], -0.15, [[0.6, 0.26], [0.34, 0.26]], row(['#d9b48e', '#c98a6c', '#e4d3b4', '#b8603f'], 0.3), { isle: 1, gap: 0.16, share: 0.75 })

  // ---------- green: oaks in the east, lilacs never far away ----------
  const leaves = ['#7fb553', '#8fc05a', '#6fa54b', '#9acb66'], oakLeaves = ['#5f9444', '#6b9f49', '#578a40'], grown = new Set<number>(), cellOf = (x: number, z: number) => Math.round(x / 0.34) * 1000 + Math.round(z / 0.34)
  for (let i = 0, k = 0; i < 5200 && k < 640; i++) {
    const x = (dice(i, 1) * 2 - 1) * R * SQ, z = (dice(i, 2) * 2 - 1) * R; if (out(x, z) > 0.97) continue
    const c = cellOf(x, z); if (grown.has(c) || kept(x, z, 0.14)) continue
    if ([[0, 0], [0.14, 0], [-0.14, 0], [0, 0.14], [0, -0.14]].some(([a, b]) => taken.has(key(x + a, z + b)))) continue
    const n = land(x, z); if (!n || bare(x, z, n) && dice(i, 3) > 0.12) continue
    if (n === 2 && x > 1 && Math.sin(x * 0.9 + 1) * Math.cos(z * 1.1) > 0.45) continue // open fields between the woods
    if (wet(x, z) < 0.16 || street(x, z) < 0.2) continue
    grown.add(c); k++; const h = 0.34 + 0.2 * dice(i, 5), y = ground(x, z) - 0.012
    if (n === 2 && i % 4 === 1 && x > -6) oak(kit, root, x, z, h * 1.15, y, oakLeaves[i % 3]); else if (i % 7 === 2 && n !== 2) kit.spruce(root, x, z, h * 1.25, y, { color: '#4f8a55' }); else leafy(kit.tree(root, x, z, h, y, leaves[i % 4]))
  }
  people(kit, root)
}

/** An oak: short in the leg and wide at the top. */
export function oak(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, colour = '#5f9444') {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = x * 7
  kit.disk(g, '#6f5a48', 0.12, 0.4, 0, 0, 0, 0.07, 7); for (const s of [-1, 1]) kit.rod(g, '#6f5a48', [0, 0.3, 0], [s * 0.26, 0.58, s * 0.08], 0.035)
  for (const [a, b, c, r] of [[0, 0.78, 0, 0.3], [0.3, 0.64, 0.08, 0.24], [-0.3, 0.66, -0.06, 0.25], [0.04, 0.64, 0.28, 0.22], [-0.05, 0.66, -0.28, 0.22]]) kit.ball(g, colour, r, a, b, c, r * 0.78)
  return leafy(g)
}

/** Parapets and piers, and the four gods of Djurgårdsbron. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return; const turn = Math.atan2(-p.dz, p.dx), main = w.name === 'djur'
    for (const s of [-1, 1]) { const at: [number, number, number] = [p.x - p.dz * s * (w.half + 0.012), p.y - 0.02, p.z + p.dx * s * (w.half + 0.012)]; kit.box(root, main ? '#2f5a4a' : '#9aa0a3', 0.11, 0.016, 0.02, at[0], at[1] + 0.055, at[2]).rotation.y = turn; kit.box(root, main ? '#2f5a4a' : '#9aa0a3', 0.014, 0.07, 0.014, ...at); if (main) kit.box(root, '#3f6a58', 0.11, 0.05, 0.02, at[0], at[1] - 0.05, at[2]).rotation.y = turn }
    since += 0.1; if (since > 0.38 && wet(p.x, p.z) < -0.05) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#b9ad9b', 0.1, p.y + 0.02, w.half * 1.8) } }) }
}
/** Where the tram has its rails: a pair on each side of the street, and one pair around the loop. */
function rails(kit: Kit, root: T.Object3D) {
  const pos: number[] = []
  for (const [name, end] of [['strand', -12.35], ['djur', 3.2], ['loop', 99]] as const) for (const lane of name === 'loop' ? [0.0] : [-0.08, 0.08]) for (const off of [-0.03, 0.03]) {
    let was: number[] | undefined
    for (const p of ways.way(name).dots) { if (p.x > end || (name === 'djur' && p.z < -9)) break; const at = (s: number) => [p.x - p.dz * s, p.y + 0.004, p.z + p.dx * s], now = [...at(lane + off + 0.007), ...at(lane + off - 0.007)]; if (was) pos.push(...was.slice(0, 3), ...now.slice(0, 3), ...was.slice(3), ...was.slice(3), ...now.slice(0, 3), ...now.slice(3)); was = now }
  }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); kit.mesh(root, b, '#6d7078')
}

function people(kit: Kit, root: T.Object3D) {
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#f1ede2', '#2f4a66', '#e88a4a'], spots: P2[] = []
  for (let i = 0, k = 0; i < 3000 && k < 120; i++) { const west = i % 4 !== 0, x = west ? -15.5 + 13 * dice(i, 43) : -2 + 18 * dice(i, 43), z = west ? -7 + 13 * dice(i, 44) : -6 + 13 * dice(i, 44); if (out(x, z) > 0.94 || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.26) || kept(x, z, 0.06) || land(x, z) !== 2) continue; const s = street(x, z); if (!(s > 0.035 && s < (x < -9 ? 0.3 : 0.07)) || wet(x, z) < 0.1) continue; k++; spots.push([x, z]); const g = doll(kit, root, COATS[i % 9], { skirt: i % 3 === 1 ? COATS[(i * 4) % 9] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4], trousers: ['#3a4660', '#8a7a68', '#2f3440'][i % 3] }); g.position.set(x, ground(x, z), z); g.rotation.y = dice(i, 41) * TAU; g.scale.setScalar(0.34); g.userData.live = false }

}

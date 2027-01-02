import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import { fairway } from '@/engine/lane'
import { dress, shuttle } from '../land'
import { home } from '../shared'
import { OVAL, ground, june } from './ground'
import place from './location'
import { juniper, lambgift, light, liner, mill, pine, rauk, rock, sheep, yellowFerry } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import seaways from './seaways.json'

export default defineScene(place, {
  // From the south, with the whole island lying there like a ship that is heading for Finland.
  view: { yaw: -6, pitch: 47, distance: 56, target: [0.4, 0, 3.4], portrait: { yaw: -18, pitch: 55, distance: 62, target: [-0.3, 0, -2.6] } },
  // The light that painters come here for.
  sky: { day: ['#6db9dd', '#fdf3dc'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), { at, floor } = land
    kit.island(root, { r: land.rim, ...OVAL, top: kit.water('#1a7596', '#5cbcc6'), soil: '#d8cdb2', rock: '#b3a98f' })
    const lines = dress(kit, root, land, { tint: june, lake: ['#3a9aa8', '#a5e0d8'], road: '#8a867e' })
    waters('gotland', { lane: fairway(seaways.gotland, { height: land.height, size: 2.6 }), size: 2.6, far: 1.4 }); waters('oskarshamn', { lane: fairway(seaways.oskarshamn, { height: land.height, size: 2.6 }), size: 2.6, far: 1.4 })
    locate(land.locate); beyond(land)

    // ---------- the shallows: white limestone under clear water ----------
    {
      const S = 0.3, n = Math.ceil(land.rim / S), pos: number[] = [], col: number[] = [], deep = new T.Color('#1a7596'), mid = new T.Color('#2fa6b0'), near = new T.Color('#8fe3d3'), c = new T.Color()
      const dry = new Map<number, boolean>(), wet = (i: number, j: number) => { const k = i * 4096 + j; let v = dry.get(k); if (v === undefined) dry.set(k, (v = land.height(i * S, j * S) > 0)); return v }
      const depth = (i: number, j: number) => { let d = 9; for (let a = -7; a <= 7; a++) for (let b = -7; b <= 7; b++) if (a * a + b * b < d * d && wet(i + a, j + b)) d = Math.hypot(a, b); return Math.min(1, (d * S) / (1.5 + 0.35 * Math.sin(i * 0.5) * Math.sin(j * 0.4))) }, known = new Map<number, number>(), D = (i: number, j: number) => { const k = i * 4096 + j; let v = known.get(k); if (v === undefined) known.set(k, (v = depth(i, j))); return v }
      for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) { const q = [[i, j], [i, j + 1], [i + 1, j], [i + 1, j + 1]] as const; if (q.every(([a, b]) => D(a, b) >= 1) || !q.every(([a, b]) => land.out(a * S, b * S) < land.rim)) continue; for (const k of [0, 1, 2, 2, 1, 3]) { const [a, b] = q[k], d = D(a, b); pos.push(a * S, 0.006, b * S); if (d < 0.4) c.lerpColors(near, mid, d / 0.4); else c.lerpColors(mid, deep, (d - 0.4) / 0.6); col.push(c.r, c.g, c.b) } }
      const paint = kit.water('#ffffff', '#5cbcc6'); paint.vertexColors = true; const m = kit.mesh(root, kit.colored(pos, col), paint); m.userData.keep = true; m.receiveShadow = true
    }

    // ---------- the shows need their places before anything grows ----------
    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)

    // ---------- houses of plastered limestone, and small things that belong to them ----------
    for (const h of land.homes) home(kit, root, h.i % 7 === 5 ? 'falu' : 'gotland', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i, wall: h.i % 5 === 2 ? '#f0d9a8' : h.i % 7 === 5 ? undefined : ['#f4eee0', '#ece3cf'][h.i % 2] })
    const put = (lat: number, lon: number, r = 0.25) => { const [x, z] = land.clearing(lat, lon, r, Math.min(r, 0.28)); return { x, z, g: kit.group(root, x, floor(x, z) - 0.02, z) } }
    const sails = [[57.29, 18.7], [57.4, 18.82], [57.05, 18.34], [57.94, 19.3], [57.18, 18.29], [57.83, 18.72], [57.12, 18.4]].map(([a, b], i) => { const { g } = put(a, b); g.rotation.y = -0.5 + 0.25 * i; return mill(kit, g, 0.58) })
    for (const [a, b] of [[57.91, 19.12], [57.85, 18.68], [57.3, 18.55]]) { const { g } = put(a, b, 0.24); g.rotation.y = b * 9; lambgift(kit, g) }
    const flock = [[57.95, 19.3], [57.93, 19.15], [57.36, 18.42], [57.2, 18.3], [57.03, 18.24], [57.78, 18.6], [57.47, 18.75], [57.3, 18.28], [57.87, 18.8]].flatMap(([a, b], k) => { const { x, z } = put(a, b, 0.34); return [0, 1, 2].map((i) => { const o = sheep(kit, root, 0.72, i + k), u = x + 0.2 * Math.cos(i * 2.1 + k), v = z + 0.17 * Math.sin(i * 2.1 + k); o.position.set(u, floor(u, v) - 0.01, v); o.rotation.y = i * 2.2 + k; return o }) })
    // Lighthouses: Hoburgen in the south, Fårö in the east, and Gotska Sandön all alone in the north, on its sand.
    for (const [a, b, h, band] of [[56.93, 18.155, 0.6, ''], [57.958, 19.345, 0.6, '#c8402f'], [58.39, 19.2, 0.55, '']] as const) { const { g } = put(a, b, 0.2); light(kit, g, h, band) }
    // The Old Man of Hoburgen, who has been looking out to sea with that nose since the ice left.
    { const h = land.spot('hoburgen'), g = kit.group(root, h.x, h.y - 0.02, h.z); g.scale.setScalar(0.85); g.rotation.y = 0.6; rock(kit, g, [[0.34, -0.05], [0.3, 0.14], [0.2, 0.22], [0.16, 0.32]], 3); rock(kit, g, [[0.13, 0], [0.17, 0.1, -0.02], [0.18, 0.24, -0.02], [0.12, 0.34, -0.05]], 7).position.y = 0.3; rock(kit, g, [[0.05, 0], [0.065, 0.05, 0.02], [0.03, 0.12]], 2).position.set(0.17, 0.42, 0); rock(kit, g, [[0.06, 0], [0.09, 0.05, 0.02], [0.05, 0.08]], 5).position.set(0.13, 0.3, 0) }
    // More stacks along the shores where they really stand: Folhammar, Lergrav, Holmhällar.
    ;[[57.363, 18.735], [57.782, 18.955], [56.93, 18.235], [57.9, 19.31]].forEach(([a, b], k) => { const [x, z] = at(a, b); for (let i = 0; i < 4; i++) { const u = x + 0.22 * i - 0.3, v = z + 0.16 * (i % 2), y = Math.max(-0.03, floor(u, v)); if (y > 0.05 && !land.free(u, v, 0.14)) continue; const g = kit.group(root, 0, y, 0); rauk(kit, g, u, v, 0.26 + 0.14 * dice(i, k), i + k * 5) } })

    // ---------- pines that lean away from the wind, junipers on the bare rock, and leafy meadows in the middle ----------
    land.plant(900, (x, z, m, i) => {
      const north = z < -5, wild = 0.5 + 0.5 * Math.sin(x * 1.1 + 1) * Math.sin(z * 0.8); if (dice(i, 1) > (north ? 0.85 : 0.3 + 0.55 * wild)) return
      const size = 0.42 + 0.2 * dice(i, 2); if (dice(i, 6) < (north ? 0.4 : 0.22)) return (a, b, y) => juniper(kit, root, a, y, b, 0.5 + 0.35 * dice(i, 4), i)
      if (!north && m < 45 && dice(i, 7) > 0.62) return (a, b, y) => kit.tree(root, a, b, size * 0.8, y, ['#83ad5a', '#74a052', '#94b866'][i % 3]); return (a, b, y) => pine(kit, root, a, y, b, size, i)
    }, { room: 0.25 })
    // Poppies in the fields and blue viper's bugloss along the shore, in patches.
    for (let k = 0, n = 0; k < 400 && n < 46; k++) { const x = lerp(-7, 9, dice(k, 21)), z = lerp(-11, 14, dice(k, 22)); if (!land.free(x, z, 0.12)) continue; n++; const blue = dice(k, 5) > 0.55; for (let i = 0; i < 9; i++) { const u = x + 0.26 * Math.cos(i * 2.4) * Math.sqrt(i / 9), v = z + 0.2 * Math.sin(i * 2.4) * Math.sqrt(i / 9); if (!land.free(u, v, 0.02)) continue; const y = floor(u, v); if (blue) kit.ball(root, i % 3 ? '#4f63c8' : '#7a6fd0', 0.017, u, y + 0.03, v, 0.045); else kit.ball(root, i % 4 ? '#e2382c' : '#ef5a3c', 0.026, u, y + 0.022, v, 0.018) } }

    // ---------- traffic: no railway here, only roads and boats ----------
    const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.35); return g }), ship = carries(liner(kit, root, 1.7), 'gotland', 'oskarshamn'), sound2 = yellowFerry(kit, root, 0.5), yacht = [0, 1, 2, 3].map((i) => { const b = kit.live(root); kit.boat(b, 0, 0, { len: 0.42, color: '#fbfaf5', cabin: '' }); kit.rod(b, '#8a6a4c', [0.02, 0.05, 0], [0.02, 0.55, 0], 0.01); kit.cut(b, i === 2 ? '#c8402f' : '#ffffff', [[0.03, 0.1], [0.03, 0.54], [0.2, 0.1]], 0.008); kit.cut(b, '#f7f2e4', [[0.01, 0.12], [0.01, 0.5], [-0.17, 0.12]], 0.008); return b })
    const p = (a: number, b: number) => { const [x, z] = at(a, b); return new T.Vector3(x, 0, z) }, visby = land.spot('visby'), course = new T.CatmullRomCurve3([new T.Vector3(visby.x - 1.95, 0, visby.z + 0.75), new T.Vector3(visby.x - 2.3, 0, visby.z - 0.6), p(57.85, 18.0), p(58.02, 18.12)]), F = [[57.8715, 19.071], [57.882, 19.088]].map(([a, b]) => p(a, b)), way = new T.Vector3()
    const gulls = Array.from({ length: 6 }, (_, i) => kit.gull(root, 0, 0, 0, 0.55, i % 2 ? '#ffffff' : '#e8ecec')), clouds = [[-8, 6.6, -10, 1.2], [10, 6.2, -4, 1], [-7, 6, 12, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s)), roads = [lines.r140, lines.r142, lines.r148]
    every((t) => {
      roads.forEach((l, i) => { shuttle([cars[i * 2]], l, t + i * 9, 0.5, undefined, 0.48, 0.055); shuttle([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.45, undefined, 0.48, 0.055) })
      // To the mainland and back, stern first into the harbour as the real one does it, more or less.
      const k = (t * 0.011) % 1, go = k < 0.44 ? ramp(k, 0.02, 0.42) : 1 - ramp(k, 0.54, 0.94), d = 0.01; course.getPointAt(Math.min(1, Math.max(0, go)), way); ship.position.set(way.x, 0.01 + 0.008 * Math.sin(t), way.z); const tan = course.getTangentAt(Math.min(1 - d, Math.max(d, go))); ship.rotation.y = Math.atan2(-tan.z, tan.x); const far = land.out(way.x, way.z); void far
      const f = (t * 0.05) % 2, c = ramp(f < 1 ? f : 2 - f, 0.12, 0.88); sound2.position.lerpVectors(F[0], F[1], c); sound2.rotation.y = Math.atan2(-(F[1].z - F[0].z), F[1].x - F[0].x)
      yacht.forEach((b, i) => { const [x, z, r] = [[-9.4, 5, 0.7], [6.8, 3.2, 1.0], [8.6, -5.4, 0.7], [-3.4, -10.5, 0.8]][i], a = t * 0.07 + i * 1.7; b.position.set(x + Math.cos(a) * r, 0.01, z + Math.sin(a) * r * 1.4); b.rotation.set(0.12 * Math.sin(t * 0.8 + i), -Math.atan2(Math.cos(a) * 1.4, -Math.sin(a)), 0, 'YXZ') })
      sails.forEach((o, i) => { o.rotation.z = -t * (0.7 + 0.1 * i) }); flock.forEach((o, i) => { o.head.rotation.z = -0.7 * ramp(Math.sin(t * 0.5 + i * 1.9), -0.2, 0.3) }); clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
      const kx = at(57.3, 17.99); gulls.forEach((b, i) => { const a = t * 0.4 + (i * TAU) / 6; b.position.set(kx[0] + Math.cos(a) * (1.3 + i * 0.1), 1.6 + 0.2 * Math.sin(t * 0.6 + i), kx[1] + Math.sin(a) * 1.1); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
    })
  },
})

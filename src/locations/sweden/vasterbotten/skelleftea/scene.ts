import * as T from 'three'
import { defineScene } from '@/core/types'
import type { Roof } from '@/engine/cars'
import { TAU, dice, lerp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { drive } from '@/locations/norway/finnmark/alta/ways'
import { bus as anyBus } from '../../vehicles'
import { apart, manners } from '../../manners'
import { doll, limb } from '../../shared'
import { PATH, POOL, R, SPAN, at, dry, floor, ground, net, pave, terrain, ways } from './land'
import place from './location'
import { SNOW, freight } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { town } from './town'

export default defineScene(place, {
  // From the south, over the ice: the church town and the white church on the left, the tower of wood in the middle of town, and the river all along.
  view: { yaw: 8, pitch: 34, distance: 30, target: [-0.8, 0.4, 0.4], portrait: { yaw: 8, pitch: 44, distance: 41, target: [-0.6, 0.4, 0.4] } },
  outside: { snow: true, houses: 0.12, woods: 0.9 },
  sky: { day: ['#16266a', '#e79a90'], night: ['#050920', '#1a2a5e'] },
  build(world) {
    const { kit, root, every, locate } = world, ice = '#6aa3cc'
    kit.island(root, { r: R, top: kit.paint(ice) as never, soil: '#4f5a8c', rock: '#474a70' })
    terrain(kit, root); locate(at.spot(ground))

    // ---------- the ice: snow blown over it, cracks, and a ring swept clean for skaters ----------
    for (let i = 0, n = 0; i < 900 && n < 150; i++) { const x = (dice(i, 61) * 2 - 1) * R, z = -5 + 13 * dice(i, 62), d = dry(x, z), r = 0.25 + 0.5 * dice(i, 63); if (d > -r * 0.3 || Math.hypot(x, z) > R - r - 0.1 || Math.hypot(x - POOL[0], z - POOL[1]) < 1.3 + r) continue; n++; const q = kit.disk(root, ['#86b2da', '#93bce2', '#7cabd4'][i % 3], r, 0.006, x, 0.0012 * (i % 3), z, r * 0.96, 9); q.scale.z = 0.35 + 0.2 * dice(i, 64); q.rotation.y = 0.35 * (dice(i, 65) - 0.5) }
    // Under the old bridge the current is too strong to freeze.
    const open = kit.water('#1d3f86', '#5f8fdc'); for (const [k, r] of [[0.28, 0.34], [0.5, 0.42], [0.72, 0.3]]) { const x = lerp(SPAN[0][0], SPAN[1][0], k) + 0.1, z = lerp(SPAN[0][1], SPAN[1][1], k) - 0.05, q = kit.disk(root, open, r, 0.004, x, 0.006, z, r, 16); q.scale.x = 1.7; q.rotation.y = -0.35 }

    // ---------- roads, the railway, and everybody who lives here ----------
    const packed = '#6a78ab', main = '#59669a'
    for (const [name, w] of Object.entries(ways)) if (name === 'rail') { pave(kit, root, w, '#7a86b4'); for (const s of [-1, 1]) kit.tube(root, '#d8e2fa', w.pts.filter((p) => Math.hypot(p.x, p.z) < R - 0.05).filter((_, i, l) => i % 6 === 0 || i === l.length - 1).map((p) => [p.x - p.dz * s * 0.05, p.y + 0.012, p.z + p.dx * s * 0.05]), 0.009) } else pave(kit, root, w, name === 'e4' || name === 'r95' ? main : packed, name === 'lejon' ? null : '#9aa9d6')
    const pipes = town(kit, root)

    // ---------- traffic ----------
    const lanes = [net.lane([ways.e4, 0, 1]), net.lane([ways.e4, 1, 0]), net.lane([ways.r95, 0, 1]), net.lane([ways.r95, 1, 0]), net.lane([ways.skram, 0, 1]), net.lane([ways.skram, 1, 0])].map((l) => { const on = l.filter((p) => Math.hypot(p.x, p.z) < R - 0.1); return on.map((p) => ({ ...p, s: p.s - on[0].s })) })
    const fleet = [['#d9574a', 0, 0], ['#e8edf8', 0, 0.5], ['#8fa7c9', 1, 0.2], ['#3f7fae', 1, 0.7], ['truck', 2, 0.1], ['#e3b04a', 2, 0.6], ['#7a8fc4', 3, 0.35], ['bus', 4, 0.05], ['#4d9a7e', 4, 0.55], ['#c9d3ea', 5, 0.3], ['#a8483a', 5, 0.8]].map(([kind, lane, at]) => {
      const g = kit.live(root); g.name = kind === 'bus' ? 'vehicle skelleftea' : 'vehicle'
      if (kind === 'bus') anyBus(kit, g, 'skelleftea', { len: 0.48, h: 0.17, w: 0.115, to: '1 Fäbodgatan' })
      else if (kind === 'truck') { kit.box(g, '#4f6fb0', 0.13, 0.17, 0.115, 0.27, 0.03, 0); kit.box(g, '#e9edf7', 0.42, 0.18, 0.115, -0.03, 0.05, 0); for (const x of [0.26, -0.14]) for (const z of [-0.06, 0.06]) kit.disk(g, '#1d1f2a', 0.035, 0.03, x, 0.035, z - 0.015, 0.035, 10).rotation.x = Math.PI / 2 }
      else { const c = kit.car(g, kind as string); c.scale.set(0.46, 0.46, 0.38); const { y, x, long } = c.userData.roof as Roof; kit.box(c, SNOW, long - 0.01, 0.026, 0.19, x, y - 0.005, 0) }
      kit.halo(g, '#ffe6a8', 0.42, 0.36, 0.07, 0, { always: true, strength: 0.4 }); return { g, l: lanes[lane as number], at: at as number, v: 0.56, half: kind === 'bus' ? 0.26 : kind === 'truck' ? 0.33 : 0.13 }
    })
    const rails = ways.rail.pts.map((p) => ({ x: p.x, y: p.y + 0.012, z: p.z })).filter((p) => Math.hypot(p.x, p.z) < R - 0.05), run = rails.map((p, i) => ({ ...p, s: 0 })); for (let i = 1; i < run.length; i++) run[i].s = run[i - 1].s + Math.hypot(run[i].x - run[i - 1].x, run[i].z - run[i - 1].z)
    const train = freight(kit, root), long = run.at(-1)!.s

    // ---------- people on the ice and in the park ----------
    const RING: P2 = [4.4, 2.55], skaters = Array.from({ length: 6 }, (_, i) => { const c = ['#e8583f', '#ffd23f', '#38b28a', '#f3a0b4', '#5f8fe0', '#f4f1ea'][i], g = doll(kit, root, c, { hat: ['#ffd23f', '#e8583f', '#f4f1ea', '#38b28a', '#ffd23f', '#e8583f'][i], trousers: '#2f3a66' }); g.scale.setScalar(i === 4 ? 0.34 : 0.44); return g })
    { const q = kit.disk(root, '#4f8dbf', 0.78, 0.004, RING[0], 0.006, RING[1], 0.78, 34); q.scale.x = 1.45; for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; kit.ball(root, SNOW, 0.08, RING[0] + Math.cos(a) * 1.2, 0.02, RING[1] + Math.sin(a) * 0.85, 0.04) } }
    // Two against two, and a goal at each end.
    const RINK: P2 = [8.3, 2.95], puck = kit.live(root); kit.disk(puck, '#1b2036', 0.022, 0.014); const teams = [0, 1, 2, 3].map((i) => { const c = i % 2 ? '#f6c62f' : '#e9edf7', g = doll(kit, root, c, { trousers: '#23305e', hat: i % 2 ? '#23305e' : '#d9574a' }), a = limb(kit, g, c, 1); a.rotation.x = -0.9; kit.rod(a, '#b98a55', [0, -0.1, 0], [0, -0.34, 0.02], 0.012); kit.box(a, '#b98a55', 0.03, 0.02, 0.1, 0, -0.36, 0.04); g.scale.setScalar(0.42); return g })
    { kit.box(root, '#4f8dbf', 1.7, 0.005, 0.8, RINK[0], 0.006, RINK[1]); for (const s of [-1, 1]) { kit.box(root, SNOW, 1.8, 0.05, 0.06, RINK[0], 0, RINK[1] + s * 0.44); kit.box(root, '#d9574a', 0.012, 0.006, 0.8, RINK[0] + s * 0.6, 0.007, RINK[1]); const g = kit.group(root, RINK[0] + s * 0.76, 0, RINK[1]); for (const z of [-0.13, 0.13]) kit.rod(g, '#d9574a', [0, 0, z], [0, 0.15, z], 0.01); kit.rod(g, '#d9574a', [0, 0.15, -0.13], [0, 0.15, 0.13], 0.01); kit.box(g, '#dfe7fa', 0.01, 0.13, 0.26, s * 0.06, 0, 0) } }
    // A walk with the dog, and an old lady on a kicksled, along the shore of Nordanå.
    const stroller = doll(kit, root, '#3f7f9a', { hat: '#e8583f' }), dog = kit.live(root); stroller.scale.setScalar(0.45); kit.ball(dog, '#e9d9b8', 0.05, 0, 0.07, 0, 0.034, 0.03); kit.ball(dog, '#e9d9b8', 0.028, 0.06, 0.1, 0); kit.rod(dog, '#e9d9b8', [-0.045, 0.08, 0], [-0.08, 0.13, 0], 0.01); for (const x of [-0.03, 0.03]) for (const z of [-0.015, 0.015]) kit.rod(dog, '#e9d9b8', [x, 0, z], [x, 0.06, z], 0.008)
    const path = new T.CatmullRomCurve3(PATH.map(([x, z]) => new T.Vector3(x, 0, z)))
    kit.tube(root, '#8a9ccc', path.getPoints(16).map((p) => [p.x, ground(p.x, p.z) - 0.03, p.z]), 0.055)
    // Smoke stands straight up when it is this cold.
    const smoke = Array.from({ length: 9 }, (_, i) => { const g = kit.live(root); for (let k = 0; k < 4; k++) kit.ball(g, ['#dbe4fb', '#c8d5f6'][k % 2], 0.05 + 0.025 * k, 0.03 * Math.sin(k * 2 + i), k * 0.13, 0); return g })
    sights(world); secrets(world);
    const v = new T.Vector3(), w = new T.Vector3()
    // Everybody waits for the train, and for whoever is in front.
    every(manners([
      { on: train, size: [0.24, 0.1], first: true, place: (t) => { const q = (t * 0.55 + 14) % (long + 14); train.forEach((g, i) => { const s = q - i * 0.5 - (i ? 0.05 : 0); g.visible = s > 0.3 && s < long - 0.3; if (g.visible) drive(g, run, s) }) } },
      ...fleet.map(({ g, l, at, v: speed, half }) => ({ on: g, size: [half, 0.06] as [number, number], place: (t: number) => { const d = l.at(-1)!.s, s = (at * d + t * speed) % d; drive(g, l, s); g.translateZ(0.018); g.scale.setScalar(Math.max(0.01, Math.min(1, s / 0.5, (d - s) / 0.5))) } })),
    ]))
    every((t) => {
      skaters.forEach((g, i) => { const a = t * 0.45 + (i * TAU) / 6 + 0.1 * Math.sin(t * 0.5 + i), r = 0.52 + 0.06 * (i % 3); g.position.set(RING[0] + Math.cos(a) * r * 1.5, 0.01, RING[1] - Math.sin(a) * r); g.rotation.set(0.12, Math.atan2(-Math.sin(a) * 1.5, -Math.cos(a)), 0.13 * Math.sin(t * 3 + i), 'YXZ') })
      const px = RINK[0] + 0.55 * Math.sin(t * 0.9), pz = RINK[1] + 0.2 * Math.sin(t * 1.7 + 1); puck.position.set(px, 0.012, pz)
      // Nobody skates through anybody, or into the net.
      const at = apart(teams.map((_, i): P2 => [px + (i < 2 ? (i ? 0.16 : -0.16) : (i % 2 ? 0.34 : -0.34) + 0.08 * Math.sin(t + i)), pz + (i < 2 ? 0.03 : (i % 2 ? 1 : -1) * 0.14)]), 0.17, RINK, [0.6, 0.31])
      teams.forEach((g, i) => { g.position.set(at[i][0], 0.012, at[i][1]); g.rotation.set(0.15, Math.atan2(px - g.position.x, pz - g.position.z), 0.06 * Math.sin(t * 5 + i), 'YXZ') })
      const u = t * 0.035, k = 0.5 - 0.5 * Math.cos(u * TAU), back = Math.sin(u * TAU) < 0; path.getPointAt(0.02 + 0.96 * k, v); path.getTangentAt(0.02 + 0.96 * k, w); if (back) w.negate(); const go = Math.abs(Math.sin(u * TAU)); stroller.position.set(v.x, floor(v.x, v.z) + 0.02 + 0.012 * Math.abs(Math.sin(t * 7)) * go, v.z); stroller.rotation.y = Math.atan2(w.x, w.z); const ahead = 0.2 * Math.max(-1, Math.min(1, 5 * Math.sin(u * TAU))) / path.getLength(), n = Math.min(1, Math.max(0, 0.02 + 0.96 * k + ahead)); path.getPointAt(n, v); const beside = back ? -0.1 : 0.1; v.x += w.z * beside; v.z -= w.x * beside; dog.position.set(v.x, floor(v.x, v.z) + 0.02 + 0.01 * Math.abs(Math.sin(t * 10)) * go, v.z); dog.rotation.y = Math.atan2(-w.z, w.x)
      smoke.forEach((g, i) => { g.position.copy(pipes[Math.floor(((i + 0.5) / smoke.length) * pipes.length)]).y += 0.05; g.scale.set(1, 1 + 0.08 * Math.sin(t * 0.7 + i), 1); g.rotation.y = t * 0.1 })
    })
  },
})

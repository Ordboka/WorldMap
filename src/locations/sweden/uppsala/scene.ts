import { defineScene } from '@/core/types'
import { dice, lerp } from '@/engine/ease'
import { dress, journey, nearest, shuttle } from '../land'
import { flag, home } from '../shared'
import { train, turns } from '../vehicles'
import { REACTORS, april, ground, wooded } from './ground'
import place from './location'
import { birch, bonfire, castle, church, lighthouse, lime, manor, roadFerry } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over Mälaren and the plain, with the forest and the Baltic behind.
  view: { yaw: 6, pitch: 47, distance: 41, target: [-0.9, 0, 1.9], portrait: { yaw: 0, pitch: 52, distance: 55, target: [-0.3, 0, 0.6] } },
  // The last evening of April. The sun is low, and it is time to light the fires.
  sky: { day: ['#7f9bd8', '#ffc795'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: kit.water('#2f7899', '#9cc6d2'), soil: '#8a5a42', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: april, lake: ['#2c6d93', '#9cc6d6'] })
    waters('dala', journey(land, [[lines.ostkust, [59.33, 18], [60.04, 17.775]], [lines.dalabanan]], [[59.86, 17.78, 'Uppsala']])); waters('night', journey(land, [[lines.ostkust]], [[59.86, 17.78, 'Uppsala']]))
    // Dalarna meets this county in one single point, at the river. That is not next door, so it gets no sign.
    const corner = land.at(60.195, 16.705); locate(land.locate); beyond({ ...land, taken: (x, z) => x < corner[0] + 0.5 && z > corner[1] - 9 && z < corner[1] + 4 })
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['uppsala', 0.7], ['mounds', 0.5], ['spanner', 0.6], ['shoes', 0.6], ['linnaeus', 0.8], ['tools', 0.6], ['bruk', 0.9]] as const) { const s = land.spot(k); for (const x of [-0.6, 0, 0.6]) land.keep(s.x + x, s.z + s.r + r * 0.6, r) }

    // ---------- on the coast: Öregrund, Forsmark's three reactors, and the light on Örskär ----------
    const ore = land.spot('oregrund'), fm = land.spot('shoes'), or = land.spot('orskar')
    for (let i = 0; i < 6; i++) home(kit, root, 'town', ore.x - 0.34 + (i % 3) * 0.34, ore.z - 0.18 + Math.floor(i / 3) * 0.38, { w: 0.16, d: 0.19, h: 0.17, y: ore.y - 0.01, wall: ['#f4efe0', '#e9c98a', '#d9a58a', '#c9d3c4'][i % 4], i, turn: 0.1 * (i % 2) })
    { const y = fm.y - 0.02; for (const [x, z] of REACTORS) { kit.box(root, '#d8dad8', 0.17, 0.24, 0.17, fm.x + x, y, fm.z + z); kit.box(root, '#b8553f', 0.175, 0.05, 0.175, fm.x + x, y + 0.16, fm.z + z); kit.box(root, '#c4c8c8', 0.14, 0.13, 0.14, fm.x + x, y, fm.z + z + 0.15); kit.disk(root, '#eef0ee', 0.018, 0.42, fm.x + x + 0.06, y, fm.z + z - 0.06, 0.014, 8) } }
    lighthouse(kit, root, or.x, or.y - 0.01, or.z); home(kit, root, 'falu', or.x + 0.16, or.z + 0.06, { w: 0.13, d: 0.16, h: 0.11, y: or.y - 0.01 })

    // ---------- white churches on the plain, manors with an avenue in the woods, and a fire in every village ----------
    ;[[59.9, 17.3], [59.72, 17.24], [59.62, 17.2], [59.93, 18.0], [60.01, 17.55], [60.3, 17.6], [59.99, 16.97], [60.2, 18.1], [59.66, 16.95], [60.1, 18.0], [59.8, 17.38], [60.49, 17.6], [60.3, 18.3], [59.6, 17.45]].forEach(([lat, lon], i) => { const [x, z] = land.clearing(lat, lon, 0.32); church(kit, root, x, z, land.floor(x, z) - 0.01, i) })
    for (const [lat, lon, wall] of [[60.2, 17.86, '#f1dc9c'], [60.17, 18.13, '#f3ead2'], [60.37, 18.12, '#f6f1e4'], [60.52, 17.72, '#efcf83']] as const) { const [x, z] = land.clearing(lat, lon, 0.6), g = kit.group(root, x, land.floor(x, z) - 0.01, z); g.scale.setScalar(0.62); manor(kit, g, wall); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) lime(kit, g, s * 0.16, 0.4 + i * 0.2, 0, 0.34) }
    { const [x, z] = land.clearing(59.735, 17.47, 0.5), g = kit.group(root, x, land.floor(x, z) - 0.01, z); g.scale.setScalar(0.7); castle(kit, g) }
    const fires = [[59.93, 17.4], [59.8, 17.32], [59.66, 17.13], [59.59, 17.05], [59.94, 16.92], [59.88, 17.1], [60.03, 17.66], [60.35, 17.46], [60.36, 17.6], [60.04, 18.02], [59.9, 18.0], [60.27, 18.32], [60.12, 17.6], [60.56, 17.5], [59.57, 17.3], [60.34, 18.47], [59.93, 18.12]].map(([lat, lon]) => { const [x, z] = land.clearing(lat, lon, 0.22); return land.dry(x, z) ? bonfire(kit, root, x, land.floor(x, z), z, 0.4 + 0.14 * dice(lat, lon)) : undefined })
    const uppsala = land.spot('uppsala'), town = (x: number, z: number) => Math.hypot(x - uppsala.x, z - uppsala.z) < 3.2, [ex, ez] = land.at(59.635, 17.08)
    const spanner = land.spot('spanner') // nobody lives between the workshop and the camera
    for (const h of land.homes) {
      if (Math.hypot(h.x - ore.x, h.z - ore.z) < 0.85) continue
      if (Math.abs(h.x - spanner.x - 0.2) < 1.1 && h.z > spanner.z + 0.5 && h.z < spanner.z + 2) continue
      const y = h.y - 0.02, tight = land.clear(h.x, h.z) < 0.4
      if ((town(h.x, h.z) && h.i % 3) || (Math.hypot(h.x - ex, h.z - ez) < 1.1 && h.i % 2)) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.24, d: tight ? 0.2 : 0.32, h: 0.24, floors: 2, wall: ['#e3bd84', '#d9977a', '#f0e4c8', '#c98b6a'][h.i % 4] })
      else home(kit, root, h.i % 8 === 3 ? 'ochre' : h.i % 6 === 4 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d: tight ? 0.2 : 0.34 })
    }
    // The town around its landmark, with the Fyris on its way through. It is small enough to walk across.
    { const g = kit.live(root, uppsala.x, uppsala.y, uppsala.z); g.name = 'suburbs'; kit.path(g, '#b9ab92', [[0.19, -1.5], [0.52, -1.02], [0.8, -0.45], [0.84, 0.1], [0.74, 0.7], [0.56, 1.45]], 0.32, { y: 0.026 }); kit.path(g, kit.water('#2f7598', '#9fd2dc'), [[0.19, -1.5], [0.52, -1.02], [0.8, -0.45], [0.84, 0.1], [0.74, 0.7], [0.56, 1.45]], 0.22, { y: 0.036 })
      ;[[-0.86, -0.5], [-0.98, -0.1], [-0.94, 0.34], [-0.72, 0.74], [-0.34, 0.98], [0.1, 1.04], [-0.6, -0.86], [-0.2, -1.0], [0.16, -0.94], [1.2, -0.34], [1.24, 0.06], [1.18, 0.46], [1.02, 0.84], [1.02, -0.74]].forEach(([x, z], i) => home(kit, g, 'town', x, z, { w: 0.17, d: 0.2, h: 0.2, y: 0.0, turn: Math.atan2(x, z) + (x > 0.9 ? Math.PI / 2 : 0), i, floors: 2, wall: ['#e3bd84', '#d9977a', '#f0e4c8', '#c98b6a'][i % 4] }))
      for (const [x, z] of [[-1.2, 0.12], [-1.12, -0.36], [-0.56, 1.1], [0.36, 1.2], [-0.4, -1.18], [1.3, 0.7]]) lime(kit, g, x, z, 0, 0.3) }
    const [fx, fz] = land.clearing(60.3, 18.42, 0.14); flag(kit, root, fx, land.floor(fx, fz), fz, 0.6)

    // ---------- spruce and pine in the north, birch around the fields, and nearly nothing on the plain ----------
    land.plant(1500, (x, z, _m, i) => {
      if (!wooded(x, z)) return dice(i, 4) < 0.02 && ((a, b, y) => birch(kit, root, a, b, y, 0.42, i))
      if (dice(i, 1) > 0.8 + 0.2 * Math.sin(x * 1.3) * Math.sin(z * 1.1)) return
      const size = 0.36 + 0.22 * dice(i, 2), k = dice(i, 6); if (k > 0.74) return (a, b, y) => birch(kit, root, a, b, y, size, i)
      if (k > 0.5) return (a, b, y) => { const g = kit.group(root, a, y, b); g.scale.setScalar(size); kit.disk(g, '#b0704a', 0.035, 0.62, 0, 0, 0, 0.025, 5); kit.ball(g, ['#4f7a4a', '#5a8450'][i % 2], 0.2, 0, 0.72, 0, 0.15); kit.ball(g, '#4f7a4a', 0.12, 0.1, 0.56, 0.04, 0.08) }
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2f6048', '#29553f', '#3a6b4b'][i % 3] })
    })

    // ---------- trains in their colours, a steam train on the narrow line, and the yellow ferry to Gräsö ----------
    const express = turns(kit, root, every, 4, ['night', 'sj3000', 'ic']), local = train(kit, root, 'upp', 3, { to: ['Gävle C', 'Uppsala C'] }), west = train(kit, root, 'malar', 3, { to: ['Västerås C', 'Stockholm C'] }), dala = train(kit, root, 'bergslagen', 2), main = lines.ostkust, end = main.way.long, uppsalaC = nearest(main.way, land.locate(59.86, 17.78))
    const steam = [0, 1, 2].map((i) => { const c = kit.live(root); if (i) { kit.box(c, i > 1 ? '#7a4a30' : '#8a5636', 0.3, 0.1, 0.12, 0, 0.045, 0); kit.box(c, kit.window, 0.25, 0.035, 0.125, 0, 0.09, 0); kit.box(c, '#4a4e55', 0.32, 0.02, 0.14, 0, 0.145, 0) } else { kit.box(c, '#23262d', 0.3, 0.03, 0.12, 0, 0.035, 0); const b = kit.disk(c, '#2f5a44', 0.045, 0.18, -0.03, 0.105, 0, 0.045, 12); b.rotation.z = -Math.PI / 2; kit.box(c, '#2f5a44', 0.1, 0.12, 0.12, -0.09, 0.06, 0); kit.box(c, '#23262d', 0.12, 0.015, 0.14, -0.09, 0.18, 0); kit.disk(c, '#23262d', 0.014, 0.07, 0.11, 0.14, 0, 0.022, 8); kit.ball(c, '#e2b04a', 0.02, 0.04, 0.155, 0) } for (const u of [-0.09, 0.09]) for (const v of [-0.05, 0.05]) kit.disk(c, '#8a2f2a', 0.03, 0.012, u, 0.03, v, 0.03, 10).rotation.x = Math.PI / 2; return c }), puffs = [0, 1, 2].map(() => { const p = kit.live(root); kit.ball(p, '#f1f1ee', 0.06); return p })
    const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#8f9aa3', '#a8483a', '#d8d4c8', '#54708a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g }), ferry = roadFerry(kit, root); ferry.scale.setScalar(0.8)
    const sails = Array.from({ length: 5 }, (_, i) => { const b = kit.boat(root, 0, 0, { len: 0.26, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [0.02, 0, 0], [0.02, 0.36, 0], 0.007); kit.cut(b, i % 3 ? '#ffffff' : '#e0705a', [[0, 0.06], [-0.12, 0.06], [0, 0.34]], 0.008); kit.cut(b, '#ffffff', [[0.03, 0.06], [0.12, 0.05], [0.03, 0.3]], 0.008); return b })
    const clouds = [[-10, 6.8, -11, 1.2], [9, 6.6, -13, 1], [15, 6, 2, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff1e4')), geese = Array.from({ length: 7 }, () => kit.gull(root, 0, 0, 0, 0.6, '#8f8a80'))
    const [ax, az] = land.at(60.338, 18.455), [bx, bz] = land.at(60.348, 18.497), small = lines.lenna, crossing = nearest(lines.r72.way, { x: -10.3, z: 4.9 }) // the cars turn before the railway, which has no bridge there
    every((t) => {
      shuttle(express, main, t + 6, 0.75, [0.5, uppsalaC - 0.3]); shuttle(west, lines.malarbanan, t + 3, 0.65, [0.5, lines.malarbanan.way.long - 0.4]); shuttle(dala, lines.dalabanan, t + 9, 0.6, [0.4, lines.dalabanan.way.long - 0.4])
      shuttle(local, main, t, 0.6, [uppsalaC + 1.9, end - 0.4]) // each has its own half of the line, so that they never meet
      shuttle(steam, small, t, 0.28, [0.9, small.way.long - 0.4], 0.35)
      const e = steam[0].position; puffs.forEach((p, i) => { const k = (t * 0.6 + i / 3) % 1; p.position.set(e.x + 0.04 * k, e.y + 0.22 + 0.4 * k, e.z); p.scale.setScalar(0.4 + 1.2 * k) })
      ;[lines.e4, lines.r288, lines.r76, lines.r55, lines.r72].forEach((l, i) => { const ends: [number, number] | undefined = i === 4 ? [0.4, crossing - 0.7] : undefined; shuttle([cars[i * 2]], l, t + i * 9, 0.55, ends, 0.48, 0.03); shuttle([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5, ends, 0.48, 0.03) })
      fires.forEach((f) => f?.burn(t))
      { const k = (t * 0.07) % 2, w = k < 1 ? Math.min(1, k * 1.25) : 1 - Math.min(1, (k - 1) * 1.25); ferry.position.set(lerp(ax, bx, w), 0.005 * Math.sin(t * 2), lerp(az, bz, w)); ferry.rotation.y = Math.atan2(-(bz - az), bx - ax) }
      sails.forEach((b, i) => { const [cx, cz, r] = [[10.5, -9, 0.7], [12.3, -5.5, 0.8], [-8.5, 16.2, 0.5], [5, -14.5, 0.8], [-11, 15.5, 0.35]][i], a = t * 0.07 + i * 2; b.position.set(cx + Math.cos(a) * r, 0.005 * Math.sin(t * 2 + i), cz + Math.sin(a) * r); b.rotation.set(0.1, -a - Math.PI / 2, 0, 'YXZ') })
      // The geese come back over the plain, in a wedge.
      const k = (t * 0.02) % 1, cx = lerp(-5, 5, k), cz = lerp(14, -14, k), dx = 10, dz = -28, l = Math.hypot(dx, dz); geese.forEach((b, i) => { const row = Math.ceil(i / 2), s = i % 2 ? 1 : -1; b.position.set(cx - (dx / l) * row * 0.32 - (dz / l) * s * row * 0.22, 3.4 + 0.05 * Math.sin(t + i), cz - (dz / l) * row * 0.32 + (dx / l) * s * row * 0.22); b.rotation.y = Math.atan2(-dz, dx); b.scale.setScalar(0.6 * Math.min(1, k * 12, (1 - k) * 12) + 0.001); b.flap(t * 5 + i * 0.6) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})

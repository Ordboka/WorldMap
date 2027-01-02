import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice, lerp } from '@/engine/ease'
import { onLake } from '../canal'
import { dress, journey, nearest, shuttle, type Line } from '../land'
import { home } from '../shared'
import { bus, train, turns } from '../vehicles'
import { august, field, ground, wooded } from './ground'
import place from './location'
import { bale, barn, church, combine, oak, pine, skerry, sloop, tram } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { airliner } from '@/locations/norway/air'

export default defineScene(place, {
  // Over the ripe plain, with the great lake on the left and thunder a long way off.
  view: { yaw: 5, pitch: 47, distance: 41, target: [-2.4, 0, -0.6], portrait: { yaw: 0, pitch: 52, distance: 52, target: [-0.6, 0, 0] } },
  // Hot and still, late in August.
  sky: { day: ['#76a9d6', '#ffdf9e'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), { spot, floor } = land
    kit.island(root, { r: land.rim, top: kit.water('#2a7ba6', '#82cad6'), soil: '#8a6248', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: august, lake: ['#256f9f', '#83c6d8'] })
    waters('malmo', journey(land, [[lines.stam]], [[58.596, 16.24, 'Norrköping']]))
    locate(land.locate); beyond(land)

    // Nothing tall in front of the shows. They are seen from the south.
    for (const [k, r] of [['berg', 0.7], ['vadstena', 0.7], ['norrkoping', 0.6], ['linkoping', 0.5], ['medevi', 0.7], ['rok', 0.6], ['football', 0.8]] as const) { const q = spot(k); for (const x of [-0.7, 0, 0.7]) land.keep(q.x + x, q.z + q.r + r * 0.7, r) }

    { const q = spot('rok'); for (const x of [-0.9, 0, 0.9]) land.keep(q.x + x, q.z + 2.6, 0.75) }

    // ---------- Linköping, and the churches of the plain ----------
    const lkp = spot('linkoping'), nkp = spot('norrkoping'); for (const [x, z, w, h, c] of [[-0.72, -0.34, 0.24, 0.26, '#e3bd84'], [-0.88, -0.01, 0.22, 0.34, '#c9705a'], [0.78, -0.42, 0.24, 0.28, '#eadfc4'], [-0.5, -0.66, 0.26, 0.22, '#d9a78c'], [-0.98, -0.5, 0.24, 0.3, '#eadfc4'], [0.5, -0.7, 0.26, 0.24, '#d9a78c'], [-1.22, 0.2, 0.24, 0.26, '#e3bd84']] as const) if (land.clear(lkp.x + x, lkp.z + z) > 0.27) kit.block(root, c, w, h, 0.2, lkp.x + x, lkp.z + z, { y: lkp.y - 0.02, roof: ['#8f4f3c', '#5b5f66'][Math.round(w * 50) % 2] })
    for (const [i, [lat, lon]] of ([[58.345, 15.45], [58.5, 15.22], [58.31, 15.3], [58.29, 15.75], [58.42, 16.1], [58.47, 15.76], [58.4, 15.32], [58.3, 16.42], [58.18, 15.35], [58.74, 15.6], [58.02, 15.4], [58.52, 16.45], [58.35, 14.98], [58.62, 15.42], [57.9, 15.55], [58.17, 16.45]] as const).entries()) { const [x, z] = land.clearing(lat, lon, 0.3); church(kit, root, x, z, floor(x, z) - 0.015, 0.95, i) }
    const towns = ([[58.4, 15.63, 1.9], [58.6, 16.2, 1.9], [58.55, 15.02, 1.0], [58.475, 16.34, 0.6]] as const).map(([a, b, r]) => [...land.at(a, b), r])
    // Not in front of a show, and not where the harbour is.
    const views = (['berg', 'vadstena', 'norrkoping', 'linkoping', 'medevi', 'rok', 'football'] as const).map((k) => spot(k)), blocks = (x: number, z: number) => views.some((q) => Math.abs(x - q.x) < q.r + 0.15 && z > q.z - 0.1 && z < q.z + q.r + 0.75)
    for (const h of land.homes) {
      if (blocks(h.x, h.z) || Math.hypot(h.x - nkp.x, h.z - nkp.z) < 1.28 || land.clear(h.x, h.z) < 0.3) continue
      const town = towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r), y = h.y - 0.02, open = !wooded(h.x, h.z, land.metres(h.x, h.z)), tight = land.clear(h.x, h.z) < 0.4
      if (town) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.27, d: tight ? 0.2 : 0.32, h: 0.25, floors: 2, wall: ['#e8bd55', '#d9a78c', '#f0e4c8', '#b5614a', '#eacb7a', '#e3bd84'][h.i % 6] })
      else if (open && !tight && h.i % 3 === 0) barn(kit, root, h.x, h.z, y, h.turn, 0.44, h.i % 2 === 0)
      else home(kit, root, h.i % 7 === 4 ? 'ochre' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d: tight ? 0.24 : 0.34 })
    }

    // ---------- the harvest: bales on the stubble, and combines that go round and round ----------
    const reapers = ([[58.36, 15.5, '#d9402f'], [58.41, 15.95, '#e9c23a'], [58.3, 15.62, '#4f9a45'], [58.3, 15.45, '#e9c23a'], [58.45, 16.2, '#d9402f']] as const).map(([lat, lon, c]) => { const [x, z] = land.clearing(lat, lon, 0.6, 0.44); return { ...combine(kit, root, c), x, z } })
    for (const { x, z } of reapers) { const g = kit.group(root, x, 0, z), n = 26, ring = (r: number, i: number) => { const a = (i / n) * TAU, u = Math.cos(a) * r, v = Math.sin(a) * r * 0.72; return [u, floor(x + u, z + v) + 0.012, v] as [number, number, number] }; for (let i = 0; i < n; i += 3) { const [u, y, v] = ring(0.13, i); for (let k = 0; k < 3; k++) kit.box(g, ['#f0cd63', '#e2b248', '#d7a63a'][k], 0.05, 0.07, 0.05, u * (1 - k * 0.32), y - 0.02 + k * 0.008 + (i % 2) * 0.004, v * (1 - k * 0.32)) } }
    let bales = 0; for (let i = 0; i < 2600 && bales < 120; i++) { const x = lerp(-13, 11, dice(i, 71)), z = lerp(-5.5, 4.6, dice(i, 72)), k = field(x, z); if (k < 0.46 || k > 0.63 || wooded(x, z, land.metres(x, z)) || !land.own(x, z) || !land.free(x, z, 0.09) || !land.level(x, z, 0.1, 0.1)) continue; bale(kit, root, x, floor(x, z), z, dice(i, 73) * 3); land.keep(x, z, 0.09); bales++ }

    // ---------- the forests, oaks on the plain, pines on the islands ----------
    land.plant(1080, (x, z, m, i) => {
      const deep = wooded(x, z, m); if (!deep) return dice(i, 1) < 0.045 && ((a, b, y) => oak(kit, root, a, b, y, 0.36 + 0.14 * dice(i, 2), i))
      if (dice(i, 1) > 0.88) return
      const size = 0.36 + 0.2 * dice(i, 2); if (x > 8.6 && dice(i, 6) < 0.6) return (a, b, y) => pine(kit, root, a, b, y, size * 0.95)
      if (dice(i, 6) < (z > 0 ? 0.3 : 0.2)) return (a, b, y) => oak(kit, root, a, b, y, size, i)
      return dice(i, 7) < 0.25 ? (a, b, y) => pine(kit, root, a, b, y, size) : (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2f6b4a', '#2a5b43', '#3d7550'][i % 3] })
    }, { room: 0.3 })

    // ---------- Sankt Anna and Gryt: more islands than anybody needs ----------
    const wet = (x: number, z: number, r: number) => [0, 1, 2, 3, 4, 5, 6, 7].every((k) => land.height(x + r * Math.cos(k * 0.785), z + r * Math.sin(k * 0.785)) <= 0)
    for (let i = 0, n = 0; i < 2400 && n < 95; i++) { const x = lerp(9.5, 17.6, dice(i, 41) ** 1.5), z = lerp(-6, 9, dice(i, 42)), r = 0.07 + 0.16 * dice(i, 43) ** 2; if (!land.inside(x, z) || !wet(x, z, r + 0.07) || wet(x, z, 1.7) && dice(i, 44) < 0.7) continue; if ([-1.4, 3.2].some((c) => Math.abs(Math.hypot(x - 16.65, (z - c) / 1.3) - 0.6) < r + 0.24)) continue; n++; skerry(kit, root, x, z, r, i) }
    { const [x, z] = land.at(58.15, 16.99); skerry(kit, root, x, z, 0.24, 7); const l = kit.group(root, x, 0.04, z); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.4; kit.rod(l, '#b8402f', [Math.cos(a) * 0.09, 0, Math.sin(a) * 0.09], [Math.cos(a) * 0.035, 0.42, Math.sin(a) * 0.035], 0.01) } kit.rod(l, '#b8402f', [0, 0, 0], [0, 0.44, 0], 0.022); kit.disk(l, '#f7f4ec', 0.055, 0.07, 0, 0.44, 0, 0.055, 10); kit.ball(l, kit.glow('#fff0b0', '#ffe9a8'), 0.032, 0, 0.5, 0); kit.cone(l, '#b8402f', 0.065, 0.06, 0, 0.52, 0, 10) } // Häradskär, iron on legs

    // ---------- what moves ----------
    const express = turns(kit, root, every, 4, ['snall', 'sj']), locals = [train(kit, root, 'ostgota', 3, { to: ['Tranås', 'Norrköping'] }), train(kit, root, 'ostgota', 2, { to: ['Motala', 'Mjölby'] })], krosa = [train(kit, root, 'krosa', 2, { to: ['Hultsfred', 'Linköping'] }), train(kit, root, 'krosa', 1, { to: ['Västervik', 'Linköping'] })], cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g }), buses = ([['680 Hästholmen', '680 Mjölby'], ['460 Valdemarsvik', '460 Norrköping'], ['612 Motala', '612 Vadstena']] as [string, string][]).map((to) => { const g = kit.live(root); bus(kit, g, 'ostgota', { len: 0.4, h: 0.13, w: 0.12, y: 0.03, to }); return g })
    const stam = lines.stam, station = nearest(stam.way, land.locate(58.43, 15.63)), south = nearest(stam.way, land.locate(58.03, 14.97)), sails = [0, 1, 2, 3, 4, 5, 6].map((i) => sloop(kit, root, i > 4 ? 0.34 : 0.27, i % 3 === 1 ? '#e0705a' : '#ffffff')), gulls = Array.from({ length: 6 }, (_, i) => kit.gull(root, 0, 0, 0, 0.5, i % 2 ? '#ffffff' : '#e6eaeb'))
    // The yellow trams go round Norrköping for ever.
    const R = 1.09; { const pts = Array.from({ length: 48 }, (_, i): [number, number] => [nkp.x + Math.cos((i / 48) * TAU) * R, nkp.z + Math.sin((i / 48) * TAU) * R]); kit.path(root, '#a49a8c', pts, 0.13, { y: nkp.y + 0.012, closed: true }); for (const o of [-0.03, 0.03]) kit.path(root, '#4c4650', pts.map(([x, z]) => [nkp.x + ((x - nkp.x) * (R + o)) / R, nkp.z + ((z - nkp.z) * (R + o)) / R]), 0.012, { y: nkp.y + 0.018, closed: true }) }
    const trams = [0, 1].map(() => { const g = tram(kit, root); g.scale.setScalar(0.72); return g })
    // KLM flies from Linköping, where they build aeroplanes, to Amsterdam.
    const plane = kit.live(root); airliner(kit, plane, 'klm', 0.72)
    const white = [[-11, 6.4, -10, 1.1], [13, 6.4, 7, 0.9]].map(([x, y, z, q]) => kit.cloud(root, x, y, z, q))
    // Thunder over Sörmland, as every afternoon. It never gets here.
    const storm = kit.live(root, 9.6, 4.1, -13); storm.userData.cloud = 1; for (const [x, y, r] of [[0, 0, 1.0], [1.1, -0.1, 0.8], [-1.1, -0.05, 0.85], [0.3, 0.75, 0.85], [-0.55, 0.65, 0.7], [0.1, 1.5, 0.6], [2, -0.2, 0.5], [-1.9, -0.2, 0.55]]) kit.ball(storm, y > 0.5 ? '#c9cbd8' : '#7d8299', r, x, y, 0, r * 0.75, r * 0.8); const shower = new T.MeshBasicMaterial({ color: '#8d9ab8', transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide }), veil = kit.mesh(storm, new T.CylinderGeometry(1.35, 1.6, 3.7, 14, 1, true), shower, 0.1, -2.2, 0); veil.castShadow = false; veil.scale.z = 0.6
    const flash = kit.live(root, 9.6, 0, -12.2); kit.cut(flash, kit.lit('#fff3a8'), [[0.3, 3.8], [-0.3, 2.7], [-0.02, 2.75], [-0.5, 1.5], [-0.12, 1.65], [-0.45, 0.2], [0.18, 2.0], [-0.12, 1.92], [0.36, 3.0], [0.06, 2.95], [0.6, 3.8]], 0.03)
    const drive = (o: T.Object3D[], l: Line, t: number, v: number) => shuttle(o, l, t, v, undefined, 0.48, 0.03)
    const juno = onLake(kit, root, 0.75, [-14.2, 0.29, -5.8, 0.55])
    every((t) => {
      juno(t); shuttle(express, stam, t + 14, 0.8, [0.6, station - 0.3]); shuttle(locals[0], stam, t + 4, 0.55, [station + 1.4, south]); shuttle(locals[1], lines.godsstrak, t + 20, 0.5, [2.4, lines.godsstrak.way.long * 0.4]); shuttle(krosa[0], lines.stangadal, t + 9, 0.5, [0.5, lines.stangadal.way.long - 0.4]); shuttle(krosa[1], lines.tjust, t + 3, 0.5, [0.5, lines.tjust.way.long - 0.4])
      ;[lines.e4, lines.e22, lines.r50].forEach((l, i) => { drive([cars[i * 2]], l, t + i * 9, 0.5); drive([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5); drive([buses[i]], l, t + i * 9 + l.way.long * 0.6, 0.5) })
      sails.forEach((b, i) => { const [x, z, r] = [[-14.2, -3.4, 0.9], [-15.0, 1.0, 0.8], [-12.2, -7.4, 0.6], [-15.6, 4.2, 0.6], [-12.6, -5.4, 0.6], [16.7, -1.4, 0.6], [16.6, 3.2, 0.6]][i], d = i % 2 ? 1 : -1, a = t * 0.08 * d + i * 1.7; b.position.set(x + Math.cos(a) * r, 0.02 + (x < 0 ? 0.27 : 0), z + Math.sin(a) * r * 1.3); b.rotation.set(0.05 * Math.sin(t * 0.7 + i), Math.atan2(-Math.cos(a) * 1.3 * d, -Math.sin(a) * d), 0, 'YXZ') })
      gulls.forEach((b, i) => { const a = t * 0.35 + i * 1.05, [cx, cz] = i < 3 ? [14.6, 2] : [-12.2, -2.4]; b.position.set(cx + Math.cos(a) * (0.9 + 0.12 * i), 1.55 + 0.15 * Math.sin(t * 0.6 + i), cz + Math.sin(a) * 0.9); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      reapers.forEach(({ g, reel, x, z }, i) => { const a = t * 0.16 + i * 2, u = Math.cos(a) * 0.33, v = Math.sin(a) * 0.24, y = floor(x + u, z + v); g.position.set(x + u, y + 0.005, z + v); g.rotation.y = Math.atan2(-Math.cos(a) * 0.24, -Math.sin(a) * 0.33); reel.rotation.z = -t * 5 })
      trams.forEach((g, i) => { const a = -t * 0.3 - i * Math.PI; g.position.set(nkp.x + Math.cos(a) * R, nkp.y + 0.005, nkp.z + Math.sin(a) * R); g.rotation.y = Math.PI / 2 - a })
      { const a = -t * 0.09 + 1, x = Math.cos(a) * 9, z = Math.sin(a) * 6.5; plane.position.set(x - 0.5, 4.2, z - 1); plane.rotation.set(-0.16, Math.atan2(Math.cos(a) * 6.5, Math.sin(a) * 9), 0, 'YXZ') }
      white.forEach((q) => { q.position.x += 0.001 * Math.sin(t * 0.05) }); storm.position.y = 4.1 + 0.05 * Math.sin(t * 0.3); const f = t % 11; flash.visible = (f > 6 && f < 6.12) || (f > 6.25 && f < 6.5); flash.scale.x = f > 6.2 ? 1 : -0.8
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})

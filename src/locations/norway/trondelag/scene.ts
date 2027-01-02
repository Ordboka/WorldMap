import * as T from 'three'
import { defineScene } from '@/core/types'
import { dashes } from '@/engine/border'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2, P3 } from '@/engine/kit'
import { fairway, onRails, round } from '@/engine/lane'
import * as vehicles from '@/locations/norway/vehicles'
import { rowboat, show } from '../more-romsdal/parts'
import { AWAY, LAKE, RIM, WATER, ground, surface } from './ground'
import place from './location'
import { barley, barn, cheeseWheel, eagle, farm, lighthouse, local, mitten, monastery, motorbike, pen, reindeer, spectator, star, station, wagons } from './parts'
import seaways from './seaways.json'
import { draw, drive, ribbon } from './ways'
import * as ships from '../ships'
import { airliner } from '@/locations/norway/air'

type Cue = [number, () => void]
/** The round of the coastal liner: open sea all the way. */
// Level ground where something stands: x, z, how far, and how high if it matters.
const YARDS = [[-5.65, 5.6, 1.35], [-15.6, 5.6, 0.95], [0.75, 3.35, 1.2], [-3.7, 2.95, 1.5, 0.14], [3.9, 2.75, 1.85], [7.9, 1.1, 0.85], [1.95, -0.3, 0.45], [1.1, 9.35, 1.15], [-3.3, -5.7, 1.5], [-10.1, -0.35, 0.8], [-2.55, 0.3, 0.5, 0.16], [-13.75, 0.55, 0.5]] as const
/** Under the models of the pages in here. */
const PADS = [[63.43, 10.395, 0.62, 0.14], [62.68, 11.32, 0.62, 0.95], [64.47, 11.7, 0.5, 0.12]] as const
/** The colour of the house, and whether there is a silo. */
const FARMS: [x: number, z: number, turn: number, house: string, silo: boolean][] = [[-1.6, 4.4, 0.3, '#fbf7ec', true], [0.2, 2.6, -0.4, '#f0d489', true], [-3.9, 1.2, 0.6, '#fbf7ec', false], [5.6, 1.6, 0.2, '#e9c9c0', true], [6.1, 2.9, -0.5, '#fbf7ec', false], [5.3, -1.5, 0.5, '#fbf7ec', true], [-7.9, 2.0, 0.2, '#f0d489', true], [-9.3, 1.6, -0.5, '#fbf7ec', false], [-11.6, 2.4, 0.4, '#fbf7ec', false], [-0.4, 4.9, 0.1, '#fbf7ec', true], [1.1, -2.5, 0.5, '#fbf7ec', false], [-5.9, -2.6, -0.2, '#fbf7ec', false], [12.9, -3.4, 0.4, '#fbf7ec', true], [14.6, -2.9, -0.3, '#f0d489', false], [-17.6, 6.7, 0.3, '#8a5a40', false], [-6.3, 3.5, 0.2, '#fbf7ec', true], [4.9, 4.3, 0.2, '#f0d489', false], [-2.6, 5.6, -0.2, '#fbf7ec', false]]
const VILLAGES = [[64.01, 11.5, 7], [63.75, 11.3, 6], [63.47, 10.93, 4], [63.71, 9.62, 4], [63.31, 9.88, 4], [62.59, 9.69, 5], [63.68, 8.72, 5], [64.87, 11.24, 5], [63.05, 10.29, 3], [64.08, 10.2, 3], [64.45, 12.3, 4], [64.24, 12.36, 3], [63.58, 9.1, 3], [64.44, 11.42, 4]] as const
/** Room that a show needs, or its audience: nothing is built or planted here. */
const KEEP: [number, number, number][] = [[-13.65, 0.3, 0.75], [-7.35, -7.5, 1.05], [-3.3, -5.1, 1.9], [-1.6, -4.9, 0.7], [-2.55, 0.3, 0.6], [-5.65, 6.6, 0.7], [-15.6, 6.5, 0.6], [0.6, 4.5, 0.8], [8.3, 1.9, 1.1], [9.4, 1.7, 0.6], [6.9, 0.7, 0.6], [3.9, 4.4, 0.7]]

export default defineScene(place, {
  view: { yaw: 0, pitch: 43, distance: 50, target: [0.5, 0, 0.6], portrait: { yaw: 68, pitch: 54, distance: 66, target: [-4, 0, -1.6] } },
  north: -AWAY,
  sky: { day: ['#6fa9d2', '#f3e3c2'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
    kit.island(root, { ...RIM, top: kit.water('#256f97', '#7cc6d6'), soil: '#2c6d92', rock: '#69707c' })
    const land = ground(YARDS, PADS, FARMS, VILLAGES, KEEP), { height, yards, ways, edges, own, coast, free, homes, locate: spot } = land
    // Trøndelag is one big patchwork round the fjord in August: ripe barley, grass and stubble. Then spruce, then heather.
    const plain = (x: number, z: number) => Math.hypot((x - 0.5) / 7.5, (z - 1) / 3.6) < 1 || Math.hypot((x + 9) / 3.6, (z - 0.4) / 2.4) < 1
    const FIELD = ['#e3c264', '#d8b354', '#93c063', '#84b457', '#e9d28a', '#8dbb5e', '#dcbb5c']
    const mesh = land.build(kit, root, (m, steep, wobble, x, z) => {
      if (!own(x, z)) return m > 1250 ? '#dfe3dd' : wobble > 0.5 ? '#b9bfae' : '#b3baa8'
      if (m > 1250 + wobble * 200) return '#f4f8fa'
      if (m > 900 + wobble * 120) return wobble > 0.5 ? '#9a9c8c' : '#a4a291'
      if (m > 620 + wobble * 80) return wobble > 0.6 ? '#a8a06a' : '#9a9c66'
      if (steep > 1.5 && m > 60) return '#868d84'
      if (m < 190 && plain(x, z)) { const u = x * 0.9 + z * 0.42, v = z * 0.9 - x * 0.42; return FIELD[Math.floor(dice(Math.floor(u / 0.62), Math.floor(v / 0.45)) * 7)] }
      if (m > 330) return wobble > 0.5 ? '#6f9a55' : '#668f50'
      return wobble > 0.5 ? '#83b25d' : '#79a955'
    })
    locate(land.locate); beyond({ own, height })

    // ---------- water, roads and rails ----------
    // The lines themselves are in ways.ts.
    const river = kit.water('#3a86ad', '#8fd0dd'), skin = surface(mesh); ways.settle(skin); draw(kit, root, ways, river)
    dashes(kit, root, edges.lines, skin, { inside: (x, z) => land.out(x, z) < RIM.r - 0.2 && ways.free(x, z) > 0.1 && Math.hypot(x - 0.1, z - 9.15) > 0.45 && !coast(x, z) && !(z < -6 && x < 0) && Array.from({ length: 8 }, (_, i) => height(x + 0.6 * Math.cos(i * 0.785), z + 0.6 * Math.sin(i * 0.785))).every((y) => y > 0) })
    kit.path(root, river, LAKE, 0.55, { y: WATER }); for (const [x, z] of [LAKE[0], LAKE[LAKE.length - 1]]) kit.disk(root, river, 0.275, 0.01, x, WATER - 0.01, z)
    // A cross on either side where the road and the railway change places.
    for (const [x, z] of [[-0.82, 1.67], [2.5, 1.62]]) { const at = ways.e6.near(x, z); for (const s of [-1, 1]) { const g = kit.live(root); g.userData.live = false; drive(g, ways.e6, at + s * 0.26, 0, s > 0, 0.25); g.rotation.z = 0; kit.rod(g, '#8b939d', [0, -0.05, 0], [0, 0.24, 0], 0.009); for (const t of [-1, 1]) kit.box(g, t > 0 ? '#fff6e6' : '#d8322c', 0.012, 0.022, 0.13, 0, 0.21, 0).rotation.x = t * 0.6 } }

    // ---------- farms and woods ----------
    // Small towns along the fjord and the coast.
    const paint = ['#fbf7ec', '#c8553d', '#e6c36a', '#fbf7ec', '#8fb0c4', '#d9b05a'], roofs = ['#b5563c', '#6a5550', '#5f6b78', '#8a4c3a']
    /** The highest ground under a house; with `sign` -1 the lowest, turned round. */
    const foot = (x: number, z: number, r: number, sign = 1) => Math.max(...[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => sign * skin(x + a * r, z + b * r))))
    homes.forEach(({ x, z, turn, i, village }, k) => {
      if (village < 0) { const [, , t, colour, silo] = FARMS[i]; farm(kit, root, x, z, foot(x, z, 0.3) + 0.03, t, colour, silo) }
      else { const y = foot(x, z, 0.14) - 0.015, wall = -foot(x, z, 0.14, -1); if (y - wall > 0.05) kit.box(root, '#9b968c', 0.21, y - wall + 0.03, 0.26, x, wall - 0.03, z).rotation.y = turn; kit.house(root, paint[(i + k) % 6], x, z, { w: 0.23, d: 0.28, h: 0.2, y, turn, chimney: false, roof: roofs[Math.floor(dice(i, village) * 4)] }) }
    })
    const wood = (x: number, z: number, r: number, n: number, size = 0.4, inside = true) => kit.forest(root, x, z, r, n, { height, size, seed: Math.round(x * 7 + z), skip: (u, v) => own(u, v) !== inside || height(u, v) < 0.14 || land.metres(u, v) > 560 || !free(u, v, 0.2) || Object.values(ways).some((w) => typeof w === 'object' && 'mouth' in w && w.mouth && Math.hypot(u - w.mouth.x, v - w.mouth.z) < 0.6) || (plain(u, v) && land.metres(u, v) < 150 && dice(u, v) > 0.22) })
    for (const [x, z, r, n] of [[15, 1.5, 4.2, 66], [10, 3.6, 3, 44], [19.5, -1, 3.4, 44], [12.2, -6.3, 2.6, 30], [7, -3.8, 3, 46], [2.6, -4.6, 2.6, 34], [-2, 7.6, 3, 40], [-8, 5.6, 3, 40], [-13, 3.4, 2.6, 30], [-9.2, 9.4, 2.6, 22], [-3.4, -3.4, 2.2, 24], [6.6, 5, 2, 26], [-12.6, -8.4, 1.8, 14], [-15.5, 1.5, 2.2, 18]] as const) wood(x, z, r, Math.round(n * 1.7))
    for (const [x, z, r, n] of [[9, 9, 3.4, 26], [3.5, 11.5, 3.6, 24], [-3.5, 13.3, 2.6, 14], [15.5, 8.2, 3, 14]] as const) kit.forest(root, x, z, r, n, { height, size: 0.4, seed: Math.round(x * 5), kind: (p, u, v, h, y) => kit.spruce(p, u, v, h, y, { color: '#8fa391' }), skip: (u, v) => own(u, v) || land.metres(u, v) > 620 || !free(u, v, 0.2) })
    const people = 0.62

    // ---------- Selbu: a star on a mitten ----------
    const G = (i: number) => yards[i].y, selbu = kit.live(root, -5.65, G(0), 5.6)
    for (const x of [-0.92, 0.92]) { kit.rod(selbu, '#7a5a42', [x, -0.05, 0], [x, 1.16, 0], 0.03); kit.rod(selbu, '#7a5a42', [x, 1.1, -0.12], [x, 1.1, 0.12], 0.018) } kit.tube(selbu, '#f4f1ea', [[-0.92, 1.1, 0], [-0.35, 1.05, 0], [0.35, 1.05, 0], [0.92, 1.1, 0]], 0.01)
    kit.house(selbu, '#b5432f', -0.98, -0.5, { w: 0.34, d: 0.42, h: 0.26, roof: '#4c4a50' })
    const wool = [[-0.6, 0.52, -1], [0.05, 0.86, -1], [0.62, 0.52, -1]].map(([x, h, f]) => { const g = kit.live(selbu, x, 1.05, 0); mitten(kit, g, h, f); for (const s of [-0.1, 0.1]) kit.box(g, '#c79a63', 0.022, 0.09, 0.04, s * h * 1.6, -0.03, 0); return g })
    const needles = [-1, 1].map((s) => { const g = kit.live(selbu, 0.05, 1.05, 0.12); kit.rod(g, '#c9ccd2', [0, 0, 0], [s * 0.62, 0.34, 0.05], 0.014); kit.ball(g, '#cf3329', 0.035, s * 0.62, 0.34, 0.05); return g })
    const flakes = Array.from({ length: 9 }, (_, i) => { const g = kit.live(selbu); star(kit, g, i % 3 ? '#23232b' : '#cf3329', 0.13); return g })
    const marit = local(kit, selbu, '#2f4a7a', { skirt: '#23262f', scarf: '#cf3329', skin: '#f3c7a4' }); marit.scale.setScalar(0.8); marit.position.set(-0.2, 0, 0.42)
    secret('mitten', selbu, {
      seconds: 7.5,
      cues: [...Array.from({ length: 12 }, (_, i): Cue => [0.5 + i * 0.16, () => sound.note(i % 2 ? 88 : 84, { voice: 'wood', dur: 0.05, vol: 0.12 })]), [2.6, () => sound.tune('67:.5 71:.5 74:.5 79:1 74:.5 79:1.5', { bpm: 230, voice: 'glass', vol: 0.09 })], [4.6, () => sound.tune('74 74 79:2', { bpm: 260, voice: 'bell', vol: 0.07 })]],
      play(t) {
        const knit = hold(t, 0.3, 0.6, 2.3, 2.6), wave = hold(t, 4.3, 4.6, 6.7, 7.1)
        needles.forEach((g, i) => { show(g, knit); g.rotation.z = (i ? 1 : -1) * 0.3 * Math.sin(t * 20 + i * 1.6); g.position.y = 1.0 - 0.75 * part(t, 0.4, 2.4) })
        wool.forEach((g, i) => { const big = i === 1; g.scale.y = big && t > 0 ? lerp(1, Math.max(0.06, part(t, 0.4, 2.4)), ramp(t, 0, 0.3)) : 1; g.rotation.x = (big ? 0.1 : 0.16) * Math.sin(t * 3 + i) * part(t, 2.4, 3) * (1 - part(t, 6.9, 7.5)); g.rotation.z = 0.32 * Math.sin((t - 4.3) * 9) * wave })
        flakes.forEach((g, i) => { const k = part(t, 2.5 + i * 0.13, 5 + i * 0.13), a = i * 2.4; show(g, k > 0 && k < 1 ? Math.min(1, k * 6) * (1 - ramp(k, 0.8, 1)) : 0, 1 + 0.7 * dice(i, 4)); g.position.set(0.05 + Math.cos(a) * 1.0 * k, 0.6 + 1.35 * k, 0.15 + 0.4 * k * Math.sin(a)); g.rotation.z = t * (i % 2 ? 1 : -1) + i })
        marit.arms.forEach((a, i) => { a.rotation.x = -0.9 * knit + 0.3 * Math.sin(t * 20 + i * 3) * knit; a.rotation.z = (i ? 1 : -1) * (2.5 + 0.3 * Math.sin(t * 9)) * wave }); marit.position.y = 0.08 * Math.abs(Math.sin(t * 7)) * wave
      },
      idle: (t) => { wool.forEach((g, i) => { g.rotation.x = 0.1 * Math.sin(t * 1.3 + i * 0.9); g.rotation.z = 0.14 * Math.max(0, Math.sin(t * 0.8)) * Math.sin(t * 5) }); marit.arms[1].rotation.z = 0 },
      focus: 0.095, look: [0, 0.75, 0.1], photo: 3.6,
    })

    // ---------- karsk, by a barn in the south-west ----------
    const yard = kit.live(root, -15.6, G(1), 5.6); barn(kit, yard, -0.05, -0.55, 1.35, 0.62)
    const van = kit.car(yard, '#e8e4d6', -1.0, 0, 0.3, 'van'); van.scale.setScalar(1.15); van.rotation.y = 0.5
    // He stands on a crate, to see down into a cup of that size.
    const CRATE = 0.34, farmer = local(kit, yard, '#c8553d', { bart: '#4a2f1d', vest: '#2a2420', hair: '#4a2f1d', trousers: '#33405a' }); farmer.scale.setScalar(1.3); farmer.position.set(-0.34, CRATE, 0.32); farmer.rotation.set(0, 1.25, 0, 'YXZ'); kit.box(yard, '#a5794c', 0.34, CRATE, 0.34, -0.36, 0, 0.32); for (const y of [0.1, 0.22]) kit.box(yard, '#7d5836', 0.345, 0.015, 0.345, -0.36, y, 0.32)
    const cap = kit.live(farmer, 0, 0.5, 0); kit.disk(cap, '#2f6b4a', 0.1, 0.06, 0, 0, -0.01, 0.085, 12); kit.box(cap, '#2f6b4a', 0.13, 0.015, 0.1, 0, 0, 0.1)
    const table = kit.group(yard, 0.32, 0, 0.42); kit.disk(table, '#8a6a4c', 0.44, 0.05, 0, 0.09, 0, 0.44, 20); kit.disk(table, '#6b4a35', 0.12, 0.1)
    const cup = kit.live(yard, 0.32, 0.155, 0.42), china = '#fbf8ef'
    kit.mesh(cup, new T.CylinderGeometry(0.27, 0.19, 0.36, 26, 1, true).translate(0, 0.18, 0), new T.MeshStandardMaterial({ color: china, side: T.DoubleSide, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false })); kit.disk(cup, china, 0.19, 0.02); kit.ring(cup, china, 0.272, 0.013, 0, 0.36, 0).rotation.x = Math.PI / 2; const ear = kit.ring(cup, china, 0.09, 0.022, 0.3, 0.19, 0); ear.scale.y = 1.25; kit.disk(cup, china, 0.36, 0.02, 0, -0.012, 0, 0.36, 24)
    const coin = kit.live(cup); kit.disk(coin, '#e2b04a', 0.11, 0.022, 0, 0, 0, 0.11, 20).rotation.x = 0; kit.disk(coin, '#b98a2e', 0.035, 0.024, 0, 0.001, 0, 0.035, 12)
    const brew = kit.live(cup), liquid = new T.MeshStandardMaterial({ color: '#3a2116', transparent: true, opacity: 0.96, roughness: 0.15 }); kit.mesh(brew, new T.CylinderGeometry(0.25, 0.185, 1, 26).translate(0, 0.5, 0), liquid).userData.keep = true
    const pot = kit.live(yard), jug = kit.live(yard); kit.lathe(pot, '#33405a', [[0, 0], [0.17, 0], [0.18, 0.05], [0.12, 0.28], [0.13, 0.3], [0, 0.34]]); kit.rod(pot, '#33405a', [0.12, 0.12, 0], [0.27, 0.27, 0], 0.03); kit.tube(pot, '#22242e', [[-0.12, 0.26, 0], [-0.27, 0.22, 0], [-0.17, 0.06, 0]], 0.018); kit.ball(pot, '#e2b04a', 0.025, 0, 0.36, 0)
    kit.lathe(jug, kit.glass('#d9eef2', 0.7), [[0, 0], [0.12, 0], [0.12, 0.24], [0.04, 0.33], [0.04, 0.42], [0, 0.42]]); kit.sign(jug, 'XXX', 0.09, 0, 0.13, 0.125, { bg: '#fff6df' })
    const streams = ['#3a2116', '#d9eef2'].map((c) => { const g = kit.live(yard); kit.disk(g, c, 0.018, 1, 0, 0, 0, 0.022, 8); return g }), hand = V(0, 0, 0), tip = V(0, 0, 0)
    /** In the hand on our side, and tilted. `tip` ends up where it pours. */
    const grasp = (g: T.Group, size: number, grip: P2, spout: P2, tilt: number) => { farmer.updateMatrix(); farmer.arms[0].updateMatrix(); hand.set(0, -0.18, 0.02).applyMatrix4(farmer.arms[0].matrix).applyMatrix4(farmer.matrix); g.rotation.z = tilt; const c = Math.cos(tilt) * size, s = Math.sin(tilt) * size; g.position.set(hand.x - grip[0] * c + grip[1] * s, hand.y - grip[0] * s - grip[1] * c, hand.z); tip.set(g.position.x + spout[0] * c - spout[1] * s, g.position.y + spout[0] * s + spout[1] * c, hand.z) }
    secret('karsk', yard, {
      seconds: 10,
      cues: [[0.8, () => sound.tune('96 100', { bpm: 600, voice: 'glass', vol: 0.12 })], [1.7, () => sound.hiss({ from: 500, to: 1300, dur: 1.5, vol: 0.1 })], [3.5, () => sound.tune('60 58 57:2', { bpm: 260, voice: 'wood', vol: 0.12 })], [4.4, () => sound.hiss({ from: 900, to: 2400, dur: 1.6, vol: 0.1 })], [6, () => sound.tune('72 76 79 84:2', { bpm: 340, voice: 'glass', vol: 0.1 })], [7.5, () => sound.glide(300, 900, { dur: 0.5, vol: 0.08 })], [8, () => sound.tune('48:.5 55:.5 60:1.5', { bpm: 200, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const drop = part(t, 0.4, 0.85), coffee = part(t, 1.7, 3.2), spirit = part(t, 4.4, 5.9), gone = ramp(t, 9.1, 9.7), lift = hold(t, 6.8, 7.3, 8.4, 8.9)
        cup.position.set(lerp(0.32, 0.1, lift), lerp(0.155, 0.56, lift), lerp(0.42, 0.38, lift)); cup.rotation.z = 0.35 * hold(t, 7.3, 7.5, 7.9, 8.2)
        show(coin, t > 0.4 ? (1 - gone) : 0); coin.position.set(0, lerp(1, 0.022, drop * drop), 0); coin.rotation.x = 5 * TAU * (1 - drop) * 0.3 + 0.0
        const full = 0.17 * coffee + 0.13 * spirit; show(brew, full > 0.005 && gone < 1 ? 1 : 0); const deep = Math.max(0.001, full * (1 - gone) * (1 - 0.6 * ramp(t, 7.4, 8))), wide = (0.182 + 0.22 * deep) / 0.25; brew.scale.set(wide, deep, wide); brew.position.y = 0.022
        liquid.opacity = lerp(0.97, 0.3, ramp(spirit, 0.15, 1)); liquid.color.set('#3a2116').lerp(new T.Color('#c98a4a'), ramp(spirit, 0.1, 1))
        const p = hold(t, 1.0, 1.4, 3.3, 3.6), j = hold(t, 3.8, 4.2, 6, 6.3), grab = hold(t, 6.4, 6.9, 8.4, 8.9), pour = hold(t, 1.4, 1.7, 3.15, 3.4), splash = hold(t, 4.1, 4.4, 5.9, 6.1)
        cap.position.y = 0.5 + 0.42 * hop(t, 8, 8.9); cap.rotation.y = TAU * part(t, 8, 8.9); farmer.position.y = CRATE + 0.12 * hop(t, 8.05, 8.4) + 0.05 * hop(t, 8.5, 8.8)
        farmer.rotation.x = 0.12 * hold(t, 0.4, 0.7, 6.3, 6.7) + 0.2 * hold(t, 3.4, 3.6, 3.8, 4) - 0.12 * hold(t, 7.3, 7.5, 7.9, 8.2); farmer.arms[0].rotation.x = -2 * Math.max(p, j) - 1.6 * grab; farmer.arms[1].rotation.x = -1.6 * grab
        const flow = (g: T.Group, k: number) => { const low = cup.position.y + 0.03 + full; g.visible = k > 0.02; g.position.set(tip.x, lerp(tip.y, low, k), tip.z); g.scale.set(1, Math.max(0.01, (tip.y - low) * k), 1) }
        show(pot, p, 0.9); grasp(pot, 0.9, [-0.25, 0.17], [0.27, 0.27], -0.85 * pour); flow(streams[0], hold(t, 1.7, 1.8, 3.1, 3.2))
        show(jug, j, 1.15); grasp(jug, 1.15, [-0.12, 0.15], [0, 0.42], -1.7 * splash); flow(streams[1], hold(t, 4.38, 4.5, 5.8, 5.95))
      },
      idle: (t) => { farmer.rotation.x = 0.06 + 0.05 * Math.sin(t * 0.9) },
      focus: 0.095, look: [0.1, 0.5, 0.2], photo: 5.8,
    })

    // ---------- Munkeby ----------
    const hill = kit.live(root, 0.75, G(2), 3.35), bell = monastery(kit, hill)
    for (const [x, z, s] of [[-1, -0.6, 0.5], [0.95, -0.55, 0.55], [1.05, 0.1, 0.4]]) kit.spruce(hill, x, z, s)
    const monks = [0, 1, 2, 3].map((i) => { const g = local(kit, hill, '#f6f1e4', { skirt: '#f6f1e4', hair: ['#5a4030', '#8a8078', '#2b2024', '#6d4630'][i] }), c = cheeseWheel(kit, g, 0.12); kit.box(g, '#2b2a30', 0.11, 0.3, 0.02, 0, 0.04, 0.1); g.scale.setScalar(0.72); c.position.set(0, 0.24, 0.18); return { g, c } })
    for (let i = 0; i < 3; i++) for (const y of [0.19, 0.34]) { const w = cheeseWheel(kit, hill, 0.055); w.userData.live = false; w.position.set(-0.65 + i * 0.15, y, 0.44) }
    const guest = local(kit, hill, '#3f8f8a', { hair: '#d9b36a', trousers: '#7a5a42' }), prize = cheeseWheel(kit, hill, 0.1), smell = [0, 1, 2].map((i) => { const g = kit.live(hill); kit.tube(g, '#c9b04a', [[-0.05, 0, 0], [0, 0.07, 0], [-0.05, 0.14, 0], [0, 0.21, 0]], 0.012); g.position.x = i * 0.1; return g }), money = kit.live(hill); kit.disk(money, '#e2b04a', 0.035, 0.01, 0, 0, 0, 0.035, 12).rotation.x = Math.PI / 2; guest.scale.setScalar(0.72)
    const walkway = new T.CatmullRomCurve3([V(0.3, 0, 0.5), V(0.62, 0, 0.78), V(0.2, 0, 0.98), V(-0.3, 0, 0.85), V(-0.55, 0, 0.72)])
    secret('cheese', hill, {
      seconds: 12,
      cues: [...[0.3, 1.1, 1.9].map((s): Cue => [s, () => sound.note(67, { voice: 'bell', dur: 1.4, vol: 0.14 })]), [1, () => sound.tune('55:2 57:1 58:1 57:2 55:1 53:1 55:3', { bpm: 150, voice: 'organ', vol: 0.06 })], [6.6, () => sound.tune('96 100', { bpm: 500, voice: 'glass', vol: 0.09 })], [7.6, () => sound.glide(700, 1500, { dur: 0.25, vol: 0.07 })], [8.4, () => sound.tune('65 69 72:2', { bpm: 280, voice: 'wood', vol: 0.12 })]],
      play(t) {
        bell.rotation.z = 0.6 * Math.sin(t * 7.8) * hold(t, 0.1, 0.4, 2.2, 2.8)
        monks.forEach(({ g, c }, i) => {
          // Out of the door one by one, and back in the other way round.
          const far = 1 - i * 0.19, out = part(t, 0.5 + i * 0.52, 0.5 + i * 0.52 + 3.4 * far), home = part(t, 9.2 + (3 - i) * 0.35, 9.2 + (3 - i) * 0.35 + 1.6 * far), k = far * out * (1 - home), moving = (out > 0 && out < 1) || (home > 0 && home < 1), q = walkway.getTangentAt(k).multiplyScalar(home > 0 ? -1 : 1)
          walkway.getPointAt(k, g.position); g.position.y = 0.03 * Math.abs(Math.sin(t * 8 + i)) * (moving ? 1 : 0); g.rotation.y = lerp(Math.atan2(q.x, q.z), 0.5 - 0.1 * i, out < 1 ? 0 : hold(t, 4.2, 4.6, 8.9, 9.2)); g.rotation.x = 0.35 * hold(t, 8.4, 8.6, 8.8, 9)
          show(g, part(k, 0, 0.05), 0.72); g.arms.forEach((a) => (a.rotation.x = -1.1))
        })
        const walk = ramp(t, 4.7, 6.2), leave = ramp(t, 9.6, 11.6), near = hold(t, 7.2, 7.5, 8.1, 8.4), step = (walk > 0 && walk < 1) || (leave > 0 && leave < 1), gx = lerp(lerp(-1.42, -0.98, walk), -1.42, leave), there = hold(t, 4.7, 4.95, 11.35, 11.6)
        show(guest, there, 0.72); guest.position.set(gx, 0.03 * Math.abs(Math.sin(t * 10)) * (step ? 1 : 0), 0.75); guest.rotation.y = lerp(lerp(1.57, 0.4, ramp(t, 7, 7.4)), -1.57, ramp(t, 9.2, 9.7)); guest.rotation.x = -0.42 * hold(t, 7.7, 7.85, 8.2, 8.6); guest.arms.forEach((a) => (a.rotation.x = -1.35 * ramp(t, 6.8, 7.1)))
        const turned = guest.rotation.y; show(prize, hold(t, 6.7, 6.9, 11.35, 11.6)); prize.position.set(gx + 0.17 * Math.sin(turned), guest.position.y + 0.2 + 0.05 * near, 0.75 + 0.17 * Math.cos(turned)); show(money, hold(t, 6.2, 6.3, 6.6, 6.75)); money.position.set(lerp(-0.9, -0.72, part(t, 6.2, 6.6)), 0.3 + 0.2 * hop(t, 6.2, 6.6), 0.6)
        smell.forEach((g, i) => { const k = (t * 0.9 + i * 0.33) % 1; show(g, hold(t, 7.1, 7.4, 8.9, 9.3) * Math.sin(k * Math.PI)); g.position.set(-1.0 + i * 0.08, 0.32 + 0.3 * k, 0.94) })
      },
      idle: (t) => { bell.rotation.z = 0.12 * Math.sin(t * 2) * Math.max(0, Math.sin(t * 0.3)) },
      focus: 0.095, look: [-0.2, 0.42, 0.35], photo: 7.4,
    })

    // ---------- Fosen: wings and antlers ----------
    const fosen = kit.live(root, -3.3, G(8), -5.7), base = G(8), gy = (x: number, z: number) => Math.max(0, height(-3.3 + x, -5.7 + z)) - base
    const mills = ([[-1.45, -0.7, 1.05], [-0.45, -0.95, 1.2], [0.6, -0.8, 1.1], [1.5, -0.45, 1]] as const).map(([x, z, s]) => { const g = kit.group(fosen, x, gy(x, z) - 0.05, z); g.scale.setScalar(s); kit.disk(g, '#f5f6f6', 0.055, 1.35, 0, 0, 0, 0.03, 10); kit.box(g, '#e4e8ea', 0.09, 0.09, 0.2, 0, 1.31, 0.02); const r = kit.live(g, 0, 1.35, 0.14); kit.ball(r, '#e4e8ea', 0.045); for (let i = 0; i < 3; i++) kit.cut(r, '#fbfbfa', [[-0.015, 0], [0.04, 0.1], [0.012, 0.72], [-0.01, 0.72]], 0.018).rotation.z = (i * TAU) / 3; return r })
    const herd = Array.from({ length: 7 }, (_, i) => ({ g: reindeer(kit, fosen, 0.72 + 0.16 * dice(i, 2), i % 3 ? '#8f7a66' : '#a8937d'), x: -0.5 + 0.38 * (i % 4) + 0.12 * dice(i, 5), z: 0.55 + 0.32 * Math.floor(i / 4) + 0.1 * dice(i, 6) }))
    const lichen = kit.live(fosen, 1.75, gy(1.75, 0.75) + 0.02, 0.75); kit.disk(lichen, '#e6e6b4', 0.72, 0.03, 0, 0, 0, 0.66, 14); for (let i = 0; i < 12; i++) kit.ball(lichen, i % 2 ? '#f2f0c8' : '#dcdca0', 0.07, 0.58 * Math.cos(i * 2.4) * Math.sqrt(i / 12), 0.04, 0.58 * Math.sin(i * 2.4) * Math.sqrt(i / 12), 0.05)
    const scales = kit.live(fosen, 0.1, gy(0.1, 0.05), 0.05), beam = kit.live(scales, 0, 0.62, 0), pans = [-1, 1].map((s) => { const g = kit.live(scales); for (const a of [0, 1, 2]) kit.rod(g, '#c9973a', [0, 0, 0], [Math.cos(a * 2.1) * 0.16, -0.3, Math.sin(a * 2.1) * 0.16], 0.006); kit.disk(g, '#e2b04a', 0.13, 0.035, 0, -0.33, 0, 0.18, 16); if (s < 0) { for (let i = 0; i < 3; i++) kit.cut(g, '#fbfbfa', [[-0.01, 0], [0.025, 0.05], [0, 0.2]], 0.014, 0, -0.14, 0).rotation.z = (i * TAU) / 3; kit.rod(g, '#f5f6f6', [0, -0.3, 0], [0, -0.14, 0], 0.012) } else { const r = reindeer(kit, g, 0.5); r.position.set(0, -0.3, 0) } return g })
    kit.rod(scales, '#e2b04a', [0, 0, 0], [0, 0.66, 0], 0.022); kit.disk(scales, '#c9973a', 0.16, 0.04); kit.rod(beam, '#e2b04a', [-0.45, 0, 0], [0.45, 0, 0], 0.018); kit.ball(scales, '#e2b04a', 0.04, 0, 0.68, 0)
    const herder = local(kit, fosen, '#2456a6', { hat: '#c8372d', trousers: '#33302f', scarf: '#c8372d' }); herder.scale.setScalar(0.85)
    const wheel = (t: number) => mills.forEach((r, i) => (r.rotation.z = -t * 1.5 - i))
    secret('fosen', fosen, {
      seconds: 10.5,
      cues: [[0.2, () => sound.hiss({ from: 260, to: 420, dur: 2.4, vol: 0.14 })], [1.8, () => sound.tune('62 58:2', { bpm: 240, voice: 'wood', vol: 0.12 })], [3.4, () => sound.tune('60:1 60:1 60:2', { bpm: 170, voice: 'wood', vol: 0.18 })], [4.8, () => sound.tune('55:1 62:1 67:2', { bpm: 150, voice: 'organ', vol: 0.08 })], [6.7, () => sound.tune('62:.5 65:.5 67:1 65:.5 67:.5 70:1 67:2', { bpm: 170, voice: 'glass', vol: 0.09 })]],
      play(t) {
        wheel(t)
        const scared = ramp(t, 1.6, 2.3), go = ramp(t, 6.7, 8.6), back = ramp(t, 9.4, 10.4)
        herd.forEach(({ g, x, z }, i) => {
          const near = 0.55 * hold(t, 0.3, 1.4, 1.6, 2.2), fx = lerp(lerp(x, 1.75 + x - 0.13, go), x, back), fz = lerp(lerp(z - near + 0.12 * scared * (1 - go), 0.75 + 2 * (z - 0.72), go), z, back)
          const moving = Math.max(hold(t, 0.3, 0.5, 1.2, 1.4), hold(t, 1.6, 1.7, 2.1, 2.3), hold(t, 6.7, 6.9, 8.4, 8.7), hold(t, 9.4, 9.5, 10.2, 10.4)); g.position.set(fx, gy(fx, fz) + 0.05 * Math.abs(Math.sin(t * 11 + i)) * moving, fz)
          const away = hold(t, 1.6, 1.8, 6.6, 6.9); g.rotation.y = t < 1.6 ? lerp(0.4 * i, 1.4, hold(t, 0.1, 0.4, 1.5, 1.6)) : t < 6.8 ? lerp(1.4, -1.2 - 0.1 * i, away) : t < 9.3 ? lerp(-1.2, 0.1 + 0.3 * i * go, go) : lerp(3.1, 0.4 * i, back); g.rotation.z = -0.35 * hold(t, 8.6, 8.9, 9.2, 9.4)
        })
        show(scales, t > 2.6 ? pop(part(t, 2.6, 3)) * (1 - ramp(t, 6.4, 6.8)) : 0, 1.35); const tip = 0.35 * Math.sin(t * 5) * hold(t, 2.9, 3.2, 3.8, 4.6) - 0.3 * ramp(t, 4.2, 4.9); beam.rotation.z = tip; pans.forEach((g, i) => g.position.set((i ? 1 : -1) * 0.45 * Math.cos(tip), 0.62 + (i ? 1 : -1) * 0.45 * Math.sin(tip), 0))
        show(lichen, t > 5.2 ? pop(part(t, 5.4, 5.9)) * (1 - ramp(t, 9.7, 10.3)) : 0); show(herder, hold(t, 4.3, 4.6, 9.9, 10.3), 0.85); const w = ramp(t, 4.3, 5.4) - ramp(t, 9.2, 10.2), hx = lerp(3.1, 2.6, w); herder.position.set(hx, gy(hx, 0.95) + 0.03 * Math.abs(Math.sin(t * 9)) * (w > 0 && w < 1 ? 1 : 0), 0.95); herder.rotation.y = t > 9.2 ? 1.57 : lerp(-1.57, -1.1, ramp(t, 5.3, 5.7)); herder.arms[1].rotation.z = 2.5 * hold(t, 5.2, 5.5, 8.6, 9) + 0.3 * Math.sin(t * 9) * hold(t, 5.4, 5.6, 8.5, 8.9)
      },
      idle(t) { wheel(t); herd.forEach(({ g, x, z }, i) => { g.position.set(x, gy(x, z), z); g.rotation.y = 0.4 * i + 0.2 * Math.sin(t * 0.3 + i); g.rotation.z = -0.3 * Math.max(0, Math.sin(t * 0.7 + i * 1.7)) }) },
      focus: 0.16, look: [0.2, 0.75, 0.1], photo: 5.3,
    })

    // ---------- the border: a tug of war ----------
    const edge = kit.live(root, 1.1, G(7), 9.35), turn = 0.5; edge.rotation.y = -turn
    const stone = kit.live(edge); kit.disk(stone, '#d9d2c0', 0.2, 0.5, 0, 0, 0, 0.14, 6); kit.box(stone, '#f2c230', 0.3, 0.12, 0.3, 0, 0.34, 0); kit.sign(stone, 'N', 0.16, -0.05, 0.2, 0.2, { bg: '#d9d2c0', ink: '#33251d' })
    const rope = kit.live(edge); kit.rod(rope, '#c9a26c', [-1.0, 0.24, 0.32], [1.0, 0.24, 0.32], 0.018); kit.box(rope, '#c8372d', 0.05, 0.13, 0.02, 0, 0.13, 0.33)
    const team = [local(kit, edge, '#c8372d', { bart: '#6b4326', trousers: '#1d3a72', hat: '#1d3a72' }), local(kit, edge, '#f2c230', { trousers: '#2b62a8', hair: '#e6cf8a', hat: '#2b62a8' })], boss = local(kit, edge, '#22242e', { trousers: '#22242e', hat: '#22242e', tall: true }); team.forEach((g) => g.scale.setScalar(1)); boss.scale.setScalar(1.1)
    const banner = kit.live(edge); kit.rod(banner, '#f2efe8', [0, 0, 0], [0, 0.88, 0], 0.014); for (const [c, y] of [['#3f7fc4', 0.75], ['#ffffff', 0.64], ['#3f9a55', 0.53]] as const) kit.box(banner, c, 0.5, 0.11, 0.015, 0.26, y, 0)
    secret('jamtland', edge, {
      seconds: 9.5,
      cues: [...[0.5, 1.4, 2.3, 3.2].map((s, i): Cue => [s, () => sound.glide(i % 2 ? 180 : 140, i % 2 ? 260 : 220, { dur: 0.6, vol: 0.09, type: 'triangle' })]), [4.3, () => sound.tune('67:.5 67:.5 72:1 76:1 79:2', { bpm: 230, voice: 'brass', vol: 0.09 })], [5.4, () => { sound.hiss({ from: 700, to: 250, dur: 0.3, vol: 0.18 }); sound.note(40, { voice: 'wood', vol: 0.25 }) }], [6.6, () => sound.tune('72 76 79 76 84:2', { bpm: 300, voice: 'glass', vol: 0.08 })]],
      play(t) {
        const pull = t > 0 && t < 5.2 ? 0.34 * Math.sin((t - 0.2) * 1.8) * hold(t, 0.2, 0.7, 4.6, 5.1) : 0, fall = hold(t, 5.3, 5.55, 7.6, 8.4), up = t > 4 ? pop(part(t, 4.1, 4.6)) * (1 - ramp(t, 8.6, 9.1)) : 0
        stone.position.x = pull * 0.9; stone.rotation.z = -pull * 0.4; rope.position.x = pull; rope.position.y = -0.2 * hold(t, 5.25, 5.5, 8, 8.5)
        team.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * 0.82 + pull + s * 0.35 * fall, 0.02 * Math.abs(Math.sin(t * 14)) * hold(t, 0.3, 0.6, 4.6, 5) + 0.04 * fall, 0.32); g.rotation.set(0, -s * Math.PI / 2 * (1 - 0.7 * fall), 0); g.rotateX(-0.28 - 0.12 * Math.sin(t * 5 + i * 3) * hold(t, 0.3, 0.6, 4.6, 5) - 1.0 * fall); g.arms.forEach((a, n) => { a.rotation.x = -1.25 - 1.2 * fall + 0.4 * Math.sin(t * 10 + n) * fall }) })
        show(boss, up, 1.1); const top = pull * 0.9 + 0.5 * Math.sin(pull * 0.4); boss.position.set(top, 0.5 + 0.04 * Math.abs(Math.sin(t * 6)) * hold(t, 6.4, 6.6, 8.2, 8.5), 0); show(banner, up); banner.position.set(top + 0.27, 0.62, 0.02); banner.rotation.z = -0.1 + 0.18 * Math.sin(t * 5); boss.arms[0].rotation.z = -2.5 * hold(t, 6.4, 6.7, 8.2, 8.5) + 0.3 * Math.sin(t * 9) * hold(t, 6.5, 6.8, 8.1, 8.4); boss.arms[1].rotation.z = 1.2
      },
      idle(t) { const p = 0.07 * Math.sin(t * 1.1); rope.position.x = p; stone.position.x = p; team.forEach((g, i) => (g.position.x = (i ? 0.82 : -0.82) + p)) },
      focus: 0.1, look: [0, 0.8, 0.15], photo: 6.8,
    })

    // ---------- Leka: the girl on the ledge ----------
    const lekaAt = spot(65.1, 11.55), leka = kit.live(root, lekaAt.x + 0.2, 0, lekaAt.z - 0.35); leka.scale.setScalar(0.8)
    kit.disk(leka, '#d9d0b8', 1.55, 0.09, 0, 0, 0.1); kit.disk(leka, '#9ab765', 1.42, 0.2, 0, 0, 0.1)
    const crag = (x: number, z: number, r: number, top: number, y: number, h: number, c: string, sides = 7) => { kit.disk(leka, c, r, h, x, y, z, top, sides).rotation.y = x * 5 + z }
    crag(0.6, -0.35, 0.85, 0.66, 0.15, 0.62, '#b9835f', 9); crag(0.62, -0.32, 0.62, 0.52, 0.76, 0.46, '#c4916b', 8); crag(0.62, -0.62, 0.42, 0.26, 1.2, 0.68, '#aa7654'); crag(0.66, -0.64, 0.27, 0.17, 1.86, 0.3, '#c4916b', 6)
    crag(1.2, -0.05, 0.3, 0.12, 0.15, 0.62, '#aa7654', 6); crag(0.05, -0.6, 0.34, 0.14, 0.15, 0.85, '#c4916b', 6); crag(1.15, -0.65, 0.34, 0.16, 0.15, 1, '#b9835f', 6); crag(0.95, 0.28, 0.2, 0.08, 0.15, 0.3, '#c4916b', 5)
    kit.disk(leka, '#9ab765', 0.5, 0.025, 0.62, 1.21, -0.32, 0.5, 8)
    kit.house(leka, '#f1ead8', -0.85, -0.45, { w: 0.6, d: 0.65, h: 0.45, y: 0.2, turn: 0.25, roof: '#565b63' })
    const svan = kit.live(leka); svan.scale.setScalar(1.35); kit.lathe(svan, '#ffffff', [[0, 0], [0.13, 0], [0.09, 0.1], [0.055, 0.2], [0, 0.22]], 0, 0.06, 0, 12); kit.box(svan, '#e4573d', 0.13, 0.03, 0.12, 0, 0.17, 0); kit.ball(svan, '#f0c09a', 0.08, 0, 0.32, 0); kit.ball(svan, '#f0cf7a', 0.085, 0, 0.345, -0.015, 0.07); for (const s of [-1, 1]) { kit.ball(svan, '#22202b', 0.012, s * 0.03, 0.325, 0.075); kit.ball(svan, '#f0cf7a', 0.035, s * 0.085, 0.3, -0.01); kit.rod(svan, '#f0c09a', [s * 0.055, 0.23, 0], [s * 0.12, 0.13, 0.03], 0.02) }
    const hunter = eagle(kit, leka, 1.15), nest = V(0.62, 2.42, -0.6), meadow: P3 = [-0.55, 0.2, 0.75], ledge: P3 = [0.62, 1.22, 0.02]
    const searchers = [0, 1].map((i) => kit.person(leka, 0, 0, 0, { coat: i ? '#51607a' : '#8a4a3a', hair: i ? '#5a4030' : '#d9b36a', size: 1.35 })), doctor = kit.person(leka, 0, 0, 0, { coat: '#f4f4f0', trousers: '#51607a', hair: '#b9b9b9', size: 1.35 }), pad = kit.live(doctor.g, 0, 0.3, 0.16); kit.box(pad, '#c9a878', 0.15, 0.02, 0.19)
    const doubt = kit.live(leka, -0.4, 1.42, 1); kit.sign(doubt, ' ? ', 0.44)
    const swoop = new T.CatmullRomCurve3([nest, V(1.4, 2.9, 0.9), V(0.6, 1.6, 1.7), V(-0.5, 0.92, 0.8), V(-1.5, 1.9, 0.5), V(-0.9, 2.7, 0.9), V(0.3, 2.35, 0.6), V(0.62, 1.95, 0.05)]), ahead = V(0, 0, 0), GRAB = 0.43
    // Out of the door of the house and across the grass, each to a spot of their own, and home again when it is over.
    const paths = ([[0.82, 0.76], [0.3, 0.68], [-0.2, 1]] as P2[]).map(([x, z], i) => new T.CatmullRomCurve3([V(-0.87, 0.2, -0.04), V(-0.72 + i * 0.05, 0.2, 0.3), V(lerp(-0.72, x, 0.5), 0.2, lerp(0.3, z, 0.8)), V(x, 0.2, z)])), stroll = (p: { g: T.Object3D; walk(t: number, k: number): void }, i: number, t: number, from: number, back: number, look: number) => { const k = ramp(t, from, from + 1.3) - ramp(t, back, back + 1.3), d = paths[i].getTangentAt(k).multiplyScalar(t > back ? -1 : 1); show(p.g, Math.min(1, k * 14), 1.35); paths[i].getPointAt(k, p.g.position); p.g.rotation.y = lerp(Math.atan2(d.x, d.z), look, hold(t, from + 1.2, from + 1.5, back - 0.2, back)); p.walk(t * 13, k > 0 && k < 1 ? 0.8 : 0) }
    // She jumps down by herself: ledge, crag, grass.
    const DOWN: P3[] = [ledge, [0.95, 0.45, 0.3], [0.6, 0.2, 1.1], [0.02, 0.2, 1.2], meadow]
    const perch = () => { hunter.position.copy(nest); hunter.rotation.set(0, -2.3, 0.3, 'YXZ'); hunter.fold(1); hunter.flap(0) }
    secret('eaglechild', leka, {
      seconds: 12.6,
      cues: [[0.2, () => sound.tune('76 79 76 72', { bpm: 320, voice: 'glass', vol: 0.07 })], [1.9, () => sound.tune('91 88 91 88', { bpm: 480, voice: 'wood', vol: 0.09 })], [2.3, () => sound.hiss({ from: 500, to: 1500, dur: 0.6, vol: 0.14 })], [4.6, () => sound.tune('72:2 67:2 64:3', { bpm: 200, voice: 'glass', vol: 0.06 })], [5.3, () => sound.tune('65 65 69', { bpm: 300, voice: 'wood' })], [7.5, () => sound.tune('60 64 67 72:2', { bpm: 280, voice: 'brass', vol: 0.08 })], [8.6, () => sound.tune('60 63 61:3', { bpm: 220, voice: 'wood', vol: 0.12 })]],
      play(t) {
        const on = t > 0, k = part(t, 0.7, 4.3), home = part(t, 4.4, 5.3)
        if (!on || t > 5.3 || k <= 0) perch()
        else if (home > 0) { hunter.position.set(lerp(0.62, nest.x, home), lerp(1.95, nest.y, home) + 0.35 * hop(home, 0, 1), lerp(0.05, nest.z, home)); hunter.rotation.set(0, lerp(-0.3, -2.3, home), 0.3 * home, 'YXZ'); hunter.fold(ramp(home, 0.8, 1)); hunter.flap(Math.sin(t * 13) * 0.6 * (1 - ramp(home, 0.8, 1))) }
        else { swoop.getPoint(k, hunter.position); swoop.getPoint(Math.min(1, k + 0.02), ahead).sub(hunter.position); hunter.rotation.set(0, k > 0.95 ? hunter.rotation.y : Math.atan2(-ahead.z, ahead.x), T.MathUtils.clamp(ahead.y * 1.2, -0.45, 0.45), 'YXZ'); hunter.fold(1 - ramp(k, 0, 0.06)); hunter.flap(k > 0.12 && k < 0.36 ? -0.45 : Math.sin(t * 12) * 0.6) }
        // Carried by the dress, set down, and straight to sleep.
        const held = on && k > GRAB && k < 1, asleep = hold(t, 4.6, 5.1, 7, 7.4)
        if (held) svan.position.copy(hunter.position).add(ahead.set(0, -0.78, 0)); else svan.position.set(...(!on || k <= GRAB ? meadow : ledge))
        const leg = (t - 10.4) / 0.5; if (leg > 0) { const i = Math.min(3, Math.floor(leg)), q = Math.min(1, leg - i); svan.position.set(lerp(DOWN[i][0], DOWN[i + 1][0], q), lerp(DOWN[i][1], DOWN[i + 1][1], i < 1 ? q : q * q) + 0.18 * hop(q, 0, 1), lerp(DOWN[i][2], DOWN[i + 1][2], q)) }
        svan.position.y += 0.1 * Math.abs(Math.sin(t * 6)) * (on && k <= GRAB ? 1 - ramp(t, 1.7, 1.9) : 0) + 0.12 * Math.abs(Math.sin(t * 8)) * hold(t, 7.5, 7.7, 10, 10.3)
        svan.rotation.set(0, 0.3 * Math.sin(t * 3) * hold(t, 0, 0.3, 1.6, 1.9), held ? 0.3 * Math.sin(t * 7) : 1.45 * asleep); svan.position.y += 0.09 * asleep
        searchers.forEach((p, i) => { const look = hold(t, 6, 6.4, 10, 10.3); stroll(p, i, on ? t : 0, 4.7 + i * 0.3, 10.75 - i * 0.3, Math.PI - 0.3 + i * 0.6); p.g.position.y = 0.2 + 0.12 * Math.abs(Math.sin(t * 8 + i)) * hold(t, 7.4, 7.6, 8.5, 8.8); p.head.rotation.x = -0.5 * look; p.armR.rotation.z = 2.7 * look; p.armL.rotation.z = -2.7 * hold(t, 7.4, 7.6, 8.8, 9.1) })
        stroll(doctor, 2, on ? t : 0, 7, 9.9, 0.35); doctor.armL.rotation.x = -1.2; doctor.armR.rotation.x = -1 - 0.2 * Math.sin(t * 18) * hold(t, 8.3, 8.5, 9.2, 9.4); doctor.head.rotation.z = 0.3 * Math.sin(t * 3) * hold(t, 8.2, 8.4, 9.6, 9.9)
        show(doubt, on ? pop(part(t, 8.6, 9)) * (1 - ramp(t, 9.6, 9.9)) : 0); doubt.rotation.z = 0.12 * Math.sin(t * 5)
      },
      idle: (t) => { perch(); hunter.flap(Math.max(0, Math.sin(t * 0.9) - 0.88) * 3); svan.position.set(meadow[0], meadow[1] + 0.06 * Math.abs(Math.sin(t * 3)), meadow[2]); svan.rotation.y = 0.8 * Math.sin(t * 0.9) },
      focus: 0.13, look: [0.1, 1.6, 0.2], photo: 3.1,
    })

    // ---------- Stiklestad: the oldest show in the county ----------
    const arena = kit.live(root, 3.9, G(4), 2.75), crowd = ['#c8553d', '#3f8f8a', '#e6c36a', '#8fb0c4', '#5b7a4a', '#d98a9a', '#f4efe2', '#51607a']
    kit.disk(arena, '#cdb98c', 0.62, 0.02, 0, 0, 0.05, 0.62, 28)
    for (let r = 0; r < 4; r++) { const R1 = 0.78 + r * 0.17; kit.mesh(arena, new T.LatheGeometry([[R1, 0], [R1, 0.08 + r * 0.075], [R1 + 0.17, 0.08 + r * 0.075], [R1 + 0.17, 0]].map(([a, b]) => new T.Vector2(a, b)), 26, -0.35 - Math.PI / 2, Math.PI * 0.72), r % 2 ? '#7fae58' : '#8bb961', 0, 0, 0.05); for (let i = 0; i < 7 + r; i++) { const a = -0.28 - Math.PI / 2 + (i / (6 + r)) * (Math.PI * 0.72 - 0.14); spectator(kit, arena, crowd[(i * 3 + r) % 8], Math.sin(a) * (R1 + 0.09), 0.08 + r * 0.075, 0.05 + Math.cos(a) * (R1 + 0.09), ['#6d4630', '#d9b36a', '#2b2024', '#b9b9b9'][(i + r) % 4], a + Math.PI) } }
    // The farm on the stage, with grass on its roof. Behind it stands the real church.
    const turf = kit.house(arena, '#6b4a32', 0.62, -0.42, { w: 0.44, d: 0.8, h: 0.24, roof: '#7aa653', turn: Math.PI / 2 - 0.55, trim: '#4a3222', chimney: false }); kit.box(turf, '#7aa653', 0.12, 0.05, 0.86, 0, 0.45, 0)
    const church = kit.group(root, 4.75, height(4.75, 1.47), 1.47); kit.house(church, '#f7f4ea', 0, 0, { w: 0.34, d: 0.62, h: 0.34, pitch: 0.75, roof: '#4c4a50', turn: Math.PI / 2, chimney: false }); kit.box(church, '#f7f4ea', 0.22, 0.52, 0.22, -0.38, 0, 0); kit.cone(church, '#4c4a50', 0.17, 0.42, -0.38, 0.52, 0, 4).rotation.y = Math.PI / 4
    const king = local(kit, arena, '#b3263c', { hair: '#c98a3a', trousers: '#5b4030' }), crown = kit.live(king, 0, 0.5, 0); kit.disk(crown, '#e2b04a', 0.075, 0.05, 0, 0, 0, 0.085, 10); for (let i = 0; i < 5; i++) kit.cone(crown, '#e2b04a', 0.02, 0.06, Math.cos(i * 1.257) * 0.075, 0.04, Math.sin(i * 1.257) * 0.075, 5)
    const foes = [0, 1, 2].map((i) => { const g = local(kit, arena, ['#5b6b3f', '#6b5a48', '#4a5568'][i], { hair: '#5a4030', trousers: '#3a3230', bart: i ? undefined : '#5a4030' }); kit.cone(g, '#9aa1aa', 0.1, 0.13, 0, 0.47, 0, 10); const s = kit.live(g.arms[1], 0, -0.17, 0.02); kit.rod(s, '#d9dde2', [0, 0, 0], [0, 0.03, 0.34], 0.014); return g })
    // On and off behind the farm. The king first, and then his three enemies: two on one side, so that everybody sees him fall.
    const ROUND = [-1.75, -2.75, 1.8], OFF = [10.65, 10.3, 11.35], wings = [[0.02, 0.1], ...ROUND.map((a): P2 => [0.02 + 0.62 * Math.sin(a) * 0.8, 0.1 + 0.62 * Math.cos(a) * 0.65])].map(([x, z], i) => new T.CatmullRomCurve3([V(0.78, 0.02, -0.88), V(0.3, 0.02, -0.93), V(-0.08, 0.02, -0.6), ...(i === 3 ? [V(0.03, 0.02, -0.26)] : []), V(x, 0.02, z)]))
    const axe = kit.live(king.arms[1], 0, -0.17, 0.02); kit.rod(axe, '#7a5a42', [0, 0, -0.06], [0, 0.02, 0.34], 0.013); kit.box(axe, '#e2b04a', 0.02, 0.15, 0.09, 0, -0.03, 0.27)
    const ray = kit.live(arena, 0, 0, 0.05); kit.mesh(ray, new T.ConeGeometry(0.42, 2.4, 24, 1, true).translate(0, 1.2, 0), new T.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: 0.3, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })).userData.keep = true
    const cheer = Array.from({ length: 10 }, (_, i) => { const g = kit.live(arena); kit.ball(g, crowd[i % 8], 0.03); return g })
    act('stiklestad', arena, {
      seconds: 12.8,
      cues: [[0.2, () => sound.tune('50:2 57:1 62:2 60:1 57:3', { bpm: 170, voice: 'brass', vol: 0.09 })], ...[2.9, 3.3, 3.75, 4.1].map((s, i): Cue => [s, () => { sound.note(79 + i * 2, { voice: 'bell', dur: 0.12, vol: 0.12 }); sound.hiss({ from: 3200, to: 2000, dur: 0.1, vol: 0.09 }) }]), [4.8, () => sound.tune('62:2 58:2 57:3', { bpm: 130, voice: 'organ', vol: 0.09 })], [6.4, () => sound.tune('62:1 65:1 69:1 74:3', { bpm: 170, voice: 'organ', vol: 0.08 })], [8, () => { for (let i = 0; i < 16; i++) sound.hiss({ from: 2600, to: 1500, dur: 0.06, vol: 0.07, delay: i * 0.11 }) }]],
      play(t) {
        const on = t > 0, enter = ramp(t, 0.05, 1.5), exit = ramp(t, 11, 12.3), down = hold(t, 4.7, 5.2, 7.2, 7.7), bow = hold(t, 8.1, 8.4, 8.9, 9.2) + hold(t, 9.3, 9.6, 10, 10.3), fight = hold(t, 2.6, 2.9, 4.2, 4.6); let k = enter * (1 - exit), d = wings[0].getTangentAt(k)
        show(king, on ? Math.min(1, k * 12) : 0, 0.82); wings[0].getPointAt(k, king.position); king.position.y += 0.05 * Math.abs(Math.sin(t * 9)) * (k > 0 && k < 1 ? 1 : 0) + 0.06 * down; king.rotation.set(-1.45 * down + 0.75 * bow, exit > 0 ? lerp(-0.55, Math.atan2(-d.x, -d.z), ramp(t, 11, 11.2)) : lerp(Math.atan2(d.x, d.z), -0.75 + 0.6 * Math.sin(t * 7) * fight + 0.2 * ramp(t, 7.6, 8), ramp(t, 1.2, 1.5)), 0)
        king.arms[1].rotation.x = -2.6 * hold(t, 1.2, 1.5, 2.3, 2.6) - (1.4 + 0.9 * Math.sin(t * 15)) * fight; king.arms[0].rotation.z = -1.1 * hold(t, 1.2, 1.5, 2.3, 2.6)
        foes.forEach((g, i) => { const on = ramp(t, 1.6 + i * 0.2, 2.6 + i * 0.15); k = on * (1 - ramp(t, OFF[i], OFF[i] + 1.3)); d = wings[i + 1].getTangentAt(k); const a = ROUND[i], close = 0.19 * ramp(t, 2.6, 2.9) * (1 - ramp(t, 4.8, 5.4)) + 0.06 * Math.sin(t * 13 + i * 2) * fight, walking = Math.atan2(d.x, d.z)
          show(g, t > 0 ? Math.min(1, k * 12) : 0, 0.78); wings[i + 1].getPointAt(k, g.position); g.position.x -= Math.sin(a) * close; g.position.z -= Math.cos(a) * close; g.position.y += 0.04 * Math.abs(Math.sin(t * 9 + i)) * (k > 0 && k < 1 ? 1 : 0)
          g.rotation.set(0.75 * bow + 0.3 * hold(t, 5.4, 5.8, 7, 7.4), t > OFF[i] && k < 1 ? walking + Math.PI : lerp(walking, lerp(a + Math.PI, -0.75, ramp(t, 7.4, 7.9)), on < 1 ? 0 : 1), 0); g.arms[1].rotation.x = -(1.4 + 0.9 * Math.sin(t * 15 + i * 2)) * fight })
        const holy = hold(t, 5.6, 6.4, 7.2, 7.8); ray.visible = holy > 0.01; ray.scale.set(Math.max(0.01, holy), 1, Math.max(0.01, holy))
        cheer.forEach((g, i) => { const k = part(t, 8 + (i % 5) * 0.2, 9 + (i % 5) * 0.2), a = -2 + i * 0.22; show(g, k > 0 && k < 1 ? 1 : 0); g.position.set(lerp(Math.sin(a) * 1.1, 0.1 * (i % 3), k), 0.35 + 0.8 * hop(k, 0, 1) - 0.3 * k, lerp(0.05 + Math.cos(a) * 1.1, 0.15, k)) })
      },
      focus: 0.095, look: [0, 0.3, 0], photo: 6.2, walk: [[0, -28, 38, 1], [4.6, -22, 34, 0.95], [8, -8, 40, 1.05]],
    })

    // ---------- the salmon pens ----------
    const farmAt = V(-8.7, 0, -12), sea = kit.live(root, farmAt.x, 0, farmAt.z)
    for (const [x, z, r] of [[1.35, -0.35, 0.5], [-1.4, -0.5, 0.52], [0.3, -1.35, 0.45]]) { const g = kit.group(sea, x, 0, z); pen(kit, g, r); kit.disk(g, '#2b7a99', r * 0.9, 0.012, 0, 0, 0, r * 0.9, 8) }
    kit.box(sea, '#e8e4d8', 0.62, 0.12, 0.36, -0.95, -0.03, 0.75); kit.box(sea, '#cf3329', 0.36, 0.2, 0.26, -1.02, 0.09, 0.75); kit.box(sea, kit.window, 0.3, 0.07, 0.27, -1.02, 0.18, 0.75); kit.box(sea, '#ffffff', 0.4, 0.03, 0.3, -1.02, 0.29, 0.75)
    const cage = kit.live(sea, 0, 0, 0.15); pen(kit, cage, 0.72)
    const net = kit.live(cage), netting = new T.MeshBasicMaterial({ color: '#e6f2f4', wireframe: true, transparent: true, opacity: 0.4 }); kit.mesh(net, new T.CylinderGeometry(0.7, 0.62, 1.15, 16, 7, true).translate(0, -0.575, 0), netting).userData.keep = true; kit.mesh(net, new T.CylinderGeometry(0.68, 0.61, 1.12, 24).translate(0, -0.57, 0), new T.MeshStandardMaterial({ color: '#3d9dbd', transparent: true, opacity: 0.38, depthWrite: false, roughness: 0.1 }))
    const fish = Array.from({ length: 16 }, (_, i) => { const g = kit.live(cage); g.scale.setScalar(1.35); kit.ball(g, '#f0896a', 0.13, 0, 0, 0, 0.045, 0.03); kit.ball(g, '#fff3ec', 0.11, 0.01, -0.012, 0, 0.036, 0.029); kit.cut(g, '#d9694c', [[-0.1, 0], [-0.19, 0.055], [-0.19, -0.055]], 0.012); return { g, a: (i / 16) * TAU * 3, y: -0.12 - 0.9 * dice(i, 3), r: 0.36 + 0.2 * dice(i, 4) } })
    const brothers = [0, 1].map((i) => { const g = local(kit, cage, i ? '#e2a13a' : '#e4683a', { hat: i ? '#33405a' : '#5b7a4a', trousers: '#e2a13a' }); g.scale.setScalar(people * 1.15); return g }), feed = Array.from({ length: 12 }, () => { const g = kit.live(cage); kit.ball(g, '#a5702f', 0.02); return g })
    const swim = (t: number, up: number) => fish.forEach(({ g, a, y, r }, i) => { const w = a - t * (1.1 + 0.2 * dice(i, 9)), leap = i < 5 ? hop((t * 0.55 + i * 0.37) % 1, 0, 0.26) : 0, h = leap > 0 ? lerp(-0.05, 0.42, leap) : y; g.visible = up > 0.03 || leap > 0.1; g.position.set(Math.cos(w) * r, h, Math.sin(w) * r); g.rotation.set(0, -w + Math.PI / 2 + Math.PI, leap > 0 ? 0.9 * Math.cos((((t * 0.55 + i * 0.37) % 1) / 0.26) * Math.PI) : 0, 'YXZ') })
    act('salmon', sea, {
      seconds: 9.5,
      cues: [[0.4, () => sound.hiss({ from: 350, to: 1500, dur: 1.3, vol: 0.16 })], [1.5, () => sound.tune('60:.5 64:.5 67:.5 71:.5 72:1', { bpm: 200, voice: 'glass', vol: 0.09 })], ...[2.8, 3.6, 4.4, 5.2].map((s): Cue => [s, () => sound.hiss({ from: 2400, to: 1600, dur: 0.18, vol: 0.07 })]), [3.1, () => sound.tune('72:.5 76:.5 79:.5 76:.5 74:.5 77:.5 81:.5 77:.5 79:2', { bpm: 210, voice: 'wood', vol: 0.12 })], [8.2, () => sound.hiss({ from: 1500, to: 300, dur: 0.8, vol: 0.18 })]],
      play(t, dt) {
        const up = hold(t, 0.4, 1.7, 7.8, 8.9); cage.position.y = 1.3 * up + 0.02 * Math.sin(t * 2); show(net, up > 0.02 ? 1 : 0); swim(t, up); cage.rotation.y = 0.25 * ramp(t, 1.6, 8) * (1 - ramp(t, 8, 9.2))
        brothers.forEach((g, i) => { const a = i ? 0.55 : 2.6; g.position.set(Math.cos(a) * 0.7, 0.05, Math.sin(a) * 0.7); g.rotation.y = -a - Math.PI / 2 + (i ? 0.5 : -0.5); g.arms[1].rotation.x = -1.2 - 0.9 * Math.sin(t * 7.8 + i * 2) * hold(t, 2.5, 2.8, 5.6, 6); g.arms[0].rotation.z = -2.5 * hold(t, 6.4, 6.7, 7.6, 7.9) })
        feed.forEach((g, i) => { const k = ((t - 2.7) / 0.8 + i / 12) % 1, a = i % 2 ? 0.55 : 2.6; show(g, t > 2.7 && t < 5.8 ? 1 : 0); g.position.set(Math.cos(a) * 0.62 * (1 - k) + 0.3 * (dice(i, 1) - 0.5) * k, 0.3 + 0.25 * hop(k, 0, 1) - 0.32 * k, Math.sin(a) * 0.62 * (1 - k) + 0.3 * (dice(i, 2) - 0.5) * k) })
        if (dt && t > 0.4 && t < 2.2 && Math.random() < 0.5) sparks.burst(V(farmAt.x + 0.6 * Math.cos(t * 9), 0.1, farmAt.z + 0.15 + 0.6 * Math.sin(t * 9)), { n: 4, colors: ['#ffffff', '#a9ddec'], up: 0.8, speed: 0.6 })
      },
      idle: (t) => { cage.position.y = 0.015 * Math.sin(t * 1.4); swim(t, 0) },
      focus: 0.135, look: [0, 1.25, 0.15], photo: 4.2,
    })

    // ---------- Kjeungskjær ----------
    const fyrAt = V(-7.35, 0, -8.35), fyr = kit.live(root, fyrAt.x, 0, fyrAt.z), lampAt = lighthouse(kit, fyr)
    const beams = kit.live(fyr, lampAt.x, lampAt.y, lampAt.z), shine = new T.MeshBasicMaterial({ color: '#ffdf8a', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }); for (const s of [-1, 1]) kit.mesh(beams, new T.ConeGeometry(0.3, 2.6, 16, 1, true).rotateZ((s * Math.PI) / 2).translate(s * 1.3, 0, 0), shine).userData.keep = true
    const boat = rowboat(kit, fyr, '#ffffff', 0.62), keeper = local(kit, boat, '#1f2b45', { hat: '#1f2b45', bart: '#8a8078' }), teacher = local(kit, boat, '#7a4a5a', { skirt: '#4a3440', hair: '#8a8078' }), kids = [0, 1, 2].map((i) => { const g = local(kit, fyr, ['#e2453a', '#3f8f8a', '#e6c36a'][i], { hair: ['#d9b36a', '#6d4630', '#d9b36a'][i], skirt: i === 1 ? '#3f8f8a' : undefined }); return g }); keeper.position.set(-0.13, 0.06, 0); keeper.scale.setScalar(0.55); keeper.rotation.y = Math.PI / 2; teacher.position.set(0.1, 0.06, 0); teacher.scale.setScalar(0.55); teacher.rotation.y = Math.PI / 2
    const swell = kit.live(fyr); for (let i = 0; i < 11; i++) { const h = 0.38 - 0.012 * (i - 5) ** 2; kit.ball(swell, ['#4fa5c4', '#3a8fb4', '#459bbd'][i % 3], 0.24, (i - 5) * 0.15, 0, 0, h, 0.2 + 0.08 * dice(i, 1)); for (let n = 0; n < 3; n++) kit.ball(swell, n ? '#ffffff' : '#dff1f6', 0.045 + 0.05 * dice(i, n), (i - 5) * 0.15 + 0.1 * dice(n, i) - 0.05, h - 0.03 + 0.06 * dice(i + n, 3), 0.05 + 0.1 * dice(n, i + 4)) }
    act('kjeung', fyr, {
      seconds: 11,
      cues: [[0.3, () => sound.hiss({ from: 300, to: 900, dur: 1.6, vol: 0.12 })], ...[1.1, 1.7, 2.3].map((s): Cue => [s, () => sound.hiss({ from: 900, to: 500, dur: 0.15, vol: 0.08 })]), [3.5, () => { for (let i = 0; i < 6; i++) sound.note(84, { voice: 'bell', dur: 0.1, vol: 0.12, delay: i * 0.09 }) }], [6, () => { sound.hiss({ from: 700, to: 200, dur: 1, vol: 0.24 }); sound.note(33, { voice: 'wood', dur: 0.6, vol: 0.25 }) }], [7.4, () => sound.tune('79:.5 76:.5 79:.5 84:1.5', { bpm: 260, voice: 'glass', vol: 0.08 })]],
      play(t, dt) {
        const row = ramp(t, 0.2, 3.1), off = ramp(t, 8.8, 10.8), k = row - off; boat.position.set(lerp(1.5, 0.98, k), 0.03 + 0.04 * Math.sin(t * 3), lerp(-2.3, -0.26, k)); boat.rotation.set(0.06 * Math.sin(t * 3), -1.81, 0.05 * Math.sin(t * 2.3)); keeper.arms.forEach((a) => (a.rotation.x = -1 + 0.6 * Math.sin(t * 10) * (k > 0 && k < 1 ? 1 : 0))); teacher.arms[1].rotation.z = 2.6 * hold(t, 3.2, 3.5, 4.6, 4.9) + 0.4 * Math.sin(t * 22) * hold(t, 3.4, 3.6, 4.4, 4.6)
        // Out for a look, back in before the wave.
        kids.forEach((g, i) => { const k = hold(t, 2.4 + i * 0.25, 2.8 + i * 0.25, 5.1, 5.5), again = hold(t, 7.2 + i * 0.12, 7.6 + i * 0.12, 9, 9.4), j = Math.max(k, again); show(g, j, 0.45); const a = 0.15 + i * 0.42; g.position.set(Math.sin(a) * lerp(0.3, 0.47, j), 0.12 + 0.07 * Math.abs(Math.sin(t * 9 + i * 1.3)) * j, Math.cos(a) * lerp(0.3, 0.47, j)); g.rotation.y = a; g.arms[0].rotation.z = -2.5 * j })
        const w = part(t, 5, 7); show(swell, Math.sin(w * Math.PI), 1.35); swell.position.set(0, 0.12 * hop(w, 0.1, 0.9) - 0.06, lerp(1.4, 0.52, ramp(w, 0, 0.6))); swell.rotation.x = -0.4 * w; if (dt && t > 5.9 && t < 6.5) sparks.burst(V(fyrAt.x + (Math.random() - 0.5) * 0.7, 0.5 + Math.random() * 0.7, fyrAt.z + 0.35), { n: 6, colors: ['#ffffff', '#cfeaf4'], up: 1.6, speed: 0.9 })
        shine.opacity = 0.34 * hold(t, 6.6, 7.2, 9.2, 9.8); beams.rotation.y = t * 1.6
      },
      idle: (t) => { beams.rotation.y = t * 0.8; shine.opacity = 0; boat.position.y = 0.03 + 0.02 * Math.sin(t * 2) },
      focus: 0.1, look: [0.15, 0.82, 0.2], photo: 6.1,
    })

    // ---------- Hell ----------
    const hell = kit.live(root, -3.7, G(3), 2.75); station(kit, hell)
    // The special train comes from Trondheim, and leaves by the line to Sweden and into the hill. The ordinary one keeps out of its way.
    const HALT = ways.nord.near(-3.45, 3.65), FORK = ways.nord.near(-3.3, 3.65); let busy = false
    const special = ([1, -1] as const).map((nose) => vehicles.railcar(kit, kit.live(root), 'trondelag', { len: 0.62, h: 0.17, w: 0.17, nose })), devil = local(kit, hell, '#d8322c', { trousers: '#a3211f', hair: '#2b1a1a', skin: '#e8604c', bart: '#22151a' }), horns = kit.live(devil); for (const s of [-1, 1]) kit.cone(horns, '#f4e6c8', 0.028, 0.1, s * 0.055, 0.51, 0, 7).rotation.z = -s * 0.4; kit.tube(horns, '#a3211f', [[0, 0.2, -0.09], [0, 0.12, -0.24], [0, 0.26, -0.32]], 0.013); const bag = kit.live(devil.arms[0], 0, -0.2, 0); kit.box(bag, '#7a4a2c', 0.07, 0.13, 0.19, 0, -0.13, 0); const woolly = kit.live(devil); kit.disk(woolly, '#fbf8ef', 0.1, 0.1, 0, 0.47, 0, 0.075, 12); kit.ball(woolly, '#cf3329', 0.045, 0, 0.6, 0); kit.ring(woolly, '#fbf8ef', 0.085, 0.03, 0, 0.35, 0).rotation.x = Math.PI / 2
    const tourist = local(kit, hell, '#e9a13a', { hair: '#e6cf8a', trousers: '#6b7a8a', hat: '#f4efe2' }), camera = kit.live(tourist); kit.box(camera, '#22242e', 0.12, 0.08, 0.05, 0, 0.38, 0.12); kit.ball(camera, '#8fb0c4', 0.025, 0, 0.42, 0.15); const flash = kit.halo(camera, '#ffffff', 1, 0, 0.44, 0.17, { always: true, strength: 0.9 })
    const ice = kit.live(hell), frost = '#eaf5fb'; for (const [x, z, w, d, y] of [[0, 0.58, 2.35, 0.42, 0.065], [0, 0.95, 2.6, 0.36, 0.075]]) kit.box(ice, frost, w, 0.03, d, x, y, z); const drips = kit.live(hell, 0, 0.55, 0.275); for (let i = 0; i < 22; i++) { const h = 0.09 + 0.09 * dice(i, 1); kit.cone(drips, '#d5ecf7', 0.018, h, -0.95 + i * 0.092, -h, 0, 6).rotation.x = Math.PI }
    // Snow along the front of both roofs, and on top of the sign.
    const drifts = [[-0.63, 0.67, 0.18, 0.26, 0.15, 0.83], [-0.2, 0.64, 0.21, 0.2, 0.11, 0.83], [0.5, 0.5, 0.17, 0.25, 0.14, 0.83], [0.86, 0.47, 0.2, 0.15, 0.1, 0.83], [-0.415, 0.745, 0.62, 0.52, 0.035, 0]].map(([x, y, z, wide, deep, tilt]) => { const g = kit.live(hell, x, y, z); g.rotation.x = tilt; kit.ball(g, '#ffffff', wide, 0, 0, 0, 0.035, deep); return g })
    const snow = Array.from({ length: 26 }, (_, i) => { const g = kit.live(hell); kit.ball(g, '#ffffff', 0.022 + 0.012 * dice(i, 3)); return g })
    act('hell', hell, {
      seconds: 11,
      cues: [[0.2, () => sound.tune('57:1.5 53:2', { bpm: 200, voice: 'brass', vol: 0.08 })], [0.3, () => sound.hiss({ from: 700, to: 250, dur: 1.4, vol: 0.12 })], [2.3, () => sound.tune('45:.5 48:.5 51:.5 52:1', { bpm: 190, voice: 'brass', vol: 0.09 })], [4.2, () => sound.hiss({ from: 6000, to: 3000, dur: 0.12, vol: 0.14 })], [5, () => sound.tune('91:1 88:1 84:1 79:2', { bpm: 220, voice: 'glass', vol: 0.09 })], [6.2, () => { for (let i = 0; i < 12; i++) sound.note(92 + (i % 2) * 3, { voice: 'wood', dur: 0.04, vol: 0.09, delay: i * 0.09 }) }], [7.6, () => sound.glide(900, 250, { dur: 0.4, vol: 0.09 })], [8.7, () => sound.tune('60:.5 64:.5 67:1.5', { bpm: 230, voice: 'wood', vol: 0.12 })]],
      play(t, dt) {
        const come = 1 - (1 - part(t, 0, 1.75)) ** 2, leave = part(t, 2.7, 7.4), freeze = hold(t, 4.8, 5.8, 9.9, 10.7), cold = hold(t, 5.6, 6, 7.9, 8.2), slip = hold(t, 7.5, 7.75, 8.3, 8.7)
        if (dt) busy = t < 7.4
        special.forEach((g, i) => { const d = HALT - 4.6 * (1 - come) - i * 0.64 + 9 * leave * leave * (1.5 - 0.5 * leave), on = d > FORK ? ([ways.meraker, d - FORK] as const) : ([ways.nord, d] as const); drive(g, ...on, 0.005); show(g, t > 0 && t < 7.4 && g.visible ? part(d, HALT - 5.2, HALT - 4.4) : 0) })
        const step = ramp(t, 1.8, 2.8); show(devil, hold(t, 1.7, 2, 10.2, 10.7), 0.95); devil.position.set(lerp(0.15, -0.1, step), 0.07 + 0.1 * hop(t, 1.9, 2.3) + 0.012 * Math.sin(t * 60) * cold, lerp(0.8, 0.52, step) + 0.12 * slip); devil.rotation.set(-1.15 * slip, 0.2 * Math.sin(t * 2), 0); devil.arms[1].rotation.z = 2.6 * hold(t, 3, 3.4, 4.6, 4.9); devil.arms[0].rotation.x = -0.2 - 0.9 * cold; show(bag, 1); show(woolly, t > 8.6 ? pop(part(t, 8.7, 9)) * (1 - ramp(t, 10.2, 10.6)) : 0); show(horns, 1)
        show(tourist, hold(t, 0.3, 0.6, 10.2, 10.7), 0.8); tourist.position.set(-0.85, 0.07, 0.62); tourist.rotation.y = 1.45; tourist.arms.forEach((a) => (a.rotation.x = -1.7)); const f = hold(t, 4.15, 4.2, 4.25, 4.5); flash.visible = f > 0.01; flash.scale.setScalar(Math.max(0.01, f * 1.6))
        show(ice, freeze > 0.01 ? 1 : 0); ice.scale.set(1, Math.max(0.01, freeze), 1); show(drips, freeze > 0.01 ? 1 : 0); drips.scale.set(1, Math.max(0.01, freeze), 1); drifts.forEach((g) => show(g, freeze))
        snow.forEach((g, i) => { const k = (t * 0.5 + dice(i, 5)) % 1; show(g, hold(t, 4.5, 5, 9.6, 10.4) * Math.min(1, k * 6) * (1 - part(k, 0.9, 1))); g.position.set(-1.25 + 2.5 * dice(i, 6) + 0.08 * Math.sin(t * 2 + i), 1.75 * (1 - k) + 0.05, 0.05 + 1.05 * dice(i, 7)) })
      },
      idle: () => { busy = false },
      focus: 0.1, look: [-0.05, 0.5, 0.4], photo: 6.4, walk: [[0, 0, 33]],
    })

    // ---------- the Bøla reindeer ----------
    const rockAt = V(7.9, G(5), 1.1), bola = kit.live(root, rockAt.x, rockAt.y, rockAt.z), slab = kit.group(bola, 0, 0.02, -0.25); slab.rotation.x = -0.42
    kit.cut(slab, '#8f979b', [[-0.95, -0.1], [0.98, -0.1], [1.02, 0.5], [0.72, 1.02], [0.15, 1.2], [-0.55, 1.08], [-0.98, 0.6]], 0.3, 0, 0, -0.16); kit.ball(bola, '#7d8588', 0.5, -0.95, 0.05, -0.55, 0.35); kit.ball(bola, '#858d8f', 0.45, 0.95, 0.05, -0.6, 0.4); kit.ball(bola, '#8bb961', 0.7, 0, 0.5, -0.95, 0.5, 0.4)
    // One steady line for the body, one for the horns, and the man on skis below.
    const carving: P3[][] = [[[-0.5, 0.18, 0], [-0.46, 0.45, 0], [-0.55, 0.62, 0], [-0.4, 0.74, 0], [0, 0.73, 0], [0.24, 0.79, 0], [0.42, 0.93, 0], [0.62, 0.86, 0], [0.66, 0.78, 0], [0.48, 0.74, 0], [0.36, 0.6, 0], [0.24, 0.48, 0], [0.22, 0.17, 0]], [[0.12, 0.17, 0], [0.12, 0.44, 0], [-0.2, 0.45, 0], [-0.34, 0.42, 0], [-0.38, 0.18, 0]], [[0.42, 0.93, 0], [0.26, 1.02, 0], [0.12, 1.04, 0]], [[0.45, 0.95, 0], [0.42, 1.06, 0], [0.32, 1.12, 0]]]
    const skis: P3[][] = [[[-0.88, 0.2, 0], [-0.62, 0.2, 0], [-0.55, 0.24, 0]], [[-0.76, 0.2, 0], [-0.72, 0.32, 0], [-0.77, 0.45, 0], [-0.73, 0.52, 0]], [[-0.77, 0.42, 0], [-0.64, 0.36, 0]], [[-0.64, 0.5, 0], [-0.63, 0.22, 0]]]
    for (const c of [...carving, ...skis]) kit.tube(slab, '#5f4a44', c, 0.013).position.z = 0.0
    const lineGlow = new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false }), glowing = kit.live(slab, 0, 0, 0.012), lamps: T.Mesh[] = [...carving, ...skis].map((c) => { const m = kit.tube(glowing, lineGlow, c, 0.02); m.userData.keep = true; return m }), counts = lamps.map((m) => m.geometry.index!.count)
    const carver = local(kit, bola, '#a5794c', { skirt: '#8a6238', hair: '#4a3020' }), hammer = kit.live(carver.arms[1], 0, -0.17, 0.03); kit.ball(hammer, '#5f676b', 0.05); const alive = reindeer(kit, bola, 2.1, '#8f7a66'), skier = local(kit, bola, '#7a5a3a', { hair: '#3a2a1e', trousers: '#5b4030', hat: '#6b4a32' }); for (const s of [-1, 1]) kit.box(skier, '#b5834f', 0.045, 0.015, 0.7, s * 0.05, -0.005, 0.05); kit.rod(skier, '#b5834f', [0.13, 0, 0.12], [0.13, 0.55, 0.05], 0.013)
    act('bola', bola, {
      seconds: 10.5,
      cues: [...Array.from({ length: 11 }, (_, i): Cue => [0.6 + i * 0.27, () => { sound.note(74 + (i % 3) * 2, { voice: 'wood', dur: 0.05, vol: 0.15 }); sound.hiss({ from: 3500, to: 2500, dur: 0.05, vol: 0.05 }) }]), [3.9, () => sound.tune('57:1 60:1 64:1 69:3', { bpm: 150, voice: 'glass', vol: 0.1 })], [5, () => sound.hiss({ from: 400, to: 900, dur: 0.4, vol: 0.13 })], ...[5.6, 5.9, 6.2, 6.5, 6.8].map((s): Cue => [s, () => sound.note(50, { voice: 'wood', dur: 0.08, vol: 0.18 })]), [6.5, () => sound.hiss({ from: 2400, to: 1600, dur: 1.6, vol: 0.08 })]],
      play(t, dt) {
        const k = part(t, 0.4, 3.6), fade = 1 - ramp(t, 9.2, 10); lineGlow.opacity = t > 0 ? (0.85 + 0.15 * Math.sin(t * 6)) * fade * (1 - 0.45 * ramp(t, 5, 6)) : 0
        lamps.forEach((m, i) => m.geometry.setDrawRange(0, Math.floor((counts[i] / 3) * part(k * lamps.length, i, i + 1)) * 3)); glowing.visible = t > 0 && fade > 0.01
        show(carver, hold(t, 0.1, 0.4, 3.9, 4.3), 0.95); carver.position.set(lerp(-0.62, 0.72, k), 0.02, 0.42); carver.rotation.y = Math.PI + 0.2; carver.arms[1].rotation.x = -2 + 0.5 * Math.sin(t * 23) * (k > 0 && k < 1 ? 1 : 0)
        // Out of the stone.
        const out = ramp(t, 4.7, 5.5), run = part(t, 5.5, 8.4); show(alive, t > 4.7 ? Math.min(1, out * 1.6 + 0.02) * (1 - ramp(t, 8.1, 8.5)) : 0, 1.55); alive.position.set(0.05 + 1.5 * run, lerp(0.35, 0.02, out) + 0.3 * hop(t, 4.8, 5.5) + 0.12 * Math.abs(Math.sin(run * 15)) * (run > 0 && run < 1 ? 1 : 0), lerp(-0.12, 0.55, out) + 0.3 * Math.sin(run * 3)); alive.rotation.y = -0.1 - 0.5 * Math.sin(run * 4)
        const glide = part(t, 6.2, 9.2); show(skier, t > 5.9 ? Math.min(1, part(t, 5.9, 6.3)) * (1 - ramp(t, 9, 9.3)) : 0, 0.95); skier.position.set(lerp(-0.75, 1.4, glide), 0.02, 0.5 + 0.14 * Math.sin(glide * 5)); skier.rotation.set(0.18, Math.PI / 2, 0); skier.arms.forEach((a, i) => (a.rotation.x = -0.5 + 0.7 * Math.sin(t * 6 + i * Math.PI)))
        if (dt && k > 0 && k < 1 && Math.random() < 0.25) sparks.burst(V(rockAt.x + lerp(-0.5, 0.6, k), rockAt.y + 0.5, rockAt.z + 0.15), { n: 2, colors: ['#ffffff', '#d9d2c0'], up: 0.6, speed: 0.4, size: 0.03 })
      },
      focus: 0.125, look: [0, 0.48, 0.1], photo: 5.2,
    })

    // ---------- the golden detour ----------
    const omvei = kit.live(root, 1.95, 0, -0.3), oy = (x: number, z: number) => Math.max(0.02, skin(1.95 + x, -0.3 + z))
    for (let i = 0; i < 7; i++) { const x = -0.42 + (i % 4) * 0.21, z = -0.05 + Math.floor(i / 4) * 0.22 - 0.03; kit.tree(omvei, x, z, 0.36, oy(x, z) - 0.02, '#79ad54'); for (let n = 0; n < 5; n++) kit.ball(omvei, '#d8322c', 0.022, x + 0.1 * Math.cos(n * 2.2 + i), oy(x, z) + 0.2 + 0.05 * (n % 3), z + 0.1 * Math.abs(Math.sin(n * 2.2 + i)) + 0.03) }
    const goldRoad = kit.live(root), goldRib = ribbon(kit, goldRoad, ways.omvei, -0.052, 0.052, 0.012, kit.lit('#ffd35c')); goldRib.userData.keep = true
    const tripper = kit.live(root), auto = kit.car(tripper, '#3f8fd0', 0, 0, 0, 'plain'); auto.scale.setScalar(0.85); const loot = [() => { const g = cheeseWheel(kit, auto, 0.15); return g }, () => { const g = kit.live(auto); kit.box(g, '#b5834f', 0.3, 0.1, 0.2); for (let i = 0; i < 7; i++) kit.ball(g, i % 3 ? '#d8322c' : '#8fbf4a', 0.05, -0.1 + (i % 4) * 0.07, 0.12, i > 3 ? 0.05 : -0.05); return g }, () => { const g = kit.live(auto); kit.disk(g, '#8a5a34', 0.09, 0.2, 0, 0, 0, 0.09, 12).rotation.x = 0; kit.ring(g, '#4a4a50', 0.092, 0.01, 0, 0.05, 0).rotation.x = Math.PI / 2; kit.ring(g, '#4a4a50', 0.092, 0.01, 0, 0.15, 0).rotation.x = Math.PI / 2; return g }, () => { const g = kit.live(auto); for (const s of [-0.05, 0.05]) { kit.lathe(g, '#d9a441', [[0, 0], [0.038, 0], [0.038, 0.13], [0.014, 0.18], [0.014, 0.23], [0, 0.23]], s, 0, 0, 10) } return g }, () => { const g = kit.live(auto); kit.box(g, '#7d8590', 0.12, 0.03, 0.12); kit.tube(g, '#c79a3a', [[0, 0.02, 0], [0.09, 0.12, 0], [-0.07, 0.2, 0.03], [0.03, 0.32, 0]], 0.025); kit.ball(g, '#c79a3a', 0.045, 0.03, 0.35, 0); return g }].map((make) => make()), HEAP = [0.21, 0.29, 0.42, 0.61, 0.83]
    act('golden', omvei, {
      seconds: 10.5,
      cues: [[0.1, () => sound.tune('60:.5 64:.5 67:.5 72:1', { bpm: 230, voice: 'glass', vol: 0.09 })], ...[2.2, 3.5, 4.8, 6.1, 7.4].map((s, i): Cue => [s, () => { sound.tune(['67 72', '69 74', '71 76', '72 77', '76 81'][i], { bpm: 420, voice: 'wood', vol: 0.13 }); sound.note(84 + i * 2, { voice: 'bell', vol: 0.06, delay: 0.15 }) }]), [9, () => sound.tune('60 60:2', { bpm: 330, voice: 'brass', vol: 0.09 })]],
      play(t) {
        const on = t > 0; goldRoad.visible = on && t < 10.3; goldRib.geometry.setDrawRange(0, Math.floor((goldRib.geometry.attributes.position.count / 6) * ramp(t, 0, 1.5)) * 6); goldRoad.position.y = -0.15 * ramp(t, 9.8, 10.3)
        const STOP = [2.2, 3.5, 4.8, 6.1, 7.4]; let k = 0; STOP.forEach((s, i) => (k += (i === 0 ? 0.2 : 0.155) * ramp(t, s - 0.95, s - 0.1))); k += 0.18 * ramp(t, 8, 9.2)
        drive(tripper, ways.omvei, ways.omvei.long * lerp(0.05, 0.95, Math.min(1, k)), 0.015); show(tripper, on ? Math.min(1, part(t, 0.3, 0.6)) * (1 - ramp(t, 9.7, 10.2)) : 0, 0.92)
        loot.forEach((g, i) => { const a = part(t, STOP[i], STOP[i] + 0.4); show(g, a > 0 ? 1 : 0); g.position.set(-0.03, HEAP[i] + 0.8 * (1 - a) ** 2, 0); g.rotation.y = i + (1 - a) * 4 }); auto.rotation.z = 0.12 * STOP.reduce((s, at) => s + boing(t, at + 0.38, 22, 5), 0); auto.scale.y = 0.85 * (1 - 0.12 * STOP.reduce((s, at) => s + hop(t, at + 0.36, at + 0.6), 0)); auto.rotation.x = 0.06 * Math.sin(t * 7) * ramp(t, 6, 7.5)
      },
      focus: 0.115, look: tripper, photo: 7.9,
    })

    // ---------- the Thamshavn railway ----------
    const mine = ways.thams
    const tham = kit.live(root, -10.3, G(9), -0.35); kit.house(tham, '#e6c36a', 0.42, -0.02, { w: 0.34, d: 0.55, h: 0.32, floors: 2, roof: '#6b3b34', turn: 0.2, trim: '#fff8ec' }); kit.disk(tham, '#2b7a99', 0.001, 0.001)
    { const [x, z] = [-13.75, 0.75], y = G(11) - 0.02, g = kit.group(root, x, y, z); for (const s of [-0.14, 0.14]) for (const d of [-0.12, 0.12]) kit.rod(g, '#5b4030', [s * 1.5, 0, d], [s * 0.6, 0.85, d * 0.5], 0.022); kit.ring(g, '#33394a', 0.13, 0.018, 0, 0.92, 0); kit.house(g, '#a8362b', 0.1, -0.48, { w: 0.3, d: 0.42, h: 0.26, roof: '#6f7580', chimney: false }); kit.cone(g, '#a5673a', 0.28, 0.2, -0.42, 0, 0.12, 9) }
    const wires = kit.group(root), LINE = 0.47; for (let i = 0; i <= 12; i++) { const p = mine.at((i / 12) * mine.long), x = p.x - p.dz * 0.15, z = p.z + p.dx * 0.15; kit.rod(wires, '#7a5a42', [x, p.y - 0.12, z], [x, p.y + 0.52, z], 0.012); kit.rod(wires, '#7a5a42', [x, p.y + LINE + 0.01, z], [p.x, p.y + LINE + 0.01, p.z], 0.008) }
    kit.tube(wires, '#4d4a4c', Array.from({ length: 25 }, (_, i): P3 => { const p = mine.at((i / 24) * mine.long); return [p.x, p.y + LINE, p.z] }), 0.006)
    const oldTrain = wagons(kit, root, ['#8a5a2f', '#a5703c', '#f3ecdc'], 0.44, '#e8e0cc'), conductor = kit.live(root), majesty = local(kit, oldTrain[2], '#1f2b45', { hat: '#22242e', tall: true, bart: '#4a3a30' }); majesty.scale.setScalar(0.62); majesty.position.set(-0.1, 0.1, -0.11); for (const s of [-1, 1]) kit.box(oldTrain[2], '#e2b04a', 0.4, 0.02, 0.01, 0, 0.08, s * 0.088)
    // The engine in front on the way up. Down again it pushes: there is no room to turn by the mine.
    const PARKED = 1.25, TOP = mine.long - 0.32, runTrain = (k: number) => { oldTrain.forEach((g, i) => drive(g, mine, lerp(PARKED, TOP, k) - i * 0.46, 0.012)); conductor.position.copy(oldTrain[1].position); majesty.rotation.y = -oldTrain[2].rotation.y }
    act('thamshavn', tham, {
      seconds: 9,
      cues: [[0.2, () => sound.tune('74 70:2', { bpm: 260, voice: 'brass', vol: 0.09 })], ...[1.2, 1.7, 2.2, 2.7, 3.2, 3.7, 6, 6.5, 7, 7.5, 8].map((s): Cue => [s, () => { sound.note(43, { voice: 'wood', dur: 0.06, vol: 0.15 }); sound.note(43, { voice: 'wood', dur: 0.06, vol: 0.12, delay: 0.11 }) }]), ...[2, 3.4, 5].map((s): Cue => [s, () => sound.hiss({ from: 7000, to: 4000, dur: 0.12, vol: 0.09 })]), [4.3, () => sound.tune('67:1 72:1 76:.5 74:.5 72:1 79:2', { bpm: 200, voice: 'brass', vol: 0.08 })]],
      play(t, dt) {
        runTrain(ramp(t, 0.7, 4.4) - ramp(t, 5.6, 8.7)); majesty.arms[1].rotation.z = (2.4 + 0.4 * Math.sin(t * 9)) * hold(t, 1, 1.4, 7.4, 7.8)
        if (dt && ((t > 1 && t < 4.1) || (t > 5.9 && t < 8.3)) && Math.random() < 0.22) sparks.burst(oldTrain[0].position.clone().add(V(0, 0.46, 0)), { n: 5, colors: ['#bfe8ff', '#ffffff', '#ffe08a'], up: 0.4, speed: 0.8, size: 0.03, life: 0.35 })
      },
      idle: () => runTrain(0),
      focus: 0.13, look: conductor, photo: 3.6,
    })

    // ---------- everyday life ----------
    const nordland = [0, 1, 2].map((i) => { const g = kit.live(root), size = { len: 0.45, h: 0.16, w: 0.17 }; return i ? vehicles.railcar(kit, g, 'nordland', size) : vehicles.engine(kit, g, 'nordland', size) }), rail = ways.nord
    vehicles.station(kit, root, 'nordland', 'STEINKJER', [6.11, 0.28, 0.34], -2.25)
    // The coastal ship calls at Trondheim, a long way in, and at Rørvik.
    const seaway = fairway(seaways.coast, { height, size: 2 })
    waters('coast', { lane: seaway, size: 2, far: 1.4 })
    waters('nordland', { lane: onRails([[ways.nord]], [[5.9, 0.1, 'Steinkjer'], [13.6, -1.2, 'Grong']]), size: 1.6, far: 1.4 }); waters('dovre', { lane: onRails([[ways.dovre, [-21.7, 8.7], [-6.9, 1.32]]]), size: 1.6, far: 1.4 }); waters('roros', { lane: onRails([[ways.roros, [-10.5, 15.7], [-9.6, 2.82]], [ways.dovre, [-9.3, 2.5], [-6.9, 1.32]]], [[-10.82, 13.98, 'Røros']]), size: 1.6, far: 1.4 }); waters('jamtland', { lane: onRails([[ways.nord, undefined, [-3.3, 3.65]], [ways.meraker]]), size: 1.6, far: 1.4 })
    const liner = kit.live(root), sisters = ships.relay(kit, liner, (p) => vehicles.coastal(kit, p, 1.28), (p) => ships.liner(kit, p, 'havila', 1.28)) // the two companies share one timetable, and sail on different days
    const sails = round(liner, seaway, { size: 0.85 })
    // The widest open water in the inner fjord, for a rowing boat to go round in.
    let bay: [number, number, number] = [0, 0, 0]; for (let x = -4; x < 3; x += 0.2) for (let z = -2.4; z < 1; z += 0.2) { let r = 0; while (r < 1 && Array.from({ length: 12 }, (_, i) => height(x + (r + 0.1) * Math.cos(i * 0.524), z + (r + 0.1) * Math.sin(i * 0.524))).every((y) => y <= 0)) r += 0.1; if (r > bay[2]) bay = [x, z, r] }
    const smacks = ([[-3.2, -11, 0.6], [8, -12.7, 0.7], [bay[0], bay[1], Math.max(0, bay[2] - 0.22) / 1.5], [-14.6, -13, 0.4]] as [number, number, number][]).map(([x, z, r], i) => ({ g: i % 2 ? kit.boat(root, 0, 0, { len: 0.5, color: ['#2f6f9e', '#c8553d', '#2f8f6b', '#e6c36a'][i] }) : rowboat(kit, root, ['#fbf7ec', '#c8553d'][i / 2], 0.4), x, z, r }))
    const gulls = [0, 1, 2, 3, 4].map((i) => kit.gull(root, 0, 3, 0, 0.75 + i * 0.05)), nests = [fyrAt, farmAt, V(12.8, 0, -14.6)]
    // The combine goes up and down its barley, as it does day and night when the weather holds.
    const crop = V(-2.55, G(10), 0.3), row = new T.CatmullRomCurve3([V(-0.2, 0, -0.11), V(0.2, 0, -0.11), V(0.31, 0, 0), V(0.2, 0, 0.11), V(-0.2, 0, 0.11), V(-0.31, 0, 0)], true); barley(kit, root, crop.x, crop.z, 0.9, 0.6, crop.y - 0.01)
    const combine = kit.live(root); combine.scale.setScalar(0.8); kit.box(combine, '#e2b52e', 0.3, 0.17, 0.2, -0.03, 0.07, 0); kit.box(combine, '#33405a', 0.1, 0.12, 0.17, 0.12, 0.2, 0); kit.box(combine, '#c8372d', 0.09, 0.05, 0.36, 0.25, 0.02, 0); for (const [x, r] of [[0.09, 0.075], [-0.12, 0.05]]) for (const s of [-1, 1]) kit.disk(combine, '#22242e', r, 0.04, x, r, s * 0.11 - 0.02, r, 12).rotation.x = Math.PI / 2
    const plane = kit.live(root); airliner(kit, plane, 'sas', 0.76)
    const clouds = [[-17, 8.8, 1.2], [17, 7.4, 1.1], [6, -8.6, 1]].map(([x, z, s]) => ({ g: kit.cloud(root, x, 4.4 + s, z, s), x }))
    // Two on motorcycles, from Trondheim to Namsos and back again. The one in front is over sixty, the one behind is in the thirties. Nobody counts them.
    {
      const tour = kit.live(root), road = ways.e6, far = road.long, GAP = 0.36, FAST = 0.75; tour.name = 'motorbikes'
      const riders = [motorbike(kit, tour, { paint: '#8f1f26', coat: '#2a2a30', trousers: '#33405a', hair: '#c9cacc', helmet: '#22242e', old: true }), motorbike(kit, tour, { paint: '#e8742c', coat: '#3f5f7a', trousers: '#26282e', hair: '#5a3a28', helmet: '#f4f1ea' })]
      const flat = (w: typeof road, n: number) => Array.from({ length: n + 1 }, (_, i) => { const p = w.at((i / n) * w.long); return V(p.x, 0, p.z) }), ride = flat(road, 600), rails = flat(rail, 900), crossings: { from: number; to: number; at: T.Vector3[] }[] = []
      // A crossing is the whole stretch where the train would touch them, because the road runs beside the rails for a while.
      { const gap = ride.map((p) => Math.min(...rails.map((q) => q.distanceTo(p)))); gap.forEach((d, i) => { if (d > 0.04 || crossings.some((c) => (i / 600) * far < c.to)) return; let a = i, b = i; while (a > 0 && gap[a] < 0.24) a--; while (b < 600 && gap[b] < 0.24) b++; crossings.push({ from: (a / 600) * far, to: (b / 600) * far, at: ride.slice(a, b + 1) }) }) }
      let s = 0.1, way = 1, speed = 0, rest = 0
      every((t, dt) => {
        // They wait at the crossing when the train is near. In both towns they stop for a coffee before they turn round.
        const ahead = crossings.filter((c) => nordland.some((g) => g.visible && c.at.some((p) => Math.hypot(g.position.x - p.x, g.position.z - p.z) < 1.1))).map((c) => (way > 0 ? c.from - s : s - c.to)).filter((d) => d > 0.08), most = Math.min(FAST, ...ahead.map((d) => Math.max(0, d - 0.14) * 1.8))
        if (rest > 0) { rest -= dt; speed = 0; if (rest <= 0) { way = -way; s = way > 0 ? 0 : far } } else { speed = Math.min(most, speed + dt * 0.6); s += way * speed * dt; if (way > 0 ? s > far + GAP : s < -GAP) rest = 6 }
        riders.forEach((m, i) => {
          const at = s - way * i * GAP, u = Math.min(far, Math.max(0, at)), p = road.at(u), n = road.at(u + way * 0.2), dx = p.dx * way, dz = p.dz * way, front = road.at(u + way * 0.09).y, back = road.at(u - way * 0.09).y, side = 0.025 // on the right
          m.g.position.set(p.x - dz * side, (front + back) / 2, p.z + dx * side); m.g.rotation.set(-Math.atan2(front - back, 0.18), Math.atan2(dx, dz), -0.9 * (dz * n.dx - dx * n.dz) * way * (speed / FAST))
          show(m.g, rest > 0 ? 0 : Math.min(1, part(at, 0, 0.25)) * (1 - part(at, far - 0.25, far)), 0.52); m.move(t + i, at * way, speed / FAST)
        })
      })
    }
    // The Nordland train: from Trondheim with a stop in Hell, along the fjord and into the hill in the north, and back again.
    const END = rail.mouth!.d + 2.2, CAR = 0.47, NEAR: [number, number] = [HALT - 6, HALT + 2.4]; let at = 14, dir = 1, wait = 0, called = true, there = 1
    every((t, dt) => {
      const lead = at + dir * 0.7, shut = busy && lead > NEAR[0] && lead < NEAR[1]; there = Math.min(1, Math.max(0, there + (shut ? -dt : dt) * 3))
      if (wait > 0) wait -= dt; else if (!busy || (dir > 0 ? at > NEAR[1] || at < NEAR[0] - 1 : at < NEAR[0] || at > NEAR[1] + 1)) { const stop = HALT + dir * 0.45, next = at + dir * 0.55 * dt; if (!called && (stop - at) * (stop - next) <= 0) { called = true; wait = 4 } at = next; if (dir > 0 ? at > END : at < -1) { dir = -dir; called = false; wait = 3; at = dir > 0 ? 0 : END } }
      nordland.forEach((g, i) => { const d = at - dir * i * CAR; drive(g, rail, d, 0.005, dir < 0); show(g, (g.visible ? 1 : 0) * part(d, 0.05, 0.4) * there) })
      sails(t); sisters()
      smacks.forEach(({ g, x, z, r }, i) => { const a = t * 0.13 + i * 2; g.position.set(x + Math.cos(a) * r * 1.5, 0.012 * Math.sin(t * 2 + i), z + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2 })
      gulls.forEach((g, i) => { const n = nests[i % 3], a = t * 0.4 + i * 1.9, r = 1.1 + i * 0.2; g.position.set(n.x + Math.cos(a) * r, 2 + 0.2 * i + 0.1 * Math.sin(t + i), n.z + Math.sin(a) * r * 0.7); g.rotation.y = -a - Math.PI / 2; g.flap(t * 7 + i) })
      const b = (t * 0.075) % 1, q = row.getTangentAt(b); row.getPointAt(b, combine.position).add(crop); combine.position.y += 0.02; combine.rotation.y = Math.atan2(-q.z, q.x)
      // High along the coast, on its way south.
      const fly = (t % 70) / 38; show(plane, hold(fly, 0, 0.02, 0.98, 1)); plane.position.set(lerp(29, -29, fly), 5.2, lerp(-10.8, -12.2, fly)); plane.rotation.y = Math.PI - 0.024
      clouds.forEach(({ g, x }, i) => (g.position.x = x + 0.7 * Math.sin(t * 0.08 + i * 2)))
    })
  },
})

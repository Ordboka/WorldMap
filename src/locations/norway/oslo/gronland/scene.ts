import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { map as chart } from '@/engine/geo'
import { outskirts } from '@/engine/outskirts'
import * as vehicles from '@/locations/norway/vehicles'
import { home } from '../../home'
import { landmarks } from '../landmarks'
import place from './location'

export default defineScene(place, {
  view: { yaw: -48, pitch: 36, distance: 47, target: [0, 0.3, 0], portrait: { yaw: -48, pitch: 44, distance: 53, target: [0, 0, 0.6] } },
  build({ kit, root, sound, sparks, secret, act, every, beyond }) {
    // Positions from OpenStreetMap. The Akerselva runs between the Plaza and Grønland, and goes underground at Vaterland.
    const R = 15.5, at = chart({ center: [59.9115, 10.7637], perKm: 26, near: 0.35, far: 0.65 }), SLANT = -0.3, water = kit.water('#3d8aa6', '#a8dbe2')
    kit.island(root, { r: 20.5, top: '#cdc4b2' })
    const grass = '#8fbd6a', asphalt = '#a8a095', rim = R - 0.05
    kit.area(root, grass, [[-7.2, -9.6], [-6.6, -6.2], [-7.4, -3.6], [-8.4, -2.9], [-9, -4], [-10.4, -5.2], [-9.6, -7.4], [-8.2, -9.8]], { h: 0.02 }) // Vaterlandsparken
    // It comes from the west, round the bend at Nybrua. One line each way, cut at the rim, so that the pale ring carries on exactly where we stop.
    type P2 = [number, number]
    const flow = (line: P2[]) => new T.CatmullRomCurve3(line.map(([x, z]) => new T.Vector3(x, 0, z))).getSpacedPoints(30).map((p): P2 => [p.x, p.z]), inside = ([x, z]: P2) => Math.hypot(x, z) < R
    const up = flow([[-8.3, -3.2], [-7.9, -5], [-7.5, -6.6], [-6.4, -9], [-4.4, -11.4], [-3.5, -12.8], [-4.1, -13.9], [-6, -14.7], [-7.8, -15.5], [-8.8, -17], [-10.6, -18.2], [-12.4, -18.4]]), down = flow([[-9.5, 6.7], [-9.8, 8.6], [-10.4, 11.4], [-11.4, 13.6], [-13, 15.8], [-14, 18]])
    for (const line of [up, down]) kit.path(root, water, line.filter(inside), 1.15, { y: 0.03 })
    /** A street that runs on into the ring, from one of its ends and in the same direction. */
    const on = (c: T.Curve<T.Vector3>, end: 0 | 1, ...rest: P2[]): P2[] => { const p = c.getPointAt(end), d = c.getTangentAt(end), k = end ? 0.8 : -0.8; return [[p.x, p.z], [p.x + d.x * k, p.z + d.z * k], ...rest] }
    // Down the hole at Vaterland, and out again on the far side of the railway.
    for (const [x, z, way] of [[-8.35, -3.05, Math.PI - 0.3], [-9.5, 6.75, -0.2]]) { const g = kit.group(root, x, 0, z); g.rotation.y = way; kit.box(g, '#b9b2a6', 1.7, 0.42, 0.4, 0, 0, -0.2); kit.box(g, '#26323c', 1, 0.26, 0.04, 0, 0.03, 0.01) }
    // Brugata, over Vaterlands bru, Grønland and Grønlandsleiret: one long street with a bend at the church.
    const street = kit.path(root, asphalt, [[-14.1, -6.2], [-11, -6.7], [-7.9, -5.3], at(59.9133, 10.7591), at(59.91289, 10.76158), at(59.91252, 10.76372), at(59.9122, 10.76525), at(59.9117, 10.7667), [5.4, 1.2], [5.95, 3.3], [6.1, 5.6], [6.1, 7.6]], 0.95, { y: 0.05 }).curve
    const side = (u: number, off: number) => { const p = street.getPointAt(u), d = street.getTangentAt(u); return { x: p.x - d.z * off, z: p.z + d.x * off, way: Math.atan2(d.x, d.z) } }
    for (const off of [-0.58, 0.58]) for (let i = 0; i < 9; i++) { const p = side(0.196 + i * 0.0075, off), g = kit.group(root, p.x, 0, p.z); g.rotation.y = p.way; kit.box(g, '#8f897f', 0.12, 0.28, 0.24, 0, 0.03, 0) } // Vaterlands bru
    const schweigaards = kit.path(root, asphalt, [[-15.4, 0.2], [-11.9, 0.4], [-8.7, 0.1], [-5.2, 1.55], at(59.9105, 10.7624), at(59.9095, 10.7656), [6.1, 7.8], [9.6, 9.4], [12.1, 9.6]], 0.8, { y: 0.045 }).curve // Schweigaards gate
    const toyengata = kit.path(root, asphalt, [[0.2, -2.9], [2.5, -4.9], [4.5, -6.4], [8.1, -9.4], [9.8, -11.9]], 0.65, { y: 0.04 }).curve // Tøyengata
    const akeberg = kit.path(root, asphalt, [[4.6, -0.5], [6.4, -1], [8.8, -0.3], [11, 1], [12.1, 2.9], [13.3, 4.3], [14.5, 5.4]], 0.6, { y: 0.04 }).curve // Åkebergveien
    kit.path(root, '#e3d8c2', [[-7.75, -1.45], [-7, -2.2], [-5.3, -2.1], [-3.2, -1.9], [-2.2, -3.5]], 0.8, { y: 0.03 }) // Smalgangen
    const urtegata = kit.path(root, asphalt, [[2.95, -5.25], [1.75, -6.9], [1.4, -9], [1.2, -12], [1, -15.3]], 0.5, { y: 0.036 }).curve // Urtegata, and Herslebs gate beyond it
    kit.area(root, '#d9cbae', [[-2.5, -0.2], [-0.4, 0], [0.4, 1.6], [-1.4, 2.6]], { h: 0.02 }) // Teaterplassen
    kit.area(root, grass, [[2, -11.2], [5.8, -11.4], [6.4, -13.2], [4, -14.6], [1.7, -14.8]], { h: 0.02, rim }) // Rudolf Nilsens plass
    // The railway out of Oslo S.
    const track = (o: number): P2[] => [[-15 - o * 0.15, 3.3 + o * 0.7], [-12.6, 3.7 + o * 0.7], [-8, 4.8 + o], [-1, 7.9 + o], [4.5, 9.75 + o], [8.4, 10.4 + o], [10.57 - o * 0.2, 10.8 + o * 0.98]], bed = kit.path(root, '#9b958c', track(0.62), 2.1, { y: 0.028 }).curve
    const rails = [0, 0.62, 1.24].map((o) => { const line = track(o); kit.path(root, '#6d6a68', line, 0.3, { y: 0.035 }); return kit.path(root, '#c9ced2', line, 0.05, { y: 0.05 }).curve })
    const train = vehicles.turns(kit, root, every, 2, [vehicles.consist(kit, 'vy', { len: 1.18, h: 0.34, w: 0.32, y: 0.08, to: 'RE20 Malmö C' }, 'gothenburg'), vehicles.consist(kit, 'sj3000', { len: 1.18, h: 0.34, w: 0.32, y: 0.08 }), vehicles.consist(kit, 'dovre', { len: 1.18, h: 0.34, w: 0.32, y: 0.08 })]).map((g, i) => ({ g, i }))
    { const g = kit.group(root, -12.9, 0, 1.9); g.rotation.y = -0.35; kit.box(g, '#d8dfe2', 1.7, 0.55, 1.5); kit.box(g, kit.window, 1.5, 0.3, 1.54, 0, 0.12, 0); kit.box(g, '#8fb3c4', 1.8, 0.09, 1.6, 0, 0.55, 0) }
    // The long bus terminal, Galleri Oslo.
    { const g = kit.group(root, -7, 0, -0.75); g.rotation.y = SLANT; kit.box(g, '#d9d2c6', 3.7, 0.5, 0.72); kit.box(g, kit.window, 3.5, 0.16, 0.75, 0, 0.2, 0); kit.box(g, '#8fb3c4', 3.5, 0.13, 0.3, 0, 0.5, 0); for (const x of [-1.5, -0.5, 0.5, 1.5]) kit.box(g, '#c8372d', 0.06, 0.505, 0.78, x, 0, 0) }

    const eufemia = kit.path(root, asphalt, [[-12.3, 9.3], [-10.3, 10.3], [-7.4, 11.7], [-4, 13.1], [-1, 14.35], [0.8, 14.9]], 0.6, { y: 0.035 }).curve // Dronning Eufemias gate
    { const g = kit.group(root, -10.2, 0, 10.35); g.rotation.y = -0.45; for (const z of [-0.36, 0.36]) kit.box(g, '#8f897f', 1.7, 0.2, 0.09, 0, 0.03, z) }

    // ---------- the city around ----------
    // Up the river is Grünerløkka, over the tracks is Bjørvika. Brugata leads to the centre, and Tøyengata to Tøyen.
    beyond(outskirts(kit, root, {
      from: R, to: 20.5, turn: SLANT, own: (x, z) => (x > 1 && x < 6.4 && z < -13 ? grass : '#cdc4b2'),
      next: { grunerlokka: [312, 28], toyen: [28, 112], bjorvika: [140, 236], sentrum: [236, 312] },
      water: [up, down].map((line) => ({ line: line.slice(line.findIndex((p) => !inside(p)) - 2), width: 1.15, paint: water })),
      roads: [
        { line: on(street, 0, [-17, -6.1], [-21.5, -7.6]), width: 0.95 }, { line: on(schweigaards, 0, [-18, -0.2], [-21.5, -0.8]), width: 0.8 }, { line: on(schweigaards, 1, [15, 9.9], [21, 10.7]), width: 0.8 },
        { line: on(toyengata, 1, [11.6, -14.6], [12.4, -17.6]), width: 0.65 }, { line: on(akeberg, 1, [17.2, 7.4], [18.2, 10.2]), width: 0.6 }, { line: on(urtegata, 1, [0.2, -17.2], [-2.9, -21]), width: 0.5 },
        { line: on(eufemia, 0, [-14.8, 8.1], [-20, 5.6]), width: 0.6 }, { line: on(eufemia, 1, [3.6, 16], [9, 18.6]), width: 0.6 },
        { line: on(bed, 0, [-18, 2.9], [-21.5, 2]), width: 2.1, color: '#b0aca0' }, { line: on(bed, 1, [14.5, 12.15], [21, 13.1]), width: 2.1, color: '#b0aca0' },
      ],
      green: [[-2.6, -18.2, 1.8], [17.6, -2.6, 2.6]],
      keep: [[17.8, -2.4, 1.6], [4.6, -18.4, 1.2], [-8.4, 17, 1.8], [-18, -3.2, 1.5]],
    }))
    rails.forEach((c, i) => { const o = (i - 1) * 0.62; for (const line of [on(c, 0, [-18, 2.9 + o * 0.8], [-20.2, 2.4 + o * 0.8]), on(c, 1, [14.5, 12.15 + o], [15.9 - o * 0.7, 12.35 + o])]) kit.path(root, '#8d9088', line, 0.06, { y: 0.075 }) }) // on top of their bed
    { const { glass, silo, opera, cityHall } = landmarks(kit, root); glass(17.8, -2.4, 0.2); silo(4.6, -18.4, 0.1); opera(-8.4, 17, -0.4); cityHall(-18.2, -3.2, 1.3) }

    const tone = ['#d98d6a', '#e9c2a8', '#e2a63c', '#8fb0a4', '#c98a7a', '#f0d6a2', '#a9b8c4'], awning = ['#c8372d', '#2f6b5a', '#e2a63c', '#2f7fa6', '#7a4fa0']
    // Houses in the side streets: [x, z, height, turn].
    ;([[-3.2, -7.6, 1.3], [-4.7, -7.8, 1.15], [-3.1, -10.4, 1.05], [-1.5, -11.1, 0.95], [-1.5, -7.3, 1.2], [0.1, -6.75, 1.1], [3.1, -7.4, 1.3, -0.75], [4.5, -8.7, 1.2, -0.75], [2.6, -9.5, 1], [5.9, -10.1, 1.05, -0.75], [4.2, -4.3, 1.1, -0.75], [5.7, -5.7, 1.1, -0.75], [1.2, 1.35, 0.9], [4.2, 4.2, 0.9], , [0, 2.42, 0.8], [-5, 4.1, 0.85], [-7.5, 2.3, 0.8], [0.3, 6.1, 0.8], [3.1, 7.5, 0.75]] as [number, number, number, number?][]).forEach(([x, z, h, turn], i) => { const g = kit.block(root, tone[(i * 3) % 7], 1.3, h, 1.1, x, z, { floors: 3, bays: 3, turn: turn ?? SLANT - (x > 2 && z > -1 ? 0.25 : 0) }); kit.box(g, awning[i % 5], 1.15, 0.06, 0.2, 0, 0.34, 0.6); if (i % 2) { kit.rod(g, '#8d8f96', [0.35, h, 0.2], [0.35, h + 0.28, 0.2], 0.014); const dish = kit.ball(g, '#e9e9e4', 0.11, 0.35, h + 0.3, 0.24, 0.11, 0.03); dish.rotation.x = -0.5 } else kit.box(g, '#9c5a48', 0.12, 0.28, 0.12, -0.35, h, -0.2) })
    // One more house, with the curtains open: somebody on the second floor is only going to finish this level. Nobody counts it, and the window is at the back.
    { const { g, room } = home(kit, root, '#d98d6a', 1.6, 3.4, { w: 1.3, h: 1.05, d: 1.1, floors: 3, bays: 3, turn: SLANT + Math.PI, floor: 2, view: 0.72, paper: kit.glow('#7f86d8', '#b9c2dc') }); kit.box(g, awning[4], 1.15, 0.06, 0.2, 0, 0.3, -0.6); kit.box(g, '#9c5a48', 0.12, 0.28, 0.12, 0.35, 1.05, 0.2)
      kit.box(room, '#3f6f78', 0.17, 0.06, 0.18, -0.1, 0, -0.1); kit.box(room, '#3f6f78', 0.05, 0.14, 0.18, -0.19, 0, -0.1) // the sofa
      // The flag of Pakistan on the wall behind his head, across from the television.
      { const flag = kit.group(room, -0.347, 0.15, -0.14), white = '#ffffff', arc = (r: number, x: number, y: number, from: number, to: number) => Array.from({ length: 15 }, (_, i): [number, number] => { const a = from + ((to - from) * i) / 14; return [x + r * Math.cos(a), y + r * Math.sin(a)] })
        flag.rotation.y = Math.PI / 2; kit.box(flag, '#01411c', 0.18, 0.12, 0.006); kit.box(flag, white, 0.045, 0.12, 0.008, -0.0675)
        const sign = kit.group(flag, 0.0225, 0.06, 0.004); sign.rotation.z = Math.PI / 4 // the moon opens towards the upper corner, with the star in it
        kit.cut(sign, white, [...arc(0.036, 0, 0, 0.62, Math.PI * 2 - 0.62), ...arc(0.0303, 0.0098, 0, Math.PI * 2 - 0.76, 0.76)], 0.004)
        kit.cut(sign, white, Array.from({ length: 10 }, (_, i): [number, number] => { const r = i % 2 ? 0.005 : 0.0125, a = (i * Math.PI) / 5; return [0.022 + r * Math.cos(a), r * Math.sin(a)] }), 0.004) }
      const gamer = kit.person(room, -0.1, -0.005, -0.075, { coat: '#e9b23b', trousers: '#3a4660', skin: '#b98058', hair: '#1d1a1e', size: 0.48, turn: Math.PI / 2 }); gamer.legL.rotation.x = gamer.legR.rotation.x = -1.45
      for (const s of [-1, 1]) kit.ball(gamer.head, '#e8e6e0', 0.032, s * 0.088, 0.07, 0); kit.tube(gamer.head, '#e8e6e0', [[-0.09, 0.09, 0], [-0.06, 0.16, 0], [0, 0.182, 0], [0.06, 0.16, 0], [0.09, 0.09, 0]], 0.012) // headphones
      kit.ball(gamer.head, '#1d1a1e', 0.079, 0, 0.03, 0.02, 0.042, 0.071) // a short beard
      const pad = kit.live(gamer.g, 0, 0.235, 0.17); kit.box(pad, '#22242e', 0.11, 0.022, 0.05); kit.ball(pad, '#ff6a4a', 0.009, 0.03, 0.024, 0); kit.ball(pad, '#5fe0c0', 0.009, -0.03, 0.024, 0)
      kit.box(room, '#6b4a3a', 0.09, 0.06, 0.22, 0.29, 0, -0.13); const tv = kit.group(room, 0.3, 0.06, -0.13); kit.halo(room, '#6fb8ff', 0.7, 0.12, 0.15, -0.02, { strength: 0.45 }); kit.box(tv, '#22242e', 0.02, 0.15, 0.24); kit.box(tv, kit.lit('#58b6f0'), 0.006, 0.13, 0.22, -0.012, 0.01, 0); kit.box(tv, kit.lit('#58b85a'), 0.008, 0.03, 0.22, -0.013, 0.01, 0) // a platform game
      const hero = kit.live(tv), coins = [0, 1, 2].map(() => { const c = kit.live(tv); kit.box(c, kit.lit('#ffd24a'), 0.006, 0.016, 0.016, -0.018, 0, 0); return c }); kit.box(hero, kit.lit('#e8402f'), 0.008, 0.028, 0.02, -0.018, 0, 0)
      every((t) => {
        const jump = Math.max(0, Math.sin(t * 2.6)), busy = Math.sin(t * 0.7) > -0.4 ? 1 : 0.2
        hero.position.set(0, 0.04 + 0.045 * jump, -0.05); coins.forEach((c, i) => { const k = (t * 0.45 + i / 3) % 1; c.position.set(0, 0.095, lerp(0.1, -0.1, k)); c.visible = Math.abs(c.position.z + 0.05) > 0.016 })
        gamer.armL.rotation.set(-1.05 + 0.07 * busy * Math.sin(t * 17), 0, 0.32); gamer.armR.rotation.set(-1.05 + 0.07 * busy * Math.sin(t * 13 + 1), 0, -0.32); pad.rotation.z = 0.25 * jump * Math.sin(t * 1.3); gamer.g.rotation.z = -0.05 * jump * busy; gamer.head.rotation.z = 0.1 * Math.sin(t * 1.3) * jump
      })
    }
    // A shop in every house along the street, with its goods out on the pavement.
    ;([[0.315, -1.5, 1.4, 'KEBAB'], [0.655, 1.45, 0.95, 'FRISØR'], [0.76, 1.45, 0.95, 'SARI'], [0.66, -1.5, 1.05, 'GULL']] as const).forEach(([u, off, h, name], i) => {
      const q = side(u, off), g = kit.block(root, tone[(i * 2 + 1) % 7], 1.3, h, 1.1, q.x, q.z, { floors: 3, bays: 3, turn: q.way + (off < 0 ? -1 : 1) * Math.PI / 2 })
      kit.box(g, '#4a3a34', 1.2, 0.3, 0.04, 0, 0.02, 0.56); kit.box(g, kit.glow('#ffd58a', '#8fa3ad'), 1, 0.2, 0.05, 0, 0.05, 0.56); kit.box(g, awning[i % 5], 1.2, 0.04, 0.24, 0, 0.34, 0.66)
      kit.sign(g, name, 0.17, 0, 0.47, 0.585, { bg: awning[i % 5], ink: '#fff6df' })
    })
    for (const [x, z] of [[-6.45, -3.6], [-5, -3.2]]) { const g = kit.block(root, x < -5.5 ? '#e2a63c' : '#d98d6a', 1.2, 0.72, 0.7, x, z, { floors: 2, bays: 3, turn: SLANT }); kit.box(g, x < -5.5 ? '#2f6b5a' : '#c8372d', 1.1, 0.05, 0.2, 0, 0.32, 0.42) }
    // Grønland basar on the corner of Tøyengata: shops behind pointed arches, and a dome on top.
    { const g = kit.group(root, 0.6, 0, -5.05), sand = '#ecd3a0'; g.rotation.y = SLANT; kit.box(g, sand, 1.3, 1.15, 1); kit.box(g, '#c8703c', 1.36, 0.07, 1.06, 0, 1.12, 0); kit.box(g, '#c8703c', 1.34, 0.05, 1.04, 0, 0.62, 0); for (const x of [-0.43, 0, 0.43]) { const door = (w: number, h: number): [number, number][] => [[-w, 0], [w, 0], [w, h * 0.6], [w * 0.7, h * 0.85], [0, h], [-w * 0.7, h * 0.85], [-w, h * 0.6]]; kit.cut(g, '#c8703c', door(0.18, 0.56), 0.05, x, 0, 0.5); kit.cut(g, kit.window, door(0.13, 0.48), 0.07, x, 0, 0.5); kit.cut(g, kit.window, door(0.08, 0.26), 0.05, x, 0.76, 0.5) } for (const z of [-0.25, 0.2]) kit.box(g, kit.window, 0.04, 0.3, 0.16, -0.65, 0.74, z); kit.lathe(g, '#3f9a8c', [[0.22, 0], [0.25, 0.1], [0.18, 0.25], [0, 0.4]], 0, 1.19, 0.15); kit.ball(g, '#e2b04a', 0.035, 0, 1.6, 0.15); kit.sign(g, 'BASAR', 0.16, 0, 1.06, 0.545, { bg: '#7a2f3c', ink: '#ffe2a0' }) }
    // Down to the metro: a blue T in a ring, and steps.
    { const g = kit.group(root, -3.95, 0, -2.95); g.rotation.y = SLANT; kit.box(g, '#8f897f', 0.62, 0.16, 0.06, 0, 0, -0.22); for (const x of [-0.3, 0.3]) kit.box(g, '#8f897f', 0.06, 0.16, 0.46, x, 0, 0); for (let i = 0; i < 4; i++) kit.box(g, ['#c9c2b6', '#a8a095', '#77726c', '#3f3d42'][i], 0.54, 0.035, 0.11, 0, 0, 0.17 - i * 0.11); kit.rod(g, '#33394a', [0.42, 0, -0.2], [0.42, 1, -0.2], 0.02); for (const s of [0, 1]) { const f = kit.group(g, 0.42, 1.08, -0.2); f.rotation.y = s * Math.PI; const d = kit.disk(f, '#ffffff', 0.17, 0.03, 0, 0, 0); d.rotation.x = Math.PI / 2; kit.ring(f, '#1f5fae', 0.16, 0.025, 0, 0, 0.02); kit.box(f, '#1f5fae', 0.17, 0.04, 0.02, 0, 0.05, 0.035); kit.box(f, '#1f5fae', 0.045, 0.15, 0.02, 0, -0.08, 0.035) } }
    // The tax office, and the towers up on Enerhaugen.
    kit.block(root, '#a9b8c4', 1.9, 1, 1, -2.4, 4.6, { floors: 3, bays: 5, turn: SLANT - 0.2 })
    const rise = kit.hill(root, 9.6, -4.9, 3.9, 0.9, { rim, seed: 4 }); [[7.9, -4], [9.3, -5.6], [10.4, -3.5], [11.6, -5]].forEach(([x, z], i) => kit.block(root, ['#e6ddcc', '#d9c8b0'][i % 2], 1.25, 2.25, 0.5, x, z, { y: rise(x, z) - 0.6, floors: 5, bays: 4, turn: SLANT }))
    // Two more mosques: the Islamic Cultural Centre by the torg, and Central Jamaat up in Urtegata.
    { const g = kit.group(root, -1.3, 0, -0.95); g.rotation.y = SLANT; kit.box(g, '#e9dcc0', 1.1, 0.85, 1.15); for (const x of [-0.32, 0, 0.32]) kit.box(g, kit.window, 0.16, 0.42, 0.04, x, 0.22, 0.57); kit.box(g, '#2f8f8a', 1.14, 0.1, 1.19, 0, 0.78, 0); kit.box(g, '#2f8f8a', 0.26, 1.75, 0.26, 0.43, 0, 0.5); kit.box(g, '#e2b04a', 0.28, 0.06, 0.28, 0.43, 1.55, 0.5); kit.ball(g, '#e2b04a', 0.07, 0.43, 1.82, 0.5) }
    { const g = kit.group(root, 0.2, 0, -9); g.rotation.y = 0.6; kit.box(g, '#f1ece0', 1.3, 0.8, 1); kit.box(g, kit.window, 1, 0.25, 1.03, 0, 0.3, 0); kit.ball(g, '#3f8f5a', 0.34, 0, 0.85, 0, 0.34); for (const x of [-0.55, 0.55]) { kit.disk(g, '#f1ece0', 0.08, 1.3, x, 0, 0.42); kit.cone(g, '#3f8f5a', 0.11, 0.25, x, 1.3, 0.42) } }
    // Grønland church: the tower stands at the north end.
    { const g = kit.group(root, 6.75, 0, 1.15), red = '#a85a44'; g.rotation.y = Math.PI + 0.27; kit.box(g, red, 0.85, 0.8, 1.35, 0, 0, -0.1); kit.cut(g, '#5f6f6a', [[-0.5, 0], [0.5, 0], [0, 0.5]], 1.4, 0, 0.8, -0.1); kit.disk(g, red, 0.4, 0.7, 0, 0, -0.8); kit.cone(g, '#5f6f6a', 0.44, 0.35, 0, 0.7, -0.8); kit.box(g, red, 0.44, 1.55, 0.44, 0, 0, 0.72); kit.cone(g, '#5f6f6a', 0.36, 0.95, 0, 1.55, 0.72, 8); for (const x of [-0.44, 0.44]) for (const z of [-0.5, -0.1, 0.3]) kit.box(g, kit.window, 0.03, 0.4, 0.13, x, 0.22, z) }
    // Police headquarters, right next door to the prison.
    { const g = kit.block(root, '#8d99a6', 2.7, 1.15, 0.75, 9.35, 1.75, { floors: 4, bays: 9, turn: SLANT, roof: '#5f6f7c' }); kit.sign(g, 'POLITI', 0.24, 0, 1.34, 0.2, { bg: '#22345c', ink: '#ffffff' }) }

    for (const [u, off] of [[0.06, 0.72], [0.2, -0.72], [0.29, 0.72], [0.42, 0.72], [0.505, -0.72], [0.59, -0.72], [0.72, -0.72], [0.82, 0.72], [0.93, 0.72]]) { const p = side(u, off); kit.lamp(root, p.x, p.z) }
    for (const [x, z] of [[-10.2, 0.75], [-3.4, 3], [2, 6.2], [2.7, -5.8], [6, -7], [-6.2, -1.6]]) kit.lamp(root, x, z)
    // Coloured lights from roof to roof.
    for (const u of [0.28, 0.45, 0.62]) { const a = side(u, -0.8), b = side(u, 0.8), line = Array.from({ length: 7 }, (_, i): [number, number, number] => [lerp(a.x, b.x, i / 6), 1.25 - 0.22 * Math.sin((i / 6) * Math.PI), lerp(a.z, b.z, i / 6)]); for (const p of [a, b]) kit.rod(root, '#4a4a55', [p.x, 0, p.z], [p.x, 1.27, p.z], 0.018); kit.tube(root, '#4a3a34', line, 0.009); line.slice(1, 6).forEach(([x, y, z], i) => kit.ball(root, kit.glow(['#ff6a4a', '#ffd24a', '#5fe0c0', '#ff8fc0', '#8fd05a'][i], ['#e8402f', '#ffc12e', '#3fae9a', '#d9608a', '#6fae4a'][i], 1.6), 0.05, x, y - 0.05, z)) }
    kit.area(root, grass, [[-2.1, -12.2], [-0.2, -12.1], [0.3, -14.4], [-2.2, -14.7]], { h: 0.02, rim })
    kit.area(root, grass, [[2.7, 12.9], [5.4, 12.4], [8, 12.7], [6.4, 13.7], [3.2, 14.3]], { h: 0.02, rim })
    /** Somebody who stands still, as one piece. Faces +z. */
    const skins = ['#f0c09a', '#8a5a3c', '#c98d62', '#5e3b28', '#e8b48c'], coats = ['#d8573c', '#3b7ea1', '#e9b23b', '#8a5a9e', '#5b9a63', '#d9608a', '#f1ece0', '#2f8f8a'], locks = ['#2b2024', '#6d4630', '#e0b04a', '#1f1a1c', '#8d8f96']
    const folk = (p: T.Object3D, i: number, x: number, z: number, turn: number, size = 1.1) => {
      const g = kit.group(p, x, 0.03, z), coat = coats[i % 8]; g.rotation.y = turn; g.scale.setScalar(size)
      if (i % 3 === 1) kit.lathe(g, coat, [[0, 0], [0.14, 0], [0.1, 0.18], [0.075, 0.33], [0, 0.36]], 0, 0.02, 0, 10); else { for (const s of [-1, 1]) kit.box(g, '#3a4660', 0.065, 0.18, 0.08, s * 0.045, 0, 0); kit.lathe(g, coat, [[0, 0], [0.105, 0], [0.1, 0.09], [0.075, 0.19], [0, 0.22]], 0, 0.14, 0, 10) }
      for (const s of [-1, 1]) { kit.rod(g, coat, [s * 0.085, 0.32, 0], [s * 0.12, 0.19, 0.04], 0.028); kit.ball(g, '#241d2b', 0.011, s * 0.032, 0.435, 0.084) }
      kit.ball(g, skins[(i * 3 + 1) % 5], 0.085, 0, 0.43, 0)
      if (i % 5 === 1) { kit.ball(g, coats[(i + 3) % 8], 0.1, 0, 0.44, -0.022, 0.1); kit.lathe(g, coats[(i + 3) % 8], [[0.12, 0], [0.09, 0.08], [0, 0.1]], 0, 0.3, 0, 10) } else kit.ball(g, locks[i % 5], 0.09, 0, 0.455, -0.02, 0.075)
      if (i % 4 === 0) kit.box(g, ['#ffffff', '#ffc12e', '#d9608a'][i % 3], 0.1, 0.12, 0.05, 0.15, 0.03, 0.04)
      return g
    }
    // Market tables: umbrellas, crates and people who are only looking.
    const trestle = (x: number, z: number, turn: number, c: string, wares: string[]) => { const g = kit.group(root, x, 0.02, z); g.rotation.y = turn; kit.box(g, '#b98a5a', 0.82, 0.26, 0.42); wares.forEach((w, i) => { const u = -0.27 + i * 0.27; kit.box(g, '#8a5a3a', 0.24, 0.07, 0.36, u, 0.26, 0); for (let k = 0; k < 6; k++) kit.ball(g, w, 0.055, u - 0.06 + (k % 2) * 0.12, 0.35, -0.11 + Math.floor(k / 2) * 0.11) }); kit.rod(g, '#6b4a3a', [0, 0.2, -0.22], [0, 0.98, -0.22], 0.018); kit.cone(g, c, 0.62, 0.24, 0, 0.88, -0.1, 8); kit.cone(g, '#fff6df', 0.32, 0.13, 0, 1.0, -0.1, 8) }
    ;([[-8.7, -7.5, 1.2, '#e2a63c', ['#ff9a2e', '#e8402f', '#6fae4a']], [-1.55, 0.55, SLANT, '#c8372d', ['#7a3f8f', '#ffd447', '#e8402f']], [-0.55, 0.95, SLANT, '#2f8f8a', ['#6fae4a', '#ff9a2e', '#b7e07a']], [1.9, -5.2, 0.8, '#3f8f5a', ['#ffd447', '#6fae4a', '#a8562e']], [-2.6, -2.05, SLANT, '#7a4fa0', ['#e8402f', '#ffc12e', '#6fae4a']]] as [number, number, number, string, string[]][]).forEach((v) => trestle(...v))
    ;([[-2.75, -1.55, 3], [-2.25, -1.45, -2.8], [-1.35, 1.1, 2.9], [-1.85, 1.15, 2.5], [-0.4, 1.5, -2.9], [2.05, -4.7, -2.3], [-4.55, -2.45, 1.2], [-4.2, -2.35, -1.7], [-6, -2.6, 0.9], [-5.65, -2.35, -2.2], [-7.6, -8.2, 1.8], [-10.3, -5.4, 2.2], [6.3, -0.3, -2], [7.05, 3.8, -1.2], [-9, 0.75, 0.4], [-8.5, 0.72, -0.3], [-7.4, -0.2, 0.2], [-6.6, 0.02, -0.5], [2.3, -6.4, 0.5], [12, 2.6, -2.6], [12.35, 2.85, -2.9], [-8.95, -6.95, -2.6], [-7.4, 11.6, 1], [-7.1, 11.8, -2], [-3.3, 13.6, 1.9], [-0.6, 14.6, -1.2], [0.6, 14.7, 2]] as const).forEach(([x, z, a], i) => folk(root, i, x, z, a))
    // Parked cars, locked bicycles.
    ;([[3.55, -6.05, 2.44, '#3b7ea1'], [6.9, -8.9, 2.44, '#d9d5cb'], [5.05, -7.35, 2.44, '#4a5262'], [0.92, 5.33, -0.55, '#8fb0a4'], [-6.1, 1.74, -0.42, '#e9b23b'], [8.38, 8.2, -0.45, '#a85a44']] as const).forEach(([x, z, a, c]) => { const g = kit.car(root, c, x, 0.05, z); g.rotation.y = a; g.userData.live = false })
    for (const [x, z] of [[-4.6, -1], [-4.35, -0.95], [-4.1, -0.9], [6.7, 2.5], [6.75, 2.75]]) { const g = kit.group(root, x, 0.03, z); g.rotation.y = 1.2; for (const u of [-0.12, 0.12]) kit.ring(g, '#2b2430', 0.085, 0.012, u, 0.085, 0); kit.rod(g, '#c8372d', [-0.12, 0.09, 0], [-0.03, 0.22, 0], 0.012); kit.rod(g, '#c8372d', [-0.03, 0.22, 0], [0.1, 0.22, 0], 0.012); kit.rod(g, '#c8372d', [0.12, 0.09, 0], [0.09, 0.28, 0], 0.012) }
    const crowd = Array.from({ length: 14 }, (_, i) => ({ p: kit.person(root, 0, 0.05, 0, { coat: coats[i % 8], skin: skins[(i * 2) % 5], hair: locks[i % 5], hat: i === 5 ? '#d9608a' : undefined, size: 0.95 + 0.12 * dice(i, 3) }), i }))
    const tuk = kit.car(root, '#e8402f'), van = kit.car(root, '#f4f1ea', 0, 0, 0, 'van'), taxi = kit.car(root, '#2b2f3a', 0, 0, 0, 'swoop'), small = kit.car(root, '#ffc12e'); kit.box(taxi, kit.glow('#ffd58a', '#fff3c4'), 0.06, 0.05, 0.12, -0.02, 0.26, 0)
    // The red city buses go along Schweigaards gate, to and from the terminal: lines 34 and 74, as in the timetable of January 2027.
    const low = kit.path(root, '#a8a095', [[-11.9, 0.4], [-8.7, 0.1], [-5.2, 1.55], at(59.9105, 10.7624), at(59.9095, 10.7656), [6.1, 7.8], [9.6, 9.4]], 0.3, { y: 0.046 }).curve
    const buses = ['34 Ekeberg hageby', '74 Jernbanetorget'].map((to) => vehicles.bus(kit, kit.live(root), 'oslo', { len: 1, h: 0.36, w: 0.28, to }))
    // Football on Rudolf Nilsens plass.
    kit.area(root, '#7fb05a', [[2.6, -12], [5, -12.1], [5.1, -13.5], [2.6, -13.5]], { h: 0.03, soft: false }); for (const x of [2.65, 5]) for (const a of [[[x, 0.03, -13], [x, 0.4, -13]], [[x, 0.4, -13], [x, 0.4, -12.5]], [[x, 0.4, -12.5], [x, 0.03, -12.5]]] as [number, number, number][][]) kit.rod(root, '#ffffff', a[0] as [number, number, number], a[1] as [number, number, number], 0.018)
    const team = [0, 1, 2, 3].map((i) => kit.person(root, 0, 0.03, 0, { coat: i % 2 ? '#e8402f' : '#3b7ea1', skin: skins[i], hair: locks[i], size: 0.85 })), football = kit.live(root); kit.ball(football, '#ffffff', 0.06)
    const goalie = (i: number, t: number): [number, number] => [3.8 + [-0.85, 0.75, -0.2, 0.3][i] + 0.18 * Math.sin(t * 1.3 + i * 2), -12.75 + [0.3, -0.3, -0.42, 0.45][i] + 0.15 * Math.cos(t * 1.7 + i)]
    every((t) => {
      crowd.forEach(({ p, i }) => { const way = i % 2 ? 1 : -1, k = (((t * 0.013 * way + (i >> 1) / 7 + 0.06 * dice(i)) % 1) + 1) % 1, q = side(0.27 + 0.6 * k, way * 0.52); p.g.position.set(q.x, 0.05, q.z); p.g.rotation.y = q.way + (way > 0 ? 0 : Math.PI); p.g.scale.setScalar((0.95 + 0.12 * dice(i, 3)) * Math.max(0.01, Math.min(1, k * 25, (1 - k) * 25))); p.walk(t * 6 + i, 0.6) })
      ;[tuk, van, taxi, small].forEach((c, i) => { const back = i % 2, k = (t * 0.036 + [0, 0.45, 0.52, 0.93][i]) % 1, q = side(0.04 + 0.92 * (back ? 1 - k : k), back ? -0.2 : 0.2); c.position.set(q.x, 0.05, q.z); c.rotation.y = q.way - Math.PI / 2 + (back ? Math.PI : 0); c.scale.setScalar(Math.max(0.01, Math.min(1, k * 30, (1 - k) * 30))) })
      buses.forEach((g, i) => { const k = (t * 0.028 + i * 0.5) % 1, u = 0.03 + 0.94 * (i ? 1 - k : k), p = low.getPointAt(u), d = low.getTangentAt(u), o = i ? -0.2 : 0.2; g.position.set(p.x - d.z * o, 0.05, p.z + d.x * o); g.rotation.y = -Math.atan2(d.z, d.x) + (i ? Math.PI : 0); g.scale.setScalar(Math.max(0.01, Math.min(1, k * 25, (1 - k) * 25))) })
      team.forEach((p, i) => { const [x, z] = goalie(i, t), [bx, bz] = [football.position.x, football.position.z]; p.g.position.set(x, 0.04, z); p.g.rotation.y = Math.atan2(bx - x, bz - z); p.walk(t * 9 + i, 0.5) })
      const pass = t * 0.8, n = Math.floor(pass), k = pass - n, [ax, az] = goalie(n % 4, t), [bx, bz] = goalie((n + 1) % 4, t); football.position.set(lerp(ax, bx, k), 0.1 + 0.22 * hop(k, 0, 1), lerp(az, bz, k))
      train.forEach(({ g, i }) => { const k = (t * 0.05 + 0.4) % 1.5, u = 0.03 + 0.94 * k - 0.065 * i, on = u > 0.02 && u < 0.97; g.visible = on; if (on) { g.scale.setScalar(Math.max(0.01, Math.min(1, (u - 0.02) * 30, (0.97 - u) * 30))); const p = rails[1].getPointAt(u), d = rails[1].getTangentAt(u); g.position.set(p.x, 0.05, p.z); g.rotation.y = -Math.atan2(d.z, d.x) } })
    })
    const free = (x: number, z: number) => Math.hypot(x, z) > R - 0.5

    // ---------- the greengrocer ----------
    const shop = kit.live(root, -1.55, 0, -5), stand = kit.live(shop)
    kit.box(stand, '#e9dcc0', 2.1, 1, 0.9, 0, 0, 0.55); kit.box(stand, '#6b4a3a', 2.2, 0.08, 1, 0, 1, 0.55); kit.sign(stand, 'FRUKT & GRØNT', 0.19, 0, 0.88, 0.09, { bg: '#2f6b4a', ink: '#fff3c8' }).rotation.y = Math.PI
    shop.rotation.y = Math.PI + SLANT
    for (let i = 0; i < 6; i++) { const a = kit.box(stand, i % 2 ? '#ffffff' : '#3f8f5a', 0.34, 0.04, 0.55, -0.85 + i * 0.34, 0.68, -0.1); a.rotation.x = -0.3 }
    const crates = [['#ff9a2e', -0.8], ['#6fae4a', -0.4], ['#e8402f', 0], ['#ffd447', 0.4], ['#7a3f8f', 0.8]] as const
    crates.forEach(([c, x]) => { kit.box(stand, '#b98a5a', 0.36, 0.26, 0.3, x, 0.04, -0.28); for (let i = 0; i < 6; i++) kit.ball(stand, c, 0.06, x - 0.1 + (i % 3) * 0.1, 0.33, -0.35 + Math.floor(i / 3) * 0.12) })
    const pile = [[0, 0, 0], [0.24, 0, 0], [0.48, 0, 0], [0.12, 0.2, 0], [0.36, 0.2, 0], [0.24, 0.4, 0]].map(([x, y, z]) => { const m = kit.live(shop, 1.2 + x, 0.13 + y, -0.45 + z); kit.ball(m, '#3f8a45', 0.125); for (let k = 0; k < 4; k++) { const r = kit.ring(m, '#1f5a32', 0.122, 0.009); r.rotation.y = (k * Math.PI) / 4 } return { m, x: 1.2 + x, y: 0.13 + y, z: -0.45 + z } })
    const keeper = kit.person(shop, 0.95, 0, -0.64, { coat: '#3f8f5a', skin: '#c98d62', hair: '#2b2024', turn: Math.PI, size: 1.1 })
    secret('fruit', shop, {
      seconds: 6.5,
      cues: [[0.2, () => sound.glide(300, 620, { dur: 0.35, type: 'triangle' })], ...[0.9, 1.05, 1.2, 1.4, 1.6, 1.8].map((s, i): [number, () => void] => [s, () => sound.note(43 + i * 2, { voice: 'wood', dur: 0.15, vol: 0.22 })]), [2.6, () => { sound.hiss({ from: 700, to: 250, dur: 0.4, vol: 0.2 }); sparks.burst(shop.localToWorld(new T.Vector3(0.35, 0.15, -1.6)), { n: 44, colors: ['#ff5a5f', '#ff8080', '#2b2024', '#8fce7a'], up: 2 }) }], [4.8, () => sound.tune('60 64 67 72', { bpm: 400, voice: 'wood' })]],
      play(t) {
        pile.forEach(({ m, x, y, z }, i) => {
          const s = 0.7 + (5 - i) * 0.13, k = part(t, s, s + 1.7), home = ramp(t, 4.5 + i * 0.08, 5.3 + i * 0.08), far = 0.9 + 0.17 * i, dx = -1.5 + i * 0.42
          m.position.set(lerp(x + dx * k, x, home), lerp(lerp(y, 0.13, Math.min(1, k * 2.6)) + 0.18 * hop(k, 0.35, 0.65), y, home) + 0.7 * hop(home, 0, 1), lerp(z - far * k, z, home))
          m.rotation.x = -far * 8 * k * (1 - home); m.rotation.z = 0.12 * boing(t, 0.2, 14, 3)
          m.visible = !(i === 1 && t > 2.6 && t < 4.6)
        })
        const oh = hold(t, 0.8, 1, 4.2, 4.6); keeper.armL.rotation.z = -2.5 * oh; keeper.armR.rotation.z = 2.5 * oh; keeper.g.rotation.y = Math.PI + 0.4 * oh * Math.sin(t * 9)
      },
      focus: 0.26, look: [0.5, 0.2, -1], photo: 2.65,
    })

    // ---------- the mosque ----------
    const mosque = kit.live(root, 13.1, 0, 0.8), white = '#f1f3ec', blue = '#2f7fa6', aqua = '#58b3b8', gold = '#e2b04a'
    kit.box(mosque, white, 2.4, 1.35, 1.7); kit.box(mosque, blue, 2.46, 0.12, 1.76, 0, 1.2, 0); kit.box(mosque, aqua, 2.44, 0.06, 1.74, 0, 1.08, 0)
    const dome = kit.live(mosque, 0, 1.35, 0); kit.disk(dome, white, 0.62, 0.2); kit.lathe(dome, blue, [[0.58, 0.2], [0.66, 0.42], [0.55, 0.72], [0.28, 1], [0, 1.18]]); kit.rod(dome, gold, [0, 1.15, 0], [0, 1.42, 0], 0.02); kit.ball(dome, gold, 0.045, 0, 1.3, 0)
    for (const s of [-1, 1]) { const x = s * 1.32; kit.disk(mosque, white, 0.2, 2.5, x, 0, 0.75, 0.17, 8); kit.disk(mosque, blue, 0.25, 0.1, x, 1.95, 0.75, 0.27, 8); kit.disk(mosque, aqua, 0.18, 0.45, x, 2.05, 0.75, 0.18, 8); kit.cone(mosque, blue, 0.24, 0.55, x, 2.5, 0.75, 8); kit.ball(mosque, gold, 0.04, x, 3.07, 0.75) }
    mosque.rotation.y = -0.7 // towards Åkebergveien
    const arch = (w: number, h: number): [number, number][] => [[-w, 0], [w, 0], [w, h * 0.6], [w * 0.65, h * 0.85], [0, h], [-w * 0.65, h * 0.85], [-w, h * 0.6]]
    kit.cut(mosque, blue, arch(0.4, 1.05), 0.08, 0, 0, 0.87); kit.cut(mosque, kit.window, arch(0.27, 0.82), 0.1, 0, 0, 0.88); for (const x of [-0.85, 0.85]) { kit.cut(mosque, aqua, arch(0.2, 0.68), 0.06, x, 0.25, 0.86); kit.cut(mosque, kit.window, arch(0.13, 0.54), 0.08, x, 0.29, 0.87) }
    const tiles = Array.from({ length: 34 }, (_, i) => { const side = i % 2 ? 1 : -1, x = side * (0.5 + 0.09 * (i % 7)), y = 0.12 + 0.13 * Math.floor(i / 5), g = kit.live(mosque, x, Math.min(1, y), 0.862); const q = kit.box(g, [blue, aqua, gold, '#3f5fa8'][i % 4], 0.075, 0.075, 0.012, 0, -0.037, 0); q.rotation.z = Math.PI / 4; return g })
    const pigeons = Array.from({ length: 7 }, (_, i) => kit.gull(mosque, 0, 0, 0, 0.72, i % 3 ? '#9aa6b5' : '#ffffff'))
    const roost = (i: number): [number, number, number] => [-1 + i * 0.33, 1.38, 0.72]
    act('mosque', mosque, {
      seconds: 7,
      cues: [[0.2, () => sound.hiss({ from: 900, to: 1600, dur: 0.6, vol: 0.12 })], [0.6, () => sound.tune('62:2 63 66:2 67 69:3 67 66 63 62:4', { bpm: 230, voice: 'glass', vol: 0.09 })], ...[0.8, 1.6, 2.4, 3.2].map((s, i): [number, () => void] => [s, () => sparks.burst(mosque.localToWorld(new T.Vector3(-0.9 + i * 0.6, 1, 1)), { n: 10, colors: ['#58b3b8', '#2f7fa6', '#e2b04a', '#ffffff'], up: 1, speed: 0.5, gravity: 0.6, life: 1.4 })])],
      play(t) {
        const k = hold(t, 0.3, 1, 5.2, 6.6)
        tiles.forEach((g, i) => { const w = part(t, 0.5 + i * 0.07, 1.4 + i * 0.07); g.rotation.y = TAU * w; g.scale.setScalar(1 + 0.7 * hop(w, 0, 1)) })
        pigeons.forEach((g, i) => { const a = t * 1.5 + (i / 7) * TAU, [x, y, z] = roost(i); g.position.set(lerp(x, Math.cos(a) * 1.7, k), lerp(y, 2.9 + 0.25 * Math.sin(a * 2 + i), k), lerp(z, Math.sin(a) * 1.4, k)); g.rotation.y = lerp(-Math.PI / 2, -a - Math.PI / 2, k); g.flap(k > 0.02 ? t * 20 + i : Math.PI) })
      },
      focus: 0.33, look: [0, 1.2, 0], photo: 2.6,
    })

    // ---------- the prison, and Egon ----------
    // Egon Olsens allé climbs from Grønlandsleiret to the gate, which looks west-north-west.
    const FRONT = at.turn([59.9099, 10.77], [59.9104, 10.7678]), jailX = 9.75, jailZ = 4.95
    kit.area(root, grass, [[6.6, 2.7], [9, 3.1], [11.6, 3.4], [11.9, 5.2], [10.4, 7.6], [7.2, 7.5], [6.6, 5.6]], { h: 0.02 }); kit.path(root, '#e4d6b6', [[6.3, 3.5], [7.6, 4.06], [9, 4.65]], 0.7, { y: 0.04 })
    kit.area(root, grass, [[9.2, 7.4], [10.6, 6.2], [13, 6], [13.8, 6.8], [12.4, 8.8], [10.2, 8.9]], { h: 0.02, rim }) // Klosterenga
    for (let i = 0; i < 4; i++) for (const s of i < 1 ? [-1, 1] : [-1]) kit.tree(root, 6.75 + i * 0.52 - s * 0.24, 3.68 + i * 0.22 + s * 0.58, 0.85, 0.02)
    const jail = kit.group(root, jailX, 0, jailZ), brick = '#b5694c'; jail.rotation.y = FRONT
    kit.box(jail, brick, 1.1, 1.5, 1.4); kit.cut(jail, '#6b5a58', [[-0.62, 0], [0.62, 0], [0, 0.55]], 1.5, 0, 1.5, 0); for (const s of [-1, 1]) { const w = kit.block(jail, brick, 1.9, 1.05, 0.9, s * 1.45, -0.2, { floors: 3, roof: '#6b5a58', lit: 0.4 }); w.rotation.y = s * 0.3; kit.disk(jail, brick, 0.2, 1.85, s * 0.6, 0, 0.72, 0.2, 8); kit.cone(jail, '#6b5a58', 0.27, 0.4, s * 0.6, 1.85, 0.72, 8) }
    kit.box(jail, '#d9c2a4', 0.6, 0.85, 0.06, 0, 0, 0.7); kit.disk(jail, '#fff6df', 0.17, 0.04, 0, 1.3, 0.7).rotation.x = Math.PI / 2
    const gate = kit.live(root, jailX + 0.76 * Math.sin(FRONT), 0, jailZ + 0.76 * Math.cos(FRONT)), doors = [-1, 1].map((s) => { const d = kit.live(gate, s * 0.24, 0, 0); kit.box(d, '#4a3a34', 0.24, 0.72, 0.05, -s * 0.12, 0, 0); return d })
    gate.rotation.y = FRONT
    const ASIDE = 0.95 // he turns to whoever is watching
    const egon = kit.person(gate, 0, 0.05, -0.3, { coat: '#3b4257', trousers: '#3b4257', hair: '#4a3a30', size: 1.15 }); kit.disk(egon.head, '#1f1c26', 0.125, 0.02, 0, 0.12, 0); kit.ball(egon.head, '#1f1c26', 0.09, 0, 0.14, 0, 0.085); kit.rod(egon.head, '#6d4a2e', [0.01, 0.03, 0.08], [0.05, 0.025, 0.17], 0.013); kit.box(egon.armL, '#5a3a26', 0.045, 0.13, 0.2, -0.03, -0.29, 0)
    const plan = kit.live(gate, 0, 1.15, 1.35); plan.rotation.y = ASIDE; kit.box(plan, '#2f62a8', 1.5, 0.95, 0.03); kit.box(plan, '#dcebfa', 1.36, 0.012, 0.035, 0, 0.8, 0); for (const [a, b] of [[[-0.55, 0.2], [-0.55, 0.62]], [[-0.55, 0.62], [-0.1, 0.62]], [[-0.1, 0.62], [-0.1, 0.35]], [[-0.1, 0.35], [0.35, 0.35]], [[0.35, 0.35], [0.35, 0.6]]] as [number, number][][]) kit.rod(plan, '#dcebfa', [a[0], a[1], 0.03], [b[0], b[1], 0.03], 0.012); kit.box(plan, '#ffd24a', 0.2, 0.2, 0.05, 0.45, 0.56, 0.01); kit.ring(plan, '#ffd24a', 0.05, 0.015, 0.45, 0.66, 0.05); for (const s of [-1, 1]) { kit.rod(plan, '#ff6f5f', [-0.62, 0.1 + 0.05 * s, 0.03], [-0.5, 0.1 - 0.05 * s, 0.03], 0.013) }
    secret('egon', gate, {
      seconds: 8.5,
      cues: [[0.2, () => sound.glide(130, 90, { dur: 0.8, type: 'sawtooth', vol: 0.06 })], [0.9, () => sound.tune('50 r:.5 50:.5 53 50 55 50 56 55 53 r 50 r:.5 50:.5 53 50 48 50:2', { bpm: 260, voice: 'brass', vol: 0.08 })], [3.3, () => { sound.glide(300, 900, { dur: 0.3, type: 'triangle' }); sparks.burst(gate.localToWorld(new T.Vector3(0, 1.6, 1.3)), { n: 24, colors: ['#ffd24a', '#dcebfa'] }) }], ...[6.1, 6.5, 6.9].map((s): [number, () => void] => [s, () => { sound.glide(620, 820, { dur: 0.2, type: 'square', vol: 0.03 }); sound.glide(820, 620, { dur: 0.2, type: 'square', vol: 0.03, delay: 0.2 }) }]), [7.7, () => sound.note(38, { voice: 'wood', vol: 0.35 })]],
      play(t) {
        const open = hold(t, 0.2, 0.9, 7.2, 7.7), out = ramp(t, 0.9, 2.8), back = ramp(t, 6, 7.1), pos = out - back
        doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * 1.7 * open))
        egon.g.visible = open > 0.05
        egon.g.position.set(0, 0.05 + (back > 0 && back < 1 ? 0.06 * Math.abs(Math.sin(t * 17)) : 0), lerp(-0.3, 1.45, pos))
        egon.g.rotation.y = t > 6 ? Math.PI : ASIDE * ramp(t, 2.7, 3.1)
        egon.walk(t * (t > 6 ? 19 : 8), (out > 0 && out < 1) || (back > 0 && back < 1) ? 0.7 : 0)
        const idea = hold(t, 3.1, 3.4, 5.6, 6); egon.armR.rotation.z = 2.6 * idea; if (idea > 0.1) egon.armR.rotation.x = 0; egon.head.rotation.z = 0.15 * idea * Math.sin(t * 5)
        plan.visible = idea > 0.01; plan.scale.setScalar(Math.max(0.01, pop(part(t, 3.3, 3.7)) * (1 - ramp(t, 5.6, 6))))
      },
      idle(t) { doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * 0.12 * Math.max(0, Math.sin(t * 1.1)))) },
      focus: 0.25, look: [0, 1.05, 0.9], photo: 4.4,
    })

    // ---------- Lompa ----------
    const pub = kit.live(root, 0.68, 0, -1.2), TO_STREET = Math.PI - 0.42
    pub.rotation.y = TO_STREET // the door is on Grønlandsleiret, to the north-east
    for (const s of [0, Math.PI]) { const g = kit.group(pub, 0, 1.62, 0); g.rotation.y = s; kit.sign(g, 'OLYMPEN', 0.27, 0, 0.12, 0.6, { bg: '#5a2f24', ink: '#ffd98a' }) }
    kit.block(pub, '#d9b98a', 1.7, 1.5, 1.2, 0, 0, { floors: 3, roof: '#5f4a48' }); kit.cut(pub, '#d9b98a', [[-0.45, 0], [0.45, 0], [0.25, 0.35], [-0.25, 0.35]], 1, 0, 1.5, 0.085); kit.box(pub, '#5a2f24', 1.72, 0.42, 0.06, 0, 0, 0.62); for (const x of [-0.55, 0.55]) kit.box(pub, kit.window, 0.42, 0.28, 0.08, x, 0.07, 0.63); kit.box(pub, '#8a5a3a', 0.24, 0.4, 0.08, 0, 0, 0.63); kit.sign(pub, 'OLYMPEN', 0.18, 0, 0.52, 0.65, { bg: '#5a2f24', ink: '#ffd98a' })
    const wrap = kit.live(pub, 0, 2, 0.35), sausage = kit.live(wrap)
    kit.lathe(sausage, '#c2553a', [[0, -0.55], [0.1, -0.52], [0.13, -0.4], [0.135, 0], [0.13, 0.4], [0.1, 0.52], [0, 0.55]]); for (const s of [-1, 1]) { kit.ball(sausage, '#ffffff', 0.035, s * 0.05, 0.32, 0.115); kit.ball(sausage, '#241d2b', 0.018, s * 0.05, 0.32, 0.146) } kit.tube(sausage, '#5a1f1f', [[-0.05, 0.23, 0.128], [0, 0.205, 0.137], [0.05, 0.23, 0.128]], 0.011)
    const lompe = kit.live(wrap, 0, -0.2, 0); const cloth = kit.mesh(lompe, new T.CylinderGeometry(0.17, 0.2, 0.62, 24, 1, true, 0.65, TAU - 1.3), new T.MeshStandardMaterial({ color: '#f3e3c0', side: T.DoubleSide, roughness: 0.95 })); cloth.position.y = 0; for (let i = 0; i < 9; i++) kit.ball(lompe, '#c99a5e', 0.028, Math.cos(i * 1.9 + 2) * 0.185, -0.22 + 0.055 * i, -Math.abs(Math.sin(i * 1.9)) * 0.185, 0.028, 0.012)
    kit.tube(sausage, '#ffd21f', Array.from({ length: 9 }, (_, i): [number, number, number] => [i % 2 ? 0.05 : -0.05, 0.12 - i * 0.05, 0.14]), 0.017)
    const limbs = [-1, 1].map((s) => { const a = kit.live(sausage, s * 0.12, 0.12, 0); kit.rod(a, '#c2553a', [0, 0, 0], [s * 0.2, 0.05, 0], 0.025); kit.ball(a, '#ffffff', 0.045, s * 0.22, 0.055, 0); return a })
    act('lompa', pub, {
      seconds: 7,
      cues: [[0.2, () => sound.glide(180, 700, { dur: 0.4, type: 'triangle', vol: 0.1 })], [0.9, () => sound.tune('60 64 67 64 60 64 67:2 62 65 69 65 62 65 69:2 64 67 72 67 72:2', { bpm: 330, voice: 'brass', vol: 0.08 })], ...Array.from({ length: 11 }, (_, i): [number, () => void] => [0.9 + i * 0.44, () => sound.note(i % 2 ? 48 : 41, { voice: 'wood', dur: 0.1, vol: 0.2 })])],
      play(t) {
        const k = pop(part(t, 0.2, 0.7)) * (1 - ramp(t, 6, 6.6)), beat = (t - 0.9) * (Math.PI / 0.44)
        wrap.visible = t > 0.2 && k > 0.02; wrap.scale.setScalar(Math.max(0.01, k * 1.15)); wrap.position.y = 2.35 + 0.18 * Math.abs(Math.sin(beat)) * hold(t, 0.8, 1, 5.6, 6)
        sausage.rotation.z = 0.16 * Math.sin(beat); lompe.rotation.z = -0.1 * Math.sin(beat); wrap.rotation.y = -0.8 - TO_STREET + 0.5 * Math.sin(t * 2) + TAU * ramp(t, 3.4, 4.2)
        limbs.forEach((a, i) => (a.rotation.z = (i ? 1 : -1) * (0.7 + 0.6 * Math.sin(beat + i))))
      },
      focus: 0.28, look: [0, 1.6, 0], photo: 2.4,
    })

    // ---------- the tall glass hotel, and who is behind it ----------
    const plaza = kit.group(root, -10.4, 0, -2.4); plaza.rotation.y = -0.42; kit.box(plaza, '#8fb3c4', 1.25, 4.6, 0.75); kit.cut(plaza, '#7fa6ba', [[-0.62, 0], [0.62, 0], [0.62, 1.15], [-0.62, 0.2]], 0.75, 0, 4.6, 0); for (let i = 0; i < 14; i++) for (let k = 0; k < 6; k++) kit.box(plaza, (i * 5 + k * 3) % 4 ? kit.window : kit.windowOff, 0.15, 0.2, 0.79, -0.5 + k * 0.2, 0.25 + i * 0.31, 0); kit.box(plaza, '#d8dfe2', 2.1, 0.5, 1.3, 0.2, 0, 0.1)
    const lost = kit.live(root, -9.35, 0, -4.75), fur = '#fbf7ea'; lost.rotation.y = -0.2
    const beast = kit.live(lost); kit.ball(beast, fur, 0.24, 0, 0.38, 0, 0.32, 0.21); for (const s of [-1, 1]) { kit.ball(beast, fur, 0.1, s * 0.12, 0.08, 0.04, 0.1, 0.14); kit.ball(beast, fur, 0.045, s * 0.1, 0.96, -0.01) } const head = kit.live(beast, 0, 0.82, 0.03); kit.ball(head, fur, 0.155); kit.ball(head, fur, 0.085, 0, -0.045, 0.14, 0.065); kit.ball(head, '#1f1a22', 0.028, 0, -0.015, 0.215); for (const s of [-1, 1]) kit.ball(head, '#1f1a22', 0.016, s * 0.055, 0.04, 0.14)
    kit.box(beast, '#e8402f', 0.05, 0.42, 0.02, 0.12, 0.25, 0.19).rotation.z = 0.35; kit.box(lost, '#a8562e', 0.4, 0.3, 0.16, 0.48, 0, 0); kit.box(lost, '#6d3a20', 0.42, 0.04, 0.18, 0.48, 0.13, 0); kit.ring(lost, '#6d3a20', 0.06, 0.015, 0.48, 0.32, 0)
    const map = kit.live(beast, 0, 0.45, 0.34); kit.box(map, '#f6efdc', 0.52, 0.38, 0.015); kit.ball(map, '#6fae8a', 0.1, 0, 0.2, 0.012, 0.14, 0.01); kit.ball(map, '#ffffff', 0.065, 0, 0.21, 0.02, 0.1, 0.01); kit.box(map, '#c9bd9e', 0.012, 0.38, 0.02, -0.17, 0, 0); kit.box(map, '#c9bd9e', 0.012, 0.38, 0.02, 0.17, 0, 0)
    const arms = [-1, 1].map((s) => { const a = kit.live(beast, s * 0.21, 0.55, 0.05); kit.rod(a, fur, [0, 0, 0], [s * 0.05, 0.02, 0.24], 0.065); return a })
    const post = kit.live(lost, -0.75, 0, 0.35); kit.rod(post, '#5a4a44', [0, 0, 0], [0, 1.25, 0], 0.03); const arrows = [['GRØNLAND T', 0.95, 0.15], ['GRØNLAND 2500 km', 0.68, -0.25]].map(([text, y, turn]) => { const a = kit.live(post, 0, y as number, 0.04); kit.sign(a, text as string, 0.19, 0, 0.1, 0, { bg: '#2f6b4a', ink: '#ffffff', font: '700 78px system-ui, sans-serif' }); a.rotation.y = turn as number; return a })
    secret('lost', lost, {
      seconds: 7.5,
      cues: [[0.2, () => sound.glide(170, 120, { dur: 0.5, type: 'sawtooth', vol: 0.08 })], [1.1, () => sound.tune('60 57', { bpm: 220, voice: 'wood' })], [2.2, () => { sound.glide(300, 600, { dur: 0.25, type: 'triangle' }) }], [3.6, () => sound.glide(150, 300, { dur: 0.5, type: 'sawtooth', vol: 0.08 })], [4.4, () => { sound.tune('60 64 67 72:2', { bpm: 330, voice: 'brass', vol: 0.08 }); sparks.burst(lost.localToWorld(new T.Vector3(0, 1.1, 0.2)), { n: 40, colors: ['#ffffff', '#6fae8a', '#cfeaff'], up: 2 }) }]],
      play(t) {
        const sign = pop(part(t, 2, 2.5)) * (1 - ramp(t, 6.7, 7.2)), joy = hold(t, 4.3, 4.6, 6.2, 6.8)
        map.rotation.z = Math.PI * (1 - hold(t, 0.8, 1.6, 6.6, 7.4)); map.position.y = lerp(0.64, 0.45, hold(t, 0.8, 1.6, 6.6, 7.4))
        head.rotation.z = 0.35 * hold(t, 0.1, 0.5, 1.7, 2) - 0.3 * hold(t, 1.8, 2.2, 2.6, 3); head.rotation.y = -0.8 * hold(t, 2.4, 2.8, 3.8, 4.2)
        post.visible = t > 2 && sign > 0.02; post.scale.setScalar(Math.max(0.01, sign)); arrows[1].rotation.z = 0.1 * boing(t, 2.4, 14, 3)
        beast.position.y = 0.32 * joy * Math.abs(Math.sin(t * 8)); arms.forEach((a, i) => (a.rotation.x = -1.7 * joy + 0.3 * joy * Math.sin(t * 16 + i)))
      },
      idle(t) { head.rotation.z = 0.2 * Math.sin(t * 0.8); head.rotation.y = 0.35 * Math.sin(t * 0.5) },
      focus: 0.24, look: [0, 0.9, 0], photo: 4.9,
    })

    // ---------- the hotel: the glass lift, and what it passes ----------
    const tower = kit.live(root, -10.4, 0, -2.4)
    tower.rotation.y = -0.42
    for (const x of [0.08, 0.6]) kit.rod(tower, '#e6edf0', [x, 0.5, 0.45], [x, 4.75, 0.45], 0.022)
    const lift = kit.live(tower, 0.34, 0.5, 0.68)
    kit.box(lift, '#33506b', 0.6, 0.06, 0.44); kit.box(lift, kit.glass('#d9f3ff', 0.32), 0.58, 0.62, 0.42, 0, 0.06, 0)
    for (const x of [-0.29, 0.29]) for (const z of [-0.21, 0.21]) kit.rod(lift, '#e2b04a', [x, 0, z], [x, 0.68, z], 0.016)
    const rider = kit.person(tower, 0, 0, 0, { coat: '#e8402f', hair: '#2b2024', skin: '#c98d62', size: 1.1 })
    const brolly = kit.live(rider.g, 0.13, 0.42, 0.04); kit.rod(brolly, '#33251d', [0, -0.1, 0], [0, 0.36, 0], 0.014); kit.cone(brolly, '#ffd447', 0.38, 0.17, 0, 0.28, 0, 10)
    const bay = (y: number, color: string) => { const g = kit.live(tower, -0.32, y, 0.5); kit.box(g, '#fff6df', 0.56, 0.72, 0.03, 0, 0, -0.12); kit.box(g, color, 0.48, 0.64, 0.05, 0, 0.04, -0.12); kit.box(g, '#fff6df', 0.58, 0.2, 0.05, 0, -0.02, 0.17); return g }
    const bedroom = bay(1.25, '#3b4a7a'), sleeper = kit.person(bedroom, 0, 0, 0.02, { coat: '#a9c8e8', hat: '#5b7fd0', size: 1.05 })
    const sauna = bay(2.5, '#a8683c'), bather = kit.person(sauna, 0, 0, 0.02, { coat: '#f0b090', skin: '#f0a080', hair: '#e0b04a', size: 1.05 }); kit.disk(bather.g, '#ffffff', 0.12, 0.12, 0, 0.12, 0)
    const steam = Array.from({ length: 6 }, () => { const g = kit.live(sauna); kit.ball(g, '#ffffff', 0.09); return g })
    const pool = kit.live(tower, -0.26, 3.72, 0.62); kit.box(pool, '#f1f3ec', 0.66, 0.3, 0.5); kit.box(pool, '#38b6d8', 0.58, 0.04, 0.42, 0, 0.28, 0)
    const diver = kit.live(pool); kit.ball(diver, '#8a5a3c', 0.13, 0, 0.1, 0); kit.ball(diver, '#ff5a8a', 0.135, 0, 0.14, -0.015, 0.11); for (const s of [-1, 1]) { kit.ball(diver, '#1f2a44', 0.035, s * 0.05, 0.11, 0.115); kit.rod(diver, '#8a5a3c', [s * 0.1, 0, 0], [s * 0.24, 0.18, 0], 0.03) }
    const drops = Array.from({ length: 16 }, (_, i) => { const g = kit.live(tower); kit.ball(g, '#6fd0ea', 0.05 + 0.03 * dice(i)); return g })
    const LIFT = 2.75
    act('plaza', tower, {
      seconds: 10,
      cues: [[1.1, () => sound.note(76, { voice: 'glass' })], [1.3, () => sound.glide(180, 620, { dur: 3.6, vol: 0.05, type: 'triangle' })], [2.2, () => sound.glide(130, 80, { dur: 0.6, type: 'sawtooth', vol: 0.05 })], [3.3, () => sound.hiss({ from: 3000, to: 1600, dur: 0.9, vol: 0.12 })], [5, () => sound.tune('72 76 79:2', { bpm: 320, voice: 'glass' })], [5.5, () => sound.glide(300, 900, { dur: 0.35 })], [6.25, () => { sound.hiss({ from: 1800, to: 300, dur: 0.9, vol: 0.25 }); sparks.burst(tower.localToWorld(new T.Vector3(-0.2, 4.1, 0.7)), { n: 40, colors: ['#6fd0ea', '#ffffff', '#38b6d8'], up: 1.6 }) }], [6.6, () => sound.note(48, { voice: 'wood', vol: 0.25 })], [7.5, () => sound.glide(620, 180, { dur: 1.3, vol: 0.05, type: 'triangle' })]],
      play(t) {
        const up = LIFT * (part(t, 1.3, 4.9) - ramp(t, 7.5, 8.9)), walkIn = part(t, 0.1, 1), walkOut = part(t, 9.1, 9.8)
        lift.position.y = 0.5 + up
        rider.g.visible = t > 0.05 && t < 9.85; rider.g.position.set(lerp(lerp(-0.75, 0.34, walkIn), 1.1, walkOut), 0.53 + up, 0.7)
        rider.g.rotation.y = walkIn < 1 || walkOut > 0 ? Math.PI / 2 : -0.9 * hold(t, 2, 2.2, 4, 4.3)
        rider.walk(t * 11, walkIn < 1 || (walkOut > 0 && walkOut < 1) ? 0.6 : 0)
        rider.armL.rotation.z = -2.5 * hold(t, 3.1, 3.4, 3.8, 4.1) - 2.4 * hold(t, 4.9, 5.1, 5.9, 6.2); rider.armR.rotation.z = 2.4 * hold(t, 4.9, 5.1, 7.3, 7.8)
        brolly.visible = t > 6.35 && t < 8.7; brolly.scale.setScalar(Math.max(0.01, pop(part(t, 6.35, 6.6))))
        ;[[bedroom, 1.6], [sauna, 2.7]].forEach(([g, at]) => { const k = pop(part(t, at as number, (at as number) + 0.35)) * (1 - ramp(t, (at as number) + 2.2, (at as number) + 2.6)); (g as T.Group).visible = t > (at as number) && k > 0.02; (g as T.Group).scale.setScalar(Math.max(0.01, k)) })
        sleeper.head.rotation.x = 0.4 - 0.5 * ramp(t, 2.6, 2.8); sleeper.armR.rotation.z = 2.2 * hold(t, 2.8, 3, 3.6, 3.8)
        bather.armR.rotation.z = (2.3 + 0.4 * Math.sin(t * 14)) * hold(t, 3, 3.2, 4.7, 4.9)
        steam.forEach((g, i) => { const k = (t * 0.7 + i / 6) % 1; g.position.set(-0.25 + 0.1 * i, 0.45 + 0.6 * k, 0.12); g.scale.setScalar(0.3 + 1.3 * k * (1 - k) * 2) })
        const tub = pop(part(t, 4.7, 5.1)) * (1 - ramp(t, 9, 9.4)); pool.visible = t > 4.7 && tub > 0.02; pool.scale.setScalar(Math.max(0.01, tub))
        diver.position.y = 0.26 + 0.85 * hop(t, 5.5, 6.3); diver.rotation.z = TAU * ramp(t, 5.55, 6.25)
        drops.forEach((g, i) => { const k = part(t, 6.25 + 0.03 * i, 7 + 0.03 * i); g.visible = k > 0 && k < 1; g.position.set(-0.3 + (0.35 + 0.6 * dice(i, 2)) * k, 4.05 + 1.2 * hop(k, 0, 0.7) - 0.75 * k * k, 0.7 + 0.3 * dice(i, 5) * k) })
      },
      focus: 0.3, look: [0, 2.5, 0.4],
    })

    // ---------- the prison: knocking through the walls ----------
    const cells = kit.live(root, 7.2, 0.04, 6), grey = '#8d8f96'; cells.rotation.y = -0.8
    kit.box(cells, '#6b5a58', 2.76, 0.06, 0.86); kit.box(cells, '#d9cdb8', 2.7, 0.84, 0.06, 0, 0.06, -0.38); kit.box(cells, brick, 2.8, 0.12, 0.12, 0, 0.86, -0.36)
    for (const s of [-1, 1]) kit.box(cells, brick, 0.08, 0.92, 0.84, s * 1.36, 0.02, 0)
    for (const x of [-0.9, 0, 0.9]) { kit.box(cells, '#6fa6c4', 0.2, 0.16, 0.03, x + 0.2, 0.6, -0.345); for (const k of [-0.05, 0, 0.05]) kit.box(cells, '#33394a', 0.014, 0.16, 0.03, x + 0.2 + k, 0.6, -0.33) }
    const between = [-0.45, 0.45].map((x) => { const g = kit.live(cells, x, 0.06, 0); kit.box(g, brick, 0.07, 0.8, 0.78); return g })
    const inmates = [-0.9, 0, 0.9].map((x, i) => kit.person(cells, x, 0.06, 0.02, { coat: grey, trousers: '#6d7078', skin: ['#f0c09a', '#e8b48c', '#f0c9a8'][i], hair: ['#6d4630', '#e0b04a', '#3a2c26'][i], size: 1.2 }))
    const knocks = [-0.45, 0.45].map((x) => { const g = kit.live(cells, x, 0.52, 0.41); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.3; kit.rod(g, '#ffd24a', [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0], [Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0], 0.018) } return g })
    const years = kit.live(cells, 0, 0.98, -0.3), before = kit.live(years), after = kit.live(years); kit.sign(before, '1851', 0.28, 0, 0.16, 0, { bg: '#33394a', ink: '#ffffff' }); kit.sign(after, '1892', 0.28, 0, 0.16, 0, { bg: '#fff6df', ink: '#33251d' })
    const guard = kit.person(cells, 0, 0, 0.66, { coat: '#22345c', trousers: '#22345c', size: 1.25 }); kit.disk(guard.head, '#16223f', 0.1, 0.07, 0, 0.12, 0); kit.box(guard.head, '#16223f', 0.13, 0.015, 0.09, 0, 0.12, 0.09)
    for (const l of [guard.legL, guard.legR]) for (let i = 0; i < 4; i++) kit.box(l, i % 2 ? '#ffffff' : '#e8402f', 0.095, 0.036, 0.11 + (i ? 0 : 0.06), 0, -0.175 + i * 0.035, i ? 0 : 0.03)
    // Who knocks on which wall, and when.
    const taps: [at: number, who: number, wall: number][] = [[0.9, 0, 0], [1.1, 0, 0], [1.3, 0, 0], [1.7, 1, 1], [1.9, 1, 1], [2.1, 1, 1], [2.5, 2, 1], [2.7, 2, 1], [6.3, 1, 0], [6.5, 1, 0]]
    act('prison', cells, {
      seconds: 11,
      cues: [[0.1, () => sound.hiss({ from: 300, to: 160, dur: 0.6, vol: 0.18 })], ...taps.map(([at, who]): [number, () => void] => [at, () => sound.note(52 + who * 4, { voice: 'wood', dur: 0.1, vol: 0.28 })]), ...Array.from({ length: 6 }, (_, i): [number, () => void] => [3.1 + i * 0.5, () => sound.note(i % 2 ? 43 : 45, { voice: 'wood', dur: 0.12, vol: 0.06 })]), [4.2, () => sound.tune('76 78 79:2', { bpm: 260, voice: 'glass', vol: 0.05 })], [7, () => sound.glide(160, 70, { dur: 0.8, type: 'sawtooth', vol: 0.06 })], [7.9, () => sound.tune('60 64 67 72:2', { bpm: 280, voice: 'organ' })]],
      play(t) {
        const k = pop(part(t, 0.05, 0.6)) * (1 - ramp(t, 10.3, 10.9)), sneaking = hold(t, 2.9, 3.05, 5.9, 6.05), free = ramp(t, 7.7, 8.2)
        cells.visible = t > 0.05 && k > 0.02; cells.scale.set(1, Math.max(0.01, k), 1)
        between.forEach((g) => { const down = ramp(t, 6.9, 7.6); g.scale.y = Math.max(0.02, 1 - down) })
        inmates.forEach((p, i) => {
          const mine = taps.filter(([, who]) => who === i), hit = Math.max(0, ...mine.map(([at]) => hop(t, at - 0.1, at + 0.1))), near = mine.some(([at]) => Math.abs(t - at) < 0.45)
          const side = near ? (i === 2 || t > 6 ? -1 : 1) : 0
          p.g.position.x = (i - 1) * lerp(0.9, 0.42, free) + side * 0.1; p.g.position.y = 0.06 + 0.12 * free * Math.abs(Math.sin(t * 7 + i)) * hold(t, 8, 8.2, 9.8, 10.2); p.g.position.z = 0.02 + 0.2 * free
          p.g.rotation.y = side * 0.9 * (1 - free) + (1 - i) * 0.5 * free
          p.armR.rotation.x = side > 0 ? 0 : -(1.1 + 0.5 * hit) * (side ? 1 : 0); p.armL.rotation.x = side > 0 ? -(1.1 + 0.5 * hit) : 0
          p.armL.rotation.z = -1.9 * free * hold(t, 8, 8.2, 9.8, 10.2); p.armR.rotation.z = -p.armL.rotation.z
          p.head.rotation.x = -0.35 * sneaking; p.head.rotation.z = 0.12 * sneaking * Math.sin(t * 4 + i)
        })
        knocks.forEach((g, i) => { const hit = Math.max(0, ...taps.filter(([, , wall]) => wall === i).map(([at]) => hop(t, at - 0.02, at + 0.17))); g.visible = hit > 0.05; g.scale.setScalar(0.4 + hit) })
        guard.g.visible = t > 2.85 && t < 6.15; const go = part(t, 2.9, 6.1); guard.g.position.set(lerp(1.75, -1.75, go), 0.05 * Math.abs(Math.sin(t * 6.3)), 0.68)
        guard.g.rotation.y = -Math.PI / 2 + 1.1 * hold(t, 4.1, 4.3, 4.8, 5); guard.legL.rotation.x = 0.8 * Math.sin(t * 6.3); guard.legR.rotation.x = -guard.legL.rotation.x; guard.armL.rotation.x = guard.armR.rotation.x = -1.1
        before.visible = t < 6.95; after.visible = !before.visible; years.scale.y = Math.max(0.05, Math.abs(1 - 2 * part(t, 6.75, 7.15)))
      },
      focus: 0.21, look: [0, 0.95, 0.2],
    })

    // ---------- arrival: one suitcase each ----------
    const stalls = kit.live(root, -5.3, 0, -2.1); stalls.rotation.y = SLANT
    const baggage = (color: string) => { const g = kit.live(stalls), lid = kit.live(g, 0, 0.27, -0.07); kit.box(g, color, 0.38, 0.27, 0.12); for (const x of [-0.11, 0.11]) kit.box(g, '#f0d6a2', 0.035, 0.275, 0.13, x, 0, 0); kit.box(lid, color, 0.38, 0.03, 0.14, 0, 0, 0.07); kit.rod(lid, '#33251d', [-0.06, 0.06, 0.07], [0.06, 0.06, 0.07], 0.015); for (const x of [-0.06, 0.06]) kit.rod(lid, '#33251d', [x, 0.02, 0.07], [x, 0.06, 0.07], 0.015); return { g, lid } }
    const booth = (x: number, name: string, color: string) => {
      const g = kit.live(stalls, x, 0, -0.12)
      kit.box(g, '#b98a5a', 1.05, 0.34, 0.36); kit.box(g, '#f4e6c8', 1.1, 0.04, 0.42, 0, 0.34, 0)
      for (const s of [-1, 1]) kit.rod(g, '#6b4a3a', [s * 0.5, 0, -0.16], [s * 0.5, 1.12, -0.16], 0.022)
      for (let i = 0; i < 5; i++) { const a = kit.box(g, i % 2 ? '#ffffff' : color, 0.22, 0.03, 0.46, -0.44 + i * 0.22, 1.06, 0); a.rotation.x = 0.25 }
      kit.sign(g, name, 0.22, 0, 1.2, 0.16, { bg: color, ink: '#ffffff' })
      return g
    }
    const spices = booth(-1.5, 'KRYDDER', '#d8702c'); ['#e8402f', '#ffc12e', '#8a4a24', '#6fae4a'].forEach((c, i) => { kit.disk(spices, '#e9dcc0', 0.1, 0.05, -0.38 + i * 0.25, 0.38, 0.03); kit.cone(spices, c, 0.095, 0.16, -0.38 + i * 0.25, 0.42, 0.03) })
    const cloths = booth(0, 'STOFFER', '#2f7fa6'); ['#d9608a', '#ffc12e', '#3f8f5a', '#7a4fa0', '#e8402f'].forEach((c, i) => { const b = kit.rod(cloths, c, [-0.4 + i * 0.2, 0.38, -0.02], [-0.4 + i * 0.2, 0.78 + 0.06 * (i % 2), -0.06], 0.07); b.name = 'bolt'; kit.ball(cloths, '#fff6df', 0.03, -0.4 + i * 0.2, 0.8 + 0.06 * (i % 2), -0.06) })
    const cafe = booth(1.5, 'KAFÉ', '#3f8f5a'); kit.disk(cafe, '#4a5262', 0.17, 0.2, -0.2, 0.38, 0, 0.18); kit.disk(cafe, '#e2843c', 0.16, 0.02, -0.2, 0.57, 0); for (const x of [0.14, 0.36]) { kit.disk(cafe, '#ffffff', 0.05, 0.06, x, 0.38, 0.05, 0.08); kit.ball(cafe, '#ffc12e', 0.06, x, 0.44, 0.05, 0.03) }
    const puffs = [0, 1, 2].map(() => { const g = kit.live(cafe); kit.ball(g, '#ffffff', 0.07); return g })
    const booths = [spices, cloths, cafe]
    const owners = ([['#8a5a9e', '#8a5a3c', '#2b2024'], ['#e9b23b', '#5e3b28', '#241d1c'], ['#d8573c', '#c98d62', '#3a2c26']] as const).map(([coat, skin, hair]) => kit.person(stalls, 0, 0, 0, { coat, skin, hair, size: 1.25 })), bags = ['#8a4a2e', '#2f5f7a', '#6d3a5a'].map(baggage)
    const guests = ([['#5b9a63', '#f0c09a', '#e0b04a'], ['#3b7ea1', '#8a5a3c', '#2b2024']] as const).map(([coat, skin, hair]) => kit.person(stalls, 0, 0, 0, { coat, skin, hair, size: 1.15 }))
    const next = kit.person(stalls, 0, 0, 0, { coat: '#d9608a', skin: '#e8b48c', hair: '#6d4630', size: 1.25 }), nextBag = baggage('#c8372d')
    act('arrival', stalls, {
      seconds: 11.5,
      cues: [...[0, 1, 2].flatMap((i): [number, () => void][] => [[1.75 + i * 0.95, () => sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.25 })], [2.1 + i * 0.95, () => { sound.tune(['60 64 67', '62 65 69', '64 67 72:2'][i], { bpm: 420, voice: 'wood', vol: 0.14 }); sparks.burst(stalls.localToWorld(new T.Vector3((i - 1) * 1.5, 0.6, 0.2)), { n: 16, colors: ['#ffc12e', '#e8402f', '#6fae4a', '#ffffff'], up: 1.4 }) }]]), [7.9, () => sound.tune('67 72 76 79:2 76 79:3', { bpm: 330, voice: 'brass', vol: 0.07 })]],
      play(t) {
        const end = 1 - ramp(t, 10.7, 11.3), welcome = hold(t, 7.8, 8.1, 10.3, 10.7)
        owners.forEach((p, i) => {
          const to = (i - 1) * 1.5, from = 0.05 + i * 0.5, there = 1.7 + i * 0.95, k = part(t, from, there), x = lerp(3.1, to, k), open = 2.05 + i * 0.95, aside = ramp(t, open, open + 0.4)
          p.g.visible = t > from && end > 0.02; p.g.scale.setScalar(1.25 * Math.max(0.01, end * part(t, from, from + 0.2)))
          p.g.position.set(x - 0.2 + 0.36 * aside + 0.2 * aside, 0.1 * welcome * Math.abs(Math.sin(t * 7 + i)), 0.38)
          p.g.rotation.y = k < 1 ? -Math.PI / 2 : 0.9 * welcome
          p.walk(t * 10 + i, k < 1 ? 0.6 : 0); p.armR.rotation.z = (2.4 + 0.35 * Math.sin(t * 13 + i)) * welcome; if (k >= 1) p.armR.rotation.x = 0
          const bag = bags[i]; bag.g.visible = p.g.visible && t < open + 0.45; bag.g.position.set(k < 1 ? x + 0.22 : to, k < 1 ? 0.07 : 0, 0.36); bag.lid.rotation.x = -1.9 * ramp(t, there, open)
          bag.g.scale.setScalar(Math.max(0.01, 1 - ramp(t, open + 0.1, open + 0.45)))
          const b = pop(part(t, open, open + 0.45)) * end; booths[i].visible = t > open && b > 0.02; booths[i].scale.setScalar(Math.max(0.01, b)); booths[i].position.z = lerp(0.36, -0.12, ramp(t, open, open + 0.45))
        })
        guests.forEach((p, i) => { const k = part(t, 4.5 + i * 0.4, 6 + i * 0.4), x = lerp(3.1, i ? 1.15 : -1.75, k); p.g.visible = t > 4.5 + i * 0.4 && end > 0.02; p.g.scale.setScalar(1.15 * Math.max(0.01, end)); p.g.position.set(x, 0, 0.5); p.g.rotation.y = k < 1 ? -Math.PI / 2 : lerp(Math.PI, 0.9, welcome); p.walk(t * 10, k < 1 ? 0.6 : 0); if (k >= 1) p.armR.rotation.x = -1.2 * (1 - welcome); p.armL.rotation.z = -2.3 * welcome })
        const k = part(t, 6.2, 7.6), x = lerp(3.05, 2.6, k); next.g.visible = nextBag.g.visible = t > 6.2 && end > 0.02; next.g.scale.setScalar(1.25 * Math.max(0.01, end * part(t, 6.2, 6.4))); next.g.position.set(x, 0.1 * hold(t, 8.6, 8.8, 10.3, 10.7) * Math.abs(Math.sin(t * 8)), 0.42); next.g.rotation.y = -Math.PI / 2 + 0.8 * ramp(t, 7.4, 7.8); next.walk(t * 9, k < 1 ? 0.6 : 0); next.armL.rotation.z = -2.4 * hold(t, 8.6, 8.8, 10.3, 10.7); if (k >= 1) next.armL.rotation.x = 0
        nextBag.g.position.set(x + 0.3, k < 1 ? 0.06 : 0, 0.42); nextBag.g.scale.setScalar(Math.max(0.01, end))
        puffs.forEach((g, i) => { const v = (t * 0.6 + i / 3) % 1; g.position.set(-0.2 + 0.05 * Math.sin(t * 2 + i), 0.62 + 0.4 * v, 0.05); g.scale.setScalar(0.3 + 2.4 * v * (1 - v)) })
      },
      focus: 0.24, look: [0.3, 0.75, 0],
    })

    // ---------- the cattle market that became a bus station ----------
    const stop = kit.live(root, -3.6, 0, 0.25); stop.rotation.y = SLANT; kit.area(root, '#b3aa9b', [[-5, -0.9], [-2.2, -0.1], [-2.1, 2], [-4.9, 1]], { h: 0.025, soft: false })
    kit.rod(stop, '#33394a', [1.25, 0, 0.62], [1.25, 1.05, 0.62], 0.025); kit.box(stop, '#c8372d', 0.36, 0.34, 0.04, 1.25, 0.95, 0.62); kit.box(stop, '#ffffff', 0.24, 0.11, 0.05, 1.25, 1.1, 0.62); for (const x of [1.18, 1.32]) kit.ball(stop, '#ffffff', 0.025, x, 1.06, 0.645)
    const bus = vehicles.bus(kit, kit.live(stop, 0, 0.02, 0), 'oslo', { len: 2, h: 0.84, w: 0.64, y: 0.12, to: '37 Helsfyr' })
    // The front door slides open in two halves, over the one that is painted on.
    const door = kit.live(bus, 0.8, 0.17, 0.345), leaves = [-1, 1].map((s) => { const l = kit.live(door, s * 0.055, 0, 0.012); kit.box(l, '#1d222a', 0.11, 0.7, 0.012); kit.box(l, kit.window, 0.08, 0.6, 0.016, 0, 0.06, 0); return l }); kit.box(door, '#4a3a34', 0.22, 0.7, 0.01)
    const muzzle = (p: T.Object3D, coat: string) => { kit.ball(p, coat, 0.115, 0, 0, 0, 0.12, 0.1); kit.ball(p, '#f3b8a8', 0.085, 0.1, -0.05, 0, 0.065, 0.085); for (const s of [-1, 1]) { kit.ball(p, '#241d2b', 0.02, 0.075, 0.05, s * 0.07); kit.ball(p, coat, 0.06, -0.02, 0.05, s * 0.13, 0.025, 0.06); kit.cone(p, '#fff6df', 0.022, 0.1, -0.01, 0.09, s * 0.06, 6) } }
    const cow = (coat: string, patch: string, size: number) => { const g = kit.live(stop); g.scale.setScalar(size); kit.ball(g, coat, 0.31, 0, 0.38, 0, 0.18, 0.17); kit.ball(g, patch, 0.13, -0.08, 0.44, 0.08, 0.11, 0.11); kit.ball(g, patch, 0.11, 0.14, 0.4, -0.08, 0.13, 0.11); kit.ball(g, '#f3b8a8', 0.07, -0.13, 0.22, 0); const legs = [-0.18, 0.18].flatMap((x) => [-0.08, 0.08].map((z) => { const l = kit.live(g, x, 0.26, z); kit.box(l, coat, 0.07, 0.26, 0.07, 0, -0.26, 0); return l })), head = kit.live(g, 0.34, 0.52, 0); muzzle(head, coat); const tail = kit.live(g, -0.3, 0.46, 0); kit.rod(tail, coat, [0, 0, 0], [-0.07, -0.24, 0], 0.016); kit.ball(tail, patch, 0.035, -0.07, -0.26, 0); kit.ball(g, '#e2b04a', 0.05, 0.3, 0.33, 0); return { g, head, tail, legs } }
    const herd = [cow('#ffffff', '#8a4a2e', 1.05), cow('#a8562e', '#ffffff', 0.95)]
    const commuter = kit.person(stop, 0.9, 0, 0.95, { coat: '#3b7ea1', hair: '#e0b04a', size: 1.2, turn: 0.35 }), paper = kit.live(commuter.g, 0, 0.3, 0.16); kit.box(paper, '#f4f1ea', 0.24, 0.17, 0.012); for (let i = 0; i < 3; i++) kit.box(paper, '#8d8f96', 0.19, 0.015, 0.018, 0, 0.03 + i * 0.045, 0)
    const riders = [-0.43, -0.1].map((x, i) => { const g = kit.live(bus, x, 0.7, 0.36); g.rotation.y = -Math.PI / 2; muzzle(g, i ? '#a8562e' : '#ffffff'); if (!i) kit.ball(g, '#8a4a2e', 0.07, -0.03, 0.07, 0.05, 0.06); return g })
    const spots = [0.12, -0.75]
    const moo = (f: number) => { sound.glide(f, f * 1.25, { dur: 0.35, type: 'sawtooth', vol: 0.06 }); sound.glide(f * 1.25, f * 0.8, { dur: 0.7, type: 'sawtooth', vol: 0.06, delay: 0.3 }) }
    secret('cows', stop, {
      seconds: 9.5,
      cues: [[0.2, () => moo(150)], [0.9, () => sound.glide(90, 60, { dur: 1.2, type: 'sawtooth', vol: 0.06 })], [2.1, () => sound.hiss({ from: 2500, to: 900, dur: 0.4, vol: 0.15 })], ...[3.3, 4.3].map((at): [number, () => void] => [at, () => sound.note(36, { voice: 'wood', vol: 0.35 })]), [5.2, () => { sound.tune('76 72', { bpm: 240, voice: 'bell' }) }], [5.7, () => moo(190)], [6.2, () => moo(130)], [6.7, () => sound.glide(60, 140, { dur: 1.3, type: 'sawtooth', vol: 0.06 })], [6.9, () => sparks.burst(stop.localToWorld(new T.Vector3(-0.9, 0.2, 0)), { n: 14, colors: ['#b9b2a6', '#ffffff'], up: 0.8 })]],
      play(t) {
        const come = ramp(t, 0.9, 2.1), go = part(t, 6.7, 7.7) ** 2, size = Math.min(part(t, 0.9, 1.3), 1 - part(t, 7.35, 7.7))
        bus.visible = t > 0.9 && size > 0.02; bus.scale.setScalar(Math.max(0.01, size)); bus.position.x = lerp(-1.5, 0, come) + 1.5 * go
        bus.position.y = 0.02 + 0.05 * boing(t, 3.3, 16, 4) + 0.06 * boing(t, 4.3, 16, 4); bus.rotation.x = 0.06 * boing(t, 3.3, 14, 3) + 0.08 * boing(t, 4.3, 14, 3)
        leaves.forEach((l, i) => (l.position.x = (i ? 1 : -1) * (0.055 + 0.11 * hold(t, 2.1, 2.4, 5, 5.3))))
        const back = ramp(t, 8.1, 8.8), aboard = part(t, 2.3, 2.9)
        commuter.g.visible = aboard < 1 || back > 0; commuter.g.position.set(back > 0 ? 0.9 : lerp(0.9, 0.8, aboard), 0, back > 0 ? 0.95 : lerp(0.95, 0.38, aboard)); commuter.g.rotation.y = aboard > 0 && back === 0 ? Math.PI : 0.35; commuter.walk(t * 10, aboard > 0 && aboard < 1 ? 0.6 : 0); commuter.armL.rotation.x = commuter.armR.rotation.x = aboard > 0 && back === 0 ? 0 : -1.1; commuter.g.scale.setScalar(1.2 * (back > 0 ? Math.max(0.01, back) : 1))
        herd.forEach((c, i) => {
          const along = part(t, 2.5 + i * 0.9, 3 + i * 0.9), board = part(t, 3 + i * 0.9, 3.4 + i * 0.95), base = i ? 0.95 : 1.05
          c.g.visible = board < 1 || back > 0; c.g.position.set(back > 0 ? spots[i] : lerp(spots[i], 0.8, along), 0.12 * hop(board, 0, 1), back > 0 ? 1 : lerp(1, 0.4, board)); c.g.rotation.y = back > 0 ? 0 : (Math.PI / 2) * ramp(t, 2.85 + i * 0.9, 3.05 + i * 0.9); c.g.scale.setScalar(base * (back > 0 ? Math.max(0.01, back) : 1 - 0.35 * board))
          c.legs.forEach((l, j) => (l.rotation.z = along > 0 && board < 1 ? 0.5 * Math.sin(t * 13 + (j % 3 ? Math.PI : 0)) : 0)); c.head.rotation.z = 0.35 * hold(t, 0.15 + i * 0.3, 0.35, 0.9, 1.2); c.tail.rotation.x = 0
        })
        riders.forEach((g, i) => { const k = pop(part(t, 3.9 + i * 0.9, 4.3 + i * 0.9)); g.visible = t > 3.9 + i * 0.9; g.scale.setScalar(1.35 * Math.max(0.01, k)); g.position.z = 0.42; g.rotation.x = 0.25 * Math.sin(t * 6 + i * 2) })
      },
      idle(t) { herd.forEach((c, i) => { c.tail.rotation.x = 0.6 * Math.sin(t * 3 + i * 2); c.head.rotation.z = -0.25 * Math.max(0, Math.sin(t * 0.9 + i * 2)) }) },
      focus: 0.2, look: [0.1, 0.6, 0.2], photo: 5.8,
    })

    // ---------- the arena with a picture baked into its walls ----------
    const arena = kit.live(root, -12.95, 0, -4.35), W = 2.7, H = 1.25, D = 1.7
    arena.rotation.y = -0.73; kit.box(arena, '#9c4f3c', W, H, D); kit.box(arena, '#5f6f7c', W * 0.86, 0.22, D * 0.8, 0, H, 0); kit.box(arena, '#8fb3c4', W * 0.6, 0.14, D * 0.55, 0, H + 0.22, 0); kit.box(arena, '#33405a', W + 0.04, 0.05, D + 0.04, 0, H - 0.02, 0)
    const bricks = ['#b5694c', '#8f4636', '#c98a5a', '#a85a44', '#4f7f8a', '#d9b070']
    for (let y = 0; y < 13; y++) for (let x = 0; x < 20; x++) if (dice(x, y + 3) > 0.35) kit.box(arena, bricks[Math.floor(dice(x + 9, y) * 6)], 0.115, 0.065, 0.025, -W / 2 + 0.09 + x * 0.133, 0.05 + y * 0.09, D / 2 + 0.005)
    // The pattern goes on round the other three walls.
    for (const [turn, wide, out] of [[Math.PI / 2, D, W / 2], [Math.PI, W, D / 2], [-Math.PI / 2, D, W / 2]] as const) { const side = kit.group(arena), n = Math.floor((wide - 0.05) / 0.133); side.rotation.y = turn; for (let y = 0; y < 13; y++) for (let x = 0; x < n; x++) if (dice(x + 31 * turn, y + 3) > 0.35) kit.box(side, bricks[Math.floor(dice(x + 9, y + 17 * turn) * 6)], 0.115, 0.065, 0.025, (x - (n - 1) / 2) * 0.133, 0.05 + y * 0.09, out + 0.005) }
    // Each figure is a drawing in bricks: letters pick a colour, dots are left out.
    const DRAW = [['..aaa..', '.aawaa.', '.awkwa.', '.aaaaa.', '..aka..', 'b.bbb.b', 'bbbbbbb', '..bbb..', '..b.b..', '..b.b..'], ['.c...c.', '.ccccc.', '.cwcwc.', '.cckcc.', '..ccc..', 'ddddddd', 'd.ddd.d', '..ddd..', '.ddddd.', '..d.d..'], ['...e...', '..eee..', '.ewewe.', '.eeeee.', '..eke..', 'f.fff.f', 'f.fff.f', '.fffff.', '..fff..', '..f.f..']]
    const GLAZE: Record<string, string> = { a: '#ffc83d', b: '#2b6fa8', c: '#5fc0b4', d: '#e8553a', e: '#f3e3c0', f: '#3f9a63', w: '#ffffff', k: '#241d2b' }
    const figures = DRAW.map((rows, n) => { const g = kit.live(arena, (n - 1) * 0.84, 0.62, D / 2 + 0.04), eyes = kit.live(g, 0, 0.27, 0.03); rows.forEach((row, y) => [...row].forEach((c, x) => { if (GLAZE[c]) kit.box(g, GLAZE[c], 0.082, 0.088, 0.05, (x - 3) * 0.088, 0.5 - y * 0.096 - 0.044, 0) })); kit.box(eyes, GLAZE[rows[1][3] === 'w' ? 'a' : n === 1 ? 'c' : 'e'], 0.27, 0.1, 0.03, 0, -0.03, 0); eyes.visible = false; return { g, eyes } })
    const score = '64 67 69 67 72:2 69 67 64 67 69 72 74:2 72:2 76 74 72 69 72:2 67:2'
    act('mosaic', arena, {
      seconds: 9,
      cues: [[0.2, () => sound.tune('48 48 55 48', { bpm: 420, voice: 'wood', vol: 0.2 })], [1.2, () => sound.tune(score, { bpm: 270, voice: 'brass', vol: 0.06 })], ...Array.from({ length: 12 }, (_, i): [number, () => void] => [1.2 + i * 0.44, () => sound.note(i % 2 ? 48 : 36, { voice: 'wood', dur: 0.1, vol: 0.28 })]), ...[0, 1, 2].map((i): [number, () => void] => [0.75 + i * 0.25, () => sparks.burst(arena.localToWorld(new T.Vector3((i - 1) * 0.84, 0.2, 1.2)), { n: 12, colors: bricks, up: 1 })]), [7.2, () => sound.note(43, { voice: 'wood', vol: 0.4 })], [7.9, () => sound.glide(700, 300, { dur: 0.3 })], [8.4, () => sound.note(79, { voice: 'glass' })]],
      play(t) {
        figures.forEach(({ g, eyes }, i) => {
          const a = 0.3 + i * 0.25, out = ramp(t, a, a + 0.55), home = ramp(t, 6.5 + i * 0.1, 7.1 + i * 0.1), k = out - home, beat = (t - 1.2) * (Math.PI / 0.44), dance = hold(t, 1.2, 1.4, 6.2, 6.5)
          // The trio swaps places halfway through the song, one lap round.
          const turn = TAU * ramp(t, 3, 4.8), x = (i - 1) * 0.84, spin = i - 1
          g.position.set(lerp(x, Math.cos(turn + (spin < 0 ? Math.PI : 0)) * Math.abs(spin) * 0.95, k), 0.62 + 0.35 * hop(out, 0, 1) - 0.12 * k + 0.16 * dance * Math.abs(Math.sin(beat + i * 0.6)), D / 2 + 0.04 + (0.75 + (spin ? 0.35 * Math.sin(turn) * -spin : 0)) * k)
          g.rotation.z = 0.2 * dance * Math.sin(beat); g.rotation.y = 0.5 * dance * Math.sin(beat / 2 + i)
          if (i === 1) g.rotation.z += Math.PI * (ramp(t, 6.6, 7.1) - ramp(t, 8, 8.4))
          eyes.visible = t > 0 && i !== 1 && t > 7.4 && t < 7.7
        })
      },
      idle(t) { figures.forEach(({ eyes }, i) => (eyes.visible = (t + i * 1.7) % 5.1 < 0.22)) },
      focus: 0.26, look: [0, 0.65, 1], photo: 5.4,
    })

    // ---------- waiting for the sun ----------
    const feast = kit.live(root, 11.3, 0.03, 7.4), wood = '#a8683c'; feast.rotation.y = -0.75
    kit.box(feast, '#fff8ec', 1.75, 0.05, 0.55, 0, 0.32, 0); kit.box(feast, '#2f8f8a', 1.77, 0.055, 0.17, 0, 0.32, 0); for (const x of [-0.75, 0.75]) kit.box(feast, wood, 0.07, 0.32, 0.4, x, 0, 0)
    for (const s of [-1, 1]) kit.rod(feast, wood, [s * 1.02, 0, -0.42], [s * 1.02, 1.35, -0.42], 0.025)
    const cord = Array.from({ length: 7 }, (_, i): [number, number, number] => [-1.02 + i * 0.34, 1.35 - 0.2 * (1 - ((i - 3) / 3) ** 2), -0.42]); kit.tube(feast, '#4a3a34', cord, 0.01)
    const bulbs = kit.live(feast), glowing = kit.live(feast); cord.slice(1, 6).forEach(([x, y, z], i) => { kit.ball(bulbs, ['#e8402f', '#ffc12e', '#58b3b8', '#d9608a', '#6fae4a'][i], 0.075, x, y - 0.08, z); kit.ball(glowing, kit.lit(['#ff8a6a', '#ffe08a', '#9aeaf0', '#ffa8c8', '#b8ee9a'][i]), 0.085, x, y - 0.08, z); kit.halo(glowing, '#ffcf7a', 0.7, x, y - 0.08, z, { always: true, strength: 0.5 }) })
    kit.disk(feast, '#e2b04a', 0.13, 0.05, 0, 0.37, 0, 0.17); for (let i = 0; i < 6; i++) kit.ball(feast, '#6b3520', 0.045, 0.075 * Math.cos(i), 0.44, 0.075 * Math.sin(i), 0.035)
    for (const x of [-0.62, 0.6]) { kit.disk(feast, '#2f7fa6', 0.13, 0.06, x, 0.37, 0.02, 0.19); kit.ball(feast, x < 0 ? '#f2c14a' : '#c8552e', 0.16, x, 0.43, 0.02, 0.08) } for (const x of [-0.32, 0.32]) { kit.disk(feast, '#d8f0f4', 0.045, 0.12, x, 0.37, 0.1); kit.disk(feast, '#d8f0f4', 0.045, 0.12, x * 0.9, 0.37, -0.14) }
    const table = [['#7a4fa0', '#c98d62', '#2b2024'], ['#e8804a', '#8a5a3c', '#241d1c'], ['#2f8f8a', '#f0c09a', '#6d4630']].map(([coat, skin, hair], i) => { const p = kit.person(feast, (i - 1) * 0.56, 0.04, -0.4, { coat, skin, hair, size: 1.25 }), fig = kit.live(p.armR, 0.03, -0.17, 0.02); kit.ball(fig, '#6b3520', 0.032, 0, 0, 0, 0.045); return { p, fig } })
    const neighbours = ([['#d9608a', '#5e3b28', '#241d1c'], ['#3b7ea1', '#f0c9a8', '#e0b04a']] as const).map(([coat, skin, hair], i) => { const p = kit.person(feast, 0, 0, 0, { coat, skin, hair, size: 1.2 }), dish = kit.live(p.g, 0, 0.25, 0.17); kit.disk(dish, i ? '#c8372d' : '#e2b04a', 0.11, 0.07, 0, 0, 0, 0.13); if (i) { kit.disk(dish, '#f3dfa8', 0.1, 0.05, 0, 0.06, 0); kit.ball(dish, '#e8402f', 0.03, 0, 0.13, 0) } else kit.ball(dish, '#6fae4a', 0.1, 0, 0.08, 0, 0.06); return p })
    const sun = kit.live(feast); kit.ball(sun, kit.lit('#ffb52e'), 0.3); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.rod(sun, kit.lit('#ffcf5a'), [Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0], [Math.cos(a) * 0.47, Math.sin(a) * 0.47, 0], 0.03) }
    const moon = kit.live(feast, 0.5, 2, -0.6); kit.cut(moon, kit.lit('#fff3c4'), [...Array.from({ length: 13 }, (_, i): [number, number] => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [0.3 * Math.cos(a), 0.3 * Math.sin(a)] }), ...Array.from({ length: 11 }, (_, i): [number, number] => { const a = Math.PI / 2 - ((i + 1) / 12) * Math.PI; return [0.17 * Math.cos(a), 0.3 * Math.sin(a)] })], 0.05)
    const clockface = kit.live(feast, 1.02, 1.5, -0.4); const dial = kit.disk(clockface, '#fffaf0', 0.26, 0.05); dial.rotation.x = Math.PI / 2; kit.ring(clockface, '#33394a', 0.26, 0.025, 0, 0, 0.03); for (let i = 0; i < 12; i++) kit.ball(clockface, '#33394a', 0.014, 0.21 * Math.cos((i * TAU) / 12), 0.21 * Math.sin((i * TAU) / 12), 0.06)
    const hour = kit.live(clockface, 0, 0, 0.07), minute = kit.live(clockface, 0, 0, 0.085); kit.box(hour, '#33394a', 0.035, 0.13, 0.012); kit.box(minute, '#e8402f', 0.022, 0.19, 0.012)
    secret('iftar', feast, {
      seconds: 11,
      cues: [[0.4, () => sound.glide(700, 420, { dur: 1.6, vol: 0.04 })], [2.6, () => sound.glide(90, 60, { dur: 0.5, type: 'sawtooth', vol: 0.07 })], [3.6, () => sound.glide(420, 520, { dur: 0.3, vol: 0.05 })], [4.5, () => sound.glide(80, 55, { dur: 0.6, type: 'sawtooth', vol: 0.07 })], [5.6, () => { sound.glide(500, 160, { dur: 0.45 }) }], [6.1, () => { sound.tune('64 67 71 76:3', { bpm: 260, voice: 'glass' }); sparks.burst(feast.localToWorld(new T.Vector3(0, 1.4, 0)), { n: 30, colors: ['#ffe08a', '#ffa8c8', '#9aeaf0', '#ffffff'], up: 1 }) }], [8.2, () => sound.tune('67 71 74 79:2', { bpm: 260, voice: 'wood', vol: 0.14 })]],
      play(t) {
        const here = pop(part(t, 0.1, 0.5)) * (1 - ramp(t, 10.4, 10.9)), set = t > 6 && t < 10.7, lean = hold(t, 2.4, 3, 5.6, 5.9), eat = hold(t, 6.1, 6.4, 7, 7.3), joy = hold(t, 7.4, 7.7, 10, 10.4)
        sun.visible = t > 0.1 && t < 6.1
        // Down, almost there, along the horizon, up a little again, and at last away.
        sun.position.set(lerp(1.5, -0.2, part(t, 0.1, 2.4)) - 1 * ramp(t, 2.4, 5.4), 2.3 - 1.05 * ramp(t, 0.2, 2.6) + 0.22 * hop(t, 3.4, 4.6) - 1.35 * part(t, 5.5, 6.05) ** 2, -0.85); sun.rotation.z = -t * 0.8; sun.scale.setScalar(pop(part(t, 0.1, 0.5)))
        const clock = lerp(19, 22.75, part(t, 0.3, 5.7)); hour.rotation.z = -(clock / 12) * TAU; minute.rotation.z = -clock * TAU
        bulbs.visible = !set; glowing.visible = set
        moon.visible = set; moon.position.y = 1.45 + 0.6 * ramp(t, 6.1, 7); moon.scale.setScalar(Math.max(0.01, pop(part(t, 6.1, 6.6)) * (1 - ramp(t, 10.3, 10.7))))
        table.forEach(({ p, fig }, i) => {
          p.g.visible = t > 0.1 && here > 0.02; p.g.scale.setScalar(1.25 * Math.max(0.01, here)); p.g.position.y = 0.04 + 0.05 * joy * Math.abs(Math.sin(t * 6 + i))
          p.head.rotation.y = -0.6 * lean * (1 - 0.3 * i); p.head.rotation.x = -0.35 * lean; p.head.rotation.z = 0.12 * Math.sin(t * 2 + i) * (1 - lean); p.g.rotation.z = 0.07 * lean
          p.armR.rotation.x = -1.35 * hold(t, 1.4, 1.8, 6.1, 6.3) - 2.5 * eat; p.armR.rotation.z = -0.5 * eat + 2.3 * joy * (i === 1 ? 1 : 0); p.armL.rotation.z = -1.9 * joy * (i === 1 ? 0 : 1)
          fig.visible = t > 1.4 && t < 6.8
        })
        neighbours.forEach((p, i) => { const s = i ? 1 : -1, k = part(t, 6.9 + i * 0.3, 8.1 + i * 0.3); p.g.visible = t > 6.9 + i * 0.3 && here > 0.02; p.g.scale.setScalar(1.2 * Math.max(0.01, here)); p.g.position.set(s * lerp(1.15, 0.98, k), 0, lerp(1.7, 0.35, k)); p.g.rotation.y = s * lerp(-2.4, -0.7, ramp(t, 8, 8.4)); p.walk(t * 10, k < 1 ? 0.5 : 0); p.armL.rotation.x = p.armR.rotation.x = -1.2 })
      },
      focus: 0.23, look: [0, 1.3, 0], photo: 8.6,
    })

    // ---------- Asylet: a merchant's house, a nursery, a pub ----------
    const q = side(0.368, -1.78), nursery = kit.live(root, q.x, 0, q.z), yellow = '#e6b85a'
    nursery.rotation.y = q.way - Math.PI / 2
    kit.box(nursery, '#8f897f', 1.42, 0.08, 0.86); kit.box(nursery, yellow, 1.36, 0.78, 0.8, 0, 0.06, 0)
    { const tiles = kit.cut(nursery, '#b5543a', [[-0.5, 0], [0.5, 0], [0, 0.42]], 1.5, 0, 0.82, 0); tiles.rotation.y = Math.PI / 2 }
    for (const x of [-0.66, -0.22, 0.22, 0.66]) kit.box(nursery, '#7a4a30', 0.05, 0.78, 0.83, x, 0.06, 0); kit.box(nursery, '#7a4a30', 1.38, 0.05, 0.83, 0, 0.42, 0)
    for (const x of [-0.44, 0.44]) { kit.box(nursery, '#fff8ec', 0.23, 0.26, 0.03, x, 0.5, 0.41); kit.box(nursery, kit.window, 0.18, 0.21, 0.05, x, 0.525, 0.41) } kit.box(nursery, '#fff8ec', 0.23, 0.26, 0.03, 0, 0.5, 0.41); kit.box(nursery, kit.window, 0.18, 0.21, 0.05, 0, 0.525, 0.41); for (const x of [-0.44, 0.44]) kit.box(nursery, kit.window, 0.18, 0.2, 0.05, x, 0.16, 0.41)
    kit.box(nursery, '#4f3324', 0.26, 0.34, 0.05, 0, 0.06, 0.41); kit.box(nursery, '#9c5a48', 0.12, 0.3, 0.12, 0.35, 1.05, -0.1)
    for (let i = 0; i < 4; i++) kit.box(nursery, '#7a4a30', 0.05, 0.36, 0.02, -0.69, 0.06, -0.3 + i * 0.2)
    kit.sign(nursery, 'ASYLET', 0.15, 0, 0.98, 0.42, { bg: '#5a2f24', ink: '#ffe2a0' }).rotation.x = -0.2
    const tots = Array.from({ length: 8 }, (_, i) => kit.person(nursery, 0, 0, 0, { coat: ['#a85a44', '#6f7f5a', '#4f6f8f', '#b58a4a'][i % 4], trousers: '#5a4a44', hair: ['#e0b04a', '#6d4630', '#a8562e'][i % 3], size: 0.72 }))
    const mothers = [0, 1].map((i) => { const p = kit.person(nursery, 0, 0, 0, { coat: i ? '#5b5966' : '#7a4a3a', trousers: '#3a2f30', hair: '#6d4630', size: 1.2 }); kit.cone(p.g, i ? '#5b5966' : '#7a4a3a', 0.16, 0.28, 0, 0.02, 0); kit.ball(p.head, '#f3ead8', 0.095, 0, 0.085, -0.025, 0.085); return p })
    const when = kit.live(nursery, 0, 1.45, 0.3), then = kit.live(when), today = kit.live(when); kit.sign(then, '1839', 0.34, 0, 0.17, 0, { bg: '#fff6df', ink: '#33251d' }); kit.sign(today, 'NÅ', 0.34, 0, 0.17, 0, { bg: '#5a2f24', ink: '#ffe2a0' }); when.rotation.y = -0.5
    const pubs = kit.live(nursery, 0, 0, 0.75), drinkers = [-0.42, 0.42].flatMap((x, j) => { kit.disk(pubs, '#8a5a3a', 0.15, 0.03, x, 0.26, 0); kit.rod(pubs, '#4a3a34', [x, 0, 0], [x, 0.26, 0], 0.02); return [-1, 1].map((s, k) => { const p = kit.person(pubs, x + s * 0.21, 0, 0.02, { coat: coats[(j * 2 + k * 3 + 1) % 8], skin: skins[(j * 2 + k) % 5], hair: locks[(j + k * 2) % 5], size: 1.1, turn: -s * 1.1 }), mug = kit.live(s > 0 ? p.armL : p.armR, s * -0.03, -0.17, 0.04); kit.disk(mug, '#f0b84a', 0.032, 0.07); kit.disk(mug, '#ffffff', 0.036, 0.022, 0, 0.07, 0); return { p, arm: s > 0 ? p.armL : p.armR } }) })
    act('asylet', nursery, {
      seconds: 11,
      cues: [[0.2, () => sound.tune('67 72', { bpm: 200, voice: 'bell', vol: 0.12 })], [2, () => sound.tune('67 67 69 69 71 71 69:2 67 67 64 64 62 62 60:2', { bpm: 330, voice: 'wood', vol: 0.13 })], [6.3, () => sound.glide(700, 260, { dur: 0.5, type: 'triangle', vol: 0.08 })], [7.6, () => { sound.tune('84 88', { bpm: 420, voice: 'glass' }); sparks.burst(nursery.localToWorld(new T.Vector3(0, 0.6, 0.8)), { n: 24, colors: ['#ffe2a0', '#ffffff', '#f0b84a'], up: 1.4 }) }], [8.2, () => sound.tune('60 64 67 64 65 62 60:2', { bpm: 300, voice: 'brass', vol: 0.07 })]],
      play(t) {
        const old = t > 0 && t < 6.6
        when.visible = t > 0.1 && t < 10.7; when.scale.setScalar(Math.max(0.01, pop(part(t, 0.1, 0.5)) * (1 - ramp(t, 10.2, 10.7)))); then.visible = old; today.visible = !old; when.scale.x *= Math.max(0.05, Math.abs(1 - 2 * part(t, 6.35, 6.85)))
        // Mothers hand over the little ones at the door, and hurry off to work.
        mothers.forEach((p, i) => { const s = i ? 1 : -1, come = part(t, 0.2 + i * 0.4, 1.3 + i * 0.4), off = part(t, 2 + i * 0.3, 3.3 + i * 0.3); p.g.visible = t > 0.2 && off < 1; p.g.scale.setScalar(1.2 * Math.max(0.01, Math.min(1, come * 6, (1 - off) * 6))); p.g.position.set(s * lerp(lerp(0.58, 0.24, come), 0.58, off), 0.03, 0.72); p.g.rotation.y = off > 0 ? s * Math.PI / 2 : come < 1 ? -s * Math.PI / 2 : 0.3; p.walk(t * 12, (come > 0 && come < 1) || off > 0 ? 0.6 : 0); p.armL.rotation.z = -2.3 * hold(t, 1.6, 1.8, 2.1, 2.3) })
        // A ring of children, singing.
        tots.forEach((p, i) => { const k = pop(part(t, 1.3 + i * 0.12, 1.7 + i * 0.12)) * (1 - ramp(t, 5.9 + i * 0.05, 6.3 + i * 0.05)), a = (i / 8) * TAU + (t - 2) * 1.1; p.g.visible = t > 1.3 && k > 0.02; p.g.scale.setScalar(0.72 * Math.max(0.01, k)); p.g.position.set(Math.cos(a) * 0.46 - 0.12, 0.03 + 0.05 * Math.abs(Math.sin(t * 8 + i)), 0.76 + Math.sin(a) * 0.24); p.g.rotation.y = Math.atan2(-Math.cos(a) * 0.52, -Math.sin(a) * 0.24); p.walk(t * 9 + i, 0.4); p.armL.rotation.z = -1.3; p.armR.rotation.z = 1.3 })
        const open = pop(part(t, 6.7, 7.2)) * (1 - ramp(t, 10, 10.6)); pubs.visible = t > 6.7 && open > 0.02; pubs.scale.setScalar(Math.max(0.01, open))
        drinkers.forEach(({ p, arm }, i) => { const toast = hold(t, 7.3, 7.6, 7.9, 8.2) + hold(t, 8.9, 9.2, 9.5, 9.8); arm.rotation.x = -1.1 - 1.1 * toast; p.head.rotation.x = -0.25 * toast; p.g.position.y = 0.03 * Math.abs(Math.sin(t * 6 + i)) })
      },
      focus: 0.22, look: [0, 0.75, 0.5],
    })

    // ---------- Teddy's: America, two streets from the bus ----------
    const b = side(0.115, -1.42), diner = kit.live(root, b.x, 0, b.z)
    diner.rotation.y = b.way - Math.PI / 2
    kit.block(diner, '#d9b98a', 1.4, 1.2, 1, 0, 0, { floors: 3, bays: 3 }); kit.box(diner, '#2c4a44', 1.42, 0.42, 0.05, 0, 0, 0.51); for (const x of [-0.42, 0.42]) kit.box(diner, kit.glow('#ffd58a', '#a9c4b8'), 0.46, 0.26, 0.05, x, 0.08, 0.53); kit.box(diner, '#c8372d', 0.22, 0.36, 0.05, 0, 0, 0.53)
    kit.sign(diner, 'TEDDY’S', 0.22, 0, 0.55, 0.56, { bg: '#c8372d', ink: '#fff3c8', font: 'italic 700 88px Georgia, serif' }); kit.halo(diner, '#ff7a5a', 1.6, 0, 0.6, 0.8, { strength: 0.4 })
    for (const x of [-0.5, 0.5]) { kit.disk(diner, '#c9ced2', 0.018, 0.2, x, 0, 0.78); kit.disk(diner, '#c8372d', 0.075, 0.05, x, 0.2, 0.78) }
    const juke = kit.live(diner, 0, 0, 0.72), chest = kit.live(juke), lit = ['#ffd24a', '#ff6a4a', '#5fe0c0'].map((c) => kit.lit(c))
    const bow = (w: number, h: number): [number, number][] => [[-w, 0], [w, 0], ...Array.from({ length: 9 }, (_, i): [number, number] => { const a = (i / 8) * Math.PI; return [Math.cos(a) * w, h - w + Math.sin(a) * w] })]
    kit.cut(chest, '#7a3f2a', bow(0.3, 0.9), 0.26); lit.forEach((m, i) => kit.cut(chest, m, bow(0.27 - i * 0.045, 0.86 - i * 0.045), 0.275 + i * 0.01)); kit.cut(chest, '#3a2430', bow(0.14, 0.73), 0.31); kit.box(chest, '#c9ced2', 0.4, 0.05, 0.32, 0, 0.32, 0); kit.box(chest, '#e9dcc0', 0.3, 0.2, 0.31, 0, 0.08, 0)
    const single = kit.live(chest, 0, 0.56, 0.17); kit.disk(single, '#17131a', 0.1, 0.015).rotation.x = Math.PI / 2; kit.disk(single, '#e8402f', 0.04, 0.02).rotation.x = Math.PI / 2; kit.box(single, '#ffffff', 0.012, 0.05, 0.02, 0, 0.012, 0.012)
    const rocker = kit.person(diner, 0, 0, 0, { coat: '#2b2430', trousers: '#33507a', hair: '#1f1a1c', size: 1.3 }), belle = kit.person(diner, 0, 0, 0, { coat: '#ff8fb4', trousers: '#f0c09a', hair: '#e0b04a', size: 1.25 })
    kit.ball(rocker.head, '#1f1a1c', 0.055, 0, 0.16, 0.05, 0.045, 0.06); kit.cone(belle.g, '#e8402f', 0.2, 0.2, 0, 0.1, 0); kit.ball(belle.head, '#e0b04a', 0.045, 0, 0.1, -0.13, 0.07, 0.045)
    const shake = kit.live(diner, 0.72, 0.02, 0.95); kit.disk(shake, '#fff3f6', 0.07, 0.24, 0, 0, 0, 0.11); kit.disk(shake, '#ff9ab8', 0.1, 0.05, 0, 0.2, 0, 0.115); kit.ball(shake, '#ffffff', 0.1, 0, 0.27, 0, 0.07); kit.ball(shake, '#e8202f', 0.035, 0, 0.36, 0); kit.rod(shake, '#e8402f', [0.03, 0.2, 0], [0.09, 0.48, 0], 0.014)
    secret('teddys', diner, {
      seconds: 9,
      cues: [[0.2, () => sound.note(88, { voice: 'glass', dur: 0.1 })], [0.6, () => sound.hiss({ from: 3000, to: 2200, dur: 0.8, vol: 0.07 })], [1.4, () => sound.tune('48 52 55 57 58 57 55 52 48 52 55 57 58 57 55 52 53 57 60 62 63 62 60 57 48 52 55 57 60:2', { bpm: 400, voice: 'wood', vol: 0.2 })], [1.4, () => sound.tune('72:2 72 75 r 76:2 r 72 75 76 79:2 76 72:2 81:2 79 77 r 75 72:3', { bpm: 400, voice: 'brass', vol: 0.06 })], [4.2, () => sparks.burst(diner.localToWorld(new T.Vector3(0, 0.9, 1)), { n: 30, colors: ['#ffd24a', '#ff8fb4', '#5fe0c0'], up: 2 })], [6.8, () => sound.glide(900, 200, { dur: 0.6, vol: 0.05 })]],
      play(t) {
        const k = pop(part(t, 0.2, 0.7)) * (1 - ramp(t, 8, 8.6)), beat = (t - 1.4) * (Math.PI / 0.3), on = hold(t, 1.4, 1.6, 7, 7.4)
        juke.visible = t > 0.2 && k > 0.02; juke.scale.setScalar(Math.max(0.01, 1.25 * k)); chest.scale.y = 1 + 0.05 * on * Math.sin(beat); chest.rotation.z = 0.05 * on * Math.sin(beat / 2); single.rotation.z = -t * 6 * on
        ;[rocker, belle].forEach((p, i) => {
          const s = i ? 1 : -1, here = pop(part(t, 1 + i * 0.2, 1.4 + i * 0.2)) * (1 - ramp(t, 7.8, 8.3)), swap = Math.PI * ramp(t, 3.6, 4.6) + Math.PI * ramp(t, 5.6, 6.6), a = swap + (i ? 0 : Math.PI)
          p.g.visible = t > 1 && here > 0.02; p.g.scale.setScalar((i ? 1.25 : 1.3) * Math.max(0.01, here)); p.g.position.set(Math.cos(a) * 0.36, 0.05 + 0.07 * on * Math.abs(Math.sin(beat / 2)), 1.12 + Math.sin(a) * 0.2)
          p.g.rotation.y = -a - Math.PI / 2 + 0.9 * s + (i ? TAU * ramp(t, 2.6, 3.4) + TAU * ramp(t, 4.8, 5.5) : 0); p.walk(beat / 2, 0.8 * on)
          p.armL.rotation.z = -1.9 * hold(t, 2.4, 2.6, 5.5, 5.7); p.armR.rotation.z = 1.9 * hold(t, 2.4, 2.6, 5.5, 5.7)
        })
        shake.visible = t > 0.8 && t < 8.4; shake.scale.setScalar(Math.max(0.01, pop(part(t, 0.8, 1.2)) * (1 - ramp(t, 7.9, 8.4)) * (1 + 0.06 * Math.sin(beat))))
      },
      focus: 0.24, look: [0, 0.6, 0.6], photo: 4.4,
    })

    kit.forest(root, 9.6, -4.9, 3.6, 10, { kind: kit.tree, size: 0.9, height: rise, skip: (x, z) => free(x, z) || [[7.9, -4], [9.3, -5.6], [10.4, -3.5], [11.6, -5]].some(([a, b]) => Math.abs(x - a) < 0.95 && Math.abs(z - b) < 0.75), seed: 6 })
    for (const [x, z] of [[-4.9, -9.3], [-7.9, -9.9], [-8.3, -8.8], [-10.1, -3.65], [-6.2, -11.6], [-1.9, 1.9], [7.9, -11.2], [0.1, 1.3], [6.2, -12.4], [2.1, -14], [3.6, -14.4], [-1.6, -13.9], [-7.5, -12.4], [9.6, -9.9], [11.5, -9.2], [-1.2, 6.4], [-3.4, 5.9], [5.2, 8.7], [-13.5, 7], [-12.1, 8.1], [-8.9, 12.4], [-6.6, 13.5], [-4.6, 14.4], [-2.4, 14.9], [8.6, 7.95], [9.2, 8.3], [12.9, 7.9], [13.4, 6.6], [13.6, -2.4], [-0.8, -12.8], [3.7, 13.3], [5.6, 13.1], [7.4, 12.9], [-14.3, -1.2], [-13.6, 0.1], [-14.7, 0.9]]) kit.tree(root, x, z, 1, 0.01)
    kit.area(root, grass, [[-12.7, 6.4], [-10.8, 6.9], [-10.9, 8.9], [-12.6, 8.4], [-13.3, 7.6]], { h: 0.02, rim })
    // The first houses of Barcode, the thin row on the other side of the tracks. Kept low, they stand nearest to the camera.
    ;([[-7.5, '#f4f1ea', 0.9], [-5.9, '#4a5262', 1.2], [-4.3, '#c9ced2', 0.8], [-2.7, '#33405a', 1.1], [-1.1, '#e6ddcc', 0.95], [0.5, '#8d8f96', 1.25]] as const).forEach(([x, c, h]) => kit.block(root, c, 0.75, h, 1.9, x, 13.3 + 0.44 * (x + 0.8) - 0.6, { floors: 3, bays: 3, turn: -0.42, roof: '#75808a', trim: c }))
  },
})

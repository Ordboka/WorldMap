import { carries } from '@/core/voyage'
import { curved, onRails, sketch } from '@/engine/lane'
import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import { map } from '@/engine/geo'
import * as vehicles from '@/locations/norway/vehicles'
import place from './location'
import { graakallen } from './tram'
import * as ships from '../../ships'

// True to the map: north is -z. Seen from the south-west, across the bend of the river, with the fjord behind.
type Spot = [lat: number, lon: number]
const at = map({ center: [63.4283, 10.3985], perKm: 14, near: 0.6, far: 0.32 })
const shore = (points: Spot[]) => points.map((p) => at(...p))
/** Everything west of the Nidelva: the city centre inside the bend, Ila and Byåsen. */
const WEST = shore([[63.4474, 10.3446], [63.4441, 10.3454], [63.4402, 10.3493], [63.4370, 10.3514], [63.4341, 10.3515], [63.4326, 10.3571], [63.4327, 10.3631], [63.4328, 10.3677], [63.4322, 10.3750], [63.4313, 10.3819], [63.4323, 10.3894], [63.4338, 10.3935], [63.4343, 10.3982], [63.4342, 10.4024], [63.4332, 10.4042], [63.4322, 10.4040], [63.4306, 10.4025], [63.4291, 10.4011], [63.4283, 10.4003], [63.4275, 10.4001], [63.4265, 10.4004], [63.4252, 10.3994], [63.4246, 10.3981], [63.4243, 10.3965], [63.4244, 10.3945], [63.4250, 10.3906], [63.4258, 10.3887], [63.4275, 10.3867], [63.4292, 10.3813], [63.4298, 10.3763], [63.4296, 10.3693], [63.4277, 10.3649], [63.4254, 10.3658], [63.4207, 10.3728], [63.4174, 10.3776], [63.4148, 10.3804], [63.4131, 10.3848], [63.4130, 10.3918], [63.4122, 10.3919], [63.4117, 10.3877], [63.4096, 10.3852], [63.4072, 10.3880], [63.4048, 10.3870], [63.4025, 10.3879], [63.3912, 10.3855], [63.3880, 10.3090], [63.4508, 10.3130]])
/** Lade, Bakklandet, Gløshaugen, and Øya, the long tongue of land inside the other bend. */
// The harbour basin of Nyhavna reaches right up to the doors of Dora: those five points are drawn by hand.
const EAST = [...shore([[63.4686, 10.4880], [63.4595, 10.4504], [63.4556, 10.4404], [63.4520, 10.4364], [63.4492, 10.4292], [63.4482, 10.4239], [63.4462, 10.4215], [63.4443, 10.4220], [63.4436, 10.4259], [63.4421, 10.4262]]), ...[[10.31, -10.21], [9.76, -9.95], [8.86, -10.33], [7.99, -10.79], [7.77, -11.5]] as [number, number][], ...shore([[63.4443, 10.4186], [63.4432, 10.4164], [63.4383, 10.4126], [63.4344, 10.4094], [63.4322, 10.4065], [63.4309, 10.4053], [63.4293, 10.4039], [63.4283, 10.4029], [63.4275, 10.4028], [63.4264, 10.4031], [63.4253, 10.4022], [63.4239, 10.4004], [63.4234, 10.3989], [63.4231, 10.3968], [63.4231, 10.3941], [63.4230, 10.3877], [63.4243, 10.3844], [63.4263, 10.3812], [63.4279, 10.3766], [63.4278, 10.3721], [63.4261, 10.3708], [63.4220, 10.3773], [63.4192, 10.3817], [63.4162, 10.3839], [63.4150, 10.3871], [63.4147, 10.3946], [63.4126, 10.3967], [63.4103, 10.3936], [63.4101, 10.3894], [63.4086, 10.3920], [63.4070, 10.3921], [63.4050, 10.3907], [63.4026, 10.3920], [63.3913, 10.3896], [63.3880, 10.4880]])]
/** Brattøra: reclaimed land between the canal and the fjord. */
const BRATTORA = shore([[63.4325, 10.3811], [63.4339, 10.3874], [63.4358, 10.3919], [63.4362, 10.3980], [63.4362, 10.4033], [63.4355, 10.4062], [63.4379, 10.4079], [63.4438, 10.4123], [63.4440, 10.4096], [63.4419, 10.4082], [63.4418, 10.4066], [63.4441, 10.4066], [63.4445, 10.4038], [63.4423, 10.4015], [63.4402, 10.3962], [63.4381, 10.3906], [63.4354, 10.3853]])
// Drawn on the map above, then nudged off the river, which is twice as wide here as it should be.
/** The Gråkallen tram: Kongens gate, Ila, up along Byåsen, and into the woods at Lian. */
const TRAM: [number, number][] = [[-4.7, -2.83], [-6.5, -2.39], [-8.4, -1.95], [-9.8, -2.3], [-11.3, -2.6], [-12.8, -2.2], [-13.9, -0.9], [-14.1, 0.9], [-13.6, 2.9], [-12.7, 5], [-11.4, 7.2], [-10.2, 9.2], [-8.9, 11], [-8, 12.8], [-8.3, 14.2], [-9.7, 14.9], [-11.5, 14.3], [-13.1, 13], [-14.5, 11.5]]
/** The railway: from Sweden in the east, past the station, over the canal at Skansen, and south past Marienborg. It stays on this side of the river all the way. */
const RAIL: [number, number][] = [[19.3, -6.2], [17.2, -7.5], [15, -8.7], [12.6, -8.7], [9.8, -7.9], [8, -7.95], [6.8, -8.4], [5.3, -9.3], [4, -9.95], [2.2, -10.45], [0.2, -10.6], [-1.6, -10.35], [-3.4, -9.5], [-5, -8.35], [-6.6, -7], [-7.9, -5.8], [-8.9, -4.6], [-10, -3.6], [-10.9, -2.75], [-11.9, -2.05], [-12.8, -1.25], [-13.35, -0.1], [-13.35, 1.2], [-12.75, 3.1], [-11.75, 5.2], [-10.5, 7.3], [-9.15, 9.2], [-7.7, 11.1], [-6.6, 12.7], [-5.8, 14.2], [-5.4, 15.6], [-5.2, 17], [-4.9, 19.4]]
const ROADS: [number, number][][] = [
  [[-5.98, -2.52], [-5.55, -0.5], [-5.8, 1.5], [-5.5, 3.4], [-4.5, 4.7], [-3.15, 5.7], [-2.85, 8.3], [-3, 10], [-2.3, 11.5], [-0.8, 13.4], [0, 15.2], [-0.5, 17.5], [-0.6, 20.1]], // Prinsens gate, Elgeseter bridge, and south past the stadium
  [[3.5, -7], [6.2, -6.2], [7.4, -6.25], [8.6, -6.75], [10.2, -6.9], [12.2, -6.8], [14.9, -6.6], [17.4, -5.6], [19.4, -4.9]], // Innherredsveien, from Bakke bridge
  [[11, -6.9], [11.2, -8.6], [11.4, -10.2], [12.5, -11.3], [14, -11.6], [15.9, -11]], // out to Lade
  [[-0.85, 13.3], [1.2, 13.05], [2.8, 12.9], [4.6, 12.45], [6.3, 12.1], [8.6, 11.3], [11.3, 9.7], [13.6, 8], [15.6, 5.2], [16.6, 2], [17.4, -1.4], [17.4, -5.6]], // round the back of Tyholt
  [[-12.8, -2.2], [-14.4, -2.4], [-16.2, -3.4], [-16.9, -6.5], [-17.1, -9.5], [-17.3, -10.9]], // along the fjord towards Byneset
]
const inside = (land: [number, number][], x: number, z: number) => land.reduce((yes, [a, b], i) => { const [c, d] = land[(i || land.length) - 1]; return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !yes : yes }, false)

export default defineScene(place, {
  view: { yaw: -28, pitch: 41, distance: 53, target: [0.6, 0, -1.2], portrait: { distance: 44, target: [0.2, 0, 3.4] } },
  outside: { water: [{ line: [[-1.9, 15.5], [-2.5, 17.6], [-2.8, 19.2], [-2.8, 20.4]], width: 1.1 }] },
  build({ kit, root, sound, sparks, secret, act, sight, every, night, locate, waters }) {
    const R = 20.5, G = 0.3, sea = kit.water('#2f7597', '#86c4cf')
    /** A piece of the scene with its own drawing: `from` on the drawing lands on `to` on the map, turned and scaled about the ground. */
    const frame = (from: [number, number], to: [number, number], turn: number, size = 1) => { const g = kit.group(root, to[0], G, to[1]); g.rotation.y = turn; g.scale.setScalar(size); return kit.group(g, -from[0], -G, -from[1]) }
    const spot = (o: T.Object3D, x: number, y: number, z: number) => o.localToWorld(new T.Vector3(x, y, z))
    locate(at.spot((x, z) => (Math.hypot(x - knoll[0], z - knoll[1]) < 1.2 ? knoll[2] : G) + 0.05))
    kit.island(root, { r: R, top: sea })
    for (const land of [WEST, EAST]) kit.area(root, '#9cc07a', land, { h: G, rim: R })
    kit.area(root, '#cfc9ba', BRATTORA, { h: G })
    kit.area(root, '#d8cfbd', [[-8.4, -3.6], [-6, -5.5], [-3.2, -7.5], [-0.2, -8.2], [2.4, -7.9], [3.4, -7.1], [3.3, -6], [2.3, -3.6], [1.3, -1.2], [0.9, 0.2], [-3, 0.1], [-6.4, 0.4], [-8.2, -0.8]], { y: G - 0.03, h: 0.06 })
    // Munkegata, from the cathedral across the square to the fish market at the canal.
    const knoll = [...at(63.4185, 10.402), 1.15]
    const STREET: [number, number][] = [at(63.4277, 10.3966), at(63.4299, 10.3954), at(63.4325, 10.394), at(63.4334, 10.3935)]
    kit.path(root, '#efe7d6', STREET, 0.7, { y: G + 0.05 })

    // ---------- the cathedral: drawn facing +z, turned so that the west front faces west ----------
    const close = frame([-2.4, -2.6], [-2.6, 2.1], -Math.PI / 2, 0.85), dom = kit.group(close, -2.4, G, -2.6), stone = '#a9b8b2', shade = '#93a49e', green = '#5f9583'
    kit.area(dom, '#86b267', [[-2.3, -3], [2.3, -3], [2.3, 2.6], [-2.3, 2.6]], { h: 0.08 })
    kit.box(dom, stone, 1.3, 1.5, 4, 0, 0.05, -0.4); kit.cut(dom, green, [[-0.72, 0], [0.72, 0], [0, 0.8]], 4.05, 0, 1.55, -0.4)
    kit.box(dom, stone, 3, 1.4, 1, 0, 0.05, -0.9); const cross = kit.cut(dom, green, [[-0.56, 0], [0.56, 0], [0, 0.72]], 3.05, 0, 1.45, -0.9); cross.rotation.y = Math.PI / 2
    kit.box(dom, stone, 1, 2.9, 1, 0, 0.05, -0.9); kit.cone(dom, green, 0.72, 2.7, 0, 2.95, -0.9, 8); kit.ball(dom, '#e2b04a', 0.07, 0, 5.7, -0.9)
    for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, -1.35], [0.45, -1.35]]) kit.cone(dom, green, 0.13, 0.7, x, 2.95, z, 6)
    kit.disk(dom, stone, 0.8, 1.35, 0, 0.05, -2.6, 0.8, 8); kit.cone(dom, green, 0.86, 0.9, 0, 1.4, -2.6, 8)
    // Tall windows round the east end, over the grave of the saint, and in the transept.
    const lancet = (p: T.Object3D, paint: string | T.Material, a: number) => { const g = kit.group(p, Math.sin(a) * 0.74, 0.32, -2.6 + Math.cos(a) * 0.74); g.rotation.y = a; for (const x of [-0.13, 0.13]) { kit.box(g, paint, 0.13, 0.62, 0.05, x); kit.cone(g, paint, 0.066, 0.12, x, 0.62, 0, 4).scale.z = 0.4 } }
    const EASTEND = [2.5, 3.5, 4.5, 5.5].map((k) => (k * TAU) / 8); for (const a of EASTEND) lancet(dom, kit.window, a)
    for (const s of [-1, 1]) for (const x of [-0.22, 0.22]) kit.box(dom, kit.window, 0.04, 0.7, 0.17, s * 1.51, 0.45, -0.9 + x)
    // The west front: rows of saints, a rose window and two broad towers.
    kit.box(dom, shade, 2.6, 1.95, 0.26, 0, 0.05, 1.72)
    for (const s of [-1, 1]) { kit.box(dom, stone, 0.78, 2.75, 0.8, s * 1.22, 0.05, 1.55); kit.cone(dom, green, 0.5, 0.42, s * 1.22, 2.8, 1.55, 4).rotation.y = Math.PI / 4; for (const [u, v] of [[-0.33, -0.33], [0.33, -0.33], [-0.33, 0.33], [0.33, 0.33]]) kit.cone(dom, stone, 0.07, 0.35, s * 1.22 + u, 2.78, 1.55 + v, 5) }
    for (const y of [0.62, 1.05]) for (let i = 0; i < 13; i++) { const x = -1.5 + i * 0.25; kit.box(dom, '#7f918b', 0.17, 0.33, 0.04, x, y, Math.abs(x) > 0.83 ? 1.95 : 1.855); kit.lathe(dom, '#c9d3cd', [[0, 0], [0.05, 0], [0.035, 0.2], [0, 0.22]], x, y + 0.02, Math.abs(x) > 0.83 ? 1.98 : 1.89, 8); kit.ball(dom, '#c9d3cd', 0.032, x, y + 0.26, Math.abs(x) > 0.83 ? 1.98 : 1.89) }
    const rose = kit.disk(dom, kit.glow('#ffb35c', '#4f6f8f'), 0.31, 0.05, 0, 1.7, 1.86); rose.rotation.x = Math.PI / 2; kit.ring(dom, '#c9d3cd', 0.33, 0.035, 0, 1.7, 1.9)
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; kit.rod(dom, '#c9d3cd', [Math.cos(a) * 0.3, 1.7 + Math.sin(a) * 0.3, 1.92], [-Math.cos(a) * 0.3, 1.7 - Math.sin(a) * 0.3, 1.92], 0.012) }
    kit.cut(dom, shade, [[-0.5, 0], [0.5, 0], [0, 0.6]], 0.26, 0, 2, 1.72)
    for (const x of [-0.6, 0, 0.6]) { kit.box(dom, '#5a3f34', 0.24, 0.42, 0.04, x, 0.05, 1.86); kit.cone(dom, '#5a3f34', 0.12, 0.13, x, 0.47, 1.86, 4) }
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kit.box(dom, kit.window, 0.05, 0.6, 0.2, s * 0.65, 0.55, 1.1 - i * 0.32 - (i > 2 ? 1.1 : 0))

    // ---------- the river, its wharves and the old bridge ----------
    const wharf = ['#b8402f', '#e2a63c', '#d98d6a', '#7f9a8c', '#e9dcc0', '#a83f33', '#c98a4a']
    // Gables to the water, on both sides. The river runs north-north-east here.
    const quay = frame([2.28, 3.4], [4.32, -2.95], Math.PI - 0.4)
    const bank = (x: number, z: number, side: number, i: number, p: T.Object3D = root, turn = 0.4) => {
      const g = kit.group(p, x, 0, z); g.rotation.y = side > 0 ? turn : turn + Math.PI // its +x is the water
      kit.house(g, wharf[i % 7], -0.63, 0, { w: 0.85, d: 1.15, h: 0.95 + 0.25 * dice(i, 2), y: G, turn: Math.PI / 2, roof: '#5b4a48', floors: 2, chimney: false })
      for (const k of [-0.3, 0, 0.3]) kit.rod(g, '#6e523b', [0, -0.1, k], [0, G + 0.1, k], 0.04)
      kit.box(g, '#8a6a4c', 0.35, 0.05, 0.85, -0.12, G + 0.05, 0)
    }
    const kaia: [number, number][] = [[1.95, -1.45], [2.33, -2.4], [2.72, -3.35], [3.12, -4.3], [3.47, -5.2]]
    kaia.forEach(([x, z], i) => bank(x, z, 1, i + 1))
    bank(2.28, 3.4, 1, 0, quay, 0)
    ;[[4.74, -3.95], [5.14, -4.9]].forEach(([x, z], i) => bank(x, z, -1, i + 4))
    const bridge = kit.group(root, 2.18, G, 0.06); bridge.rotation.y = -0.19
    kit.box(bridge, '#c9b08a', 2.4, 0.09, 0.62, 0, 0.12, 0)
    for (const z of [-0.3, 0.3]) { kit.rod(bridge, '#fff6e6', [-1.2, 0.45, z], [1.2, 0.45, z], 0.02); for (let i = 0; i < 9; i++) kit.rod(bridge, '#fff6e6', [-1.2 + i * 0.3, 0.18, z], [-1.2 + i * 0.3, 0.45, z], 0.014) }
    for (const x of [-0.75, 0.75]) { for (const z of [-0.3, 0.3]) { kit.box(bridge, '#b8402f', 0.13, 1.25, 0.13, x, 0.15, z); kit.rod(bridge, '#6e523b', [x, -0.4, z], [x, 0.15, z], 0.06) } kit.cut(bridge, '#b8402f', [[-0.42, 0], [0.42, 0], [0.3, 0.2], [0, 0.42], [-0.3, 0.2]], 0.15, x, 1.3, 0).rotation.y = Math.PI / 2; kit.box(bridge, '#fff6e6', 0.17, 0.05, 0.8, x, 1.27, 0) }

    // ---------- town and hills ----------
    const grass = ['#8fb86d', '#7aa85d', '#6a9a55']
    const hills = [
      kit.hill(root, 9.6, 1.9, 4.9, 1.5, { rim: R - 0.05, colors: grass, seed: 5, rough: 0.05 }), // Kristiansten
      kit.hill(root, 13.6, 4.8, 6, 2.3, { rim: R - 0.05, colors: grass, seed: 2, rough: 0.06 }), // Tyholt
      kit.hill(root, -17.2, 3.6, 5.6, 2.3, { rim: R - 0.05, colors: grass, seed: 9 }), // Byåsen, towards the forest
      kit.hill(root, 11.2, -13.8, 2.9, 1, { rim: R - 0.05, colors: grass, seed: 7 }), // Ladehammeren
    ], up = (x: number, z: number) => Math.max(G, ...hills.map((h) => h(x, z)))
    const dry = (x: number, z: number) => [WEST, EAST, BRATTORA].some((land) => inside(land, x, z))
    /** A curve that lies on the ground, and `over` the water on whatever bridge is there. */
    const along = (points: [number, number][], y = 0.05, over = 0.2) => { const c = new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z))), n = points.length * 8; return new T.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => { const p = c.getPoint(i / n); return p.setY(dry(p.x, p.z) ? up(p.x, p.z) + y : G + over) })) }
    const ribbon = (curve: T.Curve<T.Vector3>, width: number, color: string, lift = 0) => {
      const n = Math.round(curve.getLength() * 3), pos: number[] = [], ix: number[] = [], m = new T.BufferGeometry()
      for (let i = 0; i <= n; i++) { const p = curve.getPoint(i / n), d = curve.getTangent(i / n).setY(0).normalize(); for (const s of [-1, 1]) pos.push(p.x - (s * d.z * width) / 2, p.y + lift, p.z + (s * d.x * width) / 2); if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } }
      m.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); m.setIndex(ix); m.computeVertexNormals()
      const road = kit.mesh(root, m, color); road.userData.way = { curve, width }
      return road
    }
    const tint = ['#f0d6a2', '#e6b987', '#c9d1b8', '#e8c9b8', '#b9c7cf', '#d98d6a'], TORG = at(63.4305, 10.3951)
    const beside = (x: number, z: number, line: [number, number][]) => Math.min(...line.slice(1).map(([c, d], i) => { const [a, b] = line[i], k = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); return Math.hypot(x - a - k * (c - a), z - b - k * (d - b)) }))
    // The straight streets of 1681, in line with Munkegata.
    // Kongens gate, with the tram in it, is the wide one across; Olav Tryggvasons gate leads to Bakke bridge.
    const street2 = (v: number, u0: number, u1: number, w: number) => kit.path(root, '#efe7d6', [[TORG[0] + u0 * 0.97 + v * 0.24, TORG[1] - u0 * 0.24 + v * 0.97], [TORG[0] + u1 * 0.97 + v * 0.24, TORG[1] - u1 * 0.24 + v * 0.97]], w, { y: G + 0.045 })
    street2(0, -6.2, 3.6, 0.5); street2(-2.38, -4.6, 6.7, 0.3)
    for (let i = -7; i < 7; i++) for (let j = -5; j < 5; j++) {
      const u = (i + 0.5) * 1.24, v = (j + 0.5) * 1.12 + (j < 0 ? -0.14 : 0.14), x = TORG[0] + u * 0.97 + v * 0.24, z = TORG[1] - u * 0.24 + v * 0.97
      if (x < -8.6 || (z > -0.4 && x > -7) || Math.hypot(x - TORG[0], z - TORG[1]) < 1.55 || beside(x, z, STREET) < 0.75 || Math.hypot(x + 5.2, z + 0.8) < 1 || beside(x, z, ROADS[0]) < 0.75 || kaia.some(([a, b]) => Math.hypot(a - 0.6 - x, b - 0.2 - z) < 1.1)) continue
      if ([[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]].some(([a, b]) => !inside(WEST, x + a, z + b))) continue
      kit.block(root, tint[(i * 5 + j * 2 + 60) % 6], 0.92, z > -2.6 && x < -2.4 ? 0.5 : 0.6 + 0.5 * dice(i + 9, j + 5), 0.8, x, z, { y: G, turn: 0.24 })
    }
    kit.disk(root, '#efe7d6', 1.12, 0.06, TORG[0], G, TORG[1]) // Torvet, the market square: kept clear for Midtbyen
    // Bakklandet and Møllenberg: small wooden houses that climb the hill.
    ;[[4.6, 2.1], [4, 2.75], [4.8, 3.3], [3.7, 3.9], [4.5, 4.4], [5.6, 2.5], [6.1, -1.1], [6.95, -0.9], [7.85, -0.8], [7.1, -2.1], [8, -1.95], [8.9, -2.1], [7.75, -3.2], [8.5, -3.15], [9.4, -3.3], [8.1, -4.4], [9, -4.35], [9.9, -4.5], [8.7, -5.6], [9.6, -5.6], [10.5, -5.7]].forEach(([x, z], i) => kit.house(root, wharf[(i * 2 + 1) % 7], x, z, { w: 0.62, d: 0.72, h: 0.55, y: up(x, z) - 0.03, turn: 0.4 * (dice(i, 1) - 0.5) + (i > 8 ? 0.4 : 0) }))
    // Roads, the railway and the tram. Homes, trees and lamps keep off them.
    const lines = [...ROADS, RAIL, TRAM], roads = ROADS.map((r) => along(r)), rail = along(RAIL, 0.05, 0.05), tramway = along(TRAM)
    for (const [i, c] of roads.entries()) { ribbon(c, i > 1 ? 0.34 : 0.42, '#8f8f92'); if (i < 2) ribbon(c, 0.03, '#f4efe2', 0.012) }
    ribbon(rail, 0.24, '#a39c92', 0.003); ribbon(rail, 0.13, '#6d6a66', 0.015); ribbon(tramway, 0.2, '#b9b0a4', 0.006); ribbon(tramway, 0.11, '#77736e', 0.018)
    { const rails = curved(rail, 0.03), home: [number, number, string][] = [[0.2, -10.6, 'Trondheim']]; for (const id of ['nordland', 'jamtland']) waters(id, { lane: onRails([[rails, [0.2, -10.6], [19.3, -6.2]]], home), size: 2, far: 2 }); for (const id of ['dovre', 'roros']) waters(id, { lane: onRails([[rails, [-4.9, 19.4], [0.2, -10.6]]], home), size: 2, far: 2 }) }
    // Where the train crosses water there is a girder bridge under it. The one at Skansen can be lifted for boats.
    for (let i = 0, n = 200; i < n; i++) { const p = rail.getPoint((i + 0.5) / n); if (dry(p.x, p.z)) continue; const d = rail.getTangent((i + 0.5) / n), g = kit.group(root, p.x, 0, p.z); g.rotation.y = Math.atan2(d.x, d.z); kit.box(g, '#7d8894', 0.3, 0.1, 0.36, 0, G - 0.06, 0); for (const x of [-0.16, 0.16]) kit.box(g, '#7d8894', 0.025, 0.13, 0.36, x, G + 0.04, 0); if (i % 3 === 0) kit.box(g, '#9a958c', 0.22, G + 0.05, 0.08, 0, -0.05, 0) }
    const stay: [number, number, number][] = [[-2.6, 2.1, 3.4], [-5.2, 8.75, 1.9], [-2.1, 9.15, 0.95], [2.3, 14.9, 2.1], [12.8, 5, 1.2], [9.1, 2, 1.9], [knoll[0], knoll[1], 2.9], [8.7, -10, 2.3], [15.8, -12.9, 2.1], [-9.4, -1.8, 1.1], [-11, 12.2, 1.45], [6.6, -7.4, 1.1], [5.5, 0.8, 1.4], [13.1, -12.3, 0.8]]
    const taken: [number, number][] = [[4.6, 2.1], [4, 2.75], [4.8, 3.3], [3.7, 3.9], [4.5, 4.4], [5.6, 2.5], [6.95, -0.9], [7.85, -0.8], [8, -1.95], [8.9, -2.1], [8.5, -3.15], [9.4, -3.3], [9, -4.35], [9.9, -4.5], [9.6, -5.6], [10.5, -5.7]]
    const free = (x: number, z: number, room: number) => !stay.some(([a, b, r]) => Math.hypot(x - a, z - b) < r) && lines.every((l) => beside(x, z, l) > room)
    const paints = ['#e9dcc0', '#d98d6a', '#c9d1b8', '#e2a63c', '#f0e6d2', '#b8402f', '#9fb4bd', '#fbf6ea'], tiles = ['#5b4a48', '#6a5a58', '#8a5648', '#4d5560']
    /** A home of five parts, for where there are many. */
    const home = (x: number, z: number, turn: number, i: number, w = 0.56) => {
      const y = up(x, z), g = kit.group(root, x, y - 0.06, z), h = 0.4 + 0.12 * dice(i, 3), a = w / 2; g.rotation.y = turn
      kit.box(g, '#8f867e', w - 0.03, 0.3, 0.63, 0, -0.2, 0); kit.cut(g, paints[Math.floor(dice(i, 6) * 8)], [[-a, 0.05], [a, 0.05], [a, h], [0, h + 0.3], [-a, h]], 0.66)
      kit.cut(g, tiles[Math.floor(dice(i, 7) * 4)], [[-a - 0.07, h - 0.05], [0, h + 0.27], [a + 0.07, h - 0.05], [a + 0.07, h + 0.02], [0, h + 0.36], [-a - 0.07, h + 0.02]], 0.78)
      for (const u of [-0.13, 0.13]) kit.box(g, dice(i, u) > 0.35 ? kit.window : kit.windowOff, 0.11, 0.14, 0.685, u, h * 0.5, 0)
      kit.box(g, dice(i, 9) > 0.4 ? kit.window : kit.windowOff, w + 0.025, 0.14, 0.13, 0, h * 0.5, 0.12)
    }
    /** A part of town: rows of homes around a middle, leaving out water, roads and everything that has its own story. */
    const suburb = (x0: number, z0: number, r: number, turn: number, seed: number, flats = 0, dx = 1, dz = 1.12) => {
      for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
        const u = i * dx + 0.22 * (dice(i + seed, j) - 0.5), v = j * dz + 0.22 * (dice(i, j + seed) - 0.5), x = x0 + u * Math.cos(turn) + v * Math.sin(turn), z = z0 - u * Math.sin(turn) + v * Math.cos(turn), k = seed * 31 + i * 11 + j
        if (Math.hypot(u, v) > r || Math.hypot(x, z) > R - 0.9 || !free(x, z, 0.66) || taken.some(([a, b]) => Math.hypot(a - x, b - z) < 0.92) || [[-0.5, 0], [0.5, 0], [0, -0.5], [0, 0.5]].some(([a, b]) => !inside(WEST, x + a, z + b) && !inside(EAST, x + a, z + b))) continue
        taken.push([x, z])
        if (dice(k, 1) < flats) kit.block(root, tint[Math.abs(k) % 6], 0.62, 0.7 + 0.35 * dice(k, 2), 0.62, x, z, { y: up(x, z) - 0.05, turn, bays: 2 })
        else home(x, z, turn + (dice(k, 4) > 0.5 ? Math.PI / 2 : 0), k)
      }
    }
    suburb(12.6, -3.6, 3.7, 0.4, 1) // Rosenborg
    suburb(14.2, -9.9, 3.2, 0.1, 2, 0.35) // Lade
    suburb(18.2, -3, 2.4, 0.3, 3, 0.2) // Strindheim
    suburb(15.8, 8.6, 3.4, 0.7, 4) // Tyholt and Eberg
    suburb(6.4, 8.2, 3.1, -0.5, 5) // Singsaker
    suburb(8.2, 14.6, 3, 0.35, 6, 0.55) // Nardo and Moholt
    suburb(-15.2, -1.2, 2.2, 0.1, 7) // Ila
    suburb(-13.6, 8.6, 3, -0.6, 8, 0.1) // Byåsen
    suburb(-8.6, 17.4, 2.4, 0.1, 9)
    suburb(4.4, 17.6, 2, 0.1, 10, 0.4) // Sluppen
    // St. Olav's hospital on Øya, and Elgeseter.
    ;[[-9.6, 2.95, 0.5], [-8.85, 4.3, 0.85], [-8.15, 5.55, 0.7], [-7.35, 6.75, 1], [-6.35, 7.2, 0.75], [-0.75, 9.3, 0.55], [-1.6, 10.6, 0.6]].forEach(([x, z, h], i) => { taken.push([x, z]); kit.block(root, i < 5 ? ['#d9c7b2', '#c98f78', '#e9e4da'][i % 3] : tint[i], i < 5 ? 0.8 : 0.72, h, 0.72, x, z, { y: G, turn: i < 5 ? -1.04 : 0.1 }); if (i > 0 && i < 4) kit.box(root, kit.window, 0.16, 0.12, 0.6, x + 0.35, G + 0.42, z + 0.6).rotation.y = 0.53 })
    kit.disk(root, '#d8dde0', 0.24, 0.03, -7.35, G + 1.12, 6.75); kit.box(root, '#c8372d', 0.24, 0.035, 0.06, -7.35, G + 1.12, 6.75); kit.box(root, '#c8372d', 0.06, 0.035, 0.24, -7.35, G + 1.12, 6.75) // the helicopter lands on the roof
    // Elgeseter bridge on its thin concrete legs, and Bakke bridge.
    const span = (a: [number, number], b: [number, number], color: string) => { const g = kit.group(root, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2), n = Math.hypot(b[0] - a[0], b[1] - a[1]); g.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); kit.box(g, color, 0.62, 0.1, n, 0, G + 0.08, 0); kit.box(g, '#5d626b', 0.46, 0.016, n, 0, G + 0.18, 0); for (const k of [-0.25, 0, 0.25]) for (const x of [-0.2, 0.2]) kit.box(g, color, 0.07, G + 0.1, 0.07, x, 0, k * n) }
    span([-3.15, 5.7], [-2.85, 8.3], '#d5d0c4'); span([3.5, -7], [6.2, -6.2], '#b9b4a8')
    // Samfundet, the round red house of the students.
    const sam = kit.group(root, ...([-2.1, G, 9.15] as const)); kit.disk(sam, '#b8402f', 0.62, 0.55, 0, 0, 0, 0.62, 20); kit.disk(sam, '#8d2f25', 0.66, 0.07, 0, 0.55, 0); kit.disk(sam, '#b8402f', 0.4, 0.2, 0, 0.6, 0); kit.cone(sam, '#6d3a34', 0.44, 0.2, 0, 0.8, 0, 20)
    // The white tower of Kristiansten fortress, inside its star of walls.
    const fort = kit.group(root, 9.1, up(9.1, 2) - 0.12, 2)
    kit.area(fort, '#a7a398', Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, r = i % 2 ? 0.82 : 1.25; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number] }), { h: 0.3, soft: false }); kit.disk(fort, '#86b267', 0.75, 0.32)
    kit.box(fort, '#f4f0e6', 0.8, 0.85, 0.7, 0, 0.3, 0); for (const y of [0.55, 0.85]) for (const k of [-0.24, 0, 0.24]) { kit.box(fort, kit.window, 0.09, 0.12, 0.72, k, y, 0); kit.box(fort, kit.window, 0.82, 0.12, 0.09, 0, y, k) } const hat = kit.cone(fort, '#4d5560', 0.62, 0.34, 0, 1.15, 0, 4); hat.rotation.y = Math.PI / 4; kit.flag(fort, 0.75, 0.3, 0.45, { h: 1.1 })
    // Brattøra: the railway station, and Rockheim with its box of light on top.
    const central = carries(kit.group(root, 0.15, 0, -9.98), 'nordland'); for (const [x, w, h] of [[-1.05, 0.95, 0.5], [0, 0.75, 0.8], [1.05, 0.95, 0.5]]) kit.block(central, '#e2c79b', w, h, 0.5, x, -0.03 * x, { y: G, turn: 0.03, roof: '#8a5648' })
    kit.box(root, '#b9b2a6', 3.4, 0.06, 0.16, 0.2, G, -10.36); kit.box(root, '#b9b2a6', 3, 0.06, 0.16, 0.2, G, -10.85)
    kit.box(root, '#8b98a8', 2.6, 0.03, 0.3, 0.2, G + 0.42, -10.88); for (const x of [-0.9, 0.2, 1.3]) kit.rod(root, '#5d626b', [x, G, -10.88], [x, G + 0.42, -10.88], 0.02)
    // The coastal ship is in, at the pier behind the station.
    const coaster = carries(kit.group(root, -0.17, 0.02, -12.69), 'coast'); coaster.rotation.y = 0.33; vehicles.quay(kit, root, 0, -12.2, 0.33 + Math.PI, 2.5, 0.42, G)
    // In from the west and out past Munkholmen.
    waters('tram-trondheim', { lane: onRails([[curved(tramway)]], [[-4.7, -2.83, 'St. Olavs gate'], [-13.9, -0.9, 'Ila'], [-8.3, 14.2, 'Munkvoll'], [-14.5, 11.5, 'Lian']]), far: 1.5, hills: up })
    waters('coast', { lane: sketch([[-20, -21], [-11, -15.2], [-5.6, -13], [-3, -12.15], [-1.4, -12.32], [-0.19, -12.73, 'Trondheim', [-0.32, -0.95]], [0.75, -13.1], [1.2, -14.2], [0.8, -15.4], [-0.4, -18.6], [-3.5, -22], [-8, -27]]), size: 4.4, far: 2.8 })
    ships.liner(kit, coaster, 'hurtigruten', 3.1)
    // Solsiden: glass and brick on the old shipyard, tables in the sun, and the crane they kept. A bridge full of flowers leads there.
    for (const [x, z, c, h] of [[6.62, -6.98, '#a8553f', 0.62], [6.72, -7.75, '#d8c7a8', 0.85]] as [number, number, string, number][]) { kit.block(root, c, 0.62, h, 0.6, x, z, { y: G, turn: 0.1, lit: 0.9 }); for (const k of [-0.18, 0.18]) { kit.rod(root, '#fff6e4', [x - 0.48, G, z + k], [x - 0.48, G + 0.3, z + k], 0.012); kit.cone(root, k > 0 ? '#e8b84c' : '#d8573c', 0.15, 0.09, x - 0.48, G + 0.27, z + k, 8) } }
    const crane = kit.group(root, 7.55, G, -7.3); for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) kit.rod(crane, '#3f78b0', [x * 1.3, 0, z * 1.3], [x * 0.6, 0.85, z * 0.6], 0.025); kit.box(crane, '#e9e4da', 0.26, 0.2, 0.22, 0, 0.85, 0); for (const z of [-0.05, 0.05]) kit.rod(crane, '#3f78b0', [0, 1, z], [-0.75, 1.75, z * 0.4], 0.022); kit.rod(crane, '#33394a', [-0.74, 1.74, 0], [-0.74, 1.1, 0], 0.01)
    span([4.05, -8.85], [6.3, -8], '#c9a26a'); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) kit.ball(root, ['#ff6f91', '#ffd24a', '#f4efe2', '#e4553d'][(i + s + 4) % 4], 0.075, 4.2 + i * 0.245 + s * 0.1, G + 0.27, -8.79 + i * 0.0925 - s * 0.26)
    // Gløshaugen: a level plot on top of its own hill, above the river.
    kit.disk(root, '#7aa85d', 2.6, knoll[2] - G + 0.05, knoll[0], G - 0.05, knoll[1], 1.4)
    kit.disk(root, '#8fb86d', 1.36, 0.02, knoll[0], knoll[2], knoll[1])
    for (const [a, d] of [[0.2, 1.75], [2.8, 1.95], [4.7, 1.85], [5.6, 1.8]]) kit.tree(root, knoll[0] + Math.cos(a) * d, knoll[1] + Math.sin(a) * d, 0.6, G + (knoll[2] - G) * (2.6 - d) / 1.2 - 0.05)
    const off = (x: number, z: number) => Math.hypot(x, z) > R - 0.5 || !free(x, z, 0.36) || taken.some(([a, b]) => Math.hypot(a - x, b - z) < 0.6)
    const wet = (x: number, z: number) => off(x, z) || [[-0.35, 0], [0.35, 0], [0, -0.35], [0, 0.35]].some(([a, b]) => !inside(WEST, x + a, z + b) && !inside(EAST, x + a, z + b))
    kit.forest(root, 14, 4.6, 5.4, 64, { height: up, size: 0.8, skip: (x, z) => wet(x, z) || x < 11, seed: 3 })
    kit.forest(root, -17.2, 4.4, 5, 110, { height: up, size: 0.9, skip: wet, seed: 4 })
    kit.forest(root, 11.4, -14, 2.9, 44, { height: up, size: 0.75, skip: wet, seed: 8 })
    kit.forest(root, -11.5, 13.4, 5, 90, { height: up, size: 0.75, skip: wet, seed: 11 }) // Bymarka, the forest that comes down to the last tram stop
    kit.forest(root, 12.2, 13, 3.4, 70, { height: up, size: 0.75, skip: wet, seed: 6 }) // Estenstadmarka, the forest in the south-east
    // Leaves between the houses and along the river.
    for (const [x, z, r, n, seed] of [[12, -3.5, 5, 40, 21], [6.5, 7.5, 4.5, 46, 22], [15, -9, 4.5, 34, 23], [-14, -1, 3, 14, 24], [6.5, 15, 5, 40, 25], [9.2, 2, 3.4, 26, 26], [-8.5, 4.6, 3.6, 34, 27], [0, 17, 2.4, 16, 28], [15.8, -13, 2.6, 26, 29]]) kit.forest(root, x, z, r, n, { height: up, kind: kit.tree, size: 0.62, seed, skip: (a, b) => wet(a, b) || kaia.some(([c, d]) => Math.hypot(a - c, b - d) < 1) || Math.hypot(a - 6.6, b + 4.4) < 2.4 })
    for (const [x, z] of [[-5.9, 4.1], [0.2, 4.6], [-7.3, 1.6], [3.5, 5.2], [2.7, 6.4], [4.1, 5.8]]) kit.tree(root, x, z, 0.8, G)
    for (const [x, z] of [[-3.15, -2.15], [-1.2, -4.3], [-1, 0.2], [-6, 1.2], [0.9, -0.5], [3.7, 1.05], [-2.4, 0.2], [-3.5, -7.2]]) kit.lamp(root, x, z, G)
    ;['#d8573c', '#3b7ea1', '#e9b23b', '#6f9e5b'].forEach((c, i) => kit.person(root, [-1.7, -3.1, -2.1, -3.9][i], G + 0.05, [-2.2, -4.7, -0.7, -7.6][i], { coat: c, turn: i * 1.8, size: 0.95 }))
    const boats = [kit.boat(root, -5, -11.6, { len: 1.2, color: '#c8372d', turn: 2.4 }), kit.boat(root, 1.5, -16.6, { len: 1.1, turn: 0.4 }), kit.boat(root, -0.6, 7, { len: 0.8, color: '#e2a63c', turn: 0.2 })]
    every((t) => boats.forEach((b, i) => { b.position.y = 0.03 * Math.sin(t * 1.4 + i); b.rotation.x = 0.05 * Math.sin(t + i) }))

    // The Archbishop's Palace: a low courtyard of stone between the cathedral and the river.
    const court = kit.group(root, -1.75, G, 4.75); court.rotation.y = 0.12
    for (const [x, z, w, turn] of [[0, 0, 1.7, Math.PI / 2], [0.68, 0.42, 0.75, 0]]) { const g = kit.group(court, x, 0, z); g.rotation.y = turn; kit.house(g, turn ? '#e4d8c2' : '#a99a88', 0, 0, { w: 0.42, d: w, h: 0.36, roof: '#8d4f3d', chimney: false, door: false }) }

    // ---------- everyday life: the train, the cars, people on the streets ----------
    /** Drives along a curve and shrinks away at the ends, where the map stops. `lane` keeps to the right. */
    const drive = (o: T.Object3D, curve: T.Curve<T.Vector3>, k: number, size: number, lane = 0, back = false, fade = 0.03) => {
      const u = Math.min(1, Math.max(0, back ? 1 - k : k)), p = curve.getPoint(u), d = curve.getTangent(u).multiplyScalar(back ? -1 : 1)
      o.position.set(p.x - d.z * lane, p.y, p.z + d.x * lane); o.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(Math.max(-1, Math.min(1, d.y)))); o.rotation.order = 'YXZ'
      o.scale.setScalar(Math.max(0.01, size * Math.min(1, k / fade, (1 - k) / fade))); o.visible = k > 0 && k < 1
    }
    const train = vehicles.turns(kit, root, every, 3, (['dovre', 'trondelag', 'roros'] as const).map((name) => vehicles.consist(kit, name, { len: 0.64, h: 0.18, w: 0.19 }))), north = [0, 1, 2].map((i) => (i % 2 ? vehicles.railcar : vehicles.engine)(kit, kit.live(root), 'nordland', { len: 0.64, h: 0.18, w: 0.19 })), LENGTH = rail.getLength(), RUN_TIME = 26
    const traffic = [[0, '#d8573c', 0.055, 0.1], [0, '#3b7ea1', 0.05, 0.6], [1, '#f4efe2', 0.06, 0.3], [1, '#6f9e5b', 0.05, 0.8], [3, '#e9b23b', 0.05, 0.2], [3, '#c9ccd2', 0.045, 0.7], [4, '#7a5aa8', 0.08, 0.5]].map(([road, c, speed, at], i) => ({ car: kit.car(root, c as string), curve: roads[road as number], speed: speed as number, at: at as number, back: i % 2 === 1 }))
    every((t) => {
      // One train every 40 seconds, in turn from each side: first the one to and from Bodø, then one to Oslo, a local one or one to Røros.
      const lap = Math.floor(t / 40), k = (t % 40) / RUN_TIME
      const far = Math.floor(lap / 2) % 2 === 0; for (const c of far ? train : north) c.visible = false
      ;(far ? north : train).forEach((c, i) => drive(c, rail, k - (i * 0.66) / LENGTH, 0.95, 0, lap % 2 === 1, 0.025))
      for (const { car, curve, speed, at, back } of traffic) drive(car, curve, (t * speed * 0.5 + at) % 1, 0.52, 0.09, back)
    })

    // ---------- the tram that came back ----------
    const depot = carries(kit.live(root), 'tram-trondheim'), cars = [0, 1].map((i) => { const g = kit.live(depot); graakallen(kit, g, i); return g })
    const stopAt = Array.from({ length: 201 }, (_, i) => i / 500).reduce((a, b) => (Math.abs(tramway.getPoint(a).x + 9.35) < Math.abs(tramway.getPoint(b).x + 9.35) ? a : b)), stopped = tramway.getPoint(stopAt), way = tramway.getTangent(stopAt), TL = tramway.getLength()
    const halt = kit.live(root, stopped.x, stopped.y - 0.05, stopped.z); halt.rotation.y = Math.atan2(-way.z, way.x) + Math.PI // its +x runs back to town, its +z is towards the river
    halt.rotation.y += Math.cos(halt.rotation.y) < 0 ? Math.PI : 0
    kit.box(halt, '#cfc9ba', 1.3, 0.07, 0.26, 0, 0, -0.32); kit.box(halt, '#5f7f8a', 0.5, 0.03, 0.22, -0.2, 0.44, -0.36); for (const x of [-0.42, 0.02]) kit.rod(halt, '#33394a', [x, 0.05, -0.42], [x, 0.44, -0.42], 0.014); kit.rod(halt, '#33394a', [0.5, 0, -0.34], [0.5, 0.6, -0.34], 0.014); kit.sign(halt, 'LIAN', 0.13, 0.5, 0.58, -0.32, { bg: '#2f7a5f', ink: '#ffffff' })
    const gate2 = kit.live(halt, -0.98, 0, 0.2), bar = kit.live(gate2, 0, 0.36, 0); kit.rod(gate2, '#5d626b', [0, 0, 0], [0, 0.4, 0], 0.03); for (let i = 0; i < 5; i++) kit.box(bar, i % 2 ? '#ffffff' : '#c8372d', 0.05, 0.05, 0.12, 0, -0.025, -0.06 - i * 0.12)
    const no1988 = kit.live(halt, -0.98, 0.86, 0.1); kit.box(no1988, '#c8372d', 0.62, 0.3, 0.03, 0, -0.15, -0.02); kit.sign(no1988, '1988', 0.24, 0, 0, 0.002, { bg: '#fff6df', ink: '#c8372d' })
    const weeds = Array.from({ length: 13 }, (_, i) => { const g = kit.live(halt, -0.9 + i * 0.16, 0.05, 0.16 * (dice(i, 2) - 0.5) + 0.22 * (i % 2)); kit.rod(g, '#4f8a45', [0, 0, 0], [0, 0.16, 0], 0.013); kit.ball(g, ['#ffd24a', '#ff8fb4', '#ffffff'][i % 3], 0.045, 0, 0.18, 0, 0.035); return g })
    const clerk = kit.person(halt, 0, 0, 0, { coat: '#4a4d57', trousers: '#33394a', hair: '#cfc6b8', size: 1.05 }), friends = [['#d8573c', '#6d4630', '#ffd24a'], ['#3b7ea1', '#e0b04a', '#ffffff'], ['#6f9e5b', '#2b2024', '#d8573c'], ['#8a5a9e', '#c9762f', '#4bb7d8']].map(([coat, hair, hat]) => { const p = kit.person(halt, 0, 0, 0, { coat, hair, hat, size: 1.1 }), h = kit.live(p.armR, 0.03, -0.15, 0.02); kit.rod(h, '#7a5a42', [0, 0, 0], [0, 0, 0.22], 0.012); kit.box(h, '#5d626b', 0.05, 0.11, 0.05, 0, -0.055, 0.22); return { p, h } })
    let acting = false
    const roll = (u: number, back: boolean) => cars.forEach((c, i) => { const v = Math.min(1, Math.max(0, u + ((back ? 1 : -1) * i * 0.52) / TL)), q = tramway.getPoint(v), d = tramway.getTangent(v).multiplyScalar(back ? -1 : 1); c.position.copy(q); c.rotation.order = 'YXZ'; c.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(Math.max(-1, Math.min(1, d.y)))) })
    every((t) => { if (acting) return; const u = (t * 0.021) % 2, there = u < 1, k = there ? u : u - 1, eased = lerp(k, smooth(k), 0.6); roll(0.03 + 0.94 * (there ? eased : 1 - eased), !there) })
    act('tram', halt, {
      seconds: 12,
      cues: [
        [0.2, () => { sound.note(79, { voice: 'bell', dur: 0.5 }); sound.note(79, { voice: 'bell', dur: 0.5, delay: 0.25 }) }], [1.9, () => { sound.note(36, { voice: 'wood', dur: 0.3, vol: 0.3 }); sound.tune('60:.7 56:.7 53:2', { bpm: 150, voice: 'brass', vol: 0.07 }) }],
        ...[4.6, 5, 5.4, 5.8, 6.2, 6.6].map((at, i): [number, () => void] => [at, () => { sound.note(84 + (i % 2) * 3, { voice: 'bell', dur: 0.12, vol: 0.09 }); sound.note(43, { voice: 'wood', dur: 0.1, vol: 0.16 }) }]),
        [7.4, () => { sound.glide(300, 900, { dur: 0.35 }); sparks.burst(spot(halt, -0.98, 0.5, 0.1), { n: 22 }) }], [8, () => { sound.note(79, { voice: 'bell', dur: 0.5 }); sound.note(79, { voice: 'bell', dur: 0.5, delay: 0.22 }) }], [8.5, () => { sound.tune('67:.5 72:.5 76:.5 79 76:.5 79:2', { bpm: 230, voice: 'brass', vol: 0.09 }); sparks.burst(spot(halt, 0, 0.7, 0.2), { n: 40, up: 2.2 }) }],
      ],
      play(t) {
        acting = t > 0
        const shut = hold(t, 1.4, 1.9, 7.3, 7.5), flown = ramp(t, 7.3, 8), dist = 1.3 / TL
        if (acting) roll(stopAt + lerp(-dist * 1.6, 0.15 / TL, ramp(t, 0, 1.5)) + (dist * 4.5) * ramp(t, 8.1, 11.6), false)
        gate2.visible = no1988.visible = shut > 0.01; bar.rotation.x = 1.4 * (1 - shut); no1988.position.set(-0.98 - 0.7 * flown, 0.86 + 1.1 * hop(flown, 0, 1), 0.1); no1988.scale.setScalar(Math.max(0.01, pop(part(t, 1.8, 2.2)) * (1 - part(t, 7.7, 8)))); no1988.rotation.z = flown * 5
        weeds.forEach((w, i) => { const k = pop(part(t, 2.3 + i * 0.09, 2.8 + i * 0.09)) * (1 - part(t, 4.6 + i * 0.15, 4.9 + i * 0.15)); w.visible = t > 2.3 + i * 0.09 && k > 0.02; w.scale.setScalar(Math.max(0.01, k * 1.2)) })
        const seen = hold(t, 0.2, 0.6, 2.9, 3.5); clerk.g.visible = seen > 0.01; clerk.g.scale.setScalar(1.05 * Math.max(0.01, seen)); clerk.g.position.set(-0.8 - 0.8 * ramp(t, 2.3, 3.5), 0, 0.36); clerk.g.rotation.y = t < 2.3 ? -0.6 : -Math.PI / 2; clerk.walk(t * 9, t > 2.3 ? 0.6 : 0); clerk.armR.rotation.x = -2.2 * hold(t, 1.1, 1.4, 1.8, 2.1)
        const work = hold(t, 4.4, 4.6, 6.8, 7), joy = hold(t, 7.5, 7.8, 11, 11.5)
        friends.forEach(({ p, h }, i) => {
          const a = part(t, 3.3 + i * 0.2, 4.4 + i * 0.1), k = Math.min(1, a * 5) * (1 - part(t, 11.4, 11.9)); p.g.visible = k > 0.01; p.g.scale.setScalar(1.1 * Math.max(0.01, k))
          p.g.position.set(lerp(1.3, -0.62 + i * 0.4, a), 0.16 * joy * Math.abs(Math.sin(t * 8 + i)), 0.42 + 0.1 * (i % 2)); p.g.rotation.y = a < 1 ? -Math.PI / 2 : lerp(Math.PI, 0.2 + 0.3 * i, joy); p.walk(t * 12, a > 0 && a < 1 ? 0.7 : 0)
          p.g.rotation.x = 0.35 * work; h.visible = joy < 0.1; p.armR.rotation.x = work ? -1.5 + 0.9 * Math.sin(t * 15.7 + i * 1.5) : 0; p.armL.rotation.z = -2.5 * joy; p.armR.rotation.z = 2.5 * joy
        })
      },
      focus: 0.18, look: [-0.1, 0.35, 0.1],
    })

    // ---------- Rockheim: a flour store with a box of light on its head ----------
    const rocks = kit.live(root, 2.35, G, -11.75), SONGS = [['#ff8fb4', '#ffd24a'], ['#ff7a2a', '#7a3fa0'], ['#3fb8e8', '#ff3f8f'], ['#e4e8ee', '#c8372d'], ['#4be08a', '#2f55e8']]
    rocks.rotation.y = -0.45
    kit.box(rocks, '#ded6c4', 1.35, 0.62, 0.72); kit.box(rocks, '#c9bfa9', 1.4, 0.05, 0.77, 0, 0.58, 0); for (const y of [0.12, 0.36]) for (let i = 0; i < 6; i++) kit.box(rocks, kit.window, 0.1, 0.12, 0.745, -0.54 + i * 0.216, y, 0); kit.box(rocks, '#5a3f34', 0.2, 0.2, 0.02, 0, 0, 0.37); kit.box(rocks, '#5d626b', 1.0, 0.1, 0.6, 0, 0.62, 0)
    kit.box(rocks, '#2b2a33', 1.62, 0.44, 0.98, 0, 0.7, 0.06); kit.sign(rocks, 'ROCKHEIM', 0.13, 0, 0.36, 0.392, { bg: '#ded6c4', ink: '#c8372d', font: '900 84px Arial, sans-serif' })
    // Four sides of little lamps, two rows high.
    const jarred = Array.from({ length: 6 }, () => new T.MeshStandardMaterial({ color: '#c8553d', emissive: '#ff5fa0', emissiveIntensity: 0.25, roughness: 0.4 }))
    for (const y of [0.73, 0.93]) { for (let i = 0; i < 8; i++) { const x = -0.7 + i * 0.2; kit.box(rocks, jarred[(i * 5 + (y > 0.9 ? 2 : 0)) % 6], 0.18, 0.18, 1.0, x, y, 0.06) } for (let i = 0; i < 5; i++) kit.box(rocks, jarred[(i * 5 + (y > 0.9 ? 1 : 3)) % 6], 1.64, 0.18, 0.17, 0, y, -0.32 + i * 0.19) }
    kit.halo(rocks, '#ff6fa8', 3, 0, 0.9, 0.3, { strength: 0.4 })
    const fanOf = kit.person(rocks, 0, 0, 0, { coat: '#2f6fa8', hair: '#d9b26a', size: 1.1 }), mobile = kit.live(fanOf.armR, 0.03, -0.17, 0); kit.box(mobile, kit.lit('#d9f2ff'), 0.06, 0.1, 0.015)
    const rockers = [0, 1, 2].map((i) => { const p = kit.person(rocks, 0, 0, 0, { coat: ['#241f2b', '#c8372d', '#241f2b'][i], trousers: ['#33394a', '#f4efe2', '#7a2f8f'][i], hair: ['#2b2024', '#e8c65a', '#a8562e'][i], size: 1.15 }), hair = ['#2b2024', '#e8c65a', '#a8562e'][i]
      if (i === 0) kit.ball(p.head, hair, 0.05, 0, 0.17, 0.05, 0.05, 0.08) // a quiff, long hair, and whatever the 1980s was
      else for (let k = 0; k < 7; k++) { const a = Math.PI * (0.95 + k * 0.183); if (i === 1) kit.rod(p.head, hair, [Math.cos(a) * 0.07, 0.12, Math.sin(a) * 0.06], [Math.cos(a) * 0.09, -0.08, Math.sin(a) * 0.08], 0.024); else kit.ball(p.head, hair, 0.06, Math.cos(a) * 0.1, 0.12, Math.sin(a) * 0.06) }
      const guitar = kit.live(p.g, 0.02, 0.24, 0.12); kit.ball(guitar, SONGS[i][0], 0.08, 0, 0, 0, 0.07, 0.022); kit.ball(guitar, SONGS[i][0], 0.055, 0.075, 0.03, 0, 0.055, 0.022); kit.rod(guitar, '#6d4630', [0.08, 0.03, 0.01], [0.34, 0.14, 0.01], 0.013); return p })
    const SETS = [1.6, 4.4, 7.2]
    act('rockheim', rocks, {
      seconds: 11,
      cues: [
        [1.1, () => sound.tune('91:.4 96', { bpm: 300, voice: 'glass', vol: 0.08 })],
        [SETS[0], () => { sound.tune('48:.5 52:.5 55:.5 57:.5 58:.5 57:.5 55:.5 52:.5 48:.5 52:.5 55:.5 60', { bpm: 270, voice: 'wood', vol: 0.2 }); sound.tune('72 72:.5 75:.5 76 72', { bpm: 170, vol: 0.09 }) }],
        [SETS[1], () => { sound.tune('45 48 50 45:.7 48:.7 51:.5 50', { bpm: 175, voice: 'brass', vol: 0.12 }); sound.tune('33 r 33 r 33 r 33', { bpm: 175, voice: 'wood', vol: 0.25 }) }],
        [SETS[2], () => { sound.tune('69:.5 76:.5 74:.5 76:.5 81:.5 76:.5 74:.5 76:.5 79:.5 76:.5 74:.5 76:.5 81', { bpm: 280, voice: 'glass', vol: 0.09 }); sound.tune('45 45 41 43', { bpm: 140, voice: 'brass', vol: 0.09 }) }],
        [10, () => { sound.note(45, { voice: 'brass', dur: 1, vol: 0.12 }); sound.note(52, { voice: 'brass', dur: 1, vol: 0.12 }); sparks.burst(spot(rocks, 0, 1.6, 0.1), { n: 44, colors: ['#ff8fb4', '#ffd24a', '#3fb8e8'] }) }],
      ],
      play(t) {
        const n = SETS.filter((a) => t >= a).length, song = SONGS[Math.max(0, n - 1)], loud = hold(t, 1.4, 1.7, 10, 10.8)
        // Somebody on the ground plays with the lamps from a phone.
        const here = hold(t, 0.1, 0.5, 10.3, 10.9); fanOf.g.visible = here > 0.01; fanOf.g.scale.setScalar(1.1 * Math.max(0.01, here)); fanOf.g.position.set(-0.6, 0, 1.05); fanOf.g.rotation.y = Math.PI - 0.5; fanOf.armR.rotation.x = -2.3 * hold(t, 0.7, 1.1, 9.8, 10.2); fanOf.g.position.y = 0.05 * loud * Math.abs(Math.sin(t * 9))
        jarred.forEach((m, i) => { const on = 0.5 + 0.5 * Math.sin(t * 9 + i * 2.1); m.color.set(loud > 0.5 ? song[i % 2] : '#c8553d'); m.emissive.set(loud > 0.5 ? song[i % 2] : '#ff5fa0'); m.emissiveIntensity = lerp(0.25 + 0.6 * night(), 0.15 + 1.1 * on, loud) })
        rockers.forEach((p, i) => { const k = pop(part(t, SETS[i], SETS[i] + 0.35)) * (1 - ramp(t, (SETS[i + 1] ?? 10.6) - 0.25, SETS[i + 1] ?? 10.6)); p.g.visible = t > SETS[i] && k > 0.02; p.g.scale.setScalar(Math.max(0.01, 1.2 * k)); p.g.position.set(-0.1 + 0.35 * Math.sin((t - SETS[i]) * 2.2), 1.14 + 0.09 * Math.abs(Math.sin(t * [11, 6, 9][i])), 0.15); p.g.rotation.y = 0.3 * Math.sin(t * 3); p.head.rotation.x = i === 1 ? 0.55 * Math.sin(t * 12) : 0.1 * Math.sin(t * 10); p.armR.rotation.x = -1 + 0.5 * Math.sin(t * 19); p.armL.rotation.set(-1.3, 0, 0.9); p.legR.rotation.x = i === 2 ? -0.9 * Math.abs(Math.sin(t * 4.5)) : 0 })
      },
      idle(t) { jarred.forEach((m, i) => (m.emissiveIntensity = 0.2 + 0.1 * Math.sin(t * 0.8 + i * 1.7) + 0.75 * night())) },
      focus: 0.17, look: [0, 0.95, 0.3],
    })

    // ---------- Ringve: the lady who would not take no for an answer ----------
    const manor = kit.live(root, 15.8, up(15.8, -12.9), -13.1); manor.rotation.y = -0.5
    kit.disk(manor, '#8fc46f', 1.75, 0.03); kit.path(manor, '#e6dcc4', [[-1.7, 0.95], [-0.6, 0.8], [0.5, 0.75], [1.2, 0.5]], 0.36, { y: 0.045 })
    kit.house(manor, '#fbf6ea', 0.2, -0.55, { w: 0.7, d: 1.5, h: 0.55, turn: Math.PI / 2, floors: 2, roof: '#4d5560', chimney: true, door: false }); kit.box(manor, '#d9a94a', 1.56, 0.05, 0.75, 0.2, 0.3, -0.55); kit.box(manor, '#5f7f5a', 0.17, 0.27, 0.04, 0.2, 0.03, -0.18); kit.cut(manor, '#fbf6ea', [[-0.2, 0], [0.2, 0], [0, 0.18]], 0.14, 0.2, 0.33, -0.16)
    for (const x of [-0.85, 1.25]) kit.tree(manor, x, -0.75, 0.75); for (let i = 0; i < 16; i++) kit.ball(manor, ['#ff8fb4', '#ffd24a', '#b98ae0', '#ffffff'][i % 4], 0.055, 0.2 + 0.36 * Math.cos((i / 16) * TAU) * (i % 2 ? 1 : 0.55), 0.06, 1.25 + 0.24 * Math.sin((i / 16) * TAU) * (i % 2 ? 1 : 0.55)) // the botanical garden
    const haul = kit.live(manor), wagon = kit.live(haul), wood2 = '#8a5a38'
    kit.box(wagon, wood2, 0.8, 0.05, 0.36, 0, 0.14, 0); kit.rod(wagon, wood2, [-0.4, 0.16, 0], [-0.75, 0.3, 0], 0.016); for (const x of [-0.26, 0.26]) for (const z of [-0.2, 0.2]) kit.disk(wagon, '#33394a', 0.1, 0.03, x, 0.1, z - 0.015, 0.1, 12).rotation.x = Math.PI / 2
    const spinet = kit.live(haul), harp = kit.live(haul), fiddle = kit.live(haul), horn = kit.live(haul), lid = kit.live(spinet, 0, 0.27, -0.14)
    kit.area(spinet, '#2f7a6a', [[-0.26, 0.14], [-0.26, -0.14], [0.08, -0.14], [0.3, 0.06], [0.3, 0.14]], { y: 0.17, h: 0.1, soft: false }); kit.box(spinet, '#fff6e4', 0.4, 0.015, 0.05, 0, 0.23, 0.15); for (const [x, z] of [[-0.22, 0.1], [0.24, 0.1], [-0.2, -0.1]]) kit.rod(spinet, '#e2b04a', [x, 0, z], [x, 0.18, z], 0.014); kit.area(lid, '#e2b04a', [[-0.26, 0.28], [-0.26, 0], [0.08, 0], [0.3, 0.2], [0.3, 0.28]], { h: 0.015, soft: false })
    kit.tube(harp, '#e2b04a', [[-0.1, 0, 0], [0.12, 0.28, 0], [0.15, 0.5, 0], [0, 0.45, 0], [-0.13, 0.52, 0], [-0.14, 0.2, 0], [-0.1, 0, 0]], 0.022); for (let i = 0; i < 5; i++) kit.rod(harp, '#ffffff', [-0.09 + i * 0.045, 0.06 + i * 0.05, 0], [-0.09 + i * 0.045, 0.46, 0], 0.005)
    kit.ball(fiddle, '#b5652a', 0.075, 0, 0.09, 0, 0.09, 0.03); kit.ball(fiddle, '#b5652a', 0.055, 0, 0.2, 0, 0.065, 0.028); kit.rod(fiddle, '#4a3830', [0, 0.22, 0.01], [0, 0.42, 0.01], 0.014)
    kit.tube(horn, '#e2b04a', [[0, 0.32, 0], [0, 0.12, 0], [0.08, 0.04, 0], [0.15, 0.12, 0], [0.13, 0.28, 0]], 0.018); kit.cone(horn, '#e2b04a', 0.09, 0.12, 0.13, 0.4, 0, 12).rotation.x = Math.PI
    const victoria = kit.person(haul, 0, 0, 0, { coat: '#7a2f5a', trousers: '#7a2f5a', hair: '#2b2024', size: 1.2 }), dealer = kit.person(haul, 0, 0, 0, { coat: '#33405a', trousers: '#8a7a6a', hair: '#cfc6b8', size: 1.15 }), baton = kit.live(victoria.armR, 0.03, -0.16, 0); kit.cone(victoria.g, '#7a2f5a', 0.14, 0.26); kit.ball(victoria.g, '#f4efe2', 0.05, 0, 0.35, 0.05, 0.025); kit.disk(victoria.head, '#7a2f5a', 0.12, 0.02, 0, 0.14, 0); kit.disk(victoria.head, '#7a2f5a', 0.07, 0.06, 0, 0.15, 0); kit.rod(baton, '#ffffff', [0, 0, 0], [0, -0.05, 0.2], 0.008)
    const band = [spinet, harp, fiddle, horn], seats: [number, number][] = [[-0.18, 0.55], [0.42, 0.4], [0.74, 0.62], [1.02, 0.42]], load: [number, number][] = [[-0.02, 0], [0.28, -0.02], [-0.32, 0.06], [0.14, 0.13]]
    act('ringve', haul, {
      seconds: 12,
      cues: [
        [0.2, () => { for (let i = 0; i < 9; i++) sound.note(40 + (i % 2) * 4, { delay: i * 0.27, voice: 'wood', dur: 0.08, vol: 0.13 }) }], [1.6, () => sound.tune('72:.5 71:.5 70:.5 69', { bpm: 260, voice: 'brass', vol: 0.06 })],
        ...band.map((_, i): [number, () => void] => [3.2 + i * 0.35, () => sound.glide(300 + i * 90, 700 + i * 120, { dur: 0.3, vol: 0.06 })]),
        [5.2, () => { sound.tune('72:.5 76:.5 79:.5 84:.5 83:.5 79:.5 74:.5 79:.5 77:.5 81:.5 84:.5 81:.5 79:.5 76:.5 74:.5 71:.5 72:2', { bpm: 230, voice: 'glass', vol: 0.12 }); sound.tune('48 55 47 55 53 57 55 43 48:2', { bpm: 115, voice: 'wood', vol: 0.14 }); sound.tune('64:2 62:2 60:2 62 59 60:2', { bpm: 115, voice: 'organ', vol: 0.05 }) }],
        [9.6, () => { sound.tune('84:.5 88:.5 91', { bpm: 260, voice: 'bell', vol: 0.1 }); sparks.burst(spot(haul, 0.4, 0.8, 0.5), { n: 30, colors: ['#ff8fb4', '#ffd24a', '#b98ae0', '#ffffff'] }) }],
      ],
      play(t) {
        haul.visible = t > 0
        const come = ramp(t, 0.1, 2.8), size = Math.min(1, part(t, 0, 0.3)) * (1 - part(t, 11.4, 11.9)), cx = lerp(-1.75, -0.75, come)
        wagon.position.set(cx - 0.05, 0.05, 0.85); wagon.rotation.y = Math.PI; wagon.scale.setScalar(Math.max(0.01, size)); wagon.rotation.z = 0.03 * Math.sin(t * 22) * (1 - come)
        const play = hold(t, 5, 5.3, 9.3, 9.6)
        band.forEach((b, i) => {
          const a = 3.2 + i * 0.35, k = part(t, a, a + 0.7), off = part(t, 10.2 + i * 0.2, 10.8 + i * 0.2), [sx, sz] = seats[i], [lx, lz] = load[i]
          b.position.set(lerp(lerp(cx + lx, sx, k), 0.2, off), lerp(0.24, 0.05, k) + 0.6 * hop(k, 0, 1) + 0.35 * hop(off, 0, 1) + 0.07 * play * Math.abs(Math.sin(t * 7.2 + i * 0.9)), lerp(lerp(0.85 + lz, sz, k), -0.15, off))
          b.rotation.set(0, lerp(0.1, [0.25, -0.2, 0, -0.3][i], k), (i ? 0.16 : 0.05) * play * Math.sin(t * 7.2 + i) + TAU * (i > 1 ? k : 0)); b.scale.setScalar(Math.max(0.01, 1.05 * Math.min(1, part(t, 0, 0.3)) * (1 - part(off, 0.75, 1))))
        })
        lid.rotation.x = -0.9 * ramp(t, 4.6, 5) * (1 - ramp(t, 9.6, 10)) - 0.12 * play * Math.sin(t * 7)
        const up2 = ramp(t, 2.8, 4.6); victoria.g.position.set(lerp(cx + 0.75, 0.42, up2), 0.05, lerp(0.85, 1.05, up2)); victoria.g.rotation.y = t < 2.8 ? Math.PI / 2 : lerp(Math.PI / 2, lerp(Math.PI, 0.2, ramp(t, 9.4, 9.7)), up2); victoria.walk(t * 11, t < 4.6 ? 0.5 : 0); victoria.g.scale.setScalar(Math.max(0.01, 1.2 * size))
        baton.visible = play > 0.1; if (t < 2.8) victoria.armL.rotation.x = 0.9; else victoria.armL.rotation.x = -1.6 * play + 0.5 * Math.sin(t * 7.2) * play; victoria.armR.rotation.x = -1.9 * play + 0.6 * Math.sin(t * 7.2 + 1) * play
        // The dealer has just understood what he agreed to.
        const chase = part(t, 0.7, 3), alas = hold(t, 2.9, 3.2, 5, 5.4), won = hold(t, 5.6, 6, 10.8, 11.2); dealer.g.position.set(lerp(-1.75, -1.2, chase), 0.05 + 0.06 * won * Math.abs(Math.sin(t * 7.2)), 1.2); dealer.g.rotation.y = Math.PI / 2 - 0.4; dealer.walk(t * 15, chase > 0 && chase < 1 ? 0.9 : 0); dealer.armL.rotation.z = -2.7 * alas - 1.5 * won; dealer.armR.rotation.z = 2.7 * alas + 1.5 * won; dealer.head.rotation.y = 0.5 * alas * Math.sin(t * 9); dealer.g.scale.setScalar(Math.max(0.01, 1.15 * part(t, 0.7, 1) * size))
      },
      focus: 0.17, look: [0, 0.4, 0.5],
    })

    // ---------- the coin in the cup ----------
    const yard = kit.live(root, -11, up(-11, 12.2), 12.2); yard.rotation.y = -0.35
    kit.house(yard, '#b8402f', 0.15, -0.85, { w: 0.75, d: 0.9, h: 0.5, turn: Math.PI / 2, roof: '#4d5560' }); kit.box(yard, '#a8794f', 1.05, 0.06, 0.55, 0, 0.36, 0.2); for (const x of [-0.42, 0.42]) for (const z of [0, 0.4]) kit.rod(yard, '#7a5a42', [x, 0, z], [x, 0.36, z], 0.03)
    const cup = kit.live(yard, 0, 0.42, 0.22), china = '#fbf8f0', glassy = kit.glass('#f4efe6', 0.4)
    kit.disk(cup, china, 0.23, 0.02); kit.lathe(cup, glassy, [[0.1, 0.02], [0.15, 0.03], [0.19, 0.3], [0.17, 0.3], [0.13, 0.05], [0.1, 0.05]], 0, 0, 0, 20); kit.ring(cup, china, 0.185, 0.014, 0, 0.3, 0).rotation.x = Math.PI / 2; kit.ring(cup, '#2f6fa8', 0.17, 0.009, 0, 0.17, 0).rotation.x = Math.PI / 2; kit.ring(cup, china, 0.065, 0.018, 0.235, 0.17, 0)
    const brew = new T.MeshStandardMaterial({ color: '#2a1710', transparent: true, opacity: 0.97, roughness: 0.2 }), fill = kit.live(cup, 0, 0.045, 0); kit.disk(fill, brew, 0.13, 1, 0, 0, 0, 0.17, 20)
    const kr = kit.live(cup); kit.disk(kr, '#e9c24a', 0.085, 0.018, 0, -0.009, 0, 0.085, 18)
    const farmers = [['#3f6f45', '#cfc6b8', -0.72], ['#c8553d', '#8a6a4c', 0.72]].map(([coat, hair, x]) => { const p = kit.person(yard, x as number, 0.06, 0.2, { coat: coat as string, hair: hair as string, trousers: '#33405a', size: 1.25, turn: (x as number) < 0 ? 1.1 : -1.1 }); kit.box(yard, '#7a5a42', 0.24, 0.17, 0.24, x as number, 0, 0.17); p.legL.rotation.x = p.legR.rotation.x = -1.4; const cap = kit.live(p.head, 0, 0.12, 0); kit.disk(cap, '#4a4d57', 0.1, 0.045); kit.box(cap, '#4a4d57', 0.12, 0.018, 0.09, 0, 0, 0.1); return { p, cap } })
    const pot = kit.live(yard), jug = kit.live(yard), pour = kit.live(yard), stream = new T.MeshBasicMaterial({ color: '#2a1710', transparent: true, opacity: 0.85 }); kit.rod(pour, stream, [0, 0, 0], [0, -1, 0], 0.018)
    kit.lathe(pot, '#2f6fa8', [[0, 0], [0.15, 0], [0.11, 0.2], [0.07, 0.24], [0, 0.26]]); kit.rod(pot, '#2f6fa8', [-0.1, 0.1, 0], [-0.24, 0.24, 0], 0.022); kit.ring(pot, '#2b2a33', 0.08, 0.014, 0.14, 0.13, 0)
    kit.lathe(jug, kit.glass('#dff0ea', 0.6), [[0, 0], [0.09, 0], [0.09, 0.18], [0.03, 0.25], [0.03, 0.32], [0, 0.32]]); kit.disk(jug, '#b98a55', 0.035, 0.05, 0, 0.31, 0)
    const TOP2 = 0.23
    secret('karsk', yard, {
      seconds: 11.5,
      cues: [[0.7, () => sound.tune('91:.4 96', { bpm: 260, voice: 'bell', vol: 0.1 })], [1.9, () => sound.hiss({ from: 700, to: 1300, dur: 1.5, vol: 0.09 })], [3.6, () => sound.glide(420, 300, { dur: 0.3 })], [4.7, () => sound.hiss({ from: 1300, to: 2200, dur: 1.6, vol: 0.07 })], [6.4, () => { sound.tune('79:.5 84', { bpm: 280, voice: 'glass' }); sparks.burst(spot(yard, 0, 0.85, 0.22), { n: 12, colors: ['#ffe08a'] }) }], [8.2, () => { sound.glide(200, 1500, { dur: 0.5, vol: 0.1 }); sparks.burst(spot(yard, -0.7, 0.95, 0.2), { n: 26, colors: ['#ffffff', '#ff8a3c', '#dfe8ea'], up: 2.4 }) }], [9.2, () => sound.tune('60:.5 64:.5 67:.5 60', { bpm: 260, voice: 'brass', vol: 0.08 })]],
      play(t) {
        const coffee = ramp(t, 1.9, 3.4), clear = ramp(t, 4.7, 6.3), drunk = ramp(t, 7.4, 8), again = ramp(t, 10.8, 11.4), full = (0.62 * coffee + 0.38 * clear) * (1 - drunk)
        // The coin goes in, coffee until it is gone, and then the other thing until it can be seen again.
        const drop = part(t, 0.4, 0.75); kr.position.set(lerp(0, -0.35, (1 - drop) * (t > 0 ? 1 : 0)) * (1 - again), 0.06 + 0.5 * hop(drop, 0, 1) + (drunk ? 0 : 0.012), 0); kr.rotation.x = TAU * drop; kr.visible = coffee < 0.5 || clear > 0.55
        fill.visible = full > 0.01; fill.scale.y = Math.max(0.01, TOP2 * full); brew.opacity = lerp(0.97, 0.34, clear); brew.color.set(clear > 0.5 ? '#8a5a34' : '#2a1710')
        const p1 = hold(t, 1.4, 1.8, 3.4, 3.8), p2 = hold(t, 4.2, 4.6, 6.3, 6.7); pot.visible = p1 > 0.01; pot.scale.setScalar(Math.max(0.01, 1.1 * p1)); pot.position.set(0.32, 0.95, 0.22); pot.rotation.z = 0.75 * hold(t, 1.7, 1.9, 3.3, 3.5); jug.visible = p2 > 0.01; jug.scale.setScalar(Math.max(0.01, 1.1 * p2)); jug.position.set(0.3, 0.98, 0.22); jug.rotation.z = 1.75 * hold(t, 4.5, 4.7, 6.2, 6.4)
        const flow = hold(t, 1.9, 2, 3.3, 3.4) + hold(t, 4.7, 4.8, 6.2, 6.3); pour.visible = flow > 0.02; stream.color.set(t < 4 ? '#2a1710' : '#cfe6ea'); pour.position.set(0.02, 0.98, 0.22); pour.scale.set(flow || 0.01, 0.5 - 0.2 * full, flow || 0.01)
        const [a, b] = farmers, sip = hold(t, 7, 7.4, 8, 8.4); cup.position.set(-0.42 * sip, 0.42 + 0.22 * sip, 0.22); cup.rotation.z = 0.7 * hold(t, 7.3, 7.5, 7.9, 8.1)
        const lean = hold(t, 5.9, 6.3, 6.7, 7); for (const { p } of farmers) p.g.rotation.x = 0.25 * (lean + hold(t, 3.4, 3.7, 4, 4.3)); a.p.armR.rotation.x = a.p.armL.rotation.x = -1.4 * hold(t, 6.8, 7.1, 8.1, 8.4)
        const wow = hold(t, 8.1, 8.25, 9.6, 10); a.cap.position.y = 0.12 + 0.75 * hop(t, 8.15, 9.4); a.cap.rotation.y = 14 * part(t, 8.15, 9.4); a.p.g.position.y = 0.06 + 0.2 * hop(t, 8.15, 8.6); a.p.armL.rotation.z = -2.3 * wow; a.p.armR.rotation.z = 2.3 * wow; a.p.head.rotation.y = 0.3 * wow * Math.sin(t * 26)
        b.p.armR.rotation.x = -1.6 * (p1 + p2); b.p.g.position.y = 0.06 + 0.05 * hold(t, 8.6, 8.8, 9.9, 10.1) * Math.abs(Math.sin(t * 12)); b.p.head.rotation.x = -0.35 * hold(t, 8.6, 8.8, 9.9, 10.1)
      },
      idle(t) { farmers.forEach(({ p }, i) => { p.head.rotation.y = 0.25 * Math.sin(t * 0.9 + i * 2); p.head.rotation.x = 0.15 }) },
      focus: 0.17, look: [0, 0.5, 0.2], photo: 6.5,
    })

    // ---------- the bicycle lift ----------
    const street = new T.CatmullRomCurve3(Array.from({ length: 8 }, (_, i) => { const x = 3.95 + i * 0.47, z = 0.42 + i * 0.09; return new T.Vector3(x, Math.max(up(x, z), up(x + 0.25, z)) + 0.07, z) }))
    for (let i = 0; i < 30; i++) { const a = street.getPoint(i / 30), b = street.getPoint((i + 1) / 30), m = kit.box(root, i % 2 ? '#bdb4a8' : '#b1a89d', i % 2 ? 0.8 : 0.804, i % 2 ? 0.12 : 0.122, a.distanceTo(b) + 0.03, 0, 0, 0); m.position.copy(a).lerp(b, 0.5); m.position.y -= 0.12; m.lookAt(b.clone().setY(b.y - 0.12)); }
    const wheel = kit.live(root), bike = kit.live(wheel), push = kit.live(wheel, 0.14, 0, -0.03)
    kit.box(push, '#ff8a3c', 0.1, 0.05, 0.14); const teal = '#2f9a86'
    const spin = [-0.24, 0.24].map((z) => { const w = kit.live(bike, 0, 0.17, z); kit.ring(w, '#2b2a33', 0.15, 0.022).rotation.y = Math.PI / 2; for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI; kit.rod(w, '#d5d9e0', [0, Math.cos(a) * 0.14, Math.sin(a) * 0.14], [0, -Math.cos(a) * 0.14, -Math.sin(a) * 0.14], 0.006) } return w })
    kit.rod(bike, teal, [0, 0.17, -0.24], [0, 0.38, -0.1], 0.018); kit.rod(bike, teal, [0, 0.38, -0.1], [0, 0.36, 0.17], 0.018); kit.rod(bike, teal, [0, 0.17, 0.24], [0, 0.45, 0.15], 0.018); kit.rod(bike, teal, [0, 0.17, 0], [0, 0.38, -0.1], 0.018); kit.rod(bike, '#2b2a33', [-0.1, 0.45, 0.15], [0.1, 0.45, 0.15], 0.014)
    const rider = kit.person(bike, 0, 0.27, -0.09, { coat: '#ffc928', hat: '#c8372d', size: 0.95 })
    rider.armL.rotation.x = rider.armR.rotation.x = -1.3
    secret('lift', wheel, {
      seconds: 6.5,
      cues: [[0.1, () => sound.tune('83:.5 88', { bpm: 280, voice: 'glass' })], [0.6, () => sound.glide(85, 140, { dur: 2.6, type: 'triangle', vol: 0.12 })], [3.4, () => { sound.tune('91:.5 91:.5', { bpm: 400 }); sparks.burst(street.getPoint(1), { n: 24 }) }], [3.9, () => sound.glide(1100, 420, { dur: 1.5, vol: 0.05 })]],
      play(t) {
        const k = part(t, 0.6, 3.3) - smooth(part(t, 3.9, 5.7)), back = ramp(t, 3.55, 3.9), p = 0.04 + 0.95 * k, d = street.getTangentAt(p)
        street.getPointAt(p, wheel.position)
        wheel.rotation.set(0, Math.atan2(d.x, d.z) + Math.PI * back * (1 - ramp(t, 5.8, 6.2)), 0)
        bike.rotation.x = -Math.asin(d.y) * (back > 0.5 && t < 5.9 ? -1 : 1)
        push.visible = t < 3.5
        rider.legR.rotation.x = t > 0.4 && t < 3.4 ? 0.7 : -0.5; rider.legL.rotation.x = -0.9
        rider.armL.rotation.x = t > 4 && t < 5.6 ? -2.9 : -1.3
        spin.forEach((w) => (w.rotation.x = k * 24))
      },
      idle(t) { rider.head.rotation.y = 0.5 * Math.sin(t * 0.9) },
      focus: 0.294, photo: 2.2,
    })

    // ---------- the turning tower ----------
    const mast = kit.live(root, 12.8, up(12.8, 5) - 0.1, 5)
    kit.disk(mast, '#d8d4c8', 0.36, 3.7, 0, 0, 0, 0.27); kit.rod(mast, '#c8372d', [0, 4.6, 0], [0, 6.4, 0], 0.05); kit.rod(mast, '#fff', [0, 5.2, 0], [0, 5.7, 0], 0.055)
    const deck = kit.live(mast, 0, 3.6, 0)
    kit.disk(deck, '#e6e1d5', 0.5, 0.3, 0, 0, 0, 1); kit.disk(deck, kit.window, 0.97, 0.26, 0, 0.3, 0); kit.disk(deck, '#c9c3b5', 1.03, 0.1, 0, 0.56, 0); kit.disk(deck, '#e6e1d5', 0.7, 0.3, 0, 0.66, 0, 0.55)
    for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.box(deck, '#f4efe2', 0.06, 0.26, 0.06, Math.cos(a) * 0.97, 0.3, Math.sin(a) * 0.97) }
    const pizza = kit.live(deck, 0, 1.7, 0); kit.disk(pizza, '#d99a4a', 0.5, 0.07); kit.disk(pizza, '#f4c95d', 0.44, 0.09); for (let i = 0; i < 8; i++) kit.disk(pizza, '#c23b2a', 0.07, 0.105, Math.cos(i * 2.4) * 0.12 * Math.sqrt(i + 1), 0, Math.sin(i * 2.4) * 0.12 * Math.sqrt(i + 1))
    act('tower', mast, {
      seconds: 6,
      cues: [[0.1, () => sound.glide(200, 620, { dur: 1.8, type: 'triangle', vol: 0.08 })], [1.4, () => sound.tune('60 64 67 72 67 64 60', { bpm: 330, voice: 'glass' })], [4.2, () => sound.glide(620, 180, { dur: 1.3, type: 'triangle', vol: 0.06 })]],
      play(t) { deck.rotation.y = TAU * 6 * ramp(t, 0, 6); pizza.visible = t > 0.4 && t < 5.4; pizza.scale.setScalar(Math.max(0.01, hold(t, 0.4, 0.9, 4.8, 5.4) * 1.4)); pizza.rotation.set(0.35 * Math.sin(t * 5), t * 3, 0); mast.rotation.z = 0.03 * hold(t, 0.8, 1.4, 4, 5) * Math.sin(t * 9) },
      idle(t) { deck.rotation.y = t * 0.12 },
      focus: 0.434, look: [0, 3.6, 0], photo: 2.4,
    })

    // ---------- the archangel ----------
    const perch = new T.Vector3(-2.4 - 1.22, G + 3.2, -2.6 + 1.55), angel = kit.live(close, perch.x, perch.y, perch.z), bronze = '#7d9088'
    const figure = (look: { robe: string; skin: string; hair: string; wing: string; wood: string }) => {
      const g = kit.live(angel), p = kit.person(g, 0, 0, 0, { coat: look.robe, trousers: look.robe, skin: look.skin, hair: look.hair, size: 1.35 })
      kit.cone(p.g, look.robe, 0.13, 0.26); for (let k = 0; k < 9; k++) kit.ball(p.head, look.hair, 0.042, Math.cos(k * 2.4) * 0.075, 0.12 + 0.03 * Math.sin(k), Math.sin(k * 2.4) * 0.06 - 0.02)
      const wings = [-1, 1].map((s) => { const w = kit.live(p.g, s * 0.03, 0.3, -0.07); for (let k = 0; k < 5; k++) kit.ball(w, look.wing, 0.045, s * (0.08 + k * 0.045), 0.1 - k * 0.055, -k * 0.008, 0.16 - k * 0.012, 0.02).rotation.z = -s * (0.5 + k * 0.2); return w })
      kit.ball(p.g, look.wood, 0.075, 0, 0.22, 0.115, 0.075, 0.03); kit.ball(p.g, look.wood, 0.055, 0.08, 0.25, 0.115, 0.055, 0.03); kit.rod(p.g, look.wood, [0.08, 0.25, 0.12], [0.3, 0.33, 0.12], 0.014)
      p.armL.rotation.set(-0.9, 0, 0.4); p.armR.rotation.set(-1.2, 0, 0.7)
      return { g, p, wings }
    }
    const asleep = figure({ robe: bronze, skin: bronze, hair: bronze, wing: bronze, wood: bronze }), awake = figure({ robe: '#4a3a5c', skin: '#f0c09a', hair: '#6d4630', wing: '#ffffff', wood: '#c9762f' })
    kit.rod(awake.p.head, '#d5d9e0', [-0.05, 0.03, 0.12], [0.05, 0.03, 0.12], 0.014)
    const halo = kit.live(awake.p.head, 0, 0.25, 0); kit.ring(halo, kit.lit('#ffe27a'), 0.08, 0.012).rotation.x = Math.PI / 2
    secret('angel', angel, {
      seconds: 8,
      cues: [[0.3, () => { sound.tune('76 81', { bpm: 300, voice: 'glass' }); sparks.burst(spot(angel, 0, 0, 0), { colors: ['#ffffff', '#ffe27a'], n: 30, gravity: 1 }) }], [1.6, () => { sound.tune('67 67 69:2 71 71 69:2 67 64 62:2 67:3', { bpm: 210, voice: 'brass', vol: 0.07 }); sound.tune('43 55 59 55 48 55 60 55 50 57 62 57 43 55 59 55', { bpm: 280, voice: 'wood', vol: 0.12 }) }]],
      play(t) {
        const on = t > 0.3 && t < 7.7, out = ramp(t, 0.6, 1.8) * (1 - ramp(t, 6.3, 7.5))
        asleep.g.visible = !on; awake.g.visible = on
        angel.position.set(perch.x + out * 1.3, perch.y + out * 0.5 + 0.3 * hop(out, 0, 1) + 0.08 * Math.sin(t * 3) * out, perch.z + out * 1.5)
        angel.scale.setScalar(1 + out * 0.7)
        awake.wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.25 + 0.55 * Math.sin(t * 11)) * out))
        awake.p.armR.rotation.x = -1.2 + 0.35 * Math.sin(t * 16) * hold(t, 1.5, 1.7, 6, 6.3)
        awake.p.g.rotation.z = 0.1 * Math.sin(t * 4.6) * out
      },
      focus: 0.224, photo: 3.4,
    })

    // ---------- Munkholmen ----------
    const holm = kit.live(root, ...([-4.7, 0, -17.1] as const)); holm.rotation.y = -0.4
    kit.area(holm, '#e6d5a4', [[-1.4, 0], [0, -1.05], [1.4, 0], [0, 1.1]], { h: 0.14 }); kit.disk(holm, '#93b873', 1, 0.24); kit.disk(holm, '#bdb4a5', 0.72, 0.55, 0, 0.1, 0); kit.disk(holm, '#8fae76', 0.62, 0.02, 0, 0.65, 0); kit.disk(holm, '#d8d0c0', 0.36, 0.75, 0, 0.6, 0); kit.cone(holm, '#a8503c', 0.42, 0.34, 0, 1.35, 0); kit.flag(holm, 0.45, 0.6, 0.2, { h: 0.9 })
    const monks = [0, 1, 2].map((i) => { const m = kit.person(holm, 0, 0.2, 0.9, { coat: '#6d4a35', trousers: '#6d4a35', hair: '#8a6a4c', size: 1.15 }); kit.cone(m.g, '#6d4a35', 0.13, 0.26); kit.ball(m.head, '#f0c09a', 0.05, 0, 0.15, -0.02, 0.025); const r = kit.live(m.g, 0, 0.2, 0); const c = ['#ff6f91', '#ffd24a', '#4bb7d8'][i]; kit.ring(r, c, 0.15, 0.05).rotation.x = Math.PI / 2; for (let k = 0; k < 4; k++) kit.ball(r, '#fff', 0.053, Math.cos((k * TAU) / 4) * 0.15, 0, Math.sin((k * TAU) / 4) * 0.15); return m })
    const bay = [[-1.1, 1.75], [0.1, 2.1], [1.2, 1.7]]
    act('holm', holm, {
      seconds: 7,
      cues: [[0.2, () => sound.tune('50:2 52 50 48:2', { bpm: 200, voice: 'organ' })], ...[0, 1, 2].map((i): [number, () => void] => [2.2 + i * 0.4, () => { sound.hiss({ from: 1600, to: 300, dur: 0.5, vol: 0.18 }); sparks.burst(spot(holm, bay[i][0], 0.05, bay[i][1]), { n: 28, colors: ['#ffffff', '#a9ddec'], up: 2.2 }) }]), [3.6, () => sound.tune('72 74 76 79 76 72', { bpm: 330, voice: 'wood' })]],
      play(t) {
        monks.forEach((m, i) => {
          const s = 1.5 + i * 0.4, k = part(t, s, s + 0.7), [x, z] = bay[i], seen = pop(part(t, 0.2 + i * 0.25, 0.6 + i * 0.25)) * (1 - ramp(t, 6.2, 6.8))
          m.g.visible = seen > 0.02; m.g.scale.setScalar(Math.max(0.01, 1.15 * seen))
          m.g.position.set(lerp(-0.5 + i * 0.5, x, k), k < 1 ? 0.15 + 0.9 * 4 * k * (1 - k) - 0.35 * k : -0.2 + 0.05 * Math.sin(t * 4 + i), lerp(0.95, z, k))
          m.g.rotation.y = k === 1 ? t * 0.9 + i : 0
          m.armL.rotation.z = -2.2 * Math.max(hop(k, 0, 1), k === 1 ? 0.8 : 0); m.armR.rotation.z = -m.armL.rotation.z
        })
      },
      focus: 0.28, photo: 3.6,
    })

    // ---------- Dora ----------
    // Five docks (snl.no/Dora_I_og_II), and their doors open north, to the harbour. The bowlers use the land side.
    const dora = kit.live(root, 8.75, G, -10.1)
    dora.rotation.y = -0.44; dora.scale.setScalar(0.85)
    kit.box(dora, '#a3a39d', 2.5, 0.95, 1.3); kit.box(dora, '#8f908b', 2.62, 0.2, 1.42, 0, 0.9, 0)
    kit.box(dora, '#85868a', 2.5, 0.5, 1.3, 0, -0.48, 0) // it stands in the harbour, with water inside
    for (const x of [-0.96, -0.48, 0, 0.48, 0.96]) { kit.box(dora, '#23262b', 0.4, 1, 0.05, x, -0.38, -0.64); kit.box(dora, '#6f7175', 0.44, 0.1, 0.12, x, 0.62, -0.68) } for (const x of [-1.2, -0.72, -0.24, 0.24, 0.72, 1.2]) kit.box(dora, '#8f908b', 0.08, 0.42, 0.34, x, -0.42, -0.78)
    kit.box(dora, '#3a3d42', 0.62, 0.42, 0.05, 0, 0, 0.65)
    // One of the grey ones, drawn with its bow to the harbour (-z). At rest it is inside, where nobody sees it.
    const sub = kit.live(dora, -0.48, -0.33, 0), steel = '#aab4bb', keel = '#7b868f'; sub.scale.set(1.2, 1.25, 1)
    kit.ball(sub, steel, 0.15, 0, 0, 0, 0.13, 0.62); kit.box(sub, keel, 0.13, 0.035, 0.92, 0, 0.105, 0); kit.cut(sub, steel, [[-0.17, 0], [0.15, 0], [0.12, 0.2], [-0.13, 0.2]], 0.12, 0, 0.13, 0.02).rotation.y = Math.PI / 2; kit.box(sub, keel, 0.15, 0.03, 0.3, 0, 0.31, 0.02)
    kit.rod(sub, keel, [0, 0.14, -0.3], [0, 0.17, -0.48], 0.018); kit.box(sub, keel, 0.05, 0.05, 0.08, 0, 0.13, -0.28); kit.rod(sub, keel, [0, 0.13, -0.54], [0, 0.33, -0.08], 0.006); kit.rod(sub, keel, [0, 0.13, 0.5], [0, 0.33, 0.1], 0.006); kit.box(sub, keel, 0.02, 0.16, 0.1, 0, 0.02, 0.54)
    const scope = kit.live(sub, 0, 0.2, 0.05); kit.rod(scope, '#3a3d42', [0, 0, 0], [0, 0.34, 0], 0.013); kit.box(scope, '#3a3d42', 0.035, 0.035, 0.07, 0, 0.32, -0.02)
    const foam = [-1, 1].map((s) => { const g = kit.live(sub, 0, 0.045, -0.58); kit.rod(g, '#e4f4f8', [0, 0, 0], [s * 0.26, 0, 0.75], 0.022); return g })
    const lane = kit.live(dora, 0, 0, 0.7); kit.box(lane, '#d9a868', 0.5, 0.05, 2)
    lane.children[0].position.z = 1
    const ball = kit.live(dora, 0, 0.15, 0.7); kit.ball(ball, '#7a2f8f', 0.12); for (const [x, y] of [[-0.03, 0.04], [0.03, 0.04], [0, 0]]) kit.ball(ball, '#1d1424', 0.018, x, y, 0.11)
    const pins = [[0, 2.1], [-0.09, 2.27], [0.09, 2.27], [-0.18, 2.44], [0, 2.44], [0.18, 2.44]].map(([x, z]) => { const p = kit.live(dora, x, 0.05, z); kit.lathe(p, '#ffffff', [[0, 0], [0.04, 0], [0.055, 0.09], [0.022, 0.18], [0.035, 0.23], [0, 0.27]], 0, 0, 0, 10); kit.ring(p, '#e0342f', 0.026, 0.008, 0, 0.18, 0).rotation.x = Math.PI / 2; return p })
    const eyes = kit.live(dora), THEN = 4.6 // first what it was built for, on the harbour side; then what it is for now
    act('dora', dora, {
      seconds: 5.5 + THEN,
      cues: [[0.5, () => { sound.note(31, { dur: 2.4, voice: 'brass', vol: 0.07 }); sound.hiss({ from: 260, to: 420, dur: 1.8, vol: 0.12 }) }], [2.5, () => sound.note(91, { voice: 'glass', dur: 0.9, vol: 0.09 })], [3, () => sound.hiss({ from: 420, to: 220, dur: 1.5, vol: 0.1 })], ...([[0.9, () => sound.hiss({ from: 200, to: 320, dur: 1.3, vol: 0.3 })], [2.15, () => { for (let i = 0; i < 6; i++) sound.note(66 + i * 2, { delay: i * 0.05, voice: 'wood', dur: 0.15, vol: 0.16 }); sparks.burst(dora.localToWorld(new T.Vector3(0, 0.3, 2.3)), { n: 36 }) }], [2.8, () => sound.tune('67:.5 72:.5 76:.5 79:2', { bpm: 260, voice: 'brass', vol: 0.08 })]] as [number, () => void][]).map(([s, run]): [number, () => void] => [s + THEN, run])],
      play(t) {
        const out = ramp(t, 0.4, 2.2) * (1 - ramp(t, 2.9, 4.6)), going = Math.abs(ramp(t + 0.05, 0.4, 2.2) - ramp(t - 0.05, 0.4, 2.2)) * 8
        sub.visible = t > 0 && t < 4.6; sub.position.z = -1.25 * out; sub.position.y = -0.33 + 0.012 * Math.sin(t * 3); scope.position.y = 0.2 * hold(t, 1.7, 2.1, 2.8, 3.2); scope.rotation.y = 1.6 * Math.sin((t - 2.1) * 4) * hold(t, 2.1, 2.2, 2.7, 2.8); foam.forEach((f) => f.scale.setScalar(Math.max(0.01, Math.min(1, going))))
        const round = ramp(t, 3, 5.8); eyes.position.set(lerp(-0.5, 0, round), lerp(0, 0.2, round), lerp(-0.9, 1.4, round))
        t -= THEN
        const show = hold(t, 0.1, 0.6, 4.6, 5.2), roll = part(t, 0.9, 2.15), fly = part(t, 2.15, 3.1)
        lane.visible = show > 0.01; lane.scale.z = Math.max(0.01, show)
        ball.visible = t > 0.6 && t < 2.7; ball.position.z = lerp(0.7, 2.3, roll) + fly * 1; ball.position.y = 0.17 - fly * 0.4; ball.rotation.x = roll * 14
        pins.forEach((p, i) => { p.visible = show > 0.9 && fly < 1; p.position.y = 0.05 + 1.2 * hop(fly, 0, 1); p.position.x = [0, -0.09, 0.09, -0.18, 0, 0.18][i] * (1 + fly * 6); p.rotation.set(fly * 7 * (i % 2 ? 1 : -1), 0, fly * 5) })
      },
      focus: 0.294, look: eyes, walk: [[0, 222, 27, 0.42], [3, 222, 27, 0.42], [5.6, 306, 38, 0.52]], photo: THEN + 2.35,
    })

    // ---------- the monk ----------
    const mist = new T.MeshStandardMaterial({ color: '#dff3ff', emissive: '#9fd8ff', emissiveIntensity: 0.7, transparent: true, opacity: 0.6, depthWrite: false })
    const ghost = kit.live(close, -1, G + 0.2, 0.2), cowl = kit.live(ghost)
    kit.lathe(cowl, mist, [[0, 0], [0.2, 0.02], [0.16, 0.25], [0.11, 0.48], [0, 0.52]]); kit.ball(cowl, mist, 0.13, 0, 0.6, 0, 0.15); kit.ball(cowl, '#26344a', 0.08, 0, 0.59, 0.065, 0.1); for (const s of [-1, 1]) kit.ball(cowl, kit.lit('#ffffff'), 0.016, s * 0.03, 0.61, 0.14)
    kit.halo(cowl, '#9fd8ff', 1.5, 0, 0.4, 0, { strength: 0.4 })
    const drift = (t: number) => { ghost.position.x = -2.4 + 1.7 * Math.sin(t * 0.22); cowl.rotation.y = Math.cos(t * 0.22) > 0 ? 1 : -1 }
    every(() => (ghost.visible = night() > 0.55))
    secret('monk', ghost, {
      seconds: 6.5, when: 'night',
      cues: [[0.1, () => { sound.glide(300, 520, { dur: 1.4, vol: 0.07 }); sound.glide(520, 280, { dur: 1.6, vol: 0.07, delay: 1.4 }) }], [2.6, () => sound.tune('50:2 53 52 50:3', { bpm: 130, voice: 'organ', vol: 0.12 })]],
      play(t) { const k = hold(t, 0.1, 1.2, 5, 6.3); cowl.position.y = k * 0.9 + 0.08 * Math.sin(t * 2.4); cowl.scale.setScalar(1 + k * 1.1); if (t > 0) cowl.rotation.y = lerp(cowl.rotation.y, 0.2 + Math.sin(t * 1.5) * 0.3, 0.1); mist.opacity = 0.6 + 0.25 * k },
      idle(t) { drift(t); cowl.position.y = 0.06 * Math.sin(t * 1.7) },
      focus: 0.252, look: [0, 0.9, 0], photo: 3,
    })

    // ---------- pilgrims: three times around the church, and then the boots come off ----------
    const face = (o: T.Object3D, x: number, z: number) => { if (x || z) o.rotation.y = Math.atan2(x, z) }
    const pilgrims = kit.live(close)
    const lap = new T.CatmullRomCurve3([[-4.05, -0.2], [-2.4, 0.4], [-0.75, -0.2], [-0.35, -2.5], [-0.6, -5.2], [-2.4, -6.5], [-4.2, -5.2], [-4.45, -2.5]].map(([x, z]) => new T.Vector3(x, G + 0.08, z)), true)
    const walkers = ['#3f8f7a', '#e0862f', '#7a5aa8'].map((coat, i) => {
      const p = kit.person(pilgrims, 0, G + 0.08, 0, { coat, trousers: '#c9b48c', size: 1.5, hair: ['#6d4630', '#d9b26a', '#2b2430'][i], skin: ['#f0c09a', '#f0c09a', '#8a5a3c'][i] })
      kit.disk(p.head, '#a8763f', 0.15, 0.02, 0, 0.115, 0); kit.disk(p.head, '#a8763f', 0.085, 0.07, 0, 0.125, 0, 0.06)
      kit.box(p.g, '#c8372d', 0.17, 0.2, 0.1, 0, 0.17, -0.12); kit.rod(p.g, '#5f7fae', [-0.12, 0.4, -0.12], [0.12, 0.4, -0.12], 0.045)
      const staff = kit.live(p.armR, 0.03, -0.14, 0.02); kit.rod(staff, '#7a5a42', [0, -0.2, 0], [0, 0.33, 0], 0.014)
      const boots = [-1, 1].map((s) => { const b = kit.live(pilgrims); kit.box(b, '#5a3a26', 0.1, 0.13, 0.11); kit.box(b, '#5a3a26', 0.1, 0.06, 0.2, 0, 0, 0.05); kit.box(b, '#2b2430', 0.11, 0.02, 0.21, 0, 0, 0.05); b.userData.s = s; return b })
      return { p, staff, boots, rest: [-2.75 + i * 0.7, 0.5 + (i === 1 ? 0.14 : 0)] as const }
    })
    const passport = kit.live(pilgrims, -4.6, 1.75, 1); passport.rotation.y = 0.12
    kit.box(passport, '#8a3a2f', 1.5, 0.66, 0.05, 0, 0, -0.03); kit.box(passport, '#fbf3dd', 1.42, 0.58, 0.05, 0, 0.04, 0)
    const stamps = [-0.45, 0, 0.45].map((x, i) => { const st = kit.live(passport, x, 0.33, 0.03); kit.disk(st, ['#c8372d', '#2f7597', '#3f8f5a'][i], 0.19, 0.02).rotation.x = Math.PI / 2; kit.disk(st, '#fbf3dd', 0.155, 0.025).rotation.x = Math.PI / 2; kit.box(st, ['#c8372d', '#2f7597', '#3f8f5a'][i], 0.05, 0.22, 0.02, 0, -0.11, 0.025); kit.box(st, ['#c8372d', '#2f7597', '#3f8f5a'][i], 0.16, 0.05, 0.02, 0, 0, 0.025); return st })
    // Once round slowly, with a stop at the grave in the east end, so that the visitor sees all of it. Then twice more at a run: they have counted.
    const SET = 1.2, GRAVE = [4.6, 5.4], laps = [8.6, 9.5, 10.4], LATE = laps[2] - 5.9, gaze = kit.live(pilgrims)
    const shrine = kit.live(pilgrims, -2.4, G, -2.6), candle = kit.lit('#ffd98a'); shrine.scale.setScalar(1.004); for (const a of EASTEND) lancet(shrine, candle, a)
    const gloria = kit.halo(pilgrims, '#ffc466', 5, -2.4, G + 1.1, -6.3, { always: true, strength: 0.85 })
    act('nidaros', pilgrims, {
      seconds: 10.9 + LATE,
      cues: [
        [0.2, () => { for (let i = 0; i < 6; i++) sound.note(43 + (i % 2) * 3, { delay: i * 0.22, dur: 0.1, voice: 'wood', vol: 0.12 }) }],
        ...laps.map((at, i): [number, () => void] => [at, () => { sound.note(40, { dur: 0.15, voice: 'wood', vol: 0.25 }); sound.note(72 + i * 4, { dur: 0.4, voice: 'glass' }) }]),
        [GRAVE[0] - 0.2, () => sound.tune('55:2 62:2 67:4', { bpm: 170, voice: 'organ', vol: 0.09 })],
        [6.9 + LATE, () => sound.glide(700, 160, { dur: 0.6, vol: 0.05 })],
        [7.7 + LATE, () => walkers.forEach((w) => sparks.burst(spot(pilgrims, w.rest[0], G + 0.3, w.rest[1] + 0.45), { n: 9, colors: ['#ffffff', '#dfe8ea'], gravity: -0.6, up: 0.5, speed: 0.3, size: 0.06, life: 1.6 }))],
        [7.8 + LATE, () => sound.tune('60:2 67:2 64:2 72:3', { bpm: 170, voice: 'bell', vol: 0.12 })],
      ],
      play(t) {
        pilgrims.visible = t > 0
        const done = 0.66 * ramp(t, SET, GRAVE[0]) + 0.34 * ramp(t, GRAVE[1], laps[0]) + part(t, laps[0], laps[1]) + part(t, laps[1], laps[2]), quiet = hold(t, GRAVE[0] - 0.3, GRAVE[0] + 0.1, GRAVE[1], GRAVE[1] + 0.4), glow = hold(t, GRAVE[0] - 1, GRAVE[0], GRAVE[1] + 0.3, GRAVE[1] + 1.3)
        shrine.visible = gloria.visible = glow > 0.02; gloria.scale.setScalar(Math.max(0.01, 5 * glow))
        const round = ramp(t, SET, SET + 1.6) * (1 - ramp(t, laps[0] - 1.4, laps[0])); gaze.position.set(-2.4, lerp(1.1, 1.3, round), lerp(0.4, -2.6, round))
        const arrive = t; t -= LATE; const sit = ramp(t, 6.8, 7.2), off = part(t, 7.2, 8.2)
        walkers.forEach(({ p, staff, boots, rest }, i) => {
          const k = Math.max(0, done - i * 0.055), home = ramp(t, 6 + i * 0.1, 6.7 + i * 0.05)
          if (done <= i * 0.055) { const a = part(arrive, 0, SET + [0, 0.6, 0.9][i]); p.g.position.set(lerp(-6.1 - i * 0.45, -4.05, a), G + 0.05, lerp(0.75, -0.2, a)); face(p.g, 2, -0.9) }
          else { const u = Math.min(k, 3) % 1, d = lap.getTangentAt(u); lap.getPointAt(u, p.g.position); face(p.g, d.x, d.z) }
          if (home > 0) { p.g.position.x = lerp(p.g.position.x, rest[0], home); p.g.position.z = lerp(p.g.position.z, rest[1], home); p.g.rotation.y = lerp(p.g.rotation.y, 0.55, home) }
          p.walk(k > 0 ? k * 60 + i : arrive * 11 + i, sit > 0 ? 0 : 0.8 * (1 - quiet)); p.head.rotation.y = 1.1 * quiet
          p.g.position.y = G + 0.08 - 0.21 * sit + 0.05 * Math.abs(Math.sin(k * 60)) * (sit > 0 ? 0 : 1)
          p.legL.rotation.x = lerp(p.legL.rotation.x, -1.45 + 0.14 * Math.sin(t * 7 + i), sit); p.legR.rotation.x = lerp(p.legR.rotation.x, -1.45 - 0.14 * Math.sin(t * 7 + i), sit)
          p.armL.rotation.z = -2.5 * hold(t, 7.7, 8.1, 9.7, 10.2); p.armR.rotation.z = 2.5 * hold(t, 7.7, 8.1, 9.7, 10.2)
          staff.visible = sit === 0
          p.g.scale.setScalar(Math.max(0.01, 1.5 * (1 - ramp(t, 10.4, 10.9)) * part(arrive, 0, 0.2)))
          boots.forEach((b, j) => {
            const s = b.userData.s as number, kk = part(t, 7.2 + 0.12 * j + 0.1 * i, 8.1 + 0.12 * j + 0.1 * i)
            b.visible = off > 0 && t < 10.5
            b.position.set(rest[0] + s * (0.08 + 0.16 * kk), G + 0.1 + 1.5 * hop(kk, 0, 1), rest[1] + 0.3 + 0.35 * kk); b.rotation.set(kk * TAU * 2, s * kk * 0.7, 0)
          })
        })
        passport.scale.setScalar(Math.max(0.01, 1.15 * hold(arrive, laps[0] - 1.1, laps[0] - 0.6, 7.6 + LATE, 8.1 + LATE)))
        stamps.forEach((st, i) => { const k = part(arrive, laps[i] - 0.25, laps[i]); st.visible = k > 0; st.scale.setScalar(1 + 2.2 * (1 - k)); st.position.z = 0.03 + 0.6 * (1 - k); st.rotation.z = 0.2 * (i - 1) + 0.1 })
      },
      focus: 0.266, look: gaze, walk: [[0, -65, 30, 0.7], [SET, -65, 30, 0.7], [GRAVE[0], 115, 30, 0.85], [GRAVE[1], 115, 30, 0.85], [laps[0], 295, 30, 0.65]], photo: 8.5 + LATE,
    })

    // ---------- the Portal of Happiness ----------
    const gate = kit.live(root, 2.18, G + 0.21, 0.06); gate.rotation.y = -0.19
    const grille = kit.live(gate)
    for (let i = 0; i < 6; i++) kit.rod(grille, '#2f3440', [0, 0, -0.27 + i * 0.108], [0, 0.85, -0.27 + i * 0.108], 0.018)
    for (const y of [0.15, 0.7]) kit.rod(grille, '#2f3440', [0, y, -0.3], [0, y, 0.3], 0.022)
    const she = kit.person(gate, 0, 0, 0, { coat: '#e4553d', trousers: '#e4553d', hair: '#c9762f', size: 1.45 }), he = kit.person(gate, 0, 0, 0, { coat: '#2f6fa8', trousers: '#33405a', hair: '#2b2430', size: 1.5 })
    kit.cone(she.g, '#e4553d', 0.15, 0.26, 0, 0.05)
    const guard = kit.person(gate, -1.15, 0, 0.45, { coat: '#3f5f4a', trousers: '#e9dcc0', hair: '#8a6a4c', size: 1.5 })
    kit.disk(guard.head, '#1f1d26', 0.14, 0.025, 0, 0.12, 0, 0.14, 3); kit.disk(guard.head, '#1f1d26', 0.08, 0.08, 0, 0.13, 0)
    kit.box(gate, '#c9b08a', 0.6, 0.05, 0.36, -1.15, -0.05, 0.47); kit.rod(gate, '#6e523b', [-1.15, -0.05, 0.6], [-1.15, -0.35, 0.3], 0.035) // the guard's own little ledge
    const pike = kit.live(gate); kit.rod(pike, '#7a5a42', [0, 0, 0], [0, 1.05, 0], 0.018); kit.cone(pike, '#cfd6de', 0.045, 0.2, 0, 1.03, 0, 4); kit.cut(pike, '#cfd6de', [[0, 0.02], [0.16, -0.05], [0.16, 0.2], [0, 0.13]], 0.02, 0, 0.88, 0)
    const coin = kit.live(gate); kit.disk(coin, '#ffce3a', 0.075, 0.025, 0, 0, 0).rotation.x = Math.PI / 2
    act('bridge', gate, {
      seconds: 10.5,
      cues: [
        [0.5, () => { sound.hiss({ from: 900, to: 200, dur: 0.25, vol: 0.25 }); sound.note(38, { dur: 0.3, voice: 'wood', vol: 0.25 }) }],
        [2.6, () => sound.tune('88:.4 93', { bpm: 280, voice: 'glass' })],
        [3.3, () => sound.glide(120, 260, { dur: 0.7, type: 'triangle', vol: 0.1 })],
        [4.3, () => { sound.tune('67:2 72 76:2 74 72:2 69 67:3 65:2 69 74:2 72 71:2 74 72:3', { bpm: 230, voice: 'organ', vol: 0.09 }); sound.tune('48 60 60 48 60 60 53 60 60 48 60 60 53 57 57 50 57 57 55 59 59 48 60 60', { bpm: 230, voice: 'wood', vol: 0.09 }) }],
        [4.4, () => sparks.burst(spot(gate, 0, 1.1, 0), { n: 26, colors: ['#ff6f91', '#ffb3c4', '#e4553d'], gravity: 1, up: 1, life: 2 })],
      ],
      play(t) {
        const come = ramp(t, 0.4, 1.9), meet = ramp(t, 3.8, 4.4), go = ramp(t, 9.2, 10.3), a = t < 4.4 ? 0 : (t - 4.4) * 2.7, up = ramp(t, 3.2, 3.9)
        for (const g of [grille, she.g, he.g, guard.g, pike]) g.visible = t > 0
        grille.position.y = 1.7 * (1 - part(t, 0.2, 0.5)) + 1.6 * up; grille.scale.setScalar(Math.max(0.01, 1 - up))
        const r = lerp(lerp(1.15, 0.33, come), 0.19, meet), dance = hold(t, 4.3, 4.5, 9, 9.3), turn = Math.sin(a * 0.35) * 0.45
        for (const [p, s] of [[she, -1], [he, 1]] as const) {
          p.g.position.set(turn * dance + s * r * Math.cos(a * dance) + 1.1 * go, 0.03 * Math.abs(Math.sin(t * 8)) * dance, -0.08 + s * 0.14 * Math.sin(a * dance))
          p.g.rotation.y = -s * Math.PI / 2 - a * dance
          if (go > 0) p.g.rotation.y = Math.PI / 2
          p.walk(t * 9, t < 1.9 || dance > 0 || go > 0 ? 0.6 : 0)
          p.armL.rotation.x = lerp(p.armL.rotation.x, -1.5, Math.max(dance, hold(t, 1.9, 2.1, 3.2, 3.6))); p.armR.rotation.x = lerp(p.armR.rotation.x, -1.5, dance)
          p.g.scale.setScalar(Math.max(0.01, (s > 0 ? 1.5 : 1.45) * part(t, 0, 0.3) * (1 - part(t, 10, 10.4))))
        }
        // The guard says no, takes the coin, and ends up waltzing with his own halberd.
        const joy = hold(t, 5.4, 5.8, 9.2, 9.6), b = Math.max(0, t - 5.5) * 3.2
        guard.g.position.set(-1.15 + 0.1 * Math.sin(b * 0.5) * joy, 0.05 * Math.abs(Math.sin(t * 8)) * joy, 0.45)
        guard.g.rotation.y = b * joy + 0.1; guard.head.rotation.y = 0.6 * Math.sin(t * 11) * hold(t, 1.7, 1.9, 2.4, 2.6)
        guard.armL.rotation.x = -1.4 * hold(t, 1.6, 1.8, 3, 3.2) - 1.3 * joy; guard.armR.rotation.x = -0.6 - 0.8 * joy
        guard.g.scale.setScalar(Math.max(0.01, 1.5 * hold(t, 0, 0.3, 9.9, 10.4)))
        const yaw = guard.g.rotation.y, dx = lerp(0.17, 0, joy), dz = lerp(0.06, 0.2, joy)
        pike.position.set(guard.g.position.x + dx * Math.cos(yaw) + dz * Math.sin(yaw), guard.g.position.y, 0.45 - dx * Math.sin(yaw) + dz * Math.cos(yaw)); pike.scale.setScalar(guard.g.scale.x / 1.5)
        const c = part(t, 2.15, 2.65); coin.visible = c > 0 && c < 1; coin.position.set(lerp(-0.35, -1, c), 0.45 + 0.5 * hop(c, 0, 1), lerp(0.1, 0.6, c)); coin.rotation.y = t * 18
      },
      focus: 0.175, look: [-0.1, 1.15, 0],
    })

    // ---------- the wharves: one load up, one load down, one boatman where he did not want to be ----------
    const HX = 2.72, MX = 3.1, HZ = 3.4, TOP = G + 1.95
    kit.box(quay, '#6e523b', 1.2, 0.1, 0.12, 2.62, TOP, HZ); kit.rod(quay, '#6e523b', [2.2, TOP - 0.45, HZ], [2.65, TOP, HZ], 0.035)
    for (const x of [HX, MX]) kit.disk(quay, '#33394a', 0.07, 0.05, x, TOP - 0.05, HZ + 0.03, 0.07, 12).rotation.x = Math.PI / 2
    kit.box(quay, '#8a6a4c', 0.42, 0.06, 0.8, 2.36, G + 0.78, HZ); for (const z of [-0.3, 0.3]) kit.rod(quay, '#6e523b', [2.2, G + 0.45, HZ + z], [2.52, G + 0.78, HZ + z], 0.03)
    const cargo = kit.live(quay), barge = kit.live(cargo)
    kit.cut(barge, '#8a5a38', [[-0.85, 0.24], [-0.7, -0.08], [0.7, -0.08], [0.9, 0.3], [0.78, 0.3], [0.66, 0.14], [-0.66, 0.14], [-0.76, 0.24]], 0.62).rotation.y = Math.PI / 2
    kit.box(barge, '#c98a4a', 0.68, 0.05, 1.45, 0, 0.13, 0)
    kit.box(barge, '#e9dcc0', 0.2, 0.2, 0.24, -0.15, 0.17, -0.5); kit.box(barge, '#e9dcc0', 0.2, 0.2, 0.24, 0.12, 0.17, -0.5)
    const barrel = kit.live(cargo); kit.lathe(barrel, '#b5793f', [[0, 0], [0.13, 0], [0.165, 0.15], [0.13, 0.3], [0, 0.3]]); for (const y of [0.05, 0.22]) kit.ring(barrel, '#33394a', 0.145, 0.014, 0, y, 0).rotation.x = Math.PI / 2; for (const [x, z] of [[-0.05, 0], [0.05, 0.04], [0.01, -0.05]]) kit.ball(barrel, '#9fb6c4', 0.04, x, 0.34, z, 0.09, 0.02)
    const heavy = kit.live(cargo); kit.box(heavy, '#c86a34', 0.42, 0.36, 0.42); kit.box(heavy, '#7a4a2a', 0.46, 0.05, 0.46, 0, 0.08, 0); kit.box(heavy, '#7a4a2a', 0.46, 0.05, 0.46, 0, 0.25, 0); kit.ring(heavy, '#33394a', 0.06, 0.016, 0, 0.4, 0)
    const boatman = kit.person(cargo, 0, 0, 0, { coat: '#ffc928', trousers: '#33405a', hat: '#c8372d', size: 1.4 }), merchant = kit.person(cargo, 0, 0, 0, { coat: '#4a3a5c', trousers: '#33405a', hair: '#e9e4da', size: 1.25 })
    kit.disk(merchant.head, '#1f1d26', 0.13, 0.02, 0, 0.13, 0); kit.disk(merchant.head, '#1f1d26', 0.08, 0.13, 0, 0.14, 0)
    const ropes = [HX, MX].map((x) => { const l = kit.live(cargo, x, TOP - 0.02, HZ + 0.05); kit.rod(l, '#e6cf9a', [0, 0, 0], [0, -1, 0], 0.016); return l })
    act('wharves', cargo, {
      seconds: 11,
      cues: [
        [0.2, () => sound.hiss({ from: 300, to: 700, dur: 1.2, vol: 0.12 })],
        ...[2, 2.5, 3, 3.5].map((at, i): [number, () => void] => [at, () => sound.note(52 + i * 3, { dur: 0.15, voice: 'wood', vol: 0.18 })]),
        [5.6, () => sound.glide(260, 1300, { dur: 0.45, vol: 0.09 })],
        [6.05, () => { sound.note(36, { dur: 0.4, voice: 'wood', vol: 0.3 }); sparks.burst(spot(cargo, MX - 0.2, 0.1, HZ + 0.6), { n: 24, colors: ['#ffffff', '#a9ddec'], up: 1.8 }) }],
        [6.3, () => sound.tune('76:.5 72:.5 76:.5 72:.5 76:.5 72:.5', { bpm: 280, voice: 'glass' })],
        [8.1, () => sound.glide(1200, 200, { dur: 0.5, vol: 0.08 })],
        [8.6, () => { sound.hiss({ from: 1600, to: 300, dur: 0.6, vol: 0.28 }); sparks.burst(spot(cargo, MX + 0.42, 0.1, HZ + 0.7), { n: 44, colors: ['#ffffff', '#a9ddec'], up: 2.8 }) }],
      ],
      play(t) {
        cargo.visible = t > 0
        const inn = ramp(t, 0, 1.6), out = ramp(t, 9.3, 10.9), sink = 0.12 * boing(t, 6.02, 9, 1.8), bz = lerp(6.8, HZ + 0.15, inn) + 3.6 * out
        barge.position.set(2.92, 0.05 - sink, bz); barge.scale.setScalar(Math.max(0.01, hold(t, 0, 0.3, 10.6, 10.95)))
        const deck = 0.23 - sink
        // The barrel goes up while the boatman hauls.
        const lift = ramp(t, 1.9, 3.9), swing = ramp(t, 3.9, 4.4)
        barrel.position.set(lerp(HX, 2.42, swing), lerp(deck, G + 1.02, lift) - 0.18 * swing, bz - (inn < 1 ? 0.1 : 0.1 * (1 - lift)) * 1)
        if (inn === 1) barrel.position.z = HZ + 0.05 + 0.18 * swing
        barrel.scale.setScalar(Math.max(0.01, hold(t, 0, 0.3, 4.9, 5.2)))
        // The copper comes down. It weighs more than he does.
        const push = ramp(t, 4.9, 5.5), drop = part(t, 5.6, 6.02) ** 2, held = t < 8.05
        heavy.visible = t > 4.6; heavy.scale.setScalar(Math.max(0.01, hold(t, 4.6, 4.9, 10.6, 10.95)))
        heavy.position.set(lerp(2.42, HX, push), lerp(G + 0.98, deck, drop), t > 9.3 ? bz - 0.1 : HZ + 0.05)
        const fall = part(t, 8.05, 8.6), swim = ramp(t, 8.9, 9.3), aloft = ramp(t, 5.6, 6.02)
        const manY = lerp(lerp(deck, G + 1.02, aloft) , -0.35, fall * fall) + 0.05 * boing(t, 6.02, 14, 1.5)
        boatman.g.position.set(MX + 0.08 + 0.4 * fall * (1 - swim), lerp(manY, deck, swim), inn < 1 ? bz + 0.1 : lerp(HZ + 0.25 + 0.5 * fall, bz + 0.3, swim))
        boatman.g.rotation.set(0, lerp(0.2, -0.5, ramp(t, 1.5, 1.9) * (1 - fall)), 0.18 * Math.sin(t * 6) * hold(t, 6, 6.3, 7.9, 8.05))
        const pull = t > 1.9 && t < 3.9 ? Math.sin(t * 12.5) : 0, hang = held && t > 1.7 ? 1 : 0
        boatman.armL.rotation.x = -(2.5 + 0.45 * pull) * hang; boatman.armR.rotation.x = -(2.5 - 0.45 * pull) * hang
        if (fall > 0 && fall < 1) { boatman.armL.rotation.z = -2.2 + Math.sin(t * 25); boatman.armR.rotation.z = 2.2 - Math.sin(t * 25) } else boatman.armL.rotation.z = boatman.armR.rotation.z = 0
        const kick = hold(t, 5.6, 5.8, 7.9, 8.1) * Math.sin(t * 15); boatman.legL.rotation.x = kick * 0.9; boatman.legR.rotation.x = -kick * 0.9
        boatman.g.scale.setScalar(Math.max(0.01, 1.4 * hold(t, 0, 0.3, 10.6, 10.95)))
        merchant.g.position.set(2.36, G + 0.84, HZ - 0.18 + 0.02 * Math.sin(t * 3)); merchant.g.rotation.y = 0.9
        merchant.armL.rotation.x = -1.4 * hold(t, 3.7, 3.9, 5.5, 5.7); merchant.armR.rotation.x = merchant.armL.rotation.x - 2.4 * hold(t, 9.2, 9.5, 10.3, 10.6) + 0.4 * Math.sin(t * 14) * hold(t, 9.2, 9.5, 10.3, 10.6)
        merchant.head.rotation.x = -0.3 * hold(t, 6.1, 6.4, 7.8, 8) + 0.35 * ramp(t, 8.3, 8.6) * (1 - ramp(t, 9.4, 9.7))
        merchant.g.scale.setScalar(Math.max(0.01, 1.25 * hold(t, 1.4, 1.8, 10.5, 10.9)))
        ropes[0].visible = t > 1.7 && (t < 4.3 || t > 4.95) && t < 8.05; ropes[0].scale.y = Math.max(0.05, TOP - (t < 4.5 ? barrel.position.y + 0.32 : heavy.position.y + 0.42))
        ropes[1].visible = ropes[0].visible; ropes[1].scale.y = Math.max(0.05, TOP - boatman.g.position.y - 0.6)
      },
      focus: 0.182, look: [2.75, 1.6, 3.4],
    })

    // ---------- Bakklandet: a motorway is rolled out, and rolled up again ----------
    const LZ = 1.15, FAR = 11.3, HALT = 8.75, march = kit.live(frame([9.2, 1.15], [6.55, -4.35], 1.17))
    const tarmac = kit.live(march, FAR, G + 0.03, LZ)
    kit.box(tarmac, '#4a4d57', 1, 0.05, 1, -0.5, 0, 0); for (let i = 0; i < 6; i++) kit.box(tarmac, '#fff6df', 0.09, 0.056, 0.05, -0.08 - i * 0.165, 0, 0); for (const z of [-0.44, 0.44]) kit.box(tarmac, '#ffd24a', 1, 0.056, 0.035, -0.5, 0, z)
    const carpet = kit.live(march, 0, 0, LZ); const reel = kit.disk(carpet, '#4a4d57', 0.24, 1, 0, 0, -0.5); reel.rotation.x = Math.PI / 2; for (const z of [-0.51, 0.51]) { kit.ring(carpet, '#fff6df', 0.16, 0.02, 0, 0, z); kit.ring(carpet, '#fff6df', 0.07, 0.02, 0, 0, z) }
    const dozer = kit.live(march, 0, G + 0.08, LZ) // drives towards -x
    kit.box(dozer, '#ffc02e', 0.75, 0.28, 0.5, 0.5, 0.18, 0); kit.box(dozer, '#ffc02e', 0.3, 0.05, 0.5, 0.65, 0.85, 0); for (const [x, z] of [[0.53, -0.2], [0.53, 0.2], [0.78, -0.2], [0.78, 0.2]]) kit.rod(dozer, '#33394a', [x, 0.45, z], [x, 0.86, z], 0.018)
    for (const z of [-0.3, 0.3]) { kit.box(dozer, '#2b2a33', 0.85, 0.24, 0.13, 0.5, 0, z); for (const x of [0.2, 0.5, 0.8]) kit.disk(dozer, '#8b8f9a', 0.07, 0.15, x, 0.12, z - 0.075, 0.07, 10).rotation.x = Math.PI / 2 }
    kit.box(dozer, '#d99a1e', 0.07, 0.42, 0.9, 0.02, 0.02, 0); kit.rod(dozer, '#33394a', [0.25, 0.46, 0.14], [0.25, 0.7, 0.14], 0.03)
    const driver = kit.person(dozer, 0.66, 0.38, 0, { coat: '#e0862f', hat: '#ffd24a', size: 0.95, turn: -Math.PI / 2 })
    const cat = kit.live(march, 8, G + 0.06, LZ + 0.3) // faces +x, towards the machine
    const fur = '#34323e', tail = kit.live(cat, -0.17, 0.08, 0)
    kit.ball(cat, fur, 0.17, -0.03, 0.17, 0, 0.2, 0.13); kit.ball(cat, '#fff6e6', 0.09, 0.09, 0.17, 0, 0.13, 0.085)
    for (const z of [-0.06, 0.06]) { kit.rod(cat, fur, [0.1, 0.2, z], [0.14, 0.02, z], 0.03); kit.ball(cat, '#fff6e6', 0.036, 0.16, 0.025, z) }
    const purr = kit.live(cat, 0.08, 0.4, 0); kit.ball(purr, fur, 0.13, 0, 0.03, 0); kit.ball(purr, '#fff6e6', 0.055, 0.1, 0, 0, 0.045); for (const z of [-0.075, 0.075]) { kit.cone(purr, fur, 0.05, 0.12, -0.01, 0.12, z, 4); kit.ball(purr, '#241d2b', 0.02, 0.115, 0.055, z * 0.75) } kit.ball(purr, '#d86a7a', 0.016, 0.15, 0.02, 0)
    kit.tube(tail, fur, [[0, 0, 0], [-0.13, 0.02, 0.04], [-0.2, 0.13, 0.06], [-0.18, 0.26, 0.04]], 0.032)
    const locals = [['#4bb7d8', '#e9e4da', 7.45, 1.2], ['#d8573c', '#6d4630', 7.15, 1.8], ['#6f9e5b', '#c9762f', 7.75, 2.1]].map(([coat, hair, x, z]) => ({ p: kit.person(march, 0, 0, 0, { coat: coat as string, hair: hair as string, size: 1.45 }), x: x as number, z: z as number }))
    const board = kit.live(locals[0].p.g, 0, 0.55, 0.02); kit.rod(board, '#8a6a4c', [0, -0.2, 0], [0, 0.12, 0], 0.013); kit.box(board, '#fff6df', 0.56, 0.24, 0.02, 0, 0.1, 0); const nope = kit.sign(board, 'NEI!', 0.2, 0, 0.22, 0.016, { ink: '#c8372d', bg: '#fff6df', font: '900 100px Arial, sans-serif' })
    nope.scale.setScalar(0.95)
    act('bakklandet', march, {
      seconds: 11,
      cues: [
        [0.1, () => { for (let i = 0; i < 15; i++) sound.note(33 + (i % 2), { delay: i * 0.17, dur: 0.14, voice: 'brass', vol: 0.09 }) }],
        [2.75, () => { sound.glide(900, 300, { dur: 0.35, type: 'sawtooth', vol: 0.04 }) }],
        [3.5, () => sound.tune('57 r:.5 57', { bpm: 200, voice: 'brass', vol: 0.14 })],
        [4.7, () => { sound.glide(500, 850, { dur: 0.25, vol: 0.09 }); sound.glide(850, 420, { dur: 0.45, vol: 0.09, delay: 0.25 }) }],
        [5.7, () => { sound.glide(300, 1100, { dur: 1.7, vol: 0.07 }); for (let i = 0; i < 5; i++) sound.note(84, { delay: i * 0.3, dur: 0.12, voice: 'glass' }) }],
        [7.7, () => { sound.tune('67:.5 72:.5 76:.5 79:2', { bpm: 250, voice: 'brass', vol: 0.08 }); sparks.burst(spot(march, 7.8, G + 1.1, LZ), { n: 34 }) }],
      ],
      play(t) {
        march.visible = t > 0
        const x = lerp(lerp(FAR, HALT, part(t, 0.1, 2.8)), FAR, ramp(t, 5.6, 7.5)), len = FAR - x, shake = t < 2.8 || (t > 5.6 && t < 7.5) ? 0.012 * Math.sin(t * 60) : 0
        tarmac.scale.x = Math.max(0.01, len); tarmac.visible = carpet.visible = len > 0.02
        const fat = 1 - 0.17 * len; carpet.position.set(x - 0.12, G + 0.03 + 0.24 * fat, LZ); carpet.scale.set(fat, fat, 1); carpet.rotation.z = -len * 4
        dozer.position.set(x + 0.18, G + 0.08 + shake, LZ); dozer.scale.setScalar(Math.max(0.01, 1.1 * part(len, 0, 0.5))); dozer.visible = len > 0.01
        driver.armL.rotation.x = -1.2 - 1.2 * hold(t, 3.3, 3.5, 5.3, 5.6) + 0.5 * Math.sin(t * 14) * hold(t, 3.3, 3.5, 5.3, 5.6); driver.armR.rotation.x = driver.armL.rotation.x
        // The cat strolls out, sits down in the way and yawns.
        const stroll = ramp(t, 1.2, 2.6), leave = ramp(t, 9.9, 10.8), big = 1.3 * (1 - leave)
        cat.position.set(lerp(7.1, 8.25, stroll), G + 0.04 + 0.05 * Math.abs(Math.sin(t * 9)) * (stroll > 0 && stroll < 1 ? 1 : 0), LZ + 0.3); cat.scale.setScalar(Math.max(0.01, big * part(t, 1, 1.3)))
        purr.rotation.z = 0.35 * hold(t, 4.6, 4.9, 5.2, 5.5); purr.rotation.y = 1.9 * ramp(t, 7.6, 8); tail.rotation.y = 0.5 * Math.sin(t * 2.6); tail.rotation.x = 0.3 * Math.sin(t * 2.6)
        const joy = hold(t, 7.5, 7.8, 9.5, 9.9)
        locals.forEach(({ p, x: lx, z }, i) => {
          const k = ramp(t, 2.2 + i * 0.25, 3.2 + i * 0.25)
          p.g.position.set(lerp(6.9, lx, k), G + 0.04 + 0.35 * joy * Math.abs(Math.sin(t * 7 + i)), lerp(1.2, z, k)); p.g.rotation.y = lerp(Math.PI / 2, i ? 2.2 : -1.6, k)
          p.walk(t * 10, k > 0 && k < 1 ? 0.7 : 0); p.g.scale.setScalar(Math.max(0.01, 1.45 * part(t, 2.2 + i * 0.25, 2.5 + i * 0.25) * (1 - leave)))
          if (i) { p.armL.rotation.z = -2.4 * joy; p.armR.rotation.z = 2.4 * joy } else { p.armL.rotation.set(-2.6, 0, 0.2); p.armR.rotation.set(-2.6, 0, -0.2) }
        })
        board.rotation.z = 0.15 * Math.sin(t * 6)
      },
      focus: 0.217, look: [8.5, 1.3, 1.2],
    })

    // ---------- Captain Tordenskiold runs out of powder ----------
    const battle = kit.live(root, -12.4, 0, -11.9); battle.rotation.y = -0.15
    const ship = (hull: string, field: string, edge: string, cross: string, coat: string) => {
      const g = kit.live(battle), body = kit.live(g)
      kit.cut(body, hull, [[-0.95, 0.5], [-0.8, -0.1], [0.65, -0.1], [1, 0.38], [0.62, 0.3], [-0.45, 0.28], [-0.5, 0.5]], 0.5)
      kit.cut(body, '#e2b04a', [[-0.9, 0.2], [0.86, 0.22], [0.89, 0.27], [-0.92, 0.26]], 0.53)
      kit.box(body, '#c98a4a', 1.1, 0.03, 0.44, 0.1, 0.27, 0)
      for (const x of [-0.6, -0.25, 0.1, 0.45]) { kit.box(body, '#241d2b', 0.1, 0.09, 0.54, x, 0.06, 0) }
      kit.rod(body, '#7a5a42', [0.85, 0.32, 0], [1.3, 0.55, 0], 0.022)
      for (const [x, h] of [[-0.42, 1.5], [0.38, 1.6]]) { kit.rod(body, '#7a5a42', [x, 0.2, 0], [x, h + 0.15, 0], 0.028); for (const [y, w, u] of [[0.78, 0.66, 0.38], [1.2, 0.5, 0.32]]) { const sail = kit.ball(body, '#fbf3dd', 0.06, x + 0.05, y + u / 2, 0, u / 2, w / 2); sail.rotation.y = 0.5; kit.rod(body, '#7a5a42', [x - w * 0.24, y + u, -w * 0.45], [x + w * 0.24, y + u, w * 0.45], 0.014) } }
      const cap = kit.person(g, 0, 0.29, 0.1, { coat, trousers: '#f4efe2', hair: '#e9e4da', size: 1.4 })
      kit.disk(cap.head, '#1f1d26', 0.14, 0.05, 0, 0.12, 0, 0.12, 3); kit.disk(cap.head, '#e2b04a', 0.145, 0.015, 0, 0.12, 0, 0.145, 3)
      const mug = kit.live(cap.armR, 0.03, -0.17, 0.05); kit.disk(mug, '#c9a04a', 0.055, 0.11); kit.disk(mug, '#ffffff', 0.058, 0.03, 0, 0.1, 0)
      return { g, body, cap, mug, flag: kit.flag(g, -0.93, 0.45, 0, { h: 0.75, field, edge, cross }) }
    }
    const ours = ship('#8a4a30', '#c8202f', '#ffffff', '#ffffff', '#c8372d'), theirs = ship('#4a5a4a', '#23609c', '#f2c230', '#f2c230', '#2f5fa8')
    theirs.flag.rotation.y = Math.PI; theirs.flag.position.x = -0.93
    const truce = kit.live(battle); kit.rod(truce, '#7a5a42', [0, 0, 0], [0, 0.8, 0], 0.016); kit.box(truce, '#ffffff', 0.42, 0.28, 0.015, 0.22, 0.5, 0)
    const dinghy = kit.live(battle); kit.cut(dinghy, '#c98a4a', [[-0.4, 0.17], [-0.32, -0.04], [0.32, -0.04], [0.45, 0.2]], 0.32)
    const envoy = kit.person(dinghy, -0.08, 0.02, 0, { coat: '#ffffff', trousers: '#33405a', hat: '#c8372d', size: 1.25, turn: 0.5 }), keg = kit.live(dinghy, 0.26, 0.15, 0); kit.lathe(keg, '#6e4a30', [[0.09, 0.2], [0.12, 0.1], [0.09, 0], [0, 0]])
    const ask = kit.live(battle), no = kit.live(battle)
    kit.box(ask, '#fff6df', 1.9, 0.34, 0.03, 0, -0.17, -0.03); kit.sign(ask, 'More powder?', 0.28); kit.cone(ask, '#fff6df', 0.09, 0.2, 0, -0.35, -0.03, 4).rotation.x = Math.PI
    kit.box(no, '#fff6df', 0.8, 0.4, 0.03, 0, -0.2, -0.03); kit.sign(no, 'No.', 0.34); kit.cone(no, '#fff6df', 0.09, 0.2, 0, -0.38, -0.03, 4).rotation.x = Math.PI
    const shots = [0, 1, 2, 3, 4].map(() => { const b = kit.live(battle); kit.ball(b, '#1f1d26', 0.09); return b })
    const X1 = 0.1, X2 = 3.7, fires = [1.7, 2.1, 2.5, 2.9, 3.3]
    const smoke = (x: number, n = 12) => sparks.burst(spot(battle, x, 0.35, 0.2), { n, colors: ['#ffffff', '#cfd6de', '#ffcf7a'], gravity: -0.3, up: 0.4, speed: 0.6, size: 0.1 })
    secret('powder', battle, {
      seconds: 12,
      cues: [
        [0.2, () => sound.tune('60 60 67:2', { bpm: 260, voice: 'brass', vol: 0.09 })],
        ...fires.map((at, i): [number, () => void] => [at, () => { sound.hiss({ from: 700, to: 80, dur: 0.5, vol: 0.32 }); sound.note(30, { dur: 0.3, voice: 'wood', vol: 0.3 }); smoke(i % 2 ? X2 - 1 : X1 + 1) }]),
        ...fires.map((at, i): [number, () => void] => [at + 0.55, () => { sparks.burst(spot(battle, i % 2 ? X1 + 0.5 : X2 - 0.5, 0.05, 0.9), { n: 14, colors: ['#ffffff', '#a9ddec'], up: 2 }) }]),
        [4.1, () => { sound.note(84, { dur: 0.05, voice: 'wood', vol: 0.2 }); smoke(X1 + 1, 2) }], [4.4, () => sound.note(84, { dur: 0.05, voice: 'wood', vol: 0.2 })],
        [6.5, () => sound.tune('64:.5 67:.5 71', { bpm: 240, voice: 'wood', vol: 0.16 })],
        [7.6, () => sound.tune('55:.5 48', { bpm: 200, voice: 'brass', vol: 0.12 })],
        [9.2, () => { sound.tune('88 r:.2 91', { bpm: 300, voice: 'glass', vol: 0.14 }); sound.tune('60:.5 64:.5 67:.5 72:2', { bpm: 230, voice: 'brass', vol: 0.09, delay: 0.3 }); sparks.burst(spot(battle, 1.95, 1.2, 0.2), { n: 30, colors: ['#ffffff', '#ffd76a'] }) }],
      ],
      play(t) {
        const come = ramp(t, 0.2, 1.6), near = ramp(t, 8.1, 9), leave = ramp(t, 10.8, 11.8), bob = (k: number) => 0.03 * Math.sin(t * 2.4 + k)
        ours.g.position.set(X1 + 0.72 * near * (1 - leave), t ? bob(0) - bob(0) * (1 - part(t, 0, 0.5)) : 0, 0)
        theirs.g.visible = t > 0; theirs.g.position.set(lerp(7.6, X2, come) - 0.72 * near + 4.6 * leave, bob(1), 0.05); theirs.g.rotation.y = Math.PI * (1 - leave); theirs.g.scale.setScalar(Math.max(0.01, 1.12 * part(come, 0, 0.2) * (1 - part(leave, 0.8, 1))))
        ours.body.rotation.z = fires.reduce((a, f, i) => a + (i % 2 ? 0 : 0.12) * boing(t, f, 9, 3), 0); theirs.body.rotation.z = fires.reduce((a, f, i) => a + (i % 2 ? 0.12 : 0) * boing(t, f, 9, 3), 0)
        shots.forEach((b, i) => { const k = part(t, fires[i], fires[i] + 0.55); b.visible = k > 0 && k < 1; const from = i % 2 ? X2 - 1 : X1 + 1, to = i % 2 ? X1 + 0.5 : X2 - 0.5; b.position.set(lerp(from, to, k), 0.3 + 0.9 * hop(k, 0, 1) - 0.25 * k, 0.3 + 0.6 * k) })
        // White flag up, and a boat across with an empty keg.
        const up = hold(t, 4.6, 5, 8.2, 8.6), row = ramp(t, 4.9, 6.4), back = ramp(t, 8, 8.9)
        truce.visible = up > 0; truce.scale.setScalar(Math.max(0.01, up * 1.2)); truce.position.set(X1 + 0.75, 0.3 + 0.35 * up, 0.15); truce.rotation.y = 0.2 * Math.sin(t * 6)
        dinghy.visible = t > 4.9 && t < 8.95; dinghy.position.set(lerp(X1 + 0.8, X2 - 1.35, row) - 1.4 * back, 0.02 + bob(2), 0.95); dinghy.rotation.y = Math.PI * ramp(t, 7.9, 8.1); dinghy.scale.setScalar(Math.max(0.01, hold(t, 4.9, 5.1, 8.6, 8.9)))
        envoy.armL.rotation.x = envoy.armR.rotation.x = row < 1 || back > 0 ? -0.9 + 0.5 * Math.sin(t * 9) : -1.5; keg.position.y = 0.15 + 0.45 * hold(t, 6.4, 6.7, 7.8, 8); keg.rotation.x = 0.9 * hold(t, 6.6, 6.8, 7.8, 8)
        const q = pop(part(t, 6.4, 6.75)) * (1 - ramp(t, 7.9, 8.1)); ask.visible = q > 0.02; ask.scale.setScalar(Math.max(0.01, q)); ask.position.set(1.55, 1.5, 1.05)
        const n = pop(part(t, 7.5, 7.75)) * (1 - ramp(t, 8.2, 8.4)); no.visible = n > 0.02; no.scale.setScalar(Math.max(0.01, n)); no.position.set(X2 + 0.1, 2, 0.6)
        const cheer = hold(t, 8.9, 9.2, 10.5, 10.8)
        for (const [s, k] of [[ours, 0], [theirs, 1]] as const) {
          s.cap.g.position.x = 0.02 + 0.55 * near * (1 - leave); s.cap.g.position.z = k ? -0.12 : 0.12; s.cap.g.rotation.y = lerp(k ? Math.PI : 0.3, k ? Math.PI + 0.9 : 0.9, part(t, 0.1, 0.6)); s.mug.visible = t > 8.6 && t < 10.9
          s.cap.armR.rotation.x = -2 * cheer - (t > 1.5 && t < 3.4 ? 1.6 : 0); s.cap.armL.rotation.z = -1.1 * hold(t, 4.1, 4.3, 4.7, 4.9) * (k ? 0 : 1)
          s.cap.head.rotation.x = -0.3 * hold(t, 9.7, 9.9, 10.4, 10.6); s.cap.head.rotation.y = (k ? 0.6 * Math.sin(t * 13) * hold(t, 7.4, 7.6, 8, 8.2) : 0)
        }
        ours.cap.armR.rotation.z = 0; ours.cap.g.rotation.z = 0.08 * Math.sin(t * 5) * cheer
      },
      idle(t) { ours.g.position.y = 0.03 * Math.sin(t * 1.3); ours.g.rotation.x = 0.03 * Math.sin(t); ours.cap.armR.rotation.x = -1.7 + 0.15 * Math.sin(t * 2); ours.cap.head.rotation.y = 0.8 * Math.sin(t * 0.8) },
      focus: 0.238, look: [1.9, 0.8, 0], photo: 9.6,
    })

    // ---------- Rosenborg in Milan ----------
    const ground = kit.live(root, 2.3, G, 15.2); ground.rotation.y = -1.1
    kit.box(ground, '#c9ccd2', 2.9, 0.06, 2.1); kit.box(ground, '#5fa84e', 2.4, 0.03, 1.4, 0, 0.06, 0.2); for (const x of [-0.8, 0, 0.8]) kit.box(ground, '#6fb85c', 0.4, 0.034, 1.4, x, 0.06, 0.2)
    for (const z of [-0.47, 0.87]) kit.box(ground, '#ffffff', 2.3, 0.038, 0.025, 0, 0.06, z); for (const x of [-1.14, 0, 1.14]) kit.box(ground, '#ffffff', 0.025, 0.038, 1.34, x, 0.06, 0.2)
    for (let i = 0; i < 3; i++) kit.box(ground, '#aeb4be', 2.9, 0.22 * (i + 1), 0.2, 0, 0.06, -0.62 - i * 0.2)
    const crowd = [0, 1, 2, 3, 4].map((c) => { const g = kit.live(ground); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const x = -1.32 + c * 0.55 + i * 0.137, y = 0.28 + r * 0.22, z = -0.62 - r * 0.2; kit.box(g, '#ffffff', 0.095, 0.13, 0.08, x, y, z); kit.box(g, '#1f1d26', 0.1, 0.03, 0.085, x, y + 0.095, z); kit.ball(g, ['#f0c09a', '#c98a5c', '#f0c09a', '#8a5a3c'][(i + r + c) % 4], 0.045, x, y + 0.175, z) } return g })
    for (const z of [-0.28, 0.68]) kit.rod(ground, '#ffffff', [1.14, 0.06, z], [1.14, 0.85, z], 0.025); kit.rod(ground, '#ffffff', [1.14, 0.85, -0.28], [1.14, 0.85, 0.68], 0.025)
    const net = kit.live(ground, 1.15, 0, 0); for (let i = 0; i < 6; i++) { const z = -0.26 + i * 0.185; kit.rod(net, '#e9eef2', [0, 0.85, z], [0.24, 0.07, z], 0.008) } for (let i = 1; i < 5; i++) kit.rod(net, '#e9eef2', [0.24 - i * 0.05, 0.07 + i * 0.16, -0.28], [0.24 - i * 0.05, 0.07 + i * 0.16, 0.68], 0.008)
    const kitOf = (white: boolean, size: number) => { const p = kit.person(ground, 0, 0.09, 0, { coat: white ? '#ffffff' : '#d0202e', trousers: white ? '#1f1d26' : '#ffffff', hair: white ? '#d9b26a' : '#2b2430', size }); if (!white) for (const a of [0, 1, 2, 3, 4, 5]) kit.rod(p.g, '#1a1820', [Math.cos(a * 1.05) * 0.1, 0.15, Math.sin(a * 1.05) * 0.1], [Math.cos(a * 1.05) * 0.075, 0.33, Math.sin(a * 1.05) * 0.075], 0.022); return p }
    const passer = kitOf(true, 1.2), hero = kitOf(true, 1.2), stopper = kitOf(false, 1.3), keeper = kitOf(false, 1.85)
    const football = kit.live(ground); kit.ball(football, '#ffffff', 0.095); for (const [x, y, z] of [[0, 0, 1], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, -1, 0], [0, 0, -1]]) kit.ball(football, '#1f1d26', 0.035, x * 0.07, y * 0.07, z * 0.07)
    for (const x of [-0.8, 0.8]) kit.rod(ground, '#33394a', [x, 0.6, -1.12], [x, 1.2, -1.12], 0.03)
    const scores = ['MILAN 1–1 RBK', 'MILAN 1–2 RBK'].map((text) => { const b = kit.live(ground, 0, 1.38, -1.1); kit.box(b, '#1f1d26', 2.2, 0.42, 0.06, 0, -0.21, -0.04); kit.sign(b, text, 0.29, 0, 0, 0.01, { bg: '#1f1d26', ink: '#ffd24a', font: '700 84px "Courier New", monospace' }); return b })
    act('milan', ground, {
      seconds: 9,
      cues: [
        [0.1, () => sound.glide(2100, 2300, { dur: 0.35, vol: 0.05 })],
        [1.2, () => sound.note(40, { dur: 0.15, voice: 'wood', vol: 0.3 })],
        [2.3, () => sound.note(47, { dur: 0.12, voice: 'wood', vol: 0.3 })],
        [2.65, () => { sound.hiss({ from: 400, to: 1100, dur: 2.6, vol: 0.3 }); sound.tune('67 67:.5 67:.5 72:2 67 72:3', { bpm: 230, voice: 'brass', vol: 0.09 }); sparks.burst(spot(ground, 0.85, 1.3, -0.35), { n: 44, colors: ['#ffffff', '#1f1d26', '#ffd24a'], up: 2.2 }) }],
        [6.4, () => sound.tune('72:.5 76', { bpm: 200, voice: 'glass' })],
      ],
      play(t) {
        const run = ramp(t, 0.2, 1.15), fly = part(t, 1.2, 2.3), head = part(t, 2.3, 2.6), goal = t >= 2.6 && t < 8.7, cheer = hold(t, 2.7, 3, 5.6, 6), help = ramp(t, 5.7, 6.4), end = ramp(t, 8.2, 8.9)
        passer.g.position.set(lerp(-0.8, -0.65, run * (1 - end)), 0.09 + 0.3 * Math.abs(Math.sin(t * 8)) * cheer, 0.5); passer.g.rotation.y = lerp(0.9, Math.PI / 2, run * (1 - end)); passer.legR.rotation.x = -1.3 * hop(t, 1.05, 1.5)
        const reach = ramp(t, 1.2, 2.2) * (1 - end); hero.g.position.set(lerp(-0.3, 0.4, reach), 0.09 + 0.42 * hop(t, 2, 2.6) + 0.35 * Math.abs(Math.sin(t * 7.3)) * cheer, lerp(0.1, 0.35, reach)); hero.g.position.x += 0.17 * help * (1 - end)
        hero.g.rotation.y = lerp(0.6, Math.PI / 2, reach) - 1.2 * cheer; hero.walk(t * 12, reach > 0 && reach < 1 ? 0.8 : 0)
        for (const p of [passer, hero]) { p.armL.rotation.z = -2.5 * cheer; p.armR.rotation.z = 2.5 * cheer }
        hero.armR.rotation.x = -1.3 * hold(t, 6.1, 6.5, 7.9, 8.3); hero.head.rotation.x = 0.7 * hop(t, 2.2, 2.6)
        stopper.g.position.set(-0.02, 0.09 + 0.2 * hop(t, 2, 2.6), -0.22); stopper.g.rotation.y = 0.2 - 1.2 * hold(t, 1.2, 2, 7.8, 8.6); stopper.armL.rotation.x = stopper.armR.rotation.x = -2.9 * hold(t, 2.7, 3, 7, 7.6)
        // The keeper goes the wrong way, sits down hard, and is offered a hand.
        const dive = ramp(t, 2.25, 2.7), rise = ramp(t, 6.6, 7.2)
        keeper.g.position.set(0.95, 0.09 - 0.24 * dive * (1 - rise) + 0.3 * hop(t, 2.25, 2.7), lerp(0.22, -0.12, dive * (1 - end))); keeper.g.rotation.y = -Math.PI / 2 + 0.75 * dive * (1 - end)
        keeper.legL.rotation.x = keeper.legR.rotation.x = -1.45 * dive * (1 - rise); keeper.armL.rotation.z = -1.3 * (1 - dive) - 2.4 * hop(t, 2.25, 2.9); keeper.armR.rotation.z = 1.3 * (1 - dive) + 2.4 * hop(t, 2.25, 2.9); keeper.head.rotation.x = 0.4 * dive * (1 - rise)
        const y = fly < 1 ? 0.2 + 1.15 * Math.sin(fly * Math.PI * 0.72) / 1 - (fly * 0.0) : lerp(1.1, 0.35, head)
        football.position.set(fly < 1 ? lerp(-0.55, 0.5, fly) : lerp(0.5, 1.24, head), t < 1.2 ? 0.19 : y, fly < 1 ? lerp(0.55, 0.37, fly) : lerp(0.37, 0.52, head))
        if (t > 2.6) football.position.y = Math.max(0.17, 0.35 - (t - 2.6))
        if (end > 0) football.position.lerp(new T.Vector3(-0.55, 0.19, 0.55), end)
        football.rotation.z = t < 0.01 ? 0 : -9 * (fly + head) * (1 - end)
        net.scale.x = 1 + 1.1 * hop(t, 2.5, 3.1)
        crowd.forEach((c, i) => (c.position.y = 0.2 * cheer * Math.abs(Math.sin(t * 7 - i * 0.7))))
        scores[0].visible = !goal; scores[1].visible = goal; scores[1].scale.setScalar(1 + 0.25 * hop(t, 2.6, 3.1))
      },
      idle(t) { const k = Math.abs(Math.sin(t * 3)); football.position.y = 0.3 + 0.32 * k; passer.legR.rotation.x = -0.9 * (1 - k); crowd.forEach((c, i) => (c.position.y = 0.05 * Math.max(0, Math.sin(t * 1.6 - i * 0.8)))) },
      focus: 0.196, look: [0.1, 1.2, 0], photo: 3.5,
    })

    // ---------- the map in a rat's head ----------
    const lab = kit.live(root, -5.1, G, 8.7); lab.rotation.y = -0.75; lab.scale.setScalar(0.85)
    kit.box(lab, '#e9e4da', 2.95, 0.05, 2.35); kit.box(lab, '#2a3040', 2.75, 0.03, 2.15, 0, 0.05, 0)
    for (const z of [-1.12, 1.12]) kit.box(lab, '#f4efe2', 2.95, z < 0 ? 0.34 : 0.14, 0.08, 0, 0.04, z); for (const x of [-1.42, 1.42]) kit.box(lab, '#f4efe2', 0.08, 0.2, 2.3, x, 0.04, 0)
    const spots: [number, number][] = []
    for (let r = 0; r < 4; r++) for (let i = 0; i < (r % 2 ? 3 : 4); i++) { const j = r % 2 ? 2 - i : i; spots.push([(r % 2 ? -0.6 : -0.9) + j * 0.6, 0.78 - r * 0.52]) }
    const gold = kit.lit('#ffb52e'), dots = spots.map(([x, z]) => { const d = kit.live(lab, x, 0.085, z); kit.disk(d, gold, 0.17, 0.015, 0, 0, 0, 0.17, 6); return d }), crumbs = spots.map(([x, z], i) => { const d = kit.live(lab, x, 0.08, z); kit.box(d, '#8a5230', 0.09, 0.05, 0.08).rotation.y = i; return d })
    const net2 = kit.live(lab); spots.forEach(([x, z], i) => { kit.ball(net2, gold, 0.055, x, 0.1, z); spots.forEach(([u, v], j) => { if (j > i && Math.hypot(u - x, v - z) < 0.65) kit.rod(net2, gold, [x, 0.1, z], [u, 0.1, v], 0.014) }) })
    const route = new T.CatmullRomCurve3([[-1.15, 0.9], ...spots, [0.4, -0.2]].map(([x, z]) => new T.Vector3(x, 0.08, z)), false, 'catmullrom', 0.6)
    const rat = kit.live(lab), ratFur = '#f1ece4', torso = kit.live(rat)
    kit.ball(torso, ratFur, 0.24, -0.04, 0.17, 0, 0.16, 0.15); kit.ball(torso, '#5a4a4a', 0.14, 0.12, 0.2, 0, 0.13, 0.13)
    const snout = kit.live(torso, 0.25, 0.23, 0); kit.ball(snout, '#5a4a4a', 0.13, 0, 0, 0, 0.1, 0.095); kit.cone(snout, '#5a4a4a', 0.075, 0.16, 0.08, -0.02, 0, 8).rotation.z = -Math.PI / 2; kit.ball(snout, '#e88a9a', 0.026, 0.25, -0.02, 0); for (const s of [-1, 1]) { kit.ball(snout, '#e8a0a8', 0.065, -0.06, 0.12, s * 0.09, 0.07, 0.025); kit.ball(snout, '#14101a', 0.02, 0.08, 0.05, s * 0.068) }
    kit.tube(torso, '#e8a0a8', [[-0.25, 0.13, 0], [-0.42, 0.07, 0.06], [-0.58, 0.08, -0.04], [-0.72, 0.13, 0.04]], 0.02)
    for (const [x, z] of [[-0.14, -0.1], [-0.14, 0.1], [0.13, -0.1], [0.13, 0.1]]) kit.ball(rat, '#e8a0a8', 0.045, x, 0.03, z, 0.03)
    const medal = kit.live(lab); kit.disk(medal, '#e2b04a', 0.17, 0.035, 0, 0, 0).rotation.x = Math.PI / 2; kit.disk(medal, '#ffd76a', 0.13, 0.045, 0, 0, 0).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.rod(medal, '#2f6fa8', [s * 0.03, 0.15, 0], [s * 0.14, 0.42, -0.02], 0.022)
    const visit = spots.map(([x, z]) => { let best = 0, d = 9; for (let i = 0; i <= 200; i++) { const v = route.getPointAt(i / 200), e = Math.hypot(v.x - x, v.z - z); if (e < d) { d = e; best = i / 200 } } return best })
    const RUN = [0.4, 5]
    secret('grid', lab, {
      seconds: 10,
      cues: [
        ...visit.map((k, i): [number, () => void] => [lerp(RUN[0], RUN[1], k), () => sound.note([60, 62, 64, 67, 69][i % 5] + 12 * Math.floor(i / 5), { dur: 0.3, voice: 'glass', vol: 0.1 })]),
        [5.4, () => { sound.glide(300, 900, { dur: 1, vol: 0.06 }); sound.tune('72 76 79 84', { bpm: 360, voice: 'glass' }) }],
        [7.2, () => sound.glide(1400, 500, { dur: 0.4, vol: 0.07 })],
        [8.1, () => { sound.tune('67:.5 67:.5 72:2', { bpm: 230, voice: 'brass', vol: 0.09 }); sparks.burst(lab.localToWorld(new T.Vector3(0.4, 0.9, -0.2)), { n: 30, colors: ['#ffd76a', '#ffffff', '#8a5230'] }) }],
      ],
      play(t) {
        const k = part(t, RUN[0], RUN[1]), d = route.getTangentAt(k), stand = hold(t, 7.7, 8.1, 9.3, 9.7), home = ramp(t, 9.5, 9.95)
        route.getPointAt(k, rat.position); rat.rotation.y = lerp(Math.atan2(-d.z, d.x), -0.9, ramp(t, 5, 5.4))
        if (home > 0) { rat.position.lerp(route.getPointAt(0), home); const d0 = route.getTangentAt(0); rat.rotation.y = lerp(-0.9, Math.atan2(-d0.z, d0.x), home) }
        rat.scale.setScalar(1.35); rat.position.y = 0.08 + (k > 0 && k < 1 ? 0.035 * Math.abs(Math.sin(t * 22)) : 0)
        torso.rotation.z = 0.95 * stand; torso.position.y = 0.1 * stand; snout.rotation.z = -0.5 * stand + (t > 5 && t < 7 ? 0.35 : 0)
        const gone = ramp(t, 9.4, 9.8)
        dots.forEach((o, i) => { const on = pop(part(k, visit[i], visit[i] + 0.05)) * (1 - ramp(t, 6.2, 6.8)); o.visible = on > 0.01 && k >= visit[i]; o.scale.set(Math.max(0.01, on), 1, Math.max(0.01, on)) })
        crumbs.forEach((o, i) => { o.visible = k < visit[i] || gone > 0; o.scale.setScalar(gone > 0 ? Math.max(0.01, gone) : 1) })
        // The pattern lifts off the floor, and folds itself into the rat's head.
        const rise = ramp(t, 5.2, 6.2), fold = ramp(t, 6.7, 7.5), s = Math.max(0.01, (1 - fold) * part(t, 5.1, 5.3))
        net2.visible = t > 5.1 && fold < 1; net2.scale.setScalar(s); net2.position.set(0.55 * fold, 1.05 * rise - 0.5 * fold, -0.1 * fold); net2.rotation.x = 0.35 * rise; net2.rotation.y = 0.5 * Math.sin((t - 5.2) * 1.4) * rise
        const m = part(t, 7.5, 8.05); medal.visible = t > 7.5 && t < 9.5; medal.position.set(0.52, lerp(2.2, 0.42, m * m), 0.12); medal.rotation.y = 0.35; medal.scale.setScalar(Math.max(0.01, 1.2 * (1 - ramp(t, 9.1, 9.45))))
      },
      idle(t) { snout.rotation.z = 0.15 * Math.sin(t * 9) * Math.max(0, Math.sin(t * 0.8)); snout.rotation.y = 0.35 * Math.sin(t * 1.1) },
      focus: 0.21, look: [0, 0.8, 0], photo: 6.2,
    })
  },
})

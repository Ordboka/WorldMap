import * as T from 'three'
import { TAU, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import * as vehicles from '@/locations/norway/vehicles'
import { gap } from './lots'
import type place from './location'
import type { World3D } from '@/engine/world'
import type { inhabitants } from './inhabitants'

export function townShows({ kit, root, sound, sparks, secret, act, every }: World3D<keyof typeof place.secrets>, context: ReturnType<typeof inhabitants>) {
  const { onHill, parkX, parkZ, H, lots, leafy, awnings, folk, coats, hairs, skins, plazaX, plazaZ, water, around, ux, uz, trams, cars, bus, show } = context
  // ---------- Torshovparken: the bandstand, and the school band that comes marching up to it ----------
  const top = onHill(parkX, parkZ), park = kit.live(root, parkX, H, parkZ), py = top - 0.05, hillY = (x: number, z: number) => onHill(parkX + x, parkZ + z)
  kit.disk(park, '#e9e2d3', 0.62, 0.17, 0, py, -0.5, 0.62, 8); kit.cone(park, '#5f7f76', 0.8, 0.42, 0, py + 0.95, -0.5, 8); kit.disk(park, '#fff6e6', 0.7, 0.06, 0, py + 0.9, -0.5, 0.7, 8); kit.ball(park, '#e2b04a', 0.05, 0, py + 1.4, -0.5)
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; kit.rod(park, '#ffffff', [Math.cos(a) * 0.54, py + 0.15, -0.5 + Math.sin(a) * 0.54], [Math.cos(a) * 0.54, py + 0.92, -0.5 + Math.sin(a) * 0.54], 0.025) }
  for (let i = 0; i < 13; i++) { const a = 0.35 + i * 0.47, d = i % 2 ? 2.35 : 1.75; if (Math.sin(a) < 0.82 && !lots.some((p) => gap(p, parkX + Math.cos(a) * d * 1.1, parkZ + Math.sin(a) * d) < 0.3)) leafy(park, Math.cos(a) * d * 1.1, Math.sin(a) * d, 0.9, hillY(Math.cos(a) * d * 1.1, Math.sin(a) * d) - 0.03) }
  ;[[-1.2, 0.9], [1.35, 0.7], [0.75, 1.75], [-0.75, 1.9]].forEach(([x, z], i) => { const y = hillY(x, z); kit.disk(park, awnings[i], 0.24, 0.03, x, y, z, 0.24, 12); folk(park, x - 0.09, y + 0.02, z, i + 2, 2.8, true); folk(park, x + 0.11, y + 0.02, z, i + 5, 3.4, true) })
  const kite = kit.live(park), flyer = folk(park, 1.7, hillY(1.7, -0.6), -0.6, 2, 0.9), kiteAt = [flyer.position.x, flyer.position.y + 0.3, flyer.position.z]; kit.cut(kite, '#d8323f', [[0, -0.3], [0.2, 0.05], [0, 0.22], [-0.2, 0.05]], 0.015); kit.cut(kite, '#ffd24a', [[0, -0.3], [0.2, 0.05], [0, 0.05]], 0.02); for (let i = 0; i < 4; i++) kit.box(kite, coats[i * 2], 0.08, 0.035, 0.015, 0.03 * (i % 2 ? 1 : -1), -0.4 - i * 0.1, 0)
  const string = kit.live(park, ...(kiteAt as [number, number, number])); kit.rod(string, '#fffaf0', [0, 0, 0], [0, 1, 0], 0.006); const pull = new T.Vector3(), skyward = new T.Vector3(0, 1, 0)
  every((t) => { kite.position.set(kiteAt[0] + 0.85 + 0.35 * Math.sin(t * 0.7), kiteAt[1] + 1.75 + 0.2 * Math.sin(t * 1.3), kiteAt[2] - 0.2 + 0.2 * Math.cos(t * 0.9)); kite.rotation.z = -0.35 + 0.25 * Math.sin(t * 1.6); pull.copy(kite.position).sub(string.position); string.scale.y = pull.length(); string.quaternion.setFromUnitVectors(skyward, pull.normalize()) })
  const band = Array.from({ length: 7 }, (_, i) => {
    const p = kit.person(park, 0, 0, 0, { coat: '#24407a', trousers: '#24407a', hair: hairs[i % 5], skin: skins[i % 4], size: 1.05 }), brass = '#e9b740'
    kit.disk(p.head, '#c8372d', 0.075, 0.12, 0, 0.13, 0); kit.ball(p.head, '#ffffff', 0.03, 0, 0.28, 0.05)
    if (i === 0) kit.rod(p.armR, '#f4efe2', [0.03, -0.12, 0], [0.03, -0.12, 0.42], 0.012)
    else if (i === 6) { const b = kit.disk(p.g, '#f6f1e2', 0.16, 0.14, 0, 0.27, 0.13); b.rotation.x = Math.PI / 2; for (const z of [0.13, 0.26]) kit.ring(p.g, '#c8372d', 0.16, 0.012, 0, 0.27, z) }
    else if (i === 5) { kit.lathe(p.g, brass, [[0.02, 0], [0.05, 0.16], [0.08, 0.28], [0.17, 0.36]], 0.13, 0.28, 0.02); kit.ring(p.g, brass, 0.1, 0.03, 0.08, 0.26, 0.1) }
    else { const h = kit.lathe(p.g, brass, [[0.012, 0], [0.016, 0.17], [0.065, 0.25]], 0, 0.42, 0.09); h.rotation.x = Math.PI / 2 }
    return p
  })
  const march = '67 72 72 74 76 72 76 74 71 67 71 74 72:2 67 r 72 76 76 77 79 76 79 77 74 71 74 77 76 74 72:2', beats = 0.23
  let blown = 0
  act('park', park, {
    seconds: 11,
    cues: [
      ...Array.from({ length: 34 }, (_, i): [number, () => void] => [0.3 + i * beats, () => { sound.note(i % 2 ? 58 : 36, { voice: 'wood', dur: 0.09, vol: i % 2 ? 0.08 : 0.24 }); if (i % 4 === 3) sound.hiss({ from: 3200, to: 2600, dur: 0.08, vol: 0.07 }) }]),
      [2.6, () => sound.tune(march, { bpm: 60 / beats, voice: 'brass', vol: 0.09 })], ...Array.from({ length: 15 }, (_, i): [number, () => void] => [2.6 + i * beats * 2, () => sound.note([48, 43, 48, 43, 47, 43, 48, 43][i % 8], { voice: 'brass', dur: 0.2, vol: 0.07 })]),
      [10, () => sparks.burst(park.localToWorld(new T.Vector3(0, py + 1.2, 0.2)), { n: 50, colors: ['#ffd24a', '#c8372d', '#ffffff', '#24407a'], up: 2.6 })],
    ],
    play(t, dt) {
      const on = t > 0 && t < 10.8, away = ramp(t, 10.3, 10.8)
      band.forEach((p, i) => {
        // Up the south slope in single file, then a half circle in front of the bandstand.
        const k = part(t, 0.2 + i * 0.22, 3 + i * 0.22), a = Math.PI * (0.12 + 0.76 * (i / 6)), z = lerp(2.75, 0.25, k), end = ramp(t, 3.4 + i * 0.15, 4.4 + i * 0.15), x = lerp(0.12 * Math.sin(k * 6), i === 0 ? 0 : -Math.cos(a) * 0.85, end), zz = lerp(z, i === 0 ? 0.95 : -0.05 + Math.sin(a) * 0.28, end), moving = k < 1 || (end > 0 && end < 1)
        p.g.visible = on && k > 0; p.g.scale.setScalar(Math.max(0.01, 1.05 * Math.min(1, k * 8) * (1 - away)))
        p.g.position.set(x, Math.max(hillY(x, zz), Math.hypot(x, zz + 0.5) < 0.62 ? py + 0.17 : 0) + (moving ? 0 : 0.05 * Math.abs(Math.sin((t * Math.PI) / beats / 2 + i))), zz); p.g.rotation.y = Math.PI * (1 - (i === 0 ? 0 : end)); p.walk((t * Math.PI) / beats, moving ? 0.6 : 0)
        p.armL.rotation.x = i === 6 ? -1 - 0.4 * Math.sin((t * Math.PI) / beats) : -1.45; p.armR.rotation.x = i === 6 ? -1 + 0.4 * Math.sin((t * Math.PI) / beats) : i === 0 ? -1.2 - 0.7 * Math.sin((t * Math.PI) / beats) : -1.45
      })
      if (t > 3 && t < 10 && (blown += dt) > 0.4) { blown = 0; sparks.burst(park.localToWorld(new T.Vector3((Math.random() - 0.5) * 1.2, py + 0.7, 0.3)), { n: 2, colors: ['#ffd24a', '#ffffff'], up: 1.1, speed: 0.3, gravity: -0.1, life: 1.5, size: 0.05 }) }
    },
    focus: 0.25, look: [0, 1.5, 0.3],
  })

  // ---------- Oksefontenen: the Torshov bull, on its eight-sided square ----------
  const plaza = kit.live(root, plazaX, H, plazaZ), basin = kit.live(plaza, 0, 0.1, 0), bronze = '#5f6f58', dark = '#465343'
  plaza.rotation.y = -0.25
  kit.disk(plaza, '#dccfb2', 1.04, 0.05, 0, 0, 0, 1.04, 8).rotation.y = Math.PI / 8; kit.disk(plaza, '#cbbd9e', 0.88, 0.055, 0, 0, 0, 0.88, 8).rotation.y = Math.PI / 8
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.box(plaza, '#a9a294', 0.56, 0.2, 0.09, Math.cos(a) * 0.64, 0.04, Math.sin(a) * 0.64).rotation.y = Math.PI / 2 - a }
  kit.disk(basin, water, 0.64, 0.08, 0, 0, 0, 0.64, 8).rotation.y = Math.PI / 8
  kit.box(plaza, '#b5ad9d', 0.72, 0.5, 0.4, 0, 0.04, 0); kit.box(plaza, '#c4bcab', 0.8, 0.07, 0.48, 0, 0.52, 0)
  for (const s of [-1, 1]) for (const x of [-0.2, 0.2]) kit.tube(plaza, '#d8f1f6', [[x, 0.38, s * 0.2], [x, 0.41, s * 0.3], [x, 0.18, s * 0.4]], 0.016)
  // `beast` is the animal and `twenty` the bus he turns into; they share one place in the world, `bull`.
  const hide = new T.MeshStandardMaterial({ color: bronze, roughness: 0.75 }), green = new T.Color(bronze), busRed = new T.Color('#dd2a33')
  const bull = kit.live(plaza), beast = kit.live(bull), skull = kit.live(beast, 0.3, 0.44, 0), whisk = kit.live(beast, -0.33, 0.42, 0)
  kit.ball(beast, hide, 0.33, 0, 0.35, 0, 0.17, 0.15); kit.ball(beast, hide, 0.19, 0.17, 0.42, 0, 0.19, 0.155); kit.ball(beast, hide, 0.15, -0.22, 0.36, 0, 0.15, 0.135)
  kit.ball(skull, hide, 0.12, 0.08, 0, 0, 0.1, 0.09); kit.ball(skull, dark, 0.07, 0.19, -0.05, 0, 0.055, 0.06)
  const horn = (p: T.Object3D, s: number, x = 0, y = 0) => kit.tube(p, '#d9d2b8', [[x + 0.06, y + 0.07, s * 0.06], [x + 0.08, y + 0.1, s * 0.16], [x + 0.13, y + 0.2, s * 0.18]], 0.02)
  for (const s of [-1, 1]) { horn(skull, s); kit.ball(skull, '#1f2620', 0.014, 0.15, 0.03, s * 0.065); kit.ball(skull, hide, 0.045, 0.02, 0.03, s * 0.12, 0.02, 0.05) }
  kit.rod(whisk, hide, [0, 0, 0], [-0.07, -0.24, 0], 0.014); kit.ball(whisk, dark, 0.03, -0.07, -0.26, 0, 0.05)
  const hooves = [[0.2, -1], [0.2, 1], [-0.22, -1], [-0.22, 1]].map(([x, s]) => { const g = kit.live(beast, x, 0.27, s * 0.08); kit.rod(g, hide, [0, 0, 0], [0, -0.25, 0], 0.036); kit.box(g, dark, 0.085, 0.045, 0.07, 0.005, -0.27, 0); return g })
  const twenty = vehicles.bus(kit, kit.live(bull), 'oslo', { len: 0.98, h: 0.36, w: 0.28, to: ['20 Skøyen', '20 Galgeberg'] }); twenty.visible = false
  for (const s of [-1, 1]) horn(twenty, s, 0.32, 0.38)
  const fans = [[-0.57, 0.54, 2.4], [0.58, 0.53, -2.4]].map(([x, z, turn], i) => kit.person(plaza, x, 0.05, z, { coat: ['#e9b23b', '#c8553d'][i], hair: hairs[i], size: 0.85, turn }))
  // The way he goes: from the south of the square one and a half times around it, then the route of the real 20: over
  // Vogts gate, Bentsebrugata, the bridge and Arendalsgata to Sagene church. Home over Vøyenbrua, into the square again.
  const lap = Array.from({ length: 28 }, (_, i) => around(90 - i * 20)[0]), tour: [number, number][] = [...lap, [8.95, 1.2], [8.95, 0.1], [8.5, -0.65], [7.6, -0.93], [6.6, -1.1], [5.7, -1.85], [4.9, -2.5], [3.6, -2.3], [2.5, -2.55], [2.1, -4], [ux + 0.17, uz + 1.05], [ux - 0.13, uz - 0.85], [0.55, -8.55], [-0.25, -8.45], [-1, -7.95], [-1.7, -7.75], [-3.4, -8.12], [-4.5, -7.8], [-4.85, -7], [-5, -4.5], [-5.05, -2.2], [-4.5, -1.6], [-3.1, -1.5], [-0.9, -1], [1.4, 0.1], [3.5, 0.4], [3.95, 0.9], [3.7, 2], [3.75, 2.8], [4.4, 3.1], [5.4, 3.1], [6.9, 3.1], ...around(175, 155, 135, 112, 90)]
  const way = new T.CatmullRomCurve3(tour.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); way.arcLengthDivisions = 900
  const pace = (t: number) => ramp(t, 2.2, 4.6) * (1 - ramp(t, 13.2, 14.6)), gone = [0]
  for (let i = 1; i <= 300; i++) gone.push(gone[i - 1] + pace(i * 0.05))
  const far = (t: number) => { const u = Math.min(299.99, Math.max(0, t / 0.05)), i = Math.floor(u); return lerp(gone[i], gone[i + 1], u - i) / gone[300] }
  const here = new T.Vector3(), ahead = new T.Vector3(), lens = kit.live(root, plazaX, H + 0.6, plazaZ), traffic = [...trams.flatMap((v) => v.cars), ...cars.map((v) => v.g), bus]
  const snort = (n: number) => sparks.burst(skull.localToWorld(new T.Vector3(0.26, -0.04, 0)), { n, colors: ['#ffffff', '#dfe8ea'], up: 0.6, speed: 0.5, gravity: -0.1, life: 0.8, size: 0.05 })
  const poof = (n: number, colors: string[]) => sparks.burst(bull.localToWorld(new T.Vector3(0, 0.3, 0)), { n, colors, up: 1.3, speed: 1, gravity: -0.1, life: 0.9, size: 0.09 })
  const thud = () => { sound.note(33, { voice: 'wood', vol: 0.35 }); poof(14, ['#e4d6b6', '#cfc3a8']) }, toot = () => sound.tune('67 67:2', { bpm: 330, voice: 'brass', vol: 0.09 })
  let trail = 0
  secret('bull', plaza, {
    seconds: 17,
    cues: [
      [0.4, () => { sound.glide(150, 95, { dur: 0.7, type: 'sawtooth', vol: 0.1 }); snort(14) }], ...[1.1, 1.4, 1.7].map((s): [number, () => void] => [s, () => { sound.note(36, { voice: 'wood', vol: 0.3, dur: 0.12 }); snort(5) }]),
      [2.3, thud], ...Array.from({ length: 11 }, (_, i): [number, () => void] => [2.55 + 1.5 * (i / 11) ** 0.8, () => sound.note(i % 2 ? 43 : 38, { voice: 'wood', vol: 0.22, dur: 0.08 })]),
      [3.95, () => { sound.glide(110, 420, { dur: 0.5, type: 'sawtooth', vol: 0.09 }); poof(46, ['#d8323f', '#ffffff', '#ffc94a']) }], [4.75, toot], [5.2, () => sound.glide(75, 105, { dur: 2.6, type: 'sawtooth', vol: 0.035 })],
      [8.05, () => sound.glide(180, 560, { dur: 0.45, vol: 0.09 })], [8.85, thud],
      [9.05, () => sound.note(72, { voice: 'bell', vol: 0.12 })], [9.6, () => sound.note(67, { voice: 'bell', vol: 0.12 })], [10, () => sound.glide(105, 80, { dur: 3.4, type: 'sawtooth', vol: 0.035 })], [13.5, toot],
      [14.7, () => { sound.glide(420, 110, { dur: 0.45, type: 'sawtooth', vol: 0.09 }); poof(46, ['#5f6f58', '#ffffff', '#ffc94a']) }], [15.95, thud], [16.2, () => { snort(12); sound.tune('60 64 67 72:2', { bpm: 330, voice: 'brass', vol: 0.08 }) }],
    ],
    play(t, dt) {
      const down = ramp(t, 1.8, 2.3), up = ramp(t, 15.35, 15.95), off = down * (1 - up), k = far(t), u = k * way.getLength(), moving = pace(t)
      way.getPointAt(k, here); way.getTangentAt(k, ahead)
      // Keep to the right, except in the square. What is in the way is jumped over, trams included.
      const lane = 0.1 * ramp(Math.hypot(here.x - plazaX, here.z - plazaZ), 1.4, 2.2); here.x -= ahead.z * lane; here.z += ahead.x * lane
      // The paper maker's vat stands right behind the bridge.
      let lift = 1.2 * (1 - ramp(Math.hypot(here.x - 0.6, here.z + 8.6), 0.7, 1.8)) * down
      if (moving > 0) for (const v of traffic) if (v.visible) { const x = v.position.x - here.x, z = v.position.z - here.z; lift = Math.max(lift, 0.55 * (1 - ramp(Math.abs(x * ahead.x + z * ahead.z), 0.8, 1.5)) * (1 - ramp(Math.abs(x * ahead.z - z * ahead.x), 0.24, 0.36))) }
      const bridges = 0.2 * (1 - ramp(Math.hypot(here.x - ux, here.z - uz), 0.9, 1.5)) + 0.1 * (1 - ramp(Math.hypot(here.x + 3.15, here.z + 1.5), 1.1, 1.6))
      const be = part(t, 3.95, 4.45) * (1 - part(t, 14.7, 15.1)), coat = ramp(t, 2.5, 3.95) * (1 - ramp(t, 14.7, 15.5)), run = moving * (1 - be), stride = u * 5.5, turn = plaza.rotation.y, x = here.x - plazaX, z = here.z - plazaZ
      bull.position.set((x * Math.cos(turn) - z * Math.sin(turn)) * off, lerp(0.59, 0.05 + bridges + lift, off) + 0.4 * hop(t, 1.8, 2.3) + 0.45 * hop(t, 15.35, 15.95) + 0.09 * run * Math.abs(Math.sin(stride / 2)), (x * Math.sin(turn) + z * Math.cos(turn)) * off)
      bull.rotation.y = (Math.atan2(-ahead.z, ahead.x) - turn) * (off > 0 ? 1 : 0) * (t < 2.3 ? down : t > 15.35 ? 1 - up : 1); bull.rotation.z = 0.13 * run * Math.sin(stride) + 0.35 * (hop(t, 1.8, 2.05) - hop(t, 2.05, 2.3)) + 0.3 * (hop(t, 15.35, 15.65) - hop(t, 15.65, 15.95))
      // He grows longer and redder while he runs, until the bus takes over. The horns stay.
      hide.color.lerpColors(green, busRed, coat); beast.visible = be < 0.6; beast.scale.set(1 + 0.35 * coat, 1, 1).multiplyScalar(Math.max(0.01, 1 - be * 0.7))
      twenty.visible = be > 0.02; vehicles.says(twenty, t < 8.9 ? 0 : 1); twenty.scale.setScalar(Math.max(0.01, pop(be))); twenty.rotation.x = 0.03 * Math.sin(t * 17) * moving; twenty.position.y = 0.012 * Math.abs(Math.sin(t * 21)) * be
      skull.rotation.z = -0.35 * hold(t, 0.9, 1.1, 1.7, 1.9) - 0.3 * run; skull.rotation.y = 0.35 * Math.sin(t * 11) * hold(t, 0.2, 0.4, 0.8, 1)
      hooves.forEach((h, i) => (h.rotation.z = 0.95 * run * Math.sin(stride + (i > 1 ? 2.2 : 0) + (i % 2) * 0.5))); hooves[1].rotation.z -= 0.9 * Math.max(0, Math.sin((t - 0.95) * (TAU / 0.3))) * hold(t, 0.95, 1, 1.7, 1.8)
      whisk.rotation.x = 0.9 * Math.sin(t * 9) * hold(t, 0.1, 0.4, 16, 16.8); whisk.rotation.z = -1.1 * run
      fans.forEach((p, i) => { const joy = hold(t, 4, 4.3, 5.6, 6.1) + hold(t, 13.9, 14.3, 16.2, 16.8); p.armL.rotation.z = -2.6 * joy + 0.3 * joy * Math.sin(t * 13 + i); p.armR.rotation.z = -p.armL.rotation.z; p.g.position.y = 0.05 + 0.12 * joy * Math.abs(Math.sin(t * 8 + i)) })
      const follow = hold(t, 4.9, 6, 13.2, 14.4); lens.position.set(lerp(plazaX, here.x, follow), H + 0.6 - 0.2 * follow, lerp(plazaZ, here.z, follow))
      if (moving > 0.3 && (trail += dt) > 0.09) { trail = 0; sparks.burst(bull.localToWorld(new T.Vector3(-0.5, 0.06, 0)), { n: 2, colors: be > 0.5 ? ['#ffffff', '#e8e4da'] : ['#e4d6b6', '#cfc3a8'], up: 0.4, speed: 0.3, gravity: -0.05, life: 0.6, size: 0.06 }) }
    },
    focus: 0.17, look: lens, photo: 4.95,
  })

  // ---------- Soria Moria: a cinema named after a castle ----------
  const palace = kit.live(root, 3.7, H, -4.1), stone = '#efd9ae', gold = '#f0b93a'
  palace.rotation.y = 0.4
  kit.box(palace, stone, 1.9, 1.15, 1.5); kit.box(palace, '#fff6e6', 2, 0.07, 1.6, 0, 1.12, 0); kit.box(palace, '#a3563f', 1.8, 0.07, 1.4, 0, 1.18, 0); kit.box(palace, '#e2c691', 1.94, 0.12, 1.54)
  for (let i = 0; i < 4; i++) kit.disk(palace, '#fffaf0', 0.065, 0.78, -0.54 + i * 0.36, 0.12, 0.86, 0.055, 10); kit.box(palace, '#fff6e6', 1.3, 0.1, 0.24, 0, 0.9, 0.83); kit.cut(palace, '#fff6e6', [[-0.66, 0], [0.66, 0], [0, 0.26]], 0.2, 0, 1, 0.84); kit.box(palace, '#cfc3a8', 1.4, 0.1, 0.34, 0, 0, 0.88)
  for (const x of [-0.36, 0, 0.36]) kit.box(palace, kit.window, 0.2, 0.5, 0.03, x, 0.12, 0.76); for (const s of [-1, 1]) { for (const z of [-0.45, 0, 0.45]) for (const y of [0.25, 0.7]) kit.box(palace, kit.window, 0.03, 0.3, 0.17, s * 0.955, y, z); kit.box(palace, kit.window, 0.14, 0.6, 0.03, s * 0.8, 0.3, 0.76) }
  kit.sign(palace, 'SORIA MORIA', 0.2, 0, 0.8, 0.965, { bg: '#7a2233', ink: '#ffe3a0' })
  const towers = [[0, 0, 0.24, 1.35], [-0.5, 0.2, 0.17, 0.9], [0.5, 0.2, 0.17, 0.9], [-0.72, -0.4, 0.14, 0.6], [0.72, -0.4, 0.14, 0.6]].map(([x, z, r, h]) => { const g = kit.live(palace, x, 1.24, z); kit.disk(g, '#ffd873', r, h, 0, 0, 0, r * 0.88, 12); kit.disk(g, gold, r * 1.25, 0.09, 0, h - 0.04, 0, r * 1.25, 12); kit.cone(g, '#d9582f', r * 1.3, r * 3, 0, h + 0.04, 0, 12); kit.ball(g, gold, 0.035, 0, h + 0.05 + r * 3, 0); kit.box(g, '#6a3f2a', r * 0.5, r * 1.1, 0.04, 0, h * 0.5, r * 0.94); kit.box(g, '#c8372d', 0.16, 0.09, 0.012, 0.08, h + 0.1 + r * 3, 0); return g })
  const hero = kit.person(palace, 0, 1.24, 0.5, { coat: '#c8372d', trousers: '#6f5a3a', hair: '#e0b04a', size: 1.15 }), shine = kit.halo(palace, '#ffc94a', 4.2, 0, 2.2, 0, { strength: 0.75, always: true })
  act('soria', palace, {
    seconds: 9,
    cues: [
      [0.2, () => { sound.hiss({ from: 300, to: 900, dur: 0.6, vol: 0.12 }); sound.tune('60 64 67', { bpm: 260, voice: 'organ', vol: 0.08 }) }],
      ...[4, 3, 2, 1, 0].map((n, i): [number, () => void] => [1 + i * 0.4, () => { sound.note([60, 64, 67, 72, 76][i], { voice: 'glass', dur: 0.8 }); sound.note(38 + i, { voice: 'wood', vol: 0.2 }); sparks.burst(towers[n].getWorldPosition(new T.Vector3()), { n: 14, colors: ['#ffd76a', '#fff6dd'], up: 1.8 }) }]),
      [3.7, () => { sound.tune('72:1 72:.5 76:.5 79:2 77:1 76:1 79:3', { bpm: 210, voice: 'brass', vol: 0.09 }); sparks.burst(palace.localToWorld(new T.Vector3(0, 3.2, 0.2)), { n: 70, colors: ['#ffd24a', '#ffffff', '#f0a63a'], up: 2.6 }) }], [7.8, () => sound.tune('79 76 72 67', { bpm: 380, voice: 'glass' })],
    ],
    play(t) {
      towers.forEach((g, i) => { const a = 1 + (4 - i) * 0.4, k = t < a ? 0 : pop(part(t, a, a + 0.5)) * (1 - ramp(t, 7.7 + i * 0.08, 8.3 + i * 0.08)); g.visible = k > 0.01; g.scale.set(1, Math.max(0.01, k), 1) })
      const k = pop(part(t, 3.2, 3.6)) * (t < 3.2 ? 0 : 1 - ramp(t, 7.4, 7.8)); show(hero.g, k, 1.15); hero.g.position.y = 1.24 + 0.16 * Math.abs(Math.sin(t * 5)) * hold(t, 3.7, 3.9, 6.8, 7.2); hero.armL.rotation.z = -2.4 + 0.4 * Math.sin(t * 10); hero.armR.rotation.z = 2.4 + 0.4 * Math.sin(t * 10)
      ;(shine.material as T.SpriteMaterial).opacity = 0.75 * hold(t, 1.5, 3.6, 7.2, 8.2); shine.visible = t > 1.5
    },
    focus: 0.26, look: [0, 1.7, 0.2],
  })

  // ---------- Syverkiosken: twelve square metres of sausages ----------
  const kiosk = kit.live(root, -10.8, 0, 11.45), stand = kit.live(kiosk), red = '#c8372d'
  kit.box(stand, '#f6ecd2', 1.05, 0.72, 0.6); kit.box(stand, red, 1.07, 0.2, 0.62); kit.box(stand, '#3a3036', 0.68, 0.3, 0.05, -0.05, 0.32, 0.29); kit.box(stand, kit.glow('#ffd58a', '#7a5a42'), 0.62, 0.24, 0.05, -0.05, 0.35, 0.295); kit.box(stand, '#e9dcc0', 0.76, 0.035, 0.16, -0.05, 0.3, 0.36); kit.box(stand, red, 1.2, 0.07, 0.78, 0, 0.72, 0.02)
  for (let i = 0; i < 7; i++) kit.box(stand, i % 2 ? '#fff6e6' : red, 0.15, 0.025, 0.26, -0.45 + i * 0.15, 0.66, 0.42).rotation.x = 0.35; kit.sign(stand, 'PØLSER', 0.2, 0, 0.93, 0.2, { bg: '#fff6df', ink: red }); kit.box(stand, red, 0.84, 0.22, 0.03, 0, 0.82, 0.18)
  const cook = kit.person(stand, -0.05, 0.16, 0.12, { coat: '#ffffff', hat: '#ffffff', size: 1 }), guests = [0, 1, 2].map((i) => kit.person(kiosk, -0.3 + i * 0.42, 0, 0.82 + 0.03 * i, { coat: ['#3b7ea1', '#e9b23b', '#8a5a9e'][i], hair: hairs[i], skin: skins[i], size: 1.05, turn: Math.PI }))
  const sausage = (p: T.Object3D) => { const g = kit.live(p); kit.tube(g, '#b5472f', [[-0.15, 0.02, 0], [0, -0.015, 0], [0.15, 0.02, 0]], 0.036); kit.box(g, '#f4e3b8', 0.2, 0.025, 0.1, 0, -0.045, 0); kit.tube(g, '#f2c21c', [[-0.12, 0.05, 0], [-0.06, 0.025, 0.015], [0, 0.03, -0.015], [0.06, 0.025, 0.015], [0.12, 0.05, 0]], 0.009); return g }
  const orders = [0, 1, 2].map(() => sausage(kiosk)), dog = kit.live(kiosk), tail = kit.live(dog, -0.2, 0.17, 0), loot = sausage(dog)
  kit.ball(dog, '#8a5230', 0.22, 0, 0.13, 0, 0.075, 0.075); kit.ball(dog, '#8a5230', 0.075, 0.22, 0.22, 0); kit.ball(dog, '#a56a40', 0.06, 0.29, 0.2, 0, 0.035, 0.035); kit.ball(dog, '#241d2b', 0.016, 0.345, 0.21, 0); for (const s of [-1, 1]) { kit.ball(dog, '#5f3520', 0.03, 0.2, 0.2, s * 0.07, 0.06, 0.015); kit.ball(dog, '#241d2b', 0.011, 0.27, 0.25, s * 0.035); for (const x of [-0.14, 0.13]) kit.rod(dog, '#8a5230', [x, 0, s * 0.045], [x, 0.1, s * 0.045], 0.022) } kit.rod(tail, '#8a5230', [0, 0, 0], [-0.12, 0.1, 0], 0.014); loot.rotation.y = Math.PI / 2
  loot.position.set(0.33, 0.19, 0); loot.scale.setScalar(0.9)
  const spot = new T.Vector3(0.98, 0, 0.85)
  let smell = 0
  secret('syver', kiosk, {
    seconds: 8.5,
    cues: [
      [0.2, () => sound.tune('76 79', { bpm: 400, voice: 'glass' })], ...[0.8, 1.7, 2.6].flatMap((s, i): [number, () => void][] => [[s, () => { sound.hiss({ from: 2600, to: 3800, dur: 0.35, vol: 0.1 }); sound.glide(420, 900, { dur: 0.35, vol: 0.06 }) }], [s + 0.7, () => sound.note(i < 2 ? 67 + i * 4 : 60, { voice: 'wood', vol: 0.2 })]]),
      [3.35, () => { sound.glide(500, 330, { dur: 0.12, type: 'sawtooth', vol: 0.07 }); sound.glide(560, 350, { dur: 0.12, type: 'sawtooth', vol: 0.07, delay: 0.18 }) }], ...Array.from({ length: 12 }, (_, i): [number, () => void] => [3.7 + i * 0.26, () => sound.note([60, 64, 67, 64][i % 4], { voice: 'wood', dur: 0.08, vol: 0.12 })]),
    ],
    play(t) {
      cook.armR.rotation.x = -2.2 * Math.max(...[0.8, 1.7, 2.6].map((s) => hold(t, s - 0.2, s, s + 0.15, s + 0.5)))
      orders.forEach((o, i) => { const s = 0.8 + i * 0.9, k = part(t, s, s + 0.7), stolen = i === 2 && t > 3.25, x = guests[i].g.position.x; o.visible = t > s && !stolen && t < 8; o.position.set(lerp(-0.05, i === 2 ? spot.x : x, k), lerp(0.45, 0.42, k) + 0.75 * hop(k, 0, 1), lerp(0.4, 0.72, k)); o.rotation.z = k < 1 ? k * TAU * 2 : 0; if (k === 1) o.scale.setScalar(Math.max(0.01, 1 - part(t, 5, 7.8))); else o.scale.setScalar(1.2) })
      guests.forEach((p, i) => { const s = 0.8 + i * 0.9, up = hold(t, s + 0.2, s + 0.5, i === 2 ? 3.4 : 7.6, i === 2 ? 3.8 : 8.1); p.armL.rotation.x = p.armR.rotation.x = -1.7 * up; p.g.position.y = 0.14 * hop(t, s + 0.65, s + 1); p.head.rotation.y = i === 2 ? 0.7 * Math.sin(t * 5) * hold(t, 3.6, 3.9, 7, 7.6) : 0 })
      // The last one never lands. Twice round the kiosk with it.
      const leap = hop(t, 2.95, 3.5), run = ramp(t, 3.6, 7), a = run * TAU * 2, r = lerp(0, 1, Math.min(1, run * 8, (1 - run) * 8))
      loot.visible = t > 3.25 && t < 7.8; loot.scale.setScalar(0.9 * (1 - 0.95 * ramp(t, 7, 7.8)))
      const rx = Math.cos(a - 0.6) * 1.15, rz = 0.35 + Math.sin(a - 0.6) * -0.95
      dog.position.set(lerp(spot.x, rx, r), 0.42 * leap + (run > 0 && run < 1 ? 0.06 * Math.abs(Math.sin(t * 17)) : 0), lerp(spot.z, rz, r)); dog.rotation.set(0, run > 0 && run < 1 ? a - 0.6 + Math.PI / 2 : Math.PI * 0.75, 0.5 * leap); tail.rotation.x = 0.7 * Math.sin(t * 22)
    },
    idle(t, dt) { tail.rotation.x = 0.6 * Math.sin(t * 12); dog.position.y = 0.05 * Math.max(0, Math.sin(t * 5)) * (Math.sin(t * 0.7) > 0.5 ? 1 : 0); if ((smell += dt) > 0.6) { smell = 0; sparks.burst(kiosk.localToWorld(new T.Vector3(0.3, 0.95, 0)), { n: 1, colors: ['#ffffff'], up: 0.5, speed: 0.06, gravity: -0.2, life: 1.4, size: 0.06 }) } },
    focus: 0.2, look: [0.1, 0.5, 0.4], photo: 3.2,
  })
}

import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, pace, steer } from '@/engine/stagecraft'
import { rowboat } from '@/locations/norway/more-romsdal/parts'
import { ground } from './ground'
import { castle, puff } from './models'
import { bedOf, blocks, floor, folk, from, makeRoom, nameOn, quiet, trail } from './stage'

// The moat is the last O. `along` a corner is how far round it is, from under the bridge, and how far across.
const INNER = 1.035, OUTER = 1.27, R = (INNER + OUTER) / 2, BRIDGE = 1.06
/** Pea soup with cream stirred into it, as far round as `front`. */
function broth(at: (a: number, r: number) => T.Vector3) {
  const N = 160, pos: number[] = [], along: number[] = [], ix: number[] = [], u = { front: { value: 0 }, clock: { value: 0 } }
  for (let i = 0; i <= N; i++) for (const k of [0, 1]) { const q = at(BRIDGE - (i / N) * TAU, k ? OUTER : INNER); pos.push(q.x, q.y, q.z); along.push(i / N, k); if (i < N && k) { const n = i * 2; ix.push(n, n + 2, n + 1, n + 1, n + 2, n + 3) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => +(i % 3 === 1)), 3)).setAttribute('along', new T.Float32BufferAttribute(along, 2)).setIndex(ix)
  const m = new T.MeshStandardMaterial({ color: '#cfc931', roughness: 0.4, side: T.DoubleSide })
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 along;varying vec2 vAlong;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlong=along;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vAlong;uniform float front;uniform float clock;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);').replace('#include <color_fragment>', `#include <color_fragment>
      float w=vAlong.x*44.,v=vAlong.y,lead=front-vAlong.x+.005*sin(v*11.+clock*9.)-.012*abs(v-.5);if(lead<0.)discard;
      float a=sin(w+2.6*sin(v*5.+w*.5-clock*.9)+clock*1.5),b=sin(w*2.-v*9.+clock*1.1+2.*sin(w*.7));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.9,.5),.6*smoothstep(.45,.95,a*.75+b*.3));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.42,.04),.45*smoothstep(.4,.95,-a*.7+b*.35)+.4*smoothstep(.36,.5,abs(v-.5)));
      diffuseColor.rgb=mix(vec3(.97,.96,.74),diffuseColor.rgb,front>.999?1.:smoothstep(.0,.03,lead));`)
  }
  const mesh = new T.Mesh(g, m); mesh.userData.keep = mesh.userData.ghost = true; mesh.receiveShadow = true; mesh.frustumCulled = false
  return { mesh, u }
}

export default defineFinale({
  text: 'Every Swede can quote Cajsa Warg, who was born in Örebro in 1703 and wrote the cookbook of her century: “You take what you have.” She never wrote it. What her book does say is “you take, if you can get it”, and that is not quite as helpful.',
  source: 'https://sv.wikipedia.org/wiki/Cajsa_Warg',

  // A hungry guest at the castle, and an empty basket. Cajsa Warg calls, and the county sends what it has: berries from the woods, carrots from the plain, fish up the river from Hjälmaren, buns from Nora and sausages from Kumla. There is no last letter, only one pea. She throws it into the moat, and a man in a boat stirs until the O is soup all the way round. Then everybody comes to eat, and nobody has a bowl. You take what you have.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), s = land.spot('orebro')
    const CALL = 1.3, GO = 1.9, EACH = 0.95, TRIP = 1.65, FILL = 0.85, FULL = GO + 4 * EACH + TRIP + FILL, TIP = FULL + 0.65, PEA = TIP + 1.05, PLOP = PEA + 0.85, ROW = PLOP + 0.3, ROUND = ROW + 2.5, SCOOP = ROUND + 1.45, SIP = SCOOP + 0.7, HAT = SIP + 1.35, WAVE = HAT + 0.75, END = 19.6
    quiet(stage, -6, 3.5, 0.5, 4.1); for (const d of stage.doors) if (d.path.endsWith('/orebro')) away(root, d.group)
    // The castle as big as the letters. The small one that leads to the town steps aside.
    { const g = kit.live(root, s.x, s.y, s.z), up = 0.07; kit.disk(g, '#8d8474', OUTER + 0.04, 0.018, 0, 0, 0, OUTER + 0.03, 56); kit.disk(g, kit.water('#3f7f9c', '#9fd2dc'), OUTER, 0.022, 0, 0, 0, OUTER, 56); kit.disk(g, '#8d8474', INNER + 0.005, up - 0.01, 0, 0, 0, INNER - 0.035, 48); kit.disk(g, '#7cc04e', 0.99, up, 0, 0, 0, 0.97, 48)
      castle(kit, g, 1.14).position.set(0, up - 0.01, -0.33); kit.box(g, '#d8c9a4', 0.17, 0.012, 0.56, 0, up - 0.008, 0.5); kit.box(g, '#d8c9a4', 0.98, 0.012, 0.15, 0.5, up - 0.009, 0.62)
      const b = kit.group(g, 1.1, up - 0.03, 0.62); b.rotation.z = -0.06; kit.box(b, '#a89f90', 0.44, 0.045, 0.19); for (const k of [-1, 1]) { kit.box(b, '#c9c0ae', 0.44, 0.022, 0.02, 0, 0.105, k * 0.088); for (let i = 0; i < 5; i++) kit.box(b, '#c9c0ae', 0.022, 0.07, 0.02, -0.2 + i * 0.1, 0.04, k * 0.088) }
      for (const [x, z] of [[0.74, -0.58], [-0.84, -0.32]]) { kit.disk(g, '#6b5444', 0.018, 0.14, x, up, z, 0.014, 6); kit.ball(g, '#b4d65a', 0.1, x, up + 0.2, z, 0.12) } }

    // ---------- the last O is there already: the river runs around the castle ----------
    const SX = 1.42, name = nameOn(stage, { at: [s.x - R - 0.5 - 2.085 * SX, s.z + 0.02], wide: 4.17 * SX, deep: (2 * R - 0.24) / SX, word: 'ÖREBR' }), LEFT = name.put(-name.wide / 2, 0).x, WIDE = name.put(name.wide / 2, 0).x - LEFT
    const G = s.y + 0.07, on = (a: number, r: number, y = 0) => V(s.x + Math.sin(a) * r, s.y + y, s.z + Math.cos(a) * r), LEVEL = 0.034
    const soup = broth((a, r) => on(a, r, LEVEL)); root.add(soup.mesh)
    /** Where something floats, and whether the soup has come that far. */
    const afloat = (i: number, seed: number) => ({ u: (i + dice(i, seed)) / (seed === 1 ? 70 : 34), r: lerp(INNER + 0.04, OUTER - 0.04, dice(i, seed + 1)) })
    const green = new T.MeshStandardMaterial({ color: '#7fb02a', roughness: 0.6 }), peas = crowd(root, new T.SphereGeometry(1, 9, 7), 70, green), bubbles = crowd(root, new T.SphereGeometry(1, 12, 6, 0, TAU, 0, Math.PI / 2), 34, new T.MeshStandardMaterial({ color: '#e9e27a', roughness: 0.2 })), steam = Array.from({ length: 16 }, () => puff(kit, root, 0.46, 0.55))

    // ---------- what there is, and the way it comes ----------
    const fish = (g: T.Object3D) => { kit.ball(g, '#5f9cc6', 0.12, 0, 0.042, 0, 0.042, 0.05); kit.ball(g, '#eef6fa', 0.108, 0, 0.034, 0.014, 0.036, 0.05); kit.ball(g, '#1d2430', 0.011, 0.085, 0.066, 0.03); for (const k of [-1, 1]) kit.box(g, '#5f9cc6', 0.06, 0.012, 0.028, -0.13, 0.036, k * 0.022).rotation.y = k * 0.6 }
    const river = land.way('svartan').pts.map((p): [number, number] => [p.x, p.z]).reverse(), upTo = river.findIndex(([x]) => x < -1.4), cut = river.slice(0, upTo).filter((_, i) => i % 6 === 0)
    const BERRY = 0, CARROT = 1, FISH = 2, BUN = 3
    const FOOD: { gap: number; size: number; road: [number, number][]; make(g: T.Object3D): void }[] = [
      { gap: 0.15, size: 1, road: [[-5.0, -6.2], [-5.1, -4], [-4.75, -2.2], [-4.75, -0.3]], make: (g) => { for (const [x, z, y] of [[-0.05, 0.03, 0], [0.05, 0.035, 0], [0, -0.05, 0], [0, 0.01, 0.07]]) kit.ball(g, y ? '#f0453a' : '#d3202a', 0.058, x, 0.05 + y, z); kit.ball(g, '#4f9a3c', 0.04, 0.03, 0.15, 0, 0.01, 0.022) } },
      { gap: 0.2, size: 1.2, road: [[-2.6, 8.3], [-3.0, 6.8], [-3.6, 4.4]], make: (g) => { const c = kit.cone(g, '#ff8420', 0.07, 0.24, 0, 0.062, 0, 10); c.rotation.z = -Math.PI / 2; c.position.x = -0.1; for (const k of [-1, 0, 1]) kit.ball(g, '#6fc04a', 0.05, -0.13, 0.075, k * 0.03, 0.022, 0.018).rotation.y = k * 0.6 } },
      { gap: 0.215, size: 1.25, road: [[9, 3.7], [7, 3.5], ...cut], make: (g) => { const f = kit.group(g); f.scale.set(1, 1.1, 1.5); fish(f) } },
      { gap: 0.165, size: 1.12, road: [[0.2, -3.9], [-1.9, -3.7], [-2.1, -1.8], [-1.6, 0]], make: (g) => { kit.ball(g, '#e09a3e', 0.1, 0, 0.058, 0, 0.066); kit.ball(g, '#b5681f', 0.052, 0, 0.104, 0, 0.022); for (const [x, z] of [[0.02, 0.01], [-0.02, 0.015], [0, -0.02]]) kit.ball(g, '#fff4dc', 0.014, x, 0.124, z) } },
      { gap: 0.19, size: 1.12, road: [[1.2, 7.1], [0.5, 6.3], [-0.1, 4.4]], make: (g) => { kit.ball(g, '#c4452c', 0.11, 0, 0.07, 0, 0.066, 0.07); kit.ball(g, '#ee8a6a', 0.066, 0, 0.112, 0.012, 0.028, 0.024); for (const k of [-1, 1]) kit.ball(g, '#7f2a1e', 0.02, k * 0.11, 0.066, 0) } },
    ]
    const TOP = name.put(0, 0.6).z, beds = FOOD.map(({ gap, size, road, make }, l) => {
      const at = name.row(gap, name.strokes.filter((q) => q.letter === l)), mid = at.reduce((m, d) => m.add(d.p), V()).divideScalar(at.length), last = road[road.length - 1], way = trail(...road, [lerp(last[0], mid.x, 0.5), lerp(last[1], mid.z, 0.5)]), c = crowd(root, mould((g) => make(g)), at.length), go = GO + l * EACH; c.mesh.castShadow = true
      return { c, way, size, l, at: at.map((d, i) => ({ ...d, go: go + (i / at.length) * FILL, side: 0.2 * (dice(i, l) - 0.5), from: (d.p.x - LEFT) / WIDE })) }
    })
    const all = beds.flatMap((b) => b.way.points), room = makeRoom(stage, 'kitchen', { bed: bedOf(name.near, 0.13, 0.27), soil: '#477a38', gone: (x, z) => (blocks(name.near, x, z, 0.36) ? GO + 0.3 + (EACH * 5 * (x - LEFT)) / WIDE : Math.hypot(x - s.x, z - s.z) < 1.66 ? 0.05 : all.some(([a, b]) => Math.hypot(a - x, b - z) < 0.13) ? 0.4 : -1) })

    // ---------- the cook, the guest and the pea ----------
    const cook = folk(kit, root, '#7a3f5a', { skirt: '#5a2f46', hair: '#8a6a4a' }, 0.78); kit.box(cook, '#fbf6ea', 0.13, 0.17, 0.02, 0, 0.12, 0.108); kit.ball(cook, '#fbf6ea', 0.1, 0, 0.485, -0.03, 0.075); kit.ring(cook, '#fbf6ea', 0.093, 0.02, 0, 0.465, -0.018).rotation.x = Math.PI / 2 - 0.25
    const guest = folk(kit, root, '#3f5fa0', { trousers: '#f0ead8', hair: '#f4f2ec' }, 0.78); for (const k of [-1, 1]) for (const y of [0.4, 0.44]) kit.ball(guest, '#f4f2ec', 0.032, k * 0.093, y, 0); kit.box(guest, '#ffffff', 0.09, 0.11, 0.02, 0, 0.26, 0.082).rotation.x = -0.3; const drip = kit.live(guest); for (const [x, y, z, h] of [[-0.062, 0.475, 0.07, 0.035], [0.012, 0.485, 0.08, 0.025], [0.085, 0.45, 0.03, 0.07], [-0.09, 0.43, 0.02, 0.09], [0, 0.51, 0.05, 0.03]]) kit.ball(drip, '#bdb52a', 0.024, x, y, z, h)
    const hat = kit.live(root); kit.disk(hat, '#26262e', 0.15, 0.014, 0, 0, 0, 0.15, 18); kit.lathe(hat, '#26262e', [[0.09, 0], [0.085, 0.1], [0, 0.105]], 0, 0, 0, 16); kit.disk(hat, '#e2b04a', 0.092, 0.018, 0, 0.012, 0, 0.091, 16); const fill = kit.live(hat); kit.disk(fill, '#cfc931', 0.083, 0.01, 0, -0.008, 0, 0.083, 16); hat.scale.setScalar(0.85)
    const basket = kit.live(root); kit.lathe(basket, '#b98a4c', [[0, 0], [0.1, 0], [0.135, 0.1], [0.125, 0.1], [0.09, 0.012], [0, 0.012]], 0, 0, 0, 16); const arch = kit.ring(basket, '#8f6432', 0.125, 0.01, 0, 0.1, 0); arch.scale.y = 1.1
    const pea = kit.live(root); kit.ball(pea, '#8fd13a', 0.058)
    const COOK = V(s.x - 0.3, G, s.z + 0.62), GUEST = V(s.x + 0.2, G, s.z + 0.8), DROP = on(0.93, R, LEVEL)

    // ---------- whoever has a boat is a spoon ----------
    const A0 = 0.7, A1 = BRIDGE + 0.34 - TAU, boat = kit.live(root); rowboat(kit, boat, '#c8402f', 0.34)
    const rower = folk(kit, boat, '#2f6f5a', { trousers: '#3a3f4c', hat: '#e9dcae' }, 0.52); rower.position.set(-0.02, 0.03, 0); rower.rotation.y = Math.PI / 2; for (const o of rower.arms) o.rotation.x = -1.1
    const pole = kit.live(boat, 0.05, 0.16, 0.035); kit.rod(pole, '#b98a4c', [0.06, 0.13, -0.01], [-0.13, -0.17, 0.055], 0.011); kit.ball(pole, '#b98a4c', 0.03, -0.13, -0.165, 0.055, 0.045, 0.012)

    // ---------- everybody else, with what they have ----------
    const WHAT: ((g: T.Object3D) => void)[] = [
      (g) => { kit.disk(g, '#8fa3b0', 0.05, 0.085, 0, 0, 0, 0.066, 12); kit.disk(g, '#3c464e', 0.058, 0.003, 0, 0.084, 0, 0.058, 12) }, // a bucket
      (g) => { kit.disk(g, '#2f7a4a', 0.038, 0.13, 0, 0, 0, 0.044, 10); kit.ball(g, '#2f7a4a', 0.04, 0, 0.018, 0.045, 0.026, 0.06); kit.disk(g, '#f0d04a', 0.046, 0.016, 0, 0.12, 0, 0.046, 10) }, // a wellington
      (g) => { kit.lathe(g, '#e8402c', [[0, 0.015], [0.07, 0.03], [0.135, 0.085], [0.13, 0.09], [0.06, 0.04], [0, 0.03]], 0, 0, 0, 8); kit.rod(g, '#4a3a30', [0, 0.02, 0], [0, 0.2, 0], 0.008) }, // an umbrella, the wrong way up
      (g) => { kit.disk(g, '#3f8fb0', 0.055, 0.09, 0, 0, 0, 0.05, 12); kit.rod(g, '#3f8fb0', [0.04, 0.03, 0], [0.13, 0.11, 0], 0.012); kit.disk(g, '#3f8fb0', 0.012, 0.02, 0.135, 0.1, 0, 0.026, 8); kit.ring(g, '#3f8fb0', 0.045, 0.008, -0.055, 0.055, 0) }, // a watering can
      (g) => { kit.lathe(g, '#aab2ba', [[0, 0], [0.05, 0.014], [0.072, 0.05], [0.075, 0.1], [0.066, 0.1], [0.06, 0.05], [0, 0.02]], 0, 0, 0, 12); kit.box(g, '#6b737c', 0.11, 0.022, 0.012, 0, 0.055, 0.07); kit.ball(g, '#d5303c', 0.03, 0, -0.01, -0.04, 0.02, 0.055) }, // the helmet of a knight
    ]
    const COATS: [string, Parameters<typeof folk>[3]][] = [['#d98f2e', { trousers: '#3a4660' }], ['#3f78b5', { skirt: '#2f4a70', hair: '#e2c06a' }], ['#b5443a', { trousers: '#4a4038', hair: '#3a2a22' }], ['#5f8f4a', { skirt: '#7a5a8a', hair: '#8a4a2a' }]]
    // On the grass inside from the gate of the castle, and outside from the houses around it. Nobody stands between the audience and the guest.
    const SPOTS: [a: number, outside: boolean][] = [[-1.02, false], [-1.36, false], [1.52, false], [-0.78, true], [1.42, true], [1.74, true], [2.06, true], [2.38, true], [2.7, true], [3.02, true], [3.34, true], [3.66, true], [3.98, true], [4.3, true]]
    const bodies = COATS.map(([coat, look], m) => crowd(root, mould((g) => { const d = folk(kit, g, coat, look, 0.62); d.arms.forEach((o, i) => o.rotation.set(-1.35, 0, i ? -0.25 : 0.25)) }), SPOTS.filter((_, i) => i % 4 === m).length)), things = WHAT.map((make, m) => crowd(root, mould((g) => make(g)), SPOTS.filter((_, i) => i % 5 === m).length)), full = crowd(root, new T.CylinderGeometry(0.056, 0.056, 0.006, 12), SPOTS.length, new T.MeshStandardMaterial({ color: '#cfc931', roughness: 0.4 }))
    for (const c of [...bodies, ...things]) c.mesh.castShadow = true
    const eaters = SPOTS.map(([a, outside], i) => { const r = outside ? OUTER + 0.13 : INNER - 0.11, to = on(a, r), from = outside ? on(a + 0.25 * (dice(i, 5) - 0.5), (a < 0 || a > 3.5 ? 1.66 : 2.15) + 0.2 * dice(i, 6)) : V(s.x, 0, s.z + 0.3), bend = outside ? from.clone().lerp(to, 0.5) : V(lerp(s.x, to.x, 0.45), 0, s.z + 0.66); return { i, outside, way: new T.QuadraticBezierCurve3(from.setY(0), bend.setY(0), to.setY(0)), face: outside ? a + Math.PI : a, go: ROUND - 1.5 + 0.7 * dice(i, 7), late: 0.3 * dice(i, 8) } })

    const p = V(), q = new T.Quaternion(), a = V(), w = V(), tip = new T.Quaternion(), turned = new T.Euler(), X = V(1, 0, 0), pose = new T.Matrix4(), ONE = V(1, 1, 1)
    /** How far round the boat is. It starts and stops gently. */
    const round = (t: number) => pace(t, ROW, ROUND, 0.16), filled = (t: number) => (t < PLOP ? 0 : t >= ROUND + 0.2 ? 1.01 : Math.max(0.028 * part(t, PLOP, PLOP + 0.3), (BRIDGE - lerp(A0, A1, round(t)) - 0.19) / TAU * ramp(t, ROW, ROW + 0.3)) + 0.11 * ramp(t, ROUND - 0.15, ROUND + 0.2))
    const TUNE = [62, 66, 69, 74, 73, 69, 66, 69, 67, 71, 74, 71, 69, 66, 64, 61], NOTE = [74, 50, 0, 62, 45], RISE = [50, 54, 57, 62, 66, 69, 74, 78, 81, 86, 90, 93]
    const tuck = (at: number, run: () => void): Cue => [at, run]
    return {
      seconds: END,
      cues: [
        ...[0.25, 0.55].map((c) => tuck(c, () => sound.glide(90, 62, { dur: 0.28, type: 'sawtooth', vol: 0.07 }))), [CALL, () => sound.tune('69:.5 74:1', { bpm: 200, voice: 'brass', vol: 0.09 })],
        ...beat(GO, EACH / 8, 54, (i) => { sound.note(TUNE[i % 16], { voice: 'glass', dur: 0.14, vol: 0.075 }); if (i % 4 === 0) sound.note([38, 45, 43, 45][(i / 4) % 4], { voice: 'organ', dur: 0.36, vol: 0.06 }) }), ...beds.flatMap((b) => b.at.filter((_, i) => i % 3 === 0).map((d) => tuck(d.go + TRIP, () => (NOTE[b.l] ? sound.note(NOTE[b.l], { voice: 'wood', dur: 0.05, vol: 0.09 }) : sound.hiss({ from: 900, to: 500, dur: 0.06, vol: 0.09 }))))),
        // The fish leave rings in the river.
        ...beds[FISH].at.filter((_, i) => i % 4 === 1).flatMap((d) => [0.3, 0.5].map((k) => tuck(d.go + k * TRIP, () => { beds[FISH].way.at(k / 0.75, p); sparks.burst(p, { n: 5, colors: ['#dff1f8', '#9fd0de'], up: 1, speed: 0.35, size: 0.03, life: 0.5 }) }))),
        chord(sound, FULL, [38, 50, 57, 62, 66], { dur: 0.7 }), ...[0, 0.16, 0.32].map((c) => tuck(TIP + 0.1 + c, () => sound.hiss({ from: 700, to: 500, dur: 0.1, vol: 0.1 }))), [TIP + 0.6, () => sound.note(88, { voice: 'glass', dur: 0.3, vol: 0.12 })],
        [PEA, () => sound.glide(420, 1100, { dur: 0.45, vol: 0.05 })], [PEA + 0.45, () => sound.glide(1100, 380, { dur: 0.38, vol: 0.05 })], [PLOP, () => { sound.glide(300, 900, { dur: 0.1, vol: 0.16 }); sparks.burst(DROP, { n: 18, colors: ['#bfe4ef', '#d6d04a'], up: 1.2, speed: 0.45, size: 0.045 }) }],
        ...beat(ROW, (ROUND - ROW) / 12, 12, (i) => { sound.note(RISE[i], { voice: 'glass', dur: 0.5, vol: 0.06 }); sound.hiss({ from: 500, to: 900, dur: 0.16, vol: 0.05 }); const n = on(lerp(A0, A1, round(ROW + ((i + 0.5) * (ROUND - ROW)) / 12)) + 0.15, R, 0.06); sparks.burst(n, { n: 4, colors: ['#f4f0b8', '#cfc931'], up: 0.8, speed: 0.3, size: 0.035, life: 0.5 }) }),
        [ROUND + 0.1, () => { for (const k of [38, 50, 57, 62, 66, 69]) sound.note(k, { voice: 'organ', dur: 1.3, vol: 0.05 }) }], ...beat(ROUND, 0.23, 26, (i) => sound.glide(160 + 90 * dice(i, 1), 330 + 120 * dice(i, 2), { dur: 0.07, vol: 0.03 })),
        [SCOOP, () => { sound.hiss({ from: 900, to: 400, dur: 0.3, vol: 0.12 }); sound.note(45, { voice: 'wood', dur: 0.1, vol: 0.12 }) }], ...beat(SIP, 0.17, 5, (i) => { sound.glide(240 + i * 40, 420 + i * 60, { dur: 0.12, type: 'triangle', vol: 0.07 }); sound.glide(170 + i * 25, 300 + i * 40, { dur: 0.1, type: 'triangle', vol: 0.05, delay: 0.06 }) }), [SIP + 0.95, () => sound.tune('74:.5 78:1', { bpm: 220, voice: 'glass', vol: 0.08 })],
        [HAT, () => { sound.hiss({ from: 700, to: 200, dur: 0.35, vol: 0.18 }); sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.2 }); sparks.burst(V(GUEST.x, G + 0.42, GUEST.z + 0.1), { n: 12, colors: ['#cfc931', '#7fb02a'], up: 0.9, speed: 0.4, size: 0.035, life: 0.6 }) }],
        ...beat(WAVE + 0.35, 0.11, 6, (i) => sound.note([62, 66, 69, 74, 78, 81][i], { voice: 'glass', dur: 0.4, vol: 0.09 })), chord(sound, WAVE + 1.0, [38, 50, 57, 62, 66, 74], { dur: 1.1 }),
      ],
      shots: [
        { at: 0, turn: from(-22), pitch: 21, near: 0.066, target: [s.x - 0.03, 0.56, s.z + 0.66] }, { at: CALL + 0.35, turn: from(-22), pitch: 22, near: 0.07, target: [s.x - 0.05, 0.56, s.z + 0.62] }, { at: GO + 1.4, turn: from(-10), pitch: 46, near: 0.28, target: [-1.9, 0.3, 1.7] },
        { at: GO + 3.4, turn: from(-6), pitch: 52, near: 0.29, target: [-1.2, 0.3, 2.3] }, { at: FULL - 0.3, turn: from(-6), pitch: 52, near: 0.28, target: [-1.2, 0.3, 2.3] }, { at: TIP + 0.1, turn: from(-16), pitch: 26, near: 0.074, target: [s.x - 0.04, 0.5, s.z + 0.72] }, { at: PEA + 0.15, turn: from(-16), pitch: 26, near: 0.08, target: [s.x + 0.06, 0.52, s.z + 0.72] }, { at: ROW, turn: from(-12), pitch: 32, near: 0.088, target: [s.x + 0.2, 0.4, s.z + 0.66] },
        { at: ROW + 0.5, turn: from(-12), pitch: 36, near: 0.11, target: [s.x, 0.35, s.z + 0.5] }, { at: ROUND - 0.5, turn: from(-6), pitch: 53, near: 0.28, target: [-1.2, 0.3, 2.35] }, { at: ROUND + 0.75, turn: from(-6), pitch: 53, near: 0.28, target: [-1.2, 0.3, 2.35] }, { at: SCOOP, turn: from(-16), pitch: 31, near: 0.095, target: [s.x, 0.45, s.z + 0.5] }, { at: SIP + 0.3, turn: from(-14), pitch: 26, near: 0.078, target: [s.x + 0.06, 0.52, s.z + 0.66] },
        { at: HAT + 0.55, turn: from(-12), pitch: 24, near: 0.066, target: [s.x + 0.1, 0.52, s.z + 0.7] }, { at: WAVE + 0.95, turn: from(-6), pitch: 52, near: 0.28, target: [-1.2, 0.3, 2.35] }, { at: END, turn: from(-6), pitch: 52, near: 0.27, target: [-1.2, 0.3, 2.35] },
      ],
      light: (t) => ({ night: 0, sky: ['#5f97cf', '#ffe6bd'], sun: '#ffdca6', much: 0.65 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        room.clock.value = t; room.front.value = t < GO ? -99 : LEFT + 0.9 + ((WIDE / 5) * (t - GO - TRIP + 0.25)) / EACH
        // Each travels in its own way: berries roll, carrots bounce on their tip, fish leap up the river, buns are wheels and sausages wriggle in a long string.
        for (const b of beds) {
          for (const d of b.at) {
            const k = part(t, d.go, d.go + TRIP), c = Math.min(1, k / 0.75), f = part(k, 0.75, 1), going = k > 0 && k < 1, far = c * b.way.long, calm = 1 - ramp(f, 0.3, 1); b.way.at(c, p); b.way.way(c, w)
            const side = d.side + (b.l > BUN ? 0.1 * Math.sin(far * 7 - t * 9) : 0); p.x += side * w.z; p.z -= side * w.x; p.lerp(d.p, f)
            const phase = d.go * 3 + k * (b.l === CARROT ? 8 : b.l === FISH ? 6 : 7), jump = going ? Math.abs(Math.sin(phase * Math.PI)) : 0, land = 0.3 * hop(f, 0, 1)
            const wave = hop(t, ROUND - 0.35 + 0.6 * d.from, ROUND + 0.05 + 0.6 * d.from) + hop(t, WAVE + 0.35 + 0.6 * d.from, WAVE + 0.8 + 0.6 * d.from)
            p.y = lerp(p.y, floor(p.x, p.z), 1 - f) + 0.01 + land + 0.22 * wave + (1 - f) * [0.07 * jump, 0.26 * jump, 0.42 * jump - 0.07, 0.05 + 0.05 * jump, 0.02][b.l]
            steer(q, a.set(lerp(w.x, Math.cos(d.turn), f), 0, lerp(w.z, -Math.sin(d.turn), f)).lengthSq() < 0.01 ? X : a)
            if (going) q.multiply(tip.setFromEuler(b.l === BERRY ? turned.set(0, 0, -(far + f * 0.6) * 9 * calm) : b.l === CARROT ? turned.set(0, 0, -1.35 * calm + 0.25 * calm * Math.cos(phase * TAU)) : b.l === FISH ? turned.set(0, 0, 0.95 * calm * Math.cos(phase * Math.PI) * Math.sign(Math.sin(phase * Math.PI))) : b.l === BUN ? turned.set((Math.PI / 2) * calm, far * 9 * calm, 0, 'XYZ') : turned.set(0, 0.5 * calm * Math.cos(far * 7 - t * 9), 0)))
            b.c.put(d.i, p, q, k > 0 ? b.size * (b.l === BERRY && d.p.z < TOP ? 1.45 : 1) * Math.min(1, k * 12) * (1 + 0.25 * boing(t, d.go + TRIP, 22, 9)) : 0)
          }
          b.c.send()
        }

        // One pea, one boat, and then it is soup.
        const level = filled(t), here = (u: number) => part(level, u, u + 0.02); soup.mesh.visible = level > 0; soup.u.front.value = level; soup.u.clock.value = t
        for (let i = 0; i < peas.n; i++) { const { u, r } = afloat(i, 1); peas.put(i, on(BRIDGE - u * TAU - 0.05 * Math.sin(t * 0.8 + i), r, LEVEL + 0.004 + 0.007 * Math.sin(t * 5 + i * 2)), q.identity(), 0.024 * (here(u) > 0 ? pop(here(u)) : 0)) } peas.send()
        for (let i = 0; i < bubbles.n; i++) { const n = t * (0.9 + 0.5 * dice(i, 4)) + dice(i, 9), k = n % 1, { u, r } = afloat(i, 11), e = (u + dice(Math.floor(n), i) * 0.06) % 1; bubbles.put(i, on(BRIDGE - e * TAU, r, LEVEL - 0.002), q.identity(), here(e) * (0.018 + 0.022 * dice(i, 3)) * (k < 0.85 ? ramp(k, 0, 0.8) : 0)) } bubbles.send()
        steam.forEach((o, i) => { const k = (t * 0.45 + i * 0.37) % 1, u = (i + 0.5) / 16; o.position.copy(on(BRIDGE - u * TAU, R, 0.1 + 0.6 * k)); o.visible = level > u; o.scale.setScalar(Math.max(0.01, Math.min(1, k * 5) * (0.5 + 0.7 * k) * Math.min(1, 3 * (1 - k)))) })
        const rowing = hold(t, ROW - 0.1, ROW + 0.1, ROUND - 0.1, ROUND + 0.1), th = lerp(A0, A1, round(t)), turn = t * 11; boat.position.copy(on(th, R, LEVEL - 0.012 + 0.006 * Math.sin(t * 4) + 0.03 * boing(t, PLOP, 12, 3))); steer(boat.quaternion, a.set(-Math.cos(th), 0, Math.sin(th))); boat.rotateX(0.1 * Math.sin(turn) * rowing + 0.25 * boing(t, PLOP, 12, 3))
        pole.rotation.set(0.16 * Math.sin(turn) * rowing, 0, 0.3 * Math.cos(turn) * rowing); rower.rotation.set(0, Math.PI / 2, 0.08 * Math.sin(turn) * rowing); rower.arms.forEach((o, i) => o.rotation.set(-1.1 + 0.25 * Math.cos(turn + i) * rowing - 1.5 * hold(t, SIP + 0.8, SIP + 1, END, END + 1), 0, 0))

        for (const e of eaters) {
          const k = part(t, e.go, e.go + 1.15 + 0.25 * e.late), run = k > 0 && k < 1, dip = hold(t, SCOOP - 0.3 + e.late, SCOOP + e.late * 0.5, SCOOP + 0.2 + e.late * 0.5, SCOOP + 0.5 + e.late), drink = hold(t, SIP - 0.15 + e.late, SIP + 0.05 + e.late, SIP + 0.75 + e.late, SIP + 0.95 + e.late), joy = hold(t, WAVE + 0.3, WAVE + 0.5, END, END + 1)
          e.way.getPoint(k, p); e.way.getTangent(Math.min(0.99, k), w); p.y = (e.outside ? floor(p.x, p.z) : G) + (run ? 0.05 * Math.abs(Math.sin(t * 13 + e.i)) : 0) + 0.06 * joy * Math.abs(Math.sin(t * 8 + e.i * 0.8))
          const f = ramp(k, 0.8, 1), yaw = Math.atan2(lerp(w.x, 3 * Math.sin(e.face), f), lerp(w.z, 3 * Math.cos(e.face), f)), size = Math.min(1, k * 9); q.setFromEuler(turned.set(0.75 * dip - 0.25 * drink, yaw, run ? 0.1 * Math.sin(t * 13 + e.i) : 0, 'YXZ')); bodies[e.i % 4].put(e.i >> 2, p, q, size); pose.compose(p, q, ONE)
          // To the mouth, and at the end up in the air.
          a.set(0, 0.165 + 0.06 * drink + 0.06 * joy, 0.15 - 0.03 * drink).applyMatrix4(pose); tip.setFromEuler(turned.set(-0.75 * drink - 0.5 * dip, 0, 0)); q.multiply(tip); things[e.i % 5].put(Math.floor(e.i / 5), a, q, size); full.put(e.i, w.set(0, [0.088, 0.137, 0.062, 0.092, 0.085][e.i % 5], 0).applyQuaternion(q).add(a), q, t > SCOOP + e.late * 0.5 && t < SIP + 0.6 + e.late ? [1.02, 0.72, 1.3, 0.8, 1.05][e.i % 5] : 0)
        }
        for (const c of [...bodies, ...things, full]) c.send()

        const call = hold(t, CALL - 0.2, CALL, GO + 1.0, GO + 1.4), look = hold(t, TIP - 0.1, TIP + 0.1, PEA - 0.4, PEA - 0.25), swing = hold(t, PEA - 0.25, PEA - 0.05, PEA + 0.15, PEA + 0.5), glad = hold(t, SIP + 0.9, SIP + 1.1, END, END + 1), shake = hold(t, TIP, TIP + 0.1, TIP + 0.45, TIP + 0.55), oops = ramp(t, HAT + 0.1, HAT + 0.3), cheer = hold(t, ROUND, ROUND + 0.2, SCOOP - 0.6, SCOOP - 0.3)
        cook.position.copy(COOK); cook.position.y += 0.05 * Math.abs(Math.sin(t * 9)) * hold(t, CALL, CALL + 0.1, CALL + 0.7, CALL + 0.8) + 0.03 * Math.abs(Math.sin(t * 8)) * Math.max(glad, cheer); cook.rotation.set(0.25 * look, lerp(lerp(lerp(0.9, -0.3, ramp(t, CALL - 0.5, CALL - 0.2)), 0.75, ramp(t, PEA - 0.45, PEA - 0.1)), 0.95, ramp(t, SCOOP - 0.3, SCOOP)), 0)
        cook.arms[0].rotation.set(-0.3 - 2.3 * Math.max(call, cheer) - 0.6 * look, 0, -0.35 * Math.max(call, cheer)); cook.arms[1].rotation.set(-0.8 - 1.9 * Math.max(call, cheer) - 1.2 * swing + 1.9 * ramp(t, PEA - 0.03, PEA + 0.14) * swing - 1.4 * hold(t, HAT + 0.2, HAT + 0.4, END, END + 1), 0, 0.35 * Math.max(call, cheer))
        // Upside down, and still nothing falls out but this.
        basket.position.set(COOK.x - 0.2 + 0.06 * look, G + 0.27 * look, COOK.z + 0.12 + 0.05 * look); basket.rotation.set(2.5 * look, 0, 0.3 * Math.sin(t * 22) * shake)
        const fly = part(t, PEA, PLOP), hand = a.set(COOK.x + 0.12, G + 0.36, COOK.z + 0.12), out = part(t, TIP + 0.4, TIP + 0.6), up = ramp(t, TIP + 0.62, TIP + 0.85); pea.visible = out > 0 && t < PLOP; pea.position.lerpVectors(hand, DROP, fly); pea.position.y += 0.6 * hop(fly, 0, 1); if (t < PEA) pea.position.set(lerp(COOK.x - 0.14, hand.x, up), lerp(lerp(G + 0.2, G + 0.05, out * out), hand.y, up), lerp(COOK.z + 0.22, hand.z, up))
        // He has no bowl. But he is wearing one.
        const rub = hold(t, 0.1, 0.3, CALL - 0.1, CALL + 0.2), off = ramp(t, SCOOP - 0.55, SCOOP - 0.25), dip = hold(t, SCOOP - 0.25, SCOOP, SCOOP + 0.2, SCOOP + 0.5), drink = hold(t, SIP - 0.15, SIP + 0.1, SIP + 0.85, SIP + 1.02), back = ramp(t, HAT - 0.32, HAT)
        guest.position.copy(GUEST); guest.position.z += 0.1 * ramp(t, SCOOP - 0.9, SCOOP - 0.4); guest.rotation.set(0.95 * dip - 0.22 * drink, lerp(lerp(lerp(-0.9, 0.05, ramp(t, CALL + 0.2, CALL + 0.6)), 0.5, hold(t, PLOP - 0.2, PLOP, ROW + 0.3, ROW + 0.8)), -0.3, ramp(t, SIP - 0.3, SIP)), 0.05 * Math.sin(t * 14) * rub, 'YXZ'); guest.arms.forEach((o, i) => { const k = i ? 1 : -1; o.rotation.set(-0.9 * rub - 2.9 * hold(t, SCOOP - 0.7, SCOOP - 0.5, SCOOP - 0.4, SCOOP - 0.2) - 1.35 * hold(t, SCOOP - 0.4, SCOOP - 0.2, HAT - 0.4, HAT - 0.2) - 0.55 * drink - 2.9 * hold(t, HAT - 0.35, HAT - 0.1, HAT + 0.1, HAT + 0.35), 0, -k * 0.25 * hold(t, SCOOP - 0.7, SCOOP - 0.5, HAT, HAT + 0.3) + k * 0.8 * oops) })
        guest.updateMatrixWorld(true); const head = a.set(0, 0.5, -0.01).applyMatrix4(guest.matrix), held = w.set(0, 0.235 + 0.12 * drink, 0.23).applyMatrix4(guest.matrix), carried = off * (1 - back); hat.position.lerpVectors(head, held, carried); hat.position.y += 0.12 * (hop(off, 0, 1) + hop(back, 0, 1)); hat.rotation.set(guest.rotation.x * (1 - carried) + Math.PI * carried - 0.7 * drink, guest.rotation.y, 0, 'YXZ'); fill.visible = t > SCOOP && t < HAT - 0.1; drip.visible = t > HAT; drip.scale.set(1, 0.6 + 0.4 * ramp(t, HAT, HAT + 0.6), 1)
      },
    }
  },
})

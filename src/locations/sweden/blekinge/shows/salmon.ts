import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { defineFinale } from '@/engine/party'
import { river } from '@/engine/landscape'
import { beat, chord, crowd, follow, pace, steer } from '@/engine/stagecraft'
import { pine } from '../models'
import { man } from '../sights'
import { ground } from '../ground'
import { UP, V, floor, hush, nameOn, repaint } from '../stage'

export const title = 'Catch and release'

/** A salmon along +x, about 1 long, silver below and dark above, with a tail that does the work. */
function salmon(kit: Kit, p: T.Object3D, back = '#4b6a7a') {
  const g = kit.live(p), body = (c: string, r: number, y: number, z: number) => { const m = kit.lathe(g, c, [[0, 0], [0.05, 0.015], [0.1, 0.12], [0.135, 0.34], [0.14, 0.5], [0.105, 0.7], [0.055, 0.86], [0.04, 0.92], [0, 0.93]].map(([a, b]) => [a * r, b] as [number, number]), 0.46, y, 0, 16); m.rotation.z = Math.PI / 2; m.scale.set(1.15, 1, z); return m }
  body('#dfe6ea', 1, 0, 0.72); body(back, 0.86, 0.042, 0.72); body('#f3c9c0', 0.8, -0.04, 0.66)
  for (const s of [-1, 1]) { kit.ball(g, '#ffffff', 0.026, 0.355, 0.035, s * 0.062, 0.026, 0.014); kit.ball(g, '#15181c', 0.016, 0.362, 0.036, s * 0.072, 0.016, 0.01); for (let i = 0; i < 9; i++) kit.ball(g, '#2a3a44', 0.011, 0.22 - i * 0.055, 0.075 + 0.02 * Math.sin(i * 2), s * (0.085 - 0.004 * i), 0.011, 0.006); kit.rod(g, '#a9736c', [0.44, -0.022, s * 0.022], [0.35, -0.035, s * 0.066], 0.007) }
  kit.cut(g, back, [[-0.02, 0.12], [-0.16, 0.12], [-0.14, 0.24], [-0.06, 0.22]], 0.014); kit.cut(g, back, [[-0.27, 0.07], [-0.33, 0.06], [-0.34, 0.11]], 0.012)
  const fins = [-1, 1].map((s) => { const f = kit.live(g, 0.2, -0.06, s * 0.07); kit.ball(f, '#8fa3ae', 0.05, -0.03, -0.015, s * 0.085, 0.012, 0.1); return f }), tail = kit.live(g, -0.44, 0, 0); kit.cut(tail, back, [[0.04, 0.035], [-0.15, 0.17], [-0.1, 0], [-0.15, -0.17], [0.04, -0.035]], 0.018)
  return { g, fins, tail }
}

export default defineFinale({
  text: 'The salmon of Mörrum belonged to the crown. They are first mentioned in 1231, in a list of what the king of Denmark owned. Fishing for fun began in 1941. Now tens of thousands of anglers come every year from many countries, and some of them even catch something.',
  source: 'https://www.visitblekinge.se/en/morrums-kronolaxfiske',

  // An angler gets a bite in the real Mörrumsån, and so does the salmon. It leaves the river with him on his soles, and the river comes along: they hop right across the county and out through the next river to Karlskrona, and the flood behind them rises in all the letters at once. There the salmon poses with its catch, and puts it back.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(); hush(stage, true)
    // The bar of an E comes first, so that the last letter runs out where the next river is.
    const name = nameOn(stage, { at: [-0.05, -1.62], wide: 17.0, deep: 1.16, own: { E: [0.55, (p) => [p([0.13, 0.52], [0.48, 0.52]), p([0.55, 1], [0, 1], [0, 0], [0.55, 0])]] } }), K = name.size, M = 0.62
    const BITE = 1.9, YANK = 2.7, WRITE = 4.4, FLOOD = 6.7, DONE = 8.3, LAND = 9.4, SNAP = [10.3, 10.95], TOSS = 11.9, SPLASH = 12.6, END = 15

    // ---------- two salmon, one angler ----------
    const fish = salmon(kit, root), friend = salmon(kit, root, '#5c6f63'), BIG = 0.84, WADERS = '#5f7046', him = man(kit, root, '#c8452f', { trousers: WADERS, hat: '#b9a26a', hair: '#8a5a3a' }, M); kit.lathe(him.d, WADERS, [[0, 0], [0.112, 0], [0.108, 0.08], [0.09, 0.13], [0, 0.14]], 0, 0.12, 0, 12); for (const s of [-1, 1]) { kit.rod(him.d, WADERS, [s * 0.05, 0.24, 0.085], [s * 0.045, 0.355, 0.05], 0.011); kit.box(him.d, '#3f4a30', 0.075, 0.04, 0.13, s * 0.045, -0.005, 0.02) } kit.ball(him.d, '#e8792b', 0.02, 0.09, 0.55, 0.06)
    const rod = kit.live(root), joints: T.Object3D[] = []; { let o: T.Object3D = rod; for (let i = 0; i < 6; i++) { const j = kit.live(o, 0, i ? 0.24 : 0, 0); kit.rod(j, i ? '#2f3a30' : '#c9a36c', [0, i ? 0 : -0.12, 0], [0, 0.245, 0], 0.016 - i * 0.0022); if (!i) kit.disk(j, '#c9ccd0', 0.04, 0.03, 0, 0.05, 0.03).rotation.x = Math.PI / 2; joints.push(j); o = j } } const tip = new T.Object3D(); tip.position.y = 0.245; joints[5].add(tip)
    rod.scale.setScalar(M / 1.15); const cord = kit.live(root); kit.box(cord, kit.lit('#ff9a3c'), 0.01, 1, 0.01)
    // The rock where the picture is taken.
    const RX = 7.75, RZ = 5.75, TOP = 0.08, F = M / 1.15, rock = kit.group(root, RX, 0, RZ); for (const [x, z, a, h, b, c] of [[0, 0, 0.5, 0.1, 0.3, '#c2a59a'], [0.36, -0.12, 0.26, 0.12, 0.18, '#b39a92'], [-0.33, -0.07, 0.24, 0.08, 0.17, '#cdb3a6']] as const) kit.ball(rock, c, a, x, -0.02, z, h, b); pine(kit, rock, 0.45, -0.16, 0.09, 0.3, 1)
    const camera = kit.live(root); kit.box(camera, '#26262c', 0.17, 0.11, 0.08, 0, -0.055, 0); kit.disk(camera, '#55585f', 0.04, 0.06, 0, 0, 0.03).rotation.x = Math.PI / 2; kit.box(camera, '#c9ccd0', 0.07, 0.04, 0.05, 0, 0.055, 0); camera.scale.setScalar(F); const flash = kit.live(root); kit.halo(flash, '#ffffff', 1.8, 0, 0, 0, { strength: 1, always: true })

    // ---------- the way: down one river, along the feet of the letters, and out by the next. Between two letters a salmon jumps ----------
    const wet = (id: string, from: number, to: number) => land.way(id).pts.filter((_, i) => i % 5 === 0).filter((q) => q.z > from && q.z < to).map((q) => V(q.x, q.y + 0.03, q.z)), on = (x: number, z: number) => V(x, floor(x, z) + 0.03, z), curve = (l: T.Vector3[]) => new T.CatmullRomCurve3(l, false, 'centripetal'), first = name.strokes[0].at(0), last = name.strokes.at(-1)!.at(1), A = name.put(first.x, first.y), Z = name.put(last.x, last.y)
    const out1 = [on(-9.5, 0.42), on(-9.2, 0.72), on(-8.75, 0.66), on(A.x, A.z + 0.25), A], lead = curve([...wet('morrum', -3.0, 0.1), ...out1]), tail = curve([Z, on(Z.x + 0.4, Z.z + 0.08), on(9.35, 0.35), ...wet('lyckeby', 0.7, 2.35)]), L0 = lead.getLength(), ACROSS = A.distanceTo(Z), L1 = L0 + ACROSS, LONG = L1 + tail.getLength(), START = V(-9.72, floor(-9.72, -2.35), -2.35)
    const spans = Array.from({ length: 8 }, (_, i) => { const x = name.strokes.filter((s) => s.letter === i).flatMap((s) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((k) => name.put(s.at(k).x, 0).x)); return [L0 + Math.min(...x) - A.x, L0 + Math.max(...x) - A.x] }), leaps = spans.slice(1).map((s, i) => ({ from: spans[i][1] - 0.12, to: s[0] + 0.12 })), foot = first.y
    const spot = (d: number, out = V()) => { if (d < L0) return lead.getPointAt(Math.max(0, d / L0), out); if (d > L1) return tail.getPointAt(Math.min(1, (d - L1) / (LONG - L1)), out); const l = leaps.find((q) => d > q.from && d < q.to); return name.put(lerp(first.x, last.x, (d - L0) / ACROSS), foot + 0.03, l ? 0.24 * hop(d, l.from, l.to) : 0, out) }
    const far = (t: number) => (t < WRITE ? L0 * part(t, YANK - 0.15, WRITE) ** 1.5 : lerp(L0, LONG, pace(t, WRITE, DONE, 0.04))), when = (d: number) => { let lo = YANK, hi = DONE; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (far(m) < d) lo = m; else hi = m } return hi }
    // The clock of the map is a second ahead: whoever would hide the angler has gone before it starts.
    // Water on the real fields. What is in the way goes down in time; the roads and the railway stay where they are, as bridges.
    const ways = [lead, tail].map((c, i) => ({ pts: c.getSpacedPoints(60), d0: i ? L1 : 0, long: c.getLength() })), near = (x: number, z: number) => { for (const w of ways) { const i = w.pts.findIndex((q) => Math.hypot(q.x - x, q.z - z) < 0.3); if (i >= 0) return w.d0 + (i / 60) * w.long } }
    // `pen` is how far they have come along the feet, and `level` how high the flood stands, both in letters.
    const wet1 = 'float gone=max(min(pen-lu,(-.36-lv)*6.),(level-lv+.03*sin(lu*9.+level*14.))*1.6);'
    const wave = repaint(stage, 'salmon', { ink: name.map, pen: { value: -9 }, level: { value: -9 } }, {
      shape: `if(kind==0.){${name.glsl('ink')}${wet1}w.y-=.05*(1.-smoothstep(.06,.12,I.r))*step(0.,gone);}`,
      map: `if(kind==0.){${name.glsl('ink')}${wet1}float edge=.088*smoothstep(0.,.25,gone)+.012*(n-.5),in1=1.-smoothstep(edge-.006,edge+.006,I.r);if(gone>0.&&in1>0.){float run=nn(vec2(I.r*26.,I.g*5.-clock*7.)),f=smoothstep(.62,.8,run)*.4+smoothstep(edge-.018,edge,I.r+.02*(nn(w.xz*9.+clock)-.5))*.8+exp(-gone*2.2);vec3 wa=mix(vec3(.028,.212,.423),vec3(.06,.3,.5),nn(vec2(I.r*14.,I.g*3.-clock*3.)));c=mix(c,mix(wa,vec3(.86,.95,.97),clamp(f,0.,1.)),in1);glow+=wa*.12*in1;}else c=mix(c,vec3(.32,.2,.1),(1.-smoothstep(edge,edge+.03,I.r))*step(0.,gone)*.8);}`,
    }, (x, z, house) => { const b = name.blocks(x, z, house ? 0.52 : 0.4), d = near(x, z); const lu = (x + 0.05) / K, lv = -(z + 1.62) / (K * 1.16); return b ? (lv < -0.3 ? Math.min(FLOOD, when(L0 + (lu - first.x) * K)) : FLOOD + 0.9 * Math.max(0, lv + 0.4)) + 0.55 : d !== undefined ? when(d) + 0.6 : Math.abs(x - START.x - 0.1) < 0.75 && z > START.z - 0.45 && z < START.z + 1.6 ? 0 : -1 }, 0.4)
    const time = { value: 0 }, brooks = [curve(out1), curve([Z, on(Z.x + 0.4, Z.z + 0.08), on(9.35, 0.35), wet('lyckeby', 0.5, 2)[0]])].map((c) => river(root, c.getSpacedPoints(24).map((q) => q.setY(floor(q.x, q.z) + 0.035)), () => 0.2, ['#77bbd7', '#eef8fa'], time)), OUT = L0 - brooks[0].long
    const heap = new T.IcosahedronGeometry(1, 1), spray = crowd(root, heap, 70, new T.MeshStandardMaterial({ color: '#f4fbff', roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.15 }))
    const q = new T.Quaternion(), p = V(), a = V(), b = V(), v = V(), w = V(), HERE = V(RX - 0.1, TOP + 0.37, RZ + 0.05), upright = (turn: number) => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 1, 0), V(-Math.sin(turn), 0, -Math.cos(turn)), V(-Math.cos(turn), 0, Math.sin(turn)))), stand = upright(0.8), look2 = upright(-1.05)
    const end = spot(LONG), POOL = V(RX - 0.62, 0, RZ + 0.55), LAG = 0.95, mid: [number, number, number] = [0, 0.2, -0.7]
    /** Where he is on his soles. */
    const ski = (t: number, out = V()) => { const d = far(t) - LAG; if (d >= 0) { spot(d, out); out.y = Math.max(out.y - 0.02, floor(out.x, out.z)); return out } return out.lerpVectors(START, lead.getPointAt(0, b), ramp(t, YANK, YANK + 0.5) * Math.min(1, 1 + d / LAG)).setY(START.y + 0.2 * hop(t, YANK, YANK + 0.45)) }
    const TUNE = ['74:1 78:1 81:1 78:1', '76:1 79:1 83:1 79:1', '74:1 78:1 81:1 86:1', '85:1 81:1 79:1 76:1']
    return {
      seconds: END,
      cues: [
        [0.35, () => sound.hiss({ from: 700, to: 2400, dur: 0.5, vol: 0.07 })], [0.95, () => sound.note(88, { voice: 'glass', dur: 0.4, vol: 0.05 })], ...beat(1.05, 0.28, 3, (i) => sound.tune(['74:1', '76:1', '78:2'][i], { bpm: 220, voice: 'wood', vol: 0.08 })), [BITE, () => { sound.note(50, { voice: 'wood', dur: 0.2, vol: 0.25 }); sound.glide(300, 900, { dur: 0.35, vol: 0.06 }) }], ...beat(BITE + 0.1, 0.035, 20, () => sound.note(96, { voice: 'wood', dur: 0.02, vol: 0.06 })),
        [YANK, () => { sound.glide(280, 980, { dur: 0.45, vol: 0.1 }); sound.hiss({ from: 900, to: 300, dur: 0.6, vol: 0.2 }); sparks.burst([START.x, 0.25, START.z], { n: 22, colors: ['#ffffff', '#cfeef0'], up: 1, speed: 0.6, size: 0.035 }) }],
        ...beat(WRITE - 1.6, 0.4, 13, (i) => { sound.tune(TUNE[Math.floor(i / 2) % 4].split(' ').slice((i % 2) * 2, (i % 2) * 2 + 2).join(' '), { bpm: 300, voice: 'wood', vol: 0.1 }); sound.note([38, 45, 43, 45][i % 4], { voice: 'wood', dur: 0.14, vol: 0.14 }); if (i % 2) sound.hiss({ from: 1800, to: 900, dur: 0.12, vol: 0.05 }) }),
        ...leaps.flatMap((l) => [[when(l.from), () => sound.glide(420, 760, { dur: 0.2, vol: 0.045 })], [when(l.to), () => { sound.hiss({ from: 1600, to: 380, dur: 0.35, vol: 0.12 }); sparks.burst(spot(l.to), { n: 9, colors: ['#ffffff', '#cfeef0'], up: 1, speed: 0.6, size: 0.04 }) }]] as [number, () => void][]),
        [FLOOD - 0.2, () => { sound.hiss({ from: 260, to: 1900, dur: 1.3, vol: 0.3 }); sound.glide(70, 210, { dur: 1.1, vol: 0.1 }) }], chord(sound, FLOOD + 0.9, [50, 57, 62, 66, 69], { dur: 1.3 }),
        [DONE, () => sound.glide(300, 1100, { dur: 0.7, vol: 0.09 })], [LAND, () => { sound.note(38, { voice: 'wood', dur: 0.3, vol: 0.3 }); sound.tune('69:.5 74:.5 78:.5 81:1.5', { bpm: 230, voice: 'brass', vol: 0.08 }) }], ...SNAP.map((s): [number, () => void] => [s, () => { sound.note(100, { voice: 'wood', dur: 0.04, vol: 0.2 }); sound.hiss({ from: 6000, to: 2000, dur: 0.15, vol: 0.12 }) }]),
        [11.35, () => sound.glide(900, 1500, { dur: 0.12, vol: 0.1 })], [TOSS, () => sound.glide(900, 260, { dur: 0.75, vol: 0.09 })], [SPLASH, () => { sound.hiss({ from: 1400, to: 200, dur: 0.8, vol: 0.24 }); sparks.burst([POOL.x, 0.05, POOL.z], { n: 26, colors: ['#ffffff', '#cfeef0', '#a5dfe0'], up: 1.2, speed: 0.5, size: 0.028 }) }], [13.5, () => sound.tune('74:.5 78:.5 81:.5 78:.5 86:2', { bpm: 250, voice: 'wood', vol: 0.13 })], chord(sound, 13.9, [50, 57, 62, 66], { dur: 1.1, vol: 0.035 }),
      ],
      shots: [{ at: 0, turn: 16, pitch: 27, near: 0.062, target: [START.x + 0.02, 0.42, START.z + 0.1] }, { at: YANK - 0.1, turn: 18, pitch: 27, near: 0.064, target: [START.x + 0.05, 0.4, START.z + 0.2] }, ...follow((t) => ski(t).lerp(spot(far(t), w), 0.5), YANK + 0.3, 5.0, (t) => ({ turn: lerp(16, 4, part(t, YANK, 5)), pitch: lerp(30, 40, part(t, 3, 5)), near: lerp(0.12, 0.27, part(t, 3, 5)), off: [0.3, 0.1, 0] })), { at: 6.1, turn: 0, pitch: 47, near: 0.54, target: mid }, { at: DONE + 0.1, turn: 0, pitch: 47, near: 0.55, target: mid }, { at: LAND, turn: 6, pitch: 28, near: 0.17, target: [RX + 0.4, 0.4, RZ - 0.8] }, { at: LAND + 0.6, turn: 8, pitch: 20, near: 0.085, target: [RX, 0.42, RZ] }, { at: TOSS - 0.1, turn: 6, pitch: 20, near: 0.08, target: [RX, 0.4, RZ] }, { at: SPLASH + 0.5, turn: 5, pitch: 27, near: 0.1, target: [RX - 0.25, 0.25, RZ + 0.25] }, { at: 14.1, turn: 0, pitch: 45, near: 0.56, target: [0.4, 0.2, 0.3] }, { at: END, turn: 0, pitch: 45, near: 0.57, target: [0.4, 0.2, 0.3] }],
      light: (t) => ({ night: 0, sky: ['#6f9fd6', '#ffc9a8'], sun: '#ffc08a', much: 0.85 * hold(t, 0, 0.6, END - 0.6, END) * (1 - 0.55 * ramp(t, 4, 8)) }),
      play(t) {
        // ---------- the salmon ----------
        const d = far(t); wave.clock.value = t + 1; time.value = t; wave.pen.value = t < WRITE ? -9 : first.x + (d - L0) / K; wave.level.value = t < FLOOD ? -9 : -0.6 + 1.2 * part(t, FLOOD, FLOOD + 1) + 3 * part(t, FLOOD + 1, FLOOD + 2.4); brooks[0].run(t > YANK ? Math.max(0, d - OUT) : 0); brooks[1].run(Math.max(0, d - L1))
        const leap = part(t, DONE, LAND), held = t >= LAND, wag = Math.sin(t * 22)
        fish.g.visible = t > BITE - 0.2; fish.g.scale.setScalar(BIG)
        if (t < DONE) { spot(d, p); spot(Math.min(LONG, d + 0.12), a); spot(d - 0.12, b); if (d < 0.05) { a.set(-9.9, 0.1, -1.7); b.set(-9.95, 0.1, -2.1) } a.sub(b).normalize(); fish.g.position.copy(p); fish.g.position.y += t < YANK ? lerp(-0.35, 0.22, hop(t, BITE + 0.1, BITE + 0.65)) - 0.05 : 0.02; steer(fish.g.quaternion, a.lengthSq() ? a : v.set(1, 0, 0)); fish.g.rotateY(0.16 * wag); if (t < YANK) fish.g.rotateX(0.6 * hop(t, BITE + 0.1, BITE + 0.65)) }
        else { p.lerpVectors(end, HERE, leap).y += 1.7 * hop(leap, 0, 1); fish.g.position.copy(p); a.subVectors(HERE, end).setY(2.4 - 4.2 * leap).normalize(); steer(fish.g.quaternion, a); fish.g.quaternion.slerp(stand, ramp(leap, 0.55, 1)); if (held) { fish.g.position.y += 0.05 * boing(t, LAND, 16, 5) + 0.05 * hop(t, TOSS - 0.1, TOSS + 0.25); fish.g.rotateX(-0.45 * hold(t, 11.0, 11.25, 11.45, 11.7)) } }
        fish.tail.rotation.y = held ? 0.05 * Math.sin(t * 4) : 0.55 * Math.sin(t * 22 - 1); const throwing = hold(t, TOSS - 0.25, TOSS, TOSS + 0.1, TOSS + 0.5), bye = hold(t, SPLASH + 0.3, SPLASH + 0.5, END, END + 1); fish.fins.forEach((f, i) => f.rotation.set((i ? -1 : 1) * (held ? 0.2 + 0.5 * (i ? 0 : 1) * hold(t, LAND, LAND + 0.2, TOSS, TOSS + 0.3) + (i ? 0.6 + 0.5 * Math.sin(t * 11) : 0) * bye + (i ? 0 : 1.1) * throwing : 0.3), 0, 0))
        // Its friend has brought a camera.
        const come = ramp(t, LAND - 0.7, LAND - 0.1); friend.g.visible = come > 0; friend.g.scale.setScalar(0.74); friend.g.position.set(RX + 0.62, lerp(-0.45, 0.32, come), RZ + 0.26); friend.g.quaternion.copy(look2); friend.tail.rotation.y = 0.08 * Math.sin(t * 5); camera.visible = come > 0; camera.position.set(-0.15, 0.155, 0.085).add(friend.g.position); camera.rotation.y = -1.05; friend.fins.forEach((f, i) => f.rotation.set((i ? -1 : 1) * 0.5, 0.6, 0))
        const fl = Math.max(...SNAP.map((s) => (t > s ? Math.exp((s - t) * 9) : 0))); flash.visible = fl > 0.02; flash.position.copy(camera.position).add(v.set(-0.06, 0.06, 0.05)); flash.scale.setScalar(Math.max(0.01, fl))

        // ---------- the angler ----------
        him.d.visible = true; him.d.scale.setScalar(M); let armX = -1.2, armZ = 0; const hands = V()
        if (t < DONE + 0.12) {
          ski(t, him.d.position); const going = ramp(t, YANK, YANK + 0.3); a.copy(fish.g.position).sub(him.d.position).setY(0); const turn = t < BITE ? -0.6 : Math.atan2(a.x, a.z); him.d.position.y += 0.012 * Math.abs(Math.sin(t * 17)) * going; him.d.rotation.set(lerp(-0.06 - 0.16 * hold(t, BITE, BITE + 0.2, YANK, YANK + 0.1), -0.5, going), turn, 0.07 * Math.sin(t * 9) * going, 'YXZ'); armX = lerp(-1.1 - 0.9 * hop(t, 0.2, 0.75), -1.45, going)
        } else if (t < LAND) { const k = part(t, DONE + 0.12, LAND); a.copy(end).lerp(HERE, k).add(v.set(0.24 * k, 2.0 * hop(k, 0, 1) - 0.24 * k, -0.5 * (1 - k) + 0.06 * k)); him.d.position.copy(a); him.d.rotation.set(-0.5 - 5.78 * k, lerp(0, 0.1, k), 0, 'YXZ'); armX = -2.6 }
        else if (t < TOSS) { him.d.position.set(HERE.x + 0.2, HERE.y - 0.19 + 0.03 * boing(t, LAND, 14, 4) + 0.03 * hop(t, TOSS - 0.3, TOSS), HERE.z + 0.1); him.d.rotation.set(0, 0.1 + 0.12 * Math.sin(t * 2.2), 0.1 * boing(t, LAND, 9, 2) - 0.1 * hold(t, 11.0, 11.25, 11.45, 11.7), 'YXZ'); armX = 0.1; armZ = 0.35 }
        else { const k = part(t, TOSS, SPLASH), up = ramp(t, SPLASH + 0.35, SPLASH + 0.75); if (k < 1) { a.set(HERE.x + 0.2, HERE.y - 0.19, HERE.z + 0.1).lerp(POOL, k).y += 0.5 * hop(k, 0, 1); him.d.position.copy(a); him.d.rotation.set(4.2 * k, 0.4, 0, 'YXZ'); armX = -2.6; armZ = 0.6 } else { him.d.position.set(POOL.x, lerp(-0.36, -0.16, up) + 0.01 * Math.sin(t * 3), POOL.z); him.d.rotation.set(-0.1, 0.25, 0.06 * Math.sin(t * 2.6), 'YXZ'); armX = -0.2; armZ = 1.2 } }
        const kick = t > LAND && t < TOSS ? Math.sin(t * 9) * 0.15 : 0; him.arms.forEach((r, i) => r.rotation.set(armX + kick * (i ? 1 : -1), 0, (i ? 1 : -1) * armZ))
        // The rod bends as far as it can, and is let go of when he flies.
        him.d.updateMatrix(); hands.set(0, 0.29, 0.19).applyMatrix4(him.d.matrix); const bend = 0.02 + 0.2 * Math.max(hold(t, BITE, BITE + 0.15, DONE, DONE + 0.2)) + 0.03 * Math.sin(t * 13) * part(t, BITE, BITE + 0.3), free = part(t, DONE + 0.1, LAND); rod.visible = t < LAND + 0.1 || t > SPLASH
        rod.position.copy(hands); const cast = -0.9 * hop(t, 0.15, 0.6); rod.rotation.set(0.55 + cast - 0.25 * hold(t, BITE, BITE + 0.2, YANK, YANK + 0.2) + free * 8, him.d.rotation.y, 0, 'YXZ'); joints.forEach((j, i) => { if (i) j.rotation.x = bend * (0.6 + i * 0.16) }); if (free > 0) rod.position.lerpVectors(end, v.set(RX - 0.75, 0.03, RZ - 0.35), free).y += 1.4 * hop(free, 0, 1); if (t > LAND) { rod.position.set(RX - 0.75, 0.03, RZ - 0.35); rod.rotation.set(Math.PI / 2, 1.9, 0, 'YXZ'); rod.visible = true; joints.forEach((j) => (j.rotation.x = 0)) }
        rod.updateMatrixWorld(true); tip.getWorldPosition(a); if (fish.g.visible) { b.set(0.44, 0, 0).applyMatrix4((fish.g.updateMatrix(), fish.g.matrix)); if (t < YANK) b.y = Math.max(0.14, b.y) } if (t < BITE) b.set(lerp(START.x, -9.84, ramp(t, 0.5, 0.95)), 0.14 + 0.6 * hop(t, 0.5, 0.95), lerp(START.z, -1.95, ramp(t, 0.5, 0.95))); cord.visible = t < DONE + 0.25; cord.position.copy(a); v.subVectors(b, a); cord.scale.set(1, Math.max(0.01, v.length()), 1); cord.quaternion.setFromUnitVectors(UP, v.normalize())

        // ---------- and what they leave behind ----------
        q.identity()
        const quick = t > YANK && t < DONE; for (let i = 0; i < 70; i++) { if (i < 50) { const age = (t * 3 + i / 50) % 1, foot = i % 2, t0 = t - age * 0.32; if (foot) spot(far(t0), p); else ski(t0, p); const flat = p.y < floor(p.x, p.z) + 0.12, sd = i % 4 < 2 ? 1 : -1; p.x += sd * age * 0.25 * (0.4 + dice(i, 1)); p.z += age * 0.35 * (dice(i, 2) - 0.3); p.y = floor(p.x, p.z) + 0.02 + 0.32 * age * (1 - age) * (1 + dice(i, 3)); spray.put(i, p, q, quick && flat ? 0.05 * (1 - age) * (0.6 + 0.8 * dice(i, 4)) : 0) } else { const ang = ((i - 50) / 20) * 6.283, k = part(t, SPLASH, SPLASH + 1.4); spray.put(i, p.set(POOL.x + Math.cos(ang) * (0.1 + 0.34 * k), 0.012, POOL.z + Math.sin(ang) * (0.08 + 0.25 * k)), q, k > 0 && k < 1 ? 0.03 * (1 - k) + 0.004 : 0) } } spray.send()
      },
    }
  },
})

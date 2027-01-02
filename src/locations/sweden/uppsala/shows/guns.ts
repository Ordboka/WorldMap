import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { ink } from '@/engine/landscape'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, onLand, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { NAME, UP, along, county, people, quiet, reachOf, stray, town } from '../stage'

export const title = 'One bang for every doctor'
const MID: [number, number] = [-1.7, 1.2], WIDE = 14, LEAF = '#4f8f3a', DARK = '#2f6a34', GOLD = '#e2b04a'

/** A laurel wreath, lying flat: two rows of leaves all the way round. */
function laurel(kit: Parameters<typeof doll>[0], g: T.Object3D, r: number) { for (let i = 0; i < 14; i++) for (const s of [-1, 1]) { const a = (i / 14) * TAU, l = kit.ball(g, i % 2 ? LEAF : DARK, r * 0.3, Math.cos(a) * r * (1 + 0.14 * s), 0.01 * s, Math.sin(a) * r * (1 + 0.14 * s), r * 0.07, r * 0.13); l.rotation.y = -a + Math.PI / 2 + 0.5 * s } for (const a of [0.9, 3.1, 5.2]) kit.ball(g, GOLD, r * 0.1, Math.cos(a) * r, r * 0.1, Math.sin(a) * r) }

export default defineFinale({
  text: 'New doctors in Uppsala get a laurel wreath or a hat, and cannons are fired for them. It has been done since the early 1800s at least. The university asks everybody to spread the word beforehand, because so many people ring the police to ask what is going on.',
  source: 'https://www.uu.se/medarbetare/nyheter/2023/2023-05-15-promotion-och-kanonsalut-fredagen-den-26-maj-2023',

  // Three new doctors wait in front of the cathedral. Below the castle a gun goes off, the ring of smoke turns green on its way, and lands on a head: a doctor. Then the gunners get ideas, and load the whole laurel tree. It rains laurel all over the county, and that is the name. The police would like a word. There is one small shot left.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), SHOTS = [1.5, 2.5, 3.5], FLY = 0.8, LOAD = 4.5, FUSE = 5.7, BOOM = 6.7, HANG = 8.6, DOWN = 9.9, POLICE = 11.3, STOP = 13.1, OUT = 13.5, PUFF = 15, CROWN = 15.9, END = 19.6
    const sheet = onLand(stage, NAME, (x, z) => land.floor(x, z) + 0.05, { at: MID, wide: WIDE }), line = pen(sheet.strokes, 0.02), near = reachOf(sheet.strokes, sheet.put, 0.7), page = ink(sheet.strokes, line.starts, sheet.wide, 1), S = sheet.size, city = town(stage)
    quiet(stage, (x, z) => (Math.abs(x - MID[0]) < WIDE / 2 + 0.6 && Math.abs(z - MID[1]) < 1.9) || Math.hypot(x - city.at(0, 0, 0).x - 0.3, z - city.at(0, 0, 0).z - 0.4) < 2.2)
    const shake = { value: -9 }, bare = { value: 0 }, O = city.at(0.3, 0, 0.95), u = county(stage, 'guns', { shake, page: { value: page.map }, bare }, { head: `float bald(vec2 p){vec2 q=${page.uv(`(p.x-(${MID[0].toFixed(3)}))/${S.toFixed(4)}`, `(${MID[1].toFixed(3)}-p.y)/${S.toFixed(4)}`)};if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return bare*(1.-smoothstep(.15,.22,texture2D(page,q).r+.03*nn(p*5.)));}float ring(vec2 p){float d=distance(p,vec2(${O.x.toFixed(2)},${O.z.toFixed(2)}))-shake;return smoothstep(-1.2,0.,d)*(1.-smoothstep(0.,.2,d))*step(0.,shake)*(1.-smoothstep(9.,20.,shake));}`, ground: 'c=mix(c,vec3(.80,.66,.36)*(.92+.14*nn(w.xz*6.)),bald(w.xz));c*=1.+.55*ring(w.xz);', thing: 'c*=1.+.45*ring(w.xz);', water: 'c=mix(c,vec3(.80,.66,.36),bald(w.xz));c*=1.+.45*ring(w.xz);' }, (x, z) => (Math.min(near(x, z), near(x, z - 0.25)) < 0.5 ? BOOM + 0.25 + 0.5 * dice(x, z) : -1))

    // ---------- the gun, those who fire it, and the doctors ----------
    const gun = kit.live(root), barrel = kit.live(gun, 0, 0.15, 0), AIM = 0.62; gun.position.copy(city.at(0.3, 0.02, 0.98)); for (const s of [-1, 1]) { const w = kit.ring(gun, '#6b4326', 0.11, 0.018, s * 0.1, 0.12, 0); w.rotation.y = Math.PI / 2; for (let i = 0; i < 4; i++) kit.rod(gun, '#6b4326', [s * 0.1, 0.12 - 0.1 * Math.cos(i * 0.785), -0.1 * Math.sin(i * 0.785)], [s * 0.1, 0.12 + 0.1 * Math.cos(i * 0.785), 0.1 * Math.sin(i * 0.785)], 0.009); kit.rod(gun, '#4f6a8a', [s * 0.05, 0.13, 0], [s * 0.03, 0.02, 0.32], 0.022) }
    kit.rod(gun, '#3a3f48', [-0.13, 0.12, 0], [0.13, 0.12, 0], 0.016); { const b = kit.lathe(barrel, '#b98a3a', [[0, -0.14], [0.055, -0.12], [0.06, -0.06], [0.05, 0.02], [0.042, 0.22], [0.055, 0.25], [0.055, 0.28], [0.03, 0.28], [0.03, 0.2]], 0, 0, 0, 16); b.rotation.x = -Math.PI / 2 }
    const crewman = (coat = '#2f4f8a') => { const m = doll(kit, root, coat, { trousers: '#8f979e', hair: '#5a3a28' }); kit.disk(m, '#1d2230', 0.1, 0.07, 0, 0.475, 0, 0.085, 14); kit.ball(m, GOLD, 0.022, 0, 0.51, 0.09); for (const y of [0.18, 0.23, 0.28]) kit.ball(m, GOLD, 0.012, 0, y, 0.1 - (y - 0.18) * 0.25); m.scale.setScalar(0.62); return { m, arms: [-1, 1].map((s) => limb(kit, m, coat, s)) } }, chief = crewman(), mate = crewman(), SPOT = [city.at(0.55, 0.03, 1.0), city.at(0.08, 0.03, 1.1)]
    const torch = kit.live(chief.arms[0], -0.02, -0.19, 0); kit.rod(torch, '#8a6a4c', [0, 0.05, 0], [0, -0.2, 0], 0.012); kit.ball(torch, kit.lit('#ff8a2a'), 0.028, 0, -0.21, 0)
    const DOCS = ([['#20232b', undefined, '#6d4630'], ['#7a2f5a', '#7a2f5a', '#e2c069'], ['#20232b', undefined, '#2a2428']] as const).map(([coat, skirt, hair], i) => { const m = doll(kit, root, coat, { hair, skirt, trousers: '#20232b', skin: ['#f0c09a', '#f4cdb0', '#a8703f'][i] }); if (!skirt) { kit.box(m, '#ffffff', 0.05, 0.1, 0.02, 0, 0.25, 0.08); kit.box(m, '#ffffff', 0.06, 0.02, 0.02, 0, 0.345, 0.085) } m.scale.setScalar(0.66); return { m, arms: [-1, 1].map((s) => limb(kit, m, coat, s, 0.17, ['#f0c09a', '#f4cdb0', '#a8703f'][i])), at: city.at(-0.12 + i * 0.27, 0.03, 0.22) } })
    const guests = Array.from({ length: 22 }, (_, i) => city.at(-0.5 + 0.1 * (i % 11), 0.03, -0.12 - 0.13 * Math.floor(i / 11) + 0.02 * stray(i, 1))), crew = people(kit, root, guests.length)
    const wreaths = [0, 1, 2, 3].map(() => { const g = kit.live(root); laurel(kit, g, 0.1); return g }), rings = [0, 1, 2, 3].map(() => { const m = new T.Mesh(new T.TorusGeometry(0.1, 0.034, 8, 22).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: '#f4f2ec', transparent: true, roughness: 1 })); m.userData.keep = m.userData.live = true; root.add(m); return m })
    // Linnaeus's laurel tree, in its pot.
    const tree = kit.live(root); kit.disk(tree, '#b8653c', 0.075, 0.11, 0, 0, 0, 0.095, 14); kit.disk(tree, '#6b4a32', 0.016, 0.22, 0, 0.1, 0); for (const [x, y, z, r] of [[0, 0.4, 0, 0.15], [0.07, 0.34, 0.05, 0.1], [-0.07, 0.35, -0.04, 0.1], [0, 0.52, 0, 0.09]]) kit.ball(tree, r > 0.12 ? DARK : LEAF, r, x, y, z)
    const smoke = crowd(root, new T.IcosahedronGeometry(0.1, 1), 54, new T.MeshStandardMaterial({ color: '#efece4', roughness: 1 })), MUZZLE = gun.position.clone().add(V(0, 0.15 + 0.3 * Math.sin(AIM), -0.3 * Math.cos(AIM)))

    // ---------- a lot of laurel ----------
    const leaf = mould((g) => { kit.ball(g, '#ffffff', 0.17, 0, 0, 0, 0.028, 0.068) }), stems = along(sheet.strokes, line.starts, 0.085 / sheet.size), all = stems.flatMap((d, i) => [-1, 1].map((s) => ({ d, s, i: i * 2 + (s > 0 ? 1 : 0) }))), leaves = crowd(root, leaf, all.length, new T.MeshStandardMaterial({ roughness: 0.55 })); leaves.mesh.castShadow = true; all.forEach(({ i }) => leaves.tint(i, ['#2f7a34', '#3f8f38', '#1f5f30', '#4f9a3c'][Math.floor(dice(i, 1) * 4)]))
    const berries = stems.filter((_, i) => i % 9 === 4), berry = crowd(root, mould((g) => { for (const a of [0, 2.1, 4.2]) kit.ball(g, GOLD, 0.055, Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05) }), berries.length)

    // ---------- and the police ----------
    const car = kit.live(root), body = kit.car(car, '#f2f4f5', 0, 0, 0, 'plain'); body.scale.setScalar(0.62); const size = new T.Box3().setFromObject(body).getSize(V()), blue = kit.lit('#3f8aff'), lamps = [-1, 1].map((s) => { const l = kit.live(car, 0, size.y, s * 0.045); kit.box(l, blue, 0.05, 0.035, 0.06); kit.halo(l, '#5fa0ff', 0.7, 0, 0.03, 0, { always: true, strength: 0.9 }); return l }); for (const s of [-1, 1]) { kit.box(car, '#1f56b0', size.x * 0.66, size.y * 0.2, 0.006, 0, size.y * 0.32, s * (size.z / 2 + 0.002)); for (let i = 0; i < 3; i++) kit.box(car, '#f2d330', size.x * 0.1, size.y * 0.2, 0.008, size.x * (-0.22 + i * 0.22), size.y * 0.32, s * (size.z / 2 + 0.002)) }
    const officer = doll(kit, root, '#26324f', { trousers: '#1d2640', hair: '#c9a25a' }), hands = [-1, 1].map((s) => limb(kit, officer, '#26324f', s)); officer.scale.setScalar(0.66); kit.box(officer, '#f2d330', 0.2, 0.03, 0.17, 0, 0.19, 0); const kepi = kit.live(officer, 0, 0.485, 0); kit.disk(kepi, '#1d2640', 0.09, 0.045, 0, 0, 0, 0.11, 14); kit.ball(kepi, GOLD, 0.02, 0, 0.03, 0.1); const notes = kit.live(hands[0], -0.02, -0.2, 0.03); kit.box(notes, '#ffffff', 0.09, 0.012, 0.12)
    const road = new T.CatmullRomCurve3([city.at(3.4, 0.045, 0.02), city.at(2.2, 0.05, 0.04), city.at(1.3, 0.05, 0.05), city.at(1.05, 0.085, 0.05), city.at(0.84, 0.085, 0.05)]), STAND = city.at(0.56, 0.03, 0.46), DOOR = city.at(0.68, 0.06, 0.17); road.points.forEach((p, i) => { if (i < 2) p.y = Math.max(p.y, land.floor(p.x, p.z) + 0.03) })

    const p = V(), q = new T.Quaternion(), e = new T.Euler(), v = V(), w = V(), HEADS = [...DOCS.map(({ at }) => at.clone().add(V(0, 0.5 * 0.66, 0))), STAND.clone().add(V(0, 0.5 * 0.66, 0))], WHEN = [...SHOTS, PUFF], LANDS = [...SHOTS.map((s) => s + FLY), CROWN]
    const near1: [number, number, number] = city.at(0.22, 0.2, 0.62).toArray(), ALL: [number, number, number] = [MID[0] + 0.1, 0.2, MID[1] + 1.2], cloud = (t: number) => V(lerp(O.x, MID[0], ramp(t, BOOM, HANG)), 0.4, lerp(O.z - 1, MID[1] + 1, ramp(t, BOOM, HANG)))
    const bang = (at: number, loud: number): Cue => [at, () => { sound.hiss({ from: 900, to: 70, dur: 0.5 * loud + 0.2, vol: 0.3 * loud }); sound.glide(120, 32, { dur: 0.5, vol: 0.34 * loud, type: 'triangle' }); sound.hiss({ from: 260, to: 90, dur: 1.1, vol: 0.09 * loud, delay: 0.35 }) }], crown = (at: number, n: number): Cue => [at, () => { sound.note(n, { voice: 'brass', dur: 0.35, vol: 0.09 }); sound.note(n + 4, { voice: 'brass', dur: 0.35, vol: 0.06 }); sound.note(n + 12, { voice: 'bell', dur: 0.8, vol: 0.07 }) }]
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.22, 5, (i) => sound.hiss({ from: 2400, to: 1500, dur: i % 2 ? 0.05 : 0.09, vol: 0.08 })), ...SHOTS.map((s) => bang(s, 0.75)), ...SHOTS.map((s, i) => crown(s + FLY, 60 + i * 2)), ...beat(LOAD, 0.2, 6, (i) => sound.note(50 + i * 2, { voice: 'wood', dur: 0.1, vol: 0.16 })), [FUSE, () => sound.hiss({ from: 3000, to: 5200, dur: BOOM - FUSE, vol: 0.06 })], bang(BOOM, 1.15), bang(BOOM + 0.13, 1),
        [BOOM + 0.5, () => sound.glide(300, 1500, { dur: 1.6, vol: 0.05 })], ...beat(HANG - 0.6, 0.13, 14, (i) => sound.note(84 + [0, 4, 7, 11, 9, 7, 4][i % 7] - Math.floor(i / 3), { voice: 'glass', dur: 0.3, vol: 0.035 })), [DOWN, () => { sound.hiss({ from: 1800, to: 400, dur: 0.5, vol: 0.2 }); sound.note(36, { voice: 'wood', dur: 0.25, vol: 0.3 }) }], chord(sound, DOWN, [48, 55, 60, 64, 67, 72], { dur: 1.8, voice: 'brass', vol: 0.03 }),
        ...beat(POLICE, 0.45, 4, (i) => sound.glide(i % 2 ? 640 : 860, i % 2 ? 640 : 860, { dur: 0.4, vol: 0.035, type: 'square' })), [OUT + 0.5, () => sound.tune('55:.5 r:.5 54:.5 r:.5 53:1', { bpm: 210, voice: 'wood', vol: 0.15 })], bang(PUFF, 0.3), crown(CROWN, 67),
        [CROWN + 0.45, () => sound.tune('67:.5 67:.5 67:.5 72:1.5 67:.5 72:.5 76:2.5', { bpm: 210, voice: 'brass', vol: 0.085 })], chord(sound, CROWN + 1.7, [48, 55, 60, 64, 67, 76], { dur: 1.8 }), [BOOM, () => sparks.burst(MUZZLE, { n: 40, colors: ['#ffd76a', '#ff8f3b', '#5aa83f'], up: 2.4, speed: 1.6, size: 0.05 })], ...LANDS.map((s, i): Cue => [s, () => sparks.burst(HEADS[i], { n: 9, colors: [LEAF, GOLD], up: 0.7, speed: 0.45, size: 0.025 })]),
      ],
      shots: [
        { at: 0, turn: -4, pitch: 27, near: 0.068, target: near1 }, { at: FUSE, turn: -4, pitch: 25, near: 0.063, target: near1 }, { at: BOOM + 0.1, turn: -4, pitch: 25, near: 0.066, target: near1 }, ...follow(cloud, BOOM + 0.5, HANG, (t) => ({ turn: -5, pitch: lerp(28, 46, ramp(t, BOOM + 0.4, HANG)), near: lerp(0.14, 0.43, ramp(t, BOOM + 0.3, HANG)) })),
        { at: HANG + 0.3, turn: -6, pitch: 48, near: 0.43, target: ALL }, { at: POLICE + 0.1, turn: -6, pitch: 48, near: 0.43, target: ALL }, { at: STOP - 0.2, turn: -4, pitch: 27, near: 0.068, target: near1 }, { at: CROWN + 0.7, turn: -4, pitch: 25, near: 0.063, target: near1 }, { at: CROWN + 2, turn: -6, pitch: 48, near: 0.43, target: ALL }, { at: END, turn: -6, pitch: 48, near: 0.43, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#6fa9e6', '#f3ead6'], sun: '#fff0cf', much: 0.9 * hold(t, 0, 0.6, END - 0.8, END) }),
      play(t) {
        city.rise(t); u.clock.value = t; bare.value = ramp(t, BOOM + 0.5, BOOM + 1.3); const since = WHEN.concat(BOOM).filter((s) => s <= t).map((s) => t - s), last = since.length ? Math.min(...since) : 9; shake.value = t > BOOM && t < BOOM + 2.4 ? (t - BOOM) * 9 : t > PUFF ? -9 : last < 0.9 ? last * 5 : -9
        const fright = last < 0.5 && t < PUFF ? hop(last, 0, 0.45) : 0, joy = ramp(t, CROWN + 0.3, CROWN + 0.6), bounce = (i: number) => joy * Math.abs(Math.sin(t * 8 + i)), kick = last < 0.6 ? Math.exp(-last * 7) * (t > PUFF ? 0.3 : t > BOOM ? 1.6 : 1) : 0
        gun.rotation.y = lerp(0, 0.03, kick); gun.position.copy(city.at(0.3, 0.02 + 0.03 * kick, 0.98 + 0.09 * kick)); barrel.rotation.x = AIM
        // The gunners: one with the match, one who loads.
        chief.m.position.copy(SPOT[0]); chief.m.position.y += 0.06 * bounce(1) + 0.05 * fright; chief.m.rotation.y = lerp(-1.75, -0.35 + Math.PI, hold(t, DOWN - 1, DOWN - 0.6, PUFF - 0.6, PUFF - 0.3) * 0.6); const fires = WHEN.concat(BOOM).reduce((a, s) => Math.max(a, hold(t, s - 0.3, s - 0.08, s + 0.05, s + 0.25)), hold(t, FUSE, FUSE + 0.2, BOOM, BOOM + 0.2)); chief.arms[0].rotation.set(lerp(-0.35, -1.25, fires), 0, 0); chief.arms[1].rotation.set(-0.2 - 2.6 * Math.max(joy, hold(t, 0.9, 1.1, 1.4, 1.6)) - 2.3 * fright * 0.6, 0, 0.25)
        const carry = ramp(t, LOAD - 0.3, LOAD + 0.35), tip = ramp(t, LOAD + 0.5, FUSE - 0.35); mate.m.position.copy(SPOT[1]).lerp(city.at(0.15, 0.03, 0.74), hold(t, LOAD, LOAD + 0.55, FUSE - 0.1, FUSE + 0.35)); mate.m.position.y += 0.06 * bounce(2) + 0.05 * fright; mate.m.rotation.y = lerp(1.75, 0.9, hold(t, LOAD, LOAD + 0.5, FUSE, FUSE + 0.3)); mate.arms.forEach((a, s) => a.rotation.set(-0.3 - 1.5 * carry * (1 - ramp(t, FUSE - 0.3, FUSE)) - 2.5 * Math.max(hold(t, FUSE + 0.2, FUSE + 0.4, BOOM + 1, BOOM + 1.3), s ? joy : 0), 0, 0))
        tree.visible = t < FUSE - 0.2; tree.position.copy(city.at(-0.04, 0.03, 1.28)).lerp(w.copy(MUZZLE).add(V(0, 0.28, -0.3)), ramp(t, LOAD, LOAD + 0.6)); tree.position.y += 0.15 * hop(part(t, LOAD, LOAD + 0.6), 0, 1); tree.position.lerp(MUZZLE, tip); tree.rotation.set(lerp(0, Math.PI / 2 + AIM, ramp(t, LOAD + 0.35, LOAD + 0.65)), 0, 0); tree.scale.setScalar(lerp(1, 0.16, tip * tip))

        // Three doctors: a bang, a bow, a wreath.
        DOCS.forEach(({ m, arms, at }, i) => { const mine = LANDS[i], got = t > mine, bow = hold(t, mine - 0.35, mine - 0.12, mine + 0.05, mine + 0.3), glad = hold(t, mine + 0.1, mine + 0.3, mine + 0.9, mine + 1.2); m.position.copy(at); m.position.y += 0.1 * fright * (got ? 0.4 : 1) + 0.07 * bounce(i) + 0.05 * hop(t, mine + 0.1, mine + 0.4); m.rotation.set(0.35 * bow, 0.1 * stray(i, 1), 0); arms.forEach((a, s) => a.rotation.set(-0.2 - 2.6 * Math.max(glad, joy) - 2.2 * fright, 0, (s ? 1 : -1) * (0.12 + 0.3 * fright))) })
        guests.forEach((g, i) => crew.put(i, p.copy(g).setY(g.y + 0.09 * fright * (0.6 + 0.6 * dice(i, 2)) + 0.07 * bounce(i)), 0.2 * stray(i, 3), 0.6, fright > 0.15 || joy > 0.2 || LANDS.some((s) => t > s + 0.05 && t < s + 0.5))); crew.send()
        // A ring of smoke on the way out is a wreath when it comes down.
        WHEN.forEach((s, i) => {
          const k = part(t, s, LANDS[i]), g = wreaths[i], r = rings[i], head = HEADS[i], green = ramp(k, 0.3, 0.6); g.visible = k > 0.3; r.visible = k > 0 && k < 0.62; p.lerpVectors(MUZZLE, head, k); p.y += (i === 3 ? 0.35 : 0.5) * hop(k, 0, 1); q.setFromEuler(e.set(lerp(AIM + Math.PI / 2, 0, ramp(k, 0.25, 0.95)), 0, 0))
          if (k >= 1) { const m = i < 3 ? DOCS[i].m : officer; p.set(0, 0.475, 0).applyEuler(m.rotation).multiplyScalar(0.66).add(m.position); q.setFromEuler(e.set(m.rotation.x - 0.1, m.rotation.y, 0)) }
          g.position.copy(p); g.quaternion.copy(q); g.scale.setScalar(Math.max(0.01, green) * (k < 1 ? 1.15 : lerp(1.15, 0.72, ramp(t, LANDS[i], LANDS[i] + 0.15)))); r.position.copy(p); r.quaternion.copy(q); r.scale.setScalar(0.4 + 1.1 * ramp(k, 0, 0.35)); (r.material as T.MeshStandardMaterial).opacity = 0.95 * (1 - green)
        })
        // Powder smoke: a few puffs for a shot, and a lot for the last one.
        for (let i = 0; i < smoke.n; i++) { const big = i >= 24, s = big ? BOOM + (i % 2) * 0.13 : WHEN[Math.floor(i / 6)], k = part(t, s, s + (big ? 2 : 1.1)), a = TAU * dice(i, 1), spread = (big ? 0.75 : i >= 18 ? 0.12 : 0.24) * (1 - (1 - k) ** 3); p.copy(MUZZLE).add(v.set(Math.cos(a) * spread * dice(i, 2), (big ? 0.9 : 0.35) * k * (0.4 + dice(i, 3)), Math.sin(a) * spread * dice(i, 4) - spread * 1.1)); smoke.put(i, p, q.identity(), k > 0 && k < 1 ? (big ? 2.4 : 0.9) * Math.sqrt(k) * (1 - k) * (0.6 + 0.8 * dice(i, 5)) * 1.8 : 0) } smoke.send()

        // Up in one bang, a cloud that hangs over the fields, and down on one beat.
        const sway = (i: number) => V(MID[0] + stray(i, 11) * 6.6 + 0.25 * Math.sin(t * 1.4 + i), 2.1 + 1.1 * dice(i, 12) + 0.15 * Math.sin(t * 2 + i * 2) - 0.25 * part(t, HANG, DOWN), MID[1] + 0.3 + stray(i, 13) * 1.6)
        all.forEach(({ d, s, i }) => {
          const go = BOOM + 0.05 + 0.3 * dice(i, 2), k = part(t, go, HANG - 0.5 * dice(i, 3)), soft = 1 - (1 - k) ** 2.2, fall = part(t, DOWN - 0.5 - 0.14 * dice(i, 4), DOWN), spin = 1 - ramp(fall, 0.5, 1)
          sheet.put(d.x - Math.sin(d.turn) * 0.045 * s, d.y + Math.cos(d.turn) * 0.045 * s, 0.015 * dice(i, 6), w); p.copy(MUZZLE).lerp(sway(i), soft).lerp(w, fall * fall); p.y += 1.1 * hop(k, 0, 1)
          const turn = d.turn + s * 0.62; q.setFromEuler(e.set(spin * Math.sin(t * 5 + i) * 1.3 + 0.16 * s, turn + spin * (t * 3 + i), spin * Math.cos(t * 4 + i) + 0.12, 'YXZ')); p.y += fall >= 1 ? 0.05 * hop(t, DOWN, DOWN + 0.3) * dice(i, 7) : 0; leaves.put(i, p, q, k > 0 ? lerp(0.25, 1, ramp(k, 0, 0.5)) * (0.9 + 0.35 * dice(i, 8)) : 0)
        }); leaves.send()
        berries.forEach((d, i) => { const k = pop(part(t, DOWN + 0.15 + 0.4 * dice(i, 1), DOWN + 0.4 + 0.4 * dice(i, 1))); sheet.put(d.x, d.y, 0.03, p); berry.put(i, p, q.setFromAxisAngle(UP, i), k) }); berry.send()

        // The police have had a few calls.
        const drive = ramp(t, POLICE, STOP) * 0.5 + part(t, POLICE, STOP) * 0.5; car.visible = t > POLICE - 0.1; road.getPointAt(drive, car.position); road.getTangentAt(Math.min(0.999, drive), v); car.rotation.y = Math.atan2(-v.z, v.x); lamps.forEach((l, s) => { l.visible = Math.sin(t * 16 + s * Math.PI) > 0 })
        const walk = ramp(t, OUT, OUT + 0.7), cross = hold(t, OUT + 0.4, OUT + 0.7, CROWN - 0.1, CROWN + 0.1), proud = ramp(t, CROWN + 0.35, CROWN + 0.65); officer.visible = t > OUT - 0.1; officer.position.copy(DOOR).lerp(STAND, walk); officer.position.y += 0.02 * Math.abs(Math.sin(t * 14)) * (walk > 0 && walk < 1 ? 1 : 0) + 0.07 * bounce(5) + 0.06 * hop(t, PUFF, PUFF + 0.35); officer.rotation.set(0, lerp(0.15, 0, walk), 0); hands[0].rotation.set(-1.15 * cross - 2.4 * proud, 0, 0.2); hands[1].rotation.set(-1.3 * cross + 0.25 * cross * Math.sin(t * 15) - 2.7 * proud, 0, -0.1); notes.visible = proud < 0.5
        // The cap makes room.
        const off = part(t, CROWN - 0.06, CROWN + 0.4); kepi.position.set(0.5 * off, 0.485 + 0.35 * hop(off, 0, 1) - 0.47 * off, 0.12 * off); kepi.rotation.z = -TAU * off
      },
    }
  },
})

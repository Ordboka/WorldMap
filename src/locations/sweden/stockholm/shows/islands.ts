import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, follow, mould, pen } from '@/engine/stagecraft'
import { doll, flag, home, limb } from '../../shared'
import { SHIPS, along, heading, hush, lying, umlaut, waters } from '../stage'

export const title = 'New islands come up'
const MID: [number, number] = [6.7, 13.1], YAW = 26, WIDE = 12.6

export default defineFinale({
  text: 'The land here really is coming up, slowly, now that the ice of the ice age no longer weighs it down. That is why Lake Mälaren is a lake. It used to be a bay of the sea, until the land closed it off in about the 12th century, when Stockholm was founded at its outlet.',
  source: 'https://en.wikipedia.org/wiki/Post-glacial_rebound',

  // Somebody only wants to fish in peace. A rock lifts the boat out of the sea off Utö, then others come up all over the real archipelago, and then the name, and on every letter a cottage. There is one quiet place left. Nearly.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage, ...SHIPS)
    const UP1 = 1.5, GO = 3, DONE = 9, FLEE = 10.3, THERE = 13, MINE = 13.4, NEXT = 15.5, WIDER = 16.7, END = 19.4, name = lying(stage, () => 0, { at: MID, wide: WIDE, yaw: YAW }), line = pen(name.strokes, 0.02), dip = umlaut(name.strokes)
    const turnTo = (d: T.Vector3) => Math.atan2(-d.z, d.x), OUT = (YAW * Math.PI) / 180

    // ---------- granite, grass on top, and foam around it ----------
    const lump = (r: number, c: string, dark: string) => { const g = new T.IcosahedronGeometry(1, 1).toNonIndexed(), a = g.attributes.position, col = new Float32Array(a.count * 3), A = new T.Color(c), B = new T.Color(dark), k = new T.Color(); for (let i = 0; i < a.count; i += 3) { k.copy(A).lerp(B, dice(i, 3) * 0.7); for (let j = 0; j < 3; j++) { a.setXYZ(i + j, a.getX(i + j) * r, a.getY(i + j) * r, a.getZ(i + j) * r); col.set([k.r, k.g, k.b], (i + j) * 3) } } g.deleteAttribute('uv'); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals(); return g }
    const spots = along(name.strokes.filter((s) => s.long > 0.1), line.starts, 0.1).map((d, i) => ({ p: name.put(d.x + 0.02 * (dice(i, 1) - 0.5), d.y + 0.02 * (dice(i, 2) - 0.5)), at: GO + (d.at / line.long) * (DONE - GO), letter: d.letter, r: 0.14 + 0.045 * dice(i, 3), i })); for (const d of dip) spots.push({ p: name.put(d.x, d.y), at: DONE + 0.2 + d.x * 0.6, letter: 12, r: 0.2, i: spots.length })
    // More of what is there already: bare rocks between the real islands.
    const real = waters(stage), more = Array.from({ length: 1500 }, (_, i) => ({ p: V(-1 + 15 * dice(i, 61), 0, 4 + 13 * dice(i, 62)), at: 0, letter: -1, r: 0.09 + 0.12 * dice(i, 63), i })).filter((s) => real.spot(s.p.x, s.p.z) >= 2 && spots.every((o) => o.p.distanceTo(s.p) > 0.8) && (s.p.x - MID[0]) * Math.sin(OUT) + (s.p.z - MID[1]) * Math.cos(OUT) < 0.3 && s.p.distanceTo(name.put(-3.4, -0.9)) > 1).slice(0, 46)
    const rocks = crowd(root, lump(1, '#e3cdbb', '#b39c8e'), spots.length + more.length + 2), grass = crowd(root, lump(1, '#8fbb57', '#6f9f4a'), spots.length + more.length + 2); rocks.mesh.castShadow = true
    const surf = band(root, name.strokes.filter((s) => s.long > 0.1), line.starts.filter((_, i) => name.strokes[i].long > 0.1), new T.MeshStandardMaterial({ color: '#f4fbfc', roughness: 0.7, side: T.DoubleSide }), { half: 0.15, z: 0.018, put: (x, y, z) => name.put(x, y, z) })
    const shelf = band(root, name.strokes.filter((s) => s.long > 0.1), line.starts.filter((_, i) => name.strokes[i].long > 0.1), new T.MeshStandardMaterial({ color: '#7cc9cf', roughness: 0.7, side: T.DoubleSide }), { half: 0.195, z: 0.01, put: (x, y, z) => name.put(x, y, z) })
    const ringOf = (p: T.Vector3, r: number) => { const g = kit.live(root); g.position.copy(p); for (const [c, k, y] of [['#7cc9cf', 1.3, 0.01], ['#f4fbfc', 1.08, 0.018]] as const) { const m = new T.Mesh(new T.CircleGeometry(r * k, 24).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: c, roughness: 0.7 })); m.position.y = y; m.userData.keep = true; g.add(m) } return g }

    // ---------- cottages, brought by boat ----------
    /** On which letter, how far along it, and where the boat comes from. */
    const LOTS = [[0, 0.55, -1.2, 2.6], [1, 0.8, -0.6, 3], [2, 0.45, 0, 3], [3, 0.3, 0.2, 2.8], [4, 0.2, 0.2, 2.8], [5, 0.85, 0.3, 2.8], [6, 0.55, 0.4, 3], [7, 0.4, 0.6, 2.8], [8, 0.5, 0.8, 2.8], [9, 0.6, 1.4, 2.4], [11, 0.35, -3.2, -0.4], [13, 0.5, 3.4, -0.6]].map(([l, k, dx, dy], i) => { const all = spots.filter((s) => s.letter === l), s = all[Math.floor(k * all.length)], from = s.p.clone(), v = name.put(dx, dy).sub(name.put(0, 0)); from.add(v); const way = s.p.clone().sub(from).setY(0).normalize(), near = s.p.clone().addScaledVector(way, -0.42); return { s, from, near, way, at: s.at + 1.1 + 0.4 * dice(i, 9), i } })
    const red = crowd(root, mould((g) => { home(kit, g, 'falu', 0, 0, { w: 0.2, d: 0.26, h: 0.15, i: 0, chimney: true }) }), LOTS.length), hulls = crowd(root, mould((g) => { kit.area(g, '#ffffff', [[-0.3, -0.11], [0.14, -0.11], [0.33, 0], [0.14, 0.11], [-0.3, 0.11]], { y: -0.03, h: 0.1, soft: false }); kit.box(g, '#c9975c', 0.46, 0.012, 0.17, -0.05, 0.07, 0); kit.box(g, '#2b2f38', 0.05, 0.12, 0.06, -0.32, 0.03, 0) }), LOTS.length)
    const owners = ['#c8553c', '#3f78b5', '#e2a93a', '#4f8a5a'].map((c) => crowd(root, mould((g) => { const d = doll(kit, g, c, { hat: '#e8d9a8' }); limb(kit, d, c, 1).rotation.x = -2.7; limb(kit, d, c, -1).rotation.x = -0.3 }), 3)); red.mesh.castShadow = true
    const pines = crowd(root, mould((g) => { kit.disk(g, '#b5714a', 0.03, 0.42, 0, 0, 0, 0.02, 6); kit.ball(g, '#3f7350', 0.15, 0.02, 0.44, 0, 0.08); kit.ball(g, '#4a7f56', 0.1, -0.08, 0.36, 0.03, 0.055) }), 34), woods = Array.from({ length: 34 }, (_, i) => spots[Math.floor(((i + 0.3 + 0.4 * dice(i, 1)) / 34) * spots.length)]).filter((s) => s.letter !== 12 && LOTS.every((l) => l.s.p.distanceTo(s.p) > 0.3) && dip.every((d) => { const v = name.put(d.x, d.y); return v.distanceTo(s.p) > 1.15 || (s.letter < 10 && v.distanceTo(s.p) > 0.6) }))
    const flags = LOTS.filter((_, i) => i % 3 === 0).map((l) => ({ g: flag(kit, kit.live(root, l.s.p.x + 0.17, 0.12, l.s.p.z + 0.02), 0, 0, 0, 0.5), l }))

    // ---------- somebody who wants to be left alone ----------
    const boat = kit.live(root); boat.scale.setScalar(0.62); const hull = kit.group(boat, 0, 0, 0); kit.area(hull, '#c98f55', [[-0.34, -0.12], [0.15, -0.13], [0.4, 0], [0.15, 0.13], [-0.34, 0.12]], { y: -0.06, h: 0.14, soft: false }); kit.area(hull, '#7d5030', [[-0.3, -0.09], [0.13, -0.1], [0.32, 0], [0.13, 0.1], [-0.3, 0.09]], { y: 0.075, h: 0.008, soft: false }); kit.box(hull, '#e0b37c', 0.08, 0.05, 0.22, -0.06, 0.08, 0); kit.box(hull, '#33405a', 0.06, 0.16, 0.07, -0.37, 0.03, 0); kit.disk(hull, '#7f8b92', 0.035, 0.06, 0.16, 0.08, 0.03)
    const angler = doll(kit, boat, '#4f7a5a', { hat: '#d9c48a', trousers: '#4a5a6a', hair: '#c9c2b6' }), rodArm = limb(kit, angler, '#4f7a5a', 1), arm = limb(kit, angler, '#4f7a5a', -1), rod = kit.live(rodArm, 0.02, -0.18, 0); angler.scale.setScalar(0.62); angler.position.set(-0.06, 0.06, 0); kit.rod(rod, '#5a3a26', [0, 0.12, 0], [0, -0.62, 0.0], 0.009); const thread = kit.live(root); kit.rod(thread, '#e9eef0', [0, 0, 0], [0, 1, 0], 0.004); const float = kit.live(root); kit.ball(float, '#d8402f', 0.028); kit.ball(float, '#ffffff', 0.022, 0, 0.02, 0)
    for (const s of [-1, 1]) kit.rod(angler, '#5a4636', [s * 0.018, 0.475, 0.088], [s * 0.06, 0.475, 0.08], 0.008)
    // The neighbour, with a deckchair, a parasol and the radio on.
    const pal = kit.live(root); pal.scale.setScalar(0.66); const chair = kit.group(pal, 0, 0.13, 0); kit.box(chair, '#e2a93a', 0.17, 0.02, 0.2, 0, 0.07, 0.02); const rest = kit.box(chair, '#e2a93a', 0.17, 0.2, 0.02, 0, 0.07, -0.08); rest.rotation.x = -0.4; for (const s of [-1, 1]) kit.rod(chair, '#8a6a4c', [s * 0.07, -0.03, 0.09], [s * 0.07, 0.08, -0.04], 0.01)
    const sunny = doll(kit, chair, '#e2689a', { trousers: '#f0c09a', hat: '#ffffff' }), hello = limb(kit, sunny, '#f0c09a', 1); limb(kit, sunny, '#f0c09a', -1).rotation.x = -0.6; sunny.scale.setScalar(0.52); sunny.position.set(0, 0.03, 0.0); kit.box(chair, '#2f6fae', 0.09, 0.06, 0.04, -0.16, -0.0, 0.05); kit.rod(chair, '#d9dee2', [-0.13, 0.06, 0.05], [-0.09, 0.15, 0.05], 0.004); kit.rod(chair, '#f4efe3', [0.14, -0.02, -0.06], [0.14, 0.46, -0.06], 0.01); kit.cone(chair, '#d8402f', 0.24, 0.1, 0.1, 0.42, -0.06, 10); kit.ball(chair, '#ffffff', 0.02, 0.1, 0.53, -0.06)

    const e0 = name.strokes[0].at(0.12); for (const s of more) s.at = UP1 + 0.35 + 0.33 * s.p.distanceTo(name.put(e0.x, e0.y))
    const p = V(), v = V(), q = new T.Quaternion(), UP = V(0, 1, 0), size = V(), e = name.strokes[0].at(0.12), HOME = name.put(e.x, e.y), first = spots.reduce((a, s, i) => (s.p.distanceTo(HOME) < spots[a].p.distanceTo(HOME) ? i : a), 0), D = [name.put(-3.55, -0.9), name.put(-3.1, -0.86)], rings = D.map((d) => ringOf(d, 0.2))
    const course = new T.CatmullRomCurve3([HOME.clone(), name.put(e.x - 0.42, e.y - 0.25), name.put(e.x - 0.62, e.y - 0.8), name.put(-4.1, -0.86), D[0].clone()], false, 'centripetal'), going = (t: number) => ramp(t, FLEE, THERE)
    const seat = (t: number) => course.getPointAt(Math.min(1, going(t))), far3: [number, number, number] = [MID[0] - 0.7, 0.1, MID[1] - 2.1], TOP = 0.12, thud = (i: number): void => { sound.note(31 + (i % 5) * 2, { voice: 'wood', dur: 0.35, vol: 0.2 }); sound.hiss({ from: 260, to: 90, dur: 0.5, vol: 0.14 }) }
    const RADIO = '79:.5 76:.5 79:.5 84:.5 83:.5 81:.5 79:1 77:.5 74:.5 77:.5 81:.5 79:1.5'
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.glide(1900, 1300, { dur: 0.3, vol: 0.02 })], [0.8, () => sound.note(88, { voice: 'glass', dur: 0.2, vol: 0.05 })],
        [UP1 - 0.1, () => { sound.glide(45, 85, { dur: 0.9, type: 'sawtooth', vol: 0.09 }); sound.hiss({ from: 200, to: 900, dur: 0.9, vol: 0.2 }); sparks.burst(HOME.clone().setY(0.05), { n: 22, colors: ['#ffffff', '#dff4f7'], up: 0.6, speed: 1.1, size: 0.025 }) }], [UP1 + 0.5, () => sound.note(43, { voice: 'wood', dur: 0.3, vol: 0.3 })], [UP1 + 0.95, () => sound.note(41, { voice: 'wood', dur: 0.2, vol: 0.16 })],
        ...beat(GO, 0.4, 15, thud), ...beat(GO, 0.8, 9, (i) => { [[48, 55], [48, 57], [50, 57], [43, 55]][i % 4].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.75, vol: 0.05 })) }), ...beat(GO, 0.2, 36, (i) => { const n = [72, 76, 79, 76, 74, 77, 81, 77, 76, 79, 84, 79, 74, 79, 83, 79][i % 16]; sound.note(n, { voice: 'glass', dur: 0.25, vol: 0.055 }) }),
        // Hammers everywhere.
        ...LOTS.map(({ at }, i): Cue => [at, () => { sound.note(55 + (i % 4) * 3, { voice: 'wood', dur: 0.14, vol: 0.2 }); for (const k of [0.25, 0.4, 0.55]) sound.note(74 + (i % 3) * 2, { voice: 'wood', dur: 0.05, vol: 0.1, delay: k }) }]),
        [FLEE - 0.1, () => sound.hiss({ from: 500, to: 300, dur: 0.3, vol: 0.12 })], ...beat(FLEE + 0.1, 0.11, 24, () => sound.glide(95, 80, { dur: 0.07, type: 'square', vol: 0.035 })),
        [MINE, () => { sound.glide(45, 80, { dur: 0.7, type: 'sawtooth', vol: 0.08 }); sparks.burst(D[0].clone().setY(0.05), { n: 26, colors: ['#ffffff', '#dff4f7'], up: 0.9, speed: 0.7, size: 0.035 }) }], [MINE + 0.9, () => sound.note(84, { voice: 'glass', dur: 1.2, vol: 0.07 })],
        [NEXT, () => { sound.glide(45, 95, { dur: 0.6, type: 'sawtooth', vol: 0.09 }); sparks.burst(D[1].clone().setY(0.05), { n: 40, colors: ['#ffffff', '#dff4f7'], up: 1.2, speed: 0.8, size: 0.04 }); sound.tune(RADIO, { bpm: 190, voice: 'bell', vol: 0.05, delay: 0.25 }) }], ...beat(NEXT + 0.25, 0.316, 7, (i) => sound.note(i % 2 ? 60 : 48, { voice: 'wood', dur: 0.08, vol: 0.1 })),
        [WIDER + 0.8, () => { perform('swimrun', 'boats'); sound.tune('79:.5 84:.5 88:.5 91:2', { bpm: 210, voice: 'brass', vol: 0.055 }) }], chord(sound, WIDER + 0.8, [48, 55, 60, 64, 67], { dur: 1.8 }),
      ],
      shots: [
        { at: 0, turn: 2, pitch: 19, near: 0.05, target: [HOME.x, 0.28, HOME.z - 0.1] }, { at: UP1 + 0.9, turn: 4, pitch: 21, near: 0.058, target: [HOME.x, 0.26, HOME.z - 0.2] }, { at: 4.2, turn: 8, pitch: 36, near: 0.3, target: name.put(-1.8, 1.3).setY(0.1).toArray() }, { at: 6.6, turn: 10, pitch: 46, near: 0.47, target: far3 }, { at: FLEE - 0.8, turn: 10, pitch: 45, near: 0.46, target: far3 }, { at: FLEE + 0.5, turn: 4, pitch: 30, near: 0.13, target: name.put(-3.9, 0.1).setY(0.15).toArray() },
        ...follow(seat, FLEE + 0.7, THERE, (t) => ({ turn: 2, pitch: 27, near: lerp(0.125, 0.085, part(t, FLEE + 0.7, THERE)), off: [0.1, 0.2, -0.1] })), { at: MINE + 0.4, turn: 4, pitch: 22, near: 0.066, target: [D[0].x + 0.18, 0.27, D[0].z - 0.05] }, { at: WIDER, turn: 6, pitch: 22, near: 0.064, target: [D[0].x + 0.22, 0.27, D[0].z - 0.05] }, { at: WIDER + 1.4, turn: 10, pitch: 44, near: 0.45, target: far3 }, { at: END, turn: 8, pitch: 41, near: 0.5, target: far3 },
      ],
      light: (t) => ({ night: 0.12 * hold(t, 0, 1, 3, 6), sky: ['#7f9bd0', '#ffd3a0'], sun: '#ffc88a', much: 0.75 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        const rise = (i: number, s: (typeof spots)[number]) => (i === first || s.p.distanceTo(HOME) < 0.18 ? UP1 : s.at)
        spots.forEach((s, i) => { const k = part(t, rise(i, s), rise(i, s) + 0.9), y = lerp(-0.34, 0, pop(k)), g = pop(part(t, s.at + 0.7, s.at + 1.6)); q.setFromAxisAngle(UP, s.i * 2.4); rocks.put(i, p.copy(s.p).setY(y), q, size.set(s.r * 1.05, s.r * 0.86, s.r)); grass.put(i, p.setY(y + s.r * 0.36), q, g > 0 && k > 0 ? size.set(s.r * 0.78, s.r * 0.6 * g + 0.001, s.r * 0.74) : 0) })
        more.forEach((s, i) => { const k = part(t, s.at, s.at + 0.8), n = spots.length + 2 + i; q.setFromAxisAngle(UP, s.i); rocks.put(n, p.copy(s.p).setY(lerp(-0.3, -0.01, pop(k))), q, size.set(s.r * 1.2, s.r * 0.6, s.r * 0.8)); grass.put(n, p, q, s.i % 3 && k > 0 ? size.set(s.r * 0.8, s.r * 0.75 * pop(k), s.r * 0.55) : 0) })
        D.forEach((d, i) => { const k = pop(part(t, i ? NEXT : MINE, (i ? NEXT : MINE) + 0.7)), n = spots.length + i; q.setFromAxisAngle(UP, i * 2 + 1); rocks.put(n, p.copy(d).setY(lerp(-0.4, -0.01, k)), q, size.set(0.19, 0.16, 0.18)); grass.put(n, p.setY(lerp(-0.4, 0.035, k)), q, size.set(0.14, i ? 0.105 : 0.02, 0.13)); rings[i].visible = k > 0.05; rings[i].scale.setScalar(Math.max(0.01, k)) }); rocks.send(); grass.send()
        const far = part(t, GO + 0.3, DONE + 0.3) * line.long; surf.shown(far); shelf.shown(far + 0.05)
        // Straight from the sea into somebody's garden.
        LOTS.forEach(({ s, from, near, way, at, i }) => {
          const k = ramp(t, at - 1.8, at - 0.25), back = ramp(t, at + 0.35, at + 2.6), on = part(t, at - 0.25, at + 0.05), shown = t > at - 1.8 && back < 1 ? 1 : 0, dir = turnTo(way); p.lerpVectors(from, near, k); if (back > 0) p.lerpVectors(near, from, back); p.y = 0.015 * Math.sin(t * 6 + i)
          const grow = pop(part(t, at - 1.85, at - 1.5)) * (1 - ramp(back, 0.85, 1)); hulls.put(i, p, q.setFromAxisAngle(UP, dir + Math.PI * ramp(back, 0, 0.18)), shown * grow)
          v.copy(p).setY(0.08); if (t > at - 0.25) { v.lerpVectors(near, s.p, on); v.y = lerp(0.08, TOP, on) + 0.3 * hop(on, 0, 1) } red.put(i, v, q.setFromAxisAngle(UP, lerp(dir, OUT - 0.15 + 0.3 * dice(i, 4), on) + 0.0), t > at - 1.8 ? (t < at - 0.25 ? grow : size.set(1 + 0.2 * boing(t, at + 0.05, 24), 1 - 0.3 * boing(t, at + 0.05, 24), 1)) : 0)
          const o = owners[i % 4], n = Math.floor(i / 4), nod = 0.03 * Math.abs(Math.sin(t * 8 + i)); p.copy(s.p); p.x += 0.02; p.z += 0.17; p.y = TOP - 0.03 + nod; o.put(n, p, q.setFromAxisAngle(UP, OUT + 0.3 * Math.sin(t * 5 + i)), 0.4 * pop(part(t, at + 0.1, at + 0.4)))
        }); red.send(); hulls.send(); owners.forEach((o) => o.send())
        for (let i = 0; i < 34; i++) { const s = woods[i]; pines.put(i, s ? p.copy(s.p).setY(0.1) : p.set(0, 0, 0), q.setFromAxisAngle(UP, i * 2), s ? (0.75 + 0.4 * dice(i, 6)) * pop(part(t, s.at + 1.2, s.at + 2.4)) : 0) } pines.send()
        flags.forEach(({ g, l }) => { const k = pop(part(t, l.at + 0.6, l.at + 1.1)); g.parent!.visible = k > 0.01; g.parent!.scale.setScalar(Math.max(0.01, k)) })
        // On the sea, on a rock, on the run, and on a rock again.
        const k = going(t), up = lerp(0, 0.17, pop(part(t, UP1, UP1 + 0.7))) * (1 - ramp(t, FLEE - 0.05, FLEE + 0.35)) + 0.17 * pop(part(t, MINE, MINE + 0.7)), see = boing(t, UP1 + 0.3, 7, 1.1) * 0.35 * (1 - ramp(t, FLEE - 0.3, FLEE)) + boing(t, MINE + 0.3, 9, 2) * 0.22, afloat = up < 0.02 ? 1 : 0
        boat.position.copy(course.getPointAt(k)); boat.position.y = up + 0.012 * Math.sin(t * 2.2) * afloat; const dir = course.getTangentAt(Math.min(0.999, Math.max(0.001, k))), side = turnTo(heading(name.put, V(1, 0))); boat.rotation.set(0, k > 0 && k < 1 ? lerp(side, turnTo(dir) + (turnTo(dir) - side > Math.PI ? -Math.PI * 2 : turnTo(dir) - side < -Math.PI ? Math.PI * 2 : 0), hold(k, 0, 0.08, 0.86, 1)) : side, see + 0.1 * hold(k, 0.02, 0.15, 0.8, 1), 'YXZ')
        const run = hold(t, FLEE - 0.4, FLEE - 0.1, THERE + 0.1, THERE + 0.4), look = 0.9 * Math.sin((t - UP1 - 1) * 5) * hold(t, UP1 + 0.6, UP1 + 0.8, GO, GO + 0.4) + 0.7 * Math.sin(t * 3) * hold(t, 6, 7, FLEE - 0.5, FLEE - 0.3)
        angler.rotation.y = lerp(0.0, Math.PI / 2, run) + look + 1.25 * ramp(t, NEXT + 0.6, NEXT + 0.85) ; angler.rotation.x = -0.12 * hold(t, MINE + 0.9, MINE + 1.3, NEXT, NEXT + 0.2)
        rodArm.rotation.x = lerp(-1.9, -2.7, run) + 0.05 * Math.sin(t * 2) - 0.5 * hold(t, UP1, UP1 + 0.1, UP1 + 0.5, UP1 + 0.9); arm.rotation.x = -0.8 + 0.4 * run; boat.updateMatrixWorld(true)
        const tip = root.worldToLocal(rod.localToWorld(V(0, -0.62, 0))), water = t < UP1 + 0.2 || (t > MINE + 0.9 && t < END); float.visible = thread.visible = water; float.position.set(tip.x, 0.01 + 0.012 * Math.sin(t * 5), tip.z); thread.position.set(tip.x, 0.02, tip.z); thread.scale.set(1, Math.max(0.01, tip.y - 0.02), 1)
        const n = pop(part(t, NEXT, NEXT + 0.7)); pal.visible = t > NEXT; pal.position.copy(D[1]).setY(lerp(-0.6, 0.045, n)); pal.rotation.y = OUT - 0.75; hello.rotation.x = -0.6 - 2.2 * ramp(t, NEXT + 0.5, NEXT + 0.8); hello.rotation.z = 0.5 * Math.sin(t * 10) * ramp(t, NEXT + 0.5, NEXT + 0.8)
      },
    }
  },
})

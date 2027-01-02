import * as T from 'three'
import { hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, pen } from '@/engine/stagecraft'
import { doll, face, limb, rowboat } from '../../shared'
import { ground } from '../ground'
import { clear, county, floor as land, nameOn, repaint, seen } from '../stage'

export const title = 'Just follow the orange'
const YAW = 20, ORANGE = '#f07a1c', MID: [number, number] = [3.5, 4]

export default defineFinale({
  text: 'The Sörmlandsleden is about 1,000 kilometres of footpath through this part of Sweden, and much of the work is done by volunteers. You cannot get lost: just follow the orange rings, painted round trees and posts.',
  source: 'https://sv.wikipedia.org/wiki/S%C3%B6rmlandsleden',

  // Volunteers lay a footpath of planks from the lake Yngaren past Nyköping to the pier in Trosa, and one of them paints an orange ring round everything that stands up. One of the posts has a beak.
  show(stage) {
    const { kit, root, sound, sparks } = stage, END = 19.4, LAY = 2.7, DONE = 10.2, RING = 12.7, FLY = 13.9, WALK = 13.6
    clear(stage, 6, 4, 9)
    // The deck lies a little above the grass, and on the pier in Trosa.
    const T0 = ground().spot('trosa'), PIER = [[0.1, 0.26], [0.79, 1.31]].map(([x, z]): [number, number] => [T0.x + x, T0.z + z]), top = (x: number, z: number) => (Math.hypot(x - T0.x - 0.34, z - T0.z - 0.42) < 1.24 ? 0.15 : land(x, z) + 0.06), name = nameOn(stage, { at: MID, wide: 14.2, yaw: YAW, on: top }), { strokes, put, size, flat } = name, SX = Math.sin((YAW * Math.PI) / 180), SZ = Math.cos((YAW * Math.PI) / 180)
    // ---------- planks, posts and the way out from the shore ----------
    const crews = [0, 1, 2, 3].map((k) => { const mine = strokes.filter((s) => Math.floor(s.letter / 3) === k), p = pen(mine, 0.5); return { mine, p, i: k } })
    type Plank = { at: T.Vector3; q: T.Quaternion; when: number; slim?: boolean }
    const planks: Plank[] = [], posts: { at: T.Vector3; when: number }[] = [], yawed = (x: number, y: number) => new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(y, x) + (YAW * Math.PI) / 180), go = (k: number) => lerp(LAY, DONE, k), post = (x: number, y: number, when: number) => { const at = put(x, y); if (posts.every((o) => o.at.distanceTo(at) > 0.3)) posts.push({ at, when }) }
    for (const { mine, p } of crews) mine.forEach((s, i) => dots([s], 0.06).forEach((d, k, all) => {
      const f = (k + 0.5) / all.length, when = go((p.starts[i] + f * s.long) / p.long), w = s.way(f), o = 0.115; planks.push({ at: put(d.x, d.y), q: yawed(w.x, w.y), when }); if (k % 13 === 6 || all.length < 4) post(d.x - w.y * o, d.y + w.x * o, when + 0.1)
    }))
    const first = strokes[0].at(0), pier = new T.CatmullRomCurve3([...[[-5.1, 2.7], [-5.2, 3.6], [-4.75, 4.5], [-4.3, 5.3]].map(([x, z]) => flat(x, z)), V(first.x, first.y)]), N = Math.round(pier.getLength() / 0.06)
    for (let i = 0; i < N; i++) { const k = (i + 0.5) / N, v = pier.getPointAt(k), w = pier.getTangentAt(k), when = k < 0.3 ? 0 : 0.3 + ((k - 0.3) / 0.7) * 2.1; planks.push({ at: put(v.x, v.y), q: yawed(w.x, w.y), when, slim: true }); if (i % 11 === 2) post(v.x + w.y * 0.115, v.y - w.x * 0.115, when) }
    const last = strokes.filter((s) => s.letter === 11), bend = last[last.length - 1], A = bend.at(1)
    // After the last letter it goes on to the end of the world: that is where it happens.
    const out0 = new T.CatmullRomCurve3([V(A.x, A.y), flat(10.85, 2.5), flat(11.2, 2.45), ...PIER.map((p) => flat(...p))], false, 'centripetal'), M = Math.round(out0.getLength() / 0.055), lead = Array.from({ length: M + 1 }, (_, i) => out0.getPointAt(i / M)), tip = lead[M]; lead.slice(1).forEach((v, i) => { const w = out0.getTangentAt((i + 1) / M); planks.push({ at: put(v.x, v.y), q: yawed(w.x, w.y), when: DONE + 0.05 + i * 0.03, slim: true }) })
    const deck = crowd(root, new T.BoxGeometry(0.055 * size, 0.028, 0.19 * size), planks.length), legs = crowd(root, new T.CylinderGeometry(0.03, 0.03, 0.5, 7).translate(0, 0.02, 0), posts.length + 2), rings = crowd(root, new T.CylinderGeometry(0.036, 0.036, 0.07, 9).translate(0, 0.2, 0), posts.length + 1)
    deck.mesh.material = new T.MeshStandardMaterial({ roughness: 0.9 }); legs.mesh.material = new T.MeshStandardMaterial({ roughness: 0.9 }); rings.mesh.material = new T.MeshStandardMaterial({ color: ORANGE, roughness: 0.6 }); deck.mesh.castShadow = true
    // The wet earth beside it, or nobody could read this among so many fields.
    const mud = new T.MeshStandardMaterial({ color: '#4a3626', roughness: 1 }), beds = crews.map(({ mine, p }) => ({ p, b: band(root, mine, p.starts, mud, { half: 0.135, put: (x, y) => { const v = put(x, y); return v.setY(v.y - 0.035) } }) }))
    planks.forEach((_, i) => deck.tint(i, ['#fff3d2', '#f8e4b8', '#fffbe8'][i % 3]))
    const own0 = pier.getPointAt(0.2), own = V(own0.x + 0.2, own0.y - 0.02), E1 = V(tip.x - 0.17, tip.y - 0.03), E2 = V(tip.x + 0.13, tip.y - 0.13)

    // What stands in the way makes room.
    const line = [...planks], s0 = put(own.x, own.y), gone = (x: number, z: number) => (Math.hypot(x - s0.x - SX * 1.1, z - s0.z - SZ * 1.1) < 1.15 || line.some((k) => k.when < 2.5 && Math.hypot(k.at.x - x, k.at.z - z) < 0.3) ? 0 : name.blocks(x, z, 0.32) ? 2.4 : line.some((k) => k.when > DONE && Math.hypot(k.at.x - x, k.at.z - z) < 0.36) ? DONE - 0.5 : -1), clock = repaint(stage, 'trail', {}, {}, gone, 0.4)
    // He does not leave out the trees, nor the tower of the castle in Nyköping.
    const marks = county(stage).trees.flatMap(([x, z]) => { let far = 0.55, when = 0; for (const k of line) { const d = Math.hypot(k.at.x - x, k.at.z - z); if (d < far) { far = d; when = k.when } } return far < 0.55 && gone(x, z) < 0 ? [{ at: V(x, land(x, z) + 0.06, z), when: when + 0.2 }] : [] }), hoops = crowd(root, new T.CylinderGeometry(0.034, 0.034, 0.04, 9), marks.length || 1, new T.MeshStandardMaterial({ color: ORANGE, roughness: 0.6 }))
    const N0 = ground().spot('nykoping'), belt = kit.live(root, N0.x - 0.16, N0.y + 0.13, N0.z); kit.disk(belt, ORANGE, 0.158, 0.06)

    // ---------- people ----------
    const S = 0.62, layers = crews.map((_, i) => { const c = ['#3f6f9a', '#c8553c', '#4f8a5a', '#8a5f9a'][i], d = doll(kit, root, c, { hat: i % 2 ? '#efe2bd' : undefined, hair: ['#d8a85a', '#6d4630', '#3a2f2a', '#c9c2b6'][i] }), pack = kit.live(d, 0, 0.3, -0.16); for (let k = 0; k < 4; k++) kit.box(pack, '#e6c88f', 0.3, 0.028, 0.06, 0, k * 0.034, 0); const arms = [-1, 1].map((s) => limb(kit, d, c, s)); d.scale.setScalar(S); return { d, arms } })
    const painter = doll(kit, root, '#e9e2d0', { hat: ORANGE, hair: '#b9b2a6', trousers: '#4a5f7a' }), brush = limb(kit, painter, '#e9e2d0', 1), other = limb(kit, painter, '#e9e2d0', -1), can = kit.live(other, -0.02, -0.29, 0.02); painter.scale.setScalar(S); kit.ball(painter, '#d8d2c4', 0.05, 0, 0.39, 0.06, 0.05, 0.035)
    kit.disk(can, '#8d969c', 0.045, 0.08); kit.disk(can, ORANGE, 0.038, 0.008, 0, 0.078, 0); kit.rod(brush, '#8a6a4c', [0.02, -0.18, 0], [0.02, -0.3, 0.0], 0.01); kit.box(brush, ORANGE, 0.03, 0.05, 0.02, 0.02, -0.35, 0)
    const boat = rowboat(kit, root, '#c8553c', 0.78); boat.rotation.y = (YAW * Math.PI) / 180
    const hikers = (['#d9573c', '#3f78b5', '#5f9a6a', '#8a6fb0', '#e0a83a'] as const).map((c, i) => { const d = doll(kit, root, c, { hair: ['#e8cf80', '#5a3a2a', '#c98a3a', '#3a2f2a', '#e8cf80'][i], hat: i === 0 ? '#efe2bd' : undefined }), sack = kit.live(d); kit.box(sack, ['#4f6f4a', '#c8553c', '#33507a', '#a8763a', '#c8553c'][i], 0.16, 0.2, 0.1, 0, 0.17, -0.12); kit.disk(sack, '#7fae8a', 0.035, 0.2, -0.1, 0.4, -0.12).rotation.z = -Math.PI / 2; const arms = [-1, 1].map((s) => limb(kit, d, c, s)); return { d, arms, i, size: S * (i === 4 ? 0.72 : i === 3 ? 0.85 : 1) } })
    const map = kit.live(hikers[0].d, 0, 0.27, 0.2); kit.box(map, '#fbf6e8', 0.2, 0.14, 0.006).rotation.x = -0.5; kit.box(map, ORANGE, 0.12, 0.012, 0.01, 0, 0.07, -0.02).rotation.x = -0.5

    // The heron: as grey, as thin and as still as a post.
    const heron = kit.live(root), GREY = '#9aa4ae', body = kit.live(heron, 0, 0.3, 0); for (const s of [-1, 1]) kit.rod(heron, '#6f6a5a', [0, -0.12, s * 0.018], [0, 0.27, s * 0.018], 0.008)
    kit.ball(body, GREY, 0.115, -0.03, 0.02, 0, 0.06, 0.055); kit.ball(body, '#4a5460', 0.07, -0.11, 0.0, 0, 0.03, 0.04); const neck = kit.live(body, 0.06, 0.04, 0); kit.rod(neck, '#e6e8e8', [0, 0, 0], [0.01, 0.26, 0], 0.02); kit.ball(neck, '#eef0f0', 0.038, 0.02, 0.28, 0, 0.03, 0.028); kit.cone(neck, '#e8a83a', 0.014, 0.13, 0.05, 0.28, 0, 6).rotation.z = -Math.PI / 2; kit.rod(neck, '#2b3340', [0.02, 0.305, 0], [-0.09, 0.3, 0], 0.009); for (const s of [-1, 1]) kit.ball(neck, '#1d1a1c', 0.007, 0.042, 0.288, s * 0.024)
    const collar = kit.live(neck, 0.004, 0.1, 0); kit.disk(collar, ORANGE, 0.029, 0.075); const wings = [-1, 1].map((s) => { const w = kit.live(body, 0, 0.05, s * 0.03); kit.ball(w, GREY, 0.08, -0.03, 0, s * 0.15, 0.012, 0.16); kit.ball(w, '#3f4854', 0.05, -0.05, -0.003, s * 0.28, 0.01, 0.07); return w })
    const H0 = put(E2.x, E2.y).setY(0), H1 = put(tip.x + 0.98, tip.y - 0.3).setY(-0.02), ripples = Array.from({ length: 6 }, () => { const r = kit.ring(kit.live(root), kit.glass('#ffffff', 0.7), 0.16, 0.012); r.rotation.x = Math.PI / 2; return r.parent! })

    const low = (v: T.Vector3) => { put(v.x, v.y, 0, p); return p.setY(p.y - 0.1) }, upright = new T.Quaternion(), p = V(), a = V(), b = V(), w = V(), turn = (d: T.Object3D, x: number, y: number) => { const u = put(x, y, 0, b).sub(put(0, 0, 0, a)); face(d, u.x, u.z) }, edge = put(tip.x, tip.y), out = H1
    // The path of the walkers: down the bow of the last D and out along the pier.
    const track = new T.CatmullRomCurve3([...Array.from({ length: 9 }, (_, i) => { const v = bend.at(0.8 + (i / 8) * 0.18); return put(v.x, v.y) }), ...lead.filter((_, i) => i % 5 === 2).map((v) => put(v.x, v.y)), edge], false, 'centripetal'), LONG = track.getLength(), SPEED = 0.95, swims = [[0.66, 0.02], [0.62, -0.3], [0.36, 0.0], [0.38, -0.36], [0.2, -0.2]].map(([x, y]) => put(tip.x + x, tip.y + y)), drop = (i: number) => WALK + 1.75 + i * 0.36
    const wide = { turn: YAW - 8, pitch: 46, near: 0.42, target: [MID[0] + 0.1, 0, MID[1] + 0.1] as [number, number, number] }, close = put(tip.x + 0.22, tip.y - 0.05), start = put(own.x + 0.2, own.y)
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.16, 14, (i) => sound.note([62, 65, 64, 67][i % 4], { voice: 'wood', dur: 0.05, vol: 0.12 })), [1.1, () => sound.hiss({ from: 900, to: 500, dur: 0.35, vol: 0.08 })], [1.6, () => sound.hiss({ from: 900, to: 500, dur: 0.35, vol: 0.08 })],
        // Every plank is a note on a very long xylophone.
        ...beat(LAY, 0.125, Math.floor((DONE - LAY) / 0.125), (i) => sound.note([60, 64, 67, 72, 71, 67, 64, 67, 62, 65, 69, 74, 72, 69, 65, 69][i % 16] + (i > 40 ? 5 : 0), { voice: 'wood', dur: 0.12, vol: i % 4 ? 0.07 : 0.11 })), ...beat(LAY, 1, 7, (i) => sound.note([48, 50, 48, 55, 53, 50, 55][i], { voice: 'organ', dur: 0.9, vol: 0.05 })),
        chord(sound, DONE + 0.2, [48, 60, 64, 67, 72], { dur: 1.6 }), [12, () => sound.hiss({ from: 900, to: 500, dur: 0.3, vol: 0.09 })], [RING, () => sound.hiss({ from: 700, to: 1200, dur: 0.4, vol: 0.09 })], [RING + 0.7, () => sound.glide(420, 300, { dur: 0.25, vol: 0.09, type: 'sawtooth' })],
        [FLY, () => { sound.glide(380, 240, { dur: 0.35, vol: 0.09, type: 'sawtooth' }); for (let i = 0; i < 5; i++) sound.hiss({ from: 500, to: 250, dur: 0.12, vol: 0.12, delay: i * 0.17 }) }], ...beat(WALK + 0.3, 0.22, 13, (i) => sound.note(i % 2 ? 55 : 60, { voice: 'wood', dur: 0.06, vol: 0.09 })),
        ...hikers.map(({ i }): Cue => [drop(i) + 0.3, () => { sound.hiss({ from: 1800, to: 300, dur: 0.5, vol: 0.16 }); sound.glide(520 - i * 50, 130, { dur: 0.2, vol: 0.09 }); sparks.burst(swims[i].clone().setY(0.05), { n: 16, colors: ['#ffffff', '#cdeef7', '#8fd0de'], up: 1.7, speed: 0.7, size: 0.035 }) }]),
        [drop(4) + 0.9, () => sound.glide(420, 300, { dur: 0.3, vol: 0.08, type: 'sawtooth' })], chord(sound, END - 1.7, [48, 55, 60, 64, 67, 72], { dur: 1.7 }),
      ],
      shots: seen([
        { at: 0, turn: YAW - 4, pitch: 20, near: 0.085, target: [start.x, start.y + 0.25, start.z] }, { at: 1.9, turn: YAW - 8, pitch: 20, near: 0.085, target: [start.x, start.y + 0.25, start.z] }, { at: 4.4, ...wide }, { at: DONE + 1, ...wide }, { at: 11.9, turn: YAW - 2, pitch: 17, near: 0.078, target: [close.x, 0.3, close.z] }, { at: 17.2, turn: YAW - 8, pitch: 20, near: 0.085, target: [close.x, 0.24, close.z] }, { at: END - 0.8, ...wide, near: 0.43, target: [MID[0] + 0.5, 0, MID[1] + 0.1] },
      ]),
      light: (t) => ({ night: 0, sky: ['#7fb8e8', '#fdf3d8'], sun: '#fff0c8', much: 0.8 * hold(t, 0, 1, END - 0.6, END) }),
      play(t) {
        clock.value = t
        planks.forEach((k, i) => { const u = part(t, k.when, k.when + 0.22); deck.put(i, p.copy(k.at).setY(k.at.y + 0.45 * (1 - u) ** 2 - 0.02), k.q, u > 0 ? w.set(1, 1, k.slim ? 0.62 : 1).multiplyScalar(0.6 + 0.4 * u) : 0) }); deck.send(); beds.forEach(({ p: l, b: m }) => m.shown(part(t, LAY, DONE) * l.long))
        posts.forEach((o, i) => { const u = pop(part(t, o.when, o.when + 0.25)); legs.put(i, p.copy(o.at).setY(o.at.y - 0.13 + 0.02 * u), upright, t > o.when ? u : 0); rings.put(i, p.copy(o.at).setY(o.at.y - 0.1), upright, t > o.when + 0.3 ? pop(part(t, o.when + 0.3, o.when + 0.5)) : 0) })
        legs.put(posts.length, low(own), upright, 1); legs.put(posts.length + 1, low(E1), upright, part(t, DONE + 0.5, DONE + 0.7)); legs.send()
        const shown = t < 5 ? part(t, 1, 1.9) : part(t, 11.6, 12.2), at = t < 5 ? own : E1; low(at), p.y += 0.2 * (1 - shown); rings.put(posts.length, p, upright, shown > 0 ? w.set(1, Math.max(0.01, shown), 1) : 0); rings.send()
        marks.forEach(({ at, when }, i) => hoops.put(i, at, upright, t > when ? pop(part(t, when, when + 0.25)) : 0)); hoops.send(); belt.visible = t > 4.2; belt.scale.setScalar(Math.max(0.01, pop(part(t, 4.2, 4.6))))
        // They run on what they have just put down.
        layers.forEach(({ d, arms }, i) => {
          const { p: line } = crews[i], k = part(t, LAY, DONE), far = k * line.long, run = k > 0 && k < 1; line.at(Math.max(0, far - 0.05), w); put(w.x, w.y, 0, d.position); d.position.y += w.z * 0.9 + (run ? 0.03 * Math.abs(Math.sin(t * 16 + i)) : 0); line.way(far, 0.12, w); if (k < 1) turn(d, w.x, w.y); else face(d, SX, SZ)
          if (i === 0 && t < LAY) { const u = part(t, 0.3, 2.4), v = 0.3 + 0.7 * u; pier.getPointAt(v, p); put(p.x, p.y, 0, d.position); d.position.y += (u < 1 ? 0.03 * Math.abs(Math.sin(t * 14)) : 0); pier.getTangentAt(v, w); turn(d, w.x, w.y) }
          if (i === 3 && t > DONE + 0.7) { const v = bend.at(lerp(1, 0.36, part(t, DONE + 0.7, DONE + 1.6))), was = t < DONE + 1.6; put(v.x, v.y, 0, d.position); if (was) turn(d, 0.3, 1); else face(d, SX, SZ) } // makes room
          d.visible = i === 0 || t > LAY - 0.4; d.rotation.z = run ? 0.08 * Math.sin(t * 16 + i) : 0; if (k >= 1) d.position.y += 0.1 * hop(t, DONE + 0.2 + i * 0.1, DONE + 0.55 + i * 0.1); arms.forEach((o, s) => { o.rotation.x = k >= 1 ? -2.8 * hold(t, DONE + 0.2, DONE + 0.4, DONE + 1.2, DONE + 1.6) : -1.2 + 0.6 * Math.sin(t * 16 + s * 3) })
        })
        // The painter does not look up from his work.
        const late = t > 5, spot = late ? E1 : own, next = ramp(t, 12.15, 12.6), back = ramp(t, FLY + 0.2, FLY + 1.4), bx = late ? lerp(lerp(E1.x - 0.04, E2.x - 0.12, next), E1.x - 0.1, back) : own.x + 0.3, by = late ? lerp(E1.y - 0.17, E2.y - 0.15, next) - 0.05 * back : own.y - 0.06; painter.visible = t < 4.6 || t > 10.6; boat.visible = t > 10.6
        put(bx, by, 0, boat.position); if (late) boat.position.y = 0.03 + 0.008 * Math.sin(t * 2.4); else boat.position.y -= 0.1; boat.rotation.x = 0.03 * Math.sin(t * 2.1); painter.position.copy(boat.position); painter.position.y += 0.05; if (late) next < 0.5 ? turn(painter, spot.x - bx - 0.04, spot.y - by) : turn(painter, E2.x - bx - 0.03, E2.y - by); else turn(painter, -0.3, 0.02)
        const dab = hold(t, 0.8, 1, 1.9, 2.1) + hold(t, 11.4, 11.6, 12.1, 12.3) + hold(t, RING - 0.1, RING + 0.05, RING + 0.6, RING + 0.8); brush.rotation.set(-0.3 - 1.45 * Math.min(1, dab), 0, 0.3 * Math.sin(t * 11) * Math.min(1, dab)); other.rotation.x = -0.25
        const puzzled = hold(t, FLY + 0.1, FLY + 0.3, drop(4) + 1, drop(4) + 1.3); if (puzzled > 0.4) turn(painter, 0.7, -0.35); if (puzzled > 0) other.rotation.x = -0.25; brush.rotation.x -= 1.2 * puzzled * (t > 15 ? 1 : 0.6)
        // The heron puts up with it, and then it has had enough.
        const paint = part(t, RING, RING + 0.5), f = part(t, FLY, FLY + 1.1), fly = f > 0 && f < 1; heron.visible = t > 10; heron.position.lerpVectors(H0, H1, ramp(f, 0, 1)); heron.position.y += (t < FLY ? 0.1 : lerp(0.1, 0.1, f)) + 0.42 * hop(f, 0, 1); const s = fly ? 1.12 : 1; heron.scale.setScalar(1.12 * s / s)
        turn(heron, 1, 0); heron.rotation.y += -Math.PI / 2 + (t < RING + 0.55 ? 0 : 0); if (fly) { turn(heron, 0.85, -0.17); heron.rotation.y -= Math.PI / 2 }; if (f >= 1) { turn(heron, -0.35, 0.7); heron.rotation.y -= Math.PI / 2 }
        collar.visible = paint > 0; collar.scale.y = Math.max(0.01, paint); const stare = hold(t, RING + 0.6, RING + 0.75, FLY - 0.05, FLY); neck.rotation.y = stare * 1.9; neck.rotation.z = fly ? -0.9 * hold(f, 0, 0.2, 0.8, 1) : 0; body.rotation.z = fly ? 0.1 : 0; wings.forEach((o, i) => { o.scale.setScalar(fly ? 1 : 0.42); o.rotation.x = (i ? -1 : 1) * (fly ? Math.sin(t * 19) * 0.75 : 0.9); o.rotation.y = 0 }); body.position.y = 0.3
        // And they follow the orange.
        hikers.forEach(({ d, arms, i, size: k }) => {
          const go = (t - WALK) * SPEED - i * 0.36 * SPEED + (LONG - 1.75 * SPEED), u = Math.min(LONG, go), fell = part(t, drop(i), drop(i) + 0.42); d.visible = t > 10.5; d.scale.setScalar(k)
          if (fell <= 0) { const v = Math.max(0, Math.min(1, u / LONG)); track.getPointAt(v, d.position); d.visible &&= u > 0; track.getTangentAt(v, w); d.position.y += 0.03 * Math.abs(Math.sin(t * 13 + i)); face(d, w.x, w.z); d.rotation.x = 0; d.rotation.z = 0.07 * Math.sin(t * 13 + i) } else {
            d.position.lerpVectors(edge, swims[i], fell); const float = t > drop(i) + 0.42 ? 1 : 0; d.position.y = fell < 1 ? 0.15 + 0.16 * hop(fell, 0, 0.9) - 0.32 * fell ** 3 : -0.17 * (k / S) * 1.0 + 0.018 * Math.sin(t * 4 + i) - 0.12 * hop(t, drop(i) + 0.42, drop(i) + 0.9); d.rotation.x = 0; d.rotation.z = float * 0.05 * Math.sin(t * 5 + i * 2); face(d, out.x - d.position.x, out.z - d.position.z) }
          const on = fell >= 1; arms.forEach((o, s) => { o.rotation.x = on ? -1.3 + 0.5 * Math.sin(t * 6 + s * 3 + i) : fell > 0 ? -2.6 : i ? 0.5 * Math.sin(t * 13 + s * 3) : -1.1 })
        })
        ripples.forEach((r, i) => { const h = i < 5 ? drop(i) + 0.42 : FLY + 1.05, u = part(t, h, h + 1.6); r.visible = u > 0 && u < 1; r.position.copy(i < 5 ? swims[i] : H1).setY(0.02); r.scale.set(0.5 + 1.8 * u, 1, 0.5 + 1.8 * u) })
      },
    }
  },
})

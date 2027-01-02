import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, follow, mould, onLand } from '@/engine/stagecraft'
import { doll, home, limb } from '../shared'
import { nearest } from '../land'
import { ground } from './ground'
import { kirunaChurch, trailers } from './models'
import { HOUSE, county, floor, hush, lay, reach, repaint, spread, track } from './stage'

const AT: [number, number] = [-0.2, 1.7], WIDE = 11.6

export default defineFinale({
  text: 'In 2001 the people of Sweden were asked for their favourite building from before 1950. They could have taken a castle or a cathedral. They chose the wooden church of Kiruna, which borrows its shape from the huts of the Sámi and the stave churches of Norway.',
  source: 'https://en.wikipedia.org/wiki/Kiruna_Church',

  // The man with the joystick puts it down for a cup of coffee, and a girl picks it up. The real church leaves the real Kiruna and drives down the E10, and it rings. If a church can do that, so can everybody else: every house in the county gets up on wheels, they all drive off at once, and where they stop they are the name. The bell tower was forgotten. It comes after, on foot, and has to jump the fence.
  show(stage) {
    const { kit, root, sound, sparks, doors } = stage, GO = 2.5, LIFT = 5.3, DRIVE = 5.75, DONE = 8.7, HOME = 10.8, END = 14.8, SC = 0.66
    hush(stage); const land = ground(), S0 = land.spot('kiruna'); for (const d of doors) away(root, d.group); for (const id of ['market', 'mirror']) away(root, stage.target(id))
    const up = (x: number, z: number) => floor(x, z) + 0.05, name = onLand(stage, 'NORR\nBOTTEN', floor, { at: AT, wide: WIDE }), FACE = 0

    // ---------- the way there, into the O ----------
    const e10 = land.way('e10'), along = (w: typeof e10, a: number, b: number) => { const n = Math.round(Math.abs(b - a) / 0.1); return Array.from({ length: n + 1 }, (_, i) => { const p = w.at(lerp(a, b, i / n)); return V(p.x, Math.max(p.y + 0.045, floor(p.x, p.z) + 0.04), p.z) }) }
    const O = name.strokes.filter((s) => s.letter === 6).flatMap((s) => [0, 0.25, 0.5, 0.75, 1].map((k) => s.at(k))), mean = (f: (p: T.Vector2) => number) => (Math.min(...O.map(f)) + Math.max(...O.map(f))) / 2, C = name.put(mean((p) => p.x), mean((p) => p.y)), REST = V(C.x - 0.12, 0, C.z - 0.02), REST2 = V(C.x + 0.36, 0, C.z + 0.06); for (const p of [REST, REST2]) p.y = up(p.x, p.z)
    const START = V(S0.x - 0.05, S0.y + 0.03, S0.z + 0.3), on = nearest(e10, { x: -0.5, z: -7.2 }), off = nearest(e10, { x: 0.4, z: -2.4 }), smooth = (p: T.Vector3[]) => { let q = p; for (let n = 0; n < 5; n++) q = q.map((v, i) => (i && i < q.length - 1 ? V().addVectors(q[i - 1], q[i + 1]).multiplyScalar(0.25).addScaledVector(v, 0.5) : v)); return q }
    const road = along(e10, on, off), r0 = road[0], r1 = road[road.length - 1], start = lay([[START.x, START.z], [START.x + 0.7, START.z], [r0.x, r0.z]], up), way = (to: T.Vector3) => track(smooth([...start, ...road.slice(1), ...lay([[r1.x, r1.z], [lerp(r1.x, to.x, 0.5) + 0.3, lerp(r1.z, to.z, 0.45)], [to.x, to.z]], up).slice(1)])), A = way(REST), B = way(REST2)
    const farA = (t: number) => A.long * ramp(t, GO, DONE - 0.5) ** 1.15, farB = (t: number) => B.long * part(t, 4, HOME) ** 1.05, when = (d: number) => { let lo = 0, hi = END; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (farA(m) < d) lo = m; else hi = m } return lo }

    // ---------- everybody else ----------
    const seats = dots(name.strokes, 0.158), homes = land.homes, taken = homes.map(() => 0)
    // Each seat gets a house from as near as there is one to spare.
    const movers = seats.map((d, i) => {
      const to = name.put(d.x, d.y); let best = 0, far = 1e9; homes.forEach((h, k) => { const e = Math.hypot(h.x - to.x, h.z - to.z) + taken[k] * 5; if (e < far) { far = e; best = k } }); const h = homes[best], n = taken[best]++
      const from = V(h.x + 0.1 * n, 0, h.z + 0.1 * n), side = (dice(i, 1) - 0.5) * 0.3 * Math.hypot(to.x - from.x, to.z - from.z), ways = Array.from({ length: 25 }, (_, k) => { const f = k / 24, b = 4 * f * (1 - f) * side, l = Math.hypot(to.x - from.x, to.z - from.z) || 1, x = lerp(from.x, to.x, f) - ((to.z - from.z) / l) * b, z = lerp(from.z, to.z, f) + ((to.x - from.x) / l) * b; return V(x, floor(x, z), z) })
      let turn = Math.atan2(Math.cos(d.turn), -Math.sin(d.turn)); if (Math.cos(turn) < -0.01) turn += Math.PI
      return { ways, turn, was: h.turn, i, n, w: V() }
    })
    const village = crowd(root, mould((g) => { home(kit, g, 'falu', 0, 0, { w: 0.24, d: 0.33, h: 0.17, y: 0.05, i: 0 }); kit.box(g, '#e8b63e', 0.2, 0.025, 0.36, 0, 0.035, 0); for (const x of [-0.09, 0.09]) for (const z of [-0.12, 0, 0.12]) kit.disk(g, '#23222a', 0.03, 0.03, x, 0.03, z, 0.03, 8).rotation.z = Math.PI / 2 }), movers.length); village.mesh.castShadow = village.mesh.receiveShadow = true; movers.forEach((_, i) => village.tint(i, new T.Color('#ffffff').multiplyScalar(0.86 + 0.24 * dice(i, 4))))

    // Whoever stands in the way jumps aside.
    const map = county(stage), clock = { value: 0 }, close = reach([...A.pts.filter((_, i) => i % 3 === 0).map((p, i): [number, number, number] => [p.x, p.z, when(A.far[i * 3])]), ...spread(name.strokes, name.put, () => DONE - 1)], 0.8)
    repaint(stage, map, clock, {}, { gone: map.aside((x, z, kind) => { if (kind === HOUSE) return LIFT; const { far, at } = close(x, z), low = close(x, z - 0.42); return far < 0.4 ? Math.max(0, at - 0.8) : low.far < 0.26 ? DONE - 1.6 : -1 }) })

    // ---------- the church on its wheels, and the tower ----------
    const rig = kit.live(root), church = kirunaChurch(kit, rig, 1), wheels = trailers(kit, rig); kit.box(wheels, '#f0b428', 0.3, 0.04, 0.34, 0.6, 0.1, 0); for (const z of [-0.15, 0.15]) kit.rod(wheels, '#d8362e', [0.73, 0.12, z], [0.73, 0.34, z], 0.016); kit.rod(wheels, '#d8362e', [0.73, 0.34, -0.15], [0.73, 0.34, 0.15], 0.016)
    const tower = kit.live(root), RED = '#94392c'; { const t = tower; const legs = kit.disk(t, RED, 0.21, 0.42, 0, 0.09, 0, 0.12, 4); legs.rotation.y = Math.PI / 4; const w = kit.disk(t, '#a2473a', 0.21, 0.12, 0, 0.5, 0, 0.12, 4); w.rotation.y = Math.PI / 4; kit.box(t, RED, 0.17, 0.12, 0.17, 0, 0.6, 0); for (const s of [-1, 1]) { kit.box(t, '#f8f4ea', 0.1, 0.07, 0.012, 0, 0.625, s * 0.086); kit.box(t, '#3a2a2c', 0.075, 0.055, 0.014, 0, 0.632, s * 0.088) } const r = kit.cone(t, '#a2473a', 0.18, 0.16, 0, 0.71, 0, 4); r.rotation.y = Math.PI / 4; kit.cone(t, '#4f8f7a', 0.035, 0.14, 0, 0.84, 0, 8); kit.ball(t, '#e8b63e', 0.018, 0, 0.99, 0) }
    const feet = [-1, 1].map((s) => { const f = kit.live(tower, 0, 0.1, s * 0.09); kit.box(f, '#5a221c', 0.07, 0.12, 0.07, 0, -0.09, 0); kit.box(f, '#2b2024', 0.13, 0.04, 0.08, 0.03, -0.1, 0); return f }), bell = kit.live(tower, 0, 0.685, 0.1); kit.cone(bell, '#e8b63e', 0.03, 0.055, 0, -0.06, 0, 8)
    const WAIT = V(S0.x - 0.25, S0.y + 0.03, S0.z + 0.42)

    // ---------- people ----------
    const man = kit.live(root), m0 = doll(kit, man, '#f2d21f', { hat: '#ffffff', trousers: '#2b3a5a' }), arms = [-1, 1].map((s) => limb(kit, m0, '#f2d21f', s)); kit.box(m0, '#e9ecee', 0.19, 0.025, 0.19, 0, 0.24, 0); man.scale.setScalar(0.62)
    const girl = kit.live(root), g0 = doll(kit, girl, '#d8402f', { trousers: '#2f5a86', scarf: '#f0b428', hair: '#e2c069' }), grip = [-1, 1].map((s) => limb(kit, g0, '#d8402f', s)); kit.ball(g0, '#ffffff', 0.036, 0, 0.55, -0.03); girl.scale.setScalar(0.46)
    const box = kit.live(root); kit.box(box, '#23222a', 0.2, 0.07, 0.12); kit.box(box, '#f0b428', 0.21, 0.02, 0.13, 0, 0.02, 0); const stick = kit.live(box, 0, 0.07, 0); kit.rod(stick, '#c9cdd0', [0, 0, 0], [0, 0.08, 0], 0.012); kit.ball(stick, '#e2392f', 0.03, 0, 0.095, 0); box.scale.setScalar(0.5)
    const cup = kit.live(root); kit.disk(cup, '#ffffff', 0.03, 0.055, 0, 0, 0, 0.036, 10); kit.disk(cup, '#5b3a26', 0.031, 0.004, 0, 0.054, 0, 0.031, 10); const HOST = V(START.x + 0.36, S0.y + 0.03, START.z + 0.62), lady = doll(kit, root, '#2f6fae', { scarf: '#ffffff', skirt: '#3a4660' }), give = limb(kit, lady, '#2f6fae', 1); lady.position.copy(HOST); lady.scale.setScalar(0.62); lady.rotation.y = 1.7
    // Along the way they come out and wave.
    const folk = land.homes.map((h) => { const c = reach(A.pts.filter((_, i) => i % 2 === 0).map((p, i): [number, number, number] => [p.x, p.z, A.far[i * 2]]), 1.4)(h.x, h.z); return { h, ...c } }).filter((o) => o.far > 0.42 && o.far < 1.3 && o.at > 1).map(({ h, at }) => { const p = A.at(at), d = V(p.x - h.x, 0, p.z - h.z).normalize(), x = h.x + d.x * 0.3, z = h.z + d.z * 0.3; return { p: V(x, floor(x, z), z), turn: Math.atan2(d.x, d.z), at: when(at) } }).filter((o) => o.at < DRIVE), wavers = ['#e8b63e', '#3f7a5c', '#d8402f'].map((c) => crowd(root, mould((g) => { const d = doll(kit, g, c, { trousers: '#2b2f3a' }); for (const s of [-1, 1]) limb(kit, d, c, s).rotation.x = -2.6 }), Math.max(1, Math.ceil(folk.length / 3))))

    const p = V(), w = V(), q = new T.Quaternion(), UP = V(0, 1, 0), mid: [number, number, number] = [AT[0], 0.3, AT[1] - 0.4], CLOSE: [number, number, number] = [START.x + 0.55, START.y + 0.22, START.z + 0.25], yard: [number, number, number] = [REST.x + 0.25, REST.y + 0.25, REST.z + 0.1]
    const PSALM = ['65:1 65:.5 65:.5 67:.5 64:.5 65:1', '69:1 69:.5 69:.5 70:.5 67:.5 69:1', '72:1 77:1 76:.5 74:.5 72:1', '70:1 69:1 67:2']
    const puff = (at: number, v: () => T.Vector3): Cue => [at, () => sparks.burst(v(), { n: 10, colors: ['#ffffff', '#dfeaf6'], up: 1, speed: 0.8, size: 0.05 })]
    return {
      seconds: END,
      cues: [
        [0.2, () => sound.tune(PSALM[0], { bpm: 96, voice: 'organ', vol: 0.05 })], [0.9, () => sound.tune('84:.5 88:.5', { bpm: 300, voice: 'glass', vol: 0.07 })], [GO - 0.35, () => sound.tune('84:.5 88:.5', { bpm: 320, voice: 'glass', vol: 0.09 })], [GO, () => { sound.glide(60, 240, { dur: 0.8, type: 'sawtooth', vol: 0.07 }); sound.hiss({ from: 400, to: 1800, dur: 0.6, vol: 0.16 }); sparks.burst(START, { n: 24, colors: ['#ffffff', '#dfeaf6'], up: 1.2, speed: 1.2 }) }],
        ...beat(GO + 0.15, 1.28, 5, (i) => { sound.tune(PSALM[i % 4], { bpm: 190, voice: 'organ', vol: 0.07 }); sound.tune(['53:1 57:1 60:1 57:1', '53:1 57:1 60:1 57:1', '57:1 60:1 53:1 60:1', '58:1 60:1 52:1 48:1'][i % 4], { bpm: 190, voice: 'wood', vol: 0.09 }) }), ...beat(GO + 0.2, 0.6, 10, () => sound.hiss({ from: 260, to: 180, dur: 0.6, vol: 0.11 })), ...[3.2, 4.1, 4.9, 5.6].map((t) => puff(t, () => A.at(farA(t)))),
        ...beat(4, 0.17, 40, (i) => sound.note(i % 2 ? 67 : 72, { voice: 'wood', dur: 0.05, vol: 0.05 })), ...beat(LIFT - 0.4, 0.4, 2, (i) => sound.note(i % 2 ? 65 : 72, { voice: 'bell', dur: 1.2, vol: 0.15 })), ...beat(LIFT, 0.05, 9, (i) => sound.note(52 + i * 2, { voice: 'wood', dur: 0.06, vol: 0.1 })), [DRIVE, () => sound.hiss({ from: 200, to: 700, dur: DONE - DRIVE, vol: 0.2 })], [DONE - 0.5, () => sound.hiss({ from: 2600, to: 500, dur: 0.5, vol: 0.17 })], [DONE, () => { for (const n of [36, 43, 48]) sound.note(n, { voice: 'wood', dur: 0.25, vol: 0.24 }) }], chord(sound, DONE, [53, 57, 60, 65], { dur: 1.6 }), [HOME - 0.45, () => sound.glide(240, 620, { dur: 0.3, type: 'triangle', vol: 0.08 })],
        [HOME, () => { sound.note(36, { voice: 'wood', dur: 0.2, vol: 0.25 }) }], ...beat(HOME + 0.5, 0.62, 6, (i) => sound.note(i % 2 ? 65 : 72, { voice: 'bell', dur: 1.5, vol: 0.14 })), chord(sound, HOME + 0.5, [41, 53, 57, 60, 65], { dur: 3 }),
      ],
      shots: [
        { at: 0, turn: 0, pitch: 25, near: 0.1, target: CLOSE }, { at: GO, turn: 0, pitch: 25, near: 0.1, target: CLOSE },
        ...follow((t) => A.at(farA(t)), GO + 0.7, LIFT - 0.2, (t) => ({ turn: 0, pitch: lerp(30, 40, part(t, GO, LIFT)), near: lerp(0.18, 0.3, part(t, GO, LIFT)), off: [0, 0, 0] })), { at: DRIVE + 0.9, turn: 0, pitch: 50, near: 0.5, target: mid }, { at: DONE + 0.7, turn: 0, pitch: 52, near: 0.4, target: mid },
        { at: HOME - 0.2, turn: -5, pitch: 36, near: 0.14, target: yard }, { at: HOME + 1.5, turn: -5, pitch: 36, near: 0.14, target: yard }, { at: END - 1, turn: 0, pitch: 52, near: 0.4, target: mid }, { at: END, turn: 0, pitch: 52, near: 0.4, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#86aee0', '#ffd9c4'], sun: '#ffd9b8', much: 0.75 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.value = t; const wake = ramp(t, DRIVE, DONE), joy2 = hold(t, HOME + 0.4, HOME + 0.6, END - 0.4, END)
        movers.forEach(({ ways, turn, was: old, i, n }) => {
          // They all set off when they like, and they all arrive together.
          const go = DRIVE + 0.5 * dice(i, 2), k = ramp(t, go, DONE - 0.04 * dice(i, 3)), f = k * 24, a = Math.min(23, Math.floor(f)), u = ways[a], v2 = ways[a + 1], ride = k > 0 && k < 1; p.lerpVectors(u, v2, f - a); p.y += 0.07 * hop(t, LIFT + 0.2 * dice(i, 5), LIFT + 0.45 + 0.2 * dice(i, 5)) + (ride ? 0.02 * Math.abs(Math.sin(t * 19 + i)) : 0) + 0.06 * hop(t, DONE, DONE + 0.25) + 0.09 * joy2 * Math.abs(Math.sin(t * 5.07 + (p.x + p.z) * 0.5))
          const head = Math.atan2(v2.x - u.x, v2.z - u.z), s1 = ramp(k, 0, 0.12), s2 = ramp(k, 0.8, 1), near = (x: number, y: number, m: number) => x + Math.atan2(Math.sin(y - x), Math.cos(y - x)) * m; village.put(i, p, q.setFromAxisAngle(UP, near(near(old, head, s1), turn, s2)), t > LIFT ? 0.86 * (n ? ramp(t, LIFT, LIFT + 0.3) : 1) * lerp(1.15, 1, wake) : 0)
        }); village.send()
        const d = farA(t), size = lerp(0.9, SC, ramp(t, GO, GO + 1.2)), up2 = part(t, 0.1, 0.8), go = t > GO && t < DONE - 0.6, near = ramp(t, DONE - 1.4, DONE - 0.5); A.at(d, rig.position); rig.scale.setScalar(size); rig.position.y += go ? 0.012 * Math.abs(Math.sin(t * 21)) : 0
        const away2 = A.turn(d, 0.25); rig.rotation.set(go ? 0.05 * Math.sin(t * 9) : 0, lerp(away2, away2 + Math.atan2(Math.sin(FACE - away2), Math.cos(FACE - away2)), near), go ? A.tilt(d, 0.3) + 0.03 * Math.sin(t * 13) : 0, 'YXZ'); church.position.y = 0.02 + 0.13 * up2; wheels.visible = up2 > 0; wheels.roll(d / size)
        // His hands, the platform, her hands.
        rig.updateMatrix(); const seat = V(0.6, 0.15, 0.02).applyMatrix4(rig.matrix), lap = V(0.66, 0.24, 0).applyMatrix4(rig.matrix), rest = V(0.62, 0.15, 0.1).applyMatrix4(rig.matrix), MAN = V(START.x + 0.62, S0.y + 0.03, START.z + 0.42), KID = V(START.x + 0.98, S0.y + 0.03, START.z + 0.18), sees = part(t, 1.75, 2.1), ride = t < HOME - 0.6
        const chase = t > GO + 0.2, x = Math.max(0, farA(t - 0.5) - 0.35), arrive = ramp(t, DONE - 0.9, DONE - 0.1), END_MAN = V(REST.x - 0.3, 0, REST.z + 0.5); END_MAN.y = floor(END_MAN.x, END_MAN.z)
        if (!chase) { man.position.copy(MAN); man.rotation.y = lerp(-0.5, 1.1, ramp(t, 1.2, 1.6)) } else { A.at(x, p); man.position.lerpVectors(MAN, p, ramp(t, GO + 0.2, GO + 0.7)).lerp(END_MAN, arrive); man.position.y += 0.05 * Math.abs(Math.sin(t * 16)) * (1 - arrive); man.rotation.y = arrive > 0.95 ? lerp(FACE + 0.6, FACE + 1.9, ramp(t, HOME - 0.6, HOME - 0.2)) : A.turn(x) + Math.PI / 2 }
        const pant = hold(t, DONE, DONE + 0.2, HOME + 0.1, HOME + 0.4), wild = chase && arrive < 1; m0.rotation.x = 0.55 * pant + 0.05 * pant * Math.sin(t * 11); arms.forEach((a, i) => (a.rotation.x = wild ? -2.7 + 0.5 * Math.sin(t * 19 + i * 2) : t < 1.25 ? -1.25 : i && !chase ? -1.7 : -0.3 - 0.5 * pant))
        if (sees < 1) { girl.position.lerpVectors(KID, seat, sees); girl.position.y += 0.14 * hop(sees, 0, 1); girl.rotation.y = lerp(-1.4, Math.PI / 2, sees) } else { const off = part(t, HOME - 0.6, HOME - 0.3), to = V(REST.x + 0.12, 0, REST.z + 0.52); to.y = floor(to.x, to.z); girl.position.lerpVectors(seat, to, off); girl.position.y += 0.12 * hop(off, 0, 1) + 0.05 * Math.abs(Math.sin(t * 8)) * hold(t, HOME + 0.4, HOME + 0.6, END, END + 1); girl.rotation.y = lerp(rig.rotation.y + Math.PI / 2, FACE + 0.1, off) }
        grip.forEach((a, i) => (a.rotation.x = t < 2 ? -0.3 : ride ? (i && go ? -2.8 + 0.3 * Math.sin(t * 16) : -1.35) : -2.5 * hold(t, HOME + 0.4, HOME + 0.6, END, END + 1) - 0.4))
        p.set(0, 0.21, 0.19).multiplyScalar(0.62).applyAxisAngle(UP, man.rotation.y).add(man.position); box.position.copy(p).lerp(rest, ramp(t, 1.3, 1.6)); if (t > 2.05) box.position.lerpVectors(rest, lap, part(t, 2.05, 2.2)); box.rotation.y = t < 1.3 ? man.rotation.y : rig.rotation.y + Math.PI / 2; stick.rotation.x = 0.75 * hold(t, GO - 0.12, GO, DONE - 1, DONE - 0.7)
        const spill = part(t, GO + 0.2, GO + 0.7); give.rotation.x = t < 1.9 ? -1.4 : -0.3; cup.visible = t < GO + 0.75; w.set(0.02, 0.2, 0.2).multiplyScalar(0.62).applyAxisAngle(UP, lady.rotation.y).add(HOST); p.set(-0.02, 0.24, 0.2).multiplyScalar(0.62).applyAxisAngle(UP, 1.1).add(MAN); cup.position.copy(w).lerp(p, ramp(t, 1.7, 2)); cup.position.add(V(0.2 * spill, 0.3 * hop(spill, 0, 1) - 0.14 * spill, 0.15 * spill)); cup.rotation.z = spill * 5; cup.scale.setScalar(0.62)
        folk.forEach(({ p: at, turn, at: when2 }, i) => { const joy = hold(t, when2 - 0.7, when2 - 0.4, when2 + 1.2, when2 + 1.6); w.copy(at); w.y += 0.06 * Math.abs(Math.sin(t * 10 + i)) * joy; wavers[i % 3].put(Math.floor(i / 3), w, q.setFromAxisAngle(UP, turn), 0.55 * joy) }); wavers.forEach((c, k) => { for (let i = Math.ceil((folk.length - k) / 3); i < c.n; i++) c.put(i, w, q, 0); c.send() })
        // Wait for me.
        const e = farB(t), run = t > 4 && t < HOME, turnB = B.turn(e), calm = ramp(t, HOME - 0.3, HOME); if (t < 4) { const k = ramp(t, 3.1, 4); tower.position.lerpVectors(WAIT, B.pts[0], k); tower.rotation.y = lerp(0, 0.4, k) } else { B.at(e, tower.position); tower.rotation.y = lerp(turnB, turnB + Math.atan2(Math.sin(FACE - turnB), Math.cos(FACE - turnB)), calm) } const step = run || (t > 3.1 && t <= 4)
        tower.position.y += 0.75 * hop(t, HOME - 0.5, HOME) + (step ? 0.05 * Math.abs(Math.sin(t * 16)) : 0); tower.rotation.x = step ? 0.14 * Math.sin(t * 16) : -0.1 * hop(t, HOME, HOME + 0.3); tower.scale.setScalar(0.72); feet.forEach((f, i) => { f.rotation.z = step ? 0.9 * Math.sin(t * 16 + i * Math.PI) : 0; f.visible = t > 2.9 }); bell.rotation.x = 0.8 * Math.sin(t * 10.1) * Math.max(hold(t, HOME + 0.4, HOME + 0.6, END - 0.3, END), hold(t, 3, 3.1, 3.5, 3.8))
      },
    }
  },
})

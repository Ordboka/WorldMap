import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, follow, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { ground } from '../ground'
import { WIDER, county, folk, inWay, mills, over, quiet, repaint, stand, tractor } from '../stage'

export const title = 'Drive carefully with the cake'
const MID: [number, number] = [0, -5.7], WIDE = 12.8

export default defineFinale({
  text: 'A spettekaka has to stay as dry as meringue. So it lives in a sealed bag, and the rule is strict: nobody opens the bag until the very moment when the cake is going to be eaten. After that everybody had better be hungry.',
  source: 'https://en.wikipedia.org/wiki/Spettekaka',

  // The tallest cake in the county is ready at the real bakery, and the party is far away. The road is bumpy. The driver never looks back, and the boy on the trailer cannot catch them all. One ring gets there, and it is shared out fairly.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), lie = over(), K = 0.62
    const GO = 1.7, ARRIVE = 12.7, SEE = 13.5, GIVE = 14.4, SAW = 15.2, SHARE = 16.4, END = 19.4, home = land.spot('spettekaka')
    const name = onLand(stage, 'SKÅNE', lie, { at: MID, wide: WIDE, own: WIDER }), line = pen(name.strokes, 0), at0 = name.strokes[0].at(0), from = name.put(at0.x, at0.y), at1 = line.at(line.long), to = name.put(at1.x, at1.y), TABLE = V(5.6, 0, -2.55)

    // ---------- the way there, once through the middle of the county ----------
    const curve = (p: [number, number][]) => { const c = new T.CatmullRomCurve3(p.map(([x, z]) => V(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 600; return { c, long: c.getLength() } }
    const out = curve([[home.x + 0.2, home.z + 1.5], [home.x - 0.7, home.z + 1.45], [0.75, 7.9], [0.45, 6], [0.35, 4.4], [-0.6, 2.3], [-2.4, 1.3], [-4.6, 0.2], [-6.3, -1.6], [-7.1, -3.4], [from.x - 0.55, from.z - 0.15], [from.x, from.z]]), last = curve([[to.x, to.z], [to.x + 0.9, to.z + 0.1], [to.x + 1.5, to.z + 0.8], [to.x + 1.55, to.z + 1.7], [TABLE.x + 1.75, TABLE.z - 0.15], [TABLE.x + 1.55, TABLE.z + 0.35]]), NAME = line.long * name.size, TOTAL = out.long + NAME + last.long
    const spot = (d: number, p = V()) => { if (d < out.long) out.c.getPointAt(Math.max(0, d) / out.long, p); else if (d < out.long + NAME) { line.at((d - out.long) / name.size, p); name.put(p.x, p.y, 0, p) } else last.c.getPointAt(Math.min(1, (d - out.long - NAME) / last.long), p); return p.setY(lie(p.x, p.z)) }
    const far = (t: number) => 0.85 + pace(t, GO, ARRIVE, 0.07) * (TOTAL - 0.85), when = (d: number) => { let a = GO, b = ARRIVE; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (far(m) < d) a = m; else b = m } return a }, BACK = 0.62

    // ---------- the county makes room, and gets ready for the evening ----------
    const p = V(), w = V(), z = V(), q = new T.Quaternion(), e = new T.Euler(), c = county(stage), track: { x: number; z: number; at: number; r: number }[] = []
    for (let d = 0; d < TOTAL; d += 0.09) { spot(d, p); track.push({ x: p.x, z: p.z, at: when(d) - 0.12, r: d > out.long && d < out.long + NAME ? 0.46 : 0.36 }) } for (const x of [-0.6, 0, 0.6]) track.push({ x: TABLE.x + x * 1.3, z: TABLE.z - 0.3, at: 9, r: 0.95 }, { x: TABLE.x + x * 2, z: TABLE.z + 0.8, at: 9, r: 0.95 }); track.push({ x: home.x, z: home.z + 1.7, at: 0.3, r: 0.95 })
    c.aside(inWay(track)); for (const { o, foot } of mills(stage)) if (track.some((s) => Math.hypot(s.x - foot.x, s.z - foot.z) < s.r)) away(root, o)
    quiet(stage, (x, z) => (z < -2 && z > -9.6 && x > -7.6 && x < 8.4) || Math.hypot(x - home.x, z - home.z - 1.5) < 1.2)
    const u = repaint(stage, c, 'skane cake', {}, '', 'if(c.r>.7&&c.b<.12)c=mix(c,vec3(.30,.44,.08),smoothstep(-2.,-3.4,w.z)*.85*there);')

    // ---------- the cake: one ring on top of the other, a hundred and more ----------
    const R = 0.185, ring = mould((g) => { const m = kit.mesh(g, new T.TorusGeometry(R * 0.72, R * 0.3, 6, 14).rotateX(Math.PI / 2), '#f6d98a'); m.scale.y = 0.62; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = kit.cone(g, i % 2 ? '#fff3c4' : '#e9bd58', 0.024, 0.07, Math.cos(a) * R * 0.98, 0, Math.sin(a) * R * 0.98, 4); b.rotation.set(Math.sin(a) * 1.5, 0, -Math.cos(a) * 1.5) } for (const [c, o] of [['#f08aa8', 0], ['#ffffff', 1]] as const) kit.tube(g, c, Array.from({ length: 20 }, (_, i): [number, number, number] => { const a = (i / 20) * Math.PI * 2, r = R * ((i + o) % 2 ? 0.95 : 0.52); return [Math.cos(a) * r, 0.036, Math.sin(a) * r] }), 0.014, true) })
    const drops = name.strokes.flatMap((s, i) => { const L = s.long * name.size, closed = s.at(0).distanceTo(s.at(1)) < 0.02, n = Math.max(1, Math.round(L / 0.29)); return Array.from({ length: n + (closed ? 0 : 1) }, (_, k) => { const a = s.at(k / n), d = out.long + (line.starts[i] + (k / n) * s.long) * name.size; return { p: name.put(a.x, a.y), t: when(d + BACK * 0.8), turn: dice(i, k) * 6 } }) }).sort((a, b) => a.t - b.t), N = drops.length, STEP = 0.0155, rings = crowd(root, ring, N + 1); rings.mesh.castShadow = true
    const rig = tractor(kit, root), driver = folk(kit, rig, '#3f6fa8', { hat: '#d8b45a' }), cart = kit.live(root); driver.g.position.set(-0.07, 0.12, 0); driver.g.rotation.y = Math.PI / 2; driver.g.scale.setScalar(0.62); const proud = folk(kit, root, '#3f6fa8', { hat: '#d8b45a' }), DOWN = V(TABLE.x + 1.17, 0, TABLE.z + 0.5)
    kit.box(cart, '#a9774a', 0.62, 0.035, 0.36, 0, 0.12, 0); for (const s of [-1, 1]) kit.box(cart, '#8a5f3c', 0.62, 0.05, 0.02, 0, 0.15, s * 0.17); kit.rod(cart, '#4a4650', [0.3, 0.13, 0], [0.62, 0.16, 0], 0.014); const wheels = [-1, 1].map((s) => { const g = kit.live(cart, -0.04, 0.08, s * 0.2), d = kit.disk(g, '#2a2a32', 0.08, 0.04, 0, 0, -0.02, 0.08, 14); d.rotation.x = Math.PI / 2; const h = kit.disk(g, '#f0c93a', 0.035, 0.05, 0, 0, -0.025, 0.035, 8); h.rotation.x = Math.PI / 2; kit.box(g, '#5a5560', 0.12, 0.014, 0.05, 0, -0.007, 0); return g })
    const cone = kit.live(cart, 0.06, 0.155, 0); kit.mesh(cone, new T.CylinderGeometry(0.03, 0.075, 0.62, 12).translate(0, 0.31, 0), '#c9a26e'); kit.disk(cone, '#fbf7ec', 0.2, 0.012, 0, -0.004, 0)
    const boy = folk(kit, root, '#e0679a', { hair: '#e2c069' })

    // ---------- the bakers, and the party that has been waiting ----------
    const WHITE = '#fbf8f0', bakers = [0, 1].map((i) => folk(kit, root, WHITE, { hat: WHITE, tall: true, skirt: i ? '#c9503f' : '#4a6a9a', hair: i ? '#c9c2b6' : '#6d4630' }))
    const party = kit.live(root, TABLE.x, 0, TABLE.z), low = Math.max(...[-0.9, 0, 0.9].flatMap((x) => [-0.1, 0.1].map((s) => land.floor(TABLE.x + x, TABLE.z + s)))) ; party.position.y = low; kit.box(party, '#fbf7ec', 2.1, 0.03, 0.36, 0, 0.2, 0); for (const s of [-1, 1]) { kit.box(party, '#fbf7ec', 2.1, 0.09, 0.012, 0, 0.12, s * 0.18); for (const x of [-0.95, 0.95]) kit.box(party, '#7f5a38', 0.05, 0.3, 0.05, x, -0.09, s * 0.12) }
    const SEATS = 7, seat = (i: number) => (i - 3) * 0.29, guests = Array.from({ length: SEATS }, (_, i) => ({ ...folk(kit, root, ['#2f4a78', '#c8553c', '#5f8a5a', '#7a3f6a', '#e2a93a', '#3f6f78', '#a04a3a'][i], { hair: ['#c9c2b6', '#6d4630', '#e2c069'][i % 3], ...(i % 2 ? { skirt: ['#5a3a5a', '#2f4a68'][(i >> 1) % 2] } : { hat: i === 4 ? undefined : '#2f3440', tall: i === 0 }) }), x: TABLE.x + seat(i) })), cups = guests.map(({ r }) => { const c = kit.live(r, 0.02, -0.2, 0.03); kit.disk(c, '#ffffff', 0.032, 0.06); return c })
    for (let i = 0; i < SEATS; i++) { kit.disk(party, '#e6edf2', 0.075, 0.012, seat(i), 0.23, 0.05, 0.085, 14); kit.disk(party, '#c9503f', 0.02, 0.05, seat(i) + 0.14, 0.23, -0.05, 0.02, 7) } kit.disk(party, '#ffffff', 0.21, 0.014, 0, 0.232, 0.02, 0.22, 18)
    for (const x of [-1.25, 1.25]) kit.rod(party, '#7f5a38', [x, -0.1, -0.32], [x, 0.95, -0.32], 0.018); const lamps = Array.from({ length: 9 }, (_, i): [number, number, number] => { const k = i / 8; return [lerp(-1.25, 1.25, k), 0.93 - 0.55 * k * (1 - k), -0.32] }); kit.tube(party, '#4a4650', lamps, 0.006); lamps.slice(1, -1).forEach(([x, y, z], i) => { kit.ball(party, kit.lit(['#ffd98a', '#ff9f7a', '#ffe9b0'][i % 3]), 0.042, x, y - 0.05, z); kit.halo(party, '#ffc060', 0.5, x, y - 0.05, z, { strength: 0.5, always: true }) })
    const saw = kit.live(root); kit.rod(saw, '#d23a2a', [0, 0.1, -0.2], [0, 0.1, 0.17], 0.013); kit.rod(saw, '#d23a2a', [0, 0, -0.2], [0, 0.1, -0.2], 0.013); kit.rod(saw, '#d23a2a', [0, 0, 0.17], [0, 0.1, 0.17], 0.013); kit.box(saw, '#cfd6dc', 0.006, 0.022, 0.36, 0, -0.01, -0.015); kit.rod(saw, '#3a3a44', [0, 0.1, 0.17], [0, -0.03, 0.22], 0.02)
    const crumbs = crowd(root, mould((g) => { kit.ball(g, '#f6d98a', 0.035, 0, 0, 0, 0.028); kit.cone(g, '#fff3c4', 0.012, 0.04, 0.01, 0.01, 0, 4); kit.ball(g, '#f08aa8', 0.012, -0.01, 0.025, 0.01) }), SEATS), dish = V(TABLE.x, low + 0.28, TABLE.z + 0.02)

    const trailer = (t: number, out = V()) => spot(far(t) - BACK, out), eye = (t: number) => spot(far(t) - 0.3, V())
    const view = { turn: -8, pitch: 50, near: 0.415, target: [-0.3, 0.2, -4.9] as [number, number, number] }, POLKA = ['72:.5 76:.5 79:.5 76:.5', '74:.5 77:.5 79:.5 77:.5', '76:.5 79:.5 84:.5 79:.5', '74:.5 71:.5 67:.5 71:.5'], late: Cue[] = drops.filter((_, i) => i % 2 === 0).map((d, i): Cue => [d.t + 0.3, () => sound.note([91, 88, 84, 93, 86][i % 5], { voice: 'glass', dur: 0.12, vol: 0.045 })])
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.tune('72:.5 76:.5 79:1', { bpm: 220, voice: 'brass', vol: 0.06 })], [GO - 0.5, () => sound.glide(60, 95, { dur: 0.6, type: 'sawtooth', vol: 0.07 })],
        // A tractor in a good mood, and a cake that is not.
        ...beat(GO, 0.23, 48, (i) => { sound.note(i % 2 ? 48 : [36, 43][(i >> 1) % 2], { voice: 'wood', dur: 0.07, vol: 0.12 }); sound.glide(88, 72, { dur: 0.12, type: 'sawtooth', vol: 0.02 }) }), ...beat(GO + 0.05, 0.92, 12, (i) => sound.tune(POLKA[i % 4], { bpm: 130, voice: 'organ', vol: 0.05 })), ...late,
        [ARRIVE - 0.4, () => sound.hiss({ from: 2200, to: 900, dur: 0.4, vol: 0.09 })], [ARRIVE + 0.1, () => sound.tune('72:.3 76:.3 79:.3 84:1', { bpm: 230, voice: 'brass', vol: 0.07 })],
        // Nobody says anything.
        [SEE + 0.1, () => sound.glide(330, 180, { dur: 0.7, vol: 0.06 })], [GIVE + 0.55, () => sound.note(76, { voice: 'glass', dur: 0.5, vol: 0.09 })], ...beat(SAW, 0.2, 6, (i) => sound.hiss({ from: i % 2 ? 2600 : 1700, to: i % 2 ? 1700 : 2600, dur: 0.17, vol: 0.13 })),
        [SHARE, () => { sound.hiss({ from: 4600, to: 1200, dur: 0.12, vol: 0.22 }); sparks.burst(dish, { n: 14, colors: ['#f6d98a', '#ffffff', '#f08aa8'], up: 0.7, speed: 0.5, size: 0.016 }) }], ...beat(SHARE + 0.35, 0.07, 7, (i) => sound.note(79 + [0, 2, 4, 5, 7, 9, 12][i], { voice: 'glass', dur: 0.25, vol: 0.07 })),
        [SHARE + 1, () => { perform('stork', 'nimis'); sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 220, voice: 'brass', vol: 0.08 }) }], chord(sound, SHARE + 1.3, [48, 55, 60, 64, 67], { dur: 1.7 }),
      ],
      shots: [{ at: 0, turn: -12, pitch: 11, near: 0.145, target: [home.x - 0.3, 0.95, home.z + 1.3] }, { at: GO - 0.1, turn: -10, pitch: 12, near: 0.145, target: [home.x - 0.4, 0.95, home.z + 1.3] }, ...follow(eye, GO + 0.7, GO + 2.8, (t) => { const k = part(t, GO + 0.7, GO + 2.8); return { turn: -9, pitch: lerp(24, 42, k), near: lerp(0.17, 0.27, k), off: [0, 0.7, 0] } }), { at: GO + 4.6, ...view }, { at: ARRIVE - 0.9, ...view }, { at: ARRIVE + 0.4, turn: 4, pitch: 19, near: 0.085, target: [TABLE.x + 0.5, low + 0.3, TABLE.z + 0.1] }, { at: GIVE, turn: 4, pitch: 19, near: 0.085, target: [TABLE.x + 0.5, low + 0.3, TABLE.z + 0.1] }, { at: SAW, turn: -4, pitch: 19, near: 0.07, target: [TABLE.x + 0.1, low + 0.28, TABLE.z] }, { at: SHARE + 0.8, turn: -4, pitch: 19, near: 0.07, target: [TABLE.x + 0.1, low + 0.28, TABLE.z] }, { at: SHARE + 2, ...view }, { at: END, ...view, near: 0.43 }],
      light: (t) => ({ night: 0.4 * hold(t, 0, 0.8, END - 0.5, END), sky: ['#4a5a9a', '#ffb98a'], sun: '#ffb880', much: 0.8 * hold(t, 0, 0.8, END - 0.5, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.4, END - 0.35, END); const here = Math.max(0.01, hold(t, 0, 0.2, END - 0.3, END)), d = far(t), run = hold(t, GO, GO + 0.4, ARRIVE - 0.4, ARRIVE), bump = 0.02 * Math.abs(Math.sin(d * 5.3)) * run
        const heading = (a: number, b: number) => { spot(a, w); spot(b, z); return Math.atan2(-(w.z - z.z), w.x - z.x) }
        spot(d, p); rig.position.copy(p).setY(p.y + 0.006 * Math.sin(t * 40) + bump); rig.rotation.y = heading(d + 0.22, d - 0.12); rig.scale.setScalar(K * here); rig.roll(d / K)
        trailer(t, p); cart.position.copy(p).setY(p.y + 0.02 * Math.abs(Math.sin(d * 5.3 + 1)) * run); cart.rotation.set(0.03 * Math.sin(d * 4) * run, heading(d - BACK + 0.25, d - BACK - 0.2), 0); cart.scale.setScalar(K * 1.15 * here); wheels.forEach((g) => { g.rotation.z = -d / 0.06 })

        // ---------- the tower sways, and loses one at every bump ----------
        cart.updateMatrixWorld(true); const base = V(0.06, 0.165, 0).applyMatrix4(cart.matrixWorld); root.worldToLocal(base); const yaw = cart.rotation.y, sway = 0.13 * Math.sin(t * 5.1) * run + 0.02 * Math.sin(t * 2.2), lean = 0.05 * run
        const slot = (n: number, sway: number, out: T.Vector3) => { const y = n * STEP, k = y / 1.85; return out.set(base.x - Math.cos(yaw) * lean * k * k * 6 + sway * k * k * 3 * Math.sin(yaw + 0.6), base.y + y, base.z + Math.sin(yaw) * lean * k * k * 6 + sway * k * k * 3 * Math.cos(yaw + 0.6)) }
        drops.forEach((o, i) => {
          const n = N - 1 - i, k = part(t, o.t, o.t + 0.42), slim = lerp(1.05, 0.8, n / N)
          if (k <= 0) { slot(n, sway, p); return rings.put(i, p, q.setFromEuler(e.set(0, n * 0.7, sway * n / N * 0.5)), slim * here) }
          trailer(o.t, p); w.copy(p).setY(p.y + 0.12 + n * STEP); p.lerpVectors(w, o.p, k); p.y = lerp(w.y, o.p.y + 0.045, k * k) + 0.12 * hop(k, 0, 1) + 0.09 * hop(t, o.t + 0.42, o.t + 0.6); rings.put(i, p, q.setFromEuler(e.set((1 - k) * 5, o.turn, 0)), here * lerp(slim, 1.12, k))
        })
        // The very last one lands on the boy.
        const b = 0.36, catching = run * (0.5 + 0.5 * Math.sin(t * 9)), offer = ramp(t, GIVE, GIVE + 0.5), put = part(t, GIVE + 0.35, GIVE + 0.6); w.set(-0.22, 0.155, 0).applyMatrix4(cart.matrixWorld); root.worldToLocal(w); const bx = TABLE.x + 0.12, bz = TABLE.z + 0.44; stand(boy.g, lerp(w.x, bx, offer), lerp(w.y, land.floor(bx, bz), offer) + 0.04 * Math.abs(Math.sin(t * 9)) * run + 0.14 * hop(offer, 0, 1), lerp(w.z, bz, offer)); boy.g.scale.setScalar(0.62 * here); boy.g.rotation.y = offer > 0.02 ? lerp(-1.4, Math.PI + 0.2, ramp(offer, 0.2, 0.8)) : yaw + Math.PI / 2 * -1 + (t < GO ? 1.4 : 0) + 0.7 * Math.sin(t * 6) * run; boy.l.rotation.x = -2.3 * run - 0.5 * catching - 1.6 * hold(t, GIVE, GIVE + 0.3, GIVE + 0.7, GIVE + 1) - 2.6 * hold(t, SHARE + 0.4, SHARE + 0.6, END, END + 1) - 0.2; boy.r.rotation.x = -2.8 * run + 0.5 * catching - 1.6 * hold(t, GIVE, GIVE + 0.3, GIVE + 0.7, GIVE + 1) - 2.6 * hold(t, SHARE + 0.4, SHARE + 0.6, END, END + 1) - 0.2
        const got = when(out.long + NAME + BACK * 0.4), fall = part(t, got, got + 0.35); boy.g.updateMatrix(); z.set(0, b, 0).applyMatrix4(boy.g.matrix); if (fall <= 0) { slot(0, 0, p); rings.put(N, p, q.identity(), here) } else { slot(0, 0, p); p.y += 0.6 * hop(fall, 0, 1); p.lerp(z, fall); p.lerp(dish, put); p.y += 0.12 * hop(put, 0, 1); rings.put(N, p, q.setFromEuler(e.set((1 - fall) * 6, 0.4, 0.12 * (1 - put))), t < SHARE ? here * lerp(0.72, 0.95, put) : 0) } rings.send();

        // ---------- the driver is proud until he turns round ----------
        const down = part(t, ARRIVE - 0.05, ARRIVE + 0.3), look = ramp(t, SEE - 0.25, SEE), sad = hold(t, SEE + 0.1, SEE + 0.35, SHARE + 0.5, SHARE + 0.8), glad = hold(t, SHARE + 0.7, SHARE + 0.9, END, END + 1), show = ramp(t, ARRIVE + 0.25, ARRIVE + 0.45) * (1 - look); driver.g.visible = down <= 0; driver.l.rotation.x = driver.r.rotation.x = -1.2
        proud.g.visible = down > 0; stand(proud.g, lerp(rig.position.x, DOWN.x, down), lerp(rig.position.y + 0.1, land.floor(DOWN.x, DOWN.z), down * down) + 0.12 * hop(down, 0, 1), lerp(rig.position.z, DOWN.z, down)); proud.g.scale.setScalar(0.72 * here); proud.g.rotation.y = lerp(lerp(-0.9, 2.4, look), 0.1, ramp(t, SEE + 0.55, SEE + 0.8)); proud.l.rotation.set(-2.9 * sad - 2.5 * glad - 0.2, 0, 0.5 * sad); proud.r.rotation.set(-2.9 * sad - 2.5 * glad - 0.2, 0, -0.5 * sad); proud.l.rotation.z += 1.7 * show; proud.r.rotation.x -= 0.4 * show
        bakers.forEach(({ g, l, r }, i) => { const x = home.x + (i ? 0.62 : -1.35), y = home.z + 1.3 + i * 0.1, wave = ramp(t, GO - 0.2, GO); stand(g, x, land.floor(x, y), y, { x: home.x - 0.5, z: home.z + 2.6 }); g.scale.setScalar(0.68 * here); l.rotation.x = -0.3 - (i ? 0 : 1.2 * (1 - wave)); r.rotation.x = -0.3 - 2.4 * wave + 0.4 * Math.sin(t * 9) * wave })
        // ---------- the guests ----------
        party.scale.setScalar(Math.max(0.01, hold(t, 9.6, 9.9, END - 0.3, END))); party.visible = t > 9.6; const sawing = hold(t, SAW - 0.5, SAW - 0.2, SHARE, SHARE + 0.2), cheer = hold(t, SHARE + 0.8, SHARE + 1, END, END + 1), stare = hold(t, SEE, SEE + 0.2, GIVE + 0.2, GIVE + 0.4)
        guests.forEach(({ g, l, r, x }, i) => { const zz = TABLE.z - 0.27; stand(g, x, low - 0.015 + 0.03 * Math.abs(Math.sin(t * 9 + i)) * cheer, zz); g.visible = party.visible; g.scale.setScalar(0.72 * party.scale.x); g.rotation.set(i === 3 ? 0.22 * sawing : 0, lerp(0.7 - i * 0.05, 0, ramp(t, GIVE + 0.2, GIVE + 0.6)) * (1 - 0.2 * stare), 0); l.rotation.x = -0.4 - 1.9 * hold(t, ARRIVE - 0.2, ARRIVE + 0.1, SEE - 0.2, SEE); r.rotation.x = -0.9 - 1.6 * cheer - 1.2 * hold(t, ARRIVE - 0.2, ARRIVE + 0.1, SEE - 0.2, SEE); cups[i].visible = i !== 3 || cheer > 0.3; if (i === 3) { r.rotation.x = -1.35 - 1.2 * cheer + 0.2 * Math.sin((t - SAW) * 15.7) * sawing; l.rotation.x = -1.2 * sawing - 0.4 } })
        saw.visible = sawing > 0.02; saw.scale.setScalar(0.8 * Math.max(0.01, sawing)); saw.position.copy(dish); saw.position.y += 0.07 - 0.06 * part(t, SAW, SHARE); saw.position.z += 0.05 * Math.sin((t - SAW) * 15.7) - 0.03; saw.position.x += 0.05
        for (let i = 0; i < SEATS; i++) { const k = part(t, SHARE + 0.05 * i, SHARE + 0.35 + 0.07 * i); w.set(TABLE.x + seat(i), low + 0.255, TABLE.z + 0.05); p.lerpVectors(dish, w, k); p.y += 0.22 * hop(k, 0, 1); crumbs.put(i, p, q.setFromEuler(e.set(k * 6, i, 0)), t > SHARE ? here : 0) } crumbs.send()
      },
    }
  },
})

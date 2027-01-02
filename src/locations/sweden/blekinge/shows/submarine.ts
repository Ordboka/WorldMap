import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { away, beat, chord, crowd, follow, mould, onLand, pen } from '@/engine/stagecraft'
import { home, show } from '../../shared'
import { oak, pine, submarine } from '../models'
import { man, stroll } from '../sights'
import { BAY, NAME, V, along, hush, pools, repaint } from '../stage'

export const title = 'The I is out'

export default defineFinale({
  text: 'The names of Soviet submarines were secret. So when one of them lay on the rocks here in 1981, the Swedes simply called it U 137. It was really the S-363. Sweden sent a naval officer on board to ask the captain what this was about. He came without a weapon.',
  source: 'https://en.wikipedia.org/wiki/Soviet_submarine_S-363',

  // An islander switches on the name on the water. It takes so much power that every window in the county goes dim, and one letter stays dark all the same. Then something long and lost comes feeling its way between the real islands, and runs aground in exactly the right place.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage; hush(stage); away(root, target('submarine'))
    const name = onLand(stage, NAME, () => 0.02, BAY), line = pen(name.strokes, 0.02), K = name.size, GAP = 4, HOLE = name.put(name.strokes.find((s) => s.letter === GAP)!.at(0.5).x, 0)
    const PLUG = 1.7, FAIL = 4.2, KICK = 5.0, PING = 5.9, BUMP = 10.3, LIT = 11.0, UP1 = 11.8, AHA = 14.3, END = 19

    // ---------- lamps on floats, on one long lead, and the man who plugs it in ----------
    const marks = along(name.strokes, line.starts, 0.092).filter((m) => m.letter !== GAP), shape = mould((g) => { kit.disk(g, '#ffffff', 0.05, 0.05, 0, -0.01, 0, 0.045, 7); kit.rod(g, '#ffffff', [0, 0, 0], [0, 0.1, 0], 0.012) }), bulbs = crowd(root, new T.IcosahedronGeometry(0.05, 1), marks.length, new T.MeshBasicMaterial({ color: '#ffffff' })), floats = crowd(root, shape, marks.length, new T.MeshStandardMaterial({ color: '#8f4f3a', roughness: 0.8 })), shine = pools(root, marks.length + 14, 0.5), spots = marks.map((m) => name.put(m.x, m.y))
    // The letter that does not work: floats without a light, that the submarine will push out of its way.
    const dead = Array.from({ length: 11 }, (_, i) => ({ p: V(HOLE.x, 0.02, HOLE.z + ((i + 0.5) / 11 - 0.5) * K), side: i % 2 ? 1 : -1 })), dull = crowd(root, shape, 11, new T.MeshStandardMaterial({ color: '#8f4f3a', roughness: 0.8 })), dim = crowd(root, new T.IcosahedronGeometry(0.05, 1), 11)
    const HX = 4.15, HZ = 11.95, isle = kit.group(root, HX, -0.01, HZ); for (const [x, z, a, b] of [[0.28, 0.02, 0.52, 0.42], [-0.25, -0.02, 0.34, 0.3]]) { kit.ball(isle, '#c2a59a', a, x, -0.012, z, 0.085, b); kit.ball(isle, '#93c257', a * 0.86, x, 0, z, 0.095, b * 0.84) } pine(kit, isle, 0.62, -0.14, 0.06, 0.32, 1); oak(kit, isle, 0.1, -0.3, 0.05, 0.26, 2)
    const Y = 0.085, cabin = kit.live(root, HX + 0.3, Y, HZ - 0.02); home(kit, cabin, 'falu', 0, 0, { w: 0.34, d: 0.36, h: 0.25, turn: -0.35, i: 1 }); const hut = kit.live(root, HX + 0.3, Y, HZ - 0.02), glow = kit.halo(hut, '#ffcf7a', 0.9, -0.1, 0.18, 0.25, { strength: 0.35, always: true })
    const POST: [number, number] = [HX - 0.3, HZ - 0.02], post = kit.live(root, POST[0], Y, POST[1]); kit.box(post, '#7a5a42', 0.05, 0.2, 0.05); kit.box(post, '#e8e4d8', 0.1, 0.1, 0.06, 0, 0.14, 0.01); for (const s of [-1, 1]) kit.ball(post, '#33343a', 0.012, s * 0.02, 0.19, 0.045); const plug = kit.live(root); kit.box(plug, '#e8792b', 0.045, 0.05, 0.07); kit.rod(plug, '#e8792b', [0, 0.02, 0.03], [0, -0.09, 0.09], 0.012)
    const him = man(kit, root, '#f4efe0', { skirt: '#f4efe0', hat: '#c9566a' }, 0.62), torch = kit.live(root); kit.halo(torch, '#ffdf9a', 0.5, 0, 0, 0, { strength: 0.2, always: true })
    const lead = new T.CatmullRomCurve3([V(POST[0], 0.09, POST[1] - 0.05), V(HX - 0.75, 0.03, HZ - 0.45), V(0.5, 0.015, 11.35), V(-3, 0.015, 11.25), name.put(name.strokes[0].at(0).x, name.strokes[0].at(0).y)]), wire = new T.Mesh(new T.TubeGeometry(lead, 80, 0.016, 5), kit.paint('#e8792b')); wire.userData.keep = true; root.add(wire); const spark = kit.live(root); kit.halo(spark, '#fff0b0', 0.8, 0, 0, 0, { strength: 1, always: true })

    // ---------- not Poland either ----------
    const LEN = 2.5, sub = submarine(kit, root, LEN), course = new T.CatmullRomCurve3([V(-9.2, 0, 9.4), V(-7.75, 0, 8.3), V(-7.5, 0, 7.2), V(-7.3, 0, 6.2), V(-6.4, 0, 5.4), V(-5, 0, 5.5), V(-3.26, 0, 5.47), V(-0.2, 0, 6.02), V(1.9, 0, 6.15), V(2.5, 0, 6.9), V(2.38, 0, 7.9), V(HOLE.x, 0, 8.6), V(HOLE.x, 0, HOLE.z)], false, 'centripetal')
    const decks = Array.from({ length: 13 }, (_, i) => { const x = ((i + 0.5) / 13 - 0.5) * LEN * 0.94, g = kit.live(sub, x, LEN * (Math.abs(x) < 0.32 ? 0.165 : 0.072) + (Math.abs(x) > 1 ? -0.03 : 0), Math.abs(x) < 0.32 ? (i % 2 ? 0.07 : -0.07) : 0); return { g, b: kit.ball(g, kit.lit('#ffe9a8'), 0.075), x } }), TX = 0.03 * LEN, TY = 0.15 * LEN
    const captain = man(kit, sub, '#23293a', { hair: '#5a4636' }, 0.7); kit.disk(captain.d, '#ffffff', 0.12, 0.04, 0, 0.5, 0, 0.13, 14); kit.disk(captain.d, '#1c1f2a', 0.1, 0.03, 0, 0.475, 0, 0.1, 14); kit.box(captain.d, '#1c1f2a', 0.1, 0.01, 0.06, 0, 0.475, 0.1); kit.ball(captain.d, '#e2b04a', 0.018, 0, 0.505, 0.11)
    const map = kit.live(captain.d, 0, 0.27, 0.22); kit.box(map, '#fbf3dc', 0.36, 0.25, 0.008, 0, -0.125, 0); kit.box(map, '#8fc4d8', 0.17, 0.2, 0.004, -0.07, -0.1, -0.006); kit.box(map, '#9cc46a', 0.14, 0.1, 0.004, 0.09, 0.0, -0.006); kit.ball(map, '#d2402f', 0.022, 0.02, -0.03, -0.008, 0.022, 0.005); kit.box(map, '#8fc4d8', 0.33, 0.1, 0.004, 0, -0.115, 0.006); kit.box(map, '#9cc46a', 0.33, 0.09, 0.004, 0, -0.012, 0.006); kit.ball(map, '#9cc46a', 0.03, 0.08, -0.06, 0.006, 0.02, 0.006); kit.ball(map, '#d2402f', 0.026, -0.05, -0.05, 0.008, 0.026, 0.006)
    const cup = kit.live(captain.d, 0.12, 0.3, 0.2); kit.disk(cup, '#ffffff', 0.035, 0.07, 0, 0, 0, 0.042, 12); kit.disk(cup, '#4a2c1c', 0.036, 0.004, 0, 0.066, 0, 0.036, 12)
    const boat = kit.boat(root, 0, 0, { color: '#e9e4d4', len: 0.9, cabin: '' }); kit.box(boat, '#c9503f', 0.58, 0.02, 0.29, -0.1, 0.095, 0); kit.box(boat, '#8a6a4c', 0.08, 0.04, 0.27, 0.05, 0.1, 0); const oars = [-1, 1].map((s) => { const o = kit.live(boat, 0.1, 0.14, s * 0.14); kit.rod(o, '#d9b98a', [0, 0.03, -s * 0.1], [0, -0.07, s * 0.4], 0.012); return o }), pot = kit.live(root); kit.lathe(pot, '#3f78b5', [[0, 0], [0.05, 0], [0.055, 0.05], [0.03, 0.1], [0, 0.11]]); kit.rod(pot, '#3f78b5', [0.04, 0.03, 0], [0.09, 0.08, 0], 0.012)
    const foam = crowd(root, new T.IcosahedronGeometry(1, 1), 40, new T.MeshStandardMaterial({ color: '#dfeef6', roughness: 0.9 }))

    const land = `float far=distance(home,vec2(${HOLE.x.toFixed(2)},${HOLE.z.toFixed(2)}))`, power = repaint(stage, 'submarine', { drain: { value: 0 }, jolt: { value: 0 }, back: { value: 0 }, dark: { value: 0 } }, { panes: `${land};float on=smoothstep(0.,1.5,back-far);lamp=mix(1.6-1.5*drain,3.+2.*(1.-smoothstep(0.,3.,back-far)),on)*(1.-.8*jolt*step(.5,hh(home+floor(clock*28.))));`, map: `if(kind==2.){${land};float on=smoothstep(0.,1.5,back-far),low=1.-smoothstep(.05,.34,w.y-vHome.w);glow+=vec3(1.,.5,.16)*(.1+.3*low)*mix(1.-drain,1.1+.8*(1.-smoothstep(0.,3.,back-far)),on)*(1.-.8*jolt*step(.5,hh(home+floor(clock*28.))))*dark;}` })
    const q = new T.Quaternion(), p = V(), a = V(), v = V(), cold = '#4a4e58', warm = new T.Color('#ffe39a')
    // How far the light has come, letter by letter. It hesitates before the hole, and jumps over it.
    const order = (l: number) => (l < GAP ? l : l - 1), litAt = (m: (typeof marks)[number]) => { const st = name.strokes.map((s, i) => ({ s, i })).filter((s) => s.s.letter === m.letter), from = line.starts[st[0].i], to = line.starts[st[st.length - 1].i] + st[st.length - 1].s.long; return PLUG + 0.32 + (order(m.letter) + (m.at - from) / (to - from)) * 0.29 + (m.letter > GAP ? 0.16 : 0) }, when = marks.map(litAt)
    // It stops to read. A letter takes a while if you do not know the alphabet.
    const STOPS: [number, number][] = [[PING - 0.5, 0], [6.7, 0.3], [7.1, 0.32], [7.9, 0.5], [8.3, 0.52], [9.2, 0.72], [BUMP, 1]], sail = (t: number) => { let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++; const [t0, k0] = STOPS[i], [t1, k1] = STOPS[i + 1]; return lerp(k0, k1, i === STOPS.length - 2 ? part(t, t0, t1) : ramp(t, t0, t1)) }, at = (t: number, out = V()) => course.getPointAt(Math.min(1, sail(t)), out)
    const slip = (t: number) => 0.95 * ramp(t, 15.0, 15.9) * (1 - ramp(t, 16.35, 17.0))
    const mid: [number, number, number] = [1.6, 0, 8.6], low: [number, number, number] = [HOLE.x + 0.3, 0.3, 9.5]
    return {
      seconds: END,
      cues: [
        ...beat(0.4, 0.24, 5, (i) => sound.note(i % 2 ? 45 : 43, { voice: 'wood', dur: 0.09, vol: 0.1 })), [PLUG, () => { sound.note(84, { voice: 'wood', dur: 0.06, vol: 0.2 }); sound.hiss({ from: 5000, to: 2500, dur: 0.12, vol: 0.1 }) }],
        ...[0, 1, 2, 3, 5, 6, 7].map((l, i): Cue => [PLUG + 0.32 + i * 0.29 + (l > GAP ? 0.16 : 0), () => { sound.note([62, 66, 69, 71, 74, 76, 78][i], { voice: 'glass', dur: 0.9, vol: 0.1 }); sound.note([50, 54, 57, 59, 62, 64, 66][i], { voice: 'organ', dur: 0.5, vol: 0.03 }) }]), [FAIL, () => sound.tune('66:1 65:1 64:2', { bpm: 220, voice: 'wood', vol: 0.12 })], [KICK, () => { sound.note(36, { voice: 'wood', dur: 0.2, vol: 0.3 }); sound.hiss({ from: 3000, to: 900, dur: 0.15, vol: 0.12 }) }],
        ...[PING, 7.0, 8.2, 9.3].map((x): Cue => [x, () => { sound.note(93, { voice: 'glass', dur: 1.1, vol: 0.09 }); sound.note(93, { voice: 'glass', dur: 0.8, vol: 0.03, delay: 0.35 }) }]), [PING, () => sound.glide(48, 62, { dur: 4.2, vol: 0.1, type: 'triangle' })],
        [BUMP, () => { sound.note(29, { voice: 'wood', dur: 0.8, vol: 0.36 }); sound.hiss({ from: 1400, to: 100, dur: 0.8, vol: 0.22 }); sound.glide(420, 150, { dur: 0.8, vol: 0.08 }); sparks.burst([HOLE.x, 0.1, HOLE.z + 1.2], { n: 34, colors: ['#ffffff', '#cfeef0', '#9fd0de'], up: 1.8, speed: 1, size: 0.06 }) }],
        [LIT, () => sound.tune('74:.5 78:.5 81:.5 86:2', { bpm: 260, voice: 'glass', vol: 0.12 })], chord(sound, LIT, [50, 57, 62, 66], { dur: 1.8 }), [UP1 + 0.1, () => sound.glide(260, 420, { dur: 0.3, vol: 0.07 })], [12.9, () => sound.hiss({ from: 2600, to: 3600, dur: 0.25, vol: 0.08 })], [13.6, () => sound.hiss({ from: 2600, to: 3600, dur: 0.25, vol: 0.08 })], [AHA, () => sound.tune('67:.5 71:.5 74:1', { bpm: 240, voice: 'brass', vol: 0.07 })],
        [14.9, () => sound.glide(52, 78, { dur: 1.1, vol: 0.13, type: 'triangle' })], [15.85, () => sound.tune('70:.5 70:.5 70:1', { bpm: 260, voice: 'brass', vol: 0.09 })], [16.3, () => sound.glide(78, 50, { dur: 0.8, vol: 0.12, type: 'triangle' })], [17, () => { sound.note(36, { voice: 'wood', dur: 0.4, vol: 0.25 }); sound.tune('74:.5 78:.5 81:.5 86:2', { bpm: 260, voice: 'glass', vol: 0.12 }) }], chord(sound, 17, [50, 57, 62, 66, 69], { dur: 1.9 }), [17.6, () => sound.note(98, { voice: 'glass', dur: 0.4, vol: 0.06 })],
      ],
      shots: [{ at: 0, turn: 14, pitch: 20, near: 0.07, target: [HX, 0.25, HZ] }, { at: PLUG + 0.1, turn: 8, pitch: 20, near: 0.06, target: [HX - 0.12, 0.27, HZ] }, { at: PLUG + 1.3, turn: 0, pitch: 48, near: 0.46, target: mid }, { at: FAIL + 0.1, turn: 0, pitch: 46, near: 0.43, target: [2, 0, 8.9] }, { at: KICK + 0.1, turn: 5, pitch: 30, near: 0.1, target: [3.7, 0.2, 11.7] }, ...follow((t) => at(t), PING + 0.3, 9, (t) => ({ turn: lerp(8, 2, part(t, 6, 9)), pitch: 33, near: lerp(0.14, 0.2, part(t, 7, 9)), off: [0.5, 0.2, 0.1] })), { at: BUMP - 0.1, turn: 4, pitch: 38, near: 0.24, target: [HOLE.x + 0.1, 0.1, 9.2] }, { at: LIT + 0.1, turn: 0, pitch: 48, near: 0.45, target: mid }, { at: UP1 + 0.2, turn: 2, pitch: 42, near: 0.36, target: [2, 0.2, 9.8] }, { at: 12.8, turn: 8, pitch: 24, near: 0.075, target: [HOLE.x + 0.1, 0.45, 9.75] }, { at: AHA + 0.3, turn: 8, pitch: 24, near: 0.08, target: [HOLE.x + 0.1, 0.42, 9.85] }, { at: 15.8, turn: 6, pitch: 32, near: 0.2, target: low }, { at: 16.9, turn: 5, pitch: 36, near: 0.22, target: low }, { at: 18, turn: 0, pitch: 48, near: 0.45, target: mid }, { at: END, turn: 0, pitch: 48, near: 0.46, target: mid }],
      light: (t) => ({ night: 0.92 * hold(t, 0, 0.6, END - 0.5, END) }),
      play(t) {
        power.clock.value = t; power.dark.value = hold(t, 0, 0.6, END - 0.5, END); power.drain.value = ramp(t, PLUG + 1.0, FAIL); power.jolt.value = t > KICK && t < KICK + 0.35 ? 1 : 0; power.back.value = t < LIT ? 0 : (t - LIT) * 16

        // ---------- a man in his nightshirt ----------
        const DOOR: [number, number] = [HX + 0.12, HZ + 0.22], BY: [number, number] = [POST[0] + 0.17, POST[1] + 0.12]; him.d.visible = true; him.d.rotation.set(0, 0, 0); him.d.scale.setScalar(0.62)
        const puts = hold(t, PLUG - 0.4, PLUG - 0.05, 2.4, 2.8), scratch = hold(t, FAIL, FAIL + 0.2, 4.6, 4.75), kick = hop(t, KICK - 0.2, KICK + 0.1), aboard = t > 5.6
        if (!aboard) { if (!stroll(him.d, t, DOOR, BY, 0.3, PLUG - 0.4, Y)) { him.d.position.set(BY[0], Y, BY[1]); him.d.rotation.y = lerp(-2.0, -2.9, ramp(t, 2.4, 2.8)); him.d.rotation.x = 0 } him.d.rotation.z = -0.3 * kick }
        plug.position.set(POST[0], Y + 0.16, POST[1] + 0.1); if (t < PLUG) { plug.position.set(him.d.position.x - 0.1, Y + 0.17 + 0.03 * puts, him.d.position.z + 0.04); plug.position.lerp(v.set(POST[0], Y + 0.16, POST[1] + 0.1), ramp(t, PLUG - 0.3, PLUG)) } plug.rotation.y = 0; post.rotation.z = 0.14 * boing(t, KICK, 22, 5)
        spark.visible = t > PLUG && t < PLUG + 0.3; lead.getPointAt(part(t, PLUG, PLUG + 0.3), spark.position); show(torch, 1); torch.position.copy(him.d.position).y += 0.2
        glow.visible = true
        // Later he comes rowing with the coffee, in the same nightshirt.
        const go = ramp(t, 11.2, 13.3), near = V(HOLE.x + 0.43, 0, 10.35), from = V(HX - 0.45, 0, HZ - 0.35); boat.position.lerpVectors(from, near, go).setY(0.012 * Math.sin(t * 3)); boat.rotation.y = lerp(2.5, Math.PI / 2, ramp(t, 12.2, 13.2)); oars.forEach((o, i) => o.rotation.set((i ? -1 : 1) * 0.2 * Math.sin(t * 9) * hold(t, 11.2, 11.4, 13.2, 13.4), 0.5 * Math.cos(t * 9) * (i ? -1 : 1) * hold(t, 11.2, 11.4, 13.2, 13.4), 0))
        const stop = hold(t, 15.2, 15.35, 16.4, 16.6); if (aboard) { him.d.visible = t > 5.6; him.d.position.set(0.02, 0.1 + 0.05 * Math.abs(Math.sin(t * 11)) * stop, 0).applyAxisAngle(V(0, 1, 0), boat.rotation.y).add(boat.position); him.d.rotation.y = lerp(-2.1, -2.6, ramp(t, 13, 13.4)); if (t < 11.1) { him.d.position.set(BY[0] - 0.1, Y, BY[1] - 0.1); him.d.rotation.y = -2.6 } }
        him.arms.forEach((r, i) => { const row = aboard && t > 11.2 && t < 13.3 ? 1 : 0, point = hold(t, 8.8, 9.1, 10.6, 11); r.rotation.set(-1.4 * puts * (i ? 0 : 1) - 2.5 * scratch * i - row * (1.2 + 0.3 * Math.sin(t * 9)) - 2.9 * stop - 1.5 * point - 1.3 * (i ? 0 : 1) * hold(t, 17, 17.2, END, END + 1), 0, (i ? 1 : -1) * (0.3 + 0.25 * Math.sin(t * 13)) * stop) })
        pot.position.copy(him.d.position).add(v.set(-0.13, 0.2, 0.05)); pot.visible = t > 13.4 && !stop

        // ---------- the lamps ----------
        const flick = (l: number) => (t > KICK && t < KICK + 0.35 ? (dice(Math.floor(t * 28), l) > 0.5 ? 1 : 0.25) : 1), fire = ramp(t, END - 0.4, END)
        marks.forEach((m, i) => { const bob = 0.012 * Math.sin(t * 2.3 + spots[i].x * 1.7 + spots[i].z), k = t > when[i] ? flick(m.letter) * (1 + 0.8 * Math.exp((when[i] - t) * 5)) : 0, s = spots[i]; p.set(s.x, s.y + bob, s.z); floats.put(i, p, q, 1); p.y += 0.14; bulbs.put(i, p, q, 0.95 + 0.35 * Math.min(1, k)); bulbs.tint(i, k ? warm : cold); shine.put(i, p.setY(0.045), 0.66, '#ffb84a', 0.3 * k * (1 - fire * 0.4)) })
        floats.send(); bulbs.send()
        const x = at(t); dead.forEach(({ p: s, side }, i) => { const bow = x.z + 1.32, push = t > BUMP - 1 && s.z < bow ? bow - s.z : 0, off = side * (0.1 + 0.26 * dice(i, 3)) * Math.min(1, push * 1.5), try2 = t > KICK && t < KICK + 0.35 && dice(Math.floor(t * 28), 9) > 0.6; p.set(s.x + off, 0.02 + 0.012 * Math.sin(t * 2.3 + i), s.z + push + 0.28 * dice(i, 5) * Math.min(1, push)); dull.put(i, p, q, 0.9); p.y += 0.13; dim.put(i, p, q, 0.95); dim.tint(i, try2 ? '#b98a4a' : cold) }); dull.send(); dim.send()

        // ---------- the visitor ----------
        const t2 = Math.min(t, BUMP), k = Math.min(1, sail(t2)); course.getTangentAt(Math.min(0.999, k + 0.003), a); const rise = ramp(t, BUMP - 0.7, BUMP + 0.05), back = slip(t); sub.visible = t > PING - 0.6
        // Below the water, only the eye is out. It cannot go deeper than the island is thick.
        sub.position.copy(x).setY(lerp(lerp(-0.66, -0.4, ramp(t, PING - 0.5, PING)), 0.05, rise) + 0.02 * Math.sin(t * 1.7) * rise); sub.position.z -= back; sub.rotation.set(0, Math.atan2(-a.z, a.x), 0.09 * hop(t, BUMP - 0.1, BUMP + 0.5) + 0.03 * boing(t, BUMP, 14, 3), 'YXZ'); sub.scale.setScalar(1)
        // Read this letter. And this one.
        const lamp = ramp(t, LIT, LIT + 0.35); decks.forEach((d, i) => { const on = lamp * 13 > Math.abs(i - 6) * 2 && back < 0.97; d.g.visible = on; d.g.scale.setScalar(on ? 1.05 + 0.15 * Math.sin(t * 9 + i) : 0.01); d.g.updateWorldMatrix(true, false); d.g.getWorldPosition(p); shine.put(marks.length + i, p.setY(0.3), 1.15, '#ffb84a', on ? 0.6 : 0) }); shine.put(marks.length + 13, spark.position, 0.01, '#000000', 0); shine.send()
        const up = hold(t, UP1, UP1 + 0.45, END + 1, END + 2); captain.d.visible = up > 0.02; captain.d.position.set(TX, TY - 0.36 + 0.4 * up, 0); const see = hold(t, UP1 + 0.4, UP1 + 0.6, 12.4, 12.6), wave = hold(t, AHA + 0.05, AHA + 0.2, 14.8, 15), sips = hold(t, 17.4, 17.7, END, END + 1)
        const face = -sub.rotation.y; captain.d.rotation.set(0, face + 0.9 * Math.sin((t - UP1) * 5) * see + 0.75 * hold(t, 13.9, 14.1, 14.9, 15.1) + 0.6 * ramp(t, 16.2, 16.5), 0)
        const reads = hold(t, 12.45, 12.65, 14.2, 14.35); show(map, reads); map.rotation.set(-0.35, 0, Math.PI * (ramp(t, 12.85, 13.1) + ramp(t, 13.55, 13.8))); show(cup, pop(part(t, 17.1, 17.35))); cup.position.set(0.1 - 0.04 * sips, 0.29 + 0.09 * sips * (0.5 + 0.5 * Math.sin((t - 17.4) * 3.5)), 0.2 - 0.04 * sips)
        const shrug = hold(t, 16.4, 16.6, 16.9, 17.1); captain.arms.forEach((r, i) => r.rotation.set(-1.45 * reads - (i ? 2.6 + 0.3 * Math.sin(t * 15) : 0) * wave - 1.35 * (i ? 1 : 0) * part(t, 17, 17.2) - 0.7 * shrug, 0, (i ? 1 : -1) * (0.35 * reads * -1 + 1.0 * shrug)))
        // Foam: a feather behind the eye, and a lot more when it hits the rock.
        for (let i = 0; i < 40; i++) { if (i < 18) { const age = i / 18, back2 = at(Math.max(PING - 0.5, t - age * 0.9), v); p.set(back2.x + 0.12 * (dice(i, 1) - 0.5) * (1 + age * 3), 0.02, back2.z + 0.12 * (dice(i, 2) - 0.5) * (1 + age * 3)); const on = t > PING && t < BUMP && Math.abs(sail(t) - sail(t - 0.1)) > 0.003; foam.put(i, p, q, a.set(0.075, 0.03, 0.075).multiplyScalar(on ? 1 - age * 0.8 : 0.001)) } else { const u = (i - 18) / 22, side = i % 2 ? 1 : -1, z = (u - 0.5) * LEN, run = hold(t, 15, 15.2, 16.9, 17.3), k2 = Math.max(hold(t, BUMP - 0.5, BUMP - 0.1, BUMP + 0.5, BUMP + 1.8), 0.8 * run); foam.put(i, p.set(sub.position.x + side * (0.15 + 0.05 * dice(i, 4)), 0.02, sub.position.z + z), q, a.set(0.08, 0.035, 0.1).multiplyScalar(Math.max(0.001, k2 * (0.8 + 0.4 * Math.sin(t * 9 + i * 2))))) } } foam.send()
      },
    }
  },
})

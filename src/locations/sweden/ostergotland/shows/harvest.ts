import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould, pace, pen } from '@/engine/stagecraft'
import { show } from '../../shared'
import { combine } from '../models'
import { ground } from '../ground'
import { V, etch, glsl, letters, moment, over, person, plain, quiet, reach, repaint, site, trace } from '../stage'

export const title = 'The last field before the thunder'

export default defineFinale({
  text: 'Östergötland has a song of its own, about how splendid it looks in summer. It counts a good hundred white church towers standing guard on the plain. In fine weather you can check, for there is not much in the way.',
  source: 'https://sv.wikipedia.org/wiki/S%C3%A5_grant_st%C3%A5r_%C3%96stergyllen',

  // Thunder is coming over Kolmården, and the whole plain is ripe. Four combines go out into the real fields south of the cathedral, and write while they are at it. Then there is coffee, and then there is rain, and one umbrella.
  show(stage) {
    const { kit, root, sound } = stage, land = ground(), level = over()
    const GO = 2.1, CUT = 10.6, FIKA = 13, DROP = 13.7, RAIN = 14.5, END = 18.8, at = site(stage, { at: [-0.45, 1.72], wide: 12.8, yaw: 5, level }), stand = (u: number, v: number, o: T.Vector3) => at.on(u, v, 0.01, o), TU = 0.75, TV = 1.66, HALF = 0.125

    // ---------- the fields: all of them ripe, and stubble where a machine has been ----------
    const teams = [0, 1, 2, 3].map((i) => { const strokes = letters(at.strokes, i * 3, i * 3 + 2), line = pen(strokes, 0.02), run = (t: number) => pace(t, GO + 0.12 * i, CUT - 0.25 * ((i * 3) % 4), 0.07), when = moment(run, GO, CUT); return { i, line, run, dots: trace(strokes, (x, y) => at.put(x, y), (k, u) => [when((line.starts[k] + u * strokes[k].long) / line.long)]) } })
    const dots = teams.flatMap((o) => o.dots), ink = etch('name', dots, 0.4), near = reach(dots), tea = stand(TU, TV, V()), clock = repaint(stage, 'harvest', {
      uniforms: { ...ink.uniforms, fields: { value: plain() } }, head: `${ink.head}uniform sampler2D fields;`,
      color: `vec3 q=ink_name(w);float k=max(texture2D(fields,w.xz/40.+.5).r,1.-smoothstep(.26,.36,q.x)),row=floor(w.z/.8),d=h1(vec2(row,floor((w.x+mod(row,2.)*.5)/1.3)));
      vec3 ripe=(d<.35?${glsl('#d99a26')}:d<.7?${glsl('#e2a52e')}:${glsl('#cf9022')})*(.9+.14*step(.5,fract(w.z*9.))+.12*ns(w.xz*7.)),straw=${glsl('#fff2cc')}*(.9+.12*step(.5,fract((w.x+w.z)*11.)));
      c=mix(c,ripe,smoothstep(.45,.55,k+.2*(ns(w.xz*5.)-.5))*there);float cut=step(q.y,now)*there;c=mix(c,${glsl('#a8701c')},cut*(1.-smoothstep(.13,.175,q.x)));c=mix(c,straw,cut*(1.-smoothstep(${HALF},${HALF + 0.012},q.x)));glow=straw*.12*cut*(1.-smoothstep(${HALF},${HALF + 0.012},q.x));`,
      aside: (x, z) => (near(x, z).far < 0.46 || Math.hypot(x - tea.x, z - tea.z) < 1.15 || (Math.abs(x - tea.x) < 0.95 && z > tea.z && z < tea.z + 2.2) ? 0 : -1),
    })
    // The corn that stands along the letters, knee-deep for a combine.
    const straws: { p: T.Vector3; size: number; turn: number; when: number; i: number }[] = []; for (let i = 0; i < 9000 && straws.length < 4200; i++) { const p = at.on((dice(i, 1) - 0.5) * 13.6, (dice(i, 2) - 0.5) * 2.5), d = near(p.x, p.z).far; if (d > 0.42 || land.clear(p.x, p.z) < 0.05) continue; let when = 99; if (d < HALF + 0.02) { let best = 9; for (const o of dots) { const e = Math.hypot(o.x - p.x, o.z - p.z); if (e < best) { best = e; when = o.a } } } straws.push({ p, size: 0.62 + 0.3 * dice(i, 3), turn: dice(i, 4) * 6, when, i }) }
    const wheat = crowd(root, mould((g) => { for (let k = 0; k < 4; k++) { const a = k * 1.7, x = Math.cos(a) * 0.026, z = Math.sin(a) * 0.026, s = kit.mesh(g, new T.ConeGeometry(0.022, 0.13, 4), '#ffffff', x, 0.065, z); s.rotation.set(z * 5, 0, -x * 5) } }), straws.length); straws.forEach((s, i) => wheat.tint(i, ['#dc9a28', '#e6a932', '#cf8e22', '#eab440'][s.i % 4]))

    // ---------- the combines and who drives them ----------
    const RED = ['#d9402f', '#4f9a45', '#d9402f', '#3f78b5'], machines = RED.map((c) => { const m = combine(kit, root, c); m.g.scale.setScalar(0.95); return m }), drivers = ['#4f7a5a', '#c8553c', '#3f6f9f', '#e2a93a'].map((c, i) => person(kit, root, c, { hat: i % 2 ? '#d9402f' : '#4f9a45', hair: ['#e2c069', '#6d4630', '#d9d6cf', '#8a5a34'][i], trousers: '#3a4a66' }, 0.62)), chaff = crowd(root, mould((g) => kit.box(g, '#ffe9a8', 0.03, 0.008, 0.01)), 64)

    // ---------- coffee, with seven kinds of something ----------
    const table = kit.live(root); stand(TU, TV, table.position); table.rotation.y = at.rad; const top = 0.27; kit.box(table, '#c99a63', 0.7, 0.025, 0.34, 0, top - 0.025, 0); for (const a of [-1, 1]) { kit.rod(table, '#a87a4c', [a * 0.27, -0.06, -0.14], [a * 0.27, top - 0.02, 0.14], 0.013); kit.rod(table, '#a87a4c', [a * 0.27, -0.06, 0.14], [a * 0.27, top - 0.02, -0.14], 0.013) } kit.box(table, '#ffffff', 0.5, 0.006, 0.35, 0, top, 0); for (const x of [-0.2, 0, 0.2]) kit.box(table, '#d9402f', 0.03, 0.008, 0.352, x, top, 0)
    kit.disk(table, '#e8eef2', 0.09, 0.012, 0.08, top + 0.006, 0, 0.095, 16); for (let i = 0; i < 7; i++) { const a = i * 1.05, b = kit.ring(table, '#c07a34', 0.018, 0.013, 0.08 + (i < 6 ? Math.cos(a) * 0.055 : 0), top + (i < 6 ? 0.03 : 0.052), i < 6 ? Math.sin(a) * 0.055 : 0); b.rotation.x = Math.PI / 2; kit.ball(table, '#fff6e6', 0.007, 0.08 + (i < 6 ? Math.cos(a) * 0.055 : 0), top + (i < 6 ? 0.044 : 0.066), i < 6 ? Math.sin(a) * 0.055 : 0) }
    const pot = kit.live(table, -0.14, top + 0.008, 0.02); kit.lathe(pot, '#c8402f', [[0, 0], [0.05, 0], [0.052, 0.05], [0.032, 0.1], [0, 0.11]], 0, 0, 0, 12); kit.rod(pot, '#c8402f', [0.045, 0.05, 0], [0.085, 0.095, 0], 0.01); kit.ball(pot, '#23232b', 0.011, 0, 0.115, 0); kit.ring(pot, '#23232b', 0.026, 0.007, -0.055, 0.055, 0)
    const cup = kit.live(table, -0.03, top + 0.008, 0.12); kit.lathe(cup, '#ffffff', [[0, 0], [0.024, 0], [0.036, 0.045], [0.031, 0.045]], 0, 0, 0, 14); kit.disk(cup, '#4a2c1c', 0.031, 0.003, 0, 0.034, 0, 0.031, 14); kit.disk(cup, '#ffffff', 0.052, 0.006, 0, -0.003, 0, 0.055, 14); const splash = kit.live(cup, 0, 0.045, 0); for (let i = 0; i < 6; i++) kit.ball(splash, '#6b4028', 0.008, Math.cos(i) * 0.022, 0.012 * (i % 3), Math.sin(i) * 0.022); kit.ball(splash, '#6b4028', 0.01, 0, 0.045, 0, 0.02)
    const baker = person(kit, root, '#5f86b5', { skirt: '#33415e', scarf: '#d9402f', hair: '#e2c069' }, 0.66), bead = kit.live(root); kit.ball(bead, kit.lit('#bfe6fa'), 0.017, 0, 0, 0, 0.026)
    // Yellow and blue would be too much. It is red, and big enough for the buns.
    const brolly = kit.live(root), dome = kit.live(brolly, -0.04, 0.84, 0.13); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU, R = 0.52, g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0.17, 0, Math.cos(b) * R * 0.6, 0.12, Math.sin(b) * R * 0.6, Math.cos(a) * R * 0.6, 0.12, Math.sin(a) * R * 0.6, Math.cos(a) * R * 0.6, 0.12, Math.sin(a) * R * 0.6, Math.cos(b) * R * 0.6, 0.12, Math.sin(b) * R * 0.6, Math.cos(a) * R, 0, Math.sin(a) * R, Math.cos(b) * R * 0.6, 0.12, Math.sin(b) * R * 0.6, Math.cos(b) * R, 0, Math.sin(b) * R, Math.cos(a) * R, 0, Math.sin(a) * R], 3)); g.computeVertexNormals(); kit.mesh(dome, g, new T.MeshStandardMaterial({ color: i % 2 ? '#ffffff' : '#e0342c', roughness: 0.7, side: T.DoubleSide })) } kit.rod(brolly, '#4a4650', [0, 0, 0], [-0.04, 1.02, 0.13], 0.011)

    // ---------- the weather ----------
    const storm = kit.live(root); storm.rotation.y = at.rad; for (const [x, y, z, r] of [[0, 0, 0, 1.3], [1.6, -0.1, 0.1, 1.1], [-1.6, -0.05, 0, 1.15], [3.2, -0.1, -0.2, 1.0], [-3.2, -0.15, 0.1, 1.05], [4.7, -0.2, 0, 0.8], [-4.7, -0.2, 0, 0.8], [0.7, 0.95, -0.2, 1.1], [-1.1, 0.85, 0, 1.0], [2.4, 0.7, 0, 0.9], [-2.7, 0.65, -0.1, 0.9]]) kit.ball(storm, y > 0.5 ? '#6d7189' : '#4b4f66', r, x, y, z, r * 0.62, r * 0.75)
    const bolts = [-3, 1.2, 3.6].map((x) => { const b = kit.live(storm, x, -4.1, 0); kit.cut(b, kit.lit('#fff3a8'), [[0.3, 3.8], [-0.3, 2.7], [-0.02, 2.75], [-0.5, 1.5], [-0.12, 1.65], [-0.45, 0.2], [0.18, 2.0], [-0.12, 1.92], [0.36, 3.0], [0.06, 2.95], [0.6, 3.8]], 0.03); return b }), FLASH = [1.1, 4.6, 7.4, 9.9, 15.6]
    const wetMat = new T.MeshBasicMaterial({ color: '#cfe4f4', transparent: true, opacity: 0.6, depthWrite: false }), rain = crowd(root, mould((g) => kit.box(g, '#ffffff', 0.007, 0.22, 0.007)), 520, wetMat)

    let calm = false; const p = V(), w = V(), e = new T.Euler(), q = new T.Quaternion(), a = V(), b = V(), size = V(), mid = at.on(0, -0.75).toArray(), SEATS = [[-0.62, 0.02], [-0.68, -0.4], [0.76, -0.4], [0.66, 0.0]], TUNE = '57:.5 60:.5 64:.5 69:.5 67:.5 64:.5 60:.5 62:.5 64:1 57:1 57:.5 60:.5 64:.5 69:.5 72:.5 71:.5 67:.5 64:.5 69:2'
    const thunder = (far: number): void => { sound.hiss({ from: 260, to: 60, dur: 1.5, vol: 0.34 - far }); sound.note(28, { voice: 'organ', dur: 1, vol: 0.12 - far * 0.3 }) }
    return {
      seconds: END,
      cues: [
        [0.35, () => sound.hiss({ from: 1300, to: 1700, dur: 0.6, vol: 0.05 })], ...FLASH.map((f, i): Cue => [f + 0.35 - i * 0.06, () => thunder(0.2 - i * 0.045)]), ...beat(1.6, 0.16, 4, (i) => sound.note(33 + i, { voice: 'organ', dur: 0.15, vol: 0.09 })),
        ...beat(GO, 0.21, 40, (i) => { sound.note(i % 2 ? 33 : 40, { voice: 'organ', dur: 0.12, vol: 0.05 }); sound.hiss({ from: 1500, to: 1100, dur: 0.16, vol: 0.045 }) }), [GO + 0.2, () => sound.tune(TUNE, { bpm: 142, voice: 'brass', vol: 0.055 })],
        [CUT, () => sound.glide(130, 60, { dur: 0.7, vol: 0.08, type: 'triangle' })], [CUT + 0.4, () => sound.tune('76:.5 72:.5 76:.5 79:1', { bpm: 210, voice: 'bell', vol: 0.08 })],
        [DROP, () => { sound.glide(900, 1700, { dur: 0.09, vol: 0.14 }); sound.note(84, { voice: 'glass', dur: 0.4, vol: 0.12 }) }], ...[0.3, 0.45, 0.56, 0.64, 0.7].map((d, i): Cue => [DROP + d, () => sound.glide(1000 + i * 90, 1700, { dur: 0.06, vol: 0.06 })]),
        [RAIN, () => sound.hiss({ from: 2600, to: 2200, dur: 4.2, vol: 0.13 })], [RAIN + 0.35, () => { sound.hiss({ from: 400, to: 1600, dur: 0.14, vol: 0.25 }); sound.note(45, { voice: 'wood', dur: 0.1, vol: 0.25 }) }], [RAIN + 0.9, () => sound.tune('69:.5 73:.5 76:.5 81:2', { bpm: 190, voice: 'brass', vol: 0.07 })], chord(sound, RAIN + 1.7, [45, 57, 61, 64, 69], { dur: 2.2 }),
      ],
      shots: [
        { at: 0, turn: at.turn - 12, pitch: 23, near: 0.098, target: tea.clone().setY(tea.y + 0.3).toArray() }, { at: 1.8, turn: at.turn - 8, pitch: 25, near: 0.105, target: tea.clone().setY(tea.y + 0.3).toArray() }, { at: 3.8, turn: at.turn - 5, pitch: 36, near: 0.24, target: at.on(-2.2, -0.3, 0.2).toArray() }, { at: 6.6, turn: at.turn, pitch: 45, near: 0.42, target: mid }, { at: CUT + 0.6, turn: at.turn, pitch: 47, near: 0.41, target: mid },
        { at: FIKA + 0.1, turn: at.turn + 5, pitch: 26, near: 0.088, target: tea.clone().setY(tea.y + 0.3).toArray() }, { at: DROP + 0.4, turn: at.turn + 5, pitch: 26, near: 0.08, target: tea.clone().setY(tea.y + 0.3).toArray() }, { at: RAIN + 1.4, turn: at.turn + 3, pitch: 27, near: 0.12, target: tea.clone().setY(tea.y + 0.4).toArray() }, { at: 17.2, turn: at.turn, pitch: 46, near: 0.41, target: mid }, { at: END, turn: at.turn, pitch: 46, near: 0.42, target: mid },
      ],
      light: (t) => { const bang = FLASH.some((f) => (t > f && t < f + 0.09) || (t > f + 0.18 && t < f + 0.3)) ? 1 : 0, dark = hold(t, 1, 14, END - 0.8, END); return { night: bang ? 0 : 0.46 * dark, sky: bang ? ['#aeb6d6', '#fff6d8'] : ['#4a5578', '#e8b878'], sun: '#ffd9a0', much: 0.9 * hold(t, 0, 1, END - 0.8, END), dim: bang ? 1.5 : 1 - 0.4 * ramp(t, 3, 11) } },
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.4, END - 0.3, END); if (!calm) calm = quiet(stage, (x, z) => (Math.abs(x) < 7.4 && Math.abs(z - 1.7) < 1.35) || Math.hypot(x - tea.x, z - tea.z) < 1.3)
        teams.forEach(({ i, line, run: way }) => {
          const { g, reel } = machines[i], run = way(t), d = run * line.long; line.at(d, p); line.way(d, 0.14, w)
          if (run >= 1) { p.x += w.x * 0.2; p.y += w.y * 0.2 } at.put(p.x - w.x * 0.1, p.y - w.y * 0.1, 0.012, g.position); g.position.y += 0.004 * Math.sin(t * 40 + i) * (t > 1.6 && run < 1 ? 1 : 0); g.rotation.y = at.along(w.x, w.y); reel.rotation.z = -t * 9 * (run > 0 && run < 1 ? 1 : 0)
          for (let k = 0; k < 16; k++) { const u = (t * 1.3 + k / 16) % 1, n = i * 16 + k, live = run > 0.01 && run < 1; at.put(p.x - w.x * (0.28 + 0.3 * u) + (dice(n, 1) - 0.5) * 0.2 * u, p.y - w.y * (0.28 + 0.3 * u) + (dice(n, 2) - 0.5) * 0.2 * u, 0, a); a.y += 0.13 + 0.16 * hop(u, 0, 1) - 0.1 * u; chaff.put(n, a, q.setFromEuler(e.set(u * 9, n, u * 5)), live ? 1 - u * 0.5 : 0) }
        }); chaff.send()
        const gust = ramp(t, 6, 13), grown = clock.there.value; straws.forEach(({ p: s, size: big, turn, when }, i) => { const cut = part(t, when - 0.06, when); wheat.put(i, s, q.setFromEuler(e.set((0.05 + 0.12 * gust) * Math.sin(t * 2.6 - s.x * 1.5 + s.z), turn, 0.08 * gust)), cut > 0.98 ? 0 : size.set(big, big * (1 - 0.8 * cut) * grown + 1e-3, big)) }); wheat.send()
        // The drivers climb down where the machines stopped, and run.
        const cheer = hold(t, RAIN + 0.9, RAIN + 1.2, END - 0.4, END)
        drivers.forEach(({ g, arms: [l, r] }, i) => { const k = part(t, CUT + 0.1 + 0.05 * i, FIKA - 0.15 + 0.08 * i), [u, v] = SEATS[i]; a.copy(machines[i].g.position); stand(TU + u, TV + v, b); p.lerpVectors(a, b, k); p.y = lerp(at.floor(p.x, p.z) + 0.02, b.y, ramp(k, 0.75, 1)) + 0.045 * (k > 0 && k < 1 ? Math.abs(Math.sin(t * 14 + i)) : 0) + 0.05 * cheer * Math.abs(Math.sin(t * 8 + i)); g.position.copy(p); show(g, pop(part(t, CUT - 0.1 + 0.05 * i, CUT + 0.15 + 0.05 * i)), 0.62); g.rotation.set(-0.3 * hold(t, DROP + 0.25, DROP + 0.45, RAIN + 0.3, RAIN + 0.6), k < 1 ? Math.atan2(b.x - a.x, b.z - a.z) : at.rad + Math.atan2(-u, -v + 0.25), 0); const go = k > 0 && k < 1 ? 1 : 0; l.rotation.x = -0.3 - 0.9 * go * Math.sin(t * 14) - 2.3 * cheer * (i % 2); r.rotation.x = -0.9 + 0.9 * go * Math.sin(t * 14) - 1.6 * cheer * ((i + 1) % 2) })
        // She has seen it coming all day.
        const open = part(t, RAIN + 0.3, RAIN + 0.55), wave = hold(t, 1.2, 1.4, 2.3, 2.6) + hold(t, CUT + 0.3, CUT + 0.5, FIKA - 0.6, FIKA - 0.3), pour = hold(t, 0.2, 0.4, 0.9, 1.1); stand(TU - 0.04, TV - 0.34, p); baker.g.position.copy(p); baker.g.rotation.set(-0.3 * hold(t, DROP + 0.25, DROP + 0.45, RAIN, RAIN + 0.2), at.rad + (Math.PI * 0.9) * hold(t, 1.1, 1.4, CUT + 0.6, CUT + 1.4), 0); baker.arms[1].rotation.set(-0.5 - 1.1 * pour - 1.3 * ramp(t, RAIN + 0.1, RAIN + 0.3), 0, 0); baker.arms[0].rotation.set(-0.5 - 2.1 * wave * (0.8 + 0.2 * Math.sin(t * 14)), 0, 0)
        pot.position.y = top + 0.008 + 0.09 * pour; pot.rotation.z = -0.7 * pour; pot.position.x = -0.14 + 0.02 * pour; pot.position.z = 0.02 + 0.1 * pour
        const fall = part(t, DROP - 0.55, DROP); at.on(TU - 0.03, TV + 0.12, 0, bead.position); bead.position.y = table.position.y + top + 0.05 + 0.9 * (1 - fall * fall); bead.visible = fall > 0 && fall < 1; show(splash, hop(t, DROP, DROP + 0.4) > 0 ? 1 : 0); splash.position.y = 0.045 + 0.1 * hop(t, DROP, DROP + 0.4)
        brolly.visible = t > RAIN + 0.1; at.on(TU + 0.16, TV - 0.24, 0, brolly.position); brolly.position.y = table.position.y + 0.03 + 0.1 * (1 - ramp(t, RAIN + 0.1, RAIN + 0.3)); brolly.rotation.y = at.rad; const o = Math.max(0.08, pop(open)); dome.scale.set(o, lerp(1.7, 1, part(o, 0, 1)), o); dome.position.y = 0.84
        at.on(0, lerp(-12, -5.6, part(t, 0, 10)), 0, storm.position); storm.position.y = lerp(4.4, 3.0, part(t, 0, 10)); storm.scale.setScalar(0.66); bolts.forEach((o, i) => { const f = FLASH.findIndex((g) => (t > g && t < g + 0.12) || (t > g + 0.2 && t < g + 0.42)); o.visible = f >= 0 && f % 3 === i })
        const wet = hold(t, RAIN - 0.1, RAIN + 0.5, END - 0.6, END); for (let i = 0; i < 520; i++) { const u = (t * 2.2 + dice(i, 1)) % 1, close = i < 130, x = close ? TU + (dice(i, 2) - 0.5) * 2.6 : (dice(i, 2) - 0.5) * 15, z = close ? TV + (dice(i, 3) - 0.5) * 1.7 : lerp(-6.4, 2.2, dice(i, 3)); at.on(x, z, 0, p); const roof = Math.hypot(x - TU, z - TV) < 0.5 ? 0.92 : 0; p.y += roof + (close ? 1.7 : 3.6) * (1 - u); rain.put(i, p, q.identity(), dice(i, 5) < wet && Math.hypot(p.x, p.z) < 18.4 ? 1 : 0) } rain.send()
      },
    }
  },
})

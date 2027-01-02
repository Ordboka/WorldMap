import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, onLand, pace, pen } from '@/engine/stagecraft'
import { farmed, ground } from '../ground'
import { FARMED, NAME, PINE, UV, chart, dry, folk, from, hush, inTheWay, lie, reachOf, repaint } from '../stage'

export const title = 'The last stone is a heavy one'
const LOOK = 4, TURN = 8

export default defineFinale({
  text: 'At Sävsjö manor, in the east of the county, there is a stone wall half a kilometre long and between four and ten metres wide. Every stone in it was moved by hand. Nobody needs a wall as wide as that. But they had to put the stones somewhere.',
  source: 'https://www.naturkartan.se/en/kronobergs-lan/stenmur-savsjo-sateri',

  // The real fields of Kronoberg are full of stones. They are rolled off, the wall gets longer and longer, and where they lay the oats ripen. One stone is left, and it has a will of its own.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage)
    const CLONK = [0.75, 1.35, 1.95], GO = 2.7, CLEAR = 11.2, HEAVE = [12.3, 13], EYES = 13.65, STAND = 14.05, WALK = 14.8, THERE = 16.1, CURL = 16.1, SNORE = [17.4, 18.7], END = 19.5
    const land = ground(), floor = dry(), sheet = onLand(stage, NAME, floor, { at: [-8.4, 1.0], wide: 16, yaw: TURN }), { put } = sheet, { aim } = lie(sheet), ry = (TURN * Math.PI) / 180, line = pen(sheet.strokes, 0), reach = reachOf(sheet.strokes, line.starts, (x, y) => put(x, y))
    const O = sheet.strokes.find((s) => s.letter === 4)!, gap = V(O.at(0).x, -0.5), LIES = V(gap.x + 0.06, -1.1), rock = put(LIES.x, LIES.y), rows = [[0, 2], [3, 5], [6, 8]].map(([a, b]) => pen(sheet.strokes.filter((s) => s.letter >= a && s.letter <= b), 0)), lines = [0, 1, 2].map((i) => sheet.strokes.filter((s) => Math.floor(s.letter / 3) === i))
    const far = (h: number, t: number) => pace(t, GO + 0.6, CLEAR - 0.3, 0.06) * rows[h].long, ripe = (x: number, z: number) => { const r = reach(x, z); return 5.2 + 5.6 * part(x, -16, 9) + (r.far < 0.5 ? 0.8 : 0) }
    const u = { now: { value: 0 }, there: { value: 0 }, gold: { value: chart((x, z) => [ripe(x, z) / 25, land.own(x, z) ? 1 : 0, 0, 0], 210) } }
    repaint(stage, 'stones', u, (x, z, kind) => (inTheWay(reach, x, z, kind === PINE ? 0.3 : 0.36) || Math.hypot((x - rock.x + 0.35) * 0.8, z - rock.z - 0.35) < 1.05 ? 0.1 : -1), {
      head: `uniform sampler2D gold;uniform float now,there;${UV}${FARMED}`,
      color: `if(home.z==0.){vec4 g=texture2D(gold,uvOf(w.xz));float f=farmed(w.xz)*step(.5,g.g)*there,k=smoothstep(0.,1.6,now-g.r*25.),n=grain(w.xz*vec2(5.,26.));c=mix(c,mix(vec3(.30,.20,.11),vec3(.92,.60,.10)+.10*n,k),f*(.72+.2*n));}`,
    })

    // ---------- every stone, in the field where it lay and in the wall where it ends up ----------
    const beds: [number, number][] = []; for (let i = 0; i < 5000; i++) { const x = -17 + 21 * dice(i, 1), z = -4 + 11 * dice(i, 2); if (farmed(x, z) && land.own(x, z) && !land.near(x, z, 0.1) && !land.reserved(x, z, 0.1) && reach(x, z).far > 0.3) beds.push([x, z]) }
    const wall = lines.flatMap((mine, h) => mine.flatMap((s, j) => [0, 1, 2].flatMap((up) => dots([s], up > 1 ? 0.1 : 0.062).map((d, k, all) => ({ ...d, up, h, at: rows[h].starts[j] + ((k + 0.5) / all.length) * s.long }))))).filter((d) => !(d.letter === 4 && Math.abs(d.x - gap.x) < 0.13 && d.y < -0.3))
    const GREY = ['#d3cfc4', '#bcb9b1', '#e6e1d5', '#c9c7c0', '#b3b9a6', '#f0ebde'], p = V(), q = new T.Quaternion(), e = new T.Euler(), s3 = V(), heap = crowd(root, new T.DodecahedronGeometry(1, 0), wall.length, new T.MeshStandardMaterial({ roughness: 0.95, flatShading: true })); heap.mesh.castShadow = true
    const reached = (h: number, d: number) => { let a = GO, b = CLEAR; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (far(h, m) < d) a = m; else b = m } return a }
    const stones = wall.map((d, i) => {
      const side = d.up > 1 ? 0 : d.up ? 0.03 : -0.03, b = put(d.x - Math.sin(d.turn) * side, d.y + Math.cos(d.turn) * side), r = (d.up > 1 ? 0.075 : 0.088) * (0.8 + 0.45 * dice(i, 3)); let bed = beds[0], best = 99
      for (let k = 0; k < 24; k++) { const o = beds[Math.floor(dice(i, 20 + k) * beds.length)], m = Math.abs(Math.hypot(o[0] - b.x, o[1] - b.z) - 0.9); if (m < best) { best = m; bed = o } }
      const a = V(bed[0], floor(bed[0], bed[1]) + r * 0.4, bed[1]), roll = 0.45 + 0.22 * a.distanceTo(b); b.y += r * 0.5 + (d.up > 1 ? 0.13 : 0); heap.tint(i, d.up > 1 && i % 5 === 0 ? '#86a35c' : GREY[Math.floor(dice(i, 8) * GREY.length)]); return { d, a, b, r, roll, at: reached(d.h, d.at) + 0.12 * dice(i, 6), spin: dice(i, 7) * 6, i }
    })

    // ---------- three at the end of each wall, and somebody with a crowbar in the fields ----------
    const COATS = ['#c8503f', '#4a6f9a', '#e0b050', '#5f8a6a', '#b0608a', '#d8843f', '#f0ead8', '#3f7a8a', '#a84a3a'], look = (i: number) => ({ hair: ['#8a5a34', '#d9b25a', '#c9c5bd', '#3a2c26'][i % 4], trousers: '#4a4640', ...(i % 2 ? { skirt: '#4a4f66', scarf: ['#f4efe3', '#e8b84a', '#a8c8d8'][i % 3] } : { hat: ['#6a5038', '#c9a868', '#4a4038'][i % 3] }) })
    const team = COATS.map((c, i) => folk(kit, root, c, look(i), 0.92)), hoe = kit.live(root); kit.rod(hoe, '#a87a4c', [0, 0, 0], [0, 0, 0.5], 0.014); kit.box(hoe, '#7f8a92', 0.13, 0.12, 0.02, 0, -0.12, 0.49)
    const digs: [number, number][] = []; for (const [x, z] of beds) if (digs.length < 12 && land.free(x, z, 0.12) && reach(x, z).far > 0.45 && digs.every(([a, b]) => Math.hypot(a - x, b - z) > 1.9)) digs.push([x, z])
    const diggers = digs.map(([x, z], i) => { const f = folk(kit, root, COATS[(i * 4 + 1) % 9], look(i + 1), 0.8), bar = kit.live(f.g, 0, 0.2, 0.12); kit.rod(bar, '#8a6844', [0, 0.1, 0], [0, -0.16, 0.42], 0.016); f.g.position.set(x, floor(x, z), z); return { ...f, bar, i } })
    const lever = kit.live(root); kit.rod(lever, '#8a6844', [0, 0, 0], [0, 0, 1], 0.022)

    // ---------- the last stone ----------
    const troll = kit.live(root), skin = '#c4c1b5', body = kit.live(troll), moss = '#6f9a4a', rough = (c: string) => new T.MeshStandardMaterial({ color: c, roughness: 0.95, flatShading: true }); const lump = kit.mesh(body, new T.DodecahedronGeometry(1, 1), rough(skin)); lump.scale.set(0.42, 0.34, 0.36); lump.position.y = 0.3
    const cap = kit.mesh(body, new T.DodecahedronGeometry(1, 1), rough(moss)); cap.scale.set(0.35, 0.2, 0.3); cap.position.set(-0.02, 0.5, -0.03); kit.spruce(body, -0.1, -0.05, 0.34, 0.66, { color: '#33764f' }); for (const [x, y, z] of [[0.16, 0.66, 0.04], [0.06, 0.7, -0.08], [0.22, 0.6, -0.08]]) kit.ball(body, '#d8202c', 0.022, x, y, z)
    const head = kit.live(troll), face = '#c9bfa8'; kit.ball(head, face, 0.21, 0, 0, 0, 0.18, 0.19); const nose = kit.ball(head, '#c99a86', 0.065, 0, -0.03, 0.22, 0.06, 0.12); nose.rotation.x = 0.35; for (const s of [-1, 1]) { const ear = kit.cone(head, face, 0.055, 0.2, s * 0.17, 0.02, 0, 6); ear.rotation.z = -s * 1.15; kit.ball(head, moss, 0.09, s * 0.09, 0.15, -0.04, 0.07, 0.11) } kit.ball(head, moss, 0.12, 0, 0.16, -0.05, 0.08, 0.12); kit.box(head, '#6a4a40', 0.13, 0.014, 0.02, 0, -0.105, 0.155)
    const eyes = [-1, 1].map((s) => { const o = kit.live(head, s * 0.078, 0.045, 0.165); kit.ball(o, '#fdf6d8', 0.042, 0, 0, 0, 0.042, 0.03); kit.ball(o, '#241d2b', 0.018, 0, -0.004, 0.028); return o }), lids = [-1, 1].map((s) => { const o = kit.live(head, s * 0.078, 0.045, 0.168); kit.ball(o, '#b0a58e', 0.046, 0, 0, 0, 0.046, 0.034); return o }); void eyes
    const legs = [-1, 1].map((s) => { const l = kit.live(troll, s * 0.17, 0.3, 0); kit.rod(l, skin, [0, 0, 0], [0, -0.24, 0], 0.085); kit.ball(l, skin, 0.12, 0, -0.25, 0.05, 0.06, 0.16); return l }), arms = [-1, 1].map((s) => { const a = kit.live(troll, s * 0.36, 0.6, 0.02); kit.rod(a, skin, [0, 0, 0], [s * 0.07, -0.34, 0.03], 0.065); kit.ball(a, face, 0.09, s * 0.075, -0.39, 0.04); return a })
    const zs = [0, 1, 2].map(() => { const g = kit.live(root); for (const [a, b] of [[[-0.5, 0.5, 0], [0.5, 0.5, 0]], [[0.5, 0.5, 0], [-0.5, -0.5, 0]], [[-0.5, -0.5, 0], [0.5, -0.5, 0]]] as [[number, number, number], [number, number, number]][]) kit.rod(g, kit.lit('#fdfaf0'), a, b, 0.12); return g })

    const mid = aim(0, -0.1), WORK = '55:.5 55:.5 59:.5 62:.5 60:.5 59:.5 57:1 54:.5 54:.5 57:.5 60:.5 59:.5 57:.5 55:1 55:.5 59:.5 62:.5 67:.5 66:.5 64:.5 62:1 60:.5 59:.5 57:.5 54:.5 55:2', T0 = from(LOOK)
    return {
      seconds: END,
      cues: [
        ...CLONK.map((c, i): Cue => [c, () => { sound.note(88 + i * 3, { voice: 'glass', dur: 0.3, vol: 0.12 }); sound.note(52, { voice: 'wood', dur: 0.08, vol: 0.3 }); sparks.burst(rock.clone().add(V(-0.3, 0.3, 0.2)), { n: 7, colors: ['#ffe9a0', '#ffffff'], up: 1.1, speed: 0.9, size: 0.022 }) }]), [2.3, () => sound.tune('55:.5 51:1', { bpm: 190, voice: 'brass', vol: 0.05 })],
        [GO + 0.4, () => sound.tune(`${WORK} r:.5 ${WORK}`, { bpm: 214, voice: 'wood', vol: 0.14 })], ...beat(GO + 0.4, 0.1, 80, (i) => sound.note(38 + ((i * 7) % 11), { voice: 'wood', dur: 0.05, vol: 0.09 + 0.07 * (i % 3 === 0 ? 1 : 0) })), ...beat(GO + 0.4, 1.12, 7, (i) => { for (const n of [[43, 50, 59], [42, 50, 57], [43, 50, 59], [40, 47, 55], [45, 52, 60], [42, 50, 57], [43, 50, 59]][i]) sound.note(n, { voice: 'organ', dur: 1.1, vol: 0.025 }) }),
        ...HEAVE.map((h, i): Cue => [h, () => { sound.glide(120 + i * 20, 190 + i * 30, { dur: 0.45, type: 'sawtooth', vol: 0.05 }); sound.note(31, { voice: 'wood', dur: 0.2, vol: 0.25 }) }]), [EYES, () => [0, 0.16].forEach((delay) => sound.note(74, { voice: 'wood', dur: 0.06, vol: 0.18, delay }))], [STAND, () => { sound.glide(60, 110, { dur: 0.8, type: 'sawtooth', vol: 0.09 }); sound.hiss({ from: 300, to: 700, dur: 0.7, vol: 0.14 }); sparks.burst(rock.clone().setY(rock.y + 0.1), { n: 22, colors: ['#7a5a40', '#694b34'], up: 1.3, speed: 1, size: 0.04 }) }], [STAND + 0.1, () => sound.tune('79:.2 84:.2 79:.3', { bpm: 330, voice: 'glass', vol: 0.06 })],
        ...beat(WALK + 0.12, 0.32, 4, (i) => sound.note(29 + (i % 2) * 3, { voice: 'wood', dur: 0.25, vol: 0.35 })), [CURL + 0.4, () => { sound.note(33, { voice: 'wood', dur: 0.4, vol: 0.3 }); sound.hiss({ from: 700, to: 250, dur: 0.6, vol: 0.12 }) }], ...SNORE.map((s): Cue => [s - 0.35, () => { sound.glide(70, 98, { dur: 0.55, type: 'sawtooth', vol: 0.09 }); sound.hiss({ from: 900, to: 350, dur: 0.6, vol: 0.09, delay: 0.55 }) }]), [SNORE[0] + 0.1, () => { perform('vaxjo'); sound.tune('67:.5 71:.5 74:.5 79:2', { bpm: 200, voice: 'glass', vol: 0.09 }) }], chord(sound, SNORE[0] + 0.1, [43, 50, 55, 59, 62], { dur: 2 }),
      ],
      shots: [
        { at: 0, turn: T0 + 6, pitch: 24, near: 0.105, target: aim(LIES.x, LIES.y, 0.45) }, { at: 2.2, turn: T0 + 4, pitch: 27, near: 0.125, target: aim(LIES.x, LIES.y + 0.05, 0.45) }, { at: 4.4, turn: T0, pitch: 38, near: 0.34, target: aim(-1, 0, 0.3) }, { at: 7, turn: T0, pitch: 47, near: 0.545, target: mid }, { at: CLEAR, turn: T0, pitch: 47, near: 0.535, target: mid },
        { at: HEAVE[0] - 0.1, turn: T0 - 3, pitch: 26, near: 0.13, target: aim(LIES.x, LIES.y + 0.05, 0.45) }, { at: STAND, turn: T0 - 3, pitch: 26, near: 0.125, target: aim(LIES.x, LIES.y + 0.05, 0.45) }, { at: THERE, turn: T0 - 1, pitch: 31, near: 0.16, target: aim(gap.x, -0.65, 0.4) }, { at: CURL + 0.8, turn: T0, pitch: 32, near: 0.17, target: aim(gap.x, -0.55, 0.4) }, { at: SNORE[0] + 0.6, turn: T0, pitch: 47, near: 0.53, target: mid }, { at: END, turn: T0, pitch: 47, near: 0.52, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#8fb0c4', '#f6e6bd'], sun: '#ffe6b0', much: 0.7 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.5, END - 0.4, END)
        // ---------- off the field, into the wall ----------
        stones.forEach(({ d, r, a, b, at, roll, spin, i }) => {
          const k = part(t, at - roll, at), s = r * hold(t, 0, 0.4, END - 0.3, END + 0.1); p.lerpVectors(a, b, k); if (k > 0 && k < 1) p.y = Math.max(p.y, floor(p.x, p.z) + r * 0.6) + 0.13 * Math.abs(Math.sin(k * Math.PI * 3)); if (k >= 1) p.y += 0.04 * boing(t, at, 26, 9) + SNORE.reduce((m, q0) => m + 0.13 * hop(t, q0 + Math.abs(d.x - gap.x) * 0.06, q0 + 0.3 + Math.abs(d.x - gap.x) * 0.06), 0)
          heap.put(i, p, q.setFromEuler(e.set(spin + k * 9, spin * 2, k * 7)), s3.set(s * 1.18, s * 0.9, s))
        }); heap.send()

        // ---------- the people ----------
        const run = ramp(t, CLEAR - 0.3, HEAVE[0] - 0.3), push = HEAVE.reduce((m, h) => m + hold(t, h - 0.12, h + 0.12, h + 0.35, h + 0.5), 0), flee = ramp(t, STAND - 0.2, STAND + 0.25), glad = hold(t, SNORE[0] + 0.2, SNORE[0] + 0.5, END - 0.4, END)
        team.forEach((f, i) => {
          const h = Math.floor(i / 3), j = i % 3, me = i === 3, at = rows[h].at(Math.max(0, far(h, t) - 0.03 - j * 0.09)), side = j === 1 ? -0.13 : 0.12, way = rows[h].way(far(h, t), 0.15), post = [[-0.36, 0.02], [-0.4, -0.13], [-0.32, 0.13]][j]; let x = at.x - way.y * side, y = at.y + way.x * side, a = ry + Math.atan2(way.x, -way.y), lean = 0, up = 0
          const early = 1 - ramp(t, GO, GO + 0.7); if (h === 1 && early > 0) { x = lerp(x, LIES.x + post[0] * 0.92 - 0.05, early); y = lerp(y, LIES.y + post[1], early); a = ry + 1.55 }
          const work = t > GO && t < CLEAR - 0.2 ? 1 : 0, stoop = work * (0.5 + 0.5 * Math.sin(t * 8.4 + i * 1.9)); lean = 0.7 * stoop; up = 0.03 * work * Math.abs(Math.sin(t * 8.4 + i))
          if (h === 1 && run > 0) { x = lerp(x, LIES.x + post[0], run) + 0.02 * push; y = lerp(y, LIES.y + post[1], run); a = ry + 1.55; lean = 0.3 * run + 0.2 * push; up = 0.05 * Math.abs(Math.sin(t * 16 + i)) * (run < 1 ? 1 : 0); if (flee) { x -= 0.3 * flee; up = 0.25 * hop(flee, 0, 1); lean *= 1 - flee; a -= 0.5 * ramp(t, WALK, THERE) } }
          put(x, y, 0, p); f.g.position.copy(p); f.g.position.y += up + 0.07 * glad * Math.abs(Math.sin(t * 8 + i)); f.g.rotation.set(lean, a, 0, 'YXZ'); f.g.scale.setScalar(0.92 * hold(t, 0, 0.3, END - 0.25, END + 0.1))
          const swing = me ? CLONK.reduce((m, c) => m + hold(t, c - 0.36, c - 0.16, c - 0.1, c), 0) : 0, dig = me && t < 2.2; f.arms.forEach((m, s) => m.rotation.set(dig ? -1 - 1.1 * swing : h === 1 && run > 0 ? lerp(-1.5, -0.3, ramp(t, WALK, THERE)) * run - 2.4 * glad : work ? -1.1 - 1.4 * (1 - stoop) : -0.2 - 2.4 * glad, 0, dig ? (s ? -0.25 : 0.25) : 0))
          if (me) { f.g.updateMatrix(); const fly = part(t, 2.3, 2.85); p.set(0.02, 0.22 + 0.24 * swing, 0.12).applyMatrix4(f.g.matrix); hoe.visible = t < GO + 0.5; hoe.position.copy(p); hoe.rotation.set(0.1 - 1.25 * swing, a, 0, 'YXZ'); if (fly > 0) { hoe.position.copy(put(lerp(LIES.x - 0.36, LIES.x - 0.75, fly), LIES.y)); hoe.position.y += 0.06 + 0.2 * (1 - fly) + 0.5 * hop(fly, 0, 1); hoe.rotation.x = 6.28 * fly } }
        })
        diggers.forEach(({ g, arms: m, bar, i }) => { const k = Math.sin(t * 5 + i * 1.7), on = hold(t, 0.2, 0.6, END - 0.4, END); g.visible = on > 0.02; g.scale.setScalar(Math.max(0.01, 0.8 * on)); g.rotation.set(t < CLEAR ? 0.18 + 0.16 * k : 0, i * 2.1, 0, 'YXZ'); bar.rotation.x = 0.25 * k; bar.visible = t < CLEAR; m.forEach((a) => a.rotation.set(t < CLEAR ? -1.1 + 0.3 * k : -0.2 - 2.4 * glad, 0, 0)); g.position.y = floor(g.position.x, g.position.z) + 0.06 * glad * Math.abs(Math.sin(t * 8 + i)) })
        const pry = hold(t, HEAVE[0] - 0.4, HEAVE[0] - 0.2, STAND - 0.15, STAND + 0.1); lever.visible = pry > 0.02; lever.position.copy(put(LIES.x - 0.42, LIES.y - 0.03)); lever.position.y += 0.42 - 0.12 * push; lever.rotation.set(0.42 - 0.12 * push, ry + Math.PI / 2, 0, 'YXZ'); lever.scale.set(1, 1, 0.72 * Math.max(0.01, pry))

        // ---------- and then it opens its eyes ----------
        const rise = ramp(t, STAND, STAND + 0.55) * (1 - ramp(t, CURL, CURL + 0.6)), go = part(t, WALK, THERE), step = go > 0 && go < 1 ? 1 : 0, sleep = ramp(t, CURL + 0.35, CURL + 0.6), breath = SNORE.reduce((m, s) => m + hold(t, s - 0.4, s + 0.05, s + 0.15, s + 0.6), 0), big = lerp(0.84, 0.66, ramp(t, WALK, THERE)) * hold(t, 0, 0.35, END - 0.3, END)
        put(lerp(LIES.x, gap.x, ramp(go, 0, 1)), lerp(LIES.y, gap.y - 0.01, ramp(go, 0, 1)), 0, p); troll.position.copy(p); troll.position.y += 0.05 * step * Math.abs(Math.sin(go * Math.PI * 4)) - 0.06 * (1 - rise); const turn = ry + lerp(-0.7 * hold(t, STAND + 0.2, STAND + 0.6, WALK - 0.1, WALK), 0, 0) + Math.PI * hold(t, WALK - 0.1, WALK + 0.15, THERE - 0.15, CURL + 0.3)
        troll.rotation.set(0.02 * Math.sin(t * 40) * push, turn, 0.09 * step * Math.sin(go * Math.PI * 4) + 0.04 * push, 'YXZ'); troll.scale.set(big * (1 + 0.05 * breath), big * (1 + 0.1 * breath), big * (1 + 0.05 * breath)); troll.visible = big > 0.02
        body.position.y = 0.26 * rise; head.position.set(0, lerp(0.24, 0.66, rise), lerp(0.19, 0.33, rise)); head.rotation.set(lerp(0.3, 0.05, rise), 0.6 * hold(t, STAND + 0.5, STAND + 0.6, STAND + 0.7, STAND + 0.8), 0); const awake = ramp(t, EYES - 0.35, EYES - 0.1); head.scale.setScalar(Math.max(0.01, awake)); head.visible = awake > 0.02
        const shut = 1 - ramp(t, EYES, EYES + 0.08) * (1 - sleep) + hold(t, EYES + 0.2, EYES + 0.25, EYES + 0.29, EYES + 0.35); lids.forEach((l) => l.scale.set(1, Math.max(0.01, Math.min(1, shut)), 1))
        legs.forEach((l, i) => { l.visible = rise > 0.05; l.scale.setScalar(Math.max(0.05, rise)); l.rotation.x = 0.6 * step * Math.sin(go * Math.PI * 4 + i * Math.PI) }); arms.forEach((m, i) => { m.visible = rise > 0.05; m.scale.setScalar(Math.max(0.05, rise)); m.rotation.set(-0.5 * step * Math.sin(go * Math.PI * 4 + i * Math.PI) - 2.4 * hold(t, STAND + 0.35, STAND + 0.55, STAND + 0.6, STAND + 0.75), 0, 0) })
        zs.forEach((z, i) => { const k = part(t, SNORE[0] - 0.4 + i * 0.4, SNORE[0] + 1.4 + i * 0.4); z.visible = k > 0 && k < 1; z.position.copy(put(gap.x, gap.y)); z.position.x += 0.25 + 0.7 * k; z.position.y += 0.7 + 1.5 * k; z.rotation.set(0, ry, 0.25 * Math.sin(k * 8)); z.scale.setScalar(Math.max(0.01, (0.18 + 0.22 * k) * pop(part(k, 0, 0.15)) * (1 - part(k, 0.85, 1)))) })
      },
    }
  },
})

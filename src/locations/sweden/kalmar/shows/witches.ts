import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { away, beat, chord, crowd, onLand, pace, pen } from '@/engine/stagecraft'
import { ground } from '../ground'
import { NAME, UP, V, WIDER, folk, from, hush, plot } from '../stage'

export const title = 'Three brooms and a fog'
const YAW = 107, SHORE = 172, MID: [number, number] = [8.55, -10.1], WIDE = 12

export default defineFinale({
  text: 'An Easter witch ought to have a coffee pot. It has nothing to do with coffee: it stands for the jar in which the witches of old kept their ointment. Children carry one from door to door before Easter, and hope that somebody will put sweets in it.',
  source: 'https://www.nordiskamuseet.se/en/traditions-celebrations/easter/',

  // Coffee is ready on Blå Jungfrun, but fog has covered the sea and the guests cannot find it. Luckily every one of them has brought a broom. The last one brakes a little hard.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), isle = land.spot('stone'), SWEEP = 3.5, SWEPT = 11.2, FALL = 12.55, PARTY = 13.9, WET = 16.2, END = 19.4
    hush(stage)
    const name = onLand(stage, NAME, () => 0.05, { at: MID, wide: WIDE, yaw: YAW, own: WIDER }), S = name.size

    // ---------- fog on the sea, and what the brooms do to it ----------
    // Each witch has two letters. The one who falls off ends on the K, which is nearest to the coffee.
    const jobs = [[5, 4], [3, 2], [1, 0]].map((letters, n) => { const strokes = letters.flatMap((l) => name.strokes.filter((s) => s.letter === l)), line = pen(strokes, 0.18); return { strokes, line, from: SWEEP + n * 0.25, to: SWEPT - (2 - n) * 0.35 } }), far = (n: number, t: number) => jobs[n].line.long * pace(t, jobs[n].from, jobs[n].to, 0.08)
    const trail = jobs.flatMap(({ line, from, to }) => { const out: { x: number; z: number; t: number; w: T.Vector3 }[] = []; for (let k = 0; k <= 560; k++) { const t = lerp(from, to, k / 560), d = line.long * pace(t, from, to, 0.08); if (!line.down(d)) continue; const v = line.at(d), a = name.put(v.x, v.y), b = line.way(d), c = name.put(v.x + b.x, v.y + b.y).sub(a).normalize(); out.push({ x: a.x, z: a.z, t, w: c }) } return out })
    const right = V(Math.cos((YAW * Math.PI) / 180), 0, -Math.sin((YAW * Math.PI) / 180)), front = V(Math.sin((YAW * Math.PI) / 180), 0, Math.cos((YAW * Math.PI) / 180)), tufts: { p: T.Vector3; r: number; at: number; push: T.Vector3; edge: number; i: number }[] = [], GAP = 0.135
    for (let u = -7.3; u <= 7.1; u += GAP) for (let v = -2.55; v <= 2.4; v += GAP) {
      const i = tufts.length + Math.round(u * 91), a = u + (dice(i, 1) - 0.5) * 0.14, b = v + (dice(i, 2) - 0.5) * 0.14, p = V(MID[0], 0, MID[1]).addScaledVector(right, a).addScaledVector(front, b)
      if (!land.inside(p.x, p.z) || land.height(p.x, p.z) > 0) continue
      let best = 99, hit = trail[0]; for (const q of trail) { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < best) { best = d; hit = q } }
      // A bank of fog and not a carpet: thin and torn at the edges, and whole only around what is going to be swept.
      const edge = (Math.abs(a) < WIDE / 2 && Math.abs(b) < S / 2 ? 0.4 : 1) * Math.max(0, best - 0.12 * S) / (0.3 * S * (1 + 0.62 * Math.sin(a * 1.9 + 1.1 * Math.sin(b * 2.3)) * Math.sin(b * 1.7 - a * 0.6))); if (edge > 1) continue
      const side = (p.x - hit.x) * hit.w.z - (p.z - hit.z) * hit.w.x > 0 ? 1 : -1; tufts.push({ p, r: (0.12 + 0.035 * dice(i, 3)) * (1 - 0.45 * edge ** 3), at: best < 0.1 * S + 0.055 ? hit.t : 99, push: V(hit.w.z * side, 0, -hit.w.x * side), edge, i })
    }
    const fog = crowd(root, new T.IcosahedronGeometry(1, 1), tufts.length, new T.MeshStandardMaterial({ color: '#e6edf6', roughness: 1, emissive: '#8fa6c8', emissiveIntensity: 0.32 })); fog.mesh.castShadow = false

    // ---------- three witches of the friendly kind ----------
    const LOOK = [['#7a3f6f', '#d9a63a', '#4a3f6a'], ['#3f6f5a', '#c9503f', '#7a4a34'], ['#b5482f', '#3f78b5', '#5a4a3a']] as const
    const witches = LOOK.map(([coat, scarf, skirt], n) => {
      const g = kit.live(root), broom = kit.live(g); kit.rod(broom, '#9a7448', [0.42, 0.03, 0], [-0.36, 0, 0], 0.014); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; kit.rod(broom, ['#c9a26e', '#b78d56', '#d8b680'][i % 3], [-0.32, 0, 0], [-0.62, 0.075 * Math.sin(a) - 0.02, 0.075 * Math.cos(a)], 0.017) } kit.ring(broom, '#a8392f', 0.034, 0.012, -0.36, 0, 0).rotation.y = Math.PI / 2
      const seat = kit.live(g, 0.02, -0.06, 0), who = folk(kit, seat, coat, { scarf, skirt, skin: '#f0c09a' }, 0.86); who.g.rotation.y = Math.PI / 2; for (const s of [-1, 1]) { kit.ball(who.g, '#e8806a', 0.02, s * 0.055, 0.405, 0.074, 0.02, 0.012); kit.box(who.g, scarf, 0.04, 0.03, 0.02, s * 0.022, 0.33, 0.082) } kit.box(who.g, '#f2ece0', 0.1, 0.16, 0.012, 0, 0.05, 0.125)
      who.arms.forEach((a, i) => { a.rotation.x = -1.0; a.rotation.z = i ? -0.3 : 0.3 })
      if (n < 2) { const pot = kit.live(g, 0.32, -0.1, 0); kit.lathe(pot, '#c9763a', [[0, 0], [0.05, 0], [0.056, 0.03], [0.035, 0.08], [0.03, 0.085], [0, 0.09]], 0, -0.03, 0, 12); kit.rod(pot, '#c9763a', [0.04, 0, 0], [0.085, 0.045, 0], 0.01) }
      return { g, broom, seat, who }
    })
    const cat = (p: T.Object3D) => { const g = kit.live(p); kit.ball(g, '#1f1d26', 0.055, 0, 0.055, 0, 0.065, 0.045); kit.ball(g, '#1f1d26', 0.042, 0.04, 0.14, 0, 0.038); for (const s of [-1, 1]) { kit.cone(g, '#1f1d26', 0.016, 0.035, 0.035, 0.165, s * 0.024, 4); kit.ball(g, '#ffe25a', 0.009, 0.077, 0.148, s * 0.016) } const tail = kit.live(g, -0.05, 0.03, 0); kit.tube(tail, '#1f1d26', [[0, 0, 0], [-0.07, 0.01, 0], [-0.1, 0.07, 0], [-0.08, 0.13, 0]], 0.012); g.scale.setScalar(1.25); return Object.assign(g, { tail }) }
    const puss = cat(witches[2].g); puss.position.set(-0.22, 0.01, 0)

    // ---------- coffee on the island ----------
    const PY = isle.y, { g: spot, aim, out } = plot(stage, isle.x, PY, isle.z, SHORE), HIGH = 0.02, table = kit.live(spot, 0, HIGH, 0); away(root, stage.target('stone'))
    // The island of the map has a show of its own on it, so here it is once more, with room for guests.
    kit.ball(spot, '#a8837a', 1.0, 0, -0.17, -0.12, 0.62, 0.88); kit.ball(spot, '#b48f84', 0.62, -0.35, -0.02, -0.3, 0.62, 0.5); kit.disk(spot, '#b9988c', 0.95, 0.12, 0.1, -0.12, 0.34, 0.86, 26); for (const [x, z, h] of [[-0.75, -0.2, 0.36], [0.62, -0.42, 0.42], [-0.62, -0.55, 0.45]]) kit.spruce(spot, x, z, h, 0.12, { color: '#35583f' })
    const TOPY = 0.22; table.position.set(0.1, 0, 0.62); kit.box(table, '#f4efe3', 0.62, 0.018, 0.34, 0, TOPY, 0); kit.box(table, '#c8453a', 0.62, 0.02, 0.05, 0, TOPY, 0); for (const x of [-0.24, 0.24]) kit.box(table, '#8a6a4c', 0.03, TOPY, 0.24, x, 0, 0)
    const pot = kit.live(table, -0.02, TOPY + 0.02, 0); kit.lathe(pot, '#d07f3e', [[0, 0], [0.085, 0], [0.095, 0.05], [0.055, 0.14], [0.05, 0.15], [0, 0.17]], 0, 0, 0, 16); kit.rod(pot, '#d07f3e', [0.07, 0.05, 0], [0.15, 0.13, 0], 0.017); kit.tube(pot, '#5a3f2c', [[-0.05, 0.14, 0], [-0.13, 0.13, 0], [-0.13, 0.05, 0], [-0.08, 0.04, 0]], 0.012); kit.ball(pot, '#3a2c28', 0.018, 0, 0.18, 0)
    const cups = [-0.22, -0.11, 0.2, 0.26].map((x, i) => { const c = kit.live(table, x, TOPY + 0.018, [0.07, -0.08, -0.07, 0.08][i]); kit.disk(c, '#ffffff', 0.024, 0.036, 0, 0, 0, 0.031, 12); kit.disk(c, '#5a3420', 0.026, 0.003, 0, 0.035, 0, 0.026, 12); return c }), buns = kit.live(table, 0.1, TOPY + 0.02, 0.09); for (let i = 0; i < 4; i++) kit.ball(buns, '#d99a4a', 0.032, (i % 2) * 0.05, 0.015 + (i > 2 ? 0.03 : 0), Math.floor(i / 2) * 0.045, 0.024)
    const steam = Array.from({ length: 5 }, () => { const o = kit.live(table); kit.ball(o, kit.glass('#ffffff', 0.4), 0.035); return o }), lamp = kit.live(table, -0.72, 0, -0.1); kit.rod(lamp, '#4a3f38', [0, 0, 0], [0, 0.5, 0], 0.012); kit.ball(lamp, kit.lit('#ffd98a'), 0.045, 0, 0.52, 0); kit.halo(lamp, '#ffb85c', 1.5, 0, 0.5, 0, { strength: 0.6, always: true })
    const host = folk(kit, spot, '#5a6f9a', { scarf: '#efe9da', skirt: '#33415e' }, 0.86), HOST = V(-0.16, 0.03, 0.36)
    const moon = kit.live(root); kit.ball(moon, kit.lit('#fff3cf'), 0.9); kit.halo(moon, '#cfe0ff', 5, 0, 0, 0, { strength: 0.55, always: true })

    const shore = V(Math.sin((SHORE * Math.PI) / 180), 0, Math.cos((SHORE * Math.PI) / 180))
    // ---------- ways through the air ----------
    const PLACES = [V(0.31, 0.03, 0.37), V(-0.4, 0.0, 0.62), V(0.46, 0.0, 0.36)], q = new T.Quaternion(), v = V(), a = V(), b = V(), e = new T.Euler()
    const onPen = (n: number, t: number, o = V()) => { const d = far(n, t), k = jobs[n].line.at(d); name.put(k.x, k.y, 0, o); return o.setY(0.36 + k.z * S * 0.8) }
    const before = jobs.map((_, n) => { const s = onPen(n, jobs[n].from), c = V(isle.x, 0, isle.z), side = [0.5, -0.4, 0.1][n]; return new T.CatmullRomCurve3([c.clone().add(V(-4.5, 2.1, 5.5 + n)), c.clone().add(V(0.9 + side, 1.05 + 0.18 * n, 2.0)), c.clone().add(V(2.4 + side, 1.0 + 0.15 * n, 0.1)), c.clone().add(V(3.4, 1.15, -3.2 - n)).lerp(s.clone().setY(1), 0.25), s.clone().add(V(0.1, 0.5, 0.5)), s], false, 'centripetal') })
    const after = jobs.map((j, n) => { const s = onPen(n, j.to), c = out(PLACES[n].x, 0.26, PLACES[n].z); return new T.CatmullRomCurve3([s, s.clone().addScaledVector(front, 0.8).setY(1.0), c.clone().addScaledVector(shore, 2.2).setY(1.3), c.clone().addScaledVector(shore, 0.55).setY(0.75), c], false, 'centripetal') })
    const DROP = onPen(2, SWEPT), LANDED = [PARTY + 1.0, PARTY + 0.7, PARTY + 1.35], WAY = V(DROP.x, 0, DROP.z)
    // A lap of honour, which is where pride comes in.
    const lap = new T.CatmullRomCurve3([DROP, DROP.clone().addScaledVector(right, 0.7).addScaledVector(front, 0.45).setY(0.6), DROP.clone().addScaledVector(right, 1.0).addScaledVector(front, -0.4).setY(0.8), DROP.clone().addScaledVector(front, -0.75).setY(0.75), DROP.clone().addScaledVector(right, -0.75).setY(0.62), DROP.clone().addScaledVector(front, 0.2).setY(0.5)], false, 'centripetal'), STOP = lap.getPointAt(1), HOME = new T.CatmullRomCurve3([STOP, STOP.clone().addScaledVector(right, 0.5).setY(0.8), out(PLACES[2].x, 0, PLACES[2].z).addScaledVector(shore, 2.2).setY(1.2), out(PLACES[2].x, 0.75, PLACES[2].z + 0.55), out(PLACES[2].x, 0.26, PLACES[2].z)], false, 'centripetal')
    const where = (n: number, t: number, o: T.Vector3) => { const { from, to } = jobs[n]; if (n === 2 && t > to) return t < FALL ? lap.getPointAt(part(t, to, FALL), o) : HOME.getPointAt(ramp(t, FALL + 0.35, LANDED[2]), o); return t < from ? before[n].getPointAt(ramp(t, 0, from) * 0.5 + part(t, 0, from) * 0.5, o) : t < to ? onPen(n, t, o) : after[n].getPointAt(ramp(t, to, LANDED[n]), o) }
    // An old witches' polka that nobody has heard before: made up for this.
    const TUNE = ['69:.5 72:.5 76:.5 72:.5', '74:.5 71:.5 68:.5 71:.5', '69:.5 72:.5 76:.5 81:.5', '80:.5 76:.5 71:1']
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 350, to: 220, dur: 2.6, vol: 0.08 })], ...[0.5, 1.2].map((at): Cue => [at, () => sound.note(88, { voice: 'bell', dur: 0.5, vol: 0.08 })]), ...[0.3, 1.0, 1.7].map((at, i): Cue => [at, () => sound.hiss({ from: 500 + i * 150, to: 1700, dur: 0.7, vol: 0.09 })]), [2.3, () => sound.tune('64:.5 63:.5 62:1', { bpm: 180, voice: 'brass', vol: 0.07 })],
        // A broom is an instrument with one note.
        ...beat(SWEEP, 0.24, 32, (i) => { sound.hiss({ from: i % 2 ? 1300 : 2300, to: i % 2 ? 2300 : 1100, dur: 0.17, vol: 0.1 }); sound.note([45, 52, 48, 52][i % 4], { voice: 'wood', dur: 0.1, vol: 0.13 }) }), ...beat(SWEEP, 0.96, 8, (i) => sound.tune(TUNE[i % 4], { bpm: 125, voice: 'glass', vol: 0.085 })),
        [FALL, () => { sound.glide(900, 160, { dur: 0.45, vol: 0.12 }) }], [FALL + 0.5, () => { sound.hiss({ from: 900, to: 250, dur: 0.6, vol: 0.26 }); sound.note(38, { voice: 'wood', dur: 0.2, vol: 0.3 }); sparks.burst(WAY.clone().setY(0.08), { n: 44, colors: ['#ffffff', '#bcd4f2', '#8fb4e0'], up: 2, speed: 0.9, size: 0.05 }) }], chord(sound, SWEPT + 0.1, [45, 57, 60, 64, 69], { dur: 1.6 }), [SWEPT, () => perform('mills', 'birds')],
        ...LANDED.map((at, i): Cue => [at, () => { sound.note([57, 52, 81][i], { voice: 'wood', dur: 0.12, vol: 0.18 }) }]), [LANDED[2] + 0.35, () => { sound.glide(560, 760, { dur: 0.16, vol: 0.07, type: 'triangle' }); sound.glide(760, 480, { dur: 0.35, vol: 0.07, delay: 0.16, type: 'triangle' }) }], [WET - 0.7, () => sound.tune('57:1 56:1 55:1', { bpm: 230, voice: 'brass', vol: 0.06 })],
        ...beat(WET, 0.2, 6, (i) => sound.hiss({ from: 700 + 90 * (i % 2), to: 300, dur: 0.1, vol: 0.12 })), [END - 1.5, () => sound.tune('69:.5 72:.5 76:.5 81:1.5', { bpm: 200, voice: 'glass', vol: 0.12 })],
      ],
      shots: [{ at: 0, turn: from(SHORE + 6), pitch: 14, near: 0.1, target: aim(0.1, 0.45, 0.5) }, { at: 1.4, turn: from(SHORE), pitch: 15, near: 0.115, target: aim(0, 0.6, 0.7) }, { at: 3.4, turn: from(YAW - 6), pitch: 30, near: 0.3, target: [7.4, 0.3, -6.2] }, { at: 5.2, turn: from(YAW - 6), pitch: 38, near: 0.29, target: [7.9, 0.2, -8.2] }, { at: 8.6, turn: from(YAW), pitch: 47, near: 0.37, target: [MID[0] - 1.1, 0, MID[1]] }, { at: SWEPT + 0.2, turn: from(YAW), pitch: 48, near: 0.365, target: [MID[0] - 1.1, 0, MID[1]] }, { at: FALL - 0.2, turn: from(YAW + 6), pitch: 30, near: 0.15, target: [WAY.x - 0.2, 0.3, WAY.z - 0.3] }, { at: FALL + 0.55, turn: from(YAW + 14), pitch: 28, near: 0.14, target: [WAY.x - 0.2, 0.3, WAY.z - 0.2] },
        { at: PARTY + 0.5, turn: from(SHORE - 6), pitch: 17, near: 0.1, target: aim(0.12, 0.34, 0.62) }, { at: WET, turn: from(SHORE - 3), pitch: 17, near: 0.085, target: aim(0.12, 0.3, 0.66) }, { at: END, turn: from(SHORE + 2), pitch: 17, near: 0.08, target: aim(0.14, 0.3, 0.7) }],
      light: (t) => ({ night: 0.86 * hold(t, 0, 0.7, END - 0.4, END), sky: ['#1c2a5c', '#7f8fc0'], sun: '#bcd0ff', much: 0.85 * hold(t, 0, 0.7, END - 0.4, END) }),
      play(t) {
        tufts.forEach(({ p, r, at, push, edge, i }, k) => {
          const come = pop(part(t, 0.6 + 1.6 * dice(i, 4) * 0.5 + edge * 0.6, 1.5 + 1.6 * dice(i, 4) * 0.5 + edge * 0.6)), go = ramp(t, at - 0.02, at + 0.3), leave = 1 - ramp(t, END - 0.8, END - 0.1), size = r * come * (1 - go) * leave
          v.copy(p).addScaledVector(push, go * 0.24); v.y = 0.03 + go * 0.14 + 0.018 * Math.sin(t * 1.3 + p.x * 1.7 + p.z); a.set(size, size * 0.46, size); fog.put(k, v, q.identity(), size < 0.004 ? 0 : a.multiplyScalar(1 + 0.05 * Math.sin(t * 1.1 + i)))
        }); fog.send()
        witches.forEach(({ g, who, broom }, n) => {
          const up = n === 2 ? 0.16 * hop(t, FALL, FALL + 0.5) : 0; where(n, t, v); where(n, t + 0.09, a); where(n, t + 0.22, b); const flat = Math.hypot(a.x - v.x, a.z - v.z)
          if (flat > 0.004) { const yaw = Math.atan2(-(a.z - v.z), a.x - v.x), next = Math.atan2(-(b.z - a.z), b.x - a.x), lean = Math.atan2(Math.sin(next - yaw), Math.cos(next - yaw)); e.set(-0.5 * lean, yaw, 0.35 * Math.atan2(a.y - v.y, flat), 'YXZ'); g.quaternion.setFromEuler(e) }
          g.position.copy(v); g.position.y += up + 0.02 * Math.sin(t * 5 + n * 2); g.scale.setScalar(n === 2 ? 1.05 : 1)
          const sweep = t > jobs[n].from && t < jobs[n].to; broom.rotation.y = sweep ? 0.3 * Math.sin(t * 13 + n) : 0; broom.rotation.z = sweep ? 0.22 : 0
          const down = part(t, LANDED[n] - 0.1, LANDED[n] + 0.25); if (down > 0) g.quaternion.slerp(q.setFromAxisAngle(UP, (SHORE * Math.PI) / 180 - Math.PI / 2 + [2.6, 0.5, 2.6][n]), down)
          if (n === 2) return
          // On the island they get off, and the broom is parked.
          const sip = Math.max(0, Math.sin(t * 2.2 + n * 2)) * ramp(t, LANDED[n] + 0.5, LANDED[n] + 0.8); if (down > 0) { g.position.copy(out(PLACES[n].x, lerp(0.26, 0.07, down), PLACES[n].z)); broom.position.set(-0.12 * down, 0.1 * down, 0); broom.rotation.z = 1.35 * down } else broom.position.set(0, 0, 0)
          who.arms[1].rotation.x = down > 0 ? -0.6 - 1.5 * sip : -1.0; who.arms[0].rotation.x = down > 0 ? -0.2 : -1.0
        })
        // The last one brakes, and the broom does as well. She does not.
        { const { seat, who, g } = witches[2], off = part(t, FALL, FALL + 0.5), wade = ramp(t, WET, WET + 1.2), wet = t > WET - 0.01
          if (off <= 0) { if (seat.parent !== g) g.add(seat); seat.position.set(0.02, -0.06, 0); seat.rotation.set(0, 0, 0); seat.visible = true; who.arms.forEach((o) => (o.rotation.x = -1.0)); who.g.rotation.y = Math.PI / 2 }
          else { if (seat.parent !== root) root.add(seat); seat.visible = off < 1 || wet; if (!wet) { seat.position.set(lerp(STOP.x, WAY.x, off), 0.5 + 0.35 * hop(off, 0, 1) - 0.95 * off ** 2, lerp(STOP.z, WAY.z, off)); seat.rotation.set(0, 1, off * 4); who.arms.forEach((o) => (o.rotation.x = -2.8 + 0.5 * Math.sin(t * 25))) } else { const at = out(lerp(1.3, 0.74, wade), lerp(-0.35, 0, wade), lerp(1.8, 0.84, wade)); seat.position.copy(at); seat.position.y += 0.02 * Math.abs(Math.sin(t * 9)) * (wade < 1 ? 1 : 0); seat.rotation.set(0, ((SHORE - 90) * Math.PI) / 180, 0); who.g.rotation.y = Math.PI / 2 + lerp(-2.5, -1.1, ramp(t, WET + 1, WET + 1.3)); const cross = ramp(t, WET + 1.1, WET + 1.3); who.arms.forEach((o, i) => { o.rotation.x = -0.35 * cross; o.rotation.z = (i ? 1 : -1) * 0.9 * cross }) } }
          puss.tail.rotation.x = 0.5 * Math.sin(t * 6); puss.rotation.y = 0; const sat = part(t, LANDED[2] + 0.2, LANDED[2] + 0.5)
          // The cat has landed, and takes the free cup.
          if (sat > 0) { const w = out(lerp(PLACES[2].x, 0.4, sat), 0.02 + lerp(0.24, TOPY + 0.01, sat) + 0.12 * hop(sat, 0, 1), lerp(PLACES[2].z, 0.6, sat)); if (puss.parent !== root) root.add(puss); puss.position.copy(w); puss.rotation.y = ((SHORE - 90) * Math.PI) / 180 + lerp(0.4, -0.5, ramp(t, WET + 0.4, WET + 0.8)); puss.rotation.z = -0.35 * Math.max(0, Math.sin(t * 4)) * hold(t, LANDED[2] + 0.7, LANDED[2] + 1, WET - 0.1, WET + 0.3); const pk = witches[2]; pk.broom.rotation.z = 0.0; pk.g.position.copy(out(PLACES[2].x + 0.34, 0.03, PLACES[2].z - 0.1)) }
          else { if (puss.parent !== g) g.add(puss); puss.position.set(lerp(-0.22, 0.1, ramp(t, FALL + 0.4, FALL + 0.8)), 0.01, 0); puss.rotation.z = 0 } }
        host.g.position.copy(HOST); host.g.rotation.y = lerp(0.5 * Math.sin(t * 1.4), 0, part(t, 2.6, 3.2)) + 0.55 * ramp(t, WET + 0.2, WET + 0.6); const call = hold(t, 0.2, 0.6, 3.2, 3.6), offer = ramp(t, WET + 1.3, WET + 1.7); host.arms[1].rotation.x = -2.5 * call + 0.35 * Math.sin(t * 9) * call - 1.5 * offer; host.arms[0].rotation.x = -0.4 - 1.0 * hold(t, PARTY, PARTY + 0.3, WET, WET + 0.3)
        steam.forEach((o, i) => { const k = (t * 0.5 + i / 5) % 1; o.position.set(0.08 + 0.03 * Math.sin(k * 6 + i), TOPY + 0.18 + 0.3 * k, -0.04); o.scale.setScalar(Math.sin(k * Math.PI) * 1.3 + 0.01) }); cups.forEach((c, i) => (c.rotation.z = i === 3 ? 0.25 * hold(t, LANDED[2] + 0.7, LANDED[2] + 1, WET, WET + 0.2) * Math.abs(Math.sin(t * 4)) : 0))
        moon.position.copy(V(isle.x, 0, isle.z).addScaledVector(front, -20).addScaledVector(right, 7)).setY(12)
      },
    }
  },
})

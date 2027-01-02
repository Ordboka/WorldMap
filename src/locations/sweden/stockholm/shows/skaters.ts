import * as T from 'three'
import { boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, pace, pen } from '@/engine/stagecraft'
import type { Stroke } from '@/engine/letters'
import { spell } from '@/engine/letters'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { NAME, SHIPS, heading, hush, ink, letters, lying, umlaut, waters, winter } from '../stage'

export const title = 'The ice sings'
/** Along the whole coast, outside the last rocks, with the sun going down behind the city. In one line that bends with the shore, or in two on a phone. */
const MID: [number, number] = [12.1, 8.4], YAW = 55, WIDE = 22.4, BEND = 24

export default defineFinale({
  text: 'When the sea and the lakes freeze, people here go touring on long skates, often 20 to 80 kilometres in a day. The Stockholm club behind it all began in 1901, and mostly for sailing: you held up a sail and let the wind do it. Legs were used now and then.',
  source: 'https://sv.wikipedia.org/wiki/L%C3%A5ngf%C3%A4rdsskridsko%C3%A5kning',

  // The real sea freezes and the county turns white. On the ice off Utö the leader knocks, and the ice sings. Three groups come out from between the islands and work hard at the name. Then somebody comes past who has brought a sail.
  show(stage) {
    function bent() { const n = spell(NAME.replace('\n', ' '), stage), size = WIDE / n.wide, a = (YAW * Math.PI) / 180, out3 = V(Math.sin(a), 0, Math.cos(a)), side = V(Math.cos(a), 0, -Math.sin(a)); return { strokes: n.strokes, wide: n.wide, tall: 1, size, put(x: number, y: number, z = 0, out = V()) { const u = (x * size) / BEND, far = BEND - y * size; return out.set(MID[0], ICE + z * size, MID[1]).addScaledVector(out3, far * Math.cos(u) - BEND).addScaledVector(side, far * Math.sin(u)) } } }
    const { kit, root, sound, sparks, perform } = stage; hush(stage, ...SHIPS)
    const TAPS = [0.75, 1.35, 1.95], GO = 2.5, DONE = 11.6, WIND = 12.6, CRASH = 15.2, END = 19.4, ICE = 0.036, tall = typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8, land = ground(), sea = waters(stage), name = tall ? lying(stage, () => ICE, { at: [11.8, 8.9], wide: 14, yaw: YAW }) : bent(), dip = umlaut(name.strokes), freeze = winter(stage, sea), put = (x: number, y: number, z: number) => name.put(x, y, z)
    const scratch = new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#dfeeff', emissiveIntensity: 0.35, roughness: 0.6, side: T.DoubleSide }), frost = new T.MeshStandardMaterial({ color: '#8fbbdb', roughness: 0.6, side: T.DoubleSide })

    // ---------- one skater, pushing off left or right ----------
    const SUITS = ['#d8402f', '#f2b530', '#2f8f6a', '#e8e4da', '#7a4fa8'], TALL = 0.62
    const skater = (g: T.Object3D, c: string, side: number) => {
      const o = kit.group(g, 0, 0.03, 0), top = kit.group(o, 0, 0.17, 0); top.rotation.x = 0.62; kit.lathe(top, c, [[0, 0], [0.1, 0], [0.095, 0.1], [0.075, 0.2], [0, 0.22]], 0, 0, 0, 10); kit.box(top, '#33405a', 0.13, 0.17, 0.09, 0, 0.03, -0.12); kit.rod(top, '#c9a25a', [-0.08, 0.02, -0.14], [0.08, 0.02, -0.14], 0.025)
      const head = kit.group(o, 0, 0.38, 0.14); kit.ball(head, '#f0c09a', 0.085); kit.ball(head, c === '#e8e4da' ? '#2f6fae' : '#f4efe3', 0.092, 0, 0.03, -0.015, 0.07); kit.ball(head, '#ffffff', 0.025, 0, 0.11, -0.02); for (const s of [-1, 1]) kit.ball(head, '#241d2b', 0.011, s * 0.032, 0.0, 0.082)
      const leg = (s: number, back: boolean) => { const foot: [number, number, number] = back ? [s * 0.2, 0.05, -0.16] : [s * 0.03, 0.03, 0.04]; kit.rod(o, '#23283a', [s * 0.045, 0.2, 0], foot, 0.034); kit.box(o, '#1d1b24', 0.05, 0.05, 0.1, foot[0], foot[1] - 0.03, foot[2] + 0.015); const b = kit.box(o, '#dfe7ea', 0.012, 0.014, 0.24, foot[0], foot[1] - 0.05, foot[2] + 0.04); if (back) b.rotation.y = s * 0.5 }
      leg(side, false); leg(-side, true)
      // One arm swings, the other rests on the back.
      kit.rod(o, c, [side * 0.09, 0.31, 0.09], [side * 0.13, 0.2, side ? -0.05 : 0], 0.027); kit.rod(o, c, [-side * 0.09, 0.31, 0.09], [-side * 0.12, 0.24, 0.24], 0.027); kit.ball(o, '#22202b', 0.03, -side * 0.12, 0.23, 0.26); kit.ball(o, '#22202b', 0.03, side * 0.13, 0.19, -0.06);
    }
    // ---------- three groups, five letters, five letters and three ----------
    const PER = 6, teams = ([[0, 4], [5, 9], [11, 13]] as const).map(([a, b], i) => { const strokes: Stroke[] = letters(name.strokes, a, b), line = pen(strokes, 0.02), o = { put, step: 0.02 }; return { line, i, a: ink(root, strokes, line.starts, frost, { half: 0.105, z: 0.004, ...o }), b: ink(root, strokes, line.starts, scratch, { half: 0.062, z: 0.01, ...o }), start: V().copy(line.at(0)), dir: line.way(0, 0.05, V()) } })
    const poses = [-1, 1].map((s) => SUITS.map((c) => crowd(root, mould((g) => skater(g, c, s)), 4))), all = teams.flatMap((team) => Array.from({ length: PER }, (_, n) => ({ team, n }))); poses.flat().forEach((c) => (c.mesh.castShadow = true))
    // Where they come from: Utö, Sandhamn, and the island with the sign for the boats. Their tracks stay on the ice.
    const homes = (['swimrun', 'sandhamn', 'boats'] as const).map((k) => { const h = land.spot(k); let best = V(h.x + 0.9, 0, h.z + 0.9), d = 9; for (let i = 0; i < 400; i++) { const a = i * 2.4, r = 0.5 + i * 0.004, x = h.x + Math.cos(a) * r, z = h.z + Math.sin(a) * r, e = Math.hypot(x - h.x - 0.75, z - h.z - 0.75); if (e < d && sea.spot(x, z) >= 2) { d = e; best = V(x, 0, z) } } return best })
    const ways = teams.map((team, i) => { const { x, y } = team.start, a = name.put(x - team.dir.x * 0.35, y - team.dir.y * 0.35), b = name.put(x, y); return sea.way(homes[i].x, homes[i].z, sea.flow(a.x, a.z), a, b) })
    const tracks = ways.map((c) => { const long = c.getLength(), s: Stroke = { letter: 0, long, at: (k) => { const v = c.getPointAt(k); return new T.Vector2(v.x, v.z) }, way: (k) => { const v = c.getTangentAt(k); return new T.Vector2(v.x, v.z).normalize() } }; return ink(root, [s], [0], scratch, { half: 0.03, step: 0.05, put: (x, z) => V(x, ICE + 0.004, z) }) })
    // The first one of all stands and knocks, with a pike that is taller than people are.
    const chief = kit.live(root), body = doll(kit, chief, '#d8402f', { trousers: '#23283a', hat: '#f4efe3' }), knock = limb(kit, body, '#d8402f', 1), other = limb(kit, body, '#d8402f', -1), pike = kit.live(root); kit.box(body, '#33405a', 0.14, 0.18, 0.09, 0, 0.17, -0.12); for (const s of [-1, 1]) kit.box(body, '#dfe7ea', 0.014, 0.02, 0.24, s * 0.045, -0.02, 0.02); kit.rod(pike, '#d9b27a', [0, 0.06, 0], [0, 0.72, 0], 0.012); kit.cone(pike, '#aeb8be', 0.014, 0.08, 0, 0.06, 0).rotation.x = Math.PI; kit.ball(body, '#e2521f', 0.02, 0.03, 0.27, 0.1); kit.ball(body, '#e2521f', 0.02, -0.03, 0.27, 0.1); chief.scale.setScalar(TALL)
    const rings = crowd(root, mould((g) => { const r = kit.ring(g, '#d6ecfa', 1, 0.022); r.rotation.x = Math.PI / 2; r.scale.z = 0.1 }), 9)
    // The pirouettes over the A.
    const whirl = dip.map((d) => { const g = kit.live(root); g.position.copy(name.put(d.x, d.y)); for (const [m, r, y] of [[frost, 0.2, 0.006], [scratch, 0.145, 0.012]] as const) { const c = new T.Mesh(new T.CircleGeometry(r, 28).rotateX(-Math.PI / 2), m); c.position.y = y; c.userData.keep = true; g.add(c) } return g })

    // ---------- the one with the sail ----------
    const sailor = kit.live(root), old = doll(kit, sailor, '#5a7f4a', { trousers: '#6b4a35', hat: '#6b4a35', hair: '#e8e4dc', scarf: undefined }), grip = [-1, 1].map((s) => limb(kit, old, '#5a7f4a', s)); kit.ball(old, '#e8e4dc', 0.06, 0, 0.39, 0.055, 0.055, 0.045); for (const s of [-1, 1]) kit.box(old, '#dfe7ea', 0.014, 0.02, 0.3, s * 0.05, -0.02, 0.03); old.scale.setScalar(0.85)
    const sail = kit.live(root); kit.rod(sail, '#c98f55', [0, -0.45, 0], [0, 0.95, 0], 0.014); kit.rod(sail, '#c98f55', [-0.55, 0.2, 0], [0.75, 0.2, 0], 0.012); kit.cut(sail, '#fbf6ea', [[-0.55, 0.2], [0, -0.42], [0.75, 0.2], [0, 0.92]], 0.012); kit.cut(sail, '#d8402f', [[-0.2, 0.2], [0.02, -0.02], [0.26, 0.2], [0.02, 0.45]], 0.016)
    const W = name.wide / 2, WIDE2 = tall ? 0.51 : 0.68, LOW = -name.tall / 2 - (tall ? 0.3 : 0.32), sweep = new T.CatmullRomCurve3((tall ? [[-W - 0.4, -0.5], [-W * 0.75, -1.15], [-W * 0.4, LOW - 0.02], [0, LOW - 0.15], [W * 0.4, LOW], [W * 0.75, -1.2], [W * 0.95, -0.78]] : [[-W - 0.35, LOW + 0.25], [-W * 0.8, LOW - 0.05], [-W * 0.4, LOW], [0, LOW + 0.06], [W * 0.4, LOW], [W * 0.8, LOW - 0.05], [W + 0.3, LOW + 0.3]]).map(([x, y]) => V(x, y)), false, 'centripetal'), trail: Stroke[] = [{ letter: 0, long: sweep.getLength(), at: (k) => { const v = sweep.getPointAt(k); return new T.Vector2(v.x, v.y) }, way: (k) => { const v = sweep.getTangentAt(k); return new T.Vector2(v.x, v.y).normalize() } }], under = ink(root, trail, [0], scratch, { half: 0.04, z: 0.012, put }), under2 = ink(root, trail, [0], frost, { half: 0.075, z: 0.006, put })
    const heap = tall ? name.put(W * 0.97, -0.74) : name.put(W + 0.36, LOW + 0.34), drift = kit.live(root); drift.position.copy(heap); for (const [x, z, r] of [[0, 0, 0.42], [0.35, 0.2, 0.32], [0.3, -0.3, 0.34], [-0.1, 0.36, 0.26], [0.65, -0.05, 0.3], [-0.05, -0.38, 0.24]]) kit.ball(drift, '#f7fbff', r * 0.8, x * 0.8, -0.02, z * 0.8, r * 0.6)

    const p = V(), v = V(), w = V(), q = new T.Quaternion(), UP = V(0, 1, 0), GAP = 0.36 / name.size, mid2: [number, number, number] = tall ? [11.8, 0.1, 8.9] : [9, 0.1, 6.3]
    const spot = (team: (typeof teams)[number], d: number, out: T.Vector3) => { const { line } = team; if (d < 0) { const c = ways[team.i], long = c.getLength(); return c.getPointAt(Math.min(1, Math.max(0, 1 + (d * name.size) / long)), out).setY(ICE) } if (d > line.long) { line.way(line.long, 0.05, w); line.at(line.long, v); const e = d - line.long; return name.put(v.x + w.x * e, v.y + w.y * e, 0, out) } line.at(d, v); return name.put(v.x, v.y, 0, out) }
    const LEAVE = (i: number) => GO + i * 0.15, OUT = (i: number) => GO + 1.7 + i * 0.1, STOP = (i: number) => DONE - (i === 2 ? 2.4 : 0), far = (t: number, { i, line }: (typeof teams)[number]) => t < OUT(i) ? (-ways[i].getLength() / name.size) * (1 - pace(t, LEAVE(i), OUT(i), 0.14)) : pace(t, OUT(i), STOP(i), 0.06) * (line.long + 0.15), lead = teams[0], STAND = homes[0].clone().setY(ICE)
    // The high part of a crack in the ice arrives before the low part. That is why it sounds like a ray gun.
    const sing = (hz: number, vol = 0.09, delay = 0): void => { sound.glide(hz, hz * 0.11, { dur: 0.34, vol, delay }); sound.glide(hz * 1.5, hz * 0.13, { dur: 0.22, vol: vol * 0.4, delay: delay + 0.03 }) }
    const TUNE = ['69:1.5 72:.5 76:2', '74:1.5 72:.5 71:2', '69:1.5 71:.5 72:1 76:1', '77:2 76:2', '81:1.5 79:.5 77:1 76:1', '74:2 71:2']
    const facing = Math.atan2(Math.sin((YAW * Math.PI) / 180), Math.cos((YAW * Math.PI) / 180))
    return {
      seconds: END,
      cues: [
        [0, () => { sound.hiss({ from: 900, to: 500, dur: 2.4, vol: 0.05 }); sound.glide(180, 60, { dur: 1.2, vol: 0.09 }) }], ...TAPS.map((at, i): Cue => [at, () => { sound.note(70, { voice: 'wood', dur: 0.05, vol: 0.25 }); sing(2400 + i * 500, 0.11, 0.05); if (i === 2) sing(1500, 0.07, 0.4) }]),
        ...beat(GO, 0.36, 24, (i) => sound.hiss({ from: 2600 + (i % 2) * 700, to: 5200, dur: 0.26, vol: 0.055 })), ...beat(3.4, 1.15, 7, (i) => sing([2800, 1700, 3300, 2100, 1300, 2600, 1900][i], 0.045)),
        ...beat(GO + 0.4, 1.38, 6, (i) => { sound.tune(TUNE[i], { bpm: 174, voice: 'glass', vol: 0.09 }); [[45, 52, 57], [43, 50, 55], [41, 48, 57], [45, 52, 60], [41, 53, 57], [40, 52, 56]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: 1.35, vol: 0.045 })) }),
        [DONE - 2, () => { sing(3000, 0.06); sing(3500, 0.06, 0.25) }], [DONE + 0.3, () => sound.hiss({ from: 500, to: 300, dur: 0.6, vol: 0.09 })],
        [WIND - 0.5, () => sound.hiss({ from: 250, to: 1300, dur: 3, vol: 0.24 })], [WIND, () => sound.tune('76:.5 79:.5 84:1 83:.5 84:.5 88:1 86:.5 88:.5 91:1.5', { bpm: 150, voice: 'brass', vol: 0.06 })], [WIND + 0.4, () => sound.glide(5200, 2500, { dur: 2, vol: 0.02 })],
        [CRASH, () => { sound.hiss({ from: 900, to: 120, dur: 0.7, vol: 0.45 }); sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.35 }); sparks.burst(heap.clone().setY(0.4), { n: 90, colors: ['#ffffff', '#eaf4fc'], up: 2, speed: 1.3, size: 0.05, gravity: 4 }) }], [CRASH + 0.75, () => sing(1200, 0.08)], [CRASH + 1.2, () => sound.tune('69:.5 73:.5 76:1', { bpm: 260, voice: 'glass', vol: 0.1 })],
        [CRASH + 2, () => { perform('birka'); sound.tune('76:.5 81:.5 85:.5 88:2', { bpm: 200, voice: 'glass', vol: 0.1 }) }], chord(sound, CRASH + 2, [45, 57, 61, 64, 69], { dur: 2.2 }),
      ],
      shots: [
        { at: 0, turn: 8, pitch: 24, near: 0.085, target: [STAND.x - 0.1, 0.3, STAND.z - 0.3] }, { at: GO - 0.1, turn: 12, pitch: 22, near: 0.075, target: [STAND.x, 0.28, STAND.z - 0.1] }, ...follow((t) => spot(lead, far(t, lead) - 0.2, V()), GO + 0.6, 4.6, (t) => ({ turn: lerp(16, 30, part(t, 3, 4.6)), pitch: lerp(26, 38, part(t, 3, 4.6)), near: lerp(0.11, 0.24, part(t, 3, 4.6)), off: [0, 0.1, 0] })), { at: 7, turn: 40, pitch: 45, near: WIDE2, target: mid2 }, { at: WIND - 0.6, turn: 41, pitch: 45, near: WIDE2, target: mid2 },
        { at: WIND + 0.5, turn: 34, pitch: 30, near: 0.24, target: name.put(-W * 0.6, LOW + 0.4).setY(0.2).toArray() }, { at: CRASH - 0.7, turn: 44, pitch: 30, near: 0.24, target: name.put(W * 0.45, LOW + 0.4).setY(0.2).toArray() }, { at: CRASH + 0.2, turn: 48, pitch: 24, near: 0.1, target: [heap.x, 0.3, heap.z] }, { at: CRASH + 1.6, turn: 46, pitch: 22, near: 0.08, target: [heap.x - 0.1, 0.3, heap.z] }, { at: CRASH + 3, turn: 41, pitch: 44, near: WIDE2, target: mid2 }, { at: END, turn: 41, pitch: 41, near: WIDE2 + 0.03, target: mid2 },
      ],
      light: (t) => ({ night: 0.28 * hold(t, 0, 1.2, END - 1, END), sky: ['#6b7fc0', '#ffb58a'], sun: '#ffb088', much: 0.9 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        freeze(ramp(t, -0.1, 1.9) * (1 - ramp(t, END - 0.3, END)), ramp(t, 0, 1.6) * (1 - ramp(t, END - 0.3, END))); tracks.forEach((k, i) => k.shown(t < GO ? -1 : part(1 + (Math.min(0, far(t, teams[i])) * name.size) / ways[i].getLength(), 0, 1) * ways[i].getLength() + (far(t, teams[i]) > 0 ? 1 : 0)))
        const tap = TAPS.reduce((m, at) => m + hold(t, at - 0.3, at - 0.12, at - 0.1, at), 0), gone = t > GO + 0.05
        chief.visible = pike.visible = !gone && t > 0.5; chief.position.copy(STAND); chief.rotation.y = facing + 0.5; knock.rotation.x = -1.25 - 0.5 * tap; other.rotation.x = -0.5; body.rotation.x = 0.1 - 0.12 * tap + 0.12 * ramp(t, TAPS[2] + 0.1, TAPS[2] + 0.3); chief.updateMatrixWorld(true); root.worldToLocal(knock.localToWorld(p.set(0.02, -0.2, 0.0))); pike.position.set(p.x, ICE - 0.02 + 0.13 * tap, p.z)
        for (let i = 0; i < 9; i++) { const k = part(t, TAPS[Math.floor(i / 3)] + (i % 3) * 0.13, TAPS[Math.floor(i / 3)] + 0.8 + (i % 3) * 0.13); rings.put(i, v.set(p.x, ICE + 0.01, p.z), q.identity(), k > 0 && k < 1 ? w.set(0.1 + 1.6 * k, 1 - k, 0.1 + 1.6 * k) : 0) } rings.send()
        for (const team of teams) { const d = far(t, team); team.a.shown(Math.min(d, team.line.long)); team.b.shown(Math.min(d, team.line.long)) }
        const stare = ramp(t, WIND + 0.2, WIND + 1), counts = SUITS.map(() => 0)
        all.forEach(({ team, n }, i) => {
          const d = far(t, team) - n * GAP, suit = n === 0 ? 0 : (i * 2 + 1) % 5, k = counts[suit]++; let turn = 0, spin = -1; if (k >= 4) return
          spot(team, d, p); spot(team, d + 0.06, v.set(0, 0, 0)); const dir = spot(team, d + 0.06, V()).sub(p); if (dir.lengthSq() > 1e-7) turn = Math.atan2(dir.x, dir.z)
          // The last two of the short word do the dots.
          if (team.i === 2 && n > 3) { const j = n - 4, a = ramp(t, DONE - 3.2 + j * 0.3, DONE - 2.1 + j * 0.3), to = name.put(dip[j].x, dip[j].y); if (a > 0) { p.lerp(to, a); spin = part(t, DONE - 2.1 + j * 0.3, DONE - 0.4 + j * 0.3); turn = lerp(turn, facing, a) + spin * spin * (3 - 2 * spin) * Math.PI * 8 } }
          const still = part(t, DONE + 1, DONE + 1.4), pushing = still < 1 && t > GO ? Math.sin(t * 8.7 + n * 0.5 + team.i) : 0.5; const aside = ramp(t, DONE - 0.1 + n * 0.05, DONE + 1.1 + n * 0.05); if (aside > 0 && !(team.i === 2 && n > 3)) { const e = team.line.at(team.line.long, V()), at = tall ? (team.i === 2 ? name.put(1.75 + n * 0.3, -1.05) : name.put((team.i ? 3.5 : -0.6) - n * 0.34, 1.6 + 0.08 * (n % 2))) : name.put(e.x + 0.3 - n * 0.28, 0.82 + 0.06 * (n % 2)); if (aside < 1) turn = Math.atan2(at.x - p.x, at.z - p.z); p.lerp(at, aside) }
          turn = lerp(turn, facing - 0.7 + 1.5 * part(t, WIND, WIND + 1.8), stare); if (t < GO) { turn = facing + 0.3 * Math.sin(i) } p.y = ICE - 0.01 + 0.1 * hop(t, CRASH + 1.25 + i * 0.02, CRASH + 1.6 + i * 0.02) + 0.02 * Math.abs(pushing) * (1 - still)
          const size = i === 0 && !gone ? 0 : TALL * pop(part(t, 0.55 + i * 0.02, 0.85 + i * 0.02)); for (const s of [0, 1]) poses[s][suit].put(k, p, q.setFromAxisAngle(UP, turn + 0.22 * pushing * (1 - still)), s === (pushing > 0 ? 1 : 0) ? size : 0)
        }); poses.flat().forEach((c, i) => { for (let k = counts[i % 5]; k < 4; k++) c.put(k, p, q, 0); c.send() })
        whirl.forEach((g, j) => { const k = ramp(t, DONE - 2 + j * 0.3, DONE - 0.5 + j * 0.3); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)) })
        // The wind gets up.
        const k = part(t, WIND, CRASH), u = k * (0.75 + 0.25 * k), long = trail[0].long, on = t > WIND - 0.1; under.shown(u * long); under2.shown(u * long); sailor.visible = sail.visible = on; drift.visible = t > 0.9; drift.scale.setScalar(Math.max(0.01, pop(part(t, 0.9, 1.5))) * (1 + 0.1 * boing(t, CRASH, 16)))
        const a = sweep.getPointAt(Math.min(1, u)), b = sweep.getTangentAt(Math.min(1, u)), dir = heading(name.put, b), yaw = Math.atan2(dir.x, dir.z), stuck = k >= 1; name.put(a.x, a.y, 0, sailor.position); sailor.position.y = ICE + 0.01 + (stuck ? 0.16 : 0)
        const out = ramp(t, CRASH + 0.9, CRASH + 1.25); sailor.rotation.set(stuck ? lerp(2.5, 0.0, out) : -0.24, stuck ? lerp(yaw, facing - 0.3, out) : yaw + 0.06 * Math.sin(t * 5), 0, 'YXZ'); if (stuck) sailor.position.y = lerp(0.5, 0.24, out) + 0.25 * hop(out, 0, 1); old.position.y = 0; const kick = stuck ? (1 - out) * Math.sin(t * 22) * 0.12 : 0; sailor.rotation.z = kick
        grip.forEach((g, s) => { g.rotation.x = stuck ? (s ? lerp(-0.4, -2.9, ramp(t, CRASH + 1.2, CRASH + 1.45)) : -0.4) : -1.7; g.rotation.z = stuck ? 0.25 * Math.sin(t * 12) * (s ? out : 0) : 0 })
        sail.position.copy(sailor.position); if (stuck) { const f = part(t, CRASH, CRASH + 0.7); sail.position.copy(heap).add(V(0.02, 0.42 + 0.9 * hop(f, 0, 1), -0.55)); sail.rotation.set(-0.5 * f, yaw - Math.PI / 2 + 0.6 * f, 1.1 * f, 'YXZ') } else { sail.position.addScaledVector(dir, 0.17); sail.position.y += 0.42; sail.rotation.set(0, yaw - Math.PI / 2 - 0.5, 0.06 * Math.sin(t * 7), 'YXZ') } sail.scale.setScalar(0.8)
      },
    }
  },
})

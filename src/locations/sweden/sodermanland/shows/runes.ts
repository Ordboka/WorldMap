import * as T from 'three'
import { boing, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { arc, bends } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, follow, pace, pen } from '@/engine/stagecraft'
import { doll, face, limb } from '../../shared'
import { ground } from '../ground'
import { clear, floor, nameOn, repaint, seen } from '../stage'

export const title = 'One dot too many'
const YAW = 42, RED = '#c8301c', GREY = '#d3d3cd', STONE = '#e9e2d0', MID: [number, number] = [8.55, 9.5], R = 0.085

/** Letters without a sharp corner: a snake cannot do those. */
const ROUND: Parameters<typeof nameOn>[1]['own'] = {
  A: [0.7, () => [bends(0.075, [0, 0], [0.35, 1.14], [0.7, 0]), bends(0.05, [0.19, 0.34], [0.35, 0.34], [0.51, 0.34])]],
  D: [0.68, () => { const p = new T.Path(); p.moveTo(0.24, 0); p.lineTo(0.1, 0); p.absarc(0.1, 0.1, 0.1, -Math.PI / 2, Math.PI, true); p.lineTo(0, 0.9); p.absarc(0.1, 0.9, 0.1, Math.PI, Math.PI / 2, true); p.lineTo(0.24, 1); return [arc(p, 0.24, 0.5, 0.44, 0.5, 90, -88)] }],
  E: [0.55, () => [bends(0.1, [0.55, 1], [0, 1], [0, 0], [0.55, 0]), bends(0.05, [0.17, 0.52], [0.3, 0.52], [0.48, 0.52])]],
  L: [0.52, () => [bends(0.1, [0, 1], [0, 0], [0.52, 0])]],
  M: [0.84, () => [bends(0.075, [0, 0], [0, 1.2], [0.42, 0.2], [0.84, 1.2], [0.84, 0])]],
  N: [0.66, () => [bends(0.075, [0, 0], [0, 1.24], [0.66, -0.24], [0.66, 1])]],
  R: [0.6, () => { const p = new T.Path(); p.moveTo(0, 0); p.lineTo(0, 0.9); p.absarc(0.1, 0.9, 0.1, Math.PI, Math.PI / 2, true); p.lineTo(0.3, 1); return [arc(p, 0.3, 0.74, 0.28, 0.26, 90, -90).lineTo(0.12, 0.48) as T.Path, bends(0.05, [0.32, 0.4], [0.45, 0.22], [0.6, 0])] }],
}
/** Its skin: red edges, and strokes that look like runes from a distance. They do not say anything. */
function skin() {
  const w = 128, h = 32, data = new Uint8Array(w * h * 4), red = new T.Color(RED).convertLinearToSRGB(), pale = new T.Color(STONE).convertLinearToSRGB(), px = (x: number, y: number, c: T.Color) => { if (y >= 0 && y < h) data.set([c.r * 255, c.g * 255, c.b * 255, 255], (y * w + (((x % w) + w) % w)) * 4) }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px(x, y, y < 6 || y > 25 ? red : pale)
  const line = (x0: number, y0: number, x1: number, y1: number) => { for (let i = 0; i <= 24; i++) for (const a of [0, 1, 2]) for (const b of [0, 1]) px(Math.round(lerp(x0, x1, i / 24)) + a, Math.round(lerp(y0, y1, i / 24)) + b, red) }
  ;[[[0, 21, 8, 16], [0, 16, 8, 11]], [[0, 22, 7, 17], [7, 17, 0, 12]], [[-6, 13, 6, 19]], [[0, 23, 7, 18]], [[0, 22, -6, 17], [0, 22, 6, 17]], [[0, 9, 7, 14], [0, 21, 7, 16]]].forEach((branches, i) => { const x = 10 + i * 21; line(x, 6, x, 25); for (const [a, b, c, d] of branches) line(x + a, b, x + c, d) })
  const t = new T.DataTexture(data, w, h); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true
  return new T.MeshStandardMaterial({ map: t, roughness: 0.7, side: T.DoubleSide })
}
/** A length of snake along points, `across` says which way is sideways. `shown(a, b)` is the part between two distances. */
function snake(parent: T.Object3D, m: T.Material, pts: T.Vector3[], across: (i: number) => T.Vector3, half: number) {
  const pos: number[] = [], uv: number[] = [], nor: number[] = [], ix: number[] = [], ds: number[] = [], n = pts.length, up = V(), d = V(); let long = 0
  pts.forEach((p, i) => { if (i) long += p.distanceTo(pts[i - 1]); ds.push(long); const a = across(i); up.crossVectors(a, d.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])).normalize(); if (up.y < -0.05) up.negate(); for (const e of [-1, 1]) { pos.push(p.x + a.x * e * half, p.y + a.y * e * half, p.z + a.z * e * half); uv.push(long / (half * 8), (e + 1) / 2); nor.push(up.x, up.y, up.z) } if (i) { const q = i * 2 - 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) } })
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('normal', new T.Float32BufferAttribute(nor, 3)).setAttribute('uv', new T.Float32BufferAttribute(uv, 2)).setIndex(ix), o = new T.Mesh(g, m); o.userData.keep = o.userData.ghost = true; o.frustumCulled = false; parent.add(o)
  const at = (x: number) => { let i = 0, j = n - 1; while (j - i > 1) { const k = (i + j) >> 1; if (ds[k] <= x) i = k; else j = k } return i }
  return { long, shown(a: number, b: number) { const i = at(Math.max(0, a)), j = b >= long ? n - 1 : at(Math.max(0, b)); o.visible = j > i; g.setDrawRange(i * 6, Math.max(0, j - i) * 6) }, point(x: number, out: T.Vector3) { const i = Math.min(n - 2, at(Math.max(0, Math.min(long, x)))); return out.lerpVectors(pts[i], pts[i + 1], part(x, ds[i], ds[i + 1])) } }
}

export default defineFinale({
  text: 'Södermanland has almost 400 runic inscriptions in stone. In all of Sweden, only Uppland has more. The words are often written along the body of a snake or a dragon. Rune stones look grey today, but when they were new they were brightly painted.',
  source: 'https://en.wikipedia.org/wiki/Runestone',

  // A girl paints the last dot on a rune stone by the lake Yngaren: the eye. The snake wakes up, swims through the lake and down the river past Nyköping, and writes the name in the Baltic. The next one gets no eye.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), END = 18.9, DOT = 1.55, WAKE = 1.95, OFF = 2.7, SEA = 6.6, DONE = 12.4, LIFT = 14.05, CATCH = 14.5, NOSE = 15.6
    clear(stage, MID[0], MID[1], 10); clear(stage, -2.2, 0.8, 1.6)
    const name = nameOn(stage, { at: MID, wide: 14.7, yaw: YAW, deep: 1.15, own: ROUND, on: () => 0.05 }), { strokes, put } = name, line = pen(strokes, 0.3), hide = skin(), a0 = (YAW * Math.PI) / 180, side = V(Math.cos(a0), 0, -Math.sin(a0)), out = V(Math.sin(a0), 0, Math.cos(a0))

    // ---------- the stone by the lake, and the snake on it ----------
    const K = 0.86, S0 = V(-2.52, 0, 0.86), y0 = floor(S0.x, S0.z) - 0.02, rock = (p: T.Object3D, k: number) => { const s = new T.Shape(([[-0.4, 0], [-0.43, 0.4], [-0.34, 0.74], [-0.1, 0.93], [0.16, 0.9], [0.36, 0.7], [0.42, 0.34], [0.4, 0]] as const).map(([x, y]) => new T.Vector2(x * k, y * k))), g = new T.ExtrudeGeometry(s, { depth: 0.12 * k, bevelEnabled: true, bevelSize: 0.03 * k, bevelThickness: 0.03 * k, bevelSegments: 2 }); g.translate(0, 0, -0.15 * k); return kit.mesh(p, g, GREY) }
    const g = kit.live(root, S0.x, y0, S0.z); g.rotation.y = a0; rock(g, K); kit.box(g, '#b8b6ae', 0.22, 0.1, 0.16, 0.38, -0.02, 0.02); kit.box(g, '#9c9a94', 0.17, 0.08, 0.14, -0.4, -0.02, 0)
    const loop = new T.CatmullRomCurve3(([[-0.12, 0.2], [-0.2, 0.36], [-0.05, 0.47], [0.1, 0.36], [0.06, 0.2], [0.26, 0.22], [0.31, 0.5], [0.2, 0.72], [0, 0.8], [-0.22, 0.68], [-0.31, 0.42], [-0.29, 0.16], [-0.26, -0.02]] as const).map(([x, y]) => V(-x * K, y * K, 0.012))), world = (p: T.Vector3) => p.applyAxisAngle(V(0, 1, 0), a0).add(V(S0.x, y0, S0.z))
    // Off the stone, into the lake, down the river, and out between the skerries.
    const river = land.way('nykopingsan').pts, lakeY = land.lakes.find((l) => l.name === 'Yngaren')!.y + 0.035, path: T.Vector3[] = []
    for (let i = 0; i <= 90; i++) path.push(world(loop.getPoint(i / 90)))
    const foot = path[90], first = put(strokes[0].at(0).x, strokes[0].at(0).y), swim = new T.CatmullRomCurve3([foot.clone(), ...[0.25, 0.6].map((k) => { const x = lerp(foot.x + 0.04, -2.3, k), z = lerp(foot.z + 0.05, 2.1, k); return V(x, floor(x, z) + 0.04, z) }), V(-2.3, lakeY, 2.1), V(-2.05, lakeY, 2.6), V(-1.65, lakeY, 3.05), ...river.filter((p, i) => p.z > 2.75 && i % 5 === 0).map((p) => V(p.x, Math.max(p.y, 0.02) + 0.045, p.z)), V(5.3, 0.05, 7.9), V(5.2, 0.05, 9.6), V(3.4, 0.05, 11), V(2.3, 0.05, 12.7), V(2.5, 0.05, 14.1), first], false, 'centripetal')
    const N = 640; for (let i = 1; i <= N; i++) { const p = swim.getPointAt(i / N), k = i / N, wave = 0.09 * Math.sin(k * 74) * ramp(k, 0.03, 0.08) * (1 - ramp(k, 0.96, 1)), q = swim.getTangentAt(k); path.push(V(p.x - q.z * wave, p.y, p.z + q.x * wave)) }
    const w = V(), b = V(), q3 = V(), flatSide = (i: number) => { if (i <= 90) { const t = loop.getTangent(i / 90); return V(-t.y, t.x, 0).applyAxisAngle(V(0, 1, 0), a0) } w.subVectors(path[Math.min(path.length - 1, i + 1)], path[i - 1]); return V(-w.z, 0, w.x).normalize() }, sides = path.map((_, i) => flatSide(i)); for (let i = 1; i < 4; i++) sides[90 + i].lerpVectors(sides[90], sides[94], i / 4).normalize()
    const body = snake(root, hide, path, (i) => sides[i], R), onStone = (() => { let s = 0; for (let i = 1; i <= 90; i++) s += path[i].distanceTo(path[i - 1]); return s })()
    const words = kit.live(root), letters = strokes.map((s, i) => { const n = Math.ceil(s.long / 0.02), pts = Array.from({ length: n + 1 }, (_, k) => { const p = s.at(k / n); return put(p.x, p.y) }), m = snake(words, hide, pts, (k) => { const a = pts[Math.max(0, k - 1)], c = pts[Math.min(n, k + 1)]; return V(-(c.z - a.z), 0, c.x - a.x).normalize() }, 0.125); return { m, from: line.starts[i], long: s.long } })

    // The head. It faces +z, and without the eye it is only a drawing.
    const skull = (p: T.Object3D) => { const h = kit.live(p), f = kit.live(h); kit.ball(f, RED, 0.1, 0, 0.02, 0.05, 0.05, 0.15); kit.ball(f, STONE, 0.07, 0, 0.045, 0.03, 0.045, 0.1); const eyes = [-1, 1].map((s) => { const e = kit.live(f, s * 0.05, 0.085, 0.07); kit.ball(e, '#fffdf4', 0.036); kit.ball(e, '#17120f', 0.019, s * 0.008, 0.012, 0.024); return e }), tongue = kit.live(f, 0, 0.015, 0.18); for (const s of [-1, 1]) kit.rod(tongue, '#2b211b', [0, 0, 0], [s * 0.03, 0, 0.14], 0.008); return { h, f, eyes, tongue } }, head = skull(root)
    // The second stone, for another customer.
    const S2 = V(S0.x + side.x * 1.0 + out.x * 0.12, 0, S0.z + side.z * 1.0 + out.z * 0.12); S2.y = floor(S2.x, S2.z) - 0.02; const g2 = kit.live(root, S2.x, S2.y, S2.z); g2.rotation.y = a0; rock(g2, 0.72); const c2 = new T.CatmullRomCurve3(([[0.16, 0.08], [0.21, 0.34], [0.06, 0.53], [-0.14, 0.44], [-0.19, 0.2], [-0.06, 0.13], [0.03, 0.26], [-0.02, 0.36]] as const).map(([x, y]) => V(x, y, 0.012))), p2 = c2.getSpacedPoints(80), little = snake(g2, hide, p2, (i) => { const t = c2.getTangentAt(i / 80); return V(-t.y, t.x, 0) }, 0.05), h2 = kit.live(g2, p2[80].x - 0.01, p2[80].y + 0.01, 0.03); kit.ball(h2, RED, 0.06, 0, 0, 0, 0.05, 0.016); const EYE2 = world(V(0, 0, 0)).copy(g2.position).addScaledVector(side, p2[80].x - 0.01).addScaledVector(out, 0.05).setY(S2.y + p2[80].y + 0.02)

    // ---------- the man with the chisel and the girl with the paint ----------
    const S = 0.68, man = doll(kit, root, '#3f6a8f', { hair: '#d9a94e', trousers: '#6b5a44' }), arms = [-1, 1].map((s) => limb(kit, man, '#3f6a8f', s)), girl = doll(kit, root, '#5f9a6a', { hair: '#e8cf80', skirt: '#5f9a6a' }), ga = [-1, 1].map((s) => limb(kit, girl, '#5f9a6a', s)); man.scale.setScalar(S); girl.scale.setScalar(0.54)
    kit.ball(man, '#d9a94e', 0.062, 0, 0.365, 0.05, 0.085, 0.045); kit.box(man, '#5a3a2a', 0.2, 0.025, 0.17, 0, 0.17, 0); const mallet = kit.live(arms[0], -0.02, -0.19, 0); kit.rod(mallet, '#8a6a4c', [0, 0, -0.03], [0, 0, 0.13], 0.011); kit.box(mallet, '#6f747c', 0.05, 0.05, 0.08, 0, -0.025, 0.13); const nose = kit.live(man, 0, 0.425, 0.1); kit.ball(nose, '#e2301c', 0.032)
    for (const s of [-1, 1]) kit.ball(girl, '#e8cf80', 0.026, s * 0.085, 0.37, -0.02, 0.07); const brush = kit.live(ga[1], 0.02, -0.19, 0); kit.rod(brush, '#8a6a4c', [0, 0, 0], [0, -0.16, 0], 0.01); kit.box(brush, RED, 0.03, 0.05, 0.03, 0, -0.2, 0); const pot = kit.live(ga[0], -0.02, -0.27, 0); kit.disk(pot, '#6b4a35', 0.045, 0.07); kit.disk(pot, RED, 0.038, 0.006, 0, 0.068, 0)
    const stand = (d: T.Object3D, base: T.Vector3, u: number, v: number, up = 0) => { d.position.set(base.x + side.x * u + out.x * v, 0, base.z + side.z * u + out.z * v); d.position.y = floor(d.position.x, d.position.z) + up }, look = (d: T.Object3D, u: number, v: number) => face(d, side.x * u + out.x * v, side.z * u + out.z * v)
    const rings = crowd(root, new T.TorusGeometry(1, 0.05, 5, 26).rotateX(Math.PI / 2), 26, new T.MeshBasicMaterial({ color: '#e9f7fb', transparent: true, opacity: 0.6, depthWrite: false }))

    const clock = repaint(stage, 'runes', {}, {}, (x, z) => (Math.hypot(x - S0.x - 0.5, z - S0.z - 0.1) < 1.15 || Math.hypot(x - S0.x - out.x * 1.6 - side.x * 0.5, z - S0.z - out.z * 1.6 - side.z * 0.5) < 1.3 || path.some((p, i) => i > 90 && i % 6 === 0 && Math.hypot(p.x - x, p.z - z) < 0.24) ? 0 : -1))
    const trip = (t: number) => onStone + (body.long - onStone) * pace(t, OFF, SEA, 0.12), BODY = 2.3, rest = onStone, tail = (t: number) => (t < OFF ? 0 : Math.max(0, trip(t) - lerp(rest, BODY, ramp(t, OFF, OFF + 0.8)))), far = (t: number) => line.long * pace(t, SEA, DONE, 0.06), HEAD0 = 0.02
    // On the stone the head is in the middle of the coil: it uncoils from the other end, so the drawing runs backwards until it is off.
    const gaze = (t: number, o = V()) => (t < SEA ? body.point(trip(t), o) : (line.at(far(t), o), put(o.x, o.y, 0, o)))
    const wide = { turn: YAW - 8, pitch: 44, near: 0.45, target: [MID[0] - 0.5, 0, MID[1] - 0.7] as [number, number, number] }, den = (u: number, h: number): [number, number, number] => [S0.x + side.x * u, y0 + h, S0.z + side.z * u], PLINK = [62, 65, 69, 74, 72, 69, 65, 69]
    return {
      seconds: END,
      cues: [
        ...beat(0.15, 0.2, 5, (i) => sound.note(i % 2 ? 79 : 84, { voice: 'bell', dur: 0.05, vol: 0.05 })), [DOT, () => sound.note(86, { voice: 'glass', dur: 0.5, vol: 0.13 })], [WAKE, () => sound.tune('62:.5 61:.5 62:1', { bpm: 220, voice: 'brass', vol: 0.08 })], [OFF - 0.1, () => sound.hiss({ from: 2400, to: 900, dur: 0.7, vol: 0.12 })], [OFF + 0.55, () => { sound.hiss({ from: 1600, to: 300, dur: 0.5, vol: 0.14 }); sparks.burst(V(-2.35, 0.2, 2.05), { n: 16, colors: ['#ffffff', '#cdeef7', '#8fd0de'], up: 1.5, speed: 0.7, size: 0.035 }) }],
        ...beat(OFF + 0.6, 0.15, 64, (i) => sound.note(PLINK[i % 8] + [0, 0, -2, -2, 3, 3, 0, 5][(i >> 3) % 8], { voice: i % 2 ? 'wood' : 'glass', dur: 0.2, vol: 0.06 })), ...beat(OFF + 0.6, 0.6, 16, (i) => sound.note([38, 45, 36, 43, 41, 48, 38, 45][i % 8], { voice: 'organ', dur: 0.55, vol: 0.06 })),
        ...strokes.slice(1).map((_, i): Cue => { let t = SEA; while (far(t) < line.starts[i + 1] && t < DONE) t += 0.02; return [t, () => sound.hiss({ from: 900, to: 400, dur: 0.12, vol: 0.06 })] }), chord(sound, DONE, [50, 57, 62, 65, 69], { dur: 1.6 }),
        ...beat(DONE + 0.5, 0.2, 5, (i) => sound.note(i % 2 ? 79 : 84, { voice: 'bell', dur: 0.05, vol: 0.05 })), [LIFT, () => sound.glide(420, 640, { dur: 0.4, vol: 0.06 })], [CATCH, () => { sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.28 }); sound.glide(420, 260, { dur: 0.25, vol: 0.08 }) }], [NOSE, () => sound.note(91, { voice: 'glass', dur: 0.6, vol: 0.14 })], [NOSE + 0.35, () => sound.tune('74:.5 77:.5 81:.5 86:1.5', { bpm: 240, voice: 'glass', vol: 0.09 })], chord(sound, NOSE + 1.5, [50, 57, 62, 66, 69, 74], { dur: 1.7 }), [END - 0.9, () => sound.hiss({ from: 3000, to: 2200, dur: 0.4, vol: 0.09 })],
      ],
      shots: seen([
        { at: 0, turn: YAW - 12, pitch: 24, near: 0.085, target: den(0.2, 0.34) }, { at: OFF, turn: YAW - 8, pitch: 25, near: 0.088, target: den(0.2, 0.36) }, ...follow((t) => gaze(t).setY(0.2), OFF + 0.2, SEA - 0.4, (t) => ({ turn: YAW - 8, pitch: lerp(27, 44, ramp(t, OFF + 0.2, SEA - 1)), near: lerp(0.1, 0.36, ramp(t, OFF + 0.2, SEA - 1)), off: [1.6 * ramp(t, OFF + 1, SEA), 0, -1.6 * ramp(t, OFF + 1, SEA)] })),
        { at: SEA + 1.3, ...wide }, { at: DONE + 0.35, ...wide }, { at: LIFT - 0.3, turn: YAW - 4, pitch: 23, near: 0.078, target: den(0.62, 0.36) }, { at: NOSE + 0.9, turn: YAW - 8, pitch: 23, near: 0.074, target: den(0.7, 0.36) }, { at: END - 0.8, ...wide }, { at: END, ...wide },
      ]),
      light: (t) => ({ night: 0.05, sky: ['#7d86c8', '#ffd2a0'], sun: '#ffc490', much: 0.75 * hold(t, 0, 1, END - 0.6, END) }),
      play(t) {
        clock.value = t; const d = far(t), sea = t >= SEA
        body.shown(tail(t), t < OFF ? onStone : trip(t)); if (sea) body.shown(body.long - BODY + d * name.size * 1.0, body.long)
        words.visible = sea; words.position.y = 0.012 * Math.sin(t * 2.2); letters.forEach(({ m, from: f, long }) => { const k = part(d, f, f + long); m.shown(0, k >= 1 ? m.long : k * m.long) })
        // It looks round. Then it goes.
        const up = t < DOT, turn = 0.35 * Math.sin((t - WAKE) * 5) * hold(t, WAKE, WAKE + 0.2, OFF - 0.1, OFF); gaze(t, w); gaze(Math.min(END, t + 0.06), b); if (t < OFF || t > DONE - 0.08) b.copy(w).add(t < OFF ? out.clone().multiplyScalar(0.3).add(V(0, -0.5, 0)) : q3.copy(put(line.at(line.long, V()).x + 0.3, line.at(line.long, V()).y - 0.35)).sub(w)); head.h.position.copy(w); if (t < OFF) head.h.position.addScaledVector(out, 0.03).y += HEAD0
        head.h.lookAt(b); head.f.rotation.set(0, turn + 0.3 * Math.sin(t * 2) * ramp(t, DONE, DONE + 0.4), 0); head.f.position.y = 0.06 * ramp(t, OFF, OFF + 0.6) - 0.22 * (sea && !line.down(d) ? 1 : 0); const big = lerp(1, 1.75, ramp(t, OFF + 0.4, SEA)); head.h.scale.setScalar(big)
        head.eyes.forEach((e, i) => { const lid = up && i === 1 ? 0 : up ? 0 : pop(part(t, DOT + 0.05, DOT + 0.25)); const blink = 1 - 0.9 * (hold(t, WAKE, WAKE + 0.06, WAKE + 0.1, WAKE + 0.16) + hold(t, WAKE + 0.3, WAKE + 0.36, WAKE + 0.4, WAKE + 0.46) + hold(t, END - 0.6, END - 0.5, END - 0.4, END - 0.3)); e.scale.set(Math.max(0.01, lid), Math.max(0.01, lid * blink), Math.max(0.01, lid)) }); const lick = Math.max(0, Math.sin(t * 7)) * (t > WAKE && t < DONE ? 1 : 0) + hold(t, END - 1, END - 0.8, END - 0.3, END - 0.2); head.tongue.scale.set(1, 1, Math.max(0.01, lick))
        for (let i = 0; i < rings.n; i++) { const born = OFF + 0.7 + i * 0.4, k = part(t, born, born + 1.1); if (born < DONE) gaze(born, w); rings.put(i, w.setY(0.03 + (born < SEA - 1.6 ? 0.1 : 0)), rings.mesh.quaternion, k > 0 && k < 1 && born < DONE ? 0.06 + 0.24 * k : 0) } rings.send()

        // ---------- those who are left with a grey stone ----------
        const late = t > 9, jump = hold(t, WAKE + 0.05, WAKE + 0.15, WAKE + 0.35, WAKE + 0.6), gape = hold(t, WAKE, WAKE + 0.2, OFF + 1.6, OFF + 2)
        little.shown(0, late ? 9 : 0); h2.visible = late; 
        if (!late) {
          stand(man, S0, -0.5, 0.26, 0.1 * hop(t, WAKE + 0.05, WAKE + 0.4)); look(man, t < WAKE ? 0.35 : lerp(0.7, 0.5, ramp(t, OFF, OFF + 0.6)), t < WAKE ? 1 : lerp(-0.25, 1, ramp(t, OFF, OFF + 0.6))); const proud = 1 - ramp(t, WAKE - 0.1, WAKE); arms[0].rotation.set(-0.3 - 2.3 * gape, 0, -0.4 * gape); arms[1].rotation.set(-1.4 * proud * hold(t, 0.2, 0.5, WAKE, WAKE + 0.1) - 2.3 * gape, 0, 0.9 * proud + 0.4 * gape)
          stand(girl, S0, 0.46 + 0.14 * ramp(t, WAKE, WAKE + 0.3), 0.27 + 0.1 * ramp(t, WAKE, WAKE + 0.3), 0.1 * hop(t, WAKE, WAKE + 0.35)); look(girl, t < WAKE ? -0.5 : lerp(-0.5, 0.05, ramp(t, OFF, OFF + 0.6)), t < WAKE ? -0.6 : lerp(-0.4, 1, ramp(t, OFF, OFF + 0.6))); const dab = hold(t, DOT - 0.35, DOT - 0.05, DOT + 0.05, DOT + 0.25); ga[1].rotation.set(-1.15 - 0.55 * dab + 0.12 * Math.sin(t * 13) * (1 - dab) * (t < DOT ? 1 : 0) + 0.7 * ramp(t, WAKE, WAKE + 0.2), 0, 0); ga[0].rotation.set(-0.3 - 0.4 * jump, 0, 0)
        } else {
          // The new one is ready. All but the dot.
          const work = t < LIFT - 0.4, held = hold(t, CATCH - 0.12, CATCH, NOSE - 0.5, NOSE - 0.3), dab = ramp(t, LIFT - 0.1, CATCH - 0.05) * (1 - ramp(t, NOSE - 0.55, NOSE - 0.35)), cheek = hold(t, NOSE - 0.25, NOSE - 0.02, NOSE + 0.05, NOSE + 0.3), stare = hold(t, CATCH + 0.3, CATCH + 0.5, NOSE - 0.45, NOSE - 0.3)
          man.position.copy(EYE2).addScaledVector(side, -0.4).addScaledVector(out, 0.16); man.position.y = floor(man.position.x, man.position.z) + 0.05 * hop(t, NOSE, NOSE + 0.25); if (stare > 0.3) look(man, 0.5, 1); else if (t > NOSE - 0.4) look(man, 1, 0.35 + 0.6 * ramp(t, NOSE + 0.5, NOSE + 0.7)); else look(man, 1, -0.35)
          arms[0].rotation.set(work ? -1.1 - 0.5 * Math.abs(Math.sin(t * 16)) : -0.4, 0, 0); arms[1].rotation.set(work ? -1.35 : lerp(-0.4, -1.55, held), 0, 0)
          girl.position.copy(EYE2).addScaledVector(side, 0.17 - 0.12 * hold(t, NOSE - 0.4, NOSE - 0.15, NOSE + 0.2, NOSE + 0.4)).addScaledVector(out, 0.26); girl.position.y = floor(girl.position.x, girl.position.z) + 0.11 * hop(t, NOSE - 0.3, NOSE + 0.15); if (stare > 0.3) look(girl, -0.05, 1); else if (t > NOSE - 0.45) look(girl, -1, 0.15 + 1.4 * ramp(t, NOSE + 0.35, NOSE + 0.6)); else look(girl, -0.5, -1)
          ga[1].rotation.set(-0.5 - 1.25 * dab - 1.75 * cheek, 0, -0.25 * cheek); ga[0].rotation.set(-0.35, 0, 0)
        }
        nose.visible = t > NOSE; nose.scale.setScalar(Math.max(0.01, pop(part(t, NOSE, NOSE + 0.2)))); man.rotation.z = 0.05 * boing(t, NOSE, 18, 5)
      },
    }
  },
})

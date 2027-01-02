import * as T from 'three'
import { hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, crowd } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { HOUSE, clear, close, leap, name, repaint, seal, stand, still, walk } from '../stage'

export const title = 'Somebody is listening'
const CODE: Record<string, string> = { H: '....', A: '.-', L: '.-..', N: '-.', D: '-..', T: '-', C: '-.-.', K: '-.-' }
/** When every dot and dash of a word starts, how long it lasts, and which letter it belongs to. `u` is as long as a dot. */
const key = (word: string, from: number, u: number) => { const out: { at: number; long: number; letter: number; n: number; of: number }[] = []; let t = from; [...word].forEach((c, letter) => { [...CODE[c]].forEach((m, n) => { const d = m === '-' ? 3 : 1; out.push({ at: t, long: d * u, letter, n, of: CODE[c].length }); t += (d + 1) * u }); t += 2 * u }); return out }

export default defineFinale({
  text: 'When newer transmitters came to Grimeton, the old one was kept. Its long waves reach down into the sea, so it could talk to submarines under water, and it did so until the end of the Cold War. What the seals made of it, nobody has asked.',
  source: 'https://grimeton.org/en/history',

  // A warm night. The old station at Grimeton sends the name in Morse: short and long waves of light roll over the forests, the farms and the towns, and where they reach the sea it begins to glow. Nobody answers. Then a few seals climb out, and come up to the station.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, { g, w, to, floor } = stand(stage), land = ground(), s0 = land.spot('grimeton'), sight = target('grimeton'), SX = -5.12, SZ = 0.69, D = s0.y + 0.012
    const SEND = key('HALLAND', 1.4, 0.082), FLY = 1.15, SENT = SEND.at(-1)!.at + SEND.at(-1)!.long, DONE = SENT + FLY + 0.2, FIRST = DONE + 1.1, WALK = FIRST + 3.3, UP = WALK + 0.55, TACK = key('TACK', UP + 0.75, 0.075), TURN = TACK[4].at, END = TACK.at(-1)!.at + 2.3
    // ---------- the real station, its six towers, and the way up from the beach ----------
    for (const o of sight.children) if (Math.hypot(o.position.x + 0.2, o.position.z - 0.27) < 0.02) away(root, o) // the man at the desk has a stand-in
    const at = (x: number, y: number, z: number) => V(SX + x, D + y, SZ + z), DESK = at(-0.16, 0, 0.42), desk = kit.live(g, DESK.x, D, DESK.z), pad = kit.live(desk, -0.075, 0.151, 0.02); kit.box(pad, '#fffdf4', 0.08, 0.006, 0.09); const lines = Array.from({ length: 6 }, (_, i) => { const l = kit.live(pad, -0.03, 0.007, -0.032 + i * 0.013); kit.box(l, '#2f3f6a', 0.06, 0.002, 0.005, 0.03, 0, 0); return l })
    kit.rod(desk, '#4a4f58', [0.105, 0.15, -0.04], [0.105, 0.24, -0.04], 0.005); kit.cone(desk, '#2f6b52', 0.04, 0.036, 0.105, 0.232, -0.04, 12); kit.halo(desk, '#ffd98a', 0.75, 0.105, 0.23, -0.02, { always: true }); kit.box(g, '#7a5434', 0.13, 0.07, 0.12, DESK.x - 0.02, D, DESK.z - 0.17)
    const mast = (x: number, y: number) => at(x, y, -0.45), line = new T.CatmullRomCurve3([at(-0.13, 0.2, 0.43), at(0.3, 0.42, 0.25), at(0.9, 0.42, 0.1), mast(1.18, 0.93), mast(0.7, 0.95), mast(-0.26, 0.95), mast(-1.22, 0.96)], false, 'centripetal')
    const lamps = [-1.22, -0.74, -0.26, 0.22, 0.7, 1.18].map((x) => { const l = kit.live(g); l.position.copy(mast(x, 0.95)); kit.ball(l, kit.lit('#ff5a3c'), 0.03); kit.halo(l, '#ff6a40', 0.5, 0, 0, 0, { always: true }); return l })
    const WAY = new T.CatmullRomCurve3([[-5.35, 5.1], [-5.2, 4.2], [-5.0, 3.3], [-4.85, 2.5], [-4.8, 1.9], [-4.85, 1.55]].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), trail = close(WAY.getSpacedPoints(50).filter((p) => p.z < 4.6).map((p) => w(p.x, 0, p.z)))
    clear(stage, (o) => trail(o.position.x, o.position.z).far < 0.5); still(stage, (x, z) => trail(x, z).far < 0.45)
    // The message as a picture for the shader: what was sent at which moment. Further away it is what was sent earlier.
    // Dots alone would make the whole land flash six times a second, and more than three is dangerous for some. So a letter is one soft wave, with its dots and dashes only just seen in it.
    const LONG = 20, tape = new Uint8Array(1024 * 4), sentAt = [SEND, TACK].flatMap((all) => [...new Set(all.map((m) => m.letter))].map((n) => { const mine = all.filter((m) => m.letter === n), last = mine.at(-1)!; return { mine, from: mine[0].at, till: last.at + last.long } }))
    for (let i = 0; i < 1024; i++) { const t = (i / 1024) * LONG; for (const { mine, from, till } of sentAt) { const wave = hold(t, from - 0.12, from + 0.16, till - 0.1, till + 0.2); if (wave > 0) tape[i * 4] = Math.max(tape[i * 4], 255 * wave * (mine.some((m) => t >= m.at && t < m.at + m.long) ? 1 : 0.88)) } }
    const code = new T.DataTexture(tape, 1024, 1); code.magFilter = code.minFilter = T.LinearFilter; code.needsUpdate = true; const now = { value: 0 }, mid = w(SX, 0, SZ)
    repaint(stage, 'morse', { now, code: { value: code } }, (x, z, kind) => (trail(x, z).far < (kind === HOUSE ? 0.46 : 0.4) ? 0.05 : -1), { head: 'uniform float now;uniform sampler2D code;', color: `float r=distance(w.xz,vec2(${mid.x.toFixed(3)},${mid.z.toFixed(3)})),sig=texture2D(code,vec2((now-r/7.)/${LONG.toFixed(1)},.5)).r;glow+=(c*1.5+vec3(.22,.12,.03))*vec3(1.,.72,.36)*sig*.68*exp(-r*.085)*smoothstep(.2,1.4,r);` })
    // ---------- the telegraphist ----------
    const man = kit.live(g), K = 0.62, him = doll(kit, man, '#e9eef2', { hat: '#3f6fa8', trousers: '#4a6488', hair: '#c9c5bd' }), arms = [-1, 1].map((s) => limb(kit, him, '#e9eef2', s)); for (const s of [-1, 1]) { kit.ball(him, '#20202a', 0.034, s * 0.092, 0.435, 0, 0.042); kit.ball(him, '#c9c5bd', 0.024, s * 0.022, 0.392, 0.09, 0.012, 0.014) } kit.tube(him, '#20202a', [[-0.095, 0.45, 0], [-0.07, 0.535, 0], [0, 0.56, 0], [0.07, 0.535, 0], [0.095, 0.45, 0]], 0.011); kit.rod(arms[0], '#f2c230', [-0.02, -0.18, 0], [-0.02, -0.23, 0.05], 0.009); man.scale.setScalar(K)
    // ---------- the name: lights on the water, each letter lit by its own code ----------
    const word = name(stage, [0.75, 7.75], 12.2, () => 0.05), PULSE = SEND.map((m) => ({ ...m, home: V(), lit: m.at + FLY })), dots: { p: T.Vector3; at: number; m: number }[] = []
    ;[...'HALLAND'].forEach((_, letter) => {
      const mine = word.strokes.filter((s) => s.letter === letter), all = mine.reduce((s, k) => s + k.long, 0), parts = PULSE.filter((m) => m.letter === letter), sum = parts.reduce((s, m) => s + m.long, 0); let from = 0
      for (const s of mine) { const n = Math.round(s.long / 0.085); for (let i = 0; i <= n; i++) { const d = (from + (s.long * i) / n) / all, p = s.at(i / n); let q = 0, k = 0; while (k < parts.length - 1 && d > (q + parts[k].long) / sum) q += parts[k++].long; dots.push({ p: word.put(p.x, p.y), at: parts[k].lit + ((d - q / sum) / (parts[k].long / sum)) * parts[k].long, m: PULSE.indexOf(parts[k]) }) } from += s.long }
    })
    PULSE.forEach((m, i) => { const mine = dots.filter((d) => d.m === i); m.home.copy(mine[0].p) })
    // Bright in the middle, and nothing at the edge.
    const shine = new T.CircleGeometry(0.32, 16).rotateX(-Math.PI / 2); shine.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: shine.attributes.position.count }, (_, i) => (i ? [0, 0, 0] : [1, 1, 1])).flat(), 3))
    const lights = crowd(g, new T.SphereGeometry(0.066, 10, 7), dots.length, new T.MeshBasicMaterial({ color: '#e2fff7' })), glow = crowd(g, shine, dots.length, new T.MeshBasicMaterial({ color: '#19d8c8', vertexColors: true, transparent: true, opacity: 0.2, depthWrite: false, blending: T.AdditiveBlending })), sent = crowd(g, new T.SphereGeometry(1, 12, 8), PULSE.length, new T.MeshBasicMaterial({ color: '#ffc861' }))
    // ---------- the audience ----------
    const SEATS: [number, number][] = [[-0.62, 0.62], [0.24, 0.72], [-0.3, 0.92], [0.56, 0.66], [0.02, 1.02], [-0.72, 0.98]], herd = SEATS.map(([x, z], i) => { const a = i * 0.21, to = at(x, 0, z); return { ...seal(kit, g, ['#a3acb8', '#8a929e', '#b8b1a2'][i % 3]), to, a, wet: V(-5.35 + [0, 0.62, -0.6, 1.15, 0.35, -1.0][i], 0, 5.35 + [0, 0.15, 0.2, 0.3, 0.5, 0.45][i]), at: FIRST + [0, 0.5, 0.75, 0.95, 1.1, 1.2][i], size: [0.5, 0.52, 0.46, 0.54, 0.36, 0.48][i] } }), star = seal(kit, g, '#aab2bc', '#d3d6d8')
    const GO = FIRST + 1.5, waddle = (i: number, t: number, out: T.Vector3) => { const h = herd[i], k = part(t, GO + h.a, GO + h.a + 2.9); if (k < 0.12) return out.copy(h.wet).lerp(WAY.getPointAt(0.03), k / 0.12); if (k < 0.86) { const u = 0.03 + ((k - 0.12) / 0.74) * 0.97; WAY.getPointAt(Math.min(1, u), out); out.x += 0.14 * Math.sin(i * 2.4) * Math.sin(Math.PI * Math.min(1, u)); return out } return out.copy(WAY.getPointAt(1)).lerp(h.to, (k - 0.86) / 0.14) }
    // Short and long, as he has taught them.
    const BARK = herd.flatMap((h, i) => [[0.2, 1], [0.42, 1], [0.64, 2.4]].map(([d, long]) => ({ i, at: h.at + d, long: long * 0.12 })))
    const q = new T.Quaternion(), none = new T.Quaternion(), p = V(), a = V(), b = V(), wide = V(), X = V(1, 0, 0), SEAT = [DESK.x - 0.02, DESK.z - 0.15] as const, ASIDE = [DESK.x - 0.3, DESK.z - 0.12] as const, EDGE = [DESK.x - 0.62, DESK.z - 0.02] as const
    const ark = (long: number, i: number, vol = 0.085) => { sound.glide(330 - i * 22, 210 - i * 14, { dur: long + 0.06, vol, type: 'sawtooth' }); sound.hiss({ from: 700, to: 400, dur: long, vol: vol * 0.7 }) }
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 260, to: 420, dur: 1.8, vol: 0.05 })], [0.5, () => sound.glide(70, 210, { dur: 1.5, vol: 0.05, type: 'sawtooth' })],
        ...SEND.map(({ at, long }): Cue => [at, () => { sound.note(76, { voice: 'organ', dur: long, vol: 0.12 }); sound.note(100, { voice: 'wood', dur: 0.03, vol: 0.04 }) }]),
        ...PULSE.map((m, i): Cue => [m.lit, () => { sound.note([48, 52, 55, 60, 52, 57, 60][m.letter] + 12 * (m.n % 2) + 12, { voice: 'glass', dur: 0.5, vol: 0.045 }); sparks.burst(w(m.home.x, 0.05, m.home.z), { n: 5 + (i % 3), colors: ['#ffd98a', '#8fc7e8'], up: 1, speed: 0.4, size: 0.035 }) }]),
        [DONE, () => { for (const n of [48, 55, 60, 64]) sound.note(n, { voice: 'organ', dur: 1.1, vol: 0.03 }) }],
        ...herd.map((h): Cue => [h.at - 0.1, () => { sound.hiss({ from: 900, to: 1900, dur: 0.2, vol: 0.07 }); sparks.burst(w(h.wet.x, 0.04, h.wet.z), { n: 8, colors: ['#bfe4f5', '#ffffff'], up: 0.9, speed: 0.6, size: 0.035 }) }]), ...BARK.map((k): Cue => [k.at, () => ark(k.long, k.i, k.i ? 0.055 : 0.1)]),
        ...Array.from({ length: 12 }, (_, i): Cue => [GO + 0.5 + i * 0.21, () => sound.note(43 + (i % 2) * 3, { voice: 'wood', dur: 0.06, vol: 0.09 })]), [UP, () => sound.hiss({ from: 1000, to: 2200, dur: 0.3, vol: 0.1 })], [UP + 0.6, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.2 })],
        ...TACK.map(({ at, long }): Cue => [at, () => { sound.note(76, { voice: 'organ', dur: long, vol: 0.13 }); for (const n of [55, 64]) sound.note(n, { voice: 'glass', dur: long, vol: 0.04 }) }]), [TACK.at(-1)!.at + 0.4, () => { for (let i = 0; i < 9; i++) { sound.hiss({ delay: i * 0.13, from: 1500, to: 900, dur: 0.06, vol: 0.12 }) } ark(0.3, 0, 0.09); sound.tune('67:.5 72:.5 76:1.5', { bpm: 200, voice: 'glass', vol: 0.1, delay: 0.3 }) }],
      ],
      shots: [
        { at: 0, turn: -6, pitch: 24, near: 0.085, target: to(SX + 0.05, D + 0.28, SZ + 0.25) }, { at: 1.9, turn: -4, pitch: 26, near: 0.09, target: to(SX + 0.05, D + 0.3, SZ + 0.25) }, { at: 3.5, turn: 0, pitch: 38, near: 0.3, target: to(SX + 1.2, 0.3, 2.2) }, { at: 5.2, turn: 0, pitch: 47, near: 0.52, target: to(-0.2, 0, 4.4) }, { at: DONE + 0.3, turn: 0, pitch: 48, near: 0.52, target: to(0.4, 0, 4.7) },
        { at: FIRST + 0.7, turn: 0, pitch: 24, near: 0.1, target: to(-5.2, 0.1, 4.2) }, { at: GO + 0.3, turn: 0, pitch: 24, near: 0.1, target: to(-5.2, 0.1, 4.1) }, { at: WALK, turn: -2, pitch: 25, near: 0.085, target: to(SX - 0.1, D + 0.12, SZ + 0.75) }, { at: UP + 0.5, turn: -4, pitch: 24, near: 0.058, target: to(DESK.x - 0.12, D + 0.2, DESK.z + 0.12) }, { at: TURN + 0.6, turn: -4, pitch: 24, near: 0.058, target: to(DESK.x - 0.12, D + 0.2, DESK.z + 0.12) },
        { at: TURN + 2.0, turn: 0, pitch: 47, near: 0.52, target: to(0.2, 0, 4.6) }, { at: END, turn: 0, pitch: 47, near: 0.52, target: to(0.2, 0, 4.6) },
      ],
      light: () => ({ night: 1 }),
      play(t) {
        now.value = t; const sending = SEND.find((m) => t >= m.at && t < m.at + m.long), late = TACK.find((m) => t >= m.at && t < m.at + m.long), press = sending || late ? 1 : 0, talks = part(t, TACK[0].at - 0.2, TACK[0].at) * (t < TACK.at(-1)!.at + TACK.at(-1)!.long ? 1 : 0)
        // Along the wire, from tower to tower, and out over the land.
        PULSE.forEach((m, i) => { const k = part(t, m.at, m.lit), long = m.long > 0.15 ? 2.6 : 1, f = 0.42; if (k > 0 && k < 1) { if (k < f) { line.getPointAt(k / f, p); line.getTangentAt(Math.min(0.999, k / f), a) } else { const u = (k - f) / (1 - f), e = mast(-1.22, 0.96); p.lerpVectors(e, m.home, u); p.y += 1.7 * hop(u, 0, 1); a.subVectors(m.home, e); a.y += 6.8 * (1 - 2 * u) } q.setFromUnitVectors(X, a.normalize()) } sent.put(i, p, q, k > 0 && k < 1 ? wide.set(0.055 * long, 0.055, 0.055).multiplyScalar(k < f ? 0.7 : 1.15) : 0) }); sent.send()
        lamps.forEach((l, i) => l.scale.setScalar(0.7 + 0.8 * [...SEND, ...TACK].reduce((v, m) => Math.max(v, hold(t, m.at + (5 - i) * 0.05 + 0.1, m.at + (5 - i) * 0.05 + 0.15, m.at + m.long + (5 - i) * 0.05 + 0.1, m.at + m.long + (5 - i) * 0.05 + 0.2)), 0)))
        dots.forEach((d, i) => { const k = part(t, d.at, d.at + 0.35), on = k > 0 ? pop(k) + 0.7 * hop(t, d.at, d.at + 0.4) : 0, wink = lerp(1, late ? 1.25 : 0.42, talks), bob = 0.05 + 0.012 * Math.sin(t * 2 + d.p.x * 2 + d.p.z); p.copy(d.p).setY(bob); lights.put(i, p, none, on * wink); p.y = 0.03; glow.put(i, p, none, on * wink * (1.25 + 0.12 * Math.sin(t * 3 + i))) }); lights.send(); glow.send()
        // He sends, he listens, he writes down what he hears, and goes to see who it is.
        const hears = hold(t, SENT + 0.4, SENT + 0.7, FIRST + 0.3, FIRST + 0.5), writes = hold(t, FIRST + 0.6, FIRST + 0.8, WALK - 0.2, WALK); man.position.set(SEAT[0], D, SEAT[1]); man.rotation.set(0, -0.35 * hears, 0)
        if (t > WALK) { if (!walk(man, t, SEAT, ASIDE, WALK, WALK + 0.25, () => D, 22, 0.03) && !walk(man, t, ASIDE, EDGE, WALK + 0.25, WALK + 0.55, () => D, 22, 0.03)) man.rotation.y = -0.5 + 0.35 * Math.sin((t - WALK) * 3) * (t < TURN ? 1 : 0) }
        him.rotation.set(0.12 * writes, 0, 0.13 * hears); const seen = ramp(t, TURN, TURN + 0.18); if (seen > 0) { man.rotation.y = lerp(man.rotation.y, 1.5, seen); man.position.y = D + 0.1 * hop(t, TURN + 0.15, TURN + 0.42) }
        const look = hold(t, WALK + 0.5, WALK + 0.7, TURN, TURN + 0.15); arms[1].rotation.set(lerp(lerp(-1.25 + 0.16 * press * (t < WALK ? 1 : 0), -2.7, hears), -0.2, ramp(t, WALK, WALK + 0.2) * (1 - look)) - 1.1 * look, 0, -0.5 * hears - 0.5 * look); arms[0].rotation.set(lerp(-0.9, -1.3, writes) + 0.1 * Math.sin(t * 34) * writes, 0, 0.18 * Math.sin(t * 31) * writes + 0.5 * seen); if (seen) arms[1].rotation.set(-0.4, 0, 0.5)
        lines.forEach((l, i) => { l.scale.x = Math.max(0.01, part(t, FIRST + 0.8 + i * 0.4, FIRST + 1.2 + i * 0.4)) })
        // Out of the sea, past the fortress, over the railway and the road, and up to the station.
        herd.forEach((h, i) => { const k = pop(part(t, h.at - 0.15, h.at + 0.2)), bark = BARK.reduce((v, m) => (m.i === i ? Math.max(v, hold(t, m.at, m.at + 0.04, m.at + m.long, m.at + m.long + 0.06)) : v), 0), claps = ramp(t, TACK.at(-1)!.at + 0.4, TACK.at(-1)!.at + 0.5), moving = t > GO + h.a && t < GO + h.a + 2.9; waddle(i, t, p); waddle(i, t + 0.06, a); const wet = floor(p.x, p.z) < 0.03, hump = moving ? Math.abs(Math.sin(t * 13 + i)) : 0; h.g.visible = t > h.at - 0.2; h.g.scale.setScalar(h.size)
          h.g.position.set(p.x, wet ? (lerp(-0.62, -0.2, k) + 0.05 * bark) * h.size : (Math.max(floor(p.x, p.z), Math.hypot(p.x - SX, p.z - SZ) < 1.3 ? D : 0) + 0.05 * hump), p.z); const yaw = moving ? Math.atan2(-(a.z - p.z), a.x - p.x) : t < GO + 1 ? 1.4 : Math.atan2(-(DESK.z - p.z), DESK.x - p.x), sit = moving && !wet ? 0.12 + 0.22 * hump : wet ? 1.0 : 0.75; h.g.rotation.set(0, yaw, sit + 0.1 * bark, 'YXZ'); h.head.rotation.z = (moving && !wet ? -0.1 : -0.7) + 0.35 * bark; h.jaw.rotation.z = -0.55 * bark; h.flap.forEach((f, s) => { f.rotation.set((s ? -1 : 1) * (0.6 + 0.8 * Math.abs(Math.sin(t * 12 + i))) * claps, 0, moving ? 0.7 * Math.sin(t * 13 + i) : 0) }) })
        // While he looks out to sea, somebody takes his place.
        const j = part(t, UP, UP + 0.45); star.g.visible = t > UP - 0.05; leap(star.g, j, a.set(DESK.x + 0.42, D, DESK.z + 0.02), b.set(DESK.x - 0.02, D + 0.075, DESK.z - 0.17), 0.3); star.g.rotation.set(0, lerp(-Math.PI, -Math.PI / 2, ramp(j, 0.3, 1)), lerp(1.2, 0.95, j) + 0.03 * press, 'YXZ'); star.head.rotation.set(0.35 * hold(t, TURN + 0.1, TURN + 0.3, TURN + 1, TURN + 1.3), 0, -0.85 - 0.08 * press); star.jaw.rotation.z = -0.4 * press; star.flap[1].rotation.set(0, 0, (0.9 + 0.35 * press) * ramp(j, 0.9, 1)); star.flap[1].scale.y = 1 + 0.9 * ramp(j, 0.8, 1); star.g.scale.setScalar(0.52)
      },
    }
  },
})

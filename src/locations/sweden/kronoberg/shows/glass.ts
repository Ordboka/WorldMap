import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { river } from '@/engine/landscape'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { ground } from '../ground'
import { GLASS } from '../models'
import { GROWN, NAME, PINE, UV, chart, dry, folk, from, hush, inTheWay, lie, reachOf, repaint } from '../stage'

export const title = 'The apprentice opens the wrong hatch'
const YAW = -16

export default defineFinale({
  text: 'The first glassblowers at Kosta came from other parts of Europe, and they kept their secrets to themselves. It took several decades before Swedes had learned how to blow glass too. The furnaces have been lit since 26 July 1742, so there has been time to practise.',
  source: 'https://kostaboda.com/history',

  // Late in the evening somebody opens a hatch at Kosta that should have stayed shut. The glass runs out through the forest, the other glassworks follow, and it all ends up as the name. It is a disaster, until the master takes a herring out of his pocket.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage)
    const PULL = 1.1, GO = 1.35, FILL = 5.3, FULL = 10.3, COOL = 10.7, FRY = 14.4, GIVE = 15.6, BITE = 16.5, END = 19.5
    const land = ground(), floor = dry(), sheet = onLand(stage, NAME, floor, { at: [9.4, -5.35], wide: 12.2, yaw: YAW, own: GROWN }), { put } = sheet, { aim } = lie(sheet), ry = (YAW * Math.PI) / 180, whole = pen(sheet.strokes, 0), reach = reachOf(sheet.strokes, whole.starts, (x, y) => put(x, y))
    const kosta = land.spot('glass'), mouth = V(kosta.x - 0.12, kosta.y + 0.22, kosta.z - 0.13), HUE = [4, 0, 2, 3, 1, 6, 4, 0, 2].map((i) => GLASS[i]), letters = [...NAME].map((_, i) => { const strokes = sheet.strokes.filter((s) => s.letter === i), line = pen(strokes, 0); return { i, strokes, line, from: FILL + 0.42 * [2, 1, 0, 2, 1, 0, 0, 1, 2][i], to: 0 } }); letters.forEach((l) => (l.to = Math.min(FULL, l.from + 3.6)))

    // ---------- from three glassworks down through the forest, each to three letters ----------
    const streams = ([[[mouth.x, mouth.z], [mouth.x - 0.05, mouth.z + 0.3], [10.75, -1.0], [9.7, -1.0], [9.6, -2.6], [10.7, -3.5]], [[8.3, -0.2], [7.9, -0.9], [8.4, -1.9], [7.9, -2.8], [8.0, -3.6]], [[5.6, -0.2], [6.3, -0.9], [5.6, -1.8], [6.2, -3.1], [5.4, -4.4]]] as [number, number][][]).flatMap((trunk, w) => [0, 1, 2].map((j) => {
      const l = letters[(2 - w) * 3 + j], a = l.strokes[0].at(0), end = put(a.x, a.y), low = put(a.x + (l.i === 8 ? 0.5 : 0), l.i === 8 ? -0.1 : -0.75), c = new T.CatmullRomCurve3([...trunk.map(([x, z]) => V(x, 0, z)), V(low.x, 0, low.z), V(end.x, 0, end.z)], false, 'centripetal'), n = Math.round(c.getLength() / 0.06), pts = Array.from({ length: n + 1 }, (_, k) => { const p = c.getPointAt(k / n); let y = 0; for (let m = 0; m < 6; m++) y = Math.max(y, floor(p.x + 0.09 * Math.cos(m), p.z + 0.09 * Math.sin(m))); p.y = Math.max(y + 0.03, w ? 0 : mouth.y * (1 - ramp(k, 2, 7))); return p })
      const time = { value: 0 }, r = river(root, pts, () => 0.095, ['#ff5410', '#ffe9a0'], time); return { ...r, pts, time, l, w }
    })), far = (s: (typeof streams)[number], t: number) => pace(t, GO + s.w * 0.55, s.l.from, 0.1) * s.long
    const runs = streams.flatMap((s) => s.pts.filter((_, k) => k % 3 === 0).map((p, k, all) => ({ x: p.x, z: p.z, at: GO + s.w * 0.55 + (k / all.length) * (s.l.from - GO) }))), hot = (x: number, z: number) => { let d = 9, at = 0; for (const q of runs) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; at = q.at } } return { d, at } }
    const POST = put(3.62, -0.86), tint = HUE.map((h) => new T.Color(h)), u = { now: { value: 0 }, there: { value: 0 }, cold: { value: 0 }, drain: { value: 0 }, lamp: { value: chart((x, z) => { const { far, letter } = reach(x, z), c = tint[letter]; return [c.r, c.g, c.b, 1 - far / 0.9] }) }, lava: { value: chart((x, z) => { const h = hot(x, z), { far: near, letter } = reach(x, z); return [1 - h.d / 0.8, h.at / 20, near < 0.9 ? letters[letter].from / 20 : 1, 0] }) } }
    repaint(stage, 'glass', u, (x, z, kind) => (inTheWay(reach, x, z, kind === PINE ? 0.28 : 0.34) || hot(x, z).d < 0.2 || hot(x, z - 0.2).d < 0.16 || Math.hypot(x - POST.x, z - POST.z) < 0.75 ? 0.1 : -1), {
      head: `uniform sampler2D lamp,lava;uniform float now,there,cold,drain;${UV}`,
      color: `vec4 a=texture2D(lamp,uvOf(w.xz)),b=texture2D(lava,uvOf(w.xz));float s=b.r*b.r*smoothstep(0.,.5,now-b.g*20.)*(1.-drain),l=a.a*a.a*smoothstep(0.,2.5,now-b.b*20.),x=smoothstep(0.,1.,cold);glow=there*(.25+c)*(vec3(1.2,.38,.06)*(s+l*(1.-x))*(.8+.12*sin(now*9.+w.x*4.))+a.rgb*l*x*1.1);`,
    })

    // ---------- the letters: orange as long as they are hot ----------
    const HOT = new T.Color('#ff7a18'), GLOW = new T.Color('#ff6a10'), glass = letters.map((l) => { const paint = new T.MeshStandardMaterial({ color: HUE[l.i], emissive: HUE[l.i], roughness: 0.06 }); return { ...l, paint, shape: band(root, l.strokes, l.line.starts, paint, { half: 0.09, round: 10, z: 0.03, put }) } }), glint = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }), shine = band(root, sheet.strokes, whole.starts, glint, { half: 0.014, put: (x, y) => { const p = put(x - 0.025, y + 0.03); p.y += 0.175; return p } }); shine.shown(99)

    // ---------- the village ----------
    const look = { trousers: '#3b4252' }, lad = folk(kit, root, '#f0c33a', { ...look, hat: '#c8402f' }, 0.72), master = folk(kit, root, '#e8e4d8', { ...look, hair: '#c9c5bd', hat: '#4a4038' }, 0.98), rest = ['#6f8fb0', '#b8503f', '#5f8a6a', '#8a5fa8', '#d98a4a'].map((c, i) => folk(kit, root, c, { ...look, hair: ['#6d4630', '#e2c069', '#23232b'][i % 3], ...(i % 2 ? { skirt: '#4a5a7a', scarf: '#f4efe3' } : {}) }, 0.86))
    const herring = () => { const g = kit.live(root); kit.rod(g, '#a87a4c', [-0.42, 0, 0], [0.1, 0, 0], 0.009); kit.ball(g, '#cfdbe2', 0.095, 0.06, 0, 0, 0.032, 0.024); kit.cut(g, '#9fb2bd', [[-0.02, 0], [-0.085, 0.045], [-0.085, -0.045]], 0.012, -0.01, 0, 0); kit.ball(g, '#23232b', 0.009, 0.12, 0.01, 0.018); return g }
    // Where they stand, and the spot on the glass they fry at: round the last letter.
    const PLACES: [number, number, number, number][] = [[3.1, 0.06, 3.26, -0.06], [3.16, -0.68, 3.32, -0.38], [3.42, 0.12, 3.29, -0.02], [3.5, -0.12, 3.5, -0.46], [4.2, -0.5, 3.88, -0.34], [3.98, -0.74, 3.78, -0.42]], fish = PLACES.map(herring), prize = herring(), puffs = Array.from({ length: 14 }, () => { const g = kit.live(root); kit.ball(g, new T.MeshBasicMaterial({ color: '#fff2e0', transparent: true, opacity: 0.35, depthWrite: false }), 0.07); return g })
    const lamp = kit.halo(root, '#ff9a34', 1.5, mouth.x, mouth.y, mouth.z + 0.25, { always: true, strength: 0.5 }), p = V(), w = V(), q = new T.Quaternion(), hue = new T.Color(), SEAT = put(3.72, -0.98), RUN = new T.CatmullRomCurve3([V(kosta.x + 0.25, 0, kosta.z + 0.28), V(kosta.x - 0.2, 0, kosta.z + 0.95), V(10.2, 0, -0.55), V(10.6, 0, -1.5 + 0.9), V(12.5, 0, -0.75), V(13.6, 0, -2.0), V(SEAT.x, 0, SEAT.z)])
    const mid = aim(-0.1, -0.35), NOTES = [60, 64, 67, 72, 74, 76, 79, 84, 88], T0 = from(YAW), shop: [number, number, number] = [kosta.x + 0.05, kosta.y + 0.35, kosta.z + 0.1]
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 180, to: 380, dur: 1.4, vol: 0.12 })], [0.5, () => sound.tune('72:.5 76:.5 74:.5', { bpm: 210, voice: 'wood', vol: 0.06 })], [PULL, () => { sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.3 }); sound.glide(700, 320, { dur: 0.25, type: 'triangle', vol: 0.06 }) }], [GO, () => { sound.hiss({ from: 260, to: 900, dur: 1.2, vol: 0.18 }); sparks.burst(mouth, { n: 22, colors: ['#ffb347', '#ffe9a0', '#ff7a18'], up: 1.3, speed: 1.2, size: 0.03 }) }], [GO + 0.4, () => sound.glide(420, 780, { dur: 0.35, type: 'triangle', vol: 0.07 })],
        ...beat(GO + 0.8, 0.17, 18, (i) => sound.note(i % 2 ? 50 : 55, { voice: 'wood', dur: 0.05, vol: 0.09 })), ...beat(GO + 0.6, 0.8, 11, (i) => { sound.hiss({ from: 220 + i * 25, to: 520 + i * 40, dur: 0.9, vol: 0.08 }); [[38, 45, 53], [41, 48, 57], [36, 43, 52], [43, 50, 59]][(i >> 1) % 4].forEach((n) => sound.note(n, { voice: 'organ', dur: 0.95, vol: 0.03 })) }), ...beat(GO + 1, 0.2, 40, (i) => sound.note([62, 69, 65, 74][i % 4] + (i > 19 ? 5 : 0), { voice: 'glass', dur: 0.35, vol: 0.035 })),
        ...glass.map((_, i): Cue => [COOL + i * 0.13, () => { sound.note(NOTES[i], { voice: 'glass', dur: 1.8, vol: 0.13 }); sound.note(NOTES[i] + 12, { voice: 'glass', dur: 1.2, vol: 0.05 }) }]), [12.4, () => sound.tune('57:.5 56:.5 55:.5 54:1.5', { bpm: 190, voice: 'brass', vol: 0.06 })],
        ...beat(FRY, 0.16, 8, () => sound.hiss({ from: 5200, to: 3200, dur: 0.3, vol: 0.07 })), [GIVE, () => sound.tune('67:.3 72:.6', { bpm: 170, voice: 'wood', vol: 0.12 })], [BITE, () => { sound.hiss({ from: 2600, to: 900, dur: 0.09, vol: 0.2 }); sound.hiss({ from: 2200, to: 900, dur: 0.09, vol: 0.16, delay: 0.2 }) }], [17.2, () => { perform('glass'); NOTES.forEach((n, i) => sound.note(n, { voice: 'glass', dur: 2.2, vol: 0.08, delay: i * 0.06 })) }], chord(sound, 17.3, [48, 55, 60, 64], { dur: 2 }),
      ],
      shots: [
        { at: 0, turn: T0 + 6, pitch: 24, near: 0.085, target: shop }, { at: 1.7, turn: T0 + 3, pitch: 27, near: 0.095, target: shop }, { at: 3.6, turn: T0, pitch: 40, near: 0.24, target: [9.6, 0.7, -2.4] }, { at: 6, turn: T0, pitch: 47, near: 0.385, target: mid }, { at: 12, turn: T0, pitch: 47, near: 0.375, target: mid },
        { at: FRY - 0.5, turn: T0 + 2, pitch: 32, near: 0.105, target: aim(3.62, -0.42) }, { at: BITE + 0.35, turn: T0 + 2, pitch: 32, near: 0.1, target: aim(3.62, -0.45) }, { at: 18.1, turn: T0, pitch: 46, near: 0.37, target: mid }, { at: END, turn: T0, pitch: 46, near: 0.365, target: mid },
      ],
      light: (t) => { const k = hold(t, 0, 0.7, END - 0.7, END); return { night: 0.72 * k, sky: ['#26346e', '#d9806a'], sun: '#c9a0c0', much: 0.8 * k } },
      play(t) {
        const drain = ramp(t, FULL, COOL + 0.8); u.now.value = t; u.there.value = hold(t, 0, 0.6, END - 0.5, END); u.cold.value = ramp(t, COOL, COOL + 1.4); u.drain.value = drain
        streams.forEach((s) => { s.time.value = t * 0.5; s.run(Math.max(0, far(s, t)) * (t > GO ? 1.02 : 0), s.long * ramp(t, FULL - 0.4, COOL + 0.6)) }); lamp.scale.setScalar(1.5 * hold(t, 0, 0.4, END - 0.4, END) * (0.8 + 0.5 * hold(t, GO, GO + 0.3, 9, 11)) + 0.08 * Math.sin(t * 17))
        glass.forEach(({ i, paint, shape, line, from: a, to: b }) => { const k = pace(t, a, b, 0.1), cool = ramp(t, COOL + i * 0.13, COOL + 0.5 + i * 0.13); shape.shown(t > a ? k * line.long : -1); hue.set(HUE[i]); paint.color.copy(HOT).lerp(hue, cool); paint.emissive.copy(GLOW).lerp(hue, cool); paint.emissiveIntensity = lerp(1.15 + 0.12 * Math.sin(t * 7 + i), 0.55, cool) + 0.7 * hop(t, COOL + i * 0.13, COOL + 0.6 + i * 0.13) + 0.6 * hop(t, 17.2 + i * 0.06, 17.8 + i * 0.06) }); glint.opacity = 0.75 * ramp(t, COOL + 0.6, COOL + 1.8) * (1 - ramp(t, END - 0.4, END))

        // ---------- he has seen where it went ----------
        const run = part(t, GO + 0.7, 4.8), late = ramp(t, 11.2, 13.3), k = run < 1 ? 0.5 * ramp(run, 0, 1) : 0.5 + 0.5 * late, moving = (run > 0 && run < 1) || (late > 0 && late < 1), happy = ramp(t, BITE, BITE + 0.2), sit = ramp(t, 13.3, 13.6) * (1 - ramp(t, GIVE + 0.1, GIVE + 0.4))
        RUN.getPointAt(k, p); RUN.getTangentAt(Math.min(0.995, k), w); lad.g.position.set(p.x, Math.max(floor(p.x, p.z), p.z < kosta.z + 0.45 ? kosta.y + 0.02 : 0) + (moving ? 0.06 * Math.abs(Math.sin(t * 15)) : 0) + 0.12 * hop(t, GO, GO + 0.35) - 0.06 * sit + 0.06 * happy * Math.abs(Math.sin(t * 9)), p.z)
        const face = t < GO + 0.6 ? lerp(-2.2, -1.2, ramp(t, GO, GO + 0.3)) : late >= 1 ? ry + lerp(0.3, -1.1, ramp(t, GIVE - 0.4, GIVE)) : moving ? Math.atan2(w.x, w.z) : -2.4; lad.g.rotation.set(0.25 * sit + (moving ? 0.15 : 0), face, 0, 'YXZ'); const tug = hold(t, 0.3, 0.6, PULL, PULL + 0.15), panic = hold(t, GO, GO + 0.2, 4.8, 5.4); lad.arms.forEach((a, i) => a.rotation.set(-1.5 * tug - 2.7 * panic + 0.4 * panic * Math.sin(t * 16 + i * 3) - 0.9 * sit - 1.5 * ramp(t, GIVE, GIVE + 0.3), 0, 0)); lad.g.scale.setScalar(0.72 * hold(t, -1, 0.01, END - 0.3, END))
        const all = [master, ...rest]; all.forEach((f, i) => {
          const [x, y, fx, fy] = PLACES[i], go = ramp(t, 10.9 + i * 0.14, 13.2 + i * 0.14), a = put(x, y), b = put(fx, fy); p.set(kosta.x - 0.5 + i * 0.22, 0, kosta.z + 0.95); const m = V(13.4, 0, -1.7); p.multiplyScalar((1 - go) ** 2).addScaledVector(m, 2 * go * (1 - go)).addScaledVector(a, go * go); f.g.position.set(p.x, floor(p.x, p.z) + (go > 0 && go < 1 ? 0.05 * Math.abs(Math.sin(t * 13 + i)) : 0) + 0.05 * happy * Math.abs(Math.sin(t * 8 + i)), p.z)
          const near = V(b.x - a.x, 0, b.z - a.z), give = i === 0 ? hold(t, GIVE - 0.35, GIVE - 0.05, BITE, BITE + 0.4) : 0; f.g.rotation.y = go < 0.95 ? Math.atan2(m.x - f.g.position.x, m.z - f.g.position.z - (go > 0.4 ? 1.6 : 0)) : Math.atan2(near.x, near.z); if (give) f.g.rotation.y = lerp(f.g.rotation.y, Math.atan2(SEAT.x - a.x, SEAT.z - a.z), give); f.g.visible = t > 10.6; f.g.scale.setScalar((i ? 0.86 : 0.98) * hold(t, 10.6, 10.9, END - 0.3, END))
          const fry = ramp(t, FRY - 0.5 + i * 0.05, FRY - 0.1 + i * 0.05); f.arms.forEach((o, j) => o.rotation.set(j ? -1.25 * fry : -0.2 - 0.6 * (go < 1 ? Math.sin(t * 12) : 0), 0, 0)); fish[i].visible = fry > 0.02 && !(i === 0 && t > GIVE); w.set(b.x, b.y + 0.2, b.z); p.set(a.x, a.y + 0.33, a.z); fish[i].position.lerpVectors(p, w, 0.86); fish[i].position.y += 0.03 * Math.sin(t * 3 + i) + 0.02; steer(q, p.subVectors(w, p)); fish[i].quaternion.copy(q); fish[i].scale.setScalar(Math.max(0.01, 1.15 * pop(fry) * (1 - ramp(t, END - 0.4, END - 0.1))))
        })
        const got = ramp(t, GIVE, GIVE + 0.35); prize.visible = t > GIVE; p.copy(fish[0].position).lerp(w.copy(lad.g.position).setY(lad.g.position.y + 0.28).add(V(-0.12, 0, 0.12)), got); p.y += 0.35 * hop(got, 0, 1); prize.position.copy(p); prize.rotation.set(0, ry, lerp(0.2, 1.1, got)); prize.scale.setScalar(1.15 * (1 - ramp(t, END - 0.4, END - 0.1)) + 0.01)
        puffs.forEach((g, i) => { const c = ((t - FRY) * 0.6 + dice(i, 2)) % 1, [, , x, y] = PLACES[i % 6]; g.visible = t > FRY + 0.2 && t < END - 0.4 && c > 0; put(x, y, 0, p); g.position.set(p.x + 0.05 * Math.sin(c * 9 + i), p.y + 0.24 + 0.6 * c, p.z); g.scale.setScalar(Math.max(0.01, (0.4 + 0.9 * c) * (1 - c))) })
      },
    }
  },
})

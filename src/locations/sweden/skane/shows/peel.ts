import * as T from 'three'
import { hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, follow, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { ground } from '../ground'
import { ROUND, county, folk, inWay, mills, over, pig, quiet, repaint, stand } from '../stage'

export const title = 'One long apple peel'
const MID: [number, number] = [0.6, 10.25], WIDE = 11.6, IRON: [number, number] = [9.35, 7.5]

export default defineFinale({
  text: 'The guest is a Linderöd pig, named after a ridge in Skåne. It is the only old Swedish breed of pig that nobody ever tried to improve. In 1992 there were eight of them left. By 2018 there were more than six hundred.',
  source: 'https://sv.wikipedia.org/wiki/Linder%C3%B6dssvin',

  // October in the orchards at Kivik. Granny peels an apple in one single piece, and the peel runs off across the real county, past the cake and round the cathedral of Lund, and writes the name on the plain. A pig near Malmö finds the beginning of it and eats its way back to her, getting rounder all the time.
  show(stage) {
    const { kit, root, sound, perform } = stage, land = ground()
    const GO = 1.4, DONE = 10.9, PIG = 11, SLURP = 12.5, CAUGHT = 15.3, GIFT = 16, GULP = 16.6, END = 19.5

    // ---------- October: stubble, ploughed earth and golden beeches ----------
    const lie = over(), name = onLand(stage, 'SKÅNE', lie, { at: MID, wide: WIDE, own: ROUND }), line = pen(name.strokes, 0.1), S0 = name.strokes[0], first = S0.at(0), K = 0.53, Y = land.floor(...IRON) + 0.02, AX = Y + 0.82 * K, R = 0.46
    quiet(stage, (x, z) => z > 5.4 && x > -6.8 && x < 11.5)
    // ---------- the machine ----------
    const iron = kit.live(root, IRON[0], Y, IRON[1]), black = '#3c4550'; kit.box(iron, '#a9774a', 1.5, 0.14, 0.62, -0.05, -0.03, 0); kit.rod(iron, black, [-0.62, 0.1, 0], [-0.62, 0.86, 0], 0.055); kit.disk(iron, black, 0.16, 0.05, -0.62, 0.1, 0); kit.rod(iron, black, [0.6, 0.1, -0.2], [0.6, 0.86, -0.2], 0.04); kit.rod(iron, black, [0.6, 0.86, -0.2], [0.6, 0.84, 0.05], 0.03)
    const shaft = kit.live(root, IRON[0], AX, IRON[1]); kit.rod(shaft, '#8d969c', [-0.85, 0, 0], [-0.3, 0, 0], 0.035); kit.rod(shaft, black, [-0.85, 0, 0], [-0.85, 0.3, 0], 0.035); kit.rod(shaft, '#a8452f', [-0.85, 0.3, 0], [-1.12, 0.3, 0], 0.05); for (let i = 0; i < 12; i++) { const c = kit.box(shaft, '#a8452f', 0.05, 0.05, 0.05, -0.5, Math.cos(i * 0.524) * 0.17, Math.sin(i * 0.524) * 0.17); c.rotation.x = -i * 0.524 } const cog = kit.disk(shaft, '#a8452f', 0.18, 0.05, -0.475, 0, 0, 0.18, 24); cog.rotation.z = Math.PI / 2
    const apple = kit.live(root), round = (r: number, c: string) => { const g = new T.SphereGeometry(r, 28, 22), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i) / r, k = 1 - 0.2 * Math.max(0, Math.abs(y) - 0.9) / 0.1; a.setXYZ(i, a.getX(i) * (1 + 0.07 * y), a.getY(i) * k * 0.9, a.getZ(i) * (1 + 0.05 * y)) } g.rotateZ(Math.PI / 2); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: 0.45 })); m.userData.keep = true; m.castShadow = true; apple.add(m); return m }
    const skin = round(R, '#cf2f26'); round(R * 0.965, '#f7ecc4'); kit.rod(apple, '#5f3a22', [-R * 0.8, 0, 0], [-R * 1.15, 0.05, 0], 0.022); const leaf = kit.ball(apple, '#6aa544', 0.13, -R * 1.08, 0.12, 0, 0.02, 0.06); leaf.rotation.z = 0.7
    const knife = kit.live(root); kit.rod(knife, black, [0, -0.72, 0.16], [0, -0.1, 0.2], 0.035); kit.rod(knife, black, [0, -0.1, 0.2], [0, 0, 0.05], 0.03); kit.box(knife, '#dfe5e9', 0.15, 0.03, 0.08, 0, -0.015, 0.03)

    // ---------- the peel, from the knife to the last letter, in one piece ----------
    const [ix0, iz0] = IRON, r = R * K, cut = V(ix0 + r * 0.75, AX - 0.03, iz0 + r * 0.72), into = name.put(first.x, first.y), route = new T.CatmullRomCurve3([[cut.x, cut.z], [ix0 + 0.12, iz0 + 0.5], [ix0 - 0.6, iz0 + 0.5], [7.5, 7.35], [6, 6.5], [4.4, 5.95], [2.6, 5.95], [0.7, 5.4], [-1.2, 5.35], [-2.5, 6.2], [-3.6, 7], [-4.75, 8.3], [into.x - 0.5, into.z - 1.5], [into.x - 0.42, into.z - 0.7], [into.x - 0.12, into.z - 0.18], [into.x, into.z]].map(([x, z]) => V(x, 0, z)), false, 'centripetal')
    route.arcLengthDivisions = 900; const LONG = route.getLength(), LEAD = LONG / name.size, TOTAL = LEAD + line.long, w = V(), p = V(), z = V()
    const spot = (d: number, out = V()) => { if (d < LEAD) { route.getPointAt(Math.max(0, d) / LEAD, out); return out.setY(lerp(cut.y, lie(out.x, out.z) + 0.05, ramp(d * name.size, 0, 0.55))) } const u = Math.min(line.long, d - LEAD); line.at(u, out); return name.put(out.x, out.y, out.z + 0.016, out) }
    // Between two strokes it turns over, and shows its white side.
    const turned = (d: number) => { const u = d - LEAD; if (u < 0) return 0; const i = line.starts.findLastIndex((s) => s <= u), end = line.starts[i] + name.strokes[i].long, next = line.starts[i + 1]; if (u <= end || next === undefined) return 0; const L = next - end, e = Math.min(0.09, L * 0.3); return ramp(u, end, end + e) * (1 - ramp(u, next - e, next)) }
    const wide = (d: number) => lerp(0.055, 0.185, ramp(d, 0, LEAD * 0.75)), across = [-1, -0.72, 0, 0.72, 1], W = across.length, red = new T.Color(), cream = new T.Color('#f6e8bd')
    const strip = (from: number, to: number) => { const n = Math.ceil((to - from) / 0.014); return { from, to, n, meshes: [1, -1].map((face) => {
      const pos: number[] = [], hue: number[] = [], ix: number[] = [], a = V(), b = V(), up = V(), side = V(), tan = V()
      for (let k = 0; k <= n; k++) {
        const d = from + (k / n) * (to - from), o = turned(d); spot(d, p); spot(Math.max(0, d - 0.02), a); spot(Math.min(TOTAL, d + 0.02), b); tan.subVectors(b, a).normalize(); side.crossVectors(up.set(0, 1, 0), tan).normalize(); up.crossVectors(tan, side); side.multiplyScalar(Math.cos(o * Math.PI)).addScaledVector(up, Math.sin(o * Math.PI)); up.crossVectors(tan, side)
        const half = wide(d) * (1 + 0.1 * Math.sin(d * 9) + 0.05 * Math.sin(d * 23)) * (1 - 0.78 * o) * Math.min(1, 0.25 + (TOTAL - d) * 9); across.forEach((s) => { const lift = (0.028 * s * s + (face > 0 ? 0.012 : 0)) * (1 - o); pos.push(p.x + side.x * s * half + up.x * lift, p.y + side.y * s * half + up.y * lift + (o > 0 ? 0.02 : 0), p.z + side.z * s * half + up.z * lift); if (face < 0 || Math.abs(s) === 1) hue.push(cream.r, cream.g, cream.b); else { red.set('#d0201c').lerp(z2.set('#e8a23a'), 0.4 * Math.max(0, Math.sin(d * 2.1 + s) - 0.6)); hue.push(red.r, red.g, red.b) } })
        if (k < n) for (let e = 0; e < W - 1; e++) { const q = k * W + e; if (face > 0) ix.push(q, q + W, q + 1, q + 1, q + W, q + W + 1); else ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) }
      }
      const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(hue, 3)).setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })); m.userData.keep = true; m.castShadow = face > 0; m.frustumCulled = false; root.add(m); return m
    }) } }, z2 = new T.Color(), trail = strip(0, LEAD), letters = strip(LEAD, TOTAL)
    const far = (t: number) => pace(t, GO, DONE, 0.05) * TOTAL, tip = (t: number) => spot(far(t), V())
    // Trees and houses get out of the way just in time, and the leaves are yellow.
    const c = county(stage), track: { x: number; z: number; at: number; r: number }[] = []; for (let t = GO; t < DONE; t += 0.016) { const d = far(t); spot(d, p); track.push({ x: p.x, z: p.z, at: t - 0.05, r: d < LEAD ? 0.3 : 0.44 }) } track.push({ x: ix0 - 0.2, z: iz0 + 0.1, at: 0.3, r: 1.15 }, { x: ix0 - 1.1, z: iz0 + 0.5, at: 0.3, r: 1.15 }); c.aside(inWay(track)); for (const { o, foot } of mills(stage)) if (track.some((q) => Math.hypot(q.x - foot.x, q.z - foot.z) < q.r)) away(root, o)
    const u = repaint(stage, c, 'skane peel', {}, 'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}', 'if(c.r>.7&&c.b<.12)c=mix(c,vec3(.60,.43,.17),there);else if(c.g>c.r*1.15)c=mix(c,vec3(.36,.38,.10),.45*there);', 'if(c.g>c.r*1.1&&c.g>c.b*2.&&c.g>.25){float k=hash(floor(w.xz*2.3));c=mix(c,k<.4?vec3(.82,.42,.05):k<.7?vec3(.75,.25,.05):vec3(.80,.58,.10),.85*there);}')

    const curl = kit.live(root); { const pos: number[] = [], ix: number[] = [], N = 40; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (i / N) * 8.6, r = 0.17 * (1 - 0.62 * (i / N)); for (const s of [-1, 1]) pos.push(Math.cos(a) * r, 0.17 + Math.sin(a) * r, s * 0.16); if (i < N) { const q = i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) } } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); for (const [side, c] of [[T.FrontSide, '#d02a24'], [T.BackSide, '#f6e8bd']] as const) { const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: 0.5, side })); m.userData.keep = true; curl.add(m) } }

    // ---------- granny, the children and the guest ----------
    const gran = folk(kit, root, '#5f7fb0', { skirt: '#f4efe3', hair: '#d8d4cc' }), kids = ['#e0679a', '#f0b63a'].map((c, i) => folk(kit, root, c, { hair: ['#e2c069', '#6d4630'][i] })), guest = pig(kit, root), basket = kit.live(root); kit.ball(gran.g, '#d8d4cc', 0.05, 0, 0.55, -0.04); kit.lathe(basket, '#b98a58', [[0, 0], [0.26, 0], [0.34, 0.24], [0.3, 0.24], [0.25, 0.05]], 0, 0, 0, 16); for (let i = 0; i < 9; i++) kit.ball(basket, ['#cf2f26', '#e2a93a', '#8fb94a'][i % 3], 0.11, Math.cos(i * 0.9) * (i < 7 ? 0.18 : 0.04), 0.2 + (i < 7 ? 0 : 0.1), Math.sin(i * 0.9) * (i < 7 ? 0.18 : 0.05)); basket.position.set(ix0 + 0.72, land.floor(ix0 + 0.72, iz0 + 0.3), iz0 + 0.3)

    const mid: [number, number, number] = [1.25, 0.3, 9], view = { turn: -9, pitch: 47, near: 0.385, target: mid }, SIZE = 0.52, BEG = V(-6.35, 0, 9.2), STOP = 0.42 / name.size, eatenAt = (t: number) => lerp(LEAD, STOP, ramp(t, SLURP, CAUGHT)), snack2 = V(ix0 - 0.55, 0, iz0 + 0.74)
    const jaws = (t: number, out = V()) => spot(eatenAt(t), out)
    const bass = [43, 50, 48, 43, 45, 50, 43], VALS = ['67:1 71:.5 74:.5 79:1', '78:1 74:.5 72:.5 69:1', '72:1 76:.5 79:.5 84:1', '83:1 79:.5 76:.5 74:1', '69:1 72:.5 76:.5 81:1', '78:1 76:.5 72:.5 69:1', '67:.5 71:.5 74:.5 79:1.5']
    const oink = (at: number, k = 1): Cue[] => [[at, () => { sound.glide(150 * k, 95 * k, { dur: 0.13, type: 'sawtooth', vol: 0.09 }); sound.glide(170 * k, 110 * k, { dur: 0.12, type: 'sawtooth', vol: 0.08, delay: 0.17 }) }]]
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.tune('74:.5 79:.5', { bpm: 200, voice: 'bell', vol: 0.05 })],
        // The machine ticks, the peel comes off, and it is a waltz.
        ...beat(GO, 0.12, 79, (i) => sound.note(i % 4 ? 88 : 83, { voice: 'wood', dur: 0.02, vol: 0.045 })), ...beat(GO, 0.6, 15, (i) => sound.hiss({ from: 2300 + (i % 2) * 500, to: 3300, dur: 0.5, vol: 0.035 })),
        ...beat(GO + 0.05, 1.36, 7, (i) => { sound.tune(VALS[i], { bpm: 132, voice: 'bell', vol: 0.06 }); sound.note(bass[i], { voice: 'organ', dur: 0.5, vol: 0.09 }); for (const k of [1, 2]) for (const o of [7, 12]) sound.note(bass[i] + o + 4 * (o === 12 ? 1 : 0), { voice: 'organ', dur: 0.25, vol: 0.035, delay: k * 0.454 }) }),
        [DONE, () => { sound.tune('79:.5 83:.5 86:1.5', { bpm: 240, voice: 'brass', vol: 0.07 }) }], chord(sound, DONE, [43, 55, 59, 62], { dur: 1.2 }),
        ...oink(PIG + 0.75), ...oink(SLURP - 0.2, 1.2), [SLURP, () => { sound.glide(170, 860, { dur: CAUGHT - SLURP, type: 'triangle', vol: 0.09 }); sound.hiss({ from: 600, to: 3000, dur: CAUGHT - SLURP, vol: 0.1 }) }], ...beat(SLURP + 0.1, 0.14, 19, (i) => sound.note(43 + (i % 2) * 5, { voice: 'wood', dur: 0.05, vol: 0.1 })), [CAUGHT, () => { sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.28 }); sound.tune('62:.4 r:.2 62:.4', { bpm: 170, voice: 'brass', vol: 0.09, delay: 0.1 }) }],
        [GIFT, () => sound.glide(300, 760, { dur: 0.5, vol: 0.06 })], [GULP, () => { sound.hiss({ from: 4200, to: 700, dur: 0.14, vol: 0.3 }); sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.25 }) }], ...beat(GULP + 0.25, 0.19, 4, () => sound.hiss({ from: 2900, to: 900, dur: 0.09, vol: 0.12 })),
        [GULP + 1.1, () => { perform('stork', 'ales', 'tura'); sound.tune('74:.5 79:.5 83:.5 86:2', { bpm: 220, voice: 'brass', vol: 0.08 }) }], chord(sound, GULP + 1.3, [43, 55, 59, 62, 67], { dur: 1.7 }), [END - 0.6, () => sound.glide(120, 62, { dur: 0.42, type: 'sawtooth', vol: 0.1 })],
      ],
      shots: [{ at: 0, turn: -14, pitch: 20, near: 0.085, target: [ix0, Y + 0.28, iz0] }, { at: GO + 0.3, turn: -12, pitch: 20, near: 0.08, target: [ix0 - 0.05, Y + 0.27, iz0 + 0.1] }, ...follow(tip, GO + 1.1, GO + 3.4, (t) => { const k = part(t, GO + 1.1, GO + 3.4); return { turn: -9, pitch: lerp(30, 42, k), near: lerp(0.15, 0.25, k), off: [0, 0, 0.6 * k] } }), { at: GO + 6, ...view }, { at: DONE + 0.4, ...view }, { at: SLURP - 0.5, turn: -14, pitch: 26, near: 0.1, target: [into.x - 0.3, 0.3, into.z - 0.6] }, { at: SLURP, turn: -14, pitch: 26, near: 0.1, target: [into.x - 0.3, 0.3, into.z - 0.7] }, ...follow(jaws, SLURP + 0.3, CAUGHT - 0.3, (t) => { const k = hold(t, SLURP + 0.3, SLURP + 1.1, CAUGHT - 0.9, CAUGHT - 0.3); return { turn: -10, pitch: lerp(26, 36, k), near: lerp(0.11, 0.17, k), off: [0, 0.1, 0.1] } }), { at: CAUGHT + 0.5, turn: -8, pitch: 20, near: 0.085, target: [ix0 - 0.15, Y + 0.25, iz0 + 0.25] }, { at: GULP + 0.5, turn: -8, pitch: 20, near: 0.085, target: [ix0 - 0.15, Y + 0.25, iz0 + 0.25] }, { at: GULP + 1.8, ...view }, { at: END, ...view, near: 0.4 }],
      light: (t) => ({ night: 0, sky: ['#7fa6cf', '#ffdf9e'], sun: '#ffcf86', much: 0.8 * hold(t, 0, 0.7, END - 0.8, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.4, END - 0.35, END); const here = Math.max(0.01, hold(t, 0, 0.2, END - 0.3, END)); for (const o of [iron, shaft, knife]) o.scale.setScalar(K * here); basket.scale.setScalar(0.5 * here)
        const d = far(t), k = d / TOTAL, spin = d * 2.6, left = eatenAt(t); shaft.rotation.x = -spin
        for (const s of [trail, letters]) { const n = Math.floor(part(t > SLURP && s === trail ? Math.min(d, left) : d, s.from, s.to) * s.n); for (const m of s.meshes) { m.visible = n > 0 && t > GO && !(s === trail && t > CAUGHT + 0.12); m.geometry.setDrawRange(0, n * (W - 1) * 6) } }
        spot(d, p); spot(d - 0.05, w); w.subVectors(p, w); curl.visible = t > GO && t < DONE + 0.5; curl.position.copy(p); if (w.lengthSq() > 1e-8) steer(curl.quaternion, w); curl.scale.setScalar(Math.max(0.01, lerp(0.4, 1.05, ramp(d, 0, LEAD * 0.7)) * ramp(t, GO, GO + 0.2) * (1 - ramp(t, DONE, DONE + 0.5))))
        // The skin goes ring by ring, from the far end to the stem.
        const rows = 22, bare = Math.floor(k * rows), on = part(t, GIFT, GULP); skin.visible = bare < rows; skin.geometry.setDrawRange(0, Math.max(0, skin.geometry.index!.count - bare * 28 * 6))
        const kk = lerp(0.75, -0.7, k); knife.position.set(ix0 + r * kk, AX, iz0 + lerp(r * Math.sqrt(1 - kk ** 2) + 0.005, r + 0.16, ramp(t, DONE, DONE + 0.3)))

        // ---------- the guest: thin when it comes, and a ball when it gets there ----------
        const go = ramp(t, PIG, SLURP - 0.25), walk = hold(t, PIG, PIG + 0.1, SLURP - 0.35, SLURP - 0.25), pull = hold(t, SLURP - 0.05, SLURP + 0.05, CAUGHT - 0.05, CAUGHT + 0.05), look = hold(t, CAUGHT + 0.1, CAUGHT + 0.3, GIFT, GIFT + 0.2), gulp = hold(t, GULP - 0.35, GULP - 0.1, GULP, GULP + 0.06), full = lerp(0, 1, ramp(t, SLURP + 0.2, CAUGHT)) + 0.18 * pop(part(t, GULP + 0.1, GULP + 0.6))
        const e = eatenAt(t); spot(e, w); spot(Math.max(0, e - 0.12), z).sub(w); const way = Math.atan2(-z.z, z.x), reach = SIZE * 0.62; w.x -= Math.cos(way) * reach; w.z += Math.sin(way) * reach; w.lerp(BEG, 1 - go); if (t > CAUGHT - 0.2) w.lerp(snack2, ramp(t, CAUGHT - 0.2, CAUGHT + 0.15)); guest.visible = t > PIG; guest.position.set(w.x, lie(w.x, w.z) + 0.03 * Math.abs(Math.sin(t * 15)) * Math.max(walk, pull), w.z); guest.scale.setScalar(SIZE * Math.max(0.01, ramp(t, PIG, PIG + 0.2) * here))
        guest.rotation.set(0, lerp(lerp(-1.1, way, ramp(go, 0.5, 1)), 0.35, ramp(t, CAUGHT - 0.2, CAUGHT + 0.15)), 0.07 * Math.sin(t * 15) * pull * full); guest.legs.forEach((l, i) => { l.rotation.z = 0.6 * Math.sin(t * 17 + (i % 3 ? Math.PI : 0)) * Math.max(walk, pull) }); guest.tail.rotation.x = Math.sin(t * 18) * 0.5 * (1 - look)
        const chew = hold(t, GULP + 0.15, GULP + 0.25, GULP + 1, GULP + 1.1), burp = hold(t, END - 0.7, END - 0.6, END - 0.35, END - 0.25); guest.head.rotation.set(0, -0.6 * look, -0.3 * pull + 0.15 * look + 0.6 * gulp + 0.4 * burp + 0.05 * Math.sin(t * 33) * chew); guest.jaw.rotation.z = -0.3 * pull * Math.abs(Math.sin(t * 30)) - 0.75 * gulp - 0.35 * chew * Math.abs(Math.sin(t * 16)) - 0.5 * burp; guest.body.scale.set(1 + 0.1 * full, 1 + 0.5 * full + 0.05 * burp, 1 + 0.75 * full + 0.05 * burp); guest.body.position.y = 0.36 + 0.1 * full; guest.head.position.x = 0.28 + 0.06 * full

        // The apple, as bare as it gets, is for whoever finished the peel.
        guest.updateMatrixWorld(true); z.set(0.2, -0.05, 0).applyMatrix4(guest.head.matrixWorld); root.worldToLocal(z); apple.visible = t < GULP + 0.03; apple.position.set(ix0, AX, iz0).lerp(z, on); apple.position.y += 0.3 * hop(on, 0, 1); apple.rotation.x = -spin - on * 5; apple.scale.setScalar(K * here * lerp(1, 0.42, ramp(on, 0.4, 1)))

        // ---------- the family ----------
        const gx = ix0 - 1.02 * K, gz = iz0 - 0.3 * K, scold = hold(t, CAUGHT + 0.1, CAUGHT + 0.3, GIFT - 0.15, GIFT), give = hold(t, GIFT - 0.1, GIFT + 0.05, GIFT + 0.4, GIFT + 0.8), a = spin; stand(gran.g, gx, land.floor(gx, gz) + 0.04 * hop(t, CAUGHT, CAUGHT + 0.25), gz); gran.g.scale.setScalar(0.8 * here); gran.g.rotation.y = lerp(1.0, 0.35, Math.max(scold, ramp(t, DONE, DONE + 0.5))); gran.r.rotation.x = lerp(t < DONE ? -1.35 + 0.42 * Math.sin(-a) : -0.3, -2.3 + 0.35 * Math.sin(t * 19), scold) - 1.2 * give; gran.l.rotation.x = lerp(t < DONE ? -1.45 + 0.42 * Math.sin(-a) : -0.3, -0.7, scold) - 1.2 * give
        kids.forEach(({ g, l, r }, i) => { const x = ix0 + 0.75 + i * 0.32, zz = iz0 - 0.12 + i * 0.12, joy = hold(t, GO + 0.3, GO + 0.5, GO + 2, GO + 2.4) + hold(t, GULP, GULP + 0.2, END, END + 1), gape = hold(t, CAUGHT - 0.4, CAUGHT - 0.2, GIFT, GIFT + 0.2); stand(g, x, land.floor(x, zz) + 0.05 * Math.abs(Math.sin(t * 11 + i)) * joy, zz, t < GO + 2 ? { x: ix0, z: iz0 + 0.4 } : { x: ix0 - 0.6, z: iz0 + 1.6 }); g.scale.setScalar(0.6 * here); l.rotation.x = r.rotation.x = -0.3 - 2.3 * joy - 1.7 * gape })
      },
    }
  },
})

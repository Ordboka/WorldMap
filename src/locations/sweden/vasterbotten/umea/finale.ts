import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { coat, ink } from '@/engine/landscape'
import { arc, dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { bubble, heart, mark } from '../models'
import { local } from '../stage'
import { G, ways } from './land'
import { MEADOW, clocks, inMeadow } from './meadow'

/** The road out of town runs through the gap between the M and the E. */
const MID: [number, number] = [-1, 13.4], WIDE = 10.2
/** An Å with a ring that stays open in broad strokes, and an E that keeps off the road. */
const OWN: NonNullable<Parameters<typeof onLand>[3]['own']> = { Å: [0.8, (p) => [p([0, 0], [0.4, 0.92], [0.8, 0]), p([0.18, 0.31], [0.62, 0.31]), arc(p(), 0.4, 1.15, 0.2, 0.2, -90, 270)]], E: [0.68, (p) => [p([0.68, 1], [0.12, 1], [0.12, 0], [0.68, 0]), p([0.12, 0.52], [0.58, 0.52])]] }
/** What people wear on their heads in the first week of June: straw, a cap, or the white cap of somebody who has just finished school. */
const HATS: [kind: 'straw' | 'cap' | 'white', color: string][] = [['straw', '#c8402f'], ['cap', '#1f8f6b'], ['white', '#20242e'], ['straw', '#2f5fa8'], ['cap', '#e8b530'], ['straw', '#3a2f2c'], ['white', '#20242e'], ['cap', '#c8553c']]
function hat(kit: Kit, p: T.Object3D, [kind, color]: (typeof HATS)[number]) {
  const g = kit.live(p)
  if (kind === 'straw') { kit.disk(g, '#ecd58e', 0.165, 0.016); kit.disk(g, '#ecd58e', 0.075, 0.085, 0, 0, 0, 0.094, 14); kit.disk(g, color, 0.097, 0.026, 0, 0.014, 0, 0.099, 14) }
  else if (kind === 'cap') { kit.ball(g, color, 0.103, 0, 0.004, 0, 0.075); kit.box(g, color, 0.12, 0.014, 0.1, 0, 0, 0.12) }
  else { kit.disk(g, color, 0.1, 0.045, 0, 0, 0, 0.1, 16); kit.disk(g, '#ffffff', 0.13, 0.05, 0, 0.042, 0, 0.115, 16); kit.box(g, '#15171c', 0.12, 0.012, 0.07, 0, 0.004, 0.115); kit.ball(g, '#f2c230', 0.014, 0, 0.025, 0.102) }
  return g
}

export default defineFinale({
  text: 'In Umeå you can say yes just by breathing in. When a news site came to film it, there was no trace of a “jo” left, only air. Linguists cannot agree how to spell it: some write “.jo”, others “schvuu” or “schwup”. It counts as a weak yes. That depends on who says it.',
  source: 'https://www.thelocal.se/20191207/the-story-behind-the-strange-northern-swedish-way-to-say-yes/',

  // A visitor on the white meadow outside town asks if this is Umeå. One breathes in a yes, and a letter of dandelion down goes with it. One more. Then all the others at once, and there is the name, green on white. The visitor tries it too, and is much too good at it: all the down in town, the new leaves of the birches, and every hat. One small yes more, and it all comes out again. The down knows where it is, and lands as the name.
  show(stage) {
    const { kit, root, sound, sparks } = stage, S = 1, name = onLand(stage, 'UMEÅ', () => G, { at: MID, wide: WIDE, own: OWN }), K = name.size, back = -0.76, q = new T.Quaternion(), e = new T.Euler(), p = V(), a = V(), N = 4, ROW = 9
    // Whoever drives out of town waits until it is over, and the dandelions of every day make room for more.
    const spot = V(); for (const o of root.parent?.children ?? []) if (o !== root) { if (o.name === 'clocks') away(root, o); else if (o.userData.live) away(root, o, () => { spot.setFromMatrixPosition(o.matrixWorld); return spot.z > 9.6 && spot.y < 3 }) }
    const LETTERS = Array.from({ length: N }, (_, i) => { const own = name.strokes.filter((s) => s.letter === i), starts: number[] = []; let long = 0; for (const s of own) { starts.push(long); long += s.long } const xs = own.flatMap((s) => [0, 0.25, 0.5, 0.75, 1].map((k) => s.at(k).x)); return { own, long, starts, left: Math.min(...xs), mid: (Math.min(...xs) + Math.max(...xs)) / 2 } })
    const FIRST = [1.7, 3.5, 5.4, 5.4], LONG = 0.62, TRY = 8.7, PLOP = 10.3, LAST = 11.9, OUT = LAST + 0.42, END = 15.9, stand = name.put(LETTERS[0].left - 0.34, back + 0.03)
    const reachAt = (l: number, d: number) => FIRST[l] + 0.12 + (d / LETTERS[l].long) * LONG * 0.73, gustAt = (x: number, z: number) => TRY + 0.3 + (PLOP - TRY - 0.45) * Math.min(1, Math.hypot(x - stand.x, z - stand.z) / 13.5) ** 0.7

    // ---------- the meadow itself: white, green where somebody has said yes, and white again where the down comes to rest ----------
    const page = ink(name.strokes, name.strokes.map((s) => { const l = LETTERS[s.letter]; return s.letter * ROW + l.starts[l.own.indexOf(s)] }), name.wide, 1.9), far = LETTERS.map(() => ({ value: -1 })), gust = { value: 0 }, rest = { value: 0 }, there = { value: 0 }, f = (n: number) => n.toFixed(4)
    coat(stage, { page: { value: page.map }, f0: far[0], f1: far[1], f2: far[2], f3: far[3], gust, rest, there }, `if(at.y<${f(G + 0.012)}){vec2 u=${page.uv(`(at.x-(${f(MID[0])}))/${f(K)}`, `(${f(MID[1])}-at.z)/${f(K)}`)},m=abs(at.xz-vec2(${f(MEADOW.x)},${f(MEADOW.z)}))/vec2(${f(MEADOW.w)},${f(MEADOW.d)});m*=m;m*=m;float n=ns(at.xz*2.1),fine=ns(at.xz*17.),in0=1.-smoothstep(.8,1.02,pow(m.x+m.y,.25)+.14*(n-.5)),r=9.,on=0.;
      if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 k=texture2D(page,u).rg;r=k.r+.018*(ns(at.xz*9.)-.5);float i=floor(k.g/${ROW.toFixed(1)}+.001),s=k.g-i*${ROW.toFixed(1)};on=step(s,i<.5?f0:i<1.5?f1:i<2.5?f2:f3);}
      float letter=on*(1.-smoothstep(.084,.1,r)),left=smoothstep(gust-.5,gust+.1,distance(at.xz,vec2(${f(stand.x)},${f(stand.z)})));
      vec3 white=mix(vec3(.74,.80,.66),vec3(.97,.98,.95),smoothstep(.25,.65,fine));float down=in0*left*(1.-letter);
      c=vec4(mix(vec3(.12,.33,.05),vec3(.19,.43,.07),fine),letter*left);c=mix(c,vec4(white,1.),down*(.72+.28*smoothstep(.3,.6,fine)));
      float lands=rest*(1.-smoothstep(.078,.1,r));c.rgb=mix(c.rgb,white,lands);c.a=max(c.a,lands);c.a*=there;}`, (x, z) => inMeadow(x, z) < 1.12)

    // ---------- every dandelion on it, and where the down goes in the end ----------
    const lines = LETTERS.flatMap((l, i) => l.own.flatMap((s, k) => { const n = Math.ceil(s.long / 0.03); return Array.from({ length: n + 1 }, (_, j) => ({ p: s.at(j / n), i, d: l.starts[k] + (j / n) * s.long })) }))
    const field = clocks(1500).map(([x, z], n) => { const u = (x - MID[0]) / K, v = (MID[1] - z) / K; let d = 0.098, at = gustAt(x, z), who = -1; for (const o of lines) { const h = Math.hypot(o.p.x - u, o.p.y - v); if (h < d) { d = h; at = reachAt(o.i, o.d); who = o.i } } return { x, z, at, who, big: 0.85 + 0.5 * dice(n, 34) } })
    const heads = crowd(root, new T.IcosahedronGeometry(0.036, 1), field.length, new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, emissive: '#ffffff', emissiveIntensity: 0.12 })), stems = crowd(root, mould((g) => { kit.rod(g, '#6f9f45', [0, 0, 0], [0, 0.09, 0], 0.005) }), field.length)
    const seeds = dots(name.strokes, 0.016).map((d, n) => { const r = 0.084 * Math.sqrt(dice(n, 1)), w = dice(n, 2) * TAU, o = name.put(d.x + Math.cos(w) * r, d.y + Math.sin(w) * r); o.y += 0.03 + 0.05 * dice(n, 3); return { o, go: OUT + 0.55 * dice(n, 4), long: 0.55 + 0.35 * dice(n, 5), big: 0.9 + 0.9 * dice(n, 6) } }).filter(({ o }) => ways.near(o.x, o.z).d > 0.06), fluff = crowd(root, new T.IcosahedronGeometry(0.04, 0), seeds.length, heads.mesh.material as T.Material); fluff.mesh.castShadow = true
    const LEAVES = 190, leaves = crowd(root, new T.CircleGeometry(0.05, 5).scale(0.7, 1, 1), LEAVES, new T.MeshStandardMaterial({ color: '#b9d94f', roughness: 0.8, side: T.DoubleSide }))

    // ---------- the eight, and one from somewhere else ----------
    const COATS = ['#8a3b52', '#2f6f8f', '#c8553c', '#3f7a4f', '#d08a2f', '#5a4fa0', '#b0446a', '#33606f'], folk = COATS.map((c, i) => { const l = i % N, d = local(kit, root, c, i % 3 === 1 ? { skirt: '#4a5f8c', hair: '#d9c08a' } : { trousers: '#3f4a63', hair: ['#6d4630', '#c9c2b6', '#d8a24a', '#3a2f2c'][i % 4] }), at = name.put(LETTERS[l].mid + (i < N ? -0.15 : 0.19), back + (i < N ? 0 : 0.06)); d.g.position.copy(at); return { ...d, at, start: i < N ? FIRST[i] : FIRST[3] } }), hats = folk.map((_, i) => hat(kit, root, HATS[i]))
    const guest = local(kit, root, '#ff7a2a', { trousers: '#2f3a55', hair: '#4a3024' }); kit.box(guest.g, '#2f8fb0', 0.17, 0.2, 0.1, 0, 0.15, -0.13); kit.box(guest.g, '#1f6f8c', 0.13, 0.08, 0.05, 0, 0.17, -0.19)
    const map = kit.live(guest.g, 0, 0.27, 0.2); map.rotation.x = -0.9; kit.box(map, '#fffdf4', 0.22, 0.004, 0.15); kit.box(map, '#9ccf8f', 0.09, 0.006, 0.12, -0.04, 0, 0); kit.box(map, '#7fb8e0', 0.07, 0.006, 0.12, 0.055, 0, 0); kit.box(map, '#e2342e', 0.02, 0.009, 0.02, -0.03, 0, 0.01)
    const cap = hat(kit, root, ['cap', '#1267a8']), ask = bubble(kit, root, mark(kit, '#c22f4b')), love = kit.live(root); heart(kit, love, 0.09, '#f0486a').position.y = 0.1
    // What a very good yes looks like from outside: down all over, with a few leaves in it, and a face.
    const man = kit.live(root); man.position.copy(stand); const puffs = Array.from({ length: 58 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 58, w = i * 2.4, r = Math.sqrt(1 - y * y), o = V(Math.cos(w) * r * 0.2, 0.27 + y * 0.255, Math.sin(w) * r * 0.19); return { o, face: o.z > 0.075 && Math.abs(o.x) < 0.1 && o.y > 0.36 && o.y < 0.5 } }).filter((b) => !b.face); kit.ball(man, '#f4f6f0', 0.19, 0, 0.27, -0.015, 0.25, 0.165); puffs.forEach(({ o }, i) => (i % 9 === 4 ? kit.ball(man, '#b9d94f', 0.035, o.x * 1.2, o.y, o.z * 1.2, 0.05, 0.02) : kit.ball(man, i % 3 ? '#ffffff' : '#eef1e8', 0.062, o.x, o.y, o.z)))
    kit.ball(man, '#f0c6a4', 0.085, 0, 0.43, 0.115, 0.07, 0.05); for (const s of [-1, 1]) kit.ball(man, '#2a2230', 0.014, s * 0.034, 0.447, 0.16); kit.ball(man, '#6b2433', 0.02, 0, 0.402, 0.158, 0.024, 0.012)

    const sayYes = (at: number, i: number, vol = 0.16): Cue[] => [[at, () => sound.hiss({ from: 500 + 40 * i, to: 3600, dur: LONG * 0.8, vol })], [at + LONG * 0.78, () => sound.note(50 + [0, 3, 5, 7, 10, 12][i % 6] + (i > 5 ? 2 : 0), { voice: 'wood', dur: 0.12, vol: 0.13 })]]
    const mouthOf = (i: number, out: T.Vector3) => out.set(0, 0.4, 0.11).multiplyScalar(S).add(folk[i].at), gulp = V(0, 0.42, 0.13).multiplyScalar(S).add(stand)
    type P3 = [number, number, number]; const near: P3 = [stand.x + 0.55, G + 0.27, stand.z], tower: P3 = [stand.x + 0.35, G + 0.5, stand.z], left: P3 = [stand.x + 0.9, G + 0.4, stand.z - 0.1], wide = { turn: 0, pitch: 41, near: 0.37, target: [MID[0], 0.4, MID[1] - 1.5] as P3 }
    return {
      seconds: END,
      cues: [
        [0.5, () => sound.glide(300, 520, { dur: 0.28, vol: 0.07, type: 'triangle' })], [0.8, () => sound.glide(330, 640, { dur: 0.3, vol: 0.07, type: 'triangle' })], ...folk.flatMap((o, i) => sayYes(o.start, i)),
        [FIRST[0] + LONG, () => sound.note(84, { voice: 'glass', vol: 0.05 })], [2.9, () => sound.glide(420, 800, { dur: 0.32, vol: 0.08, type: 'triangle' })], [FIRST[1] + LONG, () => sound.note(86, { voice: 'glass', vol: 0.05 })],
        ...beat(5.4, 0.22, 9, (i) => sound.note([69, 72, 76, 72, 77, 76, 74, 76, 79][i], { voice: 'glass', dur: 0.5, vol: 0.06 })), chord(sound, 6.1, [48, 55, 60, 64, 67], { dur: 1.7 }), [7.75, () => sound.glide(300, 560, { dur: 0.3, vol: 0.07, type: 'triangle' })],
        [TRY, () => { sound.hiss({ from: 260, to: 4200, dur: PLOP - TRY, vol: 0.34 }); sound.glide(110, 700, { dur: PLOP - TRY, vol: 0.05 }) }],
        [PLOP, () => { sound.note(38, { voice: 'wood', dur: 0.4, vol: 0.4 }); sound.hiss({ from: 900, to: 200, dur: 0.4, vol: 0.2 }); sparks.burst(gulp, { n: 40, colors: ['#ffffff', '#f4f6ee', '#c8e070'], up: 1.2, speed: 1.1, size: 0.035 }) }], ...beat(PLOP + 0.4, 0.15, 5, (i) => sound.note(81 - i * 3, { voice: 'wood', dur: 0.1, vol: 0.07 })),
        ...sayYes(LAST, 2, 0.26), [OUT, () => { sound.hiss({ from: 3200, to: 500, dur: 1.2, vol: 0.2 }); sound.note(43, { voice: 'wood', dur: 0.25, vol: 0.25 }) }], [OUT + 0.75, () => sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 230, voice: 'glass', vol: 0.1 })], chord(sound, OUT + 1.1, [48, 60, 64, 67, 72], { dur: 2.2 }),
      ],
      shots: [
        { at: 0, turn: 8, pitch: 20, near: 0.09, target: near }, { at: 2.6, turn: 5, pitch: 26, near: 0.105, target: [near[0] + 0.15, near[1], near[2] - 0.2] }, { at: 4.4, turn: 2, pitch: 32, near: 0.17, target: [near[0] + 1.4, near[1], near[2] - 0.7] }, { at: 5.15, ...wide, near: 0.34 }, { at: 6, ...wide }, { at: 7.4, ...wide },
        { at: TRY - 0.25, turn: 5, pitch: 24, near: 0.13, target: left }, { at: PLOP - 0.5, turn: 2, pitch: 26, near: 0.17, target: left }, { at: PLOP + 0.45, turn: 4, pitch: 20, near: 0.085, target: tower }, { at: LAST + 0.3, turn: 5, pitch: 20, near: 0.082, target: tower }, { at: OUT + 0.9, ...wide }, { at: END, ...wide, near: 0.38 },
      ],
      play(t) {
        const bye = 1 - ramp(t, END - 0.4, END); there.value = ramp(t, 0, 0.35) * bye; gust.value = 13.5 * part(t, TRY + 0.3, PLOP - 0.15) ** (1 / 0.7); if (t < TRY + 0.3) gust.value = -1; rest.value = ramp(t, OUT + 0.75, OUT + 1.5)
        LETTERS.forEach((l, i) => { const k = part(t, FIRST[i] + 0.12, FIRST[i] + 0.12 + LONG * 0.73); far[i].value = k > 0 ? k * l.long + 0.01 : -1 })
        const grow = ramp(t, 0, 0.35) * bye
        field.forEach(({ x, z, at, who, big }, n) => {
          const k = part(t, at - 0.05, at + (who < 0 ? 0.5 : 0.3)); p.set(x, G + 0.1 * big, z); stems.put(n, a.set(x, G, z), q.identity(), big * grow * (1 - 0.6 * ramp(t, at, at + 0.2)))
          if (k > 0) { if (who < 0) a.copy(gulp); else mouthOf(who, a); p.lerp(a, k * k); p.y += (who < 0 ? 0.55 : 0.25) * hop(k, 0, 1) * (0.5 + dice(n, 7)) } heads.put(n, p, q, k < 1 ? big * grow * (1 - 0.45 * k) : 0)
        }); heads.send(); stems.send()
        // What the birches had only just put on.
        for (let i = 0; i < LEAVES; i++) { const go = TRY + 0.35 + 0.85 * dice(i, 1), k = part(t, go, go + 0.6), w = dice(i, 2) * TAU, r = 5 + 7 * dice(i, 3); if (k > 0 && k < 1) { p.set(stand.x + 1 + Math.abs(Math.cos(w)) * r * 0.8, G + 0.6 + 0.5 * dice(i, 4), stand.z - 1 - Math.abs(Math.sin(w)) * r * 0.7).lerp(gulp, k * k); p.y += 0.7 * hop(k, 0, 1) } leaves.put(i, p, q.setFromEuler(e.set(i + t * 7, t * 9, i)), k > 0 && k < 1 ? 1.2 : 0) } leaves.send()
        // And out again. Down has no choice where it lands, except here.
        seeds.forEach(({ o, go, long, big }, n) => { const k = part(t, go, go + long), s = 1 - (1 - k) ** 1.8; p.lerpVectors(gulp, o, s); p.y += (0.7 + 0.9 * dice(n, 8)) * hop(k, 0, 1); p.z += 0.5 * (dice(n, 9) - 0.5) * hop(k, 0, 1); fluff.put(n, p, q.setFromEuler(e.set(n, k * 5, 0)), k > 0 ? big * bye : 0) }); fluff.send()

        const all = hold(t, LAST + 0.6, LAST + 0.8, END - 0.4, END)
        folk.forEach(({ g, arms, gape, at, start }, i) => {
          const b = hold(t, start, start + 0.18, start + LONG * 0.8, start + LONG) + 0.85 * hold(t, LAST, LAST + 0.16, LAST + LONG * 0.8, LAST + LONG), late = t > PLOP, pull = hold(t, TRY + 0.2, TRY + 0.7, PLOP - 0.1, PLOP + 0.2), look = i ? 0.75 : 1.2, to = hold(t, 0, 0.2, start, start + 0.25) * (i < 2 ? 1 : 0.7) + hold(t, 7.5, 7.9, LAST - 0.2, LAST)
          g.rotation.set(-0.34 * b, -look * Math.min(1, to), 0.22 * pull + 0.03 * Math.sin(t * 2 + i), 'YXZ'); g.position.copy(at); g.position.y += 0.05 * b + 0.12 * all * Math.abs(Math.sin(t * 8 + i)); g.scale.set(S * (1 + 0.1 * b), S, S * (1 + 0.22 * b)).multiplyScalar(Math.max(0.001, grow))
          gape(b > 0.05 ? b : late && t < LAST ? 0.55 : 0.18); arms.forEach((m, s) => (m.rotation.x = late && t < LAST - 0.2 ? -2.7 : -0.5 * b - 2.4 * all * (s ? 1 : 0.4)))
          // The hat stays until somebody breathes in harder than its owner can hold it.
          const go = TRY + 0.4 + 0.1 * i, k = part(t, go, go + 0.65), h = hats[i]; a.set(0, 0.475, -0.01).multiplyScalar(S).applyEuler(g.rotation).add(g.position); p.copy(stand); p.y += (0.6 + 0.082 * i) * S; p.x += 0.04 * Math.sin(i * 1.7) + 0.003 * i * i * Math.sin(t * 2.2) * ramp(t, PLOP, PLOP + 0.5); p.z += 0.025 * Math.cos(i * 2.3)
          h.position.lerpVectors(a, p, k * k * (3 - 2 * k)); h.position.y += (0.4 + 0.1 * (i % 3)) * hop(k, 0, 1); h.rotation.set(k > 0 && k < 1 ? k * TAU * 2 : g.rotation.x * (1 - k), k < 1 ? g.rotation.y : 0.3 * Math.sin(i), k >= 1 ? 0.1 * Math.sin(i * 2) : 0); h.scale.setScalar(S * Math.max(0.001, grow))
        })
        const big = ramp(t, TRY - 0.25, TRY + 0.3) * (1 - part(t, PLOP - 0.05, PLOP + 0.1)), startle = hop(t, FIRST[0] + 0.5, FIRST[0] + 0.85) + hop(t, FIRST[1] + 0.5, FIRST[1] + 0.85), covered = pop(part(t, PLOP - 0.35, PLOP + 0.15)) * (t > PLOP - 0.35 ? 1 : 0), free = ramp(t, OUT - 0.03, OUT + 0.4), last = hold(t, LAST, LAST + 0.2, OUT, OUT + 0.15)
        guest.g.rotation.set(-0.42 * big + 0.14 * hold(t, 0.2, 0.5, FIRST[0], FIRST[0] + 0.2), lerp(1.05, 0.15, ramp(t, 4.9, 5.6)) * (1 - ramp(t, TRY - 0.4, TRY)) + 0.5 * Math.sin((t - 5.6) * 1.2) * hold(t, 5.6, 6.2, 6.8, 7.6) + 0.7 * hold(t, 7.7, 7.95, TRY - 0.4, TRY), 0, 'YXZ'); guest.g.position.copy(stand); guest.g.position.y += 0.16 * startle; guest.g.scale.set(S * (1 + 0.2 * big), S, S * (1 + 0.35 * big)).multiplyScalar(Math.max(0.001, grow)); guest.gape(big > 0.05 ? 0.4 + big : startle > 0 ? 0.8 : t > PLOP ? 0.6 : 0.25)
        guest.arms.forEach((m, s) => { m.rotation.x = -1.25 + 0.9 * big; if (t > OUT && s) m.rotation.x = -2.6; m.rotation.z = (s ? 1 : -1) * 0.8 * big }); map.visible = t < TRY - 0.1
        cap.position.set(0, 0.475, -0.01).multiplyScalar(S).applyEuler(guest.g.rotation).add(guest.g.position); cap.position.y += 0.12 * startle; cap.rotation.y = guest.g.rotation.y; cap.scale.setScalar(S * Math.max(0.001, grow))
        const size = covered * (1 - free); man.visible = size > 0.01; man.scale.setScalar(Math.max(0.01, size) * S * (1.12 + 0.07 * last)); man.rotation.y = 0.12 * Math.sin(t * 3) * (1 - last)
        const asks = hold(t, 0.35, 0.55, FIRST[0] - 0.05, FIRST[0] + 0.1) + hold(t, 2.75, 2.95, FIRST[1] - 0.05, FIRST[1] + 0.1), hers = hold(t, 7.7, 7.9, TRY - 0.2, TRY - 0.05); ask.position.copy(hers > 0 ? folk[0].at : stand); ask.position.y += 0.76 * S; ask.visible = asks + hers > 0.02; ask.scale.setScalar(Math.max(0.01, 1.5 * pop(asks + hers)))
        const l = hold(t, OUT + 0.3, OUT + 0.6, END - 0.3, END); love.visible = l > 0.02; love.position.copy(folk[0].at); love.position.y += 0.72 * S; love.scale.setScalar(Math.max(0.01, 1.4 * l * (1 + 0.1 * Math.sin(t * 9))))
      },
    }
  },
})

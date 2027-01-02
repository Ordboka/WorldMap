import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould } from '@/engine/stagecraft'
import { ground } from '../ground'
import { county, folk, mills, quiet, repaint, stand } from '../stage'

export const title = 'The fields are waiting for a sneeze'
/** The name as a farmer would draw it: out of fields. Half fields are for the ring and the slope of the N. */
const PLAN = ['...........###............', '...........#.#............', '...........#.#............', '...........###............', '..........................', '..........................', '####.#..#..###..#...#.####', '####.#..#.#####.##..#.####', '#....#.#..#...#.##..#.#...', '#....###..#...#.###.#.#...', '####.##...#####.#.#.#.###.', '####.##...#####.#.#.#.###.', '...#.###..#...#.#.###.#...', '...#.#.#..#...#.#..##.#...', '####.#..#.#...#.#..##.####', '####.#..#.#...#.#...#.####']
const COLS = 26, ROWS = PLAN.length, W = 0.455, H = 0.33, X0 = -5.05, Z1 = 11.75, Z0 = Z1 - ROWS * H, FROM = [0, 5, 9.5, 16, 22]

export default defineFinale({
  text: 'The yellow of Skåne in May is rape, which began as an accident: a turnip and a cabbage crossed by themselves. The oil from its little black seeds once burned in lamps. Now it goes into the frying pan, and into buses.',
  source: 'https://sv.wikipedia.org/wiki/Raps',

  // Every field in the county is still in bud. A farmer smells the first flower, and has hay fever. Each sneeze sets off a letter's worth of the real fields. When it is over at last, his wife has to sneeze as well.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), floor = land.floor
    const SNIFF = 0.7, SNEEZE = [2.2, 4.3, 5.9, 7.3, 8.6], LAST = 14.1, END = 18.6, MILL = land.at(55.4, 13.7), [{ o: sails, at: hub }, ...rest] = mills(stage, ...MILL)
    const HOME = V(hub.x - 0.62, 0, hub.z + 0.12); HOME.y = floor(HOME.x, HOME.z)
    quiet(stage, (x, z) => z > 5.9 && x > -6.6 && x < 7.2)

    // ---------- the real fields, one after the other ----------
    const cells = PLAN.flatMap((row, j) => [...row].flatMap((c, i) => { if (c !== '#') return []; const letter = FROM.findLastIndex((f) => i >= f), x = X0 + (i + 0.5) * W, z = Z0 + (j + 0.5) * H; return [{ i, j, x, z, letter, at: SNEEZE[letter] + 0.12 + 0.11 * Math.hypot(x - (HOME.x + 0), z - HOME.z) * (letter ? 0.75 : 0.6) + 0.18 * dice(i, j) }] }))
    const data = new Float32Array(COLS * ROWS).fill(99); for (const { i, j, at } of cells) data[j * COLS + i] = at; const map = new T.DataTexture(data, COLS, ROWS, T.RedFormat, T.FloatType); map.needsUpdate = true
    const keep = land.at(55.56, 13.5), c = county(stage), taken = (x: number, z: number) => cells.some((q) => Math.abs(q.x - x) < W / 2 + 0.25 && Math.abs(q.z - z) < H / 2 + 0.25)
    c.aside((x, z) => (taken(x, z) || Math.hypot(x - keep[0], z - keep[1]) < 0.75 || Math.hypot(x - HOME.x - 0.1, z - HOME.z - 0.3) < 0.62 && Math.hypot(x - hub.x, z - hub.z) > 0.32 ? 0.35 : -1))
    for (const { o, foot } of rest) if (taken(foot.x, foot.z)) away(root, o)
    const f = (v: number) => v.toFixed(4), u = repaint(stage, c, 'skane rape', { plan: { value: map }, gust: { value: -9 } }, 'uniform sampler2D plan;uniform float gust;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}', `
      if(c.r>.7&&c.b<.12)c=mix(c,mix(vec3(.14,.34,.05),vec3(.20,.42,.07),hash(floor(w.xz*vec2(1.,1.)))),there);
      vec2 far=max(abs(w.xz-vec2(.9,9.1))-vec2(6.2,2.9),0.);float lush=smoothstep(1.1,.2,length(far))*step(.1,w.y);c=mix(c,mix(vec3(.17,.38,.06),vec3(.26,.47,.10),hash(floor(w.xz*vec2(.8,1.)))),lush*.8*there);
      vec2 q=(w.xz-vec2(${f(X0)},${f(Z0)}))/vec2(${f(W)},${f(H)});
      if(q.x>0.&&q.y>0.&&q.x<${COLS}.&&q.y<${ROWS}.){vec2 id=floor(q),e=abs(fract(q)-.5);float t=texture2D(plan,(id+.5)/vec2(${COLS}.,${ROWS}.)).r;
        if(t<90.){float row=.5+.5*sin(w.z*95.),k=clamp((now-t)/.34,0.,1.),edge=step(.47,max(e.x,e.y));vec3 bud=mix(vec3(.10,.27,.04),vec3(.15,.34,.06),row);
          c=mix(c,bud,there);float open=step(max(e.x,e.y)*2.,k*1.05);c=mix(c,mix(vec3(1.,.74,.01),vec3(.93,.60,.0),.55*row+.3*hash(id))*(1.-.35*edge),open*there);}}`)

    // ---------- flowers that stand up out of it ----------
    const tufts = cells.flatMap((q, n) => Array.from({ length: 5 }, (_, k) => { const x = q.x + (dice(n, k) - 0.5) * W * 0.86, z = q.z + (dice(n, k + 9) - 0.5) * H * 0.86; return { p: V(x, floor(x, z), z), at: q.at + 0.12 + 0.15 * dice(k, n), big: 0.75 + 0.5 * dice(n, k + 20), turn: dice(k, n + 5) * 6 } })), bloom = crowd(root, mould((g) => { for (let i = 0; i < 5; i++) kit.ball(g, i % 2 ? '#ffe02e' : '#f8d114', 0.03, Math.cos(i * 1.26) * 0.035, 0.05 + (i % 3) * 0.012, Math.sin(i * 1.26) * 0.035, 0.026) }), tufts.length)
    const pollen = crowd(root, new T.IcosahedronGeometry(1, 0), 320, new T.MeshStandardMaterial({ color: '#ffe02e', emissive: '#ffd800', emissiveIntensity: 0.3 }))
    const goals = Array.from({ length: pollen.n }, (_, i) => { const all = i % 6 < 5 ? cells.filter((c) => c.letter === i % 6) : cells; return all[Math.floor(dice(i, 5) * all.length)] })
    const bees = Array.from({ length: 8 }, () => { const b = kit.live(root); kit.ball(b, '#f0b429', 0.04, 0, 0, 0, 0.03, 0.03); kit.box(b, '#2a2420', 0.016, 0.062, 0.062, 0, -0.031, 0); for (const s of [-1, 1]) kit.ball(b, '#ffffff', 0.025, 0, 0.03, s * 0.03, 0.006, 0.036); return b })

    // ---------- the farmer, and the one with the handkerchief ----------
    const SIZE = 0.8, farmer = folk(kit, root, '#3f6fa8', { hair: '#c9c2b6' }), wife = folk(kit, root, '#e0679a', { skirt: '#3f5f8a', scarf: '#ffffff' }), cap = kit.live(root); kit.disk(cap, '#d8b45a', 0.085, 0.08); kit.disk(cap, '#d8b45a', 0.15, 0.018); kit.disk(cap, '#a8352a', 0.088, 0.025, 0, 0.015, 0)
    const nose = kit.live(farmer.g, 0, 0.42, 0.095), red = kit.live(wife.g, 0, 0.42, 0.095); kit.ball(nose, '#e2604a', 0.028); kit.ball(red, '#e2604a', 0.026); const cloth = kit.live(wife.r, 0.02, -0.24, 0.02); kit.box(cloth, '#ffffff', 0.15, 0.13, 0.012, 0, -0.08, 0); kit.box(cloth, '#d23a2a', 0.15, 0.015, 0.014, 0, -0.06, 0)
    const sprig = kit.live(farmer.r, 0.02, -0.2, 0.03); kit.rod(sprig, '#6fae4a', [0, 0.04, 0], [0, -0.16, 0.02], 0.008); for (let i = 0; i < 6; i++) kit.ball(sprig, i % 2 ? '#ffe02e' : '#f6cf12', 0.024, Math.cos(i) * 0.028, -0.17 - (i % 2) * 0.02, 0.02 + Math.sin(i) * 0.028)

    const q = new T.Quaternion(), p = V(), w = V(), s = V(), e = new T.Euler(), WIFE = V(HOME.x + 0.3, 0, HOME.z + 0.02); WIFE.y = floor(WIFE.x, WIFE.z)
    const near = { turn: 2, pitch: 17, near: 0.075, target: [HOME.x + 0.12, HOME.y + 0.3, HOME.z] as [number, number, number] }, wide = { turn: -8, pitch: 50, near: 0.345, target: [0.9, 0.2, 9] as [number, number, number] }
    const achoo = (at: number, k: number, high = 1): Cue[] => [[at - 0.55, () => sound.glide(300 * high, 520 * high, { dur: 0.42, vol: 0.05 + 0.01 * k })], [at, () => { sound.hiss({ from: 5200, to: 500, dur: 0.38, vol: 0.2 + 0.04 * k }); sound.glide(620 * high, 170 * high, { dur: 0.2, type: 'sawtooth', vol: 0.09 }); sound.note(38 - k, { voice: 'wood', dur: 0.25, vol: 0.18 }) }]]
    const pops = SNEEZE.flatMap((at, n) => beat(at + 0.3, 0.075, 11, (i) => sound.note([60, 62, 64, 67, 69][n] + [0, 4, 7, 12, 7, 12, 16, 12, 16, 19, 24][i], { voice: i % 2 ? 'glass' : 'wood', dur: 0.16, vol: 0.075 })))
    return {
      seconds: END,
      cues: [
        ...beat(0.1, 0.42, 5, (i) => sound.note([88, 91, 86, 88, 93][i], { voice: 'glass', dur: 0.12, vol: 0.03 })), [SNIFF, () => sound.hiss({ from: 700, to: 2200, dur: 0.5, vol: 0.05 })],
        ...SNEEZE.flatMap((at, i) => achoo(at, i)), ...pops, ...SNEEZE.map((at, i): Cue => chord(sound, at + 0.3, [[48, 55, 64], [50, 57, 65], [52, 59, 67], [53, 60, 69], [55, 62, 71]][i], { dur: 1.2, vol: 0.035 })),
        [SNEEZE[4] + 1.2, () => sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 220, voice: 'brass', vol: 0.07 })], chord(sound, SNEEZE[4] + 1.6, [48, 55, 60, 64], { dur: 1.6 }), [11.7, () => sound.glide(420, 250, { dur: 0.6, vol: 0.05 })],
        [LAST - 1.1, () => sound.glide(480, 620, { dur: 0.25, vol: 0.05 })], ...achoo(LAST, 7, 1.5), [LAST + 0.1, () => sound.glide(300, 1100, { dur: 1, vol: 0.05 })], [LAST + 1.25, () => sound.note(57, { voice: 'wood', dur: 0.12, vol: 0.22 })],
        ...beat(LAST + 1.4, 0.32, 9, (i) => sound.note(i % 2 ? 52 : 59, { voice: 'wood', dur: 0.05, vol: 0.09 })), [LAST + 1.9, () => { perform('stork', 'ales'); sound.tune('72:.5 76:.5 79:.5 84:2', { bpm: 220, voice: 'brass', vol: 0.08 }) }], chord(sound, LAST + 2.3, [48, 55, 60, 64, 67], { dur: 2 }), [LAST, () => sparks.burst([WIFE.x, WIFE.y + 0.3, WIFE.z + 0.1], { n: 10, colors: ['#ffe02e', '#ffffff'], up: 0.5, speed: 0.6, size: 0.015 })],
      ],
      shots: [{ at: 0, ...near }, { at: 1.6, ...near }, { at: 3.2, turn: -4, pitch: 36, near: 0.26, target: [-0.6, 0.2, 10] }, { at: 5.6, ...wide }, { at: 10.8, ...wide }, { at: 12.4, ...near, turn: -6 }, { at: LAST + 0.05, ...near, turn: -6 }, { at: LAST + 1.2, turn: -2, pitch: 14, near: 0.085, target: [hub.x - 0.15, hub.y - 0.02, hub.z] }, { at: LAST + 2.3, turn: -2, pitch: 14, near: 0.085, target: [hub.x - 0.15, hub.y - 0.02, hub.z] }, { at: LAST + 3.6, ...wide }, { at: END, ...wide, near: 0.38 }],
      light: (t) => ({ night: 0, sky: ['#6fb4ee', '#fdf3cf'], sun: '#fff0c4', much: 0.6 * hold(t, 0, 0.6, END - 0.8, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.35, END - 0.35, END); const here = Math.max(0.01, hold(t, 0, 0.2, END - 0.3, END))
        const puffs = [...SNEEZE, LAST]
        tufts.forEach(({ p: at, at: from, big, turn }, i) => { const k = part(t, from, from + 0.35), far = Math.hypot(at.x - HOME.x, at.z - HOME.z); let bend = 0.08 * Math.sin(t * 2.4 + at.x * 1.4 + at.z); for (const s of puffs) { const a = t - s - far * 0.09; if (a > 0) bend += 0.7 * Math.exp(-a * 3.2) * Math.sin(a * 11) } q.setFromEuler(e.set(-bend, turn, bend * 0.5)); bloom.put(i, at, q, k > 0 ? big * pop(k) * here * 1.15 : 0) }); bloom.send()
        // What he blows across the fields, and in the end what she does.
        for (let i = 0; i < pollen.n; i++) { const g = goals[i], s0 = puffs[i % 6], d = Math.hypot(g.x - HOME.x, g.z - HOME.z), k = part(t, s0 + 0.05 * dice(i, 6), s0 + 0.35 + d * 0.13); p.set(HOME.x, HOME.y + 0.33, HOME.z - 0.05).lerp(w.set(g.x, floor(g.x, g.z) + 0.05, g.z), k); p.y += (0.3 + 0.7 * dice(i, 7)) * hop(k, 0, 1); p.x += 0.2 * Math.sin(k * 5 + i) * k; pollen.put(i, p, q, k > 0 && k < 1 ? 0.026 : 0) } pollen.send()
        bees.forEach((b, i) => { const k = hold(t, 10 + i * 0.1, 10.5 + i * 0.1, END - 0.5, END), a = t * (1.3 + i * 0.1) + i * 2, o = cells[Math.floor(((i + 0.5) / 8) * cells.length)]; b.visible = k > 0.01; b.scale.setScalar(Math.max(0.01, k)); b.position.set(o.x + Math.cos(a) * 0.4, floor(o.x, o.z) + 0.35 + 0.08 * Math.sin(t * 9 + i), o.z + Math.sin(a * 1.3) * 0.35); b.rotation.y = -a - 1.57 })

        // ---------- the two of them ----------
        let ah = 0, blow = 0; SNEEZE.forEach((a) => { ah += hold(t, a - 0.6, a - 0.08, a - 0.05, a); blow += hold(t, a - 0.03, a + 0.04, a + 0.25, a + 0.55) }); const sniff = hold(t, SNIFF - 0.3, SNIFF, SNIFF + 0.6, SNIFF + 0.8), n = Math.max(0, SNEEZE.findIndex((a) => a > t - 0.5)), toward = [-2.2, -2.35, -2.75, 3.35, 3.0][n] - (n > 2 ? Math.PI * 2 : 0), calm = ramp(t, 9.8, 10.6), turned = lerp(0.35, toward, ramp(t, 1.5, 1.8) * (1 - calm))
        stand(farmer.g, HOME.x, HOME.y + 0.03 * blow, HOME.z); farmer.g.rotation.set(-0.42 * ah + 0.8 * blow + 0.12 * sniff, turned, 0, 'YXZ'); farmer.r.rotation.set(-2.2 * hold(t, SNIFF - 0.4, SNIFF - 0.05, 1.5, 1.7) - 1.5 * ah - 0.2, 0, 0); farmer.l.rotation.x = -0.2 - 1.5 * ah - 2.4 * hold(t, LAST + 0.7, LAST + 1, END, END + 1); sprig.visible = t < SNEEZE[0]; nose.scale.setScalar(0.8 + 0.4 * ah + 0.45 * ramp(t, SNEEZE[0], SNEEZE[4]))
        const ah2 = hold(t, LAST - 1.1, LAST - 0.75, LAST - 0.6, LAST - 0.5) * 0.5 + hold(t, LAST - 0.5, LAST - 0.1, LAST - 0.05, LAST), blow2 = hold(t, LAST - 0.03, LAST + 0.05, LAST + 0.35, LAST + 0.7), start = SNEEZE.reduce((a, s) => a + hold(t, s, s + 0.08, s + 0.25, s + 0.5), 0), lend = hold(t, 11.9, 12.3, LAST - 1.2, LAST - 0.9)
        stand(wife.g, WIFE.x, WIFE.y + 0.05 * start, WIFE.z); wife.g.rotation.set(-0.42 * ah2 + 0.8 * blow2, lerp(lerp(-0.5, 2.9, ramp(t, 1.5, 2) * (1 - calm)), -1.2, Math.max(lend, ramp(t, LAST - 0.6, LAST - 0.3) * (1 - ramp(t, LAST + 0.8, LAST + 1.1)))) , 0, 'YXZ'); wife.r.rotation.x = -1.4 * lend - 0.2; wife.l.rotation.x = -0.2 - 0.6 * start - 1.6 * ah2; cloth.visible = lend > 0.05; cloth.rotation.x = 1.3 * lend + 0.1 * Math.sin(t * 9); red.visible = t > LAST; for (const o of [farmer.g, wife.g]) o.scale.setScalar(SIZE * here)

        // ---------- his cap goes round with the mill ----------
        const fly = part(t, LAST + 0.02, LAST + 1.25); farmer.g.updateMatrix(); p.set(0, 0.48, -0.005).applyMatrix4(farmer.g.matrix); sails.updateWorldMatrix(true, false); w.set(0.02, 0.42, 0.06).applyMatrix4(sails.matrixWorld)
        if (fly <= 0) { cap.position.copy(p); cap.quaternion.copy(farmer.g.quaternion) } else { cap.position.lerpVectors(p, w, fly); cap.position.y += 0.35 * hop(fly, 0, 1); cap.position.z += 0.3 * hop(fly, 0, 1); q.setFromEuler(e.set(Math.PI / 2 - 0.2, 0, 0)); s.setFromMatrixPosition(sails.matrixWorld); cap.quaternion.setFromRotationMatrix(MAT.extractRotation(sails.matrixWorld)).multiply(q); if (fly < 1) cap.quaternion.premultiply(q.setFromEuler(e.set(0, 9 * (1 - fly), 6 * (1 - fly)))) } cap.scale.setScalar(SIZE * here)
      },
    }
  },
})
const MAT = new T.Matrix4()

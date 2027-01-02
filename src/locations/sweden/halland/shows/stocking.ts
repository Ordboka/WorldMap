import * as T from 'three'
import { hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, follow, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { FACE, ground } from '../ground'
import { HOUSE, clear, inTheWay, leap, name, reachOf, repaint, stand, still } from '../stage'

export const title = 'One stocking for the regiment'
const RED = '#b5242e', BLUE = '#23407e', WOOL = '#f6efdf'

export default defineFinale({
  text: 'Between 1759 and 1762 one merchant in Laholm sent the Swedish army about 49,500 pairs of stockings. All of them were knitted at home in the south of Halland. A knitter could finish one stocking in a day. One, not a pair.',
  source: 'https://lup.lub.lu.se/search/files/61426374/Gods_kvinnor_och_stickning_Per_G_ran_Johansson.pdf',

  // An officer orders a stocking. Halland is long and thin, so three women start at one end and knit it: fields, roads and all. It is too big for one leg. So the whole regiment moves in, and sleeps.
  show(stage) {
    const { kit, root, sound, sparks, target } = stage, land = ground(), { g, w, to } = stand(stage)
    const KNIT = 1.9, DONE = 9.0, SIZE = 9.7, IN = 10.7, BOSS = 13.1, HUSH = 14.6, END = 18.8, N = 7
    // No radio, no shop and no traffic in 1760.
    for (const id of ['grimeton', 'ullared', 'america']) away(root, target(id)); clear(stage, (o) => !['bath', 'beach', 'laholm'].some((k) => { const s = land.spot(k as 'bath'); return Math.hypot(o.position.x - s.x, o.position.z - s.z) < 0.1 })); still(stage, () => true)
    const X0 = -9.7, X1 = 9.35, MID = -0.2, DEEP = 2.1, ST = 0.14, floor = (x: number, z: number) => { const p = w(x, 0, z), l = land.near(p.x, p.z, 0.05); return Math.max(0.02, land.floor(p.x, p.z), l ? l.l.y : 0) }
    const word = name(stage, [-0.1, MID + 0.02], 16.6, floor), line = pen(word.strokes), reach = reachOf(word.strokes, line.starts, (x, y) => { const p = word.put(x, y); return w(p.x, 0, p.z) })
    const edge = (t: number) => lerp(X0, X1, pace(t, KNIT, DONE, 0.08)), c = Math.cos(FACE), s = Math.sin(FACE), uOf = (x: number, z: number) => x * c - z * s, vOf = (x: number, z: number) => x * s + z * c

    // ---------- what is knitted: the land itself, every stitch in the colour of its field, and a band with the name across it ----------
    const NX = Math.round((X1 - X0) / ST), NY = Math.round((2 * DEEP) / ST), dots = word.strokes.flatMap((k) => { const n = Math.ceil(k.long / 0.02); return Array.from({ length: n + 1 }, (_, i) => word.put(k.at(i / n).x, k.at(i / n).y)) })
    /** Nothing means: the colour of the field it is knitted into. */
    const hue = (i: number, j: number) => {
      const x = X0 + (i + 0.5) * ST, z = MID - DEEP + (j + 0.5) * ST, far = dots.reduce((m, p) => Math.min(m, Math.hypot(p.x - x, p.z - z)), 9); if (far < 0.17) return RED; if (far < 0.36) return WOOL
      if (i < 9) return i % 4 < 2 ? BLUE : WOOL; if (i > NX - 5) return BLUE
      const e = Math.min(j, NY - 1 - j); return e === 0 || (e === 1 && i % 4 < 2) ? BLUE : e < 3 ? WOOL : ''
    }
    const data = new Uint8Array(NX * NY * 4), k3 = new T.Color(); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const h = hue(i, j); k3.set(h || '#000000'); data.set([k3.r * 255, k3.g * 255, k3.b * 255, h ? 255 : 0], (j * NX + i) * 4) } const wool = new T.DataTexture(data, NX, NY); wool.needsUpdate = true
    const f = (v: number) => `(${v.toFixed(4)})`, u = { now: { value: 0 }, edge: { value: X0 }, wool: { value: wool }, snore: { value: 0 } }, inBand = (x: number, z: number, more = 0) => { const a = uOf(x, z), b = vOf(x, z); return a > X0 - more && a < X1 + 2.6 && Math.abs(b - MID) < DEEP + more }
    const whenAt = (x: number) => { let t = 0.3; while (t < DONE && edge(t) + 0.7 < x) t += 0.05; return t }
    repaint(stage, 'stocking', u, (x, z, kind) => { const a = uOf(x, z), b = vOf(x, z); return (kind === HOUSE ? inTheWay(reach, x, z, 0.42, 0.4) || (a > X0 - 0.9 && a < X0 + 1.7 && Math.abs(b - MID) < 1.9) || (a > X1 - 1.2 && inBand(x, z, 0.2)) : inTheWay(reach, x, z, 0.45, 0.55) || a < X0 + 1.4 && inBand(x, z, 0.2) || a > X1 - 0.9 && inBand(x, z, 0.3) || Math.abs(Math.abs(b - MID) - DEEP + 0.1) < 0.24 && inBand(x, z, 0.3)) ? whenAt(a) : -1 }, {
      head: 'uniform float now,edge,snore;uniform sampler2D wool;',
      shape: `if(gone>=0.){float k=smoothstep(gone,gone+.5,now);w=mix(w,vec3(home.x,home.w-.1,home.y),k);}if(home.w<-8.){vec2 a=vec2(w.x*${f(c)}-w.z*${f(s)},w.x*${f(s)}+w.z*${f(c)});w.y+=snore*smoothstep(${f(DEEP + 0.3)},${f(DEEP - 0.9)},abs(a.y-${f(MID)}))*smoothstep(2.5,7.,a.x)*step(a.x,${f(X1 + 1)});}`,
      color: `vec2 a=vec2(w.x*${f(c)}-w.z*${f(s)},w.x*${f(s)}+w.z*${f(c)});float d=a.x>${f(X0)}?a.x:${f(X0)}+(${f(X0)}-a.x)*.9;
        if((home.w<-8.||w.y-home.w<.07)&&w.y>-.01&&d<edge){float j=a.y/${f(ST)},e=abs(fract(j)-.5)*2.,k=a.x/${f(ST)}-e*.55+.3,q=fract(k);
          float tone=(q<.16?.68:1.)*(e>.8?.78:e<.16?.84:1.);vec2 cell=vec2(floor(k)+.5,floor(j)+.5)*${f(ST)};vec2 t=vec2((cell.x-${f(X0)})/${f(NX * ST)},(cell.y-${f(MID - DEEP)})/${f(NY * ST)});
          vec4 dye=t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.?texture2D(wool,t):vec4(0.);bool pale=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b))<.13;c=dye.a>.5?dye.rgb*1.06*tone:pale?c:c*1.14*tone;}`,
    })

    // ---------- three women who never stop ----------
    const women = [['#3f6f8a', '#f4efe3'], ['#8a3040', '#e8c766'], ['#4f7a4a', '#dfe6ee']].map(([coat, scarf], i) => { const o = kit.live(g), d = doll(kit, o, coat, { scarf, skirt: ['#33415e', '#5a4a3c', '#6b3038'][i], hair: '#c9c5bd' }), arms = [-1, 1].map((n) => limb(kit, d, coat, n)), pins = arms.map((a, k) => { const p = kit.live(a, 0, -0.17, 0.02); kit.rod(p, '#d9b070', [0, 0, -0.12], [0, 0, 0.62], 0.018); kit.ball(p, k ? RED : '#c9a062', 0.034, 0, 0, -0.13); return p }); o.scale.setScalar(1.05); const ball = kit.live(g), tone = [BLUE, RED, WOOL][i]; kit.ball(ball, tone, 0.3); for (let k = 0; k < 7; k++) { const r = kit.ring(ball, i === 2 ? '#ded3ba' : i ? '#d23c46' : '#3a5ca6', 0.29, 0.022); r.rotation.set(k * 1.1, k * 0.8, 0) } const yarn = kit.live(g); kit.rod(yarn, tone, [0, 0, 0], [1, 0, 0], 0.016); return { o, arms, pins, ball, yarn, side: MID + (i - 1) * 1.25 } })
    // ---------- the officer, his order, and those who are cold ----------
    const boss = kit.live(g), him = doll(kit, boss, '#b5402f', { trousers: '#f4efe3', hair: '#efece4' }), hand = [-1, 1].map((n) => limb(kit, him, '#b5402f', n)), hat = kit.live(him, 0, 0.485, 0); kit.disk(hat, '#20232c', 0.18, 0.02, 0, 0, 0, 0.18, 3).rotation.y = Math.PI; kit.disk(hat, '#20232c', 0.1, 0.09, 0, 0.005, 0, 0.085); kit.ball(hat, '#f7f4ec', 0.035, 0, 0.115, 0.03, 0.07); for (const n of [-1, 1]) { kit.ball(him, '#efece4', 0.03, n * 0.028, 0.395, 0.09, 0.013, 0.016); kit.box(him, '#f2c230', 0.07, 0.02, 0.09, n * 0.1, 0.335, 0) } boss.scale.setScalar(1.1)
    const order = kit.live(hand[1], 0.02, -0.2, 0.03); order.rotation.x = 1.35; kit.box(order, '#fffdf2', 0.27, 0.34, 0.01, 0, -0.02, 0); kit.cut(order, RED, [[-0.07, 0.28], [0.02, 0.28], [0.02, 0.12], [0.1, 0.08], [0.1, 0.02], [-0.04, 0.02], [-0.07, 0.08]], 0.008, 0, 0, 0.004)
    const cap = (p: T.Object3D, color: string) => { const o = kit.live(p, 0, 0.47, -0.02); kit.lathe(o, color, [[0.1, 0], [0.095, 0.05], [0.05, 0.12], [0, 0.15]], 0, 0, 0, 12); kit.ball(o, '#ffffff', 0.032, 0.01, 0.16, 0); return o }, BED = X1 + 0.4, bedAt = (i: number) => MID - DEEP + 0.35 + i * 0.49, S = 0.95
    const troop = Array.from({ length: N }, (_, i) => { const o = kit.live(g), m = kit.live(o), d = doll(kit, m, '#2a4f94', { trousers: '#f1dfa4', hair: ['#e2c069', '#6d4630', '#a8623a', '#2b2430'][i % 4] }), arms = [-1, 1].map((n) => limb(kit, d, '#2a4f94', n)), tri = kit.live(d, 0, 0.485, 0); kit.disk(tri, '#20232c', 0.15, 0.02, 0, 0, 0, 0.15, 3).rotation.y = Math.PI; kit.disk(tri, '#20232c', 0.09, 0.07, 0, 0.005, 0, 0.075); kit.box(d, '#f2c230', 0.012, 0.17, 0.012, 0, 0.15, 0.1); o.scale.setScalar(S); return { o, m, arms, tri, night: cap(d, i % 2 ? RED : BLUE), x: X1 + 1.45 + (i % 2) * 0.4, z: MID - 1.55 + i * 0.46 } }), bossCap = cap(him, WOOL)
    // The edge of the stocking lies loose, and lifts for whoever gets under it.
    const RU = 14, RV = 84, pos = new Float32Array((RU + 1) * (RV + 1) * 3), col = new Float32Array(pos.length), ix: number[] = []; for (let i = 0; i <= RU; i++) for (let j = 0; j <= RV; j++) { const o = i * (RV + 1) + j; k3.set(Math.floor(j / 3) % 2 ? BLUE : WOOL); if (i > RU - 3) k3.set(RED); col.set([k3.r, k3.g, k3.b], o * 3); if (i < RU && j < RV) ix.push(o, o + 1, o + RV + 1, o + 1, o + RV + 2, o + RV + 1) }
    const hem = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pos, 3)).setAttribute('color', new T.BufferAttribute(col, 3)).setIndex(ix), cuff = new T.Mesh(hem, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide })); cuff.userData.keep = cuff.userData.live = cuff.userData.ghost = true; cuff.castShadow = cuff.receiveShadow = true; cuff.frustumCulled = false; g.add(cuff)
    const base = Array.from({ length: (RU + 1) * (RV + 1) }, (_, o) => { const i = Math.floor(o / (RV + 1)), j = o % (RV + 1), x = X1 - 0.35 + (i / RU) * 0.85, z = MID - DEEP + (j / RV) * 2 * DEEP; return [x, floor(x, z), z] })
    const enter = (i: number) => (i < N ? IN + i * 0.26 : BOSS), a = V(), b = V(), X = V(1, 0, 0), q = new T.Quaternion(), zs = [0, 1, 2, 3].map(() => { const o = kit.live(g); for (const [m, n] of [[[0.09, 0.2], [-0.09, 0.2]], [[0.09, 0.2], [-0.09, 0]], [[-0.09, 0], [0.09, 0]]]) kit.rod(o, '#ffffff', [m[0], m[1], 0], [n[0], n[1], 0], 0.025); o.rotation.y = 0; return o })
    const LULLABY = '64:.5 64:.5 67:2 64:.5 64:.5 67:2 64:.5 67:.5 72:1 71:1 69:1 69:.5 67:.5 62:.5 64:.5 65:1' // Brahms
    const wide = to(0.3, 0.3, 0.4), bed = to(BED + 0.1, floor(BED, MID) + 0.2, MID + 0.2)
    return {
      seconds: END,
      cues: [
        ...beat(0.15, 0.27, 5, (i) => sound.note(48 + (i % 2) * 4, { voice: 'wood', dur: 0.06, vol: 0.1 })), [0.6, () => sound.tune('60:.5 60:.5 65:1', { bpm: 230, voice: 'brass', vol: 0.06 })], [1.25, () => { for (let i = 0; i < 3; i++) sound.glide(620 + i * 70, 520 + i * 70, { dur: 0.22, vol: 0.05, delay: i * 0.07, type: 'triangle' }) }],
        ...beat(KNIT, 0.12, 59, (i) => sound.note(i % 2 ? 98 : 93, { voice: 'wood', dur: 0.03, vol: 0.07 })), [KNIT, () => sound.tune('62:.5 67:.5 67:.5 71:.5 69:.5 67:.5 69:1 66:.5 62:1 62:.5 69:.5 69:.5 72:.5 71:.5 69:.5 71:1 67:1 62:.5 67:.5 67:.5 71:.5 69:.5 67:.5 74:1 71:.5 69:1 71:.5 69:.5 66:.5 62:.5 66:.5 69:.5 67:2', { bpm: 252, voice: 'glass', vol: 0.09 })],
        ...beat(KNIT, 0.95, 8, (i) => { for (const n of [[43, 59], [43, 59], [50, 57], [50, 60], [43, 59], [43, 59], [50, 57], [43, 59]][i]) sound.note(n, { voice: 'organ', dur: 0.85, vol: 0.035 }) }), [DONE, () => sound.tune('67:.5 71:.5 74:1.5', { bpm: 240, voice: 'glass', vol: 0.11 })],
        [SIZE + 0.1, () => sound.glide(500, 330, { dur: 0.4, vol: 0.05, type: 'triangle' })], [IN - 0.4, () => sound.tune('79:.25 79:.25 84:.75', { bpm: 220, voice: 'brass', vol: 0.07 })], ...Array.from({ length: N + 1 }, (_, i): Cue => [enter(i) + 0.55, () => { sound.note(i < N ? 50 + i : 38, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.hiss({ from: 500, to: 900, dur: 0.25, vol: 0.09 }); sparks.burst(w(BED, floor(BED, bedAt(i)) + 0.25, bedAt(i)), { n: 5, colors: [WOOL, '#d9d2c0'], up: 0.7, speed: 0.4, size: 0.025 }) }]),
        [HUSH - 0.35, () => sound.tune(LULLABY, { bpm: 176, voice: 'glass', vol: 0.09 })], ...beat(HUSH, 1.3, 3, () => { sound.hiss({ from: 260, to: 520, dur: 0.55, vol: 0.13 }); sound.hiss({ from: 700, to: 240, dur: 0.6, vol: 0.09, delay: 0.62 }) }), [HUSH + 0.2, () => sound.hiss({ from: 3600, to: 3000, dur: 0.5, vol: 0.06 })],
      ],
      shots: [
        { at: 0, turn: 6, pitch: 24, near: 0.12, target: to(X0 + 0.1, floor(X0, MID) + 0.3, MID + 0.3) }, { at: KNIT - 0.2, turn: 6, pitch: 26, near: 0.12, target: to(X0 + 0.2, floor(X0, MID) + 0.3, MID + 0.3) }, ...follow((t) => w(edge(t), 0.3, MID + 0.4), KNIT + 0.4, 5.2, (t) => { const k = ramp(t, KNIT + 0.3, 5.2); return { turn: lerp(6, 0, k), pitch: lerp(27, 48, k), near: lerp(0.15, 0.46, k), off: [0, 0, 0] } }),
        { at: 7.4, turn: 0, pitch: 52, near: 0.62, target: wide }, { at: DONE + 0.3, turn: 0, pitch: 52, near: 0.62, target: wide }, { at: SIZE + 0.4, turn: 14, pitch: 30, near: 0.17, target: to(BED + 0.5, 0.5, MID + 0.5) }, { at: IN + 1, turn: 14, pitch: 34, near: 0.16, target: bed }, { at: BOSS + 0.2, turn: 16, pitch: 36, near: 0.13, target: bed }, { at: HUSH + 0.4, turn: 16, pitch: 36, near: 0.125, target: bed },
        { at: HUSH + 2.2, turn: 0, pitch: 52, near: 0.6, target: wide }, { at: END, turn: 0, pitch: 52, near: 0.59, target: wide },
      ],
      light: (t) => { const late = ramp(t, BOSS, HUSH + 1.4); return { night: 0.3 * late, sky: late > 0 ? ['#8a93c9', '#ffcfa0'] : ['#86b7dd', '#fdeccb'], sun: '#ffdca6', much: 0.7 * hold(t, 0, 0.6, END - 0.5, END) } },
      play(t) {
        u.now.value = t; const e = edge(t), snore = Math.sin(Math.max(0, t - HUSH) * 4.83 - 0.6), sleep = ramp(t, HUSH - 0.3, HUSH); u.edge.value = t < KNIT ? X0 - 1 : e; u.snore.value = 0.07 * (0.5 + 0.5 * snore) * sleep
        // The women walk ahead of their work, each with a ball of wool that rolls before her.
        const run = t > KNIT && t < DONE, off = ramp(t, DONE, DONE + 0.7)
        women.forEach(({ o, arms, pins, ball, yarn, side }, i) => {
          const x = lerp(e + 0.35, X1 - 1.0 + i * 0.42, off), z = lerp(side, MID + DEEP + 0.45 + (i % 2) * 0.12, off); o.position.set(x, floor(x, z) + (run || (off > 0 && off < 1) ? 0.05 * Math.abs(Math.sin(t * 15 + i)) : 0), z)
          o.rotation.y = lerp(t < KNIT ? 0.5 * (1 - ramp(t, KNIT - 0.4, KNIT)) + 0.9 : 0.9, 0.5, off); const k = Math.sin(t * 27 + i * 2) * (run ? 1 : 0), shh = i === 1 ? hold(t, HUSH + 0.1, HUSH + 0.3, END, END + 1) : 0; arms.forEach((r, n) => { r.rotation.set(-1.15 + 0.12 * k * (n ? 1 : -1) - 1.05 * shh * n, 0, (n ? -1 : 1) * (0.3 + 0.35 * shh * n)); pins[n].rotation.set(1.25 + 0.1 * k, (n ? -1 : 1) * (0.35 + 0.12 * k), 0) })
          const made = part(e, X0, X1), r = lerp(1, 0.3, made), bx = lerp(e + 1.15, x + 0.3, off), bz = lerp(side + 0.1, z + 0.28, off); ball.scale.setScalar(r); ball.position.set(bx, floor(bx, bz) + 0.28 * r, bz); ball.rotation.z = -e * 3
          o.updateMatrix(); a.set(0, 0.3, 0.2).applyMatrix4(o.matrix); b.copy(ball.position).sub(a); yarn.position.copy(a); yarn.quaternion.setFromUnitVectors(X, b.clone().normalize()); yarn.scale.set(b.length(), 1, 1); yarn.visible = t < DONE + 0.1
        })
        // He marches along in front of it, takes a look at the size, and has an idea.
        const shows = hold(t, 0.25, 0.55, 1.5, 1.8), puzzled = hold(t, SIZE, SIZE + 0.2, IN - 0.55, IN - 0.4), point = hold(t, IN - 0.45, IN - 0.25, IN + 1.8, IN + 2.1), march = t > KNIT && t < DONE + 0.5, along = Math.min(1, pace(t, KNIT, DONE + 0.5, 0.08)), bx = lerp(X0 - 0.55, X1 + 0.75, along), bz = MID + 1.0 + 0.5 * along + 1.1 * hold(along, 0, 0.1, 0.92, 1), down = part(t, BOSS + 0.1, BOSS + 0.6)
        hand[1].rotation.set(-1.5 * shows - 1.5 * point, 0, 0.35 * shows + 0.6 * point); hand[0].rotation.set(-2.5 * puzzled, 0, -0.35 * puzzled); order.visible = t < KNIT + 0.4; boss.rotation.set(0, march ? Math.PI / 2 : t < KNIT ? 0.55 : -0.9 + 0.4 * Math.sin((t - IN) * 9) * puzzled, 0); him.rotation.set(0, 0, 0); boss.position.set(bx, floor(bx, bz) + (march ? 0.05 * Math.abs(Math.sin(t * 15)) : 0.06 * hop(t, IN - 0.45, IN - 0.15)), bz)
        const lie = (o: T.Object3D, m: T.Object3D, k: number, from: T.Vector3, z: number) => { leap(o, k, from, b.set(X1 + 0.2, floor(X1 + 0.2, z) + 0.08, z), 0.45); q.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, 1), V(1, 0, 0), V(0, 1, 0))); o.quaternion.setFromAxisAngle(V(0, 1, 0), -0.9).slerp(q, ramp(k, 0.1, 0.9)); m.rotation.set(0, 0, 0) }
        if (down > 0) { lie(boss, him, down, a.set(bx, floor(bx, bz), bz), bedAt(N)); hand.forEach((r) => r.rotation.set(0, 0, 0)) } hat.visible = t < BOSS + 0.35; bossCap.visible = !hat.visible
        troop.forEach(({ o, m, arms, tri, night, x, z }, i) => { const k = part(t, enter(i), enter(i) + 0.6); o.visible = t > DONE - 2.5; night.visible = k > 0.6; tri.visible = !night.visible; if (k > 0) { lie(o, m, k, a.set(x, floor(x, z), z), bedAt(i)); arms.forEach((r) => r.rotation.set(-2.8 * (1 - ramp(k, 0.5, 1)), 0, 0)) } else { o.position.set(x, floor(x, z) + 0.06 * Math.abs(Math.sin(t * 8 + i * 1.3)), z); o.rotation.set(0, -0.9, 0); m.rotation.z = 0.12 * Math.sin(t * 13 + i); arms.forEach((r, n) => r.rotation.set(-1.0 - 0.15 * Math.sin(t * 31 + i), 0, (n ? -1 : 1) * 0.7)) } })
        // Knitted last, lifted for each of them, and warm.
        cuff.visible = t > KNIT && e > X1 - 0.3; base.forEach(([x, y, z], o) => { let h = 0.035; for (let i = 0; i <= N; i++) { const d = Math.abs(z - bedAt(i)); if (d < 0.36) { const k = part(t, enter(i) - 0.1, enter(i) + 0.6), up = k >= 1 ? 0.33 + 0.03 * snore * sleep : 0.33 * ramp(k, 0.5, 1) + 0.38 * hop(k, 0, 1); h = Math.max(h, up * (1 - ramp(d, 0.12, 0.34)) * ramp(x, X1 - 0.4, X1 - 0.05)) } } pos.set([x, y + h, z], o * 3) }); hem.attributes.position.needsUpdate = true; hem.computeVertexNormals()
        zs.forEach((o, i) => { const k = ((t - HUSH) * 0.6 + i / 4) % 1, z = bedAt((i * 3) % (N + 1)); o.visible = t > HUSH; o.position.set(BED + 0.3 + 0.35 * k + 0.08 * Math.sin(k * 9), floor(BED, z) + 0.4 + 1.1 * k, z); o.scale.setScalar(Math.max(0.01, 1.1 * Math.sin(k * Math.PI))) })
      },
    }
  },
})

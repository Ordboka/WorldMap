import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, follow, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { HOUSE, TREE, arch, bedding, clear, county, isTall, repaint, seen, spelt, trace } from '../stage'

export const title = 'Sweet cheese on flatbread'
/** The fire at a summer farm above Klövsjö, and the pale land of the neighbours, which will do for bread. */
const FARM: P2 = [-1.4, 10.4], MID: P2 = [7.85, 13.02]

/** The mountain cow of the north: small, white, no horns, and coloured ears. Looks along +x. */
function cow(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), W = '#f6f1e8', B = '#3a2c2a', body = kit.group(g, 0, 0, 0), legs: T.Group[] = []
  kit.ball(body, W, 0.31, -0.04, 0.5, 0, 0.175, 0.165); kit.ball(body, W, 0.17, 0.2, 0.52, 0, 0.16, 0.14); kit.ball(body, '#f0b3ab', 0.085, -0.2, 0.33, 0, 0.06, 0.08)
  for (const s of [-1, 1]) { for (const [x, y, r] of [[-0.1, 0.5, 0.13], [0.13, 0.45, 0.055]]) kit.ball(body, B, r, x, y, s * 0.115, r * 0.8, 0.06); for (const x of [-0.24, 0.19]) { const leg = kit.live(g, x, 0.4, s * 0.085); legs.push(leg); kit.rod(leg, W, [0, -0.38, 0], [0, 0.04, 0], 0.036); kit.disk(leg, B, 0.042, 0.045, 0, -0.4, 0) } }
  const tail = kit.live(g, -0.34, 0.58, 0); kit.rod(tail, W, [0, 0, 0], [-0.05, -0.3, 0], 0.014); kit.ball(tail, B, 0.032, -0.055, -0.34, 0, 0.06)
  const neck = kit.live(g, 0.27, 0.58, 0); kit.rod(neck, W, [-0.08, -0.03, 0], [0.16, 0.1, 0], 0.095); kit.ring(neck, '#7a4a30', 0.1, 0.017, 0.06, 0.03, 0).rotation.set(0, Math.PI / 2, 0); const bell = kit.live(neck, 0.08, -0.08, 0); kit.cone(bell, '#d9a53a', 0.05, 0.08, 0, -0.05, 0, 8)
  const head = kit.live(neck, 0.2, 0.13, 0); kit.ball(head, W, 0.11, 0.02, 0.01, 0, 0.095, 0.088); kit.ball(head, W, 0.095, 0.12, -0.045, 0, 0.07, 0.068); kit.ball(head, '#4a3a3a', 0.06, 0.185, -0.06, 0, 0.055, 0.066)
  for (const s of [-1, 1]) { const ear = kit.ball(head, B, 0.035, -0.04, 0.05, s * 0.13, 0.03, 0.075); ear.rotation.x = s * 0.25; kit.ball(head, '#1c1618', 0.018, 0.07, 0.035, s * 0.076); kit.ball(head, '#1c1618', 0.009, 0.24, -0.05, s * 0.025) }
  const jaw = kit.live(head, 0.1, -0.1, 0); kit.ball(jaw, W, 0.065, 0.03, 0, 0, 0.026, 0.05); const beard = kit.live(head, 0.19, -0.07, 0); kit.ball(beard, '#8a4312', 0.05, 0.03, 0.005, 0, 0.03, 0.085); for (const s of [-1, 1]) kit.ball(beard, '#8a4312', 0.03, 0.015, -0.035, s * 0.06, 0.05)
  return Object.assign(g, { neck, head, jaw, beard, bell, tail, legs })
}

export default defineFinale({
  text: 'Gum cheese is what is left when milk is boiled for hours: soft pieces in a sweet, brown sauce, like caramel. It was the last thing they cooked at the summer farms before they went home, to save the last good milk. It is still most common in Jämtland and Härjedalen.',
  source: 'https://levandekulturarv.se/in-english/the-inventory/submissions/cooking-gum-cheese',

  // Up at the summer farm the milk goes brown. The pot goes on the cart, and the one who gave the milk pulls it down to the neighbours, whose land is as pale and flat as a flatbread, and bakes like one. She walks along the edge while the cook tips the pot, and every letter runs full as they pass. Then she wants her share, and it sticks.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = isTall(), LOAD = 2.5, OFF = 3.2, GO = 5.7, PAST = 8.7, FILL = 1.5, DONE = PAST + FILL - 0.1, LICK = DONE + 1.9, SNAP = LICK + 1.8, END = SNAP + 2.4, SIZE = 0.6; clear(stage, [-3.4, 9, 13.5, 15]); const land = county(stage)
    const page = onLand(stage, spelt(tall), land.ground, { at: MID, wide: tall ? 4.7 : 7.7, own: { Ä: [0.7, (p) => [p([0, 0], [0.35, 1], [0.7, 0]), p([0.17, 0.34], [0.53, 0.34]), ...[0.15, 0.55].map((x) => p([x - 0.012, 1.19], [x + 0.012, 1.19]))]] } }), S = page.size, CAST = [...new Set(page.strokes.map((s) => s.letter))].map((id) => { const strokes = page.strokes.filter((s) => s.letter === id), xs = strokes.flatMap((s) => [0, 0.25, 0.5, 0.75, 1].map((k) => s.at(k))); return { strokes, line: pen(strokes, 0), mid: (Math.min(...xs.map((q) => q.x)) + Math.max(...xs.map((q) => q.x))) / 2, from: 0 } }), EDGE = MID[1] - (page.tall * S) / 2 - (tall ? 0.3 : 0.42), v = V(), X0 = page.put(CAST[0].mid, 0, 0, v).x, X1 = page.put(CAST.at(-1)!.mid, 0, 0, v).x, tipX = (t: number) => lerp(tall ? page.put(-page.wide / 2, 0, 0, v).x : X0, tall ? page.put(page.wide / 2, 0, 0, v).x : X1, pace(t, GO, PAST, 0.1))
    for (const c of CAST) { const x = page.put(c.mid, 0, 0, v).x; c.from = GO; while (c.from < PAST && tipX(c.from) < x - 0.01) c.from += 0.02 } const filled = (c: (typeof CAST)[number], t: number) => pace(t, c.from, c.from + FILL, 0.1) * c.line.long, under = (t: number) => CAST.reduce((a, c) => (t >= c.from && c.from >= a.from ? c : a))
    // She walks at an even pace, wherever the ladle is.
    const walkX = (t: number) => { let sum = 0; for (let i = -6; i <= 6; i++) sum += tipX(Math.min(DONE, Math.max(GO, t + i * 0.16))); return sum / 13 + 0.2 }
    const down = new T.CatmullRomCurve3(([[FARM[0] + 0.5, FARM[1] + 0.2], [-0.4, 11.3], [0.2, 12.5], [1.3, 13.2], [2.6, 13.75], [3.6, 13.4], [3.95, 12.6], [walkX(GO) - 0.35, EDGE + 0.06], [walkX(GO), EDGE]] as P2[]).map(([x, z]) => V(x, 0, z)), false, 'centripetal')
    const ink = trace(page.strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.02); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const o = s.at(k / n); page.put(o.x, o.y, 0, v); return [v.x, v.z, 0] }) }), 0.75), path = trace([...down.getSpacedPoints(300).map((p): [number, number, number] => [p.x, p.z, 0]), ...Array.from({ length: 200 }, (_, i): [number, number, number] => [lerp(walkX(GO), 12.3, i / 199), EDGE, 0])], 0.6, 20)
    const { bed, floor } = bedding(land, (x, z) => Math.min(ink.near(x, z), path.near(x, z) + 0.15), 0.9, 0.36, 0.75), put = (x: number, y: number, z = 0, out = V()) => { page.put(x, y, 0, out); return out.setY(floor(out.x, out.z) + z * S) }
    land.aside((x, z, kind) => (kind === TREE || kind === HOUSE) && (ink.near(x, z) < 0.4 || path.near(x, z) < (kind === HOUSE ? 0.45 : 0.28) || Math.hypot(x - FARM[0], z - FARM[1] - 0.1) < (kind === HOUSE ? 0.5 : 0.7) || (z > FARM[1] && z < FARM[1] + 1.6 && Math.abs(x - FARM[0] - 0.2) < 0.6 && kind === TREE)) ? 0 : -1)
    const u = { bed, there: { value: 0 }, front: { value: 0 } }
    repaint(stage, land, 'jamtland breakfast', u, {
      head: 'uniform sampler2D bed;uniform float there,front;', shape: 'vec2 at=home.z==1.||home.z==3.?home.xy:w.xz;w.y+=(texture2D(bed,uvOf(at)).r-.5)*2.*there;if(home.w>=0.)w.y-=1.4*there;',
      // Only the pale land beyond the border takes part. It goes golden from the west, and gets its brown blisters.
      color: `if(home.z==0.&&w.x>1.5&&w.z>7.){float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),pale=1.-smoothstep(.22,.34,(hi-lo)/max(hi,.01));float bake=smoothstep(0.,.9,front-w.x+ns(w.xz*1.7)*.8)*pale*smoothstep(7.,8.5,w.z)*there;
        if(bake>0.){vec2 q=w.xz*3.4,i=floor(q);float s=0.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 k=i+vec2(a,b);float r=.1+.32*h1(k+7.)*h1(k+3.);s=max(s,1.-smoothstep(r*.75,r,length(q-k-vec2(h1(k),h1(k+19.)))+.05*ns(w.xz*30.)));}
          vec3 bread=mix(vec3(.80,.60,.32),vec3(.90,.74,.47),ns(w.xz*2.6));c=mix(c,mix(bread,vec3(.52,.28,.10),s*.8*smoothstep(.4,1.,bake)),bake);}}`,
    })
    const syrup = new T.MeshStandardMaterial({ color: '#7a3509', roughness: 0.2 }), sauce = kit.live(root), brown = CAST.map((c) => ({ c, b: band(sauce, c.strokes, c.line.starts, syrup, { half: 0.092, round: 8, z: 0.004, put: (x, y, z) => put(x, y, z * 0.5) }) }))
    // The round ends are balls. They have to be as flat as the rest.
    for (const c of sauce.children) if (c instanceof T.Mesh && c.geometry instanceof T.SphereGeometry) c.scale.z *= 0.5
    const crumbs = CAST.flatMap((c) => c.strokes.map((s, j) => ({ c, s, j }))).flatMap(({ c, s, j }, i) => { const n = Math.max(1, Math.round(s.long / 0.1)); return Array.from({ length: n }, (_, k) => { const f = (k + 0.5) / n, p = s.at(f); return { p: put(p.x + 0.05 * (dice(k, i) - 0.5), p.y + 0.05 * (dice(i, k) - 0.5), 0.04), c, d: c.line.starts[j] + f * s.long, k } }) }), curds = crowd(root, mould((g) => kit.ball(g, '#e0a75c', 0.036 * S)), crumbs.length), drops = crowd(root, mould((g) => kit.ball(g, '#7a3509', 0.028)), 46)

    // ---------- the fire, the pot, the cart and its cook ----------
    const at = (x: number, z: number, y = 0) => V(x, floor(x, z) + y, z), HEARTH = at(...FARM), fire = kit.live(root); fire.position.copy(HEARTH); for (let i = 0; i < 10; i++) kit.ball(fire, ['#8f8b88', '#a39e98'][i % 2], 0.04, Math.cos(i * 0.63) * 0.17, 0.02, Math.sin(i * 0.63) * 0.17); for (let i = 0; i < 3; i++) kit.rod(fire, '#6b4a35', [Math.cos(i * 1.05) * 0.14, 0.03, Math.sin(i * 1.05) * 0.14], [-Math.cos(i * 1.05) * 0.14, 0.05, -Math.sin(i * 1.05) * 0.14], 0.018)
    const flames = [0, 1, 2, 3, 4].map((k) => { const f = kit.live(fire, Math.cos(k * 1.26) * 0.09, 0.03, Math.sin(k * 1.26) * 0.09); kit.cone(f, kit.lit(k % 2 ? '#ffc04a' : '#ff7a34'), 0.04, 0.15, 0, 0, 0, 6); return f }); for (const s of [-1, 1]) kit.rod(fire, '#5b4636', [s * 0.26, 0, 0], [s * 0.24, 0.5, 0], 0.014); kit.rod(fire, '#5b4636', [-0.29, 0.48, 0], [0.29, 0.48, 0], 0.014)
    const pot = kit.live(root), copper = '#c8713a', milk = new T.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.3 }); kit.lathe(pot, copper, [[0, 0], [0.2, 0.01], [0.3, 0.1], [0.32, 0.24], [0.3, 0.33], [0.33, 0.35], [0.31, 0.36], [0.27, 0.32]], 0, 0, 0, 20); const top = kit.mesh(pot, new T.CylinderGeometry(0.28, 0.28, 0.02, 20), milk, 0, 0.31, 0); top.userData.keep = true; for (const s of [-1, 1]) kit.rod(pot, '#4a4f58', [s * 0.31, 0.34, 0], [0, 0.6, 0], 0.014); pot.scale.setScalar(SIZE)
    const cart = kit.live(root), wheels: T.Group[] = []; kit.box(cart, '#b58250', 0.86, 0.05, 0.46, 0, 0.2, 0); for (const s of [-1, 1]) { kit.box(cart, '#9a6a3e', 0.86, 0.07, 0.03, 0, 0.25, s * 0.22); kit.rod(cart, '#9a6a3e', [0.4, 0.22, s * 0.17], [1.25, 0.42, s * 0.19], 0.018); const w = kit.live(cart, -0.06, 0.18, s * 0.28); wheels.push(w); kit.ring(w, '#5b3f2a', 0.165, 0.022, 0, 0, 0); for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3, c = Math.cos(a) * 0.16, d = Math.sin(a) * 0.16; kit.rod(w, '#c8402f', [-c, -d, 0], [c, d, 0], 0.012) } } cart.scale.setScalar(SIZE)
    const cook = kit.live(root), her = doll(kit, cook, '#f4efe3', { skirt: '#2f5a8a', scarf: '#c8372d' }), arms = [-1, 1].map((s) => limb(kit, her, '#f4efe3', s)), spoon = kit.live(root); cook.scale.setScalar(SIZE * 0.98); kit.rod(spoon, '#d9b27a', [0, 0, 0], [0, 0, 0.42], 0.013); kit.ball(spoon, '#d9b27a', 0.045, 0, 0, 0.45, 0.026)
    const rosa = cow(kit, root); rosa.scale.setScalar(SIZE); const tongue = kit.live(root), pink = new T.MeshStandardMaterial({ color: '#e8798a', roughness: 0.5 }), strip = kit.mesh(tongue, new T.CylinderGeometry(0.026, 0.02, 1, 10), pink, 0, 0.5, 0); strip.userData.keep = true; const blob = kit.live(root); kit.ball(blob, '#7a3509', 0.05, 0, 0, 0, 0.026)
    const steam = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.05)), 14)

    // The roundest corner of the last letter is where she will try it.
    const last = page.strokes.filter((s) => s.letter === page.strokes.at(-1)!.letter), BITE = last.flatMap((s) => Array.from({ length: 60 }, (_, k) => { const o = s.at(k / 59); return put(o.x, o.y, 0.045) })).reduce((a, b) => (b.x > a.x ? b : a)), EAT = at(BITE.x + 0.24, BITE.z)
    const p = V(), w = V(), a = V(), b = V(), hand = V(), q = new T.Quaternion(), white = new T.Color('#fffaf0'), caramel = new T.Color('#7a3509'), way = (t: number) => pace(t, OFF, GO, 0.15), long = down.getLength()
    /** Where the cart is, `more` further on, and how far it has rolled. */
    const road = (t: number, more: number, out: T.Vector3) => { const d = way(t) * long + more; if (t < GO && d < long) down.getPointAt(Math.max(0, d / long), out); else out.set((t < GO ? walkX(GO) + d - long : walkX(t) + more), 0, EDGE); if (d < 0) { down.getTangentAt(0, b); out.addScaledVector(b, d) } return out.setY(floor(out.x, out.z)) }
    const rolled = (t: number) => (t < GO ? way(t) * long : long + walkX(t) - walkX(GO)), tipAt = (t: number, out = V()) => { const c = under(t); c.line.at(filled(c, t), out); return put(out.x, out.y, 0.05, out) }
    const TUNE = '67:1 71:.5 74:1 71:.5 72:1 69:.5 66:1.5 67:1 71:.5 74:1 79:.5 78:1 76:.5 74:1.5 76:1 74:.5 72:1 71:.5 69:1 71:.5 72:1.5 71:1 69:.5 66:1 69:.5 67:2.5'
    const HOME: [number, number, number] = [FARM[0] + 0.3, HEARTH.y + 0.2, FARM[1] + 0.05], WIDE = { turn: -6, pitch: 50, near: tall ? 0.24 : 0.27, high: 0.21, target: [MID[0] - 0.1, 0.5, MID[1] - 0.15] as [number, number, number] }, SHARE: [number, number, number] = [BITE.x + 0.12, BITE.y + 0.17, BITE.z - 0.1]
    return {
      seconds: END,
      cues: [
        ...beat(0.2, 0.42, 6, (i) => { sound.hiss({ from: 500 + i * 30, to: 700, dur: 0.35, vol: 0.06 }); sound.note([55, 59, 62, 59][i % 4], { voice: 'wood', dur: 0.15, vol: 0.12 }) }), [LOAD, () => sound.glide(230, 420, { dur: 0.3, vol: 0.07 })], [LOAD + 0.4, () => sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.22 })], [LOAD + 0.5, () => { sound.glide(150, 205, { dur: 0.25, vol: 0.12, type: 'sawtooth' }); sound.glide(205, 130, { dur: 0.4, vol: 0.12, delay: 0.25, type: 'sawtooth' }) }],
        ...beat(OFF + 0.1, 0.2, 12, (i) => { sound.note(i % 2 ? 50 : 43, { voice: 'wood', dur: 0.07, vol: 0.12 }); if (i % 2) sound.note(88, { voice: 'bell', dur: 0.12, vol: 0.035 }) }), [GO - 1.2, () => sound.hiss({ from: 2400, to: 4200, dur: 1.8, vol: 0.05 })],
        // A waltz for the ladle, made up for this.
        [GO, () => sound.tune(TUNE.split(' ').slice(0, 16).join(' ') + ' 67:2', { bpm: 230, voice: 'glass', vol: 0.09 })], ...beat(GO, 0.783, 6, (i) => { sound.note([43, 50, 43, 48, 43, 50, 48, 50, 43][i], { voice: 'wood', dur: 0.3, vol: 0.16 }); for (const k of [1, 2]) for (const n of [[59, 62], [57, 60], [59, 62], [60, 64], [59, 62], [57, 60], [60, 64], [57, 60], [59, 62]][i]) sound.note(n, { voice: 'organ', dur: 0.2, vol: 0.022, delay: k * 0.26 }) }),
        ...[0.7, 1.05, 1.4].map((d): Cue => [DONE + d, () => sound.note(88, { voice: 'bell', dur: 0.15, vol: 0.05 })]), [LICK, () => sound.hiss({ from: 900, to: 1700, dur: 0.15, vol: 0.14 })],
        [LICK + 0.35, () => sound.glide(180, 520, { dur: SNAP - LICK - 0.4, vol: 0.09 })], [LICK + 0.7, () => sound.glide(170, 230, { dur: 0.5, vol: 0.09, type: 'sawtooth' })], [SNAP, () => { sound.note(84, { voice: 'wood', dur: 0.1, vol: 0.3 }); sound.glide(700, 160, { dur: 0.18, vol: 0.14 }); sparks.burst(BITE, { n: 14, colors: ['#7a3509', '#e0a75c'], up: 1, speed: 0.7, size: 0.03 }) }],
        [SNAP + 0.65, () => { sound.glide(150, 205, { dur: 0.35, vol: 0.14, type: 'sawtooth' }); sound.glide(205, 120, { dur: 0.7, vol: 0.14, delay: 0.35, type: 'sawtooth' }) }], chord(sound, SNAP + 0.9, [43, 55, 59, 62, 67, 71], { dur: 1.7 }),
      ],
      shots: seen(tall, [
        { at: 0, turn: 0, pitch: 27, near: 0.085, high: 0.09, target: HOME }, { at: LOAD, turn: -6, pitch: 30, near: 0.1, high: 0.1, target: HOME }, ...follow((t) => road(t, 0.2, V()), OFF + 0.2, GO - 0.5, (t) => ({ turn: -6, pitch: lerp(32, 42, part(t, OFF, GO)), near: lerp(0.13, 0.19, part(t, OFF, GO)), off: [lerp(0.1, 1, part(t, OFF, GO)), 0.1, 0.2] })),
        { at: GO + 0.8, turn: -6, pitch: 42, near: 0.17, target: [5.6, 0.7, MID[1] - 0.2] }, { at: GO + 2.4, ...WIDE }, { at: DONE + 0.5, ...WIDE }, { at: LICK - 0.3, turn: -18, pitch: 25, near: 0.07, high: 0.075, target: SHARE }, { at: SNAP + 0.75, turn: -10, pitch: 24, near: 0.066, high: 0.075, target: SHARE }, { at: SNAP + 1.7, ...WIDE }, { at: END, ...WIDE },
      ]),
      light: (t) => ({ night: 0, sky: ['#6fa6dc', '#ffe3b4'], sun: '#ffdca8', much: 0.6 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        const on = t > 0 && t < END, go = hold(t, 0, 0.3, END - 0.3, END), moving = t > OFF && t < DONE + 0.2; u.there.value = go; u.front.value = lerp(1.5, 16, part(t, OFF + 0.6, GO + 1.6)); milk.color.copy(white).lerp(caramel, part(t, 0.3, LOAD))
        // ---------- cow and cart ----------
        road(t, 0, p); road(t, 0.12, w); a.subVectors(w, p); const face = Math.atan2(-a.z, a.x), tilt = Math.atan2(a.y, Math.hypot(a.x, a.z)), jolt = moving ? 0.012 * Math.abs(Math.sin(t * (t < GO ? 15 : 8))) : 0
        cart.visible = pot.visible = cook.visible = spoon.visible = rosa.visible = on; cart.position.copy(p); cart.position.y += jolt; cart.rotation.set(0, face, tilt * 0.8, 'YXZ'); wheels.forEach((o) => (o.rotation.z = -rolled(t) / (0.165 * SIZE)))
        const free = ramp(t, DONE + 0.35, LICK - 0.45); road(t, 0.95 * SIZE, w); road(t, 1.1 * SIZE, b); const turn = Math.atan2(-(b.z - w.z), b.x - w.x); rosa.position.copy(w)
        // Out of the shafts, round the end of the name, and back to its last letter.
        if (free > 0) { const k = free; b.set(EAT.x + 0.32, 0, lerp(EDGE, EAT.z, 0.45)); rosa.position.set((1 - k) ** 2 * w.x + 2 * k * (1 - k) * b.x + k * k * EAT.x, 0, (1 - k) ** 2 * w.z + 2 * k * (1 - k) * b.z + k * k * EAT.z); rosa.position.y = floor(rosa.position.x, rosa.position.z) }
        rosa.rotation.y = lerp(turn, -Math.PI, ramp(free, 0, 0.95)); const step = moving ? t * (t < GO ? 15 : 7) : free > 0 && free < 1 ? t * 12 : 0, stride = moving || (free > 0 && free < 1) ? (t < GO && moving ? 0.6 : 0.35) : 0; rosa.legs.forEach((l, i) => (l.rotation.z = stride * Math.sin(step + (i === 1 || i === 2 ? Math.PI : 0)))); rosa.position.y += 0.015 * Math.abs(Math.sin(step))

        // ---------- the pot goes from the fire to the cart, and so does she ----------
        const load = ramp(t, LOAD, LOAD + 0.4), jump = ramp(t, LOAD + 0.3, LOAD + 0.65); cart.updateMatrixWorld(true); const seat = (x: number, y: number, z: number, out: T.Vector3) => root.worldToLocal(cart.localToWorld(out.set(x, y, z)))
        seat(0.2, 0.225, 0, w); a.copy(HEARTH); a.y += 0.14; arch(a, w, load, 0.12, pot.position); pot.rotation.set(0.05 * Math.sin(t * 9) * (moving ? 1 : 0), face * load, 0); fire.visible = on; fire.scale.setScalar(go + 0.001); flames.forEach((f, k) => { f.scale.y = (0.75 + 0.4 * Math.abs(Math.sin(t * 9 + k * 2))) * (1 - 0.7 * ramp(t, LOAD, LOAD + 2)) })
        const stir = t < LOAD - 0.1, pour = t > GO && t < DONE - 0.4, laugh = hold(t, SNAP + 0.1, SNAP + 0.3, END, END + 1), glad = hold(t, DONE + 0.1, DONE + 0.3, DONE + 1, DONE + 1.3); seat(-0.22, 0.225, 0, w); a.set(FARM[0] - 0.33, 0, FARM[1] + 0.12); a.y = floor(a.x, a.z); arch(a, w, jump, 0.15, cook.position); cook.position.y += 0.05 * (laugh + glad) * Math.abs(Math.sin(t * 10)); tipAt(t, b)
        const aim = t < GO ? face + Math.PI / 2 : Math.atan2(b.x - cook.position.x, b.z - cook.position.z); cook.rotation.y = jump < 0.5 ? 1.9 : t < GO - 0.2 ? aim : t < DONE ? 0.9 * aim : lerp(0.9 * aim, 0.2, ramp(t, DONE, DONE + 0.5)); const swing = pour ? 0.18 * Math.sin(t * 7) : 0; arms.forEach((r, k) => (r.rotation.x = stir ? -1.2 + 0.2 * Math.sin(t * 5 + k) : pour ? -1.5 + swing : -0.4 - 2.2 * Math.max(glad, laugh)))
        const cy = Math.sin(cook.rotation.y), cz = Math.cos(cook.rotation.y); hand.set(cook.position.x + 0.09 * cy, cook.position.y + (stir ? 0.17 : 0.15) + 0.12 * Math.max(glad, laugh), cook.position.z + 0.09 * cz); spoon.position.copy(hand); spoon.rotation.set(stir ? 0.35 : pour ? -0.45 - swing : -0.9, cook.rotation.y + (stir ? 0.35 * Math.sin(t * 5) : 0), 0, 'YXZ'); spoon.scale.setScalar(SIZE)

        // ---------- caramel ----------
        for (const { c, b: sauce } of brown) sauce.shown(t > c.from ? filled(c, t) : -1); crumbs.forEach(({ p: at, c, d: on, k }, i) => curds.put(i, at, q.identity(), pop(part(t > c.from ? filled(c, t) : -1, on + 0.05, on + 0.3)) * (0.5 + 0.7 * dice(k, i)))); curds.send(); spoon.updateMatrixWorld(true); root.worldToLocal(spoon.localToWorld(a.set(0, 0.01, 0.46)))
        for (let i = 0; i < drops.n; i++) { const k = (i / drops.n + t * 1.4) % 1; arch(a, b, k, 0.22, w); drops.put(i, w, q.identity(), pour ? 0.75 + 0.35 * k : 0) } drops.send()
        for (let i = 0; i < steam.n; i++) { const k = (t * 0.6 + i / 14) % 1; w.set(pot.position.x + 0.1 * Math.sin(i * 2.4) + 0.05 * Math.sin(t * 2 + i), pot.position.y + 0.24 + 0.4 * k, pot.position.z + 0.08 * Math.cos(i * 2.4)); steam.put(i, w, q.identity(), t > 0.4 && t < DONE + 2 ? 0.7 * Math.sin(k * Math.PI) : 0) } steam.send()

        // ---------- her share: it holds on ----------
        const low = ramp(t, LICK - 0.45, LICK - 0.05) * (1 - 0.62 * ramp(t, LICK + 0.35, SNAP - 0.15)) * (1 - ramp(t, SNAP, SNAP + 0.12)), stuck = t > LICK - 0.08 && t < SNAP, moo = hold(t, SNAP + 0.6, SNAP + 0.8, SNAP + 1.6, SNAP + 1.9), tug = stuck && t > LICK + 0.4 ? Math.sin(t * 22) : 0, chew = t > SNAP + 0.25 ? 1 : t < DONE ? 0.5 : 0
        rosa.position.x += 0.36 * ramp(t, LICK + 0.35, SNAP - 0.1) + 0.05 * hop(t, SNAP, SNAP + 0.3) + 0.004 * tug; rosa.neck.rotation.z = -1.35 * low + 0.05 * Math.sin(t * 1.7) + 0.35 * moo + 0.35 * hop(t, SNAP, SNAP + 0.35) + 0.03 * tug; rosa.head.rotation.set(0.12 * tug * low, t < DONE ? 0.3 * Math.sin(t * 0.8) : 0, 0.55 * low + 0.3 * moo); rosa.jaw.rotation.z = -0.3 * (stuck ? 1 : 0) - 0.16 * chew * Math.abs(Math.sin(t * 9.8)) - 0.45 * moo; rosa.beard.visible = t >= SNAP; rosa.bell.rotation.x = 0.5 * Math.sin(t * 11) * (moving || stuck ? 1 : 0.3); rosa.tail.rotation.x = 0.5 * Math.sin(t * (stuck ? 14 : 2.6))
        rosa.updateMatrixWorld(true); root.worldToLocal(rosa.head.localToWorld(a.set(0.16, -0.09, 0))); tongue.visible = on && stuck; b.subVectors(BITE, a); tongue.position.copy(a); tongue.scale.set(1, Math.max(0.02, b.length()), 1); tongue.quaternion.setFromUnitVectors(UP, b.normalize()); blob.visible = on && stuck; blob.position.copy(BITE)
      },
    }
  },
})
const UP = V(0, 1, 0)

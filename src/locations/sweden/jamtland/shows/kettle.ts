import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, band, beat, chord, crowd, follow, mould, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { limb } from '../../shared'
import { ground } from '../ground'
import { HOUSE, ROUND_D, TREE, arch, bedding, clear, county, dotted, isTall, repaint, seen, spelt, trace } from '../stage'

export const title = 'Something is in the pot'
const BLACK = '#1c2030', FUR = '#2b3046'
/** Round the real Storsjön, down its long southern arm, and up the Ljungan to the mountains of Härjedalen. */
const SWIM: P2[] = [[-0.95, 1.7], [-0.3, 1.25], [0.55, 1.5], [0.45, 2.15], [0.05, 2.9], [0, 4.5], [0.05, 6.1], [-0.12, 7.5], [-0.75, 8.35], [-1.9, 8.0], [-2.9, 7.4], [-4.0, 6.8], [-5.1, 6.5], [-6.3, 6.6]], CAMP: P2 = [-1.15, 2.85], SIDE = [1.15, -1.15]

/** A cat's head as people described it, looking along +x. */
function catHead(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), head = kit.live(g)
  kit.ball(head, BLACK, 0.2, 0, 0, 0, 0.17, 0.2); kit.ball(head, FUR, 0.1, 0.14, -0.05, 0, 0.07, 0.11); kit.ball(head, '#f08a9a', 0.025, 0.235, -0.025, 0)
  for (const s of [-1, 1]) {
    const ear = kit.cone(head, BLACK, 0.08, 0.17, -0.02, 0.1, s * 0.12, 4); ear.rotation.x = s * 0.35; const inn = kit.cone(head, '#d77a94', 0.045, 0.1, 0.03, 0.115, s * 0.125, 4); inn.rotation.x = s * 0.35
    kit.ball(head, kit.lit('#ffe25a'), 0.052, 0.135, 0.055, s * 0.085); kit.ball(head, '#10121c', 0.03, 0.172, 0.057, s * 0.092, 0.042, 0.015)
    for (const k of [-1, 0, 1]) kit.rod(head, '#e9ecf4', [0.19, -0.05, s * 0.06], [0.2, -0.05 + k * 0.05, s * 0.27], 0.006)
  }
  return Object.assign(g, { head })
}
/** Big nose, big ears, no idea what is in the pot. Faces +z. */
function troll(kit: Kit, p: T.Object3D, coat: string, hair: string) {
  const g = kit.live(p), skin = '#a9a06c'; for (const s of [-1, 1]) kit.ball(g, skin, 0.1, s * 0.11, 0.05, 0.05, 0.06, 0.15)
  kit.lathe(g, coat, [[0, 0], [0.24, 0], [0.27, 0.12], [0.22, 0.34], [0.12, 0.47], [0, 0.5]], 0, 0.06, 0, 12)
  const head = kit.live(g, 0, 0.6, 0.03); kit.ball(head, skin, 0.18, 0, 0, 0, 0.16, 0.16); kit.ball(head, '#b98f62', 0.07, 0, -0.03, 0.19, 0.065, 0.12)
  for (const s of [-1, 1]) { const ear = kit.cone(head, skin, 0.055, 0.2, s * 0.14, 0.02, 0, 6); ear.rotation.z = -s * 1.25; kit.ball(head, '#fffbe6', 0.04, s * 0.07, 0.055, 0.135); kit.ball(head, '#1c1a20', 0.02, s * 0.068, 0.055, 0.17) }
  for (let i = 0; i < 11; i++) { const a = -0.6 + (i / 10) * (Math.PI + 1.2), c = kit.cone(head, hair, 0.05, 0.2 + 0.06 * (i % 3), Math.cos(a) * 0.12, 0.09 + 0.05 * Math.max(0, Math.sin(a)), -Math.sin(a) * 0.08 - 0.02, 5); c.rotation.set(-0.4 - Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.8) }
  const arms = [-1, 1].map((s) => { const a = limb(kit, g, coat, s, 0.26, skin); a.position.set(s * 0.19, 0.42, 0.02); a.scale.setScalar(1.25); return a }); return Object.assign(g, { head, arms })
}

export default defineFinale({
  text: 'Two trolls, Jata and Kata, stood by Lake Storsjön with a pot each. They cooked for years, with no idea what would come of it. Then came a bang, and out jumped a snake with the head of a cat. It grew until it lay around the island of Frösön and could bite its own tail.',
  source: 'https://sv.wikipedia.org/wiki/Storsj%C3%B6odjuret',

  // One pot goes bang beside the real Storsjön, the brew runs into the lake, and the thing in it swims round, up the Ljungan and out on the hills, where it lies down as the name. Then the other pot is ready too, with the dots.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = isTall(), field = ground(), BANG = 2.6, IN = 3.7, NAME = 6.2, DONE = 10, POT2 = 10.9, FLY = 1.25, END = 16
    const steamer = root.parent!.children.find((o) => o !== root && o.userData.live && Math.hypot(o.position.x - 0.39, o.position.z - 1.83) < 0.45); if (steamer) away(root, steamer); clear(stage, undefined, 'monster'); const land = county(stage), lake = field.lakes[0], WET = lake.y + 0.01
    const page = onLand(stage, spelt(tall), land.ground, tall ? { at: [-5.2, 12.9], wide: 5.4, own: ROUND_D } : { at: [-5.25, 12.35], wide: 10.2, own: ROUND_D }), S = page.size, { lines, dots } = dotted(page.strokes), line = pen(lines, -0.55), HIGH = 1.12, spot = (x: number, y: number) => page.put(x, y * HIGH), j0 = spot(lines[0].at(0).x, lines[0].at(0).y)
    const swim = new T.CatmullRomCurve3([...SWIM, ...((tall ? [[-8, 7.8], [-8.2, 10]] : [[-8.4, 7.6], [-10.2, 9.2]]) as P2[]), [j0.x - 0.1, j0.z - 1] as P2, [j0.x, j0.z] as P2].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), FAR = swim.getLength(), p = V(), w = V()
    const wade = (t: number) => FAR * pace(t, IN, NAME, 0.1), crawl = (t: number) => pace(t, NAME, DONE, 0.07) * line.long, when = (d: number, f: (t: number) => number, a: number, b: number) => { for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (f(m) < d) a = m; else b = m } return a }
    // Where it has been, the ground is wet with brew, and shines.
    const slime = trace([...swim.getSpacedPoints(420).map((v, i): [number, number, number] => [v.x, v.z, when((i / 420) * FAR, wade, IN, NAME)]), ...lines.flatMap((s, i) => { const n = Math.ceil(s.long / 0.02); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const o = s.at(k / n), v = spot(o.x, o.y); return [v.x, v.z, when(line.starts[i] + (k / n) * s.long, crawl, NAME, DONE)] }) })], 0.75), { bed, floor } = bedding(land, slime.near, 0.85, 0.3, 0.72), top = (x: number, z: number) => Math.max(floor(x, z), (field.near(x, z, 0.02)?.l.y ?? 0) + 0.01)
    const put = (x: number, y: number, z = 0, out = V()) => { page.put(x, y * HIGH, 0, out); return out.setY(top(out.x, out.z) + z * S) }, name = { ...page, put }
    land.aside((x, z, kind) => (kind === TREE || kind === HOUSE) && (slime.near(x, z) < (kind === HOUSE ? 0.5 : 0.36) || Math.hypot(x - CAMP[0], z - CAMP[1] - 0.3) < 1.25) ? 0 : -1)
    const u = { slime: slime.map, box: slime.box, bed, there: { value: 0 }, now: { value: 0 }, wide: { value: 0.15 * S } }
    repaint(stage, land, 'jamtland kettle', u, { head: 'uniform sampler2D slime,bed;uniform vec4 box;uniform float there,now,wide;', shape: 'vec2 at=home.z==1.||home.z==3.?home.xy:w.xz;w.y+=(texture2D(bed,uvOf(at)).r-.5)*2.*there;if(home.w>=0.)w.y-=1.4*there;', color: 'if(home.z==0.||home.z==4.){vec2 r=rd(slime,box,w.xz);float n=ns(w.xz*7.+now*.4),on=smoothstep(0.,.25,now-r.y)*there*(1.-smoothstep(wide*.75,wide*1.25+.06*n,r.x));c=mix(c,vec3(.18,.70,.46),on*.85);glow=vec3(.06,.55,.32)*on*(.35+.3*n);}' })
    const brew = new T.ShaderMaterial({ transparent: true, uniforms: { now: u.now, far: { value: 0 } }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `uniform float now,far;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=distance(w.xz,vec2(${SWIM[0].map((v) => v.toFixed(2)).join()})),a=1.-smoothstep(far-.5,far,d+.4*n(w.xz*4.));if(a<.02)discard;float s=n(w.xz*3.+vec2(now*.5,-now*.3));gl_FragColor=vec4(mix(vec3(.10,.50,.40),vec3(.36,.88,.66),smoothstep(.3,.8,s)),a*.92);}` })
    { const m = kit.area(kit.live(root), brew, lake.ring, { y: WET - 0.005, h: 0.012, soft: false }); m.userData.keep = m.userData.ghost = true; m.castShadow = false }
    const skin = new T.MeshStandardMaterial({ color: BLACK, roughness: 0.35 }), body = band(root, lines, line.starts, skin, { half: 0.078, round: 9, z: 0.05, put })
    const rings = crowd(root, mould((g) => kit.ball(g, BLACK, 0.105)), 40, skin)
    // Fins along the back, and they move although the letters keep still.
    const fins = lines.flatMap((s, i) => { const n = Math.max(2, Math.round(s.long / 0.11)); return Array.from({ length: n }, (_, k) => { const u = (k + 0.5) / n, p = s.at(u), w = s.way(u); return { at: name.put(p.x, p.y, 0.11), turn: Math.atan2(w.y, w.x), d: line.starts[i] + u * s.long } }) }), back = crowd(root, mould((g) => { const c = kit.cone(g, '#4a5a86', 0.06, 0.13, 0, 0, 0, 4); c.scale.z = 0.4 }), fins.length)
    const beast = catHead(kit, root), tail = kit.live(root); kit.tube(tail, BLACK, [[0, 0, 0], [-0.25, 0.05, 0.04], [-0.5, -0.04, -0.03], [-0.8, 0.03, 0]], 0.09)

    // ---------- two pots and their cooks ----------
    const camp = [[CAMP[0] - 0.33, CAMP[1]], [CAMP[0] + 0.42, CAMP[1] + 0.08]].map(([x, z], i) => {
      const g = kit.live(root, x, top(x, z), z), cook = troll(kit, g, ['#7a4a3a', '#4a5f7a'][i], ['#c96a2c', '#5a6a44'][i]), pot = kit.live(g, 0, 0.2, 0), out = kit.live(g)
      cook.position.set(0, 0, -0.46); cook.scale.setScalar(1.25); g.scale.setScalar(0.8); g.rotation.y = SIDE[i]
      kit.lathe(pot, '#33343c', [[0, 0], [0.2, 0.01], [0.31, 0.12], [0.33, 0.25], [0.28, 0.36], [0.33, 0.4], [0.3, 0.41], [0.25, 0.35]], 0, 0, 0, 18); kit.disk(pot, kit.lit(i ? '#ffb45e' : '#8ff0c4'), 0.27, 0.02, 0, 0.33, 0)
      for (const s of [0, 1, 2]) { kit.rod(g, '#33343c', [Math.cos(s * 2.1) * 0.2, 0, Math.sin(s * 2.1) * 0.2], [Math.cos(s * 2.1) * 0.22, 0.25, Math.sin(s * 2.1) * 0.22], 0.025); kit.rod(out, '#6b4a35', [Math.cos(s * 1.05) * 0.3, 0.03, Math.sin(s * 1.05) * 0.3], [-Math.cos(s * 1.05) * 0.3, 0.05, -Math.sin(s * 1.05) * 0.3], 0.035) }
      const fire = [0, 1, 2, 3, 4].map((k) => { const f = kit.live(out, Math.cos(k * 1.26) * 0.17, 0.03, Math.sin(k * 1.26) * 0.17); kit.cone(f, kit.lit(k % 2 ? '#ffc04a' : '#ff7a34'), 0.07, 0.24, 0, 0, 0, 6); return f }); kit.halo(out, '#ff9a4a', 2.2, 0, 0.3, 0.2, { always: true, strength: 0.4 })
      const spoon = kit.live(pot, 0, 0.35, 0); kit.rod(spoon, '#c79a62', [0, -0.12, 0], [0, 0.5, -0.24], 0.022)
      return { g, cook, pot, fire, spoon, at: V(x, top(x, z) + 0.44, z) }
    })
    const bubbles = crowd(root, mould((g) => kit.ball(g, '#d6ffe9', 0.05)), 44), smoke = crowd(root, mould((g) => kit.ball(g, '#cfd6dc', 0.2)), 26)
    // ---------- the two that were left in the other pot ----------
    const small = dots.map((d, i) => { const g = kit.live(root), curl = kit.live(g), q = d.at(0.5); kit.tube(curl, BLACK, Array.from({ length: 9 }, (_, k): [number, number, number] => { const a = 0.4 + k * 0.62, r = 0.13 - k * 0.003; return [Math.cos(a) * r, 0, Math.sin(a) * r] }), 0.05); const h = catHead(kit, g); h.scale.setScalar(0.62); h.position.set(0.12, 0.13, 0.05); h.rotation.y = -1.45; return { g, h, home: name.put(q.x, q.y + 0.04, 0.05), go: POT2 + i * 0.4 } })

    const q = new T.Quaternion(), e = new T.Euler(), way = V(), first = V(SWIM[0][0], WET, SWIM[0][1]), POT = camp[0].at, end = line.at(line.long), fin = name.put(end.x, end.y)
    // First the water, then the letters: `d` runs on from one to the other.
    const road = (d: number, out = V()) => { if (d < FAR) { swim.getPointAt(Math.max(0, d / FAR), out); return out.setY(top(out.x, out.z) + 0.05) } line.at(d - FAR, out); return name.put(out.x, out.y, out.z + 0.12, out) }, far = (t: number) => (t < NAME ? wade(t) : FAR + crawl(t)), at = (t: number, out = V()) => road(far(t), out)
    const meow = (t: number, high: number): Cue => [t, () => { sound.glide(high, high * 1.55, { dur: 0.16, vol: 0.09, type: 'triangle' }); sound.glide(high * 1.55, high * 0.85, { dur: 0.35, vol: 0.09, delay: 0.16, type: 'triangle' }) }]
    const dives = line.starts.slice(1).map((d) => when(d, crawl, NAME, DONE)), NOTES = [45, 48, 51, 50, 45, 53, 51, 48]
    const WIDE: [number, number, number] = tall ? [-4.9, 0.8, 11.6] : [-4.5, 0.8, 10.6]
    return {
      seconds: END,
      cues: [
        ...beat(0.2, 0.3, 9, (i) => { sound.note(38 + (i % 3) * 2, { voice: 'wood', dur: 0.12, vol: 0.16 }); sound.glide(180 + 60 * dice(i), 420, { dur: 0.09, vol: 0.05 }) }), [1.9, () => sound.glide(70, 150, { dur: 1, vol: 0.13, type: 'sawtooth' })],
        [BANG, () => { sound.note(28, { voice: 'wood', dur: 0.8, vol: 0.5 }); sound.hiss({ from: 2600, to: 90, dur: 0.9, vol: 0.32 }); sparks.burst(POT, { n: 50, colors: ['#8ff0c4', '#d6ffe9', '#ffffff'], up: 3, speed: 2.4, size: 0.07 }) }], meow(BANG + 0.35, 340), [BANG + 0.4, () => sound.hiss({ from: 300, to: 900, dur: 1.4, vol: 0.15 })],
        [IN, () => { sound.hiss({ from: 1400, to: 300, dur: 0.6, vol: 0.22 }); sparks.burst(first.clone().setY(WET + 0.1), { n: 34, colors: ['#8ff0c4', '#d6ffe9', '#ffffff'], up: 2, size: 0.06 }) }],
        // It sneaks: a low line that goes up a step with every letter.
        ...beat(IN + 0.3, 0.48, 13, (i) => { sound.note(NOTES[i % 8], { voice: 'wood', dur: 0.3, vol: 0.2 }); if (i % 2) sound.note(NOTES[i % 8] + 24, { voice: 'glass', dur: 0.4, vol: 0.05 }) }),
        ...dives.map((t): Cue => [t, () => { sound.hiss({ from: 1300, to: 500, dur: 0.25, vol: 0.1 }); sparks.burst(at(t), { n: 12, colors: ['#8ff0c4', '#ffffff'], up: 1.2, speed: 0.8, size: 0.045 }) }]),
        [DONE, () => sound.tune('57:1 63:2', { bpm: 170, voice: 'brass', vol: 0.05 })], [POT2 - 0.7, () => sound.glide(120, 260, { dur: 0.6, vol: 0.08, type: 'sawtooth' })],
        ...small.flatMap(({ go, home }, i): Cue[] => [[go, () => { sound.note(50 + i * 5, { voice: 'wood', dur: 0.2, vol: 0.3 }); sparks.burst(camp[1].at, { n: 22, colors: ['#ffb45e', '#ffe0a8'], up: 2, size: 0.05 }) }], [go + FLY, () => { sound.hiss({ from: 1800, to: 700, dur: 0.25, vol: 0.14 }); sparks.burst(home, { n: 12, colors: ['#8ff0c4', '#ffffff'], up: 1.2, size: 0.045 }) }], meow(go + FLY + 0.2, 720 + i * 150)]),
        meow(POT2 + 2.4, 300), chord(sound, POT2 + 2.4, [45, 57, 60, 64, 69], { dur: 2.2 }), [POT2 + 2.7, () => sound.tune('69:.5 72:.5 76:.5 81:1.5', { bpm: 210, voice: 'glass', vol: 0.08 })],
      ],
      shots: seen(tall, [
        { at: 0, turn: -4, pitch: 27, near: 0.12, target: [-1.0, 0.95, 2.5] }, { at: BANG - 0.2, turn: 0, pitch: 25, near: 0.11, target: [-1.1, 1, 2.5] }, { at: IN, turn: -4, pitch: 38, near: 0.2, target: [-0.5, 0.8, 2.6] },
        ...follow((t) => at(t), IN + 0.5, 6.8, (t) => ({ turn: -6, pitch: lerp(38, 44, part(t, IN, 6.8)), near: lerp(0.2, 0.3, part(t, IN, 6.8)), off: [0.4, 0, -0.3] })),
        { at: 8.2, turn: -6, pitch: 47, near: 0.36, high: 0.27, target: WIDE }, { at: DONE, turn: -6, pitch: 47, near: 0.36, high: 0.27, target: WIDE }, { at: POT2 - 0.1, turn: -2, pitch: 32, near: 0.16, target: [-1.2, 0.95, 2.9] }, { at: POT2 + 0.35, turn: -3, pitch: 35, near: 0.18, target: [-1.4, 1.1, 3.3] }, { at: POT2 + 2, turn: -6, pitch: 47, near: 0.36, high: 0.3, target: WIDE }, { at: END, turn: -6, pitch: 46, near: 0.37, high: 0.3, target: WIDE },
      ]),
      light: (t) => ({ night: 0.42 * hold(t, 0, 0.8, END - 0.9, END), sky: ['#1d2a56', '#4f8f86'], sun: '#b7d8e8', much: 0.85 * hold(t, 0, 0.8, END - 0.9, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.5, END - 0.12, END); brew.uniforms.far.value = t > IN - 0.1 ? 0.4 + 7.5 * part(t, IN - 0.1, IN + 2.2) : 0
        camp.forEach(({ g, cook, pot, fire, spoon }, i) => {
          const at0 = i ? POT2 : BANG, bang = t > at0, rage = hold(t, at0 - 1.1, at0 - 0.1, at0, at0 + 0.1), stir = t * 5 + i * 2; g.visible = t > 0
          pot.position.y = 0.2 + 0.03 * Math.abs(Math.sin(t * 31)) * rage; pot.rotation.z = 0.12 * Math.sin(t * 37) * rage + (i ? 0 : 0.5 * boing(t, at0, 9, 1.6)); pot.rotation.x = i ? 0.3 * boing(t, POT2, 14, 3) : -0.3 * ramp(t, BANG, BANG + 0.3)
          fire.forEach((f, k) => { f.scale.y = 0.75 + 0.45 * Math.abs(Math.sin(t * 9 + k * 2)) + 0.8 * rage })
          const busy = i ? t < POT2 - 1 : t < BANG - 0.6; spoon.visible = !bang; spoon.rotation.set(busy ? 0.18 * Math.sin(stir) : 0, 0, busy ? 0.22 * Math.cos(stir) : 0)
          // Afraid first, then proud: the back of the head is all we see of them while the thing writes.
          const jump = 0.35 * hop(t, at0, at0 + 0.45), look = i ? hold(t, BANG + 0.3, BANG + 0.7, POT2 - 1.1, POT2 - 0.8) + ramp(t, POT2 + 0.6, POT2 + 1) : ramp(t, BANG + 0.5, BANG + 1), follow = Math.atan2(at(t, p).x - g.position.x, p.z - g.position.z), dance = hold(t, POT2 + 2, POT2 + 2.3, END, END + 1)
          cook.position.y = jump + 0.14 * dance * Math.abs(Math.sin(t * 7 + i)); cook.rotation.y = look * ((t < DONE ? (follow < -1.6 ? follow + TAU : follow) : -0.2) - SIDE[i]); cook.rotation.z = 0.12 * dance * Math.sin(t * 7)
          cook.head.rotation.x = 0.35 * (1 - Math.min(1, look)) * (busy ? 1 : 0.4); cook.head.position.y = 0.6 - 0.09 * hold(t, at0, at0 + 0.1, at0 + 0.5, at0 + 0.9)
          cook.arms.forEach((a, k) => { a.rotation.x = busy ? -1.25 + 0.12 * Math.sin(stir + k) : -2.7 * (hold(t, at0, at0 + 0.12, at0 + 0.8, at0 + 1.1) + dance) - 0.3 })
        })
        for (let i = 0; i < bubbles.n; i++) {
          const k = (t * (0.5 + 0.4 * dice(i, 1)) + dice(i, 2)) % 1
          if (i < 14) { const c = camp[i % 2], a = i * 2.4; p.copy(c.at).add(V(Math.cos(a) * 0.18, -0.02 + 0.22 * k, Math.sin(a) * 0.14)); bubbles.put(i, p, q.identity(), t < (i % 2 ? END : BANG) ? 0.9 * Math.sin(k * Math.PI) : 0) } else { p.set(-1.5 + 2.2 * dice(i, 4), WET, 1.15 + 0.9 * dice(i, 5)); if (i % 3 === 0) p.set(-0.1 + 0.25 * dice(i, 4), WET, 2.8 + 3.2 * dice(i, 5)); bubbles.put(i, p, q.identity(), t > IN && field.near(p.x, p.z, 0.01) ? 0.9 * Math.sin(k * Math.PI) : 0) }
        } bubbles.send()
        for (let i = 0; i < smoke.n; i++) { const two = i % 2, a0 = (two ? POT2 : BANG) + 0.02 * i, k = part(t, a0, a0 + 1.7), a = i * 2.4; p.copy(camp[two].at).add(V(Math.cos(a) * 0.7 * k ** 0.5, 0.1 + 1.6 * k, Math.sin(a) * 0.7 * k ** 0.5)); smoke.put(i, p, q.identity(), k > 0 && k < 1 ? (0.4 + 1.1 * k) * (1 - k) * (two ? 0.8 : 1.3) : 0) } smoke.send()

        // ---------- out of the pot, into the lake, along the letters ----------
        const d = far(t), fly = part(t, BANG, IN); beast.visible = t > BANG && t < END; tail.visible = t > BANG && t < IN + 0.05; body.shown(t > NAME ? d - FAR : -1)
        if (t < IN) { arch(POT, first, fly, 1.5, p); arch(POT, first, Math.min(1, fly + 0.03), 1.5, w); way.subVectors(w, p); if (way.lengthSq() < 1e-8) way.set(0, -1, -0.4); beast.position.copy(p); steer(beast.quaternion, way); tail.position.copy(p); tail.quaternion.copy(beast.quaternion); beast.scale.setScalar(1 + 0.2 * fly); tail.scale.set(1, 1, 1) }
        else if (t < DONE) { road(d, p); road(Math.min(FAR + line.long, d + 0.07), w); way.subVectors(w, p); way.y *= 0.5; if (way.lengthSq() < 1e-7) way.set(1, 0, 0); beast.position.copy(p); beast.position.y += 0.05 + 0.03 * Math.sin(t * 9); steer(beast.quaternion, way); beast.scale.setScalar(lerp(1.05, 1.45, part(t, IN, NAME))) }
        else { const up = ramp(t, DONE, DONE + 0.5); beast.position.copy(fin); beast.position.y += 0.17 + 0.2 * up; const look = lerp(0.9, -1.55, up) + 0.9 * hold(t, DONE + 0.5, DONE + 0.9, POT2 + 2, POT2 + 2.3) * -1; q.setFromEuler(e.set(0, look, 0.1 * Math.sin(t * 2))); beast.quaternion.copy(q); beast.scale.setScalar(1.45 + 0.1 * up) }
        for (let i = 0; i < rings.n; i++) { const o = d - i * 0.11, grown = Math.min(1, wade(t) / 6), on = t > IN && o > 0 && o < FAR + 0.05 && i < 14 + 26 * grown; if (on) { road(o, p); p.y += 0.09 * Math.max(-0.4, Math.sin(o * 5.5)) } rings.put(i, p, q.identity(), on ? (0.75 + 0.35 * grown) * (1 - 0.6 * (i / rings.n) ** 2) : 0) } rings.send()
        fins.forEach(({ at, turn, d: from }, i) => { const on = pop(part(d - FAR, from, from + 0.25)) * (t > NAME ? 1.25 : 0); p.copy(at); p.y += 0.02 * Math.sin(from * 9 - t * 6); back.put(i, p, q.setFromEuler(e.set(0, turn, 0)), on * (0.85 + 0.3 * Math.sin(from * 9 - t * 6))) }); back.send()
        small.forEach(({ g, h, home, go }, i) => { const k = part(t, go, go + FLY); g.visible = k > 0 && t < END; if (!g.visible) return; arch(camp[1].at, home, k, 3.2, g.position); g.position.y += k >= 1 ? 0.02 * Math.sin(t * 3 + i * 2) + 0.12 * hop(t, POT2 + 2.4 + i * 0.12, POT2 + 2.6 + i * 0.12) : 0; g.rotation.set(0, (1 - k) * 9, 0); g.scale.setScalar(S * 0.74 * (0.6 + 0.4 * k)); h.head.rotation.z = 0.12 * Math.sin(t * 4 + i) * (k >= 1 ? 1 : 0) })
      },
    }
  },
})

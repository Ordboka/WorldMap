import * as T from 'three'
import { boing, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould } from '@/engine/stagecraft'
import { man } from '../sights'
import { UP, V, floor, hush, nameOn, repaint } from '../stage'

export const title = 'That was not a stone'

const FUR = '#5e3d28', DARK = '#3d271b', PALE = '#7a5236'
/** A bison that looks along +z, about 1 long and mostly shoulders. Its head hangs from `head`, its legs from `legs`. */
function bison(kit: Kit, p: T.Object3D, live = true, stride = 0) {
  const g = live ? kit.live(p) : kit.group(p), part2 = (x = 0, y = 0, z = 0) => (live ? kit.live(g, x, y, z) : kit.group(g, x, y, z))
  kit.ball(g, FUR, 0.24, 0, 0.47, 0.12, 0.27, 0.3); kit.ball(g, PALE, 0.19, 0, 0.62, 0.1, 0.17, 0.22); kit.ball(g, FUR, 0.2, 0, 0.44, -0.25, 0.21, 0.3)
  const legs = [[-0.1, 0.18], [0.1, 0.18], [-0.1, -0.36], [0.1, -0.36]].map(([x, z], i) => { const l = part2(x, 0.36, z); kit.disk(l, DARK, 0.045, 0.37, 0, -0.36, 0, 0.075, 7); if (!live) l.rotation.x = stride * (i % 3 ? 1 : -1); return l })
  const tail = part2(0, 0.52, -0.53); kit.rod(tail, DARK, [0, 0, 0], [0, -0.26, -0.05], 0.014); kit.ball(tail, DARK, 0.035, 0, -0.29, -0.055, 0.05)
  const head = part2(0, 0.46, 0.36); kit.ball(head, DARK, 0.15, 0, 0.02, 0, 0.17, 0.15); kit.ball(head, FUR, 0.11, 0, -0.05, 0.11, 0.11, 0.13); kit.ball(head, '#2a1c16', 0.07, 0, -0.09, 0.2, 0.055, 0.045); kit.cone(head, DARK, 0.07, 0.17, 0, -0.1, 0.04, 7).rotation.x = Math.PI
  for (const s of [-1, 1]) { kit.ball(head, '#f3ead8', 0.021, s * 0.095, 0.03, 0.115); kit.ball(head, '#17110f', 0.014, s * 0.099, 0.032, 0.131); kit.tube(head, '#e8dcc4', [[s * 0.12, 0.09, 0], [s * 0.2, 0.11, 0.01], [s * 0.21, 0.2, 0.02], [s * 0.17, 0.24, 0.03]], 0.02) }
  return { g, head, legs, tail }
}

export default defineFinale({
  text: 'Bison live in the woods at Eriksberg. They are the heaviest land animals in Europe, up to 900 kilos, and move surprisingly quietly. A hundred years ago there were none left in the wild, and only 56 in captivity. Now they roam free again in countries such as Poland.',
  source: 'https://eriksberg.se/en/animals-and-flora/',

  // Somebody sits down on a stone in the great forest to count bison, and looks the wrong way. Behind his back a whole herd walks the name into the trees, on tiptoe. The last bit is missing, because he is sitting on it.
  show(stage) {
    const { kit, root, sound } = stage; hush(stage, true)
    const GO = 3.0, DONE = 9.5, NEAR = 10.2, STIR = 12.0, RISE = 12.7, WALK = 13.9, THERE = 15.6, END = 19, M = 0.66
    // Eight pens at once, one for each letter, all at the same speed. The bar of the last E is another matter.
    const BAR = 20, begin: number[] = [], ends: number[] = [], routes: { from: number; long: number; a: T.Vector2; b: T.Vector2; s: number }[][] = []
    const name = nameOn(stage, { at: [1.1, -5.3], wide: 11.7, deep: 1.46, begin(strokes) {
      strokes.forEach((s, i) => { const l = s.letter, r = (routes[l] ??= []), a = s.at(0); if (l === 7 && i === strokes.length - 1) { begin.push(BAR); return } if (r.length) { const b = strokes[i - 1].at(1), d = a.distanceTo(b); r.push({ from: ends[l], long: d, a: b, b: a, s: -1 }); ends[l] += d } else ends[l] = 0; begin.push(ends[l]); r.push({ from: ends[l], long: s.long, a, b: s.at(1), s: i }); ends[l] += s.long })
      return begin
    } }), FAR = Math.max(...ends), strokes = name.strokes
    const spot = (l: number, d: number, out = V()) => { const r = routes[l], x = Math.min(ends[l], Math.max(0, d)), e = r[Math.max(0, r.findLastIndex((q) => q.from <= x))], k = Math.min(1, (x - e.from) / e.long), p = e.s < 0 ? e.a.clone().lerp(e.b, k) : strokes[e.s].at(k); return name.put(p.x, p.y, 0, out) }
    const penOf = (t: number) => FAR * part(t, GO, DONE), when = (d: number) => (d >= BAR ? WALK + ((d - BAR) / strokes.at(-1)!.long) * (THERE - WALK) : GO + (d / FAR) * (DONE - GO))
    const bar = strokes.at(-1)!, B0 = bar.at(0), B1 = bar.at(1), ROCK = name.put(B0.x + 0.05, B0.y), STOP = name.put(B1.x + 0.05, B1.y)

    // ---------- the forest. Whatever a bison walks into leans over, and is not there any more ----------
    const u = repaint(stage, 'bison', { ink: name.map, pen: { value: 0 } }, {
      shape: `if(kind==1.&&when>=0.){float k=smoothstep(when,when+.45,clock),h=max(0.,w.y-home.w),s=fract(home.x*7.3)>.5?1.:-1.;w.x+=s*h*k*.9;w.z-=h*k*.25;w.y-=h*k*.8;}`,
      map: `if(kind==0.){${name.glsl('ink')}float gone=pen-I.g,e=.082+.02*(n-.5);if(gone>0.){float k=(1.-smoothstep(e-.012,e+.012,I.r))*smoothstep(0.,.12,gone);c=mix(c,mix(vec3(.76,.6,.33),vec3(.6,.43,.2),smoothstep(.55,.75,nn(w.xz*16.))),k);c=mix(c,vec3(.09,.16,.05),(1.-smoothstep(e,e+.05,I.r))*(1.-k)*.6);}}`,
      when: (x, z, house) => { const b = name.blocks(x, z, 0.3); return b && !house ? when(b.pen) + 0.85 : -1 },
    }, (x, z, house) => { if (x > ROCK.x - (house ? 1.3 : 0.75) && x < ROCK.x + 1.5 && z > ROCK.z - (house ? 1.5 : 0.35) && z < ROCK.z + 1.9) return 0; const b = name.blocks(x, z, house ? 0.46 : 0.3); return b ? when(b.pen) + (house ? 0.6 : 1.2) : -1 }, 0.5)

    // ---------- the herd: one for each letter with a calf behind it, and a few who only want to see his face ----------
    const herds = [-0.38, 0.38, 0].map((s) => crowd(root, mould((g) => void bison(kit, g, false, s)), 22)), SIZE = 0.62, extras = [[-0.95, -0.52, 0.55], [-0.5, -0.78, 0.66], [0.02, -0.66, 0.6], [0.55, -0.76, 0.68], [1.02, -0.5, 0.56]].map(([x, z, s], i) => ({ to: V(ROCK.x + x, 0, ROCK.z + z), from: V(ROCK.x + x * 1.6 + 0.3, 0, ROCK.z + z - 1.7), s, i }))
    // The stone. Moss has grown on it.
    const big = bison(kit, root), BIG = 0.98; kit.ball(big.g, '#7fa04a', 0.13, -0.05, 0.75, 0.0, 0.05, 0.15); kit.ball(big.g, '#93b558', 0.08, 0.09, 0.72, -0.12, 0.05, 0.1)
    const him = man(kit, root, '#6f7d48', { trousers: '#4f4a38', hat: '#8a8a5a', hair: '#b5763a' }, M), glasses = kit.live(him.d, 0, 0.44, 0.12); for (const s of [-1, 1]) kit.disk(glasses, '#26262c', 0.03, 0.11, s * 0.036, 0, 0, 0.042, 10).rotation.x = Math.PI / 2
    const board = kit.live(him.d); kit.box(board, '#8a6a4c', 0.33, 0.3, 0.014); kit.box(board, '#fffdf4', 0.29, 0.26, 0.016, 0, 0.02, 0.002); const nought = kit.live(board, 0, 0.15, 0.014), one = kit.live(board, 0, 0.15, 0.014); { const r = kit.ring(nought, '#c2402f', 0.066, 0.014); r.scale.set(0.75, 1, 0.5); kit.box(one, '#c2402f', 0.03, 0.17, 0.008, 0.01, -0.085, 0); const q = kit.box(one, '#c2402f', 0.03, 0.075, 0.008, -0.018, 0.022, 0); q.rotation.z = -0.8 }
    const flask = kit.group(root, ROCK.x - 0.42, floor(ROCK.x - 0.42, ROCK.z + 0.28), ROCK.z + 0.28); kit.disk(flask, '#c2402f', 0.032, 0.13, 0, 0, 0, 0.032, 12); kit.disk(flask, '#e8e4d8', 0.03, 0.035, 0, 0.13, 0, 0.026, 12)

    const q = new T.Quaternion(), p = V(), v = V(), w = V(), none = V(0, -5, 0), step = (i: number, t: number) => (Math.floor(t * 5.5 + i * 0.37) % 2 ? 0 : 1), mid: [number, number, number] = [1.1, 0.3, -4.7], close: [number, number, number] = [ROCK.x + 0.05, ROCK.y + 0.5, ROCK.z]
    return {
      seconds: END,
      cues: [
        ...[0, 1, 2].map((i): Cue => [0.4 + i * 0.35, () => sound.tune(['76:.5 79:.5', '76:.5 81:.5', '79:1'][i], { bpm: 260, voice: 'glass', vol: 0.045 })]), ...beat(1.1, 0.24, 4, (i) => sound.note([38, 41][i % 2], { voice: 'wood', dur: 0.1, vol: 0.12 })), [2.05, () => sound.note(33, { voice: 'wood', dur: 0.3, vol: 0.14 })],
        // On tiptoe, but there are a lot of them.
        ...beat(GO, 0.25, 26, (i) => { sound.note([38, 45, 41, 45, 36, 43, 40, 43][i % 8], { voice: 'wood', dur: 0.12, vol: 0.09 + 0.002 * i }); if (i % 2) sound.note([50, 53, 57, 60, 57, 62, 65, 69][Math.floor(i / 2) % 8] + (i > 15 ? 12 : 0), { voice: 'wood', dur: 0.1, vol: 0.07 }); if (i % 3 === 1) sound.hiss({ from: 1900, to: 700, dur: 0.16, vol: 0.035 }) }), chord(sound, DONE, [50, 57, 62, 65], { dur: 1, vol: 0.025 }),
        [NEAR + 0.9, () => sound.tune('62:1 57:2', { bpm: 170, voice: 'wood', vol: 0.12 })], [STIR, () => sound.glide(52, 66, { dur: 0.4, vol: 0.16, type: 'triangle' })], [STIR + 0.35, () => sound.note(84, { voice: 'glass', dur: 0.3, vol: 0.06 })], [RISE, () => { sound.glide(48, 92, { dur: 1, vol: 0.2, type: 'triangle' }); sound.hiss({ from: 300, to: 900, dur: 0.9, vol: 0.12 }) }], [RISE + 0.15, () => sound.glide(420, 900, { dur: 0.5, vol: 0.06 })],
        ...beat(WALK, 0.34, 5, (i) => { sound.note([33, 36, 33, 38, 40][i], { voice: 'wood', dur: 0.25, vol: 0.28 }); sound.tune(['62:.5 65:.5', '69:.5 65:.5', '67:.5 71:.5', '74:.5 71:.5', '74:1'][i], { bpm: 176, voice: 'brass', vol: 0.06 }) }), [THERE + 0.3, () => sound.hiss({ from: 3000, to: 4200, dur: 0.16, vol: 0.09 })], [THERE + 0.7, () => sound.tune('74:.5 78:.5 81:.5 86:2', { bpm: 230, voice: 'glass', vol: 0.12 })], chord(sound, THERE + 0.7, [38, 50, 57, 62, 66], { dur: 2.2, vol: 0.04 }), ...beat(17.3, 0.28, 3, (i) => sound.glide(120 - i * 12, 80, { dur: 0.2, vol: 0.07, type: 'triangle' })),
      ],
      shots: [{ at: 0, turn: -8, pitch: 27, near: 0.068, target: close }, { at: 2.6, turn: -6, pitch: 28, near: 0.07, target: close }, { at: 4.6, turn: -2, pitch: 44, near: 0.3, target: [4.4, 0.3, -4.9] }, { at: 6.6, turn: 0, pitch: 49, near: 0.43, target: mid }, { at: DONE - 0.1, turn: 0, pitch: 49, near: 0.42, target: mid }, { at: NEAR + 0.6, turn: 6, pitch: 27, near: 0.078, target: close }, { at: RISE, turn: 6, pitch: 26, near: 0.074, target: close }, { at: WALK - 0.1, turn: 6, pitch: 26, near: 0.082, target: [ROCK.x + 0.1, ROCK.y + 0.6, ROCK.z] }, { at: THERE + 0.1, turn: 4, pitch: 28, near: 0.085, target: [STOP.x, STOP.y + 0.55, STOP.z] }, { at: THERE + 1.0, turn: 3, pitch: 29, near: 0.09, target: [STOP.x - 0.05, STOP.y + 0.55, STOP.z] }, { at: 18.1, turn: 0, pitch: 48, near: 0.42, target: mid }, { at: END, turn: 0, pitch: 48, near: 0.43, target: mid }],
      light: (t) => ({ night: 0, sky: ['#86acd0', '#ffe0b0'], sun: '#ffcf8a', much: 0.8 * hold(t, 0, 0.8, END - 0.6, END) }),
      play(t) {
        u.clock.value = t; u.pen.value = t > WALK ? BAR + bar.long * part(t, WALK, THERE) : penOf(t)

        // ---------- the herd ----------
        const pen = penOf(t); let n = 0
        const put = (at: T.Vector3, yaw: number, size: number, going: boolean, i: number) => { const s = going ? step(i, t) : 2, y = floor(at.x, at.z) + (going ? 0.018 * Math.abs(Math.sin(t * 17 + i)) : 0); w.copy(at).setY(y); q.setFromAxisAngle(UP, yaw); herds.forEach((h, k) => h.put(n, k === s ? w : none, q, k === s ? size : 0)); n++ }
        for (let l = 0; l < 8; l++) for (const calf of [0, 1]) {
          const d = pen - calf * 0.24; let on = t > GO - 0.2, d2 = d
          // The one that will do the last letter has to get past him first, and does not breathe while he looks.
          if (l === 7 && t < GO) { const k = 0.62 * ramp(t, 0.7 + calf * 0.2, 1.9) + 0.38 * ramp(t, 2.5, GO); spot(7, 0, v); p.set(lerp(ROCK.x - 1.5, v.x, k) - calf * 0.4 * (1 - k * 0.6), 0, lerp(ROCK.z - 0.62, v.z, ramp(t, 2.5, GO))); const down = hold(t, 1.95, 2.1, 2.4, 2.55); put(p, Math.PI / 2, (calf ? 0.36 : SIZE) * (1 - 0.0 * down), t > 0.7 && t < 1.95 || t > 2.5, 7 + calf); continue }
          if (d < 0) { d2 = 0; on = on && !calf } const go = d > 0 && d < ends[l]; spot(l, d2, p); spot(l, d2 + 0.08, v); if (d2 + 0.08 > ends[l]) { spot(l, ends[l] - 0.1, v); v.sub(p).negate() } else v.sub(p); const yaw = Math.atan2(v.x, v.z)
          if (calf && d >= ends[l]) spot(l, ends[l] - 0.24, p); put(on ? p : none, yaw, on ? (calf ? 0.36 : SIZE) : 0, go, l * 2 + calf)
        }
        extras.forEach((e) => { const k = part(t, DONE - 0.5 + e.i * 0.1, NEAR + 0.75 + e.i * 0.12), bye = 0; p.lerpVectors(e.from, e.to, k + bye); const face = Math.atan2(ROCK.x - e.to.x, ROCK.z + 1.6 - e.to.z); put(p, k < 1 ? Math.atan2(e.to.x - e.from.x, e.to.z - e.from.z) : face, k > 0 ? e.s * Math.min(1, k * 6) : 0, k > 0 && k < 1, 20 + e.i) }); herds.forEach((h) => { for (let i = n; i < 22; i++) h.put(i, none, q, 0); h.send() })

        // ---------- the stone ----------
        const up = ramp(t, RISE, RISE + 0.95), go = part(t, WALK, THERE), walking = go > 0 && go < 1, y0 = floor(ROCK.x, ROCK.z), stir = boing(t, STIR, 18, 3.5); p.lerpVectors(ROCK, STOP, go); big.g.position.set(p.x, lerp(y0 - 0.45 * BIG, floor(p.x, p.z), up) + 0.02 * Math.abs(stir) + (walking ? 0.025 * Math.abs(Math.sin(t * 9.2)) : 0) + 0.006 * Math.sin(t * 2.2), p.z)
        big.g.rotation.set(-0.12 * hop(t, RISE, RISE + 0.6), lerp(1.25, Math.PI / 2, ramp(t, WALK - 0.3, WALK)) - 1.0 * ramp(t, THERE + 0.1, THERE + 0.6), 0.05 * stir + (walking ? 0.03 * Math.sin(t * 9.2) : 0)); big.g.scale.setScalar(BIG)
        big.head.rotation.set(lerp(1.35, 0.05, ramp(t, STIR + 0.1, STIR + 0.6)) + 0.1 * Math.sin(t * 9) * go * (1 - go) * 4, 0.55 * hold(t, RISE + 0.9, RISE + 1.1, WALK - 0.3, WALK - 0.1), 0); big.head.position.y = lerp(0.27, 0.46, ramp(t, STIR, STIR + 0.4)); big.legs.forEach((l, i) => (l.rotation.x = walking ? 0.42 * Math.sin(t * 9.2 + (i % 3 ? Math.PI : 0)) : 0)); big.tail.rotation.x = 0.25 * Math.sin(t * 5) * up

        // ---------- the one who counts ----------
        him.d.visible = true; big.g.updateMatrix(); v.set(0, 0.72, 0.0).applyMatrix4(big.g.matrix); const sway = walking ? 0.07 * Math.sin(t * 9.2) : 0, turn2 = hold(t, 1.95, 2.1, 2.45, 2.6), wob = hold(t, RISE, RISE + 0.1, RISE + 0.9, RISE + 1.3)
        him.d.position.copy(v); him.d.position.y += 0.09 * hop(t, STIR + 0.3, STIR + 0.6); him.d.rotation.set(0, 0.35 * Math.sin(t * 1.4) * (t < GO ? 1 : 0.5) - 2.5 * turn2 + 0.25 * hold(t, WALK, WALK + 0.3, THERE, THERE + 0.4), sway + 0.16 * Math.sin(t * 12) * wob, 'YXZ')
        const tally = hold(t, NEAR + 0.6, NEAR + 0.8, STIR + 0.1, STIR + 0.3), proud = ramp(t, THERE + 0.45, THERE + 0.7), looks = (1 - ramp(t, NEAR + 0.3, NEAR + 0.5)) * (1 - turn2 * 0.6), write = hold(t, THERE, THERE + 0.1, THERE + 0.45, THERE + 0.55)
        glasses.position.set(0, lerp(0.24, 0.44, looks), lerp(0.13, 0.12, looks)); him.arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.set(-2.05 * looks - 1.35 * Math.max(tally, write) - 2.75 * proud - 2.4 * wob - 0.5 * hold(t, WALK, WALK + 0.2, THERE, THERE + 0.1), 0, s * (-0.35 * looks + 0.5 * wob)) })
        glasses.visible = tally < 0.3
        const show = Math.max(tally, write, proud); board.visible = show > 0.05; board.scale.setScalar(Math.max(0.05, show)); board.position.set(0, lerp(0.14, 0.56, proud), lerp(0.33, 0.06, proud)); board.rotation.x = lerp(-0.25, -0.1, proud); nought.visible = t < THERE + 0.3; one.visible = !nought.visible
      },
    }
  },
})

import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { home } from '../../shared'
import { ground } from '../ground'
import { birch, townHall } from '../models'
import { CROWN, ICE, chart, county, floor, hush, lay, local, reach, repaint, thaw, woolly } from '../stage'

export const title = 'A year with a rake'
const AT: [number, number] = [5.2, 0.8], WIDE = 15.4, YAW = -35

export default defineFinale({
  text: 'Where a forest has burnt, the silver birch is one of the first trees to come up again, all by itself. So the people of Umeå, after their fire, chose the right tree. In early autumn it turns yellow, and then somebody has to find the rake.',
  source: 'https://en.wikipedia.org/wiki/Betula_pendula',

  // A gardener in Umeå plants one birch. The snow goes, and birches come up by themselves, out of the town, and then the whole forest at once, and it is the name. Autumn runs through every birch in the county. He rakes the first leaves into a neat little heap. One leaf is missing. It lands on his nose.
  show(stage) {
    const { kit, root, sound, sparks, doors, target } = stage, land = ground(), U = land.spot('umea')
    const PLANT = 1.7, DONE = 5.2, GOLD = 6.1, RAKE = 8.5, NOSE = 11.1, SNEEZE = 11.95, END = 16.9, UP = SNEEZE + 2.3
    hush(stage); for (const d of doors) away(root, d.group); away(root, target('vindel'))
    const name = onLand(stage, 'VÄSTERBOTTEN', floor, { at: AT, wide: WIDE, yaw: YAW }), RAD = (YAW * Math.PI) / 180, FIRST = V(U.x + 0.1, U.y, U.z + 0.66), HEAP = V(U.x - 0.5, U.y + 0.01, U.z + 0.72)

    // ---------- the first birch, those that follow it out of the town, and those that are the name ----------
    const trail = lay([[U.x + 0.3, U.z - 0.75], [U.x + 0.35, U.z - 1.7], [U.x + 0.9, U.z - 2.5], [11.6, 5.45]], floor, 0.19), far = (x: number, z: number) => Math.hypot(x - U.x, z - U.z)
    const streets: [number, number][] = [[-0.62, -0.5], [-0.62, -0.2], [-0.62, 0.1], [0.62, -0.5], [0.62, -0.2], [0.62, 0.1], [0.5, 0.62], [0.85, 0.5]]
    const spots = [{ p: FIRST, at: 1.05 }, ...streets.map(([x, z], i) => ({ p: V(U.x + x, U.y, U.z + z), at: 2 + 0.05 * i })), ...trail.flatMap((p, i) => [-1, 1].map((s) => ({ p: V(p.x + s * 0.13, 0, p.z + 0.05 * s), at: 2.3 + 0.055 * i }))), ...dots(name.strokes, 0.13).map((d) => ({ p: name.put(d.x, d.y), at: 3.7 + 0.4 * dice(d.x * 9, d.y) }))].filter(({ p }, i) => i < 9 || (land.clear(p.x, p.z) > 0.02 && !land.near(p.x, p.z, 0.03))), trees = spots.map(({ p, at }, i) => ({ p: p.clone().setY(i < 9 ? U.y : floor(p.x, p.z)), at, i, d: far(p.x, p.z) }))

    // ---------- a year on the real ground ----------
    const map = county(stage), clock = { value: 0 }, melt = { value: 0 }, gold = { value: 0 }, drop = { value: 0 }, ours = { value: chart((x, z) => (land.own(x, z) ? 1 : 0)) }, close = reach(trees.map((o): [number, number, number] => [o.p.x, o.p.z, o.at - 0.25]), 0.8), own = new Map<string, [number, number]>(), h = map.map.geometry.attributes.home
    for (let v = 0; v < h.count; v++) if (h.getZ(v) === CROWN) own.set(`${h.getX(v)},${h.getY(v)}`, [h.getX(v), h.getY(v)])
    const near = reach([...own.values()].map(([x, z]): [number, number, number] => [x, z, 0]), 0.7), litter = { value: chart((x, z) => (close(x, z).far < 0.55 ? 0 : 1 - near(x, z).far / 0.6)) }, sea = `distance(w.xz,vec2(${U.x.toFixed(2)},${U.z.toFixed(2)}))`
    repaint(stage, map, clock, { melt, gold, drop, ours, litter }, {
      gone: map.aside((x, z, kind) => { if (Math.hypot(x - U.x, z - U.z) < 1.2) return 0; if (kind === ICE) return 0.6 + 0.05 * far(x, z); const { far: f, at } = close(x, z), low = close(x + 0.34 * Math.sin(-RAD), z - 0.34 * Math.cos(RAD)); return f < 0.36 ? at : low.far < 0.2 ? low.at : -1 }),
      head: 'uniform float melt,gold,drop;uniform sampler2D ours,litter;', shape: `if(home.z>6.5){float f=smoothstep(0.,.9,drop-distance(home.xy,vec2(${U.x.toFixed(2)},${U.z.toFixed(2)})));transformed.xz=mix(position.xz,home.xy,f);transformed.y-=.12*f;}`,
      color: `float d=${sea};if(kind==7.){float t=hh(floor(vHome.xy*31.));vec3 g=mix(vec3(.16,.42,.06),vec3(.30,.55,.10),t),a=mix(vec3(1.,.50,.02),vec3(1.,.68,.08),t);c=mix(was,mix(g,a,smoothstep(0.,2.,gold-d+1.5*t)),smoothstep(0.,1.2,melt-d));}
        else if(kind!=0.||texture2D(ours,w.xz/40.+.5).r>.5){c=mix(was,bare(was,kind,w),smoothstep(0.,1.5,melt-d));if(kind==0.){c=mix(c,c*vec3(1.35,.98,.6),.8*smoothstep(0.,4.,gold-d));vec2 g=w.xz*13.,o=fract(g)-.5;c=mix(c,mix(vec3(1.,.5,.02),vec3(1.,.72,.1),hh(floor(g))),smoothstep(0.,.9,drop-d-.5)*step(.62,texture2D(litter,w.xz/40.+.5).r)*step(hh(floor(g)+3.),.55)*step(length(o),.42));}}`,
    }); const melts = thaw(stage, ['yes', 'cheese', 'ropeway'], melt, U)

    const N = trees.length, H = 0.52, wood = crowd(root, mould((g) => { birch(kit, g, 0, 0, 1, 0, 0, false).rotation.y = 0 }), N), crowns = crowd(root, mould((g) => { for (const [u, v, w, r] of [[0, 0.74, 0, 0.21], [0.13, 0.6, 0.06, 0.15], [-0.13, 0.62, -0.05, 0.15], [0.02, 0.6, -0.13, 0.12], [-0.02, 0.58, 0.13, 0.13], [0.01, 0.95, 0, 0.12]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), '#ffffff', u, v, w).scale.y = 1.15 }), N); wood.mesh.castShadow = crowns.mesh.castShadow = true
    const PER = 16, leaves = crowd(root, new T.CircleGeometry(0.058, 5).rotateX(-Math.PI / 2).scale(1.35, 1, 0.9), N * PER, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.8 })), GOLDS = ['#ffc928', '#f7b01e', '#ffdc55', '#ee9a22']; for (let i = 0; i < leaves.n; i++) leaves.tint(i, GOLDS[i % 4])

    // ---------- Umeå without its snow, the gardener and a neighbour ----------
    const town = kit.live(root, U.x, U.y, U.z); townHall(kit, town, false).position.set(0, 0, -0.42); for (const [x, z, i] of [[-0.95, -0.42, 0], [-0.98, 0.02, 1], [0.97, -0.42, 2], [1, 0.02, 3]] as const) home(kit, town, 'town', x, z, { w: 0.28, d: 0.3, h: 0.28, wall: ['#f0cf86', '#d98a7a', '#a9c4a0', '#f7efdf'][i], floors: 2, chimney: true, i })
    const S = 0.86, boss = local(kit, root, '#2f6f8f', { trousers: '#4a4238', hair: '#c9c2b6' }), pal = local(kit, root, '#c8553c', { skirt: '#5a3a4a', hair: '#d8a24a' }); boss.g.scale.setScalar(S); pal.g.scale.setScalar(S * 0.95); { const k = woolly(kit, boss.g, '#e2342e', '#ffd23f'); k.position.set(0, 0.47, -0.01) } kit.ball(boss.g, '#efb08c', 0.024, 0, 0.415, 0.093)
    const spade = kit.live(boss.arms[1], 0.02, -0.19, 0.02); spade.rotation.x = 1.15; kit.rod(spade, '#a87b49', [0, 0.14, 0], [0, -0.16, 0], 0.012); kit.box(spade, '#aab4bb', 0.075, 0.1, 0.012, 0, -0.25, 0)
    const rake = kit.live(boss.g, 0.05, 0.24, 0.17); kit.rod(rake, '#a87b49', [0, 0.16, -0.1], [0, -0.22, 0.24], 0.012); kit.box(rake, '#a87b49', 0.22, 0.02, 0.02, 0, -0.22, 0.24); for (let i = 0; i < 7; i++) kit.box(rake, '#a87b49', 0.012, 0.035, 0.012, -0.09 + i * 0.03, -0.245, 0.24)
    const heap = kit.live(root); heap.position.copy(HEAP); for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 0.3 * Math.sqrt(dice(i, 1)), m = kit.mesh(heap, new T.CircleGeometry(0.05, 5).rotateX(-Math.PI / 2), GOLDS[i % 4], Math.cos(a) * r, 0.02 + 0.26 * (1 - r / 0.3) + 0.02 * dice(i, 2), Math.sin(a) * r); m.rotation.set((dice(i, 3) - 0.5) * 1.6, a, (dice(i, 4) - 0.5) * 1.6) } kit.cone(heap, '#e8a622', 0.27, 0.25, 0, 0, 0, 9)
    const one = kit.live(root); { const m = kit.mesh(one, new T.CircleGeometry(0.048, 6).rotateX(-Math.PI / 2), '#ffd23f'); m.scale.x = 1.35; m.material = new T.MeshStandardMaterial({ color: '#ffd23f', side: T.DoubleSide }) ; m.userData.keep = true }
    const mound = kit.live(root); mound.position.copy(HEAP); kit.ball(mound, '#f2ab20', 0.5, 0, 0, 0, 0.42, 0.45); for (let i = 0; i < 260; i++) { const a = i * 2.4, f = Math.sqrt(dice(i, 5)), m = kit.mesh(mound, new T.CircleGeometry(0.075, 5).rotateX(-Math.PI / 2), GOLDS[i % 4], Math.cos(a) * f * 0.52, 0.44 * Math.sqrt(Math.max(0, 1 - f * f)) + 0.012, Math.sin(a) * f * 0.47); m.rotation.set((dice(i, 6) - 0.5) * 1.3, a, (dice(i, 7) - 0.5) * 1.3) }

    const p = V(), w = V(), v = V(), q = new T.Quaternion(), e = new T.Euler(), sz = V(), c = new T.Color(), SPRING = new T.Color('#a8dc4a'), SUMMER = new T.Color('#4fae40'), AUTUMN = new T.Color('#ffb80e'), RED = new T.Color('#f0922a'), BY = V(HEAP.x + 0.46, U.y + 0.01, HEAP.z + 0.12), DIG = V(FIRST.x - 0.24, U.y + 0.01, FIRST.z + 0.04)
    const near1: [number, number, number] = [FIRST.x - 0.15, U.y + 0.24, FIRST.z - 0.1], low: [number, number, number] = [HEAP.x + 0.28, U.y + 0.3, HEAP.z - 0.1], all: [number, number, number] = [5.1, 0.6, 1.6]
    const SEASON: Cue[] = beat(PLANT + 0.5, 0.17, 18, (i) => { sound.note([60, 67, 64, 67, 62, 69, 65, 69, 59, 67, 62, 67, 60, 67, 64, 72, 71, 79][i], { voice: 'wood', dur: 0.18, vol: 0.1 }); sound.note([72, 76, 79, 84, 74, 77, 81, 86, 71, 74, 79, 83, 72, 76, 79, 84, 83, 91][i], { voice: 'glass', dur: 0.5, vol: 0.045 }) })
    return {
      seconds: END,
      cues: [
        ...[0.35, 0.7].map((at): Cue => [at, () => sound.hiss({ from: 700, to: 250, dur: 0.16, vol: 0.16 })]), [1.05, () => { sound.note(55, { voice: 'wood', dur: 0.2, vol: 0.2 }); sparks.burst(FIRST, { n: 12, colors: ['#8a6a4c', '#a98a68'], up: 0.9, speed: 0.6, size: 0.03 }) }], [1.1, () => sound.hiss({ from: 900, to: 2600, dur: 1.6, vol: 0.07 })], ...SEASON, ...beat(DONE, 0.8, 1, () => sound.tune('79:.5 75:1', { bpm: 130, voice: 'glass', vol: 0.09 })),
        [GOLD - 0.1, () => sound.hiss({ from: 400, to: 1300, dur: 1.8, vol: 0.09 })], chord(sound, GOLD, [45, 52, 57, 60, 64], { dur: 2.2, vol: 0.035 }), ...beat(RAKE + 0.3, 0.36, 5, () => sound.hiss({ from: 1500, to: 3200, dur: 0.24, vol: 0.09 })), ...beat(RAKE + 0.3, 0.36, 7, (i) => sound.note([69, 72, 71, 69, 67, 69, 64][i], { voice: 'wood', dur: 0.2, vol: 0.09 })),
        [NOSE - 0.55, () => sound.glide(1100, 420, { dur: 0.6, vol: 0.03 })], [NOSE + 0.15, () => sound.glide(260, 420, { dur: 0.3, vol: 0.06, type: 'triangle' })], [NOSE + 0.5, () => sound.glide(320, 620, { dur: 0.32, vol: 0.08, type: 'triangle' })],
        [SNEEZE, () => { sound.hiss({ from: 3200, to: 500, dur: 0.3, vol: 0.38 }); sound.glide(700, 180, { dur: 0.2, vol: 0.12, type: 'triangle' }) }], [SNEEZE + 0.15, () => sound.hiss({ from: 1800, to: 500, dur: 2, vol: 0.2 })], ...beat(SNEEZE + 0.2, 0.07, 22, (i) => sound.note(98 - i * 2, { voice: 'glass', dur: 0.4, vol: 0.035 })),
        [UP, () => sound.note(76, { voice: 'wood', dur: 0.15, vol: 0.13 })], [UP + 0.3, () => sound.tune('67:.5 72:.5 76:.5 79:.5 76:.5 84:2', { bpm: 250, voice: 'wood', vol: 0.12 })], chord(sound, UP + 0.8, [48, 55, 60, 64, 67], { dur: 1.3 }),
      ],
      shots: [
        { at: 0, turn: 0, pitch: 25, near: 0.085, target: near1 }, { at: PLANT, turn: -2, pitch: 27, near: 0.095, target: near1 }, { at: 3.2, turn: -16, pitch: 38, near: 0.26, target: [U.x - 0.6, 0.5, U.z - 2.2] }, { at: 4.7, turn: YAW + 6, pitch: 47, near: 0.5, target: all }, { at: GOLD + 1.2, turn: YAW + 6, pitch: 47, near: 0.5, target: all },
        { at: RAKE + 0.5, turn: -4, pitch: 25, near: 0.1, target: low }, { at: NOSE - 0.2, turn: 0, pitch: 22, near: 0.075, target: low }, { at: SNEEZE + 0.1, turn: 0, pitch: 22, near: 0.075, target: low }, { at: SNEEZE + 1.1, turn: -14, pitch: 42, near: 0.34, target: [U.x - 2.2, 0.5, U.z - 3] }, { at: UP - 0.15, turn: 0, pitch: 24, near: 0.1, target: low }, { at: UP + 0.75, turn: 0, pitch: 24, near: 0.1, target: low }, { at: END - 1, turn: YAW + 6, pitch: 47, near: 0.5, target: all }, { at: END, turn: YAW + 6, pitch: 47, near: 0.5, target: all },
      ],
      // A clear spring day, and then a yellow afternoon.
      light: (t) => { const warm = ramp(t, GOLD - 0.4, GOLD + 1); return { night: 0, sky: warm > 0.5 ? ['#6f8fc8', '#ffd9a0'] : ['#5fa8e0', '#dff2f4'], sun: warm > 0.5 ? '#ffd08a' : '#fff2d8', much: 0.9 * ramp(t, 1, 2.4) * (1 - ramp(t, END - 0.8, END)) * (1 - 0.8 * hop(t, GOLD - 0.4, GOLD + 1)) } },
      play(t) {
        clock.value = t; melt.value = 34 * part(t, 1, 3.4) ** 1.4; melts(); gold.value = 34 * part(t, GOLD, GOLD + 2.2) ** 1.2; const gust = (d: number) => SNEEZE + 0.1 + d * 0.075; drop.value = Math.max(0, (t - gust(0)) / 0.075)
        trees.forEach(({ p: at, i, at: planted, d }) => {
          const k = part(t, planted, planted + 0.35), green = part(t, Math.max(planted, 1.9) + 0.12, Math.max(planted, 1.9) + 0.6), turned = GOLD + 0.1 + 2 * (d / 34) ** 0.83 + 0.2 * dice(i, 1), yellow = ramp(t, turned, turned + 0.5), blow = gust(d), off = part(t, blow, blow + 0.22)
          const sway = 0.05 * Math.sin(t * 2.2 + at.x * 1.4) * k + 0.22 * hold(t, blow - 0.1, blow + 0.05, blow + 0.1, blow + 0.9) * Math.sin((t - blow) * 16), size = H * (0.9 + 0.2 * dice(i, 2)); q.setFromEuler(e.set(sway * 0.4, dice(i, 3) * 6.28, sway)); wood.put(i, at, q, size * pop(k) * (k > 0 ? 1 : 0) * (1 - 0.3 * off * (i < 9 ? 0 : 1)))
          crowns.put(i, at, q, green > 0 && off < 1 ? sz.set(size, size * (0.3 + 0.7 * pop(green)), size).multiplyScalar(1.08 * pop(green) * (1 - off * off)) : 0); c.copy(SPRING).lerp(SUMMER, ramp(t, planted + 1, planted + 3)).lerp(dice(i, 4) > 0.8 ? RED : AUTUMN, yellow).multiplyScalar(0.92 + 0.16 * dice(i, 5)); crowns.mesh.setColorAt(i, c)
          for (let n = 0; n < PER; n++) {
            const id = i * PER + n, a = dice(id, 1) * 6.283, r = 0.17 * Math.sqrt(dice(id, 2)), early = id % 29 === 0, go = early ? turned + 0.8 + dice(id, 3) * 2 : blow + 0.1 * dice(id, 3), f = part(t, go, go + 1 + 0.6 * dice(id, 4)); if (f <= 0) { leaves.put(id, at, q, 0); continue }
            p.set(at.x + Math.cos(a) * r, 0, at.z + Math.sin(a) * r); const y0 = i < 9 ? U.y : floor(p.x, p.z); p.y = lerp(at.y + size * (0.55 + 0.35 * dice(id, 5)), y0 + 0.014 + 0.004 * n, f * (0.6 + 0.4 * f)); p.x += 0.14 * Math.sin(t * 5 + id) * (1 - f) * Math.min(1, f * 5); q.setFromEuler(e.set(f < 1 ? t * 5 + id : 0.14 * Math.sin(id), id, f < 1 ? t * 4 : 0)); leaves.put(id, p, q, 1)
          }
        }); wood.send(); crowns.send(); leaves.send()
        // He digs, plants, looks after them, and then he rakes.
        { const { g, arms, gape } = boss, dig = Math.sin(t * 17) * hold(t, 0.1, 0.25, 0.85, 0.95), to = ramp(t, RAKE - 0.7, RAKE + 0.1), pull = hold(t, RAKE + 0.15, RAKE + 0.3, NOSE - 1.1, NOSE - 0.9), proud = ramp(t, NOSE - 0.95, NOSE - 0.65), tickle = hold(t, NOSE + 0.1, NOSE + 0.7, SNEEZE - 0.08, SNEEZE), achoo = hold(t, SNEEZE - 0.06, SNEEZE + 0.03, SNEEZE + 0.3, SNEEZE + 0.6), glad = hold(t, 1.6, 1.9, 3, 3.4), under = part(t, SNEEZE + 0.6, SNEEZE + 1.1), dug = part(t, UP, UP + 0.3), step = to > 0 && to < 1
          p.lerpVectors(DIG, BY, to); let turn = lerp(1.35, -Math.PI / 2 - 0.1, to), tilt = 0.12 * Math.max(0, dig) + 0.22 * pull - 0.34 * tickle + 0.5 * achoo; turn = lerp(turn, -0.12, proud); if (to <= 0) turn = lerp(1.35, 2.6, ramp(t, 1.9, 2.4)); spade.visible = t < RAKE - 0.7; rake.visible = t > RAKE - 0.5
          rake.position.set(0.05 + 0.09 * proud, 0.24 + 0.06 * proud, 0.17 - 0.03 * proud + 0.09 * Math.sin((t - RAKE) * 17.4) * pull); rake.rotation.x = 0.73 * proud
          arms.forEach((m, s) => { m.rotation.x = to > 0 ? -1 + 0.25 * Math.sin((t - RAKE) * 17.4) * pull + (s ? 0.1 : 0.8) * proud : -0.95 + 0.3 * dig - (s ? 0 : 1.7) * glad; m.rotation.z = 0 }); gape(0.22 + 0.9 * tickle + 0.5 * achoo + 0.4 * glad)
          p.y += step ? 0.04 * Math.abs(Math.sin(t * 13)) : 0; if (under > 0) { p.copy(HEAP); p.y += lerp(-0.45, 0.17, pop(dug)); turn = -0.05 + 0.35 * Math.sin((t - UP) * 5) * dug; arms[1].rotation.x = -2.7 * dug; arms[1].rotation.z = 0.4 * Math.sin(t * 10) * dug; arms[0].rotation.x = -0.3; rake.visible = false; tilt = 0 }
          g.visible = under <= 0 || dug > 0; g.position.copy(p); g.rotation.set(tilt, turn, 0, 'YXZ') }
        { const { g, arms, gape } = pal, scare = hold(t, SNEEZE, SNEEZE + 0.12, SNEEZE + 1.6, SNEEZE + 2), laugh = hold(t, UP + 0.2, UP + 0.4, END - 0.2, END), clap = hold(t, 1.4, 1.6, 2.6, 2.9), x = lerp(U.x + 0.62, HEAP.x - 0.62, ramp(t, 6.1, 8.1)); g.position.set(x, U.y + 0.01 + 0.07 * Math.abs(Math.sin(t * 9)) * laugh, U.z + 0.86 - 0.2 * ramp(t, 6.1, 8.1)); g.rotation.set(-0.2 * scare, t < 6.1 ? -1 : 1.25 - 0.8 * laugh, 0, 'YXZ'); arms.forEach((m, s) => { m.rotation.x = -0.25 - 1.1 * clap - 2.3 * scare - 2.4 * laugh; m.rotation.z = (s ? 1 : -1) * clap * (-0.32 + 0.4 * Math.abs(Math.sin(t * 13))) }); gape(0.2 + 0.7 * scare + 0.5 * laugh) }
        heap.visible = t > RAKE + 0.3; heap.scale.setScalar(Math.max(0.01, 0.8 * (0.35 + 0.65 * ramp(t, RAKE + 0.3, NOSE - 0.9)))); const full = part(t, SNEEZE + 0.45, SNEEZE + 1.2); mound.visible = full > 0; mound.scale.setScalar(Math.max(0.01, 0.78 * ramp(full, 0, 1))); mound.rotation.y = 0.05 * Math.sin(t * 22) * hold(t, UP - 0.4, UP - 0.2, UP + 0.2, UP + 0.4)
        // One more leaf.
        const f = part(t, NOSE - 1.2, NOSE), blown = part(t, SNEEZE, SNEEZE + 0.5); v.set(0, 0.415, 0.122).multiplyScalar(S).applyEuler(boss.g.rotation).add(boss.g.position); p.copy(v).add(w.set(0.32 * Math.sin(f * 9) * (1 - f), 0.95 * (1 - f), 0.1 * (1 - f))); one.visible = f > 0 && blown < 1; one.position.copy(p).add(w.set(0.3 * blown, 0.5 * hop(blown, 0, 1), 1.2 * blown)); one.quaternion.setFromEuler(e.set(f < 1 ? 0.7 * Math.sin(f * 11) : 0.5 + boss.g.rotation.x, 0.3, (1 - f) * Math.cos(f * 9) + 8 * blown))
      },
    }
  },
})

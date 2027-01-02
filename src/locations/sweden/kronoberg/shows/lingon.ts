import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, mould, onLand, pen } from '@/engine/stagecraft'
import { doll } from '../../shared'
import { ground } from '../ground'
import { FARMED, NAME, PINE, UP, UV, around, chart, dry, folk, from, hush, inTheWay, lie, reachOf, repaint } from '../stage'

export const title = 'Do not tell anybody about this place'
const YAW = -10, WIDE = 12.4

export default defineFinale({
  text: 'Around 1890 Kronoberg exported some 2,600 tonnes of lingonberries a year, enough to fill 438 railway wagons. In Germany they were used to give red wine a better colour. Where exactly they had been picked is another matter. Nobody ever tells you that.',
  source: 'https://www.visitsmaland.se/en/?p=77506',

  // September, and the forest floor in the south is red. Grandmother shows her best place to one friend, and nobody else must know. It is all over the parish in two seconds. The red leaves the forest in buckets, and she finds one berry.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage)
    const PSST = 0.8, OATH = 1.75, SPREAD = 2.4, SET = 4.3, THERE = 9.4, BACK = 12.1, SEE = 13.6, PICK = 14.5, TURN = 15.4, SHH = 16.2, END = 19.3
    const land = ground(), floor = dry(), sheet = onLand(stage, NAME, floor, { at: [-0.4, 6.5], wide: WIDE, yaw: YAW }), { put } = sheet, { aim } = lie(sheet), ry = (YAW * Math.PI) / 180, line = pen(sheet.strokes, 0), reach = reachOf(sheet.strokes, line.starts, (x, y) => put(x, y)), spot = put(0.55, -0.98)
    const wood = (x: number, z: number) => { const d = Math.max(0, Math.hypot((x + 0.4) * 0.72, z - 6)); return { d, much: land.own(x, z) && !land.near(x, z, 0.04) ? 1 - ramp(d, 5.5, 8) : 0 } }, u = { now: { value: 0 }, there: { value: 0 }, red: { value: chart((x, z) => { const { d, much } = wood(x, z), me = 1 - ramp(Math.hypot(x - spot.x, z - spot.z), 0.6, 0.95); return [Math.max(much, me), (SET + 0.6 + 4 * (1 - Math.min(1, d / 8)) - 0.6 * me) / 20, me, 0] }) } }
    repaint(stage, 'lingon', u, (x, z, kind) => (inTheWay(reach, x, z, kind === PINE ? 0.3 : 0.36, 0.45) || Math.hypot(x - spot.x, (z - spot.z - 0.25) * 0.8) < 0.8 ? 0.1 : -1), {
      head: `uniform sampler2D red;uniform float now,there;${UV}${FARMED}float berry(vec2 a){vec2 o=vec2(grain(a+3.),grain(a+17.)),f=fract(a)-.5-(o-.5)*.45;return 1.-smoothstep(.1,.16,dot(f,f)*(1.3-.6*o.x));}`,
      color: `if(home.z==0.){vec4 r=texture2D(red,uvOf(w.xz));float on=there*r.r*max(1.-farmed(w.xz),r.b),left=1.-smoothstep(0.,.9,now-r.g*20.),n=grain(w.xz*21.),m=grain(w.xz*4.3+9.);vec2 a=mat2(.8,.6,-.6,.8)*w.xz;float ball=max(berry(a*19.),max(berry(a.yx*23.+7.),berry(w.xz*16.+3.)));c=mix(c,mix(vec3(.045,.13,.04),vec3(.09,.22,.05),n),on*.75);c=mix(c,mix(vec3(.72,.02,.03),vec3(.95,.07,.05),grain(a*19.)),on*left*ball*(.75+.25*m));}`,
    })

    // ---------- one bucket for each hand, and a house for everybody to come from ----------
    const TILT = new T.Euler(-0.75, ry, 0, 'YXZ'), p = V(), a3 = V(), q = new T.Quaternion(), pails = dots(sheet.strokes, 0.135).map((d) => ({ d, p: put(d.x, d.y) })), homes = [...land.homes].filter((h) => reach(h.x, h.z).far > 0.4 && Math.hypot(h.x + 0.4, h.z - 6) < 11), n = Math.ceil(pails.length / 2)
    const pickers = Array.from({ length: n }, (_, i) => {
      const a = pails[i * 2], b = pails[Math.min(pails.length - 1, i * 2 + 1)], close = homes.map((h) => ({ h, d: Math.hypot(h.x - a.p.x, h.z - a.p.z) })).sort((s, t) => s.d - t.d), { h, d } = close[Math.min(close.length - 1, 4 + Math.floor(dice(i, 1) ** 1.6 * 34))], door = V(h.x + 0.24 * Math.sin(h.turn), 0, h.z + 0.24 * Math.cos(h.turn)), mid = a.p.clone().add(b.p).multiplyScalar(0.5), out = V(-Math.sin(a.d.turn), 0, -Math.cos(a.d.turn)).applyAxisAngle(UP, ry), side = dice(i, 2) > 0.5 ? 1 : -1
      const wait = mid.clone().addScaledVector(out, side * 0.27), go = SET + 1.5 * dice(i, 3), to = Math.min(THERE, go + 1.3 + d * 0.42); return { a: a.p, b: b.p, door, mid, wait, go, to, kind: i % 5, big: 0.6 + 0.12 * dice(i, 4), via: around(door, mid, i) }
    })
    // Dressed so that nobody sees them in a forest.
    const LOOKS: Parameters<typeof doll>[3][] = [{ hat: '#4a5a34', trousers: '#4a4438' }, { skirt: '#3f4f3a', scarf: '#c9b98a' }, { hair: '#c9c5bd', trousers: '#3b4438' }, { skirt: '#5a4a38', scarf: '#8fa06a' }, { hat: '#6a5a3a', trousers: '#3f4a40' }], CROWD = ['#5f7a45', '#7a6a42', '#4f6a4a', '#6f7a4a', '#556048'].map((c, k) => crowd(root, mould((g) => { doll(kit, g, c, LOOKS[k]); for (const s of [-1, 1]) kit.rod(g, c, [s * 0.085, 0.32, 0], [s * 0.13, 0.17, 0.01], 0.028) }), n))
    const pail = mould((g) => { kit.lathe(g, '#f3efe4', [[0, 0], [0.075, 0], [0.105, 0.12], [0.11, 0.125], [0.098, 0.125], [0.09, 0.1]], 0, 0, 0, 14); kit.ball(g, '#c80f1c', 0.1, 0, 0.115, 0, 0.055, 0.1); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.085 * Math.sqrt(i / 16); kit.ball(g, i % 3 ? '#e8202c' : '#ff4a3c', 0.022, Math.cos(a) * r, 0.165 - r * r * 4, Math.sin(a) * r) } }), buckets = crowd(root, pail, pails.length); buckets.mesh.castShadow = true

    // ---------- the secret, and how fast it gets about ----------
    const gran = folk(kit, root, '#5a6f9a', { skirt: '#3a4260', scarf: '#f4efe3' }, 0.92), friend = folk(kit, root, '#c98a3f', { skirt: '#6a4a3a', scarf: '#e8b84a', hair: '#d9b25a' }, 0.9), basket = kit.live(root); kit.lathe(basket, '#b98a50', [[0, 0], [0.07, 0], [0.1, 0.09], [0.085, 0.09], [0.06, 0.02]], 0, 0, 0, 14); const handle = kit.ring(basket, '#9a6f3c', 0.09, 0.01, 0, 0.09, 0); void handle
    const talk = crowd(root, mould((g) => { kit.ball(g, '#fffdf6', 0.2, 0, 0.3, 0, 0.15, 0.05); const c = kit.cone(g, '#fffdf6', 0.06, 0.16, -0.05, 0.1, 0, 8); c.rotation.x = Math.PI; c.position.y = 0.24; for (const [x, y] of [[-0.07, 0.29], [0.02, 0.33], [0.07, 0.27]]) kit.ball(g, '#d8142a', 0.042, x, y, 0.05) }), homes.length), told = homes.map((h, i) => ({ h, at: SPREAD + 0.1 + 0.2 * Math.hypot(h.x - spot.x, h.z - spot.z) + 0.25 * dice(i, 9) }))
    const last = kit.live(root); kit.ball(last, '#ee1626', 0.05, 0, 0.05, 0); kit.ball(last, '#ffb0a8', 0.013, 0.015, 0.082, 0.035); const twig = kit.live(root); for (let i = 0; i < 5; i++) kit.ball(twig, ['#2f7a3a', '#4a9a48'][i % 2], 0.045, Math.cos(i * 1.3) * 0.07, 0.03, Math.sin(i * 1.3) * 0.07 - 0.03, 0.012, 0.028)
    const G0 = V(spot.x - 0.1, 0, spot.z), F0 = V(spot.x + 0.26, 0, spot.z - 0.03), B0 = V(spot.x + 0.12, 0, spot.z + 0.2), HUT = V(spot.x + 1.5, 0, spot.z + 0.1), at = (v: T.Vector3) => v.setY(floor(v.x, v.z)); [G0, F0, B0, HUT].forEach(at); last.position.copy(B0); twig.position.copy(B0)
    const mid = aim(0, 0.5), here: [number, number, number] = [spot.x + 0.06, spot.y + 0.24, spot.z], T0 = from(YAW)
    return {
      seconds: END,
      cues: [
        [0.1, () => sound.hiss({ from: 900, to: 1300, dur: 1, vol: 0.04 })], ...[0, 0.24, 0.42].map((d): Cue => [PSST + d, () => sound.hiss({ from: 4200, to: 6200, dur: 0.14, vol: 0.09 })]), [OATH, () => sound.tune('64:.4 60:.7', { bpm: 190, voice: 'wood', vol: 0.13 })],
        ...beat(SPREAD + 0.15, 0.085, 26, (i) => { sound.hiss({ from: 3600 + (i % 5) * 500, to: 6000, dur: 0.07, vol: 0.05 }); sound.note([76, 79, 74, 81, 83, 78][i % 6] + Math.floor(i / 9) * 2, { voice: 'wood', dur: 0.05, vol: 0.06 }) }),
        // On tiptoe, all of them.
        ...beat(SET + 0.1, 0.235, 22, (i) => { sound.note([45, 52, 48, 52, 44, 52, 47, 52][i % 8], { voice: 'wood', dur: 0.09, vol: 0.13 }); if (i % 4 === 0) sound.note([69, 72, 71, 76, 74, 77][(i / 4) % 6], { voice: 'glass', dur: 0.5, vol: 0.06 }) }), ...beat(6.2, 0.11, 30, (i) => sound.note(50 + ((i * 5) % 9), { voice: 'wood', dur: 0.05, vol: 0.07 })), [THERE + 0.2, () => sound.tune('69:.5 72:.5 76:.5 81:2', { bpm: 220, voice: 'glass', vol: 0.09 })],
        ...beat(BACK, 0.24, 5, (i) => sound.note(i % 2 ? 55 : 57, { voice: 'wood', dur: 0.05, vol: 0.09 })), [SEE, () => sound.glide(520, 210, { dur: 0.6, type: 'triangle', vol: 0.08 })], [PICK + 0.2, () => { sound.note(88, { voice: 'glass', dur: 0.6, vol: 0.13 }); sparks.burst(B0.clone().setY(B0.y + 0.1), { n: 6, colors: ['#4a9a48', '#2f7a3a'], up: 0.7, speed: 0.5, size: 0.02 }) }],
        [TURN + 0.25, () => sound.tune('60:.3 72:.5', { bpm: 200, voice: 'brass', vol: 0.05 })], [SHH, () => { sound.hiss({ from: 5200, to: 3600, dur: 0.9, vol: 0.16 }); perform('cake') }], [SHH + 1.1, () => sound.tune('69:.5 72:.5 76:.5 81:.5 84:2', { bpm: 240, voice: 'glass', vol: 0.08 })], chord(sound, SHH + 1.1, [45, 52, 57, 60, 64], { dur: 1.9 }),
      ],
      shots: [
        { at: 0, turn: T0 + 3, pitch: 27, near: 0.09, target: here }, { at: OATH + 0.5, turn: T0 + 1, pitch: 29, near: 0.1, target: here }, { at: 4.4, turn: T0, pitch: 45, near: 0.43, target: [-0.6, 0.5, 4.6] }, { at: 7, turn: T0, pitch: 49, near: 0.44, target: aim(0, 0.4) }, { at: 9.6, turn: T0, pitch: 51, near: 0.36, target: mid }, { at: 11.4, turn: T0, pitch: 51, near: 0.355, target: mid },
        { at: SEE - 0.4, turn: T0 + 3, pitch: 29, near: 0.105, target: here }, { at: SHH + 0.7, turn: T0 + 3, pitch: 29, near: 0.1, target: here }, { at: SHH + 2, turn: T0, pitch: 51, near: 0.355, target: mid }, { at: END, turn: T0, pitch: 51, near: 0.35, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#7f9fc4', '#ffe0b0'], sun: '#ffd08a', much: 0.75 * hold(t, 0, 0.7, END - 0.7, END) }),
      play(t) {
        const here = hold(t, 0, 0.4, END - 0.35, END); u.now.value = t; u.there.value = here
        const count = [0, 0, 0, 0, 0]; for (const c of CROWD) for (let i = 0; i < n; i++) c.put(i, p.set(0, -5, 0), q, 0)
        pickers.forEach(({ a, b, door, mid: m, wait, go, to, kind, big, via }, i) => {
          const k = ramp(t, go, to), off = ramp(t, to + 0.1, to + 0.5), busy = k > 0 && k < 1, shh = hop(t, SHH + 0.05 * dice(i, 7), SHH + 0.4), v = CROWD[kind], j = count[kind]++
          p.copy(door).multiplyScalar((1 - k) ** 2).addScaledVector(via, 2 * k * (1 - k)).addScaledVector(m, k * k).lerp(wait, off); p.y = floor(p.x, p.z) + (busy ? 0.05 * Math.abs(Math.sin(t * 13 + i)) : 0) + 0.12 * shh
          a3.copy(m).sub(door); let turn = Math.atan2(a3.x, a3.z); if (off > 0.5) turn = t > BACK ? Math.atan2(spot.x - p.x, spot.z - p.z) : Math.atan2(m.x - p.x, m.z - p.z); q.setFromAxisAngle(UP, turn); const s = big * ramp(t, go - 0.15, go + 0.05) * here; v.put(j, p, q, s)
          for (const [e, w] of [[0, a], [1, b]] as const) { const x = i * 2 + e; if (x >= pails.length) continue; const down = ramp(t, to - 0.25, to), c = Math.cos(turn), z = Math.sin(turn), o = e ? 0.13 : -0.13; a3.set(p.x + c * o, p.y + 0.06, p.z - z * o).lerp(w, off > 0 ? 1 : down); if (off > 0 || down >= 1) a3.copy(w); a3.y += 0.02 * hop(t, to, to + 0.2) + 0.05 * shh; buckets.put(x, a3, q, s ? lerp(0.7, 1.28, down) * here * (k > 0 ? 1 : 0) : 0) }
        }); CROWD.forEach((c) => c.send()); buckets.send()
        told.forEach(({ h, at: a }, i) => { p.set(h.x, h.y + 0.38 + 0.03 * Math.sin(t * 6 + i), h.z); talk.put(i, p, q.setFromEuler(TILT), 1.2 * pop(part(t, a, a + 0.25)) * (1 - ramp(t, a + 1.1, a + 1.4)) * (t > a ? 1 : 0)) }); talk.send()

        // ---------- the only two who know ----------
        const lean = hold(t, PSST - 0.35, PSST - 0.05, OATH - 0.25, OATH), nod = 0.3 * Math.abs(Math.sin((t - OATH) * 9)) * hold(t, OATH, OATH + 0.1, OATH + 0.5, OATH + 0.6), away = ramp(t, SPREAD, SPREAD + 1.6), back = ramp(t, BACK - 0.2, SEE - 0.2), stoop = hold(t, PICK - 0.35, PICK, PICK + 0.25, PICK + 0.6), round = ramp(t, TURN, TURN + 0.35) * (1 - ramp(t, SHH - 0.35, SHH - 0.1)), shh = hold(t, SHH - 0.15, SHH + 0.05, SHH + 1.6, SHH + 1.9)
        p.copy(G0).lerp(HUT, t < 8 ? away : 1 - back); p.y = floor(p.x, p.z) + 0.035 * Math.abs(Math.sin(t * 12)) * (away > 0 && away < 1 || back > 0 && back < 1 ? 1 : 0) + 0.12 * hop(t, TURN + 0.3, TURN + 0.6); gran.g.position.copy(p)
        const rest = ry + 0.35, look = lerp(rest, ry + 0.9, stoop) + 0.5 * Math.sin((t - SEE) * 7) * hold(t, SEE, SEE + 0.1, SEE + 0.55, SEE + 0.7); gran.g.rotation.set(0.75 * stoop, t < SPREAD ? ry + lerp(0.5, 1.45, lean) : t < 8 ? 1.6 : back < 1 ? -1.6 : look + Math.PI * 0.85 * round, -0.12 * lean, 'YXZ')
        gran.arms[0].rotation.set(0, 0, 0); gran.arms[1].rotation.set(lerp(-0.2, -2.5, Math.max(lean, shh)) - 0.7 * stoop - 1.2 * hold(t, PICK + 0.6, PICK + 0.8, TURN, TURN + 0.2), 0, -0.75 * Math.max(lean, shh)); gran.g.scale.setScalar(0.92 * here); gran.g.visible = here > 0.02 && !(t > SPREAD + 1.6 && t < BACK - 0.2)
        gran.g.updateMatrix(); basket.position.set(-0.17, 0.1, 0.02).applyMatrix4(gran.g.matrix); basket.rotation.y = gran.g.rotation.y; basket.visible = gran.g.visible; basket.scale.setScalar(Math.max(0.01, here))
        p.copy(F0); p.x += 1.1 * away; p.z -= 0.9 * away; p.y = floor(p.x, p.z) + 0.05 * Math.abs(Math.sin(t * 15)) * (away > 0 && away < 1 ? 1 : 0); friend.g.position.copy(p); friend.g.rotation.set(nod, lerp(ry - 1.4, ry + 2.4, ramp(t, SPREAD, SPREAD + 0.3)), 0.08 * lean, 'YXZ'); friend.arms[1].rotation.x = -2.3 * hold(t, OATH - 0.1, OATH + 0.1, OATH + 0.5, OATH + 0.6); friend.arms[0].rotation.x = -0.3; friend.g.visible = here > 0.02 && t < SPREAD + 1.6; friend.g.scale.setScalar(0.9 * here)
        const got = ramp(t, PICK, PICK + 0.6); p.set(0.15, 0.42, 0.24).applyMatrix4(gran.g.matrix); last.position.copy(B0).lerp(p, got); last.visible = twig.visible = t > 8; last.scale.setScalar(Math.max(0.01, here * (1 + 0.25 * Math.abs(Math.sin(t * 5)) * (t < PICK && t > SEE - 0.8 ? 1 : 0)))); twig.rotation.y = TAU * 0.1; twig.scale.setScalar(Math.max(0.01, here))
      },
    }
  },
})

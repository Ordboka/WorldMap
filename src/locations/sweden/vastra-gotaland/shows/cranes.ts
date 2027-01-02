import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, crowd, mould, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground, plain } from '../ground'
import { NAME, bird, chart, county, glsl, lines, over, quiet, reachOf, repaint } from '../stage'

export const title = 'The cranes bring the light'

export default defineFinale({
  text: 'People here used to say that the cranes bring the light to your bed. When they were back at Hornborgasjön in spring, the mornings were bright enough to get up without a candle. The red cap of a crane grows and shrinks with its mood.',
  source: 'https://www.vastsverige.com/en/things-to-do/ten-things-you-probably-didnt-know-about-cranes/',

  // Before dawn, on the real plain beside Hornborgasjön, somebody lights a candle in bed. The fields are still brown. Two tractors lay out breakfast in the shape of the name, the cranes come in over the whole county for it, and one of them puts the candle out. Then they dance.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), bare = over(), floor = (x: number, z: number) => bare(x, z) + 0.02
    const LIT = 0.8, GO = 1.7, SOWN = 8.4, COME = 7.2, SNUFF = 12.7, DANCE = 13.3, BOW = 17.1, END = 18.9, C: [number, number] = [1.1, 0.42], name = onLand(stage, NAME, floor, { at: C, wide: 7.8 }), mid: [number, number, number] = [1.2, 0.3, 0.5], BED = V(1.15, 0, 2.85)
    // ---------- the fields in April: ploughed or stubble, row by row, and nothing green yet ----------
    const map = county(stage), near = reachOf(name.strokes, (x, y) => name.put(x, y)); map.aside((x, z) => (near(x, z) < 0.44 || (Math.abs(x - C[0]) < 4 && z > C[1] && z < C[1] + 1.3) || (Math.abs(x - C[0]) < 2.8 && Math.abs(z - C[1]) < 1.3) || Math.hypot(x - BED.x - 0.4, z - BED.z) < 1.25 || (Math.abs(x - BED.x - 0.2) < 1 && z > BED.z && z < BED.z + 2.6) ? 0 : -1))
    const clock = repaint(stage, map, 'gotaland cranes', { fields: { value: chart((x, z) => { let sum = 0; for (let i = 0; i < 9; i++) { const a = x + 0.32 * ((i % 3) - 1), b = z + 0.32 * (Math.floor(i / 3) - 1); sum += land.own(a, b) ? Math.max(plain(a, b, land.metres(a, b)), near(a, b) < 0.65 ? 1 : 0) : 0 } return sum / 9 }) } }, 'uniform sampler2D fields;', `
      float k=texture2D(fields,w.xz/40.+.5).r,u=w.x*.94+w.z*.34,v=w.z*.94-w.x*.34,row=floor(v/.62),d=h1(vec2(row,floor((u+mod(row,2.)*.5)/1.05)));
      vec3 soil=d<.45?${glsl('#6a4a36')}:d<.75?${glsl('#7b583f')}:d<.9?${glsl('#5c4030')}:${glsl('#8d7048')};soil*=.93+.12*step(.5,fract(v*8.))+.08*ns(w.xz*9.);c=mix(c,soil,smoothstep(.42,.5,k+.45*(ns(w.xz*2.2)-.5)+.15*(ns(w.xz*7.)-.5))*there);`)
    const rows = lines(name.strokes).map((s) => ({ s, line: pen(s, 0.02) })), gold = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: T.DoubleSide }), bands = rows.map(({ s, line }) => band(root, s, line.starts, gold, { half: 0.085, z: 0.012, put: (x, y, z) => name.put(x, y, z) }))
    BED.y = bare(BED.x, BED.z)

    // ---------- the tractors, each with a spreader behind ----------
    const tractors = ['#c9402f', '#2f6fae'].map((c, i) => {
      const g = kit.live(root), w = (x: number, y: number, r: number, z: number) => { const q = kit.disk(g, '#26242b', r, 0.07, x, y, z - 0.035, r, 14); q.rotation.x = Math.PI / 2; q.position.z = z - 0.035; const h = kit.disk(g, '#f2c230', r * 0.5, 0.076, x, y, z - 0.038, r * 0.5, 10); h.rotation.x = Math.PI / 2; h.position.z = z - 0.038 }
      kit.box(g, c, 0.32, 0.14, 0.16, 0.16, 0.13, 0); kit.box(g, c, 0.2, 0.06, 0.24, -0.1, 0.16, 0); for (const z of [-0.14, 0.14]) { w(-0.12, 0.15, 0.15, z); w(0.22, 0.08, 0.08, z) } kit.rod(g, '#4a4640', [0.2, 0.26, 0.05], [0.2, 0.42, 0.05], 0.012)
      for (const x of [-0.2, 0.02]) for (const z of [-0.09, 0.09]) kit.rod(g, '#33394a', [x, 0.2, z], [x, 0.55, z], 0.01); kit.box(g, c, 0.28, 0.025, 0.24, -0.09, 0.54, 0); for (const z of [-0.05, 0.05]) kit.ball(g, kit.glow('#fff2b8', '#fff7dd'), 0.024, 0.32, 0.22, z)
      kit.lathe(g, '#e8e2d2', [[0.03, 0.1], [0.12, 0.3], [0.13, 0.31], [0, 0.31]], -0.42, 0, 0, 10); kit.ball(g, '#e0b23c', 0.11, -0.42, 0.31, 0, 0.04); kit.rod(g, '#33394a', [-0.2, 0.14, 0], [-0.42, 0.14, 0], 0.014)
      const d = doll(kit, g, i ? '#e2a93a' : '#4f8a5a', { hat: i ? undefined : '#3a4660', scarf: i ? '#c8402f' : undefined }); d.scale.setScalar(0.6); d.position.set(-0.11, 0.18, 0); d.rotation.y = Math.PI / 2
      kit.halo(g, '#ffe9a0', 1.1, 0.5, 0.2, 0, { always: true, strength: 0.5 }); g.scale.setScalar(0.55); return g
    })

    // ---------- bed, candle, and somebody who would rather sleep ----------
    const bed = kit.live(root, BED.x, BED.y, BED.z); bed.scale.setScalar(0.78); bed.rotation.y = -0.42; bed.updateMatrix()
    { const wood = '#a9744a'; kit.box(bed, wood, 0.05, 0.42, 0.44, -0.42, 0, 0); kit.box(bed, wood, 0.05, 0.27, 0.44, 0.42, 0, 0); for (const z of [-0.2, 0.2]) kit.box(bed, wood, 0.84, 0.07, 0.03, 0, 0.1, z); kit.box(bed, '#f6f1e6', 0.8, 0.09, 0.38, 0, 0.13, 0); kit.ball(bed, '#ffffff', 0.13, -0.31, 0.25, 0, 0.06, 0.16)
      kit.box(bed, '#8a5a34', 0.15, 0.2, 0.15, -0.36, 0, 0.36); kit.disk(bed, '#c9ced1', 0.045, 0.012, -0.36, 0.2, 0.36); kit.disk(bed, '#fdf9ef', 0.016, 0.09, -0.36, 0.21, 0.36) }
    const quilt = kit.live(bed, 0.12, 0.21, 0); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) kit.box(quilt, ['#c8402f', '#f4efe3', '#2f6fae', '#f2c230'][(i + j * 3) % 4], 0.1, 0.03, 0.1, -0.23 + i * 0.1, 0, -0.15 + j * 0.1)
    const flame = kit.live(bed, -0.36, 0.3, 0.36); kit.cone(flame, kit.lit('#ffd25a'), 0.017, 0.06, 0, 0, 0, 7); kit.halo(flame, '#ffb85c', 1.5, 0, 0.04, 0, { always: true, strength: 0.7 })
    const man = doll(kit, bed, '#9cc3e0', { skirt: '#9cc3e0', hair: '#c9c5bd' }), arms = [-1, 1].map((s) => limb(kit, man, '#9cc3e0', s)); kit.ball(man, '#dcd8d0', 0.055, 0, 0.385, 0.062, 0.05, 0.03); man.scale.setScalar(0.86); { const cap = kit.live(man, 0, 0.5, -0.02); kit.cone(cap, '#c8402f', 0.095, 0.17, 0, 0, 0, 10).rotation.x = -0.5; kit.ball(cap, '#ffffff', 0.03, 0, 0.14, -0.1) }

    // ---------- the birds ----------
    const KINDS = ['up', 'down', 'stand', 'eat', 'bow', 'leap'] as const, spots = dots(name.strokes, 0.142).map((d, i, all) => { const u = i / all.length, j = i % 13, side = j % 2 ? 1 : -1, n = Math.ceil(j / 2); return { p: name.put(d.x, d.y), turn: (dice(i, 1) - 0.5) * 0.9, lag: V(-n * 0.32, 0.05 * Math.sin(i), side * n * 0.24), go: COME + Math.floor(i / 13) * 0.145 + n * 0.02, u, i } }), N = spots.length
    const flock = KINDS.map((k) => crowd(root, mould((g) => bird(kit, g, k)), N)); flock.forEach((c) => (c.mesh.castShadow = true))
    const guest = kit.live(root), shapes = KINDS.map((k) => { const m = new T.Mesh(mould((g) => bird(kit, g, k)), flock[0].mesh.material as T.Material); m.userData.keep = true; m.castShadow = true; guest.add(m); return m })
    const grains = crowd(root, new T.OctahedronGeometry(0.022).scale(1.5, 0.7, 0.8), 2100, new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 })), corn = rows.flatMap(({ s, line }, r) => s.flatMap((q, i) => dots([q], 0.034).map((d, k, all) => ({ d, r, at: line.starts[i] + ((k + 0.5) / all.length) * q.long })))).flatMap(({ d, r, at }, i) => [0, 1].map((k) => { const a = dice(i, k) * 6.3, o = 0.1 * Math.sqrt(dice(i, k + 3)); return { p: name.put(d.x + Math.cos(a) * o, d.y + Math.sin(a) * o, 0.03), r, at, turn: a } })).slice(0, 2100)
    corn.forEach((_, i) => grains.tint(i, ['#f2cf5a', '#e0b23c', '#fbe08a'][i % 3]))

    let cleared = false; const GOLD = new T.Color('#e0b23c'), CRUMBS = new T.Color('#cf9f42'), p = V(), w = V(), z = V(), q = new T.Quaternion(), e = new T.Euler(), used = KINDS.map(() => 0), put = (k: number, size: number) => { flock[k].put(used[k]++, p, q, size) }
    const start = [V(BED.x + 0.75, 0, BED.z - 0.3), V(BED.x + 1.25, 0, BED.z + 0.02)], drive = (r: number, t: number, out: T.Vector3) => {
      const { line, s } = rows[r], a = s[0].at(0), b = s.at(-1)!.at(1); name.put(a.x, a.y, 0, w); const far = pace(t, GO + 1.1, SOWN, 0.06) * line.long
      if (t < GO + 1.1) { const k = ramp(t, GO, GO + 1.1); out.set(lerp(lerp(start[r].x, w.x - 0.9, k), lerp(w.x - 0.9, w.x, k), k), 0, lerp(lerp(start[r].z, r ? 2.3 : 0.6, k), lerp(r ? 2.3 : 0.6, w.z, k), k)) } else if (t > SOWN) { name.put(b.x, b.y, 0, w); const k = ramp(t, SOWN, SOWN + 1.6); out.set(lerp(w.x, r ? 2.35 : 2.8, k) + 1.1 * hop(k, 0, 1), 0, lerp(w.z, 2.75 - 0.3 * r, k)) } else { line.at(far, z); name.put(z.x, z.y, 0, out) }
      out.setY(floor(out.x, out.z)); return far
    }
    const beatOf = (t: number, d: number) => { const k = (t - DANCE - d * 0.055) / 0.95; return k < 0 ? -1 : k % 1 }, sun = (t: number) => ramp(t, 8.6, SNUFF + 0.2)
    const trumpet = (at: number, k: number, vol = 0.05): Cue => [at, () => { sound.glide(520 + 70 * (k % 4), 760 + 60 * (k % 3), { dur: 0.3, type: 'triangle', vol }); sound.note(66 + (k % 3) * 5, { voice: 'brass', dur: 0.24, vol: vol * 0.5 }) }]
    // A waltz for long legs, made up for this.
    const WALTZ = ['69:1 72:.5 76:.5 74:1', '71:1 74:.5 77:.5 76:1', '72:1 76:.5 81:.5 79:1', '77:.5 76:.5 74:.5 71:.5 72:1']
    return {
      seconds: END,
      cues: [
        [0.2, () => sound.glide(210, 130, { dur: 0.6, type: 'sawtooth', vol: 0.03 })], [LIT, () => { sound.hiss({ from: 3200, to: 5200, dur: 0.25, vol: 0.12 }); sound.note(81, { voice: 'glass', dur: 0.8, vol: 0.06 }) }],
        ...beat(GO, 0.13, 52, (i) => sound.glide(i % 2 ? 74 : 62, 46, { dur: 0.08, type: 'sawtooth', vol: 0.045 * (i > 40 ? (52 - i) / 12 : 1) })), ...beat(GO + 1.2, 0.3, 19, (i) => { sound.hiss({ from: 4200, to: 2600, dur: 0.2, vol: 0.035 }); sound.note([57, 60, 64, 60][i % 4] + (i > 9 ? 2 : 0), { voice: 'wood', dur: 0.12, vol: 0.09 }) }),
        ...Array.from({ length: 14 }, (_, i) => trumpet(COME + i * 0.33, i, 0.03 + 0.02 * dice(i))), ...beat(COME + 1, 0.24, 14, () => sound.hiss({ from: 700, to: 300, dur: 0.16, vol: 0.05 })), chord(sound, 9.4, [45, 52, 57, 60, 64], { dur: 3.2, vol: 0.025 }),
        trumpet(12.1, 5, 0.09), [SNUFF, () => { sound.hiss({ from: 5000, to: 900, dur: 0.3, vol: 0.12 }); sound.note(88, { voice: 'glass', dur: 0.5, vol: 0.07 }) }], chord(sound, SNUFF + 0.1, [57, 64, 69, 73, 76], { dur: 0.9, vol: 0.035 }),
        ...beat(DANCE, 0.95, 4, (i) => { sound.tune(WALTZ[i], { bpm: 189, voice: 'brass', vol: 0.07 }); sound.note([45, 43, 48, 40][i], { voice: 'organ', dur: 0.85, vol: 0.06 }); for (const k of [0.32, 0.63]) sound.note([57, 55, 60, 56][i], { voice: 'wood', dur: 0.1, vol: 0.1, delay: k }) }), ...[0.5, 1.45, 2.4, 3.35].map((a, i) => trumpet(DANCE + a, i + 2, 0.045)), ...beat(DANCE + 0.9, 0.95, 4, () => sound.hiss({ from: 400, to: 160, dur: 0.12, vol: 0.12 })),
        [DANCE + 1.5, () => sparks.burst(V(BED.x + 0.3, BED.y + 0.6, BED.z), { n: 20, colors: ['#7fae45', '#9cc458'], up: 1.2, speed: 0.4, size: 0.03 })], [BOW, () => sound.tune('69:.5 73:.5 76:.5 81:2', { bpm: 210, voice: 'brass', vol: 0.08 })], chord(sound, BOW + 0.4, [45, 57, 61, 64, 69], { dur: 1.4, vol: 0.05 }),
      ],
      shots: [
        { at: 0, turn: -8, pitch: 24, near: 0.072, target: [BED.x + 0.15, BED.y + 0.3, BED.z] }, { at: GO + 0.2, turn: -7, pitch: 24, near: 0.08, target: [BED.x + 0.3, BED.y + 0.28, BED.z] }, { at: GO + 1.9, turn: -8, pitch: 38, near: 0.2, target: [0.6, 0.3, 1.5] }, { at: 6.2, turn: -9, pitch: 50, near: 0.31, target: mid }, { at: 11, turn: -9, pitch: 50, near: 0.3, target: mid },
        { at: 12, turn: -5, pitch: 23, near: 0.075, target: [BED.x + 0.1, BED.y + 0.32, BED.z] }, { at: DANCE + 0.9, turn: -7, pitch: 24, near: 0.082, target: [BED.x + 0.15, BED.y + 0.32, BED.z] }, { at: DANCE + 2.1, turn: -9, pitch: 50, near: 0.3, target: mid }, { at: END, turn: -9, pitch: 49, near: 0.29, target: mid },
      ],
      light: (t) => { const k = sun(t) * (1 - ramp(t, END - 0.6, END)); return { night: 0.8 * (1 - sun(t)) * ramp(t, 0, 0.6), sky: t < 9 ? ['#2b3f74', '#8a86b0'] : ['#7fa8dc', '#ffc58c'], sun: t < 9 ? '#a9b8f0' : '#ffc890', much: t < 9 ? 0.7 * hold(t, 0, 0.6, 7.6, 9) : 0.75 * hold(t, 9, 10.5, END - 0.8, END) * Math.max(0.2, k) } },
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.4, END - 0.3, END); if (!cleared) cleared = quiet(stage, (x, z) => (Math.abs(x - C[0]) < 4.7 && Math.abs(z - C[1]) < 1.9) || (Math.abs(x - BED.x) < 1.6 && z > 1.5 && z < 5.5)); used.fill(0)
        const far = [0, 1].map((r) => { const d = drive(r, t, p), g = tractors[r]; g.position.copy(p); drive(r, t + 0.07, w); drive(r, t - 0.07, z); w.sub(z); if (Math.hypot(w.x, w.z) > 0.004) g.rotation.y = Math.atan2(-w.z, w.x); else g.rotation.y = t < 5 ? Math.PI - 0.4 : 0; g.position.y += 0.012 * Math.abs(Math.sin(t * 25 + r)); g.rotation.z = 0.02 * Math.sin(t * 19 + r); return t < GO + 1.1 ? -1 : d })
        bands.forEach((b, r) => b.shown(far[r] - 0.1)); gold.color.lerpColors(GOLD, CRUMBS, ramp(t, 11.2, 13.6)); corn.forEach(({ p: at, r, at: d, turn }, i) => { const u = i / corn.length, eaten = i % 3 ? 1 - ramp(t, 11 + u * 3, 12 + u * 3) : 1; grains.put(i, at, q.setFromEuler(e.set(0, turn, 0)), far[r] > d ? pop(part(far[r] - d, 0, 0.5)) * eaten : 0) }); grains.send()
        for (const s of spots) {
          const k = part(t, s.go, s.go + 3), wide = 1 - ramp(k, 0.6, 0.97); if (k <= 0) continue
          p.set(lerp(-9.5, s.p.x, k), 0, lerp(9.5, s.p.z, k)); p.y = lerp(3.2, 1.8, ramp(k, 0, 0.7)); p.addScaledVector(s.lag, 1); w.copy(s.p); w.y += 0.9 * wide; p.lerp(w, 1 - wide); if (k >= 1) p.copy(s.p)
          const head = Math.atan2(9.5 - s.p.z, s.p.x + 9.5), turn = lerp(head, s.turn, ramp(k, 0.75, 1))
          if (k < 1) { q.setFromEuler(e.set(0, turn, 0.35 * hold(k, 0.78, 0.92, 0.98, 1), 'YXZ')); put(Math.sin(t * 9 + s.i * 0.7) > 0 ? 0 : 1, 0.6 * pop(part(k, 0, 0.06))); continue }
          const d = Math.hypot(s.p.x - BED.x, s.p.z - BED.z), b = t < BOW ? beatOf(t, d) : -2, leap = hop(b, 0.45, 0.92)
          p.y += 0.14 * leap; q.setFromEuler(e.set(0, s.turn + (b >= 0 ? 0.5 * Math.sin(b * 6.28 + s.i) : 0), 0)); put(b === -2 ? 4 : b < 0 ? (Math.sin(t * 2.2 + s.i * 2.4) > -0.35 ? 3 : 2) : b < 0.4 ? 4 : b < 0.93 ? 5 : 2, 0.6)
        }
        flock.forEach((c, k) => { c.mesh.count = Math.max(1, used[k]); if (!used[k]) c.put(0, p, q, 0); c.send() })
        // The one that comes to the bed.
        const land2 = part(t, 11.1, 12.1), snuff = hold(t, SNUFF - 0.3, SNUFF, SNUFF + 0.15, SNUFF + 0.4), b = t > BOW ? 0.2 : beatOf(t, 0), leap = hop(b, 0.45, 0.92), foot = V(0.42, 0.27, 0).applyMatrix4(bed.matrix)
        guest.visible = land2 > 0; w.set(BED.x - 2.6, BED.y + 2.1, BED.z + 0.3); guest.position.lerpVectors(w, foot, 1 - (1 - land2) ** 1.7); const by = V(-0.02, 0.22, 0.3).applyMatrix4(bed.matrix); guest.position.lerp(by, snuff); guest.position.y += 0.2 * leap + 0.13 * Math.sin(Math.PI * snuff); guest.rotation.y = lerp(-0.1, Math.PI - 0.42, ramp(land2, 0.75, 1)) + 0.1 * snuff; guest.scale.setScalar(0.74)
        const pose = land2 < 1 ? (Math.sin(t * 11) > 0 ? 0 : 1) : snuff > 0.6 ? 3 : t < DANCE ? 2 : b < 0.4 ? 4 : b < 0.93 ? 5 : 2; shapes.forEach((m, i) => (m.visible = i === pose))
        // The one in it.
        const awake = ramp(t, 0.2, 0.75), up = ramp(t, DANCE - 0.1, DANCE + 0.3), low = hold(b, 0, 0.12, 0.3, 0.42) * up, high = leap * up, light = hold(t, LIT - 0.35, LIT - 0.05, LIT + 0.15, LIT + 0.6)
        man.position.set(lerp(-0.2, 0.0, up), lerp(0.13, 0.24, up) + 0.3 * high, 0); man.rotation.set(0, Math.PI / 2 - 0.5 * light * (1 - up), 0); man.rotateX(lerp(-1.35, 0, awake) + 0.65 * low); arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.set(lerp(-0.7 - 2.1 * hold(t, 1.1, 1.4, 2, 2.4) - 1.5 * hold(t, 11.9, 12.1, 13, 13.2) - (i ? 0.7 * light : 0), 0, up), 0, s * up * (1.1 + 0.8 * high - 0.4 * low)) })
        quilt.position.x = lerp(0.12, 0.2, up); quilt.scale.x = lerp(1, 0.62, up); flame.visible = t > LIT && t < SNUFF; flame.scale.set(1, 1 + 0.15 * Math.sin(t * 23), 1)
      },
    }
  },
})

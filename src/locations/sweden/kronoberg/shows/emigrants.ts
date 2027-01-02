import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, onLand, pen } from '@/engine/stagecraft'
import { ground } from '../ground'
import { GROWN, NAME, PINE, UP, UV, around, chart, dry, folk, from, hush, inTheWay, lie, reachOf, repaint } from '../stage'

export const title = 'What they forgot when they left for America'
const YAW = -16

export default defineFinale({
  text: 'In some villages in Småland nearly everybody went to America. From Kallanäs alone, 33 people left between 1857 and 1908. Letters came back from a country with plenty of land to farm. To people who grew oats between stones, that must have sounded made up.',
  source: 'https://www.naturkartan.se/en/kronobergs-lan/kallanas-byn-dar-nastan-alla-for-till-amerika',

  // Early one morning a cart leaves from every village, and the wheels wear roads into the forest. Grandmother is not coming. The last cart is back at her door before the dust has settled: they forgot the coffee.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage; hush(stage)
    const NO = 0.9, GO = 2, ROLL = 4.3, DONE = 10.4, WAVE = 10.9, HOME = 13, POUR = [13.7, 14.3, 14.9, 15.5], SIP = 16.2, END = 19.4
    const land = ground(), floor = dry(), sheet = onLand(stage, NAME, floor, { at: [0.8, 0.6], wide: 16, yaw: YAW, own: GROWN }), { put } = sheet, { aim } = lie(sheet), ry = (YAW * Math.PI) / 180, whole = pen(sheet.strokes, 0), reach = reachOf(sheet.strokes, whole.starts, (x, y) => put(x, y))
    const house = land.homes.reduce((a, b) => (Math.hypot(b.x - 10, b.z - 3.2) < Math.hypot(a.x - 10, a.z - 3.2) ? b : a)), DOOR = V(house.x - 0.42, 0, house.z + 0.3), YARD = V(house.x - 1.12, 0, house.z + 0.14), stand = (v: T.Vector3) => v.setY(floor(v.x, v.z)); stand(DOOR); stand(YARD)

    // ---------- nine villages, nine carts, nine letters ----------
    const taken: T.Vector3[] = [], teams = [...NAME].map((_, i) => {
      const line = pen(sheet.strokes.filter((s) => s.letter === i), 0), a = line.at(0), first = put(a.x, a.y), b = line.at(line.long), last = put(b.x, b.y), at = ROLL + 0.12 * ((i * 4) % 9), to = DONE - 0.6 + 0.07 * i, mine = i === 8
      const h = mine ? YARD : [...land.homes].filter((o) => reach(o.x, o.z).far > 0.7 && taken.every((v) => Math.hypot(v.x - o.x, v.z - o.z) > 0.8)).sort((s, t) => Math.abs(Math.hypot(s.x - first.x, s.z - first.z) - 2) - Math.abs(Math.hypot(t.x - first.x, t.z - first.z) - 2))[0], start = V(h.x + (mine ? 0 : 0.35), 0, h.z + (mine ? 0 : 0.3)); taken.push(start)
      return { i, line, first, last, at, to, start, via: mine ? put(4.2, 0.22) : around(start, first, i), back: put(4.35, 0.62) }
    })
    const begin = whole.starts, letterStart = teams.map((t) => begin[sheet.strokes.findIndex((s) => s.letter === t.i)]), when = (x: number, z: number) => { const r = reach(x, z), t = teams[r.letter]; return { far: r.far, at: t.at + ((r.at - letterStart[r.letter]) / t.line.long) * (t.to - t.at) } }
    const u = { now: { value: 0 }, there: { value: 0 }, way: { value: chart((x, z) => { const w = when(x, z); return [w.far / 0.5, w.far < 0.5 ? w.at / 20 : 1, 0, 0] }, 840) } }
    repaint(stage, 'emigrants', u, (x, z, kind) => (inTheWay(reach, x, z, kind === PINE ? 0.32 : 0.4) || Math.hypot(x - YARD.x - 0.3, (z - YARD.z - 0.25) * 0.8) < 0.95 && Math.hypot(x - house.x, z - house.z) > 0.1 ? 0.1 : -1), {
      head: `uniform sampler2D way;uniform float now,there;${UV}`,
      color: `if(home.z==0.||home.z==5.&&home.w<-8.){vec4 r=texture2D(way,uvOf(w.xz));float d=r.r*.5,n=grain(w.xz*24.),on=there*(1.-smoothstep(.155,.2,d+.03*(n-.5)))*smoothstep(0.,.25,now-r.g*20.),rut=smoothstep(.028,.0,abs(d-.075));c=mix(c,vec3(.80,.60,.34)*(.92+.14*n)*(1.-.42*rut),on);c=mix(c,vec3(.36,.42,.13),there*.8*smoothstep(.24,.2,d)*(1.-smoothstep(.17,.155,d))*smoothstep(0.,.25,now-r.g*20.));}`,
    })
    // Where the road comes to a lake, somebody has laid planks.
    const p = V(), w = V(), q = new T.Quaternion(), planks = sheet.strokes.flatMap((s, k) => { const n = Math.round(s.long / 0.034); return Array.from({ length: n }, (_, j) => { const c = s.at((j + 0.5) / n), g = put(c.x, c.y), d = s.way((j + 0.5) / n); return { g, turn: Math.atan2(d.y, d.x) + ry, at: when(g.x, g.z).at, k } }) }).filter(({ g }) => [0, 1, 2, 3, 4].some((k) => land.near(g.x + (k ? 0.17 * Math.cos(k * 1.57) : 0), g.z + (k ? 0.17 * Math.sin(k * 1.57) : 0), 0.05))), deck = crowd(root, new T.BoxGeometry(0.055, 0.03, 0.36), Math.max(1, planks.length), new T.MeshStandardMaterial({ color: '#c99e66', roughness: 0.9 }))

    // ---------- carts ----------
    const SIZE = 0.62, horse = (g: T.Object3D, c: string) => { const h = kit.live(g, 0.78, 0, 0), dark = '#4a3428'; kit.ball(h, c, 0.24, 0, 0.36, 0, 0.13, 0.12); kit.rod(h, c, [0.17, 0.4, 0], [0.3, 0.62, 0], 0.065); kit.ball(h, c, 0.12, 0.38, 0.62, 0, 0.065, 0.06).rotation.z = -0.5; kit.rod(h, dark, [0.12, 0.5, 0], [0.27, 0.72, 0], 0.03); kit.rod(h, dark, [-0.22, 0.42, 0], [-0.31, 0.2, 0], 0.03); for (const s of [-1, 1]) { kit.cone(h, c, 0.022, 0.07, 0.32, 0.68, s * 0.035, 5); kit.ball(h, '#241d2b', 0.012, 0.4, 0.645, s * 0.055) } return { h, feet: [[0.15, -1], [0.15, 1], [-0.16, -1], [-0.16, 1]].map(([x, s]) => { const l = kit.live(h, x, 0.3, s * 0.07); kit.rod(l, c, [0, 0, 0], [0, -0.28, 0], 0.03); kit.box(l, dark, 0.06, 0.04, 0.05, 0.005, -0.3, 0); return l }) } }
    const COATS = ['#5b6b82', '#a8503f', '#e0a93a', '#5f8a5a', '#8a5fa8', '#3f7a8a', '#c9793f', '#6f5a48', '#5b6b82'], carts = teams.map((team) => {
      const { i } = team, g = kit.live(root), bed = kit.live(g), wood = '#b98a58'; kit.box(bed, wood, 0.92, 0.04, 0.42, 0, 0.22, 0); for (const s of [-1, 1]) { kit.box(bed, '#8f6440', 0.92, 0.05, 0.025, 0, 0.26, s * 0.2); kit.rod(bed, '#8f6440', [0.42, 0.25, s * 0.14], [0.98, 0.33, s * 0.13], 0.014) }
      const wheels = [-1, 1].map((s) => { const o = kit.live(g, -0.08, 0.2, s * 0.25); kit.ring(o, '#5a4030', 0.18, 0.022); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4; kit.rod(o, '#7a5236', [-Math.cos(a) * 0.17, -Math.sin(a) * 0.17, 0], [Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0], 0.011) } return o })
      const paint = ['#3f6fae', '#5f7f4a', '#4f7f8f', '#b8503f'][i % 4]; kit.box(bed, paint, 0.46, 0.2, 0.32, -0.16, 0.24, 0); const lid = kit.disk(bed, paint, 0.165, 0.46, -0.16 + 0.23, 0.44, 0, 0.165, 16); lid.rotation.z = Math.PI / 2; lid.scale.set(0.42, 1, 1); for (const x of [-0.33, 0.01]) kit.box(bed, '#3a4048', 0.035, 0.23, 0.335, x, 0.24, 0); kit.box(bed, '#e2b04a', 0.07, 0.08, 0.02, -0.16, 0.34, 0.165)
      const driver = folk(kit, bed, COATS[i], { hat: ['#3a3430', '#4a4038', '#6a5038'][i % 3], trousers: '#3b3a40', hair: '#8a5a34' }, 0.95), wife = folk(kit, bed, COATS[(i + 4) % 9], { skirt: '#33415e', scarf: ['#e8b84a', '#f4efe3', '#c8402f'][i % 3] }, 0.9); driver.g.position.set(0.26, 0.2, 0.09); wife.g.position.set(0.24, 0.2, -0.11); for (const o of [driver, wife]) o.g.rotation.y = Math.PI / 2
      const cloth = kit.live(wife.arms[1], 0.02, -0.19, 0); kit.box(cloth, '#ffffff', 0.12, 0.012, 0.1, 0.05, 0, 0); return { ...team, g, bed, wheels, driver, wife, cloth, nag: horse(g, ['#a8703f', '#c9a878', '#8a5a3c', '#e4ddcf'][i % 4]) }
    }), ours = carts[8]
    const kids = [folk(kit, ours.bed, '#e0a93a', { skirt: '#a8503f', scarf: '#c8402f' }, 0.62), folk(kit, ours.bed, '#5f8a5a', { trousers: '#6a5a48', hair: '#d9b25a' }, 0.66)]; kids.forEach((k, i) => { k.g.position.set(-0.05 - 0.22 * i, 0.5, 0.02); k.g.rotation.y = 0.35 })
    const family = [ours.driver, ours.wife, ...kids], cups = family.map((f) => { const c = kit.live(f.arms[0], -0.02, -0.21, 0.02); c.rotation.x = 1.5; kit.lathe(c, '#fbf8ee', [[0.03, 0], [0.05, 0.015], [0.06, 0.075], [0.05, 0.07], [0, 0.06]], 0, 0, 0, 12); return c })
    const gran = folk(kit, root, '#8a4a5a', { skirt: '#4a5a86', scarf: '#f4efe3' }, 0.72), pot = kit.live(root); kit.lathe(pot, '#c8703a', [[0.07, 0], [0.09, 0.02], [0.06, 0.14], [0.045, 0.16], [0, 0.18]], 0, 0, 0, 16); kit.rod(pot, '#c8703a', [0.06, 0.05, 0], [0.13, 0.13, 0], 0.014); kit.ball(pot, '#3a3430', 0.016, 0, 0.19, 0); kit.ring(pot, '#3a3430', 0.045, 0.01, -0.09, 0.09, 0)
    const steam = Array.from({ length: 9 }, () => { const g = kit.live(root); kit.ball(g, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false }), 0.05); return g }), dust = crowd(root, new T.IcosahedronGeometry(0.06, 1), 90, new T.MeshBasicMaterial({ color: '#e9d2a4', transparent: true, opacity: 0.45, depthWrite: false }))
    /** Where a cart is: from its village to the letter, along it, and for one of them back home again. */
    const bez = (a: T.Vector3, m: T.Vector3, b: T.Vector3, k: number, out: T.Vector3) => out.set((1 - k) ** 2 * a.x + 2 * k * (1 - k) * m.x + k * k * b.x, 0, (1 - k) ** 2 * a.z + 2 * k * (1 - k) * m.z + k * k * b.z), pose = (c: (typeof carts)[number], t: number, out: T.Vector3) => { if (t < c.at) bez(c.start, c.via, c.first, part(t, GO + (c.i === 8 ? 0 : 0.3), c.at) ** 1.4, out); else if (t <= c.to || c.i !== 8) { const v = c.line.at(part(t, c.at, c.to) * c.line.long); put(v.x, v.y, 0, out) } else bez(c.last, c.back, YARD, ramp(t, c.to, HOME), out); return out.setY(floor(out.x, out.z)) }
    const mid = aim(0, 0), door: [number, number, number] = [YARD.x + 0.22, YARD.y + 0.28, YARD.z], T0 = from(YAW), a3 = V(), b3 = V()
    // An old tune would be nice here, but this one is made up.
    const WALTZ = '64:.5 69:1 71:.5 72:1 71:.5 69:1 68:.5 69:1.5 64:.5 69:1 71:.5 72:1 74:.5 76:2 76:.5 77:1 76:.5 74:1 72:.5 71:1 74:.5 72:1.5 69:.5 71:1 69:.5 68:1 71:.5 69:2'
    return {
      seconds: END,
      cues: [
        [0.15, () => sound.tune('88:.2 91:.2 88:.3', { bpm: 260, voice: 'glass', vol: 0.04 })], [NO, () => sound.tune('62:.4 60:.4 62:.4 57:.8', { bpm: 230, voice: 'brass', vol: 0.05 })], [GO, () => { sound.note(50, { voice: 'wood', dur: 0.08, vol: 0.2 }); sound.glide(420, 260, { dur: 0.35, type: 'triangle', vol: 0.05 }) }],
        [GO + 0.4, () => sound.tune(WALTZ, { bpm: 204, voice: 'brass', vol: 0.055 })], ...beat(GO + 0.4, 0.88, 10, (i) => { for (const n of [[45, 52, 57], [45, 52, 57], [40, 52, 56], [45, 52, 57], [41, 53, 57], [48, 55, 60], [38, 50, 57], [40, 52, 56], [40, 52, 56], [45, 52, 57]][i]) sound.note(n, { voice: 'organ', dur: 0.85, vol: 0.028 }) }), ...beat(GO + 0.2, 0.15, 58, (i) => sound.note(i % 2 ? 67 : 72, { voice: 'wood', dur: 0.04, vol: 0.05 })), ...beat(ROLL, 0.5, 12, () => sound.hiss({ from: 180, to: 260, dur: 0.45, vol: 0.05 })),
        [WAVE, () => sound.tune('76:1 72:1 69:2', { bpm: 200, voice: 'glass', vol: 0.09 })], [HOME - 0.05, () => { sound.glide(260, 180, { dur: 0.3, type: 'triangle', vol: 0.06 }); sound.note(48, { voice: 'wood', dur: 0.1, vol: 0.2 }) }], [HOME + 0.3, () => sound.tune('60:.4 r:.2 60:.4', { bpm: 200, voice: 'brass', vol: 0.045 })],
        ...POUR.map((a, i): Cue => [a, () => { sound.glide(380 + i * 60, 760 + i * 80, { dur: 0.32, vol: 0.09 }); sound.hiss({ from: 1800, to: 2600, dur: 0.3, vol: 0.05 }) }]), [SIP, () => sound.hiss({ from: 2600, to: 4200, dur: 0.35, vol: 0.09 })], [SIP + 0.6, () => { perform('singer'); sound.tune('69:.5 73:.5 76:.5 81:2', { bpm: 210, voice: 'brass', vol: 0.06 }) }], chord(sound, SIP + 0.6, [45, 52, 57, 61, 64], { dur: 2.2 }),
      ],
      shots: [
        { at: 0, turn: T0 + 6, pitch: 23, near: 0.062, target: door }, { at: GO + 0.1, turn: T0 + 4, pitch: 25, near: 0.068, target: door }, { at: ROLL, turn: T0, pitch: 38, near: 0.3, target: [5.8, 0.6, 1.6] }, { at: 7, turn: T0, pitch: 48, near: 0.5, target: mid }, { at: WAVE + 0.8, turn: T0, pitch: 49, near: 0.49, target: mid },
        { at: HOME + 0.1, turn: T0 + 30, pitch: 25, near: 0.068, target: door }, { at: SIP + 0.5, turn: T0 + 34, pitch: 24, near: 0.06, target: door }, { at: SIP + 2, turn: T0, pitch: 49, near: 0.49, target: mid }, { at: END, turn: T0, pitch: 49, near: 0.485, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#7d8fc0', '#ffcf9e'], sun: '#ffc88a', much: 0.85 * hold(t, 0, 0.7, END - 0.7, END) }),
      play(t) {
        const here = hold(t, 0, 0.35, END - 0.3, END); u.now.value = t; u.there.value = here
        planks.forEach(({ g, turn, at, k }, i) => { const on = ramp(t, at - 0.25, at - 0.05) * here; p.copy(g); p.y += 0.02 + 0.3 * (1 - ramp(t, at - 0.25, at - 0.05)) + 0.0006 * k; deck.put(i, p, q.setFromAxisAngle(UP, turn), on) }); deck.send()
        carts.forEach((c) => {
          const { g, i, wheels, nag, driver, wife, cloth, bed } = c, me = i === 8; pose(c, t, p); const go = p.distanceTo(pose(c, t - 0.05, w)) > 0.004; pose(c, t - 0.22, a3); pose(c, t + 0.22, b3); w.subVectors(b3, a3); g.position.copy(p); if (go) g.position.y += 0.01 * Math.abs(Math.sin(t * 14 + i))
          if (w.lengthSq() < 1e-5) { if (t < GO + 1) w.copy(me ? V(-1, 0, -0.35) : c.via.clone().sub(c.start)); else if (me) w.set(1, 0, 0.1); else { const d = c.line.way(c.line.long, 0.05); w.set(d.x, 0, -d.y).applyAxisAngle(UP, ry) } }
          let turn = Math.atan2(-w.z, w.x); if (me && t > HOME - 0.4) turn = lerp(turn, turn > 1.6 ? 2 * Math.PI - 0.1 : -0.1, ramp(t, HOME - 0.4, HOME)); g.rotation.y = turn; g.scale.setScalar(SIZE * here * (me ? 1 : ramp(t, GO + 0.1, GO + 0.5)) || 0.001); g.visible = here > 0.02 && (me || t > GO + 0.1)
          wheels.forEach((o) => (o.rotation.z = go ? -t * 6 : 0)); nag.feet.forEach((l, k) => (l.rotation.z = go ? 0.5 * Math.sin(t * 13 + k * 2.4) : 0)); nag.h.rotation.z = go ? 0.03 * Math.sin(t * 13) : -0.04 * hold(t, HOME + 0.4, HOME + 0.8, 16, 17); bed.rotation.z = go ? 0.02 * Math.sin(t * 9 + i) : 0
          // One look back.
          const bye = hold(t, WAVE - 0.3, WAVE, 12, 12.4) + (me ? hold(t, GO - 0.1, GO + 0.15, GO + 1, GO + 1.4) : hold(t, SIP + 0.7, SIP + 1.1, END - 0.4, END)); wife.g.rotation.y = Math.PI / 2 + 2.3 * bye; wife.arms[1].rotation.set(-2.7 * bye, 0, 0.45 * bye * Math.sin(t * 9 + i)); cloth.visible = bye > 0.3; driver.g.rotation.y = Math.PI / 2 - 1.8 * bye * (me && t < 5 ? 0 : 1); driver.arms.forEach((a) => (a.rotation.x = -0.9))
        })
        for (let i = 0; i < 90; i++) { const c = carts[i % 9], k = (t * 1.1 + dice(i, 1)) % 1, a = t - k * 0.9; if (a < GO + 0.4 || a > c.to || t > c.to + 0.6) { dust.put(i, p.set(0, -5, 0), q, 0); continue } pose(c, a, p); p.x += 0.14 * (dice(i, 2) - 0.5); p.z += 0.14 * (dice(i, 3) - 0.5); p.y += 0.04 + 0.16 * k; dust.put(i, p, q, (0.5 + 1.3 * k) * (1 - k) * here) } dust.send()

        // ---------- she is not coming, and she knew it ----------
        const no = hold(t, NO - 0.1, NO, NO + 0.8, NO + 0.95), wave = hold(t, GO + 0.2, GO + 0.5, 4, 4.4), busy = POUR.findIndex((a) => t < a + 0.42), n = busy < 0 ? 3 : busy, tip = POUR.reduce((m, a) => m + hold(t, a - 0.08, a + 0.06, a + 0.3, a + 0.42), 0), near = ramp(t, HOME, HOME + 0.45) * (1 - ramp(t, SIP - 0.2, SIP + 0.2)); family.forEach((f, i) => { ours.g.updateWorldMatrix(true, false); void i; f.g.updateWorldMatrix(true, true) })
        p.copy(DOOR); w.set(YARD.x + [0.22, 0.2, 0.0, -0.1][n], 0, YARD.z + 0.3); a3.set(YARD.x + [0.22, 0.2, 0.0, -0.1][Math.max(0, n - 1)], 0, YARD.z + 0.3); w.lerpVectors(a3, w, n ? ramp(t, POUR[n - 1] + 0.42, POUR[n - 1] + 0.56) : 1); p.lerp(w, near); p.y = floor(p.x, p.z) + 0.02 * Math.abs(Math.sin(t * 9)) * (near > 0 && near < 1 ? 1 : 0); gran.g.position.copy(p); gran.g.rotation.y = lerp(ry - 1.0 + 0.55 * no * Math.sin((t - NO) * 13), Math.PI + 0.1, near) ; gran.g.scale.setScalar(Math.max(0.01, 0.72 * here)); gran.g.visible = here > 0.02
        gran.arms[0].rotation.set(-2.6 * wave, 0, 0.4 * wave * Math.sin(t * 9)); gran.arms[1].rotation.set(lerp(-1.1, -2.3, near), 0, 0); gran.g.updateMatrix(); pot.position.set(0.12, lerp(0.26, 0.5, near), lerp(0.2, 0.17, near)).applyMatrix4(gran.g.matrix); pot.rotation.set(0, gran.g.rotation.y - Math.PI / 2, -0.75 * tip, 'YXZ'); pot.scale.setScalar(Math.max(0.01, 0.62 * here)); pot.visible = gran.g.visible
        family.forEach((f, i) => { const ask = hold(t, HOME + 0.1 + i * 0.08, HOME + 0.35 + i * 0.08, SIP + 1.6, SIP + 2), sip = hold(t, SIP - 0.1 + i * 0.05, SIP + 0.1 + i * 0.05, SIP + 0.5, SIP + 0.7); if (ask > 0) f.arms[0].rotation.set(lerp(-0.9, -1.45 - 0.75 * sip, ask), 0, 0.35 * sip); else if (i > 1) f.arms[0].rotation.set(0, 0, 0); if (ask > 0 && i < 2) f.g.rotation.y = lerp(Math.PI / 2, 0.1, ask); if (i > 1) f.g.position.y = 0.5 + 0.05 * hop(t, HOME + 0.1 + i * 0.05, HOME + 0.45 + i * 0.05); cups[i].visible = ask > 0.05 })
        steam.forEach((g, i) => { const k = (t * 0.7 + i / 9) % 1; g.visible = t > POUR[0] && t < SIP + 2 && here > 0.9; g.position.set(YARD.x + 0.22 - 0.1 * (i % 4) + 0.03 * Math.sin(k * 8 + i), YARD.y + 0.42 + 0.35 * k, YARD.z + 0.12); g.scale.setScalar(Math.max(0.01, 0.9 * k * (1 - k) * 3)) }); void sparks
      },
    }
  },
})

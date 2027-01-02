import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould } from '@/engine/stagecraft'
import { ground } from '../ground'
import { spruce } from '../models'
import { V, along, floor, folk, from, hush, nameOn, repaint, turnY } from '../stage'

export const title = 'The forest is behind you'
const YAW = 55, FUR = '#7d6848', DARK = '#574730', MOSS = '#6f8f3f', SKIN = '#b09468'

/** The same lump twice, about 0.4 high: once with a face, a tail and moss on his head, and once as everybody else sees him. */
const troll = (kit: Kit, g: T.Object3D) => {
  kit.ball(g, FUR, 0.165, 0, 0.17, -0.01, 0.17, 0.145); kit.ball(g, SKIN, 0.125, 0, 0.27, 0.055, 0.105, 0.1); kit.ball(g, SKIN, 0.044, 0, 0.245, 0.165, 0.046, 0.075); kit.ball(g, '#a07a54', 0.03, 0, 0.235, 0.232)
  for (const s of [-1, 1]) { const e = kit.cone(g, SKIN, 0.034, 0.13, s * 0.1, 0.28, 0.03, 6); e.rotation.z = -s * 1.25; kit.ball(g, DARK, 0.055, s * 0.075, 0.03, 0.05, 0.034, 0.08); kit.rod(g, FUR, [s * 0.14, 0.22, 0.02], [s * 0.185, 0.07, 0.07], 0.03); kit.ball(g, SKIN, 0.033, s * 0.187, 0.055, 0.08); kit.rod(g, DARK, [s * 0.02, 0.335, 0.13], [s * 0.085, 0.35, 0.115], 0.012) }
  for (const [x, z, r] of [[0, 0, 0.1], [-0.08, -0.03, 0.075], [0.08, -0.02, 0.07], [0.02, -0.09, 0.08]]) kit.ball(g, MOSS, r, x, 0.355, z, r * 0.62); kit.rod(g, DARK, [-0.05, 0.335, 0.148], [0.05, 0.335, 0.148], 0.002); kit.tube(g, FUR, [[0.08, 0.1, -0.12], [0.2, 0.06, -0.16], [0.25, 0.14, -0.12], [0.22, 0.22, -0.1]], 0.013); kit.ball(g, DARK, 0.032, 0.22, 0.23, -0.1)
}
const boulder = (kit: Kit, g: T.Object3D) => {
  const lump = (r: number, x: number, y: number, z: number, ry: number, rz: number, c: string, turn: number) => { const m = kit.mesh(g, new T.DodecahedronGeometry(1, 1), c, x, y, z), at = m.geometry.attributes.position; for (let i = 0; i < at.count; i++) { const k = 0.93 + 0.14 * dice(Math.round(at.getX(i) * 50), Math.round(at.getY(i) * 50) + turn); at.setXYZ(i, at.getX(i) * k, at.getY(i) * k, at.getZ(i) * k) } m.geometry.computeVertexNormals(); m.scale.set(r, ry, rz); return m }
  lump(0.175, 0, 0.16, -0.01, 0.18, 0.155, '#9b9c98', 1); lump(0.13, 0, 0.27, 0.05, 0.105, 0.1, '#a8a9a4', 2); lump(0.047, 0, 0.245, 0.16, 0.05, 0.07, '#a3a49f', 3); for (const s of [-1, 1]) { lump(0.06, s * 0.08, 0.03, 0.05, 0.04, 0.085, '#8b8c89', 4); lump(0.04, s * 0.165, 0.12, 0.04, 0.09, 0.045, '#92938f', 5) } for (const [x, z, r] of [[0, -0.01, 0.1], [-0.07, -0.04, 0.075], [0.07, -0.05, 0.075]]) kit.ball(g, '#879a62', r, x, 0.345, z, r * 0.45)
}

export default defineFinale({
  text: 'The painter John Bauer grew up in Jönköping, and was always out in the woods, looking for ideas among rocks and roots. Where anybody else saw a boulder, he saw a troll. His pictures for a book of fairy tales in 1907 made him known all over Sweden.',
  source: 'https://www.routesnorth.com/things-to-do-in-sweden/gnomes-trolls-inside-john-bauers-world/',

  // A painter in the woods gives a boulder a pair of eyes. Behind his back the forest gets up on its feet and comes closer to have a look, and stands still whenever he turns round. When they are found out, there is a hole in the forest where they used to stand. Then the sun comes up.
  show(stage) {
    const { kit, root, sound, perform } = stage, land = ground(), g = kit.live(root), DAB = 1.0, UP1 = 2.0, TURN = [2.95, 5.2, 7.3], BACK = [3.65, 6.0], SEEN = 7.75, CHEER = 8.7, SUN = 12.6, DAWN = 13.7, SIT = 15.2, PUT = 15.9, PEEK = 16.3, TAKE = 16.8, MISS = 17.9, END = 19.4
    const name = nameOn(stage, { at: [4.95, -0.75], wide: 12.2, deep: 1.25, yaw: YAW }), w0 = (YAW * Math.PI) / 180, right = V(Math.cos(w0), 0, -Math.sin(w0)), near = V(Math.sin(w0), 0, Math.cos(w0)), spot = (a: number, b: number, o = V()) => { o.set(4.95, 0, -0.75).addScaledVector(right, a).addScaledVector(near, b); return o.setY(floor(o.x, o.z)) }
    
    // A glade below the name. The easel stands to his left, so that he has the forest at his back.
    const A0 = -1.7, B0 = 4.15, ART = spot(A0, B0), EASEL = spot(A0 - 0.52, B0 + 0.12), glade = (x: number, z: number) => Math.hypot(x - ART.x, z - ART.z); hush(stage, undefined, { blocks: (x, z, r) => name.blocks(x, z, r) || glade(x, z) < 2.4 }); const SEAT0 = spot(A0 + 0.78, B0 + 0.42), LUNCH0 = spot(A0 + 1.12, B0 + 0.42)
    const u = repaint(stage, 'trolls', { ink: name.map, wood: { value: 0 }, bare: { value: 0 } }, {
      map: `if(kind==0.||kind==3.){${name.glsl('ink')}float d=length(max(abs(vec2(lu,lv))-vec2(3.75,.5),0.)),in1=1.-smoothstep(.25,.75,d+.3*n),gl=1.-smoothstep(1.9,2.6,distance(w.xz,vec2(${ART.x.toFixed(2)},${ART.z.toFixed(2)}))+.5*n);
        if(kind==0.)c=mix(c,mix(vec3(.085,.15,.085),vec3(.15,.22,.10),n),max(in1,gl)*wood*.85);
        c=mix(c,mix(vec3(.80,.83,.72),vec3(.92,.93,.86),n),bare*(1.-smoothstep(.088,.108,I.r+.016*(n-.5))));}`,
    }, (x, z, house) => { const q = name.blocks(x, z, house ? 0.42 : 0.36); return q ? 0.4 : glade(x, z) < 2.05 || Math.hypot(x - ART.x - near.x * 1.6, z - ART.z - near.z * 1.6) < 1.1 ? 0.3 : -1 }, 0.4)

    // ---------- everybody who stands in a letter ----------
    interface One { home: T.Vector3; stops: T.Vector3[]; size: number; go: number; tree: number }
    const homes = along(name.strokes, name.line.starts, 0.165).map((d) => name.put(d.x, d.y)), cast: One[] = []
    // They end up around him in rows, and leave the side of the audience open.
    const rows: T.Vector3[] = []; for (let r = 0.72, k = 0; rows.length < homes.length; r += 0.27, k++) { const n = Math.floor((r * (r < 1.2 ? 3.7 : 4.0)) / 0.3); for (let i = 0; i < n && rows.length < homes.length; i++) { const a = -w0 + Math.PI * 1.5 + ((i + 0.5 * (k % 2) + 0.25) / n - 0.5) * (r < 1.2 ? 3.7 : 4.0); const o = V(ART.x + Math.cos(a) * r, 0, ART.z + Math.sin(a) * r); if (o.distanceTo(EASEL.clone().setY(0)) < 0.42) continue; rows.push(o.setY(floor(o.x, o.z))) } }
    { const free = [...homes]; for (const to of rows) { let b = 0; free.forEach((h, i) => { if (h.distanceTo(to) < free[b].distanceTo(to)) b = i }); const home = free.splice(b, 1)[0], i = cast.length, at = (k: number) => { const o = home.clone().lerp(to, k); return o.setY(floor(o.x, o.z)) }; cast.push({ home, stops: [home, at(0.45), at(0.8), to], size: 0.88 + 0.22 * dice(i, 3), go: dice(i, 5), tree: 0.46 + 0.2 * dice(i, 2) }) } }
    const n = cast.length, HERO = cast.reduce((b, c, i) => (glade(c.home.x, c.home.z) < glade(cast[b].home.x, cast[b].home.z) ? i : b), 0), legs: [number, number][] = [[BACK[0] + 0.05, TURN[1] - 0.05], [BACK[1] + 0.05, TURN[2] - 0.05], [CHEER + 0.1, CHEER + 1.3]]
    const soft = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, emissive: '#5a4a30', emissiveIntensity: 0.14 }), live = crowd(g, mould((q) => troll(kit, q)), n, soft), dead = crowd(g, mould((q) => boulder(kit, q)), n, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true })), tops = [0, 1, 2].map((k) => crowd(g, mould((q) => spruce(kit, q, 0, 0, 1, 0, k)), Math.ceil(n / 3)))
    const eyes = crowd(g, mould((q) => { for (const k of [-1, 1]) { kit.ball(q, '#fff3b0', 0.036, k * 0.052, 0, 0, 0.038, 0.016); kit.ball(q, '#1f1a16', 0.017, k * 0.048, -0.003, 0.012, 0.019, 0.01) } }), n, new T.MeshBasicMaterial({ vertexColors: true })); for (const c of [live, dead, ...tops]) c.mesh.castShadow = true
    for (let i = 0; i < n; i++) { const c = new T.Color(['#ffffff', '#f3e6d0', '#e4e8d4', '#ffeedd'][i % 4]).multiplyScalar(0.86 + 0.2 * dice(i, 8)); live.tint(i, c); dead.tint(i, new T.Color('#ffffff').multiplyScalar(0.88 + 0.22 * dice(i, 9))) }
    // The forest around the letters is a little thicker than usual, so that a hole in it is seen.
    const more: { p: T.Vector3; h: number }[] = []; for (let i = 0; i < 5200 && more.length < 620; i++) { const o = spot((dice(i, 41) - 0.5) * 14.4, (dice(i, 42) - 0.5) * 4.4), q = name.blocks(o.x, o.z, 0.4), l = land.near(o.x, o.z, 0.15); if (q || l || glade(o.x, o.z) < 2.3 || !land.own(o.x, o.z) || land.clear(o.x, o.z) < 0.12 || land.homes.some((h) => Math.hypot(h.x - o.x, h.z - o.z) < 0.34) || more.some((m) => Math.hypot(m.p.x - o.x, m.p.z - o.z) < 0.25)) continue; more.push({ p: o, h: 0.36 + 0.2 * dice(i, 43) }) }
    const thick = [0, 1, 2].map((k) => crowd(g, mould((q) => spruce(kit, q, 0, 0, 1, 0, k)), Math.ceil(more.length / 3))); thick.forEach((c) => (c.mesh.castShadow = true))

    // ---------- the painter ----------
    const man = folk(kit, g, '#5b6f92', { hair: '#4a3626', trousers: '#4a4038' }, 0.92); kit.ball(man.g, '#8a2f3a', 0.115, 0.015, 0.51, -0.02, 0.04, 0.11); kit.box(man.g, '#e2b04a', 0.12, 0.05, 0.02, 0, 0.33, 0.085); const brush = kit.live(man.arms[0], -0.02, -0.19, 0); kit.rod(brush, '#c9a36a', [0, 0.02, 0], [0, -0.02, 0.17], 0.009); kit.ball(brush, '#fff3b0', 0.016, 0, -0.022, 0.18)
    const palette = kit.live(man.arms[1], 0.03, -0.2, 0.03); kit.ball(palette, '#b98a54', 0.09, 0, 0, 0, 0.012, 0.07); for (let i = 0; i < 4; i++) kit.ball(palette, ['#fff3b0', '#6f8f3f', '#7d6848', '#d8433c'][i], 0.016, -0.045 + i * 0.03, 0.014, 0.02 * (i % 2 ? 1 : -1), 0.008)
    const easel = kit.live(g); easel.position.copy(EASEL); easel.rotation.y = w0 + 0.75; for (const [x, z] of [[-0.18, 0.02], [0.18, 0.02], [0, -0.3]]) kit.rod(easel, '#8a6240', [x, 0, z], [x * 0.3, 0.82, -0.08], 0.014); const sheet = kit.live(easel, 0, 0.47, 0.03); sheet.rotation.x = -0.12; kit.box(sheet, '#8a6240', 0.5, 0.03, 0.06, 0, -0.22, 0.02); kit.box(sheet, '#4d6a86', 0.48, 0.42, 0.022, 0, -0.19, 0)
    { const flat = (c: string, x: number, yy: number, r: number, ry: number, z = 0.012) => kit.ball(sheet, c, r, x, yy, z, ry, 0.004); kit.box(sheet, '#4f6a44', 0.48, 0.09, 0.026, 0, -0.19, 0); for (const x of [-0.18, -0.12, 0.13, 0.2]) kit.cut(sheet, '#26384a', [[-0.035, 0], [0.035, 0], [0, 0.22]], 0.004, x, -0.11, 0.012); flat('#8d8f8a', 0, -0.05, 0.12, 0.115, 0.014); flat('#a6a7a1', 0, 0.02, 0.09, 0.07, 0.017); flat('#7d9a52', 0, 0.075, 0.075, 0.025, 0.02) }
    const dabs = [[-0.035, 0.03], [0.035, 0.03], [0, 0]].map(([x, yy], i) => { const o = kit.live(sheet, x, yy, 0.024); if (i < 2) { kit.ball(o, kit.lit('#fff3b0'), 0.024, 0, 0, 0, 0.026, 0.004); kit.ball(o, '#1f1a16', 0.01, 0, -0.002, 0.004, 0.012, 0.003) } else kit.ball(o, '#b08458', 0.024, 0, -0.012, 0, 0.034, 0.006); return o })

    // ---------- breakfast: the painter sits down on somebody ----------
    const pick = (to: T.Vector3, not = -1) => cast.reduce((b, c, i) => (i !== not && c.stops[3].distanceTo(to) < cast[b].stops[3].distanceTo(to) ? i : b), not ? 0 : 1), S = pick(SEAT0), L = pick(LUNCH0, S); cast[S].stops[3] = SEAT0; cast[L].stops[3] = LUNCH0; for (const i of [S, L]) { cast[i].size = i === L ? 1 : 0.92; cast[i].tree = 0 }
    const bread = kit.live(g); kit.box(bread, '#e2bd7c', 0.17, 0.03, 0.12); kit.box(bread, '#f2c230', 0.18, 0.014, 0.13, 0, 0.03, 0); kit.box(bread, '#5f9a3c', 0.185, 0.01, 0.12, 0, 0.043, 0); kit.box(bread, '#e2bd7c', 0.17, 0.03, 0.12, 0, 0.052, 0); const cup = kit.live(man.arms[0], -0.02, -0.21, 0.04); kit.disk(cup, '#c8372d', 0.035, 0.06); const flask = kit.live(man.arms[1], 0.02, -0.21, 0.04); kit.disk(flask, '#4f7f98', 0.035, 0.17, 0, -0.05, 0); kit.disk(flask, '#d9dde0', 0.025, 0.03, 0, 0.12, 0)
    const paw = kit.live(g), sleeve = kit.live(g); kit.ball(paw, SKIN, 0.042); for (let i = -1; i <= 1; i++) kit.ball(paw, SKIN, 0.018, i * 0.026, 0.01, 0.035); kit.disk(sleeve, FUR, 0.03, 1, 0, 0, 0, 0.024, 8)
    /** In front of somebody, seen from where the audience is. */
    const local = (o: T.Vector3, a: number, y: number, b: number) => V(o.x, o.y + y, o.z).addScaledVector(right, a).addScaledVector(near, b)

    const p = V(), q = V(), w = V(), turn = new T.Quaternion(), tilt = new T.Quaternion(), Z = V(0, 0, 1), shape = V(), none = new T.Quaternion(), sunAt = (o: T.Vector3) => SUN + 0.75 * part(-o.clone().sub(ART).dot(right), -2.4, 2.4), MID = spot(0, 0.9).setY(0.7).toArray() as [number, number, number], HIM = local(ART, -0.1, 0.4, -0.1).toArray() as [number, number, number], FOOD = local(LUNCH0, -0.12, 0.36, 0).toArray() as [number, number, number]
    const steps = [0, 1].flatMap((k) => beat(legs[k][0], 0.17, Math.floor((legs[k][1] - legs[k][0]) / 0.17), (i) => { sound.note([57, 60, 64, 60, 56, 59, 64, 59][i % 8] - 12, { voice: 'wood', dur: 0.06, vol: 0.13 }); sound.hiss({ from: 500, to: 300, dur: 0.06, vol: 0.05 }) }))
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.3, 2, () => sound.hiss({ from: 2600, to: 3400, dur: 0.16, vol: 0.05 })), ...[0, 0.24].map((d): Cue => [DAB + d, () => sound.note(86 + d * 20, { voice: 'glass', dur: 0.25, vol: 0.12 })]), ...beat(UP1, 0.1, 7, (i) => sound.note([88, 83, 91, 86, 95][i % 5], { voice: 'glass', dur: 0.12, vol: 0.045 })), ...steps,
        ...[TURN[0], TURN[1]].map((t): Cue => [t, () => { sound.note(45, { voice: 'wood', dur: 0.15, vol: 0.25 }); sound.tune('69:.5 68:1', { bpm: 190, voice: 'glass', vol: 0.07, delay: 0.25 }) }]), [TURN[2], () => sound.note(40, { voice: 'wood', dur: 0.2, vol: 0.3 })], ...beat(SEEN, 0.05, 12, (i) => sound.note([88, 83, 91, 86, 95][i % 5], { voice: 'glass', dur: 0.12, vol: 0.055 })), [SEEN + 0.35, () => sound.glide(300, 900, { dur: 0.3, vol: 0.12, type: 'triangle' })],
        [CHEER, () => sound.tune('57:.5 60:.5 64:1 60:.5 64:.5 69:2', { bpm: 230, voice: 'brass', vol: 0.09 })], ...beat(CHEER, 0.24, 8, (i) => sound.note(i % 2 ? 40 : 33, { voice: 'wood', dur: 0.14, vol: 0.28 })), chord(sound, CHEER + 1.7, [45, 52, 57, 60, 64], { dur: 2 }), [SUN - 0.3, () => sound.hiss({ from: 400, to: 2600, dur: DAWN - SUN, vol: 0.09 })], ...beat(SUN, 0.055, 15, (i) => sound.note([79, 74, 81, 72, 77, 84][i % 6] - 12, { voice: 'wood', dur: 0.05, vol: 0.14 })), chord(sound, SUN + 0.8, [45, 57, 61, 64, 69], { dur: 2.2 }), [DAWN, () => perform('chaparral')],
        [SIT, () => sound.note(45, { voice: 'wood', dur: 0.15, vol: 0.2 })], [PUT + 0.2, () => sound.hiss({ from: 900, to: 1500, dur: 0.6, vol: 0.07 })], [PEEK, () => sound.tune('86:.5 89:.5', { bpm: 280, voice: 'glass', vol: 0.12 })], [TAKE + 0.25, () => sound.glide(500, 180, { dur: 0.25, vol: 0.12, type: 'triangle' })], ...beat(TAKE + 0.55, 0.17, 4, () => sound.hiss({ from: 1700, to: 700, dur: 0.09, vol: 0.13 })), [MISS, () => sound.tune('60:1 59:2', { bpm: 240, voice: 'wood', vol: 0.15 })], [END - 0.7, () => sound.tune('81:.5 86:1', { bpm: 260, voice: 'glass', vol: 0.12 })],
      ],
      shots: [{ at: 0, turn: from(YAW + 6), pitch: 19, near: 0.085, target: HIM }, { at: UP1 - 0.2, turn: from(YAW + 6), pitch: 19, near: 0.085, target: HIM }, { at: BACK[0], turn: from(YAW + 3), pitch: 24, near: 0.16, target: local(ART, 0.2, 0.4, -1.1).toArray() as [number, number, number] }, { at: SEEN, turn: from(YAW + 3), pitch: 24, near: 0.15, target: local(ART, 0.1, 0.4, -0.7).toArray() as [number, number, number] }, { at: CHEER + 0.1, turn: from(YAW + 2), pitch: 26, near: 0.17, target: local(ART, 0, 0.4, -0.7).toArray() as [number, number, number] }, { at: CHEER + 1.7, turn: from(YAW), pitch: 52, near: 0.42, target: MID }, { at: DAWN + 0.2, turn: from(YAW), pitch: 52, near: 0.42, target: MID },
        { at: SIT + 0.5, turn: from(YAW - 6), pitch: 22, near: 0.11, target: FOOD }, { at: END, turn: from(YAW - 6), pitch: 21, near: 0.105, target: FOOD }],
      light: (t) => { const day = ramp(t, SUN - 0.6, DAWN + 0.2); return { night: 0.3 * ramp(t, 0, 0.8) * (1 - day), sky: day < 0.5 ? ['#4a6480', '#c9c9a0'] : ['#7f9fdc', '#ffd9a8'], sun: day < 0.5 ? '#cfd8b4' : '#ffd6a0', much: 0.9 * hold(t, 0, 0.8, END - 0.8, END) } },
      play(t) {
        u.clock.value = t; u.wood.value = ramp(t, 0, 1); u.bare.value = ramp(t, BACK[0], BACK[1]); more.forEach((m, i) => thick[i % 3].put(Math.floor(i / 3), m.p, turnY(turn, i), m.h * ramp(t, 0.1 + 0.4 * dice(i, 6), 0.7 + 0.4 * dice(i, 6)))); for (let i = more.length; i < thick[0].n * 3; i++) thick[i % 3].put(Math.floor(i / 3), p, turn, 0); thick.forEach((c) => c.send())
        const sees = Math.max(hold(t, TURN[0] - 0.1, TURN[0] + 0.1, BACK[0] - 0.1, BACK[0] + 0.1), hold(t, TURN[1] - 0.1, TURN[1] + 0.1, BACK[1] - 0.1, BACK[1] + 0.1), ramp(t, TURN[2] - 0.05, TURN[2] + 0.15))
        cast.forEach((c, i) => {
          const leg = t < legs[0][1] + 0.2 ? 0 : t < legs[1][1] + 0.2 ? 1 : 2, [a, b] = legs[leg], late = 0.3 * c.go * (b - a), k = part(t, a + late * 0.5, b - 0.3 * (1 - c.go) * (b - a) * 0.4), from = c.stops[leg], to = c.stops[leg + 1], run = k > 0 && k < 1 ? 1 : 0, stone = part(t, sunAt(c.stops[3]), sunAt(c.stops[3]) + 0.12)
          p.lerpVectors(from, to, ramp(k, 0, 1)); p.y = floor(p.x, p.z)
          // Whoever keeps still under his tree is a tree.
          const up = i === HERO && t < legs[0][0] ? hold(t, UP1, UP1 + 0.3, TURN[0] - 0.1, TURN[0]) : t < legs[0][0] ? hold(t, UP1 + 0.2 + 0.5 * c.go, UP1 + 0.45 + 0.5 * c.go, TURN[0] - 0.15, TURN[0]) * (c.go > 0.55 ? 0.75 : 0) : t < SEEN ? Math.max(hold(t, legs[0][0] - 0.1, legs[0][0] + 0.12, legs[0][1] - 0.1, legs[0][1] + 0.08), hold(t, legs[1][0] - 0.1, legs[1][0] + 0.12, legs[1][1] - 0.1, legs[1][1] + 0.08)) : ramp(t, SEEN + 0.3 * c.go, SEEN + 0.3 * c.go + 0.2)
          const joy = hold(t, CHEER, CHEER + 0.2, SUN - 0.5, SUN - 0.2), yaw = run ? Math.atan2(to.x - from.x, to.z - from.z) : t < legs[0][0] ? w0 : Math.atan2(ART.x - p.x, ART.z - p.z), sit = i === S || i === L
          p.y += -0.37 * c.size * (1 - up) + run * 0.09 * Math.abs(Math.sin(t * 13 + i * 2)) + 0.12 * joy * Math.abs(Math.sin(t * 7.5 + i)); turnY(turn, lerp(yaw, w0, stone)); if (run) turn.multiply(tilt.setFromAxisAngle(Z, 0.16 * Math.sin(t * 13 + i)))
          const squash = 1 + 0.16 * hold(t, sunAt(c.stops[3]), sunAt(c.stops[3]) + 0.05, sunAt(c.stops[3]) + 0.08, sunAt(c.stops[3]) + 0.24); shape.set(c.size * squash, c.size, c.size * squash); const seen = up > 0.02 || t > SEEN
          live.put(i, p, turn, seen && stone < 1 ? shape : 0); let rock: T.Vector3 | number = stone > 0 ? shape : 0; if (i === L && t > TAKE) { const m = hold(t, TAKE + 0.5, TAKE + 0.6, MISS - 0.25, MISS - 0.1) * Math.abs(Math.sin(t * 18)); rock = w.set(c.size * (1 + 0.09 * m), c.size * (1 - 0.07 * m), c.size) } dead.put(i, p, turn, rock)
          const blink = Math.sin(t * 1.7 + i * 2.6) > 0.97 ? 0.1 : 1; let lid = ramp(up, 0.5, 0.9) * blink * (1 - stone); if (i === L && t > SIT) lid = hold(t, PEEK, PEEK + 0.12, MISS - 0.08, MISS) + ramp(t, END - 0.75, END - 0.65)
          q.set(0, 0.292 * shape.y, 0.142 * shape.z).applyQuaternion(turn).add(p); eyes.put(i, q, turn, lid > 0.02 ? w.set(c.size, c.size * Math.min(1, lid), c.size) : 0)
          // And the tree goes wherever he goes.
          p.y += 0.36 * c.size; tops[i % 3].put(Math.floor(i / 3), p, sit ? none : turn, sit && t > legs[2][0] ? 0 : (sit ? 0.5 : c.tree) * ramp(t, 0.1, 0.6))
        }); for (let i = n; i < tops[0].n * 3; i++) tops[i % 3].put(Math.floor(i / 3), p, turn, 0); for (const c of [live, dead, eyes, ...tops]) c.send()
        // ---------- two dots of yellow, and one of brown ----------
        dabs.forEach((o, i) => { const at = i < 2 ? DAB + i * 0.24 : DAB - 0.35, k = part(t, at, at + 0.12); o.visible = k > 0; o.scale.setScalar(Math.max(0.01, pop(k))) })
        const fright = hop(t, SEEN + 0.25, SEEN + 0.65), shows = hold(t, CHEER - 0.4, CHEER, DAWN, DAWN + 0.3), dab = Math.max(...[DAB - 0.35, DAB, DAB + 0.24, 1.8, 4.1, 4.7, 6.4, 6.9].map((a) => hold(t, a - 0.14, a - 0.02, a + 0.04, a + 0.14))), work = (1 - sees) * (1 - ramp(t, TURN[2], TURN[2] + 0.1)), walk = ramp(t, DAWN + 0.2, SIT - 0.2), sit = ramp(t, SIT - 0.2, SIT + 0.05), FRONT = local(SEAT0, 0, 0, 0.3)
        p.lerpVectors(ART, FRONT, walk); p.y = floor(p.x, p.z) + 0.03 * Math.abs(Math.sin(t * 11)) * (walk > 0 && walk < 1 ? 1 : 0); p.lerp(local(SEAT0, 0, 0.2, 0.05), sit); p.y += 0.18 * fright + 0.1 * hop(sit, 0, 1); man.g.position.copy(p); const atWork = Math.atan2(EASEL.x - ART.x, EASEL.z - ART.z), toWood = w0 + Math.PI
        const pour = hold(t, PUT + 0.2, PUT + 0.5, MISS - 0.5, MISS - 0.25), puts = hold(t, PUT - 0.3, PUT - 0.05, PUT + 0.05, PUT + 0.2), feel = hold(t, MISS - 0.15, MISS + 0.05, END, END + 1); let dir = lerp(atWork + 0.0, toWood - (toWood - atWork > Math.PI ? Math.PI * 2 : 0), sees); dir = lerp(dir, w0 + 0.3, Math.max(shows, walk)); if (walk > 0) dir = walk < 1 ? w0 + 1.3 : lerp(w0 + 1.3, w0, sit) + 0.5 * puts - 0.55 * pour + 0.95 * feel; man.g.rotation.set(0.12 * feel, dir, 0)
        const wave = 0.3 * Math.sin(t * 10) * shows; man.arms[0].rotation.x = sit > 0.5 ? -1.1 * pour - 0.6 : -1.45 * work - 0.22 * dab * work - 2.6 * fright - 2.2 * shows + wave; man.arms[1].rotation.x = sit > 0.5 ? -0.6 - 0.9 * pour - 0.8 * Math.max(puts, feel) : -0.85 - 1.6 * fright - 1.4 * shows - wave; brush.visible = palette.visible = t < DAWN + 0.2; cup.visible = flask.visible = t > PUT + 0.15; flask.rotation.x = -1.3 * pour
        // ---------- his sandwich, or whose is it ----------
        man.g.updateMatrixWorld(true); const held = man.arms[1].localToWorld(V(0.02, -0.2, 0.05)), rest = local(LUNCH0, 0, 0.35, 0), mouth = local(LUNCH0, 0, 0.2, 0.14), down = ramp(t, PUT - 0.2, PUT), grab = ramp(t, TAKE + 0.2, TAKE + 0.5); bread.visible = walk >= 1 && grab < 1; bread.position.lerpVectors(held, rest, down).lerp(mouth, grab); bread.rotation.y = w0 + 0.2; bread.scale.setScalar(1 - 0.45 * grab)
        const reach = hold(t, TAKE - 0.15, TAKE + 0.15, TAKE + 0.5, TAKE + 0.7), hip = local(LUNCH0, 0.14, 0.17, 0.06), goal = local(bread.position, 0.07, 0.03, 0.05); paw.visible = sleeve.visible = reach > 0.03; paw.position.lerpVectors(hip, goal, reach); q.subVectors(paw.position, hip); sleeve.position.copy(hip); sleeve.scale.set(1, Math.max(0.01, q.length()), 1); if (q.lengthSq() > 1e-6) sleeve.quaternion.setFromUnitVectors(V(0, 1, 0), q.normalize())
      },
    }
  },
})

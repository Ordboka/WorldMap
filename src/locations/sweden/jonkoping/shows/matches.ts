import * as T from 'three'
import { dice, hold, lerp, part, ramp } from '@/engine/ease'
import { defineFinale } from '@/engine/party'
import { away, beat, chord, crowd, mould } from '@/engine/stagecraft'
import { nearest } from '../../land'
import { ground } from '../ground'
import { V, along, floor, folk, from, hush, nameOn, repaint, turnY } from '../stage'

export const title = 'Make a wish'
const WOOD = '#e8cb94', HEAD = '#8f2f24', YELLOW = '#e9bf3a'

/** A flame, 1 high, and what is inside it. */
const flame = (k = 1) => new T.LatheGeometry([[0, 0], [0.2, 0.08], [0.27, 0.24], [0.23, 0.44], [0.12, 0.7], [0, 1]].map(([r, y]) => new T.Vector2(r * k, y * k)), 7)

export default defineFinale({
  text: 'At its busiest, the match factory gave work to about 2,000 people, a third of everybody in Jönköping. The first wooden factory, from 1848, is now a museum about matches. There are only three of those in the world, and children may make a box of their own.',
  source: 'https://jkpg.com/en/experiences/tandsticksmuseet',

  // The whole county is dark. In Jönköping they have stood a match beside every road, and light the first. The flame runs down the real roads, every village it passes wakes up, and in the middle it writes the name. It looks like a birthday cake, so a girl in Vetlanda blows. And then she wants to do it again.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), g = kit.live(root), STRIKE = 1.5, GO = 2.35, LIT = 9.4, BREATH = 11.3, BLOW = 12.2, DARK = 13.5, SCRATCH = 15.7, AGAIN = 16.6, END = 19.2, SPEED = 3.1
    for (const o of root.parent?.children ?? []) if (o instanceof T.Sprite) away(root, o)
    const name = nameOn(stage, { at: [1.5, 1.6], wide: 12.6, deep: 1.3 }), HOLE = name.put(3.3, 0), GIRL = V(8.55, 0, 2.15), START = V(-0.62, 0, -5.42), wayOf = (id: string) => land.way(id); hush(stage, undefined, name)

    // ---------- where the flame goes, and when ----------
    const e4 = wayOf('e4'), east = wayOf('r40east'), main = wayOf('stambanan'), S0 = nearest(e4, START), T4 = (d: number) => GO + 0.15 + Math.abs(d - S0) / SPEED, meet = (a: typeof e4, x: number, z: number) => nearest(a, { x, z }), E0 = GO + 0.35, M0 = meet(main, 4.75, -3.2), Me = E0 + meet(east, 4.75, -3.2) / SPEED
    const roads: [typeof e4, (d: number) => number][] = [[e4, T4], [east, (d) => E0 + d / SPEED], [main, (d) => Me + Math.abs(d - M0) / SPEED], [wayOf('r40'), (d) => T4(meet(e4, -2.0, -3.3)) + (wayOf('r40').long - d) / SPEED], [wayOf('r31'), (d) => E0 + meet(east, 5.2, -3) / SPEED + d / SPEED], [wayOf('r27'), (d) => T4(meet(e4, -3.6, 6.9)) + (wayOf('r27').long - d) / SPEED]]
    const posts = roads.flatMap(([w, at], r) => { const out: { p: T.Vector3; on: number; up: boolean; turn: number }[] = []; for (let d = 0.15; d < w.long; d += 0.3) { const q = w.at(d), side = (w.wide / 2 + 0.05) * (r % 2 ? 1 : -1), x = q.x - q.dz * side, z = q.z + q.dx * side; if (!land.own(x, z) || !land.inside(x, z) || name.near(x, z).far < 0.34) continue; out.push({ p: V(x, Math.max(floor(x, z), q.y), z), on: at(d), up: false, turn: dice(d, r) * 3 }) } return out })
    // Where a road runs into a letter, the letter takes over.
    const doors = roads.slice(0, 3).flatMap(([w, at]) => { let best = 9, d0 = 0; for (let d = 0; d < w.long; d += 0.1) { const q = w.at(d), f = name.near(q.x, q.z).far, t = at(d); if (f < 0.12 && t < best + 4 && (best === 9 || t < best)) { best = t; d0 = d } } return best < 9 ? [{ p: w.at(d0), t: best }] : [] }), begin = Math.min(...doors.map((d) => d.t))
    const cake = along(name.strokes, name.line.starts, 0.115).map((d) => { const p = name.put(d.x, d.y), near = Math.min(...doors.map((o) => o.t - begin + Math.hypot(o.p.x - p.x, o.p.z - p.z) / 2.5)); return { p, on: near, up: true, turn: d.turn } }), last = Math.max(...cake.map((c) => c.on)); cake.forEach((c) => (c.on = lerp(begin, LIT, c.on / last)))
    const all = [...posts, ...cake], n = all.length, reach = (x: number, z: number) => BLOW + 0.1 + Math.hypot(x - GIRL.x, z - GIRL.z) / 15, fuse = (x: number, z: number) => { let t = 9, d = 9; for (const o of all) { const e = Math.hypot(o.p.x - x, o.p.z - z); if (e < d) { d = e; t = o.on } } return Math.min(LIT + 0.6, t + 0.25 + d * 0.35) }
    // A window that is awake is brighter than the night, and the wind bends every tree away from her.
    const u = repaint(stage, 'matches', { ink: name.map, gust: { value: -1 }, warm: { value: 0 }, away: { value: 0 } }, {
      when: fuse, panes: `float on=smoothstep(when,when+.12,clock)*(1.-smoothstep(-.4,0.,gust-distance(home,vec2(${GIRL.x},${GIRL.z}))));lamp=on*2.4;`,
      shape: `if(kind==1.){vec2 f=home.xy-vec2(${GIRL.x},${GIRL.z});float d=length(f),b=smoothstep(-2.6,-.3,gust-d)*(1.-smoothstep(0.,4.5,gust-d)),h=max(0.,w.y-home.w-.05);w.xz+=normalize(f)*h*b*1.1;w.y-=h*b*.38;}`,
      map: `if(kind==0.||kind==3.){${name.glsl('ink')}float k=(1.-smoothstep(.03,.24,I.r));glow+=vec3(1.,.42,.10)*k*k*warm*.19;c=mix(c,vec3(.04,.03,.03),away*(1.-smoothstep(.05,.075,I.r+.02*(n-.5))));glow+=vec3(1.,.13,.02)*(1.-smoothstep(.02,.07,I.r))*away*(.30+.30*sin(clock*3.+n*20.+w.x*3.));}`,
    }, (x, z, house) => (name.blocks(x, z, house ? 0.4 : 0.33) || Math.hypot(x - HOLE.x, z - HOLE.z) < 0.75 || Math.hypot(x - GIRL.x + 0.1, z - GIRL.z - 0.3) < 0.75 ? 0.5 : Math.hypot(x - START.x - 0.1, z - START.z - 0.35) < 0.55 && !house ? 0.1 : -1))
    const STICK = [0.2, 0.32], stick = crowd(g, mould((q) => { kit.box(q, WOOD, 0.05, 1, 0.05); kit.ball(q, HEAD, 0.05, 0, 1, 0, 0.13) }), n), burnt = new T.Color('#2f2624'), fresh = new T.Color('#ffffff'), mix = new T.Color()
    const light = new T.MeshBasicMaterial({ color: '#ff7a1c', transparent: true, opacity: 0.75, depthWrite: false }), core = new T.MeshBasicMaterial({ color: '#ffd466' }), pool = new T.MeshBasicMaterial({ color: '#ff8a30', transparent: true, opacity: 0.075, blending: T.AdditiveBlending, depthWrite: false })
    const outer = crowd(g, flame(), n, light), inner = crowd(g, flame(0.6), n, core), pools = crowd(g, new T.CircleGeometry(1, 16).rotateX(-Math.PI / 2), n, pool), puffs = crowd(g, new T.SphereGeometry(1, 6, 4), Math.ceil(n / 3), new T.MeshStandardMaterial({ color: '#aeb6c6', transparent: true, opacity: 0.35, depthWrite: false }))

    // ---------- the people ----------
    const torch = (p: T.Object3D) => { const o = kit.live(p), hot = kit.live(o, 0, 0.3, 0); kit.box(o, WOOD, 0.035, 0.3, 0.035); kit.ball(o, HEAD, 0.042, 0, 0.3, 0, 0.055); for (const [k, m] of [[0.3, light], [0.18, core]] as const) { const q = new T.Mesh(flame(k), m); q.userData.keep = true; hot.add(q) } const shine = kit.halo(o, '#ffb04a', 2, 0, 0.42, 0, { strength: 0.75, always: true }); return { o, hot, shine } }
    const box = (p: T.Object3D) => { const o = kit.live(p); kit.box(o, YELLOW, 0.2, 0.09, 0.12); kit.box(o, '#5a2a22', 0.17, 0.07, 0.125, 0, 0.01, 0); kit.box(o, '#b8322a', 0.17, 0.004, 0.1, 0, 0.09, 0); return o }
    const men = [['#2f6fae', '#3a3a44'], ['#b8573c', undefined]].map(([c, hat], i) => { const f = folk(kit, g, c!, { hat, scarf: '#f0e6cc', trousers: '#33384a', skirt: i ? '#4a4258' : undefined }, 0.8); f.g.position.copy(i ? V(START.x + 0.42, 0, START.z + 0.05) : V(START.x, 0, START.z + 0.26)); f.g.position.y = floor(f.g.position.x, f.g.position.z); return f }), first = torch(g), his = box(men[0].arms[1]); his.position.set(0.02, -0.21, 0.06)
    const girl = folk(kit, g, '#e8a0b4', { skirt: '#b84a6a', scarf: '#f7f1e4', hair: '#e2c069' }, 0.95), hers = torch(g), hbox = box(girl.arms[1]); GIRL.y = floor(GIRL.x, GIRL.z); hbox.position.set(0.02, -0.21, 0.06)
    const breath = crowd(g, new T.SphereGeometry(1, 7, 5), 40, new T.MeshBasicMaterial({ color: '#dfe9f6', transparent: true, opacity: 0.4, depthWrite: false })), G = cake.filter((c) => c.p.x > 6.6).reduce((a, b) => (Math.hypot(b.p.x - GIRL.x, b.p.z - GIRL.z) < Math.hypot(a.p.x - GIRL.x, a.p.z - GIRL.z) ? b : a)), again = [...cake].sort((a, b) => a.p.distanceTo(G.p) - b.p.distanceTo(G.p)).slice(0, 9)
    const p = V(), q = V(), w = V(), turn = new T.Quaternion(), POST = posts.reduce((a, b) => (Math.hypot(b.p.x - START.x, b.p.z - START.z) < Math.hypot(a.p.x - START.x, a.p.z - START.z) ? b : a)).p
    const MID: [number, number, number] = [1.5, 0.6, 0.8], HERS: [number, number, number] = [GIRL.x - 0.75, GIRL.y + 0.35, GIRL.z - 0.35]
    return {
      seconds: END,
      cues: [
        [0.4, () => sound.tune('57:1 60:1 64:2', { bpm: 170, voice: 'glass', vol: 0.06 })], [STRIKE - 0.1, () => sound.hiss({ from: 1600, to: 5200, dur: 0.4, vol: 0.3 })], [STRIKE + 0.12, () => { sound.hiss({ from: 5200, to: 1300, dur: 0.8, vol: 0.2 }); sparks.burst(V(START.x + 0.12, floor(START.x, START.z) + 0.4, START.z + 0.4), { n: 18, colors: ['#ffd76a', '#ff8f3b', '#fff6dd'], speed: 0.8, up: 0.9, size: 0.022 }) }],
        [GO, () => sound.hiss({ from: 700, to: 3200, dur: LIT - GO, vol: 0.11 })], ...beat(GO + 0.1, 0.2, 34, (i) => sound.note([52, 59, 64, 55, 62, 67, 57, 64, 69][(i * 2 + Math.floor(i / 9)) % 9] + (i > 16 ? 12 : 0), { voice: i % 2 ? 'wood' : 'glass', dur: 0.25, vol: 0.05 + 0.0015 * i })), chord(sound, begin + 0.1, [40, 52, 59, 64], { dur: LIT - begin, vol: 0.03 }), chord(sound, LIT, [43, 55, 59, 62, 67, 71], { dur: 2 }), [LIT + 0.2, () => sound.tune('79:.5 83:.5 86:1', { bpm: 170, voice: 'glass', vol: 0.08 })],
        [BREATH, () => sound.hiss({ from: 700, to: 1700, dur: 0.8, vol: 0.13 })], [BLOW, () => sound.hiss({ from: 2400, to: 200, dur: 1.8, vol: 0.4 })], [BLOW + 0.1, () => sound.glide(700, 80, { dur: 1.5, vol: 0.09 })], [DARK + 0.5, () => sound.tune('62:1 57:2', { bpm: 130, voice: 'wood', vol: 0.12 })], ...beat(DARK + 1.1, 0.19, 5, (i) => sound.hiss({ from: 2300 - i * 60, to: 1500, dur: 0.06, vol: 0.09 })),
        [SCRATCH - 0.1, () => sound.hiss({ from: 1600, to: 5200, dur: 0.35, vol: 0.28 })], [SCRATCH + 0.1, () => { sound.hiss({ from: 5200, to: 1300, dur: 0.6, vol: 0.18 }); perform('match') }], ...beat(AGAIN, 0.14, 9, (i) => sound.note(67 + [0, 4, 7, 12, 16, 19, 24, 28, 31][i], { voice: 'glass', dur: 0.5, vol: 0.08 })), chord(sound, AGAIN + 1.2, [43, 55, 62, 67, 71], { dur: 1.3, vol: 0.03 }),
      ],
      shots: [{ at: 0, turn: from(20), pitch: 25, near: 0.075, target: [START.x + 0.2, 0.7, START.z + 0.1] }, { at: GO - 0.1, turn: from(17), pitch: 26, near: 0.08, target: [START.x + 0.2, 0.7, START.z + 0.1] }, { at: GO + 1.7, turn: from(10), pitch: 38, near: 0.42, target: [0.9, 0.6, -3.4] }, { at: begin + 0.6, turn: from(5), pitch: 43, near: 0.64, target: [1, 0.6, -0.4] }, { at: LIT - 0.4, turn: from(2), pitch: 46, near: 0.53, target: [1.4, 0.6, 0.4] }, { at: LIT + 0.9, turn: from(2), pitch: 46, near: 0.51, target: MID }, { at: BREATH + 0.2, turn: from(20), pitch: 22, near: 0.125, target: HERS }, { at: BLOW + 0.12, turn: from(24), pitch: 23, near: 0.14, target: HERS }, { at: DARK + 0.1, turn: from(5), pitch: 44, near: 0.54, target: MID },
        { at: DARK + 0.8, turn: from(4), pitch: 44, near: 0.53, target: MID }, { at: SCRATCH, turn: from(16), pitch: 26, near: 0.095, target: [GIRL.x - 0.2, GIRL.y + 0.35, GIRL.z - 0.1] }, { at: AGAIN - 0.1, turn: from(17), pitch: 27, near: 0.11, target: [GIRL.x - 0.35, GIRL.y + 0.3, GIRL.z - 0.15] }, { at: END, turn: from(14), pitch: 33, near: 0.24, target: [GIRL.x - 1.2, GIRL.y + 0.2, GIRL.z - 0.6] }],
      light: (t) => ({ night: 0.97 * hold(t, 0, 0.7, END - 0.15, END), sky: ['#101838', '#39497f'], sun: '#8ea6e6', much: 0.9 * hold(t, 0, 0.6, END - 0.15, END) }),
      play(t) {
        u.clock.value = t; u.gust.value = t < BLOW + 0.1 ? -9 : (t - BLOW - 0.1) * 15; u.warm.value = ramp(t, begin, LIT) * (1 - ramp(t, BLOW + 0.1, BLOW + 0.6)); u.away.value = ramp(t, BLOW + 0.1, BLOW + 0.8)
        const up = ramp(t, 0, 0.5)
        all.forEach((d, i) => {
          const off = reach(d.p.x, d.p.z), k2 = again.indexOf(d as (typeof cake)[number]), on = Math.max(ramp(t, d.on, d.on + 0.2) * (1 - ramp(t, off, off + 0.12)), k2 < 0 ? 0 : ramp(t, AGAIN + 0.14 * k2, AGAIN + 0.14 * k2 + 0.2)), tall = STICK[d.up ? 1 : 0], lean = hold(t, off - 0.35, off, off + 0.1, off + 0.2), flick = 0.9 + 0.2 * Math.sin(t * 13 + i * 2.1) + 0.12 * Math.sin(t * 29 + i), size = on * (d.up ? 0.27 : 0.24) * flick * (1 + 0.8 * Math.max(0, 1 - Math.abs(t - d.on - 0.2) * 4))
          stick.put(i, d.p, turnY(turn, d.turn), q.set(d.up ? 1.1 : 0.75, tall * up, d.up ? 1.1 : 0.75)); stick.tint(i, mix.copy(fresh).lerp(burnt, ramp(t, off - 0.2, off + 0.1) * (d.up ? 1 : 0.8)))
          p.copy(d.p); p.y += tall * up; w.set(d.p.x - GIRL.x, 0, d.p.z - GIRL.z).normalize(); q.set(w.z, 0, -w.x); turn.setFromAxisAngle(q, 0.95 * lean + 0.06 * Math.sin(t * 7 + i)); q.set(size, size, size); outer.put(i, p, turn, q); inner.put(i, p, turn, q); p.y = d.p.y + 0.05; pools.put(i, p, turn.identity(), on * (d.up ? 0.42 : 0.42) * (1 + 0.07 * Math.sin(t * 9 + i)))
          if (i % 3 === 0) { const s = part(t, off, off + 1.7 + dice(i, 4)); p.copy(d.p).addScaledVector(w, 0.6 * s); p.y += tall + 1.1 * s; puffs.put(i / 3, p, turn.identity(), s > 0 && s < 1 ? 0.1 * Math.sin(Math.PI * s ** 0.6) : 0) }
        }); for (const c of [stick, outer, inner, pools, puffs]) c.send()
        // ---------- one match in Jönköping ----------
        const rub = hold(t, STRIKE - 0.3, STRIKE - 0.12, STRIKE + 0.08, STRIKE + 0.3), dip = hold(t, GO - 0.35, GO - 0.05, GO + 0.15, GO + 0.5), wow = ramp(t, GO + 0.4, GO + 0.7); men[0].g.rotation.set(0.3 * dip, lerp(0.75, Math.atan2(POST.x - men[0].g.position.x, POST.z - men[0].g.position.z), ramp(t, GO - 0.4, GO - 0.1)), 0); men[0].arms[0].rotation.x = -1.6 + 0.3 * rub + 0.3 * dip - 1.0 * wow; men[0].arms[1].rotation.x = -1.25 * (1 - wow) - 2.4 * wow; men[1].g.rotation.y = -1.1; men[1].arms.forEach((a, i) => { a.rotation.x = -2.5 * wow + 0.3 * Math.sin(t * 12 + i) * wow - 0.5 * (1 - wow) })
        men[0].g.updateMatrixWorld(true); men[0].arms[0].localToWorld(p.set(-0.02, -0.17, 0.02)); first.o.visible = t < GO + 2; first.o.position.copy(p).add(V(0.02 + 0.16 * (ramp(t, STRIKE - 0.12, STRIKE + 0.1) - 0.5) * rub, -0.06, 0)); first.o.rotation.set(0.9 * dip, 0, -0.9 * rub); first.hot.visible = first.shine.visible = t > STRIKE + 0.06; first.hot.scale.setScalar((1 + 0.12 * Math.sin(t * 17)) * (1 + hold(t, STRIKE + 0.05, STRIKE + 0.12, STRIKE + 0.2, STRIKE + 0.45)))
        // ---------- and a girl in Vetlanda, who has seen this before ----------
        const full = hold(t, BREATH, BLOW - 0.1, BLOW, BLOW + 0.7), blow = hold(t, BLOW - 0.05, BLOW + 0.06, BLOW + 0.9, BLOW + 1.2), look = ramp(t, DARK + 0.9, DARK + 1.5), rub2 = hold(t, SCRATCH - 0.3, SCRATCH - 0.12, SCRATCH + 0.08, SCRATCH + 0.25), dip2 = hold(t, AGAIN - 0.35, AGAIN - 0.08, AGAIN + 0.12, AGAIN + 0.4), glad = ramp(t, AGAIN + 0.4, AGAIN + 0.7), G0 = Math.atan2(G.p.x - GIRL.x, G.p.z - GIRL.z)
        girl.g.visible = t > GO; girl.g.position.copy(GIRL); if (t > AGAIN - 0.8) { const k = ramp(t, AGAIN - 0.75, AGAIN - 0.35); girl.g.position.lerp(w.copy(G.p).lerp(GIRL, 0.24 / Math.max(0.25, G.p.distanceTo(GIRL))), k); girl.g.position.y = GIRL.y } girl.g.position.y += 0.07 * Math.abs(Math.sin(t * 8)) * glad
        girl.g.rotation.set(-0.22 * full + 0.4 * blow + 0.3 * dip2, lerp(lerp(-1.0, 0.35, look), G0, ramp(t, AGAIN - 0.75, AGAIN - 0.5)) + 0.0 * glad, 0); const fat = 0.95 * (1 + 0.17 * full); girl.g.scale.set(fat, 0.95, fat); hbox.visible = t > DARK + 0.8; girl.arms[0].rotation.x = -0.4 * blow - 1.5 * look + 0.3 * rub2 + 0.3 * dip2 - 1.0 * glad; girl.arms[1].rotation.x = -0.4 * blow - 1.2 * look - 1.1 * glad
        girl.g.updateMatrixWorld(true); girl.arms[0].localToWorld(p.set(-0.02, -0.17, 0.02)); hers.o.visible = t > DARK + 0.8; hers.o.position.copy(p).add(V(0.16 * (ramp(t, SCRATCH - 0.12, SCRATCH + 0.1) - 0.5) * rub2, -0.06, 0)); hers.o.rotation.set(0.9 * dip2, 0, -0.9 * rub2); hers.hot.visible = hers.shine.visible = t > SCRATCH + 0.06; hers.hot.scale.setScalar(1 + 0.12 * Math.sin(t * 17))
        for (let i = 0; i < 40; i++) { const k = part(t, BLOW + (i % 12) * 0.05, BLOW + 0.9 + (i % 12) * 0.05), a = -Math.PI / 2 - 0.15 + 1.5 * (dice(i, 1) - 0.5); p.set(GIRL.x - 0.15 + Math.sin(a) * 7 * k, GIRL.y + 0.42 + 0.5 * dice(i, 2) * k, GIRL.z + Math.cos(a) * 7 * k); breath.put(i, p, turn.identity(), k > 0 && k < 1 ? 0.09 * Math.sin(Math.PI * k) * (1 + 1.5 * k) : 0) } breath.send()
      },
    }
  },
})

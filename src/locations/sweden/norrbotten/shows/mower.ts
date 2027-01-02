import { hold, hop, lerp, part, ramp } from '@/engine/ease'
import { ink } from '@/engine/landscape'
import { defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, onLand, pace, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ICE, county, floor, hush, reach, season, spread } from '../stage'

export const title = 'Cannot sleep, may as well mow'
const AT: [number, number] = [1, 1.6], WIDE = 16.4

export default defineFinale({
  text: 'In Kiruna the sun is up for 47 days in a row. The nights before and after are so bright that people here speak of a hundred days without nights. The tourist office kindly suggests that you bring a sleeping mask.',
  source: 'https://kirunalapland.se/en/midnight-sun/',

  // Midnight, and broad daylight. All over the county people in pyjamas give up and mow the lawn, and the lawn is Norrbotten. The sun comes down to the real mountains, touches them and thinks better of it. At last everybody is asleep in the grass. But in Finland it is an hour later, and there somebody is just starting.
  show(stage) {
    const { kit, root, sound, target, locate } = stage, GO = 2.1, DONE = 10.4, DIP = 12.7, SLEEP = 14.2, FINN = 15.6, UP = 16.9, END = 19.4
    hush(stage); for (const id of ['icehotel', 'cars']) away(root, target(id))
    const name = onLand(stage, 'NORR\nBOTTEN', floor, { at: AT, wide: WIDE }), S = name.size, order = [...new Set(name.strokes.map((s) => s.letter))], LONG = 9
    // One mower for every letter, and they start as the light reaches them.
    const jobs = order.map((letter, i) => { const own = name.strokes.filter((s) => s.letter === letter), line = pen(own, 0.05), x = own[0].at(0).x, from = i ? GO + 0.5 + 0.8 * ((x + 3) / 6) + 0.13 * i : GO, to = DONE - 0.9 * ((i * 7) % 10) / 10, k = (t: number) => pace(t, from, to, 0.07); return { letter, own, line, from, to, far: (t: number) => k(t) * line.long } })
    const page = ink(name.strokes, name.strokes.map((s) => { const i = order.indexOf(s.letter); return i * LONG + jobs[i].line.starts[jobs[i].own.indexOf(s)] }), name.wide, 2.36), far = { value: jobs.map(() => 0) }, sunny = { value: 0 }
    const map = county(stage), clock = { value: 0 }, turn = { value: 0 }, close = reach(jobs.flatMap(({ own, line, from, to }) => spread(own, name.put, (i, k) => lerp(from, to, (line.starts[i] + k * own[i].long) / line.long))), 0.8)
    const leaves = season(stage, map, clock, turn, ['#4f8238', '#5f9442', '#7f9a4a', '#6fae45'], { gone: map.aside((x, z, kind) => { if (kind === ICE) return 0.2; const { far: f, at } = close(x, z); if (jobs.some(({ own }) => { const e = own[own.length - 1].at(1), b = name.put(e.x + 0.16, e.y - 0.08); return Math.hypot(b.x - x, b.z - z) < 0.55 })) return 1.2; return f < 0.1 * S + 0.24 ? Math.max(0, at - 0.6) : -1 }), uniforms: { page: { value: page.map }, far, sunny }, head: `uniform sampler2D page;uniform float far[10],sunny;`, more: `
      vec2 u=${page.uv(`(w.x-${AT[0].toFixed(2)})/${S.toFixed(4)}`, `(${AT[1].toFixed(2)}-w.z)/${S.toFixed(4)}`)};if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 k=texture2D(page,u).rg;int i=int(floor(k.g/${LONG.toFixed(1)}));if(k.r<.12&&i>=0&&i<10){float s=k.g-float(i)*${LONG.toFixed(1)},cut=step(s,far[i])*(1.-smoothstep(.088,.1,k.r)),edge=step(s,far[i])*(1.-smoothstep(.1,.118,k.r));c=mix(c,vec3(.05,.13,.03),edge*.6);c=mix(c,mix(vec3(.50,.76,.13),vec3(.62,.85,.20),step(.5,fract(s*4.))),cut);glow+=c*cut*.12;}}
      glow+=c*vec3(1.,.55,.15)*.22*sunny*smoothstep(.2,1.,up);` })

    // ---------- people who ought to be in bed ----------
    const COLORS = ['#cfe0f4', '#f4d9e2', '#f2e6b8', '#d9ead0', '#e3d4f0', '#f6cfae', '#c9e8e6', '#f4d9e2', '#cfe0f4', '#f2e6b8'], CAPS = ['#5f86bf', '#c8658a', '#d09a2a', '#5f9a5a', '#8a62b0', '#c8703a', '#3f8f8a', '#c8372d', '#33508a', '#7a5a2a']
    const machine = (body: string) => { const g = kit.live(root); kit.box(g, body, 0.28, 0.07, 0.2, 0, 0.05, 0); kit.disk(g, '#3a3f4a', 0.06, 0.07, 0.02, 0.12, 0); kit.disk(g, body, 0.05, 0.02, 0.02, 0.19, 0); for (const x of [-0.1, 0.1]) for (const z of [-0.11, 0.11]) kit.disk(g, '#23222a', 0.045, 0.03, x, 0.045, z - 0.015, 0.045, 10).rotation.x = Math.PI / 2; for (const s of [-1, 1]) kit.rod(g, '#4a505c', [-0.12, 0.08, s * 0.07], [-0.4, 0.31, s * 0.07], 0.01); kit.rod(g, '#23222a', [-0.4, 0.31, -0.08], [-0.4, 0.31, 0.08], 0.014); kit.ball(g, '#8fae5a', 0.09, -0.19, 0.09, 0, 0.07, 0.08); return g }
    const sleeper = (i: number) => { const g = kit.live(root), d = doll(kit, g, COLORS[i], { trousers: COLORS[i], hair: ['#c9a05a', '#6d4630', '#c9c5bd'][i % 3] }), arms = [-1, 1].map((s) => limb(kit, d, COLORS[i], s)), cap = kit.live(d, 0, 0.46, -0.01), mask = kit.live(d, 0, 0.5, 0); kit.cone(cap, CAPS[i], 0.095, 0.19, 0, 0.02, 0, 12).rotation.x = -0.35; kit.ball(cap, '#ffffff', 0.032, 0, 0.2, -0.07); kit.box(mask, '#23222a', 0.15, 0.05, 0.02, 0, -0.025, 0.078); for (const s of [-1, 1]) kit.ball(d, CAPS[i], 0.045, s * 0.045, 0.012, 0.025, 0.025, 0.06); return { g, d, arms, cap, mask } }
    const SIZE = 0.92, crew = jobs.map((j, i) => ({ ...j, ...sleeper(i), cart: machine(['#e0542a', '#2f6fae', '#3f8a4a', '#d8a024'][i % 4]), i }))

    // ---------- the sun, and the neighbour ----------
    const sun = kit.live(root); kit.ball(sun, kit.lit('#ffd05a'), 1.7); kit.halo(sun, '#ffb040', 12, 0, 0, 0, { always: true, strength: 0.8 }); kit.halo(sun, '#ffe9b0', 6, 0, 0, 0, { always: true, strength: 0.7 })
    const F = locate(67.3, 25.2), rider = kit.live(root), LANE = V(F.x - 1.5, 0, F.z + 1.9); kit.box(rider, '#d8a024', 0.42, 0.11, 0.24, 0, 0.07, 0); kit.box(rider, '#d8a024', 0.16, 0.09, 0.2, 0.15, 0.17, 0); kit.box(rider, '#3a3f4a', 0.12, 0.03, 0.18, -0.08, 0.18, 0); kit.box(rider, '#3a3f4a', 0.03, 0.14, 0.18, -0.15, 0.19, 0); kit.rod(rider, '#3a3f4a', [0.09, 0.24, 0], [0.04, 0.34, 0], 0.01); kit.ring(rider, '#23222a', 0.05, 0.01, 0.035, 0.345, 0).rotation.set(Math.PI / 2, 0.5, 0); for (const [x, r] of [[-0.12, 0.085], [0.15, 0.06]]) for (const z of [-0.13, 0.13]) kit.disk(rider, '#23222a', r, 0.05, x, r, z - 0.025, r, 12).rotation.x = Math.PI / 2; for (const z of [-0.08, 0.08]) kit.ball(rider, kit.lit('#fff6c8'), 0.022, 0.235, 0.21, z)
    const finn = doll(kit, rider, '#f4f7fb', { trousers: '#2f5fae', hair: '#e2c069' }); finn.position.set(-0.08, 0.1, 0); finn.rotation.y = Math.PI / 2; finn.scale.setScalar(0.85); for (const s of [-1, 1]) limb(kit, finn, '#2f5fae', s).rotation.x = -1.1; rider.scale.setScalar(1.05)
    kit.flag(rider, -0.2, 0.15, -0.1, { h: 0.85, field: '#ffffff', edge: '#1f4f9a', cross: '#1f4f9a' })

    const p = V(), w = V(), hero = crew[0], a0 = name.put(hero.own[0].at(0).x, hero.own[0].at(0).y), start: [number, number, number] = [a0.x + 0.1, a0.y + 0.28, a0.z], e0 = hero.own[0].at(1), bed = name.put(e0.x + 0.16, e0.y - 0.06), berth: [number, number, number] = [bed.x, bed.y + 0.12, bed.z], ALL: [number, number, number] = [1.1, 0.4, 1.1], abroad: [number, number, number] = [LANE.x - 0.5, floor(LANE.x, LANE.z) + 0.25, LANE.z - 0.25], PEAK = 2.6
    const YAWN = ['67:1.5 64:.5 67:1 72:1', '71:1.5 69:.5 67:2', '65:1.5 62:.5 65:1 69:1', '67:4'], chug = (from: number, to: number, f = 74, v = 0.045): Cue[] => beat(from, 0.1, Math.round((to - from) / 0.1), (i) => sound.glide(f + 9 * Math.sin(i * 0.9), f - 8, { dur: 0.1, type: 'sawtooth', vol: v })), snore = (at: number): Cue => [at, () => { sound.glide(95, 66, { dur: 0.4, type: 'sawtooth', vol: 0.05 }); sound.hiss({ from: 700, to: 1500, dur: 0.35, vol: 0.06, delay: 0.42 }) }]
    return {
      seconds: END,
      cues: [
        [0.4, () => sound.glide(420, 190, { dur: 0.9, type: 'triangle', vol: 0.09 })], ...[GO - 0.65, GO - 0.35].map((at): Cue => [at, () => sound.glide(50, 95, { dur: 0.2, type: 'sawtooth', vol: 0.07 })]), ...chug(GO, DONE), ...chug(GO + 1.2, DONE - 0.4, 92, 0.03), ...beat(GO + 0.4, 1.75, 4, (i) => { sound.tune(YAWN[i], { bpm: 138, voice: 'glass', vol: 0.08 }); sound.tune(['48:1 55:1 52:1 55:1', '43:1 50:1 47:1 50:1', '41:1 48:1 45:1 48:1', '43:1 50:1 55:1 50:1'][i], { bpm: 138, voice: 'wood', vol: 0.1 }) }),
        [DONE, () => sound.glide(74, 28, { dur: 0.6, type: 'sawtooth', vol: 0.06 })], [DIP - 1, () => sound.glide(520, 180, { dur: 1, vol: 0.07 })], [DIP, () => { sound.glide(180, 640, { dur: 0.55, type: 'triangle', vol: 0.1 }); sound.note(48, { voice: 'organ', dur: 0.8, vol: 0.1 }) }], [DIP + 0.35, () => sound.tune('72:.5 76:.5 79:1.5', { bpm: 260, voice: 'bell', vol: 0.06 })],
        [SLEEP, () => sound.hiss({ from: 700, to: 350, dur: 0.4, vol: 0.13 })], snore(SLEEP + 0.4), ...[FINN - 0.15, FINN + 0.12].map((at): Cue => [at, () => sound.glide(40, 130, { dur: 0.22, type: 'sawtooth', vol: 0.11 })]), ...chug(FINN + 0.35, END - 0.2, 105, 0.06), [UP, () => { sound.glide(300, 700, { dur: 0.2, type: 'triangle', vol: 0.1 }); sound.tune('67:.5 72:.5 76:.5 79:1 76:.5 84:2', { bpm: 240, voice: 'glass', vol: 0.1 }) }], chord(sound, UP + 0.3, [48, 55, 60, 64], { dur: 2 }),
      ],
      shots: [
        { at: 0, pitch: 26, near: 0.085, target: start }, { at: GO, pitch: 26, near: 0.085, target: start }, { at: GO + 1.4, pitch: 34, near: 0.24, target: [a0.x + 1.2, 0.6, a0.z] }, { at: 6.4, pitch: 48, near: 0.55, target: ALL }, { at: DONE + 0.1, pitch: 48, near: 0.55, target: ALL },
        { at: DIP - 0.7, pitch: 13, near: 0.62, target: [0.4, 2.7, 0] }, { at: DIP + 0.45, pitch: 13, near: 0.62, target: [0.4, 2.7, 0] }, { at: SLEEP + 0.4, turn: 0, pitch: 30, near: 0.115, target: berth }, { at: FINN - 0.5, turn: 0, pitch: 30, near: 0.115, target: berth },
        { at: FINN + 0.35, pitch: 30, near: 0.145, target: abroad }, { at: UP - 0.15, pitch: 30, near: 0.145, target: abroad }, { at: UP + 1.1, pitch: 47, near: 0.56, target: ALL }, { at: END, pitch: 47, near: 0.56, target: ALL },
      ],
      light: (t) => ({ night: 0, sky: ['#7d9fd6', '#ffb45e'], sun: '#ffb45c', much: 0.88 * hold(t, 0, 0.6, END - 0.7, END) }),
      play(t) {
        clock.value = t; turn.value = ramp(t, 0, 0.9); sunny.value = hold(t, 0.3, 1.2, END - 0.6, END); leaves(t)
        // To the horizon and back up.
        const k = part(t, DONE - 0.4, FINN), touch = hold(t, DIP - 0.18, DIP, DIP + 0.02, DIP + 0.24); sun.position.set(lerp(-9, 8, k), PEAK + 7 * Math.abs(part(t, DONE - 0.4, 2 * DIP - DONE + 0.4) * 2 - 1) ** 1.6, -19.5); sun.scale.set(1 + 0.16 * touch, 1 - 0.2 * touch, 1); sun.visible = t > DONE - 0.4 && t < FINN
        const alarm = ramp(t, UP - 0.1, UP + 0.1)
        for (const { g, d, arms, cap, mask, cart, line, own, from, to, far: go, i } of crew) {
          const s = go(t); far.value[i] = t > from ? s : -1; const working = t > from && t < to; line.at(s, w); name.put(w.x, w.y, 0, p); const way = line.way(Math.min(line.long - 0.02, Math.max(0.02, s)), 0.07, w), r = Math.atan2(way.y, way.x)
          cart.position.copy(p); cart.position.y = floor(p.x, p.z) + 0.02 + (working ? 0.006 * Math.sin(t * 60 + i) : 0); cart.rotation.y = r; cart.scale.setScalar(SIZE)
          const back = 0.5 * SIZE, home2 = V(p.x - Math.cos(r) * back, 0, p.z + Math.sin(r) * back), e1 = own[own.length - 1].at(1), lie = name.put(e1.x + 0.16, e1.y - 0.06 - 0.02 * (i % 3)), off = ramp(t, DIP + 0.5, SLEEP - 0.1 + 0.03 * i), down = part(t, SLEEP - 0.1 + 0.05 * i, SLEEP + 0.2 + 0.05 * i)
          if (!i) lie.copy(bed); g.position.copy(home2).lerp(lie, off); const y = floor(g.position.x, g.position.z); g.position.y = y + (working ? 0.045 * Math.abs(Math.sin(t * 15 + i)) : 0) + 0.12 * down * (1 - alarm) + 0.08 * hop(t, UP - 0.05 + 0.02 * i, UP + 0.3 + 0.02 * i)
          const watch = ramp(t, DONE + 0.2, DONE + 0.7) * (1 - off), face = r + Math.PI / 2; g.rotation.y = off > 0 ? lerp(Math.PI, 0.3 + 0.9 * alarm, off) : lerp(i ? face : lerp(0.35, face, ramp(t, GO - 0.95, GO - 0.72)), Math.PI * (face > 0 ? 1 : -1), watch); d.rotation.x = -1.4 * down * (1 - alarm) + (working ? 0.2 : 0); g.scale.setScalar(SIZE)
          const yawn = i ? 0 : hold(t, 0.35, 0.65, 1, 1.25), yank = i ? 0 : hold(t, GO - 0.68, GO - 0.56, GO - 0.5, GO - 0.4) + hold(t, GO - 0.36, GO - 0.24, GO - 0.18, GO - 0.08)
          arms.forEach((a, j) => { a.rotation.x = t < DONE + 0.3 ? -1.35 - 1.4 * yawn - 0.8 * yank * j : -0.3 - 2.4 * hold(t, DIP + 0.3, DIP + 0.6, SLEEP - 0.5, SLEEP - 0.3) - 1.9 * alarm; a.rotation.z = (j ? 1 : -1) * (0.5 * yawn + 0.8 * down * (1 - alarm) + 0.4 * alarm) }); if (yank) d.rotation.x = -0.35 * yank
          mask.position.y = lerp(0.53, 0.445, hold(t, SLEEP - 0.4, SLEEP - 0.2, UP - 0.1, UP)); cap.rotation.z = working ? 0.25 * Math.sin(t * 15 + i) : 0
        }
        // It is already an hour later over there.
        const ride = Math.max(0, t - FINN - 0.35); rider.visible = t > FINN - 1.2; rider.position.set(LANE.x + ride * 0.45, 0, LANE.z); rider.position.y = floor(rider.position.x, rider.position.z) + 0.02 + (t > FINN ? 0.007 * Math.sin(t * 55) : 0); rider.rotation.y = 0.05
      },
    }
  },
})

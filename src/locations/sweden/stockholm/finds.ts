// Two small places in the county: the town hall that could be full, and the mine that named four elements.
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { doll, home, limb, show } from '../shared'
import { ground } from './ground'
import { V, type Cue, type Stage } from './sights'

export function finds({ kit, root, sound, sparks, act, secret }: Stage) {
  const { spot } = ground()

  // ---------- the smallest town hall ----------
  {
    const s = spot('sigtuna'), g = kit.live(root, s.x, s.y, s.z), YELLOW = '#e9b45c', TRIM = '#fbf3df', TILE = '#a8503a', H = 0.27, N = 9
    kit.disk(g, '#8fb35c', 0.6, 0.03, 0, -0.01, 0, 0.58, 30); kit.disk(g, '#cfc0a2', 0.44, 0.008, 0, 0.02, 0.14, 0.44, 28)
    home(kit, g, 'falu', -0.47, -0.2, { w: 0.18, d: 0.24, h: 0.14, y: 0.02, turn: 0.5, i: 1 }); home(kit, g, 'ochre', 0.48, -0.2, { w: 0.18, d: 0.24, h: 0.14, y: 0.02, turn: -0.5, i: 2 })
    const hall = kit.live(g, 0, 0.02, -0.12), body = kit.group(hall)
    kit.box(body, '#8f8a80', 0.6, 0.03, 0.36); kit.box(body, YELLOW, 0.58, H, 0.34, 0, 0.02, 0); for (let i = 0; i < 9; i++) if (i !== 4) kit.box(body, '#d9a04a', 0.006, H - 0.02, 0.346, -0.264 + i * 0.066, 0.02, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(body, TRIM, 0.03, H, 0.03, a * 0.283, 0.02, b * 0.163)
    for (const x of [-0.215, -0.12, 0.12, 0.215]) { kit.box(body, TRIM, 0.066, 0.11, 0.01, x, 0.09, 0.17); kit.box(body, kit.window, 0.048, 0.09, 0.014, x, 0.1, 0.17) }
    kit.box(body, TRIM, 0.11, 0.19, 0.012, 0, 0.02, 0.17); kit.box(body, '#6b4a35', 0.08, 0.17, 0.016, 0, 0.02, 0.17); kit.box(body, '#9c968a', 0.14, 0.03, 0.07, 0, 0, 0.2)
    // The roof is in two steps with a small wall between them, and stands on its walls by its own weight.
    const roof = kit.live(hall, 0, H + 0.02, 0); kit.area(roof, TILE, [[-0.32, -0.2], [0.32, -0.2], [0.32, 0.2], [-0.32, 0.2]], { h: 0.012, soft: false }); for (const [y, w, d, h] of [[0.01, 0.6, 0.36, 0.035], [0.045, 0.52, 0.29, 0.035], [0.08, 0.44, 0.22, 0.03]]) kit.box(roof, TILE, w, h, d, 0, y, 0); kit.box(roof, YELLOW, 0.38, 0.03, 0.17, 0, 0.11, 0); for (const [y, w, d] of [[0.14, 0.41, 0.2], [0.17, 0.3, 0.13], [0.198, 0.2, 0.08]]) kit.box(roof, TILE, w, 0.03, d, 0, y, 0)
    const tower = kit.group(roof, 0, 0.14, 0.03); kit.box(tower, YELLOW, 0.11, 0.24, 0.11); kit.box(tower, TRIM, 0.13, 0.015, 0.13, 0, 0.24, 0); kit.cut(tower, '#5f4a3a', [[-0.024, 0], [0.024, 0], [0.024, 0.05], [0, 0.075], [-0.024, 0.05]], 0.006, 0, 0.145, 0.055); kit.disk(tower, '#22303a', 0.028, 0.008, 0, 0.105, 0.055, 0.028, 16).rotation.x = Math.PI / 2; const hand = kit.live(tower, 0, 0.105, 0.066); kit.box(hand, '#f0c23a', 0.006, 0.022, 0.004); kit.cone(tower, '#2f2d30', 0.09, 0.3, 0, 0.255, 0, 4); kit.ball(tower, '#f0c23a', 0.013, 0, 0.56, 0); const bell = kit.live(tower, 0, 0.215, 0.04); kit.cone(bell, '#d9a83a', 0.02, 0.03, 0, -0.03, 0.02, 8)
    const COATS = ['#4a5f8a', '#7a4a4a', '#4f7a5a', '#6a5a7a', '#8a6a3a', '#3f6a7a', '#7a3f5a', '#5a5a5a', '#9a5a3a'], men = COATS.map((c) => { const d = doll(kit, g, c, { trousers: '#efe6d2', hair: '#ece8df', hat: '#2a2730' }), arms = [limb(kit, d, c, -1), limb(kit, d, c, 1)], pail = kit.live(d, 0, 0.17, 0.15); kit.disk(pail, '#9a7448', 0.05, 0.08, 0, 0, 0, 0.06, 10); kit.disk(pail, '#5fa4c8', 0.055, 0.004, 0, 0.076, 0, 0.055, 10); return { d, arms, pail } })
    const mayor = doll(kit, g, '#b8323a', { trousers: '#2a2730', hair: '#ece8df', hat: '#2a2730' }), hail = [limb(kit, mayor, '#b8323a', -1), limb(kit, mayor, '#b8323a', 1)], broom = kit.live(hail[1], 0.02, -0.16, 0); kit.rod(broom, '#c9975c', [0, 0.1, 0], [0, -0.2, 0.12], 0.012); kit.box(broom, '#d9b86a', 0.1, 0.05, 0.05, 0, -0.24, 0.13)
    const embers = Array.from({ length: 16 }, () => { const q = kit.live(g); kit.ball(q, kit.glow('#ff8a3a', '#ff9a4a', 2), 0.016); return q }), smoke = Array.from({ length: 7 }, (_, i) => { const q = kit.live(g); kit.ball(q, i % 2 ? '#8d8782' : '#a8a29b', 0.09); return q })
    const IN = (i: number) => 1.3 + i * 0.42, LAST = IN(N - 1), OUT = 8.3, at = (i: number): [number, number] => [-0.42 + i * 0.105, 0.24 + 0.09 * Math.sin((i / (N - 1)) * Math.PI)]
    const pose = (t: number) => {
      const full = men.reduce((m, _, i) => m + ramp(t, IN(i) + 0.55, IN(i) + 0.75), 0) / N, stuffed = full * (1 - ramp(t, OUT, OUT + 0.9)), jelly = stuffed * 0.018 * Math.sin(t * 17)
      body.scale.set(1 + 0.13 * stuffed + jelly, 1 + 0.05 * stuffed, 1 + 0.16 * stuffed - jelly); roof.position.y = (H + 0.02) * (1 + 0.05 * stuffed) + 0.05 * stuffed + 0.05 * hop(t, 6.5, 6.8); roof.rotation.z = 0.05 * Math.sin(t * 11) * stuffed ** 3 + 0.03 * boing(t, 6.8, 22, 4); hand.rotation.z = -t * 1.2; bell.rotation.z = 0.9 * Math.sin(t * 15) * hold(t, 7.5, 7.6, 9.6, 10)
      men.forEach(({ d, arms, pail }, i) => {
        // In by the door, one after the other. The last one needs a little help.
        const q = IN(i), late = i === N - 1 ? 1.9 : 0, walk = part(t, q - 0.5, q + 0.35), push = part(t, q + 0.35, q + 0.55 + late), away = t > OUT, [x, z] = at(i), run = part(t, OUT + 0.08 * i, OUT + 0.75 + 0.08 * i), off = part(t, 13.7 + i * 0.05, 14.7 + i * 0.05)
        show(d, away ? ramp(run, 0, 0.25) * (1 - ramp(off, 0.6, 1)) : hold(t, q - 0.6, q - 0.35, q + 0.45 + late, q + 0.6 + late), 0.38)
        const sx = i % 2 ? 0.4 : -0.4; d.position.set(away ? lerp(0, x, run) + 0.3 * Math.sign(x || 1) * off : lerp(sx, 0, walk), 0.03 + 0.02 * Math.abs(Math.sin(t * 13 + i)) * (walk > 0 && walk < 1 || (run > 0 && run < 1) || (off > 0 && off < 1) ? 1 : 0) + 0.05 * hop(t, 12.7 + i * 0.05, 13.05 + i * 0.05), away ? lerp(0.12, z, run) + 0.15 * off : lerp(0.4, 0.12, walk) - 0.05 * push)
        d.rotation.y = away ? (off > 0 ? (x < 0 ? -1 : 1) : run < 1 ? 0 : 0.5 * Math.sin(t * 5 - i * 1.1)) : lerp(sx < 0 ? 2.2 : -2.2, Math.PI, walk); d.rotation.z = i === N - 1 && !away ? 0.12 * Math.sin(t * 16) * hold(push, 0, 0.1, 0.9, 1) : 0
        const work = hold(t, 9.3, 9.5, 12.3, 12.6), cheer = hold(t, 12.6, 12.8, 13.6, 13.8); arms.forEach((a, k) => (a.rotation.x = -1.2 * work - (2.7 + 0.2 * Math.sin(t * 14 + k)) * cheer)); pail.visible = work > 0.5; pail.position.y = 0.17 + 0.06 * Math.max(0, Math.sin(t * 5 - i * 1.1))
      })
      // The mayor has drawn the house himself, and is in no doubt about it.
      const up = ramp(t, 9, 9.7) * (1 - ramp(t, 12.4, 13)), shove = hold(t, LAST + 0.4, LAST + 0.6, 6.5, 6.8), go = ramp(t, LAST - 0.1, LAST + 0.35) * (1 - ramp(t, 6.9, 7.4)); mayor.visible = true; mayor.scale.setScalar(0.42)
      mayor.position.set(lerp(lerp(0.19, 0.01, go), 0.2, up), lerp(0.03, H + 0.12, up) + 0.16 * hop(up, 0, 1) + 0.03 * Math.abs(Math.sin(t * 15)) * shove, lerp(lerp(0.16, 0.24, go), 0.02, up)); mayor.rotation.set(0.3 * shove, lerp(0.2, Math.PI, go), 0, 'YXZ'); mayor.rotation.y += 0.9 * Math.sin(t * 6) * hold(t, 9.7, 9.9, 12.2, 12.4)
      const wave = hold(t, 0.4, 0.7, LAST - 0.3, LAST) * (0.6 + 0.4 * Math.sin(t * 7.5)), sweep = hold(t, 9.7, 9.9, 12.2, 12.4); hail[0].rotation.x = -1.5 * shove - 0.9 * wave - 2.8 * hold(t, 13, 13.2, 14, 14.3); hail[1].rotation.x = -1.5 * shove - (0.9 + 0.5 * Math.sin(t * 12)) * sweep - 2.8 * hold(t, 13, 13.2, 14, 14.3); broom.visible = sweep > 0.1
      embers.forEach((q, i) => { const k = part(t, 8 + (i % 8) * 0.42, 9.6 + (i % 8) * 0.42); q.visible = k > 0 && k < 1; q.position.set(lerp(-0.62, -0.2 + 0.55 * dice(i, 1), k), 0.3 + 0.55 * hop(k, 0, 1) + 0.22 * k, lerp(-0.45, -0.2 + 0.24 * dice(i, 2), k)) })
      smoke.forEach((q, i) => { const k = (t * 0.35 + i / 7) % 1, on = hold(t, 7.7, 8.3, 11.8, 12.6); q.visible = on > 0.02; q.position.set(-0.66 + 0.12 * Math.sin(i * 2) + 0.2 * k, 0.05 + 0.75 * k, -0.42); q.scale.setScalar(Math.max(0.01, on * (0.4 + 0.9 * k) * (1 - k * k))) })
    }
    act('sigtuna', g, {
      seconds: 15,
      cues: [...COATS.map((_, i): Cue => [IN(i) + 0.55, () => { sound.note(50 + i * 2, { voice: 'wood', dur: 0.12, vol: 0.12 }); sound.note(62 + i * 2, { voice: 'organ', dur: 0.1, vol: 0.05 }) }]), [LAST + 0.6, () => sound.glide(150, 420, { dur: 1.1, vol: 0.08 })], [6.55, () => { sound.note(40, { voice: 'wood', dur: 0.4, vol: 0.25 }); sound.glide(700, 240, { dur: 0.25, vol: 0.09 }) }], ...Array.from({ length: 7 }, (_, i): Cue => [7.55 + i * 0.28, () => sound.note(i % 2 ? 76 : 79, { voice: 'bell', dur: 0.5, vol: 0.08 })]), [8, () => sound.hiss({ from: 500, to: 900, dur: 3.6, vol: 0.05 })], ...[9.6, 10.2, 10.8, 11.4, 12].map((q): Cue => [q, () => sound.hiss({ from: 1800, to: 500, dur: 0.25, vol: 0.12 })]), [12.7, () => { sound.tune('67:.5 67:.5 72:.5 76:.5 79:2', { bpm: 210, voice: 'brass', vol: 0.12 }); sparks.burst(V(s.x, s.y + 0.8, s.z), { n: 20, colors: ['#f2c23a', '#ffffff', '#b8323a'], up: 0.7, speed: 0.6 }) }]],
      play: pose, focus: 0.098, look: [0, 0.34, 0.02], walk: [[0, 0, 28]], photo: 5.8,
    })
  }

  // ---------- one hole, four elements ----------
  {
    const s = spot('ytterby'), g = kit.live(root, s.x, s.y, s.z), at = (y: number) => g.localToWorld(V(0.06, y, 0.2)), SPAR = ['#cfa99a', '#c39a8d', '#d9bbae', '#b98f84'], SYMBOLS: [string, string][] = [['Y', '#f2c23a'], ['Tb', '#6fbf73'], ['Er', '#ee8fae'], ['Yb', '#6aa7d8']], MORE: [string, string][] = [['Ho', '#e88a4a'], ['Sc', '#b9a4dd'], ['Tm', '#8fcf9a'], ['Gd', '#d9d2c0']]
    g.rotation.y = -0.73 // the fortress is in the way from the south
    kit.disk(g, '#86a85c', 0.55, 0.03, 0, -0.01, 0, 0.53, 28); kit.disk(g, '#c9bfae', 0.36, 0.008, 0.02, 0.02, 0.16, 0.36, 24)
    // A quarry for the white and pink stone that china is made of. In the middle is the way in.
    for (const [x, w, h, d, i] of [[-0.36, 0.2, 0.26, 0.2, 0], [-0.19, 0.18, 0.4, 0.22, 1], [0.0, 0.24, 0.47, 0.2, 2], [0.2, 0.2, 0.38, 0.23, 3], [0.37, 0.18, 0.24, 0.2, 0]]) { const a = w / 2; kit.cut(g, SPAR[i], [[-a, 0], [a, 0], [a * 0.92, h * 0.7], [a * 0.4, h], [-a * 0.55, h * 0.95], [-a, h * 0.6]], d, x, 0.01, -0.25); kit.box(g, '#f4eee6', w * 0.12, h * 0.6, 0.01, x + a * 0.45, 0.03, -0.25 + d / 2 + 0.001) }
    kit.cut(g, '#2a2224', [[-0.075, 0], [0.075, 0], [0.075, 0.12], [0.04, 0.18], [-0.04, 0.18], [-0.075, 0.12]], 0.02, 0, 0.02, -0.145); for (const x of [-0.085, 0.085]) kit.box(g, '#7a5a3f', 0.02, 0.17, 0.03, x, 0.02, -0.13); kit.box(g, '#7a5a3f', 0.21, 0.022, 0.035, 0, 0.18, -0.13)
    const tree = (x: number, z: number, h: number) => kit.spruce(g, x, z, h, 0.02, { color: '#3a7350' }); tree(-0.44, -0.12, 0.34); tree(0.46, -0.08, 0.3); tree(0.3, -0.4, 0.36)
    const post = kit.group(g, -0.36, 0.02, 0.2); post.rotation.y = 0.3; for (const x of [-0.14, 0.14]) kit.box(post, '#6f757c', 0.012, 0.17, 0.012, x, 0, 0); kit.box(post, '#f2c23a', 0.36, 0.1, 0.008, 0, 0.15, 0); kit.sign(post, 'YTTERBY', 0.08, 0, 0.2, 0.007, { bg: '#1f5fae', ink: '#ffffff', font: '800 84px system-ui, sans-serif' })
    const stone = kit.live(g, 0.06, 0.025, 0.2), halves = [-1, 1].map((k) => { const q = kit.live(stone); kit.cut(q, k < 0 ? '#25222c' : '#302c38', [[0, 0], [k * 0.075, 0], [k * 0.09, 0.045], [k * 0.055, 0.095], [0, 0.11]], 0.11); return q }); kit.ball(stone, '#6f7a5a', 0.012, 0.03, 0.09, 0.05); kit.ball(stone, '#8a86a0', 0.009, -0.035, 0.05, 0.057)
    const tile = ([text, color]: [string, string], h: number) => { const q = kit.live(g); kit.box(q, color, h * 1.12, h * 1.12, h * 0.16, 0, -h * 0.56, 0); kit.box(q, '#fffaf0', h * 0.98, h * 0.98, h * 0.02, 0, -h * 0.49, h * 0.085); const m = kit.sign(q, text, h * 0.72, 0, 0, h * 0.1, { bg: '#fffaf0', ink: '#2b2630', font: '800 100px system-ui, sans-serif' }); if (text.length === 1) m.scale.setScalar(0.98); else m.scale.x = 0.55; return q }
    const four = SYMBOLS.map((q) => tile(q, 0.17)), rest = MORE.map((q) => tile(q, 0.1))
    const officer = doll(kit, g, '#2f5fa8', { trousers: '#efe6d2', hair: '#c9a86a', hat: '#22242e' }), hands = [limb(kit, officer, '#2f5fa8', -1), limb(kit, officer, '#2f5fa8', 1)]; kit.box(officer, '#f2c23a', 0.03, 0.2, 0.012, 0, 0.16, 0.1)
    const chemist = doll(kit, g, '#8a6a9a', { trousers: '#4a4238', hair: '#d9d5cc' }), work = [limb(kit, chemist, '#8a6a9a', -1), limb(kit, chemist, '#8a6a9a', 1)]; kit.box(chemist, '#f4efe2', 0.12, 0.2, 0.02, 0, 0.12, 0.095); const hammer = kit.live(work[1], 0.02, -0.17, 0); kit.rod(hammer, '#b98552', [0, 0, -0.02], [0, 0, 0.2], 0.012); kit.box(hammer, '#5b6470', 0.05, 0.11, 0.05, 0, -0.055, 0.2)
    const HIT = [5.7, 7.1, 8.5, 9.9], FULL = 11.5
    const pose = (t: number) => {
      // He came to look for a place for a fort. The stone is not big, and he takes it in one hand. No.
      const x = lerp(lerp(0.44, 0.17, ramp(t, 0.5, 1.4)), 0.36, ramp(t, 4.1, 4.8)), pull = hold(t, 1.9, 2.3, 3.2, 3.35), au = hold(t, 3.4, 3.6, 4.1, 4.3), away = ramp(t, 14.1, 14.9), awe = hold(t, FULL, FULL + 0.3, 13.8, 14.1); show(officer, 1, 0.52); officer.position.set(lerp(x, 0.44, away), 0.03 + 0.05 * Math.abs(Math.sin(t * 13)) * au, 0.2 + 0.06 * ramp(t, 4.1, 4.8) * (1 - away)); officer.rotation.set(0.75 * hold(t, 1.4, 1.8, 3.2, 3.4), lerp(-Math.PI / 2, -0.7, hold(t, 3.4, 3.7, 14, 14.4)), 0.07 * Math.sin(t * 28) * pull, 'YXZ'); hands.forEach((a, k) => (a.rotation.x = -1.3 * hold(t, 1.4, 1.8, 3.2, 3.4) - 0.8 * au - (k ? 2.7 : 0) * awe))
      stone.position.y = 0.025 + 0.055 * pull + 0.03 * Math.abs(Math.sin(t * 22)) * hold(t, 10.7, 10.9, FULL - 0.1, FULL); stone.rotation.z = 0.12 * Math.sin(t * 26) * pull + 0.2 * Math.sin(t * 30) * hold(t, 10.7, 10.9, FULL - 0.1, FULL)
      const crack = HIT.reduce((m, q) => m + hold(t, q, q + 0.06, q + 0.45, q + 0.8), 0) + hold(t, FULL, FULL + 0.06, 13.9, 14.4); halves.forEach((h, k) => { h.position.x = (k ? 1 : -1) * 0.035 * crack; h.rotation.z = (k ? -1 : 1) * 0.35 * crack })
      // Whenever the man with the hammer thinks that he is done, there is one more in it.
      const come = ramp(t, 4.2, 5), done = HIT.reduce((m, q) => m + hold(t, q + 0.55, q + 0.7, q + 0.95, q + 1.08), 0), sit = ramp(t, FULL + 0.1, FULL + 0.4) * (1 - ramp(t, 13.7, 14.1)); show(chemist, hold(t, 4.1, 4.4, 14.3, 14.8), 0.52); chemist.position.set(lerp(-0.36, -0.11, come) - 0.08 * sit - 0.2 * away, 0.03 - 0.075 * sit + 0.08 * hop(t, FULL, FULL + 0.35), 0.24 + 0.04 * (1 - come)); chemist.rotation.set(-0.35 * sit, lerp(Math.PI / 2 - 0.25, 0.1, Math.max(done, sit)), 0, 'YXZ')
      const swing = HIT.reduce((m, q) => m + hold(t, q - 0.55, q - 0.2, q - 0.08, q), 0); work[1].rotation.x = -1.15 - 1.5 * swing + 0.3 * done; work[0].rotation.x = -0.5 - 2 * done - 1.2 * sit; hammer.visible = t < FULL + 0.1
      four.forEach((q, i) => { const k = part(t, HIT[i], HIT[i] + 0.7), u = ramp(k, 0, 1), fade = 1 - ramp(t, 14.1 + i * 0.08, 14.6 + i * 0.08); show(q, hold(k, 0, 0.3, 2, 3) * fade * (1 + 0.12 * boing(t, HIT[i] + 0.7, 18, 5))); q.position.set(lerp(0.06, -0.33 + i * 0.22, u), lerp(0.1, 0.62, u) + 0.16 * hop(k, 0, 1) + 0.012 * Math.sin(t * 3 + i) + 0.05 * hop(t, 12.6 + i * 0.12, 12.95 + i * 0.12), lerp(0.2, -0.1, u)); q.rotation.y = (1 - u) * TAU })
      rest.forEach((q, i) => { const k = part(t, FULL + i * 0.07, FULL + 0.75 + i * 0.07), to = [-0.32, -0.24, 0.15, 0.24][i]; show(q, (k > 0 ? pop(Math.min(1, k * 2)) : 0) * (1 - ramp(t, 14 + i * 0.07, 14.5 + i * 0.07))); q.position.set(lerp(0.06, to, k), lerp(0.1, 0.085, k) + 0.4 * hop(k, 0, 1), lerp(0.2, 0.37 - 0.03 * (i % 2), k)); q.rotation.set(-0.15 * k, 0, (1 - k) * 7 + (i % 2 ? 0.16 : -0.12) * k) })
    }
    secret('ytterby', g, {
      seconds: 15,
      cues: [[1.9, () => sound.glide(90, 130, { dur: 1.2, vol: 0.1 })], [3.35, () => { sound.note(30, { voice: 'wood', dur: 0.4, vol: 0.32 }); sparks.burst(at(0.03), { n: 14, colors: ['#c9bfae', '#d9bbae'], up: 0.4, speed: 0.5 }) }], [3.55, () => sound.tune('76:.25 73:.25 76:.25', { bpm: 170, voice: 'organ', vol: 0.05 })],
        ...HIT.flatMap((q, i): Cue[] => [[q, () => { sound.note(45, { voice: 'wood', dur: 0.12, vol: 0.28 }); sound.note(88, { voice: 'glass', dur: 0.1, vol: 0.1 }) }], [q + 0.12, () => sound.tune(['60:.4 64:.4 67:1', '62:.4 65:.4 69:1', '64:.4 67:.4 71:1', '65:.4 69:.4 72:1'][i], { bpm: 230, voice: 'glass', vol: 0.13 })]]),
        [10.7, () => sound.glide(120, 380, { dur: 0.8, vol: 0.1 })], [FULL, () => { sound.tune('72:.25 76:.25 79:.25 84:1', { bpm: 210, voice: 'glass', vol: 0.14 }); sparks.burst(at(0.15), { n: 30, colors: ['#e88a4a', '#b9a4dd', '#8fcf9a', '#ffffff'], up: 1, speed: 0.8 }) }], ...[0, 1, 2, 3].map((i): Cue => [FULL + 0.75 + i * 0.07, () => sound.note(52 + i * 3, { voice: 'wood', dur: 0.08, vol: 0.12 })]), [12.6, () => sound.tune('72:.5 74:.5 76:.5 77:.5 79:2', { bpm: 250, voice: 'glass', vol: 0.1 })]],
      play: pose, focus: 0.092, look: [0, 0.24, 0.05], walk: [[0, -42, 27]], photo: 12.4,
    })
  }
}

// What the big things do when somebody reads about them: Lapporten, the hole in the clouds, the King’s Trail and the brick hotel.
import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { chair, gate, hiker, hotel } from './models'
import { LIFT, SPOT, TRAIL, V, type Cue, type Stage } from './stage'

const seen = (o: T.Object3D, k: number, size = 1) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.001, k * size)) }

export function sights({ kit, root, sound, sparks, act, every, land, past, rail }: Stage) {
  const { height } = land

  // ---------- Lapporten: a line across, and a goose ----------
  {
    const a = V(-6.15, 0, -10.15), b = V(-3.17, 0, -10.95); a.y = height(a.x, a.z) + 0.03; b.y = height(b.x, b.z) + 0.03
    const g = kit.live(root, a.x, a.y, a.z), d = b.clone().sub(a), yaw = Math.atan2(-d.z, d.x), N = 24
    const on = (k: number, out = V(0, 0, 0)) => out.set(d.x * k, d.y * k - 0.5 * k * (1 - k), d.z * k)
    const rope = Array.from({ length: N }, (_, i) => { const r = kit.live(g), p = on(i / N), q = on((i + 1) / N); kit.rod(r, '#ffd23c', p.toArray(), q.toArray(), 0.013); return r })
    const drone = kit.live(g); kit.box(drone, '#2f3440', 0.09, 0.03, 0.06); for (const s of [-1, 1]) for (const u of [-1, 1]) kit.disk(drone, '#c9d2da', 0.035, 0.008, s * 0.06, 0.03, u * 0.05)
    const man = kit.person(g, 0, 0, 0, { coat: '#e0452f', trousers: '#2f4f86', size: 0.62, hair: '#d9b25f' }), crew = [['#2f7fae', 0.02, -0.17], ['#e8b63e', 0.05, 0.2], ['#5a9a58', -0.04, 0.38]].map(([c, x, z]) => { const px = d.x + (x as number), pz = d.z + (z as number); return kit.person(g, px, height(a.x + px, a.z + pz) - a.y, pz, { coat: c as string, size: 0.55, turn: -Math.PI / 2 }) })
    const goose = (size: number) => { const b = kit.gull(g, 0, 0, 0, size, '#8d8172'); kit.ball(b, '#f3efe6', 0.07, -0.08, -0.01, 0, 0.04, 0.045); kit.rod(b, '#6b6055', [0.09, 0.02, 0], [0.19, 0.13, 0], 0.022); kit.ball(b, '#6b6055', 0.036, 0.2, 0.145, 0); kit.cone(b, '#ef9a34', 0.018, 0.06, 0.225, 0.14, 0, 6).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) kit.rod(b, '#ef9a34', [0, -0.04, s * 0.02], [0.01, -0.11, s * 0.02], 0.008); return b }
    const flock = Array.from({ length: 6 }, () => goose(0.8)), hero = goose(0.95), p = V(0, 0, 0), q = V(0, 0, 0)
    /** Through the gate from behind and out over Abisko. */
    const fly = (t: number, i: number) => { const k = part(t, 2.2, 6.4), row = Math.ceil(i / 2), side = i % 2 ? 1 : -1; return V(1.35 + 0.35 * side * row + 1.4 * k, -0.62 - 0.03 * row + 0.5 * k, -3.6 + 9 * k - 0.34 * row) }
    const walk = (t: number) => lerp(0.02, 0.42, part(t, 2, 4.9)) + 0.52 * part(t, 6.1, 9.7), lead = (t: number) => (t < 6.1 ? 0.55 : lerp(0.55, 0.985, part(t, 6.1, 9.3)))
    act('lapporten', g, {
      seconds: 12.5,
      cues: [[0.2, () => sound.glide(300, 520, { dur: 1.5, vol: 0.04, type: 'sawtooth' })], [1.8, () => sound.note(76, { voice: 'wood', vol: 0.14 })], [2, () => sound.hiss({ from: 500, to: 700, dur: 8, vol: 0.04 })], ...[2.7, 3.2, 3.9, 4.5].map((s, i): Cue => [s, () => { sound.glide(560 - 40 * (i % 2), 380, { dur: 0.16, vol: 0.07, type: 'sawtooth' }) }]), [5.1, () => { sound.glide(300, 820, { dur: 0.5, vol: 0.07 }); sound.glide(820, 420, { dur: 0.5, delay: 0.5, vol: 0.06 }) }], [5.2, () => sound.glide(520, 340, { dur: 0.2, vol: 0.1, type: 'sawtooth' })], ...Array.from({ length: 8 }, (_, i): Cue => [6.2 + i * 0.42, () => sound.note([60, 64, 67, 64, 62, 65, 69, 67][i], { voice: 'wood', vol: 0.09 })]), [9.9, () => { sound.tune('72:.5 76:.5 79:1.5', { bpm: 220, voice: 'brass', vol: 0.09 }); sparks.burst(V(b.x, b.y + 0.5, b.z), { n: 30 }) }], [10.5, () => { for (const s of [0, 0.25]) sound.glide(560, 360, { dur: 0.18, delay: s, vol: 0.1, type: 'sawtooth' }) }]],
      play(t) {
        const out = ramp(t, 11.8, 12.4), k = part(t, 0.2, 1.8); rope.forEach((r, i) => (r.visible = t > 0 && k * N > i && out < 1 - i / N))
        on(Math.min(1, k), p); drone.position.copy(p).add(V(0, 0.12, 0)); drone.position.y += 2 * ramp(t, 1.9, 3.2); drone.position.x += 1.5 * ramp(t, 1.9, 3.2); seen(drone, t > 0 ? 1 - ramp(t, 2.7, 3.2) : 0)
        // One foot in front of the other. When the goose comes down on the line, it bounces.
        const w = walk(t), shake = boing(t, 5.15, 9, 1.1), step = (t > 2 && t < 4.9) || (t > 6.1 && t < 9.7) ? 1 : 0; on(w, p); p.y += 0.07 * shake * hold(w, 0, 0.1, 0.9, 1)
        man.g.position.copy(p).add(V(0, 0.01, 0)); man.g.rotation.set(0, yaw + Math.PI / 2, 0.16 * Math.sin(t * 2.3) * step + 0.5 * shake); man.g.visible = t > 0 && out < 1; if (t > 9.7) { man.g.position.lerp(V(d.x + 0.05, height(b.x + 0.05, b.z + 0.1) - a.y, d.z + 0.1), part(t, 9.7, 10)) }
        man.walk(t * 6, step * 0.5); const joy = hold(t, 9.8, 10.1, 11.4, 11.8); man.armL.rotation.set(0, 0, -1.45 - 0.5 * Math.sin(t * 2.3) * step - 0.9 * shake - 1.1 * joy); man.armR.rotation.set(0, 0, 1.45 - 0.5 * Math.sin(t * 2.3) * step - 0.9 * shake + 1.1 * joy)
        crew.forEach((c, i) => { c.g.visible = t > 0 && out < 1; const h = joy * Math.abs(Math.sin(t * 8 + i)); c.g.position.y = height(a.x + c.g.position.x, a.z + c.g.position.z) - a.y + 0.08 * h; c.armL.rotation.z = -2.6 * joy; c.armR.rotation.z = 2.6 * joy + 1.2 * hold(t, 2.2, 2.6, 4, 4.6) })
        flock.forEach((f, i) => { f.visible = t > 2.2 && t < 6.4; f.position.copy(fly(t, i + 1)); f.rotation.set(0, -1.3, 0); f.flap(t * 11 + i); f.scale.setScalar(0.8 * hold(t, 2.2, 2.7, 6, 6.4) + 0.001) })
        hero.visible = t > 2.2 && out < 1; hero.scale.setScalar(0.95 * ramp(t, 2.2, 2.7) + 0.001)
        const l = ramp(t, 3.6, 5.15); fly(Math.min(t, 5.15), 0).toArray(); p.copy(fly(Math.min(t, 5.15), 0)); on(lead(t), q); q.y += 0.115 + 0.07 * shake; hero.position.lerpVectors(p, q, l); const fly2 = ramp(t, 11, 12.3); hero.position.add(V(2.6 * fly2, 1.4 * fly2, 1.5 * fly2))
        hero.rotation.set(0, lerp(-1.3, yaw, ramp(t, 4.4, 5.1)), t > 5.2 && t < 9.3 ? 0.12 * Math.sin(t * 7) : 0.35 * hold(t, 10.4, 10.55, 10.7, 10.9)); hero.flap(l < 1 || fly2 > 0 ? t * 13 : 0.2)
      },
      focus: 0.155, look: [d.x / 2, d.y / 2 + 0.14, d.z / 2], walk: [[0, -4, 15]], photo: 7.4,
    })
  }

  // ---------- the hole in the clouds, and the lift up Nuolja ----------
  {
    const [X, Z] = SPOT.sky, low = V(LIFT[0], 0, LIFT[1]), top = V(X - 0.52, 0, Z - 0.13); low.y = height(low.x, low.z); top.y = height(top.x, top.z)
    // The rope follows the slope from mast to mast. A house at each end hides the big wheel.
    const dir = top.clone().sub(low).setY(0).normalize(), n = V(-dir.z, 0, dir.x), M = 4, mast = Array.from({ length: M + 2 }, (_, i) => { const k = i / (M + 1), x = lerp(low.x, top.x, k), z = lerp(low.z, top.z, k); return V(x, height(x, z) + (i && i <= M ? 0.36 : 0.27), z) })
    const at = (k: number, s: number, out = V(0, 0, 0)) => { const f = Math.min(M + 0.999, k * (M + 1)), i = Math.floor(f), u = f - i; return out.lerpVectors(mast[i], mast[i + 1], u).addScaledVector(n, s * 0.13).setY(lerp(mast[i].y, mast[i + 1].y, u) - 0.12 * u * (1 - u)) }
    for (const s of [-1, 1]) for (let i = 0; i < 28; i++) kit.rod(root, '#4b5058', at(i / 28, s).toArray(), at((i + 1) / 28, s).toArray(), 0.006)
    for (let i = 1; i <= M; i++) { const m = mast[i]; kit.rod(root, '#8b9198', [m.x, m.y - 0.4, m.z], [m.x, m.y + 0.02, m.z], 0.016); const p = at(i / (M + 1), -1), q = at(i / (M + 1), 1); kit.rod(root, '#8b9198', [p.x, p.y + 0.012, p.z], [q.x, q.y + 0.012, q.z], 0.013) }
    const yaw = -Math.atan2(dir.z, dir.x); for (const [m, s] of [[mast[0], -1], [mast[M + 1], 1]] as const) { const g = kit.group(root, m.x + dir.x * s * 0.1, m.y - 0.3, m.z + dir.z * s * 0.1); g.rotation.y = yaw; kit.box(g, '#6b4a3a', 0.24, 0.24, 0.4, 0, -0.06, 0); kit.box(g, '#17181d', 0.01, 0.2, 0.33, -s * 0.12, 0.06, 0); kit.box(g, '#6b4a3a', 0.2, 0.18, 0.4, s * 0.02, 0.18, 0); kit.box(g, '#3f424a', 0.3, 0.02, 0.46, 0, 0.36, 0) }
    const seats = Array.from({ length: 12 }, (_, i) => chair(kit, root, [['#d8402f', '#3f78b5'], undefined, ['#e8b63e'], undefined, ['#5a9a58', '#8a5a9a'], undefined][i % 6] as string[] | undefined)), v = V(0, 0, 0)
    every((t) => seats.forEach((c, i) => { const k = (t * 0.02 + i / 12) % 1, up = k < 0.5, u = up ? k * 2 : 2 - k * 2; at(u, up ? -1 : 1, v); c.position.copy(v); c.rotation.y = up ? yaw : yaw + Math.PI; c.scale.setScalar(Math.max(0.001, ramp(Math.min(u, 1 - u), 0.005, 0.03))) }))
    // The Aurora Sky Station: a brown wooden house with a terrace, and people who look up.
    const y0 = height(X, Z), g = kit.live(root, X, y0, Z), house = kit.group(g, 0.12, 0, -0.18); house.rotation.y = yaw
    kit.box(house, '#6d6a6b', 0.5, 0.12, 0.28, 0, -0.1, 0); kit.box(house, '#5d4031', 0.48, 0.17, 0.26); for (let i = 0; i < 5; i++) kit.box(house, kit.window, 0.06, 0.07, 0.265, -0.18 + i * 0.09, 0.07, 0); kit.box(house, kit.window, 0.485, 0.07, 0.16, 0, 0.07, 0); const roof = kit.box(house, '#3f424a', 0.56, 0.02, 0.36, 0, 0.18, 0); roof.rotation.x = -0.1; kit.box(house, '#5d4031', 0.12, 0.14, 0.12, -0.16, 0.18, 0); kit.box(house, kit.window, 0.125, 0.06, 0.125, -0.16, 0.235, 0); kit.box(house, '#3f424a', 0.15, 0.015, 0.15, -0.16, 0.32, 0)
    kit.box(g, '#a07c54', 0.62, 0.1, 0.34, 0.06, -0.07, 0.2); for (let i = 0; i <= 4; i++) kit.rod(g, '#7a5a3e', [-0.23 + i * 0.145, 0.03, 0.36], [-0.23 + i * 0.145, 0.12, 0.36], 0.007); kit.rod(g, '#7a5a3e', [-0.25, 0.12, 0.36], [0.37, 0.12, 0.36], 0.008)
    const guests = [['#e0452f', -0.12], ['#3f78b5', 0.2]].map(([c, x], i) => { const s = kit.live(g, x as number, 0.03, 0.2); kit.rod(s, '#c9a26c', [-0.05, 0, -0.08], [-0.05, 0.1, 0.06], 0.008); kit.rod(s, '#c9a26c', [0.05, 0, -0.08], [0.05, 0.1, 0.06], 0.008); const b = kit.box(s, i ? '#f2efe6' : '#e8c23c', 0.1, 0.012, 0.2, 0, 0.06, -0.02); b.rotation.x = -0.55; const p = kit.person(s, 0, -0.005, 0.0, { coat: c as string, size: 0.5, hat: i ? '#f2efe6' : undefined }); p.g.rotation.x = -0.6; p.legL.rotation.x = p.legR.rotation.x = -0.9; const shades = kit.live(p.head, 0, 0.075, 0.078); kit.box(shades, '#17181d', 0.12, 0.03, 0.02); return { p, shades } })
    const brolly = kit.live(guests[0].p.armR, 0.03, -0.15, 0); kit.rod(brolly, '#3a3036', [0, 0.02, 0], [0, -0.42, 0], 0.01); const cap = kit.cone(brolly, '#2f8f86', 0.24, 0.1, 0, -0.45, 0, 10); cap.rotation.x = Math.PI
    const show = kit.live(g), clouds = Array.from({ length: 9 }, (_, i) => { const c = kit.live(show), m = kit.cloud(c, 0, 0, 0, 1, i % 3 ? '#8d97a4' : '#a3acb8'), rain = kit.live(c); for (let k = 0; k < 14; k++) kit.rod(rain, '#a9d3ee', [(dice(k, i) - 0.5) * 1.1, -0.2, (dice(k, i + 9) - 0.5) * 0.5], [(dice(k, i) - 0.5) * 1.1 - 0.05, -0.42, (dice(k, i + 9) - 0.5) * 0.5], 0.011); return { c, m, rain, z: -4.6 + ((i * 3) % 5) * 1.25 + 0.6 * dice(i, 3), y: 1.75 + 0.45 * dice(i, 4), from: i * 0.62, s: 0.95 + 0.4 * dice(i, 5) } })
    const small = kit.live(show); kit.cloud(small, 0, 0, 0, 0.42, '#ffffff'); const drops = Array.from({ length: 3 }, () => { const d = kit.live(show); kit.ball(d, '#4fa9e0', 0.022, 0, 0, 0, 0.034); return d })
    const eye = kit.live(g)
    act('nuolja', g, {
      seconds: 13,
      cues: [[0.2, () => sound.hiss({ from: 260, to: 420, dur: 3, vol: 0.13 })], ...[1, 2, 3, 4, 5].map((s): Cue => [s, () => sound.hiss({ from: 3200, to: 2400, dur: 1.4, vol: 0.06 })]), [2.6, () => sound.note(33, { voice: 'organ', dur: 1.4, vol: 0.12 })], [6.6, () => sound.tune('67 71 74 79:2', { bpm: 200, voice: 'glass', vol: 0.07 })], [8.4, () => sound.glide(300, 520, { dur: 0.7, vol: 0.05 })], ...[9.3, 9.9, 10.5].map((s, i): Cue => [s, () => sound.note(88 - i * 3, { voice: 'glass', vol: 0.12 })]), [11.2, () => sound.glide(700, 240, { dur: 0.5, vol: 0.06 })]],
      idle(t) { for (const [i, { p }] of guests.entries()) p.head.rotation.x = -0.25 + 0.08 * Math.sin(t * 0.7 + i * 2) },
      play(t) {
        // The camera looks at the clouds first, and then at who sits below the last one.
        const down = ramp(t, 5.6, 8.2); eye.position.set(lerp(0.9, 0.05, down), lerp(1.2, 0.42, down), lerp(-0.25, 0.2, down)); show.visible = t > 0
        // They come in from the west, heavy and grey, and get lighter with every ridge.
        for (const { c, rain, z, y, from, s } of clouds) { const k = part(t, from * 0.7 - 1.4, from * 0.7 + 5), dry = ramp(k, 0.3, 1); c.position.set(7.4 - 6 * k, y, z); c.visible = k > 0 && k < 1; c.scale.setScalar(Math.max(0.001, s * ramp(k, 0, 0.12) * (1 - dry * 0.96))); rain.visible = k > 0.18 && k < 0.9; rain.position.y = -0.9 * ((t * 1.7 + z) % 0.5); rain.scale.y = 1 + 1.2 * ((t * 1.7 + z) % 0.5) }
        // The smallest of them gets through after all, and does what it can.
        const [gx, gz] = [-0.12, 0.28], push = 1 + 0.2 * (hop(t, 9, 9.4) + hop(t, 9.6, 10) + hop(t, 10.2, 10.6)); small.position.set(lerp(3.6, gx, ramp(t, 5.6, 8.4)), 1.02 + 0.03 * Math.sin(t * 2), lerp(-1.2, gz, ramp(t, 5.6, 8.4))); const gone = 1 - ramp(t, 10.8, 12); small.visible = t > 5.4 && gone > 0.02; small.scale.set(ramp(t, 5.4, 6.4) * gone * push + 0.001, ramp(t, 5.4, 6.4) * gone * (2 - push) + 0.001, gone * push * ramp(t, 5.4, 6.4) + 0.001)
        drops.forEach((d, i) => { const a = 9.2 + i * 0.6, k = part(t, a, a + 0.32); d.visible = k > 0 && k < 1; d.position.set(gx + 0.05 * (i - 1), lerp(0.85, 0.5, k * k), gz) })
        const open = hold(t, 8.5, 8.9, 11.4, 12), [one, two] = guests; brolly.visible = open > 0.01; brolly.scale.setScalar(Math.max(0.001, open)); one.p.armR.rotation.set(-0.0 - 2.5 * open + 0.6 * open, 0, 0); one.shades.position.y = two.shades.position.y = 0.075 + 0.05 * hold(t, 7.6, 8, 11.2, 11.8); for (const { p } of guests) p.head.rotation.x = -0.25 - 0.3 * hold(t, 6.4, 7, 11, 12)
      },
      focus: 0.2, look: eye, walk: [[0, -52, 13], [5.6, -52, 13], [8.2, -46, 15, 0.55]], photo: 3.6,
    })
  }

  // ---------- the King’s Trail ----------
  {
    const [X, Z] = SPOT.gate, Y = height(X, Z), g = kit.live(root, X, Y, Z), turn = Math.atan2(TRAIL[0][0] - TRAIL[2][0], TRAIL[0][1] - TRAIL[2][1])
    { const p = kit.group(g); p.rotation.y = turn; gate(kit, p) }
    const c = Math.cos(turn), s = Math.sin(turn), floor = (x: number, z: number) => height(X + x, Z + z) - Y
    /** From steps in front of the gate (v) and beside it (u) to the ground here. */
    const spot = (u: number, v: number) => V(u * c + v * s, floor(u * c + v * s, -u * s + v * c) + 0.03, -u * s + v * c), way = new T.CatmullRomCurve3(TRAIL.slice(1, 5).map(([x, z]) => V(x - X, 0, z - Z)))
    const up = (k: number) => { const v = way.getPointAt(Math.min(1, Math.max(0, k))); return v.setY(floor(v.x, v.z) + 0.03) }
    const fresh = [['#e0452f', '#2f6fae', -0.17], ['#2f8f86', '#e8a23c', 0], ['#e8c23c', '#a8408a', 0.17]].map(([coat, bag, u], i) => ({ ...hiker(kit, g, { coat: coat as string, trousers: ['#3a4660', '#6d5a48', '#2f3440'][i], hair: ['#d9b25f', '#4a3024', '#8a5a34'][i] }, bag as string, 1.4), u: u as number }))
    const worn = [0, 1].map((i) => { const h = hiker(kit, g, { coat: ['#7d7360', '#6b6f62'][i], trousers: '#5a5046', hair: '#7a5a3e' }, ['#8a6f52', '#6f7560'][i], 0.72), beard = kit.live(h.head, 0, 0.02, 0.05); kit.ball(beard, ['#8a5f36', '#b9b2a6'][i], 0.075, 0, -0.05, 0, 0.115, 0.05); kit.ball(beard, ['#8a5f36', '#b9b2a6'][i], 0.055, 0, -0.14, 0.01, 0.07, 0.035); kit.box(h.g, '#e2d8c0', 0.05, 0.05, 0.02, 0.04, 0.2, 0.095); return h })
    const stone = spot(0.42, 0.16); kit.ball(g, '#8d8982', 0.1, stone.x, stone.y + 0.02, stone.z, 0.08, 0.08)
    const boots = [0, 1].map(() => { const b = kit.live(g); kit.box(b, '#5b3a26', 0.034, 0.055, 0.04); kit.box(b, '#5b3a26', 0.034, 0.028, 0.07, 0, 0, 0.018); return b }), smell = Array.from({ length: 9 }, (_, i) => { const p = kit.live(g); kit.ball(p, i % 2 ? '#b9c95a' : '#cfd97e', 0.05); return p })
    const pose = (h: { g: T.Object3D }, p: T.Vector3, to: T.Vector3 | number) => { h.g.position.copy(p); h.g.rotation.y = typeof to === 'number' ? to : Math.atan2(to.x - p.x, to.z - p.z) }
    act('kungsleden', g, {
      seconds: 14,
      cues: [[0.6, () => sound.note(84, { voice: 'glass', vol: 0.1 })], [0.65, () => sound.hiss({ from: 5000, to: 3000, dur: 0.08, vol: 0.12 })], ...Array.from({ length: 8 }, (_, i): Cue => [1.6 + i * 0.4, () => sound.note(43 + (i % 2) * 2, { voice: 'wood', vol: 0.09 })]), [5.2, () => sound.tune('60:.5 62:.5 64:.5 67:1.5', { bpm: 170, voice: 'brass', vol: 0.07 })], [7, () => sound.note(48, { voice: 'wood', vol: 0.18 })], [7.5, () => sound.note(46, { voice: 'wood', vol: 0.18 })], [7.9, () => sound.glide(180, 90, { dur: 1.2, vol: 0.1, type: 'triangle' })], [9.1, () => { for (let i = 0; i < 9; i++) sound.note(72 + (i % 3) * 3, { voice: 'wood', delay: i * 0.13, vol: 0.1 }) }], [11, () => sound.tune('67:.5 64:.5 60:1.5', { bpm: 170, voice: 'wood', vol: 0.1 })]],
      idle(t) { fresh.forEach((f, i) => { f.head.rotation.y = 0.3 * Math.sin(t * 0.8 + i * 2); f.armR.rotation.z = i === 1 ? 1.2 + 0.5 * Math.max(0, Math.sin(t * 2)) : 0 }) },
      play(t) {
        // Three who have not taken a step yet, and two who come from the other end.
        fresh.forEach((f, i) => {
          const home = spot(f.u, 0.2 + 0.05 * (i % 2)), back = spot(f.u - 0.32, 0.1 + 0.05 * i), run = part(t, 9.1 + i * 0.12, 11.2 + i * 0.12), m = ramp(t, 4.2, 4.9)
          if (run <= 0) { const p = home.clone().lerp(back, m); p.y = floor(p.x, p.z) + 0.03; pose(f, p, turn - 0.0 + 1.2 * m); f.walk(t * 14, m > 0 && m < 1 ? 0.6 : 0) }
          else if (run < 1 || t < 12) { const k = run * (1 + 1), a = spot(-0.02, 0.02), p = k < 0.35 ? back.clone().lerp(a, k / 0.35) : up((k - 0.35) * 0.55); p.y = (k < 0.35 ? floor(p.x, p.z) + 0.03 : p.y) + 0.03 * Math.abs(Math.sin(t * 16 + i)); pose(f, p, k < 0.35 ? a.clone().add(V(0.001, 0, 0)) : up((k - 0.35) * 0.55 + 0.03)); f.walk(t * 17 + i, 1) }
          // They forgot the photograph.
          else { const k = part(t, 12, 13.6), p = up(0.3 * (1 - k) + 0.07 * i * (1 - k)); p.x += f.u * Math.min(1, k * 4) * 0.8; if (k > 0.75) p.lerp(home, (k - 0.75) * 4); p.y = floor(p.x, p.z) + 0.03; pose(f, p, turn); f.walk(t * 13, k < 1 ? 0.6 : 0) }
          f.g.visible = !(run >= 1 && t < 12); const nose = hold(t, 7.9, 8.2, 9.1, 9.3); f.armL.rotation.set(-2.5 * nose, 0, 0.5 * nose); f.armR.rotation.z = hold(t, 0.2, 0.5, 1.4, 1.7) * (i === 1 ? 2.6 : 1.1); f.g.rotation.z = 0.12 * nose; f.head.rotation.y = 0
        })
        worn.forEach((w, i) => {
          const k = part(t, 1.2 + i * 0.35, 4.9 + i * 0.5), sit = ramp(t, 6.2, 6.7) * (i ? 0 : 1), end = spot(i ? 0.24 : 0.4, i ? 0.44 : 0.27), p = k < 1 ? up(0.95 * (1 - k)) : spot(0, 0.0), q = part(t, 4.9 + i * 0.5, 5.8 + i * 0.4); w.g.visible = t > 1.2 && t < 13.4
          if (k >= 1) p.lerp(end, q); p.y = floor(p.x, p.z) + 0.03; const leave = part(t, 11.6, 13.4); if (leave > 0) { p.lerp(spot(0.72, 0.62 + 0.1 * i), leave); p.y = floor(p.x, p.z) + 0.03 }
          const walking = k < 1 || (q > 0 && q < 1) || leave > 0; pose(w, p, leave > 0 ? turn + 1.6 : k < 1 ? up(0.95 * (1 - k) - 0.04) : turn - 0.7 * q * (i ? 1 : 1)); if (k >= 1 && k < 1.01 && q < 1) w.g.rotation.y = turn; w.walk(t * 6 + i, walking ? 0.5 : 0); w.g.position.y += -0.035 * sit * (1 - ramp(t, 11.2, 11.6)); const down = sit * (1 - ramp(t, 11.2, 11.6)); if (!walking) w.legL.rotation.x = w.legR.rotation.x = -1.35 * down
          w.g.scale.setScalar(0.5 * ramp(t, 1.2, 1.5) * (1 - ramp(t, 13.1, 13.4)) + 0.001); w.armL.rotation.x += -1.2 * down * hold(t, 6.7, 6.9, 7.7, 8); w.armR.rotation.z = i ? 2.4 * hold(t, 5.2, 5.5, 6.4, 6.7) : 2.3 * hold(t, 9.6, 9.9, 10.8, 11.1)
        })
        boots.forEach((b, i) => { const a = 6.8 + i * 0.5, k = part(t, a, a + 0.4), f = spot(0.34 + i * 0.12, 0.42 + 0.02 * i), from = spot(0.36 + i * 0.05, 0.36); b.visible = k > 0 && t < 11.6; b.position.lerpVectors(from, f, k); b.position.y += 0.18 * 4 * k * (1 - k); b.rotation.set(6 * k * (1 - k), turn + 0.5 * i, 0) })
        smell.forEach((p, i) => { const k = part(t, 7.4 + i * 0.16, 9.4 + i * 0.16), a = spot(0.4 - 0.8 * k, 0.42 + 0.12 * Math.sin(i * 2)); p.visible = k > 0 && k < 1; p.position.set(a.x, a.y + 0.08 + 0.22 * k + 0.05 * Math.sin(t * 5 + i), a.z); p.scale.setScalar(Math.max(0.001, 1.3 * hold(k, 0, 0.2, 0.6, 1))) })
      },
      focus: 0.085, look: [0.06, 0.24, 0.15], walk: [[0, 19, 31]], photo: 8.6,
    })
  }

  // ---------- the hotel that came by train ----------
  {
    const [X, Z] = SPOT.hotel, Y = height(X, Z), g = kit.live(root, X, Y, Z), turn = 0.28, body = kit.live(g); body.rotation.y = turn
    kit.box(body, '#9b958a', 1.02, 0.09, 0.36, 0, -0.075, 0); kit.box(body, '#b9b2a2', 0.3, 0.03, 0.16, -0.12, -0.02, 0.24)
    const parts = hotel(kit, body), rest = parts.map((p) => p.position.clone())
    const engine = kit.live(g), wagons = Array.from({ length: 3 }, (_, i) => { const w = kit.live(g); kit.box(w, '#3b3a40', 0.36, 0.035, 0.15, 0, 0.035, 0); for (const u of [-0.12, 0.12]) kit.box(w, '#23222a', 0.07, 0.04, 0.12, u, 0, 0); for (const z of [-0.07, 0.07]) kit.box(w, '#8a5a3c', 0.36, 0.04, 0.01, 0, 0.07, z); const pile = kit.live(w, 0, 0.07, 0); for (let k = 0; k < 9; k++) kit.box(pile, k % 2 ? '#a2594a' : '#9a5240', 0.09, 0.045, 0.055, -0.11 + (k % 3) * 0.11, Math.floor(k / 6) * 0.045, -0.03 + (Math.floor(k / 3) % 2) * 0.06); return Object.assign(w, { pile, i }) })
    kit.box(engine, '#23222a', 0.4, 0.05, 0.12, 0, 0.01, 0); kit.box(engine, '#6f3f2c', 0.42, 0.14, 0.15, 0, 0.055, 0); kit.box(engine, '#8c8f94', 0.38, 0.02, 0.13, 0, 0.195, 0); for (const s of [-1, 1]) { for (const z of [-0.035, 0.035]) kit.box(engine, '#2b3442', 0.012, 0.045, 0.045, s * 0.207, 0.13, z); kit.ball(engine, '#fff2b8', 0.014, s * 0.212, 0.09, 0); kit.rod(engine, '#3b3f49', [s * 0.12, 0.21, -0.05], [s * 0.12, 0.29, 0], 0.007); kit.box(engine, '#3b3f49', 0.012, 0.01, 0.12, s * 0.12, 0.29, 0) }
    const cars = [engine, ...wagons].map((o, i) => ({ g: o as T.Object3D, back: i ? 0.44 + (i - 1) * 0.38 : 0 })), STOP = rail.near(X + 0.55, Z - 0.75), put = (s: number) => { rail.run(cars, s); for (const c of cars) c.g.position.sub(g.position) }
    const crew = [['#3f6fa8', -0.62, 0.22], ['#c8803a', 0.62, 0.12], ['#6b7a4a', 0.1, 0.42]].map(([coat, x, z]) => { const p = kit.person(body, x as number, -0.01, z as number, { coat: coat as string, trousers: '#4a4238', hat: undefined, size: 0.52, turn: x === 0.1 ? Math.PI : -Math.sign(x as number) * 1.2 }); kit.disk(p.head, '#c9b48a', 0.085, 0.045, 0, 0.12, 0, 0.075, 12); kit.disk(p.head, '#c9b48a', 0.105, 0.012, 0, 0.115, 0.015, 0.105, 12); return p })
    const guest = kit.person(body, 0, -0.01, 0, { coat: '#3f3a52', trousers: '#2b2a33', size: 0.52 }); kit.disk(guest.head, '#2b2a33', 0.07, 0.09, 0, 0.12, 0); kit.disk(guest.head, '#2b2a33', 0.105, 0.012, 0, 0.12, 0); const bag = kit.live(body); kit.box(bag, '#8a5a34', 0.09, 0.07, 0.045); kit.box(bag, '#3a2a20', 0.03, 0.015, 0.012, 0, 0.07, 0)
    const last = kit.live(body); kit.box(last, '#b3614f', 0.075, 0.035, 0.04)
    const order = rest.map((_, i) => i), A = 3, EACH = 0.42, land1 = (i: number) => A + i * EACH + 0.7, w0 = V(0, 0, 0)
    act('hotel', g, {
      seconds: 15,
      cues: [[0.3, () => sound.glide(420, 420, { dur: 0.5, vol: 0.06, type: 'triangle' })], [0.4, () => sound.hiss({ from: 300, to: 160, dur: 2, vol: 0.12 })], [2.4, () => sound.glide(900, 500, { dur: 0.6, vol: 0.05 })], ...order.map((i): Cue => [land1(i), () => sound.note([48, 52, 55, 57, 60, 62, 64, 67, 69, 71, 72, 76][i % 12], { voice: 'wood', vol: 0.15 })]), [9.3, () => sound.tune('72:.5 72:1.5', { bpm: 220, voice: 'glass', vol: 0.12 })], [10.6, () => sound.note(50, { voice: 'wood', vol: 0.16 })], [12, () => sound.tune('60:.5 r:.5 59:.5 r:.5 58:1.5', { bpm: 170, voice: 'wood', vol: 0.12 })], [12.6, () => sound.glide(420, 420, { dur: 0.6, vol: 0.05, type: 'triangle' })]],
      play(t) {
        past.on = t > 0 && t < 14.6
        const inn = part(t, 0.3, 2.7), off = part(t, 11.2, 14.4), s = STOP - 5 * (1 - inn) ** 2 + 7 * off * off; put(s); for (const c of cars) { c.g.visible = t > 0.3 && t < 14.4; c.g.scale.setScalar(Math.max(0.001, ramp(t, 0.3, 0.7) * (1 - ramp(t, 14, 14.4)))) }
        parts.forEach((p, i) => {
          const a = A + order[i] * EACH, k = part(t, a, a + 0.7), away = part(t, 0.05 + (parts.length - i) * 0.05, 0.4 + (parts.length - i) * 0.05), r = rest[i]
          if (t <= 0 || k >= 1) { p.position.copy(r); p.scale.setScalar(1); p.rotation.set(0, 0, 0); p.visible = true; if (k >= 1 && t > 0) p.position.y += 0.02 * boing(t, a + 0.7, 26, 9); return }
          if (t < a) { p.visible = away < 1; p.position.copy(r); p.position.y -= 0.3 * away; p.scale.setScalar(Math.max(0.001, 1 - away)); return }
          const w = wagons[i % 3]; w0.copy(w.position).sub(body.position).applyAxisAngle(V(0, 1, 0), -turn); w0.y += 0.12; p.visible = true; p.position.lerpVectors(w0, r, k); p.position.y += 0.75 * 4 * k * (1 - k) * 0.7; p.scale.setScalar(lerp(0.3, 1, ramp(k, 0, 0.8))); p.rotation.set(0, (1 - k) * 3, (1 - k) * 1.5)
        })
        const left = 1 - part(t, A, A + EACH * parts.length); for (const w of wagons) { w.pile.visible = left > 0.02; w.pile.scale.set(1, Math.max(0.02, left), 1) }
        const work = hold(t, 2.8, 3.1, 8.6, 8.9), oops = hold(t, 10.7, 11, 14, 14.5); crew.forEach((c, i) => { c.g.visible = t > 0.6 && t < 14.7; seen(c.g, ramp(t, 0.6, 1) * (1 - ramp(t, 14.4, 14.7)), 0.52); c.armL.rotation.set(0, 0, -(1.9 + 0.5 * Math.sin(t * 7.5 + i)) * work); c.armR.rotation.set(0, 0, (1.9 - 0.5 * Math.sin(t * 7.5 + i)) * work); c.head.rotation.y = 0; if (i < 2) c.head.rotation.y = (i ? -0.9 : 0.9) * oops })
        // One brick is left over. Nobody has seen anything.
        const hero = crew[2], hide = ramp(t, 12, 12.6); hero.g.rotation.y = Math.PI - Math.PI * ramp(t, 10.3, 10.7); hero.armR.rotation.x = -1.4 * hold(t, 10.6, 10.9, 12, 12.6) + 0.7 * hide * (1 - ramp(t, 14.2, 14.5)); hero.head.rotation.x = 0.35 * hold(t, 10.8, 11, 11.7, 12); hero.head.rotation.y = 0.6 * Math.sin((t - 12.2) * 3.2) * hold(t, 12.2, 12.5, 14, 14.3)
        last.visible = t > 10.55 && t < 14.6; const out = lerp(0.115, -0.085, hide); last.position.set(hero.g.position.x + lerp(0.045, 0.02, hide), lerp(0.155, 0.11, hide), hero.g.position.z + out)
        // The first guest has been waiting since the second floor.
        const inside = part(t, 9.5, 10.5); guest.g.visible = t > 4.4 && inside < 1; const gx = lerp(-0.62, -0.32, part(t, 4.4, 5.6)), dx = lerp(gx, -0.12, inside), dz = lerp(0.4, 0.13, ramp(inside, 0.4, 1)); guest.g.position.set(dx, 0, dz); guest.g.rotation.y = inside > 0 ? lerp(1.4, Math.PI, ramp(inside, 0.2, 0.5)) : t < 5.6 ? 1.57 : 0.4; seen(guest.g, ramp(t, 4.4, 4.8) * (1 - ramp(inside, 0.85, 1)), 0.52); guest.walk(t * 9, t < 5.6 || inside > 0 ? 0.6 : 0); guest.legL.rotation.x += t > 5.8 && t < 9.3 ? -0.35 * Math.max(0, Math.sin(t * 9)) : 0
        bag.visible = guest.g.visible; bag.position.set(dx + (inside > 0 ? 0.0 : -0.09), 0, dz + 0.055); bag.scale.setScalar(Math.max(0.001, guest.g.scale.x / 0.52))
      },
      focus: 0.085, look: [0.05, 0.22, 0.02], walk: [[0, -8, 27], [9.8, -8, 27], [10.8, -2, 20, 0.85]], photo: 6.4,
    })
  }
}

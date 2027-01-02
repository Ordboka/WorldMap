import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, crowd, mould, onLand } from '@/engine/stagecraft'
import type { Kit } from '@/engine/kit'
import { ROW, ROWS, floor, quiet, tall, townsfolk, winter } from '../revue'
import { G } from '../land'
import { cast } from '../stage'

export const title = 'The jackdaw has the last page'
/** A jackdaw along +x: black, with a grey neck and a pale eye. `wings` is how high they are, and left out it sits. */
function daw(kit: Kit, g: T.Object3D, wings?: number) {
  kit.ball(g, '#15171d', 0.055, 0, 0.055, 0, 0.042, 0.042); kit.ball(g, '#8d93a3', 0.032, 0.045, 0.085, 0); kit.ball(g, '#15171d', 0.027, 0.062, 0.094, 0); kit.cone(g, '#0d0e12', 0.011, 0.035, 0.084, 0.09, 0, 5).rotation.z = -Math.PI / 2; const tail = kit.box(g, '#15171d', 0.07, 0.008, 0.032, -0.072, 0.045, 0); tail.rotation.z = 0.12
  for (const s of [-1, 1]) { kit.ball(g, '#eef3f8', 0.0055, 0.074, 0.1, s * 0.021); if (wings === undefined) { kit.ball(g, '#20242e', 0.05, -0.012, 0.06, s * 0.034, 0.03, 0.013); kit.rod(g, '#0d0e12', [0.008, 0, s * 0.014], [0.004, 0.03, s * 0.014], 0.004) } else { const w = kit.group(g, 0, 0.07, s * 0.02); w.rotation.x = -s * wings; kit.ball(w, '#1b1e27', 0.036, -0.006, 0, s * 0.065, 0.007, 0.075) } }
}

export default defineFinale({
  text: 'At midnight on New Year’s Eve an actor reads a poem at Skansen, and all of Sweden listens: “Ring out, wild bells” by Alfred Tennyson. It began in 1895. The year after, it had to be cancelled, because there was too much snow.',
  source: 'https://sv.wikipedia.org/wiki/Ny%C3%A5rsklockan',

  // A minute to midnight at Skansen. A man reads the poem to all of Sweden, and a jackdaw flies off with the last page. He has nothing to say. Then the old belfry says it for him, and the bells answer from island to island. Out of every tower comes a cloud of jackdaws, and on the twelfth stroke they all sit down on the ice. One is late. He had something to carry.
  show(stage) {
    const { kit, root, sound, sparks } = stage, phone = tall(), SNATCH = 1.75, RING = 3.1, B = 0.72, DROP = RING + 11 * B, BACK = DROP + 0.7, LAND = BACK + 1.7, END = 18.6, SKY = 0.045
    quiet(stage, (x, z) => Math.hypot(x - 6, z - 4) < 9 && Math.hypot(x - 11.35, z - 2.5) > 0.5 && Math.hypot(x - 14.3, z + 0.4) > 1.2 || (x > 12.6 && z < -3.9 && z > -5))
    const cold = winter(stage), name = onLand(stage, phone ? ROWS : ROW, () => SKY, phone ? { at: [4.95, 5.4], wide: 4.15 } : { at: [6.0, 5.75], wide: 6.7 })

    // ---------- Skansen: a man with a book, and everybody in woollen hats ----------
    const X = 15.24, Z = -0.72, Y = floor(X, Z), D = V(X + 0.02, Y + 0.3, Z + 0.17); kit.box(root, '#7a4a30', 0.5, 0.09, 0.36, X, Y - 0.02, Z + 0.06); kit.box(root, '#a5744a', 0.52, 0.014, 0.38, X, Y + 0.07, Z + 0.06)
    const man = cast(stage, root, '#2b2f3c', { trousers: '#22252e', hat: '#5a4030', hair: '#c9c5bd' }, 0.56); man.g.position.set(X, Y + 0.08, Z); kit.ring(man.g, '#b23a34', 0.07, 0.025, 0, 0.31, 0).rotation.x = Math.PI / 2; kit.box(man.g, '#b23a34', 0.05, 0.16, 0.02, 0.05, 0.15, 0.085)
    const desk = kit.group(root, X, Y + 0.08, Z + 0.17); kit.box(desk, '#6b4630', 0.035, 0.2, 0.035); kit.box(desk, '#8a5f3c', 0.2, 0.012, 0.13, 0, 0.19, 0).rotation.x = 0.35; for (const s of [-1, 1]) { const p = kit.box(desk, '#fbf4de', 0.082, 0.012, 0.11, s * 0.043, 0.2, 0); p.rotation.set(0.35, 0, s * 0.1) }
    for (const s of [-1, 1]) { kit.rod(root, '#3a332e', [X + s * 0.33, Y, Z + 0.16], [X + s * 0.33, Y + 0.38, Z + 0.16], 0.01); kit.box(root, kit.lit('#ffd98a'), 0.045, 0.06, 0.045, X + s * 0.33, Y + 0.36, Z + 0.16); kit.cone(root, '#2a2a30', 0.045, 0.035, X + s * 0.33, Y + 0.42, Z + 0.16, 4); kit.halo(root, '#ffb95c', 1.1, X + s * 0.33, Y + 0.39, Z + 0.17, { always: true, strength: 0.5 }) }
    const seats = Array.from({ length: 17 }, (_, i) => { const a = -0.8 + (1.6 * ((i % 9) + (i > 8 ? 0.5 : 0))) / 8, r = i > 8 ? 0.84 : 0.66, x = X + Math.sin(a) * r, z = Z + 0.08 + Math.cos(a) * r; return V(x, floor(x, z) - 0.005, z) }), folk = townsfolk(kit, root, seats.length, 0.42, true), face = seats.map((p) => Math.atan2(X - p.x, Z - p.z))
    // The bell hangs in the belfry that stands there, and a girl has the rope.
    const TOWER = V(14.85, floor(14.85, -1.6), -1.6), bell = kit.live(root, TOWER.x, TOWER.y + 0.25, TOWER.z); kit.lathe(bell, '#d3a14a', [[0.07, -0.13], [0.06, -0.1], [0.045, -0.05], [0.035, -0.02], [0, 0]], 0, 0, 0, 14); kit.ball(bell, '#8a6a34', 0.014, 0, -0.135, 0); const girl = cast(stage, root, '#c8402f', { skirt: '#c8402f', hat: '#f2e3c0', hair: '#e2c07a' }, 0.46), rope = kit.live(root, TOWER.x + 0.27, TOWER.y, TOWER.z + 0.06); kit.rod(rope, '#d9c8a4', [0, 0.1, 0], [-0.25, 0.3, -0.05], 0.005); girl.g.position.set(TOWER.x + 0.28, TOWER.y, TOWER.z + 0.1)
    kit.cut(root, '#eaf1fb', [[-0.325, 0], [0.325, 0], [0, 0.275]], 0.88, 14.4, G + 0.42 + 0.35, -0.17).rotation.y = Math.PI / 2
    const flakes = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.011)), 110, new T.MeshBasicMaterial({ color: '#ffffff' }))

    // ---------- jackdaws: where they live, and where they sit down ----------
    const places = dots(name.strokes, phone ? 0.088 : 0.082), from: [number, number, number, number][] = [[14.85, 1.35, -1.6, 0], [14.85, 1.35, -1.6, 1], [1.65, 1.5, 9.35, 2], [8.1, 0.9, 3.55, 3], [-1.85, 1.9, 1.75, 4], [-3.05, 1.4, -0.05, 5], [6.3, 1.7, 12.5, 6], [2.95, 1.6, -9.8, 7]]
    // The place of the one who is late: the foot of the last letter.
    const own = places.length - 1, slots = places.map((d) => name.put(d.x, d.y)), hero = slots[own], N = slots.length, size = (phone ? 1.05 : 1.12) * name.size, sit = crowd(root, mould((g) => daw(kit, g)), N), fly = [0.75, 0.1, -0.6].map((w) => crowd(root, mould((g) => daw(kit, g, w)), N))
    const flock = slots.map((s, i) => { const src = from[Math.floor(dice(i, 3) * from.length)], left = RING + src[3] * B + 0.1 + 0.6 * dice(i, 4); return { s, src, left, a: dice(i, 5) * TAU, r: 0.5 + 0.5 * dice(i, 6), y: 1.25 + 1.1 * dice(i, 7), down: DROP - 0.16 + 0.34 * dice(i, 8), look: (dice(i, 9) < 0.5 ? 0 : Math.PI) + (dice(i, 10) - 0.5) * 1.3 } }), C = V(5.7, 0, 5.0)
    const where = (f: (typeof flock)[0], t: number, out: T.Vector3) => { const a = f.a + 1.15 * t, sx = C.x + Math.cos(a) * 3.1 * f.r, sz = C.z + Math.sin(a) * 1.9 * f.r, sy = f.y + 0.3 * Math.sin(a * 2 + t), k = ramp(t, f.left, f.left + 2.3), d = ramp(t, f.down - 1.15, f.down); out.set(lerp(f.src[0] + 0.5 * Math.cos(f.a * 5), sx, k), lerp(f.src[1] + 0.8 * (f.r - 0.75), sy, k) + 0.7 * Math.sin(k * Math.PI), lerp(f.src[2] - 0.3 + 0.5 * Math.sin(f.a * 5), sz, k)); return out.lerp(f.s, d) }
    // The thief, a little bigger than the rest, because he is the hero of this.
    const thief = kit.live(root), still = kit.live(thief), air = [0.75, 0.1, -0.6].map((w) => { const g = kit.live(thief); daw(kit, g, w); return g }), page = kit.live(thief, 0.1, 0.086, 0); daw(kit, still); kit.box(page, '#fffdf2', 0.004, 0.13, 0.09, 0, -0.12, 0); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) kit.box(page, '#6b6a72', 0.002, 0.006, 0.062, s * 0.0026, -0.024 - i * 0.019, 0)
    const way = new T.CatmullRomCurve3([D.clone().add(V(0.13, -0.012, 0.0)), V(X + 0.12, Y + 0.5, Z + 0.3), V(X - 0.3, Y + 0.78, Z + 0.35), V(X - 1.1, Y + 1.15, Z + 0.4), V(X - 2.6, Y + 1.8, Z + 1.0)], false, 'centripetal'), home = new T.CatmullRomCurve3([V(hero.x + 4.2, 2.1, hero.z - 3.2), V(hero.x + 2.0, 1.2, hero.z - 1.3), V(hero.x + 0.7, 0.55, hero.z - 0.15), hero.clone().setY(0.16), hero.clone()], false, 'centripetal')
    const S = 1.3, p = V(), n = V(), q = new T.Quaternion(), e = new T.Euler(0, 0, 0, 'YZX'), toll = (k: number, t: number) => { const b = (t - RING) / B; return b > 0 ? Math.sin(b * Math.PI + Math.PI / 2) * k * (1 - ramp(t, RING + 12 * B, RING + 14 * B)) : k * 0 }
    const big = (note: number, vol: number, delay = 0) => sound.pluck(note, instruments.church, { vol, delay }), caw = (delay = 0, vol = 0.06) => sound.glide(1250, 760, { dur: 0.11, vol, delay, type: 'triangle' })
    const PEAL = [62, 62, 57, 66, 64, 57, 62, 69, 66, 64, 57, 50], close: [number, number, number] = [X - 0.05, Y + 0.24, Z + 0.1], all: [number, number, number] = phone ? [4.95, 0, 5.4] : [6.0, 0, 5.75], wide = phone ? 0.127 : 0.142
    return {
      seconds: END,
      cues: [
        ...[0.5, 0.72, 0.9, 1.12, 1.3].map((t, i): Cue => [t, () => sound.glide([150, 140, 160, 130, 145][i], [135, 125, 138, 112, 118][i], { dur: 0.17, vol: 0.09, type: 'triangle' })]), [SNATCH, () => { caw(); caw(0.16); sound.hiss({ from: 2600, to: 900, dur: 0.25, vol: 0.12 }) }], [SNATCH + 0.55, () => sound.glide(210, 120, { dur: 0.3, vol: 0.08, type: 'triangle' })],
        ...PEAL.map((m, i): Cue => [RING + i * B, () => { big(m, i < 2 ? 0.1 : 0.075); if (i > 1) big(74, 0.035, 0.05); if (i > 3) big(m + 12, 0.04, B / 2); if (i === 11) { big(38, 0.13); big(62, 0.07); big(66, 0.05) } }]), ...from.map((f): Cue => [RING + f[3] * B + 0.15, () => { for (let i = 0; i < 5; i++) caw(i * 0.09 + 0.05 * dice(i, f[3]), 0.022); sound.hiss({ from: 900, to: 2200, dur: 0.6, vol: 0.05 }) }]),
        [DROP - 0.6, () => sound.hiss({ from: 2400, to: 500, dur: 0.8, vol: 0.13 })], [DROP + 0.05, () => sparks.burst(V(6, 0.06, 5.7), { n: 40, colors: ['#ffffff', '#dfeaf6'], up: 0.5, speed: 2.4, size: 0.02 })],
        [BACK + 0.5, () => caw(0, 0.05)], [LAND, () => { sound.hiss({ from: 1500, to: 700, dur: 0.16, vol: 0.09 }); caw(0.25, 0.07); caw(0.42, 0.07) }], [LAND + 1.3, () => { [50, 57, 62, 66, 69, 74].forEach((m, i) => big(m, 0.06, i * 0.11)) }],
      ],
      shots: [
        { at: 0, turn: 6, pitch: 21, near: phone ? 0.042 : 0.032, target: close }, { at: RING - 0.3, turn: 4, pitch: 21, near: phone ? 0.042 : 0.032, target: [X - 0.12, Y + 0.28, Z] }, { at: RING + 0.35, turn: 6, pitch: 20, near: phone ? 0.032 : 0.023, target: [TOWER.x + 0.12, TOWER.y + 0.3, TOWER.z + 0.1] }, { at: RING + 1.35, turn: 4, pitch: 21, near: phone ? 0.036 : 0.027, target: [TOWER.x + 0.12, TOWER.y + 0.34, TOWER.z + 0.1] },
        { at: RING + 4.2, turn: 0, pitch: 40, near: phone ? 0.42 : 0.33, target: [5.2, 0.3, 3.8] }, { at: DROP - 1.5, turn: 0, pitch: 47, near: wide * 1.2, target: [all[0], 0.3, all[2] - 0.5] }, { at: DROP + 0.1, turn: 0, pitch: 56, near: wide, target: all }, { at: BACK + 0.3, turn: 0, pitch: 55, near: wide, target: all },
        { at: LAND - 0.2, turn: -16, pitch: 44, near: 0.032, target: [hero.x - 0.16, 0.06, hero.z - 0.12] }, { at: LAND + 1.1, turn: -14, pitch: 43, near: 0.029, target: [hero.x - 0.14, 0.06, hero.z - 0.1] }, { at: LAND + 2.7, turn: 0, pitch: 56, near: wide, target: all }, { at: END, turn: 0, pitch: 55, near: wide * 1.03, target: all },
      ],
      light: () => ({ night: 0.8, sky: ['#16245c', '#6f86c4'], sun: '#cfe0ff', much: 0.6 }),
      play(t) {
        cold(ramp(t, 0, 0.9))
        // He reads, he turns the page, and there is no page.
        const stare = hold(t, SNATCH + 0.1, SNATCH + 0.3, RING + 0.2, RING + 0.5), glad = ramp(t, RING + 0.3, RING + 0.7), swat = hop(t, SNATCH + 0.05, SNATCH + 0.5); man.g.rotation.set(0.1 * (1 - stare), -0.9 * stare + 0.5 * glad, 0); man.arms[0].rotation.set(-0.9 - 0.25 * Math.sin(t * 5) * (1 - stare) - 1.6 * glad, 0, 0.1 - 0.4 * glad); man.arms[1].rotation.set(-0.8 - 1.5 * swat - 1.7 * stare * (1 - swat) * 0.5 - 1.6 * glad, 0, 0.4 * glad)
        seats.forEach((s, i) => { const k = hold(t, SNATCH + 0.15 + 0.02 * i, SNATCH + 0.4 + 0.02 * i, RING, RING + 0.3), b = ramp(t, RING + 0.1, RING + 0.5); folk.put(i, s, lerp(face[i], Math.atan2(-1.5, -0.2), 0.55 * k) + 0.25 * b * (s.x > X ? 0.6 : -0.2), b * (i % 3 ? 0 : 1), 0.03 * b * Math.abs(Math.sin(t * 6 + i))) }); folk.send()
        const pull = toll(1, t); bell.rotation.z = 0.75 * pull; girl.g.position.y = TOWER.y + 0.05 * Math.max(0, pull); girl.g.rotation.y = -Math.PI / 2 - 0.35; girl.arms.forEach((a) => a.rotation.set(-2.35 + 0.55 * pull, 0, 0)); rope.position.y = TOWER.y + 0.05 * pull
        for (let i = 0; i < 110; i++) { const k = (dice(i, 1) + t * (0.16 + 0.08 * dice(i, 2))) % 1; flakes.put(i, p.set(X + (dice(i, 3) - 0.5) * 2.6 + 0.08 * Math.sin(t * 2 + i), Y + 1.5 * (1 - k), Z + 0.1 + (dice(i, 4) - 0.5) * 2.2), q.identity(), (1 - ramp(t, RING + 1, RING + 2)) * ramp(t, 0.2, 0.8)) } flakes.send()

        flock.forEach((f, i) => {
          const down = t > f.down, out = t > f.left && i !== own; where(f, t, p)
          if (down || !out) { q.setFromEuler(e.set(0, f.look + 0.5 * Math.sin(Math.floor(t * 1.3 + f.a * 3) * 2.1), down ? -0.3 * Math.max(0, Math.sin(t * 7 + f.a * 9)) * (dice(i, Math.floor(t * 1.1)) > 0.8 ? 1 : 0) : 0)); const u = down && out ? size : 0; if (u) p.y += 0.06 * hop(t, LAND + 0.1 + 0.12 * Math.abs(p.x - hero.x), LAND + 0.3 + 0.12 * Math.abs(p.x - hero.x)); sit.put(i, p, q, u); fly.forEach((c) => c.put(i, p, q, 0)); return }
          where(f, t + 0.06, n).sub(p); q.setFromEuler(e.set(0, Math.atan2(-n.z, n.x), Math.atan2(n.y, Math.hypot(n.x, n.z)) * 0.6)); const w = [0, 1, 2, 1][Math.floor(t * 15 + f.a * 4) % 4]; fly.forEach((c, k) => c.put(i, p, q, k === w ? size * 1.15 * ramp(t, f.left, f.left + 0.15) : 0)); sit.put(i, p, q, 0)
        }); sit.send(); fly.forEach((c) => c.send())

        const gone = t > SNATCH && t < BACK + 0.1, out = part(t, SNATCH, SNATCH + 1.9), back = ramp(part(t, BACK, LAND), -0.35, 1), flying = (t > SNATCH && out < 1) || (t > BACK && t < LAND); thief.visible = !gone || out < 1 || t > BACK
        if (t <= SNATCH) { const peck = hold(t, 1.25, 1.5, SNATCH, SNATCH + 0.1); thief.position.copy(way.getPointAt(0)); thief.position.y += 0.06 * hop(t, 0.8, 1.0); thief.rotation.set(0, lerp(0.5, 2.6, ramp(t, 0.85, 1.1)), -0.6 * peck) }
        else { const c = t < BACK ? way : home, k = t < BACK ? out ** 1.4 : t < LAND ? lerp(0, 1, back) : 1; c.getPointAt(Math.min(1, k), thief.position); c.getTangentAt(Math.min(0.97, k), n); thief.rotation.set(0, t > LAND - 0.15 ? lerp(Math.atan2(-n.z, n.x), 4.45, ramp(t, LAND - 0.15, LAND + 0.2)) : Math.atan2(-n.z, n.x), 0.25 * Math.sin(n.y)) }
        thief.scale.setScalar(t > BACK ? S * 1.05 : lerp(1.05, S, ramp(t, SNATCH, SNATCH + 0.3))); still.visible = !flying; const w = [0, 1, 2, 1][Math.floor(t * 14) % 4]; air.forEach((g, i) => (g.visible = flying && i === w)); page.visible = t > SNATCH - 0.15; page.rotation.set(0, 0, flying ? -0.5 + 0.25 * Math.sin(t * 17) : t > BACK ? 1.0 : 0.3); page.position.y = flying ? 0.086 : 0.1; if (t > LAND + 0.3) thief.rotation.z = 0.12 * Math.abs(Math.sin(t * 5)) * hold(t, LAND + 0.3, LAND + 0.5, LAND + 1.3, LAND + 1.6)
      },
    }
  },
})

// What the big things of Skellefteå do when somebody reads about them.
import * as T from 'three'
import type { World3D } from '@/engine/world'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { drive, onLane, type Lane } from '@/locations/norway/finnmark/alta/ways'
import { doll, limb, show } from '../../shared'
import { WARM, bubble, dots, heart, mark, stroll, warm } from '../models'
import { BONN, CHURCH, G, SARA, SPAN, ground, net, ways } from './land'
import { FLOOR, LOG, PINE, SNOW, loft, madonna, oldChurch, redBridge, saraBase, sitter, sleigh, stairs, storey, timberLorry, whiteChurch } from './models'
import { spruce } from './town'

export type Cue = [number, () => void]
export type Stage = World3D<'icehole' | 'pulse' | 'holes'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
const laneOf = (pts: { x: number; y: number; z: number }[]): Lane => { let s = 0; return pts.map((p, i) => ({ x: p.x, y: p.y, z: p.z, s: (s += i ? Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z) : 0) })) }

export function sights({ kit, root, sound, sparks, act }: Stage) {
  // ---------- a tower of rooms, straight from the forest ----------
  {
    const g = kit.group(root, SARA[0], ground(...SARA), SARA[1]), K = 1.3, X = 0.45, Z = -0.2, B = 0.34, N = FLOOR.n; g.scale.setScalar(K); saraBase(kit, g)
    const floors = Array.from({ length: N }, (_, i) => { const f = kit.live(g, X, B + i * FLOOR.h, Z); storey(kit, f, i); if (i === N - 1) { kit.box(f, '#dfe8fb', FLOOR.w + 0.05, 0.05, FLOOR.d + 0.05, 0, FLOOR.h, 0); kit.box(f, SNOW, FLOOR.w + 0.03, 0.02, FLOOR.d + 0.03, 0, FLOOR.h + 0.05, 0) } return f })
    // From the forest they come along Kanalgatan, and leave the same way.
    const way = laneOf(net.lane([ways.kanal, 0, 1]).filter((p) => p.x > 0.5)), stop = way.reduce((a, b) => (Math.abs(b.x - SARA[0] - 0.35) < Math.abs(a.x - SARA[0] - 0.35) ? b : a)).s, lorry = timberLorry(kit, root); lorry.name = 'vehicle lorry'
    const trees = Array.from({ length: N }, (_, i) => { const q = kit.live(root); spruce(kit, q, 0, 0, 0.5, 0, i); q.children[0].rotation.y = i; return q }), seat = (i: number) => V(-0.82 + (i % 5) * 0.2 + (i > 4 ? 0.1 : 0), 0.17, i > 4 ? 0.07 : -0.07)
    const mast = kit.live(root), boom = kit.live(mast), beam = kit.live(boom), beam2 = kit.live(boom); kit.box(beam, '#ffb52e', 0.075, 0.075, 1, 0, -0.0375, 0.5); kit.box(beam2, '#ffd36b', 0.05, 0.05, 1, 0, -0.025, 0.5); kit.disk(mast, '#e2572f', 0.075, 0.14, 0, -0.05, 0)
    const rope = kit.live(root), claw = kit.live(root); kit.rod(rope, '#262b45', [0, 0, 0], [0, -1, 0], 0.009); for (const s of [-1, 1]) kit.tube(claw, '#262b45', [[0, 0.04, 0], [s * 0.07, 0.01, 0], [s * 0.06, -0.06, 0]], 0.012); kit.box(claw, '#262b45', 0.06, 0.04, 0.05, 0, 0.02, 0)
    const guest = warm(kit, root, '#fff6e6', '#e8583f', '#ffd23f'), wave = limb(kit, guest, '#fff6e6', 1); kit.box(guest, '#8a4b3c', 0.13, 0.11, 0.06, -0.17, 0.02, 0); kit.rod(guest, '#fff6e6', [-0.085, 0.31, 0], [-0.16, 0.14, 0], 0.028)
    // The first tree takes its time, so that everybody sees what happens to it. The rest know the way.
    const D = Array.from({ length: N }, (_, i) => [3.2, 1.7][i] ?? 0.72), S = D.map((_, i) => 2.3 + D.slice(0, i).reduce((s, d) => s + d, 0)), done = S[N - 1] + D[N - 1], END = done + 5.2, eye = kit.live(root), a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), foot = V(0, 0, 0), dir = V(0, 0, 0)
    const place = (i: number, y = 0) => g.localToWorld(V(X, B + i * FLOOR.h + y, Z))
    const pose = (t: number) => {
      const on = t > 0 && t < END - 0.2; lorry.visible = on
      drive(lorry, way, lerp(0.7, stop, ramp(t, 0, 1.9)) + (way.at(-1)!.s - 0.7 - stop) * ramp(t, done + 1, END - 0.3) ** 1.5); lorry.scale.setScalar(0.86 * Math.max(0.01, Math.min(part(t, 0, 0.4), 1 - part(t, END - 0.6, END - 0.2))))
      lorry.updateMatrixWorld(true); root.updateMatrixWorld()
      const i = Math.max(0, S.filter((s) => t >= s).length - 1), u = t < S[0] ? -1 : t >= done ? 2 : (t - S[i]) / D[i]
      floors.forEach((f, k) => {
        const down = ramp(t, 0.5, 1.9), high = B + k * FLOOR.h, s = S[k], there = t >= s + 0.68 * D[k]; f.scale.setScalar(1)
        if (!t || there) { f.visible = true; f.position.set(X, high, Z); if (t) f.position.y += 0.05 * Math.abs(boing(t, s + 0.68 * D[k], 24, 9)) } else { f.position.set(X, lerp(high, B - FLOOR.h * 1.05, down), Z); f.visible = f.position.y > B - FLOOR.h }
      })
      trees.forEach((q, k) => { const gone = t >= S[k] + 0.08 * D[k]; q.visible = on && !gone; if (q.visible) { a.copy(seat(k)); lorry.localToWorld(a); root.worldToLocal(a); q.position.copy(a); q.rotation.y = lorry.rotation.y; q.scale.setScalar(lorry.scale.x / 0.86) } })
      // The crane: it takes a tree, and what it puts down is a room.
      const busy = hold(t, 1.9, 2.3, done + 0.1, done + 0.7); foot.set(0.26, 0.3, 0); lorry.localToWorld(foot); root.worldToLocal(foot); mast.visible = rope.visible = claw.visible = on; mast.position.copy(foot); mast.scale.setScalar(lorry.scale.x / 0.86)
      const rest = c.set(-0.45, 0.62, 0); lorry.localToWorld(rest); root.worldToLocal(rest)
      const from = lorry.localToWorld(seat(Math.max(0, i)).setY(0.55)), next = lorry.localToWorld(seat(Math.min(N - 1, i + 1)).setY(0.55)), to = place(Math.max(0, i), FLOOR.h + 0.04); root.worldToLocal(from); root.worldToLocal(next); root.worldToLocal(to)
      const k = u < 0 ? 0 : ramp(u, 0.1, 0.62), back = u < 0 ? 0 : ramp(u, 0.74, 1); b.lerpVectors(from, to, k); b.y += Math.sin(k * Math.PI) * 0.42 + 0.1 * (k > 0.98 && back === 0 ? 1 - ramp(u, 0.6, 0.68) : k > 0 && k < 0.98 ? ramp(k, 0, 0.9) : 0); if (back) { b.lerpVectors(to, i < N - 1 ? next : rest, back); b.y += Math.sin(back * Math.PI) * 0.3 }
      if (u > 1) b.copy(rest); a.lerpVectors(rest, b, busy); claw.position.copy(a); claw.rotation.y = lorry.rotation.y
      const tip = b.copy(a); tip.y += lerp(0.06, 0.3, busy); rope.position.copy(tip); rope.scale.y = tip.y - a.y - 0.03; dir.subVectors(tip, foot); const l = dir.length(); boom.rotation.set(-Math.atan2(dir.y, Math.hypot(dir.x, dir.z)), Math.atan2(dir.x, dir.z), 0, 'YXZ'); beam.scale.z = l * 0.62; beam2.position.z = l * 0.55; beam2.scale.z = l * 0.45
      if (u >= 0.08 && u < 0.68) { if (k < 0.45) { const q = trees[i]; q.visible = true; q.position.set(a.x, a.y - 0.42, a.z) } else { const f = floors[i]; f.visible = true; f.position.copy(g.worldToLocal(root.localToWorld(V(a.x, a.y - 0.04, a.z)))); f.position.y -= FLOOR.h; f.scale.setScalar(Math.max(0.05, pop(part(k, 0.45, 0.62)))) } }
      const f = floors[N - 1], ride = t > S[N - 1] + 0.35 && t < END - 0.7; guest.visible = ride; if (ride) { guest.position.copy(root.worldToLocal(g.localToWorld(V(f.position.x + 0.1, f.position.y + FLOOR.h + 0.06, f.position.z + 0.08)))); guest.scale.setScalar(0.62 * Math.min(1, part(t, S[N - 1] + 0.35, S[N - 1] + 0.55), 1 - part(t, END - 1.1, END - 0.75)) + 0.001); wave.rotation.x = -2.7 + 0.35 * Math.sin(t * 9) }
      // The eye stays with a tree until it is a room, goes up with the others, and at the top it steps back.
      const top = place(N - 1, FLOOR.h + 0.1), low = lorry.localToWorld(V(0, 0.42, 0)); root.worldToLocal(top); root.worldToLocal(low)
      if (t < S[2]) eye.position.lerpVectors(low, V(claw.position.x, claw.position.y - 0.1, claw.position.z), t < S[0] ? 0 : 0.8 * hold(u, i ? -1 : 0, i ? 0 : 0.12, 0.74, 1)); else eye.position.copy(place(1)).setY(lerp(root.worldToLocal(place(1, FLOOR.h)).y, top.y, part(t, S[2], done)))
      if (t >= S[2]) { eye.position.x = lerp(eye.position.x, SARA[0] + 0.3, ramp(t, done + 1.4, done + 2.8)); eye.position.y = lerp(eye.position.y, G + 1.75, ramp(t, done + 1.4, done + 2.8)) }
    }
    act('sara', g, {
      seconds: END, play: pose, focus: 0.112, look: eye, walk: [[0, 4, 24], [S[2], 4, 24], [S[2] + 1, 0, 24, 1.2], [done + 1.4, 0, 24, 0.95], [done + 2.9, 0, 30, 2.95]], photo: S[0] + 1.75,
      cues: [[0.1, () => sound.glide(70, 95, { dur: 1.5, type: 'sawtooth', vol: 0.04 })], [0.6, () => sound.glide(520, 160, { dur: 1.2, vol: 0.09 })],
        ...Array.from({ length: N }, (_, i): Cue[] => { const s = S[i], n = [60, 62, 64, 65, 67, 69, 71, 72, 76][i]; return [[s + 0.36 * D[i], () => { sound.hiss({ from: 2600, to: 1200, dur: 0.22, vol: 0.12 }); sparks.burst(claw.getWorldPosition(V(0, 0, 0)), { n: 16, colors: ['#ffd89a', PINE, '#fff1cf'], up: 0.5, speed: 0.7 }) }], [s + 0.68 * D[i], () => { sound.note(n, { voice: 'wood', dur: 0.3, vol: 0.2 }); sound.note(n, { voice: 'glass', dur: 0.4, vol: 0.07 }) }]] }).flat(),
        [done + 0.5, () => sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 230, voice: 'glass', vol: 0.12 })], [done + 1, () => sound.tune('58:.4 58:.6', { bpm: 170, voice: 'brass', vol: 0.12 })]],
    })
    pose(0)
  }

  // ---------- poetry at the door ----------
  {
    const g = kit.group(root, BONN[0], ground(...BONN), BONN[1]), ROW = 0.9, FRONT = ROW + 0.18; g.scale.setScalar(1.3)
    for (let r = 0; r < 4; r++) for (const s of [-1, 1]) { const h = kit.group(g, s * 0.71, 0, ROW - r * 0.64); loft(kit, h, 1.36, r * 2 + (s + 1) / 2 + 2, r || s < 0 ? [] : [1]); if (!r) stairs(kit, h, s < 0 ? -0.24 : 0.44, 0.18, s < 0 ? -1 : 1) }
    // The room in question: everything a farmer's daughter needs, which is a bed and a candle.
    const R0 = 0.54, room = kit.group(g, R0, 0, ROW); kit.box(room, '#b9854f', 0.3, 0.01, 0.36, 0, 0.005, 0); kit.box(room, '#d6a86c', 0.3, 0.22, 0.012, 0, 0.01, -0.165); kit.box(room, '#8a5a36', 0.27, 0.05, 0.13, 0, 0.012, -0.08); kit.box(room, '#f1e7d2', 0.26, 0.025, 0.12, 0, 0.06, -0.08); kit.box(room, '#c9473c', 0.15, 0.012, 0.125, 0.04, 0.083, -0.08); kit.box(room, '#fffaf0', 0.06, 0.03, 0.1, -0.1, 0.082, -0.08)
    kit.box(room, '#8a5a36', 0.05, 0.06, 0.05, 0.115, 0.012, 0.07); kit.rod(room, '#fff6e0', [0.115, 0.07, 0.07], [0.115, 0.105, 0.07], 0.007); const flame = kit.live(room, 0.115, 0.105, 0.07); kit.cone(flame, kit.lit('#ffd75a'), 0.008, 0.028, 0, 0, 0, 6); const shine = kit.live(room); kit.halo(shine, '#ffb45c', 0.55, 0.05, 0.13, 0.1, { always: true, strength: 0.5 })
    // Its front is a wall like the others, until it swings open like the front of a doll's house.
    const wall = kit.live(g, R0 + 0.17, 0, FRONT - 0.005); { const c = kit.group(wall, -0.17, 0, 0); kit.box(c, LOG, 0.34, 0.25, 0.02, 0, 0, 0); for (let j = 1; j < 4; j++) kit.box(c, '#474854', 0.34, 0.008, 0.008, 0, j * 0.062, 0.01); kit.box(c, '#a9aec4', 0.095, 0.095, 0.014, 0.08, 0.085, 0.006); kit.box(c, kit.lit(WARM), 0.075, 0.075, 0.022, 0.08, 0.095, 0.006); kit.box(c, '#241c20', 0.09, 0.175, 0.024, -0.07, 0.02, 0) }
    const door = kit.live(wall, -0.285, 0.02, 0.016); kit.box(door, '#8a5f45', 0.09, 0.175, 0.012, 0.045, 0, 0); kit.ball(door, '#d9b04a', 0.006, 0.078, 0.085, 0.01)
    const [A, B, C] = [-0.88 - 0.07, -0.2 - 0.07, R0 - 0.07], WIN = 0.15
    const panes = [A, B].map((x) => { const on = kit.live(g, x + WIN, 0.095, FRONT + 0.008); kit.box(on, kit.lit('#ffe08a'), 0.08, 0.08, 0.02); kit.halo(on, '#ffb45c', 0.3, 0, 0.04, 0.04, { always: true, strength: 0.4 }); return on }), snow = kit.live(g); kit.ball(snow, SNOW, 0.075, 0, 0, 0, 0.055); const pail = kit.live(g, B + 0.03, 0.42, FRONT - 0.03); kit.disk(pail, '#8a93b0', 0.04, 0.07, 0, 0, 0, 0.055, 10); const hand = kit.group(pail); kit.rod(hand, '#c9473c', [0, 0.03, -0.12], [0, 0.03, -0.03], 0.018)
    const COATS = ['#c9473c', '#3f7a5a', '#4d6fb0', '#b98a3f'], lads = COATS.map((c, i) => { const d = doll(kit, g, c, { trousers: '#2c3150', hair: ['#d9b36a', '#5a3a28', '#c98a4a', '#6d4630'][i] }), hat = kit.live(d); kit.ball(hat, '#3b3550', 0.1, 0, 0.485, -0.01, 0.065); kit.box(hat, '#3b3550', 0.12, 0.015, 0.06, 0, 0.47, 0.08); const arm = limb(kit, d, c, 1), other = limb(kit, d, c, -1), cap = kit.live(d); kit.ball(cap, '#eef3ff', 0.11, 0, 0.53, 0, 0.06); return { d, arm, other, cap } })
    const lamp = kit.live(lads[1].arm, 0, -0.2, 0.02); kit.box(lamp, '#2b2f48', 0.06, 0.09, 0.06, 0, -0.1, 0); kit.box(lamp, kit.lit('#ffe08a'), 0.064, 0.05, 0.064, 0, -0.08, 0); kit.halo(lamp, '#ffb45c', 1, 0, -0.06, 0, { always: true, strength: 0.6 }); const sheet = kit.live(lads[0].arm, 0, -0.2, 0.03); kit.box(sheet, '#fff8e6', 0.1, 0.012, 0.13)
    const girl = doll(kit, g, '#5f7fc0', { skirt: '#8f3a4a', hair: '#e3c078', scarf: '#f1e7d2' }), S = 0.32, notes = [0, 1, 2].map(() => heart(kit, g, 0.045)), says = [bubble(kit, g, dots(kit), 0.2, 0.15), bubble(kit, g, mark(kit), 0.2, 0.15), bubble(kit, g, dots(kit, '#c22f4b'), 0.2, 0.15)], log = kit.live(g, C - 0.62, 0, FRONT + 0.2); { const m = kit.disk(log, '#7a6a66', 0.026, 0.5, 0, 0.022, 0, 0.026, 8); m.rotation.z = Math.PI / 2; m.position.x = 0.5 }
    // The same three once more, sitting down.
    const SEAT = [0, 0.12, 0.24, 0.36], sat = [1, 2, 3].map((i) => { const c = COATS[i], d = sitter(kit, g, c, '#2c3150', ['', '#5a3a28', '#c98a4a', '#6d4630'][i]), arms = [-1, 1].map((k) => limb(kit, d, c, k)); kit.ball(d, '#3b3550', 0.1, 0, 0.485, -0.01, 0.065); kit.box(d, '#3b3550', 0.12, 0.015, 0.06, 0, 0.47, 0.08); const cap = kit.live(d); kit.ball(cap, '#eef3ff', 0.11, 0, 0.53, 0, 0.06); d.scale.setScalar(S); d.position.set(C - 0.62 + SEAT[i], 0, FRONT + 0.2); return { d, arms, cap } }), glow = kit.live(g, C - 0.62 + 0.03, 0.0, FRONT + 0.27); glow.scale.setScalar(S); kit.box(glow, '#2b2f48', 0.06, 0.09, 0.06, 0, 0, 0); kit.box(glow, kit.lit('#ffe08a'), 0.064, 0.05, 0.064, 0, 0.02, 0); kit.halo(glow, '#ffb45c', 1, 0, 0.05, 0, { always: true, strength: 0.6 })
    const eye = kit.live(g), OFF: [number, number][] = [[0, 0.1], [-0.14, 0.17], [0.1, 0.24], [-0.05, 0.3]]
    const pose = (t: number) => {
      const on = t > 0; panes.forEach((p, i) => (p.visible = i ? t > 3.2 && t < 5.2 : on && t < 2.75)); const bed = hold(t, 9.75, 10.35, 14.5, 15.1), speak = [hold(t, 1.4, 1.6, 2.5, 2.7), hold(t, 3.9, 4.1, 4.7, 4.9), hold(t, 6.5, 6.7, 7.9, 8.1)]
      wall.rotation.y = 2.95 * bed; door.rotation.y = -1.9 * hold(t, 8.1, 8.5, 9.1, 9.4); flame.scale.setScalar(0.9 + 0.15 * Math.sin(t * 13)); shine.visible = bed > 0.02 || door.rotation.y < -0.2
      lads.forEach(({ d, arm, other, cap }, i) => {
        const [ox, oz] = OFF[i], late = i * 0.09, down = i > 0 && t > 9.85 + i * 0.12 && t < 14.6 + i * 0.05, in_ = i === 0 && t > 8.45, z = FRONT + oz; if (i) { const q = sat[i - 1]; q.d.visible = down; q.d.position.y = 0.02 * (1 - part(t, 9.85 + i * 0.12, 10.05 + i * 0.12)); q.d.rotation.z = 0.07 * Math.sin(t * 1.3 + i * 2); q.d.rotation.y = 0.35 * Math.sin(t * 0.8 + i) * hold(t, 10.4, 10.9, 13.8, 14.3); q.arms.forEach((m, k) => (m.rotation.x = -0.75 - (i === 3 ? 0.5 * Math.abs(Math.sin(t * 6 + k)) : 0))); q.cap.visible = t > 11 + i * 0.4; q.cap.scale.setScalar(Math.max(0.01, part(t, 11 + i * 0.4, 13))) }
        d.visible = on && !down && !(in_ && t > 9.05 && bed < 0.06)
        const wet = i === 0 && t > 5.05 && t < 6.2
        if (in_ && t > 9.05) { d.position.set(R0 + 0.06, 0.096, ROW - 0.02); d.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(-1, 0, 0), V(0, 1, 0))); d.scale.setScalar(S * 0.92) }
        else { d.scale.setScalar(S * Math.min(1, part(t, 0.02, 0.3) + 0.001, 1 - part(t, 15.4, 15.8) + 0.001)); const go = stroll(d, t, [[0.15, -2.0 + ox, z], [1.25 + late, A + ox, z], [3.0 + late, A + ox, z], [3.75 + late, B + ox, z], [5.7 + late, B + ox, z], [6.35 + late, C + ox, z], ...(i ? ([[8.9 + late, C + ox, z], [9.5 + late, C - 0.62 + SEAT[i], FRONT + 0.26], [14.8, C - 0.62 + SEAT[i], FRONT + 0.26], [15.8, C - 0.95 + i * 0.16, FRONT + 0.28]] as [number, number, number][]) : ([[8.45, C, z], [9.05, C, FRONT - 0.09]] as [number, number, number][]))], 0, i && t > 9.8 && t < 14.8 ? 0 : Math.PI, 0.012); if (!go && !i) d.rotation.z = 0.08 * Math.sin(t * 6) * (speak[0] + speak[1] + speak[2]); else d.rotation.z = 0; d.position.y += i ? 0 : 0.03 * hop(t, 8.1, 8.35); d.rotation.x = i ? 0 : 0.35 * hold(t, 2.8, 2.95, 3.2, 3.4) }
        arm.rotation.x = i ? (i === 1 ? -1.15 : -0.2 - 1.9 * hold(t, 5.1, 5.3, 5.6, 5.8)) : -1.5 * Math.max(...speak) - 0.2; other.rotation.x = i ? -2 * hold(t, 5.1, 5.3, 5.6, 5.8) : -0.9 * speak[2] * (1 + Math.sin(t * 5)); cap.visible = wet
      })
      glow.visible = sat[0].d.visible; eye.position.set(lerp(lerp(lerp(A, B, ramp(t, 2.9, 3.8)), C, ramp(t, 5.6, 6.5)), C - 0.16, ramp(t, 9.2, 10.1)) + 0.05, 0.2, FRONT + 0.05)
      lamp.visible = on; sheet.visible = t > 0.2 && t < 8.4; log.visible = t > 0; log.scale.setScalar(Math.max(0.01, hold(t, 0.1, 0.4, 15, 15.4)))
      pail.visible = t > 4.5 && t < 5.7; pail.position.z = FRONT - 0.06 + 0.12 * hold(t, 4.6, 4.8, 5.3, 5.6); pail.rotation.x = 2.1 * hold(t, 4.8, 5, 5.2, 5.5); snow.visible = t > 4.92 && t < 5.15; snow.position.set(B + 0.01, lerp(0.42, 0.2, part(t, 4.92, 5.1) ** 2), FRONT + 0.1)
      const inside = t > 9.05; girl.visible = t > 8.15 && t < 15.1; if (!inside) { girl.quaternion.identity(); girl.position.set(C + 0.02, 0.02, FRONT - 0.13); girl.scale.setScalar(S * 0.95) } else { girl.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(-1, 0, 0), V(0, 1, 0))); girl.position.set(R0 + 0.045, 0.118, ROW - 0.1); girl.scale.setScalar(S * 0.92) }
      notes.forEach((q, i) => { const s = [1.5, 4.0, 6.6][i], k = part(t, s, s + 1.1), x = [A, B, C][i]; show(q, k > 0 && k < 1 ? Math.min(1, 5 * k, 5 * (1 - k)) : 0); q.position.set(x + 0.02 + 0.03 * Math.sin(k * 9), 0.22 + 0.2 * k, FRONT + 0.07) })
      says.forEach((q, i) => { const k = part(t, 10.2 + i * 1.35, 11.5 + i * 1.35); show(q, k > 0 && k < 1 ? pop(Math.min(1, 4 * k, 5 * (1 - k))) : 0, 0.62); q.position.set(R0 - 0.1 + 0.03 * i, 0.27, FRONT + 0.07) })
    }
    const verse = (s: string): Cue[1] => () => sound.tune(s, { bpm: 200, voice: 'organ', vol: 0.09 })
    act('bonnstan', g, {
      seconds: 16, play: pose, focus: 0.063, look: eye, walk: [[0, -4, 17], [8.4, -4, 17], [10, -8, 14, 0.95]], photo: 12.4,
      cues: [...[0.4, 0.7, 1, 3.2, 3.5, 5.9, 6.2].map((q): Cue => [q, () => sound.hiss({ from: 2400, to: 1600, dur: 0.09, vol: 0.07 })]), [1.45, verse('60:.5 64:.5 67:.5 64:.5 65:1')], [2.75, () => sound.note(36, { voice: 'wood', dur: 0.2, vol: 0.25 })], [3.95, verse('62:.5 65:.5 69:.5 67:1')], [5.1, () => { sound.hiss({ from: 1500, to: 300, dur: 0.35, vol: 0.2 }); sparks.burst(g.localToWorld(V(B, 0.2, FRONT + 0.1)), { n: 22, colors: ['#ffffff', SNOW], up: 0.6, speed: 0.6 }) }], [5.35, () => sound.tune('76:.3 74:.3 76:.3 74:.3', { bpm: 220, voice: 'wood', vol: 0.08 })], [6.55, verse('60:.5 64:.5 67:.5 72:.5 71:.5 67:.5 72:1')], [8.1, () => sound.glide(180, 330, { dur: 0.45, type: 'sawtooth', vol: 0.03 })], [8.5, () => sound.tune('79:.5 84:1', { bpm: 190, voice: 'glass', vol: 0.12 })],
        ...[10.3, 11.65, 13].map((q, i): Cue => [q, () => sound.tune(['64:.3 67:.3 65:.3', '72:.3 71:.3 74:.6', '67:.3 65:.3 64:.3 62:.3'][i], { bpm: 210, voice: 'wood', vol: 0.09 })]), [14.4, () => sound.tune('76:.3 79:.3 84:.8 79:.7', { bpm: 170, voice: 'brass', vol: 0.09 })]],
    })
    pose(0)
  }

  // ---------- no faster than somebody on foot ----------
  {
    const [[ax, az], [bx, bz]] = SPAN, long = Math.hypot(bx - ax, bz - az), g = kit.group(root, ax, G + 0.1, az); g.rotation.y = -Math.atan2(bz - az, bx - ax); redBridge(kit, g, long, 0.17, G + 0.1)
    const way = laneOf([...ways.kyrk.pts.slice(Math.round(ways.kyrk.pts.length * 0.3)), ...ways.lejon.pts.slice(2)]), zero = way.reduce((a, b) => (Math.hypot(b.x - ax, b.z - az) < Math.hypot(a.x - ax, a.z - az) ? b : a)).s
    const lady = doll(kit, root, '#6b4a7a', { skirt: '#3b3358', scarf: '#d9574a' }), stick = limb(kit, lady, '#6b4a7a', 1), carry = limb(kit, lady, '#6b4a7a', -1); kit.rod(stick, '#6b4a35', [0.02, -0.18, 0], [0.02, -0.32, 0.02], 0.012); const basket = kit.live(root); kit.disk(basket, '#c99a5a', 0.05, 0.06, 0, 0, 0, 0.065, 10); kit.ring(basket, '#a87b42', 0.05, 0.008, 0, 0.07, 0); kit.ball(basket, '#c22f4b', 0.05, 0, 0.06, 0, 0.028); kit.tube(basket, '#a87b42', [[-0.06, 0.06, 0], [-0.045, 0.13, 0], [0, 0.155, 0], [0.045, 0.13, 0], [0.06, 0.06, 0]], 0.009)
    const law = doll(kit, root, '#24407a', { trousers: '#1d2a50', hat: '#1d2a50' }), watch = limb(kit, law, '#24407a', 1), writes = limb(kit, law, '#24407a', -1); kit.disk(watch, '#ffd75a', 0.045, 0.02, 0.02, -0.21, 0.02, 0.045, 12).rotation.x = Math.PI / 2; for (const y of [0.18, 0.25, 0.32]) kit.ball(law, '#ffd75a', 0.012, 0, y, 0.095)
    const driver = (p: T.Object3D, coat: string, hat: string, tall: boolean) => { const d = doll(kit, p, coat, { hat, tall }); d.scale.setScalar(0.62); d.position.set(-0.26, 0.05, 0); d.rotation.y = Math.PI / 2; const arms = [-1, 1].map((s) => limb(kit, d, coat, s)); return { d, arms } }
    const one = sleigh(kit, root, '#b98a55', '#8f3a30', (p) => { kit.ball(p, '#e0bf6a', 0.13, -0.12, 0.13, 0, 0.07, 0.09) }), two = sleigh(kit, root, '#5a4038', '#24305e', (p) => { kit.box(p, '#d9b04a', 0.3, 0.012, 0.19, -0.19, 0.11, 0); kit.box(p, '#8f3a30', 0.12, 0.06, 0.15, -0.1, 0.1, 0) }), men = [driver(one, '#7a6a4a', '#5a4a3a', false), driver(two, '#2b2f48', '#1b1d2e', true)], cross = bubble(kit, two, (s) => { for (const a of [0.6, -0.6]) kit.box(s, '#c22f4b', 0.02, 0.09, 0.01, 0, -0.045, 0).rotation.z = a }, 0.18, 0.15), hmm = bubble(kit, root, (s) => { kit.disk(s, '#c99a5a', 0.034, 0.045, 0, -0.05, 0, 0.044, 10); kit.ball(s, '#c22f4b', 0.03, 0, -0.004, 0, 0.012); kit.tube(s, '#8a5f3a', [[-0.034, 0, 0.012], [-0.024, 0.034, 0.012], [0, 0.046, 0.012], [0.024, 0.034, 0.012], [0.034, 0, 0.012]], 0.007) }, 0.24, 0.2), eye = kit.live(root); cross.position.set(-0.2, 0.5, 0)
    const LEN = long * 0.82, spot = (o: T.Object3D, s: number, side: number, dir: number) => { const p = onLane(way, s), a = onLane(way, s - 0.08), b = onLane(way, s + 0.08), dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; o.position.set(p.x - (dz / l) * side, p.y, p.z + (dx / l) * side); o.rotation.y = Math.atan2(dx, dz) + dir }
    const pose = (t: number) => {
      const on = t > 0 && t < 16.6, k = LEN * (0.86 * part(t, 1.1, 5.2) + 0.14 * part(t, 5.9, 6.9)), home = part(t, 8.7, 14.2), s = lerp(k, 0.02, home), turned = ramp(t, 8, 8.6), walks = (t > 1.1 && t < 5.2) || (t > 5.9 && t < 6.9) || (t > 8.7 && t < 14.2), size = Math.max(0.01, Math.min(part(t, 0, 0.5), 1 - part(t, 16, 16.6)))
      for (const o of [lady, law, one, two, basket]) o.visible = on
      spot(lady, zero + s, -0.02, Math.PI * turned * (1 - ramp(t, 14.4, 14.8))); lady.position.y += walks ? 0.008 * Math.abs(Math.sin(t * 7)) : 0; lady.scale.setScalar(0.6 * size); stick.rotation.x = walks ? -0.35 + 0.35 * Math.sin(t * 7) : -0.2; carry.rotation.x = -0.5 * hold(t, 14.3, 14.6, 17, 18) - 1.6 * hold(t, 7.1, 7.4, 7.9, 8.2); lady.rotation.x = 0
      // The basket is still where she put it down.
      if (t < 14.4) { spot(basket, zero - 0.02, -0.155, 0); basket.scale.setScalar(1.05 * size) } else { basket.position.copy(lady.position).add(V(-0.07, 0.05 + 0.06 * hop(t, 14.4, 14.8), 0.1)); basket.scale.setScalar(1.05 * size) }
      const shift = (gap: number, hurry: number) => zero + Math.min(s, lerp(k, 0.02, part(t, 8.55 - hurry, 14.05 - hurry))) - gap - 0.9 * (1 - ramp(t, 0.1, 1)) - 1.0 * ramp(t, 14.3, 16.5)
      for (const [i, [o, gap]] of ([[one, 0.7], [two, 1.4]] as const).entries()) { drive(o, way, shift(gap, 0.12 * (i + 1))); o.scale.setScalar(0.72 * size); o.step((home > 0 ? -1 : 1) * t * 6 + i, walks || t < 1 || t > 14.3 ? 0.55 : 0.05); o.head.rotation.z = 0.12 * Math.sin(t * 1.6 + i * 2) - 0.25 * hold(t, 7.6, 7.9, 8.6, 9); const { d, arms } = men[i]; d.rotation.z = 0.06 * Math.sin(t * 2 + i); arms.forEach((a, j) => (a.rotation.x = -0.9 - (i === 1 && j === 1 ? 1.4 * hold(t, 5.3, 5.5, 7, 7.3) + 0.3 * Math.sin(t * 14) * hold(t, 5.3, 5.5, 7, 7.3) : 0) - 1.7 * hold(t, 7.9, 8.2, 9, 9.4))) }
      spot(law, zero + s - (home > 0 ? -0.18 : 0.2) * lerp(1, 1, home), 0.13, Math.PI * turned); if (t < 8) spot(law, zero + s - 0.2, 0.13, 0); else spot(law, zero + lerp(s - 0.2, s + 0.2, ramp(t, 8.6, 9.6)), 0.13, Math.PI * ramp(t, 8.6, 9.2) * (1 - ramp(t, 14.4, 14.8))); law.position.y += walks ? 0.008 * Math.abs(Math.sin(t * 7 + 1)) : 0; law.scale.setScalar(0.6 * size); watch.rotation.x = -1.5 - 0.15 * Math.sin(t * 6.3); writes.rotation.x = walks ? 0.4 * Math.sin(t * 7) : -0.6
      show(cross, pop(hold(t, 5.35, 5.6, 6.9, 7.1)), 0.9); show(hmm, pop(hold(t, 7, 7.3, 8.3, 8.6)), 0.95); hmm.position.copy(lady.position).add(V(0.02, 0.34, 0)); hmm.rotation.y = -0.3
      { const p = onLane(way, zero + s - 0.22); eye.position.set(p.x, p.y + 0.14, p.z) }
    }
    act('lejon', g, {
      seconds: 16.8, play: pose, focus: 0.07, look: eye, walk: [[0, -40, 30, 0.9], [2.2, -40, 30, 0.9], [4.4, -14, 25], [6.6, -12, 25], [7.2, -12, 21, 0.85], [8.6, -12, 21, 0.85], [9.4, -12, 25], [14, -16, 27, 0.9]], photo: 5.8,
      cues: [...Array.from({ length: 13 }, (_, i): Cue => [1.2 + i * 0.44, () => sound.note(i % 2 ? 67 : 72, { voice: 'wood', dur: 0.05, vol: 0.11 })]).filter(([q]) => q < 5.2 || q > 5.9), ...[0.4, 2.1, 3.9, 9.6, 11.4, 13.2, 15].map((q): Cue => [q, () => sound.tune('91:.25 91:.25 91:.25', { bpm: 210, voice: 'glass', vol: 0.05 })]), [5.4, () => sound.tune('48:.3 46:.3 43:.6', { bpm: 170, voice: 'brass', vol: 0.09 })], [7.05, () => sound.tune('72:.5 76:1', { bpm: 160, voice: 'organ', vol: 0.1 })], [8, () => sound.tune('55:.5 54:.5 53:.5 52:1.5', { bpm: 170, voice: 'brass', vol: 0.09 })], ...Array.from({ length: 13 }, (_, i): Cue => [8.9 + i * 0.41, () => sound.note(i % 2 ? 65 : 70, { voice: 'wood', dur: 0.05, vol: 0.11 })]), [14.5, () => sound.tune('72:.5 76:.5 79:1', { bpm: 200, voice: 'glass', vol: 0.11 })]],
    })
    pose(0)
  }

  // ---------- one Mary, four churches ----------
  {
    const g = kit.group(root, CHURCH[0], ground(...CHURCH), CHURCH[1]); g.scale.setScalar(1.12); kit.box(g, '#8791b8', 2.3, 0.02, 2.3, 0, 0, 0)
    // The churchyard: a wall under snow, and small lights that somebody comes to look after.
    for (const s of [-1, 1]) { kit.box(g, '#6d7699', 2.5, 0.09, 0.07, 0, 0, s * 1.36); kit.box(g, SNOW, 2.52, 0.03, 0.09, 0, 0.09, s * 1.36); kit.box(g, '#6d7699', 0.07, 0.09, 2.7, s * 1.28, 0, 0); kit.box(g, SNOW, 0.09, 0.03, 2.74, s * 1.28, 0.09, 0) }
    for (let i = 0; i < 26; i++) { const x = (i % 2 ? 1 : -1) * (0.55 + 0.6 * dice(i, 1)), z = (i % 4 > 1 ? 1 : -1) * (0.55 + 0.68 * dice(i, 2)); kit.box(g, '#7a83a6', 0.055, 0.075, 0.025, x, 0.015, z); kit.box(g, SNOW, 0.06, 0.018, 0.03, x, 0.088, z); if (i % 3 !== 1) kit.ball(g, kit.lit('#ffc861'), 0.013, x + 0.02, 0.03, z + 0.05) }
    const now = kit.live(g), panes = whiteChurch(kit, now); kit.halo(now, '#ffcf7a', 2.6, 0, 0.6, 0.4, { always: true, strength: 0.16 })
    const stage = kit.live(g), old = ([[0.44, 0.52, 0.28, '#8a6345', false], [0.6, 0.78, 0.36, '#7a553b', false], [0.78, 1.1, 0.46, '#b9b7bd', true]] as const).map(([w, d, h, wall, stone]) => { const o = kit.live(stage); oldChurch(kit, o, w, d, h, wall, stone); return o })
    kit.disk(stage, '#b9854f', 0.17, 0.06, 0, 0.02, 0, 0.15, 20); const mary = madonna(kit, stage); mary.scale.setScalar(0.72); mary.position.y = 0.08; for (const s of [-1, 1]) { kit.rod(stage, '#fff6e0', [s * 0.13, 0.05, 0.08], [s * 0.13, 0.14, 0.08], 0.011); kit.cone(stage, kit.lit('#ffd75a'), 0.013, 0.045, s * 0.13, 0.14, 0.08, 6) } kit.halo(stage, '#ffb45c', 1.1, 0, 0.25, 0.12, { always: true, strength: 0.5 })
    const verger = doll(kit, stage, '#26283c', { hair: '#cfcfd6', trousers: '#26283c' }), up = limb(kit, verger, '#26283c', 1), down = limb(kit, verger, '#26283c', -1); kit.rod(down, '#a8834f', [0, -0.12, 0.02], [0, -0.33, 0.06], 0.012); kit.cone(down, '#d9b36a', 0.05, 0.1, 0, -0.42, 0.075, 7); kit.box(verger, '#ffffff', 0.05, 0.03, 0.02, 0, 0.335, 0.085)
    const years = ['1330s', '1386', '1507', '1800'].map((y) => { const q = kit.live(up, 0, -0.2, 0); const f = kit.group(q); f.rotation.x = Math.PI; kit.rod(f, '#a8834f', [0, 0, 0], [0, 0.12, 0], 0.012); kit.sign(f, y, 0.15, 0, 0.19, 0.012, { bg: '#fff6df', ink: '#3b2a24' }); kit.box(f, '#fff6df', 0.4, 0.15, 0.015, 0, 0.115, 0); return q })
    const LAND = [3.1, 5.1, 7.1, 9.3], fall = (t: number, at: number) => lerp(4.6, 0, part(t, at - 0.65, at) ** 2)
    const pose = (t: number) => {
      const away = ramp(t, 0.5, 1.9), last = t >= LAND[3] - 0.65; now.position.y = last ? fall(t, LAND[3]) : 4.6 * away; now.visible = !t || last || away < 0.98; stage.visible = t > 0.3 && t < 12.4; now.scale.y = 1 - 0.05 * Math.max(0, boing(t, LAND[3], 16, 6))
      old.forEach((o, i) => { o.visible = t > LAND[i] - 0.65 && t < LAND[i + 1] - 0.02; o.position.y = fall(t, LAND[i]); o.scale.y = 1 - 0.09 * Math.max(0, boing(t, LAND[i], 18, 6)) })
      panes.forEach((w, i) => (w.visible = !t || t < 1.9 || t > LAND[3] + 0.35 + i * 0.3))
      // The verger knows by now that it is wise to stand a little to one side.
      const n = LAND.filter((q) => t > q - 0.3).length, x = [0.36, 0.42, 0.52, 0.62, 1.02], z = [0.3, 0.42, 0.55, 0.72, 0.95], j = n ? part(t, LAND[n - 1] - 0.3, LAND[n - 1] + 0.12) : 1, a = Math.max(0, n - 1); verger.position.set(n ? lerp(x[a], x[n], j) : 0.36, 0.02 + 0.14 * hop(j, 0, 1), n ? lerp(z[a], z[n], j) : 0.3); verger.scale.setScalar(0.62 * hold(t, 0.9, 1.3, 11.8, 12.3) + 0.001); verger.rotation.y = -0.35; verger.rotation.x = 0; down.rotation.x = -0.5 + 0.35 * Math.sin(t * 8) * (j < 1 ? 0 : 1); up.rotation.x = -2.9 * (n && j >= 1 ? 1 : n ? 0.6 : 0.1); years.forEach((q, i) => (q.visible = n === i + 1))
    }
    const thump = (at: number, i: number): Cue => [at, () => { sound.note(40 - i * 3, { voice: 'wood', dur: 0.5, vol: 0.32 }); sound.hiss({ from: 700, to: 200, dur: 0.5, vol: 0.2 }); for (const x of [-1, 1]) sparks.burst(g.localToWorld(V(x * (0.3 + i * 0.14), 0.06, 0.3 + i * 0.16)), { n: 16, colors: ['#ffffff', SNOW, '#dfe8ff'], up: 0.5, speed: 1 }) }]
    act('church', g, {
      seconds: 12.6, play: pose, focus: 0.22, look: [0.12, 0.8, 0.25], photo: 2.4,
      cues: [[0.6, () => sound.glide(140, 620, { dur: 1.3, vol: 0.07 })], [2, () => sound.tune('60:1 67:1', { bpm: 130, voice: 'organ', vol: 0.09 })], ...LAND.map(thump), [3.7, () => sound.tune('60:1 65:1', { bpm: 130, voice: 'organ', vol: 0.09 })], [5.7, () => sound.tune('60:1 64:.5 67:1', { bpm: 130, voice: 'organ', vol: 0.09 })], [7.7, () => sound.tune('60:1 64:.5 67:.5 72:1', { bpm: 130, voice: 'organ', vol: 0.09 })], ...[0, 1, 2, 3].map((i): Cue => [LAND[3] + 0.35 + i * 0.3, () => sound.note([72, 76, 79, 84][i], { voice: 'glass', dur: 0.5, vol: 0.12 })]), ...[10.9, 11.6, 12.1].map((q): Cue => [q, () => sound.note(48, { voice: 'bell', dur: 1.6, vol: 0.2 })])],
    })
    pose(0)
  }
}

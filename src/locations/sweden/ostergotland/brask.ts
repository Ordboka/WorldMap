// Linköping: a bishop who signs, and does not mean it.
import { boing, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { doll, limb, show } from '../shared'
import { ground } from './ground'
import { cathedral } from './models'
import { V, type Cue, type Stage } from './sights'

const RED = '#a8272f', WAX = '#c8323a'
export function brask({ kit, root, sound, sparks, act }: Pick<Stage, 'kit' | 'root' | 'sound' | 'sparks' | 'act'>) {
  const s = ground().spot('linkoping'), g = kit.live(root, s.x, s.y, s.z), still = kit.group(g); cathedral(kit, still, 0.03, -0.01, -0.3); kit.box(still, '#cfc2a2', 1.24, 0.02, 0.62, 0, -0.008, 0.24)
  // A table for a decision that a good many people will be sorry about.
  const Z = 0.2, TOP = 0.15; kit.box(still, '#7a5236', 0.98, 0.02, 0.24, 0, TOP - 0.02, Z); for (const x of [-0.44, 0.44]) kit.box(still, '#5f3f2a', 0.03, TOP - 0.02, 0.2, x, 0, Z); kit.box(still, '#f3e6c4', 0.86, 0.005, 0.15, 0, TOP, Z); for (let i = 0; i < 3; i++) kit.box(still, '#6b5a4a', 0.74 - i * 0.12, 0.002, 0.007, -i * 0.06, TOP + 0.0055, Z - 0.05 + i * 0.022)
  const SEAL = [-0.36, -0.12, 0.12, 0.36], seals = SEAL.map((x) => { const q = kit.live(g, x, TOP + 0.006, Z + 0.045); kit.disk(q, WAX, 0.034, 0.012, 0, 0, 0, 0.03, 14); kit.disk(q, '#e0565c', 0.02, 0.003, 0, 0.012, 0, 0.02, 12); return q })
  const cast = (coat: string, look: Parameters<typeof doll>[3], size = 0.48) => { const d = doll(kit, g, coat, look), arms = [-1, 1].map((k) => limb(kit, d, coat, k)); d.scale.setScalar(size); return { d, arms } }
  const lords = [cast('#3f5a7a', { hair: '#5a3f2a', trousers: '#2b2b33' }), cast('#6a5a3a', { hair: '#33262a', hat: '#4a3b2a' }), cast('#4f6b4a', { hair: '#c9a25a', trousers: '#4a3b30' })], bishop = cast('#f3eee0', { hair: '#d9d6cf', skirt: '#f3eee0' }); kit.lathe(bishop.d, RED, [[0.115, 0], [0.112, 0.1], [0.085, 0.2], [0, 0.23]], 0, 0.135, -0.012, 12); kit.box(bishop.d, '#e2b04a', 0.03, 0.2, 0.012, 0, 0.13, 0.1); for (const v of [-1, 1]) kit.cut(bishop.d, '#f6f1e2', [[-0.075, 0], [0.075, 0], [0.085, 0.09], [0, 0.2], [-0.085, 0.09]], 0.03, 0, 0.49, v * 0.028); kit.box(bishop.d, '#e2b04a', 0.02, 0.15, 0.07, 0, 0.5, 0)
  const stamps = [...lords, bishop].map(({ arms }) => { const q = kit.live(arms[1], 0.02, -0.2, 0); kit.disk(q, '#6b4a2e', 0.022, 0.09, 0, -0.06, 0, 0.026, 10); kit.disk(q, '#e2b04a', 0.032, 0.016, 0, -0.07, 0, 0.032, 12); return q })
  const slip = kit.live(g), note = kit.group(slip); kit.sign(note, 'NOT MY IDEA', 0.075, 0, -0.0375, 0.004, { bg: '#fffaf0' }); kit.box(note, '#fffaf0', 0.3, 0.07, 0.003, 0, -0.072, 0)
  // Three years later. He has a list, and a very large axe that he hopes nobody will ask about.
  const guard = cast('#2f3038', { trousers: '#c9402f', hair: '#5a3f2a' }, 0.54); kit.disk(guard.d, '#aab0b8', 0.1, 0.05, 0, 0.47, 0, 0.07, 12); kit.disk(guard.d, '#aab0b8', 0.135, 0.012, 0, 0.47, 0, 0.13, 14); const pike = kit.live(guard.arms[0], -0.02, -0.18, 0.02); kit.rod(pike, '#7a5236', [0, -0.16, 0], [0, 0.5, 0], 0.01); kit.cut(pike, '#c9ced4', [[0, 0.34], [0.11, 0.3], [0.11, 0.48], [0, 0.44]], 0.012); kit.cone(pike, '#c9ced4', 0.022, 0.1, 0, 0.5, 0, 6)
  const HOME: [number, number][] = [[-0.36, 0.02], [-0.12, 0.02], [0.12, 0.02], [0.36, 0.02]], when = [1.1, 1.8, 2.5]
  const pose = (t: number) => {
    const live = t > 0, later = live ? hold(t, 6.9, 7.3, 14.2, 14.7) : 0, turn = (i: number) => 8.1 + i * 0.75
    lords.forEach(({ d, arms }, i) => { const gone = live ? part(t, turn(i) + 0.35, turn(i) + 1.6) * (t < 14.3 ? 1 : 0) : 0, [x, z] = HOME[i], k = ramp(gone, 0, 1); d.position.set(lerp(x, -0.95, k), 0.012 + (gone > 0 && gone < 1 ? 0.012 * Math.abs(Math.sin(t * 15)) : 0) + 0.05 * hop(t, turn(i), turn(i) + 0.25), z - 0.14 * hold(gone, 0, 0.15, 0.9, 1)); d.rotation.y = gone > 0 ? -Math.PI / 2 : 0.35 * Math.sin(i * 2 + t * 0.4); show(d, 1 - ramp(gone, 0.85, 1), 0.48)
      const hit = live ? hold(t, when[i] - 0.35, when[i] - 0.05, when[i] + 0.1, when[i] + 0.4) : 0, up = live ? hold(t, when[i] - 0.7, when[i] - 0.4, when[i] - 0.3, when[i] - 0.05) : 0; arms[1].rotation.x = -2.3 * up - 1.15 * hit - 0.1; arms[0].rotation.x = -0.1 - (gone > 0 ? 2.6 : 0); d.rotation.x = 0.2 * hit; stamps[i].visible = up + hit > 0.05; show(seals[i], live ? ramp(t, when[i], when[i] + 0.1) : 1) })
    // Everybody has done theirs. Everybody looks at him.
    const look = live ? hold(t, 2.9, 3.1, 4.8, 5) : 0, stare = look * (1 - hold(t, 3.8, 3.95, 4.3, 4.45)); lords.forEach(({ d }, i) => { if (stare > 0) d.rotation.y = 1.35 * stare * (i === 1 ? 0.9 : 1) }); if (live && t > 3.8 && t < 4.4) lords.forEach(({ d }) => (d.rotation.y = -1.1 * hold(t, 3.8, 3.95, 4.3, 4.45)))
    const walk = live ? ramp(t, 12.4, 14) : 0, back = t > 14.6 ? 1 : 0, bx = lerp(0.36, 1.0, walk * (1 - back)), hit = live ? hold(t, 5.2, 5.45, 5.65, 5.95) : 0, up = live ? hold(t, 4.75, 5, 5.1, 5.45) : 0, lift = live ? hold(t, 10.7, 11.0, 12.2, 12.4) : 0; show(bishop.d, live ? (t < 14 ? 1 - ramp(t, 13.8, 14) : ramp(t, 14.7, 15)) : 1, 0.5); bishop.d.position.set(bx, 0.012 + (walk > 0 && walk < 1 ? 0.018 * Math.abs(Math.sin(t * 19)) : 0) + 0.03 * hop(t, 10.4, 10.65), 0.02); bishop.d.rotation.set(0.22 * Math.max(hit, live ? hold(t, 3.8, 4, 4.4, 4.6) : 0), walk > 0 && walk < 1 ? Math.PI / 2 : 0.9 * Math.sin(t * 6.5) * (live ? hold(t, 3.1, 3.2, 3.7, 3.8) : 0) - 0.5 * lift, 0)
    bishop.arms[1].rotation.x = -2.3 * up - 1.15 * hit - 0.1 - 2.2 * hold(t, 12.9, 13.1, 13.6, 13.8); bishop.arms[0].rotation.x = -0.1 - 1.0 * (live ? hold(t, 3.7, 3.9, 4.4, 4.6) : 0) - 1.9 * lift; stamps[3].visible = up + hit > 0.05
    // First the slip, then a great deal of wax.
    const down = live ? ramp(t, 3.95, 4.3) : 1, out = live ? ramp(t, 10.75, 11.15) : 0; show(slip, !live ? 0 : t < 12.6 ? ramp(t, 3.7, 3.85) : 1 - ramp(t, 12.6, 12.9), lerp(0.42, 1.25, out)); slip.position.set(lerp(lerp(0.3, 0.385, down), 0.36, out), lerp(lerp(0.25, TOP + 0.012, down), 0.56, out), lerp(lerp(0.12, Z + 0.05, down), Z + 0.05, out)); slip.rotation.set(lerp(-1.5 * down, -0.35, out), 0, 0.12 * boing(t, 11.15, 14, 4))
    show(seals[3], live ? ramp(t, 5.45, 5.55) : 1, live ? 1.35 : 1); seals[3].position.set(lerp(0.36, 0.46, out), TOP + 0.012 + 0.16 * hop(t, 10.75, 11.2), Z + 0.045)
    show(guard.d, later, 0.54); const gx = live ? lerp(1.05, 0.62, ramp(t, 7, 7.8)) - 0.0 : 1; guard.d.position.set(gx, 0.012 + (t > 7 && t < 7.8 ? 0.012 * Math.abs(Math.sin(t * 13)) : 0), 0.42); guard.d.rotation.y = t < 7.8 ? -1.57 : lerp(-2.0, -2.5, hold(t, 10.2, 10.5, 12.4, 12.8)); guard.arms[0].rotation.x = -0.35; guard.arms[1].rotation.x = -0.1 - 1.5 * [0, 1, 2].reduce((a, i) => Math.max(a, hold(t, turn(i) - 0.15, turn(i), turn(i) + 0.2, turn(i) + 0.4)), hold(t, 10.2, 10.4, 10.9, 11.2)) - 2.4 * hold(t, 11.6, 11.8, 12.3, 12.6) * 0.9; guard.arms[1].rotation.z = 0.3 * Math.sin(t * 15) * hold(t, 11.8, 11.9, 12.2, 12.4)
  }
  act('brask', g, {
    seconds: 15.2,
    cues: [...when.map((q, i): Cue => [q, () => { sound.note([45, 47, 43][i], { voice: 'wood', dur: 0.12, vol: 0.22 }) }]), [3, () => sound.tune('60:.5 r:.5 60:.5', { bpm: 150, voice: 'wood', vol: 0.07 })], [3.9, () => sound.hiss({ from: 2400, to: 3200, dur: 0.25, vol: 0.05 })], [5.45, () => { sound.note(38, { voice: 'wood', dur: 0.25, vol: 0.26 }); sparks.burst(V(s.x + 0.36, s.y + TOP + 0.05, s.z + Z), { n: 8, colors: [WAX, '#e0565c'], up: 0.4, speed: 0.4 }) }], [6.9, () => sound.tune('45:.5 45:.5 48:1', { bpm: 130, voice: 'brass', vol: 0.09 })], ...[0, 1, 2].map((i): Cue => [8.1 + i * 0.75, () => sound.note(57 - i * 2, { voice: 'brass', dur: 0.2, vol: 0.09 })]), [10.4, () => sound.note(51, { voice: 'brass', dur: 0.4, vol: 0.1 })], [11.1, () => sound.tune('79:.5 83:.5 86:1', { bpm: 220, voice: 'glass', vol: 0.1 })], [12.4, () => sound.tune('72:.25 74:.25 76:.25 77:.25 79:.25 81:.25 83:.25 84:.8', { bpm: 170, voice: 'wood', vol: 0.09 })]],
    play: pose, focus: 0.075, look: [0.02, 0.28, 0.2], walk: [[0, -4, 30]], photo: 11.7, solo: true,
  })
  pose(0)
}

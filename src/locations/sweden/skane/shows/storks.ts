import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { SUNRISE, defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { ground } from '../ground'
import { stork } from '../models'
import { RING, WIDER, county, folk, mills, over, quiet, repaint, span, stand } from '../stage'

export const title = 'The storks do the building'

export default defineFinale({
  text: 'Storks use the same nest year after year. A big one is two metres deep and weighs 250 kilos, as much as three grown-ups. There is room for more: sparrows and starlings often build their own nests inside it, and live downstairs.',
  source: 'https://en.wikipedia.org/wiki/White_stork',

  // At dawn the village puts up a wheel on a pole, as people here do. Then every stork in the county comes down on the meadows with its sticks in the same second, and there is the name, with the wheel as the ring of the Å. The last one comes late, and it is not carrying a stick.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, lie = over()
    const UP = 2.2, TOUCH = 4.9, BUILT = 5.35, LATE = 6.5, LANDED = 8.5, OPEN = 9.6, CHORUS = 10.9, END = 14.2, MID: [number, number] = [0.7, 9.9], HIGH = 0.7
    const name = onLand(stage, 'SKÅNE', lie, { at: MID, wide: 9.4, own: WIDER }), S0 = name.size, ringOf = RINGS(name), hub = name.strokes[ringOf].at(0), hubY = RING.y - 0.5, letters = name.strokes.filter((_, i) => i !== ringOf)
    // The wheel stands in front of where the ring lies on the paper, so that it is in its place for whoever looks down on the county.
    const FOOT = name.put(hub.x, hubY); FOOT.z += HIGH * 0.84; FOOT.y = lie(FOOT.x, FOOT.z); const nestAt = V(FOOT.x, FOOT.y + HIGH, FOOT.z), R = RING.r * S0

    // ---------- the meadows ----------
    const lines = letters.flatMap((s) => Array.from({ length: Math.ceil(s.long / 0.04) + 1 }, (_, k) => { const a = s.at(Math.min(1, (k * 0.04) / s.long)); return name.put(a.x, a.y) })), close = (x: number, z: number, r: number) => lines.some((q) => Math.hypot(q.x - x, q.z - z) < r), yard = (x: number, z: number) => Math.hypot((x - FOOT.x) * 0.85, z - FOOT.z - 0.15) < 1.15
    const map = county(stage); map.aside((x, z) => (yard(x, z) ? 0 : close(x, z, 0.52) ? TOUCH - 0.35 : -1)); quiet(stage, (x, z) => close(x, z, 0.6) || yard(x, z)); for (const { o, foot } of mills(stage)) if (close(foot.x, foot.z, 0.7) || yard(foot.x, foot.z)) away(root, o)
    const u = repaint(stage, map, 'skane storks', {}, 'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}', `vec2 far=max(abs(w.xz-vec2(${MID[0]},${MID[1] - 0.3}))-vec2(5.2,1.7),0.);float lush=smoothstep(1.2,.2,length(far))*step(.05,w.y);c=mix(c,mix(vec3(.15,.36,.06),vec3(.27,.48,.11),hash(floor(w.xz*vec2(.9,1.2)))),lush*.85*there);`)

    // ---------- the wheel on its pole ----------
    const mast = kit.live(root, FOOT.x, FOOT.y, FOOT.z), WOOD = '#8a6a48'; kit.rod(mast, WOOD, [0, -0.1, 0], [0, HIGH, 0], 0.045); const rim = kit.ring(mast, '#a98a60', R, 0.028, 0, HIGH, 0); rim.rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; kit.rod(mast, '#a98a60', [Math.cos(a) * R, HIGH, Math.sin(a) * R], [-Math.cos(a) * R, HIGH, -Math.sin(a) * R], 0.018) }

    // ---------- the village ----------
    const COATS = ['#c8553c', '#3f78b5', '#e2a93a', '#5f8a5a', '#8a5fa8', '#e8e2d4'], crew = Array.from({ length: 6 }, (_, i) => { const f = folk(kit, root, COATS[i], { hat: i % 3 ? undefined : '#d8b45a', hair: ['#c9c2b6', '#6d4630', '#e2c069'][i % 3], ...(i % 2 ? { skirt: ['#3f5f8a', '#7a3a3a'][i % 4 > 1 ? 1 : 0] } : {}) }), fork = kit.live(root); kit.rod(fork, '#a98a60', [0, 0, 0], [0, 1, 0], 0.016); return { ...f, fork, side: i % 2 ? 1 : -1, home: V(FOOT.x + (i % 2 ? 1 : -1) * (0.52 + 0.26 * Math.floor(i / 2)), 0, FOOT.z - 0.12 + 0.1 * (Math.floor(i / 2) % 2)) } })

    // ---------- sticks ----------
    const rods = name.strokes.flatMap((s, i) => { const ring = i === ringOf, n = Math.round(s.long / 0.0072); return Array.from({ length: n }, (_, k) => { const at = Math.min(1, (k + dice(k, i)) / n), p = s.at(at), w = s.way(at), off = (dice(k, i + 9) + dice(k, i + 20) - 1) * (ring ? 0.05 : 0.075), o = name.put(p.x - w.y * off, p.y + w.x * off), top = 0.02 + 0.13 * dice(k, i + 25) * (1 - Math.abs(off) / 0.08); if (ring) o.set(nestAt.x + (p.x - hub.x - w.y * off) * S0, 0, nestAt.z - (p.y - hubY + w.x * off) * S0).setY(nestAt.y + 0.02); o.y += top; return { p: o, at: TOUCH + 0.22 * dice(k, i + 33), q: new T.Quaternion().setFromEuler(new T.Euler((dice(k, i + 40) - 0.5) * 0.5, Math.atan2(w.y, w.x) + (dice(k, i + 30) - 0.5) * 1.3, (dice(k, i + 50) - 0.5) * 0.5, 'YXZ')), long: (0.12 + 0.09 * dice(k, i + 60)) * S0 * (ring ? 0.7 : 1), hue: Math.floor(dice(k, i + 70) * 5) } }) })
    const sticks = crowd(root, new T.CylinderGeometry(0.017, 0.022, 1, 5).rotateZ(Math.PI / 2), rods.length, new T.MeshStandardMaterial({ roughness: 0.9 })); rods.forEach((r, i) => sticks.tint(i, ['#a3835a', '#7d6143', '#c2a271', '#8f7350', '#d6bb8a'][r.hue])); sticks.mesh.castShadow = true

    // ---------- storks: the flying ones are three shapes each, those that stand have three poses ----------
const { x: bx, z: bz } = ground().spot('spettekaka'), baker = V(bx, 0, bz), seats = letters.flatMap((s) => dots([s], 0.42)).filter((d) => Math.hypot(d.x - hub.x, d.y - 0.4) > 0.17 && name.put(d.x, d.y).setY(0).distanceTo(baker) > 1.75), N = seats.length, part3 = (which: number) => mould((g) => { const s = stork(kit, g), wings = s.children.slice(-2); s.spread(1); if (which === 2) return wings.forEach((w) => w.removeFromParent()); const w = wings[which]; s.removeFromParent(); w.position.set(0, 0, 0); w.rotation.set(0, 0, 0); w.scale.setScalar(1); g.add(w) })
    const body = crowd(root, part3(2), N), wing = [0, 1].map((k) => crowd(root, part3(k), N)), load = crowd(root, mould((g) => { kit.rod(g, '#a3835a', [0, 0, -0.26], [0, 0.02, 0.26], 0.014); kit.rod(g, '#7d6143', [0.01, 0.01, -0.2], [0.05, 0.05, 0.2], 0.011); kit.rod(g, '#c2a271', [-0.02, -0.01, -0.22], [0.02, 0.03, 0.18], 0.011) }), N), still = [0, 1, 2].map((k) => crowd(root, mould((g) => { const s = stork(kit, g); s.spread(0); if (k) s.clatter(1, k === 1 ? 0 : 0.0462) }), N))
    // From all sides, a turn over the land, and down in the same second.
    const birds = seats.map((d, i) => { const seat = name.put(d.x, d.y).add(V(0, 0.1, 0)), land = TOUCH + 0.16 * dice(i, 4), first = land - 2.5 - 0.5 * dice(i, 5), a = dice(i, 1) * TAU, from = V(MID[0] + Math.cos(a) * 9.5, 2.6 + 1.6 * dice(i, 2), MID[1] - 1 + Math.sin(a) * 6), side = i % 2 ? 1 : -1; return { seat, land, first, place: (t: number, out: T.Vector3) => { const k = part(t, first, land), e = 1 - (1 - k) ** 1.7, c = Math.sin(k * Math.PI); return out.lerpVectors(from, seat, e).add(V(-Math.sin(a) * 1.8 * side * c, 0, Math.cos(a) * 1.8 * side * c)).setY(lerp(from.y, seat.y, k ** 2.2)) } } })

    // ---------- the last one ----------
    const late = stork(kit, root, 1.5), neck = late.children[3], ringAt = nestAt.clone(), rest = nestAt.clone().add(V(R * 0.98, 0.12, -0.06)), nestling = nestAt.clone().add(V(-0.06, 0.05, 0.05)); const bed = kit.live(root, nestAt.x, nestAt.y + 0.02, nestAt.z); kit.disk(bed, '#8f7350', R * 0.92, 0.04, 0, 0, 0, R * 0.92, 18)
    const bundle = kit.live(root), knot = kit.live(bundle); kit.ball(bundle, '#fdfbf4', 0.15, 0, -0.2, 0, 0.13, 0.13); kit.cone(bundle, '#fdfbf4', 0.09, 0.17, 0, -0.14, 0, 9); for (const s of [-1, 1]) { const e = kit.cone(knot, '#fdfbf4', 0.035, 0.11, 0, 0, 0, 7); e.rotation.z = s * 1.1 } for (let i = 0; i < 9; i++) kit.ball(bundle, '#7fb2e0', 0.018, Math.cos(i * 2.4) * 0.12, -0.2 + ((i % 3) - 1) * 0.05, Math.abs(Math.sin(i * 2.4)) * 0.1)
    const chick = kit.live(root), beak = kit.live(chick, 0, 0.2, 0.06); kit.ball(chick, '#f7f5ee', 0.1, 0, 0.05, 0, 0.1, 0.09); kit.ball(chick, '#ffffff', 0.068, 0, 0.19, 0.02); for (const s of [-1, 1]) { kit.ball(chick, '#23232b', 0.013, s * 0.032, 0.205, 0.078); kit.ball(chick, '#f1eee4', 0.035, s * 0.09, 0.06, 0, 0.06) } for (let i = 0; i < 3; i++) kit.rod(chick, '#ffffff', [0, 0.25, 0], [(i - 1) * 0.03, 0.3, -0.01], 0.007)
    const jaw = [1, -1].map((k) => { const b = kit.live(beak), c = kit.cone(b, '#2e2c33', 0.018, 0.1, 0, 0.006 * k, 0, 6); c.rotation.x = Math.PI / 2; return b }), rag = kit.live(root); kit.disk(rag, '#fdfbf4', 0.2, 0.02, 0, 0, 0, 0.23, 12); for (let i = 0; i < 8; i++) kit.ball(rag, '#7fb2e0', 0.016, Math.cos(i) * 0.17, 0.02, Math.sin(i) * 0.17, 0.006)

    const q = new T.Quaternion(), e = new T.Euler(), p = V(), w = V(), z = V(), one = V(1, 1, 1)
    const klapper = (at: number, n: number, v: number, high = 76): Cue[] => beat(at, 0.052, n, (i) => { const k = Math.sin((Math.PI * (i + 0.5)) / n); sound.note(high + (i % 2) * 2, { voice: 'wood', dur: 0.025, vol: v * (0.4 + 0.6 * k) }); sound.hiss({ from: 2600, to: 1900, dur: 0.02, vol: v * 0.35 * k }) })
    const wide = { turn: -8, pitch: 50, near: 0.33, target: [MID[0], 0.2, MID[1] - 0.5] as [number, number, number] }, pole = (turn: number, pitch: number, near: number, up: number) => ({ turn, pitch, near, target: [FOOT.x + 0.1, FOOT.y + up, FOOT.z] as [number, number, number] })
    return {
      seconds: END,
      cues: [
        ...[0.3, 0.95, 1.6].map((at, i): Cue => [at, () => { sound.glide(140 + i * 20, 220 + i * 30, { dur: 0.45, type: 'sawtooth', vol: 0.05 }); sound.note(42 + i * 2, { voice: 'wood', dur: 0.35, vol: 0.2 }) }]), [UP, () => { sound.note(38, { voice: 'wood', dur: 0.4, vol: 0.3 }) }],
        ...beat(UP - 0.1, 1.6, 2, (i) => { for (const n of [[48, 55, 64], [45, 52, 60], [41, 53, 57], [43, 55, 59], [48, 55, 64]][i]) sound.note(n, { voice: 'organ', dur: 1.7, vol: 0.04 }); sound.tune(['67:1 72:.5 76:1 74:.5 72:1', '69:1 72:.5 76:1 79:.5 76:1', '77:1 76:.5 74:1 72:.5 69:1', '71:1 74:.5 79:1 77:.5 74:1', '76:1.5 72:.5 67:2'][i], { bpm: 160, voice: 'glass', vol: 0.06 }) }),
        // All those sticks at once, and then everybody has something to say about it.
        ...beat(TOUCH - 2.4, 0.2, 12, (i) => sound.hiss({ from: 420, to: 850 + (i % 3) * 100, dur: 0.22, vol: 0.02 + 0.006 * i })), ...beat(TOUCH + 0.05, 0.016, 20, (i) => sound.note(58 + Math.floor(dice(i, 1) * 6) * 3, { voice: 'wood', dur: 0.03, vol: 0.09 })), [TOUCH + 0.1, () => { sound.note(36, { voice: 'wood', dur: 0.3, vol: 0.3 }); sound.tune('72:.5 76:.5 79:.5 84:1.5', { bpm: 220, voice: 'glass', vol: 0.1 }) }], chord(sound, TOUCH + 0.1, [48, 55, 60, 64, 67], { dur: 1.7 }),
        ...klapper(BUILT, 15, 0.12), ...beat(LATE + 0.2, 0.42, 5, () => sound.hiss({ from: 420, to: 800, dur: 0.3, vol: 0.07 })), [LANDED, () => sound.note(50, { voice: 'wood', dur: 0.15, vol: 0.15 })],
        [LANDED + 0.75, () => sound.glide(420, 300, { dur: 0.22, vol: 0.05 })], [LANDED + 0.98, () => sound.note(55, { voice: 'wood', dur: 0.1, vol: 0.12 })], [OPEN, () => { sound.tune('84:.3 88:.3 91:.8', { bpm: 260, voice: 'glass', vol: 0.09 }); sparks.burst(nestling.clone().add(V(0, 0.15, 0.1)), { n: 14, colors: ['#ffffff', '#cfe4f7'], up: 0.9, speed: 0.6, size: 0.02 }) }], ...klapper(OPEN + 0.5, 9, 0.07, 93),
        ...klapper(CHORUS, 22, 0.17), ...klapper(CHORUS + 0.02, 20, 0.12, 71), [CHORUS + 0.1, () => { perform('stork', 'ales', 'tura'); sound.tune('72:.5 76:.5 79:.5 84:2.5', { bpm: 200, voice: 'brass', vol: 0.08 }) }], chord(sound, CHORUS + 1.1, [48, 55, 60, 64, 67], { dur: 1.9 }),
      ],
      shots: [{ at: 0, ...pole(-16, 24, 0.09, 0.4) }, { at: UP, ...pole(-12, 25, 0.1, 0.45) }, { at: UP + 1.4, ...wide }, { at: LATE + 0.7, ...wide }, { at: LANDED - 0.1, ...pole(-4, 27, 0.075, 0.95) }, { at: CHORUS - 0.1, ...pole(-2, 27, 0.07, 0.92) }, { at: CHORUS + 1.1, ...wide }, { at: END, ...wide, near: 0.34 }],
      light: (t) => ({ night: 0.25 * (1 - ramp(t, 1.5, 5)) * ramp(t, 0, 0.6), ...SUNRISE, much: 0.75 * hold(t, 0, 0.8, END - 1, END) }),
      play(t) {
        // Three heaves, and it stands.
        u.now.value = t; u.there.value = ramp(t, 0, 0.3) * (1 - ramp(t, END - 0.4, END)); const lean = 1.42 * (1 - (ramp(t, 0.3, 0.8) + ramp(t, 0.95, 1.45) + ramp(t, 1.6, UP)) / 3) + 0.05 * Math.sin((t - UP) * 14) * Math.exp(-Math.max(0, t - UP) * 5) * (t > UP ? 1 : 0), heave = Math.sin(part(t, 0.3, UP) * Math.PI * 6) * 0.15, joy = hold(t, CHORUS, CHORUS + 0.2, END, END + 1), awe = hold(t, TOUCH + 0.05, TOUCH + 0.2, BUILT + 0.6, BUILT + 0.9), here = ramp(t, 0, 0.2) * (1 - ramp(t, END - 0.2, END)); mast.rotation.z = -lean; mast.scale.setScalar(here || 0.001)
        // They push from below, with forks, and walk in as it goes up.
        crew.forEach(({ g, l, r, fork, side, home }, i) => {
          const back = ramp(t, UP + 0.1, UP + 0.9), out = 0.36 + 0.27 * Math.floor(i / 2) + 0.4 * Math.sin(lean), x = lerp(FOOT.x + out, home.x, back), z = lerp(FOOT.z + side * 0.22, home.z, back) - 0.5 * hop(back, 0, 1) * (side < 0 ? 1 : 0); stand(g, x, lie(x, z) + 0.1 * Math.abs(Math.sin(t * 9 + i)) * Math.max(joy, 0.7 * awe), z); g.scale.setScalar(0.85 * here || 0.001); g.rotation.y = lerp(-Math.PI / 2, 0.15 * -side, back); const cheer = Math.max(joy, awe)
          l.rotation.x = r.rotation.x = lerp(-2.1 - heave, -2.7 * cheer - 0.3 * Math.sin(t * 16 + i) * cheer, back); fork.visible = back < 0.05 && t > 0.05; w.set(x - 0.1, g.position.y + 0.42, z); const on = HIGH * (0.55 + 0.2 * Math.floor(i / 2)); p.set(FOOT.x + Math.sin(lean) * on, FOOT.y + Math.cos(lean) * on, FOOT.z); span(fork, w, p)
        })
        rods.forEach((r, i) => { const k = part(t, r.at, r.at + 0.2); p.copy(r.p); p.y += (1 - k * k) * 0.4; sticks.put(i, p, r.q, k > 0 ? w.set(r.long * pop(k), 1, 1).multiplyScalar(1 - ramp(t, END - 0.2, END) || 0.001) : 0) }); sticks.send(); bed.visible = t > TOUCH + 0.2 && t < END - 0.1

        // ---------- the flock ----------
        const chorus = (x: number) => { const a = t - CHORUS - Math.abs(x - ringAt.x) * 0.08; return hold(a, 0, 0.12, 1.1, 1.3) + hold(a, 1.8, 1.95, 2.6, 2.8) }, hello = hold(t, BUILT, BUILT + 0.1, BUILT + 0.85, BUILT + 1)
        birds.forEach((b, i) => {
          const up = t > b.first, sit = t >= b.land; b.place(t, p); b.place(t + 0.06, w).sub(p); const S = 1.15
          if (up && !sit) {
            const turn = Math.atan2(-w.z, w.x), climb = Math.max(-0.5, Math.min(0.5, w.y * 4)), slow = part(w.length(), 0.24, 0.05), flap = Math.sin(t * 13 + i * 1.7) * lerp(0.45, 0.9, slow); q.setFromEuler(e.set(0, turn, climb, 'YZX')); z.set(0, -0.3, 0).applyQuaternion(q).multiplyScalar(S); p.add(z); const grow = ramp(t, b.first, b.first + 0.35); body.put(i, p, q, S * grow)
            for (const k of [0, 1]) { z.set(0, 0.34, k ? 0.045 : -0.045).applyQuaternion(q).multiplyScalar(S).add(p); wing[k].put(i, z, new T.Quaternion().setFromEuler(e.set(0, turn, climb, 'YZX')).multiply(new T.Quaternion().setFromAxisAngle(w.set(1, 0, 0), (k ? -1 : 1) * flap * 0.7)), S * grow) }
            z.set(0.37, 0.32, 0).applyQuaternion(q).multiplyScalar(S).add(p); load.put(i, z, q, S * grow)
          } else { body.put(i, p, q, 0); load.put(i, p, q, 0); for (const k of [0, 1]) wing[k].put(i, p, q, 0) }
          const c = chorus(b.seat.x) + hello, pose = c > 0.5 ? 1 + (Math.floor(t * 19 + i) % 2) : 0; still.forEach((s, k) => s.put(i, b.seat, q.setFromAxisAngle(z.set(0, 1, 0), (i % 2 ? 0.5 : 2.6) + 0.8 * (dice(i, 6) - 0.5)), sit && k === pose ? S * (0.6 + 0.4 * pop(part(t, b.land, b.land + 0.25))) : 0))
        }); [body, load, ...wing, ...still].forEach((c) => c.send())

        // ---------- somebody who is late, with something else ----------
        const k = part(t, LATE, LANDED), s = ramp(k, 0, 1), fold = ramp(t, LANDED - 0.05, LANDED + 0.35), bow = hold(t, LANDED + 0.4, LANDED + 0.8, OPEN + 1, OPEN + 1.3); late.visible = t > LATE; p.lerpVectors(z.set(ringAt.x + 7, 3.6, FOOT.z + 1.6), rest, s); p.y += 0.7 * hop(k, 0.2, 1) - 0.4 * (1 - fold) * ramp(k, 0, 0.1); late.position.copy(p); late.rotation.set(0, lerp(2.8, 3.5, ramp(k, 0.8, 1)), 0.12 * Math.sin(t * 4) * (1 - fold)); late.spread(1 - fold, t * 11)
        const clap = chorus(ringAt.x + 0.6); if (clap > 0.02) late.clatter(clap, t); else if (fold > 0) neck.rotation.z = -0.95 * (1 - fold) - 1.75 * bow
        // The bundle hangs from the bill until it lies in the ring.
        late.updateMatrixWorld(true); z.set(0.24, 0.19, 0).applyMatrix4(neck.matrixWorld); root.worldToLocal(z); const down = part(t, LANDED + 0.75, LANDED + 0.98) ** 2, open = part(t, OPEN - 0.05, OPEN + 0.25); bundle.visible = t > LATE && open < 1; bundle.position.copy(z).lerp(w.copy(nestling).add(one.set(0, 0.32, 0.06)), down); bundle.rotation.z = 0.25 * Math.sin(t * 5) * (1 - down) + 0.18 * Math.sin(t * 26) * hold(t, OPEN - 0.5, OPEN - 0.4, OPEN - 0.05, OPEN); bundle.scale.setScalar(1 - 0.85 * open)
        chick.visible = rag.visible = t > OPEN; const born = pop(part(t, OPEN, OPEN + 0.35)), tiny = hold(t, OPEN + 0.5, OPEN + 0.6, OPEN + 0.95, OPEN + 1.05) + chorus(ringAt.x); chick.position.copy(nestling).setY(nestling.y + 0.03); chick.scale.setScalar(Math.max(0.01, 1.15 * born)); chick.rotation.set(-0.5 * tiny, 0.2 * Math.sin(t * 2.2), 0); jaw.forEach((b, i) => { b.rotation.x = (i ? 1 : -1) * 0.3 * tiny * Math.abs(Math.sin(t * 34)) }); rag.position.copy(nestling).setY(nestling.y + 0.01); rag.scale.set(born || 0.01, 1, (born || 0.01) * 0.8)
      },
    }
  },
})
/** Which stroke is the ring. */
const RINGS = ({ strokes }: { strokes: { letter: number }[] }) => strokes.findLastIndex((s) => s.letter === 2)

import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { beat, chord, crowd, mould, onLand } from '@/engine/stagecraft'
import { ground } from '../ground'
import { mill } from '../models'
import { NAME, V, WIDER, folk, from, hush, plot, turnY } from '../stage'

export const title = 'No room for one more mill'
const YAW = 70, FACE = (YAW * Math.PI) / 180, MID: [number, number] = [9.15, 4.9], WIDE = 12.8, SIZE = 0.46

export default defineFinale({
  text: 'In 1808 there were 1,677 windmills on Öland, and the king thought that would do. He sent a letter to discourage people from building any more. It helped, up to a point: fourteen years later the island had 1,713.',
  source: 'https://www.oland.se/en/culture-and-history/oland-mills',

  // The king's messenger puts up a sign: no more mills on the island. Nobody said anything about the sea. Then the wind changes, and has an opinion about the letter.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), GO = 3.3, IN = 11.3, SHIFT = 12.1, STUCK = 15.1, END = 18.8
    hush(stage)
    const name = onLand(stage, NAME, () => 0.02, { at: MID, wide: WIDE, yaw: YAW, own: WIDER }), homes = dots(name.strokes, 0.186).map((d) => name.put(d.x, d.y)), n = homes.length, right = V(Math.cos(FACE), 0, -Math.sin(FACE)), along = (p: T.Vector3) => p.dot(right)
    /** Where Öland ends and the sea begins. */
    const coast = (z: number) => { let x = 11; while (x > 0 && land.height(x, z) <= 0.02) x -= 0.05; return x }

    // ---------- the jetty: a sign, a messenger and a man with a mill ----------
    const JZ = 10.6, JX = coast(JZ), { g: quay, aim, out } = plot(stage, JX, 0, JZ, YAW), DECK = 0.17
    for (let i = 0; i < 17; i++) kit.box(quay, ['#b9986c', '#a98a60', '#c4a67a'][i % 3], 0.8, 0.03, 0.115, 0, DECK - 0.03, -0.5 + i * 0.12); for (const x of [-0.36, 0.36]) for (const z of [0.2, 0.8, 1.38]) kit.disk(quay, '#7a5f44', 0.03, 0.34, x, -0.12, z, 0.03, 8)
    const post = kit.live(quay, -0.27, DECK, 0.95); kit.box(post, '#8a6a4c', 0.03, 0.5, 0.03); const board = kit.live(post, 0, 0.62, 0.02); kit.box(board, '#f7f0de', 0.36, 0.36, 0.02, 0, -0.18, 0)
    { const m = mill(kit, board, { size: 0.26, i: 1, live: false }).g; m.scale.z = 0.02; m.position.set(0, -0.15, 0.014) } kit.ring(board, '#c8281f', 0.15, 0.018, 0, 0, 0.026); kit.rod(board, '#c8281f', [-0.105, 0.105, 0.03], [0.105, -0.105, 0.03], 0.017)
    const herald = folk(kit, quay, '#2f4f9a', { hat: '#26304a', trousers: '#f1ead9', hair: '#e9e4d8' }, 0.78), builder = folk(kit, root, '#a8412f', { hat: '#d9c48a', trousers: '#5a5048', hair: '#8a5a34' }, 0.72)
    kit.box(herald.g, '#f2c230', 0.03, 0.2, 0.012, 0, 0.15, 0.098); const hammer = kit.live(builder.arms[1], 0.02, -0.19, 0); kit.rod(hammer, '#8a6a4c', [0, 0, 0], [0, 0, 0.16], 0.012); kit.box(hammer, '#5d636b', 0.035, 0.09, 0.035, 0, -0.045, 0.15)
    // The letter, with a seal as big as its opinion.
    const letter = kit.live(root); kit.box(letter, '#fdf6e2', 0.26, 0.36, 0.008, 0, -0.18, 0); for (let i = 0; i < 6; i++) kit.box(letter, '#5a4a3a', [0.18, 0.2, 0.17, 0.19, 0.2, 0.1][i], 0.012, 0.012, i === 5 ? -0.04 : 0, 0.12 - i * 0.038, 0); const seal = kit.disk(letter, '#c2281f', 0.045, 0.02, 0.05, -0.13, 0.002, 0.04, 14); seal.rotation.x = Math.PI / 2

    // ---------- the fleet ----------
    const WOOD = 3, raft = crowd(root, mould((g) => { for (let i = -2; i <= 2; i++) kit.box(g, ['#d9bd8c', '#c9aa78', '#e2c99c'][(i + 2) % 3], 0.076, 0.05, 0.44, i * 0.08, -0.01, 0); for (const z of [-0.15, 0.15]) kit.box(g, '#a98a60', 0.4, 0.016, 0.035, 0, 0.04, z); const m = mill(kit, g, { size: SIZE, i: WOOD, live: false }); m.house.removeFromParent(); m.g.position.y = 0.045 }), n)
    const house = crowd(root, mould((g) => { const m = mill(kit, g, { size: 1, i: WOOD, live: false }); m.sails.removeFromParent(); m.house.position.set(0, 0, 0) }), n), sails = crowd(root, mould((g) => { const m = mill(kit, g, { size: 1, i: WOOD, live: false }); m.sails.position.set(0, 0, 0); m.sails.rotation.set(0, 0, 0); g.add(m.sails); m.g.removeFromParent() }), n)
    const foam = crowd(root, new T.CircleGeometry(1, 20).rotateX(-Math.PI / 2), n, new T.MeshBasicMaterial({ color: '#d5f0ee', transparent: true, opacity: 0.4, depthWrite: false })), men = crowd(root, mould((g) => { folk(kit, g, '#ffffff', { hat: '#d9c48a', trousers: '#5a5660' }, 0.52).arms.forEach((a) => (a.rotation.x = -1.35)) }), n)
    raft.mesh.castShadow = house.mesh.castShadow = true
    // The man with the hammer gets the top of the K, right in front of the jetty.
    const TOP = name.put(-name.wide / 2, 0.5), hero = homes.reduce((a, p, i) => (p.distanceTo(TOP) < homes[a].distanceTo(TOP) ? i : a), 0), order = homes.map((_, i) => i).sort((a, b) => along(homes[a]) - along(homes[b])), rank: number[] = []; order.forEach((i, k) => (rank[i] = k))
    const trips = homes.map((home, i) => {
      // They wait along the whole shore, but not in front of the sign.
      const k = rank[i] / (n - 1), south = 0.16, z = k < south ? lerp(15.4, JZ + 1.5, k / south) : lerp(JZ - 1.5, -1.6, (k - south) / (1 - south)), start = i === hero ? out(0, 0, 1.98) : V(coast(z) + 0.42 + (rank[i] % 3) * 0.47, 0, z), way = V(Math.sin(FACE), 0, Math.cos(FACE))
      const a = start.clone().addScaledVector(way, 0.7), b = home.clone().addScaledVector(way, -0.5), curve = new T.CatmullRomCurve3([start, a, b, home], false, 'centripetal'), go = i === hero ? GO : GO + 0.9 + k * 2.6 + dice(i, 1) * 0.4
      return { start, home, curve, go, end: Math.min(IN, go + 3.7 + 0.5 * dice(i, 2)) }
    })
    trips.forEach((_, i) => { const c = i === hero ? '#f08a68' : ['#ffffff', '#e08a70', '#e9e0cf', '#d8d2c6', '#c98a6c'][Math.floor(dice(i, 5) * 5)]; house.tint(i, c); raft.tint(i, '#ffffff'); men.tint(i, ['#5b82c4', '#c8694c', '#7fa66a', '#d8b04a', '#8d7ab0'][Math.floor(dice(i, 6) * 5)]) })
    const p = V(), w = V(), q = new T.Quaternion(), r = new T.Quaternion(), s = new T.Quaternion(), e = V(), Z = V(0, 0, 1), hub = V()
    /** Which way the mill looks: at first to the audience, and after the wind has changed a good bit to the left. */
    const look = (i: number, t: number) => FACE + 0.35 - 0.95 * ramp(t, SHIFT + 0.7 + (rank[i] / n) * 0.8, SHIFT + 1.5 + (rank[i] / n) * 0.8), spin = (i: number, t: number) => { const a = i === hero ? GO : trips[i].go, turned = SHIFT + 1.6 + (rank[i] / n) * 0.8; return 0.5 + i * 0.4 - 3.4 * (Math.max(0, Math.min(t, SHIFT + 0.2) - a) + 0.5 * Math.max(0, t - turned)) }
    const BLOWN = SHIFT + 0.45
    const TUNE = ['67:.5 69:.5 71:1 74:1', '72:.5 71:.5 69:1 66:1', '67:.5 71:.5 74:1 79:1', '78:.5 76:.5 74:2']
    return {
      seconds: END,
      cues: [
        ...[0.35, 0.72, 1.09].map((at): Cue => [at, () => { sound.note(50, { voice: 'wood', dur: 0.07, vol: 0.3 }); sound.note(86, { voice: 'wood', dur: 0.04, vol: 0.12 }) }]), [1.5, () => sound.tune('60:.5 60:.25 60:.25 67:1', { bpm: 170, voice: 'brass', vol: 0.11 })], [2.45, () => sound.tune('55:.5 54:.5 53:1', { bpm: 190, voice: 'brass', vol: 0.07 })],
        [GO, () => { sound.hiss({ from: 300, to: 1100, dur: 1, vol: 0.12 }); sparks.burst(out(0, 0.05, 1.98), { n: 24, colors: ['#ffffff', '#bfe6ee'], up: 1.1, speed: 0.8, size: 0.04 }) }],
        // Eighty mills creak in time.
        ...beat(GO + 0.9, 0.25, 30, (i) => { sound.note([43, 50, 47, 50][i % 4], { voice: 'wood', dur: 0.12, vol: 0.12 }); if (i % 2) sound.hiss({ from: 900, to: 500, dur: 0.16, vol: 0.05 }) }), ...beat(GO + 0.9, 1.125, 6, (i) => sound.tune(TUNE[i % 4], { bpm: 160, voice: 'glass', vol: 0.09 })),
        chord(sound, IN - 0.2, [43, 55, 59, 62, 67], { dur: 1.2 }), [IN - 0.2, () => perform('mills')],
        [SHIFT, () => { sound.hiss({ from: 1100, to: 260, dur: 1.1, vol: 0.17 }) }], ...beat(SHIFT + 0.75, 0.13, 13, (i) => sound.glide(85 + i * 3, 125 + i * 3, { dur: 0.2, vol: 0.06 })), [SHIFT + 1.2, () => sound.hiss({ from: 400, to: 1500, dur: 1.8, vol: 0.1 })],
        [STUCK, () => { sound.hiss({ from: 3000, to: 900, dur: 0.14, vol: 0.16 }); sound.note(62, { voice: 'wood', dur: 0.1, vol: 0.25 }) }], ...beat(STUCK + 0.45, 0.46, 6, (i) => { sound.hiss({ from: 2600, to: 1200, dur: 0.08, vol: 0.09 }); sound.note([67, 66, 65, 64, 62, 60][i], { voice: 'brass', dur: 0.3, vol: 0.06 }) }), [END - 0.75, () => sound.tune('67:.25 71:.25 74:.25 79:1', { bpm: 200, voice: 'glass', vol: 0.13 })],
      ],
      shots: [{ at: 0, turn: from(YAW - 26), pitch: 14, near: 0.075, target: aim(0.05, 0.42, 1.25) }, { at: 2.3, turn: from(YAW - 22), pitch: 15, near: 0.08, target: aim(0.05, 0.42, 1.4) }, { at: GO + 1.1, turn: from(YAW - 14), pitch: 24, near: 0.13, target: aim(0.6, 0.3, 2.3) }, { at: 7.2, turn: from(YAW - 4), pitch: 40, near: 0.3, target: [7.8, 0.2, 6.2] }, { at: 10.4, turn: from(YAW), pitch: 50, near: 0.35, target: [MID[0], 0, MID[1]] }, { at: SHIFT + 1.7, turn: from(YAW), pitch: 50, near: 0.345, target: [MID[0], 0, MID[1]] },
        { at: STUCK - 0.1, turn: from(YAW - 52), pitch: 15, near: 0.074, target: [TOP.x - 0.5, 0.4, TOP.z + 0.05] }, { at: END, turn: from(YAW - 48), pitch: 14, near: 0.066, target: [TOP.x - 0.42, 0.4, TOP.z + 0.05] }],
      light: (t) => ({ night: 0, sky: ['#5fa0dc', '#eef6f2'], sun: '#fff6e0', much: 0.75 * hold(t, 0, 1, END - 0.9, END) }),
      play(t) {
        trips.forEach(({ curve, go, end, start, home }, i) => {
          const k = part(t, go, end), on = ramp(k, 0, 1)
          curve.getPointAt(on, p); curve.getTangentAt(Math.min(0.999, on), w); if (k >= 1) p.copy(home); else if (k <= 0) p.copy(start)
          p.y = 0.012 * Math.sin(t * 2.2 + i); const turn = lerp(FACE, FACE + 0.12 * (dice(i, 8) - 0.5), k) + 0.16 * Math.sin(k * 9 + i) * Math.sin(k * Math.PI)
          turnY(q, turn); e.set(0.05 * Math.sin(t * 1.9 + i) * (0.4 + Math.sin(k * Math.PI)), 0, 0.05 * Math.sin(t * 2.3 + i * 2) * (0.4 + Math.sin(k * Math.PI))); r.setFromEuler(new T.Euler(e.x, 0, e.z)); q.multiply(r)
          raft.put(i, p, q); foam.put(i, p.clone().setY(0.032), turnY(s, 0), 0.31 + 0.13 * Math.sin(k * Math.PI) + 0.015 * Math.sin(t * 3 + i))
          const f = look(i, t); turnY(s, f - turn); r.copy(q).multiply(s); hub.set(0, 0.045 + 0.3 * SIZE, 0).applyQuaternion(q).add(p); house.put(i, hub, r, SIZE)
          const c = V(0, 0.46 * 0.86 * SIZE, 0.27 * SIZE).applyQuaternion(r).add(hub); s.setFromAxisAngle(Z, spin(i, t)); sails.put(i, c, s.premultiply(r), SIZE)
          // Everybody pushes at the long end of the beam.
          if (i === hero) return void men.put(i, p, s, 0)
          const back = V(-Math.sin(f), 0, -Math.cos(f)), a = p.clone().addScaledVector(back, 0.24); a.y = p.y + 0.045 + 0.02 * Math.abs(Math.sin(t * 9 + i)) * (t > SHIFT + 0.7 && t < SHIFT + 2.4 ? 1 : 0); men.put(i, a, turnY(s, f + 0.2), 0.86)
        })
        raft.send(); house.send(); sails.send(); foam.send(); men.send()
        // The one with the hammer.
        { const k = part(t, trips[hero].go, trips[hero].end), on = ramp(k, 0, 1), f = look(hero, t), at = trips[hero].curve.getPointAt(on), done = k >= 1, wave = hold(t, STUCK + 0.9, STUCK + 1.2, END - 0.3, END)
          const aboard = V(-Math.sin(f), 0, -Math.cos(f)).multiplyScalar(0.21).add(at).setY(0.055), ashore = out(0.12, DECK, 1.42), step = ramp(t, GO - 0.65, GO - 0.2); builder.g.position.lerpVectors(ashore, aboard, step); builder.g.position.y += 0.16 * hop(t, GO - 0.65, GO - 0.2)
          builder.g.scale.setScalar(lerp(0.72, 0.6, step)); builder.g.rotation.y = t < 1.45 ? FACE : t < GO - 0.7 ? lerp(FACE, FACE - 2.2, hold(t, 1.45, 1.7, 2.35, 2.6)) : done && t > STUCK ? FACE + 0.9 - 2.2 * ramp(t, STUCK + 0.5, STUCK + 0.8) : f + 0.2
          const hit = t < 1.3 ? Math.max(0, Math.cos((t - 0.35) * TAU / 0.37)) : 0; builder.arms[1].rotation.x = t < 1.3 ? -1.9 + 0.9 * hit : t < GO - 0.6 ? -0.2 : -1.3 * (1 - wave) - 2.7 * wave + 0.3 * Math.sin(t * 11) * wave; builder.arms[0].rotation.x = t < GO - 0.6 ? -0.3 : -1.3 * (1 - wave); hammer.visible = t < GO - 0.1 }
        // The messenger has a sign, a letter and, for a while, the last word.
        { const seen = STUCK + 0.2, gone = t > BLOWN; herald.g.position.set(lerp(-0.42, 0.0, ramp(t, GO, GO + 0.7)), DECK, lerp(1.2, 1.36, ramp(t, GO, GO + 0.7))); herald.g.rotation.y = t < GO ? 0.75 + 0.5 * hold(t, 2.3, 2.5, 3, 3.2) : lerp(0.75, 0.25, ramp(t, GO, GO + 0.6)); herald.g.rotation.z = t > seen ? 0.12 * Math.sin((t - seen) * 1.7 * 2) : 0
          const read = hold(t, 0.9, 1.3, 9, 9.5) + ramp(t, 10, 10.5), grab = hold(t, BLOWN, BLOWN + 0.15, BLOWN + 1.2, BLOWN + 1.6), droop = ramp(t, STUCK, STUCK + 0.6); herald.arms.forEach((a, i) => { a.rotation.x = gone ? -2.6 * grab - 0.2 * droop + 0.2 * Math.sin(t * 14 + i) * grab : -1.35 * Math.min(1, read); a.rotation.z = (i ? -1 : 1) * 0.25 * (gone ? 0 : Math.min(1, read)) })
          board.rotation.z = 0.05 * Math.sin(t * 2.4) + 0.5 * hold(t, SHIFT + 0.3, SHIFT + 0.5, SHIFT + 0.8, SHIFT + 1.8) * Math.sin(t * 9)
          const inHand = herald.g.localToWorld(V(0, 0.27, 0.25)), i = hero, f = look(i, t), a = spin(i, t), size = 0.86, h = V(0, 0.045 + (0.3 + 0.46 * 0.86) * SIZE, 0).add(trips[i].home), sail = (at: number) => { const u = V(Math.sin(-at) * 0.18, Math.cos(at) * 0.18, 0.27 * SIZE + 0.02).applyAxisAngle(V(0, 1, 0), f); return u.add(h) }
          root.updateMatrixWorld()
          if (!gone) { letter.position.copy(herald.g.localToWorld(inHand.set(0, 0.29, 0.25))); letter.quaternion.copy(herald.g.quaternion).premultiply(quay.quaternion); letter.rotateX(-0.25) }
          else if (t < STUCK) { const k = part(t, BLOWN, STUCK), a0 = herald.g.localToWorld(V(0, 0.29, 0.25)), b0 = sail(spin(i, STUCK)); letter.position.lerpVectors(a0, b0, ramp(k, 0, 1)).add(V(0.5 * Math.sin(k * 7) * (1 - k), 1.1 * Math.sin(k * Math.PI) + 0.18 * Math.sin(k * 13) * (1 - k), 0.3 * Math.sin(k * 5) * (1 - k))); letter.rotation.set(5 * k * (1 - k) + 0.3 * Math.sin(k * 20) * (1 - k), f + 6 * (1 - k), 2 * Math.sin(k * 9) * (1 - k)) }
          else { letter.position.copy(sail(a)); letter.rotation.set(0, f, a, 'YXZ') } if (t < STUCK) letter.rotation.order = 'YXZ'
          letter.scale.setScalar(lerp(0.86, size * 0.78, part(t, BLOWN, STUCK))); letter.visible = t > 0.02 }
        board.scale.setScalar(Math.max(0.01, pop(part(t, 0.02, 0.3))))
      },
    }
  },
})

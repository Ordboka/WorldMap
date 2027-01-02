// The four big things, and what they do when somebody reads about them.
import * as T from 'three'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { doll, limb, show } from '../../shared'
import { oak, tram as newTram } from '../models'
import { CACTI, FALL, FALLS, G, IRON, TRAM } from './land'
import { BRICK, GOLD, SLATE, cactus, flatIron, oldTram, wrecker } from './models'
import { V, cast, stroll, swing, type Cue, type Key, type Stage } from './stage'
import { busy, type Town } from './town'

export function sights(stage: Stage, town: Town) { falls(stage, town); iron(stage); cacti(stage); trams(stage) }

// ---------- the man who came to take it down ----------
function falls({ kit, root, sound, sparks, act }: Stage, { button }: Town) {
  const g = kit.live(root, FALLS[0], G, FALLS[1]), D = 0.077, Z = -0.2 // the walkway on the edge, seen from here
  const crane = wrecker(kit, g), driver = cast({ kit }, g, '#e8792a', { trousers: '#33405a', hat: '#f2c230' }, 0.36), lady = cast({ kit }, g, '#2f6f7a', { trousers: '#2b2b3a', hair: '#b8562f' }, 0.4), board = kit.live(lady.arms[0], 0, -0.17, 0.02); kit.box(board, '#8a6238', 0.12, 0.15, 0.01, 0, -0.04, 0.02); kit.box(board, '#ffffff', 0.1, 0.12, 0.012, 0, -0.03, 0.024)
  const post = kit.live(g, 0.76, D, Z + 0.08); kit.rod(post, '#3f5a58', [0, 0, 0], [0, 0.15, 0], 0.012); const knob = kit.ball(post, kit.lit('#ff4f5e'), 0.026, 0, 0.165, 0.01)
  // Three with cloth from the last shift, and four who come instead of them.
  const hands = ['#6f7f9a', '#a8655a', '#7a8a5a'].map((c, i) => { const q = cast({ kit }, g, c, { skirt: i === 1 ? '#d9cbb0' : undefined, hair: ['#5a3f2a', '#d9b25a', '#33262a'][i], hat: i ? undefined : '#5a4a44' }, 0.36), r = kit.live(q.g, 0, 0.3, 0.13); kit.rod(r, ['#b8402f', '#3f6fa8', '#e2b04a'][i], [-0.17, 0, 0], [0.17, 0, 0], 0.045); kit.rod(r, '#f4ead2', [-0.172, 0, 0], [0.172, 0, 0], 0.018); return q })
  const band = ['#23232f', '#23232f', '#23232f', '#23232f'].map((c, i) => { const q = cast({ kit }, g, c, { trousers: '#23232f', skirt: i === 2 ? '#23232f' : undefined, hair: ['#e2c069', '#5a3f2a', '#a8432f', '#d9d6cf'][i] }, 0.37); kit.box(q.g, '#ffffff', 0.05, 0.06, 0.014, 0, 0.26, 0.085); return q })
  const wood = '#a8562f', cello = kit.live(band[0].g, 0.02, 0.02, 0.16); kit.ball(cello, wood, 0.08, 0, 0.12, 0, 0.09, 0.035); kit.ball(cello, wood, 0.06, 0, 0.24, 0, 0.07, 0.033); kit.rod(cello, '#3a2420', [0, 0.28, 0], [0, 0.48, 0], 0.012); kit.rod(cello, '#3a2420', [0, 0.03, 0], [0, -0.02, 0], 0.006)
  const fiddle = kit.live(band[1].g, -0.07, 0.34, 0.1); kit.ball(fiddle, wood, 0.05, 0, 0, 0.03, 0.02, 0.07); kit.rod(fiddle, '#3a2420', [0, 0, 0.08], [0, 0, 0.19], 0.009); const horn = kit.live(band[2].g, 0.05, 0.33, 0.12); kit.ring(horn, GOLD, 0.055, 0.013); kit.cone(horn, GOLD, 0.055, 0.09, 0.06, -0.06, 0, 12).rotation.z = 0.9
  const drum = kit.live(band[3].g, 0, 0.2, 0.15); kit.disk(drum, '#b8402f', 0.085, 0.09, 0, 0, 0, 0.085, 14); kit.disk(drum, '#f6efe0', 0.08, 0.012, 0, 0.086, 0, 0.08, 14)
  const puffs = Array.from({ length: 9 }, () => { const q = kit.live(g); kit.ball(q, '#8d8a90', 0.07); return q }), beams = Array.from({ length: 10 }, (_, i) => { const q = kit.live(g); kit.ball(q, kit.lit(['#ffffff', '#ff9fc4', '#9fd4ff', '#ffe08a', '#a8ffd0'][i % 5]), 0.022); return q })
  // What the crane wants to begin with is the mill on the left, which has not done anything to it.
  const pose = (t: number) => {
    const live = t > 0, party = ramp(t, 11.6, 12.2) * (1 - ramp(t, 17, 17.5)); busy.bridge = live ? hold(t, 0, 0.4, 17.4, 17.9) : 0; button.on = party
    const by = lerp(lerp(-2.6, -1.42, ramp(t, 3.6, 5.6)), -3, ramp(t, 17.0, 18)); crane.g.position.set(by, 0.005 + 0.004 * Math.abs(Math.sin(t * 16)) * (t < 5.6 || t > 17 ? 1 : 0), 1.12); crane.g.rotation.y = lerp(0.25, 0.42, ramp(t, 9, 10)); show(crane.g, live ? hold(t, 3.5, 3.9, 17.3, 17.9) : 0, 0.92)
    // The ball: back, forward, and as far as a raised hand.
    const windup = -0.75 * ramp(t, 6.0, 7.2), swingK = part(t, 7.2, 7.95), a = t < 7.2 ? windup + 0.06 * Math.sin(t * 5) * (1 - part(t, 6, 6.4)) : t < 8 ? lerp(-0.75, 0.34, swingK * swingK) : 0.34 * Math.cos((t - 8) * 3.4) * Math.exp(-(t - 8) * 0.7); crane.ball.rotation.set(-a * 0.75, 0, a * 0.5); crane.iron.visible = t < 12; crane.mirror.visible = t >= 12; crane.mirror.rotation.y = party > 0 ? t * 1.6 : 0
    crane.mirror.scale.setScalar(1 + 0.5 * hop(t, 12, 12.5))
    puffs.forEach((q, i) => { const k = (t * 0.32 + i / 9) % 1, on = live && t - k / 0.32 < 2.6; q.position.set(-1.38 + 0.5 * k, 1.02 + 0.75 * k, 0.3 - 0.25 * k); show(q, on ? Math.min(1, k * 7) * (1 - k) * 1.3 : 0, 0.7 + 1.1 * k) })
    hands.forEach((h, i) => { const go = stroll(h.g, t, [[0.2 + i * 0.35, -0.78, Z, D], [3.8 + i * 0.35, 0.86, Z, D], [99, 0.86, Z, D]], Math.PI / 2, 13); show(h.g, live ? hold(t, 0.1 + i * 0.35, 0.3 + i * 0.35, 3.6 + i * 0.35, 3.9 + i * 0.35) : 0, 0.36); swing(h.arms, t, go, 13); h.arms.forEach((m) => (m.rotation.x = -1.2)) })
    // She has been counting windows, and has decided something.
    const go = stroll(lady.g, t, [[5.4, 0.8, Z, D], [7.5, -0.72, Z, D], [10.6, -0.72, Z, D], [11.5, 0.66, Z, D], [99, 0.66, Z, D]] as Key[], t < 10.6 ? -0.7 : 0.4, 17); show(lady.g, live ? hold(t, 5.4, 5.6, 17.2, 17.6) : 0, 0.4); swing(lady.arms, t, go, 17); lady.arms[0].rotation.x = -1; lady.arms[1].rotation.x -= 2.7 * hold(t, 7.5, 7.8, 9.2, 9.5) + 1.5 * hold(t, 11.3, 11.5, 11.8, 12) + (1.6 + 0.5 * Math.sin(t * 9)) * party; lady.g.position.y += 0.03 * Math.abs(Math.sin(t * 8)) * party; knob.position.y = 0.165 - 0.02 * hop(t, 11.5, 11.8)
    // He gets out, takes his hat off, scratches his head, and has always wanted to play the triangle.
    const he = stroll(driver.g, t, [[8.7, -1.36, 1.38], [9.6, -0.92, 1.3], [99, -0.92, 1.3]] as Key[], t < 11.6 ? 2.75 : 0.5, 13); show(driver.g, live ? hold(t, 8.6, 8.8, 16.9, 17.3) : 0, 0.4); swing(driver.arms, t, he, 13); driver.arms[1].rotation.x -= (2.5 + 0.2 * Math.sin(t * 17)) * hold(t, 9.7, 9.9, 11, 11.3); driver.arms.forEach((m, k) => { m.rotation.x -= (1.9 + 0.7 * Math.sin(t * 8.4 + k * Math.PI)) * party }); driver.g.position.y += 0.05 * Math.abs(Math.sin(t * 8.4)) * party; driver.g.rotation.y += 0.6 * Math.sin(t * 4.2) * party
    band.forEach(({ g: d, arms }, i) => { const x = -0.42 + i * 0.27, w = stroll(d, t, [[9.4 + i * 0.3, 0.9, Z, D], [11.2 + i * 0.12, x, Z, D], [17, x, Z, D], [99, x, Z, D]], 0.1, 14); show(d, live ? hold(t, 9.4 + i * 0.3, 9.7 + i * 0.3, 17.1, 17.5) : 0, 0.37); swing(arms, t, w, 14); const play = hold(t, 11.7, 12, 16.8, 17); if (!w) { arms[0].rotation.x = -1.3 - (i === 3 ? 0.35 * Math.sin(t * 16.8) : 0); arms[1].rotation.x = -1.25 - (i === 3 ? -0.35 * Math.sin(t * 16.8) : 0); arms[1].rotation.z = i < 2 ? -0.45 + 0.4 * Math.sin(t * 8.4 + i) * play : 0; d.rotation.z = 0.06 * Math.sin(t * 4.2 + i) * play } else d.rotation.z = 0 })
    beams.forEach((q, i) => { const a = t * 0.8 + (i / 10) * TAU, r = 0.75 + 0.35 * Math.sin(i * 2.3); show(q, party, 1 + 0.5 * Math.sin(t * 6 + i)); q.position.set(-0.35 + Math.cos(a) * r, 0.35 + 0.5 * dice(i, 1) + 0.1 * Math.sin(t + i), 0.35 + Math.sin(a) * 0.45) })
  }
  act('falls', g, {
    seconds: 18,
    cues: [...Array.from({ length: 9 }, (_, i): Cue => [0.3 + i * 0.27, () => sound.note(i % 2 ? 45 : 40, { voice: 'wood', dur: 0.06, vol: 0.12 })]), [2.7, () => sound.glide(520, 300, { dur: 0.9, vol: 0.09 })], [4, () => sound.glide(70, 95, { dur: 1.5, vol: 0.12 })], [6, () => sound.glide(90, 150, { dur: 1.1, vol: 0.08 })], [7.95, () => sound.tune('79:.5 84:1', { bpm: 260, voice: 'glass', vol: 0.12 })], [8.6, () => sound.note(45, { voice: 'wood', dur: 0.1, vol: 0.14 })], [9.8, () => sound.tune('60:.5 r:.5 59:.5', { bpm: 170, voice: 'wood', vol: 0.09 })], [11.55, () => sound.note(88, { voice: 'glass', dur: 0.2, vol: 0.15 })],
      [12, () => { sound.tune('67:.5 72:.5 76:.5 79:1 76:.5 79:1.5 r:.5 77:.5 74:.5 71:.5 74:1 72:2', { bpm: 168, voice: 'brass', vol: 0.09 }); sparks.burst(crane.g.localToWorld(V(0.32, 0.64, 0)), { n: 26, colors: ['#ffffff', '#ff9fc4', '#9fd4ff', '#ffe08a'], up: 0.6, speed: 0.9 }) }], [12.02, () => sound.tune('48:1 55:1 48:1 55:1 53:1 47:1 48:2', { bpm: 168, voice: 'wood', vol: 0.12 })], [14.4, () => sparks.burst(V(FALLS[0], 0.2, FALL + 0.3), { n: 24, colors: ['#ff9fc4', '#9fd4ff', '#a8ffd0'], up: 1, speed: 0.8 })]],
    play: pose, focus: 0.14, look: [-0.35, 0.1, 0.35], walk: [[0, -4, 38, 1], [7, -6, 36, 1], [11.5, 2, 36, 1], [17, 8, 36, 1]], photo: 13.6,
  })
  pose(0)
}

// ---------- an iron is an iron ----------
function iron({ kit, root, sound, sparks, act, every }: Stage) {
  const g = kit.live(root, IRON[0], G, IRON[1]), house = flatIron(kit, g)
  const handle = kit.live(house, 0, 1.0, 0); for (const z of [-0.34, 0.36]) kit.rod(handle, '#3a3d46', [0, 0, z], [0, 0.26, z], 0.03); kit.rod(handle, '#8a3f2a', [0, 0.28, -0.44], [0, 0.28, 0.46], 0.052)
  // The cloth: red, with a pattern, and in no state to be shown to anybody.
  const X0 = 0.52, X1 = 1.56, W = 0.6, NX = 44, NZ = 14, cloth = kit.live(g, 0, 0.055, 0.02), geo = new T.PlaneGeometry(X1 - X0, W, NX, NZ).rotateX(-Math.PI / 2).translate((X0 + X1) / 2, 0, 0), at = geo.attributes.position as T.BufferAttribute, col = new Float32Array(at.count * 3), c = new T.Color()
  for (let i = 0; i < at.count; i++) { const u = Math.round(((at.getX(i) - X0) / (X1 - X0)) * NX), v = Math.round(((at.getZ(i) + W / 2) / W) * NZ); c.set(v < 2 || v > NZ - 2 ? '#f4e2b8' : u % 6 === 3 || v % 6 === 1 ? '#e88a6a' : '#c23b34'); col.set([c.r, c.g, c.b], i * 3) } geo.setAttribute('color', new T.BufferAttribute(col, 3)); const base = Float32Array.from(at.array); const sheet = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.85 })); sheet.castShadow = sheet.receiveShadow = true; sheet.frustumCulled = false; sheet.userData.live = sheet.userData.keep = true; cloth.add(sheet)
  const table = kit.live(g); kit.box(table, '#c9a06a', X1 - X0 + 0.06, 0.03, W + 0.1, (X0 + X1) / 2, 0.012, 0.02)
  const crew = ['#4f7f9a', '#7a8a4a'].map((q, i) => cast({ kit }, g, q, { skirt: '#e8dcc0', scarf: ['#e2b04a', '#d9705a'][i] }, 0.4)), alva = cast({ kit }, g, '#8a4a6a', { skirt: '#5a4a5f', hair: '#e6e2da' }, 0.42); kit.box(alva.g, '#f4efe2', 0.1, 0.13, 0.012, 0, 0.12, 0.098)
  const waiter = cast({ kit }, house, '#22232d', { trousers: '#22232d', hair: '#4a3428' }, 0.3); waiter.g.position.set(-0.02, 1.066, -0.02); kit.box(waiter.g, '#ffffff', 0.09, 0.12, 0.014, 0, 0.2, 0.086); const tray = kit.live(waiter.arms[1], 0.02, -0.2, 0); kit.disk(tray, '#d5dade', 0.09, 0.012, 0, 0, 0, 0.09, 16); const cup = kit.live(tray, 0, 0.012, 0); kit.disk(cup, '#ffffff', 0.026, 0.05, 0, 0, 0, 0.034, 10); kit.disk(cup, '#5a3422', 0.026, 0.006, 0, 0.046, 0, 0.026, 10)
  const steam = Array.from({ length: 22 }, () => { const q = kit.live(g); kit.ball(q, '#ffffff', 0.07); return q }), idle = Array.from({ length: 4 }, () => { const q = kit.live(house); kit.ball(q, '#ffffff', 0.03); return q })
  const waves = (edge: number, k: number, t: number) => { for (let i = 0; i < at.count; i++) { const x = base[i * 3], z = base[i * 3 + 2], rough = k * ramp(x, edge - 0.02, edge + 0.12); at.setY(i, rough * (0.045 + 0.035 * Math.sin(x * 23 + z * 9) + 0.022 * Math.sin(z * 31 - x * 12) + 0.004 * Math.sin(t * 3 + x * 9)) + 0.004); at.setZ(i, z + rough * 0.03 * Math.sin(x * 17)) } at.needsUpdate = true; geo.computeVertexNormals() }
  const pose = (t: number) => {
    const live = t > 0, up = hold(t, 2.9, 3.6, 11.0, 11.6), turn = hold(t, 3.4, 4.5, 10.1, 11.0), on = hold(t, 4.5, 5.1, 9.4, 10.0), slide = ramp(t, 5.2, 6.8) - ramp(t, 6.9, 7.9) * 0.75 + ramp(t, 7.9, 9.1) * 0.75, back = ramp(t, 9.4, 10.3), x = lerp(0, 0.72, slide * (1 - back)); busy.square = live ? hold(t, 0, 0.4, 14.8, 15.3) : 0
    house.position.set(x, 0.24 * up - 0.13 * on - 0.03 * Math.abs(boing(t, 11.6, 24, 6)), 0.02 * turn); house.rotation.set(0, turn * Math.PI * 0.5, 0.05 * Math.sin(t * 5) * up * (1 - on)); show(handle, live ? pop(part(t, 1.9, 2.4)) * (1 - ramp(t, 11.8, 12.2)) : 0)
    const nose = x + 0.72; waves(Math.max(t < 5 ? 0 : t > 6.8 ? 2 : nose, 0), 1, t); show(cloth, live ? hold(t, 0.8, 1.2, 14.6, 15.1) : 0); show(table, live ? hold(t, 0.2, 0.6, 14.7, 15.2) : 0); cloth.scale.set(1, cloth.scale.y, 1); cloth.position.x = 0
    crew.forEach(({ g: d, arms }, i) => { const z = i ? -0.42 : 0.45, away = i ? -0.46 : 0.5; const go = stroll(d, t, [[0.3, 1.5, away], [1.2, 1.05, z], [2.5, 1.05, z], [2.9, 1.42, away], [9.6, 1.42, away], [10.4, 1.05, z], [14.4, 1.05, z], [99, 1.05, z]], i ? 0 : Math.PI, 13); show(d, live ? hold(t, 0.2, 0.4, 14.8, 15.2) : 0, 0.4); swing(arms, t, go, 13); arms.forEach((m, k) => (m.rotation.x -= 1.2 * hold(t, 0.8, 1.1, 2.5, 2.8) + (2.4 + 0.3 * Math.sin(t * 14 + k)) * (hold(t, 5.6, 5.9, 8.6, 9) * (i ? 1 : 0.5) + hold(t, 13.2, 13.4, 14.5, 14.7)))); if (!go && t < 2.5) d.rotation.x = 0.25; else d.rotation.x = 0 })
    // Alva worked here for 35 years, and knows what a straight edge looks like.
    const w = stroll(alva.g, t, [[9.9, 1.55, 0.62], [11.4, 0.98, 0.5], [99, 0.98, 0.5]] as Key[], t < 13 ? Math.PI * 0.95 : 0.15, 9); show(alva.g, live ? hold(t, 9.8, 10.1, 14.8, 15.2) : 0, 0.42); swing(alva.arms, t, w, 9); alva.arms[1].rotation.x -= 1.15 * hold(t, 11.7, 12, 12.9, 13.1); alva.arms[1].rotation.z = 0.35 * Math.sin(t * 7) * hold(t, 11.8, 12, 12.7, 12.9); alva.g.rotation.x = 0.22 * hold(t, 11.7, 12, 12.8, 13); alva.arms[0].rotation.x -= 2.6 * hold(t, 13.2, 13.4, 14.4, 14.6)
    // On the sixth floor somebody is serving coffee. It is a matter of honour.
    const lean = 0.35 * (hold(t, 3, 3.4, 3.8, 4.4) - hold(t, 5.2, 5.6, 6.3, 6.8) + hold(t, 6.9, 7.2, 7.6, 7.9) - hold(t, 7.9, 8.2, 8.8, 9.1)); waiter.g.rotation.set(0, t < 0.1 ? 0.3 : -turn * Math.PI * 0.5 + 0.1, lean); waiter.arms[1].rotation.x = -2.5; waiter.arms[1].rotation.z = -lean; tray.rotation.set(2.5, 0, 0); waiter.arms[0].rotation.x = -0.2; waiter.arms[0].rotation.z = -1.2 * Math.abs(lean) / 0.35; cup.position.set(0, 0.012 + 0.28 * hop(t, 11.6, 12.3), 0); cup.rotation.x = TAU * part(t, 11.6, 12.3); waiter.g.rotation.x = 0.5 * hold(t, 12.7, 12.9, 13.3, 13.6)
    steam.forEach((q, i) => { const k = (t * 0.9 + i / 22) % 1, a = i * 2.4, s = Math.max(hold(t, 2.6, 2.9, 4.3, 4.8) * 0.7, hold(t, 5.1, 5.3, 9.1, 9.5), hold(t, 11.55, 11.6, 11.9, 12.3)); show(q, live ? s * Math.min(1, k * 6) * (1 - k) * 1.4 : 0, 0.6 + 1.5 * k); q.position.set(x + Math.cos(a) * (0.34 + 0.35 * k) * (turn > 0.5 ? 1.7 : 0.9), 0.08 + 0.35 * k * k, Math.sin(a) * (0.36 + 0.4 * k)) })
  }
  every((t) => idle.forEach((q, i) => { const k = (t * 0.2 + i / 4) % 1; q.position.set(-0.03 + 0.14 * k, 1.24 + 0.36 * k, -0.42); show(q, Math.min(1, 6 * k) * (1 - k), 0.7 + k) }))
  act('iron', g, {
    seconds: 15.4,
    cues: [[0.9, () => sound.hiss({ from: 900, to: 400, dur: 0.4, vol: 0.08 })], [1.95, () => sound.tune('60:.4 67:.8', { bpm: 230, voice: 'wood', vol: 0.15 })], [2.7, () => sound.hiss({ from: 700, to: 2600, dur: 1.4, vol: 0.11 })], [3, () => sound.glide(90, 180, { dur: 0.9, vol: 0.1 })], [5.1, () => sound.hiss({ from: 3000, to: 1400, dur: 1.6, vol: 0.13 })], [6.9, () => sound.hiss({ from: 1600, to: 2800, dur: 0.9, vol: 0.12 })], [7.9, () => sound.hiss({ from: 3000, to: 1300, dur: 1.2, vol: 0.13 })], [10.2, () => sound.glide(180, 95, { dur: 1.2, vol: 0.08 })], [11.6, () => { sound.note(33, { voice: 'wood', dur: 0.5, vol: 0.3 }); sparks.burst(V(IRON[0], G + 0.1, IRON[1] + 0.6), { n: 14, colors: ['#ffffff', '#e8dcc0'], up: 0.5, speed: 0.7 }) }], [12.3, () => sound.note(91, { voice: 'glass', dur: 0.25, vol: 0.14 })], ...[11.9, 12.15, 12.4].map((q): Cue => [q, () => sound.note(74, { voice: 'wood', dur: 0.05, vol: 0.07 })]), [13.2, () => sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 220, voice: 'brass', vol: 0.1 })]],
    play: pose, focus: 0.19, look: [0.52, 0.42, 0.05], walk: [[0, -6, 34, 1.05], [5, -2, 36, 1], [9.5, -2, 36, 1], [11.6, -8, 36, 0.86], [15, -10, 36, 0.86]], photo: 7.0,
  })
  pose(0)
}

// ---------- twenty-five thousand plants, give or take ----------
const SMALL = 0.78
function cacti({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, CACTI[0], G, CACTI[1]), still = kit.group(g), A = 0.8, B = 0.48; g.scale.setScalar(SMALL)
  kit.disk(still, '#93b758', 1.03, 0.04, 0, -0.02, 0, 1.0, 36)
  // The park: the old town hall, the king on his stone, and a greenhouse.
  kit.block(still, '#ecc764', 0.56, 0.34, 0.18, 0.22, -0.64, { roof: '#5b5f66', y: 0.01, floors: 2, bays: 7 }); kit.cut(still, '#f6ecd6', [[-0.12, 0], [0.12, 0], [0, 0.07]], 0.03, 0.22, 0.4, -0.54); kit.box(still, '#b8aea0', 0.13, 0.17, 0.13, 0.06, 0.01, -0.46); kit.lathe(still, '#4f7a68', [[0.055, 0], [0.045, 0.1], [0.035, 0.2], [0, 0.22]], 0.06, 0.18, -0.46, 10); kit.ball(still, '#4f7a68', 0.028, 0.06, 0.42, -0.46); kit.rod(still, '#4f7a68', [0.09, 0.35, -0.46], [0.15, 0.29, -0.42], 0.012)
  const HX = -0.56, HZ = -0.44, glass = kit.glass('#d5f0f2', 0.42); kit.box(still, '#8a6b4c', 0.44, 0.03, 0.27, HX, 0.01, HZ); kit.box(still, glass, 0.42, 0.17, 0.25, HX, 0.04, HZ); kit.cut(still, glass, [[-0.14, 0], [0.14, 0], [0, 0.1]], 0.42, HX, 0.21, HZ).rotation.y = Math.PI / 2; for (let i = 0; i < 5; i++) { const x = HX - 0.21 + i * 0.105; for (const v of [-1, 1]) { kit.rod(still, '#f7f7f2', [x, 0.03, HZ + v * 0.127], [x, 0.21, HZ + v * 0.127], 0.006); kit.rod(still, '#f7f7f2', [x, 0.21, HZ + v * 0.137], [x, 0.315, HZ], 0.006) } } for (const [y, z] of [[0.21, 0.137], [0.21, -0.137], [0.315, 0]]) kit.rod(still, '#f7f7f2', [HX - 0.21, y, HZ + z], [HX + 0.21, y, HZ + z], 0.007); for (const x of [-0.13, 0, 0.13]) kit.box(still, '#a87a4c', 0.09, 0.05, 0.18, HX + x, 0.04, HZ)
  for (const [x, z, i] of [[0.7, -0.46, 0], [-0.23, -0.8, 1], [0.84, -0.03, 2]]) oak(kit, still, x, z, 0.01, 0.4, i)
  // The bed lies on a slope, so that you can see the picture from the path.
  const bed = kit.live(g, 0, 0.075, 0.27); bed.rotation.x = 0.17; const soil = kit.group(bed); kit.disk(soil, '#7a5b43', A + 0.03, 0.09, 0, -0.1, 0, A + 0.01, 40).scale.z = (B + 0.03) / (A + 0.03); kit.disk(soil, '#d6c6a2', A, 0.012, 0, -0.01, 0, A, 40).scale.z = B / A
  // The big ones round the edge stay green whatever happens.
  for (let i = 0; i < 38; i++) { const a = (i / 38) * TAU, x = Math.cos(a) * (A + 0.005), z = Math.sin(a) * (B + 0.005); if (Math.sin(a) < -0.1 && i % 2) { kit.disk(soil, '#4f8a55', 0.02, 0.12 + 0.05 * dice(i, 1), x, -0.02, z, 0.02, 7); kit.ball(soil, '#5d9a60', 0.021, x, 0.1 + 0.05 * dice(i, 1), z) } else kit.ball(soil, i % 3 ? '#5a9458' : '#d9cf8a', 0.03, x, 0.012, z, 0.028) }
  const HUNDRED = ['...#...###...###..', '..##..#...#.#...#.', '.#.#..#...#.#...#.', '...#..#...#.#...#.', '...#..#...#.#...#.', '...#..#...#.#...#.', '.####..###...###..'], TRAM = ['......##..........', '.....#..#.........', '.################.', '.#oo#oo#oo#oo#ooo.', '.################.', '.================.', '...%%........%%...']
  const N: { x: number; z: number; a: string; b: string; u: number; i: number }[] = [], inks: Record<string, string> = { '#': '#f2b632', o: '#dcebea', '=': '#2f7f78', '%': '#4a3a44' }
  for (let r = 0; r < 15; r++) for (let c = 0; c < 26; c++) { const x = (c - 12.5) * 0.059, z = (r - 7) * 0.061, e = Math.hypot(x / A, z / B); if (e > 0.93) continue; const rim = e > 0.8, ink = (m: string[], soft: string, other: string) => { const k = m[r - 4]?.[c - 4]; return k && k !== '.' ? inks[k] : rim ? other : soft }; N.push({ x, z, a: ink(HUNDRED, (c + r) % 4 ? '#5c8f58' : '#6d9f66', '#b34a63'), b: ink(TRAM, (c + r) % 4 ? '#93b8a4' : '#a6c6b2', '#d6794e'), u: c / 25, i: N.length }) }
  const plants = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: 0.85 }), N.length), m4 = new T.Matrix4(), q0 = new T.Quaternion(), pos = V(0, 0, 0), size = V(0, 0, 0), dull = new T.Color('#6f9464'), ca = N.map((n) => new T.Color(n.a)), cb = N.map((n) => new T.Color(n.b)), c = new T.Color(); plants.castShadow = plants.receiveShadow = true; plants.frustumCulled = false; bed.add(plants)
  const DOOR = V(HX + 0.12, 0.06, HZ - 0.12), seat = (t: number) => { N.forEach((n, i) => {
    const out = part(t, 1 + n.u * 1.1 + 0.25 * dice(i, 1), 1.7 + n.u * 1.1 + 0.25 * dice(i, 1)), back = part(t, 4 + n.u * 2.2 + 0.2 * dice(i, 2), 4.5 + n.u * 2.2 + 0.2 * dice(i, 2)), away = out * (1 - back), k = 1 - (1 - away) ** 2, bump = hop(t, 11.3 + n.u * 1.2, 11.7 + n.u * 1.2)
    pos.set(lerp(n.x, DOOR.x, k), 0.018 + 0.45 * hop(away, 0, 1) + 0.09 * bump, lerp(n.z, DOOR.z, k)); size.setScalar(0.03 * (1 - ramp(away, 0.75, 1))); size.y *= 0.95; m4.compose(pos, q0, size); plants.setMatrixAt(i, m4)
    c.copy(t < 3.5 || t > 11.5 + n.u * 1.2 ? ca[i] : t < 8 ? dull : cb[i]); plants.setColorAt(i, c)
  }); plants.instanceMatrix.needsUpdate = true; if (plants.instanceColor) plants.instanceColor.needsUpdate = true }
  const snow = kit.live(bed); kit.disk(snow, '#f7fafb', A * 0.98, 0.03, 0, 0, 0, A * 0.95, 36).scale.z = B / A
  // The cover is cut to the shape of the bed, in strips that lie down one after the other behind the roll.
  const CX = A - 0.03, CZ = B - 0.02, wide = (x: number) => CZ * Math.sqrt(Math.max(0.02, 1 - (x / CX) ** 2)), STRIPS = 40, sheetUp = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ color: '#f4f1e6', roughness: 0.9 }), STRIPS); for (let i = 0; i < STRIPS; i++) { const x = lerp(-CX, CX, (i + 0.5) / STRIPS); sheetUp.setMatrixAt(i, m4.compose(pos.set(x, 0.07, 0), q0, size.set(2 * CX / STRIPS, 0.012, 2 * wide(x)))) } sheetUp.frustumCulled = false; sheetUp.receiveShadow = true; bed.add(sheetUp)
  const roll = kit.live(bed); kit.rod(roll, '#f4f1e6', [0, 0, -B - 0.06], [0, 0, B + 0.06], 0.035); kit.rod(roll, '#a87a4c', [0, 0, -B - 0.12], [0, 0, B + 0.12], 0.012)
  const crew = [['#3f7a4a', '#e2c069'], ['#3f7a4a', '#6d4630']].map(([coat, hair]) => { const d = doll(kit, g, coat, { hair, trousers: '#3f5a7a', hat: '#d9c48a' }), arms = [-1, 1].map((k) => { const a = limb(kit, d, coat, k); kit.ball(a, '#d9742c', 0.048, k * 0.02, -0.19, 0); return a }); d.scale.setScalar(0.52); return { d, arms } })
  const crowd = [[0.58, 0.75, '#e0705a'], [0.4, 0.85, '#4f8fc9'], [0.2, 0.89, '#f0d060'], [-0.3, 0.88, '#8a5fa8'], [-0.52, 0.78, '#f4efe3']].map(([x, z, coat], i) => { const d = doll(kit, g, coat as string, { hair: ['#6d4630', '#e2c069', '#23232b', '#a8623a', '#d9d6cf'][i], skin: ['#f0c09a', '#a8703f', '#e0a878'][i % 3] }); d.scale.setScalar(0.44); d.position.set(x as number, 0.02, z as number); d.rotation.y = Math.PI + (x as number) * 0.4; return d })
  act('cacti', g, {
    seconds: 13.4,
    cues: [[1, () => sound.tune('79:.5 76:.5 74:.5 71:.5 69:.5 67:1', { bpm: 200, voice: 'wood', vol: 0.1 })], [2.9, () => sound.tune('84:1 83:1 79:2', { bpm: 170, voice: 'glass', vol: 0.07 })], ...Array.from({ length: 9 }, (_, i): Cue => [4.4 + i * 0.27, () => sound.note([60, 64, 67, 62, 65, 69, 64, 67, 72][i], { voice: 'wood', dur: 0.1, vol: 0.12 })]), [5.6, () => sound.glide(700, 1300, { dur: 0.18, vol: 0.09 })], [7, () => sound.hiss({ from: 500, to: 900, dur: 0.7, vol: 0.08 })], ...[7.9, 8, 8.1, 8.2, 8.3, 8.4].map((q): Cue => [q, () => sound.note(50, { voice: 'wood', dur: 0.05, vol: 0.12 })]), [8.6, () => sound.hiss({ from: 700, to: 2200, dur: 0.6, vol: 0.12 })], [9.2, () => { sound.tune('67:.5 72:.5 76:.5 79:1.5', { bpm: 200, voice: 'brass', vol: 0.1 }); sparks.burst(V(CACTI[0], G + 0.24, CACTI[1] + 0.18), { n: 30, up: 1.3, speed: 1 }) }], [11.3, () => sound.tune('72:.5 74:.5 76:.5 79:.5 84:1', { bpm: 230, voice: 'glass', vol: 0.09 })]],
    play(t) {
      // In autumn they go to bed under glass, in summer they come out again, and nobody may look until it is done.
      seat(t); show(snow, hold(t, 2.8, 3.2, 3.7, 4.1)); snow.scale.y = 1
      const cover = ramp(t, 6.9, 7.7), lift = ramp(t, 8.6, 9.2), k = cover * (1 - lift), x = lerp(-A - 0.08, A + 0.08, k), on = t > 6.7 && t < 9.5; roll.visible = on; sheetUp.count = on ? Math.round(STRIPS * part(x, -CX, CX)) : 0; roll.position.set(x, 0.09, 0); roll.scale.set(1.1 - 0.7 * k, 1.1 - 0.7 * k, 0.3 + 0.7 * wide(x) / CZ)
      crew.forEach(({ d, arms }, i) => {
        const q = i ? -1 : 1, rest = i ? 0.87 : -0.87, front = lerp(-A, A, part(t, 4.2, 6.5)), ouch = i ? 0 : hop(t, 5.55, 5.85) + hop(t, 5.9, 6.15), work = hold(t, 3.6, 4.2, 6.5, 6.9), roller = hold(t, 6.6, 6.9, 9.3, 9.8)
        const px = lerp(lerp(rest, front * 0.9, work), x, roller), z0 = i ? -0.27 : 0.27 + 0.52 * Math.sqrt(Math.max(0, 1 - (px / 0.92) ** 2)), pz = lerp(lerp(i ? 0.33 : 0.4, z0, Math.max(work, roller)), z0, roller); d.position.set(px, 0.02 + 0.12 * ouch + 0.012 * Math.abs(Math.sin(t * 9)) * (work * (1 - ouch) + roller * (cover < 1 || lift > 0 ? 1 : 0)), pz)
        d.rotation.y = lerp(i ? -1.2 : 1.2, q > 0 ? Math.PI : 0, Math.max(work, roller)); d.rotation.x = 0.35 * work * (1 - Math.min(1, ouch * 3)); arms.forEach((a, j) => { a.rotation.x = -1.1 * Math.max(work, roller) - 1.5 * hold(t, 9.7, 10, 10.8, 11.1) - (work > 0.5 ? 0.35 * Math.sin(t * 13 + j * 2 + i) : 0) - (i ? 0 : 1.2 * Math.min(1, ouch * 2)) })
      })
      crowd.forEach((d, i) => { d.position.y = 0.02 + 0.09 * hop((t * 2.2 + i * 0.37) % 1, 0, 1) * hold(t, 9.1, 9.3, 10.7, 11); d.rotation.z = 0.08 * Math.sin(t * 2 + i) * hold(t, 7.7, 8, 8.5, 8.7) })
    },
    focus: 0.085, look: [0, 0.2, 0.42], walk: [[0, -4, 42]], photo: 10.2,
  })
  seat(0)
}

// ---------- everybody gets on ----------
function trams({ kit, root, sound, sparks, act }: Stage) {
  const g = kit.live(root, TRAM[0], G + 0.06, TRAM[1]), still = kit.group(g), L = 1.8
  // The shed of the museum trams, with doors at both ends and room for a hundred years in between.
  kit.box(still, '#b9b0a0', L * 2, 0.02, 0.3, 0, 0.0, 0); for (const z of [-0.035, 0.035]) kit.box(still, '#e3e6e6', L * 2, 0.008, 0.012, 0, 0.026, z); kit.box(still, '#cfc6b4', 0.9, 0.05, 0.17, 1.15, 0.0, 0.25); kit.box(still, '#cfc6b4', 0.9, 0.05, 0.17, -1.15, 0.0, 0.25); for (const x of [1.15, -1.15]) kit.box(still, '#ffffff', 0.9, 0.006, 0.014, x, 0.05, 0.172)
  const shed = kit.group(still, 0, 0.0, 0), W = 0.32; for (const z of [-1, 1]) { kit.box(shed, BRICK, 0.76, 0.34, 0.03, 0, 0, z * W * 0.62); for (let i = 0; i < 4; i++) { kit.box(shed, '#f6ecd6', 0.12, 0.17, 0.012, -0.27 + i * 0.18, 0.09, z * (W * 0.62 + 0.012)); kit.box(shed, kit.window, 0.1, 0.15, 0.02, -0.27 + i * 0.18, 0.1, z * (W * 0.62 + 0.012)) } }
  for (const x of [-0.37, 0.37]) { for (const z of [-1, 1]) kit.box(shed, BRICK, 0.03, 0.34, 0.09, x, 0, z * 0.155); kit.box(shed, BRICK, 0.03, 0.08, 0.36, x, 0.34, 0); kit.cut(shed, BRICK, [[-0.215, 0], [0.215, 0], [0, 0.13]], 0.03, x, 0.42, 0).rotation.y = Math.PI / 2 } kit.cut(shed, SLATE, [[-0.25, -0.01], [0, 0.14], [0.25, -0.01], [0.25, 0.015], [0, 0.17], [-0.25, 0.015]], 0.84, 0, 0.42, 0).rotation.y = Math.PI / 2; kit.box(shed, '#3a3436', 0.7, 0.02, 0.3, 0, 0.004, 0)
  // In front of it nothing but low green, and beds with what was left over from the park.
  for (let i = 0; i < 46; i++) { const x = -1.8 + 3.6 * dice(i, 41), z = 0.62 + 0.62 * dice(i, 42), r = 0.035 + 0.03 * dice(i, 43); if (z > 1.12 - 0.12 * x || x > -0.75 && x < 0.2 && z < 0.8) continue; kit.ball(still, ['#5f9a45', '#6fa84e', '#4f8a42'][i % 3], r, x, 0.01, z, r * 0.8); if (i % 2) for (let k = 0; k < 3; k++) kit.ball(still, ['#ff7fa8', '#ffd23c', '#ffffff', '#f2603c'][(i + k) % 4], 0.012, x + r * 0.7 * Math.cos(k * 2.1), 0.012 + r * 0.7, z + r * 0.7 * Math.sin(k * 2.1)) }
  for (const [x, z, n] of [[-1.15, 0.72, 5], [0.95, 0.74, 4]] as const) { kit.disk(still, '#7a5b43', 0.17, 0.03, x, -0.01, z, 0.16, 16); for (let i = 0; i < n; i++) cactus(kit, still, 0.08 + 0.05 * dice(i, 44), i % 3).position.set(x + 0.09 * Math.cos(i * 2.4), 0.02, z + 0.09 * Math.sin(i * 2.4)) }
  kit.sign(still, '1904', 0.11, 0, 0.36, 0.235, { bg: '#f0a62c', ink: '#33251d' })
  for (const [x, z, i] of [[-1.72, -0.42, 0], [-1.2, -0.46, 1], [1.24, -0.46, 2], [1.7, -0.4, 3]]) oak(kit, still, x, z, 0, 0.42, i)
  const old = oldTram(kit, g), young = newTram(kit, g), conductor = cast({ kit }, old, '#2f3d5c', { trousers: '#2f3d5c', hat: '#2f3d5c' }, 0.27), driver = cast({ kit }, g, '#2f6f7a', { trousers: '#2b2b3a', hair: '#5a3f2a' }, 0.38)
  conductor.g.position.set(0.165, 0.05, 0.02)
  // A gardener with a problem, a cellist with a large one, somebody from the weather service who knows more than the rest, and one who is late.
  const riders = [['#3f7a4a', { hat: '#d9c48a', trousers: '#5a4a3f' }], ['#23232f', { trousers: '#23232f', hair: '#e2c069' }], ['#3f6fa8', { trousers: '#33405a', hair: '#a8623a' }]] .map(([c, d]) => cast({ kit }, g, c as string, d as Parameters<typeof cast>[3], 0.4)), late = cast({ kit }, g, '#d9543f', { trousers: '#33405a', hair: '#6d4630', scarf: undefined }, 0.4)
  const pot = kit.live(riders[0].g, 0, 0.2, 0.15); kit.disk(pot, '#b8683f', 0.05, 0.08, 0, 0, 0, 0.065, 10); cactus(kit, pot, 0.34, 1).position.y = 0.07; const wood = '#a8562f', cello = kit.live(riders[1].g, 0, 0.05, -0.15); kit.ball(cello, wood, 0.09, 0, 0.14, 0, 0.1, 0.04); kit.ball(cello, wood, 0.07, 0, 0.27, 0, 0.08, 0.038); kit.rod(cello, '#3a2420', [0, 0.32, 0], [0, 0.54, 0], 0.013)
  const brolly = kit.live(riders[2].arms[1], 0.02, -0.2, 0); kit.rod(brolly, '#5a4a44', [0, 0.02, 0], [0, -0.36, 0], 0.008); const shade = kit.cone(brolly, '#ffcf3f', 0.19, 0.09, 0, -0.38, 0, 10); shade.rotation.x = Math.PI; const bag = kit.live(late.arms[0], 0, -0.2, 0); kit.box(bag, '#7a5236', 0.1, 0.08, 0.04, 0, -0.08, 0)
  const drops = Array.from({ length: 16 }, () => { const q = kit.live(g); kit.box(q, '#8fc4ea', 0.006, 0.05, 0.006); return q }), heads = riders.map((r, i) => { const q = kit.live(young, [0.24, 0.12, -0.12][i], 0.1, 0.05); kit.ball(q, '#f0c09a', 0.022, 0, 0.02, 0); kit.ball(q, ['#d9c48a', '#e2c069', '#a8623a'][i], 0.023, 0, 0.028, -0.006, 0.018); return q }), eye = kit.live(g)
  const DOOR = 0.99, NEW = -0.92, stops = [1.2, 1.14, 1.4] // where they stand on the first platform
  const pose = (t: number) => {
    const live = t > 0; busy.stop = live ? 1 : 0
    // Number 1 comes in from the right and goes into the shed in 1904. What comes out has air conditioning.
    const ox = !live ? 1.15 : t < 5.9 ? lerp(1.95, 1.15, ramp(t, 0, 1.8)) : lerp(1.15, 0, part(t, 6, 8) ** 1.6); old.position.set(ox, 0.012, 0); old.rotation.y = Math.PI; show(old, live ? ramp(t, 0, 0.4) * (t < 8 ? 1 : 0) : 1, 1.1)
    const yx = t < 13.4 ? lerp(0, -1.1, 1 - (1 - part(t, 8.2, 9.8)) ** 1.7) : lerp(-1.1, -1.95, part(t, 15.2, 16.6) ** 1.6); young.position.set(yx, 0.012, 0); young.rotation.y = Math.PI; show(young, live && t > 8.1 ? 1 - ramp(t, 16.3, 16.8) : 0, 1.0); young.rotation.x = 0.03 * boing(t, 14.9, 18, 5)
    conductor.arms[1].rotation.x = -2.6 * hold(t, 4.9, 5.1, 5.8, 6); conductor.arms[1].rotation.z = 0.3 * Math.sin(t * 20) * hold(t, 5, 5.1, 5.7, 5.8); conductor.arms[0].rotation.x = -0.9; conductor.g.rotation.y = -Math.PI / 2 - 1.1 * hold(t, 1.8, 2.1, 5, 5.4)
    riders.forEach((r, i) => { const s = 1.9 + i * 0.95; const go = stroll(r.g, t, [[0.1, stops[i] + 0.02 * i, 0.27 + 0.05 * (i === 2 ? 1 : 0), 0.05], [s, stops[i], 0.27, 0.05], [s + 0.55, DOOR, 0.21, 0.05], [s + 0.95, DOOR + 0.02, 0.06, 0.07], [99, DOOR + 0.02, 0.06, 0.07]] as Key[], Math.PI, 14); show(r.g, live ? hold(t, 0.1, 0.4, s + 0.8, s + 0.95) : 0, 0.4); swing(r.arms, t, go, 14); if (i === 0) r.arms.forEach((m) => (m.rotation.x = -1.1)); if (i === 2) { r.arms[1].rotation.x = -2.9 } })
    // The one behind the cactus stood a little too close.
    riders[1].g.position.y += 0.12 * hop(t, 1.35, 1.7); riders[0].g.rotation.y += 0.5 * hop(t, 1.0, 1.5)
    brolly.rotation.x = riders[2].arms[1].rotation.x > -2 ? 0 : 0.24; const rain = hold(t, 3.9, 4.1, 5.2, 5.6); drops.forEach((q, i) => { const k = (t * 1.6 + dice(i, 1)) % 1; show(q, live ? rain : 0); q.position.set(0.75 + 0.9 * dice(i, 2), 0.95 - 0.9 * k, 0.1 + 0.4 * dice(i, 3)) })
    heads.forEach((q, i) => { q.visible = t > 8; q.position.y = 0.1 + 0.012 * Math.abs(Math.sin(t * 6 + i)) * hold(t, 13.8, 14, 15.4, 15.8) })
    // He has been running since 1904.
    const run = stroll(late.g, t, [[5.2, 1.86, 0.56], [6.3, 1.2, 0.34], [6.8, 1.0, 0.36], [7.1, 1.0, 0.36], [9.8, -0.4, 0.5], [11, -0.55, 0.52], [12.1, -0.55, 0.52], [13.2, -0.86, 0.26, 0.05], [13.5, NEW, 0.22, 0.05], [13.9, NEW, 0.06, 0.07], [99, NEW, 0.06, 0.07]] as Key[], t < 7.2 ? -Math.PI / 2 : 0.2, 19); show(late.g, live ? hold(t, 5.1, 5.3, 13.7, 13.95) : 0, 0.4); swing(late.arms, t, run, 19); late.arms[1].rotation.x -= 2.6 * (hold(t, 5.6, 5.8, 7, 7.2) + hold(t, 8.2, 8.5, 9.9, 10.2)); late.g.rotation.x = 0.55 * hold(t, 10.9, 11.2, 11.9, 12.1); late.g.position.y += 0.02 * Math.sin(t * 9) * hold(t, 10.9, 11.2, 11.9, 12.1)
    // The timetable says one thing. The driver says another.
    const out = stroll(driver.g, t, [[10.5, -1.3, 0.08, 0.07], [11, -1.26, 0.25, 0.05], [13.2, -1.26, 0.25, 0.05], [14, -1.26, 0.25, 0.05], [14.5, -1.3, 0.08, 0.07], [99, -1.3, 0.08, 0.07]] as Key[], 1.35, 12); show(driver.g, live ? hold(t, 10.5, 10.8, 14.2, 14.5) : 0, 0.38); swing(driver.arms, t, out, 12); driver.arms[1].rotation.x -= (2.1 + 0.5 * Math.sin(t * 12)) * hold(t, 11.2, 11.4, 13, 13.3)
    eye.position.set(t < 5.6 ? 1.1 : lerp(1.1, -0.95, ramp(t, 5.8, 9.6)), 0.14, 0.24)
  }
  const bell = (t: number): Cue => [t, () => sound.tune('88:.3 88:.6', { bpm: 210, voice: 'glass', vol: 0.12 })]
  act('trams', g, {
    seconds: 17,
    cues: [bell(0.2), [1.0, () => sound.hiss({ from: 2600, to: 900, dur: 0.6, vol: 0.05 })], [1.4, () => sound.glide(500, 1100, { dur: 0.16, vol: 0.09 })], ...[2.3, 3.25, 4.2].map((q, i): Cue => [q, () => sound.note([60, 55, 64][i], { voice: 'wood', dur: 0.12, vol: 0.13 })]), [4, () => sound.hiss({ from: 2400, to: 1800, dur: 1.2, vol: 0.05 })], bell(5.2), [6, () => sound.glide(80, 190, { dur: 1.8, vol: 0.09 })], [8.05, () => { sound.tune('72:.25 76:.25 79:.25 84:.25 88:1', { bpm: 230, voice: 'glass', vol: 0.1 }); sparks.burst(g.localToWorld(V(-0.4, 0.2, 0)), { n: 20, colors: ['#f0a62c', '#ffe08a', '#ffffff'], up: 0.6, speed: 0.8 }) }], [8.2, () => sound.glide(260, 140, { dur: 1.5, vol: 0.07 })], [11, () => sound.tune('50:.5 r:.5 50:.5 r:.5', { bpm: 170, voice: 'wood', vol: 0.09 })], [13.9, () => sound.note(76, { voice: 'glass', dur: 0.3, vol: 0.12 })], [14.6, () => sound.tune('67:.5 72:.5 76:1', { bpm: 210, voice: 'brass', vol: 0.09 })], bell(15.1), [15.3, () => sound.glide(120, 260, { dur: 1.4, vol: 0.07 })]],
    play: pose, focus: 0.095, look: eye, walk: [[0, 0, 33, 1]], photo: 3.6,
  })
  pose(0)
}

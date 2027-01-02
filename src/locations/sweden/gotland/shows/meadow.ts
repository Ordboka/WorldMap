import * as T from 'three'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, mould, onLand, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { sheep } from '../models'
import { chart, clear, county, from, reachOf, repaint, yieldTo } from '../stage'

export const title = 'Seven sheep eat the island'
const YAW = 57

export default defineFinale({
  text: 'On Gotland a sheep is called a lamb, however old it is. The little ones then need another name, so they are “lammungar”, the young of a lamb. Anybody who asks for a sheep is clearly from the mainland.',
  source: 'https://sv.wikipedia.org/wiki/Gotlandsf%C3%A5r',

  // A shepherd on the east coast blows at a dandelion, and the whole island comes into flower. Seven sheep eat a letter each. He stands and admires it, and does not notice what the smallest one is having.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, BLOW = 1.0, EAT = 5.1, FULL = 11.6, LATE = 12.7, GONE = 15.7, END = 18.9
    clear(stage); const land = ground(), floor = (x: number, z: number) => Math.max(0.02, land.floor(x, z)), name = onLand(stage, 'GOTLAND', floor, { at: [-1.6, 2.15], wide: 14, yaw: YAW }), at = (x: number, y: number, out = V()) => name.put(x, y, 0, out)
    const HE = at(0.35, -0.98), rad = (YAW * Math.PI) / 180

    // ---------- who eats what ----------
    const lines = [0, 1, 2, 3, 4, 5, 6].map((n) => { const strokes = name.strokes.filter((s) => s.letter === n), p = pen(strokes, 0); return { strokes, p, go: EAT + n * 0.13, end: FULL - 1.3 + 0.1 * ((n * 3) % 7), reach: reachOf(strokes, p.starts, (x, y) => at(x, y)) } }), far = (n: number, t: number) => { const l = lines[n], k = part(t, l.go, l.end); return l.p.long * (k + 0.012 * Math.sin(k * 40)) }
    const eaten = (x: number, z: number) => { let d = 0.7, t = 30; lines.forEach((l) => { const r = l.reach(x, z); if (r.far < d) { d = r.far; t = lerp(l.go, l.end, r.at / l.p.long) } }); return { far: d, at: t } }, bloom = (x: number, z: number) => BLOW + 0.5 + 0.17 * Math.hypot(x - HE.x, z - HE.z)
    // The camera looks over his shoulder, so nothing tall may stand there.
    const yard = (x: number, z: number) => { const a = x - HE.x, b = z - HE.z, side = a * Math.cos(rad) - b * Math.sin(rad), near = a * Math.sin(rad) + b * Math.cos(rad); return near > -0.8 && near < 2.6 && Math.abs(side) < 0.9 + 0.3 * Math.max(0, near) }
    const map = county(stage); map.aside((x, z) => (yard(x, z) ? 0 : eaten(x, z).far < 0.52 ? bloom(x, z) : -1)); yieldTo(stage, (x, z) => yard(x, z) || eaten(x, z).far < 0.6, 'churches', 'hoard', 'truffle')
    const u = repaint(stage, map, 'gotland meadow', { near: { value: chart((x, z) => 1 - eaten(x, z).far / 0.7) }, bite: { value: chart((x, z) => eaten(x, z).at / 30) }, open: { value: chart((x, z) => bloom(x, z) / 30) } }, `
      if(home.z!=1.&&w.y>.04){vec3 n=normalize(cross(dFdx(w),dFdy(w)));float flat1=smoothstep(.55,.85,abs(n.y)),g=grain(w.xz*38.),g2=grain(w.xz*38.+31.),on=smoothstep(0.,.5,now-texture2D(open,uvOf(w.xz)).r*30.)*there*flat1;
        vec3 bed=mix(vec3(.12,.24,.05),vec3(.08,.10,.62),step(.52,g));bed=mix(bed,vec3(.62,.06,.04),step(.97,g2));c=mix(c,bed,on*.9*(1.-step(1.,home.z)));
        float cut=smoothstep(.65,.74,texture2D(near,uvOf(w.xz)).r+.05*(g-.5))*step(texture2D(bite,uvOf(w.xz)).r*30.,now);c=mix(c,vec3(.66,.80,.27)*(.93+.1*g2),cut*there);}`)

    // ---------- viper's bugloss, poppies and daisies, wherever there is room for them ----------
    const gem = (o: T.Group, c: string, r: number, x: number, y: number, z: number, tall = 1) => { const m = kit.mesh(o, new T.IcosahedronGeometry(r, 0), c, x, y, z); m.scale.y = tall }, tuft = (o: T.Group, k: number) => { const g = kit.mesh(o, new T.ConeGeometry(0.035, 0.09, 4), '#5f8f42', 0, 0.035, 0); g.rotation.y = 0.6; if (k === 0) { gem(o, '#3346ee', 0.04, 0, 0.08, 0, 1.1); gem(o, '#4f5cff', 0.032, 0.004, 0.13, 0, 1.2); gem(o, '#8f7cff', 0.02, 0, 0.175, 0, 1.4) } else if (k === 1) gem(o, '#e2382c', 0.05, 0, 0.11, 0, 0.7); else { gem(o, '#ffffff', 0.042, 0, 0.1, 0, 0.5); gem(o, '#f4c531', 0.02, 0, 0.12, 0, 0.8) } }
    const bare = (['churches', 'hoard', 'truffle'] as const).map((k) => land.spot(k)), all: { p: T.Vector3; kind: number; size: number; at: number; turn: number }[] = []
    for (let i = 0; i < 21000; i++) { const x = lerp(-9, 9.4, (i * 0.61803399) % 1) + 0.13 * (dice(i, 1) - 0.5), z = lerp(-9.4, 20.4, (i * 0.75487767) % 1) + 0.13 * (dice(i, 2) - 0.5); if (land.height(x, z) < 0.06) continue; const e = eaten(x, z), mine = e.far < 0.7 || bare.some((b) => Math.hypot(b.x - x, b.z - z) < b.r + 0.3); if (!land.free(x, z, 0.02) && !mine) continue; const near = Math.hypot(x - HE.x, z - HE.z); if (near < 0.36) continue; if (!mine && dice(i, 8) > 0.8) continue; const patch = Math.sin(x * 1.1 + 1) * Math.sin(z * 1.3 + x * 0.4); all.push({ p: V(x, floor(x, z) - 0.01, z), kind: dice(i, 3) < 0.8 + patch * 0.16 ? 0 : dice(i, 4) < 0.65 ? 1 : 2, size: (0.76 + 0.34 * dice(i, 5)) * lerp(0.7, 1, ramp(near, 0.4, 1.6)), at: e.far < 0.2 ? e.at : 99, turn: dice(i, 6) * TAU }) }
    const beds = [0, 1, 2].map((k) => { const of = all.filter((a) => a.kind === k), m = crowd(root, mould((o) => tuft(o, k)), of.length); m.mesh.receiveShadow = true; return { of, m, state: new Float32Array(of.length).fill(-1) } })

    // ---------- the shepherd, his dandelion, the smallest one, and a stone to stand on ----------
    const K = 0.56, g = kit.live(root, HE.x, HE.y - 0.01, HE.z); g.rotation.y = rad; g.scale.setScalar(K); g.updateMatrixWorld(true); const own = g.matrixWorld.clone(), aim = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(own).toArray() as [number, number, number]
    const flock = lines.map((_, i) => sheep(kit, root, 1.5 * (0.94 + 0.12 * dice(i, 1)), i)), small = sheep(kit, g, 0.95, 2), man = doll(kit, g, '#3f6f8f', { trousers: '#6b5a48', hair: '#b9b2a6' }), arms = [limb(kit, man, '#3f6f8f', -1), limb(kit, man, '#3f6f8f', 1)]; man.scale.setScalar(1.75)
    kit.rod(arms[1], '#8a6a4c', [0.03, -0.42, 0.02], [0.03, 0.3, 0.02], 0.012); kit.tube(arms[1], '#8a6a4c', [[0.03, 0.3, 0.02], [0.03, 0.37, 0.03], [0.03, 0.39, 0.08], [0.03, 0.33, 0.1]], 0.012)
    const clock = kit.live(arms[0], -0.02, -0.2, 0.02); kit.rod(clock, '#7fa552', [0, 0, 0], [0, 0, 0.12], 0.006); const fluff = kit.live(clock, 0, 0, 0.15); kit.ball(fluff, '#ffffff', 0.05); for (let i = 0; i < 14; i++) { const a = i * 2.4, h = 1 - (i / 13) * 2, r = Math.sqrt(1 - h * h); kit.rod(fluff, '#f4f4ee', [0, 0, 0], [Math.cos(a) * r * 0.08, h * 0.08, Math.sin(a) * r * 0.08], 0.004) }
    // A straw hat in three bites.
    const hat = kit.live(man, 0, 0.485, -0.005), slices = [0, 1, 2, 3].map((i) => { const o = kit.live(hat), wedge = (a: number, b: number, h: number, y: number, c: string) => kit.mesh(o, new T.CylinderGeometry(a, b, h, 7, 1, false, i * (TAU / 4), TAU / 4), c, 0, y, 0); wedge(0.2, 0.2, 0.02, 0.01, '#e8cf83'); wedge(0.085, 0.1, 0.1, 0.06, '#dfc170'); wedge(0.104, 0.104, 0.028, 0.032, '#c8402f'); return o }), daisy = kit.live(hat, 0.05, 0.06, 0.1); kit.ball(daisy, '#ffffff', 0.032, 0, 0, 0, 0.032, 0.01); kit.ball(daisy, '#f4c531', 0.014, 0, 0, 0.01)
    const rock = V(-0.5, 0, -0.06); for (const [r, x, y, z] of [[0.34, -0.03, 0.12, 0], [0.24, -0.26, 0.05, 0.06], [0.27, 0, 0.32, -0.02], [0.2, 0.01, 0.46, 0]]) kit.ball(g, ['#d8cfb8', '#c4b99f', '#ebe5d4'][Math.floor(y * 10) % 3], r, rock.x + x, y, rock.z + z, r * 0.72); const PERCH = 0.585, BITES = [LATE + 1.0, LATE + 1.65, LATE + 2.3]
    const seeds = crowd(root, mould((o) => { gem(o, '#ffffff', 0.024, 0, 0.03, 0, 0.6); kit.rod(o, '#e8e4d4', [0, 0, 0], [0, 0.03, 0], 0.003) }), 160, new T.MeshStandardMaterial({ vertexColors: true, emissive: '#ffffff', emissiveIntensity: 0.25 })), goal = Array.from({ length: 160 }, (_, i) => { const o = all[(i * 97) % all.length].p; return { p: o, go: BLOW + 0.25 * dice(i, 1), land: bloom(o.x, o.z) + 0.1 } })

    const p = V(), q = new T.Quaternion(), UP = V(0, 1, 0), a = V(), b = V(), w = V(), put = (n: number, t: number, out: T.Vector3) => { lines[n].p.at(far(n, t), a); return at(a.x, a.y, out) }, wait = lines.map((_, n) => { const o = V([-3.4, -2.3, -2.5, -1.4, 0.95, 1.05, 1.95][n], 0, [0.2, 0.55, -0.75, -1.0, -0.45, 0.55, -1.0][n]).applyMatrix4(own); return o.setY(floor(o.x, o.z)) }), rest = lines.map(({ strokes }, n) => at(strokes[0].at(0).x * 0.3 + strokes.at(-1)!.at(1).x * 0.7 + 0.1, n > 2 ? 0.74 : -0.7 - 0.04 * (n % 2)))
    const mouth = V(0, 0.75, 0.2).applyMatrix4(own), TUNE = ['67:1 71:.5 74:1 71:.5', '72:1 76:.5 74:1.5', '71:1 74:.5 79:1 74:.5', '76:.5 74:.5 72:.5 71:1.5'], WIDE: [number, number, number] = [-0.9, 0.2, 2.6]
    return {
      seconds: END,
      cues: [
        [BLOW - 0.45, () => sound.hiss({ from: 500, to: 900, dur: 0.35, vol: 0.05 })], [BLOW, () => sound.hiss({ from: 1500, to: 600, dur: 0.7, vol: 0.14 })], ...beat(BLOW + 0.5, 0.075, 30, (i) => sound.note(62 + [0, 2, 5, 7, 9][i % 5] + 12 * Math.floor(i / 10), { voice: 'glass', dur: 0.5, vol: 0.055 })), chord(sound, BLOW + 0.6, [43, 50, 55, 59], { dur: 2.6, vol: 0.04 }),
        ...[2.7, 3.1, 3.35].map((d, i): Cue => [d, () => { for (const k of [0, 0.13, 0.25]) sound.glide([330, 260, 380][i] - k * 120, [250, 190, 300][i], { dur: 0.13, vol: 0.07, delay: k, type: 'triangle' }) }]), ...beat(3.6, 0.11, 14, (i) => sound.note(72 + (i % 3) * 3, { voice: 'wood', dur: 0.03, vol: 0.06 })),
        // Munch, munch, in time with the tune.
        ...beat(EAT, 0.25, 25, (i) => { sound.hiss({ from: i % 2 ? 2600 : 1900, to: 900, dur: 0.1, vol: 0.075 }); if (i % 4 === 0) sound.note([43, 48, 43, 50][(i / 4) % 4], { voice: 'wood', dur: 0.2, vol: 0.14 }) }), ...beat(EAT, 1, 6, (i) => sound.tune(TUNE[i % 4], { bpm: 180, voice: 'glass', vol: 0.08 })),
        [FULL, () => { perform('cave', 'karlso'); sound.tune('74:.5 79:.5 83:.5 86:2', { bpm: 210, voice: 'glass', vol: 0.12 }) }], chord(sound, FULL, [43, 55, 59, 62, 67], { dur: 2.2 }), ...[0.5, 0.95].map((d): Cue => [FULL + d, () => sound.glide(110, 62, { dur: 0.22, type: 'sawtooth', vol: 0.05 })]),
        [LATE, () => sound.tune('74:1 71:1 74:1', { bpm: 170, voice: 'wood', vol: 0.09 })], ...BITES.map((t, i): Cue => [t, () => { sound.hiss({ from: 3600, to: 1300, dur: 0.16, vol: 0.18 }); sound.note(60 - i * 3, { voice: 'wood', dur: 0.08, vol: 0.16 }); sparks.burst(aim(-0.3, 0.9, 0), { n: 9, colors: ['#e8cf83', '#dfc170'], up: 0.5, speed: 0.3, size: 0.014 }) }]),
        [GONE, () => sound.tune('67:.5 66:.5 65:.5 64:1', { bpm: 200, voice: 'brass', vol: 0.07 })], [GONE + 0.7, () => { for (const k of [0, 0.12, 0.22]) sound.glide(620 - k * 200, 480, { dur: 0.12, vol: 0.09, delay: k, type: 'triangle' }) }], [GONE + 1.3, () => sound.tune('67:.5 71:.5 74:.5 79:1.5', { bpm: 220, voice: 'glass', vol: 0.11 })],
      ],
      shots: from([
        { at: 0, yaw: YAW + 14, pitch: 20, near: 0.07, target: aim(0.2, 0.6, 0) }, { at: BLOW + 0.3, yaw: YAW + 12, pitch: 21, near: 0.075, target: aim(0.2, 0.7, 0) }, { at: BLOW + 2.6, yaw: YAW + 4, pitch: 44, near: 0.44, high: 0.42, target: WIDE }, { at: EAT - 0.5, yaw: YAW, pitch: 44, near: 0.4, high: 0.4, target: WIDE },
        { at: EAT + 1.3, yaw: YAW - 8, pitch: 36, near: 0.13, target: at(-1.1, -0.1).toArray() }, { at: EAT + 2.7, yaw: YAW - 4, pitch: 38, near: 0.14, target: at(-0.1, -0.15).toArray() }, { at: FULL - 1.4, yaw: YAW, pitch: 52, near: 0.42, high: 0.42, target: WIDE }, { at: LATE - 0.1, yaw: YAW, pitch: 53, near: 0.4, high: 0.42, target: WIDE },
        { at: LATE + 0.9, yaw: YAW - 3, pitch: 19, near: 0.05, target: aim(-0.1, 0.72, 0) }, { at: GONE + 0.7, yaw: YAW - 3, pitch: 19, near: 0.048, target: aim(-0.1, 0.74, 0) }, { at: GONE + 2, yaw: YAW, pitch: 53, near: 0.4, high: 0.42, target: WIDE }, { at: END, yaw: YAW, pitch: 53, near: 0.41, high: 0.43, target: WIDE },
      ]),
      light: (t) => ({ night: 0, sky: ['#69aee0', '#eef6ee'], sun: '#fff8e6', much: 0.7 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        u.now.value = t; const gone = 1 - ramp(t, END - 0.3, END); u.there.value = ramp(t, 0, 0.3) * gone
        for (const { of, m, state } of beds) { let any = false; of.forEach((f, i) => { const born = bloom(f.p.x, f.p.z), k = Math.max(0, pop(part(t, born, born + 0.4))) * (1 - part(t, f.at - 0.04, f.at + 0.12)) * gone; if (k === state[i]) return; state[i] = k; any = true; m.put(i, f.p, q.setFromAxisAngle(UP, f.turn), f.size * k) }); if (any) m.send() }
        // One breath.
        goal.forEach(({ p: o, go, land: end }, i) => { const k = part(t, go, end); p.lerpVectors(mouth, o, k); p.y += (0.5 + Math.hypot(o.x - mouth.x, o.z - mouth.z) * 0.13) * hop(k, 0, 1) + 0.08 * Math.sin(t * 6 + i); p.x += 0.1 * Math.sin(t * 4 + i) * k * (1 - k) * 4; seeds.put(i, p, q.setFromAxisAngle(UP, i), k > 0 && k < 1 ? lerp(0.5, 1.9, ramp(k, 0, 0.3)) : 0) }); seeds.send(); fluff.visible = t < BLOW + 0.1; clock.visible = t < EAT
        flock.forEach((o, n) => {
          const l = lines[n], off = 3.5 + n * 0.07, k = part(t, off, l.go), eating = t > l.go && t < l.end, home = put(n, 0, b); let heading: number
          if (k < 1) { const s = ramp(k, 0, 1); o.position.lerpVectors(wait[n], home, s); w.subVectors(home, wait[n]); o.position.y = floor(o.position.x, o.position.z) + (k > 0 ? 0.22 * Math.abs(Math.sin(t * 13 + n)) : 0); heading = lerp(rad + [0.4, -0.5, 3.4, 2.7, 3.6, 2.9, 3.3][n], Math.atan2(-w.z, w.x), ramp(k, 0, 0.1)); o.rotation.set(0, heading, k > 0 ? 0.12 * Math.sin(t * 13 + n) : 0) }
          else { put(n, t, o.position); const dir = l.p.way(Math.max(0.02, Math.min(l.p.long - 0.02, far(n, t))), 0.09, w), turn = rad + Math.atan2(dir.y, dir.x), out = part(t, l.end + 0.1, l.end + 1), lie = ramp(t, l.end + 1, l.end + 1.4); o.rotation.set(0, turn, 0); if (eating) o.position.y += 0.02 * Math.abs(Math.sin(t * 9 + n)); if (out > 0) { a.copy(o.position); w.subVectors(rest[n], a); o.position.lerp(rest[n], out); o.position.y = floor(o.position.x, o.position.z) + (out < 1 ? 0.1 * Math.abs(Math.sin(t * 13 + n)) : 0); o.rotation.y = lerp(Math.atan2(-w.z, w.x), rad + [0.3, -0.4, 3.4, 0.1, -0.3, 3.0, 3.5][n], ramp(out, 0.85, 1)) } o.position.y += -0.1 * lie + 0.1 * hop(t, GONE + 1.3 + n * 0.05, GONE + 1.6 + n * 0.05) }
          // Full: rounder than they came.
          const fat = 1.5 * (0.94 + 0.12 * dice(n, 1)), full = part(t, l.go, l.end); o.scale.set(fat * (1 + 0.06 * full), fat * (1 + 0.1 * full), fat * (1 + 0.35 * full)); o.head.rotation.z = k <= 0 ? -0.9 * (1 - ramp(t, 2.1, 2.4)) + 0.05 * Math.sin(t * 6 + n) : k < 1 ? 0.1 : eating ? -1.15 + 0.22 * Math.sin(t * 25 + n) : lerp(-1.1, 0.2, ramp(t, l.end, l.end + 0.2)) + 0.05 * Math.sin(t * 2 + n)
        })
        const breathe = hold(t, BLOW - 0.5, BLOW - 0.1, BLOW, BLOW + 0.15), look = hold(t, FULL - 2, FULL - 1.5, GONE - 0.1, GONE + 0.2), miss = ramp(t, GONE - 0.1, GONE + 0.2), smell = 1 - ramp(t, BLOW + 0.7, BLOW + 1.1)
        man.position.set(0, 0.012, 0); man.rotation.set(-0.12 * breathe + 0.12 * hold(t, BLOW, BLOW + 0.15, BLOW + 0.6, BLOW + 0.9), lerp(lerp(0.75, 2.6, ramp(t, BLOW + 0.9, BLOW + 1.6)), 0.2, ramp(t, GONE + 0.35, GONE + 0.7)), 0); arms[1].rotation.set(-0.25, 0, 0.12); arms[0].rotation.set(-1.75 * smell - 0.5 * look - 2.75 * miss * (1 - ramp(t, GONE + 1.2, GONE + 1.6)) + 0.12 * Math.sin(t * 16) * miss, 0, 0.35 * smell + 0.55 * miss - 0.3 * look)
        // The smallest one had no letter. It climbs on a stone.
        const up = part(t, LATE - 0.1, LATE + 0.55), bite = BITES.reduce((m, x) => m + hold(t, x - 0.22, x - 0.02, x + 0.02, x + 0.22), 0); p.set(rock.x - 0.62, 0.02, rock.z + 0.3); if (up > 0) { p.lerp(a.set(rock.x + 0.02, PERCH, rock.z + 0.02), ramp(up, 0, 1)); p.y += 0.22 * hop(up, 0, 1) } small.position.copy(p); small.position.x += 0.1 * bite; small.rotation.set(0, up >= 1 ? lerp(0, -1.1, ramp(t, GONE + 0.75, GONE + 1)) : lerp(2.6, 0.1, ramp(up, 0, 0.2)), 0.16 * bite); small.head.rotation.z = 0.35 * up + 0.2 * bite + (t > BITES[0] ? 0.18 * Math.sin(t * 26) * (1 - ramp(t, GONE + 0.2, GONE + 0.5)) : 0)
        const ate = BITES.filter((x) => t >= x).length; slices.forEach((o, i) => { o.visible = [1, 2, 0, 3].indexOf(i) >= ate + (ate > 2 ? 1 : 0) }); daisy.visible = ate < 3; hat.rotation.z = 0.05 * bite
      },
    }
  },
})

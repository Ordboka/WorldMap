import * as T from 'three'
import { boing, hold, hop, lerp, part, ramp } from '@/engine/ease'
import { instruments } from '@/engine/instruments'
import { dots } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, ground, pen } from '@/engine/stagecraft'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { ways } from '../land'
import { PLANK, tram } from '../models'
import { NAME, floor, quiet, townsfolk } from '../revue'
import { cast } from '../stage'

export const title = 'Concert for eight trams'
/** The colours that the lines have on their signs. */
const LINES: [nr: string, bg: string, ink: string, glow: string][] = [['1', '#ffffff', '#1d2026', '#fff4dc'], ['2', '#ffd21f', '#1d2026', '#ffd23a'], ['3', '#1f5fb5', '#ffffff', '#4f97ff'], ['4', '#1f8f4a', '#ffffff', '#3fdc7a'], ['5', '#d8302a', '#ffffff', '#ff5a48'], ['6', '#f08a24', '#1d2026', '#ff9f3a'], ['8', '#7a4a9f', '#ffffff', '#c07aff'], ['9', '#7cc8ea', '#1d2026', '#7fe0ff']]
const X = -4.25, Z = 2.45

export default defineFinale({
  text: 'The first tram in Göteborg, in 1879, was pulled by horses. It left from Brunnsparken, and the passengers on the first trip were treated to something at a restaurant afterwards. Today there is more tram track here than in any other city in the Nordic countries.',
  source: 'https://en.wikipedia.org/wiki/Gothenburg_Tramway',

  // Eight trams want to cross Brunnsparken at once, and nobody gets anywhere. They all ring at each other. Then the man with the flag hears that each of them has a note of its own. He conducts; every note lights the letter of its line on the roofs of the old town. He bows, and somebody behind him would like to drive on now.
  show(stage) {
    const { kit, root, sound } = stage, STOP = 2.1, TAP = 2.75, SOLO = 3.5, S1 = 0.37, TUTTI = 8.0, S2 = 0.42, SONG = 11.7, S3 = 0.21, LAST = 15.1, BOW = 15.7, HONK = 16.75, END = 19.4
    quiet(stage, (_x, _z, n) => n === 'train')

    // ---------- where each of them comes from, and how close to the middle it gets ----------
    const arm = (name: string, x: number, z: number, side: -1 | 1) => { const d = ways.way(name).dots.map((p) => V(p.x, p.y, p.z)), i = d.reduce((b, p, k) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(d[b].x - x, d[b].z - z) ? k : b), 0); return side > 0 ? d.slice(i).reverse() : d.slice(0, i + 1) }
    const ARMS: [T.Vector3[], number][] = [[arm('tcanal', X - 0.24, 2.86, -1), 0.069], [arm('tave', X, 3.07, 1), 0.069], [arm('tave', X, 3.07, 1), -0.069], [arm('tcanal', X + 0.24, 2.86, 1), 0.069], [arm('tsouth', X + 0.25, 2.03, 1), 0.069], [arm('tsouth', X + 0.25, 2.03, 1), -0.069], [arm('tave', X, 1.8, -1), 0.069], [arm('tave', X, 1.8, -1), -0.069]]
    const GAP = 0.39, trams = ARMS.map(([line, lane], i) => {
      const way = journey(line), set = [1, 0, -1].map((n) => { const g = kit.live(root), o = tram(kit, g, n as -1 | 0 | 1, i % 4 === 2, LINES[i][0]); return { g, o } }), lamp = kit.live(root), [nr, bg, ink, glow] = LINES[i]; kit.box(lamp, '#2b2f38', 0.012, 0.1, 0.012, 0, 0, 0); kit.box(lamp, '#2b2f38', 0.2, 0.16, 0.012, 0, 0.09, 0); kit.sign(lamp, nr, 0.14, 0, 0.17, 0.008, { bg, ink, font: '800 104px Arial, sans-serif' }); const light = kit.halo(lamp, glow, 0.9, 0, 0.17, 0.03, { always: true, strength: 0 }), beam = [-0.04, 0.04].map((z) => kit.halo(set[0].g, '#fff2c4', 0.2, 0.21, 0.07, z, { always: true, strength: 0.5 }))
      return { way, set, lamp, light, beam, lane, i, from: 3.6 + 0.5 * ((i * 3) % 4) }
    })

    // ---------- the sign on the roofs: glass without light, until somebody plays for it ----------
    const sheet = ground(stage, NAME, { at: [0.25, 1.5, -1.15], wide: 10.8, lean: 0.72 }), off = new T.MeshStandardMaterial({ color: '#5a6480', roughness: 0.4 }), steel = kit.live(root), level = sheet.group.position.y
    const letters = LINES.map(([, , , glow], i) => { const strokes = sheet.strokes.filter((s) => s.letter === i), line = pen(strokes, 0.02), mat = new T.MeshBasicMaterial({ color: glow }); const dark = band(sheet.group, strokes, line.starts, off, { half: 0.045, round: 8 }), on = band(sheet.group, strokes, line.starts, mat, { half: 0.058, round: 8 }); dark.shown(99); for (const d of dots(strokes, 0.62)) { const p = sheet.put(d.x, d.y, -0.03); kit.rod(steel, '#3a4152', [p.x, 0.3, p.z], [p.x, p.y, p.z], 0.011) } const c = dots(strokes, 9), m = { x: c.reduce((a, d) => a + d.x, 0) / c.length, y: 0 }, halo = kit.halo(root, glow, 4.2, ...sheet.put(m.x, m.y, -0.1).toArray(), { always: true, strength: 0 }), start = line.at(0), to = sheet.put(start.x, start.y); return { line, on, mat, halo, to, glow, base: new T.Color(glow) } })
    // The jump from the wire to the sign. Trams make sparks anyway.
    const bolts = letters.map(({ to, glow }, i) => { const a = ARMS[i][0].at(-1)!, curve = new T.QuadraticBezierCurve3(V(a.x, a.y + 0.32, a.z), V(lerp(a.x, to.x, 0.5), 2.7, lerp(a.z, to.z, 0.4)), to), m = new T.Mesh(new T.TubeGeometry(curve, 60, 0.034, 6), new T.MeshBasicMaterial({ color: glow })); m.userData.keep = m.userData.ghost = true; m.frustumCulled = false; root.add(m); return m })

    // ---------- the man with the flag, on his box in the middle of the bridge ----------
    const deck = ways.way('tave').dots.reduce((b, p) => (Math.abs(p.z - Z) < Math.abs(b.z - Z) ? p : b)).y, box = kit.group(root, X, deck, Z); kit.box(box, PLANK, 0.17, 0.09, 0.15); kit.box(box, '#8a6238', 0.175, 0.012, 0.155, 0, 0.045, 0)
    const man = cast(stage, root, '#22406e', { trousers: '#22406e', hat: '#1d2c4a', hair: '#c9c5bd' }, 0.56), stick = kit.live(man.arms[1], 0.02, -0.18, 0), flag = kit.live(man.arms[0], -0.02, -0.18, 0); kit.ball(man.g, '#dcd8d0', 0.05, 0, 0.385, 0.066, 0.016, 0.02); kit.rod(stick, '#fdfdf6', [0, 0.02, 0], [0, -0.2, 0], 0.01); kit.rod(flag, PLANK, [0, 0.04, 0], [0, -0.16, 0], 0.01); kit.cut(flag, '#e2452f', [[0, -0.16], [0.13, -0.16], [0.13, -0.05], [0, -0.05]], 0.008); for (let i = 0; i < 4; i++) kit.ball(man.g, '#e8b440', 0.011, 0, 0.17 + i * 0.045, 0.098 - i * 0.006); for (const a of man.arms) kit.ball(a, '#ffffff', 0.036, 0, -0.185, 0)
    const spotlight = kit.halo(root, '#ffdf9a', 1.1, X, deck + 0.2, Z - 0.35, { always: true, strength: 0 })
    const spots = [...Array.from({ length: 11 }, (_, i) => [-3.92 + i * 0.16, 3.17 + 0.09 * (i % 2)]), ...Array.from({ length: 7 }, (_, i) => [-4.7 + 0.02 * i, 3.25 + i * 0.17])].map(([x, z]) => V(x, Math.max(floor(x, z), 0.31) + 0.01, z)), folk = townsfolk(kit, root, spots.length, 0.36), look = spots.map((p) => Math.atan2(X - p.x, Z - p.z))

    const TUNE = [62, 67, 71, 74, 76, 74, 69, 67], PEAL = [0, 2, 3, 2, 4, 3, 2, 1, 0, 2, 3, 4, 7, 6, 5, 7], BELLS = [67, 69, 71, 74, 76, 78, 79, 83], q = new T.Quaternion()
    const ring = (n: number, vol = 0.09, twice = false) => sound.pluck(n, { ...instruments.tram, again: twice ? 0.085 : undefined, waves: instruments.tram.waves.map(([a, b, c, d]) => [a, b, c, (d ?? 0.4) * 2.2]) }, { vol })
    /** When each of them rings: cross, solo, with its letter, and all together. */
    const rings = trams.map((_, i) => [0.5 + i * 0.13, 1.15 + ((i * 5) % 8) * 0.1, 1.95 + ((i * 3) % 8) * 0.07, SOLO + i * S1, TUTTI + i * S2, ...PEAL.flatMap((k, n) => (k === i ? [SONG + n * S3] : [])), LAST]), last = (i: number, t: number) => { let a = -9; for (const r of rings[i]) if (r <= t && r > a) a = r; return a }
    const view: [number, number, number] = [0.02, 0.9, -0.75], near: [number, number, number] = [X + 0.12, 0.42, Z + 0.1], close: [number, number, number] = [X + 0.02, 0.5, Z + 0.1]
    return {
      seconds: END,
      cues: [
        ...trams.flatMap((_, i) => rings[i].slice(0, 3).map((at, k): Cue => [at, () => ring([61, 66, 70, 63, 68, 73, 60, 65][(i + k * 3) % 8], 0.05, true)])), [STOP - 0.5, () => sound.hiss({ from: 3800, to: 2600, dur: 0.55, vol: 0.09 })],
        ...[0, 0.2, 0.4].map((d): Cue => [TAP + d, () => sound.note(84, { voice: 'wood', dur: 0.05, vol: 0.2 })]),
        ...TUNE.map((n, i): Cue => [SOLO + i * S1, () => ring(n)]), ...beat(SOLO, S1 * 2, 4, (i) => sound.note([43, 47, 48, 50][i], { voice: 'organ', dur: 0.7, vol: 0.04 })),
        ...TUNE.map((n, i): Cue => [TUTTI + i * S2, () => { ring(n, 0.085); ring(n + 12, 0.035); [43, 43, 47, 47, 48, 48, 50, 50].slice(i, i + 1).forEach((b) => { sound.note(b, { voice: 'organ', dur: S2 * 1.4, vol: 0.06 }); sound.note(b + 7, { voice: 'organ', dur: S2 * 1.4, vol: 0.035 }) }); sound.hiss({ from: 5200, to: 7600, dur: 0.16, vol: 0.05 }) }]),
        ...PEAL.map((k, n): Cue => [SONG + n * S3, () => ring(BELLS[k] + 0, 0.07)]), ...beat(SONG, S3 * 4, 4, (i) => [[43, 59, 62], [48, 60, 64], [50, 57, 66], [50, 60, 66]][i].forEach((n) => sound.note(n, { voice: 'organ', dur: S3 * 4, vol: 0.045 }))),
        [LAST, () => { [67, 71, 74, 79, 83].forEach((n) => ring(n, 0.055)); sound.note(43, { voice: 'organ', dur: 1.8, vol: 0.07 }) }], [HONK, () => { ring(73, 0.16, true) }], [HONK + 0.06, () => sound.glide(500, 1300, { dur: 0.18, vol: 0.07 })], [HONK + 0.75, () => ring(79, 0.05)], chord(sound, HONK + 1.1, [43, 55, 62, 67, 71, 79], { dur: 1.5, vol: 0.04 }),
      ],
      shots: [
        { at: 0, turn: -20, pitch: 42, near: 0.1, target: near }, { at: STOP, turn: -18, pitch: 40, near: 0.092, target: near }, { at: TAP + 0.5, turn: -14, pitch: 34, near: 0.067, target: close }, { at: SOLO + 8 * S1 - 0.5, turn: -6, pitch: 37, near: 0.076, target: close },
        { at: TUTTI - 0.5, turn: 0, pitch: 51, near: 0.325, target: view }, { at: LAST, turn: 0, pitch: 51, near: 0.32, target: view }, { at: BOW + 0.35, turn: -24, pitch: 30, near: 0.055, target: close }, { at: HONK + 0.5, turn: -22, pitch: 30, near: 0.055, target: close }, { at: HONK + 1.6, turn: 0, pitch: 51, near: 0.33, target: view }, { at: END, turn: 0, pitch: 50, near: 0.335, target: view },
      ],
      light: (t) => ({ night: lerp(0.42, 1, ramp(t, TAP, TUTTI - 0.6)), sky: ['#3d5f8f', '#ffb27a'], much: 0.6 * hold(t, 0, 0.6, TAP + 1, TUTTI) }),
      play(t) {
        const risen = ramp(t, TUTTI - 1.7, TUTTI - 0.5); sheet.group.position.y = level - 1.5 * (1 - risen); sheet.group.visible = steel.visible = risen > 0; steel.scale.y = Math.max(0.01, risen)
        for (const { way, set, lamp, light, beam, lane, i, from } of trams) {
          const lag = (i % 4) * 0.12, go = part(t, lag, STOP - 0.15 * (i % 3)), d = way.long - 0.17 - from * (1 - go) ** 2, since = t - last(i, t), jolt = boing(since, 0, 22, 7), up = since < 0.3 && t > TAP ? 0.07 * hop(since, 0, 0.3) : 0, stuck = 0.012 * boing(t, STOP - 0.15 * (i % 3), 16, 5)
          set.forEach(({ g }, k) => { const at = d - k * GAP; g.visible = at > 0.05; way.put(g, at, lane, 0.004 + up * (1 - k * 0.3), 0.12); g.rotation.x = 0.1 * jolt * (k % 2 ? -1 : 1); g.rotation.z += stuck * 2; g.scale.setScalar(0.93) })
          const p = set[lane < 0 ? 1 : 0].g.position; lamp.position.set(p.x, p.y + 0.21 + up, p.z); lamp.rotation.set(0, -0.28, 0.16 * jolt); const on = hold(since, -0.01, 0.01, 0.25, 0.75) * (t > TAP ? 1 : 0.25); lamp.scale.setScalar(1 + 0.45 * on); (light.material as T.SpriteMaterial).opacity = 0.85 * on; for (const b of beam) (b.material as T.SpriteMaterial).opacity = 0.3 + 0.4 * on
        }
        letters.forEach(({ line, on, mat, halo, base }, i) => {
          const at = TUTTI + i * S2, k = part(t, at + 0.16, at + 0.62), since = t - last(i, t), flash = t > SONG - 0.1 ? hold(since, -0.01, 0.02, 0.08, 0.5) : hold(t, at + 0.16, at + 0.5, at + 0.6, at + 1); on.shown(k * line.long + (k >= 1 ? 1 : 0)); mat.color.copy(base).multiplyScalar(0.82 + 0.4 * flash); (halo.material as T.SpriteMaterial).opacity = k * (0.2 + 0.34 * flash)
          const m = bolts[i], a = part(t, at, at + 0.18), b = part(t, at + 0.16, at + 0.4); m.visible = a > 0 && b < 1; const n = m.geometry.index!.count / 36; m.geometry.setDrawRange(Math.round(n * b) * 36, Math.max(0, Math.round(n * a) - Math.round(n * b)) * 36)
        })
        // He points at the one he wants to hear. They stand all around him.
        const n = t < TUTTI - 0.6 ? Math.floor((t - SOLO + 0.14) / S1) : Math.floor((t - TUTTI + 0.14) / S2), who = Math.min(7, Math.max(0, n)), aim = (k: number) => { const p = trams[k].set[0].g.position; return Math.atan2(p.x - X, p.z - Z) }, playing = t > SOLO - 0.14 && t < SONG, scare = t > HONK, jump = hop(t, HONK + 0.03, HONK + 0.5), cross = 1 - ramp(t, STOP, STOP + 0.3)
        q.setFromAxisAngle(V(0, 1, 0), playing ? aim(who) : t < STOP ? Math.sin(t * 3.4) * 2.2 : scare ? lerp(-0.35, Math.PI - 0.3, ramp(t, HONK + 0.1, HONK + 0.4)) : -0.35); const bow = hold(t, BOW, BOW + 0.35, HONK, HONK + 0.1); if (bow > 0) q.slerp(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 0.95), bow); man.g.quaternion.copy(q); man.g.rotateX(1.05 * bow); man.g.position.set(X, deck + 0.09 + 0.24 * jump, Z)
        const stroke = playing ? hold((t - (t < TUTTI - 0.6 ? SOLO : TUTTI) + 0.14) % (t < TUTTI - 0.6 ? S1 : S2), 0, 0.12, 0.2, 0.33) : 0, tap = TAP - 0.1 < t && t < TAP + 0.6 ? Math.abs(Math.sin((t - TAP + 0.1) * Math.PI / 0.2)) : 0, both = hold(t, SONG - 0.2, SONG, LAST + 0.1, LAST + 0.4), wave = Math.sin((t - SONG) * Math.PI / (S3 * 2))
        man.arms[1].rotation.set(-0.5 - 1.15 * stroke - 0.45 * tap - 1.9 * both - 0.5 * both * wave - 2.2 * jump - 1.6 * cross * (0.6 + 0.4 * Math.sin(t * 9)), 0, 0.5 * both * wave + 0.4 * jump); man.arms[0].rotation.set(-0.3 - 1.1 * tap * 0.5 - 1.9 * both + 0.5 * both * wave - 2.2 * jump - 2.3 * cross, 0, -0.5 * both * wave - 0.4 * jump - 0.5 * cross * Math.sin(t * 8)); (spotlight.material as T.SpriteMaterial).opacity = 0.5 * ramp(t, TAP, SOLO)
        spots.forEach((p, i) => { const joy = hold(t, LAST + 0.2 + 0.03 * i, LAST + 0.3 + 0.03 * i, END, END + 1); folk.put(i, p, look[i], joy, playing ? 0.03 * Math.abs(Math.sin((t - SOLO) * Math.PI / S1 + (i % 2))) : 0.05 * joy * Math.abs(Math.sin(t * 9 + i))) }); folk.send()
      },
    }
  },
})

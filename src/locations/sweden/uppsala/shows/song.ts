import * as T from 'three'
import { meaning } from '@/core/language'
import { dice, hold, hop, lerp, part, pop, ramp, smooth } from '@/engine/ease'
import { lyrics } from '@/engine/lyrics'
import { defineFinale, type Cue } from '@/engine/party'
import { V, beat, chord, crowd, mould, onLand, pen } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { ground } from '../ground'
import { cap, figure } from '../models'
import { DOME, LIBRARY, NAME, UP, along, county, people, quiet, reachOf, stray, town } from '../stage'

export const title = 'The song that every Swede knows'
const MID: [number, number] = [-1.7, 1.2], WIDE = 14, R = 0.1
/** The yaw the map opens at, on a phone and on anything wider: the words have to face the camera. */
const yaw = () => (typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8 ? 0 : 6)

export default defineFinale({
  text: 'At three o’clock on the last of April the head of the university waves a white cap from the library, and it is spring. The song is by a prince who had studied here, and was first sung in that library in 1852. Now all of Sweden sings it on the last day of school.',
  source: 'https://sv.wikipedia.org/wiki/Studentsången',

  // It is the end of a long winter. The rector waves a cap from the library, the choir on the steps begins, and line by line the land does what they sing: spring runs over it, hearts beat so that the ground shakes, students come from every village, and at “the brightening future” everybody puts on a cap. There it is, the whole name. Then a cheer, and all of it goes up in the air. Two caps come down on the cathedral.
  show(stage) {
    const { kit, root, sound, sparks } = stage, land = ground(), BEAT = 60 / 126, GO = 1.15, bar = (b: number, k = 0) => GO + ((b - 1) * 4 + k) * BEAT, WAVE = 0.35, SPRING = bar(3), HEART = bar(5), CAPS = bar(7), CHEER = bar(9), LAND = CHEER + 1.15, END = 19.8, HOME = yaw()
    const sheet = onLand(stage, NAME, (x, z) => land.floor(x, z) + 0.01, { at: MID, wide: WIDE }), line = pen(sheet.strokes, 0.02), near = reachOf(sheet.strokes, sheet.put, 0.7), city = town(stage), HILL = city.at(LIBRARY.x, 0, LIBRARY.z)
    quiet(stage, (x, z) => (Math.abs(x - MID[0]) < WIDE / 2 + 0.6 && Math.abs(z - MID[1]) < 1.9) || Math.hypot(x - HILL.x - 0.8, z - HILL.z) < 1.9)

    // ---------- the land: grey and brown, until spring comes running out of the library ----------
    const dull = { value: 0 }, front = { value: 0 }, pulse = { value: -9 }, FROM = `vec2(${HILL.x.toFixed(2)},${HILL.z.toFixed(2)})`
    const u = county(stage, 'song', { dull, front, pulse }, {
      head: `float late(vec2 p){return dull*(1.-smoothstep(-.7,.7,front-distance(p,${FROM})-1.2*nn(p*.9)));}float edge(vec2 p){float d=front-distance(p,${FROM})-1.2*nn(p*.9);return smoothstep(-.3,.2,d)*(1.-smoothstep(.2,1.6,d))*dull;}float thud(vec2 p){float d=distance(p,${FROM})-pulse;return smoothstep(-1.3,0.,d)*(1.-smoothstep(0.,.25,d))*step(0.,pulse);}`,
      ground: 'float s=late(w.xz),n=nn(w.xz*2.2);c=mix(c,mix(vec3(.30,.25,.16),vec3(.80,.84,.88),smoothstep(.66,.74,n)),s*.88);c=mix(c,vec3(.45,.82,.16),edge(w.xz)*.75);float f=hh(floor(w.xz*9.)),o=length(fract(w.xz*9.)-.5);if(f>.8&&o<.3&&up>.8&&c.g>c.b*1.25)c=mix(c,f>.94?vec3(.95,.45,.6):f>.87?vec3(1.,.85,.2):vec3(1.),(1.-s)*dull*.95);c*=1.+.5*thud(w.xz);',
      thing: 'float s=late(w.xz);if(vKind>.5&&c.g>c.r*.95&&c.g>c.b*1.25)c=mix(c,vec3(.34,.29,.23)*(.7+.6*hh(floor(w.xz*3.))),s*.85);if(c.g>c.r*.95&&c.g>c.b*1.25)c=mix(c,vec3(.97,.80,.86),(1.-s)*dull*step(.72,hh(floor(w.xz*1.7)))*.8);c=mix(c,vec3(.55,.9,.25),edge(w.xz)*.45);c*=1.+.4*thud(w.xz);',
      water: 'float s=late(w.xz);c=mix(c,vec3(.56,.66,.72),s*.6);c*=1.+.35*thud(w.xz);',
    }, (x, z) => (Math.min(near(x, z), near(x, z - 0.25)) < 0.46 ? SPRING + 0.6 + 1.2 * dice(x, z) : -1))

    // ---------- the rector on the balcony, the choir on the steps, and everybody in the street ----------
    const SMALL = 0.4, rector = doll(kit, root, '#23262d', { hair: '#d8d4cc' }), arms = [-1, 1].map((s) => limb(kit, rector, '#23262d', s)); rector.scale.setScalar(SMALL * 1.05); { const c = kit.ring(rector, '#e2b04a', 0.075, 0.009, 0, 0.29, 0.055); c.rotation.x = -0.35; c.scale.z = 0.6 }
    const BALCONY = city.at(LIBRARY.x + 0.285 * LIBRARY.size, LIBRARY.y + 0.24 * LIBRARY.size, LIBRARY.z)
    const choir = crowd(root, mould((g) => figure(kit, g, 0, 0, 0, 2, { white: true, coat: '#20232b' })), 14), singers = Array.from({ length: 14 }, (_, i) => city.at(-0.44 + 0.11 * (i % 2), 0.045, LIBRARY.z + ((i >> 1) - 3) * 0.105 + 0.05 * (i % 2))); choir.mesh.castShadow = true
    const street = Array.from({ length: 76 }, (_, i) => city.at(-0.08 + 0.115 * Math.floor(i / 11) + 0.03 * stray(i, 1), 0.04, LIBRARY.z + ((i % 11) - 5) * 0.105 + 0.03 * stray(i, 2)))

    // ---------- and everybody else, from every village, two and two along the letters ----------
    const spots = along(sheet.strokes, line.starts, 0.2 / sheet.size).flatMap((d) => [-1, 1].map((s) => sheet.put(d.x - Math.sin(d.turn) * 0.042 * s, d.y + Math.cos(d.turn) * 0.042 * s))), homes = land.homes, N = spots.length
    const walks = spots.map((to, i) => {
      const loose = V(to.x + 0.75 * stray(i, 5), 0, to.z + 0.6 * stray(i, 6)); loose.y = land.floor(loose.x, loose.z)
      const h = homes.reduce((a, b, k) => { const d = Math.hypot(b.x - to.x, b.z - to.z) + 3.5 * dice(i, k); return d < a.d ? { d, b } : a }, { d: 1e9, b: homes[0] }).b, far = Math.min(1, 4.6 / Math.hypot(h.x - loose.x, h.z - loose.z)), from = V(lerp(loose.x, h.x, far), 0, lerp(loose.z, h.z, far)), road = Array.from({ length: 9 }, (_, k) => { const x = lerp(from.x, loose.x, k / 8), z = lerp(from.z, loose.z, k / 8); return V(x, land.floor(x, z), z) })
      const start = SPRING + 0.9 + 1.6 * dice(i, 7); return { to, loose, road, start, there: Math.min(CAPS - 0.5, start + 3.2 + 0.8 * dice(i, 8)), face: Math.atan2(loose.x - from.x, loose.z - from.z) }
    })
    const crew = people(kit, root, N + street.length), caps = crowd(root, mould((g) => cap(kit, g, R)), N + street.length + 1 + 2); caps.mesh.castShadow = true
    // Two that went a bit too high.
    const SPIRES = [-1, 1].map((s) => city.at(DOME.x - 0.4 * DOME.size, DOME.y + 1.1 * DOME.size, DOME.z + s * 0.135 * DOME.size))

    const STREET: [number, number, number] = [HILL.x + 0.42, HILL.y + 0.16, HILL.z], ALL: [number, number, number] = [MID[0] + 0.1, 0.2, MID[1] + 1.5], OVER: [number, number, number] = [-1.2, 0.2, 2.2]
    const look = { start: { turn: 66, pitch: 24, near: 0.066, target: STREET }, spring: { turn: 4, pitch: 46, near: 0.52, target: OVER }, heart: { turn: -6, pitch: 43, near: 0.36, target: ALL }, name: { turn: -6, pitch: 49, near: 0.43, target: ALL } }
    const say = (l: keyof typeof look, words: string, en: string, from: number, to: number, ground: number) => { const { turn, pitch, near, target: [x, y, z] } = look[l]; return { words, means: meaning('sv', { en }), from: bar(from) - 0.1, to, yaw: HOME + turn, pitch, near: l === 'start' ? near : near * 0.98, high: near * 1.15, target: [x, y - ground, z] as [number, number, number] } }
    const close = lyrics(stage, [say('start', 'Sjungom studentens| lyckliga dag', 'Let us sing| of the student’s happy day', 1, SPRING - 0.15, HILL.y + 0.34)]), wide = lyrics(stage, [{ ...say('spring', 'låtom oss fröjdas| i ungdomens vår', 'let us be glad| in the spring of our youth', 3, HEART - 0.1, 0.9), from: SPRING + 0.75 }, say('heart', 'Än klappar hjärtat| med friska slag', 'The heart is beating| strong and well', 5, CAPS - 0.1, 0.9), say('name', 'och den ljusnande| framtid är vår', 'and the brightening| future is ours', 7, CHEER - 0.1, 0.9), { ...say('name', 'Hurra', 'Hurrah', 9, END - 0.6, 0.9), from: bar(8, 3.5) }])

    // Prince Gustaf's tune, note for note: the first eight bars, and the cheer from the end. The bass is ours.
    const TUNE = ['71 67:.75 69:.25 71 72', '71 69:.75 69:.25 71 r', '74 71:.75 72:.25 74 79:.75 76:.25', '74 67:.75 72:.25 71 69', '71 67:.75 69:.25 71 72:.75 72:.25', '71 69 67 r', '79 79 78 76:.75 76:.25', '74 73:.75 73:.25 74'], BASS: [number, number, number][] = [[1, 0, 43], [1, 2, 47], [2, 0, 50], [2, 1, 50], [2, 2, 43], [3, 0, 43], [3, 2, 47], [4, 0, 43], [4, 2, 47], [4, 3, 50], [5, 0, 43], [5, 2, 47], [6, 0, 50], [6, 1, 50], [6, 2, 43], [7, 0, 43], [7, 1, 47], [7, 2, 50], [7, 3, 52], [8, 0, 50], [8, 1, 45], [8, 2, 50]]
    const p = V(), q = new T.Quaternion(), e = new T.Euler(), v = V(), hand = V()
    /** How high the whole crowd hops, on the beat. */
    const jump = (t: number, i: number) => { const k = (t - GO) / BEAT, loud = 0.35 * hold(t, GO, GO + 0.3, HEART - 0.1, HEART) + hold(t, HEART - 0.1, HEART, CAPS - 0.3, CAPS) + 0.45 * hold(t, CAPS + 0.5, CAPS + 0.7, CHEER, CHEER + 0.2) + hold(t, CHEER, CHEER + 0.1, END, END + 1); return 0.11 * loud * Math.abs(Math.sin(Math.PI * (k + 0.06 * stray(i, 9)))) }
    return {
      seconds: END,
      cues: [
        ...beat(0.12, 0.3, 3, () => sound.note(79, { voice: 'bell', dur: 0.9, vol: 0.1 })),
        ...TUNE.flatMap((s, i): Cue[] => [[bar(i + 1), () => { const score = s.split(' ').map((n) => (n.includes(':') ? n : `${n}:1`)), down = score.map((n) => n.replace(/^\d+/, (m) => `${+m - 12}`)).join(' '), loud = i < 2 ? 0.7 : i < 6 ? 0.85 : 1.1; sound.tune(score.join(' '), { bpm: 126, voice: 'organ', vol: 0.085 * loud }); sound.tune(down, { bpm: 126, voice: 'brass', vol: 0.06 * loud }) }]]),
        ...BASS.map(([b, k, n]): Cue => [bar(b, k), () => sound.note(n - 12, { voice: 'organ', dur: 0.42, vol: 0.07 })]),
        // Drums: the heart.
        ...beat(HEART, BEAT, 8, (i) => { sound.note(33, { voice: 'wood', dur: 0.14, vol: 0.34 }); if (i % 2) sound.note(31, { voice: 'wood', dur: 0.1, vol: 0.2, delay: 0.13 }) }), [SPRING, () => sound.hiss({ from: 400, to: 2600, dur: 2.4, vol: 0.09 })], ...beat(SPRING + 0.3, 0.19, 12, (i) => sound.glide(2300 + 500 * (i % 3), 3100, { dur: 0.07, vol: 0.022 })), [CAPS, () => { sound.hiss({ from: 900, to: 260, dur: 0.2, vol: 0.22 }); sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.3 }) }],
        [bar(8, 3.5), () => sound.tune('79:.5 79:1.5', { bpm: 126, voice: 'brass', vol: 0.11 })], chord(sound, CHEER, [43, 55, 59, 62, 67, 71, 79], { dur: 1.7, vol: 0.05 }), [CHEER, () => { sound.hiss({ from: 600, to: 2400, dur: 0.9, vol: 0.18 }); for (let i = 0; i < 5; i++) sparks.burst(sheet.put(-2.5 + i * 1.25, 0, 0.3), { n: 16, colors: ['#1267a8', '#fbcb16', '#ffffff'], up: 2.4, speed: 1.2, size: 0.06 }) }],
        [LAND, () => { sound.hiss({ from: 900, to: 260, dur: 0.2, vol: 0.2 }); sound.note(43, { voice: 'wood', dur: 0.2, vol: 0.3 }) }], ...[0.45, 0.8].map((d, i): Cue => [LAND + d, () => sound.note(86 + i * 5, { voice: 'bell', dur: 0.8, vol: 0.13 })]), chord(sound, LAND + 0.9, [43, 55, 59, 62, 67], { dur: 1.1 }),
      ],
      shots: [
        { at: 0, ...look.start, near: 0.08 }, { at: GO, ...look.start }, { at: SPRING - 0.5, ...look.start, turn: 58 }, { at: SPRING + 1, ...look.spring }, { at: HEART - 0.5, ...look.spring, turn: 0 }, { at: HEART + 0.8, ...look.heart }, { at: CAPS - 1, ...look.heart }, { at: CAPS + 0.1, ...look.name }, { at: END, ...look.name },
      ],
      light: (t) => { const k = ramp(t, SPRING, SPRING + 1.6), glow = ramp(t, CAPS, CAPS + 1); return { night: 0, sky: glow > 0.02 ? ['#5fb0f2', '#fff3cf'] : k > 0.5 ? ['#6fa9e6', '#f3ead6'] : ['#93a3b3', '#cfd3d2'], sun: k > 0.5 ? '#fff0c4' : '#dfe6ec', much: 0.9 * hold(t, 0, 0.5, END - 0.8, END) } },
      play(t) {
        city.rise(t); u.clock.value = t; const beatNow = (t - HEART) / BEAT
        dull.value = hold(t, 0, 0.35, END - 0.5, END); front.value = 27 * part(t, SPRING - 0.1, SPRING + 2.6) ** 1.3; pulse.value = t > HEART && t < CAPS + 0.2 ? 15 * (beatNow % 2) * 0.5 : -9
        close.at(t, HILL.y + 0.34); wide.at(t, 0.9)

        const swing = hold(t, WAVE, WAVE + 0.2, SPRING + 1, SPRING + 1.4), yes = hold(t, CHEER - 0.2, CHEER, END, END + 1); rector.position.copy(BALCONY); rector.position.y += 0.5 * jump(t, 1); rector.rotation.set(0, Math.PI / 2, 0)
        arms[1].rotation.set(-2.9 * Math.max(swing, yes) - 0.3, 0, 0.45 * swing * Math.sin((t - GO) * Math.PI / BEAT)); arms[0].rotation.set(-0.3 - 1.2 * swing * (0.5 + 0.5 * Math.sin((t - GO) * Math.PI / BEAT)) - 2.3 * yes, 0, 0)
        hand.set(0.02, -0.22, 0).applyEuler(arms[1].rotation).add(p.set(0.085, 0.325, 0)).multiplyScalar(rector.scale.x).applyAxisAngle(UP, Math.PI / 2).add(rector.position); caps.put(N + street.length, hand, q.setFromEuler(e.set(0, Math.PI / 2, 0.4 * swing * Math.sin((t - GO) * Math.PI / BEAT))), 0.62)
        singers.forEach((s, i) => choir.put(i, p.copy(s).setY(s.y + 0.3 * jump(t, i)), q.setFromAxisAngle(UP, Math.PI / 2), SMALL)); choir.send()

        // A cap comes up from the hand to the head, and at the cheer it goes up in the air.
        const wear = (i: number, at: T.Vector3, turn: number, size: number, on: number, fit: number, shown: number, high: number) => {
          const k = pop(part(t, on, on + 0.28)), up = hop(t, CHEER + 0.05 * dice(i, 11), LAND - 0.06 * dice(i, 12)), air = part(t, CHEER, LAND)
          v.set(0.16 * size * (1 - k), lerp(0.2, 0.475, k) * size + high * up, lerp(0.1, 0, k) * size).applyAxisAngle(UP, turn); p.copy(at).add(v); q.setFromEuler(e.set(0.45 * hop(air, 0, 1) * Math.sin(air * 9 + i), turn + Math.PI * 4 * smooth(air) * (i % 2 ? 1 : -1), lerp(1.2, 0, Math.min(1, k)), 'YXZ')); caps.put(i, p, q, fit * shown)
        }
        street.forEach((s, i) => { const on = WAVE + 0.35 + 0.25 * dice(i, 3); p.copy(s).setY(s.y + jump(t, i)); const at = p.clone(); crew.put(N + i, at, -Math.PI / 2, SMALL, t > CHEER - 0.1 || (t > WAVE && t < on + 0.25)); wear(N + i, at, -Math.PI / 2, SMALL, on, (0.094 * SMALL) / R, 1, 0.35) })
        walks.forEach(({ to, loose, road, start, there, face }, i) => {
          const k = part(t, start, there) * 8, j = Math.min(7, Math.floor(k)), take = ramp(t, CAPS - 0.34, CAPS), shown = Math.min(1, part(t, start, start + 0.25) * 1.2), big = 0.68
          const at = road[j].clone().lerp(road[j + 1], k - j); if (t > there) at.copy(loose); at.lerp(to, take); at.y += 0.3 * hop(take, 0, 1) + (t < there ? 0.05 * Math.abs(Math.sin(t * 11 + i)) : jump(t, i))
          crew.put(i, at, lerp(t < there ? face : 0.5 * stray(i, 3), 0.1 * stray(i, 3), take), big * shown, t > CHEER - 0.1 || (t > CAPS - 0.34 && t < CAPS + 0.1)); wear(i, at, 0.1 * stray(i, 3) * take, big, CAPS - 0.28, lerp(0.66, 1.06, ramp(t, CAPS - 0.2, CAPS + 0.1)), shown, 1.15)
        }); crew.send()
        SPIRES.forEach((s, i) => { const on = LAND + 0.45 + i * 0.35, k = part(t, CHEER + 0.15, on), w = hop(t, on, on + 0.5); p.set(lerp(MID[0] + 3, s.x, k), 0, lerp(MID[1] + 1, s.z, k)); p.y = lerp(1, s.y - 0.06, k) + 3.4 * hop(k, 0, 1); caps.put(N + street.length + 1 + i, p, q.setFromEuler(e.set(k < 1 ? k * 12 : 0.12 + 0.2 * w * Math.sin(t * 24), 0.3, k < 1 ? k * 3 : (i ? -1 : 1) * 0.14)), t > CHEER + 0.15 ? 1.4 : 0) }); caps.send()
      },
    }
  },
})

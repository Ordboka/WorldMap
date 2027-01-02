// The screen side of things: renderer, light, sky, camera, taps and labels.
import * as T from 'three'
import { countryName, ownName } from '@/core/language'
import type { SceneDef } from '@/core/types'
import { arrange, offset, type Box } from './labels'
import { gesture, slip, twist, type Finger } from './fingers'
import { TAU, dice, lerp, part, ramp, smooth } from './ease'
import { paint } from './bake'
import { clock } from './kit'
import { local } from '@/core/voyage'
import type { Journey } from './journey'
import type { Finale, Light } from './party'
import { DETAIL, Pace } from './pace'
import { first, sortBig } from './pick'
import { sound } from './sound'
import { clearest, parts, type Angle, type Plan } from './view'
import { walkAt, wholeTurns, type Running, type Show, type World } from './world'

/** Milliseconds until a new place has come into view: longer than any arrival. */
const SETTLED = 2600
const DAY = { sky: ['#4f9fd8', '#dff1f2'], sun: '#fff0d2', sunPower: 3.1, sky2: '#d5ebff', ground: '#cdb795', fill: 1.9 }
const NIGHT = { sky: ['#0b1030', '#34406f'], sun: '#a9c0ff', sunPower: 1.25, sky2: '#7f93dd', ground: '#4b4468', fill: 1.75 }
/** How near the camera may come: to the middle of the picture, and to whatever is under the finger. `FAR` is further than anything. */
const CLOSEST = 3, TOUCH = 1.5, FAR = 260
/** A second tap within this many milliseconds and pixels makes it a double tap. A finger wobbles more than a mouse before it means to drag. */
const AGAIN = 300, NEARBY = 40, WOBBLE = { mouse: 7, touch: 12 }
/** How far the map tilts where there is something in the rock under it. Elsewhere it stops while the ground can still be seen. */
const BELOW = -14
/** Tilted lower than this you are looking at the rock, and the names of what stands on top are in the way. */
const LEVEL = 3
const calm = matchMedia('(prefers-reduced-motion: reduce)')

export interface StageEvents {
  /** `ride` is the ship or train in its story that can be boarded, if there is one. */
  secret(run: Running, ride?: T.Object3D): void
  /** Somebody tapped a ship or a train that can be boarded. */
  ride(what: T.Object3D): void
  /** What it is called, if it can be boarded from here. */
  rides(what: T.Object3D): string | undefined
  refused(message: string): void
  door(path: string): void
  sight(id: string, ride?: T.Object3D): void
  /** A sight with a song of its own plays that first. Says whether it has one. */
  sing(id: string): boolean
  /** Has the visitor had the show of this place? */
  won(): boolean
  /** Has the visitor read about this sight? */
  read(id: string): boolean
  /** How many pixels at the bottom of the screen are behind a card. */
  covered(): number
  /** Everything that lies on top of the map right now: the list, the buttons, a message. Labels go around it. */
  panels(): Box[]
  /** Where the compass needle points: degrees clockwise from straight up. */
  compass(degrees: number): void
  /** Is the Wanderbook open on top of the map? */
  behind(): boolean
  /** How far along the place behind a door is: from 0 to 1 for its ring, and in words when hovered. */
  score(path: string): { part: number; long: string }
  /** The coat of arms or the flag on a door's sign, if the place has one. */
  arms(path: string): string | undefined
  /** The flag of the country a place is in. */
  flag(path: string): string | undefined
  /** For a place next door that lies in another country: what that country is called, and its flag. */
  abroad(path: string): { name: string; flag?: string } | undefined
  /** A sign with a shape of its own, as SVG. The continents have one. */
  sign(id: string): string | undefined
}

export class Stage {
  readonly renderer: T.WebGLRenderer
  readonly camera = new T.PerspectiveCamera(32, 1, 0.5, 260)
  readonly scene = new T.Scene()
  world?: World
  dark = false
  private night = 0
  private sun = new T.DirectionalLight()
  private fill = new T.HemisphereLight()
  private back: T.ShaderMaterial
  private stars: T.Points<T.BufferGeometry, T.PointsMaterial>
  private clouds = new T.Group()
  private sky = { day: DAY.sky, night: NIGHT.sky }
  private last = 0
  /** Pixels on the left behind a panel. `margin` is where it is heading, `shift` is where it is. */
  private margin = 0
  private shift = 0
  private panels: Box[] = []
  private north = 0
  private ray = new T.Raycaster()
  private tags: Tag[] = []
  private ticks = 0
  /** The radius of the world, if this is a globe. Then the camera only goes around it, and zooming never leaves the middle. */
  private globe = 0
  /** The name of the country under the mouse, in the language of the visitor. */
  private tip = Object.assign(document.createElement('div'), { className: 'tip', hidden: true })
  private tipUntil = 0
  /** Names that lead nowhere (yet). */
  private stills: { el: HTMLElement; at: T.Vector3 }[] = []

  // The camera circles `target`. `goal` is where it is heading; `eye` is where it is.
  private goal = { yaw: 0, pitch: 35, dist: 34, target: new T.Vector3() }
  private eye = { yaw: 0, pitch: 35, dist: 34, target: new T.Vector3() }
  private nearer = 1
  private grip = 0
  /** A tap that may still turn out to be the first half of a double tap. */
  private waiting: { x: number; y: number; timer: ReturnType<typeof setTimeout> } | null = null
  private home = { yaw: 0, pitch: 35, dist: 34, target: new T.Vector3() }
  /** A closer look at something, for as long as `on()` says. Then the camera goes back to `from`, unless the visitor zoomed or panned meanwhile.
   *  `plan` is what there is to see, until an angle is chosen from which nothing is in the way. */
  private visit: { spot(v: T.Vector3): void; closer: number; on(): boolean; plan?: Plan; walk?: { run: Plan; yaw: number; closer: number }; seated?: boolean; from: View } | null = null
  private reading: string | null = null
  /** Called when the show for a complete place is over, or skipped. */
  private partyOver: (() => void) | null = null
  private eve = 0 // how dark it was when the show began
  /** On board: how the visitor has turned and zoomed, compared with where the ship's camera would be. */
  private aboard: { yaw: number; pitch: number; near: number; eve: number; since: number } | null = null
  private dive: { at: T.Vector3; done: () => void; since: number } | null = null
  private pace = new Pace()
  /** What is on the canvas is out of date, even if nothing moves. */
  private stale = true

  constructor(private canvas: HTMLCanvasElement, private labels: HTMLElement, private on: StageEvents) {
    this.renderer = new T.WebGLRenderer({ canvas, antialias: true })
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV // asking makes the page wait for the graphics card
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, DETAIL[0].sharp))
    this.renderer.toneMapping = T.NeutralToneMapping
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap

    this.sun.castShadow = true
    // Names were measured in a stand-in font if theirs was still on its way.
    document.fonts.addEventListener('loadingdone', () => { for (const tag of this.tags) if (!tag.sight) tag.w = 0 })
    this.sun.position.set(-14, 26, 12)
    this.sun.shadow.mapSize.setScalar(DETAIL[0].shadow)
    Object.assign(this.sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 70 })
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 0.03
    this.scene.add(this.sun, this.fill)

    this.back = new T.ShaderMaterial({
      depthTest: true, depthWrite: false,
      uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: 'varying vec2 v;uniform vec3 a,b;void main(){float d=distance(v,vec2(.5,.35));gl_FragColor=vec4(mix(b,a,smoothstep(.1,.95,v.y*.65+d*.5)),1.);\n#include <colorspace_fragment>\n}',
    })
    const quad = new T.Mesh(new T.PlaneGeometry(2, 2), this.back)
    quad.frustumCulled = false
    // Fill untouched pixels after opaque geometry, before transparent objects.
    quad.renderOrder = 10000
    this.scene.add(quad)

    const dots: number[] = []
    for (let i = 0; i < 900; i++) { const y = dice(i, 1) * 2 - 1, a = dice(i, 2) * TAU, r = Math.sqrt(1 - y * y); dots.push(Math.cos(a) * r * 120, y * 120, Math.sin(a) * r * 120) }
    this.stars = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(dots, 3)), new T.PointsMaterial({ color: '#fff3d4', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false }))
    this.scene.add(this.stars, this.clouds)
    const puff = new T.IcosahedronGeometry(1, 2), white = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1 })
    for (let i = 0; i < 11; i++) {
      // Batch each bank separately so off-screen clouds can still be culled.
      const g = new T.InstancedMesh(puff, white, 8), a = (i / 11) * TAU, r = 19 + 9 * dice(i, 5)
      g.position.set(Math.cos(a) * r, -7 - 7 * dice(i, 6), Math.sin(a) * r)
      for (let k = 0; k < g.count; k++) {
        const s = 1.7 - Math.abs(k - 3.5) * 0.3
        g.setMatrixAt(k, new T.Matrix4().makeScale(s, s * 0.6, s).setPosition((k - 3.5) * 0.8, 0.5 * dice(k, i), 2.2 * (dice(i, k) - 0.5)))
      }
      g.rotation.y = -a + Math.PI / 2
      this.clouds.add(g)
    }

    // The graphics card can get the paint ready while the first place is still on its way.
    const pots = [paint, new T.MeshStandardMaterial(), new T.MeshBasicMaterial()].map((m) => new T.Mesh(puff, m))
    this.scene.add(...pots)
    this.renderer.compile(this.scene, this.camera)
    this.scene.remove(...pots)

    this.controls()
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement!)
    this.resize()
    this.renderer.setAnimationLoop((now) => this.tick(now))
  }

  detach() {
    if (this.world) this.scene.remove(this.world.root)
    this.world = undefined
    this.tags = []
    this.labels.replaceChildren(this.tip)
  }
  show(world: World, { view = {}, sky = {}, north = 0, outside, globe = 0 }: Omit<SceneDef, 'build'> = {}) {
    this.globe = globe
    this.unwait()
    const previousDetail = this.pace.level
    this.pace.again(true)
    if (this.pace.level !== previousDetail) this.detail()
    this.stale = true
    this.clouds.visible = !globe // they float below an island. Here there is no below.
    this.north = north
    this.endParty()
    this.aboard = null
    document.body.classList.remove('aboard')
    // The caller owns the detached world until the whole transition succeeds.
    if (this.world) this.scene.remove(this.world.root)
    this.world = world
    this.visit = this.dive = null
    // Shadows and clouds make room for big islands.
    const reach = Math.max(20, world.kit.land.reach + 1), box = this.sun.shadow.camera
    Object.assign(box, { left: -reach, right: reach, top: reach, bottom: -reach, far: 50 + reach })
    box.updateProjectionMatrix()
    this.sun.position.set(-14, 26, 12).multiplyScalar(reach / 20)
    this.clouds.scale.setScalar(Math.max(1, reach / 20))
    this.sky = { day: sky.day ?? DAY.sky, night: sky.night ?? NIGHT.sky }
    this.scene.add(world.root)
    world.root.updateMatrixWorld(true)
    this.renderer.compile(this.scene, this.camera) // all at once, and not each when its turn comes
    if (this.camera.aspect < 0.8) view = { ...view, ...view.portrait }
    // With grey land around it a place is seen from a little further off. Its close-ups are not.
    const back = outside ? 1 + ((outside.wide ?? 1.27) - 1) * 0.65 : 1
    this.nearer = 1 / back
    this.home = { yaw: view.yaw ?? 0, pitch: view.pitch ?? 36, dist: (view.distance ?? 36) * back * this.fit(), target: new T.Vector3(...(view.target ?? [0, 0, 0])) }
    this.goal = { ...this.home, target: this.home.target.clone() }
    this.eye = { ...this.home, dist: this.home.dist * (calm.matches ? 1 : 1.35), yaw: this.home.yaw - (calm.matches ? 0 : globe ? 80 : 25), target: this.home.target.clone() }
    this.reading = null
    this.labels.replaceChildren(this.tip)
    this.tell()
    this.tags = world.doors.map((d) => {
      const el = document.createElement('button')
      el.className = 'tag'
      el.dataset.country = d.path.split('/')[0] // every country can have signs of its own
      el.innerHTML = '<i class="ring"></i><b><span></span></b>'
      const { text, lang } = ownName(d.info), name = el.querySelector('span')!
      name.textContent = text
      if (lang) name.lang = lang
      if (d.info.code) {
        el.setAttribute('aria-label', d.info.name)
        el.onpointermove = (e) => { if (e.pointerType === 'mouse') this.tell(d.info.name, e.clientX, e.clientY) }
        el.onpointerleave = () => this.tell()
      }
      const own = this.on.sign(d.path)
      if (own) { el.classList.add('own'); el.setAttribute('aria-label', d.info.name); el.querySelector('b')!.innerHTML = own }
      const src = this.on.arms(d.path)
      if (src) {
        el.classList.add('armed')
        const arms = Object.assign(new Image(), { src, alt: '', onload: () => { for (const tag of this.tags) if (tag.el === el) tag.w = 0 } })
        el.querySelector('b')!.prepend(arms)
      }
      el.onclick = () => this.on.door(d.path)
      this.labels.append(el)
      const flat = d.info.kind === 'country'
      el.classList.toggle('flat', flat)
      return { el, at: d.group.position.clone().add(new T.Vector3(0, flat ? 0 : d.top + 0.25, 0)), w: 0, side: 0, flat }
    })
    for (const s of world.sights) {
      const el = document.createElement('button')
      el.className = 'pin'
      el.setAttribute('aria-label', `About ${s.info.name}`)
      el.dataset.name = s.info.name
      if (s.info.sign) el.style.setProperty('--picture', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='${s.info.sign}'/></svg>`)}")`)
      el.onclick = () => this.study(s.id)
      this.labels.append(el)
      this.tags.push({ el, at: s.at.clone().add(new T.Vector3(0, 0.2, 0)), on: s.on, sight: s.id, reward: 'wait' in s.info, w: 28, side: 0 })
    }
    this.stills = world.labels.map(({ id, at }) => {
      const el = document.createElement('div')
      el.className = 'still'
      el.innerHTML = this.on.sign(id) ?? ''
      this.labels.append(el)
      return { el, at }
    })
    for (const n of world.neighbours) {
      const el = document.createElement('button')
      el.className = 'way'
      el.textContent = ownName(n.info).text
      const abroad = this.on.abroad(n.path)
      el.setAttribute('aria-label', `Go to ${n.info.name}${abroad && abroad.name !== n.info.name ? `, ${abroad.name}` : ''}`)
      if (abroad?.flag) el.prepend(Object.assign(new Image(), { src: abroad.flag, alt: '', onload: () => { for (const tag of this.tags) if (tag.el === el) tag.w = 0 } }))
      el.onclick = () => this.on.door(n.path)
      this.labels.append(el)
      this.tags.push({ el, at: n.spots[0], spots: n.spots, next: n.path, w: 0, side: 0 })
    }
    this.ticks = 0
    this.scores()
    // Clicks and close-ups need everything sorted. If nobody clicks, that can wait until the place has come into view, a bit at a time.
    const later = [() => void parts(world), ...sortBig(world.root)], next = () => { if (this.world === world && later.length) { later.shift()!(); setTimeout(next, 30) } }
    setTimeout(next, SETTLED)
  }
  scores() {
    if (this.world) this.world.won = this.on.won()
    this.world?.doors.forEach((d, i) => {
      const { part, long } = this.on.score(d.path), el = this.tags[i].el, ring = el.querySelector('i')!
      ring.style.setProperty('--part', String(part))
      ring.classList.toggle('complete', part === 1)
      el.title = long
      d.awake?.set(part === 1, this.on.flag(d.path))
    })
    for (const { el, next } of this.tags) if (next) el.title = this.on.score(next).long
    for (const { el, sight, reward } of this.tags) if (sight) { el.classList.toggle('read', this.on.read(sight)); if (reward) el.style.display = this.world!.won ? '' : 'none' }
  }
  /** Everything here is found: the big show. `done` is called when it has ended, also when it is skipped. */
  celebrate(finale: Finale | undefined, done: () => void) {
    const world = this.world
    if (!world) return
    this.endParty()
    world.rest()
    this.visit = this.dive = null
    this.reading = null
    const party = world.celebrate(finale)
    this.partyOver = done
    this.eve = this.night
    this.direct()
    party.start()
  }
  /** Also skips what is left of it. */
  endParty() {
    const done = this.partyOver
    if (!done) return
    this.partyOver = null
    if (!this.world!.party!.over) { sound.stop(); this.world!.party!.stop(); this.world!.rest() }
    this.recentre()
    this.eye.yaw -= Math.round((this.eye.yaw - this.goal.yaw) / 360) * 360 // no unwinding after a walk around the island
    done()
  }
  /** The camera for a show: low, with half the picture for the sky. Drag, and it is yours. */
  private direct() {
    const party = this.world!.party!, { screen, shot } = party, reach = Math.max(8, this.world!.kit.land.reach), fit = this.fit(0)
    const dist = Math.max((this.home.dist / this.fit()) * fit, reach * 2.5 * fit), half = dist * Math.tan((this.camera.fov / 2) * T.MathUtils.DEG2RAD), up = Math.min(half * 0.5, reach * 0.5)
    screen.yaw = this.eye.yaw * T.MathUtils.DEG2RAD
    if (!party.free) screen.yaw = (this.home.yaw + shot.turn) * T.MathUtils.DEG2RAD
    screen.w = half * this.camera.aspect
    screen.h = up + half * 0.9
    screen.x = this.home.target.x
    screen.z = this.home.target.z
    if (party.free || calm.matches) return
    this.goal.yaw = this.home.yaw + shot.turn
    this.goal.pitch = shot.pitch
    this.goal.dist = dist * shot.near
    this.goal.target.set(screen.x, up, screen.z)
    if (shot.target) this.goal.target.lerp(shot.target, shot.close)
  }
  /** Aboard a ship: the camera goes along, and dragging looks around. */
  board(journey: Journey) {
    const world = this.world!
    for (const { el } of this.stills) el.remove() // from the ship we came with
    this.unwait()
    world.rest()
    this.visit = this.dive = null
    this.reading = null
    world.embark(journey)
    this.aboard = { yaw: 0, pitch: 0, near: 1, eve: this.night, since: performance.now() }
    this.moor()
    document.body.classList.add('aboard')
    this.stills = journey.signs.map(({ port, at }) => {
      const el = Object.assign(document.createElement('div'), { className: 'still port', textContent: port })
      this.labels.append(el)
      return { el, at }
    })
  }
  /** On to the next map without a stop: the camera is already with her there, looking the way it did. */
  cross(world: World, def: Omit<SceneDef, 'build'>, journey: Journey) {
    const { yaw, pitch, near, eve } = this.aboard!
    this.show(world, def)
    this.board(journey)
    Object.assign(this.aboard!, { yaw, pitch, near, eve, since: -1e4 })
    this.moor()
    this.eye = { ...this.goal, target: this.goal.target.clone() }
  }
  /** Back to the map, seen from where it began. */
  disembark() {
    if (!this.aboard) return
    this.aboard = null
    this.world!.embark()
    for (const { el } of this.stills) el.remove()
    this.stills = []
    document.body.classList.remove('aboard')
    this.recentre()
    this.eye.yaw -= Math.round((this.eye.yaw - this.goal.yaw) / 360) * 360
  }
  /** Where the camera of the ship is heading. It looks a little ahead of her, and lower down so that the ticket does not cover her. */
  private moor() {
    const { ship, yaw, train, grand, voyage } = this.world!.journey!, { yaw: turn, pitch, near } = this.aboard!, g = this.goal, to = yaw + turn
    g.yaw = to + Math.round((this.eye.yaw - to) / 360) * 360
    g.pitch = RAIL.pitch + (local(voyage) ? 21 : train ? 9 : grand ? 0 : 8) + pitch // mountains are higher than islands, and a tram runs between houses, a metro between rocks
    g.dist = RAIL.dist * this.world!.journey!.off * near * this.fit(0) ** 0.7
    const hidden = Math.min(0.5, this.on.covered() / this.canvas.clientHeight), down = (hidden / 2) * 2 * Math.tan((this.camera.fov / 2) * T.MathUtils.DEG2RAD) * g.dist, a = g.yaw * T.MathUtils.DEG2RAD, b = g.pitch * T.MathUtils.DEG2RAD
    g.target.copy(ship.position)
    g.target.x += Math.sin(a) * Math.sin(b) * down
    g.target.y += 0.3 - Math.cos(b) * down
    g.target.z += Math.cos(a) * Math.sin(b) * down
    // A mountain between us and her: look over it. A place in a hill, where nobody sees her, does not count.
    if (!grand) for (const own = g.pitch; g.pitch < Math.max(own, 84) && this.behind(ship.position); g.pitch += 4);
  }
  /** Is there land between the camera and her? */
  private behind(ship: T.Vector3) {
    const { hills } = this.world!.journey!
    eyeAt(this.goal, spotV)
    for (let k = 0.05; k < 0.97; k += 0.04) { const x = lerp(ship.x, spotV.x, k), z = lerp(ship.z, spotV.z, k); if (hills(x, z) > lerp(ship.y + 0.02, spotV.y, k)) return true }
    return false
  }
  recentre() {
    if (this.aboard) { Object.assign(this.aboard, { yaw: 0, pitch: 0, near: 1 }); return }
    this.dive?.done()
    this.dive = null
    this.visit = null
    this.goal = { ...this.home, target: this.home.target.clone() }
  }
  /** Turn the map so that north is up. */
  faceNorth() {
    if (this.globe) return this.recentre() // north is always up
    const to = -this.north
    if (this.aboard) { this.aboard.yaw = to - this.world!.journey!.yaw; return }
    this.goal.yaw = to + Math.round((this.goal.yaw - to) / 360) * 360
    this.turned()
  }
  /** Fly down to a door, or over to a neighbour, then call back. Right away if the place is neither. */
  enter(path: string) {
    if (this.dive) this.recentre()
    const next = this.tags.find((t) => t.next === path), at = this.world?.doors.find((d) => d.path === path)?.group.position ?? next?.spots![next.side] ?? next?.at
    if (!at || calm.matches) return Promise.resolve()
    if (this.globe) { // turn it, rather than fly right through
      const { phi, theta } = new T.Spherical().setFromVector3(at), yaw = theta * T.MathUtils.RAD2DEG
      this.goal.pitch = 90 - phi * T.MathUtils.RAD2DEG
      this.goal.yaw = yaw + Math.round((this.goal.yaw - yaw) / 360) * 360
    }
    return new Promise<void>((done) => (this.dive = { at: at.clone(), done, since: performance.now() }))
  }

  /** How to show a close-up in the part of the screen that no card covers: how far to step back, and how far up to move it (as a part of the screen's height). */
  private frameUp(closer: number) {
    const hidden = Math.min(0.6, this.on.covered() / this.canvas.clientHeight)
    // A touch above the middle: a show that sinks behind the card is worse than one that sits a little high.
    // A tall screen already stands further back, so there the show fits above the card anyway.
    const back = T.MathUtils.clamp(Math.sqrt(1 / (1 - hidden)) / this.fit(), ROOMY, 1.5)
    return { back: Math.max(1, Math.min(back, 1 / closer)), up: Math.min(hidden, hidden / 2 + 0.035) }
  }
  /** Portrait screens need to stand further back. */
  private fit(margin = this.margin) { return Math.max(1, 1.38 / (this.camera.aspect * (1 - margin / (this.canvas.clientWidth || Infinity)))) ** 0.85 }
  /** Keep this many pixels on the left free: the map moves over, and steps back if it has to. */
  aside(pixels: number) {
    if (pixels !== this.margin) this.refit(() => (this.margin = pixels))
  }
  private resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement!
    if (!w || !h) return
    this.refit(() => {
      this.renderer.setSize(w, h, false)
      this.stale = true
      this.camera.aspect = w / h
      this.slide()
    })
  }
  private slide() {
    const { clientWidth: w, clientHeight: h } = this.canvas
    this.camera.setViewOffset(w, h, -this.shift / 2, 0, w, h)
  }
  private refit(change: () => void) {
    const before = this.fit()
    change()
    const k = this.fit() / before
    this.home.dist *= k
    this.goal.dist *= k
  }

  /** Drag to move, like any map. Drag with Ctrl, Shift or the right button to turn and tilt. Two fingers zoom, turn, tilt and move.
   *  Tap twice to zoom in, and keep the second tap down to zoom by sliding. Tap with two fingers to zoom out.
   *  A globe has nowhere to move to, so there every drag turns it. */
  private controls() {
    const c = this.canvas, held = new Map<number, Finger>()
    let moved = 0, again = false, sliding = false
    let spread = 0, angle = 0, least = 0, twisted = false, since = 0, stirred = 0, mid = { x: 0, y: 0 }, two: ReturnType<typeof gesture>
    const pair = () => { const [a, b] = [...held.values()]; return { a, b, gap: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), angle: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
    const begin = () => {
      for (const f of held.values()) { f.x0 = f.x; f.y0 = f.y }
      mid = pair();
      ({ gap: spread, angle } = pair())
      least = spread; moved = 99; twisted = again = false; two = undefined; stirred = 0; since = performance.now()
      this.grab(mid.x, mid.y)
    }
    const down = (e: PointerEvent, label = false) => {
      if (!held.size) {
        const w = this.waiting
        moved = 0; sliding = false
        again = !label && !!w && Math.hypot(e.clientX - w.x, e.clientY - w.y) < NEARBY
        this.unwait()
        if (w && !again) this.tap(w.x, w.y, true)
        this.grab(e.clientX, e.clientY)
      }
      held.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY })
      this.tell()
      if (held.size === 2) begin()
      if (!label) c.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      const f = held.get(e.pointerId)
      if (!f) return
      const dx = e.clientX - f.x, dy = e.clientY - f.y
      moved = Math.max(moved, Math.abs(dx) + Math.abs(dy))
      if (moved < wobble(e)) return // still a tap. After this it catches up, so the spot stays under the mouse.
      c.setPointerCapture(e.pointerId) // it may have come down on a sign
      this.steer()
      if (held.size === 1) {
        const turn = e.ctrlKey || e.shiftKey || e.metaKey || (e.buttons & 2) > 0
        c.dataset.held = turn && !this.globe ? 'turn' : 'move'
        if (again) {
          if (!sliding) this.halt()
          sliding = true
          this.follow(() => this.zoom(2 ** (-dy / 100), f.x0, f.y0))
        } else if (turn) this.turn(dx, dy)
        else this.pan(f.x, f.y, e.clientX, e.clientY)
        f.x = e.clientX; f.y = e.clientY
        return
      }
      f.x = e.clientX; f.y = e.clientY
      if (held.size > 2) return
      const now = pair()
      if (!two) {
        if (Math.hypot(f.x - f.x0, f.y - f.y0) >= 3) stirred ||= performance.now()
        two = this.globe ? 'move' : gesture(now.a, now.b, stirred ? performance.now() - stirred : 0)
        if (!two) return
        if (two === 'move') this.visit = null
        this.halt()
      }
      // All of this at once, without easing: the map is held.
      const was = mid
      mid = now
      if (two === 'tilt') return this.follow(() => this.spin(0, (now.y - was.y) * 0.4))
      this.follow(() => this.zoom(spread / now.gap, was.x, was.y))
      spread = now.gap
      least = Math.min(least, spread)
      this.pan(was.x, was.y, now.x, now.y)
      this.aim()
      const by = twist(angle, now.angle)
      if (this.globe || (!twisted && Math.abs(by) < slip(least))) return
      if (twisted) this.twirl(by, now.x, now.y)
      twisted = true
      angle = now.angle
    }
    const up = (e: PointerEvent, label = false) => {
      const f = held.get(e.pointerId), lifted = e.type === 'pointerup'
      if (!f) return
      if (lifted && held.size === 2 && !two && performance.now() - since < AGAIN) this.zoom(2, mid.x, mid.y)
      held.delete(e.pointerId)
      if (!held.size) delete c.dataset.held
      if (held.size === 2) begin()
      // The finger that stays goes on from where it is.
      else for (const f of held.values()) this.grab(f.x, f.y)
      if (!lifted || label || held.size || moved >= wobble(e)) return
      const { clientX: x, clientY: y } = e
      if (e.pointerType === 'mouse') this.tap(x, y)
      else if (again) this.zoom(0.5, x, y)
      else this.waiting = { x, y, timer: setTimeout(() => { this.waiting = null; this.tap(x, y, true) }, AGAIN) }
    }
    c.addEventListener('pointerdown', (e) => down(e))
    c.addEventListener('pointermove', (e) => {
      if (held.has(e.pointerId)) return move(e)
      if (e.pointerType !== 'mouse') return
      const { door, secret, sight, next, country, ride } = (!this.partyOver && !this.aboard && this.hit(e.clientX, e.clientY, true)) || {}, home = door ? this.world!.doors.find((d) => d.path === door)?.info : undefined
      c.toggleAttribute('data-over', !!(door || secret || sight || next || ride))
      this.pointOut(next)
      this.tell(ride ? this.on.rides(ride) : home?.code ? home.name : country && countryName(country), e.clientX, e.clientY)
    })
    c.addEventListener('pointerup', (e) => up(e))
    c.addEventListener('pointercancel', (e) => up(e))
    // Signs lie on top of the map, and on a phone there is hardly a way around them. A finger that comes down on one can still drag and pinch.
    const l = this.labels
    l.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') down(e, true); else if (!held.size) moved = 0 })
    l.addEventListener('pointermove', move)
    l.addEventListener('pointerup', (e) => up(e, true))
    l.addEventListener('pointercancel', (e) => up(e, true))
    l.addEventListener('click', (e) => { if (e.detail && moved >= WOBBLE.touch) e.stopPropagation() }, { capture: true })
    c.addEventListener('pointerleave', () => { this.pointOut(); if (!this.tipUntil) this.tell() })
    c.addEventListener('contextmenu', (e) => e.preventDefault())
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(T.MathUtils.clamp(e.deltaY, -120, 120) * 0.0014), e.clientX, e.clientY) }, { passive: false })
  }
  private unwait() { clearTimeout(this.waiting?.timer); this.waiting = null }
  /** Fingers take hold of a camera that is still on its way: it stops there. */
  private halt() {
    const { yaw, pitch, dist, target } = this.eye
    Object.assign(this.goal, this.visit ? { yaw, pitch } : { yaw, pitch, dist, target: target.clone() })
  }
  /** Do something to the goal, and take the camera along at once. */
  private follow(change: () => void) {
    const g = this.goal, e = this.eye, { yaw, pitch, dist } = g, target = g.target.clone()
    change()
    e.yaw += g.yaw - yaw
    e.pitch += g.pitch - pitch
    e.dist *= g.dist / dist
    e.target.add(target.subVectors(g.target, target))
    this.aim()
  }
  /** Puts the camera where `eye` says. */
  private aim() {
    eyeAt(this.eye, this.camera.position)
    this.camera.lookAt(this.eye.target)
    this.camera.updateMatrixWorld()
  }
  /** Turns the map around what is held at (x, y), rather than around the middle of the screen. */
  private twirl(by: number, x: number, y: number) {
    const from = this.under(x, y)
    this.follow(() => this.spin(by, 0))
    const to = this.under(x, y)
    if (from && to) this.follow(() => { this.goal.target.add(from.sub(to).clampLength(0, this.reach())); this.stay() })
  }
  /** The mouse is over the land of a neighbour: its sign lights up. */
  private pointOut(path?: string) { for (const { el, next } of this.tags) if (next) el.classList.toggle('lit', next === path) }
  /** Shows a name just above a spot on the screen, or none. A finger does not stay there, so after a tap it goes away by itself. */
  private tell(name?: string, x = 0, y = 0, seconds = 0) {
    this.tip.hidden = !name
    this.tipUntil = name && seconds ? performance.now() + seconds * 1000 : 0
    if (!name) return
    this.tip.textContent = name
    const half = this.tip.offsetWidth / 2 + 6, low = y < 60
    this.tip.style.transform = `translate(${whole(T.MathUtils.clamp(x, half, Math.max(half, this.canvas.clientWidth - half)))}px,${whole(low ? y + 26 : y - 14)}px) translate(-50%,${low ? 0 : -100}%)`
  }
  private turn(dx: number, dy: number) {
    const k = this.globe ? Math.min(1, (this.goal.dist - this.globe) / (this.home.dist - this.globe)) : 1 // from close by the same drag covers less of the world
    this.spin(-dx * 0.3 * k, dy * (this.globe ? 0.3 : 0.22) * k)
  }
  private spin(yaw: number, pitch: number) {
    if (this.aboard) { this.aboard.yaw += yaw; this.aboard.pitch = T.MathUtils.clamp(this.aboard.pitch + pitch, 12 - RAIL.pitch, 80 - RAIL.pitch); return this.moor() }
    this.goal.yaw += yaw
    this.goal.pitch = T.MathUtils.clamp(this.goal.pitch + pitch, this.globe ? -82 : this.world?.touches.under ? BELOW : 8, 82)
    this.turned()
    this.rise()
  }
  /** The visitor chose this angle, so it also stays after the show. */
  private turned() {
    if (!this.visit) return
    this.visit.plan = this.visit.walk = undefined
    this.visit.from.yaw = this.goal.yaw
    this.visit.from.pitch = this.goal.pitch
  }
  /** From now on the visitor holds the camera, not the show. */
  private steer() { if (this.partyOver) this.world!.party!.free = true }
  /** Zoom by `k`, keeping whatever is under (x, y) on the screen where it is. */
  private zoom(k: number, x: number, y: number) {
    this.steer()
    this.visit = null
    if (this.aboard) { this.aboard.near = T.MathUtils.clamp(this.aboard.near * k, 0.45, 4); return this.moor() }
    const g = this.goal, was = g.dist
    // A show may have brought the camera closer than this limit. Stay there, rather than jump back out.
    g.dist = T.MathUtils.clamp(was * k, Math.min(this.home.dist * 0.25, CLOSEST * this.fit(), was), this.home.dist * 1.35)
    if (this.globe) { g.dist = Math.max(g.dist, this.globe * 1.7); return }
    // Shrink the view around whatever the finger points at. Pointing at the sky zooms to the middle.
    this.point(x, y)
    const { ray } = this.ray, solid = k < 1 && this.world ? parts(this.world).scenery.reach(ray, this.camera.near, FAR) : FAR
    // A roof or a hillside, so that the camera goes straight to it, not through it to the ground below. On the way out the ground will do.
    const spot = solid < FAR ? ray.at(solid, new T.Vector3()) : ray.intersectPlane(new T.Plane(UP, -g.target.y), new T.Vector3())
    if (!spot) return
    if (solid < FAR) g.dist = Math.max(g.dist, was * Math.min(1, TOUCH / eyeAt(g, new T.Vector3()).distanceTo(spot)))
    // All the way out it is back at the height where it began.
    if (g.dist > was) g.target.y = lerp(g.target.y, this.home.target.y, Math.min(1, (g.dist - was) / Math.max(1e-6, this.home.dist - was)))
    // Near the horizon the ground is very far away, so don't race off towards it.
    g.target.addScaledVector(spot.sub(g.target).clampLength(0, this.reach()), 1 - g.dist / was)
    this.stay()
  }
  /** A drag begins here. `grip` is how high the thing is that is held: a roof, a hill, or the ground. */
  private grab(x: number, y: number) {
    this.grip = this.goal.target.y
    if (!this.world || this.globe) return
    this.point(x, y)
    const { ray } = this.ray, solid = parts(this.world).scenery.reach(ray, this.camera.near, FAR)
    if (solid < FAR) this.grip = ray.at(solid, new T.Vector3()).y
  }
  /** What is at (x, y) on the screen, at the height of what is held. */
  private under(x: number, y: number) { this.point(x, y); return this.ray.ray.intersectPlane(new T.Plane(UP, -this.grip), new T.Vector3()) }
  /** Pulls the map along, so that what was under (x0, y0) comes under (x, y). At once, without easing: it is held. */
  private pan(x0: number, y0: number, x: number, y: number) {
    const dx = x - x0, dy = y - y0
    if (this.globe || this.aboard) return this.turn(dx, dy)
    this.visit = null
    const from = this.under(x0, y0), to = this.under(x, y), k = (this.eye.dist * 0.57) / this.canvas.clientHeight, t = this.goal.target, was = t.clone()
    // Near the horizon a pixel is a very long way, so there is a limit. In the sky there is nothing to hold: then it goes by the middle of the picture.
    if (from && to) t.add(from.sub(to).clampLength(0, 8 * k * Math.hypot(dx, dy)))
    else {
      const a = this.eye.yaw * T.MathUtils.DEG2RAD, far = dy / Math.max(0.3, Math.sin(this.eye.pitch * T.MathUtils.DEG2RAD))
      t.x -= (dx * Math.cos(a) + far * Math.sin(a)) * k
      t.z -= (far * Math.cos(a) - dx * Math.sin(a)) * k
    }
    this.stay()
    this.eye.target.add(was.subVectors(t, was))
    this.rise()
  }
  /** From close by: go over what stands in the way, not into it. */
  private rise() {
    const g = this.goal
    if (!this.world || this.globe || this.visit || g.dist > 10 || g.pitch < 8) return
    const eye = eyeAt(g, new T.Vector3()), top = FAR - parts(this.world).scenery.reach(new T.Ray(new T.Vector3(eye.x, FAR, eye.z), new T.Vector3(0, -1, 0)), 0, 2 * FAR)
    g.target.y += Math.max(0, top + 0.6 - eye.y)
  }
  private reach() { return Math.max(13, (this.world?.kit.land.reach ?? 0) * 0.85) }
  /** Don't let the camera wander off the island. */
  private stay() {
    const t = this.goal.target
    t.sub(this.home.target).clampLength(0, this.reach()).add(this.home.target)
  }
  /** Aim the ray at a spot on the screen. */
  private point(x: number, y: number) {
    const box = this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(new T.Vector2(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2), this.camera)
  }

  /** What is under the finger? Fingers are fat, so look around it too, unless `exact`. */
  hit(x: number, y: number, exact = false): { door?: string; secret?: string; sight?: string; next?: string; country?: string; ride?: T.Object3D } | null {
    if (!this.world) return null
    const points: [number, number][] = [[0, 0]]
    if (!exact) for (const r of [8, 16]) for (let i = 0; i < 8; i++) points.push([Math.cos((i * TAU) / 8) * r, Math.sin((i * TAU) / 8) * r])
    let sight: string | undefined, next: string | undefined, country: string | undefined, ride: T.Object3D | undefined, direct = false
    for (const [u, v] of points) {
      this.point(x + u, y + v)
      const found = first(this.world.root, this.ray, this.world.sparks.mesh)
      for (let o = found?.object ?? null; o; o = o.parent) {
        if (o.userData.secret || o.userData.door) return o.userData
        if (o.userData.voyage && !ride && this.on.rides(o)) { ride = o; direct = !u && !v }
        if (u === 0 && v === 0) sight ??= o.userData.sight
      }
      // A ship under the finger itself comes before the harbour it lies in, but not before its own story.
      if (direct && !sight) return { ride }
      // Scenery is baked together, so a sight is an area: did the finger land inside it?
      if (found && u === 0 && v === 0 && !this.beneath) sight ??= this.world.sights.find((s) => !s.on && Math.abs(found.point.x - s.at.x) < s.size[0] / 2 && Math.abs(found.point.z - s.at.z) < s.size[1] / 2)?.id
      // During a show a tap on the land next door is more likely a miss.
      if (found && u === 0 && v === 0 && !this.visit && !this.beneath) { next = this.world.whose(found.point.x, found.point.z); country = this.world.country(found.point.x, found.point.z) }
    }
    return sight ? { sight } : ride ? { ride } : next || country ? { next, country } : null
  }
  private tap(x: number, y: number, finger = false) {
    if (this.partyOver || this.aboard) return
    const o = this.hit(x, y)
    if (!o || this.dive) return
    if (o.door ?? o.next) return this.on.door((o.door ?? o.next)!)
    if (o.secret) return this.play(o.secret)
    if (o.sight) return this.study(o.sight)
    if (o.ride) return this.on.ride(o.ride)
    if (finger && o.country) this.tell(countryName(o.country), x, y, 2.5)
  }
  private look(spot: (v: T.Vector3) => void, closer: number, on: () => boolean, plan?: Plan) {
    if (closer < 1) closer *= this.nearer
    const { yaw, pitch, dist, target } = this.goal
    // A walk decides the angle by itself. It starts from the nearest side, without unwinding whole turns.
    const walk = plan?.show.walk && { run: plan, closer, yaw: this.home.yaw + Math.round((yaw - this.home.yaw) / 360) * 360 }
    if (closer < 1) this.visit = { spot, closer, on, walk, plan: walk ? undefined : plan, from: this.visit?.from ?? { yaw, pitch, dist, target: target.clone() } }
  }
  /** Read about a sight. The camera stays with it until leave(). */
  study(id: string) {
    const s = this.world?.sights.find((s) => s.id === id)
    if (!s || this.dive) return
    if ('wait' in s.info && !this.world!.won) return this.on.refused(s.info.wait)
    if (this.on.sing(id)) return
    this.reading = id
    const run = this.world!.perform(id), act = this.world!.acts.get(id), on = () => this.reading === id || (!!run && this.world!.running.includes(run))
    const still = (v: T.Vector3) => { v.copy(s.at); if (s.on) s.on.localToWorld(v); v.y *= 0.6 }
    this.look(act?.show.look ? (v) => aim(v, act.show, act.target) : still, act?.show.focus ?? 0.62, on, this.world!.running.find((r) => r.id === id))
    this.on.sight(id, this.world!.ride(id))
  }
  leave() { this.reading = null }
  /** For whoever looks for a secret: the part of the map it is in, from where it can be seen, but not in the middle of the picture. The camera stays there.
   *  Says when it can be found, if that is not now. */
  near(id: string) {
    const found = this.world?.shows.get(id)
    if (!found || this.dive || this.partyOver) return
    // The map card stays, and on a phone it covers the top: the middle is what is left between the two.
    const { clientWidth: w, clientHeight: h } = this.canvas, top = Math.max(0, ...this.on.panels().filter(([left, , right, bottom]) => right - left > w * 0.45 && bottom < h * 0.6).map(([, , , bottom]) => bottom)) / h
    const { show, target } = found, closer = VAGUE * this.nearer, room = this.frameUp(closer), free = Math.max(0, 1 - top - this.on.covered() / h)
    room.up -= top / 2
    const way = dice(id.length, id.charCodeAt(0)) * TAU, off = this.home.dist * closer * 0.1 * free
    const at = standing(target).add(new T.Vector3(Math.cos(way) * off, 0, Math.sin(way) * off)), spot = (v: T.Vector3) => void v.copy(at)
    this.leave()
    this.visit = null
    // Clues say things like "south of the lake", so the map only turns if it has to.
    const { yaw, pitch, before } = this.clear({ show, target, t: 0 }, spot, closer, room)
    if (before < 0.4) Object.assign(this.goal, { yaw, pitch })
    this.closeUp(this.goal, at, closer, room)
    return show.when && (show.when === 'night') !== this.dark ? show.when : undefined
  }
  play(id: string) {
    const world = this.world!, busy = world.running.length, no = world.start(id)
    if (no) return this.on.refused(no)
    if (world.running.length === busy) return
    const run = world.running.at(-1)!
    this.reading = null
    this.look((v) => aim(v, run.show, run.target), run.show.focus ?? 0.6, () => world.running.includes(run), run)
    this.on.secret(run, world.ride(id))
  }

  /** Every frame of the screen. The tools for taking pictures call `frame` themselves, and so always get all the detail. */
  private tick(now: number) {
    if (!this.world) return // the curtain is still shut
    // Nobody looks at the map behind the open book. Whatever has begun is finished first, or it would lose its sound.
    if (this.on.behind() && this.still()) return this.pace.again()
    const { shadowMap } = this.renderer
    if (this.pace.frame(now - this.last)) this.detail()
    if (!shadowMap.autoUpdate) shadowMap.needsUpdate = this.stale || this.ticks % DETAIL[this.pace.level].every === 0
    this.stale = false
    this.frame(now)
  }
  /** Is everything on the map where it should be, but for the everyday traffic? */
  private still() {
    const { eye: e, goal: g } = this
    return !this.stale && !this.dive && !this.partyOver && !this.world?.running.length && this.night === (this.dark ? 1 : 0) && this.shift === this.margin
      && Math.abs(g.yaw - e.yaw) + Math.abs(g.pitch - e.pitch) < 0.1 && Math.abs(g.dist - e.dist) + g.target.distanceTo(e.target) < 0.05
  }
  /** Draws with as much detail as this device can take. */
  private detail() {
    const { sharp, shadow: size, every } = DETAIL[this.pace.level], { shadow } = this.sun
    const ratio = Math.min(devicePixelRatio, sharp)
    if (ratio !== this.renderer.getPixelRatio()) this.renderer.setPixelRatio(ratio)
    this.renderer.shadowMap.autoUpdate = every === 1
    if (shadow.mapSize.x !== size) { shadow.mapSize.setScalar(size); shadow.map?.dispose(); shadow.map = null }
    this.stale = true
  }
  /** Is the map seen from below? */
  private get beneath() { return !this.globe && this.eye.pitch < LEVEL }
  private frame(now: number) {
    const real = Math.min(0.25, (now - this.last) / 1000 || 0.016), dt = Math.min(0.05, real)
    this.last = now
    clock.time.value += dt
    const world = this.world
    this.night = T.MathUtils.clamp(this.night + ((this.dark ? 1 : 0) - this.night > 0 ? dt : -dt) / (world?.touches.dusk?.seconds ?? 1.4), 0, 1)
    // A show brings its own night, and hands over to the real time of day afterwards.
    const party = this.partyOver ? world!.party! : null
    if (party) this.night = lerp(this.eve, party.light.night ?? this.eve, ramp(party.t, 0, 1.2))
    const trip = world?.journey
    if (this.aboard && trip) this.night = lerp(this.aboard.eve, trip.light.night!, ramp((now - this.aboard.since) / 1000, 0, 1.2))
    const k = smooth(this.night)
    clock.night.value = k
    this.light(k, dt, party?.light ?? trip?.light)
    if (world) { world.night = k; world.update(dt, real); if (party) party.over ? this.endParty() : this.direct(); this.move(dt); if (this.aboard) trip?.clear(this.camera.position, dt) }
    this.renderer.render(this.scene, this.camera)
    if (world) this.place()
  }

  private light(k: number, dt: number, { sky, sun, much = 0, dim = 1 }: Light = {}) {
    const mix = (a: string, b: string, into: T.Color) => into.set(a).lerp(tone.set(b), k)
    mix(DAY.sun, NIGHT.sun, this.sun.color)
    this.sun.intensity = lerp(DAY.sunPower, NIGHT.sunPower, k)
    mix(DAY.sky2, NIGHT.sky2, this.fill.color)
    mix(DAY.ground, NIGHT.ground, this.fill.groundColor)
    this.fill.intensity = lerp(DAY.fill, NIGHT.fill, k)
    // From below there would be nothing but shadow, so then the clouds send some light up.
    const under = this.globe ? 0 : 1 - ramp(this.eye.pitch, -4, 8)
    if (under) { this.fill.groundColor.lerp(tone.set('#f3ece2'), under * lerp(0.75, 0.3, k)); this.fill.intensity *= 1 + under * lerp(0.7, 0.4, k) }
    mix(this.sky.day[0], this.sky.night[0], this.back.uniforms.a.value)
    mix(this.sky.day[1], this.sky.night[1], this.back.uniforms.b.value)
    const dusk = this.world?.touches.dusk, half = dusk ? smooth(1 - Math.abs(2 * k - 1)) : 0
    if (half) { this.back.uniforms.a.value.lerp(tone.set(dusk!.sky[0]), half); this.back.uniforms.b.value.lerp(tone.set(dusk!.sky[1]), half) }
    if (much) {
      if (sun) this.sun.color.lerp(tone.set(sun), much)
      if (sky) { this.back.uniforms.a.value.lerp(tone.set(sky[0]), much); this.back.uniforms.b.value.lerp(tone.set(sky[1]), much) }
      this.sun.intensity *= lerp(1, dim, much)
      this.fill.intensity *= lerp(1, (1 + dim) / 2, much)
    }
    this.stars.material.opacity = ramp(k, 0.4, 1) * 0.85
    this.stars.visible = k > 0.4
    this.clouds.rotation.y += dt * 0.006
  }

  /** Where to look and from how far for a close-up of `spot`, from the angle of `g`. */
  private closeUp(g: View, spot: T.Vector3, closer: number, { back, up } = this.frameUp(closer)) {
    const a = g.yaw * T.MathUtils.DEG2RAD, b = g.pitch * T.MathUtils.DEG2RAD
    g.target.lerpVectors(this.home.target, spot, Math.min(1, (1 - closer) * 3))
    g.dist = this.home.dist * closer * back // even from closer by: the whole show has to fit
    // Aim below the show, along the screen, so that it ends up around the middle of what is left above the card.
    const down = up * 2 * Math.tan((this.camera.fov / 2) * T.MathUtils.DEG2RAD) * g.dist
    g.target.x += Math.sin(a) * Math.sin(b) * down
    g.target.y -= Math.cos(b) * down
    g.target.z += Math.cos(a) * Math.sin(b) * down
    return g
  }
  /** The nearest angle from which nothing is in the way of a close-up. */
  private clear(plan: Plan, spot: (v: T.Vector3) => void, closer: number, room = this.frameUp(closer)) {
    const reach = this.home.dist * closer * room.back * Math.tan((this.camera.fov / 2) * T.MathUtils.DEG2RAD)
    return clearest(this.world!, plan, this.goal, () => {
      const about = new T.Vector3()
      spot(about)
      return { about, reach, eye: (angle) => eyeAt(this.closeUp({ ...angle, dist: 0, target: new T.Vector3() }, about, closer, room), new T.Vector3()) }
    })
  }
  private move(dt: number) {
    if (this.aboard) this.moor()
    if (this.visit) {
      const { on, from } = this.visit
      if (on()) {
        // Not in the first frame: only after that it is known how much room the card leaves.
        if (this.visit.plan && this.visit.seated) { const { plan, spot, closer } = this.visit; this.visit.plan = undefined; const { yaw, pitch } = this.clear(plan, spot, closer); Object.assign(this.goal, { yaw, pitch }) }
        this.visit.seated = true
        if (this.visit.walk) { const { run, yaw, closer } = this.visit.walk, { turn, pitch, near } = walkAt(run.show.walk!, run.t, calm.matches); Object.assign(this.goal, { yaw: yaw + turn, pitch }); this.visit.closer = closer * near }
        this.visit.spot(spotV)
        this.closeUp(this.goal, spotV, this.visit.closer)
      } else { this.eye.yaw -= wholeTurns(this.eye.yaw - from.yaw); this.goal.target.copy(from.target); Object.assign(this.goal, { yaw: from.yaw, pitch: from.pitch, dist: from.dist }); this.visit = null }
    }
    if (this.dive) {
      const k = part((performance.now() - this.dive.since) / 1000, 0, 0.9) // real time, so a slow device is not kept waiting
      if (!this.globe) this.goal.target.lerp(this.dive.at, k)
      this.goal.dist = lerp(this.goal.dist, this.globe ? this.globe * 1.5 : Math.min(5, this.goal.dist), k * 0.25)
      if (k === 1) { const { done } = this.dive; this.dive = null; done() }
    }
    document.body.classList.toggle('watching', !!this.visit)
    const f = calm.matches ? 1 : 1 - Math.exp(-dt * (this.dive ? 7 : 4.5)), e = this.eye, g = this.goal
    e.yaw += (g.yaw - e.yaw) * f
    e.pitch += (g.pitch - e.pitch) * f
    e.dist += (g.dist - e.dist) * f
    e.target.lerp(g.target, f)
    this.aim()
    const margin = this.visit || this.partyOver || this.aboard ? 0 : this.margin // the panel fades during a close-up
    if (this.shift !== margin) {
      this.shift = Math.abs(margin - this.shift) < 0.5 ? margin : lerp(this.shift, margin, f)
      this.slide()
    }
    if (this.globe) this.sun.position.set(-14, 26, 12).applyAxisAngle(EAST, (35 - e.pitch) * T.MathUtils.DEG2RAD).applyAxisAngle(UP, e.yaw * T.MathUtils.DEG2RAD) // the light stays behind the visitor
    this.on.compass(this.globe ? 0 : e.yaw + this.north)
  }

  /** Keep the labels by their doors, and out of each other's way. A name that fits nowhere is left out until you zoom in; its ring stays. */
  private place() {
    this.labels.classList.toggle('under', this.beneath)
    if (this.tipUntil && performance.now() > this.tipUntil) this.tell()
    const { clientWidth: w, clientHeight: h } = this.canvas, onScreen = (at: T.Vector3, on?: T.Object3D) => {
      spotV.copy(at)
      if (on) on.localToWorld(spotV)
      if (this.globe && spotV.dot(this.camera.position) < this.globe ** 2) return { x: -999, y: -999, z: 2 } // on the far side of the world
      spotV.project(this.camera)
      return { x: ((spotV.x + 1) / 2) * w, y: ((1 - spotV.y) / 2) * h, z: spotV.z }
    }
    const spots = this.tags.map(({ at, on, spots, side }) => onScreen(spots?.[side] ?? at, on))
    const spot = (tag: Tag, i: number) => ({ x: spots[i].x, y: spots[i].y, w: tag.w, h: tag.h, side: tag.side, sight: !!tag.sight, flat: tag.flat, spots: tag.spots?.map((at): [number, number] | null => { const { x, y, z } = onScreen(at); return z < 1 && y > 16 && y < h - 16 ? [x, y] : null }) })
    if (this.ticks++ % 8 === 0) {
      this.panels = this.on.panels()
      // Reset all sides before reading dimensions to avoid a layout per label.
      for (const tag of this.tags) if (!tag.w) tag.el.dataset.side = '0'
      for (const tag of this.tags) if (!tag.w) { const sign = tag.el.querySelector('b'); tag.w = (sign ?? tag.el).offsetWidth; if (sign && !tag.el.classList.contains('own')) tag.h = sign.offsetHeight } // the whole sign, not only its shield
      // What came as a reward is there to be tapped, so no name may hang in front of it.
      const keep = this.tags.filter((tag) => tag.reward && this.world!.won).map(({ sight }): Box => {
        const { min, max } = bounds.setFromObject(this.world!.acts.get(sight!)!.target), at = [min.x, max.x].flatMap((x) => [min.y, max.y].flatMap((y) => [min.z, max.z].map((z) => onScreen(cornerV.set(x, y, z)))))
        return [Math.min(...at.map((p) => p.x)), Math.min(...at.map((p) => p.y)), Math.max(...at.map((p) => p.x)), Math.max(...at.map((p) => p.y))]
      })
      arrange(this.tags.map(spot), this.panels, w, keep).forEach((side, i) => {
        const tag = this.tags[i]
        if (tag.sight) return
        tag.side = side
        if (tag.el.dataset.side !== String(side)) tag.el.dataset.side = String(side)
      })
    }
    for (const { el, at } of this.stills) {
      // Near the edge of the globe they would crowd together, so they fade.
      const { x, y } = onScreen(at), facing = this.globe ? spotV.copy(at).normalize().dot(this.camera.position) / this.globe : 2
      el.style.opacity = String(ramp(facing, 1.25, 1.7))
      el.style.transform = `translate(-50%,-50%) translate(${whole(x)}px,${whole(y)}px)`
    }
    this.tags.forEach((tag, i) => {
      if (tag.next) { const { x, y } = onScreen(tag.spots![tag.side] ?? tag.at); tag.el.style.transform = `translate(-50%,-50%) translate(${whole(x)}px,${whole(y)}px)`; return }
      const { x, y, z } = spots[i], at = offset(spot(tag, i), this.panels), { style } = tag.el
      style.visibility = at ? '' : 'hidden'
      if (at) style.transform = `translate(-50%,-100%) translate(${whole(x + at[0])}px,${whole(y + at[1])}px)`
      style.zIndex = String(Math.round((1 - z) * 1e5) + (tag.sight ? 0 : 1e5 - 1)) // a ring is smaller than a sign, so it goes on top
    })
  }
}
interface View extends Angle { dist: number; target: T.Vector3 }
interface Tag { el: HTMLButtonElement; at: T.Vector3; on?: T.Object3D; sight?: string; reward?: boolean; /** A place next door, and where its sign can hang. */ next?: string; spots?: T.Vector3[]; w: number; /** Only of the names on a map: a continent has a drawing instead. */ h?: number; side: number; /** The sign lies right on its place. */ flat?: boolean }
/** The view from the rail of a ship. */
const RAIL = { pitch: 27, dist: 6.4 }
/** Close-ups stand at least this much further back than `focus` says, so that you see where you are. */
const ROOMY = 1.1
/** How near the camera goes to help somebody find a secret: enough to know where to look, and still something to look for. */
const VAGUE = 0.45
function aim(v: T.Vector3, { look }: Show, target: T.Object3D) {
  v.setFromMatrixPosition((look instanceof T.Object3D ? look : target).matrixWorld)
  if (Array.isArray(look)) target.localToWorld(v.set(...look))
  else if (!look && v.length() < 0.01) v.copy(centre(target))
}
/** Where a camera hangs that circles `target`. */
function eyeAt({ yaw, pitch, dist, target }: View, into: T.Vector3) {
  return into.setFromSphericalCoords(dist, (90 - pitch) * T.MathUtils.DEG2RAD, yaw * T.MathUtils.DEG2RAD).add(target)
}
const wobble = (e: PointerEvent) => (e.pointerType === 'mouse' ? WOBBLE.mouse : WOBBLE.touch)
/** To the nearest pixel of the screen. In between two, signs get blurry and their symbols slide off centre. */
const whole = (v: number) => Math.round(v * devicePixelRatio) / devicePixelRatio
const UP = new T.Vector3(0, 1, 0), EAST = new T.Vector3(1, 0, 0), tone = new T.Color(), spotV = new T.Vector3(), cornerV = new T.Vector3(), bounds = new T.Box3(), piece = new T.Box3()
const centre = (o: T.Object3D) => { bounds.setFromObject(o); return bounds.isEmpty() ? new T.Vector3().setFromMatrixPosition(o.matrixWorld) : bounds.getCenter(new T.Vector3()) }
/** The middle of what can be seen of something right now. What waits for the show may be anywhere. */
function standing(o: T.Object3D) {
  bounds.makeEmpty()
  o.traverseVisible((m) => { if (m instanceof T.Mesh && m.geometry.attributes.position?.count) bounds.union(piece.setFromObject(m)) })
  return bounds.isEmpty() ? centre(o) : bounds.getCenter(new T.Vector3())
}

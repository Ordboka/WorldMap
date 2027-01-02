import { backup, restoreBackup } from '@/core/backup'
import type { Account } from '@/core/account'
import { picture } from '@/core/pictures'
import { KEEP, MOST_BOOKMARKS, bookmarks, collected, parties, placed, type Progress } from '@/core/progress'
import { address, family, journeys, legible, lookup, moved, overview, read, region, trail, world, type Passage, type Place } from '@/core/registry'
import { JOURNEYS, earned, travelled } from '@/core/tickets'
import { homeward, type Voyage } from '@/core/voyage'
import type { SecretInfo, SightInfo } from '@/core/types'
import { ownName } from '@/core/language'
import { accountBox } from './account'
import { Backmatter } from './backmatter'
import { Book, narrow, type Shut } from './book'
import { calledBoth } from './called'
import { Ceremony, SKIPPED } from './ceremony'
import { chart } from './chart'
import { continents } from './continents'
import cover from './cover.svg?url'
import { dress, dressedBy, mail } from './designs'
import { h } from './dom'
import { globe } from './globe'
import { complete, ring, score, share, standing, words, type Kind } from './hud'
import { country, postmark } from './postmark'
import type { Spread } from './register'
import { departures, journey, lid, packed, platform, ticket } from './lining'
import { fare } from './fares'
import { draw, stuck } from './stickers'
import { story } from './story'
import { sure } from './sure'
import { pack, trunk, type Laid } from './trunk'

const order = { easy: 0, medium: 1, hidden: 2 }

const FRONT = 0, TITLE = 1, CONTENTS = 2
/** The pages with tickets, five on each at most: country by country, and last those that cross a border. The first page has a heading too, so it never has more than the next. */
const fares = (() => {
  const all = journeys().map((j) => ({ ...j, land: region(j) })), lands = [...new Set(all.map(({ land }) => land))].sort((a, b) => +(a.info.kind !== 'country') - +(b.info.kind !== 'country'))
  return lands.flatMap((land) => { const own = all.filter((j) => j.land === land), pages = Math.ceil(own.length / 5), from = (i: number) => Math.floor((i * own.length) / pages); return Array.from({ length: pages }, (_, i) => ({ land, own, some: own.slice(from(i), from(i + 1)), first: !i })) })
})()
/** The whole book, in order, covers and all. Those without a place are the special ones; the index is one of them, however many leaves it has. What is not found yet has its page too, so the numbers never change. */
const spreads: Spread[] = [{}, {}, {}, ...family(world).flatMap((place) => [
  { place },
  ...Object.keys(place.info.sights ?? {}).map((id) => ({ place, id, kind: 'sight' as const })),
  ...Object.entries(place.info.secrets).sort(([, a], [, b]) => order[a.difficulty] - order[b.difficulty]).map(([id]) => ({ place, id, kind: 'secret' as const })),
]), ...Array.from({ length: Math.ceil(fares.length / 2) }, () => ({})), {}, {}, {}, {}]
// The index comes after everything with a page number, because nobody knows how many pages it takes.
const BACK = spreads.length - 1, END = BACK - 1, INDEX = END - 1, ABOUT = INDEX - 1, TICKETS = ABOUT - Math.ceil(fares.length / 2)
/** The bookmarks that are always there. */
const FIXED = new Map([[CONTENTS, 'Contents'], [TICKETS, 'Tickets'], [INDEX, 'Index']])
/** More pages than the index will ever have. */
const LAST = 1e6
const shut = (at: number): Shut => (at === FRONT ? 'front' : at === BACK ? 'back' : '')
const keyOf = ({ place, id }: Spread) => place!.path + (id ? `#${id}` : '')
/** Where a bookmark is, also when its place has moved since. -1 if it is gone. */
function find(key: string) {
  const [path, id] = key.split('#'), place = id ? moved.get(key) ?? path : lookup(path)?.path
  return spreads.findIndex((s) => s.place?.path === place && s.id === id)
}
/** A name for a bookmark, which has room for two short lines. */
function twoLines(name: string) {
  const lines = ['']
  for (const word of name.replace(/^The /, '').split(' ')) {
    const now = `${lines.at(-1)} ${word}`.trim()
    if (now.length <= 13 || !lines.at(-1)) lines[lines.length - 1] = now
    else lines.push(word)
  }
  lines[0] = lines[0].charAt(0).toUpperCase() + lines[0].slice(1)
  return (lines.length > 2 ? [lines[0], `${lines[1].slice(0, 12)}…`] : lines).map((l) => (l.length > 17 ? `${l.slice(0, 15)}…` : l))
}
const chapter = (place: Place) => spreads.findIndex((s) => s.place === place && !s.id)
const number = (at: number, side: number) => (at - TITLE) * 2 + side
/** Which branches of the contents are open for a place: all the way down to it, and on from there while there is only one way to go. */
function branches(place: Place) {
  const open = trail(place)
  while (open.at(-1)!.children.length === 1) open.push(open.at(-1)!.children[0])
  return new Set(open)
}
/** The neighbourhoods of a big city stand in two columns, where there is room for that. */
const double = ({ children }: Place) => children.length > 6 && children.every((p) => !p.children.length)
/** The most lines the contents can have, with `columns` for a long list. They are always set for that many, so that they do not change size when a branch opens. */
const most = (columns: number) => Math.max(...family(world).map((place) => 1 + [...branches(place)].reduce((n, p) => n + Math.ceil(p.children.length / (double(p) ? columns : 1)), 0)))

export class Logbook {
  private box = h('dialog.logbook', { 'aria-label': 'Wanderbook' })
  private book = new Book(() => this.focus())
  /** The stamp to go back to, after a look at its page. */
  private last?: string
  /** The buttons at the bottom of the pages, which have to hear about it when a bookmark comes or goes. */
  private buttons: (() => void)[] = []
  private marked() { this.buttons.forEach((f) => f()) }
  private marks = h('nav.marks', { 'aria-label': 'Bookmarks' })
  /** Which spread is open, and which half of it on a screen with room for one page. */
  private at = CONTENTS
  private side = 0
  private chosen!: Place
  private index = new Backmatter(spreads, (s) => this.found(s), this.book.el, (at) => this.show(at), (page) => this.show(INDEX, page))
  /** The page of the index that was open last. */
  private leafed = 0
  /** For the title page, if there is anything to log in to. */
  private account?: () => HTMLElement
  private shared: () => boolean

  constructor(private progress: Progress, private go: (path: string) => void, private party: (place: Place) => void, account: Account, private board: (p: Passage) => void) {
    this.shared = () => !!account.user
    if (account.possible) this.account = accountBox(account, () => this.again(), () => { if (this.box.open) this.book.fit() })
    document.body.append(this.box)
    const desk = h('div.desk', {}, h('div.lying', {}, this.book.el, this.marks))
    this.box.append(desk)
    this.box.addEventListener('click', (e) => { if ([this.box, desk, desk.firstChild].includes(e.target as HTMLElement)) this.close() })
    this.box.addEventListener('cancel', (e) => { e.preventDefault(); this.close() })
    // Whatever is complete gets its sticker at once, so that they lie in the right order.
    progress.onChange(() => { this.index.forget(); void this.stickers() })
    // Not on the dialog: nothing has the focus while a page is on its way.
    addEventListener('keydown', (e) => {
      if (!this.box.open || document.querySelector('dialog.sure') || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') this.step(1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') this.step(-1)
      else if (e.key === 'Home' || e.key === 'End') this.show(e.key === 'Home' ? FRONT : BACK)
      else return
      e.preventDefault()
    })
    let from: Touch | null = null
    this.box.addEventListener('touchstart', (e) => { from = e.touches.length === 1 && !this.marks.contains(e.target as Node) && !(e.target as Element).closest('.slapped') ? e.touches[0] : null }, { passive: true })
    this.box.addEventListener('touchend', (e) => {
      const to = e.changedTouches[0], x = from ? to.clientX - from.clientX : 0, y = from ? to.clientY - from.clientY : 0
      if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) this.step(x < 0 ? 1 : -1)
    }, { passive: true })
    const grow = () => {
      // The book as it was drawn, with room for the bookmarks above it. It may be a little wider if the screen is.
      const size = narrow() ? 1 : Math.min(2.5, (innerWidth - 76) / 1100, innerHeight / (720 + 106 + 22)), large = size > 1
      desk.style.zoom = large ? String(size) : ''
      desk.style.setProperty('--wide', large ? `${Math.min(1240, (innerWidth - 76) / size)}px` : '')
      desk.style.setProperty('--high', large ? '720px' : '')
      desk.classList.toggle('large', large)
    }
    grow()
    // How much fits on a page of the index has changed: stay at the same line.
    const reflow = () => this.show(INDEX, this.index.again(this.side), true)
    let one = narrow()
    addEventListener('resize', () => {
      grow()
      if (!this.box.open) return
      if (this.at === INDEX) reflow()
      else { this.index.forget(); if (one !== narrow()) this.show(this.at, this.side, true); else this.book.fit() }
      one = narrow()
    })
    // A coat of arms arrives a moment later, and leaves the text beside it less room.
    this.box.addEventListener('load', (e) => { if ((e.target as Element).closest('.shield')) this.book.fit() }, true)
    // The titles are in fonts that arrive a moment later, and may be wider.
    document.fonts.addEventListener('loadingdone', () => { if (this.box.open && this.at === INDEX) reflow(); else { this.index.forget(); if (this.box.open) this.book.fit() } })
  }
  /** From the moment it opens until it begins to close. */
  get isOpen() { return this.box.open && !this.box.classList.contains('closing') }
  /** At the ticket for journey `id`. */
  tickets(place: Place, id: string) {
    this.open(place, ...this.leaf(id))
  }
  /** Where the ticket for journey `id` is. */
  private leaf(id: string): [at: number, side: number] {
    const n = Math.max(0, fares.findIndex(({ some }) => some.some(({ voyage }) => voyage.id === id)))
    return [TICKETS + Math.floor(n / 2), narrow() ? n % 2 : 0]
  }
  open(place: Place, at = chapter(place), side = 0) {
    this.wanted++
    this.chosen = place
    this.at = at
    this.side = side
    this.last = undefined
    pack()
    this.box.showModal()
    this.settled()
    this.book.open(this.pages(), this.front())
  }
  private close(then?: () => void) {
    if (this.box.classList.contains('closing')) return
    this.box.classList.add('closing')
    this.book.close(this.front(), () => { this.box.classList.remove('closing'); this.box.close() })
    then?.()
  }

  // ---- A new sticker or ticket
  /** The place that is getting its sticker now. */
  private fresh?: Place
  /** After the show for a complete place: its sticker goes on the trunk, and then on its page. */
  async award(place: Place, done: () => void) {
    const which = this.earned().indexOf(place)
    if (which < 0 || this.box.open) return done()
    const side = trunk.side(which)
    this.fresh = place
    await this.ceremony(place, side ? BACK : FRONT, () => new Ceremony(this.box, () => draw(place)), async (show) => {
      const mine = this.on('.slapped')
      mine.style.visibility = 'hidden'
      await show.rise(this.book.el)
      await show.present(ownName(place.info).text)
      const { laid } = this, size = laid!.size(mine)
      let leave = () => { /* not yet */ }
      const left = new Promise<void>((done) => { leave = done })
      const button = this.box.querySelector('.skip')!
      button.textContent = 'Put it on for me'
      this.skip = () => { this.skip = undefined; leave() }
      const to = await show.offer((big) => (size * (mine.currentCSSZoom ?? 1)) / big, (x, y) => { const p = laid!.at(x, y); return laid!.fits(p.x, p.y, size) }, left)
      this.skip = undefined
      button.textContent = 'Skip'
      if (to) { const p = laid!.at(to.x, to.y); laid!.put(mine, p.x, p.y) }
      await show.slap(mine, this.book.el)
      await show.wait(750)
      this.leap(chapter(place), side ? -1 : 1)
      this.on('.stuck').style.visibility = 'hidden'
      await show.wait(900)
      this.book.settle()
      await show.slap(this.on('.stuck'), this.book.el)
      await show.wait(1500)
    }, done)
  }
  /** The last leg of journey `id` is travelled: its ticket goes in with the others, on top of the faded one that showed what was missing. */
  async pocket(place: Place, id: string) {
    const [at, side] = this.leaf(id), ticket = `.fare[data-id="${id}"][data-earned]`
    if (this.box.open) return
    let title = ''
    await this.ceremony(place, FRONT, () => {
      // As wide as it is on its page, so that it looks the same there.
      this.at = at
      this.side = side
      this.book.turn(this.pages(), 0)
      const mine = this.on(ticket), wide = mine.offsetWidth, large = Math.min((innerWidth * 0.92) / wide, 1.6 * (mine.currentCSSZoom ?? 1)), copy = mine.cloneNode(true) as HTMLElement
      title = journeys().find(({ voyage }) => voyage.id === id)!.voyage.name
      copy.style.cssText = `width:${wide}px;zoom:${large}`
      return new Ceremony(this.box, () => copy.outerHTML, 'ticket')
    }, async (show) => {
      await show.rise(this.book.el)
      await show.present(title)
      this.leap(at, 1, side)
      const mine = this.on(ticket), old = mine.cloneNode(true) as HTMLElement
      mine.style.visibility = 'hidden'
      old.removeAttribute('data-earned')
      mine.before(old)
      await show.wait(900)
      this.book.settle()
      await show.slap(mine, this.book.el)
      old.remove()
      await show.wait(1600)
    })
  }
  /** What the button that skips does now, if it does not end everything. */
  private skip?: () => void
  private on(what: string) { return [...this.book.el.querySelectorAll<HTMLElement>(what)].at(-1)! }
  private leap(at: number, way: 1 | -1, side = 0) {
    this.at = at
    this.side = side
    this.settled()
    this.book.turn(this.pages(), way, 1)
  }
  /** The closed book comes up, `acts` happens to it, and it goes away again. A tap anywhere is enough of that. */
  private async ceremony(place: Place, at: number, begin: () => Ceremony, acts: (show: Ceremony) => Promise<void>, done?: () => void) {
    pack()
    this.wanted++
    this.chosen = place
    this.book.el.inert = true
    this.box.classList.add('award')
    this.box.showModal()
    const show = begin()
    this.at = at
    this.side = 0
    this.settled()
    this.book.turn(this.pages(), 0, 1, shut(at))
    const skip = h('button.skip', {}, 'Skip'), stop = (e: Event) => { e.preventDefault(); e.stopPropagation(); if ((e.target as Element).closest?.('.sheet')) return; if (this.skip) this.skip(); else show.stop() }
    this.box.append(skip)
    this.box.addEventListener('click', stop, true)
    this.box.addEventListener('cancel', stop, true)
    try { await acts(show) } catch (error) { if (error !== SKIPPED) console.error(error) }
    this.fresh = this.skip = undefined
    show.end()
    skip.remove()
    this.box.removeEventListener('click', stop, true)
    this.box.removeEventListener('cancel', stop, true)
    this.box.classList.add('closing')
    this.book.settle()
    this.book.close(this.front(), () => {
      this.box.classList.remove('closing', 'award')
      this.book.el.inert = false
      this.box.close()
      done?.()
    })
  }

  // ---- Turning pages
  /** The page somebody asked for last, while its texts are on their way. */
  private wanted = 0
  private show(at: number, side = 0, still = false) {
    if (still) return this.lay(at, side, still)
    const mine = ++this.wanted, { place, id } = spreads[at], ready = !place || legible(place), texts = ready ? undefined : read(place).catch((error) => console.error(error))
    if (at === INDEX && !this.index.ready) return this.fill(mine, side)
    // A chapter has only names on it, so its texts can come while somebody looks at it.
    if (ready || !id) return this.lay(at, side, still)
    void texts!.then(() => { if (mine === this.wanted && this.box.open) this.lay(at, side, still) })
  }
  /** The index needs the texts of every place. Its first page says so if they take a while. */
  private fill(mine: number, side: number) {
    const lay = (still = false) => { if (mine === this.wanted && this.box.open) this.lay(INDEX, side, still) }
    let waiting = false
    const late = setTimeout(() => { waiting = this.at !== INDEX; if (waiting) lay() }, 300)
    void this.index.prepare().then(() => { clearTimeout(late); lay(waiting) })
  }
  private lay(at: number, side: number, still: boolean) {
    if (at === INDEX) side = this.leafed = Math.min(narrow() ? side : side & ~1, narrow() ? this.index.pages - 1 : (this.index.pages - 1) & ~1)
    // Going back leads to the last page of the one before, and only now is it known how many it has.
    else if (side && narrow() && !this.halves(spreads[at], at)) side = 0
    if (this.box.classList.contains('closing') || (!still && at === this.at && side === this.side)) return
    const old = this.at, way = still ? 0 : (Math.sign(at - old || side - this.side) as 1 | -1 | 0), from = spreads[old], turned = this.side
    this.at = at
    this.side = side
    this.last = from.id && from.place === spreads[at].place ? from.id : undefined
    this.settled()
    this.book.turn(this.pages(), way, Math.abs(at - old) || Math.abs(side - turned) / 2, shut(at))
  }
  /** One page on. The empty pages of what is not found yet are skipped: they open from the frames in the chapter. */
  private step(way: 1 | -1) {
    const next = this.next(way)
    if (next) this.show(...next)
  }
  private next(way: 1 | -1): [number, number] | null {
    // Only the index has more than two pages.
    if (this.at === INDEX) { const to = this.side + (narrow() ? way : 2 * way); if (to >= 0 && to < this.index.pages) return [INDEX, to] }
    else if (narrow() && (way > 0 ? !this.side && this.halves(spreads[this.at], this.at) : this.side > 0)) return [this.at, this.side + way]
    let at = this.at + way
    while (spreads[at]?.id && !this.found(spreads[at])) at += way
    return spreads[at] ? [at, way > 0 ? 0 : at === INDEX ? LAST : narrow() ? 1 : 0] : null
  }
  private ways = { go: (place: Place) => this.close(() => this.go(place.path)), page: (place: Place) => this.show(chapter(place)) }
  private found = ({ place, id }: Spread) => this.progress.has(place!.path, id!)
  private info = ({ place, id, kind }: Spread): SecretInfo | SightInfo => (kind === 'sight' ? place!.info.sights![id!] : place!.info.secrets[id!])
  /** Is there something on the second page, when the two do not lie side by side? */
  private halves(s: Spread, at: number) {
    return s.id ? this.found(s) && !!this.info(s).more : !!s.place || [TITLE, CONTENTS, ABOUT, END].includes(at) || (at >= TICKETS && at < ABOUT && !!fares[(at - TICKETS) * 2 + 1])
  }
  /** The bookmarks and the piles of paper go along. What is further back sticks out on the left, what is still to come on the right. */
  private settled() {
    const kept = [...bookmarks.all()].map((key) => ({ key, at: find(key) })).filter(({ at }) => at >= 0)
    const ribbon = ({ key, at }: { key?: string; at: number }) => {
      // The tickets take several pages, and the bookmark is for all of them.
      const s = spreads[at], here = this.at === at || (at === TICKETS && this.at > at && this.at < ABOUT), name = key ? this.name(s) : FIXED.get(at)!
      const lines = twoLines(s.place && !s.id ? ownName(s.place.info).text : name), el = h('div.ribbon', { 'data-here': here, 'data-long': lines.some((l) => l.length > 12) },
        h('button.to', { title: name, 'aria-label': name, 'aria-current': here ? 'page' : undefined, onclick: () => { if (!key) this.chosen = spreads[this.at].place ?? this.chosen; this.show(at, at === INDEX ? this.leafed : 0) } }, h('span', {}, ...lines.map((l) => h('i', {}, l)))),
        key && h('button.out', { title: 'Remove bookmark', 'aria-label': `Remove the bookmark for ${name}`, onclick: () => {
          bookmarks.toggle(key)
          this.marked()
          el.classList.add('leaving') // down between the pages
          setTimeout(() => { if (el.isConnected) { this.settled(); this.focus() } }, 200)
        } }, '×'))
      if (s.place) dress(el, s.place)
      else el.classList.add('list')
      return el
    }
    const all = [...[...FIXED.keys()].map((at) => ({ at })), ...kept].sort((a, b) => a.at - b.at)
    this.marks.replaceChildren(
      h('div.before', {}, ...all.filter(({ at }) => at <= this.at).map(ribbon)), h('div.after', {}, ...all.filter(({ at }) => at > this.at).map(ribbon)),
      h('button.close', { 'aria-label': 'Close the Wanderbook', onclick: () => this.close() }, '×'))
    this.marks.dataset.shut = shut(this.at)
    this.marks.style.setProperty('--ribbons', String(all.length))
    this.book.depth(this.at / spreads.length)
  }
  /** What a page is called. A secret stays one until it is found. */
  private name(s: Spread) { return !s.id ? s.place!.info.name : s.kind === 'secret' && !this.found(s) ? `A secret in ${s.place!.info.name}` : this.info(s).name }
  private bookmark() {
    const s = spreads[this.at], key = s.place && ([...bookmarks.all()].find((k) => find(k) === this.at) ?? keyOf(s))
    if (!key) return
    const word = h('span'), el = h('button.mark-it', { onclick: () => {
      bookmarks.toggle(key)
      this.marked()
      this.settled()
      if (bookmarks.all().has(key)) this.marks.querySelector('[data-here]')?.classList.add('new')
    } }, h('i'), word)
    const say = () => {
      const on = bookmarks.all().has(key), full = !on && [...bookmarks.all()].filter((k) => find(k) >= 0).length >= MOST_BOOKMARKS
      el.setAttribute('aria-pressed', String(on))
      el.disabled = full
      word.textContent = on ? 'Remove bookmark' : full ? `All ${MOST_BOOKMARKS} bookmarks used` : 'Add bookmark'
    }
    say()
    this.buttons.push(say)
    return el
  }
  /** For the keyboard and for screen readers: on to the new page, or back on the stamp that was open. */
  private focus() {
    const to = this.last && this.box.querySelector<HTMLElement>(`[data-id='${this.last}']`)
    ;(to || this.box.querySelector<HTMLElement>('.page :is(h2, h3), .slot .opener'))?.focus({ preventScroll: true })
  }

  // ---- What is on them
  private pages() {
    this.buttons = []
    const s = spreads[this.at]
    if (this.at === FRONT) return [this.front()]
    if (this.at === BACK) return [this.back()]
    const both = s.id ? this.thing(s) : s.place ? this.place(s.place) : this.at === TITLE ? this.title() : this.at === ABOUT ? this.about() : this.at >= TICKETS && this.at < ABOUT ? this.fares() : this.at === END ? this.end() : this.at === INDEX ? this.leaves() : this.contents()
    if (!narrow()) return both
    return [both[this.at === INDEX ? 0 : this.side]]
  }
  /** A drawing on the trunk. */
  private art(drawing: string) {
    const el = h('div.art.outside')
    el.innerHTML = drawing
    return el
  }
  /** The places that have a sticker, the newest last. */
  private stickers() {
    const all = this.earned()
    // While the newest one is being put on, whatever was earned after it is not there yet.
    return this.fresh ? all.slice(0, all.indexOf(this.fresh) + 1) : all
  }
  private earned() {
    const day = (place: Place) => Math.max(...family(place).flatMap((p) => [...Object.keys(p.info.sights ?? {}), ...Object.keys(p.info.secrets)].map((id) => +this.progress.when(p.path, id)!)))
    const all = family(world).filter((p) => !overview(p) && complete(this.progress, p))
    return collected.sort(all.map((p) => ({ path: p.path, day: day(p) }))).map((path) => lookup(path)!)
  }
  /** The cover that was drawn last. */
  private laid?: Laid
  /** Puts the stickers on a cover, on top of everything but the button to turn it over. A tap on one opens its page. */
  private stick(side: 0 | 1, cover: HTMLElement) {
    const pile = h('div.art.outside.pile-of-stickers', {}, ...trunk.pile(this.stickers(), side, (place) => this.show(chapter(place))))
    cover.querySelector('.over')!.before(pile)
    this.laid = trunk.lay(cover, pile, side ? 8 : 5, () => placed.all(), (path, at) => placed.put(path, at))
    return cover
  }
  private front() {
    return this.stick(0, h('section.cloth.front-cover', { 'aria-label': 'Front cover' }, this.art(trunk.fittings), h('div.named', {}, h('span', {}, 'Wanderbook'), h('small', {}, 'Property of a curious traveller')), h('div.world', {}, h('img', { src: cover, alt: 'The globe, with Norway in red' }), globe()),
      h('button.opener', { 'aria-label': 'Open the book', onclick: () => this.show(TITLE) }), h('button.over', { onclick: () => this.show(BACK) }, 'Turn it over')))
  }
  private back() {
    const all = family(world), { sights, secrets } = score(this.progress, world, true)
    return this.stick(1, h('section.cloth.back-cover', { 'aria-label': 'Back cover' }, this.art(trunk.fittings), h('div.blurb', {},
      h('h3', {}, 'The world, in small pieces'),
      h('p', {}, 'Wanderbook is a collection of small 3D models of real places. Each one hides a few secrets about what makes the place special.'),
      h('p', {}, `It started in Norway, with ${all.filter((p) => !overview(p)).length} maps so far. On them are ${sights.total} sights to see and ${secrets.total} secrets to find. Whatever you come across gets a stamp in this book.`),
      h('p', {}, 'A place where everything is found puts on a show of its own.'),
      h('p.small', {}, 'A private hobby project, with no ties to any county or municipality.')),
      h('button.opener', { 'aria-label': 'Open the book at the last page', onclick: () => this.show(END, narrow() ? 1 : 0) }), h('button.over', { onclick: () => this.show(FRONT) }, 'Turn it over')))
  }
  /** The tickets: those that are earned, and what is missing for the others. A tap goes on with the journey. */
  private fares() {
    const got = (all: { voyage: Voyage }[]) => all.filter(({ voyage }) => earned(this.progress, voyage)).length, first = (this.at - TICKETS) * 2
    return ([0, 1] as const).map((side) => {
      const page = fares[first + side], start = !(first + side)
      if (!page) return this.page(side, undefined, 'contents', false)
      return this.page(side, undefined, 'contents', false, start && h('h2', { tabindex: '-1' }, 'Tickets'), start && h('p.fares-how', {}, 'Travel every leg of a journey, in any order and either way, and the ticket is yours. Tap one to get on.'),
        page.first && h('h4', {}, page.land.info.name, h('small', {}, `${got(page.own)} of ${page.own.length}`)),
        h('ol.fares', {}, ...page.some.map(({ at, voyage, land }) => {
          const legs = travelled(this.progress, voyage), n = legs.filter(Boolean).length, when = earned(this.progress, voyage), stop = Math.max(0, legs.indexOf(false)), { port } = voyage.stops[stop]
          const says = `${voyage.name}, ${voyage.from} to ${voyage.to}. ${when ? 'All of it travelled. Go again' : `${n} of ${legs.length} legs travelled. ${n ? 'Go on' : 'Start'}`} from ${port}`
          return h('li', {}, fare({ voyage, land, legs, when, says, go: () => this.close(() => this.board({ at, voyage, stop })) }))
        })))
    })
  }
  /** The small print, after all the places. More of it can go on either page. */
  private about() {
    const link = (href: string, text: string) => h('a', { href, target: '_blank', rel: 'noopener' }, text)
    const pages = [
      this.page(0, undefined, 'contents', false, h('h2', { tabindex: '-1' }, 'About this book'),
        h('p', {}, 'Wanderbook is a private hobby project, with no ties to any county or municipality.'),
        h('p', {}, 'Coats of arms only show which place is which.'),
        h('p', {}, 'The maps are simplified and squeezed: fun to explore, not for navigation.'),
        h('p', {}, 'The letters on the signs: Tratex by Vägverket in Sweden.')),
      this.page(1, undefined, 'contents', false, h('h2', {}, 'Where the maps come from'),
        h('p', {}, 'Many coastlines, rivers, streets and buildings: ', link('https://www.openstreetmap.org/copyright', '© OpenStreetMap contributors'), ', ODbL.'),
        h('p', {}, 'County borders: ', link('https://www.kartverket.no/', 'Kartverket'), ', ', link('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0'), ', through ', link('https://github.com/robhop/fylker-og-kommuner', 'fylker-og-kommuner'), '. Simplified.'),
        h('p', {}, 'Heights: ', link('https://registry.opendata.aws/terrain-tiles/', 'Terrain Tiles'), ' by Mapzen and Tilezen, from ', link('https://github.com/tilezen/joerd/blob/master/docs/attribution.md', 'many sources'), '.'),
        h('p', {}, 'Countries and their coastlines: ', link('https://www.naturalearthdata.com/', 'Natural Earth'), ', public domain.')),
    ]
    pages.forEach((page) => page.classList.add('about'))
    return pages
  }
  private end() {
    const near = family(world).filter((p) => !overview(p)).map((place) => { const { sights, secrets } = score(this.progress, place, true), found = sights.found + secrets.found; return { place, found, left: sights.total + secrets.total - found } })
      .filter(({ found, left }) => found && left).sort((a, b) => a.left - b.left).slice(0, 3)
    const page = this.page(0, undefined, 'front', false, departures(near, (place) => this.show(chapter(place)), journeys().flatMap(({ at, voyage }) => [voyage, homeward(voyage)].map((voyage) => ({ at, voyage, stop: 0 }))), (p) => this.close(() => this.board(p))), h('h2', { tabindex: '-1' }, 'The end, for now'), h('p', {}, 'More places are on their way.'), h('button.ask', { onclick: () => this.show(CONTENTS) }, 'Back to the contents'))
    page.classList.add('last-page')
    page.prepend(platform())
    return [page, this.lining(1)]
  }
  private page(side: 0 | 1, place: Place | undefined, kind: string, head: string | HTMLElement | false, ...body: (Node | string | false | undefined | null)[]) {
    const way = side ? 1 : -1, corner = (way: 1 | -1) => this.next(way) && h('button.corner-turn', { 'data-way': String(way), 'aria-label': way > 0 ? 'Next page' : 'Previous page', onclick: () => this.step(way) }, way > 0 ? '›' : '‹')
    const el = h('section.page', {},
      head && h('div.running', {}, head),
      h('div.body', {}, ...body),
      h('footer', {}, narrow() ? corner(-1) : side === 0 && corner(way), h('div.foot', {}, (side === 1 || narrow()) && this.bookmark(), h('span', {}, this.number(side))), narrow() ? corner(1) : side === 1 && corner(way)))
    el.classList.add(kind, side ? 'recto' : 'verso')
    if (place) dress(el, place)
    return el
  }
  /** The number at the bottom of a page. The last page has none: how long the index is depends on the finds and on the screen. */
  private number(side: number) { return this.at === END ? '' : String(number(this.at, this.at === INDEX ? this.side + (narrow() ? 0 : side) : side)) }
  private leaves() {
    const leaf = (side: 0 | 1) => { const { head, body, thumb } = this.index.page(this.side + side, narrow() ? 1 : 2), page = this.page(narrow() ? ((this.side & 1) as 0 | 1) : side, undefined, 'index', head, ...body); if (narrow() || side) page.append(thumb); return page }
    return narrow() ? [leaf(0)] : [leaf(0), leaf(1)]
  }
  /** The inside of a cover, with the way to the outside of it. */
  private lining(way: 1 | -1) {
    const corner = (to: 1 | -1) => h('button.corner-turn', { 'data-way': String(to), 'aria-label': to !== way ? 'Turn the page' : way > 0 ? 'Back cover' : 'Front cover', onclick: () => this.step(to) }, to > 0 ? '›' : '‹')
    return h(way > 0 ? 'section.page.endpaper.recto' : 'section.page.endpaper.verso', {}, way > 0 ? packed() : lid(this.snaps()), h('div.body'), h('footer', {}, (narrow() || way < 0) && corner(-1), (narrow() || way > 0) && corner(1)))
  }
  /** The latest finds, for the lid. Many more than fit there, because some may have no picture. */
  private snaps() {
    const all = spreads.flatMap((s, at) => (s.id && this.found(s) ? [{ s, at, day: +this.progress.when(s.place!.path, s.id)! }] : []))
    return all.sort((a, b) => b.day - a.day).map(({ s, at }) => ({ name: this.info(s).name, picture: () => picture(s.place!.path, s.id!, true), open: () => this.show(at) }))
  }
  /** Whether the account is there matters: then it is about every device. */
  private async empty() {
    const all = [...this.progress.all().keys()], n = all.filter((key) => !key.startsWith(JOURNEYS)).length, trips = n < all.length ? ' and your journeys' : ''
    if (!await sure({ title: 'Start again?', text: `This empties your Wanderbook${this.shared() ? ' here, in your account and on your other devices' : ''}: ${n} ${n === 1 ? 'find' : 'finds'}${trips}. You can bring ${n === 1 && !trips ? 'it' : 'them'} back from this page for ${KEEP} days.`, go: 'Empty my book', stay: 'Keep my finds', word: 'empty' })) return
    if (!this.progress.clear() && !(await sure({ title: 'This cannot be undone', text: 'Your browser does not let us keep a copy, so your finds would be gone for good.', go: 'Empty it for good', stay: 'Keep my finds', word: 'for good' }) && this.progress.clear(true))) return
    parties.clear()
    this.show(this.at, this.side, true)
  }
  private again() {
    return !this.progress.empty && h('button.ask', { onclick: () => void this.empty() }, 'Start again')
  }
  /** After starting again: the way back. */
  private rescue() {
    const old = this.progress.lost()
    return old && h('p', {}, h('button.ask', { onclick: () => { this.progress.restore(); this.show(this.at, this.side, true) } }, `Bring back ${old.n} ${old.n === 1 ? 'find' : 'finds'}`), ` (until ${old.until.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })})`)
  }
  private backups() {
    const save = () => {
      const url = URL.createObjectURL(new Blob([backup(this.progress)], { type: 'application/json' }))
      h('a', { href: url, download: 'wanderbook-' + new Date().toISOString().slice(0, 10) + '.json' }).click()
      setTimeout(() => URL.revokeObjectURL(url), 30000)
    }
    const load = () => {
      const input = h('input', { type: 'file', accept: '.json,application/json' })
      input.onchange = async () => {
        const file = input.files?.[0]
        if (!file) return
        let applied = false
        try {
          if (file.size > 5000000) throw Error('Too large')
          applied = await restoreBackup(this.progress, await file.text(), text =>
            sure({ title: 'Merge this backup?', text, go: 'Merge', stay: 'Cancel' }))
        } catch {
          alert('Could not read this backup. Choose a Wanderbook JSON file up to 5 MB.')
        }
        if (applied) this.show(this.at, this.side, true)
      }
      input.click()
    }
    return h('div.backups', {}, h('button.ask', { onclick: save }, 'Export backup'), ' ? ', h('button.ask', { onclick: load }, 'Import backup'))
  }
  private title() {
    const { sights, secrets } = score(this.progress, world, true), far = share(this.progress, world)
    const page = this.page(1, undefined, 'front', false, h('h2', { tabindex: '-1' }, 'Wanderbook'), this.rescue() || h('p', {}, 'Everything seen and found on the map'), ticket(far),
      h('p.sum', {}, h('span.key.sights', {}, `${sights.found} of ${sights.total} sights`), h('span.key.secrets', {}, `${secrets.found} of ${secrets.total} secrets`)),
      this.account ? this.account() : this.again(), this.backups())
    page.classList.add('title')
    page.prepend(journey(far))
    return [this.lining(-1), page]
  }

  /** On the left everything in the book, as a tree that opens where it is tapped. On the right a first look at what is chosen. */
  private contents() {
    const right = h('div.part'), lines = new Map<Place, { button: HTMLElement; twigs?: HTMLElement }>()
    const line = (place: Place): HTMLElement => {
      const button = h('button', { 'data-path': place.path, onclick: () => {
        // A second tap goes on: to the page itself, or on a small screen to the first look, which is on the next one.
        const again = place === this.chosen
        if (narrow() && (again || !place.children.length)) { this.chosen = place; return this.show(CONTENTS, 1) }
        if (again) return this.show(chapter(place))
        choose(place)
      } }, ring(share(this.progress, place)), calledBoth(place), h('i.leader'), h('small', {}, String(number(chapter(place), 0))))
      const twigs = place.children.length ? h('div.twigs', {}, h(double(place) ? 'ul.double' : 'ul', {}, ...place.children.map(line))) : undefined
      twigs?.style.setProperty('--rows', String(Math.ceil(place.children.length / 2)))
      lines.set(place, { button, twigs })
      return h('li', {}, button, twigs)
    }
    const tree = h('ul.tree', {}, line(world))
    tree.style.setProperty('--two', String(most(2)))
    tree.style.setProperty('--one', String(most(1)))
    const mark = () => {
      const open = branches(this.chosen)
      for (const [place, { button, twigs }] of lines) {
        if (place === this.chosen) button.setAttribute('aria-current', 'true')
        else button.removeAttribute('aria-current')
        if (!twigs) continue
        button.setAttribute('aria-expanded', String(open.has(place)))
        twigs.inert = !open.has(place)
      }
    }
    const choose = (place: Place) => {
      this.chosen = place
      if (narrow() && this.side) return this.show(CONTENTS, 1, true)
      mark()
      right.replaceChildren(...this.look(place, choose))
      dress(right, place)
      if (!right.isConnected) return
      this.book.fit()
      right.classList.remove('fresh')
      void right.offsetWidth // so that it starts again
      right.classList.add('fresh')
    }
    // Only on the smallest screens is there anything to scroll: what is chosen and what is inside it should be in sight.
    const reveal = () => {
      const { top, bottom } = lines.get(this.chosen)!.button.parentElement!.getBoundingClientRect(), frame = tree.getBoundingClientRect()
      tree.scrollTop += Math.min(top - frame.top, Math.max(0, bottom - frame.bottom))
    }
    tree.addEventListener('transitionend', (e) => { if (e.propertyName === 'grid-template-rows') reveal() })
    new ResizeObserver(reveal).observe(tree)
    mark()
    right.replaceChildren(...this.look(this.chosen, choose))
    dress(right, this.chosen)
    // What is pointed at on one side lights up on the other.
    for (const side of [tree, right] as HTMLElement[]) {
      const light = (path?: string) => [tree, right].forEach((el) => el.querySelectorAll<HTMLElement>('[data-path]').forEach((e) => e.classList.toggle('lit', e.dataset.path === path)))
      side.addEventListener('pointerover', (e: PointerEvent) => { if (e.pointerType === 'mouse') light((e.target as Element).closest<HTMLElement>('[data-path]')?.dataset.path) })
      side.addEventListener('pointerleave', () => light())
    }
    return [
      this.page(0, undefined, 'contents', false, h('h2', { tabindex: '-1' }, 'Contents'), tree),
      this.page(1, undefined, 'contents', false, right, h('p.covers', {}, h('button.ask', { onclick: () => this.show(TICKETS) }, 'Tickets'), h('button.ask', { onclick: () => this.show(INDEX) }, 'Index'), h('button.ask', { onclick: () => this.show(FRONT) }, 'Front cover'), h('button.ask', { onclick: () => this.show(BACK) }, 'Back cover'), h('button.ask', { onclick: () => this.show(ABOUT) }, 'About this book'))),
    ]
  }
  /** A first look at a place: where it is, how far along it is, and its stamps. */
  private look(place: Place, choose: (place: Place) => void) {
    const { sights, secrets } = score(this.progress, place, true), many = place.children.length > 0
    const stamps = (kind: 'sight' | 'secret') => spreads.flatMap((s, at) => {
      if (s.place !== place || s.kind !== kind) return []
      const el = this.small(s, at), button = el.firstElementChild!
      button.setAttribute('title', button.getAttribute('aria-label')!)
      return [el]
    })
    const own = [...stamps('sight'), ...stamps('secret')], sheet = h('ol.stamps', {}, ...own)
    sheet.style.setProperty('--n', String(own.length))
    return [
      h('header', {}, this.picture(place), h('div', {}, h('h3', {}, calledBoth(place)), h('p', {}, place.info.tagline))),
      h('div.ways', {}, h('button.go', { onclick: () => this.close(() => this.go(place.path)) }, 'Go there'), h('button.ask', { onclick: () => this.show(chapter(place)) }, `Turn to page ${number(chapter(place), 0)}`),
        h('p.tally', { title: many ? 'With everything inside' : undefined }, h('span.key.sights', {}, `${sights.found} of ${sights.total} sights`), h('span.key.secrets', {}, `${secrets.found} of ${secrets.total} secrets`))),
      h('div.scene', {}, chart(place, this.progress, choose), own.length > 0 && sheet),
    ]
  }
  private picture(place: Place) {
    const el = h('div.shield', { 'aria-hidden': 'true' }, place.arms && h('img', { src: place.arms, alt: '' }))
    if (!place.arms && continents[place.path]) el.innerHTML = continents[place.path]
    return el
  }

  private place(place: Place) {
    const { sights, secrets } = score(this.progress, place), up = (overview(place) ? trail(place) : address(place)).slice(0, -1)
    const things = (kind: 'sight' | 'secret') => h('ol.stamps', {}, ...spreads.map((s, at) => [s, at] as const).filter(([s]) => s.place === place && s.kind === kind).map(([s, at]) => this.small(s, at)))
    const above = up.length > 0 && h('nav', { 'aria-label': 'Where this is' }, ...up.flatMap((p, i) => [i > 0 && ' › ', h('button', { onclick: () => this.show(chapter(p)) }, calledBoth(p))]).filter((x) => !!x))
    return [
      this.page(0, place, 'opening', false,
        h('header', {}, place.arms && this.picture(place),
          h('div', {}, above, h('h3', { tabindex: '-1' }, calledBoth(place)), h('p', {}, place.info.tagline),
            !overview(place) && complete(this.progress, place) ? h('button.more', { onclick: () => this.close(() => this.party(place)) }, 'Watch the celebration') : h('button.go', { onclick: () => this.close(() => this.go(place.path)) }, 'Go there')),
          !overview(place) && complete(this.progress, place) && stuck(place)),
        ...(sights.total ? [this.heading('sights', 'Sights', `${sights.found} of ${sights.total} seen. Look for the square signs.`), things('sight')] : []), overview(place) && chart(place, this.progress, (p) => this.show(chapter(p))), complete(this.progress, place) && this.pattern(place)),
      this.page(1, place, 'opening', false,
        ...(overview(place) ? this.inside(place) : [
          this.heading('secrets', 'Secrets', `${secrets.found} of ${secrets.total} found. Small things, with no marker.`), things('secret'),
          ...(place.children.length ? [h('h4', {}, 'Further in'), h('ul.lines.further', {}, ...place.children.map((c) => h('li', {}, h('button', { onclick: () => this.show(chapter(c)) }, ring(share(this.progress, c)), h('span', {}, c.info.name), h('i.leader'), h('small', {}, String(number(chapter(c), 0)))))))] : []),
        ])),
    ]
  }
  /** What the pattern and the buttons are, once everything is found. */
  private pattern(place: Place) {
    const by = dressedBy(place)
    return h('aside.pattern', {}, h('i', { 'aria-hidden': 'true' }), h('p', {}, h('b', {}, by && by !== place ? `The pattern and the buttons, shared with ${by.info.name}` : 'The pattern and the buttons'), (by?.design ?? mail)().about))
  }
  /** The world and the continents have nothing to find of their own. Their page shows where to look further. */
  private inside({ info, children }: Place) {
    const ready = children.filter((p) => complete(this.progress, p)).length
    return [
      h('h4', {}, info.kind === 'world' ? 'Continents' : 'Countries', h('small', {}, `${ready} of ${children.length} complete. More to come.`)),
      h('ol.maps', {}, ...children.map((p) => h('li', {}, h('button', { onclick: () => this.show(chapter(p)) }, this.picture(p), h('b', {}, calledBoth(p)), h('small', {}, ...standing(this.progress, p)))))),
    ]
  }
  private heading(kind: Kind, name: string, text: string) {
    return h('h4', {}, h(`span.key.${kind}`, {}, name), h('small', {}, text))
  }
  /** A stamp with its picture, or an empty frame. */
  private stamp(s: Spread, small = false) {
    const { icon } = this.info(s)
    if (!this.found(s)) return h(`div.photo.empty.${s.kind!}`, {}, h('span', {}, s.kind === 'sight' ? icon : '?'))
    const el = h(`div.photo.stamp.${s.kind!}`, { 'data-country': country(s.place!) }, h('span', {}, icon), postmark(s.place!, this.progress.when(s.place!.path, s.id!)!))
    void picture(s.place!.path, s.id!, small).then((src) => { if (src) el.firstElementChild!.replaceWith(h('img', { src, alt: '' })) })
    return el
  }
  private small(s: Spread, at: number) {
    const found = this.found(s), secret = !found && s.kind === 'secret', name = secret ? words[(this.info(s) as SecretInfo).difficulty] : this.info(s).name
    return h('li', {}, h('button', { 'data-id': s.id, 'aria-label': found ? name : secret ? `Not found yet: ${name}` : `Not seen yet: ${name}`, onclick: () => this.show(at) }, this.stamp(s, true), h(found ? 'b' : 'span.not', {}, name)))
  }

  /** The texts did not arrive: no connection, or a new version of the site since this page was opened. */
  private lost() { return h('div.story', {}, h('p', {}, 'This text could not be loaded. Check your connection, or try reloading the page.'), h('button.ask', { onclick: () => { const { at, side } = this; void read(spreads[at].place!).then(() => { if (this.at === at) this.show(at, side, true) }, (error) => console.error(error)) } }, 'Try again')) }
  /** One sight or secret: the picture on the left, what there is to know on the right. */
  private thing(s: Spread) {
    const place = s.place!, info = this.info(s), found = this.found(s), sight = s.kind === 'sight', one = narrow(), missing = !legible(place) && this.lost()
    const back = h('button', { onclick: () => this.show(chapter(place), one && !sight ? 1 : 0) }, '‹ ', calledBoth(place))
    const title = (name: string) => h('h3', { tabindex: '-1' }, name)
    const when = found && this.progress.when(place.path, s.id!)!.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    const big = h('div.big', {}, this.stamp(s), h('p.when', {}, when ? `${sight ? 'Seen' : 'Found'} ${when}` : sight ? 'Not seen yet' : 'Not found yet'))
    if (!found) {
      const hint = sight ? h('p', {}, 'Look for its square sign on the map.') : missing || h('p.clue', { hidden: true }, (info as SecretInfo).clue)
      const ask = !sight && !missing && h('button.ask', { onclick: () => { hint.hidden = false; (ask as HTMLElement).remove() } }, 'Give me a clue')
      const text = [title(sight ? info.name : 'Still a secret'), !sight && h('p', {}, `${words[(info as SecretInfo).difficulty]}, somewhere in ${place.info.name}.`), hint, ask, h('div', {}, h('button.go', { onclick: () => this.close(() => this.go(place.path)) }, 'Go and look'))]
      const left = this.page(0, place, 'plate-page', back, big, ...(one ? text : []))
      return one ? [left] : [left, this.page(1, place, 'text', sight ? 'Sight' : 'Secret', ...text)]
    }
    if (one) {
      // The picture and the short version, and the rest on the next page. Only the page that shows is made.
      const page = this.side
        ? this.page(1, place, 'text', back, title(info.name), story(place, { fact: info.more!, source: info.source }, this.ways))
        : this.page(0, place, 'plate-page', back, big, title(info.name), missing || story(place, { fact: info.fact, source: info.more ? undefined : info.source }, this.ways), info.more && h('button.more', { onclick: () => this.step(1) }, 'Read more ›'))
      return [page, page]
    }
    return [this.page(0, place, 'plate-page', back, big), this.page(1, place, 'text', sight ? 'Sight' : 'Secret', title(info.name), missing || story(place, info, this.ways))]
  }
}

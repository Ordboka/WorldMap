// The stickers for the trunk: one for every place, for whoever has found everything there.
import type { Place } from '@/core/registry'
import { h } from '../dom'
import { east } from './east'
import { sticker } from './kit'
import { north } from './north'
import { south } from './south'
import { sweden } from './sweden'

/** By the path of the place. */
export const stickers: Record<string, () => string> = { ...east, ...south, ...north, ...sweden }
/** A place that has none yet gets a plain one, with its name. */
const plain = (name: string) => () => sticker('wide', '#c23b2a', '<path d="M60 28l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z" fill="#fbf1d8"/>', name.toUpperCase(), { y: 92 })
export const draw = ({ path, info }: Place) => `<svg class="sticker" viewBox="0 0 120 120">${(stickers[path] ?? plain(info.name))()}</svg>`
/** On a page or a card, where it says that the place is complete. */
export function stuck(place: Place) {
  const el = h('span.stuck', { role: 'img', 'aria-label': 'Complete', title: 'Complete' })
  el.innerHTML = draw(place)
  return el
}

// Takes the picture that is shown with a link to a place: public/previews/<place>.jpg, 1200 by 630.
//
//   npm run previews                             takes those that are missing
//   npm run previews -- norway/oslo sweden       takes these (again)
//
// It is the opening view, a bit closer. If that does not suit a place, say so in ZOOM and take it again. Look at the result.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { toPlace } from '../scripts/run-tests.mjs'
import { withPlace } from './page.mjs'

/** Part of the usual distance: smaller is closer. */
const ZOOM = {
  norway: 1.05,
  'norway/agder/arendal': 0.72,
  'norway/akershus/drobak': 0.74,
  'norway/buskerud': 1,
  'norway/more-romsdal/geiranger': 1,
  'norway/nordland/lofoten': 0.72,
  sweden: 1.12,
  'sweden/dalarna': 1,
  'sweden/gavleborg': 1,
  'sweden/skane': 1,
}
const root = fileURLToPath(new URL('..', import.meta.url)), at = `${root}/src/locations`, file = (place) => `${root}/public/previews/${place}.jpg`
const all = readdirSync(at, { recursive: true }).filter((f) => f.endsWith('/location.ts')).map((f) => dirname(f)).sort()
const asked = process.argv.slice(2).map(toPlace), todo = asked.length ? asked : all.filter((p) => !existsSync(file(p)))
if (!todo.length) console.log('Every place has its picture. Name places to take them again.')

for (const place of todo) try {
  // Twice as big, and then made smaller: that smooths the edges.
  const picture = await withPlace(place, { width: 2400, height: 1260 }, (page) => page.evaluate((zoom) => {
    const s = wanderbook.stage, h = s.home, cam = () => ({ yaw: h.yaw, pitch: h.pitch, dist: h.dist * zoom, target: h.target.clone() })
    film.rest(false)
    s.aside(0) // no list beside it
    s.goal = cam(); s.eye = cam()
    film.pass(2)
    s.goal = cam(); s.eye = cam()
    film.draw()
    const c = document.createElement('canvas'), x = c.getContext('2d')
    c.width = 1200; c.height = 630
    x.imageSmoothingQuality = 'high'
    x.drawImage(s.renderer.domElement, 0, 0, 1200, 630)
    return c.toDataURL('image/jpeg', 0.84)
  }, ZOOM[place] ?? 0.86))
  mkdirSync(dirname(file(place)), { recursive: true })
  writeFileSync(file(place), Buffer.from(picture.split(',')[1], 'base64'))
  console.log(place)
} catch (e) { console.error(`${place}: ${e.message}`); process.exitCode = 1 }

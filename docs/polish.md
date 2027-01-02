# Before you call it finished

Nearly every place had the same mistakes the first time. Look for exactly these.

## The usual mistakes

**Touching.** Hands hold the tool and the tool touches the work. The saw cuts wood, not air; the bow is on the strings; riders sit on seats; ropes end at something.

**Standing.** Nothing floats and nothing is sunk. Houses stand level with the door free, on a foundation if the ground slopes. Nobody walks on water, no bed stands half in a lake. The ground you see is coarser than `height()`, so paths can end up under it.

**Passing through.** At rest, along the whole way of a show, and in everyday traffic. Cars that meet in a bend, a train through a building, a boat through an island, a mast through a person, people inside houses. Two houses whose eaves run into each other.

**Coming and going.** Things come from somewhere and go somewhere: a garage, a tunnel, the rim. They do not pop up, shrink away, turn on the spot or drive out of a wall. The last carriage has to get into the tunnel too.

**Roads, rails and rivers.** They join up, they do not end in the air, and they cross on a bridge. `kit.path` draws a curve: keep houses clear of the curve, not of the straight lines between its points. A river keeps its width and meets the sea without a step. For more than a few of them, put them in a `ways.ts` as lines with a height, on a bed of their own (`norway/innlandet/mjosa/ways.ts` shows how), and lay the ground after them.

**Making sense.** Somebody who has never heard of it sees what is happening, and it is what the card says. The main thing happens after the camera has arrived (about a second), is big enough, and is in the picture to the end. A hill, a tower or a roof in front of the show is the most common fault of all. Players are not too small for their stage.

**Shape.** Sails look like sails and not like balloons. Rebuild what looks like a blob.

**The rim.** From straight above: does the pale land around the place carry on the shores and roads? No false land bridges, no roads cut off.

## Traps in the code

- `kit.box` and `kit.ball` each share one geometry in the whole app. Never call `.geometry.center()`, `.translate()`, `.rotate()` or `.scale()` on them: it bends every box in every place. Move, turn and scale the mesh instead.
- `play(t)` depends on `t` alone, and `play(0)` is at rest. The camera rehearses shows with `dt` 0, also in the middle of one. A show that steers something outside its own group must ignore `play(t, 0)` and put things back in `idle()`.
- Meshes with an animated `setDrawRange` need `userData.keep = true`.
- The camera of a celebration trails behind its goal, so aim ahead in a fast ride.
- What stands still is not `live`. Aim for fewer than about 600 draw calls. Split a scene of more than about 700 lines into files.
- A place that is slow to build asks the same questions thousands of times: how high is the ground, does a house fit. Wrap such a question in `known()` (`engine/answers.ts`), and the site has the answers ready when it is published. Only for a function of numbers that gives a number or yes or no, and changes nothing else: one that also writes down where a house came to stand is not called any more. For a colour there is `shade()`, for a river or a road `points()`, for throwing dice until there is room `first()`, and for something that is made once and kept `kept()`.
- What a place keeps outside `build()` is still there on the next visit. A list of spots that are taken has to be emptied when the map is built, or the second visitor finds no forest (`tests/again.test.ts`).
- `location.ts` of every place is loaded by every page. A mistake in one breaks them all.
- Ids of finds and the paths of places are what people's progress is saved under. Never rename them; use `was` when something moves.
- The card of a find covers the lower half of the picture. Let `look` point lower and nearer than the middle of the show, and check it with the card open. `HUD=1` with `play=` takes the picture before the camera has made room for the card, so look at the real page for this.
- Weather that drifts over a place can stop in front of a show. See `apart` in `sweden/orebro/scene.ts`.
- `land.keep` keeps trees away from a show, but not houses.

## The tools

They start their own server and browser, so nothing has to be running. Once: `npx playwright install chromium-headless-shell`. Results go to `.cache/tools/`, which is not in git.

| Command | What it does |
| --- | --- |
| `npm run look -- <place> <out.png> home top,names yaw=120,pitch=30 home,night` | Pictures from anywhere, on one sheet |
| `npm run look -- <place> <out.png> film=<id>/0.5` | One show, a picture every half second. `film=finale` for the celebration |
| `npm run look -- <place> <out.png> all=35+70` | Every show at two moments |
| `npm run hits -- <place>` | What runs into each other: at rest, in shows, in traffic |
| `npm run audit -- <place>` | What floats, is buried, stands in water or hangs over a slope |
| `npm run clash -- <place>` | Which shows spoil each other in the curtain call |
| `npm run photos -- <place>` | The pictures of the finds in the Wanderbook |
| `npm run previews -- <place>` | The picture that is shown with a link to the place |
| `npm run map -- where "Uppsala domkyrka"` | Coordinates and shapes from OpenStreetMap |

Each explains itself at the top of its file in [`tools/`](../tools). The three checks give hints, not verdicts: somebody on a chair also "runs into" it. Your eyes decide.

## A way of working that works

1. Look first: `home`, `top,names`, four sides, `night`, and run the three checks. Write a list.
2. Fix the ground, then roads and rivers, then models, then shows, then traffic. Move a thing the shortest distance that solves it, and move houses nobody knows before you move a sight.
3. Film every show from just before the start to after the end, and look closely where things touch. Night shows by night. Stills at two moments miss most mistakes.
4. Look at the celebration at four moments or more, at a full round of traffic (`t=10`, `t=20` …), and at the phone: `HUD=1 W=390 H=800 npm run look -- <place> <out.png> home`.
5. After the last change, film everything once more. Moving one thing often breaks its neighbour.
6. `npm run test:place <place>` while you work, `npm run check` before a commit.
7. Take the pictures of new finds, and of finds that look different now.

Say honestly what you did not look at.

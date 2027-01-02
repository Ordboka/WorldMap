import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Sundsvall',
  kind: 'city',
  tagline: 'It burnt down made of wood, came back made of stone, and put a dragon on the roof to keep an eye on things.',
  coords: [62.3908, 17.3072],
  was: ['sweden/vasternorrland#stone'],
  sights: {
    stone: {
      name: 'The Stone Town',
      icon: '🏛️',
      fact: 'On one dry and windy day in June 1888, wooden Sundsvall burnt down. In the new centre, wooden houses were forbidden. The timber barons sent for the best architects in Sweden, and about 600 houses were built in six years. None of them is shy.',
      more: `It began with sparks from a steamboat on the river. They landed by a brewhouse, and nine hours later 9,000 people had no home. It was not the first time either: the town has been built again after a fire four times. This time they had learnt.

Sundsvall was a sawmill town, so there was money, and it shows. The new houses have towers and balconies and a good deal of plaster, between two hills full of spruce. That two owners stood on the square and outbid each other tower by tower is our own idea. When you look at the towers, it is hard not to have it.

On top of the dome of the Hirschska house, by the square, sits a golden dragon, looking out for smoke. The fountain in the park, Vängåvan, is from 1886. It has seen it all.`,
      source: 'https://visitsweden.com/where-to-go/northern-sweden/medelpad/magnificent-stone-city-sundsvall-architecture/',
    },
    bridge: {
      name: 'The bridge that keeps out of the way',
      icon: '🌉',
      fact: 'In 1995 architects were asked for a bridge over the bay. It had to be over two kilometres long, let tall sailing boats through, and not spoil the view. 49 ideas came in. The winner is a thin white line in a gentle bend, 2,109 metres long. It opened in 2014.',
      more: `The old main road ran right through the middle of Sundsvall, with all the lorries on their way up and down the coast. The new one goes over the water instead.

A bridge like that is hard to hide. The town had asked for something slender and elegant, so that people by the harbour could still see the sea. The deck is smooth underneath and rests on only a few legs, up to 32 metres above the water. They stand far apart, like somebody who is trying not to step on anything.

The castle and the ball of spaghetti are ours. We have not seen the other 48 ideas, but there must have been one like that.`,
      source: 'http://www.husbyggaren.se/sveriges-langsta-motorvagsbro-nya-sundsvallsbron-och-utvecklingsgreppen/',
    },
    strike: {
      name: 'The summer the saws were silent',
      icon: '🪚',
      fact: 'In May 1879 the sawmill owners got a loan of millions from the state, and still cut the workers’ pay. About 5,000 people put down their tools. They camped together, prayed morning and evening, and asked for the pubs to be shut. The answer was soldiers and gunboats.',
      more: `The coast around Sundsvall was full of steam sawmills. The island of Alnön alone once had sixteen of them at the same time, and the days at the saw were long.

The strike began on 26 May. It was a quiet strike. Some of the leaders were Baptists, used to speaking in front of people and to keeping order. [King Oscar II](oscar2) sent a telegram: patience must have a limit. Six gunboats came, and hundreds of soldiers. The workers were told that they would lose their homes, and then that they would be arrested. On 5 June it was over, and they had won nothing. Many of them [left for America](america).

But thousands of people had stood still together, and they did not forget how that felt. The unions that came later had learnt something here.`,
      source: 'https://www.so-rummet.se/kategorier/sundsvallsstrejken-1879',
    },
    volcano: {
      name: 'A volcano, slightly used',
      icon: '🌋',
      fact: 'The green island of Alnön was once a volcano. About 580 million years ago magma rose from deep below, and part of it was something very odd: melted limestone. Only one volcano in the world still makes lava like that, in Tanzania. This one has cooled down.',
      more: `The magma waited in a chamber three or four kilometres down. When it had emptied, the roof fell in. The same thing happened on Santorini, where people now pay a lot for the view.

Nobody has seen the mountain itself. Wind, water and ice have had plenty of time to take it away, and what we walk on today is its cellar: some twelve square kilometres of strange rocks on the northern part of the island. One kind is called alnöite, after the island. It came up from a great depth, and it was in a hurry.

Geologists come from far away to look at all this. Everybody else comes to swim.`,
      source: 'https://www.uu.se/nyheter/2013/2013-04-22-processerna-bakom-alnons-ovanliga-bergarter-undersokta',
    },
  },
  secrets: {
    dragons: {
      name: 'A new coat for the summer',
      icon: '🐉',
      difficulty: 'easy',
      clue: 'Somebody on the square south of the big hotel has wings, and cannot quite keep them still.',
      fact: 'After the town burnt down in 1888, a golden dragon was put on a spire by the main square, to guard against the next fire. Since 2003 it has company. Every May painted dragons move out into the streets, each in colours of its own, and they stay until October.',
      more: `The golden one is a weather vane. It sits on the Hirschska house, which a businessman called Isaak Hirsch had built after the fire. He never lived in Sundsvall himself. The dragon stayed, and became the sign of the town. The basketball team was called Sundsvall Dragons.

The ones in the streets all have the same round shape, by Christian Beijer, a pop artist from the town. After that no two are alike. A local company pays for a dragon, and a local artist or designer paints it. People have voted for the finest one of the year, and once the winner was the dragon of the police.

That a new coat of paint can go to a dragon’s head is our own idea. So is the hat.`,
      source: 'https://sv.wikipedia.org/wiki/Sundsvallsdraken',
    },
    horse: {
      name: 'One for the lift, please',
      icon: '🐴',
      difficulty: 'easy',
      clue: 'The grandest hotel in town has a marble staircase wide enough for almost anybody.',
      fact: 'They say an officer once rode his horse up the marble stairs of Hotel Knaust. He did not. But one day in Advent 1978 a girl of thirteen did it, on a trotter called Gael Noon. Up went well. Down looked different from the top, so the horse took the lift.',
      more: `The hotel opened in 1891, three years after the fire. The staircase opens like a fan and climbs through four floors. It was built to be walked down slowly, in a long dress, while people looked.

Timber barons did their business here, and for guests in a hurry to celebrate there were 54 kinds of punsch, a sweet and strong Swedish drink. In 1897 the king of Siam came by. He was very fond of the salmon with mayonnaise. He was also offered surströmming, the fermented herring of this coast, which can be smelt through a closed door. The king said no, thank you.`,
      source: 'https://foretagshistoria.se/foretagen/hotell-med-varldsrykte/',
    },
    skvader: {
      name: 'The hunter’s best story',
      icon: '🐰',
      difficulty: 'medium',
      clue: 'On the hill north of the river, old houses have been brought together. So have two animals.',
      fact: 'At a dinner in Sundsvall a hunter, Håkan Dahlmark, said he had once shot a hare with the wings and tail of a grouse. His friends never let him forget it. In 1918 a man who stuffed animals made one, and it is still in the museum on Norra berget. It is a skvader.',
      more: `It was in 1874, he said, somewhere north of the town. For his birthday in 1907 he was given a painting of it. He left the painting to the museum, and there it might have ended. But a man from the museum met Rudolf Granberg, who stuffed animals for a living, and asked if he could make the real thing. He could. The front is a hare, and the back is a wood grouse, the big black bird that is called tjäder in Swedish.

Since then the word has gone out into the world on its own. If two things in Sweden are put together that do not belong together, the result is a skvader. In the 1950s there was one on wheels: bus in front, lorry at the back.`,
      source: 'https://en.wikipedia.org/wiki/Skvader',
    },
    tower: {
      name: 'Lovely weather over there',
      icon: '🗼',
      difficulty: 'hidden',
      clue: 'A flat place far to the north, by the river. A room there has no windows, and an excellent view.',
      fact: 'The people who guide the planes at [Örnsköldsvik](ornskoldsvik) airport are not in Örnsköldsvik. Since 2015 they have been sitting here, some 140 kilometres away, in a room without windows. Fourteen cameras show them everything, even the birds. It was the first in the world.',
      more: `A small airport needs a control tower, but not many planes come. So the tower stayed in Örnsköldsvik as a mast full of cameras, and the people moved to Sundsvall.

The pictures join into one long view around the room. Microphones bring the sound, so that they hear the engines too. Puffs of air keep the glass clean of rain and flies. And the machine helps to look: it draws a small box around everything that moves, whether that is a plane, a car or a bird that has not asked for permission to land.

Only the weather can confuse you a little. It is somebody else’s.`,
      source: 'https://www.aerosociety.com/news/remote-control/',
    },
  },
})

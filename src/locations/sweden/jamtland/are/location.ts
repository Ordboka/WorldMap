import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Åre',
  kind: 'area',
  tagline: 'A village, a frozen lake and one very large mountain. People have been going up it for no good reason since 1892.',
  coords: [63.399, 13.08],
  sights: {
    railway: {
      name: 'Bergbanan, the mountain railway',
      icon: '🚞',
      fact: 'In 1910 the farming village of Åre got a railway up its mountain, to become Sweden’s Davos. Two carriages hang on one cable: when one goes up, the other comes down and helps to pull. They still do, and they always meet in the middle.',
      more: `The engineer Carl Olof Rahm wanted a proper winter resort, with grand hotels, curling and bobsleighs. Skiing was one of the things you could also do.

The railway is about 800 metres long and was the first thing on this mountain that carried people up. It was meant to go much higher, but the money ran out at the first stop, by the hotel Fjällgården. The rest of the way had to wait until 1976, when the cable car was built. By then hardly anybody asked about the curling.

The two station houses, dark wood with white window frames, are protected. So is the short street from the ordinary railway station to the lower one. It is called Grottan, the Cave.`,
      source: 'https://aresweden.com/en/are-bergbana/',
      at: [-2.75, 6.5, 1.65], size: [1, 1],
    },
    skutan: {
      name: 'Åreskutan, and waffles at the top',
      icon: '🧇',
      fact: 'There has been a café on the summit, 1,420 metres up, since 1892. It has no running water. Whoever bakes the waffles carries up the milk and the cream, and takes the rubbish down again. The wind can blow at 60 metres a second.',
      more: `The cable car stops at 1,274 metres. The last stretch is on foot, over rocks in summer and over whatever the wind has made in winter. It covers everything in thick white ice, the mast beside the hut most of all.

The hut has burnt down several times, because thunderstorms like a summit too. It was always built again. On a clear day you can see for miles in every direction. On other days you can see your waffle.

Skiers go down from here on more than one side of the mountain. The village, the lake and the railway are all on the south side, where the sun is.`,
      source: 'https://lundhags.com/se/story/food-and-cooking/swedens-highest-cafe',
      at: [2.05, -12, 10.1], size: [1.8, 1.8],
    },
    tannforsen: {
      name: 'Tännforsen, standing still',
      icon: '🧊',
      fact: 'In spring up to 400 cubic metres of water a second come down here, over a drop of nearly 40 metres. In winter the waterfall slowly turns into a blue-green sculpture of ice. Sometimes it grows so thick that people can walk inside it.',
      more: `Tännforsen is often called the largest waterfall in Sweden. It is almost 60 metres wide, and lies a good deal further west of the village than it looks from here.

People came to see it as soon as there was a road. [King Karl XIV Johan](karljohan) opened that one, to Norway, in 1835. In the 1940s there were plans to lead the water through a power station. People here said no for a long time, and since 1971 the waterfall and the forest around it have been protected.

The ice is different every year, and some winters it is not safe to go in. Behind it the water goes on falling, and you can hear it.`,
      source: 'https://aresweden.com/en/tannforsen-swedens-largest-waterfall/',
      at: [-14.1, 1.6, 2.75], size: [2.6, 1.8],
    },
    race: {
      name: 'The race hill',
      icon: '🎿',
      fact: 'The best alpine skiers in the world raced for medals here in 1954, 2007 and 2019. The first time, a Norwegian, Stein Eriksen, won three golds. Sweden got two bronzes, and one of them went to Sarah Thomasson, who only had to walk home.',
      more: `The first downhill race in Åre was held in 1919, on a course more than five kilometres long. The first tow lift came twenty years later, so until then you climbed for most of your fun.

For the world championships of 1954 there was a new lift in which people stood in baskets, and the king came to open the games. The combined event was not even skied. It was worked out on paper, from the results of the others.

Since 1996 there have been lamps along one of the slopes, Gästrappet. In the middle of winter it gets dark in the early afternoon, and it would be a pity to go in.`,
      source: 'https://en.wikipedia.org/wiki/FIS_Alpine_World_Ski_Championships_1954',
      at: [-6.1, 3.6, 1.75], size: [2, 1.6],
    },
  },
  secrets: {
    air: {
      name: 'Guests of the air',
      icon: '😮‍💨',
      difficulty: 'easy',
      clue: 'East of the church some people lie in a row in the snow, in deckchairs. They are working hard, even if it does not look like it.',
      fact: 'When the railway came in 1882, so did Åre’s first tourists. They did not ski. They had bad lungs, and came to breathe. In the village they were called air guests.',
      more: `Clean mountain air was one of the few things a doctor could offer for weak lungs. Åre had plenty of it, and now also a train to it. Hotels followed, a restaurant at the station in 1888, and in 1891 a tourist office.

For a long time most guests came in summer. It took until the early 1970s before winter caught up. The road along these hotels is still called Kurortsvägen, Health Resort Road.`,
      source: 'https://aresweden.com/en/are-history/',
    },
    hat: {
      name: 'The saint in a soldier’s hat',
      icon: '⛪',
      difficulty: 'medium',
      clue: 'Somebody in the door of the old stone church is very old, very holy and dressed for the wrong century, at least at the top.',
      fact: 'The wooden [Saint Olav](olav) in the church is from the 1300s, and had lost his crown. In 1719 a farmer’s son who had come home disabled from the war was asked to carve a new one. He gave the king a soldier’s hat, like the one he had worn himself.',
      more: `The young man had served in General Armfeldt’s army, which had marched to Norway the year before. Many of those who went with him did not come back. Nobody knows what he was thinking when he made a three-cornered hat instead of a crown. It may have been in honour of the Swedish king, [Karl XII](karl12), who had been shot that winter.

Olav was a king of Norway, and pilgrims on their way to his grave in Trondheim stopped here. The church was built for them and for the farmers, in the second half of the 1100s. It is the only medieval stone church in the Scandinavian mountains. The bell tower with its onion roof is from the 1750s.

He still wears the hat.`,
      source: 'https://www.svenskakyrkan.se/harnosandsstift/are-gamla-kyrka',
    },
    bike: {
      name: 'The short cut',
      icon: '🚲',
      difficulty: 'hidden',
      clue: 'There is a rope across the big waterfall in the west. What is parked at the end of it does not belong on a rope.',
      fact: 'In the summer of 1953 Calle Thoresson rode a bicycle across Tännforsen on a rope. Under the bicycle hung Kjell Zetterström, to keep the balance. Half-way across the rope went slack, and Kjell went into the water for a moment. Both got across.',
      more: `A weight below the rope is what makes a bicycle on a rope possible at all: as long as the heaviest part hangs under it, the whole thing wants to stay upright. It is sound physics. It is less pleasant if you are the weight.

It was summer, and the river was wide awake. In winter the crossing would have been drier, and a good deal less talked about. Please do not try either.`,
      source: 'https://aresweden.com/en/tannforsen-swedens-largest-waterfall/',
    },
    wheel: {
      name: 'What Anna picked up',
      icon: '🪨',
      difficulty: 'medium',
      clue: 'Up in the forest in the east stands a wheel as high as a house. It all began with somebody looking at a stone.',
      fact: 'In 1744 Anna Larsdotter from the village of Björnänge found copper on the back of the mountain. The mine at Fröå was opened the same year and worked, on and off, until 1919. Its water wheel is nine and a half metres high.',
      more: `The ore lay in thin sheets, often only a few centimetres thick. All in all it became about 3,000 tonnes of copper.

The wheel is from 1859. Water came to it in a canal dug by hand. It moved a line of wooden rods, 200 metres long, that rocked back and forth through the forest and worked two pumps down in the shaft, so that the miners kept their feet more or less dry.

In 1910 there was a great deal of American money and new machinery. Nine years later it was over. The buildings and the wheel have been put in order again, and where there was a village of miners there is now a café.`,
      source: 'https://www.showcaves.com/english/se/mines/Froea.html',
    },
  },
})

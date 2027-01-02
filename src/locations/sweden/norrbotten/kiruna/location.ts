import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Kiruna',
  kind: 'area',
  tagline: 'A town in the far north that is moving out of the way of its own mine, with the church on wheels.',
  coords: [67.8535, 20.255],
  was: ['sweden/norrbotten#church'],
  sights: {
    church: {
      name: 'The church that took the road',
      icon: '⛪',
      fact: 'Kiruna sits on top of an iron mine, and the ground is giving way. So the town is moving. In August 2025 its wooden church, all 672 tonnes of it, was rolled five kilometres down the road in one piece. It took two days.',
      more: `The church is from 1912, and its shape has something of a [Sámi](sami) hut and something of a Norwegian stave church. It is 40 metres wide. It was lifted onto two rows of trailers with a great many wheels, and a man with a joystick walked it out of the old town at half a kilometre an hour. The road had been made wider for it, from nine metres to 24.

Large crowds stood along the way, and the whole trip was live on television. The painting over the altar, by a prince, and the organ with its 2,000 pipes stayed inside. The mine invited everybody to church coffee, and hoped for the world record in that too.

It used to stand with its altar in the east, as churches do. Now it stands the other way round, so that it goes on facing the town. The bells have a tower of their own, and followed a week later.`,
      source: 'https://www.rnz.co.nz/news/world/570468/historic-swedish-church-on-the-move-in-logistical-feat',
      at: [6.95, 2, 1.5], size: [1.7, 0.9],
    },
    mine: {
      name: 'The mine that goes bang at night',
      icon: '💥',
      fact: 'This is the biggest underground iron mine in the world. The ore is one enormous slab, four kilometres long and at least two deep, and it is the reason there is a town here at all. Every night, after one o’clock, the next piece of it is blown loose.',
      more: `The mountain is called Kiirunavaara, and the ore in it is magnetite, a black stone so full of iron that a magnet sticks to it. The slab is 80 metres thick or more, and it does not stand up straight. It leans in under the town. From the 1890s it was dug from the top, in the open. For more than half a century the miners have followed it down underground. The road to the bottom is so long that it takes about an hour to drive.

When ore is taken out, the rock above it cracks and sinks, and the cracks come closer to the houses with every level. That is why the town is moving.

The bang comes between a quarter past one and a quarter to two, when everybody is out of the way. In town, people can sometimes feel it in their beds. Afterwards the air is full of gas, and fans have to blow for hours before anybody may go back. Trains without drivers fetch the ore, and lifts bring it up. In the works beside the mountain it is cleaned and rolled into small hard balls for making steel. Then it goes by train to the ships in Narvik, about 170 kilometres to the west, or in Luleå.`,
      source: 'https://www.mining-technology.com/projects/kiruna/',
      at: [-9.9, 8.2, 4.4], size: [8.4, 4],
    },
    clock: {
      name: 'The clock that came down from the roof',
      icon: '🕰️',
      fact: 'For more than fifty years this tower of iron stood on the roof of the old town hall. When the house had to go, the tower was taken down in six pieces and put up again here, next to the new one. It brought all of its 23 bells.',
      more: `The iron came out of Kiruna’s own mountain. The tower is 26 metres tall, and now stands on a golden foot of seven more. Every bell has a name and a poem by the writer Björn-Erik Höijer. While it was down anyway, the clock got new hands.

The round white house beside it is called Kristallen, “the crystal”. There is no corner for the snow to pile up behind, and a round house lets in more daylight than a square one. You need that here, where the sun does not come up at all for some weeks around Christmas.

The old town hall was known as “the town’s living room”, and had once been voted the best new building in Sweden. It was torn down. Its grand piano moved too.`,
      source: 'https://kiruna.se/download/18.380e5adc1759771dcdf1642/1604944297429/kristallen-broschyr-20190128.pdf',
      at: [10.2, 2.05, 2.8], size: [1.7, 0.9],
    },
    streets: {
      name: 'Streets that trip up the wind',
      icon: '🌬️',
      fact: 'When old Kiruna was planned in 1900, the streets were made to follow the hillside, so that the wind never got a good run. The new town has straight ones, in a hollow where cold air collects. In winter it can be ten degrees colder there.',
      more: `The planner was Per Olof Hallman. The man who asked him was [Hjalmar Lundbohm](lundbohm), who ran the mine and wanted a model town. It lay on a slope that faces south, above the coldest air, with small green spots at the crossings and not one big windy square. It is called the first town plan in Sweden that was made for the climate.

Researchers in Gothenburg have compared the two. The new houses are tall and the streets between them narrow, so the low sun has trouble reaching the ground for months. The big square lets the wind through. “A bloody wind tunnel”, somebody who lives there called it.`,
      source: 'https://gu.se/en/news/arctic-town-kiruna-is-colder-after-the-move',
      at: [-3.4, -1.9, 1.7], size: [1.6, 1.6],
    },
  },
  secrets: {
    rocket: {
      name: 'Mind your head',
      icon: '🚀',
      difficulty: 'easy',
      clue: 'In the forest in the north-east, two people out on skis have picked an interesting day for it.',
      fact: 'East of Kiruna, rockets are sent up to do experiments in space, and come down again in the wilds. There are more than thirty shelters out there, each with a heater and a radio, for walkers and berry pickers who happen to be in the way.',
      more: `The rocket range is called Esrange. Its rockets do not stay in space: they go up, float for some minutes, and fall back to earth. The part with the experiments hangs from a parachute. The land they come down on is empty and huge, and nearly empty is not empty.

A launch is announced beforehand, on the radio as well, and the roads are closed. The shelters are there just in case. In between, they make a very good place for a coffee break.`,
      source: 'https://www.atlasobscura.com/places/esrange-space-center-rocket-shelters',
    },
    ptarmigan: {
      name: 'White on white',
      icon: '🐦',
      difficulty: 'hidden',
      clue: 'The town is named after somebody. They are at home, north of the big road, but you would have to look the snow in the eye.',
      fact: 'Giron is the [Sámi](sami) word for a ptarmigan, a bird that turns white in winter. The mountain is named after it, and Kiruna after the mountain. On cold days the birds dig themselves into the snow, where it is warmer, and wait.',
      more: `The mountain is called Gironvárri, “ptarmigan mountain”, in Northern Sámi, and Kiirunavaara in Finnish. When the mine got a town, it got the short version.

In summer the bird is brown and grey like the stones. In winter only the eyes, the beak and the edge of the tail stay black. It even has feathers on its feet. They work as snowshoes.`,
      source: 'https://audubon.org/news/ptarmigan-may-be-tops-adapting-winter-weather',
    },
    mushrooms: {
      name: 'The other harvest',
      icon: '🍄',
      difficulty: 'medium',
      clue: 'Not everything that came out of the mountain was iron. Look for the room where somebody waters the dark.',
      fact: 'In the 1980s a miner began to grow shiitake, a Japanese mushroom, in an empty passage 540 metres down in the mine. It is never winter there. For more than thirty years they came up by the crate, and ended on plates in town.',
      more: `His name was Sven-Ivan Mella. Mushrooms like it dark, damp and always the same, and the weather in Kiruna is none of those things. In a good week there were about a hundred kilos.

The last ones were picked in January 2019. The mine could no longer promise that the old passages were safe.`,
      source: 'https://www.freshplaza.com/europe/article/9061231/swedish-underground-mushroom-nursery-forced-to-close',
    },
  },
  topics: {
    lundbohm: {
      name: 'Hjalmar Lundbohm',
      when: 'Geologist, the first manager of the mine',
      text: 'He came to look at the rock and stayed to build a town. In the next mining town people lived in shacks, and he wanted none of that. So he sent for some of the best planners and architects in the country, and got a prince to paint for the church. His wooden house has been moved too. It now stands at the foot of the hill Luossavaara.',
      source: 'https://kiruna.se/arkiv/samlingssidor/in-english/kiruna---a-model-community.html',
    },
  },
})

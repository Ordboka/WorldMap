import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Kalmar',
  kind: 'area',
  tagline: 'Forest, a sound, and then Öland: a long flat island with hundreds of windmills. It is the first week of October, and the pumpkins are out.',
  coords: [57.2, 16.0],
  sights: {
    mills: {
      name: 'The mills of Öland',
      icon: '🌾',
      fact: 'When the wind changes on Öland, you turn the mill. The whole house sits on one thick post, and the farmer walks it round by a long beam at the back. Around 1850 the island had some 2,000 of them. A priest wrote that every farmer had two: one for wheat, one for rye.',
      more: `These are post mills, a very old model. Sweden has had them since around 1300. There was hardly any running water on the island to drive a wheel, but there was always wind.

In the parish of Vickleby alone there were 77. Another priest said the oak forest there had been used up to build them, so that you now saw mills in a row instead of trees.

Bigger mills took over around 1900, then steam, and then the farmer’s own tractor. When the island’s mill society counted a while ago, 351 were left. Most stand in rows beside the road, as they do here at Lerkaka.`,
      source: 'https://alltpaoland.se/en/articles/vaderkvarnar/',
    },
    fort: {
      name: 'The fort that needed more room',
      icon: '🐑',
      fact: 'On a plain with nothing to hide behind, people on [Öland](oland) built round walls to hide inside. Eketorp went up around the year 400. In the next century it was too small. So they took the ring apart, stone by stone, and put it up again further out.',
      more: `The first ring was 57 metres across, and the second 80. Inside stood about fifty small houses and stalls, wall to wall, with their back against the big wall and a well in the middle. The land is so flat that an enemy could come from anywhere, and a circle looks everywhere at once.

In the 600s everybody left, and nobody knows why. Four hundred years later people came back, put up houses of wood, and added one more wall on the outside. Then they left as well.

There are nineteen forts like this on the island, and this is the only one that has been dug out completely. It took ten years, until 1974, and more than 24,000 things turned up. Afterwards the wall was built once more, for visitors.`,
      source: 'https://en.wikipedia.org/wiki/Eketorp',
    },
    birds: {
      name: 'Långe Jan, and the millionth bird',
      icon: '🐦',
      fact: 'Tall John is Sweden’s highest lighthouse, 42 metres, on the last bit of [Öland](oland). Birds going south gather here before they cross the sea, and get a numbered ring on the leg. At 14.40 on 28 September 2007 it was a robin’s turn. It was number one million.',
      more: `The bird station has been in the old lighthouse garden since 1946. The birds fly into soft nets, somebody notes how old they are and in what shape, and a moment later they are on their way again. Around 25,000 a year get a ring.

Each ring has a number of its own. When somebody else catches the bird, or finds it, the number tells where it has been. More than 14,000 have been reported, and that is how people know where the birds of Scandinavia spend the winter.

The lighthouse was first lit on 1 November 1785, with an open fire on top. It was built with stone from an old chapel, probably by Russian prisoners of war.`,
      source: 'https://sv.wikipedia.org/wiki/Ottenby_f%C3%A5gelstation',
    },
  },
  secrets: {
    stone: {
      name: 'Sorry about the stone',
      icon: '🪨',
      difficulty: 'easy',
      clue: 'A bare round island, alone in the sound. Leave it as you found it.',
      fact: 'Take a stone from the island of Blå Jungfrun and bad luck follows you until it is back. So they say, and every year the town of Oskarshamn gets stones in return from visitors who would rather not risk it. The town makes sure they go home.',
      more: `The name means the Blue Maiden. It is a dome of granite 86 metres high, with caves, trees that are hundreds of years old, and a labyrinth laid out in stones. Since 1926 it has been a national park, so taking stones is not a good idea in any case.

Sailors kept away, and did not like to say what the place was really called. According to an old belief, all the witches fly here on the Thursday before Easter for a party. In 1741 the botanist [Carl Linnaeus](linnaeus) came to look. He met no witches, but he thought it one of the most dreadful places in the world.

At Easter, Swedish children still dress up as witches and go from door to door for sweets.`,
      source: 'https://www.visitsmaland.se/en/discover/bla-jungfrun/',
    },
    thermo: {
      name: 'A village that is proud of its weather',
      icon: '🌡️',
      difficulty: 'easy',
      clue: 'There is a roundabout in the forest where you never have to ask how warm it is.',
      fact: 'Målilla has 1,400 people and a thermometer 15 metres high. On 29 June 1947 it was 38 °C here, a Swedish record that has stood for generations. It has also been −33.8. Soon after the thermometer was put up in 2000, somebody drove into it and it needed a new bulb.',
      more: `Målilla shares the record with Ultuna near Uppsala, which had 38 °C in 1933. In July 2022 Målilla nearly broke it again, with 37.2.

It is the cold nights that go with the hot days that make the place special, and it is known as the temperature capital of Sweden.`,
      source: 'https://en.wikipedia.org/wiki/M%C3%A5lilla',
    },
    carver: {
      name: 'The man in galoshes',
      icon: '🪵',
      difficulty: 'medium',
      clue: 'Outside a shed in Oskarshamn somebody is whittling. His neighbours would like to know what is so funny.',
      fact: 'Axel Petersson carved the farmers around him in rough, crooked wood, and sold them for 25 öre each. He always wore galoshes, rubber overshoes, because he was sure they would save him from lightning. At 40 he was suddenly famous, from Stockholm to New York.',
      more: `He is known as Döderhultarn, the man from Döderhult, which is the parish where he was born in 1868. School went badly. His mother tried to send him to America, but he got no further than Malmö, where he gambled the ticket money away.

He used alder wood, because he thought it had the right colour for a farmer. A few cuts were enough for a sore back, a new hat or somebody being pleased with himself. “My old men were no good unless I cut them roughly,” he said.

In 1909 a magazine editor in Stockholm bought two boxes of figures and showed them. Two years later there was a museum in Oskarshamn, and it is still there.`,
      source: 'https://sv.wikipedia.org/wiki/D%C3%B6derhultarn',
    },
    wels: {
      name: 'Old friends',
      icon: '🐟',
      difficulty: 'medium',
      clue: 'By a quiet bend of the river Emån somebody is waiting on a jetty with a measuring tape. They have known each other for a long time.',
      fact: 'The wels catfish in the river Emån grows so slowly that it can get as old as you. Researchers caught, marked and measured them for fifteen years. One of 150 centimetres is about 40 years old, and the biggest they met twice, at 195, was around 70.',
      more: `It is Sweden’s largest lake fish, and it lives wild in only three places in the country. This river is one of them. It has no scales, a very wide mouth, tiny eyes that do not see much, and long whiskers that taste the water. It can even taste with its skin.

By day it stands still under roots and water lilies. At night it goes out. In winter it does nothing at all.

The mother leaves the eggs on roots under water, and then it is the father who stays, and fans fresh water over them with his tail until they hatch.

It likes the water to be warm, so up here it is slow to grow up, and slow to grow old. It is protected: if you get one on the hook, you say sorry and let it go.`,
      source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9110724',
    },
  },
})

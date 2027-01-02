import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Skåne',
  kind: 'area',
  tagline: 'The far south, flat and yellow and full of good things to eat. It was Danish until 1658.',
  coords: [55.867, 13.942],
  secrets: {
    stork: {
      name: 'The storks are back',
      icon: '🪺',
      difficulty: 'easy',
      clue: 'By the lake in the middle of the county, somebody very tall has moved in on a roof.',
      fact: 'Storks nested on the farms of Skåne for centuries. Then nine tenths of the wetlands were drained to grow crops, the frogs went, and in the 1950s so did the last stork. People have been bringing them back ever since. Now they nest here again.',
      more: `Volunteers raise storks in large pens and let the young ones go together, in summer. In a crowd they dare to fly to Africa. On their own they tend to stay, and a Swedish winter is no place for a bird that lives on frogs.

Those that make it stay away for about three years. Then many find the way back to Skåne to build a nest of their own. A platform on a pole, or on a roof, helps them decide. All the storks that breed in Sweden breed in this county.`,
      source: 'https://en.nordensark.se/conservation/white-stork/',
    },
    ystad: {
      name: 'Somebody is awake in Ystad',
      icon: '📯',
      difficulty: 'medium',
      clue: 'In a harbour town on the south coast everybody is asleep, except for one man up in the church tower.',
      fact: 'Since 1748 a watchman has looked out over Ystad from the tower of St Mary’s church. He was there to spot fires and smugglers. All night long, four times an hour, he blew a horn in all four directions, so the town could hear that somebody was awake. He still does it.',
      more: `The signals tell the time. One blast in each direction is a quarter past, two is half past, and four is the full hour. If something was wrong, he hung out a red lamp in the direction of the trouble. By day he used a flag.

He was well advised to stay awake. In the Middle Ages, they say, a watchman who fell asleep up there lost his head.

These days the town employs him mostly because everybody likes it. He starts at a quarter past nine in the evening, or an hour earlier in summer, and stops at midnight. Other towns gave up their watchmen long ago.`,
      source: 'https://www.svenskakyrkan.se/ystad/tornvaktaren-i-sta-maria-kyrka',
    },
    tura: {
      name: 'A trip to nowhere',
      icon: '🦐',
      difficulty: 'easy',
      clue: 'Off Helsingborg a ferry goes to Denmark, and back, and to Denmark. Some of the passengers never seem to get off.',
      fact: 'The ferry from Helsingborg to [Helsingør](helsingor) in Denmark takes 20 minutes. Many people go all the way there and do not get off. They have a meal while the boat goes back and forth. In Helsingborg there is a word for this, “tura”, and it has been used since the 1950s.',
      more: `You can stay on board for as many crossings as you like. One round is a tura. Most people find that they need two, or three.

People have crossed here for as long as anybody has written about it. Around 1070 a German churchman, Adam of Bremen, noted that the shortest way from Zealand to Skåne was the one to Helsingborg. A letter from 1414 says that the town must keep ferries going. In those days it was all Denmark, on both sides, so nobody went abroad for lunch.

The Danes are only about five kilometres away. On a clear day you can see them waiting.`,
      source: 'https://ch.lu.se/en/student-life/discover-helsingborg',
    },
    spettekaka: {
      name: 'A cake that needs a saw',
      icon: '🎂',
      difficulty: 'medium',
      clue: 'On a farm in the middle of the south, something tall is going round and round beside a fire.',
      fact: 'Spettekaka means “cake on a spit”. Eggs, sugar and potato flour are poured, a little at a time, over a cone that turns by the fire for hours. It comes out as a tower of brittle lace, and you serve it with a hacksaw: a knife would shatter it.',
      more: `You saw out small windows and leave the rest standing for as long as you can. No big party in Skåne used to be complete without one. It was served at the royal court as early as 1642.

The cake does not travel well. In 2019 some proud people from Skåne got up at half past three in the morning and drove one to a food fair in Berlin, very carefully. It arrived whole. Then somebody knocked it over while they were unpacking.

The tallest one was baked in Sjöbo in 1985, in one piece. It measured 3.6 metres.`,
      source: 'https://www.thelocal.com/20190118/spettekaka-fragile-southern-swedish-delicacy-driven-to-berlin-but-crushed-on-arrival',
    },
    apples: {
      name: 'A painting you could eat',
      icon: '🍎',
      difficulty: 'medium',
      clue: 'Follow the east coast to the orchards at Kivik, and look for the largest easel you have ever seen.',
      fact: 'Every autumn the apple growers of Kivik hold a market, and somebody makes a picture for it out of nothing but apples. The one in 2008 was as big as a small flat: 104 square metres, 35,000 apples of nine kinds, and 70,000 nails to hold them.',
      more: `The colours are all real. Red, yellow, green and nearly black are simply different sorts of apple, and an artist plans the picture with those instead of paint. The one in 2008 was of Pomona, the Roman goddess of fruit trees.

The market has been held since 1988. The unveiling of the picture is the high point of it, and people come to look at it for two weeks afterwards.`,
      source: 'https://www.thelocal.se/20080928/14616',
    },
  },
  sights: {
    ales: {
      name: 'Ales stenar',
      icon: '🪨',
      fact: 'A ship made of stones, on a cliff above the [Baltic Sea](baltic). There are 59 of them, about five tonnes each, and the ship is 67 metres long. It was set up some 1,400 years ago. Nobody knows for whom, or where they were meant to be sailing.',
      more: `Stone ships are found in many places around the Baltic, and most of them are graves. This is the largest one left in Sweden. The tallest stones stand at the two ends, where a real ship has its stem and stern.

Some people are sure that it is a calendar: seen from the middle, the midsummer sun goes down over one end, and the midwinter sun comes up over the other. Most archaeologists shake their heads. When the heritage board put up new signs in 2007, they gave both sides, without choosing.

You walk up from the fishing village of Kåseberga. It is usually windy.`,
      source: 'https://sv.wikipedia.org/wiki/Ales_stenar',
    },
    ven: {
      name: 'The castle of the stars',
      icon: '🔭',
      fact: 'On the [island of Ven](ven) the nobleman Tycho Brahe built an observatory in 1576. There were no telescopes yet. He had enormous instruments, a pair of good eyes, and a nose made of brass, because he had lost his own in a duel about mathematics.',
      more: `The king of Denmark, who owned the island then, paid for it: at one point one per cent of everything the country earned went to Tycho’s stars. He called the castle Uraniborg. There was a garden, a print shop, a paper mill, and a small prison for difficult guests. He also had a tame elk. It is said to have drunk a great deal of beer at a dinner in Landskrona and fallen down the stairs, and that was the end of the elk.

Night after night he wrote down where everything was. In 1597 he fell out with the next king and left. His last assistant, Johannes Kepler, used the numbers to work out how the planets really move.

The castle was pulled down soon after. The earth wall around it is still there.`,
      source: 'https://en.wikipedia.org/wiki/Tycho_Brahe',
    },
    nimis: {
      name: 'Nimis, in Ladonia',
      icon: '🪵',
      fact: 'In 1980 an artist began to nail driftwood together on a beach below the cliffs of Kullaberg. It took the authorities two years to find it. They wanted it gone. He kept building, and in 1996 he declared the beach an independent country.',
      more: `The country is called Ladonia. It covers one square kilometre and has a queen, a flag that is green with a green cross, and more than 31,000 citizens, nearly all of whom live somewhere else. Anybody can apply. Its language has two words.

Nimis is Latin for “too much”. It is a maze of planks with towers up to 15 metres tall, and some 160,000 nails have gone into it. Storms and fires have taken parts of it, and each time it was built again. The artist, Lars Vilks, died in 2021.

There are no signs. You follow yellow Ns painted on the trees, and climb down.`,
      source: 'https://en.wikipedia.org/wiki/Ladonia_(micronation)',
    },
  },
  topics: {
    helsingor: {
      name: 'Helsingør',
      text: 'The Danish town on the other side of the Sound, four kilometres from Helsingborg. In English it is called Elsinore, and Shakespeare put Hamlet in its castle.',
      source: 'https://en.wikipedia.org/wiki/Helsing%C3%B8r',
      coords: [56.036, 12.608],
      across: 100,
    },
    ven: {
      name: 'Ven',
      text: 'A Swedish island in the middle of the Sound, halfway to Denmark, with fewer than 400 people. In Tycho Brahe’s day it was Danish.',
      source: 'https://en.wikipedia.org/wiki/Ven_(Sweden)',
      coords: [55.906, 12.695],
      across: 80,
    },
  },
})

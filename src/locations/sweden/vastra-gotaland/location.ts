import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västra Götaland',
  kind: 'area',
  tagline: 'Pink rock and salt water on one side, a lake like a sea on the other, and in between a plain where the cranes come to dance.',
  coords: [57.8, 12.75],
  secrets: {
    lobster: {
      name: 'First is always first',
      icon: '🦞',
      difficulty: 'easy',
      clue: 'Out on the coast, below the red boathouses, somebody in a small boat keeps looking at the clock.',
      fact: 'Nobody in Sweden may fish for lobster before seven o’clock on the first Monday after 20 September. The next morning the first ones are auctioned in Göteborg. In 2012 they went for 102,000 kronor a kilo, about 15,000 dollars.',
      more: `Minutes later the next lobsters cost 300 to 500 kronor. So why pay two hundred times more? “First is always first,” said the man who did it, and admitted that there was some prestige in it too. He had been ready to go higher. Those lobsters were sold again, for charity.

The rules are strict. Six pots each, unless it is your job. Anything shorter than nine centimetres, from the eye to the end of the shield, goes back. So does every female with eggs, so that there will be lobsters next year.

And each pot must have an escape hatch tied up with cotton thread. If the pot is lost, the thread rots, the hatch opens, and whoever is inside can walk home.`,
      source: 'https://www.thelocal.com/20120925/43432',
    },
    belt: {
      name: 'Three points',
      icon: '🚗',
      difficulty: 'medium',
      clue: 'Between Göteborg and Borås a car without a roof is about to brake. Hold on to your hat.',
      fact: 'In 1959 Nils Bohlin, an engineer at Volvo in Göteborg, drew the belt that crosses both chest and hips and closes with one hand. The company let every other car maker use the idea for nothing. It is said to have saved a million lives.',
      more: `Before Volvo he had worked for Saab, on ejection seats. There the trick is to get a pilot out of a plane as fast as possible. In a car it is the other way round.

Cars had belts before, but most of them went across the lap only, and the rest of you went on forwards. His has three points: one at the shoulder and one at each hip. It worked so well because it was easy, and people do what is easy.

A few years later he went through 28,000 accidents in Sweden. Nobody who wore the belt had died in a crash below 60 miles an hour, which is 97 kilometres an hour.`,
      source: 'https://www.volvogroup.com/en/about-us/heritage/three-point-safety-belt.html',
    },
    aqueduct: {
      name: 'A boat on a bridge',
      icon: '🛥️',
      difficulty: 'hidden',
      clue: 'In the forest west of the big lake, at Håverud, a boat, a train and a car want to cross the same rapids.',
      fact: 'At Håverud the rapids were too strong, and the rock too loose, for ordinary locks. So since 1868 the boats have had a bridge of their own: an iron trough full of water, 33.5 metres long, right above the rapids. A railway and a road cross over it.',
      more: `The first plan was to unload every boat, put everything on a railway pulled by horses, and load it again on the other side. Then they asked Nils Ericson, who had built canals and railways all over Sweden. Many thought his iron trough more than a little daring, but he was not somebody you argued with.

The plates were put together on the bank, with 33,000 rivets, and the whole thing was slid out over the water. The king came to open it. They say that not one of the rivets has had to be replaced.

The canal joins the long lakes of [Dalsland](dalsland) with [Vänern](vanern). Most of it was there already: it only needed help in places like this.`,
      source: 'https://www.vastsverige.com/en/mellerud/produkter/akvedukten-i-haverud/',
    },
  },
  sights: {
    falls: {
      name: 'The falls at Trollhättan',
      icon: '🌊',
      fact: 'On most days this is a dry gorge: the river is busy making electricity. But for three days in July the gates are opened, six times a day. Then 300,000 litres of water come down every second, and people stand waiting for it with their cameras ready.',
      more: `Once the falls never stopped, and you could hear them all over the place. Mills and factories moved in to use the water. In the end two big power stations took nearly all of it, and the river was led around its own waterfall.

So now the falls have a timetable. The last time of the day is late in the evening, when it is dark. The best place is Oscarsbron, the bridge across the gorge.

Sometimes the water comes without being asked. When the big lake above is too full, the gates are opened on an ordinary day, and whoever happens to walk past is lucky.`,
      source: 'https://www.vastsverige.com/en/trollhattan-vanersborg/produkter/trollhattan-waterfalls/',
    },
    cranes: {
      name: 'The dance at Hornborgasjön',
      icon: '🪶',
      fact: 'Every spring thousands of cranes rest by this shallow lake on their way north. They eat, and they dance: wings out, a jump, a deep bow, and a tuft of grass thrown in the air. On one evening in April 2019 somebody counted 27,300 of them.',
      more: `Nobody has to dance, and there is no fixed time. It starts with one pair, and then it spreads. Researchers think that it keeps couples together. The noise is part of it: they trumpet, and you hear it from far away.

They used to come for the potatoes that were grown here for the distilleries. Now they are given barley instead, 120 tonnes a year, so that they leave the farmers’ fields alone. Volunteers count them every evening when they fly in to sleep.

The lake had to be saved for them. From 1802 on it was lowered five times to get more land, and all that came was reeds. In the 1990s the water was let back in.`,
      source: 'https://www.vastsverige.com/en/things-to-do/ten-things-you-probably-didnt-know-about-cranes/',
    },
    kinnekulle: {
      name: 'Kinnekulle',
      icon: '🍰',
      fact: 'This mountain is a layer cake. Sand, mud and shells settled on the floor of a sea here, one layer on top of the other. Then melted rock pushed in between them and set hard. That lid kept the cake safe while everything around it wore away.',
      more: `The lowest layers are about 540 million years old. First comes sandstone, then black slate, then grey and red limestone, and at the very top, 306 metres above the sea, a small hat of hard dark stone called diabase. It came up from below about 300 million years ago.

A thousand years of dead sea animals made one millimetre of limestone. In the old quarry you can stand in front of 40 metres of it and look for the squid that swam here. They wore pointed shells, like ice-cream cones.

There are more such mountains on the plain, all with flat tops. Together they are Sweden’s first UNESCO Global Geopark.`,
      source: 'https://www.vastsverige.com/lackokinnekulle/artiklar/geologiska-smultronstallen-pa-kinnekulle/',
    },
    tanum: {
      name: 'The rock carvings of Tanum',
      icon: '💏',
      fact: 'In the Bronze Age people knocked pictures into the smooth rock here: ships, bulls, hunters, a god of the weather, and a bride and groom. They kept adding to this one, at Vitlycke, for more than a thousand years. Nobody ever turned the page.',
      more: `The rock is 22 metres high and has nearly 300 pictures on it. In the area around it are about 510 such places, with tens of thousands of pictures. Together they are a [World Heritage Site](heritage).

The ice had polished the rock. All the carvers needed was a hard stone, a good deal of patience, and something to say. What that was, we can only guess. The bride and groom are in the middle of a kiss. Not far away swims a whale, the only one, on a rock full of ships.

The red paint is from our time, to help you see. Please do not walk on them: the oldest are close to 4,000 years old, and the rock is wearing thin.`,
      source: 'https://www.vastsverige.com/en/tanum/produkter/tanum-world-heritage/',
    },
    lacko: {
      name: 'Läckö Castle',
      icon: '🏰',
      fact: 'In 1298 a bishop built two or three houses behind a wall here, out in the lake. Then came the counts. In 1654 Magnus Gabriel De la Gardie began to add another floor, a church, a kitchen yard and rooms for the servants. Later he was banished from court.',
      more: `He was thirty when he got the castle, and [Queen Christina](christina) gave him one title after another. He and his wife owned more than a thousand farms. By the time he was finished Läckö had some 248 rooms, with battles on the walls and thirteen angels under the ceiling of the King’s Hall.

Then it was over. The crown took back much of what it had given away to people like him, and the castle was emptied little by little. The last furniture was sold at an auction in 1830.

The state looks after it now. Some of the furniture has come home, and for a few weeks each summer there is opera in the courtyard.`,
      source: 'https://www.lackoslott.se/en/the-castle/history/',
    },
  },
  topics: {
    bohuslan: {
      name: 'Bohuslän',
      text: 'The old province on the coast north of Göteborg, all the way up to Norway: bare rock, fishing villages and a great many islands. It was Norwegian until 1658.',
      source: 'https://en.wikipedia.org/wiki/Bohusl%C3%A4n',
      coords: [58.35, 11.75],
      across: 260,
      area: true,
    },
    dalsland: {
      name: 'Dalsland',
      text: 'A small old province between Lake Vänern and Norway, mostly forest and lakes. It has one town.',
      source: 'https://en.wikipedia.org/wiki/Dalsland',
      coords: [58.95, 12.2],
      across: 260,
      area: true,
    },
  },
})

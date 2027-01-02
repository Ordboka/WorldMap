import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Jönköpings län',
  kind: 'area',
  also: ['Jönköping'],
  tagline: 'Stony fields, dark woods, and somebody in every shed who is busy making something.',
  coords: [57.616, 14.288],
  secrets: {
    mower: {
      name: 'From rifles to robots',
      icon: '🤖',
      difficulty: 'easy',
      clue: 'By the waterfall in Huskvarna, something small is going round and round on its own. Nobody has told it that the summer is over.',
      fact: 'This waterfall has driven a factory since 1689. It made rifles first. When nobody wanted more, the same machines turned out to be good at sewing machines. Then came mincers, bicycles, motorcycles, chainsaws, and in 1995 the first robot lawnmower in the world.',
      more: `Rifles need holes and screws that are exactly right, and so does a sewing machine. The factory began with those in 1872 and with kitchen things two years later. More than 12 million of its meat mincers were sold abroad.

Bicycles followed in 1896 and motorcycles in 1903. When people bought cars instead, the engines went into chainsaws. The first robot mower ran on sunshine. It took years before anybody took it seriously, and by 2017 a million of them had been sold.

The company writes its name the old way, Husqvarna. The town has changed to Huskvarna.`,
      source: 'https://www.husqvarnagroup.com/sv/node/595',
    },
    match: {
      name: 'The match that says no',
      icon: '🔥',
      difficulty: 'medium',
      clue: 'Outside Vetlanda, in the south-east, a very large matchbox is waiting for a man with cold hands.',
      fact: 'Early matches caught fire on anything, even in your pocket. A Swede, Gustaf Erik Pasch, moved half of the chemistry to the side of the box, so that a match only burns when you want it to. Two brothers in Jönköping made it work, and sold it to the world.',
      more: `The old heads had white phosphorus in them, which is poisonous and made the workers in the factories badly ill. Pasch used red phosphorus, which is not, and put it in the strip on the box. That was in 1844, but his matches were hard to make. Johan and Carl Lundström in Jönköping went on trying, and in 1855 they had a prize for them at the World Exhibition in Paris.

Their first factory by [Lake Vättern](vattern) is a museum now. Matches are still made in the county, here in Vetlanda, in the same place since 1907. They are of aspen, which burns with a calm flame.`,
      source: 'https://en.wikipedia.org/wiki/Match#Safety_matches',
    },
    lan: {
      name: 'Bring your own computer',
      icon: '🖥️',
      difficulty: 'hidden',
      clue: 'South of Jönköping there is a big hall without windows. It is the last weekend of November, and in there nobody has gone to bed.',
      fact: 'For more than twenty years, thousands of people carried their computers to this hall in Jönköping to play together, day and night. In November 2013 there were 22,810 visitors, and 8,714 had brought a computer. No party of the kind has been bigger.',
      more: `DreamHack began in the early 1990s with some friends from school in a basement in Malung, further north. It moved to the school canteen, then to a sports hall, and in 2001 to the Elmia halls in Jönköping. It came twice a year, in summer and in winter.

People brought screens, cables, sleeping bags, and some of them their own office chair. There were halls to sleep in, for those who thought of it. In the end it left the city, and the hall got some sleep.`,
      source: 'https://www.guinnessworldrecords.com/world-records/largest-lan-party',
    },
  },
  sights: {
    polkagris: {
      name: 'Gränna, the peppermint town',
      icon: '🍭',
      fact: 'In 1859 Amalia Eriksson was a poor widow with a baby. The town gave her leave to bake, and to sell a sweet of her own: a red and white stick of sugar and peppermint, the “polkagris”. She kept the recipe secret until she died, 98 years old.',
      more: `“Polka” is the dance, which was the latest thing at the time and goes round and round like the stripes. “Gris” means pig, and was a word for sweets.

Sugar, water and a drop of vinegar are boiled to 145 degrees and poured out on a cold table. Then comes the peppermint, and the lump is pulled and folded, again and again. The air that gets in turns it white. A strip that was coloured red goes on, and two hands roll it all into a long twisted rope while it is still warm.

About a dozen sweet shops do this along the main street, behind glass, so that you can watch. There is a world championship too. A perfect polkagris weighs exactly 50 grams.`,
      source: 'https://en.wikipedia.org/wiki/Polkagris',
    },
    oaks: {
      name: 'The oaks of Visingsö',
      icon: '🌳',
      fact: 'In the 1830s Sweden began to plant some 300,000 oaks on this island, so that the navy would never run out of wood for its ships. In 1975 the head of the navy was told that the first ones were ready. He thanked them, and said no.',
      more: `An oak needs about 150 years before it is good for a warship. Other trees were planted in between to make the oaks reach for the light, which is why they are so tall and straight. It went exactly to plan. Only, by then warships had been made of steel for a hundred years.

So the forest is still there, and it is one of the finest walks in the country. The oaks that are felled become floors and whisky barrels.

As for the island itself, people say that a giant called Vist threw a lump of earth into the lake, so that his wife could get across without wet feet.`,
      source: 'https://jkpg.com/en/visingso/the-oak-forest-on-visingso',
    },
    chaparral: {
      name: 'The Wild West of Småland',
      icon: '🤠',
      fact: 'When the Swedish telephone company wanted to get rid of 200,000 old poles, a dealer called Bengt Erlandsson took them. He had always dreamt of America, so he built himself a fort in the woods. Then came a saloon, a bank, a sheriff and a train.',
      more: `Very many people from Småland had [left for America](america) when the fields gave more stones than bread, and Bengt grew up with their stories. In the 1950s he went there himself, bought a car and drove around for months. The fort was only meant for his customers. But the neighbours came and peeped through the gaps between the poles, so in 1966 he made a gate and sold tickets.

The newspapers called him Big Bengt, and he wore a sheriff’s star until he was old. The place is called High Chaparral, after a television series. It stands next to one of the biggest bogs in southern Sweden.`,
      source: 'https://en.wikipedia.org/wiki/High_Chaparral_Theme_Park',
    },
  },
})

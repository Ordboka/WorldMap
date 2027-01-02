import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Värmland',
  kind: 'area',
  tagline: 'Long lakes, long forests, and people who would rather tell you a story than give you a short answer.',
  coords: [59.95, 13.35],
  secrets: {
    ironclad: {
      name: 'The island that thinks it is a ship',
      icon: '🚢',
      difficulty: 'easy',
      clue: 'By Filipstad in the east there is an island with a bench, two birches and a very pointed front.',
      fact: 'John Ericsson, born near Filipstad, designed the Monitor: an American warship of iron that lay almost under water, with a gun turret that turned. In 1873 the town took three islets in its river and made them into one, in the shape of the ship.',
      more: `He started early. At nine he built a small sawmill that ran on water. The blade had been the spring of a clock, and the shaft was cast from a broken pewter spoon. Later he was one of those who gave ships a propeller.

In the American Civil War the North needed an answer to an iron ship of the South, which had been built on the hull of the Merrimack. On 9 March 1862 the two met at Hampton Roads. Each carried so much iron that the cannonballs did little harm. After three hours both turned back, and people have argued ever since about who won. Navies all over the world stopped building warships of wood.

Ericsson died in New York in 1889. He had asked to be buried at home, and the American navy brought him across the ocean. He lies in Filipstad, and when the town celebrates John Ericsson Day, the battle is fought once more in its bay, with the sale of coffee.`,
      source: 'https://visitvarmland.com/filipstad/en/theme/i-john-ericssons-fotsteg',
    },
    elk: {
      name: 'Three years for one elk',
      icon: '🫎',
      difficulty: 'hidden',
      clue: 'Look in the wet forest along the Norwegian border. Somebody there has been sitting very still, for a very long time.',
      fact: 'A few elk (moose, to Americans) are born white all over, antlers too. Most of the ones in Sweden seem to live around here. Hans Nilsson, a local councillor in Eda, tried for three years to film one. In 2017 it walked out in front of him.',
      more: `They are usually not albinos: their eyes are dark. The white coat comes from a gene that both parents have to carry. Nilsson thought there were about fifty of them in this corner of Värmland. The whole of Sweden is said to have about a hundred, among some 400,000 brown ones, although nobody keeps a list.

There may be more of them in the years to come. Hunters like to leave them alone, and an elk here has few other enemies. A professor of elk compared it to breeding dogs: without meaning to, people are choosing which ones there will be.`,
      source: 'https://www.sciencealert.com/the-internet-is-freaking-out-over-this-bizarre-completely-white-moose',
    },
    cars: {
      name: 'Where the cars grew into the forest',
      icon: '🚗',
      difficulty: 'medium',
      clue: 'In the far south-west, right by the border, there are more headlights among the trees than there should be.',
      fact: 'In the 1950s it was hard to buy a car in Norway, but you could bring in spare parts. So two brothers at Båstnäs, just inside Sweden, took old cars to pieces and sold the pieces. What nobody bought is still there: hundreds of cars, with trees in them.',
      more: `Rune and Tore Ivansson had found just the right spot. Swedes sold them cars that would not go any further. Norwegians drove over the border and went home with an engine, a door or a pair of headlights. Some are said to have carried a whole car across that way, one part at a time.

In the 1980s it became easier to import cars to Norway, and the business came to an end. Moss settled on the dashboards, and birches came up through the bonnets. Not everybody likes what the rust does to the ground. But people come from far away to walk around with a camera, and the only rule is to leave everything where it is.`,
      source: 'https://foxenresort.de/en/autofriedhof-bastnaes/',
    },
  },
  sights: {
    marbacka: {
      name: 'Mårbacka',
      icon: '🪿',
      fact: 'Home of [Selma Lagerlöf](selma). Asked to write a geography book for schools, she sent a tiny boy around Sweden on the back of a goose. On 6 October he lands in this garden, where an owl attacks him. The person who saves him is the author.',
      more: `It is all in chapter 49. A woman has been trying to write a school book about Sweden since Christmas, and has not managed one line. She goes to see the old farm where she grew up, which her family has lost. In the moonlight she hears somebody scream, finds a boy the size of a hand fighting with an owl, and pulls them apart.

He tells her where he has been. “What luck,” she thinks, “to meet somebody who has travelled all over Sweden on the back of a goose! I shall write down what he tells me, and need not worry about the book any more.”

The boy is called [Nils Holgersson](nils), and the book came out in 1906 and 1907. Real life then did its best to keep up. In 1909 she won the [Nobel Prize](nobelprize), and with the money she bought the whole farm back. She turned the small house into this large one. It is open to visitors, and in her will she asked for it to be left just as it was.`,
      source: 'https://sv.wikisource.org/wiki/Nils_Holgerssons_underbara_resa_genom_Sverige/49',
    },
    crest: {
      name: 'Colin’s Crest',
      icon: '🏁',
      fact: 'For more than fifty years a world-class rally on snow was driven in these forests. On this bump in the road the cars took off. Every jump was measured, and the longest won a prize. The record is from 2016: 45 metres, or about ten cars in a row.',
      more: `The bump is named after the Scottish world champion Colin McRae, and the prize was given from 2008 on. Eyvind Brynildsen from Norway set the record. He was doing 165 kilometres an hour when he left the ground.

The rally started in 1950 as a summer race, moved to the winter in 1965 and came to Värmland in 1967. The tyres have about 380 steel studs each. The banks of snow along the road are useful: drivers lean the car on them in the bends. And everybody carries a shovel, for when they have leaned too much.

The winters became less certain. Since 2022 the rally has been held around Umeå, far up north. The bump is still here, and in summer you can drive over it. Slowly.`,
      source: 'https://en.wikipedia.org/wiki/Colin%27s_Crest',
    },
    raft: {
      name: 'A raft of your own',
      icon: '🪵',
      fact: '[Klarälven](klaralven) was the last river in Sweden where timber was floated down to the mills, until 1991. Now you can go that way yourself. You get a pile of logs and some rope, and nobody gives you any nails. When you have built your raft, you live on it.',
      more: `A small one is three metres by three and weighs almost a tonne. It takes about four hours. The logs lie on the bank, and you roll them into the water and tie them together there, in three layers. A raft twice that size takes about 400 metres of rope.

Then the river does the work, at some two kilometres an hour, in one great bend after another. There are beaches of sand to stop at. You have a paddle and a pole for when the raft wants to go somewhere else. At the end you untie the knots, and the logs wait for the next crew.

In 1957, the busiest year, about a million cubic metres of timber came down here. It had started in the 1700s.`,
      source: 'https://swedishpress.com/build-your-own-timber-raft-and-explore-klaralven/',
    },
  },
  topics: {
    klaralven: {
      name: 'Klarälven',
      text: '“The clear river”. It starts in the mountains, takes a long detour through Norway, winds down through Värmland, and runs into Lake Vänern at Karlstad. On the far side of the lake the same water goes on as Göta älv, and together the two are the longest river in the Nordic countries.',
      source: 'https://en.wikipedia.org/wiki/Klar%C3%A4lven',
      coords: [60.1, 13.45],
      across: 300,
      area: true,
    },
  },
})

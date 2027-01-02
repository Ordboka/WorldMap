import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Örebro',
  kind: 'area',
  tagline: 'The middle of the middle of Sweden, on a day in April when the weather cannot make up its mind.',
  coords: [59.33, 15.1],
  secrets: {
    hill: {
      name: 'The hill that is still hot',
      icon: '♨️',
      difficulty: 'easy',
      clue: 'South of Örebro the land is as flat as a table, except for one hill that nobody would light a pipe on.',
      fact: 'In the Second World War Sweden ran short of oil, so here it was cooked out of stone. The hot ash was tipped on a heap. The heap is 100 metres high now, and inside it can still be over 700 degrees. What rises from it is mostly steam.',
      more: `The stone is a kind of shale. The first oil came out of the ovens in April 1942, and the works went on until 1966, long after everybody could buy oil from somewhere else. What was left over went on top of the hill at about 600 degrees. In the 1970s people tried to put it out. The hill was not interested.

Now it is the highest point of the whole plain, and people like it. There is a kiosk, an open-air art show, a track for mountain bikes and a ski slope. The stairs have 427 steps, and some run up them for fun. A few corners are fenced off, because the ground is on fire.`,
      source: 'https://sv.wikipedia.org/wiki/Kvarntorpsh%C3%B6gen',
    },
    horses: {
      name: 'Three witnesses with hooves',
      icon: '🐎',
      difficulty: 'medium',
      clue: 'At a white manor in the west, near Karlskoga, somebody important lived. Ask those who eat hay.',
      fact: 'When [Alfred Nobel](nobel) died in 1896, he left his money for prizes, and a quarrel. Did he live in Paris, or here? His lawyer told a French court that a man lives where he keeps his horses. The horses were in this stable. The [Nobel Prize](nobelprize) was safe.',
      more: `Nobel, who invented dynamite, had a fine house in Paris and another by the sea in Italy, where he died. But he had bought the ironworks at Bofors and done up the manor next to it, Björkborn, with a laboratory of his own. And his Russian horses had moved in too. There were three of them, they say, all stallions.

It mattered a great deal. Under French law the will might have fallen because it was not written in the proper form. The little country court in Karlskoga approved it in 1897, and the first prizes were given out in 1901. The manor is a museum now.`,
      source: 'https://sverigesradio.se/artikel/6334775',
    },
    loka: {
      name: 'The king has to finish his water',
      icon: '🤢',
      difficulty: 'hidden',
      clue: 'Between two small lakes in the north-west there is a well. The gentleman beside it is not enjoying himself.',
      fact: 'In 1761 King Adolf Fredrik came to Loka to cure his headache with water from the well. It made him sick, and his doctor said stop. The queen called a council, which decided that it had cost the state too much to stop now. He drank on. The headache went.',
      more: `People had been coming to Loka since 1720. They drank the water, sat in wooden tubs, and were rubbed with black mud from the lakes. For the king’s visit a kitchen was built specially, and it is still there. He was so pleased in the end that he came back the next year, and they fired cannons to greet him.

His son, [Gustav III](gustav3), came here too. He is said to have planned his takeover of the country at the well, and called himself the gardener of Loka. Today it is a hotel with a spa. Nobody makes you finish your glass.`,
      source: 'https://sv.wikipedia.org/wiki/Loka_brunn',
    },
  },
  sights: {
    yard: {
      name: 'The wagons of Hallsberg',
      icon: '🚃',
      fact: 'The biggest marshalling yard in the Nordic countries. Goods trains are pushed up a little hill, and at the top the wagons are let go. They roll down one by one, the points change in front of them, and each ends up in the train that goes its way.',
      more: `Two main lines cross here: the one from Stockholm to Gothenburg, and the one for goods that comes down through the old [iron country](bergslagen). When the first station house was built in 1862 it stood about a kilometre from the church and the village. The railway got a town of its own instead.

There are more than thirty tracks at the bottom of the hill, one for every place to go. A wagon comes down at a good speed, so beams along the rails take hold of the wheels, and further on small pistons do the same. When it reaches the others it is doing about five kilometres an hour. Points and brakes are run by a computer, and there is room to sort half a million wagons a year.

Some come too early, and their train has not got a track yet. They wait on a siding with others like them. Then they are all pulled back, and have to go over the hill once more.`,
      source: 'https://sv.wikipedia.org/wiki/Hallsbergs_station',
    },
    angel: {
      name: 'The angel with the clarinet',
      icon: '👼',
      fact: 'In 1995 a few ordinary blocks of flats in the small town of Hällefors were done up, and got a garden like the ones that kings used to have. Among the hedges are bronzes by [Carl Milles](milles), one of Sweden’s great sculptors. An angel plays the clarinet by the kitchen windows.',
      more: `The flats were built in the 1970s, about 130 of them. Somebody thought that people who live there should have something beautiful to look at, on their way home with the shopping. So they got a baroque park, half French and half English, and art on every staircase. The quarter is called Millesparken now.

Carl Milles loved music, and Beethoven most of all. Angels that play are found all through his work. The one here is from about 1950, and Beethoven is only a few steps away. He was deaf when he wrote his greatest music, and would make an excellent neighbour.

There is also a head of Europa, the princess who was carried off by a bull. The bull is in Halmstad.`,
      source: 'https://sv.wikipedia.org/wiki/Millesparken',
    },
    rods: {
      name: 'The walking rods of Pershyttan',
      icon: '⚙️',
      fact: 'Before there were electric cables, power had to walk. A wooden water wheel, 11 metres high, pulls a long row of rods back and forth through the forest. At the other end they worked the pumps that kept the iron mines dry.',
      more: `In Swedish it is called a “stånggång”, a walk of rods. It creaks, it sways, and it could take the force of a brook to a mine that had no water, or rather far too much of it. The one here ran until 1930, and was longer than it is now. In 1970 people built 200 metres of it again, and it walks in summer.

The wheel stands in a house from about 1828, and is one of the biggest in Sweden that still turn. Next to it is the blast furnace, fired with charcoal, that made iron from 1856 to 1953. People have been digging for iron in these woods since the Middle Ages.`,
      source: 'https://sv.wikipedia.org/wiki/Pershyttan',
    },
  },
  topics: {
    hjalmaren: {
      name: 'Lake Hjälmaren',
      text: 'The fourth largest lake in Sweden, just east of Örebro: 63 kilometres long, and only six metres deep on average. Its water goes on to Lake Mälaren, and through Stockholm to the sea.',
      source: 'https://en.wikipedia.org/wiki/Hj%C3%A4lmaren',
      coords: [59.23, 15.85],
      across: 150,
      area: true,
    },
  },
})

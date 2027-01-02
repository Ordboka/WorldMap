import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västernorrland',
  kind: 'area',
  tagline: 'Land that is still climbing out of the sea, a bridge that grows in summer, and three weeks of television about elk.',
  coords: [63.12, 17.635],
  secrets: {
    elk: {
      name: 'Waiting for the elk',
      icon: '📺',
      difficulty: 'easy',
      clue: 'Far up the big river in the north-west, somebody has put cameras in the trees and a sofa in the forest.',
      fact: 'Every spring the elk (moose, to Americans) swim across this river to their summer pastures. Swedish television shows it live, day and night, for about three weeks. Mostly nothing happens. Millions of people watch.',
      more: `It is called “Den stora älgvandringen”, the great elk walk, and it is [slow TV](slowtv) at its slowest. Nobody comments. There is forest, there is the river [Ångermanälven](angerman) with ice drifting by, and there are cameras that nobody stands behind. Then something brown comes out between the trees, and a large part of the country puts down its coffee.

One spring it went on for 478 hours, and 70 elk swam across. The elk decide when it begins. If the spring is warm and they start walking early, the programme has to start early too.`,
      source: 'https://www.cp24.com/news/world/2025/05/04/24-hour-live-coverage-of-swedens-epic-moose-migration-ends-after-20-days/',
    },
    herring: {
      name: 'The tin that bulges',
      icon: '🐟',
      difficulty: 'medium',
      clue: 'On an island off the High Coast lunch is on the table, outdoors. One of the tins is rounder than it should be.',
      fact: 'Surströmming is herring that goes on fermenting inside the tin, until the lid bulges. It has one of the strongest smells of any food in the world. People open it outdoors, often in a bucket of water, and eat it with bread and potatoes.',
      more: `The herring is caught in May and June. It lies in barrels in the warm, with just enough salt to turn sour instead of bad, and is then put in tins, where it carries on. It was once forbidden to sell it before the third Thursday in August. That law is gone, but everybody still waits for the day.

In 2006 several airlines banned the tins, because they might explode. The people who make it called that “culturally illiterate”. It is best on thin, soft or crisp flatbread with butter, potatoes and onion, among friends who have been warned.`,
      source: 'https://en.wikipedia.org/wiki/Surstr%C3%B6mming',
    },
    stamp: {
      name: 'The goalkeeper in disguise',
      icon: '🏒',
      difficulty: 'hidden',
      clue: 'Örnsköldsvik is mad about ice hockey. On a rink in town, one goal is worth a stamp.',
      fact: 'In 1994 Peter Forsberg from [Örnsköldsvik](ornskoldsvik) won Sweden the Olympic gold, with one hand on the stick. The goal went on a stamp. The Canadian goalkeeper did not want to be on it, so the post office gave him a blue shirt and another number.',
      more: `It was the final in Lillehammer, and after a draw it came down to one player at a time against the goalkeeper. Forsberg was 20. He drew Corey Hirsch to one side, skated on as if he had missed his chance, and slid the puck in behind him with his arm stretched out as far as it would go. Sweden had never won Olympic hockey before.

On the ice Hirsch wore red and number 1. On the stamp he is number 11, in blue. He was embarrassed when they asked him, and soon regretted that he had said no. The town goes on making hockey players: Markus Näslund, who also became a star, was born here ten days after Forsberg.`,
      source: 'https://theihlc.com/1994/02/27/ihlc-results-sweden-3-2-canada-feb-27-1994',
    },
  },
  sights: {
    uplift: {
      name: 'Skuleberget, the mountain that was an island',
      icon: '⛰️',
      fact: 'In the Ice Age, three kilometres of ice pressed the ground down here. Then the ice melted, and the [land has been coming up](rebound) ever since. The old shoreline on Skuleberget is now 286 metres above the sea, higher than anywhere else in the world.',
      more: `When the ice left, about 10,500 years ago, only the top of this mountain stuck out of the water. Waves washed the slopes down to bare rock, but they never reached the top, where the soil could stay. So some mountains here wear a cap of forest above naked cliffs. People call them “kalottberg”, cap mountains.

It is not over. The High Coast still rises about eight millimetres a year. Islands grow together, bays turn into lakes, and whoever builds a jetty knows that their grandchildren will need a longer one. Unesco made it a [World Heritage Site](heritage) in 2000. After dark, blue lights on the mountain show where the beach was.`,
      source: 'https://www.lansstyrelsen.se/vasternorrland/besoksmal/varldsarvet-hoga-kusten.html',
    },
    bridge: {
      name: 'The High Coast Bridge',
      icon: '🌉',
      fact: 'This bridge is 1,867 metres long, more or less. Steel shrinks in the cold and grows in the sun, so it is about 120 centimetres longer in summer than in winter. At the ends there are joints that fold like an accordion.',
      more: `Each joint has 23 long, narrow steel beams with rubber in between to keep the water out. The road deck is not fixed to the towers at all: it hangs from the cables and slides to and fro on bearings, a little with every lorry and every gust of wind.

The river [Ångermanälven](angerman) is about 90 metres deep here, so the two towers stand near the shores, 1,210 metres apart. They are 180 metres high and have pyramids of glass on top. The bridge opened in December 1997, on the short side of its year.`,
      source: 'https://hogakusten.com/hkbrontext',
    },
  },
  topics: {
    slowtv: {
      name: 'Slow TV',
      when: 'Since 2009',
      text: 'Television that shows something ordinary from beginning to end, without cutting. It began in Norway with a train journey of seven hours. The elk have their own fans: one of them, asked by a reporter about 20 days and nights of it, said: “Sleep? Forget it. I don’t sleep.”',
      source: 'https://abcnews.go.com/International/wireStory/great-moose-migration-inspires-mega-fans-follow-swedish-120814551',
    },
    skuleberget: {
      name: 'Skuleberget',
      text: 'A steep red mountain beside the main road along the High Coast. One side falls almost straight down. When the ice melted it was a small island far out at sea, and today the old beach is 286 metres up. There are paths and climbing trails to the top, and a visitor centre at the foot.',
      source: 'https://en.wikipedia.org/wiki/Skuleberget',
      coords: [63.084, 18.35],
      across: 60,
    },
    ulvo: {
      name: 'Ulvön, and the Ulvö islands',
      text: 'Two islands on the outer edge of the High Coast, a northern one and a southern one, with a narrow sound between them, where the village of Ulvöhamn lies. Fishermen from Gävle came here in the 1500s for the herring, and for centuries this was one of the great fishing harbours of the north. Now most of those who come are visitors, by boat.',
      source: 'https://en.wikipedia.org/wiki/Ulv%C3%B6n_Island',
      coords: [63.022, 18.65],
      across: 60,
    },
    skuleskogen: {
      name: 'Skuleskogen',
      when: 'National park since 1984',
      text: '“The Skule forest”: 30 square kilometres of old spruce, bare red peaks and deep cracks, straight up from the sea. The highest hill is 280 metres. No road goes through it.',
      source: 'https://en.wikipedia.org/wiki/Skuleskogen_National_Park',
      coords: [63.117, 18.5],
      across: 60,
    },
    ornskoldsvik: {
      name: 'Örnsköldsvik',
      text: 'A harbour town at the northern end of the High Coast, with some 33,000 people and a paper industry. An astonishing number of ice hockey stars were born here. The name is long, so people say Ö-vik.',
      source: 'https://en.wikipedia.org/wiki/%C3%96rnsk%C3%B6ldsvik',
      coords: [63.291, 18.716],
      across: 130,
    },
    angerman: {
      name: 'Ångermanälven',
      text: 'One of the longest rivers in Sweden, 460 kilometres from the mountains to the sea. Only two others carry more water. It reaches the coast here, among the hills.',
      source: 'https://en.wikipedia.org/wiki/%C3%85ngerman',
      coords: [62.8, 17.933],
      across: 180,
    },
  },
})

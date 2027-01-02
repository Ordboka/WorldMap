import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västerbotten',
  kind: 'area',
  tagline: 'Blue snow, pink sky, a ropeway across half the county, and people who read poems in a hole in the ice.',
  coords: [64.85, 18.3],
  secrets: {
    cheese: {
      name: 'The cheese nobody can explain',
      icon: '🧀',
      difficulty: 'easy',
      clue: 'In Burträsk, south of Skellefteå, there is a pot over a fire, and nobody is looking after it.',
      fact: 'In 1872, they say, a dairymaid in Burträsk forgot her cheese because a man came courting. The fire went out, more than once. The cheese became one of the best loved in Sweden. It can only be made in this one dairy, and nobody knows why.',
      more: `It is called Västerbottensost: hard, grainy, and a little like Parmesan, only sweeter. It lies on shelves of local spruce for at least fourteen months.

People have tried to make it in other places. It never turned out the same. Some say it is the chalk in the ground, left by a meteorite. Some say the cows eat grass that has had sun all night. The best guess is tiny things that live in the building. So when the dairy moved next door in the 1930s, it took the old presses along, and the salt water was carried over in buckets.

The dairymaid was real, and her name was Ulrika Eleonora Lindström. About the man, no two stories agree.`,
      source: 'https://culturecheesemag.com/travel/discovering-cheese-and-tradition-in-the-swedish-north/',
    },
    yes: {
      name: 'A yes made of air',
      icon: '😮',
      difficulty: 'hidden',
      clue: 'In the forest in the south-west, one house stands open, and there is something under the sofa.',
      fact: 'Ask somebody in the north of Sweden a question, and you may hear a short gasp. Do not worry. It means yes, and you say it by breathing in. The joke goes: to clean under the sofa, ask a friend to have a look, and then ask if it is dusty.',
      more: `In Swedish, yes is “ja”, and up here often “jo”. Say it while you breathe in, with your lips nearly closed, and in the end only the wind is left. It sounds like the last of a drink going up a straw. Visitors have been known to ask if everything is all right.

In 2015 a news site went to Umeå to film it, and the little noise went round the world.

It is not a Swedish invention. People say yes on the way in in dozens of languages, and nobody quite knows how it began.`,
      source: 'https://www.thelocal.se/20191207/the-story-behind-the-strange-northern-swedish-way-to-say-yes/',
    },
  },
  sights: {
    ropeway: {
      name: 'Ninety-six kilometres of buckets',
      icon: '🚡',
      fact: 'In 1943 petrol and rubber were hard to get, so a mine sent its ore over the treetops instead. This ropeway was 96 kilometres long, the longest in the world, and the buckets swung along it until 1987. Most of its pillars still stand in the forest.',
      more: `It was built in 370 days, more than four months faster than planned. A strip forty metres wide was cut through the forest, and 1,500 people worked on it. There were 514 pillars, sixteen of them in the water. All in all 12 million tonnes went over, with copper, zinc, silver and gold in them.

In the end lorries were cheaper. But some people could not let it go, and kept one stretch of 13 kilometres, from Örträsk to Mensträsk. They hung up white cabins for four, and visitors could float over lakes and bogs at the speed of a bicycle. It took an hour and three quarters.

Then those who looked after it grew old, and in 2017 the cabins stopped. They were waiting for a new owner the last time we looked.`,
      source: 'https://en.wikipedia.org/wiki/Norsj%C3%B6_ropeway',
    },
    vindel: {
      name: 'The river that was left alone',
      icon: '🏞️',
      fact: 'In the 1960s the state wanted to build ten power stations in the wild [Vindel River](vindelriver). The drawings were ready, and even the big nature societies had given up. A few hundred people had not. In 1970 the government said no, and the river still runs free.',
      more: `The plans would have put the village of Adolfström, up in the mountains, under 38 metres of water. People along the river began to protest in 1962, and the protest spread. Fishermen, [Sámi](sami) reindeer herders and scientists joined in.

So did [Evert Taube](taube), a singer whose songs Swedes know by heart. He sent an open telegram to the prime minister: if this was allowed to happen, “then the devil and not I will be Swedish”. The power company answered politely and invited him to come and look at a dam. He never came.

In 1993 parliament named four rivers in the north that may never be built in. Vindelälven is one of them. Salmon still swim up it, though they have to climb a ladder past a power station in the river below.`,
      source: 'https://history.vattenfall.com/stories/in-the-line-of-fire/raging-protests-against-river-exploitation/',
    },
    tarnaby: {
      name: 'The silent man from Tärnaby',
      icon: '⛷️',
      fact: 'Ingemar Stenmark learned to ski on the slope behind his house, in a village of about 600 people. He won 86 World Cup races, more than any other man. Then the reporters came running, and that was the hard part. He hardly said a word.',
      more: `Abroad they called him the silent Swede. “Only skiing calms me,” he once said, and for him that was a speech. In the winter of 1978 to 1979 he won every single giant slalom of the World Cup, ten out of ten. Only one person has ever won more races in all: Mikaela Shiffrin, from the United States, since 2023.

Tärnaby has two small slopes with simple lifts. One is called Ingemarbacken, after him, and the other Anjabacken, after Anja Pärson, who also grew up here and won seven world titles. The children go skiing in the school breaks. In 2007 somebody did the sum: people from this one village had won 124 World Cup races, and all the rest of Sweden 54.

He has not learned to sit still. A month before he turned 70 he set a Swedish record for his age in the pole vault.`,
      source: 'https://www.thelocal.com/20070227/6537',
    },
  },
  topics: {
    vindelriver: {
      name: 'The Vindel River',
      text: 'It comes from the mountains by the Norwegian border and joins the Ume River not far from Umeå. Most big rivers in the north have been dammed for electricity. This one has not, and it may not be.',
      source: 'https://en.wikipedia.org/wiki/Vindel_River',
      coords: [64.25, 19.5],
      across: 330,
    },
  },
})

import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Gävle',
  kind: 'city',
  tagline: 'A leaning tower, half an old town, and a very large goat that would rather not talk about fire.',
  coords: [60.675, 17.142],
  was: ['sweden/gavleborg#goat'],
  sights: {
    goat: {
      name: 'The Gävle Goat',
      icon: '🐐',
      fact: 'Every Advent since 1966 Gävle puts up a straw goat, some ten metres tall. Burning it is a crime, and it has guards and a camera. All the same, about every second goat has gone up in flames. Each year the town builds a new one.',
      more: `Small goats of straw are an old Christmas decoration in Sweden. This one weighs three tonnes. It takes a lorry full of straw, 12,000 knots tied by hand and about a thousand hours of work. The first of them burnt on New Year’s Eve 1966, and by now people all over the world watch the goat on a webcam to see how long it lasts.

Fire is not its only worry. A student once drove a Volvo into its back legs. In 2001 a visitor from the United States set fire to it, sure that this was a perfectly legal tradition. The court kept his lighter, because he was clearly not able to handle it. One year the straw had too much grain in it, and jackdaws ate the goat down to its frame.

And one winter a guard was offered 50,000 kronor to look away for a while. The plan was to fly the goat to Stockholm by helicopter. The guard said no, so the helicopter never came. Here it does, and finds out what three tonnes are.`,
      source: 'https://en.wikipedia.org/wiki/G%C3%A4vle_goat',
    },
    castle: {
      name: 'Parliament in a barn',
      at: [-3.2, 1.9, 0.95],
      icon: '👑',
      fact: 'In January 1792 [King Gustav III](gustav3) called parliament to Gävle, a town of 3,000 people. Some 700 members came. In three weeks a hall of logs, 52 metres long, was put up by the castle, and a throne of silver was sent from Stockholm.',
      more: `The king had enemies in Stockholm, and hoped that some of them would not make the journey in the middle of winter. Every road into Gävle was guarded. He lived at the castle and went to the hall and back through a covered passage, so that nobody could get at him on the way.

The town was twice as full as usual. Noblemen stayed with rich merchants, and farmers with workers and fishermen. The people of Gävle cooked, let out their beds and did very well out of it. After a month the king had heard enough, and sent everybody home. Three weeks later he was shot at a masked ball in Stockholm. In Gävle, they say, the grief was great.

The hall was taken apart, moved to the royal palace of [Drottningholm](drottningholm) and put up again as a riding school. The castle once had towers and spires. They burnt in 1727, and by then towers were out of fashion.`,
      source: 'https://www.gd.se/artikel/gefle-riksdag',
    },
    tower: {
      name: 'The tower that coffee saved',
      icon: '☕',
      fact: 'The tower of Holy Trinity Church was finished in 1781, and began to lean at once. The top is a full metre out of line. The ground is soft. The work that stopped it was paid for with an extra tax on coffee and sugar.',
      more: `The church had been trouble from the start. It took sixteen years to build. When the money ran out, [Queen Christina](christina) suggested that Gävle could use the castle as a church instead. No, thank you, said Gävle. In 1779, just as the tower was on its way up, a hurricane took the whole roof.

Two years later the tower was ready and on its way to the west. New piles in the ground did not help. In 1783 heavy buttresses were built around its foot, and there it stopped. It is still measured, to be on the safe side.

It is one of the few buildings north of the river that got through the great fire of 1869. Swedes have never stopped drinking coffee. One has to think of the tower.`,
      source: 'https://www.visitgavle.se/en/city-walk-gavle',
    },
    bridge: {
      name: 'The bridge that had to go',
      at: [-2.4, -1.2, 0.75],
      icon: '🔥',
      fact: 'One summer night in 1869 nearly all of Gävle north of the river burnt down. About 8,000 of its 10,000 people lost their homes. The Old Bridge was pulled down, so that the fire could not get across. South of the river the houses were saved.',
      more: `Until the 1580s this was the only bridge in town. It was needed, and it had to go.

That is why Gävle has two halves that do not look related. South of the river lies Gamla Gefle, the old town: low wooden houses in red and yellow, along crooked lanes. North of it everything is straight and made of stone. The new streets were wide, with rows of trees down the middle, to give the next fire something to think about. The widest runs from the town hall to the theatre, and on a winter’s day it is mostly sky.

The bridge was back within a year or so.`,
      source: 'https://www.visitgavle.se/en/city-walk-gavle',
    },
  },
  secrets: {
    engine: {
      name: 'The prince who liked trains',
      icon: '🚂',
      difficulty: 'easy',
      clue: 'South of the town something green is getting steam up. It is older than anybody who has come to look at it.',
      fact: 'This engine came from Manchester in 1856, when Sweden was just getting its first main lines. It is the oldest in the world that can still run on tracks of the ordinary width. Its name is Prins August, after a prince who was very fond of trains.',
      more: `Its last day of ordinary work was in 1906. It has been a museum piece since then, but one that is let out now and then for a run. It can do 75 kilometres an hour, which was plenty in 1856, and is rather a lot when you are standing up in the open.

It lives at the Swedish Railway Museum here in Gävle, with more than 300 other engines and carriages.

Prince August was the youngest son of King Oscar I. People liked to say that he was not the brightest, and that this is where the Swedes got the expression “dumber than the train”. The museum has looked into it, and says that it is much younger than the prince. So that is two of them cleared, him and the train.`,
      source: 'https://en.wikipedia.org/wiki/Prins_August',
    },
    fiddle: {
      name: 'Learnt by heart',
      icon: '🎻',
      difficulty: 'medium',
      clue: 'In a back yard in the old town a boy is playing in the snow. Listen to what the neighbours do.',
      fact: 'Joel Hägglund was born here in 1879. The family was poor, and sang a lot. In America he became Joe Hill, who wrote songs for workers. A pamphlet is never read more than once, he said, but a song is learnt by heart.',
      more: `His father worked on the railway and died after an accident when Joel was eight. The children had to earn money. He taught himself music all the same, and liked the fiddle best. In 1902, when his mother had died too, he [left for America](america).

There he worked where there was work, and joined a union that wanted room for everybody, whatever their trade and wherever they came from. He took tunes that people already knew, often hymns, and gave them new words with a sting in them. That way everybody could join in at once. “Pie in the sky” is his.

In 1915 he was executed in Utah for a murder. He said to the end that he had not done it, and many who have studied the trial believe him. He was 36. In his last poem he asked for the wind to carry his ashes to where some flowers grow. The house where he grew up is still here, and people still come to sing.`,
      source: 'https://local.sltrib.com/charts/joehill/music.html',
    },
    boat: {
      name: 'Everybody on board',
      icon: '⛵',
      difficulty: 'hidden',
      clue: 'Down the river, on the north quay, there are barrels and a bed. Who puts a bed on a quay?',
      fact: 'For centuries the fishermen of Gävle moved out every spring. When the ice was gone whole families sailed up to 350 kilometres north for the herring, with beds, pots and goats. Every tenth barrel of fish was for the king. In autumn they came home.',
      more: `In 1557 the king had given them the sole right to fish along the whole coast of the north, and a tenth of the catch was the price. They built small villages on islands and in bays far away, and many of those are still there. For the rest of the year they lived in the eastern part of Gävle, in houses that were a good deal more comfortable.

A cow does not care for the sea and wants a meadow at the other end. A goat manages with rocks. So nearly every family had goats with them, for the milk. It could take two weeks to get there, or 48 hours if the wind was in a good mood. The boats had no engine, no cabin worth the name, and several opinions on board.

The last of these families sailed in the 1890s. Gävle still thinks highly of goats.`,
      source: 'https://en.wikipedia.org/wiki/G%C3%A4vle_fishermen',
    },
  },
})

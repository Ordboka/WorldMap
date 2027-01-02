import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Mora',
  kind: 'area',
  tagline: 'A town between two lakes where people are good with their hands: red horses, red knives, tall clocks and long boats.',
  coords: [61.005, 14.54],
  sights: {
    zorn: {
      name: 'Zorngården',
      icon: '🎨',
      fact: 'Anders Zorn grew up on his grandparents’ farm here and went on to paint three American presidents. He was famous for needing only four colours: white, black, yellow and red. Look at the lake in his picture. That is not blue. It is black with white in it.',
      more: `Beside something warm, a cold grey looks blue. And black in yellow makes green. Painters all over the world still practise with “the Zorn palette”.

To be fair, he did not always stick to it. When he died in 1920 there were 243 tubes of paint in his studio, and 17 of them were cobalt blue.

He could have lived anywhere. He came home, had a small wooden house moved to a plot beside the church, and he and his wife Emma went on building around it for more than twenty years. From outside it is dark timber and shingles. Inside it had central heating, hot water and even a vacuum cleaner. The studio in the garden is a log house from about 1290.`,
      source: 'https://gurneyjourney.blogspot.com/2011/07/zorn-palette.html',
      at: [-4.35, -7.05, 1.35], size: [2.6, 1.2],
    },
    finish: {
      name: 'The beard at the finish',
      icon: '🧔',
      fact: 'In 1923 Margit Nordin was the first woman to ski [Vasaloppet](vasaloppet), 90 kilometres to this gate. The crowd waited hours to cheer her in. Eight days later the board banned women. In 1978 two of them skied it all the same, in theatre beards.',
      more: `Margit Nordin was a gymnastics teacher and used to visiting her patients on skis. The race was thought to be a test of manhood, but no rule said so. She came in last, almost four hours after the winner, and got more applause than he did. The newspapers did not like that. Nor did the organisers: the ban, say the minutes, was approved unanimously.

It was supposed to be about women’s health. It lasted until 1980, and over the years several women skied in disguise. The two in 1978, Birgitta Westhed and Britt Dohsé, were made up by a professional from the city theatre in Gothenburg, with wigs, a moustache and a full beard. One was interviewed on television on the way.

From 1981 women could ski as themselves. The words on the gate mean “In our fathers’ tracks, for victories to come”.`,
      source: 'https://en.wikipedia.org/wiki/Vasaloppet#Women\'s_participation',
      at: [1.6, -6.95, 1.35], size: [1.4, 0.9],
    },
    horses: {
      name: 'The horse makers of Nusnäs',
      icon: '🐴',
      fact: 'A Dala horse goes from hand to hand: one person saws it out, one carves it, one dips it in paint, and one gives it a saddle of flowers. In 1939 Sweden sent one three metres tall to the World’s Fair in New York, and a ton of small ones.',
      more: `That year made a toy from the forest villages into the sign of a whole country.

It began in a bakery. In 1922 Grannas Anders Olsson started to make horses there, in his parents’ house, and his little brothers Nils and Janne helped. They were seven and nine. Six years later the little brothers opened a workshop of their own, in the same village, and competed with him.

The saw follows the outline by eye. The knife does the rest, so no two horses are the same. After the red comes the painter, who has no pattern to follow and needs years to learn it. Last of all there is a bath of varnish.`,
      source: 'https://freedomtravel.se/en/2020/10/25-fakta-om-dalahastar',
      at: [9.95, 3.6, 0.95], size: [1.6, 1.2],
    },
    boats: {
      name: 'Every fourth Sunday',
      icon: '🚣',
      fact: 'Church was compulsory, and the island of Sollerön had none. So its people rowed to Mora in long, steady church boats. Every fourth Sunday the priest had to come to them. They fetched him in a small one, and it rocked.',
      more: `The islanders had asked for a church of their own for years, and the priests in Mora were against it. The way over the lake was no trouble at all, they wrote to the king. Those who stayed at home in bad weather could be fined, or put in the stocks.

It did not have to be a small boat. The islanders were the best boat builders on the lake, and a church boat with ten pairs of oars would have been a much more pleasant ride.

In 1775 they got their church. It was named after Queen Sofia Magdalena.

Villages used to race each other on the way home from church, and that is the part that has stayed. There have been church boat races on [Siljan](siljan) since 1936, and the island has kept on building boats that win them.`,
      source: 'https://www.sollero-hembygd.se/wp-content/uploads/2023/10/Sollerons-kyrkbatsfarder.pdf',
    },
  },
  secrets: {
    horn: {
      name: 'The cows are home',
      icon: '📯',
      difficulty: 'easy',
      clue: 'On the hill at Gesunda somebody is blowing a cow’s horn. The cows are standing right behind her. So who is it for?',
      fact: 'In 1905 Lavas Margit blew this on her cow horn: “The cows have come home by themselves, stop looking!” The painter [Anders Zorn](zorn) heard it in bed. He ran out with his braces undone and no socks on, to hear it again.',
      more: `She made him wait. First she had to finish the milking, she said, and give the men their food. Then she played him everything she knew. Every tune had a meaning, and it carried for miles through the forest.

Hardly any young people wanted to learn it any more. So the next year Zorn held a competition here in Gesunda, for horn blowers and fiddlers, the first of its kind in Sweden. All the folk music gatherings of today come from it.

She also walked 30 kilometres to Zorn’s cabin, twice, so that he could paint her. She was sixty, and knitted a pair of stockings on each trip.

Those without a horn used their voice. It is called “kulning”: high, sharp and without words, and a cow can hear it five kilometres away.`,
      source: 'https://www.sollero-hembygd.se/wp-content/uploads/2022/08/Hornblaserskan.pdf',
    },
    clock: {
      name: 'Sold without clothes',
      icon: '🕰️',
      difficulty: 'medium',
      clue: 'In a farmyard south of the town somebody is selling clocks. They tick, but something is missing around the waist.',
      fact: 'In the 1800s the farmers around Mora made clocks together, and each family made its own part. They were often sold naked, without a case. The buyer had one made by somebody at home. That is why no two Mora clocks have the same figure.',
      more: `The soil here is poor, and winter is long. So one house cast the wheels, another forged the pendulums, a third put it all together, and pedlars walked off with the result.

Some of the cases are straight and strict. The famous ones have a narrow neck, a round belly and hips. Many are painted with flowers.

On the dials it often says “A A S Mora”. Those are the initials of Krång Anders Andersson from the village of Östnor, who is said to have been the first clockmaker of them all. He cannot have made them all himself. He died in 1799, and the clocks went on for a long time after that.`,
      source: 'https://en.wikipedia.org/wiki/Mora_clock',
    },
    knife: {
      name: 'Nobody wants the sledge',
      icon: '🔪',
      difficulty: 'hidden',
      clue: 'In a village north-west of the river, a man has a yard full of good sledges. The queue is looking at his belt.',
      fact: 'In 1891 Frost-Erik Erson came home from America and opened a factory in Östnor. It made sledges and carts. The knives were only for his own workmen. But people wanted those, and today the knife from Mora is known all over the world.',
      more: `He came at the right time. Cheap clocks from America had made it hard to live from clocks in Mora, and many of the clockmakers had gone over to a sewing machine factory in Östnor. That closed in 1877, after twelve years. So the village was full of people who were good with metal, and had nothing to make.

There had been knives for sale here before his, with handles of curly birch. The classic one has a handle painted red, and is as plain as a knife can be. Swedish carpenters have it on their belts, and children learn to carve with it.

Nobody talks about the sledges.`,
      source: 'https://www.morakniv.com/en-ca/blogs/knife-history/about-morakniv',
    },
    soup: {
      name: 'The same hands',
      icon: '🫐',
      difficulty: 'medium',
      clue: 'In the forest west of the town people are out with white buckets. One of them has a kettle with her, and is thinking of March.',
      fact: 'In [Vasaloppet](vasaloppet), the 90-kilometre ski race to Mora, there is blueberry soup on the way. Until 1958 the berries were picked here in Dalarna in summer, by the same people who stood by the track in winter and served it.',
      more: `Then came the summer of 1957, and it was a disaster for the berries. The race asked Ekströms, a company in Örebro, for help, and has had its soup from there ever since. In the winter week each skier drinks a little more than half a litre.

It is made of bilberries, the wild blueberries of the north, with sugar, water and potato starch. That makes it sweet and rather thick. Swedes have it hot or cold, in a bowl or in a mug.

From 1966 to 1995 the numbers on the skiers’ chests said “Ekströms Blåbär”. Blåbär is blueberry. It is also what Swedes call a beginner.

You need no forest of your own to fill a bucket. Anybody may pick wild berries in Sweden, thanks to [the right to roam](roam).`,
      source: 'https://vasaloppet.se/en/?p=2629',
    },
  },
})

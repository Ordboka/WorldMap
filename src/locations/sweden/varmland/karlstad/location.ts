import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Karlstad',
  kind: 'city',
  tagline: 'A sunny town in a river, with a very long bridge, a swearing bishop and coffee in the air.',
  coords: [59.38, 13.504],
  was: ['sweden/varmland#sola', 'sweden/varmland#seal'],
  sights: {
    bridge: {
      name: 'Twelve arches',
      icon: '🌉',
      fact: 'Östra bron is the longest stone arch bridge in Sweden: 168 metres of granite, in twelve arches. Karlstad began on it in 1761. [King Gustav IV Adolf](gustav4) opened it in 1797, which was a little early. It was not quite ready until 1811.',
      more: `Fifty years is a long time to wait for the other side of a river. People had an explanation. Some of those who lived here did not want a bridge at all, it was said, and every night they crept out and took away the stones that had been laid in the day. There is no proof of it. Stone, water and money can be slow without any help.

Another story has the master builder, Anders Jacobsson, meet a sad end when the work was done. He did not. He died at home in 1804, with seven years of building still to go.

The river had an opinion as well. Twelve arches have a lot of legs, and the water slowed down among them and dropped the sand it was carrying. That became an island, just downstream. It is called Gubbholmen, Old Man’s Island. You can see it from the bridge that made it.`,
      source: 'https://sv.wikipedia.org/wiki/%C3%96stra_bron',
    },
    fire: {
      name: 'The bishop who swore',
      at: [-3.0, -1.75, 0.55],
      icon: '🪣',
      fact: 'On 2 July 1865 nearly all of Karlstad burnt down. The bishop’s house still stands. People said afterwards: “The governor wept and prayed, but the bishop swore and put out the fire.” Nobody died, but some five thousand lost their homes.',
      more: `It began at a baker’s in the middle of the day and went on for sixteen hours. Of more than two hundred properties, only a handful were left.

The bishop was Anton Niklas Sundberg, a large man with a large voice. The governor was Carl Ekström, and some tell it with the mayor in his place. How much language was really used, nobody wrote down. The tall elms around the house also get some of the credit: their wet leaves stopped the sparks. But nobody has ever made up a saying about elms.

Afterwards the house was full of families with nowhere to go, and some of the children’s cots are still in the stable. Sundberg went on to become archbishop of Sweden.

The town was laid out again with wide, straight streets and a square so large that no spark should ever get across it. That is why there is so much sky in the middle of Karlstad.`,
      source: 'https://www.svenskakyrkan.se/karlstadsstift/nyheter/1000-dagar-i-biskopsgarden',
    },
    coffee: {
      name: 'The smell of Karlstad',
      icon: '☕',
      fact: 'This tower is a coffee roastery. People call it the coffee scraper, and when it is at work the harbour smells of fresh coffee, and often the rest of the town too. Visitors have asked whether somebody sprays perfume at the railway station.',
      more: `Nobody does. It is only the wind, and a family that has roasted coffee here since 1906.

You get off the train, breathe in, and are suddenly quite sure that you were about to sit down somewhere. It is hard to think of a cheaper way to welcome people. Other towns have put up signs.

The packets are lilac and yellow. For many years the ice hockey team of the town played in the same colours, which helped those who had a cold.`,
      source: 'https://efn.se/striden-om-kaffemiljarderna-sa-blev-lofbergs-storst',
    },
    sandgrund: {
      name: 'Paint on the dance floor',
      at: [-1.0, -5.0, 0.95],
      icon: '🎨',
      fact: 'Sandgrund was where Karlstad went dancing. Now the old restaurant by the river is an art gallery, full of watercolours by Lars Lerin, who comes from Värmland. He is one of the leading watercolour painters in the Nordic countries.',
      more: `Watercolour is paint, water and nerves. The water goes where it likes, and what is dry cannot be taken back. Most people use it for small pictures of flowers. Lerin’s can be as large as a wall: old houses, birds, piles of books, snow at dusk and lamps in windows.

The gallery lies at the very tip of the town, where [Klarälven](klaralven) divides in two. So there is running water on both sides, which seems right.

The couples who dance in Karlstad today do it somewhere else, and wipe their shoes. The painter here is not him, by the way. It is somebody who is having a worse day.`,
      source: 'https://www.visitvarmland.com/karlstad/en/tips-and-guides/sandgrund-lars-lerin-konsthall-i-karlstad/',
    },
  },
  secrets: {
    sola: {
      name: 'The sun in Karlstad',
      icon: '🌞',
      difficulty: 'easy',
      clue: 'By the river, in front of the yellow hotel, a woman of bronze has one arm in the air. What is she about to carry?',
      fact: 'Karlstad calls itself the city of the sun. It has nothing to do with the weather. The Sun was Eva Lisa Holtz, who served at an inn here in the 1700s and was so cheerful that people named her after it. Later she had an inn of her own.',
      more: `She was born in Karlstad on New Year’s Day 1739, the daughter of a tailor, and lived to be 79. In the dialect of the town she is “Sola i Kallsta”. The inn became known as the Sun’s Inn, and the nickname outlived the building. In 2004 archaeologists found what was left of it, under what was about to become a shopping centre.

She stands in bronze outside the Stadshotellet. She also has a bus and a sports hall named after her, which is more than most innkeepers get.`,
      source: 'https://sv.wikipedia.org/wiki/Sola_i_Karlstad',
    },
    seal: {
      name: 'The seal that stayed at home',
      icon: '🕯️',
      difficulty: 'medium',
      clue: 'South of the big square there is a fine house with its curtains drawn. Inside, eight men in black sit at one table, and one of them keeps patting his pockets.',
      fact: 'In 1905 Sweden and Norway met in Karlstad to end their union, with soldiers ready on both sides. They agreed. But Norway’s prime minister, Christian Michelsen, had left his seal at home. So he used that of a mayor of Karlstad who had just died: Carl Moberg. C.M.',
      more: `They had shared a king since 1814. In June 1905 the Norwegian parliament declared the union over, and Sweden wanted it done properly. Four men from each side met in the lodge of the Freemasons from the end of August. The hardest question was the Norwegian forts along the border, and at one point they went home for a week.

On 23 September they had a deal. Most of the forts had to go, the Sami kept their right to take reindeer across the border, and future quarrels would go to the court in The Hague. Sweden recognised Norway as a country of its own, and nobody had fired a shot.

Fifty years later the town put up a monument to it on the square: a woman with a broken sword. Viewers of a television programme once voted it the ugliest statue in Sweden. The peace is still fine.`,
      source: 'https://sv.wikipedia.org/wiki/Karlstadskonventionen',
    },
    dance: {
      name: 'A dance by the road',
      icon: '🪗',
      difficulty: 'hidden',
      clue: 'East of the town stands a white house where a poet was born. By the road below it somebody is playing. The bushes are moving, and there is no wind.',
      fact: 'Gustaf Fröding, one of Sweden’s best-loved poets, was born here at Alster in 1860. Every Swede knows his poem about a dance by the roadside, where Nils Utterman plays and nobody notices that the couples slip away into the bushes.',
      more: `“Det var dans bort i vägen på lördagsnatten”: there was a dance down the road on Saturday night. The laughter can be heard far away, the squeezebox goes “dudeli! dudeli! dej!”, and one pair after the other finds that it needs some air. In the wood an owl hoots. A fox joins in from the hillside. Nobody hears a thing.

It is from his first book, “Gitarr och dragharmonika” (guitar and concertina), from 1891. Much of what he wrote is in the speech of Värmland, and people here still say it by heart, and sing it.

At the time he worked for a newspaper in Karlstad. He was ill for much of his life, and had little of the lightness that he gave to others. He died in 1911, and the whole country was in mourning.`,
      source: 'https://sv.wikisource.org/wiki/Det_var_dans_bort_i_v%C3%A4gen',
    },
  },
})

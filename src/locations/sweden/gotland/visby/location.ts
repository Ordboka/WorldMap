import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Visby',
  kind: 'city',
  tagline: 'A whole medieval town with its wall still on, roses up the walls, and sheep that will not move for anybody.',
  coords: [57.641, 18.296],
  was: ['sweden/gotland#visby'],
  sights: {
    visby: {
      name: 'The wall of Visby',
      icon: '🏰',
      fact: 'Visby has 3.4 kilometres of medieval wall, with 27 big towers. Most of it does not face the sea, but the island. The rich merchants in town had fallen out with the farmers so badly that in 1288 it came to a civil war.',
      more: `The wall by the sea came first. The one towards the land was built in the 1270s and 1280s, five or six metres high, and later it was made higher still. Farmers who wanted to sell something had to come in through a gate.

Some towers have names: the Butter Box, the Silver Cap, Long Lisa, the Maiden’s Tower. After a [Danish king](valdemar) took the town in 1361 Visby slowly became poor, which is sad, but poor towns do not pull things down. So the wall is still there, and so are the old stone houses, the cathedral, and the ruins of the other churches.

That the wall grew a little with every rude word is our own idea. It would explain the height.`,
      source: 'https://sv.wikipedia.org/wiki/Visby_ringmur',
      at: [1.1, -4.4, 2.15], size: [2.2, 0.5],
    },
    maria: {
      name: 'The church with a warehouse upstairs',
      icon: '⛪',
      fact: 'Visby’s cathedral was built by German merchants. Every ship of theirs that came in had to pay towards it, and in 1225 it was ready, tall and full of light. Then the merchants noticed all that empty space under the roof, and put in floors to store their goods.',
      more: `The new vaults and floors shut out the light from the high windows, and the church has been rather dark ever since. A winch and a beam with a hook, for hauling things up from the ground, are still there. They are newer than the first ones, but the idea is the same.

Sankta Maria was meant for merchants on a visit. Many of them stayed, and it became their parish church. It is the only one of the medieval churches in town that is still in use. The big tower lost its top in a fire in 1744 and got the black one that it wears now. The two at the other end got theirs in 1761.

Whether anything ever leaked down during a sermon, the books do not say. There was certainly pepper in the ships.`,
      source: 'https://www.svenskakyrkan.se/visbydomkyrka/english-building',
      at: [-3.3, -1.85, 2.5], size: [1.1, 1.4],
    },
    karin: {
      name: 'The rink in the church',
      icon: '⛸️',
      fact: 'Ten churches stand in ruins inside the wall of Visby. This one, Sankta Karin, belonged to Franciscan friars, who came here in 1233. It has had no roof for centuries. So there are concerts and plays in it, and in some winters people skate between the pillars.',
      more: `Rich merchants could afford many churches, and here even the Germans and the Russians had their own. Then trade went elsewhere. In 1525 soldiers from [Lübeck](lubeck) plundered the town, and soon afterwards came the [Reformation](reformation): the monasteries were closed, and one church, the one of the Germans, was enough for everybody.

The others were left to the weather, and to anybody who needed a good stone. Since 1805 they have been protected by law.

The friars had had bad luck with their roof before: in 1402 six of the vaults fell down. They built them up again and made the church bigger. They did not give up easily, so we have let one of them back in to have a look at the ice.`,
      source: 'https://sv.wikipedia.org/wiki/Sankta_Katarina_kyrkoruin,_Visby',
      at: [0.0, -1.5, 1.85], size: [1.3, 1.5],
    },
    almedalen: {
      name: 'The park where everybody talks',
      icon: '🎤',
      fact: 'This lawn is the harbour of the old merchants. The [land rose](rebound), and the water left. In 1968 a politician on holiday, [Olof Palme](palme), gave a speech here from the back of a lorry. Now half of political Sweden comes every summer, and thousands of meetings are held in one week.',
      more: `The land here has been rising ever since the great ice melted. In the end the ships could not get in, and a new harbour was built further out. Only the pond is left. In the 1870s the place was planted with elms, and Almedalen means the valley of the elms.

Palme was minister of education then, and later prime minister. For some years he was the only speaker. Then the other parties came too, and after them everybody else who wanted to be heard. Anybody may listen, and it is free.

The square grey tower next to the park is Kruttornet, the Powder Tower. It guarded the way into the harbour from about 1160, before there was any wall. No house in the Nordic countries that is still standing is older, apart from churches.

The ducks were here before the politicians and have heard it all.`,
      source: 'https://gotland.se/rg/almedalsveckan/det-har-ar-almedalsveckan/almedalsveckan-in-english',
      at: [0.6, 2.6, 0.75], size: [1.9, 1.5],
    },
  },
  secrets: {
    rams: {
      name: 'Please do not feed the traffic',
      icon: '🐏',
      difficulty: 'easy',
      clue: 'By the shore, south of the park, somebody with big horns is standing in the road. He has been there for a while.',
      fact: 'In Visby cars are stopped by sheep. They are rams made of concrete, first cast in 1992, and there are about 250 of them. They may only be used on Gotland, with one exception: where the submarine HMS Gotland has her berth, on the mainland, there are rams too.',
      more: `The artist Anders Årfelt made the first one. Other towns have concrete blocks, and nobody has ever wanted to have their picture taken with one of those.

The model is a Gute ram, an old breed from the island where both the rams and the ewes have horns. A ram is also in the arms of Gotland. So the motto of the submarine is a friendly warning: I am a Gotlander, watch out for the horns.

The submarine has not been to Visby to pick up a sheep, as far as we know. But then, we would not know.`,
      source: 'https://gotland.se/download/18.21fe87d518ee72dec5d101ce/1713441045617/Art%20walk_Explore%20Visby.pdf',
    },
    bathers: {
      name: 'The Bathing Friends',
      icon: '🛁',
      difficulty: 'medium',
      clue: 'Below the garden, on the other side of the wall, some gentlemen are holding a meeting. It is a very wet one.',
      fact: 'In 1814 twelve men in Visby founded a society that had begun with trips to the sea. They called it the Bathing Friends. Whoever came late, talked nonsense or spoke for more than ten minutes paid a fine. With the money they did good: a school, a bank, and this garden.',
      more: `The school came first, in 1815, for twelve poor boys. It was the first of its kind on Gotland. A few years later there was room for 120. In 1830 they founded a savings bank, and in 1855 they laid out the botanical garden behind the wall. It still belongs to them, and anybody may walk in, at any time of year.

The society has some 700 members now, and meets on the first Tuesday of the month. In June they still go swimming together.

The hole in the wall by the garden is called the Love Gate. That sounds romantic, but the word was probably once Tjärporten, the Tar Gate. Ropes were tarred beside it.`,
      source: 'https://sv.wikipedia.org/wiki/S%C3%A4llskapet_DBW',
    },
    vats: {
      name: 'Three empty barrels',
      icon: '👑',
      difficulty: 'hidden',
      clue: 'Everybody in town can point out the spot on the big square. What stood there is only a story, perhaps.',
      fact: 'In July 1361 [King Valdemar of Denmark](valdemar) beat the farmers of Gotland outside the wall, while the gates stayed shut. Two days later the town let him in. Legend says he put three beer barrels on this square, and wanted them full of silver and gold, or the town would burn.',
      more: `Nobody knows whether the barrels are true. The battle is. It was one of the bloodiest ever fought in the North: farmers against soldiers, and at least a third of the farmers were boys or old men. The dead were buried in great pits outside the wall, many still in their armour, and that is how they were found more than five hundred years later. A stone cross stands there. It asks us to pray for them.

The king did take payment, and then confirmed the old rights of the town. One of his ships, an old chronicle says, went down off the [Karlsö islands](karlso) with treasure on board. People have looked for it ever since.

Most Swedes know the scene from a painting by Carl Gustaf Hellqvist of 1882. He put a dachshund next to one of the barrels, a breed that did not exist yet.`,
      source: 'https://en.wikipedia.org/wiki/Valdemar_Atterdag%27s_invasion_of_Gotland',
    },
  },
})

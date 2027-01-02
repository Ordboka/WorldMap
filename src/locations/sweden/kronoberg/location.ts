import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Kronoberg',
  kind: 'area',
  tagline: 'Forest, stones and small lakes, and in the middle of the trees people who blow glass in every colour there is. The rain has just stopped.',
  coords: [56.87, 15.052],
  secrets: {
    cake: {
      name: 'Start in the middle',
      icon: '🍓',
      difficulty: 'easy',
      clue: 'At Tingsryd, in the south, a table has been laid in the garden. Everybody is waiting for somebody to be brave.',
      fact: 'Ostkaka is a warm, grainy cheesecake with jam and cream, and in [Småland](smaland) you always start eating it in the middle. It used to be baked in copper lined with tin. If the lining cracked, the copper was poisonous, so the guests got the centre. The edge was for others.',
      more: `The others were the children and the servants. A kinder explanation is that the middle is simply the best part, because it is creamier there. The copper dishes are long gone, and people still start in the middle.

It is made of milk that has been turned with rennet, mixed with eggs, cream, sugar and almonds. At big feasts every family brought a dish, and it was a matter of honour to bring the best ostkaka. People talked about who had. It has been known in Sweden since 1538 at least, when it turned up in a dictionary.

What kind of jam? Some say cherry, some say strawberry. This is not a question to ask if you are in a hurry.`,
      source: 'https://www.visitsmaland.se/en/discover/ostkaka-from-smaland/',
    },
    flatpack: {
      name: 'The table that did not fit',
      icon: '🔩',
      difficulty: 'medium',
      clue: 'In Älmhult, in the south-west, a man has a small car and a table. He has been standing there for a while.',
      fact: 'In 1956 a draughtsman in Älmhult had to take a table with him in his car, and it would not go in. So he took its legs off. The furniture shop he worked for liked the idea, and people all over the world have been putting legs on tables ever since.',
      more: `The table had three legs and a top shaped like a leaf, so it was called Lövet, the leaf. The man was Gillis Lundgren. He went on to draw a great deal of furniture, including a very well-known bookcase. The shop was IKEA.

It had begun as a boy’s business on a farm near here. He sold by post, and tables sent by post tended to arrive broken. Without legs they broke less, and a van full of them was no longer mostly a van full of air.

Some people say that he sawed the legs off. Either way, the screws came later. The first shop in Älmhult is a museum now.`,
      source: 'https://www.guinnessworldrecords.com/world-records/107974-first-flatpack-furniture',
    },
    singer: {
      name: 'The girl at the fair',
      icon: '🎻',
      difficulty: 'hidden',
      clue: 'It is market day in Ljungby, by the road in the west. Somebody small is standing on something round.',
      fact: 'Christina Nilsson was the seventh child of a poor family near Växjö. She sang at fairs and played her brother’s fiddle, until a man at the fair in Ljungby heard her and paid for lessons. In 1883 she sang on the first night of the Metropolitan Opera in New York.',
      more: `She was about fourteen that day in Ljungby. The man was a deputy governor. He sent her to a singing teacher, then to Stockholm, and in 1860 she went to Paris. Four years later she sang the lead in La Traviata there, and that was that. Tchaikovsky heard her in Moscow and thought nobody could be a better Marguerite. That was also her part on the first night in New York.

She turns up in books. Tolstoy mentions her in Anna Karenina, and Edith Wharton in The Age of Innocence. Many people think that Christine in The Phantom of the Opera is her too: a girl from Sweden with a father who plays the fiddle at fairs, and a voice that nobody expected.`,
      source: 'https://skbl.se/en/article/ChristinaNilsson',
    },
  },
  sights: {
    glass: {
      name: 'The warmest room in the forest',
      icon: '🔥',
      fact: 'Glass has been blown at Kosta since 1742. The hall with the furnaces was always warm, so in the evening the village came in: neighbours, hunters, tramps with stories to tell. They baked herring in the oven where the new glass cooled. It is called hyttsill.',
      more: `Hytta is the hall where the glass is made, and sill is herring. You can still have a hyttsill evening. When the glassblowers go home, long tables are carried in, and there is salted herring, fried pork, potatoes and lingonberry jam, with ostkaka afterwards. Somebody dressed as a tramp usually turns up with a guitar.

Kosta was started by two officers called Koskull and Staël von Holstein. They took the beginning of each name, and that was the name of the works, and later of the village: Ko-sta.

There was plenty of wood here for the furnaces and not much else to live on, and more works followed. People call this part of the forest Glasriket, the Kingdom of Crystal. About a dozen glassworks and studios are left, and you may walk in and watch.`,
      source: 'https://www.visitsmaland.se/en/discover/hyttsill-in-the-kingdom-of-crystal/',
    },
    thor: {
      name: 'Thor, who runs on firewood',
      icon: '🚂',
      fact: 'Thor has been at work on the lake Helgasjön since 1887, and it is the oldest steamer in Sweden that still burns wood. In summer it takes people up to the lock at Åby. The lock is just as old, and there is none further south in the whole country.',
      more: `It was built in Stockholm to pull barges and carry passengers between Räppe, near Växjö, and Asa, further up the lakes. In the 1930s the lorries took over. The boat was given to the museum in Växjö in 1957, and the museum runs it to this day.

It is 16 and a half metres long and has room for fifty people. The lock could take a boat nearly twice that size.

The trip begins below the ruin of Kronoberg Castle, on an island in the lake. The county is named after it.`,
      source: 'https://www.visitsmaland.se/en/discover/go-with-a-steam-boat/',
    },
    vaxjo: {
      name: 'The church that changed its hat',
      icon: '⛪',
      fact: 'In 1740 lightning struck one of the two spires of Växjö Cathedral, and the roof burnt down. The tower got a single cap instead. A hundred years later that was out of fashion, and it got stepped gables and no spire at all. In 1960 it got its two spires back.',
      more: `The two spires go back to the 1580s, when the tower was repaired after a war. The architect who put up the stepped gables in the 1850s said that his work would last for a hundred years. He was right.

Inside, a good deal is made of glass, because the glassworks are just down the road: the altarpiece, the font, a tree that holds candles. The tower is 63 metres high. Until 2018 nothing in Växjö was taller.

The church is said to have been founded by Sigfrid, a missionary from England. How much of that is true, nobody knows. But the first stone church stood here before 1200.`,
      source: 'https://en.wikipedia.org/wiki/V%C3%A4xj%C3%B6_Cathedral',
    },
  },
})

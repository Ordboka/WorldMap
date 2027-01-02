import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Luleå',
  kind: 'city',
  tagline: 'Midnight in June, broad daylight, and nobody thinks of going to bed.',
  coords: [65.583, 22.155],
  was: ['sweden/norrbotten#gammelstad'],
  secrets: {
    thumb: {
      name: 'The biggest thumb in the world',
      icon: '👍',
      difficulty: 'medium',
      clue: 'On the north harbour stands somebody with a clipboard. It must be about something very big.',
      fact: 'On the 75th day of 2013, Luleå celebrated that it was growing towards 75,000 people. 2,493 of them stood on the frozen harbour in the shape of a thumb. The record book said no: they were not dressed alike enough.',
      more: `It was the middle of March, so everybody had come in the coat they had. A thumb in one colour would have counted.

The ice here is used for more than thumbs. The sea is so full of river water that it is hardly salt, and freezes hard. When the ice is about 40 centimetres thick, a path is ploughed on it around the whole town, for walking, skating and kick sleds. When it is half a metre, there are roads for cars, some 30 kilometres of them, out to the islands. They have road signs, a speed limit, and a season.`,
      source: 'https://visitlulea.se/media/2tbnbzvn/lulea-guiden_eng_low.pdf',
    },
    harbour: {
      name: 'The harbour that became a meadow',
      icon: '⚓',
      difficulty: 'medium',
      clue: 'Follow Old Harbour Street in Gammelstad to its end. You will not get your feet wet.',
      fact: 'Luleå was founded in 1621, here, with ships at the end of the street. But the [land was rising](rebound) out of the sea, and soon the harbour was too shallow. In 1649 the town had to move ten kilometres. Some refused, until the king gave the order.',
      more: `In the Ice Age the ice was thicker here than anywhere else in northern Europe, and its weight pressed the land down. The ice is gone, and the land is still on its way back up, by about nine millimetres a year. That is nothing on a Tuesday. In a lifetime it is most of a metre, and a jetty ends in grass.

The street is still called Gamla Hamngatan, Old Harbour Street. On the map around the new town several places have names that end in “ö”, which means island: Porsön, Hertsön, Svartön. You can walk to all of them.`,
      source: 'https://www.lulea.se/language/english/facts/history.html',
    },
    tower: {
      name: 'The tower without permission',
      icon: '🔔',
      difficulty: 'hidden',
      clue: 'In Gammelstad, look at what stands by itself next to the old church. Officially, it should look different.',
      fact: 'The farmers of Gammelstad drew a new bell tower and sent the drawing to Uppsala for approval. It came back changed. They put it in a cupboard, and built the tower they had wanted in the first place. It never got its permission.',
      more: `They could afford to be stubborn. The [Lule River](luleriver) was full of salmon, and salmon was silver. The altarpiece in the church was carved in Antwerp, by the best people there were, around 1520. It cost 900 silver marks, and the farmers are said to have paid the lot in cash, in advance.

A guide in Gammelstad calls it the highest building in Luleå that was put up without a permit.`,
      source: 'https://www.swedishlapland.com/stories/world-heritage-gammelstad/',
    },
    cloud: {
      name: 'Where the cloud lives',
      icon: '☁️',
      difficulty: 'easy',
      clue: 'North of the town lie some very long houses without windows. Something is on its way in through the wall.',
      fact: 'What you put in the cloud lies on the ground somewhere. A good many holiday photos lie here: these are the first halls that Facebook built outside America. The computers get hot, and the cold northern air that cools them is free.',
      more: `Tens of thousands of computers stand in long rows, day and night, with your photos, your comments and your likes. The air comes in through the walls, is blown past them, and goes out again. Some of the warmth stays behind to heat the office.

The other thing they need is electricity, and the [Lule River](luleriver) makes twice as much of it as the Hoover Dam. It hardly ever fails here, so the halls opened in 2013 with less than a third of the usual emergency engines.`,
      source: 'https://www.datacenterknowledge.com/hyperscalers/live-in-lulea-facebook-goes-global-and-gets-greener',
    },
  },
  sights: {
    gammelstad: {
      name: 'Gammelstad, the town for Sundays',
      icon: '🛖',
      fact: 'Around this stone church stand 404 cottages where nobody lived. The farmers came from so far away that they could not get home the same day, so each family built a place to sleep. When the weekend was over, they locked the door.',
      more: `The far north had 71 of these church towns once. Sixteen are left, and this one is the largest. The custom is some four hundred years old. A few times a year the owners still come, and the rest of the time the shutters are closed.

It was not all sermons. The young and the old came on different weekends, so that nobody was in the way. On the great holidays people went round in the evening and knocked on each other’s windows. If somebody opened, you had to sing a song or say a poem. If it was good, you were let in for coffee and cakes. Cooking was not allowed on a Sunday, but coffee did not count. A good many marriages began like that.

The name means “old town”. Luleå began here, and then had to leave. A meadow close by can tell you why.`,
      source: 'https://www.swedishlapland.com/stories/world-heritage-gammelstad/',
    },
    icebreakers: {
      name: 'The icebreakers’ summer holiday',
      icon: '🚢',
      fact: 'These ships keep the harbours of the north open in winter. In summer they wait. When the ice gets really tough, they pump water from one side of the ship to the other, until it rocks itself free. The crew of the Oden calls it the duck walk.',
      more: `They are named after the old Norse gods and their relatives: Atle, Frej, Ymer, Oden. The three big sisters with the yellow upper floors are from the 1970s. They push through ice more than a metre thick at walking speed, day and night. If it is thicker still, the ship slides up on top of it and breaks it with its weight.

The yellow part looks like a block of flats, and that is what it is. All the cabins were put up there, as far as possible from the noise of the ice on the hull.

Oden does not always get a summer holiday. She often takes researchers to the Arctic Ocean instead.`,
      source: 'https://www.whoi.edu/ocean-learning-hub/multimedia/rocking-the-boat/',
    },
    shopping: {
      at: [3.0, 1.0, 1.1],
      name: 'Shopping, the street with a roof',
      icon: '🛍️',
      fact: 'When it opened in October 1955, this was the first indoor shopping centre built in the world. Its architect [Ralph Erskine](erskine) wanted to move the life of the town indoors for the winter: shops, cafés, a cinema, and somewhere to meet.',
      more: `Its name is simply Shopping, in English, which was very modern. The floors lie half a storey apart, joined by stairs and escalators all over the place. It was so easy to get lost that hostesses were hired to show people the way. In the basement was a cinema shaped like an egg, with walls of raw concrete, called the Grotto.

Erskine had seen a shopping street in Canada where everybody froze. The mall in Minnesota that is often called the first one opened a year later than this.

It has been rebuilt many times, and people still buy socks there.`,
      source: 'https://ultraswank.net/stores/a-mid-century-shopping-centre-in-northern-sweden',
    },
    cathedral: {
      at: [-0.7, 3.2, 1.3],
      name: 'The chandelier that came back',
      icon: '⛪',
      fact: 'Churches follow fashion too. In the 1930s the dark carved wood in Luleå’s cathedral was torn out, everything was painted white, and the great chandelier was taken down. In the 1980s it was allowed back, in a corner. Since 2004 it hangs in the middle.',
      more: `This is the third church on the spot. The one before it burned in 1887, with most of the town. The new one was finished in 1893, in red brick, and became a cathedral in 1904: the northernmost in Sweden, and the youngest.

It has had a new inside for almost every generation. First brown wood, everywhere. Then white. Then red and gold, with fine cracks painted on the white walls so that they would look less new.`,
      source: 'https://www.svenskakyrkan.se/luleadomkyrko/lulea-domkyrka',
    },
  },
  topics: {
    erskine: {
      name: 'Ralph Erskine',
      when: 'Architect, 1914–2005',
      text: 'He was British, went to a Quaker school, and lived in Sweden for nearly all of his grown-up life. He also drew homes for the miners of Svappavaara, north of the Arctic Circle, and the Byker Wall in Newcastle. Who was going to live there mattered to him as much as the bricks.',
      source: 'https://en.wikipedia.org/wiki/Ralph_Erskine_(architect)',
    },
  },
})

import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Skellefteå',
  kind: 'city',
  tagline: 'Everything that matters here is made of wood: the tower, the bridges, the town for Sundays. The rest is ice.',
  coords: [64.7503, 20.952],
  was: ['sweden/vasterbotten#icehole'],
  secrets: {
    icehole: {
      name: 'Poems in a hole in the ice',
      icon: '🥶',
      difficulty: 'easy',
      clue: 'Somebody has sawn a swimming pool out of the frozen river. Listen for a verse.',
      fact: 'For years the ice on the river here was sawn open for a winter swimming contest. Before the races came the poetry, read aloud in the water. You have thirty seconds. The first ten go on learning to breathe again.',
      more: `The pool is 25 metres long, the water is close to zero, and most people keep a woolly hat on. Those who saw it had an easy time in the river: they pushed the blocks in under the ice, and the current carried them away to the sea. In 2024 the contest moved down to the sea itself, at Skelleftehamn. There is no current there, so every block has to be lifted out, and it takes twice as long.

One winner of the poetry came from Liverpool. The man in charge says it is an art not to begin too soon. There is a contest for music in the hole as well.

All this is arranged by a club called Mörkrets och kylans glada vänner: the Happy Friends of Darkness and Cold.`,
      source: 'https://norran.se/english/skelleftehamn/artikel/breaking-the-ice-new-location-new-tests-for-winter-swim-crew/rx4e22vl',
    },
    pulse: {
      name: 'The bridge that sees a doctor',
      icon: '🩺',
      difficulty: 'medium',
      clue: 'There is a second wooden bridge in town, down the river, and it hangs from ropes of steel. Somebody is listening to it.',
      fact: 'Älvsbackabron is a wooden bridge from 2011, for people on foot. Researchers fitted it with instruments that feel how it sways, stretches and gets damp. To check their sums, they had twenty people walk across and measured how it shook.',
      more: `It hangs from four masts, each 24 metres high, and makes the whole jump over the river without a leg in the water: 130 metres. Wood is light, and a light bridge moves when people walk on it. Nothing dangerous, but nobody likes to feel seasick on the way to the shops.

So there are receivers that write down where the middle of the bridge is, once a second, and a small weather station on top of one mast. One winter’s day it was −22 °C, one day in May +22 °C, and the bridge had shifted with the weather, as wood and steel do.

The town has one of the oldest wooden bridges in Sweden, two kilometres upstream. That one has been carried off by a flood and put back, and has never complained.`,
      source: 'https://bioresources.cnr.ncsu.edu/resources/multivariate-screening-of-the-weather-effect-on-timber-bridge-movements',
    },
    holes: {
      name: 'Small holes in an old wall',
      icon: '🕯️',
      difficulty: 'hidden',
      clue: 'By the northern end of the red bridge stands a grey storehouse. Somebody is about to go in with a lamp.',
      fact: 'On 15 May 1809 Swedish and Russian soldiers fought over this bridge. About 700 Swedes stood against some 6,000. The storehouses by its northern end still have the bullet holes.',
      more: `It was the last spring of the war in which Sweden lost Finland. The Russian army was on its way south along the coast, short of food. In Skellefteå there were stores.

The river was still covered with ice. Twenty men from Västerbotten were told to break up the bridge while they were being shot at, so that no cannon could follow. The Swedes got away to the south, and met more Russians, who had come round the other way. Most of them had to give up. Some 130 were killed or wounded.

A stone by the bridge remembers the day.`,
      source: 'https://en.wikipedia.org/wiki/Battle_of_Skellefte%C3%A5',
    },
  },
  sights: {
    sara: {
      name: 'Sara kulturhus',
      icon: '🌲',
      fact: 'Twenty storeys, almost 80 metres high, and made of wood. When it opened in 2021 few wooden houses in the world were taller. The trees had grown within 60 kilometres. The hotel rooms came ready-made, as boxes, and were stacked between two lift shafts.',
      more: `It is one of the tallest wooden buildings in the world, and the hotel is only the top of it. Below are the theatre, the town library, two art galleries and six stages. It is all in one house, so somebody who has come to borrow a book may walk into a rehearsal.

More than 12,000 cubic metres of timber went into it, and new trees were planted where the old ones had stood. A wooden house goes up fast, too: nobody has to wait for concrete to dry. The windows look as if they float in front of the timber, and somebody has to clean 7,700 square metres of them.

It is named after [Sara Lidman](lidman), who wrote about people with small farms in deep forest, not far from here.`,
      source: 'https://www.mynewsdesk.com/se/sarakulturhus/news/sara-kulturhus-wood-sustainability-and-spider-man-433142',
    },
    bonnstan: {
      name: 'Bonnstan, the farmers’ town',
      icon: '🏚️',
      fact: 'On church weekends the young slept here, a long way from home. In the evening boys went from door to door and said a poem. If a girl opened, one of them could come in, lie down beside her with all his clothes on, and talk till morning. Mostly nobody opened.',
      more: `The boys went in a flock, and the leader chose the door. The rest stood behind him and hoped. A no was a no, and they moved on. A yes might end in a wedding. In a [church town](kyrkstad) you met people who were not your cousins.

Bonnstan means the farmers’ town. It has 114 houses with 376 rooms, each with its own door, and a room can have an owner of its own. There is no electricity, and nobody has ever painted the walls. Most of it was built after a fire in 1835.

[Carl von Linné](linnaeus), who gave the plants of the world their Latin names, came past in 1732 and counted 350 to 400 houses in neat rows. In the 1850s soldiers sometimes had to keep order on the great holidays. So it was not all poetry.`,
      source: 'https://www.visitskelleftea.se/en/290832/Bonnstan',
    },
    lejon: {
      name: 'Lejonströmsbron',
      icon: '🌉',
      fact: 'This wooden bridge opened in 1737, and no older one is left in Sweden. In 1868 it got a speed limit. Whoever drove faster than a person on foot had to pay five riksdaler. It was a good idea not to end up behind a slow one.',
      more: `The farmers built it and paid for it themselves, and then took a toll: one öre for a walker, three for a rider, six for a horse and cart, twelve for a wagon with several horses.

It has had a hard life. The ice pushed at it in 1755, a spring flood took it in the 1770s, and two years later it was back. In the 1860s and 70s the stone pillars came. Today it is just over 200 metres long, once it was 267. In 1914 it was closed to traffic, because the town had a new one. In the 1930s cars were let on again.

One spring day in 1809 it was a battlefield. There is more about that at the storehouse by its northern end.`,
      source: 'https://en.wikipedia.org/wiki/Lejonstr%C3%B6msbron',
    },
    church: {
      name: 'Landskyrkan',
      icon: '⛪',
      fact: 'The church is from 1800, and it is the fourth on this spot. Inside sits a wooden Mary, probably carved in the 1100s. So she is older than all four of them. The heavy white church, by the way, rests on a raft of timber.',
      more: `The first church was built of wood around the 1330s, the second was ready in 1386, and the third, of stone, in 1507. One room of that is left. Then Jacob Rijf, a master builder, turned it into a cross with four equal arms, with pillars at every door and a dome on top.

A German traveller, Leopold von Buch, came by soon after. He called it the largest and most beautiful building in the north of Sweden, “rising like a Palmyra’s temple out of the desert”. By desert he meant forest.

Mary is made of walnut, a tree that does not grow up here, so she has come a long way. Few carvings of her as old as this are left anywhere. The child that sat on her knee has been lost. She has kept her seat.`,
      source: 'https://www.svenskakyrkan.se/skelleftea/landskyrkan',
    },
  },
  topics: {
    lidman: { name: 'Sara Lidman', when: 'Writer, 1923–2004', text: 'She came from the village of Missenträsk, in the forest inland from here. Her novels are about poor farmers in the north, and they speak in a mix of dialect and the Bible. She also spoke up against apartheid in South Africa and the war in Vietnam.', source: 'https://en.wikipedia.org/wiki/Sara_Lidman' },
    kyrkstad: { name: 'Church town', when: 'From about 1600', text: 'In the north of Sweden it could be a day’s journey to church. So the farmers built small houses around it, to sleep in when they came for the weekend. Sixteen such towns are left.', source: 'https://www.svenskakyrkan.se/skelleftea/kulturarvet' },
  },
})

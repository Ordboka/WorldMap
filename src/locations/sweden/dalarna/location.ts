import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Dalarna',
  kind: 'area',
  tagline: 'Where Sweden keeps its red horses, its red paint and its longest night.',
  coords: [60.98, 14.75],
  secrets: {
    midsummer: {
      name: 'The longest day',
      icon: '🌿',
      difficulty: 'easy',
      clue: 'By the southern end of the big round lake, a whole village is waiting to lift something.',
      fact: 'At Midsummer, in late June, Swedes dress a tall pole in leaves and flowers, raise it by hand, and dance around it. In Dalarna every village has its own pole and its own day, so you can celebrate all week.',
      more: `The night before, people sit together and bind garlands of birch leaves and flowers. Then the pole is carried in, with fiddlers in front, and pushed up bit by bit with long forked poles while somebody shouts “heave”. In the villages around [Lake Siljan](siljan) many still wear the costume of their own parish for it.

After that come ring dances for all ages, among them one where grown-ups hop about like frogs. Lunch is herring, new potatoes with dill, and strawberries. In this part of the world it hardly gets dark at all.`,
      source: 'https://www.visitdalarna.se/en/everything-you-need-know-about-midsummer-dalarna',
    },
    toilet: {
      name: 'The royal way out',
      icon: '🚽',
      difficulty: 'medium',
      clue: 'South-west of Falun stands a very old wooden house. Ask it about the back door that is not a door.',
      fact: 'In 1520 the young nobleman [Gustav Vasa](vasa) was on the run from the Danish king. When soldiers came to this house at Ornäs, the lady of it helped him out through the toilet. Three years later he was king of Sweden.',
      more: `Her name was Barbro Stigsdotter. The chronicle says that her husband Arent meant to hand their guest over, and that she would not have it. The guest room was upstairs, and so was the toilet: a little box that hung on the outside of the wall, over nothing.

The house is still there. Its logs were cut in the winter of 1503, and it opened as a museum in 1758, so people have been coming to look at that toilet for well over 250 years.`,
      source: 'https://www.borlange.se/uppleva-och-gora/kultur/museer-gallerier-och-konst/ornasstugan/ornasstugan-in-english',
    },
    tjikko: {
      name: 'Old Tjikko',
      icon: '🌲',
      difficulty: 'hidden',
      clue: 'High up in the north-west, where nothing grows tall, one thin tree has seen everybody come and go.',
      fact: 'This spruce looks like nothing much, and is five metres tall. But its roots are about 9,500 years old. When it started, the ice sheet had only just left. The scientists who found it named it after their dog.',
      more: `The trunk you see is only a few hundred years old. When one dies, a new one grows from the same roots, or a branch pressed down by snow takes root and starts again. It is the same tree every time, a copy of itself.

For thousands of years it was a low bush, because the wind up here on [Fulufjället](fulufjallet) did not allow more. In the 20th century it got warmer, and it stood up. The wood under it was dated by its carbon: there were pieces of 375, 5,660, 9,000 and 9,550 years.`,
      source: 'https://en.wikipedia.org/wiki/Old_Tjikko',
    },
    paint: {
      name: 'Red from the rubbish heap',
      icon: '🪣',
      difficulty: 'medium',
      clue: 'Near the big hole in Falun somebody is stirring a pot. It is not dinner, though there is flour in it.',
      fact: 'The red of all those Swedish cottages comes from here. What the copper mine threw away was full of iron. Burnt, ground, and boiled with rye flour and linseed oil, it made a cheap paint that keeps wood from rotting.',
      more: `Rich people’s houses in the 1600s were built of red brick, and a wooden house in red looked, from a distance, nearly as good. In time it came to the countryside, and “a red cottage and a potato patch” became the Swedish way of saying that you have a home and all is well.

The mine closed in 1992, but the heaps are still there, and so is the paint. It may only be called Falu Rödfärg if the colour comes from Falun.`,
      source: 'https://en.wikipedia.org/wiki/Falu_red',
    },
  },
  sights: {
    horse: {
      name: 'The biggest Dala horse',
      icon: '🐴',
      fact: 'For some 400 years people in the villages around Mora have carved small horses out of leftover wood. The toy became the sign of all Sweden. This one, by the road at Avesta, is 13 metres tall, made of concrete and weighs 67 tonnes.',
      more: `The small ones are still carved from pine and painted by hand, many of them in the village of Nusnäs by [Lake Siljan](siljan). The orange-red goes on first. Then somebody with a steady hand puts two colours on one brush and paints the saddle and the harness in a few strokes. The style is called “kurbits”, after the gourd that shaded the prophet Jonah in the Bible.

The big one has stood here since 1989, and it is in the Guinness book as the largest of them all. In 2019 it had its cracks filled and got a new coat of paint.`,
      source: 'https://www.guinnessworldrecords.com/world-records/780288-largest-dala-horse-sculpture',
    },
    siljan: {
      name: 'The Siljan Ring',
      icon: '☄️',
      fact: 'Look from above: the lakes lie in a circle. About 377 million years ago a rock some five kilometres wide fell from space here. The crater is 52 kilometres across, the largest in Europe.',
      more: `The old hard rock in the middle is a round hill today. Around it runs a ring of softer stone, full of fossils from the sea that was here first. Much later the ice scraped that ring out, and the hollows filled with water: [Siljan](siljan), Orsasjön, Skattungen and Ore.

People have drilled deep into the crater to look for gas, twice. They did not get rich, but scientists found something odder in the cracks: tiny fossils of fungi that had lived far below the ground, without any air.`,
      source: 'https://en.wikipedia.org/wiki/Siljan_Ring',
    },
    vasaloppet: {
      name: 'Vasaloppet',
      icon: '⛷️',
      fact: 'On the first Sunday in March, more than 15,000 people ski 90 kilometres from [Sälen](salen) to Mora, all in one race. They follow a refugee: [Gustav Vasa](vasa), who fled this way from the king’s soldiers in the winter of 1520–21.',
      more: `He had asked the people of Mora to join him against the Danish king. They said no. Then they heard how bad things were in the rest of the country, and sent their two best skiers after him. They caught up with him in Sälen, and he turned round. The race goes the way he came back.

The first one was in 1922, with 119 people at the start. The winner took seven and a half hours. The best now need less than half of that. The rest get warm blueberry soup on the way. Over the finish in Mora it says that you have skied in the tracks of your fathers, for victories to come.`,
      source: 'https://en.wikipedia.org/wiki/Vasaloppet',
    },
    dalhalla: {
      name: 'Dalhalla',
      icon: '🎶',
      fact: 'A limestone quarry, 60 metres deep and 400 long, that is now a concert stage. A retired opera singer who was looking for a stage found it in the woods in 1991, and thought it would do. It does: every summer there are 20 to 25 concerts.',
      source: 'https://www.visitdalarna.se/en/dalhalla',
    },
  },
  topics: {
    siljan: {
      name: 'Lake Siljan',
      text: 'The big round lake in the middle of Dalarna, with Mora at its northern end. It fills a part of a crater that a rock from space made some 377 million years ago.',
      source: 'https://en.wikipedia.org/wiki/Siljan_(lake)',
      coords: [60.87, 14.8],
      across: 170,
      area: true,
    },
    salen: {
      name: 'Sälen',
      text: 'A village in the west of Dalarna with some 650 people and seven ski resorts, so in winter it is a good deal more. The race Vasaloppet starts just south of it.',
      source: 'https://en.wikipedia.org/wiki/S%C3%A4len',
      coords: [61.15, 13.267],
      across: 200,
    },
    fulufjallet: {
      name: 'Fulufjället',
      when: 'National park since 2002',
      text: 'The southernmost of the Swedish mountains, 1,044 metres high, in the far north-west of Dalarna. It goes on into Norway, and is a national park on that side as well.',
      source: 'https://en.wikipedia.org/wiki/Fulufj%C3%A4llet_National_Park',
      coords: [61.583, 12.667],
      across: 260,
    },
    sundborn: {
      name: 'Sundborn',
      text: 'A village of some 760 people, a few kilometres outside Falun. It would be like any other, if Carl and Karin Larsson had not lived here. Their house is a museum.',
      source: 'https://en.wikipedia.org/wiki/Sundborn',
      coords: [60.667, 15.767],
      across: 80,
    },
  },
})

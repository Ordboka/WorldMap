import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Norrbotten',
  kind: 'area',
  tagline: 'A quarter of Sweden, a town on the move, and a hotel that melts.',
  coords: [66.667, 20.074],
  secrets: {
    cars: {
      name: 'Cars in disguise',
      icon: '🏎️',
      difficulty: 'easy',
      clue: 'On a frozen lake in the south-west, somebody is driving in circles and does not want to be seen.',
      fact: 'Every winter the car makers of the world come to Arjeplog to brake, skid and spin on frozen lakes. What stops here stops anywhere. The newest models wear swirly stickers, so that nobody can tell what they will look like.',
      more: `It began in the early 1970s. The German company Bosch was working on brakes that do not lock, and looked for a big, flat and very slippery place to try them. They had seen planes land on the ice here, and got in touch with the people who looked after the runway.

About 1,800 people live in the town. In winter there are more than 8,000. The ice is cared for like a lawn: snow keeps it warm, so off it goes, and the testing usually waits until there are 60 centimetres to drive on.`,
      source: 'https://www.amusingplanet.com/2021/04/the-remote-swedish-town-that-drives.html',
    },
    golf: {
      name: 'An hour in the air',
      icon: '⛳',
      difficulty: 'medium',
      clue: 'In the far south-east, where Sweden stops, someone is waiting for a ball to come down.',
      fact: 'The border with Finland runs right across this golf course, and in Finland it is always an hour later. Hit the ball on the sixth hole and it lands an hour from now. Get it straight in, and you have the longest hole-in-one in the world.',
      more: `Eleven of the holes are in [Haparanda](haparanda) in Sweden, and seven in Tornio in Finland. Every green has the flags of both countries. Nobody asks for a passport.

It works in the other direction as well: play back to Sweden, and your ball is down before you hit it. Around midsummer the sun stays up all night, so people also play at three in the morning, whichever three that may be.`,
      source: 'https://galavante.com/destinations/travel-buzz/quirky-a-golf-course-in-two-countries/',
    },
    mirror: {
      name: 'The room that is not there',
      icon: '🪞',
      difficulty: 'hidden',
      clue: 'By the Lule River, half-way to the coast, look for a piece of forest with very straight edges.',
      fact: 'Up in this tree hangs a hotel room, four metres each way, with walls of mirror. All you see is more forest. For the birds, who would fly straight into it, there is something in the glass that only birds can see.',
      more: `It is called the Mirrorcube, and it is wrapped around the trunk of a living pine near the village of Harads. Inside is plain plywood, with a double bed, a small living room and a terrace on the roof. You get in over a rope bridge from the tree next to it.

The other rooms of the Treehotel are easier to find. One looks like a flying saucer, and one like the nest of a very large bird.`,
      source: 'https://www.archiweb.cz/en/b/zrcadlova-kostka',
    },
    palt: {
      name: 'After the dumplings',
      icon: '🥟',
      difficulty: 'medium',
      clue: 'Follow the steam to a table by the sea in Piteå. Do not make plans for the afternoon.',
      fact: 'Palt is a big, heavy potato dumpling with pork inside, eaten with butter and lingonberries. One is a meal, and nobody stops at one. There is even a word for the happy hour afterwards, when nobody can get up: paltschwiimen.',
      more: `Everybody in the north eats palt, but Piteå has made it its own. The potatoes go in raw, grated and squeezed, and that makes it a little darker than the dumplings of southern Sweden. The town has a palt academy with an official recipe, and a contest in eating it. First prize is palt for a year.

In the village of Öjebyn, next door, is a diner that serves nothing else. It has eighteen kinds, one of them with reindeer.`,
      source: 'https://atlasobscura.com/places/paltzerian',
    },
  },
  sights: {
    market: {
      name: 'Jokkmokk Market',
      icon: '🎪',
      fact: 'In 1602 a Swedish king decided that there should be a market here, in the coldest week of the year. He wanted people in one place, so that he could tax them and preach to them. That part is over, but the market has been held every winter since 1605.',
      more: `Why winter? Because then the lakes and rivers were frozen, and a frozen river is a good road. The [Sámi](sami) were already here with their reindeer, in the forests where the animals find food in the snow. Traders came up from the coast, and with them the priest, the judge and the taxman.

It was hardly meant kindly. The king wanted a firmer grip on the north, and on people who did not live where he could find them.

Today it is one of the great meetings of Sámi culture, with artists and craftspeople from all over Sápmi, the Sámi homeland, which has four countries in it. There are beak shoes of soft leather and belts woven in every colour, and also balloons and far too many sweets. It is often thirty below. Dress for it.`,
      source: 'https://jokkmokksmarknad.se/en/history/',
    },
    icehotel: {
      name: 'The Icehotel',
      icon: '🧊',
      fact: 'A hotel made of the river it stands beside. Each winter artists build it out of ice and snow, beds included. Each spring it melts, runs back into the Torne, and is gone. They have done this since 1990.',
      more: `The ice is cut in spring, when it is thickest, in blocks of up to two tonnes. All summer they lie in a cold store, waiting for winter. Then about fifty artists come from around the world to carve the rooms. No two are alike, and none of them is ever seen again.

It started by accident. There was an exhibition of ice art in a big igloo here, the rooms in the village were full, and some visitors asked if they could sleep in the igloo. They got a warm sleeping bag on a reindeer skin, and woke up delighted. It is about five degrees below zero in the rooms.`,
      source: 'https://www.icehotel.com/the-story',
    },
    kebnekaise: {
      name: 'Kebnekaise',
      icon: '🏔️',
      fact: 'The highest mountain in Sweden has two tops. The southern one used to be the highest, but it is made of ice, and the ice is melting. Since 2019 the northern one, which is only rock, has been the top of Sweden.',
      more: `Every September somebody from the university’s research station climbs up to measure. The northern top is at 2,096.8 metres and stays there. The southern one is a little lower each time. In fifty years it lost some 24 metres.

Below the tops lies Storglaciären, “the big glacier”. It has been weighed every year since 1946, as if it had a bank account: snow is paid in, melted water is taken out. No other glacier in the world has had its accounts kept in such detail for so long.`,
      source: 'https://www.su.se/nyheter/nyhetsartiklar/2026-09-16-kebnekaises-sydtopp-fortsatter-att-smalta',
    },
  },
  topics: {
    luleriver: {
      name: 'The Lule River',
      text: 'It comes down from the mountains and reaches the sea at Luleå, after 460 kilometres. It is one of the great rivers of the north, and has some of the largest hydroelectric power stations in Sweden.',
      source: 'https://en.wikipedia.org/wiki/Lule_River',
      coords: [65.75, 21.7],
      across: 300,
    },
    tornetrask: {
      name: 'Torneträsk',
      text: 'A lake 70 kilometres long in the mountains north-west of Kiruna, with the national park of Abisko on its shore. “Träsk” means swamp in ordinary Swedish, but up here it is a lake.',
      source: 'https://en.wikipedia.org/wiki/Tornetr%C3%A4sk',
      coords: [68.37, 19.1],
      across: 190,
      area: true,
    },
    haparanda: {
      name: 'Haparanda',
      text: 'The easternmost town in Sweden, right on the border. Tornio, next door, is in Finland.',
      source: 'https://en.wikipedia.org/wiki/Haparanda',
      coords: [65.833, 24.133],
      across: 260,
    },
  },
})

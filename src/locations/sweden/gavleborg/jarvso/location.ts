import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Järvsö',
  kind: 'area',
  tagline: 'Flax in flower, hay on the racks, and a church so big that it had to be turned around to fit its island.',
  coords: [61.7105, 16.172],
  sights: {
    church: {
      name: 'The church on the island',
      icon: '⛪',
      fact: 'The old church had 1,700 seats, which was not enough. In 1838 this one was ready, with 2,400. Then its walls began to crack. Twelve pillars were put in to hold it up, and once they stood there, the number of seats was down to 1,700.',
      more: `It is often called the largest country church in Sweden: 59 metres long, for a parish that had 3,400 people at the time. A church should lie from west to east, but this one was too long to lie across the narrow island. So it runs from south to north, along the ridge.

The fine pulpit from the old church was sold at auction in the 1890s, for one krona. The man who bought it left it in the attic. In 1936 he gave it back, and now it is in use again.

Outside stands a rune stone. Two brothers, Unnulfr and Fjolvarr, put it up for their father and their mother. It has been here longer than any of the churches that came and went beside it.`,
      source: 'https://www.svenskakyrkan.se/ljusnan/jarvso-kyrka',
      at: [3.13, 1.2, 1.7], size: [0.9, 1.9],
    },
    zoo: {
      name: 'A glutton by mistake',
      icon: '🐾',
      fact: 'Only Nordic animals live in this zoo, along three kilometres of wooden walkway. One is the wolverine. An old name for it, fjällfras, meant mountain cat. Germans made that Vielfraß, big eater, and it has never lived it down. In Latin it is called Gulo: glutton.',
      more: `The truth is that a wolverine plans ahead. When there is plenty to eat, it often hides some for later. It is no larger than a middle-sized dog, but its jaws can break bones and cut through frozen meat.

In Swedish the animal is a järv. The village is called Järvsö, so when the zoo opened in the early 1990s its name was obvious: Järvzoo. Today it is called Vildriket, the Wild Kingdom. Wolves, lynx, musk oxen and elk live here too, in large pieces of real forest on the side of the hill.

The people of the village do not say Järvsö, by the way. They say something like “Yash-uh”.`,
      source: 'https://sv.wikipedia.org/wiki/J%C3%A4rv',
      at: [-9.6, -0.35, 2.35], size: [2.4, 2.2],
    },
    bikes: {
      name: 'Down Barbro on a bicycle',
      icon: '🚵',
      fact: 'In summer the ski lifts on this hill carry bicycles. When the park opened in 2010 there were four trails to the bottom: Monica, Malin, Kristin and Barbro. They are named after the singer [Lill-Babs](lillbabs), whose real name was Barbro, and her daughters.',
      more: `She came from here, and she was at the opening herself. The trails that were built later have to do with her as well: many are called after her songs.

The first ski slope opened in 1937. It was one of the very first in Sweden. The lift was 200 metres long and had two bars. Four or five people held on to each of them and hoped for the best.

The men behind the bicycle park had been to Canada, and wondered why their own hill was asleep all summer. They had never built a trail in their lives, so they asked a Canadian to come over and show them how.`,
      source: 'https://jarvsobergscykelpark.se/en/info/about-us/',
      at: [-6.2, -2.1, 1.95], size: [1.7, 1.5],
    },
    linen: {
      name: 'The vicar and the flax',
      icon: '💧',
      fact: 'Turning flax into linen is hard work, and most of it was done by women. Around 1700 Olof Johan Broman, a vicar in Hudiksvall, had an idea: a water wheel could do the two heaviest jobs. In the end [Hälsingland](halsingland) had about a thousand flax barns and mills.',
      more: `The blue flowers are the easy part. Flax is pulled up by the roots, dried and combed free of its seeds. Then it has to lie until the stalks begin to rot. After that they are broken and beaten, until only the long fibres are left, soft and pale as hair. Those are combed again. Only then can anybody begin to spin, and nobody has said a word about weaving yet.

Beating and combing were the two jobs that went to the water wheel. The best years were from about 1750 to 1850, and a good many of the great farmhouses here were paid for with linen. Then came cotton, which was cheaper.

In the valley of Växbo, south of here, the last flax mill worked until the 1950s. Thirty years later ten people from the village started weaving linen there again.`,
      source: 'https://vaxbolin.se/en/linets-historia-i-halsingland',
      at: [9.35, -2.85, 1.5], size: [2, 1.6],
    },
  },
  secrets: {
    hambo: {
      name: 'The judges are only human',
      icon: '💃',
      difficulty: 'easy',
      clue: 'In the yard of the big farm across the river people are going round and round. Two of them sit still, and that must be very difficult.',
      fact: 'In 1965 a TV programme asked [Hälsingland](halsingland) for a long dance. Ninety-two couples came. It was such fun that they went on, every summer, from the village of Hårga to Järvsö. By 1979 there had to be a limit: 1,500 couples, all in folk costume.',
      more: `The dance is the hambo. It goes in three-time, two people turning as one, and it has a bend in the knees that should rise and fall like the hills of Hälsingland. The judges look at rhythm, style and technique, and at how well the two dance together.

People call it the [Vasaloppet](vasaloppet) of dancing, after the great ski race. There are several rounds, each in a different village on the way up the valley.

The yard is Stenegård's. A pharmacist, Julius Brun, began to build it in 1857. In its time it has had a pharmacy, a doctor, a savings bank, a dairy and a steam engine, and fifty cows in the building that is now a theatre.`,
      source: 'https://www.svt.se/kultur/svts-reporter-dansar-halsingehambon',
    },
    autograph: {
      name: 'Four young men and a pen',
      icon: '✍️',
      difficulty: 'medium',
      clue: 'Behind the big farm a television show is on. Four polite boys with a lot of hair are waiting for somebody famous.',
      fact: 'In 1963 the singer [Lill-Babs](lillbabs), from Järvsö, was in the same Swedish TV show as a young group from Liverpool. She wrote her autograph for The Beatles, and forgot to ask for theirs.',
      more: `The programme was called Drop In. The Beatles were on their first tour abroad. She was the main attraction of the evening, and they were four boys from England.

She went on singing for 65 years, in every corner of the country, and in Germany as well. She was known for talking to an audience as if everybody in it had come round for coffee. In a building at Stenegård there is a museum about her.`,
      source: 'https://www.skbl.se/en/article/BarbroSvenssonLillBabs',
    },
    bell: {
      name: 'The bell in the Black Hole',
      icon: '🔔',
      difficulty: 'medium',
      clue: 'The river is very deep below the church. Somebody has come with a boat, a rope and a rubber suit to look for something that has been there for centuries.',
      fact: 'The kings of the 1500s took church bells to make cannons. One from Järvsö is said to lie in the Black Hole, a deep place in the river: the night before the sledge left, somebody had been out sawing in the ice. Divers have looked. They could not say yes or no.',
      more: `[King Gustav Vasa](vasa) took a very large bell in 1531, and his son Erik another one in 1565. The story of the sawn ice is told about other churches too. That has not stopped anybody here from wondering.

The three bells that are left hung in a wooden tower beside the old church. When the new one was ready in 1838, they were moved from tower to tower on ropes, and never touched the ground.

The biggest weighs 2,275 kilos, and tells its own story in letters on its side. It was cast in 1536, it says, and served the people of Järvsö until “an unfortunate crack” made it useless, and it had to be cast again.`,
      source: 'https://www.svenskakyrkan.se/ljusnan/jarvso-kyrkklockor',
    },
    fiddler: {
      name: 'The fiddler of Hårga',
      icon: '🎻',
      difficulty: 'hidden',
      clue: 'A bare hill in the south, with one pine and a barn below it. By day nothing happens there. Come back when the sun is down, and do not dance.',
      fact: 'One Saturday night in Hårga, says an old legend, a stranger in a wide hat began to play. Nobody could stop dancing. Only one girl saw his hoof. At dawn he led them up the mountain, and there they danced until nothing was left but their skulls.',
      more: `Hårga is a real village, some fifty kilometres down the river. A priest wrote the story down in 1785. They say that the fiddler sat in a pine while they danced. The pine was cut down in 1931. Some think you can still see the ring in the ground on Hårgaberget, and hear the music when the moon is full.

His tune is one of the best known in Sweden. It has been played by folk musicians, dance bands and heavy metal groups. The dance that goes with it is the hambo, which used to be called horgadans.

The girl stayed behind on the floor of the barn. She had tried to warn the others, but it is hard to hear anything over a good fiddle.`,
      source: 'https://sv.wikipedia.org/wiki/H%C3%A5rgadansen',
    },
  },
  topics: {
    lillbabs: {
      name: 'Lill-Babs',
      when: 'Singer, 1938–2018',
      text: 'Barbro Svensson from Järvsö was discovered as a teenager and became one of the best-loved entertainers in Sweden. Her great hit of 1959 is sung in broad dialect, by a country girl who asks a certain Klas-Göran whether he still loves her. She sang for Sweden in the Eurovision Song Contest of 1961.',
      source: 'https://www.skbl.se/en/article/BarbroSvenssonLillBabs',
    },
  },
})

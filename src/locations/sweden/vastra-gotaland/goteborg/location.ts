import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Göteborg',
  kind: 'city',
  tagline: 'Trams, rain and terrible puns. The city was drawn by Dutchmen, pointed at by a king and finished by people who like a laugh.',
  coords: [57.645, 12.04],
  sights: {
    gotheborg: {
      name: 'The ship that nearly came home',
      icon: '⛵',
      fact: 'The Götheborg sailed to China for tea, silk and porcelain. In September 1745, after two and a half years away, she hit a rock and sank almost in sight of the harbour. The rock was well known, and an experienced pilot was on board.',
      more: `She belonged to the [Swedish East India Company](eastindia), which had its seat in this city and made many people in it very rich. The day was fair and clear and the wind was right. Nobody has ever been able to explain it.

Everybody on board was saved. About a third of the cargo was brought up, and tea that has been in the sea was not what anybody had ordered. But porcelain does not mind water, and what they got was sold so well that the voyage still made a profit.

Divers went back in the 1980s, and found nine tonnes of broken porcelain and nearly four hundred kilos that was whole. Then people in Göteborg had an idea that cost rather more: they built her again, in oak, with old tools. The new Götheborg went into the water in 2003 and sailed to China and back. She has passed the rock many times since then. So far, so good.`,
      source: 'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1700-talet/1745-gotheborg',
    },
    liseberg: {
      name: 'Liseberg, and the loudest wood in town',
      icon: '🎢',
      at: [-7.55, -10.55, 1.05],
      fact: 'Liseberg is one of the biggest amusement parks in the Nordic countries, in the middle of the city since 1923. Balder is its roller coaster of wood: over a kilometre of track, 36 metres high, 90 km/h, and a first drop that is nearly straight down.',
      more: `The city turned 300 and gave itself a great exhibition, with a park for fun beside it. The exhibition closed in the autumn. The fun did not.

Balder opened in 2003. On the way over the hills you are lighter than nothing: again and again the train goes down faster than you would fall, and you leave your seat as far as the bar allows. The physicists at the university have written about it with great warmth, and with formulas.

The neighbours could hear exactly how well it worked. The next year parts of the track got a tunnel, to keep the screams in.

The park’s own animal is a green rabbit with a pink vest. For the record, it was green before it went on the ride.`,
      source: 'https://en.wikipedia.org/wiki/Balder_(roller_coaster)',
    },
    poseidon: {
      name: 'Poseidon and his fish',
      icon: '🔱',
      at: [-4.1, -9.15, 1.35],
      fact: 'The god of the sea stands at the top of Avenyn, seven metres of bronze by [Carl Milles](milles), with a fish in one hand and a shell in the other. When he was unveiled in 1931 people complained about his proportions. Now he is the face of the city.',
      more: `Avenyn is the city’s big parade: a wide, straight street that begins by the moat and ends here, at Götaplatsen, with a theatre on one side, a concert hall on the other and the museum of art at the top, up all those steps.

Thousands of people came to see him unveiled. The critics walked round him and found that he was put together in an unusual way. In the water around him are creatures that nobody has a name for, but nobody complained about those.

It took a while. But he stood there in all weathers, and in this city that counts. In the end it turned out that he had been one of them all along. He has never said a word about it. He only looks at his fish.`,
      source: 'https://www.goteborg.com/en/places/poseidon',
    },
    ullevi: {
      name: 'The concert that shook Ullevi',
      icon: '🏟️',
      fact: 'In June 1985 Bruce Springsteen gave two concerts at Ullevi. At “Twist and Shout” nearly 60,000 people jumped in time. The stadium stands on clay, the clay began to jump too, and the whole thing was close to falling down.',
      more: `Clay is soft and full of water. Push it in the right rhythm, again and again, and it swings like a jelly. The stands and the roof of Ullevi were built to carry many people. They were not built to carry many people who all land at the same moment.

The repairs cost nearly three million pounds, and for a while there was no more jumping here: when David Bowie came in 1987, the concert was moved to the old shipyard at Eriksberg.

Since then the stadium has been given new legs, which go through the clay and all the way down to the rock. Springsteen has come back many times to test them. In 2012 there were more than 66,000 people on each of two evenings, and they jumped as much as they liked.`,
      source: 'https://gotevent.se/en/our-arenas/ullevi/arena-facts/ullevi-s-60th-anniversary/',
    },
    rain: {
      name: 'The best city in the world, when it rains',
      icon: '☔',
      fact: 'It rains in Göteborg on about one day in three. So for its 400th birthday the city set itself a goal: to be the best city in the world when it rains. It built a playground where the puddles are made on purpose.',
      more: `The playground has deep hollows to fill with rain and jump into, and shelters like the leaves of water lilies for the grown-ups, who do not know what is good for them.

That was not all. There are poems on the lids in the street, for people who look down because of the weather. On one square somebody has painted the footprints of a polar bear, in a paint that you can only see when it is wet. In sunshine there is nothing there at all.

People in the city were asked for ideas as well. One of them thought that beer should be free whenever it rains. With about 120 wet days a year, the city has not yet found the money.`,
      source: 'https://eurocities.eu/stories/gothenburgs-jubilee-rain-takes-the-spotlight/',
    },
    london: {
      name: 'Little London plays football',
      icon: '⚽',
      fact: 'So many British merchants lived here that a newspaper called the city “Little London” as early as 1766. They brought their habits along. At Heden, on 22 May 1892, the first real football match in Sweden was played. Örgryte won 1–0.',
      more: `For a long time the British were the largest group of foreigners in Göteborg. You can still meet them on the map: the technical university is called Chalmers after the son of a Scottish businessman, and a square is called after the Chapmans, who built ships.

Heden was a big, flat field where soldiers had trained. Örgryte met Lyckans Soldater, which means “soldiers of fortune”, but on the day they had none. There is a stone at Heden now, to say that it was here.

Football is still played at Heden, by anybody who likes, in any weather. So are the two other great British exports: queueing, and saying that it will probably clear up.`,
      source: 'https://en.wikipedia.org/wiki/First_football_match_in_Sweden',
    },
  },
  secrets: {
    glenn: {
      name: 'Everybody is called Glenn',
      icon: '🙋',
      difficulty: 'easy',
      clue: 'A lot of people are standing about on the big square with the king. You need to know only one name here.',
      fact: 'In 1982 IFK Göteborg had four players called Glenn. Supporters from Stockholm made up a song to tease them: “Everybody is called Glenn in Göteborg.” In Göteborg they liked it so much that they made banners with it.',
      more: `That year the team won the UEFA Cup, which no other club in the Nordic countries has done, so it was not a bad time to be a Glenn.

The song was meant to hurt. But it is hard to tease people who are laughing louder than you are, and the saying is now a part of the city. Visitors shout the name across squares to see what happens.

It should be said that it is not true. In May 2016 there were 3,098 men in all of Sweden who used the name Glenn. There are more people than that on a tram here on a wet Monday, or at least it feels like it.`,
      source: 'https://sv.wikipedia.org/wiki/Glenn',
    },
    special: {
      name: 'One of those special ones',
      icon: '🌭',
      difficulty: 'easy',
      clue: 'On the other side of the river, on Hisingen, there is a kiosk with red and white stripes. The cook has just boiled far too many potatoes.',
      fact: 'In 1942 two young footballers from Häcken asked at a kiosk on Hisingen for mashed potato on top of their hot dog. Next time they ordered “one of those special ones”. A hot dog with mash is still called a special here.',
      more: `There is a system. A “halv special”, half a special, is one sausage in a bun with mash on top. A “hel special”, a whole one, has two sausages. Nobody has ever seen a quarter.

The kiosk stood at Vågmästareplatsen. Mash on a hot dog sounds like something that could only happen by accident, but it is warm, it fills you up, and it keeps the sausage in its place. Others soon wanted the same.

With it you drink Pucko, a chocolate milk in a bottle, which came in the 1950s. Eat it over the pavement and not over your shoes. And keep an eye on the gulls. They know the system too.`,
      source: 'https://sv.wikipedia.org/wiki/Hel_special',
    },
    late: {
      name: 'Happy birthday, two years late',
      icon: '🎂',
      difficulty: 'medium',
      clue: 'At the old free port by the river something big and round is waiting under a lid. The calendar beside it can tell you for how long.',
      fact: 'Göteborg turned 300 in 1921, and celebrated in 1923. It turned 400 in 2021, and celebrated in 2023. The first time the great exhibition was not ready. The second time there was a pandemic. The cake had to wait both times.',
      more: `The party of 1923 was worth waiting for. The king opened it on 8 May, and by the autumn there had been 4.2 million visits. Much of what the city is proud of today was built for it: Götaplatsen, the museum of art and Liseberg.

A hundred years later everything was planned in very good time. Then came the pandemic, and nobody could invite anybody. So the city did what it had done before, and had its 400th birthday at the age of 402.

It would be unfair to call that a habit. Twice is a coincidence. But if you are invited to the 500th in 2121, do ask which year they mean before you buy a ticket.`,
      source: 'https://en.wikipedia.org/wiki/Gothenburg_quadricentennial_jubilee',
    },
    plan: {
      name: 'The same plan as in Java',
      icon: '🌴',
      difficulty: 'hidden',
      clue: 'Where the big canal comes out into the river, a roll of paper lies on a table. Beside it grows something that should not be able to grow here.',
      fact: 'Dutchmen planned Göteborg, because they knew how to build on wet ground. They had just built another town in the same way: Batavia in Java, now Jakarta. The streets and canals of the two looked very much alike. The weather did not.',
      more: `New Amsterdam in America, which is New York today, was laid out by the Dutch in the same years. So Göteborg has a sister on Manhattan and one near the equator, and only one of the three needs to clear away snow.

The Dutch had a lot to say here at first. It was even suggested that Dutch should be the official language. In 1641 the town was ruled by four Swedes, three Dutchmen, three Germans and two Scots, and the meetings cannot have been short.

Canals were what they knew, and canals were what they made. Some of them have been filled in since, and are now streets that are a little wider than they need to be. No palm trees have ever been found.`,
      source: 'https://en.wikipedia.org/wiki/Gothenburg',
    },
    moon: {
      name: 'Twelve cameras left behind',
      icon: '🌕',
      difficulty: 'hidden',
      clue: 'By the museum at the top of Avenyn a man of bronze is looking through a camera. Have a look at what he is looking for, and then further up.',
      fact: 'The famous pictures from the Moon were taken with cameras from Göteborg. Victor Hasselblad made them, because he wanted something good for birds. Every gram counted on the way home, so twelve of them are still up there. Only the film came back.',
      more: `Hasselblad had loved birds since he was a boy, and birds do not wait. He needed a camera that was quick, sharp and small enough to carry through a marsh. He built one, and it came out in 1948. An astronaut who liked taking pictures had one of his own, and in 1962 he told the space agency to get some.

The ones on the Moon had been stripped of everything that was not needed, and had big rings and handles for fingers in thick gloves. To leave with as many stones as possible, the astronauts took out the film and left the rest in the dust.

Hasselblad stands here in bronze with his camera, outside the centre for photography that has his name. The statue was unveiled by Harrison Schmitt, one of the last two men on the Moon, and in its base is the print of a boot that did not walk in Göteborg.`,
      source: 'https://www.hasselblad.com/about/history/hasselblad-in-space/',
    },
  },
})

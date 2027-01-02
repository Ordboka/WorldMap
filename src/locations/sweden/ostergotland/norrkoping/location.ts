import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Norrköping',
  kind: 'city',
  tagline: 'A river falls right through the middle of town, and a yellow tram goes round it with somebody holding a cactus.',
  coords: [58.612, 16.15],
  was: ['sweden/ostergotland#cacti'],
  sights: {
    falls: {
      name: 'The falls in the middle of town',
      icon: '🌊',
      fact: 'The river Motala ström drops through the centre of Norrköping in three falls. For centuries they drove mills for paper, wool and cotton, and thousands worked here. The last wool mill closed in 1970. Then the town did something unusual: it kept the lot.',
      more: `Most of the big yellow and red factories were built between 1850 and 1920, straight up out of the water. In the early 1970s it was a closed factory area, falling to pieces. Pulling it all down and building something modern would have been the usual thing to do.

Norrköping decided against it. Students and researchers have moved into the spinning mills. An old boiler house holds concerts, and in December four lamps on its roof make it one of the largest Advent candlesticks in the world. The paper mill by the biggest fall became a concert hall, and the symphony orchestra has a waterfall outside the window. It has to play fairly loud.

In winter one of the falls is lit in changing colours every half hour. If you cannot wait, there is a button.`,
      source: 'https://visit.norrkoping.se/download/18.25b3fb9819dd7732d23292c/1778679471866/eng-Industrial-landscape_folder_2026_online.pdf',
    },
    iron: {
      name: 'The Flat Iron',
      icon: '🧵',
      fact: 'Strykjärnet, the Flat Iron, was built as a cotton mill in 1917. It has seven corners, because it uses every metre of its little island in the river. The sculptor [Carl Milles](milles) called it the most beautiful industrial building in Sweden. Today it is the Museum of Work.',
      more: `Alva Carlsson came to town from the country at 16, and started here in 1927, just before she turned 18. She wound thread from small bobbins on to big ones, which weighed up to three and a half kilos, up and down, all day, for 35 years. The women in the mills had the lowest pay in Swedish industry. Alva said that she felt rich, and that it was as if the whole world had opened.

She did not mean to marry either. But then there was Valter, and he danced so well. She did not become a housewife, though. Certainly not.

In the 1980s somebody finally thought of asking the women of the mills about their work, and 300 of them answered. When the museum opened in 1991, Alva’s story was told on the stairs. It stayed there for 35 years, exactly as long as she had. Nobody who made the exhibition ever got her to say a bad word about the job.`,
      source: 'https://www.svenskakyrkan.se/norrkoping/hejlivet/arbetarminnen-strykjarnet',
    },
    cacti: {
      name: 'The cacti of Norrköping',
      icon: '🌵',
      fact: 'Every summer since 1926 the gardeners of Norrköping have planted a picture in the park by the station, out of cacti and other prickly things. There are 25,000 plants. What it shows is a secret until the cover comes off, the day before [Midsummer’s Eve](midsummer).',
      more: `Norrköping is further north than Juneau, the capital of Alaska, so the cacti cannot stay out. They spend the winter resting in a greenhouse at twelve degrees. The oldest is about 90, and has been in a good many pictures.

The planning can take two years. Every plant has its place on a drawing, and those that stand together should be the same size. The gardeners wear special gloves, and use pieces of polystyrene to hold the worst ones.

The picture is usually a birthday present to somebody in town: the fire brigade, the gasworks, the symphony orchestra, the football referees. When the cacti turned 100, they finally got one about themselves.`,
      source: 'https://norrkoping.se/nyheter/nyheter/2026-04-10-100-arsjubileum---sa-skapas-norrkopings-kaktusplantering',
    },
    trams: {
      name: 'The trams that stayed',
      icon: '🚋',
      fact: 'Norrköping has had trams since 1904. When Sweden changed to driving on the right in 1967, nearly every other town took the chance to buy buses instead. Only two kept the trams in their streets: big Gothenburg, and Norrköping.',
      more: `Trams had their doors on the left, and the left was suddenly the middle of the road. New ones were expensive. So in one town after another the trams went, and buses came.

Norrköping has two lines, 2 and 3. Number 3 goes from one end of this map to the other: past the station, over the river, all the way down Drottninggatan, and out to the people who make the weather forecast. In summer there is a number 1 as well, with trams from the museum, run by a society of people who are fond of trams.

Most of them were built in Germany. One came second-hand from Bremen. It was the very first modern tram in the world with a low floor, and when it was worn out, Bremen asked to have it back. It is in a museum now, and Norrköping has others.`,
      source: 'https://en.wikipedia.org/wiki/Trams_in_Norrk%C3%B6ping',
    },
  },
  secrets: {
    peking: {
      name: 'Welcome to Peking',
      icon: '🐫',
      difficulty: 'easy',
      clue: 'There is a lesson in the school yard, not far from the concert hall. One of those present has two humps.',
      fact: 'In Sweden Norrköping is also called Peking. The explorer Sven Hedin once gave a talk at the school here, they say, and explained that Peking means “the northern capital”. Norrköping means “the northern market town”. That was close enough for the pupils.',
      more: `Norr is north, and köping is an old word for a place where people buy and sell. To the south lies Söderköping, the southern market town. In China there is Nanjing, the southern capital, so it all fitted. But the name never stuck to Söderköping, and Söderköping has not asked for it.

The real Peking has changed the spelling to Beijing since then. This one has not. If a Swedish sports page says that Peking won at home, look at the map before you book a flight.

The camel is our own idea. Hedin did cross deserts with camels, but there is nothing to say that he brought one to school.`,
      source: 'https://sv.wikipedia.org/wiki/Norrk%C3%B6ping',
    },
    chimney: {
      name: 'The chimney without a factory',
      icon: '🧱',
      difficulty: 'medium',
      clue: 'A tall chimney stands in the river, all by itself, by the upper bridge. It has never smoked. Find out what it is for.',
      fact: 'This chimney was new in 1999. It has no factory, no fire and no smoke, because it is a work of art. Jan Svenungsson builds one now and then in different places, and each is exactly one metre taller than the last. This is number five, and 14 metres high.',
      more: `The first stood in Stockholm in 1992 and was ten metres. Two years later it had to make way for a museum of modern art, which is hard luck for a work of modern art. By then the rule was made: brick on brick, never the same shape, and one metre more each time. Number six is in a German meadow. Number ten has been begun in Uppsala.

It won second prize in the competition, and was built all the same.

It looks as if it had always been here, and as if the factory had just gone out for a moment.`,
      source: 'https://jansvenungsson.com/on/meschede_e.html',
    },
    weather: {
      name: 'Good morning, this is the weather',
      icon: '⛈️',
      difficulty: 'hidden',
      clue: 'Where line 3 ends, somebody is getting ready to read something aloud at 06:35. Has he looked up?',
      fact: 'The Swedish weather service moved here from Stockholm in 1975. At midnight before the first forecast, just as the shift began, a thunderstorm broke out over Norrköping, with hail, and unusually heavy for May. The forecaster mentioned it on the radio.',
      more: `“Good morning,” said Karl-Einar Karlsson on Monday 12 May. “A premiere, with an early salute of thunder from the powers of the weather.” The last forecast from Stockholm had been read the evening before, and was about how warm it was.

All the weather for Sweden is made here, or at least described: snow in the mountains, wind for the boats, ice in the north. Radio and television moved the same day. Before a broadcast the forecasters walked across to the studio next door.

People soon had a theory about it. If it rained, that was because of the move to Norrköping. If the sun shone, that was also because of the move. In August the same year came a heat wave which in some ways has not been beaten since, so they may have had a point.`,
      source: 'https://www.smhi.se/blogg/blogg/2025-05-12-50-ar-sedan-smhi-flyttade-till-norrkoping',
    },
  },
})

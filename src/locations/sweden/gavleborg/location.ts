import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Gävleborg',
  kind: 'area',
  tagline: 'Deep snow, a light in every window, and one goat that hopes to see the New Year.',
  coords: [60.849, 16.521],
  secrets: {
    cars: {
      name: 'Sweden’s most sold car',
      icon: '🍬',
      difficulty: 'easy',
      clue: 'South-west of Gävle something pink is overtaking something green. Neither of them has a driver.',
      fact: 'In 1953 a sweet factory in Gävle tried to make American marshmallows. They came out too small. A worker thought that they looked like a French sports car, so that is what they became. Now billions of these cars are sold every year.',
      more: `They are pink, green and white, and soft as a pillow. At first they were sold loose, one by one. The shape has not changed since, and what exactly they taste of is a secret of the firm. It likes to call them Sweden’s most sold car, and admits that the brakes are poor: there is only one way to stop them.

The company, Ahlgrens, had begun in 1885 as a shop for paint and wallpaper. The cars were made in Gävle until 2014. In 2009 a Swedish astronaut took some along to the space station.`,
      source: 'https://www.nosh.com/pr/2026/09/17/ahlgrens-bilar-the-iconic-swedish-candy-car-brand-debuts-exclusively-at-target',
    },
    bandy: {
      name: 'Kick-off at two in the morning',
      icon: '🏑',
      difficulty: 'medium',
      clue: 'The floodlights at Ljusdal are still on. Has nobody told them what time it is?',
      fact: 'Bandy is football on ice: eleven players a side, a field as big as a football pitch, curved sticks and a small hard ball. From 1974 to 2008 clubs from many countries came to Ljusdal for a World Cup with matches at all hours, also in the middle of the night.',
      more: `The trainer in Ljusdal had been listening to the radio, to a report from a great relay race that runs through the night. He thought that bandy ought to have something like it, to open the season. For the first cup it was hard to find sixteen teams. Leaders around the country could not see the point of playing bandy at that hour. Some came to win, others for the fun of it. After a while there were more teams that wanted to come than there was room for.

A match is two halves of 45 minutes, as in football. The goalkeeper is the only one without a stick, and has to manage with hands and feet. Since 2009 the cup has mostly been played under a roof in Sandviken.`,
      source: 'https://sv.wikipedia.org/wiki/World_Cup_i_bandy',
    },
    staffan: {
      name: 'The horse that would not drink',
      icon: '🐴',
      difficulty: 'hidden',
      clue: 'By the coast, north of Söderhamn, five horses are up very early. One of them has seen something in the water.',
      fact: 'One of Sweden’s oldest songs is about Staffan, a stable boy who waters five horses. On Christmas night, says the legend, one of them would not drink. It had seen the star of Bethlehem in the spring, and reared up at the sky.',
      more: `When Staffan told King Herod what the star meant, the king said he would believe it when the roast cock on his table got up and crowed. It did.

Here in [Hälsingland](halsingland) Staffan got mixed up with somebody else: a missionary of the same name, who came in the 11th century and is said to be buried by the church at Norrala. Scholars do not think that the two have much to do with each other. The stories never minded.

The song belongs to 26 December, the day of Saint Stephen. Young men used to ride out before dawn, to be the first to water their horses at a spring, and then went from farm to farm, singing for something to drink.`,
      source: 'https://historiska.se/en/explore-history/history-hub/staffan-the-stable-boy/',
    },
  },
  sights: {
    farm: {
      name: 'A house for parties only',
      icon: '🎻',
      fact: 'In the 1800s farmers in [Hälsingland](halsingland) did well out of linen and forest, and spent it on celebrating. They built whole houses for weddings and other great days, and had the walls painted. A farm could have fifteen fine rooms, and use two of them on ordinary days.',
      more: `They were farmers who owned their land and answered to no lord, so they could build as they liked: big wooden houses of two floors around a yard, with a carved porch that told the neighbours how things were going. Inside, travelling painters turned pine boards into marble, silk and landscapes. Some of the painters came over from Dalarna. The best loved of them is known only as the Blue Painter, after an expensive blue. It now looks as if the Blue Painter was two people, a husband and wife.

Seven of the farms are on the [World Heritage List of UNESCO](heritage). There are about ten thousand Hälsingland farms, and one of the seven has been in the same family for at least fourteen generations. For most of the year the best rooms were left alone, cold and beautiful, waiting for somebody to get married.`,
      source: 'https://whc.unesco.org/en/list/1282',
    },
    snow: {
      name: 'The snow cannon',
      icon: '🌨️',
      fact: 'When icy air blows over the warmer sea it fills up with snow, and empties itself on the coast in one long band. Swedes call that a snow cannon. In December 1998 one took aim at Gävle. On the 4th there was 1 centimetre of snow. On the 7th there were 131.',
      more: `On a radar picture it looks as if somebody had put a great cannon out at sea and was shooting at the land. The air has to be a good deal colder than the water: about fifteen degrees, a kilometre and a half up. This stretch of coast, from [Hälsingland](halsingland) down to [Uppland](uppland), gets it more often than most.

That week nothing came into Gävle and nothing got out. No trains, no buses, no main road, and the cars were somewhere under the drifts. The hotels were full of people who could not leave, and some of them fetched their milk from the dairy by snowmobile. Everybody who was there still talks about it, and the snow gets a little deeper every year.`,
      source: 'https://www.smhi.se/kunskapsbanken/meteorologi/sno/snokanoner-och-sjosno',
    },
  },
})

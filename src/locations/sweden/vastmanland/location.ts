import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västmanland',
  kind: 'area',
  tagline: 'Old oil, old cars, and two very old ships that will not give way.',
  coords: [59.74, 16.4],
  secrets: {
    otter: {
      name: 'A room with fish',
      icon: '🐟',
      difficulty: 'easy',
      clue: 'A very small red cottage is out on the lake south of Västerås, and it is not a boat. Ask what it has in the cellar.',
      fact: 'Upstairs is a red cottage with a toilet and a hotplate. Then you climb down through a hatch, and the bedroom is three metres under the surface of [Lake Mälaren](malaren), with a window in each wall. The fish come and look at you.',
      more: `It is called Utter Inn, the Otter Inn, and an artist from Västerås thought of it. Guests were taken out in a rubber boat, and then the boat went home. They could sit on the deck and watch the sun go down, or read a book at the bottom of the lake.

These are not the bright fish of a coral reef. It is mostly pike and perch, going about their business. For once it is the people who sit in the glass box, and the fish who go past and wonder what they eat.`,
      source: 'https://www.atlasobscura.com/places/the-utter-inn-vasteras-sweden',
    },
    wedding: {
      name: 'Do you take this car?',
      icon: '💒',
      difficulty: 'medium',
      clue: 'West of Västerås a pink car with fins is waiting for a priest. The motor may be left running.',
      fact: 'Each July old American cars fill Västerås. In 2008 a couple asked a local priest to marry them there. Then a stranger asked if he had time for one more. The year after, he offered drive-in weddings: 60 couples came, and he had to call nine other priests.',
      more: `He told the stranger no at first. You have to be prepared for a wedding, he said. Afterwards it struck him that it was the church that had not been prepared. Not everybody in the church liked the idea, to begin with. Babies can be christened from the back seat too.

Young Swedes fell for big American cars in the 1950s, along with the music and the hair. They are called “raggare”, and some of them are grandparents now. By some accounts there are more restored American cars from the 1950s in Sweden than in the United States. On warm evenings they drive them through town, very slowly, so that everybody has time to look.`,
      source: 'https://csmonitor.com/World/Europe/2016/0619/In-a-rush-and-need-a-wedding-Visit-the-Church-of-Sweden',
    },
    preface: {
      name: 'Fire air',
      icon: '🕯️',
      difficulty: 'hidden',
      clue: 'In Köping, in the west, a pharmacist is blowing up an ox bladder. He has big news for the world, and he is waiting for a page.',
      fact: 'Carl Wilhelm Scheele, a pharmacist in Köping, had discovered oxygen. In 1775 he sent off his book about it. A professor had promised a preface, and that took two years. By then an Englishman and a Frenchman had told the world.',
      more: `He called it fire air, because a candle in it burned so brightly. He had found it a few years before he came to Köping, and he worked with what he had: bottles, goose quills, and ox bladders to keep the gases in.

Berlin offered him a post, and England offered him £300 a year. He stayed. “I cannot do more than eat my fill,” he wrote to a friend, “and if I can do that in Köping, I need not look for it anywhere else.” He went to one single meeting of the Academy of Sciences in Stockholm, and then home again.

In 1774 he had also explained in a letter to Lavoisier, the Frenchman, how to make the new air. The letter was found among Lavoisier’s papers and printed in 1890. Chlorine was Scheele’s discovery too, and nobody was faster with that one.`,
      source: 'https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/scheele-carl-wilhelm',
    },
  },
  sights: {
    oil: {
      name: 'Oljeön, the Oil Island',
      icon: '🛢️',
      fact: 'The oldest oil refinery in the world that is still standing is on this small island. August Ålund’s first one was hit by lightning, and he had to jump into the lake with his clothes on fire. So he built the next one, in 1875, with water all around.',
      more: `Sweden had no oil. It came from America, by ship and then by barge up a canal, and left the island as lamp oil. Before that an evening in the country was as long as your candle. The factory also made oil for shoes and guns, and varnish for hats.

In the 1890s eight families and a few bachelors lived out here, next to the thing nobody wanted to live next to. The refining stopped in 1902, the selling some 25 years later. Then everybody left, and the buildings stayed. In summer a boat goes over from the station at Ängelsberg. She is called Petrolia.`,
      source: 'https://ekomuseum.se/en/besoksmalen/oljeon/',
    },
    ships: {
      name: 'Two ships of stone',
      icon: '⛵',
      fact: 'At Anundshög, by one of the biggest burial mounds in Sweden, two ships lie in the grass. They are made of standing stones, and each is more than 50 metres long. They have been nose to nose since the Viking Age. Neither has given way.',
      more: `Nobody knows for certain what they were for. They may have been a rich family’s way of showing off. Or they stood for Skidbladner, the ship of the god [Frey](frey), which always had the wind behind it and sailed just as well on land as at sea.

The rune stone in front of the mound says: “Folkvid raised all these stones after his son Heden, Anund’s brother. Vred carved the [runes](runes).” That is how the mound got its name, but whoever lies in it was there some 500 years before. We do not know who.

In 1788 some farmhands from a distillery in Västerås dug for treasure at the top. They seem to have worked at night, and they hid the earth among the trees. The two big ships were restored in 1932, and stand just as close as before.`,
      source: 'https://anundshog.se/91/anundshog/om-anundshog',
    },
  },
  topics: {
    cucumber: { name: 'Cucumber City', when: 'Since the 1700s', text: 'Long before it was known for electricity, Västerås was known for its cucumbers. People grew so many of them in the 1700s and 1800s that the town was nicknamed after them. It makes robots and power lines now, and the name has not gone away.', source: 'https://en.wikipedia.org/wiki/V%C3%A4ster%C3%A5s' },
  },
})

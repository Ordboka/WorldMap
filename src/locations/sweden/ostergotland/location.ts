import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Östergötland',
  kind: 'area',
  tagline: 'A wide plain of ripe grain between two forests, with a canal straight across it that soldiers dug by hand.',
  coords: [58.205, 15.912],
  secrets: {
    medevi: {
      name: 'The porridge walk',
      icon: '🎺',
      difficulty: 'easy',
      clue: 'North of Motala, near the big lake, a small brass band is about to go for a walk after supper.',
      fact: 'At the old spa of Medevi, supper used to be porridge with prunes. Afterwards everybody took a slow walk together to help it down, with the band in front. The porridge walk is still held on summer evenings. If you happen to be passing, you may join in.',
      more: `Sick and tired people have come here since 1678 to drink the water, which is full of iron. That makes it the oldest spa in Sweden. The band was founded in 1870, and still plays on brass instruments from those days, softer than modern ones.

There is an order to things. First the children with triangles, then the band, then a golden lyre on a pole with four pennants, and last the guests, four abreast and arm in arm. A writer who joined in 1928 saw cabinet ministers walk with crofters and professors with waitresses, all in step.

They start when the clock strikes nine, turn at the main road, and come back to where they began.`,
      source: 'https://sv.wikipedia.org/wiki/Grötlunken',
    },
    rok: {
      name: 'The stone nobody agrees about',
      icon: '🪨',
      difficulty: 'hidden',
      clue: 'Under a little roof on the plain by Omberg stands a stone with a great deal to say.',
      fact: 'The Rök stone carries the longest runic inscription in the world: some 760 signs from the early 800s, partly in code. The letters can be read. What they mean is another matter, and scholars have been arguing about that for some 150 years.',
      more: `A man called Varin put it up in memory of his son Vámóðr. That much is clear, because it says so at the beginning. Then it goes on about war booty, a king on a horse and twenty kings on a battlefield, in riddles and secret writing.

The stone was found in the 1800s, built into the wall of a church. Old rune stones were good, flat building material.

In 2020 four researchers put forward a new reading: it is about the sun. In the year 536 a cloud from volcanoes hid it, the harvests failed for years, and people still told each other about it when Varin was alive. Would it happen again? Other researchers are not convinced, which is rather the tradition.`,
      source: 'https://en.wikipedia.org/wiki/R%C3%B6k_runestone',
    },
    football: {
      name: 'The man in the red boots',
      icon: '⚽',
      difficulty: 'medium',
      clue: 'In a clearing in the southern forest, a factory town is playing the best club in Germany. It is going rather well.',
      fact: 'In 1973 little Åtvidaberg led 3–0 against Bayern Munich and was eleven minutes from knocking them out of the European Cup. Then Bayern scored, and won on penalties. The story goes that their president pointed at the pitch: buy the man in the red boots.',
      more: `Conny Torstensson had scored twice. Bayern did buy him, and that same season he won the European Cup with the club he had nearly thrown out of it. He won it again in 1975 and 1976, and then he came home to Åtvidaberg to finish his career.

The town had around ten thousand people and one big factory, Facit, which made calculators and typewriters. Swedish players were not allowed to be professionals. But good ones could be offered a good job at the factory, and Åtvidaberg became champions of Sweden in 1972 and 1973.

Then came the electronic calculator. The factory had not seen it coming, and was sold in the same year as the great match.`,
      source: 'https://17lawsguy.substack.com/p/scored-against-bayern-then-won-europe',
    },
  },
  sights: {
    berg: {
      name: 'The locks at Berg',
      icon: '🚤',
      fact: 'Here the [Göta Canal](gotacanal) climbs a hill. Seven locks in a row lift a boat 18.8 metres, one step at a time. You need two people, wet ropes and quick decisions, and everybody is watching. Swedes call the canal “the divorce ditch”.',
      more: `A lock is a room for boats, with gates at both ends. You sail in, the gates close behind you, water runs in from above, and up you go. Then the next gates open.

The canal was dug with wooden spades edged with iron, by 58,000 soldiers who took turns for 22 years. It opened in 1832 and links the [Baltic Sea](baltic) with the big lakes and the west coast. Railways soon took over the goods. The holiday boats came instead.

There are 58 locks on the whole canal, and eleven of them are here at Berg. The seven are named after [Carl Johan](karljohan), the king at the time, who came to look while they were being built. The lawn beside them is a good place to sit with an ice cream and have opinions.`,
      source: 'https://www.gotakanal.se/en/do/landmarks/locks-bridges/carl-johan-flight-locks',
    },
    vadstena: {
      name: 'Vadstena Castle, and a rope ladder',
      icon: '🏰',
      fact: 'In December 1559 a guard here saw a man climb a rope ladder to the window of Princess Cecilia. The next night they took the ladder away and burst in. It was Count Johan, the brother of the man her sister had just married. He was barely wearing his trousers.',
      more: `Everybody had stopped here for Christmas on the way home from the wedding. It was Cecilia’s brother, Duke Erik, who had the count caught and made sure that people heard about it. The king wept, and was angrier with Erik than with anybody else: one could have kept quiet. In Sweden it is still called the Vadstena Rumble.

Johan was locked up for months. He was let go after swearing that nothing improper had happened. He never married.

The king, [Gustav Vasa](vasa), had begun the castle in 1545 as a fortress against enemies from the south, with a moat, ramparts and four round gun towers. His sons turned it into a palace.`,
      source: 'https://en.wikipedia.org/wiki/Vadstena_Rumble',
    },
    brask: {
      name: 'The slip under the seal',
      icon: '📜',
      fact: 'Hans Brask was bishop in Linköping, by this cathedral. In 1517 parliament wanted the archbishop removed, and Brask had to agree in writing. They say he hid a slip under his seal: “To this I am forced and compelled.” Three years later it may have saved his life.',
      more: `By then the king of Denmark had won Sweden back, and wanted to know who had put his archbishop out of office. Those who had signed were in deep trouble, and what followed is called the [Stockholm Bloodbath](bloodbath). Brask asked for his seal to be broken, showed his slip and was allowed to go. So the story goes, at least. It was first told by somebody who did not like him.

In Swedish a small reservation tucked away behind a big yes is still a “brasklapp”, a Brask slip. Most people have used one.

He had better ideas than that. As far as anybody knows, he was the first to suggest a canal between the great lakes. It took three hundred years before somebody dug it, and the boats at Berg are still using it. In the end he fell out with [King Gustav Vasa](vasa), and left the country for good in 1527.`,
      source: 'https://en.wikipedia.org/wiki/Hans_Brask',
    },
  },
})

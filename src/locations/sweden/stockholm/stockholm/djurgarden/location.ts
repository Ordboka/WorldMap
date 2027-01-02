import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Djurgården',
  kind: 'area',
  tagline: 'The king’s hunting park, ten minutes from his palace. The deer are gone. In came a funfair, a zoo, a dozen museums and everybody else.',
  coords: [59.3245, 18.1235],
  was: ['sweden/stockholm/stockholm#vasa', 'sweden/stockholm/stockholm#skansen'],
  sights: {
    gronan: {
      name: 'The funfairs across the alley',
      icon: '🎡',
      fact: 'Gröna Lund has been a funfair since 1883. In the 1920s another one opened right across the alley, and for years the two owners fought over every visitor. Meanwhile his daughter and the other one’s son had fallen in love. They told nobody until both fathers were dead.',
      more: `The daughter was Ninni Nilsson of Gröna Lund. The son was John Lindgren of Nöjesfältet, “the Amusement Ground”, which had a roller coaster and bumper cars before its neighbour did. Each side kept a close eye on what the other one built, and then built something bigger.

Both fathers died in 1940. Ninni and John married in 1942, and ran his fair together until it closed in 1957. After that they ran hers, and their children ran it after them, until 2001.

The alley is called Allmänna gränd, “the Common Lane”, and the ferry from the old town lands at the end of it. The park is small, squeezed in between old houses and the sea. So everything in it goes up, round or through something else. In summer there are concerts as well. Jimi Hendrix, Bob Marley, Lady Gaga and [ABBA](abba) have all stood on that stage.`,
      source: 'https://www.thelocal.se/20190523/secret-romance-fire-inferno-the-story-of-stockholms-grna-lund-ticks-all-the-boxes',
    },
    abba: {
      name: 'If it rings, pick up',
      icon: '☎️',
      fact: 'In the [ABBA](abba) museum there is a red telephone. All four members of the group can ring it, to talk to whoever happens to be standing there. There is also a piano that is connected to the one in Benny Andersson’s studio. When he plays over there, it plays here.',
      more: `The museum opened in 2013. Before that the collection had been on tour, to London, Melbourne, Sydney and Prague, like a band. The four of them lent things of their own, and tell the story themselves in the headphones. In ten years two million people came.

You can sing in a copy of their studio, and stand on a stage with the group. The result is waiting for you at home afterwards, whether you want it or not.

The telephone is there because of a song: “Ring Ring”, from 1973. The girl in it sits and stares at a telephone and wonders why it does not ring. Now people fly in from all over the world to do the same.`,
      source: 'https://sv.wikipedia.org/wiki/Abbamuseet',
    },
    nordiska: {
      name: 'The king with an oak in his head',
      icon: '👑',
      fact: 'In the hall of Nordiska museet sits [Gustav Vasa](vasa), who made Sweden a country of its own in the 1500s. [Carl Milles](milles) carved him out of oak, as big as a house. A piece of the forehead is from a tree that the king is said to have planted himself.',
      more: `The first one was of plaster. It was made for the opening in 1907, and showed an old and tired king. Over the years he began to crumble. The new one, from 1925, is in his best years, and looks at the door as if you were late. Milles’ wife Olga painted and gilded him.

The tree grew at Rydboholm, north of Stockholm, where the king was born. That he planted it is only what people say.

The museum is about how people in the north have lived since his time: their clothes, their beds, their Christmas tables. It looks like a castle, but there has never been a king in it, apart from this one. The hall is 126 metres long. It was meant to be one of four, around a courtyard. Then the money ran out, and everybody agreed that one was plenty.`,
      source: 'https://www.nordiskamuseet.se/en/about-us/the-history-of-the-building',
    },
    junibacken: {
      name: 'On one condition',
      icon: '🚂',
      fact: 'Somebody asked [Astrid Lindgren](astrid) if he could build a house for her stories. Yes, she said, on one condition: other people’s stories must be in it as well. She did not want a museum about herself. So first you meet everybody else, and then the train takes you to hers.',
      more: `The man who asked was Staffan Götestam. As a child he had found all museums boring. Junibacken opened in 1996, and is named after a farm in one of her books.

In the square inside stand the houses of Swedish storybooks, and that of the Moomins, who are from Finland. Then there is a little railway. It glides through her books, page after page, while a voice tells what is going on. In the Swedish version the voice is her own. There are eleven other languages.

It used to go right past a dragon. She roared, and far too many passengers were four years old. In 2006 the dragon was moved further away. At the end of the line is Pippi Longstocking’s house, where you are allowed to climb on everything.`,
      source: 'https://sv.wikipedia.org/wiki/Junibacken',
    },
    biologiska: {
      name: 'Only the sky turns on the light',
      icon: '🦌',
      fact: 'You stand in the middle of the Biological Museum, with the forests and cliffs of the north all around: 300 stuffed animals in front, a painting behind. There are no lamps. The light comes in through the roof, so at dusk it gets dark in there as well.',
      more: `It is from 1893. Gustaf Kolthoff stuffed the animals, and his friend Bruno Liljefors painted what is behind them. They went hunting together, so both of them knew where a fox would stand. It is hard to see where the real moss ends and the painted moss begins.

This is thought to be the first time anybody had done such a thing on this scale. The great museums of New York and Chicago did it later. The house looks like a Norwegian wooden church of the Middle Ages, covered in tarred shingles.

Already in 1910 people said that it was old-fashioned and ought to go. In 2008 somebody set fire to a wall, and a guard with sharp eyes saved it with minutes to spare. In 2017 it closed for repairs. Old wood takes its time.`,
      source: 'https://sv.wikipedia.org/wiki/Biologiska_museet,_Stockholm',
    },
    solliden: {
      name: 'Everybody knows the words',
      icon: '🎤',
      fact: 'On Tuesday evenings in summer, thousands of people stand in front of this stage at Skansen and sing together, and the rest of Sweden sings along in front of the television. It began in 1935 with a church musician. It is called allsång: everybody’s song.',
      more: `The church musician was Sven Lilja. In 1938 some 400,000 people came to sing. A writer noted that officials and housemaids, nurses and sailors stood side by side, and sang themselves free of loneliness and worries.

After the war it nearly died out. Then came Egon Kjerrman, in the 1950s. People arrived early in the morning to get a good place, and after a while they all knew each other. They drank coffee while they waited, and knitted mittens, caps and socks for him. That is a good sign, if you work on a stage.

It has been on television since 1979, and every summer since 1990. The words used to be in a booklet, and are now on a screen. You do not have to sing well. In fact it is better for everybody if nobody thinks about it.`,
      source: 'https://sv.wikipedia.org/wiki/Alls%C3%A5ng_p%C3%A5_Skansen',
    },
    eugen: {
      name: 'The prince who would rather paint',
      icon: '🎨',
      fact: 'Prince Eugen was the youngest son of a king, and one of Sweden’s best landscape painters. He rented a room on this headland to paint the evening light for a few days. Later he bought the whole of it, built a house full of other people’s paintings, and gave it all away.',
      more: `The headland is called Waldemarsudde. When he bought it, in 1899, there was a timber yard on it. He had to ask to be let off running that.

The house is from 1905. Over the door to the garden is a sundial, and in Latin it says: “The sun, the sun is my joy.” His studio is upstairs, with tall windows to the north, where the light stays the same all day. He bought pictures from his friends, as many as the walls could take, and then he built a gallery with more walls.

“Next to art,” he wrote in a letter, “I think that flowers are my greatest joy.” When he died in 1947 everything went to the Swedish people, and the next summer they were let in. There are still fresh flowers in the rooms, as in his day.

Many of them stand in a [pot he drew himself](flowerpot) in 1915: white, with eight sides. Many Swedes have one on the windowsill.`,
      source: 'https://sv.wikipedia.org/wiki/Prins_Eugens_Waldemarsudde',
    },
    rosendal: {
      name: 'Two hundred men and a flowerpot',
      icon: '🏺',
      fact: 'Behind Rosendal, the summer palace of [Karl Johan](karljohan), stands a granite bowl of nine tonnes. In 1825 it was pulled out of the forests of Dalarna by 120 men, and by 200 uphill, with drummers in front. Most of the 21 bridges on the way had to be rebuilt.',
      more: `Up to forty men had ground and polished it for two years in Älvdalen. The bowl and the foot travelled separately. The last part of the journey was by boat, and in November it was set up on the terrace. In January the king invited people to lunch to look at it. The palace was not finished, but that could wait.

It had two handles, which came on a cart of their own. They have been lost. How one loses a handle of granite, nobody knows. There was also a row of stone eggs around the edge. They disappeared one by one, and were replaced with eggs of wood and plaster, painted grey. For the two hundredth birthday new ones were carved, from the same kind of stone.

The palace came in pieces too. It is a wooden house that was made in sections, and put together here.`,
      source: 'https://www.drottningholmpalace.se/english/articles-movies-360/rosendal-palace/2026-01-05-200-years-of-the-rosendal-urn.html',
    },
    thielska: {
      name: 'Bought with lottery tickets',
      icon: '🎟️',
      fact: 'Ernest Thiel was a banker who filled a white villa at the end of the island with art. In the 1920s he was nearly ruined, and had to sell. The state wanted the house and everything on the walls, but not at the cost of the taxpayers. So it held a lottery.',
      more: `Thiel mostly bought from painters he knew, and kept several of them going that way. There are so many by [Edvard Munch](munch) that few places outside Norway have more. The house was too small on the day he moved in, and the architect had to come straight back.

Then his fortune shrank. In the autumn of 1923 he let it be known that everything was for sale. Nobody could afford all of it, and the collection was about to be split up. The lottery paid for it in 1924: one and a half million kronor, and half a million more to run the place.

It opened in January 1925, on Wednesdays only. So the Munchs and Zorns and Gauguins hang here thanks to people who did not win anything.`,
      source: 'https://sv.wikipedia.org/wiki/Thielska_galleriet',
    },
    tram: {
      name: 'Thirteen pages of no',
      icon: '🚋',
      fact: 'The last trams in the middle of Stockholm stopped in 1967. Some enthusiasts offered to run one again in their free time. The head of public transport wrote thirteen pages on why that would be a disaster. In 1991 it began. Now it is a real tram line again.',
      more: `The line to Djurgården is from 1877, and was first pulled by horses. It got the number 7 in 1904. Sweden changed to driving on the right in 1967, and that was the end of it.

According to the thirteen pages the buses would break down completely, and nobody could seriously believe that volunteers would manage traffic in the middle of a capital. Then the city got a new head of public transport, who read the same facts and saw something useful.

Many people had doubts about the turning loop by Skansen, among them a famous actress, because it would cross a lawn. It was moved. In 2010 the modern trams came back on the same rails, and took the number 7 with them. The old ones are still driven by volunteers, mostly at weekends. They are called 7N.`,
      source: 'https://sv.wikipedia.org/wiki/Djurg%C3%A5rdslinjen',
    },
    bron: {
      name: 'The king is heavier than he looks',
      icon: '🌉',
      fact: 'Four Norse gods in zinc look after Djurgårdsbron, the bridge to the island: Heimdall, Frigg, Freyja and Thor. Something had to be done. An earlier bridge here was badly looked after, and in 1745 it broke just as King Fredrik I was driving across.',
      more: `It does not seem to have hurt him. There has been a bridge here since the 1600s, and every new one was neglected like the one before. The one from 1825 was in a bad way as well.

This one is of iron, and was built for the great exhibition of 1897, when more or less everybody in Stockholm was going over to the island. It had to be wide enough for two tram tracks.

Heimdall stands on the town side. He is the watchman of the gods, and blows a horn when the world is about to end. Frigg, who knows what will happen and does not say, is opposite. On the island side Freyja has a falcon on her hand, and Thor has his hammer over his shoulder. He is the god of thunder, and not the one you would pick for a bridge, but nothing has happened so far.`,
      source: 'https://sv.wikipedia.org/wiki/Djurg%C3%A5rdsbron',
    },
    vasa: {
      name: 'The ship that came back',
      at: [-14.5, -3.4, 2.6],
      icon: '⛵',
      fact: 'The Vasa was a warship, built to be the finest in the [Baltic](baltic). On her first day out, 10 August 1628, a breath of wind tipped her over. She had sailed 1,300 metres. She stood on the bottom for 333 years, and now has a museum. Some 98 per cent of her is the real thing.',
      more: `She was 69 metres long, with 64 guns and hundreds of painted figures, and far too heavy at the top. This was known. While she lay by the palace, thirty sailors were told to run from one side of the deck to the other, all together. After three times the ship swung so badly that the admiral stopped them. The king was away at war, and wanted her at sea. Nobody cared to write and tell him.

She let the first gust go by, and leaned over at the second. Water came in through the gun ports, which were open for a salute, and she went down close to the shore with the whole town watching. About thirty people died. An inquiry was held, and found that it was nobody’s fault.

The Baltic is cold and only a little salt, and the worm that eats old ships does not like it here. So when a man called Anders Fransén went looking for her in the 1950s, she was still standing there. Divers dug tunnels under her for the cables, and on 24 April 1961 she came up into the light.`,
      source: 'https://en.wikipedia.org/wiki/Vasa_(ship)',
    },
    skansen: {
      name: 'A country in 150 pieces',
      icon: '🐻',
      fact: 'Skansen is Sweden on one hill: about 150 old houses, taken apart in every corner of the country and put up again here. Artur Hazelius opened it in 1891, as one of the first open-air museums in the world. Then he added bears.',
      more: `Hazelius was a teacher who loved to walk in the country. In the summer of 1872, on a journey through Dalarna, he saw that it was changing: factories came, the old clothes and tools went. He began to collect what was left, and did not stop until he had whole farms. The wooden church from Seglora came in 1918.

He had no money, but he was very good at asking for it. The houses were bought all over the country and shipped here piece by piece, and one came from Norway. Many open-air museums since then are called a “skansen”, also in countries where nobody knows what the word means. It is a small fort, and there was one on this hill.

The bears, wolves and elk are Nordic too. They did not have to be put together.`,
      source: 'https://en.wikipedia.org/wiki/Skansen',
    },
  },
  secrets: {
    cobra: {
      name: 'Houdini comes home',
      icon: '🐍',
      difficulty: 'medium',
      clue: 'At the foot of Skansen’s hill there is a house with a warm window. Something in there has been looking at the lamp for a while.',
      fact: 'In 2022 a king cobra at Skansen’s aquarium pushed his way out past a new lamp in the ceiling, and was gone for a week. They looked for him with flour on the floor, sticky traps and X-ray machines from the customs. Then he went home by himself.',
      more: `He had only just moved in. He was called Sir Väs, which means Sir Hiss, after the snake in Disney’s film about Robin Hood. By the end of the week everybody called him Houdini, after the man who could get out of anything.

The old lamp had been hot, and no snake would touch it. The new one was a low-energy bulb. It was good for the climate and pleasantly cool, and there was a gap next to it.

On the sixth day the X-ray machine found him inside a wall. They sawed a hole, and he moved. They sawed another one, and he moved again. He is two metres long and very venomous, so nobody was in a hurry. In the end they left him in peace, and one morning he was lying in his terrarium again. It was cold outside, and dinner was in here.`,
      source: 'https://www.dawn.com/news/1717876/escaped-cobra-returns-to-enclosure-at-swedish-zoo',
    },
    hasselback: {
      name: 'Almost all the way through',
      icon: '🥔',
      difficulty: 'easy',
      clue: 'In front of the old inn by Skansen a young cook is standing with a knife and a potato. He seems to have missed the last millimetre.',
      fact: 'Hasselback potatoes, cut into thin slices that still hang together, are named after this restaurant, Hasselbacken. They are said to be the work of a student at its cookery school in 1953, Leif Elisson. Two years later the headmaster got the credit.',
      more: `Lay a potato in a wooden spoon. Then the knife hits the edge of the spoon before it gets all the way through. Brush it with butter, and bake it until it opens like a fan, or an accordion.

People have looked for older ones, of course, and there is something rather like it in a cookbook from the time between the wars. A potato is a potato. But the name is from here, and has gone all over the world. Most people who make them think that Hasselback was a person.

It means “the hazel slope”. There is an oak outside, under which the poet Bellman is said to have sat and written about people who drink. He never mentioned potatoes.`,
      source: 'https://en.wikipedia.org/wiki/Hasselback_potatoes',
    },
    herons: {
      name: 'They did not come back',
      icon: '🪶',
      difficulty: 'easy',
      clue: 'Far out on the island there is a shallow lake with untidy nests in the trees. Somebody is about to turn off a pump.',
      fact: 'For eighty years a pump kept this marsh dry. In 1981 they turned it off. Within a year the lake was back, and the sea birds with it. There are more than a hundred herons now. They all come from a few that got away from the zoo at Skansen.',
      more: `The lake is called Isbladskärret. It sounds like a marsh of ice leaves, but the name is from a hunter’s lodge that was called Isbla. It has nothing to do with ice.

It was a prince who had it drained, around 1900. It is less than a metre deep, which is just right if you are a heron, since a heron has to stand in its food. More than seventy kinds of bird have been seen here, in the middle of a capital.

About fifteen shaggy Highland cattle from Scotland eat what grows along the edge, so that the birds can land. The path on the western side is a wedding present: the World Wildlife Fund gave it to Crown Princess Victoria in 2010. She could hardly change it for something else, and neither could the herons.`,
      source: 'https://en.wikipedia.org/wiki/Isbladsk%C3%A4rret',
    },
    hands: {
      name: 'The alphabet that went to Portugal',
      icon: '🤟',
      difficulty: 'medium',
      clue: 'In the yard of the big school by the woods nobody says a word, and there is a lively conversation.',
      fact: 'Pär Aron Borg saw a deaf boy in a play who spoke with his hands. So he made an alphabet for the fingers, and in 1809 he founded Sweden’s first school for the deaf. Then the king of Portugal heard of him. To this day the hand alphabet there is related to the Swedish one.',
      more: `Borg began to teach deaf and blind children in 1808. Nobody in Sweden had done it before, so he had to make up the method himself. His school had deaf teachers, and lessons in sign language. It came to be called Manillaskolan, after this part of the island, and was here until 2013, when it moved into town.

In 1823 he went to Lisbon at the king’s invitation, and started a school there as well. He stayed for five years. When he went home his brother took over.

The two languages have gone their own ways since, and somebody from Lisbon and somebody from Stockholm will not understand each other’s jokes. But if all else fails they can spell. Sign languages are not the same all over the world, and have never been just words made with the hands.`,
      source: 'https://en.wikipedia.org/wiki/P%C3%A4r_Aron_Borg',
    },
    nyar: {
      name: 'Ring out the old',
      icon: '🔔',
      difficulty: 'hidden',
      clue: 'On Skansen’s hill, in front of a belfry, stands a man in a fur coat with a piece of paper. He is waiting for the last night of the year.',
      fact: 'Just before midnight on New Year’s Eve, somebody reads a poem aloud at Skansen, and all of Sweden is quiet. Then the bells ring. It has been like that since 1895. The poem that feels so Swedish was written by an Englishman, [Alfred Tennyson](tennyson).',
      more: `The founder of Skansen had the idea, and the first reader worked at the museum. Then came Anders de Wahl. He was an actor with a voice like an organ, and read it for the first time in 1897 and for the last time in 1945. From 1928 it was on the radio, and for many people no new year could begin before he had said so.

After him it was quiet for a long time. In 1977 it came back, now on television. Since 2013 there has been a new reader almost every year, and a good deal of discussion about it the next morning.

“Ring out the old, ring in the new,” it says. Ring out the lie, the quarrels between rich and poor, the thousand years of war. It has been read for more than a century, and there is still quite a lot left to do.`,
      source: 'https://www.skansen.se/en/see-and-do/holidays-and-traditions/new-years-celebration/new-years-eve/',
    },
    pick: {
      name: 'By the gram, please',
      icon: '💐',
      difficulty: 'easy',
      clue: 'In the garden behind the palace people walk about with scissors. So far nobody has stopped them.',
      fact: 'At Rosendals Trädgård you borrow a pair of scissors and walk out into the field. You pick exactly the flowers you like, until you have the best bunch in Stockholm. Then it is put on the scales, and you pay for what it weighs.',
      more: `The field opens at the end of July and closes with the first frost. What there is depends on what feels like flowering. Poppies weigh next to nothing. Sunflowers are for those who have thought it through.

The garden is run by a foundation, and everything grows without poison or artificial fertiliser. There has been gardening here since the days of the kings at the palace next door, and there is a café among the greenhouses.

On the way home you will meet many people on the tram with flowers in their arms. They all look a little as if they had got away with something.`,
      source: 'https://www.rosendalstradgard.se/sjalvplock/',
    },
    oaks: {
      name: 'Reserved for the navy',
      icon: '🌳',
      difficulty: 'medium',
      clue: 'In the woods between the tram’s last stop and the big school a man with a hammer goes from tree to tree. One of the trees is holding its breath.',
      fact: 'The oaks of Djurgården were meant to become warships. In 1808 somebody counted every tree, 8,221 of them, and put a mark on 888 to be cut down. The biggest were mostly left alone. Some are 400 years old by now, and the navy no longer asks.',
      more: `Oak was what one built a navy of, so the Crown kept a close eye on every tree. In 1830 they planted 34,000 new ones here, for later. Later turned out to be made of steel.

That is why the island has so many giants, more than anywhere else in northern Europe. The thickest is called [Prince Eugen](eugen)’s oak, and stands near his house. It is over nine metres around, and takes six or seven people with long arms.

An old oak is a town of its own, with beetles, bats and owls in it, and mushrooms in the cellar. When one of them was to be felled in 2011, in front of the television building, there was a great outcry. It did not help that time. But no one would dare to come with 888.`,
      source: 'https://sv.wikipedia.org/wiki/Djurg%C3%A5rden',
    },
  },
  topics: {
    flowerpot: {
      name: 'The prince’s flowerpot',
      text: 'Prince Eugen drew it himself in 1915: white, with eight sides, straight grooves and waves around the edge. He had about a dozen of them in a row, on a chest of drawers under a portrait of his mother. It is still made from his models, with his signature on the bottom.',
      source: 'https://webshop.waldemarsudde.se/en/info/inspiration-2.html',
    },
    abba: {
      name: 'ABBA',
      when: 'Pop group, from 1972',
      text: 'Agnetha, Björn, Benny and Anni-Frid, two couples from Sweden whose first letters made the name. They won the Eurovision Song Contest in 1974 with “Waterloo”, and after that there was no getting away from them. They stopped in 1982, and came back with one more record in 2021. In between no party had noticed that they were gone.',
      source: 'https://en.wikipedia.org/wiki/ABBA',
    },
    munch: {
      name: 'Edvard Munch',
      when: 'Painter, 1863–1944',
      text: 'The Norwegian who painted “The Scream”. He did not paint what things look like, but what it feels like to stand there. The banker Ernest Thiel bought so many of his pictures that they got a room of their own in his house.',
      source: 'https://en.wikipedia.org/wiki/Edvard_Munch',
    },
    tennyson: {
      name: 'Alfred Tennyson',
      when: 'Poet, 1809–1892',
      text: 'The most famous poet of Queen Victoria’s England. “Ring Out, Wild Bells” is from a long poem that he wrote after his best friend had died, at only 22. It took him seventeen years. The Swedish words are by Edvard Fredin.',
      source: 'https://en.wikipedia.org/wiki/Ring_Out,_Wild_Bells',
    },
  },
})

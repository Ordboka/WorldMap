import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Uppsala',
  kind: 'city',
  tagline: 'Two spires, a pink castle, a river with a waterfall in the middle of town, and students who scream at ten.',
  coords: [59.858, 17.638],
  was: ['sweden/uppsala#rafts', 'sweden/uppsala#scream'],
  sights: {
    rafts: {
      name: 'The last of April',
      icon: '🛟',
      fact: 'In 1975 two students bet that they could get down the river in Uppsala in a rubber dinghy. The prize was a sandwich and a hot chocolate. Now home-made rafts by the dozen try it every 30 April, and tens of thousands come to watch.',
      more: `They had no canoe, so they borrowed a very small dinghy from a girlfriend, and made wetsuits out of plastic bags and tape. Four or five people were watching. The next year ten pairs took part. They expected a hundred spectators, came round the bend, and there were over four thousand.

The rafts are made of foam plastic and planks, and have been volcanoes, cars and saunas. The hard part is the old mill weir below the cathedral. What goes over it as a car may well come out as planks.

The day has more to it. At exactly three o’clock the head of the university raises a white cap, and everybody puts on theirs: that is spring. In the evening there are bonfires. Two hundred years ago students already climbed the hill by the castle to look at them and sing. For the rest of the year the river belongs to the ducks.`,
      source: 'https://www.forsranningen.utn.se/en/river-rafting/about-the-river-rafting',
    },
    cathedral: {
      name: 'The church that changed its hat',
      icon: '⛪',
      fact: 'Uppsala Cathedral is the tallest church in the Nordic countries: 118.7 metres, just as high as it is long. It took a few tries. Its tall spires burnt in 1702, and for over 140 years it wore two low caps instead. The spires of today are from 1889.',
      more: `Building began in the 1270s, and the church was ready in 1435, more or less. The towers came later, and in the 1610s they got tall spires in the Dutch fashion. On a May day in 1702 most of the town burnt, and the spires with it. The caps that came after them were cheap, sensible, and not what anybody had in mind.

In the 1880s the architect Helgo Zettervall gave the old church a thorough going-over. He wanted it to look French. The towers were made exactly as high as the church is long, on a frame of iron that went up in one summer. Not everybody was grateful: he had also used a great deal of cement, and much of it has been taken off again since.

Kings and queens were crowned here for centuries. [Linnaeus](linnaeus), who gave the plants their names, lies under the floor. The jackdaws round the towers have never paid rent.`,
      source: 'https://en.wikipedia.org/wiki/Uppsala_Cathedral',
    },
    castle: {
      name: 'The crown nobody would take',
      icon: '👑',
      fact: 'On 6 June 1654 [Queen Christina](christina) gave up her throne here in the castle. One by one her lords were to take the regalia off her. Count Per Brahe, who was to take the crown, did not move. In the end she had to lift it off herself.',
      more: `She was 27, had been queen since she was five, and did not want to marry. Under it all she wore a plain white dress. She made a speech, and her voice shook. She stood there as pretty as an angel, said Per Brahe, who had not been much help.

Her cousin Karl Gustav, all in black, was crowned the same day. Within a few days she was gone. She rode through Denmark in men’s clothes and called herself Count Dohna. Later she became a Catholic, which was forbidden in Sweden, and settled in Rome. She is buried in St Peter’s.

The castle was begun in 1549 by [King Gustav Vasa](vasa), who had taken over the riches of the church and wanted no discussion about it. Its guns were pointed at the cathedral. The battery is still there, and is called Styrbiskop: the one that keeps the bishop in order.`,
      source: 'https://en.wikipedia.org/wiki/Christina,_Queen_of_Sweden',
    },
    cabinet: {
      name: 'The world in a cupboard',
      icon: '🗄️',
      fact: 'In 1632 the city of Augsburg gave the king of Sweden a cupboard with the whole world in it: about a thousand things, from board games to a dried baby crocodile. It is in Gustavianum, and is the only one of its kind that still has everything.',
      more: `It was made by Philipp Hainhofer, who sold cupboards like this to princes. There are shells, clocks, a travelling chemist’s, spoons for cleaning ears, and a small keyboard instrument that plays by itself. One of the games seems to have been called “Go to Hell”. On top is a mountain of minerals and coral, and on top of that a nut from the Seychelles, set in gold like a ship.

[King Gustav II Adolf](gustav2) did not have it for long. He fell in battle that same autumn. The cupboard came to Sweden in 1633, and with it came a joiner, whose job for the rest of his life was to look after it.

In 2019 the museum had to be repaired, and everything had to be packed. That took three months, in socks and gloves. The mountain turned out to be partly fool’s gold, and had begun to crumble. The staff call it “the lump”. When it had been lifted down in one piece, there was applause.`,
      source: 'https://www.uu.se/en/news/2019/2019-12-04-intricate-fragility-packing-the-augsburg-art-cabinet',
    },
  },
  topics: {
    linnaeus: {
      name: 'Carl Linnaeus',
      when: 'Botanist, 1707–1778',
      text: 'He gave every plant and animal a Latin name in two parts, and it is still done his way. He was a professor in Uppsala, and lived in the garden by the river, where his apes had small houses on poles.',
      source: 'https://en.wikipedia.org/wiki/Carl_Linnaeus',
    },
  },
  secrets: {
    scream: {
      name: 'Ten o’clock',
      icon: '😱',
      difficulty: 'easy',
      clue: 'West of the town stand the tall blocks where the students live. Wait until ten in the evening.',
      fact: 'At ten every evening the students in Flogsta open their windows and scream. Nobody knows quite who began, or when. The university calls it “a much-needed safety valve”. Then they close the windows, and it is quiet again.',
      more: `Some say that it started in the 1970s, others that it was during the exams some time in the 1980s. By now it is a sight of its own, although there is nothing to see.

Other Swedish student towns have picked it up. The one who takes no notice is Ingefära, “Ginger”, a cat who lives among the blocks, sleeps on their radiators in winter and is known as the King of Flogsta.`,
      source: 'https://www.uu.se/en/about-uu/academic-traditions/student-traditions.html',
    },
    askew: {
      name: 'The house that did not move over',
      icon: '📐',
      difficulty: 'medium',
      clue: 'In 1643 Uppsala was given straight streets. Go up the shopping street, north from the square. Somebody was not listening.',
      fact: 'The streets of central Uppsala were drawn with a ruler in 1643. This house was here already, and still stands the way the medieval street ran. When it belonged to a students’ club, they called it “Oratio obliqua”, Latin for “indirect speech”. Or slanting.',
      more: `In the Middle Ages it was a home for people who were poor, old or ill. In the 1730s the professor of astronomy Anders Celsius, the one with the degrees, talked the university into buying it. He put an observatory on the roof, like a hat. From there he looked at stars and comets, and it was here that he worked out his scale for the thermometer.

The observatory was taken down in 1857. By then other houses had grown up all round it, and there was not much sky left. Since then the house has held a chemist’s, students, a choir and several shops. The street is as straight as ever, and so, in its own opinion, is the house.`,
      source: 'https://www.uu.se/en/about-uu/history/historic-buildings-and-settings/history-of-the-celsius-building',
    },
    bible: {
      name: 'The book in locker number four',
      icon: '📖',
      difficulty: 'hidden',
      clue: 'By the yellow library at the top of the hill something purple lies under glass. It has been away before.',
      fact: 'The Silver Bible is some 1,500 years old, written in silver on purple parchment, in a language that has died out. In 1995 two men in gas masks smashed its case and took the silver covers and two leaves. A month later they were found in a locker at a railway station.',
      more: `The language is Gothic, and most of what we know about it comes from this book. It was probably made in Italy for a king of the Goths. Then nobody mentions it for a thousand years.

It has never been good at staying where it is. It turned up in a German monastery, moved to the emperor in Prague, and was carried off by Swedish soldiers in 1648. Queen Christina owed her librarian his wages and paid him in books, and he took it home to Holland. A Swedish count bought it back, had covers of silver made for it, and gave it to the university in 1669.

It once had at least 336 leaves. Uppsala has 187. One more was found in 1970 in a cathedral in Germany, in a box of old bones. Where the rest are, nobody knows. The glass is thicker now. The number of the locker we made up.`,
      source: 'https://www.uu.se/en/library/visit-and-contact/exhibitions/codex-argenteus/the-history-of-codex-argenteus',
    },
  },
})

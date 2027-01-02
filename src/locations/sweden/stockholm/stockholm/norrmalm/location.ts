import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Norrmalm',
  kind: 'area',
  also: ['City'],
  tagline: 'The modern centre of Stockholm. To make it modern they pulled down most of what was there, and the rest of the city has been discussing it ever since.',
  coords: [59.3349, 18.0728],
  was: ['sweden/stockholm/stockholm#metro', 'sweden/stockholm/stockholm#telephone', 'sweden/stockholm/stockholm#salmon'],
  sights: {
    sergel: {
      name: 'Neither round nor square',
      icon: '⛲',
      fact: 'In 1959 the city had a long square, and needed a roundabout in it. What shape should it have? A circle did not fit, and a rectangle has corners. The answer came from a Danish poet. [Piet Hein](hein) chose a curve in between: the superellipse.',
      more: `It is really one line of mathematics, in which an ordinary oval has the number 2. With a higher number the sides swell out, and by infinity one has a rectangle. Piet Hein tried until it looked right, and stopped at two and a half.

It did not stay in the traffic. The same curve became tables and dishes, and, in three dimensions, an egg of metal that can stand on its end.

The glass column in the middle came in 1974. It is by Edvin Öhrström, 37.5 metres high, with about 60,000 prisms of glass. Water was supposed to run down it, but that turned out to be impossible. A newspaper asked its readers for a name, and the winner was Riksglaset, “the National Glass”. The city said thank you, and called it Kristallvertikalaccent, “crystal vertical accent”.`,
      source: 'https://en.wikipedia.org/wiki/Superellipse',
    },
    towers: {
      name: 'Five blasts of a trumpet',
      icon: '🎺',
      fact: 'The five towers were to rise over the new Stockholm like “five blasts of a trumpet”. There had been plans with other numbers. But one gives a lady five roses, said one of the architects, David Helldén, and not four. Each tower was given to an architect of its own.',
      more: `They look like five copies. If you look closely, the fronts are all a little different. The architects had to agree on the shape, and were only free to choose what it was dressed in. The glass hangs outside like a curtain.

The towers are 61 metres high, with 19 floors, and went up between 1955 and the 1960s. The idea was old by then. In 1928 somebody had drawn nine of them, with thirty floors each. The ends were left without windows, because they were meant for neon signs.

Around them lay an old part of town called [Klara](klara), with newspapers, pubs and poets. Most of it was pulled down in those years. Banks, offices and department stores moved in, and at night there was nobody left. Stockholmers still cannot agree on whether this was the bravest or the most stupid thing the city ever did.`,
      source: 'https://sv.wikipedia.org/wiki/H%C3%B6torgsskraporna',
    },
    concert: {
      name: 'One vote, by mistake',
      icon: '🎶',
      fact: 'Did the city want these bronze people in front of its Concert Hall? In 1935 the council said yes, by one vote, and that one was a mistake. Then the sculptor, [Carl Milles](milles), made something quite different from what they had voted on.',
      more: `The tall one is Orpheus, who in the Greek stories played so well that even the dead listened. The eight around him hang in the air over the water, and have just heard the music. One of the men throws his hands up in despair. He has the face of Beethoven, who went deaf.

It was unveiled on a July morning in 1936, without any ceremony. Perhaps they thought that was safest.

Behind the blue wall with the tall columns is the Concert Hall, from 1926. Every 10 December the King hands out the Nobel Prizes there, all except the one for peace, which is given in Oslo. The rest of the year the market in front sells fruit and flowers, and people sit on the stairs.`,
      source: 'https://sv.wikipedia.org/wiki/Orfeusgruppen',
    },
    station: {
      name: 'Heated by other people',
      icon: '🌡️',
      fact: 'More than 200,000 people a day hurry through the Central Station, and all of them are warm. The owner thought of using that. The heat in the air of the station is moved into water, and the water warms an office building across the tracks. All you do is walk through.',
      more: `There is nothing magic about it: pumps, pipes, and machines that were there anyway to get the stale air out. The people who own the station owned the land next door too, which helped. The building is called Kungsbrohuset, and opened in 2010. It was hoped that travellers would cover between 5 and 15 per cent of its heating. In the summer it is cooled with water from the canal.

So if you have missed your train and are running up and down and sweating, you are not wasting your time. You are working in the heating business.

When the station opened in 1871 it had about a hundred travellers a day. That would hardly have warmed a cupboard. In the hall there is a round hole in the floor, where people say that they will meet. It is called Ringen, the Ring. Its other name is Spottkoppen, the spittoon.`,
      source: 'https://en.wikipedia.org/wiki/Stockholm_Central_Station',
    },
    kungsan: {
      name: 'The king’s cabbages',
      icon: '🌸',
      fact: 'The smartest park in town began as a cabbage patch. In 1430 it is called “the king’s cabbage garden”. Later it got walls, guards and a fountain, and was for the court only. Now it is for everybody, and in the spring 63 Japanese cherry trees turn it pink.',
      more: `Kungsträdgården still means “the King’s Garden”. People say Kungsan.

Ordinary people were let in during the 1700s. In the next century the trees and flowers had to go, because the army wanted somewhere flat to march up and down. The city took over in 1875, and it slowly became a park again.

Since 1962 there has been a skating rink in the winter. The cherry trees were planted in 1998, in rows, by the long pool at the northern end. They flower for a week or two, normally in April, and then half the city comes to stand under them with a telephone in the air. Nobody has been seen with a cabbage for a long time.`,
      source: 'https://en.wikipedia.org/wiki/Kungstr%C3%A4dg%C3%A5rden',
    },
    opera: {
      name: 'A king one could not kill on stage',
      icon: '🎭',
      fact: 'In 1792 King [Gustav III](gustav3) was shot at a masked ball in the Opera, and died 13 days later. Verdi made an opera of it. But the censors in Italy would not have a king killed on stage. So Verdi moved it all to America, where it is the governor of Boston.',
      more: `The opera is Un ballo in maschera, “A Masked Ball”, and it opened in Rome in 1859. The censors in Naples had not wanted a dead king at all. Those in Rome only asked that it should be somewhere far from Europe. So for many years a Count of Warwick was murdered in Boston, to music about Stockholm.

In the 1900s opera houses began to move it back. The Royal Swedish Opera did it in 1959, which was only fair. The real murder was in its own building.

That was the first opera house, which the King had built himself, on this same spot. It was pulled down in 1892, a hundred years after the shot. The one you see was ready in 1898. One newspaper man thought that it looked like a pile of cigar boxes. Masked balls were forbidden in Sweden until 1821.`,
      source: 'https://en.wikipedia.org/wiki/Un_ballo_in_maschera',
    },
    museum: {
      name: 'They left by boat',
      icon: '🖼️',
      fact: 'Just before five o’clock, three days before Christmas in 2000, three armed men walked into the Nationalmuseum. They took a Rembrandt and two Renoirs, ran down to the quay and left in a motorboat. Everybody was home again by 2005. The paintings, that is.',
      more: `It was well planned. Two cars had been blown up at hotels nearby, to keep the police busy, and there were nails on the road outside. Nobody had thought of the water.

Then came the difficult part. A painting that everybody knows is very hard to sell. One Renoir turned up within a few months, when the police were looking for drugs. They called it a bonus.

The Rembrandt is a portrait of himself. In 2005 a buyer for it was found in Copenhagen. He looked it over, and was happy. He was from the American FBI. So Rembrandt came home, and looked at people as if nothing had happened.`,
      source: 'https://en.wikipedia.org/wiki/Nationalmuseum_robbery',
    },
    dramaten: {
      name: 'An anonymous play by the King',
      icon: '✒️',
      fact: '[Gustav III](gustav3) started the Royal Dramatic Theatre, and wrote plays. In 1789 he sent one in without saying whose it was. The actors had to judge it. One wrote that it was so learned that he had not understood it. Another thought that it was a lucky imitation.',
      more: `The actors had their own committee, which read everything that came in. Perhaps they had guessed.

An actress said that she would rather not comment, because if she praised it she would be laughed at, and if she did not she would be finished at the theatre before the play was. Another wrote that the play was about Russian gentlemen, and that she could say nothing about them, since they had never honoured her parents with a visit.

In those days they played in an old hall for ball games. This house is from 1908, as white as a wedding cake, and was paid for with a lottery. Everybody calls the theatre Dramaten, and [Ingmar Bergman](bergman) was its director in the 1960s. They give about a thousand performances a year. By now the plays usually have a name on them.`,
      source: 'https://sv.wikipedia.org/wiki/Dramaten',
    },
    hallwyl: {
      name: 'She wrote down everything',
      icon: '🗂️',
      fact: 'Countess Wilhelmina von Hallwyl wrote a list of what she had at home. All of it: about 50,000 things, in 78 printed volumes. There are paintings and silver, but also a mechanical pig, a bit of the Count’s beard, and a slice of their wedding cake.',
      more: `She was rich, and collected beautiful things all her life. But to her a house was a whole, and what one used every day belonged in it as much as the paintings. So everything got a number. One is “XXVII:II:E.09, mechanical pig and dog”.

The work began in 1906, with a staff of its own, and was not finished when she died. The last volume came in 1955. It was printed in 110 copies, and given to libraries and museums all over the world.

In 1920 she and the Count gave the whole house to the Swedish state. There was one condition: nothing was to be changed. It has been a museum since 1938. So you can walk in and see how very rich people lived around 1900. It looks like a small palace from old Venice, and had central heating, bathrooms, telephones, and a skittle alley in the attic.`,
      source: 'https://hallwylskamuseet.se/en/history-of-the-house/wilhelminas-museum/',
    },
    strindberg: {
      name: 'The other Nobel Prize',
      icon: '🌹',
      fact: '[August Strindberg](strindberg) never got the Nobel Prize. So the people collected one for him. More than 40,000 gave what they could, and it became over 45,000 kronor. On his birthday in 1912 ten thousand walked past this house with torches. He threw flowers from the balcony.',
      more: `The prize for literature is given by the Swedish Academy, and Strindberg had said what he thought of the Swedish Academy. So the labour movement sent round 15,000 lists, and people put down their names and a coin. An archbishop was on the committee.

He lived four flights up in this house, and called it Blå tornet, the Blue Tower. It was a boarding house. Hardly anybody was let in without the secret ring at the door. He was 63 that evening in January. His youngest daughter, Anne-Marie, stood next to him and helped with the flowers.

Then he gave the money away, to people who needed it more. He died in May. His flat is now a museum, and there one may ring the bell like everybody else.`,
      source: 'https://sv.wikipedia.org/wiki/August_Strindberg',
    },
    metro: {
      name: 'The longest art gallery in the world',
      icon: '🚇',
      fact: 'Under Sergels torg is a cave where all the metro lines meet. In 1975 the artist Per Olof Ultvedt painted it white and blue: big calm leaves, for people in a hurry. The figures on the walls are the workers who built it.',
      more: `He put them there so that somebody would remember them. They are still at it, with their ladders and drills, while half the town runs past below to catch the red line.

Art should be where people are, and not only where it is quiet. By now more than 90 of the 100 stations have some, by more than 150 artists, and it is often called the longest art gallery in the world. In the deep stations the rock was left as it was and painted, so you wait for your train in a cave: a red one with a forest at Solna centrum, one with a rainbow at Stadion.

The ticket to the gallery is a metro ticket. It is over a hundred kilometres long, and the seats move.`,
      source: 'https://sv.wikipedia.org/wiki/T-Centralen',
    },
  },
  secrets: {
    hole: {
      name: 'Mind your step',
      icon: '🕳️',
      difficulty: 'easy',
      clue: 'Somebody has stopped in the middle of the square, and does not dare to go on.',
      fact: 'For a week in June 2011 there was a deep hole in the middle of this square. It was a photograph. Erik Johansson had printed it 32 metres long and laid it on the ground. From one single spot it was real enough to fall into. From all the others it was a strange carpet.',
      more: `It was called “Mind your step”, and was 18 metres wide. It only worked for somebody who stood in the right place. One step to the side, and the ground was flat again.

The square is known as Plattan, “the Slab”, and it lies one floor below the traffic. The black and white triangles are by Jörgen Kjærgaard. If you stand still for a while they begin to point at you.

This is where Stockholm comes to be angry or happy. There are demonstrations here, and parties when Sweden has won at ice hockey. Then some people go into the fountain. Underneath is the busiest station of the metro. So there really is a big hole under the square. It is just well covered.`,
      source: 'https://sv.wikipedia.org/wiki/Sergels_torg',
    },
    elms: {
      name: 'The battle of the elms',
      icon: '🌳',
      difficulty: 'medium',
      clue: 'In the King’s Garden some people are sitting where the birds normally do.',
      fact: 'Thirteen elms were to be cut down for a door to the metro. In the night of 12 May 1971 people came to sit in them. The saws started at three in the morning, and got a few minutes. Then the city gave up. The elms kept their scars, and the door was put somewhere else.',
      more: `The workers had been sent out in the middle of the night, when it ought to have been quiet. But people had heard about it. They sat down around the trunks and climbed up into the branches. The police had dogs and truncheons, and some people were hurt.

Four trees had been sawn into. Wedges were put in the cuts, and the bark has grown over them. In the days that followed a great many people came to look after them. The choir of the Opera sang to the trees from its balcony, and a well-known writer went into the smart restaurant next door and ordered sandwiches for the guards.

After that it was no longer so easy to pull something down in Stockholm. The elms were more than a hundred years old, and became the best known trees in the country. Elm disease does not care about that. In 2025 one of them had to be felled, and this time nobody climbed it.`,
      source: 'https://sv.wikipedia.org/wiki/Almstriden',
    },
    lions: {
      name: 'A pot among lions',
      icon: '🦁',
      difficulty: 'hidden',
      clue: 'A king nobody liked has four big cats to look after him. What has the other one got?',
      fact: 'King Karl XIII stands here with four lions. [King Karl XII](karl12), further down, has four fat old mortars, that look like pots. In Swedish a “pot” is also a coward. So people soon said: over there is a lion among pots, and here is a pot among lions.',
      more: `Karl XII was a warrior, and spent almost all his time as king abroad, fighting. He points towards the east, and Russia. He lost badly there, but nobody could call him a coward. The mortars are real. They were cast in Dresden in the 1600s, and taken in a war.

Karl XIII became king in 1809, when he was over sixty. In the same year Sweden lost Finland. He had no children who lived, and a French marshal was brought in to be the next king. It was he who paid for this statue, to be kind to the man who had adopted him.

The people of Stockholm were not kind. When a whole park of trees was cut down around the statue, they said that he was a gardener without a garden and a king without honour.`,
      source: 'https://en.wikipedia.org/wiki/Kungstr%C3%A4dg%C3%A5rden',
    },
    reeds: {
      name: 'Let the reeds grow',
      icon: '🌾',
      difficulty: 'medium',
      clue: 'By the restaurant at the back of the Opera a painter is at work. Somebody important would like a little less.',
      fact: 'In 1895 Oscar Björck painted ladies bathing on the walls of the Opera’s new restaurant. They had nothing on. It was a scandal. In the end [King Oscar II](oscar2) asked the painter if he could not let the reeds grow a little. He did, and was cross about it.',
      more: `The dining room is still there, with its oak, its gold and its ladies, and it has one of the best known kitchens in the country: Operakällaren, “the Opera Cellar”.

It was meant to be a procession for Bacchus, the god of wine. People who looked after the morals of others protested loudly. Just as loud were those who were on the painter’s side, and one of them was [August Strindberg](strindberg). The King tried to make peace, and reeds were what he came up with.

The restaurant came before the opera. There had been a cellar under the old house, and the new one was opened three years before anybody could sing in the rest. That is the right order, if you ask a Swede. First one eats.`,
      source: 'https://sv.wikipedia.org/wiki/Operak%C3%A4llaren',
    },
    krook: {
      name: 'The warm actress',
      icon: '🤎',
      difficulty: 'easy',
      clue: 'It is snowing, but somebody by the theatre never gets cold. Feel her arm.',
      fact: 'The woman at the corner of the theatre is made of bronze, and she is warm. It is Margaretha Krook, one of the great actresses in Sweden. This is where she used to stand and smoke before a performance. She has a heater inside, and is kept at 37 degrees.',
      more: `That is 99 in Fahrenheit: the temperature of somebody who is well.

Margaretha Krook was born in 1925 and died in 2001. She played the great parts on this stage for many years. But she was also very funny, on the radio, in films and on television, so everybody knew her, even those who never went to the theatre.

So people come by and hold on to her arm in January. It is not often that one gets to put a hand on a famous person, and even less often that it helps.`,
      source: 'https://www.visitstockholm.com/see-do/attractions/public-art-in-stockholm/',
    },
    berzelius: {
      name: 'Unveiled at three in the morning',
      icon: '🌙',
      difficulty: 'medium',
      clue: 'In a small park by the water there is a party for a statue. Nobody has been invited.',
      fact: 'The statue of the chemist [Berzelius](berzelius) was unveiled at three in the morning. It was July 1858, and the trees in the park had just been planted. In the daytime there would have been a crowd, and they would all have stepped on them.',
      more: `He had already waited for a good while. The bronze was ready, but nobody had found the right stone for him to stand on. So he stood in the park in a wooden crate, and people called it “Berzelius’s shed”.

So when the sun came up that morning, he was simply there. In July it is light in Stockholm at three, and it must have been a surprise for the first person who came by with the milk.

Before it was a park, this was a bay that had become a swamp. It was known as Katthavet, “the Cat Sea”, and was filled in by 1848. Next door is Berns, which opened in 1863 and is still a place to go out. The trees have done well.`,
      source: 'https://sv.wikipedia.org/wiki/Berzelii_park',
    },
    bank: {
      name: 'Six days in a vault',
      icon: '🏦',
      difficulty: 'medium',
      clue: 'The whole of Sweden once looked at the door of this bank for six days.',
      fact: 'In August 1973 a robber held four bank clerks in the vault of this bank for six days. They came out alive, and said that they had been more afraid of the police. A psychiatrist gave that a name, known all over the world: the Stockholm syndrome.',
      more: `The robber wanted money, a car, and a friend of his from prison. He got the friend. It was the first crime that Swedes could follow live on television.

One of the four was Kristin Enmark, who was 23. From the vault she spoke to the Prime Minister on the telephone, and told him that she was very disappointed in him. She wanted them all to be let out. The police drilled holes in the ceiling, and in the end they used tear gas. When it was over the four refused to go out first. They thought that the men would be hurt if they did.

Nils Bejerot, who was helping the police, explained it as something that happens to the mind. Others have said that there was nothing wrong with their minds. They had seen who was ready to take risks with their lives, and trusted them less.`,
      source: 'https://en.wikipedia.org/wiki/Norrmalmstorg_robbery',
    },
    mushroom: {
      name: 'Meet me at the mushroom',
      icon: '🍄',
      difficulty: 'easy',
      clue: 'It is raining at Stureplan. Where does one wait?',
      fact: 'This is Svampen, “the Mushroom”: a roof of concrete on one leg, for people who are waiting in the rain. It is from 1937, and had telephones inside. All of Stockholm says “meet me at the Mushroom”. It is a copy. The real one stood four metres away.',
      more: `It is 3.29 metres high, and was drawn by Holger Blom, who was good at small things that a city needs.

In the 1980s it was in the way of a building site, and had to go. The city thought that a fountain would be nice instead. Stockholmers did not. One cannot stand under a fountain. So in October 1989 a new Mushroom was opened, exactly like the first one.

Around it is Stureplan, which is now the place for expensive clubs, long queues and people with very good hair. They also meet at the Mushroom. It is the only place at Stureplan where everybody gets in.`,
      source: 'https://sv.wikipedia.org/wiki/Stureplan',
    },
    tunnel: {
      name: 'Frozen for mutton',
      icon: '🧊',
      difficulty: 'hidden',
      clue: 'There is a short cut under the hill. They had to put it on ice first.',
      fact: 'In 1884 Knut Lindmark dug a tunnel through this hill, so that people did not have to climb it. The gravel was wet, and kept falling in. So he froze it, with a machine that was made for mutton on the ships from Australia. It cost two öre to walk through.',
      more: `The machine blew in air of 54 degrees below zero. The gravel turned as hard as rock, and they could dig their way through it, less than a metre a day. Above them was a street with houses, which did not notice.

[King Oscar II](oscar2) opened the tunnel in June 1886. It is 231 metres long. Lindmark was the man who had built the big public lift at Slussen, and that had been a success. Most people thought that two öre was a lot for a hole, and walked around. The lift was called Lindmark’s rise, and the tunnel Lindmark’s fall.

It is free now, for feet and bicycles. The two teams met in the middle in March 1886. On the other side the hill was rock, and there they hammered in wooden wedges and poured water on them. The wood swelled, and the rock gave up.`,
      source: 'https://sv.wikipedia.org/wiki/Brunkebergstunneln',
    },
    palme: {
      name: 'On the way home from the cinema',
      icon: '🕯️',
      difficulty: 'medium',
      clue: 'There is a plate in the pavement at a corner, and somebody has put down a rose.',
      fact: 'In the evening of 28 February 1986 [Olof Palme](palme) and his wife Lisbeth walked home from the cinema. He was Prime Minister. He had sent his bodyguards home, as he often did. At this corner he was shot and killed. Nobody has ever been able to say for certain who did it.',
      more: `Until then Sweden had been a country where a prime minister could go to the cinema on a Friday and take the metro there. People have said that something ended that night, and many can still tell you where they were when they heard.

People came with flowers already that night. There is a plate in the pavement now, and people still put down a rose. The red rose is the sign of his party.

It became one of the largest murder investigations in the world. About 130 people have said that they did it. In 2020 a prosecutor named a man who was dead by then, and closed the case. At the end of 2025 another went through it again, and found that there was not enough to name anybody. It is still closed.

He is buried a few minutes away, by Adolf Fredrik’s Church. There are usually flowers.`,
      source: 'https://sv.wikipedia.org/wiki/Mordet_p%C3%A5_Olof_Palme',
    },
    cat: {
      name: 'The cat knows',
      icon: '🐈',
      difficulty: 'medium',
      clue: 'What is this café called? They are still waiting for an answer.',
      fact: 'In 1928 Ester Nordhammar opened a café. “What will it be called?” people asked. “Det vete katten,” she said, “the cat knows”. It means: I have no idea. So that became the name. It is still called Vete-Katten, and the cat has still not said anything.',
      more: `“Vete” is also wheat, so it can be read as “the Wheat Cat”, which is not bad for a place that sells buns.

Ester Nordhammar had only young women working for her. In 1961 she left the café to four of them.

This is a good place for fika, which is coffee, something sweet, and no hurry. Ask what they recommend. They do know that.`,
      source: 'https://vetekatten.se/en/om-vete-katten/',
    },
    borg: {
      name: 'Four teeth short',
      icon: '🏊',
      difficulty: 'hidden',
      clue: 'Behind a garden gate there is a pool from 1904, and a man who cannot sit still.',
      fact: 'Arne Borg set 32 world records, and many of them in this bath. In Bologna in 1927 he is said to have lost four front teeth at water polo. Later the same day he swam 1,500 metres, and was 57 seconds faster than anybody had ever been. That stood for eleven years.',
      more: `Before the start he saw the flags for the winners laid out. Two Italian ones were ready at the poles for gold and silver. The Swedish one was still rolled up, a good way off. That did it. When he finished, he had swum past some of the others twice.

No other man has set so many world records in swimming. His first came in 1921, over a thousand metres. He had a twin brother, Åke, who must have been used to being splashed.

The bath is Centralbadet, from 1904, by Wilhelm Klemming. In front is a garden that one does not expect here, and the leaves go on up the walls of the house, in plaster. It was all to feel like nature, with a roof on.`,
      source: 'https://sv.wikipedia.org/wiki/Arne_Borg',
    },
    telephone: {
      name: 'Please hold the line. All 5,500 of them',
      icon: '☎️',
      difficulty: 'medium',
      clue: 'Between the station and the King’s Garden there is something on a roof that is not on any map of today. The birds remember it.',
      fact: 'When Stockholm got telephones, every one of them had a wire of its own through the air. In 1887 they all met in an iron tower on the roof of the exchange here: 5,500 lines, 5,000 kilometres of wire. There was some talk about the view.',
      more: `People and newspapers found the tower ugly. One could now say so on the telephone. The company held a competition to make it prettier, and it was won by somebody who worked at the company. The tower got four turrets on its corners, with flags.

It did not have long. The wires were moved into cables under the ground, and by about 1913 the tower had nothing left to do. By then people had got used to it, and it stayed for another forty years. In 1939 a department store, NK, hung a turning clock in it, more than seven metres across.

In 1952 there was a fire in the house below, and the next year the tower was taken down. The clock is still going round. It moved to the roof of NK, a few streets from here: green on one side and red on the other.`,
      source: 'https://sv.wikipedia.org/wiki/Telefontornet',
    },
    salmon: {
      name: 'Back at my desk by one',
      icon: '🐟',
      difficulty: 'easy',
      clue: 'By the bridge to the palace somebody is having a lunch break. There is a rod next to the briefcase.',
      fact: 'The water between the palace and the Opera is called Norrström. It is a proper salmon river, in the middle of a capital, and anybody may try, for nothing. In the year 2000 somebody pulled out one of nearly 22 kilos.',
      more: `All the water of [Lake Mälaren](malaren) goes out to the sea here, in a hurry. About thirty kinds of fish have been seen in it. Hundreds of salmon and sea trout are caught every year, mostly by people with their backs to the government, whose windows look out on the same water.

It was not always like that. When the town grew and all its dirt went into the water, the fish had enough and left. Then the sewage works came, and since the 1970s young salmon have been let out here every year. They swim off to the [Baltic](baltic), grow large, and come home to the only river they know. It has traffic lights.

It is clean enough for people as well. A few minutes from here they jump in by the City Hall.`,
      source: 'https://sv.wikipedia.org/wiki/Norrstr%C3%B6m',
    },
  },
  topics: {
    hein: {
      name: 'Piet Hein',
      when: 'Poet and inventor, 1905–1996',
      text: 'A Dane who did mathematics, games and very short poems. The poems are called grooks. He began to print them in a newspaper when Germany had occupied Denmark, and the censors did not see that they were about them. He also invented the Soma cube, seven pieces that can be put together in far too many ways, and the board game Hex.',
      source: 'https://en.wikipedia.org/wiki/Piet_Hein_(scientist)',
    },
    klara: {
      name: 'Klara',
      text: 'The old quarter between the station and Drottninggatan. Until the 1960s most of Stockholm’s newspapers were made here, close to the trains that took them out into the country. Where there are papers there are poets with no money, and they were called the Klara bohemians. Then it was pulled down. The church is left, with its tall spire, and some streets.',
      source: 'https://sv.wikipedia.org/wiki/Klarakvarteren',
    },
    berzelius: {
      name: 'Jöns Jacob Berzelius',
      when: 'Chemist, 1779–1848',
      text: 'One of the founders of modern chemistry. He worked out how much the different atoms weigh, compared with each other. He also found a way to write them that everybody could read, with one or two letters for each, like O for oxygen. That is why water is H₂O from here to Tokyo. In his day the 2 was written higher up.',
      source: 'https://en.wikipedia.org/wiki/J%C3%B6ns_Jacob_Berzelius',
    },
  },
})

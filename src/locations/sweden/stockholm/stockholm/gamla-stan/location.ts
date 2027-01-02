import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Gamla stan',
  kind: 'area',
  tagline: 'The old town, on an island of its own. The lanes are crooked, the houses are the colour of spices, and the whole place is very slowly coming up out of the water.',
  coords: [59.325, 18.0705],
  was: ['sweden/stockholm/stockholm#jarnpojken'],
  sights: {
    well: {
      name: 'The well that left for 96 years',
      icon: '⛲',
      at: [4.15, 0.25, 3.1],
      size: [1, 1],
      fact: 'The well on Stortorget, the old main square, ran dry in 1854. The land here is rising, and the water did not come along. So in 1857 the whole well house was moved across town, to a square where there was some. In 1953 it came home.',
      more: `The well house is from 1778 and was drawn by Erik Palmstedt: four pumps, four lions that spit, and an urn on top. Inside, a spiral stair went down some fourteen metres, to the level of the lake. At first the water was called the finest that any city in Europe could show.

In the Ice Age this land lay under a very heavy sheet of ice. The ice went, and the ground has been coming up ever since.

For many years this was also the point that all distances by road to and from Stockholm were measured from.

It came back for the 700th birthday of the city, on 23 June 1953, and the square was packed. The lions still spit. It is tap water now.`,
      source: 'https://sv.wikipedia.org/wiki/Stortorgsbrunnen',
    },
    storkyrkan: {
      name: 'Three suns over Stockholm',
      icon: '🌤️',
      at: [3.05, -3.5, 3.4],
      size: [2.8, 1.3],
      fact: 'On the morning of 20 April 1535 there were extra suns in the sky over Stockholm, and great rings of light. A priest in this church, Olaus Petri, had it painted. It is the oldest picture of Stockholm in colour, and there is hardly a better one of the sky.',
      more: `They are called sun dogs. Thin ice crystals high up bend the light, and a bright spot appears on each side of the sun. People stood in the streets and stared from about seven in the morning until nine.

Petri hung the picture up in front of his congregation and said that it was a warning. He also said that one could not be quite sure whether it came from God or from the Devil. The king, [Gustav Vasa](vasa), was not impressed. He answered that the extra suns had gone away again, and that the real one was still the same.

The first painting is lost. The one in the church, Storkyrkan, is a careful copy from 1636. People who study such things can still name the rings in it, one by one.`,
      source: 'https://en.wikipedia.org/wiki/V%C3%A4dersolstavlan',
    },
    palace: {
      name: 'The Devil leaves by the window',
      icon: '📕',
      fact: 'In 1697 the old castle, which stood where the palace is now, burned down, and much of the royal library with it. The largest book of the Middle Ages was saved. Somebody threw it out of a window. It weighs 75 kilos, and a vicar wrote that it hit a man below.',
      more: `The book is called Codex Gigas, “the giant book”. It is 92 centimetres tall, with 310 leaves of skin. Its other name is the Devil’s Bible, because he has a whole page to himself: two red horns, big claws, and a loincloth.

The legend says that a monk was to be walled up alive, and promised to write down everything that is known in one night. Around midnight he saw that he would not make it, and asked for help. The Devil did the rest and was given a page as thanks. Those who have studied the handwriting say that it was one man, and that it took him twenty or thirty years.

The man under the window was hurt. One hopes that it fell open at another page.`,
      source: 'https://en.wikipedia.org/wiki/Codex_Gigas',
    },
    german: {
      name: 'Bells that are played with the fists',
      icon: '🔔',
      at: [6.05, 3.95, 2.9],
      size: [2, 1.7],
      fact: 'The German Church has 37 bells in its tower that play a hymn four times a day. A machine does that now, but there is a keyboard up there too. The keys pull wires to the bells, and they are heavy, so you hit them with your fists.',
      more: `In the Middle Ages much of the trade in Stockholm was in the hands of Germans. Their guild house stood here, and bit by bit it was turned into a church. There is still a service in German every Sunday at eleven.

The first set of bells came in the 1660s and had been made in Amsterdam. In 1878 the tower burned, and bells and all came down. The new set sounded out of tune, and a countess who often came here paid to have it cast again.

At eight and at four they play “Nun danket alle Gott”, “Now thank we all our God”. Over the gate it says in gold: Fear God! Honour the King! It says so in German. The royal family, which was often German too, had a gallery of its own inside, in green and gold.`,
      source: 'https://sv.wikipedia.org/wiki/Tyska_kyrkan,_Stockholm',
    },
    riddarholm: {
      // The spire in 2026: https://www.dagensps.se/varlden/historia/ursakta-var-tog-de-svenska-kungarnas-kyrktorn-vagen/
      name: 'A spire that cannot burn',
      icon: '⚡',
      at: [-10.1, 1.5, 4.4],
      size: [2.8, 1.5],
      fact: 'On 28 July 1835 lightning struck the spire of Riddarholm Church. It was made of wood, and burned for three days. People wanted it back as it was. The king wanted something else: a spire of cast iron, with more holes than iron.',
      more: `This is the oldest building in Stockholm that still stands. Grey friars built it at the end of the 1200s. They were supposed to be poor and had no tower; that came later.

Everybody who ruled Sweden from [Gustav II Adolf](gustav2) to Gustaf V lies here, except [Queen Christina](christina), and with the princes and princesses there is quite a crowd.

The church has had no parish since 1807. One of its few regular services is early on Christmas morning, and the scouts arrange it.

The spire is 42 metres high. It is made of some 2,000 pieces. In 2026 it was taken down, because of cracks in the iron and poison in the old paint. It is to be back in 2028.`,
      source: 'https://sv.wikipedia.org/wiki/Riddarholmskyrkan',
    },
    riksdag: {
      name: 'They only wanted a car park',
      icon: '🅿️',
      at: [-1.9, -12.0, 2.3],
      size: [4.6, 3.4],
      fact: 'In 1978 the members of parliament were to have a garage under their lawn. First the archaeologists had a few months to look. They found the city wall, eleven boats and the foundations of houses from the 1200s. They stayed for two and a half years. There is no garage.',
      more: `People called it Riksgropen, “the hole of the realm”. It even had a secret passage in it, from the palace to the royal stables.

They also found the churchyard of a medieval hospital, with more than a thousand graves. It was called Helgeandshuset, the House of the Holy Spirit, and took in the sick and the poor. The island is named after it.

The law says that such things may not simply be built on. So the plans were dropped and a museum was made around the wall, under the ground. It opened in 1986 and was named the best new museum in Europe that year. In 2023 it had to close, because parliament wanted the rooms. Not for cars, it is said.`,
      source: 'https://sv.wikipedia.org/wiki/Riksgropen',
    },
    freden: {
      name: 'Thursdays at the Golden Peace',
      icon: '🍲',
      fact: 'Den gyldene freden, “the Golden Peace”, has been serving dinner in this house since 1722. The [Swedish Academy](academy), which gives the [Nobel Prize in Literature](nobelprize), owns the place. The members eat here every Thursday, and at least once a year it is pea soup.',
      more: `In 1919 it was about to go under. It had lost the right to sell strong drink, and that is hard for a cellar full of poets. The painter [Anders Zorn](zorn), who liked to sit here, bought the house. He had it restored down to the last plate, had opinions about the food, and decided what the waitresses should wear. He died before it opened again. In his will he gave it to the Academy.

Nobody is sure which peace it is named after. It may be the one with Russia in 1721. But there was a cellar of the same name in the old town long before that.

Pea soup on a Thursday is an old Swedish habit. A hospital in Västerås had it on the menu for that day in 1620.`,
      source: 'https://sv.wikipedia.org/wiki/Den_gyldene_freden',
    },
    yacht: {
      name: 'What she got for her birthday',
      icon: '🎁',
      fact: 'When Barbara Hutton, heir to a chain of shops in America, turned 18 in 1930, her father gave her a yacht, 73 metres long. It has changed its name ten times, served the British navy, trained Norwegian sailors and carried passengers to Finland. Now it is a hotel.',
      more: `She was built in Germany in 1924 for another rich American, as Vanadis. Then came Warrior, Vanadis and Warrior again, Troubadour, King, Cort Adeler, Brand VI, Marina, Gann and Vikingfjord. Painters were never out of work.

In 1940 she went to the British navy. After the war she was a school for young sailors in Norway, and for a time she sailed between Sweden and [Turku](turku) in Finland.

She has been lying here at Riddarholmen since 1982. The stern says Lady Hutton, and the bow says Mälardrottningen, “the Queen of [Lake Mälaren](malaren)”, which is what Stockholm likes to be called. The cabins are described as tiny. Most guests are not heirs to anything, and quite like it.`,
      source: 'https://en.wikipedia.org/wiki/Lady_Hutton',
    },
    guard: {
      name: 'You are the dancing king',
      icon: '💂',
      fact: 'The guard has stood outside the Royal Palace since 1523, and a new one marches in every day, with music. When King Carl XVI Gustaf turned 70 in 2016, the army band stood in front of him in perfect lines and played “Dancing Queen”.',
      more: `It was the right song. ABBA sang it at the Royal Opera, just across the water, on 18 June 1976, at a big show in front of the king and Silvia Sommerlath. They were getting married the next day. It was the first time the song was heard live in Sweden, and she became a queen in the morning.

The palace behind them has 1,430 rooms, and only 660 of them have a window. It took until 1754 before a king and queen could move in.

The guards may not talk to you, and they may not laugh. Whether they may tap a foot is not written down anywhere, as far as we know.`,
      source: 'https://en.wikipedia.org/wiki/Royal_Guards_(Sweden)',
    },
  },
  secrets: {
    trotzig: {
      name: 'After you. No, after you',
      icon: '🎻',
      difficulty: 'easy',
      clue: 'At the south end there is a stair between two houses, and two people who should have talked about it first. One of them plays the double bass.',
      fact: 'Mårten Trotzigs gränd is the narrowest lane in Stockholm. At the tight end it is 90 centimetres wide. It has 36 steps, or 37, depending on who has counted. If you meet somebody halfway, one of you gets to see them all again.',
      more: `Mårten Trotzig came from Wittenberg in Germany in 1581. He sold iron and then copper, became one of the richest merchants in town, and bought houses along this lane. People called him Traubtzich, Trutzigh, Trusick, Trotuitz and Tråsse. The lane has a whole list of spellings of its own.

Before him it was simply the Narrow Stairs Lane. In the middle of the 1800s it was boarded up at both ends, and it was not opened again until 1945. So for almost a hundred years the narrowest lane in Stockholm had no trouble with traffic at all.`,
      source: 'https://en.wikipedia.org/wiki/M%C3%A5rten_Trotzigs_Gr%C3%A4nd',
    },
    dragon: {
      name: 'Excuse me, I think those are mine',
      icon: '🐉',
      difficulty: 'easy',
      clue: 'Saint George has been about to win for a very long time. Look at the back of the dragon. Somebody from the forest has come to ask about it.',
      fact: 'The great Saint George in the church, Storkyrkan, was unveiled in 1489. It is carved in oak, but the spikes on the dragon are real elk antlers. The saint has human hair. This copy on Köpmantorget is from 1912, and is all bronze.',
      more: `It was made to celebrate a battle. In 1471 the Swedish leader Sten Sture beat a Danish army on a ridge just north of the town, and he had asked Saint George to help. Bernt Notke of [Lübeck](lubeck) is said to have carved it. With its base the group is some six metres high.

Once a year the saint was lifted off his horse and carried out to the battlefield, so that he could be thanked on the spot. The horse stayed at home with the dragon.

The lance is already broken, the sword is up, and the dragon has a claw in the horse. Baby dragons look out of holes in the ground. Saint George does not look at any of it. He looks into the distance, like somebody who is trying to remember whether he locked the door.`,
      source: 'https://en.wikipedia.org/wiki/Saint_George_and_the_Dragon_(Notke)',
    },
    chairs: {
      name: 'Please look under your seat',
      icon: '🪑',
      difficulty: 'medium',
      clue: 'By the museum on the big square somebody is turning a chair upside down. The waiter has seen it before.',
      fact: 'The chairs in the café of the Nobel Prize Museum are its guest book. Winners who come by sign one of them, on the underside. So you may be eating ice cream on somebody who found out how the universe works. Lift the chair and you will know.',
      more: `Nobody has to bring a book that is too good to write in, and nothing gets lost. All the same, it is the only guest book in town where you have to ask the guests to stand up first.

The museum is in the old stock exchange, on the north side of the square.

The ice cream is no joke either. For many years the dinner after the [Nobel Prize](nobelprize) ended with ice cream and spun sugar, and here anybody can order it. It comes with a medal. That one is made of chocolate.`,
      source: 'https://nobelprizemuseum.se/en/visit-the-museum/bistro-nobel',
    },
    rune: {
      name: 'The corner with a cannon',
      icon: '🪨',
      difficulty: 'hidden',
      clue: 'Where two lanes cross, just west of the big square, one corner is made of something much older than the house. It has a guard.',
      fact: 'This stone in the wall is a rune stone, more than 900 years old. Torsten and Frögunn put it up for their son. Somebody later needed a good stone for a corner. Somebody else put an old cannon in front of it, so that the carts would hit that instead.',
      more: `The stone is from about 1070 to 1100, and older than the town around it. It is damaged, and the name of the son is gone. “Torsten and Frögunn had the stone raised after … their son”: that is all that can be read.

A rune stone is flat and strong, and somebody has already done the cutting. For a builder that was a good find, whatever it said.

A man called Johannes Bureus wrote this one down in the 1600s. In 1937 it was taken out, washed, and put back so that it could be seen better. The cannon got its place back too. It has not fired a shot here, but it has won against a great many wheels.`,
      source: 'https://sv.wikipedia.org/wiki/Upplands_runinskrifter_53',
    },
    zero: {
      name: 'How high is Sweden?',
      icon: '📏',
      difficulty: 'hidden',
      clue: 'On the small island to the west, near the round white tower, a man is looking at a wall through a telescope. It is not a very high wall.',
      fact: 'You cannot say how high a mountain is before you have agreed where to begin. Sweden began here. From 1886 a mark on Riddarholmen was the point that all other heights were measured from. It is 11.800 metres above the sea, as the sea was in 1900.',
      more: `From 1886 to 1905 surveyors worked their way across Sweden with a telescope and a long ruler. They measured how much higher the next stop was, and then the next. Some 2,500 fixed points were tied together that way, and through all of them everything hung on this one.

It was the official answer until 1970. There have been two new systems since then. One reason is that the land does not keep still: it is rising after the Ice Age, and more in the north than in the south.

So the mark is not at 11.800 metres any more. It stayed where it was. It was the rest that moved.`,
      source: 'https://www.smhi.se/kunskapsbanken/oceanografi/vattenstand-i-havet/hojdsystem-och-vattenstand',
    },
    blood: {
      name: 'November 1520',
      icon: '🕯️',
      difficulty: 'medium',
      clue: 'On the big square, where everybody takes pictures of the red house, somebody has left one candle. Stop there for a moment.',
      fact: 'In November 1520 the new king, Christian II, invited the great men of Sweden to his coronation and had promised that all was forgiven. Then the gates were shut. Over two days about 82 people were executed on this square. It is called the [Stockholm Bloodbath](bloodbath).',
      more: `Christian was king of Denmark and had taken Sweden by force. Those who had stood against him had his word in writing. But they had also pulled down the castle of the archbishop, and that could be called a crime against the Church, which a king had no power to forgive.

Two bishops were first, at noon. Then came noblemen, the mayors and the town council, and the next day servants and ordinary people. The number comes from the executioner himself.

One of the dead had a son called Gustav, who was not there. He went north, to Dalarna, and asked the farmers for help. In the end they drove Christian out of the country, and Sweden and Denmark never shared a king again.

There are 82 lights on the square tonight.`,
      source: 'https://sv.wikipedia.org/wiki/Stockholms_blodbad',
    },
    lion: {
      name: 'The stage was warm when they came',
      icon: '🦁',
      difficulty: 'medium',
      clue: 'On the slope beside the palace a fine gentleman is saying something long in verse. The other one on the stage has a mane of his own.',
      fact: 'In 1648 the Swedish army took a lion home from Prague, with a great deal of other loot. He got a house of brick by the castle, with a stable and a keeper. When he was gone, it became a theatre. They still called it Lejonkulan, the Lion’s Den.',
      more: `The lion belonged to [Queen Christina](christina), and everybody wanted to see him. He had to fight other animals while people looked on from a gallery, also at the party for her coronation in 1650. It was no life for a lion. He died in 1663.

What was left was a yard with seats all round, and in 1667 a Dutch company opened it as a theatre. In 1686 the first Swedish company that did this for a living had its first night here. Before that, plays in Swedish had been something for students.

The building is long gone, but the name came back. The national theatre, Dramaten, has a stage called Lejonkulan today. So far without a lion.`,
      source: 'https://sv.wikipedia.org/wiki/Lejonkulan',
    },
    strike: {
      name: 'One sign, one school bag',
      icon: '🪧',
      difficulty: 'medium',
      clue: 'By the wall of the parliament somebody sits on the ground with a sign. It is a school day.',
      fact: 'On 20 August 2018 Greta Thunberg, who was in ninth grade, did not go to school. She sat down here by the parliament with a sign: “School strike for the climate”. She sat alone. Seven months later more than a million pupils did the same, in 125 countries.',
      more: `It had been a hot summer, with great forest fires, and there was going to be an election. She came every day during school hours for three weeks. After that it was on Fridays, and so it was called Fridays for Future.

The sign said “Skolstrejk för klimatet”. In December there were strikes in at least 270 cities.

Not everybody liked it. The prime minister of Australia wanted “more learning in schools and less activism”. Thousands of pupils there went on strike all the same.`,
      source: 'https://en.wikipedia.org/wiki/Fridays_for_Future',
    },
    seraphim: {
      name: 'One hour, one bell',
      icon: '🛡️',
      difficulty: 'hidden',
      clue: 'Outside the church with the iron spire stand two guards and something round and blue between them. They are in no hurry.',
      fact: 'The highest order in Sweden is that of the Seraphim. Each member has a shield painted. On the day of the funeral it is carried from the palace to this church, and the bell rings from twelve to one. On 15 December 2013 it rang for Nelson Mandela.',
      more: `The shield is a plate of copper, and it is painted while the member is alive. At the end a date is added. Then a small procession with guards walks it over the bridge.

Most members are kings, queens and presidents. So it is a quiet hour for somebody that many people have known, in a place where they may never have been. The bell has rung for the king of Thailand, for a president of Finland and for Queen Elizabeth of Britain.

The bell was cast in 1839, and the bronze came from the bells that fell in the great fire here. It is rarely heard at any other time. Those who live nearby count to twelve, notice that it does not stop, and know.`,
      source: 'https://sv.wikipedia.org/wiki/Serafimerringning',
    },
    jarnpojken: {
      name: 'The boy who looks at the moon',
      icon: '🌙',
      difficulty: 'hidden',
      clue: 'In the yard behind the Finnish Church sits a boy who is not as tall as your hand is long. Somebody has been knitting.',
      fact: 'Järnpojken, “the iron boy”, is 15 centimetres tall and the smallest public monument in Sweden. He sits behind the Finnish Church with his arms round his knees, and looks at the moon. In winter somebody always knits him a hat and a scarf.',
      more: `Nobody seems to know who. The hats come and go, and he is never cold for long.

The sculptor was Liss Eriksson, and the boy has sat here since 1967. His real name is “Boy looking at the moon”. The city is light all June and grey for much of November, so he has to be patient.

People give him coins, sweets, and small things from other countries. It is said to bring luck to pat him on the head, and after all these years his head is quite shiny. Most visitors walk past the gate to look at the palace, which is on the other side of the street, and is rather larger. He has a small yard and the sky. He does not seem to mind.`,
      source: 'https://sv.wikipedia.org/wiki/J%C3%A4rnpojke',
    },
  },
  topics: {
    academy: {
      name: 'The Swedish Academy',
      when: 'Eighteen chairs, since 1786',
      text: 'King Gustav III founded it to look after the Swedish language. It has eighteen members, who each have a chair with a number, and they are chosen for life. They make the big dictionaries, and since 1901 they have given the Nobel Prize in Literature.',
      source: 'https://en.wikipedia.org/wiki/Swedish_Academy',
    },
  },
})

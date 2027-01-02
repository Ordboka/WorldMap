import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Gamla staden',
  kind: 'area',
  tagline: 'The old town of Malmö, with a canal all the way round it. It was Danish for longer than it has been Swedish, and the gables have not forgotten.',
  coords: [55.605, 12.9982],
  was: ['sweden/skane/malmo#castle'],
  sights: {
    petri: {
      name: 'The chapel that was saved by a fire engine',
      icon: '🚒',
      fact: 'In 1555 the paintings in St Peter\'s church were hidden under whitewash. In 1858 a restorer knocked off the whitewash, and the paintings with it. One chapel escaped: it was walled off, and the city kept its fire-fighting gear there.',
      more: `It is the Merchants' Chapel. When it was opened again and restored at the start of the 1900s, the old pictures were still on the vaults: vines and flowers, animals that nobody has met, St George with his dragon, and a dance with Death. The oldest are from around 1460, and hardly any in the Nordic countries are better preserved.

The rest of the church is white and very high, and quite beautiful too. It is the oldest building in Malmö that still stands, from the 1300s, built of brick after the fashion of [Lübeck](lubeck) in Germany.

The tower has had its own troubles. It fell down in 1420. They built it again, and in 1442 it fell down again. The third one is still up.`,
      source: 'https://www.svenskakyrkan.se/malmo/st-petri-kyrka/om-st-petri-kyrka/st-petri-kyrkas-historia/kramarkapellet',
    },
    kock: {
      name: 'The man who made money',
      icon: '🪙',
      fact: 'Jörgen Kock ran the mint in Malmö, and then the town as well. From 1518 he made over half a million marks for the King of Denmark. Much of it was poor and square, cut with shears to save time. People called the king "King Klipping", after the clippings.',
      more: `The king was Christian II, and he had a war to pay for. Kock, who was mint master and from 1523 also mayor, did well out of it. He built this house in the 1520s, in brick, with a stepped gable. In 1524 the King of Sweden, [Gustav Vasa](vasa), came to stay for a week, to talk about peace.

Then Kock backed the wrong side in a civil war. In 1536 he had to go down on his knees to the new king, Christian III. He was forgiven. The next year he paid 12,000 marks towards the walls of the castle, and by 1540 he was mayor again. He kept the job until he died.

Later the house belonged to Frans Suell, who gave Malmö its harbour. A town that wants to get on needs somebody who is good with money.`,
      source: 'https://sv.wikipedia.org/wiki/J%C3%B6rgen_Kock',
    },
    lilla: {
      name: 'The square that was eaten',
      icon: '🏪',
      fact: 'Lilla torg was made in the 1590s because the big square was full. Bakers stood in the south, butchers in the west and fish in the east. In 1903 it got a market hall, which was so large that there was no square left. In 1968 the hall went, and there it was again.',
      more: `In the north stood the hucksters, who sold a bit of everything. It was all decided from above, so that nobody had to ask where the fish was. You could smell it anyway.

The hall was a fine one, by the architect Salomon Sörensen, and it covered the square from edge to edge for 65 years. By the 1960s people bought their food elsewhere.

Today the square is for sitting down. The half-timbered houses around it have been restored, and one of them, Hedmanska gården, is from the 1590s, just like the square. In the evening every chair is taken.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Platser-och-byggnader/Malmos-torg/Lilla-torg.html',
    },
    feast: {
      name: '91,500 crayfish',
      icon: '🦞',
      fact: 'In August the big square turns into a dining table. The Malmö Festival opens with a crayfish party, and people who have never met share long tables. The keenest turn up early in the morning to claim theirs. In 1994 somebody counted: 91,500 crayfish.',
      more: `The festival began in 1985, and the crayfish were there from the start. For a week in August the middle of town belongs to everybody, and it costs nothing to see what is on.

A crayfish party is a serious matter in Sweden. The crayfish are boiled with dill and eaten cold, with your fingers. You wear a bib and a small paper hat. Paper lanterns shaped like the moon hang over the table, and they smile. Between the crayfish there are songs, and with the songs there are small glasses. It gets less serious as it goes on.

The man on the horse is Karl X Gustav, who took this part of the world from Denmark in 1658. He has stood here since 1896. Nobody has ever passed him a crayfish.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Handelser-och-fenomen/Malmofestivalen-genom-tiderna.html',
    },
    station: {
      name: 'The long way to Copenhagen',
      icon: '🚞',
      fact: 'When the station got platforms under the ground in 2010, an artist gave them windows. Films ran along both walls, as if the platform were a train: deserts, coasts, cities, snow. There were about 1,200 of them, in random order, so that no journey came twice.',
      more: `The work is called Elsewhere, Annorstädes in Swedish, and was made by Tania Ruiz Gutiérrez. She filmed from trains, boats, buses and cars in many parts of the world. Forty-six pictures side by side made the windows.

So you could stand in Malmö and wait for the local train, and meanwhile pass a desert. It was a good place to be late.

The purple trains on the map are Pågatåg, which go to every corner of Skåne. The grey ones go over the bridge to Copenhagen. There is real water outside the window.`,
      source: 'https://publicartagencysweden.com/konst/elsewhere/',
    },
    mill: {
      name: 'A mill where the guns were',
      icon: '🌬️',
      fact: 'The hill under this windmill was made for cannons. It was part of the walls around the castle. By 1851 nobody wanted to shoot from it any more, but it was still the highest spot around and caught every wind. So they put a mill on it.',
      more: `It is a Dutch mill: only the cap on top turns, to meet the wind, and the rest stays where it is. On the cap sits a weather vane, a dragon of iron.

Skåne is flat and it blows, and there are fields all the way to the sea. There used to be around 1,400 windmills here. By the year 2000 about a hundred were left.

The last miller in this one was Lars Thorell. He ground flour until 1945. Then the city took over the mill, and it has had an easy life since.`,
      source: 'https://www.lansstyrelsen.se/skane/besoksmal/kulturmiljoer/slottsmollan-i-malmo.html',
    },
    pegasus: {
      name: 'Higher, please',
      icon: '🪽',
      fact: '[Carl Milles](milles) chose this spot himself for his man and his flying horse. When they were put up in 1950, the pillar was four metres high. That was too low to fly from. In 1961 they were lifted to ten metres, and now they have the sky to themselves.',
      more: `Pegasus is the winged horse of the old Greeks. He stands for poetry and for thoughts that go where they like. The young man is not riding him. He only touches the wing with the tip of one foot, and how the whole thing stays up there is a matter for engineers.

Walk around it and keep the trees out of the picture. Then there is nothing but two figures in bronze, and clouds.

Milles was one of the best-known sculptors in Sweden, and he liked to put people where there is no floor.`,
      source: 'https://sv.wikipedia.org/wiki/M%C3%A4nniskan_och_Pegasus',
    },
    castle: {
      name: 'Malmöhus and its guest',
      icon: '🏰',
      fact: 'A red castle with a moat, built for the kings of Denmark, who owned this side of the water too. Its best-known guest was the Earl of Bothwell, husband of Mary, Queen of Scots. He came in velvet, was given a large vaulted room, and could not leave.',
      more: `Bothwell had fled from Scotland by ship in 1567, and was stopped on the coast of Norway without the right papers. They took him to Bergen. As luck would have it, a woman lived there whom he had once promised to marry. She went to court.

He was sent on to King Frederik II, who saw at once what he had: something to trade with. Scotland wanted the earl back, again and again, to put him on trial. The king hoped to get Orkney and Shetland for him, and always said no.

By 1573 it was clear that Mary would never be queen again, and nobody would give anything for her husband any more. He was moved to a much harder prison, Dragsholm in Denmark, and died there in 1578.

In the 1800s the castle was a real prison. Since 1937 it has been a museum, and everybody can leave.`,
      source: 'https://maryqueenofscots.net/?p=735',
    },
  },
  secrets: {
    shower: {
      name: 'The shower that was turned down',
      icon: '⛲',
      difficulty: 'easy',
      clue: 'On the wide square in the south some children are standing in water.',
      fact: 'The fountain with the children was a gift to the city in 1915. It was called the Shower, and had a strong, high jet. People protested: think of the poor children! So the water was turned down, and the name was changed to Children Playing.',
      more: `The children are made of bronze. They had not complained.

The sculptor was Anders Jönsson. A merchant who sold paint, Eugén Wingård, had been in business for 25 years and bought the fountain for the city to celebrate. For some decades it was gone altogether. It came back in the 1990s.

Five newer fountains on the square have a trick of their own. In winter, when water would freeze, they have been lit with fire instead.`,
      source: 'https://planteringsforeningen.se/wp-content/uploads/2019/12/Rundvandring-med-MFPF-2019-compressed.pdf',
    },
    band: {
      name: 'The drummer who was too big',
      icon: '🐘',
      difficulty: 'easy',
      clue: 'On the street between the two big squares a band is marching, and never gets there.',
      fact: 'Everybody in Malmö knows the five musicians of bronze on Södergatan, the Optimists\' Orchestra. There should have been one more: a drummer on an elephant. He was thought to be too big for the street. He had to wait for 35 years.',
      more: `The sculptor was Yngve Lundell, and the band has been marching since 1985: a drum major in front, and four behind who do their best.

Lundell did not live to see the elephant. It was made after his death, and in April 2020 it was unveiled in Folkets Park, a walk to the south. There is more room there.

So the drummer is about a kilometre and a half behind the others. They are optimists. They think he will catch up.`,
      source: 'https://sv.wikipedia.org/wiki/Optimistorkestern',
    },
    capital: {
      name: 'The winter Malmö ruled Sweden',
      icon: '👑',
      difficulty: 'medium',
      clue: 'By the big square a king is counting his soldiers. He did it every day.',
      fact: 'From November 1806 Sweden was ruled from Malmö, a town of about 5,000 people. [King Gustav IV Adolf](gustav4) wanted to be near the war against Napoleon. Every day he inspected the guard on the square, dressed like a king who had been dead for 88 years.',
      more: `The dead king was [Charles XII](karl12), the great warrior, and the king of 1806 admired him a good deal. The likeness ended with the coat.

The court and the diplomats had to come too. They complained: of the weather, which was wet, of the food, and of the evenings, when there was nothing to do.

In May 1807 the king left, and Malmö was a small town again. He never came back. In 1809 he lost his crown, and Sweden lost Finland.

He had lived in the large house on the north side of the square, with the Queen and three children. He liked Skåne. He could not stand Stockholm.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Handelser-och-fenomen/Sveriges-huvudstad-1806-1807.html',
    },
    savoy: {
      name: 'Murder and mashed potatoes',
      icon: '🥔',
      difficulty: 'medium',
      clue: 'The hotel across the water from the station. Somebody is giving a speech after dinner.',
      fact: 'In a famous crime novel a rich man gets up to speak after dinner at the Savoy in Malmö, and is shot in front of a dozen witnesses. In Swedish the book is called "Police, police, mashed potatoes!" That is what a three-year-old shouts at two policemen.',
      more: `In English it is called Murder at the Savoy, which is easier to explain in a bookshop. It is from 1970, by Maj Sjöwall and Per Wahlöö, who wrote ten books about Inspector Martin Beck. Nearly every gloomy policeman on television since then is a relative of his.

None of it happened, except in the book. The hotel is real. Lenin stopped here in 1917, on his way home to start a revolution, and had a smörgåsbord first.

The witnesses agree on very little. That part is true everywhere.`,
      source: 'https://en.wikipedia.org/wiki/Murder_at_the_Savoy',
    },
    palm: {
      name: 'The tailor with a limp',
      icon: '🧵',
      difficulty: 'medium',
      clue: 'In a street in the east somebody has climbed up on a chair and is talking.',
      fact: 'On 6 November 1881 a tailor, August Palm, gave the first socialist speech in Sweden, in a hotel here in Malmö. Palm had a limp. Somebody asked him if his ideas did not limp too. Certainly, he said, and so do I, but both of us get along.',
      more: `The title was: What do the social democrats want? He had learnt his trade in Denmark and Germany, and picked up the ideas on the way. Germany threw him out for them.

The two who asked about the limp thought they were being funny. He travelled around and talked wherever he could, and in 1886 one of his speeches gave him three months in prison.

In 1889 there was a party, and Palm was one of those who founded it. In the next century it governed Sweden for decades at a time. So a good deal of the country was cut out by a tailor in Malmö.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Personer/August-Palm.html',
    },
    bones: {
      name: 'The bone-setter who failed on baths',
      icon: '🦴',
      difficulty: 'hidden',
      clue: 'People go into a house by Stora Nygatan on crutches. Watch how they come out.',
      fact: 'Elna Hansson could mend bones, and people came from far away. She was taken to court for it. So she sat the exam for barber-surgeons, and failed it twice. In 1876 she asked the King for leave to go on, and 5,105 people signed. One may suppose that they could walk.',
      more: `She came to Malmö in 1834, and had learnt the craft from her mother. In time she had a small hospital of her own, in a house here by Stora Nygatan. Doctors did not like it. The insurance companies did: a certificate from her was good enough for them.

The exam was largely about baths: what goes into them, and how warm the water should be. She got that wrong, and the next year she got it wrong again. The King said no as well. She went on all the same.

The family decided that her granddaughter should have the right papers. In 1892 Hedda Andersson became the second woman doctor in Sweden. Nobody could say anything about that.`,
      source: 'https://www.skbl.se/en/article/ElnaHansson0',
    },
    plot: {
      name: 'The night the ships did not come',
      icon: '🏮',
      difficulty: 'medium',
      clue: 'By the water in the north-east some people are waiting with a lantern, and hope nobody sees it.',
      fact: 'In February 1658 Malmö went from Denmark to Sweden, and nobody asked the people who lived there. At Christmas some of them had a plan to open the town to a Danish fleet. They waited. The ships had lost their way and run aground on an island.',
      more: `The island is Saltholm, out in the [Sound](oresund). It is as flat as a plate, and hard to see at night even today.

The plan was found out. The leader, Bartholomeus Mikkelsen, who owned a lime works, was executed together with three others. They were not traitors in their own eyes: they had been Danes all their lives, until ten months before.

The border has stayed in the water since. Today people cross it to go to work, and the two old enemies mostly argue about how to pronounce things.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Stadens-historia/Malmo-blir-svenskt.html',
    },
    museum: {
      name: 'The museum that was closed for guests',
      icon: '🚌',
      difficulty: 'hidden',
      clue: 'On the road to the castle there is a white bus with a red cross on it.',
      fact: 'In April 1945 white buses brought people from the Nazi camps to Malmö. There were more than there were beds. So the director of the museum in the castle closed it and let them in. They slept on folding beds, among the paintings.',
      more: `He was Ernst Fischer. He and his staff shut the doors on 27 April, and the first guests came two days later. Some had survived both Auschwitz and Ravensbrück. They had been given a bath and new clothes, and he stood in the door and received them. All the staff came to help, whatever their work had been.

The buses were painted white with red crosses, so that nobody would shoot at them from the air. Some were hit all the same.

In October the museum opened again with its usual things. One of the white buses has been kept, and the museum has it.`,
      source: 'https://malmo.se/Uppleva-och-gora/Konst-och-museer/Malmo-museum/Utstallningar/Aktuella-utstallningar/Valkommen-till-Sverige/De-Vita-bussarna/Livsoden/Ernst-Fischer.html',
    },
    shed: {
      name: 'The house that was not built',
      icon: '🏡',
      difficulty: 'hidden',
      clue: 'Behind the castle there is a garden, and in it a very small house where you can get coffee.',
      fact: 'Some people in Malmö wanted to make a garden for everybody behind the castle. But it was not allowed to build there. Then a retired railwayman gave them his own little cottage. That was not building. It was moving. They have sold coffee in it ever since.',
      more: `The railwayman was Ragnar Nilsson, and the year was 1994. His cottage came from an allotment, one of those small gardens outside town where Swedes grow potatoes and drink coffee.

The garden around it opened in 1998. It is large, about 12,000 square metres, and organic. There are around 60 plots that members look after themselves.

The mill next door looks as if it had been put there to go with it, but the mill was first, by almost 150 years.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Platser-och-byggnader/Parker-strander-och-naturomraden/Slottstradgarden.html',
    },
  },
})

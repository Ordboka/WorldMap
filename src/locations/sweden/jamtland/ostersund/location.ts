import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Östersund',
  kind: 'area',
  tagline: 'A town and an island with a frozen lake between them. In March that makes it one big playground.',
  coords: [63.18, 14.7],
  sights: {
    church: {
      name: 'Frösö church',
      icon: '⛪',
      fact: 'In 1984 the floor of this church was opened, and right where the altar stands there was the stump of a birch. Around its roots lay the bones of at least seven bears and seven elk (moose, to Americans). The birch was there before the church was.',
      more: `The bones were put there around the year 1000. There were piglets as well, and a squirrel. Scientists think that people held feasts here for the old gods, and left something for them by the tree. The island is named after one of those gods: Frö, or [Frey](frey), who looked after the harvest.

It used to be said that the animals were hung in the branches. A newer look at the bones says no: they were laid on the ground, and mostly the heads.

The birch was felled some time around 1060, about when people here became Christian. Later a church was built of stone, with the altar on the very spot. Perhaps so that everybody could find the way.`,
      source: 'https://publicera.kb.se/csa/article/download/571/544/550',
      at: [-12.9, 0.55, 1.75], size: [1.7, 1.1],
    },
    weave: {
      name: 'Jamtli, and the bundle in the shed',
      icon: '🐎',
      fact: 'In 1910 an artist on a bicycle found a dirty bundle in a church shed. The governor’s wife washed it in her bathtub, and out came about 150 animals, nearly all of them running to the left. They are around a thousand years old.',
      more: `The bundle came from Överhogdal, a village in the forests to the south. The artist was Paul Jonze, and the lady with the bathtub was Ellen Widén. It is one of the best kept pictures there is from the end of the Viking Age, woven in wool on linen: horses, elk, ships, houses, and more than 300 people.

Some pieces were missing. One was found under the stairs of a pulpit. Workmen had used another to polish a lamp. And a girl of five had a third one as a blanket for her doll.

Nobody knows for certain what all of them are running to. Some say it is the end of the world, others that it is the good news of Christianity. They hang in a dim room at Jamtli, the county museum, which also has a whole village of old houses outdoors.`,
      source: 'https://meer.com/en/42819-the-overhogdal-tapestries',
      at: [7.75, -4.45, 1.45], size: [1.3, 0.8],
    },
    stadium: {
      name: 'Last winter’s snow',
      icon: '🎯',
      fact: 'Biathletes need snow in November, and in November there may be none. So Östersund makes a mountain of it in winter, tucks it in under a blanket of sawdust, and lets it sleep through the summer. In autumn it is spread out again.',
      more: `Biathlon is skiing and shooting, and this is the national stadium for it. It lies two kilometres from the main square, at the edge of the forest, and in the evening its floodlights shine over the whole town.

One spring the heap was 47,000 cubic metres, enough for a track of five kilometres on the first of November. Snow is a better keeper than you would think. Sawdust shuts out the sun by day, and as it dries it cools what is under it. Usually less than a third of a heap like this melts.

So the first races of a winter are often skied on the winter before.`,
      source: 'https://news.cision.com/se/ostersunds-kommun/r/ostersund-har-sakrat-snon-till-nasta-skidsasong--internationella-landslag-redan-inbokade-pa-camp-sodergren,c560751',
      at: [13.0, -4.3, 1.1], size: [2.3, 1.8],
    },
    ice: {
      name: 'Medvinden, the street on the lake',
      icon: '⛸️',
      fact: 'When the ice on [Storsjön](storsjon) is thick enough, a track is ploughed from the harbour and far out along [Frösön](froson), up to 15 kilometres, for skates, skis and kick sledges. It is called Medvinden, “the tailwind”. In one direction that is true.',
      more: `By the harbour the ice becomes a park, with deckchairs, a snow castle and a hole for people who like to bathe in one. The first winter that the track was ploughed, 5,000 people used it. The next winter it was 15,000.

A kick sledge is a chair on two long runners. One person sits, the other stands behind and kicks. It is how you take your grandmother to the shop. Or how she takes you.

Further west even the cars go out on the ice, between the islands. The road is opened when the ice is more than 20 centimetres thick. When the lights flash it is closed, and it is never a good idea to park.`,
      source: 'https://visitostersund.se/en/medvinden-skiis-and-skates/',
      at: [4.1, 4.4, 0.9], size: [1.6, 2.4],
    },
  },
  secrets: {
    swans: {
      name: 'Eleven swans',
      icon: '🩰',
      difficulty: 'easy',
      clue: 'On the square in town the football team is training. Those are not football shorts.',
      fact: 'In 2015 the football players of Östersund danced Swan Lake at the theatre on the main square, coach and all. The idea was that somebody who has dared to do that will dare anything on a football pitch. Two years later they won the Swedish Cup.',
      more: `The club did something of the kind every year: an art exhibition, a book, a play. Joining in was part of the contract. “You have to overcome some inner demons”, said the coach, Graham Potter, who danced a solo himself.

When he came, the team played in the fourth division. The theatre was sold out. After the cup they went on to play in Europe, where some of their opponents had more money and not one of them had been a swan.`,
      source: 'https://archive.trainingground.guru/articles/why-culture-is-key-for-graham-potter-and-östersunds',
    },
    president: {
      name: 'The other head of state',
      icon: '🎈',
      difficulty: 'medium',
      clue: 'Sweden has a king. A blue, white and green flag at the town hall suggests that not everybody here has been told.',
      fact: 'In the 1960s Jämtland was to be merged with the county next door. It answered by declaring itself a republic, with a flag and a president, usually somebody from show business. It is meant, said one of them, 51 per cent in jest and 49 in earnest.',
      more: `The merger never came. The republic stayed, inside the Kingdom of Sweden, and nobody has asked it to leave. The blue in the flag is the sky, the white is the snow on the mountains, the green is the forest. The national day is 12 March.

Once a year, at midnight, the president speaks to the people on the main square, at the festival Storsjöyran. He or she is expected to be rude about Stockholm and kind about everybody else, and to make an entrance. Ewert Ljusberg, president for more than thirty years, once came on an elephant of seven tonnes, and once in a hot air balloon that landed on a roof.`,
      source: 'https://en.wikipedia.org/wiki/Republic_of_Jamtland',
    },
    powder: {
      name: 'Dry, safe and close to home',
      icon: '💥',
      difficulty: 'medium',
      clue: 'The church on the island has a tower that is far too short, and another one that keeps its distance. Ask the bells why they moved out.',
      fact: 'In the 1670s the army kept its gunpowder in the tower of Frösö church. In 1677 it blew up. The tower was patched for seventy years and never got over it. In 1754 the bells were given a tower of their own, of wood, at a sensible distance.',
      more: `Ringing a bell of a ton and a half shakes a tower, and this one had cracks. What is left of it is now the porch.

The new one was made by Pehr Olofsson from Oviken, across the lake, who built many like it: twelve great posts, a roof like an onion, all of it in shingles and tar, and a golden cock on top.

The big bell has been ringing since the 1300s. It is called Birgitta’s bell, because [Saint Birgitta](birgitta) may have heard it when she passed here on her way to Trondheim, in 1339.`,
      source: 'https://www.svenskakyrkan.se/frososunnenordero/klockstapeln-vid-froso-kyrka',
    },
    flowers: {
      name: 'The kind side of a critic',
      icon: '🎹',
      difficulty: 'hidden',
      clue: 'Below the church stands a dark timber house with a view. Whoever lives there has a very sharp pen, and one other instrument.',
      fact: 'Wilhelm Peterson-Berger was one of the most feared music critics in Sweden. A singer once punched him. Then he went home to [Frösön](froson) and wrote the gentlest piano music in the country, “Frösöblomster”: flowers from Frösön.',
      more: `He first came in the summer of 1889, by steamer over the lake, and fell completely in love with the place. In 1914 his own house was ready: Sommarhagen, a fortress of logs outside and full of light inside, with a music room five and a half metres high.

He wrote more than 3,000 reviews and articles, and was taken to court for some. Not all of it was wit. In the 1920s he also wrote with hatred about Jews, and that belongs to the story too.

What people remember is the flowers. Many Swedes who ever had piano lessons have played one. The money for his gravestone, up at the church, came in small coins from choir singers all over the country.`,
      source: 'https://swedishmusicalheritage.com/composers/peterson-berger-wilhelm/',
    },
  },
})

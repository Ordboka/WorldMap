import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Jämtland',
  kind: 'area',
  tagline: 'A big lake with something in it, a lot of forest, and a train that is in no hurry.',
  coords: [62.968, 14.948],
  secrets: {
    monster: {
      name: 'The protected monster',
      icon: '🐉',
      difficulty: 'easy',
      clue: 'Something in the big lake in the middle has more humps than a fish ought to have. It also has a lawyer, or had.',
      fact: 'Something lives in [Lake Storsjön](storsjon), people say. In 1986 the county put it under legal protection, with its nest and its eggs. In 2002 somebody asked for permission to take an egg. The county looked into it, and said no.',
      more: `The case went to court, and from there to the ombudsman, who watches over Swedish officials. In 2005 he found that you cannot protect a species that science has not found yet. So today you may take as many eggs as you like. First you have to find them.

The monster was first written about in 1635. It had been tied to the bottom of the lake with a spell, the story goes, and would stay there until somebody could read the [rune stone](stone) on the island of [Frösön](froson).

In 1894 a company was founded to catch it. [King Oscar II](oscar2) put in some money, and a huge trap was made. It is in the county museum in Östersund, and it was meant to be baited with a piglet. Nothing ever bit.`,
      source: 'https://lagen.nu/avg/jo/1636-2004',
    },
    berries: {
      name: 'Back in two days',
      icon: '🫐',
      difficulty: 'medium',
      clue: 'In the forest in the south a small train has stopped where there is no station. Somebody has a bucket.',
      fact: 'The Inlandsbanan runs through nearly 1,300 kilometres of forest, one small train at a time. A host on board says passengers have asked: “Can you stop, we want to pick the berries. Come and pick me up in two days.”',
      more: `The line was built between 1908 and 1937, through the empty middle of the country. One reason was war: the main line to the north ran closer to the coast, where an enemy could cut it. The enemy never came. In summer the passengers do.

It stops for lunch at restaurants beside the track, and now and then so that everybody can take a picture of a lake, or for reindeer on the line. Some hosts have been known to get off and pick wild strawberries, or to let the whole train go for a swim.

In Sveg it passes a brown bear 13 metres tall, made of wood and 570,000 nails. The other bears around here are smaller, and harder to photograph.`,
      source: 'https://uk.style.yahoo.com/strawberry-picking-stops-arctic-circle-153700813.html',
    },
    runner: {
      name: 'Timed with the alarm clock',
      icon: '⏰',
      difficulty: 'hidden',
      clue: 'In the forest in the south-east there is a straight path, and an alarm clock on a tree stump. Nobody is asleep.',
      fact: 'In 1936 a farmer near Kälarne measured 750 metres of forest path, and timed his son there and back with the alarm clock. It looked promising. In the summer of 1942 the son, Gunder Hägg, broke ten world records in under three months.',
      more: `A boy from the next village, Henry Jonsson, had become a famous runner and got a good job in the city out of it. If Henry could, why not Gunder? He was 17, and he ran the 1,500 metres in 4 minutes and 45 seconds, by the clock from the bedside.

Later he trained by running through deep snow. He thought little of stopwatches and diets, and said that he liked running better than anything, except playing his accordion.

His ten records in 1942 went from 1,500 to 5,000 metres. He was the first to run 5,000 metres in less than 14 minutes. In America they called him Gunder the Wonder. In 1945 he ran a mile in 4 minutes and 1.4 seconds, and nobody ran it faster for nearly nine years.`,
      source: 'https://www.bringbackthemile.com/news/detail/a_tribute_to_the_career_of_gunder_haegg',
    },
  },
  sights: {
    deadfall: {
      name: 'Döda fallet, the Dead Fall',
      icon: '🪨',
      fact: 'This was one of the great waterfalls of Sweden, 35 metres high. In 1796 people dug a small canal around it, for floating timber. One night in June the river took the canal instead. In four hours a whole lake was gone, and the waterfall was dry.',
      more: `The fall broke the logs that were floated down to the sawmills. So the farmers hired a merchant, Magnus Huss, to lead the water around it through a ridge of sand. It was a very wet spring, and sand is not a good thing to build a river with.

A wave 25 metres high went down the valley. As far as anybody knows, nobody was killed that night: the houses stood higher up. But fields, mills and boats were gone, and there were salmon hanging in the trees. Where the lake had been there was mud, and today there is a small town.

Huss is known as Vildhussen, Wild Huss. The people who had lost their fishing went to court, and the last judgment came in 1975, after 179 years. You can walk on the smooth rocks of the waterfall today, in dry shoes.`,
      source: 'https://en.wikipedia.org/wiki/D%C3%B6da_fallet',
    },
    pavilion: {
      name: 'The Thai pavilion',
      icon: '🛕',
      fact: 'In 1897 King Chulalongkorn of Siam, now Thailand, drove down this forest road to see how Swedes floated timber. A hundred years later he got a royal pavilion here. There was 20 metres of mud below, but monks had already blessed the spot. So it stayed.',
      more: `The king had come to Sweden for the big exhibition in Stockholm. He was interested in timber, because Siam had a lot of it too, and his host King Oscar told him to go north. The road he took was later named after him. News of it reached Thailand, and people began to come and look.

By the time the mud was found, the monks who had been flown in were gone again. Nobody could move the spot after that, so the foundation was made 30 metres deep instead. The pavilion has 24 white columns and a golden spire, and it was opened on 19 July 1998, 101 years to the day after the visit.

Every year on that day people from all over Sweden bring flowers, and there is Thai food and dancing among the birches.`,
      source: 'https://atlasobscura.com/places/king-chulalongkorn-memorial',
    },
  },
  topics: {
    stone: {
      name: 'The Frösö stone',
      when: 'Rune stone, about 1030–1050',
      text: 'The northernmost rune stone in Sweden. A man called Austmaðr put it up to say that he had built a bridge and made Jämtland Christian. A long snake winds around it, and that is where the story of the monster comes from. Experts can read all of it. So far the lake has stayed calm.',
      source: 'https://en.wikipedia.org/wiki/Fr%C3%B6s%C3%B6_Runestone',
    },
    storsjon: {
      name: 'Lake Storsjön',
      text: '“The great lake”, the fifth largest in Sweden, in the middle of Jämtland. Östersund lies on its shore and the island of Frösön right opposite. It is up to 74 metres deep, which leaves room for a monster.',
      source: 'https://en.wikipedia.org/wiki/Storsj%C3%B6n',
      coords: [63.19, 14.3],
      across: 130,
      area: true,
    },
    froson: {
      name: 'Frösön',
      text: 'The largest island in Lake Storsjön. A part of Östersund lies on it. It is named after Frey, the old Norse god of the harvest, and has the northernmost rune stone in the world.',
      source: 'https://en.wikipedia.org/wiki/Fr%C3%B6s%C3%B6n',
      coords: [63.192, 14.48],
      across: 60,
    },
  },
})

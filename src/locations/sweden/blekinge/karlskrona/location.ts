import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Karlskrona',
  kind: 'city',
  tagline: 'A capital for the navy, on an island where the sea stays open. It is January, there is a little snow on the roofs, and a king stands on the largest square in the north.',
  coords: [56.156, 15.574],
  was: ['sweden/blekinge#ropewalk', 'sweden/blekinge#rosenbom'],
  sights: {
    farmer: {
      name: 'The farmer who said no',
      at: [0.1, -2.7, 0.7],
      icon: '🌾',
      fact: 'In 1679 this was a farm. The king came to look, and liked what he saw: deep water, islands all around and hardly any ice. The farmer, Vittus Andersson, did not want to sell. So he was put in prison, his island was taken, and a city was built on it.',
      more: `Sweden’s navy used to spend the winter near Stockholm, frozen in, with its enemies on the other side of the [Baltic](baltic). [Karl XI](karl11) wanted a harbour further south, and he wanted it at once. The city is named after him: Karl’s crown.

It was meant to impress. The streets were drawn with a ruler. On top of the island they left room for a square to match the ones in France and Italy, and [Nicodemus Tessin](tessin), who drew the royal palace in Stockholm, drew both of its churches. Within a hundred years it was the third largest town in the country.

A legend says that Vittus cursed the island before they locked him up, and that this is why it burnt so badly in 1790.

The king got a statue in the middle of the square. Vittus had to wait until 2012. His is smaller. It is only a hat, in bronze.`,
      source: 'https://sv.wikipedia.org/wiki/Tross%C3%B6',
    },
    ropewalk: {
      name: 'The long way to a rope',
      icon: '🪢',
      fact: 'A sailing navy needs rope, and a rope cannot be longer than the place where it is twisted. So this workshop is 300 metres long. The ropemakers walked through it forwards and backwards. It is from 1692, and is Sweden’s longest wooden building.',
      more: `A rope starts as hemp, a plant. The hemp was spun to yarn, the yarn twisted to strands and the strands laid to a rope. In 1726 there were 75 people working here, and on some days 250 men from the navy came to help.

A big sailing warship was a hungry customer. HMS Victory, the British one, needed 50 kilometres of rope.

The last piece was made here on 30 December 1960. The building is still there, on the island of Lindholmen, and now and then somebody shows visitors how it was done.`,
      source: 'https://en.wikipedia.org/wiki/Ropewalk_(Karlskrona)',
    },
    crane: {
      name: 'Ninety-six men and a mast',
      at: [-6.1, 1.6, 0.85],
      icon: '🏗️',
      fact: 'This tower is a crane. It is from 1803, 42 metres high, and it put the masts into the navy’s ships. The engine was men: up to 96 of them, walking round and round inside. The arm on top could not turn, so the ship had to come to it.',
      more: `On each capstan, a big wooden drum, there were twelve bars, and at each bar two men. They leaned on them and walked. A mast for a large warship was a whole pine tree, or several put together, and had to come down through a hole in the deck without making a new one.

The head of the crane is wood under copper, and the tower below it is six floors of brick. Jonas Lidströmer drew it. The shipyard was the place for ideas like that. Round the corner is a dock with five fingers, where the fleet was to be kept dry and under a roof, like cars in a garage.

The navy stopped using sails, but not the crane. It worked until 1960. All of the machinery is still in there, and nobody has had to walk since.`,
      source: 'https://www.lansstyrelsen.se/blekinge/besoksmal/kulturmiljoer/gamla-mastkranen.html',
    },
    giants: {
      name: 'Heroes without a ship',
      at: [7.15, -1.95, 0.7],
      icon: '🗿',
      fact: 'In the naval museum stand thirteen giants of wood. They are figureheads: each one stood at the front of a warship and looked dangerous. The big ships were named after virtues, such as Prudence and Audacity. Then ships became steel, and nobody needed a hero in front.',
      more: `Most of them were carved in pine by Johan Törnström, sculptor to the navy. In the 1780s [King Gustav III](gustav3) ordered twenty new ships in three years, and all of them needed a face. Some weigh several tonnes. The largest ships got men and the smaller ones, the frigates, got women. That was the rule.

Prudence is a hero with a cut-off head in his hand. That is not everybody’s idea of prudence.

The navy ships of today are still built in Karlskrona. They are grey and full of corners, so that a radar will hardly see them. Nobody is allowed to stand in front, looking golden.`,
      source: 'https://www.marinmuseum.se/en/visit/exhibitions/the-figurehead-hall',
    },
  },
  secrets: {
    rosenbom: {
      name: 'Lift my hat yourself',
      icon: '🎩',
      difficulty: 'easy',
      clue: 'Outside the red church of the navy stands somebody who never puts his hand out. He would like you to do it.',
      fact: 'Rosenbom is a beggar made of wood. His board asks you to lift his hat and drop in a coin, and it goes to people who need it. In a famous old children’s book the bronze king of Karlskrona stamps through the night after [Nils](nils), a very small boy. Guess where he hides.',
      more: `He has stood outside the Admiralty Church at least since the late 1700s. This one is a copy from 1956. The old one has moved into the church, where it is warmer.

The king is [Karl XI](karl11), who founded the city. In [Selma Lagerlöf](selma)’s book the boy has been rude to his statue, which climbs down and comes after him with a stick. Rosenbom puts the boy under his hat, keeps a straight face and sends the king to look in the shipyard.

The king is not a man to go alone. Rosenbom has to come along, with the boy on his head, and the two old gentlemen get so interested in ships that they forget what they came for. When the sun comes up, both of them are gone.`,
      source: 'https://standardebooks.org/ebooks/selma-lagerlof/the-wonderful-adventures-of-nils/velma-swanston-howard/text/karlskrona',
    },
    tunnel: {
      name: 'What train?',
      icon: '🚂',
      difficulty: 'medium',
      clue: 'By the old clock tower a cup of coffee is shaking on its table. The ground is hiding something.',
      fact: 'There is a railway under Karlskrona. It runs from the station to the naval yard, through a tunnel below the great square and another one below this clock tower. [King Oscar II](oscar2) opened it in 1889. The last train went in 1990.',
      more: `Before that, everything heavy for the shipyard had to come by boat, or by horse through the middle of the town. A tunnel was quicker, and nobody saw what was in the wagons.

The one under the square is 225 metres long. Right above it lies the market, with vegetables and a statue of the king.

The clock tower is from 1699. It told the shipyard when to start, and when it could go home. For a town that lived by it, it was the most important clock there was.`,
      source: 'https://www.waymarking.com/waymarks/WM15QC5_Jrnvgstunnel_Karlskrona_Sweden',
    },
    harbour: {
      name: 'Something for the garden',
      icon: '🌴',
      difficulty: 'hidden',
      clue: 'Far out, where the enemy was supposed to come, there is a fortress with a round harbour. Somebody has just come home with a present.',
      fact: 'Kungsholmen has guarded the way in to Karlskrona since 1680, and has never been in a battle. It has a round harbour behind a wall, and a garden. Sailors in the navy brought plants home from the other side of the world, and they grow here still.',
      more: `The gate of the harbour was shut every night until the 1890s. Whoever came late had to stay outside.

It must have been the calmest post in the navy. The fortress was finished in 1788, after more than a hundred years of building, and then the men waited. There was time to dig. In the 1870s they made a proper park, and the habit of bringing something for it has not stopped.

The mildest corner of Sweden helps. A palm in January would still like a scarf.`,
      source: 'https://www.naturkartan.se/en/ark56/kungsholms-fort',
    },
  },
})

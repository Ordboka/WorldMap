import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Malmö',
  kind: 'city',
  tagline: 'Sweden’s third city, flat, windy and full of bicycles. From the beach you can see Denmark.',
  coords: [55.6, 13.03],
  sights: {
    bridge: {
      name: 'The Öresund Bridge',
      icon: '🌉',
      fact: 'Sixteen kilometres to Denmark, with cars on top and trains below. After eight of them the bridge lands on an island made for it, and dives into a tunnel. A bridge all the way would have been in the way of the planes to Copenhagen, and of ships.',
      more: `The tunnel is four kilometres long, and so is the island. There was an island called Saltholm, “salt island”, next to it already. So the new one was named Peberholm: “pepper island”.

Nobody may live there, and hardly anybody may visit. It was left bare on purpose, to see what would come by itself. Seeds arrived with the wind and the birds. In 2007 biologists counted 454 kinds of plants. Rare green toads are thought to have swum over from Saltholm. Hares came across the ice. One kind of spider seems to have taken the train.

The bridge opened on 1 July 2000. The tallest towers stand 204 metres above the sea.`,
      source: 'https://en.wikipedia.org/wiki/Peberholm',
    },
    kallis: {
      name: 'The bath house that moved',
      icon: '🧖',
      fact: 'A bath house on poles in the sea, with hot saunas and cold stairs: men on one side, women on the other, all year round. It was built in the harbour in 1867. In 1898 it was in the way there, so the whole house moved here, to the beach.',
      more: `It was the idea of a man who made walking sticks. Four years later, at Christmas 1902, a hurricane smashed the bath house. A shipowner helped to pay for it to be built again, on the same spot.

Officially it is Ribersborgs kallbadhus. Older people say Kallbadhuset, younger ones say Kallis, from “kall”, which is cold. The beach is Ribban. People in Malmö are fond of their city but not of long words.

Swimsuits stay at home. In 1914, when Malmö held a great exhibition, there were swimming races and water polo here too. History does not say what they wore.`,
      source: 'https://sv.wikipedia.org/wiki/Ribersborgs_kallbadhus',
    },
    trips: {
      name: 'No ridiculous car trips',
      icon: '🚲',
      fact: 'In 2003 nearly half of all car trips inside Malmö were shorter than five kilometres. The city did not ban them. It laughed at them. Whoever confessed to the most ridiculous car trip could win a bicycle.',
      more: `The campaign began in 2007 and was called just that: “No ridiculous car trips”. People in bright orange rode about the city and handed out covers for wet saddles. In front of big posters sat real cyclists, pedalling.

It helps that the city is flat, and that somebody has thought about the small things. At some red lights there is a rail to hold on to, so that nobody has to put a foot down. Counters by the road show how many bicycles have gone past.

Today about a quarter of all trips in Malmö are made by bicycle. The city would like it to be three out of ten by 2030.`,
      source: 'https://www.klimaaktivmobil.at/en/active2public-transport/practical-and-pilot-projects/no-ridiculous-car-trips-campaign-in-malmoe',
    },
    rain: {
      name: 'A park that may get wet',
      icon: '🌧️',
      fact: 'On 31 August 2014 Malmö got as much rain in six hours as in two normal summer months. More than two thousand buildings were damaged. Since then the city has built parks that lie a little too low, on purpose: when it pours, the lawn is a pond.',
      more: `It was the worst cloudburst in the history of the city, and it got a name, like a hurricane: Arvid.

One part of town did better than the others. In Augustenborg the cellars had been flooded often, so around the year 2000 the rain was brought up into the daylight. It runs in six kilometres of open channels, past front doors and through ten ponds, and some of it stays up on the roofs, where plants have been laid out to drink it.

On dry days nobody notices that the park is a bath. It looks like a park where somebody has sat down in the middle.`,
      source: 'https://malmo.se/Aktuellt/Artiklar-Malmo-stad/2024-08-27-Tio-ar-efter-skyfallet-Arvid.html',
    },
    griffin: {
      name: 'The head that came in a letter',
      icon: '🦅',
      fact: 'The red griffin all over Malmö came by letter. King Erik of Pomerania signed it on Gotland on 23 April 1437, and gave the city the beast from his own family arms, with a gold crown and ostrich feathers. It was to be used for ever. So far it has been.',
      more: `These are the oldest city arms in Sweden, although Malmö was Danish at the time. When Skåne needed arms of its own in 1660, it borrowed the griffin from Malmö.

The letter still exists. It is a sheet of parchment with the arms painted on it, and it lies in the archive of the city. A seal once hung from it by a cord of red and white silk. The cord is still there. The seal has fallen off.

A whole griffin is an eagle in front and a lion behind, and can live both in the air and on the ground. Malmö got only the head. It has managed very well with that.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Malmo-stadsvapen.html',
    },
    gravel: {
      name: 'A heap of gravel',
      icon: '🐟',
      fact: 'Malmö means “the heap of gravel”. In the 1200s people settled on a sandbank here, without even a harbour. But small boats could land on the sand, and every autumn the sea outside was full of herring.',
      more: `The herring was caught from 15 August to 29 September, and for those weeks thousands of people had work on the shore. Fish goes bad quickly, so merchants came over from the German towns with salt and barrels. They brought beer and wine as well, for afterwards.

The name is older than the town, and came from a village a little further inland. In 1275 Malmö was called a town for the first time. The Germans had a name of their own for it: Elbogen, the elbow.

So it was the herring that paid for the first houses. There is no herring on the city arms. It got a griffin instead, which nobody had ever caught.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Stadens-historia/Stadens-ursprung.html',
    },
  },
  secrets: {
    fowl: {
      name: 'Three who can read a calendar',
      icon: '🪿',
      difficulty: 'easy',
      clue: 'South of the houses a table has been laid out of doors. Three guests have come who were meant to be dinner.',
      fact: 'On 10 November people in Skåne eat goose. They blame Saint Martin. He did not want to be a bishop, so he hid in a goose shed, and the geese gave him away. They have been paying for it ever since.',
      more: `It is the evening before Saint Martin’s Day. There is a simpler reason too: in late autumn the geese are at their fattest.

First comes the black soup. It is made with the blood of the goose, with cloves, cognac and strong wine, and is said to taste of gingerbread. Guests who ask what is in it may be told afterwards.

Once the goose was eaten in other parts of Sweden as well. Now it belongs to Skåne most of all.`,
      source: 'https://www.nordiskamuseet.se/en/traditions-celebrations/martensgas/',
    },
    letter: {
      name: 'One letter more',
      icon: '🔤',
      difficulty: 'easy',
      clue: 'Near the middle of the city there is a sign with a word on it. Somebody from here thinks it is misspelt.',
      fact: 'In the rest of Sweden a bicycle is “cykeln”. In Malmö it is “cykelen”, and a key is “nyckelen”. Triangeln, in the middle of town, is “Triangelen”. The signs leave the extra e out. The people do not.',
      more: `The r sits far back in the mouth, and a plain vowel seldom gets through a word without turning into two. Both are left over from the time when Malmö was Danish. Afterwards Swedish was brought in, for writing and for church. Nobody could do much about the r.

In the 1980s a newspaper here made a slogan of it, spelt the way it sounds: “Haur du sitt Malme haur du sitt varden”. If you have seen Malmö, you have seen the world.

People in Malmö do not think this is an exaggeration.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Handelser-och-fenomen/Malmoitiskan.html',
    },
    magnets: {
      name: 'Magnetic coffee',
      icon: '☕',
      difficulty: 'medium',
      clue: 'In the east of the city stands a chimney that can spell. The coffee below it was once given a very strange treatment.',
      fact: 'In 1904 a coffee roaster in Malmö began to sell “magnetised coffee”. A wagon full of sacks was driven in between enormous magnets. The firm took out a Swedish patent, and customers were invited to come and taste how much better it had become.',
      more: `Malmö Kaffekompani had its roastery by Värnhemstorget, where ten tonnes of coffee could be roasted in a day. The chimney had the name of the coffee on it, in big letters: SOLO.

Coffee was thought to get better the longer it was stored. The firm had now found out why, it said: it was the pull of the Earth, which is a magnet too. With bigger magnets one could be finished by lunch.

The smell lay heavily over the square. The neighbours are said to have been delighted, with or without magnets.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Handelser-och-fenomen/Nar-kaffet-kom-till-Malmo.html',
    },
    sleigh: {
      name: 'To Denmark by sleigh',
      icon: '🛷',
      difficulty: 'hidden',
      clue: 'Out at sea, north of the harbour, two people sit in an open boat. One of them would rather wait for the ice.',
      fact: 'Before there was a bridge, people crossed to Denmark in an open boat. It was slow and rather unpleasant. But some winters the whole Sound froze, and on Christmas Eve 1794 a man from Malmö simply went over by sleigh.',
      more: `We know it from Ludvig B. Falkman, who wrote about his father. The father went to Copenhagen only every second or third year, and one can see why.

From 1522 the crossing had been in the hands of eight sworn men in each of the two cities. In 1819 came the first steamer. People were so afraid of its smoke and fire that it was not let into the harbour, and the passengers had to be rowed ashore after all.

The last regular boat, a hydrofoil, stopped in the autumn of 2000, a few months after the bridge had opened. By then somebody had probably been sailing here for a thousand years.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Malmos-historia/Handelser-och-fenomen/Farjetrafik.html',
    },
    court: {
      name: 'A pitch made of shoes',
      icon: '👟',
      difficulty: 'medium',
      clue: 'Between tall blocks of flats in the south-east there is a small football pitch. The ground has played before.',
      fact: 'Zlatan Ibrahimović learnt to play football in this yard in Rosengård. In 2007, when he was a star, he gave it a new pitch, made of old sports shoes. At the gate it says: “Here is my heart. Here is my history. Here is my game. Take it further.”',
      more: `[Zlatan](zlatan), as everybody calls him, grew up among these blocks as the child of parents from Bosnia and Croatia. There was a yard, there were bigger boys, and whoever wanted to keep the ball had to do something with it that nobody expected.

The pitch is small, for five against five, and it is lit after dark. At the edge his footprint is pressed into a star in the ground. Most who come here put a foot in it. It is too big for nearly all of them, so far.`,
      source: 'https://en.wikipedia.org/wiki/Zlatan_Court',
    },
  },
  topics: {
    falafel: {
      name: 'Falafel',
      when: 'What Malmö eats',
      text: 'Balls of ground chickpeas and herbs, fried and rolled up in flat bread with salad and sauce. People who had left Lebanon and Israel brought it here in the 1980s. It was cheap, times were hard, and Malmö fell in love with it. Everybody knows where the best one is, and no two agree.',
      source: 'https://www.thelocal.com/20181025/introducing-malm-lunch-exploring-swedens-international-food-capital',
    },
    zlatan: {
      name: 'Zlatan Ibrahimović',
      when: 'Footballer, born 1981',
      text: 'He began in small clubs in Malmö and went on to the biggest ones in Europe. He is tall, and scored with kicks that look more like taekwondo, which he had also learnt. The best known came in 2012, against England: a bicycle kick from more than 30 metres away.',
      source: 'https://en.wikipedia.org/wiki/Zlatan_Ibrahimovi%C4%87',
    },
  },
})

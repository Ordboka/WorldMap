import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västra Hamnen',
  kind: 'area',
  tagline: 'The Western Harbour of Malmö. First it was sea, then a shipyard, then for a very short time a car factory. Now people live here, and the wind has been asked to go round.',
  coords: [55.6145, 12.9835],
  was: ['sweden/skane/malmo#crane'],
  sights: {
    torso: {
      name: 'A landing on the tower',
      icon: '🪂',
      fact: 'Early one morning in August 2006 a man jumped from a helicopter over Malmö and landed on the roof of Turning Torso, 190 metres up. He took off his parachute, put on another one, and jumped again. The first he left up there, as a souvenir.',
      more: `It was about five o'clock, and nobody had been asked. Down on the ground a motorbike was waiting, and after the motorbike a fast rubber boat. A few minutes later he was out of Sweden and on his way to Denmark.

The man was Felix Baumgartner from Austria. He had studied the tower for days and waited for the wind to drop, which takes patience in Malmö. The building was guarded round the clock. That did not help. The owner reported him to the police.

Six years later he jumped again, from a balloon in the stratosphere, and a large part of the world watched. He died in 2025, when he was flying a paraglider in Italy.`,
      source: 'https://www.dagbladet.no/nyheter/landet-pa-skyskraper---basehoppet-videre/66243616',
    },
    bo01: {
      name: 'Houses that stand in the way',
      icon: '🌬️',
      fact: 'It blows here. So when a new quarter was built for the housing fair of 2001, the tallest houses were put in a row along the sea. The wind goes up and over. Behind them the houses are small, and the lanes bend, so that any wind that gets in gets lost.',
      more: `The quarter is called Bo01: "bo" means to live somewhere, and 01 is the year. The plan was drawn by Klas Tham. Seen from above it looks as if somebody had knocked the table after laying out the blocks. That is on purpose. A straight street is a fine road for the wind.

What you get for it is little squares in the sun where you can sit with your coffee, a stone's throw from the open sea.

Many architects took part, and each got a small piece, so hardly any two houses are alike. One of them was Ralph Erskine, who came to Sweden from England and stayed.`,
      source: 'https://malmo.se/Stadsutveckling/Sa-utvecklar-vi-staden/Arkitektur/Mer-malmoitisk-arkitektur/Bo01.html',
    },
    steps: {
      name: 'The platform they called Titanic',
      icon: '🏊',
      fact: 'The new promenade was made for looking at the sea. Malmö took one look and jumped in. A viewing platform became a diving tower and was nicknamed Titanic. The neighbours were less happy, so in 2005 the city built a proper bathing place further along.',
      more: `The city did not fight it. It cleared away dangerous stones on the bottom instead.

There was no beach, and nobody missed one. Broad concrete steps go down to wooden decks at the edge of the water, and there are ladders to get up again. The water is deep straight away.

The bathing place further north is called Scaniabadet, and it was full at once. The old spots are still in use too. On a warm evening there are people all along the edge, and out there you can see Denmark and the whole of the bridge.`,
      source: 'https://sv.wikipedia.org/wiki/V%C3%A4stra_hamnen,_Malm%C3%B6',
    },
    skate: {
      name: 'From ships to skateboards',
      icon: '🛹',
      fact: 'Ships used to slide into the water from the slipway here. The yard closed, and a slope of concrete was left over. Skateboarders know what to do with concrete. They helped to draw the new park, and then they helped to build it.',
      more: `"Stapelbädd" is Swedish for the bed a ship lies on while it is being built, and the park is called Stapelbäddsparken. The city made it together with Bryggeriet, a skateboarding club. It was finished in 2005 and opened the year after. The city calls it the largest outdoor skatepark in northern Europe.

Bryggeriet also runs an upper secondary school, where skateboarding is on the timetable next to maths. The school and the park turned twenty in the same year, 2026, and had their party together.

Part of the old slipway is still here. There are vegetables growing on it.`,
      source: 'https://malmo.se/Aktuellt/Artiklar-Malmo-stad/2026-09-10-20-ar-av-skateboardkultur-firas-i-Stapelbaddsparken.html',
    },
    submarine: {
      name: 'A picture of the aircraft carrier',
      icon: '📸',
      fact: 'HSwMS Gotland, a submarine built at the Kockums yard, is so quiet that the US Navy hired it in 2005, crew and all, to practise against. In one exercise it slipped past every guard, took pictures of the aircraft carrier Ronald Reagan, and left again.',
      more: `In the exercise the carrier had then been sunk, together with the guards it had around it.

The secret is the Stirling engine. It was invented by a Scottish minister in 1816, and it is very quiet, because nothing explodes in it. It does not need air from above either, so the submarine can stay down about twice as long as the ones before it.

Kockums delivered its first submarine in 1914, and no other Swedish yard builds them. In this basin there was a lift for them from the 1980s: a cradle between two jetties, which went down into eleven metres of water with the submarine on it. You can still see where it was.`,
      source: 'https://en.wikipedia.org/wiki/HSwMS_Gotland_(Gtd)',
    },
    bunker: {
      name: 'A shelter for the managers',
      icon: '🚀',
      fact: 'This is not a rocket. It is an air-raid shelter, 18 metres of concrete with a pointed hat, so that a bomb would slide off. There was room for about a hundred people: managers, clerks and engineers. Several thousand others worked at the yard.',
      more: `The workers called it "Toppen", the Top, and they may not have meant the shape.

A German engineer, Leo Winkel, took out a patent on such towers in 1934. Germany got 98 of them. This one is the only one in Scandinavia. Nobody knows quite when it was built, but probably just before the Second World War. It had to go up instead of down: the harbour stands on filled-in ground, and a cellar would have been full of water.

It was probably never used. Creepers have grown over it, and in autumn it turns red.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Kulturarv-Malmo/Platser-och-byggnader/Skyddstorn.html',
    },
    sculpture: {
      name: 'Turning Torso',
      icon: '🌀',
      fact: 'A tower with 147 flats, 190 metres tall, that turns 90 degrees on its way up. It began as a marble sculpture of a twisting body. In 1999 the head of a housing association saw it in a brochure, and went to ask the sculptor for one to live in.',
      more: `The sculptor was Santiago Calatrava from Spain, who is an architect and an engineer as well. The sculpture is called Twisting Torso: white cubes stacked round a spine, each turned a little further than the one below. The tower does exactly the same with nine blocks of five storeys. Every floor has five sides, and the top one looks out a quarter of a turn away from the ground floor.

The brochure was not even about houses. Calatrava had entered the competition for the bridge to Denmark, and it was meant to show what else he could do. Somebody else got the bridge.

It opened in August 2005, where ships had been built until not long before. For 17 years it was the tallest building in the Nordic countries. People in Malmö mostly use it to find the way home.`,
      source: 'https://en.wikipedia.org/wiki/Turning_Torso',
    },
  },
  secrets: {
    boxes: {
      name: 'One flat for you, one for a bird',
      icon: '🐦',
      difficulty: 'medium',
      clue: 'Look in the yards behind the sea front. Some of the homes there are very small.',
      fact: 'Anybody who built in Bo01 got a list of 35 good things for a courtyard, and had to do at least ten. Number one: a nesting box for every flat. There were also boxes for bats, a restaurant for butterflies, and a place for frogs to spend the winter.',
      more: `Fifty kinds of Swedish wild flowers was another. So was a yard with food for birds all the year round, and one with never more than five trees of the same kind. The builders chose for themselves, which is why the yards turned out so different.

And did it work? Between 2002 and 2005 somebody went round and counted. Twelve kinds of birds were nesting here. Of all the boxes for bats, one had been taken.

The birds have not been asked about the rent.`,
      source: 'https://www.tcpa.org.uk/wp-content/uploads/2021/11/EP6_FINAL.pdf',
    },
    saab: {
      name: 'The factory that made 209 cars',
      icon: '🚗',
      difficulty: 'medium',
      clue: 'An old car from Sweden is parked as if it still worked here.',
      fact: 'When the shipyard closed, the new jobs were to come from cars. Saab opened a shining new factory here in 1989, and that year 209 cars rolled out. In 1991 it closed again. The next things to be shown in the hall were at a trade fair.',
      more: `The cars were Saab 900s. At first there was no assembly line at all: small teams built a whole car together, which was thought to be the future.

Then General Motors bought half of Saab, had a look at the figures, and put in an assembly line. It did not help.

The fair moved in, and stayed until it got a new hall of its own. Most of the old one was pulled down around 2010, and now there are houses here. The large park in the north, Scaniaparken, was laid out for the factory as well. That part lasted.`,
      source: 'https://sv.wikipedia.org/wiki/Saab-fabriken_i_Malm%C3%B6',
    },
    heat: {
      name: 'The summer in the cellar',
      icon: '🌡️',
      difficulty: 'hidden',
      clue: 'In the big park there are two small lids in the grass. One is red and one is blue.',
      fact: 'Under Västra Hamnen they keep last summer. Warm water is sent down into the limestone when the sun shines, and fetched up again when it snows. In the next wells they keep the winter, for cooling in July. A heat pump does the work, and the wind runs the pump.',
      more: `There are ten wells, some for warm water and some for cold. The limestone is full of water already, and it holds on to whatever temperature you give it.

Bo01 was to get as much energy from sun, wind, ground and sea as it used in a year. A big wind turbine was put up in the harbour, and the blocks of flats got 1,400 square metres of solar collectors.

It nearly went to plan. The first houses used more than they were supposed to. The ones that were built later did better.`,
      source: 'https://nl.urbangreenbluegrids.com/projects/bo01-city-of-tomorrow-malmo-sweden/',
    },
    whale: {
      name: 'A week with a blue whale',
      icon: '🐋',
      difficulty: 'easy',
      clue: 'The oldest dry dock in Malmö is the right size for a ship. Or for something else.',
      fact: 'A dry dock is for mending ships. But for one week in January 1932 there was a blue whale in this one. It had been washed ashore, and the people of Malmö came down to the harbour to look at the largest animal there is.',
      more: `The dock is called Lilla Dockan, the Little Dock. It is from 1857, the oldest in the city, with walls of stone in steps, so that you could get at a ship from all sides. That turned out to be a good way to see a whale too.

Most of those who came can never have seen one before. A blue whale is not something you run into in the [Sound](oresund), which is narrow and not deep.

The city means to keep the dock, now that houses are going up around it.`,
      source: 'https://malmo.se/Stadsutveckling/Det-har-ar-pa-gang-i-Malmo/Gamla-Dockan.html',
    },
    cow: {
      name: 'The Cow and the Calf',
      icon: '🪨',
      difficulty: 'hidden',
      clue: 'A puddle that will not dry up, on a large empty piece of ground.',
      fact: 'Two big stones once stood in the sea off Malmö: the Cow and the Calf. Boys who wanted to count as men had to swim past both, out to the breakwater, which was called the Money Box. In the 1850s the harbour grew, and it swallowed them. They must be down here somewhere.',
      more: `All of Västra Hamnen was made by people. They began to fill in the sea in the 1770s. The shipyard needed more and more room, and went on filling until long after the Second World War.

So nearly everything you see here stands on what used to be water: the tower, the houses, the park and the old shipyard. If you had come in 1750, you would have needed a boat.

Nobody swims to the Money Box now. But young people in Malmö still prove things to each other in the water, a few hundred metres to the west.`,
      source: 'https://malmo.se/Uppleva-och-gora/Arkitektur-och-kulturarv/Kulturarv-Malmo/Platser-och-byggnader/Vastra-hamnen.html',
    },
    crane: {
      name: 'The tears of Malmö',
      icon: '🏗️',
      difficulty: 'medium',
      clue: 'In the north, near the water, the ground is empty. A man on a bench is looking up at something that is no longer there.',
      fact: 'For 28 years one of the largest cranes in the world stood here, 140 metres tall. It built some 75 ships. Then the shipyard was gone, and a yard in Korea bought it for one dollar. There they call it “the tears of Malmö”, for people wept when it left.',
      more: `The crane was finished in 1974 for the Kockums shipyard. It ran on rails 710 metres long and could lift 1,500 tonnes, and most of what it lifted became oil tankers. You could see it from all over the city.

Orders stopped coming. The last ships were built in the 1980s, and the last thing the crane did here, in 1997, was to lift parts of the bridge to Denmark. A yard in Copenhagen had bought it, but went bankrupt before it could be fetched. In 2002 it was taken apart and shipped to Ulsan.

There it was painted red and went to work again. One dollar was a price for show, of course. Taking it down and sailing it round the world cost a good deal more.`,
      source: 'https://sv.wikipedia.org/wiki/Kockumskranen',
    },
  },
})

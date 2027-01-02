import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Haga & Linné',
  kind: 'area',
  tagline: 'A suburb that had to promise to burn, a fort that never fired, and a forest full of seals. Trams to all of it.',
  coords: [57.6895, 11.9478], // a few steps from the museum in Slottsskogen: the whale stands there on the map of the city
  sights: {
    kronan: {
      name: 'The crown with standing room',
      icon: '👑',
      fact: 'Skansen Kronan was built in the 1680s with walls seven metres thick and 23 guns, and nobody ever attacked it. So people talk about the crown on the roof instead. The first one held twelve people. The one up there now has room for fourteen.',
      more: `The fort was drawn by Erik Dahlbergh, who fortified half of Sweden. It was meant to stop the Danes, who used to come this way. They stopped coming. The guns were never fired in anger.

The first crown went up in 1697, of wood with gilded copper on it. After forty years it was worn out, and the fort had to make do with a plain one of wood. In 1899 it got a proper crown again, of gilded copper, made at a workshop in the town. We do not know who counts the people in a crown, or how. But both times somebody did.

In between, the fort has been a prison, and a home for families who had nowhere else to live. In 1806 a storm took the whole roof. That is still the most violent thing that has happened to it.`,
      source: 'https://sv.wikipedia.org/wiki/Skansen_Kronan',
    },
    brunn: {
      name: 'Five continents in the bath',
      icon: '⛲',
      fact: 'Järntorget means the Iron Square: here Sweden’s iron was weighed before it went to sea. On the fountain sit five women of bronze, one for each continent. Above them a ship sails on five jets of water, which are the five oceans.',
      more: `Iron came from works far inland, was weighed on the great scales by the harbour and went out into the world. The scales moved here in the 1780s and gave the square its name. They were in use for more than a hundred years.

The fountain came in 1927. Tore Strindberg made it, and round the edge he put the stamps of thirty ironworks that had sent their bars this way. If you bought iron in those days, the stamp told you how good it was. A bit like a label in a coat.

Nowadays nearly everything that passes through the square is a tram. They go round the continents day and night, and the ladies have stopped looking up.`,
      source: 'https://sv.wikipedia.org/wiki/J%C3%A4rntorgsbrunnen',
    },
    haga: {
      name: 'The suburb that had to burn',
      icon: '🔥',
      fact: 'Haga was the city’s first suburb, from 1648, and it lay just outside the walls. So there was one condition: if an enemy came, the houses had to go, or he could hide behind them. In 1676 war came, and the town kept its word.',
      more: `The people who lived out here were dockers, sailors and craftsmen who could not afford a house inside the walls. They built in wood, low and cheap, and knew why. Guns on the walls needed a clear view.

After the war they built Haga again, in the same place, and after that it grew until it was one of the most crowded parts of the city. In 1920 about 14,000 people lived here.

The second time, nobody had declared war. In the 1960s and 70s the houses were to be pulled down for something more modern, and people moved into the empty ones to stop it. About half of the buildings disappeared. The rest have been done up, and there is a queue for the cafés.`,
      source: 'https://sv.wikipedia.org/wiki/Haga,_G%C3%B6teborg',
    },
    governors: {
      name: 'A floor that does not count',
      icon: '🏠',
      fact: 'In Haga stand houses that you find almost nowhere else: a ground floor of stone, and two of wood on top. For fear of fire the law allowed only two floors of wood. So in the 1870s somebody put a stone house underneath, and that was legal.',
      more: `The city was growing fast, and its workers needed homes that they could pay for. Wood was cheap, but it burns. The governor, whose title is landshövding, spoke up for this neat way round the rule, and in 1875 it was approved. The houses have been called landshövdingehus ever since, governor’s houses, although no governor would have dreamt of living in one.

Whole districts were built like that, around big green courtyards. Haga got its share, and has kept more of them than most.

Today it is known for something else that is built in layers. The cinnamon buns here, Hagabullar, are as big as a plate. A child can hide its whole face behind one, and most of them try.`,
      source: 'https://goteborgsstadsmuseum.se/en/landshovdingehus-150-years/',
    },
    draken: {
      name: 'The cinema that sold its seats',
      icon: '🐉',
      fact: 'In 1995 Draken, the Dragon, was going to close. Then you could buy a seat in it for a thousand kronor, with your name on. There were 713 seats, and 713 people bought one. [Ingmar Bergman](bergman), who made rather a lot of films himself, was one of them.',
      more: `Draken opened by Järntorget in 1956. The dragon is not a Chinese one: it is the head of a Viking ship, and the hall is a little like a ship too, with mahogany on the walls. There is a painted ship on the curtain.

In 1960 the screen was made more than twenty metres wide, for a new wonder called Cinerama. It needed three projectors running in step, showing a third of the picture each. It was splendid and hopelessly complicated, and did not last long.

The screen did, and so did the 713 seats. Every winter they are filled by the city’s film festival, which helped to save the place. It is the big event of January and February, when nobody in Göteborg has anything against sitting in the dark.`,
      source: 'https://sv.wikipedia.org/wiki/Draken_(biograf,_G%C3%B6teborg)',
    },
    library: {
      name: 'Keep your sleeves off the book',
      icon: '📚',
      fact: 'Haga’s library opened in 1897 and was free for everybody, which was new. So there was some advice: clean hands, no licking your fingers, no sleeves on the edge, no pointing at the pictures. And never leave a pencil in a book. It breaks its back.',
      more: `The Dickson family had grown rich on timber, and gave money for houses, and for books. The library was meant for workers and others with little to spend. The gift came with a rule: nobody was ever to pay, neither for reading nor for borrowing.

Swedes call it the first real public library in Scandinavia. Women had a reading room of their own on the ground floor. The librarian lived upstairs, up through the tower, and so did the caretaker.

It was the city’s main library for seventy years. Then the books moved to a bigger house. In 1972 young people took over the empty building and refused to leave until the police came. It is not known whether anybody had clean hands.`,
      source: 'https://sv.wikipedia.org/wiki/Dicksonska_folkbiblioteket',
    },
    seaman: {
      name: 'The woman by the sea',
      icon: '🕯️',
      fact: 'Sweden stayed out of the First World War, but its sailors did not get away. On this tower are the names of 690 of them, and of 98 ships. At the top, 62 metres above the sea, a woman of bronze looks out over the water. People call her the sailor’s wife.',
      more: `The ships carried cargo, as they had always done. There were mines in the sea, and submarines, and neither asked what flag you had.

The names are cut in plaques of granite, and each man stands under the ship he worked on. King Gustaf V unveiled the tower on 14 July 1933. There was no woman on it then, because a strike had delayed her. She was put in her place the next April, five metres tall, in her shawl. Ivar Johnsson made her.

Inside there are 192 steps. From up there you can see every ship that comes in.`,
      source: 'https://sv.wikipedia.org/wiki/Sj%C3%B6manstornet',
    },
    varvet: {
      name: 'A lap of the shipyards',
      icon: '🏃',
      fact: 'In Swedish, “varv” means both lap and shipyard. So when Göteborg got a half marathon past its old shipyards, the name was ready: Göteborgsvarvet. About 1,800 people entered the first one, in 1980. In 2014 more than 47,000 ran all the way.',
      more: `It starts and ends here in Slottsskogen, every May. In between are 21 kilometres and two bridges over the river. In 2009 it was the biggest half marathon in the world.

One of those who have run it is Ingemar Johansson, a local boy who became world champion in heavyweight boxing. That day he weighed 115 kilos, and it was 25 degrees in the shade. He finished.

Most people here have run it once, or know somebody who will tell you about it. It is best not to ask for their time. They will give it to you, with seconds.`,
      source: 'https://sv.wikipedia.org/wiki/G%C3%B6teborgsvarvet',
    },
    festival: {
      name: 'The festival without a sausage',
      icon: '🎸',
      fact: 'In August the park is a music festival, Way Out West. In 2012, the evening before it opened, it told everybody that there would be no meat this year. Not for the audience, and not for the stars. A newspaper gave away sausages outside the gate.',
      more: `Somebody had worked out what the festival did to the climate, and the biggest thing on the list was meat. So they took it away, for everybody, and said so so late that nobody had time to be angry before the music began.

They were angry anyway. In Sweden a sausage in a bun is nearly a human right. The local paper GT stood outside the entrance with free sausages and meatballs, and then the newspaper and the festival quarrelled on the internet for some time.

The festival has been without meat ever since. The music is as loud as before. The seals live just down the hill, and nobody has asked them.`,
      source: 'https://en.wikipedia.org/wiki/Way_Out_West_(festival)',
    },
  },
  secrets: {
    horse: {
      name: 'The tram that stopped for a wave',
      icon: '🐴',
      difficulty: 'easy',
      clue: 'All the trams here are in a hurry, except one. It goes on hay. Look in the green strip between the street and the moat.',
      fact: 'The first trams in Göteborg, in 1879, had a horse in front and no stops. You waved, and it stopped. Only not uphill, because then it might never have got going again. In the bends the driver got off and walked beside the horse.',
      more: `The line went from the middle of the city to the hill at Stigbergsliden, out to the west from here. Where it was steep, an extra horse stood waiting. It was hitched on while the tram was moving, and taken off again at the top.

Every driver had a bell, and some had a way of ringing it that was all their own. People indoors could hear who was coming, and had time to put on their hat.

In 1902 the electric trams took over and the horses were sold. The new ones are faster and can carry a good many more. But they have stops, and you will not get one to halt by waving. People still try, mostly just after the doors have closed.`,
      source: 'https://sv.wikipedia.org/wiki/G%C3%B6teborgs_sp%C3%A5rv%C3%A4g',
    },
    albert: {
      name: 'Two scrap dealers and no horse',
      icon: '🛒',
      difficulty: 'easy',
      clue: 'In a yard in Haga somebody has kept everything that others have thrown away. Two men live there. They do not agree about anything.',
      fact: 'Albert and Herbert were scrap dealers in Haga, father and son, and all Sweden knew them. They were on television, borrowed from the British Steptoe and Son. The clip-clop of their horse was made by a musician, on a pair of wooden blocks.',
      more: `In London the two had a yard in Shepherd’s Bush. The BBC’s scripts were translated, and the yard was moved to a wooden house at Skolgatan 15 in Haga. The quarrels needed no moving. A father who will not change and a son who wants to get away speak all languages.

The series began in 1974, when Haga really was falling down. In 1982 the two came back as the advent calendar, which is a serious matter: every child in Sweden watches one episode a day until Christmas.

The horse was called Herkules. The man who wrote the music also played his hooves, on temple blocks. It is a good job for somebody who likes animals but not hay.`,
      source: 'https://sv.wikipedia.org/wiki/Albert_och_Herbert',
    },
    plikta: {
      name: 'The playground called Forbidden',
      icon: '🚫',
      difficulty: 'easy',
      clue: 'In the corner of the park, near the museum, there is a blue whale that children are allowed to climb. Something else here was probably not allowed.',
      fact: 'The best-known playground in Göteborg is called Plikta. Nobody is quite sure why. The likely answer is an old word for a fine: signs are said to have stood here that made it an offence to play football, or even to step on the grass.',
      more: `“Plikt” was what you had to pay if you did it anyway. People are supposed to have named the lawn after the signs, and then the children came and did everything that was on them. They played football here early in the last century. The signs are gone. The football won.

Now it is a place for climbing, sliding and getting wet. Its great star is a whale of blue wood, fifteen metres long, and you may climb both on it and in it.

There is another blue whale a few minutes away, in the museum up the hill. That one is real, and there the rules are stricter.`,
      source: 'https://sv.wikipedia.org/wiki/Slottsskogen',
    },
    seal: {
      name: 'How to weigh a seal that will not',
      icon: '🦭',
      difficulty: 'medium',
      clue: 'In the pond at the far end of the park somebody has a fine, round shape and does not like to talk about it. Something is buzzing in the air above.',
      fact: 'It is not easy to get a seal onto the scales. So researchers in Göteborg flew a drone over the seals in this pond and taught a computer to guess the weight from a photograph. It is usually not more than three kilos wrong. It can also tell who is who.',
      more: `The point is the seals out at sea. If they are thin, something is wrong with the water or the fish, and it would be good to know early. But a wild seal leaves when anybody comes with scales, and the bigger it is, the less you want to argue.

The seals in Slottsskogen are weighed by their keepers, so here the computer could be told the right answer and learn from it. It followed a pup as it grew. A seal’s coat has a pattern of its own, like a fingerprint, and that is how the computer knows them from one another.

A harbour seal eats three to five kilos of fish a day. What it weighs after lunch is its own business.`,
      source: 'https://www.gu.se/en/news/drones-and-ai-new-tools-in-seal-research',
    },
    brook: {
      name: 'The Rat Brook under the smart street',
      icon: '🐀',
      difficulty: 'medium',
      clue: 'Linnégatan is the finest street in this part of town. Put your ear to the pavement half-way down, at the foot of the fortress hill. Something is running there.',
      fact: 'Under the fine houses in Linnégatan runs a brook. It was called Råttebäcken, the Rat Brook, and it was what you would expect. In 1878 the city decided to put it in a pipe and lay a boulevard on top. Today nobody gives it a thought, except the rats.',
      more: `Its proper name is Djupedalsbäcken, the Brook of the Deep Valley, and all this was a wet hollow with a ditch in it. The pipe was 1,300 feet long. When the lid was on, the city had the straightest street in the west, and named it after [Carl Linnaeus](linnaeus), who put every plant and animal in order and gave them names in Latin.

It was laid out to impress, with towers and bay windows along the sides and a riding path down the middle. In 1902 the first electric trams came rolling.

The brook was never asked to leave. It runs down there in the dark, under the trams, on its way to the river as before.`,
      source: 'https://sv.wikipedia.org/wiki/Linn%C3%A9gatan,_G%C3%B6teborg',
    },
    bath: {
      name: 'Clean in two classes',
      icon: '🛁',
      difficulty: 'medium',
      clue: 'The house with the tower in Södra Allégatan has always had something warm inside. It has one door for some people, and another round the corner.',
      fact: 'Hagabadet opened in 1876 to get the city clean. It was a gift for “neatness, soundness and health”. Dirt is the same for everybody, but the bath had two classes: a fine door towards the avenue, and a plain one at the back, towards Haga.',
      more: `In Haga people lived many to a room, and hot water was something you carried. So a rich man named Sven Renström had left money for a bath house and a laundry, and the money did what it was told.

The dirty water was no respecter of class and left by the same pipe.

In 1956 it closed, because by then people had bathrooms. The pool was a theatre and a club for some years. Since 1997 you can bathe here again. It is a spa now, and costs rather more, and the second class has gone. People come to get away from their bathrooms.`,
      source: 'https://sv.wikipedia.org/wiki/Hagabadet',
    },
    whale: {
      name: 'The whale that opens for elections',
      icon: '🐋',
      difficulty: 'medium',
      clue: 'In the yellow-brick museum by the park lives somebody very large who keeps his mouth shut. There is one sort of day when he does not.',
      fact: 'This is the only stuffed blue whale in the world. It came ashore in 1865, a young one of sixteen metres, and got hinges in its jaw and benches inside. It opens only on special days. One is election day: in Swedish, “val” means both whale and election.',
      more: `Malm of the museum bought the whale where it had stranded, south of the city. He had it cut up, and put the skin back together on a frame of wood. Then he put in benches and a red carpet, and lined it with blue cloth with gold stars, so that visitors could sit down in comfort.

For many years anybody could walk in. Then a couple was found in there, being fonder of each other than a museum can allow, and the mouth was shut.

It opens for the Christmas market too. But in an election year you can go and vote, and afterwards sit inside a whale and think about what you have done.`,
      source: 'https://sv.wikipedia.org/wiki/Malmska_valen',
    },
    vacuum: {
      name: 'The mountain that ate the rubbish',
      icon: '🗑️',
      difficulty: 'hidden',
      clue: 'Haga is remarkably tidy. Look at the foot of the hill, under the fortress, where there is a door in the rock. What goes in there does not go on wheels.',
      fact: 'When Haga was done up in the 1980s it got a vacuum cleaner. You dropped your bag down a hatch, and a few times a day it was all sucked off through pipes under the streets, into a cave in the hill below the fortress. It began in October 1985.',
      more: `The old streets were narrow and the new people did not want bin lorries under their windows. So the pipes were laid while everything was dug up anyway.

Three or four times a day the air began to pull. Inside the hill the rubbish was pressed together, and a lorry came for it about once a week, which was all that anybody saw of it.

So the fort with its walls of seven metres, which had been waiting for an enemy for three hundred years, had finally got something to do. It is not what Erik Dahlbergh had in mind.`,
      source: 'https://sv.wikipedia.org/wiki/Haga,_G%C3%B6teborg',
    },
  },
})

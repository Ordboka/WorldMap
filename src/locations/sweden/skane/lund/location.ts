import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Lund',
  kind: 'city',
  tagline: 'A thousand years old, and full of people who are twenty. Everybody cycles, and nobody is quite on time.',
  coords: [55.71, 13.22],
  was: ['sweden/skane#lund', 'sweden/skane#quarter', 'sweden/skane#finn'],
  sights: {
    lund: {
      name: 'The clock in Lund Cathedral',
      icon: '🕛',
      fact: 'Inside the cathedral stands a clock from about 1425. Twice a day two heralds lift their trumpets, a door opens, and three kings walk past Mary and bow. On top, two knights hit each other with swords, once for every hour. At noon they are busy.',
      more: `The clock shows the sun, the moon and the signs of the zodiac, as people understood them when the earth was still in the middle of everything. It is more than seven metres tall. The tune is an old one, “In dulci jubilo”, played by a small organ of its own.

By 1837 it was in such a bad state that it was taken down and put away. An architect and a clockmaker spent some 15 years finding the pieces and making the missing ones, and in 1923 it started again. The calendar runs until 2123. After that somebody will have to paint a new one.

The church is even older: the main altar was consecrated in 1145. And below it lives somebody else.`,
      source: 'https://en.wikipedia.org/wiki/Horologium_mirabile_Lundense',
    },
    carnival: {
      name: 'The Lund Carnival',
      icon: '🎪',
      fact: 'Every fourth year the students of Lund turn the city into a carnival, with floats, tents, songs and some half a million visitors. It began in 1849, when a few of them dressed up as a peasant wedding and paraded through town from one pub to the next.',
      more: `The next idea was a theme. The first, in 1863, was “The Sale of the Greek Throne”, because Greece was looking for a king just then. Since 1954 the name of the theme nearly always ends in “-al”, as in “carnival”.

At first they did it every year, then every other. In 1892 so much was drunk that the authorities stepped in, and the next carnival was cancelled. The one after that came four years later, and so has every one since.

Nearly all of it is planned, built, played and cleaned up by the students themselves. Then they go back to their books and are never heard of again, until they are doctors.`,
      source: 'https://www.lundagard.se/?p=133524',
    },
    maxiv: {
      name: 'MAX IV',
      icon: '💫',
      fact: 'In this ring, 528 metres round, electrons race at nearly the speed of light. In every bend they give off X-rays, and with those one can look into the very smallest parts of things. All that is needed is complete calm. It lies beside a motorway.',
      more: `Lorries on the E22 make the ground tremble. It is too little to notice, but too much for the beam. So the garden was given a job. The architects laid out hills and hollows all round the ring, just the right distance apart, and the waves in the ground lose their way among them.

On the hills grows a meadow, sown with hay from a nature reserve nearby. Sheep cut the grass, and they hardly shake at all.

The laboratory opened on 21 June 2016, at midsummer, the day with the most light. Scientists come from all over the world with something small in a box: a crystal, a battery, a bit of wood. There is a smaller ring too, 96 metres round, for softer light.`,
      source: 'https://www.snohetta.com/projects/max-iv-laboratory-landscape-2',
    },
    kulturen: {
      name: 'The houses that moved in',
      icon: '🏘️',
      fact: 'Kulturen is a museum of houses in the middle of town, with a church, a farm and a street. Many of them were built somewhere else. Georg Karlin had them taken apart all over the south of Sweden, and put up again in one garden, like a village of strangers.',
      more: `It opened on 7 September 1892, only a year after Skansen in Stockholm, which makes it the second oldest open-air museum there is. Karlin, the son of a clergyman, had begun small. The first thing that he and his friends collected, on Midsummer’s Day in 1882, was a silver cup for schnapps. Then the things got bigger.

The church of wood is from Bosebo in [Småland](smaland), and the long low farm is from Blekinge. The Burgher’s House came from Malmö in 1891. No town house had ever been moved to a museum before, and to be honest only parts of this one were: the rest was built to fit.

One of the houses is not a newcomer. The Nobleman’s House stood here all the time, and watched the others arrive.`,
      source: 'https://en.wikipedia.org/wiki/Kulturen',
    },
  },
  secrets: {
    quarter: {
      name: 'The academic quarter',
      icon: '⏰',
      difficulty: 'easy',
      clue: 'In front of the white university the bell has rung, and nobody is in a hurry.',
      fact: 'At Lund University, ten o’clock means a quarter past ten. Students once had no watches. When the cathedral struck the hour, they knew they had fifteen minutes to pack their things and get to class. Everybody has a watch now, and it still works like that.',
      more: `There is some logic to it. Classes end on the hour, so there is time to walk to the next one. For exams you have to be on time. For parties after six in the evening there is a double quarter, half an hour, which not everybody respects, so there is more time to talk before anything starts.

By the fountain in front of the university lies a small plaque. It marks “the meridian of the academic quarter”, the line on the map where it really is a quarter of an hour later. A society of student actors put it there in 1996. It is about 500 kilometres off.`,
      source: 'https://www.lusem.lu.se/article/academic-quarter-yes-no-sometimes',
    },
    finn: {
      name: 'The giant under the cathedral',
      icon: '🧌',
      difficulty: 'medium',
      clue: 'Beside the cathedral a stair goes down to where a lamp is burning. Somebody very large is holding on to a pillar down there.',
      fact: 'In the crypt of Lund Cathedral a man of stone has his arms around a pillar. He is Finn, they say, the giant who built the church. When the monk Lars found out his name, he lost his pay, tried to shake the whole cathedral down, and turned to stone.',
      more: `The price was high: Lars had to get him the sun and the moon to play with for his children, or else give him his own eyes. The only way out was to guess the giant’s name. Lars tried Gunnar, Philip and Magnus. Then he heard a mother singing to her child on a hill, and she sang that father Finn would soon be home.

At another pillar in the crypt is his wife with the child. The story was first written down in 1654. Scholars think that the man may really be Samson from the Bible, who also had a bad day with some pillars.

You may have met him before. The stave church at Heddal in Norway was built by a Finn as well, and Trondheim tells nearly the same story about its cathedral. He seems to have been busy, and never once got paid.`,
      source: 'https://kulturportallund.se/en/the-legend-of-finn-the-giant/',
    },
    milk: {
      name: 'Milk with four corners',
      icon: '🥛',
      difficulty: 'medium',
      clue: 'In the south there is a small factory where a cow is waiting outside. Somebody in there has a fever, and an idea.',
      fact: 'In 1944 Erik Wallenberg, an assistant in a laboratory in Lund, lay ill with a fever, they say, when he thought of it: take a tube of paper, press it flat one way at the bottom and the other way at the top. That is a carton, and it holds milk.',
      more: `The shape is called a tetrahedron, and so the firm was called Tetra Pak. The first machine went to the dairy in Lund in 1952, and filled small ones with cream.

One thing was hard: to close the tube without getting air inside. It is said that Elisabeth Rausing, whose husband Ruben owned the firm, had the answer in the kitchen. Do it as with sausages: fill the skin first, and then pinch it off right through the filling.

Niels Bohr, the physicist, came over from Copenhagen to look, and called it “a perfect practical application of a mathematical problem”. Hardly anybody outside the firm knew whose idea it was. Wallenberg was given a medal for it in 1991.`,
      source: 'https://en.wikipedia.org/wiki/Erik_Wallenberg',
    },
    heart: {
      name: 'The machine that was never returned',
      icon: '💓',
      difficulty: 'hidden',
      clue: 'Below the tall hospital two people have borrowed something from a shipyard, and are pointing it at somebody’s chest.',
      fact: 'In 1953 a doctor and a physicist in Lund borrowed a machine that finds cracks in ships by sending sound through the steel. They tried it on a heart instead, and saw it move. It had never been done. Hospitals all over the world do it every day now.',
      more: `The doctor was Inge Edler, who wanted to know what was wrong with a heart before anybody opened it. The physicist was Hellmuth Hertz. They got to keep the shipyard’s machine for one weekend, which was enough to see that it might work.

Then a large German company lent them a better one, for a year. It was never returned. On 29 October that year it drew the first picture of a beating heart, a wavy line on film, and it was still in use twelve years later.

In 1977 the two of them were given the Lasker Award, one of the finest prizes in medicine. Most people meet their invention before they are born: pictures of babies in the womb are made with sound as well.`,
      source: 'https://hekint.org/2017/01/27/echocardiogram-the-first-ultrasound-picture-of-the-moving-heart/',
    },
    tooth: {
      name: 'The king in your headphones',
      icon: '🦷',
      difficulty: 'medium',
      clue: 'Up by the brick laboratories three machines are in a terrible tangle. It would take a Viking to sort that out.',
      fact: 'Bluetooth, which lets things talk to each other without a cable, was developed at Ericsson in Lund in the 1990s. It is named after Harald Bluetooth, a Viking king who got the Danes to live as one people. The name was only meant to last until a better one came.',
      more: `Jaap Haartsen and Sven Mattisson worked on it from 1994. In 1997 Mattisson talked about a novel with a colleague from an American company: The Long Ships, by Frans G. Bengtsson, about Vikings from this part of the world in the time of King Harald. The colleague found the king’s rune stone in a book about Vikings. Somebody who had united people was just what they needed.

The better name never came. The sign on your phone is two [runes](runes) on top of each other: ᚼ and ᛒ, H and B.

As to the tooth, the usual guess is that it was dead, and dark. He has not been asked. One of the [trams](tram) in Lund is called after him too, Blåtand.`,
      source: 'https://en.wikipedia.org/wiki/Bluetooth',
    },
  },
  topics: {
    tram: {
      name: 'The green tram',
      when: 'Since December 2020',
      text: 'One line, nine stops, and grass between the rails nearly all the way. It takes a quarter of an hour from the station to the laboratories at the top. Lund had wanted a tram for more than a hundred years. All seven have names, and the first to arrive was Åsa-Hanna.',
      source: 'https://en.wikipedia.org/wiki/Lund_tramway',
    },
  },
})

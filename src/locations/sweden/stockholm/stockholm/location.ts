import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Stockholm',
  kind: 'city',
  tagline: 'Fourteen islands between a lake and the sea, one June evening when it will not get dark. A warship went out from here once. It came back 333 years later.',
  coords: [59.326, 18.07],
  sights: {
    cityhall: {
      name: 'The Blue Hall is red',
      icon: '👑',
      fact: 'This is the City Hall, with the three crowns of Sweden on top. Every December 1,300 people have the Nobel dinner in its Blue Hall. It is red. It was to be painted blue, until the architect saw the bricks and could not bring himself to do it. The name stayed.',
      more: `The architect was called Ragnar Östberg, and changing his mind was how he worked. The house was finished in 1923, after twelve years, with about eight million bricks. The tower is 106 metres high, and an organ with more than 10,000 pipes sits up in the walls of the hall.

The first Nobel dinner, in 1901, was a small affair in a hotel: 113 guests, all of them men. Now there are some 1,300, and about 210 waiters. From 1976 until the late 1990s the pudding was always ice cream, carried in on a grand parade. All of Sweden watched it on television, with something from the freezer.

After dinner they dance upstairs in the Golden Hall. That one really is gold.`,
      source: 'https://en.wikipedia.org/wiki/Stockholm_City_Hall',
    },
    stadium: {
      name: 'The slowest marathon in the world',
      icon: '🏃',
      fact: 'The marathon of the 1912 Olympics was run in terrible heat. Shizo Kanakuri from Japan stopped at a garden for orange juice, and did not come back. In 1967 he finished. His time was 54 years, 8 months, 6 days, 5 hours, 32 minutes and 20.3 seconds.',
      more: `At home it was no secret where he was. Kanakuri went on running in Japan, and took part in two more Olympic Games. But he had told nobody in Stockholm that he was leaving, because he was ashamed, and so the Swedes kept him on their list of missing persons for half a century.

Then a Swedish reporter found him in the south of Japan, where he was a teacher of geography. Swedish television asked whether he would like to finish his race. He came in March 1967, 75 years old, and jogged round the airport first, to warm up. He also went back to the garden, and had another orange juice.

“It was a long trip,” he said. “Along the way, I got married, had six children and ten grandchildren.”

The brick stadium from 1912 is still in use. Nobody has beaten his record, and by now it is hard to see who could.`,
      source: 'https://en.wikipedia.org/wiki/Shizo_Kanakuri',
    },
    // The queue and the poster of 1947: https://sv.wikipedia.org/wiki/Bostadsförmedlingen_i_Stockholm
    queue: {
      name: 'Number 894,592, please',
      icon: '🔑',
      fact: 'You cannot just rent a flat in Stockholm. You join the queue. On the last day of 2025 there were 894,592 people in it, and that year 20,861 homes were let. For one in the middle of town, people had waited 21 years on average.',
      more: `The queue is run by the city and began in 1947, when everybody wanted to live here and there was nowhere to live. At railway stations there were posters that said: “It is cold to walk about all night. Do not look for work in Stockholm.” People came anyway.

It is a fair system. It does not help to be rich, or to know somebody. It only helps to be old. Most of those who wait have a home already, and keep their place just in case, as others keep an umbrella.

Further out it goes faster: about fifteen years in the nearest suburbs, and nine for the whole region. So if you have just arrived, and like it here, the best time to join was some time ago.`,
      source: 'https://bostad.stockholm.se/globalassets/broschyrer/ab2025/bostadsformedlingens-arsberattelse_2025.pdf',
    },
    // The dates, and the vote around the city: https://en.wikipedia.org/wiki/Stockholm_congestion_tax
    toll: {
      name: 'The tax that people voted for',
      icon: '🚗',
      fact: 'In 2006 Stockholm tried something nobody wanted: cars had to pay to drive into town. Every fifth car trip disappeared. Before it began, fewer than 40 per cent were for it. After half a year they were asked again, and more than half said yes.',
      more: `The trial went on from January to the end of July. There are no barriers and nobody to pay: a camera sees who drives by, and the bill comes at the end of the month. In September the people of Stockholm voted to keep it. Many of the towns around voted no, and they were thanked for their opinion.

Since August 2007 it has been there for good, and the longer people lived with it, the better they liked it. By 2011 nearly 70 per cent were in favour.

One car in five does not sound like very much. It is the difference between a queue and a street.`,
      source: 'https://nyc.streetsblog.org/2017/11/28/congestion-pricing-was-unpopular-in-stockholm-until-people-saw-it-in-action',
    },
    // The new order, and what was said about it: https://www.thelocal.se/20161112/stockholm-transport-heads-defends-gender-equal-snow-clearing
    snow: {
      name: 'Pavements first',
      icon: '❄️',
      fact: 'Stockholm had decided to clear the snow in a new order: first pavements, cycle paths and buses, then the cars. More women walk, and more men drive. Then, on 9 November 2016, came 39 centimetres, the most on a November day since 1905.',
      more: `The buses stopped. Some drivers sat in their cars for up to ten hours, and a good many of them had time to think of somebody to blame. It was the feminists, some said.

The city answered that it was the snow. The new order had hardly been tried that day, and that was rather the problem: the pavements had not been cleared first either. “There is a lack of gender equal snow-clearing now,” said the one in charge.

The idea is simple enough. It is easier to drive a car through ten centimetres of snow than to push a pram through it.

The deepest snow ever measured here was 76 centimetres, in March 1909. The next day everybody went out to find their cars. There were not many cars in 1909, so it went quickly.`,
      source: 'https://www.thelocal.com/20161110/stockholm-just-set-a-new-snow-record',
    },
  },
  secrets: {
    rowers: {
      name: 'The sober and the polite',
      icon: '🚣',
      difficulty: 'easy',
      clue: 'Before there were ferries, there were these two. Listen for the language, out in the bay by the fairground.',
      fact: 'For centuries the taxis of Stockholm were rowing boats, and those who rowed them were women. They worked in pairs, and were feared for their tongues. In 1759 the city made a law: a rowing woman must be sober, and she must be polite.',
      more: `The law was needed, and it did not help much. The boat often went from mother to daughter, and so did the vocabulary. When the poet Bellman won an argument with one of them in 1763, people took notice.

They were written about already in the 1400s. On fourteen islands with few bridges, everybody had to cross the water some time, and it was not wise to complain about the price half way.

Visitors were impressed. “Good women who row like devils!” wrote Francisco de Miranda in 1787. He had come all the way from Venezuela and would later start a revolution there.

In 1848 a company began with boats that had paddle wheels, turned by hand, by women from Dalarna who had been taught to be polite. Then came steam. It hissed a little, but it never said anything about your hat.`,
      source: 'https://en.wikipedia.org/wiki/Rower_woman',
    },
    student: {
      name: 'Everybody has seen you in the bath',
      icon: '🎓',
      difficulty: 'easy',
      clue: 'There is a yellow school not far from the round library. People are standing outside with large pictures of somebody who will wish they had not.',
      fact: 'When school is over for good, in June, they all come running out in white caps. Family and friends wait outside, with a big photograph of them as a baby on a stick. Then they climb on a lorry, and drive around town making as much noise as they can.',
      more: `The lorry has birch leaves on its sides, balloons, and sheets with things written on them. Some of it is funny. The speed limit is 20 kilometres an hour, and the driver must be at least 21, which is to say somebody who has been through it.

Strictly speaking it is not allowed to ride on the back of a lorry. In 2006 it was forbidden, and at the same time an exception was made for this. There are limits to what one can forbid in June.

The old examination that the day is named after was done away with in 1968. The running out of the door was kept. So were the cap, the songs and the photograph.`,
      source: 'https://sv.wikipedia.org/wiki/Studentflak',
    },
    // The times of the test: https://www.uu.se/en/students/news/archive/2022-03-02-test-of-swedens-outdoor-warning-system
    siren: {
      name: 'Hoarse Fredrik',
      icon: '📢',
      difficulty: 'medium',
      clue: 'On a roof a little north of the King’s Garden there is something with four mouths. It clears its throat four times a year.',
      fact: 'Four times a year, at three in the afternoon on the first Monday of the month, sirens howl over all of Sweden. Visitors look for shelter. Everybody else looks at the clock. It is only a test, and the siren is called Hesa Fredrik: “Hoarse Fredrik”.',
      more: `The months are March, June, September and December. If you hear it at any other time, it is meant seriously: go inside, shut the windows and turn on the radio.

Fredrik was probably a man. Oscar Fredrik Rydqvist wrote in a Stockholm newspaper, and it is said that he was just as hoarse as the sirens on the day they were tried out in 1931. But nobody is quite sure. In March that year one went off by mistake, on the roof of a school on Söder, and it was the caretaker who was heard calling it Hesa Fredrik while he tried to make it stop.

On 9 July 2017 it went off over Stockholm again, with no message, and no “all clear” afterwards. That was a mistake too. He is over ninety, and one has to make allowances.`,
      source: 'https://sv.wikipedia.org/wiki/Hesa_Fredrik',
    },
    pigeon: {
      name: 'One stop, please',
      icon: '🐦',
      difficulty: 'medium',
      clue: 'Somebody on a platform in the south of town has no ticket, and no pockets to keep one in.',
      fact: 'The pigeons of Stockholm take the metro. In the south of town a flock waited calmly on the platform, got on, rode one stop to the shopping centre and got off for lunch. Drivers have seen pigeons do this since the 1990s, and not one passenger had complained.',
      more: `The metro company explained it to a newspaper in 2011. One pigeon had probably got on by mistake. “Then, when it saw where it ended up, it thought: this was a great idea.” The others followed.

They travel from Farsta strand to Farsta centrum, where there are many cafés. They go later in the day, and so they avoid the rush hour. They behave well on board and do not make much of a mess, which is more than one can say of everybody on a Friday night.

They are not often seen on the train home. The company believes that they fly. It is not known whether this is because of the view, or because they have eaten too much to stand in a crowd.`,
      source: 'https://www.thelocal.se/20111110/37278',
    },
    // The dead: https://en.wikipedia.org/wiki/1853_Stockholm_cholera_outbreak. The pipes and the children: https://stockholmskallan.stockholm.se/contentfiles/UTB/Direktpress/kranvatten_Viv_2012_29.pdf
    cholera: {
      name: 'The water from the well',
      icon: '🚰',
      difficulty: 'hidden',
      clue: 'In a yard on Söder people are fetching water. Look at what stands beside the well.',
      fact: 'In the middle of the 1800s Stockholm was one of the unhealthiest cities in Europe. In 1834 cholera killed some 3,000 people here, and in 1853 about as many again. It came with the water. In 1861 the first clean water ran through pipes.',
      more: `There were few wells, and they were dirty. Many people took their water from the shore, where the privies of the city emptied into it. Nobody could tell them why they fell ill, for it was not known what caused the disease. It came back almost every year until 1894, with fewer dead each time.

The waterworks stood at Skanstull, by the bay south of Söder. It began with 30 kilometres of pipes under the streets. Between 1850 and 1890 the number of children who died fell by about 60 per cent.

Nobody puts up a statue of a water pipe. But in this town you can hold a glass under any tap and drink, and not think about it at all.`,
      source: 'https://sv.wikipedia.org/wiki/Stockholms_Stads_vattenledningsverk',
    },
  },
})

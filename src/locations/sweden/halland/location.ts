import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Halland',
  kind: 'area',
  tagline: 'A long strip of sand in the west, where Sweden goes to the beach. The wind comes too.',
  coords: [57.118, 12.908],
  secrets: {
    lost: {
      name: 'Lost on the beach',
      icon: '🛟',
      difficulty: 'easy',
      clue: 'On the fullest beach of the south coast stands a tower that leans. Somebody down there is looking for Mum and Dad.',
      fact: 'Tylösand was the first beach in Sweden to have lifeguards, in 1960. On a sunny day up to 40,000 people can be lying here. The currents keep the guards busy, but what they help with most often is something else: children who have lost their parents.',
      more: `Their advice is to take turns: one parent watches the children, and puts the phone away while doing it. If somebody thinks a child has gone into the water, everything starts at once, with boats, cars and a drone.

The guards are volunteers. Many are students of 18 to 20, but there are lawyers, teachers and carpenters among them too. They live together at the station all summer. At six the working day ends, and then there is an evening swim. That one is compulsory.`,
      source: 'https://www.svt.se/nyheter/lokalt/halland/barnen-forsvinner-latt-pa-tylosand',
    },
    stockings: {
      name: 'Stockings for a regiment',
      icon: '🧦',
      difficulty: 'medium',
      clue: 'Near Laholm in the south, some women are out for a walk. Look at what their hands are doing.',
      fact: 'In the 1700s many people in the south of Halland lived by knitting. In 1771 the farmers told parliament that they could supply stockings to whole regiments. A visitor in 1796 wrote that the women here walked about knitting all the time.',
      more: `He also wrote that they looked like the devil, so perhaps they did not stop to talk to him.

Everybody knitted: women, men and children. Each parish had its own line of business. Laholm made stockings for women, the villages around it made them for men, and every autumn there was a stocking market in Våxtorp, where traders came to buy by the cartload.

The local word for knitting is “binge”. Then machines took over. Around 1900 a doctor’s wife in Laholm, Berta Borgström, found new buyers for the knitters and wrote down the old patterns. Today binge means just those: stars, flowers and pheasants, usually in red, white and blue.`,
      source: 'https://sv.wikipedia.org/wiki/Binge',
    },
    america: {
      name: 'How far is it to America?',
      icon: '📏',
      difficulty: 'hidden',
      clue: 'Far up in the north, by the sea, a big white dish is listening to something very far away. It is really measuring something else.',
      fact: 'A little further than last year. The telescopes at Onsala and in America listen to the same objects in space and compare notes, and that gives the distance between them. In 1986 they could show that it grows: by about two centimetres a year.',
      more: `Europe and North America stand on two plates of the Earth’s crust, and the plates are moving apart. Geologists had worked that out from rocks, over millions of years. Now it could be measured while it was happening.

What the dishes listen to is so far away that it stands perfectly still in the sky. The same signal reaches one telescope a tiny moment before the other, and that moment tells you how far apart they are.

The first try between Onsala and Massachusetts was in 1968. By 1983 they knew the distance from here to a telescope in Texas: 7,940,732.17 metres, give or take ten centimetres.`,
      source: 'https://earthref.org/ERR/36688',
    },
  },
  sights: {
    grimeton: {
      name: 'The Grimeton radio station',
      icon: '📡',
      fact: 'It was built in 1924 to send telegrams to America, and there are no electronics in it. A steel wheel spins 2,115 times a minute, and that makes the radio wave. It is the last of its kind, and it still works. Every Christmas Eve it says hello.',
      more: `The wheel stands in a long white house, in a machine that weighs about 50 tonnes. A key turns the wave on and off: long, short, long. From there it runs up into wires that hang between six steel towers, each 127 metres tall. The whole aerial is more than two kilometres long.

The inventor was a Swede who had moved to America, Ernst Alexanderson. Many such stations were built, on both sides of the Atlantic. Then came radio valves, and the others were scrapped. This one is a [World Heritage Site](heritage).

Enthusiasts all over Europe tune in at Christmas and on Alexanderson Day around the beginning of July, and write to say that they heard it. In 2013 there were nearly 300 of them. Three were in the United States.`,
      source: 'https://en.wikipedia.org/wiki/Grimeton_Radio_Station',
    },
    kings: {
      name: 'Two kings and thirty-five toasts',
      icon: '👑',
      fact: 'Halmstad Castle belonged to Denmark, and it was brand new. In 1619 the kings of Denmark and Sweden met here and celebrated for a week. Not long before, they had been at war. A royal dinner could have thirty-five toasts, and each glass was to be emptied.',
      more: `There was something to drink to. After the war Sweden had to buy back a fortress for a mountain of silver, and the last of it had been handed over here in the castle just a month before. So one of the kings was relieved, and the other one was rich.

They got on well, against all advice. [Gustav II Adolf of Sweden](gustav2) is supposed to have said that there was only one thing wrong with [Christian IV](christian4): he was his neighbour.

It did not last. There was war again later, and in 1645 all of Halland went to Sweden, castle and all. Now it is the governor of the county who lives here. On the main square the two kings still stand face to face, in stone, without glasses.`,
      source: 'https://www.destinationhalmstad.se/en/experience/culture-and-history/halmstad-castle',
    },
    ullared: {
      name: 'The shop in Ullared',
      icon: '🛒',
      fact: 'Ullared is a village in the forest with about 800 people. Some four million customers come here every year, for one shop. It has sold everything, cheaply, since 1963. There are 84 checkouts, 9,000 trolleys, and a campsite for those who need another day.',
      more: `The average customer drives more than 200 kilometres to get here and stays in the shop for almost five hours. It can hold 10,000 people at a time. When it is full, the others wait outside. The longest queue so far was in October 2010: 1.4 kilometres.

In one year people carry home ten million pairs of socks. One in every ten toys bought in Sweden is bought here. In a busy week the whole shop is emptied and filled again three times.

There has been a television series about it for years. It shows people shopping, and Swedes love it.`,
      source: 'https://www.gekas.se/en/about-us/gekas-ullared-in-figures',
    },
  },
})

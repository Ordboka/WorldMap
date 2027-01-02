import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Västerås',
  kind: 'city',
  tagline: 'A town of electricity, bicycles and cucumbers, where a king once resigned and a power station went swimming.',
  coords: [59.63, 16.54],
  was: ['sweden/vastmanland#stream', 'sweden/vastmanland#robot'],
  sights: {
    cathedral: {
      name: 'The brother’s crown',
      icon: '👑',
      at: [-5.15, -4.4, 2.75],
      fact: '[King Erik XIV](erik14) lies in the cathedral. His brother Johan took his throne and locked him up, and in 1577 Erik died, most likely of arsenic. Two centuries later his tomb was given a crown at last. It came from the tomb of his brother.',
      more: `At first there was hardly a tomb at all: a low hump in the floor, and two letters on the wall, E and R, for Ericus Rex. In the 1790s he got a marble one, and the crown and the sceptre were fetched from Johan’s monument in Uppsala. In 1958 the tomb was opened, and they found the arsenic.

In 2013 the crown was stolen, with the sceptre. Shortly after they were lying at the roadside just west of the town, the crown squashed flat. They are not gold. They are gilded brass, and the chaplain’s guess is that the thieves had just found that out. Everything has been mended, and is kept behind glass.

The spire is 92 metres up, and made of oak without a single nail. When it was new, in 1694, people were so sure that it would fall down that they propped it up, and wrote to the king to complain. The architect was furious, and the king had the props taken away. It is still there.`,
      source: 'https://www.svenskakyrkan.se/vasterasstift/nyheter/kanda-regalier-pa-plats-i-domkyrkan-',
    },
    stream: {
      name: 'The Asea Stream',
      icon: '🚲',
      at: [-3.3, -1.6, 0.75],
      fact: 'When the shift ended at Asea, the big electrical works, so many workers came cycling through Västerås that people called it a stream. Eight of them are still on the main square, in bronze. People like to give them scarves.',
      more: `That was from the 1930s to the 1950s, and if you look at their clothes, the riders get more modern along the wall. Most towns put a king on the square. Västerås put people on their way home from work, and they have been the darlings of the town since 1989.

It is a pun as well. “Ström” means a stream, and it also means electric current, which is what Asea lived on. At the end of the wall sits a small bird, watching. In Swedish it is a “strömstare”, a stream starling. In English it is only a dipper, and the joke is gone.

The rest of Sweden has another name for the place: Gurkstaden, [Cucumber City](cucumber).`,
      source: 'https://sv.wikipedia.org/wiki/Aseastr%C3%B6mmen',
    },
    hill: {
      name: 'Djäkneberget, the hill with advice',
      icon: '🪨',
      fact: 'This hill was bare until Sam Lidman took it in hand in 1862. For more than thirty years he had trees planted, paths laid and some 500 inscriptions cut in the rock: names, verses and good advice. Where the rock ran out, stones were brought.',
      more: `It was meant to make better people of everybody who came for a walk: pious, and fond of their country. One of the stones says, more or less, that it is better to be free than a slave, as long as you can still move. Others have only a name on them, sometimes of somebody famous and sometimes of a good friend.

A “djäkne” was a pupil at the school down by the cathedral, the oldest upper school in Sweden, from 1623. The pupils lit their spring bonfire up here long before there was anything to read. Lidman taught them gymnastics on the hill.

He would find it greener now, and less serious. There is a lawn for lying on, a restaurant and a mini golf course. People still read the stones, though. It is hard not to.`,
      source: 'https://vastmanlandslansmuseum.se/wp-content/uploads/2022/01/2017-Djakneberget.pdf',
    },
    steam: {
      name: 'The power station that went swimming',
      icon: '🛝',
      fact: 'This was Sweden’s spare power station. When the rivers ran low, somebody rang, and it could go from stone cold to sending out electricity in 20 minutes. Now it is a water park. Down is much quicker than that.',
      more: `It opened in 1917 to help out a waterfall. The hydroelectric station at Älvkarleby had power to spare when the river was full, and hardly any when it was not. So the coal burned here when the water failed there. In the 1950s it could have kept Stockholm, Gothenburg and Malmö going, all at once.

Then nuclear power came, and the phone stopped ringing. The last busy year was 1969. The turbines were kept ready for a long time after that, just in case.

Today children come down through more than 500 metres of slides. One of them was put up in the winter, at 25 degrees below zero. The tall part, where the biggest boilers hung, is a hotel.`,
      source: 'https://www.angkraftverket.se/kopia-pa-home',
    },
  },
  secrets: {
    runner: {
      name: 'The quick way down',
      icon: '👟',
      difficulty: 'easy',
      clue: 'The tallest house in the middle of town has a good lift. Somebody on the roof is not going to use it.',
      fact: 'In May 2010 a man ran down the front of this skyscraper, face first, on a rope: 100 metres in 34.76 seconds, a world record at the time. The house is only 81 metres tall. So they had put 20 metres of scaffolding on the roof first.',
      more: `That made it the third tallest skyscraper in Sweden, for one day. He should have run the day before, but there was too much wind, so everybody went home again. The brake on the rope was cooled with carbon dioxide, because at that speed the rope could have melted.

The house is called Skrapan, the Scraper. It has 25 floors, a hotel, and a bar on the 24th.

Others prefer the stairs. In December 2019 some 600 people took turns running up them for charity, day and night for six days. They got to the top 10,115 times. Nobody has counted how they got down.`,
      source: 'https://www.prnewswire.com/news-releases/swedish-adventurer-beats-nature-and-sets-a-new-world-record-in-vertical-run-93264889.html',
    },
    notice: {
      name: 'The king resigns',
      icon: '😭',
      difficulty: 'medium',
      clue: 'South of the town hall there are the walls of a monastery in the grass. A king once left that room in tears.',
      fact: 'In 1527 King Gustav Vasa told parliament here that he needed the riches of the Church. The bishops said no. So he resigned, burst into tears and walked out. On the third day he was talked into coming back, and he got everything he wanted.',
      more: `That is how Sweden left the Pope and became Protestant. The bishops lost their castles and declared in writing that they were content, “however rich or poor his grace would have them to be”.

They had seen it coming. Before the meeting they wrote a secret protest and hid it under the floor of a church. There it was found, fifteen years later.

How loud did he cry? The liveliest account was written some thirty years afterwards, by a man who worked for the king, [Gustav Vasa](vasa). The hall belonged to a monastery of the Black Friars. Its walls came to light in the 1950s, when the town hall was built on top. Because bells had rung here for 300 years, the architect gave the town hall a tower with bells. There are 47 of them, and the largest weighs about as much as a car with a caravan.`,
      source: 'https://runeberg.org/chsweden/0220.html',
    },
    robot: {
      name: 'Employee of the century',
      icon: '🦾',
      difficulty: 'hidden',
      clue: 'In a workshop in the north-east of the town somebody orange is polishing pipes. He started in 1974.',
      fact: 'The first electric robot with a computer chip for a brain was built in Västerås. A small workshop in the south ordered one on New Year’s Eve 1973, and soon four more, to polish steel pipes. Over 40 years later four of them were still at it.',
      more: `It was called IRB 6, because it could carry six kilos. Its engineers had read about something new from a small American company called Intel. The manual had been photocopied so often that they could hardly read it, and there were no chips to be had. So one of them flew to California and came home with two.

The arm bends at the shoulder, the elbow and the wrist, like yours. That was not obvious then, and today nearly all factory robots look like this one. The very first is in retirement: the company bought it back for its museum. We are not sure that it has understood that.`,
      source: 'https://library.e.abb.com/public/d4dd49c5d5034cd68869d6bc5c9b1480/41-44%203m6049_EN_72dpi.pdf',
    },
  },
})

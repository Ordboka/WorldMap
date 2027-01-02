import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Falun',
  kind: 'area',
  tagline: 'A town that lived for a thousand years off a hole in the ground, and painted the country red with the leftovers.',
  coords: [60.607, 15.631],
  was: ['sweden/dalarna#mine'],
  sights: {
    mine: {
      name: 'The Great Pit',
      icon: '⛏️',
      fact: 'The mine in Falun once gave two thirds of Europe’s copper. By 1687 it was so full of holes that it fell in, with a roar that ended in this pit. Nobody died: it was [Midsummer](midsummer), one of two holidays in the miners’ year.',
      more: `People dug here for about a thousand years. In the 1600s the copper paid for many of Sweden’s wars. The mine belonged to those who worked it, in shares. The oldest paper about such a share is from 1288, a good deal older than any stock exchange.

All that summer the miners had heard the mountain rumble. The other day off was Christmas. The pit is 95 metres deep and 1.6 kilometres around, and the mine went on working underneath it for another 305 years. You can go down with a helmet on.`,
      source: 'https://www.falugruva.se/en/see-and-do/the-great-pit/',
      at: [-7.7, 5.1, 1.5], size: [3.6, 3.4],
    },
    bell: {
      name: 'The bell that kept everybody asleep',
      icon: '🔔',
      fact: 'In the red tower by the pit hung a bell that rang all day and all night, as long as the pumps kept the mine dry. You can sleep to a thing like that. The loudest alarm in Falun was silence: then somebody had to run and mend the pump.',
      more: `The tower is the headframe over Creutz’s shaft. The tall narrow house next to it held a water wheel about as high as a house of five floors. The wheel worked the pumps, and the pumps worked the bell. Whoever was on watch could do other things meanwhile, or nothing at all, as long as it said ping.

The shaft goes 208 metres straight down, and visitors cross it on a bridge. If you count to the bottom, it is one of the highest bridges anywhere. A stone that falls in takes more than six seconds to arrive. Please do not check.

What looks like a small red town round the pit was one big machine. Wheels, wooden rods that walked back and forth, ropes that turned corners in houses of their own: all of it run by water, long before anybody here had a socket to put a plug in.`,
      source: 'https://www.falugruva.se/en/see-and-do/historical-buildings/',
      at: [-4.1, 5.6, 2.6], size: [1.9, 1.6],
    },
    jumps: {
      name: 'Four ordinary wood screws',
      icon: '🎿',
      fact: 'At the 1974 World Championships at Lugnet nearly everybody came on new skis of plastic. The first Swede in the relay had his fixed with ordinary wood screws. After 75 metres one ski fell off. He fetched a new one, and then the other fell off.',
      more: `Sweden was the favourite for gold. When the binding let go, he kicked his way back to the start on one leg, got another ski and set off after all the others. A kilometre and a half later the second ski left him. You may change one ski, not two, so that was that. There were 35,000 people watching. Wood screws, it turned out, do not hold in plastic.

It was the week when wood lost. One man still won the 15 kilometres on wooden skis, and he was the last who ever became world champion on them.

The two ski jumps were built for the same championships and can be seen from most of the town. Skiers jump from them in summer too, on wet plastic grass. Falun has had the World Championships several times since. The screws are better now.`,
      source: 'https://www.falun.se/kommun--demokrati/skid-vm-2027-i-falun/nordic-world-ski-championships-in-falun/1974.html',
      at: [6.4, -6.3, 1.5], size: [3.4, 2.4],
    },
    larsson: {
      name: 'The house that got well from rain',
      icon: '🎨',
      fact: 'In a wet summer in 1894 the painter Carl Larsson could not work outdoors, and was miserable. His wife Karin told him to draw the walls of their own cottage instead. The book about it taught half of Europe what a cosy home looks like.',
      more: `The cottage is Lilla Hyttnäs in [Sundborn](sundborn), a village outside Falun. They got it from Karin’s father in 1888, a small log house by a stream, and with a paintbrush, a loom and a great many children they made it into something nobody had seen before.

He put the children into the pictures here and there, “just to get some life” into them. They would probably have got in anyway.

He got the fame. But the red and green and the striped rugs, the odd chairs, the embroidery and the children’s clothes were largely hers. Karin was a painter too, trained at the Academy in Stockholm, and they had met in France among other young artists. Now she used the house instead of canvas.

The family still owns it and goes there. In between, others may come and look, and walk about in the pictures.`,
      source: 'https://m.csmonitor.com/2001/0907/p22s2-hfes.html',
      at: [11.75, -7.0, 1.2], size: [2.0, 1.5],
    },
  },
  secrets: {
    goat: {
      name: 'Kåre goes home in red',
      icon: '🐐',
      difficulty: 'easy',
      clue: 'By the southern edge of the big pit a white goat has found something to rub against. It is not coming off.',
      fact: 'A goat called Kåre found the mine, they say. He came home from the forest one evening with red horns, and his farmer followed the trail to where he had been digging. A large Kåre of wood stands by the mine today.',
      more: `Red earth means iron, and here it meant that there was copper right under it. The oldest paper about the mine is from 1288. But mud from the bottom of the lakes nearby says that somebody was busy here several hundred years earlier. The goat’s own statement has not been kept.

It is a good story to have in a town where everything ended up red. The horns, if it is true, were the first thing in Sweden that was ever painted in the colour of Falun.`,
      source: 'https://www.routesnorth.com/sweden/things-to-do-in-sweden/falu-mine-where-swedens-cottages-get-their-colour/',
    },
    sausage: {
      name: 'Six hundred oxen for a rope',
      icon: '🌭',
      difficulty: 'medium',
      clue: 'On the other side of the road from the mine, somebody is turning a crank and thinking about lunch. Look at what the rope is made of.',
      fact: 'The ropes in the mine were twisted from ox hide. One of 125 metres took about 600 oxen, and was worn out in a year and a half. That left a mountain of meat. So they smoked it, and Sweden got its favourite sausage: falukorv.',
      more: `The oxen came on foot, from as far away as [Småland](smaland). Chains would have been stronger, but they gave no warning before they broke. Hide creaks. Men stood in barrels and hung in those ropes, with nothing below them but more mine, and liked to be told.

German miners knew what to do with the meat: salt it, chop it, smoke it, and stuff it into something long. The ends are tied together, so that it can hang on a stick in the smoke. That is why a falukorv is a ring.

It has not been only beef for a long time. Swedes fry it in slices, or bake it whole with cuts full of cheese and mustard, and hardly ever think of rope.`,
      source: 'https://www.falun.se/varldsarvet-falun/in-english/the-story-of-falun/history/systembolaget-falun-sausage-and-red-paint.html',
    },
    coin: {
      name: 'Loose change',
      icon: '🪙',
      difficulty: 'medium',
      clue: 'On the big square a customer has asked for change, and now regrets it. Nobody here worries much about pickpockets.',
      fact: 'Copper was cheap and Sweden had plenty, so its coins had to be big. In 1644 a coin of ten daler was a plate of 19.7 kilos, as long as an arm. A Dane wrote home that people here carried their money on their backs.',
      more: `The copper came from Falun, the stamps were put on in Avesta: one in each corner and one in the middle. For a larger purchase you brought a horse.

Some saw the good side. A visiting diplomat noted in 1720 that nobody here could well become a thief, since a thief has to be able to run.

It could not go on like that. In 1661 a bank in Stockholm began to take in the plates and hand out pieces of paper instead, which said that the copper was there if you asked. They were the first banknotes in Europe. People loved them. The bank loved them even more and printed too many, everybody asked for their copper on the same day, and that was the end of the bank. The idea did better.`,
      source: 'https://www.guinnessworldrecords.com/world-records/66885-heaviest-coin',
    },
    fetmats: {
      name: 'Mats, who had not grown old',
      icon: '🕯️',
      difficulty: 'hidden',
      clue: 'North of the centre stands the oldest church in town. By its wall a lamp is burning, and an old woman has come to see somebody.',
      fact: 'In 1719 miners found a young man in a flooded shaft. He looked as if he had just fallen asleep, and nobody knew who he was. Then an old woman came forward. He was Mats Israelsson, and they had been engaged. He had been gone for 42 years.',
      more: `Her name was Margareta Olsdotter. Mats had gone down alone one day in March 1677 and never came up again. The water that filled the shaft was full of vitriol, a salt of the copper mine, and it had kept him just as he was.

For some years people travelled to see him. [Carl Linnaeus](linnaeus) did too, and he was the one who said what had done it: not a wonder but vitriol. In 1749 he was given a grave in the church. It was opened by chance during repairs, more than a hundred years later, and since 1930 he rests out here in the churchyard.

Poets all over Europe have told about that meeting: Johann Peter Hebel in a page and a half that many know by heart, E. T. A. Hoffmann in a long dark tale. None of them needed to make up much.`,
      source: 'https://en.wikipedia.org/wiki/Fet-Mats',
    },
  },
})

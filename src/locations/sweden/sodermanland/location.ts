import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Södermanland',
  kind: 'area',
  tagline: 'Lakes, old oaks and a manor behind every second hill. In late May it all turns white, and people drive slowly.',
  coords: [58.823, 16.953],
  secrets: {
    lion: {
      name: 'Leo, a lion of sorts',
      icon: '🦁',
      difficulty: 'easy',
      clue: 'On the lawn at Gripsholm somebody in a glass box is looking at you. With both eyes, more or less.',
      fact: 'This is a real lion, from the 1700s. He was probably a present for the king. People like to say that whoever stuffed him had never seen a lion. From the side he is rather grand. Then you walk round to the front.',
      more: `The castle calls him Leo. The old story is that he came from the ruler of Algiers, who was paid to keep pirates away from Swedish ships. But the king passed that lion on to a prince in Saxony, so this must be another one, and nobody knows where he is from.

The people at the castle do not blame the stuffer any more. Look at the lions on Swedish coats of arms: always from the side, tongue out, tail up. Perhaps he was meant to look like one of those, and nobody was supposed to see his face.

Really he lives indoors, in his glass box in the armoury. He has a fan club. Children like him best.`,
      source: 'https://en.wikipedia.org/wiki/Lion_of_Gripsholm_Castle',
    },
    harpsund: {
      name: 'World politics in a rowing boat',
      icon: '🚣',
      difficulty: 'medium',
      clue: 'North-west of Flen, two men in dark suits are standing by a small lake. They are not there for the fishing.',
      fact: 'Guests of Sweden’s prime minister are taken to this manor, Harpsund, and then out in a small wooden rowing boat. In June 1964 the Soviet leader Nikita Khrushchev took the oars himself, and joked all the way. It has been a tradition ever since.',
      more: `The third man in the boat was the interpreter. The boat is 4.25 metres long.

A rich man left the manor to the state in the 1950s, for prime ministers to rest in. Tage Erlander, a Social Democrat, was not sure that he could be seen in such a place. The plain boat helped. It also turned out to be a very good meeting room: no papers, no telephones, and nobody can leave. The security service was less happy.

Indira Gandhi, Willy Brandt and Kofi Annan have all been out in it. In 2014 there were four at once, the leaders of Germany, Britain, the Netherlands and Sweden. They wore life jackets.`,
      source: 'https://www.thelocal.se/20220512/in-pictures-the-history-of-swedens-prime-ministerial-rowing-boat',
    },
    sigurd: {
      name: 'A comic strip from the Vikings',
      icon: '🐉',
      difficulty: 'hidden',
      clue: 'By the shore north-east of Eskilstuna there is a flat rock with red lines on it. Read it like a comic.',
      fact: 'A thousand years ago somebody cut this story into the rock. Sigurd has killed a dragon and is frying its heart. He burns his thumb and puts it in his mouth. Now he has tasted dragon blood, and he understands what the birds are saying.',
      more: `They are saying that Regin the smith, who brought him up and sent him to kill the dragon, is about to cheat him. On the rock you can see how that ended: Regin’s tools lie here, and his head lies there. The horse is already loaded with gold.

The dragon is the frame of the picture, and its body is full of [runes](runes). They are about something else. A woman called Sigrid had a bridge built here for the soul of a man named Holmger, as a good Christian did. Why she wanted a dragon with it, she does not say.

The same old story later gave Wagner an opera, and Tolkien a few ideas.`,
      source: 'https://en.wikipedia.org/wiki/Sigurd_stones',
    },
  },
  sights: {
    gripsholm: {
      name: 'Gripsholm Castle',
      icon: '🏰',
      fact: 'In 1563 [King Erik XIV](erik14) locked up his brother Johan in this castle, with his wife. Two children were born before they were let out. Then Johan became king. In 1571 he locked up Erik, with his wife, in the same castle.',
      more: `Their father, [Gustav Vasa](vasa), had it built from 1537, with walls that would keep people out. They turned out to work both ways. In 1640 a queen, Maria Eleonora, was kept here too, and got away one July night dressed as an ordinary townswoman. In 1809 another king had to sign away his crown here.

It is a friendlier place now. The world’s oldest national portrait gallery is in it, with more than 800 faces on the walls. In summer you can come by steam: by lake on the S/S Mariefred, which was built for this trip in 1903 and still burns coal, or on a very small railway with rails only 60 centimetres apart.`,
      source: 'https://www.kungligaslotten.se/english/articles-movies-360/gripsholm-castle/2019-02-05-gripsholm-castle-a-history.html',
    },
    sundby: {
      name: 'Stora Sundby, the castle that is a year',
      icon: '🗓️',
      fact: 'Count the parts. Four big towers for the seasons, twelve small ones for the months, 52 rooms for the weeks, and 365 windows for the days. If you clean one window a day, you are done on New Year’s Eve.',
      more: `The house was already old when Count Carl De Geer and his wife Ulla had it done up like this, between 1831 and 1848. They loved the novels of Sir Walter Scott and wanted a knight’s castle like his. The architect, Peter Frederick Robinson, never came to Sweden. He was sent the measurements and sent back drawings, and a builder who had worked on a canal had to make them stand up.

A family lives in it, so you can only look at it from the park. What they do about leap years is not known.`,
      source: 'https://sv.wikipedia.org/wiki/Stora_Sundby_slott',
    },
    trosa: {
      name: 'Trosa, the end of the world',
      icon: '🌍',
      fact: 'This small wooden town by the sea is known in Sweden as “the end of the world”. Nobody agrees on why. When you have walked to the end of the pier, there is not much to do but turn round and buy another ice cream.',
      more: `It has not always been here. The [land in this part of Sweden is still rising](rebound) after the Ice Age, and the shore moved away from the first Trosa. So the town moved after it, some five kilometres down the river. That was in the 1500s, and in 1719 the Russian fleet burned all of it but the church.

What was built after that is still there: low wooden houses along the river, with boats at the bottom of the garden. For a long time this was the most important fishing town on the whole east coast.`,
      source: 'https://sv.wikipedia.org/wiki/Trosa',
    },
  },
})

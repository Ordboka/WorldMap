import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Varberg',
  kind: 'city',
  tagline: 'A fortress in the wind, a bath house on poles, and a town that moved three times before it dared to stay.',
  coords: [57.108, 12.305],
  was: ['sweden/halland#bathhouse'],
  sights: {
    fortress: {
      at: [-2.7, 3.5, 1.25],
      name: 'The fortress that stayed, and the town that did not',
      icon: '🏰',
      fact: 'Varberg Fortress was begun in the 1280s and has never moved. The town has moved three times. It was burnt by the Swedes in 1612, moved closer by a Danish king, and burnt down again in 1666. Only then did it end up here. Its people had been against it.',
      more: `It began with an outlaw. Count Jacob Nielsen was accused of having the Danish king murdered, and thought it wise to live on a rock with walls round it. The walls you see are from the years round 1600, when a thousand farmers a day worked here for thirty years. When it was finished it was one of the most modern in the North, and nobody ever really tried it.

In 1830 it was given up, and there was a plan to blow it up. The townspeople said no. They were not sentimental. They were worried about their houses.

They were allowed to take stone from it, though, and the outer wall is now a quay in the harbour. So a part of the fortress has moved after all.`,
      source: 'https://sv.wikipedia.org/wiki/Varbergs_historia',
    },
    bathhouse: {
      name: 'The cold bath house',
      icon: '🧖',
      fact: 'It looks like a Moorish palace, and it stands on poles in the sea. It is the third one here: storms took the first in 1884 and the second at Christmas 1902. Men swim on one side and women on the other, all year round. Nobody brings a swimsuit.',
      more: `Inside there are two of everything: two saunas with big windows to the sea, and two decks behind wooden walls, each with a staircase that leads straight down into the [Kattegat](kattegat). In between is a café, where both sides meet again, dressed, over waffles.

You sit in the sauna until you cannot stand it, then in the sea until you cannot stand that, and then you start again. Regulars will tell you that January is the best month.

People came to Varberg for the bathing long before that. In the 1820s there was already a floating pool in the harbour. Those who did not care to get cold had another cure.`,
      source: 'https://www.guidebook-sweden.com/en/guidebook/destination/varbergs-kallbadhus-bathhouse-varberg',
    },
    bocksten: {
      name: 'The Bocksten Man',
      icon: '🧥',
      fact: 'In 1936 two children working in a bog inland found a man who had lain there for nearly 600 years. His clothes were still whole: the only complete suit from the Middle Ages that has been found in Europe. Who he was, nobody knows. It is a very good cloak.',
      more: `There is a tunic, a hood with a tail as long as a scarf, a cloak, two long stockings, shoes and two belts, all of wool and leather. A bog lets in no air, and it is sour, so it keeps such things. He was about 170 centimetres tall, right-handed, and had not done much heavy work.

Somebody killed him, most likely, and took care that he would stay where he was. That is why there are so many guesses. Was he a tax collector, sent out by a mighty lord? Was he a priest? One well-known priest fits the story nicely, but lived a hundred years too late.

He has been at the museum in the fortress since 1937, and more people have come to see him than he can ever have met. He is a person, and not a riddle, so people tend to lower their voices.`,
      source: 'https://sv.wikipedia.org/wiki/Bockstensmannen',
    },
    surf: {
      name: 'Waiting for bad weather',
      icon: '🏄',
      fact: 'Apelviken is one of Sweden’s great bays for surfing. In the 1980s windsurfers from all over the country came here and lived in the car park for weeks, sometimes for months. What they were waiting for was the sort of day when everybody else goes home.',
      more: `The windsurfing board came to Sweden in the middle of the 1970s, and it was suddenly everywhere. You could buy one at the petrol station. It was guessed that every third household had one, and many are still in the garage.

The bay is wide, shallow and open to the west, so the wind comes straight in. When it did not, people sat in their vans, played music and discussed it. That could go on for days. Many of those who were only going to wait until Tuesday have been living in Varberg ever since.

On Boxing Day there is a tradition of going out whatever the weather. Ice is the only excuse that counts.`,
      source: 'https://stormhuset.se/wp-content/uploads/2018/06/Frihet_och_gemenskap.pdf',
    },
  },
  secrets: {
    seaweed: {
      name: 'A nice hot bath of seaweed',
      icon: '🛁',
      difficulty: 'easy',
      clue: 'On the shore south of the fortress somebody is in the bath, with their hat on.',
      fact: 'In the 1820s Varberg opened a bath house with hot water and five rooms. You were wrapped up like a parcel, you were massaged, and you could have a bath full of seaweed. It was meant to be good for you. The whole beach was full of the medicine, free.',
      more: `It started with a spring outside the town, whose water tasted so odd that it had to be healthy. In 1811 it was made an official health spring, and a few years later it got a fine pavilion. Guests found it a long way to walk for a drink, though. So the water was brought into town instead, and then the pavilion was moved there too. In Varberg, buildings do that.

A cure was hard work. You drank a great deal of spring water, bathed hot, bathed cold, and walked by the sea in between. After that you went home feeling much better. That may have been the walks.

You can still have a seaweed bath in Varberg. The hat is optional.`,
      source: 'https://www.varbergskusthotell.se/om-oss-varbergs-kusthotell/historia/',
    },
    cells: {
      name: 'Room with bars',
      icon: '🗝️',
      difficulty: 'medium',
      clue: 'Beside the big red roof of the fortress stands a house where the windows are very small. The guests have brought suitcases.',
      fact: 'In 1856 the fortress got a modern prison with 24 cells, one man in each. The last prisoners left in 1931. Since 1976 it has been a hostel, and the guests sleep in the cells. It is the same bed for the night, more or less. The difference is who has the key.',
      more: `The idea behind the cells was that a man who was all alone would think about what he had done.

One of them, prisoner number 168 in 1861, was known as the Wolf. Somebody took his photograph, and it hangs in no family album, but it is kept at a museum in Stockholm.

Today you get sheets and a key, and in the morning you are free to go. The walls are as thick as ever, so nobody hears it if you snore.`,
      source: 'https://sv.wikipedia.org/wiki/Varbergs_f%C3%A4stning',
    },
    button: {
      name: 'The button that may have killed a king',
      icon: '🔘',
      difficulty: 'hidden',
      clue: 'Behind the shore road, in a gravel pit, a blacksmith has found something round.',
      fact: '[King Charles XII](karl12) was shot in 1718. People said that no ordinary bullet could hurt him, so somebody had used a button from his own coat. In 1924 a blacksmith found a brass button filled with lead in some gravel. It is now in the museum in Varberg.',
      more: `In the story a soldier picked up the bullet where the king fell, took it home to his village inland from here, and grew afraid of it. In the end he threw it in the gravel.

The man at the museum was delighted. He wrote about it, had copies fired, and tried whether the button would go through the hole in the king’s hat. It did.

Much later somebody tested it for traces of blood. They matched the king’s own gloves. Unfortunately they also match one Swede in a hundred, so there are about a hundred thousand possible kings.

The smith gave the button away, but he got a copy of it in gold and wore it on his watch chain for the rest of his life. When people asked whether it was true, he gave them a sly answer, and then he played the accordion.`,
      source: 'https://annikaochtorkeliberg.se/carl-hjalmar-andersson-bysmed-i-horred/',
    },
  },
})

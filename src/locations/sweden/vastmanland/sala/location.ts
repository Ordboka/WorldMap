import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Sala',
  kind: 'area',
  tagline: 'A quiet little town with nothing in its streets and 318 metres of holes behind it.',
  coords: [59.914, 16.59],
  was: ['sweden/vastmanland#silver'],
  sights: {
    silver: {
      name: 'Horses in a harness',
      icon: '🐎',
      fact: 'For centuries this was the biggest silver mine in Sweden, and small horses from Gotland and [Öland](oland) worked in it. They were lowered down the shaft in a special harness, lived in a stable under the ground, and came up at least twice a year.',
      more: `Under this lawn are 20 kilometres of tunnels and some 200 halls, down to 318 metres. [Gustav Vasa](vasa) called it the treasure chamber of Sweden. The men worked below, ten to twelve hours a day. Their wives, children and old parents stayed up here, sorted ore, split sticks for torches and minded the horses that turned the big winches.

There were hundreds of jobs, and some of them sound like insults: “syltbisse”, “bortlöpare”, “slamlöpare”. A boy could start as a rinser and work his way down.

The water has taken back the lower half since then. Divers who go there have found hoofprints. The great days ended in 1908, and about two thousand bats have moved in for the winter. They do not need a harness.`,
      source: 'https://www.salasilvergruva.se/historia-och-fakta/',
    },
    water: {
      name: 'It takes water to move water',
      icon: '🦆',
      fact: 'Every hole in the ground wants to be a well. So they caught water in the forest, led it here from about twenty dams, and let it turn a wheel. The wheel worked the pumps, and the pumps lifted the other water out of the mine.',
      more: `The first pumps driven by water came in 1595, with experts from Germany. Later they stood in Knektschaktet, the Soldiers’ Shaft, and kept the mine dry for some two hundred years. The people at the mine say today that the water system is a bigger feat than the mine itself.

Look at the map: hardly any of the water here lies where it wanted to. The ponds are dammed and the canals are dug, along the slopes, so gently that you must look for a leaf to see which way it runs. This one is called Grissbachs kanal. When the water had done its work at the wheel, it was let go towards the town, to carry barges.

When the pumps stopped, the mine filled up again, to about half. Water is patient.`,
      source: 'https://www.salasilvergruva.se/historia-och-fakta/',
    },
    sighs: {
      name: 'The Avenue of Sighs',
      icon: '🍂',
      fact: 'Two paths in the town park are named after moaning. On one, men sighed as they hauled barges full of ore. On the other, it is said, [King Gustav II Adolf](gustav2) and Ebba Brahe sighed because they could never have each other.',
      more: `The barge men came with ore from the mine along the narrow canal called Pråmån. There was no wind in it and no room for a horse in the boat, so they put a rope over the shoulder and leaned. Their path is Trälvägen, the Drudgery Way.

The king and Ebba Brahe were young and in love, but his mother had other plans, and he married a German princess. Whether they really walked just here nobody can prove. He did found the town, in 1624, two and a half kilometres from the mine, and told the miners to move into it. The streets were drawn with a ruler, and they still are straight.

The two parties would have missed each other by about two hundred years. Only here do they get to compare.`,
      source: 'https://www.sala.se/resources/files/1%20SALA%20KOMMUN/07%20Informationsblad-broschyrer/tkf-stadsparken-A3.pdf',
    },
  },
  secrets: {
    barrel: {
      name: 'His Majesty is going down',
      icon: '👑',
      difficulty: 'easy',
      clue: 'Under the tower with four brick legs hangs something blue, with a bench in it. It is not for ore today.',
      fact: 'In 1687 [King Charles XI](karl11) wanted to see the mine. They painted an ore barrel blue, put a bench in it and lowered him down the shaft of [Queen Christina](christina). He was shown around all day, and dined in a hall more than 200 metres down.',
      more: `The shaft was the deepest in the world at the time, they say here. It was made with fire: stack wood against the rock, light it, go away, and come back when it has cracked. No other shaft made that way is as big.

Afterwards the royal seal was cut into the rock, as proof. That part of the mine is under water now. Divers have looked for it, and found beer bottles, hoofprints and a secret room, but no seal.

The barrel has been kept. It stands in the old mine house, still blue, with its bench. You can see that it was a good barrel, and that it was a barrel.`,
      source: 'https://www.salasilvergruva.se/en/gora-uppleva/utstallningar/',
    },
    andersen: {
      name: 'Where is everybody?',
      icon: '🎩',
      difficulty: 'medium',
      clue: 'On the square of the town a traveller with a tall hat is looking for somebody to say hello to.',
      fact: 'Hans Christian Andersen came to Sala and met nobody. The long street was empty. In the middle of his room at the inn stood a cock and crowed, “to show that there was somebody at home”. It was as still as a Sunday, he wrote, and it was a Tuesday.',
      more: `At last he saw a human being: a shop-boy, leaning over the counter. The boy looked at him with a face that said: today a traveller drove through the town, and who he was, God knows, for I don’t.

He went out again, and there was more life than he had hoped for: a herd of cows, without a herdsman. He knew nobody else, so he went with the cows. The shop-boy was still leaning over the counter, and greeted him. Andersen took off his hat once more. “That was my day’s employment in Sala.”

He put it all in his book about Sweden, and there is not a cross word in it. It is hard to be cross with a town that says nothing.`,
      source: 'https://www.gutenberg.org/cache/epub/12313/pg12313-images.html',
    },
    agueli: {
      name: 'Egypt in a lid',
      icon: '🎨',
      difficulty: 'medium',
      clue: 'By the little river somebody has come home from the desert, with a paint box that does not seem big enough.',
      fact: 'The painter Ivan Aguéli was born in Sala and went off to Egypt. Most of his paintings are so small that they fit in the lid of his paint box. There is still room in them for a desert, a sky, and all the light in between.',
      more: `He used few colours and no more strokes than he had to. In truth it was always the same picture, he said, the same early landscapes from Gotland that he painted again and again wherever he was. In Egypt he learned Arabic, and lived there for years.

In his lifetime hardly anybody saw the pictures. After his death [Prince Eugen](eugen), who was a painter himself, had them brought home and hung them up in Stockholm. Then everybody saw it at once.

Sala has a museum for him. It is in a former power station, which is not a bad place for light.`,
      source: 'https://lakartidningen.se/digitala-arkivet/digitala-arkivet-2003/ivan-agurli-emin-konst-skall-en-dag-forklara-mitt-livs-excentriciteter/',
    },
    rubbish: {
      name: 'One man’s rubbish',
      icon: '⚗️',
      difficulty: 'hidden',
      clue: 'East of the mine two brothers are cooking something in a yard full of grey heaps. The owners of the mine think it is funny.',
      fact: 'In the 1880s two brothers, August and Wilhelm Heberle, dissolved the old waste heaps of the silver works and found the silver that everybody had thrown away. They got so rich that in 1888 they bought the mine.',
      more: `The mine had been going for almost four hundred years, and it was tired. August Heberle was a young engineer. He had come to build a new plant for the ore, and brought his little brother. Then he looked at the heaps of slag and sludge that generations had walked around, and wondered what was in them.

It took much hard work, and plenty of chemicals. The old mine owners were not fond of new ideas. When they understood what had happened, says the mine’s own history, they felt run over.

The brothers did not get to keep their luck for long. New companies came and went, and silver became cheap. But the moral holds: before you throw something out, ask the little brother.`,
      source: 'https://www.salasilvergruva.se/historia-och-fakta/',
    },
  },
})

import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Örebro',
  kind: 'city',
  tagline: 'A castle in the middle of a river, in the middle of a town, in the middle of Sweden. Late summer, and everybody is out.',
  coords: [59.274, 15.213],
  was: ['sweden/orebro#castle', 'sweden/orebro#svampen'],
  sights: {
    castle: {
      name: 'Örebro Castle',
      icon: '🏰',
      fact: 'A castle with four round towers, on its own island in the river. It began as a fortress in the 1300s. In 1810 parliament met in this town to find an heir to the throne, and chose a French marshal. The man who spoke for him had brought a toothpick case.',
      more: `The old king had no children, and the first heir they found had just died. Most people were talking about a Danish duke. Then a Frenchman turned up who had once been a consul in Gothenburg. He had no papers that proved anything. But in his toothpick case were portraits of Marshal Bernadotte’s wife and small son, and he let people believe that Napoleon was all for it, and that there was money in it too.

The vote went Bernadotte’s way in a few days. He became [King Karl Johan](karljohan) in 1818, and his family has been on the throne ever since. The man with the case went home, and later had a grandson who painted: Édouard Manet.

The castle itself was made into a palace by [Duke Karl](karl9) from 1573. In the 1890s it was given back its medieval looks, or what people took for them. The towers in the west were made higher because somebody had misread a source. The governor of the county has lived here since 1764.`,
      source: 'https://trondni.blogspot.com/2011/03/new-books-election-of-crown-prince.html',
    },
    svampen: {
      name: 'Svampen, the Mushroom',
      icon: '🍄',
      fact: 'A water tower, 58 metres high, for nine million litres. Its hat was cast on the ground, all 3,200 tonnes of it. Then 32 jacks pushed it up, 58 centimetres a day, while the stalk was built underneath. It opened in 1958, with a café on top.',
      more: `Water towers used to look like castles or like tins. This one looked like nothing else, and people came to see it from far away. The hat is more than 45 metres across. It began to rise one day in October 1956, and it must have been a slow sort of day out to come and watch.

One guest liked it so much that he wanted one at home. Riyadh, the capital of Saudi Arabia, got its own in 1971. It is a copy, but a third bigger. One of the architects, Sune Lindström, went on to plan a whole family of water towers in Kuwait, 31 of them mushrooms.

The lift still goes up. From the top you see how flat this part of Sweden is, and why somebody thought that a hill would be nice.`,
      source: 'https://sv.wikipedia.org/wiki/Svampen,_%C3%96rebro',
    },
    wadkoping: {
      name: 'Wadköping',
      icon: '🏘️',
      fact: 'A small quarter by the river, with wooden houses from the last centuries. They stood in the middle of Örebro until the 1960s, when it wanted a modern centre. So the best were moved here. The name comes from a town that exists only in novels.',
      more: `Hjalmar Bergman, one of Sweden’s great novelists, grew up in Örebro and never quite got over it. In his books he turned it into Wadköping, a town where everybody knows everything about everybody. The best known is about Markurell, a large, loud innkeeper who loves his son and hardly anybody else. It came out in 1919, and people loved it at once.

When the old quarters had to go, in the 1960s, some of the houses were taken down, brought here and put up again around their yards. The new address opened in 1965. It got its name from his books. There are shops, workshops and a café.

One of the houses is Kungsstugan, the King’s Cottage. [Duke Karl](karl9), who later became king, stayed there while the castle was being done up. The paintings on its walls are from those years.`,
      source: 'https://sv.wikipedia.org/wiki/Wadk%C3%B6ping',
    },
    rabbit: {
      name: 'Stortorget and the yellow rabbit',
      icon: '🐇',
      fact: 'The main square, 362 metres long and on a slope. Engelbrekt, who led a rebellion against the king in the 1430s, has stood here in bronze since 1865. One summer he had company: a yellow rabbit, 13 metres tall, that seemed to have been dropped on the square.',
      more: `It was made by the Dutch artist Florentijn Hofman in 2011, for Open Art, when Örebro fills its streets with art for a summer. He wanted it to look like a toy that a giant child had thrown away. It lay slumped against the monument, and nobody could cross the square without having an opinion.

A frame of wood was covered in shingles, the same as on Swedish roofs, and more than 25 volunteers helped to put them on. A rabbit that size takes a lot of shingles, and behind the ears it is hard to reach.

Engelbrekt had mines in the hills to the north, and a quarrel with the king’s bailiffs. One castle after another fell to him and his army of farmers and miners, and in the end he held the one in Örebro himself. He was used to being the biggest thing on the square. When the summer was over, he was again.`,
      source: 'https://www.designboom.com/art/florentijn-hofman-big-yellow-rabbit/',
    },
  },
  secrets: {
    kart: {
      name: 'Twelve kilometres an hour',
      icon: '🏎️',
      difficulty: 'easy',
      clue: 'In the south of the town a small boy is driving round and round. A dog could overtake him, and is thinking about it.',
      fact: 'Ronnie Peterson, a baker’s son from Örebro, was eight when his father built him a car: half tractor, half go-kart, with an engine from a moped. It did 12 km/h. He wore it out. The next engine did 40. In the end he drove in Formula 1.',
      more: `His father baked for a living and built fast things for fun. Ronnie helped in the bakery, at least when there was no engine that needed him. He became Swedish champion in karting, then in Formula 3, and in 1970 he was on the grid at Monaco.

They called him SuperSwede. He won ten Grands Prix, and was twice second in the world. His cars often went sideways through the bends, which is not in the instructions, and people came to the races just to see him do it. Away from the track he was a quiet man.

He died in 1978, at 34, after a crash at Monza. In Almby, where he grew up, he has stood in bronze since 2003, on foot for once.`,
      source: 'https://sportscardigest.com/ronnie-peterson',
    },
    oset: {
      name: 'The tip that learnt to fly',
      icon: '🦆',
      difficulty: 'medium',
      clue: 'East of the town, where the river meets the lake, people with telescopes are looking at something. They are not always looking the right way.',
      fact: 'These meadows by [lake Hjälmaren](hjalmaren) were the town’s rubbish tip for a century, and an army training ground, and a place for oil tanks. Then the town cleaned up and let the water back in. Today it is one of the best places for birds in Sweden.',
      more: `Around 1880 the lake was lowered by almost two metres to win farmland. It was not very good farmland. Before long nobody wanted it, and a place that nobody wants soon fills up with things that nobody wants.

From 1993 it was put right. The rubbish was covered or carried off, cows moved in to keep the grass short, and pumps let the water over the meadows every spring, as the lake used to do by itself. The birds noticed. They come in their thousands on their way north and south, and many stay for the summer.

It is called Oset, the river mouth, and with Rynningeviken next door it is a nature reserve that you can cycle to from the castle. There are towers and hides to look from. The birds have a very good view of the people in them.`,
      source: 'https://rsis.ramsar.org/RISapp/files/3360236/documents/SE2265_lit1503.pdf',
    },
    letter: {
      name: 'A ring for the letter A',
      icon: '🔨',
      difficulty: 'hidden',
      clue: 'A smith near the castle has two sons who would rather read. One of them needs something round.',
      fact: 'Two sons of a smith in Örebro gave Sweden its Bible. Olaus Petri helped to translate the New Testament in 1526. His brother Laurentius became archbishop, and had the whole book ready in 1541. The first of them also brought in a new letter: å.',
      more: `Swedish had a sound between a and o, and until then people had written it as they pleased. In the New Testament of 1526 it got a letter of its own, an a with a small ring on top. No other language had it. Later the Danes and the Norwegians took it over, but that was another four hundred years.

The boys were born in the 1490s. Their father Peter had a smithy here and could pay for school, and Olaus went on to Wittenberg, where Luther was teaching. The brothers’ ideas were of use to [King Gustav Vasa](vasa), who wanted to be master of the Church.

Olaus also wrote history, and wrote it as he saw it. The king did not care for that. In January 1540 Olaus was sentenced to death, and here in Örebro of all places. The town of Stockholm helped him to pay his way out of it, and he went on writing. The brothers stand in bronze by the church that has his name.`,
      source: 'https://sv.wikipedia.org/wiki/Olaus_Petri',
    },
  },
})

import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Uppsala län',
  kind: 'area',
  tagline: 'A flat plain, a very old university, and one evening a year when everything is on fire and nobody minds.',
  coords: [60.204, 17.971],
  secrets: {
    spanner: {
      name: 'One for all sizes',
      icon: '🔧',
      difficulty: 'easy',
      clue: 'In the south-west, near Enköping, a man in a workshop has lent out all his tools.',
      fact: 'J P Johansson in Enköping had one set of pipe tongs, with one for every size. When a workman took them along to a job, he was left with none. So in 1888 he made one that fits many sizes, and in 1892 the adjustable spanner. Over 100 million have been sold.',
      more: `He had come to Enköping two years earlier to repair machines. Then he found that it paid better to sell a tool than to mend what others had broken.

He took out more than a hundred patents, from pipe tongs to a lamp on a jointed arm. One is for the coffee table: his wife did not care for him picking up sugar with fingers that came straight from the workshop, so he invented sugar tongs. They did not conquer the world. The tongs and the spanner did, and in Enköping there is a museum with all of it.`,
      source: 'https://issuu.com/provlas/docs/9789171265920/s/24065547',
    },
    shoes: {
      name: 'It was not this one',
      icon: '👟',
      difficulty: 'medium',
      clue: 'On the coast in the north-east stand three reactors. Somebody there has just brushed their teeth.',
      fact: 'On 28 April 1986 the alarm went off at the nuclear plant in Forsmark. They looked for a leak and found none. What it had noticed was on people’s shoes, and had come with the wind. That is how the world outside the Soviet Union found out about Chernobyl.',
      more: `It went off for somebody who had just had breakfast and brushed their teeth. The second time too. The third time it was quiet, so it probably needed adjusting. A little later there was a long queue, and nobody got through. One of them lent out a shoe, and it was taken to the laboratory. There were substances on it that did not belong in Forsmark at all.

The staff were told to leave, while a few stayed to look for the fault. By lunchtime the weather service had followed the wind backwards, to the south-west of the Soviet Union. Swedish diplomats asked in Moscow, and were told that nothing had happened. In the evening Moscow said that it had. The accident had been two days before.`,
      source: 'https://sverigesradio.se/artikel/25-years-after-chernobyl-how-sweden-found-out',
    },
    linnaeus: {
      name: 'The flower general',
      icon: '🥁',
      difficulty: 'medium',
      clue: 'South-east of Uppsala somebody has gone out to look at flowers. He has brought a drum.',
      fact: '[Carl Linnaeus](linnaeus), who gave plants and animals their Latin names, taught out of doors. In the 1740s up to 200 students followed him, in loose clothes, with a French horn and kettledrums. Then came a letter from the highest level: this was indecent.',
      more: `Everybody had a job. One wrote things down, one carried a pair of scissors with nets on it, for insects, one shot birds, because there were no good binoculars yet, and one saw to it that the others behaved. They spread out over the fields, and every half hour he called them together to hear what they had found.

In the evening they marched back into town with flowers in their hair, the professor in front, and cheered outside his house: “Vivat Linnaeus!”, long live Linnaeus. After the letter the walks went on, more quietly and better dressed. Eight of his routes are marked, and you can still walk them. Drums are not included.`,
      source: 'https://linnestigarna.se/?p=605',
    },
    tools: {
      name: 'The day the builders went home',
      icon: '🔨',
      difficulty: 'hidden',
      clue: 'In the white castle by the lake in the south, somebody is late for work. By about 350 years.',
      fact: 'The count who was building Skokloster Castle died in 1676, before it was ready. When the news came, the builders put down their tools in the great hall and left. The hall is still not finished, and the tools are still there.',
      more: `It was going to be a banqueting hall of 325 square metres. Now it is known as the Unfinished Hall, with bare brick and the first rough plaster. There is no other building site from the 1600s in Europe that has come down to us so complete: several hundred tools, and a dozen books on how to build.

The heir had other castles and did not need another ballroom. In 1701 it was decided that the things in the castle must never be split up, so nobody tidied. The rooms that did get finished were named after cities, with a picture of the city over the door, so that guests could find their way back to bed.`,
      source: 'https://shm.se/?p=876',
    },
  },
  sights: {
    mounds: {
      name: 'The royal mounds, or Atlantis',
      icon: '🔱',
      fact: 'These three mounds were raised for kings some 1,400 years ago. In the 1670s Professor Olof Rudbeck announced that they were rather more: the capital of Atlantis. He needed four thick volumes to prove it. Nobody else has found it yet.',
      more: `He was no fool. As a young man he had found out how lymph runs through the body. He laid out Uppsala’s first botanical garden and put a dome with an anatomy theatre on the roof of the university. Then he read Plato, looked out of the window, and thought that it all fitted. He also worked out that Adam and Eve had spoken Swedish.

One thing he got right. He looked at which layer of earth a thing lay in, to tell how old it was. That was well before its time, and every archaeologist does it now.

In 1702 most of Uppsala burnt. Rudbeck, past 70, stood on a roof and shouted orders to the firefighters while his own house went up in flames.`,
      source: 'https://www.uu.se/en/about-uu/history/olof-rudbeck',
    },
    bruk: {
      name: 'Lövstabruk',
      icon: '⚒️',
      fact: 'In the 1700s the best iron in England came from these woods. An L in a ring, stamped into the bar, meant that it was from here. It was shipped from the small port of Öregrund, and English buyers made that into “Oregrounds iron”.',
      more: `It went into the steel for knives and forks in Sheffield. The ore from the mine at Dannemora was unusually pure, and the smiths knew a method from Wallonia, in what is now Belgium. The owner, Louis De Geer, had brought them here in the 1600s.

There is a dark side to it too. Steel from this iron became the machetes that enslaved people had to work with in Jamaica, and De Geer had himself helped to start Sweden’s own slave trade.

In 1719 the Russian navy burnt the whole place down. It was built up again on the same plan: a manor, a pond, and one long straight street. Around 1,300 people lived here then, and fewer than a hundred do today. It looks like a painting. It was not quite one: the workers were paid in housing and grain, and nearly all of them were in debt to the owner.

The last iron was made in 1926. At Österbybruk, to the south, one Walloon forge still works, the only one there is.`,
      source: 'https://en.wikipedia.org/wiki/Oregrounds_iron',
    },
  },
})

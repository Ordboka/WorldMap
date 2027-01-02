import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Höga kusten',
  kind: 'area',
  tagline: 'Red hills straight out of the sea, islands with one harbour each, and a mountain with a crack right through it.',
  coords: [63.13, 18.7],
  secrets: {
    deep: {
      name: 'The mountain that fits in the sea',
      icon: '⚓',
      difficulty: 'easy',
      clue: 'Far out in front of the islands lies a small boat, all alone. Somebody in it wants to know how deep the water is, and has brought something to measure with.',
      fact: 'Out here is Ulvödjupet, the deepest place in the [Bothnian Sea](bothnian), between Sweden and Finland: 293 metres. [Skuleberget](skuleberget), the steep red mountain by the main road, is 295 metres high. If you dropped it in, there would be two metres left to stand on.',
      more: `The name means “the Ulvö deep”. It lies about 28 kilometres south-east of the [Ulvö islands](ulvo), the last ones before the open sea, so this map would need a bit more sea to show it in the right place.

The High Coast has its name from what you can see: hills that go straight up from the water, up to 280 metres and more. But the land is just as steep below. Between the hills on the shore and the holes in the sea floor there is more than half a kilometre up and down, and the water hides the second half.

Scientists have come here to take samples since 1934. They use a proper instrument, and put the mountain back afterwards.`,
      source: 'https://www.lansstyrelsen.se/download/18.8cd5a1b19362fb4fc22e20/1732538354235/H%C3%B6ga%20Kustens%20v%C3%A4rden%20%E2%80%93%20Nul%C3%A4gesbeskrivning%20av%20H%C3%B6ga%20kusten%20som%20riksintresse.pdf',
    },
    cave: {
      name: 'Nobody would have heard of him',
      icon: '🪨',
      difficulty: 'medium',
      clue: 'In the red cliff of Skuleberget, above the main road, is a round hole. Three men are on their way up to it. The one in the middle is writing something down.',
      fact: 'In 1732 the botanist [Carl Linnaeus](linnaeus) wanted to see this cave, and climbed up on his hands and knees. He had just moved over to follow the other guide when a boulder came down exactly where he had been. Otherwise, he wrote, nobody would ever have heard of him.',
      more: `He was 25, and on his way to [Lapland](lapland) in the far north, to write down what grew there and how people lived. It took him some trouble to find two men who would show him the way. They had told him that it could not be done. Soon after the first rock came a second, and he was not quite sure that the man above had not helped it along.

When he got there he was not impressed: “a mere cavern”, with ferns outside. The man who missed the boulder went on to give plants and animals the Latin names they still have.

[King Charles XI](karl11) had also been here, so it is called the King’s Cave. It is called the Robbers’ Cave too. Robbers are said to have hidden here and waited for travellers on the lonely road through the forest. No trace of them has been found. What archaeologists did find was left by hunters and fishermen of the Stone Age.`,
      source: 'https://gutenberg.org/files/34779/34779-h/34779-h.htm',
    },
    barrel: {
      name: 'Nine for us, one for the king',
      icon: '🛢️',
      difficulty: 'medium',
      clue: 'In the bay at the north end of Ulvön a boat has come in, with the whole family and a cow. A man with a fine hat is there already. He is counting.',
      fact: 'Every spring families from Gävle, more than 250 kilometres south, sailed up here with children, cows and all, and fished until autumn. From 1557 only they were allowed to. For that the king wanted every tenth barrel of salted herring.',
      more: `They did it for more than four hundred years. The houses here in Sandviken, at the north end of the island, were summer houses for work: the fish on the ground floor, the maids and farmhands in the loft above it.

Nobody else was allowed to fish along the coast, but the farmers around here had a use for the visitors all the same. They bought salt from them, secretly, because the towns nearby had seen to it that this was forbidden too.

The right was abolished in the 1770s. Many of the families still came, and in the end some of them stayed. The last one sailed to Trysunda in 1899.`,
      source: 'https://en.wikipedia.org/wiki/G%C3%A4vle_fishermen',
    },
    beard: {
      name: 'The beard in the forest',
      icon: '🌲',
      difficulty: 'hidden',
      clue: 'In the forest of Skule, behind the first hills, one old spruce has a long, pale beard. Somebody walks around it with a metal detector.',
      fact: 'This is the longest lichen in the world: it can hang down for several metres. In 1984 scientists marked 355 bearded trees here with small metal plates in the ground. In 2021 they came back with a metal detector to see how the beards were doing.',
      more: `Not very well. On four of five marked trees the beard was gone. But it had moved in on 207 others.

It is called Methuselah’s beard, or långskägg in Swedish, “long beard”. It has no roots and drinks the air, so it wants old, damp spruce forest that has not been cut down or burnt. When it moves house, a piece breaks off and is blown to the next tree. In 37 years they did not get further than a few metres.

It was probably the first tinsel. The glittering strings on Christmas trees are a copy of it. The real thing is protected by law, so please let it hang.`,
      source: 'https://idw-online.de/en/news819957',
    },
  },
  sights: {
    crack: {
      name: 'Slåttdalsskrevan',
      icon: '⛰️',
      fact: 'A mountain with a slice missing: 200 metres long, up to 40 metres deep, and 8 metres wide. It was never empty until the sea came. Black rock had filled it for more than a billion years, and it was softer than the red rock on both sides.',
      more: `About 1,200 million years ago the red granite cracked. Something hot and liquid came up from below, filled the crack and turned into dark, hard stone, called diabase. Hard, but not as hard as the granite around it.

Then came frost, one ice age after the other, and in the end the waves, because this mountain once stood with its feet in the sea. They picked the filling out and left the slice open.

You can walk through it, on boulders, with a wall of forty metres on either side. It is cool in there even in July. The hill is the highest in [Skuleskogen](skuleskogen), a national park since 1984.`,
      source: 'https://www.naturkartan.se/en/vasternorrlands-lan/slattdalsskrevan',
    },
    chapel: {
      name: 'The chapel that says 1622',
      icon: '⛪',
      fact: 'The door of the old chapel in [Ulvöhamn](ulvo) says 1622. Then somebody drilled into the walls and counted the rings in the wood. The trees were still standing in 1626. It is still the oldest fishermen’s chapel in the county, only not quite as old as it says.',
      more: `The logs are unusually good. The trees began to grow at the end of the 1300s, and were over two hundred years old when the fishermen from Gävle cut them down.

Outside it is a plain red house. Inside, every wall and the whole roof are painted. A farmer from the island, Roland Johansson Öberg, did it in 1719, with apostles, the prodigal son and his pigs, and fishermen in their boats with Jesus on the beach.

On Sundays no boat was allowed to enter the harbour during the service, and nobody was to set out before the bell rang. In 1888 they got permission to pull the chapel down. Two years later [King Oscar II](oscar2) came by, saw the paintings, and gave 200 kronor to keep it.`,
      source: 'https://www.svenskakyrkan.se/harnosandsstift/virket-i-vaggarna-gav-ny-kunskap-om-fiskarkapellen-',
    },
    light: {
      name: 'Högbonden',
      icon: '🏮',
      fact: 'The lighthouse was lit in 1909, on top of a cliff out in the sea. Three men worked in it. With their families there were 21 people up here at most, in one house, and the school was in the attic.',
      more: `There is a well, a small cableway for everything that is too heavy to carry up, and a sauna. The potatoes grew on the island next door, because there is hardly any soil on this one.

It is the second highest place for a lighthouse in Sweden: the lamp is 75 metres above the sea. From 1952 one keeper looked after it alone, and since 1963 it has done without him.

The house stood empty until 1986. Now it is a hostel, and in summer it is full again. When the wind is strong the boat cannot land, and then you stay a little longer.`,
      source: 'https://www.lansstyrelsen.se/vasternorrland/besoksmal/naturreservat/hogbonden.html',
    },
    trysunda: {
      name: 'Trysunda, and its goats',
      icon: '🐐',
      fact: 'The fishing families on Trysunda kept goats, and the goats ate the whole harbour bare. In 1886 the island had one field of potatoes, with a fence around it. The fence was not there to keep the goats in. It was there to keep them out.',
      more: `The people took their share too: in the 1870s alone they felled some 15,000 trees, for firewood and houses.

Now the goats are gone, and the forest has come back. It has come back so well that sheep are hired from the mainland to eat some of it.

Trysunda means “three sounds”. When the fishermen from Gävle built the village in the 1500s, three ways led in to the harbour. The [land has come up](rebound) since then, and only one is left. But the village still stands around the water in a half circle, red and white, and hardly anything has changed. In the 1600s chapel Saint George has been fighting the dragon since 1711.`,
      source: 'https://geodata.naturvardsverket.se/handlingar/rest/dokument/274975',
    },
  },
})

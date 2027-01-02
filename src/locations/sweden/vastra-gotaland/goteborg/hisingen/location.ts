import { defineLocation } from '@/core/types'

export default defineLocation({
  name: 'Hisingen',
  kind: 'area',
  tagline: 'The far side of the river, where the ships came from. It is an island, and it would like you to remember that.',
  coords: [57.7092, 11.9318],
  was: ['sweden/vastra-gotaland/goteborg#volvo'],
  sights: {
    kran: {
      name: 'The crane with a pension',
      icon: '🏗️',
      fact: 'The shipyard at Eriksberg got this crane in 1969, for some of the biggest ships in the world. It could lift 450 tonnes. Ten years later the yard had closed. In 1993 people began to jump off it instead, with a rubber band round their ankles.',
      more: `The plan was to put together ships of half a million tonnes in the dock under it. Then oil grew dear, world trade slowed down, and Japan built ships for less. In 1975 the state bought the whole yard, with its 6,000 workers, for 1,000 kronor. The last ship was delivered in 1979.

Cranes like this seldom grow old. The one in Uddevalla became scrap. The one in Malmö was sold to South Korea for one dollar. This one was left standing, and thieves took the copper out of it. Since 2012 it is protected by law, so nobody may move it, rebuild it, or change the yellow and green inside.

It used to roll along the dock on rails. Now it is welded to them, so it will not get any ideas.`,
      source: 'https://sv.wikipedia.org/wiki/Eriksbergskranen',
    },
    varvet: {
      name: 'The Manor and the Croft',
      icon: '🚢',
      fact: 'In 1933 no shipyard in the world launched more tonnes of ship than Götaverken, here by the river. People in Göteborg called it the Manor. The yard at Eriksberg was the Croft. A job at either was something to be proud of, but the Manor was finer.',
      more: `It began across the river, in the middle of town. Alexander Keiller from Scotland had a workshop there from 1841, and wanted a slipway straight over the street to the water. The town was not so keen.

So in 1855 he bought reeds on Hisingen. There was hardly any firm ground. You could only walk there at low water, or on the ice, and everybody else came by boat. They filled in the reeds for years. In 1868 the first ship was launched on this side.

In its first hundred years the yard built 605 ships. In the 1970s the orders stopped coming. Repairs went on until 2015, and some of the cranes still stand on the quay with nothing to do.`,
      source: 'https://sv.wikipedia.org/wiki/G%C3%B6taverken',
    },
    karla: {
      name: 'The tower on tiptoe',
      icon: '🏙️',
      fact: 'Karlatornet is the tallest building in the Nordic countries: 246 metres. Below it lie forty to fifty metres of soft clay. So it stands on 58 legs of concrete, each two metres thick, that go right through the clay and down into the rock.',
      more: `Much of Göteborg stands on clay, and builders here have stories about it. The deepest parts of this tower are about seventy metres below the street.

The name comes from Karlavagnen, which is Swedish for the Plough, or the Big Dipper. Its neighbours are called after other things in the sky: Cassiopeja, Auriga, Virgo and Lynx.

It took a while to get up there. The work began in 2018, and then it stood still until somebody had found the money. In September 2022 it passed the Turning Torso in Malmö, which had been the tallest until then. Malmö has not said much about it.`,
      source: 'https://www.heidelbergmaterials.com/en/node/21089',
      // On its roof the marker would hang in front of the one on the hill.
      at: [2, 0.3, 2.1],
    },
    bron: {
      name: 'Ships after six, please',
      icon: '🌉',
      fact: 'The middle of Hisingsbron goes straight up, like a lift, to let ships through. But not in the rush hour: then the trams go first. One evening in March 2023 it stuck up there for an hour and a half. People lost their patience, and climbed over the gap.',
      more: `Closed, there are 12 metres of air under it. Open, there are 28. On weekdays it stays shut from six to nine in the morning and from three to six in the afternoon, unless there is an emergency. Otherwise the cars have to wait for eight to twelve minutes.

The bridge before it, Götaälvbron, was from 1939. It was higher, but it was worn out. It could not be taken down first, because then Hisingen would have had no trams. So the new one was built next to it, and opened in 2021.

It is called Hisingsbron after a still older bridge, which was pulled down in 1968. The sea is one way, and the other way a ship can go on to [Vänern](vanern), the biggest lake in Sweden.`,
      source: 'https://trafiken.nu/goteborg/bridge-information/',
    },
    bastu: {
      name: 'The Sweat Church',
      icon: '🧖',
      fact: 'This sauna in the old harbour is dressed in used sheet metal. The walls of its changing room are 12,000 old bottles. It costs nothing, if you book. Göteborg already had a Fish Church, so this one became Svettekôrka: the Sweat Church.',
      more: `It was only meant as a try. A group of architects from Berlin, Raumlabor, built it together with people who live here, to find out what one could do with an empty harbour. That was in 2014 and 2015. In 2024 it was worn out, and was built again exactly as it was, with the old metal on the outside. There is room for 25 people, and a lift.

Next to it you can swim in pools in the harbour. Two of them have salt water, and that comes from below: the river is fresh on top, but the sea creeps in along the bottom, and a pump brings it up.

The name won a competition. In Göteborg the worst pun usually does.`,
      source: 'https://www.goteborg.com/platser/bastun-i-frihamnen',
    },
    ramberget: {
      name: 'The giants who were friends',
      icon: '⛰️',
      fact: 'A giant lived on Ramberget, and his friend on a hill across the river. But that one began to cart stone to a church. So the giant up here threw a rock and smashed the cart. Back came the top of a hill, and it hit Ramberget so hard that it cracked.',
      more: `People used to tell it like that. What they know now is that the ice did it. It came from the north-east, polished one side smooth, and tore the rock off on the other.

The name means the raven’s mountain, and ravens still nest here. It is 87 metres high, and you can see the whole city from the top.

In 1906 James Keiller, who had owned the shipyard below, gave the hill to the city. It was to be a park for ever, with his name on it. At the opening in October 1908 a thousand schoolchildren stood with flags and sang. Everybody had come up for the famous view. There was fog, and nobody saw a thing.`,
      source: 'https://sv.wikipedia.org/wiki/Keillers_park',
    },
    farja: {
      name: 'The ferry that costs nothing',
      icon: '⛴️',
      fact: 'The ferry between the city and Lindholmen is free for everybody, and so is your bicycle. It takes six minutes. There is room for 80 bicycles, and none of them has to turn round: you roll on at one end, and off at the other.',
      more: `The city pays. The slower boats, which zigzag down the river to Eriksberg and Klippan, want a ticket like a tram.

Those are called Älvsnabben, “the River Quick”. So when this one started, in 2001, it had to be Älvsnabbare: “the River Quicker”. It has been free since 2011.

The boats have women’s names with “älv”, the river, hidden in them: Älveli, Älvfrida and Älv-Vira. The one that can run on electricity is Elvy. That sounds just the same, but “el” is the Swedish word for electricity.`,
      source: 'https://en.wikipedia.org/wiki/%C3%84lvsnabben_(ferry_line)',
    },
  },
  secrets: {
    volvo: {
      name: 'The first Volvo, in reverse',
      icon: '🚙',
      difficulty: 'medium',
      clue: 'West of the raven’s rock there are flowers in front of a factory gate. Everybody is standing on the right side of the car. Or so they think.',
      fact: 'On the morning of 14 April 1927 the first Volvo of all was to roll out of the factory on Hisingen. The engineer put it in first gear, pressed the pedal, and went backwards. A gear in the rear axle had been put in the wrong way round.',
      more: `They took the axle apart, turned the part round and tried again. Shortly before ten the car drove out through the gates, forwards this time, and Volvo has counted its birthday from that moment.

The car was open, dark blue and black, with a frame of wood, and by now everybody calls it Jakob. An open car was perhaps not the first thing you would think of for Sweden, and certainly not for Göteborg. The one with a roof sold better.

The name was chosen before there was a car. Volvo is Latin for “I roll”. It does not say in which direction.`,
      source: 'https://www.volvogroup.com/en/about-us/heritage/stories-from-the-archive.html',
    },
    rambo: {
      name: 'Rambo was an apple',
      icon: '🍎',
      difficulty: 'medium',
      clue: 'A hero with a red band round his head, and he grows on a tree.',
      fact: 'Around 1640 Peter Gunnarsson from Hisingen sailed to America with a box of apple seeds. He called himself Rambo, most likely after this hill, and so did his apple. Three centuries later a writer was eating one, while he looked for a name for his hero.',
      more: `The writer was David Morrell, and the book was First Blood. His wife had come home with a bag of apples. He took a bite and asked what they were called. “Rambo,” she said. He thought it sounded like force. Sylvester Stallone did the rest.

Peter had gone to [New Sweden](newsweden), a small colony by the Delaware river, and he stayed. More than a hundred years later his grandson told a Swedish traveller about the box of seeds.

The apple is green and yellow with red stripes, and good for nearly everything. It had been forgotten in Sweden. After the year 2000 it came back, with help from an American by the name of Herbert Rambo.`,
      source: 'https://en.wikipedia.org/wiki/Rambo_apple',
    },
    hack: {
      name: 'The hedge that won the league',
      icon: '⚽',
      difficulty: 'easy',
      clue: 'The ball has gone into it again. It does not mind.',
      fact: 'In 1940 some boys of fourteen or fifteen started a football club here. They wanted to call it Kick, but that name was taken. So they looked around, and called it Häcken, “the Hedge”, after the one along their pitch. In 2022 the Hedge was champion of Sweden.',
      more: `There was not much else to name it after. They played on an empty plot with a wooden shed, a few chestnut trees and one long hedge. In their first season they won a match by 13 to 0.

It took them 82 years to win the league. On the way they did something that may be bigger: in 1975 they held a tournament for young people, and 275 teams came. The Gothia Cup is still theirs, and fills the whole city with football every summer.`,
      source: 'https://sv.wikipedia.org/wiki/BK_H%C3%A4cken',
    },
    grans: {
      name: 'Norway began at the brook',
      icon: '🛡️',
      difficulty: 'medium',
      clue: 'Two men with spears guard something that you could jump over.',
      fact: 'For centuries Hisingen had two kings. This brook, Kvillebäcken, was a piece of the border: Sweden on the west bank, Norway on the east. Most of the island was Norwegian. Only in 1658 did it all become Swedish, and the brook could be just a brook.',
      more: `The Swedish quarter was the parishes of Lundby and Tuve. All the rest belonged to the king of Norway, who from the end of the Middle Ages was the king of Denmark too. At the peace of Roskilde he had to give it up. You can still see it on the map: most of Hisingen counts as [Bohuslän](bohuslan), and the old Swedish corner as Västergötland.

The brook is guarded even now, but for another reason. In the water grows a thin green weed called hairlike pondweed. In Sweden it is found only here in Göteborg and in a few places far south, and nowhere is there as much of it as in this brook. It may not be picked, and whoever wants to build next to it has to count it first.`,
      source: 'https://sv.wikipedia.org/wiki/Kvilleb%C3%A4cken',
    },
    banan: {
      name: 'Black bananas',
      icon: '🍌',
      difficulty: 'easy',
      clue: 'Something yellow is waiting on the longest pier.',
      fact: 'Sweden got a banana company in 1909. The first load arrived frozen and black, and only a few could be sold. By 1930 the Swedes ate ten thousand tonnes a year. The boats unloaded here, at the Banana Pier. The last one left in December 2000.',
      more: `The secret was to keep them at 14 degrees all the way. Colder, and they turn black. Warmer, and they are ripe before they get there. They travelled green, and were put in a warm room on the pier until they were yellow.

On maps the pier has a more serious name, Södra Frihamnspiren. Nobody uses it. Bananas come to Sweden in ordinary containers now, and the pier has concerts instead.`,
      source: 'https://portgot.maglr.com/history/20th-century',
    },
    stjarna: {
      name: 'Sober, sweet and silver',
      icon: '🎬',
      difficulty: 'medium',
      clue: 'A house named after the evening star. It gets dark in there so that you can see.',
      fact: 'A club of young people who did not drink built this house in 1903 and called it Aftonstjärnan, “the Evening Star”. In 1915 they let the hall for films. Later somebody boiled sweets in it. Now it shows films again, and no cinema in Göteborg is older.',
      more: `The first house they had here burned down in 1902. Nine months later the new one was open. It was a place for meetings, for dancing and for a cup of coffee, in a part of town where nearly everybody worked at the yard.

After the sweets it was a store, and in the 1980s it was nearly pulled down. The neighbours wanted it back. They did it up as it had been, and opened it again in 1994. The first film was Cinema Paradiso, which is about a small old cinema that everybody loves.`,
      source: 'https://sv.wikipedia.org/wiki/Aftonstj%C3%A4rnan_(teater)',
    },
    blanka: {
      name: 'A castle for breakfast',
      icon: '👑',
      difficulty: 'hidden',
      clue: 'Look on the rock with the little wooden houses, for what is not there any more.',
      fact: 'On this rock stood a royal castle. King Magnus gave it to his wife Blanka as a morning gift, which a bride got after the wedding night. It is gone, but Swedes still bounce children on their knee and sing her name: “Rida, rida ranka, the horse is called Blanka.”',
      more: `They were married in 1335. Blanka came from Namur, in what is now Belgium, and Magnus was king of Sweden and Norway at once. So it was handy to have a castle just here, where the two met. Blanka got other castles too. It was her insurance: if he died, she had something of her own.

The castle was left to fall down. In 1789 there were sixteen guns on top of what was left. Then the shipyard let its workers build small wooden houses on the rock, wherever there was room, and the last walls went too. Under the lanes some of it is still there.

The song is much younger than she is. It was written in the 1800s, and it made her the best known queen in every nursery.`,
      source: 'https://carlotta.goteborgsstadsmuseum.se/carlotta/web/image/blob/853025/Arkeologisk%20rapport%202014_12.pdf',
    },
    kugge: {
      name: 'The house with a sun hat',
      icon: '⚙️',
      difficulty: 'easy',
      clue: 'It is red and round, it has teeth, and something walks round and round on its head.',
      fact: 'This house is called Kuggen, “the Cog”. Every floor sticks out further than the one below, so the house stands in its own shade. Around the top goes a big screen on rails. It follows the sun all day, and nobody has to get up to draw the blind.',
      more: `It belongs to the university of technology, Chalmers, and was finished in 2011. The architect was Gert Wingårdh. The outside is glazed clay in six kinds of red and one green, and it looks different depending on where you stand. The colours were taken from what stands around it.

The windows are triangles, cut so that the daylight gets as far into the house as it can, even when the sun stands low. In a Swedish winter it does little else.`,
      source: 'https://divisare.com/projects/164066-wingardhs-kuggen',
    },
    ruin: {
      name: 'The first Göteborg',
      icon: '🏘️',
      difficulty: 'hidden',
      clue: 'West of the crane lie a few stones in the grass. They are older than the city.',
      fact: 'Göteborg was first built here, on Hisingen, in 1603. The king wanted trade, so he asked the Dutch to come, and gave them good terms. A hundred houses stood here when the Danes burned it all down in 1611. The next Göteborg was built across the river.',
      more: `King Karl IX chose the spot because there was a fortress just across the water. It was to look after the town. But the walls around the town itself were not ready when the war came.

The traders were to bring in money for the crown, and the crown needed it for wars in Poland and Russia. There were churches and a town hall. What is left is the foundation of one church, on a hill by the river.

When Karl’s son tried again, ten years later, he moved a little way up the river, and dug a moat first. So the proud city on the other side is really Göteborg number two. People on Hisingen do not mind telling you.`,
      source: 'https://sv.wikipedia.org/wiki/F%C3%A4rjestaden,_G%C3%B6teborg',
    },
  },
})

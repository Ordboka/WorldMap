import { defineLocation } from '@/core/types'

// Northern Sámi names: Ábeskovvu (the village), Ábeskoeatnu (the river), Čuonjávággi (Lapporten), Njullá (the mountain with the lift).
export default defineLocation({
  name: 'Abisko',
  kind: 'area',
  tagline: 'A gate made by ice, a hole in the clouds, and more than four hundred kilometres to walk.',
  coords: [68.349, 18.83],
  secrets: {
    bluethroat: {
      name: 'The song thief',
      icon: '🐦',
      difficulty: 'easy',
      clue: 'On top of a bush by the lake sits a small bird with a bright blue bib. Listen. Is that a clock?',
      fact: 'The bluethroat borrows other birds’ songs and mixes them into its own. In Kilpisjärvi, in Finland, they have been heard to imitate almost fifty other kinds of birds. They can also do the ticking of a clock.',
      more: `It spends the summer in wet birch woods and willow bushes, and sings through the light nights. In the old days people believed that it carried a small bell, and called it the bell bird.

In autumn it leaves for the south-east, up to 5,000 kilometres away. If you hear something you cannot place, it may not be from around here.`,
      source: 'https://www.arcticcentre.org/EN/arcticregion/Flying-Arctic/Bluethroat',
    },
    moth: {
      name: 'The hungry years',
      icon: '🐛',
      difficulty: 'medium',
      clue: 'In the birch wood east of the village, between the road and the mountains, somebody is having lunch. Leaf by leaf.',
      fact: 'In 1954 and 1955 small green caterpillars ate every leaf in this valley. They turn into the autumnal moth, and about every ten years there are far too many of them. Many trunks died. Then new shoots came up from the same roots.',
      more: `That is why a mountain birch so often has several thin trunks from one root. The old ones go, and the young ones are waiting below.

The trees that got through it even did well. For ten years and more they grew faster than before, with less company and more light.

The moth itself is grey, and a poor flier. It comes out in September, when the leaves are yellow, and lays its eggs on rough bark. There they sit through the winter, and hatch when there is something to eat again.`,
      source: 'https://pub.epsilon.slu.se/id/document/913',
    },
    ice: {
      name: 'Waiting for the ice',
      icon: '🧊',
      difficulty: 'medium',
      clue: 'On the shore below the research station somebody stands with a notebook, looking at the lake. There is something they do not want to miss.',
      fact: 'Every spring somebody goes out to look at the lake, and writes down when the ice has gone. The research station has done it for more than a hundred years, and the oldest note is from 1873. The lake is not frozen for as long as it used to be.',
      more: `The lake is [Torneträsk](tornetrask), 168 metres deep and almost seventy kilometres long. The ice is often about a metre thick. In 1966 it got to 112 centimetres.

The first research station stood further west, at Katterjokk, in a small house. It burned down in 1910. The new one opened here, and the weather has been written down since 1913: wind, sun, snow, rain, and how warm the ground is. The first observers went out in all weathers with a pencil, and their books still exist.

Instruments do most of it now. But the ice is still watched by people, because it is hard to explain to an instrument what “gone” means.`,
      source: 'https://www.polar.se/en/news/2022/over-100-years-of-meteorological-measurements-in-abisko/',
    },
    treeline: {
      name: 'Trees on the march',
      icon: '🌳',
      difficulty: 'hidden',
      clue: 'High on the side of Nuolja, above the last birch, stands a small red flag. Somebody has come back for it.',
      fact: 'In 1917 the botanist Thore Fries began to walk up Nuolja and write down what grew, and where. He went up some 150 times. A hundred years later others walk the same line, with his notes. The birches now grow 30 to 40 metres higher up.',
      more: `He had marked out a line from the lake to the top, through birch forest, bushes and bare mountain. For three summers he noted where the snow lay and when each plant came into flower.

In 2017 scientists found the line again and started over. They have about twenty kinds of plants to keep an eye on, and anybody may walk along the trail and compare what they see with what he saw.`,
      source: 'https://www.eurekalert.org/news-releases/511326',
    },
  },
  sights: {
    lapporten: {
      name: 'Lapporten', at: [-4.5, -10.6, 3.9], size: [5, 4],
      icon: '⛰️',
      fact: 'A glacier filled this valley and ground it into a U, so even that it looks as if somebody had planned it. In 2021 four Germans stretched a line from one side to the other, 2.1 kilometres long, and walked across. The ground was up to 600 metres below.',
      more: `It took two days to get the line in place. Nobody had ever walked a longer one. The first of them who came all the way without a fall was followed by the other three.

In [Northern Sámi](sami) the valley is called Čuonjávággi: čuonjá is a goose, and vággi is a valley in the mountains. The Swedish name means “the gate to [Lapland](lapland)”. The mountain on the right is Nissončorru, 1,738 metres high. The floor of the gate is some 800 metres lower, with a lake in the middle.

You can walk through it without a rope. There is no marked path, but it is hard to miss.`,
      source: 'https://www.voanews.com/a/6117561.html',
    },
    nuolja: {
      name: 'A hole in the clouds', at: [7.42, 9.93, 2.45], size: [1.4, 1.2],
      icon: '🌤️',
      fact: 'Wet wind comes in from the Atlantic, and the mountains on the border wring it out. When it gets to Abisko there is often nothing left but a hole in the clouds. With about 300 millimetres of rain and snow a year this is the driest place in Sweden.',
      more: `Riksgränsen, thirty kilometres to the west, gets three times as much. People there have snow. People here have sky.

They call it the blue hole, and by night it is a black one with stars in it. That is what the visitors come for: northern lights are no rarer above the clouds elsewhere, but you do have to see them. A chairlift takes you up Nuolja, or Njullá in [Northern Sámi](sami), twenty minutes in the dark, to the Aurora Sky Station 900 metres above the sea.`,
      source: 'https://www.smhi.se/kunskapsbanken/meteorologi/regn/regnskugga',
    },
    kungsleden: {
      name: 'The King’s Trail', at: [4.1, 7.25, 0.95], size: [0.8, 0.8],
      icon: '🥾',
      fact: 'Kungsleden starts at this gate and ends in Hemavan, more than 400 kilometres further south, all of it through the mountains. Where the ground is wet there are planks to walk on. Where there is a lake, there may be a boat, and then you row.',
      more: `When the railway came in 1902, the Swedish Tourist Association saw its chance. The first huts were up in 1907. For a while the path was called Alesvaggeleden, and in 1928 it got a name that people could remember.

The huts lie a day’s walk apart, 9 to 22 kilometres, with beds, a stove, and blankets. In one place they stop: for about 130 kilometres there is no hut at all, and you carry your own.

Some take a month and do it in one go. Others do a piece every summer, and take thirty years.`,
      source: 'https://en.wikipedia.org/wiki/Kungsleden',
    },
    hotel: {
      name: 'The hotel that came by train', at: [3.02, 8.5, 0.8], size: [1.1, 0.6],
      icon: '🧱',
      fact: 'Abisko got a railway in 1902, and a road only in the 1980s. So when the old tourist hotel had burned down, the new one had to come by train. A piece of track was laid just for the building site, and in 1952 the brick hotel was finished.',
      more: `The old hotel burned one night in April 1949. The new one was built of brick, which burns less well.

The extra track was about a hundred metres long and had a signal of its own, so that nothing on its way to the coast would run into the building materials.

The road between Kiruna and Narvik was not finished until 1984. Before that you took the train, or drove a very long way round through Finland. Even now the train stops right behind the hotel.`,
      source: 'https://digitaltmuseum.se/021018100844/abisko-turiststation',
    },
  },
})

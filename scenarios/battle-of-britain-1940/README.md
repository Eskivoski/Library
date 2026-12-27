# Battle of Britain · London, 15 September 1940

This local pilot takes one encounter from the first of two major daylight raids on London that Sunday. It leaves out the afternoon raid and most of the forces present. The selection, colours and game parameters are proposals for playtesting.

## Who appears on the board

| Seat | Counter | Historical reference | Library type |
| --- | --- | --- | --- |
| Royal Air Force (`raf`) | 504 Sqn | No. 504 (County of Nottingham) Squadron | [Hawker Hurricane](../../units/air/hurricane.json) |
| Luftwaffe (`lw`) | KG 76 | Kampfgeschwader 76 | [Dornier Do 17](../../units/air/do17.json) |

The [RAF Museum account by curator Peter Devitt](https://www.rafmuseum.org.uk/blog/citizen-airman-2-ray-holmes/) connects both formations and aircraft types over London. It includes a contemporary diary and a reproduction of the squadron report. The [Royal Air Force squadron commemoration](https://www.raf.mod.uk/our-organisation/stations/raf-wittering/news/504-county-of-nottingham-squadron-remembers-war-hero/) independently places a 504 Squadron Hurricane and Dorniers over London on that date. It does not identify the German formation. The museum supplies that attribution.

One counter stands for participants from each named formation. A squadron and a Geschwader differ in scale. The counters imply neither equal strength nor the presence of every member. The [deployment](deployment/units.json) keeps these names separate from the reusable aircraft types. The original, stylised paths and [model colours](../../units/README.md) distinguish the pieces at small sizes. They make no claim about period markings. [Scenario colours](colors.json) control the chart and interface in both contrast modes.

## Reading the map

The [RAF Museum's account of the day](https://www.rafmuseum.org.uk/documents/podcasts/transcripts/15_Sept_Podcast.pdf) distinguishes the two raids and places the first in the Kent coast and London area. Devitt also describes Hendon and the Pas de Calais. The [map](map.json) uses rounded geographic anchors in decimal degrees, north and east positive.

- **Hendon** represents the squadron's documented home at the time.
- **[Calais](https://www.insee.fr/fr/metadonnees/geographie/commune/62193-calais)** is a board marker for the French side of the Channel. The schema calls this a base. No claim is made that KG 76 was stationed in Calais.
- **London** and **Kent** are two selectable areas anchored near central London and Maidstone respectively. They are game choices rather than historical sector boundaries. The points do not trace a flight or reproduce a wartime chart.

The [Imperial War Museums guide to Duxford](https://www.iwm.org.uk/sites/default/files/files/2020-09/OPS_BLOCK_Largeprint.pdf) describes the map table and blocks used by staff in 1940. This is the period reference for representing groups as pieces on a map. The four anchors are editorial approximations. No chart artwork, geographic boundaries or museum illustrations are included.

## Playing the proposal

The [manifest](scenario.json) requests `air.sector` v1 in local mode only. Each seat chooses one sector per round. Matching choices award the RAF a point and different choices award the Luftwaffe a point. [Four rounds](objectives.json) at [one point each](deployment/balance.json) permit a draw. Two choices give each seat an equal chance under independent uniform play. No balance study is implied.

Rounds have no clock equivalent. Scores describe the players' choices only. The game makes no estimate of losses, historical outcomes or the civilian impact of the raids.

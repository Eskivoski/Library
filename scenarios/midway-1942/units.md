# Midway 1942 Unit Catalogue

The figures and starting forces below describe the [Midway AI 015 standalone build](https://github.com/Eskivoski/Midway/blob/280ebcc1a548d8f31bf80442b464652f500baea0/Single%20Player/Midway-AI-015.html). The IC 004 server uses the Library's [naval](../../units/naval/), [air](../../units/air/), and [land](../../units/land/) definitions. [Download the playable package](https://github.com/Eskivoski/scenarios/tree/main/midway-1942).

## Counter references

- Both Yorktown Wildcat entries refer to VF-3 as their historical squadron. Each entry represents a separate game group. Its count and starting position still come from the deployment. The action report documents VF-3's F4F-4s aboard Yorktown. [USS Yorktown action report](https://www.history.navy.mil/research/archives/digital-exhibits-highlights/action-reports/wwii-battle-of-midway/uss-yorktown-action-report.html).
- Yorktown (CV-5) sailed with TF 17. Enterprise (CV-6) and Hornet (CV-8) sailed with TF 16. Akagi and Kaga formed Carrier Division 1, and Sōryū and Hiryū formed Carrier Division 2. Tone and Chikuma use their documented ship names. [U.S. Navy battle history](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html) and [wartime combat narrative](https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/b/battle-of-midway-3-6-june-1942-combat-narrative.html).
- Midway's Navy, Marine Corps and Army Air Forces groups keep separate historical affiliations. The Navy and Marine Corps share the approved U.S. naval aviation colors. The Army Air Forces B-17 and B-26 counters use their aircraft designations and the olive profile. VT-8 identifies the Navy's TBF detachment on Midway. [U.S. Navy battle history](https://www.history.navy.mil/content/history/nhhc/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html), [Marine Corps account](https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/usmc-operations-in-world-war-II--decision-at-midway.html) and [VT-8 at Midway](https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-072/h-gram-072-1.html).
- Other aircraft counters use the catalog's documented model designation where a particular game group has no explicit squadron mapping. [Composition of Japanese forces](https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/c/composition-of-japanese-forces.html) and [wartime combat narrative](https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/b/battle-of-midway-3-6-june-1942-combat-narrative.html).

## Carriers

Each carrier sails at 25 knots on its own and starts with 100 hull points and 100 deck points. Players can plot or cancel a route for one ship or a formation. They issue launch, mission, transfer, and return orders to the air groups. A closed deck prevents launch and recovery. See [carrier rules](../../units/naval/README.md#carriers).

| Side | Carrier | Groups aboard / capacity | Starting air wing |
| --- | --- | ---: | --- |
| Japan | [Akagi](../../units/naval/silhouettes/akagi.svg) | 6 / 8 | 2 Zero, 2 Val, 1 Kate, 1 Kate scout |
| Japan | [Kaga](../../units/naval/silhouettes/kaga.svg) | 7 / 9 | 2 Zero, 2 Val, 2 Kate, 1 Kate scout |
| Japan | [Sōryū](../../units/naval/silhouettes/soryu.svg) | 6 / 8 | 2 Zero, 2 Val, 1 Kate, 1 D4Y1-C |
| Japan | [Hiryū](../../units/naval/silhouettes/hiryu.svg) | 5 / 7 | 2 Zero, 2 Val, 1 Kate |
| U.S. | [Enterprise](../../units/naval/silhouettes/enterprise.svg) | 6 / 8 | 2 Wildcat, 2 Dauntless, 1 Dauntless scout, 1 Devastator |
| U.S. | [Hornet](../../units/naval/silhouettes/hornet.svg) | 6 / 8 | 2 Wildcat, 2 Dauntless, 1 Dauntless scout, 1 Devastator |
| U.S. | [Yorktown](../../units/naval/silhouettes/yorktown.svg) | 6 / 8 | 2 Wildcat, 2 Dauntless, 1 Dauntless scout, 1 Devastator |

## Cruisers

Cruisers sail alone at 27 knots or join formations. Players can plot or cancel routes and follow visible naval contacts within 10 nautical miles. If contact is lost, the ship keeps its last heading until the map edge. Close-range anti-aircraft defense applies automatically within 4 nautical miles. Both cruisers launch and recover Jake floatplanes.

- [Tone](../../units/naval/silhouettes/tone.svg) starts with two one-aircraft groups. The second group becomes available to launch after 30 simulated minutes.
- [Chikuma](../../units/naval/silhouettes/chikuma.svg) starts with one two-aircraft group.

## Airfield

The [Midway airfield](../../units/land/silhouettes/island.svg) is a fixed U.S. base with three runways and unlimited group capacity. Each runway needs at least 45 condition points to operate. Facilities damage slows rearming. Flight operations require surviving facilities and at least one operational runway. Aircraft with the appropriate capability can attack the base.

## Aircraft

Speed is in knots. Endurance and nominal rearm time are in simulated minutes. Sighting ranges are in nautical miles, listed as sea / air.

| Role | Model | Deployment | Speed | Endurance | Rearm | Sighting |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Fighter | [A6M2 Zero](../../units/air/silhouettes/zero.svg) | Japanese carriers | 150 | 210 | 25 | 8 / 5 |
| Fighter | [F4F Wildcat](../../units/air/silhouettes/wildcat.svg) | U.S. carriers and Midway | 135 | 160 | 25 | 8 / 5 |
| Fighter | [F2A Buffalo](../../units/air/silhouettes/buffalo.svg) | Midway | 127 | 130 | 27 | 7 / 4 |
| Scout | [B5N Kate scout](../../units/air/silhouettes/kate-scout.svg) | Akagi and Kaga | 125 | 240 | 25 | 10 / 5 |
| Scout | [SBD Dauntless scout](../../units/air/silhouettes/sbd-scout.svg) | U.S. carriers | 125 | 210 | 25 | 10 / 5 |
| Scout | [D4Y1-C](../../units/air/silhouettes/d4y.svg) | Sōryū | 155 | 225 | 28 | 12 / 5 |
| Floatplane scout | [E13A Jake](../../units/air/silhouettes/e13a.svg) | Tone and Chikuma | 115 | 300 | 35 | 13 / 5 |
| Scout | [PBY Catalina](../../units/air/silhouettes/pby.svg) | Midway, with two groups already airborne | 105 | 360 | 35 | 15 / 6 |
| Dive bomber | [D3A Val](../../units/air/silhouettes/val.svg) | Japanese carriers | 120 | 180 | 40 | 8 / 4 |
| Dive bomber | [SBD Dauntless](../../units/air/silhouettes/sbd.svg) | U.S. carriers and Midway | 120 | 180 | 40 | 8 / 4 |
| Dive bomber | [SB2U Vindicator](../../units/air/silhouettes/vindicator.svg) | Midway | 108 | 165 | 42 | 7 / 4 |
| Level bomber | [B-17 Flying Fortress](../../units/air/silhouettes/fortress.svg) | Midway | 145 | 330 | 55 | 9 / 5 |
| Torpedo bomber | [B5N Kate](../../units/air/silhouettes/kate.svg) | Japanese carriers | 115 | 210 | 45 | 8 / 4 |
| Torpedo bomber | [TBD Devastator](../../units/air/silhouettes/tbd.svg) | U.S. carriers | 105 | 180 | 45 | 8 / 4 |
| Torpedo bomber | [TBF Avenger](../../units/air/silhouettes/avenger.svg) | Midway | 120 | 215 | 45 | 8 / 4 |
| Torpedo bomber | [B-26 Marauder](../../units/air/silhouettes/marauder.svg) | Midway | 145 | 225 | 50 | 8 / 5 |

### Air orders

- **Route and return.** Groups can follow a route and return while airborne. A carrier strike group may need a contact to launch along a route.
- **Transfer.** Eligible aircraft can transfer to a compatible, operational destination within fuel range. The Jake can recover aboard friendly cruisers or carriers and receives ship-to-ship transfer orders while airborne. Catalina groups use Midway. B-17 and B-26 groups recover on land. See [aircraft transfer and recovery](../../README.md#aircraft-transfer-and-recovery).
- **Fighters.** Patrol, intercept aircraft, and escort friendly groups or an available strike wave.
- **Scouts.** Sweep through waypoints and follow visible naval contacts while airborne. Kate and Dauntless scouts can also attack naval contacts.
- **Strike aircraft.** Naval strikes require a contact that meets the side's identification rules. Airborne groups need to be armed and still carry their payload. In AI 015 the Kate scout, Val, Dauntless, and Kate entries list the ability to attack the Midway airfield. An actual airfield attack requires an eligible Japanese group.

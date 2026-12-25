# Midway 1942 · Edition 2 development (M42-E02)

This branch requires the matching Core phase 7 changes. Scenario 5 with rules 4 is a development definition. Do not deploy it or use its temporary room fingerprints as release baselines.

## Phase 8 paired observations

Core's `scripts/midway-edition-sample.cjs` ran seeds 1642, 1942 and 2026 with one passive seat and one computer seat. First contact is the first air or ship detection report in simulated minutes. Strikes are group reports summed over three runs, not aircraft counts. Wins are for the computer side.

| Mode and computer side | First contact E01 / E02 | Strikes E01 / E02 | Wins E01 / E02 |
|---|---:|---:|---:|
| Demo Japan | 18.5 / 23.75 | 36 / 24 | 0 / 3 |
| Demo US | 27 / 34.75 | 12 / 13 | 3 / 3 |
| Full Japan | 26 / 31.75 | 56 / 55 | 3 / 0 |
| Full US | 38.75 / 53.25 | 36 / 53 | 3 / 3 |

In the full Japanese runs, Midway first became unavailable at 299.5, 80.25 and 80.25 minutes in E01. In E02 it stayed available in the first run and first closed at minute 416 in the other two. The US computer sank Soryu in all three full E02 runs. Across the E02 runs the US computer logged 36 diversions, compared with zero in E01. Neither computer side reported fuel losses in either edition.

Keep the current coefficients pending controlled comparisons of map scale, roster and reserve policy. Check the causes of the diversions, aircraft reaching targets, deck availability and end scoring with active opponents. These observations cannot establish balance.

## Scenario notes

- In the lobby and saved-room switcher, scenario 5 with rules 4 identifies Edition 2. The Website phase 7 companion also displays this identity in My Games. The active catalog is unchanged.
- The coordinated strike review shows the aircraft total and lowest projected recovery margin. The optional two-tone alarm uses the player's visible contacts and starts disabled. Contact cards use the reported time and symbol. Audio is synthesized in the browser. The interface reuses existing counter artwork, HTML and scripts, so no additional runtime files or scenario data are required.
- The chart keeps its geographic origin and local atoll outlines. The play area is 385 × 280 NM with Midway at (192.5, 140). Both deployment sectors span 91–161 NM. Full and demo starting ranges and the delayed Tone search are already scaled. The engine scales only generated route distances.
- Full AI and PvP share 57 groups with 254 Japanese and 312 US aircraft. Each of the two strike SBD groups carries 13 on Enterprise and Hornet, 14 on Yorktown. Scout counts and demo counts remain unchanged. Demo has 23 groups and 210 aircraft.
- Flight profiles in deployment/balance.json are keyed by aircraft type ID. Under rules 4 these override shared type speed and endurance for this scenario only. Cruise and maximum speeds are in knots. Full fuel is the equivalent range in nautical miles at medium altitude and cruise power. Low, medium and high altitude cost 1.10, 1.00 and 0.90 units per mile. Fast power and combat multiply cost by 1.15. A fast climb uses 90% of maximum speed. The return reserve remains five minutes at the expected recovery rate.
- Carrier limits in deployment/balance.json use aircraft, including parked, servicing, preparing and already landed elements. Akagi holds 72, Kaga 84, Sōryū and Hiryū 70 each, and Enterprise, Hornet and Yorktown 81 each. Midway has no carrier limit. A returning element must fit in full. An order does not reserve deck space.
- Coordinated strikes use at least two bases and one strike group. The first point is the meeting location. The remaining points lead to the objective. The waiting interval in deployment/balance.json is five simulated minutes. Solo play pauses for incomplete assemblies. PvP uses the commander's fallback (proceed with viable groups or cancel) without pausing the opponent. Standard mutual pause and disconnect handling still apply. The plan is private to the ordering side.
- In solo games against Japan the computer assigns the opening raid by original carrier. The full roster has four Val groups from Akagi and Kaga and two Kate groups from Sōryū and Hiryū (72 aircraft). The demo has two Val groups (23 aircraft). Six is a ceiling during the first eight simulated minutes, not a launch guarantee.
- The other Japanese strike groups form the anti-carrier reserve. A naval report up to 16 simulated minutes old can trigger advance preparation. Only an identified carrier with a viable return forecast qualifies for the reserve, including retargeting. The computer uses its own contact history. These assignments never constrain human orders or PvP. Kate scouts remain reconnaissance aircraft.
- Keep the matching Core and Library revisions together. Earlier development rooms need their original Library roots. Without the aircraft unit marker they retain group capacity. Victory conditions still use Edition 1 values.
- Keep the [Edition 1 Library root](https://github.com/Eskivoski/Library/tree/c0cb026538b1a98df7b2f97f14c5c42c451cce0c) for existing rooms. Historical notes below describe that release.

## Edition 1 reference

[Master 5.6.3](https://github.com/Eskivoski/Core/tree/main/docs/master) · [Pinned documentation](https://github.com/Eskivoski/Core/tree/master-v5.6.3/docs/master) · [Playtest](https://github.com/Eskivoski/Core/blob/main/docs/master/PLAYTEST.md)

The Edition 1 definition for [Core](https://github.com/Eskivoski/Core) is scenario version 4 with rules version 3. It combines the original pilot data with the reviewed deployment, flight and mission changes from [Draft v17](Midway-Draft-v.17.html). `scenario.json` identifies the scenario and its ruleset, supported modes, map, objectives, deployment and balance.

- `map.json` contains map dimensions, its anchor, the deployment zones and the optional public chart.
- `objectives.json` declares the time limits and airfield victory target.
- `deployment/units.json` references the unit types by their stable Library IDs and identifies each unit in the initial setup.
- `deployment/balance.json` holds scenario combat and operational parameters.
  `contactMemoryMinutes.air` and `contactMemoryMinutes.naval` set the lifetime of aircraft and ship sightings in simulated minutes. Each accepts a positive integer and defaults to 30. A radar or visual fix restarts the clock for that contact. At the deadline the map and contact list drop the lost track. Earlier reports and replay frames remain available. Confirmed losses retain their separate status. Changing an effective lifetime creates a different simulation definition. Keep the previous definition available for existing saves.

For maintenance, distinguish a **type ID** such as `ww2-pacific.e13a`, a **runtime instance ID** such as `tone-e13a-2` and its **qualified content ID** `midway-1942.instance.tone-e13a-2`. Keep runtime IDs stable for existing saves. For a scenario-specific unit override, use `unitOverrides` in the deployment keyed by type ID. Allowed overrides in the pilot are speed, sea and air sighting ranges, fuel and service time. A supplied scenario value takes precedence over the unit definition and omitted fields retain their Library value. Combat coefficients belong in the balance file.

[Historical offline unit catalogue](units.md)

[Offline cartography prototype](cartography/README.md)

## Earlier deployment and flight changes carried into Edition 1 (scenario version 3)

The full AI and PvP roster contains 57 air groups and 558 aircraft. Scenario,
deployment, type and instance IDs are stable. Scenario version 3 selects
rules version 2 for Draft v17 cruise, maximum power and flight levels.
Demo counts and the opening setup for the two Catalina patrols and Tone's
second scout are carried over from version 1.

Each air group records the Draft v17 roster name in `draftName`. Its
`designation` preserves the draft's labels, including in-game abbreviations
such as Akagi AVF. The optional `section` is the numbered subdivision in the
draft, and the optional `qualifier` is the draft's detachment marker.
The existing `historical` fields continue to supply counter labels.
Core loads the roster names as deployment data.

For historical scenario version 3, stage the matching complete Library root. Retain the
`fbe7ebab` root for version 2 (Draft v17 roster with rules version 1), the
`8d3f8dc0` root for version 1 saves and `db385da` for unversioned IC 004 saves,
plus any other distinct definitions still in use. Verify all required
definitions in the private scenario catalog before switching its active root.

## Edition 1 missions (scenario version 4)

Scenario version 4 selects rules version 3. It keeps the version 3 flight
model and deployment. The balance adds ten minutes of fighter ammunition
and a 0.60 expected-loss factor and cap for the Zero against the Catalina.
Stage the complete Library root alongside the matching Core release.
Keep the `18dd66db` Library root in the catalog for scenario version 3 rooms.

## Chart and historical release order

The activation and rollback examples below document the original chart release. For Edition 1, use the version 4 root and retain the exact roots for any earlier rooms still in use.

`map.json` is the game source for the chart. The projection places the approximate geographic
centre documented in the [research prototype](cartography/README.md) at the existing plane anchor.
The outlines are the original illustrative design from that prototype. Coordinates are local
offsets in nautical miles, positive east and south. They do not establish a surveyed or historical
coastline. The standalone preview and its check points are independent of the runtime.

[Core #20](https://github.com/Eskivoski/Core/pull/20) merged in
[3ad9397](https://github.com/Eskivoski/Core/commit/3ad939766a3c0c68a44a083bc8a3c0f798f633c3).
With [19e78ee](https://github.com/Eskivoski/Core/commit/19e78ee7306f1f8edf53e8c02a25c0520f4de9d9),
the browser preserves the B01 grid, name and zoomed atoll in play and replay for
the two Midway fingerprints below that predate chart descriptors. Other maps
without a chart use the common frame. A validated descriptor takes precedence.

### Before activation

The browser fallback does not restore missing scenario data. Inventory saved
room fingerprints and unversioned IC 004 rooms. Back up the saves and private
catalog. Stage complete, separate Library roots, including units and artwork.
Keep e908087 for existing rooms and IC 004, and db385da for rooms with its
fingerprint. Retain any other revisions still in use.

| Library | SHA-256 T03 |
|---|---|
| [e908087](https://github.com/Eskivoski/Library/tree/e908087c1b9ee622bcddb69b2dbc612216d1e383) | `f803bcc05c2db6a54c3f75b8db08931e40d857d123da1225719dcc59143b43fd` |
| [db385da](https://github.com/Eskivoski/Library/tree/db385dacc897f311608f9561144e351da6751307) | `cb01841b472b6908579da6bb2a624e66c9fc088a57b21b8ca01beddbc7c0cc31` |
| M04 | `b13c4b3ee5d8a04b2936358969e1522d3e66ef6edf18ccc82bfa1110e7dad4de` |

Verify that the target Core release includes #20. Check that the service can
read each root and load its exact fingerprint. In the private `SCENARIO_CATALOG_FILE`,
preserve all other entries and required archives. Paths below are relative to
the catalog. Each listed root must exist. New rooms use the active root.
Versioned rooms require an exact match. IC 004 uses the first compatible root,
e908087 in both examples.

```json
[
  { "id": "midway-1942", "launchBase": "./", "libraryDir": "Library-M04",
    "previousLibraries": ["Library-e908087", "Library-db385da"] }
]
```

Before activating, record the verified paths and fingerprints and rehearse
creation, re-entry, IC 004 recovery, replay and rollback with test saves.
Run [Core's revision tests](https://github.com/Eskivoski/Core/blob/3ad939766a3c0c68a44a083bc8a3c0f798f633c3/tests/map-revisions.cjs)
with e908087 as `LIBRARY_DIR` and this release as `M04_LIBRARY_DIR`.
If a required definition is absent, the authorized participant gets HTTP 409
and the save stays intact. Restore the matching root and reload the catalog
by restarting Core. Never edit the saved fingerprint.

### Rollback

Return new rooms to e908087. Keep M04 for rooms created after activation
and db385da for its existing rooms. Restart Core with the restored catalog
and verify creation, re-entry and replay for all retained fingerprints.

```json
[
  { "id": "midway-1942", "launchBase": "./", "libraryDir": "Library-e908087",
    "previousLibraries": ["Library-M04", "Library-db385da"] }
]
```

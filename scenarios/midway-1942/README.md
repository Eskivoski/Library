# Midway 1942 · Edition 1 (M42-E01)

[Master 5.6.3](https://github.com/Eskivoski/Core/tree/main/docs/master) · [Pinned documentation](https://github.com/Eskivoski/Core/tree/master-v5.6.3/docs/master) · [Playtest](https://github.com/Eskivoski/Core/blob/main/docs/master/PLAYTEST.md)

The active definition for [Core](https://github.com/Eskivoski/Core) is scenario version 4 with rules version 3. It combines the original pilot data with the reviewed deployment, flight and mission changes from [Draft v17](Midway-Draft-v.17.html). `scenario.json` identifies the scenario and its ruleset, supported modes, map, objectives, deployment and balance.

[Scenario colors](colors.json) supply the chart, UI, and public contact colors. The Midway Dec 27 v.08 counter palettes are applied when displaying Midway units. Individual model colors remain the fallback for older scenario packs. See the [approved Midway v.08 palette](https://github.com/Eskivoski/Coordination/blob/main/Scenarios/Midway-v08-palette.md).

- `map.json` contains map dimensions, its anchor, the deployment zones and the optional public chart.
- `objectives.json` declares the time limits and airfield victory target.
- `deployment/units.json` references the unit types by their stable Library IDs and identifies each unit in the initial setup.
- `deployment/balance.json` holds scenario combat and operational parameters.
  `contactMemoryMinutes.air` and `contactMemoryMinutes.naval` set the lifetime of aircraft and ship sightings in simulated minutes. Each accepts a positive integer and defaults to 30. A radar or visual fix restarts the clock for that contact. At the deadline the map and contact list drop the lost track. Earlier reports and replay frames remain available. Confirmed losses retain their separate status. Changing an effective lifetime creates a different simulation definition. Keep the previous definition available for existing saves.

For maintenance, distinguish a **type ID** such as `ww2-pacific.e13a`, a **runtime instance ID** such as `tone-e13a-2` and its **qualified content ID** `midway-1942.instance.tone-e13a-2`. Keep runtime IDs stable for existing saves. For a scenario-specific unit override, use `unitOverrides` in the deployment keyed by type ID. Allowed overrides in the pilot are speed, sea and air sighting ranges, fuel and service time. A supplied scenario value takes precedence over the unit definition and omitted fields retain their Library value. Combat coefficients belong in the balance file.

[Historical offline unit catalogue](units.md)

## Offline balance observations

[M07-26](https://github.com/Eskivoski/Coordination/issues/28) measures the isolated v.07 candidate (6/5). The [sampler](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/scripts/midway-edition-sample.cjs) uses seeds 1642, 7, 28, 13, 42, 371, 1942, 2026, 627 and 91. Each row below counts ten games per opponent. The script orders searches, patrols, interceptions, strikes and escorts from fixed bases using friendly information. Outcomes are wins, draws and losses from the computer side's perspective.

| Mode | Computer | Passive opponent | Scripted opponent |
| --- | --- | ---: | ---: |
| Demo | Japan | 10 / 0 / 0 | 0 / 3 / 7 |
| Demo | US | 10 / 0 / 0 | 10 / 0 / 0 |
| Full | Japan | 7 / 1 / 2 | 1 / 1 / 8 |
| Full | US | 10 / 0 / 0 | 0 / 0 / 10 |

All 80 unmodified candidate games reached their time limit. In the full US computer sample, the Japanese script disabled Midway long enough to earn all 28 airfield points every time. The US computer lost 162 aircraft to fuel exhaustion in those ten games and none with Japan passive. The same script in the demo never closed Midway. These results depend on the opposing orders and roster. They cannot estimate human win rates.

The [measurement record](https://github.com/Eskivoski/Coordination/blob/main/Scenarios/Midway-v07-26-balance.md) separates five single-factor controls, historical deck and target fire changes, and three differences from the standalone HTML. The 5/4 draft's three full Japanese losses reproduced against a passive opponent. On those seeds the candidate won twice and lost once. Review the outliers with people before drawing balance conclusions. The installed definition remains 4/3.

[Offline cartography prototype](cartography/README.md)

## Release inputs

[Content inventory](content-inventory.json) lists Library-owned files under
this scenario and `units/`, with SHA-256 digests of the raw Git blobs.
It identifies Midway runtime resources, other scenario resources and
source-only references. The full pilot export keeps all three. The dedicated
Midway runtime builder checks that the scenario and deployment resolve exactly
the Midway inventory before copying files. The pilot manifest records the
digest of the inventory itself.

The [v.06 standalone](Midway%20Dec%2027%20v.06.html), earlier drafts and
offline cartography tool belong to the source archive. The
[v.07 standalone](https://github.com/Eskivoski/Coordination/blob/main/Midway%20Dec%2027%20v.07.html)
and [v.08 palette reference](https://github.com/Eskivoski/Coordination/blob/main/Scenarios/Midway%20Dec%2027%20v.08.html)
are maintained in Coordination. Runtime palette, symbols and derived
inset art are listed individually. Update the inventory when a listed Git
blob changes or when adding or removing a resource from either directory.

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

## Active Edition 1 missions (scenario version 4)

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

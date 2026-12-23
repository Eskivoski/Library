# Scenarios

Each scenario directory contains its own manifest and stable ID. For the current Midway handover see the [project master](https://github.com/Eskivoski/Core/tree/main/docs/master). Scenario-specific reference material in this library links to the reusable unit definitions.

- [Midway 1942](midway-1942/) — playable scenario manifest, initial setup, balance and historical unit reference.
- [Battle of Britain 1940](battle-of-britain-1940/) — local air sector pilot for 15 September with two counters and a schematic map.

## Expected play duration

Every playable scenario must provide an expected duration greater than zero for
each supported mode. The value used for session timing is elapsed real time at
the initial speed selected when play starts. A ruleset may derive it from
versioned scenario data when it has a defined conversion to real time. Core
must reject missing, zero, negative, or non-finite durations when loading a
scenario for session timing. Later pauses and speed changes leave the initial
estimate fixed.

[Midway 1942](midway-1942/scenario.json) uses the time limits in its
[objectives](midway-1942/objectives.json). In scenario version 1 and objectives
schema version 1, `fullMinutes` is 420 simulated minutes for AI and PvP and
`demoMinutes` is 360 simulated minutes for the demo. Core's `aeronaval.midway`
ruleset version 1 advances three simulated minutes per real minute at 1×.
Divide the mode's simulated minutes by three times the initial speed
multiplier. At the default 1×, the expected duration is 140 real minutes for
AI and PvP and 120 real minutes for the demo. Two hours is an illustrative
session-timing example and supplies no fallback value.

[Battle of Britain 1940](battle-of-britain-1940/#playing-the-proposal) has a round limit
with no clock equivalent. The scenario owner must supply a real-time estimate
before the scenario can meet this contract.

## Map representation

A scenario can declare `map-representation.json` next to its manifest. The
file uses `schemaVersion: 1` and a `scenarioId` matching the scenario manifest.

- `families` maps each family ID to its zoom ranges. Core supplies the family
  ID for each rendered unit. Family IDs use lowercase letters, digits and
  optional hyphen or dot separators.
- Each range contains integer `from` and `through` endpoints, both inclusive,
  and a `mode` of `icon` or `counter`. A full-family rule spans 1 through 9.
- Core rejects unsupported versions, mismatched scenario IDs, invalid ranges,
  and overlaps within each family. Different families may use the same levels.
- With a file present, uncovered levels and families use icons. Air counters
  require an explicit range. Without the file, the adapter's existing map
  presentation applies.

```json
{
  "schemaVersion": 1,
  "scenarioId": "example-scenario",
  "families": {
    "naval": [
      { "from": 1, "through": 5, "mode": "icon" },
      { "from": 6, "through": 9, "mode": "counter" }
    ],
    "land": [{ "from": 1, "through": 9, "mode": "counter" }]
  }
}
```

[Midway](midway-1942/map-representation.json) uses icons for ships and aircraft
at all nine zoom levels. Overlapping ships retain their group count and
member picker. The information panel keeps its unit counters. Fixed installations keep their own map symbols.
Contact markers with limited intelligence keep their existing presentation.

The file controls map presentation in play and replay. Visual profiles
supply counter appearance. Roles, the information panel, and the two sizing
percentages are independent of these settings. The file is outside the
simulation fingerprint and applies to saved games with the same definition
as well as new games.

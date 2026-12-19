# Scenarios

The [scenario catalogue](https://github.com/Eskivoski/scenarios/blob/main/catalog.json) lists the available scenarios and their stable IDs. Scenario-specific reference material in this library links to the reusable unit definitions.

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

## Proposed map representation contract

A scenario can declare an optional `mapRepresentation` block in its
manifest. Version 1 of the block uses the nine discrete map zoom levels,
numbered from 1 to 9, independently of the manifest schema version.

- `families` maps each family ID to its zoom ranges. Core supplies the family
  ID. The block contains no unit classifications or role assignments.
- Each range contains integer `from` and `through` endpoints, both inclusive,
  and a `mode` of `icon` or `counter`. A full-family rule spans 1 through 9.
- Core rejects unsupported block versions, invalid endpoints or modes, and
  overlapping ranges within a family. Different families may use the same
  ranges. Unspecified families and levels in an explicit block inherit the
  shared `icon` default. An explicit `counter` range enables air counters.
- An absent block is valid. For existing scenarios, Core keeps the legacy
  adapter presentation when opening definitions without the block. New
  adapters can inherit the shared `icon` default without declaring ranges.

```json
{
  "schemaVersion": 1,
  "families": {
    "naval": [
      { "from": 1, "through": 5, "mode": "icon" },
      { "from": 6, "through": 9, "mode": "counter" }
    ],
    "land": [{ "from": 1, "through": 9, "mode": "counter" }]
  }
}
```

[Midway's proposed revision](midway-1942/scenario.json) uses naval counters
and air icons at all nine levels. The map setting does not affect the
information panel. Visual profiles keep the counter appearance. Icon and
counter sizes are independent rendering settings outside this block.

### Compatibility and open decisions

Core currently reads the manifest and fingerprints the new block, but does
not validate or apply the presentation rules yet. Keep the prior Midway
definition available in the catalog under `previousLibraries` to open its
saved rooms and replays. The candidate increases the scenario version and
requires no change to the save or history format.

Before adopting this proposal, confirm the field names, shared fallback and
family IDs with Core. Confirm the treatment of fixed installations when the
rendering adapter maps existing markers to families. Core owns validation,
configuration delivery and rendering in play and replay.

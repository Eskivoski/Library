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

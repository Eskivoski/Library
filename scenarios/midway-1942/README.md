# Midway 1942

This scenario supplies the data for the IC 004 pilot in [Core](https://github.com/Eskivoski/Core). `scenario.json` identifies the scenario and its ruleset, supported modes, map, objectives, deployment and balance. The deployment and balance were imported from the server included in the Midway ZIP at [revision af72f4a](https://github.com/Eskivoski/scenarios/tree/af72f4a953b284ba62aefb8256557878aa8bd0e6/midway-1942).

- `map.json` contains map dimensions, its anchor, the deployment zones and the optional public chart.
- `objectives.json` declares the time limits and airfield victory target.
- `deployment/units.json` references the unit types by their stable Library IDs and identifies each unit in the initial setup.
- `deployment/balance.json` holds scenario combat and operational parameters.

For maintenance, distinguish a **type ID** such as `ww2-pacific.e13a`, a **runtime instance ID** such as `tone-e13a-2` and its **qualified content ID** `midway-1942.instance.tone-e13a-2`. Keep runtime IDs stable for existing saves. For a scenario-specific unit override, use `unitOverrides` in the deployment keyed by type ID. Allowed overrides in the pilot are speed, sea and air sighting ranges, fuel and service time. A supplied scenario value takes precedence over the unit definition and omitted fields retain their Library value. Combat coefficients belong in the balance file.

[Historical offline unit catalogue](units.md)

[Offline cartography prototype](cartography/README.md)

## Chart and release order

`map.json` is the game source for the chart. The projection places the approximate geographic
centre documented in the [research prototype](cartography/README.md) at the existing plane anchor.
The outlines are the original illustrative design from that prototype. Coordinates are local
offsets in nautical miles, positive east and south. They do not establish a surveyed or historical
coastline. The standalone preview and its check points are independent of the runtime.

Integrate Core's M04 loader and renderer first. This map alone changes the room fingerprint.
Keep the complete [previous Library](https://github.com/Eskivoski/Library/tree/e908087c1b9ee622bcddb69b2dbc612216d1e383)
for existing Midway and IC 004 rooms. This example private `SCENARIO_CATALOG_FILE` assumes
sibling Library roots relative to the file. Retain any other required releases as well.

```json
[
  { "id": "midway-1942", "launchBase": "./", "libraryDir": "Library-M04",
    "previousLibraries": ["Library-e908087"] }
]
```

Verify recovery with Core's `tests/map-revisions.cjs` before activation. For rollback, exchange
the current and previous paths and keep both roots available while either revision has saves.

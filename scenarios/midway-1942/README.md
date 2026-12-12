# Midway 1942

This scenario supplies the data for the IC 004 pilot in [Core](https://github.com/Eskivoski/Core). `scenario.json` identifies the scenario and its ruleset, supported modes, map, objectives, deployment and balance. The deployment and balance were imported from the server included in the Midway ZIP at [revision af72f4a](https://github.com/Eskivoski/scenarios/tree/af72f4a953b284ba62aefb8256557878aa8bd0e6/midway-1942).

- `map.json` contains map dimensions, its anchor and the deployment zones.
- `objectives.json` declares the time limits and airfield victory target.
- `deployment/units.json` references the unit types by their stable Library IDs and identifies each unit in the initial setup.
- `deployment/balance.json` holds scenario combat and operational parameters.

For maintenance, distinguish a **type ID** such as `ww2-pacific.e13a`, a **runtime instance ID** such as `tone-e13a-2` and its **qualified content ID** `midway-1942.instance.tone-e13a-2`. Keep runtime IDs stable for existing saves. For a scenario-specific unit override, use `unitOverrides` in the deployment keyed by type ID. Allowed overrides in the pilot are speed, sea and air sighting ranges, fuel and service time. A supplied scenario value takes precedence over the unit definition and omitted fields retain their Library value. Combat coefficients belong in the balance file.

[Historical offline unit catalogue](units.md)

[Offline cartography prototype](cartography/README.md)

# Units

| Category | Content |
| --- | --- |
| [Naval](naval/) | Ships and naval unit rules |
| [Air](air/) | Aircraft |
| [Land](land/) | Ground units and fixed installations |
| [Common](common/) | Rules and definitions shared across categories |

Unit definitions declare a stable library ID, a runtime key, a unit type, and a silhouette path relative to the library root. Speeds are in knots, sighting ranges are in nautical miles, and endurance and service times are in simulated minutes. Capabilities describe available actions. Scenario deployments set starting forces and balance.

Each category keeps its artwork in `silhouettes/`. Deployments in `scenarios/` select these units by ID through `typeId`.

Each model owns its `colors` object. `face` and `ink` are the counter background and printing. Midway also uses `map` for icons and individual routes, `panel` for the roster and guide, and optional `mapContrast` for the high-contrast map. Use six-digit hexadecimal colors. Edit the model once to update all of its deployments, including detached flights.

[`visual-profiles.json`](visual-profiles.json) version 2 retains the affiliation-to-ID mapping for saved games. It contains no colors. An explicit `historical.profileId` selects a reference model for the counter face and ink. Otherwise each piece uses its own model, even when several models share a profile ID. The silhouette, map and panel stay with the deployed type.

Each playable scenario owns a sibling `colors.json`. [Midway](../scenarios/midway-1942/colors.json) defines the UI, canvas, standard and high-contrast chart, and public contact symbols. [Battle of Britain](../scenarios/battle-of-britain-1940/colors.json) defines normal and high-contrast UI and map colors. Keep `scenarioId` aligned with the manifest when copying a scenario. The two files use schema version 1.

Pair these files with a Core that supports version 2 of the profile index. The migration preserves both published fingerprints. Future changes to resolved counter face or ink affect the saved definition. Changes to map, panel and scenario palettes are presentation only.

An entry's optional `historical` object records its `affiliation`, short `designation` and, for surface units with a documented formation, `formation`. These fields describe the entry at deployment. The game supplies a flight's current assignment and preserves its origin separately. Each entry keeps its existing scenario and type IDs and its own instance ID even when several entries use the same designation or profile.

## Unit classification

[`roles.json`](roles.json) records classification by stable unit ID. Each model declares a `family`, its customary `roles`, and one `primaryRole`. The catalog's `families` map lists the valid role IDs for each family. A runtime profile can refer directly to the classification of an existing model through `modelAliases`. For example, the B5N Kate scout profile shares the B5N Kate classification and keeps its own unit ID and capabilities.

A scenario may add a `deployment/roles.json` beside `deployment/units.json`. Its `scenarioId` identifies the scenario. Optional `modelOverrides` are keyed by canonical model ID. Optional `instanceOverrides` are keyed by deployment entry ID. Resolve the legacy `typeId` to a catalog model, then apply the model override followed by the instance override. An override may replace the role list or set the primary role. Omitted fields inherit independently. The family always comes from the catalog. At each layer, the role list must contain unique IDs from that family and include its primary role.

Consumers derive the subfamily from the effective primary role. In Midway, `akagi-kate-1` inherits `torpedo-bomber` and `akagi-katescout-1` uses its own `reconnaissance` override. The Kaga scout has an independent override. Orders and missions leave these assignments unchanged. Gameplay rules continue to use capabilities.

Both role files use schema version 1. When a scenario has no role file, use catalog defaults. An older Library without a role catalog has no structured classification. The current Core scenario loader continues to read the existing unit and deployment files. The role files are available for consumers that opt into this contract.

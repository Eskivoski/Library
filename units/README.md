# Units

| Category | Content |
| --- | --- |
| [Naval](naval/) | Ships and naval unit rules |
| [Air](air/) | Aircraft |
| [Land](land/) | Ground units and fixed installations |
| [Common](common/) | Rules and definitions shared across categories |

Unit definitions declare a stable library ID, a runtime key, a unit type, and a silhouette path relative to the library root. Speeds are in knots, sighting ranges are in nautical miles, and endurance and service times are in simulated minutes. Capabilities describe available actions. Scenario deployments set starting forces and balance.

Each category keeps its artwork in `silhouettes/`. Deployments in `scenarios/` select these units by ID through `typeId`.

[`visual-profiles.json`](visual-profiles.json) defines reusable counter colors. It is a separate catalog at the root of `units/`. Each historical affiliation selects a default profile. A scenario entry may override that default with an explicit `historical.profileId`. A profile supplies the face and ink colors. The silhouette still comes from the entry's unit type.

An entry's optional `historical` object records its `affiliation`, short `designation` and, for surface units with a documented formation, `formation`. These fields describe the entry at deployment. The game supplies a flight's current assignment and preserves its origin separately. Each entry keeps its existing scenario and type IDs and its own instance ID even when several entries use the same designation or profile.

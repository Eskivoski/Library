# Units

| Category | Content |
| --- | --- |
| [Naval](naval/) | Ships and naval unit rules |
| [Air](air/) | Aircraft |
| [Land](land/) | Ground units and fixed installations |
| [Common](common/) | Rules and definitions shared across categories |

Unit definitions declare a stable library ID, a runtime key, a unit type, and a silhouette path relative to the library root. Speeds are in knots, sighting ranges are in nautical miles, and endurance and service times are in simulated minutes. Capabilities describe available actions. Scenario deployments set starting forces and balance.

Each category keeps its artwork in `silhouettes/`. Deployments in `scenarios/` select these units by ID through `typeId`.

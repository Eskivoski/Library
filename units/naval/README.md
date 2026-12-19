# Naval Units

This directory contains Midway IC 004's seven carriers and two cruisers. See the [Midway unit catalogue](../../scenarios/midway-1942/units.md) for scenario-specific starting forces.

## Visual priority

Each surface ship model declares a `visualPriorityCategory` from `navalPriorityOrder` in [the visual catalog](../visual-profiles.json). The order runs from highest to lowest priority. Landing ships share the transport and auxiliary category. Submarines are outside this order. Tone and Chikuma are both [heavy cruisers](https://www.ibiblio.org/hyperwar/NHC/NewPDFs/USArmy/US%20Army%20Field%20Manuals/USArmy%2C%20Basic%20FM%20Mil.%20Intell.%2C%20%20ID%20Japanese%20Naval%20Vessels%2C%20FM%2030-58%2C%201941-12-29.pdf#page=56).

Scenario deployments reference ship models by `typeId`. A group renderer can use their categories to select a silhouette from the units visible to the player. Equal categories have equal priority. For a zoom-based group, the consumer breaks ties by scenario instance ID. This metadata governs the displayed symbol only. Command and flagship assignment follow the group's own rules.

## Carriers

Carriers are mobile air bases. They can sail alone or in formation. Their position and heading affect the rendezvous point for returning air groups.

- An operational flight deck can launch, recover, and rearm air groups.
- Each embarked group occupies one slot throughout rearming. Split flights from the same group can share a slot after one part lands aboard.
- Hull and flight deck have separate damage values. A ship can sail with its deck closed. A sinking loses its embarked aircraft. Airborne groups can divert to another suitable base within reach.
- The owner can see available slots and onboard groups. The opponent can receive an observed estimate of damage and deck status.

The [generic carrier silhouette](../../units/naval/silhouettes/carrier.svg) is the class symbol. The seven named carriers each have their own silhouette.

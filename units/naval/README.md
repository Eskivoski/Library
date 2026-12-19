# Naval Units

This directory contains Midway IC 004's seven carriers and two cruisers. See the [Midway unit catalogue](../../scenarios/midway-1942/units.md) for scenario-specific starting forces.

## Visual priority

[Naval visual priorities](../naval-visual-priorities.json) is a presentation catalog with schema version 1. Its `order` array lists surface categories from highest to lowest priority. Landing ships share the transport and auxiliary category. Submarines are outside this order. Tone and Chikuma are both [heavy cruisers](https://www.ibiblio.org/hyperwar/NHC/NewPDFs/USArmy/US%20Army%20Field%20Manuals/USArmy%2C%20Basic%20FM%20Mil.%20Intell.%2C%20%20ID%20Japanese%20Naval%20Vessels%2C%20FM%2030-58%2C%201941-12-29.pdf#page=56).

The group symbol consumer (SIMBOLO) loads this file separately from the scenario definition. When packaging that consumer, include the catalog alongside the unit files. Resolve each visible group member's deployment `typeId` to its canonical Library unit ID and look it up in `models`. Each mapping names one category from `order`. Unmapped models are ineligible for this representative selection. Libraries without the catalog keep their existing presentation. Use the selected member's existing silhouette and counter profile.

For a zoom-based group, break a tie at the highest eligible priority by ascending scenario instance ID. A player-created task force first prefers an explicit flagship in that highest category, then its current representative if still eligible, then the lowest instance ID. When a representative leaves or becomes ineligible, reevaluate the visible members. This selection controls the displayed symbol. Command, orders and flagship assignment follow the group's own rules.

## Carriers

Carriers are mobile air bases. They can sail alone or in formation. Their position and heading affect the rendezvous point for returning air groups.

- An operational flight deck can launch, recover, and rearm air groups.
- Each embarked group occupies one slot throughout rearming. Split flights from the same group can share a slot after one part lands aboard.
- Hull and flight deck have separate damage values. A ship can sail with its deck closed. A sinking loses its embarked aircraft. Airborne groups can divert to another suitable base within reach.
- The owner can see available slots and onboard groups. The opponent can receive an observed estimate of damage and deck status.

The [generic carrier silhouette](../../units/naval/silhouettes/carrier.svg) is the class symbol. The seven named carriers each have their own silhouette.

# Game Library

Use [Coordination](https://github.com/Eskivoski/Coordination) to ask questions, report bugs, and track development tasks.

[Master 5.6.3](https://github.com/Eskivoski/Core/tree/main/docs/master) · [Pinned documentation](https://github.com/Eskivoski/Core/tree/master-v5.6.3/docs/master) · [Playtest](https://github.com/Eskivoski/Core/blob/main/docs/master/PLAYTEST.md)

Reusable game content for [Core](https://github.com/Eskivoski/Core) and [Website](https://github.com/Eskivoski/Website).

- [Units](units/) — naval, air, land, and common unit definitions with their silhouettes.
- [Scenarios](scenarios/) — scenario catalogue and scenario-specific reference material.

## Historical pilot notes on aircraft transfer and recovery

For current behavior, use the [Edition 1 scenario](scenarios/midway-1942/) and the [verified baseline](https://github.com/Eskivoski/Core/blob/main/docs/master/BASELINE.md). The following observations concern an earlier pilot.

A transfer sends an air group to a different base. An eligible destination is friendly, operational, compatible with the aircraft, within fuel range, and has room for the group. The intercept calculation accounts for moving ships.

In Midway AI 015, the group attempts to reach its assigned destination. If an open deck is full, the group may approach before searching for another base. The engine selects an eligible base by shortest estimated time of arrival. While the group is airborne, its unit card and the Units panel show the new destination. Rearming starts after landing.

In a playtest, two fighter groups from Enterprise occupied Hornet's final two slots. A Dauntless arrived at Hornet, diverted to nearby Yorktown, and landed to rearm. The flight text in that playtest retained the previous destination. A source review of AI 015 confirmed that its interface reads the group's current destination. That display change still awaits a playtest.

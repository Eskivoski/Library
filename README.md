# Game Library

Reusable game content for [Core](https://github.com/Eskivoski/Core), the [scenario repository](https://github.com/Eskivoski/scenarios), and [Website](https://github.com/Eskivoski/Website).

- [Units](units/) — naval, air, land, and common unit definitions.
- [Scenarios](scenarios/) — scenario catalogue and scenario-specific reference material.
- [Artwork](assets/) — silhouettes referenced by unit definitions.

## Aircraft transfer and recovery

A transfer sends an air group to a different base. An eligible destination is friendly, operational, compatible with the aircraft, within fuel range, and has room for the group. The intercept calculation accounts for moving ships.

In Midway AI 015, the group attempts to reach its assigned destination. If an open deck is full, the group may approach before searching for another base. The engine selects an eligible base by shortest estimated time of arrival. While the group is airborne, its unit card and the Units panel show the new destination. Rearming starts after landing.

In a playtest, two fighter groups from Enterprise occupied Hornet's final two slots. A Dauntless arrived at Hornet, diverted to nearby Yorktown, and landed to rearm. The flight text in that playtest retained the previous destination. A source review of AI 015 confirmed that its interface reads the group's current destination. That display change still awaits a playtest.

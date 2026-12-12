# Midway cartography prototype

Open [index.html](index.html) in a browser to preview the chart offline. The chart fills its viewport, with longitude and latitude labels inside the map. Select **Atolón** for a close view of Midway. The reference points can be displayed to inspect the coordinate conversion.

The prototype uses the dimensions and anchor from [map.json](../map.json). The spherical azimuthal equidistant projection uses a radius of 3,440.065 nautical miles and places 28°12′ N, 177°23′ W at (137.5, 100). One map unit is one nautical mile. X increases east and Y increases south. The projection preserves spherical distances from the anchor. The simulation uses Euclidean distances on its own plane.

The coastline, reef and lagoon are illustrative. The overview enlarges the atoll symbol for readability. The prototype is standalone and can be reviewed independently of the game.

- The approximate center comes from [NOAA’s account of Midway, page 13](https://www.st.nmfs.noaa.gov/spo/SPO/tr38opt.pdf#page=21).
- The two optional markers come from [the 1959 description of the harbor boundary](https://tile.loc.gov/storage-services/service/ll/fedreg/fr024/fr024123/fr024123.pdf#page=19). They are references for checking the conversion. Their historical datum was not established.
- The [USS Enterprise action report of June 8, 1942](https://www.history.navy.mil/content/history/nhhc/research/archives/digital-exhibits-highlights/action-reports/wwii-battle-of-midway/uss-enterprise-action-report.html) lists a track chart as an attachment. The sheet used during the battle remains unidentified.

The prototype contains no reproduced archival imagery.

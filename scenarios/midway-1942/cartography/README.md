# Midway cartography prototype

Open [index.html](index.html) in a browser to preview the chart offline. The chart fills its viewport, with longitude and latitude labels inside the map. Select **Atolón** for a close view of Midway. The reference points can be displayed to inspect the coordinate conversion.

The prototype uses the dimensions and anchor from [map.json](../map.json). The spherical azimuthal equidistant projection uses a radius of 3,440.065 nautical miles and places 28°12′ N, 177°23′ W at (137.5, 100). One map unit is one nautical mile. X increases east and Y increases south. The projection preserves spherical distances from the anchor. The simulation uses Euclidean distances on its own plane.

The coastline, reef and lagoon are illustrative. The overview enlarges the atoll symbol for readability. The prototype is standalone and can be reviewed independently of the game.

- The approximate center comes from [NOAA’s account of Midway, page 13](https://www.st.nmfs.noaa.gov/spo/SPO/tr38opt.pdf#page=21).
- The two optional markers come from [the 1959 description of the harbor boundary](https://tile.loc.gov/storage-services/service/ll/fedreg/fr024/fr024123/fr024123.pdf#page=19). They are references for checking the conversion. Their historical datum was not established.
- The [USS Enterprise action report of June 8, 1942](https://www.history.navy.mil/content/history/nhhc/research/archives/digital-exhibits-highlights/action-reports/wwii-battle-of-midway/uss-enterprise-action-report.html) lists a track chart as an attachment. The sheet used during the battle remains unidentified.

The prototype contains no reproduced archival imagery.

## Optional historical inset

[The inset](../historical-inset.svg) uses the Library's existing schematic
outlines at a fixed 12 × 9 nautical mile extent centred at the map anchor.
North is up at the anchor. Sand Island is west of Eastern Island, and both
are south of the lagoon. The 480 × 360 view box uses 40 units per nautical
mile in each direction. The scale bar spans 80 units. Markers A and B use
the 1959 boundary coordinates above, projected to (136.94132, 101.70112)
and (140.67567, 101.70036) nautical miles in the operational plane. Their
unknown historical datum precludes using them to calibrate the coastline.

Chart 4188 was first published in 1943, after the Battle of Midway on
June 3–7, 1942. The [federal chart catalogue](https://guides.loc.gov/ld.php?content_id=81065270#page=78)
lists it at 1:32,500. The [NOAA commemorative publication](https://nauticalcharts.noaa.gov/updates/new-commemorative-chart-marks-the-battle-of-midways-75th-anniversary/)
identifies that edition as its background. The image combines the chart
with photographs and credits. NOAA describes the [official collection's
charts](https://www.fisheries.noaa.gov/inport/item/39977) as public domain.
The independent 1943 sheet, its projection, datum and fit to geographic
control points were not verified. The inset reproduces only the project
schematic. NOAA's publication is linked for historical context.

The scenario enables the inset with [historical-inset.json](../historical-inset.json)
and the adjacent SVG. Its scale applies to the illustration's game
coordinates. The full operational grid remains the source for the 50
nautical mile measurement.

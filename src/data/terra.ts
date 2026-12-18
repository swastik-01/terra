import type {
  BiomeStation,
  DecarbonizationScenario,
  ResearchBrief,
  SourcedBaseline,
} from "@/types/climate";

export const SOURCED_BASELINES: SourcedBaseline[] = [
  {
    id: "co2-mauna-loa",
    label: "Atmospheric CO₂ Annual Mean (2024)",
    value: "424.61 ppm",
    deltaNote: "+3.58 ppm recorded annual growth rate",
    source: "NOAA Mauna Loa Observatory · 2024 Reference",
  },
  {
    id: "iea-renewables",
    label: "Global Renewable Electricity Share (2024)",
    value: "~32%",
    deltaNote: "Share of worldwide power generation",
    source: "International Energy Agency (IEA) · 2024 Tracking",
  },
  {
    id: "illustrative-scope",
    label: "Regional Scenario Projections",
    value: "6 Zones",
    deltaNote: "Illustrative Earth systems model",
    source: "TERRA Simulation Index · Clearly Marked Illustrative Data",
  },
];

export const BIOME_STATIONS: BiomeStation[] = [
  {
    id: "svalbard-ice",
    code: "TR-01",
    name: "Svalbard Permafrost & Albedo Arc",
    region: "High Arctic",
    layer: "cryosphere",
    lat: 78.2,
    lon: 15.6,
    coordsLabel: "78.2° N, 15.6° E",
    illustrativeIndex: "Albedo sensitivity class: High (Illustrative)",
    dataKind: "Illustrative Monitoring Model",
    summary:
      "Modeling how seasonal sea-ice retreat alters high-latitude solar reflectance and permafrost thaw depth across northern archipelagos.",
    mechanism:
      "Pairs synthetic microwave backscatter profiles with coastal tide-gauge stations to chart multi-year surface reflectance shifts.",
    image: "/images/plate-cryosphere-glacier.jpg",
  },
  {
    id: "amazon-canopy",
    code: "TR-02",
    name: "Tapajós Evapotranspiration Transect",
    region: "Amazon Basin",
    layer: "biosphere",
    lat: -3.2,
    lon: -55.4,
    coordsLabel: "3.2° S, 55.4° W",
    illustrativeIndex: "Canopy moisture recycling corridor (Illustrative)",
    dataKind: "Illustrative Monitoring Model",
    summary:
      "Demonstrating how continuous broadleaf canopy transpiration drives continental atmospheric rivers and rainfall stability.",
    mechanism:
      "LiDAR biomass profiles crossed with regional vapor-pressure deficit projections under selective buffer-zone restoration scenarios.",
    image: "/images/plate-watershed-forest.jpg",
  },
  {
    id: "north-sea-wind",
    code: "TR-03",
    name: "Dogger Bank HVDC Offshore Grid",
    region: "North Sea",
    layer: "cleangrid",
    lat: 54.8,
    lon: 2.3,
    coordsLabel: "54.8° N, 2.3° E",
    illustrativeIndex: "High-voltage subsea interconnect study (Illustrative)",
    dataKind: "Illustrative Grid Corridor",
    summary:
      "Visualizing cross-border direct-current wind transmission linking shallow offshore basins to continental demand centers.",
    mechanism:
      "Uses wake-adjusted turbine spacing scenarios and bidirectional demand balancing to reduce curtailment during peak wind events.",
    image: "/images/plate-offshore-wind.jpg",
  },
  {
    id: "atacama-solar",
    code: "TR-04",
    name: "Atacama & Altiplano Solar Belt",
    region: "Andean Basin",
    layer: "cleangrid",
    lat: -23.5,
    lon: -69.2,
    coordsLabel: "23.5° S, 69.2° W",
    illustrativeIndex: "High-irradiance plateau profile (Illustrative)",
    dataKind: "Illustrative Grid Corridor",
    summary:
      "Exploring high-altitude photovoltaic density paired with molten-salt and electrochemical storage for round-the-clock base load.",
    mechanism:
      "Clear-sky irradiance geometry coupled with high-voltage corridor routing toward industrial mineral processing hubs.",
    image: "/images/plate-solar-basin.jpg",
  },
  {
    id: "himalayan-headwaters",
    code: "TR-05",
    name: "Upper Indus Meltwater Archive",
    region: "Hindu Kush-Himalaya",
    layer: "cryosphere",
    lat: 35.4,
    lon: 76.2,
    coordsLabel: "35.4° N, 76.2° E",
    illustrativeIndex: "Glacial watershed timing index (Illustrative)",
    dataKind: "Illustrative Monitoring Model",
    summary:
      "Charting how spring melt peak timing shifts across high-elevation basins feeding downstream agricultural valleys.",
    mechanism:
      "Combines snow-water-equivalent elevation bands with downstream reservoir buffering scenario curves.",
    image: "/images/plate-cryosphere-glacier.jpg",
  },
  {
    id: "boreal-watershed",
    code: "TR-06",
    name: "Fennoscandian Peatland Sink",
    region: "Northern Europe",
    layer: "biosphere",
    lat: 64.5,
    lon: 26.2,
    coordsLabel: "64.5° N, 26.2° E",
    illustrativeIndex: "Peatland water-table stability study (Illustrative)",
    dataKind: "Illustrative Monitoring Model",
    summary:
      "Visualizing re-wetted mire restoration scenarios designed to safeguard millennial soil organic carbon stocks.",
    mechanism:
      "Water-table depth telemetry paired with drainage-ditch blocking simulations across boreal watersheds.",
    image: "/images/plate-watershed-forest.jpg",
  },
];

export const ENERGY_SCENARIOS: DecarbonizationScenario[] = [
  {
    id: "stated-policy",
    name: "Baseline Continuity Path",
    tag: "Illustrative Reference Curve",
    targetRenewablePct: 48,
    restorationIndex: 34,
    trajectoryCurve: [32, 36, 40, 44, 46, 48], // Starts at sourced 2024 ~32% IEA share
    narrative:
      "Assumes gradual additions around the sourced ~32% 2024 renewable electricity share without accelerated transmission reform.",
  },
  {
    id: "grid-storage",
    name: "Accelerated Grid + Storage Buildout",
    tag: "Illustrative Scenario Model",
    targetRenewablePct: 79,
    restorationIndex: 62,
    trajectoryCurve: [32, 41, 53, 64, 72, 79],
    narrative:
      "Prioritizes HVDC regional interconnectors, utility battery clusters, and industrial heat electrification through 2050.",
  },
  {
    id: "biosphere-net",
    name: "Full Clean Power + Peatland & Canopy Restoration",
    tag: "Illustrative Scenario Model",
    targetRenewablePct: 92,
    restorationIndex: 88,
    trajectoryCurve: [32, 45, 61, 76, 86, 92],
    narrative:
      "Pairs rapid fossil-fuel phase-down with intact ecosystem protection across tropical moisture corridors and northern peatlands.",
  },
];

export const RESEARCH_BRIEFS: ResearchBrief[] = [
  {
    slug: "albedo-feedback-arctic",
    index: "MONOGRAPH 01",
    category: "cryosphere",
    title: "Ice-Albedo Contrast Under Shifting Polar Cloud Cover",
    abstract:
      "Synthesis of satellite radiative balance concepts comparing open dark ocean water absorption against multi-year pack ice.",
    methodologyNote:
      "Conceptual synthesis · Incorporates NOAA 2024 atmospheric baseline reference (424.61 ppm) with illustrative scenario sensitivity curves.",
    image: "/images/plate-cryosphere-glacier.jpg",
  },
  {
    slug: "hvdc-subsea-balancing",
    index: "MONOGRAPH 02",
    category: "cleangrid",
    title: "Subsea High-Voltage Direct Current Networks & Wind Smoothing",
    abstract:
      "Evaluating how wide geographic interconnections reduce localized weather variance between Atlantic and Alpine power markets.",
    methodologyNote:
      "Conceptual grid visualization · Anchored on IEA ~32% global 2024 renewable electricity share; capacity buildouts are illustrative.",
    image: "/images/plate-offshore-wind.jpg",
  },
  {
    slug: "riparian-canopy-corridors",
    index: "MONOGRAPH 03",
    category: "biosphere",
    title: "Watershed Re-Wetting & Intact Canopy Soil Carbon Retention",
    abstract:
      "Comparing rapid engineering interventions against slow-maturing soil microbiomes and restored wetland hydrology.",
    methodologyNote:
      "Illustrative ecological synthesis developed for the TERRA portfolio atlas.",
    image: "/images/plate-watershed-forest.jpg",
  },
];

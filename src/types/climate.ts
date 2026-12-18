export type TelemetryLayerId = "biosphere" | "cryosphere" | "cleangrid";

export interface SourcedBaseline {
  id: string;
  label: string;
  value: string;
  deltaNote: string;
  source: string;
}

export interface BiomeStation {
  id: string;
  code: string;
  name: string;
  region: string;
  layer: TelemetryLayerId;
  lat: number;
  lon: number;
  coordsLabel: string;
  illustrativeIndex: string;
  dataKind: "Illustrative Monitoring Model" | "Illustrative Grid Corridor";
  summary: string;
  mechanism: string;
  image: string;
}

export interface DecarbonizationScenario {
  id: string;
  name: string;
  tag: string;
  targetRenewablePct: number;
  restorationIndex: number;
  trajectoryCurve: number[]; // Illustrative 2024..2050 normalized clean power index (0..100)
  narrative: string;
}

export interface ResearchBrief {
  slug: string;
  index: string;
  category: TelemetryLayerId;
  title: string;
  abstract: string;
  methodologyNote: string;
  image: string;
}
